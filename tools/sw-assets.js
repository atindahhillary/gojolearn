// Lists every assets/*.webp and *.svg in the service worker's offline cache and bumps its version.
// Run after re-rendering 3D assets:  node tools/sw-assets.js gojo-v2
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), next = process.argv[2];
if (!/^gojo-v\d+$/.test(next || '')) throw new Error('usage: node tools/sw-assets.js gojo-vNN');
const f = path.join(root, 'sw.js'); let s = fs.readFileSync(f, 'utf8');
const list = fs.readdirSync(path.join(root, 'assets')).filter(x => x.endsWith('.webp') || x.endsWith('.svg')).sort().map(x => `'assets/${x}'`).join(', ');
if (!s.includes("'icon-maskable.png', ")) throw new Error('sw.js anchor not found');
// Replace everything after the icons on the FILES line: a leftover second list makes cache.addAll() reject
// duplicate URLs, and then the service worker never installs.
s = s.replace(/'icon-maskable\.png', .*\];/, `'icon-maskable.png', ...[${list}]];`);
const files = [...s.match(/const FILES = (\[.*\]);/)[1].matchAll(/'([^']*)'/g)].map(m => m[1]);
if (new Set(files).size !== files.length) throw new Error('sw.js FILES has duplicate URLs');
s = s.replace(/const VERSION = '[a-z]+-v\d+'/, `const VERSION = '${next}'`);
fs.writeFileSync(f, s); console.log(list.split(',').length, 'assets cached,', next);
