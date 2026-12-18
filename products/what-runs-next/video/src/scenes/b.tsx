// The rest of chapter 1: S0105 the fitting room, S0106 shutters down, S0107 the narrow footbridge, S0108 three rails.
import React from 'react';
import {C, FONT, MONO, rgba, useS, rnd} from '../kit';
import {Illus} from '../fx';
import {D, IRQ, MAIN, FAULT, AMBER} from '../palette';
import {V, PSE} from '../values';
import {SvgL, Lab, Lines, Head, Term, Panel, Arm, Code, Rails, RBar, ez, lin, win, pulse, lerp, clamp01, steps, KK, SS} from '../motifs';
import {House, StreetBack, StreetGround, Street, Night, Lantern, Stars, Fade, Glow, VioletWindow, TopFade, Tree, useUid, GROUND} from '../town';
import {Chip, B} from './a';

/** Straight-line interpolation through [cue, value] points: model time against narration. */
export const track = (S: SS, pts: [KK, number, number?][]) => {
  const fr = pts.map(([k, v, d]) => [S.at(k, d || 0), v] as const);
  if (S.f <= fr[0][0]) return fr[0][1];
  for (let i = 1; i < fr.length; i++) if (S.f <= fr[i][0]) return lerp(fr[i - 1][1], fr[i][1], (S.f - fr[i - 1][0]) / Math.max(1, fr[i][0] - fr[i - 1][0]));
  return fr[fr.length - 1][1];
};

// ================================================================ S0105 The fitting room
const PegPlate: React.FC<{x: number; y: number; s: number; taken: boolean}> = ({x, y, s, taken}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-74} y={-44} width={148} height={88} rx={14} fill="#00000050" transform="translate(4,7)" />
  <rect x={-74} y={-44} width={148} height={88} rx={14} fill={taken ? AMBER : MAIN} stroke="#1c2335" strokeWidth={5} />
  <circle cx={0} cy={-58} r={10} fill="#d9dfea" stroke="#1c2335" strokeWidth={4} />
  <text x={0} y={13} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={42} fill="#10182a">{taken ? 'taken' : 'free'}</text>
</g>;
export const Booth: React.FC<{x: number; y: number; close: number; s?: number; children?: React.ReactNode; inner?: React.ReactNode; glow?: number}> = ({x, y, close, s = 1, inner, children, glow = 0}) => {
  const w = 560, h = 600;
  const half = lerp(54, w / 2 - 6, close);
  const cur = (d: 1 | -1) => <g>{Array.from({length: 7}, (_, i) => { const a = d * (w / 2 - 14) - d * half * i / 7, b = d * (w / 2 - 14) - d * half * (i + 1) / 7; return <path key={i} d={`M ${a} ${-h + 46} Q ${(a + b) / 2} ${-h + 60} ${b} ${-h + 46} L ${b} -14 Q ${(a + b) / 2} 4 ${a} -14 Z`} fill={i % 2 ? '#3f6f8c' : '#4f86a6'} stroke="#2b4d63" strokeWidth={2} />; })}</g>;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={w / 2 + 40} ry={20} fill="#00000040" />
    <rect x={-w / 2} y={-h + 20} width={w} height={h - 20} fill="#7d6a52" />{[-2, -1, 0, 1, 2].map(i => <path key={i} d={`M ${i * 100} ${-h + 30} V 0`} stroke="#68563f" strokeWidth={5} />)}
    {inner}
    {cur(1)}{cur(-1)}
    {glow > 0 ? <Glow x={0} y={-230} r={330} a={0.4 * glow} /> : null}
    <rect x={-w / 2 - 18} y={-h + 16} width={26} height={h - 12} rx={6} fill="#8a5a37" stroke="#5d3b24" strokeWidth={4} /><rect x={w / 2 - 8} y={-h + 16} width={26} height={h - 12} rx={6} fill="#8a5a37" stroke="#5d3b24" strokeWidth={4} />
    <rect x={-w / 2 - 30} y={-h + 20} width={w + 60} height={26} rx={8} fill="#8a5a37" stroke="#5d3b24" strokeWidth={4} />
    <path d={`M ${-w / 2 - 40} ${-h + 24} Q 0 ${-h - 90} ${w / 2 + 40} ${-h + 24} Z`} fill="#e8d6b4" stroke="#5d3b24" strokeWidth={5} />{[-2, -1, 0, 1, 2].map(i => <path key={i} d={`M ${i * 112 - 28} ${-h + 22} Q ${i * 60 - 14} ${-h - 30} ${i * 18 - 4} ${-h - 34} L ${i * 18 + 6} ${-h - 34} Q ${i * 60 + 22} ${-h - 30} ${i * 112 + 28} ${-h + 22} Z`} fill="#4f86a6" opacity={0.85} />)}
    {children}
  </g>;
};
export const StateBox: React.FC<{x: number; y: number; s?: number; t?: string}> = ({x, y, s = 1, t = 'button state'}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M -70 0 H 70 L 58 -150 H -58 Z" fill="#8a5a37" stroke="#5d3b24" strokeWidth={4} /><rect x={-84} y={-164} width={168} height={18} rx={5} fill="#b07b50" stroke="#5d3b24" strokeWidth={4} />
  <rect x={-118} y={-262} width={236} height={98} rx={10} fill="#f4ead4" stroke="#8a744e" strokeWidth={5} /><rect x={-118} y={-262} width={236} height={20} rx={8} fill="#d8c79a" /><text x={0} y={-196} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill="#2a2f3d">{t}</text>
</g>;
export const S0105: React.FC = () => {
  const S = useS();
  const bx = 560, by = 930;
  const inn = ez(S, 'crit', 30), close = ez(S, 'one', 22);
  const taken = S.on('peg');
  const reach = ez(S, 'irq', 24);
  const zoom = ez(S, 'atom', 22);
  const flip = S.on('snap');
  const lx = lerp(70, bx + 176, inn), ly = lerp(820, 800, inn);
  return <>
    <SvgL>
      <g transform="translate(-120,30) scale(1.12)"><Street noSigns /></g>
      <Night lights={[{x: lx, y: ly, r: lerp(520, 420, close), ry: lerp(400, 360, close), a: lerp(1, 0.75, close)}, {x: bx, y: 640, r: 560, ry: 430, a: 0.6, cool: true}, {x: 1010, y: 640, r: 260, a: 0.8, cool: true}]} />
      <Stars h={220} />
      <TopFade h={250} />
      <Booth x={bx} y={by} close={close} glow={close} inner={<g><StateBox x={-60} y={-8} s={1.15} />{inn > 0.35 ? <Lantern x={lerp(-490, 176, inn)} y={ly - by} s={1.25} t={S.f} halo={0.7} /> : null}</g>} />
      {inn <= 0.35 ? <Lantern x={lx} y={ly} s={1.25} t={S.f} swing={8 * Math.sin(S.f * 0.15) * (inn > 0 ? 1 : 0.2)} /> : null}
      <rect x={898} y={560} width={48} height={14} rx={6} fill="#5d3b24" /><rect x={930} y={548} width={160} height={16} rx={6} fill="#5d3b24" />
      <PegPlate x={1010} y={640} s={1.1} taken={taken} />
      <VioletWindow x={1650} y={560} w={150} h={180} flash={0.5 * pulse(S, 'irq', 30)} />
      <Arm x0={1690} y0={650} x1={lerp(1640, 1138, reach)} y1={lerp(650, 642, reach)} bend={50} w={42} o={reach > 0.02 ? 1 : 0} />
      <Fade />
    </SvgL>
    <Head>One at a time</Head>
    <Chip x={1010} y={128} c={MAIN} o={ez(S, 'crit', 12)} s={31} t={<><B c={MAIN}>critical section:</B> code that uses a shared resource</>} />
    <Chip x={1010} y={204} c={AMBER} o={ez(S, 'mutex', 12)} s={31} t={<><B c={AMBER}>mutex:</B> one owner at a time</>} />
    <Chip x={1010} y={280} c={IRQ} o={ez(S, 'atom', 12)} s={31} t={<><B c="#c3b0f5">atomic:</B> can’t be interrupted</>} />
    {zoom > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: zoom}}>
      <Panel x={1200} y={400} w={620} h={540}>{null}</Panel>
      <SvgL>
        <path d="M 1096 600 L 1200 470 M 1096 686 L 1200 880" stroke={C.dim} strokeWidth={3} strokeDasharray="8 8" />
        {/* the peg close up: a plate with two faces on one pin */}
        <rect x={1300} y={478} width={420} height={18} rx={8} fill="#8a5a37" /><rect x={1494} y={470} width={32} height={60} rx={8} fill="#aab6d2" />
        <PegPlate x={1510} y={656} s={2.5} taken={flip} />
        {S.on('snap') ? <rect x={1510 - 185 - 14} y={656 - 110 - 14} width={398} height={248} rx={46} fill="none" stroke="#fff" strokeWidth={6} opacity={1 - lin(S, 'snap', 14)} /> : null}
        <text x={1510} y={838} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={32} fill={C.text}>two faces, no in-between</text>
        <text x={1510} y={886} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={28} fill={C.dim}>it turns over in a single frame</text>
      </SvgL>
    </div> : null}
    <Illus x={100} y={968} at={0} />
  </>;
};

// ================================================================ S0106 Shutters down
export const PlasterWall: React.FC<{w: number}> = ({w}) => <g>
  <rect x={-80} y={-60} width={w + 80} height={1220} fill="#cdb48a" />
  {Array.from({length: 60}, (_, k) => <rect key={k} x={-60 + rnd('pw' + k) * (w - 40)} y={rnd('ph' + k) * 1000} width={40 + rnd('pl' + k) * 60} height={14} rx={7} fill={k % 2 ? '#bfa57b' : '#dcc59d'} opacity={0.8} />)}
  <rect x={-80} y={900} width={w + 80} height={200} fill={D.stone} /><path d={`M -80 900 H ${w} M -80 960 H ${w} ${[0, 1, 2, 3, 4, 5].map(i => `M ${i * 160 + 40} 900 V 960 M ${i * 160 - 30} 960 V 1030`).join(' ')}`} stroke={D.stoneDark} strokeWidth={5} />
  <rect x={w - 16} y={-60} width={16} height={1220} fill="#00000030" />
</g>;
export const S0106: React.FC = () => {
  const S = useS();
  const L = V.latency;
  const T2 = S.at('price') - S.at('press'), T3 = T2 * L.long / L.short;
  const d3 = 8;
  const down = (a: number, b: number) => clamp01((S.f - a) / 8) * (1 - clamp01((S.f - b) / 8));
  const f3 = S.at('rt', d3);
  const shut = Math.max(down(S.at('off'), S.at('on')), down(S.at('press'), S.at('price')), down(f3, f3 + T3));
  const u = 78, x0 = 900, yb = 690;
  const b2 = clamp01((S.f - S.at('press')) / T2) * L.short, b3 = clamp01((S.f - f3) / T3) * L.long;
  const over = b3 > L.deadline;
  const peb2 = S.on('press', 10) ? ez(S, 'press', 14, 10) : 0, in2 = ez(S, 'price', 14, 8);
  const peb3 = S.f > f3 + 14 ? clamp01((S.f - f3 - 14) / 14) : 0, in3 = clamp01((S.f - f3 - T3 - 8) / 14);
  const third = S.f > f3;
  const code = PSE('S1.6');
  const hl: any[] = [
    {at: 'off', until: 'touch', a: 0, c: IRQ}, {at: 'touch', until: 'on', a: 1, c: MAIN}, {at: 'on', until: 'press', a: 2, c: IRQ},
    {at: 'press', until: 'price', a: 1, c: MAIN}, {at: 'price', until: 'rt', a: 2, c: IRQ}, {at: 'rt', d: d3, a: 1, c: MAIN}, {at: 'rt', d: d3 + Math.round(T3), a: 2, c: IRQ},
  ];
  return <>
    <SvgL>
      <StreetBack horizon={640} />
      <StreetGround y={900} />
      <PlasterWall w={760} />
      <Night lights={[{x: 370, y: 500, r: 620, ry: 560, a: 0.85, cool: true}, {x: 370, y: 470, r: 330, a: 0.8 * (1 - shut), c: '#a98bf0'}]} />
      <rect x={760} y={-60} width={1240} height={1220} fill={C.bg} opacity={0.82} />
      <VioletWindow x={200} y={270} w={340} h={420} shut={shut} pebble={third ? peb3 : peb2} pebbleIn={third ? in3 : in2} label="" />
      <TopFade h={230} /><Fade from={950} />
      {/* latency bars, drawn to one scale */}
      {S.on('press') ? <g>
        <rect x={x0} y={yb} width={b2 * u} height={52} rx={10} fill={MAIN} />
        {S.on('price') ? <text x={x0 + 18} y={yb + 37} fontFamily={FONT} fontWeight={800} fontSize={30} fill="#0b2022" opacity={ez(S, 'price', 12)}>short section</text> : null}
      </g> : null}
      {S.f > f3 ? <g>
        <rect x={x0} y={yb + 88} width={b3 * u} height={52} rx={10} fill={over ? FAULT : MAIN} />
        {b3 > 5 ? <text x={x0 + 18} y={yb + 88 + 37} fontFamily={FONT} fontWeight={800} fontSize={30} fill={over ? '#2a0d16' : '#0b2022'}>{over ? 'long section: too late' : 'long section'}</text> : null}
      </g> : null}
      {S.on('rt') ? <g opacity={ez(S, 'rt', 12)}><line x1={x0 + L.deadline * u} x2={x0 + L.deadline * u} y1={yb - 34} y2={yb + 168} stroke="#fff" strokeWidth={5} strokeDasharray="12 8" /><text x={x0 + L.deadline * u} y={yb - 50} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={32} fill="#fff">deadline</text></g> : null}
    </SvgL>
    <Head>Interrupts off, and the price</Head>
    <Lab x={230} y={744} w={280} s={30} c="#dccfff" wt={700} style={{textAlign: 'center', background: 'rgba(14,21,36,0.85)', borderRadius: 10, padding: '4px 0'}}>{shut > 0.5 ? 'shut: presses wait' : 'open'}</Lab>
    <Code x={860} y={236} w={940} rows={3} s={46} code={code} hl={hl} />
    <Lab x={x0} y={yb - 56} s={34} wt={800} c={MAIN} o={ez(S, 'press', 12)}>latency</Lab>
    <Term x={860} y={900} at="lat" word="latency" def="time to respond" c={MAIN} />
    <Term x={1270} y={900} at="rt" word="real-time" def="must respond within a fixed time" c={C.text} />
    <Illus x={100} y={968} at={0} />
  </>;
};

// ================================================================ S0107 The narrow footbridge
const HandCart: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x},${y})`}>
  <path d="M -96 -62 L -150 -86 M -96 -50 L -150 -74" stroke="#5d3b24" strokeWidth={10} strokeLinecap="round" /><path d="M -104 -108 H 96 L 80 -44 H -92 Z" fill="#b07b50" stroke="#5d3b24" strokeWidth={5} strokeLinejoin="round" /><path d="M -100 -88 H 92 M -96 -66 H 86" stroke="#8a5a37" strokeWidth={4} />
  <path d="M -84 -108 Q -70 -156 -34 -148 Q -20 -186 24 -160 Q 66 -166 76 -108 Z" fill="#8f9fb5" stroke="#4b586e" strokeWidth={4} /><path d="M -50 -110 V -142 M 6 -110 V -158" stroke="#6d7c94" strokeWidth={4} />
  <circle cx={10} cy={-36} r={36} fill="#2b3346" /><circle cx={10} cy={-36} r={25} fill="#b7a07e" />{[0, 45, 90, 135].map(a => <line key={a} x1={10 - 25 * Math.cos(a * Math.PI / 180)} x2={10 + 25 * Math.cos(a * Math.PI / 180)} y1={-36 - 25 * Math.sin(a * Math.PI / 180)} y2={-36 + 25 * Math.sin(a * Math.PI / 180)} stroke="#5d3b24" strokeWidth={4} />)}<circle cx={10} cy={-36} r={7} fill="#2b3346" /><path d="M -82 -44 V -2" stroke="#5d3b24" strokeWidth={9} strokeLinecap="round" />
</g>;
const Carriage: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x},${y})`}>
  <path d="M -116 -74 C -128 -190 -90 -206 0 -206 C 92 -206 122 -188 114 -74 Z" fill="#40587c" stroke="#1f2c44" strokeWidth={6} /><path d="M -124 -206 H 122 L 110 -224 H -112 Z" fill="#1f2c44" /><rect x={-92} y={-184} width={62} height={58} rx={8} fill="#cfe3ec" stroke="#1f2c44" strokeWidth={5} /><rect x={34} y={-184} width={62} height={58} rx={8} fill="#cfe3ec" stroke="#1f2c44" strokeWidth={5} />
  <rect x={-24} y={-188} width={50} height={112} rx={6} fill="#2f456a" stroke="#1f2c44" strokeWidth={5} /><circle cx={1} cy={-110} r={21} fill="#3f8f63" /><path d="M 1 -123 V -97 M -12 -110 H 14" stroke="#f4ead4" strokeWidth={8} />
  <path d="M -116 -74 H 114 L 150 -56 H -130 Z" fill="#1f2c44" /><path d="M 150 -60 L 196 -76" stroke="#5d3b24" strokeWidth={9} strokeLinecap="round" />
  {[[-70, 46], [74, 38]].map(([k, r]) => <g key={k}><circle cx={k} cy={-r} r={r} fill="none" stroke="#1f2c44" strokeWidth={11} /><circle cx={k} cy={-r} r={r - 6} fill="none" stroke="#b7a07e" strokeWidth={5} />{[0, 45, 90, 135].map(a => <line key={a} x1={k - (r - 8) * Math.cos(a * Math.PI / 180)} x2={k + (r - 8) * Math.cos(a * Math.PI / 180)} y1={-r - (r - 8) * Math.sin(a * Math.PI / 180)} y2={-r + (r - 8) * Math.sin(a * Math.PI / 180)} stroke="#b7a07e" strokeWidth={5} />)}<circle cx={k} cy={-r} r={9} fill="#1f2c44" /></g>)}
</g>;
const Sweeper: React.FC<{x: number; y: number; spin: number}> = ({x, y, spin}) => <g transform={`translate(${x},${y})`}>
  <path d="M -60 -120 H 96 Q 116 -120 116 -98 V -40 H -60 Z" fill="#c2a24a" stroke="#6a551f" strokeWidth={5} /><rect x={-40} y={-106} width={70} height={36} rx={6} fill="#8a7230" /><path d="M 60 -120 V -156 H 84 V -120" fill="#6a551f" /><path d="M -60 -90 L -104 -66" stroke="#6a551f" strokeWidth={11} strokeLinecap="round" />
  {[-20, 76].map(k => <g key={k}><circle cx={k} cy={-26} r={26} fill="#2b3346" /><circle cx={k} cy={-26} r={12} fill="#aab6d2" /></g>)}
  <g transform={`translate(-116,-34) rotate(${spin})`}>{Array.from({length: 14}, (_, i) => <path key={i} d="M 0 0 L 4 -38" stroke={i % 2 ? '#7a5a34' : '#a37b48'} strokeWidth={9} strokeLinecap="round" transform={`rotate(${i * 360 / 14})`} />)}<circle r={13} fill="#4b586e" /></g>
</g>;
export const S0107: React.FC = () => {
  const S = useS();
  const M = V.inversion, total = M.total;
  const tau = track(S, [['low', 0], ['high', 2], ['med', 3], ['aside', 4], ['stuck', 5.4], ['wait', 6.4], ['top', 7.6], ['name', 9]]);
  const bx0 = 440, bx1 = 1450, deck = (x: number) => 620 - 46 * Math.sin(Math.PI * clamp01((x - bx0) / (bx1 - bx0)));
  const runsLow = M.bars.low[0][1];
  const cart = lerp(560, 1010, clamp01(tau / runsLow));
  const car = lerp(-160, 300, S.on('high') ? S.ease('high', 34, -8) : 0);
  const sw = lerp(2100, 1660, S.on('med') ? S.ease('med', 34, -10) : 0);
  const sweeping = tau >= M.arrive.medium;
  const run = tau < runsLow ? 'low' : 'medium';
  const lp = run === 'medium' ? ez(S, 'med', 18, 6) : 0;
  const lantX = lerp(cart + 10, sw + 40, lp), lantY = lerp(deck(cart) - 270, 350, lp);
  const u = 92, x0 = 470, rows: [string, string][] = [['high', FAULT], ['medium', '#d8b95a'], ['low', MAIN]];
  const names: Record<string, string> = {high: 'high: the doctor', medium: 'medium: the sweeper', low: 'low: the handcart'};
  const blink = S.on('top') && Math.floor((S.f - S.at('top')) / 9) % 2 === 0 && S.f < S.at('name', 20);
  return <>
    <SvgL>
      <StreetBack horizon={560} />
      {[[40, 2, .62], [220, 4, .6], [1500, 3, .6], [1700, 1, .62]].map(([x, i, s], k) => <House key={k} i={i} x={x} y={604} s={s} noSign />)}
      <Tree x={470} y={596} s={1.1} /><Tree x={1440} y={598} s={1.0} />
      <rect x={-80} y={596} width={2080} height={500} fill="#5f8fae" />
      {Array.from({length: 26}, (_, k) => <path key={k} d={`M ${460 + rnd('r' + k) * 900} ${650 + rnd('q' + k) * 110} q 22 -8 44 0 t 44 0`} stroke="#8fb9d2" strokeWidth={4} fill="none" opacity={0.7} />)}
      <path d="M -80 590 H 470 C 500 620 470 680 430 720 C 400 760 400 800 380 1100 H -80 Z" fill="#8f9d74" /><path d="M -80 590 H 470 L 480 620 H -80 Z" fill={D.pave} />
      <path d="M 2000 590 H 1420 C 1400 620 1420 680 1470 720 C 1500 760 1500 800 1520 1100 H 2000 Z" fill="#8f9d74" /><path d="M 2000 590 H 1420 L 1412 620 H 2000 Z" fill={D.pave} />
      {/* the bridge: one cart wide, named R */}
      <path d={`M ${bx0} 640 Q ${(bx0 + bx1) / 2} 548 ${bx1} 640 L ${bx1} 676 Q ${(bx0 + bx1) / 2} 590 ${bx0} 676 Z`} fill="#8a5a37" stroke="#5d3b24" strokeWidth={5} />
      {[0.2, 0.5, 0.8].map(k => { const x = lerp(bx0, bx1, k); return <path key={k} d={`M ${x - 12} ${deck(x) + 48} V 780 H ${x + 12} V ${deck(x) + 48} Z`} fill="#5d3b24" />; })}
      <Night lights={[{x: lantX, y: lantY + 60, r: 480, ry: 380}, {x: 300, y: 520, r: 360, a: 0.55 * ez(S, 'high', 20), cool: true}, {x: (bx0 + bx1) / 2, y: 560, r: 620, ry: 260, a: 0.5, cool: true}]} />
      <Stars h={230} />
      <Carriage x={car} y={592} />
      <Sweeper x={sw} y={594} spin={sweeping ? -S.f * 13 : -S.f * 4} />
      <HandCart x={cart} y={deck(cart) + 8} />
      <path d={`M ${bx0} 560 Q ${(bx0 + bx1) / 2} 468 ${bx1} 560`} fill="none" stroke="#a9764b" strokeWidth={11} opacity={0.95} />{Array.from({length: 11}, (_, k) => { const x = lerp(bx0, bx1, k / 10); return <path key={k} d={`M ${x} ${deck(x) - 60} V ${deck(x) + 22}`} stroke="#a9764b" strokeWidth={11} strokeLinecap="round" />; })}
      <g transform={`translate(${(bx0 + bx1) / 2},${deck(945) + 62})`}><circle r={38} fill="#f4ead4" stroke="#8a744e" strokeWidth={5} /><text y={17} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={48} fill="#2a2f3d">R</text></g>
      <Lantern x={lantX} y={lantY} s={1.05} swing={run === 'low' && S.on('low') ? 4 * Math.sin(S.f * 0.2) : 0} t={S.f} />
      <rect x={-80} y={752} width={2080} height={420} fill={C.bg} opacity={0.97} />
      {/* the same story as bars */}
      {rows.map(([k, c], r) => {
        const y = 792 + r * 70, arr = M.arrive[k];
        const shown = S.on(k === 'high' ? 'high' : k === 'medium' ? 'med' : 'low');
        const bars = M.bars[k].filter(b => b[0] < tau);
        const waitTo = Math.min(tau, M.bars[k][0][0]);
        return <g key={k} opacity={shown ? 1 : 0.35}>
          <text x={x0 - 24} y={y + 33} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={29} fill={c}>{names[k]}</text>
          <line x1={x0} x2={x0 + total * u} y1={y + 48} y2={y + 48} stroke={C.line} strokeWidth={3} />
          {k === 'high' && tau > arr ? <g opacity={blink ? 0.25 : 1}><rect x={x0 + arr * u} y={y} width={(waitTo - arr) * u} height={44} rx={8} fill="none" stroke={c} strokeWidth={4} strokeDasharray="12 8" />{waitTo - arr > 1.6 ? <text x={x0 + arr * u + 20} y={y + 32} fontFamily={FONT} fontWeight={700} fontSize={26} fill={c}>waiting for R</text> : null}</g> : null}
          {bars.map((b, i) => <rect key={i} x={x0 + b[0] * u} y={y} width={(Math.min(tau, b[1]) - b[0]) * u} height={44} rx={8} fill={c} />)}
          {k === 'low' && tau > runsLow ? <text x={x0 + runsLow * u + 16} y={y + 32} fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.dim}>stopped, still holding R</text> : null}
        </g>;
      })}
    </SvgL>
    <Head>Priority inversion</Head>
    <Chip right x={1820} y={110} c={FAULT} o={ez(S, 'name', 12)} t={<><B c={FAULT}>priority inversion:</B> a lesser task holds up a greater one</>} />
    <Illus x={100} y={690} at={0} />
  </>;
};

// ================================================================ S0108 Three rails
export const S0108: React.FC = () => {
  const S = useS();
  const M = V.masking;
  const rewinding = S.on('all'), good = S.on('all', 26);
  const A = good ? M.good : M.bad;
  const tBad = track(S, [[0, 0], ['main', 1], ['press', 2], ['dbg', M.debug], ['wait', 8], ['nobody', 12]]);
  const tau = good ? track(S, [['all', 0, 26], ['less', 5], ['less', 8, 40], ['ask', 13], ['ask', 16, 40]]) : rewinding ? tBad * (1 - S.ease('all', 26)) : tBad;
  const y0 = 268, u = 43, X = {main: 860, debug: 1230, button: 1600} as Record<string, number>;
  const col: Record<string, string> = {main: MAIN, debug: '#8fb0de', button: IRQ};
  const Y = (t: number) => y0 + t * u;
  const served = A.bars.button[0][0];
  const crit = A.crit;
  return <>
    <Head>The same trap with interrupts</Head>
    <SvgL>
      {/* band where main holds the variable */}
      {crit.map((c, i) => tau > c[0] ? <rect key={i} x={X.main - 60} y={Y(c[0])} width={good ? 980 : 120} height={(Math.min(tau, c[1]) - c[0]) * u} rx={8} fill={rgba(AMBER, 0.12)} stroke={rgba(AMBER, 0.6)} strokeWidth={2.5} strokeDasharray="8 7" /> : null)}
      <Rails y={y0} h={700} tx={700} lanes={[{name: 'main', c: col.main, x: X.main}, {name: 'debug interrupt', c: col.debug, x: X.debug}, {name: 'button interrupt', c: '#c3b0f5', x: X.button}]} fs={32} />
      {(['main', 'debug', 'button'] as const).map(k => A.bars[k].map((b, i) => tau > b[0] ? <g key={k + i}>
        <RBar x={X[k]} y0={Y(b[0])} y1={Y(Math.min(tau, b[1]))} c={col[k]} w={84} torn={k === 'main' && !good && i === 0 && tau >= b[1]} />
      </g> : null))}
      {crit.map((c, i) => tau > c[0] ? <RBar key={'c' + i} x={X.main} y0={Y(c[0])} y1={Y(Math.min(tau, c[1]))} c={AMBER} w={44} hatch /> : null)}
      {/* pending: a dotted row of stars until the button is served */}
      {tau > M.press ? Array.from({length: Math.floor((Math.min(tau, served) - M.press) / 0.5)}, (_, i) => <path key={i} d="M 0 -11 L 3 -3 L 11 -3 L 5 3 L 7 11 L 0 6 L -7 11 L -5 3 L -11 -3 L -3 -3 Z" fill="#c3b0f5" transform={`translate(${X.button},${Y(M.press + 0.35 + i * 0.5)})`} />) : null}
      {tau > M.press ? <g><polygon points="0,0 34,-15 34,15" fill={IRQ} transform={`translate(${X.button + 24},${Y(M.press)})`} /><text x={X.button + 68} y={Y(M.press) + 10} fontFamily={FONT} fontWeight={800} fontSize={28} fill="#c3b0f5">press</text></g> : null}
      {tau > M.press + 1.5 ? <text x={X.button + 30} y={Y(M.press + (good ? 1.6 : 3.2)) + 10} fontFamily={FONT} fontWeight={700} fontSize={28} fill="#c3b0f5">pending</text> : null}
      {tau > A.bars.debug[0][0] + 1 ? <text x={X.debug + 58} y={Y(A.bars.debug[0][0]) + 42} fontFamily={FONT} fontWeight={700} fontSize={28} fill={col.debug}>debug output</text> : null}
      {tau >= served + 0.8 ? <text x={X.button - 58} y={Y(served) + 34} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={28} fill="#c3b0f5">{good ? 'handled next' : 'handled at last'}</text> : null}
      {rewinding && !good ? <g fill={C.gold} opacity={0.9}>{[0, 1].map(i => <path key={i} d={`M 630 ${560 + i * 54} l -30 46 h 60 Z`} />)}</g> : null}
    </SvgL>
    <Lines x={100} y={258} w={520} s={30} gap={14} items={[
      {at: 'main', t: 'main has the button interrupt off', c: AMBER},
      {at: 'dbg', t: 'debug interrupt runs', c: col.debug},
      {at: 'wait', t: 'button still waiting', c: IRQ},
    ]} />
    {S.on('all') ? <div style={{position: 'absolute', left: 100, top: 560, width: 500, opacity: ez(S, 'all', 14), fontFamily: FONT, background: rgba(MAIN, 0.12), border: `2.5px solid ${MAIN}`, borderRadius: 16, padding: '18px 24px', boxSizing: 'border-box'}}>
      <div style={{fontSize: 26, fontWeight: 800, color: MAIN, marginBottom: 6}}>the fix</div><div style={{fontSize: 32, fontWeight: 700, color: C.text, lineHeight: 1.3}}>turn off everything less important too</div></div> : null}
    <Lab x={100} y={800} w={520} s={30} wt={600} c={C.dim} o={ez(S, 'ask', 14)}>Is this the most important thing the processor could be doing?</Lab>
  </>;
};
