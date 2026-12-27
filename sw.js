// À chaque publication, changer ce numéro : les téléphones prendront la nouvelle version.
const V = "pas-a-patte-5";
const PH = "pas-a-patte-photos"; // photos déjà vues, gardées d'une version à l'autre
const FILES = ["./", "index.html", "style.css", "config.js", "data.js", "plan.js", "pics.js", "dog.js", "scenes.js", "store.js", "app.js",
  "manifest.webmanifest", "fonts/gabarito.woff2", "fonts/atkinson.woff2", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  // Le stockage est commun à toutes les apps du même domaine : ne supprimer que nos caches.
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("pas-a-patte-") && n !== V && n !== PH).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  if (u.pathname.includes("/dogs/")) return e.respondWith(caches.open(PH).then(c => c.match(e.request).then(r => r || fetch(e.request).then(n => { if (n.ok) c.put(e.request, n.clone()); return n; }))));
  e.respondWith(caches.open(V).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
