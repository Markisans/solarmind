/**
 * ============================================================================
 * SolarMind Council v7.8.2 — Dedicated Code Studio (public/js/code-studio.js)
 * Hardened multi-project software engineering workspace:
 *   - User-isolated project & config storage (no cross-account leakage)
 *   - Fixed /api/peer-review & /api/synthesize contracts + SSE error handling
 *   - Raw-markdown filename extraction before fence sanitization + indented fence support
 *   - Transient streaming render (zero codeBlockRegistry pollution) + Mermaid support
 *   - Seamless Live Preview integration (HTML/CSS/JS tabs, Console, ZIP, Return-to-Code)
 *   - Collapsible worker trace + peer-review audit viewer + per-turn Copy/Retry/Delete
 *   - Responsive Desktop & Mobile composer with expand/collapse & confirmation guards
 * ============================================================================
 */

(function extendV78CodeStudioI18n() {
  if (typeof I18N === "undefined") return;
  var packs = {
    id: {
      csTitle: "Code Studio",
      csNewProj: "Proyek Baru",
      csEditProj: "Edit Info Proyek",
      csDelProj: "Hapus Proyek",
      csClearProj: "Bersihkan Riwayat",
      csClearProjTitle: "Bersihkan Riwayat Proyek?",
      csClearProjMsg: "Seluruh percakapan coding dan daftar file hasil pada proyek ini akan dihapus. Info proyek tetap disimpan.",
      csDelTurnTitle: "Hapus Giliran Coding?",
      csDelTurnMsg: "Prompt dan jawaban kode pada giliran ini akan dihapus dari proyek.",
      csPlanning: "Planning",
      csExecute: "Eksekusi",
      csDebug: "Debugging",
      csEngineHint: "Auto Multi-AI Coding • Terverifikasi • Minim Bug",
      csFilesLabel: "File Hasil",
      csLivePreview: "Live Preview",
      csPhPlanning: "Jelaskan aplikasi/fitur yang ingin dirancang arsitekturnya...",
      csPhExecute: "Jelaskan kode/aplikasi yang ingin dibangun secara lengkap...",
      csPhDebug: "Tempel kode error, stack trace, atau jelaskan bug yang ingin diaudit...",
      csHeroSub: "Mode khusus Planning, Eksekusi & Debugging dengan verifikasi silang otomatis untuk kode optimal & minim bug.",
      csStarter1T: "1. Planning Arsitektur",
      csStarter1D: "Susun struktur file, alur data & mitigasi edge-case sebelum implementasi.",
      csStarter2T: "2. Eksekusi Web App",
      csStarter2D: "Hasilkan kode HTML/CSS/JS lengkap siap jalan + pratinjau langsung.",
      csStarter3T: "3. Bangun Aplikasi Android",
      csStarter3D: "Kode Kotlin/Flutter terstruktur, aman, dan mengikuti best-practice modern.",
      csStarter4T: "4. Debugging & Audit",
      csStarter4D: "Lacak akar masalah bug secara mendalam dengan verifikasi lintas model AI.",
      csSettingsTitle: "Pengaturan Code Studio",
      csSettingsSub: "Konfigurasi khusus ruang coding (terpisah dari model chat biasa). Otomatis memilih model coding terbaik & verifikasi silang anti-bug.",
      csSaveBtn: "Simpan Code Studio",
      csWorkerCount: "Jumlah Model Coding Paralel",
      csDefaultReason: "Tingkat Penalaran Default",
      csTempLabel: "Presisi Temperature Coding",
      csAutoVerify: "Verifikasi Silang Otomatis (Peer-Review Anti-Bug)",
      csAutoVerifySub: "Model saling mengaudit bug, celah keamanan & edge-case sebelum menyusun kode final.",
      csCustomRules: "Aturan Coding Global Proyek (Opsional)",
      csProjListLabel: "Daftar Proyek Code Studio",
      csModalNewTitle: "Proyek Code Baru",
      csModalEditTitle: "Edit Info Proyek",
      csModalNameLbl: "Nama Proyek",
      csModalStackLbl: "Target Platform / Stack",
      csModalNotesLbl: "Catatan Arsitektur / Kebutuhan (Opsional)",
      csModalCreateBtn: "Buat Proyek",
      csModalSaveBtn: "Simpan Info",
      csSavedToast: "Pengaturan Code Studio disimpan!",
      csContinuing: "Melanjutkan kode yang terpotong secara otomatis...",
      csCopyReply: "Salin Jawaban",
      csRetryTurn: "Ulangi",
      csBusySwitchToast: "Tunggu proses coding selesai atau klik Stop sebelum berpindah proyek."
    },
    en: {
      csTitle: "Code Studio",
      csNewProj: "New Project",
      csEditProj: "Edit Project Info",
      csDelProj: "Delete Project",
      csClearProj: "Clear History",
      csClearProjTitle: "Clear Project History?",
      csClearProjMsg: "All coding turns and extracted files in this project will be cleared. Project settings will remain.",
      csDelTurnTitle: "Delete Coding Turn?",
      csDelTurnMsg: "This prompt and generated code response will be removed from the project.",
      csPlanning: "Planning",
      csExecute: "Execute",
      csDebug: "Debugging",
      csEngineHint: "Auto Multi-AI Coding • Verified • Bug-Resistant",
      csFilesLabel: "Generated Files",
      csLivePreview: "Live Preview",
      csPhPlanning: "Describe the app or feature architecture you want to plan...",
      csPhExecute: "Describe the complete code or app you want to build...",
      csPhDebug: "Paste error code, stack trace, or describe the bug to audit...",
      csHeroSub: "Dedicated Planning, Execute & Debugging modes with automatic cross-verification for clean, minimal-bug code.",
      csStarter1T: "1. Architecture Planning",
      csStarter1D: "Design file structure, data flow & edge-case mitigation before coding.",
      csStarter2T: "2. Build Web App",
      csStarter2D: "Generate complete standalone HTML/CSS/JS ready for instant Live Preview.",
      csStarter3T: "3. Build Android App",
      csStarter3D: "Clean Kotlin Compose / Flutter implementation following modern best practices.",
      csStarter4T: "4. Debugging & Audit",
      csStarter4D: "Pinpoint root cause and generate verified fixes across multiple AI models.",
      csSettingsTitle: "Code Studio Settings",
      csSettingsSub: "Dedicated coding workspace configuration (isolated from regular chat models). Auto-selects top coding models with anti-bug cross-verification.",
      csSaveBtn: "Save Code Studio",
      csWorkerCount: "Parallel Coding Models",
      csDefaultReason: "Default Reasoning Effort",
      csTempLabel: "Coding Temperature Precision",
      csAutoVerify: "Auto Cross-Verification (Anti-Bug Peer Review)",
      csAutoVerifySub: "Models cross-audit each other for bugs, security flaws & edge cases before final synthesis.",
      csCustomRules: "Global Project Coding Rules (Optional)",
      csProjListLabel: "Code Studio Projects",
      csModalNewTitle: "New Code Project",
      csModalEditTitle: "Edit Project Info",
      csModalNameLbl: "Project Name",
      csModalStackLbl: "Target Platform / Stack",
      csModalNotesLbl: "Architecture Notes / Requirements (Optional)",
      csModalCreateBtn: "Create Project",
      csModalSaveBtn: "Save Info",
      csSavedToast: "Code Studio settings saved!",
      csContinuing: "Auto-continuing truncated code output...",
      csCopyReply: "Copy Reply",
      csRetryTurn: "Retry",
      csBusySwitchToast: "Wait for code generation to finish or click Stop before switching projects."
    },
    es: {
      csTitle: "Code Studio", csNewProj: "Nuevo Proyecto", csEditProj: "Editar Proyecto", csDelProj: "Eliminar Proyecto",
      csClearProj: "Limpiar Historial", csPlanning: "Planificar", csExecute: "Ejecutar", csDebug: "Depurar",
      csEngineHint: "Multi-IA Coding • Verificado • Mínimos Bugs", csFilesLabel: "Archivos", csLivePreview: "Vista Previa",
      csPhPlanning: "Describe la arquitectura o función a planificar...", csPhExecute: "Describe el código o app completa a construir...", csPhDebug: "Pega el error o describe el bug a depurar...",
      csSettingsTitle: "Ajustes de Code Studio", csSaveBtn: "Guardar Code Studio", csSavedToast: "¡Ajustes de Code Studio guardados!"
    },
    ar: {
      csTitle: "استوديو الكود", csNewProj: "مشروع جديد", csEditProj: "تعديل المشروع", csDelProj: "حذف المشروع",
      csClearProj: "مسح السجل", csPlanning: "تخطيط", csExecute: "تنفيذ", csDebug: "تصحيح أخطاء",
      csEngineHint: "برمجة متعددة الذكاء • تحقق تلقائي • أقل أخطاء", csFilesLabel: "الملفات", csLivePreview: "معاينة مباشرة",
      csPhPlanning: "اشرح التطبيق أو الميزة التي تريد تخطيطها...", csPhExecute: "اشرح الكود أو التطبيق الكامل الذي تريد بناءه...", csPhDebug: "الصق الخطأ أو اشرح المشكلة لتحليلها...",
      csSettingsTitle: "إعدادات استوديو الكود", csSaveBtn: "حفظ الإعدادات", csSavedToast: "تم حفظ إعدادات استوديو الكود!"
    },
    zh: {
      csTitle: "代码工作室", csNewProj: "新建项目", csEditProj: "编辑项目", csDelProj: "删除项目",
      csClearProj: "清空记录", csPlanning: "架构规划", csExecute: "代码执行", csDebug: "调试排错",
      csEngineHint: "多模型协同编程 • 交叉验证 • 低缺陷", csFilesLabel: "生成文件", csLivePreview: "实时预览",
      csPhPlanning: "描述需要规划架构的应用或功能...", csPhExecute: "描述需要完整构建的代码或应用...", csPhDebug: "粘贴报错代码或堆栈信息进行排错...",
      csSettingsTitle: "代码工作室设置", csSaveBtn: "保存设置", csSavedToast: "代码工作室设置已保存！"
    },
    ja: {
      csTitle: "コードスタジオ", csNewProj: "新規プロジェクト", csEditProj: "プロジェクト編集", csDelProj: "削除",
      csClearProj: "履歴クリア", csPlanning: "設計", csExecute: "実装", csDebug: "デバッグ",
      csEngineHint: "マルチAI開発 • 自動検証 • 高品質コード", csFilesLabel: "生成ファイル", csLivePreview: "ライブプレビュー",
      csPhPlanning: "設計したいアプリや機能を説明してください...", csPhExecute: "実装したいコードやアプリを説明してください...", csPhDebug: "エラーやバグの内容を貼り付けてください...",
      csSettingsTitle: "コードスタジオ設定", csSaveBtn: "設定を保存", csSavedToast: "コードスタジオ設定を保存しました！"
    },
    fr: {
      csTitle: "Code Studio", csNewProj: "Nouveau Projet", csEditProj: "Modifier Projet", csDelProj: "Supprimer",
      csClearProj: "Effacer", csPlanning: "Planifier", csExecute: "Exécuter", csDebug: "Déboguer",
      csEngineHint: "Multi-IA Code • Vérifié • Fiable", csFilesLabel: "Fichiers", csLivePreview: "Aperçu Live",
      csPhPlanning: "Décrivez l'architecture à planifier...", csPhExecute: "Décrivez le code complet à générer...", csPhDebug: "Collez l'erreur ou le bug à corriger...",
      csSettingsTitle: "Paramètres Code Studio", csSaveBtn: "Enregistrer", csSavedToast: "Paramètres Code Studio enregistrés !"
    },
    de: {
      csTitle: "Code Studio", csNewProj: "Neues Projekt", csEditProj: "Projekt bearbeiten", csDelProj: "Löschen",
      csClearProj: "Verlauf leeren", csPlanning: "Planung", csExecute: "Ausführen", csDebug: "Debugging",
      csEngineHint: "Multi-KI Coding • Verifiziert • Fehlerarm", csFilesLabel: "Dateien", csLivePreview: "Live-Vorschau",
      csPhPlanning: "Beschreibe die gewünschte Architektur...", csPhExecute: "Beschreibe die vollständige Anwendung...", csPhDebug: "Füge Fehlermeldungen oder Bugs ein...",
      csSettingsTitle: "Code Studio Einstellungen", csSaveBtn: "Speichern", csSavedToast: "Code Studio Einstellungen gespeichert!"
    },
    ko: {
      csTitle: "코드 스튜디오", csNewProj: "새 프로젝트", csEditProj: "프로젝트 편집", csDelProj: "삭제",
      csClearProj: "기록 지우기", csPlanning: "설계", csExecute: "구현", csDebug: "디버깅",
      csEngineHint: "멀티 AI 코딩 • 교차 검증 • 최소 버그", csFilesLabel: "생성 파일", csLivePreview: "라이브 미리보기",
      csPhPlanning: "설계할 앱이나 기능을 설명하세요...", csPhExecute: "구현할 전체 코드나 앱을 설명하세요...", csPhDebug: "오류 코드나 버그 내용을 붙여넣으세요...",
      csSettingsTitle: "코드 스튜디오 설정", csSaveBtn: "설정 저장", csSavedToast: "코드 스튜디오 설정이 저장되었습니다!"
    }
  };
  for (var lc in packs) {
    if (I18N[lc]) {
      var merged = Object.assign({}, packs.en, packs[lc]);
      Object.assign(I18N[lc], merged);
    }
  }
})();

var CODE_STUDIO_LEGACY_PROJ_KEY = "sm78_code_projects";
var CODE_STUDIO_LEGACY_CFG_KEY = "sm78_code_config";

var CODE_STACK_OPTIONS = [
  "Web App (HTML/CSS/JS)",
  "React / Next.js / TS",
  "Android (Kotlin / Compose)",
  "Flutter / Mobile",
  "Backend / API (Node / Python)",
  "Full-Stack / Custom"
];

var codeStudioState = {
  loadedUid: null,
  projects: [],
  activeProjectId: null,
  mode: "execute",
  reasoning: "high",
  isBusy: false,
  abortCtrl: null,
  attachments: [],
  composerExpanded: false,
  openTraceTurns: {},
  config: {
    workerCount: 3,
    defaultReasoning: "high",
    temperature: 0.15,
    autoVerifyPass: true,
    customRules: ""
  }
};

function csT(key, fallback) {
  if (typeof t === "function") {
    var val = t(key);
    if (val && val !== key) return val;
  }
  return fallback || key;
}

function getCodeStudioUserScope() {
  return (typeof state !== "undefined" && state.authUser && state.authUser.id)
    ? String(state.authUser.id)
    : "local";
}

function getCodeStudioStorageKeys() {
  var uid = getCodeStudioUserScope();
  return {
    uid: uid,
    projKey: "sm78_code_projects_" + uid,
    cfgKey: "sm78_code_config_" + uid
  };
}

function resetCodeStudioRuntimeState() {
  if (codeStudioState.abortCtrl) {
    try { codeStudioState.abortCtrl.abort(); } catch (_) {}
  }
  codeStudioState.loadedUid = null;
  codeStudioState.projects = [];
  codeStudioState.activeProjectId = null;
  codeStudioState.isBusy = false;
  codeStudioState.abortCtrl = null;
  codeStudioState.attachments = [];
  codeStudioState.openTraceTurns = {};
  setCodeStudioBusy(false);
}

function loadCodeStudioData(forceReload) {
  var keys = getCodeStudioStorageKeys();
  if (!forceReload && codeStudioState.loadedUid === keys.uid && codeStudioState.projects.length > 0) {
    if (!codeStudioState.activeProjectId || !getActiveCodeProject()) {
      codeStudioState.activeProjectId = codeStudioState.projects[0].id;
    }
    return;
  }
  codeStudioState.loadedUid = keys.uid;
  codeStudioState.projects = [];
  codeStudioState.activeProjectId = null;
  codeStudioState.openTraceTurns = {};
  codeStudioState.config = {
    workerCount: 3,
    defaultReasoning: "high",
    temperature: 0.15,
    autoVerifyPass: true,
    customRules: ""
  };

  try {
    var rawCfg = localStorage.getItem(keys.cfgKey);
    if (!rawCfg && keys.uid === "local") rawCfg = localStorage.getItem(CODE_STUDIO_LEGACY_CFG_KEY);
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
    var rawProj = localStorage.getItem(keys.projKey);
    // One-time migration from legacy key only if no scoped key exists yet and user is Owner or local
    if (!rawProj && (keys.uid === "local" || (typeof state !== "undefined" && state.authUser && state.authUser.isOwner))) {
      var legacyProj = localStorage.getItem(CODE_STUDIO_LEGACY_PROJ_KEY);
      if (legacyProj) {
        rawProj = legacyProj;
        localStorage.setItem(keys.projKey, legacyProj);
        localStorage.removeItem(CODE_STUDIO_LEGACY_PROJ_KEY);
      }
    }
    if (rawProj) {
      var arr = JSON.parse(rawProj);
      if (Array.isArray(arr)) codeStudioState.projects = arr;
    }
  } catch (_) {}

  if (!codeStudioState.projects.length) {
    var starter = {
      id: "cp_" + Date.now(),
      name: (typeof state !== "undefined" && state.lang === "en") ? "Main Project" : "Proyek Utama",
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
  } else {
    codeStudioState.activeProjectId = codeStudioState.projects[0].id;
  }
}

function saveCodeStudioData() {
  try {
    var keys = getCodeStudioStorageKeys();
    localStorage.setItem(keys.projKey, JSON.stringify(codeStudioState.projects.slice(0, 24)));
    localStorage.setItem(keys.cfgKey, JSON.stringify(codeStudioState.config));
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
  if (codeStudioState.isBusy) {
    showToast(csT("csBusySwitchToast", "Tunggu proses coding selesai atau klik Stop sebelum berpindah proyek."));
    return;
  }
  codeStudioState.activeProjectId = projectId;
  codeStudioState.openTraceTurns = {};
  renderCodeStudioView(true);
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
  if (titleEl) titleEl.textContent = proj ? csT("csModalEditTitle", "Edit Info Proyek") : csT("csModalNewTitle", "Proyek Code Baru");
  if (saveBtn) saveBtn.textContent = proj ? csT("csModalSaveBtn", "Simpan Info") : csT("csModalCreateBtn", "Buat Proyek");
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
    showToast(state.lang === "en" ? "Please enter a project name." : "Isi nama proyek terlebih dahulu.");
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
    codeStudioState.openTraceTurns = {};
  }
  saveCodeStudioData();
  closeCodeProjectModal();
  renderCodeStudioView();
  renderCodeStudioSettingsUI();
}

function deleteCodeProjectById(projectId) {
  if (codeStudioState.isBusy) {
    showToast(csT("csBusySwitchToast", "Tunggu proses coding selesai atau klik Stop sebelum menghapus proyek."));
    return;
  }
  var proj = codeStudioState.projects.find(function(p) { return p.id === projectId; });
  if (!proj) return;
  openConfirmModal(
    csT("csDelProj", "Hapus Proyek?"),
    state.lang === "en"
      ? "All coding history and generated files in this project will be permanently deleted."
      : "Seluruh riwayat coding dan file hasil generasi di proyek ini akan dihapus permanen.",
    csT("csDelProj", "Hapus Proyek"),
    function() {
      codeStudioState.projects = codeStudioState.projects.filter(function(p) { return p.id !== projectId; });
      if (!codeStudioState.projects.length) {
        codeStudioState.projects.push({
          id: "cp_" + Date.now(),
          name: state.lang === "en" ? "Main Project" : "Proyek Utama",
          stack: "Web App (HTML/CSS/JS)",
          notes: "",
          turns: [],
          files: [],
          createdAt: Date.now(),
          updatedAt: Date.now()
        });
      }
      if (codeStudioState.activeProjectId === projectId) {
        codeStudioState.activeProjectId = codeStudioState.projects[0].id;
      }
      codeStudioState.openTraceTurns = {};
      saveCodeStudioData();
      renderCodeStudioView();
      renderCodeStudioSettingsUI();
    },
    { tone: "danger", detail: proj.name + " (" + proj.stack + ")" }
  );
}

function clearActiveCodeProjectTurns() {
  if (codeStudioState.isBusy) return;
  var proj = getActiveCodeProject();
  if (!proj || !proj.turns || !proj.turns.length) return;
  openConfirmModal(
    csT("csClearProjTitle", "Bersihkan Riwayat Proyek?"),
    csT("csClearProjMsg", "Seluruh percakapan coding dan daftar file hasil pada proyek ini akan dihapus."),
    csT("csClearProj", "Bersihkan Riwayat"),
    function() {
      proj.turns = [];
      proj.files = [];
      proj.updatedAt = Date.now();
      codeStudioState.openTraceTurns = {};
      saveCodeStudioData();
      renderCodeStudioView();
    },
    { tone: "danger", detail: proj.name + " (" + proj.turns.length + " giliran)" }
  );
}

function deleteCodeStudioTurn(turnIdx) {
  if (codeStudioState.isBusy) return;
  var proj = getActiveCodeProject();
  if (!proj || !proj.turns || !proj.turns[turnIdx]) return;
  var tn = proj.turns[turnIdx];
  var snip = String(tn.prompt || "").trim().slice(0, 80);
  openConfirmModal(
    csT("csDelTurnTitle", "Hapus Giliran Coding?"),
    csT("csDelTurnMsg", "Prompt dan jawaban kode pada giliran ini akan dihapus dari proyek."),
    csT("ttsPackDeleteBtn", "Hapus"),
    function() {
      proj.turns.splice(turnIdx, 1);
      // Re-extract files from the latest remaining turn with code
      proj.files = [];
      for (var i = proj.turns.length - 1; i >= 0; i--) {
        var fList = extractCodeFilesFromMarkdown(proj.turns[i].finalReply || "");
        if (fList.length > 0) {
          proj.files = fList;
          break;
        }
      }
      proj.updatedAt = Date.now();
      codeStudioState.openTraceTurns = {};
      saveCodeStudioData();
      renderCodeStudioView(false);
    },
    { tone: "danger", detail: snip || ("Turn #" + (turnIdx + 1)) }
  );
}

function copyCodeStudioTurnReply(turnIdx) {
  var proj = getActiveCodeProject();
  if (!proj || !proj.turns || !proj.turns[turnIdx]) return;
  var txt = proj.turns[turnIdx].finalReply || "";
  if (!txt) return;
  navigator.clipboard.writeText(txt).then(function() {
    showToast(typeof t === "function" ? t("copied") : "Disalin!");
  }).catch(function() {});
}

function retryCodeStudioTurn(turnIdx) {
  if (codeStudioState.isBusy) return;
  var proj = getActiveCodeProject();
  if (!proj || !proj.turns || !proj.turns[turnIdx]) return;
  var tn = proj.turns[turnIdx];
  setCodeStudioMode(tn.mode || "execute");
  setCodeStudioReasoning(tn.reasoning || codeStudioState.reasoning);
  var inp = document.getElementById("csPromptInput");
  if (inp) {
    inp.value = tn.prompt || "";
    autoGrowCodeStudio(inp);
  }
  sendCodeStudioPrompt();
}

function toggleCodeStudioTrace(turnIdx) {
  codeStudioState.openTraceTurns[turnIdx] = !codeStudioState.openTraceTurns[turnIdx];
  var panel = document.getElementById("cs-trace-" + turnIdx);
  var btn = document.getElementById("cs-trace-btn-" + turnIdx);
  if (panel) panel.classList.toggle("open", Boolean(codeStudioState.openTraceTurns[turnIdx]));
  if (btn) btn.setAttribute("aria-expanded", codeStudioState.openTraceTurns[turnIdx] ? "true" : "false");
}

function autoGrowCodeStudio(el) {
  if (!el) return;
  if (codeStudioState.composerExpanded) {
    el.style.height = "";
    return;
  }
  if (!el.value) {
    el.style.height = "";
    return;
  }
  el.style.height = "auto";
  var maxH = window.innerWidth <= 820 ? 120 : 180;
  el.style.height = Math.min(maxH, el.scrollHeight) + "px";
}

function setCodeStudioComposerExpanded(expanded, focusInput) {
  codeStudioState.composerExpanded = Boolean(expanded);
  var box = document.getElementById("csComposerBox");
  var btn = document.getElementById("csExpandInputBtn");
  var inp = document.getElementById("csPromptInput");
  if (box) box.classList.toggle("is-expanded", codeStudioState.composerExpanded);
  if (btn) btn.innerHTML = codeStudioState.composerExpanded ? ICONS.minimize : ICONS.expand;
  if (inp) {
    inp.style.height = "";
    if (!codeStudioState.composerExpanded) autoGrowCodeStudio(inp);
    if (focusInput) inp.focus();
  }
}

function toggleCodeStudioExpand() {
  setCodeStudioComposerExpanded(!codeStudioState.composerExpanded, true);
}

/* Sanitize markdown fences ONLY for HTML rendering (keep raw text intact for filename extraction!) */
function sanitizeCodeMarkdown(md) {
  var text = String(md || "").replace(/\r\n/g, "\n");
  // Normalize opening/closing fence lines safely (strip stray HTML tags in info string)
  var lines = text.split("\n");
  var inFence = false;
  for (var i = 0; i < lines.length; i++) {
    var trimmed = lines[i].trim();
    if (/^```/.test(trimmed)) {
      if (!inFence) {
        var m = trimmed.match(/^```([a-zA-Z0-9_+#.-]*)/);
        lines[i] = "```" + ((m && m[1]) ? m[1] : "");
        inFence = true;
      } else {
        lines[i] = "```";
        inFence = false;
      }
    }
  }
  if (inFence) lines.push("```");
  return lines.join("\n");
}

function hasUnclosedCodeFence(md) {
  var lines = String(md || "").replace(/\r\n/g, "\n").split("\n");
  var inFence = false;
  for (var i = 0; i < lines.length; i++) {
    if (/^[ \t]*```/.test(lines[i])) inFence = !inFence;
  }
  return inFence;
}

function detectFilenameFromContext(prevLines, fenceHint, firstCodeLine, lang, fallbackIdx) {
  var extMap = {
    html: "html", htm: "html", css: "css", js: "js", javascript: "js", ts: "ts", typescript: "ts",
    tsx: "tsx", jsx: "jsx", python: "py", py: "py", kotlin: "kt", kt: "kt",
    dart: "dart", java: "java", xml: "xml", json: "json", sql: "sql",
    sh: "sh", bash: "sh", swift: "swift", go: "go", rust: "rs", rs: "rs", php: "php", svg: "svg"
  };
  var fileRe = /([a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_.-]+)*\.[a-zA-Z0-9]{1,6})/;

  // 1. Fence info hint (e.g. ```js src/navbar.js or ```html filename=index.html)
  if (fenceHint) {
    var cleanHint = fenceHint.replace(/^filename[=:]\s*/i, "").replace(/[`"'<>]/g, "").trim();
    var m1 = cleanHint.match(fileRe);
    if (m1) return m1[1];
  }
  // 2. Heading / bold filename up to 2 lines immediately above the fence
  if (prevLines) {
    var m2 = prevLines.match(fileRe);
    if (m2) return m2[1];
  }
  // 3. First comment line inside the code block
  if (firstCodeLine && /^(?:\/\/|\/\*|<!--|#)/.test(firstCodeLine.trim())) {
    var m3 = firstCodeLine.match(fileRe);
    if (m3) return m3[1];
  }
  // 4. Smart language fallback
  var ext = extMap[lang] || lang || "txt";
  if (lang === "html" || lang === "htm") return fallbackIdx === 1 ? "index.html" : ("page_" + fallbackIdx + ".html");
  if (lang === "css") return "style.css";
  if (lang === "js" || lang === "javascript") return "script.js";
  if (lang === "json") return "config.json";
  return "file_" + fallbackIdx + "." + ext;
}

function extractCodeFilesFromMarkdown(md) {
  var files = [];
  var usedNames = {};
  // Operate on RAW markdown so fence filename hints are preserved; auto-close trailing unclosed fence if needed
  var text = String(md || "").replace(/\r\n/g, "\n");
  if (hasUnclosedCodeFence(text)) text += "\n```";

  var re = /^[ \t]*```([a-zA-Z0-9_+#.-]*)(?:[ \t]+([^\n`]+))?\n([\s\S]*?)^[ \t]*```[ \t]*$/gm;
  var m;
  var idx = 0;

  while ((m = re.exec(text)) !== null) {
    var lang = (m[1] || "txt").toLowerCase();
    var hint = (m[2] || "").trim();
    var code = (m[3] || "").trim();
    if (code.length < 24 || lang === "mermaid" || lang === "solarmind-doc") continue;
    idx++;

    var before = text.slice(Math.max(0, m.index - 220), m.index).trim().split("\n").slice(-2).join(" ");
    var firstLine = code.split("\n")[0] || "";
    var baseName = detectFilenameFromContext(before, hint, firstLine, lang, idx);

    var finalName = baseName;
    if (usedNames[baseName.toLowerCase()]) {
      usedNames[baseName.toLowerCase()]++;
      var dot = baseName.lastIndexOf(".");
      finalName = dot !== -1
        ? (baseName.slice(0, dot) + "_" + usedNames[baseName.toLowerCase()] + baseName.slice(dot))
        : (baseName + "_" + usedNames[baseName.toLowerCase()]);
    } else {
      usedNames[baseName.toLowerCase()] = 1;
    }

    files.push({
      name: finalName,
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
    showToast((state.lang === "en" ? "Copied " : "Disalin: ") + proj.files[idx].name);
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
    showToast(state.lang === "en" ? "No HTML/Web files in this project yet." : "Belum ada file HTML/Web di proyek ini.");
    return;
  }
  var htmlFile = proj.files.find(function(f) { return f.lang === "html" || f.lang === "htm" || f.lang === "svg" || /\.html?$/i.test(f.name); });
  var cssFiles = proj.files.filter(function(f) { return f.lang === "css" || /\.css$/i.test(f.name); });
  var jsFiles = proj.files.filter(function(f) { return f.lang === "js" || f.lang === "javascript" || /\.js$/i.test(f.name); });
  if (!htmlFile && !cssFiles.length && !jsFiles.length) {
    showToast(state.lang === "en" ? "Live Preview only supports Web (HTML/CSS/JS) code." : "Pratinjau Live hanya untuk kode Web (HTML/CSS/JS).");
    return;
  }

  var htmlCode = htmlFile
    ? htmlFile.code
    : '<!DOCTYPE html>\n<html lang="id">\n<head>\n  <meta charset="UTF-8" />\n  <meta name="viewport" content="width=device-width,initial-scale=1.0" />\n  <title>' + escapeHtml(proj.name || "Preview") + '</title>\n</head>\n<body>\n  <div id="app"></div>\n</body>\n</html>';
  var cssCode = cssFiles.map(function(f) { return f.code; }).join("\n\n");
  var jsCode = jsFiles.map(function(f) { return f.code; }).join("\n\n");

  if (typeof openDirectWebPreview === "function") {
    openDirectWebPreview(htmlCode, cssCode, jsCode, true);
  }
}

function handleCodeStudioAttach(e) {
  var files = Array.from((e && e.target && e.target.files) || []);
  if (e && e.target) e.target.value = "";
  files.slice(0, 5).forEach(function(file) {
    if (file.size > 2 * 1024 * 1024) {
      showToast("File " + file.name + " > 2 MB.");
      return;
    }
    var reader = new FileReader();
    if (/^image\//.test(file.type)) {
      reader.onload = function() {
        codeStudioState.attachments.push({ name: file.name, kind: "image", size: file.size, dataUrl: String(reader.result || "") });
        renderCodeStudioAttachments();
      };
      reader.readAsDataURL(file);
    } else {
      reader.onload = function() {
        codeStudioState.attachments.push({ name: file.name, kind: "code", size: file.size, content: String(reader.result || "").slice(0, 28000) });
        renderCodeStudioAttachments();
      };
      reader.readAsText(file);
    }
  });
}

function removeCodeStudioAttachment(idx) {
  var att = codeStudioState.attachments[idx];
  if (!att) return;
  openConfirmModal(
    csT("confirmDelAttachTitle", "Hapus Lampiran?"),
    csT("confirmDelAttachMsg", "File lampiran ini akan dihapus dari pesan yang sedang disusun."),
    csT("ttsPackDeleteBtn", "Hapus"),
    function() {
      var curIdx = codeStudioState.attachments.indexOf(att);
      if (curIdx !== -1) codeStudioState.attachments.splice(curIdx, 1);
      else if (idx >= 0 && idx < codeStudioState.attachments.length) codeStudioState.attachments.splice(idx, 1);
      renderCodeStudioAttachments();
    },
    { tone: "danger", detail: att.name || "Lampiran" }
  );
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
      + '<button type="button" onclick="removeCodeStudioAttachment(' + i + ')" aria-label="Remove">' + ICONS.close + '</button>'
      + '</span>';
  }
  strip.innerHTML = html;
}

function getCodeStudioStarters() {
  var isEn = (typeof state !== "undefined" && state.lang === "en");
  return [
    {
      mode: "planning",
      title: csT("csStarter1T", "1. Planning Arsitektur"),
      desc: csT("csStarter1D", ""),
      prompt: isEn
        ? "Design the complete architecture, file structure, and data flow for this project before writing code."
        : "Rancang arsitektur lengkap, struktur file, dan skema data untuk proyek ini sebelum mulai coding."
    },
    {
      mode: "execute",
      title: csT("csStarter2T", "2. Eksekusi Web App"),
      desc: csT("csStarter2D", ""),
      prompt: isEn
        ? "Build a complete, responsive, standalone Web App (HTML, CSS, JS) with clean UI and zero bugs."
        : "Bangun aplikasi web modern lengkap (HTML, CSS, JS murni) yang responsif, siap pakai, dan bebas bug."
    },
    {
      mode: "execute",
      title: csT("csStarter3T", "3. Bangun Aplikasi Android"),
      desc: csT("csStarter3D", ""),
      prompt: isEn
        ? "Build the complete architecture and main screen implementation for an Android app (Kotlin Jetpack Compose / Flutter) with clean state management."
        : "Buatkan arsitektur dan implementasi lengkap layar utama aplikasi Android (Kotlin Jetpack Compose / Flutter) dengan state management bersih."
    },
    {
      mode: "debug",
      title: csT("csStarter4T", "4. Debugging & Audit"),
      desc: csT("csStarter4D", ""),
      prompt: isEn
        ? "Audit the following code, find the exact root cause of the bug, and provide a verified complete fix:"
        : "Audit kode berikut, temukan akar masalah bug/bottleneck, dan berikan perbaikan lengkap yang terverifikasi:"
    }
  ];
}

function applyCodeStudioStarterByIdx(idx) {
  var list = getCodeStudioStarters();
  var item = list[idx];
  if (!item) return;
  applyCodeStudioStarter(item.mode, item.prompt);
}

function applyCodeStudioStarter(mode, text) {
  setCodeStudioMode(mode);
  var inp = document.getElementById("csPromptInput");
  if (inp) {
    inp.value = text;
    autoGrowCodeStudio(inp);
    inp.focus();
  }
}

function buildCodeStudioSystemPrompt(project, mode) {
  var isVanillaWeb = project && /Web App \(HTML\/CSS\/JS\)/i.test(project.stack || "");
  var stackRules = isVanillaWeb
    ? "\nATURAN STACK WAJIB (Web App HTML/CSS/JS): Bangun aplikasi web Vanilla HTML5 + CSS3 + JavaScript murni yang 100% langsung bisa jalan di browser / Live Preview TANPA npm, TANPA bundler, TANPA package.json, TANPA Lit/React kecuali user meminta eksplisit. Pecah maksimal ke 3 file bersih: `index.html`, `style.css`, dan `script.js` (atau 1 file `index.html` utuh). Tulis nama file tepat di atas setiap blok kode (contoh: ### `index.html`)."
    : "\nATURAN STACK WAJIB: Patuhi stack target proyek (" + (project ? project.stack : "Custom") + "). Tulis nama file yang jelas tepat di atas setiap blok kode (contoh: ### `MainActivity.kt` atau ### `src/App.tsx`).";

  var modeInstructions = {
    planning:
      "MODE: ARCHITECTURE & ENGINEERING PLANNING.\n"
      + "- Analisis kebutuhan proyek, edge-case, keamanan, dan struktur file.\n"
      + "- Susun rencana implementasi bertahap yang ringkas, jelas, dan siap dieksekusi.",
    execute:
      "MODE: PRODUCTION CODE EXECUTION.\n"
      + "- Tulis kode LENGKAP, ringkas namun utuh, siap jalan, responsif, dan minim bug.\n"
      + "- DILARANG menulis placeholder seperti '// TODO', '// sisa kode sama', atau '...'.\n"
      + "- Pastikan SEMUA blok kode tertutup rapi dengan ``` dan JANGAN pernah menaruh triple backtick di dalam blok kode.\n"
      + "- Sertakan validasi input, error handling, dan keamanan (anti-XSS) secara otomatis.",
    debug:
      "MODE: DEEP DEBUGGING & ROOT-CAUSE FIX.\n"
      + "- Identifikasi akar masalah (root cause) secara presisi, lalu berikan perbaikan kode lengkap yang terverifikasi.\n"
      + "- Pastikan semua blok kode tertutup rapi dan sertakan langkah uji singkat."
  };

  var rules = codeStudioState.config.customRules ? ("\nAturan Coding Pengguna:\n" + codeStudioState.config.customRules) : "";
  var projCtx = project
    ? ("\nKonteks Proyek:\n- Nama: " + project.name + "\n- Stack: " + project.stack + (project.notes ? ("\n- Catatan: " + project.notes) : ""))
    : "";

  return (
    "Kamu adalah tim Principal Software Engineer di SolarMind Code Studio.\n"
    + "Standar Wajib: kode harus terverifikasi logis, bebas syntax error, lengkap sampai baris terakhir (tidak terpotong), dan minim bug.\n"
    + (modeInstructions[mode] || modeInstructions.execute)
    + stackRules
    + projCtx
    + rules
  );
}

function getCodeStudioWorkerRoles(mode, count) {
  var sets = {
    planning: [
      "Principal Software Architect — rancang struktur file dan batas modul terbaik.",
      "Data & State Systems Engineer — rancang skema data, kontrak API, dan alur state.",
      "Security & Edge-Case Reviewer — identifikasi potensi bug dan celah keamanan sejak awal.",
      "UX & Platform Specialist — pastikan responsivitas dan aksesibilitas optimal."
    ],
    execute: [
      "Lead Implementation Engineer — tulis implementasi kode utama yang lengkap, ringkas, dan siap jalan.",
      "Architecture & Performance Engineer — optimalkan struktur kode dan kelengkapan setiap file.",
      "QA & Security Auditor — verifikasi edge-case, null-safety, error handling, dan keamanan.",
      "UI/UX Polish Engineer — pastikan tata letak, responsivitas, dan konvensi platform rapi."
    ],
    debug: [
      "Root-Cause Debugger — lacak penyebab pasti bug langkah demi langkah.",
      "Edge-Case & Security Auditor — periksa efek samping, race condition, dan regresi.",
      "Patch Verification Engineer — susun perbaikan kode bersih yang terverifikasi.",
      "Testing Specialist — berikan skenario verifikasi agar bug tidak berulang."
    ]
  };
  return (sets[mode] || sets.execute).slice(0, Math.max(2, Math.min(4, count || 3)));
}

function setCodeStudioBusy(busy) {
  codeStudioState.isBusy = Boolean(busy);
  var sendBtn = document.getElementById("csSendBtn");
  var stopBtn = document.getElementById("csStopBtn");
  var inp = document.getElementById("csPromptInput");
  var box = document.getElementById("csComposerBox");
  if (sendBtn) sendBtn.style.display = busy ? "none" : "inline-flex";
  if (stopBtn) stopBtn.style.display = busy ? "inline-flex" : "none";
  if (inp) inp.disabled = busy;
  if (box) box.classList.toggle("is-busy-locked", Boolean(busy));
}

function stopCodeStudioGeneration() {
  if (codeStudioState.abortCtrl) {
    try { codeStudioState.abortCtrl.abort(); } catch (_) {}
  }
}

function isCodeStudioNearBottom() {
  var sc = document.getElementById("csScroll");
  if (!sc) return true;
  return (sc.scrollHeight - sc.scrollTop - sc.clientHeight) < 150;
}

async function streamCodeSynthesisIntoTurn(turn, turnIdx, payload, signal, isContinuation) {
  var synResp = await fetch("/api/synthesize", {
    method: "POST",
    headers: apiHeaders(),
    signal: signal,
    body: JSON.stringify(payload)
  });
  if (!synResp.ok || !synResp.body) {
    var errData = await synResp.json().catch(function() { return {}; });
    return { ok: false, error: errData.message || ("HTTP " + synResp.status) };
  }

  var reader = synResp.body.getReader();
  var decoder = new TextDecoder();
  var buf = "";
  var eventType = "message";
  var lastTick = 0;
  var receivedAny = false;
  var streamErrMsg = "";
  var contBufPrefix = "";
  var contChecked = !isContinuation;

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
          } else if (eventType === "error") {
            streamErrMsg = parsed.message || "Streaming synthesis error";
          } else if (parsed.delta) {
            receivedAny = true;
            var delta = parsed.delta;
            // If continuing inside an open fence, strip accidental repeated opening ```lang line
            if (!contChecked) {
              contBufPrefix += delta;
              if (contBufPrefix.indexOf("\n") !== -1 || contBufPrefix.length > 24) {
                delta = contBufPrefix.replace(/^\s*```[a-zA-Z0-9_+#.-]*\s*\n/, "");
                contBufPrefix = "";
                contChecked = true;
              } else {
                continue;
              }
            }
            turn.finalReply += delta;
            var now = Date.now();
            if (now - lastTick > 75) {
              lastTick = now;
              var bEl = document.getElementById("cs-turn-body-" + turnIdx);
              if (bEl && typeof renderMarkdown === "function") {
                var wasNearBottom = isCodeStudioNearBottom();
                // Pass isTransient = true so streaming NEVER pollutes state.codeBlockRegistry!
                bEl.innerHTML = renderMarkdown(sanitizeCodeMarkdown(turn.finalReply), turnIdx, true);
                if (wasNearBottom) {
                  var sc = document.getElementById("csScroll");
                  if (sc) sc.scrollTop = sc.scrollHeight;
                }
              }
            }
          }
        } catch (_) {}
      }
    }
  }
  if (!contChecked && contBufPrefix) {
    turn.finalReply += contBufPrefix.replace(/^\s*```[a-zA-Z0-9_+#.-]*\s*\n/, "");
  }
  return { ok: receivedAny, error: streamErrMsg };
}

async function sendCodeStudioPrompt() {
  if (codeStudioState.isBusy) return;
  loadCodeStudioData();
  var proj = getActiveCodeProject();
  if (!proj) return;
  var inp = document.getElementById("csPromptInput");
  var prompt = (inp ? inp.value : "").trim();
  if (!prompt && !codeStudioState.attachments.length) return;
  if (!prompt) prompt = state.lang === "en" ? "Analyze and work on the attached code/screenshot." : "Analisis dan bantu kerjakan file/screenshot kode terlampir ini.";

  var atts = codeStudioState.attachments.slice();
  codeStudioState.attachments = [];
  renderCodeStudioAttachments();
  if (inp) {
    inp.value = "";
    setCodeStudioComposerExpanded(false, false);
  }

  var images = [];
  var codeBlocks = [];
  for (var a = 0; a < atts.length; a++) {
    if (atts[a].kind === "image" && atts[a].dataUrl) images.push(atts[a].dataUrl);
    else if (atts[a].content) codeBlocks.push("=== File: " + atts[a].name + " ===\n```\n" + atts[a].content + "\n```");
  }

  var turn = {
    prompt: prompt,
    mode: codeStudioState.mode,
    reasoning: codeStudioState.reasoning,
    attachments: atts.map(function(x) { return { name: x.name, kind: x.kind }; }),
    stage: "workers",
    workers: [],
    critiqueText: "",
    critiqueModel: "",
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

    // 1. Plan strongest coding models automatically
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
        if (Array.isArray(planData.workers) && planData.workers.length) planned = planData.workers;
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

    // 2. Run coding workers in parallel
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
        wk.error = err.name === "AbortError" ? "Stopped" : (err.message || "Error");
      }
      renderCodeStudioThread(false);
    }));

    var validDrafts = turn.workers.filter(function(w) { return w.status === "done" && w.text; });
    if (validDrafts.length === 0) {
      var firstErr = (turn.workers[0] && turn.workers[0].error) ? (" (" + turn.workers[0].error + ")") : "";
      turn.error = (state.lang === "en"
        ? "All coding models failed to respond. Check your active API keys in Settings -> API Key."
        : "Semua model coding gagal merespons. Periksa API Key aktif di Pengaturan -> API Key.") + firstErr;
      turn.stage = "done";
    } else {
      // 3. Cross-verification pass (Peer Review) — exact worker.js contract!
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
              prompt: curText,
              reviewerIdx: 0,
              provider: "auto",
              model: "auto",
              inputCapability: images.length > 0 ? "vision" : "code",
              drafts: validDrafts.map(function(w) { return { provider: w.provider, usedModel: w.usedModel, role: w.role, text: w.text }; }),
              lang: state.lang,
              clientTimeContext: clientTimeCtx,
              temperature: codeStudioState.config.temperature,
              reasoningEffort: turn.reasoning
            }, kPay))
          });
          if (prResp.ok) {
            var prData = await prResp.json();
            var critBody = (prData && (prData.text || prData.critique)) || "";
            if (critBody) {
              var revModel = prData.reviewerModel || prData.usedModel || "Reviewer";
              critiques.push({ reviewerModel: revModel, text: critBody });
              turn.critiqueText = critBody;
              turn.critiqueModel = revModel;
              turn.verifiedPass = true;
            }
          }
        } catch (_) {}
      }

      // 4. Final Verified Code Synthesis (SSE Live Stream) — exact worker.js contract WITH `prompt`!
      turn.stage = "synthesizing";
      renderCodeStudioThread(true);
      var synPrompt = curText;
      if (historyMsgs.length > 1) {
        var ctxLines = [];
        for (var ci = 0; ci < historyMsgs.length - 1; ci++) {
          ctxLines.push((historyMsgs[ci].role === "user" ? "User: " : "Assistant: ") + String(historyMsgs[ci].content || "").slice(0, 2200));
        }
        synPrompt = "Konteks Giliran Sebelumnya:\n" + ctxLines.join("\n\n") + "\n\nPermintaan Aktif:\n" + curText;
      }

      var synRes = await streamCodeSynthesisIntoTurn(turn, turnIdx, Object.assign({
        mode: turn.verifiedPass ? "debate" : "council",
        prompt: synPrompt,
        images: images,
        inputCapability: images.length > 0 ? "vision" : "code",
        systemPrompt: sysPrompt,
        clientTimeContext: clientTimeCtx,
        lang: state.lang,
        temperature: codeStudioState.config.temperature,
        reasoningEffort: turn.reasoning,
        seamlessAutoContinue: true,
        synthesizerProvider: "auto",
        synthesizerModel: "auto",
        drafts: validDrafts.map(function(w) {
          return { provider: w.provider || "auto", usedModel: w.usedModel || w.requestedModel || "model", role: w.role || "Coding Specialist", text: w.text };
        }),
        critiques: critiques
      }, kPay), signal, false);

      // 5. Auto-continue if code fence was left unclosed (prevents truncated code blocks!)
      if (!signal.aborted && turn.finalReply && hasUnclosedCodeFence(turn.finalReply)) {
        turn.stage = "continuing";
        renderCodeStudioThread(false);
        var contMsgs = historyMsgs.concat([
          { role: "assistant", content: turn.finalReply.slice(-12000) },
          { role: "user", content: "Lanjutkan persis dari karakter terakhir yang terpotong tanpa mengulang kode atau pembuka ``` sebelumnya, dan tutup semua blok kode (```) hingga selesai tuntas." }
        ]);
        await streamCodeSynthesisIntoTurn(turn, turnIdx, Object.assign({
          mode: "fast",
          inputCapability: "code",
          messages: contMsgs,
          systemPrompt: sysPrompt,
          clientTimeContext: clientTimeCtx,
          lang: state.lang,
          temperature: codeStudioState.config.temperature,
          reasoningEffort: turn.reasoning,
          seamlessAutoContinue: true,
          synthesizerProvider: "auto",
          synthesizerModel: "auto"
        }, kPay), signal, true);
      }

      if (!turn.finalReply) {
        turn.finalReply = validDrafts[0].text;
        turn.synthModelUsed = (validDrafts[0].usedModel || "AI") + " (Fallback)";
        if (synRes && synRes.error) {
          showToast("Synthesis fallback: " + synRes.error);
        }
      }

      // Extract files from RAW finalReply BEFORE fence sanitization so filename hints are preserved!
      var extracted = extractCodeFilesFromMarkdown(turn.finalReply);
      if (extracted.length > 0) proj.files = extracted;
      turn.stage = "done";
    }
  } catch (err) {
    if (err.name === "AbortError") {
      turn.finalReply = (turn.finalReply ? turn.finalReply + "\n\n" : "") + (typeof t === "function" ? t("stoppedNote") : "_Stopped._");
    } else {
      turn.error = err.message || "Error";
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
  var modes = [
    { id: "planning", label: csT("csPlanning", "Planning") },
    { id: "execute", label: csT("csExecute", "Eksekusi") },
    { id: "debug", label: csT("csDebug", "Debugging") }
  ];
  for (var i = 0; i < modes.length; i++) {
    var mb = document.getElementById("csMode_" + modes[i].id);
    if (mb) {
      mb.textContent = modes[i].label;
      mb.classList.toggle("active", codeStudioState.mode === modes[i].id);
    }
  }
  var lvls = [
    { id: "low", key: "reasonLow", fb: "Rendah" },
    { id: "medium", key: "reasonMedium", fb: "Menengah" },
    { id: "high", key: "reasonHigh", fb: "Tinggi" },
    { id: "ultra", key: "reasonUltra", fb: "Ultra" }
  ];
  for (var j = 0; j < lvls.length; j++) {
    var rb = document.getElementById("csReason_" + lvls[j].id);
    if (rb) {
      rb.textContent = csT(lvls[j].key, lvls[j].fb);
      rb.classList.toggle("active", codeStudioState.reasoning === lvls[j].id);
    }
  }
  var inp = document.getElementById("csPromptInput");
  if (inp) {
    var ph = {
      planning: csT("csPhPlanning", "Jelaskan aplikasi/fitur yang ingin dirancang arsitekturnya..."),
      execute: csT("csPhExecute", "Jelaskan kode/aplikasi yang ingin dibangun secara lengkap..."),
      debug: csT("csPhDebug", "Tempel kode error, stack trace, atau jelaskan bug yang ingin diaudit...")
    };
    inp.placeholder = ph[codeStudioState.mode] || ph.execute;
  }
  var hint = document.querySelector(".cs-engine-hint");
  if (hint) hint.textContent = csT("csEngineHint", "Auto Multi-AI Coding • Terverifikasi • Minim Bug");
}

function renderCodeStudioThread(scrollBottom) {
  var thread = document.getElementById("csThread");
  if (!thread) return;
  var proj = getActiveCodeProject();
  if (!proj) return;

  // Reset shared registries cleanly before full render so code block indices & diffs stay exact!
  if (typeof state !== "undefined") {
    state.codeBlockRegistry = [];
    state.lastCodeByLang = {};
    state.mermaidRegistry = [];
  }

  if (!proj.turns || proj.turns.length === 0) {
    var starters = getCodeStudioStarters();
    var cardsHtml = "";
    for (var s = 0; s < starters.length; s++) {
      cardsHtml += '<button type="button" class="starter-card" onclick="applyCodeStudioStarterByIdx(' + s + ')">'
        + '<span class="starter-t">' + escapeHtml(starters[s].title) + '</span>'
        + '<span class="starter-d">' + escapeHtml(starters[s].desc) + '</span>'
        + '</button>';
    }

    thread.innerHTML =
      '<div class="cs-empty-hero">'
      + '<div class="cs-empty-badge">' + ICONS.code + '<span>' + escapeHtml(csT("csTitle", "Code Studio")) + '</span></div>'
      + '<h2>' + escapeHtml(proj.name) + '</h2>'
      + '<p>Stack: <strong>' + escapeHtml(proj.stack) + '</strong> &bull; ' + escapeHtml(csT("csHeroSub", "")) + '</p>'
      + '<div class="starter-grid">' + cardsHtml + '</div>'
      + '</div>';
    return;
  }

  var modeLabels = {
    planning: csT("csPlanning", "Planning"),
    execute: csT("csExecute", "Eksekusi"),
    debug: csT("csDebug", "Debugging")
  };
  var html = "";
  for (var i = 0; i < proj.turns.length; i++) {
    var tn = proj.turns[i];
    var mLbl = modeLabels[tn.mode] || modeLabels.execute;
    var isWorking = tn.stage && tn.stage !== "done";
    var statusTxt = tn.stage === "workers"
      ? (tn.workers.length + " AI Coding (" + mLbl + ")...")
      : (tn.stage === "verifying"
        ? (state.lang === "en" ? "Cross-verifying code across AI models..." : "Verifikasi silang anti-bug antar model coding...")
        : (tn.stage === "continuing"
          ? csT("csContinuing", "Melanjutkan kode yang terpotong...")
          : (tn.stage === "synthesizing"
            ? (state.lang === "en" ? "Synthesizing verified final code..." : "Menyusun kode final terverifikasi...")
            : (mLbl + (tn.synthModelUsed ? (" • " + tn.synthModelUsed) : "") + (tn.verifiedPass ? " • Verified" : "") + (tn.totalMs ? (" • " + (tn.totalMs / 1000).toFixed(1) + "s") : "")))));

    var workerChips = "";
    var traceRows = "";
    if (Array.isArray(tn.workers) && tn.workers.length > 0) {
      workerChips = '<div class="worker-chips">';
      for (var wi = 0; wi < tn.workers.length; wi++) {
        var wk = tn.workers[wi];
        var cls = wk.status === "done" ? "done" : (wk.status === "error" ? "fail" : "");
        var shortModel = (wk.usedModel || wk.requestedModel || "Auto").split("/").pop();
        workerChips += '<span class="worker-chip ' + cls + '" title="' + escapeHtml(wk.error || wk.role || shortModel) + '">' + escapeHtml(shortModel) + '</span>';
        traceRows += '<div class="cs-trace-item ' + cls + '">'
          + '<div class="cs-trace-head"><strong>' + escapeHtml(shortModel) + '</strong><span>' + escapeHtml((wk.provider || "auto").toUpperCase() + " • " + (wk.status === "done" ? "OK" : (wk.status === "error" ? "Error" : "Loading"))) + '</span></div>'
          + '<div class="cs-trace-role">' + escapeHtml(wk.role || "") + '</div>'
          + (wk.error ? ('<div class="cs-trace-err">' + escapeHtml(wk.error) + '</div>') : '')
          + '</div>';
      }
      workerChips += '</div>';
    }
    if (tn.critiqueText) {
      traceRows += '<div class="cs-trace-item done">'
        + '<div class="cs-trace-head"><strong>Peer-Review Audit (' + escapeHtml((tn.critiqueModel || "Reviewer").split("/").pop()) + ')</strong><span>Verified</span></div>'
        + '<div class="cs-trace-critique">' + escapeHtml(tn.critiqueText.slice(0, 900)) + '</div>'
        + '</div>';
    }

    var traceOpen = Boolean(codeStudioState.openTraceTurns[i]);
    var safeMd = sanitizeCodeMarkdown(tn.finalReply);
    var bodyHtml = tn.error
      ? ('<div class="cs-err-box">' + escapeHtml(tn.error) + '</div>')
      : (safeMd ? (typeof renderMarkdown === "function" ? renderMarkdown(safeMd, i, false) : escapeHtml(safeMd)) : '<div class="card-sub">...</div>');

    var attTags = "";
    if (Array.isArray(tn.attachments) && tn.attachments.length > 0) {
      attTags = '<div class="cs-turn-atts">';
      for (var ai = 0; ai < tn.attachments.length; ai++) {
        attTags += '<span class="cs-turn-att-pill">' + (tn.attachments[ai].kind === "image" ? ICONS.image : ICONS.code) + '<span>' + escapeHtml(tn.attachments[ai].name) + '</span></span>';
      }
      attTags += '</div>';
    }

    var actionsHtml = !isWorking
      ? ('<div class="msg-actions cs-turn-actions">'
        + (tn.finalReply ? '<button type="button" class="icon-action-btn" onclick="copyCodeStudioTurnReply(' + i + ')" title="' + escapeHtml(csT("csCopyReply", "Salin Jawaban")) + '" aria-label="' + escapeHtml(csT("csCopyReply", "Salin Jawaban")) + '">' + ICONS.copy + '</button>' : '')
        + '<button type="button" class="icon-action-btn" onclick="retryCodeStudioTurn(' + i + ')" title="' + escapeHtml(csT("csRetryTurn", "Ulangi")) + '" aria-label="' + escapeHtml(csT("csRetryTurn", "Ulangi")) + '">' + ICONS.refresh + '</button>'
        + '<button type="button" class="icon-action-btn" onclick="deleteCodeStudioTurn(' + i + ')" title="' + escapeHtml(csT("ttsPackDeleteBtn", "Hapus")) + '" aria-label="' + escapeHtml(csT("ttsPackDeleteBtn", "Hapus")) + '">' + ICONS.trash + '</button>'
        + '</div>')
      : '';

    html +=
      '<div class="turn-group">'
      + '<div class="msg-user-row">'
      +   '<div class="msg-user-bubble"><span class="cs-turn-mode-tag">' + escapeHtml(mLbl) + '</span> ' + escapeHtml(tn.prompt) + attTags + '</div>'
      + '</div>'
      + '<div class="msg-ai-row">'
      +   '<div class="ai-content-col">'
      +     '<div class="process-box">'
      +       '<button type="button" id="cs-trace-btn-' + i + '" class="process-toggle cs-process-btn" aria-expanded="' + (traceOpen ? "true" : "false") + '" onclick="toggleCodeStudioTrace(' + i + ')">'
      +         '<span class="process-left">' + (isWorking ? '<span class="spinner"></span>' : ICONS.code) + '<span>' + escapeHtml(statusTxt) + '</span></span>'
      +         (traceRows ? '<span class="cs-trace-chev">' + ICONS.chevDown + '</span>' : '')
      +       '</button>'
      +       workerChips
      +       (traceRows ? ('<div id="cs-trace-' + i + '" class="cs-trace-panel' + (traceOpen ? " open" : "") + '">' + traceRows + '</div>') : '')
      +     '</div>'
      +     '<div id="cs-turn-body-' + i + '" class="ai-final-body">' + bodyHtml + '</div>'
      +     actionsHtml
      +   '</div>'
      + '</div>'
      + '</div>';
  }
  thread.innerHTML = html;

  if (typeof renderPendingMermaid === "function" && typeof state !== "undefined" && state.mermaidRegistry && state.mermaidRegistry.length > 0) {
    renderPendingMermaid(0);
  }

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
    pHtml += '<button type="button" class="cs-proj-pill cs-proj-add" onclick="openNewCodeProjectModal(false)">' + ICONS.plus + '<span>' + escapeHtml(csT("csNewProj", "Proyek Baru")) + '</span></button>';
    bar.innerHTML = pHtml;
  }

  var metaEl = document.getElementById("csActiveProjectMeta");
  if (metaEl && proj) {
    var hasTurns = Array.isArray(proj.turns) && proj.turns.length > 0;
    metaEl.innerHTML =
      '<span class="cs-stack-badge">' + escapeHtml(proj.stack) + '</span>'
      + (hasTurns ? '<button type="button" class="btn btn-ghost btn-icon-sm" onclick="clearActiveCodeProjectTurns()" title="' + escapeHtml(csT("csClearProj", "Bersihkan Riwayat")) + '" aria-label="' + escapeHtml(csT("csClearProj", "Bersihkan Riwayat")) + '">' + ICONS.refresh + '</button>' : '')
      + '<button type="button" class="btn btn-ghost btn-icon-sm" onclick="openNewCodeProjectModal(true)" title="' + escapeHtml(csT("csEditProj", "Edit")) + '" aria-label="' + escapeHtml(csT("csEditProj", "Edit")) + '">' + ICONS.edit + '</button>'
      + '<button type="button" class="btn btn-ghost btn-icon-sm" onclick="deleteCodeProjectById(\'' + escapeHtml(proj.id) + '\')" title="' + escapeHtml(csT("csDelProj", "Hapus")) + '" aria-label="' + escapeHtml(csT("csDelProj", "Hapus")) + '">' + ICONS.trash + '</button>';
  }

  var filesBar = document.getElementById("csFilesBar");
  if (filesBar && proj) {
    if (Array.isArray(proj.files) && proj.files.length > 0) {
      var hasWeb = proj.files.some(function(f) { return f.lang === "html" || f.lang === "htm" || f.lang === "css" || f.lang === "js" || f.lang === "javascript" || f.lang === "svg"; });
      var fHtml = '<div class="cs-files-scroll">';
      fHtml += '<span class="cs-files-label">' + ICONS.code + '<span>' + escapeHtml(csT("csFilesLabel", "File Hasil")) + ' (' + proj.files.length + '):</span></span>';
      for (var fi = 0; fi < proj.files.length; fi++) {
        var f = proj.files[fi];
        fHtml += '<span class="cs-file-chip">'
          + '<strong>' + escapeHtml(f.name) + '</strong>'
          + '<button type="button" onclick="copyCodeStudioFile(' + fi + ')" title="Copy" aria-label="Copy ' + escapeHtml(f.name) + '">' + ICONS.copy + '</button>'
          + '<button type="button" onclick="downloadCodeStudioFile(' + fi + ')" title="Download" aria-label="Download ' + escapeHtml(f.name) + '">' + ICONS.download + '</button>'
          + '</span>';
      }
      fHtml += '</div>';
      if (hasWeb) {
        fHtml += '<div class="cs-files-actions">'
          + '<button type="button" class="btn btn-primary cs-preview-btn" onclick="previewCodeStudioWeb()">' + ICONS.play + '<span>' + escapeHtml(csT("csLivePreview", "Live Preview")) + '</span></button>'
          + '</div>';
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
  var expBtn = document.getElementById("csExpandInputBtn");
  if (expBtn && !expBtn.innerHTML) expBtn.innerHTML = codeStudioState.composerExpanded ? ICONS.minimize : ICONS.expand;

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
        + '<button type="button" onclick="deleteCodeProjectById(\'' + escapeHtml(p.id) + '\')" aria-label="Delete">' + ICONS.close + '</button>'
        + '</span>';
    }
    listEl.innerHTML = html || '<span class="card-sub">-</span>';
  }
}

function saveCodeStudioConfigFromSettings(silent) {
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
  if (!silent) showToast(csT("csSavedToast", "Pengaturan Code Studio disimpan!"));
}
