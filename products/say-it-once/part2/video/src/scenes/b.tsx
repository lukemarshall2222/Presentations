// One function, any monad: the four-lookup function written once; the plug socket; Option, then Except.
import React from 'react';
import {C, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, leanGeom, Info} from '../lean';
import {Lab} from '../motifs';
import {PlugSocket} from '../socket';
import {Thread, ValChip, SpanBox, typed, lerp, smooth, cl01, mix, NEVER} from '../world';
import {FTFS, SLOW, FAST, EVAL_SLOW_OPT, EVAL_FAST_OPT, R_SLOW_OPT, R_FAST_OPT, EVAL_SLOW_EXC, EVAL_FAST_EXC, R_SLOW_EXC, R_FAST_EXC} from '../code';

// ------------------------------------------------------------------ shared layout for S0201 to S0203
const CD = {x: 100, y: 236, s: 26};
const FL = FTFS.split('\n');
const CW = Math.round(Math.max(...FL.map(l => l.length)) * CD.s * 0.6 + 2 * CD.s * 0.8 + 8);
const G = leanGeom(CD.x, CD.y, CD.s);
const M1 = FL[0].indexOf('[Monad m]') + 7, M2 = FL[1].indexOf(': m') + 2;
const LK = FL[0].indexOf('lookup');
const SOCK = {x: 1440, y: 400, s: 1};
const OFF: [number, number] = [1990, 400];
const BINDC = FL[2].indexOf('>>=');
const SLOWN = ['Three-toed sloth', 'Slow loris'];
const FASTN = ['Peregrine falcon', 'Saker falcon', 'Golden eagle', 'Gray-headed albatross', 'Spur-winged goose', 'Swift', "Anna's hummingbird"];
const CS = 22;
const chipW = (t: string) => t.length * CS * 0.6 + 2 * CS * 0.42 + 4;
const rowX = (names: string[], x0: number, gap = 14) => { const out: number[] = []; let x = x0; for (const n of names) { const w = chipW(n); out.push(x + w / 2); x += w + gap; } return out; };
const R1 = {y: 640, x: rowX(SLOWN, 170)}, R2 = {y: 790, x: rowX(FASTN, 170)};
const SLOT2 = R1.x[1] + chipW(SLOWN[1]) / 2 + 14 + 60;

/** The m thread: a teal box round each m, joined by a thread that runs in the gap between lines 1 and 2, then out to a
    teal tag in the empty part of line 2 that names the monad. */
const TAGX = G.col(FL[1].length + 3);
const MThread: React.FC<{p: number; name: string; name2?: string; t2?: number}> = ({p, name, name2, t2 = 0}) => {
  const x1 = G.col(M1) + G.cw / 2, x2 = G.col(M2) + G.cw / 2;
  const gy = G.line(2), ty = G.mid(2), r = 8;
  const k = cl01(t2);
  const shown = k < 0.5 ? name : (name2 ?? name);
  const d = `M${x2},${G.line(2) + 4} L${x2},${gy + r} Q${x2},${gy} ${x2 + r},${gy} L${TAGX - 40},${gy} Q${TAGX - 30},${gy} ${TAGX - 30},${gy + r} L${TAGX - 30},${ty - r} Q${TAGX - 30},${ty} ${TAGX - 20},${ty} L${TAGX - 4},${ty}`;
  const len = (TAGX - x2) + (ty - gy) + 40;
  const col = name2 ? mix('#5ec4b6', '#9cf0e3', Math.sin(Math.PI * k)) : C.teal;
  const bx = (c: number, n: number) => ({x: G.col(c) - 3, y: G.line(n) + 3, w: G.cw + 6, h: G.lh - 6});
  const b1 = bx(M1, 1), b2 = bx(M2, 2);
  if (p <= 0) return null;
  return (<>
    <Svg>
      {[b1, b2].map((b, i) => <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} rx={6} fill={rgba(C.teal, 0.16)} stroke={col} strokeWidth={2.5} opacity={cl01(p * 3)} />)}
      <path d={d} fill="none" stroke={col} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} />
      <line x1={x1} y1={gy} x2={x1} y2={b1.y + b1.h} stroke={col} strokeWidth={3} opacity={cl01(p * 3)} />
      {k > 0 && k < 1 ? <circle cx={lerp(x2, TAGX, k)} cy={gy} r={7} fill="#c9fff6" opacity={Math.sin(Math.PI * k)} /> : null}
    </Svg>
    {p >= 0.95 ? <div style={{position: 'absolute', left: TAGX, top: ty, transform: `translateY(-50%) perspective(400px) rotateX(${k > 0 && k < 1 ? Math.sin(k * Math.PI) * 80 : 0}deg)`}}>
      <span style={{fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, fontSize: 24, color: C.teal, background: '#13201f', border: `2.5px solid ${rgba(C.teal, 0.85)}`, borderRadius: 9, padding: '2px 10px', whiteSpace: 'pre'}}>{shown}</span>
    </div> : null}
  </>);
};
/** The dashed lead from the lookup parameter, over the top of the card and down to the socket. */
const Lead: React.FC<{p?: number}> = ({p = 1}) => {
  if (p <= 0) return null;
  const x0 = G.col(LK + 3), y0 = G.line(1) + 2, yT = CD.y - 22, xs = CD.x + CW + 24, r = 14;
  const d = `M${x0},${y0} L${x0},${yT + r} Q${x0},${yT} ${x0 + r},${yT} L${xs - r},${yT} Q${xs},${yT} ${xs},${yT + r} L${xs},${SOCK.y - r} Q${xs},${SOCK.y} ${xs + r},${SOCK.y} L${SOCK.x - 64 * SOCK.s - 4},${SOCK.y}`;
  const len = (xs - x0) + (SOCK.y - yT) + (y0 - yT) + 40;
  return <Svg><path d={d} fill="none" stroke={C.blue} strokeWidth={3} strokeDasharray="9 8" strokeDashoffset={0} opacity={0.8}
    style={{clipPath: `inset(0 ${100 - 100 * cl01(p)}% 0 0)`}} />{void len}</Svg>;
};

// ------------------------------------------------------------------ S0201 First, third, fifth and seventh, once
export const S0201: React.FC = () => {
  const S = useS();
  const t0 = S.at('code');
  const th = S.on('every') ? S.ease('every', 26) : 0;
  const lk = S.on('lookup') ? S.ease('lookup', 16) : 0;
  const there = S.on('there') ? S.ease('there', 18) : 0;
  const hl = [{at: 'each', a: 3, b: 6, c: C.blue, until: 'last'}, {at: 'last', a: 7, b: 7, c: C.blue, until: 'there'}];
  const mbox = {x: G.col(FL[0].indexOf('[Monad m]')) - 4, y: G.line(1) + 2, w: 9 * G.cw + 8, h: G.lh - 4};
  return (<>
    <H at="code">Once, for every monad</H>
    <LeanCard x={CD.x} y={CD.y} s={CD.s} w={CW} lines={typed(FL, t0, 5)} hl={hl}
      marks={[{at: 'lookup', line: 1, a: LK, b: LK + 6, c: C.blue}]} />
    <MThread p={th} name="m" />
    {/* the socket for the lookup, with a dashed lead from the parameter */}
    <Lead p={lk} />
    <PlugSocket x={SOCK.x} y={SOCK.y} s={SOCK.s} at="lookup" name="lookup" label="how this monad looks things up" labelW={280} labelPos="above" />
    {/* bind and pure, each with a faint line back to [Monad m] */}
    <Svg>
      {there > 0 ? <rect x={mbox.x} y={mbox.y} width={mbox.w} height={mbox.h} rx={8} fill={rgba(C.teal, 0.12 * there)} stroke={C.teal} strokeWidth={2.5} opacity={there} /> : null}
      {[3, 4, 5, 6, 7].map((n, i) => {
        const a = n === 7 ? 2 : BINDC, b = n === 7 ? 6 : BINDC + 3;
        const p = S.on('there', i * 4) ? S.ease('there', 18, i * 4) : 0;
        if (p <= 0) return null;
        // up into the gap above its line, left to a bus in the card's margin, up to the top padding, across to [Monad m]
        const bx = (G.col(a) + G.col(b)) / 2, gy = G.line(n), bus = CD.x + 12, top = G.line(1) - 5, mx = mbox.x + mbox.w / 2, r = 5;
        const d = `M${bx},${gy + 3} L${bx},${gy} L${bus + r},${gy} Q${bus},${gy} ${bus},${gy - r} L${bus},${top + r} Q${bus},${top} ${bus + r},${top} L${mx},${top} L${mx},${mbox.y}`;
        const len = (bx - bus) + (gy - top) + (mx - bus) + 20;
        return (
          <g key={n}>
            <SpanBox g={G} n={n} a={a} b={b} c={C.blue} o={p} />
            <path d={d} fill="none" stroke={C.blue} strokeWidth={2} opacity={0.55 * p} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} strokeLinejoin="round" />
          </g>
        );
      })}
    </Svg>
  </>);
};

// ------------------------------------------------------------------ the two lists as chips (S0202, S0203)
const Rows: React.FC<{lift1: number[]; lift2: number[]; dark?: number; tuple?: number; rowsO?: number; hl1?: number; hl2?: number; miss?: number}> =
  ({lift1, lift2, tuple = 0, rowsO = 1, hl1 = 0, hl2 = 0, miss = 0}) => (<>
    <Lab x={170} y={R1.y - 80} s={24} mono c={mix('#a3a9b6', '#f3efe6', hl1)} o={rowsO}>slowMammals</Lab>
    <Lab x={170} y={R2.y - 80} s={24} mono c={mix('#a3a9b6', '#f3efe6', hl2)} o={rowsO}>fastBirds</Lab>
    {SLOWN.map((n, i) => <React.Fragment key={n}>
      <ValChip x={R1.x[i]} y={R1.y - 26 * lift1[i]} t={n} s={CS} o={rowsO} lit={lift1[i]} />
      <Lab x={R1.x[i] - 20} w={40} center y={R1.y + 26} s={20} mono c={C.dim} o={rowsO}>{i}</Lab>
    </React.Fragment>)}
    {/* index 2 of the slow mammals: nothing there */}
    <div style={{position: 'absolute', left: SLOT2 - 54, top: R1.y - 22, width: 108, height: 44, borderRadius: 10, border: `2.5px dashed ${mix('#5b6270', '#9aa3b5', miss)}`,
      background: rgba(C.slate, 0.12 * miss), opacity: rowsO, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'JetBrains Mono, monospace', fontSize: 22, color: C.slate}}>{miss > 0 ? '?' : ''}</div>
    <Lab x={SLOT2 - 20} w={40} center y={R1.y + 26} s={20} mono c={C.dim} o={rowsO}>2</Lab>
    {FASTN.map((n, i) => {
      const k = [0, 2, 4, 6].indexOf(i);
      const tt = k >= 0 ? smooth(cl01(tuple * 1.2 - k * 0.07)) : 0;
      return <React.Fragment key={n}>
        <ValChip x={R2.x[i]} y={R2.y - 30 * lift2[i] + tt * 150} t={n} s={CS} o={rowsO * (1 - tt)} lit={lift2[i]} />
        <Lab x={R2.x[i] - 20} w={40} center y={R2.y + 26} s={20} mono c={k >= 0 && lift2[i] > 0 ? C.gold : C.dim} o={rowsO}>{i}</Lab>
      </React.Fragment>;
    })}
  </>);

const lift = (S: ReturnType<typeof useS>, k: string | number, d = 0) => (S.on(k, d) ? S.ease(k, 12, d) : 0);

// ------------------------------------------------------------------ S0202 With Option
export const S0202: React.FC = () => {
  const S = useS();
  const rowsIn = S.on('lists') ? S.ease('lists', 16) : 0;
  const slowRun = S.on('slow');
  const l1 = [lift(S, 'slow', 0), 0];
  const miss = S.on('slow', 16) ? S.ease('slow', 10, 16) : 0;
  const l2 = [lift(S, 'b1'), 0, lift(S, 'b2'), 0, lift(S, 'b3'), 0, lift(S, 'b3', 12)];
  const tuple = S.on('b3', 24) ? S.lin('b3', 20, 24) : 0;
  const plugged = S.on('opt', 24);
  const dark = slowRun ? S.at('slow', 22) : NEVER;
  const lines = FL.map((t, i) => (i >= 4 ? {t, dim: dark} : t));
  const hl = [{at: 'slow', a: 3, b: 3, c: C.gold, until: S.at('slow', 16)}, {at: S.at('slow', 16), a: 4, b: 4, c: C.slate, until: 'fast'}];
  return (<>
    <H at="lists">With Option</H>
    <LeanCard x={CD.x} y={CD.y} s={CD.s} w={CW} lines={S.on('fast') ? FL : lines} hl={hl} />
    <MThread p={1} name="m" name2="Option" t2={S.on('opt', 14) ? S.ease('opt', 20, 14) : 0} />
    <Lead />
    <PlugSocket x={SOCK.x} y={SOCK.y} s={SOCK.s} name="lookup" label="how this monad looks things up" labelW={280} labelPos="above"
      plugs={[{name: 'fun xs i => xs[i]?', tag: 'Option', park: OFF, show: ['opt', -2], in: 'opt', dur: 26}]} />
    <div style={{opacity: rowsIn}}>
      <Rows lift1={l1} lift2={l2} tuple={tuple} hl1={S.on('slowl') ? S.ease('slowl', 10) * (1 - (S.on('fastl') ? S.ease('fastl', 10) : 0)) : 0} hl2={S.on('fastl') ? S.ease('fastl', 10) : 0} miss={miss} />
    </div>
    <Info x={760} y={590} w={860} s={22} at={S.at('slow', 26)} lines={[EVAL_SLOW_OPT, R_SLOW_OPT]} />
    <Info x={100} y={862} w={1180} s={22} at={S.at('b3', 36)} lines={[EVAL_FAST_OPT, R_FAST_OPT]} />
    {void plugged}
  </>);
};

// ------------------------------------------------------------------ S0203 With Except
export const S0203: React.FC = () => {
  const S = useS();
  const run = S.on('why');
  const l1 = [lift(S, 'why', 0), 0];
  const miss = S.on('why', 16) ? S.ease('why', 10, 16) : 0;
  // the rose card is handed down the remaining lines
  const hand = S.on('why', 20) ? S.ease('why', 36, 20) : 0;
  const cardY = lerp(G.mid(4), G.mid(7), hand);
  const fast = S.on('fast');
  const l2 = fast ? [lift(S, 'fast'), 0, lift(S, 'fast', 6), 0, lift(S, 'fast', 12), 0, lift(S, 'fast', 18)] : [0, 0, 0, 0, 0, 0, 0];
  const tuple = S.on('fast', 28) ? S.lin('fast', 20, 28) : 0;
  const hl = [{at: 'why', a: 3, b: 3, c: C.gold, until: S.at('why', 16)}, {at: S.at('why', 16), a: 4, b: 7, c: C.red, until: 'fast'}];
  return (<>
    <H at="swap">With Except</H>
    <LeanCard x={CD.x} y={CD.y} s={CD.s} w={CW} lines={FL} hl={hl} />
    <MThread p={1} name="Option" name2="Except String" t2={S.on('swap', 30) ? S.ease('swap', 22, 30) : 0} />
    <Lead />
    <PlugSocket x={SOCK.x} y={SOCK.y} s={SOCK.s} name="lookup" label="how this monad looks things up" labelW={280} labelPos="above"
      plugs={[{name: 'fun xs i => xs[i]?', tag: 'Option', park: OFF, in: -100, out: 'swap', dur: 22},
              {name: 'getOrExcept', tag: 'Except String', park: OFF, show: ['swap', 18], in: ['swap', 18], dur: 24}]} />
    <Rows lift1={l1} lift2={l2} tuple={tuple} miss={miss} />
    {run && hand < 1.01 ? (
      <div style={{position: 'absolute', left: 720, top: cardY, transform: 'translateY(-50%)', opacity: S.on('slow', 10) ? 1 - S.ease('slow', 10, 10) : Math.min(1, hand * 4),
        fontFamily: 'JetBrains Mono, monospace', fontSize: 22, fontWeight: 700, color: C.text, background: rgba(C.red, 0.16), border: `2.5px solid ${C.red}`, borderRadius: 10, padding: '6px 14px',
        boxShadow: '0 10px 24px rgba(0,0,0,0.5)', whiteSpace: 'pre'}}>Index 2 not found (maximum is 1)</div>
    ) : null}
    <Info x={760} y={590} w={980} s={22} at="slow" lines={[EVAL_SLOW_EXC, R_SLOW_EXC]} />
    <Info x={100} y={862} w={1220} s={22} at={S.at('fast', 40)} lines={[EVAL_FAST_EXC, R_FAST_EXC]} />
  </>);
};
void SLOW; void FAST; void interpolate; void CL;
