// Scenes for section 4: The words for a robot body (S4-1 … S4-5)
import React from 'react';
import {C, FONT, MONO, rgba, useS, H, Svg} from '../kit';
import {R, txt, lerp, clamp01, mix, Cap, Notes, Pill, Tx, Arm, armPts, Cross, Tick} from '../motifs';

const rad = (d: number) => d * Math.PI / 180;
const osc = (S: any, k: string, dur: number, amp: number, cycles = 1) => (S.on(k) ? Math.sin(clamp01(S.lin(k, dur)) * Math.PI * 2 * cycles) * amp : 0);

// ------------------------------------------------------------------ S4-1 · links and joints
export const F17: React.FC = () => {
  const S = useS();
  const BX = 560, BY = 840, L1 = 300, L2 = 250;
  const morph = S.on('5.92s') ? S.ease('5.92s', 22) : 0;
  const lilac = S.on('3.28s') ? S.lin('3.28s', 12) : 0;
  const t1 = 62 + osc(S, '12.40s', 40, 14);
  const t2 = -100 + osc(S, '11.44s', 26, 22);
  const p = armPts(BX, BY, L1, L2, t1, t2);
  const lc = mix(R.paper, R.act, lilac);
  const rings = S.on('8.56s') ? S.lin('8.56s', 10) : 0;
  const rev = S.on('16.56s') ? S.ease('16.56s', 30) : 0;
  const drawer = S.on('19.92s') ? S.ease('19.92s', 18) : 0;
  const rod = S.on('21.76s') ? S.ease('21.76s', 18) : 0;
  const mid = (a: any, b: any) => ({x: (a.x + b.x) / 2, y: (a.y + b.y) / 2});
  const m1 = mid(p.b, p.j), m2 = mid(p.j, p.t);
  return (
    <>
      <H color={C.violet} at="0.10s">Links and joints</H>
      <Notes items={[{t: 'illustration', at: '1.76s'}]} />
      <Svg>
        <g opacity={S.lin('1.76s', 12)}>
          <line x1={150} y1={884} x2={1100} y2={884} stroke={R.paper} strokeWidth={5} />
          {/* the desk lamp: base, two arms with springs, shade */}
          <g opacity={1 - morph}>
            <ellipse cx={BX} cy={870} rx={110} ry={16} fill={rgba(lc, 0.15)} stroke={lc} strokeWidth={4} />
            {[[p.b, p.j], [p.j, p.t]].map(([a, b], i) => {
              const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy), nx = -dy / L * 9, ny = dx / L * 9;
              return <g key={i}><line x1={a.x + nx} y1={a.y + ny} x2={b.x + nx} y2={b.y + ny} stroke={lc} strokeWidth={5} /><line x1={a.x - nx} y1={a.y - ny} x2={b.x - nx} y2={b.y - ny} stroke={lc} strokeWidth={5} />
                <path d={Array.from({length: 9}, (_, k) => `${k ? 'L' : 'M'}${a.x + dx * (0.25 + k * 0.06) + nx * (k % 2 ? 2.4 : 1.6)},${a.y + dy * (0.25 + k * 0.06) + ny * (k % 2 ? 2.4 : 1.6)}`).join(' ')} fill="none" stroke={rgba(lc, 0.7)} strokeWidth={3} /></g>;
            })}
            <g transform={`translate(${p.t.x},${p.t.y}) rotate(${-(t1 + t2) + 90})`}>
              <path d="M-20,0 L-70,110 L70,110 L20,0 Z" fill={rgba(lc, 0.15)} stroke={lc} strokeWidth={5} />
            </g>
            <circle cx={p.b.x} cy={p.b.y} r={12} fill={lc} /><circle cx={p.j.x} cy={p.j.y} r={12} fill={lc} />
          </g>
          {morph > 0 ? <Arm bx={BX} by={BY} L1={L1} L2={L2} t1={t1} t2={t2} o={morph} rings={rings} glow1={S.on('5.92s') && !S.on('8.56s') ? 1 : 0} glow2={S.on('5.92s') && !S.on('8.56s') ? 1 : 0} /> : null}
        </g>
        {/* the insets: revolute and prismatic */}
        {S.on('15.60s') ? (
          <g opacity={S.lin('15.60s', 10)}>
            <rect x={1200} y={250} width={600} height={330} rx={22} fill={rgba(R.paper, 0.05)} stroke={rgba(R.paper, 0.4)} strokeWidth={2} />
            <g transform={`translate(1380,430)`}>
              <rect x={-110} y={-14} width={110} height={28} rx={14} fill={rgba(R.act, 0.8)} />
              <g transform={`rotate(${-40 * rev - 20})`}><rect x={0} y={-12} width={130} height={24} rx={12} fill={R.act} /></g>
              <circle r={22} fill={C.bg} stroke={R.geo} strokeWidth={6} />
              <path d={`M${80 * Math.cos(rad(-15))},${80 * Math.sin(rad(-15))} A80,80 0 0 0 ${80 * Math.cos(rad(-75))},${80 * Math.sin(rad(-75))}`} fill="none" stroke={R.geo} strokeWidth={5} />
              <polygon points="0,0 -16,-8 -16,8" fill={R.geo} transform={`translate(${80 * Math.cos(rad(-75))},${80 * Math.sin(rad(-75))}) rotate(-165)`} />
            </g>
          </g>
        ) : null}
        {S.on('18.80s') ? (
          <g opacity={S.lin('18.80s', 10)}>
            <rect x={1200} y={610} width={600} height={360} rx={22} fill={rgba(R.paper, 0.05)} stroke={rgba(R.paper, 0.4)} strokeWidth={2} />
            {/* the drawer on its runners */}
            <rect x={1240} y={700} width={260} height={110} rx={8} fill="none" stroke={R.paper} strokeWidth={4} />
            <line x1={1250} y1={790} x2={1490 + 0} y2={790} stroke={R.geo} strokeWidth={4} />
            <g transform={`translate(${110 * drawer},0)`}>
              <rect x={1250} y={712} width={240} height={86} rx={6} fill={rgba(R.act, 0.35)} stroke={R.act} strokeWidth={4} />
              <rect x={1478} y={744} width={14} height={22} rx={4} fill={R.act} />
            </g>
            <line x1={1520} y1={680} x2={1600} y2={680} stroke={R.geo} strokeWidth={5} /><polygon points="1616,680 1598,670 1598,690" fill={R.geo} />
            {/* the telescoping curtain rod */}
            <rect x={1240} y={880} width={200} height={20} rx={10} fill={rgba(R.paper, 0.3)} stroke={R.paper} strokeWidth={3} />
            <rect x={1420} y={884} width={60 + 200 * rod} height={12} rx={6} fill={R.act} />
            {S.on('21.76s') ? <text x={1240} y={940} fill={R.dim} fontFamily={FONT} fontWeight={600} fontSize={24}>curtain rod</text> : null}
          </g>
        ) : null}
      </Svg>
      <Tx x={1230} y={270} at="15.60s" s={32} w={800} c={R.geo}>revolute: rotates</Tx>
      <Tx x={1230} y={630} at="18.80s" s={32} w={800} c={R.geo}>prismatic: slides</Tx>
      {S.on('5.92s') ? <><Tx x={m1.x - 150} y={m1.y - 20} at="5.92s" s={32} w={800} c={R.act}>link</Tx><Tx x={m2.x + 26} y={m2.y - 64} at="5.92s" s={32} w={800} c={R.act}>link</Tx></> : null}
      {S.on('8.56s') ? <><Tx x={p.j.x + 34} y={p.j.y - 24} at="8.56s" s={32} w={800} c={R.geo}>joint</Tx><Tx x={p.b.x + 54} y={p.b.y + 4} at="8.56s" s={32} w={800} c={R.geo}>joint</Tx></> : null}
      <Tx x={560} y={930} at="11.44s" center s={28} w={600} c={R.dim} width={1000}>a joint lets one link move relative to the one before it</Tx>
    </>
  );
};

// ------------------------------------------------------------------ S4-2 · end-effector and workspace
const sector = (cx: number, cy: number, r0: number, r1: number, a0: number, a1: number) => {
  const P = (r: number, a: number) => `${cx + r * Math.cos(rad(a))},${cy - r * Math.sin(rad(a))}`;
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M${P(r1, a0)} A${r1},${r1} 0 ${large} 0 ${P(r1, a1)} L${P(r0, a1)} A${r0},${r0} 0 ${large} 1 ${P(r0, a0)} Z`;
};
export const F18: React.FC = () => {
  const S = useS();
  const BX = 960, BY = 900, L1 = 300, L2 = 200;
  const push = S.on('1.12s') ? S.ease('1.12s', 26) * (S.on('10.40s') ? 1 - S.ease('10.40s', 26) : 1) : 0;
  // the sweep: t1 follows the painted edge, t2 swings fast so the tip covers every radius
  const paint = S.on('13.76s') ? clamp01(S.lin('13.76s', S.at('17.68s') - S.at('13.76s'))) : 0;
  let t1 = 55, t2 = -45;
  if (S.on('10.40s')) { t1 = 55 + osc(S, '10.40s', 40, 25); t2 = -45 + osc(S, '10.40s', 20, 60, 1); }
  if (S.on('13.76s')) { t1 = 180 * paint; t2 = Math.sin(S.f / 4) * 170; }
  if (S.on('17.68s')) { t1 = lerp(180, 60, S.ease('17.68s', 30)); t2 = lerp(Math.sin(S.at('17.68s') / 4) * 170, -50, S.ease('17.68s', 20)); }
  const cupA = 35, cupR = 610;
  if (S.on('22.44s')) { const s = S.ease('22.44s', 8); t1 = lerp(t1, cupA, s); t2 = lerp(t2, 0, s); }
  else if (S.on('20.50s')) { const s = S.ease('20.50s', 40); t1 = lerp(t1, cupA + 8, s); t2 = lerp(t2, -30, s); }
  const p = armPts(BX, BY, L1, L2, t1, t2);
  const tip0 = armPts(BX, BY, L1, L2, 55, -45).t;
  const sc = 1 + 0.9 * push;
  const tool = S.on('9.44s') || S.on('7.12s') ? 'nozzle' : S.on('6.00s') ? 'torch' : S.on('5.20s') ? 'gripper' : null;
  const toolKey = tool === 'nozzle' ? '7.12s' : tool === 'torch' ? '6.00s' : '5.20s';
  const toolEl = tool === 'gripper' ? <g stroke={R.act} strokeWidth={7} fill="none" strokeLinecap="round"><path d="M0,0 L18,0 M18,-20 L18,20 M18,-20 L44,-20 M18,20 L44,20" /></g>
    : tool === 'torch' ? <g><rect x={0} y={-10} width={46} height={20} rx={4} fill={R.slate} /><path d="M46,0 l16,-8 l-4,8 l12,0 l-12,6 l4,8 Z" fill="#ff8a3d" /></g>
      : tool === 'nozzle' ? <g><rect x={0} y={-12} width={30} height={24} rx={4} fill={R.slate} /><path d="M30,-6 L48,-3 L48,3 L30,6 Z" fill={R.paper} /></g> : null;
  const toolLabel = tool === 'gripper' ? 'a gripper' : tool === 'torch' ? 'a welding torch' : tool === 'nozzle' ? 'a paint nozzle' : '';
  const glowTip = S.on('3.92s') ? S.lin('3.92s', 10) : 0;
  return (
    <>
      <H color={C.violet} at="0.10s">End-effector and workspace</H>
      <Notes items={[{t: 'illustration', at: '5.20s'}]} />
      <div style={{position: 'absolute', inset: 0, transform: `translate(${(960 - tip0.x) * push}px, ${(600 - tip0.y) * push}px) scale(${sc})`, transformOrigin: `${tip0.x}px ${tip0.y}px`}}>
        <Svg>
          <line x1={300} y1={BY + 34} x2={1620} y2={BY + 34} stroke={R.paper} strokeWidth={4} />
          {paint > 0 ? <path d={sector(BX, BY, Math.abs(L1 - L2), L1 + L2, 0, Math.max(0.5, 180 * paint))} fill={rgba(R.geo, 0.28)} stroke={rgba(R.geo, 0.8)} strokeWidth={3} /> : null}
          {S.on('13.76s') && paint < 1 ? Array.from({length: 6}, (_, i) => <circle key={i} cx={p.t.x + Math.cos(rad(-p.a)) * (40 + i * 8) + Math.sin(S.f + i) * 6} cy={p.t.y + Math.sin(rad(-p.a)) * (40 + i * 8) + Math.cos(S.f * 1.3 + i) * 6} r={4} fill={R.geo} opacity={0.7} />) : null}
          {glowTip > 0 ? <circle cx={p.t.x} cy={p.t.y} r={34} fill={rgba(R.read, 0.3 * glowTip)} /> : null}
          <Arm bx={BX} by={BY} L1={L1} L2={L2} t1={t1} t2={t2} tool={toolEl} />
          {S.on('19.92s') ? (
            <g opacity={S.lin('19.92s', 10)} transform={`translate(${BX + cupR * Math.cos(rad(cupA))},${BY - cupR * Math.sin(rad(cupA))})`}>
              <path d="M-26,-34 L26,-34 L20,30 L-20,30 Z" fill={rgba(R.paper, 0.15)} stroke={R.paper} strokeWidth={4} />
              <path d="M26,-20 q22,4 16,24 q-4,10 -18,10" fill="none" stroke={R.paper} strokeWidth={4} />
            </g>
          ) : null}
          {S.on('17.68s') ? (
            <g opacity={S.lin('17.68s', 10)}>
              <line x1={BX} y1={BY + 60} x2={BX + 100} y2={BY + 60} stroke={R.geo} strokeWidth={3} />
              <line x1={BX} y1={BY + 96} x2={BX + 500} y2={BY + 96} stroke={R.geo} strokeWidth={3} />
            </g>
          ) : null}
        </Svg>
        {tool && push > 0.5 ? <div style={{position: 'absolute', left: tip0.x + 70, top: tip0.y + 40, opacity: S.lin(toolKey, 6), ...txt(26, 700, C.text)}}>{toolLabel}</div> : null}
        {glowTip > 0 && push > 0.5 ? <div style={{position: 'absolute', left: tip0.x - 60, top: tip0.y - 90, opacity: glowTip, ...txt(30, 800, R.read)}}>end-effector</div> : null}
      </div>
      <Tx x={BX + 110} y={BY + 40} at="17.68s" s={22} w={600} c={R.geo} mono>|L1 − L2|</Tx>
      <Tx x={BX + 510} y={BY + 76} at="17.68s" s={22} w={600} c={R.geo} mono>L1 + L2</Tx>
      <Tx x={BX} y={330} at="16.56s" center s={40} w={800} c={R.geo} width={600}>workspace</Tx>
      <Tx x={BX} y={380} at="17.68s" center s={30} w={600} c={C.text} width={700}>every place it can reach</Tx>
      <Tx x={1480} y={420} at="22.44s" s={28} w={700} c={R.bad}>out of reach</Tx>
      {push > 0.1 && !S.on('10.40s') ? null : null}
    </>
  );
};

// ------------------------------------------------------------------ S4-3 · the tiled kitchen corner
const O = {x: 960, y: 500};
const P3 = (x: number, y: number, z: number) => ({x: O.x - 62 * x + 62 * y, y: O.y + 35 * x + 35 * y - 62 * z});
const Mug: React.FC<{x: number; y: number; rot?: number; sx?: number; sy?: number; mark?: number}> = ({x, y, rot = 0, sx = 1, sy = 1, mark = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${sx},${sy})`}>
    <path d="M-24,-30 L24,-30 L20,28 L-20,28 Z" fill={rgba(R.paper, 0.2)} stroke={C.text} strokeWidth={4} />
    <path d="M24,-18 q22,2 18,22 q-4,12 -20,10" fill="none" stroke={mark > 0 ? mix(C.text, R.read, mark) : C.text} strokeWidth={mark > 0 ? 6 : 4} />
  </g>
);
export const F19: React.FC = () => {
  const S = useS();
  const N = 6, Z = 4;
  const mug = P3(4, 3, 2);
  // orientation: the mug turns about each axis in turn
  const tA = S.on('13.52s') ? S.lin('13.52s', 18) : 0, tB = S.on('13.52s', 18) ? S.lin('13.52s', 18, 18) : 0, tC = S.on('13.52s', 36) ? S.lin('13.52s', 18, 36) : 0;
  let rot = Math.sin(tA * Math.PI * 2) * 30, sx = 1 - 0.8 * Math.sin(tB * Math.PI), sy = 1 - 0.8 * Math.sin(tC * Math.PI);
  // degrees of freedom: the bubble's three slides, then the mug's three slides and three turns
  const bub = (k: string, dx: number, dy: number, dz: number) => (S.on(k) ? Math.sin(Math.PI * S.lin(k, 14)) : 0);
  const b0 = P3(2, 4, 3);
  const bx = bub('28.96s', 1, 0, 0), by = bub('29.52s', 0, 1, 0), bz = bub('30.08s', 0, 0, 1);
  const bp = {x: b0.x - 62 * bx + 62 * by, y: b0.y + 35 * bx + 35 * by - 62 * bz};
  const solid = S.on('31.12s');
  let mp = mug;
  if (solid) {
    const s = (k: string, d: number) => (S.on(k, d) ? Math.sin(Math.PI * S.lin(k, 8, d)) : 0);
    const mx = s('33.28s', 0), my = s('33.28s', 8), mz = s('33.28s', 16);
    mp = {x: mug.x - 40 * mx + 40 * my, y: mug.y + 22 * mx + 22 * my - 40 * mz};
    const r = (d: number) => (S.on('34.48s', d) ? Math.sin(Math.PI * 2 * S.lin('34.48s', 8, d)) : 0);
    rot = r(0) * 30; sx = 1 - 0.7 * Math.abs(r(8)); sy = 1 - 0.7 * Math.abs(r(16));
  }
  const tally = S.on('34.48s', 16) ? 6 : S.on('33.28s') ? 3 + Math.min(3, Math.floor((S.f - S.at('33.28s')) / 8) + 1) : S.on('30.08s') ? 3 : S.on('29.52s') ? 2 : S.on('28.96s') ? 1 : S.on('23.76s') ? 0 : -1;
  const count = (k: string, n: number, axis: 'x' | 'y' | 'z') => S.on(k) ? Array.from({length: n}, (_, i) => {
    const q = axis === 'x' ? P3(i + 0.5, 0, 0) : axis === 'y' ? P3(0, i + 0.5, 0) : P3(0, 0, i + 0.5);
    const off = axis === 'x' ? {x: -30, y: 30} : axis === 'y' ? {x: 30, y: 30} : {x: -30, y: 0};
    return <text key={axis + i} x={q.x + off.x} y={q.y + off.y + 10} textAnchor="middle" fill={R.geo} fontFamily={MONO} fontWeight={700} fontSize={26} opacity={S.lin(k, 4, i * 3)}>{i + 1}</text>;
  }) : null;
  const axesO = S.on('2.40s') ? S.ease('2.40s', 16) : 0;
  const pos = S.on('16.24s') ? S.ease('16.24s', 16) : 0;
  return (
    <>
      <H color={C.violet} at="0.10s">Position, orientation, pose, degrees of freedom</H>
      <Notes items={[{t: 'illustration', at: '0.48s'}, {t: 'for example', at: '4.64s'}]} />
      <Svg>
        <g opacity={S.lin('0.48s', 12)}>
          {/* tiles: floor, left wall (y = 0), right wall (x = 0) */}
          {Array.from({length: N + 1}, (_, i) => <g key={i} stroke={rgba(R.paper, 0.28)} strokeWidth={2}>
            <line x1={P3(i, 0, 0).x} y1={P3(i, 0, 0).y} x2={P3(i, N, 0).x} y2={P3(i, N, 0).y} />
            <line x1={P3(0, i, 0).x} y1={P3(0, i, 0).y} x2={P3(N, i, 0).x} y2={P3(N, i, 0).y} />
            <line x1={P3(i, 0, 0).x} y1={P3(i, 0, 0).y} x2={P3(i, 0, Z).x} y2={P3(i, 0, Z).y} />
            <line x1={P3(0, i, 0).x} y1={P3(0, i, 0).y} x2={P3(0, i, Z).x} y2={P3(0, i, Z).y} />
          </g>)}
          {Array.from({length: Z + 1}, (_, k) => <g key={k} stroke={rgba(R.paper, 0.28)} strokeWidth={2}>
            <line x1={P3(0, 0, k).x} y1={P3(0, 0, k).y} x2={P3(N, 0, k).x} y2={P3(N, 0, k).y} />
            <line x1={P3(0, 0, k).x} y1={P3(0, 0, k).y} x2={P3(0, N, k).x} y2={P3(0, N, k).y} />
          </g>)}
        </g>
        {axesO > 0 ? (
          <g opacity={axesO} stroke={R.geo} strokeWidth={6} strokeLinecap="round">
            <line x1={O.x} y1={O.y} x2={P3(N * axesO, 0, 0).x} y2={P3(N * axesO, 0, 0).y} />
            <line x1={O.x} y1={O.y} x2={P3(0, N * axesO, 0).x} y2={P3(0, N * axesO, 0).y} />
            <line x1={O.x} y1={O.y} x2={P3(0, 0, Z * axesO).x} y2={P3(0, 0, Z * axesO).y} />
            <text x={P3(N, 0, 0).x - 30} y={P3(N, 0, 0).y + 30} fill={R.geo} stroke="none" fontFamily={MONO} fontWeight={700} fontSize={34}>x</text>
            <text x={P3(0, N, 0).x + 14} y={P3(0, N, 0).y + 30} fill={R.geo} stroke="none" fontFamily={MONO} fontWeight={700} fontSize={34}>y</text>
            <text x={P3(0, 0, Z).x + 14} y={P3(0, 0, Z).y + 4} fill={R.geo} stroke="none" fontFamily={MONO} fontWeight={700} fontSize={34}>z</text>
          </g>
        ) : null}
        {S.on('3.48s') ? (
          <g stroke={R.geo} strokeWidth={3} strokeDasharray="8 7" opacity={S.lin('3.48s', 10) * (solid ? 0.3 : 1)}>
            <line x1={mug.x} y1={mug.y} x2={P3(4, 3, 0).x} y2={P3(4, 3, 0).y} />
            <line x1={mug.x} y1={mug.y} x2={P3(4, 0, 2).x} y2={P3(4, 0, 2).y} />
            <line x1={mug.x} y1={mug.y} x2={P3(0, 3, 2).x} y2={P3(0, 3, 2).y} />
          </g>
        ) : null}
        {count('4.64s', 4, 'x')}{count('5.04s', 3, 'y')}{count('5.60s', 2, 'z')}
        {/* orientation: three curved arrows round three axes through the mug */}
        {S.on('10.80s') && !solid ? (
          <g fill="none" stroke={R.read} strokeWidth={4} opacity={S.lin('10.80s', 10)}>
            <ellipse cx={mug.x} cy={mug.y} rx={70} ry={20} />
            <ellipse cx={mug.x} cy={mug.y} rx={20} ry={70} />
            <ellipse cx={mug.x} cy={mug.y} rx={58} ry={58} transform={`rotate(30 ${mug.x} ${mug.y})`} strokeDasharray="10 8" />
          </g>
        ) : null}
        <Mug x={mp.x} y={mp.y} rot={rot} sx={sx} sy={sy} mark={S.on('9.52s') ? S.lin('9.52s', 8) : 0} />
        {/* the soap bubble: a point */}
        {S.on('25.36s') && !solid ? <g opacity={S.lin('25.36s', 10)}><circle cx={bp.x} cy={bp.y} r={26} fill={rgba('#cfe8ff', 0.12)} stroke="#cfe8ff" strokeWidth={3} /><circle cx={bp.x - 8} cy={bp.y - 9} r={6} fill="#ffffff" opacity={0.8} /></g> : null}
      </Svg>
      {/* the readouts */}
      <Tx x={110} y={300 + 60 * pos} at="6.32s" s={36} w={700} c={C.text} mono><span style={{color: R.geo}}>position:</span> (4, 3, 2)</Tx>
      <Tx x={110} y={400 + 10 * pos} at="13.52s" s={34} w={700} c={C.text}><span style={{color: R.read}}>orientation:</span></Tx>
      <Tx x={110} y={448 + 10 * pos} at="13.52s" s={34} w={600} c={C.text}>three angles <span style={{fontFamily: MONO}}>α, β, γ</span></Tx>
      {pos > 0 ? <div style={{position: 'absolute', left: 92, top: 340, width: 8, height: 180, borderRadius: 4, background: C.green, opacity: pos}} /> : null}
      <Tx x={110} y={530} at="19.28s" s={40} w={800} c={C.green}>pose</Tx>
      <Tx x={110} y={584} at="19.28s" s={26} w={600} c={R.dim} mono>3 + 3 = 6 numbers</Tx>
      {tally >= 0 ? (
        <div style={{position: 'absolute', left: 1400, top: 300, width: 420, opacity: S.lin('23.76s', 10)}}>
          <div style={{...txt(34, 800, C.text)}}>degrees of freedom</div>
          <div style={{marginTop: 10, ...txt(120, 800, C.green, true)}}>{tally}</div>
          <div style={{...txt(28, 600, R.dim), whiteSpace: 'normal'}}>{solid ? 'a solid object: three slides, three turns' : S.on('25.36s') ? 'a point: slides along x, y, z' : ''}</div>
        </div>
      ) : null}
    </>
  );
};

// ------------------------------------------------------------------ S4-4 · the plug and the socket
const ik = (bx: number, by: number, L1: number, L2: number, tx: number, ty: number, up: boolean) => {
  const dx = tx - bx, dy = by - ty, d2 = dx * dx + dy * dy;
  const c2 = clamp01((d2 - L1 * L1 - L2 * L2) / (2 * L1 * L2) * 0.5 + 0.5) * 2 - 1;
  const t2 = (up ? -1 : 1) * Math.acos(c2) * 180 / Math.PI;
  const t1 = (Math.atan2(dy, dx) - Math.atan2(L2 * Math.sin(rad(t2)), L1 + L2 * Math.cos(rad(t2)))) * 180 / Math.PI;
  return {t1, t2};
};
const Plug: React.FC<{c?: string}> = ({c = R.paper}) => (
  <g><rect x={0} y={-22} width={60} height={44} rx={8} fill={rgba(c, 0.25)} stroke={c} strokeWidth={4} /><line x1={60} y1={-10} x2={86} y2={-10} stroke={c} strokeWidth={6} /><line x1={60} y1={10} x2={86} y2={10} stroke={c} strokeWidth={6} /></g>
);
export const F20: React.FC = () => {
  const S = useS();
  const BX = 520, BY = 800, L1 = 300, L2 = 240, SX = 1090, SY = 520;
  const MOUNT = 90; // the plug is held across the hand: with two joints its direction is not free
  const target = {x: SX - 96, y: SY};
  const rest = {t1: 30, t2: 40};
  const solA = ik(BX, BY, L1, L2, target.x, target.y, true), solB = ik(BX, BY, L1, L2, target.x, target.y, false);
  const go = S.on('11.12s') ? S.ease('11.12s', 22) : 0;
  const other = S.on('12.24s', 14) ? S.ease('12.24s', 20, 14) : 0;
  const t1 = lerp(rest.t1, solA.t1, go), t2 = lerp(rest.t2, solA.t2, go);
  const six = S.on('17.60s') ? S.lin('17.60s', 10) : 0;
  const two = 1 - six;
  // the six-joint arm (side view): reach, then turn the wrist and plug in
  const reach = S.on('23.36s') ? S.ease('23.36s', 26) : 0;
  const face = S.on('24.40s') ? S.ease('24.40s', 20) : 0;
  const plugIn = S.on('24.40s', 22) ? S.ease('24.40s', 12, 22) : 0;
  const j = [{x: 520, y: 900}, {x: 520, y: 840}, {x: 520, y: 760}];
  const elbow = {x: lerp(640, 760, reach), y: lerp(520, 470, reach)};
  const w4 = {x: lerp(760, 930, reach), y: lerp(560, 510, reach)};
  const w5 = {x: lerp(800, 962, reach), y: lerp(590, 520, reach)};
  const w6 = {x: lerp(820, 990, reach) + 24 * plugIn, y: lerp(610, 520, reach)};
  const sixJ = [j[1], j[2], elbow, w4, w5, w6];
  const plugA6 = lerp(-90, 0, face);
  const lit = (i: number) => S.on('17.60s', i * 2);
  const ws = S.on('27.04s') ? S.lin('27.04s', 14) : 0;
  return (
    <>
      <H color={C.violet} at="0.10s">Why arms have six joints</H>
      <Notes items={[{t: 'illustration', at: '4.56s'}]} />
      <Tx x={960} y={226} at="3.20s" center s={34} w={700} c={C.text} width={1400}>degrees of freedom: usually the number of joints</Tx>
      <Svg>
        {/* the wall with its socket */}
        <g opacity={S.lin('4.56s', 12)}>
          <rect x={1140} y={300} width={30} height={680} fill={rgba(R.paper, 0.2)} stroke={R.paper} strokeWidth={3} />
          <rect x={1100} y={SY - 46} width={44} height={92} rx={10} fill={C.panel} stroke={R.paper} strokeWidth={4} />
          <rect x={1104} y={SY - 16} width={20} height={8} fill={C.bg} /><rect x={1104} y={SY + 8} width={20} height={8} fill={C.bg} />
        </g>
        {/* the plane, two joints */}
        {two > 0 ? (
          <g opacity={two * S.lin('4.56s', 12)}>
            {S.on('6.88s') ? <g opacity={S.lin('6.88s', 12)}>{Array.from({length: 12}, (_, i) => <line key={'v' + i} x1={180 + i * 80} y1={320} x2={180 + i * 80} y2={980} stroke={rgba(R.geo, 0.18)} strokeWidth={2} />)}{Array.from({length: 9}, (_, i) => <line key={'h' + i} x1={180} y1={340 + i * 80} x2={1100} y2={340 + i * 80} stroke={rgba(R.geo, 0.18)} strokeWidth={2} />)}<rect x={180} y={320} width={920} height={660} fill={rgba(R.geo, 0.05)} /></g> : null}
            {other > 0 ? <Arm bx={BX} by={BY} L1={L1} L2={L2} t1={lerp(t1, solB.t1, other)} t2={lerp(t2, solB.t2, other)} dashed o={0.8} base={false} tool={<g transform={`rotate(${-MOUNT})`}><Plug c={R.bad} /></g>} /> : null}
            <Arm bx={BX} by={BY} L1={L1} L2={L2} t1={t1} t2={t2} base={false} tool={<g transform={`rotate(${-MOUNT})`}><Plug c={S.on('12.24s') ? R.bad : R.paper} /></g>} />
          </g>
        ) : null}
        {S.on('14.40s') && two > 0 ? <Cross x={target.x - 60} y={target.y - 150} s={46} o={S.lin('14.40s', 6) * two} /> : null}
        {/* the six-joint arm */}
        {six > 0 ? (
          <g opacity={six}>
            {ws > 0 ? <path d={`M520,900 m-460,0 a460,460 0 0 1 920,0 Z`} fill={rgba(R.geo, 0.1 * ws)} stroke={rgba(R.geo, 0.4 * ws)} strokeWidth={2} /> : null}
            <path d="M440,940 L600,940 L580,900 L460,900 Z" fill={rgba(R.slate, 0.3)} stroke={R.slate} strokeWidth={3} />
            <polyline points={[j[1], j[2], elbow, w4, w5, w6].map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke={R.act} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
            <g transform={`translate(${w6.x},${w6.y}) rotate(${plugA6})`}><Plug c={plugIn > 0.5 ? C.green : R.paper} /></g>
            {sixJ.map((p, i) => (
              <g key={i}>
                <circle cx={p.x} cy={p.y} r={20} fill={lit(i) ? R.geo : C.bg} stroke={R.geo} strokeWidth={4} />
                <text x={p.x + (i >= 3 ? 0 : -38)} y={p.y + (i >= 3 ? -30 - (i - 3) * 0 : 9)} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={24} transform={i >= 3 ? `translate(${(i - 4) * 30},${-6})` : undefined}>{i + 1}</text>
              </g>
            ))}
          </g>
        ) : null}
      </Svg>
      {/* tallies */}
      <div style={{position: 'absolute', left: 1300, top: 330, width: 520, opacity: S.on('8.24s') ? S.lin('8.24s', 10) : 0}}>
        <div style={{...txt(32, 800, C.text)}}>{six > 0.5 ? 'six joints' : 'two joints, flat plane'}</div>
        <div style={{...txt(110, 800, six > 0.5 ? C.green : R.geo, true)}}>{six > 0.5 ? 6 : 2}</div>
        <div style={{...txt(28, 600, R.dim)}}>degrees of freedom</div>
      </div>
      <Tx x={1300} y={620} at="14.40s" out="17.60s" s={32} w={700} c={R.bad}>can't choose which way it faces</Tx>
      <div style={{position: 'absolute', left: 1300, top: 640, display: 'flex', gap: 10}}>
        {['x', 'y', 'z', 'α', 'β', 'γ'].map((c, i) => S.on('20.12s', i * 3) ? <div key={c} style={{width: 72, height: 72, borderRadius: 12, border: `3px solid ${i < 3 ? R.geo : R.read}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin('20.12s', 6, i * 3), ...txt(36, 700, C.text, true)}}>{c}</div> : null)}
      </div>
      <Tx x={1300} y={730} at="20.12s" s={26} w={600} c={R.dim}>a full pose: six numbers</Tx>
      <Tx x={1300} y={800} at="24.40s" d={22} s={30} w={700} c={C.green}>reaches the point and faces it</Tx>
      <Tx x={520} y={960} at="27.04s" center s={26} w={600} c={R.geo} width={600}>workspace</Tx>
    </>
  );
};

// ------------------------------------------------------------------ S4-5 · kinematics, dynamics, and three more words
const SAMPLES = Array.from({length: 13}, (_, i) => i / 12);
const ez = (u: number) => u * u * (3 - 2 * u);
export const F21: React.FC = () => {
  const S = useS();
  const BX = 700, BY = 800, L1 = 270, L2 = 220;
  const A = {t1: 100, t2: -70}, B = {t1: 35, t2: -15};
  const wire = (S.on('2.96s') ? S.ease('2.96s', 12) : 0) * (S.on('9.84s') ? 1 - S.ease('9.84s', 14) : 1);
  const m1 = S.on('4.16s') ? ez(S.lin('4.16s', 40)) : 0;
  const replay = S.on('14.16s');
  const m2 = replay ? ez(S.lin('14.16s', 40)) : 0;
  const m = replay ? m2 : S.on('9.84s') ? 1 : m1;
  const t1 = replay ? lerp(A.t1, B.t1, m2) : lerp(A.t1, B.t1, m), t2 = replay ? lerp(A.t2, B.t2, m2) : lerp(A.t2, B.t2, m);
  const p = armPts(BX, BY, L1, L2, t1, t2);
  const path = SAMPLES.map(u => armPts(BX, BY, L1, L2, lerp(A.t1, B.t1, ez(u)), lerp(A.t2, B.t2, ez(u))).t);
  const bag = S.on('11.20s') ? S.lin('11.20s', 10) : 0;
  const bars = S.on('13.44s') ? S.lin('13.44s', 8) : 0;
  const rise = replay ? Math.sin(Math.PI * clamp01(S.lin('14.16s', 40))) : 0;
  const hold = S.on('16.48s') ? 1 : 0;
  const shoulderH = 60 + 90 * Math.max(rise, hold * (S.on('18.16s') ? 1 : 0.6)) + (S.on('18.16s') ? 40 * S.ease('18.16s', 10) : 0);
  const elbowH = 40 + 50 * Math.max(rise, hold * 0.6);
  const small = S.on('18.96s') ? S.ease('18.96s', 20) : 0;
  const card = (i: number, k: string, title: string, body: React.ReactNode) => S.on(k) ? (
    <div key={i} style={{position: 'absolute', left: 110 + i * 580, top: 600, width: 540, height: 390, opacity: S.lin(k, 10), borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(R.act, 0.5)}`, borderTop: `6px solid ${R.act}`}}>
      <div style={{position: 'absolute', left: 26, top: 16, ...txt(36, 800, C.text)}}>{title}</div>
      <svg width={540} height={390} style={{position: 'absolute', left: 0, top: 0}}>{body}</svg>
    </div>
  ) : null;
  const motorA = S.on('24.32s') ? (S.f - S.at('24.32s')) * 14 : 0;
  const oil = S.on('25.04s') ? S.ease('25.04s', 14) : 0;
  const air = S.on('25.87s') ? S.ease('25.87s', 10) : 0;
  const therm = S.on('28.16s') ? S.ease('28.16s', 30) : 0;
  const volt = S.on('29.68s') ? S.lin('29.68s', 18) : 0;
  const slow = S.on('35.60s') ? S.ease('35.60s', 14) : 0;
  return (
    <>
      <H color={C.violet} at="0.10s">Kinematics, dynamics, and three more words</H>
      <Notes items={[{t: 'illustration', at: '11.20s'}]} />
      <div style={{position: 'absolute', inset: 0, transform: `translate(${lerp(0, 260, small)}px, 0px) scale(${lerp(1, 0.5, small)})`, transformOrigin: '700px 300px', opacity: S.lin('2.00s', 12)}}>
        <Svg>
          <line x1={360} y1={BY + 34} x2={1080} y2={BY + 34} stroke={R.paper} strokeWidth={4} />
          {S.on('7.52s') ? path.map((q, i) => i <= Math.round(12 * (replay ? 1 : m1)) || S.on('9.84s') ? <circle key={i} cx={q.x} cy={q.y} r={6} fill={R.geo} opacity={S.on('9.84s') ? 0.35 : 0.9} /> : null) : null}
          {S.on('8.88s') && !S.on('9.84s') ? [5, 6, 7].map(i => { const a = path[i], b = path[i + 1]; return <line key={i} x1={a.x} y1={a.y - 30} x2={b.x} y2={b.y - 30} stroke={R.read} strokeWidth={4} markerEnd="" />; }) : null}
          {S.on('8.88s') && !S.on('9.84s') ? <text x={path[6].x} y={path[6].y - 50} textAnchor="middle" fill={R.read} fontFamily={FONT} fontWeight={700} fontSize={26}>fast</text> : null}
          <Arm bx={BX} by={BY} L1={L1} L2={L2} t1={t1} t2={t2} wire={wire} rings={wire > 0.5 ? 0 : 1} />
          {bag > 0 ? (
            <g opacity={bag}>
              <line x1={p.t.x} y1={p.t.y} x2={p.t.x} y2={p.t.y + 50} stroke={R.paper} strokeWidth={3} />
              <path d={`M${p.t.x - 40},${p.t.y + 50} L${p.t.x + 40},${p.t.y + 50} L${p.t.x + 48},${p.t.y + 130} L${p.t.x - 48},${p.t.y + 130} Z`} fill={rgba(R.paper, 0.2)} stroke={R.paper} strokeWidth={4} />
              <path d={`M${p.t.x - 20},${p.t.y + 50} q20,-28 40,0`} fill="none" stroke={R.paper} strokeWidth={3} />
            </g>
          ) : null}
          {bars > 0 ? (
            <g opacity={bars}>
              <rect x={BX - 80} y={BY - shoulderH} width={26} height={shoulderH} rx={6} fill={R.read} />
              <rect x={p.j.x + 30} y={p.j.y - elbowH} width={22} height={elbowH} rx={6} fill={R.read} />
            </g>
          ) : null}
          {S.on('16.48s') ? (
            <g opacity={S.lin('16.48s', 8)} stroke={R.slate} strokeWidth={4}>
              {[{x: p.t.x, y: p.t.y + 140}, {x: (BX + p.j.x) / 2, y: (BY + p.j.y) / 2}, {x: (p.j.x + p.t.x) / 2, y: (p.j.y + p.t.y) / 2}].map((q, i) => (
                <g key={i}><line x1={q.x} y1={q.y} x2={q.x} y2={q.y + 60} /><polygon points={`${q.x},${q.y + 76} ${q.x - 9},${q.y + 58} ${q.x + 9},${q.y + 58}`} fill={R.slate} stroke="none" /></g>
              ))}
            </g>
          ) : null}
        </Svg>
        {S.on('6.40s') && !S.on('9.84s') ? (
          <>
            <div style={{position: 'absolute', left: BX + 40, top: BY - 70, ...txt(28, 700, R.geo, true)}}>θ1 = {Math.round(t1)}°</div>
            <div style={{position: 'absolute', left: p.j.x + 34, top: p.j.y - 20, ...txt(28, 700, R.geo, true)}}>θ2 = {Math.round(t2)}°</div>
          </>
        ) : null}
        {S.on('18.16s') && small < 0.5 ? <div style={{position: 'absolute', left: BX - 380, top: BY - shoulderH - 10, opacity: 1 - small * 2, ...txt(28, 700, R.read)}}>shoulder: highest</div> : null}
      </div>
      <div style={{opacity: 1 - small}}>
        <Tx x={1200} y={330} at="2.96s" out="9.84s" s={40} w={800} c={R.geo}>kinematics</Tx>
        <Tx x={1200} y={386} at="2.96s" out="9.84s" s={30} w={500} c={C.text}>motion without forces</Tx>
        <Tx x={1200} y={330} at="9.84s" s={40} w={800} c={R.act}>dynamics</Tx>
        <Tx x={1200} y={386} at="11.20s" s={30} w={500} c={C.text}>adds forces and torques</Tx>
        <Tx x={1200} y={432} at="13.44s" s={30} w={500} c={R.read}>how hard each motor must push</Tx>
        <Tx x={1200} y={478} at="16.48s" s={30} w={500} c={R.slate}>against gravity and its own weight</Tx>
      </div>
      {small > 0.5 ? <Tx x={250} y={420} at="18.96s" s={30} w={600} c={R.dim}>kinematics · dynamics</Tx> : null}
      {card(0, '21.36s', 'actuator', (
        <g>
          <g transform="translate(110,180)"><circle r={50} fill="none" stroke={R.act} strokeWidth={5} /><g transform={`rotate(${motorA})`}><line x1={-36} y1={0} x2={36} y2={0} stroke={R.act} strokeWidth={6} /><line x1={0} y1={-36} x2={0} y2={36} stroke={R.act} strokeWidth={6} /></g></g>
          <text x={110} y={280} textAnchor="middle" fill={S.on('24.32s') ? C.text : R.dim} fontFamily={FONT} fontWeight={600} fontSize={24}>electric</text>
          {[0, 1].map(i => {
            const x = 240 + i * 150, pr = i === 0 ? oil : air, on = i === 0 ? S.on('25.04s') : S.on('25.87s');
            return (
              <g key={i}>
                <rect x={x} y={110} width={60} height={140} rx={6} fill="none" stroke={R.paper} strokeWidth={4} />
                {(() => { const hd = 200 - 60 * pr; return <g>
                  <rect x={x + 4} y={hd + 14} width={52} height={246 - hd - 14} fill={i === 0 ? rgba(R.read, 0.7) : rgba('#dfe9f5', 0.35)} />
                  <rect x={x + 4} y={hd} width={52} height={14} fill={R.act} />
                  <line x1={x + 30} y1={hd} x2={x + 30} y2={hd - 100} stroke={R.act} strokeWidth={8} />
                </g>; })()}
                <text x={x + 30} y={280} textAnchor="middle" fill={on ? C.text : R.dim} fontFamily={FONT} fontWeight={600} fontSize={24}>{i === 0 ? 'hydraulic' : 'pneumatic'}</text>
              </g>
            );
          })}
          <text x={26} y={350} fill={R.dim} fontFamily={FONT} fontWeight={500} fontSize={24}>whatever makes a part move</text>
        </g>
      ))}
      {card(1, '27.12s', 'sensor', (
        <g>
          <rect x={80} y={90} width={34} height={200} rx={17} fill="none" stroke={R.paper} strokeWidth={4} />
          <circle cx={97} cy={300} r={26} fill={R.bad} />
          <rect x={88} y={280 - 170 * (0.25 + 0.6 * therm)} width={18} height={170 * (0.25 + 0.6 * therm)} fill={R.bad} />
          <text x={97} y={355} textAnchor="middle" fill={R.dim} fontFamily={FONT} fontWeight={600} fontSize={22}>temperature</text>
          <line x1={180} y1={280} x2={500} y2={280} stroke={R.dim} strokeWidth={2} />
          {volt > 0 ? <polyline points={Array.from({length: Math.max(2, Math.round(30 * volt))}, (_, i) => `${180 + i * 11},${280 - 40 - 130 * ez(clamp01(i / 30 * 1.1))}`).join(' ')} fill="none" stroke={R.read} strokeWidth={4} /> : null}
          {volt > 0 ? <text x={340} y={320} textAnchor="middle" fill={R.read} fontFamily={FONT} fontWeight={700} fontSize={24}>voltage</text> : null}
          <text x={180} y={130} fill={R.dim} fontFamily={FONT} fontWeight={500} fontSize={24}>a physical quantity</text>
          <text x={180} y={160} fill={R.dim} fontFamily={FONT} fontWeight={500} fontSize={24}>⇒ an electrical signal</text>
        </g>
      ))}
      {card(2, '31.36s', 'co-robot', (
        <g>
          <rect x={40} y={290} width={460} height={16} fill={rgba(R.paper, 0.3)} />
          <path d="M150,290 m-120,0 a120,120 0 0 1 240,0 Z" fill={rgba(R.geo, 0.2)} stroke={rgba(R.geo, 0.6)} strokeWidth={2} />
          <Arm bx={150} by={276} L1={80} L2={64} t1={60} t2={-50} k={0.45} />
          {S.on('35.60s') ? <path d="M330,290 m-130,0 a130,130 0 0 1 260,0 Z" fill={rgba(R.slate, 0.15 * slow)} stroke={R.slate} strokeWidth={3} strokeDasharray="10 8" opacity={slow} /> : null}
          {S.on('35.60s') ? <text x={390} y={140} textAnchor="middle" fill={R.slate} fontFamily={FONT} fontWeight={700} fontSize={22} opacity={slow}>a person's reach</text> : null}
          <g transform="translate(450,82)">
            <path d="M-40,0 A40,40 0 0 1 40,0" fill="none" stroke={R.dim} strokeWidth={4} />
            <line x1={0} y1={0} x2={34 * Math.cos(rad(lerp(30, 160, slow)))} y2={-34 * Math.sin(rad(lerp(30, 160, slow)))} stroke={slow > 0.5 ? C.green : R.read} strokeWidth={4} />
            <text x={0} y={26} textAnchor="middle" fill={slow > 0.5 ? C.green : R.dim} fontFamily={FONT} fontWeight={700} fontSize={22}>{slow > 0.5 ? 'slow' : 'speed'}</text>
          </g>
          <text x={26} y={350} fill={R.dim} fontFamily={FONT} fontWeight={500} fontSize={24}>works right next to people</text>
        </g>
      ))}
    </>
  );
};
void Cap; void Pill; void Tick;
