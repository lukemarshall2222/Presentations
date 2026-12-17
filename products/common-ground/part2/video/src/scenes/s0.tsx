// Scenes for section 0: Cold open (S0-1 One semicolon, S0-2 Title and road map)
import React from 'react';
import {C, FONT, MONO, H, Svg, useS, rgba, In} from '../kit';
import {RustCard, rustGeom} from '../rustkit';
import {Illus} from '../fx';
import {Lock, Boat, Msg, Note, Lab, lerp, clamp01, txt, usePulse, WATER, WALL} from '../motifs';
import {R, monoStack} from '../palette';

export const PLUS_ONE = `fn main() {
    let x = plus_one(5);

    println!("The value of x is: {x}");
}

fn plus_one(x: i32) -> i32 {
    x + 1;
}`;

export const E0308_PLUS = `error[E0308]: mismatched types
 --> src/main.rs:7:24
7 | fn plus_one(x: i32) -> i32 {
  |    --------            ^^^ expected \`i32\`, found \`()\`
  |    |
  |    implicitly returns \`()\` as its body has no tail or \`return\` expression
8 |     x + 1;
  |          - help: remove this semicolon`;

/** A glyph laid over a RustCard column, recoloured (e.g. the `;` turned red). Child of the card. */
export const Over: React.FC<{line: number; col: number; t: string; s: number; c: string; o?: number; glow?: number; title?: boolean}> = ({line, col, t, s, c, o = 1, glow = 0}) => (
  <div style={{position: 'absolute', left: 32 + col * s * 0.6 - 3, top: 22 + line * s * 1.5, height: s * 1.5, lineHeight: `${s * 1.5}px`, padding: '0 3px', fontFamily: monoStack(MONO), fontSize: s, fontWeight: 700, whiteSpace: 'pre', color: c, opacity: o,
    background: R.code, borderRadius: 4, boxShadow: glow > 0 ? `0 0 ${24 * glow}px ${rgba(c, 0.9 * glow)}` : undefined, transform: glow > 0 ? `scale(${1 + 0.35 * glow})` : undefined}}>{t}</div>
);

// ---------------------------------------------------------------- S0-1 One semicolon
export const F01: React.FC = () => {
  const S = useS();
  const X = 100, Y = 270, s = 32;
  const shrink = S.ease('12.60s', 22);
  const kC = lerp(1, 0.72, shrink);
  // the lock, right
  const LX = 1080, LY = 430, LW = 640, LH = 190;
  const lp = S.ease('1.12s', 34);
  const boatIn = S.ease('8.00s', 30);
  const plank = S.ease('10.72s', 16);
  const empty = S.ease('20.32s', 30);
  const kL = lerp(1, 0.72, shrink);
  const semiGlow = usePulse('24.96s', 40);
  return (<>
    <H at="0.64s" color={C.red}>One semicolon</H>
    <div style={{position: 'absolute', inset: 0, transform: `scale(${kC})`, transformOrigin: `${X}px 250px`}}>
      <RustCard x={X} y={Y} s={s} at="0.64s" code={PLUS_ONE} hl={[
        {line: 6, at: '3.68s', from: 12, to: 18, color: C.teal},
        {line: 6, at: '5.04s', from: 20, to: 26, color: C.teal},
        {line: 7, at: '8.00s', color: C.gold},
      ]}>
        {S.on('10.72s') ? <Over line={7} col={9} t=";" s={s} c={C.red} o={S.lin('10.72s', 8)} glow={semiGlow} /> : null}
      </RustCard>
    </div>
    <div style={{position: 'absolute', inset: 0, transform: `scale(${kL}) translateY(${-60 * shrink}px)`, transformOrigin: '1800px 330px'}}>
      <Svg>
        <Lock x={LX} y={LY} w={LW} h={LH} p={lp} inLabel="x: i32" outLabel="-> i32" plank={plank} />
        <Boat x={lerp(LX - 60, LX + LW / 2 - 10, boatIn)} y={LY + LH / 2} val="x + 1" o={boatIn > 0 ? clamp01(boatIn * 3) * (1 - 0.45 * empty) : 0} />
        <Boat x={lerp(LX + LW + 40, LX + LW + 150, empty)} y={LY + LH / 2} val={null} o={clamp01(empty * 3)} />
      </Svg>
      <Illus x={LX - 20} y={LY + LH + 40} at="1.12s" d={20} />
    </div>
    <Msg text={E0308_PLUS} x={100} y={612} s={26} at="12.60s" lineAt={[
      '13.60s', '13.60s', '13.60s',
      {at: '16.64s', split: {col: 47, at: '20.32s'}},
      '20.32s', '20.32s', '21.80s', {at: '21.80s', glow: {from: 13, to: 42, at: '21.80s', c: C.green}},
    ]} />
    <Note at="26.72s" x={1420} y={700} w={400} c={C.gold} s={34}>why would one semicolon matter?</Note>
  </>);
};

// ---------------------------------------------------------------- S0-2 Title and road map
export const MAP_Y = 690;
export const MAP_X = [420, 780, 1140, 1500];
/** A small lock symbol on the map (from above): chamber with two chevron gate pairs. */
export const MapLock: React.FC<{x: number; y: number; o?: number; lit?: number; open?: number}> = ({x, y, o = 1, lit = 0, open = 0}) => {
  const w = 130, h = 56;
  const chev = (gx: number, op = 0) => <path d={`M${gx},${y - h / 2} L${gx - 14 * (1 - op)},${y} L${gx},${y + h / 2}`} fill="none" stroke="#d8dbe2" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={1 - 0.7 * op} />;
  return (
    <g opacity={o}>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} fill={lit ? '#3a6782' : WATER} stroke={WALL} strokeWidth={8} />
      {lit ? <rect x={x - w / 2 - 6} y={y - h / 2 - 6} width={w + 12} height={h + 12} rx={8} fill="none" stroke={rgba(C.gold, lit)} strokeWidth={3} /> : null}
      {chev(x - w / 2 + 16)}{chev(x + w / 2 - 16, open)}
    </g>
  );
};

export const F02: React.FC = () => {
  const S = useS();
  const words: [string, string][] = [['The', '0.00s'], ['Last', '0.24s'], ['Line', '0.56s'], ['Returns', '0.88s']];
  const line = S.ease('6.24s', 30);
  const stops: {at: string; name: string; sub: string; mono?: boolean}[] = [
    {at: '7.20s', name: 'functions', sub: 'fn · parameters', mono: true},
    {at: '12.24s', name: 'expressions', sub: 'blocks · returns'},
    {at: '16.96s', name: 'if', sub: 'conditions · values'},
    {at: '20.96s', name: 'loops', sub: 'loop · while · for', mono: true},
  ];
  const boat = S.ease('22.32s', 16);
  return (<>
    <div style={{position: 'absolute', left: 0, right: 0, top: 210, textAlign: 'center'}}>
      <div style={{...txt(112, 800, C.text), display: 'inline-flex', gap: 34}}>
        {words.map(([w, k], i) => {
          const p = S.sp(k, 0);
          return <span key={i} style={{opacity: S.on(k) ? Math.min(1, p * 1.6) : 0, display: 'inline-block', transform: `translateY(${(1 - p) * 30}px)`, color: i === 3 ? C.green : C.text}}>{w}</span>;
        })}
      </div>
    </div>
    <Lab at="2.08s" x={0} y={370} w={1920} s={44} c={C.dim} wt={600} center>Functions, expressions and control flow in Rust</Lab>
    <Svg>
      {line > 0 ? <>
        <line x1={160} y1={MAP_Y} x2={160 + 1600 * line} y2={MAP_Y} stroke={WATER} strokeWidth={30} strokeLinecap="round" />
        <line x1={160} y1={MAP_Y - 22} x2={160 + 1600 * line} y2={MAP_Y - 22} stroke={rgba(C.slate, 0.5)} strokeWidth={3} strokeDasharray="14 10" />
        {MAP_X.map((x, i) => <MapLock key={i} x={x} y={MAP_Y} o={clamp01((line * 1600 + 160 - x + 60) / 60)} />)}
      </> : null}
      <Boat x={lerp(150, 230, boat)} y={MAP_Y} bare o={boat} k={0.7} />
    </Svg>
    {stops.map((st, i) => (
      <In key={i} at={st.at} x={MAP_X[i] - 170} y={MAP_Y - 120} w={340} from="up">
        <div style={{...txt(38, 800, C.text), textAlign: 'center'}}>{st.name === 'if' ? <span style={{fontFamily: monoStack(MONO), color: C.violet}}>if</span> : st.name}</div>
      </In>
    ))}
    {stops.map((st, i) => (
      <In key={'s' + i} at={st.at} d={4} x={MAP_X[i] - 170} y={MAP_Y + 50} w={340} from="up">
        <div style={{...txt(28, 600, st.mono ? C.violet : C.dim, !!st.mono), textAlign: 'center'}}>{st.sub}</div>
      </In>
    ))}
    {line > 0 ? <Illus x={160} y={MAP_Y + 140} at="6.24s" /> : null}
  </>);
};
