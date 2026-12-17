#!/usr/bin/env node
/* Asserts the video's values: src/values.json must equal check/values.json (written by check/check.py),
   the values on screen must be the ones the outline states, and every listing and source figure in
   src/figures.mjs must appear in OUTLINE.md character for character. Run: node tools/values-check.mjs */
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const F = await import(join(root, 'src', 'figures.mjs'));
const a = readFileSync(join(root, 'src', 'values.json'), 'utf8'), b = readFileSync(join(root, '..', 'check', 'values.json'), 'utf8');
const outline = readFileSync(join(root, '..', 'OUTLINE.md'), 'utf8');
let ok = 0;
const eq = (n, x, y) => { if (JSON.stringify(x) !== JSON.stringify(y)) throw new Error(`${n}: ${JSON.stringify(x)} != ${JSON.stringify(y)}`); ok++; };
const inOutline = (n, s) => { if (!outline.includes(s)) throw new Error(`${n}: not in OUTLINE.md: ${s}`); ok++; };
eq('values.json is check.py\'s', a, b);
const V = JSON.parse(a);
// the running example and the pauses (outline: scenarios, pause beats)
eq('example', [V.example.pA, V.example.pB, V.example.piR], [2, 4, 4]);
eq('pause 1', [V.pause1.pC, V.pause1.piR], [3, 4]);
eq('pause 2', [V.pause2.pD, V.pause2.PI, V.pause2.starts], [5, 4, true]);
eq('pause 3', [V.pause3.PI, V.pause3.runs, V.pause3.waits], [3, 'C', 'B']);
// the timeline: S4.2's labels, S5.3's waits
const T = V.timeline.map(e => `${e.t} ${e.event}`);
for (const s of ['1 A starts', '2 A locks R: PI = 4', '3 B requested', '5 A unlocks R: PI = 0', '5 B starts (preempts A)', '6 B completes', '7 A completes']) { if (!T.includes(s)) throw new Error('timeline: ' + s); ok++; }
eq('exposures (ticks)', V.exposures.map(e => e.t), [1, 2, 3, 5, 5, 6, 7]);
eq('exposures (ceiling)', V.exposures.map(e => e.PI), [0, 4, 4, 0, 4, 0, 0]);
eq('wait and critical section', [V.wait.B, V.wait.A_cs], [2, 3]);
eq('lanes', V.lanes, { A_run: [[1, 5], [6, 7]], A_cs: [[2, 5]], B_pending: [[3, 5]], B_run: [[5, 6]] });
// the snapshot table (the source's)
eq('snapshot', V.snapshot.map(r => [r.index, r.fn, r.priority, r.enabled, r.pending]), [[0, 'A', 2, true, true], [1, 'B', 4, true, false]]);
// nesting
eq('nested', [V.nested.prio, V.nested.ceilings, V.nested.levels], [{ A: 1, B: 3, C: 5 }, { R1: 3, R2: 5 }, [0, 3, 5, 3, 0]]);
eq('nested can-start', V.nested.can, { 0: ['B', 'C'], 3: ['C'], 5: [] });
// counts quoted on screen and in the outline
eq('counts', [V.start_safety_cases, V.rules_agree_cases, V.random_runs], [15702, 1240, 400]);
inOutline('start-safety count', '15,702');
eq('async', [V.async_example.awaits, V.async_example.sections, V.async_example.states], [3, 4, [0, 1, 2]]);
// the sorting board, the lamp panel, the diorama (illustrations computed by check.py)
eq('board', [V.board.basepri, V.board.passed, V.board.winner, V.board.out], [2, [3, 4], 4, { 1: 'pending', 2: 'basepri', 5: 'enabled' }]);
eq('lamps', [V.lamps.prio.length, V.lamps.ceiling, V.lamps.held_back, V.lamps.bits.length], [32, 4, 26, 32]);
eq('lamp mask = bits', parseInt(V.lamps.mask, 16), parseInt(V.lamps.bits, 2));
eq('lamp mask = held-back lamps', V.lamps.prio.reduce((m, p, i) => m + (p <= 4 ? 2 ** i : 0), 0), parseInt(V.lamps.bits, 2));
eq('mask words for 32', V.mask_words_for_32, 1);
eq('diorama', [V.diorama.idle, V.diorama.hw, V.diorama.sw, V.diorama.executors], [0, [2, 3], [1, 2], [1, 2]]);
// source figures and listings, character for character against the outline
eq('lock cost', [F.LOCK_COST.enter, F.LOCK_COST.exit], [2, 1]);
inOutline('lock cost', '*enter: 2 instructions*, *exit: 1*');
for (const l of F.LOCK_CODE) inOutline('lock pseudo-code', l.includes('execute') ? `*${l}*` : '`' + l + '`');
for (const [n, w] of F.VECTOR_FIELDS) { inOutline('vector field', '`' + n + '`'); inOutline('vector word', `*${w}*`); }
inOutline('hardware rule 1', `*1. ${F.HW_RULE[0]}*`); inOutline('hardware rule 2', `*2. ${F.HW_RULE[1]}*`);
inOutline('policy rule 1', `*1. ${F.SRP_RULE[0]}*`); inOutline('policy rule 2', `*2. ${F.SRP_RULE[1]}*`);
for (const p of F.PAIRS) inOutline('pairing', `*${p}*`);
eq('mask per instruction', F.MASK.perInstruction, 32); inOutline('mask', '*one instruction: up to 32 interrupts*'); inOutline('cores', '*Cortex-M0 / M0+: one*');
inOutline('school', `*${F.LINEAGE.school}*`);
for (const l of F.LINEAGE.lenses) inOutline('lens', `*${l}*`);
for (const l of F.AWAITS) inOutline('await listing', '`' + l + '`');
inOutline('match listing', '`match state { 0 => …, 1 => …, 2 => … }`');
eq('match arms', F.MATCH.slice(1, 4).map(l => /(\d) => \{ send\((\w)\); state = (\d); \}/.exec(l).slice(1).join('')), ['0a1', '1b2', '2c3']);
eq('match arms send what the awaits send', F.MATCH.slice(1, 4).map(l => /send\((\w)\)/.exec(l)[1]), F.AWAITS.map(l => /send\((\w)\)/.exec(l)[1]));
console.log(`${ok}/${ok} values check`);
