#!/usr/bin/env node
/* Asserts the video's values. src/values.json must equal check/values.json (written by check/check.py);
   every listing the scenes print must equal the outline's own block, character for character; the console
   blocks must be the model's outputs; the numbers the scenes draw must be the checked ones; and the scene
   sources must not retype any checked value or output line. Run: node tools/values-check.mjs */
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const a = readFileSync(join(root, 'src', 'values.json'), 'utf8'), b = readFileSync(join(root, '..', 'check', 'values.json'), 'utf8');
let ok = 0;
const eq = (n, x, y) => { if (JSON.stringify(x) !== JSON.stringify(y)) throw new Error(`${n}: ${JSON.stringify(x)} != ${JSON.stringify(y)}`); ok++; };
const yes = (n, c) => { if (!c) throw new Error(n); ok++; };
eq("values.json is check.py's", a, b);
const V = JSON.parse(a);

// listings: the outline's ```rust blocks, in order, are the scenes' CODE entries
const md = readFileSync(join(root, '..', 'OUTLINE.md'), 'utf8');
const blocks = [...md.matchAll(/```(rust|console)\n([\s\S]*?)```/g)];
const rust = blocks.filter(m => m[1] === 'rust').map(m => m[2].replace(/\n$/, ''));
const names = ['s1_init', 's1_sender1', 's1_receiver', 's2_capacity', 's2_sender1', 's3_init', 's3_recv', 's3b_init', 's3b_send',
  's4_sender1', 's4_hw_task', 's5_init', 's5_foo', 's6_select', 's6_loop', 's8_pool', 's8_init'];
eq('17 listings', rust.length, names.length);
names.forEach((k, i) => eq(`listing ${k} = outline block ${i + 1}`, V.code[k], rust[i]));
eq('async-channel.rs: 54 lines', V.code.async_channel_rs.split('\n').length, 54);
yes('async-channel.rs starts with its header', V.code.async_channel_rs.startsWith('//! examples/async-channel.rs'));
// console blocks: the outline's, by example, = the model's output
const cons = blocks.filter(m => m[1] === 'console').map(m => m[2].replace(/\n$/, '').split('\n'));
eq('5 console blocks', cons.length, 5);
for (const c of cons) {
  const name = c[0].split('--example ')[1];
  eq(`console ${name} = outline`, V.console[name], c);
  eq(`console ${name} = model output`, V.console[name].slice(1), V.outputs[name]);
}
eq('pause 1 answer', V.cap1_before_first_receive, V.outputs['async-channel-done'].slice(0, 4));
yes('pause 2: no Receiver line in the try output', !V.outputs['async-channel-try'].some(l => l.startsWith('Receiver')));
// timing
eq('select', [V.select.short, V.select.long], [['timeout', 200], ['hal', 450]]);
eq('loop instants', V.loop.map(r => r.instant), [1000, 2000, 3000]);
eq('loop limits', V.loop.map(r => r.timeout), [1500, 2500, 3500]);
eq('loop driver times', V.loop.map(r => r.hal_ms), [350, 450, 550]);
eq('loop results', V.loop.map(r => [r.result, r.at]), [['ok', 1350], ['ok', 2450], ['timeout', 3500]]);
eq('pause 3 answer: only n = 2 times out', V.loop.filter(r => r.result === 'timeout').map(r => r.n), [2]);
eq('next pass', V.loop[2].instant + V.consts.period_ms, 4000);
eq('drift', [V.drift.work_ms, V.drift.relative, V.drift.absolute, V.drift.drift_ms], [50, [1000, 2050, 3100, 4150], [1000, 2000, 3000, 4000], 150]);
eq('drift shading', V.drift.relative.map(m => m % V.consts.period_ms), [0, 50, 100, 150]);
// the timer queue
eq('timer queue arrivals', V.timer_queue.arrivals, [[1000, 'blink'], [1500, 'timeout'], [1200, 'sensor']]);
eq('timer queue order and compares', [V.timer_queue.order, V.timer_queue.compares], [[1000, 1200, 1500], [1000, 1200, 1500]]);
// wraps and the race
eq('wraps', [V.wraps['16bit_ms'], V.wraps['32bit_min'], V.wraps['64bit_years']], [65.536, 71.6, 584542]);
eq('race', [V.race.true_us, V.race.overflows_read, V.race.counter_read, V.race.naive_us, V.race.error_us, V.race.half_periods_read, V.race.fixed_us], [262150, 3, 6, 196614, 65536, 7, 262150]);
eq('race arithmetic', V.race.overflows_read * 2 ** V.race.bits + V.race.counter_read, V.race.naive_us);
eq('race error', V.race.true_us - V.race.naive_us, 2 ** V.race.bits);
// copies and the pool
eq('copies', [V.copies.bytes_by_value, V.copies.bytes_by_pointer], [V.copies.copies * V.copies.buffer_bytes, V.copies.copies * V.copies.pointer_bytes]);
eq('pool', [V.pool.capacity, V.pool.block, V.pool.capacity / 64], [512, 'u8', 8]);
yes('pool listing says 512', V.code.s8_pool.includes(`POOL_CAPACITY: usize = ${V.pool.capacity};`));
yes('pool listing allocs 128 twice', V.code.s8_init.split(`P.alloc(${V.copies.buffer_bytes})`).length - 1 === V.pool.allocs);
// constants the scenes draw agree with the listings
yes('capacity 5 in s1_init', V.code.s1_init.includes(`const CAPACITY: usize = ${V.consts.capacity_s1};`));
yes('capacity 1 in s2_capacity', V.code.s2_capacity.includes(`const CAPACITY: usize = ${V.consts.capacity_s2};`));
yes('12 MHz in s5_init', V.code.s5_init.includes('12_000_000') && V.consts.mono_hz === 12000000);
yes('100 ms in s5_foo', V.code.s5_foo.includes(`Mono::delay(${V.consts.delay_ms}.millis())`));
yes('200 ms in s6_select', V.code.s6_select.includes(`Mono::delay(${V.consts.select_limits[0]}.millis())`));
yes('period and window in s6_loop', V.code.s6_loop.includes(`instant += ${V.consts.period_ms}.millis();`) && V.code.s6_loop.includes(`instant + ${V.consts.window_ms}.millis();`));
yes('third wait after the queue', V.consts.third_wait > Math.max(...V.timer_queue.order));
yes('exit line in async-channel.rs', V.code.async_channel_rs.includes(V.exit_line));

// the scenes don't retype checked values or output lines (they read them from values.ts)
const src = readdirSync(join(root, 'src', 'scenes')).filter(f => f.endsWith('.tsx')).map(f => readFileSync(join(root, 'src', 'scenes', f), 'utf8')).join('\n');
const banned = ['Sender 1 sending', 'Sender 2 sending', 'Sender 3 sending', 'Receiver got', 'Err(Full', 'Err(NoSender)', '1350', '2450', '3500', '2050', '3100', '4150',
  '65,536', '65536', '196,614', '196614', '262,150', '262150', '584,542', '584542', '71.6', '65.536', 'const CAPACITY', 'make_channel!'];
// two phrases are the outline's own question wording (S0202, S0402), which names the line it asks about
const allowed = [/the first <span[^>]*>Receiver got<\/span>\?/, /Why is there no <span[^>]*>Receiver got: 1<\/span> line\?/];
let clean = src;
for (const r of allowed) clean = clean.replace(r, '');
for (const s of banned) yes(`scenes don't retype "${s}"`, !clean.includes(s));
console.log(`${ok}/${ok} values check`);
