// Chapters 0–1 (first half): intro (S0), Toolkit A (types with holes), P1-Q1, P1-W1, P1-Q2.
import React from 'react';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {L, QScene, QStrip, Banner, Toolkit, Listing, Timecard, Illus, Lab, M, Why, q, md, ez, lin, sp, clamp01, lerp, typeIn, typedN, codeY} from '../motifs';
import {LST} from '../values';

export const STRIP1 = [
  'A datatype for a binary search tree of any element type, all elements of one type',
  md('`member` and `insert`, taking an ordering and an equality relation as arguments'),
  md('`printtree`: print the contents in order; test on trees of ints and of strings'),
];

// ================================================================ S0001 intro: the title and the timecard
export const S0001: React.FC = () => {
  const S = useS();
  const title = 'Pause and Encode', sub = 'Six worked problems in Standard ML';
  const n1 = typedN(S, title.length, 4, 30);
  const n2 = typedN(S, sub.length, 26, 54);
  const card = ez(S, 0, 24, 30);
  const drop = ez(S, 'quiet', 16);
  const punch = [ez(S, 'pause', 14), ez(S, 'quiet', 14, 12), ez(S, 'answer', 14), ez(S, 'plain', 14)];
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: FONT, fontSize: 120, fontWeight: 800, color: C.text, letterSpacing: -1}}>{title.slice(0, n1)}<span style={{opacity: 0}}>{title.slice(n1)}</span></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 268, textAlign: 'center', fontFamily: FONT, fontSize: 46, fontWeight: 600, color: C.gold}}>{sub.slice(0, n2)}<span style={{opacity: 0}}>{sub.slice(n2)}</span></div>
      <div style={{opacity: card, transform: `translateY(${(1 - card) * 40}px)`}}>
        <Timecard x={420} y={430} drop={drop} punch={punch} />
      </div>
      <Illus x={420} y={860} o={card} />
    </>
  );
};

// ================================================================ S0101 Toolkit A: the adjustable wrench
const NUT = {int: {r: 46, c: C.int, t: 'int'}, str: {r: 62, c: C.str, t: 'string'}};
/** A hex nut stamped with a type. */
const Nut: React.FC<{x: number; y: number; r: number; c: string; t: string; o?: number}> = ({x, y, r, c, t, o = 1}) => o <= 0 ? null : (
  <g opacity={o} transform={`translate(${x},${y})`}>
    <polygon points={Array.from({length: 6}, (_, i) => `${r * Math.cos(Math.PI / 6 + i * Math.PI / 3)},${r * Math.sin(Math.PI / 6 + i * Math.PI / 3)}`).join(' ')} fill={rgba(c, 0.25)} stroke={c} strokeWidth={5} strokeLinejoin="round" />
    <circle r={r * 0.42} fill="#0a1422" stroke={rgba(c, 0.7)} strokeWidth={3} />
    <text y={-r - 14} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={c}>{t}</text>
  </g>
);
/** A wrench seen from above, head at (x, y) pointing up; gap = opening between the jaws. fixed: no knurl screw. */
const Wrench: React.FC<{x: number; y: number; gap: number; label: React.ReactNode; lc?: string; fixed?: boolean; rot?: number; o?: number; len?: number}> = ({x, y, gap, label, lc = C.tA, fixed, rot = 0, o = 1, len = 300}) => o <= 0 ? null : (
  <g opacity={o} transform={`translate(${x},${y}) rotate(${rot})`}>
    {/* handle */}
    <rect x={-20} y={40} width={40} height={len} rx={18} fill="url(#steel)" stroke={C.steelD} strokeWidth={3} />
    {/* head */}
    <path d={`M${-gap / 2 - 46},${-60} L${-gap / 2},${-60} L${-gap / 2},${20} L${gap / 2},${20} L${gap / 2},${-60} L${gap / 2 + 46},${-60} L${gap / 2 + 46},${46} Q0,${76} ${-gap / 2 - 46},${46} Z`} fill="url(#steel)" stroke={C.steelD} strokeWidth={3} strokeLinejoin="round" />
    {!fixed ? <g>
      <rect x={-26} y={50} width={52} height={22} rx={8} fill="#58687c" stroke={C.steelD} strokeWidth={2} />
      {[-18, -9, 0, 9, 18].map(k => <line key={k} x1={k} y1={52} x2={k} y2={70} stroke={C.steelL} strokeWidth={2} />)}
    </g> : null}
    <text x={0} y={len + 86} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={32} fill={lc}>{label}</text>
  </g>
);
export const S0101: React.FC = () => {
  const S = useS();
  const X0 = 1240, Y0 = 330;
  // jaw: open 150 → closes on int (92) → opens → closes on string (124)
  const g1 = ez(S, 'ints', 18), g2o = ez(S, 'strs', 10), g2c = ez(S, 'strs', 16, 10);
  const gap = S.on('strs') ? lerp(lerp(92, 150, g2o), NUT.str.r * 2, g2c) : lerp(150, NUT.int.r * 2, g1);
  const nutInt = ez(S, 'ints', 12) * (1 - ez(S, 'strs', 10));
  const nutStr = ez(S, 'strs', 12, 6);
  const listLbl = S.on('strs', 18) ? 'string list' : S.on('ints', 14) ? 'int list' : null;
  const listC = S.on('strs', 18) ? C.str : C.int;
  // fixed op < wrench: fits the blue nut, slips on the green one
  const opIn = ez(S, 'settle', 16);
  const slip = S.on('settle', 34) ? Math.sin(clamp01((S.f - S.at('settle', 34)) / 26) * Math.PI * 3) * 14 * (1 - clamp01((S.f - S.at('settle', 34)) / 30)) : 0;
  const strIn = ez(S, 'own', 16);
  const rows = [
    {at: 0, d: 14, k: md('`datatype`', C.violet), t: md("makes a new type from constructors. With a type variable `'a`, it makes a whole family: `'a list` is `int list`, `string list`, …")},
    {at: 'curry', k: 'Curried functions', t: md('take their arguments one at a time: `f a b`. Leaving out the last ones gives a function waiting for them.')},
    {at: 'semi', k: md('`e1; e2`'), t: 'evaluates both and keeps the value of e2.'},
    {at: 'over', k: md('`<` and `=` are overloaded.'), t: md('Passed bare as a function, `op <` settles on `int`. For any other type, define your own: `fun strLt (a : string, b) = a < b`')},
    {at: 'print', k: 'Printing:', t: md('`print : string -> unit` writes a string; `Int.toString 153` is `"153"`.')},
  ];
  return (
    <>
      <Toolkit title="Types with holes" rows={rows} w={1010} s={27}>
        <div style={{marginTop: 18, fontFamily: FONT, fontSize: 21, color: C.dim, opacity: lin(S, 'print', 14, 10)}}>
          To see whole values in SML/NJ: <span style={{fontFamily: MONO, fontSize: 19}}>Control.Print.printDepth := 100; Control.Print.printLength := 100;</span>
        </div>
      </Toolkit>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <defs>
          <linearGradient id="steel" x1="0" x2="1"><stop offset="0" stopColor="#8796aa" /><stop offset="0.5" stopColor="#dfe7f0" /><stop offset="1" stopColor="#7d8ca0" /></linearGradient>
        </defs>
        {/* the adjustable wrench, jaw labelled 'a */}
        <Wrench x={X0} y={Y0} gap={gap} label="'a" />
        <Nut x={X0} y={Y0 - 36} {...NUT.int} o={nutInt} />
        <Nut x={X0} y={Y0 - 36} {...NUT.str} o={nutStr} />
        {/* op <: fixed, sized for int */}
        <Wrench x={1495} y={330} gap={NUT.int.r * 2} label="op <" lc={C.int} fixed o={opIn} rot={slip} len={240} />
        {opIn > 0 ? <Nut x={1495} y={294} {...NUT.int} o={opIn * (1 - ez(S, 'settle', 10, 26))} /> : null}
        {opIn > 0 && S.on('settle', 26) ? <Nut x={1495 + slip * 1.5} y={294 - 30 * ez(S, 'settle', 20, 56)} {...NUT.str} o={ez(S, 'settle', 8, 26)} /> : null}
        {/* strLt: fixed, sized for string */}
        <Wrench x={1730} y={330} gap={NUT.str.r * 2} label="strLt" lc={C.str} fixed o={strIn} len={240} />
        {strIn > 0 ? <Nut x={1730} y={294} {...NUT.str} o={strIn} /> : null}
      </svg>
      {listLbl ? <Lab x={X0 - 150} y={790} w={300} center mono s={34} c={listC} wt={800}>{listLbl}</Lab> : null}
      {opIn > 0 ? <Lab x={1395} y={700} w={200} center s={22} c={S.on('settle', 34) ? C.red : C.dim} o={lin(S, 'settle', 10, 6)}>{S.on('settle', 34) ? 'slips on string' : 'fits int'}</Lab> : null}
      <Lab x={X0 - 160} y={840} w={320} center s={22} c={C.dim} o={lin(S, 'ints', 12)}>one tool, set to fit each time</Lab>
      <Illus x={1150} y={900} />
    </>
  );
};

// ================================================================ S0102 P1-Q1
export const S0102: React.FC = () => (
  <QScene k={1} card={1} cards={3} y={200} text={q('Write a `datatype` that can represent a binary search tree of any kind of element, but all of whose elements are of the same type.')} s={48} />
);

// ================================================================ S0103 P1-W1: pipe fittings
/** A tee fitting: left and right outlets, centre port with a type sticker. */
const Tee: React.FC<{x: number; y: number; o?: number; sticker?: string; sc?: string; lbl?: string}> = ({x, y, o = 1, sticker = "'a", sc = C.tA, lbl = 'Node'}) => o <= 0 ? null : (
  <g opacity={o} transform={`translate(${x},${y})`}>
    <rect x={-120} y={-28} width={240} height={56} rx={10} fill="url(#pipe)" stroke={C.steelD} strokeWidth={3} />
    <rect x={-30} y={-110} width={60} height={86} rx={8} fill="url(#pipeV)" stroke={C.steelD} strokeWidth={3} />
    {[-120, 104].map(k => <rect key={k} x={k} y={-34} width={16} height={68} rx={4} fill="#8796aa" stroke={C.steelD} strokeWidth={2} />)}
    <rect x={-38} y={-118} width={76} height={16} rx={4} fill="#8796aa" stroke={C.steelD} strokeWidth={2} />
    <rect x={-28} y={-86} width={56} height={36} rx={8} fill={rgba(sc, 0.9)} />
    <text y={-60} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={26} fill="#0a1422">{sticker}</text>
    <text y={58} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill={C.dim}>{lbl}</text>
  </g>
);
/** A blanking plug on an outlet. dir -1: on the left, +1: on the right. */
const Plug: React.FC<{x: number; y: number; dir: number; o?: number}> = ({x, y, dir, o = 1}) => o <= 0 ? null : (
  <g opacity={o} transform={`translate(${x},${y})`}>
    <rect x={dir < 0 ? -40 : 0} y={-24} width={40} height={48} rx={8} fill="#5d6c80" stroke={C.steelD} strokeWidth={3} />
    <rect x={dir < 0 ? -52 : 36} y={-16} width={16} height={32} rx={4} fill="#45525f" />
    <text x={dir < 0 ? -26 : 26} y={58} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={20} fill={C.dim}>Empty</text>
  </g>
);
export const S0103: React.FC = () => {
  const S = useS();
  const code = LST.tree;
  const show = typeIn(S, code, 18, 50);
  const a1 = ez(S, 'tee', 16), p1 = ez(S, 'tee', 14, 10), p2 = ez(S, 'tee', 14, 18);
  const t2 = ez(S, 'both', 18), drop = S.on('both', 30) ? clamp01((S.f - S.at('both', 30)) / 24) : 0;
  const offer = ez(S, 'both', 14, 22);
  const pr = ez(S, 'promise', 16);
  const TX = 1180, TY = 640;
  return (
    <>
      <QStrip k={1} card={1} cards={3} text={STRIP1[0]} shrink />
      <Listing x={100} y={230} w={940} s={30} code={code} show={show} />
      <Why x={100} y={400} w={940} s={26} lines={[
        {at: 'tee', t: md('`Empty` is the empty tree. `Node (l, v, r)` holds an element `v` between subtrees `l` and `r`.')},
        {at: 'both', t: md("One type variable does both jobs: any type `'a`, and the same `'a` at every node and in both subtrees.")},
        {at: 'promise', t: 'The ordering, smaller left and larger right, is a rule the functions keep. The type can\'t enforce it.'},
      ]} />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <defs>
          <linearGradient id="pipe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dfe7f0" /><stop offset="0.55" stopColor="#9aa8ba" /><stop offset="1" stopColor="#5d6c80" /></linearGradient>
          <linearGradient id="pipeV" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7d8ca0" /><stop offset="0.5" stopColor="#dfe7f0" /><stop offset="1" stopColor="#7d8ca0" /></linearGradient>
        </defs>
        {/* first tee with its two plugs */}
        <g transform={`translate(${(1 - a1) * 60},0)`}><Tee x={TX + 330} y={TY} o={a1} /></g>
        {t2 < 1 ? <Plug x={TX + 330 - 136} y={TY} dir={-1} o={p1 * (1 - t2)} /> : null}
        <Plug x={TX + 330 + 136} y={TY} dir={1} o={p2} />
        {/* second tee screwed onto the left outlet, with its own plugs */}
        {t2 > 0 ? <g transform={`translate(${TX + 330 - 256},${TY}) rotate(${(1 - t2) * -90})`}>
          <Tee x={0} y={0} o={t2} />
          <Plug x={-136} y={0} dir={-1} o={t2} />
        </g> : null}
        {/* a green string sticker offered to a third port: it won't seat */}
        {offer > 0 ? <g opacity={offer * (1 - drop)} transform={`translate(${TX + 330 + 230},${TY - 210 + drop * 260}) rotate(${drop * 40})`}>
          <rect x={-46} y={-20} width={92} height={40} rx={8} fill={rgba(C.str, 0.95)} />
          <text y={9} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={24} fill="#0a1422">string</text>
        </g> : null}
        {offer > 0 && drop > 0.3 ? <text x={TX + 330 + 230} y={TY - 250} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.red} opacity={clamp01(drop * 2 - 0.6) * (1 - pr)}>won't seat</text> : null}
        {/* the ordering: grey arrows along the outlets */}
        {pr > 0 ? <g opacity={pr * 0.85}>
          <text x={TX + 330 - 70} y={TY + 100} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={40} fill={C.dim}>&lt;</text>
          <text x={TX + 330 + 70} y={TY + 100} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={40} fill={C.dim}>&gt;</text>
          <text x={TX + 330} y={TY + 150} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={22} fill={C.dim}>kept by the functions, not the type</text>
        </g> : null}
      </svg>
      <Illus x={1100} y={380} o={a1} />
      <Banner at="t">One type variable, used at every level, makes the tree any type but only one type.</Banner>
    </>
  );
};

// ================================================================ S0104 P1-Q2
export const S0104: React.FC = () => (
  <QScene k={1} card={2} cards={3} y={200} s={44} text={q('Write `member`, which checks whether an item is in a tree, and `insert`, which puts an item into a tree. Each takes an ordering relation and an equality relation as arguments, and should let the compiler check that the relations are of the right type.')} />
);

void codeY; void sp; void M; void L;
