// Offline support. Pages are fetched fresh when there is a connection, so updates arrive at once;
// the saved copy is used only when the network fails. Fonts are served from the saved copy first.
const CACHE = 'body-quests-14';
const FILES = ["./", "index.html", "quest-1.html", "quest-10.html", "quest-11.html", "quest-12.html", "quest-13.html", "quest-2.html", "quest-3.html", "quest-4.html", "quest-5.html", "quest-6.html", "quest-7.html", "quest-8.html", "quest-9.html", "review.html", "sources.html", "manifest.webmanifest", "css/site.css", "js/app.js", "js/avatar.js", "js/course.js", "js/engine.js", "js/home.js", "js/lesson.js", "js/quest-1-quiz.js", "js/quest-1.js", "js/quest-10-quiz.js", "js/quest-10.js", "js/quest-11-quiz.js", "js/quest-11.js", "js/quest-12-quiz.js", "js/quest-12.js", "js/quest-13-quiz.js", "js/quest-13.js", "js/quest-2-quiz.js", "js/quest-2.js", "js/quest-3-quiz.js", "js/quest-3.js", "js/quest-4-quiz.js", "js/quest-4.js", "js/quest-5-quiz.js", "js/quest-5.js", "js/quest-6-quiz.js", "js/quest-6.js", "js/quest-7-quiz.js", "js/quest-7.js", "js/quest-8-quiz.js", "js/quest-8.js", "js/quest-9-quiz.js", "js/quest-9.js", "js/review.js", "js/store.js", "img/adrenal.jpg", "img/chest.jpg", "img/ear.jpg", "img/gut.jpg", "img/heart.jpg", "img/icon-180.png", "img/icon-192.png", "img/icon-512.png", "img/kidney.jpg", "img/liver-pancreas.jpg", "img/lymph.jpg", "img/muscle-fiber.jpg", "img/muscle-fibers.jpg", "img/pituitary.jpg", "img/skin.jpg", "img/sweat-gland.jpg", "img/thyroid.jpg"];

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  const keep = res => { if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; };
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(keep)));
  } else if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(keep).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match('./'))));
  }
});
