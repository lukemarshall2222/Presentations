// S0202 The guard lives too long: the MutexGuard as a band of jelly (Matter.js soft grid, baked once per tab).
// Left, the `let` version: the band covers one line and drops off at the semicolon. Right, the `while let`
// version: the band is stretched down to the closing brace, and three hands bump against it, reaching for the bell.
import React, {useMemo} from 'react';
import Matter from 'matter-js';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {RustCard} from '../rustkit';
import {Lab} from '../motifs';
import {Hand, WC, lerp, cl01, smooth, mono, lt} from '../world';
import {Bell, Dial} from '../shop';
import {LOOP_LET, WHILE_LET} from '../code';

const S22 = 22, LH22 = 33, ADV22 = 13.2;
const LX = 100, RX = 931, CY = 380;
const lineY = (i: number) => CY + 22 + (i + 0.5) * LH22;
const colX = (x0: number, c: number) => x0 + 32 + c * ADV22;
type Band = {cols: number; rows: number; frames: Float32Array[]};

/** A soft grid of particles, pinned to targets that the caller moves; returns one snapshot per frame. */
const bake = (cols: number, rows: number, n: number, target: (f: number, c: number, r: number) => [number, number], release: (f: number, c: number) => boolean,
  kick: (f: number) => {c: number; r: number; vx: number; vy: number}[], seed: number): Band => {
  (Matter.Common as any)._seed = seed;
  const engine = Matter.Engine.create();
  engine.gravity.y = 1; engine.gravity.scale = 0.0012;
  const P: any[] = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const [x, y] = target(0, c, r);
    P.push(Matter.Bodies.circle(x, y, 7, {frictionAir: 0.06, collisionFilter: {group: -1}, inertia: Infinity}));
  }
  const id = (c: number, r: number) => r * cols + c;
  const links: {a: number; b: number; k: any}[] = [];
  const link = (a: number, b: number, st: number) => { const k = Matter.Constraint.create({bodyA: P[a], bodyB: P[b], stiffness: st, damping: 0.08}); links.push({a, b, k}); return k; };
  const cons: any[] = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (c + 1 < cols) cons.push(link(id(c, r), id(c + 1, r), 0.5));
    if (r + 1 < rows) cons.push(link(id(c, r), id(c, r + 1), 0.5));
    if (c + 1 < cols && r + 1 < rows) { cons.push(link(id(c, r), id(c + 1, r + 1), 0.3)); cons.push(link(id(c + 1, r), id(c, r + 1), 0.3)); }
  }
  const pins = P.map((p, i) => { const c = i % cols, r = Math.floor(i / cols); const [x, y] = target(0, c, r); return Matter.Constraint.create({pointA: {x, y}, bodyB: p, length: 0, stiffness: 0.07, damping: 0.1}); });
  Matter.Composite.add(engine.world, [...P, ...cons, ...pins]);
  const pinned = pins.map(() => true);
  const frames: Float32Array[] = [];
  for (let f = 0; f < n; f++) {
    // move the pins, and set each link's length from the targets (the band stretches with them)
    for (let i = 0; i < P.length; i++) {
      const c = i % cols, r = Math.floor(i / cols);
      if (pinned[i] && release(f, c)) { Matter.Composite.remove(engine.world, pins[i]); pinned[i] = false; }
      if (pinned[i]) { const [x, y] = target(f, c, r); pins[i].pointA.x = x; pins[i].pointA.y = y; }
    }
    for (const L of links) {
      const ca = L.a % cols, ra = Math.floor(L.a / cols), cb = L.b % cols, rb = Math.floor(L.b / cols);
      const [ax, ay] = target(f, ca, ra), [bx, by] = target(f, cb, rb);
      L.k.length = Math.hypot(bx - ax, by - ay);
    }
    for (const k of kick(f)) Matter.Body.setVelocity(P[id(k.c, k.r)], {x: k.vx, y: k.vy});
    for (let s = 0; s < 4; s++) Matter.Engine.update(engine, 1000 / 30 / 4);
    const snap = new Float32Array(P.length * 2);
    P.forEach((p, i) => { snap[2 * i] = p.position.x; snap[2 * i + 1] = p.position.y; });
    frames.push(snap);
  }
  Matter.Composite.clear(engine.world, false); Matter.Engine.clear(engine);
  return {cols, rows, frames};
};

/** The band's outline through its edge particles, smoothed, fattened by a round stroke. */
const BandShape: React.FC<{b: Band; f: number; label?: {c: number; r: number; dy: number; o: number}}> = ({b, f, label}) => {
  const snap = b.frames[Math.max(0, Math.min(b.frames.length - 1, f))];
  const pt = (c: number, r: number): [number, number] => { const i = r * b.cols + c; return [snap[2 * i], snap[2 * i + 1]]; };
  const ring: [number, number][] = [];
  for (let c = 0; c < b.cols; c++) ring.push(pt(c, 0));
  for (let r = 1; r < b.rows; r++) ring.push(pt(b.cols - 1, r));
  for (let c = b.cols - 2; c >= 0; c--) ring.push(pt(c, b.rows - 1));
  for (let r = b.rows - 2; r > 0; r--) ring.push(pt(0, r));
  // a closed smooth curve through the ring (midpoint quadratic)
  const m = (a: [number, number], q: [number, number]) => [(a[0] + q[0]) / 2, (a[1] + q[1]) / 2];
  let d = `M${m(ring[ring.length - 1], ring[0]).join(',')}`;
  for (let i = 0; i < ring.length; i++) { const p = ring[i], q = ring[(i + 1) % ring.length]; d += ` Q${p[0]},${p[1]} ${m(p, q).join(',')}`; }
  const top = Array.from({length: b.cols}, (_, c) => pt(c, 0));
  let hl = `M${top[0][0]},${top[0][1] - 6}`; for (let c = 1; c < b.cols; c++) hl += ` L${top[c][0]},${top[c][1] - 6}`;
  let lx = 0, ly = 0, ang = 0;
  if (label) { [lx, ly] = pt(label.c, label.r); const a = pt(0, label.r), z = pt(b.cols - 1, label.r); ang = Math.atan2(z[1] - a[1], z[0] - a[0]) * 180 / Math.PI; }
  return (
    <g>
      <g opacity={0.34}><path d={d} fill={C.violet} stroke={C.violet} strokeWidth={22} strokeLinejoin="round" /></g>
      <path d={d} fill="none" stroke={lt(C.violet, 0.3)} strokeWidth={2} opacity={0.5} transform="translate(0,0)" />
      <path d={hl} fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.28} />
      {label && label.o > 0 ? <text x={lx} y={ly + label.dy} textAnchor="middle" fontFamily={mono} fontSize={22} fontWeight={800} fill={lt(C.violet, 0.55)} opacity={label.o} transform={`rotate(${ang},${lx},${ly + label.dy})`}>MutexGuard</text> : null}
    </g>
  );
};

export const S0202: React.FC = () => {
  const S = useS();
  const N = Math.max(60, S.dur);
  const eolF = S.at('eol', 6), blockF = S.at('block', 4), cantF = S.at('cant', 6);
  const LC = 12, LR = 3, RC = 12, RR = 5;
  const lx0 = colX(LX, 4) - 6, lx1 = colX(LX, 56) + 6;
  const rx0 = colX(RX, 0) - 6, rx1 = 1770;
  const hands = [0, 1, 2].map(k => ({x: 1664 + k * 76, at: cantF + k * 12, c: WC[k + 1]}));
  const left = useMemo(() => bake(LC, LR, N,
    (f, c, r) => [lerp(lx0, lx1, c / (LC - 1)), lineY(1) + (r - 1) * 12],
    (f, c) => f >= eolF + (LC - 1 - c),          // let go from the semicolon end
    () => [], 11), [N, eolF]);
  const right = useMemo(() => bake(RC, RR, N,
    (f, c, r) => {
      const s = smooth((f - blockF) / 30);
      const y0 = lerp(lineY(0) - 14, lineY(0) - 16, s), y1 = lerp(lineY(0) + 14, lineY(4) + 16, s);
      return [lerp(rx0, rx1, c / (RC - 1)), lerp(y0, y1, r / (RR - 1))];
    },
    () => false,
    (f) => hands.filter(h => f === h.at + 10).flatMap(h => { const c = Math.round((h.x - rx0) / (rx1 - rx0) * (RC - 1)); return [c - 1, c, c + 1].filter(q => q >= 0 && q < RC).map(q => ({c: q, r: RR - 1, vx: 0, vy: -8})); }),
    12), [N, blockF, cantF]);
  const stretched = smooth((S.f - blockF) / 30);
  const dialSec = S.on('whole') ? Math.min(5, (S.f - S.at('whole')) / 30) : 0;
  return (<>
    <H at="why" color={C.violet}>The guard lives too long</H>
    {/* the bell, behind the right-hand card */}
    <Svg><Bell x={1772} y={CY + 154} s={1.25} /></Svg>
    <RustCard x={LX} y={CY} s={S22} code={LOOP_LET} at="why" border={C.blue}
      hl={[{line: 1, at: 'eol', color: C.gold, from: 55, to: 56}, {line: 1, at: 'when', color: C.gold, from: 55, to: 56}]} />
    <RustCard x={RX} y={CY} s={S22} code={WHILE_LET} at="why" border={C.violet}
      hl={[{line: 0, at: 'temps', out: 'block', color: C.violet, from: 10, to: 52}, {line: 3, at: 'alive', out: 'both', color: C.green, from: 4, to: 10}, {line: 4, at: 'block', color: C.violet, from: 0, to: 1}, {line: 4, at: 'when', color: C.gold, from: 0, to: 1}]} />
    <Svg>
      {S.f < eolF + 90 ? <BandShape b={left} f={S.f} label={{c: 4, r: 0, dy: -24, o: 1 - cl01((S.f - eolF) / 10)}} /> : null}
      <BandShape b={right} f={S.f} label={{c: 2, r: 2, dy: 8, o: stretched}} />
      {/* three hands reach for the bell and bump the band */}
      {hands.map((h, k) => {
        if (S.f < h.at) return null;
        const t = S.f - h.at;
        const y = t < 10 ? lerp(860, 622, smooth(t / 10)) : t < 22 ? lerp(622, 660, smooth((t - 10) / 12)) : 660;
        return <Hand key={k} x={h.x} y={y} dir={90} c={h.c} arm={180} grip={0.3} o={cl01(t / 4)} s={0.9} />;
      })}
    </Svg>
    {S.on('eol', 10) ? <Lab x={LX} y={CY + 290} s={26} c={C.gold} o={S.ease('eol', 12, 10)}>dropped at the ;</Lab> : null}
    {S.on('block', 20) ? <Lab x={RX} y={CY + 228} s={26} c={C.violet} o={S.ease('block', 12, 20)}>held until the closing brace</Lab> : null}
    {S.on('whole') ? <>
      <Svg><Dial x={RX + 50} y={CY + 330} r={40} sec={dialSec} c={C.violet} /></Svg>
      <Lab x={RX + 110} y={CY + 312} s={26} c={C.text} o={S.ease('whole', 12)}>the lock is held for all 5 s</Lab>
    </> : null}
    {S.on('both') ? [LX, RX].map((x, i) => <div key={i} style={{position: 'absolute', left: x, top: i === 0 ? CY + 350 : CY + 420, opacity: S.ease('both', 12, i * 8), fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.green, background: rgba(C.green, 0.12), border: `2.5px solid ${rgba(C.green, 0.7)}`, borderRadius: 12, padding: '6px 18px'}}>compiles</div>) : null}
  </>);
};
