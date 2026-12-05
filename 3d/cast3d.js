// Gojo Mana Play 3D cast. Rounded, toy-like Ethiopian characters built from
// three.js primitives, posed in code, and rendered by studio3d.html into small WebP images and
// sprite strips that the site plays back. Units: about 1 = 1 metre.
import * as THREE from './three.module.min.js';
export { THREE };

// ---------- materials ----------
const cache = {};
const once = (k, f) => cache[k] || (cache[k] = f());
export const gloss = c => once('g' + c, () => new THREE.MeshPhysicalMaterial({ color: c, roughness: .22, clearcoat: 1, clearcoatRoughness: .15 }));
export const matte = (c, r = .8) => once('m' + c + r, () => new THREE.MeshStandardMaterial({ color: c, roughness: r }));
// Nursery-rhyme look: soft, satin skin that catches a warm sheen, like a toddler cartoon.
const skinMat = c => once('s' + c, () => new THREE.MeshPhysicalMaterial({ color: c, roughness: .42, sheen: .7, sheenRoughness: .5, sheenColor: '#ffc29a', clearcoat: .35, clearcoatRoughness: .45 }));
// Ethiopian hand-woven cotton: soft white cloth with a woven tibeb border near the hem and a thin one
// at the neck. cols are the border colours.
export function tibeb(base = '#fbf8f0', cols = ['#1E88E5', '#FB8C00'], rep = 5) {
  return once('t' + base + cols.join() + rep, () => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256; const g = c.getContext('2d');
    g.fillStyle = base; g.fillRect(0, 0, 256, 256);
    g.fillStyle = 'rgba(120,100,70,.06)'; for (let y = 0; y < 256; y += 4) g.fillRect(0, y, 256, 1); // weave
    const band = (y0, h) => {
      g.fillStyle = cols[0]; g.fillRect(0, y0, 256, 4); g.fillRect(0, y0 + h - 4, 256, 4);
      for (let x = 0; x < 256; x += 32) {
        g.fillStyle = cols[(x / 32) % cols.length]; g.beginPath(); g.moveTo(x + 16, y0 + 6); g.lineTo(x + 30, y0 + h / 2); g.lineTo(x + 16, y0 + h - 6); g.lineTo(x + 2, y0 + h / 2); g.closePath(); g.fill();
        g.fillStyle = base; g.beginPath(); g.arc(x + 16, y0 + h / 2, 3.5, 0, 7); g.fill();
      }
    };
    band(186, 34); band(30, 16); // hem band just above the dress bottom, a thin one under the neckline
    const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.repeat.set(rep, 1); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    return new THREE.MeshPhysicalMaterial({ map: t, roughness: .9, sheen: .6, sheenRoughness: .7, sheenColor: '#ffffff', side: THREE.DoubleSide });
  });
}
// A plain coloured cloth (shirts, wraps).
export const shuka = base => once('k' + base, () => new THREE.MeshPhysicalMaterial({ color: base, roughness: .85, sheen: .5, sheenColor: '#ffffff', side: THREE.DoubleSide }));
// Big shiny cartoon eye facing +z: a large iris, a pupil and two catch-lights.
const unlit = c => once('u' + c, () => new THREE.MeshBasicMaterial({ color: c }));
export function bigEye(r, iris = '#4a2612') {
  const e = new THREE.Group();
  e.add(ball(r, gloss('#ffffff'), 0, 0, 0, 1, 1.15, .5));
  e.add(ball(r * .8, gloss(iris), 0, -r * .06, r * .3, 1, 1.12, .45));
  e.add(ball(r * .46, gloss('#0b0503'), 0, -r * .06, r * .5, 1, 1.12, .4));
  e.add(ball(r * .24, unlit('#ffffff'), r * .28, r * .34, r * .66));
  e.add(ball(r * .1, unlit('#ffffff'), -r * .26, -r * .32, r * .64));
  return e;
}

// ---------- geometry helpers ----------
const M = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; };
export const ball = (r, mat, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = M(new THREE.SphereGeometry(r, 48, 32), mat, x, y, z); m.scale.set(sx, sy, sz); return m; };
const cap = (r, len, mat, y) => M(new THREE.CapsuleGeometry(r, len, 12, 32), mat, 0, y, 0);
const put = (parent, child) => (parent.add(child), child); // add() returns the parent; this returns the child
const G = (x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); return g; };
// A ring of real beads (instanced spheres) in a repeating colour pattern.
export function beadRing(radius, y, beadR, colours, flatten = 1) {
  const n = Math.max(6, Math.round((Math.PI * 2 * radius) / (beadR * 2.05)));
  const g = G(0, y, 0);
  colours.forEach((col, ci) => {
    const idx = [...Array(n).keys()].filter(i => i % colours.length === ci);
    const im = new THREE.InstancedMesh(new THREE.SphereGeometry(beadR, 14, 10), gloss(col), idx.length);
    const o = new THREE.Object3D();
    idx.forEach((i, j) => { const a = i / n * Math.PI * 2; o.position.set(Math.cos(a) * radius, 0, Math.sin(a) * radius * flatten); o.updateMatrix(); im.setMatrixAt(j, o.matrix); });
    im.castShadow = true; g.add(im);
  });
  return g;
}

// ---------- characters ----------
// o: { kind: girl|boy|woman|man|elder, skin, dress (cloth colour), border [tibeb colours], shirt, shorts,
//      netela (shawl over the shoulders), hood (netela over the head), wrap (headscarf colour), beads [necklace colours] }
export function person(o) {
  const kind = o.kind || 'woman', child = kind === 'girl' || kind === 'boy', female = kind === 'girl' || kind === 'woman' || kind === 'elder';
  const LS = child ? 1 : 1.55, TS = child ? 1 : 1.3, HR = child ? .5 : .41;
  const skin = skinMat(o.skin || (kind === 'elder' ? '#7a4528' : '#8a5030'));
  const boyish = kind === 'boy' || kind === 'man';
  const cloth = boyish ? shuka(o.shirt || '#FB8C00') : tibeb(o.dress || '#fbf8f0', o.border || ['#1E88E5', '#FB8C00']);
  const root = G(), hips = G(0, .66 * (child ? 1 : 1.42), 0); root.add(hips);
  const rig = { root, hips, base: hips.position.y, child };

  const leg = side => {
    const hip = G(side * (child ? .15 : .14), -.02, 0); hips.add(hip);
    // Chubby, seamless limbs: thick capsules with a skin ball hiding each joint.
    hip.add(cap(.15 * (child ? 1 : .85), .1 * LS, skin, -.12 * LS));
    const knee = G(0, -.25 * LS, 0); hip.add(knee); knee.add(ball(.135 * (child ? 1 : .85), skin, 0, 0, 0));
    knee.add(cap(.135 * (child ? 1 : .82), .08 * LS, skin, -.1 * LS));
    const ankle = G(0, -.23 * LS, 0); knee.add(ankle);
    ankle.add(ball(.14, skin, 0, -.05, .06, 1, .78, 1.45));
    put(ankle, M(new THREE.CylinderGeometry(.15, .15, .05, 32), gloss(o.shoes || '#2b2b2b'), 0, -.13, .07)).scale.set(1, 1, 1.5); // plastic sandal
    ankle.add(M(new THREE.TorusGeometry(.115, .024, 10, 32, Math.PI), gloss(o.shoes || '#2b2b2b'), 0, -.06, .11));
    return { hip, knee, ankle };
  };
  rig.L = leg(1); rig.R = leg(-1);

  const body = G(); hips.add(body); rig.body = body;
  body.add(ball(.28, skin, 0, .28 * TS, 0, 1, 1.1 * TS, .9));
  const prof = [[.0, -.32], [.38, -.32], [.41, -.28], [.37, -.05], [.34, .2], [.34, .42], [.27, .54], [.1, .6], [.0, .6]];
  // Girls and women: a long white dress with a tibeb hem (to the ankle for adults). Boys and men: a shirt and shorts or trousers.
  const hem = boyish ? .22 : child ? -.12 : -.42;
  const dress = M(new THREE.LatheGeometry(prof.map(([x, y]) => new THREE.Vector2(x * (child ? 1 : .94), y < 0 ? y + hem : y * TS)), 48), cloth, 0, .02, 0);
  dress.scale.z = .85; body.add(dress); rig.dress = dress;
  if (boyish) { const sh = M(new THREE.CylinderGeometry(.36, .38, child ? .26 : .62, 32), matte(o.shorts || '#5d4037', .8), 0, child ? -.06 : -.24, 0); sh.scale.z = .82; body.add(sh); }

  const chest = G(0, .5 * TS, 0); body.add(chest); rig.chest = chest;
  // Necklace (optional, e.g. Borana beadwork) and the netela shawl draped over the shoulders.
  const collar = G(0, .13, .02); collar.rotation.x = .22; chest.add(collar); rig.collar = collar;
  if (o.beads) for (let i = 0; i < 2; i++) collar.add(beadRing(.17 + i * .05, -.01 - .02 * i, .026, o.beads, .92));
  if (o.netela || o.hood) {
    const cape = M(new THREE.LatheGeometry([[.1, .2], [.25, .16], [.4, .04], [.47, -.14], [.49, -.3]].map(([x, y]) => new THREE.Vector2(x, y)), 48), tibeb('#fdfbf5', o.border || ['#43A047', '#FDD835'], 6), 0, .02, 0);
    cape.scale.z = .86; chest.add(cape); rig.cape = cape;
  }
  chest.add(cap(.09, .06 + (child ? 0 : .05), skin, .1));

  const arm = side => {
    const sh = G(side * .33, -.02, 0); chest.add(sh);
    sh.add(ball(.12, cloth, 0, 0, 0));
    sh.add(cap(.095, .14 * (child ? 1 : 1.3), skin, -.13 * (child ? 1 : 1.3)));
    const el = G(0, -.27 * (child ? 1 : 1.3), 0); sh.add(el); el.add(ball(.09, skin, 0, 0, 0));
    el.add(cap(.088, .12 * (child ? 1 : 1.3), skin, -.11 * (child ? 1 : 1.3)));
    // Mitten hand with a little thumb.
    el.add(ball(.105, skin, 0, -.28 * (child ? 1 : 1.3), .01, .95, 1.05, .8));
    el.add(ball(.045, skin, -side * .02, -.25 * (child ? 1 : 1.3), .08, 1, 1.3, 1));
    return { sh, el };
  };
  rig.AL = arm(1); rig.AR = arm(-1);

  const head = G(0, (child ? .68 : .62), 0); chest.add(head); rig.head = head;
  const s = HR / .44; // everything on the face scales with the head
  const h = G(); h.scale.setScalar(s); head.add(h);
  // Toddler-cartoon head: round skull, full cheeks low on the face, eyes set low and wide.
  h.add(ball(.44, skin, 0, .02, 0, 1.04, .97, .95));
  for (const sd of [1, -1]) h.add(ball(.22, skin, sd * .17, -.11, .12, 1, .9, .9));
  const hairCol = kind === 'elder' ? '#d9d2c8' : '#24150d';
  const hair = M(new THREE.SphereGeometry(.458, 48, 32, 0, Math.PI * 2, 0, child ? 1.05 : 1.15), matte(hairCol, 1), 0, .05, -.03); hair.scale.set(1.04, .97, .95); h.add(hair);
  // Shuruba: neat braids running from the forehead to the back of the head.
  if (kind === 'girl' || (female && !o.wrap && !o.hood)) for (let i = -2; i <= 2; i++) { const br = M(new THREE.TorusGeometry(.43, .03, 8, 40, Math.PI * .62), matte('#1a0f09', .9), i * .085, .07, -.03); br.rotation.set(0, Math.PI / 2, Math.PI * .22); h.add(br); }
  if (kind === 'girl') h.add(ball(.13, matte('#1a0f09', .9), 0, .02, -.46, 1, 1, .8)); // braids gathered at the back
  // Headscarf (a wrap), or the netela pulled over the head.
  if (o.wrap || o.hood) { // headscarf, or the netela over the head: snug cap, then a back drape open at the whole face
    const nm = o.hood ? tibeb('#fdfbf5', o.border || ['#43A047', '#FDD835'], 4) : matte(o.wrap, .85);
    put(h, M(new THREE.SphereGeometry(.475, 48, 24, 0, Math.PI * 2, 0, 1.05), nm, 0, .06, -.04)).scale.set(1.04, 1, 1);
    // the hood drape comes forward to frame the face down to the shoulders, so it reads as a netela, not a cap
    const gap = o.hood ? 1.55 : 1.9; put(h, M(new THREE.SphereGeometry(o.hood ? .5 : .49, 48, 24, Math.PI / 2 + gap / 2, Math.PI * 2 - gap, .95, o.hood ? 1.45 : 1.25), nm, 0, .04, -.06)).scale.set(1.06, 1.08, 1); // headscarf frames the face too
    if (o.wrap) h.add(ball(.1, nm, 0, .12, -.5, 1.3, .9, .8)); // knot at the back
  }
  const ink = matte(kind === 'elder' ? '#e6dfd6' : '#1a0e08', .7);
  for (const sd of [1, -1]) {
    h.add(ball(.085, skin, sd * .45, -.04, 0, .5, 1, .8));
    if (female) h.add(ball(.03, gloss('#f2c14e'), sd * .47, -.12, 0)); // small gold stud
    const eye = bigEye(child ? .135 : .11); eye.position.set(sd * .17, -.02, .355); eye.rotation.y = sd * .22; h.add(eye);
    if (female) { const lash = M(new THREE.CapsuleGeometry(.014, .05, 6, 10), ink, sd * .29, .1, .34); lash.rotation.z = sd * -.9; h.add(lash); }
    const brow = M(new THREE.TorusGeometry(.07, .014, 8, 20, 1.6), ink, sd * .17, .1, .4); brow.rotation.z = Math.PI / 2 - .8; h.add(brow);
    if (child || female) h.add(ball(.07, once('blush', () => new THREE.MeshStandardMaterial({ color: '#ff6f61', roughness: .9, transparent: true, opacity: .32 })), sd * .27, -.16, .37, 1, .65, .3));
  }
  h.add(ball(.042, skin, 0, -.1, .45, 1.2, .85, .8));                          // button nose
  h.add(ball(.08, matte('#5a1414', .6), 0, -.215, .405, 1.45, .7, .3));        // big open smile
  h.add(ball(.045, matte('#ff8a80', .6), 0, -.245, .42, 1.6, .55, .25));       // tongue
  h.add(ball(.06, gloss('#ffffff'), 0, -.178, .42, 1.6, .22, .2));             // teeth
  return rig;
}

// ---------- poses ----------
const ease = x => x * x * (3 - 2 * x);
export function rest(rig) {
  for (const A of [rig.AL, rig.AR]) { A.sh.rotation.set(0, 0, 0); A.el.rotation.set(0, 0, 0); }
  rig.AL.sh.rotation.z = .18; rig.AR.sh.rotation.z = -.18;
  rig.AL.el.rotation.x = rig.AR.el.rotation.x = -.25;
  for (const L of [rig.L, rig.R]) { L.hip.rotation.set(0, 0, 0); L.knee.rotation.set(0, 0, 0); L.ankle.rotation.set(0, 0, 0); }
  rig.hips.position.y = rig.base; rig.root.scale.set(1, 1, 1); rig.head.rotation.set(.04, 0, .06);
}
// Wave hello: weight shifts, right hand waves high, head tilts.
export function wave(rig, t) {
  rest(rig);
  const w = Math.sin(t * Math.PI * 2 * 1.6);
  rig.AR.sh.rotation.z = -2.5; rig.AR.sh.rotation.x = -.2; rig.AR.el.rotation.z = -.5 * w; rig.AR.el.rotation.x = -.35;
  rig.hips.rotation.z = .03 * Math.sin(t * Math.PI * 2 * .8); rig.head.rotation.z = .1 + .05 * w;
  rig.hips.position.y = rig.base - .015 * Math.abs(w);
}
// The win dance from the test: bounce on every beat, knee lifts, arm pumps, a jump and a cheer.
export const BPM = 112;
export function dance(rig, t, loop = 8) {
  const b = (t * BPM / 60) % loop, beat = Math.floor(b), d = b - beat;
  const land = Math.exp(-Math.pow(d / .16, 2)) + Math.exp(-Math.pow((1 - d) / .16, 2));
  let lift = Math.max(0, Math.sin(Math.PI * d)) * .6, liftSide = beat % 2 ? 1 : -1, cheer = 0, jump = 0;
  if (b >= loop - 4) { const p = (b - (loop - 4)) / 4; jump = Math.max(0, Math.sin(Math.PI * Math.min(1, p * 2))) * (p < .5 ? 1 : 0); cheer = ease(Math.min(1, p * 2.2)) * (1 - ease(Math.max(0, (p - .8) * 5))); lift *= 1 - cheer; }
  // Bouncy nursery-rhyme squash on every landing, stretch on the jump.
  rig.root.scale.set(1 + .05 * land - .03 * jump, 1 - .09 * land + .07 * jump, 1 + .05 * land - .03 * jump);
  rig.hips.position.y = rig.base - .06 * land + .3 * jump;
  const sway = Math.sin(Math.PI * b);
  rig.hips.rotation.y = .18 * sway * (1 - cheer); rig.hips.rotation.z = .05 * sway;
  for (const [Lg, s] of [[rig.L, 1], [rig.R, -1]]) {
    const me = s === liftSide ? lift : 0, bend = .28 * land + .35 * jump;
    Lg.hip.rotation.set(-bend - 1.05 * me, 0, s * (.04 + .1 * jump)); Lg.knee.rotation.set(2 * bend + 1.35 * me, 0, 0); Lg.ankle.rotation.set(-bend * .6 + .3 * me, 0, 0);
  }
  for (const [A, s] of [[rig.AL, 1], [rig.AR, -1]]) {
    const pump = Math.sin(Math.PI * b + (s > 0 ? 0 : Math.PI));
    A.sh.rotation.set((-.55 + .45 * pump) * (1 - cheer) - 2.7 * cheer, 0, s * (.25 + .15 * land) * (1 - cheer) + s * .35 * cheer);
    A.el.rotation.set(-1.5 * (1 - cheer) - .2 * cheer, 0, 0);
  }
  const lag = Math.sin(Math.PI * (b - .18));
  rig.head.rotation.set(.1 * Math.sin(2 * Math.PI * (b - .12)) - .15 * cheer, -.12 * sway, .12 * lag);
  rig.chest.rotation.set(.06 * land, -.08 * sway, 0);
  rig.dress.rotation.z = -.07 * lag; rig.dress.scale.x = 1 + .05 * Math.sin(2 * Math.PI * (b - .25));
  rig.collar.rotation.set(.22 + .08 * Math.sin(2 * Math.PI * (b - .3)), 0, .06 * lag);
  return { jump };
}

// ---------- props ----------
export const BRICK_COLS = ['#E53935', '#FB8C00', '#43A047', '#1E88E5', '#29B6F6', '#FDD835'];
// Gojo kit counter: a plastic bottle cap, ridged rim, open side down like children line them up.
export function brick(c) {
  const g = G(), m = gloss(c);
  g.add(M(new THREE.CylinderGeometry(.14, .145, .09, 40), m, 0, .045, 0));
  for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; g.add(M(new THREE.BoxGeometry(.012, .07, .012), m, Math.cos(a) * .146, .045, Math.sin(a) * .146)); }
  return g;
}
export const bottleCap = brick;
// Gebeta: a carved wooden board, two rows of six pits, a store pit at each end, seeds in the pits.
export function gebeta(seeds = 4) {
  const g = G(), wood = matte('#8d5a2b', .7), dark = matte('#5d3a1a', .8), seed = gloss('#c9a46a');
  g.add(M(new THREE.BoxGeometry(2.3, .16, .78), wood, 0, .08, 0));
  const pit = (x, z, r) => { const p = M(new THREE.CylinderGeometry(r, r * .8, .02, 28), dark, x, .162, z); g.add(p); return p; };
  for (let row = 0; row < 2; row++) for (let i = 0; i < 6; i++) {
    const x = -.8 + i * .32, z = row ? .17 : -.17; pit(x, z, .12);
    for (let k = 0; k < seeds; k++) g.add(ball(.035, seed, x + Math.cos(k * 2.1 + i) * .05, .19, z + Math.sin(k * 2.1 + i) * .05, 1.2, .8, 1));
  }
  for (const sd of [1, -1]) { const st = pit(sd * 1.02, 0, .12); st.scale.z = 2.2; }
  return g;
}
// Cartoon zebu cow: big round head, wide muzzle, huge eyes,
// big floppy ears, upturned horns, round barrel body, short legs, and the hump and dewlap of Ethiopian zebu cattle.
export function cow(col = '#8d5524', patch = null) {
  const g = G(), hide = once('hide' + col, () => new THREE.MeshPhysicalMaterial({ color: col, roughness: .6, sheen: .6, sheenColor: '#ffffff' }));
  const spot = patch && matte(patch, .65), pink = once('muzzle', () => new THREE.MeshPhysicalMaterial({ color: '#b98476', roughness: .5, clearcoat: .2 }));
  const body = ball(.5, hide, 0, .78, 0, 1.3, .92, .88); g.add(body);
  if (spot) for (const [x, y, z, r] of [[-.25, .95, .3, .22], [.2, .7, .38, .18], [-.4, .7, -.3, .2], [.15, 1.05, -.25, .2]]) put(g, ball(r, spot, x, y, z, 1.2, 1, .35)).lookAt(0, .78, 0);
  g.add(ball(.27, hide, .3, 1.3, 0, 1, 1, .85));                             // zebu hump
  g.add(ball(.2, hide, .55, .78, 0, .8, 1.3, .55));                           // dewlap under the neck
  for (const [x, z] of [[.38, .26], [.38, -.26], [-.4, .26], [-.4, -.26]]) {
    g.add(M(new THREE.CapsuleGeometry(.1, .26, 8, 16), hide, x, .3, z));
    g.add(M(new THREE.CylinderGeometry(.1, .11, .08, 20), matte('#2b211c', .5), x, .04, z));  // hoof
  }
  const head = G(.72, 1.12, 0); g.add(head);
  head.add(ball(.33, hide, 0, 0, 0, 1, 1.12, .95));
  head.add(ball(.27, pink, .24, -.2, 0, .85, .72, 1.05));                    // muzzle
  for (const s of [1, -1]) {
    head.add(ball(.045, matte('#3b1c18', .6), .44, -.16, s * .1, .6, .9, 1));  // nostril
    const eye = bigEye(.13, '#5a2e12'); eye.position.set(.22, .1, s * .19); eye.rotation.y = Math.PI / 2 - s * .62; head.add(eye);
    const ear = ball(.17, hide, -.05, .12, s * .38, .55, .28, 1); ear.rotation.x = s * .35; head.add(ear);
    put(head, ball(.12, pink, -.02, .12, s * .4, .3, .18, .8)).rotation.x = s * .35;
    const horn = M(new THREE.ConeGeometry(.055, .34, 16), matte('#f1e6cf', .4), -.08, .42, s * .22); horn.rotation.set(s * .75, 0, .2); head.add(horn);
  }
  head.add(ball(.09, spot || hide, -.02, .33, 0, 1.4, .6, 1.3));            // forelock tuft
  head.scale.setScalar(1.15);
  const tail = G(-.66, .95, 0); g.add(tail); tail.add(M(new THREE.CapsuleGeometry(.03, .4, 6, 10), hide, 0, -.2, 0)); tail.add(ball(.07, spot || matte('#2b211c'), 0, -.45, 0, .8, 1.2, .8));
  g.userData = { head, tail };
  return g;
}
// Tukul / gojo / mana: a round mud-plastered house with a tall conical thatch roof and a small top knob.
export function hut() {
  const g = G(), wall = matte('#c98f5a', .9), thatch = matte('#e9c46a', .95), thatch2 = matte('#d9ae4f', .95);
  g.add(M(new THREE.CylinderGeometry(.82, .86, .95, 48), wall, 0, .475, 0));
  g.add(M(new THREE.CylinderGeometry(.84, .87, .12, 48), matte('#a8703f', .9), 0, .06, 0)); // plinth
  g.add(M(new THREE.ConeGeometry(1.18, 1.25, 48, 4), thatch, 0, 1.55, 0));
  for (const y of [1.15, 1.5, 1.85]) put(g, M(new THREE.TorusGeometry(1.18 * (2.17 - y) / 1.25 + .01, .035, 8, 48), thatch2, 0, y, 0)).rotation.x = Math.PI / 2;
  g.add(ball(.09, matte('#8d5a2b', .6), 0, 2.2, 0, 1, 1.3, 1));                     // top knob
  g.add(M(new THREE.BoxGeometry(.38, .62, .06), matte('#6d4326', .7), 0, .36, .84)); // wooden door
  return g;
}
export function acacia() {
  const g = G(), bark = matte('#8a5a3c', .85), leaf = matte('#5cbf3a', .8), leaf2 = matte('#7fd64f', .8);
  g.add(M(new THREE.CylinderGeometry(.08, .13, 1.6, 14), bark, 0, .8, 0));
  for (const [x, y, z, sx, m] of [[0, 1.75, 0, 1.6, leaf], [.7, 1.65, .1, 1, leaf], [-.75, 1.62, -.1, 1.1, leaf], [.1, 1.9, 0, 1.1, leaf2]]) g.add(ball(.6, m, x, y, z, sx, .34, .95));
  return g;
}

// ---------- story props and poses ----------
// Point: right arm reaches forward and up toward what the character is looking at.
export function point(rig) { rest(rig); rig.AR.sh.rotation.set(-1.35, 0, -.35); rig.AR.el.rotation.set(-.15, 0, 0); rig.head.rotation.set(-.05, -.2, .05); }
// Hold something in front of the chest with both hands.
export function hold(rig, prop) {
  rest(rig); for (const [A, s] of [[rig.AL, 1], [rig.AR, -1]]) { A.sh.rotation.set(-.7, 0, s * .1); A.el.rotation.set(-1.1, 0, 0); }
  if (prop && prop.isObject3D) { prop.position.set(0, -.25, .55); rig.chest.add(prop); }
}
// Kraal: a ring (or arc) of cut thorn branches, as Borana and highland families pen calves at night.
export function boma(r = 1.6, arc = Math.PI * 1.4, start = Math.PI * .8) {
  const g = G(), n = Math.round(r * arc * 6), wood = matte('#7a5a40', .95);
  for (let i = 0; i <= n; i++) { const a = start + arc * i / n; const st = M(new THREE.CylinderGeometry(.035, .05, .8 + (i % 3) * .12, 8), wood, Math.cos(a) * r, .42, Math.sin(a) * r); st.rotation.set((i % 2 ? .12 : -.1), 0, (i % 3 - 1) * .1); g.add(st); }
  const thorn = matte('#9a7a52', 1);
  for (let i = 0; i < n; i++) { const a = start + arc * (i + .5) / n; const br = M(new THREE.CylinderGeometry(.018, .03, 1.1, 6), thorn, Math.cos(a) * r, .45, Math.sin(a) * r); br.rotation.set((i % 2 ? .9 : -.9), -a, 0); g.add(br); }
  for (let i = 0; i < n; i += 2) { const a = start + arc * i / n; g.add(ball(.16, matte('#7c6a3c', 1), Math.cos(a) * r, .7, Math.sin(a) * r, 1.4, .6, 1.1)); } // dry thorny tops
  return g;
}
export function river(w = 30, d = 3.2) {
  const g = G(); const water = M(new THREE.BoxGeometry(w, .06, d), new THREE.MeshPhysicalMaterial({ color: '#4fb3e8', roughness: .15, clearcoat: 1, transmission: 0 }), 0, .03, 0); water.receiveShadow = true; g.add(water);
  for (const s of [1, -1]) g.add(M(new THREE.BoxGeometry(w, .1, .25), matte('#a7834a', 1), 0, .05, s * d / 2));
  for (let i = 0; i < 9; i++) g.add(ball(.09, matte('#9e9e9e', .7), -10 + i * 2.4, .06, (i % 2 ? 1 : -1) * (d / 2 + .1), 1.4, .6, 1));
  return g;
}
export function fire() {
  const g = G(), wood = matte('#6d4c41', .9);
  for (const r of [0, 1.05, 2.1]) { const arm = G(); arm.rotation.y = r; const log = M(new THREE.CylinderGeometry(.07, .08, .95, 10), wood, 0, .08, 0); log.rotation.z = Math.PI / 2; arm.add(log); g.add(arm); }
  const flame = c => new THREE.MeshBasicMaterial({ color: c, toneMapped: false }); // unlit so the flame stays vivid
  g.add(ball(.24, flame('#ff6a13'), 0, .38, 0, 1, 1.5, 1)); g.add(M(new THREE.ConeGeometry(.2, .42, 24), flame('#ff6a13'), 0, .72, 0));
  g.add(ball(.15, flame('#ffb02e'), .02, .34, .1, 1, 1.5, 1)); g.add(M(new THREE.ConeGeometry(.12, .28, 20), flame('#ffb02e'), .02, .58, .1));
  g.add(ball(.08, flame('#fff3a0'), .03, .3, .18, 1, 1.4, 1));
  const light = new THREE.PointLight('#ff9a3c', 14, 9, 1.6); light.position.set(0, .7, 0); light.castShadow = true; g.add(light);
  return g;
}
export function maize(h = 1, cob = true) {
  const g = G(), green = matte('#5aa83a', .7), leaf = matte('#6fbf47', .7);
  g.add(M(new THREE.CylinderGeometry(.04, .06, 2.2 * h, 10), green, 0, 1.1 * h, 0));
  for (let i = 0; i < 6; i++) { const lf = ball(.32 * h, leaf, 0, (.5 + i * .3) * h, 0, 1.4, .06, .35); lf.rotation.set(0, i * 2.1, -.5); lf.translateX(.35 * h); g.add(lf); }
  if (cob) { g.add(ball(.11 * h, gloss('#FDD835'), .12 * h, 1.4 * h, 0, .8, 1.9, .8)); g.add(ball(.1 * h, leaf, .1 * h, 1.3 * h, 0, .9, 1.6, .9)); }
  return g;
}
export function rain(n = 140) {
  const g = G(), m = new THREE.MeshPhysicalMaterial({ color: '#7fd0ff', roughness: .1, clearcoat: 1 });
  for (let i = 0; i < n; i++) g.add(ball(.035, m, -7 + (i * 1.37) % 14, .4 + (i * .53) % 4.2, -3 + (i * .71) % 4.5, 1, 2.6, 1));
  return g;
}
export function seed(s = 1) { return ball(.16 * s, gloss('#FDD835'), 0, 0, 0, 1, .78, .9); }
// Soil cut-away: topsoil, subsoil, rock.
export function soil() {
  const g = G(), w = 4.2, d = 1.2;
  [['#4e342e', .55], ['#a1887f', .55], ['#9e9e9e', .6]].forEach(([c, h], i) => g.add(M(new THREE.BoxGeometry(w, h, d), matte(c, .95), 0, 1.7 - i * .58, 0)));
  g.add(ball(.13, gloss('#FDD835'), -.4, 2.03, .3, 1, .75, .9));
  const worm = M(new THREE.TorusGeometry(.18, .045, 10, 24, Math.PI * 1.3), matte('#e57373', .5), -1.3, 1.75, .62); g.add(worm);
  return g;
}

// ---------- Kerri, game props and word pictures ----------
// Tibo the lamb: a round cloud of cream wool, a brown face with big lidded eyes.
export function lamb() {
  const g = G(), wool = once('wool', () => new THREE.MeshPhysicalMaterial({ color: '#f3e6cf', roughness: .95, sheen: 1, sheenColor: '#ffffff' })), face = matte('#8d4a26', .6);
  for (const [x, y, z, r] of [[0, .62, 0, .36], [-.28, .58, .12, .26], [.26, .6, .14, .25], [-.3, .58, -.14, .25], [.22, .58, -.16, .25], [0, .82, 0, .26], [-.12, .78, .2, .22], [.1, .78, -.2, .22], [-.42, .66, 0, .2]]) g.add(ball(r, wool, x, y, z));
  for (const [x, z] of [[.2, .15], [.2, -.15], [-.22, .15], [-.22, -.15]]) g.add(M(new THREE.CapsuleGeometry(.055, .2, 6, 12), matte('#4e2f1c', .6), x, .2, z));
  const head = G(.45, .72, 0); g.add(head); head.add(ball(.22, face, 0, 0, 0, 1.05, 1, .9));
  head.add(ball(.14, wool, -.05, .17, 0, 1, .7, 1));                        // woolly fringe
  head.add(ball(.1, matte('#b5704a', .55), .17, -.08, 0, .8, .7, 1));       // muzzle
  for (const s of [1, -1]) {
    const eye = bigEye(.075, '#3a1c0c'); eye.position.set(.15, .05, s * .12); eye.rotation.y = Math.PI / 2 - s * .65; head.add(eye);
    put(head, ball(.08, face, -.06, .06, s * .22, .5, .3, 1)).rotation.x = s * .5; // ear
  }
  return g;
}
export function goat() {
  const g = G(), hair = matte('#f4efe6', .8), patch = matte('#5d4037', .8);
  g.add(ball(.36, hair, 0, .6, 0, 1.25, .85, .8)); g.add(ball(.16, patch, -.12, .72, .18, 1.3, 1, .4));
  for (const [x, z] of [[.24, .14], [.24, -.14], [-.26, .14], [-.26, -.14]]) g.add(M(new THREE.CapsuleGeometry(.05, .26, 6, 12), hair, x, .22, z));
  const head = G(.5, .86, 0); g.add(head); head.add(ball(.18, hair, 0, 0, 0, 1.2, .95, .85));
  put(head, M(new THREE.ConeGeometry(.05, .16, 10), hair, .12, -.2, 0)).rotation.z = Math.PI; // beard
  for (const s of [1, -1]) {
    const eye = bigEye(.065, '#3a1c0c'); eye.position.set(.13, .05, s * .1); eye.rotation.y = Math.PI / 2 - s * .65; head.add(eye);
    put(head, M(new THREE.ConeGeometry(.03, .22, 10), matte('#bdb3a4', .5), -.05, .2, s * .06)).rotation.z = .5; // horn
    put(head, ball(.09, hair, -.06, .02, s * .17, .4, .25, 1)).rotation.x = s * .9;                         // ear
  }
  return g;
}
export function drumOld(k = 'L') {
  const g = G(), body = matte(k === 'L' ? '#8d4a26' : '#c62828', .6), skin = matte('#f3e2c7', .7);
  g.add(M(new THREE.CylinderGeometry(.42, .32, .9, 40), body, 0, .45, 0));
  g.add(M(new THREE.CylinderGeometry(.43, .43, .04, 40), skin, 0, .91, 0));
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; const c = M(new THREE.CylinderGeometry(.012, .012, .9, 6), skin, Math.cos(a) * .375, .45, Math.sin(a) * .375); c.rotation.set(-Math.sin(a) * .11, 0, Math.cos(a) * .11); g.add(c); }
  put(g, M(new THREE.TorusGeometry(.42, .03, 8, 40), gloss('#FDD835'), 0, .86, 0)).rotation.x = Math.PI / 2;
  return g;
}
export const bean = () => { const g = G(); g.add(ball(.2, gloss('#8d3b2a'), 0, .12, 0, 1.4, .75, .9)); g.add(ball(.05, matte('#d08b72', .5), .05, .2, .06, 1.6, .4, .6)); return g; };
export const cob = () => { const g = G(); g.add(ball(.14, gloss('#FDD835'), 0, .32, 0, .8, 2.2, .8)); put(g, ball(.13, matte('#66bb6a', .7), -.08, .22, .05, .6, 2, .7)).rotation.z = .35; return g; };
export const stone = () => { const g = G(); for (const [x, y, z, r, c] of [[-.1, .13, 0, .17, '#9e9e9e'], [.14, .11, .06, .14, '#8d8d8d'], [.02, .28, .02, .12, '#b0b0b0']]) g.add(ball(r, matte(c, .9), x, y, z, 1.15, .85, 1)); return g; };
export function basket(item) {
  const g = G(), weave = matte('#c8a165', .9);
  g.add(M(new THREE.CylinderGeometry(.55, .42, .5, 40, 1, true), weave, 0, .25, 0));
  g.add(M(new THREE.CylinderGeometry(.42, .42, .03, 40), weave, 0, .02, 0));
  for (const y of [.12, .25, .38]) put(g, M(new THREE.TorusGeometry(.43 + y * .25, .018, 6, 48), matte('#9c7a45', .9), 0, y, 0)).rotation.x = Math.PI / 2;
  put(g, M(new THREE.TorusGeometry(.56, .045, 10, 48), matte('#a8844f', .9), 0, .5, 0)).rotation.x = Math.PI / 2;
  if (item) for (const [x, z, r] of [[-.15, .05, .3], [.15, -.05, -.4], [0, .15, 1.2]]) { const it = item(); it.position.set(x, .38, z); it.rotation.y = r; it.scale.setScalar(.8); g.add(it); }
  return g;
}
export function cup(level = .6) {
  const g = G(), glass = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: .1, transparent: true, opacity: .45 });
  g.add(M(new THREE.CylinderGeometry(.26, .21, .6, 32, 1, true), glass, 0, .3, 0));
  if (level > 0) g.add(M(new THREE.CylinderGeometry(.205 + .05 * level, .205, .58 * level, 32), matte('#fffdf4', .5), 0, .29 * level + .01, 0));
  put(g, M(new THREE.TorusGeometry(.12, .025, 8, 24, Math.PI), glass, .27, .32, 0)).rotation.z = -Math.PI / 2;
  return g;
}
export function shukaCloth() { const g = G(); for (let i = 0; i < 3; i++) put(g, M(new THREE.BoxGeometry(1, .08, .7), shuka('#c62828'), 0, .04 + i * .085, 0)).rotation.y = (i - 1) * .06; return g; }
export function sun3d() {
  const g = G(), core = new THREE.MeshStandardMaterial({ color: '#ffd54f', emissive: '#ffb300', emissiveIntensity: .8, roughness: .4 });
  g.add(ball(.4, core, 0, .6, 0));
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; put(g, M(new THREE.ConeGeometry(.07, .26, 12), core, Math.cos(a) * .58, .6 + Math.sin(a) * .58, 0)).rotation.z = a - Math.PI / 2; }
  return g;
}
export function drop() {
  const g = G(), w = new THREE.MeshPhysicalMaterial({ color: '#4fc3f7', roughness: .05, clearcoat: 1 });
  g.add(ball(.3, w, 0, .32, 0)); g.add(M(new THREE.ConeGeometry(.29, .5, 32), w, 0, .7, 0)); g.add(ball(.07, new THREE.MeshBasicMaterial({ color: '#ffffff' }), -.12, .42, .25));
  return g;
}
export function stick(len = 1.6) {
  const g = G(), wood = matte('#8d6e63', .9);
  g.add(M(new THREE.CylinderGeometry(.06, .07, len, 12), wood, 0, len / 2, 0));
  put(g, M(new THREE.CylinderGeometry(.03, .02, .25, 8), wood, .07, len * .7, 0)).rotation.z = -.6; // a little side twig
  return g;
}
export function bundle() {
  const g = G();
  for (let i = 0; i < 10; i++) { const s = stick(1.6); s.position.set((i % 5 - 2) * .13, 0, i < 5 ? .06 : -.06); s.rotation.z = (i % 5 - 2) * .02; g.add(s); }
  for (const y of [.45, 1.1]) put(g, M(new THREE.TorusGeometry(.36, .03, 8, 32), matte('#c62828', .7), 0, y, 0)).rotation.x = Math.PI / 2;
  return g;
}
// A glossy block with letters printed on the front (syllables, letters, sums).
export function textBlock(text, col = '#ffffff', ink = '#2a1a12', w = .9) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 220; const x = c.getContext('2d');
  x.fillStyle = col; x.fillRect(0, 0, 256, 220); x.fillStyle = ink; x.font = '900 150px Inter, system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 128, 118);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const side = new THREE.MeshPhysicalMaterial({ color: col, roughness: .35, clearcoat: .6 }), face = new THREE.MeshPhysicalMaterial({ map: t, roughness: .35, clearcoat: .6 });
  const g = G(); g.add(M(new THREE.BoxGeometry(w, .78, .3), [side, side, side, side, face, side], 0, .39, 0)); return g;
}
// ---------- 2D labs fallback sprites (rendered to assets/lab-*.webp) ----------
export function jerrycan(c = '#f2c418') {
  const g = G(), body = gloss(c);
  g.add(M(new THREE.BoxGeometry(.5, .6, .26), body, 0, .3, 0));
  for (const [x, y] of [[-.25, 0], [.25, 0], [-.25, .6], [.25, .6]]) g.add(ball(.02, body, x, y, 0)); // soften corners
  g.add(M(new THREE.CylinderGeometry(.06, .06, .1, 20), gloss('#3a3a3a'), -.14, .65, 0));
  put(g, M(new THREE.TorusGeometry(.1, .03, 10, 24, Math.PI), body, .1, .6, 0));
  return g;
}
export function toyCar() {
  const g = G();
  put(g, M(new THREE.CapsuleGeometry(.14, .4, 8, 20), gloss('#E53935'), 0, .22, 0)).rotation.z = Math.PI / 2;
  g.add(ball(.15, gloss('#ff7961'), .02, .34, 0, 1.2, .8, .9));
  g.add(ball(.07, gloss('#bde8ff'), .12, .38, 0, .6, .6, 1.25));
  for (const [x, z] of [[-.2, .14], [.2, .14], [-.2, -.14], [.2, -.14]]) put(g, M(new THREE.CylinderGeometry(.1, .1, .07, 24), gloss('#1E88E5'), x, .1, z)).rotation.x = Math.PI / 2;
  return g;
}
export function well() {
  const g = G(), stoneM = matte('#a6a6a6', .85);
  g.add(M(new THREE.CylinderGeometry(1, 1.05, .7, 40, 1, true), stoneM, 0, .35, 0));
  put(g, M(new THREE.TorusGeometry(1, .12, 12, 40), matte('#bdbdbd', .8), 0, .7, 0)).rotation.x = Math.PI / 2;
  g.add(M(new THREE.CylinderGeometry(.92, .92, .02, 40), gloss('#3a7fb8'), 0, .5, 0));
  return g;
}
export function pulleyWheel() {
  const g = G();
  put(g, M(new THREE.CylinderGeometry(.3, .3, .12, 40), matte('#8d6e63', .7), 0, 0, 0)).rotation.x = Math.PI / 2;
  put(g, M(new THREE.TorusGeometry(.3, .04, 10, 40), matte('#5d4037', .7), 0, 0, 0));
  put(g, M(new THREE.CylinderGeometry(.07, .07, .16, 20), gloss('#3a3a3a'), 0, 0, 0)).rotation.x = Math.PI / 2;
  return g;
}
export function coin() { const g = G(); put(g, M(new THREE.CylinderGeometry(.3, .3, .07, 40), gloss('#fbc02d'), 0, .3, 0)).rotation.x = Math.PI / 2; g.add(M(new THREE.TorusGeometry(.24, .02, 8, 40), gloss('#f9a825'), 0, .3, .04)); return g; }
export function beadString(cols = ['#E53935', '#ffffff', '#1E88E5', '#FDD835', '#E53935', '#ffffff', '#43A047']) {
  const g = G(); cols.forEach((c, i) => { const a = Math.PI * (i + .5) / cols.length; g.add(ball(.13, gloss(c), -Math.cos(a) * .9, .7 - Math.sin(a) * .45, 0)); }); return g;
}

// ---------- Ethiopian places and things ----------
// Eucalyptus: tall pale trunk, narrow blue-green crown (planted around highland villages and towns).
export function eucalyptus(h = 1) {
  const g = G(), bark = matte('#d8cbb5', .8), leaf = matte('#6e9e78', .85), leaf2 = matte('#8bb48e', .85);
  g.add(M(new THREE.CylinderGeometry(.06 * h, .11 * h, 3.2 * h, 12), bark, 0, 1.6 * h, 0));
  for (const [x, y, z, r, m] of [[0, 3.1, 0, .55, leaf], [.18, 2.6, .1, .45, leaf2], [-.2, 2.3, -.05, .42, leaf], [.05, 3.55, 0, .38, leaf2]]) g.add(ball(r * h, m, x * h, y * h, z * h, .9, 1.35, .9));
  return g;
}
// Enset (false banana): a thick pale stem and big paddle leaves fanning out.
export function enset(s = 1) {
  const g = G(), stem = matte('#9fbf6a', .7), leaf = matte('#3f9a3a', .6), rib = matte('#b84a3a', .6);
  g.add(M(new THREE.CylinderGeometry(.18 * s, .26 * s, 1 * s, 16), stem, 0, .5 * s, 0));
  for (let i = 0; i < 7; i++) {
    const a = i / 7 * Math.PI * 2, arm = G(0, 1 * s, 0); arm.rotation.y = a; g.add(arm);
    const lf = ball(.6 * s, leaf, .55 * s, .45 * s, 0, 1.25, .05, .32); lf.rotation.z = .75; arm.add(lf);
    const r = M(new THREE.CylinderGeometry(.02 * s, .02 * s, 1.3 * s, 6), rib, .5 * s, .4 * s, 0); r.rotation.z = -.82; arm.add(r);
  }
  return g;
}
// Coffee shrub: a round glossy bush with bright red cherries.
export function coffeeShrub(s = 1) {
  const g = G(), leaf = gloss('#2f7d32'), cherry = gloss('#d32f2f');
  g.add(M(new THREE.CylinderGeometry(.04 * s, .06 * s, .5 * s, 8), matte('#6d4c41'), 0, .25 * s, 0));
  for (const [x, y, z, r] of [[0, .8, 0, .45], [.3, .6, .1, .32], [-.3, .62, -.05, .33], [0, 1.1, 0, .3]]) g.add(ball(r * s, leaf, x * s, y * s, z * s, 1, .9, 1));
  for (let i = 0; i < 14; i++) { const a = i * 2.4, y = .45 + (i % 5) * .15; g.add(ball(.05 * s, cherry, Math.cos(a) * .42 * s, y * s, Math.sin(a) * .42 * s)); }
  return g;
}
// A patch of teff: fine golden-green tufts (green when young, gold at harvest).
export function teff(w = 3, d = 1.4, ripe = false) {
  const g = G(), m = matte(ripe ? '#d9b44a' : '#8cc04f', .9), m2 = matte(ripe ? '#c99f36' : '#77ae3f', .9);
  for (let i = 0; i < Math.round(w * d * 14); i++) { const x = ((i * 0.618) % 1 - .5) * w, z = ((i * 0.381) % 1 - .5) * d; g.add(M(new THREE.ConeGeometry(.07, .38 + (i % 3) * .08, 6), i % 2 ? m : m2, x, .2, z)); }
  return g;
}
// Jebena: the round clay coffee pot with a long neck and a spout, and small cini cups on a tray.
export function jebena() {
  const g = G(), clay = gloss('#2b1a12');
  g.add(ball(.32, clay, 0, .32, 0, 1, .95, 1));
  g.add(M(new THREE.CylinderGeometry(.07, .1, .42, 20), clay, 0, .78, 0));
  put(g, M(new THREE.CylinderGeometry(.035, .05, .34, 12), clay, .3, .5, 0)).rotation.z = -.9;           // spout
  put(g, M(new THREE.TorusGeometry(.14, .028, 8, 20, Math.PI * 1.2), clay, -.22, .62, 0)).rotation.z = 1.9; // handle
  g.add(ball(.07, matte('#e9c46a', .9), 0, 1.02, 0, 1, .8, 1));                                            // straw stopper
  return g;
}
export function coffeeTray(n = 6) {
  const g = G(), tray = matte('#8d5a2b', .7), cup = gloss('#ffffff'), band = gloss('#1E88E5');
  g.add(M(new THREE.CylinderGeometry(.62, .62, .05, 40), tray, 0, .025, 0));
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, x = Math.cos(a) * .38, z = Math.sin(a) * .38;
    g.add(M(new THREE.CylinderGeometry(.075, .055, .11, 20), cup, x, .1, z)); g.add(M(new THREE.CylinderGeometry(.077, .077, .015, 20), band, x, .14, z)); }
  return g;
}
// Mesob: the tall woven basket with a domed lid, in coloured bands.
export function mesob(cols = ['#E53935', '#FDD835', '#1E88E5', '#43A047']) {
  const g = G(), base = matte('#d9b27a', .9);
  g.add(M(new THREE.CylinderGeometry(.18, .3, .45, 32), base, 0, .22, 0));
  g.add(M(new THREE.CylinderGeometry(.5, .2, .32, 32), base, 0, .6, 0));
  g.add(ball(.5, base, 0, .76, 0, 1, .7, 1));
  g.add(ball(.08, base, 0, 1.12, 0));
  cols.forEach((c, i) => { put(g, M(new THREE.TorusGeometry(.42 - i * .09, .03, 8, 40), gloss(c), 0, .85 + i * .07, 0)).rotation.x = Math.PI / 2; });
  for (const [y, r] of [[.5, .42], [.62, .5]]) put(g, M(new THREE.TorusGeometry(r, .025, 8, 40), gloss(cols[0]), 0, y, 0)).rotation.x = Math.PI / 2;
  return g;
}
// Camel (Borana lowlands): long legs, one hump, a curved neck, friendly face.
export function camel() {
  const g = G(), hair = matte('#c8a271', .8), dark = matte('#7a5a3a', .7);
  g.add(ball(.5, hair, 0, 1.35, 0, 1.4, .75, .75)); g.add(ball(.3, hair, -.05, 1.75, 0, 1.1, .9, .8));
  for (const [x, z] of [[.42, .2], [.42, -.2], [-.45, .2], [-.45, -.2]]) { g.add(M(new THREE.CapsuleGeometry(.07, .9, 6, 12), hair, x, .6, z)); g.add(ball(.09, dark, x, .08, z, 1.2, .6, 1.2)); }
  const neck = M(new THREE.CapsuleGeometry(.12, .7, 8, 16), hair, .78, 1.65, 0); neck.rotation.z = -.7; g.add(neck);
  const head = G(1.12, 2.02, 0); g.add(head); head.add(ball(.2, hair, 0, 0, 0, 1.5, .85, .8)); head.add(ball(.12, matte('#b38a5c', .6), .22, -.06, 0, 1, .8, 1));
  for (const s of [1, -1]) { const eye = bigEye(.07, '#3a1c0c'); eye.position.set(.08, .07, s * .13); eye.rotation.y = Math.PI / 2 - s * .6; head.add(eye); head.add(ball(.05, hair, -.15, .14, s * .12, .6, 1, .6)); }
  return g;
}
// Amba: the flat-topped mountain of the highlands, soft and green.
export function amba(w = 3, h = 1.6, col = '#7fb35a') {
  const g = G(); g.add(M(new THREE.CylinderGeometry(w * .45, w * .62, h, 40), matte(col, .95), 0, h / 2, 0));
  g.add(M(new THREE.CylinderGeometry(w * .46, w * .46, .06, 40), matte('#93c766', .95), 0, h + .02, 0));
  return g;
}
// Meskel daisies (adey abeba): little yellow flowers that cover the hills after the rains.
export function daisies(n = 12, w = 2, d = 1) {
  const g = G(), petal = gloss('#FDD835'), mid = matte('#8d5a2b', .6), stem = matte('#5aa83a', .7);
  for (let i = 0; i < n; i++) { const x = ((i * .618) % 1 - .5) * w, z = ((i * .381) % 1 - .5) * d, h = .22 + (i % 3) * .06;
    g.add(M(new THREE.CylinderGeometry(.012, .012, h, 6), stem, x, h / 2, z)); g.add(ball(.07, petal, x, h, z, 1, .35, 1)); g.add(ball(.025, mid, x, h + .02, z)); }
  return g;
}
// Kebero: the two-headed barrel drum, laced with leather, a low (L) and a high (H) one.
export function kebero(k = 'L') {
  const g = G(), body = gloss(k === 'L' ? '#8d4a26' : '#b5652e'), head = matte('#f3e2c7', .7), lace = matte('#5d3a24', .7);
  const r = k === 'L' ? .42 : .32;
  g.add(ball(r, body, 0, .55, 0, 1, 1.25, 1));
  for (const y of [.55 + r * 1.05, .55 - r * 1.05]) g.add(M(new THREE.CylinderGeometry(r * .72, r * .72, .04, 40), head, 0, y, 0));
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; put(g, M(new THREE.CylinderGeometry(.01, .01, r * 2.15, 6), lace, Math.cos(a) * r * .86, .55, Math.sin(a) * r * .86)); }
  return g;
}
// The games' drum is the kebero.
export const drum = kebero;

// ---------- natural counters (the Gojo kit's own colours, from food and the yard) ----------
// red haricot bean, yellow maize kernel, green dried pea, white pebble, brown coffee bean, black noog seed.
export const COUNTERS = [
  { k: 'bean', col: '#a3262a' }, { k: 'maize', col: '#f2c230' }, { k: 'pea', col: '#6f9a3a' },
  { k: 'pebble', col: '#ece6da' }, { k: 'coffee', col: '#6b4226' }, { k: 'noog', col: '#1f1b18' },
];
export function counter(k) {
  const c = COUNTERS.find(x => x.k === k) || COUNTERS[0], g = G(), m = k === 'pebble' ? matte(c.col, .8) : gloss(c.col);
  if (k === 'bean') g.add(ball(.13, m, 0, .07, 0, 1.4, .7, .85));
  else if (k === 'maize') { g.add(ball(.12, m, 0, .07, 0, 1, .7, 1.1)); g.add(ball(.05, matte('#fff3c4', .6), 0, .1, -.1, 1, .6, 1)); }
  else if (k === 'pea') g.add(ball(.11, m, 0, .1, 0, 1, .92, 1));
  else if (k === 'pebble') g.add(ball(.14, m, 0, .06, 0, 1.3, .5, 1));
  else if (k === 'coffee') { g.add(ball(.12, m, 0, .07, 0, 1.25, .65, 1)); g.add(M(new THREE.BoxGeometry(.2, .012, .02), matte('#3a2414', .7), 0, .135, 0)); }
  else g.add(ball(.08, m, 0, .05, 0, 1.8, .55, .7));
  return g;
}
// A small pile of one counter kind, as a child heaps them on a mat.
export function counterPile(k, n = 7) {
  const g = G(); for (let i = 0; i < n; i++) { const c = counter(k), a = i * 2.4, r = i ? .12 + (i % 3) * .06 : 0; c.position.set(Math.cos(a) * r, i > 4 ? .08 : 0, Math.sin(a) * r); c.rotation.y = a; g.add(c); }
  return g;
}
// Borana dome house (mana Booranaa): bent poles covered with grass mats, a low doorway.
export function domeHut(col = '#c8a46a') {
  const g = G(), mat = matte(col, .95);
  put(g, M(new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), mat, 0, 0, 0)).scale.set(1, .78, 1);
  for (let i = 0; i < 6; i++) { const rib = put(g, M(new THREE.TorusGeometry(1.002, .015, 6, 40, Math.PI), matte('#8d6e4a', .9), 0, 0, 0)); rib.rotation.set(0, i * Math.PI / 6, 0); rib.scale.set(1, .78, 1); }
  g.add(M(new THREE.CylinderGeometry(.24, .24, .5, 20, 1, true, -Math.PI / 2, Math.PI), matte('#3a2a1c', .9), 0, .25, .93));
  return g;
}
// Singing well (eela): a ramp cut down into the ground, a chain of men passing water up, troughs at the top.
export function eela() {
  const g = G(), earth = matte('#b5643c', 1), wood = matte('#7a5a40', .9);
  for (let i = 0; i < 5; i++) g.add(M(new THREE.BoxGeometry(1.1, .12, .5), earth, 0, -i * .14 + .06, -i * .45)); // steps down the ramp
  for (const sd of [1, -1]) g.add(M(new THREE.BoxGeometry(.25, .5, 2.6), earth, sd * .68, .2, -.95));         // ramp walls
  for (const [x, z] of [[-1.6, .9], [1.6, .9]]) { g.add(M(new THREE.BoxGeometry(1.4, .28, .45), wood, x, .14, z)); g.add(M(new THREE.BoxGeometry(1.25, .02, .32), gloss('#4f9fd4'), x, .29, z)); } // troughs with water
  return g;
}
// Mitad: the clay griddle for injera on three hearth stones, with a round injera on it.
export function mitad(withInjera = true) {
  const g = G();
  for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; g.add(ball(.18, matte('#8a8a80', .9), Math.cos(a) * .42, .12, Math.sin(a) * .42, 1, .8, 1)); }
  g.add(M(new THREE.CylinderGeometry(.6, .6, .06, 40), matte('#4a3a30', .7), 0, .3, 0));
  if (withInjera) g.add(M(new THREE.CylinderGeometry(.55, .55, .02, 40), matte('#cdb08a', 1), 0, .34, 0));
  return g;
}
