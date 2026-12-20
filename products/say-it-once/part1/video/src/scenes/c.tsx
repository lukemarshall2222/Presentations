// A pipeline (linearGradient), an operator of your own (brackets dropping in), the power pause, and the pipeline at full
// length (Rapier ray cast through four gates, drawn with three.js).
import React from 'react';
import R from '@dimforge/rapier3d-compat';
import {linearGradient} from '@remotion/effects/linear-gradient';
import {C, FONT, MONO, H, Svg, useS, rgba, Ring} from '../kit';
import {LeanCard, Info, Nope, leanGeom, paintLean} from '../lean';
import {Fx, Illus, Lab, Question, useGapDim} from '../motifs';
import {codeW, codeH, cl01, lerp, smooth, mix} from '../world';
import {Stage, project, useBaked, V3} from '../gallery';
import {FT_ANDTHEN, FT_ANDTHEN_BR, FT_EVAL1, FT_OUT1, INFIX_DECL, NOASSOC, NOASSOC_MSG, GROUP_PLUS, GROUP_POW, GROUP_LT, POW1, POW2, POW_OUT1, POW_OUT2,
  FTFS_INFIX, FTFS_EVAL5, FTFS_EVAL7, FTFS_OUT5, FTFS_OUT7} from '../code';

// ------------------------------------------------------------------ S0205 A pipeline (linearGradient)
const PA = FT_ANDTHEN.split('\n'), PB = FT_ANDTHEN_BR.split('\n');
// each line of the bracketed version as segments: text, column before, column after, and whether it is new
const SEGS: {line: number; t: string; a: number; b: number; nw?: boolean}[] = [
  {line: 2, t: 'andThen xs[0]? ', a: 2, b: 2}, {line: 2, t: '(', a: 17, b: 17, nw: true}, {line: 2, t: 'fun first =>', a: 17, b: 18},
  {line: 3, t: 'andThen xs[2]? ', a: 2, b: 4}, {line: 3, t: '(', a: 17, b: 19, nw: true}, {line: 3, t: 'fun third =>', a: 17, b: 20},
  {line: 4, t: 'some (', a: 2, b: 6}, {line: 4, t: 'first', a: 8, b: 12}, {line: 4, t: ', ', a: 13, b: 17}, {line: 4, t: 'third', a: 15, b: 19}, {line: 4, t: ')', a: 20, b: 24}, {line: 4, t: ')))', a: 21, b: 25, nw: true},
];
const PC = {x: 100, y: 260, s: 40};
export const S0205: React.FC = () => {
  const S = useS();
  const g = leanGeom(PC.x, PC.y, PC.s);
  const W = codeW(PA, PC.s), Hh = codeH(4, PC.s);
  const re = S.on('back') ? smooth(S.lin('back', 24)) : 0;
  const ty = (i: number) => S.at('reads', 4 + i * 5);
  const lineIn = (n: number) => (S.on(ty(n - 1)) ? S.ease(ty(n - 1), 10) : 0);
  const hl = (n: number) => { const k = ['l1', 'l2', 'l3'][n - 2]; const nx = ['l2', 'l3', 'nobr'][n - 2]; return S.on(k) ? S.ease(k, 8) * (1 - S.lin(nx, 8)) : 0; };
  // the gradient runs down the stepped lines; the front is the bottom edge of what is filled so far
  const flow = S.on('flow') ? smooth(S.lin('flow', 54)) : 0;
  const top = g.line(2), bot = g.line(5), front = lerp(top, bot, flow);
  const rects = [[2, 2, 31], [3, 4, 33], [4, 6, 26]].map(([n, a, b]) => ({x0: g.col(a) - 8, x1: g.col(b) + 8, y0: g.line(n), y1: g.line(n + 1)}));
  const FX = {x: g.col(1), y: top, w: g.col(34) - g.col(1), h: bot - top};
  const clip = rects.filter(r => front > r.y0).map(r => { const yb = Math.min(front, r.y1); return `M${r.x0 - FX.x},${r.y0 - FX.y} H${r.x1 - FX.x} V${yb - FX.y} H${r.x0 - FX.x} Z`; }).join(' ');
  const nameGlow = cl01((front - g.line(4) - 10) / 20);
  const nb = S.on('nobr') ? S.ease('nobr', 10) * (1 - S.lin('back', 8)) : 0;
  return (<>
    <H at="reads">A pipeline</H>
    <div style={{position: 'absolute', left: PC.x, top: PC.y, width: W, height: Hh, boxSizing: 'border-box', borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', opacity: S.ease('reads', 10)}} />
    {[2, 3, 4].map(n => hl(n) > 0 ? <div key={n} style={{position: 'absolute', left: PC.x + 2, top: g.line(n), width: W - 4, height: g.lh, background: rgba(C.gold, 0.12 * hl(n)), boxShadow: `inset 5px 0 0 ${rgba(C.gold, hl(n))}`}} /> : null)}
    {/* the gradient, behind the text, clipped to the stepped lines filled so far */}
    {flow > 0 && clip ? (
      <div style={{position: 'absolute', left: FX.x, top: FX.y, width: FX.w, height: FX.h, clipPath: `path('${clip}')`}}>
        <Fx x={0} y={0} w={FX.w} h={FX.h} effects={[linearGradient({start: [0.05, 0], end: [0.75, 1], startColor: 'rgba(106,169,255,0.42)', endColor: 'rgba(255,191,94,0.42)'})]}><div /></Fx>
      </div>
    ) : null}
    <div style={{position: 'absolute', left: 0, top: 0, fontFamily: MONO, fontSize: PC.s, lineHeight: `${g.lh}px`, whiteSpace: 'pre'}}>
      <div style={{position: 'absolute', left: g.col(0), top: g.line(1), opacity: lineIn(1)}}>{paintLean(PA[0], 'l1')}</div>
      {SEGS.map((sg, i) => {
        const o = sg.nw ? re : lineIn(sg.line);
        if (o <= 0) return null;
        const glow = (sg.t === 'first' || sg.t === 'third') ? nameGlow : 0;
        return <div key={i} style={{position: 'absolute', left: g.col(lerp(sg.a, sg.b, re)), top: g.line(sg.line) - (sg.nw ? (1 - re) * 30 : 0), opacity: o,
          textShadow: glow > 0 ? `0 0 ${16 * glow}px ${rgba('#ffffff', 0.9 * glow)}` : undefined, color: glow > 0 ? mix(C.text, '#ffffff', glow) : undefined, fontWeight: glow > 0.5 ? 700 : undefined}}>{paintLean(sg.t, `sg${i}`)}</div>;
      })}
    </div>
    {nb > 0 ? <Svg>{[2, 3].map(n => <line key={n} x1={g.col(17)} x2={g.col(29)} y1={g.under(n) + 4} y2={g.under(n) + 4} stroke={C.slate} strokeWidth={3} strokeDasharray="8 6" opacity={nb} />)}</Svg> : null}
    {nb > 0 ? <Lab x={g.col(17)} y={PC.y + Hh + 20} s={30} c={C.slate} o={nb}>the last argument: no brackets needed</Lab> : null}
    {re > 0 ? <Lab x={PC.x} y={PC.y + Hh + 20} s={30} c={C.dim} o={re * (1 - S.lin('flow', 10)) }>brackets back, each body indented</Lab> : null}
    {flow > 0 ? <Lab x={PC.x} y={PC.y + Hh + 20} s={32} c={C.text} o={S.ease('flow', 12)}>each value flows into the next step</Lab> : null}
    <LeanCard x={100} y={700} w={codeW([FT_EVAL1], 30)} s={30} at="back" d={10} lines={[FT_EVAL1]} />
    <Info x={760} y={700} w={420} s={30} at="back" d={18} lines={[FT_OUT1]} />
    <Illus x={100} y={658} t="for example" o={S.ease('back', 10, 10)} />
  </>);
};

// ------------------------------------------------------------------ S0206 An operator of your own
/** A line of mono text whose new characters (brackets) drop in pair by pair; old characters slide aside to make room.
    final: the end text; isNew[i]: char i is new; pairs: groups of new indices, dropping in order from frame starts[k]. */
const BracketRow: React.FC<{x: number; y: number; s: number; base: string; final: string; pairs: number[][]; starts: number[]; color?: string; o?: number}> = ({x, y, s, base, final, pairs, starts, color = C.text, o = 1}) => {
  const S = useS();
  const cw = s * 0.6;
  const isNew = Array.from(final).map((_, i) => pairs.some(p => p.includes(i)));
  // base char k sits at final index map[k]; before any bracket lands, at its base index
  const map: number[] = []; Array.from(final).forEach((_, i) => { if (!isNew[i]) map.push(i); });
  const landed = (k: number) => (S.f >= starts[k] ? smooth((S.f - starts[k]) / 10) : 0);
  const shift = (fi: number) => pairs.reduce((acc, p, k) => acc + p.filter(j => j < fi).length * landed(k), 0);
  return (
    <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: s, fontWeight: 700, whiteSpace: 'pre', opacity: o}}>
      {Array.from(base).map((ch, k) => <span key={k} style={{position: 'absolute', left: (k + shift(map[k])) * cw - 0, top: 0, color}}>{ch}</span>)}
      {pairs.map((p, k) => p.map(j => {
        const l = landed(k);
        if (S.f < starts[k] - 2) return null;
        const pos = j - p.filter(q => q > j).length * 0 - pairs.slice(k + 1).reduce((a, pp) => a + pp.filter(q => q < j).length, 0) * 0;
        // where this bracket sits now: its final index minus the brackets (of later pairs) to its left not yet landed
        const later = pairs.slice(k + 1).reduce((a, pp, kk) => a + pp.filter(q => q < j).length * (1 - landed(k + 1 + kk)), 0);
        void pos;
        return <span key={`${k}${j}`} style={{position: 'absolute', left: (j - later) * cw, top: -(1 - l) * 70, color: C.gold, opacity: Math.min(1, l * 2 + 0.2)}}>{final[j]}</span>;
      }))}
    </div>
  );
};
const DC = {x: 100, y: 230, s: 44};
export const S0206: React.FC = () => {
  const S = useS();
  const g = leanGeom(DC.x, DC.y, DC.s);
  const W = codeW([INFIX_DECL], DC.s);
  const Hd = codeH(1, DC.s);
  const lab = (k: string, a: number, b: number, t: string, row: number) => {
    if (!S.on(k)) return null;
    const p = S.ease(k, 10), cx = (g.col(a) + g.col(b)) / 2, y = DC.y + Hd + 12 + row * 52;
    return <React.Fragment key={k}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: p}}><line x1={g.col(a) + 4} x2={g.col(b) - 4} y1={g.under(1) + 6} y2={g.under(1) + 6} stroke={C.blue} strokeWidth={4} strokeLinecap="round" />
        <line x1={cx} x2={cx} y1={g.under(1) + 8} y2={y + 4} stroke={rgba(C.blue, 0.6)} strokeWidth={2} /></svg>
      <Lab x={cx - 150} w={300} center y={y} s={26} c={C.blue} o={p}>{t}</Lab>
    </React.Fragment>;
  };
  const RX = 100, rowS = 44;
  const r1 = S.at('left', 6), r2 = S.at('right', 6);
  const lt = S.on('neither') ? S.ease('neither', 10) : 0;
  const rose = S.on('neither', 34) ? S.ease('neither', 10, 34) : 0;
  const hover = (k: number) => Math.sin((S.f - S.at('neither')) / 6 + k) * 8;
  const sc = S.on('high') ? S.ease('high', 20) : 0;
  const sy = (v: number) => 900 - (v - 45) * 16;
  const wait = S.on('waits') ? S.ease('waits', 12) : 0;
  return (<>
    <H at="op">An operator of your own</H>
    <LeanCard x={DC.x} y={DC.y} w={W} s={DC.s} at="op" d={4} lines={[INFIX_DECL]} marks={[{at: 'arr', line: 1, a: 18, b: 20, c: C.slate}]} />
    {lab('l', 0, 6, 'left-associative', 0)}{lab('num', 7, 9, 'precedence', 1)}{lab('sym', 10, 17, 'the symbol', 0)}{lab('fn', 21, 28, 'the function', 0)}
    {/* three chains: brackets pile up on the left, on the right, or not at all */}
    {S.on('left') ? <BracketRow x={RX} y={510} s={rowS} base={GROUP_PLUS} final="(((w + x) + y) + z)" pairs={[[2, 8], [1, 13], [0, 18]]} starts={[r1 + 6, r1 + 16, r1 + 26]} o={S.ease('left', 8)} /> : null}
    {S.on('right') ? <BracketRow x={RX} y={615} s={rowS} base={GROUP_POW} final="w ^ (x ^ (y ^ z))" pairs={[[9, 15], [4, 16]]} starts={[r2 + 6, r2 + 16]} o={S.ease('right', 8)} /> : null}
    {S.on('left') ? <Lab x={RX + 22 * rowS * 0.6} y={522} s={26} c={C.dim} o={S.ease('left', 10, 30)}>like plus: left-associative</Lab> : null}
    {S.on('right') ? <Lab x={RX + 22 * rowS * 0.6} y={627} s={26} c={C.dim} o={S.ease('right', 10, 24)}>power: infixr</Lab> : null}
    {lt > 0 ? <div style={{position: 'absolute', left: RX, top: 790, fontFamily: MONO, fontSize: rowS, fontWeight: 700, whiteSpace: 'pre', color: mix(C.text, C.red, rose), opacity: lt}}>
      {GROUP_LT}
      {[[0, 5, 0], [4, 9, 1]].map(([a, b, k]) => <React.Fragment key={k}>
        <span style={{position: 'absolute', left: (a - 0.6) * rowS * 0.6, top: (k ? -50 : -92) + hover(k), color: rgba(C.gold, 0.6), fontSize: rowS * 0.9}}>(</span>
        <span style={{position: 'absolute', left: (b + 0.1) * rowS * 0.6, top: (k ? -50 : -92) + hover(k + 2), color: rgba(C.gold, 0.6), fontSize: rowS * 0.9}}>)</span></React.Fragment>)}
    </div> : null}
    {S.on('neither', 34) ? <div style={{position: 'absolute', left: 0, top: 0}}><Nope x={RX + 360} y={770} w={760} s={26} at={S.at('neither', 34)} msg={[NOASSOC, NOASSOC_MSG]} /><Illus x={RX + 360 + 760 - 210} y={770 + 152} t="output trimmed" o={rose} /></div> : null}
    {S.on('left') ? <Illus x={RX} y={480} o={S.ease('left', 10)} /> : null}
    {/* the precedence scale */}
    {sc > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: sc}}>
      <Svg>
        <line x1={1520} y1={sy(45)} x2={1520} y2={sy(45) - (sy(45) - sy(75)) * sc} stroke={C.line} strokeWidth={6} strokeLinecap="round" />
        {[[70, '*'], [65, '+'], [55, '~~>']].map(([v, t]) => <g key={String(v)}>
          <line x1={1504} x2={1536} y1={sy(+v)} y2={sy(+v)} stroke={v === 55 ? C.blue : C.dim} strokeWidth={4} />
        </g>)}
        {wait > 0 ? <path d={`M1700,${sy(55) - 10} Q1760,${sy(62)} 1700,${sy(64) + 8}`} fill="none" stroke={C.blue} strokeWidth={3} opacity={wait} /> : null}
      </Svg>
      {[[70, '*'], [65, '+'], [55, '~~>']].map(([v, t]) => <div key={String(v)} style={{position: 'absolute', left: 1556, top: sy(+v) - 22, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: v === 55 ? C.blue : C.text, whiteSpace: 'pre',
        textShadow: v === 55 && wait > 0 ? `0 0 ${14 * wait}px ${rgba(C.blue, 0.8)}` : undefined}}>{String(t).padEnd(4)}<span style={{color: C.gold}}>{v}</span></div>)}
      <Lab x={1440} y={sy(75) - 54} s={26} c={C.dim}>higher goes first</Lab>
      {wait > 0 ? <Lab x={1440} y={sy(45) + 16} s={24} c={C.blue} o={wait}>waits for the arithmetic</Lab> : null}
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0207 To the power (pause)
const WorkRow: React.FC<{x: number; y: number; s: number; stages: {at: number; node: React.ReactNode}[]; o?: number}> = ({x, y, s, stages, o = 1}) => {
  const S = useS();
  let cur = -1; stages.forEach((st, i) => { if (S.f >= st.at) cur = i; });
  if (cur < 0) return null;
  const p = smooth((S.f - stages[cur].at) / 10);
  return <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: s, fontWeight: 700, whiteSpace: 'pre', opacity: o}}>
    {cur > 0 && p < 1 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - p, transform: `translateY(${-p * 20}px)`}}>{stages[cur - 1].node}</div> : null}
    <div style={{position: 'absolute', left: 0, top: 0, opacity: cur > 0 ? p : 1, transform: cur > 0 ? `translateY(${(1 - p) * 20}px)` : undefined}}>{stages[cur].node}</div>
  </div>;
};
export const S0207: React.FC = () => {
  const S = useS();
  const g = useGapDim();
  const G = (t: string) => <span style={{color: C.gold}}>{t}</span>;
  const r = S.at('right'), l = S.at('left');
  return (<>
    <div style={{opacity: g}}><H at={0}>To the power</H></div>
    <LeanCard x={100} y={280} w={codeW([POW2], 48)} s={48} lines={[POW1, {t: POW2, at: 'left'}]} />
    <Question at="q" y={760}><span>The power sign is right-associative. What is <span style={{fontFamily: MONO, color: C.gold}}>2 ^ 3 ^ 2</span>?</span></Question>
    <Ring x={1700} y={330} />
    <Info x={1000} y={280} w={360} s={40} at="ans" lines={[POW_OUT1, {t: POW_OUT2, at: S.at('left', 42)}]} />
    <WorkRow x={100} y={560} s={48} stages={[{at: r, node: <>2 ^ {G('(')}3 ^ 2{G(')')}</>}, {at: r + 18, node: <>2 ^ {G('9')}</>}, {at: r + 36, node: G('512')}]} />
    <WorkRow x={600} y={560} s={48} stages={[{at: l, node: <>{G('(')}2 ^ 3{G(')')} ^ 2</>}, {at: l + 18, node: <>{G('8')} ^ 2</>}, {at: l + 36, node: G('64')}]} />
    {S.on('right') ? <Illus x={100} y={520} t="illustration: the grouping" o={S.ease('right', 10)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0208 The pipeline, full length (Rapier ray cast)
const FLN = [INFIX_DECL, '', ...FTFS_INFIX.split('\n'), FTFS_EVAL5, FTFS_EVAL7];
const GX = [-6, -2, 2, 6], RAYY = 1.5, EMIT = -10.5, CARDX = 10.2;
const CAM: {p: V3; look: V3; fov: number} = {p: [-0.5, 4.6, 12.5], look: [0.2, 1.3, 0], fov: 33};
type Rays = {five: number; seven: number};
const bakeRays = async (): Promise<Rays> => {
  await R.init();
  const cast = (len: number) => {
    const w = new R.World({x: 0, y: -9.81, z: 0});
    GX.forEach((x, k) => {
      const present = 2 * k < len;
      if (present) {
        [-1.05, 1.05].forEach(z => w.createCollider(R.ColliderDesc.cuboid(0.15, 1.5, 0.15).setTranslation(x, 1.5, z)));
        w.createCollider(R.ColliderDesc.cuboid(0.15, 0.15, 1.2).setTranslation(x, 3.1, 0));
      } else w.createCollider(R.ColliderDesc.cuboid(0.2, 1.5, 1.2).setTranslation(x, 1.5, 0));
    });
    w.step();
    const hit = w.castRay(new R.Ray({x: EMIT, y: RAYY, z: 0}, {x: 1, y: 0, z: 0}), 40, true);
    const toi = hit ? hit.timeOfImpact : CARDX - EMIT;
    w.free();
    return EMIT + toi;
  };
  return {five: cast(5), seven: cast(7)};
};
const ST = {x: 60, y: 600, w: 1800, h: 400};
const Gate: React.FC<{x: number; wall: number; lit: number}> = ({x, wall, lit}) => (
  <group position={[x, 0, 0]}>
    {[-1.05, 1.05].map(z => <mesh key={z} position={[0, 1.5, z]} castShadow><boxGeometry args={[0.42, 3, 0.42]} /><meshStandardMaterial color="#5b7fb3" roughness={0.45} metalness={0.3} /></mesh>)}
    <mesh position={[0, 3.1, 0]} castShadow><boxGeometry args={[0.34, 0.3, 2.5]} /><meshStandardMaterial color="#6f93c7" roughness={0.45} metalness={0.3} /></mesh>
    {wall > 0 ? <mesh position={[0, 1.5 + (1 - wall) * 1.5, 0]} scale={[1, Math.max(0.001, wall), 1]} castShadow>
      <boxGeometry args={[0.4, 2.95, 1.8]} /><meshStandardMaterial color={lit > 0 ? mix('#8a93a6', C.red, lit) : '#8a93a6'} emissive={C.red} emissiveIntensity={0.5 * lit} roughness={0.7} />
    </mesh> : null}
    <mesh position={[0, 0.02, 0]} receiveShadow><boxGeometry args={[0.8, 0.04, 2.8]} /><meshStandardMaterial color="#2a303b" /></mesh>
  </group>
);
export const S0208: React.FC = () => {
  const S = useS();
  const rays = useBaked('s0208-rays', bakeRays);
  const g = leanGeom(100, 220, 22);
  if (!rays) return null;
  const r1 = S.on('run') ? cl01((S.f - S.at('run', 6)) / 34) : 0;
  const r1o = S.on('seven') ? 1 - S.ease('seven', 10) : 1;
  const open = S.on('seven', 6) ? smooth(S.lin('seven', 16, 6)) : 0;
  const r2 = S.on('seven', 24) ? cl01((S.f - S.at('seven', 24)) / 40) : 0;
  const tip1 = lerp(EMIT, rays.five, smooth(r1)), tip2 = lerp(EMIT, rays.seven, smooth(r2));
  const hit1 = r1 >= 1 ? 1 : 0;
  const wallLit = hit1 * (S.on('run', 40) ? S.ease('run', 8, 40) : 0) * (1 - open);
  const done2 = r2 >= 1 ? S.ease('seven', 10, 64) : 0;
  const pr = (pt: V3) => { const [x, y] = project(pt, CAM.p, CAM.look, CAM.fov, ST.w, ST.h); return [ST.x + x, ST.y + y]; };
  const card = pr([CARDX + 0.4, RAYY, 0]);
  const stack = S.on('five') ? S.ease('five', 14) : 0;
  const Ray: React.FC<{tip: number; o: number}> = ({tip, o}) => {
    const len = tip - EMIT;
    if (len <= 0.01 || o <= 0) return null;
    return <group>
      <mesh position={[(EMIT + tip) / 2, RAYY, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.07, 0.07, len, 12]} /><meshBasicMaterial color={C.gold} transparent opacity={o} toneMapped={false} /></mesh>
      <mesh position={[(EMIT + tip) / 2, RAYY, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.2, 0.2, len, 12]} /><meshBasicMaterial color={C.gold} transparent opacity={0.18 * o} toneMapped={false} /></mesh>
      <mesh position={[tip, RAYY, 0]}><sphereGeometry args={[0.22, 16, 12]} /><meshBasicMaterial color="#ffe2a8" transparent opacity={o} toneMapped={false} /></mesh>
    </group>;
  };
  return (<>
    <H at="three">The pipeline, full length</H>
    <LeanCard x={100} y={220} w={codeW(FLN, 22)} s={22} at="three" lines={FLN.map((t, i) => (i === 8 ? {t, at: 'run'} : i === 9 ? {t, at: 'seven'} : t))}
      hl={[{at: 'l1', a: 4, b: 4, c: C.blue, until: 'l2'}, {at: 'l2', a: 5, b: 5, c: C.blue, until: 'l3'}, {at: 'l3', a: 8, b: 8, c: C.blue, until: 'five'}]} />
    {/* callback: the leaning stack of fourteen lines, small */}
    {stack > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: stack}}>
      <Svg>
        <g transform="rotate(4 1300 500)">
          {[0, 1, 2, 3].map(i => <g key={i}><rect x={1130 + i * 10} y={455 - i * 44 - (i === 3 ? 12 : 0)} width={190} height={i === 3 ? 52 : 40} rx={4} fill="#2b3140" stroke="#4d5668" strokeWidth={2} />
            {[0, 1, 2].map(j => <rect key={j} x={1140 + i * 10} y={463 - i * 44 - (i === 3 ? 12 : 0) + j * 10} width={[110, 80, 120][j]} height={4} rx={2} fill={j === 1 ? rgba(C.gold, 0.6) : '#59627a'} />)}</g>)}
          <rect x={1115} y={497} width={260} height={14} rx={3} fill="#252a35" stroke="#4d5668" strokeWidth={1.5} />
        </g>
      </Svg>
      <Lab x={1110} y={530} s={26} c={C.dim}>14 lines</Lab>
      <Lab x={100} y={220 + codeH(10, 22) + 8} s={26} c={C.blue}>5 lines</Lab>
    </div> : null}
    <Info x={1450} y={220} w={400} s={26} at="six" d={20} lines={[{t: FTFS_OUT5, at: S.at('six', 20)}, {t: FTFS_OUT7, at: S.at('seven', 70)}]} />
    <Illus x={1450} y={180} t="for example" o={S.ease('six', 10, 20)} />
    {/* the 3D row of gates */}
    <Stage x={ST.x} y={ST.y} w={ST.w} h={ST.h} p={CAM.p} look={CAM.look} fov={CAM.fov}>
      <ambientLight intensity={0.55} />
      <directionalLight position={[-6, 12, 10]} intensity={1.6} castShadow />
      <mesh position={[0, -0.05, 0]} receiveShadow><boxGeometry args={[26, 0.1, 5]} /><meshStandardMaterial color="#1d222b" /></mesh>
      <mesh position={[EMIT - 0.3, RAYY, 0]}><cylinderGeometry args={[0.35, 0.45, 0.8, 20]} /><meshStandardMaterial color="#8a6a2a" emissive={C.gold} emissiveIntensity={0.25} /></mesh>
      {GX.map((x, k) => <Gate key={k} x={x} wall={k === 3 ? 1 - open : 0} lit={k === 3 ? wallLit : 0} />)}
      <Ray tip={tip1} o={r1o} />
      <Ray tip={tip2} o={1} />
    </Stage>
    {GX.map((x, k) => { const [px, py] = pr([x, 3.9, 0]); return <Lab key={k} x={px - 70} w={140} center y={py - 34} s={26} mono c={k === 3 && wallLit > 0 ? C.red : C.text} o={S.ease('run', 10, -20)}>{`xs[${2 * k}]?`}</Lab>; })}
    {S.on('run', -20) ? <Lab x={ST.x + 20} y={ST.y + ST.h - 50} s={24} c={C.dim} o={S.ease('run', 10, -20)}>{S.on('seven') ? 'seven numbers: [1, 2, 3, 4, 5, 6, 7]' : 'five numbers: [1, 2, 3, 4, 5]'}</Lab> : null}
    {/* the result card at the end of the row */}
    {S.on('run', -20) ? <div style={{position: 'absolute', left: card[0] - 20, top: card[1] - 50, width: 320, height: 100, boxSizing: 'border-box', borderRadius: 14, background: C.panel,
      border: `3px solid ${done2 > 0 ? C.green : hit1 > 0 ? rgba(C.violet, 0.9) : C.line}`, boxShadow: done2 > 0 ? `0 0 ${24 * done2}px ${rgba(C.green, 0.6)}` : '0 12px 30px rgba(0,0,0,0.5)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 26, opacity: S.ease('run', 10, -20)}}>
      {done2 > 0 ? <span style={{opacity: done2}}>{paintLean('some (1, 3, 5, 7)', 'r7')}</span> : hit1 > 0 && !S.on('seven') ? <span style={{color: C.violet}}>none</span> : <span style={{color: C.dim}}>result</span>}
    </div> : null}
    {wallLit > 0 ? <Lab x={pr([6, 0, 1.6])[0] - 160} w={320} center y={ST.y + ST.h - 50} s={24} c={C.red} o={wallLit}>no index 6: stops here</Lab> : null}
  </>);
};
void FONT;
