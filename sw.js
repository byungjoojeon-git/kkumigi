// 인터넷 없이도 열리게 한다. 인터넷이 되면 늘 새것을 받고, 안 되면 저장해 둔 것을 쓴다.
const CACHE = "kkumigi-v1";
const CORE = [
  "./", "index.html", "css/app.css", "manifest.json", "items/catalog.js",
  "js/app.js", "js/util.js", "js/doll.js", "js/items.js", "js/state.js", "js/stage.js", "js/camera.js", "js/fit.js",
];

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).catch(() => {}));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true })),
  );
});
