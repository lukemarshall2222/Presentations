// Scenes for section 5: Pruning
import React from 'react';
import {C, FONT, MONO, H, Svg, Ring, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {roughenEdges} from '@remotion/effects/roughen-edges';
import {Tx, Pill, Mx, Ic, Mark, Oval, Leaf, Edge, Envelope, lerp, clamp01, D, X, REG, REGP, RBox, rmap, RegAxes, RegLabels, RegDots, Stairs, Seg, leavesOf, meanIn, PauseTicks, PAPER, PAPER2, INK} from '../motifs';

// a small node glyph (SVG): decision circle or leaf square
const NodeG: React.FC<{x: number; y: number; leaf?: boolean; o?: number; c?: string; dash?: boolean; r?: number; glow?: number}> = ({x, y, leaf, o = 1, c, dash, r = 22, glow = 0}) => {
  const col = c ?? (leaf ? C.green : C.violet);
  if (o <= 0.001) return null;
  return leaf
    ? <rect x={x - r} y={y - r} width={2 * r} height={2 * r} rx={6} fill={dash ? 'none' : rgba(col, 0.22)} stroke={col} strokeWidth={dash ? 2.5 : 3.5} strokeDasharray={dash ? '7 6' : undefined} opacity={o} style={glow ? {filter: `drop-shadow(0 0 ${8 * glow}px ${col})`} : undefined} />
    : <circle cx={x} cy={y} r={r} fill={dash ? 'none' : rgba(col, 0.24)} stroke={col} strokeWidth={dash ? 2.5 : 3.5} strokeDasharray={dash ? '7 6' : undefined} opacity={o} />;
};

// ---------------------------------------------------------------- F21 Prepruning (a parcel scale with a minimum line)
export const F21: React.FC = () => {
  const S = useS();
  // the tree on 200 letters (illustration)
  const N = {root: [440, 360], a: [250, 540], b: [630, 540], a1: [160, 720], a2: [340, 720], b1: [540, 720], b2: [730, 720]} as const;
  const cnt: Record<string, string> = {root: '200', a: '120', b: '80', a1: '70', a2: '50', b1: '77', b2: '3'};
  const grow = (i: number) => S.ease(0, 14, i * 5);
  const order = ['root', 'a', 'b', 'a1', 'a2', 'b1', 'b2'] as const;
  const par: Record<string, string> = {a: 'root', b: 'root', a1: 'a', a2: 'a', b1: 'b', b2: 'b'};
  // the scale
  const SC = {x: 1180, plat: 600, col: 1470, base: 860, per: 34};
  const colTop = SC.base - (S.on('8.96s') ? 3 * S.ease('8.96s', 20) : 0) * SC.per;
  const lineY = SC.base - 10 * SC.per;
  const slide = S.ease('6.32s', 22);
  const ks = [0, 1, 0];
  const mixed = S.lin('11.28s', 10);
  // the split it might have made, jumping
  const jump = S.on('16.08s') ? (Math.floor((S.f - S.at('16.08s')) / 16) % 2) : 0;
  return (
    <>
      <H color={C.gold}>Prepruning</H>
      <Illus x={90} y={230} at={0} />
      <Svg>
        {order.slice(1).map((k, i) => { const p = N[par[k] as keyof typeof N], q = N[k]; return <Edge key={k} x1={p[0]} y1={p[1] + 30} x2={q[0]} y2={q[1] - 30} p={grow(i + 1)} />; })}
        {S.on('16.08s') ? <g opacity={0.6 * S.lin('16.08s', 8) * (1 - S.lin('s1', 10))}>
          <line x1={N.b2[0]} y1={N.b2[1] + 30} x2={N.b2[0] + (jump ? -70 : 70)} y2={N.b2[1] + 120} stroke={C.violet} strokeWidth={3} strokeDasharray="8 7" />
          <line x1={N.b2[0]} y1={N.b2[1] + 30} x2={N.b2[0] + (jump ? 40 : -40)} y2={N.b2[1] + 120} stroke={C.violet} strokeWidth={3} strokeDasharray="8 7" />
        </g> : null}
        {/* scale: platform, post, reading column */}
        <g opacity={S.lin('3.28s', 12)}>
          <rect x={SC.x - 150} y={SC.plat} width={300} height={16} rx={6} fill={C.slate} />
          <rect x={SC.x - 12} y={SC.plat + 16} width={24} height={SC.base - SC.plat - 16} fill={rgba(C.slate, 0.6)} />
          <rect x={SC.x - 170} y={SC.base} width={340} height={22} rx={8} fill={C.panel2} stroke={C.slate} strokeWidth={3} />
          <rect x={SC.col - 30} y={SC.base - 12 * SC.per} width={60} height={12 * SC.per} rx={10} fill={rgba(C.panel, 0.9)} stroke={C.slate} strokeWidth={3} />
          <rect x={SC.col - 22} y={colTop} width={44} height={SC.base - colTop} rx={6} fill={rgba(C.gold, 0.85)} />
          <line x1={SC.col - 56} y1={lineY} x2={SC.col + 56} y2={lineY} stroke={C.red} strokeWidth={5} />
        </g>
      </Svg>
      {order.map((k, i) => {
        const q = N[k], o = grow(i);
        const deep = k === 'b2';
        return deep
          ? <Leaf key={k} x={q[0]} y={q[1]} z={60} w={100} o={o} s={28} c={C.gold}>{cnt[k]}</Leaf>
          : (k.length === 2 ? <Leaf key={k} x={q[0]} y={q[1]} z={60} w={100} o={o} s={28}>{cnt[k]}</Leaf> : <Oval key={k} x={q[0]} y={q[1]} w={150} h={64} s={28} o={o}>{cnt[k]}</Oval>);
      })}
      {/* the 3 letters slide from the deep node onto the platform */}
      {S.on('6.32s') ? ks.map((k, i) => {
        const x0 = N.b2[0] - 50 + i * 50, y0 = N.b2[1] + 40, x1 = SC.x - 90 + i * 66, y1 = SC.plat - 44;
        const p = clamp01(slide * 1.2 - i * 0.1);
        const x = lerp(x0, x1, p), y = lerp(y0, y1, p) - Math.sin(p * Math.PI) * 120;
        return <Envelope key={i} x={x - 28} y={y - 20} w={56} h={40}>
          {mixed > 0 ? <div style={{position: 'absolute', left: 0, right: 0, top: 8, textAlign: 'center', opacity: mixed, color: INK}}><Ic k={k} s={0.8} c={k ? '#b07a12' : '#2f6fd0'} /></div> : null}
        </Envelope>;
      }) : null}
      <Tx x={SC.col + 70} y={lineY} s={28} c={C.red} w={700} mid at="3.28s"><span style={{fontFamily: MONO}}>5 %</span> = 10 letters</Tx>
      <Tx x={SC.col + 70} y={colTop} s={28} c={C.gold} w={700} mid at="8.96s"><span style={{fontFamily: MONO}}>3 of 200 = 1.5 %</span></Tx>
      <Tx x={SC.x} y={SC.base + 40} s={26} c={C.dim} w={600} a="c" at="3.28s">a parcel scale</Tx>
      <Pill x={N.b2[0] + 66} y={N.b2[1] - 22} s={26} c={C.gold} mono={false} at="11.28s">too light to split</Pill>
      {!S.on('s1') ? <Illus x={N.b2[0] + 110} y={N.b2[1] + 70} at="16.08s" /> : null}
      <Tx x={N.b2[0] - 30} y={N.b2[1] + 140} s={28} c={C.violet} w={700} a="c" at="16.08s" out="s1">where would the cut land?</Tx>
      <Tx x={N.b2[0] - 30} y={N.b2[1] + 186} s={30} c={C.red} w={700} a="c" at="17.52s">adds variance</Tx>
      <Tx x={440} y={950} s={34} c={C.text} w={700} a="c" at="23.12s"><span style={{color: C.gold}}>prepruning:</span> stop before the tree is full</Tx>
    </>
  );
};

// ---------------------------------------------------------------- F22 Postpruning (the cut-back: roughen-edges)
type TN = {w?: number; leaf?: number; lo: number; hi: number; n: number; E: number; L?: TN; R?: TN};
type Chk = {w: number; lo: number; hi: number; nP: number; sub: number; leaf: number; prune: boolean};
const FULL: TN = D.full;
const LOG: Chk[] = D.pruneLog;
const BRK: number[] = [0, ...leavesOf(FULL as any).map(l => l.hi)];
const fullVal = (x: number, T: TN = FULL): number => T.leaf !== undefined ? T.leaf : fullVal(x, x <= T.w! ? T.L! : T.R!);
const inIv = (x: number, lo: number, hi: number) => x > lo + 1e-9 && x <= hi + 1e-9;

export const F22: React.FC = () => {
  const S = useS();
  const B: RBox = {x: 150, y: 270, w: 1200, h: 600};
  const M = rmap(B);
  // check times
  const tc = (i: number) => i <= 7 ? Math.round(lerp(S.at('20.72s'), S.at('31.6s'), i / 7)) : Math.round(lerp(S.at('s2'), S.at('44.4s') - 6, (i - 8) / 3));
  const tear0 = S.at('42.24s');
  const prog = (i: number) => {
    if (!LOG[i].prune) return 0;
    if (i === 7) return S.f >= tear0 ? 1 : 0;
    return clamp01((S.f - tc(i) - (i < 7 ? 8 : 3)) / (i < 7 ? 8 : 5));
  };
  const segAt = (upto: number): Seg[] => BRK.slice(0, -1).map((lo, k) => {
    const hi = BRK[k + 1], mid = (lo + hi) / 2;
    let v = fullVal(mid);
    for (let i = 0; i < upto; i++) if (LOG[i].prune && inIv(mid, LOG[i].lo, LOG[i].hi)) v = lerp(v, meanIn(LOG[i].lo, LOG[i].hi), prog(i));
    return {lo, hi, v};
  });
  const segs = segAt(LOG.length);
  const grow = S.lin('3.92s', 40);
  const green = S.lin('44.4s', 10);
  const ci = S.f < tc(0) || S.f > S.at('44.4s') + 6 ? -1 : LOG.reduce((a, _, i) => (S.f >= tc(i) ? i : a), -1);
  const C7 = LOG[7];
  // the pile and the tray
  const PILE = Array.from({length: 32}, (_, i) => [1470 + (i % 8) * 50, 300 + Math.floor(i / 8) * 40]);
  const pickIdx = [3, 6, 9, 12, 14, 17, 20, 22, 25, 27, 29, 31];
  const lift = S.ease('8.12s', 22);
  const trayMove = S.ease('10.96s', 20);
  const TR = {x: lerp(1650, 1660, trayMove), y: lerp(600, 740, trayMove)};
  const tip = S.ease('17.48s', 14);
  const slot = (j: number): [number, number] => [TR.x - 150 + (j % 6) * 60, TR.y - 24 + Math.floor(j / 6) * 40];
  const pileO = 1 - S.lin('10.96s', 14);
  const dropP = (j: number) => clamp01((S.f - S.at('17.48s', 8) - j * 2) / 20);
  const ringed = S.on('31.6s') && !S.on('42.24s');
  // the torn strip
  const tearOn = S.f >= tear0 && S.f < tear0 + 75;
  const ta = clamp01((S.f - tear0) / 12);
  const tf = clamp01((S.f - tear0 - 14) / 58);
  const pre7 = segAt(7).filter(s => inIv((s.lo + s.hi) / 2, C7.lo, C7.hi));
  const SX0 = Math.round(M(C7.lo, 0)[0] - 10), SX1 = Math.round(M(C7.hi, 0)[0] + 10), SY0 = Math.round(M(0, 1.15)[1]), SY1 = Math.round(M(0, 0.15)[1]);
  const hugs = S.on('15.44s') && !S.on('17.48s') ? Math.abs(Math.sin((S.f - S.at('15.44s')) / 30 * Math.PI * 2)) : 0;
  return (
    <>
      <H color={C.gold}>Postpruning</H>
      <Svg>
        <RegAxes B={B} />
        {ci >= 0 ? (() => { const c = LOG[ci]; const [a] = M(c.lo, 0), [b] = M(c.hi, 0); return <rect x={a} y={B.y + 4} width={b - a} height={B.h - 8} fill={rgba(C.gold, 0.1)} stroke={C.gold} strokeWidth={3} rx={6} />; })() : null}
        <RegDots B={B} r={8} />
        <Stairs B={B} segs={segs} c={C.slate} w={3} p={grow} o={1 - green} />
        {hugs > 0 ? <Stairs B={B} segs={segs.filter(s => s.hi - s.lo < 0.7)} c={C.text} w={5} joins={false} o={hugs} /> : null}
        {green > 0 ? <Stairs B={B} segs={segs} c={C.green} w={5} o={green} /> : null}
        {S.on('38.56s') && !S.on('44.4s') ? <line x1={M(C7.lo, 0)[0]} y1={M(0, X.cutLeaf.v)[1]} x2={lerp(M(C7.lo, 0)[0], M(C7.hi, 0)[0], S.ease('38.56s', 12))} y2={M(0, X.cutLeaf.v)[1]} stroke={C.green} strokeWidth={6} strokeLinecap="round" /> : null}
        {/* pruning points, once dropped */}
        {REGP.map((p, j) => { const d = dropP(j); if (d <= 0) return null; const [tx, ty] = M(p[0], p[1]); const [sx, sy] = slot(j); return <circle key={j} cx={lerp(sx, tx, d)} cy={lerp(sy, ty, d) - Math.sin(d * Math.PI) * 80} r={9} fill={rgba(C.bg, 0.6)} stroke={C.teal} strokeWidth={3.5} />; })}
        {ringed ? REGP.filter(p => inIv(p[0], C7.lo, C7.hi)).map((p, j) => { const [x, y] = M(p[0], p[1]); return <circle key={'r' + j} cx={x} cy={y} r={19} fill="none" stroke={C.gold} strokeWidth={3} opacity={S.lin('31.6s', 8)} />; }) : null}
      </Svg>
      <RegLabels B={B} />
      {/* check tags */}
      {ci >= 0 && ci !== 7 ? (() => { const c = LOG[ci]; const [a] = M(c.lo, 0), [b] = M(c.hi, 0); return <Tx x={(a + b) / 2} y={B.y - 44} s={24} mono w={700} a="c" c={c.prune ? C.green : C.dim}>{c.prune ? 'prune' : 'keep'}</Tx>; })() : null}
      <Tx x={(M(C7.lo, 0)[0] + M(C7.hi, 0)[0]) / 2} y={B.y - 44} s={26} c={C.gold} w={700} a="c" at="31.6s" out="42.24s">below the cut at 6.36</Tx>
      {/* the torn strip, falling */}
      {tearOn ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1010, overflow: 'hidden'}}>
        <Fx x={SX0 - 20} y={SY0 - 20} w={SX1 - SX0 + 40} h={SY1 - SY0 + 40} effects={[roughenEdges({amount: ta, border: 8 + 14 * ta, scale: 0.12, seed: 31})]}
          style={{transform: `translate(${tf * 60}px, ${tf * tf * 620}px) rotate(${tf * 16}deg)`, opacity: 1 - clamp01((tf - 0.7) / 0.3)}}>
          <svg width={SX1 - SX0 + 40} height={SY1 - SY0 + 40} style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={20} y={20} width={SX1 - SX0} height={SY1 - SY0} fill={rgba('#3a4150', 0.95)} />
            {pre7.map((s, k) => { const [a, y] = M(s.lo, s.v), [b] = M(s.hi, s.v); return <line key={k} x1={a - SX0 + 20} y1={y - SY0 + 20} x2={b - SX0 + 20} y2={y - SY0 + 20} stroke={C.slate} strokeWidth={4} strokeLinecap="round" />; })}
          </svg>
        </Fx>
      </div> : null}
      {/* labelled pile, tray */}
      {pileO > 0 ? <>
        <Tx x={1470 + 175} y={248} s={26} c={C.dim} w={700} a="c" o={pileO * S.lin('8.12s', 8)}>labelled data</Tx>
        {PILE.map(([x, y], i) => {
          const j = pickIdx.indexOf(i);
          if (j >= 0) return null;
          return <Envelope key={i} x={x - 20} y={y - 14} w={40} h={28} o={pileO * S.lin('8.12s', 8)} />;
        })}
      </> : null}
      {S.on('8.12s') && !S.on('19.6s') ? <div style={{position: 'absolute', left: TR.x - 200, top: TR.y - 60, width: 400, height: 120, opacity: 1 - S.lin('19s', 12), transform: `rotate(${-28 * tip}deg)`, transformOrigin: '20% 50%',
        borderRadius: 14, border: `3px solid ${C.teal}`, background: rgba(C.panel2, 0.95)}} /> : null}
      {S.on('8.12s') ? pickIdx.map((pi, j) => {
        if (dropP(j) > 0) return null;
        const [px, py] = PILE[pi], [sx, sy] = slot(j);
        const p = clamp01(lift * 1.3 - j * 0.025);
        const x = lerp(px, sx, p), y = lerp(py, sy, p) - Math.sin(p * Math.PI) * 60;
        return <Envelope key={'e' + j} x={x - 20} y={y - 14} w={40} h={28} />;
      }) : null}
      <Tx x={TR.x} y={TR.y + 74} s={28} c={C.teal} w={700} a="c" at="8.12s" out="19s">pruning set</Tx>
      <Tx x={TR.x} y={TR.y + 112} s={26} c={C.dim} w={600} a="c" at="10.96s" out="19s">never used for growing</Tx>
      <Tx x={B.x + 260} y={B.y + B.h + 46} s={26} c={C.teal} w={700} at="17.48s"><svg width={24} height={24} style={{verticalAlign: '-3px'}}><circle cx={12} cy={12} r={8} fill="none" stroke={C.teal} strokeWidth={3.5} /></svg> pruning set</Tx>
      <Tx x={B.x} y={B.y + B.h + 46} s={26} c={C.blue} w={700} at="17.48s"><svg width={24} height={24} style={{verticalAlign: '-3px'}}><circle cx={12} cy={12} r={8} fill={C.blue} /></svg> training</Tx>
      <Pill x={1440} y={290} s={30} c={C.slate} at="14.24s" out="44.4s">13 leaves</Pill>
      <Pill x={1440} y={290} s={30} c={C.green} at="44.4s">6 leaves</Pill>
      <Pill x={1440} y={400} s={30} c={C.slate} at="34.08s" out="s2">subtree: {C7.sub.toFixed(2)}</Pill>
      <Pill x={1440} y={470} s={30} c={C.green} at="38.56s" out="s2">leaf: {C7.leaf.toFixed(2)}</Pill>
      <Tx x={1440} y={540} s={26} c={C.dim} w={600} at="40.4s" out="s2">not worse: the subtree goes</Tx>
      <Tx x={1440} y={400} s={26} c={C.dim} w={600} at="47.84s">pruning-set error</Tx>
      <Pill x={1440} y={444} s={32} c={C.gold} at="47.84s">{X.pruneErr.full.toFixed(2)}{S.on('48.72s') ? <span style={{color: C.green}}> → {X.pruneErr.pruned.toFixed(2)}</span> : null}</Pill>
    </>
  );
};

// ---------------------------------------------------------------- F23 Pause: prune or keep? (returned letters as evidence)
const Wrong: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <Envelope x={x - 75} y={y - 32} w={150} h={64} o={o}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 14, textAlign: 'center', color: '#c0392b', fontFamily: FONT, fontWeight: 900, fontSize: 26, letterSpacing: 3, transform: 'rotate(-8deg)'}}>
      <span style={{border: '3px solid #c0392b', borderRadius: 6, padding: '0 8px'}}>WRONG</span>
    </div>
  </Envelope>
);
export const F23: React.FC = () => {
  const S = useS();
  const k1 = (k: string, dur = 18) => (S.on('s1', 3) ? S.ease(k, dur) : 0);
  const level = k1('16.52s', 20);
  const lift = k1('19.72s', 14);
  const fold = k1('21.32s', 22);
  const ST = {x: lerp(760, 860, level), base: lerp(700, 640, level)};
  const LT = {x: lerp(1450, 1060, level), base: 640};
  const stackIn = (k: string, i: number) => S.lin(k, 8, i * 5);
  const SUB = {o: [420, 420], a: [290, 600], b: [550, 600]};
  const lx = (p: number[]) => lerp(p[0], SUB.o[0], fold), ly = (p: number[]) => lerp(p[1], SUB.o[1] + 90, fold);
  return (
    <>
      <PauseTicks />
      <H color={C.gold}>Your turn: prune or keep?</H>
      <Illus x={90} y={240} at={0} />
      <Svg>
        <Edge x1={SUB.o[0] - 40} y1={SUB.o[1] + 36} x2={lx(SUB.a)} y2={ly(SUB.a) - 40} o={1 - fold} />
        <Edge x1={SUB.o[0] + 40} y1={SUB.o[1] + 36} x2={lx(SUB.b)} y2={ly(SUB.b) - 40} o={1 - fold} />
      </Svg>
      <Tx x={SUB.o[0]} y={300} s={28} c={C.dim} w={700} a="c" o={1 - fold}>subtree</Tx>
      <Tx x={1250} y={300} s={28} c={C.dim} w={700} a="c">single leaf</Tx>
      <Oval x={SUB.o[0]} y={SUB.o[1]} w={230} h={80} s={30} o={1 - fold} sc={1 - 0.4 * fold}>
        <span style={{opacity: 1 - lift, transform: `translateY(${-lift * 60 - fold * 0}px)`, display: 'inline-block'}}><Mx t="x_2 ≤ 2.6" /></span>
      </Oval>
      {lift > 0 && fold < 1 ? <Tx x={SUB.o[0]} y={SUB.o[1] - 26 - lift * 70 + fold * 300} s={30} mono c={C.text} w={700} a="c" o={lift * (1 - fold)}><Mx t="x_2 ≤ 2.6" /></Tx> : null}
      <Leaf x={lx(SUB.a)} y={ly(SUB.a)} z={84} o={1 - fold * 0.0} s={40}>{fold > 0.5 ? <Ic k={0} s={0.9} /> : <Ic k={0} s={0.9} />}</Leaf>
      {fold < 1 ? <Leaf x={lx(SUB.b)} y={ly(SUB.b)} z={84} o={1 - fold} s={40}><Ic k={1} s={0.9} /></Leaf> : null}
      <Leaf x={1250} y={510} z={84} s={40}><Ic k={0} s={0.9} /></Leaf>
      {[0, 1, 2].map(i => <Wrong key={'s' + i} x={ST.x} y={ST.base - i * 74} o={stackIn('3.6s', i)} />)}
      {[0, 1, 2].map(i => <Wrong key={'l' + i} x={LT.x} y={LT.base - i * 74} o={stackIn('8.32s', i)} />)}
      <Tx x={ST.x} y={ST.base + 50} s={30} c={C.red} w={700} a="c" at="3.6s"><span style={{fontFamily: MONO}}>3</span> mistakes</Tx>
      <Tx x={LT.x} y={LT.base + 50} s={30} c={C.red} w={700} a="c" at="8.32s"><span style={{fontFamily: MONO}}>3</span> mistakes</Tx>
      {level > 0 ? <Tx x={960} y={ST.base - 74} s={48} c={C.text} w={800} a="c" mid mono o={level}>=</Tx> : null}
      <Tx x={960} y={870} s={44} c={C.text} w={700} a="c" at="9.28s" style={{fontStyle: 'italic'}}>Prune it, or keep it?</Tx>
      <Ring x={1760} y={160} />
      <Tx x={960} y={940} s={32} c={C.green} w={700} a="c" at="23.68s">even evidence: the simpler tree wins</Tx>
      {S.on('s1', 3) ? <Pill x={SUB.o[0]} y={760} a="c" s={30} c={C.green} mono={false} at="14.84s" d={3}>prune it</Pill> : null}
    </>
  );
};

// ---------------------------------------------------------------- F24 Before or after (two growth lanes)
export const F24: React.FC = () => {
  const S = useS();
  const g = (k: string | number, d = 0) => S.ease(k, 14, d);
  // left lane: prepruning
  const L = {r: [480, 330], a: [320, 450], b: [640, 450], d1: [560, 570], d2: [720, 570], e1: [650, 690], e2: [800, 690]};
  const halt = S.lin('4.8s', 10);
  const paid = S.lin('6.88s', 12);
  // right lane: postpruning
  const R = {r: [1420, 330], a: [1240, 440], b: [1600, 440], a1: [1150, 550], a2: [1330, 550], b1: [1510, 550], b2: [1690, 550], d1: [1270, 660], d2: [1390, 660]};
  const rg = (i: number) => S.ease('9.04s', 14, i * 6);
  const foldR = S.ease('14.32s', 20);
  const keepG = S.lin('18.08s', 10);
  const bx = (p: number[]) => [lerp(p[0], R.b[0], foldR), lerp(p[1], R.b[1], foldR)];
  // data bar
  const BAR = {x: 260, y: 820, w: 1400, h: 64};
  const cut1 = S.ease('21.68s', 18), cut2 = S.ease('24.48s', 18);
  const sl = (k: number) => ({p: k ? cut2 : cut1, x0: BAR.x + BAR.w * (k ? 0.65 : 0.82), x1: BAR.x + BAR.w * (k ? 0.82 : 1)});
  return (
    <>
      <H color={C.gold}>Before or after</H>
      <Tx x={480} y={226} s={32} c={C.gold} w={800} a="c">prepruning</Tx>
      <Tx x={1420} y={226} s={32} c={C.gold} w={800} a="c" at="9.04s">postpruning</Tx>
      <Svg>
        <line x1={960} y1={230} x2={960} y2={760} stroke={C.line} strokeWidth={3} />
        {/* left */}
        <Edge x1={L.r[0]} y1={L.r[1] + 22} x2={L.a[0]} y2={L.a[1] - 22} p={g(0, 4)} />
        <Edge x1={L.r[0]} y1={L.r[1] + 22} x2={L.b[0]} y2={L.b[1] - 22} p={g(0, 8)} />
        <NodeG x={L.r[0]} y={L.r[1]} o={g(0)} />
        <NodeG x={L.a[0]} y={L.a[1]} leaf o={g(0, 10)} />
        <NodeG x={L.b[0]} y={L.b[1]} leaf={halt > 0.5} o={g(0, 14)} c={halt > 0 ? C.gold : C.violet} />
        {paid > 0 ? <g opacity={paid}>
          <Edge x1={L.b[0]} y1={L.b[1] + 22} x2={L.d1[0]} y2={L.d1[1] - 22} dash c={C.dim} w={2.5} />
          <Edge x1={L.b[0]} y1={L.b[1] + 22} x2={L.d2[0]} y2={L.d2[1] - 22} dash c={C.dim} w={2.5} />
          <NodeG x={L.d1[0]} y={L.d1[1]} leaf dash c={C.dim} />
          <NodeG x={L.d2[0]} y={L.d2[1]} dash c={C.dim} />
          <Edge x1={L.d2[0]} y1={L.d2[1] + 22} x2={L.e1[0]} y2={L.e1[1] - 22} dash c={C.green} w={3} />
          <Edge x1={L.d2[0]} y1={L.d2[1] + 22} x2={L.e2[0]} y2={L.e2[1] - 22} dash c={C.green} w={3} />
          <NodeG x={L.e1[0]} y={L.e1[1]} leaf dash c={C.green} />
          <NodeG x={L.e2[0]} y={L.e2[1]} leaf dash c={C.green} />
        </g> : null}
        {/* right */}
        {S.on('9.04s') ? <g>
          {([['r', 'a', 0], ['r', 'b', 0], ['a', 'a1', 1], ['a', 'a2', 1], ['b', 'b1', 1], ['b', 'b2', 1], ['a2', 'd1', 2], ['a2', 'd2', 2]] as const).map(([p, q, lv]) => {
            const P = (R as any)[p], Q = (R as any)[q];
            const isB = q === 'b1' || q === 'b2';
            const q2 = isB ? bx(Q) : Q;
            const kept = q === 'd1' || q === 'd2';
            return <Edge key={q} x1={P[0]} y1={P[1] + 22} x2={q2[0]} y2={q2[1] - 22} p={rg(lv + 1)} o={isB ? 1 - foldR : 1} c={kept && keepG > 0 ? C.green : C.slate} w={kept ? 3.5 + 2 * keepG : 3.5} />;
          })}
          <NodeG x={R.r[0]} y={R.r[1]} o={rg(0)} />
          <NodeG x={R.a[0]} y={R.a[1]} o={rg(1)} />
          <NodeG x={R.b[0]} y={R.b[1]} o={rg(1)} leaf={foldR > 0.6} c={foldR > 0.6 ? C.green : undefined} />
          <NodeG x={R.a1[0]} y={R.a1[1]} leaf o={rg(2)} />
          <NodeG x={R.a2[0]} y={R.a2[1]} o={rg(2)} c={keepG > 0 ? C.green : undefined} glow={keepG} />
          {foldR < 1 ? <><NodeG x={bx(R.b1)[0]} y={bx(R.b1)[1]} leaf o={rg(2) * (1 - foldR)} /><NodeG x={bx(R.b2)[0]} y={bx(R.b2)[1]} leaf o={rg(2) * (1 - foldR)} /></> : null}
          <NodeG x={R.d1[0]} y={R.d1[1]} leaf o={rg(3)} />
          <NodeG x={R.d2[0]} y={R.d2[1]} leaf o={rg(3)} />
        </g> : null}
        {/* data bar */}
        {S.on('s1') ? <g opacity={S.lin('s1', 10)}>
          <rect x={BAR.x} y={BAR.y} width={BAR.w * 0.65} height={BAR.h} rx={10} fill={rgba(C.blue, S.on('24.48s') ? 0.35 : 0.25)} stroke={C.blue} strokeWidth={3} />
          {[0, 1].map(k => { const s = sl(k); const c = k ? C.violet : C.teal; const show = s.p > 0; const col = show ? c : C.blue; return <rect key={k} x={s.x0 + (k ? 0 : 16 * s.p)} y={BAR.y + 22 * s.p * (k ? 1 : -1) * 0} width={s.x1 - s.x0} height={BAR.h} rx={10} fill={rgba(col, show ? 0.3 : 0.25)} stroke={col} strokeWidth={3} transform={`translate(${k ? 8 * s.p : 16 * s.p}, 0)`} />; })}
        </g> : null}
      </Svg>
      <Tx x={L.b[0] + 36} y={L.b[1]} s={26} c={C.gold} w={700} mid at="4.8s">stopped</Tx>
      <Tx x={480} y={560} s={26} c={C.dim} w={600} a="c" at="2.96s" out="6.88s">nothing to cut: nothing extra grew</Tx>
      <Tx x={(L.e1[0] + L.e2[0]) / 2} y={L.e2[1] + 34} s={26} c={C.green} w={700} a="c" at="6.88s">the payoff it never saw</Tx>
      <Illus x={90} y={280} at="6.88s" />
      <Tx x={R.a2[0] - 160} y={R.d1[1] + 50} s={26} c={C.green} w={700} at="18.08s">the split that paid off stays</Tx>
      <Tx x={R.b[0]} y={R.b[1] + 36} s={26} c={C.dim} w={600} a="c" at="14.32s">weak subtree folded back</Tx>
      <Tx x={1420} y={760} s={26} c={C.dim} w={600} a="c" at="11.2s" out="s1">grow it all, then judge each subtree</Tx>
      <Illus x={1000} y={280} at="9.04s" />
      {S.on('s1') ? <>
        <Tx x={BAR.x + BAR.w * 0.325} y={BAR.y + BAR.h + 12} s={28} c={C.blue} w={700} a="c" at={S.on('24.48s') ? '24.48s' : 's1'}>{S.on('24.48s') ? 'training' : 'all labelled data'}</Tx>
        <Tx x={BAR.x + BAR.w * 0.91 + 16} y={BAR.y + BAR.h + 12} s={28} c={C.teal} w={700} a="c" at="21.68s">pruning set</Tx>
        <Tx x={BAR.x + BAR.w * 0.735 + 8} y={BAR.y + BAR.h + 12} s={28} c={C.violet} w={700} a="c" at="24.48s">validation set</Tx>
        {['A', 'B', 'C'].map((t, i) => <Pill key={t} x={BAR.x + BAR.w * 0.735 + 8 + (i - 1) * 64} y={BAR.y + 12} a="c" s={24} c={C.text} at="26.16s" d={i * 3}>{t}</Pill>)}
      </> : null}
    </>
  );
};
