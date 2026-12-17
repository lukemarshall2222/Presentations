// Chapters 5–6: Toolkit H (unification), Problem 5 (what a pattern demands), Problem 6 (three unification problems).
import React from 'react';
import {blur} from '@remotion/effects/blur';
import {linearProgressiveBlur} from '@remotion/effects/linear-progressive-blur';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {QScene, QStrip, Answer, Takeaway, Toolkit, Listing, Pane, Rows, Lab, Mono, Illus, Fx, Wrong, ez, lerp, clamp01} from '../series';
import {unify, U_FX, U1, U2, U3, PAT, EVENQ} from '../model';
import {EVEN} from '../prolog';

const m = (t: string, c: string = C.gold) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c}}>{t}</span>;
const cw = (s: number) => s * 0.6;
const Mark: React.FC<{ok: boolean; o?: number; s?: number}> = ({ok, o = 1, s = 40}) => <span style={{fontFamily: FONT, fontWeight: 900, fontSize: s, color: ok ? C.green : C.red, opacity: o}}>{ok ? '✓' : '✗'}</span>;

// ================================================================ S0501 Toolkit H: unification, with two small term trees
const U_DEMO = unify([[['f', 'X', 'b'], ['f', 'a', 'Y']]]);      // {X ↦ a, Y ↦ b}; common instance f(a, b)
const TermTree: React.FC<{x: number; y: number; kids: {t: string; c?: string; sub?: string; subP?: number}[]; o?: number}> = ({x, y, kids, o = 1}) => (
  <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}} width={1} height={1}>
    {kids.map((_, i) => <line key={i} x1={x} y1={y + 20} x2={x + (i - 0.5) * 120} y2={y + 110} stroke={C.line} strokeWidth={4} />)}
    <circle cx={x} cy={y} r={30} fill="#24305a" stroke={C.blue} strokeWidth={4} />
    <text x={x} y={y + 11} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={32}>f</text>
    {kids.map((k, i) => {
      const kx = x + (i - 0.5) * 120, ky = y + 130;
      const sp = k.subP ?? 0;
      return (
        <g key={i}>
          <circle cx={kx} cy={ky} r={30} fill={k.sub && sp > 0 ? rgba(C.green, 0.25 * sp) : '#1b2444'} stroke={k.c || C.slate} strokeWidth={4} />
          <text x={kx} y={ky + 11} textAnchor="middle" fill={k.c || C.text} fontFamily={MONO} fontWeight={700} fontSize={32} opacity={1 - sp}>{k.t}</text>
          {k.sub ? <text x={kx} y={ky + 11} textAnchor="middle" fill={C.green} fontFamily={MONO} fontWeight={700} fontSize={32} opacity={sp}>{k.sub}</text> : null}
        </g>
      );
    })}
  </svg>
);
export const S0501: React.FC = () => {
  const S = useS();
  const sub = ez(S, 'unif', 18), slide = ez(S, 'ci', 26);
  const bind = Object.fromEntries(U_DEMO.mgu!);
  const ax = lerp(1290, 1460, slide), bx = lerp(1630, 1460, slide);
  const cross = ez(S, 'occ', 14, 16);
  return (
    <>
      <Toolkit title="Unification" w={1010} s={29} rows={[
        {at: 'subst', k: 'Substitution:', t: <>maps variables to terms, like {m('{X ↦ g(a)}')}. Applying it replaces each mapped variable everywhere.</>},
        {at: 'unif', k: 'Unifier:', t: <>a substitution that makes two terms identical; the result is their <b>common instance</b>.</>},
        {at: 'mgu', k: 'Most general unifier:', t: <>every other unifier is it followed by more substitution.</>},
        {at: 'occ', k: 'Occurs check:', t: <>{m('X')} can't be mapped to a term that contains {m('X')}.</>},
        {at: 'lists', k: 'Lists:', t: <>{m('[]')}, {m('[a,b,c]')}, {m('[H|T]')} with head H and tail T; {m('_')} is a fresh variable each time it appears.</>},
      ]} />
      <Lab x={1210} y={220} s={22} c={C.dim} o={S.lin('subst', 10)} style={{letterSpacing: 2, textTransform: 'uppercase'}}>two terms</Lab>
      <TermTree x={ax} y={300} o={S.lin('subst', 12)} kids={[{t: 'X', c: C.gold, sub: bind.X, subP: sub}, {t: 'b'}]} />
      <TermTree x={bx} y={300} o={S.lin('subst', 12) * (1 - slide)} kids={[{t: 'a'}, {t: 'Y', c: C.gold, sub: bind.Y, subP: sub}]} />
      <Mono x={1210} y={540} s={30} c={C.gold} o={sub}>{'{' + U_DEMO.mgu!.map(([v, t]) => `${v} ↦ ${t}`).join(', ') + '}'}</Mono>
      <Lab x={1210} y={600} s={26} c={C.green} o={slide}>common instance: {m(U_DEMO.instances![0], C.green)}</Lab>
      {/* the occurs check */}
      {S.on('occ') ? (
        <div style={{position: 'absolute', left: 1210, top: 700, opacity: S.lin('occ', 10)}}>
          <Mono x={0} y={0} s={40} c={C.text}>{'X ↦ f(X)'}</Mono>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}><line x1={-10} y1={44} x2={-10 + 220 * cross} y2={44 - 24 * cross} stroke={C.red} strokeWidth={7} strokeLinecap="round" /></svg>
          <Lab x={0} y={64} s={22} c={C.red} o={cross}>X occurs inside f(X)</Lab>
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0502 Problem 5, part 1
export const S0502: React.FC = () => (
  <QScene k={5} n={9} part={1} parts={3} s={46} codeS={40} lang="prolog" code={'(a)  []\n(b)  [_,_,_]\n(c)  [X,Y,X|_]'} text={[
    'Each term constrains the terms that unify with it. What is the constraint?',
  ]} />
);

// ================================================================ S0503 W1: patterns as slots
const P5STRIP = (k: number) => [<>What each of {m('[]')}, {m('[_,_,_]')}, {m('[X,Y,X|_]')} demands</>, <>Why {m('f(X) = X')} has no unifier</>, <>Prolog clauses for {m('isEvenLength')}</>][k - 1];
const Slot: React.FC<{x: number; y: number; t: string; c?: string; soft?: boolean; w?: number}> = ({x, y, t, c = C.slate, soft, w = 110}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 90, boxSizing: 'border-box', borderRadius: 12, border: `3px ${soft ? 'dashed' : 'solid'} ${rgba(c, soft ? 0.45 : 0.9)}`, background: rgba(c, soft ? 0.04 : 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 38, fontWeight: 700, color: soft ? C.dim : C.text}}>{t}</div>
);
export const S0503: React.FC = () => {
  const S = useS();
  const rows = [{y: 250, at: 'a', pat: '[]'}, {y: 470, at: 'b', pat: '[_,_,_]'}, {y: 690, at: 'c', pat: '[X,Y,X|_]'}];
  const sx = 440;
  const tie = ez(S, 'tie', 18), zP = ez(S, 'z', 24, 10);
  const ex = (at: string, d: number, t: string, ok: boolean, x: number, y: number, extra?: React.ReactNode) => S.on(at, d) ? (
    <div key={t} style={{position: 'absolute', left: x + (1 - ez(S, at, 16, d)) * 80, top: y, opacity: S.lin(at, 10, d), display: 'flex', alignItems: 'center', gap: 14}}>
      <span style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>{t}</span><Mark ok={ok} s={38} />{extra}
    </div>
  ) : null;
  const truthy = (s: string) => s !== 'false';
  return (
    <>
      <QStrip k={5} n={9} part={1} parts={3} text={P5STRIP(1)} shrink />
      {rows.map((r, i) => (
        <React.Fragment key={i}>
          <Lab x={100} y={r.y + 4} s={26} c={C.dim}>{`(${'abc'[i]})`}</Lab>
          <Mono x={160} y={r.y} s={36} c={C.text}>{r.pat}</Mono>
        </React.Fragment>
      ))}
      {/* (a): an empty tray */}
      <div style={{position: 'absolute', left: sx, top: 250, width: 200, height: 70, boxSizing: 'border-box', borderRadius: '0 0 22px 22px', borderLeft: `4px solid ${C.slate}`, borderRight: `4px solid ${C.slate}`, borderBottom: `4px solid ${C.slate}`, opacity: S.lin('a', 12)}} />
      <Lab x={sx} y={340} s={22} c={C.dim} o={S.lin('a', 12, 8)}>only the empty list, or a variable</Lab>
      {/* (b): three slots under blur: anything goes */}
      <div style={{position: 'absolute', left: sx - 20, top: 450, opacity: S.lin('b', 12)}}>
        <Fx w={420} h={130} effects={[blur({radius: 7})]}>
          {[0, 1, 2].map(k => <Slot key={k} x={20 + k * 130} y={20} t="_" />)}
        </Fx>
      </div>
      <Lab x={sx} y={582} s={22} c={C.dim} o={S.lin('b', 12, 8)}>exactly three elements, each one anything</Lab>
      {/* (c): four slots, the two X slots tied, the tail soft */}
      <div style={{opacity: S.lin('c', 12)}}>
        <Slot x={sx} y={670} t="X" c={C.gold} />
        <Slot x={sx + 130} y={670} t="Y" />
        <Slot x={sx + 260} y={670} t="X" c={C.gold} />
        <Slot x={sx + 390} y={670} t="_" soft w={130} />
        <Lab x={sx + 394} y={765} s={19} c={C.dim}>the rest</Lab>
      </div>
      {tie > 0 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
          <path d={`M ${sx + 55} 668 C ${sx + 55} 610, ${sx + 315} 610, ${sx + 315} 668`} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="6 8" opacity={tie} />
        </svg>
      ) : null}
      <Lab x={sx} y={792} s={22} c={C.dim} o={S.lin('c', 12, 8)}>at least three elements; the first and third unify</Lab>
      {/* examples slide in, checked by the engine */}
      {ex('a', 14, '[]', truthy(PAT.a0), 1060, 250)}
      {ex('a', 30, '[a]', truthy(PAT.a1), 1380, 250)}
      {ex('b', 40, '[a,f(b),[c]]', truthy(PAT.b3), 1060, 480)}
      {ex('b', 60, '[a,b]', truthy(PAT.b2), 1500, 480)}
      {ex('c', 30, '[a,b,a]', truthy(PAT.caba), 1060, 640)}
      {ex('c', 46, '[a,b,c]', truthy(PAT.cabc), 1440, 640)}
      {ex('z', 0, '[f(Z),b,f(c)]', truthy(PAT.cZ), 1060, 740)}
      {zP > 0 ? <Mono x={1060} y={812} s={28} c={C.green} o={zP}>{PAT.cZ.split(', ').filter(x => x.startsWith('Z')).join('') + '   (the tie: f(Z) = f(c))'}</Mono> : null}
      <Takeaway at="z" d={30}>A repeated variable is a constraint; an underscore is none.</Takeaway>
    </>
  );
};

// ================================================================ S0504 Problem 5, part 2
export const S0504: React.FC = () => (
  <QScene k={5} n={9} part={2} parts={3} s={50} text={[
    'The unification problem ', {t: '{ f(X) = X }', mono: true}, ' has no unifier. Explain why.',
  ]} />
);

// ================================================================ S0505 W2: a term that never ends
export const S0505: React.FC = () => {
  const S = useS();
  const layers = S.on('grow') ? Math.min(14, 1 + Math.floor((S.f - S.at('grow')) / 7)) : 0;
  const ring = ez(S, 'occ', 16, 6);
  const eqS = 80, eqX = 600, eqY = 250;
  // the growing term: f( f( f( … laid out left to right, each layer smaller
  const parts: {t: string; s: number; x: number}[] = [];
  let x = 40, s = 100;
  for (let i = 0; i < layers; i++) { parts.push({t: 'f(', s, x}); x += cw(s) * 2 + 2; s *= 0.87; }
  if (layers) parts.push({t: 'X', s, x});
  return (
    <>
      <QStrip k={5} n={9} part={2} parts={3} text={P5STRIP(2)} shrink />
      <Mono x={eqX} y={eqY} s={eqS} c={C.text}>{'f(X) = X'}</Mono>
      {ring > 0 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
          <ellipse cx={eqX + cw(eqS) * 2.5} cy={eqY + eqS * 0.66} rx={cw(eqS) * 0.95} ry={eqS * 0.62} fill="none" stroke={C.red} strokeWidth={6} strokeDasharray={`${ring * 260} 400`} />
        </svg>
      ) : null}
      <Lab x={100} y={420} s={24} c={C.dim} o={S.on('grow') ? 1 : 0} style={{letterSpacing: 2, textTransform: 'uppercase'}}>whatever X becomes, the other side is one f bigger</Lab>
      {layers > 0 ? (
        <Fx x={100} y={470} w={1720} h={190} effects={[linearProgressiveBlur({start: [0.3, 0.5], end: [0.95, 0.5], startBlur: 0, endBlur: 16})]}>
          {parts.map((p, i) => <div key={i} style={{position: 'absolute', left: p.x, top: 95 - p.s * 0.7, fontFamily: MONO, fontSize: p.s, fontWeight: 700, color: p.t === 'X' ? C.gold : C.text, whiteSpace: 'pre'}}>{p.t}</div>)}
        </Fx>
      ) : null}
      <Rows x={100} y={690} w={1500} s={32} rows={[
        {at: 'finite', t: <>A finite term can't equal a term strictly bigger than itself: <b>no unifier</b>.</>},
        {at: 'occ', t: <>The occurs check catches it: {m(U_FX.why.replace('occurs check: ', ''))}.</>, c: C.red},
      ]} />
      <Takeaway at="occ" d={24}>A variable can't equal a term that contains it.</Takeaway>
    </>
  );
};

// ================================================================ S0506 Problem 5, part 3
export const S0506: React.FC = () => (
  <QScene k={5} n={9} part={3} parts={3} s={44} text={[
    'Write Prolog clauses for ', {t: 'isEvenLength', mono: true}, ', which succeeds exactly when its argument is a list of even length: ',
    {t: 'isEvenLength([])', mono: true}, ' and ', {t: 'isEvenLength([1,[2]])', mono: true}, ' succeed; ', {t: 'isEvenLength(1)', mono: true}, ' and ', {t: 'isEvenLength([1,2,3])', mono: true}, ' fail.',
  ]} />
);

// ================================================================ S0507 W3: two at a time
const Tile: React.FC<{x: number; y: number; t: string; o?: number; c?: string}> = ({x, y, t, o = 1, c = C.blue}) => (
  <div style={{position: 'absolute', left: x, top: y, minWidth: 80, height: 76, padding: '0 14px', boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${c}`, background: rgba(c, 0.18), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.text, opacity: o}}>{t}</div>
);
const Head: React.FC<{x: number; y: number; t: string; o?: number; lit?: string}> = ({x, y, t, o = 1, lit}) => (
  <div style={{position: 'absolute', left: x, top: y, height: 76, padding: '0 18px', boxSizing: 'border-box', borderRadius: 38, border: `3px dashed ${lit || C.violet}`, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: lit || C.violet, opacity: o, background: lit ? rgba(lit, 0.15) : undefined}}>{t}</div>
);
export const S0507: React.FC = () => {
  const S = useS();
  const lanes = [400, 580, 760];
  const hx = [700, 900];
  // lane 1: [1,[2]]: the pair lifts off together, leaving [] which fits the first head
  const lift1 = ez(S, 'drops', 20);
  const fit1 = ez(S, 'drops', 16, 26);
  // lane 2: [1,2,3]: one pair lifts off; the lone 3 nudges both heads and fits neither
  const lift2 = ez(S, 'reach3', 20);
  const nudge = S.on('reach3', 24) ? Math.sin(clamp01((S.f - S.at('reach3', 24)) / 24) * Math.PI * 2) * 14 : 0;
  const n2 = S.on('reach3', 24) ? clamp01((S.f - S.at('reach3', 24)) / 16) : 0;
  // lane 3: the number 1 slides up to the heads and stops short
  const slide3 = ez(S, 'num', 26);
  const results: {q: string; at: string; d: number}[] = [{q: '[1,[2]]', at: 'drops', d: 30}, {q: '[1,2,3]', at: 'reach3', d: 50}, {q: '1', at: 'num', d: 30}, {q: '[a,b,c,d]', at: 'num', d: 60}];
  return (
    <>
      <QStrip k={5} n={9} part={3} parts={3} text={P5STRIP(3)} shrink />
      <Listing x={100} y={215} w={1000} s={30} lang="prolog" code={EVEN} show={i => (S.f - S.at(i === 0 ? 'base' : 'rec')) / 14} />
      {/* the two clause heads, as shapes each lane can fit */}
      {lanes.map((y, i) => (
        <React.Fragment key={i}>
          <Head x={hx[0]} y={y} t="[]" o={S.lin('one2', 10) * (i === 2 ? S.lin('num', 10) : i === 1 ? S.lin('three', 10) : 1)} lit={i === 0 && fit1 > 0 ? C.green : undefined} />
          <Head x={hx[1]} y={y} t="[_,_|T]" o={S.lin('one2', 10) * (i === 2 ? S.lin('num', 10) : i === 1 ? S.lin('three', 10) : 1)} />
        </React.Fragment>
      ))}
      {/* lane 1 */}
      {S.on('one2') ? <>
        <div style={{position: 'absolute', left: 0, top: -lift1 * 90, opacity: 1 - lift1}}>
          <Tile x={140} y={lanes[0]} t="1" /><Tile x={240} y={lanes[0]} t="[2]" />
        </div>
        {lift1 > 0.5 ? <Tile x={lerp(380, hx[0] + 8, fit1)} y={lanes[0]} t="[]" c={C.green} o={clamp01(lift1 * 2 - 1)} /> : null}
        {fit1 >= 1 ? <div style={{position: 'absolute', left: hx[1] + 220, top: lanes[0] + 6}}><Mark ok={true} s={52} /></div> : null}
      </> : null}
      {/* lane 2 */}
      {S.on('three') ? <>
        <div style={{position: 'absolute', left: 0, top: -lift2 * 90, opacity: 1 - lift2}}>
          <Tile x={140} y={lanes[1]} t="1" /><Tile x={240} y={lanes[1]} t="2" />
        </div>
        <Tile x={lerp(340, 580, n2) + nudge} y={lanes[1]} t="3" c={n2 >= 1 ? C.red : C.blue} />
        {n2 >= 1 && Math.abs(nudge) < 1 && S.f > S.at('reach3', 48) ? <div style={{position: 'absolute', left: hx[1] + 220, top: lanes[1] + 6}}><Mark ok={false} s={52} /></div> : null}
      </> : null}
      {/* lane 3 */}
      {S.on('num') ? <>
        <Tile x={lerp(140, 560, slide3)} y={lanes[2]} t="1" c={slide3 >= 1 ? C.red : C.slate} />
        {slide3 >= 1 ? <div style={{position: 'absolute', left: hx[1] + 220, top: lanes[2] + 6}}><Mark ok={false} s={52} /></div> : null}
        <Lab x={140} y={lanes[2] + 90} s={22} c={C.dim} o={slide3}>not a list: no head fits</Lab>
      </> : null}
      <Pane x={1300} y={400} w={520} s={27} lang="prolog" title="results" lines={results.flatMap(r => [
        {t: `?- isEvenLength(${r.q}).`, at: r.at, d: r.d},
        {t: EVENQ[r.q] ? 'true.' : 'false.', reply: true, at: r.at, d: r.d + 14, c: EVENQ[r.q] ? C.green : C.red},
      ])} />
      <Takeaway at="num" d={70}>Peel off two at a time, and only the empty list is left at the bottom.</Takeaway>
    </>
  );
};

// ================================================================ S0601 Problem 6 question
const SETS = `1. { f(X, g(X)) = f(g(Y), g(g(h(Z)))),  g(a) = g(W) }
2. { f(X, g(X)) = f(g(a), g(h(a))) }
3. { f(X, Y) = f(g(Y), g(X)) }`;
export const S0601: React.FC = () => (
  <QScene k={6} n={9} s={42} codeS={32} lang="plain" code={SETS} text={[
    'For each set of equations, is it unifiable? If so, give the most general unifier and the common instance; if not, say why.',
  ]} />
);

// ================================================================ S0602 W1: clash or cycle
export const S0602: React.FC = () => {
  const S = useS();
  const colX = [100, 720, 1300], colW = [580, 540, 520];
  const head = (i: number, t: string, at: string) => <Lab x={colX[i]} y={215} s={28} c={S.on(at) ? C.text : C.dim}><span style={{color: C.amber}}>{i + 1}.</span> <span style={{fontFamily: MONO, fontSize: '0.9em', color: S.on(at) ? C.text : C.dim, whiteSpace: 'pre'}}>{t}</span></Lab>;
  // column 1: the steps, from the unifier's own log
  const s1 = U1.steps;
  const s1at = ['x1', 'x2', 'y', 'w'];
  const mguBox = Object.fromEntries(U1.mgu!);
  // column 2: clash
  const clash = ez(S, 'clash', 18);
  // column 3: cycle
  return (
    <>
      <QStrip k={6} n={9} text={<>Three sets of equations: unifiable? the mgu and common instance, or why not</>} shrink />
      {head(0, 'f(X, g(X)) = f(g(Y), g(g(h(Z)))),\n   g(a) = g(W)', 'one')}
      {head(1, 'f(X, g(X)) = f(g(a), g(h(a)))', 'two')}
      {head(2, 'f(X, Y) = f(g(Y), g(X))', 'three')}
      {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: colX[i + 1] - 30, top: 270, width: 2, height: 640, background: rgba(C.line, 0.8)}} />)}
      {/* 1 */}
      <div style={{position: 'absolute', left: colX[0], top: 320, width: colW[0]}}>
        {s1.map((st, i) => S.on(s1at[i]) ? (
          <div key={i} style={{fontFamily: MONO, fontSize: 27, color: st.bind ? C.text : C.dim, marginBottom: 12, opacity: S.lin(s1at[i], 10)}}>
            {st.bind ? <span style={{color: C.gold}}>{st.bind.replace('↦', '↦')}</span> : <span>{st.eq.replace(/^a = W$/, 'W = a')}</span>}
            <span style={{fontFamily: FONT, fontSize: 19, color: C.dim, marginLeft: 12}}>{['first arguments', 'second arguments', 'so g(Y) = g(h(Z))', 'g(a) = g(W)'][i]}</span>
          </div>
        ) : null)}
      </div>
      <Answer x={colX[0]} y={570} w={colW[0]} at="inst" d={-30} s={27} k="most general unifier">{m(`{ X ↦ ${mguBox.X}, Y ↦ ${mguBox.Y}, W ↦ ${mguBox.W} }`, C.text)}</Answer>
      <Rows x={colX[0]} y={700} w={colW[0]} s={25} gap={6} rows={[
        {at: 'inst', t: <>common instances:</>},
        {at: 'inst', d: 10, t: m(U1.instances![0], C.green)},
        {at: 'inst', d: 20, t: m(U1.instances![1], C.green)},
      ]} />
      {/* 2 */}
      <div style={{position: 'absolute', left: colX[1], top: 320, width: colW[1], opacity: S.lin('two', 10)}}>
        <div style={{fontFamily: MONO, fontSize: 27, color: C.gold, marginBottom: 12}}>{U2.steps[0].bind}<span style={{fontFamily: FONT, fontSize: 19, color: C.dim, marginLeft: 12}}>first arguments</span></div>
        <div style={{fontFamily: MONO, fontSize: 27, color: C.dim}}>{U2.steps[1].eq}<span style={{fontFamily: FONT, fontSize: 19, marginLeft: 12}}>second arguments</span></div>
      </div>
      {S.on('two') ? (() => {
        const [ga, ha] = U2.why.replace('clash: ', '').split(' vs ');
        const gap = lerp(200, 70, clash);
        return (
          <div style={{position: 'absolute', left: colX[1], top: 470}}>
            <Mono x={colW[1] / 2 - gap - 70} y={0} s={56} c={C.text} o={S.lin('two', 10, 20)}>{ga}</Mono>
            <Mono x={colW[1] / 2 + gap - 50} y={0} s={56} c={C.text} o={S.lin('two', 10, 20)}>{ha}</Mono>
            {clash >= 1 ? <svg style={{position: 'absolute', left: colW[1] / 2 - 20, top: 10, overflow: 'visible'}} width={40} height={60}>
              {[0, 45, 90, 135].map(a => <line key={a} x1={20 - 22 * Math.cos(a * Math.PI / 180)} y1={30 - 22 * Math.sin(a * Math.PI / 180)} x2={20 + 22 * Math.cos(a * Math.PI / 180)} y2={30 + 22 * Math.sin(a * Math.PI / 180)} stroke={C.red} strokeWidth={5} strokeLinecap="round" />)}
            </svg> : null}
            <Lab x={0} y={100} s={30} c={C.red} o={clash}>clash: g and h never match</Lab>
          </div>
        );
      })() : null}
      <Wrong x={colX[1]} y={640} at="clash" d={20} s={26} reason="not unifiable" />
      {/* 3 */}
      <div style={{position: 'absolute', left: colX[2], top: 320, width: colW[2], opacity: S.lin('three', 10)}}>
        <div style={{fontFamily: MONO, fontSize: 27, color: C.gold, marginBottom: 12}}>{U3.steps[0].bind}</div>
        <div style={{fontFamily: MONO, fontSize: 27, color: C.dim, marginBottom: 12}}>{U3.steps[1].eq}</div>
        <div style={{fontFamily: MONO, fontSize: 27, color: C.text}}>{'Y = ' + U3.why.replace(/^occurs check: Y in /, '')}</div>
      </div>
      {S.on('occ') ? (
        <div style={{position: 'absolute', left: colX[2], top: 470, opacity: S.lin('occ', 10)}}>
          <Lab x={0} y={0} s={20} c={C.dim} style={{letterSpacing: 1.5, textTransform: 'uppercase'}}>as with f(X) = X: a term that never ends</Lab>
          <div style={{position: 'absolute', left: 0, top: 36, width: 500, height: 80, borderRadius: 12, border: `2px solid ${C.line}`, background: '#101632', overflow: 'hidden'}}>
            {Array.from({length: 9}, (_, i) => <span key={i} style={{position: 'absolute', left: 16 + i * 50 - i * i * 1.2, top: 40 - 26 * Math.pow(0.88, i), fontFamily: MONO, fontWeight: 700, fontSize: 40 * Math.pow(0.88, i), color: C.text, opacity: 1 - i * 0.1}}>g(</span>)}
          </div>
          <Lab x={0} y={140} s={30} c={C.red}>cycle: Y inside its own value</Lab>
        </div>
      ) : null}
      <Wrong x={colX[2]} y={640} at="occ" d={20} s={26} reason="not unifiable (occurs check)" />
      <Takeaway at="occ" d={40}>Unification fails two ways: different function symbols, or a variable inside its own value.</Takeaway>
      <div style={{display: 'none'}}><Illus x={0} y={0} /></div>
    </>
  );
};
