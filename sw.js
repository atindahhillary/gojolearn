// Offline support: rural highlands and Borana have weak signal, so cache the whole site after the first visit.
// Bump VERSION on every deploy that changes files, so phones pick up the new copy.
const VERSION = 'gojo-v10';
const FILES = ['./', 'index.html', 'styles.css', 'games.css', 'lang.js', 'data.js', 'sound.js', 'art.js', 'games.js', 'labs.js', '3d/three.module.min.js', '3d/cast3d.js', '3d/labs3d.js', 'app.js', 'manifest.webmanifest', 'fonts.css', 'fonts/NotoSansEthiopic-var.woff2', 'fonts/Inter-latin-400.woff2', 'fonts/Inter-latin-ext-400.woff2', 'fonts/PatrickHandSC-latin-400.woff2', 'fonts/PatrickHandSC-latin-ext-400.woff2', 'icon.svg', 'icon-192.png', 'icon-512.png', 'icon-maskable.png', ...['assets/av-boy.webp', 'assets/av-girl.webp', 'assets/av-koko.webp', 'assets/av-mama.webp', 'assets/av-man.webp', 'assets/av-ruth.webp', 'assets/basket-bean.webp', 'assets/basket-maize.webp', 'assets/basket-stone.webp', 'assets/bg-acacia.webp', 'assets/bg-cloud.webp', 'assets/bg-hills.webp', 'assets/bg-icons.svg', 'assets/bg-sun-far.webp', 'assets/bg-sun-mid.webp', 'assets/bg-sun-near.webp', 'assets/bundle.webp', 'assets/cow-black.webp', 'assets/cow-brown.webp', 'assets/cow-grey.webp', 'assets/cow-red.webp', 'assets/cow-white.webp', 'assets/dance-boy.webp', 'assets/dance-girl.webp', 'assets/drum-H.webp', 'assets/drum-L.webp', 'assets/hero-family.webp', 'assets/hero3d.webp', 'assets/hv-bean.webp', 'assets/hv-maize.webp', 'assets/hv-stone.webp', 'assets/ic-ibex.webp', 'assets/ic-injera.webp', 'assets/ic-jebena.webp', 'assets/ic-lalibela.webp', 'assets/ic-mesob.webp', 'assets/ic-poker.webp', 'assets/ic-simien.webp', 'assets/ic-stele.webp', 'assets/lab-back.webp', 'assets/lab-board.webp', 'assets/lab-car.webp', 'assets/lab-hut.webp', 'assets/lab-jerry.webp', 'assets/lab-pen.webp', 'assets/lab-pulley.webp', 'assets/lab-stone.webp', 'assets/lab-tree.webp', 'assets/lab-well.webp', 'assets/pic-acacia.webp', 'assets/pic-beads.webp', 'assets/pic-brick.webp', 'assets/pic-camel.webp', 'assets/pic-coffee.webp', 'assets/pic-coffeeplant.webp', 'assets/pic-coin.webp', 'assets/pic-cup.webp', 'assets/pic-enset.webp', 'assets/pic-fire.webp', 'assets/pic-gebeta.webp', 'assets/pic-goat.webp', 'assets/pic-hut.webp', 'assets/pic-mesob.webp', 'assets/pic-note10.webp', 'assets/pic-note5.webp', 'assets/pic-shuka.webp', 'assets/pic-sun.webp', 'assets/pic-teff.webp', 'assets/pic-tray.webp', 'assets/pic-tree.webp', 'assets/pic-water.webp', 'assets/stick.webp', 'assets/story-basket-pattern-1.webp', 'assets/story-basket-pattern-2.webp', 'assets/story-basket-pattern-3.webp', 'assets/story-basket-pattern-4.webp', 'assets/story-basket-pattern-5.webp', 'assets/story-gebeta-1.webp', 'assets/story-gebeta-2.webp', 'assets/story-gebeta-3.webp', 'assets/story-gebeta-4.webp', 'assets/story-gebeta-5.webp', 'assets/story-gebeta-6.webp', 'assets/story-lost-calf-1.webp', 'assets/story-lost-calf-2.webp', 'assets/story-lost-calf-3.webp', 'assets/story-lost-calf-4.webp', 'assets/story-lost-calf-5.webp', 'assets/story-lost-calf-6.webp', 'assets/story-teff-seed-1.webp', 'assets/story-teff-seed-2.webp', 'assets/story-teff-seed-3.webp', 'assets/story-teff-seed-4.webp', 'assets/story-teff-seed-5.webp', 'assets/story-teff-seed-6.webp', 'assets/tibo.webp', 'assets/tile-beads.webp', 'assets/tile-cattle.webp', 'assets/tile-code.webp', 'assets/tile-colour.webp', 'assets/tile-copy.webp', 'assets/tile-drum.webp', 'assets/tile-firewood.webp', 'assets/tile-harvest.webp', 'assets/tile-herd.webp', 'assets/tile-letters.webp', 'assets/tile-market.webp', 'assets/tile-milk.webp', 'assets/tile-silabi.webp']];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first (fresh content when there is signal), cache as the fallback. Fonts: cache first.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const font = /fonts\.(googleapis|gstatic)\.com/.test(req.url);
  if (!font && new URL(req.url).origin !== location.origin) return;
  if (font) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res; })));
    return;
  }
  e.respondWith(fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req).then(hit => hit || caches.match('index.html'))));
});
