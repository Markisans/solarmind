/**
 * ============================================================================
 * SolarMind Council v7.7 — Desktop UI Controllers (public/js/ui-desktop.js)
 * Handles Desktop-only (>= 821px) layout interactions:
 *   - Sidebar Collapse & Drag-to-Resize
 *   - Split-Screen Live Preview Resizer
 *   - Sidebar Full-Title Hover Tooltip
 *   - Desktop Context Popover Positioning
 * Safe to edit Desktop UI logic here without touching Mobile UI.
 * ============================================================================
 */

var _hoverTooltipEl = null;

function applySidebarState() {
  var shell = document.getElementById("appShell");
  if (shell) shell.classList.toggle("sidebar-collapsed", state.sidebarCollapsed);
}

function clampSidebarWidth(w) {
  var maxW = Math.max(280, Math.min(480, Math.floor(window.innerWidth * (2 / 6))));
  return Math.max(220, Math.min(maxW, Math.round(Number(w) || 280)));
}

function applySidebarWidth(w) {
  if (window.innerWidth <= 820) return;
  var clamped = clampSidebarWidth(w);
  state.sidebarWidth = clamped;
  document.documentElement.style.setProperty("--sidebar-w", clamped + "px");
}

function setupSidebarResizer() {
  var handle = document.getElementById("sidebarResizer");
  var shell = document.getElementById("appShell");
  if (!handle || !shell) return;
  applySidebarWidth(state.sidebarWidth);

  var dragging = false;
  handle.addEventListener("mousedown", function(e) {
    if (window.innerWidth <= 820) return;
    dragging = true;
    handle.classList.add("dragging");
    shell.classList.add("sidebar-resizing");
    e.preventDefault();
  });
  document.addEventListener("mousemove", function(e) {
    if (!dragging) return;
    var isRtl = document.documentElement.dir === "rtl";
    var targetW = isRtl ? (window.innerWidth - e.clientX) : e.clientX;
    applySidebarWidth(targetW);
  });
  document.addEventListener("mouseup", function() {
    if (!dragging) return;
    dragging = false;
    handle.classList.remove("dragging");
    shell.classList.remove("sidebar-resizing");
    localStorage.setItem("sm7_sb_w", String(state.sidebarWidth));
  });
  window.addEventListener("resize", function() {
    if (window.innerWidth > 820) applySidebarWidth(state.sidebarWidth);
  });
}

function setupSplitResizer() {
  var resizer = document.getElementById("splitResizer");
  var shell = document.getElementById("chatSplitShell");
  var pane = document.getElementById("previewPane");
  if (!resizer || !shell || !pane) return;

  var dragging = false;
  resizer.addEventListener("mousedown", function(e) {
    dragging = true;
    resizer.classList.add("dragging");
    document.getElementById("previewFrame").style.pointerEvents = "none";
    e.preventDefault();
  });
  document.addEventListener("mousemove", function(e) {
    if (!dragging) return;
    var rect = shell.getBoundingClientRect();
    var rightW = rect.right - e.clientX;
    var pct = Math.max(28, Math.min(72, (rightW / rect.width) * 100));
    pane.style.width = pct.toFixed(1) + "%";
  });
  document.addEventListener("mouseup", function() {
    if (!dragging) return;
    dragging = false;
    resizer.classList.remove("dragging");
    document.getElementById("previewFrame").style.pointerEvents = "";
  });
}

/* Hover Tooltip below cursor for Sidebar Chat Rooms (Item 23) */
function ensureChatHoverTooltip() {
  if (_hoverTooltipEl) return _hoverTooltipEl;
  var el = document.createElement("div");
  el.className = "chat-hover-tooltip";
  el.setAttribute("role", "tooltip");
  document.body.appendChild(el);
  _hoverTooltipEl = el;
  return el;
}

function showChatHoverTooltip(e, idx) {
  if (window.innerWidth <= 820) return;
  var chat = state.chats[idx];
  if (!chat || _inlineRenameChatId === chat.id) return;
  var tip = ensureChatHoverTooltip();
  tip.textContent = chat.title + (chat.folder ? (" [" + chat.folder + "]") : "");
  var x = Math.min(window.innerWidth - 360, Math.max(12, (e.clientX || 40) + 12));
  var y = Math.min(window.innerHeight - 54, (e.clientY || 40) + 18);
  tip.style.left = x + "px";
  tip.style.top = y + "px";
  tip.classList.add("show");
}

function moveChatHoverTooltip(e) {
  if (!_hoverTooltipEl || !_hoverTooltipEl.classList.contains("show")) return;
  var x = Math.min(window.innerWidth - 360, Math.max(12, (e.clientX || 40) + 12));
  var y = Math.min(window.innerHeight - 54, (e.clientY || 40) + 18);
  _hoverTooltipEl.style.left = x + "px";
  _hoverTooltipEl.style.top = y + "px";
}

function hideChatHoverTooltip() {
  if (_hoverTooltipEl) _hoverTooltipEl.classList.remove("show");
}

/* Desktop Context Popover Positioning for Sidebar Chat Room Menu */
function positionDesktopHistoryMenu(menu, anchor) {
  if (!menu || !anchor) return;
  var rect = anchor.getBoundingClientRect();
  var menuW = Math.min(menu.offsetWidth || 236, window.innerWidth - 20);
  var menuH = menu.offsetHeight || 225;
  var left = rect.right + 8;
  if (left + menuW > window.innerWidth - 12) {
    left = Math.max(12, rect.left - menuW - 8);
  }
  var top = rect.top - 4;
  if (top + menuH > window.innerHeight - 12) {
    top = Math.max(12, window.innerHeight - menuH - 12);
  }
  menu.style.left = Math.round(left) + "px";
  menu.style.top = Math.round(top) + "px";
}
