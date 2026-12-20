// Equality and ordering: two kinds of equals; equal functions down a foggy row; decidable propositions;
// less than for Pos and the closed lid; inferInstance lifts it; compare in one trip.
import React, {useMemo} from 'react';
import {vibrance} from '@remotion/effects/vibrance';
import {lut} from '@remotion/effects/lut';
import {waves} from '@remotion/effects/waves';
import {C, H, Svg, useS, rgba, interpolate, CL, MONO, FONT, Ring} from '../kit';
import {LeanCard, leanGeom, Info, Nope, paintLean} from '../lean';
import {Fx, Illus, Question, useGapDim} from '../motifs';
import {InstanceTable, IRow, instGeom} from '../instances';
import {Tx, LnL, Cap, PosRings, WARM, lerp, smooth, cl01, mix, dk, lt} from '../world';
import {Stage, Settle, useFontsReady, canvasTex, rr, project, THREE, V3} from '../gallery';
import {EQ_EVALS, EQ_FALSE, EQ_TRUE, BEQ_MSG, FUN_EQ_CHECK, FUN_EQ_REPLY, SAMEFUN, CHECK24, CHECK24_REPLY, IF24, OUT_1, IF_FUN, DEC_FUN_MSG,
  LTLE_POS, IF_POS, DEC35_MSG, DEC_INSTS, IF_POS_LE, LESS_MORE, DEC_BAD, MISMATCH_MSG, ORDERING, POS_COMP, ORD_INST, COMPARES, ORD_OUT} from '../code';

const cardW = (lines: string[], s: number) => Math.round(Math.max(...lines.map(l => Array.from(l).length)) * s * 0.6 + s * 1.6 + 8);
const PROP_MUTED = '#4f7c77'; // a proposition card before vibrance: teal with little colour
const PROP_GREY = '#626262'; // function equality: no colour at all, so vibrance leaves it dull

/** A value chip at the end of a code line: gold Boolean, or a rose empty socket. */
const ValChip: React.FC<{x: number; y: number; t?: string; p: number; c?: string; w?: number}> = ({x, y, t, p, c = C.gold, w = 100}) => p <= 0 ? null : (
  <g opacity={Math.min(1, p * 1.5)} transform={`translate(${x + (1 - p) * -20},${y})`}>
    <rect x={3} y={6} width={w} height={34} rx={17} fill="#000" opacity={0.35} />
    <rect x={0} y={0} width={w} height={34} rx={17} fill={t ? c : '#1a1316'} stroke={t ? dk(c, 0.4) : c} strokeWidth={2.5} strokeDasharray={t ? undefined : '6 5'} />
    {t ? <><rect x={10} y={4} width={w - 20} height={5} rx={2.5} fill="#fff" opacity={0.3} /><Tx x={w / 2} y={24} s={22} m c="#2a1c06">{t}</Tx></> : null}
  </g>
);

// ------------------------------------------------------------------ S0501 Two kinds of equals
export const S0501: React.FC = () => {
  const S = useS();
  const LX = 80, RX = 1000;
  const EL = EQ_EVALS.split('\n');
  const CD = {x: LX, y: 500, s: 24};
  const g = leanGeom(CD.x, CD.y, CD.s);
  const cw = cardW(EL, CD.s);
  const right = 0.32 + 0.68 * S.ease('prop', 16);
  const fnIn = S.ease('fn', 14), boolIn = S.ease('bool', 14), clsP = S.ease('cls', 16);
  const rows: IRow[] = [
    {id: 'n', cls: 'BEq', args: ['Nat']},
    {id: 's', cls: 'BEq', args: ['String']},
    {id: 'f', cls: 'BEq', args: ['(Nat → Nat)'], at: 'fns', miss: true},
  ];
  const header = (x: number, glyph: string, label: string, sub: string, col: string, at: string, subAt: string, o: number) => (
    <div style={{position: 'absolute', left: x, top: 206, opacity: o * S.ease(at, 14), display: 'flex', alignItems: 'center', gap: 22}}>
      <div style={{width: 124, height: 88, borderRadius: 16, background: `linear-gradient(${lt(col, 0.1)}, ${dk(col, 0.25)})`, border: `3px solid ${dk(col, 0.4)}`, boxShadow: '5px 9px 0 rgba(0,0,0,0.35)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 54, fontWeight: 700, color: '#1b1408'}}>{glyph}</div>
      <div>
        <div style={{fontFamily: FONT, fontSize: 36, fontWeight: 800, color: col}}>{label}</div>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, opacity: S.ease(subAt, 12)}}>{sub}</div>
      </div>
    </div>
  );
  return (<>
    <H at="two">Two kinds of equals</H>
    {header(LX, '==', 'Boolean equality', 'the one from other languages', C.gold, 'two', 'other', 1)}
    {header(RX, '=', 'propositional equality', 'a statement, not a program', C.teal, 'two', 'stmt', right)}
    <Svg>
      {/* the divider between the two columns */}
      <line x1={960} y1={210} x2={960} y2={990} stroke={C.line} strokeWidth={2} strokeDasharray="4 10" opacity={S.ease('two', 14, 8)} />
      {/* == as a function: two values in, a Boolean out */}
      {fnIn > 0 ? <g opacity={fnIn}>
        {['x', 'y'].map((t, i) => <g key={t}>
          <rect x={LX + i * 124 + 4} y={340} width={104} height={60} rx={12} fill="#000" opacity={0.35} />
          <rect x={LX + i * 124} y={332} width={104} height={60} rx={12} fill="#232833" stroke={C.slate} strokeWidth={2.5} />
          <Tx x={LX + i * 124 + 52} y={372} s={30} m c={C.text}>{t}</Tx>
        </g>)}
        <path d={`M${LX + 236},362 H${LX + 286}`} stroke={C.slate} strokeWidth={4} />
        <polygon points={`${LX + 298},362 ${LX + 284},354 ${LX + 284},370`} fill={C.slate} />
        <rect x={LX + 306} y={330} width={220} height={66} rx={14} fill={mix('#2b2a26', '#3a3220', 0.5)} stroke={C.gold} strokeWidth={3} />
        <Tx x={LX + 416} y={374} s={30} m c={C.gold} o={1 - clsP}>==</Tx>
        <Tx x={LX + 416} y={373} s={28} m c={C.gold} o={clsP}>BEq.beq</Tx>
        <path d={`M${LX + 530},362 H${LX + 574}`} stroke={C.slate} strokeWidth={4} opacity={boolIn} />
        <polygon points={`${LX + 586},362 ${LX + 572},354 ${LX + 572},370`} fill={C.slate} opacity={boolIn} />
      </g> : null}
      <ValChip x={LX + 596} y={345} t="Bool" p={boolIn} w={110} />
      {/* no pointers: no "same object?" test */}
      {S.on('noptr') ? <g opacity={S.ease('noptr', 12) * (1 - S.ease('cls', 10))}>
        <rect x={LX} y={420} width={220} height={46} rx={23} fill="#1c2028" stroke={C.slate} strokeWidth={2} strokeDasharray="6 5" />
        <Tx x={LX + 110} y={451} s={24} c={C.dim}>same object?</Tx>
        <line x1={LX + 10} y1={443} x2={lerp(LX + 10, LX + 210, S.ease('noptr', 12, 10))} y2={443} stroke={C.red} strokeWidth={4} />
        <Tx x={LX + 244} y={451} s={24} a="start" c={C.dim}>pointers can't be seen</Tx>
      </g> : null}
      {/* the value chips for each line */}
      <ValChip x={CD.x + cw + 16} y={g.mid(1) - 17} t={EQ_FALSE} p={S.ease('oc', 12, 16)} />
      <ValChip x={CD.x + cw + 16} y={g.mid(2) - 17} t={EQ_TRUE} p={S.ease('op', 12, 20)} />
      <ValChip x={CD.x + cw + 16} y={g.mid(3) - 17} p={S.ease('fns', 12, 20)} c={C.red} />
    </Svg>
    {S.on('cls') ? <LnL x={LX} y={418} s={28} o={clsP} t="x == y  is  BEq.beq x y" /> : null}
    <LeanCard x={CD.x} y={CD.y} s={CD.s} w={cw} lines={[{t: EL[0], at: 'oc'}, {t: EL[1], at: 'op'}, {t: EL[2], at: 'fns'}]} at="oc" />
    <Nope x={LX} y={642} w={700} s={22} msg={BEQ_MSG} at="fns" d={24} />
    {S.on('fns', 30) ? <Illus x={LX + 716} y={650} t="output trimmed" o={S.ease('fns', 12, 30)} /> : null}
    <InstanceTable x={LX} y={782} w={520} s={22} rows={rows} at="cls" tag={null} />
    {/* = on the right: a type, its values evidence */}
    {S.on('prop') ? <LnL x={RX} y={340} s={40} bg o={S.ease('prop', 14)} t="x = y : Prop" /> : null}
    {S.on('stmt') ? (() => {
      const p = S.sp('stmt', 0, {damping: 16});
      return <Svg style={{opacity: Math.min(1, p * 1.4)}}>
        <defs><linearGradient id="propCard" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={lt(C.teal, 0.08)} /><stop offset="0.6" stopColor={dk(C.teal, 0.15)} /><stop offset="1" stopColor={dk(C.teal, 0.4)} /></linearGradient></defs>
        <g transform={`translate(0,${(1 - p) * 30})`}>
          <rect x={RX + 6} y={476} width={780} height={104} rx={18} fill="#000" opacity={0.35} />
          <rect x={RX} y={464} width={780} height={104} rx={18} fill="url(#propCard)" stroke={dk(C.teal, 0.45)} strokeWidth={3} />
          <rect x={RX + 14} y={471} width={752} height={7} rx={3.5} fill="#fff" opacity={0.25} />
          <Tx x={RX + 390} y={528} s={30} m c="#f6fffd">(fun x =&gt; 1 + x) = fun x =&gt; x.succ</Tx>
        </g>
        {/* where a value chip would go: nothing, it isn't run */}
        <rect x={RX + 300} y={604} width={180} height={40} rx={20} fill="none" stroke={C.dim} strokeWidth={2} strokeDasharray="6 6" opacity={0.6} />
        <Tx x={RX + 390} y={631} s={22} c={C.dim}>no value</Tx>
      </Svg>;
    })() : null}
    {S.on('stmt', 66) ? <Svg style={{opacity: S.ease('stmt', 14, 66)}}>
      <path d={`M${RX + 390},${656} V${712}`} stroke={C.teal} strokeWidth={3} strokeDasharray="5 6" />
      <polygon points={`${RX + 390},${724} ${RX + 381},${708} ${RX + 399},${708}`} fill={C.teal} />
      <rect x={RX + 220} y={732} width={340} height={64} rx={14} fill={rgba(C.teal, 0.1)} stroke={C.teal} strokeWidth={2.5} strokeDasharray="8 6" />
      <Tx x={RX + 390} y={774} s={28} c={C.teal}>its values: evidence</Tx>
    </Svg> : null}
  </>);
};

// ------------------------------------------------------------------ S0502 Equal functions: an input row into fog (three.js; waves)
const ROWN = 46, ROWD = 1.6;
const SC = {x: 60, y: 180, w: 1800, h: 820};
const numTex = (t: string, bg: string, ink: string, px = 256) => canvasTex(px, px, (g2, W, Hh) => {
  rr(g2, 6, 6, W - 12, Hh - 12, W * 0.16); g2.fillStyle = bg; g2.fill(); g2.lineWidth = 8; g2.strokeStyle = 'rgba(0,0,0,0.3)'; g2.stroke();
  const fs = Math.round(Hh * (t.length > 1 ? 0.5 : 0.62)); g2.font = `700 ${fs}px "${MONO}", Menlo, monospace`;
  g2.fillStyle = ink; g2.textAlign = 'center'; g2.textBaseline = 'middle'; g2.fillText(t, W / 2, Hh / 2 + 4);
});
const tickTex = () => canvasTex(256, 256, (g2, W) => {
  g2.beginPath(); g2.arc(W / 2, W / 2, W * 0.44, 0, Math.PI * 2); g2.fillStyle = C.green; g2.fill(); g2.lineWidth = 10; g2.strokeStyle = '#1f7a4c'; g2.stroke();
  g2.beginPath(); g2.moveTo(W * 0.28, W * 0.52); g2.lineTo(W * 0.44, W * 0.68); g2.lineTo(W * 0.74, W * 0.34); g2.lineWidth = 26; g2.lineCap = 'round'; g2.lineJoin = 'round'; g2.strokeStyle = '#0d2a1b'; g2.stroke();
});
type RowP = {ticked: (i: number) => number; all: number};
const Row: React.FC<RowP> = ({ticked, all}) => {
  const tex = useMemo(() => {
    const ins = Array.from({length: ROWN}, (_, i) => numTex(String(i), '#ffcf7a', '#3b2708'));
    const outs = Array.from({length: ROWN}, (_, i) => numTex(String(i + 1), '#eef3f7', '#1b2430'));
    return {ins, outs, tick: tickTex()};
  }, []);
  const gold = useMemo(() => new THREE.MeshStandardMaterial({color: '#e0a64a', metalness: 0.25, roughness: 0.5}), []);
  const tealM = useMemo(() => new THREE.MeshStandardMaterial({color: C.teal, roughness: 0.55}), []);
  const vioM = useMemo(() => new THREE.MeshStandardMaterial({color: C.violet, roughness: 0.55}), []);
  const strip = useMemo(() => new THREE.MeshStandardMaterial({color: '#20252f', roughness: 0.9}), []);
  return (<>
    <ambientLight intensity={0.6} />
    <directionalLight position={[5, 9, 6]} intensity={1.7} />
    <directionalLight position={[-6, 4, 2]} intensity={0.35} />
    {/* the runway the inputs stand on */}
    <mesh position={[0, -0.16, -ROWN * ROWD / 2 + 2]} rotation={[-Math.PI / 2, 0, 0]} material={strip}><planeGeometry args={[2.2, ROWN * ROWD + 8]} /></mesh>
    {Array.from({length: ROWN}, (_, i) => {
      const z = -i * ROWD;
      const k = ticked(i);
      return <group key={i} position={[0, 0, z]}>
        <mesh material={gold}><boxGeometry args={[1.3, 0.24, 1.05]} /></mesh>
        <mesh position={[0, 0.125, 0.12]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[0.62, 0.62]} /><meshStandardMaterial map={tex.ins[i]} roughness={0.7} /></mesh>
        {/* the two outputs: 1 + x (teal) and x.succ (violet), each showing its value */}
        {[{x: -0.36, m: tealM}, {x: 0.36, m: vioM}].map((o, j) => <group key={j} position={[o.x, 0.12 + 0.24, -0.25]}>
          <mesh material={o.m}><boxGeometry args={[0.48, 0.48, 0.3]} /></mesh>
          <mesh position={[0, 0, 0.152]}><planeGeometry args={[0.4, 0.4]} /><meshBasicMaterial map={tex.outs[i]} toneMapped={false} /></mesh>
        </group>)}
        {k > 0 || all > 0 ? <sprite position={[0, 1.02, -0.25]} scale={[0.5 * Math.max(k, all), 0.5 * Math.max(k, all), 1]}>
          <spriteMaterial map={tex.tick} toneMapped={false} fog={all <= 0} transparent />
        </sprite> : null}
      </group>;
    })}
    {/* the one proof: a green rail along the whole row, near and far */}
    {all > 0 ? <mesh position={[0, 1.02, -ROWN * ROWD / 2]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[0.09, ROWN * ROWD * all]} /><meshBasicMaterial color={C.green} toneMapped={false} fog={false} transparent opacity={0.9} /></mesh> : null}
    <fog attach="fog" args={[C.bg, 7, 34]} />
  </>);
};
export const S0502: React.FC = () => {
  const S = useS();
  const ready = useFontsReady();
  // the camera tracks along the row from {equal}, and stops at {proof}
  const e0 = S.at('equal'), p0 = S.at('proof');
  const v = 0.065;
  const travel = (f: number) => {
    if (f <= e0) return 0;
    const ramp = 20;
    const run = (t: number) => (t < ramp ? (v * t * t) / (2 * ramp) : v * (t - ramp / 2));
    if (f <= p0) return run(f - e0);
    const stop = 30, t = Math.min(f - p0, stop);
    return run(p0 - e0) + v * (t - (t * t) / (2 * stop));
  };
  const zc = -travel(S.f);
  const cam: V3 = [3.0, 3.3, zc + 7.6], look: V3 = [-0.9, 0, zc - 7];
  // a tile is checked when the camera's look point passes it
  const tickAt = (i: number) => {
    const zi = -i * ROWD;
    if (-(zc - 2.4) < -zi) return 0; // not passed yet
    // the frame it was passed: search backwards cheaply by inverting travel (monotonic): solve numerically
    let lo = e0, hi = S.f;
    for (let n = 0; n < 18; n++) { const mid = (lo + hi) / 2; if (-(-travel(mid) - 2.4) >= -zi) hi = mid; else lo = mid; }
    return cl01((S.f - hi) / 8) * (1 + 0.25 * Math.sin(cl01((S.f - hi) / 8) * Math.PI));
  };
  const all = S.ease('proof', 16, 10);
  // the horizon on the screen, for the waves layer behind the canvas
  const hz = project([0, 0, zc - 4000], cam, look, 40, SC.w, SC.h)[1];
  const wv = S.ease('inf', 18);
  const near = project([-0.36, 0.84, -0.25 - Math.max(0, Math.ceil((-zc - 1.5) / ROWD)) * ROWD], cam, look, 40, SC.w, SC.h);
  void near;
  return (<>
    <H at="any">Equal functions</H>
    {/* waves: pale blue stripes rolling away toward the horizon, behind the canvas (its only use) */}
    {wv > 0 ? <div style={{position: 'absolute', left: SC.x, top: SC.y + hz, width: SC.w, height: SC.h - hz, opacity: wv, transformOrigin: '50% 100%', transform: 'perspective(900px) rotateX(34deg)',
      WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 18%, black 60%, black 85%, transparent 100%)', maskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 18%, black 60%, black 85%, transparent 100%)'}}>
      <Fx w={SC.w} h={SC.h - hz} effects={[waves({colors: ['#a9cdf2', '#1b2433'], direction: 'horizontal', thickness: 16, gap: 30, angle: 0, amplitude: 8, wavelength: 260,
        offset: -(S.f - S.at('inf')) * 2.4, phase: Math.max(-360, Math.min(360, ((S.f - S.at('inf')) * 3) % 360))})]}>
        <div style={{position: 'absolute', inset: 0, background: '#1b2433'}} />
      </Fx>
    </div> : null}
    {ready ? <Stage x={SC.x} y={SC.y} w={SC.w} h={SC.h} p={cam} look={look} fov={40} shadows={false} style={{WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)', maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)'}}>
      <Row ticked={tickAt} all={all} />
      <Settle draws={4} />
    </Stage> : null}
    {/* the #check, then the theorem in its place */}
    <LeanCard x={80} y={210} s={26} w={cardW([FUN_EQ_CHECK], 26)} lines={[FUN_EQ_CHECK]} at="fns" out="proof" />
    <Info x={80} y={290} w={cardW([FUN_EQ_REPLY], 26)} s={26} lines={[FUN_EQ_REPLY]} at="stmt" out="proof" />
    {S.on('true') ? <div style={{position: 'absolute', left: 80 + cardW([FUN_EQ_REPLY], 26) + 20, top: 318, opacity: S.ease('true', 12) * (1 - S.ease('proof', 10)), fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.green,
      background: rgba(C.green, 0.12), border: `2px solid ${C.green}`, borderRadius: 22, padding: '4px 18px'}}>and true</div> : null}
    <LeanCard x={80} y={210} s={26} w={cardW(SAMEFUN.split('\n'), 26)} lines={SAMEFUN.split('\n').map((t, i) => ({t, at: S.at('proof', 8 + i * 10)}))} at="proof" d={6} />
    {S.on('proof', 8) ? <Illus x={80 + cardW(SAMEFUN.split('\n'), 26) + 20} y={222} t="for example" o={S.ease('proof', 12, 8)} /> : null}
    {/* the legend: which output is which */}
    <div style={{position: 'absolute', left: 1560, top: 560, opacity: S.ease('fns', 14, 10), display: 'flex', flexDirection: 'column', gap: 10, fontFamily: MONO, fontSize: 28, fontWeight: 700}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}><div style={{width: 30, height: 30, borderRadius: 6, background: C.teal}} /><span style={{color: C.text}}>1 + x</span></div>
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}><div style={{width: 30, height: 30, borderRadius: 6, background: C.violet}} /><span style={{color: C.text}}>x.succ</span></div>
    </div>
    <Cap x={1250} y={372} w={600} s={28} c={C.dim} o={S.ease('equal', 14) * (1 - S.ease('proof', 12))}>{S.on('inf') ? 'infinitely many inputs: the checking never finishes' : 'equal inputs, equal outputs'}</Cap>
    {S.on('proof', 20) ? <Cap x={1250} y={372} w={600} s={28} c={C.green} o={S.ease('proof', 14, 20)}>one proof covers every input</Cap> : null}
  </>);
};

// ------------------------------------------------------------------ S0503 Decidable: a shelf of propositions (vibrance)
const SHELF = [
  {t: '2 < 4', c: PROP_MUTED, lab: 'on Nats', at: 'nats'},
  {t: '"a" = "b"', c: PROP_MUTED, lab: 'on strings', at: 'strs'},
  {t: '3 = 3 ∧ 1 < 2', c: PROP_MUTED, lab: 'and, or', at: 'ands'},
  {t: '(fun x => 1 + x) = fun x => x.succ', c: PROP_GREY, lab: '', at: ''},
];
const SH = {x: 80, y: 240, s: 26, h: 76, gap: 24};
const shelfX = (() => { const xs: number[] = []; let x = SH.x; for (const c of SHELF) { xs.push(x); x += Array.from(c.t).length * SH.s * 0.6 + 44 + SH.gap; } return xs; })();
const shelfW = (i: number) => Array.from(SHELF[i].t).length * SH.s * 0.6 + 44;
const PropCard: React.FC<{x: number; y: number; t: string; c: string; w: number; h?: number; edge?: string; o?: number}> = ({x, y, t, c, w, h = SH.h, edge, o = 1}) => (
  <g opacity={o}>
    <rect x={x + 5} y={y + 9} width={w} height={h} rx={16} fill="#000" opacity={0.35} />
    <rect x={x} y={y} width={w} height={h} rx={16} fill={c} stroke={edge ?? dk(c, 0.4)} strokeWidth={edge ? 4 : 3} />
    <rect x={x + 12} y={y + 6} width={w - 24} height={6} rx={3} fill="#fff" opacity={0.22} />
    <rect x={x} y={y + h * 0.62} width={w} height={h * 0.38} rx={16} fill="#000" opacity={0.14} />
    <Tx x={x + w / 2} y={y + h / 2 + 9} s={SH.s} m c="#f4fbfa">{t}</Tx>
  </g>
);
export const S0503: React.FC = () => {
  const S = useS();
  const vib = S.ease('checked', 24);
  const g24 = leanGeom(80, 690, 26), gF = leanGeom(80, 800, 24);
  // the first card flies into the first if; the grey one into the second, and is refused
  const fly1 = S.ease('yet', 22, 10);
  const fly2 = S.ease('undec', 22, 6);
  const shake = S.on('undec', 28) ? Math.sin((S.f - S.at('undec', 28)) * 1.4) * 10 * (1 - S.lin('undec', 24, 28)) : 0;
  const refused = S.ease('cant', 10);
  const rows: IRow[] = [
    {id: 'dn', cls: 'Decidable', args: ['(n < m)'], impl: 'Nat.decLt'},
    {id: 'ds', cls: 'Decidable', args: ['(s = t)'], impl: 'String.decEq'},
    {id: 'da', cls: 'Decidable', args: ['(p ∧ q)'], impl: 'instDecidableAnd'},
    {id: 'df', cls: 'Decidable', args: ['(…)'], at: 'cant', miss: true},
  ];
  const c1 = {x: shelfX[0], y: SH.y}, t1 = {x: g24.col(9) - 22, y: g24.mid(1) - SH.h / 2};
  const c4 = {x: shelfX[3], y: SH.y}, t4 = {x: gF.col(9) - 22, y: gF.mid(1) - SH.h / 2};
  return (<>
    <H at="easy">Decidable</H>
    {/* the shelf: propositions muted, Booleans gold; vibrance lifts the muted colours (its only use) */}
    <Fx x={70} y={215} w={1780} h={140} effects={[vibrance({amount: 0.5 * vib})]}>
      <svg width={1780} height={140} viewBox="70 215 1780 140" style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('easy', 14)}}>
        {SHELF.map((c, i) => i === 0 && fly1 > 0 ? null : i === 3 && fly2 > 0 ? null : <PropCard key={i} x={shelfX[i]} y={SH.y} t={c.t} c={c.c} w={shelfW(i)} />)}
        {['true', 'false'].map((b, i) => <g key={b}>
          <rect x={1345 + i * 150 + 4} y={258 + 8} width={130} height={46} rx={23} fill="#000" opacity={0.35} />
          <rect x={1345 + i * 150} y={258} width={130} height={46} rx={23} fill={C.gold} stroke={dk(C.gold, 0.4)} strokeWidth={2.5} />
          <Tx x={1345 + i * 150 + 65} y={289} s={26} m c="#2a1c06">{b}</Tx>
        </g>)}
      </svg>
    </Fx>
    <Svg>
      <Tx x={1485} y={344} s={22} c={C.dim} o={S.ease('easy', 14, 10)}>Booleans</Tx>
      {/* which are decidable */}
      {S.on('dec') ? (() => {
        const p = S.ease('dec', 14), x0 = shelfX[0], x1 = shelfX[2] + shelfW(2);
        return <g opacity={p}>
          <path d={`M${x0},332 v10 H${x1} v-10`} fill="none" stroke={C.teal} strokeWidth={3} />
          <Tx x={(x0 + x1) / 2} y={372} s={24} c={C.teal}>decidable</Tx>
        </g>;
      })() : null}
      {SHELF.slice(0, 3).map((c, i) => S.on(c.at) ? <Tx key={i} x={shelfX[i] + shelfW(i) / 2} y={404} s={22} c={C.dim} o={S.ease(c.at, 12)}>{c.lab}</Tx> : null)}
      {S.on('notall') ? <g opacity={S.ease('notall', 14)}>
        <path d={`M${shelfX[3]},332 v10 H${shelfX[3] + shelfW(3)} v-10`} fill="none" stroke={C.red} strokeWidth={3} />
        <Tx x={shelfX[3] + shelfW(3) / 2} y={372} s={24} c={C.red}>not decidable</Tx>
      </g> : null}
      {/* a decision procedure: evidence either way */}
      {S.on('either') ? (() => {
        const p = S.ease('either', 14), run = S.lin('either', 24, 12);
        const dot = run < 0.5 ? {x: lerp(212, 330, run * 2), y: 486} : {x: lerp(610, 660, (run - 0.5) * 2), y: lerp(486, 455, (run - 0.5) * 2)};
        return <g opacity={p}>
          <PropCard x={80} y={458} t="2 < 4" c={mix(PROP_MUTED, C.teal, vib)} w={shelfW(0)} h={56} />
          <path d="M212,486 H322" stroke={C.slate} strokeWidth={4} /><polygon points="334,486 320,478 320,494" fill={C.slate} />
          <rect x={340} y={446} width={270} height={80} rx={14} fill="#232833" stroke={C.slate} strokeWidth={2.5} />
          <Tx x={475} y={480} s={22} c={C.text}>decision</Tx><Tx x={475} y={508} s={22} c={C.text}>procedure</Tx>
          <path d="M610,470 L660,452" stroke={C.green} strokeWidth={4} /><path d="M610,502 L660,520" stroke={C.red} strokeWidth={4} />
          <rect x={668} y={430} width={250} height={44} rx={22} fill={rgba(C.green, 0.15)} stroke={C.green} strokeWidth={2.5} />
          <Tx x={793} y={460} s={22} c={C.green}>evidence it's true</Tx>
          <rect x={668} y={498} width={250} height={44} rx={22} fill={rgba(C.red, 0.12)} stroke={C.red} strokeWidth={2.5} />
          <Tx x={793} y={528} s={22} c={C.red}>evidence it's false</Tx>
          {run > 0 && run < 1 ? <circle cx={dot.x} cy={dot.y} r={9} fill={C.gold} /> : null}
        </g>;
      })() : null}
    </Svg>
    <LeanCard x={80} y={580} s={26} w={cardW([CHECK24], 26)} lines={[CHECK24]} at="two" />
    <Info x={80 + cardW([CHECK24], 26) + 20} y={580} w={260} s={26} lines={[CHECK24_REPLY]} at="two" d={10} />
    <LeanCard x={80} y={690} s={26} w={cardW([IF24], 26)} lines={[IF24]} at="ifw" />
    <Info x={80 + cardW([IF24], 26) + 20} y={690} w={170} s={26} lines={[OUT_1]} at="one" />
    <LeanCard x={80} y={800} s={24} w={cardW([IF_FUN], 24)} lines={[IF_FUN]} at="undec" />
    <Svg>
      {/* the condition card's ride into the if's slot */}
      {fly1 > 0 ? (() => {
        const x = lerp(c1.x, t1.x, fly1), y = lerp(c1.y, t1.y, fly1) - Math.sin(fly1 * Math.PI) * 60;
        const land = S.ease('yet', 10, 32);
        return <g>
          <PropCard x={x} y={y} t="2 < 4" c={mix(PROP_MUTED, C.teal, vib)} w={shelfW(0)} o={1 - land} />
          {land > 0 ? <rect x={g24.col(9) - 8} y={g24.line(1) - 4} width={5 * g24.cw + 16} height={g24.lh + 6} rx={10} fill="none" stroke={C.teal} strokeWidth={3} opacity={land} /> : null}
        </g>;
      })() : null}
      {fly2 > 0 ? (() => {
        const x = lerp(c4.x, t4.x, fly2) + shake, y = lerp(c4.y, t4.y, fly2) - Math.sin(fly2 * Math.PI) * 40;
        return <g>
          <PropCard x={x} y={y} t={SHELF[3].t} c={PROP_GREY} w={shelfW(3)} edge={refused > 0 ? mix(dk(PROP_GREY, 0.4), C.red, refused) : undefined} o={1 - S.ease('cant', 16, 16)} />
          {refused > 0 ? <rect x={gF.col(9) - 6} y={gF.line(1) - 4} width={39 * gF.cw + 12} height={gF.lh + 6} rx={10} fill="none" stroke={C.red} strokeWidth={3} strokeDasharray="8 6" opacity={refused} /> : null}
        </g>;
      })() : null}
    </Svg>
    <InstanceTable x={1220} y={440} w={640} s={22} rows={rows} at="inst" tag={null} />
    {S.on('inst') ? <Cap x={1220} y={398} s={24} c={C.dim} o={S.ease('inst', 12)}>each instance holds its procedure</Cap> : null}
    <Nope x={1220} y={680} w={640} s={20} msg={DEC_FUN_MSG} at="cant" d={14} />
    {S.on('cant', 24) ? <Illus x={1220} y={800} t="output trimmed" o={S.ease('cant', 12, 24)} /> : null}
    {S.on('comp') ? <Cap x={80} y={900} w={1100} s={26} c={C.dim} o={S.ease('comp', 14) * (1 - S.ease('undec', 10))}>if every proposition were decidable, running a procedure could prove anything true</Cap> : null}
  </>);
};

// ------------------------------------------------------------------ S0504 Less than, for Pos (pause; lut)
const OP_ROWS = [
  {e: 'x < y', d: 'LT.lt x y', c: 'LT', col: '#58c2b4', at: 0},
  {e: 'x ≤ y', d: 'LE.le x y', c: 'LE', col: '#6aa9ff', at: 10},
  {e: 'x > y', d: 'GT.gt x y, that is y < x', c: 'LT', col: '#e8894a', at: 20},
  {e: 'x ≥ y', d: 'GE.ge x y, that is y ≤ x', c: 'LE', col: '#d65fa0', at: 30},
];
const hex3 = (h: string) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
/** A 17-point .cube that pulls the > row's orange onto the < row's teal and the ≥ row's pink onto the ≤ row's blue, by p. */
const flipLut = (p: number) => {
  const N = 17, src = [hex3(OP_ROWS[2].col), hex3(OP_ROWS[3].col)], dst = [hex3(OP_ROWS[0].col), hex3(OP_ROWS[1].col)];
  const rows: string[] = ['TITLE "flip"', `LUT_3D_SIZE ${N}`];
  for (let b = 0; b < N; b++) for (let g = 0; g < N; g++) for (let r = 0; r < N; r++) {
    const v = [r / (N - 1), g / (N - 1), b / (N - 1)];
    const o = [...v];
    for (let k = 0; k < 2; k++) {
      const d2 = (v[0] - src[k][0]) ** 2 + (v[1] - src[k][1]) ** 2 + (v[2] - src[k][2]) ** 2;
      const w = p * Math.exp(-d2 / (2 * 0.16 * 0.16));
      for (let j = 0; j < 3; j++) o[j] += w * (dst[k][j] - src[k][j]);
    }
    rows.push(o.map(x => Math.max(0, Math.min(1, x)).toFixed(4)).join(' '));
  }
  return rows.join('\n');
};
const OT = {x: 80, y: 236, rh: 64, hh: 48, cols: [170, 480, 150]};
const OpTable: React.FC<{p: (i: number) => number; head: number}> = ({p, head}) => {
  const W = OT.cols.reduce((a, b) => a + b, 0) + 30;
  const cx = [OT.x + 30, OT.x + 30 + OT.cols[0], OT.x + 30 + OT.cols[0] + OT.cols[1]];
  return <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
    <g opacity={head}>
      {['Expression', 'Desugaring', 'Class'].map((h, i) => <Tx key={h} x={cx[i]} y={OT.y + 32} s={22} a="start" c={C.dim}>{h}</Tx>)}
      <line x1={OT.x} y1={OT.y + OT.hh} x2={OT.x + W} y2={OT.y + OT.hh} stroke={C.line} strokeWidth={2} />
    </g>
    {OP_ROWS.map((r, i) => {
      const k = p(i);
      if (k <= 0) return null;
      const y = OT.y + OT.hh + 8 + i * OT.rh;
      return <g key={i} opacity={Math.min(1, k * 1.4)} transform={`translate(${(1 - k) * -24},0)`}>
        <rect x={OT.x} y={y} width={W} height={OT.rh - 10} rx={10} fill="#1d2129" />
        <rect x={OT.x} y={y} width={12} height={OT.rh - 10} rx={4} fill={r.col} />
        <foreignObject x={cx[0]} y={y + 8} width={OT.cols[0]} height={44}><div style={{fontFamily: MONO, fontSize: 28, fontWeight: 600, color: C.text, whiteSpace: 'pre'}}>{paintLean(r.e, 'e' + i)}</div></foreignObject>
        <foreignObject x={cx[1]} y={y + 10} width={OT.cols[1]} height={44}><div style={{fontFamily: MONO, fontSize: 25, fontWeight: 500, color: C.text, whiteSpace: 'pre'}}>{paintLean(r.d, 'd' + i)}</div></foreignObject>
        <rect x={cx[2]} y={y + 8} width={86} height={OT.rh - 26} rx={8} fill={r.col} />
        <Tx x={cx[2] + 43} y={y + 37} s={26} m c="#14161b">{r.c}</Tx>
      </g>;
    })}
  </svg>;
};
/** The condition as a closed box: its lid names the proposition and its class; the unfolded comparison is faint inside. */
export const Lid: React.FC<{x: number; y: number; w: number; top: string; cls: string; inside: string; open?: number; edge?: number; o?: number; bump?: number}> = ({x, y, w, top, cls, inside, open = 0, edge = 0, o = 1, bump = 0}) => {
  const bh = 150, lh = 52;
  const ang = -open * 4, lift = -open * 54;
  const ec = mix(C.slate, C.red, edge);
  return <g opacity={o}>
    {/* body */}
    <rect x={x + 7} y={y + lh + 12} width={w} height={bh} rx={10} fill="#000" opacity={0.35} />
    <rect x={x} y={y + lh} width={w} height={bh} rx={10} fill="#262b35" stroke={C.slate} strokeWidth={3} />
    <rect x={x + 16} y={y + lh + 26} width={w - 32} height={bh - 48} rx={8} fill="#171a20" />
    <Tx x={x + w / 2} y={y + lh + bh / 2 + 12} s={32} m c={C.teal} o={0.26 + 0.74 * open}>{inside}</Tx>
    {/* the seam: rose when the lid and the inside don't match */}
    {edge > 0 ? <line x1={x - 4} y1={y + lh} x2={x + w + 4} y2={y + lh} stroke={C.red} strokeWidth={6} opacity={edge} /> : null}
    {/* lid, hinged at the back left */}
    <g transform={`translate(0,${lift + bump}) rotate(${ang} ${x + w / 2} ${y + lh / 2})`}>
      <rect x={x - 12} y={y} width={w + 24} height={lh} rx={10} fill={mix('#3a4150', '#4a5366', 0.3)} stroke={ec} strokeWidth={3} />
      <rect x={x} y={y + 6} width={w} height={6} rx={3} fill="#fff" opacity={0.18} />
      <Tx x={x + 28} y={y + 36} s={28} m a="start" c={C.text}>{top}</Tx>
      <rect x={x + w - 150} y={y + 9} width={140} height={34} rx={17} fill={rgba(C.violet, 0.2)} stroke={C.violet} strokeWidth={2} />
      <Tx x={x + w - 80} y={y + 34} s={22} m c={C.violet}>{cls}</Tx>
    </g>
  </g>;
};
export const S0504: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const grade = S.ease('flip', 30, 6);
  const q = Math.round(grade * 24) / 24;
  const content = useMemo(() => flipLut(q), [q]);
  const IL = LTLE_POS.split('\n');
  const gI = leanGeom(980, 236, 26);
  const rows: IRow[] = [
    {id: 'dn', cls: 'Decidable', args: ['(n < m)'], impl: 'Nat.decLt'},
    {id: 'lt', cls: 'LT', args: ['Pos'], impl: 'x.toNat < y.toNat', at: 'def'},
    {id: 'le', cls: 'LE', args: ['Pos'], impl: 'x.toNat ≤ y.toNat', at: S.at('def', 12)},
  ];
  const TB = {x: 980, y: 752, s: 22};
  const ig = instGeom({x: TB.x, y: TB.y, s: TB.s, rows}, S as any);
  // the lookup marker: from the table to the lid, a tap, and back without opening it
  const L0 = S.at('look');
  const LID = {x: 200, y: 700, w: 600};
  const from = {x: TB.x - 14, y: ig.rowMid('dn')}, to = {x: LID.x + LID.w - 60, y: LID.y - 14};
  const go = interpolate(S.f, [L0, L0 + 20, L0 + 30, L0 + 52], [0, 1, 1, 0], CL);
  const mk = {x: lerp(from.x, to.x, smooth(go)), y: lerp(from.y, to.y, smooth(go)) - Math.sin(go * Math.PI) * 70};
  const bump = interpolate(S.f, [L0 + 20, L0 + 23, L0 + 28], [0, 5, 0], CL);
  const lidIn = S.sp('look', -6, {damping: 16});
  return (<>
    <H at="cls">Less than, for Pos</H>
    <div style={{opacity: dim}}>
      {/* the operator table; lut grades the > and ≥ rows onto the < and ≤ rows' colours (its only use) */}
      <Fx x={70} y={226} w={840} h={340} effects={[lut({content})]}>
        <div style={{position: 'absolute', left: -70, top: -226}}>
          <OpTable head={S.ease('cls', 12)} p={i => S.ease('cls', 14, 8 + OP_ROWS[i].at)} />
        </div>
      </Fx>
      {S.on('flip') ? <Cap x={80} y={572} s={24} c={C.dim} o={S.ease('flip', 14, 20)}>&gt; and ≥ flip the arguments: the same two classes</Cap> : null}
      <LeanCard x={980} y={236} s={26} w={cardW(IL, 26)} lines={IL.map((t, i) => ({t, at: S.at('def', i < 3 ? 0 : 12)}))} at="def"
        marks={[{at: 'exy', line: 2, a: 18, b: 33, c: C.gold}, {at: 'exy', line: 5, a: 18, b: 33, c: C.gold}]} />
      <LeanCard x={980} y={476} s={26} w={cardW([IF_POS], 26)} lines={[IF_POS]} at="q" />
    </div>
    <Question at="q" x={80} y={640} w={860}>What does Lean say?</Question>
    <Ring x={1720} y={690} />
    <Nope x={980} y={576} w={860} s={24} msg={DEC35_MSG} at="err" d={10} />
    {S.on('err', 20) ? <Illus x={1640} y={704} t="output trimmed" o={S.ease('err', 12, 20)} /> : null}
    <div style={{opacity: dim}}>
      <InstanceTable x={TB.x} y={TB.y} s={TB.s} w={600} rows={rows} at="def" tag={null} />
    </div>
    {S.on('look', -6) ? <Svg>
      <g transform={`translate(0,${(1 - lidIn) * 30})`} opacity={Math.min(1, lidIn * 1.4)}>
        <Lid x={LID.x} y={LID.y} w={LID.w} top="3 < 5" cls="LT Pos" inside="3.toNat < 5.toNat" bump={bump} />
      </g>
      {go > 0 ? <g>
        <circle cx={mk.x} cy={mk.y} r={14} fill={C.gold} stroke={dk(C.gold, 0.4)} strokeWidth={3} />
        <circle cx={mk.x - 4} cy={mk.y - 4} r={4} fill="#fff" opacity={0.6} />
      </g> : null}
    </Svg> : null}
    {S.on('look', 50) ? <Cap x={LID.x} y={930} s={26} c={C.dim} o={S.ease('look', 12, 50)}>the search doesn't open it</Cap> : null}
    {S.on('never') ? <Cap x={LID.x + 360} y={930} s={26} c={C.teal} o={S.ease('never', 12)}>the Nat comparison stays inside</Cap> : null}
  </>);
};

// ------------------------------------------------------------------ S0505 Infer-instance lifts the lid
export const S0505: React.FC = () => {
  const S = useS();
  const DL = DEC_INSTS.split('\n');
  const BAD2 = DEC_BAD.split('\n')[1];
  const g = leanGeom(80, 230, 24);
  const open = S.ease('points', 20, 28);
  const pair = S.ease('pair', 14, 6);
  const rows: IRow[] = [
    {id: 'n1', cls: 'Decidable', args: ['(n < m)', 'Nat'], impl: 'Nat.decLt'},
    {id: 'n2', cls: 'Decidable', args: ['(n ≤ m)', 'Nat'], impl: 'Nat.decLe'},
    {id: 'p1', cls: 'Decidable', args: ['(x < y)', 'Pos'], impl: 'inferInstance', at: S.at('nats', 24)},
    {id: 'p2', cls: 'Decidable', args: ['(x ≤ y)', 'Pos'], impl: 'inferInstance', at: S.at('nats', 40)},
  ];
  const EV = [IF_POS, IF_POS_LE];
  const LM = LESS_MORE.split('\n');
  const LID = {x: 160, y: 520, w: 600};
  return (<>
    <H at="bridge">Infer-instance</H>
    <LeanCard x={80} y={230} s={24} w={cardW([...DL, BAD2], 24)} lines={[DL[0], DL[1], DL[2], DL[3], S.on('pair') ? BAD2 : DL[4]]} at="bridge" d={4}
      marks={[{at: 'points', line: 2, a: 18, b: 48, c: C.gold, out: 'pair'}, {at: 'pair', line: 5, a: 38, b: 39, c: C.red, wave: true}]} />
    <Svg>
      {/* the annotation points inside the lid */}
      {S.on('points', 4) && !S.on('points', 40) ? (() => {
        // the annotation's proposition drops into the box, and the lid comes up
        const k = smooth(S.lin('points', 30, 4));
        const x0 = g.col(30) + 8.5 * g.cw, y0 = g.mid(2) + 8, x1 = LID.x + LID.w / 2, y1 = LID.y + 52 + 75 + 12;
        return <Tx x={lerp(x0, x1, k)} y={lerp(y0, y1, k) - Math.sin(k * Math.PI) * 40} s={lerp(24, 32, k)} m c={C.gold}>x.toNat &lt; y.toNat</Tx>;
      })() : null}
      <g opacity={S.ease('bridge', 16)}>
        <Lid x={LID.x} y={LID.y} w={LID.w} top={S.on('pair') ? 'x ≤ y' : 'x < y'} cls={S.on('pair') ? 'LE Pos' : 'LT Pos'} inside="x.toNat < y.toNat" open={open * (1 - pair)} edge={pair} />
      </g>
    </Svg>
    {S.on('nats') ? <Cap x={LID.x} y={760} s={26} c={C.teal} o={S.ease('nats', 12) * (1 - S.ease('pair', 10))}>a comparison of Nats: decidable</Cap> : null}
    {S.on('unf') ? <Cap x={LID.x} y={810} s={26} c={C.dim} o={S.ease('unf', 12)}>and Lean checks the lid matches what's inside</Cap> : null}
    {S.on('pair', 10) ? <Cap x={LID.x} y={860} s={26} c={C.red} o={S.ease('pair', 12, 10)}>≤ on the lid, &lt; inside</Cap> : null}
    <LeanCard x={890} y={230} s={22} w={cardW(EV, 22)} lines={[{t: EV[0], at: S.at('less', -24)}, {t: EV[1], at: S.at('more', -8)}]} at={S.at('less', -24)} />
    <Info x={890 + cardW(EV, 22) + 16} y={230} w={1860 - (890 + cardW(EV, 22) + 16)} s={22} lines={[{t: LM[0], at: 'less'}, {t: LM[1], at: 'more'}]} at="less" />
    <InstanceTable x={1000} y={400} w={840} s={22} rows={rows} at="bridge" tag={null}
      lookups={[{at: 'dec', to: 'n1', per: 5, hold: 30, back: true}]} />
    <Nope x={1000} y={650} w={840} s={22} msg={MISMATCH_MSG} at="mis" d={4} />
  </>);
};

// ------------------------------------------------------------------ S0506 Compare, once
export const S0506: React.FC = () => {
  const S = useS();
  // two long values, sketched; a marker makes two trips
  const A = '84193 07265 1', B = '84193 07265 4';
  const VX = 120, VY = 250, cwv = 50;
  const tr = S.at('trips');
  const trip = (k: number) => interpolate(S.f, [tr + k * 44, tr + k * 44 + 30], [0, 1], CL);
  const t1 = trip(0), t2 = trip(1);
  const mkX = (t: number) => VX + 10 + t * (A.length - 1) * cwv;
  const dialP = S.ease('java', 14), dialOut = S.ease('three', 14);
  const needle = interpolate(S.f, [S.at('neg'), S.at('neg', 16), S.at('neg', 32), S.at('neg', 48)], [0, -60, 0, 60], CL);
  const DC = {x: 1190, y: 400, r: 150};
  const PL = POS_COMP.split('\n'), OL = ORDERING.split('\n'), IL = ORD_INST.split('\n');
  // peel: one ring from each, together, until 3 is down to one
  const c4 = S.at('c4', 14);
  const peel = interpolate(S.f, [c4, c4 + 14, c4 + 22, c4 + 36], [0, 1, 1, 2], CL);
  const ltP = S.ease('c4', 12, 46);
  const CP = COMPARES.split('\n'), OO = ORD_OUT.split('\n');
  return (<>
    <H at="two">Compare, once</H>
    {/* the sketch: two long values side by side */}
    <Svg style={{opacity: S.ease('two', 14)}}>
      {[A, B].map((v, r) => <g key={r}>
        {Array.from(v).map((ch, i) => ch === ' ' ? null : <g key={i}>
          <rect x={VX + i * cwv - 20} y={VY + r * 70 - 6} width={42} height={52} rx={8} fill="#1d2129" stroke={C.line} strokeWidth={2} />
          <Tx x={VX + i * cwv + 1} y={VY + r * 70 + 30} s={28} m c={i === A.length - 1 ? C.text : C.slate}>{ch}</Tx>
        </g>)}
      </g>)}
      {[t1 > 0 && t2 <= 0 ? t1 : 0, t2].map((t, k) => t > 0 && t < 1 ? <rect key={k} x={mkX(t) - 30} y={VY - 14} width={20} height={132} rx={6} fill={C.gold} opacity={0.75} /> : null)}
      {S.on('trips') ? <Tx x={VX + A.length * cwv + 20} y={VY + 30} s={26} a="start" c={C.gold} o={S.ease('trips', 10)}>less?</Tx> : null}
      {S.on('trips', 44) ? <Tx x={VX + A.length * cwv + 20} y={VY + 100} s={26} a="start" c={C.gold} o={S.ease('trips', 10, 44)}>equal?</Tx> : null}
      {S.on('trips', 30) ? <Tx x={VX + 300} y={VY + 168} s={24} c={C.dim} o={S.ease('trips', 10, 30)}>{S.on('trips', 74) ? 'two trips' : 'one trip'}</Tx> : null}
    </Svg>
    <Illus x={VX - 20} y={VY + 190} t="sketch" o={S.ease('two', 14)} />
    {/* the integer dial, then three labels */}
    {dialP > 0 ? <Svg style={{opacity: dialP}}>
      <path d={`M${DC.x - DC.r},${DC.y} A${DC.r},${DC.r} 0 0 1 ${DC.x + DC.r},${DC.y}`} fill="#1d2129" stroke={C.slate} strokeWidth={3} />
      {[-1, 0, 1].map((n, i) => {
        const a = (-90 + n * 60) * Math.PI / 180;
        const lx = DC.x + Math.cos(a) * (DC.r + 34), ly = DC.y + Math.sin(a) * (DC.r + 34) + 10;
        return <g key={n}>
          <line x1={DC.x + Math.cos(a) * (DC.r - 20)} y1={DC.y + Math.sin(a) * (DC.r - 20)} x2={DC.x + Math.cos(a) * DC.r} y2={DC.y + Math.sin(a) * DC.r} stroke={C.slate} strokeWidth={4} />
          <Tx x={lx} y={ly} s={30} m c={C.slate} o={1 - dialOut}>{String(n)}</Tx>
          <g opacity={dialOut}>
            <rect x={lx - 36} y={ly - 32} width={72} height={44} rx={22} fill={rgba(C.violet, 0.2)} stroke={C.violet} strokeWidth={2.5} />
            <Tx x={lx} y={ly - 1} s={28} m c={C.violet}>{['lt', 'eq', 'gt'][i]}</Tx>
          </g>
        </g>;
      })}
      <g transform={`rotate(${needle * (1 - dialOut)} ${DC.x} ${DC.y})`} opacity={1 - dialOut * 0.7}>
        <line x1={DC.x} y1={DC.y} x2={DC.x} y2={DC.y - DC.r + 30} stroke={mix(C.slate, C.violet, dialOut)} strokeWidth={6} strokeLinecap="round" />
      </g>
      <circle cx={DC.x} cy={DC.y} r={12} fill={mix(C.slate, C.violet, dialOut)} />
      <Tx x={DC.x} y={DC.y + 44} s={24} c={C.dim} o={1 - dialOut}>compareTo</Tx>
    </Svg> : null}
    {S.on('java') ? <Illus x={DC.x - 60} y={DC.y + 62} t="sketch" o={dialP * (1 - dialOut)} /> : null}
    <LeanCard x={1440} y={236} s={24} w={cardW(OL, 24)} lines={OL} at="three" d={6} />
    <LeanCard x={80} y={500} s={26} w={cardW(PL, 26)} lines={PL.map((t, i) => ({t, at: S.at('ord', 10 + i * 6)}))} at="ord" d={10}
      hl={[{at: 'c1', a: 2, b: 2, c: C.violet}, {at: 'c2', a: 3, b: 3, c: C.violet}, {at: 'c3', a: 4, b: 4, c: C.violet}, {at: 'c4', a: 5, b: 5, c: C.violet}, {at: 'r1', a: 3, b: 3, c: C.violet}, {at: 'r2', a: 2, b: 2, c: C.violet}, {at: 'r3', a: 4, b: 4, c: C.violet}]} />
    <LeanCard x={80} y={740} s={26} w={cardW(IL, 26)} lines={IL} at="ord" />
    {/* compare 3 5 as rings: peeled together until one runs out */}
    {S.on('c4') ? <Svg style={{opacity: S.ease('c4', 14)}}>
      <Tx x={1380} y={500} s={28} m c={C.text}>compare 3 5</Tx>
      <PosRings cx={1200} cy={640} n={3} r0={30} gap={20} show={2 - peel} />
      <PosRings cx={1560} cy={640} n={5} r0={30} gap={20} show={4 - peel} />
      {ltP > 0 ? <g opacity={ltP}>
        <rect x={1340} y={612} width={80} height={48} rx={24} fill={rgba(C.violet, 0.2)} stroke={C.violet} strokeWidth={2.5} />
        <Tx x={1380} y={645} s={28} m c={C.violet}>lt</Tx>
        <Tx x={1380} y={790} s={24} c={C.dim}>one trip</Tx>
      </g> : null}
    </Svg> : null}
    <LeanCard x={1000} y={830} s={24} w={cardW(CP, 24)} lines={[{t: CP[0], at: 'r1'}, {t: CP[1], at: 'r2'}, {t: CP[2], at: 'r3'}]} at="r1" />
    <Info x={1000 + cardW(CP, 24) + 16} y={830} w={250} s={24} lines={[{t: OO[0], at: S.at('r1', 10)}, {t: OO[1], at: S.at('r2', 10)}, {t: OO[2], at: S.at('r3', 10)}]} at="r1" d={10} />
    {S.on('r1') ? <Illus x={1000 + cardW(CP, 24) + 16 + 266} y={840} t="for example" o={S.ease('r1', 12)} /> : null}
  </>);
};
