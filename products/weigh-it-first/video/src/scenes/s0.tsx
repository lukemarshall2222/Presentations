// Cold open (S0001, S0002).
import React, {useMemo} from 'react';
import {C, FONT, H, MONO, Svg, rgba, rnd, useS, In, T} from '../kit';
import {Illus} from '../fx';
import {bakeMatter, snapAt, Matter} from '../lib3d';
import {Bullets, Lab, clamp01, ez, lerp, li, since, smooth, win} from '../motifs';
import {Pack, packPt, groundPt, Mug, Torch, Rope, Pouch, STROKE} from '../world';

// ================================================================ shared: a gauge dial near the red
export const Dial: React.FC<{x: number; y: number; r?: number; v: number; c: string; label: string; ls?: number}> = ({x, y, r = 92, v, c, label, ls = 28}) => {
  const arc = (a0: number, a1: number) => { const p = (a: number) => [x + Math.cos(Math.PI + a * Math.PI) * r, y + Math.sin(Math.PI + a * Math.PI) * r]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `M ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1}`; };
  const a = Math.PI + v * Math.PI;
  return <g>
    <path d={arc(0, 1)} fill="none" stroke="#2b3431" strokeWidth={20} />
    <path d={arc(0, 0.7)} fill="none" stroke={rgba(c, 0.55)} strokeWidth={14} />
    <path d={arc(0.78, 1)} fill="none" stroke={C.red} strokeWidth={14} />
    <line x1={x} y1={y} x2={x + Math.cos(a) * (r - 18)} y2={y + Math.sin(a) * (r - 18)} stroke={C.paper} strokeWidth={6} strokeLinecap="round" />
    <circle cx={x} cy={y} r={10} fill={C.paper} />
    <text x={x} y={y + 44} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={ls} fill={c}>{label}</text>
  </g>;
};

// ================================================================ S0001 The lid gives way
const FLOOR = 905;
const DROP = [
  {kind: 'mug', w: 80, h: 80, vx: 10, vy: -5, w0: 0.12},
  {kind: 'torch', w: 150, h: 40, vx: 12.5, vy: -6, w0: -0.18},
  {kind: 'rope', r: 52, vx: 8.5, vy: -4.5, w0: 0.05},
];
export const S0001: React.FC = () => {
  const S = useS();
  const px = 1000, py = FLOOR, ps = 1.2; // the pack stands on the floor, boots beside it
  const lidPt = packPt(px, py, ps, 150, 60, 1);
  const snaps = useMemo(() => bakeMatter(170, (e) => {
    e.gravity.y = 1.1;
    const ground = Matter.Bodies.rectangle(1100, FLOOR + 30, 1400, 60, {isStatic: true, friction: 0.9});
    const right = Matter.Bodies.rectangle(1440, 600, 40, 900, {isStatic: true});
    const left = Matter.Bodies.rectangle(1075, FLOOR - 50, 24, 110, {isStatic: true});
    Matter.Composite.add(e.world, [ground, right, left]);
    const bodies = DROP.map((d, i) => {
      const b = d.kind === 'rope' ? Matter.Bodies.circle(lidPt.x + 40 + i * 20, lidPt.y - 40, d.r!, {friction: 0.8, restitution: 0.25, frictionAir: 0.01})
        : Matter.Bodies.rectangle(lidPt.x + 40 + i * 20, lidPt.y - 40, d.w!, d.h!, {friction: 0.7, restitution: 0.2, frictionAir: 0.01, chamfer: {radius: 8}});
      Matter.Body.setVelocity(b, {x: d.vx, y: d.vy}); Matter.Body.setAngularVelocity(b, d.w0);
      return b;
    });
    return {track: bodies, each: (k) => { if (k === 0) Matter.Composite.add(e.world, bodies.slice(0, 1)); if (k === 4) Matter.Composite.add(e.world, bodies.slice(1, 2)); if (k === 8) Matter.Composite.add(e.world, bodies.slice(2, 3)); }};
  }, 4), []);
  const k = S.f - S.at('pop');
  const snap = k < 0 ? null : snapAt(snaps, k);
  const shown = (i: number) => k >= [0, 4, 8][i];
  const tight = [ez(S, 'code', 18), ez(S, 'ram', 18), ez(S, 'time', 18)];
  const creak = (kk: string) => S.on(kk) ? Math.sin(since(S, kk) * 1.3) * 2 * (1 - li(S, kk, 18)) : 0;
  const popP = ez(S, 'pop', 10);
  const tick = S.on('yours', 6) ? 1 : 0;
  const dials = [
    {k: 'code', c: C.moss, l: 'code space'}, {k: 'ram', c: C.sky, l: 'RAM'}, {k: 'time', c: C.orange, l: 'processor time'},
  ];
  return <>
    <In at="t0" x={100} y={110} from="left"><T s={104} w={800} lh={1} style={{letterSpacing: -2}}>Weigh It First</T></In>
    <Svg>
      {/* the door of the hut, with its frame and a strip of light under it */}
      <g opacity={ez(S, 't0', 16)}>
        <rect x={150} y={330} width={300} height={FLOOR - 330} fill="#3a2b1e" stroke={STROKE} strokeWidth={5} />
        {[0, 1, 2, 3].map(i => <line key={i} x1={150 + 75 * (i + 1)} x2={150 + 75 * (i + 1)} y1={336} y2={FLOOR - 4} stroke="#2a1f15" strokeWidth={4} />)}
        <rect x={130} y={310} width={340} height={26} fill="#4a3826" stroke={STROKE} strokeWidth={4} />
        <circle cx={415} cy={630} r={11} fill={C.tan} stroke={STROKE} strokeWidth={3} />
        <rect x={150} y={FLOOR - 6} width={300} height={6} fill="#ffd28a" opacity={0.5} />
        <line x1={60} x2={1460} y1={FLOOR + 2} y2={FLOOR + 2} stroke="#2e3a35" strokeWidth={4} />
      </g>
      <g transform={`translate(${creak('code') + creak('ram') + creak('time')},0)`}>
        <Pack x={px} y={py} s={ps} off={1} bulge={1} lidBulge={1 - popP * 0.4} lid={popP * 0.18} straps={tight} strapLabels={['code space', 'RAM', 'time']} />
      </g>
      {/* two buckle pieces fly when the lid pops */}
      {S.on('pop') ? [0, 1].map(i => { const t = clamp01(since(S, 'pop') / 26); const p0 = packPt(px, py, ps, [100, 200][i], 160, 1); return <rect key={i} x={p0.x + (i ? 1 : -1) * 120 * t} y={p0.y - 160 * t + 300 * t * t} width={30} height={20} rx={3} fill={C.tan} stroke={STROKE} strokeWidth={2} opacity={1 - t * 0.6} transform={`rotate(${t * 300 * (i ? 1 : -1)} ${p0.x} ${p0.y})`} />; }) : null}
      {snap ? DROP.map((d, i) => shown(i) ? (d.kind === 'mug' ? <Mug key={i} x={snap[i].x} y={snap[i].y} a={snap[i].a * 57.3} /> : d.kind === 'torch' ? <Torch key={i} x={snap[i].x} y={snap[i].y} a={snap[i].a * 57.3} /> : <Rope key={i} x={snap[i].x} y={snap[i].y} a={snap[i].a * 57.3} />) : null) : null}
      {/* the watch on a boot: your time */}
      {(() => { const b = groundPt(px, py, ps, 188, 640); const o = ez(S, 'yours', 12); return o > 0 ? <g opacity={o}>
        <rect x={b.x - 34} y={b.y - 12} width={68} height={22} rx={6} fill="#1d2321" stroke={STROKE} strokeWidth={2} />
        <circle cx={b.x} cy={b.y} r={22} fill={C.paper} stroke={STROKE} strokeWidth={3} />
        <line x1={b.x} y1={b.y} x2={b.x + Math.sin(tick * 0.5) * 15} y2={b.y - Math.cos(tick * 0.5) * 15} stroke={C.red} strokeWidth={3.5} strokeLinecap="round" />
        <line x1={b.x} y1={b.y} x2={b.x + 9} y2={b.y + 4} stroke={STROKE} strokeWidth={3} />
      </g> : null; })()}
      {/* the gauges */}
      {dials.map((d, i) => S.on('t0') ? <g key={d.k} opacity={ez(S, 't0', 16, 6 + i * 4)}><Dial x={1650} y={330 + i * 215} v={lerp(0.25, 0.9, ez(S, d.k, 26))} c={d.c} label={d.l} /></g> : null)}
      {S.on('yours') ? <g opacity={ez(S, 'yours', 14)}><Dial x={1650} y={900} r={56} v={lerp(0.3, 0.86, ez(S, 'yours', 24, 6))} c={C.paper} label="+ your time" ls={24} /></g> : null}
    </Svg>
    {S.on('yours') ? (() => { const b = groundPt(px, py, ps, 188, 640); return <Lab x={b.x + 10} y={b.y - 110} s={24} c={C.paper} o={ez(S, 'yours', 12, 4)} hand>your time</Lab>; })() : null}
    <Illus x={100} y={968} />
  </>;
};

// ================================================================ S0002 The hidden knot
const GEAR = [
  {k: 'rope', pile: 0, x0: 1300, y0: 848}, {k: 'mug', pile: 0, x0: 1430, y0: 862}, {k: 'pouchA', pile: 0, x0: 1370, y0: 870},
  {k: 'torch', pile: 1, x0: 1500, y0: 880}, {k: 'pouchB', pile: 1, x0: 1600, y0: 870},
];
export const S0002: React.FC = () => {
  const S = useS();
  const px = 960, py = 930, ps = 0.98;
  const sortP = ez(S, 'trade', 30);
  // pile spots: plenty on the left, short on the right
  const spot = (pile: number, j: number) => pile === 0 ? {x: 300 + j * 120, y: 862} : {x: 1500 + j * 130, y: 862};
  const tieP = ez(S, 'tie', 28);
  const flapDown = ez(S, 'flap', 18);
  const peek = S.on('see') ? Math.sin(Math.PI * clamp01(since(S, 'see') / 40)) : 0;
  const lid = S.on('flap') ? Math.max(peek * 0.85, 1 - flapDown) : S.on('tie') ? ez(S, 'tie', 16) : 0;
  const A = packPt(px, py, ps, -30, 200), Bp = packPt(px, py, ps, 330, 200);
  const cordO = S.on('tie') ? ez(S, 'tie', 20, 14) : 0;
  const knotGlow = peek;
  const sortHL = S.on('sort') ? Math.sin(Math.PI * clamp01(since(S, 'sort') / 36)) : 0;
  const items = GEAR.map((g, i) => {
    const j = GEAR.filter((h, m) => h.pile === g.pile && m < i).length;
    const sp = spot(g.pile, j);
    let x = lerp(g.x0, sp.x, smooth(clamp01(sortP * 1.4 - i * 0.08))), y = lerp(g.y0, sp.y, smooth(clamp01(sortP * 1.4 - i * 0.08)));
    if (g.k === 'pouchA' || g.k === 'pouchB') { const t = smooth(tieP); const to = g.k === 'pouchA' ? A : Bp; x = lerp(x, to.x, t); y = lerp(y, to.y, t) - Math.sin(Math.PI * t) * 120; }
    return {...g, x, y};
  });
  return <>
    <H>Every saving has a price</H>
    <Svg>
      <line x1={120} x2={1800} y1={py + 2} y2={py + 2} stroke="#2e3a35" strokeWidth={4} />
      {/* the two piles, marked on the ground */}
      <g opacity={sortP}>
        <ellipse cx={420} cy={py - 2} rx={230} ry={26} fill={rgba(C.moss, 0.18 + 0.25 * sortHL)} stroke={C.moss} strokeWidth={3} />
        <ellipse cx={1565} cy={py - 2} rx={170} ry={26} fill={rgba(C.red, 0.15 + 0.25 * sortHL)} stroke={C.red} strokeWidth={3} />
      </g>
      <Pack x={px} y={py} s={ps} lid={lid}
        clipFront={cordO > 0 ? <g opacity={cordO}>
          <path d="M -30 210 C 40 150, 90 116, 150 116 C 210 116, 260 150, 330 210" fill="none" stroke="#d8c690" strokeWidth={6} />
          <circle cx={150} cy={116} r={13 + knotGlow * 6} fill={knotGlow > 0.05 ? rgba(C.red, 0.6 * knotGlow) : 'none'} />
          <path d="M 138 110 q 12 -14 24 0 q -12 14 -24 0" fill="none" stroke="#e9d9a2" strokeWidth={6} />
        </g> : null} />
      {items.map(g => g.k === 'rope' ? <Rope key={g.k} x={g.x} y={g.y - 10} s={0.8} /> : g.k === 'mug' ? <Mug key={g.k} x={g.x} y={g.y - 8} s={0.85} />
        : g.k === 'torch' ? <Torch key={g.k} x={g.x} y={g.y + 10} s={0.8} /> : <Pouch key={g.k} x={g.x} y={g.y} w={110} h={86} c={g.k === 'pouchA' ? C.moss : C.red} />)}
    </Svg>
    <Lab x={420} y={py + 56} s={30} c={C.moss} o={sortP}>plenty</Lab>
    <Lab x={1565} y={py + 56} s={30} c={C.red} anchor="m" o={sortP}>short</Lab>
    {knotGlow > 0.3 ? <Lab x={px} y={packPt(px, py, ps, 150, 70).y} s={26} c={C.red} anchor="m" bg o={clamp01((knotGlow - 0.3) * 3)}>tied</Lab> : null}
    <Bullets x={1240} y={250} w={620} items={[
      {at: 'trade', t: 'trade one resource for another'},
      {at: 'tie', t: 'shared parts are tied parts', c: C.red},
      {at: 'chip', t: 'a bigger chip costs every unit'},
    ]} />
    <Illus x={100} y={968} />
  </>;
};
