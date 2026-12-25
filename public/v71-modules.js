/**
 * ============================================================================
 * SolarMind Council v7.1 — Modular Extensions
 * - Complete 9-Language UI Coverage (ID/EN/ES/AR/ZH/JA/FR/DE/KO)
 * - Authentic Official Platform Logos (Unique SVG IDs)
 * - Settings Snapshot & True Cancel Rollback
 * - Inline Room Chat Rename (Sidebar & Topbar) + Hover Tooltip
 * - Encrypted D1 User API Keys Vault & Zero-Leakage User Isolation
 * - Owner/Admin Multi-User Management Panel (Temp Ban / Ban / Unban / Delete)
 * - Web Image Search Gallery + Direct Download Proxy
 * - Large Multimedia / ZIP / Office Ingestion (up to 100MB-200MB)
 * - Direct AI Document Output (PDF / DOCX / PPTX / XLSX) with Preview & Download
 * ============================================================================
 */

/* ============================================================================
   1. COMPLETE 9-LANGUAGE UI DICTIONARY EXTENSION (SYSTEM UI ONLY)
   ============================================================================ */
(function extendAllI18nPacks() {
  var extraId = {
    deleteChatTitle: "Hapus Percakapan?",
    deleteChatMsg: "Percakapan \"{title}\" akan dihapus permanen. Lanjutkan?",
    deleteChatConfirm: "Hapus",
    adminUsersTitle: "Kelola Akun Pengguna (Admin)",
    adminUsersSub: "Pantau seluruh akun terdaftar, lakukan Temp Ban, Ban permanen, Unban, Force Logout, atau Hapus akun.",
    adminUsersLoading: "Memuat daftar akun...",
    adminBanTitle: "Blokir / Tangguhkan Pengguna",
    adminBanDurLabel: "Durasi Pemblokiran",
    adminBanReasonLabel: "Alasan (Opsional)",
    adminBanSubmit: "Terapkan Blokir",
    docDownload: "Unduh File",
    docPreview: "Pratinjau",
    docGenerating: "Membuat file dokumen...",
    modelGrpCooldown: "Cooldown / Limit",
    modelGrpOk: "Aktif Terverifikasi (OK)",
    modelGrpReady: "Siap Pakai",
    ttsNoVoiceForLang: "Suara lokal bahasa Indonesia belum terpasang di OS/browser ini. Pasang paket suara Bahasa Indonesia di pengaturan sistem agar pelafalan tepat.",
    webImagesLabel: "Gambar dari Web:",
    inlineRenamePlaceholder: "Ketik nama percakapan lalu Enter..."
  };
  var extraEn = {
    deleteChatTitle: "Delete Conversation?",
    deleteChatMsg: "Conversation \"{title}\" will be deleted. Continue?",
    deleteChatConfirm: "Delete",
    adminUsersTitle: "Manage User Accounts (Admin)",
    adminUsersSub: "Inspect all registered accounts, apply Temp Ban, Permanent Ban, Unban, Force Logout, or Delete account.",
    adminUsersLoading: "Loading user accounts...",
    adminBanTitle: "Ban / Suspend User",
    adminBanDurLabel: "Ban Duration",
    adminBanReasonLabel: "Reason (Optional)",
    adminBanSubmit: "Apply Ban",
    docDownload: "Download File",
    docPreview: "Preview",
    docGenerating: "Generating document file...",
    modelGrpCooldown: "Cooldown / Rate Limited",
    modelGrpOk: "Verified Active (OK)",
    modelGrpReady: "Ready to Use",
    ttsNoVoiceForLang: "No voice matching this language is installed on your OS/browser. Install the language voice pack in system settings.",
    webImagesLabel: "Web Images:",
    inlineRenamePlaceholder: "Type chat title and press Enter..."
  };

  Object.assign(I18N.id, extraId);
  Object.assign(I18N.en, extraEn);

  var fullPacks = {
    es: {
      themeSectionTitle: "Colores del Tema y Apariencia", themeSectionSub: "Elige una plantilla o ajusta los colores Primary y Secondary con RGB.",
      presetColorsLabel: "Plantillas de Color", primaryColor: "Color Principal", secondaryColor: "Color Secundario",
      scaleSectionTitle: "Tamaño de Fuente y Densidad", scaleSectionSub: "Ajusta la escala del texto (90%–120%) y densidad de lectura.",
      fontScaleLabel: "Escala de Fuente", densityLabel: "Densidad de Interfaz", densityCompact: "Compacto", densityComfy: "Cómodo",
      densityHint: "Compacto muestra más líneas; Cómodo da más espacio.",
      folderSectionTitle: "Carpetas / Etiquetas de Proyecto", folderSectionSub: "Agrupa chats por proyecto. Sincronizado en todos los dispositivos.", addFolder: "Añadir Carpeta",
      userMemTitle: "Memoria Sobre Mí (Multi-Modelo)", userMemSub: "Tus datos personales se guardan en D1 y los entienden todos los modelos.", autoRememberLabel: "Recordar Automáticamente", addMemoryBtn: "Guardar Dato", clearAllMemBtn: "Borrar Toda la Memoria",
      personTitle: "Personalización de IA", personSub: "Ajusta tono, longitud, profundidad y contexto personal.", personTone: "Estilo", personLength: "Longitud", personDepth: "Profundidad", personFormat: "Formato Principal", personNickname: "Tu Apodo (Opcional)", personAbout: "Sobre Ti (Opcional)",
      sysSectionTitle: "System Prompt y Presets", sysSectionSub: "Usa presets integrados, guarda los tuyos o genera uno con IA.", choosePresetLabel: "Aplicar Preset", aiPresetLabel: "Generar Preset con IA", genAiBtn: "Generar", sysPromptLabel: "System Prompt Global Activo", saveAsPreset: "Guardar Preset",
      tplSectionTitle: "Plantillas de Prompt (\"/\")", tplSectionSub: "Escribe / en el chat para insertar plantillas.", tplCmdLabel: "Comando Corto", tplTitleLabel: "Título", addTemplate: "Añadir",
      workersLabel: "Equipo de Modelos IA y Sintetizador", workersHint: "Muestra modelos activos de tus API keys con rotación automática.", addModel: "Añadir", synthProvLabel: "Proveedor Sintetizador", synthLabel: "Modelo Sintetizador Final",
      tempLabel: "Temperatura IA (Precisión vs Creatividad)", reasoningHint: "Sincronizado con el selector de modo/modelo en el chat.",
      apiSectionTitle: "Claves API de Proveedores", openGuideShort: "Ver Guía de Setup", apiKeyHint: "Añade hasta 10 claves API por plataforma; guardadas cifradas en D1.",
      healthTitle: "Prueba de Salud y Latencia", healthSub: "Comprueba el estado y velocidad de los modelos activos.", healthIdleHint: "Haz clic en \"Probar Modelos\" para verificar disponibilidad.",
      cooldownTitle: "Estado de Cooldown y Recuperación (D1)", cooldownSub: "Modelos con límite 429 descansan temporalmente.", resetAllCooldown: "Restablecer Cooldowns", cooldownEmpty: "Sin registros de cooldown.",
      curPwdLabel: "Contraseña Actual", newPwdLabel: "Nueva Contraseña (mín. 6)", changePwdBtn: "Cambiar Contraseña", regenRecBtn: "Nuevo Código de Recuperación",
      dataSectionTitle: "Base de Datos y Portabilidad", backupJson: "Respaldo (.json)", restoreJson: "Restaurar", migrateBtn: "Migrar Chats Locales a D1",
      unsavedChanges: "Cambios sin guardar", renameChatTitle: "Renombrar Conversación", assignFolderTitle: "Elegir Carpeta",
      memoryModalTitle: "Memoria de Contexto Largo", memoryModalDesc: "Resumen automático para mantener el contexto inicial.", memoryRefreshBtn: "Resumir de Nuevo",
      deleteChatTitle: "¿Eliminar Conversación?", deleteChatMsg: "Se eliminará \"{title}\". ¿Continuar?", deleteChatConfirm: "Eliminar",
      adminUsersTitle: "Gestionar Usuarios (Admin)", adminUsersSub: "Supervisa cuentas, aplica bloqueo temporal/permanente, desbloqueo o eliminación.", adminUsersLoading: "Cargando usuarios...",
      adminBanTitle: "Bloquear Usuario", adminBanDurLabel: "Duración", adminBanReasonLabel: "Motivo (Opcional)", adminBanSubmit: "Aplicar Bloqueo",
      docDownload: "Descargar Archivo", docPreview: "Vista Previa", docGenerating: "Generando documento...",
      modelGrpCooldown: "En Cooldown / Límite", modelGrpOk: "Activo Verificado (OK)", modelGrpReady: "Listo para Usar",
      webImagesLabel: "Imágenes Web:", inlineRenamePlaceholder: "Escribe el título y pulsa Enter...",
      modeSmartDesc: "Ahorra cuota: simple -> 1 IA, complejo -> 3+ IA", modeCouncilDesc: "3 IAs en paralelo + 1 sintetizador", modeDebateDesc: "3+ IAs revisan y critican borradores", modeDeepDesc: "4–6 modelos profundos", modeFastDesc: "1 modelo rápido adaptado a tu entrada",
      setupWarn: "No hay API key activa. Configúrala en Ajustes -> Conexiones.", setupBtn: "Configurar",
      backToChat: "Volver", goToSettings: "Abrir Ajustes API", guidePageTitle: "Guía de Configuración API", guidePageSub: "Pasos para obtener claves API 100% gratuitas.",
      authNameLabel: "Nombre (Opcional)", authRecoveryLabel: "Código de Recuperación", authNewPasswordLabel: "Nueva Contraseña", authConfirmLabel: "Confirmar Contraseña",
      ttsNoVoiceForLang: "No hay voz en español instalada en este dispositivo/navegador."
    },
    ar: {
      themeSectionTitle: "ألوان السمة والمظهر", themeSectionSub: "اختر قالباً أو خصص الألوان الأساسية والثانوية.",
      presetColorsLabel: "قوالب الألوان", primaryColor: "اللون الأساسي", secondaryColor: "اللون الثانوي",
      scaleSectionTitle: "حجم الخط وكثافة الواجهة", scaleSectionSub: "اضبط حجم النص (90%–120%) وكثافة القراءة.",
      fontScaleLabel: "مقياس الخط", densityLabel: "كثافة الواجهة", densityCompact: "مضغوط", densityComfy: "مريح",
      folderSectionTitle: "مجلدات المشاريع", folderSectionSub: "نظّم المحادثات حسب المشروع.", addFolder: "إضافة مجلد",
      userMemTitle: "الذاكرة الشخصية (عبر كل النماذج)", userMemSub: "يتم حفظ حقائقك في D1 وتفهمها جميع النماذج.", autoRememberLabel: "تذكر تلقائي", addMemoryBtn: "حفظ", clearAllMemBtn: "مسح الذاكرة",
      personTitle: "تخصيص الذكاء الاصطناعي", personSub: "خصص الأسلوب والطول والعمق.", personTone: "الأسلوب", personLength: "الطول", personDepth: "العمق", personFormat: "التنسيق", personNickname: "اللقب", personAbout: "نبذة عنك",
      sysSectionTitle: "التعليمات النظامية والقوالب", choosePresetLabel: "تطبيق قالب", aiPresetLabel: "إنشاء قالب بالذكاء الاصطناعي", genAiBtn: "توليد", sysPromptLabel: "التعليمات النشطة", saveAsPreset: "حفظ القالب",
      tplSectionTitle: "قوالب الأوامر (\"/\")", tplCmdLabel: "الأمر", tplTitleLabel: "العنوان", addTemplate: "إضافة",
      workersLabel: "فريق النماذج والمنسّق النهائي", addModel: "إضافة", synthProvLabel: "مزود المنسّق", synthLabel: "نموذج المنسّق النهائي",
      tempLabel: "حرارة النموذج (الدقة مقابل الإبداع)", reasoningHint: "متزامن مع قائمة اختيار الوضع في المحادثة.",
      apiSectionTitle: "مفاتيح API للمزودين", openGuideShort: "دليل الإعداد", apiKeyHint: "أضف حتى 10 مفاتيح لكل منصة؛ محفوظة ومشفرة في D1.",
      healthTitle: "فحص صحة وسرعة النماذج", healthIdleHint: "انقر لفحص حالة النماذج النشطة.",
      cooldownTitle: "حالة التهدئة والاستعادة (D1)", resetAllCooldown: "إعادة تعيين الكل", cooldownEmpty: "لا توجد سجلات تهدئة.",
      curPwdLabel: "كلمة المرور الحالية", newPwdLabel: "كلمة المرور الجديدة", changePwdBtn: "تغيير كلمة المرور", regenRecBtn: "إنشاء رمز استرداد جديد",
      dataSectionTitle: "قاعدة البيانات والنسخ الاحتياطي", backupJson: "نسخ احتياطي (.json)", restoreJson: "استعادة",
      unsavedChanges: "تغييرات غير محفوظة", renameChatTitle: "إعادة تسمية المحادثة", assignFolderTitle: "اختر مجلداً",
      deleteChatTitle: "حذف المحادثة؟", deleteChatMsg: "سيتم حذف \"{title}\". هل تريد المتابعة؟", deleteChatConfirm: "حذف",
      adminUsersTitle: "إدارة حسابات المستخدمين (مسؤول)", adminUsersSub: "إدارة الحسابات: حظر مؤقت، حظر دائم، إلغاء الحظر، أو حذف الحساب.", adminUsersLoading: "جارٍ التحميل...",
      adminBanTitle: "حظر مستخدم", adminBanDurLabel: "المدة", adminBanReasonLabel: "السبب (اختياري)", adminBanSubmit: "تطبيق الحظر",
      docDownload: "تنزيل الملف", docPreview: "معاينة", docGenerating: "جارٍ إنشاء المستند...",
      modelGrpCooldown: "في التهدئة / الحد", modelGrpOk: "نشط وموثّق (OK)", modelGrpReady: "جاهز للاستخدام",
      webImagesLabel: "صور الويب:", inlineRenamePlaceholder: "اكتب العنوان واضغط Enter...",
      authNameLabel: "الاسم (اختياري)", authRecoveryLabel: "رمز الاسترداد", authNewPasswordLabel: "كلمة المرور الجديدة", authConfirmLabel: "تأكيد كلمة المرور",
      ttsNoVoiceForLang: "لا يوجد صوت عربي مثبت في هذا النظام."
    },
    zh: {
      themeSectionTitle: "主题颜色与外观", themeSectionSub: "选择配色预设或自定义主色和辅色。",
      presetColorsLabel: "配色模板", primaryColor: "主色", secondaryColor: "辅色",
      scaleSectionTitle: "字体大小与界面密度", fontScaleLabel: "字体比例", densityLabel: "界面密度", densityCompact: "紧凑", densityComfy: "舒适",
      folderSectionTitle: "项目文件夹 / 标签", addFolder: "添加文件夹",
      userMemTitle: "个人记忆（跨所有模型）", autoRememberLabel: "自动记忆", addMemoryBtn: "保存", clearAllMemBtn: "清空记忆",
      personTitle: "AI 个性化", personTone: "语气风格", personLength: "回复长度", personDepth: "专业深度", personFormat: "输出格式", personNickname: "称呼", personAbout: "个人简介",
      sysSectionTitle: "系统提示词与预设", choosePresetLabel: "应用预设", aiPresetLabel: "AI 自动生成预设", genAiBtn: "生成", sysPromptLabel: "全局系统提示词", saveAsPreset: "保存预设",
      tplSectionTitle: "快捷指令模板 (\"/\")", addTemplate: "添加",
      workersLabel: "AI 模型团队与综合器", addModel: "添加", synthProvLabel: "综合器平台", synthLabel: "最终综合模型",
      tempLabel: "AI 温度（严谨 vs 创意）", reasoningHint: "与聊天中的模式/模型选择器双向同步。",
      apiSectionTitle: "平台 API 密钥", openGuideShort: "查看配置指南", apiKeyHint: "每个平台最多 10 个密钥，加密保存在 Cloudflare D1 中。",
      healthTitle: "模型健康与延迟检测", cooldownTitle: "冷却状态与恢复 (D1)", resetAllCooldown: "重置全部冷却",
      curPwdLabel: "当前密码", newPwdLabel: "新密码（至少6位）", changePwdBtn: "修改密码", regenRecBtn: "重新生成恢复码",
      dataSectionTitle: "数据库与备份", backupJson: "导出备份 (.json)", restoreJson: "恢复备份",
      unsavedChanges: "有未保存的更改", renameChatTitle: "重命名对话", assignFolderTitle: "选择文件夹",
      deleteChatTitle: "删除此对话？", deleteChatMsg: "将永久删除“{title}”，确定继续？", deleteChatConfirm: "删除",
      adminUsersTitle: "用户账号管理（管理员）", adminUsersSub: "查看所有用户，支持临时封禁、永久封禁、解封、强制登出或删除账号。", adminUsersLoading: "正在加载用户...",
      adminBanTitle: "封禁 / 暂停用户", adminBanDurLabel: "封禁时长", adminBanReasonLabel: "原因（可选）", adminBanSubmit: "确认封禁",
      docDownload: "下载文件", docPreview: "预览", docGenerating: "正在生成文档...",
      modelGrpCooldown: "冷却 / 限流中", modelGrpOk: "已验证可用 (OK)", modelGrpReady: "就绪",
      webImagesLabel: "网页图片：", inlineRenamePlaceholder: "输入标题后按 Enter...",
      authNameLabel: "昵称（可选）", authRecoveryLabel: "恢复码", authNewPasswordLabel: "新密码", authConfirmLabel: "确认密码",
      ttsNoVoiceForLang: "系统未安装中文离线语音包。"
    },
    ja: {
      themeSectionTitle: "テーマカラーと外観", presetColorsLabel: "カラーテンプレート", primaryColor: "メインカラー", secondaryColor: "サブカラー",
      scaleSectionTitle: "フォントサイズと表示密度", fontScaleLabel: "文字サイズ", densityLabel: "UI密度", densityCompact: "コンパクト", densityComfy: "標準",
      folderSectionTitle: "プロジェクトフォルダ", addFolder: "フォルダ追加",
      userMemTitle: "パーソナルメモリ（全モデル共通）", autoRememberLabel: "自動記憶", addMemoryBtn: "保存", clearAllMemBtn: "すべて削除",
      personTitle: "AIパーソナライズ", personTone: "口調", personLength: "長さ", personDepth: "専門性", personFormat: "出力形式", personNickname: "呼び名", personAbout: "プロフィール",
      sysSectionTitle: "システムプロンプトとプリセット", choosePresetLabel: "プリセット適用", aiPresetLabel: "AIで自動作成", genAiBtn: "生成", sysPromptLabel: "有効なシステムプロンプト", saveAsPreset: "保存",
      tplSectionTitle: "プロンプトテンプレート (\"/\")", addTemplate: "追加",
      workersLabel: "AIモデルチームと統合モデル", addModel: "追加", synthProvLabel: "統合プラットフォーム", synthLabel: "最終統合モデル",
      tempLabel: "Temperature（正確性 vs 創造性）", reasoningHint: "チャット内のモデル選択と双方向同期されます。",
      apiSectionTitle: "APIキー設定", openGuideShort: "ガイドを見る", apiKeyHint: "各プラットフォーム最大10キー対応、D1に暗号化保存されます。",
      healthTitle: "モデルヘルス＆遅延チェック", cooldownTitle: "クールダウン状態 (D1)", resetAllCooldown: "すべてリセット",
      curPwdLabel: "現在のパスワード", newPwdLabel: "新しいパスワード", changePwdBtn: "パスワード変更", regenRecBtn: "リカバリーコード再発行",
      dataSectionTitle: "データベースとバックアップ", backupJson: "バックアップ (.json)", restoreJson: "復元",
      unsavedChanges: "未保存の変更があります", renameChatTitle: "チャット名を変更", assignFolderTitle: "フォルダ選択",
      deleteChatTitle: "チャットを削除しますか？", deleteChatMsg: "「{title}」を削除します。よろしいですか？", deleteChatConfirm: "削除",
      adminUsersTitle: "ユーザー管理（管理者）", adminUsersSub: "登録アカウントの一覧、一時停止・永久BAN・解除・削除を管理します。", adminUsersLoading: "読み込み中...",
      adminBanTitle: "ユーザーを停止 / BAN", adminBanDurLabel: "期間", adminBanReasonLabel: "理由（任意）", adminBanSubmit: "適用",
      docDownload: "ダウンロード", docPreview: "プレビュー", docGenerating: "ドキュメント作成中...",
      modelGrpCooldown: "クールダウン / 制限中", modelGrpOk: "動作確認済み (OK)", modelGrpReady: "利用可能",
      webImagesLabel: "Web画像:", inlineRenamePlaceholder: "タイトルを入力してEnter...",
      authNameLabel: "表示名（任意）", authRecoveryLabel: "リカバリーコード", authNewPasswordLabel: "新しいパスワード", authConfirmLabel: "パスワード確認",
      ttsNoVoiceForLang: "日本語の音声パックが端末にインストールされていません。"
    },
    fr: {
      themeSectionTitle: "Couleurs et Apparence", presetColorsLabel: "Thèmes", primaryColor: "Couleur Principale", secondaryColor: "Couleur Secondaire",
      scaleSectionTitle: "Taille de Police et Densité", fontScaleLabel: "Échelle", densityLabel: "Densité", densityCompact: "Compact", densityComfy: "Confortable",
      folderSectionTitle: "Dossiers de Projet", addFolder: "Ajouter", userMemTitle: "Mémoire Personnelle", autoRememberLabel: "Mémoriser Auto", addMemoryBtn: "Enregistrer", clearAllMemBtn: "Tout effacer",
      personTitle: "Personnalisation IA", apiSectionTitle: "Clés API", healthTitle: "Santé des Modèles", cooldownTitle: "Cooldown des Modèles (D1)", resetAllCooldown: "Tout Réinitialiser",
      curPwdLabel: "Mot de passe actuel", newPwdLabel: "Nouveau mot de passe", changePwdBtn: "Changer", regenRecBtn: "Nouveau Code",
      dataSectionTitle: "Données et Sauvegarde", backupJson: "Exporter (.json)", restoreJson: "Importer",
      unsavedChanges: "Modifications non enregistrées", renameChatTitle: "Renommer", assignFolderTitle: "Choisir Dossier",
      deleteChatTitle: "Supprimer la conversation ?", deleteChatMsg: "Supprimer \"{title}\" ? Continuer ?", deleteChatConfirm: "Supprimer",
      adminUsersTitle: "Gestion des Utilisateurs (Admin)", adminUsersSub: "Bannir temporairement/définitivement, débannir ou supprimer des comptes.", adminUsersLoading: "Chargement...",
      adminBanTitle: "Bannir Utilisateur", adminBanDurLabel: "Durée", adminBanReasonLabel: "Raison", adminBanSubmit: "Bannir",
      docDownload: "Télécharger", docPreview: "Aperçu", docGenerating: "Génération du document...",
      modelGrpCooldown: "Cooldown / Limité", modelGrpOk: "Actif Vérifié (OK)", modelGrpReady: "Prêt",
      webImagesLabel: "Images Web :", inlineRenamePlaceholder: "Entrez le titre puis Entrée..."
    },
    de: {
      themeSectionTitle: "Farben & Erscheinungsbild", presetColorsLabel: "Farbvorlagen", primaryColor: "Primärfarbe", secondaryColor: "Sekundärfarbe",
      scaleSectionTitle: "Schriftgröße & Dichte", fontScaleLabel: "Schriftgröße", densityLabel: "Dichte", densityCompact: "Kompakt", densityComfy: "Komfortabel",
      folderSectionTitle: "Projektordner", addFolder: "Hinzufügen", userMemTitle: "Persönlicher Speicher", autoRememberLabel: "Auto-Merken", addMemoryBtn: "Speichern", clearAllMemBtn: "Alles löschen",
      personTitle: "KI-Personalisierung", apiSectionTitle: "API-Schlüssel", healthTitle: "Modell-Check", cooldownTitle: "Cooldown-Status (D1)", resetAllCooldown: "Alle zurücksetzen",
      curPwdLabel: "Aktuelles Passwort", newPwdLabel: "Neues Passwort", changePwdBtn: "Ändern", regenRecBtn: "Neuer Code",
      dataSectionTitle: "Daten & Backup", backupJson: "Backup (.json)", restoreJson: "Wiederherstellen",
      unsavedChanges: "Ungespeicherte Änderungen", renameChatTitle: "Umbenennen", assignFolderTitle: "Ordner wählen",
      deleteChatTitle: "Chat löschen?", deleteChatMsg: "\"{title}\" dauerhaft löschen?", deleteChatConfirm: "Löschen",
      adminUsersTitle: "Benutzerverwaltung (Admin)", adminUsersSub: "Konten verwalten: Temp-Ban, Dauerhaft sperren, Entsperren oder Löschen.", adminUsersLoading: "Wird geladen...",
      adminBanTitle: "Benutzer sperren", adminBanDurLabel: "Dauer", adminBanReasonLabel: "Grund", adminBanSubmit: "Sperren",
      docDownload: "Herunterladen", docPreview: "Vorschau", docGenerating: "Dokument wird erstellt...",
      modelGrpCooldown: "Cooldown / Limit", modelGrpOk: "Verifiziert Aktiv (OK)", modelGrpReady: "Bereit",
      webImagesLabel: "Web-Bilder:", inlineRenamePlaceholder: "Titel eingeben + Enter..."
    },
    ko: {
      themeSectionTitle: "테마 색상 및 외관", presetColorsLabel: "색상 프리셋", primaryColor: "기본 색상", secondaryColor: "보조 색상",
      scaleSectionTitle: "글꼴 크기 및 밀도", fontScaleLabel: "글꼴 비율", densityLabel: "UI 밀도", densityCompact: "컴팩트", densityComfy: "편안함",
      folderSectionTitle: "프로젝트 폴더", addFolder: "폴더 추가", userMemTitle: "개인 메모리 (모든 모델)", autoRememberLabel: "자동 기억", addMemoryBtn: "저장", clearAllMemBtn: "전체 삭제",
      personTitle: "AI 개인화", apiSectionTitle: "API 키 설정", healthTitle: "모델 상태 및 속도 테스트", cooldownTitle: "쿨다운 상태 (D1)", resetAllCooldown: "모두 초기화",
      curPwdLabel: "현재 비밀번호", newPwdLabel: "새 비밀번호", changePwdBtn: "비밀번호 변경", regenRecBtn: "복구 코드 재발급",
      dataSectionTitle: "데이터 및 백업", backupJson: "백업 (.json)", restoreJson: "복원",
      unsavedChanges: "저장되지 않은 변경 사항", renameChatTitle: "대화 이름 변경", assignFolderTitle: "폴더 선택",
      deleteChatTitle: "대화를 삭제할까요?", deleteChatMsg: "\"{title}\" 대화를 삭제합니다. 계속할까요?", deleteChatConfirm: "삭제",
      adminUsersTitle: "사용자 계정 관리 (관리자)", adminUsersSub: "가입 계정 조회, 임시 정지, 영구 차단, 차단 해제 및 삭제를 관리합니다.", adminUsersLoading: "불러오는 중...",
      adminBanTitle: "사용자 차단", adminBanDurLabel: "차단 기간", adminBanReasonLabel: "사유 (선택)", adminBanSubmit: "차단 적용",
      docDownload: "파일 다운로드", docPreview: "미리보기", docGenerating: "문서 생성 중...",
      modelGrpCooldown: "쿨다운 / 제한됨", modelGrpOk: "정상 작동 확인 (OK)", modelGrpReady: "준비됨",
      webImagesLabel: "웹 이미지:", inlineRenamePlaceholder: "제목을 입력하고 Enter..."
    }
  };

  for (var code in fullPacks) {
    if (I18N[code]) Object.assign(I18N[code], fullPacks[code]);
  }
})();

/* ============================================================================
   2. AUTHENTIC OFFICIAL PLATFORM LOGOS (WITH UNIQUE SVG IDS & OFFICIAL FAVICONS)
   ============================================================================ */
var _platLogoSeq = 0;

function getPlatformBadgeHtml(prov, small) {
  var p = String(prov || "").toLowerCase();
  var uid = ++_platLogoSeq;
  var cls = small ? "plat-logo-badge sm" : "plat-logo-badge";
  var domainMap = {
    groq: "groq.com",
    gemini: "aistudio.google.com",
    openrouter: "openrouter.ai",
    nvidia: "nvidia.com",
    cloudflare: "cloudflare.com"
  };
  var titleMap = {
    groq: "Groq",
    gemini: "Google AI Studio (Gemini)",
    openrouter: "OpenRouter",
    nvidia: "NVIDIA NIM",
    cloudflare: "Cloudflare"
  };
  // Official vector brandmark fallbacks (each with unique gradient ID so never black/blank!)
  var svgFallback = {
    groq: '<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><rect width="32" height="32" rx="7" fill="#F55036"/><path d="M16 7a9 9 0 1 0 9 9v-2h-7.5v3.4h4.1A5.4 5.4 0 1 1 19.8 11l2.4-2.5A8.9 8.9 0 0 0 16 7z" fill="#fff"/></svg>',
    gemini: '<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="gemG_' + uid + '" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#4285F4"/><stop offset="50%" stop-color="#9B72CB"/><stop offset="100%" stop-color="#D96570"/></linearGradient></defs><path d="M16 2C16.9 10.2 21.8 15.1 30 16C21.8 16.9 16.9 21.8 16 30C15.1 21.8 10.2 16.9 2 16C10.2 15.1 15.1 10.2 16 2Z" fill="url(#gemG_' + uid + ')"/></svg>',
    openrouter: '<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><rect width="32" height="32" rx="7" fill="#6466F1"/><path d="M8 16h5l4-6h5M13 16l4 6h5" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><polyline points="20 7.5 23.5 10 20 12.5" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none"/><polyline points="20 19.5 23.5 22 20 24.5" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
    nvidia: '<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><rect width="32" height="32" rx="7" fill="#76B900"/><path d="M5.5 16.3c2.8-5.1 7.6-7.7 13.4-6.7 3.5.6 6.4 2.7 7.6 6.1-2.2 4.4-6.7 7.1-12.1 6.7-3.6-.3-6.6-2.1-8.9-6.1zm9.2-3.2c-2.5.3-4.4 1.6-5.6 3.3 1.8 1.9 4.1 2.9 6.6 2.8 3-.2 5.2-1.5 6.5-3.7-1.1-1.8-3.6-2.8-7.5-2.4z" fill="#fff"/></svg>',
    cloudflare: '<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><rect width="32" height="32" rx="7" fill="#F38020"/><path d="M23.5 22H9.2a3.7 3.7 0 0 1-.5-7.4 5.9 5.9 0 0 1 11.4-1.5 4.4 4.4 0 0 1 3.4 8.9z" fill="#fff"/></svg>'
  };
  var dom = domainMap[p];
  if (!dom) return "";
  var officialUrl = "https://www.google.com/s2/favicons?domain=" + encodeURIComponent(dom) + "&sz=64";
  // For Gemini, the crisp official 4-point star vector with unique gradient ID always looks ultra-sharp on any theme;
  // For other platforms, load their genuine official site logo with crisp vector fallback!
  if (p === "gemini") {
    return '<span class="' + cls + '" title="' + titleMap[p] + '">' + svgFallback.gemini + '</span>';
  }
  return '<span class="' + cls + '" title="' + (titleMap[p] || p) + '">'
    + '<img src="' + officialUrl + '" alt="' + escapeHtml(titleMap[p] || p) + '" loading="lazy" onerror="this.style.display=\'none\';if(this.nextElementSibling)this.nextElementSibling.style.display=\'block\';" />'
    + '<span style="display:none;width:100%;height:100%">' + (svgFallback[p] || "") + '</span>'
    + '</span>';
}

/* ============================================================================
   3. SETTINGS SNAPSHOT & TRUE CANCEL ROLLBACK (ITEM 16)
   ============================================================================ */
var _settingsSnapshot = null;

function captureSettingsSnapshot() {
  _settingsSnapshot = {
    theme: state.theme,
    themeExplicit: Boolean(state.themeExplicit),
    themeColors: JSON.parse(JSON.stringify(state.themeColors || { primary: "#f59e0b", secondary: "#0d9488" })),
    surfaceStyle: state.surfaceStyle || "solid",
    glassBlur: Number(state.glassBlur) || 16,
    glassMesh: Boolean(state.glassMesh),
    reduceTransparency: Boolean(state.reduceTransparency),
    uiScale: state.uiScale,
    uiDensity: state.uiDensity,
    folders: JSON.parse(JSON.stringify(state.folders || [])),
    workers: JSON.parse(JSON.stringify(state.workers || [])),
    synthProv: state.synthProv,
    synthModel: state.synthModel,
    temperature: state.temperature,
    reasoningEffort: state.reasoningEffort,
    systemPrompt: state.systemPrompt,
    personalization: JSON.parse(JSON.stringify(state.personalization || {})),
    customPresets: JSON.parse(JSON.stringify(state.customPresets || [])),
    promptTemplates: JSON.parse(JSON.stringify(state.promptTemplates || [])),
    apiKeyAccounts: JSON.parse(JSON.stringify(state.apiKeyAccounts || {}))
  };
}

function restoreSettingsSnapshot() {
  if (!_settingsSnapshot) return;
  state.theme = _settingsSnapshot.theme;
  state.themeExplicit = _settingsSnapshot.themeExplicit;
  state.themeColors = JSON.parse(JSON.stringify(_settingsSnapshot.themeColors));
  state.surfaceStyle = _settingsSnapshot.surfaceStyle || "solid";
  state.glassBlur = Number(_settingsSnapshot.glassBlur) || 16;
  state.glassMesh = Boolean(_settingsSnapshot.glassMesh);
  state.reduceTransparency = Boolean(_settingsSnapshot.reduceTransparency);
  state.uiScale = _settingsSnapshot.uiScale;
  state.uiDensity = _settingsSnapshot.uiDensity;
  state.folders = JSON.parse(JSON.stringify(_settingsSnapshot.folders));
  state.workers = JSON.parse(JSON.stringify(_settingsSnapshot.workers));
  state.synthProv = _settingsSnapshot.synthProv;
  state.synthModel = _settingsSnapshot.synthModel;
  state.temperature = _settingsSnapshot.temperature;
  state.reasoningEffort = _settingsSnapshot.reasoningEffort;
  state.systemPrompt = _settingsSnapshot.systemPrompt;
  state.personalization = JSON.parse(JSON.stringify(_settingsSnapshot.personalization));
  state.customPresets = JSON.parse(JSON.stringify(_settingsSnapshot.customPresets));
  state.promptTemplates = JSON.parse(JSON.stringify(_settingsSnapshot.promptTemplates));
  state.draftKeyAccounts = JSON.parse(JSON.stringify(_settingsSnapshot.apiKeyAccounts));

  if (typeof applySurfaceStyle === "function") applySurfaceStyle();
  applyTheme();
  applyThemeColors();
  applyUiScaleAndDensity();
  syncTempUI();
  syncReasoningUI();
  renderHistory();
  renderModeSelector();
  setSettingsDirty(false);
  _settingsSnapshot = null;
}

function cancelSettingsChanges() {
  restoreSettingsSnapshot();
  navigateTo("chat", null, true);
}

/* ============================================================================
   4. INLINE CHAT ROOM RENAME (SIDEBAR & TOPBAR) + HOVER TOOLTIP (ITEMS 5, 21, 23)
   ============================================================================ */
var _inlineRenameChatId = null;
var _topbarInlineEditing = false;

function startInlineSidebarRename(e, idx) {
  if (e) e.stopPropagation();
  closeAllMenus();
  hideChatHoverTooltip();
  var chat = state.chats[idx];
  if (!chat) return;
  _inlineRenameChatId = chat.id;
  renderHistory();
  setTimeout(function() {
    var inp = document.getElementById("inlineSidebarRenameInput");
    if (inp) {
      inp.focus();
      inp.select();
    }
  }, 20);
}

async function finishInlineSidebarRename(chatId, cancelOnly) {
  if (_inlineRenameChatId !== chatId) return;
  var inp = document.getElementById("inlineSidebarRenameInput");
  var newTitle = inp ? inp.value.trim() : "";
  _inlineRenameChatId = null;

  if (!cancelOnly && newTitle) {
    await applyChatRenameDirect(chatId, newTitle);
  } else {
    renderHistory();
  }
}

function handleInlineSidebarRenameKey(e, chatId) {
  e.stopPropagation();
  if (e.key === "Enter") {
    e.preventDefault();
    finishInlineSidebarRename(chatId, false);
  } else if (e.key === "Escape") {
    e.preventDefault();
    finishInlineSidebarRename(chatId, true);
  }
}

function startTopbarInlineRename() {
  closeAllMenus();
  var chat = getActiveChat();
  var wrap = document.getElementById("topbarTitleWrap");
  if (!chat || !wrap || _topbarInlineEditing) return;
  _topbarInlineEditing = true;
  document.body.classList.add("mobile-renaming-title");

  wrap.innerHTML = '<input id="topbarInlineRenameInput" class="topbar-rename-input" type="text" maxlength="120" value="'
    + escapeHtml(chat.title) + '" placeholder="' + escapeHtml(t("inlineRenamePlaceholder"))
    + '" onkeydown="handleTopbarInlineRenameKey(event)" onblur="finishTopbarInlineRename(false)" />';

  var inp = document.getElementById("topbarInlineRenameInput");
  if (inp) {
    inp.focus();
    inp.select();
  }
}

function handleTopbarInlineRenameKey(e) {
  e.stopPropagation();
  if (e.key === "Enter") {
    e.preventDefault();
    finishTopbarInlineRename(false);
  } else if (e.key === "Escape") {
    e.preventDefault();
    finishTopbarInlineRename(true);
  }
}

async function finishTopbarInlineRename(cancelOnly) {
  if (!_topbarInlineEditing) return;
  _topbarInlineEditing = false;
  document.body.classList.remove("mobile-renaming-title");
  var chat = getActiveChat();
  var inp = document.getElementById("topbarInlineRenameInput");
  var newTitle = inp ? inp.value.trim() : "";
  var wrap = document.getElementById("topbarTitleWrap");
  if (wrap) wrap.innerHTML = '<span id="topbarTitleText"></span>';

  if (!cancelOnly && chat && newTitle && newTitle !== chat.title) {
    await applyChatRenameDirect(chat.id, newTitle);
  } else {
    updateTopbarTitle();
  }
}

async function applyChatRenameDirect(chatId, newTitle) {
  var target = state.chats.find(function(c) { return c.id === chatId; });
  if (!target) { renderHistory(); updateTopbarTitle(); return; }
  var clean = String(newTitle || "").trim().slice(0, 120);
  if (!clean || clean === target.title) {
    renderHistory();
    updateTopbarTitle();
    return;
  }
  target.title = clean;
  target.updatedAt = Date.now();
  renderHistory();
  updateTopbarTitle();
  if (state.serverStatus.dbConfigured) {
    try {
      await fetch("/api/chats/" + encodeURIComponent(target.id), {
        method: "PATCH",
        headers: apiHeaders(),
        body: JSON.stringify({ title: target.title })
      });
      saveChatIndexToLocalCache();
    } catch (_) {}
  } else {
    saveLocalChatsFallback();
  }
  showToast(t("renamedToast"));
}

/* Sidebar hover tooltip moved to /js/ui-desktop.js */

/* ============================================================================
   5. USER API KEYS D1 VAULT & ZERO-LEAKAGE USER ISOLATION (ITEMS 14 & 18)
   ============================================================================ */
function clearAllLocalKeysState() {
  var empty = { groq: [], openrouter: [], gemini: [], nvidia: [] };
  state.apiKeyAccounts = JSON.parse(JSON.stringify(empty));
  state.draftKeyAccounts = JSON.parse(JSON.stringify(empty));
  state.customGroqKey = "";
  state.customOrKey = "";
  state.customGeminiKey = "";
  state.customNvidiaKey = "";
  try {
    localStorage.removeItem("sm66_key_accounts");
    localStorage.removeItem("sm2_groq_key");
    localStorage.removeItem("sm2_or_key");
    localStorage.removeItem("sm53_gemini_key");
    localStorage.removeItem("sm53_nvidia_key");
  } catch (_) {}
}

function enforceUserScopedLocalKeyIsolation() {
  var uid = (state.authUser && state.authUser.id) || "";
  if (!uid) return;
  var prevOwner = localStorage.getItem("sm71_keys_uid") || "";
  if (prevOwner && prevOwner !== uid) {
    // Different user logged in on the same browser! Wipe previous user's local keys completely!
    clearAllLocalKeysState();
  }
  localStorage.setItem("sm71_keys_uid", uid);
}

async function loadUserApiKeysFromCloud() {
  enforceUserScopedLocalKeyIsolation();
  if (!state.serverStatus.dbConfigured || !state.authUser) return;
  try {
    var r = await fetch("/api/user-keys", { headers: apiHeaders() });
    if (!r.ok) return;
    var d = await r.json();
    if (d && d.accounts && typeof d.accounts === "object") {
      var acc = {
        groq: Array.isArray(d.accounts.groq) ? d.accounts.groq : [],
        openrouter: Array.isArray(d.accounts.openrouter) ? d.accounts.openrouter : [],
        gemini: Array.isArray(d.accounts.gemini) ? d.accounts.gemini : [],
        nvidia: Array.isArray(d.accounts.nvidia) ? d.accounts.nvidia : []
      };
      var hasDbKeys = acc.groq.length || acc.openrouter.length || acc.gemini.length || acc.nvidia.length;
      if (hasDbKeys) {
        state.apiKeyAccounts = acc;
        state.draftKeyAccounts = JSON.parse(JSON.stringify(acc));
        syncCustomKeyStringsFromAccounts(true);
      } else if (!state.authUser.isOwner) {
        // Non-owner with empty DB keys -> guarantee clean empty state (never reuse cached owner keys!)
        clearAllLocalKeysState();
      }
      updateConnIcons();
      if (state.view === "settings") renderApiKeysManager();
    }
  } catch (_) {}
}

async function saveUserApiKeysToCloud() {
  if (!state.serverStatus.dbConfigured || !state.authUser) return true;
  try {
    var r = await fetch("/api/user-keys", {
      method: "PUT",
      headers: apiHeaders(),
      body: JSON.stringify({ accounts: state.apiKeyAccounts || {} })
    });
    return r.ok;
  } catch (_) {
    return false;
  }
}

/* ============================================================================
   6. OWNER / ADMIN MULTI-USER MANAGEMENT PANEL (ITEM 15)
   ============================================================================ */
var _adminUsersCache = [];
var _adminBanTarget = null;
var _adminBanDurationVal = "24";

async function loadAdminUsersList() {
  var card = document.getElementById("adminUsersCard");
  var listEl = document.getElementById("adminUsersList");
  if (!card || !listEl) return;
  if (!state.serverStatus.dbConfigured || !state.authUser || !state.authUser.isOwner) {
    card.style.display = "none";
    return;
  }
  card.style.display = "flex";
  setButtonLoading("refreshAdminUsersBtn", true);
  try {
    var r = await fetch("/api/admin/users", { headers: apiHeaders() });
    var d = await r.json();
    if (!r.ok) {
      listEl.innerHTML = '<div class="card-sub" style="color:var(--err-text)">' + escapeHtml(d.message || "Gagal memuat akun.") + '</div>';
    } else {
      var users = Array.isArray(d.users) ? d.users : [];
      _adminUsersCache = users;
      if (users.length === 0) {
        listEl.innerHTML = '<div class="card-sub">Belum ada pengguna terdaftar.</div>';
      } else {
        var html = "";
        for (var i = 0; i < users.length; i++) {
          var u = users[i];
          var badge = u.isOwner
            ? '<span class="secret-tag">Owner / Admin</span>'
            : (u.status === "banned"
                ? '<span class="health-pill fail">Banned Permanen</span>'
                : (u.status === "temp_banned"
                    ? '<span class="health-pill wait">Temp Ban • ' + escapeHtml(new Date(u.bannedUntil).toLocaleString()) + '</span>'
                    : '<span class="health-pill ok">Aktif</span>'));
          var meta = u.chatCount + ' chat &bull; ' + u.activeSessions + ' sesi aktif &bull; Gabung ' + new Date(u.createdAt || Date.now()).toLocaleDateString()
            + (u.banReason ? (' &bull; Alasan: ' + escapeHtml(u.banReason)) : '');
          var actions = u.isOwner
            ? '<span class="card-sub">Akun Utama</span>'
            : ((u.status === "banned" || u.status === "temp_banned")
                ? '<button type="button" class="btn btn-secondary-soft" onclick="adminUserActionByIdx(' + i + ',\'unban\')">Unban</button>'
                : '<button type="button" class="btn" onclick="adminUserActionByIdx(' + i + ',\'ban\')">Ban / Temp Ban</button>')
              + '<button type="button" class="btn" onclick="adminUserActionByIdx(' + i + ',\'logout\')">Force Logout</button>'
              + '<button type="button" class="btn btn-danger" onclick="adminUserActionByIdx(' + i + ',\'delete\')">Hapus</button>';

          html += '<div class="admin-user-row">'
            + '<div class="admin-user-info">'
            +   '<div class="admin-user-top"><strong>' + escapeHtml(u.name || u.email) + '</strong><span style="font-size:12px;color:var(--text-muted)">(' + escapeHtml(u.email) + ')</span>' + badge + '</div>'
            +   '<div class="admin-user-meta">' + meta + '</div>'
            + '</div>'
            + '<div class="admin-user-actions">' + actions + '</div>'
            + '</div>';
        }
        listEl.innerHTML = html;
      }
    }
  } catch (err) {
    listEl.innerHTML = '<div class="card-sub" style="color:var(--err-text)">' + escapeHtml(err.message || "Network error") + '</div>';
  }
  setButtonLoading("refreshAdminUsersBtn", false);
}

function adminUserActionByIdx(idx, action) {
  var u = _adminUsersCache[idx];
  if (!u || !u.id) return;
  if (action === "ban") openAdminBanModal(u.id, u.email || "");
  else if (action === "unban") unbanAdminUser(u.id);
  else if (action === "logout") forceLogoutAdminUser(u.id, u.email || "");
  else if (action === "delete") confirmDeleteAdminUser(u.id, u.email || "");
}

function openAdminBanModal(userId, email) {
  _adminBanTarget = { id: userId, email: email };
  _adminBanDurationVal = "24";
  document.getElementById("adminBanTargetLabel").textContent = "Target akun: " + email;
  renderCustomSelect("csAdminBanDuration", [
    { value: "1", label: "Temp Ban — 1 Jam" },
    { value: "6", label: "Temp Ban — 6 Jam" },
    { value: "24", label: "Temp Ban — 24 Jam (1 Hari)" },
    { value: "168", label: "Temp Ban — 7 Hari" },
    { value: "720", label: "Temp Ban — 30 Hari" },
    { value: "permanent", label: "Ban Permanen" }
  ], _adminBanDurationVal, function(val) {
    _adminBanDurationVal = val;
  });
  document.getElementById("adminBanReason").value = "";
  document.getElementById("adminBanModal").classList.add("open");
}

function closeAdminBanModal() {
  _adminBanTarget = null;
  var m = document.getElementById("adminBanModal");
  if (m) m.classList.remove("open");
}

async function commitAdminBan() {
  if (!_adminBanTarget) return;
  var dur = _adminBanDurationVal || "24";
  var reason = (document.getElementById("adminBanReason").value || "").trim();
  var payload = dur === "permanent"
    ? { permanent: true, reason: reason }
    : { permanent: false, durationHours: Number(dur) || 24, reason: reason };

  setButtonLoading("adminBanConfirmBtn", true);
  try {
    var r = await fetch("/api/admin/users/" + encodeURIComponent(_adminBanTarget.id) + "/ban", {
      method: "POST",
      headers: apiHeaders(),
      body: JSON.stringify(payload)
    });
    var d = await r.json();
    if (!r.ok) showToast(d.message || "Gagal memblokir akun.");
    else {
      showToast(dur === "permanent" ? t("adminBannedPermOk") : t("adminBannedTempOk", { h: dur }));
      closeAdminBanModal();
      loadAdminUsersList();
    }
  } catch (err) {
    showToast("Error: " + err.message);
  }
  setButtonLoading("adminBanConfirmBtn", false);
}

async function unbanAdminUser(userId) {
  try {
    var r = await fetch("/api/admin/users/" + encodeURIComponent(userId) + "/unban", {
      method: "POST",
      headers: apiHeaders()
    });
    if (r.ok) {
      showToast(t("adminUnbannedOk"));
      loadAdminUsersList();
    }
  } catch (_) {}
}

function forceLogoutAdminUser(userId, email) {
  openConfirmModal(
    t("confirmForceLogoutTitle"),
    t("confirmForceLogoutMsg"),
    t("confirmForceLogoutBtn"),
    async function() {
      try {
        var r = await fetch("/api/admin/users/" + encodeURIComponent(userId) + "/force-logout", {
          method: "POST",
          headers: apiHeaders()
        });
        if (r.ok) {
          showToast(t("adminForceLogoutOk"));
          loadAdminUsersList();
        }
      } catch (_) {}
    },
    { tone: "logout", detail: email || userId }
  );
}

function confirmDeleteAdminUser(userId, email) {
  openConfirmModal(
    "Hapus Akun Pengguna?",
    "Hapus permanen akun ini beserta seluruh riwayat chat, gambar, memori, dan API key miliknya?",
    "Hapus Permanen",
    async function() {
      try {
        var r = await fetch("/api/admin/users/" + encodeURIComponent(userId), {
          method: "DELETE",
          headers: apiHeaders()
        });
        var d = await r.json();
        if (!r.ok) showToast(d.message || "Gagal menghapus akun.");
        else {
          showToast(t("adminDeletedOk", { email: email }));
          loadAdminUsersList();
        }
      } catch (err) {
        showToast("Error: " + err.message);
      }
    },
    { tone: "danger", detail: email || userId }
  );
}

/* ============================================================================
   7. SMART WEB SEARCH & WEB IMAGE INTENT + GALLERY RENDERER (ITEMS 7 & 20)
   ============================================================================ */
function promptWantsWebSearch(prompt) {
  var p = String(prompt || "").trim();
  if (!p) return false;
  return /\b(cari(?:kan)?\s+(?:di\s+)?(?:web|internet|google|online)|berita\s+terbaru|harga\s+(?:terbaru|sekarang|hari\s+ini)|cuaca\s+(?:hari\s+ini|sekarang)|skor\s+(?:terbaru|pertandingan)|update\s+terbaru|info\s+terbaru|kurs\s+(?:hari\s+ini|terbaru)|search\s+(?:the\s+)?web|look\s+up\s+online|latest\s+(?:news|version|release|price)|current\s+(?:price|weather|news|score))\b/i.test(p);
}

function shouldRunWebSearchForPrompt(prompt, userToggleOn, hasAttachments) {
  var p = String(prompt || "").trim();
  if (!p) return false;
  if (promptWantsWebSearch(p)) return true;
  if (!userToggleOn) return false;

  // Never waste web search on casual greetings, short acknowledgements, or test pings
  var cleaned = p.toLowerCase().replace(/[!?.~,]+$/g, "").trim();
  if (/^(hai+|halo+|hello+|hi+|hey+|yo+|p+|tes+t?|ping|pagi|selamat\s+(?:pagi|siang|sore|malam)|good\s+(?:morning|afternoon|evening)|apa\s+kabar|how\s+are\s+you|makasih|terima\s+kasih|thanks?|thank\s+you|oke+|ok+|siap|mantap|sip|baik|iya+|ya|tidak|nggak|gak|lol|wkwk+|haha+|hehe+)$/i.test(cleaned)) {
    return false;
  }
  // Very short prompts (< 12 chars) without a year/URL/factual keyword do not need web search
  var hasExternalSignal = /\b(202[4-9]|203\d|terbaru|sekarang|hari\s+ini|minggu\s+ini|bulan\s+ini|tahun\s+ini|latest|current|today|now|recent|berita|news|harga|price|kurs|cuaca|weather|skor|score|jadwal|schedule|rilis|release|versi|version|update|saham|stock|crypto|bitcoin|btc|usd|idr|presiden|ceo|siapa|kapan|berapa|dimana|di\s+mana|resmi|official|dokumentasi|docs|api|link|url|situs|website)\b/i.test(p)
    || /https?:\/\//i.test(p);

  if (cleaned.length < 12 && !hasExternalSignal) return false;

  // Self-contained coding/translation/rewrite/math prompts with no external-info signal don't need web search
  var isSelfContainedTask = /^(buatkan|bikin|tulis(?:kan)?|ubah|terjemahkan|translate|ringkas|summarize|perbaiki|fix|debug|refactor|jelaskan\s+kode|hitung|solve|convert|konversi)\b/i.test(cleaned);
  if (isSelfContainedTask && !hasExternalSignal) return false;
  if (hasAttachments && !hasExternalSignal && cleaned.length < 120) return false;

  return true;
}

function promptWantsWebImages(prompt) {
  var p = String(prompt || "");
  return /\b(cari(?:kan)?\s+(?:gambar|foto|wallpaper|ilustrasi)|tampilkan\s+(?:gambar|foto)|gambar\s+[^\n]{2,40}\s+di\s+(?:web|internet)|foto\s+[^\n]{2,40}\s+di\s+(?:web|internet)|find\s+(?:an?\s+)?(?:image|photo|picture)s?|show\s+(?:me\s+)?(?:image|photo|picture)s?\s+of|web\s+images?)\b/i.test(p);
}

function buildProxiedImageUrl(rawUrl, forDownload, title) {
  var u = "/api/image-proxy?url=" + encodeURIComponent(rawUrl);
  if (forDownload) {
    u += "&download=1&name=" + encodeURIComponent(String(title || "solarmind_web_image").replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 50));
  }
  return u;
}

function renderTurnWebImagesHtml(images) {
  if (!Array.isArray(images) || images.length === 0) return "";
  var html = '<div style="display:flex;flex-direction:column;gap:5px;margin:2px 0 6px">'
    + '<span class="sources-label">' + ICONS.image + '<span>' + escapeHtml(t("webImagesLabel")) + '</span></span>'
    + '<div class="web-images-gallery">';
  for (var i = 0; i < images.length; i++) {
    var im = images[i];
    if (!im || !im.url) continue;
    var proxyThumb = buildProxiedImageUrl(im.thumbUrl || im.url, false, im.title);
    var proxyFull = buildProxiedImageUrl(im.url, false, im.title);
    var proxyDl = buildProxiedImageUrl(im.url, true, im.title || ("image_" + (i + 1)));
    var safeTitle = escapeHtml(im.title || "Web Image");
    html += '<div class="web-img-card">'
      + '<img src="' + proxyThumb + '" alt="' + safeTitle + '" loading="lazy" onclick="openImageLightbox(this.getAttribute(\'data-full\'), this.alt, true)" data-full="' + proxyFull + '" onerror="var p=this.closest(\'.web-img-card\');if(p)p.style.display=\'none\';" />'
      + '<div class="web-img-overlay">'
      +   '<span class="web-img-cap" title="' + safeTitle + '">' + safeTitle + '</span>'
      +   '<a class="web-img-dl-btn" href="' + proxyDl + '" download title="' + escapeHtml(t("docDownload")) + '" onclick="event.stopPropagation()">' + ICONS.download + '</a>'
      + '</div>'
      + '</div>';
  }
  html += '</div></div>';
  return html;
}

/* ============================================================================
   8. EXTENDED MULTIMEDIA / ZIP / OFFICE / LARGE FILE PROCESSOR (ITEM 10)
   ============================================================================ */
var _lazyScriptPromises = {};
function loadLazyScript(src) {
  if (_lazyScriptPromises[src]) return _lazyScriptPromises[src];
  _lazyScriptPromises[src] = new Promise(function(resolve, reject) {
    var s = document.createElement("script");
    s.src = src;
    s.crossOrigin = "anonymous";
    s.onload = function() { resolve(); };
    s.onerror = function() { delete _lazyScriptPromises[src]; reject(new Error("Gagal memuat library: " + src)); };
    document.head.appendChild(s);
  });
  return _lazyScriptPromises[src];
}

async function ensureJsZip() {
  if (typeof window.JSZip !== "undefined") return window.JSZip;
  await loadLazyScript("https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js");
  return window.JSZip;
}

async function ensureSheetJs() {
  if (typeof window.XLSX !== "undefined") return window.XLSX;
  await loadLazyScript("https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js");
  return window.XLSX;
}

async function extractZipArchiveClient(file) {
  var JSZip = await ensureJsZip();
  var zip = await JSZip.loadAsync(file);
  var skipRe = /(^|\/)(node_modules|\.git|dist|build|\.next|__pycache__|\.DS_Store)\//i;
  var textExtRe = /\.(txt|md|json|js|jsx|ts|tsx|py|html|htm|css|scss|sql|php|dart|java|c|cpp|h|cs|go|rs|xml|yaml|yml|csv|sh|bat|env|log|ini|toml|gradle|kt|swift)$/i;
  var entries = [];
  zip.forEach(function(relPath, entry) {
    if (!entry.dir && !skipRe.test(relPath)) entries.push({ path: relPath, entry: entry });
  });
  var treeLines = entries.slice(0, 120).map(function(e) { return "- " + e.path; });
  var out = ["[Struktur ZIP: " + file.name + " (" + entries.length + " file)]", treeLines.join("\n")];
  var totalChars = out.join("\n").length;
  var extractedCount = 0;

  for (var i = 0; i < entries.length && extractedCount < 25 && totalChars < 52000; i++) {
    var item = entries[i];
    if (!textExtRe.test(item.path)) continue;
    try {
      var content = await item.entry.async("string");
      var clipped = String(content || "").slice(0, 5000);
      if (clipped.trim()) {
        out.push("\n--- FILE: " + item.path + " ---\n" + clipped);
        totalChars += clipped.length;
        extractedCount++;
      }
    } catch (_) {}
  }
  return { text: out.join("\n").slice(0, 58000), fileCount: entries.length };
}

async function extractSpreadsheetClient(file) {
  var XLSX = await ensureSheetJs();
  var buf = await file.arrayBuffer();
  var wb = XLSX.read(buf, { type: "array" });
  var blocks = [];
  for (var i = 0; i < wb.SheetNames.length && i < 8; i++) {
    var name = wb.SheetNames[i];
    var csv = XLSX.utils.sheet_to_csv(wb.Sheets[name]);
    if (csv && csv.trim()) {
      blocks.push("[Sheet: " + name + "]\n" + csv.slice(0, 15000));
    }
  }
  var full = blocks.join("\n\n").slice(0, 58000);
  if (!full.trim()) throw new Error("File Excel kosong atau tidak terbaca.");
  return { text: full, sheetCount: wb.SheetNames.length };
}

async function extractPptxClient(file) {
  var JSZip = await ensureJsZip();
  var zip = await JSZip.loadAsync(file);
  var slideNames = [];
  zip.forEach(function(path) {
    if (/^ppt\/slides\/slide\d+\.xml$/i.test(path)) slideNames.push(path);
  });
  slideNames.sort(function(a, b) {
    var na = Number((a.match(/slide(\d+)\.xml/i) || [0, 0])[1]);
    var nb = Number((b.match(/slide(\d+)\.xml/i) || [0, 0])[1]);
    return na - nb;
  });
  var out = [];
  for (var i = 0; i < slideNames.length && i < 80; i++) {
    var xml = await zip.file(slideNames[i]).async("string");
    var texts = [];
    var m;
    var re = /<a:t[^>]*>([\s\S]*?)<\/a:t>/gi;
    while ((m = re.exec(xml)) !== null) {
      var clean = m[1].replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim();
      if (clean) texts.push(clean);
    }
    if (texts.length > 0) out.push("[Slide " + (i + 1) + "]\n" + texts.join(" "));
  }
  var full = out.join("\n\n").slice(0, 58000);
  if (!full.trim()) throw new Error("PPTX tidak berisi teks yang dapat diekstrak.");
  return { text: full, slideCount: slideNames.length };
}

async function uploadMediaToGeminiResumable(file) {
  var kPay = customKeysPayload();
  var initResp = await fetch("/api/media/gemini-upload-init", {
    method: "POST",
    headers: apiHeaders(),
    body: JSON.stringify(Object.assign({
      mimeType: file.type || "application/octet-stream",
      numBytes: file.size,
      displayName: file.name
    }, kPay))
  });
  var initData = await initResp.json();
  if (!initResp.ok || !initData.uploadUrl) {
    return { ok: false, error: initData.message || "Gemini File API tidak tersedia" };
  }

  var CHUNK_SIZE = 4 * 1024 * 1024; // 4 MB chunks (safe within CF Workers memory!)
  var offset = 0;
  while (offset < file.size) {
    var end = Math.min(file.size, offset + CHUNK_SIZE);
    var isFinal = end >= file.size;
    var pct = Math.min(99, Math.round((end / file.size) * 100));
    showToast("Mengunggah media " + file.name + " (" + pct + "%)...");
    var sliceBuf = await file.slice(offset, end).arrayBuffer();
    var h = apiHeaders();
    h["Content-Type"] = "application/octet-stream";
    h["X-Upload-Url"] = initData.uploadUrl;
    h["X-Upload-Offset"] = String(offset);
    h["X-Upload-Final"] = isFinal ? "1" : "0";
    var cResp = await fetch("/api/media/gemini-upload-chunk", {
      method: "POST",
      headers: h,
      body: sliceBuf
    });
    var cData = await cResp.json();
    if (!cResp.ok) return { ok: false, error: cData.message || "Gagal mengunggah chunk media." };
    if (isFinal && cData.fileUri) {
      var finalState = String(cData.state || "ACTIVE").toUpperCase();
      var gFileName = cData.fileName || "";
      if (finalState === "PROCESSING" && gFileName) {
        for (var p = 0; p < 20; p++) {
          showToast(t("mediaProcessingWait", { name: file.name, pct: Math.min(95, (p + 1) * 5) }));
          await new Promise(function(res) { setTimeout(res, 2000); });
          try {
            var stR = await fetch("/api/media/gemini-file-status", {
              method: "POST",
              headers: apiHeaders(),
              body: JSON.stringify(Object.assign({ fileName: gFileName }, kPay))
            });
            if (stR.ok) {
              var stD = await stR.json();
              finalState = String(stD.state || "ACTIVE").toUpperCase();
              if (finalState === "ACTIVE") break;
              if (finalState === "FAILED") return { ok: false, error: "Gemini gagal memproses file media ini." };
            }
          } catch (_) { break; }
        }
      }
      return { ok: true, uri: cData.fileUri, fileName: gFileName, mimeType: cData.mimeType || file.type || "application/octet-stream" };
    }
    offset = end;
  }
  return { ok: false, error: "Upload media tidak selesai." };
}

async function transcribeAudioViaGroq(file) {
  if (file.size > 25 * 1024 * 1024) return { ok: false, error: "Audio >25MB butuh API Key Gemini." };
  var fd = new FormData();
  fd.append("file", file, file.name);
  if (state.customGroqKey) fd.append("customGroqKey", state.customGroqKey);
  var h = {};
  if (state.authToken) h["Authorization"] = "Bearer " + state.authToken;
  var r = await fetch("/api/media/transcribe", { method: "POST", headers: h, body: fd });
  var d = await r.json();
  if (!r.ok || !d.text) return { ok: false, error: d.message || "Transkripsi gagal." };
  return { ok: true, text: d.text };
}

async function extractVideoKeyframesClient(file) {
  return new Promise(function(resolve) {
    var url = URL.createObjectURL(file);
    var vid = document.createElement("video");
    vid.muted = true;
    vid.playsInline = true;
    vid.preload = "metadata";
    var frames = [];
    var cleanup = function() { URL.revokeObjectURL(url); };
    vid.onerror = function() { cleanup(); resolve([]); };
    vid.onloadedmetadata = async function() {
      var dur = Number(vid.duration) || 0;
      var stamps = dur > 3 ? [dur * 0.15, dur * 0.5, dur * 0.85] : [0.2];
      var canvas = document.createElement("canvas");
      var scale = Math.min(1, 960 / Math.max(vid.videoWidth || 640, vid.videoHeight || 360));
      canvas.width = Math.max(160, Math.round((vid.videoWidth || 640) * scale));
      canvas.height = Math.max(120, Math.round((vid.videoHeight || 360) * scale));
      var ctx = canvas.getContext("2d");

      for (var i = 0; i < stamps.length; i++) {
        await new Promise(function(resSeek) {
          vid.onseeked = function() {
            try {
              ctx.drawImage(vid, 0, 0, canvas.width, canvas.height);
              frames.push(canvas.toDataURL("image/jpeg", 0.78));
            } catch (_) {}
            resSeek();
          };
          try { vid.currentTime = Math.min(Math.max(0, stamps[i]), Math.max(0, dur - 0.1)); } catch (_) { resSeek(); }
        });
      }
      cleanup();
      resolve(frames);
    };
    vid.src = url;
  });
}

async function ingestExtendedMediaFile(file) {
  var fname = file.name || "file";
  var lower = fname.toLowerCase();
  var isAudio = (file.type && file.type.indexOf("audio/") === 0) || /\.(mp3|wav|m4a|ogg|flac|aac)$/i.test(lower);
  var isVideo = (file.type && file.type.indexOf("video/") === 0) || /\.(mp4|webm|mov|mkv)$/i.test(lower);

  if (lower.endsWith(".zip")) {
    if (file.size > 100 * 1024 * 1024) { showToast("ZIP " + fname + " melebihi batas 100 MB."); return true; }
    showToast("Mengekstrak arsip ZIP " + fname + "...");
    var zRes = await extractZipArchiveClient(file);
    state.attachedFiles.push({ kind: "zip", name: fname + " (" + zRes.fileCount + " file)", size: zRes.text.length, content: zRes.text });
    renderAttachStrip();
    showToast("ZIP siap dianalisis (" + zRes.fileCount + " file).");
    return true;
  }
  if (/\.(xlsx|xls)$/i.test(lower)) {
    if (file.size > 100 * 1024 * 1024) { showToast("Excel " + fname + " melebihi batas 100 MB."); return true; }
    showToast("Membaca Excel " + fname + "...");
    var xRes = await extractSpreadsheetClient(file);
    state.attachedFiles.push({ kind: "xlsx", name: fname + " (" + xRes.sheetCount + " sheet)", size: xRes.text.length, content: xRes.text });
    renderAttachStrip();
    showToast("Spreadsheet siap dianalisis.");
    return true;
  }
  if (lower.endsWith(".pptx")) {
    if (file.size > 100 * 1024 * 1024) { showToast("PPTX " + fname + " melebihi batas 100 MB."); return true; }
    showToast("Mengekstrak slide PPTX " + fname + "...");
    var pRes = await extractPptxClient(file);
    state.attachedFiles.push({ kind: "pptx", name: fname + " (" + pRes.slideCount + " slide)", size: pRes.text.length, content: pRes.text });
    renderAttachStrip();
    showToast("PPTX siap (" + pRes.slideCount + " slide).");
    return true;
  }
  if (isAudio || isVideo) {
    if (file.size > 200 * 1024 * 1024) { showToast("File media " + fname + " melebihi batas 200 MB."); return true; }
    var hasGemini = Boolean(state.serverStatus.geminiConfigured || state.customGeminiKey);
    if (hasGemini) {
      showToast("Mengunggah " + (isVideo ? "video" : "audio") + " ke Gemini File API...");
      var gUp = await uploadMediaToGeminiResumable(file);
      if (gUp.ok) {
        state.attachedFiles.push({
          kind: isVideo ? "video" : "audio",
          name: fname + " (" + (file.size / (1024 * 1024)).toFixed(1) + " MB)",
          size: file.size,
          geminiFileUri: gUp.uri,
          geminiFileName: gUp.fileName || "",
          mimeType: gUp.mimeType,
          content: "[File Media Native: " + fname + " (" + gUp.mimeType + ") siap dianalisis langsung oleh Gemini]"
        });
        renderAttachStrip();
        showToast((isVideo ? "Video" : "Audio") + " siap dianalisis langsung oleh Gemini!");
        return true;
      }
    }
    if (isAudio) {
      showToast("Mentranskripsi audio " + fname + " via Groq Whisper...");
      var tr = await transcribeAudioViaGroq(file);
      if (tr.ok) {
        state.attachedFiles.push({ kind: "audio", name: fname + " (Transkrip)", size: tr.text.length, content: "[Transkrip Audio " + fname + "]:\n" + tr.text });
        renderAttachStrip();
        showToast("Transkripsi audio selesai!");
        return true;
      }
      showToast(tr.error || "Pasang API key Google AI Studio atau Groq untuk memproses audio.");
      return true;
    }
    if (isVideo) {
      showToast("Mengambil cuplikan frame dari video " + fname + "...");
      var kfs = await extractVideoKeyframesClient(file);
      if (kfs.length > 0) {
        for (var fi = 0; fi < kfs.length && state.attachedFiles.length < 4; fi++) {
          state.attachedFiles.push({
            kind: "image",
            imageId: "vidf_" + Date.now() + "_" + fi,
            name: fname + " [Frame " + (fi + 1) + "]",
            size: kfs[fi].length,
            dataUrl: kfs[fi],
            thumb: kfs[fi],
            content: ""
          });
        }
        renderAttachStrip();
        showToast(kfs.length + " frame video siap dianalisis model Vision!");
      } else {
        showToast("Pasang API key Google AI Studio (Gemini) untuk analisis video penuh.");
      }
      return true;
    }
  }
  return false;
}

/* ============================================================================
   9. AI DOCUMENT ARTIFACT SYSTEM: PDF, DOCX, PPTX, XLSX (PREVIEW + DOWNLOAD)
   ============================================================================ */
state.docArtifactRegistry = [];
var _activeDocPreviewIdx = -1;
var _activeDocSlideIdx = 0;
var _activeDocSheetIdx = 0;

function registerDocArtifactCard(rawJsonText, turnIdx, isTransient) {
  var clean = String(rawJsonText || "").trim();
  var parsed = null;
  try { parsed = JSON.parse(clean); } catch (_) {
    var m = clean.match(/\{[\s\S]*\}/);
    if (m) { try { parsed = JSON.parse(m[0]); } catch (_2) {} }
  }
  if (!parsed || !parsed.type) {
    return '<div class="code-wrap"><div class="code-head"><span>Dokumen (Menyusun...)</span></div><pre><code>' + escapeHtml(clean) + '</code></pre></div>';
  }
  var docType = String(parsed.type).toLowerCase();
  if (["pdf", "docx", "pptx", "xlsx"].indexOf(docType) === -1) docType = "pdf";
  var title = String(parsed.title || parsed.filename || ("Dokumen " + docType.toUpperCase()));
  var sub = "";
  if (docType === "pptx") sub = (Array.isArray(parsed.slides) ? parsed.slides.length : 0) + " slide • PowerPoint (.pptx)";
  else if (docType === "xlsx") sub = (Array.isArray(parsed.sheets) ? parsed.sheets.length : 0) + " sheet • Excel (.xlsx)";
  else if (docType === "docx") sub = (Array.isArray(parsed.sections) ? parsed.sections.length : 0) + " bagian • Word (.docx)";
  else sub = (Array.isArray(parsed.sections) ? parsed.sections.length : 0) + " bagian • PDF (.pdf)";

  if (isTransient) {
    return '<div class="doc-artifact-card"><div class="doc-artifact-left"><span class="doc-type-badge ' + docType + '">' + docType.toUpperCase() + '</span><div class="doc-artifact-meta"><strong>' + escapeHtml(title) + '</strong><span>' + escapeHtml(sub) + '</span></div></div></div>';
  }

  var idx = state.docArtifactRegistry.length;
  state.docArtifactRegistry.push({ turnIdx: turnIdx, type: docType, data: parsed });

  return '<div class="doc-artifact-card">'
    + '<div class="doc-artifact-left">'
    +   '<span class="doc-type-badge ' + docType + '">' + docType.toUpperCase() + '</span>'
    +   '<div class="doc-artifact-meta">'
    +     '<strong title="' + escapeHtml(title) + '">' + escapeHtml(title) + '</strong>'
    +     '<span>' + escapeHtml(sub) + '</span>'
    +   '</div>'
    + '</div>'
    + '<div class="doc-artifact-actions">'
    +   '<button type="button" class="btn" style="min-height:34px;padding:0 11px" onclick="openDocPreviewModal(' + idx + ')">' + ICONS.eye + '<span>' + escapeHtml(t("docPreview")) + '</span></button>'
    +   '<button type="button" class="btn btn-primary" style="min-height:34px;padding:0 12px" onclick="downloadDocArtifact(' + idx + ', this)">' + ICONS.download + '<span>' + escapeHtml(t("docDownload")) + ' .' + docType + '</span></button>'
    + '</div>'
    + '</div>';
}

function openDocPreviewModal(idx) {
  var item = state.docArtifactRegistry[idx];
  if (!item) return;
  _activeDocPreviewIdx = idx;
  _activeDocSlideIdx = 0;
  _activeDocSheetIdx = 0;

  var badge = document.getElementById("docPreviewTypeBadge");
  if (badge) {
    badge.className = "doc-type-badge " + item.type;
    badge.textContent = item.type.toUpperCase();
  }
  document.getElementById("docPreviewTitle").textContent = item.data.title || item.data.filename || "Dokumen";
  renderDocPreviewBody();
  document.getElementById("docPreviewModal").classList.add("open");
}

function closeDocPreviewModal() {
  var m = document.getElementById("docPreviewModal");
  if (m) m.classList.remove("open");
}

function stepDocPreviewSlide(delta) {
  var item = state.docArtifactRegistry[_activeDocPreviewIdx];
  if (!item || !Array.isArray(item.data.slides)) return;
  _activeDocSlideIdx = Math.max(0, Math.min(item.data.slides.length - 1, _activeDocSlideIdx + delta));
  renderDocPreviewBody();
}

function selectDocPreviewSheet(sIdx) {
  _activeDocSheetIdx = sIdx;
  renderDocPreviewBody();
}

function renderDocPreviewBody() {
  var body = document.getElementById("docPreviewBody");
  var item = state.docArtifactRegistry[_activeDocPreviewIdx];
  if (!body || !item) return;
  var d = item.data;

  if (item.type === "pptx") {
    var slides = Array.isArray(d.slides) && d.slides.length ? d.slides : [{ title: d.title || "Slide 1", bullets: [] }];
    var cur = slides[_activeDocSlideIdx] || slides[0];
    var bulHtml = (Array.isArray(cur.bullets) ? cur.bullets : []).map(function(b) { return "<li>" + escapeHtml(b) + "</li>"; }).join("");
    body.innerHTML =
      '<div class="doc-slide-stage">'
      + '<div style="font-size:11.5px;color:#94a3b8;font-family:var(--font-mono)">SLIDE ' + (_activeDocSlideIdx + 1) + ' / ' + slides.length + '</div>'
      + '<h2>' + escapeHtml(cur.title || ("Slide " + (_activeDocSlideIdx + 1))) + '</h2>'
      + (bulHtml ? ('<ul>' + bulHtml + '</ul>') : '')
      + (cur.notes ? ('<div style="margin-top:auto;font-size:12px;color:#cbd5e1;border-top:1px solid #334155;padding-top:10px">Catatan: ' + escapeHtml(cur.notes) + '</div>') : '')
      + '</div>'
      + '<div class="doc-slide-nav">'
      +   '<button type="button" class="btn" onclick="stepDocPreviewSlide(-1)" ' + (_activeDocSlideIdx <= 0 ? "disabled" : "") + '>&larr; Prev</button>'
      +   '<span style="font-family:var(--font-mono);font-size:12.5px;font-weight:700">' + (_activeDocSlideIdx + 1) + ' / ' + slides.length + '</span>'
      +   '<button type="button" class="btn" onclick="stepDocPreviewSlide(1)" ' + (_activeDocSlideIdx >= slides.length - 1 ? "disabled" : "") + '>Next &rarr;</button>'
      + '</div>';
    return;
  }

  if (item.type === "xlsx") {
    var sheets = Array.isArray(d.sheets) && d.sheets.length ? d.sheets : [{ name: "Sheet1", headers: [], rows: [] }];
    var curS = sheets[_activeDocSheetIdx] || sheets[0];
    var tabs = sheets.map(function(s, i) {
      return '<button type="button" class="doc-sheet-tab' + (i === _activeDocSheetIdx ? " active" : "") + '" onclick="selectDocPreviewSheet(' + i + ')">' + escapeHtml(s.name || ("Sheet" + (i + 1))) + '</button>';
    }).join("");
    var ths = (Array.isArray(curS.headers) ? curS.headers : []).map(function(h) { return "<th>" + escapeHtml(h) + "</th>"; }).join("");
    var trs = (Array.isArray(curS.rows) ? curS.rows : []).map(function(row) {
      return "<tr>" + (Array.isArray(row) ? row : [row]).map(function(c) { return "<td>" + escapeHtml(c) + "</td>"; }).join("") + "</tr>";
    }).join("");
    body.innerHTML =
      '<div class="doc-sheet-tabs">' + tabs + '</div>'
      + '<div class="md-table-wrap"><table style="width:100%;border-collapse:collapse;font-size:13px">'
      + (ths ? ('<thead><tr>' + ths + '</tr></thead>') : '')
      + '<tbody>' + trs + '</tbody></table></div>';
    return;
  }

  // PDF or DOCX formatted page preview
  var secHtml = (Array.isArray(d.sections) ? d.sections : []).map(function(sec) {
    var s = "";
    if (sec.heading) s += "<h2>" + escapeHtml(sec.heading) + "</h2>";
    if (Array.isArray(sec.paragraphs)) {
      s += sec.paragraphs.map(function(p) { return "<p>" + escapeHtml(p) + "</p>"; }).join("");
    }
    if (Array.isArray(sec.bullets) && sec.bullets.length) {
      s += "<ul>" + sec.bullets.map(function(b) { return "<li>" + escapeHtml(b) + "</li>"; }).join("") + "</ul>";
    }
    if (sec.table && Array.isArray(sec.table.headers)) {
      s += "<table><thead><tr>" + sec.table.headers.map(function(h) { return "<th>" + escapeHtml(h) + "</th>"; }).join("") + "</tr></thead><tbody>"
        + (Array.isArray(sec.table.rows) ? sec.table.rows : []).map(function(r) {
            return "<tr>" + (Array.isArray(r) ? r : [r]).map(function(c) { return "<td>" + escapeHtml(c) + "</td>"; }).join("") + "</tr>";
          }).join("") + "</tbody></table>";
    }
    return s;
  }).join("");

  body.innerHTML = '<div class="doc-page-preview">'
    + '<h1>' + escapeHtml(d.title || "Dokumen") + '</h1>'
    + (d.subtitle ? ('<p class="doc-sub">' + escapeHtml(d.subtitle) + '</p>') : '')
    + (secHtml || '<p>Dokumen siap diunduh.</p>')
    + '</div>';
}

function downloadActivePreviewDoc() {
  if (_activeDocPreviewIdx >= 0) {
    downloadDocArtifact(_activeDocPreviewIdx, document.getElementById("docPreviewDlBtn"));
  }
}

function triggerBlobDownload(blob, filename) {
  var url = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(function() { URL.revokeObjectURL(url); }, 10000);
}

async function downloadDocArtifact(idx, btnEl) {
  var item = state.docArtifactRegistry[idx];
  if (!item) return;
  var d = item.data;
  var baseName = String(d.filename || d.title || "solarmind_doc").replace(/[^a-zA-Z0-9._-]/g, "_").replace(/\.(pdf|docx|pptx|xlsx)$/i, "").slice(0, 50) || "solarmind_doc";

  if (btnEl) setButtonLoading(btnEl, true);
  showToast(t("docGenerating"));

  try {
    if (item.type === "xlsx") {
      var XLSX = await ensureSheetJs();
      var wb = XLSX.utils.book_new();
      var sheets = Array.isArray(d.sheets) && d.sheets.length ? d.sheets : [{ name: "Sheet1", headers: [], rows: [] }];
      for (var s = 0; s < sheets.length; s++) {
        var sh = sheets[s];
        var aoa = [];
        if (Array.isArray(sh.headers) && sh.headers.length) aoa.push(sh.headers);
        if (Array.isArray(sh.rows)) {
          for (var r = 0; r < sh.rows.length; r++) aoa.push(Array.isArray(sh.rows[r]) ? sh.rows[r] : [sh.rows[r]]);
        }
        var ws = XLSX.utils.aoa_to_sheet(aoa);
        XLSX.utils.book_append_sheet(wb, ws, String(sh.name || ("Sheet" + (s + 1))).slice(0, 31));
      }
      var xOut = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      triggerBlobDownload(new Blob([xOut], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), baseName + ".xlsx");
    } else if (item.type === "pptx") {
      if (typeof window.PptxGenJS === "undefined") {
        await loadLazyScript("https://cdn.jsdelivr.net/npm/pptxgenjs@3.12.0/dist/pptxgen.bundle.js");
      }
      var pptx = new window.PptxGenJS();
      pptx.title = d.title || baseName;
      var cover = pptx.addSlide();
      cover.background = { color: "0F172A" };
      cover.addText(String(d.title || "Presentasi"), { x: 0.7, y: 1.8, w: 8.6, h: 1.2, fontSize: 32, bold: true, color: "10B981" });
      if (d.subtitle) cover.addText(String(d.subtitle), { x: 0.7, y: 3.1, w: 8.6, h: 0.8, fontSize: 16, color: "CBD5E1" });

      var slides = Array.isArray(d.slides) ? d.slides : [];
      for (var si = 0; si < slides.length; si++) {
        var sl = pptx.addSlide();
        sl.background = { color: "FFFFFF" };
        sl.addText(String(slides[si].title || ("Slide " + (si + 1))), { x: 0.6, y: 0.45, w: 8.8, h: 0.7, fontSize: 22, bold: true, color: "0F172A" });
        var buls = Array.isArray(slides[si].bullets) ? slides[si].bullets : [];
        if (buls.length > 0) {
          sl.addText(buls.map(function(b) { return { text: String(b), options: { bullet: true, paraSpaceAfter: 8 } }; }), { x: 0.7, y: 1.35, w: 8.6, h: 3.8, fontSize: 15, color: "1E293B", valign: "top" });
        }
        if (slides[si].notes) sl.addNotes(String(slides[si].notes));
      }
      await pptx.writeFile({ fileName: baseName + ".pptx" });
    } else if (item.type === "pdf") {
      if (typeof window.jspdf === "undefined") {
        await loadLazyScript("https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js");
      }
      var jsPDF = window.jspdf.jsPDF;
      var pdf = new jsPDF({ unit: "pt", format: "a4" });
      var y = 52;
      var maxW = 500;
      var ensureSpace = function(need) { if (y + need > 790) { pdf.addPage(); y = 52; } };

      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(18);
      var tLines = pdf.splitTextToSize(String(d.title || "Dokumen"), maxW);
      pdf.text(tLines, 48, y);
      y += tLines.length * 22 + 6;

      if (d.subtitle) {
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(11);
        pdf.setTextColor(90);
        var sLines = pdf.splitTextToSize(String(d.subtitle), maxW);
        pdf.text(sLines, 48, y);
        y += sLines.length * 15 + 14;
        pdf.setTextColor(15);
      }

      var secs = Array.isArray(d.sections) ? d.sections : [];
      for (var k = 0; k < secs.length; k++) {
        var sc = secs[k];
        if (sc.heading) {
          ensureSpace(34);
          pdf.setFont("helvetica", "bold");
          pdf.setFontSize(13.5);
          var hLines = pdf.splitTextToSize(String(sc.heading), maxW);
          pdf.text(hLines, 48, y);
          y += hLines.length * 18 + 6;
        }
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(11);
        var pars = Array.isArray(sc.paragraphs) ? sc.paragraphs : [];
        for (var pi = 0; pi < pars.length; pi++) {
          var pl = pdf.splitTextToSize(String(pars[pi]), maxW);
          ensureSpace(pl.length * 15 + 8);
          pdf.text(pl, 48, y);
          y += pl.length * 15 + 8;
        }
        var bls = Array.isArray(sc.bullets) ? sc.bullets : [];
        for (var bi = 0; bi < bls.length; bi++) {
          var bl = pdf.splitTextToSize("• " + String(bls[bi]), maxW - 14);
          ensureSpace(bl.length * 15 + 4);
          pdf.text(bl, 60, y);
          y += bl.length * 15 + 4;
        }
        if (sc.table && Array.isArray(sc.table.headers)) {
          var tRows = [sc.table.headers].concat(Array.isArray(sc.table.rows) ? sc.table.rows : []);
          for (var ri = 0; ri < tRows.length; ri++) {
            var lineTxt = (Array.isArray(tRows[ri]) ? tRows[ri] : [tRows[ri]]).join("  |  ");
            var rl = pdf.splitTextToSize(lineTxt, maxW - 10);
            ensureSpace(rl.length * 14 + 4);
            pdf.setFont("helvetica", ri === 0 ? "bold" : "normal");
            pdf.text(rl, 52, y);
            y += rl.length * 14 + 4;
          }
          pdf.setFont("helvetica", "normal");
          y += 6;
        }
        y += 6;
      }
      pdf.save(baseName + ".pdf");
    } else if (item.type === "docx") {
      // Generate genuine .docx using docx library (with clean Word-compatible HTML fallback if CDN blocked)
      var usedNativeDocx = false;
      try {
        if (typeof window.docx === "undefined") {
          await loadLazyScript("https://cdn.jsdelivr.net/npm/docx@8.5.0/build/index.umd.js");
        }
        if (window.docx && window.docx.Document && window.docx.Packer) {
          var D = window.docx;
          var children = [
            new D.Paragraph({ text: String(d.title || "Dokumen"), heading: D.HeadingLevel.TITLE })
          ];
          if (d.subtitle) children.push(new D.Paragraph({ text: String(d.subtitle) }));
          var dSecs = Array.isArray(d.sections) ? d.sections : [];
          for (var ds = 0; ds < dSecs.length; ds++) {
            var sec = dSecs[ds];
            if (sec.heading) children.push(new D.Paragraph({ text: String(sec.heading), heading: D.HeadingLevel.HEADING_1 }));
            (Array.isArray(sec.paragraphs) ? sec.paragraphs : []).forEach(function(p) {
              children.push(new D.Paragraph({ text: String(p) }));
            });
            (Array.isArray(sec.bullets) ? sec.bullets : []).forEach(function(b) {
              children.push(new D.Paragraph({ text: String(b), bullet: { level: 0 } }));
            });
            if (sec.table && Array.isArray(sec.table.headers)) {
              var allRows = [sec.table.headers].concat(Array.isArray(sec.table.rows) ? sec.table.rows : []);
              children.push(new D.Table({
                rows: allRows.map(function(rw) {
                  return new D.TableRow({
                    children: (Array.isArray(rw) ? rw : [rw]).map(function(cell) {
                      return new D.TableCell({ children: [new D.Paragraph(String(cell))] });
                    })
                  });
                })
              }));
            }
          }
          var docObj = new D.Document({ sections: [{ children: children }] });
          var blob = await D.Packer.toBlob(docObj);
          triggerBlobDownload(blob, baseName + ".docx");
          usedNativeDocx = true;
        }
      } catch (_) {}

      if (!usedNativeDocx) {
        // Fallback: valid Word-compatible document
        var htmlBody = "<h1>" + escapeHtml(d.title || "Dokumen") + "</h1>"
          + (d.subtitle ? ("<p>" + escapeHtml(d.subtitle) + "</p>") : "")
          + (Array.isArray(d.sections) ? d.sections : []).map(function(sc) {
              return (sc.heading ? ("<h2>" + escapeHtml(sc.heading) + "</h2>") : "")
                + (Array.isArray(sc.paragraphs) ? sc.paragraphs.map(function(p) { return "<p>" + escapeHtml(p) + "</p>"; }).join("") : "")
                + (Array.isArray(sc.bullets) ? ("<ul>" + sc.bullets.map(function(b) { return "<li>" + escapeHtml(b) + "</li>"; }).join("") + "</ul>") : "");
            }).join("");
        var wordHtml = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"></head><body>' + htmlBody + '</body></html>';
        triggerBlobDownload(new Blob([wordHtml], { type: "application/msword" }), baseName + ".doc");
      }
    }
    showToast(t("docDownloadedOk", { file: baseName + "." + item.type }));
  } catch (err) {
    showToast("Gagal membuat dokumen: " + (err.message || err));
  }
  if (btnEl) setButtonLoading(btnEl, false);
}



/* ============================================================================
   10. v7.2 EXTENSIONS: 9-LANG WIZARD & TOASTS, SIDEBAR PROFILE CHIP,
       OFFLINE BANNER & GLOBAL AUTO-KICK ON BAN / SESSION REVOKE
   ============================================================================ */
(function extendV72I18n() {
  var packs = {
    id: {
      tabAccount: "Akun",
      tabUsage: "Batas Penggunaan",
      usageTabSub: "Pantau sisa kuota permintaan, token harian, status cooldown, dan jadwal reset per platform & API key.",
      refreshUsageBtn: "Perbarui",
      usageTokenGlobalTitle: "Token Harian (Global)",
      usageTokenLabel: "Token",
      usageTokAvail: "Tersedia",
      usageTokUsed: "Terpakai",
      usageNoKeysMsg: "Belum ada API key aktif. Pasang API key pribadimu di Pengaturan → Koneksi untuk mulai memakai AI serta melihat kuota & model aktif.",
      usageNoKeysShort: "Belum ada API Key aktif",
      offlineBannerMsg: "Mode Offline — Membaca Cache Lokal & TTS Offline Aktif",
      sessionExpiredMsg: "Sesi kamu berakhir atau dicabut. Silakan masuk kembali.",
      mediaProcessingWait: "Gemini sedang memproses media {name} ({pct}%)...",
      adminBannedPermOk: "Akun berhasil diblokir permanen.",
      adminBannedTempOk: "Akun ditangguhkan sementara selama {h} jam.",
      adminUnbannedOk: "Blokir akun berhasil dicabut (Unban).",
      adminForceLogoutOk: "Semua sesi aktif akun tersebut telah diputus.",
      adminDeletedOk: "Akun {email} berhasil dihapus permanen.",
      docDownloadedOk: "File {file} berhasil diunduh!",
      wizStep1Title: "1. Bahasa & Pengenalan",
      wizStep2Title: "2. Setup Cloudflare",
      wizStep3Title: "3. API Key Gratis",
      wizStepOf: "Langkah {cur} dari {total}",
      wizWelcomeTitle: "Selamat datang di SolarMind Council v7.2!",
      wizWelcomeDesc: "Aplikasi ini mengolah prompt kamu bersama 3+ model AI gratis secara paralel dengan akun & API key pribadi masing-masing pengguna. Tampilan otomatis mengikuti tema sistem perangkatmu.",
      wizLangLabel: "Pilih Bahasa Antarmuka (Output AI tetap mengikuti bahasa prompt kamu):",
      wizMultiUserNote: "Setiap pengguna memakai API Key AI pribadi (100% gratis dari Groq, Google AI Studio, OpenRouter, atau NVIDIA NIM) yang disimpan terenkripsi di database D1.",
      wizCfHeading: "Deploy Mandiri di Cloudflare Workers & D1 (Opsional)",
      wizCfIntro: "Jika kamu memakai aplikasi publik ini, langsung lanjut ke Langkah 3 (API Key). Untuk hosting sendiri di akun Cloudflare pribadimu (gratis 100.000 req/hari + D1 5GB), ikuti 4 langkah ini:",
      wizCfStep1: "Daftar gratis di dash.cloudflare.com, lalu login CLI & buat database D1:",
      wizCfStep2: "Salin database_id ke wrangler.jsonc pada binding DB. Seluruh tabel (users, sessions, chats, user_api_keys, memories) dibuat otomatis.",
      wizCfStep3: "Pasang API key server & kunci enkripsi vault opsional (VAULT_ENCRYPTION_KEY):",
      wizCfStep4: "Jalankan npm run deploy lalu daftarkan akun pertamamu sebagai Owner / Admin.",
      wizGetKey: "Ambil Key",
      wizApiIntro: "Tempel minimal 1 API key gratis di bawah ini (direkomendasikan Groq + Google AI Studio untuk kecepatan, gambar & video). Key disimpan terenkripsi per akun di D1."
    },
    en: {
      tabAccount: "Account",
      tabUsage: "Usage Limits",
      usageTabSub: "Monitor remaining request quotas, daily tokens, cooldown status, and reset schedules per platform & API key.",
      refreshUsageBtn: "Refresh",
      usageTokenGlobalTitle: "Daily Tokens (Global)",
      usageTokenLabel: "Tokens",
      usageTokAvail: "Available",
      usageTokUsed: "Used",
      usageNoKeysMsg: "No active API key configured. Add your own API key in Settings → Connections to start chatting and track quota & models.",
      usageNoKeysShort: "No active API Key",
      offlineBannerMsg: "Offline Mode — Local Chat Cache & Offline TTS Active",
      sessionExpiredMsg: "Your session has expired or was revoked. Please sign in again.",
      mediaProcessingWait: "Gemini is processing media {name} ({pct}%)...",
      adminBannedPermOk: "Account permanently banned.",
      adminBannedTempOk: "Account temporarily suspended for {h} hour(s).",
      adminUnbannedOk: "Account unbanned successfully.",
      adminForceLogoutOk: "All active sessions for this account were terminated.",
      adminDeletedOk: "Account {email} permanently deleted.",
      docDownloadedOk: "File {file} downloaded!",
      wizStep1Title: "1. Language & Welcome",
      wizStep2Title: "2. Cloudflare Setup",
      wizStep3Title: "3. Free API Keys",
      wizStepOf: "Step {cur} of {total}",
      wizWelcomeTitle: "Welcome to SolarMind Council v7.2!",
      wizWelcomeDesc: "Process every prompt with 3+ free AI models in parallel using your own private account & API keys. Theme adapts automatically to your device.",
      wizLangLabel: "Choose Interface Language (AI replies always match your prompt language):",
      wizMultiUserNote: "Each user brings their own free AI API keys (Groq, Google AI Studio, OpenRouter, or NVIDIA NIM), stored encrypted per account in D1.",
      wizCfHeading: "Self-Host on Cloudflare Workers & D1 (Optional)",
      wizCfIntro: "If you are using this hosted workspace, jump straight to Step 3 (API Keys). To self-host on your own free Cloudflare account (100k req/day + 5GB D1):",
      wizCfStep1: "Sign up free at dash.cloudflare.com, then authenticate Wrangler & create D1:",
      wizCfStep2: "Paste database_id into wrangler.jsonc under DB binding. All tables auto-migrate on first request.",
      wizCfStep3: "Set optional server secrets & vault encryption key (VAULT_ENCRYPTION_KEY):",
      wizCfStep4: "Run npm run deploy and register your first account as Owner / Admin.",
      wizGetKey: "Get Key",
      wizApiIntro: "Paste at least 1 free API key below (Groq + Google AI Studio recommended for speed, vision & video). Saved encrypted per account in D1."
    },
    es: {
      tabAccount: "Cuenta",
      tabUsage: "Límites de Uso",
      usageTabSub: "Supervisa las cuotas restantes, tokens diarios, estado de enfriamiento y horarios de reinicio por plataforma y clave API.",
      refreshUsageBtn: "Actualizar",
      usageTokenGlobalTitle: "Tokens Diarios (Global)",
      usageTokenLabel: "Tokens",
      usageTokAvail: "Disp.",
      usageTokUsed: "Usado",
      usageNoKeysMsg: "Sin clave API activa. Añade tu clave API en Ajustes → Conexiones para ver tu cuota y modelos activos.",
      usageNoKeysShort: "Sin clave API activa",
      offlineBannerMsg: "Modo Sin Conexión — Caché Local y TTS Offline Activos",
      sessionExpiredMsg: "Tu sesión expiró o fue revocada. Inicia sesión de nuevo.",
      mediaProcessingWait: "Gemini está procesando {name} ({pct}%)...",
      adminBannedPermOk: "Cuenta bloqueada permanentemente.",
      adminBannedTempOk: "Cuenta suspendida por {h} hora(s).",
      adminUnbannedOk: "Bloqueo eliminado correctamente.",
      adminForceLogoutOk: "Todas las sesiones activas fueron cerradas.",
      adminDeletedOk: "Cuenta {email} eliminada permanentemente.",
      docDownloadedOk: "¡Archivo {file} descargado!",
      wizStep1Title: "1. Idioma y Bienvenida", wizStep2Title: "2. Cloudflare", wizStep3Title: "3. Claves API Gratis",
      wizStepOf: "Paso {cur} de {total}",
      wizWelcomeTitle: "¡Bienvenido a SolarMind Council v7.2!",
      wizWelcomeDesc: "Analiza tus consultas con 3+ IAs gratuitas en paralelo con tu cuenta y claves API personales.",
      wizLangLabel: "Elige idioma de la interfaz (la IA siempre responde en el idioma de tu mensaje):",
      wizMultiUserNote: "Cada usuario usa sus propias claves API gratuitas (Groq, Google AI Studio, OpenRouter o NVIDIA NIM), cifradas en D1.",
      wizCfHeading: "Auto-hospedaje en Cloudflare Workers y D1 (Opcional)",
      wizCfIntro: "Si ya usas esta app, pasa directamente al Paso 3 (Claves API).",
      wizCfStep1: "Crea una cuenta gratis en dash.cloudflare.com y crea tu D1:",
      wizCfStep2: "Copia database_id en wrangler.jsonc. Todas las tablas se crean automáticamente.",
      wizCfStep3: "Configura los secretos opcionales y VAULT_ENCRYPTION_KEY:",
      wizCfStep4: "Ejecuta npm run deploy y registra tu primera cuenta como Admin.",
      wizGetKey: "Obtener Clave",
      wizApiIntro: "Pega al menos 1 clave API gratuita abajo (se recomienda Groq + Google AI Studio)."
    },
    ar: {
      tabAccount: "الحساب",
      tabUsage: "حدود الاستخدام",
      usageTabSub: "راقب حصص الطلبات المتبقية والرموز اليومية وحالة التهدئة ومواعيد إعادة التعيين لكل منصة ومفتاح API.",
      refreshUsageBtn: "تحديث",
      usageTokenGlobalTitle: "الرموز اليومية (شامل)",
      usageTokenLabel: "الرموز",
      usageTokAvail: "متاح",
      usageTokUsed: "مستخدم",
      usageNoKeysMsg: "لا يوجد مفتاح API نشط. أضف مفتاحك الخاص في الإعدادات ← الاتصالات لعرض الحصة والنماذج المتاحة.",
      usageNoKeysShort: "لا يوجد مفتاح API نشط",
      offlineBannerMsg: "الوضع غير المتصل — قراءة الذاكرة المحلية والنطق دون إنترنت نشطان",
      sessionExpiredMsg: "انتهت جلستك أو تم إلغاؤها. يرجى تسجيل الدخول مجدداً.",
      mediaProcessingWait: "جارٍ معالجة الوسائط {name} ({pct}%)...",
      adminBannedPermOk: "تم حظر الحساب نهائياً.", adminBannedTempOk: "تم تعليق الحساب لمدة {h} ساعة.",
      adminUnbannedOk: "تم إلغاء حظر الحساب.", adminForceLogoutOk: "تم إنهاء جميع جلسات الحساب.",
      adminDeletedOk: "تم حذف الحساب {email} نهائياً.", docDownloadedOk: "تم تنزيل الملف {file}!",
      wizStep1Title: "1. اللغة والترحيب", wizStep2Title: "2. إعداد Cloudflare", wizStep3Title: "3. مفاتيح API مجانية",
      wizStepOf: "الخطوة {cur} من {total}",
      wizWelcomeTitle: "مرحباً بك في SolarMind Council v7.2!",
      wizWelcomeDesc: "عالج أسئلتك عبر 3+ نماذج ذكاء اصطناعي مجانية بالتوازي باستخدام حسابك ومفاتيحك الخاصة.",
      wizLangLabel: "اختر لغة الواجهة (ردود الذكاء تتبع دائماً لغة رسالتك):",
      wizMultiUserNote: "يستخدم كل مستخدم مفاتيح API المجانية الخاصة به مشفرة في قاعدة بيانات D1.",
      wizCfHeading: "الاستضافة الذاتية على Cloudflare Workers و D1 (اختياري)",
      wizCfIntro: "إذا كنت تستخدم التطبيق المستضاف حالياً، انتقل مباشرة إلى الخطوة 3.",
      wizCfStep1: "سجّل مجاناً في dash.cloudflare.com وأنشئ قاعدة D1:",
      wizCfStep2: "انسخ database_id إلى wrangler.jsonc وسيتم إنشاء الجداول تلقائياً.",
      wizCfStep3: "أضف الأسرار الاختيارية ومفتاح التشفير VAULT_ENCRYPTION_KEY:",
      wizCfStep4: "شغّل npm run deploy وسجّل حسابك الأول كمسؤول.",
      wizGetKey: "الحصول على المفتاح",
      wizApiIntro: "ألصق مفتاح API مجاني واحد على الأقل أدناه (يوصى بـ Groq و Google AI Studio)."
    },
    zh: {
      tabAccount: "账号",
      tabUsage: "使用限额",
      usageTabSub: "查看各平台与 API 密钥的剩余请求配额、每日 Token、冷却状态与重置时间。",
      refreshUsageBtn: "刷新",
      usageTokenGlobalTitle: "每日 Token（全局）",
      usageTokenLabel: "Token",
      usageTokAvail: "可用",
      usageTokUsed: "已用",
      usageNoKeysMsg: "尚未配置有效的 API 密钥。请在“设置 → 连接”中添加您自己的 API 密钥以查看配额和可用模型。",
      usageNoKeysShort: "未配置 API 密钥",
      offlineBannerMsg: "离线模式 — 本地聊天缓存与离线语音朗读已启用",
      sessionExpiredMsg: "登录会话已过期或被撤销，请重新登录。",
      mediaProcessingWait: "Gemini 正在处理媒体 {name} ({pct}%)...",
      adminBannedPermOk: "账号已永久封禁。", adminBannedTempOk: "账号已临时封禁 {h} 小时。",
      adminUnbannedOk: "已解除封禁。", adminForceLogoutOk: "已强制下线该账号的所有会话。",
      adminDeletedOk: "账号 {email} 已永久删除。", docDownloadedOk: "文件 {file} 已下载！",
      wizStep1Title: "1. 语言与欢迎", wizStep2Title: "2. Cloudflare 部署", wizStep3Title: "3. 免费 API 密钥",
      wizStepOf: "第 {cur} 步，共 {total} 步",
      wizWelcomeTitle: "欢迎使用 SolarMind Council v7.2！",
      wizWelcomeDesc: "使用您自己的账号与免费 API 密钥，通过 3+ AI 模型并行分析并整合答案。",
      wizLangLabel: "选择界面语言（AI 回复始终遵循您输入的语言）：",
      wizMultiUserNote: "每位用户使用自己的免费 AI API 密钥，加密保存于 Cloudflare D1 中。",
      wizCfHeading: "在 Cloudflare Workers & D1 自托管（可选）",
      wizCfIntro: "如直接使用当前服务，请直接跳至第 3 步填写 API 密钥。",
      wizCfStep1: "免费注册 dash.cloudflare.com 并创建 D1 数据库：",
      wizCfStep2: "将 database_id 填入 wrangler.jsonc，所有数据表将自动创建。",
      wizCfStep3: "配置可选服务端密钥及 VAULT_ENCRYPTION_KEY：",
      wizCfStep4: "运行 npm run deploy 并注册首个管理员账号。",
      wizGetKey: "获取密钥",
      wizApiIntro: "请在下方粘贴至少 1 个免费 API 密钥（推荐 Groq + Google AI Studio）。"
    },
    ja: {
      tabAccount: "アカウント",
      tabUsage: "使用制限",
      usageTabSub: "プラットフォームおよびAPIキーごとの残りリクエスト枠、日次トークン、クールダウン状況、リセット時刻を確認できます。",
      refreshUsageBtn: "更新",
      usageTokenGlobalTitle: "本日のトークン（全体）",
      usageTokenLabel: "トークン",
      usageTokAvail: "残り",
      usageTokUsed: "使用",
      usageNoKeysMsg: "有効なAPIキーが設定されていません。「設定 → 接続」からご自身のAPIキーを追加してください。",
      usageNoKeysShort: "APIキー未設定",
      offlineBannerMsg: "オフラインモード — ローカルキャッシュ＆オフラインTTS有効",
      sessionExpiredMsg: "セッションが期限切れか無効化されました。再ログインしてください。",
      mediaProcessingWait: "Geminiがメディア {name} を処理中 ({pct}%)...",
      adminBannedPermOk: "アカウントを永久BANしました。", adminBannedTempOk: "アカウントを {h} 時間停止しました。",
      adminUnbannedOk: "BANを解除しました。", adminForceLogoutOk: "すべてのセッションを終了しました。",
      adminDeletedOk: "アカウント {email} を完全削除しました。", docDownloadedOk: "{file} をダウンロードしました！",
      wizStep1Title: "1. 言語と案内", wizStep2Title: "2. Cloudflare設定", wizStep3Title: "3. 無料APIキー",
      wizStepOf: "ステップ {cur} / {total}",
      wizWelcomeTitle: "SolarMind Council v7.2 へようこそ！",
      wizWelcomeDesc: "3+の無料AIモデルを並列実行し、個人アカウントとAPIキーで安全に同期します。",
      wizLangLabel: "UI言語を選択（AIの回答言語は入力プロンプトに従います）：",
      wizMultiUserNote: "各ユーザーは独自の無料APIキーを使用し、D1に暗号化保存されます。",
      wizCfHeading: "Cloudflare Workers & D1 セルフホスト（任意）",
      wizCfIntro: "公開アプリをご利用の場合はそのままステップ3へお進みください。",
      wizCfStep1: "dash.cloudflare.com に無料登録し、D1を作成：",
      wizCfStep2: "wrangler.jsonc に database_id を設定するとテーブルが自動生成されます。",
      wizCfStep3: "任意のシークレットと VAULT_ENCRYPTION_KEY を設定：",
      wizCfStep4: "npm run deploy を実行し、最初の管理者アカウントを作成します。",
      wizGetKey: "キー取得",
      wizApiIntro: "以下に無料のAPIキーを1つ以上貼り付けてください（Groq + Google AI Studio 推奨）。"
    },
    fr: {
      tabAccount: "Compte",
      tabUsage: "Limites d'utilisation",
      usageTabSub: "Suivez les quotas de requêtes restants, les jetons quotidiens, les cooldowns et les horaires de réinitialisation par plateforme et clé API.",
      refreshUsageBtn: "Actualiser",
      usageTokenGlobalTitle: "Jetons Quotidiens (Global)",
      usageTokenLabel: "Jetons",
      usageTokAvail: "Dispo",
      usageTokUsed: "Utilisé",
      usageNoKeysMsg: "Aucune clé API active. Ajoutez votre clé API dans Paramètres → Connexions pour afficher le quota et les modèles.",
      usageNoKeysShort: "Aucune clé API active",
      offlineBannerMsg: "Mode Hors Ligne — Cache Local et TTS Hors Ligne Actifs",
      sessionExpiredMsg: "Votre session a expiré ou a été révoquée. Veuillez vous reconnecter.",
      mediaProcessingWait: "Gemini traite le média {name} ({pct}%)...",
      adminBannedPermOk: "Compte banni définitivement.", adminBannedTempOk: "Compte suspendu pendant {h} heure(s).",
      adminUnbannedOk: "Compte débanni.", adminForceLogoutOk: "Sessions actives révoquées.",
      adminDeletedOk: "Compte {email} supprimé.", docDownloadedOk: "Fichier {file} téléchargé !",
      wizStep1Title: "1. Langue", wizStep2Title: "2. Cloudflare", wizStep3Title: "3. Clés API",
      wizStepOf: "Étape {cur} sur {total}",
      wizWelcomeTitle: "Bienvenue sur SolarMind Council v7.2 !",
      wizWelcomeDesc: "Traitez vos prompts avec 3+ modèles IA gratuits en parallèle.",
      wizLangLabel: "Choisir la langue de l'interface :",
      wizMultiUserNote: "Chaque utilisateur utilise ses propres clés API gratuites, chiffrées dans D1.",
      wizCfHeading: "Auto-hébergement Cloudflare Workers & D1 (Optionnel)",
      wizCfIntro: "Si vous utilisez cette instance, passez directement à l'Étape 3.",
      wizCfStep1: "Inscrivez-vous sur dash.cloudflare.com et créez D1 :",
      wizCfStep2: "Collez database_id dans wrangler.jsonc.",
      wizCfStep3: "Configurez les secrets optionnels et VAULT_ENCRYPTION_KEY :",
      wizCfStep4: "Lancez npm run deploy et créez le premier compte Admin.",
      wizGetKey: "Obtenir",
      wizApiIntro: "Collez au moins 1 clé API gratuite ci-dessous (Groq + Google AI Studio recommandés)."
    },
    de: {
      tabAccount: "Konto",
      tabUsage: "Nutzungslimits",
      usageTabSub: "Überwache verbleibende Anfragekontingente, tägliche Tokens, Cooldown-Status und Reset-Zeiten pro Plattform & API-Key.",
      refreshUsageBtn: "Aktualisieren",
      usageTokenGlobalTitle: "Tägliche Tokens (Global)",
      usageTokenLabel: "Tokens",
      usageTokAvail: "Frei",
      usageTokUsed: "Genutzt",
      usageNoKeysMsg: "Kein aktiver API-Key konfiguriert. Füge unter Einstellungen → Verbindungen deinen eigenen API-Key hinzu.",
      usageNoKeysShort: "Kein aktiver API-Key",
      offlineBannerMsg: "Offline-Modus — Lokaler Cache & Offline-TTS aktiv",
      sessionExpiredMsg: "Deine Sitzung ist abgelaufen oder wurde widerrufen. Bitte erneut anmelden.",
      mediaProcessingWait: "Gemini verarbeitet Medium {name} ({pct}%)...",
      adminBannedPermOk: "Konto dauerhaft gesperrt.", adminBannedTempOk: "Konto für {h} Stunde(n) gesperrt.",
      adminUnbannedOk: "Sperre aufgehoben.", adminForceLogoutOk: "Alle Sitzungen beendet.",
      adminDeletedOk: "Konto {email} dauerhaft gelöscht.", docDownloadedOk: "Datei {file} heruntergeladen!",
      wizStep1Title: "1. Sprache", wizStep2Title: "2. Cloudflare", wizStep3Title: "3. Gratis API-Keys",
      wizStepOf: "Schritt {cur} von {total}",
      wizWelcomeTitle: "Willkommen bei SolarMind Council v7.2!",
      wizWelcomeDesc: "Verarbeite Prompts parallel mit 3+ kostenlosen KI-Modellen und eigenem Konto.",
      wizLangLabel: "Sprache der Oberfläche wählen (KI antwortet immer in deiner Eingabesprache):",
      wizMultiUserNote: "Jeder Nutzer verwendet eigene kostenlose API-Keys, verschlüsselt in D1 gespeichert.",
      wizCfHeading: "Self-Hosting auf Cloudflare Workers & D1 (Optional)",
      wizCfIntro: "Wenn du diese gehostete App nutzt, gehe direkt zu Schritt 3.",
      wizCfStep1: "Kostenlos auf dash.cloudflare.com registrieren und D1 erstellen:",
      wizCfStep2: "database_id in wrangler.jsonc eintragen; Tabellen werden automatisch angelegt.",
      wizCfStep3: "Optionale Secrets und VAULT_ENCRYPTION_KEY setzen:",
      wizCfStep4: "npm run deploy ausführen und das erste Admin-Konto registrieren.",
      wizGetKey: "Key holen",
      wizApiIntro: "Füge unten mindestens 1 kostenlosen API-Key ein (Groq + Google AI Studio empfohlen)."
    },
    ko: {
      tabAccount: "계정",
      tabUsage: "사용량 제한",
      usageTabSub: "플랫폼 및 API 키별 남은 요청 할당량, 일일 토큰, 쿨다운 상태 및 초기화 일정을 확인합니다.",
      refreshUsageBtn: "새로고침",
      usageTokenGlobalTitle: "일일 토큰 (전체)",
      usageTokenLabel: "토큰",
      usageTokAvail: "남음",
      usageTokUsed: "사용",
      usageNoKeysMsg: "활성화된 API 키가 없습니다. 설정 → 연결에서 본인 API 키를 추가하면 할당량과 사용 가능 모델이 표시됩니다.",
      usageNoKeysShort: "활성 API 키 없음",
      offlineBannerMsg: "오프라인 모드 — 로컬 채팅 캐시 및 오프라인 TTS 활성",
      sessionExpiredMsg: "세션이 만료되었거나 해제되었습니다. 다시 로그인해 주세요.",
      mediaProcessingWait: "Gemini가 미디어 {name} 처리 중 ({pct}%)...",
      adminBannedPermOk: "계정이 영구 차단되었습니다.", adminBannedTempOk: "계정이 {h}시간 동안 일시 정지되었습니다.",
      adminUnbannedOk: "차단이 해제되었습니다.", adminForceLogoutOk: "모든 활성 세션이 종료되었습니다.",
      adminDeletedOk: "{email} 계정이 영구 삭제되었습니다.", docDownloadedOk: "{file} 다운로드 완료!",
      wizStep1Title: "1. 언어 및 안내", wizStep2Title: "2. Cloudflare 설정", wizStep3Title: "3. 무료 API 키",
      wizStepOf: "{total}단계 중 {cur}단계",
      wizWelcomeTitle: "SolarMind Council v7.2에 오신 것을 환영합니다!",
      wizWelcomeDesc: "3+ 무료 AI 모델을 병렬로 실행하며 개인 계정과 API 키로 안전하게 동기화합니다.",
      wizLangLabel: "인터페이스 언어 선택 (AI 답변은 항상 입력 언어를 따릅니다):",
      wizMultiUserNote: "각 사용자는 자신의 무료 API 키를 사용하며 D1에 암호화되어 저장됩니다.",
      wizCfHeading: "Cloudflare Workers & D1 자체 호스팅 (선택)",
      wizCfIntro: "현재 호스팅된 앱을 사용 중이라면 바로 3단계로 이동하세요.",
      wizCfStep1: "dash.cloudflare.com에 무료 가입 후 D1 데이터베이스 생성:",
      wizCfStep2: "wrangler.jsonc에 database_id를 입력하면 테이블이 자동 생성됩니다.",
      wizCfStep3: "선택적 시크릿 및 VAULT_ENCRYPTION_KEY 설정:",
      wizCfStep4: "npm run deploy 실행 후 첫 번째 관리자 계정을 등록하세요.",
      wizGetKey: "키 발급",
      wizApiIntro: "아래에 최소 1개의 무료 API 키를 붙여넣으세요 (Groq + Google AI Studio 권장)."
    }
  };
  for (var lc in packs) {
    if (I18N[lc]) Object.assign(I18N[lc], packs[lc]);
  }
})();

/* Mini Sidebar Account Profile Chip */
function renderSidebarAccountChip() {
  var chip = document.getElementById("sidebarAccountChip");
  if (!chip) return;
  var u = state.authUser;
  if (!u || !state.serverStatus.dbConfigured) {
    chip.style.display = "none";
    return;
  }
  var dispName = String(u.name || u.email || "User").trim();
  var initials = dispName.slice(0, 1).toUpperCase();
  var av = document.getElementById("sidebarAccountAvatar");
  var nm = document.getElementById("sidebarAccountName");
  var em = document.getElementById("sidebarAccountEmail");
  var rl = document.getElementById("sidebarAccountRole");
  if (av) av.textContent = initials;
  if (nm) nm.textContent = dispName;
  if (em) em.textContent = u.email || "";
  if (rl) rl.style.display = u.isOwner ? "inline-flex" : "none";
  chip.style.display = "flex";
}

/* Automatic Slim Offline Indicator Banner */
function syncOfflineBanner() {
  var banner = document.getElementById("offlineBanner");
  if (!banner) return;
  banner.style.display = navigator.onLine ? "none" : "flex";
}

function setupOfflineBannerIndicator() {
  syncOfflineBanner();
  window.addEventListener("online", syncOfflineBanner);
  window.addEventListener("offline", syncOfflineBanner);
}

/* Global Auto-Kick Interceptor when User is Banned or Force-Logged-Out Mid-Session */
var _sessionKickInFlight = false;
function setupGlobalAuthFetchInterceptor() {
  if (window._smFetchWrapped) return;
  window._smFetchWrapped = true;
  var origFetch = window.fetch.bind(window);
  window.fetch = async function(input, init) {
    var resp = await origFetch(input, init);
    try {
      var reqUrl = typeof input === "string" ? input : (input && input.url ? input.url : "");
      var isApi = reqUrl.indexOf("/api/") === 0 || (reqUrl.indexOf(window.location.origin + "/api/") === 0);
      var isPublicAuth = reqUrl.indexOf("/api/auth/") !== -1 || reqUrl.indexOf("/api/status") !== -1;
      if (isApi && !isPublicAuth && (resp.status === 401 || resp.status === 403) && state.serverStatus.authRequired && !_sessionKickInFlight) {
        var cloned = resp.clone();
        var body = await cloned.json().catch(function() { return null; });
        if (body && (body.error === "ACCOUNT_BANNED" || body.error === "UNAUTHORIZED")) {
          _sessionKickInFlight = true;
          state.authToken = "";
          state.authUser = null;
          state.serverStatus.authenticated = false;
          state.serverStatus.banned = body.error === "ACCOUNT_BANNED";
          state.serverStatus.banMessage = body.message || t("sessionExpiredMsg");
          localStorage.removeItem("sm7_auth_token");
          try { localStorage.removeItem("sm76_last_session"); } catch (_) {}
          if (state.ttsState && state.ttsState.status !== "idle") stopSpeech();
          clearAllLocalKeysState();
          renderSidebarAccountChip();
          openAuthModal();
          setTimeout(function() { _sessionKickInFlight = false; }, 1500);
        }
      }
    } catch (_) {}
    return resp;
  };
}

setupGlobalAuthFetchInterceptor();
setupOfflineBannerIndicator();




/* ============================================================================
   11. v7.4 MODULES:
       - API KEY PASSWORD LOCK / UNLOCK PROTECTION
       - ANDROID-ONLY WEBAUTHN PASSKEY (HIDDEN ON DESKTOP)
       - DESKTOP AUTO-DOWNLOADABLE OFFLINE TTS VOICE PACKS (PIPER ONNX + IDB AUDIO CACHE)
   ============================================================================ */
(function extendV74I18n() {
  var packs = {
    id: {
      apiKeyLockedBadge: "Terkunci",
      apiKeyUnlockedBadge: "Terbuka",
      apiKeyUnlockBtn: "Buka Kunci",
      apiKeyLockBtn: "Kunci Kembali",
      apiKeyLockHint: "Pengaturan API Key terkunci agar tidak tidak sengaja terubah. Klik \"Buka Kunci\" dan verifikasi kata sandi untuk mengedit.",
      apiUnlockModalTitle: "Buka Kunci Pengaturan API Key",
      apiUnlockModalSub: "Masukkan kata sandi akun untuk mengubah atau melihat API key.",
      apiUnlockPasskeyBtn: "Buka dengan Passkey (Android)",
      apiKeyUnlockedToast: "Pengaturan API Key dibuka! Akan terkunci otomatis setelah disimpan atau keluar Pengaturan.",
      apiKeyLockedToast: "Pengaturan API Key dikunci kembali.",
      passkeyCardTitle: "Passkey Android (Sidik Jari / Wajah)",
      passkeyCardSub: "Masuk cepat dan buka kunci API Key di perangkat Android menggunakan biometrik tanpa mengetik kata sandi.",
      passkeyAddBtn: "Daftar Passkey",
      passkeyEmpty: "Belum ada Passkey Android terdaftar di akun ini.",
      authPasskeyBtn: "Masuk dengan Passkey (Android)",
      passkeyRegOk: "Passkey Android berhasil didaftarkan!",
      passkeyDelOk: "Passkey berhasil dihapus.",
      ttsPackTitle: "Paket Suara TTS Offline",
      ttsPackSub: "Unduh paket suara bahasa langsung ke penyimpanan lokal browser agar fitur bacakan jawaban berjalan akurat secara offline di Desktop maupun HP.",
      ttsPackInstalled: "Siap Offline",
      ttsPackNotInstalled: "Belum Diunduh",
      ttsPackDownloadBtn: "Unduh Paket",
      ttsPackDeleteBtn: "Hapus",
      ttsPackDownloading: "Mengunduh paket suara {lang} ({pct}%)...",
      ttsPackReadyToast: "Paket suara offline {lang} selesai diunduh & siap dipakai tanpa internet!",
      ttsPackAutoStartToast: "Suara lokal {lang} belum ada di perangkat — mulai mengunduh paket suara offline & memutar audio..."
    },
    en: {
      apiKeyLockedBadge: "Locked",
      apiKeyUnlockedBadge: "Unlocked",
      apiKeyUnlockBtn: "Unlock",
      apiKeyLockBtn: "Lock Again",
      apiKeyLockHint: "API Key settings are locked to prevent accidental edits. Click \"Unlock\" and verify your password to edit.",
      apiUnlockModalTitle: "Unlock API Key Settings",
      apiUnlockModalSub: "Enter your account password to view or edit API keys.",
      apiUnlockPasskeyBtn: "Unlock with Passkey (Android)",
      apiKeyUnlockedToast: "API Key settings unlocked! They will re-lock automatically after saving or leaving Settings.",
      apiKeyLockedToast: "API Key settings locked.",
      passkeyCardTitle: "Android Passkey (Fingerprint / Face)",
      passkeyCardSub: "Sign in quickly and unlock API Keys on Android using device biometrics without typing your password.",
      passkeyAddBtn: "Register Passkey",
      passkeyEmpty: "No Android Passkeys registered on this account yet.",
      authPasskeyBtn: "Sign In with Passkey (Android)",
      passkeyRegOk: "Android Passkey registered!",
      passkeyDelOk: "Passkey removed.",
      ttsPackTitle: "Offline TTS Voice Packs",
      ttsPackSub: "Download language voice packs directly to browser storage for accurate offline speech playback on Desktop & Mobile.",
      ttsPackInstalled: "Offline Ready",
      ttsPackNotInstalled: "Not Downloaded",
      ttsPackDownloadBtn: "Download Pack",
      ttsPackDeleteBtn: "Remove",
      ttsPackDownloading: "Downloading {lang} voice pack ({pct}%)...",
      ttsPackReadyToast: "{lang} offline voice pack downloaded & ready offline!",
      ttsPackAutoStartToast: "No OS voice for {lang} — downloading offline voice pack in background & playing audio..."
    },
    es: {
      apiKeyLockedBadge: "Bloqueado", apiKeyUnlockedBadge: "Desbloqueado", apiKeyUnlockBtn: "Desbloquear", apiKeyLockBtn: "Bloquear",
      apiKeyLockHint: "Las claves API están bloqueadas para evitar cambios accidentales. Desbloquéalas con tu contraseña.",
      apiUnlockModalTitle: "Desbloquear Claves API", apiUnlockModalSub: "Ingresa tu contraseña para ver o editar las claves API.",
      apiUnlockPasskeyBtn: "Desbloquear con Passkey (Android)", authPasskeyBtn: "Entrar con Passkey (Android)",
      passkeyCardTitle: "Passkey Android (Biometría)", passkeyAddBtn: "Registrar Passkey", passkeyEmpty: "Sin Passkeys registrados.",
      ttsPackTitle: "Paquetes de Voz TTS Offline", ttsPackInstalled: "Listo Offline", ttsPackNotInstalled: "No Descargado", ttsPackDownloadBtn: "Descargar", ttsPackDeleteBtn: "Eliminar",
      ttsPackDownloading: "Descargando voz {lang} ({pct}%)...", ttsPackReadyToast: "¡Paquete de voz offline {lang} listo!",
      ttsPackAutoStartToast: "Descargando paquete de voz offline {lang} y reproduciendo audio..."
    },
    ar: {
      apiKeyLockedBadge: "مقفل", apiKeyUnlockedBadge: "مفتوح", apiKeyUnlockBtn: "فتح القفل", apiKeyLockBtn: "إعادة القفل",
      apiKeyLockHint: "مفاتيح API مقفلة لمنع التعديل العرضي. افتح القفل بكلمة المرور للتعديل.",
      apiUnlockModalTitle: "فتح قفل مفاتيح API", apiUnlockModalSub: "أدخل كلمة المرور لعرض أو تعديل المفاتيح.",
      apiUnlockPasskeyBtn: "فتح باستخدام Passkey (أندرويد)", authPasskeyBtn: "الدخول عبر Passkey (أندرويد)",
      passkeyCardTitle: "مفتاح مرور أندرويد (بصمة/وجه)", passkeyAddBtn: "تسجيل Passkey", passkeyEmpty: "لا توجد مفاتيح مرور مسجلة.",
      ttsPackTitle: "حزم الصوت دون إنترنت (TTS)", ttsPackInstalled: "جاهز دون إنترنت", ttsPackNotInstalled: "غير محمّل", ttsPackDownloadBtn: "تنزيل الحزمة", ttsPackDeleteBtn: "حذف",
      ttsPackDownloading: "جارٍ تنزيل حزمة الصوت {lang} ({pct}%)...", ttsPackReadyToast: "حزمة الصوت {lang} جاهزة للعمل دون إنترنت!",
      ttsPackAutoStartToast: "جارٍ تنزيل حزمة الصوت {lang} وتشغيل الصوت..."
    },
    zh: {
      apiKeyLockedBadge: "已锁定", apiKeyUnlockedBadge: "已解锁", apiKeyUnlockBtn: "解锁", apiKeyLockBtn: "重新锁定",
      apiKeyLockHint: "API 密钥已锁定以防误操作，点击“解锁”并验证密码后可编辑。",
      apiUnlockModalTitle: "解锁 API 密钥设置", apiUnlockModalSub: "请输入账号密码以查看或修改 API 密钥。",
      apiUnlockPasskeyBtn: "使用 Passkey 解锁 (Android)", authPasskeyBtn: "使用 Passkey 登录 (Android)",
      passkeyCardTitle: "Android Passkey（指纹/面容）", passkeyAddBtn: "注册 Passkey", passkeyEmpty: "尚未注册 Android Passkey。",
      ttsPackTitle: "离线 TTS 语音包", ttsPackInstalled: "离线就绪", ttsPackNotInstalled: "未下载", ttsPackDownloadBtn: "下载语音包", ttsPackDeleteBtn: "删除",
      ttsPackDownloading: "正在下载 {lang} 语音包 ({pct}%)...", ttsPackReadyToast: "{lang} 离线语音包已下载完成！",
      ttsPackAutoStartToast: "正在后台下载 {lang} 离线语音包并播放音频..."
    },
    ja: {
      apiKeyLockedBadge: "ロック中", apiKeyUnlockedBadge: "解除済み", apiKeyUnlockBtn: "ロック解除", apiKeyLockBtn: "ロックする",
      apiKeyLockHint: "誤編集を防ぐためAPIキーはロックされています。パスワードで解除してください。",
      apiUnlockModalTitle: "APIキー設定のロック解除", apiUnlockModalSub: "パスワードを入力してロックを解除してください。",
      apiUnlockPasskeyBtn: "Passkeyで解除 (Android)", authPasskeyBtn: "Passkeyでログイン (Android)",
      passkeyCardTitle: "Android Passkey（生体認証）", passkeyAddBtn: "Passkey登録", passkeyEmpty: "登録済みのPasskeyはありません。",
      ttsPackTitle: "オフラインTTS音声パック", ttsPackInstalled: "オフライン対応", ttsPackNotInstalled: "未ダウンロード", ttsPackDownloadBtn: "ダウンロード", ttsPackDeleteBtn: "削除",
      ttsPackDownloading: "{lang} 音声パックをダウンロード中 ({pct}%)...", ttsPackReadyToast: "{lang} オフライン音声パックの準備が完了しました！",
      ttsPackAutoStartToast: "{lang} 音声パックをダウンロードしながら再生します..."
    },
    fr: {
      apiKeyLockedBadge: "Verrouillé", apiKeyUnlockedBadge: "Déverrouillé", apiKeyUnlockBtn: "Déverrouiller", apiKeyLockBtn: "Verrouiller",
      apiKeyLockHint: "Les clés API sont verrouillées contre les modifications accidentelles.",
      apiUnlockModalTitle: "Déverrouiller les Clés API", apiUnlockModalSub: "Entrez votre mot de passe pour modifier les clés API.",
      apiUnlockPasskeyBtn: "Déverrouiller via Passkey (Android)", authPasskeyBtn: "Connexion Passkey (Android)",
      passkeyCardTitle: "Passkey Android (Biométrie)", passkeyAddBtn: "Ajouter Passkey", passkeyEmpty: "Aucun Passkey enregistré.",
      ttsPackTitle: "Packs Vocaux TTS Hors Ligne", ttsPackInstalled: "Prêt Hors Ligne", ttsPackNotInstalled: "Non Téléchargé", ttsPackDownloadBtn: "Télécharger", ttsPackDeleteBtn: "Supprimer",
      ttsPackDownloading: "Téléchargement voix {lang} ({pct}%)...", ttsPackReadyToast: "Pack vocal hors ligne {lang} prêt !",
      ttsPackAutoStartToast: "Téléchargement du pack vocal {lang} et lecture audio..."
    },
    de: {
      apiKeyLockedBadge: "Gesperrt", apiKeyUnlockedBadge: "Entsperrt", apiKeyUnlockBtn: "Entsperren", apiKeyLockBtn: "Sperren",
      apiKeyLockHint: "API-Schlüssel sind vor versehentlichen Änderungen geschützt. Zum Bearbeiten entsperren.",
      apiUnlockModalTitle: "API-Schlüssel entsperren", apiUnlockModalSub: "Passwort eingeben, um API-Schlüssel anzuzeigen oder zu bearbeiten.",
      apiUnlockPasskeyBtn: "Mit Passkey entsperren (Android)", authPasskeyBtn: "Mit Passkey anmelden (Android)",
      passkeyCardTitle: "Android Passkey (Biometrie)", passkeyAddBtn: "Passkey registrieren", passkeyEmpty: "Keine Passkeys registriert.",
      ttsPackTitle: "Offline-TTS-Sprachpakete", ttsPackInstalled: "Offline bereit", ttsPackNotInstalled: "Nicht geladen", ttsPackDownloadBtn: "Herunterladen", ttsPackDeleteBtn: "Löschen",
      ttsPackDownloading: "Lade {lang}-Sprachpaket ({pct}%)...", ttsPackReadyToast: "{lang} Offline-Sprachpaket bereit!",
      ttsPackAutoStartToast: "Lade {lang} Offline-Sprachpaket im Hintergrund & starte Wiedergabe..."
    },
    ko: {
      apiKeyLockedBadge: "잠김", apiKeyUnlockedBadge: "잠금 해제", apiKeyUnlockBtn: "잠금 해제", apiKeyLockBtn: "다시 잠그기",
      apiKeyLockHint: "실수로 변경되지 않도록 API 키가 잠겨 있습니다. 비밀번호로 잠금을 해제하세요.",
      apiUnlockModalTitle: "API 키 설정 잠금 해제", apiUnlockModalSub: "API 키를 보거나 편집하려면 비밀번호를 입력하세요.",
      apiUnlockPasskeyBtn: "Passkey로 잠금 해제 (Android)", authPasskeyBtn: "Passkey로 로그인 (Android)",
      passkeyCardTitle: "Android Passkey (지문/얼굴)", passkeyAddBtn: "Passkey 등록", passkeyEmpty: "등록된 Passkey가 없습니다.",
      ttsPackTitle: "오프라인 TTS 음성 팩", ttsPackInstalled: "오프라인 준비됨", ttsPackNotInstalled: "미다운로드", ttsPackDownloadBtn: "다운로드", ttsPackDeleteBtn: "삭제",
      ttsPackDownloading: "{lang} 음성 팩 다운로드 중 ({pct}%)...", ttsPackReadyToast: "{lang} 오프라인 음성 팩이 준비되었습니다!",
      ttsPackAutoStartToast: "{lang} 오프라인 음성 팩을 다운로드하며 재생합니다..."
    }
  };
  for (var lc in packs) {
    if (I18N[lc]) Object.assign(I18N[lc], packs[lc]);
  }
})();

/* --- 11.1 API KEY LOCK / UNLOCK CONTROLS --- */
function onApiKeyLockToggleClick() {
  if (isApiKeyEditLocked()) {
    openApiKeyUnlockModal();
  } else {
    lockApiKeysSection();
  }
}

function lockApiKeysSection() {
  if (!isApiKeyEditLocked()) {
    syncDraftKeyAccountsFromDOM();
  }
  state.apiKeysUnlocked = false;
  renderApiKeysManager();
  showToast(t("apiKeyLockedToast"));
}

function openApiKeyUnlockModal() {
  var inp = document.getElementById("apiUnlockPwdInput");
  var err = document.getElementById("apiUnlockErr");
  if (inp) { inp.value = ""; inp.type = "password"; }
  if (err) { err.style.display = "none"; err.textContent = ""; }
  var pkBtn = document.getElementById("apiUnlockPasskeyBtn");
  if (pkBtn) {
    pkBtn.style.display = isAndroidPasskeySupported() ? "inline-flex" : "none";
  }
  document.getElementById("apiKeyUnlockModal").classList.add("open");
  setTimeout(function() { if (inp) inp.focus(); }, 40);
}

function closeApiKeyUnlockModal() {
  var m = document.getElementById("apiKeyUnlockModal");
  if (m) m.classList.remove("open");
  var inp = document.getElementById("apiUnlockPwdInput");
  if (inp) inp.value = "";
}

async function submitApiKeyUnlockPassword() {
  var inp = document.getElementById("apiUnlockPwdInput");
  var err = document.getElementById("apiUnlockErr");
  var pwd = inp ? inp.value : "";
  if (!pwd) {
    if (err) { err.textContent = "Kata sandi wajib diisi."; err.style.display = "block"; }
    return;
  }
  if (err) err.style.display = "none";
  setButtonLoading("apiUnlockSubmitBtn", true);
  try {
    var r = await fetch("/api/auth/verify-password", {
      method: "POST",
      headers: apiHeaders(),
      body: JSON.stringify({ password: pwd })
    });
    var d = await r.json();
    if (!r.ok) {
      if (err) { err.textContent = d.message || "Kata sandi salah."; err.style.display = "block"; }
    } else {
      state.apiKeysUnlocked = true;
      closeApiKeyUnlockModal();
      renderApiKeysManager();
      showToast(t("apiKeyUnlockedToast"));
    }
  } catch (e) {
    if (err) { err.textContent = e.message || "Gagal terhubung ke server."; err.style.display = "block"; }
  }
  setButtonLoading("apiUnlockSubmitBtn", false);
}

/* Android-only WebAuthn Passkey engine moved to /js/ui-mobile.js */

/* --- 11.3 DESKTOP AUTO-DOWNLOADABLE OFFLINE TTS VOICE PACK ENGINE (PIPER ONNX + IDB AUDIO CACHE) --- */
var TTS_PACK_CACHE_NAME = "solarmind-tts-packs-v1";
var TTS_AUDIO_DB_NAME = "SolarMindTtsAudioV1";
var TTS_RUNTIME_URLS = {
  ortJs: "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.17.1/dist/ort.min.js",
  ortWasm: "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.17.1/dist/ort-wasm-simd.wasm",
  phonJs: "https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/piper_phonemize.js",
  phonWasm: "https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/piper_phonemize.wasm",
  phonData: "https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/piper_phonemize.data"
};

var OFFLINE_TTS_PACKS = {
  id: { label: "Bahasa Indonesia", sizeLabel: "~63 MB", hfBase: "https://huggingface.co/rhasspy/piper-voices/resolve/main/id/id_ID/news_tts/medium/id_ID-news_tts-medium" },
  en: { label: "English (US)", sizeLabel: "~63 MB", hfBase: "https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_US/lessac/medium/en_US-lessac-medium" },
  es: { label: "Español", sizeLabel: "~63 MB", hfBase: "https://huggingface.co/rhasspy/piper-voices/resolve/main/es/es_ES/davefx/medium/es_ES-davefx-medium" },
  ar: { label: "العربية (Arabic)", sizeLabel: "~63 MB", hfBase: "https://huggingface.co/rhasspy/piper-voices/resolve/main/ar/ar_JO/kareem/medium/ar_JO-kareem-medium" },
  zh: { label: "中文 (Mandarin)", sizeLabel: "~63 MB", hfBase: "https://huggingface.co/rhasspy/piper-voices/resolve/main/zh/zh_CN/huayan/medium/zh_CN-huayan-medium" },
  fr: { label: "Français", sizeLabel: "~63 MB", hfBase: "https://huggingface.co/rhasspy/piper-voices/resolve/main/fr/fr_FR/siwis/medium/fr_FR-siwis-medium" },
  de: { label: "Deutsch", sizeLabel: "~63 MB", hfBase: "https://huggingface.co/rhasspy/piper-voices/resolve/main/de/de_DE/thorsten/medium/de_DE-thorsten-medium" }
};

var _ttsPackDownloads = {}; // lang -> { pct, active }
var _ttsPiperSessions = {}; // lang -> { session, cfg }
var _ttsActiveAudio = null;
var _ttsAudioDbPromise = null;

function openTtsAudioDb() {
  if (_ttsAudioDbPromise) return _ttsAudioDbPromise;
  if (!("indexedDB" in window)) return Promise.resolve(null);
  _ttsAudioDbPromise = new Promise(function(resolve) {
    try {
      var req = indexedDB.open(TTS_AUDIO_DB_NAME, 1);
      req.onupgradeneeded = function(ev) {
        var db = ev.target.result;
        if (!db.objectStoreNames.contains("clips")) db.createObjectStore("clips", { keyPath: "key" });
      };
      req.onsuccess = function() { resolve(req.result); };
      req.onerror = function() { resolve(null); };
    } catch (_) { resolve(null); }
  });
  return _ttsAudioDbPromise;
}

function quickChunkHash(lang, text) {
  var s = String(lang || "id") + "|" + String(text || "");
  var h = 2166136261;
  for (var i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36) + "_" + s.length;
}

async function getCachedTtsClip(lang, text) {
  var db = await openTtsAudioDb();
  if (!db) return null;
  var key = quickChunkHash(lang, text);
  return new Promise(function(resolve) {
    try {
      var tx = db.transaction("clips", "readonly");
      var req = tx.objectStore("clips").get(key);
      req.onsuccess = function() { resolve(req.result ? req.result.blob : null); };
      req.onerror = function() { resolve(null); };
    } catch (_) { resolve(null); }
  });
}

async function putCachedTtsClip(lang, text, blob) {
  var db = await openTtsAudioDb();
  if (!db || !blob) return;
  var key = quickChunkHash(lang, text);
  try {
    var tx = db.transaction("clips", "readwrite");
    var store = tx.objectStore("clips");
    store.put({ key: key, blob: blob, savedAt: Date.now() });
    // Cap stored offline clips at 180 chunks (~6-10 MB) via LRU
    var allReq = store.getAllKeys();
    allReq.onsuccess = function() {
      var keys = allReq.result || [];
      if (keys.length > 180) {
        for (var i = 0; i < keys.length - 180; i++) {
          try { store.delete(keys[i]); } catch (_) {}
        }
      }
    };
  } catch (_) {}
}

async function isOfflineTtsPackInstalled(lang) {
  var pack = OFFLINE_TTS_PACKS[lang];
  if (!pack || !("caches" in window)) return false;
  try {
    var cache = await caches.open(TTS_PACK_CACHE_NAME);
    var [m, c, r1] = await Promise.all([
      cache.match(pack.hfBase + ".onnx"),
      cache.match(pack.hfBase + ".onnx.json"),
      cache.match(TTS_RUNTIME_URLS.phonWasm)
    ]);
    return Boolean(m && c && r1);
  } catch (_) {
    return false;
  }
}

function buildTtsAssetCandidates(canonicalUrl) {
  var list = [];
  var proxyPrimary = "/api/tts-pack-asset?url=" + encodeURIComponent(canonicalUrl);
  list.push({ url: proxyPrimary, sameOrigin: true });

  // Mirror fallback for npm CDN assets (jsDelivr -> unpkg) via same-origin proxy
  if (canonicalUrl.indexOf("https://cdn.jsdelivr.net/npm/") === 0) {
    var unpkgUrl = canonicalUrl.replace("https://cdn.jsdelivr.net/npm/", "https://unpkg.com/");
    list.push({ url: "/api/tts-pack-asset?url=" + encodeURIComponent(unpkgUrl), sameOrigin: true });
  }
  // Direct browser CORS fallback last
  list.push({ url: canonicalUrl, sameOrigin: false });
  return list;
}

async function fetchAndCacheWithProgress(cache, url, onProgress) {
  var existing = await cache.match(url);
  if (existing) {
    if (onProgress) onProgress(1, 1);
    return existing;
  }

  var candidates = buildTtsAssetCandidates(url);
  var resp = null;
  var lastErrMsg = "Failed to fetch";
  var fileName = url.split("/").pop() || "asset";

  for (var ci = 0; ci < candidates.length; ci++) {
    var cand = candidates[ci];
    try {
      var opts = cand.sameOrigin
        ? {
            method: "GET",
            credentials: "same-origin",
            headers: state.authToken ? { "Authorization": "Bearer " + state.authToken } : {}
          }
        : { method: "GET", mode: "cors" };
      var r = await fetch(cand.url, opts);
      if (r && r.ok) {
        resp = r;
        break;
      }
      lastErrMsg = "HTTP " + (r ? r.status : "ERR") + " (" + fileName + ")";
    } catch (e) {
      lastErrMsg = (e && e.message ? e.message : "Network error") + " (" + fileName + ")";
    }
  }

  if (!resp) {
    throw new Error(lastErrMsg);
  }

  var total = Number(resp.headers.get("content-length") || "0");
  var ctype = resp.headers.get("content-type") || "application/octet-stream";
  if (!resp.body || !total) {
    var blob = await resp.blob();
    var cResp = new Response(blob, { status: 200, headers: { "Content-Type": ctype } });
    await cache.put(url, cResp.clone());
    if (onProgress) onProgress(1, 1);
    return cResp;
  }

  var reader = resp.body.getReader();
  var chunks = [];
  var loaded = 0;
  while (true) {
    var rd = await reader.read();
    if (rd.done) break;
    chunks.push(rd.value);
    loaded += rd.value.byteLength;
    if (onProgress) onProgress(loaded, total);
  }
  var merged = new Blob(chunks, { type: ctype });
  var cachedResp = new Response(merged, {
    status: 200,
    headers: { "Content-Type": ctype }
  });
  await cache.put(url, cachedResp.clone());
  return cachedResp;
}

async function downloadOfflineTtsPack(lang, silentStart) {
  var pack = OFFLINE_TTS_PACKS[lang];
  if (!pack || !("caches" in window)) return false;
  if (_ttsPackDownloads[lang] && _ttsPackDownloads[lang].active) return false;
  if (!navigator.onLine) {
    showToast("Butuh koneksi internet satu kali untuk mengunduh paket suara offline.");
    return false;
  }

  _ttsPackDownloads[lang] = { active: true, pct: 1 };
  renderOfflineTtsPacksUI();
  if (!silentStart) showToast(t("ttsPackDownloading", { lang: pack.label, pct: 1 }));

  try {
    var cache = await caches.open(TTS_PACK_CACHE_NAME);
    var runtimeList = [
      TTS_RUNTIME_URLS.ortJs,
      TTS_RUNTIME_URLS.ortWasm,
      TTS_RUNTIME_URLS.phonJs,
      TTS_RUNTIME_URLS.phonWasm,
      TTS_RUNTIME_URLS.phonData,
      pack.hfBase + ".onnx.json"
    ];
    for (var i = 0; i < runtimeList.length; i++) {
      await fetchAndCacheWithProgress(cache, runtimeList[i], null);
      _ttsPackDownloads[lang].pct = Math.min(20, Math.round(((i + 1) / runtimeList.length) * 20));
      renderOfflineTtsPacksUI();
    }

    var lastReported = 20;
    await fetchAndCacheWithProgress(cache, pack.hfBase + ".onnx", function(loaded, total) {
      var p = 20 + Math.round((loaded / Math.max(1, total)) * 80);
      _ttsPackDownloads[lang].pct = Math.min(99, p);
      if (p - lastReported >= 10) {
        lastReported = p;
        renderOfflineTtsPacksUI();
        if (!silentStart) showToast(t("ttsPackDownloading", { lang: pack.label, pct: p }));
      }
    });

    _ttsPackDownloads[lang] = { active: false, pct: 100 };
    renderOfflineTtsPacksUI();
    showToast(t("ttsPackReadyToast", { lang: pack.label }), { duration: 4000 });
    return true;
  } catch (err) {
    _ttsPackDownloads[lang] = { active: false, pct: 0 };
    renderOfflineTtsPacksUI();
    if (!silentStart) showToast("Gagal mengunduh paket suara " + pack.label + ": " + (err.message || err));
    return false;
  }
}

function deleteOfflineTtsPack(lang) {
  var pack = OFFLINE_TTS_PACKS[lang];
  if (!pack || !("caches" in window)) return;
  openConfirmModal(
    t("confirmDelTtsTitle"),
    t("confirmDelTtsMsg"),
    t("ttsPackDeleteBtn"),
    async function() {
      try {
        var cache = await caches.open(TTS_PACK_CACHE_NAME);
        await cache.delete(pack.hfBase + ".onnx");
        await cache.delete(pack.hfBase + ".onnx.json");
        if (_ttsWorker) { callTtsWorker({ type: "unload", lang: lang }, 3000).catch(function() {}); }
        renderOfflineTtsPacksUI();
        showToast("Paket suara " + pack.label + " dihapus dari penyimpanan lokal.");
      } catch (_) {}
    },
    { tone: "danger", detail: pack.label + " (" + (pack.sizeLabel || "~63 MB") + ")" }
  );
}

async function renderOfflineTtsPacksUI() {
  var box = document.getElementById("offlineTtsPacksList");
  if (!box) return;
  var codes = Object.keys(OFFLINE_TTS_PACKS);
  var statuses = await Promise.all(codes.map(function(c) { return isOfflineTtsPackInstalled(c); }));

  var html = "";
  for (var i = 0; i < codes.length; i++) {
    var code = codes[i];
    var pack = OFFLINE_TTS_PACKS[code];
    var installed = statuses[i];
    var dl = _ttsPackDownloads[code];
    var isDl = Boolean(dl && dl.active);
    var nativeVoice = pickBestVoiceForLang(code);
    var hasNative = Boolean(nativeVoice && nativeVoice.exactMatch && nativeVoice.voice && nativeVoice.voice.localService);

    var pill = installed
      ? '<span class="health-pill ok">' + escapeHtml(t("ttsPackInstalled")) + '</span>'
      : (isDl
          ? '<span class="health-pill wait">' + (dl.pct || 1) + '%</span>'
          : (hasNative
              ? '<span class="health-pill ok">OS Lokal</span>'
              : '<span class="health-pill">' + escapeHtml(t("ttsPackNotInstalled")) + '</span>'));

    var actions = installed
      ? '<button type="button" class="btn btn-danger" onclick="deleteOfflineTtsPack(\'' + code + '\')">' + escapeHtml(t("ttsPackDeleteBtn")) + '</button>'
      : (isDl
          ? '<div class="usage-mini-bar-row" style="width:100%"><div class="usage-bar-mini"><div class="usage-fill" style="width:' + (dl.pct || 2) + '%"></div></div><span class="usage-mini-pct">' + (dl.pct || 2) + '%</span></div>'
          : '<button type="button" class="btn btn-primary" onclick="downloadOfflineTtsPack(\'' + code + '\', false)">' + ICONS.download + '<span>' + escapeHtml(t("ttsPackDownloadBtn")) + '</span></button>');

    html += '<div class="tts-pack-card' + (installed ? " is-installed" : "") + '">'
      + '<div class="tts-pack-top"><span class="tts-pack-name"><span class="lang-opt-code">' + code.toUpperCase() + '</span><span>' + escapeHtml(pack.label) + '</span></span>' + pill + '</div>'
      + '<div class="tts-pack-meta">Neural Voice (Piper ONNX) &bull; ' + escapeHtml(pack.sizeLabel) + '</div>'
      + '<div class="tts-pack-actions">' + actions + '</div>'
      + '</div>';
  }
  box.innerHTML = html;
}

function encodeFloat32ToWavBlob(samples, sampleRate) {
  var len = samples.length;
  var buf = new ArrayBuffer(44 + len * 2);
  var dv = new DataView(buf);
  var writeStr = function(off, str) { for (var i = 0; i < str.length; i++) dv.setUint8(off + i, str.charCodeAt(i)); };
  writeStr(0, "RIFF");
  dv.setUint32(4, 36 + len * 2, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  dv.setUint32(16, 16, true);
  dv.setUint16(20, 1, true);
  dv.setUint16(22, 1, true);
  dv.setUint32(24, sampleRate, true);
  dv.setUint32(28, sampleRate * 2, true);
  dv.setUint16(32, 2, true);
  dv.setUint16(34, 16, true);
  writeStr(36, "data");
  dv.setUint32(40, len * 2, true);
  var off = 44;
  for (var i = 0; i < len; i++, off += 2) {
    var s = Math.max(-1, Math.min(1, samples[i]));
    dv.setInt16(off, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
  }
  return new Blob([buf], { type: "audio/wav" });
}

async function loadCachedScriptFromPack(cache, url, globalCheck) {
  if (globalCheck && globalCheck()) return;
  var resp = await cache.match(url);
  if (!resp) throw new Error("Runtime script belum di-cache: " + url);
  var blobUrl = URL.createObjectURL(await resp.blob());
  await new Promise(function(resolve, reject) {
    var sc = document.createElement("script");
    sc.src = blobUrl;
    sc.onload = function() { URL.revokeObjectURL(blobUrl); resolve(); };
    sc.onerror = function() { URL.revokeObjectURL(blobUrl); reject(new Error("Gagal memuat runtime offline TTS")); };
    document.head.appendChild(sc);
  });
}

var _ttsWorker = null;
var _ttsWorkerReqSeq = 0;
var _ttsWorkerPending = {};
var _ttsPrefetchCache = {};
var _ttsAudioCtx = null;
var _ttsActiveSource = null;

function getOrCreateTtsAudioCtx() {
  var Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!_ttsAudioCtx || _ttsAudioCtx.state === "closed") {
    _ttsAudioCtx = new Ctx();
  }
  return _ttsAudioCtx;
}

function getOrCreateTtsWorker() {
  if (_ttsWorker) return _ttsWorker;
  if (typeof Worker === "undefined") return null;
  try {
    _ttsWorker = new Worker("/tts-worker.js?v=7.7.2");
    _ttsWorker.onmessage = function(ev) {
      var msg = ev.data || {};
      var p = _ttsWorkerPending[msg.reqId];
      if (!p) return;
      delete _ttsWorkerPending[msg.reqId];
      if (msg.ok) p.resolve(msg);
      else p.reject(new Error(msg.error || "TTS worker error"));
    };
    _ttsWorker.onerror = function() {
      for (var k in _ttsWorkerPending) {
        _ttsWorkerPending[k].reject(new Error("TTS worker crashed"));
        delete _ttsWorkerPending[k];
      }
      try { _ttsWorker.terminate(); } catch (_) {}
      _ttsWorker = null;
    };
    return _ttsWorker;
  } catch (_) {
    return null;
  }
}

function callTtsWorker(payload, timeoutMs) {
  var wk = getOrCreateTtsWorker();
  if (!wk) return Promise.reject(new Error("Web Worker unavailable"));
  var reqId = ++_ttsWorkerReqSeq;
  payload.reqId = reqId;
  return new Promise(function(resolve, reject) {
    var timer = setTimeout(function() {
      if (_ttsWorkerPending[reqId]) {
        delete _ttsWorkerPending[reqId];
        reject(new Error("TTS worker timeout"));
      }
    }, timeoutMs || 35000);
    _ttsWorkerPending[reqId] = {
      resolve: function(res) { clearTimeout(timer); resolve(res); },
      reject: function(err) { clearTimeout(timer); reject(err); }
    };
    wk.postMessage(payload);
  });
}

async function synthesizePiperOfflineChunk(lang, text) {
  var pack = OFFLINE_TTS_PACKS[lang];
  if (!pack) return null;
  var res = await callTtsWorker({ type: "synth", lang: lang, hfBase: pack.hfBase, text: text }, 45000);
  if (res && res.wavBuffer) {
    return new Blob([res.wavBuffer], { type: "audio/wav" });
  }
  return null;
}

function splitSpeechChunksFastStart(text) {
  var clean = String(text || "").trim();
  if (!clean) return [];
  var sentences = clean.match(/[^.!?\n]+[.!?\n]*/g) || [clean];
  var chunks = [];
  var cur = "";
  for (var i = 0; i < sentences.length; i++) {
    var seg = sentences[i].trim();
    if (!seg) continue;
    var cap = chunks.length === 0 ? 110 : 195;
    if ((cur + " " + seg).trim().length <= cap) {
      cur = (cur + " " + seg).trim();
    } else {
      if (cur) chunks.push(cur);
      if (seg.length > cap) {
        var words = seg.split(/\s+/);
        var buf = "";
        for (var w = 0; w < words.length; w++) {
          var nextCap = chunks.length === 0 ? 110 : 195;
          if ((buf + " " + words[w]).trim().length <= nextCap) {
            buf = (buf + " " + words[w]).trim();
          } else {
            if (buf) chunks.push(buf);
            buf = words[w];
          }
        }
        cur = buf;
      } else {
        cur = seg;
      }
    }
  }
  if (cur) chunks.push(cur);
  return chunks;
}

function stopActiveAudioElement() {
  if (_ttsActiveSource) {
    try {
      _ttsActiveSource.onended = null;
      _ttsActiveSource.stop(0);
      _ttsActiveSource.disconnect();
    } catch (_) {}
    _ttsActiveSource = null;
  }
  if (_ttsActiveAudio) {
    try {
      _ttsActiveAudio.onended = null;
      _ttsActiveAudio.onerror = null;
      _ttsActiveAudio.pause();
      if (_ttsActiveAudio._blobUrl) URL.revokeObjectURL(_ttsActiveAudio._blobUrl);
    } catch (_) {}
    _ttsActiveAudio = null;
  }
}

function onAppLanguageChangedForTts(langCode) {
  if (state.view === "settings") renderOfflineTtsPacksUI();
}

/* Zero-Freeze Web Audio API Hardware-Thread Playback + Strict Offline-Only Piper */
function stopSpeech() {
  state._ttsRunId = (state._ttsRunId || 0) + 1;
  _ttsPrefetchCache = {};
  stopActiveAudioElement();
  if (_ttsAudioCtx && _ttsAudioCtx.state === "suspended") {
    try { _ttsAudioCtx.resume(); } catch (_) {}
  }
  if ("speechSynthesis" in window) {
    try { window.speechSynthesis.cancel(); } catch (_) {}
  }
  state.ttsState = { turnIdx: -1, status: "idle", mode: "none", chunks: [], chunkIdx: 0, lang: "id", voice: null };
  syncTtsButtonsUI();
}

async function resolveAudioPayloadForChunk(lang, text, packInstalled) {
  var blob = null;
  // 1. Instant IndexedDB cached audio clip (0% CPU, 0ms network, 100% offline!)
  blob = await getCachedTtsClip(lang, text);

  // 2. Online-First Lightweight Path: use /api/tts (~0% CPU, 0MB WASM RAM!) so scrolling NEVER freezes on 4GB RAM laptops!
  if (!blob && navigator.onLine) {
    try {
      var r = await fetch("/api/tts?lang=" + encodeURIComponent(lang) + "&text=" + encodeURIComponent(text), {
        headers: state.authToken ? { "Authorization": "Bearer " + state.authToken } : {},
        credentials: "same-origin"
      });
      if (r.ok) {
        blob = await r.blob();
        putCachedTtsClip(lang, text, blob);
      }
    } catch (_) {}
  }

  // 3. Offline / Fallback Path: synthesize locally via serialized Piper ONNX Web Worker
  if (!blob && packInstalled) {
    try {
      blob = await synthesizePiperOfflineChunk(lang, text);
      if (blob) putCachedTtsClip(lang, text, blob);
    } catch (_) {}
  }

  if (!blob) return null;

  // Pre-decode into hardware-thread Web Audio AudioBuffer before playback starts!
  var audioBuffer = null;
  var ctx = getOrCreateTtsAudioCtx();
  if (ctx) {
    try {
      var ab = await blob.arrayBuffer();
      audioBuffer = await ctx.decodeAudioData(ab);
    } catch (_) {
      audioBuffer = null;
    }
  }
  return { blob: blob, audioBuffer: audioBuffer };
}

function getOrPrefetchChunkPromise(runId, idx, lang, chunks, packInstalled) {
  var key = runId + ":" + idx;
  if (!_ttsPrefetchCache[key] && idx < chunks.length) {
    _ttsPrefetchCache[key] = resolveAudioPayloadForChunk(lang, chunks[idx], packInstalled).catch(function() { return null; });
  }
  return _ttsPrefetchCache[key] || Promise.resolve(null);
}

async function playAudioChunksSequentially(runId, packInstalled) {
  if (state._ttsRunId !== runId || (state.ttsState.status !== "speaking" && state.ttsState.status !== "loading")) return;
  if (state.view !== "chat" || (state.ttsState.chatId && state.activeChatId !== state.ttsState.chatId)) {
    stopSpeech();
    return;
  }
  var chunks = state.ttsState.chunks || [];
  var idx = Number(state.ttsState.chunkIdx) || 0;
  if (idx >= chunks.length) {
    stopSpeech();
    return;
  }
  var lang = state.ttsState.lang || "id";

  var payload = await getOrPrefetchChunkPromise(runId, idx, lang, chunks, packInstalled);
  delete _ttsPrefetchCache[runId + ":" + idx];

  if (state._ttsRunId !== runId || (state.ttsState.status !== "speaking" && state.ttsState.status !== "loading")) return;
  if (!payload) {
    showToast(t("ttsNoVoiceForLang"), { duration: 4200 });
    stopSpeech();
    return;
  }

  if (state.ttsState.status !== "speaking") {
    state.ttsState.status = "speaking";
    syncTtsButtonsUI();
  }

  // Lookahead prefetch strictly 1 chunk ahead AFTER current chunk is ready (zero CPU contention!)
  if (idx + 1 < chunks.length) {
    getOrPrefetchChunkPromise(runId, idx + 1, lang, chunks, packInstalled);
  }

  stopActiveAudioElement();

  // Primary: Hardware-Thread Web Audio API (immune to DOM scroll & GPU compositing!)
  var ctx = getOrCreateTtsAudioCtx();
  if (ctx && payload.audioBuffer) {
    try {
      if (ctx.state === "suspended") await ctx.resume();
      if (state._ttsRunId !== runId || state.ttsState.status !== "speaking") return;
      var src = ctx.createBufferSource();
      src.buffer = payload.audioBuffer;
      src.connect(ctx.destination);
      _ttsActiveSource = src;
      src.onended = function() {
        if (_ttsActiveSource === src) _ttsActiveSource = null;
        if (state._ttsRunId !== runId || state.ttsState.status !== "speaking") return;
        state.ttsState.chunkIdx = idx + 1;
        playAudioChunksSequentially(runId, packInstalled);
      };
      src.start(0);
      return;
    } catch (_) {}
  }

  // Fallback: HTMLAudioElement
  var blobUrl = URL.createObjectURL(payload.blob);
  var audio = new Audio(blobUrl);
  audio._blobUrl = blobUrl;
  _ttsActiveAudio = audio;
  audio.onended = function() {
    if (state._ttsRunId !== runId || state.ttsState.status !== "speaking") return;
    state.ttsState.chunkIdx = idx + 1;
    playAudioChunksSequentially(runId, packInstalled);
  };
  audio.onerror = function() {
    if (state._ttsRunId !== runId) return;
    stopSpeech();
  };
  try {
    await audio.play();
  } catch (_) {
    stopSpeech();
  }
}

async function toggleSpeakTurn(turnIdx) {
  // Unlock Web Audio AudioContext directly inside user gesture!
  var ctx = getOrCreateTtsAudioCtx();
  if (ctx && ctx.state === "suspended" && state.ttsState.status !== "speaking") {
    try { ctx.resume(); } catch (_) {}
  }

  if (state.ttsState.turnIdx === turnIdx) {
    if (state.ttsState.status === "speaking" || state.ttsState.status === "loading") {
      state.ttsState.status = "paused";
      if (state.ttsState.mode === "audio") {
        if (_ttsActiveSource && _ttsAudioCtx && _ttsAudioCtx.state === "running") {
          try { await _ttsAudioCtx.suspend(); } catch (_) {}
        } else if (_ttsActiveAudio) {
          try { _ttsActiveAudio.pause(); } catch (_) {}
        } else {
          state._ttsRunId = (state._ttsRunId || 0) + 1;
        }
      } else {
        state._ttsRunId = (state._ttsRunId || 0) + 1;
        if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (_) {} }
      }
      syncTtsButtonsUI();
      return;
    }
    if (state.ttsState.status === "paused") {
      state.ttsState.status = "speaking";
      syncTtsButtonsUI();
      if (state.ttsState.mode === "audio") {
        if (_ttsActiveSource && _ttsAudioCtx && _ttsAudioCtx.state === "suspended") {
          try { await _ttsAudioCtx.resume(); return; } catch (_) {}
        }
        if (_ttsActiveAudio) {
          try { await _ttsActiveAudio.play(); return; } catch (_) {}
        }
        var resumeAudioId = (state._ttsRunId || 0) + 1;
        state._ttsRunId = resumeAudioId;
        var pkOk = await isOfflineTtsPackInstalled(state.ttsState.lang || "id");
        playAudioChunksSequentially(resumeAudioId, pkOk);
      } else {
        var resumeId = (state._ttsRunId || 0) + 1;
        state._ttsRunId = resumeId;
        setTimeout(function() { runTtsFromCurrentChunk(resumeId); }, 25);
      }
      return;
    }
  }

  var chat = getActiveChat();
  if (!chat || !chat.turns[turnIdx] || !chat.turns[turnIdx].finalReply) return;

  _ttsPrefetchCache = {};
  stopActiveAudioElement();
  if (_ttsAudioCtx && _ttsAudioCtx.state === "suspended") {
    try { await _ttsAudioCtx.resume(); } catch (_) {}
  }
  if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (_) {} }

  var cleanText = stripMarkdownForSpeech(chat.turns[turnIdx].finalReply);
  if (!cleanText) return;

  var detectedLang = detectTextLangForTts(cleanText);
  var langBcpMap = { id: "id-ID", en: "en-US", es: "es-ES", ar: "ar-SA", zh: "zh-CN", ja: "ja-JP", fr: "fr-FR", de: "de-DE", ko: "ko-KR" };
  var chunks = splitSpeechChunksFastStart(cleanText);
  var runId = (state._ttsRunId || 0) + 1;
  state._ttsRunId = runId;

  // On Mobile/Android (or when offline), native OS local voice is ultra-light & zero-latency.
  // On Desktop while online, prefer Web Audio API engine so Chromium's speechSynthesis scroll bug never triggers!
  var isMobileDevice = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || "");
  var pick = pickBestVoiceForLang(detectedLang);
  if (pick.exactMatch && pick.voice && pick.voice.localService && (isMobileDevice || !navigator.onLine)) {
    state.ttsState = {
      turnIdx: turnIdx,
      chatId: chat.id,
      status: "speaking",
      mode: "native",
      chunks: chunks,
      chunkIdx: 0,
      lang: pick.voice.lang || langBcpMap[detectedLang] || "id-ID",
      voice: pick.voice
    };
    syncTtsButtonsUI();
    setTimeout(function() { runTtsFromCurrentChunk(runId); }, 20);
    return;
  }

  state.ttsState = {
    turnIdx: turnIdx,
    chatId: chat.id,
    status: "loading",
    mode: "audio",
    chunks: chunks,
    chunkIdx: 0,
    lang: detectedLang,
    voice: null
  };
  syncTtsButtonsUI();

  var packInstalled = await isOfflineTtsPackInstalled(detectedLang);
  if (state._ttsRunId !== runId) return;

  // Auto-download offline voice pack gently in background ONLY if not installed yet & online
  var packInfo = OFFLINE_TTS_PACKS[detectedLang];
  if (!packInstalled && packInfo && navigator.onLine) {
    showToast(t("ttsPackAutoStartToast", { lang: packInfo.label }), { duration: 4000 });
    downloadOfflineTtsPack(detectedLang, true);
  }

  playAudioChunksSequentially(runId, packInstalled);
}

/* ============================================================================
   12. v7.5 VISUAL SURFACE STYLES ENGINE (SOLID, LIQUID GLASS, OLED, NORDIC)
   ============================================================================ */
(function extendV75I18n() {
  var packs = {
    id: {
      surfaceStyleLabel: "Gaya Permukaan Tema",
      glassBlurLabel: "Intensitas Blur Kaca",
      glassMeshLabel: "Latar Mesh Ambient",
      reduceTransLabel: "Kurangi Transparansi (Hemat Performa)",
      cmdSurfaceSwitch: "Ganti Gaya Tema",
      surfSolidName: "Solid",
      surfSolidDesc: "Bersih & tajam (Default)",
      surfGlassName: "Liquid Glass",
      surfGlassDesc: "Kaca buram + latar mesh",
      surfOledName: "OLED Obsidian",
      surfOledDesc: "Hitam pekat hemat daya",
      surfNordicName: "Nordic Paper",
      surfNordicDesc: "Matte hangat ramah mata",
      surfAuroraName: "Aurora Dusk",
      surfAuroraDesc: "Gradien aurora atmosferik",
      surfStudioName: "Graphite Studio",
      surfStudioDesc: "Minimalis presisi netral"
    },
    en: {
      surfaceStyleLabel: "Theme Surface Style",
      glassBlurLabel: "Glass Blur Intensity",
      glassMeshLabel: "Ambient Mesh Backdrop",
      reduceTransLabel: "Reduce Transparency (Eco Performance)",
      cmdSurfaceSwitch: "Switch Surface Style",
      surfSolidName: "Solid",
      surfSolidDesc: "Clean & crisp (Default)",
      surfGlassName: "Liquid Glass",
      surfGlassDesc: "Frosted glass + mesh glow",
      surfOledName: "OLED Obsidian",
      surfOledDesc: "Pitch black for OLED",
      surfNordicName: "Nordic Paper",
      surfNordicDesc: "Warm matte editorial",
      surfAuroraName: "Aurora Dusk",
      surfAuroraDesc: "Luminous atmospheric glow",
      surfStudioName: "Graphite Studio",
      surfStudioDesc: "Neutral precision minimal"
    },
    es: {
      surfaceStyleLabel: "Estilo de Superficie",
      glassBlurLabel: "Intensidad de Desenfoque",
      glassMeshLabel: "Fondo Mesh Ambiental",
      reduceTransLabel: "Reducir Transparencia (Rendimiento)",
      cmdSurfaceSwitch: "Cambiar Estilo Visual",
      surfSolidName: "Sólido", surfSolidDesc: "Limpio y nítido",
      surfGlassName: "Liquid Glass", surfGlassDesc: "Cristal esmerilado + mesh",
      surfOledName: "OLED Obsidian", surfOledDesc: "Negro puro OLED",
      surfNordicName: "Nordic Paper", surfNordicDesc: "Mate cálido de lectura",
      surfAuroraName: "Aurora Dusk", surfAuroraDesc: "Brillo aurora atmosférico",
      surfStudioName: "Graphite Studio", surfStudioDesc: "Minimalismo neutro"
    },
    ar: {
      surfaceStyleLabel: "نمط سطح الواجهة",
      glassBlurLabel: "شدة ضبابية الزجاج",
      glassMeshLabel: "خلفية متدرجة ناعمة",
      reduceTransLabel: "تقليل الشفافية (توفير الأداء)",
      cmdSurfaceSwitch: "تبديل نمط الواجهة",
      surfSolidName: "صلب", surfSolidDesc: "نظيف وواضح (افتراضي)",
      surfGlassName: "زجاج سائل", surfGlassDesc: "زجاج ضبابي وخلفية ناعمة",
      surfOledName: "OLED أسود", surfOledDesc: "أسود داكن لشاشات OLED",
      surfNordicName: "ورق نورديك", surfNordicDesc: "مطفأ دافئ ومريح للعين",
      surfAuroraName: "أورورا داسك", surfAuroraDesc: "تدرج شفقي مضيء وناعم",
      surfStudioName: "غرافيت ستوديو", surfStudioDesc: "بسيط محايد للتركيز"
    },
    zh: {
      surfaceStyleLabel: "界面材质风格",
      glassBlurLabel: "毛玻璃模糊强度",
      glassMeshLabel: "柔和渐变背景",
      reduceTransLabel: "降低透明度（流畅省电）",
      cmdSurfaceSwitch: "切换界面风格",
      surfSolidName: "标准纯色", surfSolidDesc: "清爽利落（默认）",
      surfGlassName: "液态玻璃", surfGlassDesc: "磨砂玻璃 + 渐变背景",
      surfOledName: "OLED 纯黑", surfOledDesc: "极致纯黑护眼省电",
      surfNordicName: "北欧纸感", surfNordicDesc: "柔和哑光舒适阅读",
      surfAuroraName: "极光暮色", surfAuroraDesc: "深邃极光氛围渐变",
      surfStudioName: "石墨工作室", surfStudioDesc: "中性极简专注编码"
    },
    ja: {
      surfaceStyleLabel: "テーマサーフェススタイル",
      glassBlurLabel: "ガラスぼかし強度",
      glassMeshLabel: "アンビエント背景",
      reduceTransLabel: "透明度を下げる（省電力）",
      cmdSurfaceSwitch: "サーフェススタイル切替",
      surfSolidName: "ソリッド", surfSolidDesc: "標準・クリア",
      surfGlassName: "リキッドグラス", surfGlassDesc: "すりガラス + グラデ背景",
      surfOledName: "OLED漆黒", surfOledDesc: "純黒・高コントラスト",
      surfNordicName: "ノルディック", surfNordicDesc: "温かみのあるマット調",
      surfAuroraName: "オーロラダスク", surfAuroraDesc: "幻想的な極光グラデ",
      surfStudioName: "グラファイト", surfStudioDesc: "無彩色ミニマル設計"
    },
    fr: {
      surfaceStyleLabel: "Style de Surface",
      glassBlurLabel: "Intensité du Flou",
      glassMeshLabel: "Arrière-plan Mesh",
      reduceTransLabel: "Réduire la Transparence",
      cmdSurfaceSwitch: "Changer le Style",
      surfSolidName: "Solide", surfSolidDesc: "Net et classique",
      surfGlassName: "Liquid Glass", surfGlassDesc: "Verre dépoli + mesh",
      surfOledName: "OLED Obsidian", surfOledDesc: "Noir pur OLED",
      surfNordicName: "Nordic Paper", surfNordicDesc: "Mat doux et chaleureux",
      surfAuroraName: "Aurora Dusk", surfAuroraDesc: "Lueur boréale douce",
      surfStudioName: "Graphite Studio", surfStudioDesc: "Minimalisme neutre"
    },
    de: {
      surfaceStyleLabel: "Oberflächenstil",
      glassBlurLabel: "Glas-Unschärfe",
      glassMeshLabel: "Ambient-Mesh-Hintergrund",
      reduceTransLabel: "Transparenz reduzieren",
      cmdSurfaceSwitch: "Oberflächenstil wechseln",
      surfSolidName: "Solid", surfSolidDesc: "Klar & klassisch",
      surfGlassName: "Liquid Glass", surfGlassDesc: "Milchglas + Mesh",
      surfOledName: "OLED Obsidian", surfOledDesc: "Tiefschwarz für OLED",
      surfNordicName: "Nordic Paper", surfNordicDesc: "Warm & matt",
      surfAuroraName: "Aurora Dusk", surfAuroraDesc: "Atmosphärisches Polarlicht",
      surfStudioName: "Graphite Studio", surfStudioDesc: "Neutral & minimalistisch"
    },
    ko: {
      surfaceStyleLabel: "테마 표면 스타일",
      glassBlurLabel: "유리 블러 강도",
      glassMeshLabel: "앰비언트 메시 배경",
      reduceTransLabel: "투명도 줄이기 (성능 우선)",
      cmdSurfaceSwitch: "표면 스타일 전환",
      surfSolidName: "솔리드", surfSolidDesc: "깔끔한 기본 스타일",
      surfGlassName: "리퀴드 글래스", surfGlassDesc: "반투명 유리 + 메시 배경",
      surfOledName: "OLED 옵시디언", surfOledDesc: "완전한 순흑 OLED",
      surfNordicName: "노르딕 페이퍼", surfNordicDesc: "눈이 편한 따뜻한 매트",
      surfAuroraName: "오로라 더스크", surfAuroraDesc: "은은한 극광 그라데이션",
      surfStudioName: "그래파이트", surfStudioDesc: "무채색 미니멀 스튜디오"
    }
  };
  for (var lc in packs) {
    if (I18N[lc]) Object.assign(I18N[lc], packs[lc]);
  }
})();

var VALID_SURFACE_STYLES = ["solid", "glass", "oled", "nordic", "aurora", "studio"];

var SURFACE_STYLES_META = [
  { id: "solid", nameKey: "surfSolidName", descKey: "surfSolidDesc", thumbCls: "sp-solid" },
  { id: "glass", nameKey: "surfGlassName", descKey: "surfGlassDesc", thumbCls: "sp-glass" },
  { id: "oled", nameKey: "surfOledName", descKey: "surfOledDesc", thumbCls: "sp-oled" },
  { id: "nordic", nameKey: "surfNordicName", descKey: "surfNordicDesc", thumbCls: "sp-nordic" },
  { id: "aurora", nameKey: "surfAuroraName", descKey: "surfAuroraDesc", thumbCls: "sp-aurora" },
  { id: "studio", nameKey: "surfStudioName", descKey: "surfStudioDesc", thumbCls: "sp-studio" }
];

function applySurfaceStyle() {
  var surf = VALID_SURFACE_STYLES.indexOf(state.surfaceStyle) !== -1 ? state.surfaceStyle : "solid";
  state.surfaceStyle = surf;
  var blurPx = Math.max(6, Math.min(24, Math.round(Number(state.glassBlur) || 16)));
  state.glassBlur = blurPx;

  var root = document.documentElement;
  root.setAttribute("data-surface", surf);
  root.setAttribute("data-glass-mesh", state.glassMesh ? "1" : "0");
  root.setAttribute("data-reduce-trans", state.reduceTransparency ? "1" : "0");
  root.style.setProperty("--glass-blur", blurPx + "px");

  var mtc = document.getElementById("metaThemeColor");
  if (mtc) {
    var bg = state.theme === "dark"
      ? (surf === "oled" ? "#000000" : (surf === "nordic" ? "#181715" : (surf === "aurora" ? "#090b16" : (surf === "studio" ? "#161618" : "#0d1016"))))
      : (surf === "nordic" ? "#f6f4ee" : (surf === "aurora" ? "#f5f4ff" : (surf === "studio" ? "#fafafa" : "#ffffff")));
    mtc.setAttribute("content", bg);
  }
}

function renderSurfaceStyleGrid() {
  var grid = document.getElementById("surfaceStyleGrid");
  if (!grid) return;
  var html = "";
  for (var i = 0; i < SURFACE_STYLES_META.length; i++) {
    var sm = SURFACE_STYLES_META[i];
    var act = state.surfaceStyle === sm.id;
    html += '<button type="button" class="surface-card' + (act ? " active" : "") + '" onclick="setSurfaceStyle(\'' + sm.id + '\')">'
      + '<span class="surface-preview-thumb ' + sm.thumbCls + '" aria-hidden="true">'
      +   '<span class="sp-sb"></span>'
      +   '<span class="sp-main"><span class="sp-bar"></span><span class="sp-bub"></span><span class="sp-comp"></span></span>'
      + '</span>'
      + '<span class="surface-card-title"><span>' + escapeHtml(t(sm.nameKey)) + '</span>' + (act ? '<span class="ico-slot" style="color:var(--accent)">' + ICONS.check + '</span>' : '') + '</span>'
      + '<span class="surface-card-desc">' + escapeHtml(t(sm.descKey)) + '</span>'
      + '</button>';
  }
  grid.innerHTML = html;
}

function syncSurfaceControlsUI() {
  renderSurfaceStyleGrid();
  var box = document.getElementById("glassControlsBox");
  if (box) box.style.display = state.surfaceStyle === "glass" ? "flex" : "none";
  var blurInp = document.getElementById("optGlassBlur");
  var blurBadge = document.getElementById("glassBlurBadge");
  if (blurInp) blurInp.value = state.glassBlur || 16;
  if (blurBadge) blurBadge.textContent = (state.glassBlur || 16) + "px";
  var meshCb = document.getElementById("optGlassMesh");
  if (meshCb) meshCb.checked = Boolean(state.glassMesh);
  var redCb = document.getElementById("optReduceTrans");
  if (redCb) redCb.checked = Boolean(state.reduceTransparency);
}

function setSurfaceStyle(styleId) {
  if (VALID_SURFACE_STYLES.indexOf(styleId) === -1) styleId = "solid";
  state.surfaceStyle = styleId;
  // Helpful default pairing: OLED Obsidian feels best in Dark, Nordic Paper shines in Light (user can freely toggle Dark/Light anytime!)
  if (styleId === "oled" && state.theme !== "dark") {
    state.themeExplicit = true;
    state.theme = "dark";
    applyTheme();
  } else if (styleId === "nordic" && state.theme !== "light") {
    state.themeExplicit = true;
    state.theme = "light";
    applyTheme();
  }
  applySurfaceStyle();
  syncSurfaceControlsUI();
  if (state.view === "settings") {
    setSettingsDirty(true);
  } else {
    localStorage.setItem("sm75_surface", state.surfaceStyle);
    syncQuickPreferenceToD1();
  }
}

function cycleSurfaceStyle() {
  var order = VALID_SURFACE_STYLES;
  var next = order[(order.indexOf(state.surfaceStyle) + 1) % order.length];
  setSurfaceStyle(next);
  localStorage.setItem("sm75_surface", state.surfaceStyle);
  var meta = SURFACE_STYLES_META.find(function(x) { return x.id === next; });
  showToast(t("surfaceStyleLabel") + ": " + (meta ? t(meta.nameKey) : next));
}

function onGlassBlurChange(val) {
  var n = Math.max(6, Math.min(24, Math.round(Number(val) || 16)));
  state.glassBlur = n;
  applySurfaceStyle();
  syncSurfaceControlsUI();
  if (state.view === "settings") setSettingsDirty(true);
}

function onGlassMeshChange(checked) {
  state.glassMesh = Boolean(checked);
  applySurfaceStyle();
  if (state.view === "settings") setSettingsDirty(true);
}

function onReduceTransChange(checked) {
  state.reduceTransparency = Boolean(checked);
  applySurfaceStyle();
  if (state.view === "settings") setSettingsDirty(true);
}




/* v7.7.6 Friendly Settings Tabs & Labels i18n Pack */
(function extendV776SettingsI18n() {
  if (typeof I18N === "undefined") return;
  var _p = {
    id: Object.assign(I18N.id || {}, {
      tabAi: "Gaya AI",
      tabModels: "Model AI",
      tabWorkspace: "Workspace",
      tabSecurity: "API Key",
      tabUsage: "Kuota",
      scaleSectionTitle: "Ukuran Teks & Tata Letak",
      folderSectionTitle: "Folder & Label Chat",
      ttsPackTitle: "Suara Baca Otomatis (Offline)",
      userMemTitle: "Memori Tentang Saya",
      healthTitle: "Tes Kecepatan & Status Model",
      cooldownTitle: "Status Limit & Pemulihan Model",
      accountSectionTitle: "Profil & Keamanan Akun",
      passkeyCardTitle: "Login Sidik Jari / Wajah (Android)",
      adminUsersTitle: "Kelola Pengguna (Admin)",
      dataSectionTitle: "Cadangan & Sinkronisasi Data",
      tempLabel: "Kreativitas Jawaban (Temperature)"
    }),
    en: Object.assign(I18N.en, {
      tabAi: "AI Style",
      tabModels: "AI Models",
      tabWorkspace: "Workspace",
      tabSecurity: "API Keys",
      tabUsage: "Usage",
      themeSectionTitle: "Theme & Colors",
      scaleSectionTitle: "Text Size & Layout",
      folderSectionTitle: "Chat Folders & Labels",
      ttsPackTitle: "Offline Read-Aloud Voices",
      userMemTitle: "Memory About Me",
      personTitle: "AI Response Style",
      sysSectionTitle: "Custom Instructions & Presets",
      tplSectionTitle: "Quick Command Templates (\"/\")",
      workersLabel: "AI Models & Final Synthesizer",
      healthTitle: "Model Speed & Health Check",
      cooldownTitle: "Rate Limit & Cooldown Status",
      apiSectionTitle: "AI Platform API Keys",
      accountSectionTitle: "Account Profile & Security",
      passkeyCardTitle: "Fingerprint / Face Login (Android)",
      adminUsersTitle: "Manage Users (Admin)",
      dataSectionTitle: "Data Backup & Sync"
    })
  };
  var extraTabs = {
    es: { tabModels: "Modelos IA", tabWorkspace: "Espacio", tabSecurity: "API Keys", tabUsage: "Cuota" },
    ar: { tabModels: "نماذج AI", tabWorkspace: "مساحة العمل", tabSecurity: "مفاتيح API", tabUsage: "الحصة" },
    zh: { tabModels: "AI 模型", tabWorkspace: "工作区", tabSecurity: "API 密钥", tabUsage: "用量" },
    ja: { tabModels: "AIモデル", tabWorkspace: "ワークスペース", tabSecurity: "APIキー", tabUsage: "利用量" },
    fr: { tabModels: "Modèles IA", tabWorkspace: "Espace", tabSecurity: "Clés API", tabUsage: "Quota" },
    de: { tabModels: "KI-Modelle", tabWorkspace: "Workspace", tabSecurity: "API-Keys", tabUsage: "Kontingent" },
    ko: { tabModels: "AI 모델", tabWorkspace: "워크스페이스", tabSecurity: "API 키", tabUsage: "사용량" }
  };
  for (var xk in extraTabs) {
    if (I18N[xk]) Object.assign(I18N[xk], extraTabs[xk]);
  }
})();

/* v7.7.2 Confirmation Dialogs i18n Pack */
(function extendV772ConfirmI18n() {
  var idPack = {
    confirmLogoutTitle: "Keluar dari Akun?",
    confirmLogoutMsg: "Sesi di perangkat ini akan diakhiri. Kamu perlu masuk kembali untuk mengakses percakapan dan pengaturan cloud.",
    confirmLogoutBtn: "Keluar",
    confirmForceLogoutTitle: "Paksa Keluar Pengguna?",
    confirmForceLogoutMsg: "Seluruh sesi aktif pengguna ini di semua perangkat akan segera diputus.",
    confirmForceLogoutBtn: "Force Logout",
    confirmDelKeyTitle: "Hapus Slot API Key?",
    confirmDelKeyMsg: "API key pada slot ini akan dihapus dari draf pengaturan (berlaku permanen setelah Simpan Perubahan).",
    confirmDelPresetTitle: "Hapus Preset Kustom?",
    confirmDelPresetMsg: "Preset instruksi sistem ini akan dihapus dari daftar preset kamu.",
    confirmDelTplTitle: "Hapus Template Prompt?",
    confirmDelTplMsg: "Template perintah slash ini akan dihapus dari pustaka prompt kamu.",
    confirmDelFolderTitle: "Hapus Folder / Tag?",
    confirmDelFolderMsg: "Label folder ini akan dihapus dari daftar filter (percakapan di dalamnya tetap aman).",
    confirmDelWorkerTitle: "Hapus Model Pekerja?",
    confirmDelWorkerMsg: "Baris model pekerja ini akan dikeluarkan dari tim AI Council kamu.",
    confirmDelAttachTitle: "Hapus Lampiran?",
    confirmDelAttachMsg: "File lampiran ini akan dihapus dari pesan yang sedang disusun.",
    confirmDelMemTitle: "Hapus Fakta Memori?",
    confirmDelMemMsg: "Fakta ini akan dihapus permanen sehingga tidak lagi digunakan oleh model AI.",
    confirmClearMemTitle: "Hapus Semua Memori Pribadi?",
    confirmClearMemMsg: "Seluruh {n} fakta pada Memori Tentang Saya akan dihapus permanen dari perangkat dan cloud D1.",
    confirmDelPasskeyTitle: "Hapus Passkey Android?",
    confirmDelPasskeyMsg: "Passkey perangkat ini akan dihapus dan tidak dapat lagi dipakai untuk masuk cepat atau membuka kunci API key.",
    confirmDelTtsTitle: "Hapus Paket Suara Offline?",
    confirmDelTtsMsg: "File model suara akan dihapus dari penyimpanan lokal browser. Kamu bisa mengunduhnya lagi kapan saja saat online.",
    confirmResetDefaultsTitle: "Reset ke Pengaturan Default?",
    confirmResetDefaultsMsg: "Warna tema, gaya permukaan, tim pekerja AI, suhu, dan personalisasi akan dikembalikan ke bawaan awal.",
    confirmResetCooldownTitle: "Reset Semua Cooldown Model?",
    confirmResetCooldownMsg: "Seluruh status cooldown dan blokir sementara model di D1 akan dibersihkan."
  };
  var enPack = {
    confirmLogoutTitle: "Sign Out of Account?",
    confirmLogoutMsg: "Your session on this device will end. You will need to sign in again to access cloud chats and settings.",
    confirmLogoutBtn: "Sign Out",
    confirmForceLogoutTitle: "Force Logout User?",
    confirmForceLogoutMsg: "All active sessions for this user across every device will be revoked immediately.",
    confirmForceLogoutBtn: "Force Logout",
    confirmDelKeyTitle: "Remove API Key Slot?",
    confirmDelKeyMsg: "This API key slot will be removed from your draft settings (saved permanently when you click Save Changes).",
    confirmDelPresetTitle: "Delete Custom Preset?",
    confirmDelPresetMsg: "This custom system prompt preset will be removed from your list.",
    confirmDelTplTitle: "Delete Prompt Template?",
    confirmDelTplMsg: "This slash command template will be removed from your prompt library.",
    confirmDelFolderTitle: "Delete Folder / Tag?",
    confirmDelFolderMsg: "This folder tag will be removed from filters (your chats remain intact).",
    confirmDelWorkerTitle: "Remove AI Worker?",
    confirmDelWorkerMsg: "This worker row will be removed from your AI Council team.",
    confirmDelAttachTitle: "Remove Attachment?",
    confirmDelAttachMsg: "This attached file will be removed from your current message.",
    confirmDelMemTitle: "Delete Memory Fact?",
    confirmDelMemMsg: "This personal memory fact will be permanently removed and no longer used by AI models.",
    confirmClearMemTitle: "Clear All Personal Memories?",
    confirmClearMemMsg: "All {n} saved facts in Memory About Me will be permanently deleted from this device and cloud D1.",
    confirmDelPasskeyTitle: "Remove Android Passkey?",
    confirmDelPasskeyMsg: "This passkey will be deleted and can no longer be used for biometric sign-in or unlocking API keys.",
    confirmDelTtsTitle: "Remove Offline Voice Pack?",
    confirmDelTtsMsg: "The offline voice model will be removed from local browser storage. You can re-download it anytime while online.",
    confirmResetDefaultsTitle: "Reset to Default Settings?",
    confirmResetDefaultsMsg: "Theme colors, surface style, AI worker team, temperature, and personalization will be restored to defaults.",
    confirmResetCooldownTitle: "Reset All Model Cooldowns?",
    confirmResetCooldownMsg: "All temporary cooldowns and model health blocks in D1 will be cleared."
  };
  if (I18N.id) Object.assign(I18N.id, idPack);
  for (var lc in I18N) {
    if (lc === "id") continue;
    if (I18N[lc]) Object.assign(I18N[lc], enPack);
  }
})();

window.addEventListener("pagehide", function() { if (state.ttsState && state.ttsState.status !== "idle") stopSpeech(); });

/* Launch application after BOTH app.js and v71-modules.js have finished loading */
init();
