// Gojo Mana Play: router, progress, blended play and views. No build step; open index.html or deploy as static files.

const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = () => new Date().toLocaleDateString('sv'); // local YYYY-MM-DD; toISOString is UTC and flips the day early or late

// ---------- Progress (stays in this browser only) ----------
const DEF = { name: '', stars: 0, badges: [], days: [], played: {}, done: {}, count: {}, screen: {}, missions: {}, budget: 20 };
let S;
try { S = { ...DEF, ...JSON.parse(localStorage.getItem('gojo') || '{}') }; } catch { S = { ...DEF }; }
const save = () => { try { localStorage.setItem('gojo', JSON.stringify(S)); } catch {} };
if (S.lang) LANG = S.lang;
{ const old = 'many' + 'atta'; if (S.done[old]) { S.done['gojo-home'] = (S.done['gojo-home'] || 0) + S.done[old]; delete S.done[old]; } } // activity id renamed in v2

function streak() {
  let n = 0, d = new Date();
  while (S.days.includes(d.toLocaleDateString('sv'))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function markDay() { if (!S.days.includes(today())) S.days.push(today()); if (streak() >= 3) badge('streak3'); }
function star(n = 1, msg) {
  S.stars += n; markDay(); badge('first'); save();
  toast(msg || `+${n} ⭐ ${tr('wellDone')}`); confetti(); winDance(); updateLamb(); SND.play('yes');
}
// A 3D child does a short win dance in the corner (a flipbook strip from tools/studio3d.html), taking turns.
function winDance() {
  document.querySelector('.win-dance')?.remove();
  const who = (winDance.n = (winDance.n || 0) + 1) % 2 ? 'girl' : 'boy';
  const d = document.createElement('div'); d.className = 'win-dance'; d.setAttribute('aria-hidden', 'true');
  d.innerHTML = `<i style="background-image:url(assets/dance-${who}.webp)"></i>`;
  document.body.appendChild(d); setTimeout(() => d.classList.add('out'), 3900); setTimeout(() => d.remove(), 4400);
}
function badge(id) {
  if (S.badges.includes(id)) return;
  const b = BADGES.find(x => x.id === id); if (!b) return;
  S.badges.push(id); save();
  setTimeout(() => toast(`🏅 ${T(b.t)}!`), 1400);
}

// ---------- Levels and beads: earned on screen AND off screen ----------
// Every game has three levels. A level's bead needs LEVEL_GOAL wins on screen plus one hands-on
// mission for that game done for real (a grown-up taps "We did it"). Screen play alone never
// completes a level: the bead says the child took the idea into the home or the village.
const LEVEL_GOAL = 3;
const LEVELS = [
  { t: 'beginner', icon: '🌱', bead: '#ffffff' },
  { t: 'intermediate', icon: '🌿', bead: '#E53935' },
  { t: 'advanced', icon: '🌳', bead: '#1E88E5' },
];
const winsAt = (id, tier) => (S.tw || {})[id + tier] || 0;
const missionsFor = id => (S.missions || {})[id] || 0;
function tryLevelUp(id, tier) {
  S.tiers = S.tiers || {};
  if ((S.tiers[id] || 0) !== tier - 1 || winsAt(id, tier) < LEVEL_GOAL || missionsFor(id) < tier) return false;
  S.tiers[id] = tier; save();
  const L = LEVELS[tier - 1], g = GAMES.find(x => x.id === id);
  setTimeout(() => { toast(`📿 ${tr(L.t)} ✓ ${T(g.t)}`); confetti(); SND.play('cheer'); }, 1800);
  badge('collar1');
  if (GAMES.every(x => (S.tiers[x.id] || 0) >= 1)) badge('collarWhite');
  if (GAMES.every(x => (S.tiers[x.id] || 0) >= 3)) badge('collarAll');
  return true;
}
function levelWin(id, tier) {
  S.tw = S.tw || {};
  S.tw[id + tier] = (S.tw[id + tier] || 0) + 1; save();
  for (let t = 1; t <= 3; t++) tryLevelUp(id, t);
  // Enough screen wins at this level: send the child off screen to do it for real.
  if (S.tw[id + tier] === LEVEL_GOAL && missionsFor(id) < tier) setTimeout(() => showMission(id), 2200);
}
// A grown-up confirms a hands-on mission. It is worth more than any screen win.
function missionDone(gameId, missionId) {
  if ((S.mlog || []).some(x => x.m === missionId && x.d === today())) { toast(tr('missionDone')); return; }
  S.missions = S.missions || {}; S.missions[gameId] = (S.missions[gameId] || 0) + 1;
  S.mlog = S.mlog || []; S.mlog.push({ d: today(), g: gameId, m: missionId }); if (S.mlog.length > 300) S.mlog.shift();
  save(); star(3, `🌍 +3 ⭐ ${tr('missionDone')}`); badge('hands1');
  if ((S.mlog || []).length >= 10) badge('hands10');
  for (let t = 1; t <= 3; t++) tryLevelUp(gameId, t);
}
const beadCount = () => GAMES.reduce((n, g) => n + ((S.tiers || {})[g.id] || 0), 0);
// The child's collar: three beads per game (white, red, blue), grey until earned.
function beadCollar() {
  const beads = GAMES.flatMap(g => LEVELS.map((L, i) => ({ g, L, got: ((S.tiers || {})[g.id] || 0) > i })));
  const n = beads.length;
  return `<svg viewBox="0 0 400 210" class="bead-collar" role="img" aria-label="${beadCount()} / ${n}">
    <path d="M20 20 Q200 330 380 20" fill="none" stroke="#6d4c41" stroke-width="2"/>
    ${beads.map((b, i) => { const a = Math.PI * (i + .5) / n, x = 200 - Math.cos(a) * 180, y = 20 + Math.sin(a) * 170;
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${b.got ? 10 : 6.5}" fill="${b.got ? b.L.bead : '#f1e9dc'}" stroke="${b.got ? INK : '#c9bba6'}" stroke-width="${b.got ? 2.5 : 1}"><title>${esc(T(b.g.t))}: ${tr(b.L.t)}</title></circle>`; }).join('')}
  </svg>`;
}
function playedGame(id) { const d = today(); S.played[d] = [...new Set([...(S.played[d] || []), id])]; save(); }
function bump(key, need, badgeId) { S.count[key] = (S.count[key] || 0) + 1; if (S.count[key] >= need) badge(badgeId); save(); return S.count[key]; }

// ---------- Blended play: a daily screen budget ----------
// WHO (2019) advises no more than 1 hour of sedentary screen time a day for children aged 2-4, and says
// less is better. Gojo Mana Play is one part of a child's day, so its default is 20 minutes, which a
// grown-up can set to 10, 15, 20 or 30 on the Progress page. Only time on a game, story or lab counts,
// and only while the page is on screen. When the minutes are used up, the screen offers hands-on
// missions instead. A grown-up can add 5 more minutes once a day by pressing and holding a button.
const BUDGETS = [10, 15, 20, 30];
const SCREEN_ROUTES = ['game', 'story', 'lab'];
const screenSecs = (d = today()) => (S.screen || {})[d] || 0;
const screenLeft = () => Math.max(0, (S.budget || 20) * 60 + ((S.extra || {})[today()] || 0) - screenSecs());
const onScreenRoute = () => { const r = location.hash.split('/')[1] || ''; return SCREEN_ROUTES.includes(r) && !(r === 'lab' && V.lab && V.lab.mode === 'offline'); };
let moveNudgeAt = 0;
setInterval(() => {
  if (document.hidden) { moveNudgeAt = 0; return; }
  if (!onScreenRoute()) return;
  if (screenLeft() <= 0) { screenBreak(); return; }
  S.screen = S.screen || {}; S.screen[today()] = screenSecs() + 5;
  // Keep only two weeks of minutes.
  const keys = Object.keys(S.screen).sort(); while (keys.length > 14) delete S.screen[keys.shift()];
  save();
  moveNudgeAt += 5;
  if (screenLeft() <= 0) { moveNudgeAt = 0; screenBreak(); return; }
  // Every 7 minutes in a row on screen: stand up and move for a moment.
  if (moveNudgeAt >= 420) { moveNudgeAt = 0; moveBreak(); }
  const m = $('#screenMeter'); if (m) m.outerHTML = screenMeter();
}, 5000);
const screenMeter = () => { const left = Math.ceil(screenLeft() / 60), all = (S.budget || 20);
  return `<div id="screenMeter" class="screen-meter" role="status" title="${esc(tr('screenLeft'))}"><span>📱 ${tf('minsLeft', { n: left })}</span><i style="--p:${Math.min(100, 100 * left / all)}%"></i></div>`; };
function grownUpHold(h, ms, done) {
  const down = new Set(); let t;
  const stop = e => { if (e) down.delete(e.pointerId); clearTimeout(t); t = null; h.classList.remove('holding'); };
  h.addEventListener('pointerdown', e => { e.preventDefault(); down.add(e.pointerId);
    if (e.pointerType === 'touch' && down.size < 2) return;
    if (t) return; h.classList.add('holding'); t = setTimeout(() => { stop(); done(); }, ms); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => h.addEventListener(ev, stop));
  h.addEventListener('contextmenu', e => e.preventDefault());
}
// The overlay used for breaks and missions: one at a time.
function overlay(html, after) {
  $('#ovl')?.remove();
  const o = document.createElement('div'); o.id = 'ovl'; o.className = 'ovl'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true');
  o.innerHTML = `<div class="ovl-card">${html}</div>`; document.body.appendChild(o);
  o.querySelector('[data-ovl-close]')?.addEventListener('click', () => o.remove());
  after && after(o); o.querySelector('button')?.focus();
  return o;
}
function moveBreak() {
  const m = MOVES[Math.floor(Math.random() * MOVES.length)];
  const o = overlay(`<div class="ovl-big">🤸🏾</div><h2>${tr('moveTitle')}</h2><p class="ovl-p">${T(m)}</p><button class="btn big" data-ovl-close disabled>${tr('moveDone')}</button>`);
  setTimeout(() => { const b = o.querySelector('[data-ovl-close]'); if (b) { b.disabled = false; b.focus(); } }, 10000);
  stopSpeech(); SND.play('bell'); sayLine(m);
}
function screenBreak() {
  if ($('#ovl.break')) return;
  stopSpeech(); SND.music(false);
  const last = (S.played[today()] || []).slice(-1)[0];
  const o = overlay(`<div class="ovl-big">🌍</div><h2>${tr('breakTitle')}</h2><p class="ovl-p">${tr('breakText')}</p>
    <div class="ovl-missions">${missionPicks(last, 3).map(missionChip).join('')}</div>
    <div class="row center" style="margin-top:12px"><a class="btn" href="#/missions">${tr('allMissions')}</a>
    ${(S.extraUsed || '') === today() ? '' : `<button class="btn alt hold" data-hold>${tr('holdMore')}</button>`}</div>`, o => {
    const h = o.querySelector('[data-hold]'); if (!h) return;
    grownUpHold(h, 3000, () => { S.extra = { [today()]: 300 }; S.extraUsed = today(); save(); o.remove(); toast(tr('moreAdded')); });
  });
  o.classList.add('break');
  o.querySelectorAll('a').forEach(a => a.addEventListener('click', () => o.remove()));
}
// Missions: hands-on things to do at home or in the village, linked to each game.
const missionPicks = (gameId, n = 3) => {
  const set = S.setting || 'all', fit = m => set === 'all' || !m.where || m.where.includes(set);
  const mine = MISSIONS.filter(m => m.game === gameId && fit(m)), rest = MISSIONS.filter(m => m.game !== gameId && fit(m));
  return [...mine, ...rest.sort(() => Math.random() - .5)].slice(0, n);
};
const missionChip = m => `<a class="mission-chip" href="#/mission/${m.id}"><span class="mc-ico">${m.icon}</span><span><b>${esc(T(m.t))}</b><small>${esc(T(WITH[m.with] || ''))}</small></span></a>`;
function showMission(gameId) {
  const picks = missionPicks(gameId, 2);
  overlay(`<div class="ovl-big">🧺</div><h2>${tr('nowForReal')}</h2><p class="ovl-p">${tr('nowForRealText')}</p>
    <div class="ovl-missions">${picks.map(missionChip).join('')}</div>
    <button class="btn alt" data-ovl-close>${tr('later')}</button>`, o => o.querySelectorAll('a').forEach(a => a.addEventListener('click', () => o.remove())));
}

let tt;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('show'), 2600); }
function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < 24; i++) {
    const c = document.createElement('i'); c.className = 'confetti';
    c.style.left = Math.random() * 100 + 'vw'; c.style.background = BRICKS[i % 6].hex; c.style.animationDelay = Math.random() * .4 + 's';
    document.body.appendChild(c); setTimeout(() => c.remove(), 2200);
  }
}

// ---------- Voice ----------
// English is read aloud by the phone. Amharic and Afaan Oromoo are shown as text: phones have no good
// voice for them yet (docs/BRIEF.md). Where Mama has recorded a word in her own voice, that plays instead.
// speak() accepts a plain string or an { en, am, om } object.
function speak(text, lang = 'en', onend) {
  if (text && typeof text === 'object') text = text.en || '';
  const silent = () => { if (onend) setTimeout(onend, Math.min(4500, 900 + String(text).length * 45)); };
  if (!SND.on || LANG !== 'en' || lang !== 'en' || !text) { silent(); return; }
  stopSpeech(); // one voice at a time
  if (window.EnkajiApp) { // Android app: native TextToSpeech (Android WebView has no Web Speech API)
    const id = 'u' + (++speak.n); speak.cb[id] = onend;
    if (!EnkajiApp.speak(text, 'en', id)) { delete speak.cb[id]; silent(); }
    return;
  }
  const v = window.speechSynthesis && VOICE.pick('en');
  if (!v) { silent(); return; }
  const u = new SpeechSynthesisUtterance(text);
  u.voice = v; u.lang = v.lang; u.rate = .88; u.pitch = 1.05;
  if (onend) { u.onend = onend; u.onerror = onend; }
  speechSynthesis.speak(u);
}
speak.n = 0; speak.cb = {};
window.__ttsDone = id => { const f = speak.cb[id]; delete speak.cb[id]; f && f(); };
// hush(): a tap on any Listen button cancels whatever the game was saying, so the two never overlap.
const hush = () => { if (typeof talk === 'function') talk.id = (talk.id || 0) + 1; stopSpeech(); };
// ---------- Recorded voices: words and whole lines, in each language ----------
// No phone speaks Amharic or Afaan Oromoo well, so grown-ups record the app's lines in their own voice,
// in Afaan Oromoo, Amharic or English. Recordings stay on this phone (IndexedDB) and play instead of
// silence (Amharic, Afaan Oromoo) or the phone voice (English). Words use keys like "am-n3"; whole lines
// use a key made from the language and the line's text, so the same line in another language is separate.
const recKey = k => `${LANG}-${k}`;
const plain = t => String(t || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const hashStr = t => { let h = 5381; for (const c of t) h = ((h * 33) ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
const lineKey = (text, lang = LANG) => `${lang}-L${hashStr(plain(text))}`;
function sayWord(k) { hush(); REC.play(recKey(k)).then(a => { if (!a && LANG === 'en' && WORDS[k]) speak(WORDS[k].en); }); }
document.addEventListener('click', e => { const b = e.target.closest('[data-word]'); if (b) sayWord(b.dataset.word); });
// Say one line (a string or { en, am, om }) in the reader's language: a recording if there is one,
// else the English phone voice in English mode, else a pause long enough to read it.
function sayLine(line, onend) {
  const text = plain(T(line));
  REC.play(lineKey(text)).then(a => {
    if (a) { a.onended = a.onerror = () => onend && onend(); return; }
    speak(LANG === 'en' ? text : '', 'en', onend);
    if (LANG !== 'en' && onend) setTimeout(onend, Math.min(6000, 1200 + text.length * 60));
  });
}
// Listen button: plays the recorded line, or the English voice. Hidden when there is nothing to play.
const listenBtn = (text, lang = 'en', label) => { const t = plain(T(text)); return LANG !== 'en' && !REC.has(lineKey(t)) ? '' : `<button class="listen" data-say="${esc(t)}">${label || '🔊 ' + tr('listen')}</button>`; };
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) { hush(); sayLine(b.dataset.say); } });
// 🎙️ button for grown-ups: tap to record this line in the current language, tap again to stop.
const REC_ROUTES = ['voice', 'mission', 'mothers', 'story'];
const recBtn = text => { const t = plain(T(text)); if (!t || !navigator.mediaDevices || window.noMic || !REC_ROUTES.includes(location.hash.split('/')[1] || '')) return '';
  return `<button class="listen rec ${REC.has(lineKey(t)) ? 'has' : ''}" data-recline="${esc(t)}" aria-label="${esc(tr('recordLine'))}" title="${esc(tr('recordLine'))}">🎙️</button>`; };
let recCtl = null;
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-recline]'); if (!b) return;
  e.stopPropagation();
  if (recCtl) { recCtl.stop && recCtl.stop(); return; } // second tap stops
  const t = b.dataset.recline, k = lineKey(t); hush(); recCtl = {};
  b.classList.add('recording'); b.textContent = '⏺️'; toast(tr('recNow'));
  try {
    await REC.record(k, Math.min(20000, 3000 + t.length * 120), recCtl);
    b.classList.add('has'); toast(tr('recSaved')); REC.play(k);
    S.recs = (S.recs || 0) + 1; save(); if (S.recs >= 3) badge('voice');
  } catch (err) { micError(err); }
  recCtl = null; b.classList.remove('recording'); b.textContent = '🎙️';
});

// ---------- Shared bits ----------
const tile = g => `<a class="tile" href="#/game/${g.id}"><div class="art" style="background:var(--${g.k})">${TILE_ART[g.id]()}<span class="tile-beads">${LEVELS.map((L, i) => `<i style="--bc:${L.bead}" class="${((S.tiers || {})[g.id] || 0) > i ? 'got' : ''}"></i>`).join('')}</span></div><div class="tb"><h3>${esc(T(g.t))}</h3><span class="play" style="background:${g.c}">${tr('play')}</span></div></a>`;
const dot = k => `<span class="dot" style="--c:var(--${k})" aria-hidden="true"></span>`;
const pill = (c, text) => `<span class="pill tint" style="--pc:${c};background:${c}26">${text}</span>`;
const actCard = a => `<a class="card act" href="#/activity/${a.id}">${S.done[a.id] ? '<span class="done" title="Done">✅</span>' : ''}${buildSVG(a.demo, { u: 14 })}
  <div class="row">${pill(DOMAINS[a.dom].c, DOMAINS[a.dom].icon + ' ' + DOMAINS[a.dom].t)}<span class="pill">${a.mins} min</span></div>
  <h3>${a.t}</h3><p class="small mute" style="margin:0">${AGES[a.age]}</p></a>`;
const storyCover = s => s.pages[0].s();
function updateLamb() { $('#sideLamb').innerHTML = lambSVG('bounce'); }

// ---------- Views ----------
const V = {};
// Content fields may be plain strings or { en, am, om }; lists of either.
const TL = a => (a || []).map(T);
const nameOf = k => (LANGS.find(l => l.k === k) || {}).name || '';
// Activity cards (fields read through T()).
const actTile = a => `<a class="card act" href="#/activity/${a.id}">${S.done[a.id] ? `<span class="done" title="${esc(tr('done'))}">✅</span>` : ''}${buildSVG(a.demo, { u: 14 })}
  <div class="row">${pill(DOMAINS[a.dom].c, DOMAINS[a.dom].icon + ' ' + esc(T(DOMAINS[a.dom].t)))}<span class="pill">${tf('mins', { n: a.mins })}</span></div>
  <h3>${esc(T(a.t))}</h3><p class="small mute" style="margin:0">${esc(T(AGES[a.age]))}</p></a>`;
const missionCount = id => (S.mlog || []).filter(x => x.m === id).length;
// Places: the four SETTINGS plus "a bit of everything".
const placeName = k => k === 'all' ? tr('placeAll') : T((SETTINGS[k] || {}).t);
const placeIcon = k => k === 'all' ? '🌍' : (SETTINGS[k] || {}).icon || '';
const placeChips = (cur, attr) => `<div class="chips" role="group" aria-label="${esc(tr('pickPlace'))}">${[...Object.keys(SETTINGS), 'all'].map(k =>
  `<button class="chip big-chip" ${attr}="${k}" aria-pressed="${cur === k}">${placeIcon(k)} ${esc(placeName(k))}</button>`).join('')}</div>`;
// Choosing a place (welcome page or Progress page) also marks the welcome as seen.
document.addEventListener('click', e => {
  const b = e.target.closest('[data-setting]'); if (!b) return;
  const first = !S.seen; S.setting = b.dataset.setting; S.seen = true; save();
  toast(`${placeIcon(S.setting)} ${placeName(S.setting)}`); render();
  if (first) setTimeout(() => document.getElementById('blend')?.scrollIntoView({ behavior: 'smooth' }), 80);
});

// Daily screen budget chips. A change needs a 3-second press and hold, like the hold button in screenBreak,
// so a child tapping around cannot give themselves more time.
const budgetChips = () => `<div class="chips" role="group" aria-label="${esc(tr('budgetT'))}">${BUDGETS.map(b => `<button class="chip big-chip hold" data-budget="${b}" aria-pressed="${(S.budget || 20) === b}">${tf('mins', { n: b })}</button>`).join('')}</div><p class="small mute" style="margin:6px 0 0">✋ ${tr('holdBudget')}</p>`;
function bindBudget() {
  document.querySelectorAll('[data-budget]').forEach(h => {
    let t; const start = e => { e.preventDefault(); h.classList.add('holding'); t = setTimeout(() => { S.budget = +h.dataset.budget; save(); toast(`📱 ${tf('mins', { n: S.budget })}`); render(); }, 3000); };
    const stop = () => { clearTimeout(t); h.classList.remove('holding'); };
    h.addEventListener('pointerdown', start); ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => h.addEventListener(ev, stop));
    h.addEventListener('click', () => { if (!h.classList.contains('holding')) toast(tr('holdBudget')); });
  });
}
// A card that links to the Gojo kit page: how to make the kit from free things at home.
const kitLink = (t, p) => `<a class="card row" href="#/bricks" style="gap:14px;align-items:center;text-decoration:none;margin:14px 0"><span style="font-size:2.6rem" aria-hidden="true">🧺</span><div style="flex:1"><h2 style="margin:0">${tr(t)}</h2><p class="mute" style="margin:4px 0 0">${tr(p)}</p></div><span class="btn">${tr('open')} →</span></a>`;

// ---------- Landing page: the first screen for new visitors ----------
// The offline Android app, rebuilt by GitHub Actions on every push.
// Iconic Ethiopia, rendered in 3D by tools/studio3d.html (renderIcons).
const ORIGINS = [['stele', 'icStele'], ['lalibela', 'icLalibela'], ['simien', 'icSimien'], ['jebena', 'icJebena'], ['ibex', 'icIbex'], ['poker', 'icPoker'], ['injera', 'icInjera'], ['mesob', 'icMesob']];
const STAMP_COLS = ['orange', 'sky', 'olive', 'rust', 'blue', 'red', 'yellow', 'green'];
const APK_URL = 'https://github.com/atindahhillary/gojolearn/releases/download/app-latest/gojolearn.apk';
V.welcome = () => {
  // First visit: nothing else until the family picks a language. The heading shows all three at once.
  if (!LANG) return `<section class="card center" style="max-width:760px;margin:24px auto;padding:28px">${lambSVG()}
    <h1>${LANGS.map(l => `<span lang="${l.k}" style="display:block">${esc(UI.chooseLang[l.k])}</span>`).join('')}</h1>${langBar('big')}</section>`;
  const hero = `<img class="hero3d" src="assets/hero-family.webp" width="880" height="620" alt="${esc(tr('heroAlt'))}" decoding="async">`;
  const who = [
    ['girl', '#e1f5fe', 'forKids', 'forKidsP', '#/games', 'playNow'],
    ['mama', '#ffe9d6', 'forMama', 'forMamaP', '#/mothers', 'startMama'],
    ['man', '#e3f2fd', 'forFac', 'forFacP', '#/training', 'openTraining'],
  ];
  const peek = ['cattle', 'milk', 'copy'].map(id => GAMES.find(g => g.id === id)).filter(Boolean), s0 = STORIES[0];
  const ctas = `<div class="l-ctas"><a class="btn big" href="#/home">▶ ${tr('startPlay')}</a><a class="btn big alt" href="#/mothers">👩🏾 ${tr('imMama')}</a><a class="btn big alt" href="#/training">🎓 ${tr('imFac')}</a></div>`;
  return `<div class="landing">
  <section class="l-hero l-sunset">${bgSunset()}
    <div class="l-copy">
      <div class="l-tag">Akkam! · ሰላም! · Hello!</div>
      <h1>${tr('welcomeTitle')}</h1>
      <p class="l-sub">${tr('welcomeSub')}</p>
      <div style="margin:12px 0">${langBar('big')}</div>
      ${ctas}
      <div class="row" style="margin-top:14px"><button class="listen install-chip" data-install>📲 ${tr('install')}</button><a class="listen apk-chip" data-apk href="${APK_URL}">🤖 ${tr('apk')}</a>${listenBtn(UI.welcomeSub)}</div>
    </div>
    <div class="l-art">${hero}</div>
  </section>

  <section class="card" style="margin-top:18px"><h2 style="margin-top:0">${tr('pickPlace')}</h2><p class="mute">${tr('pickPlaceSub')}</p>${placeChips(S.setting || '', 'data-setting')}<h3>📱 ${tr('budgetT')}</h3><p class="small mute" style="margin-top:0">${tr('budgetP')}</p>${budgetChips()}</section>

  <div class="sec" id="blend"><h2>${dot('g')}${tr('blendTitle')}</h2></div>
  <section class="grid g3">${[['📱', 'blend1T', 'blend1P'], ['⏳', 'blend2T', 'blend2P'], ['🌍', 'blend3T', 'blend3P']].map(([i, t, p]) =>
    `<div class="card"><div style="font-size:2.4rem" aria-hidden="true">${i}</div><h3>${tr(t)}</h3><p style="margin:0">${tr(p)}</p></div>`).join('')}</section>
  <p class="small mute">${tr('whoSource')}</p>

  <section class="l-stats">${[[ACTIVITIES.length, 'statActs'], [GAMES.length, 'statGames'], [STORIES.length, 'statStories'], [MISSIONS.length, 'statMissions'], [3, 'statLangs'], ['📶', 'statOffline']].map(([n, t]) => `<div><b>${n}</b><span>${tr(t)}</span></div>`).join('')}</section>

  <div class="sec"><h2>${dot('r')}${tr('forEveryone')}</h2></div>
  <section class="grid g3">${who.map(([k, bg, t, p, href, cta]) => `<a class="card l-who" href="${href}">${AV(k, tr(t), bg)}<h3>${tr(t)}</h3><p class="mute">${tr(p)}</p><span class="btn">${tr(cta)} →</span></a>`).join('')}</section>

  <div class="sec"><h2>${dot('o')}${tr('threeSteps')}</h2></div>
  <section class="grid g3 l-steps">
    ${[['r', '1', 'step1T', 'step1P'], ['g', '2', 'step2T', 'step2P'], ['b', '3', 'step3T', 'step3P']]
      .map(([k, n, t, p]) => `<div class="card"><div class="l-num" style="--c:var(--${k})">${n}</div><h3>${tr(t)}</h3><p class="mute" style="margin:0">${tr(p)}</p></div>`).join('')}
  </section>

  <div class="sec"><h2>${dot('y')}🧺 ${tr('kitHowMake')}</h2><a href="#/bricks">${tr('viewAll')} →</a></div>
  <p class="mute" style="max-width:760px;margin-top:-6px">${tr('kitIntro')}</p>
  <section class="grid g2">${KIT.map(([i, t, p]) => `<a class="card" href="#/bricks" style="text-decoration:none"><div style="font-size:2.4rem" aria-hidden="true">${i}</div><h3>${tr(t)}</h3><p class="mute small" style="margin:0">${tr(p)}</p></a>`).join('')}</section>

  <div class="sec"><h2>${dot('b')}${tr('originsT')}</h2></div>
  <p class="mute" style="max-width:760px;margin-top:-6px">${tr('originsP')}</p>
  <section class="stamps">${ORIGINS.map(([k, t], i) => `<figure class="stamp" style="--sc:var(--e-${STAMP_COLS[i % STAMP_COLS.length]})"><img src="assets/ic-${k}.webp" alt="" loading="lazy" decoding="async"><figcaption>${tr(t)}</figcaption></figure>`).join('')}</section>

  <div class="sec"><h2>${dot('g')}${tr('peek')}</h2><a href="#/games">${tr('allGames')}</a></div>
  <section class="grid g5">${peek.map(tile).join('')}${s0 ? `<a class="tile" href="#/story/${s0.id}"><div class="cover" aria-hidden="true">${storyCover(s0)}</div><div class="tb"><h3>${esc(T(s0.t))}</h3><span class="play" style="background:${s0.cover}">▶ ${tr('watch')}</span></div></a>` : ''}</section>

  <section class="card l-quote">${lambSVG()}<div><p class="l-q">${tr('quote')}</p>
    <div class="row"><a class="btn alt" href="#/guide">📝 ${tr('makeGuide')} →</a></div></div></section>

  <section class="l-final"><h2>${tr('finalT')}</h2><p>${tr('finalP')}</p>
    <div class="l-ctas"><button class="btn big install-big" data-install>📲 ${tr('install')}</button><a class="btn big install-big" data-apk href="${APK_URL}">🤖 ${tr('apkLong')}</a></div>${ctas}</section>
  </div>`;
};
V.welcome.after = () => { document.querySelectorAll('.l-ctas a').forEach(a => a.addEventListener('click', () => { S.seen = true; save(); })); bindBudget(); };

V.home = () => {
  const d = today(), pick = ACTIVITIES[new Date().getDate() % ACTIVITIES.length];
  const last = (S.played[d] || []).slice(-1)[0] || ((S.mlog || []).slice(-1)[0] || {}).g;
  const set = S.setting || 'all', fit = x => set === 'all' || !x.where || x.where.includes(set);
  let base = MISSIONS.filter(x => x.game === last && fit(x)); if (!base.length) base = MISSIONS.filter(fit);
  const open = base.filter(x => !missionCount(x.id)), pool = open.length ? open : base;
  const m = pool.length ? pool[new Date().getDate() % pool.length] : null;
  // Goal: one short screen game AND one thing done for real (a mission or a kit challenge).
  const g1 = (S.played[d] || []).length > 0, g2 = (S.mlog || []).some(x => x.d === d) || (S.doneOn || {})[d] > 0, gn = g1 + g2;
  const role = (r, href, av, t) => `<a class="card role ${S.role === r ? 'on' : ''}" href="${href}" data-role="${r}">${av}<b>${tr(t)}</b>${listenBtn(UI[t], 'en', '🔊')}</a>`;
  return `
  <div class="row" style="justify-content:space-between;margin-bottom:10px">${screenMeter()}<a class="small" href="#/progress">⚙️ ${tr('setBudget')}</a></div>
  <section class="who"><h2>${tr('whoPhone')}</h2>
    <div class="roles">
      ${role('child', '#/games', AV('girl', tr('aChild'), '#e1f5fe'), 'aChild')}
      ${role('mama', '#/mothers', AV('mama', tr('mamaName'), '#ffe9d6'), 'mamaName')}
      ${role('leader', '#/training', AV('man', tr('facilitator'), '#e3f2fd'), 'facilitator')}
    </div></section>
  <section class="hello"><div style="flex:1"><div class="tag">Akkam! · ሰላም! · Hello!</div>
    <div class="name">${tr('letsPlayLearn')}</div>
    <div style="font-weight:600">${tr('helloSub')}</div></div>
    ${AV('girl', 'Selam', '#fff3e0')}<div class="hero-band"></div></section>
  ${m ? `<div class="sec"><h2>${dot('g')}🌍 ${tr('todayMission')}</h2><a href="#/missions">${tr('allMissions')} →</a></div>
  <a class="card act" href="#/mission/${m.id}" style="display:flex;gap:16px;align-items:center"><span style="font-size:3.4rem;line-height:1" aria-hidden="true">${m.icon}</span><div><h2 style="margin:0">${esc(T(m.t))}</h2><p class="mute" style="margin:4px 0 8px">⏱ ${tf('mins', { n: m.mins })} · 🤝 ${esc(T(WITH[m.with]))}</p><span class="btn">${tr('seeMission')} →</span></div></a>` : ''}
  <div class="stats">
    <a class="card stat" href="#/progress" style="--c:var(--y)"><span class="ic">⭐</span><div><span>${tr('stars')}</span><b>${S.stars}</b></div></a>
    <a class="card stat" href="#/progress" style="--c:var(--o)"><span class="ic">🔥</span><div><span>${tr('dayStreak')}</span><b>${streak()}</b></div></a>
    <a class="card stat" href="#/missions" style="--c:var(--g)"><span class="ic">🌍</span><div><span>${tr('missionsDone')}</span><b>${(S.mlog || []).length}</b></div></a>
  </div>
  <div class="sec"><h2>${dot('o')}${tr('games')}</h2><a href="#/games">${tr('viewAll')} →</a></div>
  <div class="grid g5">${GAMES.filter(g => !g.mama).map(tile).join('')}</div>
  <div class="grid g2" style="margin-top:16px">
    <div class="card goal"><h3>${tr('todayGoal')}</h3><div class="row" style="justify-content:space-between"><span>${g1 ? '✅' : '⬜'} ${tr('goalGame')} &nbsp; ${g2 ? '✅' : '⬜'} ${tr('goalReal')}</span><b style="color:var(--brand)">${gn} / 2</b></div><div class="bar" role="img" aria-label="${gn} / 2"><i style="width:${gn * 50}%"></i></div></div>
    <div class="card keep">${lambSVG()}<div><h3>${tr('keepGoing')}</h3><p style="margin:0">${tr(gn >= 2 ? 'goalDone' : 'goalTodo')}</p></div></div>
  </div>
  <div class="sec"><h2>${dot('b')}📖 ${tr('stories')}</h2><a href="#/stories">${tr('viewAll')} →</a></div>
  <div class="grid g3">${STORIES.slice(0, 3).map(storyTile).join('')}</div>
  ${pick ? `<div class="sec"><h2>${dot('g')}🧺 ${tr('todayKit')}</h2><a href="#/activities">${tr('viewAll')} →</a></div>
  <a class="card act" href="#/activity/${pick.id}" style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:16px;align-items:center">${buildSVG(pick.demo, { u: 16, anim: true })}<div><span class="pill">${DOMAINS[pick.dom].icon} ${esc(T(DOMAINS[pick.dom].t))}</span><h2 style="margin-top:8px">${esc(T(pick.t))}</h2><p class="mute">${esc(T((pick.steps || [])[0]))}</p><span class="btn">${tr('letsPlay')} →</span></div></a>` : ''}
  <div class="sec"><h2>${dot('b')}${tr('moreExplore')}</h2></div>
  <div class="grid g2">
    ${[['#/bricks', '🧺', 'whatKit', 'whatKitP'], ['#/labs', '🔬', 'labs', 'labsP'], ['#/mothers', '👩🏾', 'mothers', 'mamaEntryP'], ['#/guide', '📝', 'guide', 'guideP']]
      .map(([h, i, t, p]) => `<a class="card entry" href="${h}"><span class="em" aria-hidden="true">${i}</span><div><h3>${tr(t)}</h3><p class="mute small" style="margin:0">${tr(p)}</p></div></a>`).join('')}
  </div>`;
};
V.home.after = () => document.querySelectorAll('[data-role]').forEach(a => a.addEventListener('click', e => { if (e.target.closest('[data-say]')) { e.preventDefault(); return; } S.role = a.dataset.role; save(); }));

// ---------- Missions: hands-on play at home and in the village ----------
V.missions = gameId => {
  const f = V.missions.f, place = f.place || S.setting || 'all';
  const fit = m => place === 'all' || !m.where || m.where.includes(place);
  const list = MISSIONS.filter(m => fit(m) && (!gameId || m.game === gameId));
  const g = gameId && GAMES.find(x => x.id === gameId);
  const groups = f.by === 'with' && !g ? Object.keys(WITH).map(k => [T(WITH[k]), list.filter(m => m.with === k)])
    : GAMES.map(x => [T(x.t), list.filter(m => m.game === x.id)]);
  const card = m => { const n = missionCount(m.id);
    return `<a class="mission-chip" href="#/mission/${m.id}"><span class="mc-ico" aria-hidden="true">${m.icon}</span><span style="flex:1"><b>${esc(T(m.t))}</b><small>⏱ ${tf('mins', { n: m.mins })} · ${esc(T(WITH[m.with]))}</small></span>${n ? `<span class="pill" title="${esc(tf('doneTimes', { n }))}">✅ ${n}</span>` : ''}</a>`; };
  const chip = (k, v, label, cur) => `<button class="chip" data-mf="${k}" data-v="${v}" aria-pressed="${cur === v}">${label}</button>`;
  return `${g ? `<a href="#/game/${g.id}" class="mute">← ${esc(T(g.t))}</a>` : ''}
  <h1 style="margin-top:10px">🌍 ${tr('missions')}${g ? ': ' + esc(T(g.t)) : ''}</h1>
  <p class="mute" style="max-width:760px">${tr('missionsIntro')}</p>
  <div class="card row" style="gap:12px;margin-bottom:12px"><b style="font-size:2rem">${(S.mlog || []).length}</b><span>${tr('missionsDoneLong')}</span></div>
  <h2 class="small" style="margin:8px 0 4px">${tr('wherePlay')}</h2>
  <div class="chips" role="group" aria-label="${esc(tr('wherePlay'))}">${[...Object.keys(SETTINGS), 'all'].map(k => chip('place', k, placeIcon(k) + ' ' + esc(placeName(k)), place)).join('')}</div>
  ${g ? `<a class="btn alt" href="#/missions">${tr('allMissions')}</a>` : `<div class="chips" role="group" aria-label="${esc(tr('groupBy'))}">${chip('by', 'game', '🎮 ' + tr('byGame'), f.by)}${chip('by', 'with', '🤝 ' + tr('byWith'), f.by)}</div>`}
  ${groups.filter(([, l]) => l.length).map(([h, l]) => `<div class="sec"><h2>${esc(h)}</h2></div><div class="grid g3">${l.map(card).join('')}</div>`).join('')
    || `<div class="card center empty">${lambSVG()}<h3>${tr('nothingYet')}</h3><p class="mute">${tr('tryOtherPlace')}</p></div>`}`;
};
V.missions.f = { by: 'game', place: '' };
V.missions.after = () => document.querySelectorAll('[data-mf]').forEach(b => b.onclick = () => { V.missions.f[b.dataset.mf] = b.dataset.v; render(); });

V.mission = id => {
  const m = MISSIONS.find(x => x.id === id); if (!m) return V.notfound();
  const g = GAMES.find(x => x.id === m.game), n = missionCount(id);
  const voice = line => `<span class="row" style="gap:6px;flex:none">${listenBtn(line, 'en', '🔊')}${recBtn(line)}</span>`;
  return `<a href="#/missions" class="mute">← ${tr('allMissions')}</a>
  <div class="card center" style="margin-top:10px"><div style="font-size:5rem;line-height:1" aria-hidden="true">${m.icon}</div>
    <div class="row center" style="gap:10px"><h1 style="margin:8px 0">${esc(T(m.t))}</h1>${voice(m.t)}</div>
    <div class="row center"><span class="pill">⏱ ${tf('mins', { n: m.mins })}</span><span class="pill">🤝 ${esc(T(WITH[m.with]))}</span>${g ? `<a class="pill" href="#/game/${g.id}">🎮 ${esc(T(g.t))}</a>` : ''}${n ? `<span class="pill">✅ ${tf('doneTimes', { n })}</span>` : ''}</div></div>
  <div class="sec"><h2>${tr('steps')}</h2></div>
  <ol class="steps" style="font-size:1.3rem">${(m.steps || []).map((s, i) => `<li style="--sc:${BRICKS[i % 6].hex}"><span>${esc(T(s))}</span>${voice(s)}</li>`).join('')}</ol>
  ${m.ask ? `<div class="sec"><h2>💬 ${tr('askChild')}</h2></div><div class="card row" style="justify-content:space-between"><p style="font-size:1.25rem;margin:0;flex:1"><b>${esc(T(m.ask))}</b></p>${voice(m.ask)}</div>` : ''}
  <div class="center" style="margin:26px 0"><button class="btn big" id="weDid" style="font-size:1.5rem;min-height:64px;padding:14px 30px">🎉 ${tr('weDidIt')}</button><p class="small mute">${tr('grownUpTaps')}</p></div>`;
};
V.mission.after = id => { const m = MISSIONS.find(x => x.id === id); if (!m) return; grownUpHold($('#weDid'), 1500, () => { missionDone(m.game, m.id); location.hash = '#/missions'; }); };

// The Gojo kit: free things from home and outside, nothing to buy (V.bricks is the old route name). Clay is optional.
const KIT = [
  ['🕳️', 'kitGebeta', 'kitGebetaP', ['kitGebeta1', 'kitGebeta2', 'kitGebeta3']],
  ['🫘', 'kitSeeds', 'kitSeedsP', ['kitSeeds1', 'kitSeeds2', 'kitSeeds3']],
  ['🪵', 'kitSticks', 'kitSticksP', ['kitSticks1', 'kitSticks2', 'kitSticks3']],
  ['🔤', 'kitCards', 'kitCardsP', ['kitCards1', 'kitCards2', 'kitCards3']],
  ['🏺', 'kitClay', 'kitClayP', ['kitClay1', 'kitClay2', 'kitClay3']],
];
const kitCards = () => `<div class="grid g2">${KIT.map(([i, t, p, steps]) => `<div class="card"><div class="row" style="gap:12px;align-items:center"><span style="font-size:2.6rem" aria-hidden="true">${i}</span><div style="flex:1"><h3 style="margin:0">${tr(t)}</h3><p class="mute small" style="margin:2px 0 0">${tr(p)}</p></div>${listenBtn(UI[t], 'en', '🔊')}</div>
  <h4 style="margin:12px 0 4px">${tr('kitMake')}</h4><ol style="margin:0;padding-left:22px">${steps.map(k => `<li>${tr(k)}</li>`).join('')}</ol></div>`).join('')}</div>`;
V.bricks = () => `
  <h1>🧺 ${tr('whatKit')}</h1>
  <p style="max-width:760px;font-size:1.1rem">${tr('kitIntro')}</p>
  <div class="card row" style="gap:12px;margin:12px 0;border:3px solid var(--eth-green)"><span style="font-size:2rem" aria-hidden="true">🆓</span><b style="flex:1">${tr('kitFree')}</b></div>
  <div class="sec"><h2>${tr('kitHowMake')}</h2></div>
  ${kitCards()}
  <div class="sec"><h2>${tr('seedColours')}</h2></div>
  <p class="mute" style="margin-top:-6px">${tr('seedColoursP')}</p>
  <div class="chips">${BRICKS.map(b => `<button class="chip big-chip" data-say="${esc(T(b.name))}"><span class="dot" style="--c:${b.hex}" aria-hidden="true"></span> ${esc(T(b.name))}</button>`).join('')}</div>
  <div class="sec"><h2>${tr('playCircle')}</h2></div>
  <div class="grid g3">
    ${[['step1T', '👋', 1, 'step1P'], ['step2T', '🧺', 5, 'step2P'], ['step3T', '💬', 2, 'step3P']].map(([t, i, n, p], k) => `<div class="card"><h3>${k + 1}. ${tr(t)} ${i} <span class="mute small">${tf('mins', { n })}</span></h3><p>${tr(p)}</p></div>`).join('')}
  </div>
  <div class="sec"><h2>${tr('fiveQualities')}</h2></div>
  <div class="grid g5">${[['😄', 'qJoy'], ['🌍', 'qMeaning'], ['✋', 'qHands'], ['🔁', 'qAgain'], ['🤝', 'qTogether']].map(([i, t]) => `<div class="card badge"><div class="i" aria-hidden="true">${i}</div><b>${tr(t)}</b></div>`).join('')}</div>
  <div class="sec"><h2>${tr('kitMore')}</h2></div>
  <div class="card"><div class="grid g3">${[['🪨', 'nbStones', 'nbStonesP'], ['🌽', 'nbBeans', 'nbBeansP'], ['🏖️', 'nbSand', 'nbSandP'], ['🍃', 'nbLeaves', 'nbLeavesP'], ['🥫', 'nbTins', 'nbTinsP'], ['🏺', 'nbClay', 'nbClayP']].map(([i, t, d]) => `<div class="row"><span style="font-size:2rem" aria-hidden="true">${i}</span><div><b>${tr(t)}</b><div class="small mute">${tr(d)}</div></div></div>`).join('')}</div></div>
  <div class="sec"><h2>${tr('lookAfter')}</h2></div>
  <div class="card"><p>${tr('lookAfterP')}</p></div>`;

V.activities = () => {
  const f = V.activities.f;
  const list = ACTIVITIES.filter(a => (f.age === 'all' || a.age === f.age || a.age === 'both') && (f.dom === 'all' || a.dom === f.dom));
  const chip = (k, v, label) => `<button class="chip ${f[k] === v ? 'on' : ''}" data-f="${k}" data-v="${v}" aria-pressed="${f[k] === v}">${label}</button>`;
  return `<h1>🧺 ${tr('activities')}</h1><p class="mute">${tf('actsIntro', { n: ACTIVITIES.length })}</p>
  <div class="chips">${chip('age', 'all', tr('allAges'))}${chip('age', 'little', '👶🏾 ' + tr('little'))}${chip('age', 'starter', '🎒 ' + tr('starter'))}</div>
  <div class="chips">${chip('dom', 'all', tr('allSkills'))}${Object.entries(DOMAINS).map(([k, d]) => chip('dom', k, d.icon + ' ' + esc(T(d.t)))).join('')}</div>
  <div class="grid g3">${list.map(actTile).join('') || `<div class="card center empty">${lambSVG()}<h3>${tr('nothingYet')}</h3><p class="mute">${tr('tryOther')}</p></div>`}</div>`;
};
V.activities.f = { age: 'all', dom: 'all' };
V.activities.after = () => document.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { V.activities.f[b.dataset.f] = b.dataset.v; render(); });

V.activity = id => {
  const a = ACT[id]; if (!a) return V.notfound();
  const d = DOMAINS[a.dom], steps = TL(a.steps), all = [T(a.t), ...steps.map((s, i) => `${tf('stepN', { n: i + 1 })}. ${s}`)].join(' ');
  return `<a href="#/activities" class="mute no-print">← ${tr('activities')}</a>
  <div class="row" style="justify-content:space-between;margin:10px 0"><h1 style="margin:0">${esc(T(a.t))}</h1>${listenBtn(all, 'en', '🔊 ' + tr('listenAll'))}</div>
  <div class="row" style="margin-bottom:14px">${pill(d.c, d.icon + ' ' + esc(T(d.t)))}<span class="pill">${esc(T(AGES[a.age]))}</span><span class="pill">⏱ ${tf('mins', { n: a.mins })}</span></div>
  <div class="grid g2">
    <div class="card demo"><h3>${tr('watchDemo')}</h3><div id="demo">${buildSVG(a.demo, { u: 22, anim: true })}</div><button class="btn alt" id="replay">▶ ${tr('playAgain')}</button></div>
    <div class="card"><h3>${tr('youNeed')}</h3><p>🧺 ${esc(T(a.mat))}</p><h3>${tr('useInstead')}</h3><p>🏡 ${esc(T(a.local))}</p>${a.tip ? `<h3>${tr('tip')}</h3><p>💡 ${esc(T(a.tip))}</p>` : ''}</div>
  </div>
  <div class="sec"><h2>${tr('steps')}</h2></div>
  <ol class="steps">${steps.map((s, i) => `<li style="--sc:${BRICKS[i % 6].hex}"><span>${esc(s)}</span>${listenBtn(s)}</li>`).join('')}</ol>
  <div class="sec"><h2>${tr('talkTogether')}</h2></div>
  <div class="card">${TL(a.ask).map(q => `<div class="phrase"><b>💬 ${esc(q)}</b>${listenBtn(q)}</div>`).join('')}</div>
  <div class="row center no-print" style="margin:24px 0"><button class="btn alt" onclick="print()">🖨️ ${tr('printCard')}</button><button class="btn big" id="didIt">${S.done[id] ? '✅ ' + tr('doneAgain') : '🎉 ' + tr('weDidIt')}</button></div>`;
};
V.activity.after = id => {
  $('#replay').onclick = () => { $('#demo').innerHTML = buildSVG(ACT[id].demo, { u: 22, anim: true }); };
  $('#didIt').onclick = () => { S.done[id] = (S.done[id] || 0) + 1; S.doneOn = S.doneOn || {}; S.doneOn[today()] = (S.doneOn[today()] || 0) + 1; save(); star(1, '⭐ ' + tr('greatTogether')); if (Object.keys(S.done).length >= 5) badge('mama'); render(); };
};

V.games = () => `<div class="row" style="justify-content:space-between"><h1 style="margin:0">🎮 ${tr('games')}</h1>${screenMeter()}</div>
  <p class="mute">${tr('gamesIntro')}</p><div class="grid g5">${GAMES.filter(g => !g.mama).map(tile).join('')}</div>
  <div class="sec"><h2>🤱🏾 ${tr('playWithMama')}</h2></div><div class="grid g5">${GAMES.filter(g => g.mama).map(tile).join('')}</div>
  <div class="card" style="margin-top:18px"><h3>${tr('forGrownups')}</h3><p class="mute" style="margin:0">${tr('gamesGrownups')} <a href="#/missions">${tr('allMissions')} →</a></p></div>`;
V.game = id => {
  const g = GAMES.find(x => x.id === id); if (!g) return V.notfound();
  const done = (S.tiers || {})[id] || 0, tier = V.game.tier[id] || Math.min(3, done + 1);
  V.game.tier[id] = tier;
  return `<div class="row" style="justify-content:space-between"><a href="#/games" class="mute">${tr('allGames')}</a>${screenMeter()}</div>
  <h1 style="margin-top:10px">${esc(T(g.t))}</h1>
  ${CBE[id] ? `<p class="cbe-tag">📘 ${esc(T(CBE[id]))}</p>` : ''}
  <div class="levels" role="group" aria-label="${esc(tr('level'))}">${LEVELS.map((L, i) => `<button class="lvl-b ${tier === i + 1 ? 'on' : ''}" data-tier="${i + 1}" aria-pressed="${tier === i + 1}">${L.icon} ${tr(L.t)} <span class="lvl-bead ${done > i ? 'got' : ''}" style="--bc:${L.bead}" aria-hidden="true"></span></button>`).join('')}</div>
  <div class="lvl-progress" id="lvlProg" aria-live="polite"></div>
  <div class="card gamebox" id="game"></div>`;
};
V.game.tier = {};
V.game.after = id => {
  if (!GAMES.some(x => x.id === id)) return;
  document.querySelectorAll('[data-tier]').forEach(b => b.onclick = () => { V.game.tier[id] = +b.dataset.tier; render(); });
  const tier = V.game.tier[id];
  // A bead needs screen wins AND missions done for real; show both so the family sees what is left.
  const prog = () => {
    const el = $('#lvlProg'); if (!el) return;
    const n = Math.min(LEVEL_GOAL, winsAt(id, tier)), mi = Math.min(tier, missionsFor(id)), L = LEVELS[tier - 1], got = ((S.tiers || {})[id] || 0) >= tier;
    el.innerHTML = got ? `<span class="lvl-bead got" style="--bc:${L.bead}"></span> <b>${tf('levelDone', { l: tr(L.t) })}</b>`
      : `<span class="lvl-bead" style="--bc:${L.bead}"></span> ${tf('beadNeeds', { l: tr(L.t) })}
        <span>📱 ${tf('screenWins', { n, g: LEVEL_GOAL })} <span aria-hidden="true">${'●'.repeat(n)}${'○'.repeat(LEVEL_GOAL - n)}</span></span> ·
        <span>🌍 ${tf('missionsOf', { n: mi, g: tier })} <span aria-hidden="true">${'●'.repeat(mi)}${'○'.repeat(tier - mi)}</span></span>
        <a href="#/missions/${id}">${tr('gameMissions')} →</a>`;
  };
  prog();
  if (screenLeft() <= 0) screenBreak();
  GAME_MOUNT[id]($('#game'), { star, badge, bump, speak, sayLine, sayWord, tier, played: () => { playedGame(id); levelWin(id, tier); prog(); } });
};

const storyTile = s => `<a class="tile" href="#/story/${s.id}"><div class="cover" aria-hidden="true">${storyCover(s)}</div><div class="tb"><h3>${esc(T(s.t))}</h3><span class="play" style="background:${s.cover}">▶ ${tr('watch')}</span></div></a>`;
V.stories = () => `<h1>📖 ${tr('stories')}</h1><p class="mute">${tr('storiesIntro')}</p>
  <div class="grid g3">${STORIES.map(storyTile).join('')}</div>`;
// Explainer-style story player: the scene builds up piece by piece, the caption shows the line in the
// reader's language, and a recorded voice (or the English phone voice) reads it.
const pageLine = p => p.text || p;
V.story = id => {
  const s = STORIES.find(x => x.id === id); if (!s) return V.notfound();
  return `<div class="row" style="justify-content:space-between"><a href="#/stories" class="mute">${tr('allStories')}</a>${screenMeter()}</div><h1 style="margin-top:10px">${esc(T(s.t))}</h1>
  <div class="story-stage" id="stage"><div class="sbox" id="sbox"></div><div class="cap" id="cap" aria-live="polite"></div></div>
  <div class="ctl"><button class="btn alt" id="prev" aria-label="${esc(tr('prevPage'))}">◀</button><button class="btn" id="playS">▶ ${tr('playStory')}</button><button class="btn alt" id="next" aria-label="${esc(tr('nextPage'))}">▶</button><button class="listen" id="musicB" aria-pressed="true">🎵 ${tr('music')}</button></div>
  <div class="ctl"><div class="dots" id="dots"></div></div>`;
};
V.story.after = id => {
  const s = STORIES.find(x => x.id === id); if (!s) return; let i = 0, auto = false, music = true;
  const show = () => {
    const p = s.pages[i], box = $('#sbox'), cap = $('#cap'); if (!box) return;
    box.style.display = i === s.pages.length ? 'none' : '';
    if (i === s.pages.length) {
      const a = ACT[s.act];
      cap.innerHTML = `<div style="text-align:center"><div style="font-size:3rem" aria-hidden="true">🧺</div><h2>${tr('kitChallenge')}</h2><p>${tr('buildStory')}</p>${a ? `<a class="btn" href="#/activity/${a.id}">${esc(T(a.t))} →</a>` : ''}</div>`;
      if (!S.count['story-' + id]) { S.count['story-' + id] = 1; badge('story'); star(2, '⭐⭐ ' + tr('storyDone')); }
      auto = false; $('#playS').textContent = '↺ ' + tr('again'); SND.music(false);
    } else {
      const line = T(pageLine(p));
      box.innerHTML = p.s(); box.setAttribute('role', 'img'); box.setAttribute('aria-label', line);
      cap.innerHTML = `<div class="row" style="justify-content:space-between;align-items:flex-start;flex-wrap:nowrap;gap:10px"><p class="en" lang="${LANG || 'en'}" style="font-size:1.5rem;line-height:1.4;flex:1;margin:0">${esc(line)}</p><span class="row no-print" style="gap:6px;flex:none">${listenBtn(pageLine(p), 'en', '🔊')}${recBtn(pageLine(p))}</span></div>`;
    }
    $('#dots').innerHTML = s.pages.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('');
  };
  const go = d => { i = Math.max(0, Math.min(s.pages.length, i + d)); show(); };
  // Let the scene draw itself in, then narrate, hold a beat, turn the page.
  const step = () => { if (!auto || i >= s.pages.length || screenLeft() <= 0) return; const page = i; setTimeout(() => { if (!auto || page !== i) return; sayLine(pageLine(s.pages[i]), () => setTimeout(() => { if (auto && page === i) { go(1); step(); } }, 1200)); }, 1300); };
  const stop = () => { auto = false; stopSpeech(); SND.music(false); $('#playS').textContent = '▶ ' + tr('playStory'); };
  $('#prev').onclick = () => { stop(); go(-1); };
  $('#next').onclick = () => { stop(); go(1); };
  $('#musicB').onclick = e => { music = !music; e.currentTarget.setAttribute('aria-pressed', music); e.currentTarget.textContent = (music ? '🎵 ' : '🔇 ') + tr('music'); SND.music(music && auto); };
  $('#playS').onclick = () => { if (auto) return stop(); if (i >= s.pages.length) i = 0; auto = true; $('#playS').textContent = '⏸ ' + tr('pause'); SND.music(music); show(); step(); };
  show();
  if (screenLeft() <= 0) screenBreak();
};

// ---------- Mama page: families who teach ----------
V.mothers = () => {
  const t = V.mothers.track, list = ACTIVITIES.filter(a => a.age === t || a.age === 'both').slice(0, 9);
  const words = Object.keys(WORDS), L = LANG || 'en', recd = words.filter(k => REC.has(recKey(k))).length;
  const three = x => LANGS.map(l => `<div lang="${l.k}"><b>${esc((x && x[l.k]) || '')}</b> <span class="small mute">${l.short}</span></div>`).join('');
  return `<section class="mama-hero">${AV('mama', tr('mamaName'), '#ffd8b0')}
    <div><div style="font-weight:800;letter-spacing:.04em">${tr('mamaHello')}</div><h1>${tr('mamaTitle')}</h1>
    <p style="font-size:1.1rem;max-width:560px">${tr('mamaP')}</p>
    ${listenBtn(UI.mamaP)}</div></section>
  <a class="card row" href="#/voice" style="gap:14px;align-items:center;text-decoration:none;margin:14px 0;border:3px solid var(--eth-green)"><span style="font-size:2.6rem" aria-hidden="true">🎙️</span><div style="flex:1"><h2 style="margin:0">${tr('voiceStudio')}</h2><p class="mute" style="margin:4px 0 0">${tr('voiceStudioP')}</p></div><span class="btn">${tr('open')} →</span></a>
  ${kitLink('mamaKitT', 'mamaKitP')}
  <div class="card install-card"><span style="font-size:2.4rem" aria-hidden="true">📲</span><div style="flex:1"><h3 style="margin:0">${tr('installT')}</h3><p class="mute" style="margin:4px 0 0">${tr('installP')}</p></div><button class="btn" data-install>${tr('install')}</button><a class="btn alt" data-apk href="${APK_URL}">🤖 APK</a></div>
  <div class="sec"><h2>${tr('howUse')}</h2></div>
  <div class="how4"><div><span aria-hidden="true">👀</span>${tr('how1')}</div><div><span aria-hidden="true">🎙️</span>${tr('how2')}</div><div><span aria-hidden="true">🧺</span>${tr('how3')}</div><div><span aria-hidden="true">🤗</span>${tr('how4')}</div></div>
  <div class="sec"><h2>🤱🏾 ${tr('playTogether')}</h2></div>
  <p class="mute" style="margin-top:-6px">${tr('playTogetherP')}</p>
  <div class="grid g5">${GAMES.filter(g => g.mama).map(tile).join('')}</div>
  <div class="sec"><h2>${tr('playWhileWork')}</h2></div>
  <div class="grid g3">${MOMENTS.map(m => `<div class="card"><div class="row" style="justify-content:space-between"><span style="font-size:2.2rem" aria-hidden="true">${m.icon}</span>${listenBtn(T(m.t) + '. ' + T(m.p))}</div><h3>${esc(T(m.t))}</h3><p class="mute" style="margin:0">${esc(T(m.p))}</p></div>`).join('')}</div>
  <div class="sec"><h2>${tr('chooseChild')}</h2></div>
  <div class="chips"><button class="chip big-chip ${t === 'little' ? 'on' : ''}" data-t="little" aria-pressed="${t === 'little'}">👶🏾 ${tr('little')}</button><button class="chip big-chip ${t === 'starter' ? 'on' : ''}" data-t="starter" aria-pressed="${t === 'starter'}">🎒 ${tr('starter')}</button></div>
  <div class="grid g3">${list.map(actTile).join('')}</div>

  <div class="sec"><h2>${tr('countThree')}</h2></div>
  <div class="card"><div class="grid g5">${NUMBERS.map(n => `<button class="chip" style="padding:12px;text-align:left;height:auto" data-word="n${n.n}" aria-label="${n.n}"><b style="font-size:1.6rem">${n.n}</b>${three(n)}</button>`).join('')}</div>
    <p class="small mute" style="margin:10px 0 0">${tr('countNote')}</p></div>

  <div class="sec"><h2>${tr('greetTitle')}</h2></div>
  <div class="grid g2">${GREET_WAYS.map(g => `<div class="card"><div class="row" style="justify-content:space-between"><span style="font-size:2rem" aria-hidden="true">${g.icon || '🤝'}</span>${listenBtn(T(g.t) + '. ' + T(g.p))}</div><h3>${esc(T(g.t))}</h3><p class="mute" style="margin:0">${esc(T(g.p))}</p></div>`).join('')}</div>

  <div class="sec"><h2>${tr('growWords')}</h2></div>
  <div class="card">${PHRASES.map(p => { const x = p.t || p; return `<div class="phrase"><div>${three(x)}${p.note ? `<div class="small mute">${esc(T(p.note))}</div>` : ''}</div>${listenBtn(x)}</div>`; }).join('')}</div>

  <div class="sec" id="words"><h2>🎙️ ${tr('recWordsT')}</h2><span class="pill">${tr('usedInGames')}</span></div>
  <div class="card"><p>${tr('recWhy')}</p>
    <p class="small mute">${tf('recIn', { l: nameOf(L) })}</p>${langBar()}
    <div class="grid g3">${words.map(k => { const w = T(WORDS[k]), has = REC.has(recKey(k));
      return `<div class="word-row"><div><b lang="${L}" style="font-size:1.3rem">${esc(w)}</b> ${has ? '✓' : ''}${L !== 'en' ? `<div class="small mute">${esc(WORDS[k].en || '')}</div>` : ''}</div><div class="row" style="gap:6px">${has || L === 'en' ? `<button class="listen" data-word="${k}" aria-label="${esc(tf('playW', { w }))}">🔊</button>` : ''}<button class="listen rec ${has ? 'has' : ''}" ${window.noMic ? 'hidden' : ''} data-rec="${k}" aria-label="${esc(tf('recW', { w }))}">🎙️</button></div></div>`; }).join('')}</div>
    <p class="small mute" style="margin:10px 0 0">${tf('recCount', { n: recd, g: words.length, l: nameOf(L) })}</p></div>`;
};
V.mothers.track = 'little';
V.mothers.after = () => {
  document.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { V.mothers.track = b.dataset.t; render(); });
  bindWordRec();
};
// Microphone trouble. No microphone at all: hide every record button for this visit. Blocked: show
// picture steps to allow it, and keep them on screen until the grown-up closes them.
function micError(err) {
  const n = (err && err.name) || '';
  if (n === 'NotFoundError' || n === 'OverconstrainedError') {
    window.noMic = true; toast(tr('recNoMic'));
    document.querySelectorAll('[data-rec], [data-recline]').forEach(b => b.hidden = true);
  } else if (n === 'NotAllowedError' || n === 'SecurityError') {
    overlay(`<div class="ovl-big">🎙️</div><h2>${tr('micBlockedT')}</h2><p class="ovl-p">${tr('micBlockedP')}</p>
      <div class="ovl-missions">${[['🔒', 'micStep1'], ['⚙️', 'micStep2'], ['🎙️', 'micStep3']].map(([i, k], n) => `<div class="mission-chip"><span class="mc-ico" aria-hidden="true">${i}</span><span><b>${n + 1}. ${tr(k)}</b></span></div>`).join('')}</div>
      <button class="btn big" data-ovl-close>${tr('gotIt')}</button>`);
  } else toast(tr('recNoMic'));
}
// Record one WORDS word in the current language (used on the Mama page and in the Voice studio).
function bindWordRec() {
  document.querySelectorAll('[data-rec]').forEach(b => b.onclick = async () => {
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return micError({ name: 'NotFoundError' });
    const k = b.dataset.rec; hush();
    b.textContent = '⏺️'; b.classList.add('recording'); toast(tf('sayNow', { w: T(WORDS[k]) }));
    try {
      await REC.record(recKey(k), 2500);
      toast('✅ ' + tr('recSaved'));
      if (Object.keys(WORDS).filter(x => REC.has(recKey(x))).length >= 3) badge('voice');
      render(); sayWord(k);
    } catch (err) { b.textContent = '🎙️'; b.classList.remove('recording'); micError(err); }
  });
}

// ---------- Voice studio: grown-ups record the app's main lines in their own voice ----------
V.voice = () => {
  const L = LANG || 'en', has = line => REC.has(lineKey(plain(T(line))));
  const sections = [
    ['praise', '💬', tr('growWords'), PHRASES.map(p => p.t || p)],
    ...(typeof GAME_LINES === 'undefined' ? [] : GAMES.filter(g => (GAME_LINES[g.id] || []).length).map(g => ['g-' + g.id, '🎮', T(g.t), GAME_LINES[g.id]])),
    ['moves', '🤸🏾', tr('moveTitle'), typeof MOVES === 'undefined' ? [] : MOVES],
    ['breaks', '⏳', tr('breakLines'), [UI.breakTitle, UI.breakText, UI.moveTitle, UI.nowForRealText]],
    ...STORIES.map(s => ['s-' + s.id, '📖', T(s.t), s.pages.map(pageLine)]),
    ...MISSIONS.map(m => ['m-' + m.id, m.icon, T(m.t), [m.t, ...(m.steps || []), ...(m.ask ? [m.ask] : [])]]),
  ].map(([id, i, h, lines]) => [id, i, h, lines.filter(x => plain(T(x)))]).filter(x => x[3].length);
  const words = Object.keys(WORDS), wordsDone = words.filter(k => REC.has(recKey(k))).length;
  const total = words.length + sections.reduce((n, s) => n + s[3].length, 0);
  const done = wordsDone + sections.reduce((n, s) => n + s[3].filter(has).length, 0);
  const row = line => { const t = plain(T(line)), ok = has(line);
    return `<li class="phrase"><span style="flex:1"><span lang="${L}">${esc(t)}</span> ${ok ? `<span aria-label="${esc(tr('recorded'))}">✓</span>` : ''}</span><span class="row" style="gap:6px;flex:none">${listenBtn(line, 'en', '🔊')}${recBtn(line)}</span></li>`; };
  const sec = (id, icon, h, n, g, body) => `<details class="card" style="margin-top:10px" data-sec="${id}" ${V.voice.open[id] ? 'open' : ''}><summary style="cursor:pointer;min-height:48px;display:flex;align-items:center;gap:8px;font-weight:800;font-size:1.1rem"><span aria-hidden="true">${icon}</span><span style="flex:1">${esc(h)}</span><span class="pill">${n} / ${g}</span></summary>${body}</details>`;
  return `<a href="#/mothers" class="mute">← ${tr('mothers')}</a>
  <h1 style="margin-top:10px">🎙️ ${tr('voiceStudio')}</h1>
  <p style="max-width:760px">${tr('voiceStudioP')} ${tr('recStays')}</p>
  <h2 class="small" style="margin:12px 0 6px">${tr('recordInLang')}</h2>${langBar('big')}
  <div class="card row" style="gap:12px;margin-top:12px"><b style="font-size:1.8rem">${done} / ${total}</b><span>${tf('linesRecorded', { l: nameOf(L) })}</span></div>
  ${sec('words', '🔤', tr('wordsT'), wordsDone, words.length, `<div class="grid g3">${words.map(k => { const w = T(WORDS[k]), ok = REC.has(recKey(k));
    return `<div class="word-row"><div><b lang="${L}" style="font-size:1.2rem">${esc(w)}</b> ${ok ? '✓' : ''}</div><div class="row" style="gap:6px">${ok || L === 'en' ? `<button class="listen" data-word="${k}" aria-label="${esc(tf('playW', { w }))}">🔊</button>` : ''}<button class="listen rec ${ok ? 'has' : ''}" ${window.noMic ? 'hidden' : ''} data-rec="${k}" aria-label="${esc(tf('recW', { w }))}">🎙️</button></div></div>`; }).join('')}</div>`)}
  ${sections.map(([id, i, h, lines]) => sec(id, i, h, lines.filter(has).length, lines.length, `<ul style="list-style:none;padding:0;margin:8px 0 0">${lines.map(row).join('')}</ul>`)).join('')}`;
};
V.voice.open = { words: true };
V.voice.after = () => {
  bindWordRec();
  document.querySelectorAll('details[data-sec]').forEach(d => d.addEventListener('toggle', () => { V.voice.open[d.dataset.sec] = d.open; }));
};

// ---------- My Facilitator Guide: a facilitator fills in their own details and gets a tailored guide ----------
// Follows learning through play with the free Gojo kit and Ethiopia's General Education Curriculum
// Framework (pre-primary KG1 and KG2, grades 1 to 3). Details stay on this device, like everything else.
// Each activity domain, the learning area it serves (UI key) and what to watch for (UI key).
const GUIDE_AREAS = {
  num: { area: 'gaMath', watch: 'gwNum' }, lit: { area: 'gaLang', watch: 'gwLit' }, per: { area: 'gaMathShape', watch: 'gwPer' },
  phy: { area: 'gaHPE', watch: 'gwPhy' }, sel: { area: 'gaPSE', watch: 'gwSel' }, cre: { area: 'gaArts', watch: 'gwCre' }, code: { area: 'gaMathLogic', watch: 'gwCode' },
};
const GUIDE_ROLES = ['roleKG', 'roleG13', 'roleCommunity', 'roleParent', 'roleOther'];
const GUIDE_LEVELS = { little: 'lvlKG', starter: 'lvlG13', mixed: 'lvlMixed' };
const GUIDE_PLACES = ['plClass', 'plTree', 'plHomes', 'plCentre'];
const GUIDE_DEF = { name: '', place: '', role: 'roleCommunity', level: 'little', size: 20, sets: 10, mins: 30, days: 3, weeks: 4, where: 'plClass', langs: ['om', 'am', 'en'], focus: ['num', 'lit', 'per', 'sel'], mothers: true, inclusion: false };
const guideData = () => { const g = { ...GUIDE_DEF, ...(S.guide || {}) };
  g.langs = (g.langs || []).filter(k => LANGS.some(l => l.k === k)); g.focus = (g.focus || []).filter(k => GUIDE_AREAS[k]);
  if (!g.focus.length) g.focus = ['num', 'lit']; return g; };

V.guide = () => {
  const g = guideData(), made = !!(S.guide && S.guide.name);
  const opt = (list, cur) => list.map(k => `<option value="${k}" ${k === cur ? 'selected' : ''}>${esc(tr(k))}</option>`).join('');
  const nums = (list, cur) => list.map(n => `<option ${n == cur ? 'selected' : ''}>${n}</option>`).join('');
  const chk = (name, val, on, label) => `<label class="gchk"><input type="checkbox" name="${name}" value="${esc(val)}" ${on ? 'checked' : ''}> ${label}</label>`;
  return `<div class="no-print"><a href="#/training" class="mute">← ${tr('training')}</a>
  <h1 style="margin-top:10px">📝 ${tr('guideT')}</h1>
  <p class="mute" style="max-width:720px">${tr('guideIntro')}</p>
  <form class="card gform" id="gform">
    <div class="grid g2">
      <label>${tr('gfName')}<input name="name" required maxlength="60" value="${esc(g.name)}" placeholder="${esc(tr('gfNamePh'))}"></label>
      <label>${tr('gfPlace')}<input name="place" maxlength="80" value="${esc(g.place)}" placeholder="${esc(tr('gfPlacePh'))}"></label>
      <label>${tr('gfRole')}<select name="role">${opt(GUIDE_ROLES, g.role)}</select></label>
      <label>${tr('gfLevel')}<select name="level">${Object.entries(GUIDE_LEVELS).map(([k, t]) => `<option value="${k}" ${k === g.level ? 'selected' : ''}>${esc(tr(t))}</option>`).join('')}</select></label>
      <label>${tr('gfSize')}<input name="size" type="number" min="1" max="80" value="${g.size}"></label>
      <label>${tr('gfSets')}<input name="sets" type="number" min="0" max="80" value="${g.sets}"></label>
      <label>${tr('gfMins')}<select name="mins">${nums([10, 20, 30, 40], g.mins)}</select></label>
      <label>${tr('gfDays')}<select name="days">${nums([1, 2, 3, 4, 5], g.days)}</select></label>
      <label>${tr('gfWeeks')}<select name="weeks">${nums([2, 4, 6, 8], g.weeks)}</select></label>
      <label>${tr('gfWhere')}<select name="where">${opt(GUIDE_PLACES, g.where)}</select></label>
    </div>
    <fieldset><legend>${tr('gfLangs')}</legend>${LANGS.map(l => chk('langs', l.k, g.langs.includes(l.k), `<span lang="${l.k}">${l.name}</span>`)).join('')}</fieldset>
    <fieldset><legend>${tr('gfFocus')}</legend>${Object.entries(GUIDE_AREAS).map(([k, c]) => chk('focus', k, g.focus.includes(k), `${DOMAINS[k].icon} ${esc(T(DOMAINS[k].t))} <small class="mute">(${tr(c.area)})</small>`)).join('')}</fieldset>
    <fieldset><legend>${tr('gfAlso')}</legend>${chk('mothers', '1', g.mothers, tr('gfCircle'))}${chk('inclusion', '1', g.inclusion, tr('gfInc'))}</fieldset>
    <div class="row"><button class="btn big" type="submit">📝 ${tr(made ? 'gfUpdate' : 'gfMake')}</button>${made ? `<button class="btn alt" type="button" onclick="print()">🖨️ ${tr('gfPrint')}</button>` : ''}</div>
  </form></div>
  <div id="guideOut">${made ? guideHTML(g) : ''}</div>`;
};
V.guide.after = () => {
  const f = $('#gform'); if (!f) return;
  f.onsubmit = e => {
    e.preventDefault();
    const d = new FormData(f), num = (k, lo, hi) => Math.max(lo, Math.min(hi, parseInt(d.get(k), 10) || lo));
    const pickKey = (v, list, def) => list.includes(v) ? v : def;
    S.guide = {
      name: String(d.get('name') || '').trim().slice(0, 60), place: String(d.get('place') || '').trim().slice(0, 80),
      role: pickKey(d.get('role'), GUIDE_ROLES, 'roleOther'), level: pickKey(d.get('level'), Object.keys(GUIDE_LEVELS), 'little'),
      size: num('size', 1, 80), sets: num('sets', 0, 80), mins: num('mins', 10, 40), days: num('days', 1, 5), weeks: num('weeks', 2, 8),
      where: pickKey(d.get('where'), GUIDE_PLACES, 'plClass'), langs: d.getAll('langs'), focus: d.getAll('focus'), mothers: !!d.get('mothers'), inclusion: !!d.get('inclusion'),
    };
    if (!S.guide.focus.length) S.guide.focus = ['num', 'lit'];
    save(); badge('guide'); render();
    setTimeout(() => $('#guideOut')?.scrollIntoView({ behavior: 'smooth' }), 80);
  };
};
V.team = V.guide; V.team.after = V.guide.after; // old links to the Team page land here

function guideHTML(g) {
  // Activities that suit the children's level and the chosen focus, cycled across the plan.
  const ages = g.level === 'mixed' ? ['little', 'starter', 'both'] : [g.level, 'both'];
  let pool = ACTIVITIES.filter(a => ages.includes(a.age) && g.focus.includes(a.dom));
  if (pool.length < 3) pool = ACTIVITIES.filter(a => ages.includes(a.age));
  if (!pool.length) pool = ACTIVITIES;
  const perSession = g.mins <= 10 ? 1 : g.mins <= 20 ? 2 : 3, warm = g.mins <= 10 ? 2 : g.mins <= 20 ? 3 : 5, close = g.mins <= 10 ? 1 : 3;
  const talk = g.mins <= 10 ? 2 : g.mins <= 20 ? 3 : 5, play = g.mins - warm - talk - close;
  let n = 0; const next = () => pool[n++ % pool.length];
  const weeks = Array.from({ length: g.weeks }, () => Array.from({ length: g.days }, () => Array.from({ length: perSession }, next)));
  const share = g.sets >= g.size ? tr('gShareAll') : g.sets === 0 ? tr('gShareNone') : tf('gShareSome', { s: g.sets, c: g.size, k: Math.ceil(g.size / g.sets) });
  const big = g.size > 25 ? `<li>${tr('gBig')}</li>` : g.size <= 8 ? `<li>${tr('gSmall')}</li>` : '';
  const langs = g.langs.map(nameOf);
  const langTip = langs.length > 1 ? tf('gLangMany', { l: langs.join(', ') }) : tf('gLangOne', { l: langs[0] || tr('gHomeLang') });
  const colours = g.langs.length ? `<div class="g-scroll"><table class="g-rubric"><thead><tr>${g.langs.map(k => `<th lang="${k}">${nameOf(k)}</th>`).join('')}</tr></thead><tbody>${BRICKS.map(b => `<tr>${g.langs.map(k => `<td lang="${k}"><span class="dot" style="--c:${b.hex}" aria-hidden="true"></span> ${esc(typeof b.name === 'object' ? b.name[k] || b.name.en : b.name)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
  const made = new Date().toLocaleDateString((LANG || 'en') + '-ET', { day: 'numeric', month: 'long', year: 'numeric', numberingSystem: 'latn' });
  const circleGame = pool.find(a => a.age === 'both' || a.age === 'little') || pool[0];
  return `<article class="guide">
  <header class="g-cover"><div class="g-brand">🏡 ${tr('appName')} · ${tr('guideT')}</div><h1>${esc(g.name)}</h1>
    <p>${esc(tr(g.role))}${g.place ? ' · ' + esc(g.place) : ''}</p>
    <div class="g-facts"><span>👧🏾 ${tr(GUIDE_LEVELS[g.level])}</span><span>👥 ${tf('nChildren', { n: g.size })}</span><span>🧺 ${tf('nSets', { n: g.sets })}</span><span>⏱ ${tf('minsWeek', { m: g.mins, d: g.days })}</span><span>📅 ${tf('nWeeks', { n: g.weeks })}</span><span>📍 ${esc(tr(g.where))}</span></div>
    <p class="small">${tf('gFollows', { d: made })}</p></header>

  <section><h2>1. ${tr('gWayT')}</h2><ul>${['gWay1', 'gWay2', 'gWay3', 'gWay4', 'gWay5'].map(k => `<li>${tr(k)}</li>`).join('')}</ul></section>

  <section><h2>2. ${tf('gSessionT', { n: g.mins })}</h2><ol class="g-flow">
    <li>${tf('gWarm', { n: warm })}</li><li>${tf('gPlay', { n: play, k: perSession })}</li><li>${tf('gTalk', { n: talk })}</li><li>${tf('gClose', { n: close })}</li></ol></section>

  <section><h2>3. ${tr('gKitT')}</h2><p>${share}</p><ul>${big}<li>${tr('gCircle')}</li>${g.where === 'plTree' ? `<li>${tr('gOutdoor')}</li>` : ''}${g.where === 'plHomes' ? `<li>${tr('gHomes')}</li>` : ''}</ul></section>

  <section><h2>4. ${tf('gPlanT', { n: g.weeks })}</h2>
    ${weeks.map((wk, w) => `<div class="g-week"><h3>${tf('gWeek', { n: w + 1 })}</h3><table><tbody>${wk.map((s, d) => `<tr><th>${tf('gSession', { n: d + 1 })}</th><td>${s.map(a => `<b>${esc(T(a.t))}</b> <span class="small mute">(${tf('mins', { n: a.mins })} · ${tr(GUIDE_AREAS[a.dom] ? GUIDE_AREAS[a.dom].area : 'gaMath')})</span>`).join('<br>')}</td></tr>`).join('')}</tbody></table></div>`).join('')}
    <p class="small no-print">${tr('gPlanNote')} <a href="#/activities">${tr('activities')}</a> · <a href="#/cards">${tr('printCards')}</a></p></section>

  <section><h2>5. ${tr('gLangT')}</h2><p>${langTip}</p>${colours}</section>

  <section><h2>6. ${tr('gWatchT')}</h2><p>${tr('gWatchP')}</p>
    <div class="g-scroll"><table class="g-rubric"><thead><tr><th>${tr('gWatchFor')}</th><th>${tr('gAlone')}</th><th>${tr('withHelp')}</th><th>${tr('notYet')}</th></tr></thead>
    <tbody>${g.focus.map(k => `<tr><td>${tr(GUIDE_AREAS[k].watch)}<br><span class="small mute">${tr(GUIDE_AREAS[k].area)}</span></td><td></td><td></td><td></td></tr>`).join('')}</tbody></table></div></section>

  <section><h2>7. ${tr('gValuesT')}</h2><p>${tr('gValuesP')}</p></section>

  ${g.mothers ? `<section><h2>8. ${tr('gCircleT')}</h2><ol>
    <li>${tr('gC1')}</li><li>${tr('gC2')}</li><li>${tf('gC3', { g: esc(T(circleGame.t)) })}</li><li>${tr('gC4')}</li></ol>
    <p class="small">${tr('gCNote')}</p></section>` : ''}

  ${g.inclusion ? `<section><h2>${g.mothers ? 9 : 8}. ${tr('gIncT')}</h2><ul>${['gInc1', 'gInc2', 'gInc3', 'gInc4'].map(k => `<li>${tr(k)}</li>`).join('')}</ul></section>` : ''}

  <footer class="g-foot small">${tr('gFoot')}</footer>
  </article>`;
}

// ---------- Hands-on Labs (labs.js): hub and lab pages ----------
// Each lab follows the 5E lesson steps (Engage, Explore, Explain, Elaborate, Evaluate). Explore has two
// equal routes, online simulation or offline build with local materials, and both fill the same table.
const labState = id => (S.labs = S.labs || {}, S.labs[id] = S.labs[id] || { pred: null, rows: [], self: {} });
const E5 = ['e1', 'e2', 'e3', 'e4', 'e5'];
V.labs = () => `<h1>🔬 ${tr('labsT')}</h1>
  <p class="mute" style="max-width:760px">${tr('labsIntro')}</p>
  <div class="lab-how card"><b>${tr('lab5')}</b> ${E5.map((k, i) => `<span>${i + 1} ${tr(k)}: ${tr(k + 'P')}</span>`).join('')}</div>
  <div class="grid g3" style="margin-top:16px">${LABS.map(l => { const st = (S.labs || {})[l.id], n = st ? st.rows.length : 0;
    return `<a class="card lab-card" href="#/lab/${l.id}" style="--lc:${l.c}"><div class="lab-ico" aria-hidden="true">${l.icon}</div><h3>${esc(T(l.t))}</h3><p class="mute small" style="margin:0 0 8px">${esc(T(l.topic))} · ${esc(T(l.age))}</p><p class="small" style="margin:0">${esc(T(l.q))}</p><div class="row small" style="margin-top:10px"><span class="pill">💻 ${tr('online')}</span><span class="pill">🧺 ${tr('offline')}</span>${n ? `<span class="pill">✅ ${tf('nResults', { n })}</span>` : ''}</div></a>`; }).join('')}</div>`;

V.lab = id => {
  const l = LAB[id]; if (!l) return V.notfound();
  const st = labState(id), mode = V.lab.mode || 'online';
  const faces = ['😟 ' + tr('notYet'), '🙂 ' + tr('withHelp'), '😄 ' + tr('iCanDo')];
  const ican = TL(l.ican), predict = TL(l.predict);
  return `<div class="row no-print" style="justify-content:space-between"><a href="#/labs" class="mute">${tr('allLabs')}</a>${screenMeter()}</div>
  <div class="lab-head" style="--lc:${l.c}"><span class="lab-ico" aria-hidden="true">${l.icon}</span><div><h1 style="margin:0">${esc(T(l.t))}</h1><p class="mute" style="margin:2px 0 0">${esc(T(l.topic))} · ${esc(T(l.age))}</p></div></div>
  <nav class="lab-nav no-print" aria-label="${esc(tr('lab5'))}">${E5.map((k, i) => `<a href="#/lab/${id}" data-jump="lab-${k}">${i + 1} ${tr(k)}</a>`).join('')}</nav>

  <section class="card lab-sec" id="lab-e1"><h2>1 · ${tr('e1')}</h2>
    <div class="row" style="align-items:flex-start;flex-wrap:nowrap;gap:12px"><p class="lab-scene" style="flex:1">${esc(T(l.scene))}</p>${listenBtn(T(l.scene) + ' ' + T(l.q))}</div>
    <p class="lab-q">❓ ${esc(T(l.q))}</p>
    <h3>${tr('iCan')}</h3><ul>${ican.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    <h3>${tr('predictFirst')}</h3><div class="row">${predict.map((p, i) => `<button class="chip" data-pred="${i}" aria-pressed="${st.pred === i}">${esc(p)}</button>`).join('')}</div>
    ${l.cbe ? `<p class="small mute" style="margin-top:10px">📘 ${esc(T(l.cbe))}</p>` : ''}</section>

  <section class="card lab-sec" id="lab-e2"><h2>2 · ${tr('e2')}</h2>
    <div class="lab-tabs no-print" role="tablist"><button role="tab" aria-selected="${mode === 'online'}" data-mode="online">💻 ${tr('onlineSim')}</button><button role="tab" aria-selected="${mode === 'offline'}" data-mode="offline">🧺 ${tr('offlineLocal')}</button></div>
    <div class="row no-print lab-view" ${mode === 'online' ? '' : 'hidden'}><button class="chip" data-view2d>${S.lab2d ? '✨ ' + tr('use3d') : '🐢 ' + tr('use2d')}</button><span class="small mute">${S.lab2d ? '' : tr('dragLook')}</span></div>
    <div ${mode === 'online' ? '' : 'hidden'} class="lab-sim" id="labSim"></div>
    <div ${mode === 'offline' ? '' : 'hidden'} id="labOff">
      <div class="grid g2"><div class="lab-kit"><h3>${tr('inKit')}</h3><ul>${TL(l.kit).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
        <div class="lab-kit local"><h3>${tr('withHave')}</h3><ul>${TL(l.local).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
      <h3>${tr('buildTest')}</h3><ol class="steps">${TL(l.build).map(s => `<li style="--sc:${l.c}"><span>${esc(s)}</span>${listenBtn(s)}</li>`).join('')}</ol>
      <p class="small mute">${tr('groups4')}</p></div>
    <h3 style="margin-top:18px">${tr('myResults')}</h3><p class="small mute" style="margin-top:0">${tr('resultsHint')}</p>
    <div class="lab-table" id="labTable">${labTable(l, st)}</div></section>

  <section class="card lab-sec" id="lab-e3"><h2>3 · ${tr('e3')}</h2><div class="row" style="align-items:flex-start;flex-wrap:nowrap;gap:12px"><p style="flex:1;margin:0">${esc(T(l.explain))}</p>${listenBtn(l.explain)}</div>
    <p class="small mute">${tr('wasRight')} ${st.pred != null && predict[st.pred] ? tf('youSaid', { p: esc(predict[st.pred]) }) : tr('makePred')}</p></section>

  <section class="card lab-sec" id="lab-e4"><h2>4 · ${tr('e4')}</h2><p class="lab-q">🏆 ${esc(T(l.elaborate))}</p>${listenBtn(l.elaborate)}</section>

  <section class="card lab-sec" id="lab-e5"><h2>5 · ${tr('e5')}</h2>
    <h3>${tr('selfT')}</h3>${ican.map((x, i) => `<div class="lab-self"><span>${esc(x)}</span><div class="row">${faces.map((f, j) => `<button class="chip" data-self="${i}:${j}" aria-pressed="${st.self[i] === j}">${f}</button>`).join('')}</div></div>`).join('')}
    <h3>${tr('facSaw')}</h3>
    <table class="g-rubric lab-rub"><tbody>
      <tr><th>${tr('gAlone')}</th><td>${esc(T(l.rubric))} ${tr('rubNew')}</td></tr>
      <tr><th>${tr('rubMeet')}</th><td>${esc(T(l.rubric))}</td></tr>
      <tr><th>${tr('withHelp')}</th><td>${tr('rubHelp')}</td></tr>
      <tr><th>${tr('notYet')}</th><td>${tr('rubNot')}</td></tr></tbody></table>
    <div class="row no-print" style="margin-top:14px"><button class="btn" onclick="print()">🖨️ ${tr('printSheet')}</button><a class="btn alt" href="#/labs">${tr('moreLabs')} →</a></div></section>`;
};
V.lab.mode = 'online';
function labTable(l, st) {
  const head = l.cols.map(([, t]) => `<th>${esc(T(t))}</th>`).join('');
  const rows = st.rows.map((r, i) => `<tr><td>${i + 1}</td>${l.cols.map(([k]) => `<td>${esc(T(r[k] ?? ''))}</td>`).join('')}</tr>`).join('');
  const add = `<tr class="no-print lab-add"><td>+</td>${l.cols.map(([k, t]) => `<td><input data-col="${k}" aria-label="${esc(T(t))}" maxlength="30"></td>`).join('')}</tr>`;
  return `<div class="g-scroll"><table class="lab-res"><thead><tr><th>#</th>${head}</tr></thead><tbody>${rows}${add}</tbody></table></div>
    <div class="row no-print" style="margin-top:8px"><button class="btn alt" data-addrow>➕ ${tr('addResult')}</button>${st.rows.length ? `<button class="btn alt" data-clearrows>${tr('clearResults')}</button>` : ''}</div>`;
}
V.lab.after = id => {
  const l = LAB[id]; if (!l) return; const st = labState(id);
  const refresh = () => { $('#labTable').innerHTML = labTable(l, st); bindTable(); };
  const record = row => {
    st.rows.push(row); if (st.rows.length > 40) st.rows.shift(); save(); refresh();
    if (st.rows.length === 1) star(1, '⭐ ' + tr('firstResult'));
    if (Object.values(S.labs).filter(s => s.rows.length).length >= 3) badge('labs');
  };
  const bindTable = () => {
    const add = $('[data-addrow]'); if (add) add.onclick = () => { const row = {}; let any = false;
      document.querySelectorAll('.lab-add [data-col]').forEach(i => { row[i.dataset.col] = i.value.trim().slice(0, 30); any = any || !!row[i.dataset.col]; });
      if (any) record(row); else toast(tr('typeFirst')); };
    const clr = $('[data-clearrows]'); if (clr) clr.onclick = () => { st.rows = []; save(); refresh(); };
  };
  bindTable();
  // The online lab is a live 3D world (3d/labs3d.js, loaded only here). Phones without WebGL, or anyone
  // who picks the simple view, get the 2D lab. Both use the same physics and fill the same table.
  const sim = $('#labSim'), api = { record, say: t => { hush(); sayLine(t); } };
  const go2d = () => { if (sim.isConnected) { sim.innerHTML = ''; l.mount(sim, api); } };
  if (sim) {
    if (S.lab2d) go2d();
    else { sim.innerHTML = `<p class="lab-loading">🌍 ${tr('building3d')}</p>`;
      import('./3d/labs3d.js').then(m => { if (!sim.isConnected) return; if (!m.canRun3D()) return go2d(); sim.innerHTML = ''; m.MOUNT3D[id](sim, api); }).catch(go2d); }
  }
  if (screenLeft() <= 0) screenBreak();
  const v2 = $('[data-view2d]'); if (v2) v2.onclick = () => { S.lab2d = !S.lab2d; save(); render(); };
  document.querySelectorAll('[data-pred]').forEach(b => b.onclick = () => { st.pred = +b.dataset.pred; save(); document.querySelectorAll('[data-pred]').forEach(x => x.setAttribute('aria-pressed', x === b)); SND.play('tap'); });
  document.querySelectorAll('[data-self]').forEach(b => b.onclick = () => { const [i, j] = b.dataset.self.split(':').map(Number); st.self[i] = j; save(); document.querySelectorAll(`[data-self^="${i}:"]`).forEach(x => x.setAttribute('aria-pressed', x === b)); SND.play('tap'); });
  document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { V.lab.mode = b.dataset.mode; document.querySelectorAll('[data-mode]').forEach(x => x.setAttribute('aria-selected', x === b));
    $('#labSim').hidden = V.lab.mode !== 'online'; $('#labOff').hidden = V.lab.mode !== 'offline'; $('.lab-view').hidden = V.lab.mode !== 'online'; });
  document.querySelectorAll('[data-jump]').forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById(a.dataset.jump)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
};

// ---------- Training ----------
const RUN = [
  [1, [['8:30', 'run11'], ['9:00', 'run12'], ['11:00', 'run13'], ['14:00', 'run14'], ['15:30', 'run15']]],
  [2, [['8:30', 'run21'], ['9:00', 'run22'], ['11:00', 'run23'], ['14:00', 'run24'], ['15:30', 'run25']]],
  [3, [['8:30', 'run31'], ['9:00', 'run32'], ['11:00', 'run33'], ['14:00', 'run34'], ['15:30', 'run35']]],
];
const sessionLabel = m => tf('sessionN', { n: m.id }) + ' · ' + esc(T(BRICK[m.c].name));
V.training = () => `<h1>🎓 ${tr('trainT')}</h1>
  <p class="mute" style="max-width:720px">${tr('trainIntro')}</p>
  <div class="grid g3">${RUN.map(([d, rows]) => `<div class="card run"><h3>${tf('dayN', { n: d })}</h3>${rows.map(([t, x]) => `<div class="run-row"><b>${t}</b><span>${tr(x)}</span></div>`).join('')}</div>`).join('')}</div>
  <p class="small mute">${tr('clockNote')}</p>
  <div class="row" style="margin:14px 0"><a class="btn" href="#/cards">🖨️ ${tr('printCards')}</a><a class="btn alt" href="#/guide">📝 ${tr('makeGuide')}</a></div>
  ${kitLink('facKitT', 'facKitP')}
  <div class="sec"><h2>${tr('sixSessions')}</h2></div>
  <div class="grid g3">${MODULES.map(m => `<a class="card mod" href="#/module/${m.id}" style="--mc:${BRICK[m.c].hex}"><div class="row" style="justify-content:space-between">${pill(BRICK[m.c].hex, sessionLabel(m))}${S.badges.includes('mod' + m.id) ? '🎓' : ''}</div><h3 style="margin-top:10px">${esc(T(m.t))}</h3><p class="mute small" style="margin:0">${esc(T(m.sub))}</p></a>`).join('')}</div>
  <div class="sec"><h2>${tr('familyCircle')}</h2><span class="pill">${tr('monthlyTree')}</span></div>
  <div class="grid g3">${[['🎶', 'fc1T', 'fc1P'], ['🌟', 'fc2T', 'fc2P'], ['🧺', 'fc3T', 'fc3P'], ['🗓️', 'fc4T', 'fc4P']].map(([i, t, p]) => `<div class="card"><h3>${i} ${tr(t)}</h3><p>${tr(p)}</p></div>`).join('')}</div>
  <div class="sec"><h2>${tr('facBadges')}</h2></div>
  <div class="grid g5">${BADGES.filter(b => b.fac).map(b => `<div class="card badge ${S.badges.includes(b.id) ? '' : 'lock'}"><div class="i" aria-hidden="true">${b.icon}</div><b class="small">${esc(T(b.t))}</b></div>`).join('')}</div>`;
V.cards = () => `<div class="no-print"><a href="#/training" class="mute">← ${tr('training')}</a><h1 style="margin-top:10px">${tr('printCards')}</h1><p class="mute">${tr('cardsIntro')}</p><button class="btn" onclick="print()">🖨️ ${tr('printAll')}</button></div>
  <div class="print-cards">${ACTIVITIES.map(a => `<div class="pcard-print card"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${esc(T(a.t))}</h3>${pill(DOMAINS[a.dom].c, DOMAINS[a.dom].icon + ' ' + esc(T(DOMAINS[a.dom].t)))}</div>${buildSVG(a.demo, { u: 12 })}<ol>${TL(a.steps).map(s => `<li>${esc(s)}</li>`).join('')}</ol><p class="small"><b>${tr('youNeed')}:</b> ${esc(T(a.mat))}. <b>${tr('useInstead')}</b> ${esc(T(a.local))}</p></div>`).join('')}</div>`;
V.module = id => {
  const m = MODULES.find(x => x.id == id); if (!m) return V.notfound();
  const hex = BRICK[m.c].hex;
  return `<a href="#/training" class="mute">← ${tr('allSessions')}</a>
  <div class="card" style="border-top:10px solid ${hex};margin-top:10px">${pill(hex, sessionLabel(m))}<h1 style="margin-top:10px">${esc(T(m.t))}</h1><p class="mute">${esc(T(m.sub))}</p>
    <h3>${tr('byEnd')}</h3><ul>${TL(m.goals).map(g => `<li>${esc(g)}</li>`).join('')}</ul></div>
  <div class="sec"><h2>${tr('keyIdeas')}</h2></div>
  <div class="grid g2">${m.ideas.map(x => `<div class="card"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${esc(T(x.h))}</h3>${listenBtn(T(x.h) + '. ' + T(x.p))}</div><p style="margin-top:8px">${esc(T(x.p))}</p></div>`).join('')}</div>
  <div class="sec"><h2>${tr('practice')}: ${esc(T(m.practice.h))}</h2></div>
  <ol class="steps">${TL(m.practice.steps).map(s => `<li style="--sc:${hex}"><span>${esc(s)}</span></li>`).join('')}</ol>
  <div class="card" style="margin-top:16px;background:#fffaf0"><h3>🤔 ${tr('reflect')}</h3><p style="margin:0">${esc(T(m.reflect))}</p></div>
  <div class="sec"><h2>${tr('quiz')}</h2><span class="mute small" id="qs" aria-live="polite"></span></div>
  <div class="grid g3 quiz">${m.quiz.map((q, qi) => `<div class="card"><b>${qi + 1}. ${esc(T(q.q))}</b>${TL(q.o).map((o, oi) => `<button data-q="${qi}" data-o="${oi}">${esc(o)}</button>`).join('')}</div>`).join('')}</div>
  <div class="row" style="justify-content:space-between;margin-top:20px">${m.id > 1 ? `<a class="btn alt" href="#/module/${m.id - 1}">← ${tf('sessionN', { n: m.id - 1 })}</a>` : '<span></span>'}${m.id < MODULES.length ? `<a class="btn" href="#/module/${m.id + 1}">${tf('sessionN', { n: m.id + 1 })} →</a>` : `<a class="btn" href="#/guide">📝 ${tr('makeGuide')} →</a>`}</div>`;
};
V.module.after = id => {
  const m = MODULES.find(x => x.id == id), right = new Set(); if (!m) return;
  document.querySelectorAll('[data-q]').forEach(b => b.onclick = () => {
    const q = +b.dataset.q, ok = +b.dataset.o === m.quiz[q].a;
    b.classList.add(ok ? 'ok' : 'no');
    if (ok) { right.add(q); b.parentElement.querySelectorAll('button').forEach(x => x.disabled = true); }
    $('#qs').textContent = tf('nCorrect', { n: right.size, g: m.quiz.length });
    if (right.size === m.quiz.length && !S.badges.includes('mod' + m.id)) { badge('mod' + m.id); star(3, '🎓 ' + tr('sessionDone')); }
  });
};

// ---------- Progress: stars, beads, badges and the blended-play panel ----------
V.progress = () => {
  const done = Object.keys(S.done).filter(id => ACT[id]);
  // The last 7 days: minutes on screen next to missions done for real.
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return d.toLocaleDateString('sv'); });
  const maxMin = Math.max(S.budget || 20, ...days.map(d => Math.ceil(screenSecs(d) / 60)));
  const dayRow = d => { const mins = Math.ceil(screenSecs(d) / 60), ms = (S.mlog || []).filter(x => x.d === d).length;
    const label = new Date(d + 'T12:00').toLocaleDateString((LANG || 'en') + '-ET', { weekday: 'short', numberingSystem: 'latn' });
    return `<tr><th scope="row">${esc(label)}</th><td><span style="display:inline-block;height:12px;border-radius:6px;background:var(--eth-green);vertical-align:middle;width:${Math.round(100 * mins / maxMin)}px" aria-hidden="true"></span> ${tf('mins', { n: mins })}</td><td>${'🌍'.repeat(Math.min(ms, 5))}${ms > 5 ? '+' : ''} ${ms}</td></tr>`; };
  return `<h1>🏅 ${tr('myProgress')}</h1>
  <div class="stats"><div class="card stat" style="--c:var(--y)"><span class="ic">⭐</span><div><span>${tr('stars')}</span><b>${S.stars}</b></div></div><div class="card stat" style="--c:var(--o)"><span class="ic">🔥</span><div><span>${tr('dayStreak')}</span><b>${streak()}</b></div></div><div class="card stat" style="--c:var(--g)"><span class="ic">🌍</span><div><span>${tr('missionsDone')}</span><b>${(S.mlog || []).length}</b></div></div></div>

  <div class="sec" id="blend"><h2>📱🌍 ${tr('blendPanel')}</h2>${screenMeter()}</div>
  <div class="card"><p class="mute" style="margin-top:0">${tr('blendPanelP')}</p>
    <div class="g-scroll"><table class="g-rubric"><thead><tr><th>${tr('day')}</th><th>📱 ${tr('screenTime')}</th><th>🌍 ${tr('missions')}</th></tr></thead><tbody>${days.map(dayRow).join('')}</tbody></table></div>
    <h3>${tr('budgetT')}</h3><p class="small mute" style="margin-top:0">${tr('budgetP')}</p>
    ${budgetChips()}
    <h3>${tr('pickPlace')}</h3>${placeChips(S.setting || 'all', 'data-setting')}
    <h3>${tr('language')}</h3>${langBar()}
    <p style="margin-bottom:0"><a class="btn alt" href="#/voice">🎙️ ${tr('voiceStudio')}</a> <a class="btn alt" href="#/missions">🌍 ${tr('allMissions')}</a></p></div>

  <div class="sec"><h2>${tr('beadCollarT')}</h2><span class="mute small">${tr('beadKey')}</span></div>
  <div class="card collar-card">${beadCollar()}<p class="mute small" style="margin:8px 0 0">${tf('beadsOf', { n: beadCount(), g: GAMES.length * 3 })}</p></div>
  <div class="sec"><h2>${tr('badgesT')}</h2></div>
  ${S.badges.length ? '' : `<div class="card center empty">${lambSVG()}<h3>${tr('noBadges')}</h3><p class="mute">${tr('noBadgesP')}</p><a class="btn" href="#/games">${tr('letsPlay')}</a></div>`}
  <div class="grid g5" style="margin-top:12px">${BADGES.filter(b => !b.fac).map(b => `<div class="card badge ${S.badges.includes(b.id) ? '' : 'lock'}"><div class="i" aria-hidden="true">${b.icon}</div><b>${esc(T(b.t))}</b><div class="small mute">${esc(T(b.how))}</div></div>`).join('')}</div>
  <div class="sec"><h2>${tr('actsDone')}</h2></div>
  <div class="card">${done.length ? done.map(id => `<div class="phrase"><a href="#/activity/${id}">${esc(T(ACT[id].t))}</a><span>${'⭐'.repeat(Math.min(S.done[id], 5))}</span></div>`).join('') : `<p class="mute" style="margin:0">${tr('noneYet')}</p>`}</div>
  <p class="small mute" style="margin-top:16px">${tr('savedHere')}</p>
  <button class="btn alt" id="reset">${tr('startAgain')}</button>`;
};
V.progress.after = () => {
  bindBudget();
  // Keeps language, place, budget and screen minutes (so a reset cannot buy more time): only the play record is cleared.
  $('#reset').onclick = () => { if (confirm(tr('resetQ'))) { S = { ...(window.structuredClone ? structuredClone(DEF) : JSON.parse(JSON.stringify(DEF))), lang: S.lang, setting: S.setting, budget: S.budget, seen: true, screen: S.screen, extra: S.extra, extraUsed: S.extraUsed }; save(); render(); } };
};

V.notfound = () => `<h1>${tr('notFound')}</h1><a class="btn" href="#/home">${tr('goHome')}</a>`;

// ---------- Router ----------
function render() {
  stopSpeech(); SND.music(false);
  // No language yet: the welcome page shows the language picker before anything else.
  // New visitors land on the welcome page; returning visitors go straight to Home.
  const [, r0 = 'home', arg] = (location.hash || (S.seen ? '#/home' : '#/welcome')).split('/');
  const r = LANG ? r0 : 'welcome';
  const view = V[r] && r !== 'notfound' ? V[r] : V.notfound;
  $('#view').innerHTML = view(arg);
  view.after && view.after(arg);
  if (typeof syncInstall === 'function') syncInstall();
  const navKey = { welcome: 'home', activity: 'activities', game: 'games', story: 'stories', module: 'training', cards: 'training', guide: 'guide', bricks: 'home', mission: 'missions', missions: 'missions', voice: 'mothers', lab: 'labs' }[r] || r;
  document.querySelectorAll('#nav a').forEach(a => { const on = a.dataset.r === navKey; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
}
window.addEventListener('hashchange', () => { render(); scrollTo(0, 0); $('#view').focus({ preventScroll: true }); });
// ---------- Install as an app (PWA) ----------
// Android Chrome and Edge fire beforeinstallprompt: we keep it and show our own button.
// iPhone Safari has no prompt, so the button opens step-by-step help instead.
let installEvt = null;
const isInstalled = () => !!window.EnkajiApp || matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
const INSTALL_STEPS = isIOS ? ['ios1', 'ios2', 'ios3'] : ['and1', 'and2', 'and3'];
function installApp() {
  if (installEvt) {
    installEvt.prompt();
    installEvt.userChoice.then(c => { if (c.outcome === 'accepted') toast('📲 ' + tr('installing')); installEvt = null; syncInstall(); });
    return;
  }
  $('#ihTitle').textContent = '📲 ' + tr('installT');
  $('#ihSteps').innerHTML = INSTALL_STEPS.map((k, i) => `<div class="ih-step"><b class="ih-n">${i + 1}</b><span>${tr(k)}</span></div>`).join('');
  $('#ihListen').hidden = LANG !== 'en'; $('#ihClose').textContent = tr('gotIt');
  const d = $('#installHelp'); d.showModal ? d.showModal() : d.setAttribute('open', '');
}
function syncInstall() {
  const show = !isInstalled();
  $('#installTop').hidden = !show;
  document.querySelectorAll('[data-install]').forEach(b => b.hidden = !show);
  if (window.EnkajiApp) document.querySelectorAll('[data-apk]').forEach(b => b.hidden = true);
}
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; syncInstall(); });
window.addEventListener('appinstalled', () => { installEvt = null; toast('🎉 ' + tr('installedOk')); syncInstall(); });
document.addEventListener('click', e => { if (e.target.closest('[data-install], #installTop')) installApp(); });
$('#ihClose').onclick = () => { stopSpeech(); const d = $('#installHelp'); d.close ? d.close() : d.removeAttribute('open'); };
$('#ihListen').onclick = () => speak(INSTALL_STEPS.map(k => plain(UI[k].en)).join(' '));
syncInstall();

$('#sideLang').innerHTML = langBar();
applyChrome();
updateLamb();
render();
REC.ready.then(() => /mothers|voice|story|mission/.test(location.hash) && render());
const sndBtn = $('#sndBtn'), sndIcon = () => { sndBtn.textContent = SND.on ? '🔊' : '🔇'; sndBtn.setAttribute('aria-pressed', SND.on); sndBtn.setAttribute('aria-label', tr('sound')); };
sndIcon(); sndBtn.onclick = () => { SND.toggle(); sndIcon(); toast(tr(SND.on ? 'soundOn' : 'soundOff')); };
// Offline: cache the site so it opens without signal.
if ('serviceWorker' in navigator && location.protocol === 'https:' && !window.EnkajiApp) navigator.serviceWorker.register('sw.js').catch(() => {});
