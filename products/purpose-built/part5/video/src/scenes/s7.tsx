// Scenes for section 7: The multimeter (S7-1, S7-2, S7-3)
import React from 'react';
import {C, rgba, useS, Svg, H, rnd, MONO} from '../kit';
import {Illus} from '../fx';
import {Board, BD, bp, Meter, Probe, Tx, Mark, Sym, IconTag, IconPlate, IconFlag, Draw, lerp, clamp01, mix, Lb, interpolate, CL} from '../motifs';

const MX = 330, MY = 600, MS = 1.05;
const jack = (i: number, x = MX, y = MY, s = MS) => ({x: x + (i ? 50 : -50) * s, y: y + 190 * s});
type Pt = {x: number; y: number};
const lp = (a: Pt, b: Pt, t: number): Pt => ({x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t)});

// S7-1: the red probe's landings, and a marker flag where the voltage is missing
export const F21: React.FC = () => {
  const S = useS();
  const BX = 860, BY = 300, BS = 1.25;
  const meter = S.ease('2.48s', 16);
  const gnd = bp(BX, BY, BS, BD.gnd), pp = bp(BX, BY, BS, BD.procPwr), cp = bp(BX, BY, BS, BD.chip2Pwr);
  const restB = {x: 600, y: 930}, restR = {x: 700, y: 930};
  let blk = lp(restB, {x: gnd.x, y: gnd.y}, S.ease('10.40s', 22));
  let red = restR;
  red = lp(red, {x: 900, y: 600}, S.ease('12.08s', 14));
  red = lp(red, pp, S.ease('12.08s', 30, 14));
  red = lp(red, {x: pp.x + 60, y: pp.y - 80}, S.ease('17.12s', 10));
  red = lp(red, cp, S.ease('17.12s', 18, 10));
  const pos = S.on('9.52s') ? 0 : -1;
  let read = '', unit = '';
  if (S.on('9.52s')) { read = '0.0'; unit = 'V'; }
  if (S.on('14.40s')) { read = (3.3 * S.ease('14.40s', 14)).toFixed(1); }
  if (S.on('18.80s')) { read = (3.3 * (1 - S.ease('18.80s', 10))).toFixed(1); }
  if (S.on('27.04s')) { read = '0.0–20.0 V'; unit = ''; }
  if (S.on('29.28s')) { read = '0.00–2.00 V'; unit = ''; }
  const lit = S.on('6.56s') ? [0, 1, 2] : [];
  return (
    <>
      <H color={C.gold} at="0.30s">Voltage: is it even powered?</H>
      <Svg>
        <g opacity={S.ease('2.48s', 16, 4)}><Board x={BX} y={BY} s={BS} /></g>
        <Meter x={MX} y={MY} s={MS} o={meter} pos={pos} read={read} unit={unit} lit={S.on('9.52s') ? [0] : lit} dimOthers={S.ease('7.72s', 10)} />
        {/* price tag */}
        <g opacity={S.ease('5.20s', 12)}>
          <line x1={MX + 120} y1={MY - 190} x2={MX + 190} y2={MY - 150} stroke={C.dim} strokeWidth={2} />
          <IconTag x={MX + 200} y={MY - 160} s={1.3} h={110} />
          <IconPlate x={MX + 200} y={MY - 70} s={0.42} />
        </g>
        {meter > 0 ? <>
          <Probe ax={jack(0).x} ay={jack(0).y} tx={blk.x} ty={blk.y} c="#4a4f58" o={meter} />
          <Probe ax={jack(1).x} ay={jack(1).y} tx={red.x} ty={red.y} c={C.red} o={meter} />
        </> : null}
        {S.on('11.20s') ? <Sym k="gnd" x={gnd.x - 50} y={gnd.y + 20} c={C.text} o={S.ease('11.20s', 10)} /> : null}
        {S.on('16.36s') ? <g opacity={S.ease('16.36s', 10) * (1 - S.ease('17.12s', 10))}>
          <line x1={pp.x + 20} y1={pp.y - 10} x2={pp.x + 60} y2={268} stroke={C.green} strokeWidth={2} />
          <Mark x={pp.x + 90} y={250} ok s={40} />
        </g> : null}
        {S.on('20.40s') ? <IconFlag x={cp.x + 70} y={cp.y + 20} s={1.1} o={S.ease('20.40s', 10)} /> : null}
      </Svg>
      <Lb at="16.36s" x={pp.x + 130} y={228} s={32} c={C.green} out="17.12s">powered</Lb>
      <Lb at="20.40s" x={cp.x - 40} y={232} s={30} c={C.text}>no power: start here</Lb>
      <Lb at="24.56s" x={100} y={900} w={460} s={34} c={C.gold} center>is it even powered?</Lb>
    </>
  );
};

// S7-2: the beep track, a strip that records what the meter hears
export const F22: React.FC = () => {
  const S = useS();
  const BX = 900, BY = 420, BS = 1;
  const t = S.f / 30 - 0.2;
  const hover1 = {x: 1150, y: 410}, hover2 = {x: 1350, y: 410};
  const restB = {x: 600, y: 930}, restR = {x: 700, y: 930};
  const meet = {x: 1250, y: 380};
  const cab = {a: {x: 790, y: 318}, b: {x: 1730, y: 318}};
  const c1 = bp(BX, BY, BS, {x: 500, y: 316}), c2 = bp(BX, BY, BS, {x: 590, y: 340});
  const h = (i: number) => bp(BX, BY, BS, BD.hdr(i));
  // probe paths
  let b: Pt = restB, r: Pt = restR;
  const steps: [string, Pt, Pt, number][] = [
    ['5.68s', hover1, hover2, 16], ['16.24s', {x: meet.x - 4, y: meet.y}, {x: meet.x + 4, y: meet.y}, 14],
    ['20.80s', cab.a, {x: 1300, y: 260}, 16], ['21.76s', cab.a, cab.b, 16],
    ['25.44s', c1, c2, 16], ['34.64s', h(2), h(6), 14],
  ];
  steps.forEach(([k, pb, pr, d]) => { const p = S.ease(k, d); b = lp(b, pb, p); r = lp(r, pr, p); });
  const off = S.on('7.92s');
  const banner = S.ease('7.92s', 12);
  const cable = S.ease('20.80s', 14) * (1 - S.ease('25.44s', 12));
  // beep track
  const T0 = 16.24, T1 = 36.6, X0 = 120, X1 = 1800, SY = 962;
  const amp = (tt: number) => {
    if (tt >= 18.04 && tt < 18.7) return 22;
    if (tt >= 23.68 && tt < 24.3) return 22;
    if (tt >= 30.24 && tt < 32.44) return rnd('rg' + Math.floor(tt * 8)) > 0.55 ? 8 + 16 * rnd('ra' + Math.floor(tt * 8)) : 0;
    return 0;
  };
  let track = '';
  if (t > T0) {
    const n = Math.floor((Math.min(t, T1) - T0) * 30);
    for (let i = 0; i <= n; i++) { const tt = T0 + i / 30; const x = X0 + ((tt - T0) / (T1 - T0)) * (X1 - X0); const a = amp(tt); track += `${i ? 'L' : 'M'}${x.toFixed(1)},${(SY + (a ? (i % 2 ? -a : a) : 0)).toFixed(1)}`; }
  }
  const beeping = amp(t) > 0;
  const slideP = interpolate(S.f, [S.at('28.40s'), S.at('32.44s')], [0, 1], CL);
  const ghostOn = S.on('28.40s') && !S.on('34.64s');
  const gx = lerp(h(1).x, h(4).x, slideP);
  return (
    <>
      <H color={C.gold} at="0.30s">Continuity: is it connected?</H>
      <Svg>
        <g opacity={S.ease('0.30s', 12)}><Board x={BX} y={BY} s={BS} pwr={off ? 0 : 1} /></g>
        {/* ghost of a powered board */}
        {S.on('15.04s') ? <g opacity={0.45 * S.ease('15.04s', 8) * (1 - S.ease('16.24s', 12))}><Board x={BX + 60} y={BY - 60} s={BS * 0.9} pwr={1} led={1} /></g> : null}
        {/* the crack */}
        {S.on('25.44s') ? <path d={`M${(c1.x + c2.x) / 2 - 8},${(c1.y + c2.y) / 2 - 18} L${(c1.x + c2.x) / 2 + 4},${(c1.y + c2.y) / 2 - 2} L${(c1.x + c2.x) / 2 - 4},${(c1.y + c2.y) / 2 + 6} L${(c1.x + c2.x) / 2 + 8},${(c1.y + c2.y) / 2 + 20}`} fill="none" stroke={C.bg} strokeWidth={5} opacity={S.ease('25.44s', 8) * (1 - S.ease('34.64s', 10))} /> : null}
        {/* the cable */}
        {cable > 0 ? <g opacity={cable}>
          <path d={`M${cab.a.x + 30},${cab.a.y + 20} C1000,${cab.a.y + 90} 1500,${cab.a.y - 40} ${cab.b.x - 30},${cab.b.y + 20}`} fill="none" stroke={C.slate} strokeWidth={14} strokeLinecap="round" />
          {[cab.a, cab.b].map((p, i) => <g key={i}><rect x={p.x - 34} y={p.y + 6} width={68} height={44} rx={8} fill="#2a2f39" stroke={C.slate} strokeWidth={3} /><circle cx={p.x} cy={p.y + 20} r={6} fill={C.copper} /></g>)}
        </g> : null}
        {/* current through the probes */}
        {S.on('10.48s') && !S.on('16.24s') ? <path d={`M${hover1.x},${hover1.y + 10} Q${(hover1.x + hover2.x) / 2},${hover1.y + 150} ${hover2.x},${hover2.y + 10}`} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="10 8" strokeDashoffset={-(S.f - S.at('10.48s')) * 2} opacity={0.6 * S.ease('10.48s', 10) * (1 - S.ease('16.24s', 8))} /> : null}
        {/* ghost slide along the header */}
        {ghostOn ? <g opacity={0.55}>
          <Probe ax={jack(1).x} ay={jack(1).y} tx={gx} ty={h(1).y} c={C.red} ang={S.on('32.44s') ? 70 : 20} o={0.8} />
          {S.on('32.44s') ? <line x1={h(3).x - 14} y1={h(3).y} x2={h(5).x + 14} y2={h(5).y} stroke={C.red} strokeWidth={6} strokeLinecap="round" /> : null}
        </g> : null}
        {S.on('33.48s') ? <rect x={h(4).x - 10} y={h(4).y - 30} width={20} height={30} rx={3} fill={C.copper} transform={`rotate(${28 * S.ease('33.48s', 10)} ${h(4).x} ${h(4).y})`} opacity={1 - S.ease('34.64s', 10) * 0.6} /> : null}
        {S.on('32.44s') && !S.on('34.64s') ? <Mark x={h(4).x} y={h(4).y - 90} ok={false} s={44} /> : null}
        <Meter x={MX} y={MY} s={MS} pos={S.on('1.36s') ? 1 : -1} read="" lit={[1]} beep={S.on('2.72s') ? (beeping ? 1 : 0.6) : 0} />
        <Probe ax={jack(0).x} ay={jack(0).y} tx={b.x} ty={b.y} c="#4a4f58" />
        {!ghostOn ? <Probe ax={jack(1).x} ay={jack(1).y} tx={r.x} ty={r.y} c={C.red} /> : null}
        {/* banners and marks */}
        {banner > 0 && !S.on('20.80s') ? <g opacity={banner}>
          <rect x={BX + 150} y={BY + 374} width={240} height={52} rx={10} fill={rgba(C.gold, 0.2)} stroke={C.gold} strokeWidth={3} />
          <Tx x={BX + 270} y={BY + 410} s={30} c={C.gold} a="middle">board OFF</Tx>
          {S.on('12.96s') ? <Mark x={BX + 430} y={BY + 400} ok s={40} o={S.ease('12.96s', 8)} /> : null}
        </g> : null}
        {S.on('15.04s') && !S.on('16.24s') ? <Mark x={BX + 690} y={BY - 40} ok={false} s={44} o={S.ease('15.04s', 8) * (1 - S.ease('16.24s', 10))} /> : null}
        {S.on('24.60s') && !S.on('25.44s') ? <Mark x={1260} y={250} ok s={44} o={S.ease('24.60s', 8)} /> : null}
        {S.on('26.80s') && !S.on('28.40s') ? <g opacity={S.ease('26.80s', 8)}><line x1={(c1.x + c2.x) / 2 + 12} y1={(c1.y + c2.y) / 2} x2={1666} y2={700} stroke={C.red} strokeWidth={2.5} /><Mark x={1690} y={690} ok={false} s={44} /></g> : null}
        {/* the beep track */}
        {S.on('16.24s') ? <g opacity={S.ease('16.24s', 10)}>
          <rect x={X0 - 20} y={SY - 40} width={X1 - X0 + 40} height={80} rx={12} fill={rgba(C.gold, 0.06)} stroke={rgba(C.gold, 0.4)} strokeWidth={2} />
          <path d={track} fill="none" stroke={C.gold} strokeWidth={3} strokeLinejoin="round" />
        </g> : null}
      </Svg>
      <Lb at="6.28s" x={1000} y={232} s={34} c={C.text} out="7.92s">are these two points connected?</Lb>
      <Lb at="15.04s" x={BX + 610} y={BY - 128} s={30} c={C.red} out="16.24s">risky</Lb>
      <Lb at="19.28s" x={X0 + ((18.04 - T0) / (T1 - T0)) * (X1 - X0) - 20} y={SY - 92} s={28} c={C.gold} out="25.28s">the beeper works</Lb>
      <Lb at="26.80s" x={1650} y={724} s={30} c={C.red} out="28.40s">broken</Lb>
      <Lb at="34.64s" x={1000} y={232} s={34} c={C.text}>two points only, gently</Lb>
      {S.on('16.24s') ? <Illus x={X1 - 150} y={SY - 84} at="16.24s" /> : null}
    </>
  );
};

// S7-3: the meter spliced into the supply line, current flowing through it
export const F23: React.FC = () => {
  const S = useS();
  const mx = 960, my = 460, ms = 1;
  const j0 = jack(0, mx, my, ms), j1 = jack(1, mx, my, ms);
  const LY = 830, GX0 = 900, GX1 = 1020, SX = 380, BXX = 1400;
  const line = S.ease('3.76s', 14);
  const gap = S.ease('4.24s', 8);
  const leads = S.ease('4.24s', 12, 8);
  const boardOn = S.ease('5.76s', 10);
  const nano = S.ease('8.48s', 14) * (1 - S.ease('14.56s', 16));
  const nanoX = 1330 + S.ease('14.56s', 16) * 700;
  const tagH = 60 + 70 * S.ease('9.20s', 10) + 90 * S.ease('9.60s', 12);
  const grey = S.ease('11.04s', 12);
  const bright = S.on('13.84s') ? 1 : 1 - 0.5 * nano;
  // flowing dots along the circuit
  const path: Pt[] = gap > 0.5 && leads < 1 ? [{x: SX, y: LY}, {x: GX0, y: LY}] : leads >= 1 ? [{x: SX, y: LY}, {x: GX0, y: LY}, j0, j1, {x: GX1, y: LY}, {x: BXX, y: LY}] : [{x: SX, y: LY}, {x: BXX, y: LY}];
  const segs = path.slice(1).map((p, i) => Math.hypot(p.x - path[i].x, p.y - path[i].y));
  const total = segs.reduce((a, b) => a + b, 0);
  const at = (d: number): Pt => { let k = 0; while (k < segs.length - 1 && d > segs[k]) { d -= segs[k]; k++; } const t = clamp01(d / segs[k]); return lp(path[k], path[k + 1], t); };
  const flowing = S.on('3.76s');
  const blocked = gap > 0.5 && leads < 1;
  const dots = flowing ? Array.from({length: Math.floor(total / 60)}, (_, i) => {
    const d = ((i * 60 + (blocked ? 0 : (S.f - S.at('3.76s')) * 4)) % total);
    return at(d);
  }) : [];
  const val = S.on('6.48s') ? Math.round(42 * S.ease('6.48s', 20)) : 0;
  return (
    <>
      <H color={C.gold} at="0.30s">Current: how much does it draw?</H>
      <Svg>
        {/* supply and board */}
        <g opacity={line}>
          <rect x={160} y={LY - 70} width={220} height={140} rx={14} fill="#2a2f39" stroke={C.slate} strokeWidth={4} />
          <Tx x={270} y={LY + 10} s={30} c={C.text} a="middle">supply</Tx>
          <path d={blocked || leads > 0 ? `M${SX},${LY} L${GX0},${LY} M${GX1},${LY} L${BXX},${LY}` : `M${SX},${LY} L${BXX},${LY}`} fill="none" stroke={C.copper} strokeWidth={8} />
        </g>
        <Board x={BXX} y={LY - 130} s={0.5} led={boardOn} pwr={boardOn} o={S.ease('3.76s', 12)} />
        {leads > 0 ? <>
          <Draw d={`M${j0.x},${j0.y} C${j0.x},${LY - 60} ${GX0},${LY - 60} ${GX0},${LY}`} p={leads} c="#4a4f58" w={6} len={400} />
          <Draw d={`M${j1.x},${j1.y} C${j1.x},${LY - 60} ${GX1},${LY - 60} ${GX1},${LY}`} p={leads} c={C.red} w={6} len={400} />
        </> : null}
        {dots.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={7} fill={C.gold} />)}
        <g opacity={bright}><Meter x={mx} y={my} s={ms} pos={S.on('1.28s') ? 2 : -1} read={S.on('6.48s') ? String(val) : '0'} unit={S.on('2.24s') ? 'mA' : ''} lit={S.on('s3') ? [0, 1, 2] : [2]} /></g>
        {/* the nanoamp meter */}
        {nano > 0 ? <g opacity={nano * (1 - 0.55 * grey)}>
          <Meter x={nanoX} y={430} s={0.72} nano pos={0} read="" />
          <IconTag x={nanoX + 150} y={260} s={1} h={tagH} c={grey > 0 ? C.dim : C.gold} />
        </g> : null}
      </Svg>
      {nano > 0 ? <div style={{position: 'absolute', inset: 0, opacity: nano}}>
        <Lb at="11.04s" x={1170} y={630} w={640} s={30} c={C.dim} wrap>very low power needs more than a meter anyway</Lb>
      </div> : null}
      <Illus x={640} y={520} t="for example" at="6.48s" />
      {[['V', 'is it powered?', '18.72s'], ['Ω', 'is it connected?', '19.60s'], ['mA', 'how much does it draw?', '21.44s']].map(([u, q, k], i) => (
        <Lb key={u} at={k} x={1170} y={300 + i * 90} s={34} c={C.text}><span style={{color: C.gold, fontFamily: MONO}}>{u}</span>{'  ' + q}</Lb>
      ))}
      <Lb at="s3" x={160} y={300} w={600} s={34} c={C.gold} wrap>three positions, three questions</Lb>
    </>
  );
};
