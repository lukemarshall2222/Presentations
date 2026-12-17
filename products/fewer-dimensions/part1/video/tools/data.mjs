#!/usr/bin/env node
/* Writes src/data.json: the storyboard's DATA block (../storyboard/frames.js) plus the build-time extras
   computed by tools/extra.py (tools/extra.json). Usage: python3 tools/extra.py && node tools/data.mjs */
import {readFileSync, writeFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = readFileSync(join(root, '..', 'storyboard', 'frames.js'), 'utf8');
const m = /const DATA = (\{.*?\});\n/s.exec(src);
if (!m) throw new Error('no DATA block in frames.js');
const DATA = JSON.parse(m[1]);
const extra = JSON.parse(readFileSync(join(root, 'tools', 'extra.json'), 'utf8'));
writeFileSync(join(root, 'src', 'data.json'), JSON.stringify({...DATA, ...extra}));
console.log('data.json keys:', Object.keys({...DATA, ...extra}).join(' '));
