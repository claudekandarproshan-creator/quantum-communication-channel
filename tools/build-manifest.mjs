// Scans scenes/ and scripts/ and writes player/manifest.json so the player can
// find each checkpoint's real scene folder and voice script without guessing names.
// Usage: node tools/build-manifest.mjs   (run from the repo root after scenes land)
import { readdirSync, existsSync, writeFileSync, statSync } from 'node:fs';
const out = { generated: new Date().toISOString(), scenes: {}, scripts: {} };
if (existsSync('scenes')) for (const d of readdirSync('scenes').sort()) {
  const m = /^(\d\d)-/.exec(d);
  if (m && statSync('scenes/' + d).isDirectory() && existsSync(`scenes/${d}/index.html`)) out.scenes[m[1]] = `../scenes/${d}/index.html`;
}
if (existsSync('scripts')) for (const f of readdirSync('scripts').sort()) {
  const m = /^(\d\d)[-_.]/.exec(f);
  if (m && /\.(json|vtt|md|txt)$/i.test(f)) (out.scripts[m[1]] ||= []).push(`../scripts/${f}`);
}
writeFileSync('player/manifest.json', JSON.stringify(out, null, 2) + '\n');
console.log(JSON.stringify(out, null, 2));
