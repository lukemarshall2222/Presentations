// Chapter 2: Problem 2, when are two types the same? (three parts)
import React from 'react';
import {outline} from '@remotion/effects/outline';
import {contrast} from '@remotion/effects/contrast';
import {C, FONT, MONO, rgba, useS, Arrow, Svg, interpolate, CL} from '../kit';
import {QScene, QStrip, Answer, Takeaway, Listing, Rows, Lab, Mono, Illus, Fx, ez, lerp, clamp01, typedN, paintCode} from '../series';
import {C_STRUCT_ERR} from '../model';

const m = (t: string, c: string = C.gold) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c}}>{t}</span>;
const Q1 = 'Why do languages need a notion of type equivalence?';
const Q2 = 'Explain structural equivalence of types.';
const Q3 = 'What goes wrong with structural equivalence, and how can it be fixed? C is a good model.';

/** A parts list: a type taken apart, one line per part (constructor, index, element), with optional ticks. */
const Parts: React.FC<{x: number; y: number; w?: number; title: React.ReactNode; rows: [string, string][]; at: string; d?: number; tick?: string; head?: React.ReactNode; headBg?: string}> =
  ({x, y, w = 420, title, rows, at, d = 0, tick, head, headBg}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const p = ez(S, at, 16, d);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, opacity: p, transform: `translateY(${(1 - p) * 20}px)`, boxSizing: 'border-box', borderRadius: 14, background: C.panel, border: `2px solid ${rgba(C.slate, 0.5)}`, overflow: 'hidden'}}>
        <div style={{position: 'relative', padding: '10px 18px', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, borderBottom: `1px solid ${C.line}`, background: headBg}}>{head}{title}</div>
        {rows.map(([k, v], i) => (
          <div key={i} style={{display: 'flex', alignItems: 'baseline', gap: 14, padding: '7px 18px', fontFamily: FONT, fontSize: 24, color: C.dim}}>
            <span style={{width: 130}}>{k}</span>
            <span style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text, flex: 1}}>{v}</span>
            {tick && S.on(tick, i * 6) ? <span style={{color: C.green, fontWeight: 900, fontSize: 28, opacity: S.lin(tick, 8, i * 6)}}>✓</span> : null}
          </div>
        ))}
      </div>
    );
  };
const ARR: [string, string][] = [['constructor', 'array'], ['index', '[0..9]'], ['element', 'integer']];
const DBL: [string, string][] = [['constructor', 'struct'], ['field x', 'double'], ['field y', 'double']];

// ================================================================ S0201 Q1
export const S0201: React.FC = () => (
  <QScene k={2} n={5} part={1} parts={3} text={['Why do languages need a notion of ', {t: 'type equivalence', c: C.gold, at: 'q', b: true}, '?']} />
);

// ================================================================ S0202 W1: one type, many spellings
export const S0202: React.FC = () => {
  const S = useS();
  // a short code line with an assignment, a call, a comparison and a return
  const parts = [{t: 'x := e;', at: 'asg', k: 'assign'}, {t: 'p(y);', at: 'call', k: 'call'}, {t: 'if u = v then …', at: 'cmp', k: 'compare'}, {t: 'return w', at: 'ret', k: 'return'}];
  const s = 38, cw = s * 0.6, x0 = 160, y0 = 410;
  let col = 0;
  const pos = parts.map(p => { const c = col; col += p.t.length + 4; return c; });
  const sp = ['array [0..9] of integer', 'array [0..9] of integer', 'vector'];
  const braceP = S.on('equal') ? ez(S, 'equal', 18) : 0;
  return (
    <>
      <QStrip k={2} n={5} part={1} parts={3} text={Q1} shrink />
      <Lab x={100} y={230} s={28} c={C.dim}>The checker keeps asking: is this the type that's needed here?</Lab>
      <div style={{position: 'absolute', left: 110, top: y0 - 24, width: col * cw + 60, height: 96, borderRadius: 16, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.4)}`}} />
      {parts.map((p, i) => (
        <React.Fragment key={i}>
          <Mono x={x0 + pos[i] * cw} y={y0} s={s}>{paintCode(p.t, 'pascal')}</Mono>
          {S.on(p.at) ? (
            <div style={{position: 'absolute', left: x0 + pos[i] * cw + (p.t.length * cw) / 2 - 42, top: y0 - 86 - (1 - S.sp(p.at)) * 30, opacity: clamp01(S.sp(p.at) * 2), display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
              <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 800, color: C.bg, background: C.amber, borderRadius: 10, padding: '2px 14px'}}>=?</div>
            </div>
          ) : null}
          {S.on(p.at) ? <Lab x={x0 + pos[i] * cw} y={y0 + 82} w={p.t.length * cw} center s={22} c={C.dim} o={S.lin(p.at, 10)}>{p.k}</Lab> : null}
        </React.Fragment>
      ))}
      {/* three spellings of one type, stacked */}
      {sp.map((t, i) => {
        const on = S.on('ways', 8 + i * 12);
        const p = on ? ez(S, 'ways', 14, 8 + i * 12) : 0;
        return (
          <div key={i} style={{position: 'absolute', left: 200, top: 590 + i * 90, opacity: p, transform: `translateX(${(1 - p) * -30}px)`, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text, background: C.panel, border: `2px solid ${rgba(C.slate, 0.4)}`, borderRadius: 12, padding: '6px 20px'}}>
            {i === 2 ? <span style={{color: C.dim}}>type </span> : null}{paintCode(t, 'pascal')}{i === 2 ? <span style={{color: C.dim}}> = array [0..9] of integer</span> : null}
          </div>
        );
      })}
      {braceP > 0 ? <svg style={{position: 'absolute', left: 1300, top: 580, overflow: 'visible'}} width={200} height={300}>
        <path d="M 10 10 Q 50 10 50 60 L 50 115 Q 50 140 80 140 Q 50 140 50 165 L 50 220 Q 50 270 10 270" fill="none" stroke={C.gold} strokeWidth={6} strokeLinecap="round" strokeDasharray={700} strokeDashoffset={700 * (1 - braceP)} />
        <text x={100} y={162} fill={C.gold} fontFamily={MONO} fontWeight={800} fontSize={70} opacity={braceP}>?</text>
      </svg> : null}
      {braceP > 0 ? <Lab x={1500} y={680} w={320} s={28} c={C.gold} o={braceP}>which count as the same type?</Lab> : null}
      <Takeaway at="equal" d={30} s={30}>"The same type" needs a definition, because one type has many spellings.</Takeaway>
    </>
  );
};

// ================================================================ S0203 Q2
export const S0203: React.FC = () => (
  <QScene k={2} n={5} part={2} parts={3} text={['Explain ', {t: 'structural equivalence', c: C.gold, at: 'q', b: true}, ' of types.']} />
);

// ================================================================ S0204 W2: expand, then compare shapes
export const S0204: React.FC = () => {
  const S = useS();
  const s = 36, cw = s * 0.6, cx = 150, cy = 420, lh = s * 1.6;
  const L1 = 'type vector = array [0..9] of integer;', L2a = 'var a : ', L3a = '    b : ';
  const rhs = 'array [0..9] of integer';
  const rhsCol = L1.indexOf(rhs);
  const typeP = (i: number) => S.on('def', 20 + i * 10) ? clamp01((S.f - S.at('def', 20 + i * 10)) / 14) : 0;
  const exP = S.on('expand') ? ez(S, 'expand', 26, 8) : 0;
  const shape = S.on('like') ? ez(S, 'like', 16) : 0;
  const tx = cx + L2a.length * cw;
  const TypeText: React.FC<{t: string; o?: number}> = ({t, o = 1}) => <div style={{position: 'absolute', left: 0, top: 0, fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.blue, whiteSpace: 'pre', opacity: o}}>{t}</div>;
  return (
    <>
      <QStrip k={2} n={5} part={2} parts={3} text={Q2} shrink />
      <Rows x={100} y={225} w={1720} s={29} rows={[
        {at: 'def', t: <><b style={{color: C.gold}}>Structural equivalence:</b> two types are equivalent if they are the same basic type, or are built by the same type constructor from equivalent types.</>, why: <>type names are replaced by their definitions first</>},
      ]} whyBelow />
      {/* the declarations */}
      <div style={{position: 'absolute', left: cx - 40, top: cy - 24, width: 1000, height: lh * 3 + 40, borderRadius: 16, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.4)}`}} />
      <Mono x={cx} y={cy} s={s} o={typeP(0)}>{paintCode(L1.slice(0, Math.round(L1.length * typeP(0))), 'pascal')}</Mono>
      <Mono x={cx} y={cy + lh} s={s} o={typeP(1)}>{paintCode(L2a, 'pascal')}</Mono>
      <Mono x={cx} y={cy + 2 * lh} s={s} o={typeP(2)}>{paintCode(L3a, 'pascal')}</Mono>
      {/* a's type: the name vector, then (expanded) the definition's right-hand side */}
      <div style={{position: 'absolute', left: tx, top: cy + lh, width: rhs.length * cw + 10, height: lh}}>
        {shape > 0 ? (
          <Fx w={rhs.length * cw + 10} h={lh} effects={[outline({width: 2, color: C.blue, outlineOnly: true, opacity: shape})]}>
            <TypeText t={rhs} />
          </Fx>
        ) : <TypeText t={exP >= 1 ? rhs : 'vector;'} o={exP >= 1 ? 1 : typeP(1) * (1 - exP)} />}
      </div>
      {exP > 0 && exP < 1 ? <div style={{position: 'absolute', left: lerp(cx + rhsCol * cw, tx, exP), top: lerp(cy, cy + lh, exP) - Math.sin(exP * Math.PI) * 30, fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.gold, whiteSpace: 'pre', opacity: 0.9}}>{rhs}</div> : null}
      {exP >= 1 && shape === 0 ? <Mono x={tx + rhs.length * cw} y={cy + lh} s={s}>;</Mono> : null}
      {/* b's type */}
      <div style={{position: 'absolute', left: tx, top: cy + 2 * lh, width: rhs.length * cw + 10, height: lh, opacity: typeP(2)}}>
        {shape > 0 ? (
          <Fx w={rhs.length * cw + 10} h={lh} effects={[outline({width: 2, color: C.blue, outlineOnly: true, opacity: shape})]}>
            <TypeText t={rhs} />
          </Fx>
        ) : <TypeText t={rhs + ';'} />}
      </div>
      {/* parts lists beside each variable */}
      <Parts x={1180} y={360} w={300} title="a" rows={ARR} at="like" d={10} tick="eq" />
      <Parts x={1520} y={360} w={300} title="b" rows={ARR} at="like" d={18} tick="eq" />
      {S.on('like', 10) ? <Lab x={1180} y={320} s={22} c={C.dim} o={S.lin('like', 10, 10)} style={{letterSpacing: 2, textTransform: 'uppercase'}}>parts lists</Lab> : null}
      <Answer x={150} y={700} w={1000} at="eq" s={32}>{m('a')} and {m('b')} have equivalent types.</Answer>
      <Takeaway at="eq" d={36} s={30}>Structural: expand the names, then compare the shapes.</Takeaway>
    </>
  );
};

// ================================================================ S0205 Q3
export const S0205: React.FC = () => (
  <QScene k={2} n={5} part={3} parts={3} text={[
    'What ', {t: 'problems', c: C.red, at: 'q', b: true}, ' does structural equivalence have, and how can they be fixed? Describe a more restrictive but still reasonable notion that avoids them; ',
    {t: 'C', c: C.gold, at: 'q', b: true}, ' is a good model.',
  ]} />
);

// ================================================================ S0206 W3: a stop at every struct
const CFIX = `typedef double celsius;   typedef double fahrenheit;
celsius c = f;           /* accepted: both are double */
struct point p;  struct complex z;
p = z;                   /* error: incompatible type 'struct complex' */`;
export const S0206: React.FC = () => {
  const S = useS();
  // problem 1: the expansion of link unrolls to the right, each step smaller, while a spinner turns
  const chain = ['link', '↑cell', '↑record info : integer; next : link end', '↑record … next : ↑record … next : link end … end'];
  const unroll = S.on('never') ? interpolate(S.f, [S.at('never'), S.at('acc')], [0, 1], CL) : 0;
  const halt = S.on('stops') ? ez(S, 'stops', 24) : 0;
  const steps = Math.min(chain.length, Math.floor(unroll * 4.2) + 1);
  const ux = 100, uy = 238;
  let x = ux;
  // problem 2 and the fix
  const fixP = S.on('fix') ? ez(S, 'fix', 22) : 0;
  const k = interpolate(fixP, [0, 1], [1, 1.9]);   // contrast lifts the two hatched headers apart
  const arrowBreak = S.on('new', 10) ? ez(S, 'new', 14, 10) : 0;
  const hatch = (id: string, cross: boolean) => (
    <svg style={{position: 'absolute', inset: 0}} width="100%" height="100%">
      <defs><pattern id={id} width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1={0} y1={0} x2={0} y2={14} stroke={C.gold} strokeWidth={4} />{cross ? <line x1={0} y1={0} x2={14} y2={0} stroke={C.gold} strokeWidth={4} /> : null}
      </pattern></defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} opacity={0.55} />
    </svg>
  );
  return (
    <>
      <QStrip k={2} n={5} part={3} parts={3} text={Q3} shrink />
      {/* problem 1's unrolling chain */}
      {S.on('rec') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('rec', 12)}}>
        <Mono x={ux} y={uy - 6} s={26} c={C.dim}>{'type link = ↑cell;  cell = record info : integer;  next : link end'}</Mono>
        {halt < 1 ? chain.slice(0, steps).map((t, i) => {
          const sz = 34 * Math.pow(0.82, i);
          const el = <div key={i} style={{position: 'absolute', left: x, top: uy + 52 + i * 4, fontFamily: MONO, fontSize: sz, fontWeight: 700, color: i === 0 ? C.text : C.blue, whiteSpace: 'nowrap', opacity: (1 - halt) * (i === 0 ? 1 : clamp01(unroll * 4.2 - i + 1))}}>{i > 0 ? <span style={{color: C.dim}}>{' ⇒ '}</span> : null}{t}</div>;
          x += (t.length + (i > 0 ? 3 : 0)) * sz * 0.6;
          return el;
        }) : null}
        {unroll > 0 && halt < 1 ? <svg style={{position: 'absolute', left: 1760, top: uy + 46}} width={52} height={52}>
          <circle cx={26} cy={26} r={18} fill="none" stroke={C.line} strokeWidth={6} />
          <path d="M 26 8 A 18 18 0 0 1 44 26" fill="none" stroke={C.amber} strokeWidth={6} strokeLinecap="round" transform={`rotate(${(S.f * 14) % 360} 26 26)`} />
        </svg> : null}
        {unroll > 0 && halt < 1 ? <Illus x={1400} y={uy - 2} t="illustration: a naive checker" /> : null}
        {halt > 0 ? <div style={{position: 'absolute', left: ux, top: uy + 52, whiteSpace: 'nowrap', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.gold, opacity: halt}}>link <span style={{color: C.dim}}>⇒</span> ↑ struct cell <span style={{fontFamily: FONT, fontSize: 26, color: C.green}}>  ✓ stops at the name</span></div> : null}
      </div> : null}
      <Rows x={100} y={360} w={780} s={28} gap={14} num whyBelow rows={[
        {at: 'rec', t: <>Recursive types never finish expanding.</>, why: <>a naive checker loops</>},
        {at: 'acc', t: <>Unrelated types are confused.</>, why: <>{m('struct point')} and {m('struct complex')}, both two doubles</>},
        {at: 'det', t: <>Unclear details.</>, why: <>do field names count? do {m('[0..9]')} and {m('[1..10]')} match?</>},
      ]} />
      {/* problem 2: two parts lists, identical; a two-way arrow; then each struct its own hatched header */}
      <div style={{position: 'absolute', left: 940, top: 385, width: 880, height: 250}}>
        <Fx w={880} h={250} effects={fixP > 0 ? [contrast({amount: k})] : []}>
          <Parts x={0} y={0} w={340} title="struct point" rows={DBL} at="pc" head={fixP > 0 ? <div style={{position: 'absolute', inset: 0, opacity: fixP}}>{hatch('hp', false)}</div> : null} />
          <Parts x={540} y={0} w={340} title="struct complex" rows={DBL} at="pc" d={8} head={fixP > 0 ? <div style={{position: 'absolute', inset: 0, opacity: fixP}}>{hatch('hc', true)}</div> : null} />
        </Fx>
      </div>
      {S.on('pc') ? <Lab x={940} y={352} s={20} c={C.dim} o={S.lin('pc', 10)} style={{letterSpacing: 2, textTransform: 'uppercase'}}>parts lists, as before</Lab> : null}
      {S.on('inter') ? <svg style={{position: 'absolute', left: 1300, top: 465, overflow: 'visible'}} width={160} height={60}>
        <g opacity={S.lin('inter', 10)} stroke={arrowBreak > 0 ? C.red : C.amber} fill={arrowBreak > 0 ? C.red : C.amber} strokeWidth={6} strokeLinecap="round">
          <g transform={`rotate(${-18 * arrowBreak} 0 30) translate(${-14 * arrowBreak} 0)`}><line x1={14} y1={30} x2={78} y2={30} /><polygon points="0,30 20,18 20,42" stroke="none" /></g>
          <g transform={`rotate(${18 * arrowBreak} 160 30) translate(${14 * arrowBreak} 0)`}><line x1={82} y1={30} x2={146} y2={30} /><polygon points="160,30 140,18 140,42" stroke="none" /></g>
        </g>
      </svg> : null}
      {S.on('inter') ? <Lab x={1290} y={535} w={170} center s={19} c={arrowBreak > 0 ? C.red : C.amber} o={S.lin('inter', 10)}>{arrowBreak > 0 ? 'not the same type' : 'interchangeable'}</Lab> : null}
      {/* C's fix */}
      {S.on('fix') ? <Lab x={100} y={618} w={1720} s={27} c={C.text} o={S.lin('fix', 12)}><b style={{color: C.gold}}>C's fix:</b> structural for everything except structs and unions. Each {m('struct')} declaration is a new type, equal only to itself; {m('typedef')} only names a type.</Lab> : null}
      <Listing x={100} y={706} w={1720} s={26} code={CFIX} lang="c" o={S.on('fix') ? S.lin('fix', 12) : 0} show={i => S.on('new', 6) ? clamp01((S.f - S.at(i < 3 ? 'new' : 'err', i < 3 ? 6 + i * 8 : 0)) / 12) : 0} hl={[{at: 'err', a: 4, b: 4, c: C.red}]} />
      {S.on('err', 12) ? <Mono x={110} y={900} s={22} c={C.red} o={S.lin('err', 10, 12)}>{'clang: ' + C_STRUCT_ERR.replace(/^error: /, '')}</Mono> : null}
      <Takeaway at="stops" d={40} s={29}>Make each record declaration its own type, and the shapes stop colliding and stop looping.</Takeaway>
    </>
  );
};
