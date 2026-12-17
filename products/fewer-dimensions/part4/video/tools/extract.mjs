#!/usr/bin/env node
// Copies the computed DATA block of ../storyboard/frames.js into src/data.json (then run tools/extras.py).
import {readFileSync, writeFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = readFileSync(join(root, '..', 'storyboard', 'frames.js'), 'utf8');
const m = src.match(/const DATA = (\{.*?\});\n/s);
if (!m) throw new Error('no DATA block');
const D = JSON.parse(m[1]);
writeFileSync(join(root, 'src', 'data.json'), JSON.stringify(D));
console.log('data.json keys', Object.keys(D).join(' '));
