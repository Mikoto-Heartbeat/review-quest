// オフライン対応: アプリ本体をキャッシュし、通信できなくても開けるようにする
const CACHE = "review-quest-v2";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png", "./zukan.css", "./zukan.js", "./help-ui.js", "./help-py.js", "./help-nw.js", "./help-se.js", "./help-we.js", "./help-ds.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  // 自分のファイルとGoogleフォントだけキャッシュ(AI照合などの外部通信はそのまま)
  const same = u.origin === location.origin;
  const font = u.host === "fonts.googleapis.com" || u.host === "fonts.gstatic.com";
  if (!same && !font) return;
  e.respondWith(
    fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); } return res; })
      .catch(() => caches.match(r).then(m => m || (r.mode === "navigate" ? caches.match("./index.html") : Response.error())))
  );
});
