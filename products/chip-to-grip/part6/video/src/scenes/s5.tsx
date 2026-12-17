// Scenes for section 5: The workbench (S5-1, S5-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {PAPER, LIL, lerp, clamp01, mix, txt, Lbl, Tg, StopTags, Motor, DrawLine, along, polyD} from '../motifs';

type P = [number, number];

// ---------------------------------------------------------------- flat tool icons (local, centred, about 160×100)
const toolIcon = (name: string, c: string) => {
  const s = {fill: 'none', stroke: c, strokeWidth: 4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  const f = rgba(c, 0.25);
  switch (name) {
    case 'vice': return <g><rect x={-60} y={10} width={120} height={26} rx={4} fill={f} {...s} /><rect x={-56} y={-30} width={34} height={40} fill={f} {...s} /><rect x={6} y={-30} width={34} height={40} fill={f} {...s} /><line x1={40} y1={-10} x2={74} y2={-10} {...s} /><line x1={74} y1={-26} x2={74} y2={6} {...s} /></g>;
    case 'screwdrivers': return <g>{[-22, 22].map(dx => <g key={dx} transform={`translate(${dx},0)`}><rect x={-10} y={-44} width={20} height={44} rx={8} fill={f} {...s} /><line x1={0} y1={0} x2={0} y2={40} {...s} /></g>)}</g>;
    case 'wrenches': return <g transform="rotate(-30)"><line x1={-50} y1={0} x2={40} y2={0} {...s} strokeWidth={10} /><path d="M40,-16 a18,18 0 1 1 0,32 l0,-10 l12,0 l0,-12 l-12,0 Z" fill={f} {...s} /></g>;
    case 'saw': return <g><path d="M-70,-10 L50,-10 L50,14 L-70,14 Z" fill={f} {...s} /><path d={Array.from({length: 12}, (_, k) => `${k ? 'L' : 'M'}${-70 + k * 10},${14} l5,8`).join(' ')} {...s} strokeWidth={2.5} /><path d="M50,-14 l26,0 l0,32 l-26,0" fill={f} {...s} /></g>;
    case 'files': return <g><rect x={-60} y={-8} width={90} height={16} rx={3} fill={f} {...s} />{[-50, -38, -26, -14, -2, 10, 22].map(x => <line key={x} x1={x} y1={-8} x2={x + 6} y2={8} stroke={c} strokeWidth={2} />)}<rect x={30} y={-10} width={36} height={20} rx={8} fill={f} {...s} /></g>;
    case 'drill': return <g><rect x={-50} y={36} width={100} height={12} rx={3} fill={f} {...s} /><line x1={-30} y1={36} x2={-30} y2={-46} {...s} strokeWidth={8} /><rect x={-40} y={-50} width={80} height={30} rx={6} fill={f} {...s} /><line x1={20} y1={-20} x2={20} y2={8} {...s} /></g>;
    case 'caliper': return <g><rect x={-70} y={-12} width={140} height={14} fill={f} {...s} /><path d="M-70,-12 L-70,28 L-60,28 L-60,2" {...s} /><rect x={-10} y={-18} width={30} height={26} fill={f} {...s} /><path d="M-6,8 L-6,28 L4,28 L4,8" {...s} /></g>;
    case 'glue': return <g><path d="M-50,-20 L30,-20 L30,6 L-50,6 Z" fill={f} {...s} /><path d="M-10,6 L-20,40 L0,40 L6,6" fill={f} {...s} /><line x1={30} y1={-7} x2={56} y2={-7} {...s} /><line x1={-50} y1={-7} x2={-70} y2={-7} {...s} /></g>;
    case 'goggles': return <g><rect x={-60} y={-18} width={54} height={36} rx={14} fill={f} {...s} /><rect x={6} y={-18} width={54} height={36} rx={14} fill={f} {...s} /><line x1={-6} y1={0} x2={6} y2={0} {...s} /></g>;
    case 'iron': return <g><rect x={-60} y={-12} width={70} height={24} rx={10} fill={f} {...s} /><line x1={10} y1={0} x2={50} y2={0} {...s} /><line x1={50} y1={0} x2={68} y2={0} {...s} strokeWidth={2} /></g>;
    case 'strap': return <g><ellipse cx={-30} cy={0} rx={26} ry={20} fill={f} {...s} /><path d="M-4,0 C20,-20 30,20 54,0" {...s} strokeDasharray="6 5" /><rect x={54} y={-8} width={18} height={16} rx={3} fill={f} {...s} /></g>;
    case 'supply': return <g><rect x={-60} y={-36} width={120} height={72} rx={8} fill={f} {...s} /><rect x={-48} y={-24} width={52} height={24} rx={3} fill="#0d1016" stroke={c} strokeWidth={2} /><circle cx={30} cy={-12} r={9} {...s} /><circle cx={-30} cy={20} r={5} fill={C.red} /><circle cx={-12} cy={20} r={5} fill="#111" stroke={c} strokeWidth={2} /></g>;
    case 'hacksaw': return <g><path d="M-80,-24 L60,-24 L60,10" {...s} /><line x1={-80} y1={-24} x2={-80} y2={10} {...s} /><line x1={-80} y1={8} x2={60} y2={8} {...s} strokeWidth={2.5} /><rect x={60} y={-30} width={24} height={44} rx={8} fill={f} {...s} /></g>;
    default: return null;
  }
};

// ---------------------------------------------------------------- S5-1 The workbench
const MECH: [string, string, string][] = [['vice', 'vice', '5.76s'], ['screwdrivers', 'screwdrivers', '6.52s'], ['wrenches', 'wrenches', '7.56s'], ['saw', 'saw', '8.56s'], ['files', 'files', '9.36s'], ['drill', 'drill press', '10.24s'], ['caliper', 'vernier caliper', '11.36s'], ['glue', 'hot-glue gun', '14.92s'], ['goggles', 'safety goggles', '16.08s']];
const ELEC: [string, string, string][] = [['iron', 'soldering iron', '19.12s'], ['strap', 'anti-static wrist strap', '20.32s'], ['supply', 'bench power supply', '23.60s']];
export const F17: React.FC = () => {
  const S = useS();
  const TB = {x: 760, y: 290, w: 400, h: 230};
  const DC = [LIL, C.amber, C.blue];
  const open = (i: number) => {
    const k = ['s1', 's2', 's3'][i], nk = ['s2', 's3', null][i];
    const o = S.on(k) ? S.ease(k, 14) : 0;
    const cl = nk && S.on(nk) ? S.ease(nk, 10) : 0;
    return o * (1 - cl);
  };
  const tray = (i: number, children: React.ReactNode) => {
    const o = open(i);
    if (o <= 0) return null;
    return (
      <div style={{position: 'absolute', left: 140, top: 560, width: 1640, height: 440, opacity: Math.min(1, o * 1.5), transform: `translateY(${(1 - o) * -120}px) scaleY(${0.4 + 0.6 * o})`, transformOrigin: '50% 0', borderRadius: 16, background: '#2a2430', border: `4px solid ${DC[i]}`, boxShadow: 'inset 0 0 0 10px rgba(0,0,0,0.25)'}}>
        <div style={{position: 'absolute', inset: 10, borderRadius: 10, background: 'radial-gradient(rgba(255,255,255,0.05) 1.5px, transparent 2px)', backgroundSize: '9px 9px'}} />
        {children}
      </div>
    );
  };
  const slot = (name: string, label: string, k: string, x: number, y: number, c: string, w = 290, hgt = 190) => {
    const d = S.on(k) ? S.sp(k, 0, {damping: 13}) : 0;
    return (
      <div key={name} style={{position: 'absolute', left: x, top: y, width: w, height: hgt}}>
        <div style={{position: 'absolute', left: 20, top: 14, width: w - 40, height: hgt - 70, borderRadius: 14, background: '#17141b', border: `2px dashed ${rgba(c, 0.45)}`}} />
        {d > 0 ? <svg width={w} height={hgt} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}><g transform={`translate(${w / 2},${(hgt - 56) / 2 + 14 - (1 - d) * 70}) scale(${0.9 + 0.1 * d})`} opacity={Math.min(1, d * 2)}>{toolIcon(name, c)}</g></svg> : null}
        <div style={{position: 'absolute', left: 0, top: hgt - 48, width: w, textAlign: 'center', ...txt(24, 700, d > 0 ? C.text : C.dim), opacity: 0.4 + 0.6 * Math.min(1, d)}}>{label}</div>
      </div>
    );
  };
  // the caliper close-up (13.32 → 14.80)
  const cal = S.on('13.32s') ? S.ease('13.32s', 10) * (1 - S.lin('14.62s', 8)) : 0;
  const jaw = S.on('13.32s') ? S.ease('13.32s', 16, 6) : 0;
  // drawer 3: the laptop simulator
  const th = (u: number) => [lerp(20, 70, u), lerp(40, -30, u)];
  const swing = S.on('33.80s') ? Math.sin(Math.PI * S.lin('33.80s', 40)) : S.on('30.72s') ? clamp01(S.lin('30.72s', 26)) : 0;
  const [a1, a2] = th(S.on('33.80s') ? swing : swing);
  const L1 = 150, L2 = 120, SB: P = [520, 330];
  const j1: P = [SB[0] + L1 * Math.cos(-a1 * Math.PI / 180), SB[1] + L1 * Math.sin(-a1 * Math.PI / 180)];
  const tipAt = (u: number): P => { const [b1, b2] = th(u); const p: P = [SB[0] + L1 * Math.cos(-b1 * Math.PI / 180), SB[1] + L1 * Math.sin(-b1 * Math.PI / 180)]; return [p[0] + L2 * Math.cos(-(b1 + b2) * Math.PI / 180), p[1] + L2 * Math.sin(-(b1 + b2) * Math.PI / 180)]; };
  const tip = tipAt(swing);
  const pathP = S.on('30.72s') ? S.lin('30.72s', 26) : 0;
  return (
    <>
      <StopTags cur={4} at="0.00s" />
      <H color={C.blue} at="0.20s">The workbench</H>
      {/* the toolbox on its bench */}
      <In at="2.80s" x={0} y={0} from="fade">
        <svg width={1920} height={560} style={{position: 'absolute', left: 0, top: 0}}>
          <rect x={560} y={TB.y + TB.h} width={800} height={18} rx={6} fill={C.slate} />
          <path d={`M${TB.x + 130},${TB.y} L${TB.x + 130},${TB.y - 30} L${TB.x + TB.w - 130},${TB.y - 30} L${TB.x + TB.w - 130},${TB.y}`} fill="none" stroke={C.slate} strokeWidth={6} />
          <rect x={TB.x} y={TB.y} width={TB.w} height={TB.h} rx={14} fill="#262b35" stroke={C.slate} strokeWidth={5} />
          {[0, 1, 2].map(i => {
            const o = open(i);
            return <g key={i}><rect x={TB.x + 20} y={TB.y + 18 + i * 70} width={TB.w - 40} height={58} rx={8} fill={rgba(DC[i], 0.08 + 0.3 * o)} stroke={mix(C.slate, DC[i], o)} strokeWidth={3} /><rect x={TB.x + TB.w / 2 - 40} y={TB.y + 41 + i * 70} width={80} height={12} rx={6} fill={mix(C.slate, DC[i], o)} /></g>;
          })}
        </svg>
      </In>
      {[['mechanical', '4.16s', 's2'], ['electrical', 's2', 's3'], ['software', 's3', null]].map(([t, a, b]: any, i) => (
        <Lbl key={i} at={a} out={b ?? undefined} x={TB.x + TB.w + 40} y={TB.y + 24 + i * 70} s={32} w={800} c={DC[i]}>{t}</Lbl>
      ))}
      {tray(0, MECH.map(([n, l, k], i) => slot(n, l, k, 30 + (i < 5 ? i : i - 5 + 0.5) * 316, i < 5 ? 20 : 222, LIL)))}
      {tray(1, <>
        {ELEC.map(([n, l, k], i) => slot(n, l, k, 80 + i * 520, 110, C.amber, 420, 220))}
        {S.on('22.16s') ? (
          <svg width={300} height={160} style={{position: 'absolute', left: 1140, top: 10, opacity: S.lin('22.16s', 6)}}>
            <rect x={60} y={50} width={90} height={60} rx={6} fill={rgba(C.blue, 0.3)} stroke={C.blue} strokeWidth={3} />
            {[0, 1, 2].map(k => <line key={k} x1={75 + k * 30} y1={110} x2={75 + k * 30} y2={126} stroke={C.blue} strokeWidth={4} />)}
            <path d="M200,20 L170,60 L190,62 L150,112" fill="none" stroke={C.red} strokeWidth={5} strokeLinejoin="round" />
            <line x1={130} y1={10} x2={240} y2={140} stroke={C.red} strokeWidth={6} opacity={S.lin('22.16s', 8, 10)} />
            <line x1={240} y1={10} x2={130} y2={140} stroke={C.red} strokeWidth={6} opacity={S.lin('22.16s', 8, 10)} />
          </svg>
        ) : null}
      </>)}
      {tray(2, <>
        <svg width={1640} height={440} style={{position: 'absolute', left: 0, top: 0}}>
          <rect x={270} y={20} width={760} height={360} rx={14} fill="#0d1016" stroke={C.blue} strokeWidth={4} />
          <path d="M210,380 L1090,380 L1060,420 L240,420 Z" fill="#262b35" stroke={C.blue} strokeWidth={4} />
          {S.on('26.80s') ? (
            <g opacity={S.lin('26.80s', 10)}>
              <line x1={SB[0] - 90} y1={SB[1] + 20} x2={SB[0] + 90} y2={SB[1] + 20} stroke={C.slate} strokeWidth={4} />
              {pathP > 0 ? <path d={polyD(Array.from({length: 30}, (_, i) => tipAt(i / 29 * pathP)))} fill="none" stroke={C.teal} strokeWidth={3} strokeDasharray="6 6" /> : null}
              <line x1={SB[0]} y1={SB[1]} x2={j1[0]} y2={j1[1]} stroke={LIL} strokeWidth={16} strokeLinecap="round" />
              <line x1={j1[0]} y1={j1[1]} x2={tip[0]} y2={tip[1]} stroke={LIL} strokeWidth={14} strokeLinecap="round" />
              <circle cx={SB[0]} cy={SB[1]} r={10} fill={C.bg} stroke={LIL} strokeWidth={3} /><circle cx={j1[0]} cy={j1[1]} r={9} fill={C.bg} stroke={LIL} strokeWidth={3} />
              {S.on('31.76s') ? [SB, j1].map((p, i) => <g key={i} opacity={S.lin('31.76s', 8, i * 3)}><path d={`M${p[0] - 30},${p[1] - 8} A32,32 0 1 1 ${p[0] + 10},${p[1] + 30}`} fill="none" stroke={C.amber} strokeWidth={4} /><polygon points={`${p[0] + 10},${p[1] + 30} ${p[0] + 24},${p[1] + 22} ${p[0] + 16},${p[1] + 40}`} fill={C.amber} /></g>) : null}
            </g>
          ) : null}
          {S.on('29.60s') ? (
            <g opacity={S.lin('29.60s', 8)}>
              <rect x={760} y={60} width={240} height={190} rx={8} fill="#161a21" stroke={rgba(C.blue, 0.6)} strokeWidth={2} />
              <text x={780} y={96} fill={C.blue} fontFamily={FONT} fontWeight={700} fontSize={24}>joint table</text>
              {[['joint', 'angle'], ['1', `${Math.round(a1)}°`], ['2', `${Math.round(a2)}°`]].map((r, i) => <g key={i} opacity={i === 0 ? 1 : clamp01(S.lin('29.60s', 8, i * 6))}><text x={780} y={140 + i * 40} fill={i ? C.text : C.dim} fontFamily={MONO} fontSize={26}>{r[0]}</text><text x={880} y={140 + i * 40} fill={i ? C.text : C.dim} fontFamily={MONO} fontSize={26}>{r[1]}</text></g>)}
            </g>
          ) : null}
          {S.on('35.44s') ? <g transform="translate(1340,300)" opacity={S.lin('35.44s', 8)}>{toolIcon('hacksaw', PAPER)}</g> : null}
        </svg>
        <div style={{position: 'absolute', left: 290, top: 30, ...txt(24, 700, C.blue)}}>simulator</div>
        {S.on('26.80s') ? <div style={{position: 'absolute', left: 290, top: 330, opacity: S.lin('26.80s', 10)}}><Illus x={0} y={0} t="sketch" /></div> : null}
        {S.on('35.44s') ? <div style={{position: 'absolute', left: 1270, top: 350, opacity: S.lin('35.44s', 8), ...txt(28, 700, PAPER)}}>not yet</div> : null}
        <div style={{position: 'absolute', left: 1120, top: 60, ...txt(26, 600, C.text), opacity: S.on('30.72s') ? S.lin('30.72s', 8) : 0}}>kinematics: where the tip goes</div>
        <div style={{position: 'absolute', left: 1120, top: 104, ...txt(26, 600, C.amber), opacity: S.on('31.76s') ? S.lin('31.76s', 8) : 0}}>dynamics: the torques</div>
        <div style={{position: 'absolute', left: 1120, top: 148, ...txt(26, 600, C.text), opacity: S.on('33.80s') ? S.lin('33.80s', 8) : 0}}>test the arm first</div>
      </>)}
      {cal > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 540, width: 1920, height: 480, opacity: cal}}>
          <div style={{position: 'absolute', inset: 0, background: rgba('#0b0d11', 0.82)}} />
          <svg width={1920} height={480} style={{position: 'absolute', left: 0, top: 0}}>
            <g transform="translate(960,200)">
              <rect x={-500} y={-40} width={1000} height={50} fill={rgba(LIL, 0.2)} stroke={LIL} strokeWidth={4} />
              {Array.from({length: 41}, (_, k) => <line key={k} x1={-480 + k * 24} y1={-40} x2={-480 + k * 24} y2={k % 5 ? -24 : -12} stroke={C.text} strokeWidth={2} />)}
              <path d="M-500,-40 L-500,150 L-460,150 L-460,10" fill={rgba(LIL, 0.2)} stroke={LIL} strokeWidth={4} />
              {(() => { const x = lerp(-120, -300, jaw); return <g transform={`translate(${x},0)`}>
                <rect x={0} y={-60} width={200} height={84} rx={6} fill={rgba(LIL, 0.3)} stroke={LIL} strokeWidth={4} />
                {Array.from({length: 11}, (_, k) => <line key={k} x1={10 + k * 21.6} y1={24} x2={10 + k * 21.6} y2={k % 5 ? 10 : 0} stroke={C.amber} strokeWidth={3} />)}
                <path d="M0,24 L0,150 L-40,150 L-40,24" fill={rgba(LIL, 0.2)} stroke={LIL} strokeWidth={4} />
              </g>; })()}
              <rect x={-460} y={60} width={120} height={80} rx={6} fill={rgba(PAPER, 0.25)} stroke={PAPER} strokeWidth={3} />
            </g>
          </svg>
          <div style={{position: 'absolute', left: 1200, top: 300, ...txt(34, 800, C.text)}}>typically 0.02–0.05 mm</div>
          <div style={{position: 'absolute', left: 1200, top: 346, ...txt(26, 600, C.dim)}}>the two scales line up</div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S5-2 Machines that build robots
export const F18: React.FC = () => {
  const S = useS();
  const GX0 = 780, U = 47, GYB = 820; // grid: x 0..20, y 0..10
  const gp = (x: number, y: number): P => [GX0 + x * U, GYB - y * U];
  const lineP = S.on('18.80s') ? S.ease('18.80s', 30) : 0;
  const arcP = S.on('24.48s') ? S.ease('24.48s', 34) : 0;
  const ghostP = S.on('26.48s') ? S.ease('26.48s', 34) : 0;
  const arcPt = (u: number, cw = true): P => { const th = cw ? Math.PI * (1 - u) : Math.PI * (1 + u); return gp(15 + 5 * Math.cos(th), 5 + 5 * Math.sin(th)); };
  const linePts = (u: number): P[] => [gp(0, 0), gp(10 * u, 5 * u)];
  const arcPts = (u: number): P[] => Array.from({length: 40}, (_, i) => arcPt(u * i / 39));
  const ghostPts = (u: number): P[] => Array.from({length: 40}, (_, i) => arcPt(u * i / 39, false));
  // the run in time with the motors (33.20 →)
  const run = S.on('33.20s') ? clamp01(S.lin('33.20s', 140)) : -1;
  const runAt = (u: number): P => (u < 0.45 ? gp(10 * u / 0.45, 5 * u / 0.45) : arcPt((u - 0.45) / 0.55));
  let head: P = gp(0, 0);
  if (lineP > 0) head = linePts(lineP)[1];
  if (arcP > 0) head = arcPt(arcP);
  if (run >= 0) head = runAt(run);
  const drift = S.on('40.24s') ? Math.sin(Math.PI * S.lin('40.24s', 26)) : 0;
  const headD: P = [head[0] + drift * 18, head[1] - drift * 22];
  const spinX = run >= 0 ? run * 1400 : 0, spinY = run >= 0 ? Math.sin(run * Math.PI * 2) * 300 : 0;
  // code card
  const CX = 100, CY = 540, CW = 600;
  const lines = ['G01 X10 Y5', 'G02 X20 Y5 I5 J0', '…'];
  const printK = S.on('10.88s') ? S.lin('10.88s', 24) : 0;
  const lit1 = S.on('14.32s') && !S.on('21.92s');
  const lit2 = S.on('21.92s') && !S.on('29.28s');
  const cur = S.on('31.52s') ? Math.min(2, Math.floor((S.f - S.at('31.52s')) / 14)) : -1;
  const enc = S.on('36.32s') ? S.ease('36.32s', 18) : 0;
  const loopLit = S.on('43.36s') ? 1 : 0;
  const XM: P = [1250, 920], YM: P = [1830, 380];
  const CTR: P = [330, 920];
  const partO = S.on('5.76s') ? S.lin('5.76s', 10) : 0;
  const slide = S.on('7.68s') ? S.ease('7.68s', 24) : 0;
  return (
    <>
      <StopTags cur={4} at={-100} />
      <H color={C.blue} at="0.20s">Machines that build robots</H>
      <Svg>
        {/* the 3-D printer and the mill */}
        {S.on('2.56s') ? <g opacity={S.lin('2.56s', 10)} transform="translate(110,300)">
          <rect x={0} y={0} width={160} height={150} rx={10} fill="#262b35" stroke={C.slate} strokeWidth={4} />
          <line x1={10} y1={36} x2={150} y2={36} stroke={C.slate} strokeWidth={4} /><rect x={66} y={30} width={28} height={30} rx={4} fill={C.blue} />
          <rect x={30} y={120} width={100} height={12} fill={C.slate} /><rect x={60} y={96} width={40} height={24} fill={rgba(C.teal, 0.6)} />
          <text x={80} y={180} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={26}>3-D printer</text>
        </g> : null}
        {S.on('4.00s') ? <g opacity={S.lin('4.00s', 10)} transform="translate(400,300)">
          <rect x={0} y={110} width={160} height={40} rx={6} fill="#262b35" stroke={C.slate} strokeWidth={4} />
          <rect x={14} y={0} width={30} height={110} fill="#262b35" stroke={C.slate} strokeWidth={4} />
          <rect x={14} y={10} width={110} height={40} rx={6} fill="#262b35" stroke={C.slate} strokeWidth={4} />
          <rect x={92} y={50} width={14} height={40} fill={C.blue} />
          <rect x={60} y={96} width={70} height={14} fill={rgba(C.teal, 0.6)} />
          <text x={80} y={180} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={26}>CNC mill</text>
        </g> : null}
        {/* the part drawn, through software */}
        {partO > 0 && slide < 1 ? <g opacity={partO * (1 - clamp01((slide - 0.7) / 0.3))} transform={`translate(${lerp(640, 900, slide)},330)`}><path d="M0,0 L40,0 L40,80 L120,80 L120,120 L0,120 Z" fill={rgba(C.teal, 0.15)} stroke={C.teal} strokeWidth={4} /><circle cx={20} cy={30} r={8} fill="none" stroke={C.teal} strokeWidth={3} /></g> : null}
        {S.on('7.68s') ? <g opacity={S.lin('7.68s', 8) * (S.on('s2') ? 1 - S.lin('s2', 12) : 1)}><rect x={1000} y={300} width={20} height={170} rx={6} fill="#0d1016" stroke={C.blue} strokeWidth={3} /><text x={1040} y={396} fill={C.blue} fontFamily={FONT} fontWeight={700} fontSize={26}>software</text></g> : null}
        {/* the grid and the tool path */}
        {S.on('s2') ? (
          <g opacity={S.lin('s2', 12)}>
            {Array.from({length: 21}, (_, i) => <line key={'v' + i} x1={gp(i, 0)[0]} y1={gp(0, 0)[1]} x2={gp(i, 10)[0]} y2={gp(0, 10)[1]} stroke={rgba(C.teal, i % 5 ? 0.12 : 0.35)} strokeWidth={2} />)}
            {Array.from({length: 11}, (_, i) => <line key={'h' + i} x1={gp(0, i)[0]} y1={gp(0, i)[1]} x2={gp(20, i)[0]} y2={gp(20, i)[1]} stroke={rgba(C.teal, i % 5 ? 0.12 : 0.35)} strokeWidth={2} />)}
            {[0, 5, 10, 15, 20].map(x => <text key={x} x={gp(x, 0)[0]} y={GYB + 34} textAnchor="middle" fill={C.teal} fontFamily={MONO} fontSize={24}>{x}</text>)}
            {[5, 10].map(y => <text key={y} x={GX0 - 14} y={gp(0, y)[1] + 8} textAnchor="end" fill={C.teal} fontFamily={MONO} fontSize={24}>{y}</text>)}
          </g>
        ) : null}
        {lineP > 0 ? <DrawLine pts={linePts(1)} p={lineP} c={C.teal} w={6} /> : null}
        {S.on('21.92s') ? <g opacity={S.lin('21.92s', 8)}><circle cx={gp(15, 5)[0]} cy={gp(15, 5)[1]} r={8} fill={C.teal} /><text x={gp(15, 5)[0]} y={gp(15, 5)[1] + 36} textAnchor="middle" fill={C.teal} fontFamily={MONO} fontSize={24}>(15, 5)</text></g> : null}
        {arcP > 0 ? <path d={polyD(arcPts(arcP))} fill="none" stroke={C.teal} strokeWidth={6} strokeLinecap="round" /> : null}
        {ghostP > 0 ? <path d={polyD(ghostPts(ghostP))} fill="none" stroke={rgba(C.teal, 0.6)} strokeWidth={4} strokeDasharray="12 10" /> : null}
        {lineP > 0 ? <g>{[[0, 0], [10, 5], [15, 10], [20, 5]].map(([x, y], i) => (i === 0 || (i === 1 && lineP >= 1) || (i > 1 && arcP > (i === 2 ? 0.5 : 0.99))) ? <text key={i} x={gp(x, y)[0] + (i === 3 ? 12 : -12)} y={gp(x, y)[1] - 16} textAnchor={i === 3 ? 'start' : 'end'} fill={C.text} fontFamily={MONO} fontSize={24}>({x}, {y})</text> : null)}</g> : null}
        
        {lineP > 0 ? <g transform={`translate(${headD[0]},${headD[1]})`}><circle r={16} fill="none" stroke={drift > 0.05 ? C.red : C.text} strokeWidth={4} /><line x1={-26} y1={0} x2={26} y2={0} stroke={drift > 0.05 ? C.red : C.text} strokeWidth={3} /><line x1={0} y1={-26} x2={0} y2={26} stroke={drift > 0.05 ? C.red : C.text} strokeWidth={3} /></g> : null}
        {/* controller, motors, encoders */}
        {S.on('29.84s') ? <g opacity={S.lin('29.84s', 10)}>
          <rect x={CTR[0] - 140} y={CTR[1] - 46} width={280} height={92} rx={12} fill={rgba(C.blue, 0.25)} stroke={C.blue} strokeWidth={4} />
          <text x={CTR[0]} y={CTR[1] + 10} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={28}>controller</text>
        </g> : null}
        {S.on('33.20s') ? <g opacity={S.lin('33.20s', 10)}>
          <line x1={CTR[0] + 140} y1={CTR[1] - 20} x2={XM[0] - 40} y2={XM[1] - 20} stroke={rgba(C.blue, 0.6)} strokeWidth={3} />
          <Motor x={XM[0]} y={XM[1]} s={1.1} spin={spinX} />
          <text x={XM[0] - 60} y={XM[1] + 8} textAnchor="end" fill={LIL} fontFamily={MONO} fontWeight={700} fontSize={28}>X</text>
          <Motor x={YM[0] - 20} y={YM[1]} s={1.1} spin={spinY} />
          <text x={YM[0] - 30} y={YM[1] - 40} textAnchor="middle" fill={LIL} fontFamily={MONO} fontWeight={700} fontSize={28}>Y</text>
        </g> : null}
        {enc > 0 ? <g opacity={enc}>
          <circle cx={XM[0] + 48} cy={XM[1]} r={20} fill="none" stroke={C.amber} strokeWidth={5} strokeDasharray="5 4" />
          <circle cx={YM[0] + 28} cy={YM[1]} r={20} fill="none" stroke={C.amber} strokeWidth={5} strokeDasharray="5 4" />
          <DrawLine pts={[[XM[0] + 48, XM[1] + 22], [XM[0] + 48, 985], [CTR[0] + 20, 985], [CTR[0] + 20, CTR[1] + 50]]} p={enc} c={loopLit ? mix(C.amber, '#ffffff', 0.35) : C.amber} w={loopLit ? 6 : 4} />
          <DrawLine pts={[[YM[0] + 28, YM[1] + 22], [YM[0] + 28, 985], [XM[0] + 48, 985]]} p={enc} c={loopLit ? mix(C.amber, '#ffffff', 0.35) : C.amber} w={loopLit ? 6 : 4} />
          <polygon points={`${CTR[0] + 20},${CTR[1] + 48} ${CTR[0] + 10},${CTR[1] + 64} ${CTR[0] + 30},${CTR[1] + 64}`} fill={C.amber} />
        </g> : null}
      </Svg>
      {/* the code card */}
      {printK > 0 ? (
        <div style={{position: 'absolute', left: CX, top: CY, width: CW, boxSizing: 'border-box', padding: '18px 24px', borderRadius: 16, background: '#14171c', border: `3px solid ${C.blue}`, borderTop: `8px solid ${C.blue}`}}>
          <div style={{...txt(24, 700, C.blue), marginBottom: 8}}>G-code: a list of moves</div>
          {lines.map((l, i) => {
            const o = clamp01(printK * 3 - i);
            const lit = (i === 0 && lit1) || (i === 1 && lit2) || cur === i;
            return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, height: 48, opacity: o, borderRadius: 8, background: lit ? rgba(C.teal, 0.2) : 'transparent', paddingLeft: 8}}>
              <span style={{...txt(22, 700, cur === i ? C.blue : 'transparent', true)}}>▶</span>
              <span style={txt(30, 700, lit ? C.teal : C.text, true)}>{l}</span>
            </div>;
          })}
        </div>
      ) : null}
      <Lbl at="14.32s" x={CX} y={CY + 230} s={28} w={600} c={C.teal} out="21.92s">G01: a straight line to (10, 5)</Lbl>
      <Lbl at="24.48s" x={CX} y={CY + 230} s={28} w={600} c={C.teal} out="29.28s">G02: a clockwise arc about (15, 5)</Lbl>
      <Illus at="21.92s" x={CX + CW - 170} y={CY - 44} t="for example" />
      <Lbl at="26.48s" d={10} x={CX} y={CY + 270} s={28} w={600} c={rgba(C.teal, 0.85)} out="29.28s">G03: counter-clockwise, under through (15, 0)</Lbl>
      {partO > 0 && slide < 1 ? <Illus at="5.76s" x={640} y={470} t="for example" /> : null}
      {drift > 0.05 ? <Lbl at="40.24s" x={headD[0] - 240} y={headD[1] - 70} s={26} w={700} c={C.red}>drift: corrected</Lbl> : null}
      <In at="41.36s" x={CX + 20} y={CY + 290} from="pop"><Tg c={C.blue} s={28}>code in</Tg></In>
      <In at="42.32s" x={GX0 + 380} y={296} from="pop"><Tg c={C.teal} s={28}>motion out</Tg></In>
      <In at="43.36s" x={700} y={930} from="pop"><Tg c={C.amber} s={28}>sensors closing the loop</Tg></In>
      {[110, 400].map((x, j) => ['sense', 'decide', 'act'].map((t, i) => (
        <In key={`${j}${i}`} at="46.48s" d={i * 3 + j * 9} x={x + 170} y={300 + i * 46} from="left"><Tg c={[C.amber, C.blue, LIL][i]} s={22}>{t}</Tg></In>
      )))}
      <Lbl at="46.48s" d={10} x={1100} width={1400} center y={232} s={36} w={800} c={C.green}>the machines that build robots are robots too</Lbl>
    </>
  );
};
