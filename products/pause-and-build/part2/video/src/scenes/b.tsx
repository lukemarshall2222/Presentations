// Chapter 1 (second half): insert (tempting version, path copying, duotone of what it builds) and printtree.
import React from 'react';
import {interpolate} from 'remotion';
import {duotone} from '@remotion/effects/duotone';
import {C, FONT, MONO, rgba, useS, Arrow, Svg, CL} from '../kit';
import {L, INK, QScene, QStrip, Answer, Wrong, Takeaway, Listing, Pane, Lab, Mono, Fx, codeX, codeY, ez, lerp, clamp01} from '../series';
import {m, tree7, EDGES7, TNode, Edges, STRIP, P} from '../p2';
import {OUT} from '../data';

// ================================================================ S0108 Problem 1, card 3: insert
export const S0108: React.FC = () => (
  <QScene k={1} n={4} part={3} parts={4} s={44} text={[
    {t: 'Write '}, {t: 'insert(tree, value, eq, lt)', mono: true}, ', which returns the tree with value added. It ',
    {t: 'must not change any part of the tree it is given', c: INK.bad, at: 'must', u: true}, ', though it may reuse parts of it. If value is already in the tree, return the original tree.',
  ]} />
);

// ================================================================ S0109 W4: the tempting version, a split-flap counter
const CODE_D = `Tree insert_destructive(Tree t, int v, RelFn eq, RelFn lt) {
  if (t == NULL) return mknode(v, NULL, NULL);
  if ((*eq)(v, t->val)) return t;
  if ((*lt)(v, t->val)) t->left  = insert_destructive(t->left,  v, eq, lt);
  else                  t->right = insert_destructive(t->right, v, eq, lt);
  return t;
}`;
/** A split-flap digit flipping from a to b on frame f0. */
const Flap: React.FC<{x: number; y: number; a: string; b: string; f0: number}> = ({x, y, a, b, f0}) => {
  const S = useS();
  const p = interpolate(S.f, [f0, f0 + 10], [0, 1], CL);
  const w = 110, h = 150;
  const half = (t: string, top: boolean, st?: React.CSSProperties) => (
    <div style={{position: 'absolute', left: 0, top: top ? 0 : h / 2, width: w, height: h / 2, overflow: 'hidden', background: '#11182e', border: `2px solid ${C.line}`, boxSizing: 'border-box', borderRadius: top ? '12px 12px 0 0' : '0 0 12px 12px', ...st}}>
      <div style={{position: 'absolute', left: 0, width: w, top: top ? 0 : -h / 2, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 110, fontWeight: 700, color: C.text}}>{t}</div>
    </div>
  );
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, perspective: 600}}>
      {half(b, true)}{half(p < 1 ? a : b, false)}
      {p > 0 && p < 0.5 ? half(a, true, {transformOrigin: '50% 100%', transform: `rotateX(${-p * 180}deg)`}) : null}
      {p >= 0.5 && p < 1 ? half(b, false, {transformOrigin: '50% 0', transform: `rotateX(${(1 - p) * 180}deg)`}) : null}
      {p < 1 && p === 0 ? half(a, true) : null}
      <div style={{position: 'absolute', left: 0, top: h / 2 - 1, width: w, height: 2, background: '#05070f'}} />
    </div>
  );
};
export const S0109: React.FC = () => {
  const S = useS();
  const pos = tree7(1580, 300, 58, 105);
  const r = 28;
  const n45 = S.on('rewire') ? S.sp('rewire', 6) : 0;
  const p45 = {x: pos[40].x + 46, y: pos[40].y + 100};
  const red = S.on('under') ? S.lin('under', 10) : 0;
  const kc = red > 0 ? INK.bad : C.gold;
  return (
    <>
      <QStrip k={1} n={4} part={3} parts={4} text={STRIP.q13} shrink />
      <Listing x={L.left} y={L.workTop + 10} w={1160} s={24} code={CODE_D} lang="c" o={S.on('code') ? S.lin('code', 10) : 0}
        hl={[{at: 'rewire', a: 5, b: 5, c: INK.bad}]} />
      {/* t and keep both point at the root */}
      <Svg>
        <Arrow x1={pos[50].x - 150} y1={pos[50].y - 60} x2={pos[50].x - r - 6} y2={pos[50].y - 8} at="code" color={C.gold} w={4} />
        <Arrow x1={pos[50].x + 150} y1={pos[50].y - 60} x2={pos[50].x + r + 6} y2={pos[50].y - 8} at="keep" color={kc} w={4} />
      </Svg>
      <Mono x={pos[50].x - 200} y={pos[50].y - 96} s={28} c={C.gold} o={S.on('code') ? 1 : 0}>t</Mono>
      <Mono x={pos[50].x + 150} y={pos[50].y - 96} s={28} c={kc} o={S.on('keep') ? S.lin('keep', 10) : 0}>keep</Mono>
      <Edges pos={{...pos, 45: p45}} edges={[...EDGES7, [40, 45]]} r={r} c={rgba(C.slate, 0.5)} each={(a, b) => b === 45 ? {o: n45, c: INK.bad, w: 5} : undefined} />
      {[50, 30, 70, 20, 40, 60, 80].map(v => <TNode key={v} p={pos[v]} v={String(v)} r={r} s={22 + 2} />)}
      {n45 > 0 ? <TNode p={p45} v="45" r={r} s={24} c={INK.bad} o={n45} style={{transform: `scale(${0.5 + 0.5 * n45})`}} /> : null}
      {/* the counter */}
      <div style={{position: 'absolute', left: 1330, top: 730, opacity: S.on('keep') ? S.lin('keep', 10) : 0}}>
        <Lab x={0} y={-44} s={28} c={kc} style={{fontFamily: MONO}}>count(keep)</Lab>
        <Flap x={70} y={0} a="7" b="8" f0={S.at('eight')} />
      </div>
      <Pane x={L.left} y={500} w={1160} s={26} term lang="plain" lines={[S.on('eight') ? {t: OUT.destr, reply: true, c: INK.bad} : {t: ' ', reply: true}]} />
      <Wrong x={L.left} y={640} at="under" d={8} s={30} reason={<>Rewires the tree it was given: anyone else holding it sees the change.</>} />
    </>
  );
};

// ================================================================ S0110 W5: copy only the path, a lit path through a dark garden
const CODE_INS = `Tree insert(Tree t, int v, RelFn eq, RelFn lt) {
  if (t == NULL) return mknode(v, NULL, NULL);
  if ((*eq)(v, t->val)) return t;                 /* already there */
  if ((*lt)(v, t->val)) {
    Tree l = insert(t->left, v, eq, lt);
    return l == t->left ? t : mknode(t->val, l, t->right);
  } else {
    Tree r = insert(t->right, v, eq, lt);
    return r == t->right ? t : mknode(t->val, t->left, r);
  }
}`;
export const S0110: React.FC = () => {
  const S = useS();
  const pos = tree7(1540, 300, 62, 130);
  const r = 30;
  const lit = (k: number) => {                       // edge k of the path 50→30, 30→40 lights in turn; dims bottom-up on {same}
    const on = S.on('rec') ? S.lin('rec', 10, k * 14) : 0;
    const off = S.on('same') ? S.lin('same', 10, 10 + (1 - k) * 12) : 0;
    return on * (1 - off);
  };
  const tealP = S.on('shared') ? ez(S, 'shared', 16) : 0;
  const lines = CODE_INS.split('\n');
  const s = 26, X = L.left, Y = L.workTop + 10;
  const frag = (line: number, txt: string, at: string, c: string) => {
    const col = lines[line - 1].indexOf(txt);
    const p = S.on(at) ? interpolate(S.f, [S.at(at), S.at(at, 6), S.at(at, 40), S.at(at, 56)], [0, 1, 1, 0.45], CL) : 0;
    if (p <= 0) return null;
    return <div style={{position: 'absolute', left: codeX(X, s, col) - 4, top: codeY(Y, s, line) - s * 0.72, width: txt.length * s * 0.6 + 8, height: s * 1.42, borderRadius: 8, border: `3px solid ${c}`, background: rgba(c, 0.16), opacity: p}} />;
  };
  return (
    <>
      <QStrip k={1} n={4} part={3} parts={4} text={STRIP.q13} />
      <Listing x={X} y={Y} w={1150} s={s} code={CODE_INS} lang="c" o={S.on('code') ? S.lin('code', 10) : 0} />
      {frag(6, 't->right', 'shared', INK.int)}
      {frag(6, 'l == t->left ? t :', 'same', C.gold)}
      <Lab x={X} y={680} w={1100} s={26} c={C.dim} o={S.on('code') ? S.lin('code', 10, 10) : 0} weight={600}><i>{m('mknode(v, l, r)', C.dim)} mallocs a node holding {m('v', C.dim)}, {m('l', C.dim)}, {m('r', C.dim)}.</i></Lab>
      {/* the shared 70 subtree, outlined teal */}
      {tealP > 0 ? <div style={{position: 'absolute', left: pos[60].x - 52, top: pos[70].y - 50, width: pos[80].x - pos[60].x + 104, height: pos[80].y - pos[70].y + 100, borderRadius: 30, border: `4px solid ${INK.int}`, background: rgba(INK.int, 0.06), opacity: tealP}} /> : null}
      {tealP > 0 ? <Lab x={pos[60].x - 52} y={pos[80].y + 60} s={26} c={INK.int} o={tealP}>shared, untouched</Lab> : null}
      <Edges pos={pos} edges={EDGES7} r={r} c={rgba(C.slate, 0.3)} w={5} each={(a, b) => {
        const k = a === 50 && b === 30 ? 0 : a === 30 && b === 40 ? 1 : -1;
        if (k < 0) return undefined;
        const p = lit(k);
        return p > 0 ? {c: C.amber, w: 5 + 4 * p, o: 0.4 + 0.6 * p} : undefined;
      }} />
      {[50, 30, 70, 20, 40, 60, 80].map(v => {
        const onPath = v === 50 ? lit(0) : v === 30 ? Math.max(lit(0), lit(1)) : v === 40 ? lit(1) : 0;
        return <TNode key={v} p={pos[v]} v={String(v)} r={r} s={24} c={onPath > 0.3 ? C.amber : rgba(C.slate, 0.9)} fill={onPath > 0.3 ? rgba(C.amber, 0.22) : rgba(C.slate, 0.08)} />;
      })}
      <Lab x={1260} y={240} s={26} c={C.dim}>search path for 45</Lab>
    </>
  );
};

// ================================================================ S0111 W6: what insert builds, in two tones (duotone)
export const S0111: React.FC = () => {
  const S = useS();
  const r = 34;
  // old tree; new copies beside it (primes); the new 45 under 40′
  const P_: Record<string, P> = {
    o50: {x: 760, y: 270}, o30: {x: 580, y: 380}, o20: {x: 490, y: 490}, o40: {x: 670, y: 490},
    n50: {x: 1060, y: 270}, n30: {x: 880, y: 380}, n40: {x: 960, y: 490}, n45: {x: 1040, y: 600},
    s70: {x: 1300, y: 380}, s60: {x: 1210, y: 490}, s80: {x: 1390, y: 490},
  };
  const label: Record<string, string> = {o50: '50', o30: '30', o20: '20', o40: '40', n50: "50′", n30: "30′", n40: "40′", n45: '45', s70: '70', s60: '60', s80: '80'};
  const kind = (k: string) => k === 'o20' || k[0] === 's' ? 'shared' : k[0] === 'o' ? 'old' : 'new';
  const E: [string, string][] = [['o50', 'o30'], ['o50', 's70'], ['o30', 'o20'], ['o30', 'o40'], ['n50', 'n30'], ['n50', 's70'], ['n30', 'o20'], ['n30', 'n40'], ['n40', 'n45'], ['s70', 's60'], ['s70', 's80']];
  const eKind = (a: string) => kind(a) === 'shared' ? 'shared' : kind(a);
  const fx0 = S.at('copied'), FX = 90;
  const duo = S.f >= fx0 && S.f < fx0 + FX;
  const duoIn = duo ? interpolate(S.f, [fx0, fx0 + 8, fx0 + FX - 8, fx0 + FX], [0, 1, 1, 0], CL) : 0;
  const newO = S.on('run') ? S.lin('run', 14, 6) : 0;
  const plus4 = S.on('four') ? S.sp('four') : 0;
  const back = S.on('same') ? S.ease('same', 18) : 0;
  const box = {x: 380, y: 210, w: 1140, h: 450};
  // in the two-tone pass the drawing is coded by luminance: old-only dark, new-only bright, shared split
  const nodeStyle = (k: string): {fill: string; c: string; tc: string; stroke?: boolean} => {
    if (!duo) return kind(k) === 'new' ? {fill: rgba(C.amber, 0.18), c: C.amber, tc: C.text} : {fill: rgba(INK.int, 0.16), c: INK.int, tc: C.text};
    if (kind(k) === 'old') return {fill: '#0a0a0a', c: '#f0f0f0', tc: '#ffffff'};
    if (kind(k) === 'new') return {fill: '#f4f4f4', c: '#0a0a0a', tc: '#000000'};
    return {fill: 'linear-gradient(90deg, #0a0a0a 50%, #f4f4f4 50%)', c: '#808080', tc: '#ffffff', stroke: true};
  };
  const draw = (
    <div style={{position: 'relative', width: box.w, height: box.h}}>
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={box.w} height={box.h}>
        {E.map(([a, b], i) => {
          const A = P_[a], B = P_[b];
          const Lh = Math.hypot(B.x - A.x, B.y - A.y), ux = (B.x - A.x) / Lh, uy = (B.y - A.y) / Lh;
          const k = eKind(a);
          const col = duo ? (k === 'old' ? '#3a3a3a' : '#f0f0f0') : (k === 'new' ? C.amber : rgba(C.slate, 0.6));
          const o = k === 'new' ? newO : 1;
          return <line key={i} x1={A.x - box.x + ux * r} y1={A.y - box.y + uy * r} x2={B.x - box.x - ux * r} y2={B.y - box.y - uy * r} stroke={col} strokeWidth={duo ? 6 : 4} strokeLinecap="round" opacity={o} />;
        })}
      </svg>
      {Object.keys(P_).map(k => {
        const st = nodeStyle(k);
        return <TNode key={k} p={{x: P_[k].x - box.x, y: P_[k].y - box.y}} v={<span style={st.stroke ? {WebkitTextStroke: '2px #000', color: '#fff'} : undefined}>{label[k]}</span>} r={r} s={label[k].length > 2 ? 24 : 26} c={st.c} fill={st.fill} tc={st.tc} o={kind(k) === 'new' ? newO : 1} />;
      })}
    </div>
  );
  return (
    <>
      <QStrip k={1} n={4} part={3} parts={4} text={STRIP.q13} />
      <Fx x={box.x} y={box.y} w={box.w} h={box.h} active={duo && duoIn > 0.02} effects={[duotone({darkColor: '#1b3f9e', lightColor: C.amber, threshold: 0.5})]}>{draw}</Fx>
      <Lab x={P_.o50.x - 40} y={222 - 6} s={26} c={INK.int} style={{transform: 'translateY(-30px)'}}>old</Lab>
      <Lab x={P_.n50.x - 40} y={222 - 6} s={26} c={C.amber} o={newO} style={{transform: 'translateY(-30px)'}}>new</Lab>
      {duo ? <Lab x={1450} y={220} s={26} c={C.dim} o={duoIn} w={370}>two tones: <span style={{color: '#5b86ff'}}>old only</span>, <span style={{color: C.amber}}>new only</span>; shared nodes carry both</Lab> : null}
      {plus4 > 0 ? <Mono x={1110} y={560} s={44} c={C.amber} o={plus4} style={{transform: `scale(${0.6 + 0.4 * plus4})`}}>+4</Mono> : null}
      {/* insert(t, 40) curving back onto the old root */}
      {back > 0 ? <>
        <Svg><Arrow x1={250} y1={420} x2={P_.o50.x - r - 6} y2={P_.o50.y} at="same" bend={-90} color={INK.int} w={4} /></Svg>
        <Mono x={130} y={436} s={26} c={INK.int} o={back}>insert(t, 40)</Mono>
        <Mono x={250} y={300} s={36} c={C.green} o={back}>+0</Mono>
      </> : null}
      <Pane x={L.left} y={670} w={L.width} s={24} term lang="plain" lines={[
        S.on('four') ? {t: OUT.allocs, reply: true} : {t: ' ', reply: true},
        S.on('old') ? {t: OUT.oldT, reply: true, c: INK.int} : {t: ' ', reply: true},
        S.on('old') ? {t: OUT.newT, reply: true, c: C.amber} : {t: ' ', reply: true},
        S.on('old', 10) ? {t: OUT.shared, reply: true} : {t: ' ', reply: true},
        S.on('same') ? {t: OUT.again + '      (0 allocations)', reply: true} : {t: ' ', reply: true},
      ]} />
      <Answer x={1450} y={400} w={370} at="same" d={26} s={26}>{m('insert', C.text)} copies the search path (3 nodes), adds 1, and shares the rest; the old tree is unchanged.</Answer>
      <Takeaway at="take" s={28}>Pass the relations in, copy only the search path, and keep the ordering as an invariant the code maintains, since the type can't know it.</Takeaway>
    </>
  );
};

// ================================================================ S0112 Problem 1, card 4: printtree
export const S0112: React.FC = () => (
  <QScene k={1} n={4} part={4} parts={4} s={44} text={[
    {t: 'Write '}, {t: 'printtree(tree, print)', mono: true}, ', which prints the elements by an in-order walk: ',
    {t: 'left subtree', c: INK.int, at: 'l', b: true}, ',  then ', {t: 'the node', c: C.gold, at: 'n', b: true}, ',  then ', {t: 'the right subtree', c: INK.int, at: 'r', b: true},
    '. Pass in the function that prints one element.',
  ]} />
);

// ================================================================ S0113 W7: printtree, plumb lines to a baseline
const CODE_PR = `void printtree(Tree t, PrintFn pr) {
  if (t == NULL) return;
  printtree(t->left, pr);
  (*pr)(t->val);
  printtree(t->right, pr);
}
static void pri(int a) { printf("%d ", a); }`;
export const S0113: React.FC = () => {
  const S = useS();
  const pos = tree7(1450, 280, 100, 120);
  const order = [20, 30, 40, 50, 60, 70, 80];
  const w0 = S.at('walk'), step = Math.max(8, Math.floor((S.at('asc') - w0) / 8));
  const at = (i: number) => w0 + i * step;
  const base = 720;
  const blank = S.on('any') ? interpolate(S.f, [S.at('any'), S.at('any', 8), S.at('any', 34), S.at('any', 44)], [0, 1, 1, 0], CL) : 0;
  const hl = order.map((_, i) => ({at: at(i), a: 4, b: 4, c: C.gold, until: at(i) + step - 2}));
  return (
    <>
      <QStrip k={1} n={4} part={4} parts={4} text={STRIP.q14} shrink />
      <Listing x={L.left} y={L.workTop + 10} w={1000} s={28} code={CODE_PR} lang="c" hl={hl} o={S.on('code') ? S.lin('code', 10) : 0} />
      <Svg>
        <line x1={1120} y1={base} x2={1820} y2={base} stroke={C.slate} strokeWidth={4} />
        {order.map((v, i) => {
          const p = S.on(at(i)) ? S.ease(at(i), 10) : 0;
          return p > 0 ? <line key={v} x1={pos[v].x} y1={pos[v].y + 36} x2={pos[v].x} y2={lerp(pos[v].y + 36, base, p)} stroke={C.gold} strokeWidth={2.5} strokeDasharray="6 6" opacity={0.85} /> : null;
        })}
      </Svg>
      <Edges pos={pos} edges={EDGES7} r={36} c={rgba(C.slate, 0.5)} />
      {order.map(v => <TNode key={v} p={pos[v]} v={String(v)} r={36} s={27} />)}
      {order.map((v, i) => {
        const p = S.on(at(i), 4) ? S.ease(at(i), 12, 4) : 0;
        if (p <= 0) return null;
        const y = lerp(pos[v].y, base + 44, p);
        const g = blank;
        return <div key={v} style={{position: 'absolute', left: pos[v].x - 34, top: y - 24, width: 68, height: 48, borderRadius: 12, border: `3px solid ${g > 0.5 ? C.slate : INK.int}`, background: rgba(g > 0.5 ? C.slate : INK.int, 0.2), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}><span style={{opacity: 1 - g}}>{v}</span></div>;
      })}
      <Lab x={1120} y={base + 90} s={26} c={C.dim} o={S.on('walk') ? S.lin('walk', 10) : 0}>the in-order walk: each value dropped to the floor</Lab>
      <Pane x={L.left} y={575} w={1000} s={28} term lang="plain" lines={[S.on('asc') ? {t: OUT.asc, reply: true} : {t: ' ', reply: true}]} />
      <Answer x={L.left} y={710} w={1000} at="any" d={20} s={30}>Left, node, right; the walk never needs to know what an element is.</Answer>
    </>
  );
};
