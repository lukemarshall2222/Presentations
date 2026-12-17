// Scenes for section 1: References (S1-1 A reference, S1-2 Borrowing)
import React from 'react';
import {C, H, Svg, Arrow, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {Illus} from '../fx';
import {Lab, Mark, Lead, Entry, Heap, lerp, clamp01, Rail, Dock, Bike, Mo} from '../motifs';

const FULL = `fn main() {
    let s1 = String::from("hello");
    let len = calculate_length(&s1);
    println!("The length of '{s1}' is {len}.");
}

fn calculate_length(s: &String) -> usize {
    s.len()
}`;

// ---------------------------------------------------------------- S1-1 A reference
export const F03: React.FC = () => {
  const S = useS();
  const X = 100, Y = 240, s = 28;
  const g = rustGeom(X, Y, s);
  const CW = 862;
  // memory diagram
  const DY = 760, SX = 100, SW = 220, S1X = 640, S1W = 300, HX = 1080, CWd = 72;
  const ptrY = DY + 28;
  const b0 = S.on('s1');
  const e1 = S.ease('s1', 14), e2 = S.ease('s1', 14, 10), e3 = S.ease('s1', 14, 20);
  // the travelling dot: s.ptr -> s1's entry -> first heap cell
  const leg1 = interpolate(S.f, [S.at('15.2s'), S.at('20.16s')], [0, 1], {...CL, easing: (t: number) => t * t * (3 - 2 * t)});
  const leg2 = S.ease('22.48s', 22);
  const x0 = SX + SW - 34, x1 = S1X - 8, x2 = HX + CWd / 2;
  const dotX = leg2 > 0 ? lerp(S1X + S1W - 34, x2, leg2) : lerp(x0, x1, leg1);
  const dotO = S.on('15.2s') ? (leg2 >= 1 ? 1 - S.lin('22.48s', 10, 24) : 1) : 0;
  const arrowP = leg1;
  return (
    <>
      <H color={C.violet} at="0.72s">A reference</H>
      <RustCard x={X} y={Y} s={s} at="0.72s" code={FULL} hl={[{line: 1, at: '2.64s', color: C.gold}]} />
      <Mark g={g} line={2} a={31} b={34} at="4.24s" c={C.violet} fill={0.25} />
      <Mark g={g} line={6} a={23} b={30} at="8.64s" c={C.violet} fill={0.25} />
      {S.on('10.56s') ? <>
        <Lead x1={X + CW + 4} y1={g.lineY(6)} x2={X + CW + 44} y2={g.lineY(6)} c={C.violet} o={S.ease('10.56s', 10)} />
        <Lab x={X + CW + 54} y={g.lineY(6) - 20} s={32} c={C.violet} o={S.ease('10.56s', 12)}>a reference to a <Mo c={C.teal}>String</Mo></Lab>
      </> : null}
      <TerminalCard x={1010} y={300} at="36.6s" cmd="" title="output" lines={[{t: "The length of 'hello' is 5.", at: '36.6s', d: 10}]} />
      {/* the memory diagram */}
      {b0 ? <>
        <div style={{opacity: e1, transform: `translateY(${(1 - e1) * 20}px)`}}><Entry x={SX} y={DY} w={SW} name="s" kind="ref" /></div>
        <div style={{opacity: e2, transform: `translateY(${(1 - e2) * 20}px)`}}><Entry x={S1X} y={DY} w={S1W} name="s1" kind="str" /></div>
        <div style={{opacity: e3, transform: `translateY(${(1 - e3) * 20}px)`}}><Heap x={HX} y={DY} cw={CWd} h={66} label="heap" /></div>
        <Svg>
          <Arrow x1={S1X + S1W - 30} y1={ptrY} x2={HX - 6} y2={ptrY} at="s1" d={24} color={C.blue} w={4} />
          {arrowP > 0 ? <>
            <line x1={x0 + 10} y1={ptrY} x2={lerp(x0 + 10, x1 - 14, arrowP)} y2={ptrY} stroke={C.violet} strokeWidth={5} strokeLinecap="round" />
            {arrowP >= 1 ? <polygon points={`${x1},${ptrY} ${x1 - 20},${ptrY - 10} ${x1 - 20},${ptrY + 10}`} fill={C.violet} /> : null}
          </> : null}
          {dotO > 0 ? <circle cx={dotX} cy={ptrY} r={11} fill={C.violet} opacity={dotO} stroke={C.text} strokeWidth={2} /> : null}
        </Svg>
      </> : null}
      {/* 8 bytes */}
      {S.on('26.88s') ? (() => {
        const p = S.ease('26.88s', 14);
        return <>
          <Svg><path d={`M ${SX + 4} ${DY + 70} v 12 h ${SW - 8} v -12`} fill="none" stroke={C.violet} strokeWidth={3} opacity={p} /></Svg>
          <Lab x={SX} y={DY + 94} w={SW + 20} s={26} c={C.violet} o={p}>8 bytes: one address</Lab>
        </>;
      })() : null}
      {S.on('31.92s') ? (() => {
        const p = S.ease('31.92s', 16);
        return <>
          <Svg><line x1={SX + SW + 20} y1={ptrY + 26} x2={lerp(SX + SW + 20, S1X - 20, p)} y2={ptrY + 26} stroke={C.green} strokeWidth={4} strokeLinecap="round" /></Svg>
          <Lab x={SX + SW + 22} y={ptrY + 40} w={S1X - SX - SW - 40} s={26} c={C.green} o={p}>always points at a valid value</Lab>
        </>;
      })() : null}
    </>
  );
};

// ---------------------------------------------------------------- S1-2 Borrowing
const SIG = `fn calculate_length(s: &String) -> usize { // s: a reference to a String
    s.len()
} // s goes out of scope, but owns nothing: nothing is dropped`;
export const F04: React.FC = () => {
  const S = useS();
  const X = 100, Y = 240, s = 28;
  const g = rustGeom(X, Y, s);
  const DY = 520, SX = 100, SW = 220, S1X = 560, S1W = 300, HX = 1000, CWd = 70;
  const ptrY = DY + 28;
  // the slate band: from the brace, over s, stops at s1's edge
  const band = S.ease('4.56s', 40);
  const bandX = lerp(X + 10, S1X - 70, band);
  const sGone = S.on('4.56s') ? clamp01((bandX - SX) / (SW + 20)) : 0;
  const bandO = S.on('4.56s') ? 1 - S.lin('4.56s', 14, 46) : 0;
  const kept = S.ease('9.68s', 14);
  // the bike's loop
  const RY = 925, DX = 220, k = 1.1;
  const out = S.ease('23.52s', 50), back = S.ease('25.36s', 36);
  const th = Math.PI + Math.PI * out + Math.PI * back;
  const cx = DX + 300, rx = 300, ry = 70;
  const bx = S.on('23.52s') ? cx + rx * Math.cos(th) : DX, by = RY - 40 + (S.on('23.52s') ? ry * Math.sin(th) : 0);
  const home = S.on('25.36s', 36);
  const pulse = S.on('26.72s') ? Math.sin(Math.PI * clamp01((S.f - S.at('26.72s')) / 20)) : 0;
  const st = S.ease('19.68s', 18);
  return (
    <>
      <H color={C.violet} at="0.29s">Borrowing</H>
      <RustCard x={X} y={Y} s={s} at="0.29s" code={SIG} />
      <Mark g={g} line={2} a={0} b={1} at="1.84s" c={C.gold} out="8s" fill={0.35} />
      <Mark g={g} line={2} a={0} b={1} at="8s" c={C.green} fill={0.35} />
      {/* S1-1's diagram, recalled */}
      <div style={{opacity: S.ease('0.29s', 14)}}>
        <div style={{opacity: 1 - sGone}}><Entry x={SX} y={DY} w={SW} name="s" kind="ref" /></div>
        <Entry x={S1X} y={DY} w={S1W} name="s1" kind="str" glow={0.4 * kept} />
        <Heap x={HX} y={DY} cw={CWd} h={64} label="heap" />
        <Svg>
          <Arrow x1={S1X + S1W - 30} y1={ptrY} x2={HX - 6} y2={ptrY} at="0.29s" d={6} color={C.blue} w={4} />
          <g opacity={1 - sGone}><Arrow x1={SX + SW - 30} y1={ptrY} x2={S1X - 8} y2={ptrY} at="0.29s" d={6} color={C.violet} w={5} /></g>
        </Svg>
      </div>
      {bandO > 0 ? <div style={{position: 'absolute', left: bandX, top: Y + 120, width: 64, height: DY + 230 - Y - 120, borderRadius: 18, background: `linear-gradient(90deg, transparent, ${rgba(C.slate, 0.5)}, transparent)`, opacity: bandO}} /> : null}
      {S.on('9.68s') ? <Lab x={S1X} y={DY + 196} s={30} c={C.green} o={kept}>still s1's: not freed</Lab> : null}
      {S.on('16.72s') ? <Lab x={HX} y={DY + 120} s={30} c={C.dim} o={S.ease('16.72s', 12)}>nothing to hand back</Lab> : null}
      {/* borrowing */}
      {S.on('19.68s') ? (
        <div style={{position: 'absolute', left: 1040, top: 800, width: 600, boxSizing: 'border-box', padding: '22px 28px', borderRadius: 20, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.12), opacity: st, transform: `translateY(${(1 - st) * 20}px)`}}>
          <Lab x={0} y={0} s={36} wt={800} c={C.text} style={{position: 'relative'}}>creating a reference</Lab>
          <Lab x={0} y={0} s={36} wt={800} c={C.violet} style={{position: 'relative'}}>= borrowing</Lab>
        </div>
      ) : null}
      {S.on('19.68s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: st}}>
          <Illus x={360} y={776} />
          <Svg>
            <Rail x0={100} x1={900} y={RY} />
            <Dock x={DX} y={RY} k={k} lamp={home ? C.green : C.violet} lampP={home ? S.ease('25.36s', 10, 36) : 0.55} name="s1" nameC={C.violet} pulse={pulse} />
            <Bike x={bx} y={by} k={1.2} c={C.text} spin={(out + back) * 14} />
          </Svg>
        </div>
      ) : null}
      {S.on('26.72s') ? <Lab x={DX + 80} y={RY + 20} s={30} c={C.violet} o={S.ease('26.72s', 12)}>you never owned it</Lab> : null}
    </>
  );
};
