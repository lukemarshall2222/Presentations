// Scenes for section 1: From loose numbers to a struct (S1-1, S1-2, S1-3)
import React from 'react';
import {cylinder} from '@remotion/effects/cylinder';
import {C, FONT, H, rgba, Svg, Arrow} from '../kit';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {Fx, Illus} from '../fx';
import {useP, lerp, clamp01, Lab, Cap, Tick, Mark, MS, U, Rect} from '../motifs';

// ---------------------------------------------------------------- S1-1 Loose variables
const SIG = `fn area(width: u32, height: u32) -> u32 {
    width * height
}`;
const CALLS = `area(width1, height1)   // one rectangle
area(width1, height2)   // a side from each of two: still compiles`;
export const F03: React.FC = () => {
  const {S, e} = useP();
  const X = 100, Y = 250, s = 34;
  const g = rustGeom(X, Y, s);
  const apart = e('6.24s', 14);
  const gc = rustGeom(X, 580, 30);
  // the two rectangles (illustration), then an edge lifted from each and joined into a third
  const R1 = {x: 1200, y: 262, w: 30, h: 50};
  const R2 = {x: 1440, y: 300, w: 60, h: 20};
  const T = {x: 1520, y: 616};
  const lift1 = e('15.36s', 12), lift2 = e('16.88s', 12), join = e('18.24s', 24);
  const e1 = {x1: lerp(R1.x, T.x, join), y: lerp(R1.y - 30 * lift1, T.y, join)};
  const e2 = {x: lerp(R2.x + R2.w * U + 30 * lift2, T.x + R1.w * U, join), y1: lerp(R2.y, T.y, join)};
  const shown = e('14.88s', 16);
  return (
    <>
      <H at="0.64s" color={C.blue}>Loose variables</H>
      <RustCard x={X} y={Y} s={s} at="0.64s" code={SIG} hl={[{line: 0, at: '2.96s', from: 3, to: 7, color: C.blue}, {line: 0, at: '4.32s', from: 8, to: 18}, {line: 0, at: '5.04s', from: 20, to: 31}]} />
      <div style={{position: 'absolute', left: -8 * apart, top: 0}}><Mark g={g} line={0} from={8} to={18} at="6.24s" c={C.gold} fill={0} /></div>
      <div style={{position: 'absolute', left: 8 * apart, top: 0}}><Mark g={g} line={0} from={20} to={31} at="6.24s" c={C.gold} fill={0} /></div>
      <Cap at="12.16s" x={X} y={470} s={36} c={C.text}>two parameters, related only by their names</Cap>
      {/* the two rectangles */}
      <Svg>
        {shown > 0 ? <g opacity={shown}>
          <rect x={R1.x} y={R1.y} width={R1.w * U} height={R1.h * U} fill={rgba(C.teal, 0.1)} stroke={C.teal} strokeWidth={4} />
          <text x={R1.x + R1.w * U / 2} y={R1.y + R1.h * U / 2 + 20} textAnchor="middle" fill={C.teal} fontFamily={FONT} fontSize={56} fontWeight={800}>1</text>
          <rect x={R2.x} y={R2.y} width={R2.w * U} height={R2.h * U} fill={rgba(C.violet, 0.1)} stroke={C.violet} strokeWidth={4} />
          <text x={R2.x + R2.w * U / 2} y={R2.y + R2.h * U / 2 + 20} textAnchor="middle" fill={C.violet} fontFamily={FONT} fontSize={56} fontWeight={800}>2</text>
        </g> : null}
        {/* the mismatched third, completed once the two edges meet */}
        {join > 0.9 ? <rect x={T.x} y={T.y} width={R1.w * U} height={R2.h * U} fill={rgba(C.red, 0.08)} stroke={C.red} strokeWidth={3} strokeDasharray="10 8" opacity={(join - 0.9) * 10} /> : null}
        {lift1 > 0 ? <line x1={e1.x1} y1={e1.y} x2={e1.x1 + R1.w * U} y2={e1.y} stroke={C.gold} strokeWidth={8} strokeLinecap="round" /> : null}
        {lift2 > 0 ? <line x1={e2.x} y1={e2.y1} x2={e2.x} y2={e2.y1 + R2.h * U} stroke={C.gold} strokeWidth={8} strokeLinecap="round" /> : null}
      </Svg>
      {shown > 0 ? <Illus x={1660} y={560} /> : null}
      <Cap at="18.24s" x={T.x} y={T.y + R2.h * U + 18} s={28} c={C.red} wt={700}>matches neither</Cap>
      <RustCard x={X} y={580} s={30} at="14.88s" code={CALLS} lineAt={['14.88s', '17.40s']} />
      <Tick x={1326} y={gc.lineTop(1) - 4} at="18.24s" cross s={52} />
      <Cap at="18.24s" x={X} y={760} s={36} c={C.red} wt={700}>accepted, and wrong</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S1-2 A tuple
const TUPLE = `fn main() {
    let rect1 = (30, 50);

    println!(
        "The area of the rectangle is {} square pixels.",
        area(rect1)
    );
}

fn area(dimensions: (u32, u32)) -> u32 {
    dimensions.0 * dimensions.1
}`;
const DR = 120;                       // drum radius
const DW = Math.round(2 * Math.PI * DR); // the strip wrapped round it
const DH = 150;
/** The pair as a flat strip: 30 at the middle, 50 at the wrap; the strip has no first end. */
const Strip: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #3a3326, #2c2820 50%, #231f19)', borderTop: `4px solid ${C.gold}`, borderBottom: `4px solid ${C.gold}`, boxSizing: 'border-box'}}>
    {[[0.5, '30'], [0, '50'], [1, '50']].map(([f, t], k) => (
      <div key={k} style={{position: 'absolute', left: (f as number) * DW - 60, width: 120, top: 0, height: DH, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MS, fontSize: 68, fontWeight: 700, color: C.gold}}>{t}</div>
    ))}
    {[0.25, 0.75].map((f, k) => <div key={k} style={{position: 'absolute', left: f * DW - 20, width: 40, top: 0, height: DH, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MS, fontSize: 60, color: rgba(C.gold, 0.6)}}>,</div>)}
  </div>
);
/** The drum when it is not turning: the front face, shaded at its sides like the effect draws it. */
const DrumStill: React.FC<{t: string; o?: number}> = ({t, o = 1}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 2 * DR, height: DH, opacity: o, background: 'linear-gradient(180deg, #3a3326, #2c2820 50%, #231f19)', borderTop: `4px solid ${C.gold}`, borderBottom: `4px solid ${C.gold}`, boxSizing: 'border-box', overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(0,0,0,0.5), rgba(0,0,0,0) 30%, rgba(0,0,0,0) 70%, rgba(0,0,0,0.5))'}} />
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MS, fontSize: 68, fontWeight: 700, color: C.gold}}>{t}</div>
  </div>
);
export const F04: React.FC = () => {
  const {S, e, l} = useP();
  const X = 90, Y = 240, s = 30;
  const g = rustGeom(X, Y, s);
  const DCX = 1530, DCY = g.lineY(9);
  // the two bars (callback): in on "thirty" / "fifty.", slid together into the pair
  const b30 = e('5.32s', 12), b50 = e('6.04s', 12), merge = e('6.04s', 16, 10);
  const pairO = merge * (1 - e('14.88s', 14));
  const travel = e('10.40s', 26);
  const pairY = lerp(g.lineY(1), g.lineY(9), travel);
  const drumIn = e('14.88s', 14);
  const spinW = S.at('19.52s'), spinE = S.at('21.52s');
  const spinning = S.f >= spinW && S.f < spinE;
  const spin = clamp01((S.f - spinW) / (spinE - spinW));
  const ease = 0.5 - 0.5 * Math.cos(Math.PI * spin);
  const after = S.f >= spinE;
  return (
    <>
      <H at="1.04s" color={C.gold}>A tuple</H>
      <RustCard x={X} y={Y} s={s} at="1.04s" code={TUPLE} hl={[{line: 1, at: '3.44s', from: 4, to: 21}]} />
      <Mark g={g} line={5} from={8} to={19} at="8.40s" c={C.green} />
      <Mark g={g} line={9} from={8} to={30} at="8.40s" c={C.green} />
      <Mark g={g} line={10} from={4} to={31} at="15.84s" c={C.gold} />
      {/* bars → pair */}
      <Svg>
        {b30 > 0 && merge < 1 ? <rect x={lerp(1260, 1395, merge)} y={g.lineY(1) - 50 + 40 * merge} width={lerp(30 * U, 60, merge)} height={18} rx={9} fill={C.gold} opacity={b30 * (1 - merge)} /> : null}
        {b50 > 0 && merge < 1 ? <rect x={lerp(1260, 1555, merge)} y={g.lineY(1) + 24 - 34 * merge} width={lerp(50 * U, 60, merge)} height={18} rx={9} fill={C.gold} opacity={b50 * (1 - merge)} /> : null}
      </Svg>
      {pairO > 0 ? (
        <div style={{position: 'absolute', left: DCX - 150, top: pairY - 46, width: 300, height: 92, borderRadius: 46, border: `3px solid ${rgba(C.gold, 0.8)}`, background: rgba(C.gold, 0.1), boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: MS, fontSize: 56, fontWeight: 700, color: C.gold, opacity: pairO, transform: `scale(${0.85 + 0.15 * merge})`}}>(30, 50)</div>
      ) : null}
      {S.on('10.40s') && travel < 1 ? <Svg><Arrow x1={DCX} y1={g.lineY(1) + 56} x2={DCX} y2={g.lineY(9) - 56} at="10.40s" color={rgba(C.gold, 0.5)} w={3} dash out="12.80s" /></Svg> : null}
      {/* the drum */}
      {drumIn > 0 && !spinning ? (
        <div style={{position: 'absolute', left: DCX - DR, top: DCY - DH / 2, transform: `scaleX(${0.6 + 0.4 * drumIn})`}}>
          <DrumStill t={after ? '50' : '30'} o={drumIn} />
        </div>
      ) : null}
      {spinning ? (
        <Fx x={DCX - DW / 2} y={DCY - DH / 2} w={DW} h={DH} effects={[cylinder({radius: DR, rotation: ease * 540, render: 'front', shading: 0.5})]}>
          <Strip />
        </Fx>
      ) : null}
      <Cap at="21.52s" x={DCX - DR - 40} y={DCY + DH / 2 + 22} s={30} c={C.dim}><span style={{fontFamily: MS}}>.0 : the width?</span></Cap>
      <Cap at="21.52s" x={DCX - DR - 40} y={DCY + DH / 2 + 64} s={30} c={C.dim}><span style={{fontFamily: MS}}>.1 : the height?</span></Cap>
      {drumIn > 0 ? <Illus x={DCX + DR + 20} y={DCY - 14} at="14.88s" /> : null}
      {/* two drawings, same area */}
      <Svg>
        {S.on('27.08s') ? <Rect x={1270} y={250} w={30} h={50} p={e('27.08s', 22)} labels={0} /> : null}
        {S.on('29.08s') ? <Rect x={1510} y={310} w={50} h={30} c={C.red} p={e('29.08s', 22)} labels={0} /> : null}
      </Svg>
      <Cap at="27.08s" x={1270} y={560} s={26} c={C.teal}><span style={{fontFamily: MS}}>30 × 50</span></Cap>
      <Cap at="29.08s" x={1580} y={500} s={26} c={C.red}><span style={{fontFamily: MS}}>50 × 30</span></Cap>
      <Cap at="8.40s" x={X} y={848} s={34} c={C.green}>one argument now</Cap>
      <Cap at="24.04s" x={X} y={910} s={34} c={C.text}>for the area it doesn't matter; to draw the rectangle, it would</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S1-3 A struct
const STRUCT = `struct Rectangle {
    width: u32,
    height: u32,
}`;
const STRUCT_PROG = `struct Rectangle {
    width: u32,
    height: u32,
}

fn main() {
    let rect1 = Rectangle {
        width: 30,
        height: 50,
    };

    println!(
        "The area of the rectangle is {} square pixels.",
        area(&rect1)
    );
}

fn area(rectangle: &Rectangle) -> u32 {
    rectangle.width * rectangle.height
}`;
export const F05: React.FC = () => {
  const {S, e, l, pulse} = useP();
  const ph1 = 1 - l('11.68s', 10);
  const s1 = 40, X1 = 100, Y1 = 260;
  const g1 = rustGeom(X1, Y1, s1);
  const X = 90, Y = 112, s = 26;
  const g = rustGeom(X, Y, s);
  // panels on the right
  const MP = {x: 1110, y: 130, w: 400, h: 450}, AP = {x: 1540, y: 130, w: 290, h: 450};
  const RX = 1150, RY = 246;
  const panels = e('11.68s', 14);
  const win = e('15.84s', 14);
  const ghost = S.on('18.32s') ? Math.sin(Math.PI * clamp01((S.f - S.at('18.32s')) / 22)) : 0;
  const owns = pulse('20.80s', 24);
  const c30 = e('27.04s', 20), c50 = e('28.88s', 20);
  const W = {x: AP.x + 45, y: AP.y + 90, w: 200, h: 150};
  return (
    <>
      {/* phase 1: the struct, large, and the rectangle it names */}
      {ph1 > 0 ? <div style={{position: 'absolute', inset: 0, opacity: ph1}}>
        <H at="1.36s" color={C.teal}>A struct</H>
        <RustCard x={X1} y={Y1} s={s1} at="1.36s" code={STRUCT} lineAt={[undefined, '4.96s', '5.60s', undefined]} />
        <Mark g={g1} line={1} from={11} to={14} at="6.64s" c={C.teal} />
        <Mark g={g1} line={2} from={12} to={15} at="6.64s" c={C.teal} />
        <Svg>{S.on('8.64s') ? <Rect x={880} y={330} p={e('8.64s', 22)} labels={e('10.64s', 12)} /> : null}</Svg>
        {S.on('8.64s') ? <Lab x={880} y={232} s={34} c={C.teal} mono wt={700} o={e('8.64s', 14)}>Rectangle</Lab> : null}
        {S.on('8.64s') ? <Illus x={1200} y={600} /> : null}
        <Cap at="10.64s" x={X1} y={720} s={40} c={C.text}>one name for the whole, one for each side</Cap>
      </div> : null}
      {/* phase 2: the whole program, borrowed by area */}
      <RustCard x={X} y={Y} s={s} at="11.68s" code={STRUCT_PROG} />
      <Mark g={g} line={17} from={19} to={29} at="13.04s" c={C.blue} />
      <Mark g={g} line={13} from={13} to={19} at="15.84s" c={C.blue} />
      {panels > 0 ? <>
        {[[MP, 'main'], [AP, 'area']].map(([p, t]: any, k) => (
          <div key={k} style={{position: 'absolute', left: p.x, top: p.y, width: p.w, height: p.h, borderRadius: 18, border: `2px solid ${k === 0 ? rgba(C.text, 0.3 + 0.6 * owns) : rgba(C.slate, 0.4)}`,
            boxShadow: k === 0 && owns > 0 ? `0 0 ${24 * owns}px ${rgba(C.text, 0.35 * owns)}` : undefined, background: rgba(C.panel, 0.6), opacity: panels, boxSizing: 'border-box'}}>
            <div style={{position: 'absolute', left: 18, top: 12, fontFamily: MS, fontSize: 28, fontWeight: 700, color: k === 0 ? C.text : C.blue}}>{t}</div>
          </div>
        ))}
        <Svg>
          <g opacity={panels}><Rect x={RX} y={RY} labels={1} /></g>
          {ghost > 0 ? <rect x={RX + 150 * ghost} y={RY} width={30 * U} height={50 * U} fill="none" stroke={rgba(C.teal, 0.7)} strokeWidth={3} strokeDasharray="10 8" opacity={ghost} /> : null}
          {win > 0 ? <g opacity={win}>
            <line x1={W.x} y1={W.y + 20} x2={RX + 30 * U} y2={RY} stroke={rgba(C.blue, 0.55)} strokeWidth={3} strokeDasharray="8 8" />
            <line x1={W.x} y1={W.y + W.h - 20} x2={RX + 30 * U} y2={RY + 50 * U} stroke={rgba(C.blue, 0.55)} strokeWidth={3} strokeDasharray="8 8" />
            <rect x={W.x} y={W.y} width={W.w} height={W.h} rx={10} fill={rgba(C.blue, 0.1)} stroke={C.blue} strokeWidth={5} />
            <line x1={W.x + W.w / 2} y1={W.y} x2={W.x + W.w / 2} y2={W.y + W.h} stroke={rgba(C.blue, 0.6)} strokeWidth={3} />
            <text x={W.x + W.w / 2} y={W.y + W.h + 36} textAnchor="middle" fill={C.blue} fontFamily={MS} fontSize={26} fontWeight={700}>&amp;rect1</text>
          </g> : null}
        </Svg>
      </> : null}
      {/* the numbers copied through the window */}
      {c30 > 0 ? <Lab x={lerp(RX + 50, AP.x + 50, c30)} y={lerp(RY - 46, AP.y + 360, c30)} s={36} c={C.gold} mono wt={700}>30</Lab> : null}
      {c50 > 0 ? <Lab x={lerp(RX + 200, AP.x + 170, c50)} y={lerp(RY + 130, AP.y + 360, c50)} s={36} c={C.gold} mono wt={700}>50</Lab> : null}
      {c50 > 0.9 ? <Lab x={AP.x + 112} y={AP.y + 362} s={32} c={C.dim} mono>×</Lab> : null}
      {panels > 0 ? <Illus x={MP.x} y={MP.y + MP.h + 14} /> : null}
      <Cap at="20.80s" x={MP.x + 180} y={MP.y + MP.h + 10} s={32} c={C.blue}>borrowed: main keeps rect1</Cap>
      <TerminalCard x={1110} y={660} s={28} at="34.32s" title="output (wrapped)" lines={['The area of the rectangle is', '1500 square pixels.']} />
      <Cap at="37.04s" x={1110} y={900} s={38} c={C.green} wt={700}>the code says what it means</Cap>
    </>
  );
};
