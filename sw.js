/* My Journal — app shell cache.
   Bump VERSION whenever index.html, the manifest or the icons change. */
const VERSION = "myjournal-v4";
const SCOPE = self.registration.scope;
const SHELL = [
  SCOPE,
  SCOPE + "index.html",
  SCOPE + "manifest.webmanifest",
  SCOPE + "icon-192.png",
  SCOPE + "icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(VERSION).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  // Let the browser handle Google Fonts and anything else off-origin.
  if (new URL(req.url).origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req).then(hit => {
      if (hit) return hit;
      return fetch(req)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(VERSION).then(cache => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(SCOPE + "index.html"));
    })
  );
});
