// Chapters 0–1 (first half): intro, Toolkit A (search trees), Toolkit B (functions as arguments), Problem 1 cards 1–2.
import React from 'react';
import {interpolate} from 'remotion';
import {C, FONT, MONO, rgba, useS, Arrow, Svg, CL} from '../kit';
import {L, INK, ACCENT, QScene, QStrip, Answer, Toolkit, Listing, Pane, Lab, Mono, Illus, codeX, codeY, ez, lerp, clamp01, typedN} from '../series';
import {m, tree7, EDGES7, TNode, Edges, STRIP, P} from '../p2';
import {OUT} from '../data';

// ================================================================ S0001 intro: a mobile of four cards, read in order
export const S0001: React.FC = () => {
  const S = useS();
  const title = 'Pause and Build', sub = 'One Tree, Every Type';
  const n1 = typedN(S, title.length, S.at('title'), S.at('title', 22));
  const n2 = typedN(S, sub.length, S.at('title', 18), S.at('title', 40));
  const hang = S.on('title') ? ez(S, 'title', 26, 20) : 0;
  // turns: the second card first ("four seconds of quiet"), then the first, then the third and fourth
  const turns: {i: number; at: string; d?: number}[] = [{i: 1, at: 'quiet'}, {i: 0, at: 'pause'}, {i: 2, at: 'build'}, {i: 3, at: 'build', d: 10}];
  const faces = ['Question', '4 s', 'Answer', 'In plain words'];
  // one damped sway per turn
  let sway = 0;
  turns.forEach(t => { const f0 = S.at(t.at, t.d || 0); if (S.f >= f0) { const u = (S.f - f0) / 30; sway += 2.6 * Math.exp(-u * 1.8) * Math.sin(u * 7); } });
  const px = 960, py = 450;                       // pivot: the top string
  const rodY = 520, lowY = 600, cardTop = 680, cw = 270, ch = 150;
  const cx = [510, 810, 1110, 1410];
  return (
    <>
      <div style={{position: 'absolute', left: 0, width: 1920, top: 150, textAlign: 'center', fontFamily: FONT, fontSize: 120, fontWeight: 800, color: C.text, minHeight: 150}}>{title.slice(0, n1)}</div>
      <div style={{position: 'absolute', left: 0, width: 1920, top: 300, textAlign: 'center', fontFamily: FONT, fontSize: 60, fontWeight: 700, color: ACCENT}}>{sub.slice(0, n2)}</div>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: hang, transform: `translateY(${(1 - hang) * -40}px) rotate(${sway}deg)`, transformOrigin: `${px}px ${py}px`}}>
        <Svg>
          <line x1={px} y1={py} x2={px} y2={rodY} stroke={C.dim} strokeWidth={3} />
          <line x1={660} y1={rodY} x2={1260} y2={rodY} stroke={C.slate} strokeWidth={7} strokeLinecap="round" />
          {[660, 1260].map(x => <g key={x}>
            <line x1={x} y1={rodY} x2={x} y2={lowY} stroke={C.dim} strokeWidth={3} />
            <line x1={x - 150} y1={lowY} x2={x + 150} y2={lowY} stroke={C.slate} strokeWidth={6} strokeLinecap="round" />
          </g>)}
          {cx.map(x => <line key={x} x1={x} y1={lowY} x2={x} y2={cardTop} stroke={C.dim} strokeWidth={3} />)}
        </Svg>
        {cx.map((x, i) => {
          const t = turns.find(tt => tt.i === i)!;
          const p = S.on(t.at, t.d || 0) ? S.sp(t.at, t.d || 0, {damping: 14, stiffness: 120}) : 0;
          const ang = Math.min(180, p * 180);
          return (
            <div key={i} style={{position: 'absolute', left: x - cw / 2, top: cardTop, width: cw, height: ch, perspective: 900}}>
              <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${ang}deg)`}}>
                {/* back: face-down copper pattern */}
                <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', borderRadius: 16, border: `3px solid ${ACCENT}`, background: `repeating-linear-gradient(45deg, ${rgba(ACCENT, 0.22)} 0 12px, ${rgba(ACCENT, 0.08)} 12px 24px)`}} />
                {/* face */}
                <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', borderRadius: 16, border: `3px solid ${i === 1 ? C.amber : C.slate}`, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, fontFamily: FONT, fontWeight: 800, fontSize: i === 3 ? 36 : 44, color: i === 1 ? C.amber : C.text}}>
                  {i === 1 ? <svg width={44} height={44}><circle cx={22} cy={22} r={17} fill="none" stroke={C.amber} strokeWidth={6} /></svg> : null}{faces[i]}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

// ================================================================ S0101 Toolkit A: search trees, a peg board and a dropped token
export const S0101: React.FC = () => {
  const S = useS();
  const pos = tree7(1480, 330, 80, 150);
  const show = [50, 30, 70, 20, 40];
  const edges: [number, number][] = [[50, 30], [50, 70], [30, 20], [30, 40]];
  // the token: above 50 → glance off 50 to the left → off 30 to the right → rest on 40
  const f0 = S.at('cmp');
  const kx = [1480, 1480, 1320, 1400], ky = [210, 330 - 48, 480 - 48, 630 - 48];
  const tt = [f0, f0 + 14, f0 + 30, f0 + 46];
  const seg = tt.findIndex((t, i) => i < 3 && S.f < tt[i + 1]);
  let tx = kx[3], ty = ky[3];
  if (S.f < f0) { tx = kx[0]; ty = ky[0]; }
  else if (seg >= 0) { const u = clamp01((S.f - tt[seg]) / (tt[seg + 1] - tt[seg])); tx = lerp(kx[seg], kx[seg + 1], u); ty = lerp(ky[seg], ky[seg + 1], u) - Math.sin(u * Math.PI) * (seg === 0 ? 0 : 40); }
  const tokO = S.on('cmp') ? S.lin('cmp', 6) : 0;
  const flash = (t: number) => S.f >= t ? interpolate(S.f, [t, t + 4, t + 26, t + 34], [0, 1, 1, 0], CL) : 0;
  const dimR = S.on('discard') ? S.lin('discard', 12) : 0, dimL = S.on('discard', 12) ? S.lin('discard', 12, 12) : 0;
  const ruleP = S.on('keep') ? ez(S, 'keep', 20) : 0;
  const nodeO = (v: number) => (v === 70 ? 1 - 0.7 * dimR : v === 20 ? 1 - 0.7 * dimL : 1);
  const boardO = S.on('kit') ? S.lin('kit', 14, 6) : 0;
  return (
    <>
      <Toolkit title="Search trees" w={1000} s={31} rows={[
        {at: 'def', k: 'A binary search tree', t: <>is empty, or a node: a value, a left subtree, a right subtree.</>},
        {at: 'rule', k: 'The rule:', t: <>everything in the left subtree is smaller than the node; everything in the right is larger.</>},
        {at: 'search', k: 'Search:', t: <>compare with the node; go left or right; each comparison discards a whole subtree.</>},
        {at: 'order', k: 'In order', t: <>(left, node, right), the values come out sorted.</>},
        {at: 'inv', k: 'The rule is a property of the data, not of the C type:', t: <>an invariant the code must keep.</>},
      ]} />
      <div style={{position: 'absolute', inset: 0, opacity: boardO}}>
        {/* the board */}
        <div style={{position: 'absolute', left: 1160, top: 250, width: 640, height: 500, borderRadius: 22, background: rgba(C.panel2, 0.7), border: `2px solid ${rgba(C.line, 0.9)}`}} />
        <Edges pos={pos} edges={edges} r={30} c={rgba(C.slate, 0.35)} w={8} each={(a, b) => ({o: Math.min(nodeO(a), nodeO(b))})} />
        {/* open slots under the bottom row */}
        {[{x: 1240, y: 690}, {x: 1400, y: 690}, {x: 1560, y: 540}, {x: 1720, y: 540}].map((q, i) => <div key={i} style={{position: 'absolute', left: q.x - 26, top: q.y - 10, width: 52, height: 20, borderRadius: 10, border: `2px dashed ${rgba(C.dim, 0.6)}`, opacity: i < 2 ? 1 : 1 - 0.7 * dimR}} />)}
        {show.map(v => <TNode key={v} p={pos[v]} v={String(v)} r={30} c={C.slate} fill={rgba(C.slate, 0.22)} s={26} o={nodeO(v)} />)}
        <Lab x={1180} y={262} s={24} c={C.dim}>peg board</Lab>
        <Illus x={1640} y={262} />
        {/* bounce flashes */}
        <Lab x={1520} y={262 + 34} s={26} c={INK.int} o={flash(tt[1])} style={{fontFamily: MONO}}>40 &lt; 50</Lab>
        <Lab x={1190} y={400} s={26} c={INK.int} o={flash(tt[2])} style={{fontFamily: MONO}}>40 &gt; 30</Lab>
        {/* the token */}
        {tokO > 0 ? <TNode p={{x: tx, y: ty}} v="40" r={24} c={INK.int} fill={rgba(INK.int, 0.5)} s={22} o={tokO} /> : null}
        {/* the rule, kept by the code */}
        {ruleP > 0 ? <>
          <Svg><line x1={1180} y1={790} x2={1180 + 600 * ruleP} y2={790} stroke={C.gold} strokeWidth={4} strokeDasharray="12 10" /></Svg>
          <Lab x={1180} y={806} w={620} s={27} c={C.gold} o={ruleP}><span style={{fontFamily: MONO}}>left &lt; node &lt; right</span>: kept by the code, not by the type</Lab>
        </> : null}
      </div>
    </>
  );
};

// ================================================================ S0102 Toolkit B: functions as arguments, a cartridge slot
const CODE_B = `typedef int (*RelFn)(int, int);           /* pointer to a function */
int lss(int a, int b) { return a < b; }
int afunction(int a, int b, RelFn cmp) { return (*cmp)(a, b); }

afunction(3, 5, &lss)    /* 1 */
afunction(5, 3, &lss)    /* 0 */`;
export const S0102: React.FC = () => {
  const S = useS();
  const show = (i: number) => i === 0 ? S.lin('td', 14) : i <= 2 ? S.lin('pass', 14, (i - 1) * 6) : i === 3 ? 1 : i === 4 ? S.lin('r1', 10) : S.lin('r2', 10);
  // console geometry
  const kx = 1400, ky = 520, kw = 340, kh = 190;      // console body
  const slotX = kx + kw / 2 - 60, slotY = ky - 18;      // slot on its top
  const ins = S.on('pass') ? S.sp('pass', 0, {damping: 13, stiffness: 120}) : 0;
  const ej = S.on('diff') ? S.sp('diff', 0, {damping: 12, stiffness: 140}) : 0;
  const cartX = lerp(1560, slotX, ins), cartY = lerp(250, slotY - 90, ins) - ej * 50;
  const click = S.on('pass', 12) ? interpolate(S.f, [S.at('pass', 12), S.at('pass', 16), S.at('pass', 22)], [0, 1, 0], CL) : 0;
  const pairs = [{at: 'r1', a: '3, 5', r: '1'}, {at: 'r2', a: '5, 3', r: '0'}];
  return (
    <>
      <Toolkit title="Functions as arguments" w={1140} s={31} rows={[
        {at: 'kit', d: 6, k: 'C passes a function', t: <>by passing a pointer to it, and calls through the pointer.</>},
        {at: 'td', k: 'A typedef', t: <>names the pointer type: {m('RelFn')} points to a function from two ints to an int.</>},
      ]} />
      <Listing x={L.left} y={480} w={1140} s={26} code={CODE_B} lang="c" show={show} />
      {/* the console */}
      <div style={{position: 'absolute', left: kx, top: ky, width: kw, height: kh, borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${C.slate}`, boxShadow: '0 18px 40px rgba(0,0,0,0.45)', color: C.text}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700}}>afunction</div>
      </div>
      <div style={{position: 'absolute', left: slotX - 10, top: slotY, width: 140, height: 30, borderRadius: 6, background: '#05070f', border: `3px solid ${C.slate}`, boxShadow: `0 0 ${18 * click}px ${rgba(INK.fn, click)}`}} />
      <Lab x={slotX + 150} y={slotY - 4} s={26} c={C.dim} style={{fontFamily: MONO}}>cmp</Lab>
      {/* a second, unlabelled cartridge rising behind (illustration) */}
      {ej > 0 ? <>
        <div style={{position: 'absolute', left: slotX + 150, top: slotY - 120 - 40 * ej, width: 120, height: 100, borderRadius: 10, border: `3px dashed ${INK.fn}`, opacity: ej}} />
        <Illus x={slotX + 140} y={slotY - 210 - 40 * ej} o={ej} />
      </> : null}
      {/* the lss cartridge */}
      <div style={{position: 'absolute', left: cartX, top: cartY, width: 120, height: 104, borderRadius: 10, background: rgba(INK.fn, 0.3), border: `3px solid ${INK.fn}`, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 16, boxSizing: 'border-box', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>lss</div>
      {/* inputs in, results out */}
      {pairs.map((pp, i) => {
        if (!S.on(pp.at)) return null;
        const p = ez(S, pp.at, 16), r = S.lin(pp.at, 8, 14);
        const y = ky + 40 + i * 70;
        return <React.Fragment key={i}>
          <Mono x={lerp(kx - 160, kx - 120, p)} y={y} s={32} c={INK.int} o={clamp01(p * 2) * (i === 0 && S.on('r2') ? 0.4 : 1)}>{pp.a}</Mono>
          <Mono x={kx + kw + 22} y={y} s={36} c={C.green} o={r * (i === 0 && S.on('r2') ? 0.5 : 1)}>{pp.r}</Mono>
        </React.Fragment>;
      })}
    </>
  );
};

// ================================================================ S0103 Problem 1, card 1: the type
export const S0103: React.FC = () => (
  <QScene k={1} n={4} part={1} parts={4} s={44} text={[
    'An integer binary search tree is empty, or a root holding an integer, a left subtree whose elements are all smaller, and a right subtree whose elements are all larger. Using ',
    {t: 'structures and pointers', c: INK.int, at: 'sp'}, ', declare a C type for these trees.',
  ]} />
);

// ================================================================ S0104 W1: the type, an x-ray sweep through a node
const CODE_W1 = `typedef struct Node {
  int val;
  struct Node *left, *right;
} Node;
typedef Node *Tree;                 /* NULL is the empty tree */

typedef int  (*RelFn)(int, int);    /* equality, ordering */
typedef void (*PrintFn)(int);       /* prints one element */`;
export const S0104: React.FC = () => {
  const S = useS();
  // sweep 1 on {node}, sweep 2 on {cant}
  const sw1 = S.on('node') ? S.lin('node', 34) : 0;
  const sw2 = S.on('cant') ? S.lin('cant', 30) : 0;
  const show = (i: number) => i <= 3 ? clamp01(sw1 * 4 - i) : i === 4 ? S.lin('tree', 14) : i === 5 ? 1 : S.lin('fns', 14, (i - 6) * 8);
  const cx = 1500, cy = 380, R = 150;
  const top = cy - R, band = (p: number) => top + p * 2 * R;
  const inside = clamp01(sw1 * 1.25);            // how much of the inside is revealed (top to bottom)
  const arr = S.on('node', 30) ? S.ease('node', 14, 30) : 0;
  const nul = S.on('null') ? S.sp('null') : 0;
  const q = S.on('cant', 16) ? S.lin('cant', 10, 16) : 0;
  const comp = [{t: 'val', c: INK.int}, {t: 'left', c: C.slate}, {t: 'right', c: C.slate}];
  const cw = 92;
  return (
    <>
      <QStrip k={1} n={4} part={1} parts={4} text={STRIP.q11} shrink />
      <Listing x={L.left} y={L.workTop + 10} w={1120} s={28} code={CODE_W1} lang="c" show={show} />
      {/* the node, plain teal until the x-ray reveals its compartments */}
      <div style={{position: 'absolute', left: cx - R, top: cy - R, width: 2 * R, height: 2 * R, borderRadius: '50%', border: `4px solid ${INK.int}`, background: rgba(INK.int, 0.1), overflow: 'hidden', color: C.text}}>
        <div style={{position: 'absolute', left: R - 1.5 * cw, top: R - 40, width: 3 * cw, height: 80, display: 'flex', clipPath: `inset(0 0 ${(1 - inside) * 100}% 0)`}}>
          {comp.map((cc, i) => <div key={i} style={{width: cw, height: 80, boxSizing: 'border-box', border: `3px solid ${cc.c}`, background: rgba(cc.c, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700}}>{cc.t}</div>)}
        </div>
        {q > 0 ? <div style={{position: 'absolute', left: R + 18, top: R + 46, fontFamily: FONT, fontSize: 56, fontWeight: 800, color: C.dim, opacity: q}}>?</div> : null}
      </div>
      <Lab x={cx - R} y={cy - R - 44} w={2 * R} center s={26} c={INK.int}>a node</Lab>
      <Lab x={cx + R + 14} y={cy + 50} s={26} c={C.dim} o={q}>ordering?<br />not in here</Lab>
      {/* the x-ray band */}
      {[sw1, sw2].map((p, i) => p > 0 && p < 1 ? <div key={i} style={{position: 'absolute', left: cx - R - 40, top: band(p) - 14, width: 2 * R + 80, height: 28, background: `linear-gradient(180deg, transparent, ${rgba('#ffffff', 0.5)}, transparent)`, borderRadius: 14}} /> : null)}
      {/* the pointers to two smaller nodes; the right one becomes NULL */}
      <Svg>
        <Arrow x1={cx} y1={cy + 40} x2={cx - 150} y2={cy + 240} at="node" d={30} color={C.slate} w={5} />
        <Arrow x1={cx + cw} y1={cy + 40} x2={cx + 150} y2={cy + 240} at="node" d={30} color={C.slate} w={5} />
      </Svg>
      <TNode p={{x: cx - 150, y: cy + 290}} v="" r={44} o={arr} />
      <TNode p={{x: cx + 150, y: cy + 290}} v="" r={44} o={arr * (1 - nul)} />
      {nul > 0 ? <>
        <Svg>
          <line x1={cx + 110} y1={cy + 250} x2={cx + 190} y2={cy + 250} stroke={C.slate} strokeWidth={6} opacity={nul} />
          {[0, 1, 2, 3].map(k => <line key={k} x1={cx + 116 + k * 22} y1={cy + 254} x2={cx + 104 + k * 22} y2={cy + 270} stroke={C.slate} strokeWidth={3} opacity={nul} />)}
        </Svg>
        <Mono x={cx + 112} y={cy + 278} s={28} c={C.slate} o={nul}>NULL</Mono>
      </> : null}
      <Answer x={L.left} y={650} w={1120} at="fns" d={24} s={29}>A node is an integer and two pointers; a tree is a pointer to its root; {m('NULL', C.text)} is the empty tree.</Answer>
      <Lab x={L.left} y={800} w={1050} s={27} c={C.dim} o={S.on('inv') ? S.lin('inv', 14) : 0} weight={600}><i>The ordering is not in the type. It is a data invariant that {m('insert', C.dim)} must keep.</i></Lab>
    </>
  );
};

// ================================================================ S0105 Problem 1, card 2: member
export const S0105: React.FC = () => (
  <QScene k={1} n={4} part={2} parts={4} s={40} text={[
    {t: 'Write ', }, {t: 'member(tree, value, ', mono: true}, {t: 'eq', mono: true, c: INK.fn, at: 'fns'}, {t: ', ', mono: true}, {t: 'lt', mono: true, c: INK.fn, at: 'fns'}, {t: ')', mono: true},
    ', which reports whether value appears in the tree. The equality test and the ordering are passed in as functions, so the same code works for a tree ordered by "less than" or by "greater than". Pass the equality in even though, for integers, it seems unnecessary.',
  ]} />
);

// ================================================================ S0106 W2: member, a trail of footprints
const CODE_MEM = `int member(Tree t, int v, RelFn eq, RelFn lt) {
  while (t != NULL) {
    if ((*eq)(v, t->val)) return 1;
    t = (*lt)(v, t->val) ? t->left : t->right;
  }
  return 0;
}`;
/** Footprints along a polyline, each appearing at its frame; side alternates. */
const Trail: React.FC<{pts: P[]; times: number[]; o?: number; c?: string}> = ({pts, times, o = 1, c = C.gold}) => {
  const S = useS();
  const steps: {x: number; y: number; a: number; f: number; k: number}[] = [];
  let k = 0;
  for (let i = 0; i + 1 < pts.length; i++) {
    const A = pts[i], B = pts[i + 1], n = 4;
    const ang = Math.atan2(B.y - A.y, B.x - A.x);
    for (let j = 0; j < n; j++) {
      const u = (j + 0.5) / n, side = k % 2 ? 1 : -1;
      steps.push({x: lerp(A.x, B.x, u) - Math.sin(ang) * 9 * side, y: lerp(A.y, B.y, u) + Math.cos(ang) * 9 * side, a: ang * 180 / Math.PI + 90, f: lerp(times[i], times[i + 1], u), k: k++});
    }
  }
  return <Svg>{steps.map(s => S.f >= s.f ? <ellipse key={s.k} cx={s.x} cy={s.y} rx={6} ry={10} fill={c} opacity={o * S.lin(s.f, 4)} transform={`rotate(${s.a} ${s.x} ${s.y})`} /> : null)}</Svg>;
};
export const S0106: React.FC = () => {
  const S = useS();
  const pos = tree7(1440, 300, 95, 140);
  // trail 1: 50 → 30 → 40 (found)
  const t1 = [S.at('start'), S.at('left'), S.at('right')];
  const out1 = S.on('miss') ? S.lin('miss', 10) : 0;
  const ring = S.on('found') ? S.sp('found') : 0;
  // trail 2: 50 → 30 → 40 → off 40's right edge to a broken ledge
  const fm = S.at('miss');
  const ledge = {x: pos[40].x + 70, y: pos[40].y + 120};
  const t2 = [fm, fm + 8, fm + 16, fm + 26];
  const ledO = S.on('miss', 24) ? S.lin('miss', 8, 24) : 0;
  const nodeAt = [S.at('start'), S.at('left'), S.at('right'), fm, fm + 8, fm + 16];
  const stepAt = [S.at('left'), S.at('right'), fm + 8, fm + 16, fm + 26];
  const hl = [...nodeAt.map(f => ({at: f, a: 3, b: 3, c: C.gold, until: f + 10})), ...stepAt.map(f => ({at: f - 4, a: 4, b: 4, c: C.gold, until: f + 6})),
    {at: S.at('fall'), a: 6, b: 6, c: C.gold, until: S.at('found')}];
  hl.sort((a, b) => a.at - b.at);
  const res = S.on('miss') ? OUT.mem1 : S.on('found') ? OUT.mem1.split(',')[0] : '';
  return (
    <>
      <QStrip k={1} n={4} part={2} parts={4} text={STRIP.q12} shrink />
      <Listing x={L.left} y={L.workTop + 10} w={1000} s={28} code={CODE_MEM} lang="c" hl={hl} />
      <Edges pos={pos} edges={EDGES7} r={38} c={rgba(C.slate, 0.5)} />
      <Trail pts={[{x: pos[50].x, y: pos[50].y - 60}, pos[50], pos[30], pos[40]]} times={[t1[0], t1[0] + 8, t1[1] + 10, t1[2] + 10]} o={1 - out1} />
      {S.on('miss') ? <Trail pts={[{x: pos[50].x, y: pos[50].y - 60}, pos[50], pos[30], pos[40], ledge]} times={[fm - 6, ...t2]} c={C.amber} /> : null}
      {[50, 30, 70, 20, 40, 60, 80].map(v => <TNode key={v} p={pos[v]} v={String(v)} r={38} s={28} fill="#12203a" ring={v === 40 ? ring * (1 - out1) : 0} />)}
      {ledO > 0 ? <>
        <Svg>
          <path d={`M${ledge.x - 50},${ledge.y + 18} L${ledge.x - 6},${ledge.y + 18} L${ledge.x + 4},${ledge.y + 30} L${ledge.x + 14},${ledge.y + 14} L${ledge.x + 50},${ledge.y + 18}`} fill="none" stroke={C.slate} strokeWidth={5} opacity={ledO} />
        </Svg>
        <Mono x={ledge.x - 36} y={ledge.y + 34} s={26} c={C.slate} o={ledO}>NULL</Mono>
      </> : null}
      <Pane x={L.left} y={540} w={1000} s={28} term lang="plain" lines={[
        ...(res ? [{t: res, reply: true}] : [{t: ' ', reply: true}]),
        S.on('empty') ? {t: OUT.memEmpty, reply: true} : {t: ' ', reply: true},
      ]} />
      <Answer x={L.left} y={730} w={1000} at="empty" d={20} s={30}>Compare, then step left or right; reaching {m('NULL', C.text)} means not found.</Answer>
      <Lab x={1100} y={880} s={26} c={C.dim}>tree built from 50, 30, 70, 20, 40, 60, 80 (30 again ignored)</Lab>
    </>
  );
};

// ================================================================ S0107 W3: the ordering is a parameter, a hinge
export const S0107: React.FC = () => {
  const S = useS();
  const rot = S.on('mirror') ? 180 * S.ease('mirror', 36) : 0;
  const mir = rot > 90;
  const pos = tree7(700, 330, 105, 150, mir);
  const sw = S.on('gtr') ? S.lin('gtr', 12) : 0;
  const seam = S.on('promise') ? S.lin('promise', 14) : 0;
  const ang = mir ? rot - 180 : rot;
  return (
    <>
      <QStrip k={1} n={4} part={2} parts={4} text={STRIP.q12} />
      {/* the hinge through 50 */}
      <Svg>
        <line x1={700} y1={250} x2={700} y2={720} stroke={seam > 0 ? rgba(C.dim, 0.5 + 0.5 * seam) : C.gold} strokeWidth={seam > 0 ? 4 : 6} strokeDasharray={seam > 0.5 ? '12 12' : undefined} />
      </Svg>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1400, height: 1080, perspective: 1600, perspectiveOrigin: '700px 450px'}}>
        <div style={{position: 'absolute', inset: 0, transform: `rotateY(${ang}deg)`, transformOrigin: '700px 0'}}>
          <Edges pos={pos} edges={EDGES7} r={40} c={rgba(C.slate, 0.55)} />
          {[50, 30, 70, 20, 40, 60, 80].map(v => <TNode key={v} p={pos[v]} v={String(v)} r={40} s={30} />)}
        </div>
      </div>
      <div style={{position: 'absolute', left: 560, top: 760, width: 280, textAlign: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: INK.fn}}>
        <span style={{opacity: 1 - sw}}>lss</span><span style={{position: 'absolute', left: 0, right: 0, opacity: sw}}>gtr</span>
      </div>
      <Lab x={560} y={820} w={280} center s={26} c={C.dim}>ordering passed in</Lab>
      <Pane x={1180} y={300} w={640} s={27} term lang="plain" lines={[
        {t: OUT.asc, reply: true},
        S.on('desc') ? {t: OUT.desc, reply: true, c: INK.fn} : {t: ' ', reply: true},
      ]} />
      <Lab x={1180} y={480} w={620} s={27} c={C.dim} o={seam} weight={600}><i>Search a tree with the ordering it was built with; nothing checks this.</i></Lab>
      <Lab x={1180} y={620} w={620} s={26} c={C.dim} o={sw}>same {m('insert')} and {m('printtree')}, given {m('gtr', INK.fn)} ({m('a > b', C.text)}) in place of {m('lss', INK.fn)}</Lab>
    </>
  );
};
