// Chapter 4 (first half): Toolkit C (the workpiece carrier), P4-Q1, P4-W1 (return chute), P4-W2 (assembly cell;
// radialProgressivePixelate: the copies that never come into focus).
import React from 'react';
import {radialProgressivePixelate} from '@remotion/effects/radial-progressive-pixelate';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {Fx} from '../fx';
import {QScene, QStrip, Banner, Toolkit, Listing, Pane, paneLines, Illus, Lab, Why, Wrong, q, md, ez, lin, clamp01, lerp, typeIn} from '../motifs';
import {V, LST} from '../values';

export const STRIP4 = [md('`whilestat` and `repeatstat`: the while-do and repeat-until loops as functions'), 'Two imperative programs from these constructs, as pseudocode and in ML'];

// ================================================================ the workpiece carrier and its stations
/** A machined plate with two seats engraved x and y. a, b: what sits in the seats (null: empty). */
export const Carrier: React.FC<{x: number; y: number; a?: React.ReactNode; b?: React.ReactNode; o?: number; s?: number; tag?: React.ReactNode; hi?: string}> = ({x, y, a, b, o = 1, s = 1, tag, hi}) => (
  o <= 0 ? null :
  <div style={{position: 'absolute', left: x - 70, top: y - 42, width: 140, height: 84, opacity: o, transform: `scale(${s})`}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: 'linear-gradient(180deg,#c9d3df,#7d8ca0)', border: `2px solid ${hi || '#56657a'}`, boxShadow: '0 8px 18px rgba(0,0,0,0.45)'}} />
    {[a, b].map((v, i) => (
      <div key={i} style={{position: 'absolute', left: 14 + i * 64, top: 8, width: 48, height: 48, borderRadius: 24, background: '#1b2433', boxShadow: 'inset 0 3px 6px rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 800, color: C.text}}>{v}</div>
    ))}
    {['x', 'y'].map((n, i) => <div key={n} style={{position: 'absolute', left: 14 + i * 64, top: 58, width: 48, textAlign: 'center', fontFamily: MONO, fontSize: 17, fontWeight: 800, color: '#2a3442'}}>{n}</div>)}
    {tag ? <div style={{position: 'absolute', left: -80, top: 92, width: 300, textAlign: 'center', fontFamily: MONO, fontSize: 18, fontWeight: 700, color: C.steelL, whiteSpace: 'nowrap'}}>{tag}</div> : null}
  </div>
);
const Station: React.FC<{x: number; y: number; w: number; h?: number; t: React.ReactNode; o?: number; lit?: boolean; s?: number}> = ({x, y, w, h = 92, t, o = 1, lit, s = 19}) => (
  o <= 0 ? null :
  <div style={{position: 'absolute', left: x, top: y - h / 2, width: w, height: h, opacity: o, borderRadius: 10, background: 'linear-gradient(180deg,#4a596c,#2a3442)', border: `2px solid ${lit ? C.gold : rgba(C.steel, 0.6)}`, boxShadow: '0 10px 24px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: lit ? C.gold : C.steelL, whiteSpace: 'nowrap'}}>{t}</div>
);
const Rail: React.FC<{d: string; o?: number; c?: string}> = ({d, o = 1, c}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} opacity={o}>
    <path d={d} fill="none" stroke={c || '#3b4757'} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={rgba(C.steel, 0.5)} strokeWidth={2} strokeDasharray="10 12" />
  </svg>
);

// ================================================================ S0401 Toolkit C
export const S0401: React.FC = () => {
  const S = useS();
  const rows = [
    {at: 0, d: 14, k: 'A state is a tuple', t: md('of the variables\' values. With `x` and `y` holding 1 and 2, the state is `(1, 2)`.')},
    {at: 'expr', k: 'An expression is a function from states to values:', t: md('`x + y` is `fn (x, y) => x + y`.')},
    {at: 'stmt', k: 'A statement is a tuple transformer,', t: 'a function from states to states.'},
    {at: 'seq', k: 'Control flow is higher-order:', t: md('`seq` composes, `ifstat` chooses.')},
    {at: 'noref', k: 'No references, no ML loops:', t: md('the point is to encode an imperative program as functions, not to imitate it with ML\'s own `ref` and `while`.')},
  ];
  const code = LST.assignx + '\n\n' + LST.seq_ifstat;
  const show = (i: number) => i < 2 ? lin(S, 'stmt', 24, 8) : i === 2 ? 0 : i === 3 ? lin(S, 'seq', 20) : lin(S, 'runs', 20, -70);
  const devO = lin(S, 0, 14, 20);
  // tier 1: assignx
  const Y1 = 300, g = ez(S, 'gives', 50);
  const c1x = lerp(1200, 1770, g);
  const st1 = lin(S, 'stmt', 12);
  // tier 2: seq, two stations bolted together
  const Y2 = 520, bolt = ez(S, 'seq', 18);
  const c2 = ez(S, 'seq', 56, 24);
  const c2x = lerp(1200, 1770, c2);
  const tag2 = c2x < 1420 ? 'state' : c2x < 1600 ? 'stmt1 state' : 'stmt2 (stmt1 state)';
  // tier 3: ifstat, a two-way gate
  const Y3 = 760, GX = 1390;
  const r0 = S.at('runs', -24);
  const a3 = clamp01((S.f - r0) / 18);            // to the gate
  const read = S.f >= r0 + 24;
  const b3 = clamp01((S.f - r0 - 34) / 46);       // down the chosen branch
  const c3x = b3 > 0 ? lerp(GX, 1780, b3) : lerp(1200, GX, a3);
  const c3y = b3 > 0 ? (c3x < 1500 ? lerp(Y3, Y3 - 80, (c3x - GX) / 110) : Y3 - 80) : Y3;
  const t3 = lin(S, 'runs', 12, -60);
  return (
    <>
      <Toolkit title="Programs as functions on states" rows={rows} w={1000} s={26} />
      <Listing x={100} y={610} w={1000} s={20} code={code} show={show} o={lin(S, 'stmt', 10)} />
      {/* tier 1 */}
      <Rail d={`M1170,${Y1} L1800,${Y1}`} o={devO} />
      <Carrier x={c1x} y={Y1} a={c1x > 1480 ? 3 : 1} b={2} o={devO} hi={c1x > 1480 && S.on('gives') ? C.gold : undefined} />
      <Station x={1290} y={Y1} w={380} t="assignx (fn (x,y) => x + y)" o={st1} lit={g > 0.3 && g < 0.7} />
      <Lab x={1170} y={Y1 - 92} s={20} c={C.dim} o={st1}>a statement: one station</Lab>
      {/* tier 2 */}
      <Rail d={`M1170,${Y2} L1800,${Y2}`} o={bolt} />
      <Carrier x={c2x} y={Y2} o={c2 > 0 ? 1 : 0} tag={tag2} />
      <Station x={lerp(1250, 1330, bolt)} y={Y2} w={170} t="stmt1" o={bolt} lit={c2x > 1330 && c2x < 1500} />
      <Station x={lerp(1590, 1500, bolt)} y={Y2} w={170} t="stmt2" o={bolt} lit={c2x > 1500 && c2x < 1670} />
      {bolt > 0.9 ? [0, 1].map(i => <div key={i} style={{position: 'absolute', left: 1493, top: Y2 - 30 + i * 46, width: 14, height: 14, borderRadius: 7, background: C.steelL, border: '2px solid #2a3442'}} />) : null}
      <Lab x={1170} y={Y2 - 92} s={20} c={C.dim} o={bolt}>seq: bolted end to end</Lab>
      {/* tier 3 */}
      <Rail d={`M1170,${Y3} L${GX},${Y3} L${GX + 110},${Y3 - 80} L1800,${Y3 - 80}`} o={t3} c={read ? '#4a5a44' : undefined} />
      <Rail d={`M${GX},${Y3} L${GX + 110},${Y3 + 80} L1800,${Y3 + 80}`} o={t3 * (read ? 0.4 : 1)} />
      <Station x={1560} y={Y3 - 80} w={170} h={76} t="stmt1" o={t3} lit={b3 > 0.3 && b3 < 0.8} />
      <Station x={1560} y={Y3 + 80} w={170} h={76} t="stmt2" o={t3 * (read ? 0.4 : 1)} />
      {t3 > 0 ? <div style={{position: 'absolute', left: GX - 46, top: Y3 - 150, width: 92, height: 56, opacity: t3, borderRadius: 10, background: '#1b2738', border: `2px solid ${read ? C.green : C.steel}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800}}>
        <div style={{fontSize: 18, color: C.dim}}>test</div>
        <div style={{fontSize: 18, color: read ? C.green : C.dim}}>{read ? 'true' : '·'}</div>
      </div> : null}
      {t3 > 0 ? <div style={{position: 'absolute', left: GX - 2, top: Y3 - 94, width: 4, height: 50, opacity: t3, background: rgba(C.steel, 0.7)}} /> : null}
      <Carrier x={c3x} y={c3y} o={S.on('runs', -24) ? 1 : 0} s={0.8} />
      <Lab x={1170} y={Y3 - 150} s={20} c={C.dim} o={t3}>ifstat:</Lab>
      <Illus x={1170} y={906} o={devO} t="workpiece carrier: illustration" />
    </>
  );
};

// ================================================================ S0402 P4-Q1
export const S0402: React.FC = () => (
  <QScene k={4} card={1} cards={2} y={240} s={52} text={q('Define `whilestat` and `repeatstat`, which simulate the `while`-`do` and `repeat`-`until` statements.')} />
);

// ================================================================ S0403 P4-W1: round again on the new state
/** Where the carrier is in a while layout at frame f: fed in under the station to the gate (arriving at t0), n loops of
    chute + station between t0 and t1, then out past the gate. */
const whileAt = (f: number, t0: number, t1: number, n: number, X0: number, GX: number, XE: number, Y: number) => {
  const FY = Y + 110, LP = (t1 - t0) / n;
  let x = X0 - 60, y = FY, passes = 0, gate: 'true' | 'false' | null = null;
  if (f < t0) {
    const v = clamp01((f - (t0 - 30)) / 30);
    if (v < 0.7) { x = lerp(X0 - 60, GX - 40, v / 0.7); y = FY; } else { const w = (v - 0.7) / 0.3; x = lerp(GX - 40, GX, w); y = lerp(FY, Y, w); }
  } else if (f < t1) {
    const k = Math.floor((f - t0) / LP), u = ((f - t0) - k * LP) / LP;
    if (u < 0.5) { const th = Math.PI * u / 0.5, r = (GX - X0) / 2; x = (X0 + GX) / 2 + r * Math.cos(th); y = Y - r * 0.55 * Math.sin(th); gate = 'true'; }
    else { x = lerp(X0, GX, (u - 0.5) / 0.5); y = Y; }
    passes = k + (u >= 0.75 ? 1 : 0);
  } else {
    passes = n; const u = clamp01((f - t1) / 24); x = lerp(GX, XE, u); y = Y; gate = 'false';
  }
  return {x, y, passes, gate};
};
export const S0403: React.FC = () => {
  const S = useS();
  const show = typeIn(S, LST.whilestat, 18, 66);
  // the while layout: a body station, a test gate at its exit, a return chute back to the entrance. The carrier is
  // fed in under the station to the gate, so the test is read before the body ever runs (a while may run it zero times).
  const Y = 380, X0 = 1270, SX = 1340, SW = 150, GX = 1580, XE = 1800;
  const r0 = S.at('round'), a0 = S.at('ans');
  const n = Math.max(1, Math.round((a0 - r0) / 60));
  const w1 = whileAt(S.f, r0, a0, n, X0, GX, XE, Y);
  const cx = w1.x, cy = w1.y, passes = w1.passes, gate = w1.gate;
  // the repeat layout, below: the body station first, then the same while layout
  const rp = ez(S, 'rep', 20);
  const Y2 = 720, R1 = 1210, X0r = 1410, R2X = 1450, RGX = 1650;
  const q0 = S.at('rep', 24), q1 = q0 + 80;               // through the first station, then fed to the gate
  const w2 = whileAt(S.f, q1, q1 + 70, 1, X0r, RGX, XE, Y2);
  const pre = clamp01((S.f - q0) / 50);
  const qx = S.f < q1 - 30 ? lerp(1160, X0r - 60, clamp01(pre / 0.75)) : w2.x;
  const qy = S.f < q1 - 30 ? lerp(Y2, Y2 + 110, clamp01((pre - 0.75) / 0.25)) : w2.y;
  const rgate = w2.gate;
  const rr = S.on('rep', 24) ? 1 : 0;
  const once = pre > 0.6;
  const chute = (x0: number, x1: number, y: number) => `M${x1},${y} A${(x1 - x0) / 2},${(x1 - x0) / 2 * 0.55} 0 0 0 ${x0},${y}`;
  const devO = lin(S, 0, 14, 30);
  return (
    <>
      <QStrip k={4} card={1} cards={2} text={STRIP4[0]} shrink />
      <Listing x={100} y={206} w={1100} s={21} code={LST.whilestat} show={show} />
      <Pane x={100} y={344} w={1100} s={21} lines={paneLines(LST.pane_while, [70, 80])} />
      <Why x={100} y={484} w={1060} s={24} lines={[
        {at: 'round', t: <><b>while:</b> if the test holds of the state, run the body and loop on the new state; otherwise the state is the result.</>},
        {at: 'rep', t: md('`repeat S until E` is `S; while not E do S`: the body runs at least once, and the loop stops when the test becomes true.')},
        {at: 'rep', d: 60, t: md('Checked: `repeatstat` with a test already true still runs its body once: `(0, 0)` becomes `' + `(${V.p4.repeatOnce.join(', ')})` + '`.')},
        {at: 'rep', d: 90, t: md('Checked: `whilestat` with a false test runs the body zero times.')},
      ]} />
      {/* the while layout */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} opacity={devO}>
        <path d={`M${X0},${Y} L${XE + 10},${Y}`} stroke="#3b4757" strokeWidth={16} strokeLinecap="round" />
        <path d={`M${X0 - 70},${Y + 110} L${GX - 40},${Y + 110} L${GX},${Y}`} fill="none" stroke="#2c3644" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
        <path d={chute(X0, GX, Y)} fill="none" stroke={gate === 'true' ? C.gold : '#3b4757'} strokeWidth={14} strokeLinecap="round" />
        <path d={chute(X0, GX, Y)} fill="none" stroke={rgba(C.steel, 0.5)} strokeWidth={2} strokeDasharray="10 12" />
      </svg>
      <Station x={SX} y={Y} w={SW} t="stmt" o={devO} lit={cx > SX && cx < SX + SW && cy === Y} />
      <Carrier x={cx} y={cy} s={0.7} o={devO} />
      {devO > 0 ? <div style={{position: 'absolute', left: GX + 16, top: Y - 116, width: 88, height: 52, opacity: devO, borderRadius: 10, background: '#1b2738', border: `2px solid ${gate === 'true' ? C.green : gate === 'false' ? C.red : C.steel}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 17}}>
        <div style={{color: C.dim}}>test</div><div style={{color: gate === 'true' ? C.green : gate === 'false' ? C.red : C.dim}}>{gate ?? '·'}</div>
      </div> : null}
      <Lab x={1240} y={226} s={22} c={C.dim} o={devO}>whilestat test stmt</Lab>
      <Lab x={1300} y={Y + 136} s={20} c={C.dim} o={devO}>fed in to the gate first · passes <span style={{fontFamily: MONO, fontSize: 30, color: C.text, fontWeight: 800}}>{passes}</span></Lab>
      <Lab x={1440} y={Y - 118} s={20} c={C.gold} o={S.on('round', 30) && !S.on('ans', 30) ? 1 : 0}>return chute</Lab>
      <Lab x={1680} y={Y + 34} s={22} c={C.green} wt={800} o={lin(S, 'ans', 10, 30)}>the answer</Lab>
      {/* the repeat layout */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} opacity={rp}>
        <path d={`M1160,${Y2} L${X0r - 60},${Y2} L${X0r - 60},${Y2 + 110} L${RGX - 40},${Y2 + 110} L${RGX},${Y2}`} fill="none" stroke="#2c3644" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M${X0r},${Y2} L1810,${Y2}`} stroke="#3b4757" strokeWidth={16} strokeLinecap="round" />
        <path d={chute(X0r, RGX, Y2)} fill="none" stroke={rgate === 'true' ? C.gold : '#3b4757'} strokeWidth={14} strokeLinecap="round" />
      </svg>
      <Station x={R1} y={Y2} w={130} t="stmt" o={rp} lit={qx > R1 && qx < R1 + 130} />
      <Station x={R2X} y={Y2} w={130} t="stmt" o={rp} lit={qx > R2X && qx < R2X + 130 && qy === Y2} />
      <Carrier x={qx} y={qy} s={0.7} o={rr > 0 ? 1 : 0} />
      {rp > 0 ? <div style={{position: 'absolute', left: RGX + 16, top: Y2 - 116, width: 104, height: 52, opacity: rp, borderRadius: 10, background: '#1b2738', border: `2px solid ${rgate === 'true' ? C.green : rgate === 'false' ? C.red : C.steel}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 16}}>
        <div style={{color: C.dim}}>not test</div><div style={{color: rgate === 'true' ? C.green : rgate === 'false' ? C.red : C.dim}}>{rgate ?? '·'}</div>
      </div> : null}
      <Lab x={1180} y={Y2 - 160} s={22} c={C.dim} o={rp}>repeatstat stmt test = seq stmt (whilestat …)</Lab>
      <Lab x={R1 - 20} y={Y2 + 56} w={170} center s={20} c={C.gold} wt={800} o={once ? lin(S, 'rep', 10, 24 + 30) : 0}>at least once</Lab>
      {S.on('types') ? <div style={{position: 'absolute', left: 94, top: 338, width: 1112, height: 128, borderRadius: 16, border: `3px solid ${C.gold}`, opacity: lin(S, 'types', 10), boxShadow: `0 0 24px ${rgba(C.gold, 0.3)}`}} /> : null}
      <Illus x={1240} y={880} o={devO} t="return chute: illustration" />
      <Banner at="types" d={20}>A loop is a function that calls itself on the next state.</Banner>
    </>
  );
};

// ================================================================ S0404 P4-W2: building itself before it runs
/** A small drawing of the machine: body, name plate, bay (which holds the next copy). */
const Machine: React.FC<{x: number; y: number; w: number; depth: number; upto: number; pedal?: number; door?: number}> = ({x, y, w, depth, upto, pedal, door = 0}) => {
  if (depth > upto) return null;
  const h = w * 0.78, bay = w * 0.56;
  const bx = x + (w - bay) / 2, by = y + h * 0.28;
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx={w * 0.03} fill={depth % 2 ? '#3b4757' : '#4a596c'} stroke={C.steel} strokeWidth={Math.max(1, w / 160)} />
      <rect x={x + w * 0.2} y={y + h * 0.05} width={w * 0.6} height={h * 0.13} rx={w * 0.015} fill="#1b2738" />
      <text x={x + w / 2} y={y + h * 0.145} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={w * 0.045} fill={C.steelL}>whilestat test stmt</text>
      <rect x={bx} y={by} width={bay} height={bay * 0.95} fill="#0d141f" stroke={rgba(C.steel, 0.6)} strokeWidth={Math.max(1, w / 220)} />
      {/* the input door, on the left */}
      <rect x={x - w * 0.02} y={y + h * 0.55} width={w * 0.08} height={h * 0.3} fill={door > 0 ? '#0d141f' : '#2a3442'} stroke={C.steelL} strokeWidth={Math.max(1, w / 200)} />
      {pedal !== undefined ? <rect x={x - w * 0.16} y={y + h * 0.96 + pedal * w * 0.02} width={w * 0.12} height={w * 0.03} rx={3} fill={C.gold} /> : null}
      <Machine x={bx + bay * 0.08} y={by + bay * 0.12} w={bay * 0.84} depth={depth + 1} upto={upto} />
    </>
  );
};
export const S0404: React.FC = () => {
  const S = useS();
  const MX = 1320, MY = 250, MW = 490;
  // the regress: copy 1 is built from the start; on "again" the copies nest inward, one every 14 frames, until the stack runs out
  const stackF = S.at('stack', 6);
  const nowF = Math.min(S.f, stackF);
  const upto = S.on('again') ? 1 + Math.floor((nowF - S.at('again')) / 14) + 1 : S.f > 40 ? 1 : 0;
  const pix = S.on('again') ? clamp01((nowF - S.at('again')) / 70) : 0;
  const fixed = ez(S, 'param', 20);
  const oldO = 1 - fixed;
  // the redrawn cell: pedal, empty bay; on "built" a carrier presses the pedal and one copy is built
  const b0 = S.at('built', -30);
  const cx = lerp(1120, MX - 40, clamp01((S.f - b0) / 24));
  const press = clamp01((S.f - b0 - 24) / 8);
  const one = clamp01((S.f - b0 - 34) / 16);
  const devO = lin(S, 0, 14, 20);
  const h = MW * 0.78, bay = MW * 0.56;
  return (
    <>
      <QStrip k={4} card={1} cards={2} text={STRIP4[0]} />
      <Listing x={100} y={206} w={1080} s={20} code={LST.while_bad} />
      <Wrong x={110} y={282} at="never" s={25} size={52} reason="never stops: it builds itself before it sees a state" />
      <Why x={100} y={370} w={1060} s={24} lines={[
        {at: 'never', d: 50, t: 'ML is call-by-value: it evaluates the argument before it calls the function.'},
        {at: 'again', t: md('The argument `seq stmt (whilestat test stmt)` contains `whilestat test stmt` again, which needs the same argument again, and so on.')},
        {at: 'stack', t: 'It builds itself forever, before it sees a single state, until the stack overflows (checked).'},
      ]} />
      <Lab x={100} y={622} s={24} c={C.dim} o={lin(S, 'param', 10)}>Fix: one more argument delays the recursion until a state arrives:</Lab>
      <Listing x={100} y={662} w={1080} s={20} code={LST.while_fix} show={i => lin(S, 'param', 30, 8) + 0 * i} o={lin(S, 'param', 8)} />
      <Why x={100} y={746} w={1060} s={24} lines={[
        {at: 'built', t: md('Now `whilestat test stmt` is a function still waiting for `x`, so nothing runs early.')},
        {at: 'built', d: 30, t: md(`Checked: it counts \`(${V.p4.fixFrom.join(', ')})\` down to \`(${V.p4.fixTo.join(', ')})\`.`)},
      ]} />
      {/* the assembly cell, old: the copies nest inward, pixelated toward the centre */}
      {oldO > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: oldO * devO}}>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            <Machine x={MX} y={MY} w={MW} depth={0} upto={0} />
          </svg>
          <Fx x={MX + (MW - bay) / 2} y={MY + h * 0.28} w={bay} h={bay * 0.95} effects={pix > 0 ? [radialProgressivePixelate({center: [0.5, 0.5], width: 1, height: 1, start: 0, startBlockSize: 1 + 34 * pix, endBlockSize: 1})] : []}>
            <svg width={bay} height={bay * 0.95} style={{position: 'absolute', left: 0, top: 0}}>
              <rect x={0} y={0} width={bay} height={bay * 0.95} fill="#0d141f" />
              <Machine x={bay * 0.08} y={bay * 0.12} w={bay * 0.84} depth={1} upto={upto} />
            </svg>
          </Fx>
          <Lab x={MX - 150} y={MY + h * 0.55 + 4} w={130} right s={19} c={C.dim}>input door: shut</Lab>
          {S.on('stack') ? (
            <div style={{position: 'absolute', left: MX + MW - 210, top: MY + MW * 0.78 - 2 + (1 - ez(S, 'stack', 16)) * -30, opacity: lin(S, 'stack', 8), transform: `rotate(${6 * Math.sin((S.f - stackF) / 9) * Math.exp(-(S.f - stackF) / 40)}deg)`, transformOrigin: '50% 0'}}>
              <div style={{width: 2, height: 30, background: C.steelL, margin: '0 auto'}} />
              <div style={{padding: '4px 12px', borderRadius: 8, background: '#2a3442', border: `2px solid ${C.steelD}`, fontFamily: MONO, fontSize: 20, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap'}}>stack overflow</div>
            </div>
          ) : null}
        </div>
      ) : null}
      {/* the cell redrawn: a foot pedal at the door, the bay empty until a state arrives */}
      {fixed > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: fixed}}>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            <Machine x={MX} y={MY} w={MW} depth={0} upto={0} pedal={press} door={press} />
            {one > 0 ? <g opacity={one}><Machine x={MX + (MW - bay) / 2 + bay * 0.08} y={MY + h * 0.28 + bay * 0.12} w={bay * 0.84} depth={1} upto={1} /></g> : null}
          </svg>
          <Lab x={MX - 110} y={MY + h + 22} w={120} s={19} c={C.gold}>foot pedal</Lab>
          <Lab x={MX + MW / 2 - 200} y={MY + h + 20} w={400} center s={21} c={C.dim} o={1 - one}>bay empty: nothing built yet</Lab>
          <Lab x={MX + MW / 2 - 200} y={MY + h + 20} w={400} center s={21} c={C.green} wt={800} o={one}>one copy, for this pass</Lab>
          <Carrier x={cx} y={MY + h * 0.8} s={0.6} o={S.on('built', -30) ? 1 : 0} />
        </div>
      ) : null}
      <Illus x={MX} y={MY + h + 96} o={devO} t="assembly cell: illustration" />
      <Banner at="built" d={50} s={28}>Under call-by-value, a recursive definition must wait for an argument before it recurses.</Banner>
    </>
  );
};
void FONT; void Pane; void paneLines;
