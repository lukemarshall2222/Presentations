// Chapters 4 and 5: reading older code; close.
import React from 'react';
import {chromaticAberration} from '@remotion/effects/chromatic-aberration';
import {C, FONT, MONO, In, H, Svg, Ring, rgba, useS} from '../kit';
import {Fx, Illus, W, Lst, GoalChip, lY, cw, LH, pw, Lb, M, Note, Term, ChipAt, StatusKey, Pen, PenCorner, INK, OLD, AMB, PAPER, PINK, lerp, clamp01} from './_shared';

// ================================================================ S0401 A pentimento
const OLD3 = ['let x = ref 0 in', 'x := !x + 1;', 'f !x'], NEW3 = ['let ref x = 0 in', 'x <- x + 1;', 'f x'], UND3 = ['let x = ref 0 in', 'x.contents <- x.contents + 1;', 'f x.contents'];
export const S0401: React.FC = () => {
  const S = useS();
  const FX0 = 110, FY = 250, FW = 800, FHt = 440, s = 46;
  // each line is painted over as its form is named: let ref x; plain x reads; x <- writes
  const paint = [S.ease('now', 24, 4), S.ease('write', 24), S.ease('read', 24)];
  const ray = S.ease('sugar', 30, 4);
  const rows: [string, string, string][] = [['sugar', 'let &x = ... in', 'let (x: ref ...) = ... in'], ['cont', 'f x', 'f x.contents'], ['cont', 'x <- ...', 'x.contents <- ...'], ['sugar', 'let ref x = ...', 'let &x = ref ...']];
  return (
    <>
      <PenCorner tab={3} at="frame" />
      <H color={OLD}>References without the bangs</H>
      {/* the painting */}
      <div style={{position: 'absolute', left: FX0, top: FY, width: FW, height: FHt, opacity: S.lin('frame', 10), color: C.text}}>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #8a6429, #d9a94a 30%, #8a6429 60%, #c9993a)', borderRadius: 8, boxShadow: '0 20px 50px rgba(0,0,0,0.6)'}} />
        <div style={{position: 'absolute', inset: 28, background: 'linear-gradient(160deg, #2a2013, #1a140c)', boxShadow: 'inset 0 0 40px rgba(0,0,0,0.8)', overflow: 'hidden'}}>
          {OLD3.map((t, i) => {
            const p = paint[i], y = 46 + i * 104;
            return (
              <div key={i}>
                <div style={{position: 'absolute', left: 50, top: y, fontFamily: MONO, fontSize: s, fontWeight: 700, whiteSpace: 'pre', color: AMB}}>{t}</div>
                <div style={{position: 'absolute', left: 0, top: y - 14, width: 744 * p, height: 102, overflow: 'hidden', background: '#14291d'}}>
                  <div style={{position: 'absolute', left: 50, top: 8, fontFamily: MONO, fontSize: s, fontWeight: 700, whiteSpace: 'pre', color: '#7fe0a8'}}>{NEW3[i]}</div>
                </div>
                {p > 0 && p < 1 ? <div style={{position: 'absolute', left: 744 * p - 14, top: y - 22, width: 30, height: 116, borderRadius: 8, background: '#7fe0a8'}} /> : null}
                {ray > 0 ? <div style={{position: 'absolute', left: 50, top: y + 50, fontFamily: MONO, fontSize: 26, fontWeight: 600, whiteSpace: 'pre', color: '#f1cf7a', opacity: 0.8 * clamp01(ray * 2 - 0.5)}}>{UND3[i]}</div> : null}
              </div>
            );
          })}
          {ray > 0 ? <div style={{position: 'absolute', left: -300 + ray * 60, top: -100, width: 500, height: 700, background: 'linear-gradient(100deg, rgba(255,236,180,0.28), transparent 85%)', opacity: ray}} /> : null}
        </div>
      </div>
      <In at="frame" d={12} x={FX0} y={712} from="fade"><div style={{fontFamily: FONT, fontSize: 27, color: C.dim, whiteSpace: 'nowrap'}}>{S.on('sugar') ? 'the faint layer: what the new lines stand for' : S.on('now') ? 'painted over: since version 1.2' : 'the OCaml way, before version 1.2'}</div></In>
      <Term at="frame" d={20} x={990} y={240} w={840} word="auto-dereference" c={OLD} s={29}>a variable declared as a reference is read and written by its plain name</Term>
      {[['oldw', <><M c={AMB}>!x</M> reads, <M c={AMB}>:=</M> writes</>, AMB, 'before'], ['read', <><M c={W.proved}>x</M> reads, <M c={W.proved}>x &lt;- …</M> writes</>, W.proved, 'now']].map(([k, t, c, w]: any, i) => (
        <In key={k} at={k} x={990} y={356 + i * 62} from="right"><div style={{fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text, whiteSpace: 'nowrap'}}><span style={{display: 'inline-block', width: 130, color: c, fontWeight: 800}}>{w}</span>{t}</div></In>
      ))}
      {/* the table */}
      <In at="sugar" d={8} x={990} y={506} w={840} from="up">
        <div style={{borderRadius: 14, border: `2px solid ${W.codeEdge}`, background: W.code, padding: '12px 22px', color: C.text, height: 304, boxSizing: 'border-box'}}>
          <div style={{display: 'flex', fontFamily: FONT, fontSize: 25, color: C.dim, fontWeight: 700, height: 40}}><span style={{width: 350}}>written</span><span>read as</span></div>
          {rows.map(([k, a, b], i) => <div key={i} style={{display: 'flex', fontFamily: MONO, fontSize: 28, height: 58, lineHeight: '58px', whiteSpace: 'pre', borderTop: `1.5px solid ${W.codeEdge}`, opacity: k === 'cont' ? S.lin('cont', 10, (i - 1) * 5) : 1}}><span style={{width: 350}}>{pw(a)}</span><span>{pw(b)}</span></div>)}
        </div>
      </In>
      <In at="logic" x={110} y={846} w={1720} from="up">
        <div style={{borderRadius: 12, border: `1.5px solid ${rgba(OLD, 0.5)}`, background: rgba(C.panel, 0.92), padding: '14px 24px', fontFamily: FONT, fontSize: 27, lineHeight: 1.45, color: C.slate}}>
          <M>&amp;</M> adds the type <M>ref …</M>  ·  <M>let ref</M>, <M>val ref</M>, <M>let &amp;</M> and <M>val &amp;</M> are allowed at top level<br />works in logic too, but such a variable can’t be introduced inside a term
        </div>
      </In>
      <Illus x={100} y={978} at="frame" />
    </>
  );
};

// ================================================================ S0402 A dual-control car
const INCR = `let incr (&x: ref int) =
  x <- x + 1
let f () =
  let ref x = 0 in
    incr x;
    x`;
const Car: React.FC<{x: number; y: number; k?: number; left: string; right: string; col: string; pedal?: number; dial?: string; mv?: number}> = ({x, y, k = 1, left, right, col, pedal = 0, dial, mv = 0}) => (
  <g transform={`translate(${x},${y + mv}) scale(${k})`}>
    <rect x={-122} y={-150} width={244} height={400} rx={60} fill={col} stroke="#0a0f1f" strokeWidth={6} />
    <path d="M-92,-70 Q0,-112 92,-70 L80,-24 Q0,-50 -80,-24 Z" fill="#b7d3ee" /><path d="M-84,190 Q0,214 84,190 L76,156 Q0,174 -76,156 Z" fill="#b7d3ee" />
    <rect x={-104} y={-20} width={208} height={172} rx={18} fill="#1b2136" />
    {[[-54, left], [54, right]].map(([cx, t]: any, i) => (
      <g key={i}>
        <ellipse cx={cx} cy={8} rx={34} ry={14} fill="none" stroke="#e9edf8" strokeWidth={7} />
        <circle cx={cx} cy={72} r={25} fill={i ? W.proved : '#8fa3cf'} />
        <rect x={cx - 28} y={34} width={22} height={14} rx={3} fill="#8a93ab" /><rect x={cx + 8} y={34} width={22} height={14} rx={3} fill={i && pedal > 0 ? '#ffcf5c' : '#8a93ab'} transform={`translate(0,${i ? -pedal * 8 : 0})`} />
        <text x={cx} y={136} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={700} fill="#ffffff">{t}</text>
      </g>
    ))}
    {dial ? <g transform="translate(0,-120)"><rect x={-60} y={-26} width={120} height={44} rx={10} fill="#0e1428" stroke="#ffcf5c" strokeWidth={4} /><text x={0} y={7} textAnchor="middle" fontFamily={MONO} fontSize={29} fontWeight={700} fill="#ffcf5c">{dial}</text></g> : null}
  </g>
);
export const S0402: React.FC = () => {
  const S = useS();
  const ped = S.ease('recv', 14, 14), slow = S.on('param') ? 1 : 0;
  const road = -(S.f * 5) % 60;
  const rule = (k: string, i: number, d: number, n: React.ReactNode) => <In key={i} at={k} d={d} x={800} y={236 + i * 56} from="right"><div style={{fontFamily: FONT, fontSize: 28, color: C.slate, whiteSpace: 'nowrap', borderLeft: `5px solid ${OLD}`, paddingLeft: 18, lineHeight: '46px'}}>{n}</div></In>;
  const col = (k: string, d: number, x: number, w: number, h: React.ReactNode, items: React.ReactNode, c: string) => (
    <In at={k} d={d} x={x} y={548} w={w} from="up"><div style={{boxSizing: 'border-box', height: 236, borderRadius: 14, border: `2px solid ${rgba(c, 0.6)}`, background: rgba(C.panel, 0.95), padding: '14px 20px', fontFamily: FONT, fontSize: 27, color: C.text, lineHeight: 1.5}}><div style={{color: c, fontWeight: 800}}>{h}</div>{items}</div></In>
  );
  const strike = S.ease('coleq', 14, 4);
  return (
    <>
      <H color={OLD}>Reference parameters</H>
      <In at="card" x={100} y={230} w={640} from="up"><Lst code={INCR} lang="whyml" s={29} w={640} edge={W.proved} title="passing a reference" tag="from the source" hl={S.on('recv') && !S.on('pass') ? [1, 2] : S.on('pass') && !S.on('pure') ? [5] : []} hlColor={OLD} /></In>
      {/* the road and the cars */}
      <Svg>
        <defs><clipPath id="road"><rect x={100} y={588} width={640} height={384} rx={16} /></clipPath></defs>
        <g clipPath="url(#road)" opacity={S.lin('param', 10)}>
          <rect x={100} y={588} width={640} height={384} fill="#252c42" />
          {Array.from({length: 9}, (_, i) => <rect key={i} x={414} y={570 + i * 60 - (S.on('recv', 30) ? 20 : road)} width={10} height={32} fill="#e9edf8" opacity={0.6} />)}
          {slow ? <Car x={260} y={740} k={0.86} left="x" right="incr" col="#b2453d" pedal={ped} dial={S.on('recv', 24) ? 'x = 1' : 'x = 0'} /> : null}
          {S.on('pass') ? <Car x={580} y={740} k={0.86} left="x" right="g" col="#2f6ea8" mv={(1 - S.ease('pass', 24)) * 380} /> : null}
        </g>
      </Svg>
      <Lb at="param" d={8} x={110} y={978} s={25} c={C.dim} wt={500}>one car, two sets of controls{S.on('pass') ? <>; the second car: <M c={C.text}>g &amp;x</M></> : ''}</Lb>
      {rule('card', 0, 14, <><M>(ref x: int)</M> is <M>(&amp;x: ref int)</M>; the type is optional</>)}
      {rule('card', 1, 24, <>in patterns too: <M>match e with (x, &amp;y) -&gt; y end</M></>)}
      {rule('pass', 2, 14, <>at a call, <M>&amp;</M> goes only on a variable</>)}
      {rule('pure', 3, 4, <>pure logic symbols: no such parameters</>)}
      {rule('pure', 4, 18, <>a let-function with them keeps its argument un-dereferenced in logic</>)}
      {col('refref', 0, 800, 300, 'no import', <><M>let ref</M><br /><M>&amp;x</M><br /><M>g &amp;x</M></>, W.proved)}
      {col('refref', 12, 1116, 366, <>needs <M c={OLD}>ref.Ref</M></>, <><span style={{fontSize: 25, color: C.slate}}>or <M>why3.Ref.Ref</M></span><br />type <M>ref</M>, function <M>ref</M><br /><M>.contents</M></>, OLD)}
      {col('refref', 24, 1498, 342, <>needs <M c={OLD}>ref.Ref</M></>, <><M>!</M><br /><span style={{position: 'relative'}}><M>:=</M><span style={{position: 'absolute', left: -4, top: 16, height: 5, width: `${strike * 130}%`, background: W.invalid}} /></span><span style={{opacity: S.lin('coleq', 10, 10), color: W.proved, fontWeight: 700, marginLeft: 16}}>use <M c={W.proved}>&lt;-</M></span></>, OLD)}
      <In at="trap" x={800} y={806} w={1040} from="up">
        <div style={{boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${AMB}`, background: rgba(AMB, 0.1), padding: '12px 24px', color: C.text}}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 24}}><span style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: AMB}}>one trap</span><span style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, whiteSpace: 'pre'}}>0 &lt; <span style={{borderBottom: `5px solid ${AMB}`}}>x</span> :&lt; 17</span></div>
          <div style={{fontFamily: FONT, fontSize: 27, color: C.slate, marginTop: 4}}><M>x</M> is dereferenced anyway, even if <M>(:&lt;)</M> expects a reference on its left</div>
        </div>
      </In>
      <Illus x={1640} y={966} at="param" />
    </>
  );
};

// ================================================================ S0403 The 1.0 table, out of register (chromaticAberration)
const T10: [string, React.ReactNode, string?][] = [
  ['function f ...', <><M>let function f ...</M> if called in programs</>],
  ["'L:", <M>label L in</M>, 'r2'],
  ["at x 'L", <M>x at L</M>, 'r3'],
  ['\\ x. e', <M>{'fun x -> e'}</M>, 'r4'],
  ['use HighOrd', <>not needed any more</>],
  ['HighOrd.pred ty', <M>{'ty -> bool'}</M>],
  ['type t model ...', <M>type t = abstract ...</M>, 'r7'],
  ['abstract e ensures { Q }', <M>{'begin ensures { Q } e end'}</M>],
  ['namespace N', <M>scope N</M>, 'r9'],
  ['use import M', <M>use M</M>, 'r10'],
  ['"attribute"', <M>[@attribute]</M>, 'r11'],
  ['meta M prop P', <><M>meta M lemma P</M>, <M>meta M axiom P</M> or <M>meta M goal P</M></>],
  ['loop ... end', <M>while true do ... done</M>, 'r13'],
  ['type ... invariant { ... self.foo ... }', <M>{'type ... invariant { ... foo ... }'}</M>],
];
export const S0403: React.FC = () => {
  const S = useS();
  const RH = 46, X = 100, Y = 270, LW = 730;
  const cue = (i: number) => T10[i][2] ?? 'rules';
  const dl = (i: number) => (T10[i][2] ? 0 : i * 1.5);
  const snapped = (i: number) => S.lin(cue(i), 12, dl(i));
  const drift = 5 + 1.6 * Math.sin(S.f / 14);
  const cell = (i: number, plain = false) => <div key={i} style={{position: 'absolute', left: 16, top: i * RH, height: RH, lineHeight: `${RH}px`, fontFamily: MONO, fontSize: 27, fontWeight: 700, whiteSpace: 'pre', color: plain ? AMB : '#f4c87a'}}>{T10[i][0]}</div>;
  const waiting = T10.map((_, i) => i).filter(i => snapped(i) <= 0);
  const snapping = T10.map((_, i) => i).filter(i => snapped(i) > 0 && snapped(i) < 1);
  const lay = (key: string, rows: number[], amt: number) => rows.length ? (
    <Fx key={key} x={X} y={Y} w={LW} h={14 * RH} effects={[chromaticAberration({amount: amt, angle: 0})]}><div style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.004)'}} />{rows.map(i => <div key={i} style={{position: 'absolute', left: 0, top: i * RH + 2, width: LW, height: RH - 4, background: '#10162b'}} />)}{rows.map(i => cell(i))}</Fx>
  ) : null;
  return (
    <>
      <H color={OLD}>The 1.0 rewrite</H>
      <div style={{position: 'absolute', left: X, top: 222, width: 1720, height: 48, opacity: S.lin(0, 8), fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.text}}>
        <span style={{position: 'absolute', left: 16, color: AMB}}>0.88</span><span style={{position: 'absolute', left: LW + 56, color: W.proved}}>1.0</span><span style={{position: 'absolute', right: 0, color: C.dim, fontSize: 24, fontWeight: 500, fontStyle: 'italic'}}>from the source</span></div>
      {T10.map((_, i) => <div key={i} style={{position: 'absolute', left: X, top: Y + i * RH, width: 1720, height: RH, boxSizing: 'border-box', borderTop: `1.5px solid ${C.line}`, opacity: S.lin(0, 8), background: T10[i][2] && S.on(T10[i][2]!) && S.f - S.at(T10[i][2]!) < 45 ? rgba(OLD, 0.14) : undefined}} />)}
      <div style={{opacity: 1, color: C.text}}>
        {lay('wait', waiting, drift)}
        {lay('snap', snapping, drift * (1 - (snapping.length ? snapped(snapping[0]) : 0)) + 0.05)}
        <div style={{position: 'absolute', left: X, top: Y, color: C.text}}>{T10.map((_, i) => i).filter(i => snapped(i) >= 1).map(i => cell(i, true))}</div>
      </div>
      {T10.map((r, i) => S.on(cue(i), dl(i)) ? (
        <div key={i} style={{position: 'absolute', left: X + LW + 56, top: Y + i * RH, height: RH, lineHeight: `${RH}px`, fontFamily: FONT, fontSize: 28, fontWeight: 600, whiteSpace: 'nowrap', color: '#8fe0b0', opacity: S.lin(cue(i), 10, dl(i) + 4)}}>{recol(r[1])}</div>
      ) : null)}
      <In at="rules" d={16} x={X} y={926} w={1720} from="up">
        <div style={{borderRadius: 12, border: `2px solid ${rgba(OLD, 0.6)}`, background: rgba(C.panel, 0.95), padding: '12px 24px', fontFamily: FONT, fontSize: 28, color: C.text, whiteSpace: 'nowrap'}}>
          logic symbols: ghost code only<span style={{opacity: S.lin('eq', 10)}}>  ·  no polymorphic <M>=</M> in programs  ·  equality declared per type (<M>int</M> already has one)</span>
        </div>
      </In>
    </>
  );
};
/** Make the inline mono of a table cell take the cell's green. */
const recol = (n: React.ReactNode): React.ReactNode => React.isValidElement(n) ? (n.type === M ? React.cloneElement(n as any, {c: '#8fe0b0'}) : React.cloneElement(n as any, {}, React.Children.map((n.props as any).children, recol))) : n;

// ================================================================ S0404 Pause: what do these become?
const Q3 = ['use import int.Int', 'let f "W:diverges:N" (n: int) = body', 'any int ensures { result > 0 }'];
const Row3: React.FC<{i: number; y: number; h: number; s: number; node?: React.ReactNode; o?: number}> = ({i, y, h, s, node, o = 1}) => (
  <>
    <div style={{position: 'absolute', left: 100, top: y, width: 800, height: h, lineHeight: `${h - 6}px`, boxSizing: 'border-box', borderRadius: 14, background: W.code, border: `3px solid ${AMB}`, paddingLeft: 24, fontFamily: MONO, fontSize: s, fontWeight: 700, whiteSpace: 'pre', color: AMB, opacity: o}}>{Q3[i]}</div>
    <div style={{position: 'absolute', left: 940, top: y, width: node === undefined ? 560 : 880, height: h, boxSizing: 'border-box', borderRadius: 14, background: rgba(W.proved, 0.08), border: `3px ${node ? 'solid' : 'dashed'} ${W.proved}`, paddingLeft: 24, fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text, opacity: o, display: 'flex', flexDirection: 'column', justifyContent: 'center', whiteSpace: 'pre'}}>{node}</div>
  </>
);
export const S0404: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={OLD}>What does each become?</H>
      {['l1', 'l2', 'l3'].map((k, i) => S.on(k) ? <Row3 key={k} i={i} y={310 + i * 180} h={120} s={32} o={S.lin(k, 10)} /> : null)}
      <Lb at={0} d={6} x={100} y={250} s={30} c={AMB} wt={800}>before 1.0</Lb><Lb at={0} d={6} x={940} y={250} s={30} c={W.proved} wt={800}>today</Lb>
      <Illus x={100} y={900} at={0} />
      <Ring x={1690} y={540} />
    </>
  );
};

// ================================================================ S0405 Promissory notes called in
const Paper: React.FC<{x: number; y: number; w: number; h: number; rot?: number; flip?: number; front: React.ReactNode; back?: React.ReactNode; o?: number}> = ({x, y, w, h, rot = 0, flip = 0, front, back, o = 1}) => {
  const c = Math.cos(Math.PI * flip);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', transform: `rotate(${rot}deg) scaleX(${Math.max(0.02, Math.abs(c))})`, opacity: o, background: c >= 0 ? PAPER : '#dcd2b6', border: '3px double #8d744c', borderRadius: 6, padding: '16px 22px', color: PINK, boxShadow: '0 12px 30px rgba(0,0,0,0.5)'}}>{c >= 0 ? front : back}</div>
  );
};
const hd = (t: string) => <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 3, color: '#8d5a20'}}>{t}</div>;
export const S0405: React.FC = () => {
  const S = useS();
  const cross = S.ease('err', 16, 2);
  const flip = S.ease('must', 18, 2), flip3 = S.ease('must', 18, 70);
  const pin = S.ease('vc', 18, 4);
  const a = (k: string, d = 0) => S.lin(k, 10, d);
  return (
    <>
      <H color={OLD}>Two changes of meaning</H>
      <Row3 i={0} y={226} h={70} s={29} node={S.on('a1') ? <div style={{opacity: a('a1', 6)}}>{pw('use int.Int')}</div> : undefined} />
      <Row3 i={1} y={310} h={70} s={29} node={S.on('opts') ? <div style={{opacity: a('opts', 4)}}>{pw('let f (n: int) = ')}<span style={{opacity: pin, display: 'inline-block', transform: `translateY(${(1 - pin) * -50}px)`}}>{pw('[@vc:divergent]')}</span>{pw(' body')}</div> : undefined} />
      <Row3 i={2} y={394} h={106} s={29} node={S.on('a3') ? <div style={{opacity: a('a3', 4), fontSize: 27}}><div style={{fontFamily: FONT}}>still accepted{S.on('must') ? <span style={{color: W.proved}}>; now proves <M c={W.proved}>∃ r. r &gt; 0</M></span> : ''}</div><div style={{fontSize: 24, opacity: a('oldm', 2), marginTop: 6}}><span style={{fontFamily: FONT, color: C.dim}}>old meaning: </span>{pw('val x: int ensures { result > 0 } in x')}</div></div> : undefined} />
      {/* line 2's note */}
      {S.on('a2') ? (
        <>
          <Paper x={100} y={540} w={560} h={186} rot={-1.2} o={a('a2')} front={<>{hd('NOTE')}<div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#9a5c00', marginTop: 12}}>"W:diverges:N"</div><div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, marginTop: 8}}>termination waived</div></>} />
          <Svg>{cross > 0 ? <line x1={110} y1={716} x2={110 + 540 * cross} y2={716 - 166 * cross} stroke="#d4382f" strokeWidth={10} strokeLinecap="round" /> : null}</Svg>
        </>
      ) : null}
      <Term at="a2" d={16} out="err" x={100} y={750} w={560} word="partial correctness" c={AMB}>right if it finishes; nothing says that it does</Term>
      <Lb at="err" d={10} x={100} y={748} s={32} c={W.invalid} wt={800}>no variant: now an error</Lb>
      {[['opts', 0, <>give a <M c={W.spec}>variant</M></>], ['opts', 22, <>declare <M c={W.spec}>diverges</M></>], ['vc', 4, <><M c={W.ghost}>[@vc:divergent]</M> on the body, not on <M>f</M></>]].map(([k, d, t]: any, i) => (
        <Lb key={i} at={k} d={d} x={110} y={806 + i * 48} s={29} c={C.text}><span style={{color: W.proved, fontWeight: 800}}>{i + 1}</span>  {t}</Lb>
      ))}
      {/* line 3's notes */}
      {S.on('a3') ? <Paper x={720} y={540} w={520} h={240} rot={0.8} flip={flip} o={a('a3')}
        front={<>{hd('I PROMISE')}<div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, marginTop: 18, lineHeight: 1.35}}>a value with<br /><M c={PINK}>result &gt; 0</M><br />exists</div></>}
        back={<>{hd('OVER: SHOW ONE')}<div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, marginTop: 30}}>witness: <span style={{fontFamily: MONO, fontSize: 48, color: '#1f7a48', opacity: a('wit')}}>1</span></div></>} /> : null}
      <ChipAt at="wit" d={10} x={960} y={704} name="1 > 0" status="proved" size={28} />
      {S.on('must', 50) ? <Paper x={1300} y={540} w={520} h={240} rot={-0.8} flip={flip3} o={a('must', 50)}
        front={<>{hd('I PROMISE')}<div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, marginTop: 18, lineHeight: 1.35}}>a value with<br /><M c={PINK}>result &lt; result</M><br />exists</div></>}
        back={<>{hd('OVER: SHOW ONE')}<div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, marginTop: 30}}>witness: <span style={{display: 'inline-block', width: 160, borderBottom: '4px solid #8d744c', height: 30}} /></div></>} /> : null}
      <ChipAt at="must" d={92} x={1500} y={704} name="no witness" status="unknown" size={28} />
      <Lb at="must" d={60} x={1300} y={796} w={520} s={27} mono c={C.slate} wt={600} style={{whiteSpace: 'pre'}}>any int ensures{'\n'}{'{ result < result }'}</Lb>
      <Lb at="must" d={96} x={720} y={886} w={1100} s={28} c={AMB} wt={600}>under the old reading, the second one assumed a falsehood</Lb>
      <Term at="must" d={14} x={720} y={800} w={540} word="existence VC" c={W.proved}>prove that some value fits</Term>
      <Illus x={1640} y={960} at="a2" />
    </>
  );
};

// ================================================================ S0406 A growth chart
const V73 = `let rec f (x:int) (y:int): t
  variant { t } with rel =
  { P }
  e
  { Q }
  | Exc1 -> { R1 }
  | Exc2 n -> { R2 }`;
const V80 = `let rec f (x:int) (y:int): t
  variant { t with rel }
  requires { P }
  ensures { Q }
  raises { Exc1 -> R1
         | Exc2 n -> R2 }
= e`;
export const S0406: React.FC = () => {
  const S = useS();
  const V = ['Why 2', '0.73', '0.80', '0.88', '1.0', '1.2', '1.9'];
  const ny = (i: number) => 940 - i * 108;
  const lit = (i: number) => (S.on('why2') ? i === 0 : S.on('v80') ? i === 1 || i === 2 : false);
  const PAIRS: [string, string][] = [['{| field: int |}', '{ field: int }'], ['{| field = 5 |}', '{ field = 5 }'], ['val f …: { P } t writes a b { Q }', 'val f …: t requires { P } writes { a, b } ensures { Q }'], ['use import module M', 'use import M'], ['abstract e { Q }', 'abstract e ensures { Q }']];
  const N: [string, string, string][] = [
    ['n1', 'a new logic language', 'algebraic types, pattern matching, recursive definitions with termination checking, inductive predicates, theories reused and instantiated'],
    ['n2', 'tasks and transformations', 'one generic way to talk to provers'],
    ['n3', 'a library with an API', 'documented, so other tools can build on it'],
    ['n4', 'a graphical tool with sessions', 'saved and restored; parallel prover calls; transformations on demand; proofs edited for interactive provers'],
    ['n5', 'plugins', 'new transformations, new provers'],
  ];
  const phase2 = S.on('why2');
  return (
    <>
      <H color={OLD}>Two older layers</H>
      <div style={{position: 'absolute', left: 100, top: 236, width: 150, height: 760 * S.ease('tape', 20), background: 'linear-gradient(90deg, #f4e3a0, #ead283)', borderRadius: 8, overflow: 'hidden', color: PINK, boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}}>
        {Array.from({length: 38}, (_, i) => <div key={i} style={{position: 'absolute', left: 0, top: i * 20 + 8, width: i % 5 ? 22 : 40, height: 3, background: '#7a6a35'}} />)}
      </div>
      {V.map((v, i) => (
        <div key={v} style={{position: 'absolute', left: 100, top: ny(i) - 24, width: 190, opacity: S.lin('tape', 8, 10 + (6 - i) * 3), color: PINK}}>
          <div style={{position: 'absolute', left: 0, top: 22, width: 170, height: 5, background: '#c8621a'}} />
          <div style={{position: 'absolute', left: 46, top: -14, width: 110, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: lit(i) ? '#c8321a' : '#4a3a12', transform: `scale(${lit(i) ? 1.12 : 1})`, transformOrigin: 'left'}}>{v}</div>
        </div>
      ))}
      {!phase2 ? (
        <>
          <In at="v80" x={320} y={236} w={690} from="left"><Lst code={V73} lang="old" s={28} w={690} edge={AMB} title="0.73" tag="from the source" /></In>
          <In at="v80" d={22} x={1050} y={236} w={780} from="right"><Lst code={V80} lang="whyml" s={28} w={780} edge={W.proved} title="0.80" tag="from the source" /></In>
          {PAIRS.map(([a, b], i) => (
            <In key={i} at={i < 2 ? 'recs' : 'v80'} d={i < 2 ? i * 6 : 60 + i * 8} x={320} y={610 + i * 62} from="up">
              <div style={{display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 25, fontWeight: 600, whiteSpace: 'pre', color: C.text}}><span style={{width: 590, color: AMB}}>{a}</span><span style={{width: 50, color: C.dim}}>→</span><span>{pw(b)}</span></div>
            </In>
          ))}
          <Note at="recs" x={320} y={930}>record row corrected: a stray <M>~:~</M> was a typesetting slip</Note>
        </>
      ) : (
        <>
          <Lb at="why2" x={330} y={236} s={36} c={C.text} wt={800}>Why 2 → <span style={{color: W.proved}}>Why3</span>, redesigned:</Lb>
          <Svg>{N.map(([k], i) => { const p = S.ease(k, 18), y = 350 + i * 130; return p > 0 ? <path key={k} d={`M256,${ny(0)} C340,${ny(0)} 270,${y} 356,${y}`} fill="none" stroke={OLD} strokeWidth={5} strokeDasharray="900 900" strokeDashoffset={900 * (1 - p)} /> : null; })}</Svg>
          {N.map(([k, t, d], i) => (
            <In key={k} at={k} d={6} x={370} y={300 + i * 130} w={1460} from="left">
              <div style={{boxSizing: 'border-box', height: 112, borderRadius: 14, background: rgba(C.panel, 0.95), border: `2px solid ${rgba(OLD, 0.55)}`, padding: '10px 24px', color: C.text, display: 'flex', alignItems: 'center', gap: 24}}>
                <span style={{width: 470, flex: 'none', fontFamily: FONT, fontSize: 32, fontWeight: 800, color: OLD}}>{t}</span><span style={{fontFamily: FONT, fontSize: 27, color: C.slate, lineHeight: 1.3}}>{d}</span>
              </div>
            </In>
          ))}
        </>
      )}
      <Illus x={1640} y={968} at="tape" />
    </>
  );
};

// ================================================================ S0501 Callback: the click pen writes its four strokes
export const S0501: React.FC = () => {
  const S = useS();
  const ks = ['c1', 'c2', 'c3', 'c4'];
  const press = ks.map((k, i) => S.ease(k, 9, 2) * (i < 3 ? 1 - S.ease(ks[i + 1], 8) : 1));
  const X0 = 500, X1 = 1420, Y0 = 190, Y1 = 850;
  const seg = [[X0, Y0, X1, Y0], [X1, Y0, X1, Y1], [X1, Y1, X0, Y1], [X0, Y1, X0, Y0]];
  const txt: [string, number, number, any, string][] = [['#@', 500, 120, 'center', 'a contract in a comment'], ['goto L1', 1456, 440, 'left', 'every loop crosses an invariant'], ['why3 doc', 500, 868, 'center', 'pages, pictures and counts'], ['let ref x', 100, 440, 'right', 'once you know what changed']];
  return (
    <>
      <Svg>{seg.map(([a, b, c, d], i) => { const L = Math.hypot(c - a, d - b); return <line key={i} x1={a} y1={b} x2={c} y2={d} stroke={INK[i].c} strokeWidth={14} strokeLinecap="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - S.ease(ks[i], 24, 6))} opacity={S.on(ks[i], 6) ? 1 : 0} />; })}</Svg>
      <In at="main" x={X0} y={236} w={X1 - X0} from="pop"><div style={{textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 104, lineHeight: 1.05, color: C.text}}>Not Only WhyML</div></In>
      <div style={{opacity: S.lin('main', 12), color: C.text}}><Pen x={889} y={380} k={0.74} press={press} /></div>
      {txt.map(([t, x, y, al, sub], i) => (
        <In key={t} at={ks[i]} d={14} x={x} y={y} w={i % 2 ? 364 : X1 - X0} from="fade">
          <div style={{textAlign: al, whiteSpace: i % 2 ? undefined : 'nowrap'}}>
            <span style={{fontFamily: MONO, fontSize: 48, fontWeight: 700, color: INK[i].c, whiteSpace: 'pre'}}>{t}</span>
            <span style={{display: i % 2 ? 'block' : 'inline', marginLeft: i % 2 ? 0 : 28, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.slate, lineHeight: 1.3}}>{sub}</span>
          </div>
        </In>
      ))}
      <StatusKey x={596} y={958} at="c4" d={26} />
    </>
  );
};
void lerp; void lY; void cw; void LH; void GoalChip;
