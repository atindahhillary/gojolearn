// The 23 story pages as 3D scenes (tools only). Each page builds its world, poses the cast, and records
// "anchors": points projected to the 800x450 story frame, so art.js can place labels, marks and arrows on top.
import { THREE, person, rest, wave, point, hold, ball, matte, gloss, brick, BRICK_COLS, cow, hut, acacia, boma, river, fire, maize, rain, seed, soil, beadRing, eucalyptus, enset, coffeeShrub, teff, jebena, coffeeTray, mesob, camel, amba, daisies, well, gebeta, lamb, goat } from '../3d/cast3d.js';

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
  const ground = dry && !night ? (t === 'sunset' ? '#e0b45a' : '#d8bf6a') : g0;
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

// C is the cast table from the studio (girl Selam, boy Obsa, mama, koko = Grandma, man = Dad, ruth = Bontu).
// Scenes follow docs/STORY_SCENES.md. The top-left of each frame stays free for the label, so tall things stand right.
const CAP = BRICK_COLS; // red, orange, green, blue, light blue, yellow
const caps = (s, cols, x0, z, step = .62, size = 2) => cols.forEach((c, i) => s.add(at(brick(c), x0 + i * step, 0, z, size)));
const pits = (s, x, z, k = 1.6, seeds = 4) => s.add(at(gebeta(seeds), x, 0, z, k));
const bowl = (x, z) => { const g = new THREE.Group(); g.add(ball(.32, matte('#8d5a2b', .7), 0, .12, 0, 1, .45, 1)); for (let i = 0; i < 7; i++) g.add(ball(.06, gloss('#c9a46a'), Math.cos(i) * .14, .25, Math.sin(i) * .14, 1.2, .8, 1)); g.position.set(x, 0, z); return g; };
const BORU = { ...({}), kind: 'boy', shirt: '#FDD835', shorts: '#5d4037', skin: '#7a4428' };
export const PAGES = C => ({
  'gebeta': [
    ['day', (s, A) => { s.add(at(hut(), 4.4, 0, -2.6, 1.2)); s.add(at(eucalyptus(1.2), 6.2, 0, -4)); pits(s, .6, 1.4); s.add(bowl(-.9, 1.6));
      who(s, C.koko, 1.6, .2, point, -.3); who(s, C.girl, 3.2, .5, rest, -.4); who(s, C.boy, -2.2, .9, wave, .4, 1.1); }],
    ['day', (s, A) => { s.add(at(hut(), 4.8, 0, -3, 1.1)); pits(s, 0, 1.7, 2.2); who(s, C.girl, -.6, -.2, point, 0); who(s, C.boy, .9, -.3, rest, -.1); who(s, C.koko, 3.4, .2, rest, -.4); }],
    ['day', (s, A) => { pits(s, -.4, 1.6, 2); who(s, C.boy, .5, .3, point, -.1); who(s, C.girl, -2, .4, hold, .3, 1.3, bowl(0, 0)); who(s, C.koko, 3.3, .1, rest, -.4); s.add(at(hut(), 5.2, 0, -3)); }],
    ['day', (s, A) => { pits(s, 0, 1.4, 2.2, 3); who(s, C.koko, .4, -.4, point, 0); who(s, C.girl, -2.6, 1.2, rest, .5, 1.1); who(s, C.boy, 2.8, 1.2, rest, -.5, 1.1); s.add(at(eucalyptus(1.2), 5.8, 0, -3.5)); }],
    ['day', (s, A) => { pits(s, -.6, 1.4, 1.9); s.add(at(lamb(), 1.4, 0, 1.2, 1.5, -.8)); who(s, C.girl, -2.6, .5, wave, .4); who(s, C.boy, 2.9, .6, point, -.6); who(s, C.koko, 4.4, -.4, wave, -.4); }],
    ['sunset', (s, A) => { pits(s, .6, 1.5, 2); s.add(bowl(-1.3, 1.9)); s.add(bowl(2.5, 1.9)); who(s, C.girl, -1.7, .8, rest, .5); who(s, C.boy, 2.9, .8, rest, -.5); who(s, C.koko, .6, -.2, wave, 0);
      s.add(at(lamb(), 4.3, 0, 1.4, 1.2, -1.2)); const tray = coffeeTray(4); who(s, C.man, -3.9, 1.3, hold, .4, 1.15, tray); s.add(at(hut(), 4.6, 0, -3)); }],
  ],
  'lost-calf': [
    ['day@borana', (s, A) => { s.add(at(boma(2, Math.PI * 1.5, Math.PI * .75), -2.8, 0, -1.2)); s.add(at(cow('#a0612c', '#f4efe6'), -3, 0, -1, .9, -1.1)); s.add(at(cow('#f4efe6', '#2b1d16'), -1.4, 0, -1.6, .85, -1.3));
      who(s, C.boy, 1.4, .8, rest, -.2); who(s, BORU, 2.8, .7, point, -.4); s.add(at(acacia(), 5, 0, -2.5, 1.4)); }],
    ['day@borana', (s, A) => { s.add(at(acacia(), 1.6, 0, -1.2, 2.2)); s.add(at(goat(), -1, 0, .4, 1.3, .6)); who(s, C.boy, -3.2, .7, point, .7); who(s, BORU, -1.9, 1.2, point, .5, 1.2); }],
    ['day@borana', (s, A) => { s.add(at(camel(), 2.4, 0, -.6, 1.3, -1.4)); who(s, C.boy, -2.8, .8, point, .6); who(s, BORU, -1.4, 1.1, wave, .4, 1.2); }],
    ['day@borana', (s, A) => { s.add(at(well(), 3.6, 0, -1.2, 1.4)); who(s, C.man, 3.2, .4, wave, -.6, 1.1); who(s, C.mama, 4.6, .2, wave, -.6, 1.1); who(s, C.boy, -2.4, .8, rest, .8); who(s, BORU, -1, 1, rest, .8, 1.2); }],
    ['day@borana', (s, A) => { s.add(at(well(), 3.8, 0, -1.4, 1.3)); s.add(at(cow('#f4efe6', '#2b1d16'), 2.4, 0, .3, .55, -1.6)); who(s, C.man, 4.6, .3, wave, -.5, 1.1); who(s, C.boy, -2.6, .8, wave, .6); who(s, BORU, -1.2, 1.1, wave, .5, 1.2); }],
    ['sunset@borana', (s, A) => { s.add(at(boma(2, Math.PI * 1.3, Math.PI * .75), 3.6, 0, -1.2)); s.add(at(cow('#a0612c', '#f4efe6'), -.2, 0, 0, .95, -1.4)); s.add(at(cow('#f4efe6', '#2b1d16'), 1.2, 0, .6, .55, -1.4));
      who(s, C.boy, -3.2, .3, wave, .5, 1.1); who(s, BORU, -2, .6, rest, .5, 1.1); who(s, C.mama, 3.4, .5, wave, -.5); }],
  ],
  'basket-pattern': [
    ['day', (s, A) => { s.add(at(hut(), 4.8, 0, -2.8, 1.2)); s.add(at(mesob(['#E53935', '#FDD835', '#E53935', '#FDD835']), 1.2, 0, 1.2, 1.6)); who(s, C.koko, 2.6, .3, hold, -.3); }],
    ['day', (s, A) => { s.add(at(mesob(['#E53935', '#FDD835', '#E53935', '#FDD835']), 0, 0, 1.2, 3.6, .4)); }],
    ['day', (s, A) => { const m = at(mesob(['#E53935', '#FDD835', '#E53935', '#FDD835']), .8, 0, 1, 2.4); m.rotation.z = .15; s.add(m); s.add(at(lamb(), .8, .9, 1.1, 1.1, -.4));
      who(s, C.koko, -2.4, .3, wave, .4); who(s, C.girl, 3.4, .6, wave, -.5); }],
    ['day', (s, A) => { s.add(at(mesob(), 3.6, 0, -1.2, 1.6)); caps(s, [CAP[0], CAP[5], CAP[0], CAP[5]], -1.4, 1.9, .9, 2.4); who(s, C.girl, -.3, .3, point, 0); who(s, C.koko, 2.4, -.2, rest, -.3); }],
    ['day', (s, A) => { caps(s, [CAP[0], CAP[5], CAP[0], CAP[5], CAP[0], CAP[5]], -2.4, 1.9, .9, 2.4); who(s, C.girl, -1, .2, hold, .1, 1.3, at(brick(CAP[0]), 0, 0, 0, 1.6)); who(s, C.koko, 2.8, .1, point, -.4); }],
  ],
  'teff-seed': [
    ['day', (s, A) => { s.add(at(teff(6, 2, false), 0, 0, -2.5)); const sd = at(seed(1), 0, 2.2, 1.6, 1.4); s.add(sd); who(s, C.girl, 1.6, .6, hold, -.2); }],
    ['dawn', (s, A) => { s.add(at(soil(), 0, 0, -1, 1.6)); for (const [x, z] of [[4, -6], [6, -7], [8, -6]]) s.add(at(eucalyptus(1.2), x, 0, z)); s.add(at(cow('#f4efe6', '#2b1d16'), 4.6, 0, -2.4, .7, -1.2));
      who(s, C.man, -.6, .6, point, .2); who(s, C.girl, 1.2, .8, wave, -.1, 1.1); }],
    ['day', (s, A) => { s.add(rain()); s.add(at(maize(.3, false), -.4, 0, 1.2)); s.add(at(hut(), 3.6, 0, -1, 1.4)); who(s, C.girl, 3.2, .8, rest, -.3, 1.1); }],
    ['day', (s, A) => { s.add(at(teff(10, 4, true), 0, 0, -1.5)); who(s, C.man, -1.2, 1, hold, .2); who(s, C.girl, .6, 1.3, wave, 0, 1.1); who(s, C.mama, 2.4, 1, rest, -.2); }],
    ['day', (s, A) => { s.add(at(hut(), 4.6, 0, -2.6, 1.2)); s.add(at(fire(), .3, 0, .8)); s.add(at(jebena(), 2.2, 0, 1.4, 1.6)); who(s, C.mama, -1.6, .4, point, .4); who(s, C.man, 1.6, .2, hold, -.3); who(s, C.girl, 3.4, .9, rest, -.4, 1.1); }],
    ['sunset', (s, A) => { const xs = [-3.4, -1.2, 1, 3.2]; s.add(at(seed(1), xs[0], .3, 1.6, 1.6)); s.add(at(maize(.3, false), xs[1], 0, 1.6)); s.add(at(teff(.8, .5, true), xs[2], 0, 1.6));
      s.add(at(ball(.6, matte('#c9a46a', .8), 0, 0, 0, 1, .12, 1), xs[3], .08, 1.6)); who(s, C.girl, -1.2, -.6, point, .1, 1.2); who(s, C.boy, 1.4, -.6, point, -.1, 1.2); }],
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
