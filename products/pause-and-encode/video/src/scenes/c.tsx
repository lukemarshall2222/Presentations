// Chapter 2: Problem 2. P2-Q1, P2-W1 (keyed-alike padlocks), P2-Q2 (the C tree), P2-W2 (burlap: void * hides the type).
import React from 'react';
import {burlap} from '@remotion/effects/burlap';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {Fx} from '../fx';
import {QScene, QStrip, Banner, Answer, Listing, Illus, Lab, Why, q, md, ez, lin, clamp01, lerp, typeIn} from '../motifs';
import {V, LST} from '../values';

const STRIP2 = [md('The types of `insert` and `member`, and why no type error can happen at run time'), 'A generic search tree in C: what can the compiler check?'];

// ================================================================ S0201 P2-Q1
export const S0201: React.FC = () => (
  <QScene k={2} card={1} cards={2} y={200} s={48} text={q('What types does ML give `insert` and `member` from Problem 1? Explain how these types make sure, at compile time, that type errors can\'t happen at run time.')} />
);

// ================================================================ S0202 P2-W1: keyed-alike padlocks
/** A padlock. open 0..1 lifts the shackle; label shows inside the body; bow = the key bow drawn on it (keyed alike). */
export const Padlock: React.FC<{x: number; y: number; label: string; lc: string; open?: number; bow?: string; cap?: string; s?: number; jig?: number}> = ({x, y, label, lc, open = 0, bow, cap, s = 1, jig = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${jig})`}>
    <path d={`M-22,${-6 - open * 22} L-22,${-34 - open * 22} A22,22 0 0 1 22,${-34 - open * 22} L22,${-6 - (open > 0 ? open * 22 + 18 : 0)}`} fill="none" stroke={C.steel} strokeWidth={9} strokeLinecap="round" />
    <rect x={-40} y={-8} width={80} height={66} rx={10} fill="url(#lock)" stroke={C.steelD} strokeWidth={3} />
    <text y={36} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={26} fill={lc}>{label}</text>
    {bow ? <circle cx={28} cy={2} r={7} fill="none" stroke={bow} strokeWidth={3} /> : null}
    {cap ? <text y={92} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={19} fill={C.dim}>{cap}</text> : null}
  </g>
);
/** A key, bow labelled with a type; turn 0..1 rotates it a quarter. */
export const Key: React.FC<{x: number; y: number; c: string; t: string; turn?: number; o?: number; jig?: number}> = ({x, y, c, t, turn = 0, o = 1, jig = 0}) => o <= 0 ? null : (
  <g opacity={o} transform={`translate(${x},${y}) rotate(${-90 + turn * 90 + jig})`}>
    <circle cx={0} cy={-58} r={20} fill={rgba(c, 0.25)} stroke={c} strokeWidth={5} />
    <rect x={-4} y={-38} width={8} height={40} fill={c} />
    <rect x={4} y={-10} width={8} height={5} fill={c} /><rect x={4} y={-20} width={6} height={5} fill={c} />
    <text x={0} y={-52} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={13} fill={C.text} transform={`rotate(${90 - turn * 90} 0 -58)`}>{t}</text>
  </g>
);
export const LockDefs: React.FC = () => (
  <defs><linearGradient id="lock" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#5d6c80" /><stop offset="1" stopColor="#2a3442" /></linearGradient></defs>
);
export const S0202: React.FC = () => {
  const S = useS();
  const code = LST.types;
  const show = typeIn(S, code, 18, 64);
  // insert's four keyed-alike padlocks
  const IY = 470, IX = [560, 760, 960, 1160];
  const kIn = ez(S, 'use', 12), kTurn = ez(S, 'use', 14, 14), openI = ez(S, 'use', 14, 26);
  const gIn = ez(S, 'str', 12), gJig = S.on('str', 14) ? Math.sin((S.f - S.at('str', 14)) * 0.9) * 12 * (1 - clamp01((S.f - S.at('str', 14)) / 30)) : 0;
  // member's two sets
  const MY = 720, MX = [460, 610, 800, 950, 1140, 1290];
  const mA = ez(S, 'both', 14, 10), mB = ez(S, 'both', 14, 40);
  const openA = ez(S, 'both', 14, 22), openB = ez(S, 'both', 14, 52);
  const roleI = ['relation 1', 'relation 2', 'item', 'tree'];
  const memb = [{l: "'a", c: C.tA, cap: 'rel 1 left'}, {l: "'b", c: C.tB, cap: 'rel 1 right'}, {l: "'a", c: C.tA, cap: 'rel 2 left'}, {l: "'b", c: C.tB, cap: 'rel 2 right'}, {l: "'a", c: C.tA, cap: 'item'}, {l: "'b", c: C.tB, cap: 'elements'}];
  const rowO = lin(S, 0, 14, 60);
  return (
    <>
      <QStrip k={2} card={1} cards={2} text={STRIP2[0]} shrink />
      <Listing x={100} y={204} w={1720} s={25} code={code} lang="type" show={show} hl={[{at: 'use', a: 1, b: 1, until: 'both'}, {at: 'both', a: 2, b: 2, until: 'pr'}, {at: 'pr', a: 3, b: 3}]} />
      <Lab x={100} y={IY - 18} s={28} mono wt={800} o={rowO}>insert</Lab>
      <Lab x={100} y={MY - 18} s={28} mono wt={800} o={lin(S, 'both', 12)}>member</Lab>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <LockDefs />
        <g opacity={rowO}>
          {IX.map((x, i) => <Padlock key={i} x={x} y={IY} label={openI > 0.5 ? 'int' : "'a"} lc={openI > 0.5 ? C.int : C.tA} open={openI} bow={C.tA} cap={roleI[i]} jig={i === 2 ? gJig * 0.3 : 0} />)}
          <Key x={IX[0] - 90} y={IY + 20} c={C.int} t="int" turn={kTurn} o={kIn} />
          <Key x={IX[2] + 110} y={IY - 50} c={C.str} t="string" o={gIn} jig={gJig} />
        </g>
        <g opacity={lin(S, 'both', 12)}>
          {MX.map((x, i) => {
            const m = memb[i], isA = i % 2 === 0 || i === 4;
            const op = isA ? openA : openB;
            return <Padlock key={i} x={x} y={MY} label={op > 0.5 ? 'int' : m.l} lc={op > 0.5 ? C.int : m.c} open={op} bow={m.c} cap={m.cap} />;
          })}
          <Key x={MX[0] - 90} y={MY + 20} c={C.int} t="int" turn={openA} o={mA} />
          <Key x={MX[5] + 80} y={MY + 20} c={C.int} t="int" turn={openB} o={mB} />
        </g>
      </svg>
      <Lab x={1440} y={IY - 40} w={380} s={21} c={C.dim} o={lin(S, 'str', 12, 30)} style={{fontStyle: 'italic'}}><span style={{fontFamily: MONO}}>insert intLt intEq "kiwi" nums</span><br />rejected: 'a can't be both int and string</Lab>
      <Lab x={1440} y={MY - 40} w={380} s={21} c={C.dim} o={lin(S, 'mix', 12)} style={{fontStyle: 'italic'}}><span style={{fontFamily: MONO}}>member strLt intEq "kiwi" fruit</span><br />rejected: the two relations disagree</Lab>
      <Lab x={100} y={850} s={24} c={C.dim} o={lin(S, 'pr', 12)}><span style={{fontFamily: MONO, color: C.text}}>printtree</span>: <span style={{fontFamily: MONO}}>pr</span>'s result is thrown away by <span style={{fontFamily: MONO}}>;</span>, so it may be anything; with <span style={{fontFamily: MONO}}>print</span> it is <span style={{fontFamily: MONO}}>unit</span>.</Lab>
      <Illus x={1440} y={IY + 70} o={rowO} t="locks: illustration" />
      <Banner at="safe">A type variable is one type per use, everywhere it appears: a mismatch can't survive compilation.</Banner>
    </>
  );
};

// ================================================================ S0203 P2-Q2
export const S0203: React.FC = () => (
  <QScene k={2} card={2} cards={2} y={150} s={40} text={q('Here is a generic binary search tree in C.')} code={LST.c_tree} lang="c" codeS={25}
    after={q('What can the C compiler check about a call to `member`? What happens if the relations don\'t match the items?')} />
);

// ================================================================ S0204 P2-W2: what void * hides
const PARTS = [5, 3, 8];
const Part: React.FC<{x: number; y: number; v: number}> = ({x, y, v}) => (
  <div style={{position: 'absolute', left: x - 70, top: y - 70, width: 140, height: 140}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 24, background: 'linear-gradient(160deg, #eef3f9, #7d8ca0)', border: '4px solid #c9d6e6', boxShadow: 'inset 0 -8px 0 rgba(0,0,0,0.2)'}} />
    <div style={{position: 'absolute', left: 44, top: 44, width: 52, height: 52, borderRadius: 26, background: '#3b4757', border: '3px solid #95a3b5'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 14, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 30, color: C.int}}>{v}</div>
  </div>
);
const Bundle: React.FC<{x: number; y: number; w: number; open?: number}> = ({x, y, w, open = 0}) => w <= 0 ? null : (
  <div style={{position: 'absolute', left: x - 92, top: y - 92 + open * 120, width: 184, height: 184, opacity: w * (1 - open), transform: `scale(${0.8 + 0.2 * w}) rotate(${open * 18}deg)`}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: '42% 48% 40% 50%', background: 'radial-gradient(circle at 40% 35%, #c9a46a, #8a6a3a)', border: '3px solid #6b5129'}} />
    <div style={{position: 'absolute', left: 72, top: -8, width: 40, height: 30, borderRadius: '50% 50% 20% 20%', background: '#8a6a3a', border: '3px solid #6b5129'}} />
  </div>
);
export const S0204: React.FC = () => {
  const S = useS();
  const show1 = typeIn(S, LST.c_calls, 18, 50), show2 = typeIn(S, LST.c_term, 54, 90);
  const wrap = ez(S, 'wrap', 40);
  const tool = ez(S, 'clean', 20);
  const opened = ez(S, 'zero', 18);
  const ml = ez(S, 'ml', 16);
  const XS = [1170, 1400, 1630], Y = 380;
  const BX = XS[0];
  const fx0 = S.at('wrap');
  return (
    <>
      <QStrip k={2} card={2} cards={2} text={STRIP2[1]} shrink />
      <Lab x={100} y={200} s={22} c={C.dim} o={lin(S, 0, 12, 14)}>On a C tree of the ints <span style={{fontFamily: MONO, color: C.int}}>5, 3, 8</span>:</Lab>
      <Listing x={100} y={236} w={960} s={23} code={LST.c_calls} lang="c" show={show1} />
      <Listing x={100} y={350} w={960} s={23} code={LST.c_term} lang="plain" show={show2} style={{background: '#060c16'}} />
      <Why x={100} y={540} w={960} s={24} lines={[
        {at: 'wrap', d: 40, t: md('The compiler checks only that each argument is some pointer, and that the relations take two `void *`.')},
        {at: 'clean', t: md('Any pointer converts to `void *`, so the mismatched call compiles without a single warning.')},
        {at: 'zero', t: md('At run time `strLt` reads the stored ints\' bytes as text: here `0`; in general, undefined.')},
      ]} />
      <Answer x={100} y={760} w={960} s={23} at="ml" d={40}>ML ties the relations to the items with one type variable and rejects a mismatch before the run. C's <span style={{fontFamily: MONO}}>void *</span> erases the item's type, so the mismatch compiles and shows up, if at all, as a wrong answer.</Answer>
      {/* the parts, then the cloth bundles; burlap (its only use) textures the wrapping */}
      <div style={{position: 'absolute', left: 0, top: 0, opacity: lin(S, 0, 12, 20)}}>
        {PARTS.map((v, i) => <Part key={v} x={XS[i]} y={Y} v={v} />)}
      </div>
      {S.on('wrap') ? (
        <Fx x={1060} y={260} w={700} h={330} effects={[burlap({amount: 0.25 + 0.6 * clamp01((S.f - fx0) / 40), size: 5, roughness: 0.8, color: '#3a2a12'})]}>
          {PARTS.map((v, i) => <Bundle key={v} x={XS[i] - 1060} y={Y - 260} w={wrap} open={i === 0 ? opened : 0} />)}
        </Fx>
      ) : null}
      {/* the strLt tool goes through */}
      {tool > 0 ? (
        <div style={{position: 'absolute', left: lerp(1700, BX + 40, tool), top: Y - 220 + (1 - tool) * -30, opacity: tool * (1 - opened * 0.6)}}>
          <svg width={160} height={150} style={{overflow: 'visible'}}>
            <rect x={60} y={0} width={26} height={110} rx={10} fill={rgba(C.str, 0.85)} stroke={C.str} strokeWidth={3} />
            <polygon points="60,110 86,110 73,140" fill={C.str} />
          </svg>
          <div style={{position: 'absolute', left: 100, top: 20, fontFamily: MONO, fontWeight: 800, fontSize: 28, color: C.str}}>strLt</div>
        </div>
      ) : null}
      <Lab x={BX - 100} y={Y + 110} w={200} center s={22} c={C.green} o={lin(S, 'clean', 10, 22) * (1 - opened)}>goes through</Lab>
      <Lab x={BX + 80} y={Y - 30} s={40} mono wt={800} c={C.dim} o={opened}>{V.c.wrong}</Lab>
      <Lab x={1100} y={Y + 140} s={22} c={C.dim} o={wrap}>the item's type, out of sight</Lab>
      {/* callback to P2-W1: the keyed-alike padlocks, in miniature; the green key won't turn */}
      {ml > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: ml}}>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <defs><linearGradient id="lock" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#5d6c80" /><stop offset="1" stopColor="#2a3442" /></linearGradient></defs>
          {[1220, 1330, 1440, 1550].map((x, i) => <Padlock key={i} x={x} y={720} label="int" lc={C.int} open={1} bow={C.tA} s={0.8} />)}
          <Key x={1460} y={630} c={C.str} t="string" jig={Math.sin(S.f * 0.8) * 10 * (1 - lin(S, 'ml', 30, 20))} />
        </svg>
        <Lab x={1160} y={800} s={22} c={C.dim}>callback: the keyed-alike padlocks, from the types</Lab>
      </div> : null}
      <Illus x={1080} y={880} o={lin(S, 0, 12, 20)} t="parts and cloth: illustration" />
      <Banner at="thrown">'a keeps the item's type and connects everything to it; void * throws it away.</Banner>
    </>
  );
};
void FONT;
