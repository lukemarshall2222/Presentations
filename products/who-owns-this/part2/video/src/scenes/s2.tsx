// Scenes for section 2: Mutable references (S2-1 Try to change a borrowed value, S2-2 A mutable reference)
import React from 'react';
import {lut} from '@remotion/effects/lut';
import {C, H, Svg, Arrow, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom, paintRustc, paintRust} from '../rustkit';
import {R} from '../palette';
import {Fx} from '../fx';
import {Lab, Mark, Msg, Entry, Heap, MS, clamp01, Verdict, useCube} from '../motifs';

const CHANGE = `fn main() {
    let s = String::from("hello");
    change(&s);
}

fn change(some_string: &String) {
    some_string.push_str(", world");
}`;
const E0596 = `error[E0596]: cannot borrow \`*some_string\` as mutable, as it is behind a \`&\` reference
7 |     some_string.push_str(", world");
  |     ^^^^^^^^^^^ \`some_string\` is a \`&\` reference, so it cannot be borrowed as mutable`;

// ---------------------------------------------------------------- S2-1 Try to change a borrowed value
export const F05: React.FC = () => {
  const S = useS();
  const cube = useCube();
  const X = 100, Y = 240, s = 30;
  const g = rustGeom(X, Y, s);
  // diagram: some_string -> heap row, the waiting ", world"
  const EX = 860, EY = 300, EW = 260, HX = 1220, CWd = 58, HY = EY;
  const LX = EX + EW - 40, LY = EY - 50, LW = HX + 5 * CWd + 10 - LX, LHh = 170; // graded layer
  const d0 = S.ease('7.24s', 14);
  const wait = S.ease('7.76s', 18);
  const t = (S.f - S.at('19.6s')) / 30;
  const bounce = S.on('19.6s') ? -26 * Math.sin(Math.min(1, t / 0.25) * Math.PI / 2) * (t < 0.25 ? 1 : Math.max(0, 1 - (t - 0.25) / 0.35)) : 0;
  const waitO = 1 - S.lin('25.12s', 12);
  const WCH = [',', ' ', 'w', 'o', 'r', 'l', 'd'];
  const g0 = S.at('21.6s'), g1 = S.at('25.4s');
  const grade = interpolate(S.f, [g0, g0 + 9, g1 - 9, g1], [0, 1, 1, 0], CL);
  const layer = (
    <>
      <svg width={LW} height={LHh} style={{position: 'absolute', left: 0, top: 0}}>
        <Arrow x1={10} y1={HY + 33 - LY} x2={HX - LX - 6} y2={HY + 33 - LY} at="7.24s" d={6} color={C.violet} w={5} />
      </svg>
      <Heap x={HX - LX} y={HY - LY} cw={CWd} h={66} label="heap" color={C.blue} />
    </>
  );
  const hp = S.ease('27.8s', 12), fixP = S.ease('29.2s', 12);
  return (
    <>
      <H color={C.red} at="0.88s">Try to change a borrowed value</H>
      <RustCard x={X} y={Y} s={s} at="0.88s" code={CHANGE} hl={[{line: 2, at: '4.4s', color: C.gold}]} />
      <Mark g={g} line={6} a={16} b={24} at="7.24s" c={C.red} />
      {S.on('7.24s') ? <>
        <div style={{opacity: d0}}><Entry x={EX} y={EY} w={EW} name="some_string" kind="ref" /></div>
        <div style={{position: 'absolute', left: LX, top: LY, opacity: d0 * (1 - grade)}}><div style={{position: 'relative', width: LW, height: LHh}}>{layer}</div></div>
        {cube && grade > 0 ? <Fx x={LX} y={LY} w={LW} h={LHh} effects={[lut({content: cube})]} style={{opacity: grade}}>{layer}</Fx> : null}
        {grade > 0 ? <Lab x={LX + 40} y={LY + LHh + 6} s={26} c={C.slate} o={grade}>reached through <Mo2>&amp;</Mo2>: read-only</Lab> : null}
      </> : null}
      {S.on('7.76s') && waitO > 0 ? (
        <div style={{position: 'absolute', left: HX + 5 * CWd + 18 + (1 - wait) * 60 + bounce, top: HY + 10, display: 'flex', gap: 4, opacity: wait * waitO}}>
          {WCH.map((ch, i) => <div key={i} style={{width: 34, height: 46, boxSizing: 'border-box', border: `2.5px dashed ${rgba(C.gold, 0.8)}`, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: MS, fontSize: 28, fontWeight: 700, color: R.str, transform: `translateY(${(1 - clamp01(wait * 1.4 - i * 0.06)) * -30}px)`}}>{ch === ' ' ? ' ' : ch}</div>)}
        </div>
      ) : null}
      {/* the compiler's answer */}
      <Msg text={E0596} x={X} y={680} s={26} at="9.6s" lineAt={['11.2s', '11.2s', '16.04s']} />
      {/* the fix */}
      {S.on('27.8s') ? (
        <div style={{position: 'absolute', left: 900, top: 470, width: 880, height: 44 + 3 * 36, boxSizing: 'border-box', borderRadius: 16, background: R.term, border: `2px solid ${rgba(C.green, 0.45)}`, borderLeft: `6px solid ${C.green}`, opacity: hp, transform: `translateY(${(1 - hp) * 20}px)`}}>
          <div style={{position: 'absolute', left: 32, top: 22, fontFamily: MS, fontSize: 24, lineHeight: '36px', whiteSpace: 'pre'}}>{paintRustc('help: consider changing this to be a mutable reference', 'error')}</div>
          {S.on('29.2s') ? <>
            <div style={{position: 'absolute', left: 32, top: 58, fontFamily: MS, fontSize: 24, lineHeight: '36px', whiteSpace: 'pre', color: C.text, opacity: fixP}}>{paintRust('fn change(some_string: &mut String)')}</div>
            <div style={{position: 'absolute', left: 32 + 24 * 24 * 0.6, top: 94, fontFamily: MS, fontSize: 24, lineHeight: '36px', whiteSpace: 'pre', color: C.green, fontWeight: 700, opacity: fixP}}>+++</div>
          </> : null}
        </div>
      ) : null}
    </>
  );
};
const Mo2: React.FC<{children?: React.ReactNode}> = ({children}) => <span style={{fontFamily: MS, color: C.slate}}>{children}</span>;

// ---------------------------------------------------------------- S2-2 A mutable reference
const MUTPROG = `fn main() {
    let mut s = String::from("hello");
    change(&mut s);
    println!("{s}");
}

fn change(some_string: &mut String) {
    some_string.push_str(", world");
}`;
export const F06: React.FC = () => {
  const S = useS();
  const X = 100, Y = 240, s = 32;
  const g = rustGeom(X, Y, s);
  const n = S.on('13.68s') ? 3 : S.on('8.8s') ? 2 : S.on('6.4s') ? 1 : 0;
  const bump = (k: string) => S.on(k) ? Math.sin(Math.PI * clamp01((S.f - S.at(k)) / 14)) : 0;
  const nb = Math.max(bump('6.4s'), bump('8.8s'), bump('13.68s'));
  const br = S.ease('16.48s', 22);
  const y2 = g.lineY(2), y6 = g.lineY(6);
  const BX = 940;
  const path = `M ${g.colX(19) + 4} ${y2} H ${BX} V ${y6} H ${g.colX(37) + 8}`;
  const len = (BX - g.colX(19)) + (y6 - y2) + (BX - g.colX(37));
  const pulseA = bump('17.44s'), pulseB = bump('18.4s');
  const EY = 470;
  return (
    <>
      <H color={C.gold} at="1.04s">A mutable reference</H>
      <RustCard x={X} y={Y} s={s} at="1.04s" code={MUTPROG} />
      <Mark g={g} line={1} a={8} b={11} at="6.4s" c={C.gold} fill={0.25} />
      <Mark g={g} line={2} a={11} b={17} at="8.8s" c={C.gold} fill={0.25} />
      <Mark g={g} line={6} a={23} b={34} at="13.68s" c={C.gold} fill={0.25} />
      {S.on('1.04s') ? (
        <div style={{position: 'absolute', left: 1000, top: 250, opacity: S.ease('1.04s', 12), fontFamily: MS, fontSize: 44, fontWeight: 700, color: C.dim}}>
          changes: <span style={{color: n === 3 ? C.gold : C.text, display: 'inline-block', transform: `scale(${1 + 0.25 * nb})`}}>{n}</span> / 3
        </div>
      ) : null}
      {br > 0 ? (
        <Svg>
          <path d={path} fill="none" stroke={C.gold} strokeWidth={4} strokeLinejoin="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - br)} />
          <circle cx={g.colX(19) + 4} cy={y2} r={8 + 8 * pulseA} fill={C.gold} opacity={br} />
          <circle cx={g.colX(37) + 8} cy={y6} r={8 + 8 * pulseB} fill={C.gold} opacity={br > 0.95 ? 1 : 0} />
        </Svg>
      ) : null}
      {S.on('21.44s') ? (() => {
        const p = S.ease('21.44s', 14);
        return <div style={{opacity: p}}>
          <Entry x={1000} y={EY + 160} w={300} name="some_string" kind="mut" rows={[<div key="r" style={{display: 'flex', justifyContent: 'space-between', width: '100%'}}><span style={{color: C.dim}}>ptr</span><span style={{color: C.gold, fontWeight: 700}}>•</span></div>]} />
          <Entry x={1460} y={EY + 160} w={300} name="s" kind="str" />
          <Svg><Arrow x1={1270} y1={EY + 188} x2={1452} y2={EY + 188} at="21.44s" d={4} color={C.gold} w={5} /></Svg>
          <Lab x={1000} y={EY + 236} s={30} c={C.gold}>may change it</Lab>
        </div>;
      })() : null}
      <Verdict x={1000} y={880} at="22.88s" word="compiles" s={44} />
      <TerminalCard x={1380} y={850} at="23.92s" cmd="" title="output" lines={[{t: 'hello, world', at: '25.76s'}]} />
    </>
  );
};
