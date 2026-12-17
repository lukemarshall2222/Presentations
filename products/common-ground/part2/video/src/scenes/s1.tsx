// Scenes for section 1: Functions and expressions (S1-1 … S1-9)
import React from 'react';
import {linearProgressiveBlur} from '@remotion/effects/linear-progressive-blur';
import {C, FONT, MONO, H, Svg, useS, rgba, In, Ring} from '../kit';
import {RustCard, TerminalCard, rustGeom, termGeom, paintRust} from '../rustkit';
import {Fx, Illus} from '../fx';
import {Lock, Boat, Gate, Msg, Note, Lab, Mark, QCard, ErrLine, lerp, clamp01, txt, usePulse, mix, WATER, WATER_LIT, WALL, interpolate, CL} from '../motifs';
import {Over, PLUS_ONE} from './s0';
import {R, monoStack} from '../palette';

/** One line of Rust, coloured by the kit's painter, as an inline block. */
export const RL: React.FC<{t: string; s?: number; style?: React.CSSProperties}> = ({t, s = 32, style}) => (
  <div style={{fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', lineHeight: 1.3, color: R.ident, ...style}}>{paintRust(t)}</div>
);

// ---------------------------------------------------------------- S1-1 Functions
export const F03: React.FC = () => {
  const S = useS();
  const X = 330, Y = 270, s = 32, g = rustGeom(X, Y, s);
  const code = `fn main() {
    println!("Hello, world!");

    another_function();
}

fn another_function() {
    println!("Another function.");
}`;
  const flag = S.sp('8.48s');
  const post = S.sp('17.28s');
  const chan = S.ease('19.60s', 24);
  const armTxt = S.ease('22.80s', 12);
  const y3 = g.lineY(3), y6 = g.lineY(6);
  // the boat runs down the channel and back up while `Another function.` prints
  const run = S.on('30.40s') ? clamp01((S.f - S.at('30.40s')) / 26) : 0;
  const by = run < 0.5 ? lerp(y3, y6, run * 2) : lerp(y6, y3, (run - 0.5) * 2);
  const us = usePulse('14.40s', 30);
  return (<>
    <H at="1.36s" color={C.blue}>Functions</H>
    <RustCard x={X} y={Y} s={s} at="1.36s" code={code} hl={[
      {line: 0, at: '1.36s', from: 0, to: 2, color: C.violet},
      {line: 0, at: '2.64s', from: 3, to: 7, color: C.blue},
      {line: 0, at: '3.36s', from: 7, to: 9, color: C.gold},
      {line: 0, at: '5.52s', from: 10, to: 11, color: C.gold},
      {line: 4, at: '5.52s', from: 0, to: 1, color: C.gold},
      {line: 6, at: '12.08s', from: 3, to: 19, color: C.gold},
    ]}>
      {S.on('14.40s') ? <Over line={6} col={10} t="_" s={s} c={C.gold} glow={us} /> : null}
    </RustCard>
    <Svg>
      {/* start flag beside line 1 */}
      {S.on('8.48s') ? <g opacity={Math.min(1, flag * 1.6)} transform={`translate(${X - 44},${g.lineY(0) + 20}) scale(${flag})`}>
        <line x1={0} y1={0} x2={0} y2={-52} stroke={C.text} strokeWidth={4} strokeLinecap="round" />
        <path d="M0,-52 L30,-42 L0,-32 Z" fill={C.green} />
      </g> : null}
      {/* the gold channel down the gutter */}
      {chan > 0 ? <line x1={300} y1={y3} x2={300} y2={lerp(y3, y6, chan)} stroke={rgba(C.gold, 0.85)} strokeWidth={16} strokeLinecap="round" /> : null}
      {chan > 0 ? <circle cx={300} cy={y6} r={10} fill={C.gold} opacity={chan} /> : null}
      {/* the signpost */}
      {S.on('17.28s') ? <g opacity={Math.min(1, post * 1.6)} transform={`translate(0,${(1 - post) * 20})`}>
        <line x1={172} y1={y3 + 24} x2={172} y2={y3 + 70} stroke={WALL} strokeWidth={8} strokeLinecap="round" />
        <rect x={60} y={y3 - 24} width={224} height={48} rx={8} fill={rgba(C.blue, 0.22)} stroke={C.blue} strokeWidth={3} />
        <path d={`M150,${y3 + 24} L194,${y3 + 24} L172,${y3 + 44} Z`} fill={C.blue} />
        <text x={172} y={y3 + 8} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={700} fill={C.blue} opacity={armTxt}>another_function</text>
      </g> : null}
      {run > 0 && run < 1 ? <Boat x={300} y={by} bare k={0.42} a={run < 0.5 ? 90 : -90} /> : null}
    </Svg>
    <Note at="12.08s" x={1110} y={290} w={700} c={C.gold} s={34}>
      <div style={{...txt(38, 700, C.gold, true)}}>snake_case</div>
      <In at="14.40s" x={0} y={0} style={{position: 'relative'}}><div style={{...txt(30, 500, C.text), whiteSpace: 'normal'}}>lower case, words joined by underscores</div></In>
    </Note>
    <Lab at="25.60s" x={1110} y={480} w={700} s={32} c={C.dim} it wrap>defined after main, and main can still call it</Lab>
    <TerminalCard x={1110} y={600} w={640} s={28} at="27.60s" lines={[{t: 'Hello, world!', at: '28.88s'}, {t: 'Another function.', at: '30.40s'}]} />
  </>);
};

// ---------------------------------------------------------------- S1-2 Parameters
export const F04: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 30, g = rustGeom(X, Y, s);
  const code = `fn main() {
    print_labeled_measurement(5, 'h');
}

fn print_labeled_measurement(value: i32, unit_label: char) {
    println!("The measurement is: {value}{unit_label}");
}`;
  const cardBot = Y + 44 + 7 * s * 1.5;
  // berths and lock, lower right
  const B0 = 960, PL = 1110, LX = 1420, LW = 360, LY = 690, BH = 92, PIER = 20;
  const b1 = LY + BH / 2, b2 = LY + BH + PIER + BH / 2, LH = 2 * BH + PIER;
  const plates = S.ease('6.24s', 20);
  const bolt = S.sp('8.32s', 0, {damping: 10});
  const edge = usePulse('13.60s', 50);
  const lead = plates * (1 - S.lin('21.52s', 12));
  const five = S.ease('29.92s', 26), aitch = S.ease('31.12s', 26);
  const pv = usePulse('24.96s', 20), pu = usePulse('25.68s', 20);
  const tg = termGeom(100, 815, 28);
  const plate = (y: number, t: string, k: number) => (
    <g key={t} opacity={plates} transform={`translate(${(1 - plates) * -40},0)`}>
      <rect x={PL} y={y - 26} width={LX - PL - 24} height={52} rx={8} fill={rgba(C.teal, 0.16 + 0.25 * edge)} stroke={C.teal} strokeWidth={3} />
      <text x={PL + 18} y={y + 9} fontFamily={MONO} fontSize={26} fontWeight={700} fill={C.teal}>{t}</text>
      {S.on('8.32s') ? [[PL + 6, y - 20], [PL + 6, y + 20], [LX - 32, y - 20], [LX - 32, y + 20]].map(([bx, by], i) => <circle key={i} cx={bx} cy={by} r={4.5 * Math.min(1.3, bolt)} fill="#d8dbe2" />) : null}
      {edge > 0 ? <rect x={PL - 4} y={y - 30} width={LX - PL - 16} height={60} rx={10} fill="none" stroke={rgba(C.teal, edge)} strokeWidth={4} /> : null}
      {void k}
    </g>
  );
  return (<>
    <H at="0.96s" color={C.teal}>Parameters</H>
    <RustCard x={X} y={Y} s={s} at="0.96s" code={code} hl={[
      {line: 4, at: '2.80s', color: C.blue},
      {line: 4, at: '4.32s', from: 36, to: 39, color: C.teal},
      {line: 4, at: '4.32s', from: 53, to: 57, color: C.teal},
      {line: 4, at: '23.28s', from: 29, to: 34, color: C.teal},
      {line: 4, at: '23.28s', from: 41, to: 51, color: C.teal},
      {line: 1, at: '26.96s', from: 30, to: 31, color: C.gold},
      {line: 1, at: '26.96s', from: 33, to: 36, color: C.gold},
    ]}>
      {S.on('24.96s') ? <Over line={4} col={29} t="value" s={s} c={C.teal} glow={pv} o={pv > 0 ? 1 : 0} /> : null}
      {S.on('25.68s') ? <Over line={4} col={41} t="unit_label" s={s} c={C.teal} glow={pu} o={pu > 0 ? 1 : 0} /> : null}
    </RustCard>
    <Svg>
      {S.on('6.24s') ? <>
        {/* the berths leading to the in-gate, and the lock */}
        <rect x={B0} y={LY} width={LX - B0 + 40} height={BH} fill={WATER} opacity={plates} />
        <rect x={B0} y={LY + BH + PIER} width={LX - B0 + 40} height={BH} fill={WATER} opacity={plates} />
        <rect x={B0} y={LY + BH} width={LX - B0 - 6} height={PIER} fill={WALL} opacity={plates} />
        <line x1={B0} y1={LY} x2={LX} y2={LY} stroke={WALL} strokeWidth={10} opacity={plates} />
        <line x1={B0} y1={LY + LH} x2={LX} y2={LY + LH} stroke={WALL} strokeWidth={10} opacity={plates} />
        <g opacity={plates}><Lock x={LX} y={LY} w={LW} h={LH} tails={false} /></g>
        {plate(b1, 'value: i32', 0)}
        {plate(b2, 'unit_label: char', 1)}
        {lead > 0 ? <>
          <line x1={g.colX(34)} y1={cardBot + 4} x2={PL} y2={b1 - 26} stroke={rgba(C.teal, 0.7 * lead)} strokeWidth={3} strokeDasharray="8 8" />
          <line x1={g.colX(47)} y1={cardBot + 4} x2={PL + 30} y2={LY - 6} stroke={rgba(C.teal, 0.7 * lead)} strokeWidth={3} strokeDasharray="8 8" />
        </> : null}
      </> : null}
      <Boat x={lerp(820, 1030, five)} y={b1} val="5" o={clamp01(five * 3)} />
      <Boat x={lerp(820, 1030, aitch)} y={b2} val="'h'" o={clamp01(aitch * 3)} />
    </Svg>
    {S.on('6.24s') ? <Illus x={B0} y={LY + LH + 16} /> : null}
    <Lab at="19.00s" x={1300} y={300} w={520} s={30} c={C.text} wrap style={{lineHeight: 1.35}}>
      every parameter's type is written out · <span style={{color: C.dim}}>in return, types elsewhere can mostly be inferred</span>
    </Lab>
    <Lab at="23.28s" x={100} y={650} s={32} c={C.teal}>parameters: <span style={{color: C.text}}>the names in the definition</span></Lab>
    <Lab at="26.96s" x={100} y={712} s={32} c={C.gold}>arguments: <span style={{color: C.text}}>the values in a call</span></Lab>
    <TerminalCard x={100} y={815} s={28} w={620} at="35.28s" lines={[{t: 'The measurement is: 5h', at: '35.44s', d: 18}]}>
      {S.on('37.76s') ? <div style={{position: 'absolute', left: tg.colX(20) - 100 - 4, top: tg.lineTop(1) - 815, width: 2 * tg.cw + 8, height: tg.lh, borderRadius: 6, border: `2.5px solid ${C.gold}`, background: rgba(C.gold, 0.15), opacity: S.lin('37.76s', 8)}} /> : null}
    </TerminalCard>
  </>);
};

// ---------------------------------------------------------------- S1-3 Statements and expressions
export const F05: React.FC = () => {
  const S = useS();
  const SX = 100, SW = 800, EX = 980, EW = 840, TY = 260, TH = 560;
  const shut = S.ease('7.48s', 20);
  const strike = S.ease('8.48s', 14);
  const bright = S.ease('17.20s', 14);
  const thick = S.ease('33.92s', 14);
  const rows: {at: string; code?: string; dim?: string; deck?: string}[] = [
    {at: '18.16s', code: '6', deck: '6'},
    {at: '20.40s', code: '5 + 6', deck: '11'},
    {at: '22.08s', code: 'plus_one(5)', deck: '6'},
    {at: '23.20s', dim: 'a macro call'},
    {at: '24.40s', code: '{ let x = 3; x + 1 }', deck: '4'},
  ];
  const RY = TY + 170, RS = 74;
  const bob = S.on('29.20s') ? Math.sin(clamp01((S.f - S.at('29.20s')) / 30) * Math.PI * 2) * 5 : 0;
  const six = S.ease('29.20s', 14);
  return (<>
    <H at="0.88s" color={C.green}>Statements and expressions</H>
    {/* statement card */}
    <In at="3.92s" x={SX} y={TY} w={SW} h={TH} from="up">
      <div style={{position: 'absolute', inset: 0, borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.blue, 0.5)}`, borderTop: `6px solid ${C.blue}`}} />
      <div style={{position: 'absolute', left: 30, top: 22, ...txt(44, 800, C.blue)}}>statement</div>
      <div style={{position: 'absolute', left: 30, top: 84, ...txt(30, 500, C.text)}}>performs an action; gives no value</div>
      <In at="10.24s" x={30} y={400}><RL t="let y = 6;" s={36} /></In>
      <In at="14.16s" x={30} y={466}><RL t="fn main() { … }" s={36} /></In>
    </In>
    {/* expression card */}
    <In at="3.92s" d={4} x={EX} y={TY} w={EW} h={TH} from="up">
      <div style={{position: 'absolute', inset: 0, borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `${2 + 4 * thick}px solid ${rgba(C.green, 0.5 + 0.5 * thick)}`, borderTop: `6px solid ${C.green}`, opacity: 0.55 + 0.45 * bright}} />
      <div style={{position: 'absolute', left: 30, top: 22, ...txt(44, 800, C.green), opacity: 0.55 + 0.45 * bright}}>expression</div>
      <div style={{position: 'absolute', left: 30, top: 84, ...txt(30, 500, mix(C.dim, C.text, bright))}}>evaluates to a value</div>
      {rows.map((r, i) => (
        <In key={i} at={r.at} x={30} y={RY - TY + i * RS} from="left">
          {r.code ? <RL t={r.code} s={32} /> : <div style={{...txt(30, 500, C.dim), fontStyle: 'italic', lineHeight: 1.3}}>{r.dim}</div>}
        </In>
      ))}
    </In>
    <Svg>
      {/* a gate swinging shut inside the statement card: an action, nothing carried out */}
      {S.on('7.48s') ? <g opacity={S.lin('7.48s', 8)}>
        <rect x={SX + 40} y={TY + 160} width={300} height={130} fill={WATER} />
        <line x1={SX + 34} y1={TY + 160} x2={SX + 346} y2={TY + 160} stroke={WALL} strokeWidth={10} strokeLinecap="round" />
        <line x1={SX + 34} y1={TY + 290} x2={SX + 346} y2={TY + 290} stroke={WALL} strokeWidth={10} strokeLinecap="round" />
        <Gate gx={SX + 220} y0={TY + 160} y1={TY + 290} open={1 - shut} />
      </g> : null}
      {S.on('8.48s') ? <g opacity={S.lin('8.48s', 8)}>
        <Boat x={SX + 560} y={TY + 225} val={null} />
        <line x1={SX + 470} y1={TY + 262} x2={lerp(SX + 470, SX + 650, strike)} y2={lerp(TY + 262, TY + 188, strike)} stroke={C.red} strokeWidth={6} strokeLinecap="round" />
      </g> : null}
      {rows.map((r, i) => r.deck ? <Boat key={i} x={EX + 720} y={RY + i * RS + 22} val={r.deck} k={0.8} o={S.on(r.at, 6) ? S.lin(r.at, 10, 6) : 0} /> : null)}
    </Svg>
    {S.on('7.48s') ? <Illus x={SX + 40} y={TY + 306} /> : null}
    {/* they nest */}
    <In at="26.48s" x={300} y={850} w={560} h={130} from="up">
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, border: `4px solid ${C.blue}`, background: rgba(C.blue, 0.08)}} />
      <div style={{position: 'absolute', left: 40, top: 30}}><RL t="let y = 6;" s={56} /></div>
      {six > 0 ? <div style={{position: 'absolute', left: 40 + 8 * 56 * 0.6 - 10, top: 26 + bob, width: 56 * 0.6 + 20, height: 76, borderRadius: 12, border: `4px solid ${C.green}`, background: rgba(C.green, 0.12), opacity: six}} /> : null}
    </In>
    <Lab at="31.28s" x={920} y={888} s={34} c={C.text} it>a statement, with an expression inside it</Lab>
  </>);
};

// ---------------------------------------------------------------- S1-4 let has no value
const E_LET = `error: expected expression, found \`let\` statement
 --> src/main.rs:2:14
2 |     let x = (let y = 6);
  |              ^^^
  = note: only supported directly in conditions of \`if\` and \`while\` expressions`;

export const F06: React.FC = () => {
  const S = useS();
  const X = 100, Y = 300, s = 40, g = rustGeom(X, Y, s);
  const top = Y - 8;
  const x0 = g.colX(4.5), xm = g.colX(8.5), x1 = g.colX(13.5);
  const reach = S.ease('5.04s', 20), hook = S.ease('8.00s', 16), slack = S.ease('12.56s', 20);
  const ex = (reach < 1 ? lerp(x0, xm, reach) : lerp(xm, x1, hook)) + slack * 60;
  const ey = top - 26 * slack;
  const cx = (x0 + ex) / 2, cy = top - 80 + slack * 66;
  // C/Ruby card
  const CX = 100, CY = 730, ms = 56, cw = ms * 0.6, tx = CX + 40, ty = CY + 92;
  const pass = S.ease('27.92s', 30);
  const both = S.ease('32.36s', 12);
  const gl = S.ease('26.92s', 10);
  const RXc = 960, gateOpen = S.ease('34.72s', 22);
  return (<>
    <H at="0.48s" color={C.blue}>A statement has no value</H>
    <RustCard x={X} y={Y} s={s} at="4.56s" code="let x = (let y = 6);" hl={[{line: 0, at: '12.56s', from: 9, to: 12, color: C.red}]} />
    <Svg>
      {reach > 0 ? <g>
        <path d={`M${x0},${top} Q${cx},${cy} ${ex},${ey}`} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray={slack > 0 ? '10 8' : undefined} opacity={1 - 0.4 * slack} />
        <circle cx={x0} cy={top} r={6} fill={C.gold} />
        {hook > 0 ? <path d={`M${ex},${ey} v12 a10,10 0 0 1 -20,0`} fill="none" stroke={C.gold} strokeWidth={4} strokeLinecap="round" opacity={hook} /> : null}
      </g> : null}
    </Svg>
    <Msg text={E_LET} x={100} y={450} s={26} at="9.20s" lineAt={['10.44s', '10.44s', '10.44s', '12.56s', {at: '13.76s', glow: {from: 51, to: 67, at: '18.72s', c: C.blue, out: '20.48s'}, dimAt: '20.48s'}]} />
    {/* C, Ruby */}
    <In at="24.32s" x={CX} y={CY} w={780} h={250} from="up">
      <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: rgba(C.slate, 0.08), border: `2.5px solid ${rgba(C.slate, 0.55)}`}} />
      <div style={{position: 'absolute', left: 30, top: 16, ...txt(30, 700, C.dim)}}>C, Ruby</div>
    </In>
    {S.on('24.32s') ? <div style={{position: 'absolute', left: tx, top: ty - 30, opacity: S.lin('24.32s', 10), fontFamily: monoStack(MONO), fontSize: ms, whiteSpace: 'pre', color: C.text, lineHeight: 1.2}}>
      <span>x = </span><span style={{background: rgba(C.gold, 0.22 * gl), borderRadius: 8, boxShadow: gl ? `0 0 ${16 * gl}px ${rgba(C.gold, 0.5 * gl)}` : undefined}}>y = <span style={{color: C.gold}}>6</span></span>
    </div> : null}
    {pass > 0 && pass < 1 ? <div style={{position: 'absolute', left: lerp(tx + 8 * cw, tx, pass) - 4, top: ty + 54 + Math.sin(pass * Math.PI) * 40, ...txt(40, 800, C.gold, true)}}>6</div> : null}
    {both > 0 ? <>
      <div style={{position: 'absolute', left: tx - 4, top: ty + 54, opacity: both, ...txt(40, 800, C.gold, true)}}>6</div>
      <div style={{position: 'absolute', left: tx + 4 * cw - 4, top: ty + 54, opacity: both, ...txt(40, 800, C.gold, true)}}>6</div>
    </> : null}
    {/* Rust */}
    <In at="33.28s" x={RXc} y={CY} w={860} h={250} from="up">
      <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: rgba(C.blue, 0.08), border: `2.5px solid ${rgba(C.blue, 0.7)}`}} />
      <div style={{position: 'absolute', left: 30, top: 16, ...txt(30, 700, C.blue)}}>Rust</div>
      <div style={{position: 'absolute', left: 30, top: 70}}><RL t="let y = 6;" s={48} /></div>
      <In at="34.72s" x={30} y={170}><div style={{...txt(30, 600, C.text), fontStyle: 'italic'}}>a statement: there is nothing to bind</div></In>
    </In>
    {S.on('33.28s') ? <Svg>
      <g opacity={S.lin('33.28s', 10)}><Lock x={RXc + 460} y={CY + 50} w={280} h={90} outOpen={gateOpen} water={0.3} /></g>
    </Svg> : null}
  </>);
};

// ---------------------------------------------------------------- S1-5 Blocks are expressions
export const BLOCK = `let y = {
    let x = 3;
    x + 1
};

println!("The value of y is: {y}");`;
export const F07: React.FC = () => {
  const S = useS();
  const X = 100, Y = 280, s = 32, g = rustGeom(X, Y, s);
  const LX = 1060, LW = 480, LY = g.lineY(0), LH = g.lineY(3) - g.lineY(0);
  const lp = S.ease('3.52s', 28);
  const rise = S.ease('5.52s', 20);
  const boatIn = S.ease('7.84s', 18);
  const out = S.ease('14.48s', 40);
  const openG = S.ease('14.48s', 14);
  const bx = out > 0 ? lerp(LX + LW / 2, 1690, out) : LX + LW / 2;
  return (<>
    <H at="0.32s" color={C.green}>Blocks are expressions</H>
    <RustCard x={X} y={Y} s={s} at="0.32s" code={BLOCK} hl={[
      {line: 0, at: '2.12s', from: 8, to: 9, color: C.gold},
      {line: 3, at: '2.12s', from: 0, to: 2, color: C.gold},
      {line: 1, at: '5.52s', color: C.blue, out: '7.84s'},
      {line: 2, at: '7.84s', color: C.gold, out: '10.64s'},
      {line: 2, at: '10.64s', color: C.green},
    ]} />
    {S.on('10.64s') ? <Svg>
      <line x1={g.colX(9.4)} y1={g.lineY(2)} x2={872} y2={g.lineY(2)} stroke={rgba(C.green, 0.8)} strokeWidth={3} opacity={S.lin('10.64s', 10)} />
    </Svg> : null}
    <In at="10.64s" x={874} y={g.lineY(2) - 24} from="left">
      <div style={{padding: '4px 12px', borderRadius: 10, border: `2.5px solid ${C.green}`, background: rgba(C.green, 0.15), ...txt(28, 800, C.green, true)}}>no ;</div>
    </In>
    <Svg>
      <Lock x={LX} y={LY} w={LW} h={LH} p={lp} water={0.15 + 0.6 * rise} outOpen={openG} />
      {/* mooring post y */}
      {S.on('14.48s') ? <g opacity={S.lin('14.48s', 12)}>
        <circle cx={1790} cy={LY + LH / 2} r={16} fill={WALL} stroke="#d8dbe2" strokeWidth={3} />
        <text x={1790} y={LY + LH / 2 + 64} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={700} fill={C.text}>y</text>
      </g> : null}
      <Boat x={bx} y={LY + LH / 2} val={out > 0.35 ? '4' : 'x + 1'} o={clamp01(boatIn * 3)} />
    </Svg>
    {lp > 0 ? <Illus x={LX - 20} y={LY + LH + 26} /> : null}
    <TerminalCard x={1060} y={640} s={28} w={620} at="16.48s" lines={[{t: 'The value of y is: 4', at: '16.48s', d: 18}]} />
    <Lab at="20.40s" x={100} y={680} s={36} c={C.text} it>a block evaluates to its last expression</Lab>
  </>);
};

// ---------------------------------------------------------------- S1-6 Your turn: one more semicolon (pause)
export const F08: React.FC = () => {
  const S = useS();
  const QX = 100, QY = 240, QW = 1460, QH = 370;
  const code = `let y = {
    let x = 3;
    x + 1;
};
println!("{y}");`;
  const s = 32;
  const AX = 100, AY = 640, AW = 1720, AH = 360;
  const LX = 150, LY = AY + 120, LW = 400, LH = 130;
  const empty = S.ease('13.78s', 34);
  return (<>
    <QCard at="0.32s" x={QX} y={QY} w={QW} h={QH} label="Your turn" />
    <RustCard x={QX + 40} y={QY + 64} s={s} at="1.60s" code={code} hl={[{line: 2, at: '4.64s', from: 9, to: 10, color: C.red}]} dimLines={[{lines: [2], at: '18.26s'}]} />
    <Lab at="6.40s" x={QX + 640} y={QY + 90} s={44} c={C.text} wt={700}>What is <span style={{fontFamily: monoStack(MONO), color: C.text}}>y</span>?</Lab>
    <Lab at="7.92s" x={QX + 640} y={QY + 170} s={44} c={C.text} wt={700}>Does the print still work?</Lab>
    <Ring x={1760} y={190} />
    {/* answer */}
    <QCard at="12.98s" x={AX} y={AY} w={AW} h={AH} c={C.green} label="Answer" />
    {S.on('12.98s') ? <Svg>
      <g opacity={S.lin('12.98s', 10)}>
        <Lock x={LX + 40} y={LY} w={LW} h={LH} plank={1} water={0.45} />
        <Boat x={LX + 40 + LW / 2} y={LY + LH / 2} val="x + 1" o={1 - 0.5 * empty} k={0.85} />
        <Boat x={lerp(LX + LW + 100, LX + LW + 190, empty)} y={LY + LH / 2} val={null} o={clamp01(empty * 3)} k={0.85} />
      </g>
    </Svg> : null}
    {S.on('12.98s') ? <Illus x={LX + 30} y={LY + LH + 30} /> : null}
    <Lab at="13.78s" x={860} y={AY + 70} w={920} s={36} c={C.text} wrap>
      <span style={{fontFamily: monoStack(MONO), color: C.gold, fontWeight: 700}}>()</span>  <span style={{fontFamily: monoStack(MONO)}}>y</span> is the unit value: the block ends in a statement
    </Lab>
    <ErrLine at="22.74s" x={860} y={AY + 190} s={24} t={'error[E0277]: `()` doesn\'t implement `std::fmt::Display`'} />
    <Lab at="28.38s" x={860} y={AY + 270} s={28} c={C.dim} it>checked: the print line does not compile</Lab>
  </>);
};

// ---------------------------------------------------------------- S1-7 Return values
export const F09: React.FC = () => {
  const S = useS();
  const X = 100, Y = 260, s = 30;
  const code = `fn five() -> i32 {
    5
}

fn main() {
    let x = five();

    println!("The value of x is: {x}");
}`;
  const RX = 960;
  const FY = 770, FH = 100, L1 = 160, LW = 280;
  const fp = S.ease('19.20s', 24);
  const leave = S.ease('19.20s', 40, 14);
  const bw = S.ease('21.60s', 24);
  const ghost = S.ease('22.64s', 44);
  const bwDim = S.lin('25.52s', 14);
  const glow = S.ease('27.36s', 12);
  // the bywash: down from chamber 1, along, and back up past chamber 2
  const path = [[300, FY + FH], [300, 950], [830, 950], [830, FY + FH - 14]];
  const segs = [1, 2, 3].map(i => Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]));
  const tot = segs.reduce((a, b) => a + b, 0);
  const at = (u: number) => {
    let d = u * tot;
    for (let i = 0; i < 3; i++) {
      if (d <= segs[i] || i === 2) { const t = clamp01(d / segs[i]); return {x: lerp(path[i][0], path[i + 1][0], t), y: lerp(path[i][1], path[i + 1][1], t), a: Math.atan2(path[i + 1][1] - path[i][1], path[i + 1][0] - path[i][0]) * 180 / Math.PI}; }
      d -= segs[i];
    }
    return {x: 0, y: 0, a: 0};
  };
  const gp = at(ghost);
  return (<>
    <H at="0.00s" color={C.teal}>Return values</H>
    <RustCard x={X} y={Y} s={s} at="0.00s" code={code} hl={[
      {line: 0, at: '4.68s', from: 10, to: 16, color: C.teal},
      {line: 0, at: '5.44s', from: 3, to: 7, color: C.blue},
      {line: 1, at: '10.08s', color: C.green},
    ]} />
    {S.on('11.12s') ? <Svg><line x1={X + 32 + 5.4 * s * 0.6} y1={Y + 22 + 1.5 * s * 1.5} x2={X + 32 + 8 * s * 0.6} y2={Y + 22 + 1.5 * s * 1.5} stroke={rgba(C.green, 0.8)} strokeWidth={3} opacity={S.lin('11.12s', 8)} /></Svg> : null}
    <In at="11.12s" x={X + 32 + 8 * s * 0.6 + 4} y={Y + 22 + 1.5 * s * 1.5 - 22} from="left">
      <div style={{padding: '3px 12px', borderRadius: 10, border: `2.5px solid ${C.green}`, background: rgba(C.green, 0.15), ...txt(26, 800, C.green, true)}}>no ;</div>
    </In>
    <Note at="4.68s" x={RX} y={270} w={760} c={C.teal} s={32}>after the arrow: the return type</Note>
    <Note at="15.04s" x={RX} y={370} w={760} c={C.green} s={32}>the last expression: the return value</Note>
    <TerminalCard x={RX} y={480} s={28} w={620} at="19.20s" lines={[{t: 'The value of x is: 5', at: '19.20s', d: 18}]} />
    <Note at="22.64s" x={RX} y={690} w={760} c={C.violet} s={32}><span style={{fontFamily: monoStack(MONO), color: C.violet}}>return value;</span> leaves early</Note>
    <Lab at="27.36s" x={RX} y={800} w={820} s={32} c={C.green} it wrap>most functions end with the value they give back</Lab>
    <Svg>
      {bw > 0 ? <path d={`M${path.map(p => p.join(',')).join(' L')}`} fill="none" stroke={WATER} strokeWidth={26} strokeLinejoin="round" opacity={bw * (1 - 0.6 * bwDim)} strokeDasharray={`${tot} ${tot}`} strokeDashoffset={tot * (1 - bw)} /> : null}
      {fp > 0 ? <>
        <g opacity={fp}><Lock x={L1} y={FY} w={LW} h={FH} tails={false} outOpen={0} water={0.4} /></g>
        <g opacity={fp}><Lock x={L1 + LW} y={FY} w={LW} h={FH} tails={false} outOpen={leave} outGlow={glow} water={0.4} /></g>
        <rect x={L1 - 70} y={FY + 14} width={70} height={FH - 28} fill={rgba(WATER, 0.7 * fp)} />
        <rect x={L1 + 2 * LW} y={FY + 14} width={140} height={FH - 28} fill={rgba(WATER, 0.7 * fp)} />
      </> : null}
      <Boat x={lerp(L1 + LW * 1.5, L1 + 2 * LW + 110, leave)} y={FY + FH / 2} val="5" k={0.8} o={fp} />
      {ghost > 0 && ghost < 1 ? <Boat x={gp.x} y={gp.y} a={gp.a} bare ghost k={0.55} o={1 - 0.6 * bwDim} /> : null}
    </Svg>
    {fp > 0 ? <Illus x={900} y={930} /> : null}
  </>);
};

// ---------------------------------------------------------------- S1-8 The semicolon, explained
export const F10: React.FC = () => {
  const S = useS();
  const s = 34;
  const before = `fn plus_one(x: i32) -> i32 {
    x + 1;
}`;
  const after = `fn plus_one(x: i32) -> i32 {
    x + 1
}`;
  const LX = 640, LY = 780, LW = 600, LH = 140;
  const lp = S.ease('0.88s', 24);
  const lift = S.ease('23.20s', 24);
  const open = S.ease('27.20s', 16);
  const leave = S.ease('27.20s', 44, 8);
  const deck = S.on('25.28s') ? (leave > 0.3 ? '6' : 'x + 1') : S.on('10.48s') ? null : 'x + 1';
  return (<>
    <H at="0.88s" color={C.red}>The semicolon, explained</H>
    <RustCard x={100} y={270} s={s} at="0.88s" code={before} hl={[{line: 0, at: '18.56s', from: 20, to: 26, color: C.teal}]}>
      {S.on('6.48s') ? <Over line={1} col={9} t=";" s={s} c={C.red} o={S.lin('6.48s', 8)} /> : null}
    </RustCard>
    <Mark at="20.64s" x={770} y={300} ok={false} />
    <Lab at="8.60s" x={100} y={500} s={32} c={C.text}><span style={{fontFamily: monoStack(MONO), color: C.text}}>x + 1;</span> is a statement</Lab>
    <Lab at="15.04s" x={100} y={560} s={32} c={C.text}>the body's value is <span style={{fontFamily: monoStack(MONO), color: C.gold}}>()</span></Lab>
    <Lab at="18.56s" x={100} y={620} s={32} c={C.text}>the signature promised an <span style={{fontFamily: monoStack(MONO), color: C.teal}}>i32</span></Lab>
    <RustCard x={1000} y={270} s={s} at="23.20s" code={after} hl={[{line: 1, at: '25.28s', color: C.green}]} border={C.green} />
    <Mark at="31.04s" x={1670} y={300} ok />
    <TerminalCard x={1000} y={500} s={28} w={640} at="29.12s" lines={[{t: 'The value of x is: 6', at: '29.12s', d: 18}]} />
    <Svg>
      <Lock x={LX} y={LY} w={LW} h={LH} p={lp} inLabel="x: i32" outLabel="-> i32" plank={1} plankLift={lift} outOpen={open} water={0.45} />
      <Boat x={lerp(LX + LW / 2, LX + LW + 160, leave)} y={LY + LH / 2} val={deck} o={lp} />
    </Svg>
    {lp > 0 ? <Illus x={LX + LW + 120} y={LY + LH + 20} /> : null}
  </>);
};

// ---------------------------------------------------------------- S1-9 Comments
export const F11: React.FC = () => {
  const S = useS();
  // the copy of the line as the compiler reads it, blurred from the slashes on (linearProgressiveBlur, 4.16–7.68 s)
  const CPX = 560, CPY = 290, CPW = 760, CPH = 116, cs = 52;
  const blurOn = S.on('4.16s') && !S.on('7.68s');
  const ramp = S.ease('4.16s', 30);
  const copyO = S.on('4.16s') ? S.lin('4.16s', 8) * (1 - S.lin('7.68s', 10)) : 0;
  const slashEnd = (36 + 2 * cs * 0.6) / CPW;
  const LY = 540;
  return (<>
    <H at="0.88s" color={C.slate}>Comments</H>
    <RustCard x={100} y={260} s={36} at="0.88s" code="// hello, world" hl={[{line: 0, at: '2.24s', from: 0, to: 2, color: C.gold}]} />
    {copyO > 0 ? <>
      <div style={{position: 'absolute', left: CPX, top: CPY - 40, opacity: copyO, ...txt(26, 700, C.dim), letterSpacing: 2, textTransform: 'uppercase'}}>what the compiler reads</div>
      <Fx x={CPX} y={CPY} w={CPW} h={CPH} style={{opacity: copyO}} effects={blurOn ? [linearProgressiveBlur({start: [slashEnd, 0.5], end: [0.97, 0.5], startBlur: 0, endBlur: Math.max(0, 24 * ramp)})] : []}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: R.code}} />
        <div style={{position: 'absolute', left: 36, top: 22, fontFamily: monoStack(MONO), fontSize: cs, whiteSpace: 'pre', color: C.text}}><span style={{color: C.gold}}>//</span> hello, world</div>
      </Fx>
    </> : null}
    <Lab at="6.60s" x={CPX} y={CPY + CPH + 20} s={34} c={C.text} it out="7.68s">the compiler ignores the rest of the line</Lab>
    {/* several lines: each needs its own // (takes the copy's place once it has faded) */}
    <RustCard x={CPX} y={260} s={32} at="8.64s" code={`// So we’re doing something complicated here,
// long enough to need several lines,
// and each line starts with its own //.`} hl={[0, 1, 2].map(i => ({line: i, at: '10.88s', d: i * 7, from: 0, to: 2, color: C.gold}))} />
    {/* the two placements, side by side */}
    <RustCard x={100} y={LY} s={34} at="13.96s" code="let lucky_number = 7; // I’m feeling lucky today" />
    <Lab at="13.96s" d={6} x={100} y={LY + 120} s={34} c={C.dim} it>beside the code</Lab>
    <RustCard x={1200} y={LY} s={34} at="18.16s" code={`// I’m feeling lucky today
let lucky_number = 7;`} lineAt={['18.40s', undefined]} border={C.green} />
    <Lab at="18.16s" d={12} x={1200} y={LY + 170} s={34} c={C.green} it>above it: more common</Lab>
    <Note at="23.64s" x={100} y={850} w={1720} c={C.slate} s={34}>doc comments, written with <span style={{fontFamily: monoStack(MONO), color: C.gold}}>///</span>, describe code for the people who use it</Note>
  </>);
};
