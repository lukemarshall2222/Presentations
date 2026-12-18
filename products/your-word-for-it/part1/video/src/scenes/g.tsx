// "Unsafe traits and unions", "Checking your work" and "Close".
import React, {useMemo} from 'react';
import {exposure} from '@remotion/effects/exposure';
import {roughenEdges} from '@remotion/effects/roughen-edges';
import {random} from 'remotion';
import {MeshSurfaceSampler} from 'three/examples/jsm/math/MeshSurfaceSampler.js';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL, Ring, Chip} from '../kit';
import {RustCard, CompilerMessage} from '../rustkit';
import {Fx, Lab, Illus, Question, useGapDim} from '../motifs';
import {R as PAL} from '../palette';
import {UNSAFE_TRAIT, E0200_HEAD, SHARED, E0277_HEAD, E0277_NOTE, UNSAFE_SEND, SEND_OUT, UNION, UNION_OUT, E0133_UNION, FIVE, MIRI} from '../code';
import {Fence, Permit, Transformer, Gantry, Insulator, Flood, OutLine, Ln, AMBER, AMBER_L, CREAM, CREAM_D, STRIPE, INK, STEEL, STEEL_D, STEEL_L, mix, lerp, cl01, smooth, mono, dk, lt, useUid} from '../world';
import {MsgLine} from './b';
import {Stage3D, project, withSeed, THREE, V3} from '../gallery';

// ================================================================== S0701 A promise in an impl
const BAY = {g: 930, post: 960, arm: 220};
const CR = {w: 340, h: 230, wheel: 16};
/** The crate Shared on a trolley. (x, ground): left edge and the ground line. roll: distance rolled, for the wheels. */
const Crate: React.FC<{x: number; ground: number; roll: number}> = ({x, ground, roll}) => {
  const bot = ground - CR.wheel * 2 - 8, top = bot - CR.h;
  const gaps = [0, 69, 138, 207], slat = 46, gap = 23;
  const ang = (roll / CR.wheel) * 57.3;
  return (
    <g>
      <rect x={x + 6} y={bot} width={CR.w - 12} height={8} rx={3} fill={STEEL_D} />
      {[x + 50, x + CR.w - 50].map((wx, i) => <g key={i} transform={`translate(${wx},${ground - CR.wheel}) rotate(${ang})`}>
        <circle r={CR.wheel} fill="#24272d" stroke={STEEL} strokeWidth={4} /><path d={`M${-CR.wheel + 3},0 H${CR.wheel - 3} M0,${-CR.wheel + 3} V${CR.wheel - 3}`} stroke={STEEL} strokeWidth={3} />
      </g>)}
      {/* the dark inside, and what it holds: one raw pointer */}
      <rect x={x} y={top} width={CR.w} height={CR.h} fill="#17120c" />
      <line x1={x + 50} y1={top + gap + slat + gap / 2} x2={x + CR.w - 70} y2={top + gap + slat + gap / 2} stroke={C.gold} strokeWidth={9} strokeLinecap="round" />
      <polygon points={`${x + CR.w - 40},${top + gap + slat + gap / 2} ${x + CR.w - 74},${top + gap + slat + gap / 2 - 18} ${x + CR.w - 74},${top + gap + slat + gap / 2 + 18}`} fill={C.gold} />
      {/* slats over it, the frame round it */}
      {gaps.map((g0, i) => i < 3 ? <rect key={i} x={x} y={top + g0 + gap} width={CR.w} height={slat} fill="#9a7444" stroke="#5c4222" strokeWidth={2} /> : null)}
      <rect x={x} y={top} width={24} height={CR.h} fill="#8a6638" stroke="#5c4222" strokeWidth={2} />
      <rect x={x + CR.w - 24} y={top} width={24} height={CR.h} fill="#8a6638" stroke="#5c4222" strokeWidth={2} />
      <rect x={x} y={top} width={CR.w} height={14} fill="#8a6638" stroke="#5c4222" strokeWidth={2} />
      <rect x={x} y={bot - 14} width={CR.w} height={14} fill="#8a6638" stroke="#5c4222" strokeWidth={2} />
      <text x={x + CR.w / 2} y={top + gap * 3 + slat * 2 + 33} fontFamily={mono} fontSize={30} fontWeight={700} fill="#3b2a14" textAnchor="middle">Shared</text>
    </g>
  );
};
export const S0701: React.FC = () => {
  const S = useS();
  const p1 = 1 - S.lin('ss', 12);
  const plate = S.ease('rule', 16), rule = S.sp('rule', 8, {damping: 14}), cant = S.ease('cant', 14), unsafeP = S.ease('decl', 14, 6);
  const impl = S.ease('impl', 16), sig = S.lin('impl', 36, 14);
  // the crate: in on {crate}, a nudge at the barrier on {isnt}, through on {send}
  const inP = S.ease('crate', 46);
  const nudge = S.on('isnt') ? Math.sin(cl01((S.f - S.at('isnt')) / 16) * Math.PI) * 10 : 0;
  const through = S.ease('send', 36, 18);
  const xStop = BAY.post - BAY.arm - 14 - CR.w;
  const cx = lerp(-CR.w - 40, xStop, inP) + nudge + lerp(0, 1440 - xStop, through);
  const roll = cx + CR.w + 40;
  const staple = S.on('send') ? S.sp('send', 0, {damping: 13, stiffness: 160}) : 0;
  const lift = S.ease('send', 16, 8);
  const red = S.on('isnt') && !S.on('send', 8) ? (Math.floor((S.f - S.at('isnt')) / 8) % 2 === 0 ? 1 : 0.35) : 0;
  const bot = BAY.g - CR.wheel * 2 - 8, top = bot - CR.h;
  return (<>
    <H at="fourth" color={C.violet}>A promise in an impl</H>
    {/* ---------- part one: the trait, its rule, the impl's promise */}
    {p1 > 0 ? <div style={{position: 'absolute', inset: 0, opacity: p1}}>
      <RustCard code={UNSAFE_TRAIT} x={100} y={220} s={28} at="decl" border={C.violet} lineAt={[undefined, undefined, undefined, 'impl', 'impl', 'impl', 'impl']}
        hl={[{line: 0, at: 'decl', color: C.violet, from: 0, to: 6, d: 6}, {line: 4, at: 'impl', color: C.violet, from: 0, to: 11, d: 6}]} />
      <Svg>
        <g opacity={plate}>
          {/* the trait's nameplate, and its rule hanging below */}
          <rect x={1000} y={240} width={unsafeP > 0 ? lerp(340, 470, unsafeP) : 340} height={70} rx={10} fill="#2a2f39" stroke={STEEL} strokeWidth={3} />
          <text x={1024} y={287} fontFamily={mono} fontSize={34} fontWeight={700} fill={C.text}>{unsafeP > 0 ? <tspan fill={C.violet} opacity={unsafeP}>unsafe </tspan> : null}<tspan fill={C.violet}>trait</tspan> Foo</text>
          <g transform={`translate(0,${(1 - rule) * -20})`} opacity={cl01(rule * 1.5)}>
            <line x1={1080} y1={310} x2={1080} y2={350} stroke={STEEL_L} strokeWidth={3} /><line x1={1340} y1={310} x2={1340} y2={350} stroke={STEEL_L} strokeWidth={3} />
            <rect x={1036} y={350} width={384} height={120} rx={8} fill={CREAM} stroke={CREAM_D} strokeWidth={2} />
            <text x={1056} y={392} fontFamily={FONT} fontSize={24} fontWeight={800} fill={INK}>its rule</text>
            <text x={1056} y={432} fontFamily={FONT} fontSize={22} fontWeight={600} fill={INK}>a promise every type must keep</text>
          </g>
          {cant > 0 ? <g opacity={cant}>
            <line x1={1424} y1={410} x2={1504} y2={410} stroke={C.slate} strokeWidth={3} strokeDasharray="8 6" />
            <circle cx={1560} cy={410} r={54} fill="#232833" stroke={C.slate} strokeWidth={4} />
            <text x={1560} y={404} fontFamily={mono} fontSize={22} fontWeight={700} fill={C.dim} textAnchor="middle">rustc</text>
            <text x={1560} y={438} fontFamily={FONT} fontSize={30} fontWeight={800} fill={C.gold} textAnchor="middle">?</text>
          </g> : null}
        </g>
        {impl > 0 ? <g opacity={impl}>
          <line x1={1110} y1={470} x2={1110} y2={540} stroke={C.teal} strokeWidth={3} strokeDasharray="6 5" />
          <rect x={1046} y={540} width={128} height={64} rx={10} fill={rgba(C.teal, 0.16)} stroke={C.teal} strokeWidth={3} />
          <text x={1110} y={583} fontFamily={mono} fontSize={30} fontWeight={700} fill={C.teal} textAnchor="middle">i32</text>
          <Permit x={1230} y={530} w={400} rot={-2} lines={["i32 keeps Foo's rule"]} sig={sig} signer="unsafe impl" />
        </g> : null}
      </Svg>
      {cant > 0 ? <Lab x={1460} y={476} w={200} center s={24} c={C.dim} o={cant}>can't check it</Lab> : null}
      {S.on('told') ? <><MsgLine t={E0200_HEAD} x={100} y={760} at="told" s={24} /><Illus x={100} y={826} t="for example: impl without unsafe" o={S.ease('told', 10)} /></> : null}
    </div> : null}
    {/* ---------- part two: Send, and the crate at the loading bay */}
    {S.on('ss') ? <div style={{position: 'absolute', left: 100, top: 214, display: 'flex', gap: 16, alignItems: 'center', opacity: S.ease('ss', 14, 8)}}>
      <Chip mono color={C.teal}>Send</Chip><Chip mono color={C.teal}>Sync</Chip><span style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim}}>two unsafe traits</span>
    </div> : null}
    <RustCard code={SHARED} x={100} y={290} s={26} at="crate" border={C.violet} hl={[{line: 1, at: 'crate', color: C.gold, from: 4, to: 17, d: 6}]} />
    <RustCard code={UNSAFE_SEND} x={100} y={458} s={22} at="checked" border={C.violet} hl={[{line: 1, at: 'send', color: C.violet}]} />
    {S.on('isnt') ? <div style={{opacity: 1 - 0.6 * S.ease('send', 14)}}>
      <CompilerMessage text={E0277_HEAD + '\n' + E0277_NOTE} x={960} y={226} s={21} at="isnt" stagger={8} />
      <Illus x={960} y={346} t="output trimmed" o={S.ease('isnt', 10, 10)} />
    </div> : null}
    {S.on('crate', -10) ? <Svg style={{opacity: S.ease('crate', 12, -10)}}>
      {/* the bay: the far side is another thread */}
      <rect x={60} y={BAY.g} width={1800} height={8} rx={4} fill="#2a2d34" />
      <rect x={1240} y={640} width={620} height={BAY.g - 640} rx={14} fill={rgba(C.teal, 0.05)} stroke={rgba(C.teal, 0.45)} strokeWidth={3} strokeDasharray="12 8" />
      <rect x={BAY.post - 10} y={680} width={20} height={BAY.g - 680} fill={STEEL_D} />
      <rect x={BAY.post} y={688} width={34} height={8} fill={STEEL_D} />
      <rect x={BAY.post + 28} y={664} width={240} height={52} rx={8} fill="#2a2f39" stroke={STEEL} strokeWidth={3} />
      <text x={BAY.post + 148} y={700} fontFamily={mono} fontSize={26} fontWeight={700} fill={C.blue} textAnchor="middle">thread::spawn</text>
      <circle cx={BAY.post} cy={700} r={10} fill={red > 0 ? C.red : '#3a3f48'} opacity={red > 0 ? red : 1} />
      {/* the barrier arm: down, then lifted on {send} */}
      <g transform={`rotate(${lift * 84} ${BAY.post - 6} ${BAY.g - 140})`}>
        <rect x={BAY.post - 6 - BAY.arm} y={BAY.g - 148} width={BAY.arm} height={16} rx={6} fill="#f3efe6" stroke="#2a2d34" strokeWidth={2} />
        {[0, 1, 2, 3].map(k => <rect key={k} x={BAY.post - 6 - BAY.arm + 18 + k * 50} y={BAY.g - 148} width={24} height={16} fill={STRIPE} />)}
      </g>
      <circle cx={BAY.post - 6} cy={BAY.g - 140} r={12} fill={STEEL} />
      <Crate x={cx} ground={BAY.g} roll={roll} />
      {staple > 0 ? <Permit x={cx + 14} y={top + 10} w={312} s={lerp(1.25, 1, staple)} rot={lerp(-8, -1.5, staple)} o={cl01(staple * 2)} lines={['checked: only one thread', 'uses the pointer']} sig={S.lin('send', 22, 6)} signer="yours" /> : null}
    </Svg> : null}
    {S.on('crate') ? <Lab x={cx + 40} y={top - 44} s={26} mono c={C.gold} o={inP * (1 - staple)}>*mut i32</Lab> : null}
    {S.on('crate') ? <Lab x={1262} y={BAY.g - 46} s={24} c={C.teal} o={S.ease('crate', 14, 10)}>another thread</Lab> : null}
    {S.on('send', 52) ? <OutLine x={1480} y={570} t={SEND_OUT} s={30} o={S.ease('send', 10, 52)} /> : null}
  </>);
};

// ================================================================== S0702 One slot, two readings (roughenEdges)
const SL = {x: 1000, y: 470, w: 760, h: 110};
const BITS = '00111111100000000000000000000000';
export const S0702: React.FC = () => {
  const S = useS();
  const share = S.sp('share', 0, {damping: 16});
  const fill = S.ease('one', 16) * (1 - S.ease('know', 16));
  const rough = S.ease('know', 20) * (1 - S.ease('read', 16));
  const bitsO = S.ease('know', 16, 6);
  const goldHi = S.ease('store', 12) * (1 - S.ease('read', 12));
  const teal = S.ease('read', 14);
  const bitCol = teal > 0 ? mix('#8e97a8', C.teal, teal) : mix('#8e97a8', C.gold, goldHi);
  const BW = (SL.w - 3 * 12) / 4;
  const FX = {x: 950, y: 380, w: 860, h: 260};
  const o = (k: string, d = 0) => S.ease(k, 14, d);
  return (<>
    <H at="fifth" color={C.violet}>One slot, two readings</H>
    <RustCard code={UNION} x={100} y={210} s={26} at="fifth" d={4} border={C.violet}
      hl={[{line: 1, at: 'share', color: C.teal, from: 4, to: 10, d: 4}, {line: 2, at: 'share', color: C.gold, from: 4, to: 10, d: 4}, {line: 6, at: 'store', color: C.gold, out: 'read'},
        {line: 7, at: 'unsafe', color: C.violet, from: 15, to: 29, out: 'read'}, {line: 7, at: 'read', color: C.teal, from: 24, to: 27}, {line: 8, at: 'bits', color: C.gold}]} />
    {S.on('share') ? <Lab x={SL.x} y={226} s={28} c={C.text} o={o('share')}>all its fields share the same memory</Lab> : null}
    {S.on('one') ? <Lab x={SL.x} y={274} s={28} c={C.text} o={o('one')}>only one is meant to be there at a time</Lab> : null}
    {S.on('c') ? <Lab x={SL.x} y={322} s={28} c={C.dim} o={o('c')}>mostly for talking to C</Lab> : null}
    {/* the slot: four bytes */}
    <Svg>
      {[0, 1, 2, 3].map(i => <rect key={i} x={SL.x + i * (BW + 12)} y={SL.y} width={BW} height={SL.h} rx={8} fill="#20242c" stroke="#3c4250" strokeWidth={2} opacity={S.ease('fifth', 12, 10)} />)}
      {fill > 0 ? <rect x={SL.x} y={SL.y} width={SL.w} height={SL.h} rx={10} fill={rgba(C.gold, 0.28 * fill)} /> : null}
    </Svg>
    {/* the two outlines laid over it, roughened while no one knows which was written last */}
    {S.on('share') ? <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} effects={[roughenEdges({amount: rough, border: 16, scale: 0.12, seed: 77, disabled: rough <= 0.001})]}>
      <svg width={FX.w} height={FX.h} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={SL.x - FX.x - 22} y={SL.y - FX.y - 22 - (1 - share) * 60} width={SL.w + 44} height={SL.h + 44} rx={16} fill="none" stroke={C.gold} strokeWidth={lerp(5, 8, goldHi)} opacity={cl01(share * 1.5) * (1 - 0.75 * teal)} />
        <rect x={SL.x - FX.x - 10} y={SL.y - FX.y - 10 + (1 - share) * 60} width={SL.w + 20} height={SL.h + 20} rx={12} fill="none" stroke={C.teal} strokeWidth={lerp(5, 8, teal)} opacity={cl01(share * 1.5)} />
      </svg>
    </Fx> : null}
    {S.on('share') ? <><Lab x={SL.x - 22} y={SL.y - 70} s={28} mono c={C.teal} o={cl01(share * 1.5)}>i: u32</Lab>
      <Lab x={SL.x + SL.w - 150} y={SL.y - 70} s={28} mono c={C.gold} o={cl01(share * 1.5) * (1 - 0.6 * teal)}>f: f32</Lab></> : null}
    {fill > 0 ? <Lab x={SL.x} w={SL.w} center y={SL.y + 26} s={48} mono c={C.gold} o={fill}>1.0</Lab> : null}
    {bitsO > 0 ? [0, 1, 2, 3].map(i => <div key={i} style={{position: 'absolute', left: SL.x + i * (BW + 12), top: SL.y + 36, width: BW, textAlign: 'center', fontFamily: mono, fontSize: 24, fontWeight: 700, letterSpacing: 1, color: bitCol, opacity: bitsO}}>{BITS.slice(i * 8, i * 8 + 8)}</div>) : null}
    {S.on('know') ? <Lab x={1100} y={690} s={28} c={C.gold} o={o('know')}>which field was written last? Rust can't know</Lab> : null}
    {S.on('unsafe') ? <Lab x={1100} y={736} s={28} c={C.violet} o={o('unsafe')}>so reading any field is unsafe</Lab> : null}
    {S.on('unsafe') ? <><MsgLine t={E0133_UNION} x={100} y={700} at="unsafe" s={20} /><Illus x={100} y={760} t="for example: without unsafe" o={o('unsafe')} /></> : null}
    {S.on('bits') ? <Lab x={SL.x} w={SL.w} center y={SL.y + SL.h + 28} s={40} mono c={C.teal} o={o('bits')}>0x3f800000</Lab> : null}
    {S.on('bits', 8) ? <OutLine x={1100} y={810} t={UNION_OUT} s={28} o={o('bits', 8)} /> : null}
  </>);
};

// ================================================================== S0801 Miri (exposure)
const STEPS = Array.from({length: 10}, (_, i) => [1050 + i * 84, 640 - 170 * Math.sin((i / 9) * Math.PI) + (i % 2 ? 14 : -6)] as [number, number]);
const BAD = 6;
export const S0801: React.FC = () => {
  const S = useS();
  const t0 = S.at('dynamic'), t1 = S.at('dangle'), per = (t1 - t0) / BAD;
  // the marker: holds on each step, then moves on; frozen on the bad step
  const m = S.f < t0 ? 0 : S.f >= t1 ? BAD : (() => { const k = Math.floor((S.f - t0) / per), r = (S.f - t0) / per - k; return k + smooth(cl01((r - 0.3) / 0.7)); })();
  const mk = Math.min(Math.floor(m), STEPS.length - 2), mr = m - mk;
  const mx = lerp(STEPS[mk][0], STEPS[mk + 1][0], mr), my = lerp(STEPS[mk][1], STEPS[mk + 1][1], mr);
  const tickAt = (k: number) => Math.max(t0 + k * per, S.at('checks') + k * 5);
  const d = t1;
  const stops = interpolate(S.f, [d - 1, d + 2, d + 6, d + 16], [0, 3.6, 2.2, 0], CL);
  const flashing = S.f >= d - 1 && S.f <= d + 17;
  const froze = S.f >= d + 6;
  const lampO = S.ease('static', 16);
  const judged = (k: number) => S.ease('judges', 10, k * 6);
  const inner = (<>
    {S.on('miri') ? <Lab x={100} y={214} s={30} c={C.text} o={S.ease('miri', 14)}>an official Rust tool for finding undefined behaviour</Lab> : null}
    {S.on('static') ? <Lab x={100} y={300} s={30} c={C.blue} o={lampO}>static: judged before it runs</Lab> : null}
    {S.on('dynamic') ? <Lab x={1000} y={300} s={30} c={C.gold} o={S.ease('dynamic', 14)}>dynamic: checked while it runs</Lab> : null}
    <Svg>
      {/* the borrow checker: a reading lamp over a still card */}
      {lampO > 0 ? <g opacity={lampO}>
        <path d="M470,428 L566,446 L760,566 L300,566 Z" fill="#fff2c8" opacity={0.12} />
        <rect x={300} y={566} width={460} height={230} rx={14} fill={PAL.code} stroke={rgba(C.violet, 0.5)} strokeWidth={2} />
        {[0, 1, 2, 3, 4].map(k => <rect key={k} x={330 + (k % 3 === 2 ? 30 : 0)} y={598 + k * 38} width={[220, 300, 180, 260, 140][k]} height={12} rx={6} fill={k % 2 ? '#56607a' : '#6f7a96'} />)}
        <ellipse cx={190} cy={806} rx={70} ry={12} fill="#2b2f37" />
        <path d="M190,800 L232,440 L430,384" fill="none" stroke="#7d8594" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={232} cy={440} r={10} fill="#9aa3b5" />
        <g transform="translate(430,384) rotate(28)"><path d="M0,-8 L120,-34 L132,40 L0,14 Z" fill="#5c6474" stroke="#9aa3b5" strokeWidth={3} /><rect x={118} y={-30} width={14} height={66} rx={4} fill="#fff2c8" /></g>
        {[0, 1, 2].map(k => judged(k) > 0 ? <text key={k} x={712} y={612 + k * 76} fontFamily={FONT} fontSize={34} fontWeight={900} fill={C.blue} opacity={judged(k)} transform={`translate(${712 * (1 - judged(k))},${(612 + k * 76) * (1 - judged(k))}) scale(${judged(k)})`}>✓</text> : null)}
      </g> : null}
      {/* Miri: the program running along its steps */}
      {S.on('dynamic', -6) ? <g opacity={S.ease('dynamic', 12, -6)}>
        <path d={'M' + STEPS.map(p => p.join(',')).join(' L')} fill="none" stroke="#3a404d" strokeWidth={6} strokeDasharray="2 10" strokeLinecap="round" />
        {STEPS.map(([x, y], k) => {
          const bad = k === BAD;
          return <g key={k}>
            <rect x={x - 27} y={y - 27} width={54} height={54} rx={10} fill={bad ? rgba(AMBER, 0.35) : '#232833'} stroke={bad ? (froze ? C.red : AMBER) : '#4a5162'} strokeWidth={bad && froze ? 6 : 3} />
            {bad ? <text x={x} y={y + 8} fontFamily={mono} fontSize={22} fontWeight={700} fill={AMBER_L} textAnchor="middle">*p</text> : null}
          </g>;
        })}
        {STEPS.map(([x, y], k) => k < BAD && S.f >= tickAt(k) ? <text key={'t' + k} x={x + 4} y={y + 64} fontFamily={FONT} fontSize={28} fontWeight={900} fill={C.green} opacity={cl01((S.f - tickAt(k)) / 6)}>✓</text> : null)}
        <line x1={mx} y1={my - 28} x2={mx} y2={my - 40} stroke={froze ? '#c9c2b8' : C.gold} strokeWidth={4} />
        <circle cx={mx} cy={my - 54} r={15} fill={froze ? '#c9c2b8' : C.gold} stroke="#1b1d22" strokeWidth={3} />
      </g> : null}
    </Svg>
    {froze ? <><Lab x={1000} y={720} s={28} c={C.red} o={cl01((S.f - d - 6) / 10)}>stopped: reading through a pointer that dangles</Lab><Illus x={1000} y={766} t="illustration" o={cl01((S.f - d - 6) / 10)} /></> : null}
    {S.on('nightly') ? <div style={{position: 'absolute', left: 100, top: 866, opacity: S.ease('nightly', 12), background: PAL.term, border: `2px solid ${rgba(C.slate, 0.35)}`, borderRadius: 14, padding: '12px 24px', fontFamily: mono, fontSize: 24, lineHeight: 1.5, whiteSpace: 'pre', color: PAL.termText}}>
      {MIRI.map((c, i) => <div key={i}><span style={{color: C.green}}>$ </span>{c}</div>)}
    </div> : null}
    {S.on('nightly') ? <><Illus x={600} y={880} t="not run here" o={S.ease('nightly', 12)} /><Lab x={600} y={920} s={26} c={C.dim} o={S.ease('nightly', 12, 6)}>needs a nightly build of Rust</Lab></> : null}
  </>);
  return (<>
    <H at="who" color={C.green}>Miri</H>
    {flashing ? <Fx x={0} y={0} w={1920} h={1080} effects={[exposure({stops})]}>{inner}</Fx> : inner}
  </>);
};

// ================================================================== S0802 Only what runs (MeshSurfaceSampler)
const CV8 = {x: 700, y: 196, w: 1160, h: 700};
const surfY = (x: number, z: number) => 0.32 * Math.sin(0.8 * x + 0.3) * Math.cos(0.9 * z) + 0.15 * Math.cos(1.3 * z - 0.4 * x);
const CRACK_XZ: [number, number][] = [[-2.3, 1.25], [-1.3, 0.55], [-0.2, 0.62], [0.8, -0.1], [1.6, -0.45], [2.5, -1.05]];
const useSurface = () => useMemo(() => {
  const geo = new THREE.PlaneGeometry(6.4, 3.8, 96, 56); geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) pos.setY(i, surfY(pos.getX(i), pos.getZ(i)));
  geo.computeVertexNormals();
  const wire = new THREE.PlaneGeometry(6.4, 3.8, 32, 19); wire.rotateX(-Math.PI / 2);
  const wp = wire.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < wp.count; i++) wp.setY(i, surfY(wp.getX(i), wp.getZ(i)) + 0.006);
  // the crack: a jagged line along the surface
  const curve = new THREE.CatmullRomCurve3(CRACK_XZ.map(([x, z]) => new THREE.Vector3(x, surfY(x, z), z)));
  const jag = Array.from({length: 70}, (_, i) => { const p = curve.getPoint(i / 69); const j = (random('crack' + i) - 0.5) * 0.09; return new THREE.Vector3(p.x + j * 0.4, 0, p.z + j); }).map(p => new THREE.Vector3(p.x, surfY(p.x, p.z) + 0.02, p.z));
  // test runs: points sampled over the surface, none near the crack
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial());
  const pts = withSeed('miri-tests', () => {
    const sampler = new MeshSurfaceSampler(mesh).build();
    const out: V3[] = [], v = new THREE.Vector3();
    for (let n = 0; out.length < 56 && n < 4000; n++) {
      sampler.sample(v);
      if (Math.abs(v.x) > 3.0 || Math.abs(v.z) > 1.75) continue;
      if (jag.some(q => Math.hypot(q.x - v.x, q.z - v.z) < 0.38)) continue;
      if (out.some(p => Math.hypot(p[0] - v.x, p[2] - v.z) < 0.3)) continue;
      out.push([v.x, v.y + 0.03, v.z]);
    }
    return out;
  });
  const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(jag), 280, 0.022, 6);
  return {geo, wire, pts, tube, idx: tube.index ? tube.index.count : 0};
}, []);
export const S0802: React.FC = () => {
  const S = useS();
  const {geo, wire, pts, tube, idx} = useSurface();
  const a = lerp(-0.32, 0.18, S.f / S.dur), Rr = 6.2;
  const cam: V3 = [Math.sin(a) * Rr, 5.0, Math.cos(a) * Rr], look: V3 = [0, -0.15, 0], fov = 40;
  const pj = (p: V3) => project(p, cam, look, fov, CV8.w, CV8.h);
  const firstN = 42;
  const order = useMemo(() => pts.map((p, i) => i).sort((i, j) => pts[i][0] - pts[j][0]), [pts]);
  const litAt = (i: number) => { const r = order.indexOf(i); return i < firstN ? S.at('runs') + r * 3 : S.at('tests') + (r % 20) * 2; };
  const crackP = S.ease('path', 30);
  const tri = Math.floor((idx / 3) * crackP) * 3;
  tube.setDrawRange(0, tri);
  const surfO = S.ease('limit', 16);
  const L = (p: V3) => pj(p);
  const [ex, ey] = L([3.0, surfY(3.0, -1.8), -1.8]);
  const [c0, z0] = CRACK_XZ[0];
  const [cx, cy] = L([c0, surfY(c0, z0), z0]);
  // the labelled test run: an early-lit point towards the back, clear of the corner label and the crack;
  // its label comes in once that point has lit
  const testI = useMemo(() => { let b = -1; pts.forEach((p, i) => { if (i < firstN && p[2] < -0.5 && p[0] > -1.0 && (b < 0 || p[0] < pts[b][0])) b = i; }); return b < 0 ? order[0] : b; }, [pts, order]);
  const [sx, sy] = L(pts[testI] ?? [0, 0, 0]);
  const tO = S.ease('runs', 12, Math.max(20, litAt(testI) - S.at('runs') + 4)), kO = S.ease('path', 12, 24);
  return (<>
    <H at="limit" color={C.green}>Only what runs</H>
    <Stage3D x={CV8.x} y={CV8.y} w={CV8.w} h={CV8.h} p={cam} look={look} fov={fov} style={{opacity: surfO}}>
      <mesh geometry={geo}><meshStandardMaterial color="#3d4760" roughness={0.85} metalness={0.05} side={THREE.DoubleSide} /></mesh>
      <mesh geometry={wire}><meshBasicMaterial color="#6a7594" wireframe transparent opacity={0.28} toneMapped={false} /></mesh>
      {pts.map((p, i) => {
        if (i >= firstN && !S.on('tests')) return null;
        const t = cl01((S.f - litAt(i)) / 6);
        const shown = i < firstN ? cl01((S.f - S.at('runs', -20) - (order.indexOf(i) % 14)) / 8) : cl01((S.f - S.at('tests') - (order.indexOf(i) % 20) * 2 + 6) / 6);
        if (shown <= 0) return null;
        return <group key={i} position={p} scale={shown}>
          <mesh><sphereGeometry args={[0.06, 16, 12]} /><meshBasicMaterial color={t > 0.5 ? C.green : '#8a93a6'} toneMapped={false} /></mesh>
          {t > 0 ? <mesh><sphereGeometry args={[0.13, 16, 12]} /><meshBasicMaterial color={C.green} transparent opacity={0.22 * t} toneMapped={false} depthWrite={false} /></mesh> : null}
        </group>;
      })}
      {crackP > 0 ? <mesh geometry={tube}><meshBasicMaterial color="#8c2323" toneMapped={false} /></mesh> : null}
    </Stage3D>
    {surfO > 0 ? <Lab x={CV8.x + ex - 120} y={CV8.y + ey - 68} s={26} c={C.dim} o={surfO}>every run</Lab> : null}
    <Svg>
      {tO > 0 ? <line x1={CV8.x + sx} y1={CV8.y + sy - 52} x2={CV8.x + sx} y2={CV8.y + sy - 12} stroke={C.green} strokeWidth={3} opacity={tO} /> : null}
      {kO > 0 ? <line x1={CV8.x + cx} y1={CV8.y + cy + 12} x2={CV8.x + cx} y2={CV8.y + cy + 58} stroke="#ff8a8a" strokeWidth={3} opacity={kO} /> : null}
    </Svg>
    {tO > 0 ? <Lab x={CV8.x + sx - 120} y={CV8.y + sy - 88} s={24} c={C.green} o={tO} style={{background: rgba(C.bg, 0.7), borderRadius: 8, padding: '0 8px'}}>a test run, checked</Lab> : null}
    {kO > 0 ? <Lab x={CV8.x + cx - 40} y={CV8.y + cy + 60} s={24} c="#ff8a8a" o={kO} style={{background: rgba(C.bg, 0.7), borderRadius: 8, padding: '0 8px'}}>a path no test takes: unlit</Lab> : null}
    {S.on('runs') ? <Lab x={100} y={250} w={560} s={30} c={C.text} o={S.ease('runs', 14)}>Miri sees only code that runs</Lab> : null}
    {S.on('path') ? <Lab x={100} y={310} w={560} s={30} c="#ff8a8a" o={S.ease('path', 14)}>a mistake on a path your tests never take stays hidden</Lab> : null}
    {S.on('finds') ? <Lab x={100} y={480} s={34} c={C.green} o={S.ease('finds', 14)}>finds a problem ⇒ there's a bug</Lab> : null}
    {S.on('nothing') ? <Lab x={100} y={540} s={34} c={C.gold} o={S.ease('nothing', 14)}>finds nothing ⇒ not a proof</Lab> : null}
    {S.on('tests') ? <Lab x={100} y={660} w={560} s={28} c={C.text} o={S.ease('tests', 14)}>use it together with good tests</Lab> : null}
    {S.on('nomicon') ? <Lab x={100} y={720} w={560} s={26} c={C.dim} o={S.ease('nomicon', 14)}>going deeper: the Rustonomicon, Rust's official guide to unsafe code</Lab> : null}
  </>);
};

// ================================================================== S0803 Which need the block? (pause)
const LY = (i: number) => 300 + i * 96;
const YARD = {x: 1120, y: 260, w: 680, h: 440, gy: 170, gh: 130};
const INSIDE = [1, 4];
export const S0803: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const cues = ['l1', 'l2', 'l3', 'l4', 'l5'];
  const go = (k: number) => S.on('two') ? cl01((S.f - S.at('two', 6 + k * 12)) / 34) : 0;
  const open = Math.max(...INSIDE.map((_, k) => { const g = go(k); return g > 0 && g < 1 ? Math.sin(g * Math.PI) : 0; }));
  const lineW = (t: string) => t.length * 30 * 0.6 + 36 + 4;
  const checks: [number, string, string][] = [[0, 'mk', 'safe to make'], [2, 'sf', 'a safe function'], [3, 'rd', 'safe to read']];
  return (<>
    <H at="time" color={C.gold}>Which need the block?</H>
    {S.on('l1') ? <Illus x={100} y={236} t="for example" o={S.ease('l1', 10) * dim} /> : null}
    {/* the yard, seen from above: a fence round it and a gate on its left side */}
    <Svg style={{opacity: S.ease('time', 14) * dim}}>
      <rect x={YARD.x} y={YARD.y} width={YARD.w} height={YARD.h} rx={14} fill={rgba(AMBER, 0.13)} />
      <path d={`M${YARD.x},${YARD.y + YARD.gy} V${YARD.y} H${YARD.x + YARD.w} V${YARD.y + YARD.h} H${YARD.x} V${YARD.y + YARD.gy + YARD.gh}`} fill="none" stroke={STEEL} strokeWidth={8} strokeDasharray="3 7" />
      <path d={`M${YARD.x},${YARD.y + YARD.gy} V${YARD.y} H${YARD.x + YARD.w} V${YARD.y + YARD.h} H${YARD.x} V${YARD.y + YARD.gy + YARD.gh}`} fill="none" stroke={rgba(STEEL, 0.4)} strokeWidth={2} />
      {Array.from({length: 9}, (_, i) => [YARD.x + (i * YARD.w) / 8, YARD.y]).concat(Array.from({length: 9}, (_, i) => [YARD.x + (i * YARD.w) / 8, YARD.y + YARD.h]), [[YARD.x, YARD.y + 140], [YARD.x + YARD.w, YARD.y + 140], [YARD.x + YARD.w, YARD.y + 290], [YARD.x, YARD.y + 300]]).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill={STEEL_L} />)}
      {/* the gate: two leaves that swing in as the lines pass */}
      {[0, 1].map(k => { const hx = YARD.x, hy = YARD.y + YARD.gy + (k ? YARD.gh : 0), ang = (k ? -1 : 1) * open * 70; return <g key={k} transform={`rotate(${ang} ${hx} ${hy})`}><line x1={hx} y1={hy} x2={hx} y2={hy + (k ? -1 : 1) * YARD.gh / 2} stroke={STEEL_L} strokeWidth={8} strokeLinecap="round" /></g>; })}
      {[YARD.y + YARD.gy, YARD.y + YARD.gy + YARD.gh].map((y, i) => <rect key={i} x={YARD.x - 9} y={y - 9} width={18} height={18} rx={3} fill={STEEL} />)}
      <text x={YARD.x + 30} y={YARD.y + 50} fontFamily={mono} fontSize={30} fontWeight={700} fill={C.violet}>unsafe {'{ … }'}</text>
    </Svg>
    {S.on('two', 50) ? <Lab x={YARD.x + 30} y={YARD.y + YARD.h - 60} s={28} c={AMBER_L} o={S.ease('two', 12, 50)}>these two need the block</Lab> : null}
    {/* the five lines */}
    {FIVE.map((t, i) => {
      if (!S.on(cues[i])) return null;
      const p = S.sp(cues[i], 0, {damping: 16});
      const k = INSIDE.indexOf(i);
      let x = 100 + (1 - p) * -60, y = LY(i);
      if (k >= 0) {
        const g = go(k);
        if (g > 0) {
          const gx = YARD.x - 40 - lineW(t), gy = YARD.y + YARD.gy + YARD.gh / 2 - 27;
          const tx = YARD.x + 60, ty = YARD.y + 110 + k * 120;
          if (g < 0.45) { x = lerp(100, gx, smooth(g / 0.45)); }
          else if (g < 0.7) { x = gx; y = lerp(LY(i), gy, smooth((g - 0.45) / 0.25)); }
          else { const u = smooth((g - 0.7) / 0.3); x = lerp(gx, tx, u); y = lerp(gy, ty, u); }
        }
      }
      return <Ln key={i} x={x} y={y} t={t} s={30} bg o={Math.min(1, p * 1.5)} />;
    })}
    {checks.map(([i, cue, label]) => S.on(cue) ? <React.Fragment key={i}>
      <div style={{position: 'absolute', left: 100 + lineW(FIVE[i]) + 20, top: LY(i) + 4, fontFamily: FONT, fontSize: 38, fontWeight: 900, color: C.blue, transform: `scale(${S.sp(cue)})`}}>✓</div>
      <Lab x={100 + lineW(FIVE[i]) + 66} y={LY(i) + 12} s={26} c={C.blue} o={S.ease(cue, 12, 4)}>{label}</Lab>
    </React.Fragment> : null)}
    <Question at="ask" x={100} y={800} w={980}>Which of these five need an <span style={{fontFamily: mono, color: C.violet}}>unsafe</span> block?</Question>
    <Ring x={1460} y={846} />
  </>);
};

// ================================================================== S0901 Your word for it
const G9 = 870, FG = 905;
const HOUSES = [0, 1, 2].map(row => Array.from({length: 6 - row}, (_, i) => ({
  x: 1130 + row * 40 + i * (130 + row * 14) + (random('hx' + row + i) - 0.5) * 20,
  w: (78 + random('hw' + row + i) * 30) * (1 - row * 0.18), h: (64 + random('hh' + row + i) * 34) * (1 - row * 0.2),
  base: [FG - 6, G9 - 30, G9 - 62][row], row,
})));
const House: React.FC<{x: number; w: number; h: number; base: number; row: number; lit: number}> = ({x, w, h, base, row, lit}) => {
  const wall = ['#3b3a44', '#34333d', '#2c2c35'][row], roof = ['#5a3f3a', '#4d3834', '#40302d'][row];
  const win = mix('#22242b', '#ffd98a', lit);
  return <g>
    <rect x={x} y={base - h} width={w} height={h} fill={wall} />
    <path d={`M${x - 8},${base - h} L${x + w / 2},${base - h - w * 0.42} L${x + w + 8},${base - h} Z`} fill={roof} />
    {[0, 1].map(k => <rect key={k} x={x + w * (k ? 0.6 : 0.16)} y={base - h * 0.72} width={w * 0.24} height={h * 0.3} fill={win} />)}
    {lit > 0 ? <rect x={x + w * 0.1} y={base - h * 0.8} width={w * 0.8} height={h * 0.5} fill="#ffd98a" opacity={0.12 * lit} filter="blur(6px)" /> : null}
  </g>;
};
const PB = (k: number): [number, number] => [484 + (k % 2) * 146, 606 + Math.floor(k / 2) * 106];
/** A small permit, drawn without its print (too small to read here). */
const MiniPermit: React.FC<{x: number; y: number; rot: number}> = ({x, y, rot}) => (
  <g transform={`translate(${x},${y}) rotate(${rot} 65 35)`}>
    <rect x={4} y={5} width={130} height={70} rx={5} fill="#000" opacity={0.35} />
    <rect width={130} height={70} rx={5} fill={CREAM} stroke={CREAM_D} strokeWidth={1.5} />
    <rect width={130} height={14} rx={5} fill={STRIPE} /><rect y={8} width={130} height={6} fill={STRIPE} />
    <rect x={10} y={22} width={84} height={5} rx={2} fill="#b9ad90" /><rect x={10} y={32} width={60} height={5} rx={2} fill="#b9ad90" />
    <path d="M12,58 c6,-12 10,-8 8,1 c-2,6 6,-11 13,-7 c5,3 -3,8 4,6 c7,-3 10,-10 15,-5 c4,4 0,7 6,4 c8,-5 13,-8 20,-3" fill="none" stroke="#1d3f8f" strokeWidth={2} strokeLinecap="round" />
  </g>
);
export const S0901: React.FC = () => {
  const S = useS();
  const id = useUid();
  const dawn = smooth(lerp(0.2, 1, cl01(S.f / (S.dur * 0.8))));
  const top = mix('#0a0d16', '#2b3756', dawn), mid = mix('#121829', '#c88a6a', dawn), low = mix('#1a1c26', '#f2c28a', dawn);
  const marked = (k: number) => S.sp('marked', k * 9, {damping: 15});
  const flow = S.ease('wrap', 40);
  const rowLit = (r: number) => S.ease('wrap', 18, 34 + r * 20);
  const phrases: [string, string][] = [['five', 'five powers'], ['small', 'small blocks'], ['wrap', 'safe wrappers'], ['safety', 'SAFETY comments']];
  const CABLE = `M380,${G9 - 10} V${FG + 50} H1080 V640 Q1200,676 1320,668 Q1480,690 1600,684 Q1720,694 1830,690`;
  const shine = S.ease('safety', 16) * (1 - S.ease('safety', 16, 24));
  const caps = ['unsafe fn', 'safe fn', '// SAFETY', 'unsafe impl'];
  return (<>
    <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080} viewBox="0 0 1920 1080">
      <defs>
        <linearGradient id={id + 's'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="0.7" stopColor={mid} /><stop offset="1" stopColor={low} /></linearGradient>
        <linearGradient id={id + 'g'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={mix('#24262c', '#4a4440', dawn)} /><stop offset="1" stopColor="#0e0f12" /></linearGradient>
        <radialGradient id={id + 'u'}><stop offset="0" stopColor="#fff1cf" /><stop offset="0.45" stopColor="#ffd59a" stopOpacity={0.6} /><stop offset="1" stopColor="#ffd59a" stopOpacity={0} /></radialGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={G9} fill={`url(#${id}s)`} />
      <circle cx={1540} cy={G9 - 120 - 170 * dawn} r={150} fill={`url(#${id}u)`} opacity={dawn} />
      <path d={`M0,${G9 - 150} C300,${G9 - 200} 520,${G9 - 130} 800,${G9 - 170} C1100,${G9 - 215} 1400,${G9 - 140} 1920,${G9 - 180} V${G9} H0 Z`} fill={mix('#0d1018', '#6e5a5a', dawn)} />
      <rect x={0} y={G9 - 40} width={1920} height={1080 - G9 + 40} fill={`url(#${id}g)`} />
      {/* the yard, on the left, behind its fence */}
      <Gantry x={80} y={G9 - 30} w={390} h={330} lit={0.8} />
      <Transformer x={275} y={G9 - 22} s={0.85} lit={0.85} />
      {/* the cable: from the yard, under the fence, out to the town */}
      <path d={CABLE} fill="none" stroke="#2c2620" strokeWidth={7} strokeDasharray="12 6" />
      {flow > 0 ? <path d={CABLE} fill="none" stroke={C.gold} strokeWidth={5} pathLength={1} strokeDasharray={`${flow} 1`} /> : null}
      {[1080, 1320, 1600, 1830].map((x, i) => <rect key={x} x={x - 5} y={[640, 668, 684, 690][i]} width={10} height={G9 - [640, 668, 684, 690][i] + (i ? 0 : 0)} fill="#3a3530" />)}
      {/* the town: outside the fence, lit street by street */}
      {[2, 1, 0].map(r => <g key={r}>{HOUSES[r].map((h, i) => <House key={i} {...h} lit={rowLit(2 - r)} />)}
        {Array.from({length: 4}, (_, i) => { const lx = 1160 + r * 40 + i * 190, ly = HOUSES[r][0].base; const on = rowLit(2 - r); return <g key={'l' + i}><rect x={lx - 2} y={ly - 70 + r * 14} width={4} height={70 - r * 14} fill="#2a2622" /><circle cx={lx} cy={ly - 72 + r * 14} r={6} fill={mix('#3a3632', '#fff0c0', on)} />{on > 0 ? <circle cx={lx} cy={ly - 72 + r * 14} r={22} fill="#ffe2a0" opacity={0.25 * on} /> : null}</g>; })}
      </g>)}
    </svg>
    <Svg>
      <Fence x0={40} x1={1010} ground={FG} h={330} gate={{cx: 860, w: 170}} mesh={0.5} tint={mix('#262a31', STEEL, 0.6 + 0.4 * dawn)} step={240} cell={24} />
      {/* the permits board, beside the gate */}
      <rect x={470} y={594} width={300} height={226} rx={10} fill="#2a2620" stroke="#5c4f3e" strokeWidth={4} />
      {caps.map((_, k) => { const p = marked(k), [px, py] = PB(k); return p > 0.01 ? <g key={k} opacity={cl01(p * 1.6)} transform={`translate(0,${(1 - p) * -24})`}>
        <MiniPermit x={px} y={py} rot={k % 2 ? 2 : -2} />
        <circle cx={px + 65} cy={py + 2} r={5} fill={STEEL_L} />
      </g> : null; })}
      {shine > 0 ? <rect x={470} y={594} width={300} height={226} rx={10} fill="none" stroke={C.gold} strokeWidth={4} opacity={shine} /> : null}
    </Svg>
    {caps.map((c, k) => marked(k) > 0.01 ? <Lab key={k} x={PB(k)[0] - 6} w={142} center y={PB(k)[1] + 76} s={20} mono c={AMBER_L} o={cl01(marked(k) * 1.6)}>{c}</Lab> : null)}
    <H at="isnt" color={C.gold}>Your word for it</H>
    <div style={{position: 'absolute', left: 0, width: 1920, top: 216, textAlign: 'center', fontFamily: FONT, fontSize: 42, fontWeight: 800, color: '#f6ead6', whiteSpace: 'pre'}}>
      {phrases.map(([k, t], i) => <span key={k} style={{opacity: S.ease(k, 14)}}>{i ? <span style={{color: rgba('#f6ead6', 0.5)}}>{'  ·  '}</span> : null}{t}</span>)}
    </div>
  </>);
};
