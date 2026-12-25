<div align="center">

# SolarMind Council

**Workspace Multi-AI Terpadu di Cloudflare Workers & D1 — Satu Prompt, Diolah Bersama 3+ Model AI**

![Version](https://img.shields.io/badge/version-7.8.2-10b981?style=for-the-badge)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers%20%2B%20D1-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)
![PWA Ready](https://img.shields.io/badge/PWA-Ready-0d9488?style=for-the-badge)
![Zero Dependencies](https://img.shields.io/badge/Frontend-Vanilla%20JS-3b82f6?style=for-the-badge)

*Analisis paralel lintas provider gratis (Groq, Google AI Studio, OpenRouter, NVIDIA NIM), Auto-Continue mulus di latar belakang, autentikasi multi-user Email & Kata Sandi, UI 9 Bahasa (+ RTL), Live Web Preview, Cache Chat Lokal + TTS Offline, dan sinkronisasi penuh via Cloudflare D1.*

</div>

---

## Daftar Isi

- [Tentang Proyek](#tentang-proyek)
- [Fitur Unggulan](#fitur-unggulan)
- [Arsitektur & Tech Stack](#arsitektur--tech-stack)
- [Struktur Proyek](#struktur-proyek)
- [Prasyarat](#prasyarat)
- [Panduan Instalasi & Deploy](#panduan-instalasi--deploy)
- [Migrasi Data Lama & Autentikasi Multi-User](#migrasi-data-lama--autentikasi-multi-user)
- [Konfigurasi Multi-Akun API Key & Sinkronisasi Cloudflare Secrets](#konfigurasi-multi-akun-api-key--sinkronisasi-cloudflare-secrets)
- [Mode Eksekusi AI & Tingkat Penalaran](#mode-eksekusi-ai--tingkat-penalaran)
- [Pintasan Keyboard & Perintah Cepat](#pintasan-keyboard--perintah-cepat)
- [Ringkasan Endpoint API](#ringkasan-endpoint-api)
- [Keamanan & Privasi](#keamanan--privasi)
- [Riwayat Pembaruan (Changelog)](#riwayat-pembaruan-changelog)
- [Lisensi](#lisensi)

---

## Tentang Proyek

**SolarMind Council** adalah aplikasi *workspace* AI modern berbasis web (PWA) yang berjalan 100% di atas **Cloudflare Workers + Static Assets + Cloudflare D1**. Alih-alih bergantung pada satu model AI saja, SolarMind mengirimkan prompt ke beberapa model AI secara paralel (atau merutekannya otomatis sesuai kompleksitas dan jenis input), memverifikasi hasilnya, lalu menyatukannya menjadi satu jawaban final yang utuh dan tajam.

Versi **7.0** dirancang siap publikasi untuk **banyak pengguna sekaligus (*multi-user*)** dengan login satu kali (Email & Kata Sandi + Kode Pemulihan), **Setup Wizard 3-langkah** yang adaptif terhadap tema sistem, antarmuka **9 bahasa**, penyimpanan cache lokal ringan (*IndexedDB*) + **TTS 100% lokal offline**, serta **Auto-Continue mulus** bila model terkena limit di tengah streaming.

---

## Fitur Unggulan

### 1. Orkestrasi Multi-AI, Seamless Auto-Continue & Tingkat Penalaran
- **Seamless Mid-Stream Auto-Continue:** Bila model AI terkena limit `429`, *idle timeout*, atau terpotong di tengah jalan saat sedang mengalirkan jawaban, backend otomatis mengistirahatkan key/model tersebut, berpindah ke model cadangan di latar belakang, memotong teks tumpang-tindih, dan menyambung output secara mulus tanpa menghentikan layar pengguna.
- **Tingkat Penalaran (`Rendah` / `Menengah` / `Tinggi` / `Ultra`):** Dapat diatur langsung dari bagian paling bawah dropdown pemilih mode/model dan tersinkron dua arah dengan menu **Pengaturan**.
- **Live Model Discovery & Auto-Deteksi Input Presisi:** Memindai model aktif secara langsung dari endpoint `/models`, menyaring model non-chat, serta mendeteksi otomatis tipe input (**Gambar/Vision**, **Link & Dokumen**, **Web Search**, **Kode**, **Penalaran**).
- **Kesadaran Tanggal & Jam Real-Time Lokal:** Mengirimkan konteks tanggal, hari, jam, dan zona waktu browser lokal ke seluruh tahap AI (`worker`, `peer-review`, `synthesize`).
- **Live Worker Streaming & Perbandingan Draf:** Aliran teks *real-time* anti-kedip, perbandingan 2 draf berdampingan, dan tombol **Jadikan Jawaban Utama**.

### 2. Autentikasi Multi-User, Setup Wizard & Sinkronisasi Slot Cloudflare Secrets
- **Login Sekali Permanen (Email & Kata Sandi):** Menggantikan sistem PIN lama dengan autentikasi native (**Daftar**, **Masuk**, dan **Lupa Kata Sandi** via Kode Pemulihan `SM-XXXX-XXXX-XXXX`). Sesi terenkripsi diperbarui bergulir (180 hari) sehingga pengguna cukup masuk sekali saja.
- **Setup Wizard Multi-User Adaptif Tema Sistem:** Panduan interaktif 3 langkah (*Bahasa & Pengenalan* -> *Setup Cloudflare* -> *API Key Gratis*) saat pengguna baru pertama kali membuka aplikasi, otomatis mengikuti tema gelap/terang OS perangkat.
- **Sinkronisasi Slot Cloudflare Secrets vs Web UI:** Slot API key yang sudah dipasang di **Cloudflare Runtime Variables & Secrets** otomatis tampil **terkunci (`#1`, `#2`, dst.)** di menu **Pengaturan -> Koneksi** agar tidak tertimpa. Penambahan key dari web langsung mengisi slot berikutnya (`#3` ke atas), hingga total 10 key per platform.
- **Badge Logo Platform & Indikator Kuota Cincin Holo:** Ikon logo resmi kecil di samping nama **Groq, Google AI Studio, OpenRouter, NVIDIA NIM**, serta indikator kuota harian global berbentuk **diagram lingkaran holo (*donut progress ring*)** di desktop maupun mobile lengkap dengan estimasi jam reset zona waktu lokal.

### 3. UI/UX Desktop, Mobile & Multi-Bahasa (9 Bahasa + RTL)
- **Dukungan 9 Bahasa Antarmuka (Sistem Saja):** Mendukung **Bahasa Indonesia (`ID`), English (`EN`), Español (`ES`), العربية (`AR` dengan tata letak RTL otomatis), 中文 (`ZH`), 日本語 (`JA`), Français (`FR`), Deutsch (`DE`), dan 한국어 (`KO`)**. Bahasa sistem tidak memengaruhi bahasa jawaban AI — output AI selalu mengikuti bahasa input prompt pengguna.
- **Logo Emerald Pulse Permanen:** Identitas logo aplikasi dikunci pada gradasi *Emerald Pulse* (`#10b981` -> `#3b82f6`) sehingga tetap konsisten dan tidak berubah oleh warna tema.
- **Ergonomi Desktop & Mobile:**
  - **Sidebar Desktop *Resizable*:** Dapat digeser lebarnya hingga batas proporsional (`2/6` lebar layar) dengan jarak vertikal antar judul chat lebih rapat dan penyesuaian konten otomatis.
  - **Mobile Top-Left Mode Picker:** Khusus tampilan mobile, tombol pemilih mode berada di pojok kiri atas menggantikan tulisan *SolarMind* agar ruang *composer* lega.
  - **Expand/Collapse Kolom Input & Hapus Semua (`×`):** Tombol perbesar/perkecil kotak input ala Gemini App, serta tombol silang kecil (`×`) di samping estimasi token untuk mengosongkan input dengan pop-up konfirmasi.
  - **Buffering Spinner Tombol Aksi:** Ikon *loading* bulat aktif otomatis saat menekan *Tes Semua Model*, *Ganti Otomatis Model Merah*, *Auto-Pilih Model Aktif*, dan proses asinkron lainnya.

### 4. Split-Screen Live Web Preview, Web Search Favicon & Multimodal
- **Live Web Preview Responsif (Desktop & Mobile):** Jalankan HTML/CSS/JS/SVG langsung dengan Editor Multi-File (`index.html`, `style.css`, `script.js`), ekspor `.zip`, konsol + **Fix with AI**, *Navigation Guard*, serta perbaikan khusus mobile dengan tombol **← Kembali ke Chat** dan navbar adaptif anti-terpotong.
- **Web Search Grounding + Badge Logo Website:** Menampilkan *favicon* situs web pada setiap pil kutipan sumber yang mengarah langsung ke tautan asli (menggunakan **Gemini Native Google Search Grounding** dengan *fallback* **DuckDuckGo**), ditambah pembaca URL otomatis (`@https://...`).
- **Multimodal & Dokumen:** Mendukung unggah/paste gambar HD (`chat_images` di D1 + Lightbox HD), ekstraksi **PDF** (PDF.js), **DOCX** (Mammoth.js), dan file kode.

### 5. Performa: Cache Chat Ringan Lokal & TTS 100% Offline
- **Cache Chat Lokal Ringan (*IndexedDB LRU*):** Menyimpan indeks daftar chat dan hingga 25 percakapan terakhir (tanpa menumpuk blob gambar HD) di browser agar aplikasi terbuka instan tanpa mengunduh ulang seluruh riwayat setiap kali masuk, serta tetap bisa dibaca saat offline.
- **TTS Lokal Offline:** Fitur bacakan jawaban memprioritaskan *voice* lokal perangkat (`localService`) dengan deteksi bahasa teks otomatis dan *chunking* kalimat, sehingga chat yang sudah tersimpan tetap bisa dibacakan tanpa koneksi internet.

---

## Arsitektur & Tech Stack

| Lapisan | Teknologi |
| :--- | :--- |
| **Runtime & Backend** | Cloudflare Workers (ES Modules) |
| **Database & Cloud Sync** | Cloudflare D1 (SQLite *serverless*, migrasi skema otomatis) |
| **Autentikasi** | Native Email + Password (**PBKDF2-SHA256** + salt acak) + HttpOnly/Bearer Session (180 hari) |
| **Frontend** | Vanilla HTML5, CSS3 (Custom Properties + RTL), JavaScript (Zero Build Step) |
| **Local Cache & Offline** | IndexedDB LRU Cache + Service Worker (`sw.js` v7.0) + Local Web Speech TTS |
| **Progressive CDN Libs** | KaTeX 0.16, Mermaid 11, PDF.js 3.11, Mammoth.js 1.8 |
| **Provider AI Didukung** | Groq, Google AI Studio (Gemini), OpenRouter (`:free`), NVIDIA NIM |

---

## Struktur Proyek

```text
solarmind-council/
├── package.json          # Skrip dev & deploy Wrangler (v7.7.0)
├── wrangler.jsonc        # Konfigurasi Cloudflare Workers, Static Assets & D1 binding
├── README.md             # Dokumentasi proyek
├── src/
│   └── worker.js         # Backend API, Multi-User Auth, Seamless Auto-Continue SSE & CRUD D1
└── public/
    ├── index.html        # Struktur UI workspace, auth modal, setup wizard, preview & pengaturan
    ├── style.css         # Desain responsif desktop/mobile, RTL, tema sistem & holo usage ring
    ├── app.js            # Logika inti frontend, markdown/LaTeX/Mermaid, streaming & state
    ├── tts-worker.js     # Web Worker khusus sintesis Piper ONNX offline tanpa freeze UI
    ├── v71-modules.js    # Modul v7.1: 9 bahasa penuh, Admin Panel, Web Images, Media/ZIP & Output PDF/DOCX/PPTX/XLSX
    ├── manifest.json     # Konfigurasi PWA (Installable App)
    ├── icon.svg          # Ikon vektor aplikasi (Emerald Pulse)
    └── sw.js             # Service Worker (Network-first + shell cache v7.7)
```

---

## Prasyarat

1. Akun **Cloudflare** (paket gratis mencakup 100.000 *request*/hari dan D1 Database 5 GB).
2. **Node.js** (v18 atau lebih baru) dan **npm**.
3. Minimal satu API key gratis dari salah satu platform berikut:
   - [Groq Console](https://console.groq.com/keys) (`gsk_...`)
   - [Google AI Studio](https://aistudio.google.com/apikey) (`AIza...`)
   - [OpenRouter](https://openrouter.ai/settings/keys) (`sk-or-v1-...`)
   - [NVIDIA NIM](https://build.nvidia.com/) (`nvapi-...`)

---

## Panduan Instalasi & Deploy

### 1. Clone Repositori & Pasang Dependensi

```bash
git clone https://github.com/<username-anda>/solarmind-council.git
cd solarmind-council
npm install
```

### 2. Buat Database Cloudflare D1

```bash
npx wrangler login
npx wrangler d1 create solarmind-db
```

Salin `database_id` yang muncul, lalu sesuaikan pada file `wrangler.jsonc`:

```jsonc
{
  "name": "solarmind-council",
  "main": "src/worker.js",
  "compatibility_date": "2026-12-01",
  "assets": {
    "directory": "./public",
    "binding": "ASSETS"
  },
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "solarmind-db",
      "database_id": "ISI_DENGAN_DATABASE_ID_ANDA"
    }
  ]
}
```

> **Catatan:** Seluruh tabel D1 (`users`, `sessions`, `auth_attempts`, `chats`, `turns`, `app_settings`, `daily_usage`, `daily_model_usage`, `daily_key_usage`, `key_health`, `model_health`, `chat_images`, `user_memories`) akan dibuat dan dimigrasi secara otomatis oleh `worker.js` pada *request* pertama.

### 3. Pasang API Key sebagai Cloudflare Secrets (Opsional untuk Owner)

```bash
npx wrangler secret put GROQ_API_KEY
npx wrangler secret put GEMINI_API_KEY
npx wrangler secret put OPENROUTER_API_KEY
npx wrangler secret put NVIDIA_API_KEY
# Opsional (direkomendasikan untuk produksi multi-user): kunci enkripsi AES-GCM Vault API Key user
npx wrangler secret put VAULT_ENCRYPTION_KEY
```

### 4. Jalankan Lokal atau Deploy ke Produksi

```bash
# Pengembangan lokal
npm run dev

# Deploy ke Cloudflare Workers
npm run deploy
```

Setelah selesai *deploy*, lakukan *hard refresh* (`Ctrl + Shift + R`) sekali pada browser agar Service Worker langsung memuat versi `v7.0`.

---

## Migrasi Data Lama & Autentikasi Multi-User

Jika kamu melakukan *upgrade* dari versi **v6.x (sistem PIN)** ke **v7.0 (sistem Email & Kata Sandi)** di database D1 yang sama:

1. **Data Lama 100% Aman:** Migrasi skema otomatis menambahkan kolom `user_id` secara non-destruktif tanpa menghapus tabel atau baris lama.
2. **Auto-Claim Owner Otomatis:** Saat pertama kali membuka v7.0, daftarkan akun pertamamu (**Daftar**). Akun pertama yang terdaftar otomatis ditetapkan sebagai **Owner / Admin** dan langsung mewarisi seluruh riwayat percakapan, gambar HD, memori pribadi, dan pengaturan lamamu.
3. **Kode Pemulihan (*Recovery Code*):** Setelah mendaftar, simpan Kode Pemulihan (`SM-XXXX-XXXX-XXXX`) yang muncul satu kali. Kode ini digunakan bila sewaktu-waktu kamu perlu mereset kata sandi lewat tab **Lupa Sandi** (dan dapat dibuat ulang kapan saja di **Pengaturan -> Koneksi**).
4. **Isolasi Multi-User:** Pengguna ke-2 dan seterusnya mendapatkan ruang chat, memori, serta pengaturan yang terisolasi penuh dan menggunakan API key pribadi masing-masing (kecuali jika variable `ALLOW_SHARED_SERVER_KEYS=true` diaktifkan secara eksplisit).

---

## Konfigurasi Multi-Akun API Key & Sinkronisasi Cloudflare Secrets

Setiap platform mendukung hingga **10 API key** dari akun berbeda dengan urutan prioritas yang sinkron:

1. **Cloudflare Runtime Secrets (Slot `#1` s/d `#N` — Terkunci di UI):**
   - Tambahkan secret seperti `GEMINI_API_KEY`, `GEMINI_API_KEY_2`, hingga `GEMINI_API_KEY_10` (atau pisah koma dalam satu secret).
   - Pada **Pengaturan -> Koneksi**, slot milik Cloudflare tampil terkunci sebagai **Cloudflare Secret (Terkunci Runtime)** sehingga tidak pernah tertimpa dari browser.
2. **Penambahan via Web UI (Otomatis Mulai dari Slot `#(N+1)`):**
   - Jika Cloudflare sudah memiliki 2 API key (Slot `#1` dan `#2`), klik **+ Tambah Akun (#3)** di menu **Pengaturan -> Koneksi** untuk menambah key tambahan langsung ke slot `#3` tanpa menimpa key `#1` dan `#2`.

---

## Mode Eksekusi AI & Tingkat Penalaran

| Mode | Deskripsi |
| :--- | :--- |
| **Auto-Router** | Hemat kuota: pertanyaan ringan diarahkan ke 1 AI cepat, pertanyaan rumit/kode/lampiran otomatis ke Council 3 AI. |
| **Council** | 3 model AI menganalisis secara paralel, lalu digabungkan oleh 1 Synthesizer Final. |
| **Debat / Peer Review** | 3+ model AI menyusun draf, saling mengkritik draf satu sama lain, lalu disintesis menjadi jawaban final. |
| **Deep Council** | 4–6 model AI paralel dengan verifikasi silang mendalam untuk tugas kompleks. |
| **Cepat (Fast)** | 1 model instan dengan pemilih model manual (`Auto` atau model spesifik) + *Seamless Auto-Continue* bila terkena limit. |

**Tingkat Penalaran** (`Rendah` • `Menengah` • `Tinggi` • `Ultra`) tersedia langsung di bagian bawah menu pemilih mode/model dan otomatis tersinkron ke **Pengaturan -> Otak & Preset AI**.

---

## Pintasan Keyboard & Perintah Cepat

| Pintasan | Fungsi |
| :--- | :--- |
| `Ctrl + K` / `Cmd + K` | Buka **Command Palette** & pencarian *full-text* seluruh chat di D1 |
| `Enter` | Kirim prompt (atau terapkan template pertama saat menu `/` terbuka) |
| `Shift + Enter` | Tambah baris baru pada kolom prompt |
| `/` (di awal prompt) | Buka pustaka **Prompt Templates** (`/review`, `/web`, `/diagram`, `/ringkas`, `/bandingkan`) |
| `@https://...` | Paksa baca isi halaman web tertentu sebagai konteks prompt |
| `Ctrl + Enter` (di Editor Preview) | Jalankan kode dari Multi-File Live Code Editor |
| `Esc` | Tutup modal, menu, preview, atau hentikan generasi AI yang sedang berjalan |

---

## Ringkasan Endpoint API

- `GET /api/status` — Status konfigurasi provider, metadata slot Cloudflare Secrets (terkunci), D1, dan status sesi login.
- `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/forgot-password`, `POST /api/auth/logout` — Autentikasi multi-user & manajemen sesi permanen.
- `POST /api/auth/change-password`, `POST /api/auth/recovery-code`, `PUT /api/auth/profile` — Pengelolaan keamanan & profil akun aktif.
- `POST /api/discover-models` & `POST /api/plan-workers` & `POST /api/auto-select-team` — Pemindaian katalog model *live*, perencanaan slot, dan pemilihan tim otomatis.
- `POST /api/worker`, `POST /api/peer-review`, `POST /api/synthesize` — Eksekusi AI paralel & sintesis SSE dengan **Seamless Auto-Continue** dan kontrol tingkat penalaran.
- `POST /api/usage` & `GET /api/model-health` & `POST /api/model-health/reset` — Statistik kuota per platform/key/model & manajemen *cooldown*.
- `POST /api/web-search` & `POST /api/fetch-url` — Web Search Grounding dan pembaca halaman web aman SSRF.
- `GET/POST/PUT/PATCH/DELETE /api/chats*`, `/api/user-memory*`, `/api/settings`, `GET /api/images/:id` — CRUD cloud D1 yang terisolasi per pengguna.

---

## Keamanan & Privasi

- **Password PBKDF2-SHA256 + Anti Brute-Force:** Kata sandi di-hash menggunakan 100.000 iterasi PBKDF2-SHA256 dengan *salt* acak per akun, sesi memakai cookie `HttpOnly` + Bearer token ter-hash SHA-256, serta penguncian otomatis 5 menit setelah 6 kali percobaan login gagal (`auth_attempts`).
- **Isolasi Data Multi-User:** Seluruh query `chats`, `turns`, `chat_images`, `user_memories`, dan `app_settings` difilter berdasarkan `user_id` sesi aktif.
- **Proteksi SSRF pada URL Reader:** `/api/fetch-url` memblokir akses ke `localhost`, IP privat, IPv6 langsung, dan memvalidasi setiap *redirect* secara manual.
- **Sandbox Live Preview & Same-Origin CORS:** Iframe pratinjau berjalan dalam `sandbox` terisolasi dengan *navigation guard*, dan header CORS dibatasi ke *origin* aplikasi.

---

## Riwayat Pembaruan (Changelog)

- **v7.8.2 (Perbaikan Total Code Studio — Logika, Pipeline AI, Live Preview & UI Desktop/Mobile):**
  - **Fix Pipeline Sintesis & Peer-Review:** Menyelaraskan kontrak payload `/api/peer-review` (`provider`, `model`, `reviewerIdx`, `drafts[].usedModel`, baca `prData.text`) dan `/api/synthesize` (menambahkan `prompt` wajib, `drafts[].provider/usedModel`, `critiques[].reviewerModel`, dan `images`) sehingga sintesis multi-model & verifikasi silang berjalan penuh tanpa gagal HTTP 400 fallback.
  - **Fix Live Preview & Ekstraksi File:** Menambahkan `openDirectWebPreview()` & integrasi `openWebPreview()` dari Code Studio lengkap dengan penetralan `<link>`/`<script>` lokal agar bebas error 404, 3 tab editor (`index.html`/`style.css`/`script.js`), serta kembali otomatis ke Code Studio saat preview ditutup (plus *Fix Error with AI* langsung masuk mode Debugging Code Studio). Ekstraksi nama file kini membaca markdown mentah sebelum sanitasi fence.
  - **Fix Starter Cards, Streaming & Isolasi Multi-User:** Menghapus `JSON.stringify` di dalam `onclick="..."` (diganti `applyCodeStudioStarterByIdx`), memperbaiki urutan `<script defer>` agar i18n Code Studio terdaftar sebelum `init()`, menggunakan `isTransient = true` saat streaming + reset registry + render Mermaid, serta mengisolasi data proyek Code Studio per `user.id`.
  - **Polesan UI/UX Desktop & Mobile:** Menambahkan trace model & hasil Peer-Review yang bisa dibuka/tutup, aksi per giliran (Salin, Ulangi, Hapus + konfirmasi), tombol Bersihkan Riwayat Proyek, tombol Expand/Collapse composer, dukungan `Escape` untuk modal & stop generasi, styling `<select>` adaptif & paritas penuh 6 tema permukaan (*Solid, Liquid Glass, OLED, Nordic, Aurora, Studio*), perbaikan wrapping 9 tab Pengaturan Desktop (`≤ 1280px`), penghapusan bar Simpan ganda pada sub-halaman Code Studio di Mobile, serta komposer mobile yang ringkas di atas keyboard.
- **v7.7.2 (Konfirmasi Menyeluruh untuk Semua Aksi Hapus, Reset & Logout — Desktop & Mobile):**
  - **Dialog Konfirmasi Universal (`#confirmModal`):** Diperbarui dengan lencana ikon kontekstual (`tone-danger`, `tone-logout`, `tone-warning`), kotak pratinjau target yang akan dihapus/dikeluarkan (`#confirmDetailBox`), fokus aman otomatis ke tombol **Batal** agar tombol Enter tidak sengaja mengeksekusi penghapusan, serta tata letak ergonomis terpisah di `css/desktop.css` (dialog ringkas `424px` dengan tombol rata kanan) dan `css/mobile.css` (kartu mengambang ramah ibu jari `min-height: 44px` sejajar penuh & adaptif di layar 320px).
  - **Cakupan Penuh Tanpa `window.confirm`:** Seluruh aksi penghapusan, reset, dan keluar akun kini wajib konfirmasi — mencakup **Keluar Akun (Logout)**, **Admin Force Logout**, **Hapus API Key**, **Hapus Percakapan**, **Hapus Akun Pengguna**, **Hapus Fakta / Semua Memori Pribadi**, **Hapus Preset Kustom**, **Hapus Template Slash**, **Hapus Folder/Tag**, **Hapus Baris Worker AI**, **Hapus Lampiran Composer**, **Bersihkan Input Composer**, **Hapus Passkey Android**, **Hapus Paket Suara TTS Offline**, **Reset Default Pengaturan**, dan **Reset Semua Cooldown Model**.
- **v7.7.1 (Mobile Adaptive Anchored Dropdowns):** Mengganti seluruh *bottom sheet* mobile menjadi **popover adaptif yang muncul tepat di bawah induk dropdown yang diklik** (`positionMobileAnchoredPopover()` di `public/js/ui-mobile.js` + `public/css/mobile.css`) untuk semua dropdown di HP (Mode AI, Model Cepat, Pengaturan `.cselect`, Bahasa, Panel Usage, Opsi Topbar `⋮`, Alat Composer `+`, Slash Template `/`, Menu Giliran Chat, Menu Riwayat Chat, dan Modal Ban/Login), dengan flip otomatis ke atas induk hanya jika ruang di bawah layar tidak mencukupi serta *reposition* otomatis saat keyboard virtual muncul (UI Desktop tidak disentuh sama sekali).
- **v7.7.0 (Pemisahan Arsitektur File UI Desktop & Mobile — Opsi A):**
  - **Isolasi CSS Berbasis Target (`public/css/`):** Memecah `style.css` menjadi `css/base.css` (tema, warna, komponen bersama), `css/desktop.css` (`media="(min-width: 821px)"`), dan `css/mobile.css` (`media="(max-width: 820px)"`) dengan *visibility guards* eksplisit agar pembaruan UI Desktop tidak akan pernah merusak Mobile dan sebaliknya.
  - **Isolasi Logika UI JS (`public/js/`):** Memisahkan kontroler interaksi khusus Desktop ke `js/ui-desktop.js` (resizer sidebar & live preview, hover tooltip, posisi popover desktop) dan kontroler khusus Mobile/Android ke `js/ui-mobile.js` (body-portal bottom sheets termasuk perbaikan portal pada `toggleMobileToolsSheet` & pembersihan duplikasi di `toggleTopMoreMenu`, edge-swipe drawer, visualViewport keyboard sync, dan mesin Passkey biometrik Android).
  - **Service Worker v7.7.0:** Memperbarui daftar aset offline `SHELL_ASSETS` untuk seluruh file CSS dan JS terpisah sambil tetap melindungi cache paket suara TTS offline.
- **v7.6.1 (Perbaikan Total UI/UX Mobile):**
  - **Fix Sidebar Mobile di Liquid Glass:** Menghapus aturan `transform: translateZ(0)` & `contain: layout style` yang menimpa animasi `translateX` laci sidebar mobile di tema Liquid Glass; kini sidebar terbuka/tertutup mulus di semua 4 tema (*Solid, Liquid Glass, OLED, Nordic*) dan RTL.
  - **Fix Layar Ngeblur & Dropdown Terjebak (Body Portal Mobile):** Menambahkan `portalMobileSheet()` / `restorePortaledSheets()` yang memindahkan seluruh sheet/menu mobile (`#langDropdown`, `#modeDropdown`, `#fastModelDropdown`, `#mobileToolsMenu`, `#slashMenu`, `#usagePopover`, `#topMoreMenu`, `#historyItemMenu`, `#turn-menu-*`, serta seluruh `.cselect-menu` di Pengaturan & Modal) langsung ke `document.body` di atas `#sheetBackdrop` (serta menghapus blur penuh layar pada backdrop), sehingga tidak ada lagi layar ngeblur atau menu yang terkubur/terpotong.
  - **Fix Tombol Expand Kolom Prompt:** Menghapus transisi `min-height` pada textarea yang sebelumnya mengunci `scrollHeight` di `180px` saat dikecilkan, merapikan `setComposerExpanded()` & `autoGrow()`, serta otomatis mengembalikan ukuran kolom prompt ke normal saat dikecilkan, dibersihkan, atau setelah mengirim prompt.
  - **Polesan Layout Mobile Menyeluruh:** Menata ulang jarak ikon topbar (`≤ 820px` & `≤ 430px`, memindahkan pintasan Cari ke menu `⋮` pada layar sempit), dock ikon footer sidebar agar tidak meluber di layar 320px–360px, keterbacaan kartu Liquid Glass di HP, scrolling aman semua modal di atas keyboard virtual, serta bar kuota beranda.
- **v7.6.0 (Production Security & Architecture Hardening):**
  - **Anti-XSS & Validasi Ketat:** Penambahan escape tanda kutip tunggal (`&#39;`) pada `escapeHtml()`, pengetatan regex `isValidEmail()`, serta penghapusan interpolasi email/ID pada atribut `onclick` di panel Admin (diganti `adminUserActionByIdx`).
  - **Isolasi Multi-User Ketat:** Mencegah *cross-user cooldown poisoning* (error per-key `401`/`402`/`403`/`429` hanya dicatat per-key tanpa memblokir `model_health` global), proteksi anti-timpa `chat_images` lintas user, verifikasi kepemilikan `keyHash` saat reset cooldown, serta pemisahan cache katalog model per provider (`live_catalog_prov:<provider>`).
  - **Keamanan Auth, Passkey & SSRF:** Proteksi *brute-force lockout* pada `/api/auth/verify-password`, `/api/auth/change-password`, dan `/api/auth/recovery-code`; pemutusan otomatis sesi perangkat lain saat ganti kata sandi; deteksi anomali `signCount` pada Passkey Android; pemblokiran IP CGNAT/multicast/oktal/hex/integer pada `validatePublicUrl()`; serta penghapusan state CORS global (`activeCorsOrigin`) menjadi CORS per-request murni.
  - **Offline PWA & Kebersihan Kode:** Kontinuitas sesi offline (`sm76_last_session`) agar cache IndexedDB akun D1 tetap langsung tampil saat dibuka tanpa internet, perbaikan tombol **Reset Default → Batal** di Pengaturan (beserta reset `reasoningEffort`), dan penghapusan duplikasi fungsi TTS di `app.js`.
- **v7.5.4:** Penghentian otomatis TTS secara penuh saat pengguna berpindah room chat, membuka Percakapan Baru, keluar ke Pengaturan/Panduan, menghapus/mencabang chat, logout, atau menutup tab; perbaikan bug *stacking context* dropdown `.cselect-menu` yang terpotong di belakang kartu `.settings-card` berikutnya pada tema Liquid Glass; serta perbaikan isolasi akun non-admin tanpa API key agar `/api/model-health` tidak lagi menampilkan model milik Owner dan `/api/usage` + panel *Usage* menampilkan `0/0 (0%)` bersih (bukan kuota default `3550/3550` / `2.7M`).
- **v7.5.3:** Perbaikan tuntas freeze TTS saat meng-scroll ruang chat: pemutaran audio dipindahkan ke **Web Audio API (`AudioContext` hardware audio thread)** dengan *pre-decoding* `AudioBuffer` dan Pause/Resume milidetik presisi, menghentikan pemuatan model ONNX 63 MB saat online (*online-first* hemat CPU/RAM via `/api/tts` + cache IndexedDB; Piper Web Worker diserialisasi antrean FIFO khusus saat offline), mengganti `onscroll` sinkron & `aria-live` pada `#chatScroll` menjadi listener `{ passive: true }` ber-`requestAnimationFrame`, serta mengganti `background-attachment: fixed` Liquid Glass menjadi layer GPU `body::before` + `content-visibility: auto` pada `.turn-group`.
- **v7.5.2:** Penyelarasan visual penuh **Liquid Glass** (panel mengambang *frosted glass*, kartu jawaban kaca, latar *ambient mesh* cerah & kontras, tetap aktif meski OS mematikan efek transparansi), **OLED Obsidian** (hitam murni `#000000` di seluruh permukaan, garis hairline `#181c24`, tombol matte gelap), dan **Nordic Paper** agar persis seperti preview; pemindahan sintesis Piper ONNX + eSpeak WASM ke **Web Worker terpisah (`public/tts-worker.js`)** ditambah *lookahead prefetch* kalimat berikutnya, chunk pembuka cepat, dan pembaruan tombol TTS in-place tanpa `renderChat()` sehingga memutar TTS benar-benar **bebas delay & bebas freeze** (plus proteksi *Cache Storage* paket suara saat update SW).
- **v7.5.1:** Perbaikan error `Failed to fetch` saat mengunduh **Paket Suara TTS Offline** (khususnya di Brave Browser / redirect HuggingFace Xet-LFS) melalui endpoint streaming *same-origin* `/api/tts-pack-asset` dengan *allowlist* ketat + fallback mirror `unpkg.com`, pinning `onnxruntime-web@1.17.1` (non-threaded SIMD WASM), serta injeksi `wasmBinary` & `getPreloadedPackage` langsung dari RAM untuk sintesis 100% offline.
- **v7.5.0:** Sistem **Gaya Permukaan Tema (*Surface Styles*)** terpisah dari mode Gelap/Terang dengan 4 pilihan visual di **Pengaturan -> Tampilan**: **Solid**, **Liquid Glass** (*frosted glassmorphism* Dark/Light lengkap dengan slider intensitas blur `6px–24px`, toggle latar *ambient mesh*, serta mode *Kurangi Transparansi* hemat performa), **OLED Obsidian** (hitam pekat `#000000` untuk layar OLED), dan **Nordic Paper** (*soft matte* hangat ramah baca). Tersinkron ke Cloudflare D1, mendukung *rollback* penuh tombol Batal, instant-paint tanpa kedipan, pintasan Command Palette (`Ctrl+K`), dan terjemahan 9 bahasa.
- **v7.4.1:** Mengubah kolom input API Key (di Pengaturan Koneksi dan Setup Wizard) dari `type="password"` menjadi `type="text"` dengan penyamaran visual CSS (`-webkit-text-security: disc`) + atribut anti-autofill (`autocomplete="off"`, `data-lpignore`, `data-1p-ignore`, `data-bwignore`) agar browser tidak lagi menampilkan pop-up *"Simpan password?"* setiap kali mengisi API Key.
- **v7.4.0:** Kartu *Fast Prompt* di beranda kini memasukkan teks ke kolom prompt terlebih dahulu (tanpa langsung mengirim otomatis), penambahan fitur **Kunci API Key (*Lock API Key*)** yang dilindungi verifikasi kata sandi (atau Passkey di Android) agar tidak sengaja teredit saat mengubah pengaturan, dukungan **Passkey Biometrik WebAuthn khusus Android** (login cepat & buka kunci API key; tersembunyi penuh di Desktop), serta **Paket Suara TTS Offline** (Piper Neural ONNX + cache audio IndexedDB + pemutaran instan `/api/tts`) yang otomatis mengunduh paket bahasa terpilih untuk pemakaian Desktop dan offline.
- **v7.3.0:** Penambahan statistik **Token Harian** lengkap di panel *Usage* (Global, per Platform, dan per API Key): pencatatan token asli/estimasi di Cloudflare D1 (`user_daily_usage`, `user_daily_model_usage`, `daily_key_usage`), tampilan angka total token di samping judul, rincian token **Tersedia** & **Terpakai**, serta **bar mini dengan persentase di ujungnya** yang responsif & rapi di mobile.
- **v7.2.3:** Perbaikan tata letak kartu **Kelola Akun Pengguna (Admin)** di tampilan mobile (tombol aksi *Unban / Force Logout / Hapus* kini berada di baris terpisah dengan garis pemisah sehingga tidak menimpa badge status akun), serta perbaikan bug SQL placeholder pada `PUT /api/chats/:id/turn` yang menyebabkan error HTTP 500 saat menyimpan giliran chat ke Cloudflare D1.
- **v7.2.2:** Daftar model pada panel *Status Cooldown & Pemulihan Model (D1)* kini tersembunyi (*collapsed*) secara default dan dapat dibuka-tutup per kategori status dengan indikator panah atas/bawah (`^`/`v`), serta pemolesan seragam seluruh dropdown di aplikasi (mengganti 2 `<select>` bawaan OS pada layar Login dan Modal Ban Admin menjadi dropdown kustom bertema sistem + `color-scheme` otomatis).
- **v7.2.1:** Perbaikan tumpang-tindih tooltip hover room chat (menghapus tooltip bawaan browser ganda + menyesuaikan warna latar belakang tooltip dengan tema global gelap/terang & aksen), serta memindahkan menu **Akun & Keamanan** dan **Kelola Akun Pengguna (Admin)** ke tab baru **Akun** terpisah di halaman Pengaturan.
- **v7.2:**
  - **Keamanan & Isolasi Multi-User Produksi:** Pemisahan statistik kuota harian per akun (`user_daily_usage` & `user_daily_model_usage`), pembatasan reset cooldown model global khusus Admin/Owner (user biasa hanya bisa mereset cooldown API key miliknya), proteksi autentikasi + batas 15 MB + validasi redirect manual pada `/api/image-proxy`, dukungan Cloudflare Secret `VAULT_ENCRYPTION_KEY` untuk enkripsi AES-GCM vault API key (dengan fallback D1 mulus), pembersihan otomatis sesi kedaluwarsa di D1, serta **Auto-Kick instan** saat akun di-Ban atau *Force Logout* di tengah sesi.
  - **Keandalan Media & Offline PWA:** Polling status `PROCESSING -> ACTIVE` (`/api/media/gemini-file-status`) untuk file video besar di Gemini File API, dan perbaikan pencocokan cache Service Worker (`ignoreSearch: true` di `sw.js` v7.2.0) agar aplikasi & TTS lokal terbuka mulus saat benar-benar offline.
  - **Polesan UI/UX:** Perbaikan edit nama room chat inline dari menu topbar pada layar mobile, **kartu profil akun mini** di sidebar (nama, email, badge Admin), **banner indikator Mode Offline** otomatis, serta lokalisasi penuh Setup Wizard 3-langkah & seluruh pesan notifikasi ke 9 bahasa (`ID`, `EN`, `ES`, `AR`+RTL, `ZH`, `JA`, `FR`, `DE`, `KO`).
- **v7.1:**
  - **Sistem & Keamanan:** Penyimpanan API key web **terenkripsi AES-GCM di Cloudflare D1 (`user_api_keys`)** per akun (sinkron lintas perangkat & bisa dilihat kembali), isolasi total agar pengguna baru mulai tanpa API key milik Owner, **Panel Admin Kelola Pengguna** (Temp Ban, Ban Permanen, Unban, Force Logout, Hapus Akun + data), perbaikan Web Search anti-502 (dinamis melewati model Gemini cooldown + fallback DuckDuckGo & Wikipedia), perbaikan ekstraksi **Memori Tentang Saya**, serta tombol **Batal** di Pengaturan yang benar-benar mengembalikan seluruh perubahan belum disimpan.
  - **Multimodal, Web Images & Output Dokumen:** Galeri **Gambar dari Web** langsung di room chat (`/api/web-images` + `/api/image-proxy` SSRF-safe) lengkap dengan Lightbox & tombol unduh langsung (desktop/mobile), dukungan file besar (**ZIP, XLSX, PPTX, DOCX, PDF hingga 100 MB** di klien; **Audio/Video hingga 200 MB** via Gemini File API Resumable Upload + fallback Groq Whisper & video keyframes), serta **Output Dokumen Langsung** (**PDF, Word `.docx`, PowerPoint `.pptx`, Excel `.xlsx`**) lengkap dengan tombol **Pratinjau Interaktif** dan **Unduh**.
  - **UI/UX & Performa:** Perbaikan TTS (cocok bahasa teks tanpa aksen Inggris untuk bahasa Indonesia + Pause/Resume presisi per kalimat), perbaikan animasi buffering spinner meski OS menonaktifkan animasi, buka chat lama otomatis gulir ke paling bawah, konfirmasi sebelum hapus room chat, **edit nama room chat inline** langsung di sidebar & topbar (tanpa pop-up), tooltip judul lengkap saat hover room chat, logo resmi asli tiap platform, pengelompokan model berdasarkan status (*Cooldown*, *Aktif OK*, *Siap*), sidebar footer 1 baris bersih (ikon gear Pengaturan sejajar indikator tanpa tombol Panduan), menu titik tiga room chat adaptif & ringkas dengan judul penuh, dropdown mode mobile turun dari atas, kunci input & tombol Stop instan saat mengirim prompt (termasuk saat Web Search aktif), serta cakupan 9 bahasa sistem menyeluruh.
- **v7.0:**
  - **Sistem:** *Seamless Mid-Stream Auto-Continue* di latar belakang saat model terkena limit, migrasi autentikasi PIN -> **Email & Kata Sandi Multi-User** (login sekali permanen + Daftar + Lupa Sandi + *auto-claim* data lama untuk akun Owner pertama), **Setup Wizard 3-langkah** adaptif tema sistem, paket **9 bahasa UI (+ RTL Arab)** tanpa memengaruhi bahasa output AI, menu **Koneksi** dengan penguncian slot **Cloudflare Runtime Secrets** (`#1..#N`) sehingga web key langsung ke slot `#(N+1)`, perbaikan **Preview Mobile** (tombol *Kembali ke Chat* + navbar anti-terpotong), tombol perbesar/perkecil kolom input ala Gemini, serta pemilih **Tingkat Penalaran** (`Rendah`–`Ultra`) tersinkron 2 arah.
  - **UI/UX:** Badge *favicon* logo situs pada sumber Web Search, logo aplikasi dikunci ke **Emerald Pulse**, badge logo platform AI, pemilih mode pindah ke pojok kiri atas khusus mobile, indikator kuota harian berbentuk **cincin lingkaran holo**, spinner buffering pada tombol aksi asinkron, jarak vertikal judul chat sidebar lebih rapat, dan *resizable sidebar* desktop (maks. `2/6` layar).
  - **Performa:** **TTS 100% Lokal Offline** (auto-deteksi bahasa teks), **Cache Chat Ringan Lokal (*IndexedDB LRU*)** untuk buka instan & baca offline, serta tombol silang (`×`) hapus semua input dengan pop-up konfirmasi.
- **v6.7:** Kesadaran tanggal & jam *real-time* sesuai zona waktu lokal klien, perbaikan *false positive* `Auto-Input: Link & Dokumen` (lencana `Web Search` khusus + meter token abaikan spasi kosong), perluasan *fallback* Gemini Web Search Grounding, perbaikan *overflow* *composer* mobile, serta perapian header proses AI.
- **v6.6:** Quick Jump Pill ringkas + popover daftar prompt, manajemen multi-akun API key (hingga 10 key/platform), rotasi & cooldown per-API-key di D1, serta estimasi kuota per key dengan *auto-detect* zona waktu client.
- **v6.5:** Menu titik tiga (`⋮`) gaya Gemini di sidebar, dropdown seragam di Mode Cepat & banner limit, penyembunyian otomatis model cooldown, dan *auto-detection* tipe input.
- **v6.4:** Memori Tentang Saya lintas model, penyimpanan gambar HD di D1, pemilih model manual Mode Cepat + banner limit, desain ulang halaman Pengaturan, dan sinkronisasi lintas perangkat otomatis.
- **v6.0 – v6.3:** Memori lampiran persisten, Live Worker Streaming, Web Search Grounding, Multi-File Live Preview + unduh `.zip`, dukungan LaTeX penuh, Mermaid v11 *auto-sanitizer*, PWA, dan perapian ergonomis mobile/desktop.

---

## Lisensi

Proyek ini dirilis untuk penggunaan pribadi dan pengembangan terbuka. Silakan sesuaikan lisensi (misalnya `MIT License`) pada repositori GitHub Anda.
