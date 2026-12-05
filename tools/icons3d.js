// Iconic Ethiopia, modelled to look real (true proportions, procedural stone, fur, injera and weave textures, a terrain
// heightmap for the Simien escarpment). Rendered once by tools/studio3d.html (renderIcons) into assets/ic-<name>.webp
// for the landing page "Land of origins" stamps. Nothing here ships to phones.
import { THREE } from '../3d/cast3d.js';

const G = () => new THREE.Group();
const M = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; };
const box = (w, h, d, mat, x, y, z) => M(new THREE.BoxGeometry(w, h, d), mat, x, y, z);

// ---------- noise and textures ----------
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const fbm = (x, y, o = 5) => { let s = 0, a = .5, f = 1; for (let i = 0; i < o; i++) { s += a * vnoise(x * f, y * f); f *= 2.03; a *= .5; } return s; };
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
function canvasTex(w, h, draw, rep = [1, 1], srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.anisotropy = 8; return t;
}
// Stone: fbm blotches, optional sediment bands, mineral speckles. Returns colour and bump maps.
function stone(base, { w = 512, h = 512, scale = 60, strata = 0, speck = ['#00000030', '#ffffff30'], n = 9000, lichen = 0, rep = [1, 1], bandK = .08 } = {}) {
  const [r0, g0, b0] = rgb(base), bumpData = new Float32Array(w * h);
  const map = canvasTex(w, h, (g) => {
    const img = g.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const n1 = fbm(x / scale, y / scale), band = strata ? Math.sin(y / h * strata * Math.PI * 2 + fbm(x / 90, y / 40) * 5) * bandK : 0;
      const k = .78 + n1 * .45 + band, i = (y * w + x) * 4; bumpData[y * w + x] = n1 + band;
      let r = r0 * k, gg = g0 * k, b = b0 * k;
      if (lichen && fbm(x / 30 + 9, y / 30) > 1 - lichen) { r = r * .7 + 40; gg = gg * .7 + 55; b = b * .7 + 30; }
      img.data[i] = r; img.data[i + 1] = gg; img.data[i + 2] = b; img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    for (let i = 0; i < n; i++) { g.fillStyle = speck[i % speck.length]; const s = Math.random() * 1.8 + .4; g.fillRect(Math.random() * w, Math.random() * h, s, s); }
  }, rep);
  const bump = canvasTex(w, h, (g) => { const img = g.createImageData(w, h); for (let i = 0; i < w * h; i++) { const v = Math.max(0, Math.min(255, bumpData[i] * 200)); img.data.set([v, v, v, 255], i * 4); } g.putImageData(img, 0, 0); }, rep, false);
  return { map, bump };
}
const stoneMat = (base, o = {}, rough = .92) => { const t = stone(base, o); return new THREE.MeshStandardMaterial({ map: t.map, bumpMap: t.bump, bumpScale: 2.2, roughness: rough }); };
// Fur: short directional strokes over a base colour.
const furMat = (base, dark, light) => new THREE.MeshStandardMaterial({ roughness: .95, map: canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 5000; i++) { g.strokeStyle = i % 2 ? dark : light; g.globalAlpha = .25; g.lineWidth = 1; const x = Math.random() * w, y = Math.random() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (Math.random() - .5) * 2, y + 4 + Math.random() * 5); g.stroke(); }
}, [2, 2]) });
const dirt = (r = 1.3, col = '#8a6a48') => { const m = M(new THREE.CircleGeometry(r, 64), stoneMat(col, { scale: 30, speck: ['#3a2a1a60', '#d8c4a060'], n: 14000 }, 1), 0, .003, 0); m.rotation.x = -Math.PI / 2; m.castShadow = false; return m; };
// A tube that tapers from r0 to r1 along a curve (horns, spouts, leaves).
function taper(curve, r0, r1, mat, seg = 48, rad = 14) {
  const geo = new THREE.TubeGeometry(curve, seg, 1, rad, false), p = geo.attributes.position;
  for (let i = 0; i <= seg; i++) { const c = curve.getPointAt(i / seg), r = r0 + (r1 - r0) * (i / seg);
    for (let j = 0; j <= rad; j++) { const k = i * (rad + 1) + j; p.setXYZ(k, c.x + (p.getX(k) - c.x) * r, c.y + (p.getY(k) - c.y) * r, c.z + (p.getZ(k) - c.z) * r); } }
  geo.computeVertexNormals(); return M(geo, mat);
}
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

// Soft daylight sky for reflections, used with ACES tone mapping when the icons render.
export function iconEnv(renderer) {
  const pm = new THREE.PMREMGenerator(renderer), s = new THREE.Scene(), geo = new THREE.SphereGeometry(10, 48, 24), pos = geo.attributes.position, cols = [];
  const top = new THREE.Color('#cfe4ff'), hor = new THREE.Color('#fff2de'), bot = new THREE.Color('#7d6a52');
  for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) / 10, c = y > 0 ? hor.clone().lerp(top, y) : hor.clone().lerp(bot, Math.min(1, -y * 2)); cols.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  s.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const sun = new THREE.Mesh(new THREE.SphereGeometry(1.4, 16, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 4.6, 4) })); sun.position.set(4, 6, 5); s.add(sun);
  const t = pm.fromScene(s, .03).texture; pm.dispose(); return t;
}

// ---------- Aksum stele (King Ezana's, 4th century): storeys of false windows and beam ends, a rounded head ----------
function stele() {
  const g = G(), gran = stoneMat('#8d867a', { w: 256, h: 1024, scale: 40, speck: ['#5a544a90', '#c4bdb090', '#3d383090'], n: 26000 }, .88);
  const dark = stoneMat('#4d473f', { scale: 20 }, .95);
  const W = .62, D = .24, H = 4.3;
  g.add(dirt(1.4));
  g.add(box(1.5, .16, 1.1, stoneMat('#7f786c', { scale: 30, lichen: .25 }), 0, .08, 0), box(1.12, .16, .8, gran, 0, .24, 0));
  g.add(box(W, H, D, gran, 0, .32 + H / 2, 0));
  const hg = new THREE.CylinderGeometry(W / 2, W / 2, D, 48, 1, false, 0, Math.PI); hg.rotateX(Math.PI / 2); hg.rotateZ(Math.PI / 2);
  g.add(M(hg, gran, 0, .32 + H, 0));
  for (const s of [-1, 1]) g.add(box(.06, H - .2, .02, gran, s * (W / 2 - .03), .32 + H / 2 - .1, D / 2 + .01)); // edge pilasters
  // the carved false door at the foot
  g.add(box(.26, .5, .02, dark, 0, .62, D / 2 + .004), box(.32, .05, .03, gran, 0, .9, D / 2 + .012));
  g.add(M(new THREE.CylinderGeometry(.025, .025, .02, 16).rotateX(Math.PI / 2), gran, .07, .6, D / 2 + .016));
  // storeys: a band of round beam ends ("monkey heads"), then a pair of recessed windows
  for (let i = 0; i < 8; i++) {
    const y = 1.12 + i * .43;
    g.add(box(W - .1, .045, .02, gran, 0, y, D / 2 + .012));
    for (let k = 0; k < 6; k++) g.add(M(new THREE.CylinderGeometry(.022, .022, .03, 14).rotateX(Math.PI / 2), gran, -.2 + k * .08, y + .05, D / 2 + .016));
    for (const s of [-1, 1]) { g.add(box(.13, .2, .012, dark, s * .12, y + .23, D / 2 + .002), box(.17, .03, .025, gran, s * .12, y + .345, D / 2 + .012), box(.03, .2, .02, gran, s * .12, y + .23, D / 2 + .01)); }
  }
  return g;
}

// ---------- Bete Giyorgis, Lalibela (13th century): a cross-shaped church carved down into red volcanic rock ----------
function lalibela() {
  const g = G(), tuff = stoneMat('#a8735c', { scale: 45, strata: 6, bandK: .04, lichen: .2, speck: ['#5a2e1c70', '#e0b49a60'], n: 12000 });
  const roofM = stoneMat('#9c7562', { scale: 35, lichen: .4, speck: ['#5a2e1c70', '#e0b09050'], n: 9000 });
  const wallM = stoneMat('#9e6a54', { scale: 40, strata: 3, bandK: .05, lichen: .15, n: 10000, rep: [3, 1] }, .97), dark = new THREE.MeshStandardMaterial({ color: '#24150e', roughness: 1 });
  const top = 1.55, pit = 1.45, out = 2.25, soil = stoneMat('#7c6a3e', { scale: 18, speck: ['#4f5f2a90', '#b8a46a90'], n: 30000, rep: [4, 1] }, 1);
  g.add(box(2 * pit, .1, 2 * pit, wallM, 0, -.05, 0)); // pit floor
  // the rock around the pit, with its trench walls
  for (const [w, d, x, z] of [[2 * out, out - pit, 0, (out + pit) / 2], [2 * out, out - pit, 0, -(out + pit) / 2], [out - pit, 2 * pit, (out + pit) / 2, 0], [out - pit, 2 * pit, -(out + pit) / 2, 0]]) { g.add(box(w, top, d, wallM, x, top / 2 - .05, z)); g.add(box(w, .04, d, soil, x, top - .03, z)); }
  // plinth: two stepped cross-shaped bases
  const cross = (len, wid, h, mat, y) => { g.add(box(len, h, wid, mat, 0, y, 0), box(wid, h, len, mat, 0, y, 0)); };
  cross(2.05, .95, .1, tuff, .05); cross(1.95, .85, .1, tuff, .15);
  const L = 1.8, Wd = .72, H = 1.08, y0 = .2;
  cross(L, Wd, H, tuff, y0 + H / 2);
  cross(L + .04, Wd + .04, .05, roofM, y0 + H + .025); // cornice
  cross(L - .2, Wd - .2, .04, roofM, y0 + H + .07); cross(L - .5, Wd - .42, .04, roofM, y0 + H + .11); cross(L - .8, .14, .04, roofM, y0 + H + .15); // nested crosses on the roof
  const win = (x, z, ry, y, arched) => { const w = G(); w.add(box(.13, .2, .03, dark, 0, 0, 0)); if (arched) { const a = new THREE.CylinderGeometry(.065, .065, .03, 20, 1, false, 0, Math.PI).rotateX(Math.PI / 2).rotateZ(Math.PI / 2); w.add(M(a, dark, 0, .1, 0)); }
    w.position.set(x, y, z); w.rotation.y = ry; g.add(w); };
  const e = L / 2 + .002, s = Wd / 2 + .002;
  for (const [ax, az, ry] of [[1, 0, Math.PI / 2], [-1, 0, -Math.PI / 2], [0, 1, 0], [0, -1, Math.PI]]) {
    win(ax * e, az * e, ry, y0 + .82, true);
    if (az === 1) g.add(box(.22, .42, .03, dark, 0, y0 + .21, e)); else win(ax * e, az * e, ry, y0 + .38, false);
  }
  for (const ax of [1, -1]) for (const sd of [1, -1]) { win(ax * .62, sd * s, sd > 0 ? 0 : Math.PI, y0 + .82, true); win(sd * s, ax * .62, sd > 0 ? Math.PI / 2 : -Math.PI / 2, y0 + .82, true); win(ax * .62, sd * s, sd > 0 ? 0 : Math.PI, y0 + .38, false); }
  return g;
}

// ---------- Simien Mountains: the great escarpment, pinnacles in the valley, Afroalpine grass on top ----------
function simien() {
  const S = 3.2, N = 180, geo = new THREE.PlaneGeometry(S, S, N, N); geo.rotateX(-Math.PI / 2);
  const p = geo.attributes.position, peaks = [[.35, .55, .75, .16], [-.55, .7, .6, .13], [.95, .35, .5, .12], [-.1, 1.05, .42, .1]];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), edge = .28 * Math.sin(x * 1.7 + .5) + .45 * (fbm(x * 1.1 + 3, 1.7) - .5) + .12 * Math.sin(x * 7);
    const t = Math.min(1, Math.max(0, (z - (-.25 + edge)) / (.42 + .2 * fbm(x * 3, 5)))), cliff = 1 - t * t * (3 - 2 * t); // plateau behind, a sheer drop forward
    let h = .2 + cliff * 1.0 + (fbm(x * 2.2, z * 2.2, 6) - .5) * (.3 + cliff * .15) + (1 - Math.abs(fbm(x * 4, z * 4) * 2 - 1)) * .12;
    for (const [px, pz, ph, pr] of peaks) { const d = Math.hypot(x - px, z - pz) / pr; h += ph * Math.exp(-d * d * 1.3) * (.6 + .8 * (1 - Math.abs(fbm(x * 11, z * 11) * 2 - 1))); }
    h += Math.max(0, fbm(x * 6, z * 6) - .62) * .25 * (1 - cliff);
    p.setY(i, h);
  }
  geo.computeVertexNormals();
  const n = geo.attributes.normal, cols = [], c = new THREE.Color();
  const rock = new THREE.Color('#5a4c40'), rock2 = new THREE.Color('#7a6a58'), grass = new THREE.Color('#6f8a38'), gold = new THREE.Color('#a8964e'), low = new THREE.Color('#3f6a2a');
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i), slope = n.getY(i), r = fbm(p.getX(i) * 14, p.getZ(i) * 14);
    if (slope < .72) { c.copy(rock).lerp(rock2, r); const band = Math.sin(y * 34 + r * 3); if (band > .7) c.lerp(new THREE.Color('#4e6b30'), .55); else if (band < -.6) c.multiplyScalar(.75); }
    else if (y > 1) c.copy(grass).lerp(gold, r * .9); else c.copy(low).lerp(grass, r * .7);
    if (slope < .72 && slope > .6) c.lerp(low, .35);
    cols.push(c.r, c.g, c.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  const g = G(), land = M(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95, flatShading: false })); g.add(land);
  // soil sides so the block reads as a cut diorama
  const side = new THREE.MeshStandardMaterial({ color: '#5a4636', roughness: 1 });
  for (const [x, z, ry] of [[0, S / 2, 0], [0, -S / 2, Math.PI], [S / 2, 0, Math.PI / 2], [-S / 2, 0, -Math.PI / 2]]) {
    const sg = new THREE.PlaneGeometry(S, 1, N, 1), sp = sg.attributes.position;
    for (let i = 0; i < sp.count; i++) { const u = sp.getX(i), top = sp.getY(i) > 0; const wx = ry === 0 ? u : ry === Math.PI ? -u : 0, wz = ry === Math.PI / 2 ? -u : ry === -Math.PI / 2 ? u : 0;
      const k = Math.round(((x + wx) / S + .5) * N) + Math.round(((z + wz) / S + .5) * N) * (N + 1); sp.setY(i, top ? p.getY(Math.max(0, Math.min(p.count - 1, k))) : -.05); }
    const m = M(sg, side, x, 0, z); m.rotation.y = ry; g.add(m);
  }
  return g;
}

// ---------- Walia ibex, found only in the Simien Mountains, on a rock ----------
function ibex() {
  const g = G(), coat = furMat('#7a5233', '#4a2f1c', '#a07450'), belly = furMat('#e6dac4', '#c9b89c', '#fff8ea');
  const dark = furMat('#2e2016', '#1a120b', '#4a3626'), hornM = new THREE.MeshStandardMaterial({ color: '#4e3d2c', roughness: .7 }), hoof = new THREE.MeshStandardMaterial({ color: '#1d1611', roughness: .5 });
  const rg = new THREE.IcosahedronGeometry(.75, 4), rp = rg.attributes.position;
  for (let i = 0; i < rp.count; i++) { const v = V3(rp.getX(i), rp.getY(i), rp.getZ(i)), k = 1 + (fbm(v.x * 2 + 5, v.z * 2 + v.y) - .5) * .5; v.multiplyScalar(k); v.y *= .55; rp.setXYZ(i, v.x * 1.5, v.y, v.z); }
  rg.computeVertexNormals(); g.add(M(rg, stoneMat('#8b8478', { scale: 40, lichen: .25, n: 12000 }), 0, -.08, 0));
  const a = G(); a.position.y = .3; g.add(a);
  const cap = (r, l, mat, x, y, z, rz = 0, rx = 0) => { const m = M(new THREE.CapsuleGeometry(r, l, 8, 18), mat, x, y, z); m.rotation.set(rx, 0, rz); a.add(m); return m; };
  const body = M(new THREE.SphereGeometry(.34, 48, 32), coat, 0, 1, 0); body.scale.set(1.75, .92, .82); a.add(body);
  const chest = M(new THREE.SphereGeometry(.24, 32, 20), coat, .36, 1.02, 0); chest.scale.set(1, 1.15, .95); a.add(chest);
  const bl = M(new THREE.SphereGeometry(.22, 32, 20), belly, 0, .87, 0); bl.scale.set(1.8, .55, .95); a.add(bl);
  cap(.15, .3, coat, .55, 1.24, 0, -.8);
  const head = G(); head.position.set(.76, 1.48, 0); head.rotation.z = -.25; a.add(head);
  const sk = M(new THREE.SphereGeometry(.15, 32, 20), coat); sk.scale.set(1.6, .8, .74); head.add(sk);
  head.add(M(new THREE.SphereGeometry(.03, 16, 12), new THREE.MeshStandardMaterial({ color: '#15100c', roughness: .4 }), .3, -.05, 0));
  const mz = M(new THREE.SphereGeometry(.085, 24, 16), coat, .2, -.06, 0); mz.scale.set(1.3, .8, .85); head.add(mz);
  for (const s of [-1, 1]) {
    head.add(M(new THREE.SphereGeometry(.022, 16, 12), new THREE.MeshPhysicalMaterial({ color: '#120c08', roughness: .1, clearcoat: 1 }), .06, .04, s * .095));
    const ear = M(new THREE.ConeGeometry(.035, .12, 12), coat, -.07, .07, s * .1); ear.rotation.set(s * 1.2, 0, .3); head.add(ear);
    head.add(taper(new THREE.CubicBezierCurve3(V3(-.02, .08, s * .045), V3(.02, .42, s * .07), V3(-.36, .62, s * .13), V3(-.68, .34, s * .17)), .05, .012, hornM));
    for (let i = 1; i < 14; i++) { const cv = new THREE.CubicBezierCurve3(V3(-.02, .08, s * .045), V3(.02, .42, s * .07), V3(-.36, .62, s * .13), V3(-.68, .34, s * .17)), t = i / 15, q = cv.getPointAt(t), tg = cv.getTangentAt(t);
      const ring = M(new THREE.TorusGeometry(.05 - .038 * t, .007, 6, 18), hornM, q.x, q.y, q.z); ring.quaternion.setFromUnitVectors(V3(0, 0, 1), tg); head.add(ring); }
  }
  const beard = M(new THREE.ConeGeometry(.04, .2, 12), dark, .1, -.17, 0); beard.rotation.z = Math.PI + .3; head.add(beard);
  // legs: chestnut above, pale below with a dark front stripe, black hooves
  for (const [x, z, back] of [[.36, .12, 0], [.36, -.12, 0], [-.4, .12, 1], [-.4, -.12, 1]]) {
    { const u = M(new THREE.CylinderGeometry(.085, .042, .44, 16), coat, x, .66, z); u.rotation.z = back ? .18 : 0; a.add(u); }
    { const l = M(new THREE.CylinderGeometry(.034, .03, .42, 12), dark, x + (back ? .05 : 0), .25, z); l.rotation.z = back ? -.1 : 0; a.add(l); }
    a.add(box(.012, .3, .028, belly, x + (back ? .05 : 0) - .03, .27, z));
    a.add(M(new THREE.CylinderGeometry(.035, .045, .07, 14), hoof, x + (back ? .07 : 0), .035, z));
  }
  const tail = M(new THREE.ConeGeometry(.04, .12, 10), dark, -.66, 1.06, 0); tail.rotation.z = 1.9; a.add(tail);
  return g;
}

// ---------- Red hot poker (Kniphofia foliosa), a highland flower ----------
function poker() {
  const g = G(), leafM = new THREE.MeshStandardMaterial({ color: '#4c7a33', roughness: .7, side: THREE.DoubleSide });
  g.add(dirt(.7, '#6e5238'));
  // long arching strap leaves
  for (let i = 0; i < 18; i++) {
    const a = i * 2.4, len = .9 + (i % 4) * .18, lg = new THREE.PlaneGeometry(.07, len, 1, 16); lg.translate(0, len / 2, 0);
    const lp = lg.attributes.position; for (let k = 0; k < lp.count; k++) { const t = lp.getY(k) / len; lp.setZ(k, t * t * len * .55); lp.setX(k, lp.getX(k) * (1 - t * .9)); }
    lg.computeVertexNormals(); const l = M(lg, leafM, 0, 0, 0); l.rotation.y = a; g.add(l);
  }
  const spike = (x, z, h, n) => {
    g.add(M(new THREE.CylinderGeometry(.018, .028, h, 10), new THREE.MeshStandardMaterial({ color: '#5f8a3c', roughness: .6 }), x, h / 2, z));
    const yel = new THREE.Color('#f2dc5a'), org = new THREE.Color('#f28a2a'), red = new THREE.Color('#d2341c');
    for (let r = 0; r < n; r++) { const t = r / (n - 1), y = h + t * .5, c = t < .45 ? yel.clone().lerp(org, t / .45) : org.clone().lerp(red, (t - .45) / .55), mat = new THREE.MeshPhysicalMaterial({ color: c, roughness: .4, clearcoat: .4 });
      const rad = .085 * Math.sin(Math.PI * (.15 + t * .8)) + .02;
      for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2 + r * .5, f = M(new THREE.CylinderGeometry(.016, .01, .15, 8), mat, x + Math.cos(a) * rad, y, z + Math.sin(a) * rad); f.rotation.set(Math.sin(a) * (t < .5 ? 2.4 : 2.0), 0, -Math.cos(a) * (t < .5 ? 2.4 : 2.0)); g.add(f); } }
  };
  spike(0, 0, 1.45, 24); spike(.28, -.18, 1.1, 18);
  return g;
}

// ---------- Injera with wat on a mesob tray ----------
function injera() {
  const g = G();
  const weave = canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#c99a55'; c.fillRect(0, 0, w, h); for (let r = 4; r < 256; r += 7) { c.strokeStyle = r % 14 ? '#a87a3c' : '#e2bb78'; c.lineWidth = 3; c.beginPath(); c.arc(256, 256, r, 0, 7); c.stroke(); }
    c.strokeStyle = '#8b1e1e'; c.lineWidth = 5; for (let k = 0; k < 24; k++) { c.beginPath(); c.arc(256, 256, 236, k / 24 * 6.28, k / 24 * 6.28 + .15); c.stroke(); } });
  const tray = M(new THREE.CylinderGeometry(1.25, 1.12, .12, 64), new THREE.MeshStandardMaterial({ color: '#b98a48', roughness: .9 }), 0, .06, 0); g.add(tray);
  const tt = M(new THREE.CircleGeometry(1.25, 64), new THREE.MeshStandardMaterial({ map: weave, roughness: .9 }), 0, .121, 0); tt.rotation.x = -Math.PI / 2; g.add(tt);
  // injera: spongy, pale, covered in "eyes"
  const inj = canvasTex(1024, 1024, (c, w, h) => { c.fillStyle = '#d6c09a'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) { const x = Math.random() * w, y = Math.random() * h, r = 2 + Math.random() * 4; c.fillStyle = '#a88e68'; c.beginPath(); c.ellipse(x, y, r, r * .8, 0, 0, 7); c.fill(); c.fillStyle = '#e8d8b880'; c.beginPath(); c.arc(x + 1, y - 1, r * .4, 0, 7); c.fill(); } });
  const im = new THREE.MeshStandardMaterial({ map: inj, bumpMap: inj, bumpScale: 3, roughness: .95 });
  const disc = M(new THREE.CylinderGeometry(1.08, 1.08, .025, 72), im, 0, .14, 0); g.add(disc);
  // rolled injera on the side
  for (let i = 0; i < 3; i++) { const r = M(new THREE.CylinderGeometry(.075, .075, .55, 24), im, -.62 + i * .17, .23, .78); r.rotation.set(0, .5, Math.PI / 2); g.add(r); }
  const lump = (r, col, x, z, flat = .42, rough = .6, cc = .12) => { const geo = new THREE.SphereGeometry(r, 40, 24), gp = geo.attributes.position;
    for (let i = 0; i < gp.count; i++) { const v = V3(gp.getX(i), gp.getY(i), gp.getZ(i)), k = 1 + (fbm(v.x * 9 + x * 5, v.z * 9 + v.y * 5) - .5) * .35; gp.setXYZ(i, v.x * k, Math.max(0, v.y) * k * flat, v.z * k); }
    geo.computeVertexNormals(); g.add(M(geo, new THREE.MeshPhysicalMaterial({ color: col, roughness: rough, clearcoat: cc }), x, .152, z)); };
  lump(.32, '#5a170c', 0, 0);                 // doro wat
  const egg = M(new THREE.SphereGeometry(.08, 24, 16), new THREE.MeshPhysicalMaterial({ color: '#f4efe4', roughness: .3, clearcoat: .6 }), .02, .26, .02); egg.scale.set(1, .8, 1.25); g.add(egg);
  const ring = [['#74220e', .26], ['#a65a18', .25], ['#1c3414', .24, .8, .1], ['#e9e2d2', .22, .9, 0], ['#b88414', .24], ['#6f7a2a', .22, .8, .1]];
  ring.forEach(([col, r, rough = .6, cc = .12], i) => { const a = i / ring.length * Math.PI * 2 + .3; lump(r, col, Math.cos(a) * .66, Math.sin(a) * .66, .42, rough, cc); });
  return g;
}

// ---------- Jebena coffee ceremony: black clay pot on a straw ring, sini cups, fresh grass ----------
function jebenaSet() {
  const g = G(); g.add(dirt(1.25, '#7a5a3c'));
  const clayT = stone('#1e1916', { w: 256, h: 256, scale: 20, speck: ['#00000040', '#ffffff18'], n: 3000 });
  const clay = new THREE.MeshPhysicalMaterial({ map: clayT.map, bumpMap: clayT.bump, bumpScale: .8, roughness: .45, clearcoat: .25 });
  const prof = [[0, 0], [.16, .02], [.27, .1], [.32, .24], [.3, .38], [.2, .5], [.09, .58], [.062, .66], [.058, .98], [.078, 1.02], [.068, 1.04], [0, 1.04]].map(([x, y]) => new THREE.Vector2(x, y));
  const pot = G(); pot.position.set(-.25, .06, 0); g.add(pot);
  pot.add(M(new THREE.LatheGeometry(prof, 64), clay));
  pot.add(taper(new THREE.CubicBezierCurve3(V3(.24, .42, 0), V3(.36, .5, 0), V3(.42, .7, 0), V3(.46, .8, 0)), .05, .022, clay, 30, 12));
  pot.add(taper(new THREE.CubicBezierCurve3(V3(-.06, .86, 0), V3(-.3, .85, 0), V3(-.38, .5, 0), V3(-.27, .32, 0)), .025, .025, clay, 30, 10));
  pot.add(M(new THREE.CylinderGeometry(.05, .04, .1, 16), new THREE.MeshStandardMaterial({ color: '#c9a35a', roughness: .95 }), 0, 1.08, 0)); // straw stopper
  const straw = M(new THREE.TorusGeometry(.2, .05, 12, 40), new THREE.MeshStandardMaterial({ color: '#c8a259', roughness: .95 }), -.25, .05, 0); straw.rotation.x = Math.PI / 2; g.add(straw);
  // rekebot tray with sini cups
  const wood = stoneMat('#6b4426', { w: 256, h: 256, scale: 12, strata: 30, n: 1000 }, .7);
  g.add(box(.9, .06, .62, wood, .55, .03, .2));
  const porc = new THREE.MeshPhysicalMaterial({ color: '#fbfaf6', roughness: .15, clearcoat: 1 }), band = new THREE.MeshStandardMaterial({ color: '#2f6fb0', roughness: .4 }), coffee = new THREE.MeshStandardMaterial({ color: '#2a170c', roughness: .2 });
  for (let i = 0; i < 6; i++) { const x = .3 + (i % 3) * .25, z = .08 + Math.floor(i / 3) * .25;
    const cupP = [[0, 0], [.04, 0], [.045, .01], [.075, .1], [.07, .1], [.04, .015], [0, .015]].map(([a, b]) => new THREE.Vector2(a, b));
    g.add(M(new THREE.LatheGeometry(cupP, 32), porc, x, .06, z), M(new THREE.CylinderGeometry(.0745, .072, .012, 32, 1, true), band, x, .145, z), M(new THREE.CircleGeometry(.066, 24).rotateX(-Math.PI / 2), coffee, x, .14, z)); }
  // fresh grass strewn on the floor
  const grassM = new THREE.MeshStandardMaterial({ color: '#5c8d38', roughness: .7, side: THREE.DoubleSide });
  for (let i = 0; i < 70; i++) { const b = M(new THREE.PlaneGeometry(.015, .22 + Math.random() * .12), grassM, (Math.random() - .5) * 2, .01, (Math.random() - .5) * 2); b.rotation.set(-Math.PI / 2 + .1, 0, Math.random() * 6.28); if (Math.hypot(b.position.x + .25, b.position.z) > .3 && Math.hypot(b.position.x - .55, b.position.z - .2) > .55) g.add(b); }
  return g;
}

// ---------- Mesob: a coiled grass basket table with a tall conical lid and woven patterns ----------
export function mesobReal({ bands = null, ground = true } = {}) {
  const pattern = canvasTex(1024, 512, (c, w, h) => {
    c.fillStyle = '#d5b278'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 6) { c.fillStyle = y % 12 ? '#c4a065' : '#e3c48e'; c.fillRect(0, y, w, 3); }
    const tri = (y0, hh, col, n, flip) => { c.fillStyle = col; for (let i = 0; i < n; i++) { const x = i * w / n; c.beginPath(); c.moveTo(x, flip ? y0 : y0 + hh); c.lineTo(x + w / n / 2, flip ? y0 + hh : y0); c.lineTo(x + w / n, flip ? y0 : y0 + hh); c.fill(); } };
    if (bands) bands.forEach((col, i) => { c.fillStyle = col; c.fillRect(0, 60 + i * 70, w, 44); tri(60 + i * 70 + 44, 14, col, 32, true); });
    else { tri(40, 40, '#8f1d22', 24); tri(96, 26, '#2b1d3a', 32, true); tri(150, 40, '#c2531f', 20); tri(250, 50, '#8f1d22', 18, true); tri(330, 26, '#2b1d3a', 32); tri(400, 40, '#c2531f', 24, true); }
    for (let y = 0; y < h; y += 6) { c.fillStyle = '#0000001a'; c.fillRect(0, y + 4, w, 1); }
  });
  const bump = canvasTex(64, 512, (c, w, h) => { for (let y = 0; y < h; y += 6) { const gr = c.createLinearGradient(0, y, 0, y + 6); gr.addColorStop(0, '#000'); gr.addColorStop(.5, '#fff'); gr.addColorStop(1, '#000'); c.fillStyle = gr; c.fillRect(0, y, w, 6); } }, [1, 1], false);
  const mat = new THREE.MeshStandardMaterial({ map: pattern, bumpMap: bump, bumpScale: 2, roughness: .95, side: THREE.DoubleSide });
  const prof = [[.34, 0], [.36, .02], [.22, .18], [.16, .42], [.2, .52], [.5, .64], [.56, .7], [.55, .72],
    [.57, .74], [.5, .86], [.34, 1.1], [.18, 1.38], [.08, 1.56], [.05, 1.62], [.06, 1.66], [0, 1.7]].map(([x, y]) => new THREE.Vector2(x, y));
  const g = G(); if (ground) g.add(dirt(1, '#8a6a48'));
  g.add(M(new THREE.LatheGeometry(prof, 96), mat));
  return g;
}

// name: [make, width, height, yaw, pitch, pad]
export const ICONS = {
  stele: [stele, 240, 320, .45, .12, 1.04],
  lalibela: [lalibela, 320, 260, .6, .78, 1.0],
  simien: [simien, 320, 240, .25, .35, .98],
  jebena: [jebenaSet, 300, 260, .35, .45, 1.04],
  ibex: [ibex, 300, 280, .7, .15, 1.04],
  poker: [poker, 240, 320, .3, .12, 1.04],
  injera: [injera, 300, 240, .3, .75, 1.0],
  mesob: [mesobReal, 240, 300, .3, .2, 1.06],
};
