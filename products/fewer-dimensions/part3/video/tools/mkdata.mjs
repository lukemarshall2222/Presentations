// Extracts the DATA block of ../../storyboard/frames.js into ../src/data.json (keeps keys added by digits.py).
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const src = readFileSync(join(here, '..', '..', 'storyboard', 'frames.js'), 'utf8');
const m = /const DATA = (\{.*?\});\n/s.exec(src);
if (!m) throw new Error('no DATA block');
const DATA = JSON.parse(m[1]);
const out = join(here, '..', 'src', 'data.json');
const prev = existsSync(out) ? JSON.parse(readFileSync(out, 'utf8')) : {};
writeFileSync(out, JSON.stringify({...prev, ...DATA}));
console.log('wrote', out, Object.keys(DATA).join(' '));
