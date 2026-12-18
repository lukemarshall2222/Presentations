// S0 cold open: two candles (three.js in SVG cells), and the title chalked on a door.
import React from 'react';
import {C, FONT, HAND, rgba, useS, Sv, Tx, Lbl, Night, StoneWall, Cell, M, TH, MEAS, mix, cl01, seg, useUid} from '../world';
import {OrthoStage, Candle3D, px} from '../world3d';
import {Note, Illus} from '../series';
import {RustCard} from '../rustkit';
import * as code from '../code';

// ------------------------------------------------------------------ S0001 one second of waiting
/** The two cells of the opening (recalled in S0701). Candle heights in px; one second of processor time burns SEC px. */
export const OPEN = {L: {x: 450, cx: 565}, R: {x: 1355, cx: 1470}, y: 250, w: 230, h: 420, H0: 236, SEC: 190, r: 26};
export const S0001: React.FC = () => {
  const S = useS();
  const burn = S.lin('check', S.at('sleep') - S.at('check'));       // the spin: one second of processor time, almost all of it
  const used = 0.9;                                                   // 0.82–1.00 s measured: drawn at 0.9 s
  const hL = OPEN.H0 - OPEN.SEC * used * burn;
  const pinch = 1 - S.lin('sleep', 6);                                // the sleeper's flame pinched out at once
  const relight = S.lin('ask', 10, 6);
  const rLit = Math.max(pinch, relight);
  const band = S.lin('almost', 14), hair = S.lin('few', 12);
  const one = S.on('ask', 4);
  const baseY = OPEN.y + OPEN.h - 12;
  const drips = [0, 1, 2, 3].map(i => cl01((burn - 0.15 - i * 0.2) * 2.2));
  return <>
    <Night />
    <Sv>
      <StoneWall x={0} y={150} w={1920} h={560} seed="s1" />
      <rect x={0} y={700} width={1920} height={30} fill={M.stoneL} />
      <Cell x={OPEN.L.x} y={OPEN.y} w={OPEN.w} h={OPEN.h} n={1} slate={one ? '1' : '0'} f={S.f} glow={1} />
      <Cell x={OPEN.R.x} y={OPEN.y} w={OPEN.w} h={OPEN.h} n={2} slate={one ? '1' : '0'} f={S.f} glow={rLit} />
    </Sv>
    <OrthoStage>
      <ambientLight intensity={0.35} />
      <directionalLight position={[-500, 300, 500]} intensity={1.7} color="#ffe1b0" />
      <directionalLight position={[600, 100, 300]} intensity={0.25} color="#9fb4ff" />
      <Candle3D pos={px(OPEN.L.cx, baseY)} h={hL} r={OPEN.r} wax={TH.main} lit={1} f={S.f} seed={1} drips={drips} light={1.2}
        band={band > 0 ? [{a: OPEN.H0 - OPEN.SEC, b: OPEN.H0, c: C.gold, o: 0.18 * band}, {a: OPEN.H0 - OPEN.SEC - 1.5, b: OPEN.H0 - OPEN.SEC + 1.5, c: C.gold, o: 0.9 * band}] : []} />
      <Candle3D pos={px(OPEN.R.cx, baseY)} h={OPEN.H0} r={OPEN.r} wax={TH.main} lit={rLit} f={S.f} seed={2} light={1.2}
        band={hair > 0 ? [{a: OPEN.H0 - 3, b: OPEN.H0 - 0.5, c: C.gold, o: 0.95 * hair}] : []} />
    </OrthoStage>
    <Sv>
      {/* the one-second band and its labels */}
      {band > 0 ? <g opacity={band}>
        <line x1={OPEN.L.cx + 40} y1={baseY - OPEN.H0} x2={OPEN.L.cx + 60} y2={baseY - OPEN.H0} stroke={C.gold} strokeWidth={3} />
        <line x1={OPEN.L.cx + 40} y1={baseY - OPEN.H0 + OPEN.SEC} x2={OPEN.L.cx + 60} y2={baseY - OPEN.H0 + OPEN.SEC} stroke={C.gold} strokeWidth={3} />
        <line x1={OPEN.L.cx + 50} y1={baseY - OPEN.H0} x2={OPEN.L.cx + 50} y2={baseY - OPEN.H0 + OPEN.SEC} stroke={C.gold} strokeWidth={3} />
        <Tx x={OPEN.L.cx + 76} y={baseY - OPEN.H0 + OPEN.SEC / 2 + 10} s={28} w={700} c={C.gold} a="start">1 s of</Tx>
        <Tx x={OPEN.L.cx + 76} y={baseY - OPEN.H0 + OPEN.SEC / 2 + 44} s={28} w={700} c={C.gold} a="start">processor</Tx>
      </g> : null}
      {hair > 0 ? <g opacity={hair}>
        <line x1={OPEN.R.cx + 36} y1={baseY - OPEN.H0 + 2} x2={OPEN.R.cx + 66} y2={baseY - OPEN.H0 + 2} stroke={C.gold} strokeWidth={3} />
        <Tx x={OPEN.R.cx + 76} y={baseY - OPEN.H0 + 12} s={28} w={700} c={C.gold} a="start">3–8 µs</Tx>
      </g> : null}
      <Tx x={OPEN.L.cx} y={142} s={38} w={800} c={C.text} o={S.lin('check', 12)}>spinning</Tx>
      <Tx x={OPEN.R.cx} y={142} s={38} w={800} c={C.text} o={S.lin('sleep', 12)}>sleeping</Tx>
    </Sv>
    <RustCard code={code.SPIN_LOOP} x={100} y={752} s={26} at="check" />
    <RustCard code={code.SLEEP_LOOP} x={1092} y={752} s={26} at="sleep" border={C.teal} />
    <Lbl x={100} y={856} w={930} s={30} wt={600} c={C.dim} o={S.lin('almost', 12)}>processor time used: <span style={{color: C.gold, fontWeight: 800, fontSize: 40}}>0.82–1.00 s</span></Lbl>
    <Lbl x={1092} y={856} w={760} s={30} wt={600} c={C.dim} o={S.lin('few', 12)}>processor time used: <span style={{color: C.gold, fontWeight: 800, fontSize: 40}}>3–8 µs</span></Lbl>
    <Note x={100} y={928} w={1700} at="almost" d={10}>{MEAS}: a one-second wait, eleven runs each</Note>
    <Illus x={1640} y={128} />
  </>;
};

// ------------------------------------------------------------------ S0002 the title, chalked on a door
const TITLE = 'Sleep on It';
export const S0002: React.FC = () => {
  const S = useS();
  const id = useUid('ch');
  const t0 = 4, per = 7;                                       // one letter every 7 frames
  const last = t0 + (TITLE.length - 1) * per + 14;
  const sub = cl01((S.f - last) / 18);
  const strip = 1 - cl01((S.f - last - 20) / 8);              // the candlelight under the door goes out
  const dx = 470, dw = 980, dy = 120, dh = 880;
  return <>
    <Night />
    <Sv>
      <defs>
        <filter id={id}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={3} /><feDisplacementMap in="SourceGraphic" scale={4} /></filter>
        <linearGradient id={id + 'l'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={M.halo} stopOpacity="0.9" /><stop offset="1" stopColor={M.halo} stopOpacity="0" /></linearGradient>
      </defs>
      <StoneWall x={0} y={0} w={1920} h={1080} seed="s2" />
      <rect x={dx - 40} y={dy - 30} width={dw + 80} height={dh + 40} rx={20} fill={M.stoneL} stroke={M.mortar} strokeWidth={3} />
      <rect x={dx} y={dy} width={dw} height={dh} rx={10} fill={M.oak} stroke={M.oakD} strokeWidth={4} />
      {Array.from({length: 7}, (_, k) => <line key={k} x1={dx + (k + 1) * dw / 8} y1={dy + 6} x2={dx + (k + 1) * dw / 8} y2={dy + dh - 6} stroke={M.oakD} strokeWidth={3} />)}
      {[0.12, 0.88].map(k => <g key={k}><rect x={dx} y={dy + dh * k - 14} width={dw} height={28} fill={M.iron} />{[0.05, 0.95].map(j => <circle key={j} cx={dx + dw * j} cy={dy + dh * k} r={8} fill="#3c3f47" />)}</g>)}
      {/* the light under the door */}
      <rect x={dx + 20} y={dy + dh} width={dw - 40} height={10} fill={M.halo} opacity={0.85 * strip} />
      <rect x={dx - 60} y={dy + dh + 10} width={dw + 120} height={60} fill={`url(#${id}l)`} opacity={0.35 * strip} />
      {/* the slate */}
      <rect x={dx + 80} y={dy + 190} width={dw - 160} height={500} rx={12} fill={M.oakL} stroke={M.oakD} strokeWidth={4} />
      <rect x={dx + 104} y={dy + 214} width={dw - 208} height={452} rx={6} fill={M.slate} />
      <path d={`M${dx + 160},${dy + 600} q 300,-30 620,10`} stroke="rgba(236,230,214,0.07)" strokeWidth={30} fill="none" />
      <text x={dx + dw / 2} y={dy + 470} textAnchor="middle" fontFamily={HAND} fontSize={170} fontWeight={700} filter={`url(#${id})`}>
        {TITLE.split('').map((ch, i) => {
          const p = cl01((S.f - t0 - i * per) / 14);
          return <tspan key={i} fill={M.chalk} fillOpacity={seg(p, 0.55, 1)} stroke={M.chalk} strokeWidth={3} strokeDasharray="700 700" strokeDashoffset={700 * (1 - p)} strokeOpacity={p > 0 ? 0.9 : 0}>{ch}</tspan>;
        })}
      </text>
      <text x={dx + dw / 2} y={dy + 580} textAnchor="middle" fontFamily={HAND} fontSize={54} fontWeight={700} fill={M.chalk} opacity={sub} filter={`url(#${id})`}>operating system primitives in Rust</text>
    </Sv>
    <Illus x={1640} y={128} />
  </>;
};
