// Chapter 2: Toolkit C (unions), Problem 2 (StrorIntType; one tree for integers or strings; what goes unchecked).
import React from 'react';
import {interpolate} from 'remotion';
import {chromaticAberration} from '@remotion/effects/chromatic-aberration';
import {C, FONT, MONO, rgba, useS, Arrow, Svg, CL} from '../kit';
import {L, INK, QScene, QStrip, Answer, Takeaway, Toolkit, Listing, Pane, Lab, Mono, Illus, Fx, codeX, codeY, ez, lerp, clamp01} from '../series';
import {m, TNode, Edges, STRIP, P} from '../p2';
import {OUT} from '../data';

// ================================================================ S0201 Toolkit C: unions, a reversible sign board
export const S0201: React.FC = () => {
  const S = useS();
  const f1 = S.on('share') ? S.ease('share', 22) : 0, f2 = S.on('reint') ? S.ease('reint', 22) : 0;
  const ang = 180 * f1 - 180 * f2;
  const word = ang > 90;
  const br = S.on('nothing') ? S.lin('nothing', 16) : 0;
  const cx = 1500, cy = 470, bw = 420, bh = 230;
  const o = S.on('kit') ? S.lin('kit', 14, 6) : 0;
  return (
    <>
      <Toolkit title="Unions" w={1060} s={32} rows={[
        {at: 'share', k: "A union's members share one block of storage,", t: <>as big as its largest member.</>},
        {at: 'write', k: 'Write one member, read another,', t: <>and the same bytes are reinterpreted.</>},
        {at: 'nothing', k: 'Nothing records which member was written last.', t: <>The program has to know.</>},
      ]} />
      <div style={{position: 'absolute', inset: 0, opacity: o}}>
        {/* the frame and the pivot post */}
        <Svg>
          <line x1={cx} y1={cy + bh / 2 + 6} x2={cx} y2={cy + bh / 2 + 200} stroke={C.slate} strokeWidth={10} strokeLinecap="round" />
          <line x1={cx - 90} y1={cy + bh / 2 + 200} x2={cx + 90} y2={cy + bh / 2 + 200} stroke={C.slate} strokeWidth={10} strokeLinecap="round" />
          <circle cx={cx} cy={cy - bh / 2 - 14} r={8} fill={C.slate} />
          <circle cx={cx} cy={cy + bh / 2 + 14} r={8} fill={C.slate} />
        </Svg>
        <div style={{position: 'absolute', left: cx - bw / 2, top: cy - bh / 2, width: bw, height: bh, perspective: 1200}}>
          <div style={{position: 'absolute', inset: 0, transform: `rotateY(${word ? ang - 180 : ang}deg)`, borderRadius: 18, border: `4px solid ${C.slate}`, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 110, color: word ? INK.str : INK.int}}>
            {word ? 'fig' : '40'}
          </div>
        </div>
        {/* where a label would go: an empty dashed bracket */}
        {br > 0 ? <svg style={{position: 'absolute', left: cx - 170, top: cy - bh / 2 - 110, overflow: 'visible'}} width={340} height={70}>
          <path d="M10,60 L10,10 L330,10 L330,60" fill="none" stroke={C.dim} strokeWidth={4} strokeDasharray="12 10" opacity={0.9 * br} />
        </svg> : null}
        {br > 0 ? <Lab x={cx - 170} y={cy - bh / 2 - 150} w={340} center s={24} c={C.dim} o={br}>no label: which face?</Lab> : null}
        <Illus x={cx - bw / 2} y={cy + bh / 2 + 230} />
      </div>
    </>
  );
};

// ================================================================ S0202 Problem 2, card 1: the union type
export const S0202: React.FC = () => (
  <QScene k={2} n={4} part={1} parts={2} s={46} text={[
    'Trees can hold strings too, ordered as in a dictionary. Using a union, define a single type, ', {t: 'StrorIntType', mono: true}, ', that can hold either ',
    {t: 'an integer', c: INK.int, at: 'int'}, ' or ', {t: 'a string', c: INK.str, at: 'str'}, '.',
  ]} />
);

// ================================================================ S0203 W1: StrorIntType, eight bytes seen two ways (chromaticAberration)
const CODE_U = `typedef union {
  int   i;      /* an integer */
  char *s;      /* a string: the address of its first character */
} StrorIntType;`;
export const S0203: React.FC = () => {
  const S = useS();
  const cellW = 96, X0 = 180, Y0 = 610, H = 90;
  const bx = {x: X0 - 70, y: Y0 - 110, w: 8 * cellW + 140, h: H + 230};
  const f0 = S.at('which'), FX = 60;
  const ca = S.f >= f0 && S.f < f0 + FX ? interpolate(S.f, [f0, f0 + 14, f0 + FX - 16, f0 + FX], [0, 1, 1, 0], CL) : 0;
  const cells = S.on('code') ? S.lin('code', 12, 8) : 0;
  const ptr = S.on('addr') ? S.ease('addr', 16) : 0;
  const sz = S.on('eight') ? S.lin('eight', 12) : 0;
  const row = (
    <div style={{position: 'relative', width: bx.w, height: bx.h, color: C.text}}>
      {/* i covers the first four bytes (above); s covers all eight (below) */}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={bx.w} height={bx.h}>
        <path d={`M70,${100} L70,${80} L${70 + 4 * cellW},${80} L${70 + 4 * cellW},${100}`} fill="none" stroke={INK.int} strokeWidth={5} />
        <path d={`M70,${110 + H + 10} L70,${110 + H + 30} L${70 + 8 * cellW},${110 + H + 30} L${70 + 8 * cellW},${110 + H + 10}`} fill="none" stroke={INK.str} strokeWidth={5} />
      </svg>
      <div style={{position: 'absolute', left: 70 + 2 * cellW - 20, top: 28, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: INK.int}}>i</div>
      <div style={{position: 'absolute', left: 70 + 4 * cellW - 20, top: 110 + H + 38, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: INK.str}}>s</div>
      {Array.from({length: 8}, (_, k) => <div key={k} style={{position: 'absolute', left: 70 + k * cellW, top: 110, width: cellW, height: H, boxSizing: 'border-box', border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.1), display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 6, fontFamily: MONO, fontSize: 24, color: C.dim}}>{k}</div>)}
    </div>
  );
  return (
    <>
      <QStrip k={2} n={4} part={1} parts={2} text={STRIP.q21} shrink />
      <Listing x={L.left} y={L.workTop + 10} w={1170} s={28} code={CODE_U} lang="c" o={S.on('code') ? S.lin('code', 10) : 0} hl={[{at: 'addr', a: 3, b: 3, c: INK.str}]} />
      <Lab x={X0 - 70} y={Y0 - 150} s={26} c={C.dim} o={cells} style={{fontFamily: MONO}}>StrorIntType: 8 bytes</Lab>
      <div style={{opacity: cells}}>
        <Fx x={bx.x} y={bx.y} w={bx.w} h={bx.h} active={ca > 0.02} effects={[chromaticAberration({amount: 18 * ca, angle: 30})]}>{row}</Fx>
      </div>
      {ca > 0 ? <>
        <Mono x={bx.x + 40 - 22 * ca} y={Y0 - 60} s={30} c={INK.int} o={ca}>.i</Mono>
        <Mono x={bx.x + bx.w - 70 + 22 * ca} y={Y0 + H + 6} s={30} c={INK.str} o={ca}>.s</Mono>
      </> : null}
      {/* s → the characters, elsewhere */}
      {ptr > 0 ? <>
        <Svg><Arrow x1={X0 + 8 * cellW + 10} y1={Y0 + H + 40} x2={1300} y2={Y0 + 50} at="addr" color={INK.str} w={4} bend={-40} /></Svg>
        {['f', 'i', 'g', '\\0'].map((ch, k) => <div key={k} style={{position: 'absolute', left: 1310 + k * 82, top: Y0, width: 82, height: 80, boxSizing: 'border-box', border: `3px solid ${INK.str}`, background: rgba(INK.str, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text, opacity: ptr}}>{ch}</div>)}
        <Lab x={1310} y={Y0 + 96} s={26} c={C.dim} o={ptr}>the characters, elsewhere</Lab>
        <Illus x={1310} y={Y0 - 50} o={ptr} />
      </> : null}
      <Mono x={X0 - 70} y={Y0 + H + 105} s={28} c={C.text} o={sz}>{OUT.sizes}</Mono>
      <Answer x={L.left} y={872} w={L.width} at="which" d={56} s={28}>Two members sharing eight bytes; the characters live elsewhere, and the union does not say which member it holds.</Answer>
    </>
  );
};

// ================================================================ S0204 Problem 2, card 2: the tree and its three functions
export const S0204: React.FC = () => (
  <QScene k={2} n={4} part={2} parts={2} s={38} w={1440} y={240} text={[
    'Using ', {t: 'StrorIntType', mono: true}, ', declare a type for integer or string binary search trees. Rewrite ', {t: 'member', mono: true}, ', ', {t: 'insert', mono: true}, ' and ', {t: 'printtree', mono: true}, ' for it, with ',
    {t: 'the same arguments as before', c: C.gold, at: 'same', after: <span style={{display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginLeft: 10, width: 40, height: 40, borderRadius: 20, background: C.gold, color: C.bg, fontSize: 26, fontWeight: 800, verticalAlign: 'middle'}}>4</span>},
    '. Any one tree holds only one kind of data, and whoever supplies the tree also supplies equality, ordering and printing functions that work on ', {t: 'StrorIntType', mono: true}, ' and suit its data.',
  ]} />
);

// ================================================================ S0205 W2: only the types change, spot the difference
const OLD_M = `typedef struct Node { int val; struct Node *left, *right; } Node;
typedef Node *Tree;
typedef int  (*RelFn)(int, int);
typedef void (*PrintFn)(int);

int member(Tree t, int v, RelFn eq, RelFn lt) {
  while (t != NULL) {
    if ((*eq)(v, t->val)) return 1;
    t = (*lt)(v, t->val) ? t->left : t->right;
  }
  return 0;
}`;
const NEW_M = `typedef struct Node { StrorIntType val; struct Node *left, *right; } Node;
typedef Node *Tree;
typedef int  (*RelFn)(StrorIntType, StrorIntType);
typedef void (*PrintFn)(StrorIntType);

int member(Tree t, StrorIntType v, RelFn eq, RelFn lt) {
  while (t != NULL) {
    if ((*eq)(v, t->val)) return 1;
    t = (*lt)(v, t->val) ? t->left : t->right;
  }
  return 0;
}`;
/** A red-pencil circle drawn round a span of code. */
const Pencil: React.FC<{x: number; y: number; w: number; h: number; p: number; seed?: number}> = ({x, y, w, h, p, seed = 0}) => p <= 0 ? null : (
  <svg style={{position: 'absolute', left: x - 14, top: y - 12, overflow: 'visible'}} width={w + 28} height={h + 24}>
    <ellipse cx={(w + 28) / 2} cy={(h + 24) / 2} rx={(w + 22) / 2} ry={(h + 16) / 2} fill="none" stroke={C.red} strokeWidth={4} pathLength={1} strokeDasharray={`${p * 1.08} 2`} transform={`rotate(${-3 + seed * 2} ${(w + 28) / 2} ${(h + 24) / 2})`} strokeLinecap="round" />
  </svg>
);
export const S0205: React.FC = () => {
  const S = useS();
  const s = 24, XO = L.left, XN = L.left + 594, Y = L.workTop + 30, WO = 580, WN = 1126;
  const oldL = OLD_M.split('\n'), newL = NEW_M.split('\n');
  const span = (X: number, lines: string[], line: number, txt: string, from = 0) => {
    const col = lines[line - 1].indexOf(txt, from);
    return {x: codeX(X, s, col), y: codeY(Y, s, line) - s * 0.62, w: txt.length * s * 0.6, h: s * 1.24};
  };
  // the four pairs: [line, new text, old text, cue, delay]
  const pairs: [number, string, string, string, number][] = [[1, 'StrorIntType', 'int', 'd1', 0], [3, 'StrorIntType, StrorIntType', 'int, int', 'd2', 0], [4, 'StrorIntType', 'int', 'd2', 14], [6, 'StrorIntType', 'int', 'd4', 0]];
  const sweep = S.on('bodies') ? S.lin('bodies', 30) : 0;
  const bodyTop = codeY(Y, s, 6) - 22, bodyBot = codeY(Y, s, 12) + 22;
  return (
    <>
      <QStrip k={2} n={4} part={2} parts={2} text={STRIP.q22} shrink />
      <Lab x={XO} y={Y - 40} s={24} c={C.dim}>integer tree (before)</Lab>
      <Lab x={XN} y={Y - 40} s={24} c={C.dim}>union tree (now)</Lab>
      <div style={{position: 'absolute', left: XO, top: Y, width: WO, height: 470, overflow: 'hidden', opacity: 0.6, WebkitMaskImage: 'linear-gradient(90deg, black 88%, transparent)'}}>
        <Listing x={0} y={0} w={1000} s={s} code={OLD_M} lang="c" />
      </div>
      <Listing x={XN} y={Y} w={WN} s={s} code={NEW_M} lang="c" o={S.on('code') ? S.lin('code', 10) : 0} />
      {pairs.map(([ln, nt, ot, at, d], i) => {
        const pn = S.on(at, d) ? S.lin(at, 12, d) : 0, po = S.on(at, d + 10) ? S.lin(at, 12, d + 10) : 0;
        const a = span(XN, newL, ln, nt, ln === 6 ? 10 : 15), b = span(XO, oldL, ln, ot, ln === 4 ? 24 : ln === 6 ? 10 : 15);
        return <React.Fragment key={i}><Pencil {...a} p={pn} seed={i} />{b.x + b.w < XO + WO - 30 ? <Pencil {...b} p={po} seed={i + 1} /> : null}</React.Fragment>;
      })}
      {sweep > 0 && sweep < 1 ? <div style={{position: 'absolute', left: XO, top: lerp(bodyTop, bodyBot, sweep) - 16, width: L.width, height: 32, background: `linear-gradient(180deg, transparent, ${rgba('#ffffff', 0.18)}, transparent)`}} /> : null}
      <Lab x={XN} y={Y + 500} w={WN} s={27} c={C.dim} o={S.on('bodies') ? S.lin('bodies', 12, 10) : 0} weight={600}><i>{m('insert', C.dim)} and {m('printtree', C.dim)}: the same bodies as before; only the types change.</i></Lab>
      {S.on('bodies', 30) ? <div style={{position: 'absolute', left: XN, top: Y + 570, padding: '8px 22px', borderRadius: 14, border: `3px solid ${C.red}`, fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.red, opacity: S.lin('bodies', 10, 30), transform: `rotate(-2deg)`}}>4 differences, all types</div> : null}
    </>
  );
};

// ================================================================ S0206 W3: the type knowledge moves to the caller, key rings
const CODE_REL = `static int eqi(StrorIntType a, StrorIntType b) { return a.i == b.i; }
static int lti(StrorIntType a, StrorIntType b) { return a.i <  b.i; }
static int eqs(StrorIntType a, StrorIntType b) { return strcmp(a.s, b.s) == 0; }
static int lts(StrorIntType a, StrorIntType b) { return strcmp(a.s, b.s) <  0; }
static void pri(StrorIntType a) { printf("%d ", a.i); }
static void prs(StrorIntType a) { printf("%s ", a.s); }`;
/** A key ring hanging from a point, with three stamped keys hanging side by side. */
const KeyRing: React.FC<{x: number; y: number; keys: string[]; c: string; glint: number; o?: number}> = ({x, y, keys, c, glint, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, color: C.text}}>
    <svg style={{position: 'absolute', left: -140, top: -30, overflow: 'visible'}} width={280} height={120}>
      <circle cx={140} cy={30} r={22} fill="none" stroke={c} strokeWidth={5} />
      {keys.map((k, i) => <line key={k} x1={140 + (i - 1) * 12} y1={50} x2={140 + (i - 1) * 105} y2={100} stroke={c} strokeWidth={4} />)}
    </svg>
    {keys.map((k, i) => (
      <div key={k} style={{position: 'absolute', left: (i - 1) * 105 - 48, top: 70, width: 96, height: 44, borderRadius: '10px 10px 22px 22px', background: rgba(c, 0.25 + 0.5 * glint), border: `3px solid ${c}`, boxShadow: glint > 0 ? `0 0 ${24 * glint}px ${rgba(c, glint)}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text, transform: `translateY(${-4 * glint}px)`}}>{k}</div>
    ))}
  </div>
);
export const S0206: React.FC = () => {
  const S = useS();
  const pulse = (k: string) => S.on(k) ? interpolate(S.f, [S.at(k), S.at(k, 6), S.at(k, 30), S.at(k, 44)], [0, 1, 1, 0], CL) : 0;
  const ti: Record<number, P> = {50: {x: 330, y: 560}, 30: {x: 190, y: 645}, 70: {x: 470, y: 645}, 20: {x: 120, y: 730}, 40: {x: 260, y: 730}};
  const ts: Record<string, P> = {pear: {x: 1130, y: 560}, apple: {x: 970, y: 645}, plum: {x: 1290, y: 645}, fig: {x: 1060, y: 730}};
  const runO = S.on('run') ? S.lin('run', 12) : 0;
  const dupP = S.on('dup') ? S.lin('dup', 30) : 0;
  const ghost = dupP > 0 && dupP < 1 ? {x: ts.apple.x - 150 + 110 * Math.min(1, dupP * 2) - (dupP > 0.5 ? (dupP - 0.5) * 180 : 0), y: ts.apple.y - 70 + (dupP > 0.5 ? -(dupP - 0.5) * 60 : 40 * dupP)} : null;
  const inO = S.on('code') ? S.lin('code', 12, 8) : 0;
  return (
    <>
      <QStrip k={2} n={4} part={2} parts={2} text={STRIP.q22} />
      <Listing x={L.left} y={L.workTop} w={1240} s={24} code={CODE_REL} lang="c" o={S.on('code') ? S.lin('code', 10) : 0}
        hl={[{at: 'ri', a: 1, b: 2, c: INK.int, until: 'rs'}, {at: 'rs', a: 3, b: 4, c: INK.str, until: 'run'}]} />
      <div style={{position: 'absolute', inset: 0, opacity: inO}}>
        <Edges pos={ti as any} edges={[[50, 30], [50, 70], [30, 20], [30, 40]]} r={30} c={rgba(INK.int, 0.5)} />
        {Object.entries(ti).map(([v, p]) => <TNode key={v} p={p} v={v} r={30} s={24} c={INK.int} />)}
        <Edges pos={{1: ts.pear, 2: ts.apple, 3: ts.plum, 4: ts.fig}} edges={[[1, 2], [1, 3], [2, 4]]} r={30} c={rgba(INK.str, 0.5)} />
        {Object.entries(ts).map(([v, p]) => <TNode key={v} p={p} v={v} r={30} rw={56} s={24} c={INK.str} />)}
        <KeyRing x={690} y={560} keys={['eqi', 'lti', 'pri']} c={INK.int} glint={pulse('ri')} />
        <KeyRing x={1580} y={560} keys={['eqs', 'lts', 'prs']} c={INK.str} glint={pulse('rs')} />
        <Svg>
          <line x1={ti[50].x + 30} y1={ti[50].y} x2={690 - 22} y2={560} stroke={INK.int} strokeWidth={3} strokeDasharray="5 6" />
          <line x1={ts.pear.x + 56} y1={ts.pear.y} x2={1580 - 22} y2={560} stroke={INK.str} strokeWidth={3} strokeDasharray="5 6" />
        </Svg>
      </div>
      {ghost ? <TNode p={ghost} v="apple" r={30} rw={56} s={24} c={INK.str} o={0.7 * (1 - dupP)} style={{borderStyle: 'dashed'}} /> : null}
      <Mono x={L.left} y={790} s={26} c={INK.int} o={runO}>{OUT.uInts}</Mono>
      <Mono x={830} y={790} s={26} c={INK.str} o={runO}>{OUT.uStrs}</Mono>
      <Lab x={830} y={830} s={24} c={C.dim} o={runO}>inserted: pear, apple, plum, fig, apple</Lab>
      <Answer x={L.left} y={866} w={L.width} at="dup" d={40} s={27}>One tree type, one copy of the code; the caller's functions pick the member, {m('.i', INK.int)} or {m('.s', INK.str)}.</Answer>
    </>
  );
};

// ================================================================ S0207 W4: what the compiler lets through, a turnstile
const CODE_PROBE = `member(ti, S("fig"), &eqs, &lts);        /* an int tree, string relations  */
ti = insert(ti, S("kiwi"), &eqi, &lti);  /* a string put into an int tree  */`;
export const S0207: React.FC = () => {
  const S = useS();
  const tx = 1560, ty = 470;                 // turnstile centre
  const pass = (k: string, d = 0) => S.on(k, d) ? S.ease(k, 40, d) : 0;
  const spin = 120 * (pass('wrong') + pass('wrong', 10) + pass('kiwi'));
  const walkers: {t: string; at: string; d: number; c: string; y: number}[] = [
    {t: 'eqs', at: 'wrong', d: 0, c: INK.str, y: ty - 70}, {t: 'lts', at: 'wrong', d: 10, c: INK.str, y: ty - 10}, {t: '"kiwi"', at: 'kiwi', d: 0, c: INK.str, y: ty + 50},
  ];
  const zp = S.on('zero') ? interpolate(S.f, [S.at('zero'), S.at('zero', 6), S.at('zero', 16)], [0, 1, 0], CL) : 0;
  const flash = S.on('addr') ? interpolate(S.f, [S.at('addr'), S.at('addr', 5), S.at('addr', 30), S.at('addr', 50)], [0, 1, 1, 0.35], CL) : 0;
  const o = S.on('code') ? S.lin('code', 10) : 0;
  return (
    <>
      <QStrip k={2} n={4} part={2} parts={2} text={STRIP.q22} />
      <Listing x={L.left} y={L.workTop + 10} w={1290} s={26} code={CODE_PROBE} lang="c" o={o} hl={[{at: 'wrong', a: 1, b: 1, c: INK.str, until: 'kiwi'}, {at: 'kiwi', a: 2, b: 2, c: INK.str, until: 'zero'}]} />
      <Pane x={L.left} y={370} w={1290} s={26} term lang="plain" o={o} lines={[
        {t: '$ clang -std=c11 -Wall -Wextra -c probe.c'},
        S.on('zero') ? {t: '                                          (0 errors, 0 warnings)', reply: true, c: C.green} : {t: ' ', reply: true},
      ]} />
      <Lab x={L.left} y={510} w={1290} s={26} c={C.dim} o={S.on('addr') ? S.lin('addr', 12) : 0} weight={600}><i>Run, the first line hands an integer to {m('strcmp', C.dim)} as if it were an address: undefined behaviour (not run).</i></Lab>
      {/* the turnstile */}
      <div style={{position: 'absolute', left: tx - 170, top: 250, width: 340, height: 70, borderRadius: 14, background: '#05070f', border: `3px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.green, boxShadow: zp > 0 ? `0 0 ${30 * zp}px ${rgba(C.green, zp)}` : undefined}}>rejected: 0</div>
      <Svg>
        <line x1={tx} y1={ty - 120} x2={tx} y2={ty + 170} stroke={C.slate} strokeWidth={14} strokeLinecap="round" />
        {[0, 120, 240].map(a => { const r = (a + spin) * Math.PI / 180; return <line key={a} x1={tx} y1={ty} x2={tx + Math.cos(r) * 110} y2={ty + Math.sin(r) * 34} stroke={C.slate} strokeWidth={10} strokeLinecap="round" />; })}
        <circle cx={tx} cy={ty} r={14} fill={C.slate} />
      </Svg>
      <Lab x={tx - 100} y={ty + 190} w={200} center s={28} c={C.slate}>compiler</Lab>
      {walkers.map((w, i) => {
        const p = pass(w.at, w.d);
        if (p <= 0) return null;
        return <div key={i} style={{position: 'absolute', left: lerp(1400, 1700, p), top: w.y - 24, padding: '4px 14px', borderRadius: 10, background: rgba(w.c, 0.25), border: `3px solid ${w.c}`, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, opacity: Math.min(1, p * 4)}}>{w.t}</div>;
      })}
      {/* the integer the string relation would read as an address (illustration) */}
      <TNode p={{x: 1480, y: 790}} v="50" r={42} s={30} c={flash > 0.5 ? INK.bad : INK.int} fill={rgba(flash > 0.5 ? INK.bad : INK.int, 0.16 + 0.3 * flash)} o={o} />
      <Lab x={1530} y={760} s={24} c={C.dim} o={o}>an int tree's root</Lab>
      {flash > 0 ? <><Lab x={1530} y={792} s={24} c={INK.bad} o={flash}>read as an address?</Lab><Illus x={1530} y={830} o={flash} t="illustration · not run" /></> : null}
      <Answer x={L.left} y={640} w={1290} at="addr" d={50} s={27}>The compiler cannot tell an integer tree from a string tree: choosing the right functions is the caller's unchecked promise.</Answer>
      <Takeaway at="take">A union buys one copy of the code for a fixed list of types, and pays for it in checking.</Takeaway>
    </>
  );
};
