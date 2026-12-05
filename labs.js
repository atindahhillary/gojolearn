// Hands-on Labs: LEGO Education-style STEAM learning (5E: Engage, Explore, Explain, Elaborate, Evaluate)
// with two equal routes in Explore: an online simulated environment, or an offline build with local
// materials. Both routes fill the same results table, so the learning output is the same.
// Each simulation uses simple real-world physics so changing one thing changes the result as it would outside.
// Visible text is { en, am, om } read with T(); results rows may hold such objects too (the table reads them with T()).

const LAB_W = 800, LAB_H = 420;
const lab$ = (el, s) => el.querySelector(s);
const clampN = (v, a, b) => Math.max(a, Math.min(b, v));
const jitter = (v, p = .05) => v * (1 + (Math.random() * 2 - 1) * p); // real tests never give the same number twice
const YES = { en: 'Yes', am: 'አዎ', om: 'Eeyyee' }, NO = { en: 'No', am: 'አይደለም', om: 'Lakki' };
// The countryside backdrop every simulation sits in: bright sky, a 3D-rendered strip of hills, trees and a tukul
// (assets/lab-back.webp from tools/studio3d.html renderLabBack), and the ground. Sprites are 3D renders too.
function labScene(inner, { sky = ['#2fa8f5', '#bfe8ff'], ground = '#86cc52', groundY = 330, id = 'lb' } = {}) {
  return `<svg viewBox="0 0 ${LAB_W} ${LAB_H}" class="lab-svg" role="img">
  <defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs>
  <rect width="${LAB_W}" height="${LAB_H}" fill="url(#${id}s)"/>
  <circle cx="690" cy="70" r="30" fill="#ffe14a"/><circle cx="690" cy="70" r="46" fill="#ffe14a" opacity=".25"/>
  <image href="assets/lab-back.webp" y="${groundY - 150}" width="${LAB_W}" height="150"/>
  <rect y="${groundY}" width="${LAB_W}" height="${LAB_H - groundY}" fill="${ground}"/>
  ${inner}</svg>`;
}
const stoneSVG = (x, y, w = 46, h = 22) => `<image href="assets/lab-stone.webp" x="${x - w * .65}" y="${y - h}" width="${w * 1.3}" height="${h * 1.65}"/>`;
const jerrySVG = (x, y, s = 1) => `<image href="assets/lab-jerry.webp" x="${x - 26 * s}" y="${y - 62 * s}" width="${52 * s}" height="${65 * s}"/>`;

// ---------- 1. Ramp to the gate: pushes, slopes and how far things roll ----------
const SURF = { dust: { t: { en: 'Dusty path', am: 'አቧራማ መንገድ', om: 'Karaa awwaaraa' }, c: 0.06, col: '#d8b26a' }, grass: { t: { en: 'Short grass', am: 'አጭር ሣር', om: 'Marga gabaabaa' }, c: 0.13, col: '#7fae4a' }, sack: { t: { en: 'Sack cloth', am: 'ጆንያ', om: 'Kiisha' }, c: 0.2, col: '#b89a6e' } };
const RAMP_TXT = {
  stonesUnder: { en: 'Stones under the ramp', am: 'ከቁልቁለቱ ሥር ያሉ ድንጋዮች', om: 'Dhagaa tabba jalaa' },
  fewer: { en: 'Fewer stones', am: 'ድንጋይ ቀንሱ', om: "Dhagaa hir'isaa" },
  more: { en: 'More stones', am: 'ድንጋይ ጨምሩ', om: 'Dhagaa dabalaa' },
  ground: { en: 'Ground', am: 'መሬት', om: 'Lafa' },
  go: { en: '▶ Let the car roll', am: '▶ መኪናው ይንከባለል', om: '▶ Konkolaataan haa gangalatu' },
  cm: { en: 'centimetres', am: 'ሴንቲ ሜትር', om: 'saantimeetira' },
  gate: { en: 'GATE', am: 'በር', om: 'KARRA' },
};
const rampOut = (n, s) => ({ en: `Ramp: ${n} stone${n > 1 ? 's' : ''} high (${n * 8} cm). Ground: ${s.t.en}.`, am: `ቁልቁለት: ${n} ድንጋይ ከፍታ (${n * 8} ሳ.ሜ)። መሬት: ${s.t.am}።`, om: `Tabba: olka'iinsa dhagaa ${n} (cm ${n * 8}). Lafa: ${s.t.om}.` });
const rampOff = { en: 'It rolled right off the tape, more than 500 cm!', am: 'ከሜትሩ አልፎ ሄደ፣ ከ500 ሳ.ሜ በላይ!', om: 'Meetira darbee deeme, cm 500 ol!' };
const rampRolled = cm => ({ en: `It rolled ${cm} cm along the ground.`, am: `በመሬቱ ላይ ${cm} ሳ.ሜ ተንከባለለ።`, om: `Lafa irra cm ${cm} gangalate.` });
function simRamp(el, api) {
  let stones = 1, surf = 'dust', busy = false;
  const draw = () => {
    const h = stones * 22, top = 330 - h, s = SURF[surf];
    const tape = Array.from({ length: 11 }, (_, i) => { const x = 210 + i * 56; return `<line x1="${x}" y1="342" x2="${x}" y2="${i % 2 ? 350 : 356}" stroke="#2a1a12" stroke-width="2"/>${i % 2 ? '' : `<text x="${x}" y="372" font-size="13" text-anchor="middle" fill="#2a1a12" font-weight="700">${i * 50}</text>`}`; }).join('');
    el.querySelector('[data-sim]').innerHTML = labScene(`
      <rect x="200" y="330" width="600" height="90" fill="${s.col}"/>
      ${Array.from({ length: stones }, (_, i) => stoneSVG(46, 330 - 11 - i * 22)).join('')}
      <line x1="30" y1="${top}" x2="206" y2="330" stroke="#b07a4a" stroke-width="12" stroke-linecap="round"/>
      <rect x="200" y="338" width="580" height="8" fill="#ffd54f" stroke="#2a1a12" stroke-width="1.5"/>${tape}
      <text x="490" y="398" font-size="13" text-anchor="middle" fill="#2a1a12">${T(RAMP_TXT.cm)}</text>
      <g data-car transform="translate(40 ${top - 14})"><image href="assets/lab-car.webp" x="-26" y="-22" width="52" height="33"/></g>
      <g transform="translate(720 300)"><image href="assets/lab-pen.webp" x="-56" y="-24" width="112" height="70"/><text y="-28" text-anchor="middle" font-size="14" font-weight="800" fill="#2a1a12">${T(RAMP_TXT.gate)}</text></g>`, { id: 'rp' });
    lab$(el, '[data-out]').textContent = T(rampOut(stones, s));
  };
  el.innerHTML = `<div data-sim></div><div class="lab-ctl">
    <div class="row"><b>${T(RAMP_TXT.stonesUnder)}</b><button class="btn alt" data-st="-1" aria-label="${T(RAMP_TXT.fewer)}">➖</button><button class="btn alt" data-st="1" aria-label="${T(RAMP_TXT.more)}">➕</button></div>
    <div class="row"><b>${T(RAMP_TXT.ground)}</b>${Object.entries(SURF).map(([k, s]) => `<button class="chip" data-sf="${k}" aria-pressed="${k === surf}">${T(s.t)}</button>`).join('')}</div>
    <div class="row"><button class="btn big" data-go>${T(RAMP_TXT.go)}</button><span class="small mute" data-out></span></div></div>`;
  el.querySelectorAll('[data-st]').forEach(b => b.onclick = () => { if (busy) return; stones = clampN(stones + +b.dataset.st, 1, 4); SND.play('brick'); draw(); });
  el.querySelectorAll('[data-sf]').forEach(b => b.onclick = () => { if (busy) return; surf = b.dataset.sf; el.querySelectorAll('[data-sf]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
  lab$(el, '[data-go]').onclick = async () => {
    if (busy) return; busy = true; draw();
    // Energy at the bottom of a 1 m ramp, then rolling friction on the ground: d = (h - 0.03 m) / c.
    const h = stones * .08, cm = Math.round(clampN(jitter((h - .03) / SURF[surf].c * 100), 5, 520));
    const car = lab$(el, '[data-car]'), top = 330 - stones * 22 - 14, endX = 210 + Math.min(cm, 500) * 1.12, t0 = performance.now(), T1 = 650, T2 = 900 + cm * 3;
    SND.play('whoosh');
    await new Promise(res => { const step = now => { const t = now - t0; let x, y;
      if (t < T1) { const p = (t / T1) ** 2; x = 40 + p * 166; y = top + p * (330 - 14 - top); }
      else { const p = Math.min(1, (t - T1) / T2), e = 1 - (1 - p) ** 2; x = 206 + e * (endX - 206); y = 316; }
      car.setAttribute('transform', `translate(${x} ${y})`); if (t < T1 + T2 && el.isConnected) requestAnimationFrame(step); else res(); }; requestAnimationFrame(step); });
    busy = false;
    const msg = cm > 500 ? rampOff : rampRolled(cm);
    lab$(el, '[data-out]').textContent = T(msg); api.record({ stones, ground: SURF[surf].t, cm: cm > 500 ? '500+' : cm }); api.say(msg);
  };
  draw();
}

// ---------- 2. Water from the well: pulleys trade pulling force for rope length ----------
const PULL = { straight: { t: { en: 'Pull straight up', am: 'ቀጥ አድርጎ ወደ ላይ', om: 'Kallattiin ol' }, ma: 1, cap: 8, n: 0 }, one: { t: { en: 'One pulley', am: 'አንድ መዘውር', om: 'Geengoo tokko' }, ma: 1, cap: 14, n: 1 }, two: { t: { en: 'Two pulleys', am: 'ሁለት መዘውሮች', om: 'Geengoo lama' }, ma: 2, cap: 14, n: 2 } };
const PULL_TXT = {
  down: { en: 'pulls down', am: 'ወደ ታች ትስባለች', om: 'gadi harkisti' },
  up: { en: 'pulls up', am: 'ወደ ላይ ትስባለች', om: 'ol harkisti' },
  meter: { en: 'PULL', am: 'መሳብ', om: 'HARKISA' },
  how: { en: 'How to pull', am: 'እንዴት እንሳብ', om: 'Akkamitti haa harkisnu' },
  water: { en: 'Water', am: 'ውሃ', om: 'Bishaan' },
  need: { en: 'Pull needed', am: 'የሚያስፈልግ መሳብ', om: 'Harkisa barbaachisu' },
  go: { en: '💪 Pull the water up', am: '💪 ውሃውን እንሳብ', om: '💪 Bishaan ol haa harkisnu' },
};
const litresT = l => ({ en: `${l} litres`, am: `${l} ሊትር`, om: `liitira ${l}` });
const pullOk = (force, rope, who) => who
  ? { en: `Lifted! It took a ${force} kg pull, and Selam pulled ${rope} metres of rope.`, am: `ተነሣ! ${force} ኪ.ግ መሳብ አስፈለገ፣ ሰላም ${rope} ሜትር ገመድ ሳበች።`, om: `Ol ka'e! Harkisa kg ${force} barbaachise, Selam funyoo meetira ${rope} harkifte.` }
  : { en: `Lifted! It took a ${force} kg pull, and you pulled ${rope} metres of rope.`, am: `ተነሣ! ${force} ኪ.ግ መሳብ አስፈለገ፣ ${rope} ሜትር ገመድ ሳባችሁ።`, om: `Ol ka'e! Harkisa kg ${force} barbaachise, funyoo meetira ${rope} harkiftan.` };
const pullFail = (force, who) => who
  ? { en: `Too heavy! It needs a ${force} kg pull. Selam sat down! Try another way to pull.`, am: `በጣም ከባድ ነው! ${force} ኪ.ግ መሳብ ያስፈልጋል። ሰላም ተቀመጠች! ሌላ መንገድ እንሞክር።`, om: `Baay'ee ulfaata! Harkisa kg ${force} barbaada. Selam teessee! Karaa biraa haa yaallu.` }
  : { en: `Too heavy! It needs a ${force} kg pull. Try another way to pull.`, am: `በጣም ከባድ ነው! ${force} ኪ.ግ መሳብ ያስፈልጋል። ሌላ መንገድ እንሞክር።`, om: `Baay'ee ulfaata! Harkisa kg ${force} barbaada. Karaa biraa haa yaallu.` };
function simPulley(el, api) {
  let set = 'one', litres = 10, busy = false;
  const draw = (lift = 0, strain = 0) => {
    const p = PULL[set], canY = 380 - lift * 190, pulleys = p.n >= 1 ? `<image href="assets/lab-pulley.webp" x="376" y="68" width="48" height="48"/>` : '';
    const lower = p.n === 2 ? `<image href="assets/lab-pulley.webp" x="381" y="${canY - 89}" width="38" height="38"/>` : '';
    const rope = p.n === 0 ? `<line x1="400" y1="40" x2="400" y2="${canY - 50}" stroke="#c8a165" stroke-width="4"/>`
      : p.n === 1 ? `<path d="M400 ${canY - 50} V72 M420 92 L560 ${300}" stroke="#c8a165" stroke-width="4" fill="none"/>`
      : `<path d="M384 ${canY - 70} V92 M416 ${canY - 70} V92 M420 92 L560 300 M400 ${canY - 54} V${canY - 50}" stroke="#c8a165" stroke-width="4" fill="none"/>`;
    el.querySelector('[data-sim]').innerHTML = labScene(`
      <rect x="300" y="250" width="200" height="170" fill="#4e342e"/><image href="assets/lab-well.webp" x="280" y="196" width="240" height="143"/>
      <rect x="296" y="40" width="12" height="210" fill="#6d4c41"/><rect x="492" y="40" width="12" height="210" fill="#6d4c41"/><rect x="290" y="32" width="220" height="14" rx="4" fill="#795548"/>
      ${rope}${pulleys}${lower}<g transform="translate(400 ${canY})${strain ? ` rotate(${strain})` : ''}">${jerrySVG(0, 0, 1 + litres / 40)}</g>
      ${p.n ? `<image href="assets/av-girl.webp" x="530" y="250" width="70" height="70"/><text x="565" y="335" font-size="12" text-anchor="middle" font-weight="700" fill="#2a1a12">${T(PULL_TXT.down)}</text>` : `<image href="assets/av-girl.webp" x="420" y="0" width="56" height="56"/><text x="448" y="66" font-size="12" text-anchor="middle" font-weight="700" fill="#fff">${T(PULL_TXT.up)}</text>`}
      <g transform="translate(650 120)"><rect x="-40" y="-60" width="80" height="150" rx="10" fill="#fff" stroke="#2a1a12" stroke-width="2"/><text y="-40" text-anchor="middle" font-size="12" font-weight="800">${T(PULL_TXT.meter)}</text>
        <rect x="-14" y="-28" width="28" height="104" fill="#eee"/><rect data-meter x="-14" y="76" width="28" height="0" fill="#43A047"/><text data-mtxt y="88" dy="18" text-anchor="middle" font-size="13" font-weight="800">0 kg</text></g>`, { id: 'pl', ground: '#7cc84c', groundY: 250 });
  };
  el.innerHTML = `<div data-sim></div><div class="lab-ctl">
    <div class="row"><b>${T(PULL_TXT.how)}</b>${Object.entries(PULL).map(([k, p]) => `<button class="chip" data-ps="${k}" aria-pressed="${k === set}">${T(p.t)}</button>`).join('')}</div>
    <div class="row"><b>${T(PULL_TXT.water)}</b>${[5, 10, 20].map(l => `<button class="chip" data-l="${l}" aria-pressed="${l === litres}">${T(litresT(l))}</button>`).join('')}</div>
    <div class="row"><button class="btn big" data-go>${T(PULL_TXT.go)}</button><span class="small mute" data-out></span></div></div>`;
  el.querySelectorAll('[data-ps]').forEach(b => b.onclick = () => { if (busy) return; set = b.dataset.ps; el.querySelectorAll('[data-ps]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
  el.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { if (busy) return; litres = +b.dataset.l; el.querySelectorAll('[data-l]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
  lab$(el, '[data-go]').onclick = async () => {
    if (busy) return; busy = true;
    // 1 litre of water weighs 1 kg. Each pulley loses a little to friction. Two pulleys halve the pull but double the rope.
    const p = PULL[set], force = +(litres * (1 + .06 * p.n) / p.ma).toFixed(1), rope = 2 * p.ma, ok = force <= p.cap;
    const m = lab$(el, '[data-meter]'), mt = lab$(el, '[data-mtxt]'), hgt = Math.min(104, force / 22 * 104);
    m.setAttribute('height', hgt); m.setAttribute('y', 76 - hgt); m.setAttribute('fill', ok ? '#43A047' : '#E53935'); mt.textContent = force + ' kg';
    if (!ok) { for (const a of [4, -4, 3, -3, 0]) { draw(0, a); const m2 = lab$(el, '[data-meter]'); m2.setAttribute('height', hgt); m2.setAttribute('y', 76 - hgt); m2.setAttribute('fill', '#E53935'); lab$(el, '[data-mtxt]').textContent = force + ' kg'; await wait(90); } }
    else { const t0 = performance.now(); SND.play('whoosh'); await new Promise(res => { const step = now => { const k = Math.min(1, (now - t0) / (1200 * p.ma)); draw(k); const m2 = lab$(el, '[data-meter]'); m2.setAttribute('height', hgt); m2.setAttribute('y', 76 - hgt); lab$(el, '[data-mtxt]').textContent = force + ' kg'; if (k < 1 && el.isConnected) requestAnimationFrame(step); else res(); }; requestAnimationFrame(step); }); SND.play('clink'); }
    busy = false;
    const msg = ok ? pullOk(force, rope) : pullFail(force);
    lab$(el, '[data-out]').textContent = T(msg); api.record({ way: p.t, litres, pull: force + ' kg', rope: rope + ' m', lifted: ok ? YES : NO }); api.say(msg);
  };
  draw();
}

// ---------- 3. The see-saw: balancing weights on a lever ----------
const LOADS = { girl: { t: 'Selam', kg: 20, img: 'assets/av-girl.webp' }, boy: { t: 'Obsa', kg: 25, img: 'assets/av-boy.webp' }, mama: { t: { en: 'Mama', am: 'እማዬ', om: 'Aayyoo' }, kg: 60, img: 'assets/av-mama.webp' }, stone: { t: { en: 'Stone', am: 'ድንጋይ', om: 'Dhagaa' }, kg: 5 }, jerry: { t: { en: 'Jerrycan', am: 'ጀሪካን', om: 'Jeerikaanii' }, kg: 10 } };
const SEE_TXT = {
  choose: { en: 'Choose who or what to place', am: 'ማንን ወይም ምንን እናስቀምጥ', om: "Eenyu ykn maal haa kaa'nu" },
  hint: { en: 'Then tap a seat on the plank. Seats are numbered by how far they are from the middle. Tap again to take it off.', am: 'ከዚያ በሳንቃው ላይ መቀመጫ ንኩ። መቀመጫዎቹ ከመሃሉ ባላቸው ርቀት ተቆጥረዋል። ለማንሣት እንደገና ንኩ።', om: "Achii teessoo saanqaa irraa tuqaa. Teessoowwan fageenya giddugala irraa qabaniin lakkaa'aman. Kaasuuf ammas tuqaa." },
  hint3d: { en: 'Then tap a white seat on the plank (or a number below). Seats are numbered by how far they are from the middle. Tap again to take it off. Drag to look around.', am: 'ከዚያ በሳንቃው ላይ ነጭ መቀመጫ (ወይም ከታች ያለ ቁጥር) ንኩ። መቀመጫዎቹ ከመሃሉ ባላቸው ርቀት ተቆጥረዋል። ለማንሣት እንደገና ንኩ። ዙሪያውን ለማየት ጎትቱ።', om: "Achii teessoo adii saanqaa irraa (ykn lakkoofsa gadii) tuqaa. Teessoowwan fageenya giddugala irraa qabaniin lakkaa'aman. Kaasuuf ammas tuqaa. Naannoo ilaaluuf harkisaa." },
  record: { en: '📝 Record this test', am: '📝 ይህን ሙከራ እንመዝግብ', om: '📝 Yaalii kana haa galmeessinu' },
  empty: { en: '↩ Empty the plank', am: '↩ ሳንቃውን ባዶ እናድርግ', om: '↩ Saanqaa haa duwwaa goonu' },
  nothing: { en: 'nothing', am: 'ምንም', om: 'homaa' },
  good: { en: 'Balanced! Well done.', am: 'ተመዛዘነ! ጎበዝ!', om: "Madaalame! Baay'ee gaarii!" },
  notYet: { en: 'Not balanced yet. Move someone nearer or further from the middle.', am: 'ገና አልተመዛዘነም። አንዱን ወደ መሃሉ አቅርቡ ወይም አርቁ።', om: 'Ammallee hin madaalamne. Tokko giddugalatti dhiheessaa ykn fageessaa.' },
};
// Turning forces line, shared with the 3D lab.
const seeOut = (L, R) => { const v = Math.abs(L - R) <= 2 ? { en: 'Balanced!', am: 'ተመዛዘነ!', om: 'Madaalame!' } : L > R ? { en: 'The left side goes down.', am: 'የግራው ወገን ወደ ታች ይወርዳል።', om: "Gamni bitaa gadi bu'a." } : { en: 'The right side goes down.', am: 'የቀኙ ወገን ወደ ታች ይወርዳል።', om: "Gamni mirgaa gadi bu'a." };
  return T({ en: `Left turning force: ${L}. Right turning force: ${R}. ${v.en}`, am: `የግራ ማዞሪያ ኃይል: ${L}። የቀኝ ማዞሪያ ኃይል: ${R}። ${v.am}`, om: `Humna naanneessuu bitaa: ${L}. Humna naanneessuu mirgaa: ${R}. ${v.om}` }); };
const seatAt = (k, n) => { const name = T(LOADS[k].t); return T({ en: `${name} at ${n}`, am: `${name} በ${n}`, om: `${name} ${n} irratti` }); };
function simSeesaw(el, api) {
  const seats = {}; let pick = 'girl', angle = 0, raf = 0;
  const torque = () => Object.entries(seats).reduce((s, [pos, k]) => s + (+pos) * LOADS[k].kg, 0);
  const draw = () => {
    const sx = p => p * 75;
    const items = Object.entries(seats).map(([pos, k]) => { const L = LOADS[k], x = sx(+pos);
      return L.img ? `<image href="${L.img}" x="${x - 30}" y="-66" width="60" height="60"/>` : k === 'stone' ? stoneSVG(x, -12, 40, 22) : jerrySVG(x, 0, .9); }).join('');
    const slots = [-4, -3, -2, -1, 1, 2, 3, 4].map(p => `<circle cx="${sx(p)}" cy="2" r="7" fill="${seats[p] ? '#2a1a12' : '#fff'}" stroke="#2a1a12" stroke-width="2" data-pos="${p}" class="lab-slot"/><text x="${sx(p)}" y="26" font-size="12" text-anchor="middle" font-weight="700">${Math.abs(p)}</text>`).join('');
    el.querySelector('[data-sim]').innerHTML = labScene(`
      <path d="M370 330 L400 286 L430 330Z" fill="#6d4c41" stroke="#2a1a12" stroke-width="3"/>
      <g transform="translate(400 282) rotate(${(angle * 180 / Math.PI).toFixed(2)})"><rect x="-320" y="-6" width="640" height="14" rx="5" fill="#a1887f" stroke="#2a1a12" stroke-width="3"/>${slots}${items}</g>`, { id: 'ss' });
    el.querySelectorAll('.lab-slot').forEach(c => c.onclick = () => place(+c.dataset.pos));
  };
  const settle = () => { cancelAnimationFrame(raf); const tq = torque(), target = clampN(tq * .0022, -.2, .2);
    const step = () => { angle += (target - angle) * .12; draw(); if (Math.abs(target - angle) > .001 && el.isConnected) raf = requestAnimationFrame(step); }; step();
    const L = Object.entries(seats).filter(([p]) => p < 0).reduce((s, [p, k]) => s - p * LOADS[k].kg, 0), R = Object.entries(seats).filter(([p]) => p > 0).reduce((s, [p, k]) => s + p * LOADS[k].kg, 0);
    lab$(el, '[data-out]').textContent = seeOut(L, R);
    return { L, R };
  };
  const place = pos => { if (seats[pos]) delete seats[pos]; else seats[pos] = pick; SND.play('tap'); settle(); };
  el.innerHTML = `<div data-sim></div><div class="lab-ctl">
    <div class="row"><b>${T(SEE_TXT.choose)}</b>${Object.entries(LOADS).map(([k, L]) => `<button class="chip" data-pk="${k}" aria-pressed="${k === pick}">${T(L.t)} (${L.kg} kg)</button>`).join('')}</div>
    <p class="small mute" style="margin:4px 0">${T(SEE_TXT.hint)}</p>
    <div class="row"><button class="btn big" data-go>${T(SEE_TXT.record)}</button><button class="btn alt" data-clear>${T(SEE_TXT.empty)}</button><span class="small mute" data-out></span></div></div>`;
  el.querySelectorAll('[data-pk]').forEach(b => b.onclick = () => { pick = b.dataset.pk; el.querySelectorAll('[data-pk]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
  lab$(el, '[data-clear]').onclick = () => { for (const k in seats) delete seats[k]; settle(); };
  lab$(el, '[data-go]').onclick = () => {
    const { L, R } = settle(), side = s => Object.entries(seats).filter(([p]) => s * p > 0).map(([p, k]) => seatAt(k, Math.abs(p))).join(' + ') || T(SEE_TXT.nothing);
    const bal = Math.abs(L - R) <= 2;
    api.record({ left: side(-1), right: side(1), balanced: bal ? YES : NO }); api.say(bal ? SEE_TXT.good : SEE_TXT.notYet);
  };
  settle();
}

// ---------- 4. A bridge over the stream: engineering design with a budget ----------
const BMAT = { reeds: { t: { en: 'Reeds', am: 'ሸንበቆ', om: 'Shambaqqoo' }, s: 1, cost: 10, col: '#c5b35a' }, sticks: { t: { en: 'Sticks', am: 'እንጨቶች', om: 'Ulee' }, s: 2, cost: 20, col: '#8d6e63' }, timber: { t: { en: 'Timber planks', am: 'ሳንቃዎች', om: 'Saanqaa' }, s: 4, cost: 40, col: '#6d4c41' } };
const BDES = { beam: { t: { en: 'Flat beam', am: 'ጠፍጣፋ ምሰሶ', om: 'Utubaa diriiraa' }, f: 1, parts: 2 }, arch: { t: { en: 'Arch', am: 'ቅስት', om: 'Qaansa' }, f: 2.2, parts: 3 }, truss: { t: { en: 'Triangles (truss)', am: 'ሦስት ማዕዘኖች', om: 'Rog-sadee' }, f: 3, parts: 4 } };
const BUDGET = 100;
const BR_TXT = {
  stream: { en: 'STREAM', am: 'ጅረት', om: 'LAGA' },
  shape: { en: 'Shape', am: 'ቅርጽ', om: 'Bifa' },
  material: { en: 'Material', am: 'ቁስ', om: 'Meeshaa' },
  go: { en: '🐄 Test: add toy cows', am: '🐄 ሙከራ: የአሻንጉሊት ላሞችን እንጨምር', om: '🐄 Yaalii: loon taphaa haa dabalnu' },
  go3d: { en: '🐄 Test: walk the cows across', am: '🐄 ሙከራ: ላሞቹን እናሻግር', om: '🐄 Yaalii: loon haa ceesisnu' },
};
const birrT = n => ({ en: `${n} birr`, am: `${n} ብር`, om: `qarshii ${n}` });
const brCost = c => T({ en: `Cost: ${c} of ${BUDGET} birr${c > BUDGET ? ' (too much!)' : ''}`, am: `ወጪ: ${c} ከ${BUDGET} ብር${c > BUDGET ? ' (በጣም ብዙ!)' : ''}`, om: `Baasii: qarshii ${BUDGET} keessaa ${c}${c > BUDGET ? " (baay'ee dha!)" : ''}` });
const brPart = m => T({ en: `${T(m.t)} (${m.cost} birr a part)`, am: `${T(m.t)} (ለአንድ ቁራጭ ${m.cost} ብር)`, om: `${T(m.t)} (kutaa tokkoof qarshii ${m.cost})` });
const brOver = c => ({ en: `Over budget! That bridge costs ${c} birr. Choose a cheaper material or shape.`, am: `ከበጀት በላይ! ያ ድልድይ ${c} ብር ያስወጣል። ርካሽ ቁስ ወይም ቅርጽ እንምረጥ።`, om: `Baajata ol! Riqichi sun qarshii ${c} baasa. Meeshaa ykn bifa rakasaa haa filannu.` });
const brCrash = (n, swim) => swim
  ? { en: `Crash! It held ${n} cows, then broke. The toy cows are swimming in the stream!`, am: `ተሰበረ! ${n} ላሞችን ተሸከመ፣ ከዚያ ተሰበረ። የአሻንጉሊት ላሞቹ ጅረቱ ውስጥ እየዋኙ ነው!`, om: `Cabe! Loon ${n} baatee booda cabe. Loon taphaa laga keessa daakaa jiru!` }
  : { en: `Crash! It held ${n} cows, then broke. The toy cows fell in the stream.`, am: `ተሰበረ! ${n} ላሞችን ተሸከመ፣ ከዚያ ተሰበረ። የአሻንጉሊት ላሞቹ ጅረቱ ውስጥ ወደቁ።`, om: `Cabe! Loon ${n} baatee booda cabe. Loon taphaa laga keessa kufan.` };
const brHeld = n => ({ en: `Amazing! It held all ${n} cows and did not break.`, am: `ድንቅ! ${n}ቱንም ላሞች ተሸከመ፣ አልተሰበረም።`, om: `Dinqii! Loon ${n} hunda baate, hin cabne.` });
function simBridge(el, api) {
  let mat = 'sticks', des = 'beam', load = 0, broken = false, busy = false;
  const cap = () => Math.floor(BMAT[mat].s * BDES[des].f * 1.5), cost = () => BMAT[mat].cost * BDES[des].parts;
  const draw = () => {
    const c = BMAT[mat].col, sag = broken ? 0 : Math.min(1, load / Math.max(1, cap())) * 26, y = 250 + sag;
    const deck = broken ? `<path d="M150 250 L330 300 M470 300 L650 250" stroke="${c}" stroke-width="12" stroke-linecap="round"/>`
      : `<path d="M150 250 Q400 ${y + sag} 650 250" stroke="${c}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
    const extra = broken ? '' : des === 'arch' ? `<path d="M170 300 Q400 ${170 + sag} 630 300" stroke="${c}" stroke-width="8" fill="none"/>${[230, 300, 400, 500, 570].map(x => `<line x1="${x}" y1="${250 + sag * .8}" x2="${x}" y2="${300 - Math.sin((x - 170) / 460 * Math.PI) * (130 - sag)}" stroke="${c}" stroke-width="4"/>`).join('')}`
      : des === 'truss' ? Array.from({ length: 8 }, (_, i) => { const x1 = 150 + i * 62.5, x2 = x1 + 62.5; return `<path d="M${x1} ${250 + sag * Math.sin(i / 8 * Math.PI)} L${x1 + 31} ${205 + sag} L${x2} ${250 + sag * Math.sin((i + 1) / 8 * Math.PI)}" stroke="${c}" stroke-width="4" fill="none"/>`; }).join('') + `<line x1="181" y1="${205 + sag}" x2="619" y2="${205 + sag}" stroke="${c}" stroke-width="4"/>` : '';
    const cows = Array.from({ length: Math.min(load, 18) }, (_, i) => broken ? `<image href="assets/cow-brown.webp" x="${300 + (i % 6) * 34}" y="${340 + Math.floor(i / 6) * 14}" width="40" height="34" opacity=".9"/>` : `<image href="assets/cow-brown.webp" x="${190 + (i % 9) * 46}" y="${y - 40 - Math.floor(i / 9) * 26}" width="44" height="38"/>`).join('');
    el.querySelector('[data-sim]').innerHTML = labScene(`
      <rect y="270" width="800" height="150" fill="#86cc52"/><path d="M150 270 Q400 300 650 270 L650 420 L150 420Z" fill="#4fb3e8"/>
      ${[200, 330, 470, 600].map(x => `<path d="M${x} 330 q12 -6 24 0" stroke="#fff" stroke-width="3" fill="none"/>`).join('')}
      <rect x="90" y="250" width="70" height="40" fill="#8d6e63"/><rect x="640" y="250" width="70" height="40" fill="#8d6e63"/>
      ${extra}${deck}${cows}<text x="400" y="400" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">${T(BR_TXT.stream)}</text>`, { id: 'br', groundY: 270 });
    lab$(el, '[data-cost]').textContent = brCost(cost());
  };
  el.innerHTML = `<div data-sim></div><div class="lab-ctl">
    <div class="row"><b>${T(BR_TXT.shape)}</b>${Object.entries(BDES).map(([k, d]) => `<button class="chip" data-ds="${k}" aria-pressed="${k === des}">${T(d.t)}</button>`).join('')}</div>
    <div class="row"><b>${T(BR_TXT.material)}</b>${Object.entries(BMAT).map(([k, m]) => `<button class="chip" data-mt="${k}" aria-pressed="${k === mat}">${brPart(m)}</button>`).join('')}</div>
    <div class="row"><b data-cost></b></div>
    <div class="row"><button class="btn big" data-go>${T(BR_TXT.go)}</button><span class="small mute" data-out></span></div></div>`;
  const reset = () => { load = 0; broken = false; draw(); };
  el.querySelectorAll('[data-ds]').forEach(b => b.onclick = () => { if (busy) return; des = b.dataset.ds; el.querySelectorAll('[data-ds]').forEach(x => x.setAttribute('aria-pressed', x === b)); reset(); });
  el.querySelectorAll('[data-mt]').forEach(b => b.onclick = () => { if (busy) return; mat = b.dataset.mt; el.querySelectorAll('[data-mt]').forEach(x => x.setAttribute('aria-pressed', x === b)); reset(); });
  lab$(el, '[data-go]').onclick = async () => {
    if (busy) return; if (cost() > BUDGET) { const m = brOver(cost()); lab$(el, '[data-out]').textContent = T(m); api.say(m); return; }
    busy = true; reset();
    // A bridge holds about 1.5 toy cows per unit of strength; shape multiplies the material's strength.
    const max = cap();
    while (el.isConnected) { load++; SND.play('moo'); draw(); await wait(380); if (load > max) { broken = true; SND.play('no'); draw(); break; } if (load >= 18) break; }
    busy = false;
    const held = broken ? load - 1 : load, msg = broken ? brCrash(held) : brHeld(held);
    lab$(el, '[data-out]').textContent = T(msg); api.record({ shape: BDES[des].t, material: BMAT[mat].t, cost: birrT(cost()), cows: held }); api.say(msg);
  };
  draw();
}

// ---------- 5. Keep the tukul dry: testing roof materials in a storm ----------
const ROOF = { thatch: { t: { en: 'Dry grass thatch', am: 'የደረቅ ሣር ክዳን', om: 'Cita marga gogaa' }, leak: .05, col: '#cfa45a' }, leaves: { t: { en: 'Enset leaves', am: 'የእንሰት ቅጠሎች', om: 'Baala warqee' }, leak: .15, col: '#6fae3a' }, plastic: { t: { en: 'Plastic sheet', am: 'ፕላስቲክ', om: 'Laastikii' }, leak: .02, col: '#64b5f6' }, card: { t: { en: 'Cardboard', am: 'ካርቶን', om: 'Kaartoonii' }, leak: .3, col: '#b08a5a' } };
const SLOPE = { flat: { t: { en: 'Flat', am: 'ጠፍጣፋ', om: 'Diriiraa' }, a: 8, f: 1.6 }, gentle: { t: { en: 'Gentle slope', am: 'ትንሽ ዝንባሌ', om: "Jal'ina xiqqaa" }, a: 22, f: 1 }, steep: { t: { en: 'Steep slope', am: 'ቁልቁል', om: "Jal'ina guddaa" }, a: 40, f: .5 } };
const ROOF_TXT = {
  roof: { en: 'Roof', am: 'ጣሪያ', om: 'Bantii' },
  slope: { en: 'Slope', am: 'ዝንባሌ', om: "Jal'ina" },
  go: { en: '🌧️ Make it rain', am: '🌧️ ዝናብ እናዝንብ', om: '🌧️ Bokkaa haa roobsinu' },
};
const mlInside = ml => T({ en: `${ml} ml inside`, am: `ውስጥ ${ml} ሚ.ሊ`, om: `Keessa ml ${ml}` });
const roofMsg = ml => ml < 40
  ? { en: `Dry! Only ${ml} ml of water got inside the tukul.`, am: `ደረቅ ነው! ወደ ጎጆው የገባው ${ml} ሚ.ሊ ውሃ ብቻ ነው።`, om: `Gogaa dha! Bishaan ml ${ml} qofatu gojoo seene.` }
  : { en: `Drip, drip! ${ml} ml of water got inside the tukul.`, am: `ጠብ፣ ጠብ! ${ml} ሚ.ሊ ውሃ ወደ ጎጆው ገባ።`, om: `Tif, tif! Bishaan ml ${ml} gojoo seene.` };
function simRoof(el, api) {
  let roof = 'thatch', slope = 'gentle', busy = false;
  const draw = (rain = 0, water = 0) => {
    const r = ROOF[roof], a = SLOPE[slope].a * Math.PI / 180, peak = 200 - Math.tan(a) * 150;
    const drops = rain ? Array.from({ length: 60 }, (_, i) => { const x = (i * 53 + rain * 7) % 800, y = (i * 37 + rain * 23) % 300; return `<line x1="${x}" y1="${y}" x2="${x - 4}" y2="${y + 14}" stroke="#7fd0ff" stroke-width="2"/>`; }).join('') : '';
    const inside = rain && r.leak * SLOPE[slope].f > .04 ? Array.from({ length: 4 }, (_, i) => `<circle cx="${370 + i * 22}" cy="${210 + ((rain * 9 + i * 30) % 80)}" r="3" fill="#4fc3f7"/>`).join('') : '';
    const cupH = Math.min(46, water / 160 * 46);
    el.querySelector('[data-sim]').innerHTML = labScene(`${drops}
      <rect x="260" y="200" width="300" height="130" fill="#b9814f" stroke="#2a1a12" stroke-width="3"/><rect x="270" y="210" width="280" height="120" fill="#5d4037"/>
      <path d="M240 210 L410 ${peak} L580 210Z" fill="${r.col}" stroke="#2a1a12" stroke-width="3"/>${roof === 'card' && rain > 40 ? `<path d="M380 ${peak + 30} q10 20 30 6" stroke="#6d4c41" stroke-width="3" fill="none"/>` : ''}
      ${inside}<g transform="translate(410 330)"><path d="M-20 -50 L-16 0 H16 L20 -50Z" fill="#fff" fill-opacity=".6" stroke="#2a1a12" stroke-width="2"/><rect x="-17" y="${-cupH}" width="34" height="${cupH}" fill="#4fc3f7"/></g>
      <text x="410" y="352" text-anchor="middle" font-size="13" font-weight="800" fill="#2a1a12">${mlInside(Math.round(water))}</text>`,
      { id: 'rf', sky: rain ? ['#5b6f86', '#9fb3c8'] : ['#2fa8f5', '#bfe8ff'] });
  };
  el.innerHTML = `<div data-sim></div><div class="lab-ctl">
    <div class="row"><b>${T(ROOF_TXT.roof)}</b>${Object.entries(ROOF).map(([k, r]) => `<button class="chip" data-rf="${k}" aria-pressed="${k === roof}">${T(r.t)}</button>`).join('')}</div>
    <div class="row"><b>${T(ROOF_TXT.slope)}</b>${Object.entries(SLOPE).map(([k, s]) => `<button class="chip" data-sl="${k}" aria-pressed="${k === slope}">${T(s.t)}</button>`).join('')}</div>
    <div class="row"><button class="btn big" data-go>${T(ROOF_TXT.go)}</button><span class="small mute" data-out></span></div></div>`;
  el.querySelectorAll('[data-rf]').forEach(b => b.onclick = () => { if (busy) return; roof = b.dataset.rf; el.querySelectorAll('[data-rf]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
  el.querySelectorAll('[data-sl]').forEach(b => b.onclick = () => { if (busy) return; slope = b.dataset.sl; el.querySelectorAll('[data-sl]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
  lab$(el, '[data-go]').onclick = async () => {
    if (busy) return; busy = true;
    // One storm pours 500 ml on the roof. Water inside = 500 x how much the roof leaks x how slowly it runs off.
    // Cardboard soaks up rain and leaks more the longer it rains.
    const total = jitter(500 * ROOF[roof].leak * SLOPE[slope].f * (roof === 'card' ? 1.4 : 1), .08);
    for (let f = 1; f <= 60 && el.isConnected; f++) { draw(f, total * f / 60); await wait(55); }
    busy = false;
    const ml = Math.round(total), msg = roofMsg(ml);
    lab$(el, '[data-out]').textContent = T(msg); api.record({ roof: ROOF[roof].t, slope: SLOPE[slope].t, water: ml + ' ml' }); api.say(msg);
  };
  draw();
}

// ---------- 6. Code the herder: sequences, loops and debugging ----------
const HERD_LEVELS = [
  { start: [0, 2], pen: [4, 2], rocks: [], hint: { en: 'Take the calf straight to the pen.', am: 'ጥጃዋን ቀጥታ ወደ ጋጣው ውሰዱ።', om: 'Jabbii kallattiin gara moonaatti geessaa.' } },
  { start: [0, 2], pen: [5, 2], rocks: [[2, 2], [2, 3]], hint: { en: 'An acacia is in the way. Go around it.', am: 'ግራር መንገዱ ላይ አለ። ዙሩበት።', om: 'Muki laaftoo karaa irra jira. Naannessaa darbaa.' } },
  { start: [0, 4], pen: [6, 0], rocks: [[1, 3], [3, 1], [5, 3], [4, 4]], hint: { en: 'A long walk. Use Repeat to make your code shorter.', am: 'ረጅም መንገድ ነው። ኮዱን ለማሳጠር ድገምን ተጠቀሙ።', om: "Deemsa dheeraa. Koodii gabaabsuuf Irra Deebi'i fayyadamaa." } },
];
const DIRS = { up: [0, -1, '⬆️', { en: 'up', am: 'ላይ', om: 'ol' }], down: [0, 1, '⬇️', { en: 'down', am: 'ታች', om: 'gadi' }], left: [-1, 0, '⬅️', { en: 'left', am: 'ግራ', om: 'bitaa' }], right: [1, 0, '➡️', { en: 'right', am: 'ቀኝ', om: 'mirga' }] };
const HERD_TXT = {
  pen: { en: 'PEN', am: 'ጋጣ', om: 'MOONAA' },
  empty: { en: 'Your code will show here.', am: 'ኮዱ እዚህ ይታያል።', om: "Koodiin as mul'ata." },
  add: { en: 'Add a step', am: 'ደረጃ ጨምሩ', om: 'Tarkaanfii dabalaa' },
  rep: { en: '🔁 Repeat next step ×', am: '🔁 ቀጣዩን ድገሙ ×', om: "🔁 Itti aanu irra deebi'aa ×" },
  run: { en: '▶ Run my code', am: '▶ ኮዱን እናስኪድ', om: '▶ Koodii haa hojjachiifnu' },
  undo: { en: '↩ Undo', am: '↩ መቀልበስ', om: '↩ Deebisuu' },
  clear: { en: 'Clear', am: 'ማጽዳት', om: 'Haquu' },
  bug: { en: 'Bug! The calf bumped into something. Fix your code and run again.', am: 'ስህተት! ጥጃዋ አንድ ነገር ነካች። ኮዱን አርመን እንደገና እናስኪድ።', om: "Dogoggora! Jabbiin waan tokko tuqe. Koodii sirreessinee irra deebi'uun haa hojjachiifnu." },
  bug3d: { en: 'Bug! The calf bumped into something, and a ladybird bug came out. Fix your code and run again.', am: 'ስህተት! ጥጃዋ አንድ ነገር ነካች፣ ጥንዚዛም ወጣች። ኮዱን አርመን እንደገና እናስኪድ።', om: "Dogoggora! Jabbiin waan tokko tuqe, raammoon diimaan tokko ba'e. Koodii sirreessinee irra deebi'uun haa hojjachiifnu." },
  notHome: { en: 'Not home yet. Add more steps or fix one.', am: 'ገና አልደረሰችም። ተጨማሪ ደረጃ እንጨምር ወይም አንዱን እናርም።', om: 'Ammallee hin geenye. Tarkaanfii haa dabalnu ykn tokko haa sirreessinu.' },
};
const herdLevel = (n, hint) => T({ en: `Level ${n}: ${hint.en}`, am: `ደረጃ ${n}: ${hint.am}`, om: `Sadarkaa ${n}: ${hint.om}` });
const herdHome = (b, m) => ({ en: `Home! ${b} blocks moved the calf ${m} steps.`, am: `ደረሰች! ${b} ብሎኮች ጥጃዋን ${m} እርምጃ አንቀሳቀሱ።`, om: `Geesse! Bilookiin ${b} jabbii tarkaanfii ${m} sochoosan.` });
function simHerder(el, api) {
  let lv = 0, prog = [], bugs = 0, busy = false, cow = null;
  const L = () => HERD_LEVELS[lv], cell = 80, ox = 120, oy = 20;
  const draw = (pos = L().start, bad = null) => {
    // The board is a 3D render seen from above (assets/lab-board.webp, studio3d.html renderHerdBoard); its tiles sit on this grid.
    const rocks = L().rocks.map(([x, y]) => `<image href="assets/lab-tree.webp" x="${ox + x * cell + 2}" y="${oy + y * cell + 6}" width="76" height="65"/>`).join('');
    const [bx, by] = L().pen;
    el.querySelector('[data-sim]').innerHTML = `<svg viewBox="0 0 ${LAB_W} ${LAB_H}" class="lab-svg" role="img"><image href="assets/lab-board.webp" width="800" height="420"/>${rocks}
      <g transform="translate(${ox + bx * cell + 40} ${oy + by * cell + 44})"><image href="assets/lab-pen.webp" x="-38" y="-12" width="76" height="48"/><text y="-16" text-anchor="middle" font-size="13" font-weight="800">${T(HERD_TXT.pen)}</text></g>
      <image href="assets/cow-brown.webp" x="${ox + pos[0] * cell + 4}" y="${oy + pos[1] * cell + 6}" width="72" height="66"/>
      ${bad ? `<text x="${ox + bad[0] * cell + 40}" y="${oy + bad[1] * cell + 48}" text-anchor="middle" font-size="40">❌</text>` : ''}</svg>`;
    lab$(el, '[data-prog]').innerHTML = prog.length ? prog.map(p => `<span class="lab-blk">${p.rep > 1 ? `🔁${p.rep}× ` : ''}${DIRS[p.d][2]}</span>`).join('') : `<span class="small mute">${T(HERD_TXT.empty)}</span>`;
    lab$(el, '[data-hint]').textContent = herdLevel(lv + 1, L().hint);
  };
  let rep = 1;
  el.innerHTML = `<div data-sim></div><div class="lab-ctl">
    <p class="small" data-hint></p><div class="lab-prog" data-prog></div>
    <div class="row"><b>${T(HERD_TXT.add)}</b>${Object.entries(DIRS).map(([k, d]) => `<button class="btn alt" data-dir="${k}" aria-label="${T(d[3])}">${d[2]}</button>`).join('')}<button class="chip" data-rep aria-pressed="false">${T(HERD_TXT.rep)}<span>1</span></button></div>
    <div class="row"><button class="btn big" data-go>${T(HERD_TXT.run)}</button><button class="btn alt" data-undo>${T(HERD_TXT.undo)}</button><button class="btn alt" data-clr>${T(HERD_TXT.clear)}</button><span class="small mute" data-out></span></div></div>`;
  const repBtn = lab$(el, '[data-rep]');
  repBtn.onclick = () => { rep = rep >= 4 ? 1 : rep + 1; repBtn.querySelector('span').textContent = rep; repBtn.setAttribute('aria-pressed', rep > 1); };
  el.querySelectorAll('[data-dir]').forEach(b => b.onclick = () => { if (busy || prog.length >= 12) return; prog.push({ d: b.dataset.dir, rep }); rep = 1; repBtn.querySelector('span').textContent = 1; repBtn.setAttribute('aria-pressed', false); SND.play('tap'); draw(); });
  lab$(el, '[data-undo]').onclick = () => { if (!busy) { prog.pop(); draw(); } };
  lab$(el, '[data-clr]').onclick = () => { if (!busy) { prog = []; draw(); } };
  lab$(el, '[data-go]').onclick = async () => {
    if (busy || !prog.length) return; busy = true;
    let [x, y] = L().start, moved = 0, bad = null;
    const steps = prog.flatMap(p => Array(p.rep).fill(p.d));
    for (const d of steps) {
      const nx = x + DIRS[d][0], ny = y + DIRS[d][1];
      if (nx < 0 || ny < 0 || nx > 6 || ny > 4 || L().rocks.some(([a, b]) => a === nx && b === ny)) { bad = [nx < 0 || nx > 6 ? x : nx, ny < 0 || ny > 4 ? y : ny]; break; }
      x = nx; y = ny; moved++; draw([x, y]); SND.play('tap'); await wait(320); if (!el.isConnected) return;
    }
    const home = !bad && x === L().pen[0] && y === L().pen[1];
    busy = false;
    if (bad || !home) { bugs++; draw([x, y], bad); SND.play('no'); const m = bad ? HERD_TXT.bug : HERD_TXT.notHome; lab$(el, '[data-out]').textContent = T(m); api.say(m); return; }
    SND.play('moo'); const blocks = prog.length, msg = herdHome(blocks, moved);
    lab$(el, '[data-out]').textContent = T(msg); api.record({ level: lv + 1, blocks, steps: moved, bugs }); api.say(msg);
    if (lv < HERD_LEVELS.length - 1) { await wait(1400); lv++; prog = []; bugs = 0; if (el.isConnected) draw(); }
  };
  draw();
}

// ---------- The six labs ----------
// Each lab: a real Ethiopian home scenario, a driving question, "I can" goals, the curriculum link, building-kit vs local-kit
// materials, an offline build, the results table both routes fill, and the 5E steps.
// Curriculum names follow the Ethiopian General Education Curriculum Framework (docs/SPEC.md section 5).
// Every Amharic and Afaan Oromoo line is a first draft for native-speaker review.
const SKILL = { en: 'Skill: thinking and problem solving.', am: 'ክህሎት: ማሰብና ችግር መፍታት።', om: 'Dandeettii: yaaduu fi rakkoo furuu.' };
const AGE_KG = { en: 'KG2 to Grade 3', am: 'ከመዋለ ሕፃናት 2 እስከ 3ኛ ክፍል', om: 'KG2 hanga Kutaa 3' }, AGE_G = { en: 'Grade 1 to 3', am: 'ከ1ኛ እስከ 3ኛ ክፍል', om: 'Kutaa 1 hanga 3' };
const LABS = [
  { id: 'ramp', icon: '🛞', t: { en: 'Ramp to the Gate', am: 'ወደ በሩ የሚያደርስ ቁልቁለት', om: 'Tabba Gara Karraa' }, topic: { en: 'Pushes, slopes and motion', am: 'ግፊት፣ ቁልቁለትና እንቅስቃሴ', om: 'Dhiibbaa, tabbaa fi sochii' }, age: AGE_KG, mount: simRamp, c: '#E53935',
    scene: { en: 'Obsa made a little car from a matchbox and bottle caps. He wants it to roll to the compound gate. He props a plank on some stones.', am: 'ኦብሳ ከክብሪት ሳጥንና ከጠርሙስ ክዳኖች ትንሽ መኪና ሠራ። እስከ ግቢው በር እንድትንከባለል ይፈልጋል። ሳንቃውን በድንጋዮች ላይ አስደገፈ።', om: "Obsaan sanduuqa kibriitii fi qadaada qaruuraatiin konkolaataa xiqqoo hojjate. Hanga karra mooraatti akka gangalattu barbaada. Saanqaa dhagaa irra kaa'e." },
    q: { en: 'How does the height of a ramp change how far a car rolls?', am: 'የቁልቁለቱ ከፍታ መኪናው የሚሄደውን ርቀት እንዴት ይለውጣል?', om: "Olka'iinsi tabbaa fageenya konkolaataan gangalatu akkamitti jijjiira?" },
    ican: [{ en: 'I can predict what will happen before I test.', am: 'ከመሞከሬ በፊት ምን እንደሚሆን መገመት እችላለሁ።', om: "Osoon hin yaalin dura waan ta'u tilmaamuu nan danda'a." }, { en: 'I can change one thing at a time and test again.', am: 'አንድ ነገር ብቻ ቀይሬ እንደገና መሞከር እችላለሁ።', om: "Yeroo tokkotti waan tokko qofa jijjiiree irra deebi'ee yaaluu nan danda'a." }, { en: 'I can measure how far something rolls.', am: 'አንድ ነገር ምን ያህል ርቀት እንደሚንከባለል መለካት እችላለሁ።', om: "Wanti tokko hammam akka gangalatu safaruu nan danda'a." }],
    cbe: { en: `Environmental Science, and Mathematics (measurement). ${SKILL.en}`, am: `የአካባቢ ሳይንስ እና ሂሳብ (ልኬት)። ${SKILL.am}`, om: `Saayinsii Naannoo fi Herrega (safartuu). ${SKILL.om}` },
    kit: [{ en: 'A ramp, a wheeled model and a measuring tape from a STEAM building kit', am: 'ከSTEAM የመገንቢያ ኪት የተሠሩ ቁልቁለት፣ ጎማ ያለው ሞዴልና ሜትር', om: 'Tabba, moodela gommaa qabu fi meetira kiitii ijaarsa STEAM irraa' }],
    local: [{ en: 'A plank or a flat piece of cardboard about 1 metre long', am: 'ወደ 1 ሜትር የሚረዝም ሳንቃ ወይም ጠፍጣፋ ካርቶን', om: "Saanqaa ykn kaartoonii diriiraa dheerinni isaa meetira 1 ta'u" }, { en: '1 to 4 flat stones the same size', am: 'መጠናቸው እኩል የሆኑ ከ1 እስከ 4 ጠፍጣፋ ድንጋዮች', om: 'Dhagaa diriiraa hamma walqixa qaban 1 hanga 4' }, { en: 'A toy car: a matchbox with 4 bottle caps as wheels and a stick axle, or a maize cob', am: 'የአሻንጉሊት መኪና: ክብሪት ሳጥን፣ እንደ ጎማ 4 የጠርሙስ ክዳኖችና የእንጨት ዘንግ፣ ወይም የበቆሎ ቆረቆንዳ', om: 'Konkolaataa taphaa: sanduuqa kibriitii, qadaada qaruuraa 4 akka gommaatti fi ulee, ykn boqqolloo tokko' }, { en: 'A measuring stick: a straight stick marked every 10 cm with charcoal', am: 'መለኪያ በትር: በየ10 ሳ.ሜ በከሰል ምልክት የተደረገበት ቀጥ ያለ እንጨት', om: 'Ulee safartuu: ulee qajeelaa cm 10 hundaan cileedhaan mallattoo godhame' }],
    build: [{ en: 'Lay the plank on one stone so it makes a ramp.', am: 'ቁልቁለት እንዲሆን ሳንቃውን በአንድ ድንጋይ ላይ አስደግፉ።', om: "Akka tabba ta'uuf saanqaa dhagaa tokko irra kaa'aa." }, { en: 'Put the car at the top. Let it go: do not push!', am: 'መኪናውን ላይ አስቀምጡ። ልቀቁት: አትግፉት!', om: "Konkolaataa gubbaa kaa'aa. Gadi lakkisaa: hin dhiibinaa!" }, { en: 'Measure from the bottom of the ramp to where the car stops.', am: 'ከቁልቁለቱ ግርጌ እስከ መኪናው የቆመበት ድረስ ለኩ።', om: 'Miilla tabbaa irraa hanga bakka konkolaataan dhaabbatuutti safaraa.' }, { en: 'Add one more stone and test again. Try 2, 3 and 4 stones.', am: 'አንድ ተጨማሪ ድንጋይ ጨምሩና እንደገና ሞክሩ። 2፣ 3 እና 4 ድንጋዮችን ሞክሩ።', om: "Dhagaa tokko dabalaatii irra deebi'aa yaalaa. Dhagaa 2, 3 fi 4 yaalaa." }, { en: 'Try the same ramp on grass and on a sack. What changes?', am: 'ያንኑ ቁልቁለት በሣር ላይና በጆንያ ላይ ሞክሩ። ምን ይለወጣል?', om: 'Tabba sana marga irratti fi kiisha irratti yaalaa. Maaltu jijjiirama?' }],
    cols: [['stones', { en: 'Stones', am: 'ድንጋዮች', om: 'Dhagaa' }], ['ground', { en: 'Ground', am: 'መሬት', om: 'Lafa' }], ['cm', { en: 'Distance (cm)', am: 'ርቀት (ሳ.ሜ)', om: 'Fageenya (cm)' }]],
    predict: [{ en: 'More stones: the car goes further', am: 'ብዙ ድንጋይ: መኪናው ይርቃል', om: 'Dhagaa dabalataa: konkolaataan fagaata' }, { en: 'More stones: the car goes less far', am: 'ብዙ ድንጋይ: መኪናው አጭር ርቀት ይሄዳል', om: 'Dhagaa dabalataa: konkolaataan dhihootti dhaabbata' }, { en: 'It makes no difference', am: 'ለውጥ የለውም', om: 'Garaagarummaa hin fidu' }],
    explain: { en: 'A higher ramp gives the car more energy at the bottom, so it rolls further. Rough ground like grass slows it down faster than a smooth dusty path. That slowing is called friction.', am: 'ከፍ ያለ ቁልቁለት ለመኪናው ግርጌ ላይ ብዙ ጉልበት ይሰጣል፣ ስለዚህ ይርቃል። እንደ ሣር ያለ ሻካራ መሬት ከለስላሳ አቧራማ መንገድ በፍጥነት ያቆመዋል። ይህ ማቆም ሰበቃ ይባላል።', om: "Tabbi ol dheeraan konkolaataaf miilla irratti humna dabalataa kenna, kanaaf fagaata. Lafti qarabaa akka margaa karaa awwaaraa caalaa dafee dhaabsisa. Kun humna walsukkuumuu (friction) jedhama." },
    elaborate: { en: 'Design challenge: make the car stop exactly at the compound gate, 300 cm away. Which height and which ground will you choose?', am: 'የንድፍ ፈተና: መኪናው በ300 ሳ.ሜ ርቀት ላይ ባለው የግቢ በር ላይ በትክክል እንዲቆም አድርጉ። የትኛውን ከፍታና የትኛውን መሬት ትመርጣላችሁ?', om: 'Qormaata dizaayinii: konkolaataan karra mooraa cm 300 fagaatu irratti sirriitti akka dhaabbatu godhaa. Olka\'iinsa kamii fi lafa kam filattan?' },
    rubric: { en: 'Explains, using the results, that a higher ramp makes the car roll further and rough ground stops it sooner.', am: 'ውጤቱን ተጠቅመው ከፍ ያለ ቁልቁለት መኪናውን እንደሚያርቀውና ሻካራ መሬት ቶሎ እንደሚያቆመው ያብራራሉ።', om: "Bu'aa fayyadamuun, tabbi ol dheeraan konkolaataa akka fageessu fi lafti qarabaan dafee akka dhaabsisu ibsa." } },
  { id: 'pulley', icon: '🪣', t: { en: 'Water from the Well', am: 'ውሃ ከጉድጓዱ', om: 'Bishaan Eela Irraa' }, topic: { en: 'Pulleys and pulling force', am: 'መዘውሮችና የመሳብ ኃይል', om: 'Geengoo harkisaa fi humna harkisuu' }, age: AGE_G, mount: simPulley, c: '#1E88E5',
    scene: { en: 'Selam and Dad fetch water from the well. A full 20 litre jerrycan is very heavy. Grandma says people long ago used a wheel and a rope to make it easier.', am: 'ሰላምና አባዬ ከጉድጓዱ ውሃ ይቀዳሉ። የሞላ 20 ሊትር ጀሪካን በጣም ከባድ ነው። እማማ ድሮ ሰዎች ለማቅለል ጎማና ገመድ ይጠቀሙ እንደነበር ይናገራሉ።', om: "Selam fi Abbaan eela irraa bishaan waraabu. Jeerikaanii liitira 20 guutuun baay'ee ulfaata. Akkoon durii namoonni salphisuuf geengoo fi funyoo fayyadamaa turan jedhu." },
    q: { en: 'How can a pulley make lifting water easier?', am: 'መዘውር ውሃ ማንሣትን እንዴት ሊያቀል ይችላል?', om: "Geengoon harkisaa bishaan ol baasuu akkamitti salphisuu danda'a?" },
    ican: [{ en: 'I can lift a load in different ways and compare them.', am: 'ሸክምን በተለያዩ መንገዶች አንሥቼ ማወዳደር እችላለሁ።', om: "Ba'aa karaa adda addaatiin ol fuudhee wal bira qabuu nan danda'a." }, { en: 'I can say which way needs the smallest pull.', am: 'የትኛው መንገድ ትንሹን መሳብ እንደሚፈልግ መናገር እችላለሁ።', om: "Karaan kam harkisa xiqqaa akka barbaadu dubbachuu nan danda'a." }, { en: 'I can notice what I give up when the pull gets smaller.', am: 'መሳቡ ሲቀንስ ምን እንደማጣ ማስተዋል እችላለሁ።', om: "Yeroo harkisni xiqqaatu maal akkan dhabu hubachuu nan danda'a." }],
    cbe: { en: `Environmental Science (simple machines at home). ${SKILL.en}`, am: `የአካባቢ ሳይንስ (በቤት ያሉ ቀላል ማሽኖች)። ${SKILL.am}`, om: `Saayinsii Naannoo (meeshaalee salphaa manaa). ${SKILL.om}` },
    kit: [{ en: 'A pulley frame, string and weights from a STEAM building kit', am: 'ከSTEAM የመገንቢያ ኪት የተሠሩ የመዘውር ፍሬም፣ ክርና ክብደቶች', om: 'Caaccuu geengoo harkisaa, funyoo fi ulfaatina kiitii ijaarsa STEAM irraa' }],
    local: [{ en: 'Two strong sticks and a cross-stick tied with string, or a chair', am: 'ሁለት ጠንካራ እንጨቶችና በገመድ የታሰረ አግድም እንጨት፣ ወይም ወንበር', om: 'Ulee jajjaboo lama fi ulee qaxxaamuraa funyoon hidhame, ykn teessoo' }, { en: 'An empty thread spool or a small tin with a stick through it (the pulley wheel)', am: 'ባዶ የክር መጠቅለያ ወይም እንጨት የተሰካበት ትንሽ ቆርቆሮ (የመዘውሩ ጎማ)', om: "Maramaa foo'aa duwwaa ykn qorqorroo xiqqaa ulee keessa qabu (geengoo harkisaa)" }, { en: 'String or rope about 3 metres long', am: 'ወደ 3 ሜትር የሚረዝም ክር ወይም ገመድ', om: "Foo'aa ykn funyoo dheerina meetira 3 ta'u" }, { en: 'A small jerrycan or bottle filled with water or sand', am: 'ውሃ ወይም አሸዋ የተሞላ ትንሽ ጀሪካን ወይም ጠርሙስ', om: 'Jeerikaanii xiqqaa ykn qaruuraa bishaan ykn cirracha guutame' }, { en: 'A spring scale if you have one, or count how hard it feels: 1 easy, 2 medium, 3 hard', am: 'ካላችሁ የስፕሪንግ ሚዛን፣ ወይም ክብደቱን ቁጠሩ: 1 ቀላል፣ 2 መካከለኛ፣ 3 ከባድ', om: "Yoo qabaattan madaala sipiriingii, ykn hammam akka ulfaatu lakkaa'aa: 1 salphaa, 2 giddugaleessa, 3 ulfaataa" }],
    build: [{ en: 'Tie the rope to the bottle and lift it straight up with your hand. How hard is it?', am: 'ገመዱን ከጠርሙሱ ጋር እሰሩና በእጃችሁ ቀጥ አድርጋችሁ አንሡት። ምን ያህል ከባድ ነው?', om: 'Funyoo qaruuraatti hidhaatii harkaan kallattiin ol fuudhaa. Hammam ulfaata?' }, { en: 'Hang the spool from the cross-stick. Put the rope over it and pull down. How does it feel now?', am: 'የክር መጠቅለያውን ከአግድም እንጨቱ ላይ አንጠልጥሉ። ገመዱን በላዩ አሳልፋችሁ ወደ ታች ሳቡ። አሁን እንዴት ነው?', om: "Maramaa ulee qaxxaamuraa irraa fannisaa. Funyoo isa irra kaa'aatii gadi harkisaa. Amma akkam?" }, { en: 'Hang a second spool on the bottle. Tie the rope to the cross-stick, down round the bottle spool, up over the top spool. Pull again.', am: 'ሁለተኛ መጠቅለያ በጠርሙሱ ላይ አንጠልጥሉ። ገመዱን ከአግድም እንጨቱ እሰሩ፣ በጠርሙሱ መጠቅለያ ዙሪያ ወደ ታች፣ ከዚያ በላይኛው መጠቅለያ ላይ ወደ ላይ አሳልፉ። እንደገና ሳቡ።', om: 'Maramaa lammaffaa qaruuraa irratti fannisaa. Funyoo ulee qaxxaamuraatti hidhaa, maramaa qaruuraa naannessaa gadi, achii maramaa gubbaa irra ol baasaa. Ammas harkisaa.' }, { en: 'Mark how much rope you pulled each time.', am: 'በየጊዜው ምን ያህል ገመድ እንደሳባችሁ ምልክት አድርጉ።', om: 'Yeroo hunda funyoo hammam akka harkiftan mallatteessaa.' }],
    cols: [['way', { en: 'How we pulled', am: 'እንዴት እንደሳብን', om: 'Akkamitti harkisne' }], ['litres', { en: 'Water (litres)', am: 'ውሃ (ሊትር)', om: 'Bishaan (liitira)' }], ['pull', PULL_TXT.need], ['rope', { en: 'Rope pulled', am: 'የተሳበ ገመድ', om: 'Funyoo harkifame' }], ['lifted', { en: 'Lifted?', am: 'ተነሣ?', om: "Ol ka'ee?" }]],
    predict: [{ en: 'Two pulleys need the smallest pull', am: 'ሁለት መዘውሮች ትንሹን መሳብ ይፈልጋሉ', om: 'Geengoon lama harkisa xiqqaa barbaadu' }, { en: 'Pulling straight up is easiest', am: 'ቀጥ አድርጎ ወደ ላይ መሳብ ይቀላል', om: 'Kallattiin ol harkisuun salphaa dha' }, { en: 'They all feel the same', am: 'ሁሉም እኩል ናቸው', om: 'Hundi tokkuma' }],
    explain: { en: 'One pulley changes the direction, so you can pull down using your body weight. Two pulleys share the weight between two ropes, so you need only about half the pull. But you must pull twice as much rope. You trade pull for distance.', am: 'አንድ መዘውር አቅጣጫውን ይቀይራል፣ ስለዚህ በሰውነታችሁ ክብደት ወደ ታች መሳብ ትችላላችሁ። ሁለት መዘውሮች ክብደቱን ለሁለት ገመዶች ያካፍላሉ፣ ስለዚህ የሚያስፈልገው መሳብ ግማሽ ያህል ነው። ግን ሁለት እጥፍ ገመድ መሳብ አለባችሁ። መሳብን በርቀት ትለውጣላችሁ።', om: 'Geengoon tokko kallattii jijjiira, kanaaf ulfaatina qaama keessaniin gadi harkisuu dandeessu. Geengoon lama ulfaatina funyoo lamaaf qooda, kanaaf harkisa walakkaa qofa barbaaddu. Garuu funyoo dachaa harkisuu qabdu. Humna fageenyaan jijjiirattu.' },
    elaborate: { en: 'Challenge: Selam can pull about 14 kg. Which way can she lift a 20 litre jerrycan? Can you design a way with three pulleys?', am: 'ፈተና: ሰላም ወደ 14 ኪ.ግ መሳብ ትችላለች። 20 ሊትር ጀሪካን በየትኛው መንገድ ማንሣት ትችላለች? በሦስት መዘውሮች መንገድ መንደፍ ትችላላችሁ?', om: 'Qormaata: Selam kg 14 harkisuu dandeessi. Jeerikaanii liitira 20 karaa kamiin ol fuudhuu dandeessi? Geengoo sadiin karaa tokko qopheessuu ni dandeessuu?' },
    rubric: { en: 'Uses the results to say two pulleys halve the pull but double the rope, and chooses the right setup for a heavy load.', am: 'ውጤቱን ተጠቅመው ሁለት መዘውሮች መሳቡን በግማሽ እንደሚቀንሱና ገመዱን እጥፍ እንደሚያደርጉ ይናገራሉ፣ ለከባድ ሸክምም ትክክለኛውን አቀማመጥ ይመርጣሉ።', om: "Bu'aa fayyadamuun geengoon lama harkisa walakkaa akka godhan garuu funyoo dachaa akka godhan dubbata, ba'aa ulfaataaf qindaa'ina sirrii filata." } },
  { id: 'seesaw', icon: '⚖️', t: { en: 'The See-saw', am: 'የሚዛን ሳንቃ', om: 'Saanqaa Madaalaa' }, topic: { en: 'Balance and levers', am: 'ሚዛንና ማንሻዎች', om: 'Madaala fi ulee ol kaasaa' }, age: AGE_KG, mount: simSeesaw, c: '#FB8C00',
    scene: { en: 'Selam and Obsa found a plank and a log behind the tukul. Obsa is heavier than Selam, so the see-saw always tips his way. How can they play together?', am: 'ሰላምና ኦብሳ ከጎጆው ጀርባ ሳንቃና ግንድ አገኙ። ኦብሳ ከሰላም ይከብዳል፣ ስለዚህ ሳንቃው ሁልጊዜ ወደ እሱ ያዘነብላል። እንዴት አብረው መጫወት ይችላሉ?', om: "Selam fi Obsaan mana gojoo duuba saanqaa fi jirma muka argatan. Obsaan Selam caalaa ulfaata, kanaaf saanqaan yeroo hunda gara isaatti jal'ata. Akkamitti waliin taphachuu danda'u?" },
    q: { en: 'How can a light person balance a heavy person on a see-saw?', am: 'ቀላል ሰው ከባድ ሰውን በሳንቃው ላይ እንዴት ሊያመዛዝን ይችላል?', om: "Namni salphaan nama ulfaataa saanqaa irratti akkamitti madaaluu danda'a?" },
    ican: [{ en: 'I can balance a see-saw by moving loads.', am: 'ሸክሞችን በማንቀሳቀስ ሳንቃውን ማመዛዘን እችላለሁ።', om: "Ba'aa sochoosuun saanqaa madaaluu nan danda'a." }, { en: 'I can explain why sitting further out pushes down more.', am: 'ራቅ ብሎ መቀመጥ ለምን የበለጠ እንደሚጫን ማብራራት እችላለሁ።', om: "Fagaatanii taa'uun maaliif caalaa gadi akka dhiibu ibsuu nan danda'a." }, { en: 'I can count and compare turning forces.', am: 'የማዞሪያ ኃይሎችን መቁጠርና ማወዳደር እችላለሁ።', om: "Humna naanneessuu lakkaa'ee wal bira qabuu nan danda'a." }],
    cbe: { en: `Mathematics (comparing, more and less, measurement) and Environmental Science. ${SKILL.en}`, am: `ሂሳብ (ማወዳደር፣ ብዙና ጥቂት፣ ልኬት) እና የአካባቢ ሳይንስ። ${SKILL.am}`, om: `Herrega (wal bira qabuu, baay'ee fi xiqqaa, safartuu) fi Saayinsii Naannoo. ${SKILL.om}` },
    kit: [{ en: 'A balance beam and weights from a STEAM building kit', am: 'ከSTEAM የመገንቢያ ኪት የተሠሩ የሚዛን ዘንግና ክብደቶች', om: 'Ulee madaalaa fi ulfaatina kiitii ijaarsa STEAM irraa' }],
    local: [{ en: 'A ruler or flat stick 30 cm long, and a pencil or round stick as the middle', am: '30 ሳ.ሜ የሚረዝም ማስመሪያ ወይም ጠፍጣፋ እንጨት፣ ለመሃሉ ደግሞ እርሳስ ወይም ክብ እንጨት', om: 'Safartuu ykn ulee diriiraa cm 30, giddugaleessaaf immoo irsaasii ykn ulee geengoo' }, { en: 'Bottle caps, small stones or beans as weights', am: 'እንደ ክብደት የጠርሙስ ክዳኖች፣ ትናንሽ ድንጋዮች ወይም ባቄላ', om: 'Akka ulfaatinaatti qadaada qaruuraa, dhagaa xixiqqaa ykn baaqelaa' }, { en: 'Outside: a strong plank on a log (with an adult watching)', am: 'ውጭ: በግንድ ላይ ጠንካራ ሳንቃ (አዋቂ እያየ)', om: "Alatti: saanqaa jabaa jirma irra (ga'eessi osoo ilaaluu)" }],
    build: [{ en: 'Put the ruler across the pencil so it balances in the middle.', am: 'ማስመሪያው መሃሉ ላይ እንዲመዛዘን በእርሳሱ ላይ አጋድማችሁ አስቀምጡ።', om: "Safartuun giddugalaan akka madaalamuuf irsaasii irra qaxxaamursaa kaa'aa." }, { en: 'Put 2 bottle caps on one end. What happens?', am: 'በአንዱ ጫፍ 2 የጠርሙስ ክዳኖች አስቀምጡ። ምን ይሆናል?', om: "Fiixee tokko irra qadaada qaruuraa 2 kaa'aa. Maaltu ta'a?" }, { en: 'Balance it with 1 bottle cap. Where must it go?', am: 'በ1 የጠርሙስ ክዳን አመዛዝኑት። የት መቀመጥ አለበት?', om: "Qadaada qaruuraa 1n madaalaa. Eessa ta'uu qaba?" }, { en: 'Try 3 on one side. Find two ways to balance it.', am: 'በአንድ ወገን 3 ሞክሩ። ለማመዛዘን ሁለት መንገዶችን ፈልጉ።', om: 'Gama tokkoon 3 yaalaa. Karaa madaaluu lama barbaadaa.' }, { en: 'Write each balance you find in the table.', am: 'ያገኛችሁትን እያንዳንዱን ሚዛን በሰንጠረዡ ውስጥ ጻፉ።', om: 'Madaala argattan hunda gabatee keessatti barreessaa.' }],
    cols: [['left', { en: 'Left side', am: 'ግራ ወገን', om: 'Gama bitaa' }], ['right', { en: 'Right side', am: 'ቀኝ ወገን', om: 'Gama mirgaa' }], ['balanced', { en: 'Balanced?', am: 'ተመዛዘነ?', om: 'Madaalameeraa?' }]],
    predict: [{ en: 'The light person should sit further from the middle', am: 'ቀላሉ ሰው ከመሃሉ ራቅ ብሎ መቀመጥ አለበት', om: "Namni salphaan giddugala irraa fagaatee taa'uu qaba" }, { en: 'The light person should sit nearer the middle', am: 'ቀላሉ ሰው ወደ መሃሉ ቀረብ ብሎ መቀመጥ አለበት', om: "Namni salphaan giddugalatti dhihaatee taa'uu qaba" }, { en: 'They can never balance', am: 'በፍጹም ሊመዛዘኑ አይችሉም', om: "Gonkumaa madaalamuu hin danda'an" }],
    explain: { en: 'How hard a side pushes down depends on the weight AND how far it is from the middle. A light person far out can balance a heavy person close in. Weight times distance must be the same on both sides.', am: 'አንድ ወገን ምን ያህል እንደሚጫን በክብደቱና ከመሃሉ ባለው ርቀት ይወሰናል። ርቆ የተቀመጠ ቀላል ሰው ቀርቦ የተቀመጠን ከባድ ሰው ሊያመዛዝን ይችላል። ክብደት ጊዜ ርቀት በሁለቱም ወገን እኩል መሆን አለበት።', om: "Gamni tokko hammam gadi akka dhiibu ulfaatinaa fi fageenya giddugala irraa irratti hundaa'a. Namni salphaan fagaatee taa'u nama ulfaataa dhihaatee taa'u madaaluu danda'a. Ulfaatinni fageenyaan baay'atu gama lamaanuu irratti walqixa ta'uu qaba." },
    elaborate: { en: 'Challenge: can Selam (20 kg) lift Mama (60 kg)? Where must Mama sit?', am: 'ፈተና: ሰላም (20 ኪ.ግ) እማዬን (60 ኪ.ግ) ማንሣት ትችላለች? እማዬ የት መቀመጥ አለባቸው?', om: "Qormaata: Selam (kg 20) Aayyoo (kg 60) ol kaasuu dandeessii? Aayyoon eessa taa'uu qabu?" },
    rubric: { en: 'Balances the beam in more than one way and explains it with weight and distance from the middle.', am: 'ዘንጉን ከአንድ በላይ በሆነ መንገድ ያመዛዝናሉ፣ በክብደትና ከመሃሉ ባለው ርቀትም ያብራራሉ።', om: 'Ulee karaa tokkoo ol madaala, ulfaatinaa fi fageenya giddugala irraatiin ibsa.' } },
  { id: 'bridge', icon: '🌉', t: { en: 'A Bridge over the Stream', am: 'በጅረቱ ላይ ድልድይ', om: 'Riqicha Laga Irra' }, topic: { en: 'Engineering design', am: 'የምህንድስና ንድፍ', om: 'Dizaayinii injinariingii' }, age: AGE_G, mount: simBridge, c: '#43A047',
    scene: { en: 'After the rains the stream is too deep for the calves to cross. The village has 100 birr to build a bridge. It must be strong and it must not cost too much.', am: 'ከዝናብ በኋላ ጅረቱ ጥጆች እንዳይሻገሩ በጣም ጠልቋል። መንደሩ ድልድይ ለመሥራት 100 ብር አለው። ጠንካራ መሆንና ብዙ ወጪ የሌለው መሆን አለበት።', om: "Roobni booda lagni jabbiileen akka hin ceenyeef baay'ee gadi fagaate. Gandi riqicha ijaaruuf qarshii 100 qaba. Jabaa ta'uu fi baasii guddaa hin qabne ta'uu qaba." },
    q: { en: 'Which bridge shape and material hold the most for the money?', am: 'ለገንዘቡ የትኛው የድልድይ ቅርጽና ቁስ ብዙ ይሸከማል?', om: "Bifa riqichaa fi meeshaan kam maallaqa sanaan baay'ee baata?" },
    ican: [{ en: 'I can design, test and improve a bridge.', am: 'ድልድይ መንደፍ፣ መሞከርና ማሻሻል እችላለሁ።', om: "Riqicha qopheessuu, yaaluu fi fooyyessuu nan danda'a." }, { en: 'I can keep to a budget.', am: 'በበጀቱ ውስጥ መቆየት እችላለሁ።', om: "Baajata keessa turuu nan danda'a." }, { en: 'I can explain why triangles make a bridge stronger.', am: 'ሦስት ማዕዘኖች ድልድይን ለምን እንደሚያጠነክሩ ማብራራት እችላለሁ።', om: "Rog-sadeen maaliif riqicha akka jabeessan ibsuu nan danda'a." }],
    cbe: { en: 'Environmental Science, and Performing and Visual Arts (design and make). Skills: creativity; thinking and problem solving.', am: 'የአካባቢ ሳይንስ እና ክዋኔና ዕይታዊ ጥበባት (መንደፍና መሥራት)። ክህሎቶች: ፈጠራ፤ ማሰብና ችግር መፍታት።', om: "Saayinsii Naannoo fi Aartii Agarsiisaa fi Mul'ataa (qopheessuu fi hojjachuu). Dandeettii: kalaqa; yaaduu fi rakkoo furuu." },
    kit: [{ en: 'Beams, connectors and small figures from a STEAM building kit', am: 'ከSTEAM የመገንቢያ ኪት የተገኙ ምሰሶዎች፣ ማያያዣዎችና ትናንሽ ምስሎች', om: 'Utubaa, walqabsiistota fi fakkii xixiqqaa kiitii ijaarsa STEAM irraa' }],
    local: [{ en: 'Two piles of books or stones 30 cm apart (the stream banks)', am: 'በ30 ሳ.ሜ የተራራቁ ሁለት የመጽሐፍ ወይም የድንጋይ ክምሮች (የጅረቱ ዳርቻዎች)', om: 'Tuuta kitaabaa ykn dhagaa lama cm 30 wal irraa fagaatan (qarqara lagaa)' }, { en: 'Reeds, straws, thin sticks or folded paper', am: 'ሸንበቆ፣ መምጠጫ፣ ቀጭን እንጨቶች ወይም የታጠፈ ወረቀት', om: 'Shambaqqoo, ujummoo dhugaatii, ulee qal\'aa ykn waraqaa dachaafame' }, { en: 'String or tape to join pieces', am: 'ቁርጥራጮቹን ለማገናኘት ክር ወይም ፕላስተር', om: "Kutaalee walitti qabsiisuuf foo'aa ykn teeppii" }, { en: 'Bottle caps or stones as the cows', am: 'እንደ ላሞች የጠርሙስ ክዳኖች ወይም ድንጋዮች', om: 'Akka loonitti qadaada qaruuraa ykn dhagaa' }, { en: 'A "price list" (play prices): reeds 10, sticks 20, card strips 40 birr each', am: '"የዋጋ ዝርዝር" (የጨዋታ ዋጋ): ሸንበቆ 10፣ እንጨት 20፣ የካርቶን ቁራጭ 40 ብር እያንዳንዱ', om: '"Tarree gatii" (gatii taphaa): shambaqqoo 10, ulee 20, kaartoonii 40 qarshii tokkoon' }],
    build: [{ en: 'Build a flat beam across the gap. Add cows one at a time until it bends or breaks. Count them.', am: 'ክፍተቱን የሚያቋርጥ ጠፍጣፋ ምሰሶ ሥሩ። እስኪታጠፍ ወይም እስኪሰበር ድረስ ላሞችን አንድ በአንድ ጨምሩ። ቁጠሯቸው።', om: "Iddoo duwwaa irra utubaa diriiraa ijaaraa. Hanga jal'atu ykn cabutti loon tokko tokkoon dabalaa. Lakkaa'aa." }, { en: 'Now build an arch underneath. Test again.', am: 'አሁን ከሥሩ ቅስት ሥሩ። እንደገና ሞክሩ።', om: 'Amma jalatti qaansa ijaaraa. Ammas yaalaa.' }, { en: 'Now make triangles along the sides. Test again.', am: 'አሁን በጎኖቹ ሦስት ማዕዘኖችን ሥሩ። እንደገና ሞክሩ።', om: 'Amma cinaacha irratti rog-sadee hojjadhaa. Ammas yaalaa.' }, { en: 'Add up the cost each time. Is it under 100 birr?', am: 'በየጊዜው ወጪውን ደምሩ። ከ100 ብር በታች ነው?', om: "Yeroo hunda baasii ida'aa. Qarshii 100 gadii?" }, { en: 'Choose your best design and say why.', am: 'ምርጡን ንድፋችሁን ምረጡና ለምን እንደሆነ ተናገሩ።', om: "Dizaayinii keessan isa caalu filadhaatii maaliif akka ta'e dubbadhaa." }],
    cols: [['shape', BR_TXT.shape], ['material', BR_TXT.material], ['cost', { en: 'Cost', am: 'ወጪ', om: 'Baasii' }], ['cows', { en: 'Cows held', am: 'የተሸከማቸው ላሞች', om: 'Loon baate' }]],
    predict: [{ en: 'Triangles will hold the most', am: 'ሦስት ማዕዘኖች ብዙ ይሸከማሉ', om: "Rog-sadeen baay'ee baatu" }, { en: 'A flat beam will hold the most', am: 'ጠፍጣፋ ምሰሶ ብዙ ይሸከማል', om: "Utubaan diriiraan baay'ee baata" }, { en: 'The arch will hold the most', am: 'ቅስቱ ብዙ ይሸከማል', om: "Qaansi baay'ee baata" }],
    explain: { en: 'Triangles do not bend out of shape, so a truss spreads the weight along the whole bridge. Arches push the weight down into the banks. A flat beam bends in the middle. Good engineers find the strongest design they can afford.', am: 'ሦስት ማዕዘኖች ቅርጻቸውን አይለቁም፣ ስለዚህ ክብደቱን በድልድዩ ሁሉ ያሰራጫሉ። ቅስቶች ክብደቱን ወደ ዳርቻዎቹ ይገፋሉ። ጠፍጣፋ ምሰሶ መሃሉ ላይ ይታጠፋል። ጥሩ መሐንዲሶች አቅማቸው የሚችለውን ጠንካራ ንድፍ ያገኛሉ።', om: "Rog-sadeen bifa isaanii hin gadhiisan, kanaaf ulfaatina riqicha guutuu irratti facaasu. Qaansi ulfaatina gara qarqaraatti dhiiba. Utubaan diriiraan giddugalatti jal'ata. Injinarootni gaariin dizaayinii jabaa baasii danda'an argatu." },
    elaborate: { en: 'Challenge: the stream gets wider. With the same 100 birr, can you still carry 6 cows?', am: 'ፈተና: ጅረቱ ይሰፋል። በዚያው 100 ብር አሁንም 6 ላሞችን መሸከም ትችላላችሁ?', om: "Qormaata: lagni bal'ata. Qarshii 100 sanaan ammas loon 6 baachuu ni dandeessuu?" },
    rubric: { en: 'Tests at least three designs, keeps to the budget, and chooses the best one using the number of cows held.', am: 'ቢያንስ ሦስት ንድፎችን ይሞክራሉ፣ በበጀቱ ውስጥ ይቆያሉ፣ በተሸከሙት ላሞች ብዛት ምርጡን ይመርጣሉ።', om: "Yoo xiqqaate dizaayinii sadii yaala, baajata keessa tura, baay'ina loon baatameen isa caalu filata." } },
  { id: 'roof', icon: '🏠', t: { en: 'Keep the Tukul Dry', am: 'ጎጆውን ከዝናብ እንጠብቅ', om: 'Gojoo Bokkaa Irraa Haa Eegnu' }, topic: { en: 'Materials and water', am: 'ቁሶችና ውሃ', om: 'Meeshaalee fi bishaan' }, age: AGE_KG, mount: simRoof, c: '#29B6F6',
    scene: { en: 'Big rains are coming. Mama and Dad are fixing the tukul roof. They ask the children: which roof will keep the most rain out?', am: 'ትልቅ ዝናብ እየመጣ ነው። እማዬና አባዬ የጎጆውን ጣሪያ እያደሱ ነው። ልጆቹን ይጠይቃሉ: የትኛው ጣሪያ ብዙ ዝናብ ይከላከላል?', om: 'Bokkaan guddaan dhufaa jira. Aayyoo fi Abbaan bantii gojoo suphaa jiru. Ijoollee gaafatu: bantiin kam bokkaa caalaa ittisa?' },
    q: { en: 'Which roof material and slope keep the house driest?', am: 'የትኛው የጣሪያ ቁስና ዝንባሌ ቤቱን የበለጠ ደረቅ ያደርጋል?', om: "Meeshaa bantii fi jal'ina kamtu mana caalaa gogaa taasisa?" },
    ican: [{ en: 'I can test different materials in the same way.', am: 'የተለያዩ ቁሶችን በአንድ ዓይነት መንገድ መሞከር እችላለሁ።', om: "Meeshaalee adda addaa karaa tokkoon yaaluu nan danda'a." }, { en: 'I can measure water in a cup.', am: 'በኩባያ ውሃ መለካት እችላለሁ።', om: "Kubbaayyaa keessatti bishaan safaruu nan danda'a." }, { en: 'I can choose the best material and say why.', am: 'ምርጡን ቁስ መርጬ ለምን እንደሆነ መናገር እችላለሁ።', om: "Meeshaa isa caalu filadhee maaliif akka ta'e dubbachuu nan danda'a." }],
    cbe: { en: 'Environmental Science (weather, shelter, materials). Skill: thinking and problem solving; value: responsibility.', am: 'የአካባቢ ሳይንስ (የአየር ሁኔታ፣ መጠለያ፣ ቁሶች)። ክህሎት: ማሰብና ችግር መፍታት፤ እሴት: ኃላፊነት።', om: 'Saayinsii Naannoo (haala qilleensaa, mana jireenyaa, meeshaalee). Dandeettii: yaaduu fi rakkoo furuu; duudhaa: itti gaafatamummaa.' },
    kit: [{ en: 'A model house from a STEAM building kit (like a "keep the house safe" lesson)', am: 'ከSTEAM የመገንቢያ ኪት የተሠራ የቤት ሞዴል ("ቤቱን እንጠብቅ" ትምህርት ዓይነት)', om: 'Moodela manaa kiitii ijaarsa STEAM irraa (akka barnoota "mana haa eegnu")' }],
    local: [{ en: 'A small box or tin as the house, with a cup inside', am: 'እንደ ቤት ትንሽ ሳጥን ወይም ቆርቆሮ፣ ውስጡ ኩባያ ያለው', om: 'Akka manaatti sanduuqa xiqqaa ykn qorqorroo, kubbaayyaa keessa qabu' }, { en: 'Roof pieces the same size: dry grass, enset leaf, plastic bag, cardboard', am: 'መጠናቸው እኩል የሆኑ የጣሪያ ቁርጥራጮች: ደረቅ ሣር፣ የእንሰት ቅጠል፣ ፌስታል፣ ካርቶን', om: 'Kutaa bantii hamma walqixa: marga gogaa, baala warqee, kiisha laastikaa, kaartoonii' }, { en: 'A bottle with holes in the lid as the rain', am: 'እንደ ዝናብ ክዳኑ የተበሳ ጠርሙስ', om: 'Akka bokkaatti qaruuraa qadaadni isaa uratame' }, { en: 'A measuring cup, or count spoonfuls of water', am: 'መለኪያ ኩባያ፣ ወይም የውሃ ማንኪያዎችን ቁጠሩ', om: "Kubbaayyaa safartuu, ykn fal'aana bishaanii lakkaa'aa" }],
    build: [{ en: 'Put the cup inside the house. Lay the grass roof on top.', am: 'ኩባያውን በቤቱ ውስጥ አስቀምጡ። የሣር ጣሪያውን ከላይ ዘርጉ።', om: "Kubbaayyaa mana keessa kaa'aa. Bantii margaa gubbaa irra diriirsaa." }, { en: 'Pour the same amount of "rain" over the roof (one full bottle).', am: 'በጣሪያው ላይ እኩል መጠን ያለው "ዝናብ" አፍስሱ (አንድ ሙሉ ጠርሙስ)።', om: 'Bantii irratti "bokkaa" hamma walqixa dhangalaasaa (qaruuraa guutuu tokko).' }, { en: 'Measure the water in the cup.', am: 'በኩባያው ውስጥ ያለውን ውሃ ለኩ።', om: 'Bishaan kubbaayyaa keessaa safaraa.' }, { en: 'Do the same with each roof. Then try each roof flat and steep.', am: 'በእያንዳንዱ ጣሪያ እንዲሁ አድርጉ። ከዚያ እያንዳንዱን ጣሪያ ጠፍጣፋና ቁልቁል አድርጋችሁ ሞክሩ።', om: "Bantii hundaan akkasuma godhaa. Achii bantii hunda diriiraa fi jal'aa godhaa yaalaa." }, { en: 'Write every test in the table.', am: 'እያንዳንዱን ሙከራ በሰንጠረዡ ውስጥ ጻፉ።', om: 'Yaalii hunda gabatee keessatti barreessaa.' }],
    cols: [['roof', ROOF_TXT.roof], ['slope', ROOF_TXT.slope], ['water', { en: 'Water inside', am: 'ውስጥ የገባ ውሃ', om: 'Bishaan keessa gale' }]],
    predict: [{ en: 'A steep roof keeps more rain out', am: 'ቁልቁል ጣሪያ ብዙ ዝናብ ይከላከላል', om: "Bantiin jal'aan bokkaa caalaa ittisa" }, { en: 'A flat roof keeps more rain out', am: 'ጠፍጣፋ ጣሪያ ብዙ ዝናብ ይከላከላል', om: 'Bantiin diriiraan bokkaa caalaa ittisa' }, { en: 'Slope makes no difference', am: 'ዝንባሌ ለውጥ የለውም', om: "Jal'inni garaagarummaa hin fidu" }],
    explain: { en: 'Water runs off a steep roof quickly, so less soaks through. That is why a tukul roof is tall and pointed. Plastic and tight thatch let little water through. Cardboard soaks up water and gets weaker, so it leaks more the longer it rains.', am: 'ውሃ ከቁልቁል ጣሪያ በፍጥነት ይወርዳል፣ ስለዚህ ጥቂት ብቻ ያልፋል። የጎጆ ጣሪያ ረጅምና ሾጣጣ የሆነው ለዚህ ነው። ፕላስቲክና ጥብቅ የሣር ክዳን ጥቂት ውሃ ብቻ ያሳልፋሉ። ካርቶን ውሃ ይመጣል፣ ይደክማል፣ ስለዚህ ዝናቡ በረዘመ ቁጥር የበለጠ ያፈሳል።', om: "Bishaan bantii jal'aa irraa dafee yaa'a, kanaaf xiqqaa qofatu keessa darba. Bantiin gojoo dheeraa fi qarree kan ta'eef kanaafi. Laastikii fi citaan cimaan bishaan xiqqaa qofa dabarsu. Kaartooniin bishaan xuuxee laafa, kanaaf bokkaan yeroo dheeratu caalaa dhangalaasa." },
    elaborate: { en: 'Challenge: plastic is cheap but gets very hot in the sun. Design a roof that stays dry AND cool.', am: 'ፈተና: ፕላስቲክ ርካሽ ነው፣ ግን በፀሐይ በጣም ይሞቃል። ደረቅና ቀዝቃዛ የሚሆን ጣሪያ ንደፉ።', om: "Qormaata: laastikiin rakasaa dha, garuu aduu keessatti baay'ee ho'a. Bantii gogaa FI qabbanaa'aa ta'u qopheessaa." },
    rubric: { en: 'Runs a fair test (same rain each time), measures the water, and chooses a roof using the results.', am: 'ፍትሐዊ ሙከራ ያደርጋሉ (በየጊዜው እኩል ዝናብ)፣ ውሃውን ይለካሉ፣ በውጤቱም ጣሪያ ይመርጣሉ።', om: "Yaalii haqaa godha (yeroo hunda bokkaa walqixa), bishaan safara, bu'aadhaan bantii filata." } },
  { id: 'herder', icon: '🐄', t: { en: 'Code the Herder', am: 'የእረኛው ኮድ', om: 'Koodii Tiksee' }, topic: { en: 'Sequences, loops and debugging', am: 'ቅደም ተከተል፣ ድግግሞሽና ስህተት ማረም', om: 'Tartiiba, irra deddeebii fi dogoggora sirreessuu' }, age: AGE_KG, mount: simHerder, c: '#0f766e',
    scene: { en: 'A calf is lost in the tall grass. It needs exact directions to get back to the pen. Obsa gives the steps, one at a time, like a computer program.', am: 'አንዲት ጥጃ በረጅሙ ሣር ውስጥ ጠፍታለች። ወደ ጋጣው ለመመለስ ትክክለኛ አቅጣጫ ያስፈልጋታል። ኦብሳ እንደ ኮምፒውተር ፕሮግራም ደረጃዎቹን አንድ በአንድ ይሰጣል።', om: "Jabbiin tokko marga dheeraa keessatti bade. Gara moonaatti deebi'uuf qajeelfama sirrii barbaaddi. Obsaan akka sagantaa kompiitaraatti tarkaanfii tokko tokkoon kenna." },
    q: { en: 'How can we give exact steps, and use repeats to make them shorter?', am: 'ትክክለኛ ደረጃዎችን እንዴት መስጠት እንችላለን፣ በድግግሞሽስ እንዴት እናሳጥራቸዋለን?', om: 'Akkamitti tarkaanfii sirrii kennuu fi irra deddeebiin gabaabsuu dandeenya?' },
    ican: [{ en: 'I can give steps in the right order (a sequence).', am: 'ደረጃዎችን በትክክለኛ ቅደም ተከተል መስጠት እችላለሁ።', om: "Tarkaanfii tartiiba sirriin kennuu nan danda'a." }, { en: 'I can use Repeat to make my code shorter (a loop).', am: 'ኮዴን ለማሳጠር ድገምን መጠቀም እችላለሁ (ድግግሞሽ)።', om: "Koodii koo gabaabsuuf Irra Deebi'i fayyadamuu nan danda'a." }, { en: 'I can find and fix a mistake (debugging).', am: 'ስህተትን ፈልጌ ማረም እችላለሁ።', om: "Dogoggora barbaadee sirreessuu nan danda'a." }],
    cbe: { en: 'Mathematics (position, direction, counting). Screen-free coding builds digital thinking; it is not a separate subject.', am: 'ሂሳብ (ቦታ፣ አቅጣጫ፣ መቁጠር)። ያለ ስክሪን ኮድ ማድረግ ዲጂታል አስተሳሰብን ይገነባል፤ የተለየ የትምህርት ዓይነት አይደለም።', om: "Herrega (bakka, kallattii, lakkaa'uu). Koodii iskiriinii malee yaada dijitaalaa ijaara; gosa barnootaa adda miti." },
    kit: [{ en: 'A coding robot and direction cards from a computer-science building kit (screen-free lessons)', am: 'ከኮምፒውተር ሳይንስ የመገንቢያ ኪት የተገኙ የኮድ ሮቦትና የአቅጣጫ ካርዶች (ያለ ስክሪን ትምህርቶች)', om: 'Roobootii koodii fi kaardii kallattii kiitii ijaarsa saayinsii kompiitaraa irraa (barnoota iskiriinii malee)' }],
    local: [{ en: 'A grid drawn on the ground with chalk or a stick: 7 squares across, 5 down', am: 'በኖራ ወይም በእንጨት መሬት ላይ የተሳለ ሰንጠረዥ: 7 ካሬ ወደ ጎን፣ 5 ወደ ታች', om: 'Lafa irratti kiriitaan ykn uleedhaan kan sararame: iskuweerii 7 gara cinaatti, 5 gadi' }, { en: 'Arrow cards cut from an old box (up, down, left, right)', am: 'ከአሮጌ ካርቶን የተቆረጡ የቀስት ካርዶች (ላይ፣ ታች፣ ግራ፣ ቀኝ)', om: 'Kaardii xiyyaa kaartoonii moofaa irraa muraman (ol, gadi, bitaa, mirga)' }, { en: 'A "Repeat" card with a number', am: 'ቁጥር ያለው "ድገም" ካርድ', om: "Kaardii \"Irra Deebi'i\" lakkoofsa qabu" }, { en: 'One child is the calf; a stone or bush is the pen', am: 'አንድ ልጅ ጥጃ ይሆናል፤ ድንጋይ ወይም ቁጥቋጦ ጋጣ ይሆናል', om: "Mucaan tokko jabbii ta'a; dhagaan ykn daggalli moonaa ta'a" }],
    build: [{ en: 'The "programmer" lays arrow cards in a row. The "calf" may not talk!', am: '"ፕሮግራም ሠሪው" የቀስት ካርዶችን በረድፍ ያስቀምጣል። "ጥጃው" መናገር አይችልም!', om: "\"Sagantaa baasaan\" kaardii xiyyaa tarreessa. \"Jabbiin\" dubbachuu hin danda'u!" }, { en: 'The calf follows the cards exactly, one square per card.', am: 'ጥጃው ካርዶቹን በትክክል ይከተላል፣ ለአንድ ካርድ አንድ ካሬ።', om: 'Jabbiin kaardii sirriitti hordofa, kaardii tokkoof iskuweerii tokko.' }, { en: 'If the calf bumps a bush, that is a bug: change a card and run again.', am: 'ጥጃው ቁጥቋጦ ቢነካ ስህተት ነው: አንድ ካርድ ቀይሩና እንደገና አስኪዱ።', om: "Yoo jabbiin daggala tuqe, sun dogoggora: kaardii tokko jijjiiraatii irra deebi'aa hojjachiisaa." }, { en: 'Use a Repeat card in front of an arrow to say "do this 3 times".', am: '"ይህን 3 ጊዜ አድርጉ" ለማለት ከቀስት ፊት የ"ድገም" ካርድ ተጠቀሙ።', om: "Xiyyaa duratti kaardii \"Irra Deebi'i\" kaa'aatii \"kana yeroo 3 godhaa\" jedhaa." }, { en: 'Swap jobs. Count how many cards each program used.', am: 'ሥራ ተቀያየሩ። እያንዳንዱ ፕሮግራም ስንት ካርድ እንደተጠቀመ ቁጠሩ።', om: "Hojii wal jijjiiraa. Sagantaan tokkoon tokkoon kaardii meeqa akka fayyadame lakkaa'aa." }],
    cols: [['level', { en: 'Level', am: 'ደረጃ', om: 'Sadarkaa' }], ['blocks', { en: 'Blocks used', am: 'የተጠቀምንባቸው ብሎኮች', om: 'Bilookii fayyadamne' }], ['steps', { en: 'Steps moved', am: 'የተጓዘው እርምጃ', om: 'Tarkaanfii deeme' }], ['bugs', { en: 'Bugs fixed', am: 'የታረሙ ስህተቶች', om: "Dogoggora sirraa'e" }]],
    predict: [{ en: 'Repeat will make my code shorter', am: 'ድገም ኮዴን ያሳጥራል', om: "Irra Deebi'i koodii koo gabaabsa" }, { en: 'Repeat will make my code longer', am: 'ድገም ኮዴን ያረዝማል', om: "Irra Deebi'i koodii koo dheeressa" }, { en: 'Repeat makes no difference', am: 'ድገም ለውጥ የለውም', om: "Irra Deebi'i garaagarummaa hin fidu" }],
    explain: { en: 'A program is a list of exact steps in order: a sequence. A loop repeats a step so you write it once. When code goes wrong, we find the bug and fix it. Mistakes are how coders learn.', am: 'ፕሮግራም በቅደም ተከተል የተዘረዘሩ ትክክለኛ ደረጃዎች ነው። ድግግሞሽ አንድን ደረጃ ይደግማል፣ ስለዚህ አንድ ጊዜ ብቻ ትጽፉታላችሁ። ኮድ ሲሳሳት ስህተቱን ፈልገን እናርመዋለን። ኮድ ሠሪዎች የሚማሩት በስህተት ነው።', om: "Sagantaan tarree tarkaanfii sirrii tartiibaan jiruu dha. Irra deddeebiin tarkaanfii tokko irra deebi'a, kanaaf yeroo tokko qofa barreessitu. Yeroo koodiin dogoggoru, dogoggora barbaannee sirreessina. Hojjattoonni koodii dogoggoraan baratu." },
    elaborate: { en: 'Challenge: solve level 3 with 6 blocks or fewer.', am: 'ፈተና: ደረጃ 3ን በ6 ብሎኮች ወይም ከዚያ ባነሰ ፍቱ።', om: 'Qormaata: sadarkaa 3 bilookii 6 ykn isaa gadiin furaa.' },
    rubric: { en: 'Writes a sequence that works, uses a loop to shorten it, and fixes at least one bug without help.', am: 'የሚሠራ ቅደም ተከተል ይጽፋሉ፣ በድግግሞሽ ያሳጥሩታል፣ ቢያንስ አንድ ስህተት ያለ እርዳታ ያርማሉ።', om: 'Tartiiba hojjatu barreessa, irra deddeebiin gabaabsa, yoo xiqqaate dogoggora tokko gargaarsa malee sirreessa.' } },
];
const LAB = Object.fromEntries(LABS.map(l => [l.id, l]));
