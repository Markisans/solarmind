/**
 * ============================================================================
 * SolarMind Council v7.0 — Full-Stack Multi-AI Workspace Engine (CF Workers + D1)
 * ============================================================================
 * Providers: Groq, Google AI Studio (Gemini), OpenRouter (:free), NVIDIA NIM
 * New in v5.4:
 *   - Live Model Discovery (GET /models per configured provider, cached in D1 + RAM)
 *   - Verified Role-Based Auto-Selection (POST /api/auto-select-team)
 *   - Persistent Per-(Provider, Model) Cooldown & Health Tracking (D1 `model_health`)
 *   - Smart Same-Platform Model Rotation on 429/404/410/504 BEFORE Cross-Platform Failover
 *   - Strict Per-Attempt Timeout Guards so slow/hanging models never stall the council
 */

const ENDPOINTS = {
  groq: "https://api.groq.com/openai/v1/chat/completions",
  openrouter: "https://openrouter.ai/api/v1/chat/completions",
  gemini: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
  nvidia: "https://integrate.api.nvidia.com/v1/chat/completions"
};

const MODELS_ENDPOINTS = {
  groq: "https://api.groq.com/openai/v1/models",
  openrouter: "https://openrouter.ai/api/v1/models",
  gemini: "https://generativelanguage.googleapis.com/v1beta/openai/models",
  nvidia: "https://integrate.api.nvidia.com/v1/models"
};

const ALL_PROVIDERS = ["groq", "gemini", "openrouter", "nvidia"];

const DAILY_LIMITS = {
  groq: 1000,
  openrouter: 50,
  gemini: 1500,
  nvidia: 1000
};

// Estimated free-tier daily token allowance per API key
const DAILY_TOKEN_LIMITS = {
  groq: 500000,
  openrouter: 200000,
  gemini: 1000000,
  nvidia: 1000000
};

// Seed fallbacks only used if live /models endpoint is temporarily unreachable
const SEED_MODELS = {
  groq: [
    "openai/gpt-oss-120b",
    "qwen/qwen3.8-27b",
    "llama-3.3-70b-versatile",
    "openai/gpt-oss-20b",
    "meta-llama/llama-4-scout-17b-16e-instruct"
  ],
  gemini: [
    "gemini-3.8-flash",
    "gemini-2.5-flash",
    "gemini-4-hydrogen",
    "gemini-helium",
    "gemini-3.5-flash-lite"
  ],
  openrouter: [
    "nvidia/nemotron-3.5-super-vl:free",
    "z-ai/glm-5.3:free",
    "nvidia/nemotron-3.5-lightning:free",
    "recursive/flint-v1.1:free",
    "openrouter/free"
  ],
  nvidia: [
    "openai/gpt-oss-120b",
    "meta/llama-4-maverick-17b-128e-instruct",
    "qwen/qwen3-next-80b-a3b-instruct",
    "deepseek-ai/deepseek-v3.1"
  ]
};

const ROLE_DEFINITIONS = [
  { key: "reasoning", label: "Penalaran logis, akurasi fakta & verifikasi" },
  { key: "coding", label: "Solusi teknis mendalam, arsitektur & kode" },
  { key: "analysis", label: "Analisis komprehensif, konteks panjang & sintesis" },
  { key: "critic", label: "Kritik objektif, deteksi celah & alternatif" },
  { key: "security", label: "Audit keamanan, optimasi performa & efisiensi" },
  { key: "creative", label: "Kreativitas, kejelasan bahasa & validasi UX" }
];

let schemaReady = false;
let memCatalogByProv = {};
let memHealthCache = { loadedAt: 0, map: {} };
let memKeyHealthCache = { loadedAt: 0, map: {} };
const MAX_KEYS_PER_PROVIDER = 10;
let memAuthAttempts = {};
const SESSION_TTL_MS = 180 * 24 * 60 * 60 * 1000;

function applyRequestCors(resp, allowedOrigin) {
  const h = new Headers(resp.headers);
  h.set("Access-Control-Allow-Origin", allowedOrigin);
  h.set("Vary", "Origin");
  h.set("Access-Control-Allow-Credentials", "true");
  h.set("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
  h.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
  return new Response(resp.body, { status: resp.status, statusText: resp.statusText, headers: h });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const reqOrigin = request.headers.get("Origin") || "";
    const allowedOrigin = (reqOrigin && reqOrigin === url.origin) ? reqOrigin : url.origin;

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(allowedOrigin) });
    }

    if (!url.pathname.startsWith("/api/")) {
      if (env.ASSETS) return env.ASSETS.fetch(request);
      return new Response("Static ASSETS binding not configured.", { status: 500 });
    }

    const apiResp = await handleApiRequest(request, env, url);
    return applyRequestCors(apiResp, allowedOrigin);
  }
};

async function handleApiRequest(request, env, url) {

    if (env.DB) {
      try {
        await ensureSchema(env.DB);
      } catch (err) {
        return jsonRes({ error: "DB_INIT_ERROR", message: err.message || "DB init failed" }, 500);
      }
    }

    const authState = await checkSessionAuthorization(request, env);
    const activeUserId = authState.user ? authState.user.id : "";
    const allowServerKeys = Boolean(!env.DB || (authState.user && authState.user.isOwner));
    const isSecureCookie = url.protocol === "https:";

    // 1. Server Status (Public)
    if (url.pathname === "/api/status" && request.method === "GET") {
      const serverKeySlots = allowServerKeys ? {
        openrouter: collectEnvKeySlots(env, "OPENROUTER_API_KEY"),
        groq: collectEnvKeySlots(env, "GROQ_API_KEY"),
        gemini: collectEnvKeySlots(env, "GEMINI_API_KEY"),
        nvidia: collectEnvKeySlots(env, "NVIDIA_API_KEY")
      } : { openrouter: [], groq: [], gemini: [], nvidia: [] };
      const envKeyCounts = {
        openrouter: serverKeySlots.openrouter.length,
        groq: serverKeySlots.groq.length,
        gemini: serverKeySlots.gemini.length,
        nvidia: serverKeySlots.nvidia.length
      };
      return jsonRes({
        ok: true,
        version: "7.7.2",
        vaultSecretConfigured: Boolean(env.VAULT_ENCRYPTION_KEY && String(env.VAULT_ENCRYPTION_KEY).trim()),
        openrouterConfigured: envKeyCounts.openrouter > 0,
        groqConfigured: envKeyCounts.groq > 0,
        geminiConfigured: envKeyCounts.gemini > 0,
        nvidiaConfigured: envKeyCounts.nvidia > 0,
        keyCounts: envKeyCounts,
        serverKeySlots,
        dbConfigured: Boolean(env.DB),
        authRequired: authState.authRequired,
        authenticated: authState.authenticated,
        hasAnyUser: authState.hasAnyUser,
        hasLegacyData: authState.hasLegacyData,
        banned: Boolean(authState.banned),
        banMessage: authState.banMessage || "",
        user: authState.user || null
      });
    }

    // 1.1 Public Auth Routes: Register, Login, Forgot Password, Logout
    if (url.pathname === "/api/auth/register" && request.method === "POST") {
      if (!env.DB) return jsonRes({ error: "DB_NOT_CONFIGURED", message: "Database D1 (DB) belum dikonfigurasi." }, 503);
      return await handleAuthRegister(request, env.DB, isSecureCookie);
    }
    if (url.pathname === "/api/auth/login" && request.method === "POST") {
      if (!env.DB) return jsonRes({ error: "DB_NOT_CONFIGURED", message: "Database D1 (DB) belum dikonfigurasi." }, 503);
      return await handleAuthLogin(request, env.DB, isSecureCookie);
    }
    if (url.pathname === "/api/auth/forgot-password" && request.method === "POST") {
      if (!env.DB) return jsonRes({ error: "DB_NOT_CONFIGURED", message: "Database D1 (DB) belum dikonfigurasi." }, 503);
      return await handleAuthForgotPassword(request, env.DB, isSecureCookie);
    }
    if (url.pathname === "/api/auth/logout" && request.method === "POST") {
      if (env.DB && authState.tokenHash) {
        try { await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(authState.tokenHash).run(); } catch (_) {}
      }
      return jsonRes({ ok: true }, 200, { "Set-Cookie": buildSessionCookie("", 0, isSecureCookie) });
    }
    if (url.pathname === "/api/auth/passkey/login-options" && request.method === "POST") {
      if (!env.DB) return jsonRes({ error: "DB_NOT_CONFIGURED", message: "Database D1 belum dikonfigurasi." }, 503);
      return await handlePasskeyLoginOptions(request, env.DB, url);
    }
    if (url.pathname === "/api/auth/passkey/login-verify" && request.method === "POST") {
      if (!env.DB) return jsonRes({ error: "DB_NOT_CONFIGURED", message: "Database D1 belum dikonfigurasi." }, 503);
      return await handlePasskeyLoginVerify(request, env.DB, url, isSecureCookie);
    }

    // Enforce Session Authentication on all other /api/* routes when D1 is enabled
    if (authState.banned) {
      return jsonRes({
        error: "ACCOUNT_BANNED",
        bannedUntil: authState.bannedUntil || -1,
        banReason: authState.banReason || "",
        message: authState.banMessage || "Akun kamu sedang diblokir oleh administrator."
      }, 403, { "Set-Cookie": buildSessionCookie("", 0, isSecureCookie) });
    }
    if (authState.authRequired && !authState.authenticated) {
      return jsonRes({
        error: "UNAUTHORIZED",
        message: "Silakan masuk terlebih dahulu menggunakan email dan kata sandi."
      }, 401);
    }

    // Authenticated SSRF-safe Image Proxy (protected by session cookie/token + 15MB guard)
    if (url.pathname === "/api/image-proxy" && request.method === "GET") {
      return await handleWebImageProxy(url);
    }

    // 1.2 Authenticated Account Routes
    if (url.pathname === "/api/auth/change-password" && request.method === "POST") {
      if (!env.DB || !authState.user) return jsonRes({ error: "UNAUTHORIZED", message: "Belum login." }, 401);
      return await handleAuthChangePassword(request, env.DB, authState.user, authState.tokenHash);
    }
    if (url.pathname === "/api/auth/recovery-code" && request.method === "POST") {
      if (!env.DB || !authState.user) return jsonRes({ error: "UNAUTHORIZED", message: "Belum login." }, 401);
      return await handleAuthRegenerateRecovery(request, env.DB, authState.user);
    }
    if (url.pathname === "/api/auth/profile" && request.method === "PUT") {
      if (!env.DB || !authState.user) return jsonRes({ error: "UNAUTHORIZED", message: "Belum login." }, 401);
      try {
        const body = await request.json().catch(() => null);
        if (!body || typeof body !== "object") return jsonRes({ error: "INVALID_JSON", message: "Format JSON tidak valid." }, 400);
        const newName = String(body.name || "").trim().slice(0, 60);
        await env.DB.prepare("UPDATE users SET name = ?, updated_at = ? WHERE id = ?")
          .bind(newName, Date.now(), authState.user.id).run();
        return jsonRes({ ok: true, user: Object.assign({}, authState.user, { name: newName }) });
      } catch (err) {
        return jsonRes({ error: "PROFILE_ERROR", message: err.message || "Gagal memperbarui profil." }, 500);
      }
    }
    if (url.pathname === "/api/auth/verify-password" && request.method === "POST") {
      if (!env.DB || !authState.user) return jsonRes({ error: "UNAUTHORIZED", message: "Belum login." }, 401);
      return await handleAuthVerifyPassword(request, env.DB, authState.user);
    }
    if (url.pathname === "/api/auth/passkey/register-options" && request.method === "POST") {
      if (!env.DB || !authState.user) return jsonRes({ error: "UNAUTHORIZED", message: "Belum login." }, 401);
      return await handlePasskeyRegisterOptions(env.DB, authState.user, url);
    }
    if (url.pathname === "/api/auth/passkey/register-verify" && request.method === "POST") {
      if (!env.DB || !authState.user) return jsonRes({ error: "UNAUTHORIZED", message: "Belum login." }, 401);
      return await handlePasskeyRegisterVerify(request, env.DB, authState.user, url);
    }
    if (url.pathname === "/api/auth/passkey/list" && request.method === "GET") {
      if (!env.DB || !authState.user) return jsonRes({ ok: true, passkeys: [] });
      try {
        const { results } = await env.DB.prepare(
          "SELECT id, device_name, created_at, last_used_at FROM passkeys WHERE user_id = ? ORDER BY created_at DESC LIMIT 20"
        ).bind(authState.user.id).all();
        return jsonRes({
          ok: true,
          passkeys: (results || []).map(r => ({
            id: r.id,
            deviceName: r.device_name || "Android Passkey",
            createdAt: Number(r.created_at) || 0,
            lastUsedAt: Number(r.last_used_at) || 0
          }))
        });
      } catch (err) {
        return jsonRes({ error: "PASSKEY_LIST_ERROR", message: err.message || "Gagal memuat passkey." }, 500);
      }
    }
    const pkDelMatch = url.pathname.match(/^\/api\/auth\/passkey\/([^/]+)$/);
    if (pkDelMatch && request.method === "DELETE") {
      if (!env.DB || !authState.user) return jsonRes({ error: "UNAUTHORIZED", message: "Belum login." }, 401);
      const pkId = decodeURIComponent(pkDelMatch[1]);
      await env.DB.prepare("DELETE FROM passkeys WHERE id = ? AND user_id = ?").bind(pkId, authState.user.id).run();
      return jsonRes({ ok: true });
    }
    if (url.pathname === "/api/auth/passkey/unlock-options" && request.method === "POST") {
      if (!env.DB || !authState.user) return jsonRes({ error: "UNAUTHORIZED", message: "Belum login." }, 401);
      return await handlePasskeyUnlockOptions(env.DB, authState.user, url);
    }
    if (url.pathname === "/api/auth/passkey/unlock-verify" && request.method === "POST") {
      if (!env.DB || !authState.user) return jsonRes({ error: "UNAUTHORIZED", message: "Belum login." }, 401);
      return await handlePasskeyUnlockVerify(request, env.DB, authState.user, url);
    }

    // 1.25 Desktop / Fallback Natural TTS Audio Endpoint (Authenticated, cached in client IndexedDB for offline replay)
    if (url.pathname === "/api/tts" && request.method === "GET") {
      return await handleTtsAudioProxy(url);
    }
    // 1.26 Same-Origin Streaming Proxy for Offline TTS Voice Packs (strict allowlist: HuggingFace Piper + jsDelivr/unpkg)
    if (url.pathname === "/api/tts-pack-asset" && request.method === "GET") {
      return await handleTtsPackAssetProxy(url);
    }

    // 1.3 User Persistent API Keys Vault (D1 Encrypted per user_id — survives devices & reloads!)
    if (url.pathname === "/api/user-keys") {
      if (!env.DB) return jsonRes({ ok: true, accounts: { groq: [], openrouter: [], gemini: [], nvidia: [] } });
      if (!activeUserId) return jsonRes({ error: "UNAUTHORIZED", message: "Belum login." }, 401);
      if (request.method === "GET") {
        try {
          const accounts = await loadUserApiKeysFromDb(env.DB, env, activeUserId);
          return jsonRes({ ok: true, accounts });
        } catch (err) {
          return jsonRes({ error: "USER_KEYS_READ_ERROR", message: err.message || "Gagal memuat API key." }, 500);
        }
      }
      if (request.method === "PUT") {
        try {
          const body = await request.json();
          const saved = await saveUserApiKeysToDb(env.DB, env, activeUserId, body.accounts || {});
          return jsonRes({ ok: true, accounts: saved });
        } catch (err) {
          return jsonRes({ error: "USER_KEYS_SAVE_ERROR", message: err.message || "Gagal menyimpan API key." }, 500);
        }
      }
    }

    // 1.4 Owner/Admin Multi-User Management Routes (List, Temp-Ban, Ban, Unban, Force-Logout, Delete)
    if (url.pathname.startsWith("/api/admin/users")) {
      if (!env.DB) return jsonRes({ error: "DB_NOT_CONFIGURED", message: "Database D1 belum aktif." }, 503);
      if (!authState.user || !authState.user.isOwner) {
        return jsonRes({ error: "FORBIDDEN", message: "Hanya akun Admin/Owner yang dapat mengelola pengguna." }, 403);
      }
      return await handleAdminUsersRoutes(request, url, env.DB, authState.user);
    }

    // 1.5 Free Web Image Search (Wikimedia Commons + Openverse + DuckDuckGo)
    if (url.pathname === "/api/web-images" && request.method === "POST") {
      try {
        const body = await request.json().catch(() => ({}));
        const query = String(body.query || "").trim().slice(0, 260);
        const limit = Math.max(1, Math.min(8, Number(body.limit) || 6));
        if (!query) return jsonRes({ ok: true, images: [] });
        const images = await searchWebImages(query, limit);
        return jsonRes({ ok: true, images });
      } catch (err) {
        return jsonRes({ ok: true, images: [], warning: err.message || "Web image search failed" });
      }
    }

    // 1.6 Large Multimedia Resumable Upload to Gemini File API (up to 200MB+) & Groq Audio Transcribe
    if (url.pathname === "/api/media/gemini-upload-init" && request.method === "POST") {
      try {
        const body = await request.json().catch(() => ({}));
        const keys = await resolveKeysAsync(body, env, allowServerKeys, activeUserId);
        if (!keys.gemini || keys.gemini.length === 0) {
          return jsonRes({ error: "NO_GEMINI_KEY", message: "API key Google AI Studio (Gemini) diperlukan untuk upload file media besar." }, 400);
        }
        const mimeType = String(body.mimeType || "application/octet-stream").slice(0, 100);
        const numBytes = Number(body.numBytes) || 0;
        const displayName = String(body.displayName || "media_file").slice(0, 120);
        if (numBytes <= 0 || numBytes > 210 * 1024 * 1024) {
          return jsonRes({ error: "INVALID_SIZE", message: "Ukuran file media maksimal 200 MB." }, 400);
        }
        const initRes = await initGeminiResumableUpload(keys.gemini[0], mimeType, numBytes, displayName);
        if (!initRes.ok) return jsonRes({ error: "GEMINI_UPLOAD_INIT_FAILED", message: initRes.error }, 502);
        return jsonRes({ ok: true, uploadUrl: initRes.uploadUrl });
      } catch (err) {
        return jsonRes({ error: "UPLOAD_INIT_ERROR", message: err.message || "Gagal memulai upload media." }, 500);
      }
    }

    if (url.pathname === "/api/media/gemini-upload-chunk" && request.method === "POST") {
      try {
        const uploadUrl = request.headers.get("X-Upload-Url") || "";
        const offset = Number(request.headers.get("X-Upload-Offset") || "0");
        const isFinal = request.headers.get("X-Upload-Final") === "1";
        if (!uploadUrl.startsWith("https://generativelanguage.googleapis.com/upload/")) {
          return jsonRes({ error: "INVALID_UPLOAD_URL", message: "URL upload Gemini tidak valid." }, 400);
        }
        const chunkBuf = await request.arrayBuffer();
        const cmd = isFinal ? "upload, finalize" : "upload";
        const resp = await fetch(uploadUrl, {
          method: "POST",
          headers: {
            "X-Goog-Upload-Offset": String(offset),
            "X-Goog-Upload-Command": cmd,
            "Content-Length": String(chunkBuf.byteLength)
          },
          body: chunkBuf
        });
        if (!resp.ok) {
          const errTxt = await resp.text().catch(() => "");
          return jsonRes({ error: "CHUNK_FAILED", message: "Gemini upload chunk HTTP " + resp.status + " " + errTxt.slice(0, 160) }, 502);
        }
        if (isFinal) {
          const data = await resp.json().catch(() => ({}));
          const fileObj = data.file || data;
          return jsonRes({
            ok: true,
            done: true,
            fileUri: fileObj.uri || "",
            fileName: fileObj.name || "",
            mimeType: fileObj.mimeType || "",
            state: fileObj.state || "ACTIVE"
          });
        }
        return jsonRes({ ok: true, done: false, nextOffset: offset + chunkBuf.byteLength });
      } catch (err) {
        return jsonRes({ error: "CHUNK_ERROR", message: err.message || "Upload chunk gagal." }, 500);
      }
    }

    if (url.pathname === "/api/media/gemini-file-status" && request.method === "POST") {
      try {
        const body = await request.json().catch(() => ({}));
        const fileName = String(body.fileName || "").trim();
        if (!fileName || !/^files\/[a-zA-Z0-9._-]+$/.test(fileName)) {
          return jsonRes({ error: "INVALID_FILE_NAME", message: "Nama file Gemini tidak valid." }, 400);
        }
        const keys = await resolveKeysAsync(body, env, allowServerKeys, activeUserId);
        if (!keys.gemini || keys.gemini.length === 0) {
          return jsonRes({ error: "NO_GEMINI_KEY", message: "API key Gemini tidak tersedia." }, 400);
        }
        const st = await getGeminiFileStatus(keys.gemini[0], fileName);
        if (!st.ok) return jsonRes({ error: "STATUS_FAILED", message: st.error }, 502);
        return jsonRes({ ok: true, state: st.state, uri: st.uri, mimeType: st.mimeType });
      } catch (err) {
        return jsonRes({ error: "STATUS_ERROR", message: err.message || "Gagal memeriksa status media." }, 500);
      }
    }

    if (url.pathname === "/api/media/transcribe" && request.method === "POST") {
      try {
        const form = await request.formData();
        const audioFile = form.get("file");
        const customGroqKey = String(form.get("customGroqKey") || "");
        const keys = await resolveKeysAsync({ customGroqKey }, env, allowServerKeys, activeUserId);
        if (!audioFile || typeof audioFile === "string") {
          return jsonRes({ error: "NO_FILE", message: "File audio tidak ditemukan." }, 400);
        }
        if (!keys.groq || keys.groq.length === 0) {
          return jsonRes({ error: "NO_GROQ_KEY", message: "API key Groq diperlukan untuk transkripsi audio Whisper." }, 400);
        }
        const outForm = new FormData();
        outForm.append("file", audioFile, audioFile.name || "audio.mp3");
        outForm.append("model", "whisper-large-v3-turbo");
        outForm.append("response_format", "json");
        const resp = await fetch("https://api.groq.com/openai/v1/audio/transcriptions", {
          method: "POST",
          headers: { "Authorization": "Bearer " + keys.groq[0] },
          body: outForm
        });
        if (!resp.ok) {
          const et = await resp.text().catch(() => "");
          return jsonRes({ error: "TRANSCRIBE_FAILED", message: "Groq Whisper HTTP " + resp.status + ": " + et.slice(0, 140) }, 502);
        }
        const data = await resp.json();
        await incrementUsage(env.DB, "groq", "whisper-large-v3-turbo", (await sha256Hex("k:" + keys.groq[0])).slice(0, 16));
        return jsonRes({ ok: true, text: String(data.text || "").trim() });
      } catch (err) {
        return jsonRes({ error: "TRANSCRIBE_ERROR", message: err.message || "Gagal mentranskripsi audio." }, 500);
      }
    }

    // 2. Live Model Discovery per Active Platform
    if (url.pathname === "/api/discover-models" && request.method === "POST") {
      try {
        const body = await request.json().catch(() => ({}));
        const keys = await resolveKeysAsync(body, env, allowServerKeys, activeUserId);
        const forceRefresh = Boolean(body.forceRefresh);
        const catalogData = await getLiveCatalog(keys, env.DB, forceRefresh);
        const healthMap = await loadHealthMap(env.DB, true);
        const now = Date.now();

        const enriched = {};
        const activeProviders = [];
        for (const prov of ALL_PROVIDERS) {
          if (!keys[prov] || keys[prov].length === 0) continue;
          activeProviders.push(prov);
          const list = catalogData.catalog[prov] || [];
          enriched[prov] = list.map(m => {
            const h = healthMap[healthKey(prov, m.id)];
            const inCooldown = Boolean(h && h.cooldownUntil > now);
            return {
              id: m.id,
              provider: prov,
              vision: Boolean(m.vision),
              longContext: Boolean(m.longContext || isLikelyLongContextModel(prov, m.id)),
              coding: Boolean(m.coding || isLikelyCodingModel(m.id)),
              bestRoles: m.bestRoles || ["general"],
              qualityScore: m.qualityScore || 50,
              status: inCooldown ? "cooldown" : (h ? h.status : "unknown"),
              latencyMs: h ? (h.latencyMs || 0) : 0,
              cooldownUntil: h ? (h.cooldownUntil || 0) : 0,
              lastError: h ? (h.lastError || "") : ""
            };
          }).sort((a, b) => {
            // Verified OK first, then unknown, then cooldown; within group sort by quality & speed
            const rank = (x) => x.status === "ok" ? 0 : (x.status === "cooldown" ? 2 : 1);
            if (rank(a) !== rank(b)) return rank(a) - rank(b);
            if (b.qualityScore !== a.qualityScore) return b.qualityScore - a.qualityScore;
            return (a.latencyMs || 9999) - (b.latencyMs || 9999);
          });
        }

        return jsonRes({
          ok: true,
          activeProviders,
          fetchedAt: catalogData.fetchedAt,
          catalog: enriched
        });
      } catch (err) {
        return jsonRes({ error: "DISCOVER_ERROR", message: err.message || "Gagal mengambil daftar model live." }, 500);
      }
    }


    // 2.5 Pre-Flight Distinct Worker Planner (0 LLM calls, guarantees unique active models per slot)
    if (url.pathname === "/api/plan-workers" && request.method === "POST") {
      try {
        const body = await request.json().catch(() => ({}));
        const keys = await resolveKeysAsync(body, env, allowServerKeys, activeUserId);
        if (!hasAnyKey(keys)) {
          return jsonRes({ error: "NO_API_KEY", message: "Belum ada API key provider yang aktif." }, 401);
        }
        const rawWorkers = Array.isArray(body.workers) ? body.workers.slice(0, 6) : [];
        const hasImages = Boolean(body.hasImages);
        const inputCapability = String(body.inputCapability || (hasImages ? "vision" : "general")).trim().toLowerCase();
        const autoInputOverride = Boolean(body.autoInputOverride) || hasImages || (inputCapability !== "general");
        const catalogData = await getLiveCatalog(keys, env.DB, false);
        const healthMap = await loadHealthMap(env.DB, true);
        const now = Date.now();

        const planned = [];
        const usedModelKeys = new Set();
        const usedBareIds = new Set();
        const provCounts = {};
        const activeProvs = ALL_PROVIDERS.filter(p => Boolean(keys[p] && keys[p].length > 0));

        for (let i = 0; i < rawWorkers.length; i++) {
          const wItem = rawWorkers[i] || {};
          const reqProv = autoInputOverride ? "auto" : String(wItem.provider || "auto");
          const reqModel = autoInputOverride ? "auto" : String(wItem.id || "auto").trim();
          const roleText = String(wItem.role || "");
          const isExplicit = Boolean(!autoInputOverride && reqModel && reqModel !== "auto");

          let chosenProv = "";
          let chosenModel = "";
          let wasAutoReplaced = false;

          if (isExplicit) {
            const resolvedProv = detectProvider(reqProv, reqModel, keys);
            const mk = healthKey(resolvedProv, reqModel);
            const h = healthMap[mk];
            const inCd = Boolean(h && h.cooldownUntil > now);
            const isDup = usedModelKeys.has(mk) || usedBareIds.has(reqModel.toLowerCase());
            const visionOk = !hasImages || isLikelyVisionModel(reqModel);
            if (keys[resolvedProv] && keys[resolvedProv].length > 0 && !inCd && !isDup && visionOk) {
              chosenProv = resolvedProv;
              chosenModel = reqModel;
            }
          }

          if (!chosenModel) {
            wasAutoReplaced = isExplicit;
            const roleKey = inputCapability === "code" ? "coding"
              : (inputCapability === "url_doc" ? "analysis"
              : (inputCapability === "reasoning" ? "reasoning" : inferRoleKey(roleText)));
            const candidateProvs = (reqProv && reqProv !== "auto" && keys[reqProv] && keys[reqProv].length > 0)
              ? [reqProv, ...activeProvs.filter(p => p !== reqProv)]
              : activeProvs;

            let best = null;
            let bestScore = -1e9;
            for (const prov of candidateProvs) {
              const list = catalogData.catalog[prov] || [];
              const provAffinity = (!autoInputOverride && reqProv === prov) ? 35 : 0;
              const pCount = provCounts[prov] || 0;
              for (const m of list) {
                const mk = healthKey(prov, m.id);
                const isDup = usedModelKeys.has(mk) || usedBareIds.has(m.id.toLowerCase());
                const h = healthMap[mk];
                const inCd = Boolean(h && h.cooldownUntil > now);
                let sc = scoreModelForRole(prov, m.id, roleKey)
                  + scoreModelForInputCapability(prov, m, inputCapability, hasImages)
                  + provAffinity - (pCount * 32);
                if (h && h.status === "ok") {
                  sc += 28;
                  if (h.latencyMs > 0 && h.latencyMs < 2000) sc += 14;
                  else if (h.latencyMs > 5000) sc -= 12;
                }
                if (inCd) sc -= 480;
                if (isDup) sc -= 800; // Hard anti-duplicate preference
                if (sc > bestScore) {
                  bestScore = sc;
                  best = { provider: prov, id: m.id };
                }
              }
            }
            if (best) {
              chosenProv = best.provider;
              chosenModel = best.id;
            } else {
              chosenProv = activeProvs[i % activeProvs.length] || "groq";
              chosenModel = reqModel || "auto";
            }
          }

          usedModelKeys.add(healthKey(chosenProv, chosenModel));
          usedBareIds.add(chosenModel.toLowerCase());
          provCounts[chosenProv] = (provCounts[chosenProv] || 0) + 1;
          planned.push({
            slotIndex: i,
            provider: chosenProv,
            id: chosenModel,
            role: roleText,
            wasAutoReplaced
          });
        }

        return jsonRes({ ok: true, workers: planned });
      } catch (err) {
        return jsonRes({ error: "PLAN_ERROR", message: err.message || "Gagal menyusun rencana worker." }, 500);
      }
    }

    // 3. Verified Role-Based Auto-Select Team (Discovers + Live Probes + Assigns Optimal Active Models!)
    if (url.pathname === "/api/auto-select-team" && request.method === "POST") {
      try {
        const body = await request.json().catch(() => ({}));
        const keys = await resolveKeysAsync(body, env, allowServerKeys, activeUserId);
        if (!hasAnyKey(keys)) {
          return jsonRes({ error: "NO_API_KEY", message: "Belum ada API key provider yang aktif." }, 401);
        }

        const desiredCount = Math.max(3, Math.min(6, Number(body.workerCount) || 4));
        const customRoles = Array.isArray(body.roles) && body.roles.length >= 3
          ? body.roles.slice(0, 6)
          : ROLE_DEFINITIONS.slice(0, desiredCount).map(r => r.label);

        // Step A: Live-discover available models for every configured provider
        const catalogData = await getLiveCatalog(keys, env.DB, Boolean(body.forceRefresh));
        const healthMap = await loadHealthMap(env.DB);
        const now = Date.now();

        // Step B: Select top candidates from EACH active platform (max 4 per provider, max 14 total)
        const probeQueue = [];
        for (const prov of ALL_PROVIDERS) {
          if (!keys[prov] || keys[prov].length === 0) continue;
          const allModels = catalogData.catalog[prov] || [];
          // Prefer models not in long-term 404/410 block, sorted by qualityScore
          const sorted = allModels.slice().sort((a, b) => {
            const ha = healthMap[healthKey(prov, a.id)];
            const hb = healthMap[healthKey(prov, b.id)];
            const penA = (ha && ha.cooldownUntil > now) ? -80 : (ha && ha.status === "ok" ? 15 : 0);
            const penB = (hb && hb.cooldownUntil > now) ? -80 : (hb && hb.status === "ok" ? 15 : 0);
            return (b.qualityScore + penB) - (a.qualityScore + penA);
          });
          // Pick up to 4 diverse top candidates per provider
          for (const cand of sorted.slice(0, 4)) {
            probeQueue.push({ provider: prov, model: cand });
          }
        }

        // Step C: Live-verify candidates in parallel (7.5s strict timeout per probe)
        const probeResults = await Promise.all(probeQueue.slice(0, 14).map(async (item) => {
          const prov = item.provider;
          const modelId = item.model.id;
          const keyList = keys[prov] || [];
          const started = Date.now();
          let lastProbe = { ok: false, status: 500, errorMessage: "Probe gagal" };
          let usedKeyIdx = 1;

          for (let kIdx = 0; kIdx < keyList.length; kIdx++) {
            const ctrl = new AbortController();
            const timer = setTimeout(() => ctrl.abort(), 7500);
            try {
              const pRes = await fetchOpenAICompat(
                prov, keyList[kIdx], modelId, null,
                [{ role: "user", content: "Reply OK" }],
                0.1, false, request.url, { maxTokens: 5, signal: ctrl.signal }
              );
              clearTimeout(timer);
              lastProbe = pRes;
              usedKeyIdx = kIdx + 1;
              if (pRes.ok) break;
              if (![401, 402, 403, 429].includes(pRes.status)) break;
            } catch (e) {
              clearTimeout(timer);
              lastProbe = { ok: false, status: 504, errorMessage: e.name === "AbortError" ? "Timeout (>7.5s)" : (e.message || "Network error") };
              break;
            }
          }

          const latencyMs = Date.now() - started;
          await recordModelHealth(env.DB, prov, modelId, lastProbe.ok, lastProbe.status, latencyMs, lastProbe.errorMessage);
          if (lastProbe.ok) await incrementUsage(env.DB, prov, modelId, (await sha256Hex("k:" + keyList[usedKeyIdx - 1])).slice(0, 16));

          return {
            provider: prov,
            id: modelId,
            usedModel: lastProbe.usedModel || modelId,
            ok: Boolean(lastProbe.ok),
            status: lastProbe.ok ? 200 : (lastProbe.status || 502),
            latencyMs,
            keyIndex: usedKeyIdx,
            keyTotal: keyList.length,
            vision: Boolean(item.model.vision),
            qualityScore: item.model.qualityScore || 50,
            error: lastProbe.ok ? "" : (lastProbe.errorMessage || "Gagal")
          };
        }));

        const verified = probeResults.filter(r => r.ok);
        const providerSummary = {};
        for (const prov of ALL_PROVIDERS) {
          if (!keys[prov] || keys[prov].length === 0) continue;
          const ofProv = probeResults.filter(r => r.provider === prov);
          providerSummary[prov] = {
            discovered: (catalogData.catalog[prov] || []).length,
            probed: ofProv.length,
            active: ofProv.filter(r => r.ok).length
          };
        }

        if (verified.length === 0) {
          return jsonRes({
            error: "NO_ACTIVE_MODELS",
            message: "Tidak ada model yang merespons aktif saat ini. Periksa API key atau kuota harian di masing-masing platform.",
            probeResults,
            providerSummary
          }, 502);
        }

        // Step D: Match verified active models to roles with provider diversity!
        const assignedWorkers = [];
        const usedModelKeys = new Set();
        const provUsageCount = {};

        for (let i = 0; i < customRoles.length; i++) {
          const roleText = String(customRoles[i] || ROLE_DEFINITIONS[i % ROLE_DEFINITIONS.length].label);
          const roleKey = inferRoleKey(roleText);

          // Score each verified model for this role, rewarding unused models & under-used providers
          let best = null;
          let bestScore = -1e9;
          for (const cand of verified) {
            const mk = healthKey(cand.provider, cand.id);
            const alreadyUsed = usedModelKeys.has(mk);
            const pCount = provUsageCount[cand.provider] || 0;
            const roleFit = scoreModelForRole(cand.provider, cand.id, roleKey);
            const speedBonus = cand.latencyMs < 900 ? 18 : (cand.latencyMs < 2500 ? 10 : (cand.latencyMs < 5000 ? 3 : -8));
            const diversityBonus = (alreadyUsed ? -180 : 0) - (pCount * 22);
            const total = roleFit + speedBonus + diversityBonus;
            if (total > bestScore) {
              bestScore = total;
              best = cand;
            }
          }

          if (best) {
            usedModelKeys.add(healthKey(best.provider, best.id));
            provUsageCount[best.provider] = (provUsageCount[best.provider] || 0) + 1;
            assignedWorkers.push({
              provider: best.provider,
              id: best.id,
              role: roleText,
              latencyMs: best.latencyMs,
              verified: true
            });
          }
        }

        // Step E: Choose the best FAST + STRONG verified model as Synthesizer Final
        let bestSynth = verified[0];
        let bestSynthScore = -1e9;
        for (const cand of verified) {
          const synthFit = scoreModelForRole(cand.provider, cand.id, "synthesis");
          const speedScore = cand.latencyMs < 700 ? 35 : (cand.latencyMs < 1800 ? 24 : (cand.latencyMs < 3500 ? 10 : -15));
          const total = synthFit + speedScore;
          if (total > bestSynthScore) {
            bestSynthScore = total;
            bestSynth = cand;
          }
        }

        return jsonRes({
          ok: true,
          workers: assignedWorkers,
          synthesizer: {
            provider: bestSynth.provider,
            id: bestSynth.id,
            latencyMs: bestSynth.latencyMs
          },
          verifiedPool: verified,
          probeResults,
          providerSummary
        });
      } catch (err) {
        return jsonRes({ error: "AUTO_SELECT_ERROR", message: err.message || "Gagal memilih model otomatis." }, 500);
      }
    }


    // 3.5 Model Health & Cooldown Management (View + Reset)
    if (url.pathname === "/api/model-health" && request.method === "GET") {
      try {
        // Determine providers the current user actually has configured (never leak Owner's models to unconfigured accounts!)
        const activeProviderSet = new Set();
        if (allowServerKeys) {
          if (collectEnvKeys(env, "GROQ_API_KEY").length > 0) activeProviderSet.add("groq");
          if (collectEnvKeys(env, "OPENROUTER_API_KEY").length > 0) activeProviderSet.add("openrouter");
          if (collectEnvKeys(env, "GEMINI_API_KEY").length > 0) activeProviderSet.add("gemini");
          if (collectEnvKeys(env, "NVIDIA_API_KEY").length > 0) activeProviderSet.add("nvidia");
        }
        if (env.DB && activeUserId) {
          const userDbKeys = await loadUserApiKeysFromDb(env.DB, env, activeUserId);
          for (const p of ALL_PROVIDERS) {
            if (Array.isArray(userDbKeys[p]) && userDbKeys[p].length > 0) activeProviderSet.add(p);
          }
        }
        // Optional client-declared local providers (only when D1 is absent / unsaved local keys)
        const qProvs = String(url.searchParams.get("providers") || "").trim();
        if (!env.DB && qProvs) {
          for (const qp of qProvs.split(",")) {
            const clean = qp.trim().toLowerCase();
            if (ALL_PROVIDERS.includes(clean)) activeProviderSet.add(clean);
          }
        }

        const now = Date.now();
        if (activeProviderSet.size === 0) {
          return jsonRes({ ok: true, items: [], noActiveKeys: true, now });
        }

        const healthMap = await loadHealthMap(env.DB, true);
        const items = Object.keys(healthMap).map(k => {
          const parts = k.split("::");
          const prov = (parts[0] || "").toLowerCase();
          if (!activeProviderSet.has(prov)) return null;
          const h = healthMap[k];
          const remMs = Math.max(0, (Number(h.cooldownUntil) || 0) - now);
          return {
            provider: prov,
            modelId: parts.slice(1).join("::") || "",
            status: remMs > 0 ? (h.status || "cooldown") : (h.status === "ok" ? "ok" : "ready"),
            rawStatus: h.status || "unknown",
            latencyMs: Number(h.latencyMs) || 0,
            inCooldown: remMs > 0,
            cooldownRemainingSec: Math.ceil(remMs / 1000),
            lastError: h.lastError || "",
            updatedAt: Number(h.updatedAt) || 0
          };
        }).filter(Boolean).sort((a, b) => {
          if (a.inCooldown !== b.inCooldown) return a.inCooldown ? -1 : 1;
          return (b.updatedAt || 0) - (a.updatedAt || 0);
        });
        return jsonRes({ ok: true, items, now });
      } catch (err) {
        return jsonRes({ error: "HEALTH_LIST_ERROR", message: err.message || "Gagal memuat status model." }, 500);
      }
    }

    if (url.pathname === "/api/model-health/reset" && request.method === "POST") {
      try {
        const body = await request.json().catch(() => ({}));
        const prov = String(body.provider || "").trim().toLowerCase();
        const modelId = String(body.modelId || "").trim();
        const keyHash = String(body.keyHash || "").trim();
        const isAdminOwner = Boolean(!env.DB || (authState.user && authState.user.isOwner));

        if (!isAdminOwner && !(prov && keyHash)) {
          return jsonRes({ error: "FORBIDDEN", message: "Hanya Admin/Owner yang dapat mereset cooldown model global." }, 403);
        }

        if (prov && keyHash) {
          if (!isAdminOwner && env.DB && activeUserId) {
            const ownedKeys = await loadUserApiKeysFromDb(env.DB, env, activeUserId);
            const provList = Array.isArray(ownedKeys[prov]) ? ownedKeys[prov] : [];
            let ownsHash = false;
            for (const entry of provList) {
              if (!entry || !entry.key) continue;
              const h = (await sha256Hex("k:" + entry.key)).slice(0, 16).toLowerCase();
              if (h === keyHash.toLowerCase()) { ownsHash = true; break; }
            }
            if (!ownsHash) {
              return jsonRes({ error: "FORBIDDEN", message: "API key ini bukan milik akun kamu." }, 403);
            }
          }
          const kk = healthKey(prov, keyHash);
          delete memKeyHealthCache.map[kk];
          if (env.DB) {
            await env.DB.prepare("DELETE FROM key_health WHERE LOWER(provider) = ? AND LOWER(key_hash) = ?")
              .bind(prov, keyHash.toLowerCase()).run();
          }
        } else if (prov && modelId) {
          const k = healthKey(prov, modelId);
          delete memHealthCache.map[k];
          if (env.DB) {
            await env.DB.prepare("DELETE FROM model_health WHERE LOWER(provider) = ? AND LOWER(model_id) = ?")
              .bind(prov, modelId.toLowerCase()).run();
          }
        } else {
          memHealthCache = { loadedAt: 0, map: {} };
          memKeyHealthCache = { loadedAt: 0, map: {} };
          if (env.DB) {
            await env.DB.batch([
              env.DB.prepare("DELETE FROM model_health"),
              env.DB.prepare("DELETE FROM key_health")
            ]);
          }
        }
        return jsonRes({ ok: true });
      } catch (err) {
        return jsonRes({ error: "HEALTH_RESET_ERROR", message: err.message || "Gagal mereset cooldown." }, 500);
      }
    }

    // 3.6 Automatic Web Search Grounding (Dynamic Gemini Grounding -> DuckDuckGo -> Wikipedia Fallback; never raw 502!)
    if (url.pathname === "/api/web-search" && request.method === "POST") {
      try {
        const body = await request.json().catch(() => ({}));
        const query = String(body.query || "").trim().slice(0, 400);
        const lang = String(body.lang || "id").slice(0, 8);
        const includeImages = Boolean(body.includeImages);
        if (!query) return jsonRes({ error: "EMPTY_QUERY", message: "Query pencarian kosong." }, 400);

        const keys = await resolveKeysAsync(body, env, allowServerKeys, activeUserId);
        let searchResult = null;

        // Primary: Gemini Native Google Search Grounding (auto-skips models in cooldown!)
        if (keys.gemini && keys.gemini.length > 0) {
          const healthMap = await loadHealthMap(env.DB, false);
          searchResult = await runGeminiWebGrounding(query, lang, keys.gemini, healthMap);
          if (searchResult && searchResult.ok) {
            await incrementUsage(env.DB, "gemini", searchResult.model || "gemini-search-grounding", "", activeUserId, activeUserId);
          }
        }

        // Fallback 1: DuckDuckGo Lite / HTML
        if (!searchResult || !searchResult.ok) {
          searchResult = await runDuckDuckGoSearch(query);
        }

        // Fallback 2: Wikipedia OpenSearch API (extremely reliable from Cloudflare Workers)
        if (!searchResult || !searchResult.ok) {
          searchResult = await runWikipediaSearch(query, lang);
        }

        let images = [];
        if (includeImages) {
          try { images = await searchWebImages(query, 6); } catch (_) {}
        }

        if (!searchResult || !searchResult.ok) {
          return jsonRes({
            ok: true,
            degraded: true,
            engine: "none",
            summary: "",
            sources: [],
            images,
            contextText: "",
            warning: (searchResult && searchResult.error) || "Hasil pencarian web sementara terbatas."
          });
        }

        return jsonRes({
          ok: true,
          engine: searchResult.engine,
          summary: searchResult.summary || "",
          sources: searchResult.sources || [],
          images,
          contextText: searchResult.contextText || ""
        });
      } catch (err) {
        return jsonRes({
          ok: true,
          degraded: true,
          engine: "none",
          summary: "",
          sources: [],
          images: [],
          contextText: "",
          warning: err.message || "Web search fallback"
        });
      }
    }

    // 3.7 Cross-Model Global User Memory (Multi-User Scoped CRUD + Auto-Extract)
    if (url.pathname === "/api/user-memory" && request.method === "GET") {
      try {
        const items = await loadUserMemories(env.DB, activeUserId);
        return jsonRes({ ok: true, memories: items });
      } catch (err) {
        return jsonRes({ error: "MEMORY_READ_ERROR", message: err.message || "Gagal memuat memori user." }, 500);
      }
    }

    if (url.pathname === "/api/user-memory" && request.method === "POST") {
      if (!env.DB) return jsonRes({ error: "DB_NOT_CONFIGURED", message: "Database D1 diperlukan untuk menyimpan Memori User." }, 503);
      try {
        const body = await request.json().catch(() => null);
        if (!body || typeof body !== "object") return jsonRes({ error: "INVALID_JSON", message: "Format JSON tidak valid." }, 400);
        const fact = String(body.fact || "").trim().slice(0, 260);
        const category = String(body.category || "preferensi").trim().slice(0, 24) || "preferensi";
        const source = body.source === "auto" ? "auto" : "manual";
        if (!fact) return jsonRes({ error: "EMPTY_FACT", message: "Isi memori tidak boleh kosong." }, 400);

        const existing = await loadUserMemories(env.DB, activeUserId);
        const dup = existing.find(m => m.fact.toLowerCase() === fact.toLowerCase());
        if (dup) return jsonRes({ ok: true, memory: dup, duplicate: true });
        if (existing.length >= 80) {
          return jsonRes({ error: "MEMORY_LIMIT", message: "Maksimal 80 item memori. Hapus item lama terlebih dahulu." }, 400);
        }

        const id = "um_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
        const now = Date.now();
        await env.DB.prepare(
          "INSERT INTO user_memories (id, user_id, fact, category, source, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
        ).bind(id, activeUserId, fact, category, source, now, now).run();
        return jsonRes({ ok: true, memory: { id, fact, category, source, createdAt: now, updatedAt: now } });
      } catch (err) {
        return jsonRes({ error: "MEMORY_ADD_ERROR", message: err.message || "Gagal menambah memori." }, 500);
      }
    }

    if (url.pathname === "/api/user-memory" && request.method === "DELETE") {
      if (!env.DB) return jsonRes({ ok: true });
      try {
        await env.DB.prepare("DELETE FROM user_memories WHERE user_id = ?").bind(activeUserId).run();
        return jsonRes({ ok: true });
      } catch (err) {
        return jsonRes({ error: "MEMORY_CLEAR_ERROR", message: err.message || "Gagal menghapus memori." }, 500);
      }
    }

    const userMemItemMatch = url.pathname.match(/^\/api\/user-memory\/([^/]+)$/);
    if (userMemItemMatch && userMemItemMatch[1] !== "extract") {
      const memId = decodeURIComponent(userMemItemMatch[1]);
      if (!env.DB) return jsonRes({ error: "DB_NOT_CONFIGURED", message: "Database D1 diperlukan." }, 503);
      if (request.method === "PUT") {
        try {
          const body = await request.json();
          const fact = String(body.fact || "").trim().slice(0, 260);
          const category = String(body.category || "preferensi").trim().slice(0, 24);
          if (!fact) return jsonRes({ error: "EMPTY_FACT", message: "Isi memori tidak boleh kosong." }, 400);
          await env.DB.prepare("UPDATE user_memories SET fact = ?, category = ?, updated_at = ? WHERE id = ? AND user_id = ?")
            .bind(fact, category, Date.now(), memId, activeUserId).run();
          return jsonRes({ ok: true });
        } catch (err) {
          return jsonRes({ error: "MEMORY_UPDATE_ERROR", message: err.message || "Gagal memperbarui memori." }, 500);
        }
      }
      if (request.method === "DELETE") {
        try {
          await env.DB.prepare("DELETE FROM user_memories WHERE id = ? AND user_id = ?").bind(memId, activeUserId).run();
          return jsonRes({ ok: true });
        } catch (err) {
          return jsonRes({ error: "MEMORY_DELETE_ERROR", message: err.message || "Gagal menghapus memori." }, 500);
        }
      }
    }

    if (url.pathname === "/api/user-memory/extract" && request.method === "POST") {
      try {
        if (!env.DB) return jsonRes({ ok: true, added: [] });
        const body = await request.json();
        const keys = await resolveKeysAsync(body, env, allowServerKeys, activeUserId);
        if (!hasAnyKey(keys)) return jsonRes({ ok: true, added: [] });
        const userPrompt = String(body.prompt || "").trim().slice(0, 1400);
        if (userPrompt.length < 10) return jsonRes({ ok: true, added: [] });

        const existing = await loadUserMemories(env.DB, activeUserId);
        if (existing.length >= 80) return jsonRes({ ok: true, added: [] });
        const existingList = existing.map(m => "- " + m.fact).join("\n");

        const sys =
          "Extract personal facts, identity details, preferences, devices, location, study/work, active projects, or explicit 'remember this' instructions stated by the user. " +
          "Keep each fact concise in the user's language (max 180 chars). Skip facts already in Existing memories. " +
          "Return ONLY a valid JSON array (0 to 3 items): [{\"fact\": \"...\", \"category\": \"profil|preferensi|proyek|teknis\"}]. If none, return []. No markdown or prose.";

        const res = await callMultiProvider({
          preferredProvider: "auto",
          preferredModel: "auto",
          rolePrompt: "synthesis",
          messages: [
            { role: "system", content: sys },
            { role: "user", content: "Existing memories:\n" + (existingList || "(empty)") + "\n\nLatest user message:\n" + userPrompt }
          ],
          keys,
          db: env.DB,
          referer: request.url,
          temperature: 0.1,
          stream: false
        });
        if (!res.ok) return jsonRes({ ok: true, added: [] });
        await incrementUsage(env.DB, res.provider, res.usedModel, res.usedKeyHash, activeUserId, res.totalTokens || 0);

        const raw = String(res.text || "").trim().replace(/^```(?:json)?/i, "").replace(/```$/g, "").trim();
        let parsed = [];
        const arrMatch = raw.match(/\[[\s\S]*\]/);
        if (arrMatch) {
          try { parsed = JSON.parse(arrMatch[0]); } catch (_) {}
        } else {
          // Fallback: parse single JSON object if model omitted brackets
          const objMatch = raw.match(/\{[\s\S]*\}/);
          if (objMatch) {
            try {
              const single = JSON.parse(objMatch[0]);
              if (single && single.fact) parsed = [single];
            } catch (_) {}
          }
        }
        const added = [];
        const existingLow = new Set(existing.map(m => m.fact.toLowerCase()));
        const now = Date.now();
        for (const it of (Array.isArray(parsed) ? parsed.slice(0, 3) : [])) {
          const fText = String((it && (it.fact || it.text || it.memory)) || "").trim().slice(0, 240);
          const catRaw = String((it && it.category) || "profil").trim().toLowerCase();
          const cat = ["profil", "preferensi", "proyek", "teknis"].includes(catRaw) ? catRaw : "profil";
          if (fText.length < 5 || existingLow.has(fText.toLowerCase())) continue;
          existingLow.add(fText.toLowerCase());
          const id = "um_" + now + "_" + Math.random().toString(36).slice(2, 6);
          await env.DB.prepare(
            "INSERT INTO user_memories (id, user_id, fact, category, source, created_at, updated_at) VALUES (?, ?, ?, ?, 'auto', ?, ?)"
          ).bind(id, activeUserId, fText, cat, now, now).run();
          added.push({ id, fact: fText, category: cat, source: "auto", createdAt: now, updatedAt: now });
        }
        return jsonRes({ ok: true, added });
      } catch (_) {
        return jsonRes({ ok: true, added: [] });
      }
    }

    // 3.8 High-Resolution Chat Image Retrieval (D1 `chat_images`, user-isolated)
    const imgMatch = url.pathname.match(/^\/api\/images\/([^/]+)$/);
    if (imgMatch && request.method === "GET") {
      if (!env.DB) return jsonRes({ error: "DB_NOT_CONFIGURED", message: "Database D1 belum aktif." }, 503);
      try {
        const imgId = decodeURIComponent(imgMatch[1]);
        const row = activeUserId
          ? await env.DB.prepare(
              "SELECT ci.id, ci.data_url FROM chat_images ci INNER JOIN chats c ON c.id = ci.chat_id WHERE ci.id = ? AND c.user_id = ?"
            ).bind(imgId, activeUserId).first()
          : await env.DB.prepare("SELECT id, data_url FROM chat_images WHERE id = ?").bind(imgId).first();
        if (!row || !row.data_url) return jsonRes({ error: "NOT_FOUND", message: "Gambar tidak ditemukan." }, 404);
        return jsonRes({ ok: true, id: row.id, dataUrl: row.data_url });
      } catch (err) {
        return jsonRes({ error: "IMAGE_READ_ERROR", message: err.message || "Gagal memuat gambar." }, 500);
      }
    }

    // 5. Daily Usage Endpoint (GET & POST — per-provider & per-API-key quota + accurate provider reset timestamps)
    if (url.pathname === "/api/usage" && (request.method === "GET" || request.method === "POST")) {
      const now = Date.now();
      const todayUtc = getUtcDateKey();
      const todayPt = getPacificDateKey();
      const resetUtc = getNextUtcMidnightMs();
      const resetPt = getNextPacificMidnightMs();
      const providerResets = {
        groq: resetUtc,
        openrouter: resetUtc,
        gemini: resetPt,
        nvidia: resetUtc
      };
      const providerResetRules = {
        groq: "00:00 UTC",
        openrouter: "00:00 UTC",
        gemini: "00:00 PT",
        nvidia: "00:00 UTC"
      };
      const providerDateKeys = {
        groq: todayUtc,
        openrouter: todayUtc,
        gemini: todayPt,
        nvidia: todayUtc
      };

      let localCounts = { groq: 0, openrouter: 0, gemini: 0, nvidia: 0 };
      let localHashes = null;
      let localKeysMeta = null;
      if (request.method === "POST") {
        try {
          const b = await request.json();
          if (b && b.localKeysMeta && typeof b.localKeysMeta === "object") {
            localKeysMeta = b.localKeysMeta;
          }
          if (b && b.localKeyHashes && typeof b.localKeyHashes === "object") {
            localHashes = b.localKeyHashes;
          }
          if (b && b.localKeyCounts && typeof b.localKeyCounts === "object") {
            for (const p of ALL_PROVIDERS) {
              localCounts[p] = Math.max(0, Math.min(MAX_KEYS_PER_PROVIDER, Number(b.localKeyCounts[p]) || 0));
            }
          }
        } catch (_) {}
      }

      const envKeyRaw = allowServerKeys ? {
        groq: collectEnvKeys(env, "GROQ_API_KEY"),
        openrouter: collectEnvKeys(env, "OPENROUTER_API_KEY"),
        gemini: collectEnvKeys(env, "GEMINI_API_KEY"),
        nvidia: collectEnvKeys(env, "NVIDIA_API_KEY")
      } : { groq: [], openrouter: [], gemini: [], nvidia: [] };
      const dbUserAccounts = (env.DB && activeUserId) ? await loadUserApiKeysFromDb(env.DB, env, activeUserId) : null;
      if (dbUserAccounts && (!localKeysMeta || ALL_PROVIDERS.every(p => !localKeysMeta[p] || localKeysMeta[p].length === 0))) {
        localKeysMeta = {};
        for (const p of ALL_PROVIDERS) {
          const arr = Array.isArray(dbUserAccounts[p]) ? dbUserAccounts[p] : [];
          localKeysMeta[p] = [];
          for (const item of arr) {
            if (!item || !item.key) continue;
            localKeysMeta[p].push({
              hash: (await sha256Hex("k:" + item.key)).slice(0, 16),
              label: item.label || "Akun",
              masked: maskApiKey(item.key)
            });
          }
        }
      }

      const usage = { groq: 0, openrouter: 0, gemini: 0, nvidia: 0 };
      const tokenUsage = { groq: 0, openrouter: 0, gemini: 0, nvidia: 0 };
      let topModels = [];
      const keyUsageMap = {};
      const keyTokenMap = {};
      const keyHealthMap = await loadKeyHealthMap(env.DB, true);

      if (env.DB) {
        try {
          const dateList = todayPt === todayUtc ? [todayUtc] : [todayUtc, todayPt];
          const qPlaceholders = dateList.map(() => "?").join(",");
          const [{ results: uProvRows }, { results: uModRows }, { results: keyRows }] = await Promise.all([
            env.DB.prepare("SELECT usage_date, provider, count, tokens FROM user_daily_usage WHERE user_id = ? AND usage_date IN (" + qPlaceholders + ")").bind(activeUserId, ...dateList).all(),
            env.DB.prepare(
              "SELECT provider, model_id, SUM(count) AS total_cnt, SUM(tokens) AS total_tok FROM user_daily_model_usage WHERE user_id = ? AND usage_date IN (" + qPlaceholders + ") GROUP BY provider, model_id ORDER BY total_cnt DESC LIMIT 8"
            ).bind(activeUserId, ...dateList).all(),
            env.DB.prepare(
              "SELECT usage_date, provider, key_hash, count, tokens FROM daily_key_usage WHERE usage_date IN (" + qPlaceholders + ")"
            ).bind(...dateList).all()
          ]);
          let provRows = uProvRows || [];
          let modRows = uModRows || [];
          if (provRows.length === 0 && authState.user && authState.user.isOwner) {
            const [legProv, legMod] = await Promise.all([
              env.DB.prepare("SELECT usage_date, provider, count FROM daily_usage WHERE usage_date IN (" + qPlaceholders + ")").bind(...dateList).all(),
              env.DB.prepare("SELECT provider, model_id, SUM(count) AS total_cnt FROM daily_model_usage WHERE usage_date IN (" + qPlaceholders + ") GROUP BY provider, model_id ORDER BY total_cnt DESC LIMIT 8").bind(...dateList).all()
            ]);
            provRows = legProv.results || [];
            modRows = legMod.results || [];
          }
          for (const row of provRows || []) {
            if (Object.prototype.hasOwnProperty.call(usage, row.provider) && row.usage_date === providerDateKeys[row.provider]) {
              usage[row.provider] = Number(row.count) || 0;
              tokenUsage[row.provider] = Number(row.tokens) || 0;
            }
          }
          topModels = (modRows || []).map(r => ({
            provider: r.provider,
            modelId: r.model_id,
            count: Number(r.total_cnt) || 0,
            tokens: Number(r.total_tok) || 0
          }));
          for (const kr of keyRows || []) {
            if (kr.usage_date === providerDateKeys[kr.provider]) {
              const hk = healthKey(kr.provider, kr.key_hash);
              keyUsageMap[hk] = Number(kr.count) || 0;
              keyTokenMap[hk] = Number(kr.tokens) || 0;
            }
          }
        } catch (_) {}
      }

      const keyTotals = {};
      const keyDetails = {};

      for (const p of ALL_PROVIDERS) {
        const mergedList = [];
        const seenH = new Set();

        // 1. Server Secret keys first (Slot #1..#N, locked in Cloudflare Runtime Variables/Secrets)
        for (let ei = 0; ei < envKeyRaw[p].length; ei++) {
          const rawK = envKeyRaw[p][ei];
          const h = (await sha256Hex("k:" + rawK)).slice(0, 16);
          if (seenH.has(h)) continue;
          seenH.add(h);
          mergedList.push({
            hash: h,
            label: "Cloudflare Secret #" + (ei + 1),
            masked: maskApiKey(rawK),
            source: "server"
          });
        }

        // 2. Local Web keys next (Slot #(N+1).., never overwriting Cloudflare Secrets)
        const locArr = (localKeysMeta && Array.isArray(localKeysMeta[p])) ? localKeysMeta[p].slice(0, MAX_KEYS_PER_PROVIDER) : [];
        if (locArr.length > 0) {
          for (let li = 0; li < locArr.length; li++) {
            const it = locArr[li] || {};
            const h = String(it.hash || "").trim().slice(0, 16);
            if (!h || seenH.has(h)) continue;
            seenH.add(h);
            mergedList.push({
              hash: h,
              label: String(it.label || ("Akun #" + (mergedList.length + 1))).trim().slice(0, 32),
              masked: String(it.masked || "••••").slice(0, 20),
              source: "local"
            });
          }
        } else if (localHashes && Array.isArray(localHashes[p])) {
          for (let li = 0; li < localHashes[p].slice(0, MAX_KEYS_PER_PROVIDER).length; li++) {
            const h = String(localHashes[p][li] || "").trim().slice(0, 16);
            if (!h || seenH.has(h)) continue;
            seenH.add(h);
            mergedList.push({
              hash: h,
              label: "Akun #" + (mergedList.length + 1),
              masked: "••••",
              source: "local"
            });
          }
        }

        const limitedMerged = mergedList.slice(0, MAX_KEYS_PER_PROVIDER);
        const perKeyCap = DAILY_LIMITS[p] || 100;
        const perKeyTokCap = DAILY_TOKEN_LIMITS[p] || 500000;
        let trackedKeySum = 0;
        let trackedKeyTokSum = 0;

        keyDetails[p] = limitedMerged.map((entry, idx) => {
          const hk = healthKey(p, entry.hash);
          const usedCnt = Number(keyUsageMap[hk]) || 0;
          const usedTok = Number(keyTokenMap[hk]) || 0;
          trackedKeySum += usedCnt;
          trackedKeyTokSum += usedTok;
          const kh = keyHealthMap[hk];
          const remCdMs = kh ? Math.max(0, (Number(kh.cooldownUntil) || 0) - now) : 0;
          return {
            index: idx + 1,
            hash: entry.hash,
            label: entry.label,
            masked: entry.masked,
            source: entry.source,
            used: usedCnt,
            limit: perKeyCap,
            remaining: Math.max(0, perKeyCap - usedCnt),
            tokensUsed: usedTok,
            tokenLimit: perKeyTokCap,
            tokensRemaining: Math.max(0, perKeyTokCap - usedTok),
            inCooldown: remCdMs > 0,
            status: remCdMs > 0 ? (kh.status || "rate_limited") : "ok",
            cooldownRemainingSec: Math.ceil(remCdMs / 1000),
            lastError: remCdMs > 0 ? (kh.lastError || "") : "",
            resetAt: providerResets[p],
            resetRule: providerResetRules[p]
          };
        });

        // Keep per-key and per-platform counters reconciled cleanly
        if (keyDetails[p].length > 0 && usage[p] > trackedKeySum) {
          const diff = usage[p] - trackedKeySum;
          keyDetails[p][0].used += diff;
          keyDetails[p][0].remaining = Math.max(0, keyDetails[p][0].limit - keyDetails[p][0].used);
        }
        if (keyDetails[p].length > 0 && tokenUsage[p] > trackedKeyTokSum) {
          const tokDiff = tokenUsage[p] - trackedKeyTokSum;
          keyDetails[p][0].tokensUsed += tokDiff;
          keyDetails[p][0].tokensRemaining = Math.max(0, keyDetails[p][0].tokenLimit - keyDetails[p][0].tokensUsed);
        } else if (trackedKeyTokSum > tokenUsage[p]) {
          tokenUsage[p] = trackedKeyTokSum;
        }

        const countKeys = limitedMerged.length > 0 ? limitedMerged.length : (envKeyRaw[p].length + localCounts[p]);
        keyTotals[p] = Math.max(0, Math.min(MAX_KEYS_PER_PROVIDER, countKeys));
      }

      const limits = {
        groq: DAILY_LIMITS.groq * keyTotals.groq,
        openrouter: DAILY_LIMITS.openrouter * keyTotals.openrouter,
        gemini: DAILY_LIMITS.gemini * keyTotals.gemini,
        nvidia: DAILY_LIMITS.nvidia * keyTotals.nvidia
      };
      const tokenLimits = {
        groq: DAILY_TOKEN_LIMITS.groq * keyTotals.groq,
        openrouter: DAILY_TOKEN_LIMITS.openrouter * keyTotals.openrouter,
        gemini: DAILY_TOKEN_LIMITS.gemini * keyTotals.gemini,
        nvidia: DAILY_TOKEN_LIMITS.nvidia * keyTotals.nvidia
      };

      return jsonRes({
        dateUtc: todayUtc,
        resetAt: resetUtc,
        providerResets,
        providerResetRules,
        usage,
        limits,
        tokenUsage,
        tokenLimits,
        keyTotals,
        keyDetails,
        topModels
      });
    }

    // 6. Webpage Reader Endpoint (SSRF-safe)
    if (url.pathname === "/api/fetch-url" && request.method === "POST") {
      try {
        const body = await request.json();
        const rawUrl = String(body.url || "").trim();
        const safeUrl = validatePublicUrl(rawUrl);
        if (!safeUrl.ok) {
          return jsonRes({ error: "INVALID_URL", message: safeUrl.reason }, 400);
        }

        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 9000);
        let resp;
        let currentHref = safeUrl.href;
        let currentHost = safeUrl.hostname;
        try {
          for (let hop = 0; hop < 4; hop++) {
            resp = await fetch(currentHref, {
              method: "GET",
              redirect: "manual",
              signal: ctrl.signal,
              headers: {
                "User-Agent": "SolarMindReader/7.0 (+https://solarmind.workers.dev)",
                "Accept": "text/html,text/plain,application/json,application/xml;q=0.9,*/*;q=0.5"
              }
            });
            if ([301, 302, 303, 307, 308].includes(resp.status)) {
              const loc = resp.headers.get("Location");
              if (!loc) break;
              let resolvedLoc = "";
              try { resolvedLoc = new URL(loc, currentHref).href; } catch (_) {
                return jsonRes({ error: "INVALID_REDIRECT", message: "Redirect URL tidak valid." }, 400);
              }
              const hopCheck = validatePublicUrl(resolvedLoc);
              if (!hopCheck.ok) {
                return jsonRes({ error: "BLOCKED_REDIRECT", message: "Redirect ke alamat privat/lokal diblokir demi keamanan." }, 400);
              }
              currentHref = hopCheck.href;
              currentHost = hopCheck.hostname;
              continue;
            }
            break;
          }
        } finally {
          clearTimeout(timer);
        }
        safeUrl.href = currentHref;
        safeUrl.hostname = currentHost;

        if (!resp.ok) {
          return jsonRes({ error: "FETCH_FAILED", message: "Gagal membuka URL (HTTP " + resp.status + ")" }, 502);
        }

        const ctype = (resp.headers.get("content-type") || "").toLowerCase();
        const rawText = (await resp.text()).slice(0, 350000);
        let title = safeUrl.hostname;
        let content = "";

        if (ctype.includes("text/html") || rawText.trim().startsWith("<")) {
          const tMatch = rawText.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
          if (tMatch && tMatch[1]) {
            title = decodeHtmlEntities(tMatch[1].replace(/\s+/g, " ").trim()).slice(0, 120);
          }
          content = htmlToReadableText(rawText);
        } else {
          content = rawText;
        }

        content = content.trim().slice(0, 16000);
        if (!content) {
          return jsonRes({ error: "EMPTY_CONTENT", message: "Halaman tidak memiliki teks yang bisa dibaca." }, 422);
        }

        return jsonRes({ ok: true, url: safeUrl.href, title, content, charCount: content.length });
      } catch (err) {
        return jsonRes({ error: "FETCH_ERROR", message: err.name === "AbortError" ? "Waktu baca URL habis (timeout 9d)." : (err.message || "Gagal membaca halaman web.") }, 502);
      }
    }

    // 7. Model Health Check Endpoint (also resolves "auto" models & updates D1 model_health)
    if (url.pathname === "/api/health-check" && request.method === "POST") {
      try {
        const body = await request.json();
        const keys = await resolveKeysAsync(body, env, allowServerKeys, activeUserId);
        if (!hasAnyKey(keys)) {
          return jsonRes({ error: "NO_API_KEY", message: "Belum ada API key provider yang aktif." }, 401);
        }
        const targets = Array.isArray(body.models) ? body.models.slice(0, 8) : [];
        if (targets.length === 0) return jsonRes({ results: [] });

        const catalogData = await getLiveCatalog(keys, env.DB, false);
        const healthMap = await loadHealthMap(env.DB);
        const assignedInProbe = [];

        const resolvedTargets = targets.map(item => {
          let reqModel = String(item.id || "").trim();
          let reqProv = String(item.provider || "auto");
          if (!reqModel || reqModel === "auto") {
            const pick = pickBestCatalogModel(catalogData.catalog, healthMap, keys, reqProv, item.role || "", false, assignedInProbe);
            if (pick) {
              reqModel = pick.id;
              reqProv = pick.provider;
              assignedInProbe.push(healthKey(pick.provider, pick.id));
            }
          }
          return { id: reqModel, provider: reqProv, role: item.role || "", wasAuto: !item.id || item.id === "auto" };
        });

        const results = await Promise.all(resolvedTargets.map(async (item) => {
          const reqModel = item.id;
          const prov = detectProvider(item.provider, reqModel, keys);
          const keyList = keys[prov] || [];

          if (!reqModel || keyList.length === 0) {
            return { id: reqModel || "auto", provider: prov, role: item.role || "", ok: false, latencyMs: 0, status: 401, error: "API key " + prov + " tidak tersedia" };
          }

          const started = Date.now();
          let lastRes = { ok: false, status: 500, errorMessage: "Probe gagal" };
          let usedKeyIdx = 0;

          for (let kIdx = 0; kIdx < keyList.length; kIdx++) {
            const ctrl = new AbortController();
            const timer = setTimeout(() => ctrl.abort(), 9500);
            try {
              const probe = await fetchOpenAICompat(
                prov, keyList[kIdx], reqModel, null,
                [{ role: "user", content: "Reply with OK only." }],
                0.1, false, request.url, { maxTokens: 6, signal: ctrl.signal }
              );
              clearTimeout(timer);
              lastRes = probe;
              usedKeyIdx = kIdx + 1;
              if (probe.ok) break;
              if (![401, 402, 403, 429].includes(probe.status)) break;
            } catch (e) {
              clearTimeout(timer);
              lastRes = { ok: false, status: 504, errorMessage: e.name === "AbortError" ? "Timeout (>9.5s)" : (e.message || "Network error") };
              break;
            }
          }

          const latencyMs = Date.now() - started;
          await recordModelHealth(env.DB, prov, reqModel, lastRes.ok, lastRes.status, latencyMs, lastRes.errorMessage);
          if (lastRes.ok) await incrementUsage(env.DB, prov, reqModel, (await sha256Hex("k:" + keyList[usedKeyIdx - 1])).slice(0, 16));

          return {
            id: reqModel,
            usedModel: lastRes.usedModel || reqModel,
            provider: prov,
            role: item.role || "",
            wasAuto: item.wasAuto,
            ok: Boolean(lastRes.ok),
            latencyMs,
            status: lastRes.ok ? 200 : (lastRes.status || 502),
            keyIndex: usedKeyIdx,
            keyTotal: keyList.length,
            error: lastRes.ok ? "" : (lastRes.errorMessage || "Gagal")
          };
        }));

        return jsonRes({ ok: true, results });
      } catch (err) {
        return jsonRes({ error: "HEALTH_ERROR", message: err.message || "Health check gagal." }, 500);
      }
    }

    // 8. AI Preset Generator
    if (url.pathname === "/api/generate-preset" && request.method === "POST") {
      try {
        const body = await request.json();
        const keys = await resolveKeysAsync(body, env, allowServerKeys, activeUserId);
        if (!hasAnyKey(keys)) {
          return jsonRes({ error: "NO_API_KEY", message: "Belum ada API key provider yang aktif." }, 401);
        }
        const keyword = String(body.keyword || "").trim();
        const lang = body.lang === "en" ? "en" : "id";
        if (!keyword) {
          return jsonRes({ error: "EMPTY_KEYWORD", message: "Kata kunci preset tidak boleh kosong." }, 400);
        }

        const sysPrompt = lang === "en"
          ? "You are an expert Prompt Engineer. Convert the user's short keyword into a rich, structured, production-grade System Prompt Preset. Return ONLY valid JSON with keys: {\"name\": \"Short Title (max 32 chars)\", \"prompt\": \"Comprehensive multi-section system instructions with role, standards, formatting rules, and quality constraints\"}. No markdown fences."
          : "Kamu adalah Prompt Engineer ahli. Kembangkan kata kunci singkat pengguna menjadi System Prompt Preset yang kompleks, terstruktur, dan siap pakai untuk AI profesional. Kembalikan HANYA JSON valid dengan format: {\"name\": \"Judul Singkat (maks 32 karakter)\", \"prompt\": \"Instruksi sistem lengkap mencakup peran ahli, standar kualitas, aturan format output, dan batasan ketepatan\"}. Tanpa markdown code fence.";

        const res = await callMultiProvider({
          preferredProvider: "auto",
          preferredModel: "auto",
          rolePrompt: "synthesis",
          messages: [
            { role: "system", content: sysPrompt },
            { role: "user", content: "Keyword preset: " + keyword }
          ],
          keys,
          db: env.DB,
          referer: request.url,
          temperature: 0.6,
          stream: false
        });

        if (!res.ok) return jsonRes({ error: "GEN_FAILED", message: res.errorMessage }, 502);
        await incrementUsage(env.DB, res.provider, res.usedModel, res.usedKeyHash, activeUserId, res.totalTokens || 0);

        let parsed = null;
        const rawText = String(res.text || "").trim();
        const jsonMatch = rawText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          try { parsed = JSON.parse(jsonMatch[0]); } catch (_) {}
        }

        if (!parsed || !parsed.prompt) {
          return jsonRes({ name: keyword.slice(0, 32), prompt: rawText });
        }
        return jsonRes({ name: String(parsed.name || keyword).slice(0, 40), prompt: String(parsed.prompt).trim() });
      } catch (err) {
        return jsonRes({ error: "SERVER_ERROR", message: err.message || "Gagal membuat preset." }, 500);
      }
    }

    // 9. Automatic Long-Term Memory Summarizer (D1)
    if (url.pathname === "/api/summarize-memory" && request.method === "POST") {
      try {
        const body = await request.json();
        const keys = await resolveKeysAsync(body, env, allowServerKeys, activeUserId);
        if (!hasAnyKey(keys)) return jsonRes({ error: "NO_API_KEY", message: "No API key" }, 401);
        const existingSummary = String(body.existingSummary || "").trim();
        const turns = Array.isArray(body.turns) ? body.turns : [];
        if (turns.length === 0) return jsonRes({ summary: existingSummary });

        const transcript = turns.map((t, i) =>
          "Turn " + (i + 1) + ":\nUser: " + String(t.prompt || "").slice(0, 600) +
          "\nAssistant: " + String(t.finalReply || "").slice(0, 900)
        ).join("\n\n");

        const lang = body.lang === "en" ? "en" : "id";
        const sys = lang === "en"
          ? "Compress the conversation history into a concise, factual long-term memory summary (max 10 bullet points, under 1100 characters). Preserve user goals, key technical decisions, stack/code names, constraints, and unresolved questions."
          : "Ringkas riwayat percakapan berikut menjadi memori jangka panjang yang padat dan faktual (maksimal 10 poin singkat, di bawah 1100 karakter). Pertahankan tujuan pengguna, keputusan teknis, nama file/kode/variabel penting, batasan, dan hal yang belum selesai.";

        const userMsg = (existingSummary ? ("Ringkasan memori sebelumnya:\n" + existingSummary + "\n\n") : "") +
          "Percakapan tambahan yang perlu digabung ke memori:\n" + transcript;

        const res = await callMultiProvider({
          preferredProvider: "auto",
          preferredModel: "auto",
          rolePrompt: "synthesis",
          messages: [{ role: "system", content: sys }, { role: "user", content: userMsg }],
          keys,
          db: env.DB,
          referer: request.url,
          temperature: 0.25,
          stream: false
        });

        if (!res.ok) return jsonRes({ error: "SUMMARIZE_FAILED", message: res.errorMessage }, 502);
        await incrementUsage(env.DB, res.provider, res.usedModel, res.usedKeyHash, activeUserId, res.totalTokens || 0);
        const summary = String(res.text || "").trim().slice(0, 1600);

        const uptoTurn = Number.isInteger(Number(body.memoryUptoTurn)) ? Math.max(0, Number(body.memoryUptoTurn)) : 0;
        if (env.DB && body.chatId && summary) {
          try {
            await env.DB.prepare("UPDATE chats SET memory_summary = ?, memory_upto_turn = CASE WHEN ? > memory_upto_turn THEN ? ELSE memory_upto_turn END WHERE id = ? AND user_id = ?")
              .bind(summary, uptoTurn, uptoTurn, String(body.chatId), activeUserId).run();
          } catch (_) {}
        }

        return jsonRes({ summary, provider: res.provider, usedModel: res.usedModel });
      } catch (err) {
        return jsonRes({ error: "SERVER_ERROR", message: err.message || "Summarize error" }, 500);
      }
    }

    // 10. Stage 1.5: Debate / Peer Review Critique Endpoint
    if (url.pathname === "/api/peer-review" && request.method === "POST") {
      try {
        const body = await request.json();
        const keys = await resolveKeysAsync(body, env, allowServerKeys, activeUserId);
        if (!hasAnyKey(keys)) return jsonRes({ error: "NO_API_KEY", message: "Belum ada API key aktif." }, 401);

        const prompt = String(body.prompt || "").trim();
        const drafts = Array.isArray(body.drafts) ? body.drafts : [];
        const reviewerIdx = Number(body.reviewerIdx) || 0;
        const lang = body.lang === "en" ? "en" : "id";
        if (!prompt || drafts.length < 2) {
          return jsonRes({ error: "INVALID_INPUT", message: "Butuh minimal 2 draf untuk Peer Review." }, 400);
        }

        const others = drafts
          .map((d, i) => ({ d, i }))
          .filter(x => x.i !== reviewerIdx)
          .map(x => "=== Draf Model #" + (x.i + 1) + " (" + (x.d.usedModel || "AI") + ") ===\n" + smartClipDraft(x.d.text, 12000))
          .join("\n\n");

        const sys = lang === "en"
          ? "You are a sharp Peer Reviewer in a Multi-AI Debate. Critically audit the other AI models' drafts for the user's prompt. Identify: (1) Factual errors, bugs, or logical flaws, (2) Missing edge cases or security risks, (3) Strongest points worth keeping. Be direct, concrete, and concise (bullet points)."
          : "Kamu adalah Peer Reviewer kritis dalam Mode Debat Multi-AI. Audit draf model AI lain untuk prompt pengguna secara objektif dan tajam. Sebutkan: (1) Kesalahan fakta, bug kode, atau celah logika, (2) Edge-case atau risiko yang terlewat, (3) Poin terbaik yang layak dipertahankan. Jawab padat dalam poin konkret tanpa basa-basi.";

        const started = Date.now();
        const result = await callMultiProvider({
          preferredProvider: body.provider || "auto",
          preferredModel: body.model || "auto",
          rolePrompt: "critic",
          inputCapability: String(body.inputCapability || "general"),
          slotIndex: reviewerIdx,
          excludeModels: Array.isArray(body.excludeModels) ? body.excludeModels : [],
          messages: [
            { role: "system", content: [buildRuntimeTimeContextBlock(body.clientTimeContext, lang), buildOutputLanguageRuleBlock(), buildReasoningEffortBlock(body.reasoningEffort), sys].filter(Boolean).join("\n\n") },
            { role: "user", content: "Prompt Pengguna:\n" + prompt + "\n\nDraf model lain untuk dikritik:\n\n" + others }
          ],
          keys,
          db: env.DB,
          referer: request.url,
          temperature: clampTemp(body.temperature, 0.4),
          stream: false
        });
        const latencyMs = Date.now() - started;

        if (!result.ok) return jsonRes({ error: "REVIEW_ERROR", message: result.errorMessage }, 502);
        await incrementUsage(env.DB, result.provider, result.usedModel, result.usedKeyHash, activeUserId, result.totalTokens || 0);

        return jsonRes({
          reviewerIdx,
          reviewerModel: result.usedModel,
          provider: result.provider,
          text: result.text,
          latencyMs
        });
      } catch (err) {
        return jsonRes({ error: "SERVER_ERROR", message: err.message || "Peer review error" }, 500);
      }
    }

    // 11. Database CRUD
    if (url.pathname.startsWith("/api/chats") || url.pathname === "/api/settings") {
      if (!env.DB) return jsonRes({ error: "DB_NOT_CONFIGURED", message: "Binding D1 database (DB) belum dipasang." }, 503);
      try {
        return await handleDbRoutes(request, url, env.DB, activeUserId, authState.user);
      } catch (err) {
        return jsonRes({ error: "DB_ERROR", message: err.message || "Database error" }, 500);
      }
    }

    // 12. Stage 1: Parallel AI Worker (Live Role Auto-Pick + Per-Provider Cooldown Failover)
    if (url.pathname === "/api/worker" && request.method === "POST") {
      try {
        const body = await request.json();
        const keys = await resolveKeysAsync(body, env, allowServerKeys, activeUserId);
        if (!hasAnyKey(keys)) {
          return jsonRes({ error: "NO_API_KEY", message: "Belum ada API key provider yang diatur." }, 401);
        }

        const history = sanitizeMessages(body.messages);
        if (history.length === 0) {
          return jsonRes({ error: "EMPTY_PROMPT", message: "Prompt tidak boleh kosong." }, 400);
        }

        const hasImages = messagesContainImages(history);
        const sysParts = [];
        const timeBlock = buildRuntimeTimeContextBlock(body.clientTimeContext, body.lang);
        if (timeBlock) sysParts.push(timeBlock);
        sysParts.push(buildOutputLanguageRuleBlock());
        sysParts.push(buildDocOutputCapabilityBlock());
        const reasonBlock = buildReasoningEffortBlock(body.reasoningEffort);
        if (reasonBlock) sysParts.push(reasonBlock);
        const userMemBlock = await buildUserMemorySystemBlock(env.DB, activeUserId, body.userMemoryPrompt);
        if (userMemBlock) sysParts.push(userMemBlock);
        if (body.memorySummary && body.memorySummary.trim()) {
          sysParts.push("Ringkasan konteks awal percakapan ini (memori jangka panjang):\n" + body.memorySummary.trim());
        }
        if (body.personalizationPrompt && body.personalizationPrompt.trim()) {
          sysParts.push(body.personalizationPrompt.trim());
        }
        if (body.systemPrompt && body.systemPrompt.trim()) {
          sysParts.push(body.systemPrompt.trim());
        }
        if (body.rolePrompt && body.rolePrompt.trim()) {
          sysParts.push(
            "Peran kamu dalam tim kolaborasi Multi-AI: " + body.rolePrompt.trim() +
            ". Berikan analisis tajam, akurat, langsung ke inti tanpa basa-basi."
          );
        }

        const messages = sysParts.length > 0
          ? [{ role: "system", content: sysParts.join("\n\n") }, ...history]
          : history;

        const wantStream = Boolean(body.stream);
        const started = Date.now();
        const result = await callMultiProvider({
          preferredProvider: body.provider || "auto",
          preferredModel: body.model || "auto",
          rolePrompt: body.rolePrompt || "",
          inputCapability: String(body.inputCapability || (hasImages ? "vision" : "general")),
          slotIndex: Number(body.slotIndex) || 0,
          excludeModels: Array.isArray(body.excludeModels) ? body.excludeModels : [],
          messages,
          keys,
          db: env.DB,
          referer: request.url,
          temperature: clampTemp(body.temperature, 0.6),
          stream: wantStream,
          hasImages
        });
        const latencyMs = Date.now() - started;

        if (!result.ok) {
          return jsonRes({
            error: result.status === 429 ? "RATE_LIMIT" : "UPSTREAM_ERROR",
            message: result.errorMessage
          }, result.status >= 400 ? result.status : 502);
        }

        await incrementUsage(env.DB, result.provider, result.usedModel, result.usedKeyHash, activeUserId, wantStream ? 0 : (result.totalTokens || 0));

        if (wantStream) {
          return createUnifiedSseResponse(result.response, {
            usedModel: result.usedModel,
            provider: result.provider,
            wasFallback: result.wasFallback,
            failoverReason: result.failoverReason || ""
          }, {
            messages,
            keys,
            db: env.DB,
            referer: request.url,
            temperature: clampTemp(body.temperature, 0.6),
            hasImages,
            rolePrompt: body.rolePrompt || "",
            inputCapability: String(body.inputCapability || (hasImages ? "vision" : "general")),
            slotIndex: Number(body.slotIndex) || 0,
            excludeModels: Array.isArray(body.excludeModels) ? body.excludeModels.slice() : [],
            usedProvider: result.provider,
            usedModel: result.usedModel,
            usedKeyHash: result.usedKeyHash || "",
            userId: activeUserId
          });
        }

        return jsonRes({
          text: result.text,
          requestedModel: body.model || result.usedModel,
          usedModel: result.usedModel,
          provider: result.provider,
          wasFallback: result.wasFallback,
          failoverReason: result.failoverReason || "",
          latencyMs
        });
      } catch (err) {
        return jsonRes({ error: "SERVER_ERROR", message: err.message || "Internal error" }, 500);
      }
    }

    // 13. Stage 2/3 (or Fast Mode): SSE Streaming Final Synthesizer
    if (url.pathname === "/api/synthesize" && request.method === "POST") {
      try {
        const body = await request.json();
        const keys = await resolveKeysAsync(body, env, allowServerKeys, activeUserId);
        if (!hasAnyKey(keys)) {
          return jsonRes({ error: "NO_API_KEY", message: "Belum ada API key provider yang diatur." }, 401);
        }

        const mode = body.mode === "fast" ? "fast" : (body.mode === "debate" ? "debate" : "council");
        const lang = body.lang === "en" ? "en" : "id";
        let messages = [];
        let hasImages = false;

        const extraInstructions = [];
        const timeBlock = buildRuntimeTimeContextBlock(body.clientTimeContext, lang);
        if (timeBlock) extraInstructions.push(timeBlock);
        extraInstructions.push(buildOutputLanguageRuleBlock());
        extraInstructions.push(buildDocOutputCapabilityBlock());
        const reasonBlock = buildReasoningEffortBlock(body.reasoningEffort);
        if (reasonBlock) extraInstructions.push(reasonBlock);
        const userMemBlock = await buildUserMemorySystemBlock(env.DB, activeUserId, body.userMemoryPrompt);
        if (userMemBlock) extraInstructions.push(userMemBlock);
        if (body.memorySummary && body.memorySummary.trim()) {
          extraInstructions.push("Ringkasan konteks awal percakapan ini (memori jangka panjang):\n" + body.memorySummary.trim());
        }
        if (body.personalizationPrompt && body.personalizationPrompt.trim()) {
          extraInstructions.push(body.personalizationPrompt.trim());
        }
        if (body.systemPrompt && body.systemPrompt.trim()) {
          extraInstructions.push(body.systemPrompt.trim());
        }

        if (mode === "fast") {
          const history = sanitizeMessages(body.messages);
          if (history.length === 0) return jsonRes({ error: "EMPTY_PROMPT", message: "Prompt kosong." }, 400);
          hasImages = messagesContainImages(history);
          if (extraInstructions.length > 0) messages.push({ role: "system", content: extraInstructions.join("\n\n") });
          messages.push(...history);
        } else {
          const userPrompt = String(body.prompt || "").trim();
          const drafts = Array.isArray(body.drafts) ? body.drafts.filter(d => d && typeof d.text === "string" && d.text.trim()) : [];
          const critiques = Array.isArray(body.critiques) ? body.critiques.filter(c => c && typeof c.text === "string" && c.text.trim()) : [];
          const images = Array.isArray(body.images) ? body.images.filter(u => typeof u === "string" && u.startsWith("data:image/")).slice(0, 3) : [];
          hasImages = images.length > 0;

          if (!userPrompt || drafts.length === 0) {
            return jsonRes({ error: "INVALID_INPUT", message: "Tidak ada draf model untuk disintesis." }, 400);
          }

          const compiledDrafts = drafts.map((d, idx) =>
            "=== Kontribusi #" + (idx + 1) + " [" + (d.provider || "ai") + " / " + (d.usedModel || "model") + " | Fokus: " + (d.role || "Umum") + "] ===\n" + d.text
          ).join("\n\n");

          const compiledCritiques = critiques.length > 0
            ? "\n\n=== HASIL PEER REVIEW / DEBAT SILANG ===\n" + critiques.map((c, idx) =>
                "--- Kritik #" + (idx + 1) + " oleh " + (c.reviewerModel || "Reviewer") + " ---\n" + c.text
              ).join("\n\n")
            : "";

          const synthSystem = lang === "en"
            ? "You are the Final Synthesizer of a Multi-AI Ensemble. Multiple independent AI models analyzed the user's prompt in parallel" +
              (critiques.length > 0 ? " and cross-critiqued each other's drafts in a Peer Review debate" : "") +
              ". Synthesize their outputs into ONE cohesive, authoritative, crystal-clear final response. Resolve every valid bug or contradiction raised, combine the strongest insights and cleanest runnable code, and eliminate redundancy. You may use LaTeX ($...$ or $$...$$) for math and ```mermaid blocks for diagrams when helpful. Do NOT mention 'Draft 1', 'Contribution', or 'Peer Review' unless explicitly asked—respond seamlessly as one expert assistant matching the user's language."
            : "Kamu adalah Synthesizer Final dari sistem Multi-AI Ensemble. Beberapa model AI independen telah menganalisis prompt pengguna secara paralel" +
              (critiques.length > 0 ? " lalu saling mengkritik draf satu sama lain dalam sesi Peer Review / Debat" : "") +
              ". Gabungkan seluruh hasilnya menjadi SATU jawaban final yang utuh, akurat, mendalam, dan rapi. Selesaikan setiap celah bug, koreksi fakta, atau kontradiksi yang terungkap, ambil wawasan serta kode terbaik yang siap jalan, dan hilangkan pengulangan. Kamu dapat memakai LaTeX ($...$ atau $$...$$) untuk rumus matematika dan blok ```mermaid untuk diagram bila relevan. Jangan menyebut 'Kontribusi #1', 'draf', atau 'Peer Review' kecuali diminta—tulis mengalir sebagai satu asisten ahli sesuai bahasa pengguna.";

          const fullSys = extraInstructions.length > 0
            ? synthSystem + "\n\nPreferensi & Konteks Pengguna:\n" + extraInstructions.join("\n\n")
            : synthSystem;

          const synthUserText = "Prompt pengguna:\n" + userPrompt + "\n\nHasil analisis paralel dari " + drafts.length + " model AI:\n\n" + compiledDrafts + compiledCritiques + "\n\nSusun SATU jawaban final terbaik sekarang.";
          const userContent = hasImages
            ? [{ type: "text", text: synthUserText }, ...images.map(img => ({ type: "image_url", image_url: { url: img } }))]
            : synthUserText;

          messages = [{ role: "system", content: fullSys }, { role: "user", content: userContent }];
        }

        const geminiFiles = Array.isArray(body.geminiFiles)
          ? body.geminiFiles.filter(f => f && typeof f.uri === "string" && f.uri.startsWith("https://generativelanguage.googleapis.com/")).slice(0, 4)
          : [];
        if (geminiFiles.length > 0 && keys.gemini && keys.gemini.length > 0) {
          const mediaResp = await callGeminiNativeWithFiles(messages, geminiFiles, keys.gemini, clampTemp(body.temperature, 0.5), env.DB);
          if (mediaResp.ok) {
            await incrementUsage(env.DB, "gemini", mediaResp.usedModel, mediaResp.usedKeyHash, activeUserId, mediaResp.totalTokens || 0);
            return createGeminiTextAsSseResponse(mediaResp.text, {
              usedModel: mediaResp.usedModel,
              provider: "gemini",
              wasFallback: false
            });
          }
        }
        const reqCap = String(body.inputCapability || (hasImages ? "vision" : "general"));
        const seamlessAutoContinue = body.seamlessAutoContinue !== false;
        const isStrictFast = Boolean(!seamlessAutoContinue && mode === "fast" && body.strictModel && body.synthesizerModel && body.synthesizerModel !== "auto");
        const effTemp = clampTemp(body.temperature, mode === "fast" ? 0.6 : 0.42);
        const result = await callMultiProvider({
          preferredProvider: body.synthesizerProvider || "auto",
          preferredModel: body.synthesizerModel || "auto",
          rolePrompt: reqCap === "code" ? "coding" : (reqCap === "reasoning" ? "reasoning" : "synthesis"),
          inputCapability: reqCap,
          strictModel: isStrictFast,
          messages,
          keys,
          db: env.DB,
          referer: request.url,
          temperature: effTemp,
          stream: true,
          hasImages
        });

        if (!result.ok) {
          return jsonRes({
            error: result.status === 429 ? "RATE_LIMIT" : "UPSTREAM_ERROR",
            limitedModel: result.limitedModel || body.synthesizerModel || "",
            provider: result.provider || body.synthesizerProvider || "",
            retryAfterSec: result.retryAfterSec || (result.status === 429 ? 600 : 0),
            cooldownUntil: result.cooldownUntil || 0,
            dailyResetAt: getProviderNextResetMs(result.provider || body.synthesizerProvider || ""),
            message: result.errorMessage
          }, result.status >= 400 ? result.status : 502);
        }

        await incrementUsage(env.DB, result.provider, result.usedModel, result.usedKeyHash, activeUserId);

        return createUnifiedSseResponse(result.response, {
          usedModel: result.usedModel,
          provider: result.provider,
          wasFallback: result.wasFallback
        }, {
          messages,
          keys,
          db: env.DB,
          referer: request.url,
          temperature: effTemp,
          hasImages,
          rolePrompt: reqCap === "code" ? "coding" : (reqCap === "reasoning" ? "reasoning" : "synthesis"),
          inputCapability: reqCap,
          slotIndex: 0,
          excludeModels: [],
          usedProvider: result.provider,
          usedModel: result.usedModel,
          usedKeyHash: result.usedKeyHash || "",
          userId: activeUserId
        });
      } catch (err) {
        return jsonRes({ error: "SERVER_ERROR", message: err.message || "Internal error" }, 500);
      }
    }

    return jsonRes({ error: "NOT_FOUND", message: "API endpoint tidak ditemukan." }, 404);
}

/* ============================================================================
   LIVE MODEL DISCOVERY, ROLE SCORING & D1 HEALTH / COOLDOWN ENGINE
   ============================================================================ */
function healthKey(provider, modelId) {
  return String(provider || "").toLowerCase() + "::" + String(modelId || "").toLowerCase();
}

function inferRoleKey(roleText) {
  const s = String(roleText || "").toLowerCase();
  if (s === "synthesis" || s.includes("synth")) return "synthesis";
  if (s.includes("kode") || s.includes("code") || s.includes("arsitektur") || s.includes("teknis")) return "coding";
  if (s.includes("kritik") || s.includes("celah") || s.includes("edge") || s.includes("debat") || s.includes("critic")) return "critic";
  if (s.includes("keamanan") || s.includes("audit") || s.includes("performa") || s.includes("security")) return "security";
  if (s.includes("konteks") || s.includes("analisis") || s.includes("komprehensif") || s.includes("analysis")) return "analysis";
  if (s.includes("kreatif") || s.includes("ux") || s.includes("bahasa") || s.includes("creative")) return "creative";
  return "reasoning";
}

function isLikelyVisionModel(modelId) {
  const m = String(modelId || "").toLowerCase();
  if (m.includes("-image") || m.includes("imagen")) return false;
  return m.startsWith("gemini-")
    || m.includes("gemma-3-4b") || m.includes("gemma-3-12b") || m.includes("gemma-3-27b")
    || m.includes("-vl") || m.includes("vl-") || m.includes("vision")
    || m.includes("llama-4-scout") || m.includes("llama-4-maverick")
    || m.includes("pixtral") || m.includes("internvl") || m.includes("molmo") || m.includes("4o");
}

function isLikelyLongContextModel(provider, modelId) {
  const m = String(modelId || "").toLowerCase();
  return provider === "gemini" || m.startsWith("gemini-")
    || m.includes("llama-4") || m.includes("qwen3") || m.includes("nemotron-3.5-super")
    || m.includes("gpt-oss-120b") || m.includes("deepseek-v3") || m.includes("glm-5");
}

function isLikelyCodingModel(modelId) {
  const m = String(modelId || "").toLowerCase();
  return m.includes("coder") || m.includes("qwen3.8") || m.includes("qwen3")
    || m.includes("gpt-oss-120b") || m.includes("deepseek-v3") || m.includes("deepseek-r1")
    || m.includes("glm-5") || m.includes("gemini-2.5") || m.includes("gemini-3.8")
    || m.includes("gemini-4") || m.includes("llama-4");
}

function scoreModelForInputCapability(provider, m, inputCapability, hasImages) {
  const cap = String(inputCapability || (hasImages ? "vision" : "general")).toLowerCase();
  const isVis = Boolean(m && m.vision) || isLikelyVisionModel(m && m.id);
  const isLong = Boolean(m && m.longContext) || isLikelyLongContextModel(provider, m && m.id);
  const isCode = Boolean(m && m.coding) || isLikelyCodingModel(m && m.id);
  const low = String((m && m.id) || "").toLowerCase();

  if (hasImages || cap === "vision") {
    if (!isVis) return -550;
    let b = 220;
    if (provider === "gemini" && (low.includes("flash") || low.includes("pro"))) b += 45;
    if (low.includes("llama-4-maverick") || low.includes("llama-4-scout") || low.includes("nemotron-3.5-super-vl")) b += 30;
    return b;
  }
  if (cap === "url_doc" || cap === "web_search") {
    let b = isLong ? 95 : -40;
    if (provider === "gemini") b += 30;
    if (low.includes("llama-4") || low.includes("qwen3")) b += 18;
    return b;
  }
  if (cap === "code") {
    let b = isCode ? 130 : -35;
    if (low.includes("coder") || low.includes("qwen3.8") || low.includes("gpt-oss-120b") || low.includes("deepseek-v3") || low.includes("glm-5")) b += 45;
    return b;
  }
  if (cap === "media") {
    return provider === "gemini" ? 260 : -180;
  }
  if (cap === "reasoning") {
    if (low.includes("gpt-oss-120b") || low.includes("deepseek") || low.includes("gemini-4") || low.includes("gemini-2.5-pro") || low.includes("qwen3-235b")) return 95;
    if (low.includes("qwen3") || low.includes("70b") || low.includes("gemini-3.8") || low.includes("gemini-2.5-flash")) return 45;
    return 0;
  }
  return 0;
}

function isUsableChatModel(provider, raw) {
  let id = String((raw && raw.id) || "").trim();
  if (!id) return null;
  if (provider === "gemini" && id.startsWith("models/")) id = id.slice(7);
  const low = id.toLowerCase();

  // Universal non-chat filters (audio, embedding, image gen, live/realtime, moderation, music, video)
  const banned = [
    "whisper", "tts", "audio", "speech", "transcrib", "embed", "rerank", "bge-", "e5-",
    "imagen", "veo", "lyria", "flux", "stable-diffusion", "sdxl", "dall-e", "midjourney",
    "guard", "safeguard", "shield", "moderation", "safety", "reward", "steerlm",
    "clip", "nvclip", "parakeet", "canary", "riva", "cosmos", "trellis", "edify",
    "ocr", "parse", "deplot", "paligemma", "kosmos", "nemoretriever", "aqa",
    "robotics", "computer-use", "deep-research", "bison", "gecko", "text-embedding",
    "playai", "orpheus", "allam", "distil-whisper", "image-generation", "image-preview",
    "-image", "nano-banana", "realtime", "live-", "-live", "native-audio", "transcribe", "learnlm"
  ];
  for (const b of banned) {
    if (low.includes(b)) return null;
  }

  if (provider === "groq") {
    if (raw.active === false) return null;
    if (low.includes("compound")) return null;
  } else if (provider === "gemini") {
    if (!low.startsWith("gemini-") && !low.startsWith("gemma-")) return null;
    if (low.endsWith("-001") || low.includes("exp-image") || low.includes("embedding") || low.includes("1.0") || low.includes("1.5-pro-001")) return null;
  } else if (provider === "openrouter") {
    if (low === "openrouter/free" || low === "openrouter/auto") return null;
    const pricing = raw.pricing || {};
    const isFreePrice = String(pricing.prompt) === "0" && String(pricing.completion) === "0";
    if (!low.endsWith(":free") && !isFreePrice) return null;
    const outMods = (raw.architecture && Array.isArray(raw.architecture.output_modalities)) ? raw.architecture.output_modalities : null;
    if (outMods && !outMods.includes("text")) return null;
  } else if (provider === "nvidia") {
    // Keep major chat/instruct open-weight models (GPT-OSS, Llama, Qwen, DeepSeek, Nemotron, GLM, Gemma, Kimi, Phi)
    const allowedFamilies = ["openai/", "meta/", "qwen/", "deepseek-ai/", "nvidia/", "z-ai/", "google/", "moonshotai/", "mistralai/", "microsoft/"];
    if (!allowedFamilies.some(f => low.startsWith(f))) return null;
    if (low.includes("vila") || low.includes("neva") || low.includes("fuyu") || low.includes("embed") || low.includes("retriever")) return null;
  }

  const inMods = (raw.architecture && Array.isArray(raw.architecture.input_modalities)) ? raw.architecture.input_modalities : null;
  const vision = isLikelyVisionModel(id)
    || Boolean(inMods && inMods.includes("image"))
    || Boolean(raw.architecture && String(raw.architecture.modality || "").includes("image"));
  const longContext = isLikelyLongContextModel(provider, id);
  const coding = isLikelyCodingModel(id);
  const qualityScore = computeBaseQualityScore(provider, id);
  const bestRoles = inferBestRolesForModel(provider, id, vision);
  return { id, vision, longContext, coding, qualityScore, bestRoles };
}

function computeBaseQualityScore(provider, modelId) {
  const m = String(modelId || "").toLowerCase();
  let sc = 50;
  // Model generation & capability signals
  if (m.includes("gpt-oss-120b")) sc += 42;
  else if (m.includes("gpt-oss-20b")) sc += 26;
  if (m.includes("gemini-4") || m.includes("gemini-3.8-flash")) sc += 40;
  else if (m.includes("gemini-3.5") || m.includes("gemini-2.5-flash") || m.includes("gemini-2.5-pro") || m.includes("gemini-helium")) sc += 35;
  else if (m.includes("gemini-2.0-flash")) sc += 24;
  else if (m.includes("gemma-3")) sc += 18;
  if (m.includes("qwen3.8") || m.includes("qwen3-235b") || m.includes("qwen3-coder") || m.includes("qwen3-next")) sc += 38;
  else if (m.includes("qwen3") || m.includes("qwen-3") || m.includes("qwen2.5-72b")) sc += 30;
  if (m.includes("deepseek-r1") || m.includes("deepseek-v3")) sc += 35;
  if (m.includes("llama-4-maverick") || m.includes("llama-4-scout")) sc += 34;
  else if (m.includes("llama-3.3-70b")) sc += 32;
  else if (m.includes("llama-3.1-70b")) sc += 26;
  else if (m.includes("llama-3.1-8b")) sc += 14;
  if (m.includes("glm-5") || m.includes("glm-4.5")) sc += 30;
  if (m.includes("nemotron-3.5-super")) sc += 32;
  else if (m.includes("nemotron-3.5-lightning")) sc += 25;
  else if (m.includes("nemotron-3-ultra")) sc += 15; // often slow on free tier
  if (m.includes("flint") || m.includes("kimi")) sc += 24;
  if (m.includes("flash-lite") || m.includes("mini") || m.includes("8b") || m.includes("7b")) sc -= 4;
  if (m.includes("120b") || m.includes("235b") || m.includes("70b") || m.includes("72b") || m.includes("80b")) sc += 8;
  // Provider reliability & latency affinity
  if (provider === "groq") sc += 12;
  else if (provider === "gemini") sc += 10;
  else if (provider === "openrouter") sc += 4;
  else if (provider === "nvidia") sc += 5;
  return sc;
}

function inferBestRolesForModel(provider, modelId, vision) {
  const m = String(modelId || "").toLowerCase();
  const roles = [];
  if (m.includes("gpt-oss-120b") || m.includes("deepseek") || m.includes("gemini-4") || m.includes("thinking") || m.includes("pro") || m.includes("235b")) roles.push("reasoning");
  if (m.includes("qwen") || m.includes("coder") || m.includes("glm") || m.includes("gpt-oss") || m.includes("deepseek")) roles.push("coding");
  if (m.includes("gemini") || m.includes("scout") || m.includes("maverick") || m.includes("nemotron") || vision) roles.push("analysis");
  if (m.includes("llama") || m.includes("nemotron") || m.includes("flint") || m.includes("helium")) roles.push("critic");
  if (roles.length === 0) roles.push("general");
  return roles;
}

function scoreModelForRole(provider, modelId, roleKey) {
  const m = String(modelId || "").toLowerCase();
  let sc = computeBaseQualityScore(provider, modelId);

  if (roleKey === "reasoning") {
    if (m.includes("gpt-oss-120b") || m.includes("deepseek") || m.includes("gemini-4") || m.includes("235b") || m.includes("pro")) sc += 24;
    if (m.includes("70b") || m.includes("qwen3")) sc += 12;
  } else if (roleKey === "coding") {
    if (m.includes("coder") || m.includes("qwen3.8") || m.includes("qwen3") || m.includes("glm-5") || m.includes("deepseek")) sc += 26;
    if (m.includes("gpt-oss-120b") || m.includes("llama-4")) sc += 14;
  } else if (roleKey === "analysis") {
    if (m.includes("gemini-3.8-flash") || m.includes("gemini-2.5-flash") || m.includes("gemini-3.5") || m.includes("gemini-4")) sc += 28;
    if (m.includes("scout") || m.includes("maverick") || m.includes("nemotron-3.5-super")) sc += 18;
  } else if (roleKey === "critic") {
    if (m.includes("nemotron-3.5-super") || m.includes("llama-3.3") || m.includes("llama-4") || m.includes("flint") || m.includes("helium") || m.includes("glm")) sc += 22;
  } else if (roleKey === "security") {
    if (m.includes("gpt-oss-120b") || m.includes("deepseek") || m.includes("qwen3") || m.includes("gemini-4")) sc += 22;
  } else if (roleKey === "creative") {
    if (m.includes("gemini") || m.includes("llama-4") || m.includes("glm") || m.includes("nemotron")) sc += 18;
  } else if (roleKey === "synthesis") {
    if (provider === "groq" && (m.includes("gpt-oss-120b") || m.includes("qwen3.8") || m.includes("llama-3.3-70b"))) sc += 26;
    if (provider === "gemini" && (m.includes("flash") || m.includes("helium"))) sc += 20;
    if (m.includes("ultra") || m.includes("r1")) sc -= 18; // avoid slow thinking-only models for streaming synth
  }
  return sc;
}

async function fetchProviderLiveModels(provider, apiKey) {
  const endpoint = MODELS_ENDPOINTS[provider];
  if (!endpoint || !apiKey) return [];

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 6500);
  try {
    const headers = { "Authorization": "Bearer " + apiKey };
    if (provider === "openrouter") headers["X-Title"] = "SolarMind Council v7.0";

    const resp = await fetch(endpoint, { method: "GET", headers, signal: ctrl.signal });
    clearTimeout(timer);
    if (!resp.ok) return [];

    const data = await resp.json();
    const rawList = Array.isArray(data.data) ? data.data : (Array.isArray(data.models) ? data.models : []);
    const seen = new Set();
    const parsed = [];
    for (const item of rawList) {
      const m = isUsableChatModel(provider, item);
      if (m && !seen.has(m.id.toLowerCase())) {
        seen.add(m.id.toLowerCase());
        parsed.push(m);
      }
    }
    parsed.sort((a, b) => b.qualityScore - a.qualityScore);
    return parsed.slice(0, 28);
  } catch (_) {
    clearTimeout(timer);
    return [];
  }
}

async function getLiveCatalog(keys, db, forceRefresh) {
  const activeProvs = ALL_PROVIDERS.filter(p => keys[p] && keys[p].length > 0);
  const now = Date.now();
  const TTL_MS = 15 * 60 * 1000;
  const catalog = {};
  const toFetch = [];

  for (const prov of activeProvs) {
    const mem = memCatalogByProv[prov];
    if (!forceRefresh && mem && Array.isArray(mem.list) && (now - mem.fetchedAt) < TTL_MS) {
      catalog[prov] = mem.list;
    } else {
      toFetch.push(prov);
    }
  }

  const stillMissing = [];
  if (!forceRefresh && db && toFetch.length > 0) {
    await Promise.all(toFetch.map(async (prov) => {
      try {
        const row = await db.prepare("SELECT value, updated_at FROM app_settings WHERE key = ?")
          .bind("live_catalog_prov:" + prov).first();
        if (row && row.value && (now - Number(row.updated_at || 0)) < TTL_MS) {
          const parsed = JSON.parse(row.value);
          if (Array.isArray(parsed) && parsed.length > 0) {
            memCatalogByProv[prov] = { fetchedAt: Number(row.updated_at), list: parsed };
            catalog[prov] = parsed;
            return;
          }
        }
      } catch (_) {}
      stillMissing.push(prov);
    }));
  } else {
    stillMissing.push(...toFetch);
  }

  if (stillMissing.length > 0) {
    const d1Stmts = [];
    await Promise.all(stillMissing.map(async (prov) => {
      let list = await fetchProviderLiveModels(prov, keys[prov][0]);
      if (!list || list.length === 0) {
        list = (SEED_MODELS[prov] || []).map(id => ({
          id,
          vision: isLikelyVisionModel(id),
          qualityScore: computeBaseQualityScore(prov, id),
          bestRoles: inferBestRolesForModel(prov, id, isLikelyVisionModel(id))
        }));
      }
      catalog[prov] = list;
      memCatalogByProv[prov] = { fetchedAt: now, list };
      if (db) {
        d1Stmts.push(
          db.prepare(
            "INSERT INTO app_settings (key, value, updated_at) VALUES (?, ?, ?) " +
            "ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at"
          ).bind("live_catalog_prov:" + prov, JSON.stringify(list), now)
        );
      }
    }));
    if (db && d1Stmts.length > 0) {
      try { await db.batch(d1Stmts); } catch (_) {}
    }
  }

  return { fetchedAt: now, providersKey: activeProvs.join(","), catalog };
}

async function loadHealthMap(db, forceFresh) {
  const now = Date.now();
  if (!forceFresh && (now - memHealthCache.loadedAt) < 15000 && Object.keys(memHealthCache.map).length > 0) {
    return memHealthCache.map;
  }
  const map = forceFresh ? {} : Object.assign({}, memHealthCache.map);
  if (db) {
    try {
      const { results } = await db.prepare(
        "SELECT provider, model_id, status, latency_ms, cooldown_until, last_error, updated_at FROM model_health"
      ).all();
      for (const r of results || []) {
        map[healthKey(r.provider, r.model_id)] = {
          status: r.status || "unknown",
          latencyMs: Number(r.latency_ms) || 0,
          cooldownUntil: Number(r.cooldown_until) || 0,
          lastError: r.last_error || "",
          updatedAt: Number(r.updated_at) || 0
        };
      }
    } catch (_) {}
  }
  memHealthCache = { loadedAt: now, map };
  return map;
}

async function recordModelHealth(db, provider, modelId, ok, httpStatus, latencyMs, errorMsg) {
  if (!provider || !modelId) return;
  // Never poison global model_health across users on per-key errors (401/402/403/429 are tracked per key via recordKeyHealth!)
  if (!ok && [401, 402, 403, 429].includes(httpStatus)) return;
  const now = Date.now();
  let cooldownUntil = 0;
  let status = "ok";

  if (!ok) {
    if ([404, 410].includes(httpStatus)) {
      status = "unavailable";
      cooldownUntil = now + 6 * 60 * 60 * 1000; // 6 hr block on deprecated/missing model
    } else {
      status = "error";
      cooldownUntil = now + 5 * 60 * 1000; // 5 min cooldown on upstream timeout/5xx
    }
  }

  const key = healthKey(provider, modelId);
  memHealthCache.map[key] = {
    status,
    latencyMs: Number(latencyMs) || 0,
    cooldownUntil,
    lastError: ok ? "" : String(errorMsg || ("HTTP " + httpStatus)).slice(0, 160),
    updatedAt: now
  };

  if (db) {
    try {
      await db.prepare(
        "INSERT INTO model_health (provider, model_id, status, latency_ms, cooldown_until, last_error, updated_at) " +
        "VALUES (?, ?, ?, ?, ?, ?, ?) " +
        "ON CONFLICT(provider, model_id) DO UPDATE SET " +
        "status = excluded.status, latency_ms = excluded.latency_ms, cooldown_until = excluded.cooldown_until, " +
        "last_error = excluded.last_error, updated_at = excluded.updated_at"
      ).bind(
        String(provider), String(modelId), status, Number(latencyMs) || 0,
        cooldownUntil, ok ? "" : String(errorMsg || "").slice(0, 160), now
      ).run();
    } catch (_) {}
  }
}

function pickBestCatalogModel(catalog, healthMap, keys, preferredProvider, rolePrompt, hasImages, excludeList) {
  const roleKey = inferRoleKey(rolePrompt);
  const excl = new Set((excludeList || []).map(x => String(x).toLowerCase()));
  const now = Date.now();
  const provs = (preferredProvider && preferredProvider !== "auto" && keys[preferredProvider] && keys[preferredProvider].length > 0)
    ? [preferredProvider]
    : ALL_PROVIDERS.filter(p => keys[p] && keys[p].length > 0);

  let best = null;
  let bestScore = -1e9;

  for (const prov of provs) {
    const models = catalog[prov] || [];
    for (const m of models) {
      const mk = healthKey(prov, m.id);
      if (excl.has(mk) || excl.has(m.id.toLowerCase())) continue;
      if (hasImages && !m.vision) continue;
      const h = healthMap[mk];
      const inCd = Boolean(h && h.cooldownUntil > now);
      let sc = scoreModelForRole(prov, m.id, roleKey);
      if (inCd) sc -= 300;
      else if (h && h.status === "ok") {
        sc += 25;
        if (h.latencyMs > 0 && h.latencyMs < 1500) sc += 14;
        else if (h.latencyMs > 5000) sc -= 12;
      }
      if (sc > bestScore) {
        bestScore = sc;
        best = { provider: prov, id: m.id, vision: m.vision };
      }
    }
  }
  return best;
}

/* ============================================================================
   WEBPAGE URL VALIDATOR & HTML TEXT EXTRACTOR (SSRF-SAFE)
   ============================================================================ */
function validatePublicUrl(raw) {
  const rawStr = String(raw || "").trim();
  const rawHostMatch = rawStr.match(/^https?:\/\/(?:[^/@]+@)?([^/:?#]+)/i);
  if (rawHostMatch) {
    const rh = rawHostMatch[1].toLowerCase();
    if (/^\d+$/.test(rh) || /(^|\.)0x[0-9a-f]+/i.test(rh) || /(^|\.)0\d+/.test(rh)) {
      return { ok: false, reason: "Format host IP tidak standar diblokir demi keamanan." };
    }
  }
  let u;
  try { u = new URL(rawStr); } catch (_) { return { ok: false, reason: "Format URL tidak valid." }; }
  if (u.protocol !== "http:" && u.protocol !== "https:") {
    return { ok: false, reason: "Hanya URL http:// atau https:// yang diizinkan." };
  }
  const host = (u.hostname || "").toLowerCase();
  if (!host || host === "localhost" || host.endsWith(".local") || host.endsWith(".internal") || host.endsWith(".localhost")) {
    return { ok: false, reason: "Akses ke host lokal/internal diblokir demi keamanan." };
  }
  if (/^(\d{1,3}\.){3}\d{1,3}$/.test(host)) {
    const parts = host.split(".").map(Number);
    if (
      parts.some(p => p < 0 || p > 255) ||
      parts[0] === 0 || parts[0] === 10 || parts[0] === 127 ||
      (parts[0] === 100 && parts[1] >= 64 && parts[1] <= 127) ||
      (parts[0] === 169 && parts[1] === 254) ||
      (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) ||
      (parts[0] === 192 && parts[1] === 168) ||
      (parts[0] === 192 && parts[1] === 0 && parts[2] === 0) ||
      (parts[0] === 198 && (parts[1] === 18 || parts[1] === 19)) ||
      parts[0] >= 224
    ) {
      return { ok: false, reason: "Akses ke alamat IP privat/internal diblokir demi keamanan." };
    }
  }
  if (host.includes(":") || host === "[::1]") {
    return { ok: false, reason: "Alamat IPv6 langsung tidak didukung." };
  }
  return { ok: true, href: u.href, hostname: host };
}

function decodeHtmlEntities(str) {
  return String(str || "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_, n) => { try { return String.fromCharCode(Number(n)); } catch (_) { return ""; } });
}

function htmlToReadableText(html) {
  let s = String(html || "");
  s = s.replace(/<(script|style|noscript|svg|iframe|nav|footer|header|aside)[^>]*>[\s\S]*?<\/\1>/gi, "\n");
  s = s.replace(/<\/?(p|div|br|li|h[1-6]|tr|section|article|pre|blockquote)[^>]*>/gi, "\n");
  s = s.replace(/<[^>]+>/g, " ");
  s = decodeHtmlEntities(s);
  s = s.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").replace(/[ \t]{2,}/g, " ");
  return s.trim();
}

/* ============================================================================
   MULTI-USER AUTHENTICATION (EMAIL + PASSWORD PBKDF2 + PERSISTENT SESSION)
   ============================================================================ */
async function sha256Hex(str) {
  const bytes = new TextEncoder().encode(str);
  const hashBuf = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hashBuf)).map(b => b.toString(16).padStart(2, "0")).join("");
}

function randomHex(byteLen) {
  const arr = new Uint8Array(byteLen);
  crypto.getRandomValues(arr);
  return Array.from(arr).map(b => b.toString(16).padStart(2, "0")).join("");
}

function generateRecoveryCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  let raw = "";
  for (let i = 0; i < 12; i++) raw += chars[bytes[i] % chars.length];
  return "SM-" + raw.slice(0, 4) + "-" + raw.slice(4, 8) + "-" + raw.slice(8, 12);
}

async function hashPasswordPbkdf2(password, saltHex) {
  const enc = new TextEncoder();
  const keyMat = await crypto.subtle.importKey("raw", enc.encode(password), { name: "PBKDF2" }, false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: enc.encode("sm7_pwd:" + saltHex), iterations: 100000, hash: "SHA-256" },
    keyMat,
    256
  );
  return Array.from(new Uint8Array(bits)).map(b => b.toString(16).padStart(2, "0")).join("");
}

function constantTimeEqual(a, b) {
  const sa = String(a || "");
  const sb = String(b || "");
  if (sa.length !== sb.length) return false;
  let diff = 0;
  for (let i = 0; i < sa.length; i++) diff |= sa.charCodeAt(i) ^ sb.charCodeAt(i);
  return diff === 0;
}

function normalizeEmail(raw) {
  return String(raw || "").trim().toLowerCase().slice(0, 120);
}

function isValidEmail(email) {
  const s = String(email || "");
  return s.length <= 120 && /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(s);
}

function getSessionTokenFromRequest(request) {
  const auth = (request.headers.get("Authorization") || "").trim();
  if (auth.toLowerCase().startsWith("bearer ")) {
    const t = auth.slice(7).trim();
    if (t.length >= 24) return t;
  }
  const cookieHeader = request.headers.get("Cookie") || "";
  if (cookieHeader) {
    const parts = cookieHeader.split(";");
    for (const part of parts) {
      const eq = part.indexOf("=");
      if (eq === -1) continue;
      const k = part.slice(0, eq).trim();
      const v = part.slice(eq + 1).trim();
      if (k === "sm_session" && v.length >= 24) {
        try { return decodeURIComponent(v); } catch (_) { return v; }
      }
    }
  }
  return "";
}

function buildSessionCookie(token, maxAgeSec, isSecure) {
  const attrs = [
    "sm_session=" + encodeURIComponent(token || ""),
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    "Max-Age=" + Math.max(0, Number(maxAgeSec) || 0)
  ];
  if (isSecure) attrs.push("Secure");
  return attrs.join("; ");
}

async function checkAuthLockout(request, db) {
  const ip = (request.headers.get("CF-Connecting-IP") || "local").slice(0, 64);
  const now = Date.now();
  let att = memAuthAttempts[ip] || { failCount: 0, lockedUntil: 0 };
  if (db) {
    try {
      const row = await db.prepare("SELECT fail_count, locked_until FROM auth_attempts WHERE ip = ?").bind(ip).first();
      if (row) att = { failCount: Number(row.fail_count) || 0, lockedUntil: Number(row.locked_until) || 0 };
    } catch (_) {}
  }
  return {
    ip,
    locked: att.lockedUntil > now,
    retryAfterSec: att.lockedUntil > now ? Math.ceil((att.lockedUntil - now) / 1000) : 0,
    failCount: att.failCount || 0
  };
}

async function recordAuthFailure(ip, prevCount, db) {
  const now = Date.now();
  const nextFail = (Number(prevCount) || 0) + 1;
  const lockedUntil = nextFail >= 6 ? (now + 5 * 60 * 1000) : 0;
  memAuthAttempts[ip] = { failCount: nextFail, lockedUntil };
  if (db) {
    try {
      await db.prepare(
        "INSERT INTO auth_attempts (ip, fail_count, locked_until, updated_at) VALUES (?, ?, ?, ?) " +
        "ON CONFLICT(ip) DO UPDATE SET fail_count = excluded.fail_count, locked_until = excluded.locked_until, updated_at = excluded.updated_at"
      ).bind(ip, nextFail, lockedUntil, now).run();
    } catch (_) {}
  }
  return { attemptsLeft: Math.max(0, 6 - nextFail), lockedUntil };
}

async function clearAuthFailure(ip, db) {
  delete memAuthAttempts[ip];
  if (db) {
    try { await db.prepare("DELETE FROM auth_attempts WHERE ip = ?").bind(ip).run(); } catch (_) {}
  }
}

async function createUserSession(db, userId, request) {
  const token = randomHex(32);
  const tokenHash = await sha256Hex("sm7_sess:" + token);
  const now = Date.now();
  const expiresAt = now + SESSION_TTL_MS;
  const ua = String(request.headers.get("User-Agent") || "").slice(0, 140);
  await db.batch([
    db.prepare("DELETE FROM sessions WHERE expires_at <= ?").bind(now),
    db.prepare(
      "INSERT INTO sessions (token_hash, user_id, user_agent, created_at, last_seen_at, expires_at) VALUES (?, ?, ?, ?, ?, ?)"
    ).bind(tokenHash, userId, ua, now, now, expiresAt)
  ]);
  return { token, tokenHash, expiresAt };
}

async function checkSessionAuthorization(request, env) {
  if (!env.DB) {
    return { authRequired: false, authenticated: true, hasAnyUser: false, hasLegacyData: false, user: null, tokenHash: "" };
  }
  let hasAnyUser = false;
  let hasLegacyData = false;
  try {
    const [uRow, lRow] = await Promise.all([
      env.DB.prepare("SELECT COUNT(*) AS cnt FROM users").first(),
      env.DB.prepare("SELECT COUNT(*) AS cnt FROM chats WHERE user_id = '' OR user_id IS NULL").first()
    ]);
    hasAnyUser = Number(uRow && uRow.cnt) > 0;
    hasLegacyData = Number(lRow && lRow.cnt) > 0;
  } catch (_) {}

  const token = getSessionTokenFromRequest(request);
  if (!token) {
    return { authRequired: true, authenticated: false, hasAnyUser, hasLegacyData, user: null, tokenHash: "" };
  }

  const tokenHash = await sha256Hex("sm7_sess:" + token);
  const now = Date.now();
  try {
    const row = await env.DB.prepare(
      "SELECT s.token_hash, s.expires_at, s.last_seen_at, u.id, u.email, u.name, u.is_owner, u.banned_until, u.ban_reason " +
      "FROM sessions s INNER JOIN users u ON u.id = s.user_id WHERE s.token_hash = ?"
    ).bind(tokenHash).first();
    if (!row || Number(row.expires_at) <= now) {
      if (row) {
        try { await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(tokenHash).run(); } catch (_) {}
      }
      return { authRequired: true, authenticated: false, hasAnyUser, hasLegacyData, user: null, tokenHash: "" };
    }
    const banCheck = evaluateUserBan(row, now);
    if (banCheck.banned) {
      return {
        authRequired: true,
        authenticated: false,
        banned: true,
        bannedUntil: banCheck.bannedUntil,
        banReason: banCheck.reason,
        banMessage: banCheck.message,
        hasAnyUser: true,
        hasLegacyData,
        user: null,
        tokenHash
      };
    }
    if ((now - Number(row.last_seen_at || 0)) > 86400000) {
      try {
        await env.DB.prepare("UPDATE sessions SET last_seen_at = ?, expires_at = ? WHERE token_hash = ?")
          .bind(now, now + SESSION_TTL_MS, tokenHash).run();
      } catch (_) {}
    }
    return {
      authRequired: true,
      authenticated: true,
      hasAnyUser: true,
      hasLegacyData,
      tokenHash,
      user: {
        id: row.id,
        email: row.email,
        name: row.name || "",
        isOwner: Boolean(row.is_owner)
      }
    };
  } catch (_) {
    return { authRequired: true, authenticated: false, hasAnyUser, hasLegacyData, user: null, tokenHash: "" };
  }
}

async function handleAuthRegister(request, db, isSecureCookie) {
  try {
    const lock = await checkAuthLockout(request, db);
    if (lock.locked) {
      return jsonRes({ error: "AUTH_LOCKED", retryAfterSec: lock.retryAfterSec, message: "Terlalu banyak percobaan. Coba lagi nanti." }, 429);
    }
    const body = await request.json();
    const email = normalizeEmail(body.email);
    const password = String(body.password || "");
    const name = String(body.name || "").trim().slice(0, 60) || email.split("@")[0].slice(0, 40);

    if (!isValidEmail(email)) {
      return jsonRes({ error: "INVALID_EMAIL", message: "Format email tidak valid." }, 400);
    }
    if (password.length < 6 || password.length > 128) {
      return jsonRes({ error: "WEAK_PASSWORD", message: "Kata sandi minimal 6 karakter." }, 400);
    }

    const exists = await db.prepare("SELECT id FROM users WHERE email = ?").bind(email).first();
    if (exists) {
      return jsonRes({ error: "EMAIL_EXISTS", message: "Email ini sudah terdaftar. Silakan masuk atau gunakan Lupa Kata Sandi." }, 409);
    }

    const countRow = await db.prepare("SELECT COUNT(*) AS cnt FROM users").first();
    const isFirstUser = Number(countRow && countRow.cnt) === 0;

    const userId = "u_" + Date.now() + "_" + randomHex(4);
    const salt = randomHex(16);
    const pwdHash = await hashPasswordPbkdf2(password, salt);
    const recoveryCode = generateRecoveryCode();
    const recHash = await sha256Hex("sm7_rec:" + recoveryCode.toUpperCase());
    const now = Date.now();

    await db.prepare(
      "INSERT INTO users (id, email, name, password_hash, password_salt, recovery_code_hash, is_owner, created_at, updated_at) " +
      "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
    ).bind(userId, email, name, pwdHash, salt, recHash, isFirstUser ? 1 : 0, now, now).run();

    let claimedLegacyData = false;
    if (isFirstUser) {
      try {
        const legacyChats = await db.prepare("SELECT COUNT(*) AS cnt FROM chats WHERE user_id = '' OR user_id IS NULL").first();
        const legacyMems = await db.prepare("SELECT COUNT(*) AS cnt FROM user_memories WHERE user_id = '' OR user_id IS NULL").first();
        const legacyCfg = await db.prepare("SELECT value FROM app_settings WHERE key = ?").bind("config").first();

        const claimStmts = [
          db.prepare("UPDATE chats SET user_id = ? WHERE user_id = '' OR user_id IS NULL").bind(userId),
          db.prepare("UPDATE user_memories SET user_id = ? WHERE user_id = '' OR user_id IS NULL").bind(userId)
        ];
        if (legacyCfg && legacyCfg.value) {
          claimStmts.push(
            db.prepare(
              "INSERT INTO app_settings (key, value, updated_at) VALUES (?, ?, ?) " +
              "ON CONFLICT(key) DO NOTHING"
            ).bind("config:" + userId, legacyCfg.value, now)
          );
        }
        await db.batch(claimStmts);
        claimedLegacyData = Boolean((Number(legacyChats && legacyChats.cnt) > 0) || (Number(legacyMems && legacyMems.cnt) > 0) || (legacyCfg && legacyCfg.value));
      } catch (_) {}
    }

    const sess = await createUserSession(db, userId, request);
    await clearAuthFailure(lock.ip, db);

    return jsonRes({
      ok: true,
      token: sess.token,
      recoveryCode,
      claimedLegacyData,
      user: { id: userId, email, name, isOwner: isFirstUser }
    }, 200, {
      "Set-Cookie": buildSessionCookie(sess.token, Math.floor(SESSION_TTL_MS / 1000), isSecureCookie)
    });
  } catch (err) {
    return jsonRes({ error: "REGISTER_ERROR", message: err.message || "Gagal mendaftar akun." }, 500);
  }
}

async function handleAuthLogin(request, db, isSecureCookie) {
  try {
    const lock = await checkAuthLockout(request, db);
    if (lock.locked) {
      return jsonRes({
        error: "AUTH_LOCKED",
        retryAfterSec: lock.retryAfterSec,
        message: "Terlalu banyak percobaan gagal. Coba lagi dalam " + Math.ceil(lock.retryAfterSec / 60) + " menit."
      }, 429);
    }
    const body = await request.json();
    const email = normalizeEmail(body.email);
    const password = String(body.password || "");
    if (!email || !password) {
      return jsonRes({ error: "MISSING_FIELDS", message: "Email dan kata sandi wajib diisi." }, 400);
    }

    const userRow = await db.prepare(
      "SELECT id, email, name, password_hash, password_salt, is_owner, banned_until, ban_reason FROM users WHERE email = ?"
    ).bind(email).first();

    if (!userRow) {
      const fail = await recordAuthFailure(lock.ip, lock.failCount, db);
      return jsonRes({ error: "INVALID_CREDENTIALS", attemptsLeft: fail.attemptsLeft, message: "Email atau kata sandi salah." }, 401);
    }

    const calcHash = await hashPasswordPbkdf2(password, userRow.password_salt);
    if (!constantTimeEqual(calcHash, userRow.password_hash)) {
      const fail = await recordAuthFailure(lock.ip, lock.failCount, db);
      return jsonRes({ error: "INVALID_CREDENTIALS", attemptsLeft: fail.attemptsLeft, message: "Email atau kata sandi salah." }, 401);
    }

    const banCheck = evaluateUserBan(userRow, Date.now());
    if (banCheck.banned) {
      return jsonRes({
        error: "ACCOUNT_BANNED",
        bannedUntil: banCheck.bannedUntil,
        banReason: banCheck.reason,
        message: banCheck.message
      }, 403);
    }
    const sess = await createUserSession(db, userRow.id, request);
    await clearAuthFailure(lock.ip, db);

    return jsonRes({
      ok: true,
      token: sess.token,
      user: { id: userRow.id, email: userRow.email, name: userRow.name || "", isOwner: Boolean(userRow.is_owner) }
    }, 200, {
      "Set-Cookie": buildSessionCookie(sess.token, Math.floor(SESSION_TTL_MS / 1000), isSecureCookie)
    });
  } catch (err) {
    return jsonRes({ error: "LOGIN_ERROR", message: err.message || "Gagal masuk." }, 500);
  }
}

async function handleAuthForgotPassword(request, db, isSecureCookie) {
  try {
    const lock = await checkAuthLockout(request, db);
    if (lock.locked) {
      return jsonRes({ error: "AUTH_LOCKED", retryAfterSec: lock.retryAfterSec, message: "Terlalu banyak percobaan. Tunggu beberapa menit." }, 429);
    }
    const body = await request.json();
    const email = normalizeEmail(body.email);
    const recoveryCode = String(body.recoveryCode || "").trim().toUpperCase();
    const newPassword = String(body.newPassword || "");

    if (!isValidEmail(email) || !recoveryCode || newPassword.length < 6) {
      return jsonRes({ error: "INVALID_INPUT", message: "Isi email, Kode Pemulihan, dan kata sandi baru (minimal 6 karakter)." }, 400);
    }

    const userRow = await db.prepare(
      "SELECT id, email, name, recovery_code_hash, is_owner FROM users WHERE email = ?"
    ).bind(email).first();

    if (!userRow || !userRow.recovery_code_hash) {
      await recordAuthFailure(lock.ip, lock.failCount, db);
      return jsonRes({ error: "INVALID_RECOVERY", message: "Email atau Kode Pemulihan tidak cocok." }, 403);
    }

    const recHash = await sha256Hex("sm7_rec:" + recoveryCode);
    if (!constantTimeEqual(recHash, userRow.recovery_code_hash)) {
      await recordAuthFailure(lock.ip, lock.failCount, db);
      return jsonRes({ error: "INVALID_RECOVERY", message: "Email atau Kode Pemulihan tidak cocok." }, 403);
    }

    const newSalt = randomHex(16);
    const newPwdHash = await hashPasswordPbkdf2(newPassword, newSalt);
    const newRecoveryCode = generateRecoveryCode();
    const newRecHash = await sha256Hex("sm7_rec:" + newRecoveryCode);
    const now = Date.now();

    await db.batch([
      db.prepare("UPDATE users SET password_hash = ?, password_salt = ?, recovery_code_hash = ?, updated_at = ? WHERE id = ?")
        .bind(newPwdHash, newSalt, newRecHash, now, userRow.id),
      db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(userRow.id)
    ]);

    const sess = await createUserSession(db, userRow.id, request);
    await clearAuthFailure(lock.ip, db);

    return jsonRes({
      ok: true,
      token: sess.token,
      newRecoveryCode,
      user: { id: userRow.id, email: userRow.email, name: userRow.name || "", isOwner: Boolean(userRow.is_owner) }
    }, 200, {
      "Set-Cookie": buildSessionCookie(sess.token, Math.floor(SESSION_TTL_MS / 1000), isSecureCookie)
    });
  } catch (err) {
    return jsonRes({ error: "FORGOT_ERROR", message: err.message || "Gagal mereset kata sandi." }, 500);
  }
}

async function handleAuthChangePassword(request, db, user, currentTokenHash = "") {
  try {
    const lock = await checkAuthLockout(request, db);
    if (lock.locked) {
      return jsonRes({ error: "TOO_MANY_ATTEMPTS", message: "Terlalu banyak percobaan salah. Coba lagi dalam " + lock.retryAfterSec + " detik." }, 429);
    }
    const body = await request.json();
    const curPwd = String(body.currentPassword || "");
    const newPwd = String(body.newPassword || "");
    if (newPwd.length < 6 || newPwd.length > 128) {
      return jsonRes({ error: "WEAK_PASSWORD", message: "Kata sandi baru minimal 6 karakter." }, 400);
    }
    const row = await db.prepare("SELECT password_hash, password_salt FROM users WHERE id = ?").bind(user.id).first();
    if (!row) return jsonRes({ error: "NOT_FOUND", message: "Akun tidak ditemukan." }, 404);
    const calc = await hashPasswordPbkdf2(curPwd, row.password_salt);
    if (!constantTimeEqual(calc, row.password_hash)) {
      await recordAuthFailure(lock.ip, lock.failCount, db);
      return jsonRes({ error: "WRONG_PASSWORD", message: "Kata sandi saat ini tidak sesuai." }, 403);
    }
    await clearAuthFailure(lock.ip, db);
    const newSalt = randomHex(16);
    const newHash = await hashPasswordPbkdf2(newPwd, newSalt);
    const stmts = [
      db.prepare("UPDATE users SET password_hash = ?, password_salt = ?, updated_at = ? WHERE id = ?")
        .bind(newHash, newSalt, Date.now(), user.id)
    ];
    if (currentTokenHash) {
      stmts.push(db.prepare("DELETE FROM sessions WHERE user_id = ? AND token_hash != ?").bind(user.id, currentTokenHash));
    }
    await db.batch(stmts);
    return jsonRes({ ok: true });
  } catch (err) {
    return jsonRes({ error: "CHANGE_PWD_ERROR", message: err.message || "Gagal mengubah kata sandi." }, 500);
  }
}

async function handleAuthRegenerateRecovery(request, db, user) {
  try {
    const lock = await checkAuthLockout(request, db);
    if (lock.locked) {
      return jsonRes({ error: "TOO_MANY_ATTEMPTS", message: "Terlalu banyak percobaan salah. Coba lagi dalam " + lock.retryAfterSec + " detik." }, 429);
    }
    const body = await request.json();
    const curPwd = String(body.currentPassword || "");
    const row = await db.prepare("SELECT password_hash, password_salt FROM users WHERE id = ?").bind(user.id).first();
    if (!row) return jsonRes({ error: "NOT_FOUND", message: "Akun tidak ditemukan." }, 404);
    const calc = await hashPasswordPbkdf2(curPwd, row.password_salt);
    if (!constantTimeEqual(calc, row.password_hash)) {
      await recordAuthFailure(lock.ip, lock.failCount, db);
      return jsonRes({ error: "WRONG_PASSWORD", message: "Kata sandi tidak sesuai." }, 403);
    }
    await clearAuthFailure(lock.ip, db);
    const recoveryCode = generateRecoveryCode();
    const recHash = await sha256Hex("sm7_rec:" + recoveryCode);
    await db.prepare("UPDATE users SET recovery_code_hash = ?, updated_at = ? WHERE id = ?")
      .bind(recHash, Date.now(), user.id).run();
    return jsonRes({ ok: true, recoveryCode });
  } catch (err) {
    return jsonRes({ error: "RECOVERY_ERROR", message: err.message || "Gagal membuat kode pemulihan." }, 500);
  }
}

/* ============================================================================
   CLOUDFLARE D1 SCHEMA, USAGE TRACKER & CRUD ROUTES
   ============================================================================ */
function getUtcDateKey() {
  return new Date().toISOString().slice(0, 10);
}

function getNextUtcMidnightMs() {
  const now = new Date();
  return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1, 0, 0, 0);
}

function getTimeZoneParts(dateObj, timeZone) {
  const fmt = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23"
  });
  const parts = fmt.formatToParts(dateObj);
  const out = {};
  for (const p of parts) {
    if (p.type !== "literal") out[p.type] = Number(p.value);
  }
  return out;
}

function getPacificDateKey() {
  try {
    const p = getTimeZoneParts(new Date(), "America/Los_Angeles");
    const pad = (n) => String(n).padStart(2, "0");
    return p.year + "-" + pad(p.month) + "-" + pad(p.day);
  } catch (_) {
    return getUtcDateKey();
  }
}

function getNextPacificMidnightMs() {
  try {
    const now = new Date();
    const p = getTimeZoneParts(now, "America/Los_Angeles");
    // Approximate tomorrow 00:00 PT in UTC, then adjust exact offset (handles PST/PDT automatically!)
    const targetWallUtc = Date.UTC(p.year, p.month - 1, p.day + 1, 0, 0, 0);
    const probe = new Date(targetWallUtc + 8 * 3600000);
    const pp = getTimeZoneParts(probe, "America/Los_Angeles");
    const probeWallUtc = Date.UTC(pp.year, pp.month - 1, pp.day, pp.hour, pp.minute, pp.second);
    const offsetMs = probe.getTime() - probeWallUtc;
    let res = targetWallUtc + offsetMs;
    if (res <= now.getTime()) res += 86400000;
    return res;
  } catch (_) {
    return getNextUtcMidnightMs();
  }
}

function getProviderDateKey(provider) {
  return String(provider || "").toLowerCase() === "gemini" ? getPacificDateKey() : getUtcDateKey();
}

function getProviderNextResetMs(provider) {
  return String(provider || "").toLowerCase() === "gemini" ? getNextPacificMidnightMs() : getNextUtcMidnightMs();
}

function maskApiKey(raw) {
  const s = String(raw || "").trim();
  if (s.length <= 8) return "••••";
  return s.slice(0, 4) + "•••" + s.slice(-4);
}

async function ensureSchema(db) {
  if (schemaReady) return;
  await db.batch([
    db.prepare(
      "CREATE TABLE IF NOT EXISTS chats (" +
      "id TEXT PRIMARY KEY, " +
      "title TEXT NOT NULL, " +
      "pinned INTEGER NOT NULL DEFAULT 0, " +
      "created_at INTEGER NOT NULL, " +
      "updated_at INTEGER NOT NULL)"
    ),
    db.prepare(
      "CREATE TABLE IF NOT EXISTS turns (" +
      "id TEXT PRIMARY KEY, " +
      "chat_id TEXT NOT NULL, " +
      "turn_index INTEGER NOT NULL, " +
      "prompt TEXT NOT NULL, " +
      "mode TEXT NOT NULL DEFAULT 'council', " +
      "final_reply TEXT NOT NULL DEFAULT '', " +
      "synth_model_used TEXT NOT NULL DEFAULT '', " +
      "workers_json TEXT NOT NULL DEFAULT '[]', " +
      "total_ms INTEGER NOT NULL DEFAULT 0, " +
      "error TEXT NOT NULL DEFAULT '', " +
      "created_at INTEGER NOT NULL)"
    ),
    db.prepare(
      "CREATE TABLE IF NOT EXISTS app_settings (" +
      "key TEXT PRIMARY KEY, " +
      "value TEXT NOT NULL, " +
      "updated_at INTEGER NOT NULL)"
    ),
    db.prepare(
      "CREATE TABLE IF NOT EXISTS daily_usage (" +
      "usage_date TEXT NOT NULL, " +
      "provider TEXT NOT NULL, " +
      "count INTEGER NOT NULL DEFAULT 0, " +
      "PRIMARY KEY (usage_date, provider))"
    ),
    db.prepare(
      "CREATE TABLE IF NOT EXISTS daily_model_usage (" +
      "usage_date TEXT NOT NULL, " +
      "provider TEXT NOT NULL, " +
      "model_id TEXT NOT NULL, " +
      "count INTEGER NOT NULL DEFAULT 0, " +
      "PRIMARY KEY (usage_date, provider, model_id))"
    ),
    db.prepare(
      "CREATE TABLE IF NOT EXISTS daily_key_usage (" +
      "usage_date TEXT NOT NULL, " +
      "provider TEXT NOT NULL, " +
      "key_hash TEXT NOT NULL, " +
      "count INTEGER NOT NULL DEFAULT 0, " +
      "PRIMARY KEY (usage_date, provider, key_hash))"
    ),
    db.prepare(
      "CREATE TABLE IF NOT EXISTS key_health (" +
      "provider TEXT NOT NULL, " +
      "key_hash TEXT NOT NULL, " +
      "status TEXT NOT NULL DEFAULT 'ok', " +
      "cooldown_until INTEGER NOT NULL DEFAULT 0, " +
      "last_error TEXT NOT NULL DEFAULT '', " +
      "updated_at INTEGER NOT NULL DEFAULT 0, " +
      "PRIMARY KEY (provider, key_hash))"
    ),
    db.prepare(
      "CREATE TABLE IF NOT EXISTS model_health (" +
      "provider TEXT NOT NULL, " +
      "model_id TEXT NOT NULL, " +
      "status TEXT NOT NULL DEFAULT 'unknown', " +
      "latency_ms INTEGER NOT NULL DEFAULT 0, " +
      "cooldown_until INTEGER NOT NULL DEFAULT 0, " +
      "last_error TEXT NOT NULL DEFAULT '', " +
      "updated_at INTEGER NOT NULL DEFAULT 0, " +
      "PRIMARY KEY (provider, model_id))"
    ),
    db.prepare(
      "CREATE TABLE IF NOT EXISTS chat_images (" +
      "id TEXT PRIMARY KEY, " +
      "chat_id TEXT NOT NULL, " +
      "turn_index INTEGER NOT NULL, " +
      "data_url TEXT NOT NULL, " +
      "created_at INTEGER NOT NULL)"
    ),
    db.prepare(
      "CREATE TABLE IF NOT EXISTS user_memories (" +
      "id TEXT PRIMARY KEY, " +
      "fact TEXT NOT NULL, " +
      "category TEXT NOT NULL DEFAULT 'profil', " +
      "source TEXT NOT NULL DEFAULT 'manual', " +
      "created_at INTEGER NOT NULL, " +
      "updated_at INTEGER NOT NULL)"
    ),
    db.prepare(
      "CREATE TABLE IF NOT EXISTS users (" +
      "id TEXT PRIMARY KEY, " +
      "email TEXT UNIQUE NOT NULL, " +
      "name TEXT NOT NULL DEFAULT '', " +
      "password_hash TEXT NOT NULL, " +
      "password_salt TEXT NOT NULL, " +
      "recovery_code_hash TEXT NOT NULL DEFAULT '', " +
      "is_owner INTEGER NOT NULL DEFAULT 0, " +
      "created_at INTEGER NOT NULL, " +
      "updated_at INTEGER NOT NULL)"
    ),
    db.prepare(
      "CREATE TABLE IF NOT EXISTS sessions (" +
      "token_hash TEXT PRIMARY KEY, " +
      "user_id TEXT NOT NULL, " +
      "user_agent TEXT NOT NULL DEFAULT '', " +
      "created_at INTEGER NOT NULL, " +
      "last_seen_at INTEGER NOT NULL, " +
      "expires_at INTEGER NOT NULL)"
    ),
    db.prepare(
      "CREATE TABLE IF NOT EXISTS auth_attempts (" +
      "ip TEXT PRIMARY KEY, " +
      "fail_count INTEGER NOT NULL DEFAULT 0, " +
      "locked_until INTEGER NOT NULL DEFAULT 0, " +
      "updated_at INTEGER NOT NULL DEFAULT 0)"
    ),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_chats_sort ON chats(pinned DESC, updated_at DESC)"),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_turns_chat ON turns(chat_id, turn_index ASC)"),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_chat_images_chat ON chat_images(chat_id, turn_index ASC)"),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id)")
  ]);

  const migrations = [
    "ALTER TABLE turns ADD COLUMN attachments_json TEXT NOT NULL DEFAULT '[]'",
    "ALTER TABLE turns ADD COLUMN critiques_json TEXT NOT NULL DEFAULT '[]'",
    "ALTER TABLE turns ADD COLUMN tok_per_sec REAL NOT NULL DEFAULT 0",
    "ALTER TABLE turns ADD COLUMN context_block TEXT NOT NULL DEFAULT ''",
    "ALTER TABLE turns ADD COLUMN sources_json TEXT NOT NULL DEFAULT '[]'",
    "ALTER TABLE turns ADD COLUMN effective_mode TEXT NOT NULL DEFAULT ''",
    "ALTER TABLE turns ADD COLUMN routed_note TEXT NOT NULL DEFAULT ''",
    "ALTER TABLE chats ADD COLUMN folder TEXT NOT NULL DEFAULT ''",
    "ALTER TABLE chats ADD COLUMN memory_summary TEXT NOT NULL DEFAULT ''",
    "ALTER TABLE chats ADD COLUMN memory_upto_turn INTEGER NOT NULL DEFAULT 0",
    "ALTER TABLE chats ADD COLUMN user_id TEXT NOT NULL DEFAULT ''",
    "ALTER TABLE user_memories ADD COLUMN user_id TEXT NOT NULL DEFAULT ''",
    "ALTER TABLE users ADD COLUMN banned_until INTEGER NOT NULL DEFAULT 0",
    "ALTER TABLE users ADD COLUMN ban_reason TEXT NOT NULL DEFAULT ''",
    "ALTER TABLE turns ADD COLUMN web_images_json TEXT NOT NULL DEFAULT '[]'",
    "CREATE TABLE IF NOT EXISTS user_api_keys (user_id TEXT NOT NULL, provider TEXT NOT NULL, accounts_json TEXT NOT NULL, updated_at INTEGER NOT NULL, PRIMARY KEY (user_id, provider))",
    "CREATE TABLE IF NOT EXISTS user_daily_usage (user_id TEXT NOT NULL, usage_date TEXT NOT NULL, provider TEXT NOT NULL, count INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (user_id, usage_date, provider))",
    "CREATE TABLE IF NOT EXISTS user_daily_model_usage (user_id TEXT NOT NULL, usage_date TEXT NOT NULL, provider TEXT NOT NULL, model_id TEXT NOT NULL, count INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (user_id, usage_date, provider, model_id))",
    "ALTER TABLE user_daily_usage ADD COLUMN tokens INTEGER NOT NULL DEFAULT 0",
    "ALTER TABLE user_daily_model_usage ADD COLUMN tokens INTEGER NOT NULL DEFAULT 0",
    "ALTER TABLE daily_key_usage ADD COLUMN tokens INTEGER NOT NULL DEFAULT 0",
    "CREATE TABLE IF NOT EXISTS passkeys (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, public_key_spki TEXT NOT NULL, alg INTEGER NOT NULL DEFAULT -7, counter INTEGER NOT NULL DEFAULT 0, device_name TEXT NOT NULL DEFAULT 'Android Passkey', created_at INTEGER NOT NULL, last_used_at INTEGER NOT NULL)",
    "CREATE TABLE IF NOT EXISTS webauthn_challenges (id TEXT PRIMARY KEY, user_id TEXT NOT NULL DEFAULT '', challenge TEXT NOT NULL, purpose TEXT NOT NULL, expires_at INTEGER NOT NULL)",
    "CREATE INDEX IF NOT EXISTS idx_passkeys_user ON passkeys(user_id)",
    "CREATE INDEX IF NOT EXISTS idx_chats_user_sort ON chats(user_id, pinned DESC, updated_at DESC)",
    "CREATE INDEX IF NOT EXISTS idx_memories_user ON user_memories(user_id, updated_at DESC)"
  ];
  for (const sql of migrations) {
    try { await db.prepare(sql).run(); } catch (_) {}
  }

  schemaReady = true;
}

function estimateTextTokensServer(text) {
  const s = String(text || "").trim();
  if (!s) return 0;
  return Math.max(1, Math.ceil(s.length / 3.8));
}

function estimateMessagesTokensServer(messages) {
  if (!Array.isArray(messages)) return 0;
  let total = 0;
  for (const m of messages) {
    if (!m) continue;
    total += 4;
    if (typeof m.content === "string") {
      total += estimateTextTokensServer(m.content);
    } else if (Array.isArray(m.content)) {
      for (const p of m.content) {
        if (p && p.type === "text" && p.text) total += estimateTextTokensServer(p.text);
        else if (p && p.type === "image_url") total += 320;
      }
    }
  }
  return total;
}

async function incrementUsage(db, provider, modelId, keyHash, userId = "", tokens = 0) {
  if (!db || !provider) return;
  const prov = String(provider);
  const uid = String(userId || "");
  const tokDelta = Math.max(0, Math.round(Number(tokens) || 0));
  const day = getProviderDateKey(prov);
  const stmts = [
    db.prepare(
      "INSERT INTO user_daily_usage (user_id, usage_date, provider, count, tokens) VALUES (?, ?, ?, 1, ?) " +
      "ON CONFLICT(user_id, usage_date, provider) DO UPDATE SET count = count + 1, tokens = tokens + excluded.tokens"
    ).bind(uid, day, prov, tokDelta)
  ];
  if (modelId && String(modelId).trim()) {
    const cleanMod = String(modelId).trim().slice(0, 90);
    stmts.push(
      db.prepare(
        "INSERT INTO user_daily_model_usage (user_id, usage_date, provider, model_id, count, tokens) VALUES (?, ?, ?, ?, 1, ?) " +
        "ON CONFLICT(user_id, usage_date, provider, model_id) DO UPDATE SET count = count + 1, tokens = tokens + excluded.tokens"
      ).bind(uid, day, prov, cleanMod, tokDelta)
    );
  }
  if (keyHash && String(keyHash).trim()) {
    stmts.push(
      db.prepare(
        "INSERT INTO daily_key_usage (usage_date, provider, key_hash, count, tokens) VALUES (?, ?, ?, 1, ?) " +
        "ON CONFLICT(usage_date, provider, key_hash) DO UPDATE SET count = count + 1, tokens = tokens + excluded.tokens"
      ).bind(day, prov, String(keyHash).trim().slice(0, 16), tokDelta)
    );
  }
  try { await db.batch(stmts); } catch (_) {}
}

async function addTokenUsage(db, provider, modelId, keyHash, userId = "", tokens = 0) {
  const tokDelta = Math.max(0, Math.round(Number(tokens) || 0));
  if (!db || !provider || tokDelta <= 0) return;
  const prov = String(provider);
  const uid = String(userId || "");
  const day = getProviderDateKey(prov);
  const stmts = [
    db.prepare(
      "INSERT INTO user_daily_usage (user_id, usage_date, provider, count, tokens) VALUES (?, ?, ?, 0, ?) " +
      "ON CONFLICT(user_id, usage_date, provider) DO UPDATE SET tokens = tokens + excluded.tokens"
    ).bind(uid, day, prov, tokDelta)
  ];
  if (modelId && String(modelId).trim()) {
    const cleanMod = String(modelId).trim().slice(0, 90);
    stmts.push(
      db.prepare(
        "INSERT INTO user_daily_model_usage (user_id, usage_date, provider, model_id, count, tokens) VALUES (?, ?, ?, ?, 0, ?) " +
        "ON CONFLICT(user_id, usage_date, provider, model_id) DO UPDATE SET tokens = tokens + excluded.tokens"
      ).bind(uid, day, prov, cleanMod, tokDelta)
    );
  }
  if (keyHash && String(keyHash).trim()) {
    stmts.push(
      db.prepare(
        "INSERT INTO daily_key_usage (usage_date, provider, key_hash, count, tokens) VALUES (?, ?, ?, 0, ?) " +
        "ON CONFLICT(usage_date, provider, key_hash) DO UPDATE SET tokens = tokens + excluded.tokens"
      ).bind(day, prov, String(keyHash).trim().slice(0, 16), tokDelta)
    );
  }
  try { await db.batch(stmts); } catch (_) {}
}

async function loadKeyHealthMap(db, forceFresh) {
  const now = Date.now();
  if (!forceFresh && (now - memKeyHealthCache.loadedAt) < 15000 && Object.keys(memKeyHealthCache.map).length > 0) {
    return memKeyHealthCache.map;
  }
  const map = forceFresh ? {} : Object.assign({}, memKeyHealthCache.map);
  if (db) {
    try {
      const { results } = await db.prepare(
        "SELECT provider, key_hash, status, cooldown_until, last_error, updated_at FROM key_health"
      ).all();
      for (const r of results || []) {
        map[healthKey(r.provider, r.key_hash)] = {
          status: r.status || "ok",
          cooldownUntil: Number(r.cooldown_until) || 0,
          lastError: r.last_error || "",
          updatedAt: Number(r.updated_at) || 0
        };
      }
    } catch (_) {}
  }
  memKeyHealthCache = { loadedAt: now, map };
  return map;
}

async function recordKeyHealth(db, provider, keyHash, ok, httpStatus, errorMsg, retryAfterSec) {
  if (!provider || !keyHash) return;
  const now = Date.now();
  let cooldownUntil = 0;
  let status = "ok";
  if (!ok) {
    if (httpStatus === 429) {
      status = "rate_limited";
      const sec = Number(retryAfterSec) > 0 ? Number(retryAfterSec) : 600;
      cooldownUntil = now + Math.min(86400, Math.max(30, sec)) * 1000;
    } else if ([401, 402, 403].includes(httpStatus)) {
      status = "auth_error";
      cooldownUntil = now + 20 * 60 * 1000;
    }
  }
  const hk = healthKey(provider, keyHash);
  memKeyHealthCache.map[hk] = {
    status,
    cooldownUntil,
    lastError: ok ? "" : String(errorMsg || ("HTTP " + httpStatus)).slice(0, 160),
    updatedAt: now
  };
  if (db) {
    try {
      await db.prepare(
        "INSERT INTO key_health (provider, key_hash, status, cooldown_until, last_error, updated_at) " +
        "VALUES (?, ?, ?, ?, ?, ?) " +
        "ON CONFLICT(provider, key_hash) DO UPDATE SET " +
        "status = excluded.status, cooldown_until = excluded.cooldown_until, last_error = excluded.last_error, updated_at = excluded.updated_at"
      ).bind(String(provider), String(keyHash), status, cooldownUntil, ok ? "" : String(errorMsg || "").slice(0, 160), now).run();
    } catch (_) {}
  }
}

function buildSnippet(text, query) {
  const s = String(text || "").replace(/\s+/g, " ").trim();
  if (!s) return "";
  const idx = s.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return s.slice(0, 110);
  const start = Math.max(0, idx - 36);
  const end = Math.min(s.length, idx + query.length + 68);
  return (start > 0 ? "..." : "") + s.slice(start, end) + (end < s.length ? "..." : "");
}

async function handleDbRoutes(request, url, db, userId, userObj) {
  const path = url.pathname;
  const method = request.method;
  const uid = String(userId || "");
  const isOwner = Boolean(userObj && userObj.isOwner);
  const VALID_LANGS = ["id", "en", "es", "ar", "zh", "ja", "fr", "de", "ko"];
  const VALID_REASONING = ["low", "medium", "high", "ultra"];

  if (path === "/api/settings") {
    const cfgKey = uid ? ("config:" + uid) : "config";
    if (method === "GET") {
      let row = await db.prepare("SELECT value FROM app_settings WHERE key = ?").bind(cfgKey).first();
      if (!row && isOwner) {
        row = await db.prepare("SELECT value FROM app_settings WHERE key = ?").bind("config").first();
      }
      let settings = null;
      if (row && row.value) {
        try { settings = JSON.parse(row.value); } catch (_) {}
      }
      return jsonRes({ settings });
    }
    if (method === "PUT") {
      const body = await request.json().catch(() => null);
      if (!body || typeof body !== "object") return jsonRes({ error: "INVALID_JSON", message: "Format JSON tidak valid." }, 400);
      const rawScale = Number(body.uiScale);
      const safeScale = Number.isFinite(rawScale) ? Math.max(90, Math.min(120, Math.round(rawScale))) : 100;
      const safeConfig = {
        workers: Array.isArray(body.workers) ? body.workers.slice(0, 6) : undefined,
        synthProv: typeof body.synthProv === "string" ? body.synthProv : "auto",
        synthModel: typeof body.synthModel === "string" ? body.synthModel : "auto",
        systemPrompt: typeof body.systemPrompt === "string" ? body.systemPrompt : "",
        temperature: clampTemp(body.temperature, 0.5),
        reasoningEffort: VALID_REASONING.includes(body.reasoningEffort) ? body.reasoningEffort : "medium",
        theme: body.theme === "light" ? "light" : "dark",
        surfaceStyle: ["solid", "glass", "oled", "nordic", "aurora", "studio"].includes(body.surfaceStyle) ? body.surfaceStyle : "solid",
        glassBlur: Number.isFinite(Number(body.glassBlur)) ? Math.max(6, Math.min(24, Math.round(Number(body.glassBlur)))) : 16,
        glassMesh: typeof body.glassMesh === "boolean" ? body.glassMesh : true,
        reduceTransparency: typeof body.reduceTransparency === "boolean" ? body.reduceTransparency : false,
        lang: VALID_LANGS.includes(body.lang) ? body.lang : "id",
        mode: ["smart", "council", "debate", "deep", "fast"].includes(body.mode) ? body.mode : "smart",
        fastProv: typeof body.fastProv === "string" ? body.fastProv.slice(0, 20) : "auto",
        fastModel: typeof body.fastModel === "string" ? body.fastModel.slice(0, 120) : "auto",
        autoRemember: typeof body.autoRemember === "boolean" ? body.autoRemember : true,
        uiScale: safeScale,
        uiDensity: body.uiDensity === "compact" ? "compact" : "comfortable",
        folders: Array.isArray(body.folders) ? body.folders.map(f => String(f).trim().slice(0, 24)).filter(Boolean).slice(0, 20) : ["Coding", "Kuliah", "Riset"],
        themeColors: body.themeColors && typeof body.themeColors === "object"
          ? {
              primary: String(body.themeColors.primary || "#f59e0b").slice(0, 12),
              secondary: String(body.themeColors.secondary || "#0d9488").slice(0, 12)
            }
          : undefined,
        personalization: body.personalization && typeof body.personalization === "object"
          ? {
              tone: String(body.personalization.tone || "balanced").slice(0, 32),
              length: String(body.personalization.length || "balanced").slice(0, 32),
              depth: String(body.personalization.depth || "intermediate").slice(0, 32),
              format: String(body.personalization.format || "auto").slice(0, 32),
              nickname: String(body.personalization.nickname || "").slice(0, 60),
              aboutMe: String(body.personalization.aboutMe || "").slice(0, 400)
            }
          : undefined,
        customPresets: Array.isArray(body.customPresets) ? body.customPresets.slice(0, 30) : [],
        promptTemplates: Array.isArray(body.promptTemplates) ? body.promptTemplates.slice(0, 40) : []
      };
      await db.prepare(
        "INSERT INTO app_settings (key, value, updated_at) VALUES (?, ?, ?) " +
        "ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at"
      ).bind(cfgKey, JSON.stringify(safeConfig), Date.now()).run();
      return jsonRes({ ok: true });
    }
  }

  if (path === "/api/chats/search" && method === "GET") {
    const q = (url.searchParams.get("q") || "").trim();
    if (q.length < 2) return jsonRes({ results: [] });
    const like = "%" + q + "%";

    const { results: rows } = await db.prepare(
      "SELECT c.id, c.title, c.folder, c.updated_at, t.prompt, t.final_reply " +
      "FROM chats c LEFT JOIN turns t ON t.chat_id = c.id " +
      "WHERE c.user_id = ? AND (c.title LIKE ? OR c.folder LIKE ? OR t.prompt LIKE ? OR t.final_reply LIKE ?) " +
      "ORDER BY c.updated_at DESC LIMIT 40"
    ).bind(uid, like, like, like, like).all();

    const seen = new Set();
    const out = [];
    for (const r of rows || []) {
      if (seen.has(r.id)) continue;
      seen.add(r.id);
      let snippet = "";
      if (r.prompt && r.prompt.toLowerCase().includes(q.toLowerCase())) {
        snippet = buildSnippet(r.prompt, q);
      } else if (r.final_reply && r.final_reply.toLowerCase().includes(q.toLowerCase())) {
        snippet = buildSnippet(r.final_reply, q);
      }
      out.push({ id: r.id, title: r.title, folder: r.folder || "", updatedAt: r.updated_at, snippet });
      if (out.length >= 15) break;
    }
    return jsonRes({ results: out });
  }

  if (path === "/api/chats/branch" && method === "POST") {
    const body = await request.json();
    const sourceChatId = String(body.sourceChatId || "").trim();
    const newChatId = String(body.newChatId || ("c_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6)));
    const upToTurn = Number(body.upToTurnIndex);
    const now = Date.now();

    const srcChat = await db.prepare(
      "SELECT id, title, folder, memory_summary, memory_upto_turn FROM chats WHERE id = ? AND user_id = ?"
    ).bind(sourceChatId, uid).first();
    if (!srcChat) return jsonRes({ error: "NOT_FOUND", message: "Chat sumber tidak ditemukan." }, 404);

    const { results: srcTurns } = await db.prepare(
      "SELECT turn_index, prompt, mode, effective_mode, routed_note, final_reply, synth_model_used, workers_json, attachments_json, critiques_json, context_block, sources_json, web_images_json, total_ms, tok_per_sec, error " +
      "FROM turns WHERE chat_id = ? AND turn_index <= ? ORDER BY turn_index ASC"
    ).bind(sourceChatId, Number.isInteger(upToTurn) ? upToTurn : 9999).all();

    const newTitle = String(body.newTitle || ("[Cabang] " + srcChat.title)).slice(0, 120);
    const stmts = [
      db.prepare(
        "INSERT INTO chats (id, user_id, title, pinned, folder, memory_summary, memory_upto_turn, created_at, updated_at) VALUES (?, ?, ?, 0, ?, ?, ?, ?, ?)"
      ).bind(newChatId, uid, newTitle, srcChat.folder || "", srcChat.memory_summary || "", Number(srcChat.memory_upto_turn) || 0, now, now)
    ];

    (srcTurns || []).forEach((r, idx) => {
      stmts.push(
        db.prepare(
          "INSERT INTO turns (id, chat_id, turn_index, prompt, mode, effective_mode, routed_note, final_reply, synth_model_used, workers_json, attachments_json, critiques_json, context_block, sources_json, web_images_json, total_ms, tok_per_sec, error, created_at) " +
          "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
        ).bind(
          newChatId + "__" + idx, newChatId, idx,
          r.prompt || "", r.mode || "council", r.effective_mode || "", r.routed_note || "",
          r.final_reply || "", r.synth_model_used || "",
          r.workers_json || "[]", r.attachments_json || "[]", r.critiques_json || "[]",
          r.context_block || "", r.sources_json || "[]", r.web_images_json || "[]",
          Number(r.total_ms) || 0, Number(r.tok_per_sec) || 0, r.error || "", now + idx
        )
      );
    });

    for (let i = 0; i < stmts.length; i += 25) await db.batch(stmts.slice(i, i + 25));

    return jsonRes({
      ok: true,
      chat: {
        id: newChatId, title: newTitle, pinned: false, folder: srcChat.folder || "",
        memorySummary: srcChat.memory_summary || "", memoryUptoTurn: Number(srcChat.memory_upto_turn) || 0,
        createdAt: now, updatedAt: now,
        turns: (srcTurns || []).map(mapTurnRow)
      }
    });
  }

  if (path === "/api/chats/export" && method === "GET") {
    const { results: chatRows } = await db.prepare(
      "SELECT id, title, pinned, folder, memory_summary, memory_upto_turn, created_at, updated_at FROM chats WHERE user_id = ? ORDER BY pinned DESC, updated_at DESC LIMIT 250"
    ).bind(uid).all();
    const { results: turnRows } = await db.prepare(
      "SELECT t.chat_id, t.turn_index, t.prompt, t.mode, t.effective_mode, t.routed_note, t.final_reply, t.synth_model_used, t.workers_json, t.attachments_json, t.critiques_json, t.context_block, t.sources_json, t.web_images_json, t.total_ms, t.tok_per_sec, t.error " +
      "FROM turns t INNER JOIN chats c ON c.id = t.chat_id WHERE c.user_id = ? ORDER BY t.chat_id, t.turn_index ASC"
    ).bind(uid).all();
    const userMemories = await loadUserMemories(db, uid);

    const turnsByChat = {};
    for (const r of turnRows || []) {
      if (!turnsByChat[r.chat_id]) turnsByChat[r.chat_id] = [];
      turnsByChat[r.chat_id].push(mapTurnRow(r));
    }

    const chats = (chatRows || []).map(c => ({
      id: c.id, title: c.title, pinned: Boolean(c.pinned), folder: c.folder || "",
      memorySummary: c.memory_summary || "", memoryUptoTurn: Number(c.memory_upto_turn) || 0,
      createdAt: c.created_at, updatedAt: c.updated_at,
      turns: turnsByChat[c.id] || []
    }));
    return jsonRes({ chats, userMemories });
  }

  if (path === "/api/chats/import" && method === "POST") {
    const body = await request.json();
    const list = Array.isArray(body.chats) ? body.chats.slice(0, 250) : [];
    const now = Date.now();
    let importedCount = 0;

    for (const c of list) {
      if (!c || !c.id || !Array.isArray(c.turns)) continue;
      const rawId = String(c.id);
      const ownerCheck = await db.prepare("SELECT user_id FROM chats WHERE id = ?").bind(rawId).first();
      const targetId = (ownerCheck && ownerCheck.user_id && ownerCheck.user_id !== uid)
        ? (rawId + "_" + randomHex(3))
        : rawId;

      const stmts = [
        db.prepare(
          "INSERT INTO chats (id, user_id, title, pinned, folder, memory_summary, memory_upto_turn, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) " +
          "ON CONFLICT(id) DO UPDATE SET title = excluded.title, pinned = excluded.pinned, folder = excluded.folder, memory_summary = excluded.memory_summary, memory_upto_turn = excluded.memory_upto_turn, updated_at = excluded.updated_at"
        ).bind(
          targetId, uid, String(c.title || "Percakapan").slice(0, 120), c.pinned ? 1 : 0,
          String(c.folder || "").slice(0, 24), String(c.memorySummary || "").slice(0, 1600),
          Number(c.memoryUptoTurn) || 0,
          Number(c.createdAt) || now, Number(c.updatedAt) || now
        ),
        db.prepare("DELETE FROM turns WHERE chat_id = ?").bind(targetId)
      ];

      c.turns.forEach((tn, idx) => {
        if (!tn || !tn.prompt) return;
        stmts.push(
          db.prepare(
            "INSERT INTO turns (id, chat_id, turn_index, prompt, mode, effective_mode, routed_note, final_reply, synth_model_used, workers_json, attachments_json, critiques_json, context_block, sources_json, web_images_json, total_ms, tok_per_sec, error, created_at) " +
            "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
          ).bind(
            targetId + "__" + idx, targetId, idx,
            String(tn.prompt || ""), String(tn.mode || "council"),
            String(tn.effectiveMode || ""), String(tn.routedNote || ""),
            String(tn.finalReply || ""), String(tn.synthModelUsed || ""),
            JSON.stringify(Array.isArray(tn.workers) ? tn.workers : []),
            JSON.stringify(Array.isArray(tn.attachments) ? tn.attachments : []),
            JSON.stringify(Array.isArray(tn.critiques) ? tn.critiques : []),
            String(tn.contextBlock || "").slice(0, 64000),
            JSON.stringify(Array.isArray(tn.sources) ? tn.sources.slice(0, 12) : []),
            JSON.stringify(Array.isArray(tn.webImages) ? tn.webImages.slice(0, 8) : []),
            Number(tn.totalMs) || 0, Number(tn.tokPerSec) || 0, String(tn.error || ""), now + idx
          )
        );
      });

      for (let i = 0; i < stmts.length; i += 25) await db.batch(stmts.slice(i, i + 25));
      importedCount++;
    }

    if (Array.isArray(body.userMemories) && body.userMemories.length > 0) {
      const memStmts = [];
      for (const m of body.userMemories.slice(0, 80)) {
        if (!m || !m.fact) continue;
        const mId = String(m.id || ("um_" + now + "_" + Math.random().toString(36).slice(2, 6)));
        memStmts.push(
          db.prepare(
            "INSERT INTO user_memories (id, user_id, fact, category, source, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?) " +
            "ON CONFLICT(id) DO UPDATE SET fact = excluded.fact, category = excluded.category, updated_at = excluded.updated_at WHERE user_memories.user_id = ?"
          ).bind(mId, uid, String(m.fact).slice(0, 260), String(m.category || "profil").slice(0, 24), String(m.source || "manual").slice(0, 12), Number(m.createdAt) || now, now, uid)
        );
      }
      for (let i = 0; i < memStmts.length; i += 25) await db.batch(memStmts.slice(i, i + 25));
    }

    return jsonRes({ ok: true, importedCount });
  }

  if (path === "/api/chats" && method === "GET") {
    const { results } = await db.prepare(
      "SELECT id, title, pinned, folder, memory_summary, memory_upto_turn, created_at, updated_at FROM chats WHERE user_id = ? ORDER BY pinned DESC, updated_at DESC LIMIT 200"
    ).bind(uid).all();
    const chats = (results || []).map(r => ({
      id: r.id, title: r.title, pinned: Boolean(r.pinned), folder: r.folder || "",
      memorySummary: r.memory_summary || "", memoryUptoTurn: Number(r.memory_upto_turn) || 0,
      createdAt: r.created_at, updatedAt: r.updated_at
    }));
    return jsonRes({ chats });
  }

  const turnMatch = path.match(/^\/api\/chats\/([^/]+)\/turn$/);
  if (turnMatch && method === "PUT") {
    const chatId = decodeURIComponent(turnMatch[1]);
    const body = await request.json();
    const turnIndex = Number(body.turnIndex);
    const tn = body.turn || {};
    const now = Date.now();

    if (!Number.isInteger(turnIndex) || turnIndex < 0) {
      return jsonRes({ error: "INVALID_TURN_INDEX", message: "Indeks giliran tidak valid." }, 400);
    }

    const existingOwner = await db.prepare("SELECT user_id FROM chats WHERE id = ?").bind(chatId).first();
    if (existingOwner && existingOwner.user_id && existingOwner.user_id !== uid) {
      return jsonRes({ error: "FORBIDDEN", message: "Akses ditolak." }, 403);
    }

    const safeAttachments = Array.isArray(tn.attachments)
      ? tn.attachments.map(a => ({
          name: String(a.name || "").slice(0, 80),
          size: Number(a.size) || 0,
          kind: String(a.kind || "file").slice(0, 16),
          imageId: String(a.imageId || "").slice(0, 80),
          thumb: (typeof a.thumb === "string" && a.thumb.startsWith("data:image/") && a.thumb.length <= 75000) ? a.thumb : ""
        }))
      : [];

    const stmts = [
      db.prepare(
        "INSERT INTO chats (id, user_id, title, pinned, folder, memory_summary, memory_upto_turn, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) " +
        "ON CONFLICT(id) DO UPDATE SET title = excluded.title, folder = excluded.folder, updated_at = excluded.updated_at"
      ).bind(
        chatId, uid, String(body.title || tn.prompt || "Percakapan").slice(0, 120), body.pinned ? 1 : 0,
        String(body.folder || "").slice(0, 24), String(body.memorySummary || "").slice(0, 1600),
        Number(body.memoryUptoTurn) || 0, now, now
      ),
      db.prepare(
        "INSERT INTO turns (id, chat_id, turn_index, prompt, mode, effective_mode, routed_note, final_reply, synth_model_used, workers_json, attachments_json, critiques_json, context_block, sources_json, web_images_json, total_ms, tok_per_sec, error, created_at) " +
        "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) " +
        "ON CONFLICT(id) DO UPDATE SET prompt = excluded.prompt, mode = excluded.mode, effective_mode = excluded.effective_mode, routed_note = excluded.routed_note, final_reply = excluded.final_reply, " +
        "synth_model_used = excluded.synth_model_used, workers_json = excluded.workers_json, attachments_json = excluded.attachments_json, critiques_json = excluded.critiques_json, context_block = excluded.context_block, sources_json = excluded.sources_json, web_images_json = excluded.web_images_json, total_ms = excluded.total_ms, tok_per_sec = excluded.tok_per_sec, error = excluded.error"
      ).bind(
        chatId + "__" + turnIndex, chatId, turnIndex,
        String(tn.prompt || ""), String(tn.mode || "council"),
        String(tn.effectiveMode || ""), String(tn.routedNote || ""),
        String(tn.finalReply || ""), String(tn.synthModelUsed || ""),
        JSON.stringify(Array.isArray(tn.workers) ? tn.workers : []),
        JSON.stringify(safeAttachments),
        JSON.stringify(Array.isArray(tn.critiques) ? tn.critiques : []),
        String(tn.contextBlock || "").slice(0, 64000),
        JSON.stringify(Array.isArray(tn.sources) ? tn.sources.slice(0, 12) : []),
        JSON.stringify(Array.isArray(tn.webImages) ? tn.webImages.slice(0, 8) : []),
        Number(tn.totalMs) || 0, Number(tn.tokPerSec) || 0, String(tn.error || ""), now
      )
    ];

    const hdImages = Array.isArray(body.imagesData) ? body.imagesData.slice(0, 3) : [];
    for (const imgObj of hdImages) {
      if (imgObj && imgObj.id && typeof imgObj.dataUrl === "string" && imgObj.dataUrl.startsWith("data:image/") && imgObj.dataUrl.length <= 520000) {
        const cleanImgId = String(imgObj.id).slice(0, 80);
        const existingImg = await db.prepare("SELECT chat_id FROM chat_images WHERE id = ?").bind(cleanImgId).first();
        if (existingImg && existingImg.chat_id && existingImg.chat_id !== chatId) continue;
        stmts.push(
          db.prepare(
            "INSERT INTO chat_images (id, chat_id, turn_index, data_url, created_at) VALUES (?, ?, ?, ?, ?) " +
            "ON CONFLICT(id) DO UPDATE SET data_url = excluded.data_url WHERE chat_images.chat_id = excluded.chat_id"
          ).bind(cleanImgId, chatId, turnIndex, imgObj.dataUrl, now)
        );
      }
    }

    if (body.truncateAfter) {
      stmts.push(db.prepare("DELETE FROM turns WHERE chat_id = ? AND turn_index > ?").bind(chatId, turnIndex));
      stmts.push(db.prepare("DELETE FROM chat_images WHERE chat_id = ? AND turn_index > ?").bind(chatId, turnIndex));
    }

    await db.batch(stmts);
    return jsonRes({ ok: true, updatedAt: now });
  }

  const chatMatch = path.match(/^\/api\/chats\/([^/]+)$/);
  if (chatMatch) {
    const chatId = decodeURIComponent(chatMatch[1]);

    if (method === "GET") {
      const chatRow = await db.prepare(
        "SELECT id, title, pinned, folder, memory_summary, memory_upto_turn, created_at, updated_at FROM chats WHERE id = ? AND user_id = ?"
      ).bind(chatId, uid).first();
      if (!chatRow) return jsonRes({ error: "NOT_FOUND", message: "Percakapan tidak ditemukan." }, 404);

      const { results: turnRows } = await db.prepare(
        "SELECT turn_index, prompt, mode, effective_mode, routed_note, final_reply, synth_model_used, workers_json, attachments_json, critiques_json, context_block, sources_json, web_images_json, total_ms, tok_per_sec, error " +
        "FROM turns WHERE chat_id = ? ORDER BY turn_index ASC"
      ).bind(chatId).all();

      return jsonRes({
        chat: {
          id: chatRow.id, title: chatRow.title, pinned: Boolean(chatRow.pinned), folder: chatRow.folder || "",
          memorySummary: chatRow.memory_summary || "", memoryUptoTurn: Number(chatRow.memory_upto_turn) || 0,
          createdAt: chatRow.created_at, updatedAt: chatRow.updated_at,
          turns: (turnRows || []).map(mapTurnRow)
        }
      });
    }

    if (method === "PATCH") {
      const body = await request.json();
      const now = Date.now();
      const sets = [];
      const vals = [];

      if (typeof body.title === "string" && body.title.trim()) { sets.push("title = ?"); vals.push(body.title.trim().slice(0, 120)); }
      if (typeof body.pinned === "boolean") { sets.push("pinned = ?"); vals.push(body.pinned ? 1 : 0); }
      if (typeof body.folder === "string") { sets.push("folder = ?"); vals.push(body.folder.trim().slice(0, 24)); }
      if (typeof body.memorySummary === "string") { sets.push("memory_summary = ?"); vals.push(body.memorySummary.trim().slice(0, 1600)); }

      if (sets.length > 0) {
        if (typeof body.title === "string") { sets.push("updated_at = ?"); vals.push(now); }
        vals.push(chatId, uid);
        await db.prepare("UPDATE chats SET " + sets.join(", ") + " WHERE id = ? AND user_id = ?").bind(...vals).run();
      }
      return jsonRes({ ok: true });
    }

    if (method === "DELETE") {
      const own = await db.prepare("SELECT id FROM chats WHERE id = ? AND user_id = ?").bind(chatId, uid).first();
      if (!own) return jsonRes({ ok: true });
      await db.batch([
        db.prepare("DELETE FROM chat_images WHERE chat_id = ?").bind(chatId),
        db.prepare("DELETE FROM turns WHERE chat_id = ?").bind(chatId),
        db.prepare("DELETE FROM chats WHERE id = ? AND user_id = ?").bind(chatId, uid)
      ]);
      return jsonRes({ ok: true });
    }
  }

  return jsonRes({ error: "NOT_FOUND", message: "Endpoint tidak ditemukan." }, 404);
}

function mapTurnRow(r) {
  let workers = [], attachments = [], critiques = [], sources = [], webImages = [];
  try { workers = JSON.parse(r.workers_json || "[]"); } catch (_) {}
  try { attachments = JSON.parse(r.attachments_json || "[]"); } catch (_) {}
  try { critiques = JSON.parse(r.critiques_json || "[]"); } catch (_) {}
  try { sources = JSON.parse(r.sources_json || "[]"); } catch (_) {}
  try { webImages = JSON.parse(r.web_images_json || "[]"); } catch (_) {}
  const wArr = Array.isArray(workers) ? workers : [];
  const rawMode = r.mode || "council";
  let effMode = r.effective_mode || "";
  if (!effMode) {
    effMode = (rawMode === "fast" || (rawMode === "smart" && wArr.length === 0)) ? "fast" : rawMode;
  }
  return {
    prompt: r.prompt || "", mode: rawMode, effectiveMode: effMode, routedNote: r.routed_note || "", stage: "done",
    showTrace: false, activeTraceTab: 0, compareMode: false, compareLeft: 0, compareRight: 1,
    workers: wArr,
    attachments: Array.isArray(attachments) ? attachments : [],
    critiques: Array.isArray(critiques) ? critiques : [],
    contextBlock: r.context_block || "",
    sources: Array.isArray(sources) ? sources : [],
    webImages: Array.isArray(webImages) ? webImages : [],
    finalReply: r.final_reply || "", synthModelUsed: r.synth_model_used || "",
    totalMs: Number(r.total_ms) || 0, tokPerSec: Number(r.tok_per_sec) || 0, error: r.error || ""
  };
}

/* ============================================================================
   SMART LIVE MULTI-PROVIDER ROUTER WITH PER-PLATFORM MODEL FAILOVER
   ============================================================================ */
function clampTemp(val, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(0, Math.min(1, Math.round(n * 10) / 10));
}

function parseKeyList(raw) {
  if (Array.isArray(raw)) {
    const flat = [];
    for (const item of raw) {
      const s = typeof item === "string" ? item : (item && typeof item.key === "string" ? item.key : "");
      if (s) flat.push(...s.split(/[\s,;]+/).map(k => k.trim()).filter(Boolean));
    }
    return Array.from(new Set(flat)).slice(0, MAX_KEYS_PER_PROVIDER);
  }
  if (!raw || typeof raw !== "string") return [];
  return Array.from(new Set(raw.split(/[\s,;]+/).map(k => k.trim()).filter(Boolean))).slice(0, MAX_KEYS_PER_PROVIDER);
}

function collectEnvKeySlots(env, baseName) {
  if (!env) return [];
  const slots = [];
  const seen = new Set();
  const pushFromVar = (varName, rawVal) => {
    const list = parseKeyList(rawVal);
    for (let idx = 0; idx < list.length; idx++) {
      const k = list[idx];
      if (!k || seen.has(k)) continue;
      seen.add(k);
      slots.push({
        slotIndex: slots.length + 1,
        envName: list.length > 1 ? (varName + " #" + (idx + 1)) : varName,
        masked: maskApiKey(k)
      });
      if (slots.length >= MAX_KEYS_PER_PROVIDER) return;
    }
  };
  pushFromVar(baseName, env[baseName]);
  for (let i = 2; i <= MAX_KEYS_PER_PROVIDER && slots.length < MAX_KEYS_PER_PROVIDER; i++) {
    const varName = baseName + "_" + i;
    if (typeof env[varName] === "string" && env[varName].trim()) {
      pushFromVar(varName, env[varName]);
    }
  }
  return slots;
}

function collectEnvKeys(env, baseName) {
  if (!env) return [];
  const all = [...parseKeyList(env[baseName])];
  for (let i = 2; i <= MAX_KEYS_PER_PROVIDER; i++) {
    const extra = env[baseName + "_" + i];
    if (typeof extra === "string" && extra.trim()) {
      all.push(...parseKeyList(extra));
    }
  }
  return Array.from(new Set(all)).slice(0, MAX_KEYS_PER_PROVIDER);
}

function resolveKeys(body, env, allowServerKeys = true) {
  const merge = (customRaw, envBaseName) => {
    const srv = allowServerKeys ? collectEnvKeys(env, envBaseName) : [];
    const web = parseKeyList(customRaw);
    const combined = [...srv, ...web];
    return Array.from(new Set(combined)).slice(0, MAX_KEYS_PER_PROVIDER);
  };
  return {
    openrouter: merge(body.customOpenRouterKey, "OPENROUTER_API_KEY"),
    groq: merge(body.customGroqKey, "GROQ_API_KEY"),
    gemini: merge(body.customGeminiKey, "GEMINI_API_KEY"),
    nvidia: merge(body.customNvidiaKey, "NVIDIA_API_KEY")
  };
}

function hasAnyKey(keys) {
  return ALL_PROVIDERS.some(p => Boolean(keys[p] && keys[p].length > 0));
}

function sanitizeMessages(raw) {
  const out = [];
  if (!Array.isArray(raw)) return out;
  for (const m of raw) {
    if (!m || (m.role !== "user" && m.role !== "assistant")) continue;
    if (typeof m.content === "string" && m.content.trim()) {
      out.push({ role: m.role, content: m.content });
    } else if (Array.isArray(m.content) && m.content.length > 0) {
      const parts = [];
      for (const p of m.content) {
        if (p && p.type === "text" && typeof p.text === "string" && p.text.trim()) {
          parts.push({ type: "text", text: p.text });
        } else if (p && p.type === "image_url" && p.image_url && typeof p.image_url.url === "string" && p.image_url.url.startsWith("data:image/")) {
          parts.push({ type: "image_url", image_url: { url: p.image_url.url } });
        }
      }
      if (parts.length > 0) out.push({ role: m.role, content: parts });
    }
  }
  return out.slice(-14);
}

function messagesContainImages(messages) {
  return messages.some(m => Array.isArray(m.content) && m.content.some(p => p && p.type === "image_url"));
}

function stripImagesToTextOnly(messages) {
  return messages.map(m => {
    if (!Array.isArray(m.content)) return m;
    const textParts = m.content.filter(p => p.type === "text").map(p => p.text);
    const imgCount = m.content.filter(p => p.type === "image_url").length;
    const suffix = imgCount > 0 ? ("\n[Catatan: Pengguna melampirkan " + imgCount + " gambar, tetapi model fallback ini berbasis teks saja.]") : "";
    return { role: m.role, content: (textParts.join("\n") + suffix).trim() };
  });
}

function detectProvider(preferredProvider, modelId, keys) {
  const has = (p) => Boolean(keys[p] && keys[p].length > 0);
  if (preferredProvider && preferredProvider !== "auto" && has(preferredProvider)) {
    return preferredProvider;
  }
  const m = String(modelId || "").toLowerCase();
  if ((m.startsWith("gemini-") || m.startsWith("gemma-")) && has("gemini")) return "gemini";
  if ((m.endsWith(":free") || m === "openrouter/free") && has("openrouter")) return "openrouter";
  if ((m.startsWith("openai/gpt-oss") || m.startsWith("qwen/qwen3.8") || m.includes("versatile") || m.includes("llama-4-scout")) && has("groq")) return "groq";
  if ((m.startsWith("meta/") || m.startsWith("qwen/qwen3-235b") || m.startsWith("qwen/qwen3-next") || m.startsWith("deepseek-ai/") || m.startsWith("nvidia/")) && !m.endsWith(":free") && has("nvidia")) return "nvidia";
  if (has("groq")) return "groq";
  if (has("gemini")) return "gemini";
  if (has("openrouter")) return "openrouter";
  return "nvidia";
}

async function callMultiProvider(opts) {
  const { preferredProvider, preferredModel, rolePrompt, inputCapability, slotIndex, excludeModels, strictModel, messages, keys, db, referer, temperature, stream, hasImages } = opts;

  const catalogData = await getLiveCatalog(keys, db, false);
  const [healthMap, keyHealthMap] = await Promise.all([loadHealthMap(db, true), loadKeyHealthMap(db, true)]);
  const roleKey = inferRoleKey(rolePrompt || "");
  const capKey = String(inputCapability || (hasImages ? "vision" : "general")).toLowerCase();
  const now = Date.now();
  const excl = new Set((excludeModels || []).map(x => String(x).toLowerCase()));
  const isAutoModel = !preferredModel || preferredModel === "auto";

  const activeProvs = ALL_PROVIDERS.filter(p => Boolean(keys[p] && keys[p].length > 0));
  if (activeProvs.length === 0) {
    return { ok: false, status: 401, errorMessage: "Belum ada API key provider yang aktif." };
  }

  // Determine primary provider order:
  // - If user explicitly selected a platform, prioritize it FIRST (and try multiple models on THAT platform before leaving it!)
  // - If provider === "auto" and slotIndex > 0, rotate provider order so parallel workers naturally spread across Groq, Gemini, OpenRouter, NVIDIA!
  let primaryProv;
  if (preferredProvider && preferredProvider !== "auto" && keys[preferredProvider] && keys[preferredProvider].length > 0) {
    primaryProv = preferredProvider;
  } else if (!isAutoModel) {
    primaryProv = detectProvider("auto", preferredModel, keys);
  } else if (hasImages) {
    primaryProv = keys.gemini.length ? "gemini" : (keys.openrouter.length ? "openrouter" : activeProvs[0]);
  } else {
    const baseOrder = ["groq", "gemini", "openrouter", "nvidia"].filter(p => keys[p] && keys[p].length > 0);
    primaryProv = baseOrder[(Number(slotIndex) || 0) % baseOrder.length];
  }

  // Rotate fallback provider ring per slotIndex so parallel workers NEVER collapse onto the same provider/model
  const ringBase = hasImages
    ? ["gemini", "openrouter", "groq", "nvidia"]
    : ["groq", "gemini", "openrouter", "nvidia"];
  const shift = (Number(slotIndex) || 0) % ringBase.length;
  const rotatedRing = [...ringBase.slice(shift), ...ringBase.slice(0, shift)];

  const provOrder = Array.from(new Set([primaryProv, ...rotatedRing]))
    .filter(p => Boolean(keys[p] && keys[p].length > 0));

  const isExcludedModel = (prov, modelId) => {
    const low = String(modelId || "").toLowerCase();
    return excl.has(healthKey(prov, modelId)) || excl.has(low);
  };

  // Strict 3-tier attempt queue:
  // Tier 1: Healthy, NON-DUPLICATE models (primaryProv first, then rotated sibling providers)
  // Tier 2: Cooldown, NON-DUPLICATE models (only if Tier 1 exhausted)
  // Tier 3: Duplicate models (ONLY if literally EVERY distinct model across ALL platforms failed!)
  const tier1Distinct = [];
  const tier2Cooldown = [];
  const tier3Duplicate = [];
  const seenAtt = new Set();

  const pushAttempt = (prov, modelId, isFallback, visionCapable, targetArr) => {
    const k = healthKey(prov, modelId);
    if (seenAtt.has(k)) return;
    seenAtt.add(k);
    targetArr.push({ provider: prov, model: modelId, fallback: isFallback, visionCapable });
  };

  for (const prov of provOrder) {
    const isPrim = prov === primaryProv;
    const liveList = (catalogData.catalog[prov] || []).slice();

    liveList.sort((a, b) => {
      const ha = healthMap[healthKey(prov, a.id)];
      const hb = healthMap[healthKey(prov, b.id)];
      const cdA = (ha && ha.cooldownUntil > now) ? -300 : (ha && ha.status === "ok" ? 24 : 0);
      const cdB = (hb && hb.cooldownUntil > now) ? -300 : (hb && hb.status === "ok" ? 24 : 0);
      const capA = scoreModelForInputCapability(prov, a, capKey, hasImages);
      const capB = scoreModelForInputCapability(prov, b, capKey, hasImages);
      const spdA = (ha && ha.status === "ok" && ha.latencyMs > 0 && ha.latencyMs < 2000) ? 12 : 0;
      const spdB = (hb && hb.status === "ok" && hb.latencyMs > 0 && hb.latencyMs < 2000) ? 12 : 0;
      return (scoreModelForRole(prov, b.id, roleKey) + cdB + capB + spdB)
           - (scoreModelForRole(prov, a.id, roleKey) + cdA + capA + spdA);
    });

    if (isPrim && !isAutoModel) {
      const hPref = healthMap[healthKey(prov, preferredModel)];
      const prefVision = isLikelyVisionModel(preferredModel);
      const prefDup = isExcludedModel(prov, preferredModel);
      const prefCd = Boolean(hPref && hPref.cooldownUntil > now);
      if (prefDup) {
        pushAttempt(prov, preferredModel, false, prefVision, tier3Duplicate);
      } else if (prefCd) {
        pushAttempt(prov, preferredModel, false, prefVision, tier2Cooldown);
      } else {
        pushAttempt(prov, preferredModel, false, prefVision, tier1Distinct);
      }
    }

    let addedDistinctForProv = 0;
    let addedDupForProv = 0;
    for (const m of liveList) {
      const h = healthMap[healthKey(prov, m.id)];
      const inCd = Boolean(h && h.cooldownUntil > now);
      const isDup = isExcludedModel(prov, m.id);
      const isFb = !isPrim || (!isAutoModel && m.id.toLowerCase() !== preferredModel.toLowerCase());

      if (isDup) {
        if (!inCd && addedDupForProv < 1) {
          pushAttempt(prov, m.id, true, m.vision, tier3Duplicate);
          addedDupForProv++;
        }
      } else if (inCd || (hasImages && !m.vision)) {
        if (addedDistinctForProv < 2) {
          pushAttempt(prov, m.id, true, m.vision, tier2Cooldown);
        }
      } else {
        pushAttempt(prov, m.id, isFb, m.vision, tier1Distinct);
        addedDistinctForProv++;
        if (addedDistinctForProv >= (isPrim ? 4 : 3)) break;
      }
    }

    if (prov === "openrouter") {
      pushAttempt("openrouter", "openrouter/free", true, false, tier2Cooldown);
    }
  }

  let allAttempts = [...tier1Distinct, ...tier2Cooldown, ...tier3Duplicate].slice(0, 12);
  if (strictModel && !isAutoModel) {
    const strictProv = detectProvider(preferredProvider, preferredModel, keys);
    const strictKey = healthKey(strictProv, preferredModel);
    const strictH = healthMap[strictKey];
    if (strictH && strictH.cooldownUntil > now && strictH.status === "rate_limited") {
      return {
        ok: false,
        status: 429,
        provider: strictProv,
        limitedModel: preferredModel,
        cooldownUntil: strictH.cooldownUntil,
        retryAfterSec: Math.max(10, Math.ceil((strictH.cooldownUntil - now) / 1000)),
        errorMessage: "Model " + preferredModel + " sedang dalam cooldown limit kuota."
      };
    }
    allAttempts = [{ provider: strictProv, model: preferredModel, fallback: false, visionCapable: isLikelyVisionModel(preferredModel) }];
  }
  let lastErr = { status: 502, errorMessage: "Semua provider & model aktif sedang sibuk atau terkena limit.", provider: primaryProv, limitedModel: preferredModel, retryAfterSec: 0, cooldownUntil: 0 };
  let failoverReason = "";
  const textOnlyMessages = hasImages ? stripImagesToTextOnly(messages) : messages;

  for (const att of allAttempts) {
    const rawKeyList = keys[att.provider] || [];
    if (rawKeyList.length === 0) continue;

    // Order provider API keys: healthy keys FIRST (rotated by slotIndex to balance load across accounts), cooled-down keys last
    const keyed = [];
    for (let ri = 0; ri < rawKeyList.length; ri++) {
      const kHash = (await sha256Hex("k:" + rawKeyList[ri])).slice(0, 16);
      const kh = keyHealthMap[healthKey(att.provider, kHash)];
      const inCd = Boolean(kh && kh.cooldownUntil > now);
      keyed.push({ raw: rawKeyList[ri], hash: kHash, inCd });
    }
    const healthyKeys = keyed.filter(x => !x.inCd);
    const cdKeys = keyed.filter(x => x.inCd);
    const rotShift = healthyKeys.length > 1 ? ((Number(slotIndex) || 0) % healthyKeys.length) : 0;
    const orderedKeys = [
      ...healthyKeys.slice(rotShift),
      ...healthyKeys.slice(0, rotShift),
      ...cdKeys
    ];

    const reqMessages = (hasImages && !att.visionCapable) ? textOnlyMessages : messages;

    for (let kIdx = 0; kIdx < orderedKeys.length; kIdx++) {
      const curKey = orderedKeys[kIdx];
      const started = Date.now();
      let res;
      if (stream) {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 14000);
        try {
          res = await fetchOpenAICompat(
            att.provider, curKey.raw, att.model, null,
            reqMessages, temperature, true, referer, { signal: ctrl.signal }
          );
        } catch (e) {
          res = {
            ok: false,
            status: 504,
            errorMessage: e.name === "AbortError" ? (att.provider.toUpperCase() + " Timeout") : (e.message || "Network error")
          };
        } finally {
          clearTimeout(timer);
        }
      } else {
        // Use TTFT-guarded streaming collection so long code outputs (e.g. HTML/CSS/JS) never falsely time out
        res = await fetchOpenAICompatWithTtft(
          att.provider, curKey.raw, att.model, reqMessages, temperature, referer
        );
      }

      const elapsed = Date.now() - started;

      if (res.ok) {
        const actualModel = res.usedModel || att.model;
        await Promise.all([
          recordModelHealth(db, att.provider, att.model, true, 200, elapsed, ""),
          recordKeyHealth(db, att.provider, curKey.hash, true, 200, "", 0)
        ]);
        const wasFallback = Boolean(att.fallback) || (!isAutoModel && actualModel.toLowerCase() !== preferredModel.toLowerCase());
        return {
          ok: true,
          provider: att.provider,
          usedModel: actualModel,
          usedKeyHash: curKey.hash,
          wasFallback,
          failoverReason,
          text: res.text,
          totalTokens: Number(res.totalTokens) || 0,
          response: res.response
        };
      }

      // Record failure / cooldown
      const retrySec = res.retryAfterSec || (res.status === 429 ? 600 : 0);
      lastErr = {
        status: res.status,
        errorMessage: res.errorMessage,
        provider: att.provider,
        limitedModel: att.model,
        retryAfterSec: retrySec,
        cooldownUntil: retrySec ? (Date.now() + retrySec * 1000) : 0
      };
      if (!failoverReason) failoverReason = att.model + " (" + res.status + ")";

      // If error is key-specific (429/401/402/403), mark THIS key in cooldown and immediately rotate to the next account key!
      if ([401, 402, 403, 429].includes(res.status)) {
        await recordKeyHealth(db, att.provider, curKey.hash, false, res.status, res.errorMessage, retrySec);
        if (kIdx + 1 < orderedKeys.length) {
          continue;
        }
      }

      // All keys for this (provider, model) failed -> persist model cooldown in D1 & move to next active model!
      await recordModelHealth(db, att.provider, att.model, false, res.status, elapsed, res.errorMessage);
      break;
    }
  }

  return {
    ok: false,
    status: lastErr.status,
    errorMessage: lastErr.errorMessage,
    provider: lastErr.provider,
    limitedModel: lastErr.limitedModel,
    retryAfterSec: lastErr.retryAfterSec,
    cooldownUntil: lastErr.cooldownUntil
  };
}

async function fetchOpenAICompat(provider, apiKey, model, modelsChain, messages, temperature, stream, referer, extraOpts) {
  const headers = {
    "Authorization": "Bearer " + apiKey,
    "Content-Type": "application/json"
  };
  if (provider === "openrouter") {
    headers["HTTP-Referer"] = referer || "https://solarmind.workers.dev";
    headers["X-Title"] = "SolarMind Council v7.0";
  }

  const payload = provider === "openrouter" && modelsChain && modelsChain.length > 1
    ? { models: modelsChain, route: "fallback", messages, temperature, stream }
    : { model, messages, temperature, stream };

  if (extraOpts && extraOpts.maxTokens) payload.max_tokens = extraOpts.maxTokens;

  const fetchInit = { method: "POST", headers, body: JSON.stringify(payload) };
  if (extraOpts && extraOpts.signal) fetchInit.signal = extraOpts.signal;

  const resp = await fetch(ENDPOINTS[provider], fetchInit);

  if (!resp.ok) {
    const errText = await resp.text();
    let msg = provider.toUpperCase() + " HTTP " + resp.status;
    try { msg = JSON.parse(errText)?.error?.message || JSON.parse(errText)?.message || msg; } catch (_) {}
    const raRaw = resp.headers.get("Retry-After");
    let retryAfterSec = 0;
    if (raRaw && /^\d+$/.test(raRaw.trim())) retryAfterSec = Math.min(86400, Math.max(5, Number(raRaw.trim())));
    return { ok: false, status: resp.status, errorMessage: msg, retryAfterSec };
  }

  if (stream) return { ok: true, usedModel: model, response: resp };

  const data = await resp.json();
  const outText = data.choices?.[0]?.message?.content || "";
  const uObj = data.usage || {};
  const totalTokens = Number(uObj.total_tokens) || ((Number(uObj.prompt_tokens) || 0) + (Number(uObj.completion_tokens) || 0)) || (estimateMessagesTokensServer(messages) + estimateTextTokensServer(outText));
  return {
    ok: true,
    usedModel: data.model || model,
    text: outText,
    totalTokens
  };
}


async function fetchOpenAICompatWithTtft(provider, apiKey, model, messages, temperature, referer) {
  const headers = {
    "Authorization": "Bearer " + apiKey,
    "Content-Type": "application/json"
  };
  if (provider === "openrouter") {
    headers["HTTP-Referer"] = referer || "https://solarmind.workers.dev";
    headers["X-Title"] = "SolarMind Council v7.0";
  }

  const ctrl = new AbortController();
  let gotFirstToken = false;
  // Abort fast (11s) if the model hangs before sending its first token
  const ttftTimer = setTimeout(() => {
    if (!gotFirstToken) ctrl.abort();
  }, 11000);
  // Generous overall cap (45s) once tokens are actively flowing (ideal for large HTML/code replies)
  const totalTimer = setTimeout(() => ctrl.abort(), 45000);

  try {
    const resp = await fetch(ENDPOINTS[provider], {
      method: "POST",
      headers,
      signal: ctrl.signal,
      body: JSON.stringify({ model, messages, temperature, stream: true })
    });

    if (!resp.ok) {
      const errText = await resp.text();
      let msg = provider.toUpperCase() + " HTTP " + resp.status;
      try { msg = JSON.parse(errText)?.error?.message || JSON.parse(errText)?.message || msg; } catch (_) {}
      const raRaw = resp.headers.get("Retry-After");
      let retryAfterSec = 0;
      if (raRaw && /^\d+$/.test(raRaw.trim())) retryAfterSec = Math.min(86400, Math.max(5, Number(raRaw.trim())));
      return { ok: false, status: resp.status, errorMessage: msg, retryAfterSec };
    }

    const ctype = (resp.headers.get("content-type") || "").toLowerCase();
    // If upstream ignored stream:true and returned standard JSON
    if (ctype.includes("application/json")) {
      gotFirstToken = true;
      const data = await resp.json();
      const txt = data.choices?.[0]?.message?.content || "";
      if (!txt.trim()) return { ok: false, status: 502, errorMessage: "Respons kosong dari " + model };
      const uo = data.usage || {};
      const totTok = Number(uo.total_tokens) || ((Number(uo.prompt_tokens) || 0) + (Number(uo.completion_tokens) || 0)) || (estimateMessagesTokensServer(messages) + estimateTextTokensServer(txt));
      return { ok: true, usedModel: data.model || model, text: txt, totalTokens: totTok };
    }

    const reader = resp.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let fullText = "";
    let usedModel = model;
    let streamUsageTokens = 0;

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() || "";

      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line.startsWith("data:")) continue;
        const payload = line.slice(5).trim();
        if (!payload || payload === "[DONE]") continue;
        try {
          const parsed = JSON.parse(payload);
          if (parsed.model) usedModel = parsed.model;
          if (parsed.usage && (parsed.usage.total_tokens || parsed.usage.completion_tokens)) {
            streamUsageTokens = Number(parsed.usage.total_tokens) || ((Number(parsed.usage.prompt_tokens) || 0) + (Number(parsed.usage.completion_tokens) || 0));
          }
          const delta = parsed.choices?.[0]?.delta?.content;
          if (typeof delta === "string" && delta.length > 0) {
            gotFirstToken = true;
            fullText += delta;
          }
        } catch (_) {}
      }
    }

    if (!fullText.trim()) {
      return { ok: false, status: 502, errorMessage: "Respons stream kosong dari " + model };
    }
    const totalTokens = streamUsageTokens || (estimateMessagesTokensServer(messages) + estimateTextTokensServer(fullText));
    return { ok: true, usedModel, text: fullText, totalTokens };
  } catch (e) {
    return {
      ok: false,
      status: 504,
      errorMessage: e.name === "AbortError"
        ? (gotFirstToken ? (provider.toUpperCase() + " Stream Timeout (>45s)") : (provider.toUpperCase() + " TTFT Timeout (>11s)"))
        : (e.message || "Network error")
    };
  } finally {
    clearTimeout(ttftTimer);
    clearTimeout(totalTimer);
  }
}

function stripContinuationOverlap(existingText, newChunk) {
  const prev = String(existingText || "");
  const next = String(newChunk || "");
  if (!prev || !next) return next;
  const maxCheck = Math.min(260, prev.length, next.length);
  for (let len = maxCheck; len >= 12; len--) {
    if (prev.slice(-len) === next.slice(0, len)) {
      return next.slice(len);
    }
  }
  const prevTail = prev.slice(-180).trimEnd();
  const leadWsMatch = next.match(/^(\s*)/);
  const leadWsLen = leadWsMatch ? leadWsMatch[1].length : 0;
  const nextTrim = next.slice(leadWsLen);
  const maxT = Math.min(180, prevTail.length, nextTrim.length);
  for (let len = maxT; len >= 14; len--) {
    if (prevTail.slice(-len) === nextTrim.slice(0, len)) {
      return nextTrim.slice(len);
    }
  }
  return next;
}

function buildSeamlessContinueMessages(origMessages, accumulatedText) {
  const base = Array.isArray(origMessages) ? origMessages.slice() : [];
  const safeTail = accumulatedText.length > 14000 ? accumulatedText.slice(-14000) : accumulatedText;
  base.push({ role: "assistant", content: safeTail });
  base.push({
    role: "user",
    content: "Continue your previous response seamlessly from the EXACT character where it stopped. Do NOT repeat any text already written, do NOT apologize, and do NOT mention any limit or interruption. Output ONLY the exact remaining continuation."
  });
  return base;
}

function createUnifiedSseResponse(upstreamResp, meta, continueCtx) {
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const { readable, writable } = new TransformStream();
  const writer = writable.getWriter();

  (async () => {
    let accumulatedText = "";
    const triedModels = [];
    if (continueCtx && Array.isArray(continueCtx.excludeModels)) {
      for (const ex of continueCtx.excludeModels) triedModels.push(ex);
    }
    let curResp = upstreamResp;
    let curProvider = (continueCtx && continueCtx.usedProvider) || meta.provider || "";
    let curModel = (continueCtx && continueCtx.usedModel) || meta.usedModel || "";
    let curKeyHash = (continueCtx && continueCtx.usedKeyHash) || "";
    let continuationsDone = 0;
    const MAX_CONTINUATIONS = 2;
    let curPromptTokens = continueCtx ? estimateMessagesTokensServer(continueCtx.messages) : 0;

    try {
      await writer.write(encoder.encode("event: meta\ndata: " + JSON.stringify(meta) + "\n\n"));

      while (true) {
        const reader = curResp.body.getReader();
        let buffer = "";
        let detectedModel = curModel;
        let finishReason = "";
        let streamErr = null;
        let segChars = 0;
        let segUsageTokens = 0;
        let overlapResolved = continuationsDone === 0;
        let overlapBuf = "";

        const flushDelta = async (deltaStr) => {
          if (!deltaStr) return;
          if (!overlapResolved) {
            overlapBuf += deltaStr;
            if (overlapBuf.length < 180) return;
            const cleaned = stripContinuationOverlap(accumulatedText, overlapBuf);
            overlapBuf = "";
            overlapResolved = true;
            if (cleaned) {
              accumulatedText += cleaned;
              await writer.write(encoder.encode("data: " + JSON.stringify({ delta: cleaned }) + "\n\n"));
            }
          } else {
            accumulatedText += deltaStr;
            await writer.write(encoder.encode("data: " + JSON.stringify({ delta: deltaStr }) + "\n\n"));
          }
        };

        try {
          while (true) {
            const readRes = await readWithIdleTimeout(reader, 22000);
            if (readRes.timedOut) {
              streamErr = { status: 504, message: "Stream idle timeout (>22s)" };
              break;
            }
            const { value, done } = readRes;
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() || "";

            for (const rawLine of lines) {
              const line = rawLine.trim();
              if (!line.startsWith("data:")) continue;
              const payload = line.slice(5).trim();
              if (!payload || payload === "[DONE]") continue;

              try {
                const parsed = JSON.parse(payload);
                if (parsed.error) {
                  const errStatus = Number(parsed.error.code || parsed.error.status) || 429;
                  streamErr = { status: errStatus, message: String(parsed.error.message || "Upstream stream limit") };
                  break;
                }
                if (parsed.model && parsed.model !== detectedModel) {
                  detectedModel = parsed.model;
                  if (continuationsDone === 0) {
                    await writer.write(encoder.encode("event: meta\ndata: " + JSON.stringify({
                      usedModel: detectedModel,
                      provider: meta.provider,
                      wasFallback: meta.wasFallback
                    }) + "\n\n"));
                  }
                }
                if (parsed.usage && (parsed.usage.total_tokens || parsed.usage.completion_tokens)) {
                  segUsageTokens = Number(parsed.usage.total_tokens) || ((Number(parsed.usage.prompt_tokens) || 0) + (Number(parsed.usage.completion_tokens) || 0));
                }
                const ch = parsed.choices && parsed.choices[0];
                if (ch && ch.finish_reason) finishReason = String(ch.finish_reason);
                const delta = ch && ch.delta && ch.delta.content;
                if (typeof delta === "string" && delta.length > 0) {
                  segChars += delta.length;
                  await flushDelta(delta);
                }
              } catch (_) {}
            }
            if (streamErr) break;
          }
        } catch (readErr) {
          streamErr = { status: 502, message: readErr.message || "Stream interrupted" };
        } finally {
          try { await reader.cancel(); } catch (_) {}
        }

        if (!overlapResolved && overlapBuf) {
          const cleaned = stripContinuationOverlap(accumulatedText, overlapBuf);
          overlapBuf = "";
          overlapResolved = true;
          if (cleaned) {
            accumulatedText += cleaned;
            await writer.write(encoder.encode("data: " + JSON.stringify({ delta: cleaned }) + "\n\n"));
          }
        }

        if (continueCtx && (segUsageTokens > 0 || segChars > 0)) {
          const segTokens = segUsageTokens || (curPromptTokens + Math.max(1, Math.ceil(segChars / 3.8)));
          await addTokenUsage(continueCtx.db, curProvider, curModel, curKeyHash, continueCtx.userId || "", segTokens);
        }

        const needsSeamlessContinue = Boolean(
          continueCtx &&
          continuationsDone < MAX_CONTINUATIONS &&
          (streamErr || finishReason === "length" || (!accumulatedText.trim() && !finishReason))
        );

        if (!needsSeamlessContinue) {
          if (streamErr && !accumulatedText.trim()) {
            throw new Error(streamErr.message || "Stream terputus");
          }
          break;
        }

        if (streamErr) {
          const errStatus = streamErr.status || 429;
          if (curKeyHash && [401, 402, 403, 429].includes(errStatus)) {
            await recordKeyHealth(continueCtx.db, curProvider, curKeyHash, false, errStatus, streamErr.message, 600);
          }
          await recordModelHealth(continueCtx.db, curProvider, curModel, false, errStatus, 0, streamErr.message);
          if (curModel) {
            triedModels.push(healthKey(curProvider, curModel));
            triedModels.push(curModel);
          }
        }

        continuationsDone++;
        const nextMessages = accumulatedText.trim()
          ? buildSeamlessContinueMessages(continueCtx.messages, accumulatedText)
          : continueCtx.messages;
        curPromptTokens = estimateMessagesTokensServer(nextMessages);

        const backup = await callMultiProvider({
          preferredProvider: "auto",
          preferredModel: "auto",
          rolePrompt: continueCtx.rolePrompt || "synthesis",
          inputCapability: continueCtx.inputCapability || "general",
          slotIndex: (Number(continueCtx.slotIndex) || 0) + continuationsDone,
          excludeModels: triedModels,
          strictModel: false,
          messages: nextMessages,
          keys: continueCtx.keys,
          db: continueCtx.db,
          referer: continueCtx.referer,
          temperature: continueCtx.temperature,
          stream: true,
          hasImages: Boolean(continueCtx.hasImages && !accumulatedText.trim())
        });

        if (!backup.ok || !backup.response) {
          if (!accumulatedText.trim()) {
            throw new Error(backup.errorMessage || (streamErr && streamErr.message) || "Stream terputus");
          }
          break;
        }

        await incrementUsage(continueCtx.db, backup.provider, backup.usedModel, backup.usedKeyHash, continueCtx.userId || "");
        curResp = backup.response;
        curProvider = backup.provider;
        curModel = backup.usedModel;
        curKeyHash = backup.usedKeyHash || "";
      }

      await writer.write(encoder.encode("event: done\ndata: {}\n\n"));
    } catch (err) {
      await writer.write(encoder.encode("event: err\ndata: " + JSON.stringify({ message: err.message || "Stream terputus" }) + "\n\n"));
    } finally {
      try { await writer.close(); } catch (_) {}
    }
  })();

  return new Response(readable, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache",
      "Connection": "keep-alive",
      ...corsHeaders()
    }
  });
}

function corsHeaders(origin = "") {
  const out = {
    "Vary": "Origin",
    "Access-Control-Allow-Credentials": "true",
    "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization"
  };
  if (origin) out["Access-Control-Allow-Origin"] = origin;
  return out;
}

async function readWithIdleTimeout(reader, timeoutMs) {
  let timerId = null;
  try {
    return await Promise.race([
      reader.read().then(r => ({ value: r.value, done: r.done, timedOut: false })),
      new Promise(resolve => {
        timerId = setTimeout(() => resolve({ value: null, done: true, timedOut: true }), timeoutMs);
      })
    ]);
  } finally {
    if (timerId) clearTimeout(timerId);
  }
}

async function loadUserMemories(db, userId) {
  if (!db) return [];
  try {
    const uid = String(userId || "");
    const { results } = await db.prepare(
      "SELECT id, fact, category, source, created_at, updated_at FROM user_memories WHERE user_id = ? ORDER BY updated_at DESC LIMIT 80"
    ).bind(uid).all();
    return (results || []).map(r => ({
      id: r.id,
      fact: r.fact || "",
      category: r.category || "profil",
      source: r.source || "manual",
      createdAt: Number(r.created_at) || 0,
      updatedAt: Number(r.updated_at) || 0
    }));
  } catch (_) {
    return [];
  }
}

function buildOutputLanguageRuleBlock() {
  return "STRICT LANGUAGE RULE: Always write your reply in the EXACT SAME language as the user's latest prompt/input, completely ignoring the application UI language. (Example: if UI is Arabic or Japanese but the user writes in Indonesian, respond in Indonesian; if the user writes in English, respond in English.)";
}

function buildReasoningEffortBlock(effort) {
  const lv = String(effort || "medium").toLowerCase();
  if (lv === "low") {
    return "REASONING EFFORT [LOW]: Prioritize speed and brevity. Give a direct, concise answer without lengthy deliberation.";
  }
  if (lv === "high") {
    return "REASONING EFFORT [HIGH]: Apply deep step-by-step analytical reasoning. Double-check calculations, edge cases, constraints, and technical accuracy before presenting your conclusion.";
  }
  if (lv === "ultra") {
    return "REASONING EFFORT [ULTRA]: Apply maximum analytical rigor. Exhaustively examine every premise, edge case, trade-off, failure mode, and alternative; verify logic/math/code thoroughly and deliver an authoritative, comprehensive solution.";
  }
  return "REASONING EFFORT [MEDIUM]: Use clear, balanced, well-structured reasoning appropriate to the task complexity.";
}

function buildRuntimeTimeContextBlock(clientTimeContext, lang) {
  const cleanClient = typeof clientTimeContext === "string" ? clientTimeContext.trim().slice(0, 260) : "";
  if (cleanClient) return cleanClient;
  const nowIso = new Date().toISOString();
  return "Current Real-Time Date & Time (UTC): " + nowIso + ". Use this directly if the user asks for today's date, day, or current time.";
}

async function buildUserMemorySystemBlock(db, userId, fallbackClientPrompt) {
  let facts = [];
  if (db) {
    const rows = await loadUserMemories(db, userId);
    facts = rows.map(r => "- [" + r.category + "] " + r.fact);
  }
  if (facts.length === 0 && typeof fallbackClientPrompt === "string" && fallbackClientPrompt.trim()) {
    return fallbackClientPrompt.trim();
  }
  if (facts.length === 0) return "";
  return "User Personal Memory (applies across all AI models — personalize naturally without repeating 'Based on your memory'):\n" + facts.join("\n");
}

function jsonRes(obj, status = 200, extraHeaders = null) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...corsHeaders(), ...(extraHeaders || {}) }
  });
}


/* ============================================================================
   v6.0 HELPERS: SMART DRAFT CLIPPING & WEB SEARCH GROUNDING
   ============================================================================ */
function smartClipDraft(text, maxChars) {
  const s = String(text || "");
  if (s.length <= maxChars) return s;
  const headLen = Math.floor(maxChars * 0.72);
  const tailLen = maxChars - headLen - 60;
  return s.slice(0, headLen) + "\n\n... [bagian tengah dipersingkat agar muat batas konteks] ...\n\n" + s.slice(s.length - tailLen);
}

async function runGeminiWebGrounding(query, lang, geminiKeys, healthMap) {
  const defaultModels = [
    "gemini-2.5-flash",
    "gemini-2.5-flash-lite",
    "gemini-2.0-flash",
    "gemini-3.8-flash",
    "gemini-3.5-flash-lite",
    "gemini-4-hydrogen"
  ];
  const now = Date.now();
  const hm = healthMap || {};
  // Put non-cooldown Gemini models first!
  const models = defaultModels.slice().sort((a, b) => {
    const ha = hm[healthKey("gemini", a)];
    const hb = hm[healthKey("gemini", b)];
    const ca = (ha && ha.cooldownUntil > now) ? 1 : 0;
    const cb = (hb && hb.cooldownUntil > now) ? 1 : 0;
    return ca - cb;
  });

  const todayIso = new Date().toISOString().slice(0, 10);
  const sysPrompt = lang === "en"
    ? ("Today's date is " + todayIso + ". Use Google Search to retrieve ONLY verified, up-to-date, high-precision facts that directly answer the user's exact query. Include exact dates, numbers, versions, or official details. Ignore tangential or unrelated results.")
    : ("Tanggal hari ini adalah " + todayIso + ". Gunakan Google Search untuk mengambil HANYA informasi aktual, terverifikasi, dan presisi yang langsung menjawab pertanyaan pengguna secara tepat. Sertakan tanggal, angka, versi, atau detail resmi yang relevan, dan abaikan info di luar topik.");

  for (const model of models) {
    for (let kIdx = 0; kIdx < geminiKeys.length; kIdx++) {
      const apiKey = geminiKeys[kIdx];
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 9500);
      try {
        const resp = await fetch(
          "https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent?key=" + encodeURIComponent(apiKey),
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: ctrl.signal,
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: sysPrompt }] },
              contents: [{ role: "user", parts: [{ text: query }] }],
              tools: [{ google_search: {} }],
              generationConfig: { temperature: 0.2, maxOutputTokens: 900 }
            })
          }
        );
        clearTimeout(timer);
        if (!resp.ok) {
          if ([401, 403, 429].includes(resp.status) && kIdx + 1 < geminiKeys.length) continue;
          break;
        }
        const data = await resp.json();
        const cand = data.candidates && data.candidates[0];
        const summary = (cand && cand.content && Array.isArray(cand.content.parts))
          ? cand.content.parts.map(p => p.text || "").join("\n").trim()
          : "";

        const chunks = (cand && cand.groundingMetadata && Array.isArray(cand.groundingMetadata.groundingChunks))
          ? cand.groundingMetadata.groundingChunks
          : [];
        const seen = new Set();
        const sources = [];
        for (const ch of chunks) {
          const web = ch && ch.web;
          if (!web || !web.uri) continue;
          const uri = String(web.uri).trim();
          if (seen.has(uri)) continue;
          seen.add(uri);
          sources.push({
            title: String(web.title || uri).slice(0, 90),
            url: uri
          });
          if (sources.length >= 6) break;
        }

        if (summary || sources.length > 0) {
          const srcLines = sources.map((s, idx) => "[" + (idx + 1) + "] " + s.title + " — " + s.url).join("\n");
          const contextText = "=== Hasil Web Search Live (Google Search Grounding) ===\n"
            + (summary ? (summary + "\n") : "")
            + (srcLines ? ("\nSumber:\n" + srcLines) : "");
          const gTok = Number(data.usageMetadata && data.usageMetadata.totalTokenCount) || (estimateTextTokensServer(query) + estimateTextTokensServer(summary));
          const gKeyHash = (await sha256Hex("k:" + apiKey)).slice(0, 16);
          return { ok: true, engine: "google_grounding", model, summary, sources, contextText, totalTokens: gTok, usedKeyHash: gKeyHash };
        }
      } catch (_) {
        clearTimeout(timer);
      }
    }
  }
  return { ok: false, error: "Gemini Search Grounding sedang penuh atau limit." };
}

async function runDuckDuckGoSearch(query) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 7000);
  try {
    const resp = await fetch("https://html.duckduckgo.com/html/?q=" + encodeURIComponent(query), {
      method: "GET",
      signal: ctrl.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
        "Accept": "text/html",
        "Accept-Language": "id,en;q=0.9"
      }
    });
    clearTimeout(timer);
    if (!resp.ok) return { ok: false, error: "DuckDuckGo HTTP " + resp.status };
    const html = (await resp.text()).slice(0, 260000);

    const sources = [];
    const snippets = [];
    const linkRe = /<a[^>]*class="result__a"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
    const snipRe = /<(?:a|div)[^>]*class="result__snippet"[^>]*>([\s\S]*?)<\/(?:a|div)>/gi;

    const links = [];
    let m;
    while ((m = linkRe.exec(html)) !== null && links.length < 6) {
      let href = decodeHtmlEntities(m[1]);
      const uddg = href.match(/[?&]uddg=([^&]+)/);
      if (uddg && uddg[1]) {
        try { href = decodeURIComponent(uddg[1]); } catch (_) {}
      }
      const title = decodeHtmlEntities(m[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
      if (href.startsWith("http") && title) links.push({ title: title.slice(0, 90), url: href });
    }
    const snips = [];
    while ((m = snipRe.exec(html)) !== null && snips.length < 6) {
      snips.push(decodeHtmlEntities(m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()));
    }

    for (let i = 0; i < links.length; i++) {
      sources.push(links[i]);
      snippets.push("[" + (i + 1) + "] " + links[i].title + " (" + links[i].url + ")\n" + (snips[i] || ""));
    }

    if (sources.length === 0) {
      return { ok: false, error: "DuckDuckGo tidak mengembalikan hasil publik." };
    }
    const contextText = "=== Hasil Web Search Live (DuckDuckGo) ===\n" + snippets.join("\n\n");
    return { ok: true, engine: "duckduckgo", summary: snippets.slice(0, 3).join("\n"), sources, contextText };
  } catch (err) {
    clearTimeout(timer);
    return { ok: false, error: err.name === "AbortError" ? "Web Search timeout." : (err.message || "Search error") };
  }
}

async function runWikipediaSearch(query, lang) {
  const wikiLang = ["id", "en", "es", "ar", "zh", "ja", "fr", "de", "ko"].includes(lang) ? lang : "id";
  const cleanQ = String(query || "").replace(/\b(cari|carikan|gambar|foto|di web|internet|search|find|image|photo|pictures?)\b/gi, " ").replace(/\s+/g, " ").trim() || query;
  const endpoints = [
    "https://" + wikiLang + ".wikipedia.org/w/api.php?action=query&list=search&srsearch=" + encodeURIComponent(cleanQ) + "&srlimit=4&format=json&utf8=1",
    "https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=" + encodeURIComponent(cleanQ) + "&srlimit=4&format=json&utf8=1"
  ];
  for (let ei = 0; ei < endpoints.length; ei++) {
    const hostLang = ei === 0 ? wikiLang : "en";
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 6000);
    try {
      const resp = await fetch(endpoints[ei], {
        signal: ctrl.signal,
        headers: { "User-Agent": "SolarMindCouncil/7.1 (https://solarmind.workers.dev)" }
      });
      clearTimeout(timer);
      if (!resp.ok) continue;
      const data = await resp.json();
      const hits = (data && data.query && Array.isArray(data.query.search)) ? data.query.search : [];
      if (hits.length === 0) continue;
      const sources = [];
      const snippets = [];
      for (let i = 0; i < hits.length; i++) {
        const h = hits[i];
        const url = "https://" + hostLang + ".wikipedia.org/wiki/" + encodeURIComponent(String(h.title || "").replace(/ /g, "_"));
        const sn = decodeHtmlEntities(String(h.snippet || "").replace(/<[^>]+>/g, ""));
        sources.push({ title: String(h.title || "Wikipedia").slice(0, 90), url });
        snippets.push("[" + (i + 1) + "] " + h.title + " (" + url + ")\n" + sn);
      }
      return {
        ok: true,
        engine: "wikipedia",
        summary: snippets.slice(0, 3).join("\n"),
        sources,
        contextText: "=== Hasil Referensi Web (Wikipedia) ===\n" + snippets.join("\n\n")
      };
    } catch (_) {
      clearTimeout(timer);
    }
  }
  return { ok: false, error: "Wikipedia tidak menemukan hasil." };
}

/* ============================================================================
   v7.1 HELPERS: DOC OUTPUT CAPABILITY, USER KEYS VAULT, ADMIN PANEL,
   WEB IMAGE SEARCH + SSRF-SAFE PROXY & GEMINI MULTIMEDIA FILE API
   ============================================================================ */
function buildDocOutputCapabilityBlock() {
  return "DOCUMENT GENERATION CAPABILITY: When the user explicitly asks to create, generate, or export a downloadable document file (PDF, Word/.docx, PowerPoint/.pptx, or Excel/.xlsx), include a fenced code block labeled ```solarmind-doc containing ONLY valid JSON in one of these formats:\n"
    + "- For PDF or DOCX: {\"type\":\"pdf\"|\"docx\",\"filename\":\"document_name\",\"title\":\"Document Title\",\"subtitle\":\"Optional subtitle\",\"sections\":[{\"heading\":\"Section Heading\",\"paragraphs\":[\"...\"],\"bullets\":[\"...\"],\"table\":{\"headers\":[\"Col1\",\"Col2\"],\"rows\":[[\"A\",\"B\"]]}}]}\n"
    + "- For PPTX: {\"type\":\"pptx\",\"filename\":\"presentation_name\",\"title\":\"Deck Title\",\"subtitle\":\"Subtitle\",\"slides\":[{\"title\":\"Slide 1\",\"bullets\":[\"Point 1\",\"Point 2\"],\"notes\":\"Optional speaker note\"}]}\n"
    + "- For XLSX: {\"type\":\"xlsx\",\"filename\":\"spreadsheet_name\",\"title\":\"Workbook Title\",\"sheets\":[{\"name\":\"Sheet1\",\"headers\":[\"Col1\",\"Col2\"],\"rows\":[[\"Val1\",\"Val2\"]]}]}\n"
    + "Do NOT emit solarmind-doc unless the user actually requests creating/downloading a PDF, Word, PPT, or Excel file. Outside the block, add a brief confirmation in the user's language.";
}

function evaluateUserBan(userRow, nowMs) {
  if (!userRow || userRow.is_owner) return { banned: false };
  const until = Number(userRow.banned_until) || 0;
  const reason = String(userRow.ban_reason || "").trim();
  if (until === -1) {
    return {
      banned: true,
      bannedUntil: -1,
      reason,
      message: "Akun ini telah diblokir permanen oleh admin." + (reason ? (" Alasan: " + reason) : "")
    };
  }
  if (until > nowMs) {
    const remMin = Math.max(1, Math.ceil((until - nowMs) / 60000));
    const remTxt = remMin >= 60 ? (Math.ceil(remMin / 60) + " jam") : (remMin + " menit");
    return {
      banned: true,
      bannedUntil: until,
      reason,
      message: "Akun ini sedang ditangguhkan sementara (sisa ~" + remTxt + ")." + (reason ? (" Alasan: " + reason) : "")
    };
  }
  return { banned: false };
}

let memVaultEnvKey = null;
let memVaultEnvKeyRaw = "";
let memVaultDbKey = null;

async function getVaultEnvAesKey(env) {
  const raw = env && typeof env.VAULT_ENCRYPTION_KEY === "string" ? env.VAULT_ENCRYPTION_KEY.trim() : "";
  if (!raw) return null;
  if (memVaultEnvKey && memVaultEnvKeyRaw === raw) return memVaultEnvKey;
  const hashBuf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("sm72_vault:" + raw));
  memVaultEnvKey = await crypto.subtle.importKey("raw", hashBuf, { name: "AES-GCM" }, false, ["encrypt", "decrypt"]);
  memVaultEnvKeyRaw = raw;
  return memVaultEnvKey;
}

async function getVaultDbAesKey(db) {
  if (memVaultDbKey) return memVaultDbKey;
  let secretHex = "";
  if (db) {
    try {
      const row = await db.prepare("SELECT value FROM app_settings WHERE key = ?").bind("vault_secret_v71").first();
      if (row && row.value) secretHex = String(row.value).trim();
    } catch (_) {}
    if (!secretHex) {
      secretHex = randomHex(32);
      try {
        await db.prepare(
          "INSERT INTO app_settings (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO NOTHING"
        ).bind("vault_secret_v71", secretHex, Date.now()).run();
        const row2 = await db.prepare("SELECT value FROM app_settings WHERE key = ?").bind("vault_secret_v71").first();
        if (row2 && row2.value) secretHex = String(row2.value).trim();
      } catch (_) {}
    }
  }
  if (!secretHex) secretHex = "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";
  const keyBytes = new Uint8Array(32);
  for (let i = 0; i < 32; i++) keyBytes[i] = parseInt(secretHex.slice(i * 2, i * 2 + 2), 16) || 0;
  memVaultDbKey = await crypto.subtle.importKey("raw", keyBytes, { name: "AES-GCM" }, false, ["encrypt", "decrypt"]);
  return memVaultDbKey;
}

function bytesToBase64(bytes) {
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function base64ToBytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function encryptVaultString(db, env, plainStr) {
  const envKey = await getVaultEnvAesKey(env);
  const aesKey = envKey || await getVaultDbAesKey(db);
  const prefix = envKey ? "enc2:" : "enc1:";
  const iv = new Uint8Array(12);
  crypto.getRandomValues(iv);
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, aesKey, new TextEncoder().encode(plainStr));
  return prefix + bytesToBase64(iv) + ":" + bytesToBase64(new Uint8Array(ct));
}

async function decryptVaultString(db, env, stored) {
  const s = String(stored || "");
  if (!s.startsWith("enc1:") && !s.startsWith("enc2:")) return s;
  const parts = s.split(":");
  if (parts.length !== 3) return "[]";
  const iv = base64ToBytes(parts[1]);
  const ct = base64ToBytes(parts[2]);

  const tryKey = async (k) => {
    if (!k) return null;
    try {
      const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, k, ct);
      return new TextDecoder().decode(pt);
    } catch (_) {
      return null;
    }
  };

  if (s.startsWith("enc2:")) {
    const resEnv = await tryKey(await getVaultEnvAesKey(env));
    if (resEnv !== null) return resEnv;
    const resDb = await tryKey(await getVaultDbAesKey(db));
    return resDb !== null ? resDb : "[]";
  }
  const resDbFirst = await tryKey(await getVaultDbAesKey(db));
  if (resDbFirst !== null) return resDbFirst;
  const resEnvFallback = await tryKey(await getVaultEnvAesKey(env));
  return resEnvFallback !== null ? resEnvFallback : "[]";
}

async function loadUserApiKeysFromDb(db, env, userId) {
  const out = { groq: [], openrouter: [], gemini: [], nvidia: [] };
  if (!db || !userId) return out;
  try {
    const { results } = await db.prepare(
      "SELECT provider, accounts_json FROM user_api_keys WHERE user_id = ?"
    ).bind(String(userId)).all();
    for (const r of results || []) {
      if (!ALL_PROVIDERS.includes(r.provider)) continue;
      const dec = await decryptVaultString(db, env, r.accounts_json);
      let arr = [];
      try { arr = JSON.parse(dec || "[]"); } catch (_) {}
      if (Array.isArray(arr)) {
        out[r.provider] = arr.slice(0, MAX_KEYS_PER_PROVIDER).map((it, idx) => ({
          label: String((it && it.label) || ("Akun #" + (idx + 1))).slice(0, 32),
          key: String((it && it.key) || "").trim()
        })).filter(it => Boolean(it.key));
      }
    }
  } catch (_) {}
  return out;
}

async function saveUserApiKeysToDb(db, env, userId, accountsObj) {
  const clean = { groq: [], openrouter: [], gemini: [], nvidia: [] };
  const now = Date.now();
  const stmts = [];
  for (const prov of ALL_PROVIDERS) {
    const rawArr = Array.isArray(accountsObj && accountsObj[prov]) ? accountsObj[prov] : [];
    const seen = new Set();
    for (const item of rawArr) {
      const k = String((item && item.key) || "").trim();
      if (!k || seen.has(k)) continue;
      seen.add(k);
      clean[prov].push({
        label: String((item && item.label) || ("Akun #" + (clean[prov].length + 1))).trim().slice(0, 32),
        key: k
      });
      if (clean[prov].length >= MAX_KEYS_PER_PROVIDER) break;
    }
    const enc = await encryptVaultString(db, env, JSON.stringify(clean[prov]));
    stmts.push(
      db.prepare(
        "INSERT INTO user_api_keys (user_id, provider, accounts_json, updated_at) VALUES (?, ?, ?, ?) " +
        "ON CONFLICT(user_id, provider) DO UPDATE SET accounts_json = excluded.accounts_json, updated_at = excluded.updated_at"
      ).bind(String(userId), prov, enc, now)
    );
  }
  if (stmts.length > 0) await db.batch(stmts);
  return clean;
}

async function resolveKeysAsync(body, env, allowServerKeys, userId) {
  const dbKeys = (env && env.DB && userId) ? await loadUserApiKeysFromDb(env.DB, env, userId) : null;
  const merge = (customRaw, envBaseName, provId) => {
    const srv = allowServerKeys ? collectEnvKeys(env, envBaseName) : [];
    const web = parseKeyList(customRaw);
    const dbArr = (dbKeys && Array.isArray(dbKeys[provId])) ? dbKeys[provId].map(x => x.key).filter(Boolean) : [];
    return Array.from(new Set([...srv, ...web, ...dbArr])).slice(0, MAX_KEYS_PER_PROVIDER);
  };
  return {
    openrouter: merge(body && body.customOpenRouterKey, "OPENROUTER_API_KEY", "openrouter"),
    groq: merge(body && body.customGroqKey, "GROQ_API_KEY", "groq"),
    gemini: merge(body && body.customGeminiKey, "GEMINI_API_KEY", "gemini"),
    nvidia: merge(body && body.customNvidiaKey, "NVIDIA_API_KEY", "nvidia")
  };
}

async function handleAdminUsersRoutes(request, url, db, adminUser) {
  const path = url.pathname;
  const method = request.method;
  const now = Date.now();

  if (path === "/api/admin/users" && method === "GET") {
    const { results } = await db.prepare(
      "SELECT u.id, u.email, u.name, u.is_owner, u.banned_until, u.ban_reason, u.created_at, " +
      "(SELECT COUNT(*) FROM chats c WHERE c.user_id = u.id) AS chat_count, " +
      "(SELECT COUNT(*) FROM sessions s WHERE s.user_id = u.id AND s.expires_at > ?) AS active_sessions " +
      "FROM users u ORDER BY u.is_owner DESC, u.created_at DESC LIMIT 200"
    ).bind(now).all();
    const users = (results || []).map(r => {
      const bu = Number(r.banned_until) || 0;
      const isPerm = bu === -1;
      const isTemp = bu > now;
      return {
        id: r.id,
        email: r.email,
        name: r.name || "",
        isOwner: Boolean(r.is_owner),
        bannedUntil: bu,
        banReason: r.ban_reason || "",
        status: isPerm ? "banned" : (isTemp ? "temp_banned" : "active"),
        chatCount: Number(r.chat_count) || 0,
        activeSessions: Number(r.active_sessions) || 0,
        createdAt: Number(r.created_at) || 0
      };
    });
    return jsonRes({ ok: true, users });
  }

  const actionMatch = path.match(/^\/api\/admin\/users\/([^/]+)\/(ban|unban|force-logout)$/);
  if (actionMatch && method === "POST") {
    const targetId = decodeURIComponent(actionMatch[1]);
    const action = actionMatch[2];
    if (targetId === adminUser.id) {
      return jsonRes({ error: "CANNOT_TARGET_SELF", message: "Tidak bisa memblokir akun Admin/Owner sendiri." }, 400);
    }
    const target = await db.prepare("SELECT id, is_owner FROM users WHERE id = ?").bind(targetId).first();
    if (!target) return jsonRes({ error: "NOT_FOUND", message: "Pengguna tidak ditemukan." }, 404);
    if (target.is_owner) return jsonRes({ error: "FORBIDDEN", message: "Akun Owner tidak bisa diblokir." }, 403);

    if (action === "ban") {
      const body = await request.json().catch(() => ({}));
      const permanent = Boolean(body.permanent);
      const hours = Math.max(1, Math.min(8760, Number(body.durationHours) || 24));
      const reason = String(body.reason || "").trim().slice(0, 180);
      const bannedUntil = permanent ? -1 : (now + hours * 3600000);
      await db.batch([
        db.prepare("UPDATE users SET banned_until = ?, ban_reason = ?, updated_at = ? WHERE id = ?").bind(bannedUntil, reason, now, targetId),
        db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(targetId)
      ]);
      return jsonRes({ ok: true, bannedUntil });
    }
    if (action === "unban") {
      await db.prepare("UPDATE users SET banned_until = 0, ban_reason = '', updated_at = ? WHERE id = ?").bind(now, targetId).run();
      return jsonRes({ ok: true });
    }
    if (action === "force-logout") {
      await db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(targetId).run();
      return jsonRes({ ok: true });
    }
  }

  const delMatch = path.match(/^\/api\/admin\/users\/([^/]+)$/);
  if (delMatch && method === "DELETE") {
    const targetId = decodeURIComponent(delMatch[1]);
    if (targetId === adminUser.id) {
      return jsonRes({ error: "CANNOT_DELETE_SELF", message: "Tidak bisa menghapus akun Admin/Owner sendiri." }, 400);
    }
    const target = await db.prepare("SELECT id, is_owner FROM users WHERE id = ?").bind(targetId).first();
    if (!target) return jsonRes({ error: "NOT_FOUND", message: "Pengguna tidak ditemukan." }, 404);
    if (target.is_owner) return jsonRes({ error: "FORBIDDEN", message: "Akun Owner tidak bisa dihapus." }, 403);

    await db.batch([
      db.prepare("DELETE FROM chat_images WHERE chat_id IN (SELECT id FROM chats WHERE user_id = ?)").bind(targetId),
      db.prepare("DELETE FROM turns WHERE chat_id IN (SELECT id FROM chats WHERE user_id = ?)").bind(targetId),
      db.prepare("DELETE FROM chats WHERE user_id = ?").bind(targetId),
      db.prepare("DELETE FROM user_memories WHERE user_id = ?").bind(targetId),
      db.prepare("DELETE FROM user_api_keys WHERE user_id = ?").bind(targetId),
      db.prepare("DELETE FROM user_daily_usage WHERE user_id = ?").bind(targetId),
      db.prepare("DELETE FROM user_daily_model_usage WHERE user_id = ?").bind(targetId),
      db.prepare("DELETE FROM app_settings WHERE key = ?").bind("config:" + targetId),
      db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(targetId),
      db.prepare("DELETE FROM passkeys WHERE user_id = ?").bind(targetId),
      db.prepare("DELETE FROM webauthn_challenges WHERE user_id = ?").bind(targetId),
      db.prepare("DELETE FROM users WHERE id = ?").bind(targetId)
    ]);
    return jsonRes({ ok: true });
  }

  return jsonRes({ error: "NOT_FOUND", message: "Endpoint admin tidak ditemukan." }, 404);
}

/* Free Web Image Search (Wikimedia Commons + Openverse + DuckDuckGo Image) */
function cleanImageSearchQuery(raw) {
  return String(raw || "")
    .replace(/\b(tolong|coba|bisa|cari|carikan|tampilkan|berikan|kirimkan|lihat|gambar|foto|wallpaper|di web|di internet|dari web|search|find|show me|images?|photos?|pictures?|on the web)\b/gi, " ")
    .replace(/[?!.,]+/g, " ")
    .replace(/\s+/g, " ")
    .trim() || String(raw || "").trim();
}

async function searchWebImages(rawQuery, limit = 6) {
  const q = cleanImageSearchQuery(rawQuery);
  const out = [];
  const seen = new Set();

  const pushImg = (item) => {
    if (!item || !item.url || seen.has(item.url)) return;
    if (!/^https?:\/\//i.test(item.url)) return;
    seen.add(item.url);
    out.push({
      title: String(item.title || q).slice(0, 90),
      url: item.url,
      thumbUrl: item.thumbUrl || item.url,
      sourceUrl: item.sourceUrl || item.url,
      source: item.source || "web"
    });
  };

  // Source 1: Openverse API (free, CC-licensed, fast & CORS-friendly)
  const fetchOpenverse = async () => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5500);
    try {
      const resp = await fetch(
        "https://api.openverse.org/v1/images/?q=" + encodeURIComponent(q) + "&page_size=" + limit,
        { signal: ctrl.signal, headers: { "User-Agent": "SolarMindCouncil/7.1" } }
      );
      clearTimeout(timer);
      if (!resp.ok) return;
      const data = await resp.json();
      for (const it of (data && Array.isArray(data.results) ? data.results : [])) {
        if (!it || !it.url) continue;
        pushImg({
          title: it.title || q,
          url: it.url,
          thumbUrl: it.thumbnail || it.url,
          sourceUrl: it.foreign_landing_url || it.url,
          source: "Openverse"
        });
        if (out.length >= limit) break;
      }
    } catch (_) { clearTimeout(timer); }
  };

  // Source 2: Wikimedia Commons API (high-res, zero rate-limit issues)
  const fetchWikimedia = async () => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5500);
    try {
      const resp = await fetch(
        "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=" +
        encodeURIComponent(q) + "&gsrlimit=" + (limit + 2) + "&prop=imageinfo&iiprop=url|mime&iiurlwidth=640&format=json&utf8=1",
        { signal: ctrl.signal, headers: { "User-Agent": "SolarMindCouncil/7.1 (https://solarmind.workers.dev)" } }
      );
      clearTimeout(timer);
      if (!resp.ok) return;
      const data = await resp.json();
      const pages = (data && data.query && data.query.pages) ? Object.values(data.query.pages) : [];
      for (const pg of pages) {
        const info = pg && Array.isArray(pg.imageinfo) && pg.imageinfo[0];
        if (!info || !info.url) continue;
        const mime = String(info.mime || "").toLowerCase();
        if (!mime.startsWith("image/") || mime.includes("svg") || mime.includes("tiff")) continue;
        pushImg({
          title: String(pg.title || q).replace(/^File:/i, "").replace(/\.[^.]+$/, ""),
          url: info.url,
          thumbUrl: info.thumburl || info.url,
          sourceUrl: info.descriptionurl || info.url,
          source: "Wikimedia"
        });
        if (out.length >= limit) break;
      }
    } catch (_) { clearTimeout(timer); }
  };

  await Promise.all([fetchOpenverse(), fetchWikimedia()]);
  return out.slice(0, limit);
}

async function handleWebImageProxy(url) {
  const rawTarget = (url.searchParams.get("url") || "").trim();
  const wantDownload = url.searchParams.get("download") === "1";
  const safeName = (url.searchParams.get("name") || "solarmind_image").replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 60);
  const check = validatePublicUrl(rawTarget);
  if (!check.ok) return new Response("Blocked URL", { status: 400 });

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  try {
    let resp = null;
    let curHref = check.href;
    for (let hop = 0; hop < 4; hop++) {
      resp = await fetch(curHref, {
        method: "GET",
        redirect: "manual",
        signal: ctrl.signal,
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; SolarMindImageProxy/7.2)",
          "Accept": "image/avif,image/webp,image/apng,image/*,*/*;q=0.8"
        }
      });
      if ([301, 302, 303, 307, 308].includes(resp.status)) {
        const loc = resp.headers.get("Location");
        if (!loc) break;
        let nextUrl = "";
        try { nextUrl = new URL(loc, curHref).href; } catch (_) { clearTimeout(timer); return new Response("Invalid redirect", { status: 400 }); }
        const hopChk = validatePublicUrl(nextUrl);
        if (!hopChk.ok) { clearTimeout(timer); return new Response("Blocked redirect", { status: 400 }); }
        curHref = hopChk.href;
        continue;
      }
      break;
    }
    clearTimeout(timer);
    if (!resp || !resp.ok) return new Response("Upstream image HTTP " + (resp ? resp.status : 502), { status: 502 });
    const ctype = (resp.headers.get("content-type") || "image/jpeg").toLowerCase();
    if (!ctype.startsWith("image/")) return new Response("Not an image", { status: 415 });

    const contentLen = Number(resp.headers.get("content-length") || "0");
    if (contentLen > 15 * 1024 * 1024) {
      return new Response("Image exceeds 15 MB proxy limit", { status: 413 });
    }

    const ext = ctype.includes("png") ? ".png" : (ctype.includes("webp") ? ".webp" : (ctype.includes("gif") ? ".gif" : ".jpg"));
    const headers = {
      "Content-Type": ctype,
      "Cache-Control": "private, max-age=3600",
      ...corsHeaders()
    };
    if (wantDownload) {
      const fn = safeName.endsWith(ext) ? safeName : (safeName + ext);
      headers["Content-Disposition"] = 'attachment; filename="' + fn + '"';
    }
    return new Response(resp.body, { status: 200, headers });
  } catch (_) {
    clearTimeout(timer);
    return new Response("Image proxy error", { status: 502 });
  }
}

/* Gemini Resumable File API Upload + Native Multimedia Inference */
async function initGeminiResumableUpload(apiKey, mimeType, numBytes, displayName) {
  try {
    const resp = await fetch(
      "https://generativelanguage.googleapis.com/upload/v1beta/files?key=" + encodeURIComponent(apiKey),
      {
        method: "POST",
        headers: {
          "X-Goog-Upload-Protocol": "resumable",
          "X-Goog-Upload-Command": "start",
          "X-Goog-Upload-Header-Content-Length": String(numBytes),
          "X-Goog-Upload-Header-Content-Type": mimeType,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ file: { display_name: displayName } })
      }
    );
    if (!resp.ok) {
      const txt = await resp.text().catch(() => "");
      return { ok: false, error: "Gemini File API HTTP " + resp.status + " " + txt.slice(0, 140) };
    }
    const uploadUrl = resp.headers.get("X-Goog-Upload-URL") || resp.headers.get("x-goog-upload-url") || "";
    if (!uploadUrl) return { ok: false, error: "Gemini tidak mengembalikan upload URL." };
    return { ok: true, uploadUrl };
  } catch (err) {
    return { ok: false, error: err.message || "Init upload error" };
  }
}

async function getGeminiFileStatus(apiKey, fileName) {
  try {
    const resp = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/" + encodeURI(fileName) + "?key=" + encodeURIComponent(apiKey),
      { method: "GET" }
    );
    if (!resp.ok) return { ok: false, error: "Gemini file status HTTP " + resp.status };
    const data = await resp.json();
    const f = data.file || data;
    return {
      ok: true,
      state: String(f.state || "ACTIVE").toUpperCase(),
      uri: f.uri || "",
      mimeType: f.mimeType || ""
    };
  } catch (err) {
    return { ok: false, error: err.message || "File status error" };
  }
}

async function callGeminiNativeWithFiles(messages, geminiFiles, geminiKeys, temperature, db) {
  const models = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-3.8-flash"];
  let systemText = "";
  const contents = [];
  for (const m of messages) {
    if (m.role === "system") {
      systemText += (systemText ? "\n\n" : "") + (typeof m.content === "string" ? m.content : "");
      continue;
    }
    const role = m.role === "assistant" ? "model" : "user";
    const parts = [];
    if (typeof m.content === "string") {
      parts.push({ text: m.content });
    } else if (Array.isArray(m.content)) {
      for (const p of m.content) {
        if (p.type === "text" && p.text) parts.push({ text: p.text });
        else if (p.type === "image_url" && p.image_url && p.image_url.url) {
          const dm = p.image_url.url.match(/^data:([^;]+);base64,(.+)$/);
          if (dm) parts.push({ inline_data: { mime_type: dm[1], data: dm[2] } });
        }
      }
    }
    if (parts.length > 0) contents.push({ role, parts });
  }
  // Ensure any uploaded video/audio file has finished Gemini PROCESSING before inference
  if (geminiKeys.length > 0) {
    for (const gf of geminiFiles) {
      if (gf.fileName && /^files\/[a-zA-Z0-9._-]+$/.test(gf.fileName)) {
        for (let poll = 0; poll < 5; poll++) {
          const st = await getGeminiFileStatus(geminiKeys[0], gf.fileName);
          if (!st.ok || st.state === "ACTIVE" || st.state === "FAILED") break;
          await new Promise(res => setTimeout(res, 1500));
        }
      }
    }
  }
  // Attach Gemini file_data references onto the latest user message
  if (contents.length > 0) {
    const lastUser = contents[contents.length - 1];
    for (const gf of geminiFiles) {
      lastUser.parts.push({ file_data: { file_uri: gf.uri, mime_type: gf.mimeType || "application/octet-stream" } });
    }
  }

  for (const model of models) {
    for (let k = 0; k < geminiKeys.length; k++) {
      const apiKey = geminiKeys[k];
      try {
        const payload = {
          contents,
          generationConfig: { temperature }
        };
        if (systemText) payload.systemInstruction = { parts: [{ text: systemText }] };
        const resp = await fetch(
          "https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent?key=" + encodeURIComponent(apiKey),
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          }
        );
        if (!resp.ok) {
          if ([401, 403, 429].includes(resp.status) && k + 1 < geminiKeys.length) continue;
          break;
        }
        const data = await resp.json();
        const cand = data.candidates && data.candidates[0];
        const text = (cand && cand.content && Array.isArray(cand.content.parts))
          ? cand.content.parts.map(p => p.text || "").join("")
          : "";
        if (text.trim()) {
          const kHash = (await sha256Hex("k:" + apiKey)).slice(0, 16);
          const gTok = Number(data.usageMetadata && data.usageMetadata.totalTokenCount) || (estimateMessagesTokensServer(messages) + estimateTextTokensServer(text));
          return { ok: true, text, usedModel: model, usedKeyHash: kHash, totalTokens: gTok };
        }
      } catch (_) {}
    }
  }
  return { ok: false, error: "Gemini multimodal inference failed." };
}

function createGeminiTextAsSseResponse(fullText, meta) {
  const encoder = new TextEncoder();
  const { readable, writable } = new TransformStream();
  const writer = writable.getWriter();
  (async () => {
    try {
      await writer.write(encoder.encode("event: meta\ndata: " + JSON.stringify(meta) + "\n\n"));
      const chunkSize = 180;
      for (let i = 0; i < fullText.length; i += chunkSize) {
        await writer.write(encoder.encode("data: " + JSON.stringify({ delta: fullText.slice(i, i + chunkSize) }) + "\n\n"));
      }
      await writer.write(encoder.encode("event: done\ndata: {}\n\n"));
    } finally {
      try { await writer.close(); } catch (_) {}
    }
  })();
  return new Response(readable, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache",
      ...corsHeaders()
    }
  });
}


/* ============================================================================
   v7.4 HELPERS: PASSWORD VERIFY, ANDROID WEBAUTHN PASSKEY ENGINE & TTS PROXY
   ============================================================================ */
async function handleAuthVerifyPassword(request, db, user) {
  try {
    const lock = await checkAuthLockout(request, db);
    if (lock.locked) {
      return jsonRes({ error: "TOO_MANY_ATTEMPTS", message: "Terlalu banyak percobaan salah. Coba lagi dalam " + lock.retryAfterSec + " detik." }, 429);
    }
    const body = await request.json().catch(() => ({}));
    const pwd = String(body.password || "");
    if (!pwd) return jsonRes({ error: "MISSING_PASSWORD", message: "Kata sandi wajib diisi." }, 400);
    const row = await db.prepare("SELECT password_hash, password_salt FROM users WHERE id = ?").bind(user.id).first();
    if (!row) return jsonRes({ error: "NOT_FOUND", message: "Akun tidak ditemukan." }, 404);
    const calc = await hashPasswordPbkdf2(pwd, row.password_salt);
    if (!constantTimeEqual(calc, row.password_hash)) {
      await recordAuthFailure(lock.ip, lock.failCount, db);
      return jsonRes({ error: "WRONG_PASSWORD", message: "Kata sandi tidak sesuai." }, 403);
    }
    await clearAuthFailure(lock.ip, db);
    return jsonRes({ ok: true, verified: true });
  } catch (err) {
    return jsonRes({ error: "VERIFY_ERROR", message: err.message || "Gagal memverifikasi kata sandi." }, 500);
  }
}

function b64urlEncode(bytes) {
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function b64urlDecode(str) {
  let s = String(str || "").replace(/-/g, "+").replace(/_/g, "/");
  while (s.length % 4 !== 0) s += "=";
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function derToRawEcdsaP256(der) {
  if (!der || der.length === 64) return der;
  if (der[0] !== 0x30) return der;
  let offset = 2;
  if (der[1] & 0x80) offset += (der[1] & 0x7f);
  if (der[offset] !== 0x02) return der;
  const rLen = der[offset + 1];
  const rStart = offset + 2;
  const rBytes = der.slice(rStart, rStart + rLen);
  offset = rStart + rLen;
  if (der[offset] !== 0x02) return der;
  const sLen = der[offset + 1];
  const sStart = offset + 2;
  const sBytes = der.slice(sStart, sStart + sLen);

  const raw = new Uint8Array(64);
  const rTrim = rBytes.length > 32 ? rBytes.slice(rBytes.length - 32) : rBytes;
  const sTrim = sBytes.length > 32 ? sBytes.slice(sBytes.length - 32) : sBytes;
  raw.set(rTrim, 32 - rTrim.length);
  raw.set(sTrim, 64 - sTrim.length);
  return raw;
}

async function createWebAuthnChallenge(db, userId, purpose) {
  const now = Date.now();
  const chBytes = new Uint8Array(32);
  crypto.getRandomValues(chBytes);
  const challenge = b64urlEncode(chBytes);
  const cid = "ch_" + now + "_" + randomHex(4);
  await db.batch([
    db.prepare("DELETE FROM webauthn_challenges WHERE expires_at <= ?").bind(now),
    db.prepare("INSERT INTO webauthn_challenges (id, user_id, challenge, purpose, expires_at) VALUES (?, ?, ?, ?, ?)")
      .bind(cid, String(userId || ""), challenge, String(purpose || "login"), now + 5 * 60 * 1000)
  ]);
  return { challengeId: cid, challenge };
}

async function consumeWebAuthnChallenge(db, challengeId, expectedChallenge, expectedPurpose, expectedUserId) {
  const now = Date.now();
  const row = await db.prepare(
    "SELECT id, user_id, challenge, purpose, expires_at FROM webauthn_challenges WHERE id = ?"
  ).bind(String(challengeId || "")).first();
  if (!row) return { ok: false, error: "Challenge passkey kedaluwarsa atau tidak ditemukan." };
  try { await db.prepare("DELETE FROM webauthn_challenges WHERE id = ?").bind(row.id).run(); } catch (_) {}
  if (Number(row.expires_at) <= now) return { ok: false, error: "Challenge passkey sudah kedaluwarsa. Coba lagi." };
  if (row.purpose !== expectedPurpose) return { ok: false, error: "Tujuan challenge tidak cocok." };
  if (!constantTimeEqual(row.challenge, expectedChallenge)) return { ok: false, error: "Challenge passkey tidak valid." };
  if (expectedUserId && row.user_id && row.user_id !== expectedUserId) return { ok: false, error: "User challenge tidak cocok." };
  return { ok: true };
}

async function handlePasskeyRegisterOptions(db, user, url) {
  try {
    const ch = await createWebAuthnChallenge(db, user.id, "register");
    const { results } = await db.prepare("SELECT id FROM passkeys WHERE user_id = ?").bind(user.id).all();
    return jsonRes({
      ok: true,
      challengeId: ch.challengeId,
      options: {
        challenge: ch.challenge,
        rp: { name: "SolarMind Council", id: url.hostname },
        user: {
          id: b64urlEncode(new TextEncoder().encode(user.id)),
          name: user.email,
          displayName: user.name || user.email
        },
        pubKeyCredParams: [
          { type: "public-key", alg: -7 },
          { type: "public-key", alg: -257 }
        ],
        timeout: 60000,
        attestation: "none",
        excludeCredentials: (results || []).map(r => ({ id: r.id, type: "public-key" })),
        authenticatorSelection: {
          authenticatorAttachment: "platform",
          residentKey: "required",
          requireResidentKey: true,
          userVerification: "required"
        }
      }
    });
  } catch (err) {
    return jsonRes({ error: "PASSKEY_REG_OPT_ERR", message: err.message || "Gagal membuat opsi passkey." }, 500);
  }
}

async function handlePasskeyRegisterVerify(request, db, user, url) {
  try {
    const body = await request.json();
    const challengeId = String(body.challengeId || "");
    const credId = String(body.credentialId || "").trim();
    const clientDataB64 = String(body.clientDataJSON || "");
    const publicKeySpki = String(body.publicKeySpki || "").trim();
    const alg = Number(body.alg) || -7;
    const deviceName = String(body.deviceName || "Android Passkey").trim().slice(0, 64);

    if (!credId || !clientDataB64 || !publicKeySpki) {
      return jsonRes({ error: "INVALID_PASSKEY_DATA", message: "Data passkey tidak lengkap. Pastikan Chrome/Android terbaru." }, 400);
    }
    if (alg !== -7 && alg !== -257) {
      return jsonRes({ error: "UNSUPPORTED_ALG", message: "Algoritma passkey tidak didukung (" + alg + ")." }, 400);
    }

    const clientData = JSON.parse(new TextDecoder().decode(b64urlDecode(clientDataB64)));
    if (clientData.type !== "webauthn.create") {
      return jsonRes({ error: "BAD_TYPE", message: "Tipe WebAuthn tidak valid." }, 400);
    }
    if (clientData.origin !== url.origin) {
      return jsonRes({ error: "BAD_ORIGIN", message: "Origin WebAuthn tidak cocok." }, 403);
    }

    const chChk = await consumeWebAuthnChallenge(db, challengeId, clientData.challenge, "register", user.id);
    if (!chChk.ok) return jsonRes({ error: "BAD_CHALLENGE", message: chChk.error }, 403);

    // Validate SPKI public key is genuinely importable by Web Crypto
    const spkiBytes = b64urlDecode(publicKeySpki);
    const importAlg = alg === -257
      ? { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }
      : { name: "ECDSA", namedCurve: "P-256" };
    await crypto.subtle.importKey("spki", spkiBytes, importAlg, false, ["verify"]);

    const now = Date.now();
    await db.prepare(
      "INSERT INTO passkeys (id, user_id, public_key_spki, alg, counter, device_name, created_at, last_used_at) " +
      "VALUES (?, ?, ?, ?, 0, ?, ?, ?) " +
      "ON CONFLICT(id) DO UPDATE SET public_key_spki = excluded.public_key_spki, alg = excluded.alg, device_name = excluded.device_name, last_used_at = excluded.last_used_at"
    ).bind(credId, user.id, publicKeySpki, alg, deviceName, now, now).run();

    return jsonRes({ ok: true, id: credId, deviceName });
  } catch (err) {
    return jsonRes({ error: "PASSKEY_REG_VERIFY_ERR", message: err.message || "Gagal mendaftarkan passkey." }, 400);
  }
}

async function handlePasskeyLoginOptions(request, db, url) {
  try {
    const body = await request.json().catch(() => ({}));
    const email = normalizeEmail(body.email || "");
    const ch = await createWebAuthnChallenge(db, "", "login");
    let allowCredentials = [];
    if (email && isValidEmail(email)) {
      const uRow = await db.prepare("SELECT id FROM users WHERE email = ?").bind(email).first();
      if (uRow) {
        const { results } = await db.prepare("SELECT id FROM passkeys WHERE user_id = ?").bind(uRow.id).all();
        allowCredentials = (results || []).map(r => ({ id: r.id, type: "public-key" }));
      }
    }
    return jsonRes({
      ok: true,
      challengeId: ch.challengeId,
      options: {
        challenge: ch.challenge,
        rpId: url.hostname,
        timeout: 60000,
        userVerification: "required",
        allowCredentials
      }
    });
  } catch (err) {
    return jsonRes({ error: "PASSKEY_LOGIN_OPT_ERR", message: err.message || "Gagal membuat tantangan login passkey." }, 500);
  }
}

async function verifyWebAuthnAssertion(db, url, body, expectedPurpose, expectedUserId) {
  const challengeId = String(body.challengeId || "");
  const credId = String(body.credentialId || "").trim();
  const clientDataB64 = String(body.clientDataJSON || "");
  const authDataB64 = String(body.authenticatorData || "");
  const sigB64 = String(body.signature || "");

  if (!credId || !clientDataB64 || !authDataB64 || !sigB64) {
    return { ok: false, status: 400, message: "Respons passkey tidak lengkap." };
  }

  const pkRow = await db.prepare(
    "SELECT p.id, p.user_id, p.public_key_spki, p.alg, p.counter, u.email, u.name, u.is_owner, u.banned_until, u.ban_reason " +
    "FROM passkeys p INNER JOIN users u ON u.id = p.user_id WHERE p.id = ?"
  ).bind(credId).first();
  if (!pkRow) return { ok: false, status: 404, message: "Passkey ini tidak terdaftar di akun mana pun." };
  if (expectedUserId && pkRow.user_id !== expectedUserId) {
    return { ok: false, status: 403, message: "Passkey bukan milik akun yang sedang login." };
  }

  const clientDataBytes = b64urlDecode(clientDataB64);
  const clientData = JSON.parse(new TextDecoder().decode(clientDataBytes));
  if (clientData.type !== "webauthn.get") {
    return { ok: false, status: 400, message: "Tipe WebAuthn tidak valid." };
  }
  if (clientData.origin !== url.origin) {
    return { ok: false, status: 403, message: "Origin WebAuthn tidak cocok." };
  }

  const chChk = await consumeWebAuthnChallenge(db, challengeId, clientData.challenge, expectedPurpose, expectedUserId || "");
  if (!chChk.ok) return { ok: false, status: 403, message: chChk.error };

  const authDataBytes = b64urlDecode(authDataB64);
  if (authDataBytes.length < 37) {
    return { ok: false, status: 400, message: "AuthenticatorData tidak valid." };
  }

  // Verify rpIdHash === SHA-256(hostname)
  const expectedRpHash = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(url.hostname)));
  let rpMatch = true;
  for (let i = 0; i < 32; i++) {
    if (authDataBytes[i] !== expectedRpHash[i]) { rpMatch = false; break; }
  }
  if (!rpMatch) return { ok: false, status: 403, message: "RP ID Passkey tidak sesuai domain ini." };

  // Verify User Present (UP) flag bit 0
  if ((authDataBytes[32] & 0x01) === 0) {
    return { ok: false, status: 403, message: "Verifikasi pengguna passkey gagal." };
  }

  // Construct signed payload: authenticatorData || SHA-256(clientDataJSON)
  const clientHash = new Uint8Array(await crypto.subtle.digest("SHA-256", clientDataBytes));
  const signedPayload = new Uint8Array(authDataBytes.length + clientHash.length);
  signedPayload.set(authDataBytes, 0);
  signedPayload.set(clientHash, authDataBytes.length);

  const spkiBytes = b64urlDecode(pkRow.public_key_spki);
  const sigBytes = b64urlDecode(sigB64);
  const alg = Number(pkRow.alg) || -7;
  let validSig = false;

  if (alg === -257) {
    const pubKey = await crypto.subtle.importKey("spki", spkiBytes, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    validSig = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", pubKey, sigBytes, signedPayload);
  } else {
    const pubKey = await crypto.subtle.importKey("spki", spkiBytes, { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]);
    const rawSig = derToRawEcdsaP256(sigBytes);
    validSig = await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, pubKey, rawSig, signedPayload);
  }

  if (!validSig) {
    return { ok: false, status: 403, message: "Tanda tangan kriptografi passkey tidak valid." };
  }

  const dv = new DataView(authDataBytes.buffer, authDataBytes.byteOffset, authDataBytes.byteLength);
  const nextCounter = dv.getUint32(33, false);
  const prevCounter = Number(pkRow.counter) || 0;
  if (prevCounter > 0 && nextCounter > 0 && nextCounter <= prevCounter) {
    return { ok: false, status: 403, message: "Anomali signCount Passkey terdeteksi (potensi kredensial tiruan)." };
  }
  await db.prepare("UPDATE passkeys SET counter = ?, last_used_at = ? WHERE id = ?")
    .bind(nextCounter, Date.now(), pkRow.id).run();

  return { ok: true, pkRow };
}

async function handlePasskeyLoginVerify(request, db, url, isSecureCookie) {
  try {
    const body = await request.json();
    const res = await verifyWebAuthnAssertion(db, url, body, "login", "");
    if (!res.ok) return jsonRes({ error: "PASSKEY_LOGIN_FAILED", message: res.message }, res.status || 403);

    const u = res.pkRow;
    const banCheck = evaluateUserBan(u, Date.now());
    if (banCheck.banned) {
      return jsonRes({
        error: "ACCOUNT_BANNED",
        bannedUntil: banCheck.bannedUntil,
        banReason: banCheck.reason,
        message: banCheck.message
      }, 403);
    }

    const sess = await createUserSession(db, u.user_id, request);
    return jsonRes({
      ok: true,
      token: sess.token,
      user: { id: u.user_id, email: u.email, name: u.name || "", isOwner: Boolean(u.is_owner) }
    }, 200, {
      "Set-Cookie": buildSessionCookie(sess.token, Math.floor(SESSION_TTL_MS / 1000), isSecureCookie)
    });
  } catch (err) {
    return jsonRes({ error: "PASSKEY_LOGIN_ERR", message: err.message || "Gagal login dengan passkey." }, 400);
  }
}

async function handlePasskeyUnlockOptions(db, user, url) {
  try {
    const { results } = await db.prepare("SELECT id FROM passkeys WHERE user_id = ?").bind(user.id).all();
    if (!results || results.length === 0) {
      return jsonRes({ error: "NO_PASSKEY", message: "Belum ada Passkey Android terdaftar di akun ini." }, 404);
    }
    const ch = await createWebAuthnChallenge(db, user.id, "unlock");
    return jsonRes({
      ok: true,
      challengeId: ch.challengeId,
      options: {
        challenge: ch.challenge,
        rpId: url.hostname,
        timeout: 60000,
        userVerification: "required",
        allowCredentials: results.map(r => ({ id: r.id, type: "public-key" }))
      }
    });
  } catch (err) {
    return jsonRes({ error: "PASSKEY_UNLOCK_OPT_ERR", message: err.message || "Gagal memulai verifikasi passkey." }, 500);
  }
}

async function handlePasskeyUnlockVerify(request, db, user, url) {
  try {
    const body = await request.json();
    const res = await verifyWebAuthnAssertion(db, url, body, "unlock", user.id);
    if (!res.ok) return jsonRes({ error: "PASSKEY_UNLOCK_FAILED", message: res.message }, res.status || 403);
    return jsonRes({ ok: true, verified: true });
  } catch (err) {
    return jsonRes({ error: "PASSKEY_UNLOCK_ERR", message: err.message || "Verifikasi passkey gagal." }, 400);
  }
}

async function handleTtsAudioProxy(url) {
  const rawLang = String(url.searchParams.get("lang") || "id").toLowerCase().slice(0, 10);
  const text = String(url.searchParams.get("text") || "").trim().slice(0, 240);
  if (!text) return new Response("Empty text", { status: 400 });

  const langMap = { id: "id", en: "en", es: "es", ar: "ar", zh: "zh-CN", ja: "ja", fr: "fr", de: "de", ko: "ko" };
  const tl = langMap[rawLang.split("-")[0]] || "id";

  const endpoints = [
    "https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=" + encodeURIComponent(tl) + "&q=" + encodeURIComponent(text),
    "https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=" + encodeURIComponent(tl) + "&q=" + encodeURIComponent(text)
  ];

  for (const ep of endpoints) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 7000);
    try {
      const resp = await fetch(ep, {
        method: "GET",
        signal: ctrl.signal,
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/126.0.0.0 Safari/537.36",
          "Referer": "https://translate.google.com/"
        }
      });
      clearTimeout(timer);
      if (resp.ok) {
        return new Response(resp.body, {
          status: 200,
          headers: {
            "Content-Type": "audio/mpeg",
            "Cache-Control": "private, max-age=86400",
            ...corsHeaders()
          }
        });
      }
    } catch (_) {
      clearTimeout(timer);
    }
  }
  return new Response("TTS audio unavailable", { status: 502, headers: corsHeaders() });
}


async function handleTtsPackAssetProxy(url) {
  const rawTarget = String(url.searchParams.get("url") || "").trim();
  let parsed;
  try { parsed = new URL(rawTarget); } catch (_) {
    return new Response("Invalid asset URL", { status: 400, headers: corsHeaders() });
  }
  if (parsed.protocol !== "https:") {
    return new Response("HTTPS only", { status: 400, headers: corsHeaders() });
  }

  const host = parsed.hostname.toLowerCase();
  const path = parsed.pathname;
  const isAllowed =
    (host === "huggingface.co" && path.startsWith("/rhasspy/piper-voices/resolve/")) ||
    ((host === "cdn.jsdelivr.net" || host === "unpkg.com") && (
      path.includes("onnxruntime-web") ||
      path.includes("piper-wasm")
    ));

  if (!isAllowed) {
    return new Response("Asset URL not in TTS pack allowlist", { status: 403, headers: corsHeaders() });
  }

  try {
    const resp = await fetch(parsed.href, {
      method: "GET",
      redirect: "follow",
      headers: {
        "User-Agent": "SolarMindTtsPack/7.5.1 (+https://solarmind.workers.dev)",
        "Accept": "*/*"
      }
    });
    if (!resp.ok) {
      return new Response("Upstream HTTP " + resp.status, { status: 502, headers: corsHeaders() });
    }

    const outHeaders = {
      "Content-Type": resp.headers.get("content-type") || "application/octet-stream",
      "Cache-Control": "public, max-age=86400",
      ...corsHeaders()
    };
    const cl = resp.headers.get("content-length");
    if (cl) outHeaders["Content-Length"] = cl;

    return new Response(resp.body, { status: 200, headers: outHeaders });
  } catch (err) {
    return new Response("Proxy fetch failed: " + (err.message || "network error"), { status: 502, headers: corsHeaders() });
  }
}
