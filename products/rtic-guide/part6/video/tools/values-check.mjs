#!/usr/bin/env node
/* Asserts the video's values: src/values.json must equal check/values.json (written by check/check.py),
   the listings drawn on screen must equal the outline's Appendix G character for character, and the
   values the scenes show must be the ones the outline states. Also checks the narration's wording rules.
   Run: node tools/values-check.mjs */
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const a = readFileSync(join(root, 'src', 'values.json'), 'utf8'), b = readFileSync(join(root, '..', 'check', 'values.json'), 'utf8');
let ok = 0;
const eq = (n, x, y) => { if (JSON.stringify(x) !== JSON.stringify(y)) throw new Error(`${n}: ${JSON.stringify(x)} != ${JSON.stringify(y)}`); ok++; };
eq("values.json is check.py's", a, b);
const V = JSON.parse(a);

// tables
eq('Table 1 rows', V.table1.length, 7);
eq('Table 1 counts', [V.table1_counts.ceiling, V.table1_counts.masking], [4, 3]);
eq('masking cores', V.table1.filter(r => r.method === 'source masking').map(r => r.processor), ['Cortex-M0', 'Cortex-M0+', 'Cortex-M23']);
eq('Table 2 ticks', V.table2_ticks, [3, 1, 2]);
eq('Table 2 ticks from booleans', V.backends.map(x => [x.config, x.hardware_tasks, x.software_tasks, x.bounded].filter(Boolean).length), [3, 1, 2]);
eq('four backends named', V.backends_p8.length, 4);
eq('priority levels', [V.priority_levels.lowest, V.priority_levels.highest, V.priority_levels.count], [0, 255, 256]);

// the masking timeline and the pauses
const tOf = (log, p) => log.find(x => x.e.startsWith(p)).t;
const outcome = log => log.filter(x => /starts|pending|completes/.test(x.e));
eq('ceiling', V.figure.ceiling_R, 2);
eq('priorities', V.figure.priorities, { idle: 0, B: 1, A: 2 });
eq('t1..t4', ['B locks R', 'A pending', 'A starts', 'A completes'].map(p => tOf(V.figure.masking, p)), [1, 2, 3, 4]);
eq('BASEPRI 2 at t1, 0 at t3', [V.figure.basepri.find(x => x.t === 1).e, V.figure.basepri.find(x => x.t === 3).e], ['B locks R: BASEPRI = 2', 'B unlocks R: BASEPRI = 0']);
eq('same outcome, the source moments', outcome(V.figure.masking), outcome(V.figure.basepri));
eq('pause 1: C starts at t2', tOf(V.pause1.masking, 'C starts'), 2);
eq('pause 1: only A switched off', V.pause1.masked, ['A']);
eq('pause 1: same outcome', outcome(V.pause1.masking), outcome(V.pause1.basepri));
eq('pause 1 answer', `C: ${V.pause1.C} > π(R) = ${V.pause1.ceiling}`, 'C: 3 > π(R) = 2');
eq('D waits for the unlock', [tOf(V.same_level_nonsharer.masking, 'D pending'), tOf(V.same_level_nonsharer.masking, 'D starts')], [2, 3]);
eq('D: same outcome', outcome(V.same_level_nonsharer.masking), outcome(V.same_level_nonsharer.basepri));
eq('runs', V.exhaustive_runs, 1296);
eq('core exceptions', V.exceptions, ['HardFault', 'SVCall', 'PendSV', 'SysTick']);

// generated code
eq('SCR', [V.scr.expr, V.scr.value, 1 << 1, V.scr.bit], ['1 << 1', 2, 2, 1]);
eq('commands', [V.commands.file, V.commands.rustfmt, V.commands.expand], ['target/rtic-expansion.rs', '$ rustfmt target/rtic-expansion.rs', 'cargo expand --example smallest | tail']);

// listings: Appendix G, character for character
const md = readFileSync(join(root, '..', 'OUTLINE.md'), 'utf8');
const blocks = [...md.split('## Appendix G: Listings')[1].matchAll(/```rust\n([\s\S]*?)\n```/g)].map(m => m[1].split('\n'));
eq('five listings', blocks.length, 5);
['expansion', 'clint', 'run_forever', 'v1', 'v2'].forEach((k, i) => eq(`listing ${i + 1} (${k}) = Appendix G`, V.listings[k], blocks[i]));
eq('listing lengths', ['expansion', 'clint', 'run_forever', 'v1', 'v2'].map(k => V.listings[k].length), [15, 4, 7, 14, 17]);
eq('expansion lines', V.expansion_lines, V.listings.expansion.length);

// diffs
eq('computed diff', [V.diff.n_removed, V.diff.n_added, V.diff.removed.length, V.diff.added.length], [20, 18, 20, 18]);
const P = V.published_diff;
eq('published diff length', P.lines.length, 70);
eq('published marks', [P.lines[P.marks.systick], P.lines[P.marks.token].trim(), P.lines[P.marks.delay].trim()],
  ['+use rtic_monotonics::Systick;', '+        let mono_token = rtic_monotonics::create_systick_token!();', '+            SysTick::delay(1000.millis()).await;']);
eq('published keeps init::Monotonics', P.lines[P.marks.monotonics].includes('init::Monotonics') && !P.lines[P.marks.monotonics].startsWith('-'), true);
eq('published drops the else brace', P.lines.slice(P.marks.brace_after, P.marks.brace_after + 2).map(l => l.trim()), ['-            *cx.local.state = true;', '-        blink::spawn_after(Duration::<u64, 1, 1000>::from_ticks(1000)).unwrap();']);
eq('every changed excerpt line is in the computed diff', ['systick_monotonic!(Mono, 1000);', '        blink::spawn().ok();'].every(l => V.diff.added.includes(l)) && ['    type MonoTimer = Systick<1000>;'].every(l => V.diff.removed.includes(l)), true);

// blinky
eq('v1 blinks', V.blinks.v1.map(x => x[0]), [1, 2, 3, 4]);
eq('v2 blinks', V.blinks.v2.map(x => x[0]), [0, 1, 2, 3]);
eq('published order blinks', V.blinks.published.map(x => x[0]), [1, 2, 3, 4]);
eq('LED: on at init, then off, on, off', [V.blinks.init_led, ...V.blinks.v1.slice(0, 3).map(x => x[1])], ['high', 'low', 'high', 'low']);
eq('1000 ticks at 1000 Hz', V.blinky.ticks / V.blinky.hz, 1);
eq('first blinks', [V.blinky.first_v1, V.blinky.first_v2], [1, 0]);
eq('rust', V.rust_stable, '1.75');
eq('seL4 quote', V.quotes.sel4.join(' '), 'An OS kernel, verified or not, does not automatically make a system secure. In fact, any system, no matter how secure, can be used in insecure ways.');

// narration rules
const { SCENES } = await import(join(root, 'src', 'script.mjs'));
eq('28 scenes', SCENES.length, 28);
eq('two pause beats', SCENES.filter(s => /<gap 4>/.test(s.vo)).map(s => s.id), ['S0202', 'S0703']);
const bad = /\b(the book|the guide|the documentation|chapter|section|page|figure|series|earlier video|next video|this video)\b/i;
eq('no self-references in narration', SCENES.filter(s => bad.test(s.vo)).map(s => s.id), []);
eq('RTIC always spelled R-T-I-C', SCENES.filter(s => /\bRTIC\b/.test(s.vo)).map(s => s.id), []);
console.log(`${ok}/${ok} values check`);
