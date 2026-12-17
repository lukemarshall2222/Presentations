// Chapters 4–5: Problem 4 (the critique: scorecard, type safety, space and time, flexibility, ownership, getting both) and the outro.
import React from 'react';
import {interpolate} from 'remotion';
import {bevelAlpha} from '@remotion/effects/bevel-alpha';
import {pageTurn} from '@remotion/effects/page-turn';
import {speckle} from '@remotion/effects/speckle';
import {C, FONT, MONO, rgba, useS, Arrow, Svg, CL} from '../kit';
import {L, INK, ACCENT, QScene, QStrip, Answer, Takeaway, Listing, Pane, Lab, Mono, Illus, Fx, Rows, ez, lerp, clamp01} from '../series';
import {m, TNode, Edges, STRIP, P} from '../p2';
import {OUT} from '../data';

const UNION_BG = `linear-gradient(90deg, ${rgba(INK.int, 0.3)} 50%, ${rgba(INK.str, 0.3)} 50%)`;
/** The three design chips, carried from the question card into the scorecard. */
const DChip: React.FC<{i: number; s?: number; style?: React.CSSProperties}> = ({i, s = 28, style}) => {
  const lab = ['Integer tree', 'Union tree', 'void * tree'][i];
  const c = [INK.int, INK.str, INK.untyped][i];
  return <span style={{display: 'inline-block', padding: `${s * 0.25}px ${s * 0.7}px`, borderRadius: 999, fontFamily: i === 2 ? MONO : FONT, fontSize: s, fontWeight: 700, color: C.text, background: i === 1 ? UNION_BG : rgba(c, 0.25), border: `3px solid ${i === 1 ? INK.int : c}`, borderRightColor: i === 1 ? INK.str : c, borderBottomColor: i === 1 ? INK.str : c, whiteSpace: 'nowrap', ...style}}>{lab}</span>;
};

// ================================================================ S0401 Problem 4: the critique
export const S0401: React.FC = () => {
  const S = useS();
  return (
    <QScene k={4} n={4} s={44} text={[
      'You now have three designs for binary search trees in C: ', {t: 'one type per element type', c: INK.int, at: 'c1'}, ', ', {t: 'a union', c: INK.str, at: 'c2'}, ', and ', {t: 'void *', mono: true, c: C.slate, at: 'c3'},
      '. Critique them. Consider flexibility, generality, efficiency in space and time, type safety, and anything else that matters.',
    ]}>
      <div style={{display: 'flex', gap: 22, marginTop: 26, minHeight: 50}}>
        {(['c1', 'c2', 'c3'] as const).map((k, i) => <span key={k} style={{opacity: S.on(k) ? S.lin(k, 10) : 0}}><DChip i={i} /></span>)}
      </div>
    </QScene>
  );
};

// ================================================================ S0402 W1: the scorecard
const ROWS = [
  ['Type safety', 'relations checked', 'unchecked', 'unchecked'],
  ['Element types', 'one', 'a fixed list', 'any'],
  ['New element type', 'copy all the code', 'edit the union, recompile', 'nothing to change'],
  ['Element stored', 'the value, in the node', 'the union, in the node', 'an address; the object elsewhere'],
  ['Owns its elements', 'yes', 'integers yes, strings no', 'no'],
  ['Reaching an element', 'direct', 'direct', 'one more pointer'],
];
export const S0402: React.FC = () => {
  const S = useS();
  const X = L.left, Y = 236, W0 = 380, WC = 446, RH = 82, HH = 70;
  const cols = ['col1', 'col2', 'col3'];
  const diag = S.on('trade') ? S.ease('trade', 24) : 0;
  const hdr = S.on('card') ? S.lin('card', 12) : 0;
  return (
    <>
      <QStrip k={4} n={4} text={STRIP.q4} shrink />
      {[0, 1, 2].map(i => <div key={i} style={{position: 'absolute', left: X + W0 + i * WC, top: Y, width: WC, height: HH, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: hdr}}><DChip i={i} s={28} /></div>)}
      {ROWS.map((r, j) => (
        <React.Fragment key={j}>
          <div style={{position: 'absolute', left: X, top: Y + HH + j * RH, width: W0 - 20, height: RH, display: 'flex', alignItems: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.text, borderTop: `1px solid ${C.line}`, opacity: hdr}}>{r[0]}</div>
          {[1, 2, 3].map(i => {
            const k = cols[i - 1], p = S.on(k, j * 5) ? S.lin(k, 10, j * 5) : 0;
            const bad = r[i] === 'unchecked' || r[i] === 'no' || r[i] === 'copy all the code' || r[i] === 'one more pointer';
            return <div key={i} style={{position: 'absolute', left: X + W0 + (i - 1) * WC + 8, top: Y + HH + j * RH + 6, width: WC - 16, height: RH - 12, borderRadius: 12, background: rgba(i === 1 ? INK.int : i === 2 ? INK.str : C.slate, 0.1 * p), borderTop: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: FONT, fontSize: 27, fontWeight: 600, lineHeight: 1.15, color: bad ? '#ffb3bb' : C.text, opacity: p}}>{r[i]}</div>;
          })}
        </React.Fragment>
      ))}
      {diag > 0 ? <Svg><line x1={X + W0 + WC / 2 + 130} y1={Y + HH + RH / 2} x2={lerp(X + W0 + WC / 2 + 130, X + W0 + 2.5 * WC - 40, diag)} y2={lerp(Y + HH + RH / 2, Y + HH + 1.5 * RH, diag)} stroke={C.gold} strokeWidth={5} strokeLinecap="round" strokeDasharray="14 10" /></Svg> : null}
      <Answer x={L.left} y={830} w={L.width} at="trade" d={20} s={30}>The more element types a design covers, the less the compiler checks.</Answer>
    </>
  );
};

// ================================================================ S0403 W2: type safety, a keyed slot (bevelAlpha)
/** A slot plate: keyed (two square teeth) for the integer tree, a plain opening otherwise. */
const Plate: React.FC<{keyed: boolean; w: number; h: number}> = ({keyed, w, h}) => (
  <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
    <path fillRule="evenodd" fill={keyed ? '#6c5a9e' : '#3a4366'}
      d={`M0,0 H${w} V${h} H0 Z ` + (keyed
        ? `M${w / 2 - 110},30 H${w / 2 - 60} V60 H${w / 2 - 20} V30 H${w / 2 + 20} V60 H${w / 2 + 60} V30 H${w / 2 + 110} V${h - 30} H${w / 2 - 110} Z`
        : `M${w / 2 - 110},30 H${w / 2 + 110} V${h - 30} H${w / 2 - 110} Z`)} />
  </svg>
);
export const S0403: React.FC = () => {
  const S = useS();
  const cx = [400, 960, 1520], py = 530, pw = 360, ph = 130;
  const f0 = S.at('stop'), FX = 75;
  const bev = S.f >= f0 && S.f < f0 + FX ? interpolate(S.f, [f0, f0 + 12, f0 + FX - 12, f0 + FX], [0, 1, 1, 0], CL) : 0;
  const bump = S.on('stop', 10) ? S.lin('stop', 28, 10) : 0;          // the piece meets the edge and bounces off
  const drop = (d: number) => S.on('clean', d) ? S.ease('clean', 18, d) : 0;
  const mix = S.on('mix') ? S.sp('mix') : 0;
  const pieceY = (i: number) => i === 0 ? py - 100 + (bump < 0.4 ? bump / 0.4 * 50 : 50 - (bump - 0.4) / 0.6 * 60) : py - 100 + drop(i === 1 ? 0 : 10) * 130;
  const piece = (i: number) => (
    <div key={i} style={{position: 'absolute', left: cx[i] - 100 - (i === 0 && bump > 0.4 ? 40 * (bump - 0.4) / 0.6 : 0), top: pieceY(i), width: 200, height: 70, borderRadius: '10px 10px 30px 30px', background: rgba(INK.fn, 0.4), border: `3px solid ${INK.fn}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text, transform: i === 0 && bump > 0.4 ? `rotate(${-12 * (bump - 0.4) / 0.6}deg)` : undefined}}>lts (strings)</div>
  );
  return (
    <>
      <QStrip k={4} n={4} text={STRIP.q4} />
      <Pane x={L.left} y={L.workTop} w={L.width} s={26} term lang="plain" lines={[
        S.on('stop') ? {t: 'int tree,    string relations:  2 errors   incompatible function pointer types', reply: true, c: INK.bad} : {t: ' ', reply: true},
        S.on('clean') ? {t: 'union tree,  string relations:  0 errors, 0 warnings', reply: true} : {t: ' ', reply: true},
        S.on('clean') ? {t: 'void * tree, string relations:  0 errors, 0 warnings', reply: true} : {t: ' ', reply: true},
      ]} />
      {[0, 1, 2].map(i => <div key={i} style={{position: 'absolute', left: cx[i] - 180, top: 360, width: 360, textAlign: 'center'}}><DChip i={i} s={26} /></div>)}
      {/* slots: the integer one is keyed to (int, int) and bevelled while it rejects */}
      <Fx x={cx[0] - pw / 2} y={py} w={pw} h={ph} active={bev > 0.02} effects={[bevelAlpha({edgeThickness: 34 * bev, lightAngle: -60, lightIntensity: 0.9})]}><Plate keyed w={pw} h={ph} /></Fx>
      <div style={{position: 'absolute', left: cx[1] - pw / 2, top: py, width: pw, height: ph}}><Plate keyed={false} w={pw} h={ph} /></div>
      <div style={{position: 'absolute', left: cx[2] - pw / 2, top: py, width: pw, height: ph}}><Plate keyed={false} w={pw} h={ph} /></div>
      <Lab x={cx[0] - 180} y={py + ph + 12} w={360} center s={24} c={C.dim}>fits only an {m('(int, int)', C.text)} relation</Lab>
      <Lab x={cx[1] - 180} y={py + ph + 12} w={360} center s={24} c={C.dim}>any relation drops in</Lab>
      <Lab x={cx[2] - 180} y={py + ph + 12} w={360} center s={24} c={C.dim}>any relation drops in</Lab>
      {[0, 1, 2].map(i => piece(i))}
      {S.on('stop', 20) ? <Mono x={cx[0] - 80} y={py + ph + 50} s={32} c={INK.bad} o={S.lin('stop', 8, 20)}>2 errors</Mono> : null}
      {[1, 2].map(i => S.on('clean', i === 1 ? 18 : 28) ? <Mono key={i} x={cx[i] - 100} y={py + ph + 50} s={32} c={C.green} o={S.lin('clean', 8, i === 1 ? 18 : 28)}>0 warnings</Mono> : null)}
      {/* two kinds of data in the union column's small tree */}
      {mix > 0 ? <>
        <TNode p={{x: cx[1] - 50, y: 790}} v="40" r={30} s={24} c={INK.int} o={mix} />
        <TNode p={{x: cx[1] + 60, y: 790}} v="kiwi" r={30} rw={52} s={24} c={INK.str} o={mix} />
        <Lab x={cx[1] + 130} y={775} s={24} c={C.dim} o={mix}>one tree, two kinds</Lab>
      </> : null}
      <Answer x={L.left} y={835} w={L.width} at="mix" d={24} s={27}>Only the integer tree's types catch a wrong function. In the other two, correctness rests on the caller's choice, and both can end up holding two kinds of data in one tree.</Answer>
    </>
  );
};

// ================================================================ S0404 W3: space and time, beam balances
const Balance: React.FC<{x: number; y: number; tilt: number; left: React.ReactNode; right: React.ReactNode; extra?: React.ReactNode; o?: number}> = ({x, y, tilt, left, right, extra, o = 1}) => {
  const arm = 165, a = tilt * Math.PI / 180;
  const lx = x - arm * Math.cos(a), ly = y - arm * Math.sin(a), rx = x + arm * Math.cos(a), ry = y + arm * Math.sin(a);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Svg>
        <path d={`M${x},${y} L${x - 40},${y + 200} L${x + 40},${y + 200} Z`} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={3} />
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={C.slate} strokeWidth={8} strokeLinecap="round" />
        <circle cx={x} cy={y} r={9} fill={C.gold} />
        {[[lx, ly], [rx, ry]].map(([px, py], i) => <g key={i}>
          <line x1={px} y1={py} x2={px - 50} y2={py + 60} stroke={C.dim} strokeWidth={2} /><line x1={px} y1={py} x2={px + 50} y2={py + 60} stroke={C.dim} strokeWidth={2} />
          <path d={`M${px - 64},${py + 60} Q${px},${py + 84} ${px + 64},${py + 60}`} fill="none" stroke={C.slate} strokeWidth={4} />
        </g>)}
      </Svg>
      <div style={{position: 'absolute', left: lx - 90, top: ly - 30, width: 180, height: 86, display: 'flex', alignItems: 'flex-end', justifyContent: 'center'}}>{left}</div>
      <div style={{position: 'absolute', left: rx - 90, top: ry - 30, width: 180, height: 86, display: 'flex', alignItems: 'flex-end', justifyContent: 'center'}}>{right}</div>
      {extra}
    </div>
  );
};
export const S0404: React.FC = () => {
  const S = useS();
  const cx = [400, 960, 1520], by = 350;
  const lev = S.on('level') ? S.ease('level', 24) : 0;
  const pays = S.on('pays') ? S.sp('pays', 0, {damping: 9, stiffness: 120}) : 0;
  const el = S.on('elsewhere') ? S.ease('elsewhere', 18) : 0;
  const hop = S.on('hop') ? S.lin('hop', 18) : 0;
  const box = (t: string, c: string) => <div style={{padding: '6px 10px', borderRadius: 8, background: rgba(c, 0.25), border: `3px solid ${c}`, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{t}</div>;
  const tilts = [lerp(-8, 0, lev), lerp(8, 0, lev) - 18 * pays, lerp(-6, 0, lev)];
  const o = S.on('size') ? S.lin('size', 10) : 0;
  return (
    <>
      <QStrip k={4} n={4} text={STRIP.q4} />
      <Mono x={L.left} y={L.workTop} s={26} c={C.text} o={o}>sizeof(Node) = 24   sizeof(UNode) = 24   sizeof(GNode) = 24 <span style={{color: C.dim}}>(+ the element, stored separately)</span></Mono>
      {[0, 1, 2].map(i => <div key={i} style={{position: 'absolute', left: cx[i] - 180, top: 268, width: 360, textAlign: 'center', opacity: o}}><DChip i={i} s={24} /></div>)}
      <Balance x={cx[0]} y={by + 40} tilt={tilts[0]} o={o} left={box('Node', INK.int)} right={box('24 bytes', C.gold)} />
      <Balance x={cx[1]} y={by + 40} tilt={tilts[1]} o={o} left={<div style={{display: 'flex', alignItems: 'flex-end', gap: 4}}>{pays > 0 ? <div style={{width: 70, height: 60, borderRadius: 6, background: rgba(C.slate, 0.4), border: `3px solid ${C.slate}`, opacity: clamp01(pays * 2), transform: `translateY(${(1 - pays) * -60}px)`}} /> : null}{box('UNode', INK.str)}</div>} right={box('24 bytes', C.gold)} />
      {pays > 0 ? <>
        <Lab x={cx[1] - 290} y={by + 190} s={24} c={C.slate} o={clamp01(pays * 2)}>a big member</Lab>
        <Illus x={cx[1] - 290} y={by + 226} o={clamp01(pays * 2)} />
      </> : null}
      <Balance x={cx[2]} y={by + 40} tilt={tilts[2]} o={o} left={box('GNode', C.slate)} right={box('24 bytes', C.gold)}
        extra={el > 0 ? <>
          <Svg><line x1={cx[2] - 150} y1={by + 110} x2={cx[2] - 230} y2={by + 190} stroke={C.dim} strokeWidth={2} opacity={el} strokeDasharray="5 5" /></Svg>
          <div style={{position: 'absolute', left: cx[2] - 300, top: by + 190, opacity: el}}>{box('"fig"', INK.str)}</div>
          <Lab x={cx[2] - 320} y={by + 250} s={24} c={C.dim} o={el}>the element, elsewhere</Lab>
        </> : null} />
      {hop > 0 ? <Svg><Arrow x1={cx[2] - 150} y1={by + 70} x2={cx[2] - 250} y2={by + 186} at="hop" bend={50} color={C.gold} w={4} /></Svg> : null}
      {hop > 0 ? <Lab x={cx[2] + 60} y={by + 200} w={240} s={24} c={C.gold} o={hop}>+1 pointer per comparison</Lab> : null}
      <Rows x={L.left} y={660} w={L.width} s={26} gap={8} rows={[
        {at: 'level', d: 20, t: <>All three nodes are 24 bytes on this 64-bit machine: the integer node's padding (4 bytes of int, 4 of padding, 16 of pointers) hides the union's extra 4.</>},
        {at: 'pays', d: 10, t: <>A union is always as big as its largest member: add a large member and every node pays, even the integer ones.</>},
        {at: 'elsewhere', d: 10, t: <>{m('void *', C.text)}: the element lives elsewhere, often in its own allocation, and every comparison follows one more pointer to reach it.</>},
        {at: 'inl', t: <>All three call their relations through function pointers, which the compiler usually cannot inline.</>},
        {at: 'inl', d: 30, t: <>{m('insert', C.text)} copies the search path in all three: 4 allocations for 45 into the 7-node tree.</>},
      ]} />
    </>
  );
};

// ================================================================ S0405 W4: flexibility and generality, pages turning (pageTurn)
const pageCode = (ty: string, c: string) => [
  'typedef struct Node {', `  ${ty}${ty.endsWith('*') ? '' : ' '}val;`, '  struct Node *left, *right;', '} Node;', `typedef int (*RelFn)(${ty}, ${ty});`,
  `int  member(Tree t, ${ty} v, RelFn eq, RelFn lt);`, `Tree insert(Tree t, ${ty} v, RelFn eq, RelFn lt);`, 'void printtree(Tree t, PrintFn pr);',
].map((ln, i) => {
  const parts = ln.split(new RegExp('(?<![\\w])' + ty.replace(/[*]/g, '\\*') + (ty.endsWith('*') ? '' : '(?![\\w])')));
  return <div key={i} style={{fontFamily: MONO, fontSize: 24, lineHeight: 1.42, whiteSpace: 'pre', color: C.text}}>{parts.map((p, k) => <React.Fragment key={k}>{k > 0 ? <span style={{color: c, fontWeight: 700}}>{ty}</span> : null}{p}</React.Fragment>)}</div>;
});
const Page: React.FC<{ty: string; c: string; title: string; mark?: number}> = ({ty, c, title, mark = 0}) => (
  <div style={{position: 'relative', width: 820, height: 440, boxSizing: 'border-box', borderRadius: 16, background: '#0d1328', border: `3px solid ${rgba(c, 0.8)}`, padding: '18px 26px 0 44px', color: C.text}}>
    <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: c, marginBottom: 10}}>{title}</div>
    {pageCode(ty, c)}
    {mark > 0 ? <div style={{position: 'absolute', left: 3, top: 18 + 44 + 5 * 34, width: 12, height: 30, borderRadius: 4, background: C.red, opacity: mark}} /> : null}
  </div>
);
export const S0405: React.FC = () => {
  const S = useS();
  const PX = L.left, PY = 240, PW = 820, PH = 440;
  const T = 45;
  const turnP = (k: string) => S.f >= S.at(k) && S.f < S.at(k) + T ? (S.f - S.at(k)) / T : -1;
  const t1 = turnP('copy2'), t2 = turnP('copy3');
  const top = S.on('copy3', T) ? 2 : S.on('copy2', T) ? 1 : 0;   // the page lying on top when no turn is running
  const pages = [{ty: 'int', c: INK.int, title: 'integer tree'}, {ty: 'char *', c: INK.str, title: 'string tree: a second copy'}, {ty: 'Person *', c: C.slate, title: 'people tree: a third copy'}];
  const mark = S.on('bug') ? S.lin('bug', 10) : 0;
  const fold = (u: number) => [1.05 - 1.25 * u, 1.05 - 1.25 * u] as const;
  const turning = t1 >= 0 ? 0 : t2 >= 0 ? 1 : -1;
  const lock = S.on('closed') ? S.sp('closed') : 0;
  const lib = S.on('lib') ? ez(S, 'lib', 22) : 0;
  const o = S.on('flex') ? S.lin('flex', 10) : 0;
  return (
    <>
      <QStrip k={4} n={4} text={STRIP.q4} />
      <div style={{opacity: o}}>
        {/* stacked edges behind the top page, once there are copies */}
        {top >= 1 || turning === 1 ? <div style={{position: 'absolute', left: PX - 32, top: PY - 16, opacity: 0.8}}><Page {...pages[0]} mark={mark} /></div> : null}
        {top >= 2 ? <div style={{position: 'absolute', left: PX - 16, top: PY - 8, opacity: 0.9}}><Page {...pages[1]} mark={mark} /></div> : null}
        {/* the page under a turning page */}
        {turning >= 0 ? <div style={{position: 'absolute', left: PX, top: PY}}><Page {...pages[turning + 1]} /></div> : null}
        {turning >= 0
          ? <Fx x={PX} y={PY} w={PW} h={PH} effects={[pageTurn({foldPosition: fold(turning === 0 ? t1 : t2), foldDirection: 315, foldRadius: 70, backPageOpacity: 0.15, paperColor: C.panel2})]}><Page {...pages[turning]} /></Fx>
          : <div style={{position: 'absolute', left: PX, top: PY}}><Page {...pages[top]} mark={mark} /></div>}
      </div>
      <Lab x={PX} y={PY + PH + 20} w={PW} s={26} c={C.dim} o={o}>Integer tree: the same logic again for every element type; every bug fixed in every copy.</Lab>
      {/* the union's closed list */}
      <div style={{position: 'absolute', left: 1010, top: 250, width: 520, opacity: S.on('closed') ? S.lin('closed', 10) : 0}}>
        <Listing x={0} y={0} w={460} s={26} title="union tree" code={`typedef union {\n  int   i;\n  char *s;\n} StrorIntType;`} lang="c" color={INK.str} />
        <svg style={{position: 'absolute', left: 210, top: 250, transform: `scale(${0.5 + 0.5 * lock})`, opacity: clamp01(lock * 2)}} width={60} height={70}>
          <path d="M14,32 V20 a16,16 0 0 1 32,0 V32" fill="none" stroke={C.gold} strokeWidth={6} /><rect x={6} y={30} width={48} height={36} rx={6} fill={C.gold} />
        </svg>
        <Lab x={280} y={262} s={28} c={C.gold} o={lock}><i>edit</i></Lab>
        <Lab x={0} y={330} w={500} s={26} c={C.dim} o={lock}>a closed list: a new kind means editing it and recompiling everything</Lab>
      </div>
      {/* the library, shipped once */}
      {lib > 0 ? <>
        <div style={{position: 'absolute', left: lerp(1060, 1100, lib), top: 690, width: 220, height: 90, borderRadius: 14, background: rgba(C.slate, 0.3), border: `3px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text, opacity: lib}}>library</div>
        <Lab x={1060} y={790} s={24} c={C.dim} o={lib}>{m('void *', C.dim)} tree: compiled once</Lab>
        <Svg>
          {[0, 1, 2].map(i => <Arrow key={i} x1={1330} y1={735} x2={1520} y2={640 + i * 95} at="lib" d={10 + i * 6} color={[INK.int, INK.str, C.slate][i]} w={4} />)}
        </Svg>
        {['ints', 'strings', 'Person'].map((t, i) => S.on('lib', 16 + i * 6) ? <div key={t} style={{position: 'absolute', left: 1540, top: 618 + i * 95, fontFamily: i === 2 ? MONO : FONT, fontSize: 28, fontWeight: 700, color: [INK.int, INK.str, C.slate][i], opacity: S.lin('lib', 8, 16 + i * 6)}}>{t}{i === 2 ? <span style={{fontFamily: FONT, fontSize: 24, color: C.gold, marginLeft: 12}}>added later</span> : null}</div> : null)}
      </> : null}
    </>
  );
};

// ================================================================ S0406 W5: who owns the elements, a corrupted element (speckle)
export const S0406: React.FC = () => {
  const S = useS();
  const f0 = S.at('reuse'), FX = 45;
  const sp = S.f >= f0 && S.f < f0 + FX ? interpolate(S.f, [f0, f0 + FX / 2, f0 + FX], [0, 1, 0], CL) : 0;
  const zz = S.f >= f0 + FX / 2;
  const tag = S.on('reuse', FX) ? S.sp('reuse', FX) : 0;
  const ts: Record<string, P> = {pear: {x: 400, y: 300}, apple: {x: 250, y: 400}, fig: {x: 360, y: 500}};
  const ti: Record<number, P> = {50: {x: 1360, y: 300}, 30: {x: 1230, y: 400}, 70: {x: 1490, y: 400}, 20: {x: 1160, y: 500}, 40: {x: 1300, y: 500}};
  const n99 = S.on('n99') ? S.lin('n99', 12) : 0;
  const cop = S.on('copies') ? S.sp('copies') : 0;
  const o = S.on('own') ? S.lin('own', 10) : 0;
  const word = zz ? 'zzz' : 'fig';
  const fx = {x: ts.fig.x - 70, y: ts.fig.y - 40, w: 140, h: 80};
  return (
    <>
      <QStrip k={4} n={4} text={STRIP.q4} />
      <div style={{position: 'absolute', inset: 0, opacity: o}}>
        <Lab x={150} y={220} s={26} c={INK.str}>a string tree</Lab>
        <Edges pos={{1: ts.pear, 2: ts.apple, 3: ts.fig}} edges={[[1, 2], [2, 3]]} r={30} c={rgba(INK.str, 0.5)} />
        <TNode p={ts.pear} v="pear" r={30} rw={58} s={24} c={INK.str} />
        <TNode p={ts.apple} v="apple" r={30} rw={58} s={24} c={INK.str} />
        <Fx x={fx.x} y={fx.y} w={fx.w} h={fx.h} active={sp > 0.02} effects={[speckle({density: 0.1 + 0.75 * sp, size: 12, randomness: 1})]}>
          {/* while the grains scatter the node is drawn solid, so the holes show */}
          <TNode p={{x: 70, y: 40}} v={word} r={30} rw={58} s={24} c={zz ? INK.bad : INK.str} fill={sp > 0.02 ? (zz ? INK.bad : INK.str) : '#141b33'} tc={sp > 0.02 ? C.bg : C.text} />
        </Fx>
        {/* the caller's buffer */}
        <Svg><line x1={ts.fig.x + 58} y1={ts.fig.y} x2={600} y2={ts.fig.y} stroke={C.dim} strokeWidth={3} strokeDasharray="6 6" /></Svg>
        <div style={{position: 'absolute', left: 600, top: ts.fig.y - 34, width: 150, height: 68, borderRadius: 10, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>{word}</div>
        <Lab x={600} y={ts.fig.y + 40} s={24} c={C.dim}>caller's buffer</Lab>
        {tag > 0 ? <div style={{position: 'absolute', left: 120, top: 560, padding: '4px 14px', borderRadius: 10, background: rgba(INK.bad, 0.2), border: `3px solid ${INK.bad}`, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: INK.bad, opacity: tag, transform: `scale(${0.6 + 0.4 * tag}) rotate(-3deg)`}}>order broken: zzz &gt; pear, left of it</div> : null}
        {/* the void * integer tree */}
        <Lab x={1110} y={220} s={26} c={INK.int}>a {m('void *', INK.int)} tree of integers</Lab>
        <Edges pos={ti as any} edges={[[50, 30], [50, 70], [30, 20], [30, 40]]} r={30} c={rgba(INK.int, 0.5)} />
        {Object.entries(ti).map(([v, p]) => <TNode key={v} p={p} v={v === '30' ? (n99 > 0.5 ? '99' : '30') : v} r={30} s={24} c={v === '30' && n99 > 0.5 ? INK.bad : INK.int} o={v === '30' ? 1 - 0.6 * Math.sin(n99 * Math.PI) : 1} />)}
        {/* the integer tree stores copies */}
        {cop > 0 ? <>
          <TNode p={{x: 1700, y: 500}} v="30" r={34} s={26} c={INK.int} fill={rgba(INK.int, 0.35)} o={cop} />
          <Lab x={1590} y={550} w={220} center s={24} c={INK.int} o={cop}>integer tree: the value is in the node</Lab>
        </> : null}
      </div>
      <Pane x={L.left} y={620} w={1180} s={24} term lang="plain" lines={[
        S.on('reuse', FX) ? {t: OUT.buf, reply: true, c: INK.bad} : {t: ' ', reply: true},
        S.on('n99') ? {t: OUT.n99, reply: true, c: INK.bad} : {t: ' ', reply: true},
      ]} />
      <Rows x={L.left} y={740} w={1700} s={26} gap={6} rows={[
        {at: 'own', d: 20, t: <>The string trees and the {m('void *', C.text)} tree store pointers to the caller's data: the tree does not own its elements, and their ordering can be broken from outside.</>},
        {at: 'free', t: <>Who frees an element, and when? If it was a local variable, the tree outlives it.</>},
        {at: 'copies', t: <>The integer tree stores copies: no aliasing, nothing to free but the nodes.</>},
      ]} />
    </>
  );
};

// ================================================================ S0407 W6: getting both, a Venn diagram
const CODE_ML = `datatype 'a tree = Empty | Node of 'a * 'a tree * 'a tree

fun insert (eq, lt) v Empty = Node (v, Empty, Empty)
  | insert (eq, lt) v (t as Node (x, l, r)) =
      if eq (v, x) then t
      else if lt (v, x) then Node (x, insert (eq, lt) v l, r)
      else Node (x, l, insert (eq, lt) v r)

(* insert : ('a * 'a -> bool) * ('a * 'a -> bool)
            -> 'a -> 'a tree -> 'a tree *)`;
export const S0407: React.FC = () => {
  const S = useS();
  const lc = {x: 270, y: 450}, rc = {x: 450, y: 450}, R = 170;
  const o = S.on('choose') ? S.lin('choose', 12) : 0;
  const code = S.on('both') ? S.lin('both', 16) : 0;
  const al = S.on('alpha') ? S.sp('alpha') : 0;
  const rej = S.on('rej') ? S.lin('rej', 12) : 0;
  const tg = S.on('tag') ? S.ease('tag', 24) : 0;
  const chip = (t: React.ReactNode, c: string, x: number, y: number, op = 1, bg?: string) => <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%, -50%)', padding: '6px 16px', borderRadius: 999, background: bg || rgba(c, 0.28), border: `3px solid ${c}`, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text, whiteSpace: 'nowrap', opacity: op}}>{t}</div>;
  return (
    <>
      <QStrip k={4} n={4} text={STRIP.q4} />
      <div style={{position: 'absolute', inset: 0, opacity: o}}>
        <Svg>
          <circle cx={lc.x} cy={lc.y} r={R} fill={rgba(INK.int, 0.08)} stroke={INK.int} strokeWidth={4} />
          <circle cx={rc.x} cy={rc.y} r={R} fill={rgba(C.slate, 0.08)} stroke={C.slate} strokeWidth={4} />
        </Svg>
        <Lab x={lc.x - 170} y={lc.y - R - 44} s={28} c={INK.int}>checked</Lab>
        <Lab x={rc.x - 20} y={rc.y - R - 44} s={28} c={C.slate}>one copy, any type</Lab>
        {chip('int tree', INK.int, lc.x - 85, lc.y)}
        {chip('void * tree', C.slate, rc.x + 85, lc.y)}
        {chip('union tree', INK.str, rc.x + 70, lc.y + R + 42, 1 - 0.5 * tg, UNION_BG)}
      </div>
      {al > 0 ? chip("'a tree", INK.fn, (lc.x + rc.x) / 2, lc.y - 40 + (1 - al) * -160, clamp01(al * 2)) : null}
      {tg > 0 ? chip(<>tagged union <span style={{fontSize: 20, padding: '0 8px', borderRadius: 6, background: C.gold, color: C.bg}}>tag</span></>, INK.int, lerp(rc.x + 70, (lc.x + rc.x) / 2, tg), lerp(lc.y + R + 42, lc.y + 60, tg), tg, UNION_BG) : null}
      <Listing x={730} y={L.workTop} w={1090} s={24} code={CODE_ML} lang="ml" o={code} />
      <Lab x={730} y={590} w={1090} s={26} c={C.dim} o={rej} weight={600}><i>Search a {m('string tree', C.dim)} with {m('int', C.dim)} relations, and type checking rejects it: "string tree … expected int tree".</i></Lab>
      <Answer x={L.left} y={700} w={L.width} at="tag" d={30} s={26}>C makes you choose between checked types and one copy of the code. A type with a parameter gives both: one copy, checked at every use. A tagged union, whose tag the compiler checks, does the same for a fixed list of types.</Answer>
      <Takeaway at="take" s={26}>In C, the integer tree is checked but single-purpose, the union is shared but closed and unchecked, and {m('void *', C.text)} is open to anything on trust; a type parameter gives checking and one copy of the code.</Takeaway>
    </>
  );
};

// ================================================================ S0501 outro: an orchard of four trees
export const S0501: React.FC = () => {
  const S = useS();
  const lines = [
    <>An integer tree: pass the relations in; copy only the search path.</>,
    <>A union: one copy of the code for a fixed list of types, unchecked.</>,
    <>{m('void *', C.text)}: any type, every cast on trust.</>,
    <>The critique: in C, generality costs checking.</>,
  ];
  const cols = [[INK.int], [INK.int, INK.str], [C.slate], [INK.fn]];
  const ground = 640;
  const pts = [{x: 0, y: -260}, {x: -70, y: -180}, {x: 70, y: -180}, {x: -105, y: -100}, {x: -35, y: -100}, {x: 35, y: -100}, {x: 105, y: -100}];
  const ed = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
  const hd = S.on('t1') ? S.lin('t1', 12) : 0;
  return (
    <>
      <div style={{position: 'absolute', left: L.left, top: 150, fontFamily: FONT, fontSize: 56, fontWeight: 800, color: C.text, opacity: hd}}>Four problems, one tree</div>
      <Svg><line x1={L.left} y1={ground} x2={L.right} y2={ground} stroke={rgba(ACCENT, 0.6)} strokeWidth={4} opacity={hd} /></Svg>
      {[0, 1, 2, 3].map(i => {
        const k = `t${i + 1}`;
        const p = S.on(k) ? S.sp(k, 0, {damping: 14, stiffness: 110}) : 0;
        const cx = L.left + 215 + i * 430;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: clamp01(p * 2), transform: `translateY(${(1 - p) * 30}px)`}}>
              <Svg>
                <line x1={cx} y1={ground} x2={cx} y2={ground - 70} stroke={ACCENT} strokeWidth={10} strokeLinecap="round" />
                {ed.map(([a, b], j) => <line key={j} x1={cx + pts[a].x} y1={ground + pts[a].y} x2={cx + pts[b].x} y2={ground + pts[b].y} stroke={rgba(cols[i][0], 0.55)} strokeWidth={4} />)}
                <line x1={cx} y1={ground - 70} x2={cx} y2={ground - 100} stroke={ACCENT} strokeWidth={6} />
                {pts.map((q, j) => <circle key={j} cx={cx + q.x} cy={ground + q.y} r={22} fill={rgba(cols[i][j % cols[i].length], 0.35)} stroke={cols[i][j % cols[i].length]} strokeWidth={4} />)}
              </Svg>
              <div style={{position: 'absolute', left: cx - 195, top: ground + 30, width: 390, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, lineHeight: 1.3, textAlign: 'center'}}>
                <div style={{fontFamily: MONO, fontSize: 26, color: cols[i][0], marginBottom: 8}}>{i + 1}</div>{lines[i]}
              </div>
            </div>
          </React.Fragment>
        );
      })}
    </>
  );
};
