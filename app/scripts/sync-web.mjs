// Kopiert das Spiel (../index.html) in die App und stellt alle Bibliotheken lokal bereit.
// Aufruf: npm run sync   (danach baut Android Studio / Xcode bzw. GitHub Actions die App)
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const app = join(here, '..');
const root = join(app, '..');
const www = join(app, 'www');
const nm = join(app, 'node_modules');

rmSync(www, { recursive: true, force: true });
mkdirSync(join(www, 'vendor', 'three', 'addons', 'geometries'), { recursive: true });
mkdirSync(join(www, 'vendor', 'three', 'addons', 'environments'), { recursive: true });
mkdirSync(join(www, 'icons'), { recursive: true });

const copies = [
  ['three/build/three.module.js', 'vendor/three/three.module.js'],
  ['three/build/three.core.js', 'vendor/three/three.core.js'],
  ['three/examples/jsm/geometries/RoundedBoxGeometry.js', 'vendor/three/addons/geometries/RoundedBoxGeometry.js'],
  ['three/examples/jsm/environments/RoomEnvironment.js', 'vendor/three/addons/environments/RoomEnvironment.js'],
  ['@tensorflow/tfjs/dist/tf.min.js', 'vendor/tf.min.js'],
  ['@tensorflow-models/coco-ssd/dist/coco-ssd.min.js', 'vendor/coco-ssd.min.js'],
  ['peerjs/dist/peerjs.min.js', 'vendor/peerjs.min.js'],
  ['qrcodejs/qrcode.min.js', 'vendor/qrcode.min.js'],
  ['mqtt/dist/mqtt.min.js', 'vendor/mqtt.min.js'],
];
for (const [from, to] of copies) copyFileSync(join(nm, from), join(www, to));
for (const f of ['icon-192.png', 'icon-512.png', 'apple-touch-icon.png']) {
  const src = join(root, 'icons', f);
  if (existsSync(src)) copyFileSync(src, join(www, 'icons', f));
}

// Datenschutz-Seite, Schriften und (falls vorhanden) KI-Modell mitnehmen
import { cpSync } from 'node:fs';
copyFileSync(join(root, 'datenschutz.html'), join(www, 'datenschutz.html'));
copyFileSync(join(root, 'lizenzen.html'), join(www, 'lizenzen.html'));
cpSync(join(root, 'fonts'), join(www, 'fonts'), { recursive: true });
cpSync(join(root, 'audio'), join(www, 'audio'), { recursive: true });
if (existsSync(join(root, 'models'))) cpSync(join(root, 'models'), join(www, 'models'), { recursive: true });
else console.warn('Hinweis: KI-Modell fehlt lokal (node scripts/fetch-model.mjs) – die App lädt es dann beim ersten Duell aus dem Netz.');

let html = readFileSync(join(root, 'index.html'), 'utf8');
const swaps = [
  ['https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js', './vendor/three/three.module.js'],
  ['https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/', './vendor/three/addons/'],
  ['https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js', './vendor/tf.min.js'],
  ['https://cdn.jsdelivr.net/npm/@tensorflow-models/coco-ssd@2.2.3/dist/coco-ssd.min.js', './vendor/coco-ssd.min.js'],
  ['https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js', './vendor/peerjs.min.js'],
  ['https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js', './vendor/qrcode.min.js'],
  ['https://cdn.jsdelivr.net/npm/mqtt@5.17.0/dist/mqtt.min.js', './vendor/mqtt.min.js'],
];
for (const [a, b] of swaps) {
  if (!html.includes(a)) throw new Error('Nicht gefunden in index.html: ' + a);
  html = html.split(a).join(b);
}
// In der App kein Service Worker und kein Web-Manifest nötig
html = html.replace(/<link rel="manifest"[^>]*>\n?/, '');
writeFileSync(join(www, 'index.html'), html);
console.log('Spiel in app/www kopiert (' + Math.round(html.length / 1024) + ' KB), Bibliotheken lokal.');
