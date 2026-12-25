/**
 * ============================================================================
 * SolarMind Council v7.8 — Dedicated Code Studio (public/js/code-studio.js)
 * Isolated multi-project software engineering workspace:
 *   - Independent from normal chat model/mode/temperature settings
 *   - Multi-project management (Web App, Android/Flutter, Backend, etc.)
 *   - 3 dedicated modes ONLY: Planning, Eksekusi, Debugging + Reasoning Effort
 *   - Auto-selects strongest coding-capable AI models in parallel + Peer-Review
 *     cross-verification pass for verified, production-grade, minimal-bug code
 *   - Auto-extracted project code files with 1-click Copy, Download & Live Preview
 * ============================================================================
 */

var CODE_STUDIO_STORAGE_KEY = "sm78_code_projects";
var CODE_STUDIO_CFG_KEY = "sm78_code_config";

var CODE_STACK_OPTIONS = [
  "Web App (HTML/CSS/JS)",
  "React / Next.js / TS",
  "Android (Kotlin / Compose)",
  "Flutter / Mobile",
  "Backend / API (Node / Python)",
  "Full-Stack / Lainnya"
];

var codeStudioState = {
  projects: [],
  activeProjectId: null,
  mode: "execute", // "planning" | "execute" | "debug"
  reasoning: "high", // "low" | "medium" | "high" | "ultra"
  isBusy: false,
  abortCtrl: null,
  attachments: [],
  config: {
    workerCount: 3,
    defaultReasoning: "high",
    temperature: 0.15,
    autoVerifyPass: true,
    customRules: ""
  }
};

function loadCodeStudioData() {
  try {
    var rawCfg = localStorage.getItem(CODE_STUDIO_CFG_KEY);
    if (rawCfg) {
      var parsedCfg = JSON.parse(rawCfg);
      if (parsedCfg && typeof parsedCfg === "object") {
        codeStudioState.config.workerCount = Math.max(2, Math.min(4, Number(parsedCfg.workerCount) || 3));
        codeStudioState.config.defaultReasoning = ["low", "medium", "high", "ultra"].indexOf(parsedCfg.defaultReasoning) !== -1 ? parsedCfg.defaultReasoning : "high";
        codeStudioState.config.temperature = Math.max(0.05, Math.min(0.4, Number(parsedCfg.temperature) || 0.15));
        codeStudioState.config.autoVerifyPass = parsedCfg.autoVerifyPass !== false;
        codeStudioState.config.customRules = String(parsedCfg.customRules || "").slice(0, 1200);
      }
    }
  } catch (_) {}
  codeStudioState.reasoning = codeStudioState.config.defaultReasoning || "high";

  try {
    var rawProj = localStorage.getItem(CODE_STUDIO_STORAGE_KEY);
    if (rawProj) {
      var arr = JSON.parse(rawProj);
      if (Array.isArray(arr)) codeStudioState.projects = arr;
    }
  } catch (_) {}

  if (!codeStudioState.projects.length) {
    var starter = {
      id: "cp_" + Date.now(),
      name: "Proyek Utama",
      stack: "Web App (HTML/CSS/JS)",
      notes: "",
      turns: [],
      files: [],
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    codeStudioState.projects.push(starter);
    codeStudioState.activeProjectId = starter.id;
    saveCodeStudioData();
  } else if (!codeStudioState.activeProjectId || !getActiveCodeProject()) {
    codeStudioState.activeProjectId = codeStudioState.projects[0].id;
  }
}

function saveCodeStudioData() {
  try {
    localStorage.setItem(CODE_STUDIO_STORAGE_KEY, JSON.stringify(codeStudioState.projects.slice(0, 24)));
    localStorage.setItem(CODE_STUDIO_CFG_KEY, JSON.stringify(codeStudioState.config));
  } catch (_) {}
}

function getActiveCodeProject() {
  for (var i = 0; i < codeStudioState.projects.length; i++) {
    if (codeStudioState.projects[i].id === codeStudioState.activeProjectId) {
      return codeStudioState.projects[i];
    }
  }
  return codeStudioState.projects[0] || null;
}

function setCodeStudioMode(mode) {
  if (["planning", "execute", "debug"].indexOf(mode) === -1) mode = "execute";
  codeStudioState.mode = mode;
  renderCodeStudioControls();
}

function setCodeStudioReasoning(level) {
  if (["low", "medium", "high", "ultra"].indexOf(level) === -1) level = "high";
  codeStudioState.reasoning = level;
  renderCodeStudioControls();
}

function selectCodeProject(projectId) {
  if (codeStudioState.isBusy) return;
  codeStudioState.activeProjectId = projectId;
  renderCodeStudioView();
}

function openNewCodeProjectModal(editExisting) {
  var modal = document.getElementById("codeProjectModal");
  if (!modal) return;
  var titleEl = document.getElementById("codeProjModalTitle");
  var nameInp = document.getElementById("codeProjNameInput");
  var stackSel = document.getElementById("codeProjStackSelect");
  var notesInp = document.getElementById("codeProjNotesInput");
  var saveBtn = document.getElementById("codeProjSaveBtn");
  var proj = editExisting ? getActiveCodeProject() : null;

  modal.setAttribute("data-edit-id", proj ? proj.id : "");
  if (titleEl) titleEl.textContent = proj ? "Edit Info Proyek" : "Proyek Code Baru";
  if (saveBtn) saveBtn.textContent = proj ? "Simpan Info" : "Buat Proyek";
  if (nameInp) nameInp.value = proj ? (proj.name || "") : "";
  if (notesInp) notesInp.value = proj ? (proj.notes || "") : "";
  if (stackSel) {
    var html = "";
    for (var i = 0; i < CODE_STACK_OPTIONS.length; i++) {
      var st = CODE_STACK_OPTIONS[i];
      var sel = proj ? (proj.stack === st) : (i === 0);
      html += '<option value="' + escapeHtml(st) + '"' + (sel ? " selected" : "") + '>' + escapeHtml(st) + '</option>';
    }
    stackSel.innerHTML = html;
  }
  modal.classList.add("open");
  setTimeout(function() { if (nameInp) nameInp.focus(); }, 60);
}

function closeCodeProjectModal() {
  var modal = document.getElementById("codeProjectModal");
  if (modal) modal.classList.remove("open");
}

function submitCodeProjectModal() {
  var modal = document.getElementById("codeProjectModal");
  var nameInp = document.getElementById("codeProjNameInput");
  var stackSel = document.getElementById("codeProjStackSelect");
  var notesInp = document.getElementById("codeProjNotesInput");
  var name = (nameInp ? nameInp.value : "").trim().slice(0, 48);
  if (!name) {
    showToast("Isi nama proyek terlebih dahulu.");
    return;
  }
  var stack = (stackSel ? stackSel.value : "") || CODE_STACK_OPTIONS[0];
  var notes = (notesInp ? notesInp.value : "").trim().slice(0, 800);
  var editId = modal ? modal.getAttribute("data-edit-id") : "";

  if (editId) {
    for (var i = 0; i < codeStudioState.projects.length; i++) {
      if (codeStudioState.projects[i].id === editId) {
        codeStudioState.projects[i].name = name;
        codeStudioState.projects[i].stack = stack;
        codeStudioState.projects[i].notes = notes;
        codeStudioState.projects[i].updatedAt = Date.now();
        break;
      }
    }
    showToast("Info proyek diperbarui.");
  } else {
    var np = {
      id: "cp_" + Date.now() + "_" + Math.random().toString(36).slice(2, 5),
      name: name,
      stack: stack,
      notes: notes,
      turns: [],
      files: [],
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    codeStudioState.projects.unshift(np);
    codeStudioState.activeProjectId = np.id;
    showToast("Proyek '" + name + "' dibuat!");
  }
  saveCodeStudioData();
  closeCodeProjectModal();
  renderCodeStudioView();
  renderCodeStudioSettingsUI();
}

function deleteCodeProjectById(projectId) {
  var proj = codeStudioState.projects.find(function(p) { return p.id === projectId; });
  if (!proj) return;
  openConfirmModal(
    "Hapus Proyek Code?",
    "Seluruh riwayat coding dan file hasil generasi di proyek ini akan dihapus permanen.",
    "Hapus Proyek",
    function() {
      codeStudioState.projects = codeStudioState.projects.filter(function(p) { return p.id !== projectId; });
      if (!codeStudioState.projects.length) {
        var fresh = {
          id: "cp_" + Date.now(),
          name: "Proyek Utama",
          stack: "Web App (HTML/CSS/JS)",
          notes: "",
          turns: [],
          files: [],
          createdAt: Date.now(),
          updatedAt: Date.now()
        };
        codeStudioState.projects.push(fresh);
      }
      if (codeStudioState.activeProjectId === projectId) {
        codeStudioState.activeProjectId = codeStudioState.projects[0].id;
      }
      saveCodeStudioData();
      renderCodeStudioView();
      renderCodeStudioSettingsUI();
      showToast("Proyek dihapus.");
    },
    { tone: "danger", detail: proj.name + " (" + proj.stack + ")" }
  );
}

function extractCodeFilesFromMarkdown(md) {
  var files = [];
  var text = String(md || "");
  var re = /```([a-zA-Z0-9_+#.-]*)(?:[ \t]+([^\n`]+))?\n([\s\S]*?)```/g;
  var m;
  var idx = 0;
  var extMap = { html: "html", css: "css", js: "js", javascript: "js", ts: "ts", typescript: "ts", tsx: "tsx", jsx: "jsx", python: "py", py: "py", kotlin: "kt", kt: "kt", dart: "dart", java: "java", xml: "xml", json: "json", sql: "sql", sh: "sh", bash: "sh", swift: "swift", go: "go", rust: "rs", rs: "rs", php: "php", svg: "svg" };
  while ((m = re.exec(text)) !== null) {
    var lang = (m[1] || "txt").toLowerCase();
    var hint = (m[2] || "").trim().replace(/^filename[=:]\s*/i, "");
    var code = (m[3] || "").trim();
    if (code.length < 20) continue;
    idx++;
    var ext = extMap[lang] || lang || "txt";
    var fname = hint && /^[a-zA-Z0-9_./-]+\.[a-zA-Z0-9]+$/.test(hint) ? hint : ("file_" + idx + "." + ext);
    if (lang === "html" && !hint) fname = idx === 1 ? "index.html" : ("page_" + idx + ".html");
    else if (lang === "css" && !hint) fname = "style.css";
    else if ((lang === "js" || lang === "javascript") && !hint) fname = "app.js";
    files.push({
      name: fname,
      lang: lang,
      code: code,
      lines: code.split("\n").length
    });
  }
  return files;
}

function copyCodeStudioFile(idx) {
  var proj = getActiveCodeProject();
  if (!proj || !proj.files || !proj.files[idx]) return;
  navigator.clipboard.writeText(proj.files[idx].code).then(function() {
    showToast("Kode " + proj.files[idx].name + " disalin!");
  }).catch(function() {});
}

function downloadCodeStudioFile(idx) {
  var proj = getActiveCodeProject();
  if (!proj || !proj.files || !proj.files[idx]) return;
  var f = proj.files[idx];
  var blob = new Blob([f.code], { type: "text/plain;charset=utf-8" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = f.name.split("/").pop() || "code.txt";
  document.body.appendChild(a);
  a.click();
  setTimeout(function() { URL.revokeObjectURL(a.href); a.remove(); }, 300);
}

function previewCodeStudioWeb() {
  var proj = getActiveCodeProject();
  if (!proj || !proj.files || !proj.files.length) {
    showToast("Belum ada file HTML/Web di proyek ini.");
    return;
  }
  var htmlFile = proj.files.find(function(f) { return f.lang === "html" || /\.html?$/i.test(f.name); });
  var cssFile = proj.files.find(function(f) { return f.lang === "css" || /\.css$/i.test(f.name); });
  var jsFile = proj.files.find(function(f) { return f.lang === "js" || f.lang === "javascript" || /\.js$/i.test(f.name); });
  if (!htmlFile && !cssFile && !jsFile) {
    showToast("Pratinjau Live hanya untuk kode Web (HTML/CSS/JS).");
    return;
  }
  var combined = htmlFile ? htmlFile.code : "<!doctype html><html><head><meta charset='utf-8'></head><body><div id='app'></div></body></html>";
  if (cssFile && combined.indexOf(cssFile.code.slice(0, 40)) === -1) {
    combined = combined.replace(/<\/head>/i, "<style>\n" + cssFile.code + "\n</style>\n</head>");
  }
  if (jsFile && combined.indexOf(jsFile.code.slice(0, 40)) === -1) {
    combined = combined.replace(/<\/body>/i, "<script>\n" + jsFile.code + "\n</script>\n</body>");
  }
  navigateTo("chat", null, true);
  if (typeof openLivePreview === "function") {
    openLivePreview(combined, "html");
  }
}

function handleCodeStudioAttach(e) {
  var files = Array.from((e && e.target && e.target.files) || []);
  if (e && e.target) e.target.value = "";
  files.slice(0, 5).forEach(function(file) {
    if (file.size > 2 * 1024 * 1024) {
      showToast("File " + file.name + " melebihi 2 MB.");
      return;
    }
    var reader = new FileReader();
    if (/^image\//.test(file.type)) {
      reader.onload = function() {
        codeStudioState.attachments.push({ name: file.name, kind: "image", dataUrl: String(reader.result || "") });
        renderCodeStudioAttachments();
      };
      reader.readAsDataURL(file);
    } else {
      reader.onload = function() {
        codeStudioState.attachments.push({ name: file.name, kind: "code", content: String(reader.result || "").slice(0, 28000) });
        renderCodeStudioAttachments();
      };
      reader.readAsText(file);
    }
  });
}

function removeCodeStudioAttachment(idx) {
  codeStudioState.attachments.splice(idx, 1);
  renderCodeStudioAttachments();
}

function renderCodeStudioAttachments() {
  var strip = document.getElementById("csAttachStrip");
  if (!strip) return;
  if (!codeStudioState.attachments.length) {
    strip.style.display = "none";
    strip.innerHTML = "";
    return;
  }
  strip.style.display = "flex";
  var html = "";
  for (var i = 0; i < codeStudioState.attachments.length; i++) {
    var a = codeStudioState.attachments[i];
    html += '<span class="attach-chip">'
      + (a.kind === "image" ? ICONS.image : ICONS.code)
      + '<span>' + escapeHtml(a.name) + '</span>'
      + '<button type="button" onclick="removeCodeStudioAttachment(' + i + ')" aria-label="Hapus lampiran">' + ICONS.close + '</button>'
      + '</span>';
  }
  strip.innerHTML = html;
}

function applyCodeStudioStarter(mode, text) {
  setCodeStudioMode(mode);
  var inp = document.getElementById("csPromptInput");
  if (inp) {
    inp.value = text;
    inp.focus();
    inp.style.height = "auto";
    inp.style.height = Math.min(180, inp.scrollHeight) + "px";
  }
}

function buildCodeStudioSystemPrompt(project, mode) {
  var modeInstructions = {
    planning:
      "MODE: ARCHITECTURE & ENGINEERING PLANNING.\n"
      + "- Analisis kebutuhan proyek secara menyeluruh, identifikasi edge-case, risiko keamanan, dan dependensi.\n"
      + "- Susun struktur folder/file yang jelas, skema data/API, alur state, dan rencana implementasi bertahap yang siap dieksekusi tanpa ambiguitas.\n"
      + "- Berikan keputusan teknis terbaik dan ringkas alasan arsitekturnya.",
    execute:
      "MODE: PRODUCTION CODE EXECUTION.\n"
      + "- Tulis kode LENGKAP, siap jalan, bersih, modular, responsif, dan minim bug.\n"
      + "- DILARANG menulis placeholder seperti '// TODO', '// sisa kode sama', atau '...'. Setiap file harus utuh.\n"
      + "- Sertakan validasi input, error handling, edge-case protection, dan keamanan (anti-XSS/injection) secara otomatis.\n"
      + "- Cantumkan nama file di header blok kode bila relevan (misal ```html index.html atau ```kotlin MainActivity.kt).",
    debug:
      "MODE: DEEP DEBUGGING & ROOT-CAUSE FIX.\n"
      + "- Lakukan analisis akar masalah (root cause) secara presisi sebelum memberi perbaikan.\n"
      + "- Jelaskan singkat penyebab bug, lalu berikan perbaikan kode lengkap yang sudah diverifikasi terhadap edge-case & regresi.\n"
      + "- Sertakan langkah verifikasi cepat untuk memastikan bug benar-benar tuntas."
  };

  var rules = codeStudioState.config.customRules ? ("\nAturan Coding Tambahan Pengguna:\n" + codeStudioState.config.customRules) : "";
  var projCtx = project
    ? ("\nKonteks Proyek Aktif:\n- Nama Proyek: " + project.name + "\n- Stack / Target: " + project.stack + (project.notes ? ("\n- Catatan Arsitektur: " + project.notes) : ""))
    : "";

  return (
    "Kamu adalah tim Principal Software Engineer elit di SolarMind Code Studio (spesialis Web App, Android Kotlin/Compose, Flutter, dan Backend).\n"
    + "Standar Kualitas Wajib (tanpa perlu diminta user): kode harus terverifikasi secara logis, optimal, aman, bebas syntax error, minim bug, dan langsung bisa dijalankan.\n"
    + (modeInstructions[mode] || modeInstructions.execute)
    + projCtx
    + rules
  );
}

function getCodeStudioWorkerRoles(mode, count) {
  var sets = {
    planning: [
      "Principal Software Architect — rancang struktur proyek, pola desain, dan batas modul terbaik.",
      "Data & API Systems Engineer — rancang skema data, kontrak API, state flow, dan skalabilitas.",
      "Security & Edge-Case Reviewer — identifikasi potensi bug, bottleneck, dan celah keamanan sejak tahap rencana.",
      "UX & Developer Experience Specialist — pastikan alur UI/UX responsif, aksesibel, dan mudah dirawat."
    ],
    execute: [
      "Lead Implementation Engineer — tulis implementasi kode utama yang lengkap, bersih, dan langsung jalan.",
      "Architecture & Performance Engineer — optimalkan struktur kode, performa, dan kelengkapan setiap file.",
      "QA & Security Auditor — verifikasi edge-case, null-safety, error handling, dan keamanan kode.",
      "UI/UX & Platform Polish Engineer — pastikan tata letak, responsivitas, dan konvensi platform sempurna."
    ],
    debug: [
      "Root-Cause Debugger — lacak penyebab pasti bug langkah demi langkah dari stack trace/kode.",
      "Edge-Case & Security Auditor — periksa efek samping, race condition, dan potensi regresi.",
      "Patch Verification Engineer — susun perbaikan kode bersih yang terverifikasi dan siap tempel.",
      "Testing & Prevention Specialist — berikan skenario uji untuk memastikan bug tidak terulang."
    ]
  };
  var list = sets[mode] || sets.execute;
  return list.slice(0, Math.max(2, Math.min(4, count || 3)));
}

function setCodeStudioBusy(busy) {
  codeStudioState.isBusy = Boolean(busy);
  var sendBtn = document.getElementById("csSendBtn");
  var stopBtn = document.getElementById("csStopBtn");
  var inp = document.getElementById("csPromptInput");
  if (sendBtn) sendBtn.style.display = busy ? "none" : "inline-flex";
  if (stopBtn) stopBtn.style.display = busy ? "inline-flex" : "none";
  if (inp) inp.disabled = busy;
}

function stopCodeStudioGeneration() {
  if (codeStudioState.abortCtrl) {
    try { codeStudioState.abortCtrl.abort(); } catch (_) {}
  }
}

async function sendCodeStudioPrompt() {
  if (codeStudioState.isBusy) return;
  var proj = getActiveCodeProject();
  if (!proj) return;
  var inp = document.getElementById("csPromptInput");
  var prompt = (inp ? inp.value : "").trim();
  if (!prompt && !codeStudioState.attachments.length) return;
  if (!prompt) prompt = "Analisis dan bantu kerjakan file/screenshot kode terlampir ini.";

  var atts = codeStudioState.attachments.slice();
  codeStudioState.attachments = [];
  renderCodeStudioAttachments();
  if (inp) {
    inp.value = "";
    inp.style.height = "auto";
  }

  var images = [];
  var codeBlocks = [];
  for (var a = 0; a < atts.length; a++) {
    if (atts[a].kind === "image" && atts[a].dataUrl) images.push(atts[a].dataUrl);
    else if (atts[a].content) codeBlocks.push("=== File Lampiran: " + atts[a].name + " ===\n```\n" + atts[a].content + "\n```");
  }

  var turn = {
    prompt: prompt,
    mode: codeStudioState.mode,
    reasoning: codeStudioState.reasoning,
    attachments: atts.map(function(x) { return { name: x.name, kind: x.kind }; }),
    stage: "workers",
    workers: [],
    finalReply: "",
    synthModelUsed: "",
    verifiedPass: false,
    totalMs: 0,
    error: ""
  };
  proj.turns.push(turn);
  proj.updatedAt = Date.now();
  var turnIdx = proj.turns.length - 1;
  saveCodeStudioData();
  renderCodeStudioThread(true);

  codeStudioState.abortCtrl = new AbortController();
  var signal = codeStudioState.abortCtrl.signal;
  setCodeStudioBusy(true);
  var startedAt = Date.now();

  try {
    var kPay = customKeysPayload();
    var sysPrompt = buildCodeStudioSystemPrompt(proj, turn.mode);
    var clientTimeCtx = typeof buildClientTimeContext === "function" ? buildClientTimeContext() : "";

    // Build focused coding conversation history for this project ONLY
    var historyMsgs = [];
    var recentStart = Math.max(0, turnIdx - 6);
    for (var h = recentStart; h < turnIdx; h++) {
      var prev = proj.turns[h];
      if (!prev) continue;
      historyMsgs.push({ role: "user", content: "[" + String(prev.mode || "execute").toUpperCase() + "] " + prev.prompt });
      if (prev.finalReply) historyMsgs.push({ role: "assistant", content: prev.finalReply.slice(0, 14000) });
    }
    var curText = prompt + (codeBlocks.length ? ("\n\n" + codeBlocks.join("\n\n")) : "");
    var userMsg = { role: "user", content: curText };
    if (images.length > 0) userMsg.images = images;
    historyMsgs.push(userMsg);

    // 1. Plan strongest coding models automatically (independent of global chat worker settings!)
    var roles = getCodeStudioWorkerRoles(turn.mode, codeStudioState.config.workerCount);
    var seedSlots = roles.map(function(r) { return { provider: "auto", id: "auto", role: r }; });
    var planned = seedSlots;
    try {
      var planRes = await fetch("/api/plan-workers", {
        method: "POST",
        headers: apiHeaders(),
        signal: signal,
        body: JSON.stringify(Object.assign({
          workers: seedSlots,
          hasImages: images.length > 0,
          inputCapability: images.length > 0 ? "vision" : "code",
          autoInputOverride: true
        }, kPay))
      });
      if (planRes.ok) {
        var planData = await planRes.json();
        if (Array.isArray(planData.workers) && planData.workers.length) {
          planned = planData.workers;
        }
      }
    } catch (_) {}

    turn.workers = planned.map(function(w, idx) {
      return {
        provider: w.provider || "auto",
        requestedModel: w.id || "auto",
        usedModel: w.id || "auto",
        role: roles[idx] || w.role || "Coding Specialist",
        status: "loading",
        text: "",
        error: ""
      };
    });
    renderCodeStudioThread(true);

    // 2. Run coding models in parallel
    await Promise.all(turn.workers.map(async function(wk, slotIdx) {
      var excludes = [];
      for (var ex = 0; ex < turn.workers.length; ex++) {
        if (ex === slotIdx) continue;
        var sib = turn.workers[ex];
        if (sib.requestedModel && sib.requestedModel !== "auto") {
          excludes.push(sib.requestedModel);
          if (sib.provider && sib.provider !== "auto") excludes.push(sib.provider + "::" + sib.requestedModel);
        }
      }
      try {
        var resp = await fetch("/api/worker", {
          method: "POST",
          headers: apiHeaders(),
          signal: signal,
          body: JSON.stringify(Object.assign({
            provider: wk.provider,
            model: wk.requestedModel || "auto",
            rolePrompt: wk.role,
            inputCapability: images.length > 0 ? "vision" : "code",
            slotIndex: slotIdx,
            excludeModels: excludes,
            stream: false,
            systemPrompt: sysPrompt,
            clientTimeContext: clientTimeCtx,
            lang: state.lang,
            temperature: codeStudioState.config.temperature,
            reasoningEffort: turn.reasoning,
            messages: historyMsgs
          }, kPay))
        });
        if (!resp.ok) {
          var ed = await resp.json().catch(function() { return {}; });
          wk.status = "error";
          wk.error = ed.message || ("HTTP " + resp.status);
        } else {
          var d = await resp.json();
          wk.status = "done";
          wk.text = d.text || "";
          wk.usedModel = d.usedModel || wk.requestedModel;
          wk.provider = d.provider || wk.provider;
        }
      } catch (err) {
        wk.status = "error";
        wk.error = err.name === "AbortError" ? "Dihentikan" : (err.message || "Error");
      }
      renderCodeStudioThread(false);
    }));

    var validDrafts = turn.workers.filter(function(w) { return w.status === "done" && w.text; });
    if (validDrafts.length === 0) {
      turn.error = "Semua model coding gagal merespons. Periksa API Key aktif di Pengaturan -> API Key.";
      turn.stage = "done";
    } else {
      // 3. Automatic Cross-Verification Pass (Peer Review) for Execute & Debug when >= 2 drafts exist
      var critiques = [];
      if (codeStudioState.config.autoVerifyPass && validDrafts.length >= 2 && !signal.aborted) {
        turn.stage = "verifying";
        renderCodeStudioThread(false);
        try {
          var prResp = await fetch("/api/peer-review", {
            method: "POST",
            headers: apiHeaders(),
            signal: signal,
            body: JSON.stringify(Object.assign({
              prompt: prompt,
              drafts: validDrafts.map(function(w) { return { model: w.usedModel, role: w.role, text: w.text }; }),
              reviewerProvider: "auto",
              reviewerModel: "auto",
              lang: state.lang,
              clientTimeContext: clientTimeCtx,
              reasoningEffort: turn.reasoning
            }, kPay))
          });
          if (prResp.ok) {
            var prData = await prResp.json();
            if (prData && prData.critique) {
              critiques.push({ model: prData.usedModel || "Reviewer", text: prData.critique });
              turn.verifiedPass = true;
            }
          }
        } catch (_) {}
      }

      // 4. Final Verified Code Synthesis (SSE Live Stream)
      turn.stage = "synthesizing";
      renderCodeStudioThread(true);
      var synResp = await fetch("/api/synthesize", {
        method: "POST",
        headers: apiHeaders(),
        signal: signal,
        body: JSON.stringify(Object.assign({
          mode: turn.verifiedPass ? "debate" : "council",
          inputCapability: images.length > 0 ? "vision" : "code",
          messages: historyMsgs,
          systemPrompt: sysPrompt,
          clientTimeContext: clientTimeCtx,
          lang: state.lang,
          temperature: codeStudioState.config.temperature,
          reasoningEffort: turn.reasoning,
          seamlessAutoContinue: true,
          synthesizerProvider: "auto",
          synthesizerModel: "auto",
          drafts: validDrafts.map(function(w) { return { model: w.usedModel, role: w.role, text: w.text }; }),
          critiques: critiques
        }, kPay))
      });

      if (synResp.ok && synResp.body) {
        var reader = synResp.body.getReader();
        var decoder = new TextDecoder();
        var buf = "";
        var eventType = "message";
        var lastTick = 0;
        while (true) {
          var chunk = await reader.read();
          if (chunk.done) break;
          buf += decoder.decode(chunk.value, { stream: true });
          var lines = buf.split("\n");
          buf = lines.pop() || "";
          for (var li = 0; li < lines.length; li++) {
            var line = lines[li].trim();
            if (!line) { eventType = "message"; continue; }
            if (line.indexOf("event:") === 0) { eventType = line.slice(6).trim(); continue; }
            if (line.indexOf("data:") === 0) {
              try {
                var parsed = JSON.parse(line.slice(5).trim());
                if (eventType === "meta" && parsed.usedModel) {
                  turn.synthModelUsed = (parsed.provider ? parsed.provider.toUpperCase() + " / " : "") + parsed.usedModel;
                } else if (parsed.delta) {
                  turn.finalReply += parsed.delta;
                  var now = Date.now();
                  if (now - lastTick > 75) {
                    lastTick = now;
                    var bEl = document.getElementById("cs-turn-body-" + turnIdx);
                    if (bEl && typeof renderMarkdown === "function") {
                      bEl.innerHTML = renderMarkdown(turn.finalReply, turnIdx);
                      var sc = document.getElementById("csScroll");
                      if (sc) sc.scrollTop = sc.scrollHeight;
                    }
                  }
                }
              } catch (_) {}
            }
          }
        }
      }
      if (!turn.finalReply) {
        turn.finalReply = validDrafts[0].text;
        turn.synthModelUsed = validDrafts[0].usedModel + " (Fallback)";
      }

      // Extract generated code files into project file bar
      var extracted = extractCodeFilesFromMarkdown(turn.finalReply);
      if (extracted.length > 0) {
        proj.files = extracted;
      }
      turn.stage = "done";
    }
  } catch (err) {
    if (err.name === "AbortError") {
      turn.finalReply = (turn.finalReply ? turn.finalReply + "\n\n" : "") + "_Generasi dihentikan._";
    } else {
      turn.error = err.message || "Terjadi kesalahan saat memproses kode.";
    }
    turn.stage = "done";
  }

  turn.totalMs = Date.now() - startedAt;
  proj.updatedAt = Date.now();
  setCodeStudioBusy(false);
  saveCodeStudioData();
  renderCodeStudioView(true);
  if (typeof fetchUsageData === "function") fetchUsageData();
}

function renderCodeStudioControls() {
  var modes = ["planning", "execute", "debug"];
  for (var i = 0; i < modes.length; i++) {
    var mb = document.getElementById("csMode_" + modes[i]);
    if (mb) mb.classList.toggle("active", codeStudioState.mode === modes[i]);
  }
  var lvls = ["low", "medium", "high", "ultra"];
  for (var j = 0; j < lvls.length; j++) {
    var rb = document.getElementById("csReason_" + lvls[j]);
    if (rb) rb.classList.toggle("active", codeStudioState.reasoning === lvls[j]);
  }
  var inp = document.getElementById("csPromptInput");
  if (inp) {
    var ph = {
      planning: "Jelaskan aplikasi/fitur yang ingin dirancang arsitekturnya...",
      execute: "Jelaskan kode/aplikasi yang ingin dibangun secara lengkap...",
      debug: "Tempel kode error, stack trace, atau jelaskan bug yang ingin diaudit..."
    };
    inp.placeholder = ph[codeStudioState.mode] || ph.execute;
  }
}

function renderCodeStudioThread(scrollBottom) {
  var thread = document.getElementById("csThread");
  if (!thread) return;
  var proj = getActiveCodeProject();
  if (!proj) return;

  if (!proj.turns || proj.turns.length === 0) {
    thread.innerHTML =
      '<div class="cs-empty-hero">'
      + '<div class="cs-empty-badge">' + ICONS.code + '<span>Multi-AI Verified Coding Engine</span></div>'
      + '<h2>' + escapeHtml(proj.name) + '</h2>'
      + '<p>Stack: <strong>' + escapeHtml(proj.stack) + '</strong> &bull; Mode khusus <strong>Planning, Eksekusi &amp; Debugging</strong> dengan verifikasi silang otomatis untuk kode optimal &amp; minim bug.</p>'
      + '<div class="starter-grid">'
      +   '<button type="button" class="starter-card" onclick="applyCodeStudioStarter(\'planning\', \'Rancang arsitektur lengkap, struktur file, dan skema data untuk aplikasi ini sebelum mulai coding.\')"><span class="starter-t">1. Planning Arsitektur</span><span class="starter-d">Susun struktur file, alur data &amp; mitigasi edge-case sebelum implementasi.</span></button>'
      +   '<button type="button" class="starter-card" onclick="applyCodeStudioStarter(\'execute\', \'Bangun aplikasi web modern lengkap (HTML, CSS, JS) yang responsif, siap pakai, dan bebas bug untuk proyek ini.\')"><span class="starter-t">2. Eksekusi Web App</span><span class="starter-d">Hasilkan kode lengkap siap jalan + pratinjau langsung tanpa placeholder.</span></button>'
      +   '<button type="button" class="starter-card" onclick="applyCodeStudioStarter(\'execute\', \'Buatkan arsitektur dan implementasi lengkap layar utama aplikasi Android (Kotlin Jetpack Compose / Flutter) dengan state management bersih.\')"><span class="starter-t">3. Bangun Aplikasi Android</span><span class="starter-d">Kode mobile terstruktur, aman, dan mengikuti best-practice modern.</span></button>'
      +   '<button type="button" class="starter-card" onclick="applyCodeStudioStarter(\'debug\', \'Audit kode berikut, temukan akar masalah bug/bottleneck, dan berikan perbaikan lengkap yang terverifikasi:\')"><span class="starter-t">4. Debugging &amp; Audit</span><span class="starter-d">Lacak root-cause bug secara mendalam dengan verifikasi lintas model AI.</span></button>'
      + '</div>'
      + '</div>';
    return;
  }

  var modeLabels = { planning: "Planning", execute: "Eksekusi", debug: "Debugging" };
  var html = "";
  for (var i = 0; i < proj.turns.length; i++) {
    var tn = proj.turns[i];
    var mLbl = modeLabels[tn.mode] || "Eksekusi";
    var statusTxt = tn.stage === "workers"
      ? ("Tim " + tn.workers.length + " Model Coding sedang menganalisis (" + mLbl + ")...")
      : (tn.stage === "verifying"
        ? "Verifikasi silang anti-bug antar model coding..."
        : (tn.stage === "synthesizing"
          ? "Menyusun kode final terverifikasi..."
          : (mLbl + (tn.synthModelUsed ? (" • " + tn.synthModelUsed) : "") + (tn.verifiedPass ? " • Verified" : "") + (tn.totalMs ? (" • " + (tn.totalMs / 1000).toFixed(1) + "d") : ""))));

    var workerChips = "";
    if (Array.isArray(tn.workers) && tn.workers.length > 0) {
      workerChips = '<div class="worker-chips">';
      for (var wi = 0; wi < tn.workers.length; wi++) {
        var wk = tn.workers[wi];
        var cls = wk.status === "done" ? "done" : (wk.status === "error" ? "fail" : "");
        workerChips += '<span class="worker-chip ' + cls + '">' + escapeHtml((wk.usedModel || wk.requestedModel || "Auto").split("/").pop()) + '</span>';
      }
      workerChips += '</div>';
    }

    var bodyHtml = tn.error
      ? ('<div class="cs-err-box">' + escapeHtml(tn.error) + '</div>')
      : (tn.finalReply ? (typeof renderMarkdown === "function" ? renderMarkdown(tn.finalReply, i) : escapeHtml(tn.finalReply)) : '<div class="card-sub">Menyiapkan hasil terverifikasi...</div>');

    html +=
      '<div class="turn-group">'
      + '<div class="msg-user-row">'
      +   '<div class="msg-user-bubble"><span class="cs-turn-mode-tag">' + escapeHtml(mLbl) + '</span> ' + escapeHtml(tn.prompt) + '</div>'
      + '</div>'
      + '<div class="msg-ai-row">'
      +   '<div class="ai-content-col">'
      +     '<div class="process-box">'
      +       '<div class="process-toggle"><span class="process-left">' + (tn.stage !== "done" ? '<span class="spinner"></span>' : ICONS.code) + '<span>' + escapeHtml(statusTxt) + '</span></span></div>'
      +       workerChips
      +     '</div>'
      +     '<div id="cs-turn-body-' + i + '" class="ai-final-body">' + bodyHtml + '</div>'
      +   '</div>'
      + '</div>'
      + '</div>';
  }
  thread.innerHTML = html;

  if (scrollBottom) {
    var sc = document.getElementById("csScroll");
    if (sc) {
      requestAnimationFrame(function() { sc.scrollTop = sc.scrollHeight; });
    }
  }
}

function renderCodeStudioView(scrollBottom) {
  loadCodeStudioData();
  var proj = getActiveCodeProject();
  var bar = document.getElementById("csProjectsBar");
  if (bar) {
    var pHtml = "";
    for (var i = 0; i < codeStudioState.projects.length; i++) {
      var p = codeStudioState.projects[i];
      var act = proj && p.id === proj.id;
      pHtml += '<button type="button" class="cs-proj-pill' + (act ? " active" : "") + '" onclick="selectCodeProject(\'' + escapeHtml(p.id) + '\')">'
        + ICONS.folder + '<span>' + escapeHtml(p.name) + '</span>'
        + '</button>';
    }
    pHtml += '<button type="button" class="cs-proj-pill cs-proj-add" onclick="openNewCodeProjectModal(false)">' + ICONS.plus + '<span>Proyek Baru</span></button>';
    bar.innerHTML = pHtml;
  }

  var metaEl = document.getElementById("csActiveProjectMeta");
  if (metaEl && proj) {
    metaEl.innerHTML =
      '<span class="cs-stack-badge">' + escapeHtml(proj.stack) + '</span>'
      + '<button type="button" class="btn btn-ghost btn-icon-sm" onclick="openNewCodeProjectModal(true)" title="Edit proyek" aria-label="Edit proyek">' + ICONS.edit + '</button>'
      + '<button type="button" class="btn btn-ghost btn-icon-sm" onclick="deleteCodeProjectById(\'' + escapeHtml(proj.id) + '\')" title="Hapus proyek" aria-label="Hapus proyek">' + ICONS.trash + '</button>';
  }

  var filesBar = document.getElementById("csFilesBar");
  if (filesBar && proj) {
    if (Array.isArray(proj.files) && proj.files.length > 0) {
      var hasWeb = proj.files.some(function(f) { return f.lang === "html" || f.lang === "css" || f.lang === "js" || f.lang === "javascript"; });
      var fHtml = '<span class="cs-files-label">' + ICONS.code + '<span>File Hasil (' + proj.files.length + '):</span></span>';
      for (var fi = 0; fi < proj.files.length; fi++) {
        var f = proj.files[fi];
        fHtml += '<span class="cs-file-chip">'
          + '<strong>' + escapeHtml(f.name) + '</strong>'
          + '<button type="button" onclick="copyCodeStudioFile(' + fi + ')" title="Salin">' + ICONS.copy + '</button>'
          + '<button type="button" onclick="downloadCodeStudioFile(' + fi + ')" title="Unduh">' + ICONS.download + '</button>'
          + '</span>';
      }
      if (hasWeb) {
        fHtml += '<button type="button" class="btn btn-primary cs-preview-btn" onclick="previewCodeStudioWeb()">' + ICONS.play + '<span>Live Preview</span></button>';
      }
      filesBar.style.display = "flex";
      filesBar.innerHTML = fHtml;
    } else {
      filesBar.style.display = "none";
      filesBar.innerHTML = "";
    }
  }

  var attachIcon = document.getElementById("csAttachBtn");
  if (attachIcon && !attachIcon.innerHTML) attachIcon.innerHTML = ICONS.paperclip;
  var sendBtn = document.getElementById("csSendBtn");
  if (sendBtn && !sendBtn.innerHTML) sendBtn.innerHTML = ICONS.send;
  var stopBtn = document.getElementById("csStopBtn");
  if (stopBtn && !stopBtn.innerHTML) stopBtn.innerHTML = ICONS.stop;

  renderCodeStudioControls();
  renderCodeStudioAttachments();
  renderCodeStudioThread(scrollBottom);
}

function renderCodeStudioSettingsUI() {
  loadCodeStudioData();
  var wc = document.getElementById("csCfgWorkerCount");
  if (wc) wc.value = String(codeStudioState.config.workerCount || 3);
  var dr = document.getElementById("csCfgReasoning");
  if (dr) dr.value = codeStudioState.config.defaultReasoning || "high";
  var tp = document.getElementById("csCfgTemp");
  if (tp) tp.value = String(codeStudioState.config.temperature || 0.15);
  var av = document.getElementById("csCfgAutoVerify");
  if (av) av.checked = codeStudioState.config.autoVerifyPass !== false;
  var cr = document.getElementById("csCfgCustomRules");
  if (cr) cr.value = codeStudioState.config.customRules || "";

  var listEl = document.getElementById("csSettingsProjectsList");
  if (listEl) {
    var html = "";
    for (var i = 0; i < codeStudioState.projects.length; i++) {
      var p = codeStudioState.projects[i];
      html += '<span class="manage-chip">'
        + '<span style="cursor:pointer" onclick="selectCodeProject(\'' + escapeHtml(p.id) + '\');navigateTo(\'code\')">' + escapeHtml(p.name + " • " + p.stack) + '</span>'
        + '<button type="button" onclick="deleteCodeProjectById(\'' + escapeHtml(p.id) + '\')" aria-label="Hapus">' + ICONS.close + '</button>'
        + '</span>';
    }
    listEl.innerHTML = html || '<span class="card-sub">Belum ada proyek.</span>';
  }
}

function saveCodeStudioConfigFromSettings() {
  var wc = document.getElementById("csCfgWorkerCount");
  var dr = document.getElementById("csCfgReasoning");
  var tp = document.getElementById("csCfgTemp");
  var av = document.getElementById("csCfgAutoVerify");
  var cr = document.getElementById("csCfgCustomRules");
  if (wc) codeStudioState.config.workerCount = Math.max(2, Math.min(4, Number(wc.value) || 3));
  if (dr) codeStudioState.config.defaultReasoning = dr.value || "high";
  if (tp) codeStudioState.config.temperature = Math.max(0.05, Math.min(0.4, Number(tp.value) || 0.15));
  if (av) codeStudioState.config.autoVerifyPass = Boolean(av.checked);
  if (cr) codeStudioState.config.customRules = String(cr.value || "").trim().slice(0, 1200);
  codeStudioState.reasoning = codeStudioState.config.defaultReasoning;
  saveCodeStudioData();
  showToast("Pengaturan Code Studio disimpan!");
}
