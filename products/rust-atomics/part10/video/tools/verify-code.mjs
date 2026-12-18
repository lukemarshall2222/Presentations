#!/usr/bin/env node
/* Checks that everything src/code.ts shows as real was really compiled or printed: each exported string (or array of
   lines) must appear, as consecutive lines and ignoring common indentation, in ../../check/cases, ../../check/expected,
   ../check, or OUTLINE.md's own code blocks. Put made-up or trimmed text in the exported object ILLUS = {NAME: 'why'}:
   those are listed, not checked, and must carry an "illustration"/"for example"/"trimmed" tag on screen. */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const files = [];
const walk = d => { if (!existsSync(d)) return; for (const f of readdirSync(d)) { if (f === 'target') continue; const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(p); } };
walk(join(root, '..', '..', 'check')); walk(join(root, '..', 'check')); files.push(join(root, '..', 'OUTLINE.md'));
const norm = t => t.split('\n').map(l => l.replace(/\s+/g, ' ').trim().replace(/\((?:TID|\d{5,})\)/g, '(TID)').replace(/\b(?:N\.NN|\d+\.\d\d)s\b/g, 'N.NNs')).filter(Boolean);
const hay = files.map(f => [f, '\n' + norm(readFileSync(f, 'utf8')).join('\n') + '\n']);
const mod = await import(join(root, 'src', 'code.ts'));
const ill = mod.ILLUS ?? {};
let ok = 0, bad = 0;
for (const [k, v] of Object.entries(mod)) {
  if (k === 'ILLUS' || typeof v === 'function') continue;
  if (k in ill) { console.log(`illus ${k}: ${ill[k]}`); continue; }
  const L = norm(Array.isArray(v) ? v.join('\n') : String(v));
  const hit = hay.find(([, h]) => h.includes('\n' + L.join('\n') + '\n'));
  if (hit) ok++; else { bad++; const m = L.find(l => !hay.some(([, h]) => h.includes('\n' + l + '\n'))); console.log(`MISSING ${k}${m ? `: no file has the line  ${m}` : ': its lines exist but not consecutively'}`); }
}
console.log(`${ok} found, ${bad} missing, ${Object.keys(ill).length} illustrations`);
process.exit(bad ? 1 : 0);
