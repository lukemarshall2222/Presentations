// S6 the sequence lock: the number card, the lane rope between the fences, through moving water, through the railings.
import React, {useMemo} from 'react';
import {wave} from '@remotion/effects/wave';
import {C, FONT, MONO, rgba, useS, Sv, Tx, Lbl, L, CAP, O, Cap, CapTop, PaceClock, NumCard, Mark, Ex, Sky, Cd, Facts, mix, cl01, sm} from '../world';
import {Fx, Note, Illus} from '../series';
import {HAND, Ring} from '../kit';
import {RustCard, rustGeom} from '../rustkit';
import {Stage3D, drawTexture, useFontsReady, useBaked, once, THREE, V3} from '../lib3d';
import {bakeRope} from '../bakes';
import * as code from '../code';

/** A small copy of the pace clock: dial, ticks and the hand (and, for a torn copy, a ghost of the hand). */
const MiniClock: React.FC<{x: number; y: number; r: number; hand: number; ghost?: number}> = ({x, y, r, hand, ghost}) => <g>
  <circle cx={x} cy={y} r={r * 1.1} fill={L.iron} />
  <circle cx={x} cy={y} r={r} fill="#eef1f2" />
  {Array.from({length: 12}, (_, i) => { const a = (i / 12) * 2 * Math.PI; return <line key={i} x1={x + Math.sin(a) * r * 0.78} y1={y - Math.cos(a) * r * 0.78} x2={x + Math.sin(a) * r * 0.94} y2={y - Math.cos(a) * r * 0.94} stroke={L.ink} strokeWidth={Math.max(2, r * 0.05)} />; })}
  {ghost !== undefined ? <line x1={x} y1={y} x2={x + Math.sin((ghost * Math.PI) / 180) * r * 0.8} y2={y - Math.cos((ghost * Math.PI) / 180) * r * 0.8} stroke="#d9382f" strokeOpacity={0.35} strokeWidth={Math.max(3, r * 0.07)} strokeLinecap="round" /> : null}
  <line x1={x} y1={y} x2={x + Math.sin((hand * Math.PI) / 180) * r * 0.8} y2={y - Math.cos((hand * Math.PI) / 180) * r * 0.8} stroke="#d9382f" strokeWidth={Math.max(3, r * 0.07)} strokeLinecap="round" />
  <circle cx={x} cy={y} r={Math.max(3, r * 0.08)} fill={L.ink} />
</g>;
const Retry: React.FC<{x: number; y: number; p: number}> = ({x, y, p}) => p <= 0 ? null : <g opacity={cl01(p * 1.5)}>
  <path d={`M${x + 26},${y - 14} A26,26 0 1 0 ${x + 30},${y + 10}`} stroke={L.coral} strokeWidth={6} fill="none" strokeLinecap="round" />
  <polygon points="0,0 -14,-8 -14,8" fill={L.coral} transform={`translate(${x + 28},${y - 18}) rotate(-70)`} />
</g>;

// ------------------------------------------------------------------ S0601 the number card (SVG)
type Flip = {at: number; from: number; to: number};
export const S0601: React.FC = () => {
  const S = useS();
  const W = S.at('writer'), T = S.at('twice'), A = S.at('anything'), R = S.at('reader');
  const flips: Flip[] = [{at: W + 5, from: 6, to: 7}, {at: W + 70, from: 7, to: 8}, {at: T + 2, from: 8, to: 9}, {at: T + 60, from: 9, to: 10}];
  const moves = [[W + 15, W + 60], [T + 10, T + 52]];
  const handAt = (f: number) => moves.reduce((a, [m0, m1]) => a + 36 * sm((f - m0) / (m1 - m0)), 0);
  const cur = [...flips].reverse().find(fl => S.f >= fl.at);
  const writing = flips.some(fl => S.f >= fl.at - 6 && S.f < fl.at + 12);
  const hand = handAt(S.f);
  // reader rows: each item appears on its own frame
  type It = {at: number; k: 'card' | 'clock' | 'tick' | 'retry'; n?: number; f?: number};
  const rowA: It[] = [{at: R + 4, k: 'card', n: 8}, {at: R + 30, k: 'clock', f: R + 30}, {at: R + 56, k: 'card', n: 8}, {at: T, k: 'tick'}];
  const rowB: It[] = [{at: T - 10, k: 'card', n: 8}, {at: T + 26, k: 'clock', f: T + 26}, {at: T + 46, k: 'card', n: 9}, {at: A, k: 'retry'},
    {at: A + 12, k: 'card', n: 10}, {at: A + 28, k: 'clock', f: A + 28}, {at: A + 44, k: 'card', n: 10}, {at: A + 56, k: 'tick'}];
  const RX = 1090, STEP = 88;
  const drawRow = (row: It[], y: number, c: string) => <g>
    {S.f >= row[0].at - 8 ? <CapTop x={RX - 50} y={y} c={c} r={22} o={cl01((S.f - row[0].at + 8) / 8)} /> : null}
    {row.map((it, i) => {
      if (S.f < it.at) return null;
      const p = S.sp(it.at), x = RX + i * STEP;
      if (it.k === 'card') return <g key={i} opacity={cl01(p * 1.5)}><NumCard x={x} y={y - 42} n={it.n!} w={64} string={false} /></g>;
      if (it.k === 'clock') { const f = it.f!; const h = handAt(f); const torn = moves.some(([m0, m1]) => f > m0 && f < m1); return <g key={i} opacity={cl01(p * 1.5)}><MiniClock x={x + 32} y={y} r={34} hand={h} ghost={torn ? h - 18 : undefined} /></g>; }
      if (it.k === 'retry') return <Retry key={i} x={x + 18} y={y} p={p} />;
      return <Mark key={i} x={x + 32} y={y} ok p={p} r={28} />;
    })}
  </g>;
  return <>
    <Sky glow={[25, 40]} />
    <Sv>
      <PaceClock id="s601" x={430} y={470} r={230} hand={hand} />
      <NumCard x={720} y={330} n={cur ? cur.to : 6} prev={cur ? cur.from : undefined} flip={cur ? cl01((S.f - cur.at) / 10) : 1} w={130} />
      <Tx x={785} y={548} s={28} w={700} c={C.dim} o={S.lin('counter', 12)}>counter</Tx>
      <Tx x={430} y={790} s={28} w={700} c={C.dim} o={S.lin('counter', 12, 10)}>the data</Tx>
      <Cap x={930} y={560} c={CAP.main} s={1} flip arm={writing ? 1.25 : 0.3} o={S.lin('writer', 10, -12)} />
      <Tx x={930} y={820} s={28} w={700} f={HAND} c={C.dim} o={S.lin('writer', 10, -12)}>writer</Tx>
      {drawRow(rowA, 650, CAP.A)}
      {drawRow(rowB, 810, CAP.B)}
    </Sv>
    <RustCard code={code.SEQ_STRUCT} x={1100} y={140} w={660} s={30} at="seq" border={C.violet} />
    <Ex x={1100 + 660 - 170} y={146} at="seq" d={6} />
    <Lbl x={1040} y={404} w={840} s={28} wt={700} o={S.lin('writer', 12)}><span style={{color: C.dim}}>writer:</span> counter + 1 <span style={{color: L.coral}}>(odd)</span>, write, counter + 1 (even)</Lbl>
    <Lbl x={1040} y={448} w={840} s={28} wt={700} o={S.lin('reader', 12)}><span style={{color: C.dim}}>reader:</span> counter, data, counter</Lbl>
    <Lbl x={1040} y={492} w={840} s={28} wt={700} c={L.coral} o={S.lin('anything', 12)}>retry if unequal or odd</Lbl>
    <Illus x={1040} y={920} at="reader" t="illustration" />
  </>;
};

// ------------------------------------------------------------------ S0602 a lane rope between the fences (Rapier)
const WG = rustGeom(90, 140, 26, 'writer'), RG = rustGeom(90, 560, 26, 'reader');
const RA: [number, number] = [940, WG.lineY(2)], RB: [number, number] = [1065, RG.lineY(2)], RH: [number, number] = [1480, RG.lineY(1)];
const RN = 18;
const dAH = Math.hypot(RH[0] - RA[0], RH[1] - RA[1]), dHB = Math.hypot(RH[0] - RB[0], RH[1] - RB[1]);
const RMID = Math.round((RN - 1) * dAH / (dAH + dHB));
const cols = (src: string, line: number, word: string) => { const l = src.split('\n')[line]; const i = l.indexOf(word); return {from: i, to: i + word.length}; };
export const S0602: React.FC = () => {
  const S = useS();
  const hook = S.at('release', 4), drop = S.at('drop', 4);
  const rope = useBaked(() => once(`rope-s0602-${hook}-${drop}-${S.dur}`, () => bakeRope({A: RA, B: RB, H0: RA, H1: RH, n: RN, len: (dAH + dHB) * 0.99}, {hook, drop, frames: S.dur})), [hook, drop, S.dur]);
  const pts = rope ? rope[Math.max(0, Math.min(rope.length - 1, S.f))] : null;
  const after = S.on('acquire') && !S.on('drop', 14) ? 7 : 6;
  const possible = S.on('drop', 14);
  const wRel = cols(code.SEQ_WRITE, 6, 'Release'), wSt = cols(code.SEQ_WRITE, 4, 'd.store(v, Relaxed)');
  const rAcq = cols(code.SEQ_READ, 0, 'Acquire'), rLd = cols(code.SEQ_READ, 1, 'd.load(Relaxed)');
  return <>
    <Sky glow={[45, 45]} />
    <RustCard code={code.SEQ_WRITE} x={90} y={140} s={26} title="writer" at={0} d={4} border={CAP.A}
      hl={[{line: 4, ...wSt, at: 'atomic', color: O.rlx}, {line: 6, ...wRel, at: 'counter', color: C.gold}, {line: 2, at: 'release', color: C.gold}]} />
    <Ex x={90 + 836 - 170} y={146} at={0} d={10} />
    <RustCard code={code.SEQ_READ} x={90} y={560} s={26} title="reader" at={0} d={12} border={CAP.B}
      hl={[{line: 1, ...rLd, at: 'atomic', color: O.rlx}, {line: 0, ...rAcq, at: 'counter', color: C.green}, {line: 2, at: 'acquire', color: C.green}, {line: 1, at: 'release', d: 6, color: C.gold, out: 'drop'}]} />
    <Ex x={90 + 961 - 170} y={566} at={0} d={18} />
    <Sv>
      {pts ? <g opacity={S.lin(0, 14, 16)}>
        <polyline points={pts.map(p => p.join(',')).join(' ')} fill="none" stroke="#e8e2d2" strokeWidth={4} />
        {pts.map((p, i) => {
          const end = i === 0 ? C.gold : i === RN - 1 ? C.green : (i % 2 ? L.ropeR : L.ropeW);
          return <g key={i}><ellipse cx={p[0] + 2} cy={p[1] + 3} rx={13} ry={11} fill="rgba(0,0,0,0.35)" /><ellipse cx={p[0]} cy={p[1]} rx={13} ry={11} fill={end} stroke="rgba(0,0,0,0.3)" strokeWidth={2} /></g>;
        })}
        {S.f >= hook && S.f < drop ? <g>
          <line x1={1051} y1={RH[1]} x2={pts[RMID][0] - 16} y2={RH[1]} stroke={C.gold} strokeWidth={3} strokeDasharray="8 8" opacity={S.lin('release', 10, 8)} />
          <circle cx={pts[RMID][0]} cy={pts[RMID][1]} r={17} fill="none" stroke={L.ironL} strokeWidth={6} />
        </g> : null}
        {/* the two clips */}
        <rect x={RA[0] - 20} y={RA[1] - 12} width={20} height={24} rx={5} fill={C.gold} />
        <rect x={RB[0] - 20} y={RB[1] - 12} width={20} height={24} rx={5} fill={C.green} />
        {S.on('drop') ? <Tx x={RA[0] + 20} y={RA[1] - 26} s={28} w={700} f={HAND} c={L.coral} a="start" o={S.lin('drop', 10)}>unclipped</Tx> : null}
      </g> : null}
      {S.on('release') ? <g opacity={S.lin('release', 12, 10)}>
        <rect x={1110} y={RG.lineY(3) - 24} width={210} height={48} rx={10} fill={C.panel} stroke={after === 7 ? C.green : C.line} strokeWidth={3} />
        <Tx x={1128} y={RG.lineY(3) + 10} s={28} w={700} f={MONO} a="start" c={C.text}>after = </Tx>
        <Tx x={1290} y={RG.lineY(3) + 10} s={30} w={800} f={MONO} c={after === 7 ? C.green : C.text}>{after}</Tx>
        {possible ? <Tx x={1336} y={RG.lineY(3) + 10} s={26} w={700} a="start" c={L.coral} o={S.lin('drop', 10, 14)}>possible: torn</Tx> : null}
      </g> : null}
    </Sv>
    <Lbl x={1500} y={RH[1] - 26} w={380} s={26} c={C.gold} o={S.lin('release', 12, 12) * (1 - S.lin('drop', 8))}>copy saw a field written after the fence</Lbl>
    <Lbl x={1150} y={136} w={720} s={34} wt={800} o={S.lin('one', 12)}>one writer</Lbl>
    <Lbl x={1150} y={182} w={720} s={27} wt={600} c={L.coral} o={S.lin('undefined', 12)}>plain fields: undefined behaviour, even if the copy is thrown away</Lbl>
    <Lbl x={1150} y={252} w={720} s={27} wt={600} o={S.lin('atomic', 12)}>every field its own atomic, <span style={{color: O.rlx}}>used relaxed</span></Lbl>
    <Lbl x={1110} y={806} w={770} s={27} wt={600} o={S.lin('counter', 12)}>counter: <span style={{color: C.gold}}>release</span> publishes, <span style={{color: C.green}}>acquire</span> receives</Lbl>
    <Lbl x={1110} y={846} w={770} s={27} wt={600} o={S.lin('release', 12)}><Cd c={C.gold}>fence(Release)</Cd> after the odd number</Lbl>
    <Lbl x={1110} y={886} w={770} s={27} wt={600} o={S.lin('acquire', 12)}><Cd c={C.green}>fence(Acquire)</Cd> before the second load</Lbl>
    <Note x={1110} y={936} w={790} at="torn">model check: without either fence, or with a relaxed counter, a torn copy can be accepted</Note>
  </>;
};

// ------------------------------------------------------------------ S0603 through moving water (SVG, with wave)
const BAD = {c1: 190, clk: [520, 420] as [number, number], c2: 700}, GOOD = {c1: 1090, clk: [1420, 420] as [number, number], c2: 1600};
const CR = 150, CW = 130;
export const S0603: React.FC = () => {
  const S = useS();
  const noF = S.at('no'), sameF = S.at('same');
  const wv = S.on('no');
  const amp = 10 * S.lin('no', 16);
  const dim = 1 - 0.55 * S.lin('same', 14);
  const cond = cols(code.SEQ_COND, 0, 'before % 2 == 0');
  const clockCopy = (hand: number, ghost?: number) => <svg width={2 * CR + 40} height={2 * CR + 40} style={{position: 'absolute', left: 0, top: 0}}>
    <MiniClock x={CR + 20} y={CR + 20} r={CR} hand={hand} ghost={ghost} />
  </svg>;
  return <>
    <Sky glow={[50, 40]} />
    <Lbl x={0} y={128} w={1920} center s={54} wt={700} c={C.gold} o={S.lin('keep', 12) * (1 - S.lin('same', 10))} style={{fontFamily: HAND}}>keep it?</Lbl>
    <div style={{position: 'absolute', inset: 0, opacity: dim}}>
      <Sv>
        {S.on('seven') ? <g opacity={S.lin('seven', 10)}><NumCard x={BAD.c1} y={340} n={7} w={CW} string={false} /></g> : null}
        {S.on('again') ? <g opacity={S.lin('again', 10)}><NumCard x={BAD.c2} y={340} n={7} w={CW} string={false} /></g> : null}
      </Sv>
      {S.on('copies') ? <Fx x={BAD.clk[0] - CR - 20} y={BAD.clk[1] - CR - 20} w={2 * CR + 40} h={2 * CR + 40} style={{opacity: S.lin('copies', 10)}}
        effects={wv ? [wave({amplitude: amp, wavelength: 70, phase: (S.f - noF) * 0.24, direction: 'horizontal'})] : []}>
        {clockCopy(52, 34)}
      </Fx> : null}
      <Lbl x={BAD.c1 - 40} y={580} w={CW + 80} center s={28} wt={700} c={C.dim} o={S.lin('seven', 12)}>counter: 7</Lbl>
      <Lbl x={BAD.clk[0] - 100} y={600} w={200} center s={28} wt={700} c={C.dim} o={S.lin('copies', 12)}>copy</Lbl>
      <Lbl x={BAD.c2 - 40} y={580} w={CW + 80} center s={28} wt={700} c={C.dim} o={S.lin('again', 12)}>counter: 7</Lbl>
      <Sv><Mark x={BAD.clk[0]} y={BAD.clk[1]} ok={false} p={S.sp('no', 4)} r={44} /></Sv>
      <Lbl x={140} y={660} w={760} center s={30} wt={700} c={L.coral} o={S.lin('odd', 12)}>7 is odd: a write was under way the whole time</Lbl>
    </div>
    <Ring x={GOOD.clk[0]} y={GOOD.clk[1]} />
    {S.on('same') ? <>
      <Sv>
        <g opacity={S.lin('same', 10)}><NumCard x={GOOD.c1} y={340} n={8} w={CW} string={false} /></g>
        <g opacity={S.lin('same', 10, 10)}><MiniClock x={GOOD.clk[0]} y={GOOD.clk[1]} r={CR} hand={88} /></g>
        <g opacity={S.lin('same', 10, 20)}><NumCard x={GOOD.c2} y={340} n={8} w={CW} string={false} /></g>
        <Mark x={GOOD.clk[0]} y={GOOD.clk[1] - CR - 30} ok p={S.sp('same', 34)} r={30} />
      </Sv>
      <Lbl x={GOOD.c1 - 40} y={580} w={CW + 80} center s={28} wt={700} c={C.dim} o={S.lin('same', 12)}>counter: 8</Lbl>
      <Lbl x={GOOD.clk[0] - 100} y={600} w={200} center s={28} wt={700} c={C.dim} o={S.lin('same', 12, 10)}>copy</Lbl>
      <Lbl x={GOOD.c2 - 40} y={580} w={CW + 80} center s={28} wt={700} c={C.dim} o={S.lin('same', 12, 20)}>counter: 8</Lbl>
      <Lbl x={1040} y={660} w={760} center s={30} wt={700} c={C.green} o={S.lin('same', 12, 30)}>the same even number twice: the copy is whole</Lbl>
    </> : null}
    <RustCard code={code.SEQ_COND} x={573} y={800} s={30} at="odd" d={20} border={CAP.B} hl={[{line: 0, ...cond, at: 'odd', d: 34, color: C.green}]} />
    <Ex x={573 + 774 - 170} y={756} at="odd" d={26} />
    <Illus x={110} y={128} at="seven" />
  </>;
};

// ------------------------------------------------------------------ S0604 through the railings (three.js)
const CLK: V3 = [0, 2.15, 0];
const P_IN: V3 = [-0.54, 1.95, 4.2], L_IN: V3 = [-1.0, 1.9, 0];
const P_OUT: V3 = [0, 2.4, 11.2], L_OUT: V3 = [0, 1.75, 0];
const RAIL_Z = 5;
export const dialTex = () => drawTexture(512, 512, g => {
  const r = 250, cx = 256, cy = 256;
  const grd = g.createRadialGradient(230, 220, 20, 256, 256, 260); grd.addColorStop(0, '#ffffff'); grd.addColorStop(1, '#dfe4e6');
  g.fillStyle = L.iron; g.fillRect(0, 0, 512, 512);
  g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fillStyle = grd; g.fill();
  for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2, big = i % 5 === 0; g.strokeStyle = L.ink; g.lineWidth = big ? 7 : 3; g.beginPath(); g.moveTo(cx + Math.sin(a) * r * (big ? 0.82 : 0.9), cy - Math.cos(a) * r * (big ? 0.82 : 0.9)); g.lineTo(cx + Math.sin(a) * r * 0.96, cy - Math.cos(a) * r * 0.96); g.stroke(); }
  g.fillStyle = L.ink; g.font = `800 40px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.fillText(String(i === 0 ? 60 : i * 5), cx + Math.sin(a) * r * 0.68, cy - Math.cos(a) * r * 0.68); }
});
export const cardTex = (n: number) => drawTexture(256, 330, g => {
  g.fillStyle = n % 2 ? L.coral : L.card; g.fillRect(0, 0, 256, 330);
  g.strokeStyle = n % 2 ? '#c4482f' : '#bdb6a8'; g.lineWidth = 10; g.strokeRect(5, 5, 246, 320);
  g.fillStyle = L.ink; g.font = `800 ${n > 9 ? 150 : 190}px ${MONO}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), 128, 180);
});
const Person: React.FC<{p: V3; coat: string; cap?: string; ry?: number; arm?: number; s?: number}> = ({p, coat, cap, ry = 0, arm = 0, s = 1}) => <group position={p} rotation={[0, ry, 0]} scale={[s, s, s]}>
  {[-0.1, 0.1].map(x => <mesh key={x} position={[x, 0.42, 0]} castShadow><cylinderGeometry args={[0.07, 0.07, 0.84, 10]} /><meshStandardMaterial color="#2a2e36" /></mesh>)}
  <mesh position={[0, 1.12, 0]} castShadow><cylinderGeometry args={[0.2, 0.24, 0.62, 16]} /><meshStandardMaterial color={coat} roughness={0.7} /></mesh>
  <mesh position={[0, 1.6, 0]} castShadow><sphereGeometry args={[0.16, 20, 16]} /><meshStandardMaterial color={L.skin} roughness={0.6} /></mesh>
  {cap ? <mesh position={[0, 1.64, 0]} castShadow><sphereGeometry args={[0.172, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color={cap} roughness={0.35} /></mesh> : null}
  <group position={[0.24, 1.36, 0]} rotation={[0, 0, arm]}><mesh position={[0, -0.28, 0]} castShadow><cylinderGeometry args={[0.055, 0.055, 0.56, 8]} /><meshStandardMaterial color={coat} /></mesh></group>
  <mesh position={[-0.24, 1.08, 0]} castShadow><cylinderGeometry args={[0.055, 0.055, 0.56, 8]} /><meshStandardMaterial color={coat} /></mesh>
</group>;
const PASSERS: {x0: number; x1: number; z: number; coat: string; d: number}[] = [
  {x0: -9, x1: -2.3, z: 6.6, coat: '#6b7a8f', d: 0}, {x0: 9, x1: 1.0, z: 6.3, coat: '#4f78b5', d: 14},
  {x0: -9, x1: -0.9, z: 7.2, coat: '#b8754f', d: 30}, {x0: 9, x1: 2.6, z: 6.9, coat: '#4d8f86', d: 46},
];
export const S0604: React.FC = () => {
  const S = useS();
  const ready = useFontsReady();
  const tex = useMemo(() => ready ? {dial: dialTex(), cards: Array.from({length: 16}, (_, i) => cardTex(8 + i))} : null, [ready]);
  if (!ready || !tex) return null;
  // the writer: a write every 100 frames, 40 frames long; odd card while writing, hands +30 per write
  const per = 100, wlen = 40, f0 = 20;
  const k = Math.max(0, Math.floor((S.f - f0) / per)), into = S.f - f0 - k * per;
  const writing = S.f >= f0 && into < wlen;
  const done = S.f < f0 ? 0 : k + (writing ? sm(into / wlen) : 1);
  const n = 8 + 2 * (S.f < f0 ? 0 : k + (writing ? 0 : 1)) + (writing ? 1 : 0);
  const card = tex.cards[Math.max(0, Math.min(tex.cards.length - 1, n - 8))];
  const hand = -(done * 30 * Math.PI) / 180;
  const cam = sm(cl01((S.f - S.at('trust')) / 100));
  const P: V3 = P_IN.map((v, i) => mix(v, P_OUT[i], cam)) as V3, LK: V3 = L_IN.map((v, i) => mix(v, L_OUT[i], cam)) as V3;
  const bars = Array.from({length: 73}, (_, i) => (i - 36 + 0.5) * 0.24);
  return <>
    <Sky glow={[50, 30]} />
    <Stage3D p={P} look={LK} fov={40}>
      {/* deck inside, pavement outside, a strip of pool behind the clock */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -2]} receiveShadow><planeGeometry args={[40, 14]} /><meshStandardMaterial color="#4a463f" roughness={0.95} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -5.5]}><planeGeometry args={[24, 5]} /><meshStandardMaterial color={L.deep} roughness={0.2} metalness={0.1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 10]} receiveShadow><planeGeometry args={[40, 10]} /><meshStandardMaterial color="#5b5e63" roughness={0.95} /></mesh>
      <mesh position={[0, 0.06, RAIL_Z + 0.2]} receiveShadow><boxGeometry args={[40, 0.12, 0.4]} /><meshStandardMaterial color="#8a857a" /></mesh>
      {/* the pace clock on its post, and the number card */}
      <mesh position={[0, 0.7, -0.05]} castShadow><boxGeometry args={[0.16, 1.4, 0.16]} /><meshStandardMaterial color={L.iron} /></mesh>
      <mesh position={[CLK[0], CLK[1], CLK[2] - 0.05]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.86, 0.86, 0.1, 48]} /><meshStandardMaterial color={L.iron} /></mesh>
      <mesh position={[CLK[0], CLK[1], CLK[2] + 0.005]}><circleGeometry args={[0.8, 64]} /><meshStandardMaterial map={tex.dial} roughness={0.5} /></mesh>
      <group position={[CLK[0], CLK[1], CLK[2] + 0.03]} rotation={[0, 0, hand]}>
        <mesh position={[0, 0.3, 0]}><boxGeometry args={[0.035, 0.82, 0.02]} /><meshStandardMaterial color="#d9382f" /></mesh>
      </group>
      <mesh position={[CLK[0], CLK[1], CLK[2] + 0.05]}><cylinderGeometry args={[0.05, 0.05, 0.03, 20]} /><meshStandardMaterial color={L.ink} /></mesh>
      <mesh position={[1.25, 2.0, 0]}><planeGeometry args={[0.42, 0.54]} /><meshStandardMaterial map={card} roughness={0.6} /></mesh>
      {/* the writer, inside, at the clock */}
      <Person p={[-1.05, 0, 0.45]} coat="#c9c2b4" cap={CAP.main} ry={-0.7} arm={writing ? 2.4 : 0.25} />
      {/* the railings */}
      {bars.map(x => <group key={x}>
        <mesh position={[x, 1.2, RAIL_Z]} castShadow><cylinderGeometry args={[0.028, 0.028, 2.4, 8]} /><meshStandardMaterial color={L.iron} metalness={0.3} roughness={0.5} /></mesh>
        <mesh position={[x, 2.48, RAIL_Z]}><coneGeometry args={[0.05, 0.16, 8]} /><meshStandardMaterial color={L.iron} /></mesh>
      </group>)}
      {[0.25, 2.2].map(y => <mesh key={y} position={[0, y, RAIL_Z]}><boxGeometry args={[18, 0.06, 0.06]} /><meshStandardMaterial color={L.iron} /></mesh>)}
      {/* passers-by on the pavement */}
      {PASSERS.map((p, i) => {
        const t0 = S.at('trust', 30 + p.d), u = sm(cl01((S.f - t0) / 70));
        if (S.f < t0) return null;
        const x = mix(p.x0, p.x1, u), walking = u < 1;
        const ry = walking ? (p.x1 > p.x0 ? Math.PI / 2 : -Math.PI / 2) * (1 - sm(cl01((u - 0.8) / 0.2))) + Math.PI * sm(cl01((u - 0.8) / 0.2)) : Math.PI;
        return <Person key={i} p={[x, Math.abs(Math.sin(S.f * 0.35 + i)) * 0.03 * (walking ? 1 : 0), p.z]} coat={p.coat} ry={ry} arm={0.1} />;
      })}
    </Stage3D>
    <div style={{position: 'absolute', left: 80, top: 124, width: 860, height: 300, borderRadius: 18, background: 'rgba(16,20,26,0.78)', opacity: S.lin('writer', 12)}} />
    <Facts x={110} y={150} w={800} s={32} gap={16} rows={[
      {t: <>readers never block the writer</>, at: 'writer'},
      {t: <>readers only read: not even the counter</>, at: 'write'},
      {t: <>shareable read-only, even with other processes</>, at: 'processes', c: C.teal},
      {t: <>kernels and embedded systems use it, for example to publish the time</>, at: 'time', c: C.green},
    ]} />
  </>;
};
