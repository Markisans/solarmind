const CACHE_NAME = "solarmind-shell-v7.8.1";
const SHELL_ASSETS = [
  "/",
  "/index.html",
  "/css/base.css",
  "/css/desktop.css",
  "/css/mobile.css",
  "/app.js",
  "/js/ui-desktop.js",
  "/js/ui-mobile.js",
  "/js/code-studio.js",
  "/v71-modules.js",
  "/tts-worker.js",
  "/manifest.json",
  "/icon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME && !k.startsWith("solarmind-tts-packs-")).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;

  const isShell = req.mode === "navigate"
    || url.pathname === "/"
    || url.pathname === "/index.html"
    || url.pathname.startsWith("/css/")
    || url.pathname.startsWith("/js/")
    || url.pathname === "/app.js"
    || url.pathname === "/v71-modules.js"
    || url.pathname === "/manifest.json";

  event.respondWith(
    fetch(isShell ? new Request(req, { cache: "no-cache" }) : req)
      .then((resp) => {
        if (resp && resp.ok && resp.type === "basic") {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
        }
        return resp;
      })
      .catch(() =>
        caches.match(req, { ignoreSearch: true }).then((cached) => cached || caches.match("/index.html", { ignoreSearch: true }))
      )
  );
});
