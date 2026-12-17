// Writes src/data.json: the DATA block of ../storyboard/frames.js, plus the 60 fresh points (from tools/fresh.py,
// whose JSON output path is the first argument).  Usage: python3 tools/fresh.py /tmp/f.json && node tools/mkdata.mjs /tmp/f.json
import fs from 'fs';
const here = new URL('.', import.meta.url).pathname;
const src = fs.readFileSync(here + '../../storyboard/frames.js', 'utf8');
const D = JSON.parse(src.match(/const DATA = (\{.*?\});\n/s)[1]);
const F = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
if (JSON.stringify(F.xs) !== JSON.stringify(D.xs)) throw new Error('fresh.py does not reproduce the training inputs');
D.xv = F.xv; D.yv = F.yv;
fs.writeFileSync(here + '../src/data.json', JSON.stringify(D));
console.log('data.json keys', Object.keys(D).join(' '));
