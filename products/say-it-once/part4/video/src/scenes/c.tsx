// Do in any monad: four lookups turned round into lets; numbering a tree; the lift-out of nested actions (Matter.js);
// the shortest numbering; counting from seven (pause).
import React, {useMemo} from 'react';
import Matter from 'matter-js';
import {C, FONT, MONO, H, Svg, Ring, rgba, useS, interpolate, CL} from '../kit';
import {LeanCard, leanGeom, LEAN} from '../lean';
import {Illus, Lab, Question, useGapDim} from '../motifs';
import {Mono, cardW, cardH, Reply, replyGeom, replyW, Tree5, Hull, treePos, Roll, lerp, smooth, cl01} from '../world';
import {Dial} from '../coupling';
import {FTFS_BIND_BODY, FTFS_DO, FTFS_OUT, NUMBER_DO, NUMBER_OUT, MAPM_LONG, MAPM_SHORT, LIFTED, INCREMENT_NUMBER, MAPM7, MAPM7_OUT} from '../code';

// ------------------------------------------------------------------ S0201 Four lookups
const L1 = {x: 100, y: 330, s: 24}, R1 = {x: 700, y: 330, s: 26};
export const S0201: React.FC = () => {
  const S = useS();
  const lb = FTFS_BIND_BODY.split('\n'), rd = FTFS_DO.split('\n');
  const lg = leanGeom(L1.x, L1.y, L1.s), rg = leanGeom(R1.x, R1.y, R1.s);
  const LW = cardW(lb, L1.s), RW = cardW(rd, R1.s);
  const t0 = (i: number) => (i === 0 ? S.at('l0', 4) : i < 4 ? S.at('l246', 2 + (i - 1) * 12) : S.at('pure', 2));
  const mp = (i: number) => (S.f < t0(i) ? 0 : smooth((S.f - t0(i)) / 22));
  const lines = lb.map((_, i) => (mp(i) <= 0 ? lb[i] : mp(i) < 1 ? ' ' : {t: lb[i], c: C.dim}));
  const right = rd.map((t, i) => (i < 2 ? t : mp(i - 2) >= 1 ? t : ' '));
  const morph = (i: number) => {
    const p = mp(i);
    if (p <= 0 || p >= 1) return null;
    const sz = lerp(L1.s, R1.s, p), ly = lg.line(i + 1), ry = rg.line(i + 3);
    const y = (a: number, b: number, h: number) => lerp(a, b, p) - Math.sin(p * Math.PI) * h;
    if (i === 4) return <Mono key={i} x={lerp(lg.col(0), rg.col(0), p)} y={y(ly, ry, 30)} s={sz} t={lb[4]} />;
    const m = /^  (lookup xs \d) >>= fun (\w+) =>$/.exec(lb[i])!;
    const call = m[1], name = m[2], n = name.length;
    const fall = p * p * 140;
    return <React.Fragment key={i}>
      <Mono x={lerp(lg.col(2), rg.col(9 + n), p)} y={y(ly, ry, 12)} s={sz} t={call} />
      <Mono x={lerp(lg.col(22), rg.col(6), p)} y={y(ly, ry, 24)} s={sz} t={name} />
      <Mono x={lg.col(14) + p * 30} y={ly + fall} s={L1.s} t=">>= fun" o={1 - p} style={{transform: `rotate(${p * 24}deg)`}} />
      <Mono x={lg.col(23 + n) + p * 20} y={ly + fall * 1.1} s={L1.s} t="=>" o={1 - p} style={{transform: `rotate(${p * -30}deg)`}} />
      <Mono x={rg.col(2)} y={ry} s={R1.s} t="let" o={cl01((p - 0.5) * 2)} />
      <Mono x={rg.col(7 + n)} y={ry} s={R1.s} t="←" o={cl01((p - 0.5) * 2)} />
    </React.Fragment>;
  };
  // the reply, its four birds lit as they're named
  const RS = 22, RY = R1.y + cardH(7, R1.s) + 30, RX = R1.x;
  const rq = replyGeom(RX, RY, RS);
  const birds = ['"Peregrine falcon"', '"Golden eagle"', '"Spur-winged goose"', '"Anna\'s hummingbird"'].map(b => ({a: FTFS_OUT.indexOf(b), n: b.length}));
  return (<>
    <H at="ftfs">Four lookups</H>
    <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.5 * S.lin('pure', 12, 26)}}>
      <LeanCard x={L1.x} y={L1.y} s={L1.s} w={LW} lines={lines} at="ftfs" />
      <Lab x={L1.x} y={L1.y - 44} s={26} c={C.dim} o={S.ease('ftfs', 12)}>with bind and fun</Lab>
    </div>
    {S.on('reads') ? <LeanCard x={R1.x} y={R1.y} s={R1.s} w={RW} lines={right} at="reads" /> : null}
    <Lab x={R1.x} y={R1.y - 44} s={26} c={C.dim} o={S.ease('reads', 12)}>with do</Lab>
    {[0, 1, 2, 3, 4].map(morph)}
    <Reply x={RX} y={RY} s={RS} lines={[FTFS_OUT]} at="four" />
    {birds.map((b, i) => {
      const p = S.ease(`b${Math.min(i + 1, 3)}`, 10, i === 3 ? 26 : 0);
      return p > 0 ? <div key={i} style={{position: 'absolute', left: rq.col(b.a), top: rq.line(1) + rq.lh * 0.86, width: b.n * rq.cw * p, height: 4, background: C.gold}} /> : null;
    })}
    <Illus x={RX} y={RY + rq.h(1) + 12} t="for example, output trimmed" o={S.ease('four', 10, 10)} />
  </>);
};

// ------------------------------------------------------------------ S0202 Numbering a tree, again
const C2 = {x: 100, y: 240, s: 24};
const TR = {x: 1190, y: 290, w: 580, h: 300};
export const S0202: React.FC = () => {
  const S = useS();
  const L = NUMBER_DO.split('\n');
  const W = cardW(L, C2.s);
  const P = treePos(TR.x, TR.y, TR.w, TR.h);
  const bk: Record<string, string> = {a: 'ba', b: 'bb', c: 'bc', d: 'bd', e: 'be'};
  const hl = [
    {at: 'left', a: 5, b: 5, c: C.blue, until: 'n'}, {at: 'n', a: 6, b: 6, c: C.gold, until: 'set'}, {at: 'set', a: 7, b: 7, c: C.gold, until: 'right'},
    {at: 'right', a: 8, b: 8, c: C.blue, until: 'ret'}, {at: 'ret', a: 9, b: 9, c: C.violet, until: 'nums'},
  ];
  const leftP = S.ease('left', 18) * (1 - S.lin('nums', 10));
  const rightP = S.ease('right', 18) * (1 - S.lin('nums', 10));
  const nP = S.sp('n'), click = S.on('set') ? interpolate(S.f, [S.at('set'), S.at('set', 5), S.at('set', 14)], [0, 1, 0], CL) : 0;
  const nO = S.ease('n', 8) * (1 - S.lin('nums', 10));
  const retO = S.ease('ret', 12) * (1 - S.lin('nums', 10));
  const OUT = NUMBER_OUT.split('\n');
  return (<>
    <H at="tree">Numbering a tree, again</H>
    <Svg><Tree5 x={TR.x} y={TR.y} w={TR.w} h={TR.h} r={38} o={S.ease('tree', 16)} badge={k => (k === 'e' ? S.sp('bd', 22) : S.sp(bk[k]))} />
      <Hull x={TR.x} y={TR.y} w={TR.w} h={TR.h} keys={['c', 'a', 'b']} r={38} c={C.blue} p={leftP} label="left side" />
      <Hull x={TR.x} y={TR.y} w={TR.w} h={TR.h} keys={['e']} r={38} c={C.blue} p={rightP} label="right side" />
    </Svg>
    <Lab x={TR.x} y={TR.y - 84} s={22} c={C.dim} o={S.ease('tree', 12, 10)} wt={600}>for example: the tree a to e</Lab>
    {/* the counter n at the root, and its click on */}
    {nO > 0 ? <div style={{position: 'absolute', left: P.d.x + 56, top: P.d.y - 30, opacity: nO, transform: `scale(${0.7 + 0.3 * nP + 0.12 * click})`, transformOrigin: '0 50%'}}>
      <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.gold, background: rgba(C.gold, 0.14 + 0.3 * click), border: `2.5px solid ${C.gold}`, borderRadius: 12, padding: '2px 14px', whiteSpace: 'pre'}}>
        n{S.on('set') ? <span style={{color: C.text}}>{'  +1'}</span> : null}</div>
    </div> : null}
    {retO > 0 ? <div style={{position: 'absolute', left: P.d.x - 210, top: P.d.y - 34, opacity: retO, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.violet, whiteSpace: 'pre'}}>{'(n, x)'}</div> : null}
    <LeanCard x={C2.x} y={C2.y} s={C2.s} w={W} lines={L} at="code" hl={hl} />
    <Reply x={C2.x} y={650} s={22} lines={OUT} at="nums" />
    <Illus x={C2.x} y={650 + replyGeom(C2.x, 650, 22).h(7) + 12} t="for example" o={S.ease('nums', 10, 8)} />
  </>);
};

// ------------------------------------------------------------------ S0203 Actions inside expressions (Matter.js lift-out)
const LL = {x: 100, y: 270, s: 23}, SR = {x: 980, y: 270, s: 23};
type Snap = {x: number; y: number; a: number}[];
/** The lift-out: the two nested actions as bodies, launched up out of the line (row 6) and caught by shelves at rows 4 and 5,
    each shelf put in only once its body is above it and falling, so each lands on its own. Frame 0 = launch of the first. */
const bakeLift = (col: (c: number) => number, row: (r: number) => number, lh: number, cw: number, gapB: number): Snap[] => {
  const {Engine, Bodies, Body, Composite} = Matter;
  (Matter.Common as any)._seed = 7;
  const e = Engine.create({positionIterations: 10, velocityIterations: 8});
  e.gravity.y = 1.4;
  const A = Bodies.rectangle(col(13.5), row(6) + lh / 2, 7 * cw + 8, 30, {collisionFilter: {category: 2, mask: 8}, restitution: 0.25, friction: 0.6, frictionAir: 0.01});
  const B = Bodies.rectangle(col(28), row(6) + lh / 2, 14 * cw + 8, 30, {collisionFilter: {category: 4, mask: 16}, restitution: 0.25, friction: 0.6, frictionAir: 0.01});
  Composite.add(e.world, [A, B]); Body.setStatic(A, true); Body.setStatic(B, true);
  const shelf = (r: number, cat: number) => Bodies.rectangle(col(18), row(r) + lh + 3, 60 * cw, 6, {isStatic: true, collisionFilter: {category: cat, mask: 0xffff}});
  let sA: Matter.Body | null = null, sB: Matter.Body | null = null;
  const out: Snap[] = [];
  for (let f = 0; f < 70; f++) {
    if (f === 0) { Body.setStatic(A, false); Body.setVelocity(A, {x: -1.6, y: -9}); Body.setAngularVelocity(A, -0.006); }
    if (f === gapB) { Body.setStatic(B, false); Body.setVelocity(B, {x: -7.4, y: -6.6}); Body.setAngularVelocity(B, -0.005); }
    if (!sA && f > 0 && A.velocity.y > 0 && A.position.y + 15 < row(4) + lh) { sA = shelf(4, 8); Composite.add(e.world, sA); }
    if (!sB && f > gapB && B.velocity.y > 0 && B.position.y + 15 < row(5) + lh) { sB = shelf(5, 16); Composite.add(e.world, sB); }
    out.push([A, B].map(b => ({x: b.position.x, y: b.position.y, a: b.angle})));
    for (let i = 0; i < 4; i++) Engine.update(e, 1000 / 30 / 4);
  }
  return out;
};
export const S0203: React.FC = () => {
  const S = useS();
  const LONG = MAPM_LONG.split('\n'), SHORT = MAPM_SHORT.split('\n'), LIFT = LIFTED.split('\n');
  const LW = cardW(LONG, LL.s), SW = cardW(SHORT, SR.s);
  const lg = leanGeom(LL.x, LL.y, LL.s), g = leanGeom(SR.x, SR.y, SR.s);
  const lh = g.lh, cw = g.cw;
  const GAPB = 14, L0 = 14;                       // frames: the line drops two rows first, then the first launch
  const baked = useMemo(() => bakeLift(g.col, g.line, lh, cw, GAPB), []);
  const t = S.f - S.at('lift', L0);
  const grow = S.ease('lift', 14);              // the pure line moves down two rows, the card grows
  const settle = cl01((t - 44) / 8);             // snap to the let lines' layout
  const fi = Math.max(0, Math.min(baked.length - 1, Math.round(t)));
  const fr = baked[fi];
  const launched = (k: number) => t >= (k ? GAPB : 0);
  const pureRow = 4 + 2 * grow;
  const H6 = cardH(4, SR.s) + 2 * lh * grow;
  // the pure line as tokens: "    pure (", slot A, " :: ", slot B, ")"
  const coll = smooth(settle);
  const nameA = launched(0) ? cl01(t / 10) : 0, nameB = launched(1) ? cl01((t - GAPB) / 10) : 0;
  const xA = lerp(g.col(10), g.col(10), coll), xMid = lerp(g.col(17), g.col(12), coll), xB = lerp(g.col(21), g.col(16), coll), xEnd = lerp(g.col(35), g.col(18), coll);
  const py = g.line(1) + (pureRow - 1) * lh;
  const body = (k: number) => {
    const txt = k ? "(← mapM' f xs)" : '(← f x)';
    const fin = LIFT[k].trim();
    if (!launched(k)) return null;
    const b = fr[k];
    const tw = txt.length * cw + 12, fw = fin.length * cw + 12, w = lerp(tw, fw, coll);
    const ty = g.line(4 + k) + lh / 2;
    const x = lerp(b.x - tw / 2, g.col(4) - 6, coll), y = lerp(b.y, ty, coll), a = lerp(b.a, 0, coll);
    return <div key={k} style={{position: 'absolute', left: x, top: y - lh / 2 - 2, width: w, transform: `rotate(${a}rad)`, transformOrigin: '50% 50%'}}>
      <div style={{position: 'relative', boxSizing: 'border-box', width: w, height: lh + 4, lineHeight: `${lh}px`, padding: '0 4px', borderRadius: 8, background: rgba(C.violet, 0.16 * (1 - coll)), border: `2px solid ${rgba(C.violet, 0.9 * (1 - coll))}`, boxShadow: coll < 1 ? '0 8px 18px rgba(0,0,0,0.4)' : undefined}}>
        <span style={{opacity: 1 - coll}}><Mono x={4} y={0} s={SR.s} t={txt} style={{position: 'relative', left: 0}} /></span>
        <span style={{position: 'absolute', left: 4, top: 0, opacity: coll}}><Mono x={0} y={0} s={SR.s} t={fin} style={{position: 'relative'}} /></span>
      </div>
    </div>;
  };
  const longHl = [{at: 'hd', a: 4, b: 4, c: C.violet, until: 'tl'}, {at: 'tl', a: 5, b: 5, c: C.violet, until: 'pure'}, {at: 'pure', a: 6, b: 6, c: C.violet, until: 'but'}];
  return (<>
    <H at="long">Actions inside expressions</H>
    <LeanCard x={LL.x} y={LL.y} s={LL.s} w={LW} lines={LONG} at="long" hl={longHl} />
    <Lab x={LL.x} y={LL.y - 44} s={26} c={C.dim} o={S.ease('long', 12)}>a let for each step</Lab>
    {S.on('but') ? <>
      <Lab x={SR.x} y={SR.y - 44} s={26} c={C.dim} o={S.ease('but', 12)}>nested actions</Lab>
      <LeanCard x={SR.x} y={SR.y} s={SR.s} w={SW} lines={[SHORT[0], SHORT[1], SHORT[2]]} at="but" style={{height: H6}} />
      {/* the line, with its two nested actions until they lift */}
      <div style={{position: 'absolute', inset: 0, opacity: S.ease('but', 12)}}>
        <Mono x={g.col(0)} y={py} s={SR.s} t="    pure (" />
        {!launched(0) ? <Mono x={g.col(10)} y={py} s={SR.s} t="(← f x)" /> : <Mono x={xA} y={py} s={SR.s} t="hd" o={nameA} />}
        <Mono x={xMid} y={py} s={SR.s} t=" :: " />
        {!launched(1) ? <Mono x={g.col(21)} y={py} s={SR.s} t="(← mapM' f xs)" /> : <Mono x={xB} y={py} s={SR.s} t="tl" o={nameB} />}
        <Mono x={xEnd} y={py} s={SR.s} t=")" />
      </div>
      {S.on('write') ? <Svg>
        {[[10, 7], [21, 14]].map(([c, n], i) => !launched(i) ? <rect key={i} x={g.col(c) - 3} y={py + 2} width={n * cw + 6} height={lh - 4} rx={8} fill="none" stroke={C.violet} strokeWidth={3} opacity={S.ease('write', 10, i * 6)} /> : null)}
      </Svg> : null}
      {/* the shelves the lifted lines land on */}
      {grow > 0 ? <Svg>{[4, 5].map(r => <line key={r} x1={g.col(3)} y1={g.line(r) + lh + 2} x2={g.col(3) + 24 * cw} y2={g.line(r) + lh + 2} stroke={rgba(C.violet, 0.5 * (1 - coll))} strokeWidth={3} strokeDasharray="8 8" opacity={grow} />)}</Svg> : null}
      {[0, 1].map(body)}
      <Illus x={SR.x + SW - 170} y={SR.y + H6 + 12} t="illustration" o={S.ease('lift', 10, 40)} />
    </> : null}
    <Lab x={SR.x} y={SR.y + cardH(6, SR.s) + 64} s={28} c={C.text} o={S.ease('short', 14)} wt={600}>lifted out in the order they appear: nearly as short as map</Lab>
  </>);
};

// ------------------------------------------------------------------ S0204 The shortest numbering
const C4 = {x: 100, y: 230, s: 22};
const T4 = {x: 1180, y: 330, w: 560, h: 290};
export const S0204: React.FC = () => {
  const S = useS();
  const L = INCREMENT_NUMBER.split('\n');
  const W = cardW(L, C4.s), g = leanGeom(C4.x, C4.y, C4.s);
  const nest = [{line: 12, a: 10, b: 25, k: 'l'}, {line: 13, a: 11, b: 24, k: 'v'}, {line: 14, a: 10, b: 26, k: 'r'}];
  const P = treePos(T4.x, T4.y, T4.w, T4.h);
  const first = S.ease('first', 18), same = S.on('same');
  const hl = [{at: 'inc', a: 1, b: 4, c: C.gold, until: 'helper'}, {at: 'helper', a: 10, b: 14, c: C.violet}];
  return (<>
    <H at="short">The shortest numbering</H>
    <LeanCard x={C4.x} y={C4.y} s={C4.s} w={W} lines={L} at="short" hl={hl} />
    <Svg>
      {nest.map((n, i) => {
        const p = S.ease('helper', 12, 10 + i * 4), q = S.ease(n.k, 10);
        return p > 0 ? <rect key={i} x={g.col(n.a) - 3} y={g.line(n.line) + 2} width={(n.b - n.a) * g.cw + 6} height={g.lh - 4} rx={8} fill={rgba(C.violet, 0.1 + 0.18 * q)} stroke={C.violet} strokeWidth={2.5 + 1.5 * q} opacity={p} /> : null;
      })}
      {nest.map((n, i) => {
        const p = S.sp('lr', i * 8);
        if (!S.on('lr', i * 8)) return null;
        const cx = g.col(10) - 24, cy = g.mid(n.line);
        return <g key={'o' + i} transform={`translate(${cx},${cy}) scale(${p})`}><circle r={17} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={2.5} /><text y={8} fill={C.blue} fontFamily={MONO} fontWeight={700} fontSize={22} textAnchor="middle">{i + 1}</text></g>;
      })}
    </Svg>
    <Svg>
      <Tree5 x={T4.x} y={T4.y} w={T4.w} h={T4.h} r={36} o={0.45 + 0.55 * first} badge={k => (same ? S.sp('same', 'abcde'.indexOf(k) * 3) : 0)} ring={k => (k === 'd' ? S.ease('first', 12, 16) : 0)} />
      <Hull x={T4.x} y={T4.y} w={T4.w} h={T4.h} keys={['c', 'a', 'b']} r={36} p={S.ease('first', 18)} />
      <Hull x={T4.x} y={T4.y} w={T4.w} h={T4.h} keys={['e']} r={36} p={S.ease('first', 18, 32)} />
      {[{x: P.a.x - 70, y: P.c.y - 70, d: 0}, {x: P.d.x + 70, y: P.d.y - 10, d: 16}, {x: P.e.x + 40, y: P.e.y - 88, d: 32}].map((o, i) => {
        const p = S.sp('first', o.d);
        return S.on('first', o.d) ? <g key={i} transform={`translate(${o.x},${o.y}) scale(${p})`}><circle r={20} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={3} /><text y={9} fill={C.blue} fontFamily={MONO} fontWeight={700} fontSize={26} textAnchor="middle">{i + 1}</text></g> : null;
      })}
    </Svg>
    <Lab x={T4.x} y={T4.y + T4.h + 80} s={26} c={C.dim} o={S.ease('same', 12, 6)}>the same numbering as before</Lab>
    <Lab x={T4.x} y={T4.y - 90} s={22} c={C.dim} o={S.ease('short', 12, 10)} wt={600}>for example: the tree a to e</Lab>
  </>);
};

// ------------------------------------------------------------------ S0205 Counting from seven (pause)
const C5 = {x: 100, y: 290, s: 28};
export const S0205: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const W = cardW([MAPM7], C5.s);
  const chips = ['"a"', '"b"', '"c"'];
  const CY = 560, CX = [260, 520, 780], DX = 1240, DY = 600;
  const st = (i: number) => S.at('each', 4 + i * 26);
  const read = (i: number) => (S.f < st(i) ? 0 : smooth((S.f - st(i)) / 12));
  const roll = (i: number) => (S.f < st(i) + 12 ? 0 : smooth((S.f - st(i) - 12) / 10));
  const done = [0, 1, 2].filter(i => roll(i) >= 1).length;
  const cur = [0, 1, 2].find(i => roll(i) > 0 && roll(i) < 1);
  const dv = cur !== undefined ? <Roll from={7 + cur} to={8 + cur} p={roll(cur)} fs={74} /> : 7 + done;
  return (<>
    <div style={{position: 'absolute', inset: 0, opacity: dim}}><H at="call">Counting from seven</H></div>
    <Ring x={1720} y={250} />
    <LeanCard x={C5.x} y={C5.y} s={C5.s} w={W} lines={[MAPM7]} at="call" marks={[{at: 'map', line: 1, a: 45, b: 60, c: C.gold}, {at: 'seven', line: 1, a: 62, b: 63, c: C.gold}]} />
    <Lab x={C5.x} y={C5.y + cardH(1, C5.s) + 12} s={22} c={C.dim} o={S.ease('call', 10, 10)} wt={600}>mapM' is the short map-M: for example</Lab>
    {chips.map((c, i) => {
      const p = S.sp('map', i * 5);
      if (!S.on('map', i * 5)) return null;
      const r = read(i);
      return <div key={i} style={{position: 'absolute', left: CX[i] - 70, top: CY - 40 + (1 - p) * 30, opacity: Math.min(1, p * 1.5)}}>
        <div style={{width: 140, height: 80, borderRadius: 16, background: rgba(C.gold, 0.12), border: `2.5px solid ${rgba(C.gold, 0.8)}`, color: C.gold, fontFamily: MONO, fontWeight: 700, fontSize: 40, lineHeight: '75px', textAlign: 'center'}}>{c}</div>
        {r > 0 ? <div style={{position: 'absolute', left: 92, top: -34, width: 64, height: 64, borderRadius: 32, background: C.gold, color: C.bg, fontFamily: MONO, fontWeight: 800, fontSize: 34, lineHeight: '62px', textAlign: 'center', transform: `scale(${0.4 + 0.6 * r})`, opacity: r}}>{7 + i}</div> : null}
      </div>;
    })}
    {/* each chip reads the dial */}
    <Svg>{[0, 1, 2].map(i => {
      const r = read(i), o = r > 0 ? 1 - cl01((S.f - st(i) - 16) / 8) : 0;
      const x1 = DX - 100, y1 = DY - 30, x2 = CX[i] + 40, y2 = CY - 44, len = 1400;
      return o > 0 ? <path key={i} d={`M${x1},${y1} Q${(x1 + x2) / 2},${CY - 200} ${x2},${y2}`} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray={`${len * r} ${len}`} opacity={o} /> : null;
    })}</Svg>
    {S.on('seven') ? <div style={{position: 'absolute', inset: 0, opacity: S.ease('seven', 12)}}>
      <Dial x={DX} y={DY} r={96} v={dv} lit={cur !== undefined ? 1 : 0} />
      <Lab x={DX - 120} w={240} center y={DY + 116} s={24} c={C.dim}>the counter</Lab>
    </div> : null}
    <Question at="q" y={760}>Counter starts at seven. What pair comes back?</Question>
    <Reply x={1420} y={DY - 60} s={30} lines={[MAPM7_OUT]} at="ten" d={4} />
  </>);
};
