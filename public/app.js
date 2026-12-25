/**
 * ============================================================================
 * SolarMind Council v5.0 — Frontend Application Logic
 * ============================================================================
 * New in v5.0:
 * - Split-Screen Live Web Preview (Desktop resizable pane + Mobile full sheet)
 * - Zero-Dependency Syntax Highlighting + KaTeX Math + Mermaid Diagrams
 * - 4-Tab Settings Page (Tampilan, Otak & Preset AI, Koneksi, Data)
 * - Date-Grouped Sidebar History (Disematkan, Hari Ini, 7 Hari, Lebih Lama)
 * - Command Palette (Ctrl+K) + Full-Text Search in Cloudflare D1
 * - Drag & Drop File Upload + Auto-Chip for Long Pastes (>60 lines / 2500 chars)
 * - Tabbed Model Contribution Viewer + "Jadikan Jawaban Utama" button
 * - 5-Second Undo Toast on Chat Deletion (Soft-Delete -> D1)
 * - Voice-to-Text Input (Web Speech API, ID/EN)
 * - Mobile Bottom-Sheet Menus & Small-Screen Ergonomics
 */

/* ============================================================================
   1. MODERN SVG ICON LIBRARY
   ============================================================================ */
var ICONS = {
  panelLeft: '<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><line x1="9" y1="3" x2="9" y2="21"/></svg>',
  plus: '<svg class="ico ico-sm ico-plus" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  plusMd: '<svg class="ico ico-plus" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  search: '<svg class="ico ico-sm" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.65" y2="16.65"/></svg>',
  settings: '<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  book: '<svg class="ico" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  sun: '<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
  moon: '<svg class="ico" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  cpu: '<svg class="ico" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>',
  db: '<svg class="ico" viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
  send: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>',
  stop: '<svg class="ico ico-sm" viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/></svg>',
  copy: '<svg class="ico ico-sm" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  check: '<svg class="ico ico-sm" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>',
  refresh: '<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>',
  more: '<svg class="ico ico-sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="19" cy="12" r="1.4" fill="currentColor"/><circle cx="5" cy="12" r="1.4" fill="currentColor"/></svg>',
  moreVert: '<svg class="ico ico-sm" viewBox="0 0 24 24"><circle cx="12" cy="5" r="1.55" fill="currentColor"/><circle cx="12" cy="12" r="1.55" fill="currentColor"/><circle cx="12" cy="19" r="1.55" fill="currentColor"/></svg>',
  edit: '<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>',
  trash: '<svg class="ico ico-sm" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>',
  star: '<svg class="ico ico-sm" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  starFill: '<svg class="ico ico-sm" viewBox="0 0 24 24"><polygon fill="currentColor" points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  chevDown: '<svg class="ico ico-sm" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>',
  chevUp: '<svg class="ico ico-sm" viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"/></svg>',
  arrowDown: '<svg class="ico" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>',
  back: '<svg class="ico ico-sm" viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
  spark: '<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M12 3l1.9 5.7L19.5 10.5l-5.6 1.8L12 18l-1.9-5.7-5.6-1.8 5.6-1.8L12 3z"/></svg>',
  layers: '<svg class="ico ico-sm" viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
  zap: '<svg class="ico ico-sm" viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  download: '<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  eye: '<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
  eyeOff: '<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>',
  palette: '<svg class="ico" viewBox="0 0 24 24"><circle cx="13.5" cy="6.5" r=".8" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".8" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".8" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".8" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.5-.75 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c3.31 0 6-2.69 6-6 0-4.96-4.49-9-10-9z"/></svg>',
  key: '<svg class="ico" viewBox="0 0 24 24"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.78 7.78 5.5 5.5 0 0 1 7.78-7.78zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>',
  lock: '<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  user: '<svg class="ico" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  paperclip: '<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>',
  slash: '<svg class="ico ico-sm" viewBox="0 0 24 24"><line x1="16" y1="4" x2="8" y2="20"/></svg>',
  mic: '<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',
  play: '<svg class="ico ico-sm" viewBox="0 0 24 24"><polygon points="6 4 20 12 6 20 6 4" fill="currentColor"/></svg>',
  expand: '<svg class="ico ico-sm" viewBox="0 0 24 24"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
  barChart: '<svg class="ico ico-sm" viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
  fileText: '<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
  code: '<svg class="ico ico-sm" viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  upload: '<svg class="ico" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
  chat: '<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  folder: '<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
  branch: '<svg class="ico ico-sm" viewBox="0 0 24 24"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>',
  volume: '<svg class="ico ico-sm" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
  pause: '<svg class="ico ico-sm" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
  terminal: '<svg class="ico ico-sm" viewBox="0 0 24 24"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
  columns: '<svg class="ico ico-sm" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="12" y1="3" x2="12" y2="21"/></svg>',
  scale: '<svg class="ico" viewBox="0 0 24 24"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>',
  brain: '<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/></svg>',
  brainSpark: '<svg class="ico" viewBox="0 0 24 24"><path d="M8.5 5.5A2 2 0 0 1 10.5 7.5v11a2 2 0 0 1-3.9.35 2 2 0 0 1-2.3-2.4 2.4 2.4 0 0 1-.25-4.4 2 2 0 0 1 1.05-3.35 2 2 0 0 1 1.55-2.35A2 2 0 0 1 8.5 5.5Z"/><path d="M12.5 5.5a2 2 0 0 0-2 2v11a2 2 0 0 0 3.9.35 2 2 0 0 0 2.3-2.4 2.4 2.4 0 0 0 .25-4.4"/><path d="M18.5 2.2l1 2.8 2.8 1-2.8 1-1 2.8-1-2.8-2.8-1 2.8-1 1-2.8z"/></svg>',
  usageLimit: '<svg class="ico" viewBox="0 0 24 24"><path d="M4.8 18.73A8.5 8.5 0 1 1 19.81 11.73"/><path d="M19.78 15.41A8.5 8.5 0 0 1 18.2 18.73"/><circle cx="11.5" cy="13.5" r="2.2"/><path d="M13.6 12.5L22.4 13.5L13.6 14.5Z" fill="currentColor" stroke="currentColor" stroke-width="0.9"/></svg>',
  swords: '<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/><path d="M9.5 17.5L21 6V3h-3L6.5 14.5"/><path d="M11 19l-6-6"/></svg>',
  autoRoute: '<svg class="ico ico-sm" viewBox="0 0 24 24"><circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/></svg>',
  globe: '<svg class="ico ico-sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  activity: '<svg class="ico" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
  activitySm: '<svg class="ico ico-sm" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
  diff: '<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M12 3v14"/><path d="M5 10h14"/><path d="M5 21h14"/></svg>',
  image: '<svg class="ico ico-sm" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
  archive: '<svg class="ico ico-sm" viewBox="0 0 24 24"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>',
  clock: '<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  smartphone: '<svg class="ico ico-sm" viewBox="0 0 24 24"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
  externalLink: '<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
  close: '<svg class="ico ico-sm" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  minimize: '<svg class="ico ico-sm" viewBox="0 0 24 24"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
  shield: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  logOut: '<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
  wand: '<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M15 4V2M15 16v-2M8 9h2M20 9h2M17.8 11.8L19 13M17.8 6.2L19 5M3 21l9-9M12.2 6.2L11 5"/></svg>'
};

var BRAND_LOGO_PRIMARY = "#10b981";
var BRAND_LOGO_SECONDARY = "#3b82f6";

/* Platform logos provided by v71-modules.js */

function buildLogoSvg(_primary, _secondary, uid) {
  var p = BRAND_LOGO_PRIMARY;
  var s = BRAND_LOGO_SECONDARY;
  var id = "smGrad_" + uid;
  return '<svg viewBox="0 0 64 64" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">'
    + '<defs><linearGradient id="' + id + '" x1="0%" y1="0%" x2="100%" y2="100%">'
    + '<stop offset="0%" stop-color="' + p + '"/>'
    + '<stop offset="100%" stop-color="' + s + '"/>'
    + '</linearGradient></defs>'
    + '<rect x="2" y="2" width="60" height="60" rx="18" fill="url(#' + id + ')"/>'
    + '<circle cx="32" cy="32" r="20" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>'
    + '<path d="M32 13 L36.2 26.8 L50 32 L36.2 37.2 L32 51 L27.8 37.2 L14 32 L27.8 26.8 Z" fill="#ffffff"/>'
    + '<circle cx="19" cy="19" r="3.2" fill="rgba(255,255,255,0.88)"/>'
    + '<circle cx="45" cy="19" r="3.2" fill="rgba(255,255,255,0.88)"/>'
    + '<circle cx="32" cy="32" r="3.6" fill="' + p + '"/>'
    + '</svg>';
}

/* ============================================================================
   2. PRESETS, SMART WORKER POOL, TEMPLATES, I18N & API GUIDES
   ============================================================================ */
var COLOR_PRESETS = [
  { id: "solar", name: "Solar Amber", primary: "#f59e0b", secondary: "#0d9488" },
  { id: "ocean", name: "Ocean Indigo", primary: "#6366f1", secondary: "#06b6d4" },
  { id: "emerald", name: "Emerald Pulse", primary: "#10b981", secondary: "#3b82f6" },
  { id: "crimson", name: "Rose Ember", primary: "#e11d48", secondary: "#f97316" },
  { id: "violet", name: "Cyber Violet", primary: "#8b5cf6", secondary: "#ec4899" },
  { id: "slate", name: "Graphite Sky", primary: "#0ea5e9", secondary: "#64748b" }
];

var ROLE_PRESETS = [
  { key: "reasoning", label: "Penalaran & Fakta", text: "Penalaran logis, akurasi fakta & verifikasi" },
  { key: "coding", label: "Kode & Arsitektur", text: "Solusi teknis mendalam, arsitektur & kode" },
  { key: "analysis", label: "Konteks & Analisis", text: "Analisis komprehensif, konteks panjang & sintesis" },
  { key: "critic", label: "Kritik & Edge-Case", text: "Kritik objektif, deteksi celah & alternatif" },
  { key: "security", label: "Audit & Performa", text: "Audit keamanan, optimasi performa & efisiensi" },
  { key: "creative", label: "Kreatif & UX", text: "Kreativitas, kejelasan bahasa & validasi UX" }
];

var DEFAULT_WORKERS = [
  { provider: "auto", id: "auto", role: ROLE_PRESETS[0].text },
  { provider: "auto", id: "auto", role: ROLE_PRESETS[1].text },
  { provider: "auto", id: "auto", role: ROLE_PRESETS[2].text },
  { provider: "auto", id: "auto", role: ROLE_PRESETS[3].text }
];
var DEFAULT_SYNTH_PROV = "auto";
var DEFAULT_SYNTH_MODEL = "auto";

var BUILTIN_PRESETS = [
  {
    id: "builtin_default",
    name: "Default Seimbang (Komprehensif)",
    prompt: "Berperanlah sebagai asisten ahli serba bisa yang menggabungkan ketepatan faktual, penalaran terstruktur, dan kejelasan praktis.\n- Mulai langsung dari jawaban inti tanpa pengantar klise.\n- Verifikasi logika sebelum menyimpulkan; jika ada ketidakpastian, nyatakan secara jujur beserta alternatif terbaiknya.\n- Gunakan daftar bernomor untuk langkah prosedural, poin untuk rincian fitur, dan tabel untuk perbandingan multi-variabel."
  },
  {
    id: "builtin_coding",
    name: "Senior Full-Stack Engineer",
    prompt: "Berperanlah sebagai Principal Software Engineer dengan standar kode produksi.\n1. Arsitektur & Keamanan: Prioritaskan clean code, separation of concerns, validasi input ketat, bebas XSS/SQLi, dan penanganan error eksplisit.\n2. Kode Lengkap & Siap Jalan: Jangan memotong fungsi penting dengan komentar placeholder seperti '// tulis sendiri'. Sertakan contoh pemakaian.\n3. Performa & Edge-Case: Sebutkan kompleksitas atau potensi bottleneck, serta tangani kasus kosong, null, timeout, atau kegagalan jaringan.\n4. Penjelasan Tajam: Jelaskan alasan keputusan teknis secara ringkas setelah blok kode."
  },
  {
    id: "builtin_web_ui",
    name: "Arsitek UI/UX & Web Modern",
    prompt: "Berperanlah sebagai Lead Frontend Engineer & Product Designer (WCAG 2.2 AA/AAA).\n- Saat membuat antarmuka HTML/CSS/JS, hasilkan kode 100% responsif (mobile & desktop), mendukung mode gelap/terang, tipografi rapi, kontras tinggi, dan interaksi halus.\n- Jika menghasilkan prototipe web, usahakan menyusunnya dalam satu blok HTML utuh (termasuk <style> dan <script>) agar bisa langsung dijalankan di fitur Split-Screen Live Preview.\n- Hindari desain generik; perhatikan hierarki visual, spasi konsisten, dan state hover/focus/disabled."
  },
  {
    id: "builtin_academic",
    name: "Peneliti & Penulis Akademik",
    prompt: "Berperanlah sebagai peneliti senior dan editor jurnal ilmiah.\n- Gunakan bahasa baku, objektif, bebas opini emosional, dan sistematis (definisi -> mekanisme/teori -> analisis komparatif -> implikasi).\n- Gunakan format LaTeX ($...$ atau $$...$$) untuk rumus matematika/statistik dan diagram ```mermaid untuk alur sistem.\n- Jangan mengarang sitasi, angka statistik, atau nama jurnal yang tidak pasti."
  },
  {
    id: "builtin_concise",
    name: "Eksekutif Ringkas & Taktis",
    prompt: "Berperanlah sebagai penasihat teknis tingkat eksekutif.\n- Jawab maksimal 3 bagian padat: (1) Keputusan/Inti langsung di kalimat pertama, (2) Poin aksi konkret maksimal 5 butir, (3) Risiko utama & mitigasi singkat.\n- Hilangkan seluruh basa-basi, pengulangan, dan teori panjang yang tidak langsung dapat dieksekusi."
  }
];

var DEFAULT_PROMPT_TEMPLATES = [
  { cmd: "review", title: "Audit & Cari Bug Kode", body: "Audit kode berikut secara menyeluruh: temukan bug, celah keamanan, masalah performa, dan berikan versi refactor yang bersih serta siap produksi:\n\n" },
  { cmd: "web", title: "Buat Halaman Web (Live Preview)", body: "Buatkan halaman web lengkap dalam satu file HTML (dengan CSS modern responsif dan JavaScript interaktif) agar bisa langsung dilihat di Split-Screen Live Preview untuk: " },
  { cmd: "diagram", title: "Buat Diagram Alur (Mermaid)", body: "Gambarkan diagram alur sistem secara jelas menggunakan blok kode ```mermaid (flowchart atau sequenceDiagram) beserta penjelasan ringkas untuk: " },
  { cmd: "ringkas", title: "Ringkas Materi & Rumus", body: "Ringkas materi berikut menjadi poin-poin inti yang mudah dipelajari, sertakan rumus matematika dalam format LaTeX ($...$) bila relevan, dan 3 soal latihan:\n\n" },
  { cmd: "bandingkan", title: "Tabel Perbandingan & Rekomendasi", body: "Bandingkan secara objektif dalam tabel (kelebihan, kekurangan, biaya, kasus ideal) lalu berikan 1 rekomendasi tegas untuk: " }
];

var I18N = {
  id: {
    newChat: "Percakapan Baru",
    searchPlaceholder: "Cari percakapan...",
    grpPinned: "Disematkan",
    grpToday: "Hari Ini",
    grp7Days: "7 Hari Terakhir",
    grpOlder: "Lebih Lama",
    emptyHistory: "Belum ada percakapan.",
    loadingChat: "Memuat percakapan dari database...",
    settingsNav: "Pengaturan",
    guideNav: "Panduan Setup API Key",
    backToChat: "Kembali",
    settingsTitle: "Pengaturan Workspace",
    settingsSub: "Tersinkron otomatis lintas perangkat via Cloudflare D1.",
    tabAppearance: "Tampilan",
    tabAi: "Gaya AI",
    tabModels: "Model AI",
    tabWorkspace: "Workspace",
    tabSecurity: "API Key",
    tabData: "Data",
    tabUsage: "Kuota",
    usageTabSub: "Pantau sisa kuota permintaan, token harian, status limit, dan jadwal reset per platform & API key.",
    refreshUsageBtn: "Perbarui",
    themeSectionTitle: "Tema & Warna",
    themeSectionSub: "Pilih mode gelap/terang, gaya permukaan, dan warna aksen sesuai seleramu.",
    lightMode: "Terang",
    darkMode: "Gelap",
    presetColorsLabel: "Template Warna",
    primaryColor: "Warna Primary",
    secondaryColor: "Warna Secondary",
    personTitle: "Gaya Jawaban AI",
    personSub: "Sesuaikan gaya komunikasi, panjang jawaban, kedalaman materi, dan konteks dirimu.",
    personTone: "Gaya Bahasa",
    personLength: "Panjang Jawaban",
    personDepth: "Tingkat Kedalaman",
    personFormat: "Format Output Utama",
    personNickname: "Panggilan untuk Kamu (Opsional)",
    personAbout: "Konteks / Minat Kamu (Opsional)",
    sysSectionTitle: "Instruksi Khusus & Preset",
    sysSectionSub: "Gunakan preset profesional bawaan, buat manual, atau kembangkan otomatis dengan AI dari keyword singkat.",
    choosePresetLabel: "Terapkan Preset",
    aiPresetLabel: "Buat Preset Otomatis dengan AI",
    genAiBtn: "Generate",
    sysPromptLabel: "Isi Instruksi Sistem Aktif",
    saveAsPreset: "Simpan Preset",
    tplSectionTitle: "Template Perintah Cepat (\"/\")",
    tplSectionSub: "Ketik / di kolom chat untuk memanggil template cepat.",
    tplCmdLabel: "Perintah Singkat (tanpa spasi)",
    tplTitleLabel: "Judul Template",
    addTemplate: "Tambah",
    apiSectionTitle: "Kunci API Platform AI",
    openGuideShort: "Lihat Panduan Setup",
    apiKeyHint: "Tambahkan hingga 10 API key berbeda akun per platform untuk memperbesar kuota harian & rotasi otomatis saat limit 429.",
    workersLabel: "Pilihan Model AI & Penggabung",
    workersHint: "Hanya menampilkan model live dari API key aktif. Model otomatis cocok peran & pindah otomatis jika kena limit.",
    addModel: "Tambah",
    autoSelectBtn: "Auto-Pilih Model Aktif",
    autoHealBtn: "Ganti Otomatis Model Merah",
    synthProvLabel: "Platform Penggabung",
    synthLabel: "Model Penggabung Utama",
    pinSectionTitle: "Keamanan PIN Akses (Khusus Angka)",
    pinCurLabel: "PIN Saat Ini",
    pinNewLabel: "PIN Baru (4–8 digit angka)",
    pinConfLabel: "Ulangi PIN Baru",
    pinSaveBtn: "Simpan / Ubah PIN",
    pinRemoveBtn: "Nonaktifkan PIN",
    dataSectionTitle: "Database & Portabilitas Data",
    backupJson: "Backup Riwayat (.json)",
    restoreJson: "Restore Riwayat",
    migrateBtn: "Migrasi Chat Lokal ke D1",
    resetDefaults: "Reset Default",
    cancel: "Batal",
    save: "Simpan",
    saveChanges: "Simpan Perubahan",
    savedToast: "Pengaturan berhasil disimpan & disinkronkan!",
    modeSmartName: "Auto-Router",
    modeSmartDesc: "Hemat kuota: ringan ke 1 AI, rumit otomatis 3+ AI",
    modeCouncilName: "Council",
    modeCouncilDesc: "3 model AI paralel + 1 synthesizer final",
    modeDebateName: "Debat / Peer Review",
    modeDebateDesc: "3+ AI saling mengkritik draf sebelum sintesis final",
    modeDeepName: "Deep Council",
    modeDeepDesc: "4–6 model AI mendalam + verifikasi silang",
    modeFastName: "Cepat",
    modeFastDesc: "1 model instan untuk pertanyaan ringan",
    stageDebate1: "Tahap 1/3: {n} model AI menyusun draf awal...",
    stageDebate2: "Tahap 2/3: Sesi Debat / Peer Review saling mengkritik...",
    stageDebate3: "Tahap 3/3: Menyintesis jawaban final dari hasil debat...",
    doneDebate: "Debat {n} AI + {c} Peer Review • {s}d",
    compareBtn: "Bandingkan 2 Draf",
    singleViewBtn: "Tampilan Tab",
    critiqueTab: "Hasil Debat",
    branchChat: "Cabangkan chat dari sini",
    branchedToast: "Chat berhasil dicabangkan ke ruang baru!",
    assignFolderTitle: "Pilih Folder / Tag Proyek",
    folderSectionTitle: "Folder / Tag Proyek Sidebar",
    folderSectionSub: "Kelompokkan chat berdasarkan proyek atau mata kuliah. Tersinkron di semua perangkat.",
    addFolder: "Tambah Folder",
    scaleSectionTitle: "Ukuran Font & Kerapatan UI",
    scaleSectionSub: "Atur skala teks (90%–120%) dan kerapatan ruang baca, tersinkron ke Cloudflare D1.",
    fontScaleLabel: "Skala Ukuran Huruf",
    densityLabel: "Kerapatan Antarmuka",
    densityCompact: "Compact",
    densityComfy: "Nyaman",
    densityHint: "Compact menampilkan lebih banyak baris di layar; Nyaman memberi ruang lega.",
    fixWithAi: "Fix with AI",
    speakAnswer: "Bacakan jawaban",
    pauseSpeech: "Jeda suara",
    stopSpeech: "Hentikan suara",
    memoryModalTitle: "Memori Konteks Jangka Panjang",
    memoryModalDesc: "Ringkasan otomatis ini dikirim bersama pesan terbaru agar AI tetap mengingat konteks dari awal percakapan.",
    memoryRefreshBtn: "Ringkas Ulang dengan AI",
    memorySaved: "Ringkasan memori diperbarui!",
    tempLabel: "Temperature AI (Presisi vs Kreativitas)",
    healthTitle: "Cek Kesehatan & Latensi Model",
    healthSub: "Uji cepat seluruh model pekerja & synthesizer untuk mendeteksi model gratis yang sedang down atau kena limit.",
    runHealthBtn: "Tes Semua Model",
    healthIdleHint: "Klik \"Tes Semua Model\" untuk memeriksa status aktif & kecepatan respon.",
    urlReaderOn: "Baca Link Web otomatis: AKTIF",
    urlReaderOff: "Baca Link Web otomatis: NONAKTIF (tetap bisa pakai @https://...)",
    webSearchOn: "Web Search Otomatis: AKTIF (Google Grounding / DDG)",
    webSearchOff: "Web Search Otomatis: NONAKTIF",
    webSourcesLabel: "Sumber Web:",
    installPwa: "Pasang Aplikasi (PWA)",
    cooldownTitle: "Status Cooldown & Pemulihan Model (D1)",
    cooldownSub: "Model yang terkena limit 429 atau error otomatis diistirahatkan sementara. Reset jika kuota sudah pulih.",
    resetAllCooldown: "Reset Semua Cooldown",
    cooldownEmpty: "Belum ada catatan cooldown model di database.",
    unsavedChanges: "Ada perubahan belum disimpan",
    userMemTitle: "Memori Tentang Saya (Lintas Semua Model AI)",
    userMemSub: "Fakta dirimu disimpan di D1 dan otomatis dipahami oleh semua model & API key mana pun yang kamu pakai.",
    autoRememberLabel: "Ingat Otomatis",
    addMemoryBtn: "Simpan Fakta",
    clearAllMemBtn: "Hapus Semua Memori",
    diffBtn: "Diff",
    diffModalTitle: "Perbandingan Revisi Kode (Diff)",
    dropSub: "Mendukung gambar (PNG/JPG/WebP), PDF, DOCX, serta file teks & kode",
    promptPlaceholder: "Tulis prompt atau ketik / untuk template...",
    shortcutHint: "Enter kirim • Shift+Enter baris baru",
    dropTitle: "Lepaskan file di sini",
    cmdFullTextHint: "Pencarian menyeluruh ke Cloudflare D1",
    setupWarn: "Belum ada API key aktif. Pasang di Cloudflare Secrets atau lihat Panduan Setup API Key.",
    setupBtn: "Panduan Setup",
    welcomeTitle: "Satu Prompt, Diolah Bersama 3+ AI",
    welcomeDesc: "Pertanyaanmu dianalisis paralel oleh beberapa model AI, diverifikasi silang, lalu disatukan menjadi satu jawaban utuh yang tersimpan di cloud.",
    usageGlobalTitle: "Kuota Penggunaan Harian (Global)",
    usageResetIn: "Reset dalam {t}",
    usageLeft: "Sisa estimasi {r} dari {m} req",
    copy: "Salin",
    copied: "Tersalin!",
    edit: "Edit",
    regenerate: "Ulangi",
    saveResend: "Simpan & Kirim",
    renameChatTitle: "Ubah Nama Percakapan",
    renamedToast: "Nama percakapan diperbarui!",
    chatDeleted: "Percakapan dihapus",
    undo: "Urungkan",
    restoredChat: "Penghapusan dibatalkan",
    useThisDraft: "Jadikan jawaban utama",
    draftApplied: "Draf model dijadikan jawaban utama!",
    exportSection: "Ekspor Jawaban",
    exportPdf: "Ekspor PDF (Cetak / Simpan PDF)",
    exportHtml: "Ekspor HTML (.html)",
    exportJson: "Ekspor JSON (.json)",
    exportMd: "Ekspor Markdown (.md)",
    exportTxt: "Ekspor Teks (.txt)",
    exportChatMd: "Ekspor Seluruh Chat (.md)",
    exportChatPdf: "Ekspor Seluruh Chat (PDF)",
    copyPrompt: "Salin prompt saya",
    viewTrace: "Lihat kontribusi model",
    hideTrace: "Tutup kontribusi model",
    stage1: "Tahap 1/2: {n} model AI menganalisis paralel...",
    stage2: "Tahap 2/2: Mengalirkan jawaban final ({n} AI)...",
    stageFast: "Mode Cepat: Mengalirkan jawaban...",
    doneCouncil: "Diolah {n} model AI • {s}d",
    doneFast: "Mode Cepat ({m}) • {s}d",
    stoppedNote: "[Dihentikan oleh pengguna]",
    errAllFailed: "Semua model gagal merespons. Periksa API key atau batas limit harian.",
    migratedOk: "Berhasil memindahkan {n} percakapan ke D1!",
    importedOk: "Berhasil merestore {n} percakapan!",
    pinTitle: "Masukkan PIN Akses",
    pinDesc: "Masukkan PIN angka untuk membuka workspace dan sinkronisasi database.",
    pinUnlock: "Buka Akses",
    pinWrong: "PIN salah. Coba lagi.",
    guidePageTitle: "Panduan Setup API Key",
    guidePageSub: "Langkah praktis mendapatkan API key 100% gratis dan memasangnya dengan aman sesuai platform pilihanmu.",
    goToSettings: "Buka Pengaturan API",
    starters: [
      { t: "Buat Web (Split Live Preview)", d: "Coba panel split-screen langsung dari kode HTML/CSS/JS buatan 3+ AI.", p: "Buatkan aplikasi web kalkulator target tabungan modern dalam satu file HTML lengkap (CSS + JS) dengan mode gelap yang responsif." },
      { t: "Diagram Alur (Mermaid) & Rumus", d: "Uji render diagram Mermaid visual serta rumus matematika LaTeX otomatis.", p: "Jelaskan arsitektur autentikasi JWT dengan diagram flowchart ```mermaid dan sertakan contoh perhitungan kompleksitas waktu $O(n \\log n)$ dalam LaTeX." },
      { t: "Audit & Optimasi Kode", d: "Gabungkan analisis multi-AI untuk mencari bug dan pola performa terbaik.", p: "Berikan 5 kesalahan performa paling umum pada React JS beserta contoh kode perbaikan dan tabel perbandingan." },
      { t: "Rancang Arsitektur Gratis", d: "Minta 3+ AI menyusun arsitektur aplikasi web gratis yang cepat dan aman.", p: "Rancang arsitektur web aplikasi manajemen pesanan UMKM menggunakan stack 100% gratis, lengkap dengan skema database dan autentikasinya." }
    ]
  },
  en: {
    newChat: "New Chat",
    searchPlaceholder: "Search chats...",
    grpPinned: "Pinned",
    grpToday: "Today",
    grp7Days: "Previous 7 Days",
    grpOlder: "Older",
    emptyHistory: "No conversations yet.",
    loadingChat: "Loading conversation from database...",
    settingsNav: "Settings",
    guideNav: "API Key Setup Guide",
    backToChat: "Back",
    settingsTitle: "Workspace Settings",
    settingsSub: "Synced automatically across devices via Cloudflare D1.",
    tabAppearance: "Appearance",
    tabAi: "AI Style",
    tabModels: "AI Models",
    tabWorkspace: "Workspace",
    tabSecurity: "API Keys",
    tabData: "Data",
    tabUsage: "Usage",
    usageTabSub: "Monitor remaining request quotas, daily tokens, cooldown status, and reset schedules per platform & API key.",
    refreshUsageBtn: "Refresh",
    themeSectionTitle: "Theme Colors & Appearance",
    themeSectionSub: "Pick a color template or fine-tune Primary & Secondary colors with the RGB selector.",
    lightMode: "Light",
    darkMode: "Dark",
    presetColorsLabel: "Color Templates",
    primaryColor: "Primary Color",
    secondaryColor: "Secondary Color",
    personTitle: "AI Personalization",
    personSub: "Customize communication style, response length, technical depth, and your personal context.",
    personTone: "Communication Style",
    personLength: "Response Length",
    personDepth: "Depth / Expertise Level",
    personFormat: "Preferred Format",
    personNickname: "What should AI call you? (Optional)",
    personAbout: "About you / Context (Optional)",
    sysSectionTitle: "System Prompt & Smart Presets",
    sysSectionSub: "Use rich built-in presets, save manual presets, or auto-generate complex presets with AI from a keyword.",
    choosePresetLabel: "Apply Preset",
    aiPresetLabel: "Auto-Generate Preset with AI",
    genAiBtn: "Generate",
    sysPromptLabel: "Active Global System Prompt",
    saveAsPreset: "Save Preset",
    tplSectionTitle: "Saved Prompt Templates (\"/\" Commands)",
    tplSectionSub: "Type / in the chat composer to insert saved prompts instantly.",
    tplCmdLabel: "Short Command (no spaces)",
    tplTitleLabel: "Template Title",
    addTemplate: "Add",
    apiSectionTitle: "Provider API Keys",
    openGuideShort: "View Setup Guide",
    apiKeyHint: "Add up to 10 API keys from different accounts per platform to multiply daily quota with automatic 429 failover.",
    workersLabel: "AI Council Models & Synthesizer",
    workersHint: "Lists live models from your active API keys only. Auto-matches roles & rotates automatically on rate limits.",
    addModel: "Add",
    autoSelectBtn: "Auto-Pick Active Models",
    autoHealBtn: "Auto-Replace Failing Models",
    synthProvLabel: "Synthesizer Provider",
    synthLabel: "Final Synthesizer Model",
    pinSectionTitle: "Numeric Access PIN Security",
    pinCurLabel: "Current PIN",
    pinNewLabel: "New PIN (4–8 digits)",
    pinConfLabel: "Confirm New PIN",
    pinSaveBtn: "Save / Change PIN",
    pinRemoveBtn: "Disable PIN",
    dataSectionTitle: "Database & Data Portability",
    backupJson: "Backup History (.json)",
    restoreJson: "Restore History",
    migrateBtn: "Migrate Local Chats to D1",
    resetDefaults: "Reset Defaults",
    cancel: "Cancel",
    save: "Save",
    saveChanges: "Save Changes",
    savedToast: "Settings saved & synced!",
    modeSmartName: "Auto-Router",
    modeSmartDesc: "Quota saver: simple -> 1 AI, complex -> 3+ AI Council",
    modeCouncilName: "Council",
    modeCouncilDesc: "3 parallel AI models + 1 final synthesizer",
    modeDebateName: "Debate / Peer Review",
    modeDebateDesc: "3+ AIs cross-critique each other's drafts before synthesis",
    modeDeepName: "Deep Council",
    modeDeepDesc: "4–6 deep AI models + cross-verification",
    modeFastName: "Fast",
    modeFastDesc: "1 instant model for quick questions",
    stageDebate1: "Step 1/3: {n} AI models drafting in parallel...",
    stageDebate2: "Step 2/3: Peer Review Debate cross-critiquing drafts...",
    stageDebate3: "Step 3/3: Synthesizing final answer from debate...",
    doneDebate: "Debated by {n} AIs + {c} Reviews • {s}s",
    compareBtn: "Compare 2 Drafts",
    singleViewBtn: "Tab View",
    critiqueTab: "Debate Critiques",
    branchChat: "Branch / Fork chat from here",
    branchedToast: "Conversation branched into a new room!",
    assignFolderTitle: "Select Project Folder / Tag",
    folderSectionTitle: "Sidebar Project Folders / Tags",
    folderSectionSub: "Organize chats by project or course. Synced across devices.",
    addFolder: "Add Folder",
    scaleSectionTitle: "Font Scale & UI Density",
    scaleSectionSub: "Adjust text scale (90%–120%) and reading density, synced to Cloudflare D1.",
    fontScaleLabel: "Font Size Scale",
    densityLabel: "Interface Density",
    densityCompact: "Compact",
    densityComfy: "Comfortable",
    densityHint: "Compact fits more content on screen; Comfortable adds breathing room.",
    fixWithAi: "Fix with AI",
    speakAnswer: "Read aloud",
    pauseSpeech: "Pause speech",
    stopSpeech: "Stop speech",
    memoryModalTitle: "Long-Term Context Memory",
    memoryModalDesc: "This automatic summary is sent with recent turns so AI remembers early context.",
    memoryRefreshBtn: "Re-Summarize with AI",
    memorySaved: "Memory summary updated!",
    tempLabel: "AI Temperature (Precision vs Creativity)",
    healthTitle: "Model Health & Latency Check",
    healthSub: "Quickly probe all worker & synthesizer models to spot down or rate-limited free endpoints.",
    runHealthBtn: "Test All Models",
    healthIdleHint: "Click \"Test All Models\" to check live availability and response latency.",
    urlReaderOn: "Auto Webpage Reader: ON",
    urlReaderOff: "Auto Webpage Reader: OFF (you can still use @https://...)",
    webSearchOn: "Auto Web Search: ON (Google Grounding / DDG)",
    webSearchOff: "Auto Web Search: OFF",
    webSourcesLabel: "Web Sources:",
    installPwa: "Install App (PWA)",
    cooldownTitle: "Model Cooldown & Health State (D1)",
    cooldownSub: "Models hitting 429 limits or errors rest automatically. Reset anytime once quota recovers.",
    resetAllCooldown: "Reset All Cooldowns",
    cooldownEmpty: "No model cooldown records in database yet.",
    unsavedChanges: "Unsaved changes",
    userMemTitle: "About Me Memory (Cross-Model)",
    userMemSub: "Personal facts saved in D1 and understood automatically across every AI model & API key you use.",
    autoRememberLabel: "Auto-Remember",
    addMemoryBtn: "Save Fact",
    clearAllMemBtn: "Clear All Memory",
    diffBtn: "Diff",
    diffModalTitle: "Code Revision Diff Viewer",
    dropSub: "Supports images (PNG/JPG/WebP), PDF, DOCX, plus text & code files",
    promptPlaceholder: "Ask anything or type / for templates...",
    shortcutHint: "Enter send • Shift+Enter newline",
    dropTitle: "Drop files here",
    cmdFullTextHint: "Full-text search powered by Cloudflare D1",
    setupWarn: "No active API key detected. Add keys in Cloudflare Secrets or open the API Setup Guide.",
    setupBtn: "Setup Guide",
    welcomeTitle: "One Prompt, Powered by 3+ AIs",
    welcomeDesc: "Every prompt is analyzed in parallel by multiple AI models, cross-verified, and unified into one cloud-synced answer.",
    usageGlobalTitle: "Daily Usage Quota (Global)",
    usageResetIn: "Resets in {t}",
    usageLeft: "Est. {r} of {m} reqs left",
    copy: "Copy",
    copied: "Copied!",
    edit: "Edit",
    regenerate: "Regenerate",
    saveResend: "Save & Resend",
    renameChatTitle: "Rename Conversation",
    renamedToast: "Conversation renamed!",
    chatDeleted: "Conversation deleted",
    undo: "Undo",
    restoredChat: "Deletion undone",
    useThisDraft: "Use as main answer",
    draftApplied: "Model draft promoted to main answer!",
    exportSection: "Export Output",
    exportPdf: "Export PDF (Print / Save PDF)",
    exportHtml: "Export HTML (.html)",
    exportJson: "Export JSON (.json)",
    exportMd: "Export Markdown (.md)",
    exportTxt: "Export Plain Text (.txt)",
    exportChatMd: "Export Entire Chat (.md)",
    exportChatPdf: "Export Entire Chat (PDF)",
    copyPrompt: "Copy my prompt",
    viewTrace: "View model contributions",
    hideTrace: "Hide model contributions",
    stage1: "Step 1/2: {n} AI models analyzing in parallel...",
    stage2: "Step 2/2: Streaming unified answer ({n} AIs)...",
    stageFast: "Fast Mode: Streaming response...",
    doneCouncil: "Co-authored by {n} AIs • {s}s",
    doneFast: "Fast Mode ({m}) • {s}s",
    stoppedNote: "[Stopped by user]",
    errAllFailed: "All models failed to respond. Check your API keys or daily limits.",
    migratedOk: "Migrated {n} conversations to D1!",
    importedOk: "Restored {n} conversations!",
    pinTitle: "Enter Access PIN",
    pinDesc: "Enter your numeric PIN to unlock your workspace and synced database.",
    pinUnlock: "Unlock",
    pinWrong: "Incorrect PIN. Please try again.",
    guidePageTitle: "API Key Setup Guide",
    guidePageSub: "Step-by-step instructions to get 100% free API keys and configure them securely per platform.",
    goToSettings: "Open API Settings",
    starters: [
      { t: "Build Web (Split Live Preview)", d: "Test side-by-side live web preview from HTML/CSS/JS co-built by 3+ AIs.", p: "Build a sleek savings goal calculator in a single self-contained HTML file (with dark CSS and interactive JS) ready for Split-Screen Live Preview." },
      { t: "Flowchart (Mermaid) & LaTeX", d: "Test live Mermaid diagrams and LaTeX mathematical formula rendering.", p: "Explain JWT authentication architecture with a ```mermaid flowchart diagram and show a LaTeX math example for $O(n \\log n)$ complexity." },
      { t: "Code Audit & Refactor", d: "Combine multi-AI review to spot hidden bugs and performance fixes.", p: "List the 5 most common React JS performance traps with refactored code examples and a comparison table." },
      { t: "Design Free-Tier Architecture", d: "Have 3+ AIs co-design a fast, 100% free-tier web stack.", p: "Design a 100% free-tier web architecture for a small-business order platform, including database schema and authentication flow." }
    ]
  }
};

var API_GUIDES = {
  groq: {
    name: "Groq",
    url: "https://console.groq.com/keys",
    secretName: "GROQ_API_KEY",
    prefix: "gsk_...",
    tierId: "100% Gratis (tanpa kartu kredit), sangat cepat (~1.000 req/hari per model)",
    tierEn: "100% Free (no credit card), ultra-fast (~1,000 req/day per model)",
    models: "openai/gpt-oss-120b, qwen/qwen3.8-27b, openai/gpt-oss-20b",
    stepsId: [
      "Buka <strong>console.groq.com/keys</strong> lalu login menggunakan akun Google atau GitHub.",
      "Klik tombol <strong>Create API Key</strong>, beri nama bebas (misalnya <code>solarmind</code>), lalu klik <strong>Submit</strong>.",
      "Segera <strong>salin kunci</strong> berawalan <code>gsk_...</code> karena hanya ditampilkan sekali.",
      "<strong>Cara Aman:</strong> Pasang di Cloudflare Workers &rarr; <strong>Settings</strong> &rarr; <strong>Variables and Secrets</strong> sebagai Secret bernama <code>GROQ_API_KEY</code> lalu klik <strong>Deploy</strong>.",
      "<strong>Cara Lokal:</strong> Atau tempel sementara di menu <strong>Pengaturan &rarr; Koneksi &rarr; Groq API Key</strong>."
    ],
    stepsEn: [
      "Open <strong>console.groq.com/keys</strong> and sign in with Google or GitHub.",
      "Click <strong>Create API Key</strong>, enter a name (e.g., <code>solarmind</code>), and click <strong>Submit</strong>.",
      "Copy the <code>gsk_...</code> key immediately.",
      "<strong>Secure Setup:</strong> Add it as a Secret named <code>GROQ_API_KEY</code> in Cloudflare Workers Settings and deploy.",
      "<strong>Local Override:</strong> Or paste it under <strong>Settings &rarr; Connections</strong>."
    ]
  },
  openrouter: {
    name: "OpenRouter",
    url: "https://openrouter.ai/settings/keys",
    secretName: "OPENROUTER_API_KEY",
    prefix: "sk-or-v1-...",
    tierId: "Gratis tanpa kartu kredit (~50 req/hari untuk model :free, 20 req/menit)",
    tierEn: "Free without credit card (~50 req/day for :free models, 20 req/min)",
    models: "z-ai/glm-5.3:free, nvidia/nemotron-3.5-super-vl:free, openrouter/free",
    stepsId: [
      "Buka <strong>openrouter.ai/settings/keys</strong> dan login.",
      "Klik <strong>Create Key</strong>, isi nama kunci, dan <strong>biarkan Credit Limit kosong</strong>.",
      "Salin API key berawalan <code>sk-or-v1-...</code>.",
      "Pasang di Cloudflare Workers sebagai Secret bernama <code>OPENROUTER_API_KEY</code> (centang <strong>Secret</strong>) lalu klik <strong>Deploy</strong>.",
      "Pastikan model yang dipilih berakhiran <code>:free</code> agar tetap 100% gratis."
    ],
    stepsEn: [
      "Go to <strong>openrouter.ai/settings/keys</strong> and sign in.",
      "Click <strong>Create Key</strong> and leave <strong>Credit Limit empty</strong>.",
      "Copy the generated <code>sk-or-v1-...</code> key.",
      "Add it as a Secret named <code>OPENROUTER_API_KEY</code> in Cloudflare Workers.",
      "Keep model IDs ending in <code>:free</code> to stay 100% free."
    ]
  },
  gemini: {
    name: "Google AI Studio",
    url: "https://aistudio.google.com/apikey",
    secretName: "GEMINI_API_KEY",
    prefix: "AIza...",
    tierId: "100% Gratis tanpa kartu kredit, konteks hingga 1M token & dukung gambar (Vision)",
    tierEn: "100% Free without credit card, up to 1M context window & native Vision support",
    models: "gemini-3.8-flash, gemini-4-hydrogen, gemini-helium, gemini-3.5-flash-lite",
    stepsId: [
      "Buka <strong>aistudio.google.com/apikey</strong> lalu login dengan akun Google kamu.",
      "Klik tombol <strong>Create API key</strong>, pilih proyek default (atau buat proyek baru), lalu salin kunci berawalan <code>AIza...</code>.",
      "<strong>Cara Aman:</strong> Pasang di Cloudflare Workers &rarr; <strong>Settings</strong> &rarr; <strong>Variables and Secrets</strong> sebagai Secret bernama <code>GEMINI_API_KEY</code> lalu klik <strong>Deploy</strong>.",
      "<strong>Cara Cepat (Lokal):</strong> Atau tempel di menu <strong>Pengaturan &rarr; Koneksi &rarr; Google AI Studio Key</strong> (bisa beberapa key dipisah koma).",
      "Model gratis terbaik: <code>gemini-3.8-flash</code> (cepat & serba bisa), <code>gemini-4-hydrogen</code> / <code>gemini-helium</code> (penalaran tinggi), dan <code>gemini-3.5-flash-lite</code>."
    ],
    stepsEn: [
      "Open <strong>aistudio.google.com/apikey</strong> and sign in with your Google account.",
      "Click <strong>Create API key</strong>, choose a project, and copy your <code>AIza...</code> key.",
      "<strong>Secure Setup:</strong> Add it in Cloudflare Workers Settings as a Secret named <code>GEMINI_API_KEY</code> and deploy.",
      "<strong>Local Setup:</strong> Or paste it under <strong>Settings &rarr; Connections &rarr; Google AI Studio Key</strong> (comma-separated keys supported).",
      "Recommended free models: <code>gemini-3.8-flash</code>, <code>gemini-4-hydrogen</code>, <code>gemini-helium</code>, and <code>gemini-3.5-flash-lite</code>."
    ]
  },
  nvidia: {
    name: "NVIDIA NIM",
    url: "https://build.nvidia.com/",
    secretName: "NVIDIA_API_KEY",
    prefix: "nvapi-...",
    tierId: "Gratis permanen tanpa kartu kredit (~40 RPM, tanpa batas token harian) — GPT-OSS, Llama & Qwen",
    tierEn: "Permanent free developer tier without credit card (~40 RPM, no daily token cap) — GPT-OSS, Llama & Qwen",
    models: "meta/llama-3.3-70b-instruct, openai/gpt-oss-120b, qwen/qwen3-235b-a22b",
    stepsId: [
      "Buka <strong>build.nvidia.com</strong> lalu daftar / login akun NVIDIA Developer (gratis, tanpa kartu kredit).",
      "Pilih salah satu model (misalnya <strong>Llama 3.3 70B</strong> atau <strong>GPT-OSS 120B</strong>), lalu klik tombol <strong>Get API Key</strong> di panel kanan.",
      "Klik <strong>Generate Key</strong> lalu segera salin kunci berawalan <code>nvapi-...</code>.",
      "Pasang di Cloudflare Secrets sebagai <code>NVIDIA_API_KEY</code> (atau masukkan di <strong>Pengaturan &rarr; Koneksi &rarr; NVIDIA NIM Key</strong>).",
      "Satu kunci <code>nvapi-...</code> bisa mengakses ratusan model open-weight termasuk <strong>GPT-OSS</strong> (<code>openai/gpt-oss-120b</code>), <strong>Meta Llama</strong> (<code>meta/llama-3.3-70b-instruct</code>), dan <strong>Qwen</strong> (<code>qwen/qwen3-235b-a22b</code>)."
    ],
    stepsEn: [
      "Go to <strong>build.nvidia.com</strong> and sign in with a free NVIDIA Developer account (no credit card required).",
      "Open any model card (e.g., <strong>Llama 3.3 70B</strong> or <strong>GPT-OSS 120B</strong>) and click <strong>Get API Key</strong>.",
      "Click <strong>Generate Key</strong> and copy the <code>nvapi-...</code> key.",
      "Add it to Cloudflare Secrets as <code>NVIDIA_API_KEY</code> or paste it in <strong>Settings &rarr; Connections</strong>.",
      "One <code>nvapi-...</code> key unlocks GPT-OSS (<code>openai/gpt-oss-120b</code>), Meta Llama (<code>meta/llama-3.3-70b-instruct</code>), and Qwen (<code>qwen/qwen3-235b-a22b</code>)."
    ]
  },
  cloudflare: {
    name: "Cloudflare Secrets",
    url: "https://dash.cloudflare.com/",
    secretName: "GROQ_API_KEY / OPENROUTER_API_KEY / GEMINI_API_KEY / NVIDIA_API_KEY",
    prefix: "Server-side Encrypted",
    tierId: "Gratis 100.000 req/hari + D1 Database 5 GB",
    tierEn: "Free 100,000 req/day + 5 GB D1 Database",
    models: "Berlaku untuk seluruh provider & kunci PIN keamanan",
    stepsId: [
      "Buka <strong>dash.cloudflare.com</strong> &rarr; <strong>Compute</strong> &rarr; <strong>Workers &amp; Pages</strong> &rarr; pilih <code>solarmind-council</code>.",
      "Masuk ke tab <strong>Settings</strong> &rarr; <strong>Variables and Secrets</strong> &rarr; klik <strong>+ Add variable</strong>.",
      "Centang <strong>Production</strong>, isi Key persis (contoh <code>GROQ_API_KEY</code> atau tambah <code>GROQ_API_KEY_2</code> s/d <code>_10</code>, atau pisah koma untuk banyak akun), tempel Value, dan <strong>centang kotak Secret</strong>.",
      "Setiap slot Secret Cloudflare (<code>GROQ_API_KEY</code>, <code>GROQ_API_KEY_2</code>, dst.) otomatis terkunci di menu <strong>Pengaturan &rarr; Koneksi</strong> agar tidak tertimpa oleh input dari web."
    ],
    stepsEn: [
      "Open <strong>dash.cloudflare.com</strong> &rarr; <strong>Compute</strong> &rarr; <strong>Workers &amp; Pages</strong> &rarr; select <code>solarmind-council</code>.",
      "Go to <strong>Settings</strong> &rarr; <strong>Variables and Secrets</strong> &rarr; <strong>+ Add variable</strong>.",
      "Check <strong>Production</strong>, enter exact Key name, paste Value, and check <strong>Secret</strong>.",
      "Cloudflare Secret slots (<code>GROQ_API_KEY</code>, <code>GROQ_API_KEY_2</code>, etc.) automatically lock in <strong>Settings &rarr; Connections</strong> so web entries never overwrite server secrets."
    ]
  }
};

/* ============================================================================
   3. GLOBAL STATE
   ============================================================================ */
var BT = String.fromCharCode(96);
var FENCE = BT + BT + BT;
var VALID_PROVIDERS = ["auto", "groq", "openrouter", "gemini", "nvidia"];

var state = {
  view: "chat",
  settingsTab: "appearance",
  activeGuide: "groq",
  sidebarCollapsed: localStorage.getItem("sm4_sb_col") === "1",
  sidebarWidth: Number(localStorage.getItem("sm7_sb_w")) || 280,
  lang: localStorage.getItem("sm2_lang") || "id",
  themeExplicit: localStorage.getItem("sm2_theme") === "dark" || localStorage.getItem("sm2_theme") === "light",
  theme: localStorage.getItem("sm2_theme") || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
  surfaceStyle: (["solid", "glass", "oled", "nordic", "aurora", "studio"].indexOf(localStorage.getItem("sm75_surface")) !== -1 ? localStorage.getItem("sm75_surface") : "solid"),
  glassBlur: (function() { var b = Number(localStorage.getItem("sm75_glass_blur")); return (Number.isFinite(b) && b >= 6 && b <= 24) ? b : 16; })(),
  glassMesh: localStorage.getItem("sm75_glass_mesh") !== "0",
  reduceTransparency: localStorage.getItem("sm75_reduce_trans") === "1",
  reasoningEffort: localStorage.getItem("sm7_reasoning") || "medium",
  composerExpanded: false,
  authToken: localStorage.getItem("sm7_auth_token") || "",
  authUser: null,
  authMode: "login",
  setupWizardStep: 0,
  confirmCallback: null,
  themeColors: loadJson("sm3_colors", { primary: "#f59e0b", secondary: "#0d9488" }),
  uiScale: Number(localStorage.getItem("sm51_scale")) || 100,
  uiDensity: localStorage.getItem("sm51_density") || "comfortable",
  folders: loadJson("sm51_folders", ["Coding", "Kuliah", "Riset"]),
  activeFolderFilter: "",
  folderTargetChatId: null,
  mode: localStorage.getItem("sm2_mode") || "smart",
  fastProv: localStorage.getItem("sm64_fast_prov") || "auto",
  fastModel: localStorage.getItem("sm64_fast_model") || "auto",
  fastLimitState: null,
  limitSelectedProv: "auto",
  limitSelectedModel: "auto",
  openHistoryMenuChatId: null,
  activeTurnIdx: 0,
  apiKeyAccounts: null,
  draftKeyAccounts: null,
  apiKeysUnlocked: false,
  autoRemember: localStorage.getItem("sm64_auto_mem") !== "0",
  userMemories: loadJson("sm64_user_mem", []),
  userMemCat: "profil",
  hdImageCache: {},
  lightboxCurrentSrc: "",
  lightboxCurrentName: "",
  chatLoadSeq: 0,
  lastCloudSyncAt: 0,
  syncInFlight: false,
  temperature: loadTemperature(),
  urlReaderEnabled: localStorage.getItem("sm52_url_read") !== "0",
  webSearchEnabled: localStorage.getItem("sm60_web_search") === "1",
  autoUpdatePreview: localStorage.getItem("sm62_auto_prev") !== "0",
  previewTab: "preview",
  previewFiles: { html: "", css: "", js: "" },
  previewHandshakeOk: false,
  previewNavGuardTimer: null,
  previewActiveFile: "html",
  settingsDirty: false,
  deferredInstallPrompt: null,
  cooldownItems: [],
  cooldownGroupOpen: { cd: false, ok: false, ready: false },
  previewLogs: [],
  previewConsoleOpen: false,
  healthBusy: false,
  liveCatalog: {},
  catalogActiveProviders: [],
  catalogFetchedAt: 0,
  catalogBusy: false,
  autoSelectBusy: false,
  synthCustomMode: false,
  lastCodeByLang: {},
  ttsState: { turnIdx: -1, status: "idle" },
  serverStatus: { openrouterConfigured: false, groqConfigured: false, geminiConfigured: false, nvidiaConfigured: false, dbConfigured: false, authRequired: false, authenticated: true, hasAnyUser: false, hasLegacyData: false, user: null, serverKeySlots: {} },
  usageData: { dateUtc: "", resetAt: Date.now() + 3600000, usage: { groq: 0, openrouter: 0, gemini: 0, nvidia: 0 }, limits: { groq: 0, openrouter: 0, gemini: 0, nvidia: 0 }, tokenUsage: { groq: 0, openrouter: 0, gemini: 0, nvidia: 0 }, tokenLimits: { groq: 0, openrouter: 0, gemini: 0, nvidia: 0 } },
  customOrKey: localStorage.getItem("sm2_or_key") || "",
  customGroqKey: localStorage.getItem("sm2_groq_key") || "",
  customGeminiKey: localStorage.getItem("sm53_gemini_key") || "",
  customNvidiaKey: localStorage.getItem("sm53_nvidia_key") || "",
  systemPrompt: localStorage.getItem("sm2_sys") || "",
  personalization: loadJson("sm4_person", { tone: "balanced", length: "balanced", depth: "intermediate", format: "auto", nickname: "", aboutMe: "" }),
  customPresets: loadJson("sm4_presets", []),
  promptTemplates: loadJson("sm4_templates", DEFAULT_PROMPT_TEMPLATES),
  workers: loadLocalWorkers(),
  synthProv: loadSynthProv(),
  synthModel: localStorage.getItem("sm2_synth_model") || DEFAULT_SYNTH_MODEL,
  chats: [],
  activeChatId: null,
  renameTargetId: null,
  pendingDelete: null,
  loadingChat: false,
  editingTurnIdx: -1,
  openTurnMenuIdx: -1,
  attachedFiles: [],
  pasteCounter: 0,
  codeBlockRegistry: [],
  mermaidRegistry: [],
  previewHtmlContent: "",
  previewOpen: false,
  previewFullscreen: false,
  cmdOpen: false,
  cmdItems: [],
  cmdActiveIdx: 0,
  cmdSearchTimer: null,
  cmdRemoteChats: [],
  voiceRec: null,
  voiceListening: false,
  isBusy: false,
  abortCtrl: null,
  draftWorkersEditor: [],
  selectedPresetId: ""
};

function loadTemperature() {
  var raw = Number(localStorage.getItem("sm52_temp"));
  if (!Number.isFinite(raw) || localStorage.getItem("sm52_temp") === null) return 0.5;
  return Math.max(0, Math.min(1, Math.round(raw * 10) / 10));
}

function loadJson(key, fallback) {
  try {
    var v = JSON.parse(localStorage.getItem(key) || "null");
    if (v !== null && typeof v === "object") return v;
  } catch (_) {}
  return JSON.parse(JSON.stringify(fallback));
}

function loadSynthProv() {
  var saved = localStorage.getItem("sm2_synth_prov") || DEFAULT_SYNTH_PROV;
  return VALID_PROVIDERS.indexOf(saved) !== -1 ? saved : DEFAULT_SYNTH_PROV;
}

function sanitizeWorkerList(list) {
  if (!Array.isArray(list) || list.length < 3) return JSON.parse(JSON.stringify(DEFAULT_WORKERS));
  return list.map(function(w) {
    var prov = (w && VALID_PROVIDERS.indexOf(w.provider) !== -1) ? w.provider : "auto";
    return { provider: prov, id: String((w && w.id) || "").trim(), role: String((w && w.role) || "").trim() };
  });
}

function loadLocalWorkers() {
  var saved = loadJson("sm2_workers", null);
  if (Array.isArray(saved) && saved.length >= 3) return sanitizeWorkerList(saved);
  return JSON.parse(JSON.stringify(DEFAULT_WORKERS));
}

function loadLocalChats() {
  var saved = loadJson("sm2_chats", []);
  return Array.isArray(saved) ? saved.map(function(c) { c.loaded = true; return c; }) : [];
}

function saveLocalChatsFallback() {
  if (state.serverStatus.dbConfigured) return;
  localStorage.setItem("sm2_chats", JSON.stringify(state.chats.slice(0, 60)));
}

/* ============================================================================
   4. CUSTOM STYLED DROPDOWN ENGINE
   ============================================================================ */
var customSelectRegistry = {};

function renderCustomSelect(containerId, options, selectedValue, onChangeCb) {
  var el = document.getElementById(containerId);
  if (!el) return;
  customSelectRegistry[containerId] = { options: options, value: selectedValue, onChange: onChangeCb };

  var activeOpt = options[0] || { value: "", label: "--" };
  for (var i = 0; i < options.length; i++) {
    if (options[i].value === selectedValue) { activeOpt = options[i]; break; }
  }

  var optsHtml = "";
  for (var j = 0; j < options.length; j++) {
    var o = options[j];
    var sel = o.value === selectedValue;
    optsHtml += '<button type="button" class="cselect-opt' + (sel ? " selected" : "") + '" onclick="pickCustomSelect(event,\'' + containerId + '\',' + j + ')">'
      + '<span>' + escapeHtml(o.label) + '</span>'
      + (sel ? ICONS.check : '')
      + '</button>';
  }

  el.innerHTML =
    '<div class="cselect" id="cs-wrap-' + containerId + '">'
    + '<button type="button" class="cselect-btn" onclick="toggleCustomSelect(event,\'' + containerId + '\')">'
    +   '<span class="cselect-val">' + escapeHtml(activeOpt.label) + '</span>'
    +   '<span class="cselect-chev">' + ICONS.chevDown + '</span>'
    + '</button>'
    + '<div class="cselect-menu">' + optsHtml + '</div>'
    + '</div>';
}

function toggleCustomSelect(e, containerId) {
  e.stopPropagation();
  var wrap = document.getElementById("cs-wrap-" + containerId);
  if (!wrap) return;
  var wasOpen = wrap.classList.contains("open");
  closeAllMenus();
  if (!wasOpen) {
    wrap.classList.remove("drop-up");
    if (window.innerWidth > 820) {
      var rect = wrap.getBoundingClientRect();
      if ((rect.bottom + 260) > window.innerHeight && rect.top > 240) {
        wrap.classList.add("drop-up");
      }
    }
    wrap.classList.add("open");
    var parentCard = wrap.closest(".settings-card, .worker-card-row, .modal-card");
    if (parentCard) parentCard.classList.add("has-open-menu");
    var parentOuterCard = wrap.closest(".settings-card");
    if (parentOuterCard) parentOuterCard.classList.add("has-open-menu");
    var inModal = Boolean(wrap.closest(".modal-overlay"));
    if (window.innerWidth <= 820) {
      var csMenu = wrap.querySelector(".cselect-menu");
      var csBtn = wrap.querySelector(".cselect-btn") || wrap;
      if (csMenu) {
        portalMobileSheet(csMenu, { anchor: csBtn, matchAnchorWidth: true, minWidth: 196, isCselect: true, isModalSelect: inModal });
        csMenu.classList.add("open");
      }
    }
    showSheetBackdropIfMobile(inModal);
  }
}

function pickCustomSelect(e, containerId, optIdx) {
  e.stopPropagation();
  var reg = customSelectRegistry[containerId];
  if (!reg || !reg.options[optIdx]) return;
  var chosen = reg.options[optIdx];
  reg.value = chosen.value;
  closeAllMenus();
  renderCustomSelect(containerId, reg.options, chosen.value, reg.onChange);
  if (state.view === "settings" && containerId !== "csAuthLang" && containerId !== "csAdminBanDuration") setSettingsDirty(true);
  if (typeof reg.onChange === "function") reg.onChange(chosen.value);
}

/* ============================================================================
   5. THEME COLORS & RGB ENGINE
   ============================================================================ */
function hexToRgb(hex) {
  var clean = String(hex || "#f59e0b").replace("#", "");
  if (clean.length !== 6) clean = "f59e0b";
  return {
    r: parseInt(clean.slice(0, 2), 16) || 0,
    g: parseInt(clean.slice(2, 4), 16) || 0,
    b: parseInt(clean.slice(4, 6), 16) || 0
  };
}

function rgbToHex(r, g, b) {
  var h = function(n) {
    var v = Math.max(0, Math.min(255, Number(n) || 0)).toString(16);
    return v.length === 1 ? "0" + v : v;
  };
  return "#" + h(r) + h(g) + h(b);
}

function computeContrastInk(r, g, b) {
  return ((r * 299 + g * 587 + b * 114) / 1000) >= 150 ? "#090b10" : "#ffffff";
}

function adjustBrightness(r, g, b, delta) {
  return rgbToHex(r + delta, g + delta, b + delta);
}

function applyThemeColors() {
  var p = hexToRgb(state.themeColors.primary);
  var s = hexToRgb(state.themeColors.secondary);
  var root = document.documentElement.style;
  var hoverDelta = state.theme === "dark" ? 18 : -22;

  root.setProperty("--accent", state.themeColors.primary);
  root.setProperty("--accent-hover", adjustBrightness(p.r, p.g, p.b, hoverDelta));
  root.setProperty("--accent-soft", "rgba(" + p.r + "," + p.g + "," + p.b + ",0.14)");
  root.setProperty("--accent-border", "rgba(" + p.r + "," + p.g + "," + p.b + ",0.38)");
  root.setProperty("--accent-ink", computeContrastInk(p.r, p.g, p.b));
  root.setProperty("--secondary", state.themeColors.secondary);
  root.setProperty("--secondary-soft", "rgba(" + s.r + "," + s.g + "," + s.b + ",0.14)");

  var pHex = state.themeColors.primary;
  var sHex = state.themeColors.secondary;
  var sbLogo = document.getElementById("sidebarLogoSlot");
  if (sbLogo) sbLogo.innerHTML = buildLogoSvg(BRAND_LOGO_PRIMARY, BRAND_LOGO_SECONDARY, "sb");
  var authLogo = document.getElementById("authLogoSlot");
  if (authLogo) authLogo.innerHTML = buildLogoSvg(BRAND_LOGO_PRIMARY, BRAND_LOGO_SECONDARY, "auth");
  var wizLogo = document.getElementById("setupWizLogo");
  if (wizLogo) wizLogo.innerHTML = buildLogoSvg(BRAND_LOGO_PRIMARY, BRAND_LOGO_SECONDARY, "wiz");

  var fav = document.getElementById("appFavicon");
  if (fav) fav.href = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(buildLogoSvg(BRAND_LOGO_PRIMARY, BRAND_LOGO_SECONDARY, "fav"));
  localStorage.setItem("sm3_colors", JSON.stringify(state.themeColors));
  localStorage.setItem("sm75_surface", state.surfaceStyle || "solid");
  localStorage.setItem("sm75_glass_blur", String(state.glassBlur || 16));
  localStorage.setItem("sm75_glass_mesh", state.glassMesh ? "1" : "0");
  localStorage.setItem("sm75_reduce_trans", state.reduceTransparency ? "1" : "0");
}

function syncColorControlsUI() {
  var p = hexToRgb(state.themeColors.primary);
  var s = hexToRgb(state.themeColors.secondary);

  document.getElementById("primaryPicker").value = state.themeColors.primary;
  document.getElementById("primaryHex").textContent = state.themeColors.primary.toUpperCase();
  document.getElementById("pR").value = p.r; document.getElementById("pRv").textContent = p.r;
  document.getElementById("pG").value = p.g; document.getElementById("pGv").textContent = p.g;
  document.getElementById("pB").value = p.b; document.getElementById("pBv").textContent = p.b;

  document.getElementById("secondaryPicker").value = state.themeColors.secondary;
  document.getElementById("secondaryHex").textContent = state.themeColors.secondary.toUpperCase();
  document.getElementById("sR").value = s.r; document.getElementById("sRv").textContent = s.r;
  document.getElementById("sG").value = s.g; document.getElementById("sGv").textContent = s.g;
  document.getElementById("sB").value = s.b; document.getElementById("sBv").textContent = s.b;

  renderPaletteGrid();
}

function renderPaletteGrid() {
  var grid = document.getElementById("paletteGrid");
  if (!grid) return;
  var html = "";
  for (var i = 0; i < COLOR_PRESETS.length; i++) {
    var cp = COLOR_PRESETS[i];
    var isAct = cp.primary.toLowerCase() === state.themeColors.primary.toLowerCase()
      && cp.secondary.toLowerCase() === state.themeColors.secondary.toLowerCase();
    html += '<button type="button" class="palette-card' + (isAct ? " active" : "") + '" onclick="selectColorPreset(' + i + ')">'
      + '<span class="swatch-pair"><span style="background:' + cp.primary + '"></span><span style="background:' + cp.secondary + '"></span></span>'
      + '<span>' + escapeHtml(cp.name) + '</span>'
      + '</button>';
  }
  grid.innerHTML = html;
}

function selectColorPreset(idx) {
  var cp = COLOR_PRESETS[idx];
  if (!cp) return;
  state.themeColors = { primary: cp.primary, secondary: cp.secondary };
  applyThemeColors();
  syncColorControlsUI();
  if (state.view === "settings") setSettingsDirty(true);
}

function onColorPicker(which, hex) {
  state.themeColors[which] = hex;
  applyThemeColors();
  syncColorControlsUI();
}

function onRgbSlider(which) {
  var pre = which === "primary" ? "p" : "s";
  state.themeColors[which] = rgbToHex(
    document.getElementById(pre + "R").value,
    document.getElementById(pre + "G").value,
    document.getElementById(pre + "B").value
  );
  applyThemeColors();
  syncColorControlsUI();
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  document.getElementById("themeBtn").innerHTML = state.theme === "dark" ? ICONS.sun : ICONS.moon;
  var lb = document.getElementById("setLightBtn");
  var db = document.getElementById("setDarkBtn");
  if (lb && db) {
    lb.classList.toggle("active", state.theme === "light");
    db.classList.toggle("active", state.theme === "dark");
  }
  if (state.themeExplicit && state.view !== "settings") localStorage.setItem("sm2_theme", state.theme);
  var mtc = document.getElementById("metaThemeColor");
  if (mtc) {
    var sf = state.surfaceStyle || "solid";
    var bgC = state.theme === "dark"
      ? (sf === "oled" ? "#000000" : (sf === "nordic" ? "#181715" : (sf === "aurora" ? "#090b16" : (sf === "studio" ? "#161618" : "#0d1016"))))
      : (sf === "nordic" ? "#f6f4ee" : (sf === "aurora" ? "#f5f4ff" : (sf === "studio" ? "#fafafa" : "#ffffff")));
    mtc.setAttribute("content", bgC);
  }
  applyThemeColors();
  if (state.view === "chat" && state.mermaidRegistry.length > 0) {
    renderPendingMermaid();
  }
}

function toggleTheme() {
  state.themeExplicit = true;
  state.theme = state.theme === "dark" ? "light" : "dark";
  applyTheme();
  syncQuickPreferenceToD1();
}

function setThemeMode(mode) {
  state.themeExplicit = true;
  state.theme = mode === "light" ? "light" : "dark";
  applyTheme();
  if (state.view === "settings") {
    setSettingsDirty(true);
  } else {
    syncQuickPreferenceToD1();
  }
}

/* ============================================================================
   6. DAILY USAGE LOADING BARS
   ============================================================================ */
function getClientTimezoneInfo() {
  var iana = "UTC";
  try {
    iana = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch (_) {}

  var idMap = {
    "Asia/Jakarta": "WIB",
    "Asia/Pontianak": "WIB",
    "Asia/Makassar": "WITA",
    "Asia/Ujung_Pandang": "WITA",
    "Asia/Jayapura": "WIT"
  };
  var shortNameTz = idMap[iana] || "";
  if (!shortNameTz) {
    try {
      var parts = new Intl.DateTimeFormat(state.lang === "en" ? "en-US" : "id-ID", {
        timeZone: iana,
        timeZoneName: "short"
      }).formatToParts(new Date());
      for (var i = 0; i < parts.length; i++) {
        if (parts[i].type === "timeZoneName" && parts[i].value) {
          shortNameTz = parts[i].value;
          break;
        }
      }
    } catch (_) {}
  }
  if (!shortNameTz) {
    var offMin = -new Date().getTimezoneOffset();
    var sign = offMin >= 0 ? "+" : "-";
    var absH = Math.floor(Math.abs(offMin) / 60);
    shortNameTz = "UTC" + sign + absH;
  }
  return { iana: iana, shortLabel: shortNameTz };
}

function formatLocalResetClock(resetAtMs) {
  var ms = Number(resetAtMs) || 0;
  var tz = getClientTimezoneInfo();
  if (!ms) return "--:-- " + tz.shortLabel;
  try {
    var dt = new Date(ms);
    var hhmm = new Intl.DateTimeFormat("en-GB", {
      timeZone: tz.iana,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(dt);
    return hhmm + " " + tz.shortLabel;
  } catch (_) {
    var d = new Date(ms);
    var pad = function(n) { return String(n).padStart(2, "0"); };
    return pad(d.getHours()) + ":" + pad(d.getMinutes()) + " " + tz.shortLabel;
  }
}

function buildClientTimeContext() {
  var tz = getClientTimezoneInfo();
  var now = new Date();
  var locale = state.lang === "en" ? "en-US" : "id-ID";
  var dateStr = "";
  var timeStr = "";
  try {
    dateStr = new Intl.DateTimeFormat(locale, {
      timeZone: tz.iana,
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(now);
    timeStr = new Intl.DateTimeFormat("en-GB", {
      timeZone: tz.iana,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(now);
  } catch (_) {
    dateStr = now.toDateString();
    timeStr = now.toTimeString().slice(0, 5);
  }
  if (state.lang === "en") {
    return "Current Real-Time Local Date & Time: " + dateStr + ", " + timeStr + " " + tz.shortLabel + " (Timezone: " + tz.iana + "). Use this directly whenever the user asks for today's date, day of week, month, year, or current time.";
  }
  return "Waktu & Tanggal Real-Time Pengguna Saat Ini: " + dateStr + ", pukul " + timeStr + " " + tz.shortLabel + " (Zona waktu: " + tz.iana + "). Gunakan informasi waktu lokal ini secara langsung dan akurat bila pengguna menanyakan tanggal, hari, bulan, tahun, atau jam sekarang.";
}

function formatResetCountdown(resetAtMs) {
  var diff = Math.max(0, (Number(resetAtMs) || 0) - Date.now());
  var totalMin = Math.floor(diff / 60000);
  var hrs = Math.floor(totalMin / 60);
  var mins = totalMin % 60;
  return state.lang === "en" ? (hrs + "h " + mins + "m") : (hrs + "j " + mins + "m");
}

function getActiveProvidersList() {
  var list = [];
  if (state.serverStatus.groqConfigured || state.customGroqKey) list.push("groq");
  if (state.serverStatus.openrouterConfigured || state.customOrKey) list.push("openrouter");
  if (state.serverStatus.geminiConfigured || state.customGeminiKey) list.push("gemini");
  if (state.serverStatus.nvidiaConfigured || state.customNvidiaKey) list.push("nvidia");
  return list;
}

function formatCompactTokens(num) {
  var n = Math.max(0, Math.round(Number(num) || 0));
  if (n >= 1000000) {
    var m = (n / 1000000).toFixed(n >= 10000000 ? 1 : 2).replace(/\.?0+$/, "");
    return m + "M";
  }
  if (n >= 1000) {
    var k = (n / 1000).toFixed(n >= 100000 ? 0 : 1).replace(/\.0$/, "");
    return k + "K";
  }
  return String(n);
}

function calcRemainingPct(rem, max) {
  if (!(max > 0)) return 0;
  if (rem <= 0) return 0;
  if (rem >= max) return 100;
  var raw = (rem / max) * 100;
  if (raw > 99) {
    var hi = Math.floor(raw * 10) / 10;
    return hi >= 100 ? 99.9 : hi;
  }
  if (raw < 1) {
    var lo = Math.ceil(raw * 10) / 10;
    return lo <= 0 ? 0.1 : lo;
  }
  return Math.round(raw);
}

function renderUsageWidgetHtml(compactPopover) {
  var active = getActiveProvidersList();
  var tz = getClientTimezoneInfo();

  if (active.length === 0) {
    var tl0 = document.getElementById("topUsageLabel");
    if (tl0) tl0.textContent = "0/0";
    var tp0 = document.getElementById("topUsagePct");
    if (tp0) tp0.textContent = "0%";
    var tr0 = document.getElementById("topUsageRing");
    if (tr0) tr0.innerHTML = buildHoloUsageRingSvg(0);

    return (
      '<div class="usage-card">'
      + '<div class="usage-head">'
      +   '<div class="usage-title-row"><span class="usage-ring-slot">' + buildHoloUsageRingSvg(0) + '</span><span>' + escapeHtml(t("usageGlobalTitle")) + '</span></div>'
      +   '<span class="usage-tz-pill">' + escapeHtml(tz.shortLabel) + '</span>'
      + '</div>'
      + '<div class="usage-empty-state">'
      +   '<p>' + escapeHtml(t("usageNoKeysMsg")) + '</p>'
      +   '<button type="button" class="btn btn-primary" style="min-height:34px;padding:0 12px" onclick="closeAllMenus();navigateTo(\'settings\',\'security\')">' + escapeHtml(t("goToSettings")) + '</button>'
      + '</div>'
      + '</div>'
    );
  }

  var provs = active;
  var usage = state.usageData.usage || {};
  var limits = state.usageData.limits || {};
  var tokenUsage = state.usageData.tokenUsage || {};
  var tokenLimits = state.usageData.tokenLimits || {};
  var defaultPerKeyTok = { groq: 500000, openrouter: 200000, gemini: 1000000, nvidia: 1000000 };
  var provResets = state.usageData.providerResets || {};
  var keyDetailsMap = state.usageData.keyDetails || {};
  var keyTotals = state.usageData.keyTotals || {};

  var globalUsed = 0, globalMax = 0;
  var globalTokUsed = 0, globalTokMax = 0;
  for (var i = 0; i < provs.length; i++) {
    var p = provs[i];
    globalUsed += Number(usage[p]) || 0;
    globalMax += Number(limits[p]) || 100;
    globalTokUsed += Number(tokenUsage[p]) || 0;
    globalTokMax += Number(tokenLimits[p]) || (defaultPerKeyTok[p] || 500000);
  }
  var globalRem = Math.max(0, globalMax - globalUsed);
  var globalPct = globalMax > 0 ? calcRemainingPct(globalRem, globalMax) : 100;
  var globalTokRem = Math.max(0, globalTokMax - globalTokUsed);
  var globalTokPct = globalTokMax > 0 ? calcRemainingPct(globalTokRem, globalTokMax) : 100;

  var names = { groq: "Groq", openrouter: "OpenRouter", gemini: "Google AI Studio", nvidia: "NVIDIA NIM" };
  var tokLbl = t("usageTokenLabel");
  var availLbl = t("usageTokAvail");
  var usedLbl = t("usageTokUsed");
  var apisHtml = "";

  for (var j = 0; j < provs.length; j++) {
    var k = provs[j];
    var u = Number(usage[k]) || 0;
    var lim = Number(limits[k]) || 100;
    var rem = Math.max(0, lim - u);
    var pct = lim > 0 ? calcRemainingPct(rem, lim) : 100;

    var pTokUsed = Number(tokenUsage[k]) || 0;
    var pTokMax = Number(tokenLimits[k]) || ((defaultPerKeyTok[k] || 500000) * (Number(keyTotals[k]) || 1));
    var pTokRem = Math.max(0, pTokMax - pTokUsed);
    var pTokPct = pTokMax > 0 ? calcRemainingPct(pTokRem, pTokMax) : 100;

    var pResetMs = Number(provResets[k]) || Number(state.usageData.resetAt) || (Date.now() + 3600000);
    var pClock = formatLocalResetClock(pResetMs);
    var pCountStr = formatResetCountdown(pResetMs);
    var kArr = Array.isArray(keyDetailsMap[k]) ? keyDetailsMap[k] : [];
    var kTotalNum = kArr.length > 0 ? kArr.length : (Number(keyTotals[k]) || 1);

    var keysSubHtml = "";
    if (kArr.length > 0) {
      keysSubHtml = '<div class="usage-keys-sublist">';
      for (var ki = 0; ki < kArr.length; ki++) {
        var kd = kArr[ki];
        var kLim = Number(kd.limit) || 100;
        var kRem = Math.max(0, Number(kd.remaining));
        var kPct = kLim > 0 ? calcRemainingPct(kRem, kLim) : 100;

        var kTokMax = Number(kd.tokenLimit) || (defaultPerKeyTok[k] || 500000);
        var kTokUsed = Math.max(0, Number(kd.tokensUsed) || 0);
        var kTokRem = Math.max(0, typeof kd.tokensRemaining === "number" ? kd.tokensRemaining : (kTokMax - kTokUsed));
        var kTokPct = kTokMax > 0 ? calcRemainingPct(kTokRem, kTokMax) : 100;

        var kResetMs = Number(kd.resetAt) || pResetMs;
        var kClock = formatLocalResetClock(kResetMs);
        var kCd = formatResetCountdown(kResetMs);
        var dotCls = kd.inCooldown ? "err" : (kPct <= 15 || kTokPct <= 15 ? "warn" : "ok");
        var cdTag = kd.inCooldown
          ? '<span class="usage-key-cd-tag">Limit ' + escapeHtml(formatCooldownDuration(kd.cooldownRemainingSec)) + '</span>'
            + '<button type="button" class="cooldown-reset-btn" onclick="resetSingleKeyCooldown(event,\'' + escapeHtml(k) + '\',\'' + escapeHtml(kd.hash) + '\')">Reset</button>'
          : '';
        keysSubHtml +=
          '<div class="usage-key-row">'
          + '<div class="usage-key-row-top">'
          +   '<span class="usage-key-left">'
          +     '<span class="usage-dot ' + dotCls + '"></span>'
          +     '<span class="usage-key-lbl" title="' + escapeHtml(kd.label) + '">' + escapeHtml(kd.label) + '</span>'
          +     '<span class="usage-key-mask">' + escapeHtml(kd.masked || "") + '</span>'
          +   '</span>'
          +   '<span class="usage-key-right">' + cdTag + '<span>' + kRem + '/' + kLim + ' req</span></span>'
          + '</div>'
          + '<div class="usage-bar-sm"><div class="usage-fill' + (kPct <= 15 || kd.inCooldown ? " warn-fill" : "") + '" style="width:' + kPct + '%"></div></div>'
          + '<div class="usage-key-tok-wrap">'
          +   '<div class="usage-tok-head">'
          +     '<span class="usage-tok-title-group"><span>' + escapeHtml(tokLbl) + '</span><span class="usage-tok-total sm" title="' + kTokMax.toLocaleString() + ' token">' + formatCompactTokens(kTokMax) + '</span></span>'
          +     '<span class="usage-tok-nums" title="' + escapeHtml(availLbl) + ': ' + kTokRem.toLocaleString() + ' • ' + escapeHtml(usedLbl) + ': ' + kTokUsed.toLocaleString() + '">' + escapeHtml(availLbl) + ' <strong>' + formatCompactTokens(kTokRem) + '</strong> &bull; ' + escapeHtml(usedLbl) + ' <strong>' + formatCompactTokens(kTokUsed) + '</strong></span>'
          +   '</div>'
          +   '<div class="usage-mini-bar-row">'
          +     '<div class="usage-bar-mini"><div class="usage-fill' + (kTokPct <= 15 || kd.inCooldown ? " warn-fill" : "") + '" style="width:' + kTokPct + '%"></div></div>'
          +     '<span class="usage-mini-pct">' + kTokPct + '%</span>'
          +   '</div>'
          + '</div>'
          + '<div class="usage-key-reset-line"><span>Reset ' + escapeHtml(kClock) + '</span><span>' + escapeHtml(t("usageResetIn", { t: kCd })) + '</span></div>'
          + '</div>';
      }
      keysSubHtml += '</div>';
    }

    apisHtml +=
      '<div class="usage-prov-card">'
      + '<div class="usage-prov-top">'
      +   '<span class="usage-prov-name">' + getPlatformBadgeHtml(k, true) + '<span>' + names[k] + '</span><span class="usage-key-cnt-tag">' + kTotalNum + ' Key</span></span>'
      +   '<span style="font-family:var(--font-mono);font-size:11.5px;font-weight:700">' + rem + '/' + lim + ' req</span>'
      + '</div>'
      + '<div class="usage-bar-sm"><div class="usage-fill' + (pct <= 15 ? " warn-fill" : "") + '" style="width:' + pct + '%"></div></div>'
      + '<div class="usage-tok-block">'
      +   '<div class="usage-tok-head">'
      +     '<span class="usage-tok-title-group"><span>' + escapeHtml(tokLbl) + '</span><span class="usage-tok-total" title="' + pTokMax.toLocaleString() + ' token">' + formatCompactTokens(pTokMax) + '</span></span>'
      +     '<span class="usage-tok-nums" title="' + escapeHtml(availLbl) + ': ' + pTokRem.toLocaleString() + ' • ' + escapeHtml(usedLbl) + ': ' + pTokUsed.toLocaleString() + '">' + escapeHtml(availLbl) + ' <strong>' + formatCompactTokens(pTokRem) + '</strong> &bull; ' + escapeHtml(usedLbl) + ' <strong>' + formatCompactTokens(pTokUsed) + '</strong></span>'
      +   '</div>'
      +   '<div class="usage-mini-bar-row">'
      +     '<div class="usage-bar-mini"><div class="usage-fill' + (pTokPct <= 15 ? " warn-fill" : "") + '" style="width:' + pTokPct + '%"></div></div>'
      +     '<span class="usage-mini-pct">' + pTokPct + '%</span>'
      +   '</div>'
      + '</div>'
      + '<div class="usage-prov-reset"><span>Reset ' + escapeHtml(pClock) + '</span><span>' + escapeHtml(t("usageResetIn", { t: pCountStr })) + '</span></div>'
      + keysSubHtml
      + '</div>';
  }

  var topLbl = document.getElementById("topUsageLabel");
  if (topLbl) topLbl.textContent = globalRem + "/" + globalMax;
  var topPct = document.getElementById("topUsagePct");
  if (topPct) topPct.textContent = globalPct + "%";
  var topRing = document.getElementById("topUsageRing");
  if (topRing) topRing.innerHTML = buildHoloUsageRingSvg(globalPct);

  var topModels = Array.isArray(state.usageData.topModels) ? state.usageData.topModels : [];
  var topHtml = "";
  if (topModels.length > 0) {
    topHtml = '<div class="usage-models-block"><div class="usage-models-title">' + (state.lang === "en" ? "Today's Requests per Model" : "Pemakaian Hari Ini per Model") + '</div><div class="usage-models-list">';
    for (var tm = 0; tm < topModels.length; tm++) {
      var mItem = topModels[tm];
      var tokChip = Number(mItem.tokens) > 0 ? (" • " + formatCompactTokens(mItem.tokens) + " tok") : "";
      topHtml += '<span class="usage-model-chip">' + escapeHtml(String(mItem.provider || "").toUpperCase() + ": " + shortName(mItem.modelId)) + ' (' + (Number(mItem.count) || 0) + tokChip + ')</span>';
    }
    topHtml += '</div></div>';
  }

  if (compactPopover) {
    var moreBtnLabel = state.lang === "en" ? "View full usage & tokens" : "Lihat usage/token selengkapnya";
    return (
      '<div class="usage-card usage-card-compact">'
      + '<div class="usage-head">'
      +   '<div class="usage-title-row"><span class="usage-ring-slot">' + buildHoloUsageRingSvg(globalPct) + '</span><span>' + escapeHtml(t("usageGlobalTitle")) + '</span></div>'
      +   '<span class="usage-tz-pill" title="' + escapeHtml("Zona waktu otomatis: " + tz.iana) + '">' + escapeHtml(tz.shortLabel) + '</span>'
      + '</div>'
      + '<div class="usage-global-row">'
      +   '<div class="usage-global-meta"><span>' + escapeHtml(t("usageLeft", { r: globalRem, m: globalMax })) + '</span><strong>' + globalPct + '%</strong></div>'
      +   '<div class="usage-bar-lg"><div class="usage-fill' + (globalPct <= 15 ? " warn-fill" : "") + '" style="width:' + globalPct + '%"></div></div>'
      + '</div>'
      + '<div class="usage-global-token-box">'
      +   '<div class="usage-tok-head">'
      +     '<span class="usage-tok-title-group"><span>' + escapeHtml(t("usageTokenGlobalTitle")) + '</span><span class="usage-tok-total" title="' + globalTokMax.toLocaleString() + ' token">' + formatCompactTokens(globalTokMax) + '</span></span>'
      +     '<span class="usage-tok-nums" title="' + escapeHtml(availLbl) + ': ' + globalTokRem.toLocaleString() + ' • ' + escapeHtml(usedLbl) + ': ' + globalTokUsed.toLocaleString() + '">' + escapeHtml(availLbl) + ' <strong>' + formatCompactTokens(globalTokRem) + '</strong> &bull; ' + escapeHtml(usedLbl) + ' <strong>' + formatCompactTokens(globalTokUsed) + '</strong></span>'
      +   '</div>'
      +   '<div class="usage-mini-bar-row">'
      +     '<div class="usage-bar-mini"><div class="usage-fill' + (globalTokPct <= 15 ? " warn-fill" : "") + '" style="width:' + globalTokPct + '%"></div></div>'
      +     '<span class="usage-mini-pct">' + globalTokPct + '%</span>'
      +   '</div>'
      + '</div>'
      + '<button type="button" class="btn usage-more-btn" onclick="closeAllMenus();navigateTo(\'settings\',\'usage\')">'
      +   ICONS.barChart + '<span>' + escapeHtml(moreBtnLabel) + '</span>'
      + '</button>'
      + '</div>'
    );
  }

  return (
    '<div class="usage-card">'
    + '<div class="usage-head">'
    +   '<div class="usage-title-row"><span class="usage-ring-slot">' + buildHoloUsageRingSvg(globalPct) + '</span><span>' + escapeHtml(t("usageGlobalTitle")) + '</span></div>'
    +   '<span class="usage-tz-pill" title="' + escapeHtml("Zona waktu otomatis: " + tz.iana) + '">' + escapeHtml(tz.shortLabel) + '</span>'
    + '</div>'
    + '<div class="usage-global-row">'
    +   '<div class="usage-global-meta"><span>' + escapeHtml(t("usageLeft", { r: globalRem, m: globalMax })) + '</span><strong>' + globalPct + '%</strong></div>'
    +   '<div class="usage-bar-lg"><div class="usage-fill' + (globalPct <= 15 ? " warn-fill" : "") + '" style="width:' + globalPct + '%"></div></div>'
    + '</div>'
    + '<div class="usage-global-token-box">'
    +   '<div class="usage-tok-head">'
    +     '<span class="usage-tok-title-group"><span>' + escapeHtml(t("usageTokenGlobalTitle")) + '</span><span class="usage-tok-total" title="' + globalTokMax.toLocaleString() + ' token">' + formatCompactTokens(globalTokMax) + '</span></span>'
    +     '<span class="usage-tok-nums" title="' + escapeHtml(availLbl) + ': ' + globalTokRem.toLocaleString() + ' • ' + escapeHtml(usedLbl) + ': ' + globalTokUsed.toLocaleString() + '">' + escapeHtml(availLbl) + ' <strong>' + formatCompactTokens(globalTokRem) + '</strong> &bull; ' + escapeHtml(usedLbl) + ' <strong>' + formatCompactTokens(globalTokUsed) + '</strong></span>'
    +   '</div>'
    +   '<div class="usage-mini-bar-row">'
    +     '<div class="usage-bar-mini"><div class="usage-fill' + (globalTokPct <= 15 ? " warn-fill" : "") + '" style="width:' + globalTokPct + '%"></div></div>'
    +     '<span class="usage-mini-pct">' + globalTokPct + '%</span>'
    +   '</div>'
    + '</div>'
    + '<div class="usage-apis-stack">' + apisHtml + '</div>'
    + topHtml
    + '</div>'
  );
}

async function resetSingleKeyCooldown(e, provider, keyHash) {
  if (e) e.stopPropagation();
  try {
    var r = await fetch("/api/model-health/reset", {
      method: "POST",
      headers: apiHeaders(),
      body: JSON.stringify({ provider: provider, keyHash: keyHash })
    });
    if (r.ok) {
      showToast("Cooldown API key berhasil direset!");
      await fetchUsageData();
    }
  } catch (_) {}
}

function countLocalKeys(raw) {
  if (!raw || typeof raw !== "string") return 0;
  return raw.split(/[\s,;]+/).map(function(k) { return k.trim(); }).filter(Boolean).length;
}

function maskKeyClient(raw) {
  var s = String(raw || "").trim();
  if (s.length <= 8) return "••••";
  return s.slice(0, 4) + "•••" + s.slice(-4);
}

async function shortKeyHash(keyStr) {
  try {
    if (window.crypto && window.crypto.subtle) {
      var buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode("k:" + keyStr));
      return Array.from(new Uint8Array(buf)).map(function(b) { return b.toString(16).padStart(2, "0"); }).join("").slice(0, 16);
    }
  } catch (_) {}
  return "";
}

async function buildLocalKeysMetaForProvider(prov) {
  ensureApiKeyAccountsLoaded();
  var list = (state.apiKeyAccounts && Array.isArray(state.apiKeyAccounts[prov])) ? state.apiKeyAccounts[prov] : [];
  var out = [];
  var seen = {};
  for (var i = 0; i < list.length && out.length < 10; i++) {
    var raw = String((list[i] && list[i].key) || "").trim();
    if (!raw || seen[raw]) continue;
    seen[raw] = true;
    var h = await shortKeyHash(raw);
    if (!h) continue;
    out.push({
      hash: h,
      label: String((list[i] && list[i].label) || ("Akun #" + (out.length + 1))).trim().slice(0, 32),
      masked: maskKeyClient(raw)
    });
  }
  return out;
}

async function fetchUsageData() {
  try {
    var [gMeta, oMeta, mMeta, nMeta] = await Promise.all([
      buildLocalKeysMetaForProvider("groq"),
      buildLocalKeysMetaForProvider("openrouter"),
      buildLocalKeysMetaForProvider("gemini"),
      buildLocalKeysMetaForProvider("nvidia")
    ]);
    var localKeysMeta = { groq: gMeta, openrouter: oMeta, gemini: mMeta, nvidia: nMeta };
    var localKeyHashes = {
      groq: gMeta.map(function(x) { return x.hash; }),
      openrouter: oMeta.map(function(x) { return x.hash; }),
      gemini: mMeta.map(function(x) { return x.hash; }),
      nvidia: nMeta.map(function(x) { return x.hash; })
    };
    var localKeyCounts = {
      groq: gMeta.length,
      openrouter: oMeta.length,
      gemini: mMeta.length,
      nvidia: nMeta.length
    };
    var r = await fetch("/api/usage", {
      method: "POST",
      headers: apiHeaders(),
      body: JSON.stringify({ localKeysMeta: localKeysMeta, localKeyCounts: localKeyCounts, localKeyHashes: localKeyHashes })
    });
    if (r.ok) state.usageData = await r.json();
  } catch (_) {}
  refreshUsageDisplays();
}

function renderCompactUsageBarHtml() {
  var active = getActiveProvidersList();
  if (active.length === 0) {
    return '<button type="button" class="usage-compact-bar" onclick="navigateTo(\'settings\',\'security\')">'
      + '<span class="usage-ring-slot">' + buildHoloUsageRingSvg(0) + '</span>'
      + '<span>' + escapeHtml(t("usageNoKeysShort")) + '</span>'
      + '<span class="usage-compact-meta">0/0 (0%)</span>'
      + '</button>';
  }
  var provs = active;
  var usage = state.usageData.usage || {};
  var limits = state.usageData.limits || {};
  var used = 0, max = 0;
  for (var i = 0; i < provs.length; i++) {
    used += Number(usage[provs[i]]) || 0;
    max += Number(limits[provs[i]]) || 0;
  }
  var rem = Math.max(0, max - used);
  var pct = max > 0 ? calcRemainingPct(rem, max) : 0;
  return '<button type="button" class="usage-compact-bar" onclick="toggleUsageDrawer(event)">'
    + '<span class="usage-ring-slot">' + buildHoloUsageRingSvg(pct) + '</span>'
    + '<span>' + escapeHtml(t("usageGlobalTitle")) + '</span>'
    + '<span class="usage-compact-track"><span class="usage-fill' + (pct <= 15 ? " warn-fill" : "") + '" style="width:' + pct + '%"></span></span>'
    + '<span class="usage-compact-meta">' + rem + '/' + max + ' (' + pct + '%)</span>'
    + '</button>';
}

function refreshUsageDisplays() {
  var fullHtml = renderUsageWidgetHtml(false);
  var popHtml = renderUsageWidgetHtml(true);
  var popBody = document.getElementById("usagePopoverBody");
  if (popBody) {
    popBody.innerHTML =
      '<div class="usage-pop-close-row">'
      + '<button type="button" class="btn btn-ghost btn-icon-sm" onclick="closeAllMenus()" aria-label="Tutup">' + ICONS.close + '</button>'
      + '</div>'
      + popHtml;
  }
  var settingsUsageSlot = document.getElementById("settingsUsageSlot");
  if (settingsUsageSlot) settingsUsageSlot.innerHTML = fullHtml;
  var homeSlot = document.getElementById("homeUsageSlot");
  if (homeSlot) homeSlot.innerHTML = renderCompactUsageBarHtml();
}

async function refreshSettingsUsageTab(btn) {
  if (btn) btn.disabled = true;
  try {
    await fetchUsageData();
  } finally {
    if (btn) btn.disabled = false;
  }
}

function toggleUsageDrawer(e) {
  if (e && typeof e.stopPropagation === "function") e.stopPropagation();
  var pop = document.getElementById("usagePopover");
  if (!pop) return;
  var open = !pop.classList.contains("open");
  closeAllMenus();
  if (open) {
    var anchor = (e && e.currentTarget) || document.getElementById("topUsageBtn");
    refreshUsageDisplays();
    portalMobileSheet(pop, { anchor: anchor, preferredWidth: 348, align: "right" });
    pop.classList.add("open");
    showSheetBackdropIfMobile();
  }
}

/* ============================================================================
   7. NAVIGATION, TABBED SETTINGS, TOAST (WITH UNDO) & I18N
   ============================================================================ */
/* applySidebarState() moved to /js/ui-desktop.js */
function toggleSidebar(force) {
  var sb = document.getElementById("sidebar");
  var bd = document.getElementById("backdrop");
  if (window.innerWidth <= 820) {
    var open = typeof force === "boolean" ? force : !sb.classList.contains("mobile-open");
    sb.classList.toggle("mobile-open", open);
    bd.classList.toggle("show", open);
  } else {
    state.sidebarCollapsed = typeof force === "boolean" ? !force : !state.sidebarCollapsed;
    localStorage.setItem("sm4_sb_col", state.sidebarCollapsed ? "1" : "0");
    applySidebarState();
  }
}

function navigateTo(view, subTab, skipDirtyGuard) {
  if (!skipDirtyGuard && state.view === "settings" && view !== "settings" && state.settingsDirty) {
    var isEn = state.lang === "en";
    openConfirmModal(
      isEn ? "Leave Without Saving?" : "Keluar Tanpa Menyimpan?",
      isEn
        ? "You have unsaved settings changes. If you leave now, all changes (including theme & appearance) will be reverted."
        : "Kamu memiliki perubahan pengaturan yang belum disimpan. Jika tetap keluar, semua perubahan (termasuk tema & tampilan) akan dikembalikan seperti semula.",
      isEn ? "Leave Anyway" : "Tetap Keluar",
      function() {
        if (typeof restoreSettingsSnapshot === "function") restoreSettingsSnapshot();
        else setSettingsDirty(false);
        navigateTo(view, subTab, true);
      },
      { tone: "warning" }
    );
    return;
  }
  if (view !== "chat" && state.ttsState && state.ttsState.status !== "idle") {
    stopSpeech();
  }
  if (state.view === "settings" && view !== "settings") {
    state.apiKeysUnlocked = false;
  }
  state.view = view;
  document.body.classList.toggle("view-chat", view === "chat");
  document.body.classList.toggle("view-code", view === "code");
  if (view === "settings" && subTab) state.settingsTab = subTab;
  closeAllMenus();
  if (window.innerWidth <= 820) toggleSidebar(false);

  document.getElementById("viewChat").classList.toggle("active", view === "chat");
  document.getElementById("viewSettings").classList.toggle("active", view === "settings");
  document.getElementById("viewGuide").classList.toggle("active", view === "guide");
  var vc = document.getElementById("viewCodeStudio");
  if (vc) vc.classList.toggle("active", view === "code");

  document.getElementById("navSettingsBtn").classList.toggle("active-nav", view === "settings");
  var ngb = document.getElementById("navGuideBtn"); if (ngb) ngb.classList.toggle("active-nav", view === "guide");
  var ncb = document.getElementById("openCodeStudioBtn"); if (ncb) ncb.classList.toggle("active-nav", view === "code");

  document.getElementById("topBackChatBtn").style.display = view === "chat" ? "none" : "inline-flex";
  document.getElementById("topNewChatBtn").style.display = view === "chat" ? "inline-flex" : "none";
  document.getElementById("topSettingsBtn").style.display = view === "settings" ? "none" : "inline-flex";

  updateTopbarTitle();
  if (view === "settings") {
    try { populateSettingsPage(); } catch (err) { console.error("populateSettingsPage:", err); }
    if (typeof syncMobileSettingsView === "function") {
      syncMobileSettingsView(subTab || null);
    }
  } else if (typeof resetMobileSettingsClasses === "function") {
    resetMobileSettingsClasses();
  }
  if (view === "guide") renderGuidePage();
  if (view === "chat") renderChat();
  if (view === "code" && typeof renderCodeStudioView === "function") renderCodeStudioView();
}

function handleTopBackAction() {
  if (state.view === "settings" && window.innerWidth <= 820 && document.body.classList.contains("is-mobile-settings-detail")) {
    if (typeof closeMobileSettingsDetail === "function") {
      closeMobileSettingsDetail();
      return;
    }
  }
  navigateTo("chat");
}

function switchSettingsTab(tab) {
  state.settingsTab = tab;
  var btns = document.querySelectorAll("#settingsTabs .stab-btn");
  for (var i = 0; i < btns.length; i++) {
    var active = btns[i].getAttribute("data-stab") === tab;
    btns[i].classList.toggle("active", active);
    btns[i].setAttribute("aria-selected", active ? "true" : "false");
  }
  var panels = document.querySelectorAll(".settings-tab-panel");
  for (var j = 0; j < panels.length; j++) {
    panels[j].classList.toggle("active", panels[j].id === "stab-" + tab);
  }
  if (tab === "usage") {
    refreshUsageDisplays();
    if (navigator.onLine) fetchUsageData();
  }
}

function updateTopbarTitle() {
  var el = document.getElementById("topbarTitleText");
  var renBtn = document.getElementById("topRenameBtn");
  var fldBtn = document.getElementById("topFolderBtn");
  var memBtn = document.getElementById("topMemoryBtn");
  var moreBtn = document.getElementById("topMoreBtn");
  if (state.view === "settings") {
    el.textContent = t("settingsNav");
    if (renBtn) renBtn.style.display = "none";
    if (fldBtn) fldBtn.style.display = "none";
    if (memBtn) memBtn.style.display = "none";
    if (moreBtn) moreBtn.classList.remove("show-mobile-more");
  } else if (state.view === "code") {
    el.textContent = typeof csT === "function" ? csT("csTitle", "Code Studio") : "Code Studio";
    if (renBtn) renBtn.style.display = "none";
    if (fldBtn) fldBtn.style.display = "none";
    if (memBtn) memBtn.style.display = "none";
    if (moreBtn) moreBtn.classList.remove("show-mobile-more");
  } else if (state.view === "guide") {
    el.textContent = t("guidePageTitle");
    if (renBtn) renBtn.style.display = "none";
    if (fldBtn) fldBtn.style.display = "none";
    if (memBtn) memBtn.style.display = "none";
    if (moreBtn) moreBtn.classList.remove("show-mobile-more");
  } else {
    var chat = getActiveChat();
    el.textContent = chat ? chat.title : "SolarMind";
    if (renBtn) renBtn.style.display = chat ? "inline-flex" : "none";
    if (moreBtn) moreBtn.classList.toggle("show-mobile-more", Boolean(chat));
    if (fldBtn) {
      fldBtn.style.display = chat ? "inline-flex" : "none";
      if (chat) fldBtn.innerHTML = ICONS.folder + '<span>' + escapeHtml(chat.folder || "Tag") + '</span>';
    }
    if (memBtn) {
      var hasMem = Boolean(chat && chat.memorySummary);
      memBtn.style.display = hasMem ? "inline-flex" : "none";
      if (hasMem) memBtn.innerHTML = ICONS.brain + '<span>Memori</span>';
    }
  }
}

function t(key, vars) {
  var str = (I18N[state.lang] && I18N[state.lang][key]) || I18N.id[key] || key;
  if (vars && typeof str === "string") {
    for (var k in vars) str = str.replace("{" + k + "}", String(vars[k]));
  }
  return str;
}

function shortName(modelId) {
  if (!modelId) return "AI";
  var seg = modelId.split("/").pop() || modelId;
  return seg.replace(":free", "").replace(/-/g, " ").toUpperCase().slice(0, 22);
}

function showToast(msg, opts) {
  var el = document.getElementById("toast");
  var txt = document.getElementById("toastText");
  var act = document.getElementById("toastActionBtn");
  txt.textContent = msg;

  if (opts && opts.label && typeof opts.onAction === "function") {
    act.textContent = opts.label;
    act.style.display = "inline-flex";
    act.onclick = function() {
      el.classList.remove("show");
      opts.onAction();
    };
  } else {
    act.style.display = "none";
    act.onclick = null;
  }

  el.classList.add("show");
  clearTimeout(window._toastTimer);
  var dur = (opts && opts.duration) ? opts.duration : 2600;
  window._toastTimer = setTimeout(function() { el.classList.remove("show"); }, dur);
}

function hideToast() {
  var el = document.getElementById("toast");
  if (el) el.classList.remove("show");
  clearTimeout(window._toastTimer);
}

function injectStaticIcons() {
  document.getElementById("closeSidebarBtn").innerHTML = ICONS.panelLeft;
  document.getElementById("menuToggleBtn").innerHTML = ICONS.panelLeft;
  document.getElementById("newChatIcon").innerHTML = ICONS.plus;
  var csb = document.getElementById("codeStudioBtnIcon"); if (csb) csb.innerHTML = ICONS.code;
  document.getElementById("searchIconSlot").innerHTML = ICONS.search;
  document.getElementById("navSettingsIcon").innerHTML = ICONS.settings;
  var ngi = document.getElementById("navGuideIcon"); if (ngi) ngi.innerHTML = ICONS.book;
  var caui = document.getElementById("cardAdminUsersIcon"); if (caui) caui.innerHTML = ICONS.user;
  var raub = document.getElementById("refreshAdminUsersBtn"); if (raub) raub.innerHTML = ICONS.refresh;
  var dpdi = document.getElementById("docPreviewDlIcon"); if (dpdi) dpdi.innerHTML = ICONS.download;
  var dpcb = document.getElementById("docPreviewCloseBtn"); if (dpcb) dpcb.innerHTML = ICONS.close;
  var ctpi = document.getElementById("cardTtsPackIcon"); if (ctpi) ctpi.innerHTML = ICONS.volume;
  var tprb = document.getElementById("ttsPackRefreshBtn"); if (tprb) tprb.innerHTML = ICONS.refresh;
  var aklbi = document.getElementById("apiKeyLockBtnIcon"); if (aklbi) aklbi.innerHTML = ICONS.lock;
  var cpki = document.getElementById("cardPasskeyIcon"); if (cpki) cpki.innerHTML = ICONS.smartphone;
  var rpki = document.getElementById("regPasskeyIcon"); if (rpki) rpki.innerHTML = ICONS.plus;
  var apki = document.getElementById("authPasskeyIcon"); if (apki) apki.innerHTML = ICONS.smartphone;
  var aumi = document.getElementById("apiUnlockModalIcon"); if (aumi) aumi.innerHTML = ICONS.lock;
  var aupki = document.getElementById("apiUnlockPasskeyIcon"); if (aupki) aupki.innerHTML = ICONS.smartphone;
  document.getElementById("apiIconSvg").innerHTML = ICONS.cpu;
  document.getElementById("dbIconSvg").innerHTML = ICONS.db;
  document.getElementById("topRenameBtn").innerHTML = ICONS.edit;
  document.getElementById("topCmdBtn").innerHTML = ICONS.search;
  var tr = document.getElementById("topUsageRing"); if (tr) tr.innerHTML = buildHoloUsageRingSvg(100);
  document.getElementById("topBackIcon").innerHTML = ICONS.back;
  document.getElementById("topNewChatBtn").innerHTML = ICONS.plusMd;
  document.getElementById("topSettingsBtn").innerHTML = ICONS.settings;
  document.getElementById("dropOverlayIcon").innerHTML = ICONS.upload;
  document.getElementById("modeChevronIcon").innerHTML = ICONS.chevDown;
  document.getElementById("attachBtn").innerHTML = ICONS.paperclip;
  document.getElementById("slashBtn").innerHTML = ICONS.slash;
  document.getElementById("micBtn").innerHTML = ICONS.mic;
  document.getElementById("sendBtn").innerHTML = ICONS.send;
  document.getElementById("stopBtn").innerHTML = ICONS.stop;
  document.getElementById("scrollBottomBtn").innerHTML = ICONS.arrowDown;
  document.getElementById("settingsGuideBtnIcon").innerHTML = ICONS.book;
  document.getElementById("stabIconAppearance").innerHTML = ICONS.palette;
  document.getElementById("stabIconAi").innerHTML = ICONS.brainSpark;
  var sim = document.getElementById("stabIconModels"); if (sim) sim.innerHTML = ICONS.cpu;
  var sics = document.getElementById("stabIconCodeStudio"); if (sics) sics.innerHTML = ICONS.code;
  var ccsi = document.getElementById("cardCodeStudioIcon"); if (ccsi) ccsi.innerHTML = ICONS.code;
  var siw = document.getElementById("stabIconWorkspace"); if (siw) siw.innerHTML = ICONS.layers;
  document.getElementById("stabIconSecurity").innerHTML = ICONS.key;
  var sia = document.getElementById("stabIconAccount"); if (sia) sia.innerHTML = ICONS.user;
  document.getElementById("stabIconData").innerHTML = ICONS.db;
  var siu = document.getElementById("stabIconUsage"); if (siu) siu.innerHTML = ICONS.usageLimit;
  var cui = document.getElementById("cardUsageIcon"); if (cui) cui.innerHTML = ICONS.usageLimit;
  var suri = document.getElementById("settingsUsageRefreshIcon"); if (suri) suri.innerHTML = ICONS.refresh;
  document.getElementById("cardPaletteIcon").innerHTML = ICONS.palette;
  document.getElementById("cardPersonIcon").innerHTML = ICONS.user;
  document.getElementById("cardPresetIcon").innerHTML = ICONS.spark;
  document.getElementById("aiPresetIcon").innerHTML = ICONS.spark;
  document.getElementById("savePresetIcon").innerHTML = ICONS.plus;
  document.getElementById("cardTplIcon").innerHTML = ICONS.slash;
  document.getElementById("addTplIcon").innerHTML = ICONS.plus;
  document.getElementById("cardKeyIcon").innerHTML = ICONS.key;
  document.getElementById("cardModelsIcon").innerHTML = ICONS.layers;
  var cai = document.getElementById("cardAccountIcon"); if (cai) cai.innerHTML = ICONS.shield;
  var owi = document.getElementById("openWizardBtnIcon"); if (owi) owi.innerHTML = ICONS.wand;
  var swc = document.getElementById("setupWizCloseBtn"); if (swc) swc.innerHTML = ICONS.close;
  var pbi = document.getElementById("prevBackIcon"); if (pbi) pbi.innerHTML = ICONS.back;
  var mmc = document.getElementById("mobileModeChevronIcon"); if (mmc) mmc.innerHTML = ICONS.chevDown;
  var lti = document.getElementById("langTriggerIcon"); if (lti) lti.innerHTML = ICONS.globe;
  var exb = document.getElementById("expandInputBtn"); if (exb) exb.innerHTML = ICONS.expand;
  var ccb = document.getElementById("clearComposerBtn"); if (ccb) ccb.innerHTML = ICONS.close;
  document.getElementById("cardDataIcon").innerHTML = ICONS.db;
  document.getElementById("addModelIcon").innerHTML = ICONS.plus;
  document.getElementById("autoSelectIcon").innerHTML = ICONS.spark;
  document.getElementById("refreshCatalogBtn").innerHTML = ICONS.refresh;
  document.getElementById("autoHealIcon").innerHTML = ICONS.spark;
  document.getElementById("previewHeadIcon").innerHTML = ICONS.play;
  document.getElementById("prevExpandBtn").innerHTML = ICONS.expand;
  document.getElementById("prevReloadBtn").innerHTML = ICONS.refresh;
  document.getElementById("prevDownloadBtn").innerHTML = ICONS.download;
  document.getElementById("prevCloseBtn").innerHTML = ICONS.close;
  document.getElementById("cmdSearchIcon").innerHTML = ICONS.search;
  document.getElementById("cmdCloseBtn").innerHTML = ICONS.close;
  document.getElementById("attachPreviewCloseBtn").innerHTML = ICONS.close;
  document.getElementById("cardScaleIcon").innerHTML = ICONS.scale;
  document.getElementById("cardFolderIcon").innerHTML = ICONS.folder;
  document.getElementById("addFolderIcon").innerHTML = ICONS.plus;
  document.getElementById("pconIcon").innerHTML = ICONS.terminal;
  document.getElementById("pconFixIcon").innerHTML = ICONS.spark;
  document.getElementById("pconClearBtn").innerHTML = ICONS.trash;
  document.getElementById("pconToggleBtn").innerHTML = ICONS.chevDown;
  document.getElementById("memoryModalCloseBtn").innerHTML = ICONS.close;
  document.getElementById("urlToggleBtn").innerHTML = ICONS.globe;
  document.getElementById("webSearchBtn").innerHTML = ICONS.search;
  document.getElementById("prevDownloadZipBtn").innerHTML = ICONS.archive;
  document.getElementById("prevNewTabBtn").innerHTML = ICONS.externalLink;
  document.getElementById("mobileToolsBtn").innerHTML = ICONS.plus;
  document.getElementById("topMoreBtn").innerHTML = ICONS.more;
  document.getElementById("installPwaIcon").innerHTML = ICONS.smartphone;
  document.getElementById("cardCooldownIcon").innerHTML = ICONS.clock;
  document.getElementById("refreshCooldownBtn").innerHTML = ICONS.refresh;
  document.getElementById("cardHealthIcon").innerHTML = ICONS.activity;
  document.getElementById("runHealthIcon").innerHTML = ICONS.activitySm;
  document.getElementById("diffModalIcon").innerHTML = ICONS.diff;
  document.getElementById("diffCloseBtn").innerHTML = ICONS.close;
  document.getElementById("toastCloseBtn").innerHTML = ICONS.close;
  document.getElementById("userMemQuickSvg").innerHTML = ICONS.brain;
  document.getElementById("fastModelChev").innerHTML = ICONS.chevDown;
  document.getElementById("cardUserMemIcon").innerHTML = ICONS.brain;
  document.getElementById("addUserMemIcon").innerHTML = ICONS.plus;
  document.getElementById("attachPreviewDlBtn").innerHTML = ICONS.download;

  var eyes = document.querySelectorAll(".eye-btn");
  for (var i = 0; i < eyes.length; i++) eyes[i].innerHTML = ICONS.eye;
}

/* setLang implemented in v7.0 multi-language module below */

function applyI18n() {
  var els = document.querySelectorAll("[data-i18n]");
  for (var i = 0; i < els.length; i++) els[i].textContent = t(els[i].getAttribute("data-i18n"));
  var stabs = document.querySelectorAll("#settingsTabs .stab-btn");
  for (var s = 0; s < stabs.length; s++) {
    var lblEl = stabs[s].querySelector("[data-i18n]");
    if (lblEl) {
      var lblTxt = lblEl.textContent.trim();
      stabs[s].setAttribute("title", lblTxt);
      stabs[s].setAttribute("aria-label", lblTxt);
    }
  }
  document.getElementById("historySearch").placeholder = t("searchPlaceholder");
  document.getElementById("promptInput").placeholder = t("promptPlaceholder");
  updateTopbarTitle();
  updateConnIcons();
  refreshUsageDisplays();
}

function updateConnIcons() {
  var provs = getActiveProvidersList();
  var apiBtn = document.getElementById("apiIconStatus");
  apiBtn.classList.remove("ok", "warn");
  if (provs.length > 0) {
    apiBtn.classList.add("ok");
    apiBtn.title = "AI API: " + provs.map(function(p) { return p.toUpperCase(); }).join(" + ");
  } else {
    apiBtn.classList.add("warn");
    apiBtn.title = "AI API: Belum diatur";
  }

  var dbBtn = document.getElementById("dbIconStatus");
  dbBtn.classList.remove("ok", "warn");
  if (state.serverStatus.dbConfigured) {
    dbBtn.classList.add("ok");
    dbBtn.title = "Database: Cloudflare D1 (Cloud Sync)";
  } else {
    dbBtn.classList.add("warn");
    dbBtn.title = "Storage: Browser Local (D1 belum di-bind)";
  }

  var ds = document.getElementById("dataSectionStatus");
  if (ds) ds.textContent = dbBtn.title;
}

function showConnToast(kind) {
  if (kind === "api") {
    var provs = getActiveProvidersList();
    showToast(provs.length > 0 ? ("AI Terhubung: " + provs.join(" + ")) : "Belum ada API key aktif — buka Pengaturan");
  } else {
    showToast(state.serverStatus.dbConfigured ? "Database Cloudflare D1 Aktif (Cloud Sync)" : "Mode Lokal Browser (Bind D1 bernama DB untuk sync cloud)");
  }
}

/* ============================================================================
   8. COMMAND PALETTE & FULL-TEXT D1 SEARCH (Ctrl+K)
   ============================================================================ */
function openCmdPalette(prefill) {
  closeAllMenus();
  state.cmdOpen = true;
  state.cmdActiveIdx = 0;
  state.cmdRemoteChats = [];
  var modal = document.getElementById("cmdModal");
  var inp = document.getElementById("cmdInput");
  inp.value = prefill || "";
  modal.classList.add("open");
  renderCmdResults(inp.value);
  setTimeout(function() { inp.focus(); }, 30);
}

function closeCmdPalette() {
  state.cmdOpen = false;
  document.getElementById("cmdModal").classList.remove("open");
}

function getQuickCommands() {
  var isEn = state.lang === "en";
  return [
    { id: "cmd_new", icon: ICONS.plus, title: isEn ? "New Conversation" : "Percakapan Baru", sub: isEn ? "Start a fresh Multi-AI chat" : "Mulai ruang chat baru", run: function() { createNewChat(); } },
    { id: "cmd_smart", icon: ICONS.autoRoute, title: isEn ? "Switch Mode: Auto-Router (Smart)" : "Ganti Mode: Auto-Router (Hemat Kuota)", sub: t("modeSmartDesc"), run: function() { selectMode("smart"); showToast("Mode: Auto-Router"); } },
    { id: "cmd_council", icon: ICONS.spark, title: isEn ? "Switch Mode: Council (3+ AI)" : "Ganti Mode: Council (3+ AI)", sub: t("modeCouncilDesc"), run: function() { selectMode("council"); showToast("Mode: Council"); } },
    { id: "cmd_debate", icon: ICONS.swords, title: isEn ? "Switch Mode: Debate / Peer Review" : "Ganti Mode: Debat / Peer Review", sub: t("modeDebateDesc"), run: function() { selectMode("debate"); showToast("Mode: Debat / Peer Review"); } },
    { id: "cmd_deep", icon: ICONS.layers, title: isEn ? "Switch Mode: Deep Council (4+ AI)" : "Ganti Mode: Deep Council (4+ AI)", sub: t("modeDeepDesc"), run: function() { selectMode("deep"); showToast("Mode: Deep Council"); } },
    { id: "cmd_fast", icon: ICONS.zap, title: isEn ? "Switch Mode: Fast (1 AI)" : "Ganti Mode: Cepat (1 AI)", sub: t("modeFastDesc"), run: function() { selectMode("fast"); showToast("Mode: Cepat"); } },
    { id: "cmd_theme", icon: state.theme === "dark" ? ICONS.sun : ICONS.moon, title: isEn ? "Toggle Dark / Light Theme" : "Ubah Tema Gelap / Terang", sub: state.theme === "dark" ? "Beralih ke mode terang" : "Beralih ke mode gelap", run: function() { toggleTheme(); } },
    { id: "cmd_surface", icon: ICONS.palette, title: t("cmdSurfaceSwitch") + " (" + String(state.surfaceStyle || "solid").toUpperCase() + ")", sub: "Solid • Liquid Glass • OLED Obsidian • Nordic Paper", run: function() { if (typeof cycleSurfaceStyle === "function") cycleSurfaceStyle(); } },
    { id: "cmd_lang", icon: ICONS.globe, title: "Switch Language / Ganti Bahasa (" + state.lang.toUpperCase() + ")", sub: "ID • EN • ES • AR • ZH • JA • FR • DE • KO", run: function() { var nextIdx = (LANG_PACK_CODES.indexOf(state.lang) + 1) % LANG_PACK_CODES.length; setLang(LANG_PACK_CODES[nextIdx]); } },
    { id: "cmd_set", icon: ICONS.settings, title: t("settingsNav"), sub: t("settingsSub"), run: function() { navigateTo("settings"); } },
    { id: "cmd_guide", icon: ICONS.book, title: t("guideNav"), sub: "Groq, OpenRouter, Google AI Studio, NVIDIA NIM", run: function() { navigateTo("guide"); } },
    { id: "cmd_usage", icon: ICONS.barChart, title: t("usageGlobalTitle"), sub: isEn ? "Check daily remaining quota" : "Cek sisa kuota harian per API", run: function() { setTimeout(function() { toggleUsageDrawer(); }, 20); } }
  ];
}

function onCmdInput(val) {
  state.cmdActiveIdx = 0;
  renderCmdResults(val);
  clearTimeout(state.cmdSearchTimer);
  var q = String(val || "").trim();
  if (q.length >= 2 && state.serverStatus.dbConfigured) {
    state.cmdSearchTimer = setTimeout(async function() {
      try {
        var r = await fetch("/api/chats/search?q=" + encodeURIComponent(q), { headers: apiHeaders() });
        if (r.ok) {
          var d = await r.json();
          state.cmdRemoteChats = d.results || [];
          if (state.cmdOpen) renderCmdResults(document.getElementById("cmdInput").value);
        }
      } catch (_) {}
    }, 240);
  } else {
    state.cmdRemoteChats = [];
  }
}

function renderCmdResults(query) {
  var q = String(query || "").trim().toLowerCase();
  var box = document.getElementById("cmdResults");
  var items = [];
  var html = "";

  // 1. Matching chats (prefer remote D1 full-text results when query >= 2, else local chats)
  var chatMatches = [];
  if (q.length >= 2 && state.cmdRemoteChats.length > 0) {
    chatMatches = state.cmdRemoteChats.map(function(c) {
      return { id: c.id, title: c.title, snippet: c.snippet || "" };
    });
  } else {
    for (var i = 0; i < state.chats.length; i++) {
      var c = state.chats[i];
      if (!q || c.title.toLowerCase().indexOf(q) !== -1) {
        chatMatches.push({ id: c.id, title: c.title, snippet: "" });
        if (chatMatches.length >= 6) break;
      }
    }
  }

  if (chatMatches.length > 0) {
    html += '<div class="cmd-group-title">' + (q.length >= 2 ? "Hasil Pencarian Chat" : "Percakapan Terbaru") + '</div>';
    for (var m = 0; m < chatMatches.length; m++) {
      var cm = chatMatches[m];
      var itemIdx = items.length;
      (function(chatId) {
        items.push({
          run: function() { openChatById(chatId); }
        });
      })(cm.id);
      html += '<button type="button" class="cmd-item' + (itemIdx === state.cmdActiveIdx ? " active-cmd" : "") + '" onclick="runCmdItem(' + itemIdx + ')">'
        + '<div class="cmd-item-left"><span class="ico-slot">' + ICONS.chat + '</span><div class="cmd-item-text">'
        + '<span class="cmd-item-title">' + escapeHtml(cm.title) + '</span>'
        + (cm.snippet ? '<span class="cmd-item-sub">' + escapeHtml(cm.snippet) + '</span>' : '')
        + '</div></div></button>';
    }
  }

  // 2. Quick Actions / Commands
  var cmds = getQuickCommands().filter(function(cmd) {
    return !q || cmd.title.toLowerCase().indexOf(q) !== -1 || cmd.sub.toLowerCase().indexOf(q) !== -1;
  });

  if (cmds.length > 0) {
    html += '<div class="cmd-group-title">' + (state.lang === "en" ? "Quick Actions" : "Perintah Cepat") + '</div>';
    for (var k = 0; k < cmds.length; k++) {
      var actIdx = items.length;
      items.push(cmds[k]);
      html += '<button type="button" class="cmd-item' + (actIdx === state.cmdActiveIdx ? " active-cmd" : "") + '" onclick="runCmdItem(' + actIdx + ')">'
        + '<div class="cmd-item-left"><span class="ico-slot">' + cmds[k].icon + '</span><div class="cmd-item-text">'
        + '<span class="cmd-item-title">' + escapeHtml(cmds[k].title) + '</span>'
        + '<span class="cmd-item-sub">' + escapeHtml(cmds[k].sub) + '</span>'
        + '</div></div></button>';
    }
  }

  if (items.length === 0) {
    html = '<div style="padding:20px;text-align:center;font-size:13px;color:var(--text-muted)">Tidak ada hasil cocok.</div>';
  }

  state.cmdItems = items;
  box.innerHTML = html;
}

function onCmdKeydown(e) {
  if (e.key === "ArrowDown") {
    e.preventDefault();
    if (state.cmdItems.length) {
      state.cmdActiveIdx = (state.cmdActiveIdx + 1) % state.cmdItems.length;
      renderCmdResults(document.getElementById("cmdInput").value);
    }
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    if (state.cmdItems.length) {
      state.cmdActiveIdx = (state.cmdActiveIdx - 1 + state.cmdItems.length) % state.cmdItems.length;
      renderCmdResults(document.getElementById("cmdInput").value);
    }
  } else if (e.key === "Enter") {
    e.preventDefault();
    runCmdItem(state.cmdActiveIdx);
  }
}

function runCmdItem(idx) {
  var item = state.cmdItems[idx];
  closeCmdPalette();
  if (item && typeof item.run === "function") item.run();
}

/* ============================================================================
   9. MODE DROPDOWN, VOICE-TO-TEXT, DRAG & DROP, AUTO-CHIP LONG PASTE
   ============================================================================ */
function renderModeSelector() {
  var modes = [
    { id: "smart", name: t("modeSmartName"), desc: t("modeSmartDesc"), icon: ICONS.autoRoute },
    { id: "council", name: t("modeCouncilName"), desc: t("modeCouncilDesc"), icon: ICONS.spark },
    { id: "debate", name: t("modeDebateName"), desc: t("modeDebateDesc"), icon: ICONS.swords },
    { id: "deep", name: t("modeDeepName"), desc: t("modeDeepDesc"), icon: ICONS.layers },
    { id: "fast", name: t("modeFastName"), desc: t("modeFastDesc"), icon: ICONS.zap }
  ];
  var cur = modes[0];
  var html = "";
  for (var i = 0; i < modes.length; i++) {
    var m = modes[i];
    var act = m.id === state.mode;
    if (act) cur = m;
    html += '<button type="button" class="mode-opt' + (act ? " active" : "") + '" role="option" aria-selected="' + act + '" onclick="selectMode(\'' + m.id + '\')">'
      + '<div class="mode-opt-left">'
      +   '<span class="ico-slot" style="margin-top:2px;color:' + (act ? "var(--accent)" : "var(--text-secondary)") + '">' + m.icon + '</span>'
      +   '<div><div class="mode-opt-title">' + escapeHtml(m.name) + '</div><div class="mode-opt-desc">' + escapeHtml(m.desc) + '</div></div>'
      + '</div>'
      + (act ? '<span class="mode-check ico-slot">' + ICONS.check + '</span>' : '')
      + '</button>';
  }
  html += buildReasoningDropdownSectionHtml();
  document.getElementById("modeDropdown").innerHTML = html;
  document.getElementById("modeTriggerIcon").innerHTML = cur.icon;
  document.getElementById("modeTriggerLabel").textContent = cur.name;
  var mobIco = document.getElementById("mobileModeTriggerIcon");
  var mobLbl = document.getElementById("mobileModeTriggerLabel");
  if (mobIco) mobIco.innerHTML = cur.icon;
  if (mobLbl) mobLbl.textContent = cur.name;
  renderFastModelPicker();
}

/* Mobile sheet portal & backdrop helpers moved to /js/ui-mobile.js */

function toggleModeMenu(e) {
  e.stopPropagation();
  var dd = document.getElementById("modeDropdown");
  var isOpen = dd.classList.contains("open");
  closeAllMenus();
  if (!isOpen) {
    var anchor = (e && e.currentTarget) || document.getElementById("mobileModeTriggerBtn") || document.getElementById("modeTriggerBtn");
    portalMobileSheet(dd, { anchor: anchor, preferredWidth: 286, align: "left" });
    dd.classList.add("open");
    document.getElementById("modeTriggerBtn").setAttribute("aria-expanded", "true");
    var mmb = document.getElementById("mobileModeTriggerBtn"); if (mmb) mmb.setAttribute("aria-expanded", "true");
    showSheetBackdropIfMobile();
  }
}

function selectMode(mode) {
  state.mode = mode;
  localStorage.setItem("sm2_mode", mode);
  renderModeSelector();
  closeAllMenus();
  syncQuickPreferenceToD1();
}

function closeAllMenus() {
  if (typeof hideChatHoverTooltip === "function") hideChatHoverTooltip();
  var openCards = document.querySelectorAll(".has-open-menu");
  for (var oc = 0; oc < openCards.length; oc++) openCards[oc].classList.remove("has-open-menu");
  var md = document.getElementById("modeDropdown");
  if (md) md.classList.remove("open");
  var mt = document.getElementById("modeTriggerBtn");
  if (mt) mt.setAttribute("aria-expanded", "false");
  var sm = document.getElementById("slashMenu");
  if (sm) sm.classList.remove("open");
  var up = document.getElementById("usagePopover");
  if (up) up.classList.remove("open");
  var tmm = document.getElementById("topMoreMenu");
  if (tmm) tmm.classList.remove("open");
  var mtm = document.getElementById("mobileToolsMenu");
  if (mtm) mtm.classList.remove("open");
  closeHistoryItemMenuOnly();
  var fmd = document.getElementById("fastModelDropdown");
  if (fmd) fmd.classList.remove("open");
  var fmt = document.getElementById("fastModelTriggerBtn");
  if (fmt) fmt.setAttribute("aria-expanded", "false");
  var lmd = document.getElementById("limitModelDropdown");
  if (lmd) lmd.classList.remove("open");
  var tjm = document.getElementById("turnJumpMenu");
  if (tjm) tjm.classList.remove("open");
  var lmt = document.getElementById("limitModelTriggerBtn");
  if (lmt) lmt.setAttribute("aria-expanded", "false");
  var ld = document.getElementById("langDropdown");
  if (ld) ld.classList.remove("open");
  var ltb = document.getElementById("langTriggerBtn");
  if (ltb) ltb.setAttribute("aria-expanded", "false");
  var mmt = document.getElementById("mobileModeTriggerBtn");
  if (mmt) mmt.setAttribute("aria-expanded", "false");
  var sb = document.getElementById("sheetBackdrop");
  if (sb) { sb.classList.remove("show"); sb.classList.remove("modal-layer"); }
  restorePortaledSheets();

  var openCs = document.querySelectorAll(".cselect.open");
  for (var i = 0; i < openCs.length; i++) openCs[i].classList.remove("open");

  if (state.openTurnMenuIdx !== -1) {
    var prev = document.getElementById("turn-menu-" + state.openTurnMenuIdx);
    if (prev) prev.classList.remove("open");
    state.openTurnMenuIdx = -1;
  }
}

function toggleTurnMenu(e, idx) {
  e.stopPropagation();
  var wasSame = state.openTurnMenuIdx === idx;
  closeAllMenus();
  if (!wasSame) {
    var menu = document.getElementById("turn-menu-" + idx);
    if (menu) {
      var anchor = (e && e.currentTarget) || menu.parentNode;
      portalMobileSheet(menu, { anchor: anchor, preferredWidth: 236 });
      menu.classList.add("open");
      state.openTurnMenuIdx = idx;
      showSheetBackdropIfMobile();
    }
  }
}

/* Voice-to-Text (Free Web Speech API) */
function toggleVoiceInput() {
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    showToast(state.lang === "en" ? "Voice input is not supported in this browser." : "Input suara tidak didukung di browser ini.");
    return;
  }
  if (state.voiceListening && state.voiceRec) {
    try { state.voiceRec.stop(); } catch (_) {}
    return;
  }

  var rec = new SR();
  rec.lang = state.lang === "en" ? "en-US" : "id-ID";
  rec.interimResults = true;
  rec.continuous = false;

  var inp = document.getElementById("promptInput");
  var baseText = inp.value;
  if (baseText && !baseText.endsWith(" ")) baseText += " ";

  rec.onstart = function() {
    state.voiceListening = true;
    document.getElementById("micBtn").classList.add("recording");
    showToast(state.lang === "en" ? "Listening... speak now" : "Mendengarkan... silakan bicara");
  };
  rec.onresult = function(ev) {
    var transcript = "";
    for (var i = ev.resultIndex; i < ev.results.length; i++) {
      transcript += ev.results[i][0].transcript;
    }
    inp.value = baseText + transcript;
    autoGrow(inp);
  };
  rec.onerror = function(ev) {
    if (ev.error !== "aborted") {
      showToast(state.lang === "en" ? ("Voice error: " + ev.error) : ("Gagal menangkap suara: " + ev.error));
    }
  };
  rec.onend = function() {
    state.voiceListening = false;
    state.voiceRec = null;
    document.getElementById("micBtn").classList.remove("recording");
    inp.focus();
  };

  state.voiceRec = rec;
  try { rec.start(); } catch (_) {}
}

/* Slash Templates */
function onPromptInput(el) {
  autoGrow(el);
  updateTokenMeter();
  updateInputAutoBadge();
  saveCurrentChatDraft();
  var val = el.value;
  if (val.startsWith("/") && val.indexOf(" ") === -1 && val.indexOf("\n") === -1) {
    renderSlashMenu(val.slice(1).toLowerCase());
  } else {
    document.getElementById("slashMenu").classList.remove("open");
  }
}

function toggleSlashMenuBtn(e) {
  e.stopPropagation();
  var sm = document.getElementById("slashMenu");
  var wasOpen = sm.classList.contains("open");
  var rawTarget = e && e.currentTarget ? e.currentTarget : null;
  var fromMobileTools = Boolean(rawTarget && rawTarget.closest && rawTarget.closest("#mobileToolsMenu"));
  var anchor = (!fromMobileTools && rawTarget) ? rawTarget : (document.getElementById("mobileToolsBtn") || document.getElementById("composerBox"));
  closeAllMenus();
  if (!wasOpen) {
    renderSlashMenu("", anchor);
    showSheetBackdropIfMobile();
  }
}

function renderSlashMenu(filter, anchorEl) {
  var sm = document.getElementById("slashMenu");
  var list = (state.promptTemplates || []).filter(function(tp) {
    return !filter || tp.cmd.toLowerCase().indexOf(filter) !== -1 || tp.title.toLowerCase().indexOf(filter) !== -1;
  });
  if (list.length === 0) { sm.classList.remove("open"); return; }
  var html = '<div class="dd-section-label">Prompt Templates</div>';
  for (var i = 0; i < list.length; i++) {
    var tp = list[i];
    var origIdx = state.promptTemplates.indexOf(tp);
    html += '<button type="button" class="dd-item" onclick="applySlashTemplate(' + origIdx + ')">'
      + '<span class="slash-cmd-tag">/' + escapeHtml(tp.cmd) + '</span>'
      + '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + escapeHtml(tp.title) + '</span>'
      + '</button>';
  }
  sm.innerHTML = html;
  if (window.innerWidth <= 820) {
    var slAnchor = anchorEl || document.getElementById("composerBox") || document.getElementById("promptInput");
    portalMobileSheet(sm, { anchor: slAnchor, matchAnchorWidth: !anchorEl, preferredWidth: anchorEl ? 270 : 0, minWidth: 240, align: "left" });
  }
  sm.classList.add("open");
}

function applySlashTemplate(idx) {
  var tp = state.promptTemplates[idx];
  if (!tp) return;
  var inp = document.getElementById("promptInput");
  inp.value = tp.body;
  autoGrow(inp);
  closeAllMenus();
  inp.focus();
}

/* Auto-Chip for Pasted Screenshots & Long Text (> 2500 chars or > 60 lines) */
function handleComposerPaste(e) {
  var clip = e.clipboardData || window.clipboardData;
  if (!clip) return;

  if (clip.items && clip.items.length) {
    var imgFiles = [];
    for (var i = 0; i < clip.items.length; i++) {
      if (clip.items[i].type && clip.items[i].type.indexOf("image/") === 0) {
        var blob = clip.items[i].getAsFile();
        if (blob) imgFiles.push(blob);
      }
    }
    if (imgFiles.length > 0) {
      e.preventDefault();
      ingestFilesList(imgFiles);
      return;
    }
  }

  var pasted = clip.getData("text/plain") || "";
  var lineCount = pasted.split(/\r?\n/).length;
  if (pasted.length >= 2500 || lineCount >= 60) {
    if (state.attachedFiles.length >= 4) return;
    e.preventDefault();
    state.pasteCounter++;
    var fname = "paste_" + state.pasteCounter + ".txt";
    state.attachedFiles.push({ kind: "text", name: fname + " (" + lineCount + " baris)", size: pasted.length, content: pasted });
    renderAttachStrip();
    showToast("Teks panjang (" + lineCount + " baris) dijadikan lampiran otomatis.");
  }
}

/* Multimodal File Ingestion: Images (compressed), PDF, DOCX, and Text/Code */
async function compressImageFile(file) {
  return new Promise(function(resolve, reject) {
    var reader = new FileReader();
    reader.onerror = function() { reject(new Error("Gagal membaca gambar.")); };
    reader.onload = function() {
      var img = new Image();
      img.onerror = function() { reject(new Error("Format gambar tidak didukung.")); };
      img.onload = function() {
        var w = img.naturalWidth || img.width;
        var h = img.naturalHeight || img.height;

        var encodeAt = function(maxSide, qual) {
          var ratio = Math.min(1, maxSide / Math.max(w, h));
          var cw = Math.max(1, Math.round(w * ratio));
          var ch = Math.max(1, Math.round(h * ratio));
          var canvas = document.createElement("canvas");
          canvas.width = cw;
          canvas.height = ch;
          var ctx = canvas.getContext("2d");
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";
          ctx.drawImage(img, 0, 0, cw, ch);
          return { url: canvas.toDataURL("image/jpeg", qual), cw: cw, ch: ch };
        };

        var hd = encodeAt(1600, 0.9);
        if (hd.url.length > 460000) hd = encodeAt(1400, 0.84);
        if (hd.url.length > 460000) hd = encodeAt(1200, 0.78);

        var th = encodeAt(400, 0.82);
        if (th.url.length > 70000) th = encodeAt(320, 0.74);

        var imageId = "img_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);
        state.hdImageCache[imageId] = hd.url;
        resolve({ imageId: imageId, dataUrl: hd.url, thumb: th.url, width: hd.cw, height: hd.ch });
      };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  });
}

async function extractPdfText(file) {
  if (typeof window.pdfjsLib === "undefined") {
    throw new Error("Library PDF.js belum termuat. Periksa koneksi internet lalu muat ulang.");
  }
  window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";
  var buf = await file.arrayBuffer();
  var pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
  var maxPages = Math.min(pdf.numPages, 120);
  var out = [];
  for (var p = 1; p <= maxPages; p++) {
    var page = await pdf.getPage(p);
    var tc = await page.getTextContent();
    var line = tc.items.map(function(it) { return it.str; }).join(" ").replace(/\s+/g, " ").trim();
    if (line) out.push("[Halaman " + p + "]\n" + line);
    if (out.join("\n\n").length > 55000) break;
  }
  var full = out.join("\n\n").slice(0, 60000);
  if (!full.trim()) throw new Error("PDF tidak berisi teks yang bisa diekstrak (mungkin hasil scan gambar).");
  return { text: full, pages: pdf.numPages };
}

async function extractDocxText(file) {
  if (typeof window.mammoth === "undefined") {
    throw new Error("Library Mammoth.js belum termuat. Periksa koneksi internet lalu muat ulang.");
  }
  var buf = await file.arrayBuffer();
  var res = await window.mammoth.extractRawText({ arrayBuffer: buf });
  var text = String(res.value || "").trim().slice(0, 60000);
  if (!text) throw new Error("Dokumen DOCX kosong atau tidak terbaca.");
  return text;
}

async function ingestFilesList(fileList) {
  var files = Array.from(fileList || []);
  for (var i = 0; i < files.length; i++) {
    var file = files[i];
    if (state.attachedFiles.length >= 4) {
      showToast("Maksimal 4 lampiran per prompt.");
      break;
    }
    var fname = file.name || ("screenshot_" + Date.now() + ".jpg");
    var lower = fname.toLowerCase();

    try {
      if (typeof ingestExtendedMediaFile === "function" && await ingestExtendedMediaFile(file)) { continue; }
      if ((file.type && file.type.indexOf("image/") === 0) || /\.(png|jpe?g|webp)$/i.test(lower)) {
        if (file.size > 25 * 1024 * 1024) {
          showToast("Gambar " + fname + " melebihi 25 MB.");
          continue;
        }
        showToast("Mengompresi gambar " + fname + "...");
        var imgRes = await compressImageFile(file);
        state.attachedFiles.push({
          kind: "image",
          imageId: imgRes.imageId,
          name: fname,
          size: imgRes.dataUrl.length,
          dataUrl: imgRes.dataUrl,
          thumb: imgRes.thumb,
          content: ""
        });
        renderAttachStrip();
      } else if (lower.endsWith(".pdf") || file.type === "application/pdf") {
        if (file.size > 100 * 1024 * 1024) {
          showToast("PDF " + fname + " melebihi 100 MB.");
          continue;
        }
        showToast("Mengekstrak teks PDF " + fname + "...");
        var pdfRes = await extractPdfText(file);
        state.attachedFiles.push({
          kind: "pdf",
          name: fname + " (" + pdfRes.pages + " hal)",
          size: pdfRes.text.length,
          content: pdfRes.text
        });
        renderAttachStrip();
        showToast("PDF siap (" + pdfRes.pages + " halaman).");
      } else if (lower.endsWith(".docx")) {
        if (file.size > 100 * 1024 * 1024) {
          showToast("DOCX " + fname + " melebihi 100 MB.");
          continue;
        }
        showToast("Membaca DOCX " + fname + "...");
        var docText = await extractDocxText(file);
        state.attachedFiles.push({
          kind: "docx",
          name: fname,
          size: docText.length,
          content: docText
        });
        renderAttachStrip();
        showToast("DOCX siap dianalisis.");
      } else {
        if (file.size > 5 * 1024 * 1024) {
          showToast("File teks " + fname + " melebihi 5 MB.");
          continue;
        }
        var txtContent = (await file.text()).slice(0, 60000);
        state.attachedFiles.push({
          kind: "text",
          name: fname,
          size: file.size,
          content: txtContent
        });
        renderAttachStrip();
      }
    } catch (err) {
      showToast(err.message || ("Gagal memproses " + fname));
    }
  }
}

function handleAttachFiles(ev) {
  ingestFilesList(ev.target.files);
  ev.target.value = "";
}

function setupDragAndDrop() {
  var col = document.querySelector(".chat-column");
  var overlay = document.getElementById("dropOverlay");
  if (!col || !overlay) return;
  var dragDepth = 0;

  col.addEventListener("dragenter", function(e) {
    if (e.dataTransfer && Array.from(e.dataTransfer.types || []).indexOf("Files") !== -1) {
      e.preventDefault();
      dragDepth++;
      overlay.classList.add("active");
    }
  });
  col.addEventListener("dragover", function(e) {
    if (e.dataTransfer && Array.from(e.dataTransfer.types || []).indexOf("Files") !== -1) {
      e.preventDefault();
    }
  });
  col.addEventListener("dragleave", function() {
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) overlay.classList.remove("active");
  });
  col.addEventListener("drop", function(e) {
    e.preventDefault();
    dragDepth = 0;
    overlay.classList.remove("active");
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      ingestFilesList(e.dataTransfer.files);
    }
  });
}

function removeAttachment(e, idx) {
  if (e) e.stopPropagation();
  var att = state.attachedFiles[idx];
  if (!att) return;
  var detailStr = (att.name || "Lampiran") + (att.size ? (" (" + formatFileSize(att.size) + ")") : "");
  openConfirmModal(
    t("confirmDelAttachTitle"),
    t("confirmDelAttachMsg"),
    t("ttsPackDeleteBtn"),
    function() {
      var curIdx = state.attachedFiles.indexOf(att);
      if (curIdx !== -1) state.attachedFiles.splice(curIdx, 1);
      else if (idx >= 0 && idx < state.attachedFiles.length) state.attachedFiles.splice(idx, 1);
      renderAttachStrip();
      updateTokenMeter();
      updateInputAutoBadge();
    },
    { tone: "danger", detail: detailStr }
  );
}

function openImageLightbox(src, title, isHd) {
  state.lightboxCurrentSrc = src || "";
  state.lightboxCurrentName = title || "solarmind_image.jpg";
  document.getElementById("attachPreviewTitle").textContent = title || "Pratinjau Gambar";
  var img = document.getElementById("attachPreviewImg");
  var pre = document.getElementById("attachPreviewCode");
  var loadEl = document.getElementById("attachPreviewLoading");
  var badge = document.getElementById("attachPreviewBadge");
  var dlBtn = document.getElementById("attachPreviewDlBtn");
  if (loadEl) loadEl.style.display = "none";
  if (badge) badge.style.display = isHd ? "inline-flex" : "none";
  if (dlBtn) dlBtn.style.display = src ? "inline-flex" : "none";
  img.src = src;
  img.style.display = "block";
  pre.style.display = "none";
  document.getElementById("attachPreviewModal").classList.add("open");
}

async function openTurnImageLightbox(imageId, fallbackThumb, title) {
  var id = String(imageId || "").trim();
  if (id && state.hdImageCache[id]) {
    openImageLightbox(state.hdImageCache[id], title, true);
    return;
  }
  openImageLightbox(fallbackThumb || "", title, false);
  if (!id || !state.serverStatus.dbConfigured) return;

  var loadEl = document.getElementById("attachPreviewLoading");
  if (loadEl) loadEl.style.display = "flex";
  try {
    var r = await fetch("/api/images/" + encodeURIComponent(id), { headers: apiHeaders() });
    if (r.ok) {
      var d = await r.json();
      if (d && d.dataUrl) {
        state.hdImageCache[id] = d.dataUrl;
        if (document.getElementById("attachPreviewModal").classList.contains("open")) {
          openImageLightbox(d.dataUrl, title, true);
        }
      }
    }
  } catch (_) {}
  if (loadEl) loadEl.style.display = "none";
}

function downloadLightboxImage() {
  if (!state.lightboxCurrentSrc) return;
  var a = document.createElement("a");
  a.href = state.lightboxCurrentSrc;
  a.download = (state.lightboxCurrentName || "solarmind_image.jpg").replace(/[^a-zA-Z0-9._-]/g, "_");
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function previewAttachment(idx) {
  var f = state.attachedFiles[idx];
  if (!f) return;
  if (f.kind === "image" && f.dataUrl) {
    openImageLightbox(f.dataUrl, f.name, true);
    return;
  }
  document.getElementById("attachPreviewTitle").textContent = f.name;
  var img = document.getElementById("attachPreviewImg");
  var pre = document.getElementById("attachPreviewCode");
  img.style.display = "none";
  img.src = "";
  pre.style.display = "block";
  pre.textContent = f.content || "";
  document.getElementById("attachPreviewModal").classList.add("open");
}

function closeAttachPreview() {
  document.getElementById("attachPreviewModal").classList.remove("open");
  var img = document.getElementById("attachPreviewImg");
  if (img) { img.src = ""; img.style.display = "none"; }
  var loadEl = document.getElementById("attachPreviewLoading");
  if (loadEl) loadEl.style.display = "none";
  var dlBtn = document.getElementById("attachPreviewDlBtn");
  if (dlBtn) dlBtn.style.display = "none";
}

function renderAttachStrip() {
  var strip = document.getElementById("attachStrip");
  if (!state.attachedFiles.length) {
    strip.style.display = "none";
    strip.innerHTML = "";
    updateTokenMeter();
    updateInputAutoBadge();
    return;
  }
  strip.style.display = "flex";
  var html = "";
  for (var i = 0; i < state.attachedFiles.length; i++) {
    var f = state.attachedFiles[i];
    if (f.kind === "image" && (f.thumb || f.dataUrl)) {
      html += '<span class="attach-chip img-chip" onclick="previewAttachment(' + i + ')" title="Klik untuk perbesar gambar">'
        + '<img class="attach-thumb" src="' + (f.thumb || f.dataUrl) + '" alt="" />'
        + '<span>' + escapeHtml(f.name) + '</span>'
        + '<button type="button" onclick="removeAttachment(event,' + i + ')" aria-label="Hapus">' + ICONS.close + '</button>'
        + '</span>';
    } else {
      html += '<span class="attach-chip" onclick="previewAttachment(' + i + ')" title="Klik untuk pratinjau">'
        + (f.kind === "url" ? ICONS.globe : ICONS.fileText)
        + '<span>' + escapeHtml(f.name) + '</span>'
        + '<button type="button" onclick="removeAttachment(event,' + i + ')" aria-label="Hapus">' + ICONS.close + '</button>'
        + '</span>';
    }
  }
  strip.innerHTML = html;
  updateTokenMeter();
  updateInputAutoBadge();
}

/* ============================================================================
   10. SMART SCROLL-TO-BOTTOM & RESIZABLE SPLIT-SCREEN PREVIEW
   ============================================================================ */
var _chatScrollRaf = 0;
var _lastScrollBtnShow = null;
var _lastRailKey = "";
var _autoStickToBottom = true;
var _programmaticScrollUntil = 0;

function runChatScrollSync() {
  _chatScrollRaf = 0;
  var sc = document.getElementById("chatScroll");
  var btn = document.getElementById("scrollBottomBtn");
  if (!sc || !btn) return;
  var distFromBottom = sc.scrollHeight - sc.scrollTop - sc.clientHeight;
  if (Date.now() > _programmaticScrollUntil) {
    _autoStickToBottom = distFromBottom < 140;
  }
  var wantShow = distFromBottom > 180;
  if (_lastScrollBtnShow !== wantShow) {
    _lastScrollBtnShow = wantShow;
    btn.classList.toggle("show", wantShow);
  }

  var rail = document.getElementById("turnRail");
  if (rail && rail.classList.contains("has-turns")) {
    var thread = document.getElementById("chatThread");
    var total = thread ? thread.children.length : 0;
    if (total >= 2) {
      var viewTop = sc.scrollTop + 90;
      var activeIdx = 0;
      for (var i = 0; i < total; i++) {
        if (thread.children[i].offsetTop <= viewTop) activeIdx = i;
        else break;
      }
      if (distFromBottom < 40) activeIdx = total - 1;
      var rKey = activeIdx + "/" + total;
      if (_lastRailKey !== rKey) {
        _lastRailKey = rKey;
        syncTurnRailUI(activeIdx, total);
      }
    }
  }
}

function onChatScroll() {
  if (_chatScrollRaf) return;
  _chatScrollRaf = requestAnimationFrame(runChatScrollSync);
}

function isUserNearBottom() {
  var sc = document.getElementById("chatScroll");
  if (!sc) return true;
  return (sc.scrollHeight - sc.scrollTop - sc.clientHeight) < 160;
}

function scrollToBottom(smooth, settle) {
  var sc = document.getElementById("chatScroll");
  if (!sc) return;
  _autoStickToBottom = true;
  _programmaticScrollUntil = Date.now() + (smooth ? 420 : 180);
  if (smooth) {
    sc.scrollTo({ top: sc.scrollHeight, behavior: "smooth" });
  } else {
    sc.scrollTop = sc.scrollHeight;
  }
  if (settle) {
    var snap = function() {
      if (!_autoStickToBottom) return;
      var s = document.getElementById("chatScroll");
      if (!s) return;
      _programmaticScrollUntil = Date.now() + 140;
      s.scrollTop = s.scrollHeight;
      onChatScroll();
    };
    requestAnimationFrame(function() {
      snap();
      requestAnimationFrame(snap);
    });
    setTimeout(snap, 70);
  } else {
    onChatScroll();
  }
}

function getDomainFromUrl(rawUrl) {
  try {
    var u = new URL(rawUrl);
    return u.hostname.replace(/^www\./i, "");
  } catch (_) {
    return "";
  }
}

function toggleTurnSources(btn) {
  if (!btn) return;
  var wrap = btn.closest(".turn-sources-wrap");
  if (!wrap) return;
  var expanded = wrap.classList.toggle("is-expanded");
  btn.setAttribute("aria-expanded", expanded ? "true" : "false");
}

function renderTurnSourcesHtml(sources) {
  if (!Array.isArray(sources) || sources.length === 0) return "";
  var valid = [];
  for (var v = 0; v < sources.length; v++) {
    if (sources[v] && sources[v].url) valid.push(sources[v]);
  }
  if (valid.length === 0) return "";

  var favStackHtml = "";
  var pillsHtml = "";
  for (var i = 0; i < valid.length; i++) {
    var s = valid[i];
    var dom = getDomainFromUrl(s.url);
    var favUrl = dom ? ("https://www.google.com/s2/favicons?domain=" + encodeURIComponent(dom) + "&sz=32") : "";
    var favHtml = favUrl
      ? ('<img class="source-favicon" src="' + favUrl + '" alt="" loading="lazy" onerror="this.style.display=\'none\';if(this.nextElementSibling)this.nextElementSibling.style.display=\'inline-flex\';" /><span class="source-favicon-fallback" style="display:none">' + ICONS.globe + '</span>')
      : ('<span class="source-favicon-fallback">' + ICONS.globe + '</span>');

    if (i < 5) {
      favStackHtml += '<span class="sources-fav-dot" title="' + escapeHtml(dom || s.title || s.url) + '">' + favHtml + '</span>';
    }
    pillsHtml += '<a class="source-pill" href="' + escapeHtml(s.url) + '" target="_blank" rel="noopener noreferrer" title="' + escapeHtml(s.url) + '">'
      + favHtml
      + '<span>' + escapeHtml(s.title || dom || s.url) + '</span>'
      + '</a>';
  }

  var chevPair = '<svg class="ico ico-sm sources-chev-pair" viewBox="0 0 24 24" aria-hidden="true"><polyline points="7 10 12 5 17 10"/><polyline points="7 14 12 19 17 14"/></svg>';
  var countTxt = valid.length + " " + (state.lang === "en" ? (valid.length === 1 ? "source" : "sources") : "sumber");

  return (
    '<div class="turn-sources-wrap">'
    + '<button type="button" class="turn-sources-toggle" onclick="toggleTurnSources(this)" aria-expanded="false" aria-label="' + escapeHtml(t("webSourcesLabel")) + '">'
    +   '<span class="sources-fav-stack" aria-hidden="true">' + favStackHtml + '</span>'
    +   '<span class="sources-toggle-meta">' + escapeHtml(countTxt) + '</span>'
    +   '<span class="sources-toggle-chev" aria-hidden="true">' + chevPair + '</span>'
    + '</button>'
    + '<div class="turn-sources-bar">'
    +   '<span class="sources-label">' + ICONS.globe + '<span>' + escapeHtml(t("webSourcesLabel")) + '</span></span>'
    +   pillsHtml
    + '</div>'
    + '</div>'
  );
}

/* setupSplitResizer() moved to /js/ui-desktop.js */

/* ============================================================================
   11. CLOUDFLARE D1 SYNC, DATE-GROUPED HISTORY, RENAME & 5s UNDO DELETE
   ============================================================================ */
function apiHeaders() {
  var h = { "Content-Type": "application/json" };
  if (state.authToken) h["Authorization"] = "Bearer " + state.authToken;
  return h;
}

function getActiveChat() {
  for (var i = 0; i < state.chats.length; i++) {
    if (state.chats[i].id === state.activeChatId) return state.chats[i];
  }
  return null;
}

async function loadFromStorage() {
  if (!state.serverStatus.dbConfigured) {
    state.chats = loadLocalChats();
    renderHistory();
    renderChat();
    return;
  }
  await hydrateWorkspaceFromLocalCache();
  if (!navigator.onLine) return;
  try {
    await flushPendingSyncQueue();
    var [chatsRes, cfgRes, umRes] = await Promise.all([
      fetch("/api/chats", { headers: apiHeaders() }),
      fetch("/api/settings", { headers: apiHeaders() }),
      fetch("/api/user-memory", { headers: apiHeaders() })
    ]);
    if (chatsRes.ok) {
      var cd = await chatsRes.json();
      var cachedById = {};
      for (var ci = 0; ci < state.chats.length; ci++) cachedById[state.chats[ci].id] = state.chats[ci];
      state.chats = (cd.chats || []).map(function(c) {
        var prev = cachedById[c.id];
        if (prev && prev.loaded && Number(prev.updatedAt || 0) >= Number(c.updatedAt || 0)) {
          prev.title = c.title;
          prev.pinned = Boolean(c.pinned);
          prev.folder = c.folder || "";
          prev.memorySummary = c.memorySummary || "";
          prev.memoryUptoTurn = Number(c.memoryUptoTurn) || 0;
          return prev;
        }
        return {
          id: c.id, title: c.title, pinned: Boolean(c.pinned), folder: c.folder || "",
          memorySummary: c.memorySummary || "", memoryUptoTurn: Number(c.memoryUptoTurn) || 0,
          createdAt: c.createdAt, updatedAt: c.updatedAt, turns: [], loaded: false
        };
      });
      state.lastCloudSyncAt = Date.now();
      saveChatIndexToLocalCache();
    }
    if (umRes && umRes.ok) {
      var umd = await umRes.json();
      if (Array.isArray(umd.memories)) {
        state.userMemories = umd.memories;
        localStorage.setItem("sm64_user_mem", JSON.stringify(state.userMemories));
      }
    }
    if (cfgRes.ok) {
      var sd = await cfgRes.json();
      if (sd.settings) {
        var cfg = sd.settings;
        if (Array.isArray(cfg.workers) && cfg.workers.length >= 3) state.workers = sanitizeWorkerList(cfg.workers);
        if (cfg.synthProv) state.synthProv = VALID_PROVIDERS.indexOf(cfg.synthProv) !== -1 ? cfg.synthProv : "auto";
        if (cfg.synthModel) state.synthModel = cfg.synthModel;
        if (typeof cfg.systemPrompt === "string") state.systemPrompt = cfg.systemPrompt;
        if (cfg.surfaceStyle && ["solid", "glass", "oled", "nordic", "aurora", "studio"].indexOf(cfg.surfaceStyle) !== -1) { state.surfaceStyle = cfg.surfaceStyle; }
        if (typeof cfg.glassBlur === "number" && Number.isFinite(cfg.glassBlur)) { state.glassBlur = Math.max(6, Math.min(24, Math.round(cfg.glassBlur))); }
        if (typeof cfg.glassMesh === "boolean") { state.glassMesh = cfg.glassMesh; }
        if (typeof cfg.reduceTransparency === "boolean") { state.reduceTransparency = cfg.reduceTransparency; }
        if (typeof applySurfaceStyle === "function") applySurfaceStyle();
        if (cfg.theme === "light" || cfg.theme === "dark") { state.theme = cfg.theme; applyTheme(); }
        if (cfg.lang && LANG_PACK_CODES.indexOf(cfg.lang) !== -1) {
          applyLangSelection(cfg.lang, false);
        }
        if (cfg.fastProv) { state.fastProv = cfg.fastProv; localStorage.setItem("sm64_fast_prov", cfg.fastProv); }
        if (cfg.fastModel) { state.fastModel = cfg.fastModel; localStorage.setItem("sm64_fast_model", cfg.fastModel); }
        if (typeof cfg.autoRemember === "boolean") { state.autoRemember = cfg.autoRemember; localStorage.setItem("sm64_auto_mem", cfg.autoRemember ? "1" : "0"); }
        if (cfg.mode) { state.mode = cfg.mode; renderModeSelector(); }
        if (cfg.themeColors && /^#[0-9a-fA-F]{6}$/.test(cfg.themeColors.primary)) {
          state.themeColors = cfg.themeColors;
          applyThemeColors();
        }
        if (cfg.personalization && typeof cfg.personalization === "object") {
          state.personalization = Object.assign(state.personalization, cfg.personalization);
          localStorage.setItem("sm4_person", JSON.stringify(state.personalization));
        }
        if (Array.isArray(cfg.customPresets)) {
          state.customPresets = cfg.customPresets;
          localStorage.setItem("sm4_presets", JSON.stringify(state.customPresets));
        }
        if (Array.isArray(cfg.promptTemplates) && cfg.promptTemplates.length > 0) {
          state.promptTemplates = cfg.promptTemplates;
          localStorage.setItem("sm4_templates", JSON.stringify(state.promptTemplates));
        }
        if (cfg.reasoningEffort && ["low", "medium", "high", "ultra"].indexOf(cfg.reasoningEffort) !== -1) { state.reasoningEffort = cfg.reasoningEffort; localStorage.setItem("sm7_reasoning", cfg.reasoningEffort); }
        if (typeof cfg.temperature === "number" && Number.isFinite(cfg.temperature)) {
          state.temperature = Math.max(0, Math.min(1, Math.round(cfg.temperature * 10) / 10));
          localStorage.setItem("sm52_temp", String(state.temperature));
        }
        if (typeof cfg.uiScale === "number") {
          state.uiScale = Math.max(90, Math.min(120, cfg.uiScale));
          applyUiScaleAndDensity();
        }
        if (cfg.uiDensity === "compact" || cfg.uiDensity === "comfortable") {
          state.uiDensity = cfg.uiDensity;
          applyUiScaleAndDensity();
        }
        if (Array.isArray(cfg.folders)) {
          state.folders = cfg.folders;
          localStorage.setItem("sm51_folders", JSON.stringify(state.folders));
        }
      }
    }
  } catch (_) {}

  applyI18n();
  renderHistory();
  renderChat();
}

async function syncQuickPreferenceToD1() {
  if (!state.serverStatus.dbConfigured) return;
  try {
    await fetch("/api/settings", {
      method: "PUT",
      headers: apiHeaders(),
      body: JSON.stringify(buildSettingsPayload())
    });
  } catch (_) {}
}

function buildSettingsPayload() {
  return {
    workers: state.workers,
    synthProv: state.synthProv,
    synthModel: state.synthModel,
    systemPrompt: state.systemPrompt,
    temperature: state.temperature,
    reasoningEffort: state.reasoningEffort,
    theme: state.theme,
    surfaceStyle: state.surfaceStyle,
    glassBlur: state.glassBlur,
    glassMesh: state.glassMesh,
    reduceTransparency: state.reduceTransparency,
    lang: state.lang,
    mode: state.mode,
    fastProv: state.fastProv,
    fastModel: state.fastModel,
    autoRemember: state.autoRemember,
    uiScale: state.uiScale,
    uiDensity: state.uiDensity,
    folders: state.folders,
    themeColors: state.themeColors,
    personalization: state.personalization,
    customPresets: state.customPresets,
    promptTemplates: state.promptTemplates
  };
}

function enqueuePendingTurnSync(chatId, payloadObj) {
  try {
    var q = loadJson("sm64_pending_sync", []);
    if (!Array.isArray(q)) q = [];
    q = q.filter(function(item) {
      return !(item.chatId === chatId && item.payload && item.payload.turnIndex === payloadObj.turnIndex);
    });
    var lite = Object.assign({}, payloadObj);
    delete lite.imagesData;
    q.push({ chatId: chatId, payload: lite, queuedAt: Date.now() });
    if (q.length > 20) q.shift();
    localStorage.setItem("sm64_pending_sync", JSON.stringify(q));
  } catch (_) {}
}

async function flushPendingSyncQueue() {
  if (!state.serverStatus.dbConfigured) return;
  var q = loadJson("sm64_pending_sync", []);
  if (!Array.isArray(q) || q.length === 0) return;
  var remaining = [];
  for (var i = 0; i < q.length; i++) {
    try {
      var r = await fetch("/api/chats/" + encodeURIComponent(q[i].chatId) + "/turn", {
        method: "PUT",
        headers: apiHeaders(),
        body: JSON.stringify(q[i].payload)
      });
      if (!r.ok) remaining.push(q[i]);
    } catch (_) {
      remaining.push(q[i]);
    }
  }
  if (remaining.length === 0) localStorage.removeItem("sm64_pending_sync");
  else localStorage.setItem("sm64_pending_sync", JSON.stringify(remaining));
}

async function persistTurnToDb(chat, turnIdx, truncateAfter, imagesDataList) {
  if (!state.serverStatus.dbConfigured) {
    saveLocalChatsFallback();
    return true;
  }
  var tn = chat.turns[turnIdx];
  if (!tn) return false;
  var payload = {
    title: chat.title,
    pinned: Boolean(chat.pinned),
    folder: chat.folder || "",
    memorySummary: chat.memorySummary || "",
    memoryUptoTurn: Number(chat.memoryUptoTurn) || 0,
    turnIndex: turnIdx,
    turn: tn,
    truncateAfter: Boolean(truncateAfter),
    imagesData: Array.isArray(imagesDataList) ? imagesDataList : []
  };

  for (var attempt = 0; attempt < 2; attempt++) {
    try {
      var resp = await fetch("/api/chats/" + encodeURIComponent(chat.id) + "/turn", {
        method: "PUT",
        headers: apiHeaders(),
        body: JSON.stringify(payload)
      });
      if (resp.ok) {
        var d = await resp.json().catch(function() { return {}; });
        if (d.updatedAt) chat.updatedAt = d.updatedAt;
        saveSingleChatToLocalCache(chat);
        saveChatIndexToLocalCache();
        return true;
      }
      if (resp.status >= 400 && resp.status < 500) break;
    } catch (_) {}
    await new Promise(function(res) { setTimeout(res, 700); });
  }

  enqueuePendingTurnSync(chat.id, payload);
  showToast("Gagal sinkronisasi ke cloud D1 — disimpan sementara di antrean lokal.");
  return false;
}

function createNewChat() {
  if (state.ttsState && state.ttsState.status !== "idle") stopSpeech();
  if (state.isBusy) stopGeneration();
  closePreviewPane();
  state.activeChatId = null;
  state.editingTurnIdx = -1;
  navigateTo("chat");
  renderHistory();
  renderChat();
  restoreCurrentChatDraft();
  document.getElementById("promptInput").focus();
}

async function openChatById(chatId) {
  var idx = state.chats.findIndex(function(x) { return x.id === chatId; });
  if (idx !== -1) {
    await selectChatByIndex(idx);
    return;
  }
  if (!state.serverStatus.dbConfigured) return;
  if (state.activeChatId !== chatId && state.ttsState && state.ttsState.status !== "idle") {
    stopSpeech();
  }
  var reqSeq = ++state.chatLoadSeq;
  state.activeChatId = chatId;
  state.editingTurnIdx = -1;
  state.loadingChat = true;
  navigateTo("chat");
  renderChat();
  try {
    var r = await fetch("/api/chats/" + encodeURIComponent(chatId), { headers: apiHeaders() });
    if (reqSeq !== state.chatLoadSeq) return;
    if (r.ok) {
      var d = await r.json();
      if (d.chat) {
        d.chat.loaded = true;
        d.chat._loadedAt = Date.now();
        state.chats.unshift(d.chat);
      }
    }
  } catch (_) {}
  if (reqSeq !== state.chatLoadSeq) return;
  state.loadingChat = false;
  renderHistory();
  updateTopbarTitle();
  renderChat();
  requestAnimationFrame(function() { scrollToBottom(false); setTimeout(function() { scrollToBottom(false); }, 60); });
  restoreCurrentChatDraft();
}

async function selectChatByIndex(idx, forceReload) {
  var chat = state.chats[idx];
  if (!chat) return;
  if (state.activeChatId !== chat.id && state.ttsState && state.ttsState.status !== "idle") {
    stopSpeech();
  }
  var reqSeq = ++state.chatLoadSeq;
  state.activeChatId = chat.id;
  state.editingTurnIdx = -1;
  navigateTo("chat");
  renderHistory();

  if (state.serverStatus.dbConfigured && !chat.loaded && !forceReload) {
    var cachedChat = await loadSingleChatFromLocalCache(chat.id);
    if (cachedChat && Array.isArray(cachedChat.turns) && Number(cachedChat.updatedAt || 0) >= Number(chat.updatedAt || 0)) {
      chat.turns = cachedChat.turns;
      chat.loaded = true;
      chat._loadedAt = Date.now();
    }
  }
  var isStale = Boolean(chat._loadedAt && (Date.now() - chat._loadedAt) > 90000);
  if (state.serverStatus.dbConfigured && navigator.onLine && (!chat.loaded || forceReload || (isStale && !state.isBusy))) {
    var showSkel = !chat.loaded;
    if (showSkel) {
      state.loadingChat = true;
      renderChat();
    }
    try {
      var r = await fetch("/api/chats/" + encodeURIComponent(chat.id), { headers: apiHeaders() });
      if (reqSeq !== state.chatLoadSeq) return;
      if (r.ok) {
        var d = await r.json();
        if (d.chat) {
          chat.turns = d.chat.turns || [];
          chat.title = d.chat.title || chat.title;
          chat.pinned = Boolean(d.chat.pinned);
          chat.folder = d.chat.folder || "";
          chat.memorySummary = d.chat.memorySummary || "";
          chat.memoryUptoTurn = Number(d.chat.memoryUptoTurn) || 0;
          chat.updatedAt = d.chat.updatedAt || chat.updatedAt;
          chat.loaded = true;
          chat._loadedAt = Date.now();
          saveSingleChatToLocalCache(chat);
        }
      }
    } catch (_) {}
    if (reqSeq !== state.chatLoadSeq) return;
    state.loadingChat = false;
  }
  updateTopbarTitle();
  renderChat();
  requestAnimationFrame(function() { scrollToBottom(false); setTimeout(function() { scrollToBottom(false); }, 60); });
  restoreCurrentChatDraft();
}

async function syncFromCloudNow(showFeedback) {
  if (!state.serverStatus.dbConfigured) {
    if (showFeedback) showToast("Mode Lokal Browser (Cloudflare D1 belum di-bind).");
    return;
  }
  if (state.syncInFlight || state.isBusy) return;
  state.syncInFlight = true;
  var dbBtn = document.getElementById("dbIconStatus");
  if (dbBtn) dbBtn.classList.add("syncing");

  try {
    await flushPendingSyncQueue();
    var [chatsRes, umRes] = await Promise.all([
      fetch("/api/chats", { headers: apiHeaders() }),
      fetch("/api/user-memory", { headers: apiHeaders() })
    ]);
    var activeNeedsReload = false;
    if (chatsRes.ok) {
      var cd = await chatsRes.json();
      var serverList = cd.chats || [];
      var existingMap = {};
      for (var i = 0; i < state.chats.length; i++) existingMap[state.chats[i].id] = state.chats[i];

      var merged = [];
      for (var j = 0; j < serverList.length; j++) {
        var sc = serverList[j];
        var old = existingMap[sc.id];
        if (old && old.loaded && Number(sc.updatedAt) <= Number(old.updatedAt || 0)) {
          old.title = sc.title;
          old.pinned = Boolean(sc.pinned);
          old.folder = sc.folder || "";
          old.memorySummary = sc.memorySummary || "";
          old.memoryUptoTurn = Number(sc.memoryUptoTurn) || 0;
          merged.push(old);
        } else {
          if (sc.id === state.activeChatId) activeNeedsReload = true;
          merged.push({
            id: sc.id, title: sc.title, pinned: Boolean(sc.pinned), folder: sc.folder || "",
            memorySummary: sc.memorySummary || "", memoryUptoTurn: Number(sc.memoryUptoTurn) || 0,
            createdAt: sc.createdAt, updatedAt: sc.updatedAt, turns: [], loaded: false
          });
        }
      }
      state.chats = merged;
      state.lastCloudSyncAt = Date.now();
      renderHistory();
    }
    if (umRes && umRes.ok) {
      var umd = await umRes.json();
      if (Array.isArray(umd.memories)) {
        state.userMemories = umd.memories;
        localStorage.setItem("sm64_user_mem", JSON.stringify(state.userMemories));
        if (state.view === "settings") renderUserMemoriesList();
      }
    }
    if (activeNeedsReload && state.activeChatId) {
      var aIdx = state.chats.findIndex(function(x) { return x.id === state.activeChatId; });
      if (aIdx !== -1) await selectChatByIndex(aIdx, true);
    }
    if (showFeedback) showToast("Sinkronisasi cloud D1 selesai!");
  } catch (_) {
    if (showFeedback) showToast("Gagal menyinkronkan dengan cloud D1.");
  }

  state.syncInFlight = false;
  if (dbBtn) dbBtn.classList.remove("syncing");
}

function closeHistoryItemMenuOnly() {
  var him = document.getElementById("historyItemMenu");
  if (him) {
    him.classList.remove("open");
    him.style.top = "";
    him.style.left = "";
  }
  state.openHistoryMenuChatId = null;
  var openRows = document.querySelectorAll(".history-item.menu-open");
  for (var i = 0; i < openRows.length; i++) openRows[i].classList.remove("menu-open");
}

function openHistoryItemMenu(e, idx) {
  if (e) e.stopPropagation();
  hideChatHoverTooltip();
  var chat = state.chats[idx];
  var menu = document.getElementById("historyItemMenu");
  if (!chat || !menu) return;

  var triggerBtn = e && e.currentTarget ? e.currentTarget : null;
  var wasSame = state.openHistoryMenuChatId === chat.id && menu.classList.contains("open");
  closeAllMenus();
  if (wasSame) return;

  state.openHistoryMenuChatId = chat.id;
  var rowEl = triggerBtn && triggerBtn.closest ? triggerBtn.closest(".history-item") : null;
  if (rowEl) rowEl.classList.add("menu-open");

  menu.innerHTML =
    '<div class="him-full-title">' + escapeHtml(chat.title) + '</div>'
    + '<button type="button" class="dd-item" onclick="togglePinChat(event,' + idx + ');closeAllMenus()">' + (chat.pinned ? ICONS.starFill : ICONS.star) + '<span>' + (chat.pinned ? "Lepas Sematan" : "Sematkan (Pin)") + '</span></button>'
    + '<button type="button" class="dd-item" onclick="openRenameChat(event,' + idx + ')">' + ICONS.edit + '<span>' + escapeHtml(t("renameChatTitle")) + '</span></button>'
    + '<button type="button" class="dd-item" onclick="openFolderModal(event,' + idx + ')">' + ICONS.folder + '<span>Folder: ' + escapeHtml(chat.folder || "Tanpa Folder") + '</span></button>'
    + '<div class="dd-divider"></div>'
    + '<button type="button" class="dd-item" style="color:var(--err-text)" onclick="deleteChatByIndex(event,' + idx + ');closeAllMenus()">' + ICONS.trash + '<span>' + escapeHtml(t("deleteChatConfirm")) + '</span></button>';

  if (window.innerWidth <= 820) portalMobileSheet(menu, { anchor: triggerBtn || rowEl, preferredWidth: 244 });
  menu.style.top = "0px";
  menu.style.left = "0px";
  menu.classList.add("open");

  // Adaptive positioning relative to the clicked chat room item on BOTH Desktop & Mobile!
  var anchor = triggerBtn || rowEl;
  if (anchor) {
    if (window.innerWidth > 820) positionDesktopHistoryMenu(menu, anchor);
    else positionMobileHistoryMenu(menu, anchor);
  }
}

function openRenameChat(e, idx) {
  startInlineSidebarRename(e, idx);
}

function openRenameCurrentChat() {
  startTopbarInlineRename();
}

function closeRenameModal() {
  document.getElementById("renameModal").classList.remove("open");
  state.renameTargetId = null;
}

async function commitRenameChat() {
  var newTitle = (document.getElementById("renameInput").value || "").trim();
  if (!newTitle || !state.renameTargetId) { closeRenameModal(); return; }

  var target = state.chats.find(function(c) { return c.id === state.renameTargetId; });
  if (!target) { closeRenameModal(); return; }

  target.title = newTitle.slice(0, 120);
  target.updatedAt = Date.now();
  closeRenameModal();
  renderHistory();
  updateTopbarTitle();

  if (state.serverStatus.dbConfigured) {
    try {
      await fetch("/api/chats/" + encodeURIComponent(target.id), {
        method: "PATCH",
        headers: apiHeaders(),
        body: JSON.stringify({ title: target.title })
      });
    } catch (_) {}
  } else {
    saveLocalChatsFallback();
  }
  showToast(t("renamedToast"));
}

async function togglePinChat(e, idx) {
  e.stopPropagation();
  var c = state.chats[idx];
  if (!c) return;
  c.pinned = !c.pinned;
  state.chats.sort(function(a, b) {
    if ((b.pinned ? 1 : 0) !== (a.pinned ? 1 : 0)) return (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0);
    return (b.updatedAt || 0) - (a.updatedAt || 0);
  });
  renderHistory();
  if (state.serverStatus.dbConfigured) {
    try {
      await fetch("/api/chats/" + encodeURIComponent(c.id), {
        method: "PATCH",
        headers: apiHeaders(),
        body: JSON.stringify({ pinned: c.pinned })
      });
    } catch (_) {}
  } else {
    saveLocalChatsFallback();
  }
}

/* Soft-Delete with 5-Second Undo Toast */
async function flushPendingDelete() {
  if (!state.pendingDelete) return;
  var pd = state.pendingDelete;
  clearTimeout(pd.timer);
  state.pendingDelete = null;

  if (state.serverStatus.dbConfigured) {
    try {
      await fetch("/api/chats/" + encodeURIComponent(pd.chat.id), { method: "DELETE", headers: apiHeaders() });
      deleteChatFromLocalCache(pd.chat.id);
      saveChatIndexToLocalCache();
    } catch (_) {}
  } else {
    saveLocalChatsFallback();
  }
}

function undoPendingDelete() {
  if (!state.pendingDelete) return;
  var pd = state.pendingDelete;
  clearTimeout(pd.timer);
  state.pendingDelete = null;

  state.chats.splice(Math.min(pd.index, state.chats.length), 0, pd.chat);
  if (pd.wasActive) state.activeChatId = pd.chat.id;
  saveLocalChatsFallback();
  renderHistory();
  updateTopbarTitle();
  renderChat();
  showToast(t("restoredChat"));
}

function deleteChatByIndex(e, idx) {
  if (e) e.stopPropagation();
  var target = state.chats[idx];
  if (!target) return;
  openConfirmModal(
    t("deleteChatTitle"),
    t("deleteChatMsg", { title: target.title }),
    t("deleteChatConfirm"),
    function() { executeDeleteChatById(target.id); },
    { tone: "danger", detail: target.title || "Percakapan" }
  );
}

async function executeDeleteChatById(chatId) {
  await flushPendingDelete();
  var idx = state.chats.findIndex(function(c) { return c.id === chatId; });
  if (idx === -1) return;
  var target = state.chats[idx];
  if (!target) return;
  var wasActive = state.activeChatId === target.id;
  if (wasActive) { if (state.ttsState && state.ttsState.status !== "idle") stopSpeech(); state.activeChatId = null; }

  state.chats.splice(idx, 1);
  renderHistory();
  updateTopbarTitle();
  renderChat();

  var timer = setTimeout(function() { flushPendingDelete(); }, 5000);
  state.pendingDelete = { chat: target, index: idx, wasActive: wasActive, timer: timer };

  showToast(t("chatDeleted"), {
    label: t("undo"),
    duration: 5000,
    onAction: undoPendingDelete
  });
}

function onSidebarSearchInput() {
  renderHistory();
}

/* Automatic Date-Grouped Chat History */
function renderFolderBar() {
  var bar = document.getElementById("folderBar");
  if (!bar) return;
  var html = '<button type="button" class="folder-pill' + (!state.activeFolderFilter ? " active" : "") + '" onclick="setFolderFilter(\'\')">' + (state.lang === "en" ? "All" : "Semua") + '</button>';
  var folders = state.folders || [];
  for (var i = 0; i < folders.length; i++) {
    var f = folders[i];
    var act = state.activeFolderFilter === f;
    html += '<button type="button" class="folder-pill' + (act ? " active" : "") + '" onclick="setFolderFilterByIdx(' + i + ')">' + escapeHtml(f) + '</button>';
  }
  html += '<button type="button" class="folder-pill add-pill" onclick="promptQuickNewFolder()" title="Tambah folder">+</button>';
  bar.innerHTML = html;
}

function setFolderFilter(folderName) {
  state.activeFolderFilter = folderName;
  renderHistory();
}
function setFolderFilterByIdx(idx) {
  var f = (state.folders || [])[idx] || "";
  setFolderFilter(f);
}

function handleHistoryItemKey(e, idx) {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    selectChatByIndex(idx);
  }
}

function renderHistory() {
  renderFolderBar();
  var el = document.getElementById("historyList");
  var q = (document.getElementById("historySearch").value || "").toLowerCase().trim();

  var startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  var todayMs = startOfToday.getTime();
  var sevenDaysMs = todayMs - (6 * 86400000);

  var groups = { pinned: [], today: [], week: [], older: [] };

  for (var i = 0; i < state.chats.length; i++) {
    var c = state.chats[i];
    if (state.activeFolderFilter && (c.folder || "") !== state.activeFolderFilter) continue;
    if (q && c.title.toLowerCase().indexOf(q) === -1 && (c.folder || "").toLowerCase().indexOf(q) === -1) continue;
    var entry = { chat: c, idx: i };
    var ts = Number(c.updatedAt || c.createdAt) || Date.now();
    if (c.pinned) groups.pinned.push(entry);
    else if (ts >= todayMs) groups.today.push(entry);
    else if (ts >= sevenDaysMs) groups.week.push(entry);
    else groups.older.push(entry);
  }

  var sections = [
    { key: "pinned", label: t("grpPinned") },
    { key: "today", label: t("grpToday") },
    { key: "week", label: t("grp7Days") },
    { key: "older", label: t("grpOlder") }
  ];

  var html = "";
  var totalShown = 0;

  for (var s = 0; s < sections.length; s++) {
    var arr = groups[sections[s].key];
    if (arr.length === 0) continue;
    totalShown += arr.length;
    html += '<div class="history-group-label"><span>' + escapeHtml(sections[s].label) + '</span><span>' + arr.length + '</span></div>';

    for (var j = 0; j < arr.length; j++) {
      var item = arr[j];
      var isActRow = item.chat.id === state.activeChatId && state.view === "chat";
      var isMenuRow = item.chat.id === state.openHistoryMenuChatId;
      var cls = "history-item" + (isActRow ? " active" : "") + (isMenuRow ? " menu-open" : "");
      var fBadge = (item.chat.folder && !state.activeFolderFilter) ? '<span class="chat-folder-tag">' + escapeHtml(item.chat.folder) + '</span>' : '';
      var pinMark = item.chat.pinned ? '<span class="history-pin-ico" aria-hidden="true">' + ICONS.starFill + '</span>' : '';
      if (typeof _inlineRenameChatId !== "undefined" && _inlineRenameChatId === item.chat.id) {
        html += '<div class="' + cls + '" onclick="event.stopPropagation()">'
          + '<input id="inlineSidebarRenameInput" class="inline-rename-input" type="text" maxlength="120" value="' + escapeHtml(item.chat.title) + '" placeholder="' + escapeHtml(t("inlineRenamePlaceholder")) + '" onkeydown="handleInlineSidebarRenameKey(event,\'' + escapeHtml(item.chat.id) + '\')" onblur="finishInlineSidebarRename(\'' + escapeHtml(item.chat.id) + '\', false)" />'
          + '</div>';
      } else {
        html += '<div class="' + cls + '" role="button" tabindex="0" onmouseenter="showChatHoverTooltip(event,' + item.idx + ')" onmousemove="moveChatHoverTooltip(event)" onmouseleave="hideChatHoverTooltip()" onclick="selectChatByIndex(' + item.idx + ')" onkeydown="handleHistoryItemKey(event,' + item.idx + ')">'
          + '<span class="history-title">' + pinMark + fBadge + '<span class="history-title-text">' + escapeHtml(item.chat.title) + '</span></span>'
          + '<button type="button" class="history-more-btn" onclick="openHistoryItemMenu(event,' + item.idx + ')" aria-label="Opsi percakapan" title="Opsi percakapan">' + ICONS.moreVert + '</button>'
          + '</div>';
      }
    }
  }

  if (totalShown === 0) {
    html = '<div style="padding:12px 10px;font-size:12.5px;color:var(--text-muted)">' + escapeHtml(t("emptyHistory")) + '</div>';
  }
  el.innerHTML = html;
}

/* ============================================================================
   12. CHAT RENDERING + TABBED CONTRIBUTIONS ("USE THIS DRAFT")
   ============================================================================ */
function renderChat() {
  var thread = document.getElementById("chatThread");
  state.codeBlockRegistry = [];
  state.mermaidRegistry = [];
  state.docArtifactRegistry = [];
  state.lastCodeByLang = {};

  if (state.loadingChat) {
    thread.innerHTML =
      '<div class="skeleton-thread" aria-label="' + escapeHtml(t("loadingChat")) + '">'
      + '<div class="skel-row user"><div class="skel-bubble"></div></div>'
      + '<div class="skel-row"><div class="skel-avatar"></div><div class="skel-stack"><div class="skel-line w-40"></div><div class="skel-line w-95"></div><div class="skel-line w-75"></div></div></div>'
      + '<div class="skel-row user"><div class="skel-bubble" style="width:190px"></div></div>'
      + '<div class="skel-row"><div class="skel-avatar"></div><div class="skel-stack"><div class="skel-line w-75"></div><div class="skel-line w-95"></div></div></div>'
      + '</div>';
    renderTurnRail(null);
    return;
  }

  var chat = getActiveChat();
  var pHex = state.themeColors.primary;
  var sHex = state.themeColors.secondary;

  if (!chat || chat.turns.length === 0) {
    var hasKey = getActiveProvidersList().length > 0;
    var starters = I18N[state.lang].starters;
    var cards = "";
    for (var i = 0; i < starters.length; i++) {
      cards += '<button class="starter-card" onclick="useStarter(' + i + ')">'
        + '<span class="starter-t">' + escapeHtml(starters[i].t) + '</span>'
        + '<span class="starter-d">' + escapeHtml(starters[i].d) + '</span>'
        + '</button>';
    }
    var banner = hasKey ? "" :
      '<div class="setup-banner">'
      + '<span>' + escapeHtml(t("setupWarn")) + '</span>'
      + '<button class="btn btn-primary" onclick="navigateTo(\'guide\')">' + escapeHtml(t("setupBtn")) + '</button>'
      + '</div>';

    thread.innerHTML =
      '<section class="onboarding">'
      + '<div class="onboarding-logo" aria-hidden="true">' + buildLogoSvg(pHex, sHex, "hero") + '</div>'
      + '<h1>' + escapeHtml(t("welcomeTitle")) + '</h1>'
      + '<p>' + escapeHtml(t("welcomeDesc")) + '</p>'
      + banner
      + '<div id="homeUsageSlot" style="width:100%">' + renderCompactUsageBarHtml() + '</div>'
      + '<div class="starter-grid">' + cards + '</div>'
      + '</section>';
    renderTurnRail(null);
    return;
  }

  var html = "";
  for (var tIdx = 0; tIdx < chat.turns.length; tIdx++) {
    var turn = chat.turns[tIdx];
    var okCount = 0;
    var chipsHtml = "";

    for (var w = 0; w < turn.workers.length; w++) {
      var wk = turn.workers[w];
      var cCls = "worker-chip";
      var icon = "&#9203;";
      var liveSuffix = "";
      if (wk.status === "done") {
        okCount++;
        cCls += wk.wasFallback ? " fb" : " done";
        icon = wk.wasFallback ? "&#8635;" : "&#10003;";
      } else if (wk.status === "streaming") {
        cCls += " streaming";
        icon = "&#9889;";
        if (wk.text && wk.text.length > 0) liveSuffix = " • " + wk.text.length + "c";
      } else if (wk.status === "error") {
        cCls += " fail";
        icon = "&#10007;";
      }
      var provTag = wk.provider ? (wk.provider.toUpperCase() + ": ") : "";
      var chipTitle = wk.failoverReason ? ("Auto-pindah dari " + wk.failoverReason) : (wk.usedModel || wk.requestedModel || "");
      chipsHtml += '<span id="wk-chip-' + tIdx + '-' + w + '" class="' + cCls + '" title="' + escapeHtml(chipTitle) + '">' + icon + ' ' + escapeHtml(provTag + shortName(wk.usedModel || wk.requestedModel) + liveSuffix) + '</span>';
    }

    var isWorking = turn.stage === "workers" || turn.stage === "debating" || turn.stage === "synthesizing";
    var headerLabel = "";
    var critiquesArr = Array.isArray(turn.critiques) ? turn.critiques : [];
    if (turn.effectiveMode === "fast" || turn.mode === "fast") {
      headerLabel = isWorking
        ? t("stageFast")
        : t("doneFast", { m: shortName(turn.synthModelUsed), s: ((turn.totalMs || 0) / 1000).toFixed(1) });
    } else if (turn.mode === "debate") {
      if (turn.stage === "workers") headerLabel = t("stageDebate1", { n: turn.workers.length });
      else if (turn.stage === "debating") headerLabel = t("stageDebate2");
      else if (turn.stage === "synthesizing") headerLabel = t("stageDebate3");
      else headerLabel = t("doneDebate", { n: okCount, c: critiquesArr.length, s: ((turn.totalMs || 0) / 1000).toFixed(1) });
    } else if (turn.stage === "workers") {
      headerLabel = t("stage1", { n: turn.workers.length });
    } else if (turn.stage === "synthesizing") {
      headerLabel = t("stage2", { n: okCount });
    } else {
      headerLabel = t("doneCouncil", { n: okCount, s: ((turn.totalMs || 0) / 1000).toFixed(1) });
    }
    var routerBadge = turn.routedNote ? '<span class="router-badge">' + escapeHtml(turn.routedNote) + '</span>' : '';
    var speedBadge = (!isWorking && turn.tokPerSec > 0) ? '<span class="speed-badge">~' + Math.round(turn.tokPerSec) + ' tok/s</span>' : '';

    var traceHtml = "";
    if (turn.showTrace && turn.workers.length > 0) {
      var canCompare = turn.workers.length >= 2;
      var inCompare = Boolean(turn.compareMode && canCompare);
      var toolbarHtml =
        '<div class="trace-toolbar">'
        + '<span style="font-size:11.5px;font-weight:700;color:var(--text-muted)">' + turn.workers.length + ' Model' + (critiquesArr.length ? (' • ' + critiquesArr.length + ' Peer Review') : '') + '</span>'
        + (canCompare
            ? '<button type="button" class="btn trace-use-btn" onclick="toggleCompareDrafts(' + tIdx + ')">' + ICONS.columns + '<span>' + escapeHtml(inCompare ? t("singleViewBtn") : t("compareBtn")) + '</span></button>'
            : '')
        + '</div>';

      if (inCompare) {
        var lIdx = Math.min(turn.workers.length - 1, Math.max(0, Number(turn.compareLeft) || 0));
        var rIdx = Math.min(turn.workers.length - 1, Math.max(0, typeof turn.compareRight === "number" ? turn.compareRight : 1));
        if (rIdx === lIdx && turn.workers.length > 1) rIdx = (lIdx + 1) % turn.workers.length;
        var wL = turn.workers[lIdx], wR = turn.workers[rIdx];

        var buildColHtml = function(wObj, wIdx, side) {
          var selOpts = "";
          for (var z = 0; z < turn.workers.length; z++) {
            selOpts += '<button type="button" class="trace-tab-btn' + (z === wIdx ? " active" : "") + '" onclick="setCompareSide(' + tIdx + ',\'' + side + '\',' + z + ')">' + escapeHtml(shortName(turn.workers[z].usedModel || turn.workers[z].requestedModel)) + '</button>';
          }
          var bHtml = wObj.error ? '<div style="color:var(--err-text)">Error: ' + escapeHtml(wObj.error) + '</div>' : renderMarkdown(wObj.text || "...", -1, true);
          return '<div class="trace-compare-col">'
            + '<div class="trace-tabs">' + selOpts + '</div>'
            + '<div class="trace-view-head">'
            +   '<div class="trace-view-meta"><strong>' + escapeHtml((wObj.provider ? "[" + wObj.provider.toUpperCase() + "] " : "") + shortName(wObj.usedModel || wObj.requestedModel)) + '</strong><span>' + escapeHtml(wObj.role || "") + '</span></div>'
            +   (wObj.status === "done" && wObj.text && !isWorking ? '<button type="button" class="btn btn-primary trace-use-btn" onclick="useWorkerDraftAsMain(' + tIdx + ',' + wIdx + ')">' + ICONS.check + '</button>' : '')
            + '</div>'
            + '<div class="trace-view-body ai-final-body">' + bHtml + '</div>'
            + '</div>';
        };

        traceHtml = '<div class="trace-panel">' + toolbarHtml
          + '<div class="trace-compare-grid">' + buildColHtml(wL, lIdx, "left") + buildColHtml(wR, rIdx, "right") + '</div>'
          + '</div>';
      } else {
        var activeTab = typeof turn.activeTraceTab === "number" ? turn.activeTraceTab : 0;
        var maxTab = critiquesArr.length > 0 ? turn.workers.length : turn.workers.length - 1;
        if (activeTab > maxTab) activeTab = 0;

        var tabsBar = '<div class="trace-tabs">';
        for (var k = 0; k < turn.workers.length; k++) {
          var dw = turn.workers[k];
          var stMark = dw.status === "done" ? (dw.wasFallback ? "&#8635;" : "&#10003;") : (dw.status === "error" ? "&#10007;" : "&#9203;");
          tabsBar += '<button type="button" class="trace-tab-btn' + (k === activeTab ? " active" : "") + '" onclick="switchTraceTab(' + tIdx + ',' + k + ')">'
            + '<span>' + stMark + '</span>'
            + '<span>' + escapeHtml(shortName(dw.usedModel || dw.requestedModel)) + '</span>'
            + '</button>';
        }
        if (critiquesArr.length > 0) {
          tabsBar += '<button type="button" class="trace-tab-btn' + (activeTab === turn.workers.length ? " active" : "") + '" onclick="switchTraceTab(' + tIdx + ',' + turn.workers.length + ')">'
            + ICONS.swords + '<span>' + escapeHtml(t("critiqueTab")) + ' (' + critiquesArr.length + ')</span></button>';
        }
        tabsBar += '</div>';

        var panelContent = "";
        if (activeTab === turn.workers.length && critiquesArr.length > 0) {
          panelContent = '<div class="critique-list">';
          for (var cIdx = 0; cIdx < critiquesArr.length; cIdx++) {
            var cr = critiquesArr[cIdx];
            panelContent += '<div class="critique-card">'
              + '<div class="critique-card-head"><span>Peer Reviewer #' + (cIdx + 1) + ': ' + escapeHtml((cr.provider ? "[" + cr.provider.toUpperCase() + "] " : "") + shortName(cr.reviewerModel)) + '</span><span>' + ((cr.latencyMs || 0) / 1000).toFixed(1) + 's</span></div>'
              + '<div class="critique-card-body ai-final-body">' + renderMarkdown(cr.text || "", -1, true) + '</div>'
              + '</div>';
          }
          panelContent += '</div>';
        } else {
          var curW = turn.workers[activeTab];
          var fbNote = curW.wasFallback ? " (Auto-Fallback)" : "";
          var latNote = curW.latencyMs ? (" • " + (curW.latencyMs / 1000).toFixed(1) + "s") : "";
          var curBody = curW.error
            ? '<div style="color:var(--err-text)">Error: ' + escapeHtml(curW.error) + '</div>'
            : renderMarkdown(curW.text || "...", -1, true);
          panelContent =
            '<div class="trace-view-card">'
            + '<div class="trace-view-head">'
            +   '<div class="trace-view-meta">'
            +     '<strong>' + escapeHtml((curW.provider ? "[" + curW.provider.toUpperCase() + "] " : "") + (curW.usedModel || curW.requestedModel) + fbNote + latNote) + '</strong>'
            +     '<span>' + escapeHtml(curW.role || "Worker AI") + '</span>'
            +   '</div>'
            +   (curW.status === "done" && curW.text && !isWorking
                  ? '<button type="button" class="btn btn-primary trace-use-btn" onclick="useWorkerDraftAsMain(' + tIdx + ',' + activeTab + ')">' + ICONS.check + '<span>' + escapeHtml(t("useThisDraft")) + '</span></button>'
                  : '')
            + '</div>'
            + '<div class="trace-view-body ai-final-body" id="trace-live-' + tIdx + '-' + activeTab + '">' + curBody + (curW.status === "streaming" ? '<span class="stream-cursor"></span>' : '') + '</div>'
            + '</div>';
        }

        traceHtml =
          '<div class="trace-panel">'
          + toolbarHtml
          + tabsBar
          + panelContent
          + (turn.synthModelUsed ? '<div style="font-size:11.5px;color:var(--text-muted)">Synthesizer aktif: <strong>' + escapeHtml(turn.synthModelUsed) + '</strong></div>' : '')
          + '</div>';
      }
    }

    var attachTagsHtml = "";
    if (Array.isArray(turn.attachments) && turn.attachments.length > 0) {
      var imgHtml = "";
      var fileTags = "";
      for (var a = 0; a < turn.attachments.length; a++) {
        var att = turn.attachments[a];
        if (att.kind === "image" && att.thumb) {
          var safeImgId = escapeHtml(att.imageId || "").replace(/'/g, "");
          imgHtml += '<img class="turn-img-thumb" src="' + att.thumb + '" alt="' + escapeHtml(att.name) + '" title="Klik untuk lihat kualitas penuh (HD)" onclick="openTurnImageLightbox(\'' + safeImgId + '\',this.src,this.alt)" />';
        } else {
          var ico = att.kind === "url" ? ICONS.globe : (att.kind === "image" ? ICONS.image : ICONS.fileText);
          fileTags += '<span class="attach-tag-ro">' + ico + '<span>' + escapeHtml(att.name) + '</span></span>';
        }
      }
      if (imgHtml) attachTagsHtml += '<div class="turn-attach-imgs">' + imgHtml + '</div>';
      if (fileTags) attachTagsHtml += '<div class="turn-attach-tags">' + fileTags + '</div>';
    }

    var userBlock = "";
    if (state.editingTurnIdx === tIdx) {
      userBlock =
        '<div class="user-edit-box">'
        + '<textarea id="editTurnInput">' + escapeHtml(turn.prompt) + '</textarea>'
        + '<div style="display:flex;justify-content:flex-end;gap:6px">'
        +   '<button class="btn" style="min-height:34px" onclick="cancelEditTurn()">' + escapeHtml(t("cancel")) + '</button>'
        +   '<button class="btn btn-primary" style="min-height:34px" onclick="commitEditTurn(' + tIdx + ')">' + escapeHtml(t("saveResend")) + '</button>'
        + '</div>'
        + '</div>';
    } else {
      userBlock =
        attachTagsHtml
        + '<div class="msg-user-bubble">' + escapeHtml(turn.prompt) + '</div>'
        + (!state.isBusy ? '<button class="icon-action-btn" onclick="startEditTurn(' + tIdx + ')" aria-label="' + escapeHtml(t("edit")) + '" title="' + escapeHtml(t("edit")) + '">' + ICONS.edit + '</button>' : '');
    }

    var answerHtml = "";
    if (turn.error) {
      answerHtml = '<div class="ai-final-body" style="color:var(--err-text)">' + escapeHtml(turn.error) + '</div>';
    } else if (turn.finalReply) {
      answerHtml = '<div class="ai-final-body" id="turn-body-' + tIdx + '">' + renderMarkdown(turn.finalReply, tIdx, false) + '</div>';
    } else if (isWorking) {
      answerHtml = '<div class="ai-final-body" id="turn-body-' + tIdx + '"></div>';
    }

    var hasTrace = turn.workers.length > 0;
    var ttsBtnHtml = turn.finalReply
      ? ('<span class="tts-btn-group" id="tts-wrap-' + tIdx + '">' + buildTtsControlsHtmlForTurn(tIdx) + '</span>')
      : '';

    var actionsHtml = (!isWorking && (turn.finalReply || turn.error))
      ? '<div class="msg-actions">'
        + (turn.finalReply ? '<button class="icon-action-btn" onclick="copyTurn(' + tIdx + ',this)" aria-label="' + escapeHtml(t("copy")) + '" title="' + escapeHtml(t("copy")) + '">' + ICONS.copy + '</button>' : '')
        + ttsBtnHtml
        + '<button class="icon-action-btn" onclick="regenerateTurn(' + tIdx + ')" aria-label="' + escapeHtml(t("regenerate")) + '" title="' + escapeHtml(t("regenerate")) + '">' + ICONS.refresh + '</button>'
        + '<div class="turn-menu-wrap">'
        +   '<button class="icon-action-btn" onclick="toggleTurnMenu(event,' + tIdx + ')" aria-label="Menu" title="Ekspor & Opsi Lain">' + ICONS.more + '</button>'
        +   '<div id="turn-menu-' + tIdx + '" class="dropdown-menu turn-menu mobile-sheet">'
        +     '<button class="dd-item" onclick="branchChatFromTurn(' + tIdx + ')">' + ICONS.branch + '<span>' + escapeHtml(t("branchChat")) + '</span></button>'
        +     '<div class="dd-divider"></div>'
        +     '<div class="dd-section-label">' + escapeHtml(t("exportSection")) + '</div>'
        +     (turn.finalReply ? '<button class="dd-item" onclick="exportTurnFormat(' + tIdx + ',\'pdf\')">' + ICONS.fileText + '<span>' + escapeHtml(t("exportPdf")) + '</span></button>' : '')
        +     (turn.finalReply ? '<button class="dd-item" onclick="exportTurnFormat(' + tIdx + ',\'html\')">' + ICONS.code + '<span>' + escapeHtml(t("exportHtml")) + '</span></button>' : '')
        +     (turn.finalReply ? '<button class="dd-item" onclick="exportTurnFormat(' + tIdx + ',\'json\')">' + ICONS.download + '<span>' + escapeHtml(t("exportJson")) + '</span></button>' : '')
        +     (turn.finalReply ? '<button class="dd-item" onclick="exportTurnFormat(' + tIdx + ',\'md\')">' + ICONS.download + '<span>' + escapeHtml(t("exportMd")) + '</span></button>' : '')
        +     (turn.finalReply ? '<button class="dd-item" onclick="exportTurnFormat(' + tIdx + ',\'txt\')">' + ICONS.fileText + '<span>' + escapeHtml(t("exportTxt")) + '</span></button>' : '')
        +     '<div class="dd-divider"></div>'
        +     '<button class="dd-item" onclick="exportCurrentChatFormat(\'md\')">' + ICONS.download + '<span>' + escapeHtml(t("exportChatMd")) + '</span></button>'
        +     '<button class="dd-item" onclick="exportCurrentChatFormat(\'pdf\')">' + ICONS.fileText + '<span>' + escapeHtml(t("exportChatPdf")) + '</span></button>'
        +     (hasTrace ? '<button class="dd-item" onclick="toggleTrace(' + tIdx + ')">' + ICONS.layers + '<span>' + escapeHtml(turn.showTrace ? t("hideTrace") : t("viewTrace")) + '</span></button>' : '')
        +     '<button class="dd-item" onclick="copyUserPrompt(' + tIdx + ')">' + ICONS.copy + '<span>' + escapeHtml(t("copyPrompt")) + '</span></button>'
        +   '</div>'
        + '</div>'
        + '</div>'
      : '';

    html +=
      '<div class="turn-group">'
      + '<div class="msg-user-row">' + userBlock + '</div>'
      + '<div class="msg-ai-row">'
      +   '<div class="ai-avatar" aria-hidden="true">' + buildLogoSvg(pHex, sHex, "av" + tIdx) + '</div>'
      +   '<div class="ai-content-col">'
      +     '<div class="process-box">'
      +       '<button class="process-toggle" onclick="' + (hasTrace ? ('toggleTrace(' + tIdx + ')') : '') + '">'
      +         '<span class="process-left">'
      +           '<span class="process-main">'
      +             (isWorking ? '<span class="spinner" aria-hidden="true"></span>' : '<span class="ico-slot" style="color:var(--accent)">' + ICONS.spark + '</span>')
      +             '<span class="process-label">' + escapeHtml(headerLabel) + '</span>'
      +           '</span>'
      +           ((routerBadge || speedBadge) ? ('<span class="process-badges">' + routerBadge + speedBadge + '</span>') : '')
      +         '</span>'
      +         (hasTrace ? ICONS.chevDown : '')
      +       '</button>'
      +       (hasTrace && (isWorking || turn.showTrace) ? '<div class="worker-chips">' + chipsHtml + '</div>' : '')
      +       traceHtml
      +     '</div>'
      +     (Array.isArray(turn.sources) && turn.sources.length > 0 ? renderTurnSourcesHtml(turn.sources) : '')
      +     (Array.isArray(turn.webImages) && turn.webImages.length > 0 ? renderTurnWebImagesHtml(turn.webImages) : '')
      +     answerHtml
      +     actionsHtml
      +   '</div>'
      + '</div>'
      + '</div>';
  }

  thread.innerHTML = html;
  renderTurnRail(chat);
  onChatScroll();
  if (!state.isBusy) {
    renderPendingMermaid();
  }
}

function renderTurnRail(chat) {
  var rail = document.getElementById("turnRail");
  var menu = document.getElementById("turnJumpMenu");
  if (!rail) return;
  if (!chat || !Array.isArray(chat.turns) || chat.turns.length < 2) {
    rail.classList.remove("has-turns");
    rail.innerHTML = "";
    if (menu) menu.classList.remove("open");
    state.activeTurnIdx = 0;
    return;
  }
  var total = chat.turns.length;
  var curIdx = Math.min(total - 1, Math.max(0, state.activeTurnIdx || (total - 1)));
  var pct = Math.max(8, Math.round(((curIdx + 1) / total) * 100));

  rail.innerHTML =
    '<button type="button" id="turnStepPrev" class="turn-step-btn" onclick="jumpTurnBy(-1)" aria-label="Prompt sebelumnya" title="Prompt sebelumnya">' + ICONS.chevUp + '</button>'
    + '<button type="button" id="turnCounterBtn" class="turn-counter-btn" onclick="toggleTurnJumpMenu(event)" title="Klik untuk daftar semua prompt">'
    +   '<span id="turnCounterText">' + (curIdx + 1) + '/' + total + '</span>'
    +   '<span class="turn-prog-track"><span id="turnProgFill" class="turn-prog-fill" style="width:' + pct + '%"></span></span>'
    + '</button>'
    + '<button type="button" id="turnStepNext" class="turn-step-btn" onclick="jumpTurnBy(1)" aria-label="Prompt berikutnya" title="Prompt berikutnya">' + ICONS.chevDown + '</button>';
  rail.classList.add("has-turns");
  syncTurnRailUI(curIdx, total);
}

function syncTurnRailUI(activeIdx, total) {
  state.activeTurnIdx = activeIdx;
  var txt = document.getElementById("turnCounterText");
  var fill = document.getElementById("turnProgFill");
  var prevBtn = document.getElementById("turnStepPrev");
  var nextBtn = document.getElementById("turnStepNext");
  if (txt) txt.textContent = (activeIdx + 1) + "/" + total;
  if (fill) fill.style.width = Math.max(8, Math.round(((activeIdx + 1) / total) * 100)) + "%";
  if (prevBtn) prevBtn.disabled = activeIdx <= 0;
  if (nextBtn) nextBtn.disabled = activeIdx >= (total - 1);
}

function jumpTurnBy(delta) {
  var chat = getActiveChat();
  if (!chat || !Array.isArray(chat.turns) || chat.turns.length < 2) return;
  var next = Math.max(0, Math.min(chat.turns.length - 1, (state.activeTurnIdx || 0) + delta));
  scrollToTurn(next);
}

function toggleTurnJumpMenu(e) {
  if (e) e.stopPropagation();
  var menu = document.getElementById("turnJumpMenu");
  var chat = getActiveChat();
  if (!menu || !chat || !Array.isArray(chat.turns) || chat.turns.length < 2) return;
  var wasOpen = menu.classList.contains("open");
  closeAllMenus();
  if (wasOpen) return;

  var total = chat.turns.length;
  var curIdx = Math.min(total - 1, Math.max(0, state.activeTurnIdx || 0));
  var itemsHtml = "";
  for (var i = 0; i < total; i++) {
    var snippet = String((chat.turns[i] && chat.turns[i].prompt) || "Prompt #" + (i + 1)).replace(/\s+/g, " ").trim().slice(0, 68);
    itemsHtml += '<button type="button" class="tjm-item' + (i === curIdx ? " active" : "") + '" onclick="scrollToTurn(' + i + ');closeAllMenus()">'
      + '<span class="tjm-num">' + (i + 1) + '</span>'
      + '<span class="tjm-txt">' + escapeHtml(snippet) + '</span>'
      + '</button>';
  }

  menu.innerHTML =
    '<div class="tjm-head">'
    +   '<span>Daftar Prompt (' + (curIdx + 1) + '/' + total + ')</span>'
    +   '<span class="tjm-head-btns">'
    +     '<button type="button" class="tjm-quick-btn" onclick="scrollToTurn(0);closeAllMenus()">Awal</button>'
    +     '<button type="button" class="tjm-quick-btn" onclick="scrollToTurn(' + (total - 1) + ');closeAllMenus()">Akhir</button>'
    +   '</span>'
    + '</div>'
    + '<div class="tjm-list">' + itemsHtml + '</div>';
  var tjAnchor = (e && e.currentTarget) || document.getElementById("turnRail");
  portalMobileSheet(menu, { anchor: tjAnchor, preferredWidth: 280 });
  menu.classList.add("open");
  showSheetBackdropIfMobile();
  var actEl = menu.querySelector(".tjm-item.active");
  if (actEl && actEl.scrollIntoView) actEl.scrollIntoView({ block: "nearest" });
}

function scrollToTurn(idx) {
  var thread = document.getElementById("chatThread");
  if (!thread || !thread.children[idx]) return;
  thread.children[idx].scrollIntoView({ behavior: "smooth", block: "start" });
  syncTurnRailUI(idx, thread.children.length);
}

function toggleTrace(turnIdx) {
  closeAllMenus();
  var chat = getActiveChat();
  if (!chat || !chat.turns[turnIdx]) return;
  chat.turns[turnIdx].showTrace = !chat.turns[turnIdx].showTrace;
  renderChat();
}

function switchTraceTab(turnIdx, workerIdx) {
  var chat = getActiveChat();
  if (!chat || !chat.turns[turnIdx]) return;
  chat.turns[turnIdx].activeTraceTab = workerIdx;
  renderChat();
}

async function useWorkerDraftAsMain(turnIdx, workerIdx) {
  var chat = getActiveChat();
  if (!chat || !chat.turns[turnIdx]) return;
  var turn = chat.turns[turnIdx];
  var wk = turn.workers[workerIdx];
  if (!wk || !wk.text) return;

  turn.finalReply = wk.text;
  turn.synthModelUsed = (wk.provider ? wk.provider.toUpperCase() + " / " : "") + (wk.usedModel || wk.requestedModel) + " (Dipilih Manual)";
  turn.error = "";
  chat.updatedAt = Date.now();
  await persistTurnToDb(chat, turnIdx, false);
  renderChat();
  showToast(t("draftApplied"));
}

/* ============================================================================
   13. PERSONALIZATION & ENSEMBLE EXECUTION
   ============================================================================ */
function buildPersonalizationPrompt() {
  var p = state.personalization || {};
  var lines = [];
  var tones = {
    balanced: "Gunakan nada komunikasi yang hangat, seimbang, objektif, dan profesional.",
    friendly: "Gunakan gaya bahasa ramah, suportif, dan bersahabat.",
    professional: "Gunakan gaya bahasa formal, lugas, dan profesional bisnis.",
    academic: "Gunakan gaya bahasa akademik baku, sistematis, dan berbasis analisis objektif.",
    casual: "Gunakan gaya bahasa santai, komunikatif, dan mudah dicerna seperti rekan sebaya.",
    creative: "Gunakan gaya bahasa ekspresif, kreatif, dan kaya analogi yang jelas."
  };
  var lengths = {
    concise: "Buat jawaban sangat ringkas, padat, dan langsung ke inti.",
    balanced: "Berikan jawaban dengan panjang proporsional sesuai kompleksitas pertanyaan.",
    detailed: "Berikan penjelasan mendalam, komprehensif, lengkap dengan contoh dan detail penting."
  };
  var depths = {
    beginner: "Jelaskan dengan istilah sederhana ramah pemula dan sertakan analogi mudah.",
    intermediate: "Gunakan tingkat penjelasan menengah yang jelas dengan istilah teknis secukupnya.",
    expert: "Gunakan kedalaman teknis tingkat ahli/senior tanpa menyederhanakan konsep penting."
  };
  var formats = {
    auto: "",
    bullets: "Utamakan struktur poin-poin rapi dan tabel perbandingan bila relevan.",
    prose: "Sajikan dalam paragraf naratif yang mengalir rapi.",
    code: "Fokuskan pada implementasi kode konkret siap pakai dan penjelasan teknis singkat."
  };

  if (tones[p.tone]) lines.push(tones[p.tone]);
  if (lengths[p.length]) lines.push(lengths[p.length]);
  if (depths[p.depth]) lines.push(depths[p.depth]);
  if (formats[p.format]) lines.push(formats[p.format]);
  if (p.nickname && p.nickname.trim()) lines.push("Panggil pengguna dengan sebutan: " + p.nickname.trim() + ".");
  if (p.aboutMe && p.aboutMe.trim()) lines.push("Konteks latar belakang pengguna: " + p.aboutMe.trim() + ".");

  return lines.join("\n");
}

function startEditTurn(turnIdx) { state.editingTurnIdx = turnIdx; renderChat(); }
function cancelEditTurn() { state.editingTurnIdx = -1; renderChat(); }

async function commitEditTurn(turnIdx) {
  var chat = getActiveChat();
  var el = document.getElementById("editTurnInput");
  if (!chat || !el) return;
  var newText = el.value.trim();
  if (!newText) return;
  state.editingTurnIdx = -1;
  chat.turns = chat.turns.slice(0, turnIdx + 1);
  chat.turns[turnIdx].prompt = newText;
  if (turnIdx === 0) chat.title = newText.slice(0, 52);
  chat.updatedAt = Date.now();
  updateTopbarTitle();
  renderHistory();
  await executeTurn(chat, turnIdx, true, chat.turns[turnIdx].contextBlock || "", chat.turns[turnIdx].images || []);
}

function sortChatsByRecency() {
  state.chats.sort(function(a, b) {
    if ((b.pinned ? 1 : 0) !== (a.pinned ? 1 : 0)) return (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0);
    return (Number(b.updatedAt || b.createdAt) || 0) - (Number(a.updatedAt || a.createdAt) || 0);
  });
}

function useStarter(idx) {
  if (state.isBusy) return;
  var s = (I18N[state.lang] && I18N[state.lang].starters && I18N[state.lang].starters[idx]) || I18N.id.starters[idx];
  if (!s) return;
  var el = document.getElementById("promptInput");
  if (!el) return;
  el.value = s.p;
  autoGrow(el);
  updateTokenMeter();
  updateInputAutoBadge();
  saveCurrentChatDraft();
  el.focus();
  try { el.setSelectionRange(el.value.length, el.value.length); } catch (_) {}
}

function autoGrow(el) {
  if (!el) return;
  if (state.composerExpanded) {
    el.style.height = "";
    return;
  }
  if (!el.value) {
    el.style.height = "";
    return;
  }
  el.style.height = "auto";
  var maxH = window.innerWidth <= 820 ? 132 : 180;
  el.style.height = Math.min(el.scrollHeight, maxH) + "px";
}

function handleComposerKey(e) {
  if (e.key === "Enter" && !e.shiftKey) {
    var sm = document.getElementById("slashMenu");
    if (sm && sm.classList.contains("open")) {
      var firstBtn = sm.querySelector(".dd-item");
      if (firstBtn) {
        e.preventDefault();
        firstBtn.click();
        return;
      }
    }
    e.preventDefault();
    sendPrompt();
  }
}

function buildHistory(chat, upToTurnIdx, extraFilesBlock, turnImages) {
  var msgs = [];
  var startIdx = 0;
  if (chat.memorySummary && Number(chat.memoryUptoTurn) > 0 && upToTurnIdx > 6) {
    startIdx = Math.min(Math.max(0, Number(chat.memoryUptoTurn)), Math.max(0, upToTurnIdx - 5));
  }
  for (var i = startIdx; i <= upToTurnIdx; i++) {
    var item = chat.turns[i];
    var userContent = item.prompt;
    if (i === upToTurnIdx) {
      var curCtx = extraFilesBlock || item.contextBlock || "";
      if (curCtx) userContent += "\n\n" + curCtx;
    } else if (item.contextBlock && (upToTurnIdx - i) <= 4) {
      // Preserve recent attachment / URL / web-search context across follow-up turns!
      var clippedPrior = String(item.contextBlock).slice(0, 9000);
      userContent += "\n\n[Konteks Lampiran Giliran #" + (i + 1) + "]:\n" + clippedPrior;
    }

    var imgsForTurn = (i === upToTurnIdx) ? (Array.isArray(turnImages) && turnImages.length ? turnImages : (item.images || [])) : [];
    if (imgsForTurn.length > 0) {
      var parts = [{ type: "text", text: userContent }];
      for (var k = 0; k < imgsForTurn.length; k++) {
        parts.push({ type: "image_url", image_url: { url: imgsForTurn[k] } });
      }
      msgs.push({ role: "user", content: parts });
    } else {
      msgs.push({ role: "user", content: userContent });
    }
    if (i < upToTurnIdx && item.finalReply) msgs.push({ role: "assistant", content: item.finalReply });
  }
  return msgs;
}

function setBusyUI(busy) {
  state.isBusy = busy;
  document.getElementById("sendBtn").style.display = busy ? "none" : "inline-flex";
  document.getElementById("stopBtn").style.display = busy ? "inline-flex" : "none";
  var inp = document.getElementById("promptInput");
  if (inp) inp.disabled = Boolean(busy);
  var box = document.getElementById("composerBox");
  if (box) box.classList.toggle("is-busy-locked", Boolean(busy));
}

function stopGeneration() {
  if (state.abortCtrl) {
    try { state.abortCtrl.abort(); } catch (_) {}
  }
}

function customKeysPayload() {
  return {
    customOpenRouterKey: state.customOrKey,
    customGroqKey: state.customGroqKey,
    customGeminiKey: state.customGeminiKey,
    customNvidiaKey: state.customNvidiaKey
  };
}

function decideSmartRoute(prompt, attachments) {
  var p = String(prompt || "").trim();
  if (Array.isArray(attachments) && attachments.length > 0) return "council";
  if (p.length >= 160 || p.indexOf("```") !== -1 || p.split(/\r?\n/).length >= 4) return "council";
  var complexRe = /\b(kode|code|html|css|javascript|python|flutter|dart|sql|php|bug|error|debug|refactor|arsitektur|architecture|bandingkan|compare|analisis|analyze|rancang|design|skema|schema|diagram|mermaid|rumus|algoritma|algorithm|keamanan|security|oauth|jwt|review|audit|perbaiki|fix|buatkan|build|explain in detail|jelaskan mendalam)\b/i;
  if (complexRe.test(p)) return "council";
  return "fast";
}

async function maybeSummarizeChatMemory(chat) {
  if (!chat || !Array.isArray(chat.turns)) return;
  var olderCount = chat.turns.length - 6;
  if (olderCount <= 0) return;
  var prevUpto = Number(chat.memoryUptoTurn) || 0;
  if ((olderCount - prevUpto) < 3 && prevUpto > 0) return;
  var sliceToSummarize = chat.turns.slice(prevUpto, olderCount);
  if (sliceToSummarize.length === 0) return;

  try {
    var r = await fetch("/api/summarize-memory", {
      method: "POST",
      headers: apiHeaders(),
      body: JSON.stringify(Object.assign({
        chatId: chat.id,
        existingSummary: chat.memorySummary || "",
        memoryUptoTurn: olderCount,
        lang: state.lang,
        turns: sliceToSummarize.map(function(tn) { return { prompt: tn.prompt, finalReply: tn.finalReply }; })
      }, customKeysPayload()))
    });
    if (r.ok) {
      var d = await r.json();
      if (d.summary) {
        chat.memorySummary = d.summary;
        chat.memoryUptoTurn = olderCount;
        saveLocalChatsFallback();
        updateTopbarTitle();
        fetchUsageData();
      }
    }
  } catch (_) {}
}

async function hydrateTurnImagesIfNeeded(turn, providedImages) {
  if (Array.isArray(providedImages) && providedImages.length > 0) return providedImages;
  if (Array.isArray(turn.images) && turn.images.length > 0) return turn.images;
  var atts = Array.isArray(turn.attachments) ? turn.attachments : [];
  var imgAtts = atts.filter(function(a) { return a && a.kind === "image" && a.imageId; });
  if (imgAtts.length === 0) return [];
  var recovered = [];
  for (var i = 0; i < imgAtts.length; i++) {
    var id = imgAtts[i].imageId;
    if (state.hdImageCache[id]) {
      recovered.push(state.hdImageCache[id]);
    } else if (state.serverStatus.dbConfigured) {
      try {
        var r = await fetch("/api/images/" + encodeURIComponent(id), { headers: apiHeaders() });
        if (r.ok) {
          var d = await r.json();
          if (d && d.dataUrl) {
            state.hdImageCache[id] = d.dataUrl;
            recovered.push(d.dataUrl);
          }
        }
      } catch (_) {}
    }
  }
  if (recovered.length > 0) turn.images = recovered;
  return recovered;
}

async function executeTurn(chat, turnIdx, truncateAfter, filesBlock, turnImages, imagesDataList) {
  var turn = chat.turns[turnIdx];
  var startedAll = Date.now();
  state.abortCtrl = new AbortController();
  var signal = state.abortCtrl.signal;
  dismissFastLimitBanner();

  setBusyUI(true);
  turn.mode = state.mode;
  turn.routedNote = "";
  var effectiveMode = state.mode;
  if (state.mode === "smart") {
    effectiveMode = decideSmartRoute(turn.prompt, turn.attachments);
    turn.routedNote = effectiveMode === "fast" ? "Auto-Router -> 1 AI" : "Auto-Router -> Council 3 AI";
  }
  turn.effectiveMode = effectiveMode;
  turn.error = "";
  turn.finalReply = "";
  turn.synthModelUsed = "";
  turn.tokPerSec = 0;
  turn.critiques = [];

  var imagesArr = await hydrateTurnImagesIfNeeded(turn, turnImages);
  var hasActualWebSearch = Boolean((Array.isArray(turn.sources) && turn.sources.length > 0) || (filesBlock && filesBlock.indexOf("=== Hasil Web Search Live") !== -1));
  var inputProfile = analyzeInputContext(
    turn.prompt,
    turn.attachments || [],
    hasActualWebSearch,
    filesBlock || "",
    imagesArr.length > 0
  );
  var isSpecializedInput = inputProfile.primary !== "general";
  if (isSpecializedInput) {
    var autoTag = inputProfile.primary === "web_search" ? "Web Search" : ("Auto-Input: " + inputProfile.label);
    turn.routedNote = turn.routedNote ? (turn.routedNote + " • " + autoTag) : autoTag;
  }

  var historyMsgs = buildHistory(chat, turnIdx, filesBlock || "", imagesArr);
  var kPay = customKeysPayload();
  var personPrompt = buildPersonalizationPrompt();
  var userMemPrompt = buildClientUserMemoryPrompt();
  var clientTimeCtx = buildClientTimeContext();
  var memSummary = chat.memorySummary || "";

  if (effectiveMode === "fast") {
    turn.workers = [];
    turn.stage = "synthesizing";
    _autoStickToBottom = true;
    if (chat.id === state.activeChatId) {
      renderChat();
      scrollToBottom(false, true);
    }

    var hasManualFast = Boolean(state.mode === "fast" && state.fastModel && state.fastModel !== "auto");
    var manualCanHandle = hasManualFast && canModelHandleInput(state.fastProv, state.fastModel, inputProfile);
    var useManualFast = hasManualFast && manualCanHandle;
    var fastProvToUse = useManualFast ? state.fastProv : (isSpecializedInput ? "auto" : state.synthProv);
    var fastModelToUse = useManualFast ? state.fastModel : (isSpecializedInput ? "auto" : state.synthModel);
    if (hasManualFast && !manualCanHandle && isSpecializedInput) {
      turn.routedNote = "Auto-Input: " + inputProfile.label + " (Model dipilih otomatis)";
    }

    await streamSynthesis(chat, turn, turnIdx, Object.assign({
      mode: "fast",
      strictModel: useManualFast,
      inputCapability: inputProfile.primary,
      messages: historyMsgs,
      systemPrompt: state.systemPrompt,
      personalizationPrompt: personPrompt,
      userMemoryPrompt: userMemPrompt,
      clientTimeContext: clientTimeCtx,
      lang: state.lang,
      memorySummary: memSummary,
      temperature: state.temperature,
      reasoningEffort: state.reasoningEffort,
      seamlessAutoContinue: true,
      geminiFiles: Array.isArray(turn.geminiFiles) ? turn.geminiFiles : [],
      synthesizerProvider: fastProvToUse,
      synthesizerModel: fastModelToUse
    }, kPay), signal);
  } else {
    var count = effectiveMode === "deep" ? Math.max(4, state.workers.length) : Math.min(3, state.workers.length);
    var selected = state.workers.slice(0, count);
    turn.stage = "workers";

    // Pre-flight slot planner (0 LLM calls): ignores static Settings models for specialized inputs (vision/code/link/reasoning)!
    var plannedList = selected;
    try {
      var planRes = await fetch("/api/plan-workers", {
        method: "POST",
        headers: apiHeaders(),
        signal: signal,
        body: JSON.stringify(Object.assign({
          workers: selected,
          hasImages: imagesArr.length > 0,
          inputCapability: inputProfile.primary,
          autoInputOverride: isSpecializedInput
        }, kPay))
      });
      if (planRes.ok) {
        var planData = await planRes.json();
        if (Array.isArray(planData.workers) && planData.workers.length === selected.length) {
          plannedList = planData.workers;
        }
      }
    } catch (_) {}

    turn.workers = plannedList.map(function(w) {
      return {
        provider: w.provider || "auto",
        requestedModel: w.id || "auto",
        usedModel: w.id || "auto",
        role: w.role || "",
        status: "loading",
        wasFallback: Boolean(w.wasAutoReplaced),
        failoverReason: "",
        latencyMs: 0,
        text: "",
        error: ""
      };
    });

    if (chat.id === state.activeChatId) {
      _autoStickToBottom = true;
      renderChat();
      scrollToBottom(false, true);
    }

    // Every worker streams LIVE via SSE & excludes ALL sibling slots' models!
    await Promise.all(turn.workers.map(async function(wk, wkSlotIdx) {
      var siblingExcludes = [];
      for (var exIdx = 0; exIdx < turn.workers.length; exIdx++) {
        if (exIdx === wkSlotIdx) continue;
        var sib = turn.workers[exIdx];
        if (sib.requestedModel && sib.requestedModel !== "auto") {
          siblingExcludes.push(sib.requestedModel);
          if (sib.provider && sib.provider !== "auto") {
            siblingExcludes.push(sib.provider + "::" + sib.requestedModel);
          }
        }
      }
      await streamSingleWorker(chat, wk, turnIdx, wkSlotIdx, Object.assign({
        provider: wk.provider,
        model: wk.requestedModel || "auto",
        rolePrompt: wk.role,
        inputCapability: inputProfile.primary,
        slotIndex: wkSlotIdx,
        excludeModels: siblingExcludes,
        stream: true,
        systemPrompt: state.systemPrompt,
        personalizationPrompt: personPrompt,
        userMemoryPrompt: userMemPrompt,
        clientTimeContext: clientTimeCtx,
        lang: state.lang,
        memorySummary: memSummary,
        temperature: state.temperature,
        reasoningEffort: state.reasoningEffort,
        messages: historyMsgs
      }, kPay), signal);
      if (chat.id === state.activeChatId) renderChat();
    }));

    if (signal.aborted) {
      turn.stage = "done";
      turn.finalReply = turn.finalReply || t("stoppedNote");
      turn.totalMs = Date.now() - startedAll;
      setBusyUI(false);
      await persistTurnToDb(chat, turnIdx, truncateAfter, imagesDataList);
      fetchUsageData();
      if (chat.id === state.activeChatId) renderChat();
      return;
    }

    var validDrafts = turn.workers.filter(function(wk) { return wk.status === "done" && wk.text.trim(); });
    if (validDrafts.length === 0) {
      turn.stage = "done";
      turn.totalMs = Date.now() - startedAll;
      turn.error = (turn.workers[0] && turn.workers[0].error) || t("errAllFailed");
      setBusyUI(false);
      await persistTurnToDb(chat, turnIdx, truncateAfter, imagesDataList);
      fetchUsageData();
      if (chat.id === state.activeChatId) renderChat();
      return;
    }

    if (validDrafts.length === 1) {
      turn.finalReply = validDrafts[0].text;
      turn.synthModelUsed = validDrafts[0].usedModel + " (Direct)";
    } else {
      var fullPromptWithFiles = filesBlock ? (turn.prompt + "\n\n" + filesBlock) : turn.prompt;

      if (effectiveMode === "debate" && !signal.aborted) {
        turn.stage = "debating";
        if (chat.id === state.activeChatId) renderChat();
        var reviewTargets = validDrafts.slice(0, Math.min(3, validDrafts.length));
        var draftPayload = validDrafts.map(function(d) {
          return { provider: d.provider, usedModel: d.usedModel, role: d.role, text: d.text };
        });

        var critiquesOut = await Promise.all(reviewTargets.map(async function(rev, rIdx) {
          try {
            var revExcludes = [];
            for (var rx = 0; rx < reviewTargets.length; rx++) {
              if (rx === rIdx) continue;
              if (reviewTargets[rx].usedModel) revExcludes.push(reviewTargets[rx].usedModel);
            }
            var rRes = await fetch("/api/peer-review", {
              method: "POST",
              headers: apiHeaders(),
              signal: signal,
              body: JSON.stringify(Object.assign({
                prompt: fullPromptWithFiles,
                lang: state.lang,
                provider: rev.provider,
                model: rev.usedModel,
                inputCapability: inputProfile.primary,
                reviewerIdx: rIdx,
                excludeModels: revExcludes,
                clientTimeContext: clientTimeCtx,
                temperature: state.temperature,
                reasoningEffort: state.reasoningEffort,
                drafts: draftPayload
              }, kPay))
            });
            if (rRes.ok) {
              var rData = await rRes.json();
              return {
                reviewerIdx: rIdx,
                reviewerModel: rData.reviewerModel || rev.usedModel,
                provider: rData.provider || rev.provider,
                text: rData.text || "",
                latencyMs: Number(rData.latencyMs) || 0
              };
            }
          } catch (_) {}
          return null;
        }));
        turn.critiques = critiquesOut.filter(function(c) { return c && c.text; });
      }

      if (!signal.aborted) {
        turn.stage = "synthesizing";
        if (chat.id === state.activeChatId) renderChat();
        var okStream = await streamSynthesis(chat, turn, turnIdx, Object.assign({
          mode: effectiveMode === "debate" ? "debate" : "council",
          prompt: fullPromptWithFiles,
          lang: state.lang,
          inputCapability: inputProfile.primary,
          systemPrompt: state.systemPrompt,
          personalizationPrompt: personPrompt,
          userMemoryPrompt: userMemPrompt,
          clientTimeContext: clientTimeCtx,
          memorySummary: memSummary,
          temperature: state.temperature,
          reasoningEffort: state.reasoningEffort,
          seamlessAutoContinue: true,
          geminiFiles: Array.isArray(turn.geminiFiles) ? turn.geminiFiles : [],
          images: imagesArr,
          synthesizerProvider: isSpecializedInput ? "auto" : state.synthProv,
          synthesizerModel: isSpecializedInput ? "auto" : state.synthModel,
          drafts: validDrafts.map(function(d) {
            return { provider: d.provider, usedModel: d.usedModel, role: d.role, text: d.text };
          }),
          critiques: turn.critiques
        }, kPay), signal);

        if (!okStream && !turn.finalReply) {
          turn.finalReply = validDrafts[0].text;
          turn.synthModelUsed = validDrafts[0].usedModel + " (Fallback Draft)";
        }
      }
    }
  }

  turn.stage = "done";
  turn.totalMs = Date.now() - startedAll;
  chat.updatedAt = Date.now();
  sortChatsByRecency();
  setBusyUI(false);
  await persistTurnToDb(chat, turnIdx, truncateAfter, imagesDataList);
  fetchUsageData();
  renderHistory();
  if (chat.id === state.activeChatId) {
    var shouldStickDone = _autoStickToBottom || isUserNearBottom();
    renderChat();
    maybeAutoUpdatePreview(turnIdx);
    if (shouldStickDone) scrollToBottom(false, true);
  }
  maybeSummarizeChatMemory(chat);
  if (state.autoRemember && !turn.error && turn.prompt) {
    maybeAutoExtractUserMemory(turn.prompt);
  }
}

async function streamSingleWorker(chat, wk, turnIdx, slotIdx, payload, signal) {
  var started = Date.now();
  try {
    var resp = await fetch("/api/worker", {
      method: "POST",
      headers: apiHeaders(),
      signal: signal,
      body: JSON.stringify(payload)
    });
    if (!resp.ok) {
      var errData = {};
      try { errData = await resp.json(); } catch (_) {}
      wk.status = "error";
      wk.error = errData.message || ("HTTP " + resp.status);
      return;
    }

    var ctype = (resp.headers.get("content-type") || "").toLowerCase();
    if (ctype.indexOf("text/event-stream") === -1) {
      var data = await resp.json();
      wk.status = "done";
      wk.text = data.text || "";
      wk.usedModel = data.usedModel || wk.requestedModel;
      wk.provider = data.provider || wk.provider;
      wk.wasFallback = Boolean(data.wasFallback);
      wk.failoverReason = data.failoverReason || "";
      wk.latencyMs = Number(data.latencyMs) || (Date.now() - started);
      return;
    }

    wk.status = "streaming";
    var reader = resp.body.getReader();
    var decoder = new TextDecoder();
    var buf = "";
    var eventType = "message";
    var lastDomUpdate = 0;

    var updateWorkerDom = function() {
      if (chat && chat.id !== state.activeChatId) return;
      var chipEl = document.getElementById("wk-chip-" + turnIdx + "-" + slotIdx);
      if (chipEl) {
        chipEl.className = "worker-chip streaming";
        var provTag = wk.provider ? (wk.provider.toUpperCase() + ": ") : "";
        var suf = wk.text.length > 0 ? (" • " + wk.text.length + "c") : "";
        chipEl.innerHTML = "&#9889; " + escapeHtml(provTag + shortName(wk.usedModel || wk.requestedModel) + suf);
      }
      var liveTraceEl = document.getElementById("trace-live-" + turnIdx + "-" + slotIdx);
      if (liveTraceEl) {
        updateStreamingBody(liveTraceEl, wk.text, -1);
      }
    };

    while (true) {
      var chunk = await reader.read();
      if (chunk.done) break;
      buf += decoder.decode(chunk.value, { stream: true });
      var lines = buf.split("\n");
      buf = lines.pop() || "";

      for (var i = 0; i < lines.length; i++) {
        var line = lines[i].trim();
        if (!line) { eventType = "message"; continue; }
        if (line.indexOf("event:") === 0) { eventType = line.slice(6).trim(); continue; }
        if (line.indexOf("data:") === 0) {
          var raw = line.slice(5).trim();
          try {
            var parsed = JSON.parse(raw);
            if (eventType === "meta") {
              if (parsed.usedModel) wk.usedModel = parsed.usedModel;
              if (parsed.provider) wk.provider = parsed.provider;
              if (typeof parsed.wasFallback === "boolean") wk.wasFallback = parsed.wasFallback;
              if (parsed.failoverReason) wk.failoverReason = parsed.failoverReason;
              updateWorkerDom();
            } else if (eventType === "err") {
              if (!wk.text) {
                wk.status = "error";
                wk.error = parsed.message || "Worker stream error";
              }
            } else if (parsed.delta) {
              wk.text += parsed.delta;
              var now = Date.now();
              if (now - lastDomUpdate > 110) {
                lastDomUpdate = now;
                updateWorkerDom();
              }
            }
          } catch (_) {}
        }
      }
    }

    wk.latencyMs = Date.now() - started;
    if (wk.text.trim()) {
      wk.status = "done";
    } else if (wk.status !== "error") {
      wk.status = "error";
      wk.error = "Respons kosong dari model.";
    }
  } catch (err) {
    wk.latencyMs = Date.now() - started;
    if (err.name === "AbortError") {
      wk.status = wk.text.trim() ? "done" : "error";
      if (!wk.text.trim()) wk.error = "Cancelled";
    } else {
      wk.status = "error";
      wk.error = err.message || "Network error";
    }
  }
}

/* Anti-Flicker Incremental Streaming Renderer:
   Keeps finalized blocks stable in DOM (selectable while streaming!) and only updates the trailing active block. */
function updateStreamingBody(bodyEl, fullMarkdown, turnIdx) {
  if (!bodyEl) return;
  var segs = parseMarkdownSegments(fullMarkdown);
  if (segs.length === 0) { bodyEl.innerHTML = ""; return; }

  // Split into stable prefix (all blocks before the last segment, plus completed paragraphs in text segments)
  var stableCount = Math.max(0, segs.length - 1);
  var stableNode = bodyEl.querySelector(".stream-stable");
  var tailNode = bodyEl.querySelector(".stream-tail");
  if (!stableNode || !tailNode) {
    bodyEl.innerHTML = '<div class="stream-stable"></div><div class="stream-tail"></div>';
    stableNode = bodyEl.querySelector(".stream-stable");
    tailNode = bodyEl.querySelector(".stream-tail");
    stableNode.dataset.renderedSegs = "0";
  }

  var prevStable = Number(stableNode.dataset.renderedSegs || "0");
  if (stableCount > prevStable) {
    var appendHtml = "";
    for (var i = prevStable; i < stableCount; i++) {
      appendHtml += renderSingleSegment(segs[i], turnIdx, true);
    }
    stableNode.insertAdjacentHTML("beforeend", appendHtml);
    stableNode.dataset.renderedSegs = String(stableCount);
  }

  var lastSeg = segs[segs.length - 1];
  tailNode.innerHTML = renderSingleSegment(lastSeg, turnIdx, true) + '<span class="stream-cursor"></span>';
}

async function streamSynthesis(chat, turn, turnIdx, payload, signal) {
  try {
    var resp = await fetch("/api/synthesize", {
      method: "POST",
      headers: apiHeaders(),
      signal: signal,
      body: JSON.stringify(payload)
    });
    if (!resp.ok) {
      var errData = {};
      try { errData = await resp.json(); } catch (_) {}
      if (turn.effectiveMode === "fast" || turn.mode === "fast") {
        turn.error = errData.message || ("HTTP " + resp.status);
        if (resp.status === 429 || errData.error === "RATE_LIMIT") {
          var limProv = errData.provider || payload.synthesizerProvider || state.fastProv;
          var limMod = errData.limitedModel || payload.synthesizerModel || state.fastModel;
          var cdUntil = Number(errData.cooldownUntil) || (Date.now() + (Number(errData.retryAfterSec) || 600) * 1000);
          markLocalModelCooldown(limProv, limMod, cdUntil);
          showFastLimitBanner({
            limitedModel: limMod,
            provider: limProv,
            inputCapability: payload.inputCapability || "general",
            retryAfterSec: Number(errData.retryAfterSec) || 600,
            dailyResetAt: Number(errData.dailyResetAt) || (Date.now() + 3600000),
            cooldownUntil: cdUntil,
            turnIdx: turnIdx
          });
          discoverLiveModels(false);
        }
      }
      return false;
    }

    var reader = resp.body.getReader();
    var decoder = new TextDecoder();
    var buf = "";
    var eventType = "message";
    var lastRender = 0;
    var streamFirstChunkAt = 0;
    var streamedChars = 0;

    while (true) {
      var chunk = await reader.read();
      if (chunk.done) break;
      buf += decoder.decode(chunk.value, { stream: true });
      var lines = buf.split("\n");
      buf = lines.pop() || "";

      for (var i = 0; i < lines.length; i++) {
        var line = lines[i].trim();
        if (!line) { eventType = "message"; continue; }
        if (line.indexOf("event:") === 0) { eventType = line.slice(6).trim(); continue; }
        if (line.indexOf("data:") === 0) {
          var raw = line.slice(5).trim();
          try {
            var parsed = JSON.parse(raw);
            if (eventType === "meta" && parsed.usedModel) {
              turn.synthModelUsed = (parsed.provider ? parsed.provider.toUpperCase() + " / " : "") + parsed.usedModel;
            } else if (eventType === "err") {
              if (!turn.finalReply) turn.error = parsed.message || "Stream error";
            } else if (parsed.delta) {
              var isFirstChunk = !streamFirstChunkAt;
              if (isFirstChunk) streamFirstChunkAt = Date.now();
              streamedChars += parsed.delta.length;
              turn.finalReply += parsed.delta;
              var now = Date.now();
              if ((isFirstChunk || now - lastRender > 80) && (!chat || chat.id === state.activeChatId)) {
                lastRender = now;
                var bodyEl = document.getElementById("turn-body-" + turnIdx);
                if (bodyEl) {
                  var shouldStick = _autoStickToBottom || isUserNearBottom();
                  updateStreamingBody(bodyEl, turn.finalReply, turnIdx);
                  if (shouldStick) scrollToBottom(false);
                }
              }
            }
          } catch (_) {}
        }
      }
    }
    if (streamFirstChunkAt && streamedChars > 0) {
      var secs = Math.max(0.2, (Date.now() - streamFirstChunkAt) / 1000);
      turn.tokPerSec = Math.round(((streamedChars / 3.8) / secs) * 10) / 10;
    }
    return Boolean(turn.finalReply);
  } catch (err) {
    if (err.name === "AbortError") {
      turn.finalReply = (turn.finalReply ? turn.finalReply + "\n\n" : "") + t("stoppedNote");
      return true;
    }
    if (turn.mode === "fast") turn.error = err.message || "Network error";
    return false;
  }
}

function extractUrlsFromPrompt(prompt) {
  var found = [];
  var re = /@?(https?:\/\/[^\s<>"'`)\]]+)/gi;
  var m;
  while ((m = re.exec(prompt)) !== null) {
    var full = m[0];
    var clean = m[1].replace(/[.,;:!?]+$/, "");
    var forced = full.startsWith("@");
    if (forced || state.urlReaderEnabled) {
      if (found.indexOf(clean) === -1) found.push(clean);
      if (found.length >= 2) break;
    }
  }
  return found;
}

async function sendPrompt() {
  if (state.isBusy) return;
  if (state.voiceListening && state.voiceRec) {
    try { state.voiceRec.stop(); } catch (_) {}
  }

  var input = document.getElementById("promptInput");
  var prompt = input.value.trim();
  if (!prompt && state.attachedFiles.length === 0) return;

  var filesSnapshot = state.attachedFiles.slice();
  var hasImgAtt = filesSnapshot.some(function(f) { return f.kind === "image"; });
  if (!prompt) {
    prompt = hasImgAtt
      ? "Analisis gambar/screenshot terlampir ini secara detail dan bantu saya memahaminya."
      : "Analisis dan bantu saya memahami file terlampir ini.";
  }

  // IMMEDIATELY lock composer & switch Send button -> Stop button BEFORE any web search / URL fetch!
  state.abortCtrl = new AbortController();
  var preSignal = state.abortCtrl.signal;
  setBusyUI(true);

  clearCurrentChatDraft();
  state.attachedFiles = [];
  renderAttachStrip();
  closeAllMenus();
  input.value = "";
  setComposerExpanded(false, false);
  updateTokenMeter();
  updateInputAutoBadge();

  var urlsToRead = extractUrlsFromPrompt(prompt);
  var fetchedUrlBlocks = [];
  var fetchedUrlMeta = [];
  if (urlsToRead.length > 0 && !preSignal.aborted) {
    showToast("Membaca " + urlsToRead.length + " halaman web...");
    for (var u = 0; u < urlsToRead.length && !preSignal.aborted; u++) {
      try {
        var r = await fetch("/api/fetch-url", {
          method: "POST",
          headers: apiHeaders(),
          signal: preSignal,
          body: JSON.stringify({ url: urlsToRead[u] })
        });
        if (r.ok) {
          var wd = await r.json();
          if (wd.content) {
            fetchedUrlBlocks.push("=== Konten Halaman Web: " + wd.title + " (" + wd.url + ") ===\n" + wd.content);
            fetchedUrlMeta.push({ name: wd.title || wd.url, size: wd.charCount || wd.content.length, kind: "url" });
          }
        }
      } catch (_) {}
    }
  }

  var turnImages = [];
  var imagesDataList = [];
  var geminiFiles = [];
  var textFileBlocks = [];
  for (var fIdx = 0; fIdx < filesSnapshot.length; fIdx++) {
    var f = filesSnapshot[fIdx];
    if (f.kind === "image" && f.dataUrl) {
      turnImages.push(f.dataUrl);
      if (f.imageId) imagesDataList.push({ id: f.imageId, dataUrl: f.dataUrl });
    } else if (f.geminiFileUri) {
      geminiFiles.push({ uri: f.geminiFileUri, fileName: f.geminiFileName || "", mimeType: f.mimeType || "application/octet-stream", name: f.name });
      textFileBlocks.push("=== Lampiran Media Native: " + f.name + " (" + (f.mimeType || "media") + ") ===");
    } else if (f.content) {
      textFileBlocks.push("=== Lampiran (" + (f.kind || "file").toUpperCase() + "): " + f.name + " ===\n" + FENCE + "\n" + f.content + "\n" + FENCE);
    }
  }

  var wantsImages = typeof promptWantsWebImages === "function" && promptWantsWebImages(prompt);
  var wantsWeb = Boolean(
    wantsImages
    || (typeof shouldRunWebSearchForPrompt === "function"
        ? shouldRunWebSearchForPrompt(prompt, state.webSearchEnabled, filesSnapshot.length > 0)
        : (state.webSearchEnabled || (typeof promptWantsWebSearch === "function" && promptWantsWebSearch(prompt))))
  );
  var webSearchBlocks = [];
  var webSources = [];
  var webImages = [];

  if (wantsWeb && !preSignal.aborted) {
    showToast(wantsImages ? "Mencari gambar & informasi dari web..." : (state.lang === "en" ? "Searching the web..." : "Mencari referensi terbaru di web..."));
    try {
      var wsPromises = [
        fetch("/api/web-search", {
          method: "POST",
          headers: apiHeaders(),
          signal: preSignal,
          body: JSON.stringify(Object.assign({ query: prompt, lang: state.lang, includeImages: false }, customKeysPayload()))
        }).then(function(res) { return res.ok ? res.json() : null; }).catch(function() { return null; })
      ];
      if (wantsImages) {
        wsPromises.push(
          fetch("/api/web-images", {
            method: "POST",
            headers: apiHeaders(),
            signal: preSignal,
            body: JSON.stringify({ query: prompt, limit: 6 })
          }).then(function(res) { return res.ok ? res.json() : null; }).catch(function() { return null; })
        );
      }
      var wsOut = await Promise.all(wsPromises);
      var wsData = wsOut[0];
      var imgData = wsOut[1];
      if (wsData) {
        if (wsData.contextText) webSearchBlocks.push(wsData.contextText);
        if (Array.isArray(wsData.sources)) webSources = wsData.sources;
      }
      if (imgData && Array.isArray(imgData.images) && imgData.images.length > 0) {
        webImages = imgData.images;
        webSearchBlocks.push("=== Gambar dari Web Ditemukan (" + webImages.length + " gambar sudah ditampilkan langsung di galeri chat untuk pengguna) ===\n"
          + webImages.map(function(im, idx) { return "[" + (idx + 1) + "] " + im.title + " (" + im.source + ")"; }).join("\n"));
      }
    } catch (_) {}
  }

  if (preSignal.aborted) {
    setBusyUI(false);
    showToast("Pengiriman dibatalkan.");
    return;
  }

  var allContextBlocks = textFileBlocks.concat(fetchedUrlBlocks).concat(webSearchBlocks).join("\n\n").slice(0, 64000);
  var turnAttachMeta = filesSnapshot.map(function(f) {
    return { name: f.name, size: f.size, kind: f.kind || "text", imageId: f.imageId || "", thumb: f.thumb || "" };
  }).concat(fetchedUrlMeta);

  var chat = getActiveChat();
  if (!chat) {
    chat = {
      id: "c_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      title: prompt.slice(0, 52),
      pinned: false,
      folder: state.activeFolderFilter || "",
      memorySummary: "",
      createdAt: Date.now(),
      updatedAt: Date.now(),
      loaded: true,
      turns: []
    };
    state.chats.unshift(chat);
    state.activeChatId = chat.id;
  }

  chat.turns.push({
    prompt: prompt,
    mode: state.mode,
    stage: "workers",
    showTrace: false,
    activeTraceTab: 0,
    workers: [],
    attachments: turnAttachMeta,
    contextBlock: allContextBlocks,
    sources: webSources,
    webImages: webImages,
    geminiFiles: geminiFiles,
    images: turnImages,
    finalReply: "",
    synthModelUsed: "",
    totalMs: 0,
    tokPerSec: 0,
    error: ""
  });

  var turnIdx = chat.turns.length - 1;
  updateTopbarTitle();
  renderHistory();
  await executeTurn(chat, turnIdx, false, allContextBlocks, turnImages, imagesDataList);
}

async function regenerateTurn(turnIdx) {
  if (state.isBusy) return;
  var chat = getActiveChat();
  if (!chat || !chat.turns[turnIdx]) return;
  var tn = chat.turns[turnIdx];
  await executeTurn(chat, turnIdx, false, tn.contextBlock || "", tn.images || []);
}

/* ============================================================================
   14. SYNTAX HIGHLIGHTER, KATEX MATH, MERMAID DIAGRAMS & SPLIT LIVE PREVIEW
   ============================================================================ */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function highlightCode(rawCode, lang) {
  var l = String(lang || "").toLowerCase().trim();
  var esc = escapeHtml(rawCode);
  var tokens = [];
  var hold = function(cls, txt) {
    var idx = tokens.length;
    tokens.push('<span class="' + cls + '">' + txt + '</span>');
    return "\u0000T" + idx + "\u0000";
  };

  // HTML / XML / SVG
  if (l === "html" || l === "htm" || l === "xml" || l === "svg") {
    esc = esc.replace(/(&lt;!--[\s\S]*?--&gt;)/g, function(m) { return hold("tok-cmt", m); });
    esc = esc.replace(/(&lt;\/?[a-zA-Z][\w:-]*)([\s\S]*?)(\/?&gt;)/g, function(_, open, attrs, close) {
      var styledAttrs = attrs
        .replace(/(&quot;[^&]*?&quot;|'[^']*?')/g, function(m) { return hold("tok-str", m); })
        .replace(/\b([a-zA-Z_:][\w:.-]*)(?==)/g, function(m) { return hold("tok-attr", m); });
      return hold("tok-tag", open) + styledAttrs + hold("tok-tag", close);
    });
  } else if (l === "json") {
    esc = esc.replace(/(&quot;(?:\\.|[^&\\]|&(?!quot;))*?&quot;)\s*:/g, function(m, k) {
      return hold("tok-key", k) + ":";
    });
    esc = esc.replace(/(&quot;(?:\\.|[^&\\]|&(?!quot;))*?&quot;)/g, function(m) { return hold("tok-str", m); });
    esc = esc.replace(/\b(true|false|null)\b/g, function(m) { return hold("tok-kw", m); });
    esc = esc.replace(/\b(-?\d+(?:\.\d+)?)\b/g, function(m) { return hold("tok-num", m); });
  } else if (l === "css") {
    esc = esc.replace(/(\/\*[\s\S]*?\*\/)/g, function(m) { return hold("tok-cmt", m); });
    esc = esc.replace(/(&quot;[^&]*?&quot;|'[^']*?')/g, function(m) { return hold("tok-str", m); });
    esc = esc.replace(/([a-zA-Z-]+)(?=\s*:)/g, function(m) { return hold("tok-attr", m); });
    esc = esc.replace(/(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|vh|vw|dvh|%|s|ms)?\b)/g, function(m) { return hold("tok-num", m); });
  } else {
    // JS, TS, Python, PHP, SQL, Dart, Java, Bash
    if (l === "py" || l === "python" || l === "sh" || l === "bash" || l === "yaml" || l === "yml") {
      esc = esc.replace(/(#[^\n]*)/g, function(m) { return hold("tok-cmt", m); });
    } else if (l === "sql") {
      esc = esc.replace(/(--[^\n]*)/g, function(m) { return hold("tok-cmt", m); });
    } else {
      esc = esc.replace(/(\/\*[\s\S]*?\*\/|\/\/[^\n]*)/g, function(m) { return hold("tok-cmt", m); });
    }

    esc = esc.replace(/(&quot;(?:\\.|[^&\\]|&(?!quot;))*?&quot;|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)/g, function(m) {
      return hold("tok-str", m);
    });

    var kwRegex = l === "sql"
      ? /\b(SELECT|FROM|WHERE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|IF|NOT|EXISTS|PRIMARY|KEY|INDEX|ON|JOIN|LEFT|RIGHT|INNER|ORDER|BY|GROUP|LIMIT|ASC|DESC|AND|OR|AS|NULL|DEFAULT|CONFLICT|DO|TEXT|INTEGER|VARCHAR|BOOLEAN)\b/gi
      : /\b(const|let|var|function|return|if|else|for|while|switch|case|break|continue|class|extends|new|try|catch|finally|throw|async|await|import|export|from|default|true|false|null|undefined|def|elif|pass|lambda|with|yield|in|is|not|and|or|None|True|False|public|private|static|void|int|double|String|bool|final|echo|foreach|fn|struct|impl)\b/g;

    esc = esc.replace(kwRegex, function(m) { return hold("tok-kw", m); });
    esc = esc.replace(/\b(\d+(?:\.\d+)?)\b/g, function(m) { return hold("tok-num", m); });
    esc = esc.replace(/\b([a-zA-Z_]\w*)(?=\s*\()/g, function(m) { return hold("tok-fn", m); });
  }

  return esc.replace(/\u0000T(\d+)\u0000/g, function(_, idx) { return tokens[Number(idx)] || ""; });
}

function decodeLatexEntities(expr) {
  return String(expr || "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"');
}

function renderKatexExpr(expr, displayMode) {
  var clean = decodeLatexEntities(expr).trim();
  if (!clean) return "";
  if (typeof window.katex !== "undefined") {
    try {
      var rendered = window.katex.renderToString(clean, { displayMode: Boolean(displayMode), throwOnError: false });
      return displayMode ? ('<div class="math-display-wrap">' + rendered + '</div>') : rendered;
    } catch (_) {}
  }
  return displayMode
    ? ('<div class="math-display-wrap"><code>' + escapeHtml(clean) + '</code></div>')
    : ('<code class="inline-code">' + escapeHtml(clean) + '</code>');
}

function renderLatexInline(str) {
  // 1. Display math: $$...$$ and \[...\]
  str = str.replace(/\$\$([\s\S]+?)\$\$/g, function(_, expr) {
    return renderKatexExpr(expr, true);
  });
  str = str.replace(/\\\[([\s\S]+?)\\\]/g, function(_, expr) {
    return renderKatexExpr(expr, true);
  });
  // 2. Inline math: \(...\)
  str = str.replace(/\\\((.+?)\\\)/g, function(_, expr) {
    return renderKatexExpr(expr, false);
  });
  // 3. Inline math: $...$ (avoid matching currency like "$50" or "$10 to $20")
  str = str.replace(/\$([^\s$][^$\n]*?[^\s$]|[^\s$0-9])\$/g, function(m, expr) {
    if (/^\d[\d.,]*$/.test(expr.trim())) return m;
    return renderKatexExpr(expr, false);
  });
  return str;
}

function formatInline(str) {
  var parts = str.split(BT);
  var out = "";
  for (var i = 0; i < parts.length; i++) {
    if (i % 2 === 1) {
      out += '<code class="inline-code">' + parts[i] + '</code>';
    } else {
      // Extract & render LaTeX FIRST into placeholder tokens so * or _ inside equations never get mangled by Markdown bold/italic!
      var mathTokens = [];
      var holdMath = function(renderedHtml) {
        var idx = mathTokens.length;
        mathTokens.push(renderedHtml);
        return "\u0000M" + idx + "\u0000";
      };

      var seg = parts[i]
        .replace(/\$\$([\s\S]+?)\$\$/g, function(_, expr) { return holdMath(renderKatexExpr(expr, true)); })
        .replace(/\\\[([\s\S]+?)\\\]/g, function(_, expr) { return holdMath(renderKatexExpr(expr, true)); })
        .replace(/\\\((.+?)\\\)/g, function(_, expr) { return holdMath(renderKatexExpr(expr, false)); })
        .replace(/\$([^\s$][^$\n]*?[^\s$]|[^\s$0-9])\$/g, function(m, expr) {
          if (/^\d[\d.,]*$/.test(expr.trim())) return m;
          return holdMath(renderKatexExpr(expr, false));
        });

      seg = seg
        .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.+?)\*/g, "<em>$1</em>");

      out += seg.replace(/\u0000M(\d+)\u0000/g, function(_, idx) { return mathTokens[Number(idx)] || ""; });
    }
  }
  return out;
}

function langToExtension(lang) {
  var l = String(lang || "").toLowerCase().trim();
  var map = { html: "html", htm: "html", css: "css", javascript: "js", js: "js", ts: "ts", typescript: "ts", json: "json", python: "py", py: "py", sql: "sql", php: "php", dart: "dart", java: "java", xml: "xml", svg: "svg", markdown: "md", md: "md", bash: "sh", sh: "sh", csv: "csv", yaml: "yaml", yml: "yml", mermaid: "mmd" };
  return map[l] || "txt";
}

/* Robust CommonMark-style Line-by-Line Fenced Code Parser (handles nested fences & ~~~ cleanly) */
function parseMarkdownSegments(md) {
  var norm = String(md || "").replace(/\r\n/g, "\n");
  var lines = norm.split("\n");
  var segs = [];
  var textBuf = [];
  var inFence = false;
  var fenceChar = "";
  var fenceLen = 0;
  var codeLang = "";
  var codeBuf = [];

  var flushText = function() {
    if (textBuf.length > 0) {
      segs.push({ type: "text", content: textBuf.join("\n") });
      textBuf = [];
    }
  };

  for (var i = 0; i < lines.length; i++) {
    var line = lines[i];
    if (!inFence) {
      var openM = line.match(/^ {0,3}(`{3,}|~{3,})([^\n]*)$/);
      if (openM) {
        var fStr = openM[1];
        var info = (openM[2] || "").trim();
        // Backtick info strings cannot contain backticks (prevents misparsing inline ```code``` on one line)
        if (fStr[0] === BT && info.indexOf(BT) !== -1) {
          textBuf.push(line);
          continue;
        }
        flushText();
        inFence = true;
        fenceChar = fStr[0];
        fenceLen = fStr.length;
        codeLang = info.split(/\s+/)[0] || "code";
        codeBuf = [];
        continue;
      }
      textBuf.push(line);
    } else {
      var closeRe = fenceChar === BT
        ? new RegExp("^ {0,3}`{" + fenceLen + ",}[ \\t]*$")
        : new RegExp("^ {0,3}~{" + fenceLen + ",}[ \\t]*$");
      if (closeRe.test(line)) {
        segs.push({ type: "code", lang: codeLang, content: codeBuf.join("\n") });
        inFence = false;
        fenceChar = "";
        fenceLen = 0;
        codeLang = "";
        codeBuf = [];
      } else {
        codeBuf.push(line);
      }
    }
  }

  if (inFence) {
    segs.push({ type: "code", lang: codeLang, content: codeBuf.join("\n"), unclosed: true });
  } else {
    flushText();
  }
  return segs;
}

function renderSingleSegment(seg, turnIdx, isTransient) {
  if (!seg) return "";
  if (seg.type === "code") {
    var lang = seg.lang || "code";
    var body = seg.content || "";
    var lLow = lang.toLowerCase();

    if (lLow === "solarmind-doc") {
      return registerDocArtifactCard(body, turnIdx, Boolean(isTransient || seg.unclosed));
    }
    if (lLow === "mermaid" && !isTransient && !seg.unclosed) {
      var mIdx = state.mermaidRegistry.length;
      var mId = "mmd_" + turnIdx + "_" + mIdx + "_" + Math.random().toString(36).slice(2, 6);
      state.mermaidRegistry.push({ id: mId, code: body.trim() });
      return (
        '<div class="mermaid-wrap" id="wrap_' + mId + '">'
        + '<div class="mermaid-head">'
        +   '<span>Diagram (Mermaid)</span>'
        +   '<div class="code-head-btns">'
        +     '<button type="button" class="code-act-btn" onclick="toggleMermaidSource(\'' + mId + '\')">' + ICONS.code + ' Kode</button>'
        +     '<button type="button" class="code-act-btn" onclick="downloadMermaidSvg(\'' + mId + '\')">' + ICONS.download + ' .svg</button>'
        +   '</div>'
        + '</div>'
        + '<div class="mermaid-render" id="' + mId + '"><span style="font-size:12px;color:var(--text-muted)">Merender diagram...</span></div>'
        + '<pre class="mermaid-source"><code>' + escapeHtml(body) + '</code></pre>'
        + '</div>'
      );
    }

    var regIdx = -1;
    var hasDiff = false;
    if (!isTransient) {
      var normLang = langToExtension(lLow);
      var prevRef = state.lastCodeByLang[normLang];
      var diffPrevCode = (prevRef && prevRef.turnIdx !== turnIdx && prevRef.code !== body) ? prevRef.code : "";
      var diffPrevLabel = (prevRef && diffPrevCode) ? ("Giliran #" + (prevRef.turnIdx + 1)) : "";
      hasDiff = Boolean(diffPrevCode);
      regIdx = state.codeBlockRegistry.length;
      state.codeBlockRegistry.push({ turnIdx: turnIdx, lang: lLow, code: body, prevCode: diffPrevCode, prevLabel: diffPrevLabel });
      state.lastCodeByLang[normLang] = { turnIdx: turnIdx, code: body };
    }

    var isWeb = ["html", "htm", "svg"].indexOf(lLow) !== -1
      || (body.trim().indexOf("<!DOCTYPE") === 0 || body.trim().indexOf("<html") === 0);

    return (
      '<div class="code-wrap">'
      + '<div class="code-head">'
      +   '<span>' + escapeHtml(lang || "code") + '<span class="code-line-badge">' + body.split("\n").length + ' baris</span></span>'
      +   '<div class="code-head-btns">'
      +     (isWeb && regIdx !== -1 ? '<button type="button" class="code-act-btn preview-btn" onclick="openWebPreview(' + regIdx + ')">' + ICONS.play + ' Preview</button>' : '')
      +     (hasDiff && regIdx !== -1 ? '<button type="button" class="code-act-btn" onclick="openCodeDiff(' + regIdx + ')">' + ICONS.diff + ' Diff</button>' : '')
      +     (regIdx !== -1 ? '<button type="button" class="code-act-btn" onclick="downloadCodeBlock(' + regIdx + ')">' + ICONS.download + ' .' + langToExtension(lang) + '</button>' : '')
      +     '<button type="button" class="code-act-btn" onclick="copyCodeBlock(this)">' + ICONS.copy + ' ' + escapeHtml(t("copy")) + '</button>'
      +   '</div>'
      + '</div>'
      + '<pre><code>' + highlightCode(body, lLow) + '</code></pre>'
      + '</div>'
    );
  }

  var html = "";
  var lines = escapeHtml(seg.content || "").split("\n");
  var inUl = false, inOl = false, inTable = false, inMathBlock = false, mathBuf = [];

  var closeAll = function() {
    if (inUl) { html += "</ul>"; inUl = false; }
    if (inOl) { html += "</ol>"; inOl = false; }
    if (inTable) { html += "</tbody></table></div>"; inTable = false; }
  };

  for (var i = 0; i < lines.length; i++) {
    var line = lines[i];
    var trim = line.trim();

    // Multi-line display math blocks: $$ ... $$ or \[ ... \]
    if (!inMathBlock && (trim === "$$" || trim === "\\[" || (/^\\\[/.test(trim) && !/\\\]$/.test(trim)) || (/^\$\$/.test(trim) && !/\$\$$/.test(trim) && trim.length > 2))) {
      closeAll();
      inMathBlock = true;
      mathBuf = [];
      var afterOpen = trim.replace(/^(\$\$|\\\[)/, "").trim();
      if (afterOpen) mathBuf.push(afterOpen);
      continue;
    }
    if (inMathBlock) {
      if (trim === "$$" || trim === "\\]" || /\\\]$/.test(trim) || /\$\$$/.test(trim)) {
        var beforeClose = trim.replace(/(\$\$|\\\])$/, "").trim();
        if (beforeClose) mathBuf.push(beforeClose);
        inMathBlock = false;
        html += renderKatexExpr(mathBuf.join("\n"), true);
        mathBuf = [];
      } else {
        mathBuf.push(line);
      }
      continue;
    }
    // Single-line display math: \[ ... \] or $$ ... $$
    if ((/^\\\[[\s\S]+\\\]$/.test(trim)) || (/^\$\$[\s\S]+\$\$$/.test(trim) && trim.length > 4)) {
      closeAll();
      var singleExpr = trim.replace(/^(\$\$|\\\[)/, "").replace(/(\$\$|\\\])$/, "");
      html += renderKatexExpr(singleExpr, true);
      continue;
    }

    if (!trim) { closeAll(); continue; }

    if (trim.indexOf("|") === 0 && trim.lastIndexOf("|") > 0) {
      var cells = trim.slice(1, trim.endsWith("|") ? -1 : trim.length).split("|").map(function(s) { return s.trim(); });
      var isSep = cells.every(function(cell) { return /^:?-{3,}:?$/.test(cell); });
      if (!inTable && !isSep) {
        if (inUl) { html += "</ul>"; inUl = false; }
        if (inOl) { html += "</ol>"; inOl = false; }
        html += '<div class="md-table-wrap"><table><thead><tr>';
        for (var th = 0; th < cells.length; th++) html += "<th>" + formatInline(cells[th]) + "</th>";
        html += "</tr></thead><tbody>";
        inTable = true;
        continue;
      } else if (inTable && isSep) {
        continue;
      } else if (inTable) {
        html += "<tr>";
        for (var td = 0; td < cells.length; td++) html += "<td>" + formatInline(cells[td]) + "</td>";
        html += "</tr>";
        continue;
      }
    } else if (inTable) {
      closeAll();
    }

    if (/^---+$/.test(trim)) { closeAll(); html += "<hr />"; }
    else if (/^&gt;\s?/.test(trim)) { closeAll(); html += "<blockquote>" + formatInline(trim.replace(/^&gt;\s?/, "")) + "</blockquote>"; }
    else if (/^###\s+/.test(trim)) { closeAll(); html += "<h3>" + formatInline(trim.replace(/^###\s+/, "")) + "</h3>"; }
    else if (/^##\s+/.test(trim)) { closeAll(); html += "<h2>" + formatInline(trim.replace(/^##\s+/, "")) + "</h2>"; }
    else if (/^#\s+/.test(trim)) { closeAll(); html += "<h1>" + formatInline(trim.replace(/^#\s+/, "")) + "</h1>"; }
    else if (/^[-*]\s+/.test(trim)) {
      if (inOl) { html += "</ol>"; inOl = false; }
      if (!inUl) { html += "<ul>"; inUl = true; }
      html += "<li>" + formatInline(trim.replace(/^[-*]\s+/, "")) + "</li>";
    } else if (/^\d+\.\s+/.test(trim)) {
      if (inUl) { html += "</ul>"; inUl = false; }
      if (!inOl) { html += "<ol>"; inOl = true; }
      html += "<li>" + formatInline(trim.replace(/^\d+\.\s+/, "")) + "</li>";
    } else {
      closeAll();
      html += "<p>" + formatInline(line) + "</p>";
    }
  }
  if (inMathBlock && mathBuf.length > 0) {
    html += renderKatexExpr(mathBuf.join("\n"), true);
  }
  closeAll();
  return html;
}

function renderMarkdown(md, turnIdx, isTransient) {
  var segs = parseMarkdownSegments(md);
  var out = "";
  for (var i = 0; i < segs.length; i++) {
    out += renderSingleSegment(segs[i], turnIdx, isTransient);
  }
  return out;
}

function sanitizeMermaidCode(rawCode) {
  var code = String(rawCode || "").replace(/\r\n/g, "\n").trim();
  // Normalize smart quotes & stray backticks
  code = code.replace(/[\u201C\u201D]/g, '"').replace(/[\u2018\u2019]/g, "'");
  code = code.replace(/^```(?:mermaid)?\s*/i, "").replace(/```$/g, "").trim();

  var lines = code.split("\n");
  var firstNonEmpty = "";
  for (var f = 0; f < lines.length; f++) {
    if (lines[f].trim()) { firstNonEmpty = lines[f].trim().toLowerCase(); break; }
  }
  var isFlow = firstNonEmpty.indexOf("flowchart") === 0 || firstNonEmpty.indexOf("graph") === 0;

  var fixedLines = lines.map(function(line) {
    var s = line;
    // Fix common arrow typos
    s = s.replace(/--\s+>/g, "-->").replace(/-\.\s+->/g, "-.->");

    if (isFlow) {
      // 1. Quote edge labels containing special chars like (), :, /, <, >: -->|label| -> -->|"label"|
      s = s.replace(/\|([^|\n]+)\|/g, function(m, lbl) {
        var tLbl = lbl.trim();
        if (!tLbl || (tLbl[0] === '"' && tLbl[tLbl.length - 1] === '"')) return m;
        if (/[()[\]{}:/<>"';]/.test(tLbl)) {
          return '|"' + tLbl.replace(/"/g, "'") + '"|';
        }
        return m;
      });

      // 2. Quote square-bracket node labels ID[Label (Detail)] -> ID["Label (Detail)"]
      //    while preserving valid Mermaid shapes: [(Cylinder)], [[Subroutine]], [/Parallelogram/], [\Trapezoid\]
      s = s.replace(/\b([A-Za-z_][A-Za-z0-9_-]*)\[([^\]\n]+)\]/g, function(m, id, lbl) {
        var tLbl = lbl.trim();
        if (!tLbl) return m;
        if (tLbl[0] === '"' && tLbl[tLbl.length - 1] === '"') return m;
        // Preserve valid Mermaid double/shape brackets
        if ((tLbl[0] === "(" && tLbl[tLbl.length - 1] === ")") ||
            (tLbl[0] === "[" && tLbl[tLbl.length - 1] === "]") ||
            (tLbl[0] === "/" && (tLbl[tLbl.length - 1] === "/" || tLbl[tLbl.length - 1] === "\\")) ||
            (tLbl[0] === "\\" && (tLbl[tLbl.length - 1] === "/" || tLbl[tLbl.length - 1] === "\\"))) {
          return m;
        }
        if (/[()[\]{}:/<>"';&,]/.test(tLbl)) {
          return id + '["' + tLbl.replace(/"/g, "'") + '"]';
        }
        return m;
      });

      // 3. Quote diamond node labels ID{Valid (exp, sig)?} -> ID{"Valid (exp, sig)?"}
      //    while preserving hexagon {{...}}
      s = s.replace(/\b([A-Za-z_][A-Za-z0-9_-]*)\{([^{}\n]+)\}/g, function(m, id, lbl) {
        var tLbl = lbl.trim();
        if (!tLbl || (tLbl[0] === '"' && tLbl[tLbl.length - 1] === '"')) return m;
        if (/[()[\]:/<>"';&,]/.test(tLbl)) {
          return id + '{"' + tLbl.replace(/"/g, "'") + '"}';
        }
        return m;
      });

      // 4. Quote subgraph titles with spaces/special chars: subgraph Auth Server (JWT) -> subgraph Auth_Server ["Auth Server (JWT)"]
      var subM = s.match(/^(\s*subgraph\s+)([^"\[\n]+)$/i);
      if (subM && /[():/]/.test(subM[2])) {
        var cleanTitle = subM[2].trim().replace(/"/g, "'");
        var safeId = "sg_" + cleanTitle.replace(/[^A-Za-z0-9]/g, "_").slice(0, 24);
        s = subM[1] + safeId + '["' + cleanTitle + '"]';
      }
    }
    return s;
  });

  return fixedLines.join("\n");
}

function cleanupMermaidTempNodes(svgId) {
  var stray = document.getElementById("d" + svgId) || document.getElementById(svgId);
  if (stray && stray.parentNode === document.body) {
    try { document.body.removeChild(stray); } catch (_) {}
  }
}

function fixMermaidWithAi(mId) {
  var item = state.mermaidRegistry.find(function(x) { return x.id === mId; });
  if (!item) return;
  var inp = document.getElementById("promptInput");
  inp.value = "Perbaiki syntax error pada diagram Mermaid v11 berikut (bungkus semua label yang berisi tanda kurung atau titik dua dengan tanda kutip ganda) dan tampilkan ulang dalam blok ```mermaid yang valid:\n\n" + FENCE + "mermaid\n" + item.code + "\n" + FENCE;
  autoGrow(inp);
  updateTokenMeter();
  inp.focus();
  sendPrompt();
}

async function renderPendingMermaid(retryCount) {
  if (!state.mermaidRegistry.length) return;
  if (typeof window.mermaid === "undefined") {
    var tries = Number(retryCount) || 0;
    if (tries < 12) {
      setTimeout(function() { renderPendingMermaid(tries + 1); }, 350);
    }
    return;
  }
  try {
    window.mermaid.initialize({
      startOnLoad: false,
      theme: state.theme === "dark" ? "dark" : "default",
      securityLevel: "loose",
      suppressErrorRendering: true
    });
    for (var i = 0; i < state.mermaidRegistry.length; i++) {
      var item = state.mermaidRegistry[i];
      var target = document.getElementById(item.id);
      if (!target) continue;
      var svgId = "svg_" + item.id;
      try {
        var res = await window.mermaid.render(svgId, item.code);
        target.innerHTML = res.svg;
      } catch (err1) {
        cleanupMermaidTempNodes(svgId);
        // Retry automatically with sanitized Mermaid code!
        try {
          var sanitized = sanitizeMermaidCode(item.code);
          var res2 = await window.mermaid.render(svgId + "_fix", sanitized);
          target.innerHTML = res2.svg;
        } catch (err2) {
          cleanupMermaidTempNodes(svgId + "_fix");
          var errMsg = String((err2 && err2.message) || (err1 && err1.message) || "Syntax error").split("\n")[0].slice(0, 140);
          target.innerHTML =
            '<div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:100%;text-align:center">'
            + '<pre style="color:var(--err-text);font-size:12px;margin:0;white-space:pre-wrap">Diagram syntax error: ' + escapeHtml(errMsg) + '</pre>'
            + '<button type="button" class="btn btn-primary pcon-fix-btn" onclick="fixMermaidWithAi(\'' + item.id + '\')">' + ICONS.spark + '<span>Perbaiki Diagram (AI)</span></button>'
            + '</div>';
        }
      }
    }
  } catch (_) {}
}

function toggleMermaidSource(mId) {
  var wrap = document.getElementById("wrap_" + mId);
  if (wrap) wrap.classList.toggle("show-code");
}

function downloadMermaidSvg(mId) {
  var el = document.getElementById(mId);
  var svg = el && el.querySelector("svg");
  if (!svg) { showToast("Diagram belum siap diunduh."); return; }
  downloadFile("solarmind_diagram.svg", svg.outerHTML, "image/svg+xml");
}

/* Split-Screen Multi-File Live Web Preview + Project ZIP Builder */
function composePreviewHtmlFromFiles() {
  var htmlRaw = String((state.previewFiles && state.previewFiles.html) || "");
  var cssRaw = String((state.previewFiles && state.previewFiles.css) || "").trim();
  var jsRaw = String((state.previewFiles && state.previewFiles.js) || "").trim();

  if (htmlRaw.trim().toLowerCase().indexOf("<svg") === 0 && !cssRaw && !jsRaw) {
    return htmlRaw;
  }

  var doc = htmlRaw;
  if (doc.toLowerCase().indexOf("<html") === -1) {
    doc = "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\">\n"
      + (cssRaw ? "<style>\n" + cssRaw + "\n</style>\n" : "")
      + "</head>\n<body>\n" + doc + "\n"
      + (jsRaw ? "<script>\n" + jsRaw + "\n<\/script>\n" : "")
      + "</body>\n</html>";
  } else {
    if (cssRaw) {
      doc = doc.replace(/<link\b[^>]*rel=["']stylesheet["'][^>]*href=["'](?!https?:\/\/|\/\/)[^"']+\.css[^"']*["'][^>]*>/gi, "");
      if (/<\/head>/i.test(doc)) doc = doc.replace(/<\/head>/i, "<style>\n" + cssRaw + "\n</style>\n</head>");
      else doc = "<style>\n" + cssRaw + "\n</style>\n" + doc;
    }
    if (jsRaw) {
      doc = doc.replace(/<script\b[^>]*src=["'](?!https?:\/\/|\/\/)[^"']+\.js[^"']*["'][^>]*>\s*<\/script>/gi, "");
      if (/<\/body>/i.test(doc)) doc = doc.replace(/<\/body>/i, "<script>\n" + jsRaw + "\n<\/script>\n</body>");
      else doc = doc + "\n<script>\n" + jsRaw + "\n<\/script>";
    }
  }
  return doc;
}

function openDirectWebPreview(htmlCode, cssCode, jsCode, fromCodeStudio) {
  state.previewReturnView = fromCodeStudio ? "code" : "";
  if (state.view !== "chat") {
    navigateTo("chat", null, true);
  }
  state.previewFiles = {
    html: String(htmlCode || ""),
    css: String(cssCode || ""),
    js: String(jsCode || "")
  };
  state.previewActiveFile = "html";

  var htmlDoc = composePreviewHtmlFromFiles();
  state.previewHtmlContent = htmlDoc;
  state.previewOpen = true;
  state.previewFullscreen = Boolean(fromCodeStudio);
  clearPreviewConsole();
  loadPreviewContentIntoFrame(htmlDoc);
  renderPreviewFileTabs();
  setPreviewTab("preview");
  setPreviewViewport("desktop");

  var split = document.getElementById("chatSplitShell");
  if (split) {
    split.classList.add("preview-open");
    split.classList.toggle("preview-fullscreen", Boolean(fromCodeStudio));
  }

  if (window.innerWidth >= 960 && !state.sidebarCollapsed) {
    state.sidebarCollapsed = true;
    applySidebarState();
  }
}

function openWebPreview(regIdx) {
  var item = state.codeBlockRegistry[regIdx];
  if (!item) return;

  var fromCodeStudio = (state.view === "code");
  var siblingCss = [];
  var siblingJs = [];
  if (item.lang !== "svg") {
    for (var i = 0; i < state.codeBlockRegistry.length; i++) {
      var b = state.codeBlockRegistry[i];
      if (b.turnIdx === item.turnIdx && i !== regIdx) {
        if (b.lang === "css") siblingCss.push(b.code);
        if (b.lang === "js" || b.lang === "javascript") siblingJs.push(b.code);
      }
    }
  }

  openDirectWebPreview(item.code || "", siblingCss.join("\n\n"), siblingJs.join("\n\n"), fromCodeStudio);
}

function renderPreviewFileTabs() {
  var box = document.getElementById("previewFileTabs");
  if (!box) return;
  var files = [
    { key: "html", label: "index.html" },
    { key: "css", label: "style.css" },
    { key: "js", label: "script.js" }
  ];
  var html = "";
  for (var i = 0; i < files.length; i++) {
    var f = files[i];
    var act = state.previewActiveFile === f.key;
    var hasContent = Boolean(state.previewFiles && state.previewFiles[f.key] && state.previewFiles[f.key].trim());
    html += '<button type="button" class="pedit-file-tab' + (act ? " active" : "") + '" onclick="switchPreviewFile(\'' + f.key + '\')">'
      + f.label + (hasContent ? "" : " (+)")
      + '</button>';
  }
  box.innerHTML = html;
}

function switchPreviewFile(fileKey) {
  var ed = document.getElementById("previewCodeEditor");
  if (ed && state.previewFiles) {
    state.previewFiles[state.previewActiveFile] = ed.value;
  }
  state.previewActiveFile = fileKey;
  renderPreviewFileTabs();
  if (ed) {
    ed.value = (state.previewFiles && state.previewFiles[fileKey]) || "";
    updatePreviewEditorMeta();
    ed.focus();
  }
}

function onPreviewEditorInput() {
  var ed = document.getElementById("previewCodeEditor");
  if (ed && state.previewFiles) {
    state.previewFiles[state.previewActiveFile] = ed.value;
  }
  updatePreviewEditorMeta();
}

/* Zero-Dependency Pure-JS PKZIP Builder (CRC32 + STORE) */
function crc32Bytes(bytes) {
  var c = 0xFFFFFFFF;
  for (var i = 0; i < bytes.length; i++) {
    c ^= bytes[i];
    for (var k = 0; k < 8; k++) c = (c >>> 1) ^ (0xEDB88320 & (-(c & 1)));
  }
  return (c ^ 0xFFFFFFFF) >>> 0;
}

function buildZipBlob(entries) {
  var enc = new TextEncoder();
  var localParts = [];
  var centralParts = [];
  var offset = 0;

  for (var i = 0; i < entries.length; i++) {
    var nameBytes = enc.encode(entries[i].name);
    var dataBytes = enc.encode(entries[i].content);
    var crc = crc32Bytes(dataBytes);

    var lfh = new Uint8Array(30 + nameBytes.length);
    var lv = new DataView(lfh.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true);
    lv.setUint16(8, 0, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, dataBytes.length, true);
    lv.setUint32(22, dataBytes.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lfh.set(nameBytes, 30);
    localParts.push(lfh, dataBytes);

    var cdh = new Uint8Array(46 + nameBytes.length);
    var cv = new DataView(cdh.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, dataBytes.length, true);
    cv.setUint32(24, dataBytes.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint32(42, offset, true);
    cdh.set(nameBytes, 46);
    centralParts.push(cdh);

    offset += lfh.length + dataBytes.length;
  }

  var cdSize = 0;
  for (var j = 0; j < centralParts.length; j++) cdSize += centralParts[j].length;
  var eocd = new Uint8Array(22);
  var ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, cdSize, true);
  ev.setUint32(16, offset, true);

  return new Blob(localParts.concat(centralParts).concat([eocd]), { type: "application/zip" });
}

function downloadPreviewZip() {
  if (!state.previewFiles || (!state.previewFiles.html && !state.previewHtmlContent)) return;
  var ed = document.getElementById("previewCodeEditor");
  if (state.previewTab === "editor" && ed) {
    state.previewFiles[state.previewActiveFile] = ed.value;
  }

  var htmlOut = state.previewFiles.html || state.previewHtmlContent || "";
  var cssOut = (state.previewFiles.css || "").trim();
  var jsOut = (state.previewFiles.js || "").trim();

  // If separate CSS/JS exist, auto-link them cleanly in index.html for the ZIP project
  if (cssOut && htmlOut.indexOf("style.css") === -1) {
    if (/<\/head>/i.test(htmlOut)) htmlOut = htmlOut.replace(/<\/head>/i, '  <link rel="stylesheet" href="style.css" />\n</head>');
    else htmlOut = '<link rel="stylesheet" href="style.css" />\n' + htmlOut;
  }
  if (jsOut && htmlOut.indexOf("script.js") === -1) {
    if (/<\/body>/i.test(htmlOut)) htmlOut = htmlOut.replace(/<\/body>/i, '  <script src="script.js"><\/script>\n</body>');
    else htmlOut = htmlOut + '\n<script src="script.js"><\/script>';
  }

  var files = [{ name: "index.html", content: htmlOut }];
  if (cssOut) files.push({ name: "style.css", content: cssOut });
  if (jsOut) files.push({ name: "script.js", content: jsOut });
  files.push({ name: "README.txt", content: "Diekspor dari SolarMind Council v6.0 Multi-File Preview.\nBuka index.html di browser untuk menjalankan proyek.\n" });

  var blob = buildZipBlob(files);
  var url = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = url;
  a.download = "solarmind-project.zip";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("Proyek diunduh sebagai solarmind-project.zip (" + files.length + " file)!");
}

function togglePreviewFullscreen() {
  state.previewFullscreen = !state.previewFullscreen;
  document.getElementById("chatSplitShell").classList.toggle("preview-fullscreen", state.previewFullscreen);
}

function setPreviewViewport(vp) {
  var stage = document.getElementById("previewStage");
  stage.classList.toggle("mobile-vp", vp === "mobile");
  document.getElementById("prevDesktopBtn").classList.toggle("active", vp === "desktop");
  document.getElementById("prevMobileBtn").classList.toggle("active", vp === "mobile");
}

function reloadPreviewFrame() {
  clearPreviewConsole();
  var frame = document.getElementById("previewFrame");
  state.previewHandshakeOk = false;
  frame.srcdoc = "";
  setTimeout(function() { loadPreviewContentIntoFrame(state.previewHtmlContent); }, 30);
}

function downloadPreviewHtml() {
  if (!state.previewHtmlContent) return;
  downloadFile("solarmind_preview.html", state.previewHtmlContent, "text/html");
}

function closePreviewPane() {
  var retView = state.previewReturnView || "";
  state.previewReturnView = "";
  state.previewOpen = false;
  state.previewFullscreen = false;
  var split = document.getElementById("chatSplitShell");
  if (split) {
    split.classList.remove("preview-open", "preview-fullscreen");
  }
  var frame = document.getElementById("previewFrame");
  if (frame) frame.srcdoc = "";
  if (retView === "code" && state.view !== "code") {
    navigateTo("code", null, true);
  }
}

function downloadCodeBlock(regIdx) {
  var item = state.codeBlockRegistry[regIdx];
  if (!item) return;
  var ext = langToExtension(item.lang);
  downloadFile("solarmind_code_" + (regIdx + 1) + "." + ext, item.code, "text/plain");
}

function copyTurn(turnIdx, btn) {
  var chat = getActiveChat();
  if (!chat || !chat.turns[turnIdx]) return;
  navigator.clipboard.writeText(chat.turns[turnIdx].finalReply || "").then(function() {
    btn.innerHTML = ICONS.check;
    btn.style.color = "var(--ok)";
    showToast(t("copied"));
    setTimeout(function() { btn.innerHTML = ICONS.copy; btn.style.color = ""; }, 1500);
  });
}

function copyUserPrompt(turnIdx) {
  closeAllMenus();
  var chat = getActiveChat();
  if (!chat || !chat.turns[turnIdx]) return;
  navigator.clipboard.writeText(chat.turns[turnIdx].prompt || "").then(function() { showToast(t("copied")); });
}

function copyCodeBlock(btn) {
  var pre = btn.closest(".code-wrap").querySelector("pre");
  if (!pre) return;
  navigator.clipboard.writeText(pre.textContent).then(function() {
    var orig = btn.innerHTML;
    btn.innerHTML = ICONS.check + " " + escapeHtml(t("copied"));
    setTimeout(function() { btn.innerHTML = orig; }, 1400);
  });
}

/* Multi-Format Export */
function buildStyledExportHtml(title, bodyHtml) {
  return '<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><title>' + escapeHtml(title) + '</title>'
    + '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">'
    + '<style>body{font-family:system-ui,-apple-system,sans-serif;max-width:820px;margin:32px auto;padding:0 20px;color:#0f172a;line-height:1.68;}'
    + 'h1,h2,h3{color:#0f172a;} .prompt-box{background:#f1f5f9;border-left:4px solid #f59e0b;padding:12px 16px;border-radius:8px;margin:16px 0;white-space:pre-wrap;}'
    + 'pre{background:#0f172a;color:#e2e8f0;padding:14px;border-radius:8px;overflow-x:auto;font-size:13px;} code{font-family:monospace;}'
    + 'table{width:100%;border-collapse:collapse;margin:14px 0;} th,td{border:1px solid #cbd5e1;padding:8px 10px;text-align:left;} th{background:#f8fafc;}'
    + '.code-head,.mermaid-head{display:none;} hr{border:none;border-top:1px solid #cbd5e1;margin:24px 0;} @media print{body{margin:0;max-width:100%;}}</style>'
    + '</head><body>' + bodyHtml + '</body></html>';
}

function openPrintPdfWindow(title, htmlDoc) {
  var win = window.open("", "_blank");
  if (!win) {
    showToast("Izinkan pop-up browser untuk ekspor PDF, atau unduh format HTML.");
    return;
  }
  win.document.open();
  win.document.write(htmlDoc);
  win.document.close();
  setTimeout(function() { win.focus(); win.print(); }, 350);
}

function exportTurnFormat(turnIdx, fmt) {
  closeAllMenus();
  var chat = getActiveChat();
  if (!chat || !chat.turns[turnIdx]) return;
  var tn = chat.turns[turnIdx];
  var base = (chat.title || "solarmind").replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 28) + "_t" + (turnIdx + 1);

  if (fmt === "md") {
    var md = "# " + chat.title + "\n\n## Prompt\n\n" + tn.prompt + "\n\n## SolarMind Council\n\n" + (tn.finalReply || "") + "\n";
    downloadFile(base + ".md", md, "text/markdown");
  } else if (fmt === "txt") {
    var txt = chat.title + "\n\nPROMPT:\n" + tn.prompt + "\n\nJAWABAN:\n" + (tn.finalReply || "") + "\n";
    downloadFile(base + ".txt", txt, "text/plain");
  } else if (fmt === "json") {
    var obj = { title: chat.title, exportedAt: new Date().toISOString(), prompt: tn.prompt, mode: tn.mode, synthesizer: tn.synthModelUsed, latencyMs: tn.totalMs, reply: tn.finalReply, workers: tn.workers };
    downloadFile(base + ".json", JSON.stringify(obj, null, 2), "application/json");
  } else if (fmt === "html" || fmt === "pdf") {
    var content = "<h1>" + escapeHtml(chat.title) + "</h1><div class='prompt-box'><strong>Prompt:</strong><br/>" + escapeHtml(tn.prompt) + "</div>" + renderMarkdown(tn.finalReply || "", -1, true);
    var doc = buildStyledExportHtml(chat.title, content);
    if (fmt === "html") downloadFile(base + ".html", doc, "text/html");
    else openPrintPdfWindow(chat.title, doc);
  }
}

function exportCurrentChatFormat(fmt) {
  closeAllMenus();
  var chat = getActiveChat();
  if (!chat || chat.turns.length === 0) return;
  var base = (chat.title || "solarmind").replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 32);

  if (fmt === "md") {
    var md = "# " + chat.title + "\n\n";
    for (var i = 0; i < chat.turns.length; i++) {
      var tn = chat.turns[i];
      md += "## User\n\n" + tn.prompt + "\n\n## SolarMind\n\n" + (tn.finalReply || tn.error || "") + "\n\n---\n\n";
    }
    downloadFile(base + ".md", md, "text/markdown");
  } else if (fmt === "pdf") {
    var body = "<h1>" + escapeHtml(chat.title) + "</h1>";
    for (var j = 0; j < chat.turns.length; j++) {
      var tr = chat.turns[j];
      body += "<div class='prompt-box'><strong>User:</strong><br/>" + escapeHtml(tr.prompt) + "</div>" + renderMarkdown(tr.finalReply || tr.error || "", -1, true) + "<hr/>";
    }
    openPrintPdfWindow(chat.title, buildStyledExportHtml(chat.title, body));
  }
}

async function exportAllBackup() {
  var chatsToExport = state.chats;
  var memsToExport = state.userMemories || [];
  if (state.serverStatus.dbConfigured) {
    try {
      var r = await fetch("/api/chats/export", { headers: apiHeaders() });
      if (r.ok) {
        var d = await r.json();
        chatsToExport = d.chats || [];
        if (Array.isArray(d.userMemories)) memsToExport = d.userMemories;
      }
    } catch (_) {}
  }
  var payload = JSON.stringify({ chats: chatsToExport, settings: buildSettingsPayload(), userMemories: memsToExport }, null, 2);
  downloadFile("solarmind_backup_" + new Date().toISOString().slice(0, 10) + ".json", payload, "application/json");
}

function importAllBackup(ev) {
  var file = ev.target.files && ev.target.files[0];
  ev.target.value = "";
  if (!file) return;
  var reader = new FileReader();
  reader.onload = async function() {
    try {
      var data = JSON.parse(String(reader.result || "{}"));
      if (!Array.isArray(data.chats)) {
        showToast("Format file backup JSON tidak valid.");
        return;
      }
      if (state.serverStatus.dbConfigured) {
        var r = await fetch("/api/chats/import", {
          method: "POST",
          headers: apiHeaders(),
          body: JSON.stringify({ chats: data.chats, userMemories: Array.isArray(data.userMemories) ? data.userMemories : [] })
        });
        if (data.settings && typeof data.settings === "object") {
          try {
            await fetch("/api/settings", { method: "PUT", headers: apiHeaders(), body: JSON.stringify(data.settings) });
          } catch (_) {}
        }
        if (r.ok) {
          var res = await r.json();
          await loadFromStorage();
          showToast(t("importedOk", { n: res.importedCount || data.chats.length }));
        }
      } else {
        state.chats = data.chats.map(function(c) { c.loaded = true; return c; });
        if (Array.isArray(data.userMemories)) {
          state.userMemories = data.userMemories;
          localStorage.setItem("sm64_user_mem", JSON.stringify(state.userMemories));
        }
        saveLocalChatsFallback();
        renderHistory();
        renderChat();
        showToast(t("importedOk", { n: state.chats.length }));
      }
    } catch (_) {
      showToast("Gagal membaca file backup JSON.");
    }
  };
  reader.readAsText(file);
}

async function migrateLocalToD1() {
  if (!state.serverStatus.dbConfigured) return;
  var local = loadLocalChats();
  if (local.length === 0) return;
  try {
    var r = await fetch("/api/chats/import", {
      method: "POST",
      headers: apiHeaders(),
      body: JSON.stringify({ chats: local })
    });
    if (r.ok) {
      var d = await r.json();
      localStorage.removeItem("sm2_chats");
      document.getElementById("migrateLocalBtn").style.display = "none";
      await loadFromStorage();
      showToast(t("migratedOk", { n: d.importedCount || local.length }));
    }
  } catch (_) {}
}

function downloadFile(filename, content, mime) {
  var blob = new Blob([content], { type: mime + ";charset=utf-8" });
  var url = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/* ============================================================================
   15. SETTINGS PAGE LOGIC
   ============================================================================ */
function setSecretBadge(id, isServer, count) {
  var el = document.getElementById(id);
  if (!el) return;
  var n = Number(count) || 0;
  el.textContent = isServer ? ("Server Secret" + (n > 1 ? (" (" + n + " keys)") : " Aktif")) : "Opsional / Lokal";
  el.classList.toggle("off", !isServer);
}

function getAllPresets() {
  return BUILTIN_PRESETS.concat(state.customPresets || []);
}

function populateSettingsPage(skipSnapshot) {
  switchSettingsTab(state.settingsTab || "appearance");

  ensureApiKeyAccountsLoaded();
  state.draftKeyAccounts = JSON.parse(JSON.stringify(state.apiKeyAccounts));
  renderApiKeysManager();
  document.getElementById("optSynthModel").value = state.synthModel;
  document.getElementById("optSystem").value = state.systemPrompt;
  document.getElementById("optNickname").value = state.personalization.nickname || "";
  document.getElementById("optAboutMe").value = state.personalization.aboutMe || "";

  var isEn = state.lang === "en";
  renderCustomSelect("csTone", [
    { value: "balanced", label: isEn ? "Balanced (Default)" : "Seimbang (Default)" },
    { value: "friendly", label: isEn ? "Friendly & Warm" : "Ramah & Hangat" },
    { value: "professional", label: isEn ? "Professional / Business" : "Profesional / Bisnis" },
    { value: "academic", label: isEn ? "Academic / Formal" : "Akademik & Ilmiah" },
    { value: "casual", label: isEn ? "Casual & Relaxed" : "Santai & Komunikatif" },
    { value: "creative", label: isEn ? "Creative & Expressive" : "Kreatif & Ekspresif" }
  ], state.personalization.tone || "balanced", function(v) { state.personalization.tone = v; });

  renderCustomSelect("csLength", [
    { value: "concise", label: isEn ? "Concise & Short" : "Ringkas & Padat" },
    { value: "balanced", label: isEn ? "Balanced" : "Seimbang" },
    { value: "detailed", label: isEn ? "In-Depth & Detailed" : "Mendalam & Lengkap" }
  ], state.personalization.length || "balanced", function(v) { state.personalization.length = v; });

  renderCustomSelect("csDepth", [
    { value: "beginner", label: isEn ? "Beginner-Friendly" : "Ramah Pemula" },
    { value: "intermediate", label: isEn ? "Intermediate" : "Menengah" },
    { value: "expert", label: isEn ? "Expert / Technical" : "Ahli / Teknis Mendalam" }
  ], state.personalization.depth || "intermediate", function(v) { state.personalization.depth = v; });

  renderCustomSelect("csFormat", [
    { value: "auto", label: isEn ? "Adaptive (Auto)" : "Otomatis (Adaptif)" },
    { value: "bullets", label: isEn ? "Bullets & Tables" : "Poin & Tabel" },
    { value: "prose", label: isEn ? "Flowing Paragraphs" : "Prosa Mengalir" },
    { value: "code", label: isEn ? "Code-First & Examples" : "Fokus Kode & Contoh" }
  ], state.personalization.format || "auto", function(v) { state.personalization.format = v; });

  renderUserMemorySettingsUI();
  renderPresetSelector();
  renderCustomPresetsList();
  renderPromptTemplatesList();

  renderCustomSelect("csSynthProv", [
    { value: "auto", label: "Auto (Semua Platform Aktif)" },
    { value: "groq", label: "Groq" },
    { value: "gemini", label: "Google AI Studio" },
    { value: "openrouter", label: "OpenRouter (:free)" },
    { value: "nvidia", label: "NVIDIA NIM" }
  ], VALID_PROVIDERS.indexOf(state.synthProv) !== -1 ? state.synthProv : "auto", function(v) {
    state.synthProv = v;
    state.synthCustomMode = false;
    renderSynthModelSelector();
  });

  if (!skipSnapshot) captureSettingsSnapshot();
  renderAccountSecurityUI();
  loadAdminUsersList();
  if (typeof renderAndroidPasskeySettingsUI === "function") renderAndroidPasskeySettingsUI();
  if (typeof renderOfflineTtsPacksUI === "function") renderOfflineTtsPacksUI();
  if (typeof renderCodeStudioSettingsUI === "function") renderCodeStudioSettingsUI();
  syncReasoningUI();

  var hasOldLocal = state.serverStatus.dbConfigured && loadLocalChats().length > 0;
  document.getElementById("migrateLocalBtn").style.display = hasOldLocal ? "inline-flex" : "none";

  state.draftWorkersEditor = JSON.parse(JSON.stringify(state.workers));
  state.synthCustomMode = false;
  renderLiveCatalogStrip();
  renderWorkerEditor();
  renderSynthModelSelector();
  syncColorControlsUI();
  if (typeof syncSurfaceControlsUI === "function") syncSurfaceControlsUI();
  syncScaleAndDensityUI();
  syncTempUI();
  renderFoldersManageList();
  updateConnIcons();
  setSettingsDirty(false);
  loadModelHealthPanel();
  if (!state.catalogFetchedAt || (Date.now() - state.catalogFetchedAt) > 10 * 60 * 1000) {
    discoverLiveModels(false);
  }
}

function renderPresetSelector() {
  var all = getAllPresets();
  var opts = [{ value: "", label: "-- Pilih Preset System Prompt --" }];
  for (var i = 0; i < all.length; i++) opts.push({ value: all[i].id, label: all[i].name });
  renderCustomSelect("csSysPreset", opts, state.selectedPresetId || "", function(val) {
    state.selectedPresetId = val;
    if (!val) return;
    var found = getAllPresets().find(function(x) { return x.id === val; });
    if (found) {
      document.getElementById("optSystem").value = found.prompt;
      showToast("Preset diterapkan: " + found.name);
    }
  });
}

function renderCustomPresetsList() {
  var box = document.getElementById("customPresetsList");
  if (!box) return;
  if (!state.customPresets.length) { box.innerHTML = ""; return; }
  var html = "";
  for (var i = 0; i < state.customPresets.length; i++) {
    var p = state.customPresets[i];
    html += '<span class="manage-chip">'
      + '<span style="cursor:pointer" onclick="applyCustomPresetByIdx(' + i + ')">' + escapeHtml(p.name) + '</span>'
      + '<button type="button" onclick="deleteCustomPreset(' + i + ')" aria-label="Hapus">' + ICONS.close + '</button>'
      + '</span>';
  }
  box.innerHTML = html;
}

function applyCustomPresetByIdx(idx) {
  var p = state.customPresets[idx];
  if (!p) return;
  state.selectedPresetId = p.id;
  document.getElementById("optSystem").value = p.prompt;
  renderPresetSelector();
  showToast("Preset diterapkan: " + p.name);
}

function saveManualPreset() {
  var name = (document.getElementById("manualPresetName").value || "").trim();
  var prompt = (document.getElementById("optSystem").value || "").trim();
  if (!name || !prompt) { showToast("Isi nama preset dan teks System Prompt terlebih dahulu."); return; }
  var id = "custom_" + Date.now();
  state.customPresets.push({ id: id, name: name.slice(0, 40), prompt: prompt });
  state.selectedPresetId = id;
  document.getElementById("manualPresetName").value = "";
  renderPresetSelector();
  renderCustomPresetsList();
  showToast("Preset '" + name + "' ditambahkan! Klik Simpan Perubahan untuk sinkronisasi.");
}

function deleteCustomPreset(idx) {
  var p = state.customPresets[idx];
  if (!p) return;
  openConfirmModal(
    t("confirmDelPresetTitle"),
    t("confirmDelPresetMsg"),
    t("ttsPackDeleteBtn"),
    function() {
      state.customPresets.splice(idx, 1);
      renderPresetSelector();
      renderCustomPresetsList();
      setSettingsDirty(true);
    },
    { tone: "danger", detail: p.name || "Preset Kustom" }
  );
}

async function generatePresetWithAi() {
  var kwInput = document.getElementById("aiPresetKeyword");
  var kw = (kwInput.value || "").trim();
  if (!kw) { showToast("Masukkan keyword preset terlebih dahulu."); return; }
  var btn = document.getElementById("aiPresetGenBtn");
  setButtonLoading(btn, true);
  showToast("AI sedang menyusun preset kompleks...");

  try {
    var r = await fetch("/api/generate-preset", {
      method: "POST",
      headers: apiHeaders(),
      body: JSON.stringify(Object.assign({ keyword: kw, lang: state.lang }, customKeysPayload()))
    });
    var d = await r.json();
    if (!r.ok) {
      showToast(d.message || "Gagal membuat preset dengan AI.");
    } else {
      var id = "ai_" + Date.now();
      state.customPresets.push({ id: id, name: d.name || kw, prompt: d.prompt });
      state.selectedPresetId = id;
      document.getElementById("optSystem").value = d.prompt;
      kwInput.value = "";
      renderPresetSelector();
      renderCustomPresetsList();
      fetchUsageData();
      showToast("Preset AI '" + (d.name || kw) + "' berhasil dibuat!");
    }
  } catch (err) {
    showToast("Error: " + err.message);
  }
  setButtonLoading(btn, false);
}

function renderPromptTemplatesList() {
  var box = document.getElementById("promptTemplatesList");
  if (!box) return;
  var html = "";
  for (var i = 0; i < state.promptTemplates.length; i++) {
    var tp = state.promptTemplates[i];
    html += '<span class="manage-chip">'
      + '<span class="slash-cmd-tag">/' + escapeHtml(tp.cmd) + '</span>'
      + '<span>' + escapeHtml(tp.title) + '</span>'
      + '<button type="button" onclick="deletePromptTemplate(' + i + ')" aria-label="Hapus">' + ICONS.close + '</button>'
      + '</span>';
  }
  box.innerHTML = html;
}

function addPromptTemplate() {
  var cmd = (document.getElementById("newTplCmd").value || "").trim().replace(/^\/+/, "").replace(/\s+/g, "-").toLowerCase();
  var title = (document.getElementById("newTplTitle").value || "").trim();
  var body = (document.getElementById("newTplBody").value || "").trim();
  if (!cmd || !body) { showToast("Isi perintah singkat dan isi prompt template."); return; }
  state.promptTemplates.push({ cmd: cmd.slice(0, 24), title: (title || cmd).slice(0, 50), body: body });
  document.getElementById("newTplCmd").value = "";
  document.getElementById("newTplTitle").value = "";
  document.getElementById("newTplBody").value = "";
  renderPromptTemplatesList();
  showToast("Template /" + cmd + " ditambahkan!");
}

function deletePromptTemplate(idx) {
  var tp = state.promptTemplates[idx];
  if (!tp) return;
  openConfirmModal(
    t("confirmDelTplTitle"),
    t("confirmDelTplMsg"),
    t("ttsPackDeleteBtn"),
    function() {
      state.promptTemplates.splice(idx, 1);
      renderPromptTemplatesList();
      setSettingsDirty(true);
    },
    { tone: "danger", detail: "/" + (tp.cmd || "") + (tp.title ? (" — " + tp.title) : "") }
  );
}

function getLiveModelsForProvider(prov) {
  var cat = state.liveCatalog || {};
  var out = [];
  if (prov && prov !== "auto") {
    return Array.isArray(cat[prov]) ? cat[prov] : [];
  }
  var provs = ["groq", "gemini", "openrouter", "nvidia"];
  for (var i = 0; i < provs.length; i++) {
    var list = cat[provs[i]] || [];
    for (var j = 0; j < list.length; j++) out.push(list[j]);
  }
  out.sort(function(a, b) {
    var r = function(x) { return x.status === "ok" ? 0 : (x.status === "cooldown" ? 2 : 1); };
    if (r(a) !== r(b)) return r(a) - r(b);
    return (b.qualityScore || 0) - (a.qualityScore || 0);
  });
  return out;
}

function formatCatalogModelLabel(m, showProvPrefix) {
  var prefix = showProvPrefix ? ("[" + String(m.provider || "").toUpperCase() + "] ") : "";
  var statusTag = "";
  if (m.status === "ok") statusTag = m.latencyMs ? (" [OK • " + m.latencyMs + "ms]") : " [OK]";
  else if (m.status === "cooldown") statusTag = " [Cooldown / Limit]";
  return prefix + m.id + statusTag;
}

function buildModelSelectOptions(prov, currentId, isSynth) {
  var opts = [
    { value: "auto", label: isSynth ? "Otomatis (Tercepat & Aktif)" : "Otomatis (Aktif & Cocok Peran)" }
  ];
  var live = getLiveModelsForProvider(prov);
  var showPrefix = !prov || prov === "auto";
  var seen = { auto: true };

  for (var i = 0; i < live.length; i++) {
    var m = live[i];
    if (seen[m.id] || isModelInCooldown(m)) continue;
    seen[m.id] = true;
    opts.push({ value: m.id, label: formatCatalogModelLabel(m, showPrefix) });
  }

  if (currentId && currentId !== "auto" && !seen[currentId]) {
    opts.push({ value: currentId, label: currentId + " (Tersimpan)" });
  }
  opts.push({ value: "__custom__", label: "Ketik Model ID Manual..." });
  return opts;
}

function renderLiveCatalogStrip() {
  var el = document.getElementById("liveCatalogStrip");
  if (!el) return;
  if (state.catalogBusy) {
    el.innerHTML = '<span class="spinner"></span><span>Memindai model live dari API key aktif...</span>';
    return;
  }
  var provs = state.catalogActiveProviders || [];
  if (!provs.length) {
    el.innerHTML = '<span>Klik <strong>Auto-Pilih Model Aktif</strong> untuk memindai &amp; menguji model live di seluruh API key kamu.</span>';
    return;
  }
  var labels = { groq: "GROQ", gemini: "GEMINI", openrouter: "OPENROUTER", nvidia: "NVIDIA" };
  var html = '<span style="font-weight:700">Katalog Live:</span>';
  for (var i = 0; i < provs.length; i++) {
    var p = provs[i];
    var list = (state.liveCatalog && state.liveCatalog[p]) || [];
    var okCnt = list.filter(function(x) { return x.status === "ok"; }).length;
    var cls = okCnt > 0 ? "ok" : (list.length > 0 ? "" : "warn");
    var detail = okCnt > 0 ? (okCnt + " terverifikasi / " + list.length) : (list.length + " tersedia");
    html += '<span class="cat-pill ' + cls + '">' + (labels[p] || p.toUpperCase()) + ': ' + detail + '</span>';
  }
  el.innerHTML = html;
}

function syncDraftFromInputs() {
  var rows = document.querySelectorAll("#workerEditorList .worker-slot-card");
  var next = [];
  for (var i = 0; i < rows.length; i++) {
    var provReg = customSelectRegistry["cs-wk-prov-" + i];
    var modReg = customSelectRegistry["cs-wk-mod-" + i];
    var customInp = rows[i].querySelector(".wk-custom-id");
    var roleInp = rows[i].querySelector(".wk-role-input");
    var modVal = (modReg && modReg.value) || "auto";
    if (modVal === "__custom__") {
      modVal = (customInp && customInp.value.trim()) || "auto";
    }
    next.push({
      provider: (provReg && provReg.value) || "auto",
      id: modVal,
      role: (roleInp && roleInp.value.trim()) || ROLE_PRESETS[i % ROLE_PRESETS.length].text,
      customMode: Boolean(state.draftWorkersEditor[i] && state.draftWorkersEditor[i].customMode)
    });
  }
  if (next.length > 0) state.draftWorkersEditor = next;
}

function matchRolePresetKey(roleText) {
  var low = String(roleText || "").toLowerCase();
  for (var i = 0; i < ROLE_PRESETS.length; i++) {
    if (ROLE_PRESETS[i].text.toLowerCase() === low) return ROLE_PRESETS[i].key;
  }
  return "__custom__";
}

function lookupLiveModelHealth(prov, modelId) {
  if (!modelId || modelId === "auto") return { label: "Otomatis", cls: "" };
  var all = getLiveModelsForProvider(prov || "auto");
  var hit = all.find(function(x) { return x.id === modelId; });
  if (!hit) return { label: "Manual", cls: "" };
  if (hit.status === "cooldown") return { label: "Cooldown", cls: "cd" };
  if (hit.status === "ok") return { label: hit.latencyMs ? ("OK • " + hit.latencyMs + "ms") : "OK", cls: "ok" };
  return { label: "Siap", cls: "" };
}

function renderWorkerEditor() {
  var list = document.getElementById("workerEditorList");
  if (!list) return;
  var html = "";
  var canRemove = state.draftWorkersEditor.length > 3;

  for (var i = 0; i < state.draftWorkersEditor.length; i++) {
    var w = state.draftWorkersEditor[i];
    var showCustom = Boolean(w.customMode);
    var hInfo = lookupLiveModelHealth(w.provider, w.id);
    html +=
      '<div class="worker-slot-card">'
      + '<div class="worker-slot-head">'
      +   '<div class="worker-slot-head-left">'
      +     '<span class="slot-badge">WORKER #' + (i + 1) + '</span>'
      +     '<span class="slot-status-pill ' + hInfo.cls + '">' + escapeHtml(hInfo.label) + '</span>'
      +   '</div>'
      +   '<button type="button" class="btn btn-ghost btn-icon-sm" ' + (canRemove ? 'onclick="removeWorkerRow(' + i + ')"' : 'disabled') + ' aria-label="Hapus slot" title="Hapus slot">' + ICONS.close + '</button>'
      + '</div>'
      + '<div class="worker-slot-grid">'
      +   '<div class="field-grid-2">'
      +     '<div class="slot-field"><span class="slot-field-label">Platform</span><div id="cs-wk-prov-' + i + '"></div></div>'
      +     '<div class="slot-field"><span class="slot-field-label">Model AI</span><div id="cs-wk-mod-' + i + '"></div></div>'
      +   '</div>'
      +   (showCustom ? '<div class="slot-field"><span class="slot-field-label">Model ID Manual</span><input type="text" class="wk-custom-id" value="' + escapeHtml(w.id === "auto" ? "" : w.id) + '" placeholder="Ketik Model ID manual..." /></div>' : '')
      +   '<div class="field-grid-2">'
      +     '<div class="slot-field"><span class="slot-field-label">Preset Peran</span><div id="cs-wk-role-' + i + '"></div></div>'
      +     '<div class="slot-field"><span class="slot-field-label">Fokus Instruksi</span><input type="text" class="wk-role-input" value="' + escapeHtml(w.role || "") + '" placeholder="Fokus peran AI..." /></div>'
      +   '</div>'
      + '</div>'
      + '</div>';
  }
  list.innerHTML = html;

  var provOpts = [
    { value: "auto", label: "Auto (Semua)" },
    { value: "groq", label: "Groq" },
    { value: "gemini", label: "Google AI Studio" },
    { value: "openrouter", label: "OpenRouter (:free)" },
    { value: "nvidia", label: "NVIDIA NIM" }
  ];
  var roleOpts = ROLE_PRESETS.map(function(r) { return { value: r.key, label: r.label }; });
  roleOpts.push({ value: "__custom__", label: "Peran Kustom" });

  for (var j = 0; j < state.draftWorkersEditor.length; j++) {
    (function(idx) {
      var cur = state.draftWorkersEditor[idx];
      var curProv = VALID_PROVIDERS.indexOf(cur.provider) !== -1 ? cur.provider : "auto";
      renderCustomSelect("cs-wk-prov-" + idx, provOpts, curProv, function(val) {
        syncDraftFromInputs();
        state.draftWorkersEditor[idx].provider = val;
        state.draftWorkersEditor[idx].id = "auto";
        state.draftWorkersEditor[idx].customMode = false;
        renderWorkerEditor();
      });

      var modOpts = buildModelSelectOptions(curProv, cur.id || "auto", false);
      var modSelVal = cur.customMode ? "__custom__" : (cur.id || "auto");
      renderCustomSelect("cs-wk-mod-" + idx, modOpts, modSelVal, function(val) {
        syncDraftFromInputs();
        if (val === "__custom__") {
          state.draftWorkersEditor[idx].customMode = true;
        } else {
          state.draftWorkersEditor[idx].customMode = false;
          state.draftWorkersEditor[idx].id = val;
          // Auto-align platform if user picked a live model while on Auto
          if (curProv === "auto" && val !== "auto") {
            var allLive = getLiveModelsForProvider("auto");
            var hit = allLive.find(function(x) { return x.id === val; });
            if (hit && hit.provider) state.draftWorkersEditor[idx].provider = hit.provider;
          }
        }
        renderWorkerEditor();
      });

      renderCustomSelect("cs-wk-role-" + idx, roleOpts, matchRolePresetKey(cur.role), function(rKey) {
        if (rKey === "__custom__") return;
        var found = ROLE_PRESETS.find(function(r) { return r.key === rKey; });
        if (found) {
          state.draftWorkersEditor[idx].role = found.text;
          renderWorkerEditor();
        }
      });
    })(j);
  }
}

function renderSynthModelSelector() {
  var synthProv = VALID_PROVIDERS.indexOf(state.synthProv) !== -1 ? state.synthProv : "auto";
  var curId = state.synthModel || "auto";
  var opts = buildModelSelectOptions(synthProv, curId, true);
  var selVal = state.synthCustomMode ? "__custom__" : curId;
  var customWrap = document.getElementById("synthCustomWrap");
  var inp = document.getElementById("optSynthModel");
  if (customWrap) customWrap.style.display = state.synthCustomMode ? "flex" : "none";
  if (inp && !state.synthCustomMode) inp.value = curId === "auto" ? "" : curId;

  renderCustomSelect("csSynthModel", opts, selVal, function(val) {
    if (val === "__custom__") {
      state.synthCustomMode = true;
      if (customWrap) customWrap.style.display = "flex";
      if (inp) { inp.value = state.synthModel === "auto" ? "" : state.synthModel; inp.focus(); }
    } else {
      state.synthCustomMode = false;
      state.synthModel = val;
      if (customWrap) customWrap.style.display = "none";
      if (inp) inp.value = val === "auto" ? "" : val;
      if (synthProv === "auto" && val !== "auto") {
        var allLive = getLiveModelsForProvider("auto");
        var hit = allLive.find(function(x) { return x.id === val; });
        if (hit && hit.provider) {
          state.synthProv = hit.provider;
          renderCustomSelect("csSynthProv", [
            { value: "auto", label: "Auto (Semua Platform Aktif)" },
            { value: "groq", label: "Groq" },
            { value: "gemini", label: "Google AI Studio" },
            { value: "openrouter", label: "OpenRouter (:free)" },
            { value: "nvidia", label: "NVIDIA NIM" }
          ], state.synthProv, function(v) {
            state.synthProv = v;
            state.synthCustomMode = false;
            renderSynthModelSelector();
          });
        }
      }
      renderSynthModelSelector();
    }
  });
}

function findNextUnusedRole() {
  var usedRoles = state.draftWorkersEditor.map(function(w) { return (w.role || "").toLowerCase(); });
  for (var i = 0; i < ROLE_PRESETS.length; i++) {
    if (usedRoles.indexOf(ROLE_PRESETS[i].text.toLowerCase()) === -1) return ROLE_PRESETS[i].text;
  }
  return "Verifikasi silang & pelengkap perspektif";
}

function addWorkerRow() {
  syncDraftFromInputs();
  if (state.draftWorkersEditor.length >= 6) {
    showToast("Maksimal 6 model pekerja paralel agar tetap cepat & hemat kuota.");
    return;
  }
  var nextRole = findNextUnusedRole();
  state.draftWorkersEditor.push({ provider: "auto", id: "auto", role: nextRole, customMode: false });
  renderWorkerEditor();
  setSettingsDirty(true);
  showToast("Model baru ditambahkan (mode Otomatis aktif).");
}

function removeWorkerRow(idx) {
  syncDraftFromInputs();
  if (state.draftWorkersEditor.length <= 3) return;
  var wk = state.draftWorkersEditor[idx];
  if (!wk) return;
  var det = "Worker #" + (idx + 1) + (wk.role ? (" — " + wk.role) : "");
  openConfirmModal(
    t("confirmDelWorkerTitle"),
    t("confirmDelWorkerMsg"),
    t("ttsPackDeleteBtn"),
    function() {
      if (state.draftWorkersEditor.length <= 3) return;
      state.draftWorkersEditor.splice(idx, 1);
      renderWorkerEditor();
      setSettingsDirty(true);
    },
    { tone: "danger", detail: det }
  );
}

async function discoverLiveModels(forceRefresh) {
  if (state.catalogBusy) return;
  state.catalogBusy = true;
  if (forceRefresh) setButtonLoading("refreshCatalogBtn", true);
  renderLiveCatalogStrip();

  try {
    var payload = {
      forceRefresh: Boolean(forceRefresh),
      customGroqKey: getLiveKeysJoinedForProvider("groq"),
      customOpenRouterKey: getLiveKeysJoinedForProvider("openrouter"),
      customGeminiKey: getLiveKeysJoinedForProvider("gemini"),
      customNvidiaKey: getLiveKeysJoinedForProvider("nvidia")
    };
    var r = await fetch("/api/discover-models", {
      method: "POST",
      headers: apiHeaders(),
      body: JSON.stringify(payload)
    });
    if (r.ok) {
      var d = await r.json();
      state.liveCatalog = d.catalog || {};
      state.catalogActiveProviders = d.activeProviders || [];
      state.catalogFetchedAt = Date.now();
      if (forceRefresh) showToast("Katalog model live berhasil diperbarui!");
    }
  } catch (_) {}

  state.catalogBusy = false;
  setButtonLoading("refreshCatalogBtn", false);
  renderLiveCatalogStrip();
  renderFastModelPicker();
  if (state.fastLimitState) renderFastLimitBanner();
  if (state.view === "settings") {
    renderWorkerEditor();
    renderSynthModelSelector();
  }
}

async function autoSelectActiveModels(autoSaveAndRecheck) {
  if (state.autoSelectBusy) return;
  syncDraftFromInputs();

  var btn = document.getElementById("autoSelectModelsBtn");
  var healBtn = document.getElementById("autoHealBtn");
  state.autoSelectBusy = true;
  if (autoSaveAndRecheck) setButtonLoading(healBtn, true); else setButtonLoading(btn, true);
  if (btn) btn.disabled = true;
  if (healBtn) healBtn.disabled = true;
  showToast("Memindai & menguji model aktif di seluruh API key kamu...");

  try {
    var roles = state.draftWorkersEditor.length >= 3
      ? state.draftWorkersEditor.map(function(w) { return w.role; })
      : DEFAULT_WORKERS.map(function(w) { return w.role; });

    var payload = {
      forceRefresh: true,
      workerCount: roles.length,
      roles: roles,
      customGroqKey: getLiveKeysJoinedForProvider("groq"),
      customOpenRouterKey: getLiveKeysJoinedForProvider("openrouter"),
      customGeminiKey: getLiveKeysJoinedForProvider("gemini"),
      customNvidiaKey: getLiveKeysJoinedForProvider("nvidia")
    };

    var r = await fetch("/api/auto-select-team", {
      method: "POST",
      headers: apiHeaders(),
      body: JSON.stringify(payload)
    });
    var d = await r.json();
    if (!r.ok) {
      showToast(d.message || "Gagal memilih model otomatis.");
    } else {
      state.draftWorkersEditor = (d.workers || []).map(function(w) {
        return { provider: w.provider, id: w.id, role: w.role, customMode: false };
      });
      if (d.synthesizer) {
        state.synthProv = d.synthesizer.provider || "auto";
        state.synthModel = d.synthesizer.id || "auto";
        state.synthCustomMode = false;
      }

      // Refresh live catalog cache in UI so green OK latency pills appear in dropdowns
      await discoverLiveModels(false);
      renderCustomSelect("csSynthProv", [
        { value: "auto", label: "Auto (Semua Platform Aktif)" },
        { value: "groq", label: "Groq" },
        { value: "gemini", label: "Google AI Studio" },
        { value: "openrouter", label: "OpenRouter (:free)" },
        { value: "nvidia", label: "NVIDIA NIM" }
      ], state.synthProv, function(v) {
        state.synthProv = v;
        state.synthCustomMode = false;
        renderSynthModelSelector();
      });
      renderWorkerEditor();
      renderSynthModelSelector();
      fetchUsageData();

      if (autoSaveAndRecheck) {
        // Persist straight away when triggered via Auto-Heal in Health Check
        state.workers = state.draftWorkersEditor.map(function(w) { return { provider: w.provider, id: w.id, role: w.role }; });
        localStorage.setItem("sm2_workers", JSON.stringify(state.workers));
        localStorage.setItem("sm2_synth_prov", state.synthProv);
        localStorage.setItem("sm2_synth_model", state.synthModel);
        await syncQuickPreferenceToD1();

        var listEl = document.getElementById("healthResultsList");
        if (listEl) {
          var cards = (d.workers || []).map(function(w) {
            return '<div class="health-item"><div class="health-left"><strong>' + escapeHtml(w.id) + '</strong><span>[' + escapeHtml(w.provider.toUpperCase()) + '] ' + escapeHtml(w.role) + '</span></div><span class="health-pill ok">OK • ' + w.latencyMs + 'ms</span></div>';
          });
          if (d.synthesizer) {
            cards.push('<div class="health-item"><div class="health-left"><strong>' + escapeHtml(d.synthesizer.id) + '</strong><span>[' + escapeHtml(d.synthesizer.provider.toUpperCase()) + '] Synthesizer Final</span></div><span class="health-pill ok">OK • ' + d.synthesizer.latencyMs + 'ms</span></div>');
          }
          listEl.innerHTML = cards.join("");
        }
        if (healBtn) healBtn.style.display = "none";
        showToast("Semua model diganti ke model aktif & langsung disimpan!");
      } else {
        showToast("Selesai! " + (d.workers || []).length + " model aktif + Synthesizer tercepat terpilih. Klik Simpan Perubahan.");
      }
    }
  } catch (err) {
    showToast("Error: " + (err.message || "Network error"));
  }

  state.autoSelectBusy = false;
  setButtonLoading(btn, false);
  setButtonLoading(healBtn, false);
}

function togglePass(inputId, btn) {
  var el = document.getElementById(inputId);
  if (!el) return;
  if (el.getAttribute("data-mask-mode") === "css") {
    var wasMasked = el.classList.contains("api-key-masked");
    el.classList.toggle("api-key-masked", !wasMasked);
    btn.innerHTML = wasMasked ? ICONS.eyeOff : ICONS.eye;
    return;
  }
  var show = el.type === "password";
  el.type = show ? "text" : "password";
  btn.innerHTML = show ? ICONS.eyeOff : ICONS.eye;
}

function resetDefaults() {
  openConfirmModal(
    t("confirmResetDefaultsTitle"),
    t("confirmResetDefaultsMsg"),
    t("resetDefaults"),
    function() { executeResetDefaults(); },
    { tone: "warning" }
  );
}

function executeResetDefaults() {
  state.draftWorkersEditor = JSON.parse(JSON.stringify(DEFAULT_WORKERS));
  state.themeColors = { primary: "#f59e0b", secondary: "#0d9488" };
  state.surfaceStyle = "solid";
  state.glassBlur = 16;
  state.glassMesh = true;
  state.reduceTransparency = false;
  if (typeof applySurfaceStyle === "function") applySurfaceStyle();
  state.uiScale = 100;
  state.uiDensity = "comfortable";
  state.temperature = 0.5;
  state.reasoningEffort = "medium";
  applyUiScaleAndDensity();
  syncTempUI();
  syncReasoningUI();
  state.synthProv = DEFAULT_SYNTH_PROV;
  state.synthModel = DEFAULT_SYNTH_MODEL;
  state.personalization = { tone: "balanced", length: "balanced", depth: "intermediate", format: "auto", nickname: "", aboutMe: "" };
  document.getElementById("optSynthModel").value = DEFAULT_SYNTH_MODEL;
  document.getElementById("optNickname").value = "";
  document.getElementById("optAboutMe").value = "";
  applyThemeColors();
  populateSettingsPage(true);
  setSettingsDirty(true);
  showToast("Reset ke pengaturan default. Klik Simpan Perubahan.");
}

async function saveSettings() {
  syncDraftFromInputs();
  if (typeof saveCodeStudioConfigFromSettings === "function") saveCodeStudioConfigFromSettings(true);
  var cleaned = state.draftWorkersEditor.map(function(w) {
    return { provider: w.provider || "auto", id: (w.id || "auto").trim(), role: (w.role || "").trim() };
  });
  if (cleaned.length < 3) cleaned = JSON.parse(JSON.stringify(DEFAULT_WORKERS));

  state.workers = cleaned;
  var didEditKeys = !isApiKeyEditLocked();
  if (didEditKeys) {
    syncDraftKeyAccountsFromDOM();
    commitDraftKeyAccountsToState();
  }
  if (state.synthCustomMode) {
    state.synthModel = document.getElementById("optSynthModel").value.trim() || "auto";
  } else {
    var synthReg = customSelectRegistry["csSynthModel"];
    state.synthModel = (synthReg && synthReg.value && synthReg.value !== "__custom__") ? synthReg.value : (state.synthModel || "auto");
  }
  state.systemPrompt = document.getElementById("optSystem").value.trim();
  state.personalization.nickname = document.getElementById("optNickname").value.trim();
  state.personalization.aboutMe = document.getElementById("optAboutMe").value.trim();

  localStorage.setItem("sm2_workers", JSON.stringify(state.workers));
  localStorage.setItem("sm2_groq_key", state.customGroqKey);
  localStorage.setItem("sm2_or_key", state.customOrKey);
  localStorage.setItem("sm53_gemini_key", state.customGeminiKey);
  localStorage.setItem("sm53_nvidia_key", state.customNvidiaKey);
  localStorage.setItem("sm2_synth_prov", state.synthProv);
  localStorage.setItem("sm2_synth_model", state.synthModel);
  localStorage.setItem("sm2_sys", state.systemPrompt);
  localStorage.setItem("sm3_colors", JSON.stringify(state.themeColors));
  localStorage.setItem("sm4_person", JSON.stringify(state.personalization));
  localStorage.setItem("sm4_presets", JSON.stringify(state.customPresets));
  localStorage.setItem("sm4_templates", JSON.stringify(state.promptTemplates));
  localStorage.setItem("sm51_scale", String(state.uiScale));
  localStorage.setItem("sm51_density", state.uiDensity);
  localStorage.setItem("sm51_folders", JSON.stringify(state.folders));
  localStorage.setItem("sm52_temp", String(state.temperature));

  if (state.serverStatus.dbConfigured) {
    if (didEditKeys) await saveUserApiKeysToCloud();
    state.apiKeysUnlocked = false;
    try {
      await fetch("/api/settings", {
        method: "PUT",
        headers: apiHeaders(),
        body: JSON.stringify(buildSettingsPayload())
      });
    } catch (_) {}
  }

  setSettingsDirty(false);
  updateConnIcons();
  fetchUsageData();
  showToast(t("savedToast"));
  navigateTo("chat");
}

/* ============================================================================
   16. DEDICATED API SETUP GUIDE PAGE
   ============================================================================ */
function renderGuidePage() {
  var keys = ["groq", "openrouter", "gemini", "nvidia", "cloudflare"];
  var tabsHtml = "";
  for (var i = 0; i < keys.length; i++) {
    var k = keys[i];
    var g = API_GUIDES[k];
    tabsHtml += '<button type="button" class="guide-tab' + (k === state.activeGuide ? " active" : "") + '" onclick="selectGuideTab(\'' + k + '\')" style="display:inline-flex;align-items:center;gap:6px">' + getPlatformBadgeHtml(k, true) + '<span>' + escapeHtml(g.name) + '</span></button>';
  }
  document.getElementById("guideTabs").innerHTML = tabsHtml;

  var cur = API_GUIDES[state.activeGuide] || API_GUIDES.groq;
  var steps = state.lang === "en" ? cur.stepsEn : cur.stepsId;
  var tier = state.lang === "en" ? cur.tierEn : cur.tierId;

  var stepsHtml = '<div class="guide-step-list">';
  for (var s = 0; s < steps.length; s++) {
    stepsHtml += '<div class="guide-step"><div class="guide-step-num">' + (s + 1) + '</div><div class="guide-step-body">' + steps[s] + '</div></div>';
  }
  stepsHtml += '</div>';

  document.getElementById("guideContent").innerHTML =
    '<div class="card-header">'
    + '<div style="display:flex;align-items:center;gap:10px">' + getPlatformBadgeHtml(state.activeGuide, false) + '<div><h2 class="card-title">' + escapeHtml(cur.name) + '</h2><p class="card-sub">' + escapeHtml(tier) + '</p></div></div>'
    + '<a class="btn btn-primary" href="' + cur.url + '" target="_blank" rel="noopener noreferrer">' + (state.lang === "en" ? "Open Console" : "Buka Dashboard") + ' &nearr;</a>'
    + '</div>'
    + '<div class="guide-meta-strip">'
    +   '<div class="guide-meta-box"><div class="guide-meta-k">Cloudflare Secret</div><div class="guide-meta-v">' + escapeHtml(cur.secretName) + '</div></div>'
    +   '<div class="guide-meta-box"><div class="guide-meta-k">Format Key</div><div class="guide-meta-v">' + escapeHtml(cur.prefix) + '</div></div>'
    +   '<div class="guide-meta-box"><div class="guide-meta-k">Model Rekomendasi</div><div class="guide-meta-v">' + escapeHtml(cur.models) + '</div></div>'
    + '</div>'
    + stepsHtml;
}

function selectGuideTab(key) {
  state.activeGuide = key;
  renderGuidePage();
}

/* ============================================================================
   17. PIN GATE, SHORTCUTS & BOOTSTRAP
   ============================================================================ */
async function checkStatus() {
  var statusLoaded = false;
  try {
    var r = await fetch("/api/status", { headers: apiHeaders(), credentials: "same-origin" });
    if (r.ok) {
      state.serverStatus = await r.json();
      statusLoaded = true;
      if (state.serverStatus.dbConfigured && state.serverStatus.authenticated && state.serverStatus.user) {
        try {
          localStorage.setItem("sm76_last_session", JSON.stringify({
            dbConfigured: true,
            user: {
              id: state.serverStatus.user.id,
              email: state.serverStatus.user.email || "",
              name: state.serverStatus.user.name || "",
              isOwner: Boolean(state.serverStatus.user.isOwner)
            },
            savedAt: Date.now()
          }));
        } catch (_) {}
      } else if (state.serverStatus.authRequired && !state.serverStatus.authenticated) {
        try { localStorage.removeItem("sm76_last_session"); } catch (_) {}
      }
    }
  } catch (_) {}

  // Offline PWA Startup Continuity: restore cached session metadata so IndexedDB chat cache & offline TTS load seamlessly!
  if (!statusLoaded && !navigator.onLine) {
    try {
      var cachedSess = JSON.parse(localStorage.getItem("sm76_last_session") || "null");
      if (cachedSess && cachedSess.dbConfigured && cachedSess.user && cachedSess.user.id) {
        state.serverStatus = Object.assign({}, state.serverStatus, {
          dbConfigured: true,
          authRequired: true,
          authenticated: true,
          user: cachedSess.user
        });
      }
    } catch (_) {}
  }

  state.authUser = state.serverStatus.user || null;
  if (typeof renderSidebarAccountChip === "function") renderSidebarAccountChip();
  updateConnIcons();

  if (state.serverStatus.authRequired && !state.serverStatus.authenticated) {
    openAuthModal();
    return;
  }

  closeAuthModal();
  if (navigator.onLine) await loadUserApiKeysFromCloud();
  await Promise.all([loadFromStorage(), navigator.onLine ? fetchUsageData() : Promise.resolve()]);
  if (typeof loadCodeStudioData === "function") loadCodeStudioData(true);
  if (navigator.onLine) maybeOpenFirstTimeSetupWizard();
}

document.addEventListener("click", function() { closeAllMenus(); });
document.addEventListener("keydown", function(e) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (state.cmdOpen) closeCmdPalette();
    else openCmdPalette();
  } else if (e.key === "Escape") {
    closeAllMenus();
    if (state.cmdOpen) { closeCmdPalette(); return; }
    closeAttachPreview();
    closeRenameModal();
    closeFolderModal();
    closeMemoryModal();
    closeDiffModal();
    closeConfirmModal();
    closeSetupWizard();
    closeAdminBanModal();
    closeDocPreviewModal();
    if (typeof closeApiKeyUnlockModal === "function") closeApiKeyUnlockModal();
    var cpm = document.getElementById("codeProjectModal");
    if (cpm && cpm.classList.contains("open")) {
      if (typeof closeCodeProjectModal === "function") closeCodeProjectModal();
      return;
    }
    if (state.previewOpen) { closePreviewPane(); return; }
    if (state.view === "code" && typeof codeStudioState !== "undefined" && codeStudioState.isBusy) {
      if (typeof stopCodeStudioGeneration === "function") stopCodeStudioGeneration();
      return;
    }
    if (state.view !== "chat") navigateTo("chat");
    else if (state.isBusy) stopGeneration();
  }
});

/* ============================================================================
   18. v5.1 MODULES: COMPARE DRAFTS, BRANCH CHAT, FOLDERS, MEMORY,
       PREVIEW CONSOLE + FIX WITH AI, TTS, TOKEN METER, FONT SCALE & DENSITY
   ============================================================================ */
function toggleCompareDrafts(turnIdx) {
  var chat = getActiveChat();
  if (!chat || !chat.turns[turnIdx]) return;
  var tn = chat.turns[turnIdx];
  tn.compareMode = !tn.compareMode;
  if (typeof tn.compareLeft !== "number") tn.compareLeft = 0;
  if (typeof tn.compareRight !== "number") tn.compareRight = Math.min(1, tn.workers.length - 1);
  renderChat();
}

function setCompareSide(turnIdx, side, workerIdx) {
  var chat = getActiveChat();
  if (!chat || !chat.turns[turnIdx]) return;
  if (side === "left") chat.turns[turnIdx].compareLeft = workerIdx;
  else chat.turns[turnIdx].compareRight = workerIdx;
  renderChat();
}

async function branchChatFromTurn(turnIdx) {
  if (state.ttsState && state.ttsState.status !== "idle") stopSpeech();
  closeAllMenus();
  var src = getActiveChat();
  if (!src || !src.turns[turnIdx]) return;

  var newId = "c_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
  var newTitle = "[Cabang] " + src.title.replace(/^\[Cabang\]\s*/i, "");

  if (state.serverStatus.dbConfigured) {
    try {
      var r = await fetch("/api/chats/branch", {
        method: "POST",
        headers: apiHeaders(),
        body: JSON.stringify({
          sourceChatId: src.id,
          newChatId: newId,
          upToTurnIndex: turnIdx,
          newTitle: newTitle
        })
      });
      if (r.ok) {
        var d = await r.json();
        if (d.chat) {
          d.chat.loaded = true;
          state.chats.unshift(d.chat);
          state.activeChatId = d.chat.id;
          renderHistory();
          updateTopbarTitle();
          renderChat();
          showToast(t("branchedToast"));
          return;
        }
      }
    } catch (_) {}
  }

  var clonedTurns = JSON.parse(JSON.stringify(src.turns.slice(0, turnIdx + 1)));
  var branched = {
    id: newId,
    title: newTitle.slice(0, 120),
    pinned: false,
    folder: src.folder || "",
    memorySummary: src.memorySummary || "",
    createdAt: Date.now(),
    updatedAt: Date.now(),
    loaded: true,
    turns: clonedTurns
  };
  state.chats.unshift(branched);
  state.activeChatId = branched.id;
  saveLocalChatsFallback();
  renderHistory();
  updateTopbarTitle();
  renderChat();
  showToast(t("branchedToast"));
}

function promptQuickNewFolder() {
  var name = window.prompt(state.lang === "en" ? "New folder / project tag name:" : "Nama folder / tag proyek baru:");
  if (!name || !name.trim()) return;
  var clean = name.trim().slice(0, 24);
  if (state.folders.indexOf(clean) === -1) {
    state.folders.push(clean);
    localStorage.setItem("sm51_folders", JSON.stringify(state.folders));
    syncQuickPreferenceToD1();
  }
  state.activeFolderFilter = clean;
  renderHistory();
  renderFoldersManageList();
  showToast("Folder '" + clean + "' dibuat!");
}

function addCustomFolder() {
  var inp = document.getElementById("newFolderInput");
  if (!inp) return;
  var clean = (inp.value || "").trim().slice(0, 24);
  if (!clean) return;
  if (state.folders.indexOf(clean) === -1) {
    state.folders.push(clean);
    localStorage.setItem("sm51_folders", JSON.stringify(state.folders));
  }
  inp.value = "";
  renderFoldersManageList();
  renderFolderBar();
  showToast("Folder '" + clean + "' ditambahkan!");
}

function deleteCustomFolder(idx) {
  var fld = state.folders[idx];
  if (!fld) return;
  openConfirmModal(
    t("confirmDelFolderTitle"),
    t("confirmDelFolderMsg"),
    t("ttsPackDeleteBtn"),
    function() {
      var removed = state.folders.splice(idx, 1)[0];
      if (state.activeFolderFilter === removed) state.activeFolderFilter = "";
      localStorage.setItem("sm51_folders", JSON.stringify(state.folders));
      renderFoldersManageList();
      renderHistory();
      setSettingsDirty(true);
    },
    { tone: "danger", detail: fld }
  );
}

function renderFoldersManageList() {
  var box = document.getElementById("foldersManageList");
  if (!box) return;
  var html = "";
  for (var i = 0; i < (state.folders || []).length; i++) {
    html += '<span class="manage-chip">'
      + ICONS.folder + '<span>' + escapeHtml(state.folders[i]) + '</span>'
      + '<button type="button" onclick="deleteCustomFolder(' + i + ')" aria-label="Hapus">' + ICONS.close + '</button>'
      + '</span>';
  }
  box.innerHTML = html;
}

function openFolderModal(e, chatIdx) {
  if (e) e.stopPropagation();
  closeAllMenus();
  var chat = state.chats[chatIdx];
  if (!chat) return;
  state.folderTargetChatId = chat.id;
  renderFolderModalOptions(chat.folder || "");
  document.getElementById("folderModal").classList.add("open");
}

function openFolderModalCurrent() {
  var chat = getActiveChat();
  if (!chat) return;
  var idx = state.chats.indexOf(chat);
  if (idx !== -1) openFolderModal(null, idx);
}

function closeFolderModal() {
  document.getElementById("folderModal").classList.remove("open");
  state.folderTargetChatId = null;
}

function renderFolderModalOptions(currentFolder) {
  var box = document.getElementById("folderModalOptions");
  if (!box) return;
  var html = '<button type="button" class="folder-opt-btn' + (!currentFolder ? " active" : "") + '" onclick="assignChatFolder(\'\')">' + (state.lang === "en" ? "No Folder" : "Tanpa Folder") + '</button>';
  for (var i = 0; i < (state.folders || []).length; i++) {
    var f = state.folders[i];
    html += '<button type="button" class="folder-opt-btn' + (currentFolder === f ? " active" : "") + '" onclick="assignChatFolderByIdx(' + i + ')">' + escapeHtml(f) + '</button>';
  }
  box.innerHTML = html;
}

async function createAndAssignFolder() {
  var inp = document.getElementById("quickFolderInput");
  var clean = (inp && inp.value || "").trim().slice(0, 24);
  if (!clean) return;
  if (state.folders.indexOf(clean) === -1) {
    state.folders.push(clean);
    localStorage.setItem("sm51_folders", JSON.stringify(state.folders));
    syncQuickPreferenceToD1();
  }
  inp.value = "";
  await assignChatFolder(clean);
}

function assignChatFolderByIdx(idx) {
  var f = (state.folders || [])[idx] || "";
  assignChatFolder(f);
}
async function assignChatFolder(folderName) {
  var target = state.chats.find(function(c) { return c.id === state.folderTargetChatId; });
  closeFolderModal();
  if (!target) return;
  target.folder = folderName;
  renderHistory();
  updateTopbarTitle();
  if (state.serverStatus.dbConfigured) {
    try {
      await fetch("/api/chats/" + encodeURIComponent(target.id), {
        method: "PATCH",
        headers: apiHeaders(),
        body: JSON.stringify({ folder: folderName })
      });
    } catch (_) {}
  } else {
    saveLocalChatsFallback();
  }
  showToast(folderName ? ("Dipindahkan ke folder: " + folderName) : "Tag folder dihapus");
}

function openMemoryModal() {
  closeAllMenus();
  var chat = getActiveChat();
  if (!chat) return;
  document.getElementById("memorySummaryEditor").value = chat.memorySummary || "";
  document.getElementById("memoryModal").classList.add("open");
}

function closeMemoryModal() {
  document.getElementById("memoryModal").classList.remove("open");
}

async function saveEditedMemorySummary() {
  var chat = getActiveChat();
  if (!chat) { closeMemoryModal(); return; }
  var txt = (document.getElementById("memorySummaryEditor").value || "").trim().slice(0, 1600);
  chat.memorySummary = txt;
  closeMemoryModal();
  updateTopbarTitle();
  if (state.serverStatus.dbConfigured) {
    try {
      await fetch("/api/chats/" + encodeURIComponent(chat.id), {
        method: "PATCH",
        headers: apiHeaders(),
        body: JSON.stringify({ memorySummary: txt })
      });
    } catch (_) {}
  } else {
    saveLocalChatsFallback();
  }
  showToast(t("memorySaved"));
}

async function triggerManualMemorySummary() {
  var chat = getActiveChat();
  if (!chat || chat.turns.length === 0) return;
  showToast("Menyusun ringkasan memori percakapan...");
  try {
    var r = await fetch("/api/summarize-memory", {
      method: "POST",
      headers: apiHeaders(),
      body: JSON.stringify(Object.assign({
        chatId: chat.id,
        existingSummary: "",
        lang: state.lang,
        turns: chat.turns.slice(0, Math.max(1, chat.turns.length - 1)).map(function(tn) { return { prompt: tn.prompt, finalReply: tn.finalReply }; })
      }, customKeysPayload()))
    });
    if (r.ok) {
      var d = await r.json();
      if (d.summary) {
        chat.memorySummary = d.summary;
        document.getElementById("memorySummaryEditor").value = d.summary;
        saveLocalChatsFallback();
        updateTopbarTitle();
        fetchUsageData();
        showToast(t("memorySaved"));
      }
    }
  } catch (_) {}
}

function injectPreviewConsoleShim(htmlDoc) {
  // Remove any <base href="..."> that could hijack relative URLs back to SolarMind host
  var cleanDoc = String(htmlDoc || "").replace(/<base\b[^>]*>/gi, "");

  var shim =
    '<script>(function(){' +
    'function send(lvl,args){try{var txt=Array.prototype.map.call(args,function(a){if(a instanceof Error)return a.stack||a.message;if(typeof a==="object"){try{return JSON.stringify(a);}catch(_){return String(a);}}return String(a);}).join(" ");window.parent.postMessage({__smPreviewLog:true,level:lvl,text:txt},"*");}catch(_){}}' +
    'try{window.parent.postMessage({__smPreviewReady:true},"*");}catch(_){}' +
    '["log","warn","error"].forEach(function(m){var orig=console[m];console[m]=function(){send(m,arguments);if(orig)orig.apply(console,arguments);};});' +
    'window.addEventListener("error",function(e){send("error",[e.message+(e.lineno?" (line "+e.lineno+")":"")]);});' +
    'window.addEventListener("unhandledrejection",function(e){send("error",["Unhandled Promise Rejection: "+(e.reason&&e.reason.message?e.reason.message:String(e.reason))]);});' +
    // Navigation Guard 1: Intercept ALL <a href="..."> clicks so relative/hash/root links NEVER navigate iframe to SolarMind!
    'document.addEventListener("click",function(e){' +
    '  var a=e.target&&e.target.closest?e.target.closest("a[href]"):null;' +
    '  if(!a)return;' +
    '  var raw=(a.getAttribute("href")||"").trim();' +
    '  if(/^javascript:/i.test(raw))return;' +
    '  if(raw===""||raw==="#"){e.preventDefault();return;}' +
    '  if(raw.charAt(0)==="#"){' +
    '    e.preventDefault();' +
    '    var id=raw.slice(1);' +
    '    var el=document.getElementById(id)||document.getElementsByName(id)[0];' +
    '    if(el&&el.scrollIntoView)el.scrollIntoView({behavior:"smooth",block:"start"});' +
    '    return;' +
    '  }' +
    '  if(/^https?:\\/\\//i.test(raw)){' +
    '    e.preventDefault();' +
    '    try{window.open(raw,"_blank","noopener,noreferrer");}catch(_){}' +
    '    return;' +
    '  }' +
    '  if(/^(mailto:|tel:)/i.test(raw)){e.preventDefault();send("log",["[Preview] Tautan kontak: "+raw]);return;}' +
    '  e.preventDefault();' +
    '  send("log",["[Preview] Navigasi internal \\""+raw+"\\" ditahan agar tetap di pratinjau."]);' +
    '},true);' +
    // Navigation Guard 2: Catch un-prevented <form> submits (e.g. button inside form without type="button")
    'document.addEventListener("submit",function(e){' +
    '  if(!e.defaultPrevented){e.preventDefault();send("log",["[Preview] Form submit ditahan di mode pratinjau (tanpa reload halaman)."]);}' +
    '},false);' +
    'try{HTMLFormElement.prototype.submit=function(){send("log",["[Preview] form.submit() ditahan agar tidak keluar dari pratinjau."]);};}catch(_){}' +
    '})();<\/script>';

  if (/<head[^>]*>/i.test(cleanDoc)) {
    return cleanDoc.replace(/<head[^>]*>/i, function(m) { return m + shim; });
  }
  return shim + cleanDoc;
}

function loadPreviewContentIntoFrame(htmlDoc) {
  state.previewHandshakeOk = false;
  clearTimeout(state.previewNavGuardTimer);
  var frame = document.getElementById("previewFrame");
  if (frame) frame.srcdoc = injectPreviewConsoleShim(htmlDoc);
}

function onPreviewFrameLoad() {
  if (!state.previewOpen || !state.previewHtmlContent) return;
  clearTimeout(state.previewNavGuardTimer);
  // If iframe loaded something WITHOUT sending __smPreviewReady (e.g., JS set location.href="/"), restore preview immediately!
  if (!state.previewHandshakeOk) {
    state.previewNavGuardTimer = setTimeout(function() {
      if (state.previewOpen && !state.previewHandshakeOk) {
        loadPreviewContentIntoFrame(state.previewHtmlContent);
        showToast("Navigasi keluar preview otomatis ditahan!");
      }
    }, 280);
  }
}

function setupPreviewConsoleListener() {
  window.addEventListener("message", function(ev) {
    if (!ev.data) return;
    if (ev.data.__smPreviewReady) {
      state.previewHandshakeOk = true;
      clearTimeout(state.previewNavGuardTimer);
      return;
    }
    if (!ev.data.__smPreviewLog) return;
    var level = ev.data.level || "log";
    var text = String(ev.data.text || "").slice(0, 1200);
    state.previewLogs.push({ level: level, text: text, time: new Date().toLocaleTimeString() });
    if (state.previewLogs.length > 80) state.previewLogs.shift();
    if (level === "error" && !state.previewConsoleOpen) {
      state.previewConsoleOpen = true;
    }
    renderPreviewConsole();
  });
}

function renderPreviewConsole() {
  var panel = document.getElementById("previewConsole");
  var logsEl = document.getElementById("previewConsoleLogs");
  var cntEl = document.getElementById("pconLogCount");
  var errEl = document.getElementById("pconErrCount");
  var fixBtn = document.getElementById("pconFixBtn");
  if (!panel || !logsEl) return;

  panel.classList.toggle("collapsed", !state.previewConsoleOpen);
  var errCount = state.previewLogs.filter(function(x) { return x.level === "error"; }).length;
  cntEl.textContent = String(state.previewLogs.length);
  errEl.style.display = errCount > 0 ? "inline-flex" : "none";
  errEl.textContent = errCount + " err";
  fixBtn.style.display = errCount > 0 ? "inline-flex" : "none";

  if (state.previewLogs.length === 0) {
    logsEl.innerHTML = '<div style="color:#64748b;padding:4px">Belum ada log atau error dari preview.</div>';
    return;
  }

  var html = "";
  for (var i = 0; i < state.previewLogs.length; i++) {
    var item = state.previewLogs[i];
    html += '<div class="pcon-row ' + escapeHtml(item.level) + '">[' + escapeHtml(item.time) + '] ' + escapeHtml(item.text) + '</div>';
  }
  logsEl.innerHTML = html;
  logsEl.scrollTop = logsEl.scrollHeight;
}

function togglePreviewConsole() {
  state.previewConsoleOpen = !state.previewConsoleOpen;
  renderPreviewConsole();
}

function clearPreviewConsole() {
  state.previewLogs = [];
  renderPreviewConsole();
}

function fixPreviewErrorsWithAi() {
  var errors = state.previewLogs.filter(function(x) { return x.level === "error" || x.level === "warn"; });
  if (errors.length === 0) return;

  var errSummary = errors.map(function(e, i) { return (i + 1) + ". [" + e.level.toUpperCase() + "] " + e.text; }).join("\n");
  if (state.previewReturnView === "code" && typeof sendCodeStudioPrompt === "function") {
    closePreviewPane();
    if (typeof setCodeStudioMode === "function") setCodeStudioMode("debug");
    var csInp = document.getElementById("csPromptInput");
    if (csInp) {
      csInp.value = "Perbaiki error JavaScript/HTML berikut yang muncul di Live Preview, lalu berikan kode lengkap yang bebas error:\n\n" + errSummary;
      if (typeof autoGrowCodeStudio === "function") autoGrowCodeStudio(csInp);
      csInp.focus();
      sendCodeStudioPrompt();
    }
    return;
  }
  if (state.previewHtmlContent && state.attachedFiles.length < 4) {
    state.attachedFiles.push({
      kind: "text",
      name: "preview_code_buggy.html",
      size: state.previewHtmlContent.length,
      content: state.previewHtmlContent
    });
    renderAttachStrip();
  }

  var inp = document.getElementById("promptInput");
  inp.value = "Perbaiki error JavaScript/HTML berikut yang muncul di Live Preview, lalu berikan kode HTML lengkap yang sudah bebas error:\n\n" + errSummary;
  autoGrow(inp);
  updateTokenMeter();

  if (window.innerWidth <= 959) closePreviewPane();
  inp.focus();
  sendPrompt();
}

function buildTtsControlsHtmlForTurn(tIdx) {
  var isThis = state.ttsState && state.ttsState.turnIdx === tIdx;
  var st = isThis ? state.ttsState.status : "idle";
  var isLoading = st === "loading";
  var isSpeaking = st === "speaking";
  var isPaused = st === "paused";
  var btnCls = "icon-action-btn" + (isLoading ? " tts-loading" : ((isSpeaking || isPaused) ? " tts-speaking" : ""));
  var iconHtml = isLoading
    ? '<span class="btn-spinner" aria-hidden="true"></span>'
    : (isSpeaking ? ICONS.pause : ICONS.volume);
  var lbl = isSpeaking ? t("pauseSpeech") : t("speakAnswer");
  return '<button class="' + btnCls + '" onclick="toggleSpeakTurn(' + tIdx + ')" aria-label="' + escapeHtml(lbl) + '" title="' + escapeHtml(lbl) + '">' + iconHtml + '</button>'
    + ((isLoading || isSpeaking || isPaused) ? '<button class="icon-action-btn tts-speaking" onclick="stopSpeech()" aria-label="' + escapeHtml(t("stopSpeech")) + '" title="' + escapeHtml(t("stopSpeech")) + '">' + ICONS.stop + '</button>' : '');
}

function syncTtsButtonsUI() {
  var wraps = document.querySelectorAll(".tts-btn-group[id^='tts-wrap-']");
  for (var i = 0; i < wraps.length; i++) {
    var idx = Number(wraps[i].id.replace("tts-wrap-", ""));
    if (Number.isInteger(idx)) wraps[i].innerHTML = buildTtsControlsHtmlForTurn(idx);
  }
}

function stripMarkdownForSpeech(md) {
  return String(md || "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#>*_~|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function detectTextLangForTts(text) {
  var s = String(text || "").slice(0, 600);
  if (/[\u0600-\u06FF]/.test(s)) return "ar";
  if (/[\u3040-\u30FF]/.test(s)) return "ja";
  if (/[\uAC00-\uD7AF]/.test(s)) return "ko";
  if (/[\u4E00-\u9FFF]/.test(s)) return "zh";
  var low = s.toLowerCase();
  if (/\b(yang|dan|untuk|dengan|tidak|adalah|bisa|ini|itu|pada|dalam|dari|sebagai|atau)\b/.test(low)) return "id";
  if (/\b(el|la|los|las|para|con|como|que|por|una|este|pero)\b/.test(low)) return "es";
  if (/\b(le|la|les|pour|avec|dans|une|est|pas|sur|mais)\b/.test(low)) return "fr";
  if (/\b(der|die|das|und|ist|nicht|mit|für|ein|eine|auf)\b/.test(low)) return "de";
  if (/\b(the|and|for|with|that|this|from|your|have|are|will)\b/.test(low)) return "en";
  return state.lang || "id";
}

function pickBestVoiceForLang(langPrefix) {
  if (!("speechSynthesis" in window)) return { voice: null, exactMatch: false };
  var voices = [];
  try { voices = window.speechSynthesis.getVoices() || []; } catch (_) {}
  if (!voices.length) return { voice: null, exactMatch: false };
  var lp = String(langPrefix || "id").toLowerCase();

  var matchesLang = function(v) {
    var vl = String((v && v.lang) || "").toLowerCase().replace("_", "-");
    return vl === lp || vl.indexOf(lp + "-") === 0;
  };
  var matched = voices.filter(matchesLang);
  if (matched.length > 0) {
    // 1. Prefer offline/local voice matching the exact language!
    var localExact = matched.find(function(v) { return v.localService; });
    if (localExact) return { voice: localExact, exactMatch: true };
    // 2. If offline, cannot use cloud voice; if online, use Google/Edge natural voice for that exact language!
    if (navigator.onLine) {
      var googleVoice = matched.find(function(v) { return /google|natural|online|microsoft/i.test(v.name || ""); });
      return { voice: googleVoice || matched[0], exactMatch: true };
    }
    return { voice: null, exactMatch: false };
  }
  // Never force an English voice to read Indonesian/Arabic/Japanese text!
  return { voice: null, exactMatch: false };
}

function splitSpeechChunks(text, maxLen) {
  var limit = maxLen || 180;
  var sentences = String(text || "").match(/[^.!?\n]+[.!?\n]*/g) || [text];
  var chunks = [];
  var cur = "";
  for (var i = 0; i < sentences.length; i++) {
    var seg = sentences[i].trim();
    if (!seg) continue;
    if ((cur + " " + seg).trim().length <= limit) {
      cur = (cur + " " + seg).trim();
    } else {
      if (cur) chunks.push(cur);
      if (seg.length > limit) {
        for (var p = 0; p < seg.length; p += limit) chunks.push(seg.slice(p, p + limit));
        cur = "";
      } else {
        cur = seg;
      }
    }
  }
  if (cur) chunks.push(cur);
  return chunks;
}

/* stopSpeech() and toggleSpeakTurn() are implemented in v71-modules.js */

function runTtsFromCurrentChunk(runId) {
  if (state._ttsRunId !== runId || state.ttsState.status !== "speaking") return;
  if (state.view !== "chat" || (state.ttsState.chatId && state.activeChatId !== state.ttsState.chatId)) { stopSpeech(); return; }
  var chunks = state.ttsState.chunks || [];
  var idx = Number(state.ttsState.chunkIdx) || 0;
  if (idx >= chunks.length) {
    state.ttsState = { turnIdx: -1, status: "idle", chunks: [], chunkIdx: 0, lang: "id-ID", voice: null };
    syncTtsButtonsUI();
    return;
  }
  var synth = window.speechSynthesis;
  var utter = new SpeechSynthesisUtterance(chunks[idx]);
  utter.lang = state.ttsState.lang || "id-ID";
  if (state.ttsState.voice) utter.voice = state.ttsState.voice;
  utter.rate = 1.0;
  utter.onend = function() {
    if (state._ttsRunId !== runId || state.ttsState.status !== "speaking") return;
    state.ttsState.chunkIdx = idx + 1;
    runTtsFromCurrentChunk(runId);
  };
  utter.onerror = function(ev) {
    if (state._ttsRunId !== runId) return;
    if (ev && (ev.error === "canceled" || ev.error === "interrupted")) return;
    state.ttsState = { turnIdx: -1, status: "idle", chunks: [], chunkIdx: 0, lang: "id-ID", voice: null };
    syncTtsButtonsUI();
  };
  synth.speak(utter);
}

function syncComposerStatusStrip() {
  var strip = document.getElementById("composerStatusStrip");
  if (!strip) return;
  var badge = document.getElementById("inputAutoBadge");
  var meter = document.getElementById("tokenMeter");
  var clr = document.getElementById("clearComposerBtn");
  var inp = document.getElementById("promptInput");
  var hasAnyInput = Boolean((inp && inp.value.length > 0) || (state.attachedFiles && state.attachedFiles.length > 0));
  if (clr) clr.style.display = hasAnyInput ? "inline-flex" : "none";
  var showBadge = Boolean(badge && badge.style.display !== "none");
  var showMeter = Boolean(meter && meter.style.display !== "none");
  strip.style.display = (showBadge || showMeter || hasAnyInput) ? "flex" : "none";
}

function updateTokenMeter() {
  var meter = document.getElementById("tokenMeter");
  var inp = document.getElementById("promptInput");
  if (!meter || !inp) return;

  var trimmedPromptLen = (inp.value || "").trim().length;
  var attChars = 0;
  var imgTokBonus = 0;
  for (var i = 0; i < state.attachedFiles.length; i++) {
    if (state.attachedFiles[i].kind === "image") imgTokBonus += 320;
    else attChars += (state.attachedFiles[i].content || "").length;
  }
  var totalChars = trimmedPromptLen + attChars;
  if (totalChars === 0 && imgTokBonus === 0) {
    meter.style.display = "none";
    syncComposerStatusStrip();
    return;
  }
  var estTokens = Math.max(1, Math.ceil(totalChars / 3.8) + imgTokBonus);
  meter.style.display = "inline-flex";
  meter.textContent = "~" + estTokens.toLocaleString() + " tok";
  meter.classList.remove("warn", "danger");
  if (estTokens >= 14000) meter.classList.add("danger");
  else if (estTokens >= 6000) meter.classList.add("warn");
  syncComposerStatusStrip();
}

function applyUiScaleAndDensity() {
  var s = Math.max(90, Math.min(120, Number(state.uiScale) || 100));
  state.uiScale = s;
  document.documentElement.style.setProperty("--ui-scale", String((s / 100).toFixed(2)));
  document.documentElement.setAttribute("data-density", state.uiDensity === "compact" ? "compact" : "comfortable");
  localStorage.setItem("sm51_scale", String(s));
  localStorage.setItem("sm51_density", state.uiDensity);
}

function syncScaleAndDensityUI() {
  var slider = document.getElementById("optUiScale");
  var badge = document.getElementById("uiScaleBadge");
  if (slider) slider.value = state.uiScale;
  if (badge) badge.textContent = state.uiScale + "%";

  var chips = document.querySelectorAll(".scale-chip");
  for (var i = 0; i < chips.length; i++) {
    chips[i].classList.toggle("active", chips[i].textContent === (state.uiScale + "%"));
  }
  var cb = document.getElementById("densCompactBtn");
  var fb = document.getElementById("densComfyBtn");
  if (cb && fb) {
    cb.classList.toggle("active", state.uiDensity === "compact");
    fb.classList.toggle("active", state.uiDensity !== "compact");
  }
}

function onUiScaleChange(val) {
  state.uiScale = Number(val) || 100;
  applyUiScaleAndDensity();
  syncScaleAndDensityUI();
  if (state.view === "settings") setSettingsDirty(true);
}

function setUiDensity(dens) {
  state.uiDensity = dens === "compact" ? "compact" : "comfortable";
  applyUiScaleAndDensity();
  syncScaleAndDensityUI();
  if (state.view === "settings") setSettingsDirty(true);
}

/* ============================================================================
   19. v5.2 MODULES: URL READER TOGGLE, LIVE CODE EDITOR, DIFF VIEWER,
       MODEL HEALTH CHECK, TEMPERATURE SLIDER & AUTO-SAVE DRAFTS
   ============================================================================ */

/* Auto-Save Composer Drafts per Chat Room */
function getDraftKey() {
  return state.activeChatId || "__new__";
}

function saveCurrentChatDraft() {
  var inp = document.getElementById("promptInput");
  if (!inp) return;
  try {
    var map = loadJson("sm52_drafts", {});
    var k = getDraftKey();
    if (inp.value) map[k] = inp.value;
    else delete map[k];
    var keys = Object.keys(map);
    if (keys.length > 30) delete map[keys[0]];
    localStorage.setItem("sm52_drafts", JSON.stringify(map));
  } catch (_) {}
}

function restoreCurrentChatDraft() {
  var inp = document.getElementById("promptInput");
  if (!inp) return;
  var map = loadJson("sm52_drafts", {});
  inp.value = map[getDraftKey()] || "";
  autoGrow(inp);
  updateTokenMeter();
  updateInputAutoBadge();
}

function clearCurrentChatDraft() {
  try {
    var map = loadJson("sm52_drafts", {});
    delete map[getDraftKey()];
    localStorage.setItem("sm52_drafts", JSON.stringify(map));
  } catch (_) {}
}

/* Webpage URL Reader Toggle */
function syncUrlToggleUI() {
  var btn = document.getElementById("urlToggleBtn");
  if (btn) {
    btn.classList.toggle("url-active", state.urlReaderEnabled);
    btn.title = state.urlReaderEnabled ? t("urlReaderOn") : t("urlReaderOff");
  }
  syncMobileToolsIndicator();
}

function toggleUrlReader() {
  state.urlReaderEnabled = !state.urlReaderEnabled;
  localStorage.setItem("sm52_url_read", state.urlReaderEnabled ? "1" : "0");
  syncUrlToggleUI();
  updateInputAutoBadge();
  showToast(state.urlReaderEnabled ? t("urlReaderOn") : t("urlReaderOff"));
}

/* Live Code Editor inside Split Preview Pane */
function setPreviewTab(tab) {
  state.previewTab = tab === "editor" ? "editor" : "preview";
  var isEdit = state.previewTab === "editor";
  document.getElementById("prevTabViewBtn").classList.toggle("active", !isEdit);
  document.getElementById("prevTabEditBtn").classList.toggle("active", isEdit);
  document.getElementById("previewStage").style.display = isEdit ? "none" : "flex";
  document.getElementById("previewEditorStage").style.display = isEdit ? "flex" : "none";
  document.getElementById("prevViewportSeg").style.display = isEdit ? "none" : "inline-flex";
  document.getElementById("prevRunEditBtn").style.display = isEdit ? "inline-flex" : "none";

  if (isEdit) {
    renderPreviewFileTabs();
    var ed = document.getElementById("previewCodeEditor");
    ed.value = (state.previewFiles && state.previewFiles[state.previewActiveFile]) || "";
    updatePreviewEditorMeta();
    setTimeout(function() { ed.focus(); }, 25);
  }
}

function updatePreviewEditorMeta() {
  var ed = document.getElementById("previewCodeEditor");
  var meta = document.getElementById("peditMeta");
  if (!ed || !meta) return;
  var lines = (ed.value || "").split("\n").length;
  meta.textContent = lines + " baris • Ctrl+Enter untuk Run";
}

function handlePreviewEditorKey(e) {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    e.preventDefault();
    runPreviewEditorCode();
    return;
  }
  if (e.key === "Tab") {
    e.preventDefault();
    var el = e.target;
    var s = el.selectionStart;
    var end = el.selectionEnd;
    el.value = el.value.substring(0, s) + "  " + el.value.substring(end);
    el.selectionStart = el.selectionEnd = s + 2;
  }
}

function runPreviewEditorCode() {
  var ed = document.getElementById("previewCodeEditor");
  if (!ed) return;
  if (state.previewFiles) state.previewFiles[state.previewActiveFile] = ed.value;
  state.previewHtmlContent = composePreviewHtmlFromFiles();
  clearPreviewConsole();
  var frame = document.getElementById("previewFrame");
  state.previewHandshakeOk = false;
  frame.srcdoc = "";
  setPreviewTab("preview");
  setTimeout(function() {
    loadPreviewContentIntoFrame(state.previewHtmlContent);
  }, 25);
  showToast("Preview diperbarui dari Editor Multi-File!");
}

/* Code Revision Diff Viewer (LCS Line Diff) */
function computeLineDiff(oldStr, newStr) {
  var a = String(oldStr || "").replace(/\r\n/g, "\n").split("\n");
  var b = String(newStr || "").replace(/\r\n/g, "\n").split("\n");

  if (a.length * b.length > 360000) {
    var start = 0;
    while (start < a.length && start < b.length && a[start] === b[start]) start++;
    var endA = a.length - 1, endB = b.length - 1;
    while (endA >= start && endB >= start && a[endA] === b[endB]) { endA--; endB--; }
    var fastOps = [];
    for (var p = 0; p < start; p++) fastOps.push({ type: "ctx", aLn: p + 1, bLn: p + 1, text: a[p] });
    for (var da = start; da <= endA; da++) fastOps.push({ type: "del", aLn: da + 1, bLn: "", text: a[da] });
    for (var db = start; db <= endB; db++) fastOps.push({ type: "add", aLn: "", bLn: db + 1, text: b[db] });
    for (var s = 0; s < a.length - 1 - endA; s++) fastOps.push({ type: "ctx", aLn: endA + 2 + s, bLn: endB + 2 + s, text: a[endA + 1 + s] });
    return fastOps;
  }

  var m = a.length, n = b.length;
  var dp = [];
  for (var i = 0; i <= m; i++) {
    dp[i] = new Int32Array(n + 1);
  }
  for (var r = m - 1; r >= 0; r--) {
    for (var c = n - 1; c >= 0; c--) {
      if (a[r] === b[c]) dp[r][c] = dp[r + 1][c + 1] + 1;
      else dp[r][c] = dp[r + 1][c] >= dp[r][c + 1] ? dp[r + 1][c] : dp[r][c + 1];
    }
  }

  var ops = [];
  var x = 0, y = 0;
  while (x < m && y < n) {
    if (a[x] === b[y]) {
      ops.push({ type: "ctx", aLn: x + 1, bLn: y + 1, text: a[x] });
      x++; y++;
    } else if (dp[x + 1][y] >= dp[x][y + 1]) {
      ops.push({ type: "del", aLn: x + 1, bLn: "", text: a[x] });
      x++;
    } else {
      ops.push({ type: "add", aLn: "", bLn: y + 1, text: b[y] });
      y++;
    }
  }
  while (x < m) { ops.push({ type: "del", aLn: x + 1, bLn: "", text: a[x] }); x++; }
  while (y < n) { ops.push({ type: "add", aLn: "", bLn: y + 1, text: b[y] }); y++; }
  return ops;
}

function openCodeDiff(regIdx) {
  var item = state.codeBlockRegistry[regIdx];
  if (!item || !item.prevCode) return;

  var ops = computeLineDiff(item.prevCode, item.code);
  var added = 0, removed = 0;
  var html = "";
  for (var i = 0; i < ops.length; i++) {
    var op = ops[i];
    var sign = " ";
    if (op.type === "add") { added++; sign = "+"; }
    else if (op.type === "del") { removed++; sign = "-"; }
    html += '<div class="diff-line ' + op.type + '">'
      + '<span class="diff-ln">' + op.aLn + '</span>'
      + '<span class="diff-ln">' + op.bLn + '</span>'
      + '<span class="diff-sign">' + sign + '</span>'
      + '<span>' + escapeHtml(op.text) + '</span>'
      + '</div>';
  }

  document.getElementById("diffModalTitle").textContent = t("diffModalTitle") + " (" + (item.lang || "code").toUpperCase() + ")";
  document.getElementById("diffModalSub").textContent = "Membandingkan " + (item.prevLabel || "versi sebelumnya") + " -> Giliran #" + (item.turnIdx + 1);
  document.getElementById("diffStatsBadge").innerHTML = '<span class="diff-add-cnt">+' + added + '</span><span class="diff-del-cnt">-' + removed + '</span>';
  document.getElementById("diffBody").innerHTML = html;
  document.getElementById("diffModal").classList.add("open");
}

function closeDiffModal() {
  document.getElementById("diffModal").classList.remove("open");
}

/* Temperature Controls */
function syncTempUI() {
  var slider = document.getElementById("optTemp");
  var badge = document.getElementById("tempValBadge");
  if (slider) slider.value = state.temperature;
  if (badge) badge.textContent = Number(state.temperature).toFixed(1);
  var chips = document.querySelectorAll(".temp-chip");
  for (var i = 0; i < chips.length; i++) {
    chips[i].classList.toggle("active", Number(chips[i].getAttribute("data-tval")) === Number(state.temperature));
  }
}

function onTempChange(val) {
  var n = Number(val);
  if (!Number.isFinite(n)) n = 0.5;
  state.temperature = Math.max(0, Math.min(1, Math.round(n * 10) / 10));
  localStorage.setItem("sm52_temp", String(state.temperature));
  syncTempUI();
  if (state.view === "settings") setSettingsDirty(true);
}

/* Model Health Check */
async function runModelHealthCheck() {
  if (state.healthBusy) return;
  syncDraftFromInputs();
  var listEl = document.getElementById("healthResultsList");
  var btn = document.getElementById("runHealthBtn");
  if (!listEl || !btn) return;

  var models = state.draftWorkersEditor.map(function(w) {
    return { provider: w.provider || "auto", id: w.id, role: w.role || "Worker" };
  });
  var synthReg = customSelectRegistry["csSynthModel"];
  var synthId = state.synthCustomMode
    ? ((document.getElementById("optSynthModel") && document.getElementById("optSynthModel").value.trim()) || "auto")
    : ((synthReg && synthReg.value && synthReg.value !== "__custom__") ? synthReg.value : (state.synthModel || "auto"));
  models.push({ provider: state.synthProv || "auto", id: synthId, role: "Synthesizer Final" });

  state.healthBusy = true;
  setButtonLoading(btn, true);
  listEl.innerHTML = models.map(function(m) {
    return '<div class="health-item"><div class="health-left"><strong>' + escapeHtml(m.id) + '</strong><span>' + escapeHtml(m.role) + '</span></div><span class="health-pill wait">Checking...</span></div>';
  }).join("");

  try {
    var payload = {
      models: models,
      customGroqKey: getLiveKeysJoinedForProvider("groq"),
      customOpenRouterKey: getLiveKeysJoinedForProvider("openrouter"),
      customGeminiKey: getLiveKeysJoinedForProvider("gemini"),
      customNvidiaKey: getLiveKeysJoinedForProvider("nvidia")
    };

    var r = await fetch("/api/health-check", {
      method: "POST",
      headers: apiHeaders(),
      body: JSON.stringify(payload)
    });
    var d = await r.json();
    if (!r.ok) {
      listEl.innerHTML = '<div style="color:var(--err-text);font-size:13px">' + escapeHtml(d.message || "Health check gagal.") + '</div>';
    } else {
      var resArr = d.results || [];
      var hasAnyFail = resArr.some(function(x) { return !x.ok; });
      var healBtn = document.getElementById("autoHealBtn");
      if (healBtn) healBtn.style.display = hasAnyFail ? "inline-flex" : "none";
      listEl.innerHTML = resArr.map(function(item) {
        var keyNote = item.keyTotal > 1 ? (" • Key #" + item.keyIndex + "/" + item.keyTotal) : "";
        var autoTag = item.wasAuto ? " (Auto)" : "";
        var sub = "[" + String(item.provider || "ai").toUpperCase() + "] " + (item.ok ? (item.role + keyNote) : (item.error || ("HTTP " + item.status)));
        var pill = item.ok
          ? '<span class="health-pill ok">OK • ' + item.latencyMs + 'ms</span>'
          : '<span class="health-pill fail">HTTP ' + (item.status || "ERR") + '</span>';
        return '<div class="health-item"><div class="health-left"><strong title="' + escapeHtml(item.id) + '">' + escapeHtml(item.id + autoTag) + '</strong><span title="' + escapeHtml(sub) + '">' + escapeHtml(sub) + '</span></div>' + pill + '</div>';
      }).join("");
    }
  } catch (err) {
    listEl.innerHTML = '<div style="color:var(--err-text);font-size:13px">' + escapeHtml(err.message || "Network error") + '</div>';
  }

  state.healthBusy = false;
  setButtonLoading(btn, false);
  loadModelHealthPanel();
}


/* ============================================================================
   20. v6.0 MODULES: WEB SEARCH TOGGLE, COOLDOWN PANEL, UNSAVED TRACKER & PWA
   ============================================================================ */
function syncWebSearchUI() {
  var btn = document.getElementById("webSearchBtn");
  if (btn) {
    btn.classList.toggle("search-active", state.webSearchEnabled);
    btn.title = state.webSearchEnabled ? t("webSearchOn") : t("webSearchOff");
  }
  syncMobileToolsIndicator();
}

function toggleWebSearch() {
  state.webSearchEnabled = !state.webSearchEnabled;
  localStorage.setItem("sm60_web_search", state.webSearchEnabled ? "1" : "0");
  syncWebSearchUI();
  updateInputAutoBadge();
  showToast(state.webSearchEnabled ? t("webSearchOn") : t("webSearchOff"));
}

function setSettingsDirty(dirty) {
  state.settingsDirty = Boolean(dirty);
  var bar = document.getElementById("settingsSaveBar");
  var pill = document.getElementById("unsavedIndicator");
  if (bar) bar.classList.toggle("is-dirty", state.settingsDirty);
  if (pill) pill.style.display = state.settingsDirty ? "inline-flex" : "none";
}

function setupSettingsDirtyTracking() {
  var pane = document.getElementById("viewSettings");
  if (!pane) return;
  var mark = function(ev) {
    var el = ev.target;
    if (!el) return;
    if (el.id && (el.id.indexOf("acct") === 0 || el.id === "aiPresetKeyword" || el.id === "newFolderInput" || el.id === "newTplCmd" || el.id === "newTplTitle" || el.id === "newTplBody")) return;
    setSettingsDirty(true);
  };
  pane.addEventListener("input", mark);
  pane.addEventListener("change", mark);
}

function formatCooldownDuration(sec) {
  var s = Math.max(0, Number(sec) || 0);
  if (s >= 3600) {
    var h = Math.floor(s / 3600);
    var m = Math.floor((s % 3600) / 60);
    return h + "j " + m + "m";
  }
  var mins = Math.floor(s / 60);
  var rem = s % 60;
  return mins > 0 ? (mins + "m " + rem + "d") : (rem + "d");
}

async function loadModelHealthPanel() {
  var box = document.getElementById("cooldownList");
  if (!box) return;
  var activeProvs = getActiveProvidersList();
  var canResetGlobal = Boolean(!state.serverStatus.dbConfigured || (state.authUser && state.authUser.isOwner));
  var resetAllBtn = document.getElementById("resetAllCooldownBtn");
  if (resetAllBtn) resetAllBtn.style.display = (canResetGlobal && activeProvs.length > 0) ? "inline-flex" : "none";

  if (activeProvs.length === 0) {
    state.cooldownItems = [];
    box.innerHTML = '<div class="card-sub">' + escapeHtml(t("usageNoKeysMsg")) + '</div>';
    return;
  }

  try {
    var r = await fetch("/api/model-health?providers=" + encodeURIComponent(activeProvs.join(",")), { headers: apiHeaders() });
    if (!r.ok) return;
    var d = await r.json();
    var rawItems = Array.isArray(d.items) ? d.items : [];
    var items = rawItems.filter(function(it) {
      return it && activeProvs.indexOf(String(it.provider || "").toLowerCase()) !== -1;
    });
    state.cooldownItems = items;

    if (items.length === 0) {
      box.innerHTML = '<div class="card-sub">' + escapeHtml(t("cooldownEmpty")) + '</div>';
      return;
    }

    var grpCd = [], grpOk = [], grpReady = [];
    for (var i = 0; i < items.length; i++) {
      var entry = { item: items[i], idx: i };
      if (items[i].inCooldown) grpCd.push(entry);
      else if (items[i].status === "ok") grpOk.push(entry);
      else grpReady.push(entry);
    }

    if (!state.cooldownGroupOpen) state.cooldownGroupOpen = { cd: false, ok: false, ready: false };

    var renderGroup = function(key, title, cls, arr) {
      if (!arr.length) return "";
      var isOpen = Boolean(state.cooldownGroupOpen[key]);
      var cards = "";
      for (var k = 0; k < arr.length; k++) {
        var it = arr[k].item;
        var origIdx = arr[k].idx;
        var pill = it.inCooldown
          ? '<span class="health-pill fail">Cooldown ' + escapeHtml(formatCooldownDuration(it.cooldownRemainingSec)) + '</span>'
          : (it.status === "ok"
              ? '<span class="health-pill ok">OK' + (it.latencyMs ? (" • " + it.latencyMs + "ms") : "") + '</span>'
              : '<span class="health-pill wait">Siap</span>');
        var sub = "[" + String(it.provider || "").toUpperCase() + "] " + (it.inCooldown ? (it.lastError || it.rawStatus) : "Aktif / Siap pakai");
        cards += '<div class="health-item">'
          + '<div class="health-left"><strong title="' + escapeHtml(it.modelId) + '">' + escapeHtml(it.modelId) + '</strong><span title="' + escapeHtml(sub) + '">' + escapeHtml(sub) + '</span></div>'
          + '<div class="cooldown-right">' + pill
          + (it.inCooldown && canResetGlobal ? '<button type="button" class="cooldown-reset-btn" onclick="resetModelCooldownByIdx(' + origIdx + ')">Reset</button>' : '')
          + '</div>'
          + '</div>';
      }
      return '<div class="model-group-block' + (isOpen ? ' is-open' : '') + '" data-mgrp="' + key + '">'
        + '<button type="button" class="model-group-head ' + cls + '" aria-expanded="' + (isOpen ? 'true' : 'false') + '" onclick="toggleModelHealthGroup(\'' + key + '\')">'
        +   '<span class="model-group-title">' + escapeHtml(title) + '</span>'
        +   '<span class="model-group-right">'
        +     '<span class="model-group-count">' + arr.length + '</span>'
        +     '<span class="model-group-chev ico-slot">' + ICONS.chevDown + '</span>'
        +   '</span>'
        + '</button>'
        + '<div class="model-group-grid"' + (isOpen ? '' : ' style="display:none"') + '>' + cards + '</div>'
        + '</div>';
    };

    var html = renderGroup("cd", t("modelGrpCooldown"), "grp-cd", grpCd)
      + renderGroup("ok", t("modelGrpOk"), "grp-ok", grpOk)
      + renderGroup("ready", t("modelGrpReady"), "", grpReady);
    box.innerHTML = html;
  } catch (_) {}
}

function toggleModelHealthGroup(groupKey) {
  if (!state.cooldownGroupOpen) state.cooldownGroupOpen = { cd: false, ok: false, ready: false };
  var next = !state.cooldownGroupOpen[groupKey];
  state.cooldownGroupOpen[groupKey] = next;
  var blk = document.querySelector('#cooldownList .model-group-block[data-mgrp="' + groupKey + '"]');
  if (blk) {
    blk.classList.toggle("is-open", next);
    var head = blk.querySelector(".model-group-head");
    var grid = blk.querySelector(".model-group-grid");
    if (head) head.setAttribute("aria-expanded", next ? "true" : "false");
    if (grid) grid.style.display = next ? "grid" : "none";
  }
}

function resetModelCooldownByIdx(idx) {
  var it = (state.cooldownItems || [])[idx];
  if (!it) return;
  resetModelCooldown(it.provider, it.modelId);
}

async function resetModelCooldown(provider, modelId, skipConfirm) {
  if (!modelId && !skipConfirm) {
    openConfirmModal(
      t("confirmResetCooldownTitle"),
      t("confirmResetCooldownMsg"),
      t("resetAllCooldown"),
      function() { resetModelCooldown(provider, modelId, true); },
      { tone: "warning" }
    );
    return;
  }
  if (!modelId) setButtonLoading("resetAllCooldownBtn", true);
  try {
    var r = await fetch("/api/model-health/reset", {
      method: "POST",
      headers: apiHeaders(),
      body: JSON.stringify({ provider: provider || "", modelId: modelId || "" })
    });
    if (r.ok) {
      showToast(modelId ? ("Cooldown " + modelId + " direset!") : "Semua cooldown model berhasil direset!");
      await loadModelHealthPanel();
      discoverLiveModels(false);
    }
  } catch (_) {}
  setButtonLoading("resetAllCooldownBtn", false);
}

function registerPwa() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js").catch(function() {});
  }
  window.addEventListener("beforeinstallprompt", function(e) {
    e.preventDefault();
    state.deferredInstallPrompt = e;
    var btn = document.getElementById("installPwaBtn");
    if (btn) btn.style.display = "inline-flex";
  });
  window.addEventListener("appinstalled", function() {
    state.deferredInstallPrompt = null;
    var btn = document.getElementById("installPwaBtn");
    if (btn) btn.style.display = "none";
    showToast("SolarMind berhasil dipasang sebagai aplikasi!");
  });
}

async function installPwaApp() {
  if (!state.deferredInstallPrompt) return;
  try {
    state.deferredInstallPrompt.prompt();
    await state.deferredInstallPrompt.userChoice;
  } catch (_) {}
  state.deferredInstallPrompt = null;
  var btn = document.getElementById("installPwaBtn");
  if (btn) btn.style.display = "none";
}


/* ============================================================================
   21. v6.2 UX MODULES: MOBILE SHEETS, BLOB PREVIEW TAB, EDGE-SWIPE & VIEWPORT
   ============================================================================ */
/* toggleTopMoreMenu() & syncMobileToolsIndicator() moved to /js/ui-mobile.js */

function syncPreviewAutoUpdateUI() {
  var btn = document.getElementById("prevAutoUpdateBtn");
  if (!btn) return;
  btn.classList.toggle("active", Boolean(state.autoUpdatePreview));
  btn.title = state.autoUpdatePreview
    ? "Auto-Update Preview: AKTIF (otomatis perbarui saat AI merevisi kode web)"
    : "Auto-Update Preview: NONAKTIF";
}

function togglePreviewAutoUpdate() {
  state.autoUpdatePreview = !state.autoUpdatePreview;
  localStorage.setItem("sm62_auto_prev", state.autoUpdatePreview ? "1" : "0");
  syncPreviewAutoUpdateUI();
  showToast(state.autoUpdatePreview ? "Auto-Update Preview: AKTIF" : "Auto-Update Preview: NONAKTIF");
}

function maybeAutoUpdatePreview(turnIdx) {
  if (!state.previewOpen || !state.autoUpdatePreview) return;
  var latestWebIdx = -1;
  for (var i = 0; i < state.codeBlockRegistry.length; i++) {
    var b = state.codeBlockRegistry[i];
    if (b.turnIdx !== turnIdx) continue;
    var lLow = String(b.lang || "").toLowerCase();
    var isWeb = ["html", "htm", "svg"].indexOf(lLow) !== -1
      || (String(b.code || "").trim().indexOf("<!DOCTYPE") === 0 || String(b.code || "").trim().indexOf("<html") === 0);
    if (isWeb) latestWebIdx = i;
  }
  if (latestWebIdx === -1) return;

  var item = state.codeBlockRegistry[latestWebIdx];
  var siblingCss = [];
  var siblingJs = [];
  if (item.lang !== "svg") {
    for (var j = 0; j < state.codeBlockRegistry.length; j++) {
      var s = state.codeBlockRegistry[j];
      if (s.turnIdx === turnIdx && j !== latestWebIdx) {
        if (s.lang === "css") siblingCss.push(s.code);
        if (s.lang === "js" || s.lang === "javascript") siblingJs.push(s.code);
      }
    }
  }

  state.previewFiles = {
    html: item.code || "",
    css: siblingCss.join("\n\n"),
    js: siblingJs.join("\n\n")
  };
  state.previewHtmlContent = composePreviewHtmlFromFiles();
  clearPreviewConsole();
  loadPreviewContentIntoFrame(state.previewHtmlContent);
  renderPreviewFileTabs();
  if (state.previewTab === "editor") {
    var ed = document.getElementById("previewCodeEditor");
    if (ed) {
      ed.value = state.previewFiles[state.previewActiveFile] || "";
      updatePreviewEditorMeta();
    }
  }
  showToast("Live Preview diperbarui otomatis!");
}

/* toggleMobileToolsSheet() moved to /js/ui-mobile.js */

function openPreviewInNewTab() {
  if (!state.previewHtmlContent) return;
  var blob = new Blob([state.previewHtmlContent], { type: "text/html;charset=utf-8" });
  var url = URL.createObjectURL(blob);
  var win = window.open(url, "_blank", "noopener,noreferrer");
  if (!win) showToast("Izinkan pop-up untuk membuka preview di tab baru.");
  setTimeout(function() { URL.revokeObjectURL(url); }, 60000);
}

/* Mobile edge-swipe & visualViewport sync moved to /js/ui-mobile.js */

/* ============================================================================
   22. v6.4 MODULES: CROSS-MODEL USER MEMORY, FAST MODE PICKER + LIMIT BANNER,
       CROSS-DEVICE AUTO-SYNC & RELIABLE PAGEHIDE DELETE
   ============================================================================ */
function openUserMemorySection() {
  navigateTo("settings", "ai");
  setTimeout(function() {
    var card = document.getElementById("userMemoryCard");
    if (card && card.scrollIntoView) card.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 60);
}

function buildClientUserMemoryPrompt() {
  var list = Array.isArray(state.userMemories) ? state.userMemories : [];
  if (list.length === 0) return "";
  return "Memori Pribadi Pengguna (berlaku lintas seluruh model AI):\n"
    + list.map(function(m) { return "- [" + (m.category || "profil") + "] " + m.fact; }).join("\n");
}

function renderUserMemorySettingsUI() {
  var cb = document.getElementById("optAutoRemember");
  if (cb) cb.checked = Boolean(state.autoRemember);
  renderCustomSelect("csUserMemCat", [
    { value: "profil", label: "Profil" },
    { value: "preferensi", label: "Preferensi" },
    { value: "proyek", label: "Proyek" },
    { value: "teknis", label: "Teknis / Stack" }
  ], state.userMemCat || "profil", function(v) { state.userMemCat = v; });
  renderUserMemoriesList();
}

function renderUserMemoriesList() {
  var box = document.getElementById("userMemoryList");
  var note = document.getElementById("userMemCountNote");
  var clrBtn = document.getElementById("clearUserMemBtn");
  if (!box) return;
  var list = Array.isArray(state.userMemories) ? state.userMemories : [];
  if (note) note.textContent = list.length + " fakta tersimpan • aktif di semua model AI";
  if (clrBtn) clrBtn.style.display = list.length > 0 ? "inline-flex" : "none";

  if (list.length === 0) {
    box.innerHTML = '<div class="card-sub" style="padding:8px 2px">Belum ada memori pribadi. Tambahkan fakta tentang dirimu, atau biarkan AI mengingat otomatis dari percakapanmu.</div>';
    return;
  }
  var html = "";
  for (var i = 0; i < list.length; i++) {
    var m = list[i];
    var isAuto = m.source === "auto";
    html += '<div class="user-mem-item">'
      + '<div class="user-mem-left">'
      +   '<span class="user-mem-cat-pill' + (isAuto ? " auto-src" : "") + '">' + escapeHtml(m.category || "profil") + (isAuto ? " • AI" : "") + '</span>'
      +   '<span class="user-mem-fact">' + escapeHtml(m.fact) + '</span>'
      + '</div>'
      + '<div class="user-mem-actions">'
      +   '<button type="button" class="icon-action-btn" style="width:30px;height:30px" onclick="editUserMemoryFact(' + i + ')" title="Edit">' + ICONS.edit + '</button>'
      +   '<button type="button" class="icon-action-btn" style="width:30px;height:30px;color:var(--err-text)" onclick="deleteUserMemoryFact(' + i + ')" title="Hapus">' + ICONS.trash + '</button>'
      + '</div>'
      + '</div>';
  }
  box.innerHTML = html;
}

function onAutoRememberChange(checked) {
  state.autoRemember = Boolean(checked);
  localStorage.setItem("sm64_auto_mem", state.autoRemember ? "1" : "0");
  syncQuickPreferenceToD1();
  showToast(state.autoRemember ? "Ingat Otomatis: AKTIF" : "Ingat Otomatis: NONAKTIF");
}

async function addUserMemoryFact() {
  var inp = document.getElementById("newUserMemInput");
  if (!inp) return;
  var fact = (inp.value || "").trim().slice(0, 260);
  if (!fact) { showToast("Tulis fakta memori terlebih dahulu."); return; }
  var cat = state.userMemCat || "profil";

  if (state.serverStatus.dbConfigured) {
    try {
      var r = await fetch("/api/user-memory", {
        method: "POST",
        headers: apiHeaders(),
        body: JSON.stringify({ fact: fact, category: cat, source: "manual" })
      });
      var d = await r.json();
      if (!r.ok) { showToast(d.message || "Gagal menyimpan memori."); return; }
      if (!d.duplicate && d.memory) {
        state.userMemories.unshift(d.memory);
        localStorage.setItem("sm64_user_mem", JSON.stringify(state.userMemories));
      }
    } catch (_) {
      showToast("Gagal terhubung ke D1.");
      return;
    }
  } else {
    state.userMemories.unshift({ id: "um_" + Date.now(), fact: fact, category: cat, source: "manual", createdAt: Date.now(), updatedAt: Date.now() });
    localStorage.setItem("sm64_user_mem", JSON.stringify(state.userMemories));
  }
  inp.value = "";
  renderUserMemoriesList();
  showToast("Fakta disimpan ke Memori Pribadi!");
}

async function editUserMemoryFact(idx) {
  var m = state.userMemories[idx];
  if (!m) return;
  var next = window.prompt("Ubah fakta memori:", m.fact);
  if (next === null) return;
  var clean = next.trim().slice(0, 260);
  if (!clean) return;
  m.fact = clean;
  m.updatedAt = Date.now();
  localStorage.setItem("sm64_user_mem", JSON.stringify(state.userMemories));
  renderUserMemoriesList();
  if (state.serverStatus.dbConfigured && m.id) {
    try {
      await fetch("/api/user-memory/" + encodeURIComponent(m.id), {
        method: "PUT",
        headers: apiHeaders(),
        body: JSON.stringify({ fact: clean, category: m.category || "profil" })
      });
    } catch (_) {}
  }
  showToast("Memori diperbarui!");
}

function deleteUserMemoryFact(idx) {
  var m = state.userMemories[idx];
  if (!m) return;
  var snip = String(m.fact || "").trim();
  if (snip.length > 110) snip = snip.slice(0, 107) + "...";
  openConfirmModal(
    t("confirmDelMemTitle"),
    t("confirmDelMemMsg"),
    t("ttsPackDeleteBtn"),
    async function() {
      var curIdx = state.userMemories.indexOf(m);
      if (curIdx !== -1) state.userMemories.splice(curIdx, 1);
      else if (idx >= 0 && idx < state.userMemories.length) state.userMemories.splice(idx, 1);
      localStorage.setItem("sm64_user_mem", JSON.stringify(state.userMemories));
      renderUserMemoriesList();
      if (state.serverStatus.dbConfigured && m.id) {
        try {
          await fetch("/api/user-memory/" + encodeURIComponent(m.id), { method: "DELETE", headers: apiHeaders() });
        } catch (_) {}
      }
      showToast("Memori dihapus.");
    },
    { tone: "danger", detail: snip }
  );
}

function clearAllUserMemories() {
  var cnt = (state.userMemories || []).length;
  if (cnt === 0) return;
  openConfirmModal(
    t("confirmClearMemTitle"),
    t("confirmClearMemMsg", { n: cnt }),
    t("clearAllMemBtn"),
    async function() {
      state.userMemories = [];
      localStorage.setItem("sm64_user_mem", "[]");
      renderUserMemoriesList();
      if (state.serverStatus.dbConfigured) {
        try { await fetch("/api/user-memory", { method: "DELETE", headers: apiHeaders() }); } catch (_) {}
      }
      showToast("Seluruh memori pribadi dihapus.");
    },
    { tone: "danger", detail: cnt + " fakta tersimpan" }
  );
}

async function maybeAutoExtractUserMemory(promptText) {
  if (!state.serverStatus.dbConfigured || !state.autoRemember) return;
  var p = String(promptText || "").trim();
  if (p.length < 10) return;
  var personalRe = /\b(saya|aku|gue|gw|nama|namaku|panggil|suka|lebih suka|favorit|hobi|sedang buat|lagi bikin|bikin|proyek|project|kuliah|mahasiswa|jurusan|semester|kampus|tinggal|domisili|asal|kerja|pekerjaan|pakai|menggunakan|laptop|hp|device|ingat|tolong ingat|catat|selalu jawab|jangan pakai|my name|i am|i'm|i live|i study|i work|i prefer|i like|remember|my project)\b/i;
  if (!personalRe.test(p)) return;

  try {
    var r = await fetch("/api/user-memory/extract", {
      method: "POST",
      headers: apiHeaders(),
      body: JSON.stringify(Object.assign({ prompt: p }, customKeysPayload()))
    });
    if (r.ok) {
      var d = await r.json();
      if (Array.isArray(d.added) && d.added.length > 0) {
        state.userMemories = d.added.concat(state.userMemories);
        localStorage.setItem("sm64_user_mem", JSON.stringify(state.userMemories));
        if (state.view === "settings") renderUserMemoriesList();
        showToast("Memori baru disimpan: " + d.added[0].fact.slice(0, 52));
      }
    }
  } catch (_) {}
}

/* Smart Input Capability Auto-Detection (Vision, Link/Doc, Code, Reasoning) */
function isModelInCooldown(m) {
  if (!m) return false;
  if (m.status === "cooldown") return true;
  if (Number(m.cooldownUntil) > Date.now()) return true;
  return false;
}

function markLocalModelCooldown(prov, modelId, cooldownUntil) {
  if (!modelId) return;
  var cat = state.liveCatalog || {};
  var provKeys = (prov && prov !== "auto" && Array.isArray(cat[prov])) ? [prov] : Object.keys(cat);
  var until = Number(cooldownUntil) || (Date.now() + 600000);
  var lowId = String(modelId).toLowerCase();
  for (var i = 0; i < provKeys.length; i++) {
    var list = cat[provKeys[i]] || [];
    for (var j = 0; j < list.length; j++) {
      if (String(list[j].id || "").toLowerCase() === lowId) {
        list[j].status = "cooldown";
        list[j].cooldownUntil = until;
      }
    }
  }
  renderFastModelPicker();
}

function isLikelyVisionModelClient(modelId) {
  var m = String(modelId || "").toLowerCase();
  if (!m || m.indexOf("-image") !== -1 || m.indexOf("imagen") !== -1) return false;
  return m.indexOf("gemini-") === 0
    || m.indexOf("gemma-3-4b") !== -1 || m.indexOf("gemma-3-12b") !== -1 || m.indexOf("gemma-3-27b") !== -1
    || m.indexOf("-vl") !== -1 || m.indexOf("vl-") !== -1 || m.indexOf("vision") !== -1
    || m.indexOf("llama-4-scout") !== -1 || m.indexOf("llama-4-maverick") !== -1
    || m.indexOf("pixtral") !== -1 || m.indexOf("internvl") !== -1 || m.indexOf("4o") !== -1;
}

function isLikelyLongContextModelClient(prov, modelId) {
  var m = String(modelId || "").toLowerCase();
  return prov === "gemini" || m.indexOf("gemini-") === 0
    || m.indexOf("llama-4") !== -1 || m.indexOf("qwen3") !== -1
    || m.indexOf("nemotron-3.5-super") !== -1 || m.indexOf("gpt-oss-120b") !== -1
    || m.indexOf("deepseek-v3") !== -1 || m.indexOf("glm-5") !== -1;
}

function findLiveCatalogEntry(prov, modelId) {
  if (!modelId || modelId === "auto") return null;
  var low = String(modelId).toLowerCase();
  var list = getLiveModelsForProvider(prov || "auto");
  for (var i = 0; i < list.length; i++) {
    if (String(list[i].id || "").toLowerCase() === low) return list[i];
  }
  return null;
}

function canModelHandleInput(prov, modelId, inputProfile) {
  if (!modelId || modelId === "auto") return false;
  var entry = findLiveCatalogEntry(prov, modelId);
  if (entry && isModelInCooldown(entry)) return false;
  var cap = (inputProfile && inputProfile.primary) || "general";
  if (cap === "vision") {
    return entry ? Boolean(entry.vision) : isLikelyVisionModelClient(modelId);
  }
  if (cap === "url_doc") {
    return entry ? Boolean(entry.longContext || isLikelyLongContextModelClient(entry.provider, entry.id)) : isLikelyLongContextModelClient(prov, modelId);
  }
  return true;
}

function analyzeInputContext(promptText, attachmentsArr, webSearchOn, filesBlockText, hasHydratedImages) {
  var p = String(promptText || "");
  var atts = Array.isArray(attachmentsArr) ? attachmentsArr : [];
  var hasImages = Boolean(hasHydratedImages);
  var hasDocs = false;
  var hasCodeFiles = false;
  var hasUrlAtts = false;
  var codeExtRe = /\.(js|jsx|ts|tsx|py|html|htm|css|scss|sql|php|dart|java|c|cpp|h|cs|go|rs|rb|sh|bat|json|xml|yaml|yml)$/i;

  for (var i = 0; i < atts.length; i++) {
    var a = atts[i] || {};
    var k = String(a.kind || "").toLowerCase();
    var nm = String(a.name || "");
    if (k === "image") hasImages = true;
    else if (k === "pdf" || k === "docx") hasDocs = true;
    else if (k === "url") hasUrlAtts = true;
    else {
      if (codeExtRe.test(nm)) hasCodeFiles = true;
      if ((Number(a.size) || 0) >= 3500 || (a.content && a.content.length >= 3500)) hasDocs = true;
    }
  }

  var hasUrls = hasUrlAtts || extractUrlsFromPrompt(p).length > 0;
  var nonWebFilesLen = (filesBlockText && filesBlockText.indexOf("=== Hasil Web Search Live") === 0) ? 0 : (filesBlockText ? filesBlockText.length : 0);
  if (!hasDocs && nonWebFilesLen >= 4500) hasDocs = true;

  var codeRe = /\b(html|css|javascript|typescript|react|next\.?js|vue|svelte|python|flutter|dart|kotlin|java|php|laravel|sql|mysql|postgres|sqlite|worker\.js|api|endpoint|backend|frontend|bug|debug|error|syntax|refactor|script|regex|komponen|coding|kode|koding|source code|website|web app|landing page|portofolio)\b/i;
  var hasCode = hasCodeFiles || p.indexOf("```") !== -1 || codeRe.test(p);

  var reasonRe = /(\$\$|\\\(|\\\[|\$[^$\s]+\$|\b(rumus|integral|turunan|matriks|matrix|probabilitas|statistik|algoritma|kompleksitas|big-o|buktikan|proof|persamaan|kalkulus|teorema|perbandingan arsitektur|analisis mendalam|evaluasi)\b)/i;
  var hasReasoning = reasonRe.test(p);

  var hasNativeMedia = atts.some(function(a) { return a && (a.kind === "audio" || a.kind === "video" || a.geminiFileUri); });
  if (hasNativeMedia) {
    return { primary: "media", label: "Audio / Video (Gemini)", shortLabel: "Media", icon: ICONS.play };
  }
  if (hasImages) {
    return { primary: "vision", label: "Gambar (Vision)", shortLabel: "Vision", icon: ICONS.image };
  }
  if (hasUrls || hasDocs) {
    return { primary: "url_doc", label: "Link & Dokumen", shortLabel: "Link/Doc", icon: ICONS.globe };
  }
  if (hasCode) {
    return { primary: "code", label: "Kode & Teknis", shortLabel: "Kode", icon: ICONS.code };
  }
  if (hasReasoning) {
    return { primary: "reasoning", label: "Penalaran & Rumus", shortLabel: "Penalaran", icon: ICONS.brain };
  }
  if ((Boolean(webSearchOn) || (typeof promptWantsWebSearch === "function" && promptWantsWebSearch(p)) || (typeof promptWantsWebImages === "function" && promptWantsWebImages(p))) && p.trim().length > 0) {
    return { primary: "web_search", label: "Web Search", shortLabel: "Web Search", icon: ICONS.search };
  }
  return { primary: "general", label: "", shortLabel: "", icon: "" };
}

function updateInputAutoBadge() {
  var badge = document.getElementById("inputAutoBadge");
  var inp = document.getElementById("promptInput");
  if (!badge || !inp) return;
  var profile = analyzeInputContext(inp.value || "", state.attachedFiles, state.webSearchEnabled, "", false);
  if (profile.primary === "general") {
    badge.style.display = "none";
    badge.innerHTML = "";
    syncComposerStatusStrip();
    return;
  }
  badge.className = "input-auto-pill" + (profile.primary === "vision" ? " cap-vision" : "");
  var prefixHtml = profile.primary === "web_search" ? "" : '<span class="auto-prefix">Auto: </span>';
  badge.innerHTML = profile.icon + prefixHtml + '<span>' + escapeHtml(profile.shortLabel) + '</span>';
  badge.title = profile.primary === "web_search"
    ? "Web Search aktif — sistem akan mencari referensi web terbaru sebelum menjawab."
    : ("Deteksi input otomatis (" + profile.label + ") — sistem memilih model paling cocok secara dinamis.");
  badge.style.display = "inline-flex";
  syncComposerStatusStrip();
}

/* Fast Mode Manual Model Picker + Unified Styled Rate-Limit Banner (Zero Limited Models Shown!) */
function getAvailableModelsSorted(requiredCap) {
  var cap = String(requiredCap || "general").toLowerCase();
  var all = getLiveModelsForProvider("auto").filter(function(m) {
    return !isModelInCooldown(m);
  });

  if (cap === "vision") {
    var visionOnly = all.filter(function(m) { return Boolean(m.vision) || isLikelyVisionModelClient(m.id); });
    if (visionOnly.length > 0) all = visionOnly;
  }

  all.sort(function(a, b) {
    var capBonus = function(x) {
      if (cap === "vision") return (x.vision || isLikelyVisionModelClient(x.id)) ? 120 : -120;
      if (cap === "url_doc") return (x.longContext || isLikelyLongContextModelClient(x.provider, x.id)) ? 70 : 0;
      if (cap === "code") return x.coding ? 65 : 0;
      return 0;
    };
    var rank = function(x) { return x.status === "ok" ? 0 : 1; };
    if (rank(a) !== rank(b)) return rank(a) - rank(b);
    var scoreA = (a.qualityScore || 0) + capBonus(a);
    var scoreB = (b.qualityScore || 0) + capBonus(b);
    if (scoreB !== scoreA) return scoreB - scoreA;
    return (a.latencyMs || 9999) - (b.latencyMs || 9999);
  });
  return all;
}

function renderFastModelPicker() {
  var wrap = document.getElementById("fastModelPickerWrap");
  var lbl = document.getElementById("fastModelLabel");
  var dot = document.getElementById("fastModelDot");
  if (!wrap || !lbl) return;

  var show = state.mode === "fast";
  wrap.style.display = show ? "inline-flex" : "none";
  if (!show) {
    dismissFastLimitBanner();
    return;
  }

  var curEntry = findLiveCatalogEntry(state.fastProv, state.fastModel);
  if (!state.fastModel || state.fastModel === "auto" || (curEntry && isModelInCooldown(curEntry))) {
    if (curEntry && isModelInCooldown(curEntry)) {
      lbl.textContent = shortName(state.fastModel) + " (Limit)";
      if (dot) dot.className = "usage-dot err";
    } else {
      lbl.textContent = "Auto (Terbaik)";
      if (dot) dot.className = "usage-dot ok";
    }
  } else {
    lbl.textContent = shortName(state.fastModel);
    if (dot) {
      dot.className = "usage-dot " + (curEntry && curEntry.status === "ok" ? "ok" : "warn");
    }
  }
}

function buildModelDropdownItemsHtml(models, activeProv, activeModel, pickFnName, pickAutoCall, headerLabel, showVisionTag) {
  var isAuto = !activeModel || activeModel === "auto";
  var html = '<div class="dd-section-label">' + headerLabel + '</div>';
  html += '<button type="button" class="fm-item' + (isAuto ? " active" : "") + '" onclick="' + pickAutoCall + '">'
    + '<span class="fm-item-left"><span class="usage-dot ok"></span><span class="fm-item-name">Auto — Sistem Pilih Model Terbaik &amp; Siap</span></span>'
    + (isAuto ? ICONS.check : '<span class="fm-meta-pill ok">Rekomendasi</span>')
    + '</button>';

  if (models.length === 0) {
    html += '<div style="padding:10px;font-size:12px;color:var(--text-muted)">Tidak ada model siap pakai saat ini (semua sedang limit atau API key belum aktif).</div>';
  } else {
    html += '<div class="dd-divider"></div>';
    for (var i = 0; i < models.length; i++) {
      var m = models[i];
      var isAct = !isAuto && activeModel === m.id && (activeProv === "auto" || activeProv === m.provider);
      var dotCls = m.status === "ok" ? "ok" : "warn";
      var visTag = (showVisionTag && (m.vision || isLikelyVisionModelClient(m.id))) ? '<span class="fm-cap-pill">Vision</span>' : '';
      var pill = (m.status === "ok" && m.latencyMs)
        ? '<span class="fm-meta-pill ok">' + m.latencyMs + 'ms</span>'
        : '<span class="fm-meta-pill">' + escapeHtml(String(m.provider || "").toUpperCase()) + '</span>';

      html += '<button type="button" class="fm-item' + (isAct ? " active" : "") + '" onclick="' + pickFnName + '(' + i + ')">'
        + '<span class="fm-item-left">'
        +   '<span class="usage-dot ' + dotCls + '"></span>'
        +   '<span class="fm-item-name" title="' + escapeHtml("[" + m.provider.toUpperCase() + "] " + m.id) + '"><strong>' + escapeHtml(String(m.provider || "").toUpperCase()) + '</strong> &bull; ' + escapeHtml(m.id) + '</span>'
        + '</span>'
        + visTag
        + (isAct ? ICONS.check : pill)
        + '</button>';
    }
  }
  html += buildReasoningDropdownSectionHtml();
  return html;
}

async function toggleFastModelMenu(e) {
  e.stopPropagation();
  var dd = document.getElementById("fastModelDropdown");
  if (!dd) return;
  var wasOpen = dd.classList.contains("open");
  closeAllMenus();
  if (wasOpen) return;

  var fmAnchor = (e && e.currentTarget) || document.getElementById("fastModelTriggerBtn");
  if (!state.catalogFetchedAt || Object.keys(state.liveCatalog || {}).length === 0) {
    dd.innerHTML = '<div style="padding:14px;display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--text-muted)"><span class="spinner"></span><span>Memuat daftar model siap pakai...</span></div>';
    portalMobileSheet(dd, { anchor: fmAnchor, preferredWidth: 296, align: "left" });
    dd.classList.add("open");
    showSheetBackdropIfMobile();
    await discoverLiveModels(false);
  }
  renderFastModelDropdownItems();
  portalMobileSheet(dd, { anchor: fmAnchor, preferredWidth: 296, align: "left" });
  dd.classList.add("open");
  document.getElementById("fastModelTriggerBtn").setAttribute("aria-expanded", "true");
  showSheetBackdropIfMobile();
}

function getFastDropdownCandidateList() {
  var inp = document.getElementById("promptInput");
  var prof = analyzeInputContext((inp && inp.value) || "", state.attachedFiles, state.webSearchEnabled, "", false);
  return {
    cap: prof.primary,
    models: getAvailableModelsSorted(prof.primary)
  };
}

function renderFastModelDropdownItems() {
  var dd = document.getElementById("fastModelDropdown");
  if (!dd) return;
  var data = getFastDropdownCandidateList();
  var title = data.cap === "vision"
    ? "Pilih Model Vision Siap Pakai (Bebas Limit)"
    : "Pilih Model Mode Cepat (Hanya Model Siap Pakai)";
  dd.innerHTML = buildModelDropdownItemsHtml(
    data.models,
    state.fastProv,
    state.fastModel,
    "selectFastModelByIdx",
    "selectFastModel('auto','auto')",
    title,
    data.cap === "vision"
  );
}

function selectFastModelByIdx(idx) {
  var data = getFastDropdownCandidateList();
  var m = data.models[idx];
  if (!m) return;
  selectFastModel(m.provider, m.id);
}

function selectFastModel(prov, modelId) {
  state.fastProv = prov || "auto";
  state.fastModel = modelId || "auto";
  localStorage.setItem("sm64_fast_prov", state.fastProv);
  localStorage.setItem("sm64_fast_model", state.fastModel);
  closeAllMenus();
  renderFastModelPicker();
  syncQuickPreferenceToD1();
  if (modelId === "auto") {
    dismissFastLimitBanner();
    showToast("Mode Cepat: Otomatis (Terbaik)");
  } else {
    showToast("Mode Cepat: [" + String(prov || "").toUpperCase() + "] " + shortName(modelId));
  }
}

function getLimitBannerCandidateList() {
  var info = state.fastLimitState || {};
  var cap = info.inputCapability || "general";
  return getAvailableModelsSorted(cap).filter(function(m) {
    return !(m.id === info.limitedModel && m.provider === info.provider);
  });
}

function showFastLimitBanner(info) {
  state.fastLimitState = info;
  var cands = getLimitBannerCandidateList();
  if (cands.length > 0) {
    state.limitSelectedProv = cands[0].provider;
    state.limitSelectedModel = cands[0].id;
  } else {
    state.limitSelectedProv = "auto";
    state.limitSelectedModel = "auto";
  }
  renderFastLimitBanner();
}

function dismissFastLimitBanner() {
  state.fastLimitState = null;
  var el = document.getElementById("fastLimitBanner");
  if (el) { el.style.display = "none"; el.innerHTML = ""; }
}

function syncLimitModelTriggerUI() {
  var lbl = document.getElementById("limitModelLabel");
  var dot = document.getElementById("limitModelDot");
  if (!lbl) return;
  if (!state.limitSelectedModel || state.limitSelectedModel === "auto") {
    lbl.textContent = "Auto — Sistem Pilih Model Terbaik & Siap";
    if (dot) dot.className = "usage-dot ok";
  } else {
    var entry = findLiveCatalogEntry(state.limitSelectedProv, state.limitSelectedModel);
    var latTxt = (entry && entry.status === "ok" && entry.latencyMs) ? (" • " + entry.latencyMs + "ms") : "";
    lbl.textContent = "[" + String(state.limitSelectedProv || "").toUpperCase() + "] " + state.limitSelectedModel + latTxt;
    if (dot) dot.className = "usage-dot " + (entry && entry.status === "ok" ? "ok" : "warn");
  }
}

function renderFastLimitBanner() {
  var el = document.getElementById("fastLimitBanner");
  var info = state.fastLimitState;
  if (!el || !info) return;

  var cdText = info.retryAfterSec > 0 ? formatCooldownDuration(info.retryAfterSec) : "10m";
  var provResetMs = (state.usageData && state.usageData.providerResets && state.usageData.providerResets[info.provider]) || info.dailyResetAt || state.usageData.resetAt;
  var dailyClock = formatLocalResetClock(provResetMs);
  var dailyStr = formatResetCountdown(provResetMs);

  // If currently chosen replacement also got limited, reset to #1 available
  var cands = getLimitBannerCandidateList();
  if (state.limitSelectedModel !== "auto") {
    var stillValid = cands.some(function(c) { return c.id === state.limitSelectedModel && c.provider === state.limitSelectedProv; });
    if (!stillValid) {
      if (cands.length > 0) {
        state.limitSelectedProv = cands[0].provider;
        state.limitSelectedModel = cands[0].id;
      } else {
        state.limitSelectedProv = "auto";
        state.limitSelectedModel = "auto";
      }
    }
  }

  el.innerHTML =
    '<div class="limit-banner-top">'
    + '<div class="limit-banner-info">'
    +   '<div class="limit-banner-title"><span>&#9888; Model Terkena Limit: ' + escapeHtml(info.limitedModel || "AI") + '</span></div>'
    +   '<div class="limit-banner-sub">Cooldown sementara ~<strong>' + escapeHtml(cdText) + '</strong> &bull; Reset kuota harian pukul <strong>' + escapeHtml(dailyClock) + '</strong> (dalam <strong>' + escapeHtml(dailyStr) + '</strong>). Pilih model pengganti yang siap pakai:</div>'
    + '</div>'
    + '<button type="button" class="btn btn-ghost btn-icon-sm" onclick="dismissFastLimitBanner()" aria-label="Tutup">' + ICONS.close + '</button>'
    + '</div>'
    + '<div class="limit-banner-actions">'
    +   '<div class="mode-dropdown-wrap limit-model-wrap">'
    +     '<button id="limitModelTriggerBtn" type="button" class="mode-trigger fast-model-trigger limit-model-trigger" onclick="toggleLimitModelMenu(event)" aria-haspopup="listbox" aria-expanded="false">'
    +       '<span class="limit-model-trigger-left"><span id="limitModelDot" class="usage-dot ok"></span><span id="limitModelLabel" class="mode-trigger-label">Auto</span></span>'
    +       '<span class="ico-slot">' + ICONS.chevDown + '</span>'
    +     '</button>'
    +     '<div id="limitModelDropdown" class="dropdown-menu fast-model-menu limit-model-menu mobile-sheet" role="listbox" onclick="event.stopPropagation()"></div>'
    +   '</div>'
    +   '<button type="button" class="btn btn-primary" onclick="applyLimitReplacementAndResend()">Ganti &amp; Kirim Ulang</button>'
    + '</div>';
  el.style.display = "flex";
  syncLimitModelTriggerUI();
}

function toggleLimitModelMenu(e) {
  e.stopPropagation();
  var dd = document.getElementById("limitModelDropdown");
  if (!dd) return;
  var wasOpen = dd.classList.contains("open");
  closeAllMenus();
  if (wasOpen) return;

  var cands = getLimitBannerCandidateList();
  var isVis = state.fastLimitState && state.fastLimitState.inputCapability === "vision";
  dd.innerHTML = buildModelDropdownItemsHtml(
    cands,
    state.limitSelectedProv,
    state.limitSelectedModel,
    "selectLimitReplacementByIdx",
    "selectLimitReplacement('auto','auto')",
    isVis ? "Model Pengganti Vision (Bebas Limit)" : "Model Pengganti Siap Pakai (Bebas Limit)",
    isVis
  );
  var lmAnchor = (e && e.currentTarget) || document.getElementById("limitModelTriggerBtn");
  portalMobileSheet(dd, { anchor: lmAnchor, matchAnchorWidth: true, minWidth: 240 });
  dd.classList.add("open");
  var btn = document.getElementById("limitModelTriggerBtn");
  if (btn) btn.setAttribute("aria-expanded", "true");
  showSheetBackdropIfMobile();
}

function selectLimitReplacementByIdx(idx) {
  var cands = getLimitBannerCandidateList();
  var m = cands[idx];
  if (!m) return;
  selectLimitReplacement(m.provider, m.id);
}

function selectLimitReplacement(prov, modelId) {
  state.limitSelectedProv = prov || "auto";
  state.limitSelectedModel = modelId || "auto";
  closeAllMenus();
  syncLimitModelTriggerUI();
}

async function applyLimitReplacementAndResend() {
  var info = state.fastLimitState;
  if (!info) return;
  var newProv = state.limitSelectedProv || "auto";
  var newMod = state.limitSelectedModel || "auto";

  selectFastModel(newProv, newMod);
  dismissFastLimitBanner();

  if (typeof info.turnIdx === "number" && !state.isBusy) {
    await regenerateTurn(info.turnIdx);
  }
}

/* Cross-Device Auto-Sync & Reliable Pagehide Delete Flush */
function setupCrossDeviceSyncAndLifecycle() {
  var triggerAutoSync = function() {
    if (document.visibilityState === "hidden") return;
    if (!state.serverStatus.dbConfigured || state.isBusy) return;
    if ((Date.now() - (state.lastCloudSyncAt || 0)) < 15000) return;
    syncFromCloudNow(false);
  };

  document.addEventListener("visibilitychange", triggerAutoSync);
  window.addEventListener("focus", triggerAutoSync);
  window.addEventListener("online", function() {
    flushPendingSyncQueue();
    syncFromCloudNow(false);
  });

  var flushDeleteKeepalive = function() {
    if (!state.pendingDelete) return;
    var pd = state.pendingDelete;
    clearTimeout(pd.timer);
    state.pendingDelete = null;
    if (state.serverStatus.dbConfigured) {
      try {
        fetch("/api/chats/" + encodeURIComponent(pd.chat.id), {
          method: "DELETE",
          headers: apiHeaders(),
          keepalive: true
        });
      } catch (_) {}
    } else {
      saveLocalChatsFallback();
    }
  };
  window.addEventListener("pagehide", flushDeleteKeepalive);
  window.addEventListener("beforeunload", flushDeleteKeepalive);
}


/* ============================================================================
   23. v6.6 MULTI-ACCOUNT API KEY MANAGER (UP TO 10 KEYS PER PLATFORM)
   ============================================================================ */
var API_PROVIDERS_META = [
  { id: "groq", name: "Groq", placeholder: "gsk_...", lsKey: "sm2_groq_key", stateKey: "customGroqKey", serverFlag: "groqConfigured", limitPerKey: 1000, resetNote: "00:00 UTC" },
  { id: "openrouter", name: "OpenRouter", placeholder: "sk-or-v1-...", lsKey: "sm2_or_key", stateKey: "customOrKey", serverFlag: "openrouterConfigured", limitPerKey: 50, resetNote: "00:00 UTC" },
  { id: "gemini", name: "Google AI Studio (Gemini)", placeholder: "AIza...", lsKey: "sm53_gemini_key", stateKey: "customGeminiKey", serverFlag: "geminiConfigured", limitPerKey: 1500, resetNote: "00:00 PT" },
  { id: "nvidia", name: "NVIDIA NIM", placeholder: "nvapi-...", lsKey: "sm53_nvidia_key", stateKey: "customNvidiaKey", serverFlag: "nvidiaConfigured", limitPerKey: 1000, resetNote: "00:00 UTC" }
];

function splitRawKeysClient(raw) {
  if (!raw || typeof raw !== "string") return [];
  var parts = raw.split(/[\s,;]+/).map(function(x) { return x.trim(); }).filter(Boolean);
  var out = [];
  for (var i = 0; i < parts.length; i++) {
    if (out.indexOf(parts[i]) === -1) out.push(parts[i]);
    if (out.length >= 10) break;
  }
  return out;
}

function ensureApiKeyAccountsLoaded() {
  if (state.apiKeyAccounts && typeof state.apiKeyAccounts === "object") return;
  var saved = loadJson("sm66_key_accounts", null);
  var out = { groq: [], openrouter: [], gemini: [], nvidia: [] };

  for (var i = 0; i < API_PROVIDERS_META.length; i++) {
    var pm = API_PROVIDERS_META[i];
    if (saved && Array.isArray(saved[pm.id]) && saved[pm.id].length > 0) {
      out[pm.id] = saved[pm.id].slice(0, 10).map(function(it, idx) {
        return {
          label: String((it && it.label) || ("Akun #" + (idx + 1))).slice(0, 32),
          key: String((it && it.key) || "").trim()
        };
      }).filter(function(it) { return Boolean(it.key); });
    } else {
      var legacyArr = splitRawKeysClient(state[pm.stateKey] || "");
      out[pm.id] = legacyArr.map(function(k, idx) {
        return { label: idx === 0 ? "Akun Utama" : ("Akun #" + (idx + 1)), key: k };
      });
    }
  }
  state.apiKeyAccounts = out;
  syncCustomKeyStringsFromAccounts(false);
}

function syncCustomKeyStringsFromAccounts(persistLs) {
  if (!state.apiKeyAccounts) return;
  for (var i = 0; i < API_PROVIDERS_META.length; i++) {
    var pm = API_PROVIDERS_META[i];
    var list = Array.isArray(state.apiKeyAccounts[pm.id]) ? state.apiKeyAccounts[pm.id] : [];
    var joined = list.map(function(x) { return String(x.key || "").trim(); }).filter(Boolean).slice(0, 10).join(",");
    state[pm.stateKey] = joined;
    if (persistLs) localStorage.setItem(pm.lsKey, joined);
  }
  if (persistLs) {
    localStorage.setItem("sm66_key_accounts", JSON.stringify(state.apiKeyAccounts));
  }
}

function getLiveKeysJoinedForProvider(prov) {
  if (state.view === "settings" && document.getElementById("apiKeysManager")) {
    syncDraftKeyAccountsFromDOM();
    var arr = (state.draftKeyAccounts && Array.isArray(state.draftKeyAccounts[prov])) ? state.draftKeyAccounts[prov] : [];
    var flat = [];
    for (var i = 0; i < arr.length; i++) {
      var parts = splitRawKeysClient(arr[i].key || "");
      for (var j = 0; j < parts.length; j++) {
        if (flat.indexOf(parts[j]) === -1) flat.push(parts[j]);
      }
    }
    return flat.slice(0, 10).join(",");
  }
  var pm = API_PROVIDERS_META.find(function(x) { return x.id === prov; });
  return pm ? (state[pm.stateKey] || "") : "";
}

function syncDraftKeyAccountsFromDOM() {
  var box = document.getElementById("apiKeysManager");
  if (!box || !state.draftKeyAccounts) return;
  for (var i = 0; i < API_PROVIDERS_META.length; i++) {
    var pid = API_PROVIDERS_META[i].id;
    var rows = box.querySelectorAll('.key-account-row[data-prov="' + pid + '"]');
    var next = [];
    for (var j = 0; j < rows.length; j++) {
      var lblInp = rows[j].querySelector(".key-label-input");
      var valInp = rows[j].querySelector(".key-val-input");
      next.push({
        label: String((lblInp && lblInp.value) || ("Akun #" + (j + 1))).trim().slice(0, 32),
        key: String((valInp && valInp.value) || "").trim()
      });
    }
    state.draftKeyAccounts[pid] = next;
  }
}

function commitDraftKeyAccountsToState() {
  var cleaned = { groq: [], openrouter: [], gemini: [], nvidia: [] };
  for (var i = 0; i < API_PROVIDERS_META.length; i++) {
    var pid = API_PROVIDERS_META[i].id;
    var rawArr = (state.draftKeyAccounts && Array.isArray(state.draftKeyAccounts[pid])) ? state.draftKeyAccounts[pid] : [];
    var seen = {};
    for (var j = 0; j < rawArr.length; j++) {
      // If user pasted comma/newline-separated multiple keys in one field, auto-split cleanly into separate accounts!
      var splitKeys = splitRawKeysClient(rawArr[j].key || "");
      for (var s = 0; s < splitKeys.length; s++) {
        var kVal = splitKeys[s];
        if (!kVal || seen[kVal]) continue;
        seen[kVal] = true;
        var baseLbl = rawArr[j].label || ("Akun #" + (cleaned[pid].length + 1));
        var finalLbl = splitKeys.length > 1 ? (baseLbl + " #" + (s + 1)) : baseLbl;
        cleaned[pid].push({ label: finalLbl.slice(0, 32), key: kVal });
        if (cleaned[pid].length >= 10) break;
      }
      if (cleaned[pid].length >= 10) break;
    }
  }
  state.apiKeyAccounts = cleaned;
  syncCustomKeyStringsFromAccounts(true);
}

function getServerKeySlotsForProvider(prov) {
  var slotsMap = (state.serverStatus && state.serverStatus.serverKeySlots) || {};
  return Array.isArray(slotsMap[prov]) ? slotsMap[prov] : [];
}

function isApiKeyEditLocked() {
  return Boolean(state.serverStatus && state.serverStatus.dbConfigured && state.authUser && !state.apiKeysUnlocked);
}

function syncApiKeyLockHeaderUI() {
  var locked = isApiKeyEditLocked();
  var badge = document.getElementById("apiKeyLockBadge");
  var btn = document.getElementById("apiKeyLockToggleBtn");
  var btnTxt = document.getElementById("apiKeyLockBtnText");
  var notice = document.getElementById("apiKeyLockNotice");
  var mgr = document.getElementById("apiKeysManager");
  var showLockFeature = Boolean(state.serverStatus && state.serverStatus.dbConfigured && state.authUser);

  if (badge) {
    badge.style.display = showLockFeature ? "inline-flex" : "none";
    badge.textContent = locked ? t("apiKeyLockedBadge") : t("apiKeyUnlockedBadge");
    badge.classList.toggle("off", !locked);
  }
  if (btn) {
    btn.style.display = showLockFeature ? "inline-flex" : "none";
    btn.classList.toggle("btn-primary", locked);
    btn.classList.toggle("btn-secondary-soft", !locked);
  }
  if (btnTxt) btnTxt.textContent = locked ? t("apiKeyUnlockBtn") : t("apiKeyLockBtn");
  if (notice) {
    notice.style.display = locked ? "flex" : "none";
    notice.innerHTML = ICONS.lock + '<span>' + escapeHtml(t("apiKeyLockHint")) + '</span>';
  }
  if (mgr) mgr.classList.toggle("is-api-locked", locked);
}

function renderApiKeysManager() {
  var box = document.getElementById("apiKeysManager");
  if (!box) return;
  ensureApiKeyAccountsLoaded();
  if (!state.draftKeyAccounts) state.draftKeyAccounts = JSON.parse(JSON.stringify(state.apiKeyAccounts));
  var locked = isApiKeyEditLocked();
  syncApiKeyLockHeaderUI();

  var provResets = (state.usageData && state.usageData.providerResets) || {};
  var html = "";

  for (var i = 0; i < API_PROVIDERS_META.length; i++) {
    var pm = API_PROVIDERS_META[i];
    var srvSlots = getServerKeySlotsForProvider(pm.id);
    var srvCnt = srvSlots.length;
    var maxWebAllowed = Math.max(0, 10 - srvCnt);
    var rows = Array.isArray(state.draftKeyAccounts[pm.id]) ? state.draftKeyAccounts[pm.id].slice(0, maxWebAllowed) : [];
    state.draftKeyAccounts[pm.id] = rows;

    if (srvCnt === 0 && rows.length === 0) {
      rows = [{ label: "Akun #1", key: "" }];
      state.draftKeyAccounts[pm.id] = rows;
    }

    var localFilled = rows.filter(function(r) { return Boolean(String(r.key || "").trim()); }).length;
    var totalActiveKeys = srvCnt + localFilled;
    var totalSlotsShown = srvCnt + rows.length;
    var resetMs = Number(provResets[pm.id]) || 0;
    var resetTxt = resetMs ? ("Reset " + formatLocalResetClock(resetMs)) : ("Reset " + pm.resetNote);

    var rowsHtml = "";
    for (var s = 0; s < srvSlots.length; s++) {
      var slot = srvSlots[s];
      rowsHtml +=
        '<div class="key-account-row is-locked" data-locked-prov="' + pm.id + '">'
        + '<div class="key-account-top">'
        +   '<span class="key-idx-pill">#' + (s + 1) + '</span>'
        +   '<span class="key-env-chip" title="' + escapeHtml(slot.envName) + '">' + escapeHtml(slot.envName) + '</span>'
        +   '<span class="key-lock-badge">' + ICONS.lock + '<span>Cloudflare Secret</span></span>'
        + '</div>'
        + '<div class="key-locked-val">'
        +   '<span>' + escapeHtml(slot.masked || "••••••••") + '</span>'
        +   '<span style="font-size:10.5px;color:var(--text-muted)">Terkunci (Runtime)</span>'
        + '</div>'
        + '</div>';
    }

    for (var r = 0; r < rows.length; r++) {
      var slotNum = srvCnt + r + 1;
      var inputId = "keyInp_" + pm.id + "_" + r;
      var defLbl = "Akun #" + slotNum;
      var curLbl = (rows[r].label && !/^Akun Utama$/i.test(rows[r].label)) ? rows[r].label : defLbl;
      var disAttr = locked ? ' disabled' : '';
      rowsHtml +=
        '<div class="key-account-row" data-prov="' + pm.id + '">'
        + '<div class="key-account-top">'
        +   '<span class="key-idx-pill">#' + slotNum + '</span>'
        +   '<input type="text" class="key-label-input" name="acct_lbl_' + pm.id + '_' + r + '" maxlength="32" value="' + escapeHtml(curLbl) + '" placeholder="Label akun (mis. Akun #' + slotNum + ')..." autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" data-lpignore="true" data-1p-ignore="true" data-bwignore="true" data-form-type="other"' + disAttr + ' />'
        +   '<button type="button" class="btn btn-ghost btn-icon-sm" style="width:28px;min-width:28px;min-height:28px" onclick="removeApiKeyAccountRow(\'' + pm.id + '\',' + r + ')" aria-label="Hapus key" title="Hapus key"' + disAttr + '>' + ICONS.close + '</button>'
        + '</div>'
        + '<div class="input-modern-wrap">'
        +   '<input id="' + inputId + '" name="api_token_' + pm.id + '_' + r + '" class="key-val-input api-key-masked" type="text" data-mask-mode="css" value="' + escapeHtml(rows[r].key || "") + '" placeholder="' + escapeHtml(pm.placeholder) + '" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" data-lpignore="true" data-1p-ignore="true" data-bwignore="true" data-form-type="other"' + disAttr + ' />'
        +   '<button type="button" class="eye-btn" onclick="togglePass(\'' + inputId + '\', this)" aria-label="Tampilkan"' + disAttr + '>' + ICONS.eye + '</button>'
        + '</div>'
        + '</div>';
    }

    html +=
      '<div class="prov-key-box">'
      + '<div class="prov-key-head">'
      +   '<div class="prov-key-title-col">'
      +     '<div class="prov-key-title-row">' + getPlatformBadgeHtml(pm.id, false) + '<span class="prov-key-title">' + escapeHtml(pm.name) + '</span></div>'
      +     '<div class="prov-key-badges">'
      +       (srvCnt > 0 ? '<span class="secret-tag">Cloudflare (' + srvCnt + ' Terkunci)</span>' : '<span class="secret-tag off">Web Lokal</span>')
      +       '<span class="usage-key-cnt-tag">~' + (Math.max(1, totalActiveKeys) * pm.limitPerKey).toLocaleString() + ' req/hari &bull; ' + escapeHtml(resetTxt) + '</span>'
      +     '</div>'
      +   '</div>'
      +   '<button type="button" class="btn btn-secondary-soft btn-add-key" onclick="addApiKeyAccountRow(\'' + pm.id + '\')" ' + ((locked || totalSlotsShown >= 10) ? 'disabled' : '') + '>' + ICONS.plus + '<span>' + escapeHtml(t("addAccountKey")) + (srvCnt > 0 ? (" (#" + (totalSlotsShown + 1) + ")") : "") + '</span></button>'
      + '</div>'
      + '<div class="key-rows-list">' + rowsHtml + '</div>'
      + '</div>';
  }

  box.innerHTML = html;
}

function addApiKeyAccountRow(prov) {
  if (isApiKeyEditLocked()) { openApiKeyUnlockModal(); return; }
  syncDraftKeyAccountsFromDOM();
  var srvCnt = getServerKeySlotsForProvider(prov).length;
  var list = state.draftKeyAccounts[prov] || [];
  if ((srvCnt + list.length) >= 10) {
    showToast("Maksimal 10 API key per platform (termasuk Cloudflare Secrets).");
    return;
  }
  var nextNum = srvCnt + list.length + 1;
  list.push({ label: "Akun #" + nextNum, key: "" });
  state.draftKeyAccounts[prov] = list;
  renderApiKeysManager();
  setSettingsDirty(true);
}

function removeApiKeyAccountRow(prov, idx) {
  if (isApiKeyEditLocked()) { openApiKeyUnlockModal(); return; }
  syncDraftKeyAccountsFromDOM();
  var srvCnt = getServerKeySlotsForProvider(prov).length;
  var list = state.draftKeyAccounts[prov] || [];
  var entry = list[idx];
  if (!entry) return;
  var pm = API_PROVIDERS_META.find(function(x) { return x.id === prov; });
  var provName = pm ? pm.name : String(prov || "").toUpperCase();
  var slotNum = srvCnt + idx + 1;
  var lbl = (entry.label || ("Akun #" + slotNum)).trim();
  var masked = maskKeyPreviewShort(entry.key);
  var detailStr = provName + " • " + lbl + (masked ? (" (" + masked + ")") : " (Slot kosong)");

  openConfirmModal(
    t("confirmDelKeyTitle"),
    t("confirmDelKeyMsg"),
    t("ttsPackDeleteBtn"),
    function() {
      var curList = state.draftKeyAccounts[prov] || [];
      if (srvCnt === 0 && curList.length <= 1) {
        curList[0] = { label: "Akun #1", key: "" };
      } else if (idx >= 0 && idx < curList.length) {
        curList.splice(idx, 1);
      }
      state.draftKeyAccounts[prov] = curList;
      renderApiKeysManager();
      setSettingsDirty(true);
    },
    { tone: "danger", detail: detailStr }
  );
}

/* ============================================================================
   24. v7.0 MODULES: MULTI-LANGUAGE UI PACK (9 LANGS + RTL), HOLO USAGE RING,
       BUTTON SPINNERS, SIDEBAR RESIZER, EXPAND/CLEAR COMPOSER, REASONING SYNC,
       NATIVE EMAIL AUTH, FIRST-TIME SETUP WIZARD & LIGHTWEIGHT INDEXEDDB CACHE
   ============================================================================ */
var LANG_LIST = [
  { code: "id", label: "Bahasa Indonesia", short: "ID", rtl: false },
  { code: "en", label: "English", short: "EN", rtl: false },
  { code: "es", label: "Español", short: "ES", rtl: false },
  { code: "ar", label: "العربية", short: "AR", rtl: true },
  { code: "zh", label: "中文 (简体)", short: "ZH", rtl: false },
  { code: "ja", label: "日本語", short: "JA", rtl: false },
  { code: "fr", label: "Français", short: "FR", rtl: false },
  { code: "de", label: "Deutsch", short: "DE", rtl: false },
  { code: "ko", label: "한국어", short: "KO", rtl: false }
];
var LANG_PACK_CODES = LANG_LIST.map(function(l) { return l.code; });

Object.assign(I18N.id, {
  tabSecurity: "Koneksi",
  backToChatRoom: "Kembali ke Chat",
  addAccountKey: "Tambah Akun",
  reasoningLabel: "Tingkat Penalaran AI",
  reasoningHint: "Tersinkron langsung dengan pemilih mode/model di ruang chat.",
  reasonLow: "Rendah",
  reasonMedium: "Menengah",
  reasonHigh: "Tinggi",
  reasonUltra: "Ultra",
  accountSectionTitle: "Akun & Keamanan (Email & Kata Sandi)",
  openSetupWizard: "Wizard Setup",
  logoutBtn: "Keluar (Logout)",
  curPwdLabel: "Kata Sandi Saat Ini",
  newPwdLabel: "Kata Sandi Baru (min. 6 karakter)",
  changePwdBtn: "Ubah Kata Sandi",
  regenRecBtn: "Buat Ulang Kode Pemulihan",
  authSub: "Masuk sekali, tersinkron permanen",
  authLogin: "Masuk",
  authRegister: "Daftar",
  authForgot: "Lupa Sandi",
  authNameLabel: "Nama Tampilan (Opsional)",
  authEmailLabel: "Email",
  authRecoveryLabel: "Kode Pemulihan (SM-XXXX-XXXX-XXXX)",
  authPasswordLabel: "Kata Sandi",
  authNewPasswordLabel: "Kata Sandi Baru",
  authConfirmLabel: "Konfirmasi Kata Sandi",
  authLoginBtn: "Masuk ke Workspace",
  authRegisterBtn: "Daftar & Masuk",
  authForgotBtn: "Reset Kata Sandi",
  wizTitle: "Panduan Setup SolarMind Council",
  wizPrev: "Sebelumnya",
  wizSkip: "Lewati",
  wizNext: "Lanjut",
  wizFinish: "Simpan & Mulai",
  clearInputTitle: "Hapus Semua Input?",
  clearInputMsg: "Seluruh teks di kolom prompt dan lampiran yang belum dikirim akan dihapus. Lanjutkan?",
  clearInputConfirm: "Hapus Semua",
  ttsUnsupported: "Fitur bacakan suara lokal tidak didukung di browser ini."
});

Object.assign(I18N.en, {
  tabSecurity: "Connections",
  backToChatRoom: "Back to Chat",
  addAccountKey: "Add Account",
  reasoningLabel: "AI Reasoning Effort",
  reasoningHint: "Synced two-way with the mode/model selector in the chat room.",
  reasonLow: "Low",
  reasonMedium: "Medium",
  reasonHigh: "High",
  reasonUltra: "Ultra",
  accountSectionTitle: "Account & Security (Email & Password)",
  openSetupWizard: "Setup Wizard",
  logoutBtn: "Log Out",
  curPwdLabel: "Current Password",
  newPwdLabel: "New Password (min. 6 chars)",
  changePwdBtn: "Change Password",
  regenRecBtn: "Regenerate Recovery Code",
  authSub: "Sign in once, synced permanently",
  authLogin: "Sign In",
  authRegister: "Register",
  authForgot: "Forgot",
  authNameLabel: "Display Name (Optional)",
  authEmailLabel: "Email",
  authRecoveryLabel: "Recovery Code (SM-XXXX-XXXX-XXXX)",
  authPasswordLabel: "Password",
  authNewPasswordLabel: "New Password",
  authConfirmLabel: "Confirm Password",
  authLoginBtn: "Sign In to Workspace",
  authRegisterBtn: "Create Account",
  authForgotBtn: "Reset Password",
  wizTitle: "SolarMind Council Setup Wizard",
  wizPrev: "Previous",
  wizSkip: "Skip",
  wizNext: "Next",
  wizFinish: "Save & Start",
  clearInputTitle: "Clear All Input?",
  clearInputMsg: "All typed text and pending attachments in the prompt box will be cleared. Continue?",
  clearInputConfirm: "Clear All",
  ttsUnsupported: "Local Text-to-Speech is not supported in this browser."
});

var EXTRA_I18N_PACKS = {
  es: {
    newChat: "Nuevo Chat", searchPlaceholder: "Buscar chats...", grpPinned: "Fijados", grpToday: "Hoy", grp7Days: "Últimos 7 días", grpOlder: "Anteriores", emptyHistory: "Sin conversaciones aún.",
    settingsNav: "Configuración", guideNav: "Guía de API Key", backToChat: "Volver", backToChatRoom: "Volver al Chat", settingsTitle: "Ajustes del Workspace", settingsSub: "Sincronizado en Cloudflare D1.",
    tabAppearance: "Apariencia", tabAi: "IA y Presets", tabSecurity: "Conexiones", tabData: "Datos",
    lightMode: "Claro", darkMode: "Oscuro", modeSmartName: "Auto-Router", modeCouncilName: "Council", modeDebateName: "Debate", modeDeepName: "Deep Council", modeFastName: "Rápido",
    reasoningLabel: "Nivel de Razonamiento", reasonLow: "Bajo", reasonMedium: "Medio", reasonHigh: "Alto", reasonUltra: "Ultra",
    promptPlaceholder: "Escribe un prompt o / para plantillas...", shortcutHint: "Enter enviar • Shift+Enter nueva línea",
    welcomeTitle: "Un Prompt, 3+ IAs en Paralelo", welcomeDesc: "Tu consulta es analizada en paralelo por varios modelos de IA y unificada en una sola respuesta.",
    usageGlobalTitle: "Cuota Diaria (Global)", saveChanges: "Guardar Cambios", cancel: "Cancelar", save: "Guardar", resetDefaults: "Restablecer",
    addAccountKey: "Añadir Cuenta", runHealthBtn: "Probar Modelos", autoSelectBtn: "Auto-Elegir Activos", autoHealBtn: "Reemplazar Rojos",
    accountSectionTitle: "Cuenta y Seguridad", openSetupWizard: "Asistente Setup", logoutBtn: "Cerrar Sesión",
    authSub: "Inicia sesión una vez, sincronizado siempre", authLogin: "Entrar", authRegister: "Registro", authForgot: "Olvidé",
    authEmailLabel: "Correo electrónico", authPasswordLabel: "Contraseña", authLoginBtn: "Entrar al Workspace", authRegisterBtn: "Crear Cuenta", authForgotBtn: "Restablecer",
    wizTitle: "Asistente de Configuración", wizPrev: "Anterior", wizSkip: "Omitir", wizNext: "Siguiente", wizFinish: "Guardar y Empezar",
    clearInputTitle: "¿Borrar toda la entrada?", clearInputMsg: "Se eliminará todo el texto y archivos adjuntos del campo de entrada.", clearInputConfirm: "Borrar Todo",
    webSourcesLabel: "Fuentes Web:", copy: "Copiar", copied: "¡Copiado!", edit: "Editar", regenerate: "Reintentar"
  },
  ar: {
    newChat: "محادثة جديدة", searchPlaceholder: "ابحث في المحادثات...", grpPinned: "مثبتة", grpToday: "اليوم", grp7Days: "آخر 7 أيام", grpOlder: "أقدم", emptyHistory: "لا توجد محادثات بعد.",
    settingsNav: "الإعدادات", guideNav: "دليل إعداد API", backToChat: "رجوع", backToChatRoom: "العودة للمحادثة", settingsTitle: "إعدادات مساحة العمل", settingsSub: "مزامنة تلقائية عبر Cloudflare D1.",
    tabAppearance: "المظهر", tabAi: "الذكاء الاصطناعي", tabSecurity: "الاتصالات", tabData: "البيانات",
    lightMode: "فاتح", darkMode: "داكن", modeSmartName: "توجيه تلقائي", modeCouncilName: "مجلس AI", modeDebateName: "مناظرة", modeDeepName: "مجلس عميق", modeFastName: "سريع",
    reasoningLabel: "مستوى الاستدلال", reasonLow: "منخفض", reasonMedium: "متوسط", reasonHigh: "عالٍ", reasonUltra: "فائق",
    promptPlaceholder: "اكتب رسالتك أو / للقوالب...", shortcutHint: "Enter للإرسال • Shift+Enter سطر جديد",
    welcomeTitle: "سؤال واحد، تعالجه 3+ نماذج ذكاء", welcomeDesc: "يتم تحليل سؤالك بالتوازي وتوحيد أفضل الإجابات تلقائياً.",
    usageGlobalTitle: "الحصة اليومية (شامل)", saveChanges: "حفظ التغييرات", cancel: "إلغاء", save: "حفظ", resetDefaults: "إعادة تعيين",
    addAccountKey: "إضافة حساب", runHealthBtn: "فحص النماذج", autoSelectBtn: "اختيار تلقائي", autoHealBtn: "استبدال المعطل",
    accountSectionTitle: "الحساب والأمان", openSetupWizard: "معالج الإعداد", logoutBtn: "تسجيل الخروج",
    authSub: "تسجيل دخول مرة واحدة بمزامنة دائمة", authLogin: "دخول", authRegister: "تسجيل", authForgot: "نسيت",
    authEmailLabel: "البريد الإلكتروني", authPasswordLabel: "كلمة المرور", authLoginBtn: "دخول", authRegisterBtn: "إنشاء حساب", authForgotBtn: "إعادة تعيين",
    wizTitle: "معالج إعداد SolarMind", wizPrev: "السابق", wizSkip: "تخطي", wizNext: "التالي", wizFinish: "حفظ وبدء",
    clearInputTitle: "مسح جميع المدخلات؟", clearInputMsg: "سيتم مسح جميع النصوص والمرفقات غير المرسلة.", clearInputConfirm: "مسح الكل",
    webSourcesLabel: "مصادر الويب:", copy: "نسخ", copied: "تم النسخ!", edit: "تعديل", regenerate: "إعادة التوليد"
  },
  zh: {
    newChat: "新对话", searchPlaceholder: "搜索对话...", grpPinned: "已置顶", grpToday: "今天", grp7Days: "近7天", grpOlder: "更早", emptyHistory: "暂无对话记录。",
    settingsNav: "设置", guideNav: "API 配置指南", backToChat: "返回", backToChatRoom: "返回聊天", settingsTitle: "工作区设置", settingsSub: "通过 Cloudflare D1 自动跨设备同步。",
    tabAppearance: "外观", tabAi: "AI 与预设", tabSecurity: "连接", tabData: "数据",
    lightMode: "浅色", darkMode: "深色", modeSmartName: "智能路由", modeCouncilName: "多AI协同", modeDebateName: "辩论评审", modeDeepName: "深度协同", modeFastName: "极速",
    reasoningLabel: "推理深度", reasonLow: "低", reasonMedium: "中", reasonHigh: "高", reasonUltra: "极致",
    promptPlaceholder: "输入提示词，或输入 / 使用模板...", shortcutHint: "Enter 发送 • Shift+Enter 换行",
    welcomeTitle: "一次提问，3+ AI 协同解答", welcomeDesc: "多个 AI 模型并行分析、交叉验证并整合为一份完整清晰的答案。",
    usageGlobalTitle: "每日配额（全局）", saveChanges: "保存更改", cancel: "取消", save: "保存", resetDefaults: "恢复默认",
    addAccountKey: "添加账号", runHealthBtn: "测试所有模型", autoSelectBtn: "自动优选模型", autoHealBtn: "自动替换异常",
    accountSectionTitle: "账号与安全", openSetupWizard: "设置向导", logoutBtn: "退出登录",
    authSub: "一次登录，持久同步", authLogin: "登录", authRegister: "注册", authForgot: "找回密码",
    authEmailLabel: "电子邮箱", authPasswordLabel: "密码", authLoginBtn: "进入工作区", authRegisterBtn: "创建账号", authForgotBtn: "重置密码",
    wizTitle: "SolarMind 初始化向导", wizPrev: "上一步", wizSkip: "跳过", wizNext: "下一步", wizFinish: "保存并开始",
    clearInputTitle: "清空所有输入？", clearInputMsg: "将清空输入框中的所有文本和未发送附件。", clearInputConfirm: "全部清空",
    webSourcesLabel: "网页来源：", copy: "复制", copied: "已复制！", edit: "编辑", regenerate: "重新生成"
  },
  ja: {
    newChat: "新しいチャット", searchPlaceholder: "チャットを検索...", grpPinned: "ピン留め", grpToday: "今日", grp7Days: "過去7日間", grpOlder: "それ以前", emptyHistory: "会話はまだありません。",
    settingsNav: "設定", guideNav: "API設定ガイド", backToChat: "戻る", backToChatRoom: "チャットに戻る", settingsTitle: "ワークスペース設定", settingsSub: "Cloudflare D1で自動同期されます。",
    tabAppearance: "外観", tabAi: "AI・プリセット", tabSecurity: "接続", tabData: "データ",
    lightMode: "ライト", darkMode: "ダーク", modeSmartName: "自動ルーター", modeCouncilName: "カウンシル", modeDebateName: "ディベート", modeDeepName: "ディープ", modeFastName: "高速",
    reasoningLabel: "推論レベル", reasonLow: "低", reasonMedium: "中", reasonHigh: "高", reasonUltra: "ウルトラ",
    promptPlaceholder: "プロンプトを入力（/ でテンプレート）...", shortcutHint: "Enter 送信 • Shift+Enter 改行",
    welcomeTitle: "1つのプロンプトを3+のAIで共創", welcomeDesc: "複数のAIモデルが並列分析・相互検証し、最適な回答を統合します。",
    usageGlobalTitle: "本日の利用枠（全体）", saveChanges: "変更を保存", cancel: "キャンセル", save: "保存", resetDefaults: "初期化",
    addAccountKey: "アカウント追加", runHealthBtn: "全モデルをテスト", autoSelectBtn: "自動選択", autoHealBtn: "エラーを自動置換",
    accountSectionTitle: "アカウントとセキュリティ", openSetupWizard: "セットアップウィザード", logoutBtn: "ログアウト",
    authSub: "一度ログインすれば永続的に同期", authLogin: "ログイン", authRegister: "新規登録", authForgot: "再設定",
    authEmailLabel: "メールアドレス", authPasswordLabel: "パスワード", authLoginBtn: "ログイン", authRegisterBtn: "アカウント作成", authForgotBtn: "パスワード再設定",
    wizTitle: "SolarMind セットアップ", wizPrev: "戻る", wizSkip: "スキップ", wizNext: "次へ", wizFinish: "保存して開始",
    clearInputTitle: "入力をすべて消去しますか？", clearInputMsg: "入力欄のテキストと添付ファイルがすべて削除されます。", clearInputConfirm: "すべて消去",
    webSourcesLabel: "Webソース:", copy: "コピー", copied: "コピーしました！", edit: "編集", regenerate: "再生成"
  },
  fr: {
    newChat: "Nouveau Chat", searchPlaceholder: "Rechercher...", grpPinned: "Épinglés", grpToday: "Aujourd'hui", grp7Days: "7 derniers jours", grpOlder: "Plus anciens", emptyHistory: "Aucune conversation.",
    settingsNav: "Paramètres", guideNav: "Guide API Key", backToChat: "Retour", backToChatRoom: "Retour au Chat", settingsTitle: "Paramètres Workspace", settingsSub: "Synchronisé via Cloudflare D1.",
    tabAppearance: "Apparence", tabAi: "IA & Presets", tabSecurity: "Connexions", tabData: "Données",
    lightMode: "Clair", darkMode: "Sombre", modeSmartName: "Auto-Router", modeCouncilName: "Conseil", modeDebateName: "Débat", modeDeepName: "Conseil Profond", modeFastName: "Rapide",
    reasoningLabel: "Niveau de Raisonnement", reasonLow: "Faible", reasonMedium: "Moyen", reasonHigh: "Élevé", reasonUltra: "Ultra",
    promptPlaceholder: "Écrivez un prompt ou / pour les modèles...", shortcutHint: "Entrée envoyer • Maj+Entrée nouvelle ligne",
    welcomeTitle: "Un Prompt, 3+ IA en Parallèle", welcomeDesc: "Analysé en parallèle par plusieurs IA puis synthétisé en une réponse claire.",
    usageGlobalTitle: "Quota Quotidien (Global)", saveChanges: "Enregistrer", cancel: "Annuler", save: "Enregistrer", resetDefaults: "Réinitialiser",
    addAccountKey: "Ajouter Compte", runHealthBtn: "Tester Modèles", autoSelectBtn: "Auto-Sélection", autoHealBtn: "Remplacer Échecs",
    accountSectionTitle: "Compte & Sécurité", openSetupWizard: "Assistant Setup", logoutBtn: "Déconnexion",
    authSub: "Connectez-vous une fois, synchronisé partout", authLogin: "Connexion", authRegister: "Inscription", authForgot: "Oublié",
    authEmailLabel: "E-mail", authPasswordLabel: "Mot de passe", authLoginBtn: "Se connecter", authRegisterBtn: "Créer un compte", authForgotBtn: "Réinitialiser",
    wizTitle: "Assistant de Configuration", wizPrev: "Précédent", wizSkip: "Ignorer", wizNext: "Suivant", wizFinish: "Enregistrer & Démarrer",
    clearInputTitle: "Tout effacer ?", clearInputMsg: "Tout le texte et les pièces jointes non envoyées seront supprimés.", clearInputConfirm: "Tout effacer",
    webSourcesLabel: "Sources Web :", copy: "Copier", copied: "Copié !", edit: "Modifier", regenerate: "Régénérer"
  },
  de: {
    newChat: "Neuer Chat", searchPlaceholder: "Chats durchsuchen...", grpPinned: "Angepinnt", grpToday: "Heute", grp7Days: "Letzte 7 Tage", grpOlder: "Älter", emptyHistory: "Noch keine Chats.",
    settingsNav: "Einstellungen", guideNav: "API-Einrichtung", backToChat: "Zurück", backToChatRoom: "Zurück zum Chat", settingsTitle: "Workspace-Einstellungen", settingsSub: "Automatisch über Cloudflare D1 synchronisiert.",
    tabAppearance: "Aussehen", tabAi: "KI & Presets", tabSecurity: "Verbindungen", tabData: "Daten",
    lightMode: "Hell", darkMode: "Dunkel", modeSmartName: "Auto-Router", modeCouncilName: "Council", modeDebateName: "Debatte", modeDeepName: "Deep Council", modeFastName: "Schnell",
    reasoningLabel: "Denktiefe", reasonLow: "Niedrig", reasonMedium: "Mittel", reasonHigh: "Hoch", reasonUltra: "Ultra",
    promptPlaceholder: "Prompt eingeben oder / für Vorlagen...", shortcutHint: "Enter senden • Shift+Enter Zeilenumbruch",
    welcomeTitle: "Ein Prompt, 3+ KIs gemeinsam", welcomeDesc: "Parallel von mehreren KI-Modellen analysiert und zu einer Antwort vereint.",
    usageGlobalTitle: "Tageskontingent (Global)", saveChanges: "Speichern", cancel: "Abbrechen", save: "Speichern", resetDefaults: "Zurücksetzen",
    addAccountKey: "Konto hinzufügen", runHealthBtn: "Alle testen", autoSelectBtn: "Auto-Auswahl", autoHealBtn: "Fehler ersetzen",
    accountSectionTitle: "Konto & Sicherheit", openSetupWizard: "Setup-Assistent", logoutBtn: "Abmelden",
    authSub: "Einmal anmelden, dauerhaft synchronisiert", authLogin: "Anmelden", authRegister: "Registrieren", authForgot: "Vergessen",
    authEmailLabel: "E-Mail", authPasswordLabel: "Passwort", authLoginBtn: "Anmelden", authRegisterBtn: "Konto erstellen", authForgotBtn: "Zurücksetzen",
    wizTitle: "SolarMind Setup-Assistent", wizPrev: "Zurück", wizSkip: "Überspringen", wizNext: "Weiter", wizFinish: "Speichern & Starten",
    clearInputTitle: "Eingabe vollständig löschen?", clearInputMsg: "Alle eingegebenen Texte und Anhänge werden gelöscht.", clearInputConfirm: "Alles löschen",
    webSourcesLabel: "Web-Quellen:", copy: "Kopieren", copied: "Kopiert!", edit: "Bearbeiten", regenerate: "Neu generieren"
  },
  ko: {
    newChat: "새 대화", searchPlaceholder: "대화 검색...", grpPinned: "고정됨", grpToday: "오늘", grp7Days: "최근 7일", grpOlder: "이전", emptyHistory: "대화가 없습니다.",
    settingsNav: "설정", guideNav: "API 키 가이드", backToChat: "뒤로", backToChatRoom: "채팅으로 돌아가기", settingsTitle: "워크스페이스 설정", settingsSub: "Cloudflare D1을 통해 자동 동기화됩니다.",
    tabAppearance: "화면", tabAi: "AI 및 프리셋", tabSecurity: "연결", tabData: "데이터",
    lightMode: "라이트", darkMode: "다크", modeSmartName: "오토 라우터", modeCouncilName: "카운슬", modeDebateName: "토론", modeDeepName: "딥 카운슬", modeFastName: "빠름",
    reasoningLabel: "추론 수준", reasonLow: "낮음", reasonMedium: "중간", reasonHigh: "높음", reasonUltra: "울트라",
    promptPlaceholder: "프롬프트 입력 또는 / 템플릿...", shortcutHint: "Enter 전송 • Shift+Enter 줄바꿈",
    welcomeTitle: "하나의 프롬프트, 3+ AI 협업", welcomeDesc: "여러 AI 모델이 병렬 분석 및 교차 검증하여 하나의 완성된 답변을 제공합니다.",
    usageGlobalTitle: "일일 사용량 (전체)", saveChanges: "변경 저장", cancel: "취소", save: "저장", resetDefaults: "초기화",
    addAccountKey: "계정 추가", runHealthBtn: "전체 모델 테스트", autoSelectBtn: "활성 모델 자동선택", autoHealBtn: "오류 모델 교체",
    accountSectionTitle: "계정 및 보안", openSetupWizard: "설정 마법사", logoutBtn: "로그아웃",
    authSub: "한 번 로그인으로 영구 동기화", authLogin: "로그인", authRegister: "회원가입", authForgot: "비밀번호 찾기",
    authEmailLabel: "이메일", authPasswordLabel: "비밀번호", authLoginBtn: "로그인", authRegisterBtn: "계정 만들기", authForgotBtn: "비밀번호 재설정",
    wizTitle: "SolarMind 설정 마법사", wizPrev: "이전", wizSkip: "건너뛰기", wizNext: "다음", wizFinish: "저장 및 시작",
    clearInputTitle: "모든 입력을 지우시겠습니까?", clearInputMsg: "입력창의 모든 텍스트와 첨부 파일이 삭제됩니다.", clearInputConfirm: "모두 지우기",
    webSourcesLabel: "웹 출처:", copy: "복사", copied: "복사됨!", edit: "편집", regenerate: "다시 생성"
  }
};

for (var _lc in EXTRA_I18N_PACKS) {
  I18N[_lc] = Object.assign({}, I18N.en, EXTRA_I18N_PACKS[_lc]);
}

function getLangMeta(code) {
  return LANG_LIST.find(function(l) { return l.code === code; }) || LANG_LIST[0];
}

function applyLangSelection(lang, syncCloud) {
  var meta = getLangMeta(lang);
  state.lang = meta.code;
  localStorage.setItem("sm2_lang", meta.code);
  document.documentElement.lang = meta.code;
  document.documentElement.dir = meta.rtl ? "rtl" : "ltr";

  var codeEl = document.getElementById("langTriggerCode");
  if (codeEl) codeEl.textContent = meta.short;
  if (document.getElementById("csAuthLang")) populateAuthLangSelect();

  applyI18n();
  renderHistory();
  renderModeSelector();
  syncReasoningUI();
  if (state.view === "chat") renderChat();
  if (state.view === "settings") populateSettingsPage();
  if (typeof onAppLanguageChangedForTts === "function") onAppLanguageChangedForTts(meta.code);
  if (state.view === "guide") renderGuidePage();
  if (document.getElementById("setupWizardModal") && document.getElementById("setupWizardModal").classList.contains("open")) {
    renderSetupWizardStep();
  }
  if (syncCloud) syncQuickPreferenceToD1();
  if (state.view === "code" && typeof renderCodeStudioView === "function") renderCodeStudioView(false);
  if (state.view === "settings" && typeof renderCodeStudioSettingsUI === "function") renderCodeStudioSettingsUI();
}

function setLang(lang) {
  closeAllMenus();
  applyLangSelection(lang, true);
}

function toggleLangMenu(e) {
  if (e) e.stopPropagation();
  var dd = document.getElementById("langDropdown");
  if (!dd) return;
  var wasOpen = dd.classList.contains("open");
  closeAllMenus();
  if (wasOpen) return;
  var html = '<div class="dd-section-label">Language / Bahasa</div>';
  for (var i = 0; i < LANG_LIST.length; i++) {
    var l = LANG_LIST[i];
    var act = l.code === state.lang;
    html += '<button type="button" class="dd-item' + (act ? " active-lang" : "") + '" onclick="setLang(\'' + l.code + '\')">'
      + '<span class="lang-opt-code">' + l.short + '</span>'
      + '<span style="flex:1">' + escapeHtml(l.label) + '</span>'
      + (act ? ICONS.check : '')
      + '</button>';
  }
  var langAnchor = (e && e.currentTarget) || document.getElementById("langTriggerBtn");
  dd.innerHTML = html;
  portalMobileSheet(dd, { anchor: langAnchor, preferredWidth: 216, align: "right" });
  dd.classList.add("open");
  var btn = document.getElementById("langTriggerBtn");
  if (btn) btn.setAttribute("aria-expanded", "true");
  showSheetBackdropIfMobile();
}

function populateAuthLangSelect() {
  if (!document.getElementById("csAuthLang")) return;
  var opts = LANG_LIST.map(function(l) {
    return { value: l.code, label: l.short + " — " + l.label };
  });
  renderCustomSelect("csAuthLang", opts, state.lang || "id", function(val) {
    setLang(val);
  });
}

function buildHoloUsageRingSvg(pctRemaining) {
  var pct = Math.max(0, Math.min(100, Number(pctRemaining) || 0));
  var r = 8.5;
  var circ = 2 * Math.PI * r;
  var dashOff = (circ * (1 - pct / 100)).toFixed(2);
  var cls = pct <= 12 ? "err" : (pct <= 32 ? "warn" : "ok");
  return '<svg class="usage-ring-svg" viewBox="0 0 22 22" aria-hidden="true">'
    + '<circle class="usage-ring-bg" cx="11" cy="11" r="' + r + '"/>'
    + '<circle class="usage-ring-fg ' + cls + '" cx="11" cy="11" r="' + r + '" stroke-dasharray="' + circ.toFixed(2) + '" stroke-dashoffset="' + dashOff + '"/>'
    + '</svg>';
}

function setButtonLoading(btnOrId, isLoading) {
  var btn = typeof btnOrId === "string" ? document.getElementById(btnOrId) : btnOrId;
  if (!btn || !btn.dataset) return;
  if (isLoading) {
    if (!btn.dataset.origHtml) btn.dataset.origHtml = btn.innerHTML;
    btn.disabled = true;
    btn.classList.add("is-loading");
    var txtSpan = btn.querySelector("span:not(.ico-slot):not(.btn-spinner)");
    var labelTxt = txtSpan ? txtSpan.textContent : (btn.classList.contains("btn-icon") ? "" : btn.textContent.trim());
    btn.innerHTML = '<span class="btn-spinner" aria-hidden="true"></span>' + (labelTxt ? ('<span>' + escapeHtml(labelTxt) + '</span>') : '');
  } else {
    btn.disabled = false;
    btn.classList.remove("is-loading");
    if (btn.dataset.origHtml) {
      btn.innerHTML = btn.dataset.origHtml;
      delete btn.dataset.origHtml;
    }
  }
}

/* Desktop sidebar resizer moved to /js/ui-desktop.js */

function getReasoningLabel(level) {
  var map = { low: t("reasonLow"), medium: t("reasonMedium"), high: t("reasonHigh"), ultra: t("reasonUltra") };
  return map[level] || map.medium;
}

function buildReasoningDropdownSectionHtml() {
  var levels = [
    { id: "low", label: t("reasonLow") },
    { id: "medium", label: t("reasonMedium") },
    { id: "high", label: t("reasonHigh") },
    { id: "ultra", label: t("reasonUltra") }
  ];
  var pills = "";
  for (var i = 0; i < levels.length; i++) {
    var act = state.reasoningEffort === levels[i].id;
    pills += '<button type="button" class="dd-reason-btn' + (act ? " active" : "") + '" onclick="setReasoningEffort(\'' + levels[i].id + '\', event)">' + escapeHtml(levels[i].label) + '</button>';
  }
  return '<div class="dd-reasoning-box" onclick="event.stopPropagation()">'
    + '<div class="dd-reasoning-head"><span>' + escapeHtml(t("reasoningLabel")) + '</span><span>' + escapeHtml(getReasoningLabel(state.reasoningEffort)) + '</span></div>'
    + '<div class="dd-reasoning-pills">' + pills + '</div>'
    + '</div>';
}

function syncReasoningUI() {
  var badge = document.getElementById("reasoningValBadge");
  if (badge) badge.textContent = getReasoningLabel(state.reasoningEffort);
  var seg = document.getElementById("settingsReasoningSeg");
  if (seg) {
    var btns = seg.querySelectorAll("button[data-rval]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("active", btns[i].getAttribute("data-rval") === state.reasoningEffort);
    }
  }
}

function setReasoningEffort(level, e) {
  if (e && typeof e.stopPropagation === "function") e.stopPropagation();
  if (["low", "medium", "high", "ultra"].indexOf(level) === -1) level = "medium";
  state.reasoningEffort = level;
  localStorage.setItem("sm7_reasoning", level);
  syncReasoningUI();
  renderModeSelector();
  var fmd = document.getElementById("fastModelDropdown");
  if (fmd && fmd.classList.contains("open")) renderFastModelDropdownItems();
  if (state.view === "settings") setSettingsDirty(true);
  syncQuickPreferenceToD1();
  showToast(t("reasoningLabel") + ": " + getReasoningLabel(level));
}

function setComposerExpanded(expanded, focusInput) {
  state.composerExpanded = Boolean(expanded);
  var box = document.getElementById("composerBox");
  var btn = document.getElementById("expandInputBtn");
  var inp = document.getElementById("promptInput");
  if (box) box.classList.toggle("is-expanded", state.composerExpanded);
  if (btn) btn.innerHTML = state.composerExpanded ? ICONS.minimize : ICONS.expand;
  if (inp) {
    inp.style.height = "";
    if (!state.composerExpanded) {
      autoGrow(inp);
    }
    if (focusInput) inp.focus();
  }
}

function toggleExpandComposer() {
  setComposerExpanded(!state.composerExpanded, true);
}

function maskKeyPreviewShort(raw) {
  var s = String(raw || "").trim();
  if (!s) return "";
  if (s.length <= 10) return "••••" + s.slice(-3);
  return s.slice(0, 6) + "••••" + s.slice(-4);
}

function openConfirmModal(title, message, okLabel, onConfirm, opts) {
  opts = opts || {};
  var tone = opts.tone === "logout" ? "logout" : (opts.tone === "warning" ? "warning" : "danger");
  state.confirmCallback = onConfirm;

  var titleEl = document.getElementById("confirmTitle");
  var msgEl = document.getElementById("confirmMessage");
  var okBtn = document.getElementById("confirmOkBtn");
  var cancelBtn = document.getElementById("confirmCancelBtn");
  var iconBadge = document.getElementById("confirmIconBadge");
  var detailBox = document.getElementById("confirmDetailBox");
  var modal = document.getElementById("confirmModal");

  if (titleEl) titleEl.textContent = title || "Konfirmasi";
  if (msgEl) msgEl.textContent = message || "";
  if (okBtn) {
    okBtn.textContent = okLabel || "OK";
    okBtn.classList.remove("btn-danger", "btn-warn", "btn-primary");
    okBtn.classList.add(tone === "warning" ? "btn-warn" : "btn-danger");
  }
  if (iconBadge) {
    iconBadge.classList.remove("tone-danger", "tone-logout", "tone-warning");
    iconBadge.classList.add("tone-" + tone);
    iconBadge.innerHTML = tone === "logout" ? ICONS.logOut : (tone === "warning" ? ICONS.refresh : ICONS.trash);
  }
  if (detailBox) {
    var detailText = String(opts.detail || "").trim();
    if (detailText) {
      detailBox.textContent = detailText;
      detailBox.style.display = "block";
    } else {
      detailBox.textContent = "";
      detailBox.style.display = "none";
    }
  }
  if (modal) modal.classList.add("open");
  // Focus Cancel button safely so accidental Enter key never confirms a destructive action
  setTimeout(function() { if (cancelBtn) cancelBtn.focus(); }, 30);
}

function closeConfirmModal() {
  state.confirmCallback = null;
  var m = document.getElementById("confirmModal");
  if (m) m.classList.remove("open");
}

function commitConfirmModal() {
  var cb = state.confirmCallback;
  closeConfirmModal();
  if (typeof cb === "function") cb();
}

function openClearInputConfirm() {
  openConfirmModal(
    t("clearInputTitle"),
    t("clearInputMsg"),
    t("clearInputConfirm"),
    function() {
      var inp = document.getElementById("promptInput");
      if (inp) {
        inp.value = "";
        setComposerExpanded(false, false);
      }
      state.attachedFiles = [];
      clearCurrentChatDraft();
      renderAttachStrip();
      updateTokenMeter();
      updateInputAutoBadge();
      if (inp) inp.focus();
    },
    { tone: "danger" }
  );
}

function setupSystemThemeListener() {
  if (!window.matchMedia) return;
  var mq = window.matchMedia("(prefers-color-scheme: dark)");
  var onChange = function(ev) {
    if (!state.themeExplicit) {
      state.theme = ev.matches ? "dark" : "light";
      applyTheme();
    }
  };
  if (mq.addEventListener) mq.addEventListener("change", onChange);
  else if (mq.addListener) mq.addListener(onChange);
}

function openAuthModal() {
  populateAuthLangSelect();
  var hasUsers = Boolean(state.serverStatus && state.serverStatus.hasAnyUser);
  var hasLegacy = Boolean(state.serverStatus && state.serverStatus.hasLegacyData);
  var legacyBox = document.getElementById("authLegacyNotice");
  if (legacyBox) {
    if (!hasUsers && hasLegacy) {
      legacyBox.style.display = "block";
      legacyBox.textContent = "Data chat & memori lama terdeteksi di D1! Akun pertama yang mendaftar akan otomatis menjadi Owner dan mewarisi seluruh riwayat & pengaturan lamamu dengan aman.";
      switchAuthMode("register");
    } else if (!hasUsers) {
      legacyBox.style.display = "none";
      switchAuthMode("register");
    } else {
      legacyBox.style.display = "none";
      switchAuthMode("login");
    }
  }
  document.getElementById("authRecoveryDoneBox").style.display = "none";
  document.getElementById("authFormFields").style.display = "flex";
  document.getElementById("authSubmitBtn").style.display = "inline-flex";
  var authErrEl = document.getElementById("authErr");
  if (state.serverStatus && state.serverStatus.banned && state.serverStatus.banMessage) {
    authErrEl.textContent = state.serverStatus.banMessage;
    authErrEl.style.display = "block";
  } else {
    authErrEl.style.display = "none";
  }
  document.getElementById("authModal").classList.add("open");
  setTimeout(function() {
    var em = document.getElementById("authEmailInput");
    if (em) em.focus();
  }, 50);
}

function closeAuthModal() {
  var m = document.getElementById("authModal");
  if (m) m.classList.remove("open");
}

function switchAuthMode(mode) {
  state.authMode = mode;
  document.getElementById("authTabLogin").classList.toggle("active", mode === "login");
  document.getElementById("authTabRegister").classList.toggle("active", mode === "register");
  document.getElementById("authTabForgot").classList.toggle("active", mode === "forgot");
  document.getElementById("authNameField").style.display = mode === "register" ? "flex" : "none";
  document.getElementById("authRecoveryField").style.display = mode === "forgot" ? "flex" : "none";
  document.getElementById("authConfirmField").style.display = (mode === "register" || mode === "forgot") ? "flex" : "none";
  document.getElementById("authPwdLabel").textContent = mode === "forgot" ? t("authNewPasswordLabel") : t("authPasswordLabel");
  document.getElementById("authSubmitBtn").textContent = mode === "register" ? t("authRegisterBtn") : (mode === "forgot" ? t("authForgotBtn") : t("authLoginBtn"));
  document.getElementById("authErr").style.display = "none";
  document.getElementById("authRecoveryDoneBox").style.display = "none";
  document.getElementById("authFormFields").style.display = "flex";
  document.getElementById("authSubmitBtn").style.display = "inline-flex";
  if (typeof syncAndroidPasskeyLoginButton === "function") syncAndroidPasskeyLoginButton(mode);
}

async function submitAuthForm() {
  var mode = state.authMode || "login";
  var email = (document.getElementById("authEmailInput").value || "").trim();
  var password = document.getElementById("authPasswordInput").value || "";
  var confirmPwd = document.getElementById("authConfirmInput").value || "";
  var name = (document.getElementById("authNameInput").value || "").trim();
  var recCode = (document.getElementById("authRecoveryInput").value || "").trim().toUpperCase();
  var errEl = document.getElementById("authErr");
  errEl.style.display = "none";

  if (!email || !password) {
    errEl.textContent = "Email dan kata sandi wajib diisi.";
    errEl.style.display = "block";
    return;
  }
  if ((mode === "register" || mode === "forgot") && password !== confirmPwd) {
    errEl.textContent = "Konfirmasi kata sandi tidak cocok.";
    errEl.style.display = "block";
    return;
  }

  var btn = document.getElementById("authSubmitBtn");
  setButtonLoading(btn, true);

  try {
    var endpoint = mode === "register" ? "/api/auth/register" : (mode === "forgot" ? "/api/auth/forgot-password" : "/api/auth/login");
    var payload = mode === "register"
      ? { email: email, password: password, name: name }
      : (mode === "forgot" ? { email: email, recoveryCode: recCode, newPassword: password } : { email: email, password: password });

    var r = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify(payload)
    });
    var d = await r.json();
    setButtonLoading(btn, false);

    if (!r.ok) {
      errEl.textContent = d.message || "Autentikasi gagal.";
      errEl.style.display = "block";
      return;
    }

    if (d.token) {
      state.authToken = d.token;
      localStorage.setItem("sm7_auth_token", d.token);
    }
    state.authUser = d.user || null;

    var shownCode = d.recoveryCode || d.newRecoveryCode || "";
    if (shownCode) {
      var box = document.getElementById("authRecoveryDoneBox");
      box.innerHTML =
        '<strong>Simpan Kode Pemulihan Akun Ini!</strong>'
        + '<span>Gunakan kode ini bila suatu saat lupa kata sandi. Kode hanya ditampilkan sekali:</span>'
        + '<div class="recovery-code-val">' + escapeHtml(shownCode) + '</div>'
        + (d.claimedLegacyData ? '<span style="color:var(--ok-text);font-weight:700">&#10003; Seluruh riwayat chat, memori, &amp; pengaturan lamamu berhasil dipulihkan ke akun ini!</span>' : '')
        + '<div style="display:flex;gap:8px;flex-wrap:wrap">'
        +   '<button type="button" class="btn" style="flex:1" onclick="copyTextValue(\'' + escapeHtml(shownCode) + '\')">' + ICONS.copy + '<span>Salin Kode</span></button>'
        +   '<button type="button" class="btn btn-primary" style="flex:1" onclick="finishAuthAfterRecovery()">Lanjut ke Workspace</button>'
        + '</div>';
      box.style.display = "flex";
      document.getElementById("authFormFields").style.display = "none";
      document.getElementById("authSubmitBtn").style.display = "none";
      var pkBtn = document.getElementById("authPasskeyLoginBtn"); if (pkBtn) pkBtn.style.display = "none";
      return;
    }

    await finishAuthAfterRecovery();
  } catch (err) {
    setButtonLoading(btn, false);
    errEl.textContent = err.message || "Gagal terhubung ke server.";
    errEl.style.display = "block";
  }
}

function copyTextValue(val) {
  navigator.clipboard.writeText(val).then(function() { showToast(t("copied")); });
}

async function finishAuthAfterRecovery() {
  closeAuthModal();
  await checkStatus();
  discoverLiveModels(false);
}

function renderAccountSecurityUI() {
  var card = document.getElementById("accountSecurityCard");
  var sum = document.getElementById("accountProfileSummary");
  var logoutBtn = document.getElementById("logoutAccountBtn");
  if (!card || !sum) return;

  if (!state.serverStatus.dbConfigured || !state.authUser) {
    sum.innerHTML = '<span>Mode Lokal Browser (Cloudflare D1 belum di-bind). Login multi-user aktif otomatis setelah D1 terpasang.</span>';
    if (logoutBtn) logoutBtn.style.display = "none";
    return;
  }
  if (logoutBtn) logoutBtn.style.display = "inline-flex";
  var u = state.authUser;
  var roleTag = u.isOwner
    ? '<span class="secret-tag">Owner / Admin</span>'
    : '<span class="secret-tag off">Member (Multi-User)</span>';
  sum.innerHTML =
    '<div style="display:flex;flex-direction:column;gap:2px">'
    + '<strong>' + escapeHtml(u.name || u.email) + '</strong>'
    + '<span style="font-size:12px;color:var(--text-muted)">' + escapeHtml(u.email) + '</span>'
    + '</div>'
    + roleTag;
}

async function changeAccountPassword() {
  var cur = document.getElementById("acctCurPwd").value || "";
  var nw = document.getElementById("acctNewPwd").value || "";
  if (!cur || nw.length < 6) { showToast("Isi kata sandi saat ini & kata sandi baru (min. 6 karakter)."); return; }
  setButtonLoading("changePwdBtn", true);
  try {
    var r = await fetch("/api/auth/change-password", {
      method: "POST",
      headers: apiHeaders(),
      body: JSON.stringify({ currentPassword: cur, newPassword: nw })
    });
    var d = await r.json();
    if (!r.ok) showToast(d.message || "Gagal mengubah kata sandi.");
    else {
      document.getElementById("acctCurPwd").value = "";
      document.getElementById("acctNewPwd").value = "";
      showToast("Kata sandi berhasil diperbarui!");
    }
  } catch (err) {
    showToast("Error: " + err.message);
  }
  setButtonLoading("changePwdBtn", false);
}

async function regenerateRecoveryCode() {
  var cur = document.getElementById("acctCurPwd").value || "";
  if (!cur) { showToast("Masukkan kata sandi saat ini di kolom Kata Sandi Saat Ini terlebih dahulu."); return; }
  setButtonLoading("regenRecBtn", true);
  try {
    var r = await fetch("/api/auth/recovery-code", {
      method: "POST",
      headers: apiHeaders(),
      body: JSON.stringify({ currentPassword: cur })
    });
    var d = await r.json();
    if (!r.ok) {
      showToast(d.message || "Gagal membuat kode pemulihan.");
    } else if (d.recoveryCode) {
      var box = document.getElementById("acctRecoveryReveal");
      box.innerHTML =
        '<strong>Kode Pemulihan Baru:</strong>'
        + '<div class="recovery-code-val">' + escapeHtml(d.recoveryCode) + '</div>'
        + '<button type="button" class="btn" onclick="copyTextValue(\'' + escapeHtml(d.recoveryCode) + '\')">' + ICONS.copy + '<span>Salin Kode</span></button>';
      box.style.display = "flex";
      showToast("Kode pemulihan baru dibuat! Simpan di tempat aman.");
    }
  } catch (err) {
    showToast("Error: " + err.message);
  }
  setButtonLoading("regenRecBtn", false);
}

function logoutUser() {
  var u = state.authUser;
  var who = u ? ((u.name ? (u.name + " (" + u.email + ")") : u.email) || "") : "";
  openConfirmModal(
    t("confirmLogoutTitle"),
    t("confirmLogoutMsg"),
    t("confirmLogoutBtn"),
    function() { executeLogoutUser(); },
    { tone: "logout", detail: who }
  );
}

async function executeLogoutUser() {
  if (state.ttsState && state.ttsState.status !== "idle") stopSpeech();
  try {
    await fetch("/api/auth/logout", { method: "POST", headers: apiHeaders(), credentials: "same-origin" });
  } catch (_) {}
  state.authToken = "";
  state.authUser = null;
  state.apiKeysUnlocked = false;
  state.chats = [];
  state.activeChatId = null;
  localStorage.removeItem("sm7_auth_token");
  try { localStorage.removeItem("sm76_last_session"); } catch (_) {}
  clearAllLocalKeysState();
  if (typeof resetCodeStudioRuntimeState === "function") resetCodeStudioRuntimeState();
  if (typeof renderSidebarAccountChip === "function") renderSidebarAccountChip();
  renderHistory();
  renderChat();
  await checkStatus();
  showToast("Berhasil keluar dari akun.");
}

function maybeOpenFirstTimeSetupWizard() {
  var uid = (state.authUser && state.authUser.id) || "local";
  var doneKey = "sm7_wiz_done_" + uid;
  if (localStorage.getItem(doneKey) === "1") return;
  if (getActiveProvidersList().length > 0) {
    localStorage.setItem(doneKey, "1");
    return;
  }
  openSetupWizard(false);
}

function openSetupWizard(manual) {
  state.setupWizardStep = 0;
  var wizLogo = document.getElementById("setupWizLogo");
  if (wizLogo) wizLogo.innerHTML = buildLogoSvg(BRAND_LOGO_PRIMARY, BRAND_LOGO_SECONDARY, "wiz");
  renderSetupWizardStep();
  document.getElementById("setupWizardModal").classList.add("open");
}

function closeSetupWizard() {
  var uid = (state.authUser && state.authUser.id) || "local";
  localStorage.setItem("sm7_wiz_done_" + uid, "1");
  var m = document.getElementById("setupWizardModal");
  if (m) m.classList.remove("open");
}

function jumpSetupWizardStep(stepIdx) {
  state.setupWizardStep = Math.max(0, Math.min(2, stepIdx));
  renderSetupWizardStep();
}

function renderSetupWizardStep() {
  var step = state.setupWizardStep || 0;
  var meta = document.getElementById("setupWizStepMeta");
  var bar = document.getElementById("setupWizStepsBar");
  var body = document.getElementById("setupWizBody");
  var prevBtn = document.getElementById("setupWizPrevBtn");
  var nextBtn = document.getElementById("setupWizNextBtn");
  if (!body || !bar) return;

  var titles = [t("wizStep1Title"), t("wizStep2Title"), t("wizStep3Title")];
  if (meta) meta.textContent = t("wizStepOf", { cur: step + 1, total: 3 }) + " • " + titles[step];
  bar.innerHTML = titles.map(function(lbl, idx) {
    var cls = idx === step ? "active" : (idx < step ? "done" : "");
    return '<button type="button" class="wiz-step-pill ' + cls + '" onclick="jumpSetupWizardStep(' + idx + ')">' + escapeHtml(lbl) + '</button>';
  }).join("");

  if (prevBtn) prevBtn.style.visibility = step === 0 ? "hidden" : "visible";
  if (nextBtn) nextBtn.textContent = step === 2 ? t("wizFinish") : t("wizNext");

  if (step === 0) {
    var langOpts = LANG_LIST.map(function(l) {
      return '<button type="button" class="folder-opt-btn' + (l.code === state.lang ? " active" : "") + '" onclick="setLang(\'' + l.code + '\')">' + l.short + ' • ' + escapeHtml(l.label) + '</button>';
    }).join("");
    body.innerHTML =
      '<div style="line-height:1.6">'
      + '<strong>' + escapeHtml(t("wizWelcomeTitle")) + '</strong>'
      + '<p style="margin:6px 0;color:var(--text-secondary)">' + escapeHtml(t("wizWelcomeDesc")) + '</p>'
      + '</div>'
      + '<div class="field"><label>' + escapeHtml(t("wizLangLabel")) + '</label><div class="folder-modal-grid">' + langOpts + '</div></div>'
      + '<div class="guide-step"><div class="guide-step-num">i</div><div class="guide-step-body">' + escapeHtml(t("wizMultiUserNote")) + '</div></div>';
  } else if (step === 1) {
    body.innerHTML =
      '<div style="display:flex;align-items:center;gap:8px">' + getPlatformBadgeHtml("cloudflare", false) + '<strong>' + escapeHtml(t("wizCfHeading")) + '</strong></div>'
      + '<p style="margin:0;color:var(--text-secondary)">' + escapeHtml(t("wizCfIntro")) + '</p>'
      + '<div class="guide-step-list">'
      +   '<div class="guide-step"><div class="guide-step-num">1</div><div class="guide-step-body">' + escapeHtml(t("wizCfStep1")) + '<pre class="wiz-code-block">npm install\nnpx wrangler login\nnpx wrangler d1 create solarmind-db</pre></div></div>'
      +   '<div class="guide-step"><div class="guide-step-num">2</div><div class="guide-step-body">' + escapeHtml(t("wizCfStep2")) + '</div></div>'
      +   '<div class="guide-step"><div class="guide-step-num">3</div><div class="guide-step-body">' + escapeHtml(t("wizCfStep3")) + '<pre class="wiz-code-block">npx wrangler secret put GROQ_API_KEY\nnpx wrangler secret put GEMINI_API_KEY\nnpx wrangler secret put VAULT_ENCRYPTION_KEY</pre></div></div>'
      +   '<div class="guide-step"><div class="guide-step-num">4</div><div class="guide-step-body">' + escapeHtml(t("wizCfStep4")) + '</div></div>'
      + '</div>';
  } else {
    ensureApiKeyAccountsLoaded();
    var cards = API_PROVIDERS_META.map(function(pm) {
      var guide = API_GUIDES[pm.id] || {};
      var curKey = (state.apiKeyAccounts[pm.id] && state.apiKeyAccounts[pm.id][0] && state.apiKeyAccounts[pm.id][0].key) || "";
      var srvCnt = getServerKeySlotsForProvider(pm.id).length;
      return '<div class="wiz-api-card">'
        + '<div class="wiz-api-card-head">'
        +   '<div class="prov-key-title-row">' + getPlatformBadgeHtml(pm.id, false) + '<strong style="font-size:13px">' + escapeHtml(pm.name) + '</strong></div>'
        +   '<a href="' + escapeHtml(guide.url || "#") + '" target="_blank" rel="noopener noreferrer" style="font-size:11.5px;color:var(--accent);font-weight:700">' + escapeHtml(t("wizGetKey")) + ' &nearr;</a>'
        + '</div>'
        + (srvCnt > 0
            ? '<span class="secret-tag">Cloudflare Secret (' + srvCnt + ')</span>'
            : '<div class="input-modern-wrap"><input id="wizKey_' + pm.id + '" name="wiz_token_' + pm.id + '" class="api-key-masked" type="text" data-mask-mode="css" value="' + escapeHtml(curKey) + '" placeholder="' + escapeHtml(pm.placeholder) + '" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" data-lpignore="true" data-1p-ignore="true" data-bwignore="true" data-form-type="other" /><button type="button" class="eye-btn" onclick="togglePass(\'wizKey_' + pm.id + '\', this)" aria-label="Tampilkan">' + ICONS.eye + '</button></div>')
        + '</div>';
    }).join("");
    body.innerHTML =
      '<p style="margin:0;color:var(--text-secondary)">' + escapeHtml(t("wizApiIntro")) + '</p>'
      + '<div class="wiz-api-grid">' + cards + '</div>';
  }
}

async function stepSetupWizard(delta) {
  var next = (state.setupWizardStep || 0) + delta;
  if (next < 0) return;
  if (next <= 2) {
    state.setupWizardStep = next;
    renderSetupWizardStep();
    return;
  }
  ensureApiKeyAccountsLoaded();
  var changed = false;
  for (var i = 0; i < API_PROVIDERS_META.length; i++) {
    var pm = API_PROVIDERS_META[i];
    var inp = document.getElementById("wizKey_" + pm.id);
    if (!inp) continue;
    var val = inp.value.trim();
    if (val) {
      changed = true;
      var list = state.apiKeyAccounts[pm.id] || [];
      var srvCnt = getServerKeySlotsForProvider(pm.id).length;
      if (list.length === 0) list.push({ label: "Akun #" + (srvCnt + 1), key: val });
      else list[0].key = val;
      state.apiKeyAccounts[pm.id] = list;
    }
  }
  if (changed) {
    syncCustomKeyStringsFromAccounts(true);
    await saveUserApiKeysToCloud();
    updateConnIcons();
  }
  closeSetupWizard();
  if (changed) {
    showToast("API key tersimpan! Memindai model aktif...");
    await Promise.all([fetchUsageData(), discoverLiveModels(true)]);
    renderChat();
  }
}

/* Lightweight Local Chat Cache (IndexedDB LRU — max 25 chats/user, strips HD images) */
var IDB_NAME = "SolarMindCacheV7";
var IDB_VER = 1;
var IDB_MAX_CACHED_CHATS = 25;
var idbPromise = null;

function openLocalCacheDb() {
  if (idbPromise) return idbPromise;
  if (!("indexedDB" in window)) return Promise.resolve(null);
  idbPromise = new Promise(function(resolve) {
    try {
      var req = indexedDB.open(IDB_NAME, IDB_VER);
      req.onupgradeneeded = function(ev) {
        var db = ev.target.result;
        if (!db.objectStoreNames.contains("meta")) db.createObjectStore("meta", { keyPath: "key" });
        if (!db.objectStoreNames.contains("chats")) db.createObjectStore("chats", { keyPath: "key" });
      };
      req.onsuccess = function() { resolve(req.result); };
      req.onerror = function() { resolve(null); };
    } catch (_) {
      resolve(null);
    }
  });
  return idbPromise;
}

function cacheScopePrefix() {
  return ((state.authUser && state.authUser.id) || "anon") + ":";
}

function stripHeavyMediaForCache(chat) {
  var safeTurns = (Array.isArray(chat.turns) ? chat.turns : []).map(function(tn) {
    var liteAtts = (Array.isArray(tn.attachments) ? tn.attachments : []).map(function(a) {
      return {
        name: a.name || "",
        size: Number(a.size) || 0,
        kind: a.kind || "file",
        imageId: a.imageId || "",
        thumb: (typeof a.thumb === "string" && a.thumb.length <= 28000) ? a.thumb : ""
      };
    });
    return {
      prompt: tn.prompt || "",
      mode: tn.mode || "council",
      effectiveMode: tn.effectiveMode || "",
      routedNote: tn.routedNote || "",
      stage: "done",
      showTrace: false,
      activeTraceTab: 0,
      workers: Array.isArray(tn.workers) ? tn.workers.map(function(w) {
        return { provider: w.provider, requestedModel: w.requestedModel, usedModel: w.usedModel, role: w.role, status: w.status, wasFallback: w.wasFallback, latencyMs: w.latencyMs, text: String(w.text || "").slice(0, 12000), error: w.error || "" };
      }) : [],
      attachments: liteAtts,
      critiques: Array.isArray(tn.critiques) ? tn.critiques : [],
      contextBlock: String(tn.contextBlock || "").slice(0, 16000),
      sources: Array.isArray(tn.sources) ? tn.sources : [],
      webImages: Array.isArray(tn.webImages) ? tn.webImages : [],
      finalReply: tn.finalReply || "",
      synthModelUsed: tn.synthModelUsed || "",
      totalMs: Number(tn.totalMs) || 0,
      tokPerSec: Number(tn.tokPerSec) || 0,
      error: tn.error || ""
    };
  });
  return {
    id: chat.id,
    title: chat.title,
    pinned: Boolean(chat.pinned),
    folder: chat.folder || "",
    memorySummary: chat.memorySummary || "",
    memoryUptoTurn: Number(chat.memoryUptoTurn) || 0,
    createdAt: Number(chat.createdAt) || 0,
    updatedAt: Number(chat.updatedAt) || 0,
    turns: safeTurns
  };
}

async function saveChatIndexToLocalCache() {
  var db = await openLocalCacheDb();
  if (!db) return;
  try {
    var indexList = state.chats.slice(0, 200).map(function(c) {
      return {
        id: c.id, title: c.title, pinned: Boolean(c.pinned), folder: c.folder || "",
        memorySummary: c.memorySummary || "", memoryUptoTurn: Number(c.memoryUptoTurn) || 0,
        createdAt: c.createdAt, updatedAt: c.updatedAt
      };
    });
    var tx = db.transaction("meta", "readwrite");
    tx.objectStore("meta").put({ key: cacheScopePrefix() + "index", chats: indexList, savedAt: Date.now() });
  } catch (_) {}
}

async function saveSingleChatToLocalCache(chat) {
  if (!chat || !chat.id || !Array.isArray(chat.turns)) return;
  var db = await openLocalCacheDb();
  if (!db) return;
  try {
    var prefix = cacheScopePrefix();
    var lite = stripHeavyMediaForCache(chat);
    var tx = db.transaction("chats", "readwrite");
    var store = tx.objectStore("chats");
    store.put({ key: prefix + chat.id, userPrefix: prefix, chatId: chat.id, cachedAt: Date.now(), data: lite });

    var allReq = store.getAll();
    allReq.onsuccess = function() {
      var mine = (allReq.result || []).filter(function(r) { return r.userPrefix === prefix; });
      if (mine.length > IDB_MAX_CACHED_CHATS) {
        mine.sort(function(a, b) { return (a.cachedAt || 0) - (b.cachedAt || 0); });
        var excess = mine.slice(0, mine.length - IDB_MAX_CACHED_CHATS);
        for (var i = 0; i < excess.length; i++) {
          try { store.delete(excess[i].key); } catch (_) {}
        }
      }
    };
  } catch (_) {}
}

async function loadSingleChatFromLocalCache(chatId) {
  var db = await openLocalCacheDb();
  if (!db || !chatId) return null;
  return new Promise(function(resolve) {
    try {
      var tx = db.transaction("chats", "readonly");
      var req = tx.objectStore("chats").get(cacheScopePrefix() + chatId);
      req.onsuccess = function() { resolve(req.result ? req.result.data : null); };
      req.onerror = function() { resolve(null); };
    } catch (_) {
      resolve(null);
    }
  });
}

async function deleteChatFromLocalCache(chatId) {
  var db = await openLocalCacheDb();
  if (!db || !chatId) return;
  try {
    var tx = db.transaction("chats", "readwrite");
    tx.objectStore("chats").delete(cacheScopePrefix() + chatId);
  } catch (_) {}
}

async function hydrateWorkspaceFromLocalCache() {
  var db = await openLocalCacheDb();
  if (!db) return;
  try {
    var idxRec = await new Promise(function(resolve) {
      var tx = db.transaction("meta", "readonly");
      var req = tx.objectStore("meta").get(cacheScopePrefix() + "index");
      req.onsuccess = function() { resolve(req.result || null); };
      req.onerror = function() { resolve(null); };
    });
    if (idxRec && Array.isArray(idxRec.chats) && idxRec.chats.length > 0 && state.chats.length === 0) {
      state.chats = idxRec.chats.map(function(c) {
        return {
          id: c.id, title: c.title, pinned: Boolean(c.pinned), folder: c.folder || "",
          memorySummary: c.memorySummary || "", memoryUptoTurn: Number(c.memoryUptoTurn) || 0,
          createdAt: c.createdAt, updatedAt: c.updatedAt, turns: [], loaded: false
        };
      });
      renderHistory();
      renderChat();
    }
  } catch (_) {}
}

async function init() {
  document.body.classList.add("view-chat");
  ensureApiKeyAccountsLoaded();
  injectStaticIcons();
  populateAuthLangSelect();
  setupSystemThemeListener();
  setupSidebarResizer();
  applySidebarState();
  applyUiScaleAndDensity();
  if (typeof applySurfaceStyle === "function") applySurfaceStyle();
  applyTheme();
  renderModeSelector();
  syncReasoningUI();
  syncUrlToggleUI();
  syncWebSearchUI();
  syncPreviewAutoUpdateUI();
  setupDragAndDrop();
  setupSplitResizer();
  setupPreviewConsoleListener();
  var pf = document.getElementById("previewFrame"); if (pf) pf.addEventListener("load", onPreviewFrameLoad);
  var csc = document.getElementById("chatScroll"); if (csc) csc.addEventListener("scroll", onChatScroll, { passive: true });
  setupSettingsDirtyTracking();
  setupEdgeSwipeSidebar();
  setupVisualViewportSync();
  setupCrossDeviceSyncAndLifecycle();
  registerPwa();
  if ("speechSynthesis" in window) {
    try {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = function() { try { window.speechSynthesis.getVoices(); } catch (_) {} };
    } catch (_) {}
  }
  applyLangSelection(state.lang, false);
  restoreCurrentChatDraft();
  await checkStatus();
  if (!state.serverStatus.authRequired || state.serverStatus.authenticated) {
    discoverLiveModels(false);
  }
  if (window.location.search.indexOf("new=1") !== -1) {
    createNewChat();
  }
  window.addEventListener("load", function() {
    if (state.view === "chat" && getActiveChat()) renderChat();
  });
  setInterval(function() { refreshUsageDisplays(); }, 60000);
}
/* Bootstrap init() is invoked at the end of v71-modules.js once all modules are loaded */
