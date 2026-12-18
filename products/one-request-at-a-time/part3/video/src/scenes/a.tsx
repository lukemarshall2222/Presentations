// "Cold open" (S0001; the title S0002 is in h.tsx).
import React, {useMemo} from 'react';
import Matter from 'matter-js';
import {hierarchy, pack} from 'd3';
import {C, FONT, Svg, useS, rgba} from '../kit';
import {Illus, Lab} from '../motifs';
import {Term, WC, MAINC, PageIcon, lerp, cl01, smooth, dk, lt, mix, wob, useUid} from '../world';
import {CTRL_C_LAST, CARET_C, EMPTY_REPLY, CMD_SLEEP} from '../code';

// ------------------------------------------------------------------ S0001 Cut off
// D3 pack lays the running program out as nested circles; on "control C" the outer one is taken away and the
// rest become Matter.js bodies with the same centres and radii, baked once, and fall out of the frame.
const PCX = 640, PCY = 610, PR = 360;
type Node = {name: string; c: string; ink: string; x: number; y: number; r: number};
const usePacked = (): Node[] => useMemo(() => {
  const data = {name: 'process', children: [{name: 'main', v: 30}, ...[0, 1, 2, 3].map(i => ({name: `worker ${i}`, v: i === 0 ? 36 : 22}))]};
  const root = pack().size([2 * PR, 2 * PR]).padding(14)(hierarchy(data).sum((d: any) => d.v ?? 0).sort((a: any, b: any) => (b.value ?? 0) - (a.value ?? 0)));
  return root.children!.map((n: any) => {
    const nm = n.data.name as string, i = nm === 'main' ? -1 : +nm.slice(-1);
    return {name: nm, c: i < 0 ? MAINC : WC[i], ink: i < 0 ? '#2b2723' : dk(WC[i], 0.7), x: PCX - PR + n.x, y: PCY - PR + n.y, r: n.r};
  });
}, []);
const NF = 110;
const bakeFall = (nodes: Node[]) => {
  (Matter.Common as any)._seed = 7;
  const e = Matter.Engine.create({positionIterations: 10, velocityIterations: 8});
  e.gravity.y = 1.15;
  const bs = nodes.map((n, i) => Matter.Bodies.circle(n.x, n.y, n.r, {restitution: 0.35, friction: 0.05, frictionAir: 0.006, density: 0.001}));
  Matter.Composite.add(e.world, bs);
  bs.forEach((b, i) => {
    const dx = nodes[i].x - PCX, dy = nodes[i].y - PCY, d = Math.hypot(dx, dy) || 1;
    Matter.Body.setVelocity(b, {x: (dx / d) * 2.2, y: (dy / d) * 1.4 - 2.5});
    Matter.Body.setAngularVelocity(b, [0.03, -0.045, 0.05, -0.035, 0.04][i % 5]);
  });
  const out: {x: number; y: number; a: number}[][] = [];
  for (let k = 0; k < NF; k++) {
    out.push(bs.map(b => ({x: b.position.x, y: b.position.y, a: b.angle})));
    for (let j = 0; j < 4; j++) Matter.Engine.update(e, 1000 / 30 / 4);
  }
  return out;
};
const Ball: React.FC<{n: Node; x: number; y: number; a: number; s: number; page?: number; busy?: number}> = ({n, x, y, a, s, page = 0, busy = 0}) => {
  const id = useUid();
  const w0 = n.name === 'worker 0';
  return (
    <g transform={`translate(${x},${y}) rotate(${a * 180 / Math.PI}) scale(${s})`}>
      <defs><radialGradient id={id} cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor={lt(n.c, 0.35)} /><stop offset="0.62" stopColor={n.c} /><stop offset="1" stopColor={dk(n.c, 0.4)} /></radialGradient></defs>
      <circle cx={6} cy={12} r={n.r} fill="#000" opacity={0.35} />
      <circle r={n.r} fill={`url(#${id})`} stroke={dk(n.c, 0.5)} strokeWidth={3} />
      <ellipse cx={-n.r * 0.32} cy={-n.r * 0.42} rx={n.r * 0.34} ry={n.r * 0.18} fill="#fff" opacity={0.22} transform={`rotate(-30,${-n.r * 0.32},${-n.r * 0.42})`} />
      {busy > 0 ? <circle r={n.r + 10} fill="none" stroke={lt(n.c, 0.3)} strokeWidth={5} opacity={busy} strokeDasharray="10 12" /> : null}
      <text x={0} y={w0 && page > 0 ? -n.r * 0.5 : 11} fontFamily={FONT} fontSize={n.r > 100 ? 34 : 30} fontWeight={800} fill={n.ink} textAnchor="middle">{n.name}</text>
      {w0 && page > 0 ? <g transform={`translate(0,${n.r * 0.2}) scale(${0.5 + 0.5 * smooth(page * 3)})`} opacity={cl01(page * 4)}>
        <circle r={n.r * 0.52} fill="#1d2027" stroke={dk(n.c, 0.55)} strokeWidth={3} />
        <PageIcon w={n.r * 0.56} h={n.r * 0.7} fill={page} />
      </g> : null}
    </g>
  );
};
export const S0001: React.FC = () => {
  const S = useS();
  const nodes = usePacked();
  const fall = useMemo(() => bakeFall(nodes), [nodes]);
  const k = Math.max(0, Math.min(NF - 1, S.f - S.at('ctrl', 2)));
  const falling = S.on('ctrl', 2);
  const ring = S.sp('run', 0, {damping: 14}), pop = S.lin('ctrl', 9, 2);
  const page = interpolateClamp(S.f, S.at('slow', 4), S.at('ctrl'), 0, 0.5);
  const busy = S.on('slow', 4) ? 0.5 + 0.5 * Math.sin((S.f - S.at('slow')) / 5) : 0;
  const gone = S.lin('empty', 14, -4), mv = smooth(S.lin('empty', 22));
  const cx = lerp(1180, 640, mv), cy = lerp(560, 430, mv);
  const typed = Math.floor(EMPTY_REPLY.length * S.lin('empty', 34, 8));
  return (<>
    <Svg>
      {/* the process: a container round everything that runs */}
      {pop < 1 ? <g opacity={(1 - pop) * cl01(ring * 1.5)} transform={`translate(${PCX},${PCY}) scale(${(0.7 + 0.3 * ring) * (1 + 0.1 * pop)})`}>
        <circle r={PR + 22} fill={rgba('#8a93a6', 0.08)} stroke="#8a93a6" strokeWidth={5} />
        <circle r={PR + 10} fill="none" stroke="#8a93a6" strokeWidth={2} opacity={0.4} />
        <rect x={-74} y={-PR - 44} width={148} height={42} rx={21} fill="#262a33" stroke="#8a93a6" strokeWidth={3} />
        <text x={0} y={-PR - 14} fontFamily={FONT} fontSize={26} fontWeight={800} fill={C.text} textAnchor="middle">process</text>
      </g> : null}
      {nodes.map((n, i) => {
        if (!S.on('run', 6 + i * 4)) return null;
        const pi = S.sp('run', 6 + i * 4, {damping: 12});
        const fourBump = i > 0 ? 1 + 0.1 * Math.max(0, wob(S.f - S.at('four', (i - 1) * 6), 18, 0.35)) : 1;
        const p = falling ? fall[k][i] : {x: n.x, y: n.y, a: 0};
        if (p.y - n.r > 1180) return null;
        return <Ball key={n.name} n={n} x={p.x} y={p.y} a={p.a} s={pi * fourBump} page={i === 1 ? page : 0} busy={i === 1 && !falling ? busy : 0} />;
      })}
    </Svg>
    {S.on('run', 8) && gone < 1 ? <div style={{position: 'absolute', inset: 0, opacity: 1 - gone}}>
      <Term x={1180} y={250} s={26} w={620} cmd="cargo run" at="run" d={8} cmdAt={S.at('run', 10)} title="server" rows={3}
        lines={[{t: CTRL_C_LAST, at: 'slow', d: 4, tab: WC[0]}, {t: CARET_C, at: 'ctrl', c: C.red}]} />
      <Illus x={1180} y={466} t="one run" o={S.ease('slow', 10, 4)} />
    </div> : null}
    <div style={{position: 'absolute', inset: 0, transform: `scale(${lerp(1, 1.3, mv)})`, transformOrigin: `${cx + 320}px ${cy + 84}px`}}>
      <Term x={cx} y={cy} s={26} w={640} cmd={CMD_SLEEP} at="slow" cmdAt={S.at('slow')} title="curl" rows={2}
        lines={[{t: EMPTY_REPLY.slice(0, typed), at: 'empty', d: 8, c: C.red}]} />
    </div>
    {S.on('slow', 30) && !S.on('empty', 8) ? <Lab x={cx + 4} y={cy + 184} s={24} c={C.dim} o={S.ease('slow', 12, 30) * (1 - S.lin('empty', 6))}>waiting for the page…</Lab> : null}
    {S.on('mid') ? <Lab x={0} w={1920} center y={700} s={30} wt={600} c={C.dim} o={S.ease('mid', 16) * (1 - S.lin('proper', 10))}>every thread stopped mid-job</Lab> : null}
    {S.on('proper') ? <Lab x={0} w={1920} center y={700} s={36} wt={700} c={C.text} o={S.ease('proper', 18)} style={{transform: `translateY(${(1 - S.ease('proper', 18)) * 18}px)`}}>finish the work in hand, then let each thread go</Lab> : null}
  </>);
};
const interpolateClamp = (f: number, a: number, b: number, v0: number, v1: number) => lerp(v0, v1, cl01((f - a) / Math.max(1, b - a)));
