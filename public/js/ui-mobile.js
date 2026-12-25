/**
 * ============================================================================
 * SolarMind Council v7.7.2 — Mobile UI Controllers (public/js/ui-mobile.js)
 * Handles Mobile-only (<= 820px & Android) interactions:
 *   - Body-Portaled Adaptive Anchored Popovers & Sheets
 *   - Live Interactive Edge-Swipe Sidebar Drawer Gesture (LTR + RTL)
 *   - Dynamic Composer Height & Virtual Keyboard VisualViewport Sync
 *   - Subtle Tactile Haptic Feedback for Key Mobile Actions
 *   - Mobile Topbar More Menu & One-Handed Composer Tools Sheet
 *   - Mobile Adaptive History Menu Positioning
 *   - Android-Only Biometric WebAuthn Passkey Engine
 * Safe to edit Mobile UI logic here without touching Desktop UI.
 * ============================================================================
 */

var _portaledSheets = [];
var _mobileComposerObserver = null;

function triggerMobileHaptic(kind) {
  try {
    if (window.innerWidth > 820) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      navigator.vibrate(kind === "medium" ? 12 : 6);
    }
  } catch (_) {}
}

function syncMobileComposerHeightVar() {
  if (window.innerWidth > 820) {
    document.documentElement.style.removeProperty("--mobile-composer-h");
    return;
  }
  var wrap = document.querySelector(".composer-wrap");
  if (!wrap) return;
  var h = Math.round(wrap.getBoundingClientRect().height || 0);
  if (h > 48) {
    document.documentElement.style.setProperty("--mobile-composer-h", h + "px");
  }
}

function setupMobileComposerObserver() {
  if (_mobileComposerObserver) return;
  var wrap = document.querySelector(".composer-wrap");
  if (!wrap) return;
  syncMobileComposerHeightVar();
  if (typeof ResizeObserver === "function") {
    _mobileComposerObserver = new ResizeObserver(function() {
      syncMobileComposerHeightVar();
    });
    _mobileComposerObserver.observe(wrap);
  }
}

function getMobileViewportBox() {
  var vv = window.visualViewport;
  if (vv && vv.width > 0 && vv.height > 0) {
    return {
      left: Math.round(vv.offsetLeft || 0),
      top: Math.round(vv.offsetTop || 0),
      width: Math.round(vv.width),
      height: Math.round(vv.height)
    };
  }
  return {
    left: 0,
    top: 0,
    width: window.innerWidth || document.documentElement.clientWidth || 360,
    height: window.innerHeight || document.documentElement.clientHeight || 640
  };
}

function positionMobileAnchoredPopover(el, anchorEl, opts) {
  if (!el || window.innerWidth > 820) return;
  opts = opts || {};
  var vp = getMobileViewportBox();
  var edge = 10;
  var gap = 6;
  var maxW = Math.max(180, vp.width - edge * 2);

  var rect = null;
  if (anchorEl && typeof anchorEl.getBoundingClientRect === "function") {
    var r = anchorEl.getBoundingClientRect();
    if (r && (r.width > 0 || r.height > 0)) rect = r;
  }

  // Fallback anchor near top-center if trigger detached
  if (!rect) {
    rect = { left: vp.left + edge, right: vp.left + vp.width - edge, top: vp.top + 54, bottom: vp.top + 54, width: vp.width - edge * 2, height: 0 };
  }

  // 1. Compute adaptive width
  var desiredW;
  if (opts.matchAnchorWidth) {
    desiredW = Math.min(maxW, Math.max(rect.width, opts.minWidth || 190));
  } else if (opts.preferredWidth) {
    desiredW = Math.min(maxW, opts.preferredWidth);
  } else {
    el.style.width = "";
    var naturalW = el.offsetWidth || 230;
    desiredW = Math.min(maxW, Math.max(naturalW, opts.minWidth || 210));
  }
  el.style.width = Math.round(desiredW) + "px";
  el.style.maxWidth = Math.round(maxW) + "px";

  // 2. Compute horizontal position aligned to clicked parent trigger
  var isRtl = document.documentElement.dir === "rtl";
  var triggerMidX = (rect.left + rect.right) / 2;
  var alignRight = opts.align === "right"
    || (!opts.matchAnchorWidth && opts.align !== "left" && (isRtl ? triggerMidX < (vp.left + vp.width * 0.44) : triggerMidX > (vp.left + vp.width * 0.56)));

  var left = alignRight ? (rect.right - desiredW) : rect.left;
  left = Math.max(vp.left + edge, Math.min(vp.left + vp.width - desiredW - edge, left));
  el.style.left = Math.round(left) + "px";
  el.style.right = "auto";

  // 3. Measure natural height after width is applied
  el.style.maxHeight = "";
  el.style.top = "0px";
  el.style.bottom = "auto";
  var natH = Math.max(el.scrollHeight || 0, el.offsetHeight || 0, 80);

  var spaceBelow = (vp.top + vp.height) - rect.bottom - gap - edge;
  var spaceAbove = rect.top - vp.top - gap - edge;
  var maxCap = Math.max(150, Math.round(vp.height * 0.68));

  // Prefer placing RIGHT BELOW clicked parent; adaptively flip ABOVE only if space below is insufficient
  var minComfortBelow = Math.min(natH, 165);
  var placeAbove = (spaceBelow < minComfortBelow) && (spaceAbove > spaceBelow);

  var availH = Math.max(120, Math.min(maxCap, placeAbove ? spaceAbove : spaceBelow));
  var finalH = Math.min(natH, availH);
  var top = placeAbove ? (rect.top - finalH - gap) : (rect.bottom + gap);
  top = Math.max(vp.top + edge, Math.min(vp.top + vp.height - finalH - edge, top));

  el.style.top = Math.round(top) + "px";
  el.style.bottom = "auto";
  el.style.maxHeight = Math.round(availH) + "px";
  el.classList.toggle("anchored-above", placeAbove);
  el.classList.toggle("anchored-below", !placeAbove);
}

function portalMobileSheet(el, opts) {
  if (!el || window.innerWidth > 820) return;
  opts = opts || {};
  if (!el._smPortalHome) {
    var parent = el.parentNode;
    if (parent && parent !== document.body) {
      var marker = document.createComment("sm-portal-home");
      parent.insertBefore(marker, el);
      el._smPortalHome = marker;
      document.body.appendChild(el);
    }
    if (_portaledSheets.indexOf(el) === -1) _portaledSheets.push(el);
  }
  el.classList.add("portaled-sheet");
  el.classList.toggle("portaled-cselect", Boolean(opts.isCselect));
  el.classList.toggle("portaled-modal-sheet", Boolean(opts.isModalSelect));
  el._smAnchorEl = opts.anchor || el._smAnchorEl || null;
  el._smAnchorOpts = opts;
  el.classList.add("open");
  positionMobileAnchoredPopover(el, el._smAnchorEl, opts);
}

function repositionPortaledSheets() {
  if (window.innerWidth > 820) return;
  for (var i = 0; i < _portaledSheets.length; i++) {
    var el = _portaledSheets[i];
    if (el && el.classList.contains("open")) {
      positionMobileAnchoredPopover(el, el._smAnchorEl, el._smAnchorOpts || {});
    }
  }
}

function restorePortaledSheets() {
  while (_portaledSheets.length > 0) {
    var el = _portaledSheets.pop();
    if (!el) continue;
    el.classList.remove("portaled-sheet", "portaled-cselect", "portaled-modal-sheet", "anchored-above", "anchored-below", "open");
    el.style.left = "";
    el.style.top = "";
    el.style.right = "";
    el.style.bottom = "";
    el.style.width = "";
    el.style.maxWidth = "";
    el.style.maxHeight = "";
    el._smAnchorEl = null;
    el._smAnchorOpts = null;
    var marker = el._smPortalHome;
    el._smPortalHome = null;
    if (marker && marker.parentNode) {
      marker.parentNode.insertBefore(el, marker);
      marker.parentNode.removeChild(marker);
    }
  }
}

function showSheetBackdropIfMobile(forModal) {
  if (window.innerWidth <= 820) {
    var sb = document.getElementById("sheetBackdrop");
    if (sb) {
      sb.classList.toggle("modal-layer", Boolean(forModal));
      sb.classList.add("show");
    }
  }
}

function setupEdgeSwipeSidebar() {
  var startX = 0, startY = 0, lastX = 0, startTime = 0;
  var tracking = false, dragging = false, isOpenAtStart = false, isRtlAtStart = false;
  var sbWidth = 304;

  var isReducedMotion = function() {
    return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  };

  document.addEventListener("touchstart", function(e) {
    if (window.innerWidth > 820 || !e.touches || e.touches.length !== 1) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    lastX = startX;
    startTime = Date.now();
    dragging = false;

    if (document.querySelector(".modal-overlay.open, .cmd-overlay.open, .sheet-backdrop.show")) {
      tracking = false;
      return;
    }
    var sb = document.getElementById("sidebar");
    if (!sb) { tracking = false; return; }
    isOpenAtStart = sb.classList.contains("mobile-open");
    isRtlAtStart = document.documentElement.dir === "rtl";
    sbWidth = Math.max(240, Math.round(sb.getBoundingClientRect().width || Math.min(window.innerWidth * 0.85, 312)));

    // Avoid gesture conflicts with horizontally scrollable code/tables or inputs when sidebar is closed
    if (!isOpenAtStart && e.target && typeof e.target.closest === "function") {
      if (e.target.closest("pre, table, .code-block, .table-wrap, .preview-stage, input, textarea, select")) {
        tracking = false;
        return;
      }
    }

    var edgeZone = 32;
    tracking = isRtlAtStart
      ? ((!isOpenAtStart && startX >= window.innerWidth - edgeZone) || isOpenAtStart)
      : ((!isOpenAtStart && startX <= edgeZone) || isOpenAtStart);
  }, { passive: true });

  document.addEventListener("touchmove", function(e) {
    if (!tracking || !e.touches || e.touches.length !== 1) return;
    var curX = e.touches[0].clientX;
    var curY = e.touches[0].clientY;
    var dx = curX - startX;
    var dy = curY - startY;

    if (!dragging) {
      if (Math.abs(dy) > 22 && Math.abs(dy) > Math.abs(dx)) {
        tracking = false;
        return;
      }
      if (Math.abs(dx) < 12) return;
      // Only start dragging in the valid open/close direction
      var validDir = isRtlAtStart
        ? (isOpenAtStart ? dx > 0 : dx < 0)
        : (isOpenAtStart ? dx < 0 : dx > 0);
      if (!validDir) {
        tracking = false;
        return;
      }
      dragging = true;
    }

    lastX = curX;
    if (isReducedMotion()) return;
    var sb = document.getElementById("sidebar");
    if (!sb) return;
    sb.classList.add("is-swiping");

    var tx;
    if (isRtlAtStart) {
      tx = isOpenAtStart
        ? Math.max(0, Math.min(sbWidth, dx))
        : Math.max(0, Math.min(sbWidth, sbWidth + dx));
    } else {
      tx = isOpenAtStart
        ? Math.min(0, Math.max(-sbWidth, dx))
        : Math.min(0, Math.max(-sbWidth, -sbWidth + dx));
    }
    sb.style.setProperty("transform", "translateX(" + Math.round(tx) + "px)", "important");
  }, { passive: true });

  var finishSwipe = function(endX, endY) {
    if (!tracking) return;
    tracking = false;
    var sb = document.getElementById("sidebar");
    if (sb) {
      sb.classList.remove("is-swiping");
      sb.style.removeProperty("transform");
    }
    var dx = endX - startX;
    var dy = Math.abs(endY - startY);
    if (!dragging && dy > 70) return;
    dragging = false;

    var dt = Math.max(1, Date.now() - startTime);
    var velocity = Math.abs(dx) / dt; // px/ms
    var distThreshold = velocity > 0.45 ? 42 : Math.min(96, sbWidth * 0.28);

    if (isRtlAtStart) {
      if (!isOpenAtStart && dx < -distThreshold) { toggleSidebar(true); triggerMobileHaptic("light"); }
      else if (isOpenAtStart && dx > distThreshold) { toggleSidebar(false); triggerMobileHaptic("light"); }
    } else {
      if (!isOpenAtStart && dx > distThreshold) { toggleSidebar(true); triggerMobileHaptic("light"); }
      else if (isOpenAtStart && dx < -distThreshold) { toggleSidebar(false); triggerMobileHaptic("light"); }
    }
  };

  document.addEventListener("touchend", function(e) {
    if (!tracking || !e.changedTouches || e.changedTouches.length !== 1) return;
    finishSwipe(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
  }, { passive: true });

  document.addEventListener("touchcancel", function() {
    if (!tracking) return;
    finishSwipe(startX, startY);
  }, { passive: true });
}

function setupVisualViewportSync() {
  setupMobileComposerObserver();
  if (!window.visualViewport) return;
  var shell = document.getElementById("appShell");
  if (!shell) return;
  var baseH = window.innerHeight || 640;
  var sync = function() {
    if (window.innerWidth <= 820) {
      var vvH = Math.round(window.visualViewport.height);
      shell.style.height = vvH + "px";
      if (vvH > baseH) baseH = vvH;
      var kbOpen = (baseH - vvH) > 120;
      document.body.classList.toggle("mobile-kb-open", kbOpen);
      syncMobileComposerHeightVar();
      repositionPortaledSheets();
    } else {
      shell.style.height = "";
      document.body.classList.remove("mobile-kb-open");
      document.documentElement.style.removeProperty("--mobile-composer-h");
    }
  };
  window.visualViewport.addEventListener("resize", sync);
  window.addEventListener("resize", function() {
    baseH = window.innerHeight || baseH;
    sync();
    if (window.innerWidth > 820) {
      if (_portaledSheets.length > 0) closeAllMenus();
      resetMobileSettingsClasses();
    } else {
      closeHistoryItemMenuOnly();
      if (state.view === "settings" && !document.body.classList.contains("is-mobile-settings-hub") && !document.body.classList.contains("is-mobile-settings-detail")) {
        syncMobileSettingsView(null);
      }
    }
  });
  sync();
}

/* ============================================================================
   MOBILE GEMINI-STYLE GROUPED SETTINGS HUB (<= 820px ONLY)
   Desktop (>= 821px) keeps the original 6-tab Settings layout untouched.
   ============================================================================ */
var _mobileSettingsSection = null;

function getMobileSettingsMenuItems() {
  var isEn = state.lang === "en";
  return [
    {
      group: isEn ? "General & Account" : "Umum & Akun",
      items: [
        {
          id: "appearance",
          tab: "appearance",
          icon: ICONS.palette,
          title: t("tabAppearance") || "Tampilan",
          sub: isEn ? "Theme, surface style & text size" : "Tema, gaya permukaan & ukuran teks"
        },
        {
          id: "account",
          tab: "account",
          icon: ICONS.user,
          title: t("tabAccount") || "Akun",
          sub: isEn ? "Profile, password, recovery & passkey" : "Profil, kata sandi, kode pemulihan & keamanan"
        },
        {
          id: "usage",
          tab: "usage",
          icon: ICONS.barChart,
          title: t("tabUsage") || "Kuota",
          sub: isEn ? "Daily quota, tokens & reset schedule" : "Kuota harian, token & jadwal reset"
        }
      ]
    },
    {
      group: isEn ? "AI & Models" : "AI & Model",
      items: [
        {
          id: "models",
          tab: "models",
          icon: ICONS.cpu,
          title: t("tabModels") || "Model AI",
          sub: isEn ? "AI team, synthesizer, speed test & limits" : "Pilihan model, penggabung, tes & status limit"
        },
        {
          id: "codestudio",
          tab: "codestudio",
          icon: ICONS.code,
          title: "Code Studio",
          sub: isEn ? "Dedicated coding models, verify pass & projects" : "Model coding paralel, verifikasi anti-bug & proyek"
        },
        {
          id: "ai",
          tab: "ai",
          icon: ICONS.brain,
          title: t("tabAi") || "Gaya AI",
          sub: isEn ? "Response style, memory, presets & templates" : "Gaya jawaban, memori, instruksi & template"
        },
        {
          id: "workspace",
          tab: "workspace",
          icon: ICONS.layers,
          title: t("tabWorkspace") || "Workspace",
          sub: isEn ? "Chat folders & offline read-aloud voices" : "Folder chat & suara baca otomatis offline"
        }
      ]
    },
    {
      group: isEn ? "API Keys & Data" : "API Key & Data",
      items: [
        {
          id: "security",
          tab: "security",
          icon: ICONS.key,
          title: t("tabSecurity") || "API Key",
          sub: isEn ? "Connect & lock your AI platform keys" : "Pasang & kunci API key platform AI"
        },
        {
          id: "data",
          tab: "data",
          icon: ICONS.db,
          title: t("tabData") || "Data",
          sub: isEn ? "JSON backup, restore & cloud sync" : "Cadangan JSON, restore & sinkronisasi D1"
        }
      ]
    }
  ];
}

function ensureMobileSettingsHubNodes() {
  var view = document.getElementById("viewSettings");
  if (!view) return { hub: null, subHead: null };

  var subHead = document.getElementById("mobileSettingsSubHeader");
  if (!subHead) {
    subHead = document.createElement("div");
    subHead.id = "mobileSettingsSubHeader";
    subHead.className = "mobile-settings-subhead";
    subHead.style.display = "none";
    subHead.innerHTML =
      '<button type="button" class="btn btn-ghost mobile-sub-back-btn" onclick="closeMobileSettingsDetail()" aria-label="Kembali ke daftar pengaturan">'
      + '<span id="mobileSubBackIcon" class="ico-slot"></span>'
      + '<span data-i18n="settingsNav">Pengaturan</span>'
      + '</button>'
      + '<span id="mobileSettingsSubTitle" class="mobile-sub-title">Tampilan</span>';
    view.insertBefore(subHead, view.firstChild);
  }

  var hub = document.getElementById("mobileSettingsHub");
  if (!hub) {
    var container = view.querySelector(".page-container");
    if (container) {
      hub = document.createElement("div");
      hub.id = "mobileSettingsHub";
      hub.className = "mobile-settings-hub";
      container.insertBefore(hub, container.firstChild);
    }
  }
  return { hub: hub, subHead: subHead };
}

function renderMobileSettingsHub() {
  var nodes = ensureMobileSettingsHubNodes();
  var hub = nodes.hub;
  if (!hub) return false;
  var isEn = state.lang === "en";
  var chev = '<svg class="ico ico-sm msh-chev" viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>';

  var user = state.authUser;
  var accountHtml = "";
  if (user && (user.name || user.email)) {
    var init = String(user.name || user.email || "U").trim().charAt(0).toUpperCase();
    var roleBadge = user.role === "admin" ? '<span class="msh-role-badge">ADMIN</span>' : "";
    accountHtml =
      '<button type="button" class="msh-profile-card" onclick="openMobileSettingsSection(\'account\')">'
      + '<span class="msh-avatar">' + escapeHtml(init) + '</span>'
      + '<span class="msh-profile-info">'
      +   '<span class="msh-profile-name">' + escapeHtml(user.name || "Pengguna") + roleBadge + '</span>'
      +   '<span class="msh-profile-email">' + escapeHtml(user.email || "") + '</span>'
      + '</span>'
      + chev
      + '</button>';
  }

  var groups = getMobileSettingsMenuItems();
  var html =
    '<div class="msh-header">'
    + '<h1>' + escapeHtml(t("settingsNav") || "Pengaturan") + '</h1>'
    + '<p>' + escapeHtml(t("settingsSub") || "Tersinkron otomatis lintas perangkat via Cloudflare D1.") + '</p>'
    + '</div>'
    + accountHtml;

  for (var g = 0; g < groups.length; g++) {
    var grp = groups[g];
    html += '<div class="msh-group">';
    html += '<div class="msh-group-label">' + escapeHtml(grp.group) + '</div>';
    html += '<div class="msh-list">';
    for (var i = 0; i < grp.items.length; i++) {
      var it = grp.items[i];
      html +=
        '<button type="button" class="msh-row" onclick="openMobileSettingsSection(\'' + it.id + '\')">'
        + '<span class="msh-ico">' + it.icon + '</span>'
        + '<span class="msh-text">'
        +   '<span class="msh-title">' + escapeHtml(it.title) + '</span>'
        +   '<span class="msh-sub">' + escapeHtml(it.sub) + '</span>'
        + '</span>'
        + chev
        + '</button>';
    }
    html += '</div></div>';
  }

  html +=
    '<div class="msh-group">'
    + '<div class="msh-list">'
    + '<button type="button" class="msh-row" onclick="navigateTo(\'guide\')">'
    +   '<span class="msh-ico">' + ICONS.book + '</span>'
    +   '<span class="msh-text">'
    +     '<span class="msh-title">' + escapeHtml(t("guideNav") || "Panduan Setup API Key") + '</span>'
    +     '<span class="msh-sub">' + escapeHtml(isEn ? "Step-by-step free API key setup" : "Langkah mudah pasang API key gratis") + '</span>'
    +   '</span>'
    +   chev
    + '</button>'
    + '</div></div>';

  hub.innerHTML = html;
  return true;
}

function openMobileSettingsSection(sectionId) {
  if (window.innerWidth > 820) {
    switchSettingsTab(sectionId || "appearance");
    return;
  }
  var nodes = ensureMobileSettingsHubNodes();
  _mobileSettingsSection = sectionId || "appearance";
  switchSettingsTab(_mobileSettingsSection);

  if (nodes.hub) nodes.hub.style.display = "none";
  document.body.classList.remove("is-mobile-settings-hub");
  document.body.classList.add("is-mobile-settings-detail");
  document.body.setAttribute("data-mobile-settings-sec", _mobileSettingsSection);

  var subHead = nodes.subHead || document.getElementById("mobileSettingsSubHeader");
  var subTitle = document.getElementById("mobileSettingsSubTitle");
  var backIco = document.getElementById("mobileSubBackIcon");
  if (backIco && typeof ICONS !== "undefined") backIco.innerHTML = ICONS.back;

  var groups = getMobileSettingsMenuItems();
  var foundTitle = t("settingsNav") || "Pengaturan";
  for (var g = 0; g < groups.length; g++) {
    for (var i = 0; i < groups[g].items.length; i++) {
      if (groups[g].items[i].id === _mobileSettingsSection) {
        foundTitle = groups[g].items[i].title;
        break;
      }
    }
  }
  if (subTitle) subTitle.textContent = foundTitle;
  if (subHead) subHead.style.display = "flex";

  var scrollEl = document.querySelector("#viewSettings .page-scroll");
  if (scrollEl) scrollEl.scrollTop = 0;
  triggerMobileHaptic("light");
}

function closeMobileSettingsDetail() {
  _mobileSettingsSection = null;
  document.body.classList.remove("is-mobile-settings-detail");
  document.body.removeAttribute("data-mobile-settings-sec");
  var subHead = document.getElementById("mobileSettingsSubHeader");
  if (subHead) subHead.style.display = "none";

  if (window.innerWidth <= 820 && state.view === "settings") {
    var ok = renderMobileSettingsHub();
    var hub = document.getElementById("mobileSettingsHub");
    if (ok && hub && hub.children.length > 0) {
      hub.style.display = "flex";
      document.body.classList.add("is-mobile-settings-hub");
      var scrollEl = document.querySelector("#viewSettings .page-scroll");
      if (scrollEl) scrollEl.scrollTop = 0;
    } else {
      document.body.classList.remove("is-mobile-settings-hub");
    }
  }
  triggerMobileHaptic("light");
}

function syncMobileSettingsView(directSubTab) {
  if (window.innerWidth > 820) {
    resetMobileSettingsClasses();
    return;
  }
  renderMobileSettingsHub();
  if (directSubTab) {
    openMobileSettingsSection(directSubTab);
  } else {
    closeMobileSettingsDetail();
  }
}

function resetMobileSettingsClasses() {
  _mobileSettingsSection = null;
  document.body.classList.remove("is-mobile-settings-hub", "is-mobile-settings-detail");
  document.body.removeAttribute("data-mobile-settings-sec");
  var hub = document.getElementById("mobileSettingsHub");
  if (hub) hub.style.display = "";
  var subHead = document.getElementById("mobileSettingsSubHeader");
  if (subHead) subHead.style.display = "none";
}

function toggleTopMoreMenu(e) {
  e.stopPropagation();
  var menu = document.getElementById("topMoreMenu");
  if (!menu) return;
  var wasOpen = menu.classList.contains("open");
  closeAllMenus();
  if (wasOpen) return;

  var chat = getActiveChat();
  var html = '<div class="dd-section-label">Opsi Percakapan</div>';
  html += '<button type="button" class="dd-item" onclick="closeAllMenus();openCmdPalette()">' + ICONS.search + '<span>Cari / Perintah Cepat</span></button>';
  if (chat) {
    var idx = state.chats.indexOf(chat);
    html += '<button type="button" class="dd-item" onclick="openRenameCurrentChat()">' + ICONS.edit + '<span>' + escapeHtml(t("renameChatTitle")) + '</span></button>';
    html += '<button type="button" class="dd-item" onclick="openFolderModal(null,' + idx + ')">' + ICONS.folder + '<span>Folder: ' + escapeHtml(chat.folder || "Tanpa Folder") + '</span></button>';
    html += '<button type="button" class="dd-item" onclick="openMemoryModal()">' + ICONS.brain + '<span>' + escapeHtml(t("memoryModalTitle")) + '</span></button>';
    if (chat.turns && chat.turns.length > 0) {
      html += '<div class="dd-divider"></div>';
      html += '<button type="button" class="dd-item" onclick="exportCurrentChatFormat(\'md\')">' + ICONS.download + '<span>' + escapeHtml(t("exportChatMd")) + '</span></button>';
      html += '<button type="button" class="dd-item" onclick="exportCurrentChatFormat(\'pdf\')">' + ICONS.fileText + '<span>' + escapeHtml(t("exportChatPdf")) + '</span></button>';
    }
  }
  var anchor = (e && e.currentTarget) || document.getElementById("topMoreBtn");
  menu.innerHTML = html;
  portalMobileSheet(menu, { anchor: anchor, preferredWidth: 236, align: "right" });
  menu.classList.add("open");
  showSheetBackdropIfMobile();
}

function syncMobileToolsIndicator() {
  var btn = document.getElementById("mobileToolsBtn");
  if (!btn) return;
  btn.classList.toggle("tools-active", Boolean(state.webSearchEnabled || state.urlReaderEnabled));
}

function toggleMobileToolsSheet(e) {
  e.stopPropagation();
  var menu = document.getElementById("mobileToolsMenu");
  if (!menu) return;
  var wasOpen = menu.classList.contains("open");
  closeAllMenus();
  if (wasOpen) return;

  var wsBadge = '<span class="dd-state-pill' + (state.webSearchEnabled ? ' is-on' : '') + '">' + (state.webSearchEnabled ? 'ON' : 'OFF') + '</span>';
  var urlBadge = '<span class="dd-state-pill' + (state.urlReaderEnabled ? ' is-on' : '') + '">' + (state.urlReaderEnabled ? 'ON' : 'OFF') + '</span>';

  var html =
    '<div class="dd-section-label">Alat Composer</div>'
    + '<button type="button" class="dd-item" onclick="closeAllMenus();document.getElementById(\'attachFileInput\').click()">' + ICONS.paperclip + '<span>Lampiran Gambar / Dokumen / Kode</span></button>'
    + '<button type="button" class="dd-item" onclick="toggleWebSearch();triggerMobileHaptic(\'light\');closeAllMenus()">' + ICONS.search + '<span>Web Search</span>' + wsBadge + '</button>'
    + '<button type="button" class="dd-item" onclick="toggleUrlReader();triggerMobileHaptic(\'light\');closeAllMenus()">' + ICONS.globe + '<span>Baca Link Web (@url)</span>' + urlBadge + '</button>'
    + '<button type="button" class="dd-item" onclick="toggleSlashMenuBtn(event)">' + ICONS.slash + '<span>Template Prompt (/)</span></button>'
    + '<div class="dd-divider"></div>'
    + '<div class="dd-section-label">Aksi Cepat Satu Tangan</div>'
    + '<button type="button" class="dd-item" onclick="closeAllMenus();createNewChat();triggerMobileHaptic(\'light\')">' + ICONS.plus + '<span>Percakapan Baru</span></button>'
    + '<button type="button" class="dd-item" onclick="closeAllMenus();openCmdPalette()">' + ICONS.search + '<span>Cari Chat &amp; Perintah</span></button>'
    + '<button type="button" class="dd-item" onclick="closeAllMenus();toggleSidebar(true);triggerMobileHaptic(\'light\')">' + ICONS.panelLeft + '<span>Buka Riwayat Sidebar</span></button>';
  var anchor = (e && e.currentTarget) || document.getElementById("mobileToolsBtn");
  menu.innerHTML = html;
  portalMobileSheet(menu, { anchor: anchor, preferredWidth: 276, align: "left" });
  menu.classList.add("open");
  showSheetBackdropIfMobile();
  triggerMobileHaptic("light");
}

/* Mobile Adaptive Context Menu Positioning for Sidebar Chat Room Menu */
function positionMobileHistoryMenu(menu, anchor) {
  positionMobileAnchoredPopover(menu, anchor, { preferredWidth: 244 });
}

function isAndroidPasskeySupported() {
  var ua = String(navigator.userAgent || "");
  var isAndroid = /Android/i.test(ua);
  return Boolean(isAndroid && window.PublicKeyCredential && navigator.credentials && typeof navigator.credentials.create === "function");
}

function b64urlToBuf(b64url) {
  var s = String(b64url || "").replace(/-/g, "+").replace(/_/g, "/");
  while (s.length % 4 !== 0) s += "=";
  var bin = atob(s);
  var arr = new Uint8Array(bin.length);
  for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return arr.buffer;
}

function bufToB64url(buf) {
  var bytes = new Uint8Array(buf);
  var bin = "";
  for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function syncAndroidPasskeyLoginButton(mode) {
  var btn = document.getElementById("authPasskeyLoginBtn");
  if (!btn) return;
  var show = isAndroidPasskeySupported() && mode === "login";
  btn.style.display = show ? "inline-flex" : "none";
}

async function renderAndroidPasskeySettingsUI() {
  var card = document.getElementById("androidPasskeyCard");
  var listEl = document.getElementById("androidPasskeyList");
  if (!card || !listEl) return;
  if (!isAndroidPasskeySupported() || !state.serverStatus.dbConfigured || !state.authUser) {
    card.style.display = "none";
    return;
  }
  card.style.display = "flex";
  try {
    var r = await fetch("/api/auth/passkey/list", { headers: apiHeaders() });
    if (!r.ok) return;
    var d = await r.json();
    var pks = Array.isArray(d.passkeys) ? d.passkeys : [];
    window._androidPasskeysCache = pks;
    if (pks.length === 0) {
      listEl.innerHTML = '<div class="card-sub">' + escapeHtml(t("passkeyEmpty")) + '</div>';
      return;
    }
    var html = "";
    for (var i = 0; i < pks.length; i++) {
      var pk = pks[i];
      var sub = "Terdaftar " + new Date(pk.createdAt || Date.now()).toLocaleDateString()
        + (pk.lastUsedAt ? (" • Terakhir dipakai " + new Date(pk.lastUsedAt).toLocaleDateString()) : "");
      html += '<div class="passkey-row">'
        + '<div class="passkey-row-info"><strong>' + escapeHtml(pk.deviceName || "Android Passkey") + '</strong><span>' + escapeHtml(sub) + '</span></div>'
        + '<button type="button" class="btn btn-danger" style="min-height:30px;padding:0 10px;font-size:11.5px" onclick="deleteAndroidPasskeyByIdx(' + i + ')">' + escapeHtml(t("ttsPackDeleteBtn")) + '</button>'
        + '</div>';
    }
    listEl.innerHTML = html;
  } catch (_) {}
}

async function registerAndroidPasskey() {
  if (!isAndroidPasskeySupported()) return;
  setButtonLoading("registerPasskeyBtn", true);
  try {
    var optResp = await fetch("/api/auth/passkey/register-options", {
      method: "POST",
      headers: apiHeaders()
    });
    var optData = await optResp.json();
    if (!optResp.ok || !optData.options) {
      showToast(optData.message || "Gagal memulai pendaftaran Passkey.");
      setButtonLoading("registerPasskeyBtn", false);
      return;
    }

    var pubOpts = Object.assign({}, optData.options);
    pubOpts.challenge = b64urlToBuf(optData.options.challenge);
    pubOpts.user = Object.assign({}, optData.options.user, { id: b64urlToBuf(optData.options.user.id) });
    pubOpts.excludeCredentials = (optData.options.excludeCredentials || []).map(function(c) {
      return { id: b64urlToBuf(c.id), type: c.type || "public-key" };
    });

    var cred = await navigator.credentials.create({ publicKey: pubOpts });
    if (!cred || !cred.response) throw new Error("Pendaftaran Passkey dibatalkan.");
    if (typeof cred.response.getPublicKey !== "function") {
      throw new Error("Browser Android ini belum mendukung WebAuthn Level 2 getPublicKey(). Gunakan Chrome terbaru.");
    }
    var spkiBuf = cred.response.getPublicKey();
    if (!spkiBuf) throw new Error("Gagal membaca kunci publik Passkey.");
    var alg = typeof cred.response.getPublicKeyAlgorithm === "function" ? cred.response.getPublicKeyAlgorithm() : -7;

    var uaM = (navigator.userAgent || "").match(/Android\s[\d.]+;\s([^;)]+)/i);
    var devName = uaM && uaM[1] ? ("Android — " + uaM[1].trim().slice(0, 36)) : "Android Biometric Passkey";

    var verResp = await fetch("/api/auth/passkey/register-verify", {
      method: "POST",
      headers: apiHeaders(),
      body: JSON.stringify({
        challengeId: optData.challengeId,
        credentialId: cred.id,
        clientDataJSON: bufToB64url(cred.response.clientDataJSON),
        publicKeySpki: bufToB64url(spkiBuf),
        alg: alg,
        deviceName: devName
      })
    });
    var verData = await verResp.json();
    if (!verResp.ok) {
      showToast(verData.message || "Gagal menyimpan Passkey.");
    } else {
      showToast(t("passkeyRegOk"));
      await renderAndroidPasskeySettingsUI();
    }
  } catch (err) {
    if (err && err.name !== "NotAllowedError") {
      showToast(err.message || "Pendaftaran Passkey gagal.");
    }
  }
  setButtonLoading("registerPasskeyBtn", false);
}

function deleteAndroidPasskeyByIdx(idx) {
  var pk = (window._androidPasskeysCache || [])[idx];
  if (!pk || !pk.id) return;
  deleteAndroidPasskey(pk.id, pk.deviceName || "Android Passkey");
}

function deleteAndroidPasskey(pkId, deviceName) {
  openConfirmModal(
    t("confirmDelPasskeyTitle"),
    t("confirmDelPasskeyMsg"),
    t("ttsPackDeleteBtn"),
    async function() {
      try {
        var r = await fetch("/api/auth/passkey/" + encodeURIComponent(pkId), {
          method: "DELETE",
          headers: apiHeaders()
        });
        if (r.ok) {
          showToast(t("passkeyDelOk"));
          renderAndroidPasskeySettingsUI();
        }
      } catch (_) {}
    },
    { tone: "danger", detail: deviceName || "Android Passkey" }
  );
}

async function loginWithAndroidPasskey() {
  if (!isAndroidPasskeySupported()) return;
  var errEl = document.getElementById("authErr");
  if (errEl) errEl.style.display = "none";
  setButtonLoading("authPasskeyLoginBtn", true);
  try {
    var email = (document.getElementById("authEmailInput") && document.getElementById("authEmailInput").value || "").trim();
    var optResp = await fetch("/api/auth/passkey/login-options", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify({ email: email })
    });
    var optData = await optResp.json();
    if (!optResp.ok || !optData.options) throw new Error(optData.message || "Gagal memulai login Passkey.");

    var getOpts = {
      challenge: b64urlToBuf(optData.options.challenge),
      rpId: optData.options.rpId,
      timeout: optData.options.timeout || 60000,
      userVerification: "required"
    };
    if (Array.isArray(optData.options.allowCredentials) && optData.options.allowCredentials.length > 0) {
      getOpts.allowCredentials = optData.options.allowCredentials.map(function(c) {
        return { id: b64urlToBuf(c.id), type: c.type || "public-key" };
      });
    }

    var assertion = await navigator.credentials.get({ publicKey: getOpts });
    if (!assertion || !assertion.response) throw new Error("Verifikasi Passkey dibatalkan.");

    var verResp = await fetch("/api/auth/passkey/login-verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify({
        challengeId: optData.challengeId,
        credentialId: assertion.id,
        clientDataJSON: bufToB64url(assertion.response.clientDataJSON),
        authenticatorData: bufToB64url(assertion.response.authenticatorData),
        signature: bufToB64url(assertion.response.signature)
      })
    });
    var verData = await verResp.json();
    if (!verResp.ok) throw new Error(verData.message || "Login Passkey gagal.");

    if (verData.token) {
      state.authToken = verData.token;
      localStorage.setItem("sm7_auth_token", verData.token);
    }
    state.authUser = verData.user || null;
    setButtonLoading("authPasskeyLoginBtn", false);
    await finishAuthAfterRecovery();
    return;
  } catch (err) {
    if (err && err.name !== "NotAllowedError" && errEl) {
      errEl.textContent = err.message || "Login Passkey gagal.";
      errEl.style.display = "block";
    }
  }
  setButtonLoading("authPasskeyLoginBtn", false);
}

async function unlockApiKeysWithAndroidPasskey() {
  if (!isAndroidPasskeySupported()) return;
  var errEl = document.getElementById("apiUnlockErr");
  if (errEl) errEl.style.display = "none";
  setButtonLoading("apiUnlockPasskeyBtn", true);
  try {
    var optResp = await fetch("/api/auth/passkey/unlock-options", {
      method: "POST",
      headers: apiHeaders()
    });
    var optData = await optResp.json();
    if (!optResp.ok || !optData.options) throw new Error(optData.message || "Belum ada Passkey Android terdaftar.");

    var getOpts = {
      challenge: b64urlToBuf(optData.options.challenge),
      rpId: optData.options.rpId,
      timeout: optData.options.timeout || 60000,
      userVerification: "required",
      allowCredentials: (optData.options.allowCredentials || []).map(function(c) {
        return { id: b64urlToBuf(c.id), type: c.type || "public-key" };
      })
    };

    var assertion = await navigator.credentials.get({ publicKey: getOpts });
    if (!assertion || !assertion.response) throw new Error("Verifikasi Passkey dibatalkan.");

    var verResp = await fetch("/api/auth/passkey/unlock-verify", {
      method: "POST",
      headers: apiHeaders(),
      body: JSON.stringify({
        challengeId: optData.challengeId,
        credentialId: assertion.id,
        clientDataJSON: bufToB64url(assertion.response.clientDataJSON),
        authenticatorData: bufToB64url(assertion.response.authenticatorData),
        signature: bufToB64url(assertion.response.signature)
      })
    });
    var verData = await verResp.json();
    if (!verResp.ok) throw new Error(verData.message || "Verifikasi Passkey gagal.");

    state.apiKeysUnlocked = true;
    closeApiKeyUnlockModal();
    renderApiKeysManager();
    showToast(t("apiKeyUnlockedToast"));
  } catch (err) {
    if (err && err.name !== "NotAllowedError" && errEl) {
      errEl.textContent = err.message || "Verifikasi Passkey gagal.";
      errEl.style.display = "block";
    }
  }
  setButtonLoading("apiUnlockPasskeyBtn", false);
}
