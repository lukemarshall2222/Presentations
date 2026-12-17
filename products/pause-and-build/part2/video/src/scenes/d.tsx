// Chapter 3: Toolkit D (void * and casts), Problem 3 (any element type: coat check, periscopes, a turning prism).
import React from 'react';
import {interpolate} from 'remotion';
import {cylinder} from '@remotion/effects/cylinder';
import {C, FONT, MONO, rgba, useS, Arrow, Svg, CL} from '../kit';
import {L, INK, QScene, QStrip, Answer, Takeaway, Toolkit, Listing, Pane, Lab, Mono, Illus, Fx, ez, lerp, clamp01, typedN} from '../series';
import {m, TNode, Edges, STRIP, P} from '../p2';
import {OUT} from '../data';

// ================================================================ S0301 Toolkit D: void * and casts, grey envelopes
const Envelope: React.FC<{x: number; y: number; open: number; label?: string; labelP?: number; o?: number; children?: React.ReactNode}> = ({x, y, open, label, labelP = 0, o = 1, children}) => {
  const w = 260, h = 170;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, color: C.text}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: '#6b7590', border: `3px solid ${C.slate}`}} />
      <div style={{position: 'absolute', left: 16, bottom: 14, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: '#1b2236'}}>0x…</div>
      {/* the flap */}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', transformOrigin: '50% 0', transform: `scaleY(${1 - 2 * open})`}} width={w} height={h}>
        <path d={`M3,3 L${w / 2},${h * 0.55} L${w - 3},3 Z`} fill="#56607a" stroke={C.slate} strokeWidth={3} />
      </svg>
      {/* the card inside rises out as the flap opens */}
      <div style={{position: 'absolute', left: 30, top: 30 - 160 * open, width: w - 60, height: 110, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: open > 0.05 ? 1 : 0}}>{children}</div>
      {label ? <div style={{position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center', fontFamily: '"Comic Sans MS", cursive', fontStyle: 'italic', fontSize: 44, fontWeight: 800, color: INK.fn, clipPath: `inset(0 ${(1 - labelP) * 100}% 0 0)`}}>{label}</div> : null}
    </div>
  );
};
export const S0301: React.FC = () => {
  const S = useS();
  const conv = S.on('conv') ? ez(S, 'conv', 24) : 0;
  const lab1 = S.on('cast') ? S.lin('cast', 14) : 0, open1 = S.on('cast', 14) ? S.ease('cast', 18, 14) : 0;
  const lab2 = S.on('trust') ? S.lin('trust', 14) : 0, open2 = S.on('trust', 14) ? S.ease('trust', 18, 14) : 0;
  const card = (t: string, c: string, mono = true) => <div style={{padding: '10px 26px', borderRadius: 10, background: rgba(c, 0.3), border: `3px solid ${c}`, fontFamily: mono ? MONO : FONT, fontSize: 40, fontWeight: 700, color: C.text}}>{t}</div>;
  const o = S.on('addr') ? S.lin('addr', 12) : 0;
  return (
    <>
      <Toolkit title={<>{m('void *', C.text)} and casts</> as any} w={1020} s={32} rows={[
        {at: 'addr', k: <>{m('void *')} is an address with no type.</>, t: <>Any object's address converts to it and back.</>},
        {at: 'cast', k: 'To use what it points to,', t: <>cast it back first: {m('*(const int *)p')}.</>},
        {at: 'trust', k: 'The compiler takes the cast on trust.', t: ''},
      ]} />
      {/* the two objects slide into two identical envelopes */}
      {conv < 1 ? <>
        <div style={{position: 'absolute', left: lerp(1220, 1250, conv), top: lerp(250, 470, conv), opacity: o * (1 - conv)}}>{card('40', INK.int)}</div>
        <div style={{position: 'absolute', left: lerp(1560, 1570, conv), top: lerp(250, 470, conv), opacity: o * (1 - conv)}}>{card('fig', INK.str)}</div>
      </> : null}
      <Envelope x={1180} y={460} open={open1} label="int" labelP={lab1} o={o}>{card('40', INK.int)}</Envelope>
      <Envelope x={1520} y={460} open={open2} label="int" labelP={lab2} o={o * (S.on('conv') ? 1 : 0.0)}>{card('fig', INK.str)}</Envelope>
      {open2 > 0.5 ? <Lab x={1520} y={650} w={300} center s={26} c={INK.bad} o={open2}>labelled int, holds a word</Lab> : null}
      <Illus x={1180} y={700} o={o} />
    </>
  );
};

// ================================================================ S0302 Problem 3: any element type
export const S0302: React.FC = () => {
  const S = useS();
  const hint = 'Hint: make every element the same size, and forget its type.';
  const n = S.on('hint') ? typedN(S, hint.length, S.at('hint'), S.at('try', -4)) : 0;
  return (
    <QScene k={3} n={4} s={42} end="hint" text={[
      'Now suppose the element types are not known in advance: you are writing a library, and its users will choose their own. Declare a tree type for elements of any type, rewrite ', {t: 'member', mono: true}, ', ', {t: 'insert', mono: true}, ' and ', {t: 'printtree', mono: true}, ' for it, and test them with integers, strings and one more kind of data.',
    ]}>
      <div style={{marginTop: 22, fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.dim, minHeight: 44}}><i>{hint.slice(0, n)}</i></div>
    </QScene>
  );
};

// ================================================================ S0303 W1: every element becomes an address, a coat check
const CODE_V = `typedef struct Node { void *val; struct Node *left, *right; } Node;
typedef Node *Tree;
typedef int  (*RelFn)(const void *, const void *);
typedef void (*PrintFn)(const void *);

int member(Tree t, const void *v, RelFn eq, RelFn lt) {
  while (t != NULL) {
    if ((*eq)(v, t->val)) return 1;
    t = (*lt)(v, t->val) ? t->left : t->right;
  }
  return 0;
}`;
export const S0303: React.FC = () => {
  const S = useS();
  const counterY = 470;
  // the three objects, their rack hooks, and their tickets
  const objs = [
    {w: 80, el: <div style={{width: 80, height: 70, borderRadius: 10, background: rgba(INK.int, 0.3), border: `3px solid ${INK.int}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>40</div>},
    {w: 220, el: <div style={{width: 220, height: 56, borderRadius: 28, background: rgba(INK.str, 0.3), border: `3px solid ${INK.str}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>"apple"</div>},
    {w: 200, el: <div style={{width: 200, height: 84, borderRadius: 10, background: rgba(C.slate, 0.22), border: `3px solid ${C.slate}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text}}><span>Ines</span><span style={{color: C.dim}}>Hale</span></div>},
  ];
  const queueX = [130, 250, 500], queueY = 520;
  const rackX = [150, 300, 560], rackY = 290;
  const tickX = [140, 330, 520], tickY = 560;
  const nodeX = [110, 330, 550], nodeY = 680;
  const hand = (i: number) => S.on('size', i * 14) ? S.ease('size', 20, i * 14) : 0;
  const tick = (i: number) => S.on('size', i * 14 + 14) ? S.sp('size', i * 14 + 14) : 0;
  const slide = (i: number) => S.on('node', i * 6) ? S.ease('node', 20, i * 6) : 0;
  const lines = S.on('stay') ? S.lin('stay', 16) : 0;
  const o = S.on('code') ? S.lin('code', 10) : 0;
  return (
    <>
      <QStrip k={3} n={4} text={STRIP.q3} shrink />
      <Listing x={780} y={L.workTop + 10} w={1040} s={24} code={CODE_V} lang="c" o={o} hl={[{at: 'node', a: 1, b: 1, c: C.slate, until: 'stay'}]} />
      <Lab x={780} y={690} w={1040} s={26} c={C.dim} o={o} weight={600}><i>{m('insert', C.dim)} and {m('printtree', C.dim)}: the same bodies again, with {m('void *', C.dim)} values.</i></Lab>
      {/* the rack and the counter */}
      <Svg>
        <line x1={110} y1={rackY - 40} x2={730} y2={rackY - 40} stroke={C.slate} strokeWidth={6} strokeLinecap="round" opacity={o} />
        {rackX.map((x, i) => <path key={i} d={`M${x + objs[i].w / 2},${rackY - 40} l0,22`} stroke={C.slate} strokeWidth={4} opacity={o} />)}
        <rect x={100} y={counterY} width={640} height={22} rx={6} fill={rgba(C.gold, 0.35)} stroke={C.gold} strokeWidth={3} opacity={o} />
      </Svg>
      <Lab x={110} y={counterY - 38} s={26} c={C.gold} o={o}>coat check</Lab>
      <Lab x={110} y={rackY - 90} s={24} c={C.dim} o={o}>the caller's objects stay here</Lab>
      {objs.map((ob, i) => {
        const p = hand(i);
        return <div key={i} style={{position: 'absolute', left: lerp(queueX[i], rackX[i], p), top: lerp(queueY + 120, rackY - 18, p) - Math.sin(p * Math.PI) * 40, opacity: o}}>{ob.el}</div>;
      })}
      {/* tickets: one fixed width, all alike */}
      {[0, 1, 2].map(i => {
        const t = tick(i), sl = slide(i);
        if (t <= 0) return null;
        const x = lerp(tickX[i], nodeX[i] + 14, sl), y = lerp(tickY, nodeY + 12, sl);
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: 130, height: 48, borderRadius: 8, background: '#6b7590', border: `3px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: '#10162a', opacity: clamp01(t * 2), transform: `scale(${0.7 + 0.3 * t})`}}>void * {i + 1}</div>;
      })}
      {/* three small nodes: val | left | right */}
      {S.on('node') ? [0, 1, 2].map(i => (
        <div key={i} style={{position: 'absolute', left: nodeX[i], top: nodeY, width: 210, height: 72, display: 'flex', opacity: S.lin('node', 10, i * 4)}}>
          {[{t: '', w: 158}, {t: '', w: 26}, {t: '', w: 26}].map((c, k) => <div key={k} style={{width: c.w, height: 72, boxSizing: 'border-box', border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.06)}} />)}
        </div>
      )) : null}
      {S.on('node') ? <Lab x={110} y={nodeY + 82} s={24} c={C.dim} o={S.lin('node', 10)}>three nodes: each {m('val', C.dim)} holds a ticket</Lab> : null}
      {lines > 0 ? <Svg>{[0, 1, 2].map(i => <line key={i} x1={nodeX[i] + 79} y1={nodeY + 12} x2={rackX[i] + objs[i].w / 2} y2={rackY + 60} stroke={C.gold} strokeWidth={2.5} strokeDasharray="6 7" opacity={0.8 * lines} />)}</Svg> : null}
      <Answer x={L.left} y={800} w={L.width} at="stay" d={20} s={27}>The node stores a {m('void *', C.text)}: every element is one address wide and of no known type. The objects stay wherever the caller put them.</Answer>
    </>
  );
};

// ================================================================ S0304 W2: the caller's functions cast, periscopes
const CODE_CAST = `static int lti(const void *a, const void *b)
  { return *(const int *)a < *(const int *)b; }
static int lts(const void *a, const void *b)
  { return strcmp((const char *)a, (const char *)b) < 0; }

typedef struct { char *first, *last; } Person;
static int ltp(const void *a, const void *b)
  { return strcmp(((const Person *)a)->last, ((const Person *)b)->last) < 0; }`;
const Periscope: React.FC<{x: number; y: number; name: string; cast: string; c: string; up: number; seen: React.ReactNode; o?: number}> = ({x, y, name, cast, c, up, seen, o = 1}) => {
  const lift = 150 * up;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 520, height: 300, opacity: o, color: C.text}}>
      {/* the ticket it looks through */}
      <div style={{position: 'absolute', left: 20, top: 210, width: 130, height: 50, borderRadius: 8, background: '#6b7590', border: `3px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: '#10162a'}}>void *</div>
      {/* tube */}
      <div style={{position: 'absolute', left: 70, top: 200 - lift, width: 30, height: 20 + lift, background: rgba(c, 0.35), border: `3px solid ${c}`, borderBottom: 'none', boxSizing: 'border-box'}} />
      {/* upper lens, labelled with the cast; the eyepiece shows what is beneath */}
      <div style={{position: 'absolute', left: 70, top: 160 - lift, width: 300, height: 56, borderRadius: 10, background: rgba(c, 0.18), border: `3px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: c}}>{cast}</div>
      <div style={{position: 'absolute', left: 390, top: 160 - lift, width: 120, height: 56, borderRadius: 28, border: `3px solid ${c}`, background: '#0b1226', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
        <div style={{opacity: up > 0.6 ? 1 : 0.3 + 0.7 * up}}>{seen}</div>
      </div>
      <div style={{position: 'absolute', left: 180, top: 220, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>{name}</div>
    </div>
  );
};
export const S0304: React.FC = () => {
  const S = useS();
  const upAt = (k: string, next: string | null) => {
    if (!S.on(k)) return 0;
    const u = S.ease(k, 16);
    return next && S.on(next) ? lerp(u, 0.35, S.ease(next, 16)) : u;
  };
  const o = S.on('code') ? S.lin('code', 10) : 0;
  return (
    <>
      <QStrip k={3} n={4} text={STRIP.q3} />
      <Listing x={L.left} y={L.workTop} w={1210} s={24} code={CODE_CAST} lang="c" o={o}
        hl={[{at: 'ci', a: 1, b: 2, c: INK.int, until: 'cs'}, {at: 'cs', a: 3, b: 4, c: INK.str, until: 'cp'}, {at: 'cp', a: 6, b: 8, c: C.slate, until: 'eq'}]} />
      <Lab x={1340} y={L.workTop + 20} w={480} s={27} c={C.dim} o={S.on('eq') ? S.lin('eq', 12) : 0} weight={600}><i>Equality is written the same way: {m('==', C.dim)}, and {m('strcmp(…) == 0', C.dim)}.</i></Lab>
      <Periscope x={90} y={590} name="lti" cast="(const int *)" c={INK.int} up={upAt('ci', 'cs')} seen={<span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: INK.int}}>40</span>} o={o} />
      <Periscope x={680} y={590} name="lts" cast="(const char *)" c={INK.str} up={upAt('cs', 'cp')} seen={<span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: INK.str}}>fig</span>} o={o} />
      <Periscope x={1270} y={590} name="ltp" cast="(const Person *)" c={C.slate} up={upAt('cp', 'eq')} seen={<span style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.text}}><span style={{color: C.dim}}>last:</span> Hale</span>} o={o} />
    </>
  );
};

// ================================================================ S0305 W3: one tree, three runs, a turning prism (cylinder)
const CODE_ONE = `int  member(Tree, const void *,
            RelFn, RelFn);
Tree insert(Tree, void *,
            RelFn, RelFn);
void printtree(Tree, PrintFn);`;
export const S0305: React.FC = () => {
  const S = useS();
  // the cylinder wraps the whole canvas round 360°, so the canvas is twice the panel: the panel fills the front half
  const PW = 860, PH = 430, FXX = 200, PX = FXX + PW / 2, PY = 230;
  const faces = [
    {k: 'Integers', c: INK.int, out: OUT.gInts, tree: ['50', '30', '70', '20', '40']},
    {k: 'Strings', c: INK.str, out: OUT.gStrs, tree: ['pear', 'apple', 'plum', 'fig']},
    {k: 'People', c: C.slate, out: OUT.gPpl, tree: ['Moreno', 'Hale', 'Quist', 'Abara']},
  ];
  // turns: on {strs} (0 → 1) and {ppl} (1 → 2), 45 frames each; first half the old face rolls away, second half the new one rolls in
  const T = 45;
  const turn = (k: string) => S.f >= S.at(k) && S.f < S.at(k) + T ? (S.f - S.at(k)) / T : -1;
  const u1 = turn('strs'), u2 = turn('ppl');
  let face = S.on('ppl', T / 2) ? 2 : S.on('strs', T / 2) ? 1 : 0;
  const u = u1 >= 0 ? u1 : u2 >= 0 ? u2 : -1;
  const rot = u < 0 ? 0 : u < 0.5 ? 100 * (u / 0.5) : -100 * (1 - (u - 0.5) / 0.5);
  const show = S.on('ints') ? S.lin('ints', 12) : 0;
  const her = S.on('her') ? S.lin('her', 10) : 0;
  const f = faces[face];
  const pos: P[] = face === 0 ? [{x: 230, y: 185}, {x: 130, y: 265}, {x: 330, y: 265}, {x: 80, y: 345}, {x: 180, y: 345}] : [{x: 230, y: 185}, {x: 110, y: 265}, {x: 350, y: 265}, {x: 50, y: 345}];
  const ed: [number, number][] = face === 0 ? [[0, 1], [0, 2], [1, 3], [1, 4]] : face === 1 ? [[0, 1], [0, 2], [1, 3]] : [[0, 1], [0, 2], [1, 3]];
  if (face === 1) pos[3] = {x: 180, y: 345};
  const content = (
    <div style={{position: 'relative', width: PW, height: PH, borderRadius: 24, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `4px solid ${f.c}`, boxSizing: 'border-box', color: C.text, opacity: show}}>
      <div style={{position: 'absolute', left: 30, top: 22, fontFamily: FONT, fontSize: 40, fontWeight: 800, color: f.c}}>{f.k}</div>
      <div style={{position: 'absolute', left: 30, top: 90, fontFamily: MONO, fontSize: 24, fontWeight: 700, whiteSpace: 'pre', color: C.text}}>
        {face === 2 ? <>people:  Ben Abara; <span style={{color: her > 0 ? C.gold : C.text, background: her > 0 ? rgba(C.gold, 0.2 * her) : undefined, borderRadius: 6}}>Ines Hale</span>; Rosa Moreno; Tom Quist;{'\n'}         member Hale: 1</> : f.out}
      </div>
      <svg style={{position: 'absolute', left: 120, top: 20, overflow: 'visible'}} width={600} height={PH}>
        {ed.map(([a, b], i) => <line key={i} x1={pos[a].x} y1={pos[a].y} x2={pos[b].x} y2={pos[b].y} stroke={rgba(f.c, 0.6)} strokeWidth={4} />)}
      </svg>
      {f.tree.map((v, i) => <TNode key={v} p={{x: 120 + pos[i].x, y: 20 + pos[i].y}} v={v} r={28} rw={v.length > 2 ? 62 : undefined} s={24} c={f.c} fill={'#141b33'} />)}
      <div style={{position: 'absolute', right: 24, top: 162, width: 330, fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, lineHeight: 1.3}}>
        {face === 0 ? <>ordered by {m('lti', INK.fn)}</> : face === 1 ? <>ordered by {m('lts', INK.fn)}, through {m('strcmp', C.dim)}</> : <>ordered by {m('ltp', INK.fn)}: last names</>}
      </div>
    </div>
  );
  return (
    <>
      <QStrip k={3} n={4} text={STRIP.q3} />
      <Listing x={L.left} y={PY} w={500} s={24} title="one copy" code={CODE_ONE} lang="c" o={S.on('run') ? S.lin('run', 10) : 0} />
      <Lab x={L.left} y={PY + 300} w={500} s={26} c={C.dim} o={S.on('run') ? S.lin('run', 10) : 0}>compiled once; never changes</Lab>
      {rot !== 0
        ? <Fx x={FXX} y={PY} w={2 * PW} h={PH} effects={[cylinder({radius: PW / 2, rotation: rot, shading: 0.5, render: 'front'})]}><div style={{position: 'absolute', left: PW / 2, top: 0}}>{content}</div></Fx>
        : <div style={{position: 'absolute', left: PX, top: PY}}>{content}</div>}
      <Lab x={PX} y={PY + PH + 16} w={1820 - PX} s={26} c={C.dim} o={show} weight={600}><i>The integers are inserted as {m('&nums[k]', C.dim)}, addresses of the caller's array; the search for Hale uses a person with first name {m('?', C.dim)}.</i></Lab>
      <Answer x={L.left} y={770} w={L.width} at="her" d={16} s={28}>One compiled tree, any element type: the type lives only in the functions the caller passes.</Answer>
      <Takeaway at="take" s={27}>A {m('void *', C.text)} makes every element the same size and forgets its type; the caller's functions remember it, and every cast is taken on trust.</Takeaway>
    </>
  );
};
