// The 23 story pages as 3D scenes (tools only). Each page builds its world, poses the cast, and records
// "anchors": points projected to the 800x450 story frame, so art.js can place labels, marks and arrows on top.
import { THREE, person, rest, wave, point, hold, ball, matte, gloss, brick, BRICK_COLS, cow, hut, acacia, boma, river, fire, maize, rain, seed, soil, beadRing, eucalyptus, enset, coffeeShrub, teff, jebena, coffeeTray, mesob, camel, amba, daisies, well, gebeta, lamb, goat, counter, counterPile, domeHut, eela, mitad, jerrycan, basket, bundle } from '../3d/cast3d.js';
import { mesobReal } from './icons3d.js';

const SKIES = {
  // Bright nursery-cartoon skies over green Ethiopian highlands after the rains.
  dawn: ['#ff9fb2', '#ffe3b8', '#9fd36a'], day: ['#2fa8f5', '#bfe8ff', '#86cc52'],
  sunset: ['#ff7a3d', '#ffd27a', '#e0b45a'], night: ['#1b2a6b', '#4a5bb0', '#3f6a3a'],
};
// A puffy cartoon cloud made of white balls.
const cloud = (x, y, z, s) => { const g = new THREE.Group(), m = matte('#ffffff', .9); for (const [a, b, r] of [[0, 0, 1], [1.1, -.2, .75], [-1.1, -.25, .7], [.5, .5, .7]]) g.add(ball(r, m, a, b, 0, 1, .85, .7)); g.position.set(x, y, z); g.scale.setScalar(s); return g; };
const BRICK = { r: BRICK_COLS[0], o: BRICK_COLS[1], g: BRICK_COLS[2], b: BRICK_COLS[3], p: BRICK_COLS[4], y: BRICK_COLS[5] };

// place: 'highland' (ambas, eucalyptus), 'farm' (same hills, greener), 'borana' (dry golden savanna, acacias), 'town'.
export function world(t, place = 'highland') {
  const [top, low, g0] = SKIES[t], night = t === 'night', dry = place === 'borana';
  const ground = dry && !night ? (t === 'sunset' ? '#c4794a' : '#b86a40') : t === 'sunset' ? '#7fae4a' : g0;
  const c = document.createElement('canvas'); c.width = 4; c.height = 256; const g2 = c.getContext('2d');
  const gr = g2.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, top); gr.addColorStop(.6, low); gr.addColorStop(1, low);
  g2.fillStyle = gr; g2.fillRect(0, 0, 4, 256); const sky = new THREE.CanvasTexture(c); sky.colorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene(); scene.background = sky; scene.fog = new THREE.Fog(low, 30, 95);
  scene.add(new THREE.HemisphereLight(night ? '#7a8ad0' : '#ffffff', night ? '#1a2410' : '#b9c98a', night ? .8 : 1.5));
  const key = new THREE.DirectionalLight(night ? '#9fb4ff' : t === 'sunset' ? '#ffd8b0' : '#fff6ea', night ? .5 : 1.9);
  key.position.set(t === 'sunset' || t === 'dawn' ? -5 : 3, 6, 5); key.castShadow = true; key.shadow.mapSize.set(4096, 4096); key.shadow.bias = -.0004; key.shadow.normalBias = .03;
  Object.assign(key.shadow.camera, { left: -9, right: 9, top: 7, bottom: -4, far: 40 }); scene.add(key);
  const fill = new THREE.DirectionalLight('#fff0e0', night ? .2 : .9); fill.position.set(-5, 2, 4); scene.add(fill);
  const rim = new THREE.DirectionalLight(night ? '#6f86ff' : '#e3f2ff', night ? .8 : 1.5); rim.position.set(-3, 4, -5); scene.add(rim);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), matte(ground, 1)); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const hill = night ? '#2a3d5a' : t === 'sunset' ? '#c98a4a' : '#5fb43c', hill2 = night ? '#34507a' : t === 'sunset' ? '#e0a860' : '#8fd05a';
  if (dry) {
    for (const [x, z, s, c] of [[-16, -28, 7, night ? hill : '#c9a65a'], [-3, -32, 9, night ? hill2 : '#d9b870'], [11, -29, 7.5, night ? hill : '#c9a65a'], [24, -34, 9, night ? hill2 : '#d9b870']]) scene.add(ball(1, matte(c, 1), x, 0, z, s * 1.6, s * .35, s));
    for (const [x, z, k] of [[-9, -14, 1.6], [7, -16, 1.8], [15, -12, 1.4], [-15, -11, 1.3]]) { const a = acacia(); a.position.set(x, 0, z); a.scale.setScalar(k); scene.add(a); }
    for (let i = 0; i < 60; i++) { const x = ((i * 37) % 30) - 15, z = -((i * 17) % 12) - 1; if (Math.abs(x) < 6 && z > -4) continue; scene.add(ball(.18, matte('#d9b870', 1), x, .08, z, 1.3, .7, 1)); } // dry grass tufts
  } else {
    for (const [x, z, w, h, c] of [[-16, -30, 9, 4.5, hill], [-1, -36, 12, 5.5, hill2], [13, -31, 9, 4, hill], [26, -36, 10, 5, hill2]]) { const m = amba(w, h, c); m.position.set(x, 0, z); scene.add(m); }
    for (const [x, z, k] of [[-10, -15, 1.3], [-12.5, -17, 1.1], [9, -16, 1.4], [12, -18, 1.2], [16, -14, 1]]) { const e = eucalyptus(k); e.position.set(x, 0, z); scene.add(e); }
  }
  if (!night) for (const [x, y, s] of [[-13, 6.5, 1.3], [-4, 8, 1], [6, 7, 1.4], [16, 8.5, 1.1]]) scene.add(cloud(x, y, -30, s));
  const orb = night ? ball(1.1, new THREE.MeshBasicMaterial({ color: '#fff6c9' }), 9, 7.5, -34) : ball(1.8, new THREE.MeshBasicMaterial({ color: t === 'day' ? '#ffe14a' : '#ffc24a' }), t === 'day' ? 10 : -9, t === 'day' ? 8 : 4.2, -34);
  scene.add(orb);
  if (night) for (let i = 0; i < 40; i++) scene.add(ball(.06, new THREE.MeshBasicMaterial({ color: '#fff8d0' }), -20 + (i * 7.3) % 40, 5 + (i * 3.1) % 9, -36));
  return scene;
}

// Cast helpers: put a person at (x, z) facing the camera (or turned by ry), with a pose.
function who(scene, o, x, z, pose = rest, ry = 0, s = 1.3, arg) { // the cast is drawn a little larger than the world, picture-book style
  const r = person(o); pose(r, arg ?? .15); r.root.position.set(x, 0, z); r.root.rotation.y = ry; r.root.scale.multiplyScalar(s); scene.add(r.root); return r;
}
export { eucalyptus, enset, coffeeShrub, teff, jebena, coffeeTray, mesob, camel, daisies, well };
const at = (obj, x, y, z, s = 1, ry = 0) => { obj.position.set(x, y, z); obj.scale.multiplyScalar(s); obj.rotation.y = ry; return obj; };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// C is the cast table from the studio (girl Selam, boy Obsa, boru Boru, kedir Kedir, mama, koko = Grandma, man = Dad).
// Scenes follow docs/STORY_SCENES.md. The top-left of each frame stays free for the label, so tall things stand right.
// Counters are natural objects in their true colours (beans, maize, peas, pebbles, coffee beans, noog seeds).
const Gr = () => new THREE.Group();
// Gebeta scooped into packed earth: 2 rows of 6 pits plus a store at each end. seeds: number, or (row, i) => count.
function earthPits(seeds = 4, kind = 'coffee') {
  const g = Gr(), earth = matte('#7a5232', 1), hole = matte('#3f2818', 1);
  g.add(ball(1, earth, 0, 0, 0, 1.45, .035, .55));
  const n = typeof seeds === 'function' ? seeds : () => seeds;
  for (let row = 0; row < 2; row++) for (let i = 0; i < 6; i++) {
    const x = -1 + i * .4, z = row ? .2 : -.2;
    g.add(ball(.14, hole, x, .012, z, 1, .08, .9));
    for (let k = 0; k < n(row, i); k++) { const c = counter(kind); c.scale.setScalar(.42); c.position.set(x + Math.cos(k * 2.2 + i) * .05, .03, z + Math.sin(k * 2.2 + i) * .045); c.rotation.y = k + i; g.add(c); }
  }
  for (const sd of [1, -1]) g.add(ball(.15, hole, sd * 1.33, .012, 0, 1, .08, 2.1));
  return g;
}
// A big shade tree (farm): trunk on the right, wide canopy.
function shadeTree() {
  const g = Gr(), bark = matte('#6d4c35', .9), leaf = matte('#3f8a3a', .85), leaf2 = matte('#58a443', .85);
  const t = new THREE.Mesh(new THREE.CylinderGeometry(.16, .26, 3, 16), bark); t.position.y = 1.5; t.rotation.z = .08; t.castShadow = true; g.add(t);
  for (const [x, y, z, r, m] of [[0, 3.2, 0, 1.2, leaf], [-1.3, 3, .2, 1, leaf2], [1.2, 3.1, -.2, 1, leaf2], [-.6, 3.7, -.3, .9, leaf2], [.6, 3.6, .4, .9, leaf], [-2.1, 2.8, .1, .75, leaf]]) g.add(ball(r, m, x, y, z, 1.25, .62, 1));
  return g;
}
const thornBush = () => { const g = Gr(), m = matte('#6b7a3a', .95); for (const [x, y, z, r] of [[0, .3, 0, .4], [.35, .25, .1, .3], [-.3, .22, -.1, .3]]) g.add(ball(r, m, x, y, z, 1.2, .8, 1)); return g; };
const bowl = (kind = 'coffee', n = 8) => { const g = Gr(); g.add(ball(.32, matte('#8d5a2b', .7), 0, .12, 0, 1, .45, 1)); const p = counterPile(kind, n); p.position.y = .2; p.scale.setScalar(.8); g.add(p); return g; };
const bag = () => { const g = Gr(); g.add(new THREE.Mesh(new THREE.BoxGeometry(.32, .26, .14), matte('#8d6e4a', .9))); return g; };
// Woven milk container with a red leather lid.
const gorfa = () => { const g = Gr(); g.add(ball(.22, matte('#c9a46a', .9), 0, .22, 0, 1, 1.15, 1)); const lid = new THREE.Mesh(new THREE.ConeGeometry(.1, .14, 16), matte('#8d3b2a', .8)); lid.position.y = .55; g.add(lid); return g; };
const mat = (w = 3.4, d = 1.1) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, .03, d), matte('#c9a46a', .95)); m.position.y = .015; m.receiveShadow = true; return m; };
// A sheaf of cut teff: thin golden stalks gathered and tied with a twisted straw band, flaring above the tie into
// fine, drooping seed heads.
function sheaf() {
  const g = Gr(), stalk = matte('#c9a24a', .8), head = matte('#a8743a', .85), tie = matte('#8a6a32', .9), up = new THREE.Vector3(0, 1, 0);
  const seg = (a, b, r, m) => { const d = b.clone().sub(a), L = d.length(), c = new THREE.Mesh(new THREE.CylinderGeometry(r * .75, r, L, 5), m);
    c.position.copy(a).add(b).multiplyScalar(.5); c.quaternion.setFromUnitVectors(up, d.normalize()); c.castShadow = true; return c; };
  const N = 70;
  for (let i = 0; i < N; i++) {
    const a = i * 2.39996, k = Math.sqrt((i + .5) / N), w = .9 + .2 * Math.sin(i * 7.3);
    const base = new THREE.Vector3(Math.cos(a) * .14 * k, 0, Math.sin(a) * .14 * k);
    const knot = new THREE.Vector3(Math.cos(a) * .045 * k, .42, Math.sin(a) * .045 * k);
    const top = new THREE.Vector3(Math.cos(a) * .32 * k * w, .98 + .1 * Math.sin(i * 3.1) - .12 * k, Math.sin(a) * .32 * k * w);
    g.add(seg(base, knot, .009, stalk), seg(knot, top, .008, stalk));
    // the seed head: a loose spray that bends outwards and down
    const out = new THREE.Vector3(Math.cos(a), 0, Math.sin(a)); let prev = top;
    for (let j = 1; j <= 5; j++) { const nxt = top.clone().addScaledVector(out, .05 * j * (.5 + k)).add(new THREE.Vector3(0, .05 * j - .018 * j * j, 0));
      g.add(seg(prev, nxt, .005, head)); if (j > 1) g.add(ball(.014, head, nxt.x, nxt.y, nxt.z, 1, 1.6, 1)); prev = nxt; }
  }
  // twisted straw tie, wound twice
  for (const [y, r] of [[.4, .07], [.45, .066]]) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, .014, 8, 36), tie); t.rotation.x = Math.PI / 2; t.position.y = y; g.add(t); }
  return g;
}
// A standing teff field: clumps of thin stalks with fine seed heads that bend over, like the sheaf before it is cut.
// Drawn with two instanced meshes so a whole field of stalks stays cheap to render.
function teffField(w = 10, d = 4, ripe = true, plants = 900) {
  const rnd = (i, k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
  const stalkM = matte(ripe ? '#c9a24a' : '#7fae4a', .8), headM = matte(ripe ? '#a8743a' : '#9cbf5a', .85);
  const segs = [], beads = [], up = new THREE.Vector3(0, 1, 0);
  const seg = (a, b, r) => segs.push([a, b, r]);
  for (let i = 0; i < plants; i++) {
    const px = (rnd(i, 1) - .5) * w, pz = (rnd(i, 2) - .5) * d, h = (ripe ? .8 : .55) + rnd(i, 3) * .25;
    for (let k = 0; k < 5; k++) {
      const a = rnd(i, 4 + k) * 6.283, lean = .06 + rnd(i, 9 + k) * .1, out = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
      const base = new THREE.Vector3(px + out.x * .02, 0, pz + out.z * .02), top = base.clone().addScaledVector(out, lean).setY(h * (.85 + .15 * rnd(i, 14 + k)));
      seg(base, top, .007);
      let prev = top; const droop = ripe ? .03 : .012;
      for (let j = 1; j <= 4; j++) { const nxt = top.clone().addScaledVector(out, .045 * j).add(new THREE.Vector3(0, .04 * j - droop * j * j, 0)); seg(prev, nxt, .0045); if (j > 1) beads.push(nxt); prev = nxt; }
    }
  }
  const g = Gr(), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3();
  const stalks = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, 4), stalkM, segs.length);
  segs.forEach(([a, b, r], i) => { const dv = b.clone().sub(a), L = dv.length(); q.setFromUnitVectors(up, dv.normalize()); stalks.setMatrixAt(i, m4.compose(v.copy(a).add(b).multiplyScalar(.5), q, sc.set(r, L, r))); });
  const heads = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 6, 4), headM, beads.length);
  beads.forEach((b, i) => heads.setMatrixAt(i, m4.compose(b, q.identity(), sc.set(.012, .02, .012))));
  for (const im of [stalks, heads]) { im.castShadow = true; im.receiveShadow = true; im.instanceMatrix.needsUpdate = true; g.add(im); }
  return g;
}
const injeraDisc = (r = .5) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, .025, 40), matte('#cdb08a', 1)); m.castShadow = true; return m; };
const RY = ['#D7141A', '#FCDD09', '#D7141A', '#FCDD09'];
// Sitting or kneeling on the ground.
function kneel(rig) { rest(rig); rig.hips.position.y = rig.base * .55; for (const L of [rig.L, rig.R]) { L.hip.rotation.x = -1.25; L.knee.rotation.x = 1.9; } }
// Kedir wears a knitted cap so he never looks like Obsa.
function who2(scene, o, x, z, pose, ry, s, arg) {
  const r = who(scene, o, x, z, pose, ry, s, arg);
  if (o.knitCap) {
    const c = new THREE.Mesh(new THREE.SphereGeometry(.54, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), matte(o.knitCap, .95)); c.position.y = .3; c.castShadow = true; r.head.add(c);
    const band = new THREE.Mesh(new THREE.TorusGeometry(.53, .05, 10, 40), matte('#f5f1e8', .95)); band.rotation.x = Math.PI / 2; band.position.y = .32; r.head.add(band);
  }
  return r;
}
const COW = { white: '#efe9dd', grey: '#b9b3a8', pale: '#d8d2c6' };
// Water passed up the singing well by a chain of men.
function eelaChain(s, C, x, z, ry, n = 3) {
  s.add(at(eela(), x, 0, z, 1.2, ry));
  for (let i = 0; i < n; i++) {
    const r = who(s, C.man, 0, 0, hold, 0, 1.0, jerrycan('#e8e1d0'));
    const v = new THREE.Vector3(0, -i * .17 + .06, -i * .54).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry);
    r.root.position.set(x + v.x * 1.2, v.y * 1.2, z + v.z * 1.2); r.root.rotation.y = ry + (i % 2 ? .3 : -.3);
  }
}
const RYM = (o = {}) => mesobReal({ bands: RY, ground: false, ...o });
const grass = () => { const g = Gr(), m = matte('#d9b870', .9); for (let i = 0; i < 9; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, 1.1, 6), m); c.rotation.set(Math.PI / 2, 0, (i - 4) * .05); c.position.set((i - 4) * .03, .05 + (i % 3) * .03, 0); g.add(c); } return g; };
// A ploughed field: dark soil in furrows.
const field = () => { const g = Gr(); g.add(ball(1, matte('#5a3d26', 1), 0, 0, 0, 5, .04, 2.2)); for (let i = -4; i <= 4; i++) { const r = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 8, 8), matte('#6e4b30', 1)); r.rotation.z = Math.PI / 2; r.position.set(0, .03, i * .45); r.scale.z = .5; g.add(r); } return g; };
export const PAGES = C => ({
  'gebeta': [
    ['day@farm', (s, A) => { s.add(at(shadeTree(), 3.8, 0, -1.6)); for (const [x, z] of [[-4.6, -3.4], [-3, -3.8], [5.8, -3.2]]) s.add(at(coffeeShrub(1), x, 0, z)); s.add(at(enset(1), -1.4, 0, -4.4)); s.add(at(enset(.9), 1, 0, -4.8));
      s.add(at(earthPits((r, i) => (i < 3 ? 4 : 0)), 1.9, 0, 1.3, 1.3)); s.add(at(bowl(), .2, 0, 1.9));
      who2(s, C.koko, 3.4, .3, kneel, -.5); who2(s, C.girl, 4.6, .4, rest, -.5); who2(s, C.boy, -.6, 1.2, kneel, .6, 1.1); who2(s, C.kedir, -1.8, 1.0, kneel, .6, 1.1); }],
    ['day@farm', (s, A) => { s.add(at(shadeTree(), 4.8, 0, -2.4)); s.add(at(enset(1), -2.6, 0, -4)); s.add(at(coffeeShrub(1), -4.4, 0, -3.4));
      s.add(at(earthPits(0), .95, 0, 1.6, 1.8)); who2(s, C.girl, .7, -.5, point, 0); who2(s, C.boy, -.8, -.6, kneel, .2); who2(s, C.kedir, 2.2, -.6, kneel, -.2); who2(s, C.koko, 4.0, -.1, kneel, -.5); }],
    ['day@farm', (s, A) => { s.add(at(shadeTree(), 5.2, 0, -2.6)); s.add(at(coffeeShrub(1), -4.4, 0, -3.4));
      s.add(at(earthPits((r, i) => (r === 1 && i <= 3 ? 4 : 0)), 1.1, 0, 1.5, 1.6));
      who2(s, C.boy, 1.0, .1, point, -.1); who2(s, C.kedir, 2.6, .1, point, -.3); who2(s, C.girl, -1.2, .6, hold, .3, 1.3, bowl()); who2(s, C.koko, 4.3, 0, kneel, -.5); }],
    ['day@farm', (s, A) => { s.add(at(shadeTree(), 5, 0, -2.8)); s.add(at(enset(1), -3.4, 0, -4));
      s.add(at(earthPits((r, i) => (r === 1 ? (i > 0 && i < 5 ? 1 : 0) : 4)), 1.2, 0, 1.3, 1.6));
      who2(s, C.koko, 1.4, -.4, point, 0); who2(s, C.girl, -1.6, 1.8, kneel, .7, 1.1); who2(s, C.boy, 4.0, 1.8, kneel, -.7, 1.1); who2(s, C.kedir, 4.8, .7, kneel, -.8, 1.1); }],
    ['day@farm', (s, A) => { s.add(at(shadeTree(), 5.4, 0, -2.6)); s.add(at(coffeeShrub(1), -4.2, 0, -3.6));
      s.add(at(earthPits(3), 0, 0, 1.5, 1.5)); s.add(at(lamb(), 1.7, 0, 1.4, 1.4, -.7)); for (let i = 0; i < 5; i++) s.add(at(counter('coffee'), 1.1 + i * .22, 0, 2.1 + (i % 2) * .15, .6, i));
      who2(s, C.girl, -1.9, .6, wave, .4); who2(s, C.boy, 3.1, .7, point, -.6); who2(s, C.kedir, -3.2, 1.2, wave, .5, 1.1); who2(s, C.koko, 4.4, -.4, wave, -.4); }],
    ['sunset@farm', (s, A) => { s.add(at(shadeTree(), 5.4, 0, -2.8)); for (const [x, z] of [[-4.4, -3.4], [3.6, -3.6]]) s.add(at(coffeeShrub(1), x, 0, z)); s.add(at(enset(1), 1.2, 0, -4.6));
      s.add(at(earthPits(0), 1, 0, 1.5, 1.5)); s.add(at(counterPile('coffee', 8), -.9, 0, 1.9, 1.6)); s.add(at(counterPile('coffee', 8), 2.9, 0, 1.9, 1.6));
      who2(s, C.girl, -1.9, 1.4, kneel, .7); who2(s, C.kedir, 3.9, 1.4, kneel, -.7); who2(s, C.koko, 1, .1, wave, 0); who2(s, C.boy, 2.3, .1, kneel, -.2);
      s.add(at(lamb(), 4.9, 0, 1.8, 1.1, -1.2)); who2(s, C.man, -3.2, -.4, hold, .5, 1.15, coffeeTray(4)); s.add(at(jebena(), -2.3, 0, .6, 1.4)); }],
  ],
  'lost-calf': [
    ['day@borana', (s, A) => { s.add(at(boma(2.2, Math.PI * 1.5, Math.PI * .75), -2.4, 0, -1.8)); for (const [x, z, c] of [[-3.2, -1.7, 'white'], [-2, -2.4, 'grey'], [-1.2, -1.4, 'white'], [-2.8, -.9, 'pale']]) s.add(at(cow(COW[c]), x, 0, z, .8, -1.2));
      s.add(at(cow(COW.grey), 3.7, 0, -2.2, .85, -2.1)); s.add(at(domeHut(), 6, 0, -4.4, 1.4, -.5)); // the mother cow alone, her calf missing
      who2(s, C.boru, .4, .9, point, .3); who2(s, C.boy, 1.8, 1.1, hold, -.3, 1.3, bag()); }],
    ['day@borana', (s, A) => { s.add(at(acacia(), 2.4, 0, -1.2, 2.2)); s.add(at(thornBush(), 5, 0, .2, 1.4)); s.add(at(goat(), -3, 0, -.6, 1.2, .6)); s.add(at(goat(), -2.2, 0, -1.4, 1.1, .9));
      who2(s, C.boru, .9, .6, point, .6); who2(s, C.boy, -.6, 1.0, point, .6, 1.2); }],
    ['day@borana', (s, A) => { s.add(at(camel(), 2.6, 0, -.6, 1.3, -1.4)); s.add(at(thornBush(), -3.6, 0, -1.2, 1.2)); s.add(at(ball(.3, matte('#8a7a68', .9), 0, 0, 0, 1.3, .6, 1), 4.6, .1, .8));
      who2(s, C.boy, 1.0, .7, point, .9); who2(s, C.boru, -1.1, 1.0, wave, .4, 1.2); }],
    ['day@borana', (s, A) => { eelaChain(s, C, 4.2, -1, -.5); s.add(at(cow(COW.white), 2, 0, -2.6, .7, -1.4)); s.add(at(cow(COW.pale), 3, 0, -3.2, .7, -1.2));
      who2(s, C.boru, -1.8, .8, wave, 1.0); who2(s, C.boy, -.6, 1.0, wave, 1.0, 1.2); }],
    ['day@borana', (s, A) => { eelaChain(s, C, 4.3, -1.2, -.5, 2); s.add(at(cow(COW.grey), 2.5, 0, .4, .55, -1.6)); who2(s, C.man, 3.6, .9, wave, -.5, 1.1);
      who2(s, C.boru, -1.2, .9, wave, .6); who2(s, C.boy, -2.5, 1.1, wave, .5, 1.2); }],
    ['sunset@borana', (s, A) => { s.add(at(boma(2, Math.PI * 1.3, Math.PI * .75), 4.2, 0, -1.6)); s.add(at(domeHut(), 5.6, 0, -3.4, 1.3, -.6));
      s.add(at(cow(COW.grey), -.2, 0, 0, .95, -1.4)); s.add(at(cow(COW.grey), 1.1, 0, .6, .55, -1.4));
      who2(s, C.boy, -3, -.5, rest, .5, 1.1); who2(s, C.boru, -2, -.3, rest, .5, 1.1); who2(s, C.mama, 3.2, .7, hold, -.5, 1.3, gorfa()); }],
  ],
  'basket-pattern': [
    ['day', (s, A) => { s.add(at(hut(), 4.8, 0, -2.8, 1.2)); s.add(at(RYM(), 1.3, 0, 1.2, .9)); s.add(at(grass(), .1, 0, 1.8, 1, .4));
      who2(s, C.koko, 2.7, .3, kneel, -.4); }],
    ['day', (s, A) => { s.add(at(RYM(), 0, 0, 2.6, 2.0, .4)); }],
    ['day', (s, A) => { const m = at(RYM(), .8, 0, 1, 1.15); m.rotation.z = .15; s.add(m); s.add(at(lamb(), .8, 1.1, 1.1, 1.1, -.4));
      who2(s, C.koko, -2.4, .3, wave, .4); who2(s, C.girl, 3.4, .6, wave, -.5); }],
    ['day', (s, A) => { s.add(at(mat(), 0, 0, 1.9)); ['bean', 'maize', 'bean', 'maize'].forEach((k, i) => s.add(at(counter(k), -1.2 + i * .6, .03, 1.9, 1.3, .3)));
      s.add(at(counterPile('bean', 7), -2.1, 0, 2.2, 1)); s.add(at(counterPile('maize', 7), 1.5, 0, 2.2, 1)); s.add(at(RYM(), 3.4, 0, .9, .8));
      who2(s, C.girl, -.3, .4, kneel, 0); who2(s, C.koko, 2.4, -.4, rest, -.3); }],
    ['day', (s, A) => { s.add(at(mat(5.4), .7, 0, 1.9)); ['bean', 'maize', 'bean', 'maize', 'bean', 'maize'].forEach((k, i) => s.add(at(counter(k), -.4 + i * .6, .03, 1.9, 1.3, .3)));
      who2(s, C.girl, -2.2, .6, hold, .3, 1.3, at(counter('bean'), 0, 0, 0, 1)); who2(s, C.koko, .9, -.5, point, -.2); s.add(at(RYM(), 4.4, 0, -.6, .8)); }],
  ],
  'teff-seed': [
    ['day', (s, A) => { s.add(at(teffField(7, 2.5, false, 450), 0, 0, -2.5));
      const hand = Gr(), sk = matte('#8a5030', .6); hand.add(ball(.42, sk, 0, 0, 0, 1, .32, 1.1));
      for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(new THREE.CapsuleGeometry(.075, .32, 6, 12), sk); f.position.set(-.27 + i * .18, .02, -.55); f.rotation.x = Math.PI / 2 - .3; hand.add(f); }
      const th = new THREE.Mesh(new THREE.CapsuleGeometry(.08, .26, 6, 12), sk); th.position.set(.48, .02, -.05); th.rotation.set(Math.PI / 2, 0, .9); hand.add(th);
      for (let i = 0; i < 18; i++) hand.add(ball(.022, gloss('#c9a46a'), Math.cos(i * 2.4) * .14 * Math.sqrt(i / 18), .13, Math.sin(i * 2.4) * .14 * Math.sqrt(i / 18)));
      for (let i = 0; i < 3; i++) hand.add(ball(.03 + (i === 0 ? .01 : 0), gloss('#1a120c'), .22 + i * .06, .14, .22));
      hand.position.set(.1, 1.75, 4.2); hand.rotation.x = .9; hand.scale.setScalar(2.1); s.add(hand); }],
    ['dawn', (s, A) => { s.add(at(field(), 0, 0, -.5)); for (const [x, z] of [[4, -6], [6, -7], [8, -6]]) s.add(at(eucalyptus(1.2), x, 0, z)); s.add(at(cow('#9a5a2a'), 4.6, 0, -2.4, .7, -1.2)); s.add(at(cow('#efe9dd'), 5.6, 0, -2.8, .7, -1.3));
      who2(s, C.man, -.6, .6, hold, .2, 1.3, basket()); who2(s, C.girl, 1.2, .8, wave, -.1, 1.1); }],
    ['day', (s, A) => { s.add(rain()); s.add(at(ball(1, matte('#3e2a1c', 1), 0, 0, 0, 1.6, .05, 1), -.4, 0, 1.2)); s.add(at(maize(.3, false), -.4, 0, 1.2)); s.add(at(hut(), 3.6, 0, -1, 1.4)); who2(s, C.girl, 3.2, .8, rest, -.3, 1.1); }],
    ['day', (s, A) => { s.add(at(teffField(13, 4.5, true, 1100), 0, 0, -1.4)); { const sh = at(sheaf(), .38, 0, 0, .7); sh.rotation.z = Math.PI / 2; const arm = new THREE.Group(); arm.add(sh); who2(s, C.man, -1.2, 1, hold, .2, 1.3, arm); } s.add(at(sheaf(), 3.7, 0, 1.7, 1.2, .4)); s.add(at(sheaf(), -3.3, 0, 1.9, 1.1, 1.3)); who2(s, C.girl, .6, 1.3, wave, 0, 1.1); who2(s, C.mama, 2.4, 1, rest, -.2); }],
    ['day', (s, A) => { s.add(at(hut(), 4.8, 0, -2.8, 1.2)); s.add(at(fire(), .2, 0, .9, .7)); s.add(at(mitad(true), .2, 0, .9, 1.4)); s.add(at(jebena(), 3.2, 0, 1.3, .9));
      who2(s, C.mama, -1.3, .3, point, .5); who2(s, C.man, 1.8, .2, hold, -.4, 1.3, injeraDisc(.45)); who2(s, C.girl, -3, 1.0, kneel, .5, 1.1); }],
    ['sunset', (s, A) => { s.add(at(mat(7.6, 1.2), .3, 0, 1.6)); const xs = [-2.5, -.63, 1.25, 3.13];
      { const b = Gr(); b.add(ball(.32, matte('#8d5a2b', .7), 0, .12, 0, 1, .45, 1)); for (let i = 0; i < 30; i++) b.add(ball(.025, gloss('#c9a46a'), Math.cos(i * 2.4) * .15 * Math.sqrt(i / 30), .22, Math.sin(i * 2.4) * .15 * Math.sqrt(i / 30))); s.add(at(b, xs[0], 0, 1.6, 1.9)); }
      { const pot = Gr(), pm = new THREE.Mesh(new THREE.CylinderGeometry(.28, .2, .4, 24), matte('#b5643c', .8)); pm.position.y = .2; pot.add(pm); pot.add(at(maize(.25, false), 0, .4, 0)); s.add(at(pot, xs[1], 0, 1.6, 1.5)); }
      s.add(at(sheaf(), xs[2], 0, 1.6, 1.25, .3)); { const st = new THREE.Mesh(new THREE.CylinderGeometry(.42, .5, .3, 32), matte('#c99a55', .9)); st.position.set(xs[3], .15, 1.6); s.add(st); s.add(at(injeraDisc(.6), xs[3], .32, 1.6)); }
      for (let i = 0; i < 4; i++) s.add(at(counter('pebble'), -3.4 + i * .3, .02, 2.3, 1.6, i));
      who2(s, C.girl, .3, -1.2, point, .1, 1.0); who2(s, C.boy, 2.2, -1.2, point, -.1, 1.0); }],
  ],
});

// Render one page at 960x540; anchors in 800x450 story coordinates.
export function renderPage(renderer, t, build) {
  const [tt, place] = t.split('@'), scene = world(tt, place), anchors = {}; // t like 'day' or 'day@borana'
  const cam = new THREE.PerspectiveCamera(32, 16 / 9, .1, 200); cam.position.set(0, 2.7, 9.8); cam.lookAt(0, 1.6, 0);
  const pts = []; build(scene, (k, v) => pts.push([k, v]));
  cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  for (const [k, v] of pts) { const p = v.clone().project(cam); anchors[k] = [Math.round((p.x + 1) / 2 * 800), Math.round((1 - p.y) / 2 * 450)]; }
  renderer.setSize(1920, 1080, false); renderer.render(scene, cam);
  const c = document.createElement('canvas'); c.width = 960; c.height = 540; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high';
  g.drawImage(renderer.domElement, 0, 0, 960, 540);
  return { canvas: c, anchors };
}
