// Hand-drawn explainer-style SVG art: thick ink outlines, flat warm colours, hand-lettered labels.
// Scenes build up piece by piece (pop-in), with sparkles, arrows and a slow camera push.

const INK = '#2a1a12', SKIN = '#7a4a2e', SKIN_D = '#5e3620', HAIR = '#1b1110';
let _gid = 0;
const uid = p => p + (++_gid);
// An outlined limb: a fat ink stroke with a thinner colour stroke on top.
const limb = (d, col, w = 9) => `<path d="${d}" stroke="${INK}" stroke-width="${w + 5}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

// One DUPLO-style 2x4 brick seen from the side. u = stud width in px.
function brickSVG(c, x, y, u = 20) {
  const hex = BRICK[c].hex, w = u * 4, h = u * 1.2, sw = Math.max(1.5, u / 9);
  let s = `<g class="brk">`;
  for (let i = 0; i < 4; i++) s += `<rect x="${x + i * u + u * 0.18}" y="${y - u * 0.32}" width="${u * 0.64}" height="${u * 0.4}" rx="${u * .12}" fill="${hex}" stroke="${INK}" stroke-width="${sw}"/>`;
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${u * .15}" fill="${hex}" stroke="${INK}" stroke-width="${sw}"/>` +
    `<rect x="${x + u * .2}" y="${y + u * .18}" width="${w - u * .4}" height="${h * 0.22}" rx="2" fill="rgba(255,255,255,.35)"/>`;
  return s + '</g>';
}

// Build from [colour, xStud, level] list. Returns a full svg.
function buildSVG(list, opts = {}) {
  const u = opts.u || 20, maxX = Math.max(16, ...list.map(b => b[1] + 4)), maxL = Math.max(3, ...list.map(b => b[2] + 1));
  const W = maxX * u + 20, H = maxL * u * 1.2 + 30;
  const body = list.map((b, i) => `<g class="drop" style="animation-delay:${opts.anim ? i * 0.5 : 0}s">${brickSVG(b[0], 10 + b[1] * u, H - 10 - (b[2] + 1) * u * 1.2, u)}</g>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" class="build" role="img" aria-label="Brick model"><rect x="0" y="${H - 10}" width="${W}" height="10" rx="5" fill="#e8d9b5"/>${body}</svg>`;
}
// Vertical tower of colours (for games).
function towerSVG(cols, u = 22) {
  const H = Math.max(cols.length * u * 1.2 + 20, 60), W = u * 4 + 20;
  return `<svg viewBox="0 0 ${W} ${H}" class="tower" aria-hidden="true">${cols.map((c, i) => brickSVG(c, 10, H - 6 - (i + 1) * u * 1.2, u)).join('')}</svg>`;
}

// ---------- People ----------
// o: { kind: woman|man|girl|boy|elder, wrap, collar[], wave, point, holding, cls }
const kindOf = o => o.kind || (o.elder ? 'elder' : o.child ? (o.boy ? 'boy' : 'girl') : o.man ? 'man' : 'woman');
function person(x, y, s = 1, o = {}) {
  const kind = kindOf(o), child = kind === 'girl' || kind === 'boy', male = kind === 'man' || kind === 'boy';
  const wrap = o.wrap || '#c62828', cols = o.collar || ['#E53935', '#ffffff', '#1E88E5', '#FDD835'];
  const hem = male ? -80 : -56, clip = uid('rb');
  const robe = `M-30 -170 Q-40 -120 -42 ${hem} Q0 ${hem + 12} 42 ${hem} Q40 -120 30 -170 Q0 -178 -30 -170Z`;
  let checks = '';
  for (let v = -40; v <= 40; v += 18) checks += `<path d="M${v} -180 V${hem + 14}" stroke="rgba(0,0,0,.22)" stroke-width="6"/><path d="M${v + 7} -180 V${hem + 14}" stroke="rgba(0,0,0,.45)" stroke-width="1.4"/>`;
  for (let h = -165; h <= hem + 10; h += 18) checks += `<path d="M-45 ${h} H45" stroke="rgba(0,0,0,.22)" stroke-width="6"/><path d="M-45 ${h + 7} H45" stroke="rgba(0,0,0,.45)" stroke-width="1.4"/>`;
  const rArm = o.wave ? 'M28 -160 Q52 -186 54 -226' : o.point ? 'M28 -160 Q58 -150 82 -150' : 'M28 -160 Q40 -128 40 -98';
  const rHand = o.wave ? [54, -230] : o.point ? [86, -150] : [40, -94];
  const rings = (male ? cols.slice(0, 2) : cols).map((c, i, a) => { const k = a.length - 1 - i; return `<ellipse cx="0" cy="-170" rx="${22 + k * 8}" ry="${8 + k * 3}" fill="${a[k]}" stroke="${INK}" stroke-width="2"/>`; }).join('');
  const beads = Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (i + .5) / 9, rx = 22 + ((male ? 2 : cols.length) - 1) * 8, ry = 8 + ((male ? 2 : cols.length) - 1) * 3; return `<circle cx="${(-Math.cos(a) * rx).toFixed(1)}" cy="${(-170 + Math.sin(a) * ry).toFixed(1)}" r="1.6" fill="#fff"/>`; }).join('');
  const earrings = male ? '' : [-1, 1].map(sd => `<path d="M${sd * 26} -200 q${sd * 7} 20 ${sd * -1} 34" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${sd * 26} -200 q${sd * 7} 20 ${sd * -1} 34" stroke="${cols[0]}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="${sd * 25}" cy="-165" r="3.2" fill="${cols[2] || '#1E88E5'}" stroke="${INK}" stroke-width="1.2"/>`).join('');
  const hair = kind === 'elder' ? '#d8d2c6' : HAIR;
  const band = !male && kind !== 'elder' ? `<path d="M-24 -214 Q0 -225 24 -214" stroke="${INK}" stroke-width="7" fill="none"/><path d="M-24 -214 Q0 -225 24 -214" stroke="${cols[2] || '#1E88E5'}" stroke-width="4" fill="none"/>${[-14, -5, 5, 14].map(bx => `<circle cx="${bx}" cy="${-218 + Math.abs(bx) * .18}" r="2" fill="#fff"/>`).join('')}` : '';
  const head = `<g transform="${child ? 'translate(0 -205) scale(1.25) translate(0 205)' : ''}">
    ${[-1, 1].map(sd => `<circle cx="${sd * 25}" cy="-204" r="6" fill="${SKIN}" stroke="${INK}" stroke-width="2.5"/>`).join('')}
    ${earrings}
    <circle cx="0" cy="-205" r="25" fill="${SKIN}" stroke="${INK}" stroke-width="3"/>
    <path d="M-24 -211 A25 25 0 0 1 24 -211 Q0 -219 -24 -211Z" fill="${hair}" stroke="${INK}" stroke-width="2.5"/>${band}
    <g class="eyes"><ellipse cx="-9" cy="-203" rx="3" ry="3.8" fill="${INK}"/><ellipse cx="9" cy="-203" rx="3" ry="3.8" fill="${INK}"/><circle cx="-8" cy="-204.5" r="1" fill="#fff"/><circle cx="10" cy="-204.5" r="1" fill="#fff"/></g>
    <path d="M-14 -210 q5 -3 9 0 M5 -210 q5 -3 9 0" stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <path d="M-2 -197 q2 3 5 0" stroke="${INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M-8 -190 q8 7 16 0" stroke="${INK}" stroke-width="2.2" fill="#fff" stroke-linecap="round"/>
    <circle cx="-15" cy="-193" r="3.5" fill="#e57373" opacity=".35"/><circle cx="15" cy="-193" r="3.5" fill="#e57373" opacity=".35"/>
  </g>`;
  const staff = kind === 'elder' || o.staff ? limb('M-40 -96 L-46 0', '#8d6e63', 4) : '';
  return `<g transform="translate(${x} ${y}) scale(${s * (child ? .68 : 1)})"><g class="${o.cls || 'bob'}">
    <ellipse cx="0" cy="0" rx="34" ry="7" fill="rgba(0,0,0,.14)"/>
    ${staff}
    ${limb('M-12 -64 V-6', SKIN, 9)}${limb('M12 -64 V-6', SKIN, 9)}
    <ellipse cx="-14" cy="-3" rx="11" ry="5" fill="#6d4c41" stroke="${INK}" stroke-width="2"/><ellipse cx="14" cy="-3" rx="11" ry="5" fill="#6d4c41" stroke="${INK}" stroke-width="2"/>
    ${limb('M-28 -160 Q-40 -128 -40 -98', SKIN, 8)}<circle cx="-40" cy="-94" r="6" fill="${SKIN}" stroke="${INK}" stroke-width="2.5"/>
    <defs><clipPath id="${clip}"><path d="${robe}"/></clipPath></defs>
    <path d="${robe}" fill="${wrap}"/><g clip-path="url(#${clip})">${checks}<path d="M-34 -168 Q6 -120 44 ${hem + 4}" stroke="rgba(0,0,0,.2)" stroke-width="16" fill="none"/></g>
    <path d="${robe}" fill="none" stroke="${INK}" stroke-width="3"/>
    ${male ? `<circle cx="24" cy="-162" r="8" fill="${wrap}" stroke="${INK}" stroke-width="2.5"/>` : ''}
    ${limb(rArm, SKIN, 8)}<circle cx="${rHand[0]}" cy="${rHand[1]}" r="6" fill="${SKIN}" stroke="${INK}" stroke-width="2.5"/>
    ${o.holding ? `<g transform="translate(${rHand[0]} ${rHand[1]})">${o.holding}</g>` : ''}
    ${limb('M0 -170 V-186', SKIN, 11)}
    ${rings}${beads}
    ${head}
  </g></g>`;
}

// ---------- Animals ----------
// East African zebu: hump, dewlap, curved horns. patch = colour of patches (optional).
function cow(x, y, s = 1, col = '#8d5524', flip = false, cls = '', patch) {
  const clip = uid('cw'), pc = patch || (col === '#f2efe6' ? '#8d5524' : null);
  const body = 'M-80 -88 Q-80 -122 -40 -124 L40 -122 Q72 -118 74 -88 Q74 -56 40 -54 L-40 -54 Q-80 -56 -80 -88Z';
  return `<g class="${cls}"><g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
    <ellipse cx="0" cy="0" rx="82" ry="8" fill="rgba(0,0,0,.14)"/>
    ${limb('M-72 -96 Q-90 -70 -80 -36', col, 5)}<ellipse cx="-80" cy="-32" rx="6" ry="10" fill="${INK}"/>
    ${limb('M-50 -60 V-6', col, 11)}${limb('M-28 -60 V-6', col, 11)}${limb('M34 -60 V-6', col, 11)}${limb('M56 -60 V-6', col, 11)}
    ${[-50, -28, 34, 56].map(lx => `<rect x="${lx - 8}" y="-8" width="16" height="8" rx="2" fill="${INK}"/>`).join('')}
    <defs><clipPath id="${clip}"><path d="${body}"/></clipPath></defs>
    <path d="${body}" fill="${col}"/>
    ${pc ? `<g clip-path="url(#${clip})"><path d="M-60 -126 q30 10 20 40 q-20 20 -50 0z" fill="${pc}"/><path d="M10 -60 q14 -30 44 -20 q10 30 -10 40z" fill="${pc}"/></g>` : ''}
    <path d="${body}" fill="none" stroke="${INK}" stroke-width="3"/>
    <path d="M18 -118 Q32 -156 58 -118Z" fill="${col}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M62 -80 Q70 -50 86 -78" fill="${col}" stroke="${INK}" stroke-width="2.5"/>
    <path d="M56 -118 Q84 -132 104 -112 L120 -82 Q122 -68 108 -66 L96 -68 Q76 -80 62 -84Z" fill="${col}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="112" cy="-72" rx="11" ry="8" fill="#e0b49a" stroke="${INK}" stroke-width="2.5"/><circle cx="115" cy="-74" r="1.6" fill="${INK}"/>
    <circle cx="96" cy="-104" r="3.2" fill="${INK}"/><circle cx="97" cy="-105" r="1" fill="#fff"/>
    <path d="M80 -118 q-20 -8 -30 4 q16 8 30 -4z" fill="${col}" stroke="${INK}" stroke-width="2.5"/>
    ${limb('M88 -122 Q80 -150 96 -168', '#f3ead3', 5)}${limb('M98 -122 Q104 -148 122 -160', '#f3ead3', 5)}
  </g></g>`;
}
// Tibo the lamb, the mascot.
function lambSVG(cls = '') { return `<img class="lamb ${cls}" src="assets/tibo.webp" alt="Tibo the lamb" decoding="async" draggable="false">`; }

// ---------- Scene kit (800 x 450) ----------
// Golden-hour highlands: soft blue sky melting into gold at the horizon (no purple anywhere).
const SKY = { day: ['#8cc4e0', '#f8dca2'], golden: ['#7fb6d6', '#fbd08a'], sunset: ['#f7934a', '#ffd79a'], night: ['#16224d', '#3b4a86'], dawn: ['#f9b38f', '#fff0d6'] };
const SUN = { day: [660, 80, 38, '#ffd54f'], golden: [630, 196, 44, '#ffb74d'] };
function sky(t = 'day') {
  const [a, b] = SKY[t], id = uid('sk'), night = t === 'night', [sx0, sy0, sr, sc] = SUN[t] || [400, 230, 66, '#ff7043'];
  const sun = night ? `<circle cx="660" cy="80" r="30" fill="#fff6c9" stroke="${INK}" stroke-width="3"/>${[[120, 60], [300, 40], [480, 90], [560, 30], [220, 110]].map(([sx, sy]) => sparkle(sx, sy, .7, '#fff8d0')).join('')}`
    : `<g class="spin-slow" style="transform-origin:${sx0}px ${sy0}px">${Array.from({ length: 12 }, (_, i) => { const ang = i * Math.PI / 6, r = sr + 10; return `<path d="M${sx0 + Math.cos(ang) * r} ${sy0 + Math.sin(ang) * r} L${sx0 + Math.cos(ang) * (r + 14)} ${sy0 + Math.sin(ang) * (r + 14)}" stroke="#f9a825" stroke-width="5" stroke-linecap="round"/>`; }).join('')}</g>
      <circle cx="${sx0}" cy="${sy0}" r="${sr}" fill="${sc}" stroke="${INK}" stroke-width="3"/>`;
  const cloud = (cx, cy, k) => night ? '' : `<g class="drift" transform="translate(${cx} ${cy}) scale(${k})"><path d="M-40 10 q-10 -24 14 -26 q8 -22 34 -12 q24 -8 30 16 q18 4 10 22z" fill="#fff" stroke="${INK}" stroke-width="2.5"/></g>`;
  const far = night ? '#2f3a2c' : '#d6a95c', near = night ? '#26301f' : '#e7c27c';
  // Distant blue-grey highland hills behind the plain.
  const hills = night ? '' : `<path d="M0 262 L90 226 L170 246 L300 188 L400 236 L470 214 L560 244 L660 200 L800 240 V300 H0Z" fill="#9fb0bf" stroke="${INK}" stroke-width="2"/><path d="M0 262 L90 226 L170 246 L300 188 L400 236 L470 214 L560 244 L660 200 L800 240" fill="none" stroke="#c7d3dc" stroke-width="5" stroke-linejoin="round" opacity=".7"/>`;
  const tufts = night ? '' : Array.from({ length: 14 }, (_, i) => { const gx = 30 + i * 56, gy = 330 + (i % 3) * 30; return `<path d="M${gx} ${gy} l-5 -12 M${gx} ${gy} l0 -15 M${gx} ${gy} l6 -12" stroke="#9c8a3f" stroke-width="2.5" stroke-linecap="round"/>`; }).join('');
  const farTrees = [[90, 262, .45], [700, 258, .5], [520, 266, .35]].map(([fx, fy, fs]) => acacia(fx, fy, fs, true)).join('');
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
    <rect width="800" height="450" fill="url(#${id})"/>${sun}${cloud(170, 70, 1)}${cloud(470, 50, .8)}${hills}
    <path d="M0 268 q140 -34 280 -8 t300 -14 t220 8 V450 H0Z" fill="${far}" stroke="${INK}" stroke-width="2.5"/>${farTrees}
    <path d="M0 312 q200 -26 400 0 t400 -8 V450 H0Z" fill="${near}" stroke="${INK}" stroke-width="2.5"/>${tufts}`;
}
function acacia(x, y, s = 1, far = false) {
  const canopy = 'M-96 -100 Q-82 -132 -42 -126 Q-10 -146 22 -130 Q62 -140 92 -118 Q104 -100 82 -97 Q0 -90 -80 -95 Q-104 -95 -96 -100Z';
  return `<g transform="translate(${x} ${y}) scale(${s})"><g class="${far ? '' : 'sway'}">
    ${limb('M0 0 Q-4 -50 0 -84', '#6d4c41', 9)}${limb('M0 -66 Q-26 -86 -52 -104', '#6d4c41', 5)}${limb('M0 -72 Q24 -92 48 -108', '#6d4c41', 5)}
    <path d="${canopy}" fill="${far ? '#8aa83a' : '#7cb342'}" stroke="${INK}" stroke-width="3"/>
    <path d="M-80 -96 Q0 -90 82 -97 Q60 -104 0 -104 Q-60 -104 -80 -96Z" fill="#558b2f"/>
  </g></g>`;
}
const hut = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="0" cy="0" rx="80" ry="8" fill="rgba(0,0,0,.16)"/>
  <path d="M-58 0 V-52 Q0 -60 58 -52 V0 Q0 6 -58 0Z" fill="#b9814f" stroke="${INK}" stroke-width="3"/>
  <path d="M-46 -14 q20 -4 34 0 M14 -32 q16 -3 30 0" stroke="#9a6438" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M-80 -46 Q-40 -96 0 -128 Q40 -96 80 -46 Q0 -34 -80 -46Z" fill="#cfa45a" stroke="${INK}" stroke-width="3"/>
  <path d="M0 -124 L-56 -48 M0 -124 L-28 -42 M0 -124 L0 -40 M0 -124 L28 -42 M0 -124 L56 -48" stroke="#a87d3a" stroke-width="2.5" fill="none"/>
  <path d="M-80 -46 Q0 -34 80 -46" stroke="#8d6530" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M-14 0 V-34 H14 V0Z" fill="#3e2723" stroke="${INK}" stroke-width="2.5"/></g>`;
function fence(x, y, w) { let s = ''; for (let i = 0; i <= w; i += 16) s += limb(`M${x + i} ${y} l${((i / 16) % 2 ? 4 : -4)} -42`, '#8d6e63', 4); return s; }
const sparkle = (x, y, k = 1, col = '#FDD835') => `<g transform="translate(${x} ${y}) scale(${k})"><path class="twinkle" d="M0 -12 Q2 -2 12 0 Q2 2 0 12 Q-2 2 -12 0 Q-2 -2 0 -12Z" fill="${col}" stroke="${INK}" stroke-width="1.8"/></g>`;
// Thick yellow explainer arrow from (x1,y1) to (x2,y2), drawn on.
function arrow(x1, y1, x2, y2) {
  const a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - Math.cos(a) * 22, hy = y2 - Math.sin(a) * 22, px = Math.sin(a) * 14, py = -Math.cos(a) * 14;
  return `<g class="arrow"><path class="draw" d="M${x1} ${y1} L${hx} ${hy}" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path class="draw" d="M${x1} ${y1} L${hx} ${hy}" stroke="#FDD835" stroke-width="10" stroke-linecap="round"/>
    <path d="M${x2} ${y2} L${hx + px} ${hy + py} L${hx - px} ${hy - py}Z" fill="#FDD835" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g>`;
}
const label = (text, x = 400, y = 52, size = 36) => `<text class="hand" x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${INK}" stroke="#fff" stroke-width="6" paint-order="stroke" letter-spacing="1">${text}</text>`;
const mark = (ok, x, y) => ok ? `<g transform="translate(${x} ${y})"><circle r="24" fill="#43A047" stroke="${INK}" stroke-width="3"/><path d="M-11 0 l7 8 l14 -16" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`
  : `<g transform="translate(${x} ${y})"><circle r="24" fill="#E53935" stroke="${INK}" stroke-width="3"/><path d="M-9 -9 l18 18 M9 -9 l-18 18" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>`;
const fire = (x, y) => `<g transform="translate(${x} ${y})">${limb('M-26 0 L24 -10', '#6d4c41', 6)}${limb('M-22 -10 L26 0', '#6d4c41', 6)}
  <path class="flicker" d="M-18 -6 Q-22 -40 0 -66 Q4 -40 18 -50 Q24 -24 16 -6Z" fill="#FB8C00" stroke="${INK}" stroke-width="3"/><path class="flicker" d="M-8 -8 Q-8 -30 2 -40 Q6 -24 10 -8Z" fill="#FDD835"/></g>`;
const river = () => `<path d="M0 392 q200 -26 400 0 t400 -4 V450 H0Z" fill="#4fc3f7" stroke="${INK}" stroke-width="3"/>${[120, 330, 560, 720].map(wx => `<path class="drift" d="M${wx} 420 q12 -8 24 0 q12 8 24 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}`;
const maize = (x, y, h = 1, cob = true) => `<g transform="translate(${x} ${y}) scale(${h})"><g class="sway">${limb('M0 0 V-170', '#43A047', 6)}
  ${[[-1, -50], [1, -80], [-1, -110], [1, -140]].map(([sd, ly]) => `<path d="M0 ${ly} q${sd * 40} -6 ${sd * 64} 18 q${sd * -30} -2 ${sd * -64} -10z" fill="#66bb6a" stroke="${INK}" stroke-width="2.5"/>`).join('')}
  ${cob ? `<ellipse cx="12" cy="-104" rx="10" ry="26" fill="#FDD835" stroke="${INK}" stroke-width="2.5"/><path d="M6 -84 q6 10 14 0" stroke="#66bb6a" stroke-width="5" fill="none"/>` : ''}</g></g>`;
const miniBricks = cols => cols.map((c, i) => brickSVG(c, -20 + (i % 2) * 6, -i * 13, 10)).join('');
// A scene: sky and ground first, then every part pops in one after another, under a slow camera push.
const scene = (t, ...parts) => `<svg viewBox="0 0 800 450" class="scene" role="img"><g class="kb">${sky(t)}${parts.map((p, i) => `<g class="pop-in" style="animation-delay:${(.2 + i * .35).toFixed(2)}s">${p}</g>`).join('')}</g></svg>`;

// ---------- Cast ----------
const MAMA = { kind: 'woman', wrap: '#c62828', collar: ['#E53935', '#ffffff', '#1E88E5', '#FDD835'] };
const SELAM = { kind: 'girl', wrap: '#1E88E5', collar: ['#FDD835', '#ffffff', '#E53935'] };
const OBSA = { kind: 'boy', wrap: '#E53935', collar: ['#1E88E5', '#ffffff'] };
const KOKO = { kind: 'elder', wrap: '#0277BD', collar: ['#ffffff', '#E53935', '#43A047', '#FDD835'] };
const CAST = {
  girl: SELAM, boy: OBSA, mama: MAMA, koko: KOKO,
  ruth: { kind: 'woman', wrap: '#E53935', collar: ['#1E88E5', '#ffffff', '#FDD835'] },
  man: { kind: 'man', wrap: '#1565C0', collar: ['#E53935', '#ffffff'] },
};
// Head-and-shoulders portrait cut from the full figure.
function avatarSVG(o = {}) {
  const kind = kindOf(o), child = kind === 'girl' || kind === 'boy', s = child ? 1.08 : .92, y = 46 + (child ? 205 * .68 * 1.08 : 205 * .92);
  return `<svg viewBox="0 0 100 100" class="avatar" role="img" aria-label="${o.label || kind}"><rect width="100" height="100" fill="${o.bg || '#fff3e0'}"/>${person(50, y, s, { ...o, cls: 'still' })}</svg>`;
}
// 3D renders from tools/studio3d.html (assets/av-<key>.webp, assets/cow-<coat>.webp).
const AV = (key, label, bg = '#fff3e0') => `<img class="avatar av3d" src="assets/av-${CAST[key] ? key : 'mama'}.webp" alt="${label}" style="background:${bg}" decoding="async">`;
const COW_IMG = { '#8d5524': 'brown', '#f2efe6': 'white', '#2b1d16': 'black', '#c1592c': 'red', '#9e9e9e': 'grey' };
const cowImg = (col, alt = '') => `<img class="cow-svg cow3d" src="assets/cow-${COW_IMG[col] || 'brown'}.webp" alt="${alt || 'cow'}" decoding="async" draggable="false">`;
const nums = (list, y) => list.map(([nx, t]) => `<g transform="translate(${nx} ${y})"><circle r="20" fill="#fff" stroke="${INK}" stroke-width="3"/><text class="hand" y="9" text-anchor="middle" font-size="26" fill="${INK}">${t}</text></g>`).join('');

// ---------- Stories ----------
// Each page: text = the line in all three languages (read with T(p.text)); en = the same English line for the narrator.
// The picture p.s() comes from STORY3D below. Cast and rules: docs/SPEC.md sections 3 and 4. Scenes: docs/STORY_SCENES.md.
const pg = (en, am, om) => ({ en, text: { en, am, om } });
const STORIES = [
  { id: 'gebeta', t: { en: "Grandma's Gebeta", am: 'የእማማ ገበጣ', om: 'Gabata Akkoo' }, age: 'little', act: 'count-herd', cover: '#B71C1C',
    pages: [
      pg('Under the big shade tree, Grandma scoops twelve little pits. A Gebeta board!', 'በትልቁ የጥላ ዛፍ ሥር እማማ አሥራ ሁለት ትናንሽ ጉድጓዶች ቆፈሩ። ገበጣ!', 'Muka gaaddisaa guddaa jalatti Akkoon boolla xixiqqaa kudha lama qotan. Gabata!'),
      pg('Two rows of six. Selam counts: one, two, three, four, five, six!', 'ሁለት ረድፍ፣ በእያንዳንዱ ስድስት። ሰላም ትቆጥራለች: አንድ፣ ሁለት፣ ሦስት፣ አራት፣ አምስት፣ ስድስት!', 'Tarree lama, tokkoon tokkoon jaha. Selam lakkoofti: tokko, lama, sadii, afur, shan, jaha!'),
      pg('Obsa and Kedir put four seeds in every pit. Plop, plop, plop, plop!', 'ኦብሳና ከድር በእያንዳንዱ ጉድጓድ አራት ፍሬ ያስቀምጣሉ። ጧ፣ ጧ፣ ጧ፣ ጧ!', "Obsaa fi Kedir boolla hunda keessa ija afur kaa'u. Tak, tak, tak, tak!"),
      pg('Grandma shows them: scoop the seeds, then sow one in each pit.', 'እማማ አሳዩዋቸው: ፍሬዎቹን አንሱ፣ ከዚያ በእያንዳንዱ ጉድጓድ አንድ አንድ ዝሩ።', 'Akkoon itti agarsiisan: ija fuudhaa, achii boolla tokkotti tokko facaasaa.'),
      pg('Tibo the lamb wants a turn. Tibo eats a seed!', 'ቲቦ ጠቦቱ ተራ ፈለገ። ቲቦ አንድ ፍሬ በላ!', 'Tiboon hoolaan carraa barbaade. Tiboon ija tokko nyaate!'),
      pg("Same seeds for each player. That is fair! Let's play Gebeta too.", 'ለእያንዳንዱ ተጫዋች እኩል ፍሬ። ይህ ፍትሐዊ ነው! እኛም ገበጣ እንጫወት።', 'Taphataa hundaaf ija walqixa. Kun haqa! Nutis Gabata haa taphannu.'),
    ] },
  { id: 'lost-calf', t: { en: 'The Lost Calf', am: 'የጠፋችው ጥጃ', om: 'Jabbii Bade' }, age: 'both', act: 'where-calf', cover: '#B34700',
    pages: [
      pg('Boru lives in Borana. His cousin Obsa comes to visit. One calf is missing!', 'ቦሩ በቦረና ይኖራል። የአጎቱ ልጅ ኦብሳ ሊጠይቀው መጣ። አንዲት ጥጃ ጠፍታለች!', 'Boruun Booranaa keessa jiraata. Firri isaa Obsaan isa daawwachuu dhufe. Jabbiin tokko bade!'),
      pg('Boru leads the way. Is the calf UNDER the acacia tree? No!', 'ቦሩ መንገዱን ይመራል። ጥጃዋ ከግራሩ ዛፍ ሥር አለች? የለችም!', 'Boruun karaa qajeelcha. Jabbiin muka laaftoo JALA jirtii? Lakki!'),
      pg('Obsa asks: is the calf BEHIND the camel? No! The camel just smiles.', 'ኦብሳ ጠየቀ: ጥጃዋ ከግመሉ ኋላ አለች? የለችም! ግመሉ ፈገግ ብቻ ይላል።', 'Obsaan gaafate: jabbiin gaala DUUBA jirtii? Lakki! Gaalli ni seeqa qofa.'),
      pg("Listen! Men sing as they pass water up the well. Boru says: let's go!", 'ስሙ! ወንዶቹ ከጉድጓዱ ውሃ እያቀባበሉ ይዘፍናሉ። ቦሩ "እንሂድ!" አለ።', 'Dhaggeeffadhaa! Dhiironni eela keessaa bishaan ol dabarsaa sirbu. Boruun "Haa deemnu!" jedhe.'),
      pg('Is the calf BESIDE the singing well? Yes! There she is!', 'ጥጃዋ ከሚዘፈንበት ጉድጓድ አጠገብ አለች? አዎ! ያቻት!', 'Jabbiin eela sirbaa CINAA jirtii? Eeyyee! Kunoo jirti!'),
      pg("The calf walks home BESIDE her mother. Let's play it with beans and pebbles!", 'ጥጃዋ ከእናቷ ጎን ወደ ቤት ሄደች። በባቄላና በጠጠር እንጫወተው!', 'Jabbiin haadha ishee CINAA gara manaa deemte. Baaqelaa fi dhagaa xixiqqaan haa taphannu!'),
    ] },
  { id: 'basket-pattern', t: { en: "Grandma's Basket", am: 'የእማማ መሶብ', om: 'Mesoba Akkoo' }, age: 'both', act: 'bead-pattern', cover: '#01579B',
    pages: [
      pg('Grandma sits in the sun. She is weaving a mesob basket.', 'እማማ ፀሐይ ላይ ተቀምጠዋል። መሶብ እየሠሩ ነው።', "Akkoon aduu keessa taa'u. Mesoba hodhaa jiru."),
      pg('Red, yellow, red, yellow. Round and round it goes.', 'ቀይ፣ ቢጫ፣ ቀይ፣ ቢጫ። ዙሪያውን ይዞራል።', 'Diimaa, keelloo, diimaa, keelloo. Naannoo naannoo deema.'),
      pg('Tibo the lamb wants to help. Oh no! Tibo is in the basket!', 'ቲቦ ጠቦቱ መርዳት ፈለገ። ውይ! ቲቦ መሶቡ ውስጥ ገባ!', 'Tiboon hoolaan gargaaruu barbaade. Yaa! Tiboon mesoba keessa seene!'),
      pg('Selam copies the border with red beans and yellow maize. Red, yellow, red, yellow.', 'ሰላም ጠርዙን በቀይ ቦሎቄና በቢጫ በቆሎ ትሠራለች። ቀይ፣ ቢጫ፣ ቀይ፣ ቢጫ።', 'Selam qarqara sana boloqqee diimaa fi boqqolloo keelloon hojjatti. Diimaa, keelloo, diimaa, keelloo.'),
      pg("\"What comes next?\" asks Grandma. Let's think. Red!", '"ቀጥሎ ምን ይመጣል?" ብለው እማማ ጠየቁ። እናስብ። ቀይ!', '"Itti aansee maaltu dhufa?" jedhanii Akkoon gaafatan. Haa yaadnu. Diimaa!'),
    ] },
  { id: 'teff-seed', t: { en: 'The Tiny Teff Seed', am: 'ትንሿ የጤፍ ዘር', om: 'Sanyii Xaafii Xiqqoo' }, age: 'both', act: 'seed-maize', cover: '#1B5E20',
    pages: [
      pg('A teff seed is tiny. Even smaller than an ant!', 'የጤፍ ዘር በጣም ትንሽ ናት። ከጉንዳንም ታንሳለች!', "Sanyiin xaafii baay'ee xiqqaa dha. Goondaa irra iyyuu xiqqaa!"),
      pg('Dad and Selam sow the seeds on soft soil.', 'አባዬና ሰላም ዘሩን ለስላሳ አፈር ላይ ዘሩ።', 'Abbaan fi Selam sanyii biyyoo laafaa irratti facaasan.'),
      pg('The rain comes. A little green shoot pops up!', 'ዝናብ መጣ። ትንሽ አረንጓዴ ቡቃያ ወጣች!', 'Bokkaan roobe. Biqiltuun magariisni xiqqoon ol baate!'),
      pg('Now the teff is tall and golden. Harvest time!', 'አሁን ጤፉ ረጅምና ወርቃማ ነው። የአጨዳ ጊዜ ደረሰ!', "Amma xaafiin dheeraa fi bifa warqee ta'eera. Yeroo haamaa!"),
      pg('Mama and Dad bake injera on the mitad. So round, so big!', 'እማዬና አባዬ በምጣዱ ላይ እንጀራ ጋገሩ። ክብ ነው፣ ትልቅ ነው!', 'Aayyoo fi Abbaan eelee irratti buddeena tolchan. Geengoo dha, guddaa dha!'),
      pg("Seed, shoot, teff, injera! Let's lay it out with seeds and pebbles.", 'ዘር፣ ቡቃያ፣ ጤፍ፣ እንጀራ! በዘርና በጠጠር እንሥራው።', 'Sanyii, biqiltuu, xaafii, buddeena! Sanyii fi dhagaa xixiqqaan haa hojjannu.'),
    ] },
];

// Inside of an <svg> string, to nest drawings in another svg.
const svgInner = svg => svg.slice(svg.indexOf('>') + 1, svg.lastIndexOf('</svg>'));

// Game tile art.
// Game tile art: a small 3D still life per game (tools/props3d.js).
const TILE_ART = Object.fromEntries(['copy', 'cattle', 'beads', 'colour', 'code', 'harvest', 'milk', 'drum', 'silabi', 'letters', 'herd', 'firewood', 'market'].map(id => [id, () => `<img class="p3d" src="assets/tile-${id}.webp" alt="" decoding="async">`]));

// ---------- Animated backgrounds (flat cartoon style, from the user's two references) ----------
// Flat acacia: brown trunk with forked branches and layered flat-topped canopies.
const flatAcacia = (x, y, s, leaf = ['#5fae3a', '#7cc443', '#4a9330'], bark = '#7a4a2a') => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-6 0 L-4 -70 L-30 -110 M-4 -70 L2 -96 L30 -118 M2 -96 L4 -126" stroke="${bark}" stroke-width="9" stroke-linecap="round" fill="none"/>
  <ellipse cx="-30" cy="-118" rx="58" ry="17" fill="${leaf[2]}"/><ellipse cx="30" cy="-126" rx="62" ry="18" fill="${leaf[2]}"/>
  <ellipse cx="-28" cy="-124" rx="52" ry="14" fill="${leaf[0]}"/><ellipse cx="32" cy="-132" rx="56" ry="15" fill="${leaf[0]}"/>
  <ellipse cx="0" cy="-140" rx="44" ry="12" fill="${leaf[1]}"/></g>`;
// Games: a bright sunny day on the green 3D highlands (assets/bg-*.webp from tools/studio3d.html renderBg). Sun pulses, rays turn, 3D clouds drift, the acacia sways.
function bgSunny() {
  return `<svg class="bg-anim bg-sunny" viewBox="0 0 800 560" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs><linearGradient id="bgsS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2fa8f5"/><stop offset=".45" stop-color="#bfe8ff"/></linearGradient>
  <radialGradient id="bgsG"><stop offset="0" stop-color="#fff7b0" stop-opacity=".95"/><stop offset=".45" stop-color="#ffe46b" stop-opacity=".45"/><stop offset="1" stop-color="#ffe46b" stop-opacity="0"/></radialGradient></defs>
  <rect width="800" height="560" fill="url(#bgsS)"/>
  <g class="bg-sun" style="transform-origin:620px 110px"><circle cx="620" cy="110" r="110" fill="url(#bgsG)" class="bg-glow"/>
    <g class="bg-rays" style="transform-origin:620px 110px">${Array.from({ length: 16 }, (_, i) => `<path d="M620 110 L${620 + Math.cos(i * Math.PI / 8) * 62} ${110 + Math.sin(i * Math.PI / 8) * 62}" stroke="#ffd21f" stroke-width="${i % 2 ? 5 : 9}" stroke-linecap="round"/>`).join('')}</g>
    <circle cx="620" cy="110" r="34" fill="#ffe14a"/><circle cx="620" cy="110" r="26" fill="#fff07a"/></g>
  <g class="bg-cloud c1"><image href="assets/bg-cloud.webp" y="40" width="150" height="75"/></g><g class="bg-cloud c2"><image href="assets/bg-cloud.webp" y="120" width="104" height="52"/></g><g class="bg-cloud c3"><image href="assets/bg-cloud.webp" y="18" width="80" height="40" opacity=".85"/></g>
  <image href="assets/bg-hills.webp" width="800" height="560"/>
  <g class="bg-sway" style="transform-origin:150px 490px"><image href="assets/bg-acacia.webp" x="30" y="290" width="240" height="200"/></g>
  </svg>`;
}
// Landing: a golden sunset with birds flying, cloud streaks drifting and 3D hills sliding past (parallax).
// The hill layers are tiling 3D renders: assets/bg-sun-*.webp from tools/studio3d.html renderSunset().
function bgSunset() {
  const bird = (x, y, s, d) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="bg-wing" style="animation-delay:${d}s" d="M-10 0 Q-5 -6 0 0 Q5 -6 10 0" stroke="#3b1d0e" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
  const flock = [[0, 0, 1, 0], [18, 8, .8, .1], [-16, 10, .85, .2], [34, 16, .7, .05], [-30, 20, .7, .15], [10, 24, .6, .25], [48, 6, .6, .3]].map(b => bird(...b)).join('');
  const loop = inner => `<g>${inner}</g><g transform="translate(800 0)">${inner}</g>`; // two copies side by side so the slide loops seamlessly
  return `<svg class="bg-anim bg-sunset" viewBox="0 0 800 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs><linearGradient id="bgtS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f07a12"/><stop offset=".45" stop-color="#f9a52a"/><stop offset=".7" stop-color="#ffd474"/></linearGradient>
  <radialGradient id="bgtG"><stop offset="0" stop-color="#fff8b5"/><stop offset=".35" stop-color="#ffe56b" stop-opacity=".7"/><stop offset="1" stop-color="#ffcc4d" stop-opacity="0"/></radialGradient></defs>
  <rect width="800" height="520" fill="url(#bgtS)"/>
  <circle cx="560" cy="250" r="150" fill="url(#bgtG)" class="bg-glow" style="transform-origin:560px 250px"/>
  <circle cx="560" cy="250" r="58" fill="#ffe24d"/><circle cx="560" cy="250" r="46" fill="#fff27a"/>
  <g class="bg-streak s1"><rect x="0" y="200" width="260" height="10" rx="5" fill="#ffe7a8" opacity=".8"/><rect x="60" y="214" width="180" height="8" rx="4" fill="#ffe7a8" opacity=".6"/></g>
  <g class="bg-streak s2"><rect x="0" y="282" width="320" height="12" rx="6" fill="#ffe0a0" opacity=".7"/></g>
  <g class="bg-flock f1">${flock}</g><g class="bg-flock f2">${flock}</g>
  <g class="bg-par p1">${loop(`<image href="assets/bg-sun-far.webp" y="270" width="800" height="250"/>`)}</g>
  <g class="bg-par p2">${loop(`<image href="assets/bg-sun-mid.webp" y="240" width="800" height="280"/>`)}</g>
  <g class="bg-par p3">${loop(`<image href="assets/bg-sun-near.webp" y="210" width="800" height="310"/>`)}</g>
  <path d="M0 446 Q200 432 400 442 T800 446 V520 H0Z" fill="#f2c27e"/>
  </svg>`;
}

// ---------- 3D story pages ----------
// Each page is a 3D render (tools/stories3d.js) under a slow camera push, with the explainer layer
// (hand-lettered labels, marks, arrows) popping in on top. Positions come from the render's anchors.
const scene3d = (file, ...parts) => `<svg viewBox="0 0 800 450" class="scene" role="img"><g class="kb"><image href="assets/story-${file}.webp" width="800" height="450"/></g>${parts.map((p, i) => `<g class="pop-in" style="animation-delay:${(.45 + i * .35).toFixed(2)}s">${p}</g>`).join('')}</svg>`;
const bigQ = (x, y, size = 90) => `<text class="hand" x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="#E53935" stroke="${INK}" stroke-width="3">?</text>`;
const tag = (t, x, y, anchor = 'middle', size = 22) => `<text class="hand" x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${INK}" stroke="#fff" stroke-width="6" paint-order="stroke">${t}</text>`;
// Overlay words sit in the top-left corner, which every render keeps free (docs/STORY_SCENES.md).
// Mark positions are projected from the render camera onto the props they point at (tools/stories3d.js renderPage).
const lbl = (t, size = 34) => label(T(t), 230, 58, size);
const STORY3D = {
  'gebeta': [
    () => scene3d('gebeta-1', lbl({ en: "GRANDMA'S GEBETA", am: 'የእማማ ገበጣ', om: 'Gabata Akkoo' }), sparkle(498, 332, 1.2), sparkle(552, 344)),
    () => scene3d('gebeta-2', lbl({ en: 'TWO ROWS OF SIX', am: 'ሁለት ረድፍ፣ ስድስት ስድስት', om: 'Tarree lama, jaha jaha' }, 30), nums([[312, '1'], [387, '2'], [461, '3'], [535, '4'], [610, '5'], [684, '6']], 422)),
    () => scene3d('gebeta-3', lbl({ en: 'FOUR IN EACH PIT', am: 'በእያንዳንዱ ጉድጓድ አራት', om: 'Boolla hundatti afur' }, 30), nums([[475, '1'], [515, '2'], [555, '3'], [595, '4']], 352)),
    () => scene3d('gebeta-4', lbl({ en: 'ONE IN EACH PIT', am: 'በእያንዳንዱ ጉድጓድ አንድ', om: 'Boolla hundatti tokko' }, 30), arrow(363, 348, 662, 348), sparkle(692, 330)),
    () => scene3d('gebeta-5', lbl({ en: 'SILLY TIBO!', am: 'አይ ቲቦ!', om: 'Yaa Tiboo!' }), bigQ(559, 200, 64), sparkle(612, 300)),
    () => scene3d('gebeta-6', lbl({ en: 'FAIR SHARES', am: 'እኩል ድርሻ', om: 'Qooda walqixa' }), mark(true, 640, 74), sparkle(313, 336), sparkle(681, 336)),
  ],
  'lost-calf': [
    () => scene3d('lost-calf-1', lbl({ en: 'ONE CALF IS MISSING!', am: 'አንዲት ጥጃ ጠፍታለች!', om: 'Jabbiin tokko bade!' }, 30), bigQ(704, 214)),
    () => scene3d('lost-calf-2', lbl({ en: 'UNDER THE TREE?', am: 'ከዛፉ ሥር?', om: 'Muka jala?' }), mark(false, 565, 303)),
    () => scene3d('lost-calf-3', lbl({ en: 'BEHIND THE CAMEL?', am: 'ከግመሉ ኋላ?', om: 'Gaala duuba?' }), mark(false, 593, 283)),
    () => scene3d('lost-calf-4', lbl({ en: 'LISTEN!', am: 'ስሙ!', om: 'Dhaggeeffadhaa!' }), sparkle(649, 158), sparkle(695, 130), sparkle(612, 116, .8)),
    () => scene3d('lost-calf-5', lbl({ en: 'BESIDE THE WELL!', am: 'ከጉድጓዱ አጠገብ!', om: 'Eela cinaa!' }), mark(true, 607, 237), sparkle(658, 204), sparkle(558, 212)),
    () => scene3d('lost-calf-6', lbl({ en: 'HOME, BESIDE MAMA', am: 'ቤት፣ ከእናቷ ጎን', om: 'Mana, haadha cinaa' }), sparkle(437, 211, 1.3, '#E53935')),
  ],
  'basket-pattern': [
    () => scene3d('basket-pattern-1', lbl({ en: "GRANDMA'S MESOB", am: 'የእማማ መሶብ', om: 'Mesoba Akkoo' }), sparkle(517, 268), sparkle(469, 321, .8)),
    () => scene3d('basket-pattern-2', lbl({ en: 'A PATTERN', am: 'ንድፍ', om: 'Tartiiba halluu' }), tag(T({ en: 'ROUND AND ROUND', am: 'ዙሪያውን ዙሪያውን', om: 'Naannoo naannoo' }), 400, 420, 'middle', 28)),
    () => scene3d('basket-pattern-3', lbl({ en: 'OH NO, TIBO!', am: 'ውይ፣ ቲቦ!', om: 'Yaa Tiboo!' }), sparkle(522, 191, 1.2)),
    () => scene3d('basket-pattern-4', lbl({ en: 'COPY THE PATTERN', am: 'ንድፉን እንሥራ', om: 'Tartiiba haa hojjannu' })),
    () => scene3d('basket-pattern-5', lbl({ en: 'WHAT COMES NEXT?', am: 'ቀጥሎ ምን ይመጣል?', om: 'Itti aansee maaltu dhufa?' }, 30), bigQ(708, 404, 64), sparkle(686, 342, 1.2)),
  ],
  'teff-seed': [
    () => scene3d('teff-seed-1', lbl({ en: 'A TINY SEED', am: 'ትንሽ ዘር', om: 'Sanyii xiqqoo' }), arrow(330, 172, 400, 236), sparkle(470, 232)),
    () => scene3d('teff-seed-2', lbl({ en: 'SOW THE SEEDS', am: 'ዘሩን እንዝራ', om: 'Sanyii haa facaasnu' })),
    () => scene3d('teff-seed-3', lbl({ en: 'RAIN!', am: 'ዝናብ!', om: 'Bokkaa!' })),
    () => scene3d('teff-seed-4', lbl({ en: 'HARVEST!', am: 'አጨዳ!', om: 'Haamaa!' }), sparkle(520, 118, 1.3), sparkle(740, 150)),
    () => scene3d('teff-seed-5', lbl({ en: 'INJERA!', am: 'እንጀራ!', om: 'Buddeena!' }), sparkle(417, 280)),
    () => scene3d('teff-seed-6', lbl({ en: 'SEED, SHOOT, TEFF, INJERA', am: 'ዘር፣ ቡቃያ፣ ጤፍ፣ እንጀራ', om: 'Sanyii, biqiltuu, xaafii, buddeena' }, 26), nums([[165, '1'], [341, '2'], [518, '3'], [695, '4']], 140)),
  ],
};
STORIES.forEach(st => st.pages.forEach((p, i) => { const f = STORY3D[st.id]?.[i]; if (f) p.s = f; }));
