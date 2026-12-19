// Lädt das KI-Modell (COCO-SSD lite_mobilenet_v2) einmalig herunter und legt es unter /models ab,
// damit Web-Version und App es ohne Google-Server laden (Datenschutz, offline).
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const base = 'https://storage.googleapis.com/tfjs-models/savedmodel/ssdlite_mobilenet_v2/';
const out = join(root, 'models', 'ssdlite_mobilenet_v2');
mkdirSync(out, { recursive: true });
const get = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(u + ' → ' + r.status); return Buffer.from(await r.arrayBuffer()); };
const json = await get(base + 'model.json');
writeFileSync(join(out, 'model.json'), json);
const files = JSON.parse(json).weightsManifest.flatMap(g => g.paths);
for (const f of files) writeFileSync(join(out, f), await get(base + f));
console.log('KI-Modell gespeichert:', files.length + 1, 'Dateien');
