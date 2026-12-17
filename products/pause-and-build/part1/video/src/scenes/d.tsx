// Chapters 6–8: Problem 5 (it stops), Problem 6 (tests) and the recap.
import React from 'react';
import {zoomBlur} from '@remotion/effects/zoom-blur';
import {C, FONT, MONO, rgba, useS, rnd} from '../kit';
import {L, QScene, QStrip, Answer, Wrong, Takeaway, Listing, Pane, Rows, Lab, Mono, Illus, Fx, codeY, ez, lerp, clamp01, typedN} from '../series';
import {Clip, Keys, Floor, VLine, Caret, MN, geo, kL, kC, kH, kR, KeySpec} from '../motifs';
import {RUN, RUN_IN, TESTS, CATCH, RANDOM} from '../model';
import {CODE} from './b';

const m = (t: string, c: string = C.gold) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c, padding: '0 0.08em'}}>{t}</span>;
const Q5 = <>Show the loop terminates for every input that meets the precondition</>;
const Q6 = <>Devise tests for {m('partition')}, say why each one is there, and show the results</>;

// ================================================================ S0601 P5-Q
export const S0601: React.FC = () => (
  <>
    <QScene k={5} n={6} text={[
      'Partial correctness only says what holds ', {t: 'if', c: C.gold, at: 'if', it: true}, ' the loop finishes. Show that the loop terminates for every input that meets the precondition.',
    ]} />
    <Clip ticks={[1, 1, 1, 0]} />
  </>
);

// ================================================================ S0602 P5-W1: the variant (hourglass)
export const S0602: React.FC = () => {
  const S = useS();
  const G = geo(150, 600, 64, 12, 30, 24);
  // four passes on "drops", in quickening rhythm
  const T = [0, 30, 54, 72].map(d => S.at('drops', d));
  const done = T.filter(t => S.f >= t).length;
  const P = RUN.passes;
  const st = done === 0 ? {i: -1, k: 0} : {i: P[done - 1].i, k: P[done - 1].kAfter};
  const arr = done === 0 ? RUN_IN : P[done - 1].arr.map(x => x.v);
  const keys: KeySpec[] = arr.map((v, j) => ({v, pos: j, t: j <= st.i ? 1 : 0, a: j > st.i && j < st.k ? 1 : 0, g: j >= st.k ? 1 : 0}));
  const kPos = done === 0 ? 0 : lerp(done - 1, done, clamp01((S.f - T[done - 1]) / 10));
  // hourglass: 8 grains; each pass drops one through the neck
  const hx = 900, hy = 260, hw = 240, hh = 380, neck = hy + hh / 2;
  const fall = done === 0 ? 0 : clamp01((S.f - T[done - 1]) / 12);
  const up = 8 - done + (fall < 1 ? 1 : 0) * (done > 0 ? 1 : 0);
  const grain = (j: number, top: boolean) => {
    const row = Math.floor(j / 3), col = j % 3;
    const cx = hx + hw / 2 + (col - 1) * 22 + (row % 2 ? 11 : 0);
    const cy = top ? neck - 40 - row * 24 : hy + hh - 20 - row * 24;
    return {cx, cy};
  };
  const grains: React.ReactNode[] = [];
  const upNow = 8 - done;
  for (let j = 0; j < upNow; j++) { const g = grain(j, true); grains.push(<circle key={'u' + j} cx={g.cx} cy={g.cy} r={10} fill={C.gold} />); }
  const downNow = done - (fall < 1 && done > 0 ? 1 : 0);
  for (let j = 0; j < downNow; j++) { const g = grain(j, false); grains.push(<circle key={'d' + j} cx={g.cx} cy={g.cy} r={10} fill={rgba(C.gold, 0.6)} />); }
  if (done > 0 && fall < 1) {
    const a = grain(upNow, true), b = grain(done - 1, false);
    grains.push(<circle key="f" cx={lerp(a.cx, hx + hw / 2, Math.min(1, fall * 2))} cy={lerp(a.cy, b.cy, fall)} r={10} fill={C.gold} />);
  }
  void up;
  const vNow = 8 - done;
  const zero = S.on('never') ? ez(S, 'never', 14) : 0;
  const iShow = S.on('noti') ? ez(S, 'noti', 14) : 0;
  return (
    <>
      <QStrip k={5} n={6} text={Q5} shrink />
      <Floor G={G} n={8} />
      <Keys G={G} keys={keys} />
      <VLine G={G} n={8} v={4} />
      <MN G={G} n={8} y={G.floor - kH(G, 9) - 48} />
      <Caret G={G} pos={kPos} which="k" />
      <Caret G={G} pos={st.i} which="i" o={0.6} />
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        <path d={`M${hx},${hy} L${hx + hw},${hy} L${hx + hw / 2 + 14},${neck} L${hx + hw},${hy + hh} L${hx},${hy + hh} L${hx + hw / 2 - 14},${neck} Z`} fill={rgba(C.slate, 0.08)} stroke={C.slate} strokeWidth={4} strokeLinejoin="round" />
        <rect x={hx - 20} y={hy - 14} width={hw + 40} height={14} rx={5} fill={C.copper} />
        <rect x={hx - 20} y={hy + hh} width={hw + 40} height={14} rx={5} fill={C.copper} />
        {grains}
        {zero > 0 ? <line x1={hx + hw / 2 - 40} y1={neck - 8} x2={hx + hw / 2 + 40} y2={neck - 8} stroke={C.dim} strokeWidth={3} opacity={zero} /> : null}
      </svg>
      <Lab x={hx + hw / 2 + 50} y={neck - 30} s={26} c={C.dim} o={zero}>0</Lab>
      <Mono x={hx - 20} y={hy + hh + 30} s={30} c={C.gold}>{`n + 1 − k = ${vNow}`}</Mono>
      {/* i stays put on the leave passes */}
      {iShow > 0 ? <div style={{position: 'absolute', left: hx + hw + 40, top: hy + 40, opacity: iShow, color: C.text}}>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, marginBottom: 8}}>i on passes 3 and 4</div>
        {[{p: 3, v: 9}, {p: 4, v: 4}].map((r, j) => (
          <div key={j} style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, lineHeight: 1.5, color: C.teal, opacity: S.on('noti', 10 + j * 14) ? 1 : 0}}>{`pass ${r.p}: i = 0 → 0`} <span style={{color: C.gold}}>● fell</span></div>
        ))}
      </div> : null}
      <Wrong x={hx + hw + 40} y={hy + 200} at="stay" reason="“i goes up, so it stops”" s={26} />
      <Rows x={L.left} y={706} w={1360} s={27} gap={8} rows={[
        {at: 'var', t: <>variant {m('n + 1 − k')}: the cells not yet examined, a whole number</>},
        {at: 'never', t: <>{m('k ≤ n+1')} by the invariant, so never negative; {m('k = k + 1')} on both branches, so it drops by exactly 1</>, c: C.slate},
        {at: 'len', t: <>it starts at {m('n + 1 − m')}, the length: exactly {m('n − m + 1')} passes, and no inner loop</>, c: C.slate},
      ]} />
      <Answer x={hx + hw + 40} y={hy + 290} w={560} at="tk" d={-30} s={26}>{m('n + 1 − k ≥ 0', C.text)}, drops by 1 every pass ⇒ at most {m('n − m + 1', C.text)} passes</Answer>
      <Takeaway at="tk">Count what's left to look at: it can't go below zero, and it shrinks every time.</Takeaway>
      <Clip ticks={[1, 1, 1, S.lin('tk', 16, 10)]} />
    </>
  );
};

// ================================================================ S0701 P6-Q
export const S0701: React.FC = () => (
  <>
    <QScene k={6} n={6} text={[
      'Devise a set of tests for ', {t: 'partition', mono: true}, ', explain ', {t: 'why', c: C.green, at: 'why', b: true}, ' you chose each one, and show the results.',
    ]} />
    <Clip ticks={[1, 1, 1, 1]} />
  </>
);

// ================================================================ S0702 P6-W1: the tests and why (test-tube rack)
const SHORT = ['no passes', 'smallest', 'ties right', 'i reaches n', 'i stays m−1', 'all ties', 'self-swaps', 'must travel', 'v absent', 'outside fixed'];
const line = (j: number) => {
  const t = TESTS[j];
  return `${t.name.padEnd(21)}${t.input.padEnd(15)}v=${String(t.v).padEnd(3)}→ ${t.ret.padEnd(8)}ok`;
};
export const S0702: React.FC = () => {
  const S = useS();
  const cues = ['t1', 't2', 't3', 't4', 't5', 't6', 't7', 't8', 't9', 't10'];
  const pass = S.on('pass') ? ez(S, 'pass', 14) : 0;
  const tx = 1080, ty = 252, tw = 38, tg = 3, th = 380;
  return (
    <>
      <QStrip k={6} n={6} text={Q6} shrink />
      <Pane x={L.left} y={226} w={940} s={24} term title="terminal" lines={[
        {t: '$ ./partition', at: 'ten', dur: 12},
        ...TESTS.map((_, j) => ({t: line(j), reply: true, at: cues[j], c: C.teal})),
        {t: 'all 10 tests passed', reply: true, at: 'pass', c: C.green},
      ]} />
      <Lab x={L.left} y={770} s={24} c={C.dim} w={940} weight={600}>each test checks the whole postcondition: the range of i, ≤ v left, ≥ v right, the same values, outside untouched</Lab>
      {/* the rack */}
      <div style={{position: 'absolute', left: tx - 20, top: ty + th - 30, width: 10 * (tw + tg) + 40 - tg, height: 24, borderRadius: 6, background: C.copper, opacity: S.lin('ten', 10)}} />
      <div style={{position: 'absolute', left: tx - 20, top: ty + th - 112, width: 10 * (tw + tg) + 40 - tg, height: 14, borderRadius: 6, background: rgba(C.copper, 0.6), opacity: S.lin('ten', 10)}} />
      {TESTS.map((t, j) => {
        if (!S.on(cues[j])) return null;
        const p = ez(S, cues[j], 14);
        const x = tx + j * (tw + tg);
        const st = t.vals.slice(Math.max(0, t.m), t.n + 1);
        const small = st.filter(v => v < t.v).length, big = st.length - small;
        const tot = Math.max(1, st.length), lh = st.length === 0 ? 0 : 80;
        return (
          <div key={j} style={{position: 'absolute', left: x, top: ty - (1 - p) * 120, width: tw, height: th - 20, opacity: p, color: C.text}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: '6px 6px 19px 19px', border: `2.5px solid ${rgba(C.slate, 0.8)}`, borderTop: 'none', background: rgba(C.slate, 0.06), overflow: 'hidden'}}>
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: lh * big / tot, background: rgba(C.amber, 0.7)}} />
              <div style={{position: 'absolute', left: 0, right: 0, bottom: lh * big / tot, height: lh * small / tot, background: rgba(C.teal, 0.7)}} />
            </div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 18, height: th - 140, writingMode: 'vertical-rl', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.text, display: 'flex', alignItems: 'center', whiteSpace: 'nowrap'}}>{SHORT[j]}</div>
            {pass > 0 ? <div style={{position: 'absolute', left: -3, top: -16 * pass, width: tw + 6, height: 18, borderRadius: 6, background: C.green, opacity: pass}} /> : null}
          </div>
        );
      })}
      <Lab x={tx - 20} y={ty + th + 6} s={24} c={C.dim} o={S.lin('ten', 10)}>one tube per test: teal {'<'} v, amber ≥ v</Lab>
      <Clip ticks={[1, 1, 1, 1]} />
    </>
  );
};

// ================================================================ S0703 P6-W2: which slip each test catches (beetle stickers, scoreboard)
const SLIPS = [
  {cue: 's1', line: 5, from: 'int t = A[i + 1]; A[i + 1] = A[k]; A[k] = t;', to: 'A[i + 1] = A[k];', name: 'copy instead of swap', hit: CATCH.copy},
  {cue: 's2', line: 2, from: 'int i = m - 1, k = m;', to: 'int i = m, k = m;', name: 'i starts at m', hit: CATCH.im},
  {cue: 's3', line: 3, from: 'while (k <= n) {', to: 'while (k < n) {', name: 'guard k < n', hit: CATCH.klt},
  {cue: 's4', line: 4, from: 'if (A[k] < v) {', to: 'if (A[k] <= v) {', name: 'A[k] <= v in the if', hit: CATCH.le},
];
const Beetle: React.FC<{x: number; y: number; s?: number; o?: number; r?: number}> = ({x, y, s = 1, o = 1, r = 0}) => o <= 0 ? null : (
  <svg style={{position: 'absolute', left: x - 30, top: y - 30, overflow: 'visible', opacity: o, transform: `scale(${s}) rotate(${r}deg)`}} width={60} height={60}>
    <circle cx={30} cy={30} r={28} fill={C.red} stroke="#fff" strokeWidth={3} />
    {[-1, 1].map(sd => [12, 26, 40].map((yy, j) => <line key={sd + '' + j} x1={30 + sd * 9} y1={yy + 4} x2={30 + sd * 19} y2={yy - 2 + j * 2} stroke="#2a0c10" strokeWidth={3} strokeLinecap="round" />))}
    <ellipse cx={30} cy={33} rx={10} ry={13} fill="#2a0c10" />
    <circle cx={30} cy={17} r={6} fill="#2a0c10" />
    <line x1={30} y1={22} x2={30} y2={45} stroke={C.red} strokeWidth={2} />
  </svg>
);
export const S0703: React.FC = () => {
  const S = useS();
  const cur = [...SLIPS].reverse().find(sl => S.on(sl.cue));
  const ci = cur ? SLIPS.indexOf(cur) : -1;
  const nextCue = ci >= 0 && ci < 3 ? SLIPS[ci + 1].cue : 'assert';
  const peel = ci >= 0 && S.on(nextCue, -10) ? S.lin(nextCue, 10, -10) : 0;
  const ins = S.on('assert') ? 1 : 0;
  let lines = CODE.split('\n');
  if (cur && peel < 1) lines[cur.line - 1] = lines[cur.line - 1].replace(cur.from, cur.to);
  if (ins) lines = [...lines.slice(0, 3), '    assert(invariant(m, n, v, i, k));', ...lines.slice(3)];
  const code = lines.join('\n');
  const lx = L.left, ly = 214, ls = 25, lw = 900;
  const land = cur ? S.sp(cur.cue, 0, {damping: 10, stiffness: 180}) : 0;
  const hit = (j: number) => cur && peel < 1 && cur.hit.includes(j + 1) ? S.lin(cur.cue, 8, 10 + j * 2) : 0;
  const lamps = 10, lampX = 1050, lampY = 420, lampD = 40, lampG = 4;
  const none = S.on('none') ? ez(S, 'none', 12) : 0;
  const inv = S.on('assert') ? ez(S, 'assert', 14, 10) : 0;
  return (
    <>
      <QStrip k={6} n={6} text={Q6} />
      <Listing x={lx} y={ly} w={lw} s={ls} lang="c" code={code} hl={[...SLIPS.map(sl => ({at: sl.cue, a: sl.line, b: sl.line, c: C.red, until: SLIPS[SLIPS.indexOf(sl) + 1]?.cue ?? 'assert'})), {at: 'assert', a: 4, b: 4, c: C.amber}]} />
      {cur && peel < 1 ? <Beetle x={lx + lw - 50} y={codeY(ly, ls, cur.line)} s={0.6 + 0.4 * land} o={1 - peel} r={(1 - land) * -40 + peel * 50} /> : null}
      <Lab x={lampX} y={250} s={24} c={C.dim} o={S.lin('earn', 10)}>scoreboard: one lamp per test, lit if the test catches the slip</Lab>
      {cur ? <Mono x={lampX} y={320} s={30} c={peel < 1 ? C.red : C.dim} o={1 - peel}>{cur.name}</Mono> : null}
      <div style={{position: 'absolute', left: lampX - 18, top: lampY - 18, width: lamps * (lampD + lampG) + 36 - lampG + (inv > 0 ? 62 : 0), height: lampD + 70, borderRadius: 14, border: `2px solid ${rgba(inv > 0 ? C.amber : C.slate, 0.5)}`, opacity: S.lin('earn', 10)}} />
      {Array.from({length: lamps}, (_, j) => {
        const h = hit(j);
        return (
          <div key={j} style={{position: 'absolute', left: lampX + j * (lampD + lampG), top: lampY, width: lampD, opacity: S.lin('earn', 10)}}>
            <div style={{width: lampD, height: lampD, borderRadius: lampD / 2, background: h > 0 ? rgba(C.red, 0.25 + 0.75 * h) : rgba(C.slate, 0.12), border: `2.5px solid ${h > 0 ? C.red : rgba(C.slate, 0.5)}`, boxShadow: h > 0 ? `0 0 ${16 * h}px ${rgba(C.red, 0.8)}` : undefined, boxSizing: 'border-box'}} />
            <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.dim, marginTop: 4}}>{j + 1}</div>
          </div>
        );
      })}
      {inv > 0 ? <div style={{position: 'absolute', left: lampX + lamps * (lampD + lampG) + 18, top: lampY, width: lampD, height: lampD, borderRadius: lampD / 2, background: rgba(C.amber, 0.3 + 0.7 * inv), border: `2.5px solid ${C.amber}`, boxShadow: `0 0 ${18 * inv}px ${rgba(C.amber, 0.8)}`}} /> : null}
      <Lab x={lampX + lamps * (lampD + lampG) - 120} y={lampY + 96} s={24} c={C.amber} o={inv}>invariant check</Lab>
      {cur && peel < 1 ? <Mono x={lampX} y={lampY + 96} s={28} c={cur.hit.length ? C.red : C.dim}>{`caught by ${cur.hit.length === 0 ? 'none' : cur.hit.length}`}</Mono> : null}
      <div style={{position: 'absolute', left: lampX, top: lampY + 150, opacity: none * (1 - inv * 0.3)}}>
        <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, border: `2px solid ${rgba(C.dim, 0.6)}`, borderRadius: 10, padding: '4px 14px'}}>meets the postcondition</span>
      </div>
      <Rows x={lampX} y={lampY + 194} w={760} s={26} gap={8} rows={[
        {at: 'none', d: 30, t: <>the task only asks for {m('≤ v')} on the left; the invariant says {m('< v')}</>, c: C.slate},
        {at: 'assert', t: <>an assertion of the invariant at the top of the loop sees it</>, c: C.amber},
      ]} />
      <Takeaway at="tk">Tests check the promise; only an assertion inside the loop checks the invariant.</Takeaway>
      <Clip ticks={[1, 1, 1, 1]} />
    </>
  );
};

// ================================================================ S0704 P6-W3: random runs (zoomBlur)
export const S0704: React.FC = () => {
  const S = useS();
  const t0 = S.at('twenty'), t1 = S.at('every');
  const racing = S.f >= t0 && S.f < t1;
  const stop = S.f >= t1;
  const prog = clamp01((S.f - t0) / Math.max(1, t1 - t0));
  const runNo = stop ? RANDOM.runs : Math.floor(RANDOM.runs * prog);
  const amt = racing ? 34 * Math.min(1, (S.f - t0) / 20) * Math.min(1, (t1 - S.f) / 8) : 0;
  const PX = {x: 260, y: 250, w: 1200, h: 560};
  const rows: string[] = [];
  for (let r = 0; r < 13; r++) {
    const seed = Math.floor(S.f / 1) * 13 + r;
    const len = 3 + Math.floor(rnd(seed + 'l') * 10);
    const vals = Array.from({length: len}, (_, j) => Math.floor(rnd(seed + 'v' + j) * 19) - 9);
    const mm = Math.floor(rnd(seed + 'm') * 3), v = Math.floor(rnd(seed + 'x') * 11) - 5;
    rows.push(`run ${String(Math.max(1, runNo - 12 + r)).padStart(5)}  m=${mm} n=${len - 1}  v=${String(v).padStart(2)}  [${vals.join(' ')}]  ok`);
  }
  return (
    <>
      <QStrip k={6} n={6} text={Q6} />
      <div style={{position: 'absolute', left: PX.x, top: PX.y, width: PX.w, height: PX.h, borderRadius: 16, background: '#060a14', border: `2px solid ${rgba(C.teal, 0.45)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', color: C.text}} />
      <Mono x={PX.x + 26} y={PX.y + 18} s={26} c="#cfe8d6" weight={500} o={S.lin('hand', 10)}>$ ./partition --random 20000</Mono>
      <Fx x={PX.x + 10} y={PX.y + 64} w={PX.w - 20} h={PX.h - 140} on={racing && amt > 0.5} o={racing ? 1 : 0} effects={[zoomBlur({amount: amt, center: [0.5, 0.5], samples: 24})]}>
        {rows.map((r, j) => <div key={j} style={{position: 'absolute', left: 16, top: j * 32, fontFamily: MONO, fontSize: 24, color: rgba(C.teal, 0.85), whiteSpace: 'pre'}}>{r}</div>)}
      </Fx>
      {stop ? <Mono x={PX.x + 26} y={PX.y + 90} s={34} c={C.green}>{`partition: ${RANDOM.checks} checks passed`}</Mono> : null}
      {stop ? <Lab x={PX.x + 26} y={PX.y + 150} s={26} c={C.dim} w={1100} weight={600}>each run: the whole postcondition, the invariant at the top of every pass, and the variant's drop</Lab> : null}
      <div style={{position: 'absolute', left: PX.x + PX.w - 320, top: PX.y + PX.h - 64, width: 300, textAlign: 'right', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.gold, opacity: S.on('twenty') ? 1 : 0}}>{`run ${runNo.toLocaleString('en-US')}`}</div>
      <Lab x={PX.x} y={PX.y + PX.h + 20} s={26} c={C.dim} o={S.on('twenty') ? 1 : 0}>20,000 random arrays of up to 12 values, random m, n and v</Lab>
      <Clip ticks={[1, 1, 1, 1]} />
    </>
  );
};

// ================================================================ S0801 Recap: captions settle left
const CAPS: {cue: string; k: string; t: string; more?: {cue: string; t: string}}[] = [
  {cue: 'a', k: 'pre and post', t: 'say what it needs and what it promises'},
  {cue: 'b', k: 'the loop', t: 'start with both known regions empty'},
  {cue: 'c', k: 'every pass', t: 'look at one more cell; swap it left if it is smaller than v'},
  {cue: 'd', k: 'the exit', t: 'nothing left: the invariant gives the answer', more: {cue: 'e', t: '; values kept'}},
  {cue: 'f', k: 'it stops', t: 'count down what is left'},
  {cue: 'g', k: 'tests', t: 'test what you typed'},
];
export const S0801: React.FC = () => {
  const S = useS();
  const G = geo(600, 470, 80, 16, 26, 20);
  const keys: KeySpec[] = RUN.arr.map((x, j) => ({v: x.v, pos: j, t: j <= RUN.i ? 1 : 0, a: j > RUN.i ? 1 : 0}));
  return (
    <>
      <Floor G={G} n={8} />
      <Keys G={G} keys={keys} />
      <VLine G={G} n={8} v={4} />
      {CAPS.map((c, j) => {
        if (!S.on(c.cue)) return null;
        const p = ez(S, c.cue, 24);
        const more = c.more && S.on(c.more.cue) ? S.lin(c.more.cue, 12) : 0;
        return (
          <div key={j} style={{position: 'absolute', left: lerp(900, 200, p), top: 548 + j * 60, opacity: clamp01(p * 1.5), display: 'flex', alignItems: 'baseline', gap: 18, whiteSpace: 'nowrap', color: C.text}}>
            <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 1.5, textTransform: 'uppercase', color: C.copper, width: 200, textAlign: 'right'}}>{c.k}</span>
            <span style={{fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text}}>{c.t}<span style={{opacity: more, color: C.slate}}>{c.more?.t}</span></span>
          </div>
        );
      })}
      <Clip ticks={[1, 1, 1, 1]} />
    </>
  );
};
