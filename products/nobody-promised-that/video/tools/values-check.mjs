#!/usr/bin/env node
/* Asserts the video's values. src/values.json must equal check/values.json (written by check/check.py); the numbers spoken
   must be the checked ones; the code shown must be the outline's; the narration must be the outline's; and no scene may
   hard-code a figure or verdict table that values.json holds.   Run: node tools/values-check.mjs */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const rd = (...p) => readFileSync(join(root, ...p), 'utf8');
let ok = 0; const bad = [];
const yes = (n, c) => { if (!c) bad.push(n); else ok++; };
const eq = (n, x, y) => yes(`${n}: ${JSON.stringify(x)} != ${JSON.stringify(y)}`, JSON.stringify(x) === JSON.stringify(y));
eq("values.json is check.py's", rd('src', 'values.json'), rd('..', 'check', 'values.json'));
const V = JSON.parse(rd('src', 'values.json')), outline = rd('..', 'OUTLINE.md');
const { SCENES } = await import(join(root, 'src', 'script.mjs'));
const plain = s => s.replace(/\{[^}]*\}/g, '').replace(/\s+/g, ' ').trim();
const vo = Object.fromEntries(SCENES.map(s => [s.id, plain(s.vo)]));
const says = (id, ...t) => t.forEach(x => yes(`${id} does not say "${x}"`, (vo[id] || '').includes(x)));
const files = readdirSync(join(root, 'src', 'scenes')).filter(f => /^[a-z]\.tsx$/.test(f));
const all = files.map(f => rd('src', 'scenes', f)).join('\n'), shared = ['motifs.tsx', 'wall.tsx'].map(f => rd('src', f)).join('\n');

// one scene a beat, drawn, with every cue used in a scene present in its narration
eq('48 scenes', SCENES.length, 48);
for (const s of SCENES) yes(`${s.id} is drawn`, new RegExp(`export const ${s.id}\\b`).test(all));
eq('pause beats', SCENES.filter(s => s.vo.includes('<gap 4>')).map(s => s.id), ['S0104', 'S0504', 'S0603', 'S0801']);
// the narration is the outline's, word for word
const beats = []; for (const l of outline.split('\n')) if (l.startsWith('> ')) beats.push(plain(l.slice(2)));
for (const s of SCENES) yes(`${s.id} is not the outline's narration`, beats.join(' ').includes(vo[s.id]));

// the verdicts
const count = (o, v) => Object.values(o).filter(x => x === v).length;
const acc = V.account_tool, n9 = Object.values(acc).filter(v => v !== 'Out of scope').length;
eq('the score', V.headline, [count(acc, 'Proved'), n9, Math.round(count(acc, 'Proved') / n9 * 1000) / 10]);
eq('on trust', V.trusted, [1, n9, Math.round(1 / n9 * 1000) / 10]); eq('one on trust', count(acc, 'Proved with trusted dependencies'), 1);
const same = (a, b) => Object.keys(a).filter(k => a[k] === b[k]).length, A = [V.account, V.account_tool], K = [V.counter, V.counter_tool];
eq('matches', [V.match.account, V.match.counter, V.match.both], [[same(...A), 10], [same(...K), 8], [same(...A) + same(...K), 18]]);
eq('false Proved', [...Object.keys(V.account).map(k => [V.account[k], V.account_tool[k]]), ...Object.keys(V.counter).map(k => [V.counter[k], V.counter_tool[k]])].filter(([a, b]) => b.startsWith('Proved') && a !== b).length, V.match.falseProved);
eq('both misses are one case', [...Object.keys(V.account).map(k => [V.account[k], V.account_tool[k]]), ...Object.keys(V.counter).map(k => [V.counter[k], V.counter_tool[k]])].filter(([a, b]) => a !== b), [['Too weak', 'Unknown'], ['Too weak', 'Unknown']]);
eq('predictions add up', V.probe.right + V.probe.wrong + V.probe.undecided, V.probe.predictions);
eq('what falls', [V.falls.W3, V.falls.W2], [['R4'], []]); eq('after the repair', V.account_after_fix, 'Proved');
eq('what lapses', V.approve.lapse, Object.entries(V.approve.uses).filter(([, u]) => u.includes(V.approve.term)).map(([k]) => k)); yes('fingerprints differ', V.approve.fpOld !== V.approve.fpNew);
eq('ten requirements', Object.keys(V.ears), Object.keys(V.account));
// figures spoken
says('S0608', 'The balance is fifty', 'ask for a hundred', 'the balance is twenty'); eq('the witness', V.witness, { before: 50, amount: 100, answer: 'Refused', after: 20 });
says('S0701', 'Twenty-six predictions', 'seventy-four small cases', 'a hundred and fourteen runs', 'Nineteen', 'six were wrong', 'one couldn\'t be settled'); eq('probe', [26, 74, 114, 19, 6, 1], [V.probe.predictions, V.probe.cases, V.probe.runs, V.probe.right, V.probe.wrong, V.probe.undecided]);
says('S0801', 'Four proved', 'One proved on trust'); says('S0802', 'Four out of nine', 'Forty-four point four percent'); eq('44.4', V.headline, [4, 9, 44.4]);
says('S1002', 'eighteen requirements', 'Sixteen answers match', 'is zero'); says('S0602', 'Four of the ten are'); says('S0601', 'nine possible answers');
// the code on screen is the outline's
const norm = s => s.split('\n').map(l => l.trim()).filter(Boolean);
const code = new Set(norm(outline));
const escape_ = /const ESCAPE = `([^`]*)`/.exec(all)[1]; for (const l of norm(escape_)) yes(`S0703 shows "${l}"`, code.has(l));
for (const m of ['WITHDRAW', 'FIXED']) { const s = new RegExp(`const ${m} = \`([^\`]*)\``).exec(all)[1]; for (const l of norm(s)) yes(`${m} shows "${l}", which the outline doesn't`, outline.includes(l.replace(/^\+\s*/, ''))); }
// scenes read the rest from V
for (const x of ['44.4', '11.1', '881d2a20', '1a6d1fb8', '16 of 18', '9 of 10', '7 of 8', '>74<', '>114<', '479']) yes(`a scene hard-codes ${x}`, !all.includes(x));
for (const r of Object.values(V.ears)) yes(`a requirement is typed into a scene: ${r}`, !all.includes(r));
yes('the wall draws V.account_tool', shared.includes('V.account_tool'));
// wording: standalone, nobody named; nothing left of the kit's last video; no key in the folder
const words = Object.values(vo).join(' ');
for (const w of ['the book', 'the guide', 'documentation', 'chapter', 'section', 'tutorial', 'introduction', 'figure', 'series', 'next video', 'interview']) yes(`spoken: ${w}`, !new RegExp(`\\b${w}\\b`, 'i').test(words));
for (const w of ['will-it-keep-up', 'Mill', 'Weave', 'bobbin', 'loom']) yes(`left over: ${w}`, !(all + shared + rd('src', 'script.mjs') + rd('package.json')).includes(w));
yes('no .env here', !existsSync(join(root, '.env')));
console.log(`${ok}/${ok + bad.length} checks pass`); if (bad.length) { console.log(bad.join('\n')); process.exit(1); }
