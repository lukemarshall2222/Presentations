// S6 Fake the fractions: the chest behind the plus sign, halve and double (dividers), the finer grid (gridlines),
// the narrow pigeonhole and the folded chart, the slide rule (three.js), the barometer's glass column.
import React, {useMemo} from 'react';
import * as d3 from 'd3';
import {gridlines} from '@remotion/effects/gridlines';
import {C, FONT, HAND, MONO, SERIF, H, In, Ring, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {V} from '../values';
import {Sheet, Shadow, Slate, Chalk, Dividers, Panel} from '../world';
import {Code, Fm, Note, ez, li, since, lerp, clamp01, smooth, fmt} from '../motifs';
import {Stage3D, THREE, drawTexture, useFontsReady, project, V3} from '../lib3d';

const CO = V.comp, SC = V.scaling, FA = V.fakeAdd, FM = V.fakeMul, FK = V.fake;
const SUP: Record<string, string> = {'-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹'};
const sci = (e: number) => { const [m, x] = e.toExponential(1).split('e'); return `${m} × 10${String(+x).split('').map(c => SUP[c]).join('')}`; };
const sg = (v: number) => (v < 0 ? '−' + fmt(-v) : fmt(v));

// ================================================================ S0601 The chest behind the plus sign
const CH = {w: 760, h: 420, x1: 760, y: 470};        // the chest at rest: x 760 … 1520, bottom on the deck at 890
const DOOR = {x: 1600, w: 210, y: 250, h: 640};
const Chest: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => {
  const lid = h * 0.3;
  return <g transform={`translate(${x},${y})`}>
    <rect x={14} y={h - 6} width={w} height={22} rx={8} fill="#000" opacity={0.45} filter="url(#w-soft)" />
    <rect x={0} y={lid} width={w} height={h - lid} rx={6} fill="url(#w-mah)" stroke="#1d0d08" strokeWidth={3} />
    {d3.range(lid + 34, h - 8, 34).map(yy => <line key={yy} x1={6} x2={w - 6} y1={yy} y2={yy} stroke="#2a130b" strokeWidth={2} opacity={0.5} />)}
    <path d={`M 0 ${lid} Q 0 0 ${w * 0.08} 0 L ${w * 0.92} 0 Q ${w} 0 ${w} ${lid} Z`} fill="url(#w-mah)" stroke="#1d0d08" strokeWidth={3} />
    {[0.06, 0.5, 0.94].map(t => <rect key={t} x={w * t - 18} y={4} width={36} height={h - 8} fill="url(#w-iron)" stroke="#111" strokeWidth={1.5} />)}
    <rect x={0} y={lid - 12} width={w} height={22} fill="url(#w-iron)" stroke="#111" strokeWidth={1.5} />
    <rect x={0} y={h - 26} width={w} height={22} fill="url(#w-iron)" stroke="#111" strokeWidth={1.5} />
    {[0.06, 0.5, 0.94].flatMap(t => [lid + 40, h - 60].map(yy => <circle key={t + '-' + yy} cx={w * t} cy={yy} r={5} fill="#8a8d92" />))}
    {/* the lock plate and the stencil */}
    <rect x={w / 2 - 30} y={lid - 6} width={60} height={70} rx={6} fill="url(#w-brass)" stroke="#6e5018" strokeWidth={2} />
    <rect x={w * 0.14} y={lid + 70} width={w * 0.72} height={74} rx={4} fill="#3a1d12" opacity={0.6} />
    <text x={w / 2} y={lid + 122} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} letterSpacing={5} fill="#e9dcb8">FLOATING-POINT LIBRARY</text>
    {/* the rope becket on its end */}
    <path d={`M -2 ${h * 0.5} q -36 10 -34 44 q 2 30 34 26`} fill="none" stroke="#b39a68" strokeWidth={9} strokeLinecap="round" />
  </g>;
};
export const S0601: React.FC = () => {
  const S = useS();
  const SL = {x: 150, y: 300, w: 480, h: 170};
  const PLUS: [number, number] = [SL.x + 262, SL.y + 96];
  const cord = S.on('call') ? li(S, 'call', 16) : 0;
  const drag = S.on('call') ? clamp01(since(S, 'call', 18) / 70) : 0;
  // dragged in heaves: three pulls, each eased
  const heave = (Math.floor(drag * 3) + smooth((drag * 3) % 1)) / 3;
  const cx = lerp(DOOR.x + 20, CH.x1, drag >= 1 ? 1 : heave);
  const tape = S.on('single') ? smooth(clamp01(since(S, 'single', 4) / 26)) : 0;
  const handle: [number, number] = [cx - 34, CH.y + CH.h * 0.5 + 40];
  const cordEnd: [number, number] = S.on('call', 18) ? handle : [lerp(PLUS[0], DOOR.x + 60, cord), lerp(PLUS[1], 700, cord)];
  return <>
    <H>One addition, one library</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <defs><clipPath id="s61door"><rect x={0} y={0} width={DOOR.x} height={1080} /><rect x={DOOR.x} y={DOOR.y} width={DOOR.w} height={DOOR.h} /></clipPath></defs>
      {/* the deck and the doorway */}
      <rect x={0} y={890} width={1920} height={140} fill="url(#w-mah)" opacity={0.55} />
      {d3.range(0, 1920, 160).map(x => <line key={x} x1={x} x2={x} y1={890} y2={1030} stroke="#1d0d08" strokeWidth={2} opacity={0.5} />)}
      <rect x={DOOR.x - 24} y={DOOR.y - 24} width={DOOR.w + 48} height={DOOR.h + 24} fill="url(#w-mahH)" stroke="#120806" strokeWidth={3} />
      <rect x={DOOR.x} y={DOOR.y} width={DOOR.w} height={DOOR.h} fill="#07090c" />
      <rect x={DOOR.x} y={DOOR.y} width={DOOR.w} height={DOOR.h} fill="url(#w-glow)" opacity={0.08} />
      {/* the slate */}
      <Slate x={SL.x} y={SL.y} w={SL.w} h={SL.h}>
        {S.on('formula') ? <g opacity={li(S, 'formula', 14)}>
          <Chalk x={236} y={112} s={56} anchor="end" serif>y = A·x²</Chalk>
          <Chalk x={262} y={112} s={56} anchor="middle" serif c={S.on('call') ? C.brassL : C.chalk}>+</Chalk>
          <Chalk x={290} y={112} s={56} serif>B·x + C</Chalk>
        </g> : null}
      </Slate>
      {/* the chest, hauled in through the door by a cord from the plus sign */}
      {S.on('call', 18) ? <g clipPath="url(#s61door)"><Chest x={cx} y={CH.y} w={CH.w} h={CH.h} /></g> : null}
      {cord > 0 ? <path d={`M ${PLUS[0]} ${PLUS[1] + 14} C ${PLUS[0]} ${PLUS[1] + 110}, 690 ${PLUS[1] + 60}, 700 ${PLUS[1] + 200} C 706 ${PLUS[1] + 280}, ${cordEnd[0] - 60} ${cordEnd[1]}, ${cordEnd[0]} ${cordEnd[1]}`} fill="none" stroke="#c8ae74" strokeWidth={5} strokeLinecap="round" />
        : null}
      {/* the tape measure along its top */}
      {tape > 0 ? <g>
        <rect x={CH.x1 - 70} y={CH.y - 52} width={64} height={64} rx={14} fill="url(#w-brassR)" stroke="#6e5018" strokeWidth={2} />
        <rect x={CH.x1 - 8} y={CH.y - 30} width={(CH.w + 8) * tape} height={24} fill="#e6c24a" stroke="#8a6a24" strokeWidth={1.5} />
        {d3.range(0, CH.w * tape, 19).map(t => <line key={t} x1={CH.x1 + t} x2={CH.x1 + t} y1={CH.y - 30} y2={CH.y - 30 + (Math.round(t / 19) % 5 ? 8 : 16)} stroke={C.ink} strokeWidth={1.5} />)}
        {tape >= 1 ? <g opacity={li(S, 'single', 10, 30)}>
          <rect x={CH.x1 + CH.w * 0.27 - 96} y={CH.y + 24} width={192} height={52} rx={8} fill={C.paper} stroke="#8a6a24" strokeWidth={2} />
          <text x={CH.x1 + CH.w * 0.27} y={CH.y + 61} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.ink}>{SC.fpuBytes} bytes</text>
        </g> : null}
      </g> : null}
    </svg>
    <In at="formula" x={110} y={226}><Fm s={30} c={C.dim} plain>a sensor's temperature correction:</Fm></In>
    <In at="reading" x={110} y={520}><Fm s={32} plain>{`x: a 10-bit reading (0 … ${fmt(CO.x)})`}</Fm></In>
    <In at="reading" d={20} x={110} y={578}><Fm s={32} plain>A, B, C from calibration,</Fm></In>
    <In at="reading" d={30} x={110} y={630}><Fm s={32} plain>{`for example ${CO.A}, ${CO.B}, ${CO.C}:`}</Fm></In>
    <In at="reading" d={40} x={110} y={690}><Fm s={36} plain>{`y(${fmt(CO.x)}) = `}</Fm><Fm s={40} w={700} c={C.brassL} plain>{fmt(CO.y)}</Fm></In>
    <In at="call" d={8} x={760} y={236}><Fm s={32} plain>one float addition, no FPU:</Fm></In>
    <In at="single" d={30} x={760} y={290}><Fm s={34} w={700} c="#e88a7e" plain>{`+${SC.fpuBytes} bytes of code`}</Fm><Fm s={26} c={C.dim} plain>{'  (one measurement, optimised for size)'}</Fm></In>
    <In at="printf" x={760} y={346}><Fm s={30} c={C.dim} plain>printf can bring it in too</Fm></In>
    <Illus x={110} y={960} t="chest: illustration" at="call" d={18} />
  </>;
};

// ================================================================ S0602 Halve and double (dividers)
const U2 = 260, X02 = 200, Y2 = 800;                    // one unit is 260 px on the chart's scale; 0 at x 200
export const S0602: React.FC = () => {
  const S = useS();
  const open = S.on('frac') ? ez(S, 'frac', 24, 6) : 0;
  const seg = (k: string, d: number) => smooth(clamp01((S.f - S.at(k, d)) / 20));
  // span in units: 0 → 1, halve twice, back to 1, double twice
  let span = 1 * open, shift = 0;
  if (S.on('q')) { span = lerp(1, 0.5, seg('q', 0)); if (S.on('q', 30)) span = lerp(0.5, 0.25, seg('q', 30)); shift = S.on('q', 30) ? 2 : S.on('q') ? 1 : 0; shift = seg('q', 0) + seg('q', 30); }
  if (S.on('four')) { span = lerp(0.25, 1, seg('four', 0)); if (S.on('four', 24)) span = lerp(1, 2, seg('four', 24)); if (S.on('four', 48)) span = lerp(2, 4, seg('four', 48)); shift = 2 - 2 * seg('four', 0) - seg('four', 24) - seg('four', 48); }
  const ax = X02, bx = X02 + span * U2;
  const sh = Math.round(shift);
  const ticks = d3.range(0, 4.001, 0.125);
  const LB: [number, string][] = [[0, '0'], [0.25, '¼'], [0.5, '½'], [1, '1'], [2, '2'], [3, '3'], [4, '4']];
  return <>
    <H>A number and a shift</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <Sheet x={120} y={700} w={1200} h={220} seed="scale" border={false}>{null}</Sheet>
      {S.on('frac') ? <g opacity={li(S, 'frac', 12)}>
        <line x1={X02} x2={X02 + 4 * U2} y1={Y2} y2={Y2} stroke={C.ink} strokeWidth={3} />
        {ticks.map(t => <line key={t} x1={X02 + t * U2} x2={X02 + t * U2} y1={Y2} y2={Y2 + (t % 1 === 0 ? 30 : t % 0.25 === 0 ? 18 : 10)} stroke={C.ink} strokeWidth={t % 1 === 0 ? 3 : 1.5} />)}
        {LB.map(([t, l]) => <text key={t} x={X02 + t * U2} y={Y2 + 74} textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize={40} fill={(t === 0.25 && S.on('q', 50) && !S.on('four')) || (t === 4 && S.on('four', 68)) ? C.red : C.ink}>{l}</text>)}
        <Dividers ax={ax} bx={Math.max(bx, ax + 4)} y={Y2} L={560} />
      </g> : null}
      {/* the shift dial */}
      {S.on('q') ? <g transform="translate(1240,540)" opacity={li(S, 'q', 10)}>
        <circle cx={4} cy={6} r={74} fill="#000" opacity={0.4} />
        <circle cx={0} cy={0} r={74} fill="url(#w-brassR)" stroke="#6e5018" strokeWidth={2} />
        <circle cx={0} cy={0} r={60} fill="#f3ead2" />
        {[-2, -1, 0, 1, 2].map(k => <g key={k}><line x1={Math.sin(k * 0.7) * 46} y1={-Math.cos(k * 0.7) * 46} x2={Math.sin(k * 0.7) * 56} y2={-Math.cos(k * 0.7) * 56} stroke={C.ink} strokeWidth={2.5} />
          <text x={Math.sin(k * 0.7) * 34} y={-Math.cos(k * 0.7) * 34 + 8} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={20} fill={C.ink}>{k < 0 ? '−' + -k : k}</text></g>)}
        <line x1={0} y1={0} x2={Math.sin(shift * 0.7) * 50} y2={-Math.cos(shift * 0.7) * 50} stroke={C.red} strokeWidth={4} strokeLinecap="round" />
        <circle cx={0} cy={0} r={6} fill="#6e5018" />
        <text x={0} y={112} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.text}>shift {sh < 0 ? '−' + -sh : sh}</text>
      </g> : null}
    </svg>
    <In at="frac" x={1420} y={232}><Fm s={34} plain>a quarter is 1 / 4</Fm></In>
    <Code at="num" x={1420} y={290} s={32} text={'value = num / 2^shift'} />
    <In at="q" d={50} x={1420} y={390}><Fm s={40} plain>{`{${SC.quarter[0]}, ${SC.quarter[1]}} = ¼`}</Fm></In>
    <In at="four" d={68} x={1420} y={450}><Fm s={40} plain>{`{${SC.four[0]}, ${sg(SC.four[1])}} = 4`}</Fm></In>
    <In at="big" x={1420} y={540}><Fm s={34} plain>{`${fmt(SC.big)} →`}</Fm></In>
    <In at="big" d={20} x={1420} y={590}><Fm s={36} w={700} c={C.brassL} plain>{`{${fmt(SC.bigNum)}, ${sg(SC.bigShift)}}`}</Fm></In>
    <In at="big" d={40} x={1420} y={644}><Fm s={34} plain>{`= ${fmt(SC.bigVal)}`}</Fm></In>
    <In at="big" d={60} x={1420} y={694}><Fm s={28} c={C.dim} plain>(off by 1 in 10 billion)</Fm></In>
    <In at="binary" x={1420} y={770}><Fm s={40} w={700} c={C.brassL} plain>binary scaling</Fm></In>
    <Illus x={120} y={950} t="dividers: illustration" at="frac" />
  </>;
};

// ================================================================ S0603 The finer grid (gridlines)
const ROWS = (FK.t122 as number[][]).filter(r => r[2] !== 25);   // [numerator, bits, shift, value, error]
const GP = {x: 120, y: 260, w: 1080, h: 560};
const GK = 400;                                         // px per unit before any magnifying
const C12 = 12.345;
const ERRS = ROWS.map((r, i) => (i < 5 ? r[4].toFixed([3, 3, 3, 5, 5][i]) : sci(r[4])));
const VALS = ['12', '12.5', '99/8 = 12.375', '12.34375', '12.3447', '≈ 12.345', '≈ 12.345'];
export const S0603: React.FC = () => {
  const S = useS();
  // [cue, delay, shift, magnifying power of two, frames]
  const STEPS: [string, number, number, number, number][] = [['none', 0, 0, 0, 0], ['none', 36, 1, 0, 0], ['three', 0, 2, 0, 0], ['three', 12, 3, 0, 0], ['three', 54, 4, 0, 0], ['three', 66, 5, 0, 0],
    ['ten', 0, 10, 8, 50], ['ten', 80, 20, 18, 50], ['s27', 0, 27, 25, 45]];
  let s = 0, z = 0, snapped = S.on('none');
  for (const [k, d, s1, z1, D] of STEPS) {
    if (!S.on(k, d)) break;
    const e = D ? smooth(clamp01(since(S, k, d) / D)) : 1;
    s = Math.min(s1, s + Math.floor((s1 - s) * e + 1e-9)); z = z + (z1 - z) * e;
    if (e < 1) break;
  }
  const K = GK * Math.pow(2, z), G = K / Math.pow(2, s);
  const r = C12 % Math.pow(2, -s), offX = r * K;
  const cx = GP.x + GP.w / 2, cy = GP.y + GP.h / 2;
  const snap = Math.round(C12 * Math.pow(2, s)) / Math.pow(2, s);
  const dotX = snapped ? cx + (snap - C12) * K : cx;
  const landed = ROWS.filter(rw => rw[2] <= s && S.on('none')).length;
  const rowNow = landed ? ROWS[landed - 1] : null;
  const errNow = snapped ? Math.abs(snap - C12) : 0;
  const errTxt = rowNow && rowNow[2] === s ? ERRS[landed - 1] : (errNow < 0.001 ? sci(errNow) : errNow.toFixed(4));
  // the effect rules the page for its first few seconds; the same grid is drawn plainly after
  const w0 = S.at('take', -2), w1 = S.at('three', 20);
  const inWin = S.f >= w0 && S.f < w1;
  const lw = 1.6 * clamp01((S.f - w0) / 10);
  const vx: number[] = [], hy: number[] = [];
  for (let x = cx - offX - Math.ceil((cx - offX - GP.x) / G) * G; x <= GP.x + GP.w; x += G) if (x >= GP.x) vx.push(x);
  for (let y = cy - Math.floor((cy - GP.y) / G) * G; y <= GP.y + GP.h; y += G) hy.push(y);
  const mag = Math.round(Math.pow(2, z));
  const hiCols = S.on('two') ? li(S, 'two', 12) : 0;
  return <>
    <H>How many bits for 12.345?</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <Shadow x={GP.x} y={GP.y} w={GP.w} h={GP.h} r={4} o={0.55} />
      <rect x={GP.x} y={GP.y} width={GP.w} height={GP.h} rx={3} fill={C.paper} />
    </svg>
    {inWin ? <Fx x={GP.x} y={GP.y} w={GP.w} h={GP.h} effects={[gridlines({gridSize: G, lineWidth: lw, lineColor: '#8b7a5a', offsetX: offX, offsetY: 0})]}>
      <div style={{position: 'absolute', inset: 0, background: C.paper}} />
    </Fx> : null}
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      {!inWin && S.f >= w1 ? <g stroke="#8b7a5a" strokeWidth={1.6}>
        {vx.map(x => <line key={'v' + x} x1={x} x2={x} y1={GP.y} y2={GP.y + GP.h} />)}
        {hy.map(y => <line key={'h' + y} x1={GP.x} x2={GP.x + GP.w} y1={y} y2={y} />)}
      </g> : null}
      {/* whole-number labels while nothing is magnified */}
      {z < 0.01 && S.on('take') ? [11, 12, 13].map(v => { const x = cx + (v - C12) * K; return x > GP.x + 30 && x < GP.x + GP.w - 30 ? <g key={v} opacity={li(S, 'take', 12)}>
        <rect x={x - 30} y={GP.y + GP.h - 52} width={60} height={40} rx={5} fill={C.paper} />
        <text x={x} y={GP.y + GP.h - 22} textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize={30} fill={C.ink}>{v}</text></g> : null; }) : null}
      {/* the true value and the stored one */}
      {S.on('take') ? <g opacity={li(S, 'take', 10)}>
        <circle cx={cx} cy={cy} r={13} fill="none" stroke={C.blue} strokeWidth={4} />
        <rect x={cx - 64} y={cy - 84} width={128} height={40} rx={5} fill={C.paper} />
        <text x={cx} y={cy - 54} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={30} fill={C.blue}>12.345</text>
        {snapped && Math.abs(dotX - cx) > 3 ? <g>
          <line x1={dotX} x2={cx} y1={cy + 34} y2={cy + 34} stroke={C.red} strokeWidth={3} />
          <line x1={dotX} x2={dotX} y1={cy + 24} y2={cy + 44} stroke={C.red} strokeWidth={3} /><line x1={cx} x2={cx} y1={cy + 24} y2={cy + 44} stroke={C.red} strokeWidth={3} />
        </g> : null}
        <circle cx={dotX} cy={cy} r={10} fill="url(#w-brassR)" stroke="#6e5018" strokeWidth={2} />
        {snapped ? <g>
          <rect x={cx - 110} y={cy + 52} width={220} height={44} rx={5} fill={C.paper} />
          <text x={cx} y={cy + 85} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontWeight={600} fontSize={32} fill={C.red}>gap {errTxt}</text>
        </g> : null}
      </g> : null}
      {mag > 1 ? <g>
        <rect x={GP.x + GP.w - 330} y={GP.y + 12} width={318} height={44} rx={6} fill={C.paper} stroke={rgba(C.ink, 0.4)} />
        <text x={GP.x + GP.w - 24} y={GP.y + 44} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.ink}>magnified ×{fmt(mag)}</text>
      </g> : null}
      {/* the table and the bit counter */}
      <Sheet x={1250} y={240} w={600} h={460} seed="t122" border={false}>{null}</Sheet>
      {hiCols > 0 ? <g opacity={hiCols}><rect x={1590} y={256} width={150} height={428} fill={rgba(C.lamp, 0.3)} /><rect x={1750} y={256} width={88} height={428} fill={rgba(C.lamp, 0.3)} /></g> : null}
      {[['SHIFT', 1270, 'start'], ['VALUE', 1350, 'start'], ['ERROR', 1730, 'end'], ['BITS', 1830, 'end']].map(([t, x, a]) => <text key={t as string} x={x as number} y={286} textAnchor={a as any} fontFamily={FONT} fontWeight={800} fontSize={20} fill={rgba(C.ink, 0.6)}>{t}</text>)}
      {ROWS.map((rw, i) => i < landed ? <g key={i}>
        <line x1={1264} x2={1836} y1={300 + i * 54} y2={300 + i * 54} stroke={rgba(C.blue, 0.3)} strokeWidth={1.2} />
        <text x={1270} y={340 + i * 54} fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.ink}>{rw[2]}</text>
        <text x={1350} y={340 + i * 54} fontFamily={SERIF} fontSize={30} fill={C.ink}>{VALS[i]}</text>
        <text x={1730} y={340 + i * 54} textAnchor="end" fontFamily={SERIF} fontWeight={600} fontSize={30} fill={C.red}>{ERRS[i]}</text>
        <text x={1830} y={340 + i * 54} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.ink}>{rw[1]}</text>
      </g> : null)}
      {S.on('none') ? <g opacity={li(S, 'none', 10)}>
        <rect x={1250} y={736} width={600} height={120} rx={12} fill="url(#w-brass)" stroke="#6e5018" strokeWidth={3} />
        <text x={1280} y={806} fontFamily={FONT} fontWeight={800} fontSize={26} letterSpacing={2} fill={C.ink}>NUMERATOR BITS</text>
        <rect x={1660} y={752} width={170} height={88} rx={8} fill="#1e1a16" />
        <text x={1745} y={820} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={64} fill={rowNow && rowNow[1] > 30 ? '#ff9b8a' : '#f3e2a6'}>{rowNow ? rowNow[1] : ''}</text>
      </g> : null}
    </svg>
    <Illus x={120} y={850} t="grid: illustration" at="take" />
  </>;
};

// ================================================================ the pigeonholes (S0604, S0605): 2 px for each unit of numerator
const PX = 2, PH = {x: 1080, y: 470, w: 127 * PX, h: 110};   // the narrow pigeonhole, inside: 254 × 110
const Pigeonholes: React.FC<{glow?: number}> = ({glow = 0}) => {
  const cab = {x: 1040, y: 270, w: 760, h: 520};
  const holes = [[1080, 300, 330, 130], [1430, 300, 330, 130], [PH.x, PH.y, PH.w, PH.h], [1360, 470, 400, 110], [1080, 650, 420, 110], [1520, 650, 240, 110]];
  return <g>
    <Shadow x={cab.x} y={cab.y} w={cab.w} h={cab.h} r={8} o={0.6} />
    <rect x={cab.x} y={cab.y} width={cab.w} height={cab.h} rx={8} fill="url(#w-mah)" stroke="#1d0d08" strokeWidth={3} />
    {holes.map(([x, y, w, h], i) => <g key={i}>
      <rect x={x} y={y} width={w} height={h} fill="#160b07" />
      {i !== 2 ? d3.range(0, 3).map(k => <g key={k}><circle cx={x + 30 + k * 26} cy={y + h - 30} r={24} fill="#e9dcb8" stroke="#a48d5c" strokeWidth={2} /><circle cx={x + 30 + k * 26} cy={y + h - 30} r={8} fill="none" stroke="#a48d5c" strokeWidth={2} /></g>) : null}
    </g>)}
    {glow > 0 ? <rect x={PH.x - 4} y={PH.y - 4} width={PH.w + 8} height={PH.h + 8} fill="none" stroke={C.brassL} strokeWidth={4} opacity={glow} /> : null}
    <rect x={PH.x + PH.w / 2 - 120} y={PH.y + PH.h + 6} width={240} height={36} rx={6} fill="url(#w-brass)" stroke="#6e5018" strokeWidth={1.5} />
    <text x={PH.x + PH.w / 2} y={PH.y + PH.h + 32} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill={C.ink}>8 bits · 127 wide</text>
  </g>;
};
const Slip: React.FC<{x: number; y: number; t: string; rot?: number; o?: number}> = ({x, y, t, rot = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    <rect x={4} y={6} width={190} height={66} rx={3} fill="#000" opacity={0.4} />
    <rect x={0} y={0} width={190} height={66} rx={3} fill="#f3ead2" stroke={rgba(C.ink, 0.5)} />
    <text x={95} y={44} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={36} fill={C.ink}>{t}</text>
  </g>
);

// ================================================================ S0604 A narrow pigeonhole (pause)
export const S0604: React.FC = () => {
  const S = useS();
  return <>
    <H>Pause: add two</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <g opacity={li(S, 'try', 12)}><Pigeonholes /></g>
      {S.on('a') ? <Slip x={800} y={420} t={`{${FA.a[0]}, ${FA.a[1]}}`} rot={-4} o={li(S, 'a', 10)} /> : null}
      {S.on('b') ? <Slip x={812} y={540} t={`{${FA.b[0]}, ${FA.b[1]}}`} rot={3} o={li(S, 'b', 10)} /> : null}
    </svg>
    <In at="eight" x={110} y={250}><Fm s={38} plain>8-bit numerator: −127 … 127</Fm></In>
    <In at="a" x={110} y={360}><Fm s={36} plain>{`a = {${FA.a[0]}, ${FA.a[1]}} = ${FA.a[0] / 2 ** FA.a[1]}`}</Fm></In>
    <In at="b" x={110} y={430}><Fm s={36} plain>{`b = {${FA.b[0]}, ${FA.b[1]}} = ${FA.b[0] / 2 ** FA.b[1]}`}</Fm></In>
    <In at="match" x={110} y={530}><Fm s={34} c={C.brassL} plain>match the shifts, add,</Fm></In>
    <In at="match" d={8} x={110} y={582}><Fm s={34} c={C.brassL} plain>then make it fit</Fm></In>
    <Illus x={1040} y={830} t="pigeonholes: illustration" at="try" />
    <Ring x={1700} y={900} r={60} />
  </>;
};

// ================================================================ S0605 Folded to fit
const ChartPiece: React.FC<{x: number; y: number; w: number; h: number; back?: boolean}> = ({x, y, w, h, back}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={back ? '#d8c69a' : C.paper} stroke="#8d7440" strokeWidth={1.5} />
    {back ? null : d3.range(1, 6).map(k => <line key={k} x1={x + 4} x2={x + w - 4} y1={y + (h * k) / 6} y2={y + (h * k) / 6} stroke={rgba(C.blue, 0.22)} strokeWidth={1.2} />)}
  </g>
);
export const S0605: React.FC = () => {
  const S = useS();
  const W0 = FA.sum * PX, HC = 96, RX = PH.x + PH.w;       // the chart's right edge stays at the pigeonhole's right edge
  const Y0 = 822;
  const f1 = S.on('halve') ? smooth(clamp01(since(S, 'halve') / 24)) : 0;
  const f2 = S.on('halve', 40) ? smooth(clamp01(since(S, 'halve', 40) / 24)) : 0;
  const slide = S.on('halve', 80) ? smooth(clamp01(since(S, 'halve', 80) / 30)) : 0;
  const lay = S.on('sum') ? ez(S, 'sum', 20) : 0;
  const w1 = FA.h1 * PX, w2 = FA.h2 * PX;
  // fold: the left part turns over onto the right half, about the fold line
  const piece = (() => {
    if (f1 < 1) {                       // first fold: width W0 → W0/2
      const fx = RX - W0 / 2, c = Math.cos(Math.PI * f1);
      return <g>
        <ChartPiece x={fx} y={Y0} w={W0 / 2} h={HC} />
        <ChartPiece x={c >= 0 ? fx - (W0 / 2) * c : fx} y={Y0} w={(W0 / 2) * Math.abs(c)} h={HC} back={c < 0} />
      </g>;
    }
    const fx = RX - w1 / 2, c = Math.cos(Math.PI * f2);
    return <g>
      <ChartPiece x={fx} y={Y0} w={w1 / 2} h={HC} back />
      <ChartPiece x={c >= 0 ? fx - (w1 / 2) * c : fx} y={Y0} w={(w1 / 2) * Math.abs(c)} h={HC} back={c >= 0} />
    </g>;
  })();
  const ext = f1 < 1 ? W0 / 2 + (W0 / 2) * Math.max(0, Math.cos(Math.PI * f1)) : f2 < 1 ? w1 / 2 + (w1 / 2) * Math.max(0, Math.cos(Math.PI * f2)) : w2;   // the chart's visible width
  const lx = RX - ext / 2;
  const label = f2 >= 1 ? `${FA.h2}, shift ${FA.out[1]}` : f1 >= 1 ? `${FA.h1}, shift 4` : `${FA.sum}, shift 5`;

  const dy = (PH.y + PH.h - HC - 6 - Y0) * slide;
  return <>
    <H>Answer: 126, shift 3</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <Pigeonholes glow={S.on('halve', 110) ? li(S, 'halve', 12, 110) : 0} />
      {lay > 0 ? <g opacity={lay} transform={`translate(0,${dy + (1 - lay) * 40})`}>
        <Shadow x={RX - ext} y={Y0} w={ext} h={HC} r={2} o={0.45} />
        {piece}
        <rect x={lx - 116} y={Y0 + HC / 2 - 24} width={232} height={46} rx={5} fill={C.paper} opacity={slide > 0 ? 1 - slide : 1} />
        <text x={lx} y={Y0 + HC / 2 + 10} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.ink} opacity={slide > 0 ? 1 - slide : 1}>{label}</text>
      </g> : null}
      {S.on('sum') && f1 < 1 ? <g opacity={li(S, 'sum', 10, 20)}>
        <line x1={RX - W0} x2={RX} y1={Y0 + HC + 26} y2={Y0 + HC + 26} stroke={C.red} strokeWidth={3} />
        <line x1={RX - PH.w} x2={RX - PH.w} y1={Y0 + HC + 10} y2={Y0 + HC + 42} stroke={C.red} strokeWidth={3} />
        <text x={RX - W0 + 10} y={Y0 + HC + 60} fontFamily={FONT} fontWeight={700} fontSize={24} fill="#e88a7e">507 units: far too wide</text>
      </g> : null}
      {S.on('halve', 110) ? <g opacity={li(S, 'halve', 12, 110)}>
        <rect x={PH.x + 40} y={PH.y + 24} width={174} height={50} rx={6} fill={C.paper} stroke="#8a6a24" strokeWidth={2} />
        <text x={PH.x + PH.w / 2} y={PH.y + 60} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={36} fill={C.ink}>{FA.val}</text>
      </g> : null}
    </svg>
    <In at="ans" x={110} y={232}><Fm s={44} w={700} c={C.brassL} plain>{`{${FA.out[0]}, ${FA.out[1]}} = ${FA.val}`}</Fm></In>
    <In at="left" x={110} y={330}><Fm s={34} plain>{`${FA.a[0]} ≪ 2 = ${FA.aUp}`}</Fm><Fm s={28} c={C.dim} plain>{'  (shift 5)'}</Fm></In>
    <In at="sum" x={110} y={392}><Fm s={34} plain>{`${FA.aUp} + ${FA.b[0]} = `}</Fm><Fm s={36} w={700} c="#e88a7e" plain>{String(FA.sum)}</Fm><Fm s={30} c="#e88a7e" plain>: too big</Fm></In>
    <In at="halve" x={110} y={454}><Fm s={34} plain>{`${FA.sum} ≫ 1 = ${FA.h1}`}</Fm><Fm s={28} c={C.dim} plain>{'  (shift 4)'}</Fm></In>
    <In at="halve" d={40} x={110} y={516}><Fm s={34} plain>{`${FA.h1} ≫ 1 = `}</Fm><Fm s={36} w={700} c={C.brassL} plain>{String(FA.h2)}</Fm><Fm s={28} c={C.dim} plain>{'  (shift 3)'}</Fm></In>
    <In at="aim" x={110} y={600}><Fm s={30} c={C.dim} plain>{`aimed for 12.345 + 3.456 = ${FA.aim}`}</Fm></In>
    <Illus x={1420} y={834} t="pigeonholes: illustration" />
  </>;
};

// ================================================================ S0606 The slide rule (three.js)
const RL = 14, PITCH = 0.325, X0R = -6.5;                 // shift v sits at x = −6.5 + 0.325 v on both scales
const xs = (v: number) => X0R + PITCH * v;
const TXW = 2048, tx = (v: number) => ((xs(v) + RL / 2) / RL) * TXW;
const SlideRule3D: React.FC<{turn: number; slide: number; cursor: number; fonts: boolean}> = ({turn, slide, cursor, fonts}) => {
  const stockTex = useMemo(() => drawTexture(TXW, 292, (g) => {
    g.fillStyle = '#e8d3a0'; g.fillRect(0, 0, TXW, 292);
    for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(150,110,50,${0.05 + 0.05 * ((i * 7) % 3)})`; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 6 + i * 7.2); g.bezierCurveTo(600, 2 + i * 7.2, 1400, 12 + i * 7.2, TXW, 6 + i * 7.2); g.stroke(); }
    g.fillStyle = '#9c7d45'; g.fillRect(0, 99, TXW, 94);
    g.fillStyle = C.ink; g.strokeStyle = C.ink; g.textAlign = 'center';
    for (let v = 0; v <= 40; v++) { const x = tx(v), L = v % 5 ? 22 : 40; g.lineWidth = v % 5 ? 2.5 : 4; g.beginPath(); g.moveTo(x, 99); g.lineTo(x, 99 - L); g.stroke(); }
    g.font = `700 36px ${MONO}`;
    for (let v = 0; v <= 40; v += 5) g.fillText(String(v), tx(v), 46);
    g.font = `700 30px ${MONO}`; g.fillStyle = '#8a2a20'; g.fillText('27', tx(27), 48); g.fillText('28', tx(28), 48);
    g.fillStyle = 'rgba(38,36,43,0.55)'; g.font = `600 30px ${FONT}`; g.fillText('SHIFT', tx(2.2), 250);
  }), [fonts]);
  const slideTex = useMemo(() => drawTexture(TXW, 100, (g) => {
    g.fillStyle = '#f2e3b6'; g.fillRect(0, 0, TXW, 100);
    g.fillStyle = C.ink; g.strokeStyle = C.ink; g.textAlign = 'center';
    for (let v = 0; v <= 40; v++) { const x = tx(v), L = v % 5 ? 20 : 34; g.lineWidth = v % 5 ? 2.5 : 4; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, L); g.stroke(); }
    g.font = `700 34px ${MONO}`;
    for (let v = 0; v <= 40; v += 5) g.fillText(String(v), tx(v), 80);
    g.fillStyle = '#8a2a20'; g.fillText('8', tx(8), 80);
  }), [fonts]);
  const brass = <meshStandardMaterial color="#c9a24a" metalness={0.85} roughness={0.32} />;
  return <group rotation={[turn, 0, 0]}>
    <mesh castShadow receiveShadow><boxGeometry args={[RL, 2, 0.3]} /><meshStandardMaterial attach="material-0" color="#cdb07a" /><meshStandardMaterial attach="material-1" color="#cdb07a" /><meshStandardMaterial attach="material-2" color="#d8bf88" /><meshStandardMaterial attach="material-3" color="#b59762" /><meshStandardMaterial attach="material-4" map={stockTex} roughness={0.7} /><meshStandardMaterial attach="material-5" color="#c9ab73" /></mesh>
    <mesh position={[slide, 0, 0.18]} castShadow><boxGeometry args={[RL, 0.68, 0.06]} /><meshStandardMaterial attach="material-0" color="#d9c590" /><meshStandardMaterial attach="material-1" color="#d9c590" /><meshStandardMaterial attach="material-2" color="#e3d09c" /><meshStandardMaterial attach="material-3" color="#bfa36e" /><meshStandardMaterial attach="material-4" map={slideTex} roughness={0.65} /><meshStandardMaterial attach="material-5" color="#d9c590" /></mesh>
    {[-1, 1].map(s => <mesh key={s} position={[s * (RL / 2 + 0.06), 0, 0]} castShadow><boxGeometry args={[0.14, 2.06, 0.36]} />{brass}</mesh>)}
    {/* the cursor: glass with a red hairline, in a brass frame */}
    <group position={[cursor, 0, 0]}>
      <mesh position={[0, 0, 0.27]}><planeGeometry args={[0.62, 2.3]} /><meshStandardMaterial color="#ffffff" transparent opacity={0.16} roughness={0.1} /></mesh>
      <mesh position={[0, 0, 0.275]}><boxGeometry args={[0.03, 2.3, 0.005]} /><meshBasicMaterial color="#c4473a" /></mesh>
      {[-1, 1].map(s => <mesh key={s} position={[0, s * 1.16, 0.06]} castShadow><boxGeometry args={[0.72, 0.12, 0.48]} />{brass}</mesh>)}
    </group>
  </group>;
};
export const S0606: React.FC = () => {
  const S = useS();
  const fonts = useFontsReady();
  const turn = 2 * Math.PI * smooth(clamp01(S.f / Math.max(1, S.at('log'))));
  const slideX = PITCH * 27 * smooth(clamp01(since(S, 'rule', 6) / 30));
  const clicks = S.on('seven') ? Math.min(7, d3.sum(d3.range(7), k => smooth(clamp01((since(S, 'seven', 4) - k * 10) / 4)))) : 0;
  const cv = S.on('rule', 40) ? lerp(27, 35, smooth(clamp01(since(S, 'rule', 40) / 30))) - clicks : 27 * smooth(clamp01(since(S, 'rule', 6) / 30));
  const n = Math.floor(clicks + 1e-6);
  const P: V3 = [0, 0.8, 9], CW = 1700, CHH = 440, CL = 110, CT = 420;
  const [px, py] = project([xs(cv), 1.25, 0.2], P, [0, 0, 0], 26, CW, CHH);
  const prod = FM.steps[n] as number, sh = FM.sh - n;
  return <>
    <H>Multiply: add the shifts</H>
    {fonts ? <Stage3D p={P} look={[0, 0, 0]} fov={26} w={CW} h={CHH} style={{left: CL, top: CT}}>
      <SlideRule3D turn={turn} slide={slideX} cursor={xs(cv)} fonts={fonts} />
    </Stage3D> : null}
    <In at="half" x={110} y={226}><Fm s={34} plain>{`12.345 = {${fmt(FM.a[0])}, ${FM.a[1]}} · 0.5 = {${FM.b[0]}, ${FM.b[1]}}`}</Fm></In>
    <In at="wide" x={110} y={286}><Fm s={32} plain>numerators in a 64-bit temporary</Fm>{S.on('half') ? <Fm s={32} w={700} c={C.brassL} plain>{`: ${fmt(FM.tmp)}`}</Fm> : null}</In>
    <In at="add" x={110} y={346}><Fm s={32} plain>{`shifts: ${FM.a[1]} + ${FM.b[1]} = `}</Fm><Fm s={34} w={700} c={C.brassL} plain>{String(FM.sh)}</Fm></In>
    {S.on('half') ? <div style={{position: 'absolute', left: CL + px, top: CT + py - 70, transform: 'translateX(-50%)', opacity: li(S, 'half', 12), whiteSpace: 'nowrap',
      background: `linear-gradient(180deg, #f4ead0, ${C.paper2})`, borderRadius: 6, padding: '6px 18px', boxShadow: '0 10px 24px rgba(0,0,0,0.5)', fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.ink}}>
      {fmt(prod)} <span style={{color: '#8a2a20'}}>· shift {sh}</span></div> : null}
    <In at="seven" d={74} x={110} y={884}><Fm s={32} plain>{`halve ${FM.halvings} times to fit 32 bits → {${fmt(FM.out[0])}, ${FM.out[1]}} = `}</Fm><Fm s={36} w={700} c={C.brassL} plain>{String(FM.val)}</Fm></In>
    <Note at="div" x={110} y={946} s={28}>division: divide the numerators, subtract the shifts</Note>
    <Illus x={1500} y={884} t="slide rule: illustration" />
  </>;
};

// ================================================================ S0607 The glass column (barometer)
const BAR = {x: 1180, y: 216, w: 560, h: 800, tx: 1290, t0: 930, t1: 300, top: 2.4e9};
const by = (v: number) => BAR.t0 - (Math.min(v, BAR.top) / BAR.top) * (BAR.t0 - BAR.t1);
export const S0607: React.FC = () => {
  const S = useS();
  const parts = CO.parts20 as number[];
  const cum = [0, parts[0], parts[0] + parts[1], parts[0] + parts[1] + parts[2]];
  const pours = [S.at('largest', 10), S.at('largest', 46), S.at('largest', 76)];
  let level = 0, pouring = -1;
  pours.forEach((p, i) => { const t = clamp01((S.f - p) / 26); if (S.f >= p) { level = lerp(cum[i], cum[i + 1], smooth(t)); if (t < 1) pouring = i; } });
  // shift 21: the column drains, then the first product alone goes past the mark
  const drain = S.on('more') ? smooth(clamp01(since(S, 'more', 14) / 16)) : 0;
  const over = S.on('more', 34) ? smooth(clamp01(since(S, 'more', 34) / 26)) : 0;
  if (S.on('more', 14)) { level = lerp(cum[3], 0, drain); if (over > 0) { level = lerp(0, CO.ax21, over); pouring = over < 1 ? 0 : -1; } }
  const storm = S.on('more', 60) ? smooth(clamp01(since(S, 'more', 60) / 18)) : 0;
  const knob = S.on('more') ? smooth(clamp01(since(S, 'more') / 12)) : 0;
  const words: [string, number][] = [['Fair', -75], ['Change', -25], ['Rain', 25], ['Stormy', 75]];
  const needle = lerp(-75, 75, storm);
  return <>
    <H>Know every range, then use a library</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <Panel x={BAR.x} y={BAR.y} w={BAR.w} h={BAR.h} />
      {/* the scale and the brass mark */}
      {[0, 0.5e9, 1e9, 1.5e9, 2e9].map(v => <g key={v}><line x1={BAR.tx + 26} x2={BAR.tx + 44} y1={by(v)} y2={by(v)} stroke={C.brassL} strokeWidth={2} />
        <text x={BAR.tx + 52} y={by(v) + 8} fontFamily={MONO} fontSize={22} fill={C.dim}>{v ? (v / 1e9).toFixed(1) + ' bn' : '0'}</text></g>)}
      <rect x={BAR.tx - 30} y={by(CO.max32) - 6} width={300} height={12} rx={4} fill="url(#w-brass)" stroke="#6e5018" strokeWidth={1.5} />
      <text x={BAR.tx + 52} y={by(CO.max32) - 18} fontFamily={MONO} fontWeight={700} fontSize={26} fill={C.brassL}>{fmt(CO.max32)}</text>
      <rect x={BAR.tx - 16} y={BAR.t1 - 70} width={32} height={by(CO.max32) - BAR.t1 + 70 - 6} fill={rgba(C.red, 0.22)} />
      {/* the glass tube and its column */}
      <rect x={BAR.tx - 16} y={BAR.t1 - 70} width={32} height={BAR.t0 - BAR.t1 + 90} rx={16} fill={rgba('#ffffff', 0.08)} stroke={rgba('#ffffff', 0.35)} strokeWidth={2} />
      <rect x={BAR.tx - 10} y={by(level)} width={20} height={BAR.t0 + 14 - by(level)} fill="url(#w-lead)" />
      <ellipse cx={BAR.tx} cy={BAR.t0 + 30} rx={34} ry={26} fill="url(#w-lead)" stroke={rgba('#ffffff', 0.35)} strokeWidth={2} />
      <rect x={BAR.tx - 16} y={BAR.t1 - 70} width={10} height={BAR.t0 - BAR.t1 + 80} rx={5} fill="url(#w-glass)" />
      {/* the funnel at the top, and a stream while a product pours */}
      <path d={`M ${BAR.tx - 40} ${BAR.t1 - 120} L ${BAR.tx + 40} ${BAR.t1 - 120} L ${BAR.tx + 8} ${BAR.t1 - 80} L ${BAR.tx - 8} ${BAR.t1 - 80} Z`} fill="url(#w-brass)" stroke="#6e5018" strokeWidth={1.5} />
      {pouring >= 0 ? <rect x={BAR.tx - 3} y={BAR.t1 - 80} width={6} height={by(level) - BAR.t1 + 80} fill="#9aa0a6" opacity={0.9} /> : null}
      {/* brackets: which product is which part of the column */}
      {!S.on('more', 14) ? cum.slice(0, 3).map((c0, i) => S.f >= pours[i] + 26 ? <g key={i}>
        <line x1={BAR.tx - 30} x2={BAR.tx - 30} y1={by(c0)} y2={by(cum[i + 1])} stroke={C.brassL} strokeWidth={3} />
        <text x={BAR.tx - 44} y={(by(c0) + by(cum[i + 1])) / 2 + (i === 2 ? -14 : 10)} textAnchor="end" fontFamily={SERIF} fontSize={28} fill={C.text}>{['A·x²', 'B·x', 'C'][i]}</text>
      </g> : null) : null}
      {/* the shift knob */}
      <g transform={`translate(${BAR.x + 410},${BAR.y + 620})`}>
        <circle cx={0} cy={0} r={44} fill="url(#w-brassR)" stroke="#6e5018" strokeWidth={2} />
        <line x1={0} y1={0} x2={Math.sin((knob * 40 - 20) * Math.PI / 180) * 34} y2={-Math.cos((knob * 40 - 20) * Math.PI / 180) * 34} stroke="#6e5018" strokeWidth={6} strokeLinecap="round" />
        <text x={0} y={80} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={knob > 0.5 ? '#ff9b8a' : C.text}>shift {knob > 0.5 ? 21 : 20}</text>
      </g>
      {/* the weather dial */}
      <g transform={`translate(${BAR.x + 410},${BAR.y + 380})`}>
        <circle cx={0} cy={0} r={130} fill="url(#w-brassR)" stroke="#6e5018" strokeWidth={2} />
        <circle cx={0} cy={0} r={115} fill="#f3ead2" />
        {words.map(([w, a]) => <g key={w}><line x1={Math.sin(a * Math.PI / 180) * 100} y1={-Math.cos(a * Math.PI / 180) * 100} x2={Math.sin(a * Math.PI / 180) * 112} y2={-Math.cos(a * Math.PI / 180) * 112} stroke={C.ink} strokeWidth={3} />
          <text x={Math.sin(a * Math.PI / 180) * 80} y={-Math.cos(a * Math.PI / 180) * 80 + 8} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={22} fill={w === 'Stormy' && storm > 0.5 ? C.red : C.ink}>{w}</text></g>)}
        <line x1={0} y1={0} x2={Math.sin(needle * Math.PI / 180) * 60} y2={-Math.cos(needle * Math.PI / 180) * 60} stroke={storm > 0.5 ? C.red : '#6e5018'} strokeWidth={5} strokeLinecap="round" />
        <circle cx={0} cy={0} r={8} fill="url(#w-brassR)" />
      </g>
    </svg>
    <In at="scale" x={110} y={230}><Fm s={32} plain>{`shift 20: A = ${fmt(V.fake.comp20[0])} · B = ${fmt(V.fake.comp20[1])} · C = ${fmt(V.fake.comp20[2])}`}</Fm></In>
    <In at="largest" x={110} y={300}><Fm s={32} plain>{`at x = ${fmt(CO.x)}: A·x² = ${fmt(parts[0])}`}</Fm></In>
    <In at="largest" d={46} x={110} y={354}><Fm s={30} c={C.dim} plain>{`B·x = ${fmt(parts[1])} · C = ${fmt(parts[2])}`}</Fm></In>
    <In at="answer" x={110} y={430}><Fm s={32} plain>{`total ${fmt(CO.total20)} < ${fmt(CO.max32)}`}</Fm></In>
    <In at="answer" d={12} x={110} y={486}><Fm s={34} plain>{'→ ≫ 20 = '}</Fm><Fm s={40} w={700} c={C.brassL} plain>{fmt(CO.out20)}</Fm><Fm s={28} c={C.dim} plain>{`  (floating point: ${fmt(CO.y)})`}</Fm></In>
    <In at="more" d={40} x={110} y={580}><Fm s={32} c="#e88a7e" plain>{`shift 21: A·x² = ${fmt(CO.ax21)}: overflow`}</Fm></In>
    <Note at="look" x={110} y={680} s={30}>look for: fixed point, “Q numbers”</Note>
    <Illus x={110} y={960} t="barometer: illustration" at="scale" />
  </>;
};
