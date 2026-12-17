// "To panic! or not" and "Guidelines".
import React from 'react';
import {C, FONT, MONO, H, In, Svg, Arrow, Ring, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom, termGeom} from '../rustkit';
import {Lab, Illus, Val, Fx, Question, useGapDim, useAfterGap} from '../motifs';
import {R, monoStack} from '../palette';
import {Chain, LEVELS, Slip, PinFlag, Prop, Page, Hand, Stamp, INK} from '../site';
import {IP, CARD_EXAMPLE, CARD_PROTO, CARD_TEST} from '../code';
import {turbulentDisplace} from '@remotion/effects/turbulent-displace';

const mono = (t: React.ReactNode, c: string = C.gold) => <span style={{fontFamily: monoStack(MONO), color: c}}>{t}</span>;

// ------------------------------------------------------------------ S0501 Result is the default
const Bin: React.FC<{x: number; y: number}> = ({x, y}) => (
  <svg style={{position: 'absolute', left: x, top: y - 110, overflow: 'visible'}} width={90} height={110}>
    <path d="M6,14 L84,14 L74,110 L16,110 Z" fill="#3d4452" stroke="#6d7381" strokeWidth={4} />
    <rect x={0} y={4} width={90} height={12} rx={4} fill="#6d7381" />
    {[30, 45, 60].map(v => <line key={v} x1={v} y1={26} x2={v} y2={100} stroke="#596172" strokeWidth={4} />)}
  </svg>
);
export const S0501: React.FC = () => {
  const S = useS();
  const Y = 900, GAP = 190, W = 380;
  const [l0, , l2] = LEVELS(Y, GAP);
  const AX = 230, BX = 1130;
  // left: crumpled and binned where it was found
  const cr = S.on('decides') ? S.ease('decides', 18, 10) : 0;
  const drop = S.on('decides') ? S.ease('decides', 16, 30) : 0;
  // right: carried up two levels to the site office
  const up = S.on('choice') ? S.ease('choice', 36, 6) : 0;
  const opts = S.on('choice') ? S.ease('choice', 14, 44) : 0;
  const def = S.on('default') ? S.ease('default', 16) : 0;
  return (<>
    <H at={0} color={C.green}>{mono('Result', C.teal)} is the default</H>
    <Lab x={AX - 20} y={250} s={34} c={C.red} mono>panic!</Lab>
    <Lab x={AX - 20} y={296} s={24} c={C.dim}>decides for the caller, with no way back</Lab>
    <Lab x={BX - 20} y={250} s={34} c={C.teal} mono>return Result</Lab>
    <Lab x={BX - 20} y={296} s={24} c={C.dim}>leaves the caller the choice</Lab>
    <Chain x={AX} y={Y} gap={GAP} w={W} labels={false} />
    <Chain x={BX} y={Y} gap={GAP} w={W} labels={false} />
    <Illus x={1680} y={140} />
    <Bin x={AX + 280} y={l0} />
    {drop < 1 ? <Slip x={AX + 140 + drop * 120} y={l0 - 150 + drop * 70} s={0.9} crumple={cr} rot={-6 + drop * 90} o={1 - interpolate(drop, [0.8, 1], [0, 1], CL)} /> : null}
    <Lab x={AX - 20} y={Y + 26} s={22} c={C.dim} o={drop}>the levels above never see it</Lab>
    <Slip x={BX + 140} y={interpolate(up, [0, 1], [l0 - 150, l2 - 120])} s={0.9} rot={-6 + 10 * up} />
    {S.on('choice') ? <div style={{position: 'absolute', left: BX + W + 20, top: l2 - 160, opacity: opts, display: 'flex', flexDirection: 'column', gap: 14}}>
      <Val t="recover" color={C.green} s={28} /><Val t="panic" color={C.red} s={28} />
    </div> : null}
    {S.on('default') ? <div style={{position: 'absolute', left: BX - 60, top: 230, width: W + 300, height: 760, borderRadius: 26, border: `4px solid ${rgba(C.green, 0.8 * def)}`, boxShadow: `0 0 30px ${rgba(C.green, 0.25 * def)}`}} /> : null}
    <Lab x={BX - 60} y={1000 - 4} w={W + 300} center s={28} c={C.green} o={def}>the good default</Lab>
  </>);
};

// ------------------------------------------------------------------ S0502 Examples, prototypes and tests
export const S0502: React.FC = () => {
  const S = useS();
  const X = 120, s = 26;
  const cards = [
    {k: 'ex', title: 'an example (for example)', code: CARD_EXAMPLE, y: 240, call: 'unwrap', line: 0, why: 'full error handling would hide the point'},
    {k: 'proto', title: 'a prototype (for example)', code: CARD_PROTO, y: 420, call: 'expect', line: 1, why: 'a mark: come back here to make it robust'},
    {k: 'test', title: 'a test (for example)', code: CARD_TEST, y: 650, call: 'unwrap', line: 2, why: 'a panic is how a test fails'},
  ];
  const testP = S.on('test') ? S.ease('test', 14, 10) : 0;
  return (<>
    <H at="three" color={C.orange}>Where {mono('unwrap', C.blue)} and {mono('expect', C.blue)} are fine</H>
    {cards.map((c, i) => {
      const g = rustGeom(X, c.y, s, 't');
      const L = c.code.split('\n');
      const col = L[c.line].indexOf(c.call);
      const flagAt = 'mark';
      const fp = S.on(flagAt, i * 6) ? S.ease(flagAt, 14, i * 6) : 0;
      return (
        <React.Fragment key={c.k}>
          <RustCard x={X} y={c.y} s={s} at={c.k} title={c.title} code={c.code} hl={[{line: c.line, at: c.k, d: 8, from: col, to: col + c.call.length, color: C.blue}]} />
          <PinFlag x={g.colX(L[c.line].length) + 16} y={g.lineTop(c.line) + g.lh - 4} p={fp} color={i === 2 && testP > 0.5 ? C.red : C.orange} />
          <Lab x={1060} y={g.lineTop(c.line) + 4} s={28} c={C.text} o={S.on(c.k) ? S.ease(c.k, 12, 10) : 0}>{c.why}</Lab>
        </React.Fragment>
      );
    })}
    <TerminalCard x={1060} y={800} s={24} at="test" d={6} cmd="cargo test" title="Terminal · output trimmed" lines={[{t: 'test parses_a_byte ... FAILED', c: C.red}]} w={600} />
  </>);
};

// ------------------------------------------------------------------ S0503 When you know more than the compiler
export const S0503: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 32, g = rustGeom(X, Y, s, 't');
  const L = IP.split('\n');
  const q0 = L[2].indexOf('"127'), q1 = L[2].lastIndexOf('"') + 1;
  const diary = S.on('records') ? S.ease('records', 22) : 0;
  return (<>
    <H at="know" color={C.gold}>When you know more than the compiler</H>
    <RustCard x={X} y={Y} s={s} at="code" title="src/main.rs" code={IP} hl={[{line: 4, at: 'exp', color: C.blue}]} />
    <Lab x={X} y={Y + 46 + 44 + 5 * s * 1.5 + 20} s={28} c={C.dim} o={S.on('code') ? S.ease('code', 12, 16) : 0}>{mono('parse', C.blue)} still returns a {mono('Result', C.teal)}</Lab>
    {S.on('hard') ? <div style={{position: 'absolute', left: g.colX(q0) - 8, top: g.lineTop(2) - 4, width: (q1 - q0) * g.cw + 16, height: g.lh + 8, borderRadius: 10, border: `4px solid ${C.gold}`, boxShadow: `0 0 20px ${rgba(C.gold, 0.5)}`, opacity: S.ease('hard', 12)}} /> : null}
    <Lab x={g.colX(q1) + 30} y={g.lineTop(2) + 4} s={26} c={C.gold} o={S.on('hard') ? S.ease('hard', 12, 6) : 0}>hard-coded, and valid</Lab>
    <TerminalCard x={X} y={760} s={28} w={600} at="print" cmd="cargo run -q" lines={[{t: '127.0.0.1', c: C.green}]} />
    {S.on('records') ? <div style={{position: 'absolute', left: 1180, top: 560, width: 640, height: 300, transformOrigin: '0 50%', transform: `perspective(1400px) rotateY(${(1 - diary) * -80}deg)`, opacity: Math.min(1, diary * 2)}}>
      <Page x={0} y={0} w={640} h={300} head="site diary" rule={56}>
        <Hand x={70} y={104} at="records" d={14} s={30} c={INK}>address is hard-coded,</Hand>
        <Hand x={70} y={160} at="records" d={30} s={30} c={INK}>so this can't fail</Hand>
      </Page>
    </div> : null}
    {S.on('records') ? <Svg><Arrow x1={1172} y1={700} x2={g.colX(52) + 20} y2={g.lineY(4)} at="records" d={10} color={rgba(C.gold, 0.8)} w={3} bend={20} dash /></Svg> : null}
    <Illus x={1660} y={880} o={diary} />
  </>);
};

// ------------------------------------------------------------------ S0601 A bad state
export const S0601: React.FC = () => {
  const S = useS();
  const GX = 1000, GY = 250, GW = 800, GH = 400;
  const warp = S.on('broken') ? S.ease('broken', 30, 4) : 0;
  const conds = [
    {k: 'one', t: 'the bad state is unexpected, not something that happens now and then'},
    {k: 'two', t: 'the code after this point relies on not being in it'},
    {k: 'three', t: "there's no good way to say it with the types you use"},
  ];
  const props = [GX + 150, GX + 400, GX + 650];
  return (<>
    <H at="bad" color={C.red}>A bad state</H>
    <Lab x={110} y={280} w={800} s={34} c={C.text} o={S.on('broken') ? S.ease('broken', 12) : 0} wt={600}>an assumption, guarantee, contract or invariant has been broken</Lab>
    <Lab x={110} y={420} s={28} c={C.dim} o={S.on('also') ? S.ease('also', 12) : 0}>panic when, as well:</Lab>
    {conds.map((c, i) => (
      <Lab key={c.k} x={110} y={480 + i * 120} w={780} s={32} c={C.text} wt={600} o={S.on(c.k) ? S.ease(c.k, 12) : 0} style={{transform: `translateX(${S.on(c.k) ? (1 - S.ease(c.k, 12)) * -20 : 0}px)`}}>
        <span style={{color: C.orange, fontWeight: 800}}>{i + 1}</span>  {c.t}
      </Lab>
    ))}
    <Fx x={GX} y={GY} w={GW} h={GH} effects={warp > 0.01 ? [turbulentDisplace({amount: 70 * warp, size: 140, complexity: 2, evolution: 40 * warp, seed: 9, pinning: 'none'})] : []}>
      <div style={{position: 'absolute', inset: 10, borderRadius: 18, background: C.panel, border: `3px solid ${rgba(C.slate, 0.6)}`}} />
      {Array.from({length: 20}, (_, i) => (
        <div key={i} style={{position: 'absolute', left: 40 + (i % 5) * 148, top: 40 + Math.floor(i / 5) * 84, width: 128, height: 66, borderRadius: 10, background: rgba(C.gold, 0.1), border: `2px solid ${rgba(C.gold, 0.55)}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 32, color: C.gold}}>{(i + 1) * 5}</div>
      ))}
    </Fx>
    <Lab x={GX} y={GY - 44} s={24} c={C.dim} o={S.ease('bad', 12)}>what the code relies on: kept in order</Lab>
    <Illus x={GX + GW - 170} y={GY - 48} o={S.ease('bad', 12)} />
    {props.map((px, i) => {
      const k = conds[i].k;
      if (!S.on(k)) return null;
      const p = S.sp(k, 4, {damping: 14, stiffness: 160});
      return <Prop key={i} x={px} bottom={940} h={290 * Math.min(1, 0.6 + 0.4 * p)} o={Math.min(1, p * 2)} />;
    })}
    {S.on('one') ? <div style={{position: 'absolute', left: GX + 60, top: 940, width: GW - 120, height: 10, borderRadius: 4, background: '#6d7381', opacity: S.ease('one', 10)}} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0602 Expected failure (pause)
export const S0602: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.06);
  const after = useAfterGap();
  const BX = 330, BY = 230, PW = 620, PH = 470;
  const rows = [{k: 'parse', t: 'parser: malformed data', y: 120}, {k: 'rate', t: 'web request: rate limit hit', y: 176}];
  return (<>
    <div style={{position: 'absolute', inset: 0, opacity: dim}}>
      <H at="exp" color={C.teal}>Expected failure: return {mono('Result', C.teal)}</H>
      <In at="exp" from="fade">
        <Page x={BX} y={BY} w={PW} h={PH} head="incident book" rule={56} />
        <Page x={BX + PW + 8} y={BY} w={PW} h={PH} rule={56} />
        <div style={{position: 'absolute', left: BX + PW - 6, top: BY, width: 20, height: PH, background: 'linear-gradient(90deg, rgba(0,0,0,0.35), transparent 40%, rgba(0,0,0,0.35))'}} />
      </In>
      <Illus x={BX + 2 * PW - 160} y={BY - 44} />
      {rows.map(r => (
        <React.Fragment key={r.k}>
          <Hand x={BX + 70} y={BY + r.y} at={r.k} s={30} c="#5d5a54">{r.t}</Hand>
          <Stamp x={BX + PW + 60} y={BY + r.y} at={r.k} d={14}>routine</Stamp>
        </React.Fragment>
      ))}
      <Lab x={BX} y={BY + PH + 30} w={2 * PW} s={30} c={C.text} o={S.on('rate') ? S.ease('rate', 12, 20) : 0}>a normal possibility: the caller has to decide</Lab>
    </div>
    <Question at="q" y={830}>A function parses dates that users type. Someone types {mono('31/02/abc', C.gold)}. Panic, or return {mono('Result', C.teal)}?</Question>
    <Ring x={1650} y={850} />
    {after > 0 ? <>
      <Hand x={BX + 70} y={BY + 232} at="ans" s={30} c="#5d5a54">date input: 31/02/abc</Hand>
      <Stamp x={BX + PW + 60} y={BY + 232} at="ans" d={14}>routine</Stamp>
      <div style={{position: 'absolute', left: BX + PW + 260, top: BY + 224, opacity: S.ease('ans', 12, 24), transform: `scale(${0.7 + 0.3 * S.sp('ans', 24)})`}}><Val t="Result" color={C.teal} s={30} /></div>
      <Lab x={BX} y={BY + PH + 80} w={2 * PW} s={28} c={C.dim} o={S.ease('ans', 12, 30)}>bad input is expected: the caller decides, perhaps by asking again</Lab>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0603 Contracts, and letting types check
/** A sign on two posts, fixed over a span of code. */
const Sign: React.FC<{x0: number; x1: number; y: number; text: string; p: number; col?: string}> = ({x0, x1, y, text, p, col = C.gold}) => (
  <div style={{position: 'absolute', left: x0, top: y - 110, width: x1 - x0, height: 110, opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * -40}px)`}}>
    <div style={{position: 'absolute', left: 16, bottom: 0, width: 8, height: 50, background: '#8a8f99'}} />
    <div style={{position: 'absolute', right: 16, bottom: 0, width: 8, height: 50, background: '#8a8f99'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 64, borderRadius: 8, background: '#f2e6c4', border: `4px solid ${col}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 800, color: INK, whiteSpace: 'nowrap'}}>{text}</div>
  </div>
);
export const S0603: React.FC = () => {
  const S = useS();
  const s = 32;
  const GX = 120, GY = 470, gg = rustGeom(GX, GY, s);
  const guessSig = 'pub fn new(value: i32) -> Guess';
  const FX = 120, FY = 800, fg = rustGeom(FX, FY, s);
  const HX = 1000, HY = 800, hg = rustGeom(HX, HY, s);
  const f = 'fn f(x: u32) -> u32', h = 'fn g(x: String) -> usize';
  const pc = S.on('contract') ? S.ease('contract', 16) : 0;
  const pu = S.on('u32') ? S.ease('u32', 16) : 0, ps = S.on('str') ? S.ease('str', 16) : 0;
  // -5 flies at f's sign and bounces off; a caller holding None is turned away from g
  const bounce = (k: string, d: number) => { const t = S.f - S.at(k, d); return t < 0 ? -1 : Math.min(1, t / 30); };
  const b1 = S.on('u32') ? bounce('u32', 18) : -1, b2 = S.on('str') ? bounce('str', 18) : -1;
  const path = (b: number, x: number, y: number) => b < 0 ? null : b < 0.5 ? {x: x - 300 + 600 * b, y: y - 40 - 80 * Math.sin(Math.PI * b), o: 1} : {x: x - 300 * (b - 0.5) * 2 + 0, y: y + 40 + 200 * (b - 0.5), o: 1 - (b - 0.5) * 2};
  const p1 = path(b1, fg.colX(5), FY - 90), p2 = path(b2, hg.colX(5), HY - 90);
  return (<>
    <H at="risk" color={C.red}>Contracts, and letting types check</H>
    <Lab x={120} y={240} w={880} s={30} c={C.text} wt={600} o={S.ease('risk', 12, 4)}>if invalid values could put users at risk: check, and panic</Lab>
    {S.on('vec') ? <div style={{position: 'absolute', left: 1030, top: 222, opacity: S.ease('vec', 12)}}>
      <div style={{fontFamily: monoStack(MONO), fontSize: 26, color: C.text}}>{mono('vec![1, 2, 3]', C.text)}<span style={{color: C.dim}}>  then  </span>{mono('v[99]', C.gold)}</div>
      <div style={{marginTop: 12, fontFamily: monoStack(MONO), fontSize: 22, color: C.red, background: R.term, border: `2px solid ${rgba(C.red, 0.5)}`, borderRadius: 10, padding: '8px 14px'}}>index out of bounds: the len is 3 but the index is 99</div>
    </div> : null}
    <RustCard x={GX} y={GY} s={s} at="contract" code={guessSig} />
    <Sign x0={gg.colX(11) - 30} x1={gg.colX(21) + 30} y={GY - 6} text="1 to 100 only" p={pc} />
    <Lab x={gg.colX(33) + 60} y={GY + 30} w={900} s={28} c={C.dim} o={pc}>the contract: in its documentation; breaking it is the caller's bug</Lab>
    <RustCard x={FX} y={FY} s={s} at="types" code={f} />
    <RustCard x={HX} y={HY} s={s} at="types" code={h} />
    <Sign x0={fg.colX(5) - 40} x1={fg.colX(11) + 40} y={FY - 6} text="no negatives" p={pu} col={C.teal} />
    <Sign x0={hg.colX(5) - 40} x1={hg.colX(14) + 40} y={HY - 6} text="always present" p={ps} col={C.teal} />
    {p1 ? <div style={{position: 'absolute', left: p1.x, top: p1.y, opacity: p1.o}}><Val t="-5" color={C.red} s={32} /></div> : null}
    {p2 ? <div style={{position: 'absolute', left: p2.x - 40, top: p2.y, opacity: p2.o}}><Val t="None" color={C.red} s={32} /></div> : null}
    <Lab x={FX} y={FY + 100} s={26} c={C.dim} o={pu}>a {mono('u32', C.teal)} is never negative</Lab>
    <Lab x={HX} y={HY + 100} s={26} c={C.dim} o={ps}>a {mono('String', C.teal)}, not {mono('Option<String>', C.teal)}: always has a value</Lab>
  </>);
};
