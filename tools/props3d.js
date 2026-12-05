// Renders Tibo the lamb (tibo.webp), word pictures, game props and the 13 game tiles (tools only). Each object is framed
// automatically from its bounding box and saved on a transparent background.
import { THREE, counter, counterPile, cow, hut, acacia, fire, brick, BRICK_COLS, lamb, goat, drum, bean, cob, stone, basket, cup, shukaCloth, sun3d, drop, stick, bundle, textBlock, coin, beadString, jerrycan, toyCar, well, pulleyWheel, boma, eucalyptus, enset, coffeeShrub, teff, jebena, coffeeTray, mesob, camel, tibeb, kebero, gebeta } from '../3d/cast3d.js';

const B = Object.fromEntries(['r', 'o', 'g', 'b', 'p', 'y'].map((k, i) => [k, BRICK_COLS[i]]));
// A folded netela (white cotton with a tibeb border) and a birr note (a thin block with the value printed).
const netela = () => { const g = new THREE.Group(); for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(1, .08, .7), tibeb('#fdfbf5', ['#43A047', '#FDD835'], 2)); m.position.y = .04 + i * .085; m.rotation.y = (i - 1) * .06; m.castShadow = true; g.add(m); } return g; };
const note = (v, col) => { const b = textBlock(v, col, '#ffffff', 1.5); b.scale.set(1, 1, .15); return b; };
const grp = (...items) => { const g = new THREE.Group(); items.forEach(([o, x = 0, z = 0, ry = 0, s = 1, y = 0]) => { o.position.set(x, y, z); o.rotation.y = ry; o.scale.multiplyScalar(s); g.add(o); }); return g; };

export const PROPS = {
  tibo: [() => lamb(), 240, 220, .55],
  'pic-goat': [() => goat(), 240, 200, .55], 'pic-hut': [() => hut(), 240, 200, .3], 'pic-tree': [() => eucalyptus(1), 200, 260, .2], 'pic-acacia': [() => acacia(), 240, 200, .2],
  'pic-coffee': [() => jebena(), 180, 230, .3, .15], 'pic-tray': [() => coffeeTray(), 240, 160, .2, .6], 'pic-mesob': [() => mesob(), 200, 230, .3, .2],
  'pic-enset': [() => enset(), 240, 230, .3, .2], 'pic-coffeeplant': [() => coffeeShrub(), 220, 220, .3, .2], 'pic-teff': [() => teff(1.6, .9, true), 240, 160, .3, .45],
  'pic-camel': [() => camel(), 260, 240, .55, .1], 'pic-note5': [() => note('5', '#8e5a2b'), 220, 140, 0, 0], 'pic-note10': [() => note('10', '#c0392b'), 220, 140, 0, 0], 'pic-coin': [() => coin(), 140, 140, .3, .1],
  'pic-beads': [() => beadString(), 240, 160, 0, .05], 'pic-sun': [() => sun3d(), 220, 220, 0, 0], 'pic-water': [() => drop(), 180, 220, .2, .1],
  'pic-fire': [() => fire(), 200, 220, .4], 'pic-cup': [() => cup(.75), 180, 220, .2], 'pic-shuka': [() => netela(), 240, 180, .4, .55],
  'pic-brick': [() => counterPile('bean', 7), 160, 120, .4], 'pic-gebeta': [() => gebeta(), 280, 150, .3, .5],
  'hv-bean': [() => bean(), 150, 110, .3, .5], 'hv-maize': [() => cob(), 120, 220, .3, .15], 'hv-stone': [() => stone(), 150, 110, .3, .45],
  'basket-bean': [() => basket(bean), 260, 210, 0, .5], 'basket-maize': [() => basket(cob), 260, 210, 0, .5], 'basket-stone': [() => basket(stone), 260, 210, 0, .5],
  'drum-L': [() => drum('L'), 240, 280, 0, .45], 'drum-H': [() => drum('H'), 240, 280, 0, .45],
  stick: [() => stick(), 56, 360, 0, .05, 1.02], bundle: [() => bundle(), 210, 270, .1, .15, 1.02],
  // 2D labs fallback sprites (labs.js), near side-on so they sit on the flat sim ground.
  'lab-stone': [() => stone(), 140, 90, .2, .15, 1.04], 'lab-jerry': [() => jerrycan(), 120, 150, .35, .12, 1.04],
  'lab-car': [() => toyCar(), 160, 100, 0, .08, 1.04], 'lab-well': [() => well(), 320, 190, 0, .28, 1.02],
  'lab-pulley': [() => pulleyWheel(), 120, 120, 0, 0, 1.02], 'lab-pen': [() => boma(1, Math.PI * .95, Math.PI * 1.03), 240, 150, 0, .25, 1.04],
  'lab-tree': [() => acacia(), 200, 170, .2, .05, 1.04], 'lab-hut': [() => hut(), 200, 170, .3, .1, 1.04],
};
// Game tiles (4:3), one small 3D still life per game.
const T = (f, yaw = .35, pitch = .35) => [f, 360, 270, yaw, pitch];
export const TILES = {
  copy: T(() => grp([stick(), -.2, 0, 0, 1, 0], [stick(), .2, 0, 0, 1, 1.57], [counter('pebble'), -.55, .25, 0, 2.2], [counter('bean'), .55, .2, 0, 2.2], [counter('maize'), 0, .5, 0, 2.2])),
  cattle: T(() => grp([cow('#9a5a2a'), -.7, 0, -.4, .9], [cow('#efe9dd'), .8, -.3, -.8, .85]), .1, .3),
  beads: T(() => grp([mesob(['#E53935', '#FDD835', '#1E88E5', '#43A047']), -.55, 0, 0, 1], [mesob(['#1E88E5', '#FDD835', '#1E88E5', '#FDD835']), .65, .1, .5, .8]), .1, .25),
  colour: T(() => grp([counterPile('bean', 6), -.5, -.2, 0, 2], [counterPile('maize', 6), .45, -.25, 0, 2], [counterPile('pea', 6), -.4, .35, 0, 2], [counterPile('coffee', 6), .5, .35, 0, 2])),
  code: T(() => grp([cow('#9a5a2a'), -.9, -.2, -1.2, .7], [textBlock('→', '#ffffff', '#1565C0', .6), .05, .4, 0, 1], [textBlock('→', '#ffffff', '#1565C0', .6), .7, .4, 0, 1], [drop(), 1.4, 0, 0, .9]), .1, .25),
  harvest: T(() => grp([basket(cob), 0, 0, 0, 1], [bean(), .9, .4, .4], [stone(), -.9, .4]), .1, .4),
  milk: T(() => grp([cup(.3), -.6, 0], [cup(.6), 0, 0], [cup(.9), .6, 0]), 0, .2),
  drum: T(() => grp([drum('L'), -.45, 0, 0, 1], [drum('H'), .5, .2, 0, .75]), .1, .35),
  silabi: T(() => grp([textBlock('ቤ', '#FDD835'), -.5, 0, .1], [textBlock('ት', '#29B6F6', '#ffffff'), .5, .1, -.1]), 0, .2),
  letters: T(() => grp([textBlock('ለ', '#ffffff', '#E53935', .8), -.6, .2, .15], [cow('#a0612c', '#f4efe6'), .7, -.2, -.9, .6]), .1, .25),
  herd: T(() => grp([textBlock('3+2', '#FDD835', '#2a1a12', 1.5), 0, .5, 0, .8], [cow('#f4efe6', '#2b1d16'), -.9, -.6, -.6, .55], [cow('#3a2a20', '#f4efe6'), .9, -.6, -1, .55]), 0, .3),
  firewood: T(() => grp([bundle(), -.6, 0, 0, .6], [bundle(), .05, -.2, .3, .6], [stick(), .6, .1, 0, .6]), .1, .3),
  market: T(() => grp([coin(), -.7, .3, 0, 1, 0], [note('10', '#c0392b'), .2, 0, -.2, .8, .02], [mesob(), 1.1, -.3, .4, .6]), .1, .45),
  // cattle stay zebu; code leads the cow to the singing well (water drop kept as the goal).
};

// Frame an object from its bounding box: yaw turns the camera round it, pitch looks down on it.
export function frame(obj, w, h, yaw = .3, pitch = .3, pad = 1.12) {
  const box = new THREE.Box3().setFromObject(obj), c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3());
  const fov = 24, t = Math.tan(THREE.MathUtils.degToRad(fov / 2)), aspect = w / h;
  const dist = Math.max(s.y / 2 / t, Math.max(s.x, s.z) / 2 / (t * aspect)) * pad + Math.max(s.x, s.z) / 2;
  const cam = new THREE.PerspectiveCamera(fov, aspect, .05, 100);
  cam.position.set(c.x + Math.sin(yaw) * Math.cos(pitch) * dist, c.y + Math.sin(pitch) * dist, c.z + Math.cos(yaw) * Math.cos(pitch) * dist);
  cam.lookAt(c); return cam;
}
