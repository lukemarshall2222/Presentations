// Scenes for section 4: Dangling references (S4-1 A dangling reference, S4-2 The compiler catches it)
import React from 'react';
import {filmBurn} from '@remotion/effects/film-burn';
import {C, H, Svg, Arrow, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, rustGeom, msgGeom, paintRust, paintRustc} from '../rustkit';
import {R} from '../palette';
import {Fx} from '../fx';
import {Lab, Mark, Msg, Entry, Heap, MS, lerp, Verdict} from '../motifs';

const DANGLE = `fn main() {
    let reference_to_nothing = dangle();
}

fn dangle() -> &String {
    let s = String::from("hello");
    &s
}`;

// ---------------------------------------------------------------- S4-1 A dangling reference
export const F14: React.FC = () => {
  const S = useS();
  const X = 100, Y = 300, s = 30;
  const g = rustGeom(X, Y, s);
  const CW = 40 * s * 0.6 + 72;
  // diagram
  const RX = 940, RY = 300, SX = 1180, SY = 450, SW = 300, HX = 1530, CWd = 56;
  const dg = S.ease('13.68s', 14), dg2 = S.ease('13.68s', 14, 8);
  // the burn: 21.44 - 23.40, then a plain dark hole
  const b0 = S.at('21.44s'), b1 = S.at('23.4s');
  const burn = interpolate(S.f, [b0, b1], [0, 1], CL);
  const burning = S.f >= b0 && S.f < b1;
  const burnt = S.f >= b1;
  const hole = interpolate(S.f, [b0 + 20, b1], [0, 1], CL);
  const BX = SX - 20, BY = SY - 60, BW = HX + 5 * CWd + 20 - BX, BH = 250;
  const flick = S.on('25.68s') && !S.on('25.68s', 14) ? (Math.floor((S.f - S.at('25.68s')) / 2) % 2 ? 0.2 : 1) : 1;
  const body = S.ease('16.56s', 14);
  return (
    <>
      <H color={C.red} at="2.84s">A dangling reference</H>
      {S.on('2.84s') ? <Lab x={100} y={226} s={32} c={C.dim} o={S.ease('2.84s', 14, 6)}>a dangling pointer: points at memory that is gone</Lab> : null}
      <RustCard x={X} y={Y} s={s} at="9.44s" code={DANGLE} hl={[{line: 4, at: '11.12s', from: 3, to: 11, color: C.blue}, {line: 5, at: '12s', color: C.gold}]} />
      <Mark g={g} line={6} a={4} b={6} at="13.68s" c={C.violet} fill={0.25} />
      {body > 0 ? <div style={{position: 'absolute', left: X + 8, top: g.lineTop(4) - 4, width: CW - 16, height: 4 * g.lh + 8, boxSizing: 'border-box', borderRadius: 12, border: `3px dashed ${rgba(C.gold, 0.8)}`, opacity: body}} /> : null}
      {body > 0 ? <Lab x={X} y={Y + 2 * 22 + 8 * g.lh + 18} s={30} c={C.gold} o={body}>s lives in here</Lab> : null}
      <Mark g={g} line={7} a={0} b={1} at="18.84s" c={C.red} fill={0.35} />
      {S.on('18.84s') ? <Lab x={X + 300} y={Y + 2 * 22 + 8 * g.lh + 18} s={30} c={C.red} o={S.ease('18.84s', 12)}>s dropped here: memory freed</Lab> : null}
      {/* the memory diagram */}
      {S.on('13.68s') ? (
        <>
          <div style={{opacity: dg}}><Entry x={RX} y={RY} w={240} name={<>returned <span style={{color: C.violet}}>&amp;</span></>} kind="ref" /></div>
          {!burnt ? (
            <Fx x={BX} y={BY} w={BW} h={BH} effects={burning ? [filmBurn({progress: Math.min(1, Math.max(0, burn)), center: [0.3, 0.45], seed: 7})] : []} style={{opacity: dg2}}>
              <Entry x={SX - BX} y={SY - BY} w={SW} name="s" kind="str" />
              <Heap x={HX - BX} y={SY - BY} cw={CWd} h={56} s={30} idx={false} label="heap" />
              <svg width={BW} height={BH} style={{position: 'absolute', left: 0, top: 0}}>
                <Arrow x1={SX + SW - 30 - BX} y1={SY + 28 - BY} x2={HX - 6 - BX} y2={SY + 28 - BY} at="13.68s" d={10} color={C.blue} w={4} />
              </svg>
            </Fx>
          ) : null}
          {hole > 0 ? <div style={{position: 'absolute', left: SX - 10, top: SY - 10, width: HX + 5 * CWd - SX + 20, height: 190, borderRadius: 26, background: '#0a0b0e', border: `2px dashed ${rgba(C.slate, 0.35)}`, opacity: hole, boxShadow: 'inset 0 0 40px rgba(0,0,0,0.9)'}} /> : null}
          <Svg><g opacity={flick}><Arrow x1={RX + 210} y1={RY + 28} x2={SX + 60} y2={SY + 10} at="13.68s" d={6} color={C.violet} w={5} bend={-40} /></g></Svg>
        </>
      ) : null}
      <Verdict x={SX + 380} y={SY + 200} at="26.08s" ok={false} s={50} />
      {S.on('28.08s') ? <Lab x={100} y={920} s={40} wt={800} c={C.green} o={S.ease('28.08s', 12)}>Rust: never past the compiler</Lab> : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-2 The compiler catches it
const E0106 = `error[E0106]: missing lifetime specifier
5 | fn dangle() -> &String {
  |                ^ expected named lifetime parameter
  = help: this function's return type contains a borrowed value,
          but there is no value for it to be borrowed from`;
export const F15: React.FC = () => {
  const S = useS();
  const MX = 100, MY = 240, ms = 28;
  const mg = msgGeom(MX, MY, ms);
  const ul = S.on('15.84s') ? interpolate(S.f, [S.at('15.84s'), S.at('17.44s')], [0, 1], CL) : 0;
  const hp = S.ease('19.44s', 12);
  // the morph
  const X = 100, Y = 650, s = 30, cw = s * 0.6, lh = s * 1.5;
  const card = S.ease('23.52s', 14);
  const a1 = S.ease('24s', 14), a2 = S.ease('24s', 14, 5);
  const nm = S.ease('24.36s', 12);
  const amp = (p: number) => (
    <span style={{display: 'inline-block', width: cw * (1 - interpolate(p, [0.5, 1], [0, 1], CL)), overflow: 'visible', whiteSpace: 'pre', verticalAlign: 'top'}}>
      <span style={{display: 'inline-block', color: R.punct, transform: `translate(${p * 26}px, ${interpolate(p, [0, 0.4, 1], [0, -16, -4])}px) rotate(${p * 50}deg) scale(${1 + 0.4 * p})`, opacity: 1 - interpolate(p, [0.3, 0.75], [0, 1], CL)}}>&amp;</span>
    </span>
  );
  const line = (i: number, n: React.ReactNode) => <div style={{position: 'absolute', left: 32, top: 22 + i * lh, height: lh, lineHeight: `${lh}px`, fontFamily: MS, fontSize: s, whiteSpace: 'pre', color: R.ident}}>{n}</div>;
  // the function's frame and main
  const FX = 1400, FY = 610, FW = 420, FH = 290, MSX = 920;
  const mv = S.ease('25.84s', 26);
  const ex = lerp(FX + 30, MSX + 30, mv);
  return (
    <>
      <H color={C.red} at="1.12s">The compiler catches it</H>
      <Msg text={E0106} x={MX} y={MY} s={ms} at="1.12s" lineAt={['2.72s', '2.72s', '4.92s', '10.56s', '10.56s']} gold={{lines: [3, 4], at: '12.32s'}} />
      {ul > 0 ? <Svg><line x1={mg.colX(14)} y1={mg.lineTop(4) + mg.lh - 3} x2={lerp(mg.colX(14), mg.colX(58), ul)} y2={mg.lineTop(4) + mg.lh - 3} stroke={C.gold} strokeWidth={4} strokeLinecap="round" /></Svg> : null}
      {hp > 0 ? (
        <div style={{position: 'absolute', left: MX, top: 520, height: 44 + 39, boxSizing: 'border-box', padding: '0 32px', borderRadius: 16, background: R.term, border: `2px solid ${rgba(C.green, 0.45)}`, borderLeft: `6px solid ${C.green}`, opacity: hp, transform: `translateY(${(1 - hp) * 20}px)`,
          fontFamily: MS, fontSize: 26, lineHeight: '83px', whiteSpace: 'pre'}}>{paintRustc('help: instead, you are more likely to want to return an owned value', 'error')}</div>
      ) : null}
      {card > 0 ? (
        <div style={{position: 'absolute', left: X, top: Y, width: 34 * cw + 72, height: 44 + 4 * lh, opacity: card, transform: `translateY(${(1 - card) * 24}px)`}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: R.code, border: `2px solid ${rgba(nm > 0.5 ? C.green : C.violet, 0.45)}`, borderTop: `5px solid ${nm > 0.5 ? C.green : C.violet}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
          {line(0, <>{paintRust('fn ')}<span style={{display: 'inline-block', width: 3 * cw * nm, overflow: 'hidden', verticalAlign: 'top', color: C.blue, opacity: nm}}>no_</span><span style={{color: C.blue}}>dangle</span>{paintRust('() -> ')}{amp(a1)}{paintRust('String {')}</>)}
          {line(1, paintRust('    let s = String::from("hello");'))}
          {line(2, <>{'    '}{amp(a2)}{paintRust('s')}</>)}
          {line(3, paintRust('}'))}
        </div>
      ) : null}
      {card > 0 ? (
        <div style={{opacity: card}}>
          <div style={{position: 'absolute', left: MSX, top: FY, width: FW, height: FH, boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${rgba(C.blue, 0.6)}`, background: rgba(C.panel, 0.6)}}>
            <Lab x={22} y={14} s={28} mono c={C.text}><span style={{color: C.violet}}>fn</span> <span style={{color: C.blue}}>main</span></Lab>
          </div>
          <div style={{position: 'absolute', left: FX, top: FY, width: FW, height: FH, boxSizing: 'border-box', borderRadius: 18, border: `3px dashed ${rgba(C.slate, 0.7)}`}}>
            <Lab x={22} y={14} s={28} mono c={C.text}><span style={{color: C.violet}}>fn</span> <span style={{color: C.blue}}>{nm > 0.5 ? 'no_dangle' : 'dangle'}</span></Lab>
          </div>
          <Entry x={ex} y={FY + 92} w={240} rowH={44} s={24} name="s" kind="str" />
          <Heap x={ex} y={FY + 238} cw={46} h={42} s={26} idx={false} />
        </div>
      ) : null}
      {S.on('29.04s') ? <Lab x={100} y={930} s={36} wt={800} c={C.green} o={S.ease('29.04s', 12)}>ownership moves out: nothing freed, nothing dangles</Lab> : null}
    </>
  );
};
