// Smoke test: load the content files in a VM and render every scene/avatar/build without a DOM.
// Usage: node check.js .
const fs = require('fs'), vm = require('vm'); const doc = { documentElement: {}, querySelectorAll: () => [], addEventListener() {}, title: "" };
const ctx = { console, matchMedia: () => ({ matches: false }), window: {}, document: doc, localStorage: { getItem: () => null, setItem() {} } }; vm.createContext(ctx);
for (const f of ['lang.js', 'data.js', 'art.js', 'games.js', 'labs.js']) vm.runInContext(fs.readFileSync(process.argv[2] + '/' + f, 'utf8'), ctx);
console.log(vm.runInContext(`
for (const l of LABS) if (typeof l.mount !== 'function' || !l.cols.length || !l.local.length || !l.build.length || l.predict.length < 2) throw 'lab ' + l.id;
for (const a of ACTIVITIES) if (!buildSVG(a.demo).includes('<svg')) throw a.id;
for (const s of STORIES) { s.pages.forEach(p => p.s()); if (!ACT[s.act]) throw 'story act ' + s.id; }
for (const k in TILE_ART) TILE_ART[k]();
if (Object.keys(GAME_MOUNT).length !== 13) throw 'games';
avatarSVG({ kind: 'girl' }); lambSVG();
for (const m of MODULES) for (const q of m.quiz) if (q.a >= q.o.length) throw 'quiz';
const games = new Set(Object.keys(GAME_MOUNT));
for (const m of MISSIONS) { if (!games.has(m.game)) throw 'mission game ' + m.id; if (!m.steps.length) throw 'mission steps ' + m.id; }
for (const g of games) for (const w of Object.keys(SETTINGS)) if (MISSIONS.filter(m => m.game === g && (!m.where || m.where.includes(w))).length < 3) console.log('only ' + MISSIONS.filter(m => m.game === g && (!m.where || m.where.includes(w))).length + ' missions for ' + g + ' in ' + w);
for (const id of ['hands1', 'hands10']) if (!BADGES.find(b => b.id === id)) console.log('missing badge ' + id);
'all good: ' + ACTIVITIES.length + ' activities, ' + STORIES.length + ' stories, ' + MISSIONS.length + ' missions'`, ctx));
// Offline cache: every file sw.js lists must exist, or the service worker never installs.
{ const sw = fs.readFileSync(process.argv[2] + '/sw.js', 'utf8'), list = sw.slice(sw.indexOf('const FILES'), sw.indexOf(';', sw.indexOf('const FILES')));
  for (const [, f] of list.matchAll(/'([^']+)'/g)) if (f !== './' && !fs.existsSync(process.argv[2] + '/' + f)) console.log('sw.js lists missing file', f); }
// Text rules: no Enkaji names left, no en or em dashes.
const banned = /naserian|lemayian|kerri|sanau|sekenani|talek|\bmara\b|maasai|shuka|\bboma\b|enkang|shilling|kiswahili|kenya|six bricks|manyatta/i;
for (const f of ['index.html', 'lang.js', 'data.js', 'art.js', 'games.js', 'labs.js', 'app.js', 'manifest.webmanifest']) {
  fs.readFileSync(process.argv[2] + '/' + f, 'utf8').split('\n').forEach((l, i) => {
    if (/[\u2013\u2014]/.test(l)) console.log('dash', f + ':' + (i + 1));
    if (banned.test(l.replace(/\/\/.*$/, ''))) console.log('name', f + ':' + (i + 1), l.match(banned)[0]);
  });
}
