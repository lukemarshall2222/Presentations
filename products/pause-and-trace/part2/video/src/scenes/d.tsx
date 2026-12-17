// Chapter 4: Problem 4, the type of accumulate (four parts).
import React from 'react';
import {C, FONT, MONO, rgba, useS, Svg, interpolate, CL} from '../kit';
import {QScene, QStrip, Answer, Takeaway, Listing, Rows, Lab, Mono, Pane, ez, lerp, clamp01, paintCode} from '../series';
import {p4, ledger, SRC} from '../model';
import {LedgerBox, LLine, Unknown} from './c';

const m = (t: string, c: string = C.gold) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c}}>{t}</span>;
const unq = (s: string) => s.replace(/^"|"$/g, '');
const Q1 = 'What type does ML infer for accumulate? Show the steps.';
const Q2 = 'In accumulate f v k: what does the type require of f, v and k? The type of the whole?';
const Q3 = 'Define reverse with accumulate:  fun reverse l = accumulate _ _ _';
const Q4 = 'Define reduce with accumulate (you may use reverse):  fun reduce f l v = accumulate _ _ _';

// ================================================================ S0401 Q1
export const S0401: React.FC = () => (
  <QScene k={4} n={5} part={1} parts={4} code={SRC.accumulate} lang="ml" codeS={32} text={['What type does ML infer for ', {t: 'accumulate', c: C.gold, at: 'q', b: true, mono: true}, '? Show the steps.']} />
);

// ================================================================ S0402 W1: four unknowns
export const S0402: React.FC = () => {
  const S = useS();
  const P = p4(), LG = ledger();
  const renamed = S.on('rename');
  return (
    <>
      <QStrip k={4} n={5} part={1} parts={4} text={Q1} shrink />
      <Listing x={100} y={225} w={1040} s={27} code={SRC.accumulate} lang="ml" hl={[{at: 'list', a: 1, b: 1}, {at: 'ht', a: 2, b: 2}]} />
      <Rows x={100} y={370} w={1040} s={26} gap={14} num rows={[
        {at: 'four', t: <>{m('accumulate : F -> V -> L -> R')}, all unknown.</>},
        {at: 'list', t: <>Clause 1: {m('[]')} is a list, so {m('L = E list')}; it returns {m('v')}, so {m('R = V')}.</>},
        {at: 'ht', t: <>Clause 2: {m('h::t : E list')}, so {m('h : E')} and {m('t : E list')}.</>},
        {at: 'fvh', t: <>{m('f v h')}: so {m('F = V -> E -> S')}.</>},
        {at: 's', t: <>{m('accumulate f (f v h) t')}: its second argument is {m('f v h')}, so {m('S = V')}; it returns {m('R = V')} ✓.</>},
      ]} />
      {/* the equation ledger, recalled */}
      {S.on('four') ? <LedgerBox x={1220} y={370} w={600} o={S.lin('four', 12)} title="the equation ledger, as before">
        <LLine at="four" s={30}>unknowns: {['F', 'V', 'L', 'R'].map((u, i) => <span key={u} style={{color: '#2449a8', marginLeft: i ? 10 : 0}}>{u}</span>)}</LLine>
        <LLine at="list" s={30}>L = E list</LLine>
        <LLine at="res" s={30}>R = V</LLine>
        <LLine at="fvh" s={30}>F = V -&gt; E -&gt; <Unknown t="S" at="s" d={14} sol="V" /></LLine>
        <LLine at="s" s={30}><Unknown t="S" at="s" d={14} sol="V" /> = V</LLine>
      </LedgerBox> : null}
      {S.on('s', 24) ? (
        <Mono x={1220} y={740} s={27} c={C.dim} o={S.lin('s', 12, 24)}>F -&gt; V -&gt; L -&gt; R =</Mono>
      ) : null}
      {S.on('s', 24) ? (
        <Mono x={1210} y={782} s={25} c={renamed ? C.gold : C.blue} o={S.lin('s', 12, 24) * (renamed ? 1 - S.lin('rename', 10, 24) : 1)}>
          {renamed ? LG.sym.replace(/V/g, "'a").replace(/E/g, "'b") : LG.sym}
        </Mono>
      ) : null}
      <Answer x={100} y={810} w={1040} at="rename" d={24} s={30}>{m(`accumulate : ${P.accumulate}`, C.text)}</Answer>
      <Takeaway at="rename" d={46} s={28}>Read the type off the equations: the accumulator's type flows through f and comes out at the end.</Takeaway>
    </>
  );
};

// ================================================================ S0403 Q2
export const S0403: React.FC = () => (
  <QScene k={4} n={5} part={2} parts={4} text={[
    'In ', {t: 'accumulate f v k', mono: true, c: C.gold, at: 'q'}, ', what does that type require of ', {t: 'f', mono: true}, ', ', {t: 'v', mono: true}, ' and ', {t: 'k', mono: true},
    '? And what is the type of ', {t: 'accumulate f v k', mono: true}, '?',
  ]} />
);

// ================================================================ S0404 W2: round through f
export const S0404: React.FC = () => {
  const S = useS();
  const P = p4();
  const T = P.accumulate;                               // ('a -> 'b -> 'a) -> 'a -> 'b list -> 'a
  const s = 54, cw = s * 0.6, x0 = (1920 - T.length * cw) / 2, ty = 370;
  const at = (i: number) => x0 + (i + 1) * cw;           // centre of the two-character 'a starting at i
  const idx = {fArg: 1, fB: 7, fRes: 13, v: 20, k: 26, fin: T.length - 2};
  const by = ty + s * 1.35;
  const brackets = [{a: 0, b: 16, t: 'f', at: 'f'}, {a: 20, b: 22, t: 'v', at: 'v'}, {a: 26, b: 33, t: 'k', at: 'k'}, {a: idx.fin, b: idx.fin + 2, t: 'the whole', at: 'whole'}];
  // the gold token's lap: v → up and over to f's argument → along f → out at f's result → back down to v
  const lapPos = (p: number) => {
    const P0 = {x: at(idx.v), y: ty + s * 0.55}, P1 = {x: at(idx.fArg), y: ty + s * 0.55}, P2 = {x: at(idx.fRes), y: ty + s * 0.55};
    if (p < 0.4) { const t = p / 0.4; return {x: lerp(P0.x, P1.x, t), y: P0.y - Math.sin(t * Math.PI) * 120}; }
    if (p < 0.7) { const t = (p - 0.4) / 0.3; return {x: lerp(P1.x, P2.x, t), y: P1.y - 70}; }
    const t = (p - 0.7) / 0.3; return {x: lerp(P2.x, P0.x, t), y: P2.y - 70 + Math.sin(t * Math.PI / 2) * 70};
  };
  const lap1 = S.on('f') ? clamp01((S.f - S.at('f', 10)) / 70) : 0;
  const toFin = S.on('whole') ? ez(S, 'whole', 24) : 0;
  // the value laps: 0, then 2 after "ab", then 5 after "cde"
  const z0 = S.at('zero'), z1 = S.at('five');
  const vl = S.on('zero') ? clamp01((S.f - z0) / Math.max(1, z1 - z0)) : 0;
  const lapN = Math.min(1, Math.floor(vl * 2)), lapP = vl >= 1 ? 1 : (vl * 2) % 1;
  const valueMode = S.on('zero');
  const val = !valueMode ? "'a" : vl >= 1 ? P.laps[2] : P.laps[lapN];
  const elem = ['"ab"', '"cde"'][lapN];
  let tok = {x: at(idx.v), y: ty + s * 0.55};
  if (valueMode) tok = vl >= 1 ? {x: at(idx.fin), y: ty + s * 0.55} : lapPos(Math.min(1, lapP * 1.05));
  else if (toFin > 0) tok = {x: lerp(at(idx.v), at(idx.fin), toFin), y: ty + s * 0.55 - Math.sin(toFin * Math.PI) * 100};
  else if (lap1 > 0) tok = lapPos(lap1);
  const tokOn = S.on('f');
  // the path of the first lap, drawn as it is travelled
  const pts = Array.from({length: 41}, (_, i) => lapPos(i / 40 * Math.min(1, lap1)));
  return (
    <>
      <QStrip k={4} n={5} part={2} parts={4} text={Q2} shrink />
      <Mono x={x0} y={ty} s={s} c={C.text}>{paintCode(T, 'ml')}</Mono>
      {brackets.map((b, i) => S.on(b.at) ? (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: x0 + b.a * cw + 4, top: by, width: (b.b - b.a) * cw - 8, height: 14, borderLeft: `3px solid ${C.teal}`, borderRight: `3px solid ${C.teal}`, borderBottom: `3px solid ${C.teal}`, borderRadius: '0 0 8px 8px', opacity: S.lin(b.at, 10)}} />
          <Lab x={x0 + b.a * cw} y={by + 22} w={Math.max(120, (b.b - b.a) * cw)} center s={26} c={C.teal} o={S.lin(b.at, 10)} style={{fontFamily: b.t.length < 3 ? MONO : FONT}}>{b.t}</Lab>
        </React.Fragment>
      ) : null)}
      {lap1 > 0 && !valueMode ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        <polyline points={pts.map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke={rgba(C.gold, 0.6)} strokeWidth={4} strokeDasharray="10 8" />
      </svg> : null}
      {valueMode && vl < 1 ? <div style={{position: 'absolute', left: at(idx.fB) - 50, top: ty - 150, width: 100, textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.green, background: rgba(C.green, 0.12), border: `2px solid ${C.green}`, borderRadius: 10, padding: '2px 0'}}>{elem}</div> : null}
      {tokOn ? <div style={{position: 'absolute', left: tok.x - 34, top: tok.y - 34 - 60, width: 68, height: 68, borderRadius: 34, background: C.gold, boxShadow: `0 0 24px ${rgba(C.gold, 0.6)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 800, color: C.bg, opacity: S.lin('f', 10)}}>{val}</div> : null}
      <Rows x={160} y={540} w={1600} s={29} gap={12} rows={[
        {at: 'k', t: <>{m('k')} must be a list, of some element type {m("'b")}.</>},
        {at: 'v', t: <>{m('v')} can have any type {m("'a")}.</>},
        {at: 'f', t: <>{m('f')} must be curried: it takes a value of {m('v')}'s type, then one element of {m('k')}, and returns a value of <b>{m('v')}'s type</b> again.</>},
        {at: 'whole', t: <>The whole expression <b>has {m('v')}'s type, {m("'a")}</b>.</>},
      ]} />
      <Pane x={160} y={760} w={1600} s={27} lang="ml" o={S.on('zero') ? S.lin('zero', 10) : 0} lines={[
        {t: '- accumulate (fn n => fn s => n + size s) 0 ["ab", "cde"];', at: 'zero'},
        {t: `val it = ${P.example} : ${P.exampleT}`, reply: true, at: 'five'},
      ]} />
      {S.on('five') ? <Lab x={1240} y={800} s={24} c={C.dim} o={S.lin('five', 10, 6)}>{"here 'a = int and 'b = string"}</Lab> : null}
      <Takeaway at="five" d={30} s={29}>The accumulator's type goes in with v, round through f, and out as the answer.</Takeaway>
    </>
  );
};

// ================================================================ S0405 Q3
export const S0405: React.FC = () => (
  <QScene k={4} n={5} part={3} parts={4} code={'fun reverse l = accumulate _ _ _'} lang="ml" codeS={34} text={['Fill in the blanks to define ', {t: 'reverse', mono: true, c: C.gold, at: 'q'}, ' with ', {t: 'accumulate', mono: true}, ':']} />
);

// ================================================================ S0406 W3: consing onto the front
export const S0406: React.FC = () => {
  const S = useS();
  const P = p4();
  const steps = P.revSteps;                              // [] [1] [2,1] [3,2,1]
  const parse = (s: string) => (s === '[]' ? [] : s.slice(1, -1).split(','));
  const cues = ['e0', 'e1', 'e2', 'e3'];
  const k = cues.reduce((a, c, i) => (S.on(c) ? i : a), -1);
  const src = ['1', '2', '3'];
  const cw = 130, ch = 110, lx = 220, ax = 1060, y = 540;
  const hop = k >= 1 ? ez(S, cues[k], 16) : 1;
  const acc = k >= 0 ? parse(steps[k]) : [];
  const accPrev = k >= 1 ? parse(steps[k - 1]) : [];
  const shownAcc = hop < 1 ? accPrev : acc;
  const remaining = src.slice(Math.max(0, k));
  return (
    <>
      <QStrip k={4} n={5} part={3} parts={4} text={Q3} shrink />
      <Answer x={100} y={225} w={1720} at="ans" s={34}>{m('fun reverse l = accumulate (fn t => fn h => h::t) [] l', C.text)}</Answer>
      {S.on('go') ? <div style={{opacity: S.lin('go', 10)}}>
        <Lab x={lx} y={y - 60} s={24} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>the list</Lab>
        <Lab x={ax} y={y - 60} s={24} c={C.gold} style={{letterSpacing: 2, textTransform: 'uppercase'}}>the accumulator</Lab>
        {src.map((v, i) => {
          const gone = i < Math.max(0, k) - (hop < 1 ? 1 : 0);
          const moving = hop < 1 && i === k - 1;
          if (gone && !moving) return null;
          const tx = moving ? lerp(lx + i * (cw + 14), ax, hop) : lx + i * (cw + 14);
          const tyy = moving ? y - Math.sin(hop * Math.PI) * 150 : y;
          return <div key={v} style={{position: 'absolute', left: tx, top: tyy, width: cw, height: ch, borderRadius: 14, background: rgba(C.slate, 0.14), border: `3px solid ${moving ? C.gold : C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 52, fontWeight: 800, color: C.text}}>{v}</div>;
        })}
        {remaining.length === 0 && hop >= 1 ? <Mono x={lx} y={y + 24} s={52} c={C.dim}>[]</Mono> : null}
        <div style={{position: 'absolute', left: ax - 20, top: y - 18, width: 3 * (cw + 14) + 40, height: ch + 36, borderRadius: 18, border: `3px dashed ${rgba(C.gold, 0.6)}`}} />
        {shownAcc.length === 0 ? <Mono x={ax + 10} y={y + 24} s={52} c={C.gold}>[]</Mono> : null}
        {shownAcc.map((v, i) => (
          <div key={v} style={{position: 'absolute', left: ax + i * (cw + 14), top: y, width: cw, height: ch, borderRadius: 14, background: rgba(C.gold, 0.14), border: `3px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 52, fontWeight: 800, color: C.text, transform: hop < 1 ? `translateX(${(cw + 14) * hop}px)` : undefined}}>{v}</div>
        ))}
      </div> : null}
      {/* the trace, one step per phrase */}
      <div style={{position: 'absolute', left: 220, top: 760, display: 'flex', alignItems: 'center', gap: 22, fontFamily: MONO, fontSize: 40, fontWeight: 700}}>
        {steps.map((st, i) => S.on(cues[i]) ? <React.Fragment key={i}>{i ? <span style={{color: C.dim}}>→</span> : null}<span style={{color: i === k ? C.gold : C.text, opacity: S.lin(cues[i], 10)}}>{st}</span></React.Fragment> : null)}
      </div>
      <Takeaway at="e3" d={26} s={30}>Consing onto an accumulator from the left reverses the list.</Takeaway>
    </>
  );
};

// ================================================================ S0407 Q4
export const S0407: React.FC = () => (
  <QScene k={4} n={5} part={4} parts={4} code={'fun reduce f l v = accumulate _ _ _'} lang="ml" codeS={34} text={[
    'Fill in the blanks to define ', {t: 'reduce', mono: true, c: C.gold, at: 'q'}, ' with ', {t: 'accumulate', mono: true}, ' (you may use ', {t: 'reverse', mono: true}, '):',
  ]}>
    <div style={{marginTop: 18, display: 'flex', alignItems: 'center', gap: 18, padding: '10px 20px', borderRadius: 12, background: rgba(C.teal, 0.08), border: `1.5px solid ${rgba(C.teal, 0.4)}`}}>
      <span style={{fontFamily: FONT, fontSize: 19, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.teal}}>Toolkit</span>
      <span style={{fontFamily: MONO, fontSize: 28, color: C.text}}>{'reduce f [a1, a2, a3] v = f(a1, f(a2, f(a3, v)))'}</span>
    </div>
  </QScene>
);

// ================================================================ S0408 W4: a right fold from a left fold
export const S0408: React.FC = () => {
  const S = useS();
  const P = p4();
  const B = P.build.map(unq);                           // v, f(a3, v), f(a2, f(a3, v)), f(a1, f(a2, f(a3, v)))
  // the U-turn track: a1 a2 a3 go right along the top lane, round the bend, and come back along the bottom lane
  const tx0 = 140, tx1 = 640, tyT = 470, tyB = 610, r = (tyB - tyT) / 2;
  const uP = S.on('rev') ? clamp01((S.f - S.at('rev')) / 60) : 0;
  const trackLen = (tx1 - tx0) + Math.PI * r + (tx1 - tx0);
  const posOn = (d: number) => {
    if (d <= tx1 - tx0) return {x: tx0 + d, y: tyT};
    if (d <= tx1 - tx0 + Math.PI * r) { const a = (d - (tx1 - tx0)) / r; return {x: tx1 + Math.sin(a) * r, y: tyT + r - Math.cos(a) * r}; }
    return {x: tx1 - (d - (tx1 - tx0) - Math.PI * r), y: tyB};
  };
  const els = ['a1', 'a2', 'a3'];
  const bStep = S.on('build') ? Math.min(3, 1 + Math.floor((S.f - S.at('build')) / 20)) : S.on('start') ? 0 : -1;
  const swapP = S.on('swap') ? ez(S, 'swap', 22) : 0;
  const fy = 372, fs = 34, fcw = fs * 0.6, fx = 760;
  const fnTxt = 'fn r => fn h => f (', fnEnd = ')';
  const hx = fx + fnTxt.length * fcw, rx2 = hx + 3 * fcw;
  return (
    <>
      <QStrip k={4} n={5} part={4} parts={4} text={Q4} shrink />
      <Answer x={100} y={225} w={1720} at="ans" s={32}>{m(`fun reduce f l v = accumulate (fn r => fn h => f (h, r)) v (reverse l)`, C.text)}</Answer>
      {/* the little function: r and h cross over once */}
      {S.on('swap', -30) ? <div style={{opacity: S.lin('swap', 10, -30)}}>
        <Lab x={100} y={fy + 6} s={24} c={C.dim}>the little function</Lab>
        <Mono x={fx} y={fy} s={fs}>{paintCode(fnTxt, 'ml')}</Mono>
        <Mono x={lerp(hx, rx2, 1 - swapP)} y={fy - Math.sin(swapP * Math.PI) * 30} s={fs} c={C.gold}>h</Mono>
        <Mono x={hx + fcw} y={fy} s={fs}>,</Mono>
        <Mono x={lerp(rx2, hx, 1 - swapP)} y={fy + Math.sin(swapP * Math.PI) * 30} s={fs} c={C.teal}>r</Mono>
        <Mono x={rx2 + fcw} y={fy} s={fs}>{fnEnd}</Mono>
        {swapP > 0 ? <Lab x={rx2 + 3 * fcw} y={fy + 6} s={22} c={C.dim} o={swapP}>reduce's f takes the element first</Lab> : null}
      </div> : null}
      {/* the U-turn track */}
      {S.on('rev') ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1} opacity={S.lin('rev', 10)}>
        <path d={`M ${tx0 - 40} ${tyT} L ${tx1} ${tyT} A ${r} ${r} 0 0 1 ${tx1} ${tyB} L ${tx0 - 40} ${tyB}`} fill="none" stroke={C.line} strokeWidth={56} strokeLinecap="round" />
        <text x={tx0 - 30} y={tyT - 44} fill={C.dim} fontFamily={FONT} fontSize={22} fontWeight={700}>l</text>
        <text x={tx0 - 30} y={tyB + 62} fill={C.dim} fontFamily={FONT} fontSize={22} fontWeight={700}>reverse l</text>
      </svg> : null}
      {S.on('rev') ? els.map((e, i) => {
        // all three move by the same amount; a3 starts in front, so it leaves the bend first: the bottom lane reads a3 a2 a1
        const gapD = 160, delta = uP * (trackLen - 2 * gapD - 20);
        const pos = posOn(i * gapD + delta);
        // once used by the build, an element leaves the track
        const used = bStep >= 3 - i;
        return used ? null : <div key={e} style={{position: 'absolute', left: pos.x - 40, top: pos.y - 26, width: 80, height: 52, borderRadius: 10, background: C.panel2, border: `3px solid ${C.green}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>{e}</div>;
      }) : null}
      {/* the build from the toolkit card, now driven by accumulate */}
      {bStep >= 0 ? <div style={{position: 'absolute', left: 760, top: 520}}>
        <Lab x={0} y={-50} s={22} c={C.teal} style={{letterSpacing: 2, textTransform: 'uppercase'}}>the toolkit's build, from the right, by accumulate</Lab>
        {B.slice(0, bStep + 1).map((b, i) => (
          <Mono key={i} x={0} y={i * 50} s={32} c={i === bStep ? C.teal : C.dim} o={S.on('build') && i > 0 ? S.lin('build', 10, (i - 1) * 20) : 1}>{b}{i === 3 ? '  ✓' : ''}</Mono>
        ))}
      </div> : null}
      {/* subtraction, where order matters */}
      {S.on('two') ? <Pane x={100} y={720} w={1720} s={26} lang="ml" lines={[
        {t: `- reduce (fn (a, r) => a - r) [1,2,3] 0;`, at: 'two'},
        {t: `val it = ${P.minus} : int`, reply: true, at: 'two', d: 22},
      ]} /> : null}
      {S.on('two', 22) ? <Lab x={560} y={772} s={26} c={C.dim} o={S.lin('two', 10, 26)}>{`1 - (2 - (3 - 0)) = 2; the original reduce also gives ${P.minusDef}`}</Lab> : null}
      <Takeaway at="two" d={40} s={29}>A right fold is a left fold over the reversed list, with the arguments swapped.</Takeaway>
    </>
  );
};
