// Scenes for section 2: if (S2-1 … S2-4)
import React from 'react';
import {chromaticAberration} from '@remotion/effects/chromatic-aberration';
import {curves} from '@remotion/effects/curves';
import {tear} from '@remotion/effects/tear';
import {C, FONT, MONO, H, Svg, useS, rgba, In, Ring} from '../kit';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {Fx, Illus} from '../fx';
import {Boat, Msg, Note, Lab, Mark, QCard, ErrLine, Band, lerp, clamp01, txt, usePulse, mix, WATER, WATER_LIT, WALL, interpolate, CL} from '../motifs';
import {RL} from './s1';
import {R, monoStack} from '../palette';

// ---------------------------------------------------------------- S2-1 if
const E_BOOL = `error[E0308]: mismatched types
 --> src/main.rs:4:8
4 |     if number {
  |        ^^^^^^ expected \`bool\`, found integer`;

export const F12: React.FC = () => {
  const S = useS();
  const X = 100, Y = 260, s = 30, g = rustGeom(X, Y, s);
  const bare = S.on('21.84s');
  const code = `fn main() {
    let number = 3;

    if ${bare ? 'number' : 'number < 5'} {
        println!("condition was true");
    } else {
        println!("condition was false");
    }
}`;
  // the fork, right
  const FX0 = 980, FJ = 1250, FYc = 560, UY = 380, DY = 740, AX = 1700, CH = 64;
  const fork = S.ease('4.72s', 26);
  const upA = (u: number) => ({x: lerp(FJ + 40, AX, u), y: lerp(FYc, UY, clamp01(u * 1.6))});
  const dnA = (u: number) => ({x: lerp(FJ + 40, AX, u), y: lerp(FYc, DY, clamp01(u * 1.6))});
  const GU = 1500;
  // phases
  const ph1 = S.on('14.88s') ? 0 : 1, ph2 = S.on('14.88s') && !S.on('18.88s') ? 1 : 0, ph3 = S.on('18.88s') ? 1 : 0;
  const app1 = S.ease('10.00s', 22), take1 = S.ease('14.00s', 30);
  const app2 = S.ease('15.68s', 18), take2 = S.ease('17.92s', 30);
  const app3 = S.ease('21.84s', 22);
  const openU = ph1 ? S.ease('14.00s', 12) : 0, openD = ph2 ? S.ease('17.92s', 12) : 0;
  const slot = ph3 ? (S.on('21.84s') ? '' : '') : S.on('17.92s') ? 'false' : S.on('11.36s') ? 'true' : '';
  const slotDrop = ph2 ? S.ease('17.92s', 12) : S.ease('11.36s', 12);
  const boolLit = usePulse('20.16s', 40);
  // chromatic aberration window: 23.36–27.68 s, easing back over the last 9 frames
  const ca0 = S.at('23.36s'), ca1 = S.at('27.68s');
  const caOn = S.f >= ca0 && S.f < ca1;
  const caAmt = caOn ? Math.max(0, Math.min(1, (S.f - ca0) / 10) * Math.min(1, (ca1 - S.f) / 9)) * 9 : 0;
  const tokX = g.colX(7) - 10, tokY = g.lineTop(3), tokW = 6 * g.cw + 20, tokH = g.lh;
  let bp = {x: -999, y: 0}, bval = '3';
  if (ph1) { bp = take1 > 0 ? upA(take1) : {x: lerp(FX0 - 60, FJ - 90, app1), y: FYc}; }
  else if (ph2) { bval = '7'; bp = take2 > 0 ? dnA(take2) : {x: lerp(FX0 - 60, FJ - 90, app2), y: FYc}; }
  else { bp = {x: lerp(FX0 - 60, FJ - 90, app3), y: FYc}; }
  const boatO = ph1 ? clamp01(app1 * 3) : ph2 ? clamp01(app2 * 3) : clamp01(app3 * 3);
  const boatInFx = caOn;
  return (<>
    <H at="2.00s" color={C.violet}><span style={{fontFamily: monoStack(MONO)}}>if</span></H>
    <RustCard x={X} y={Y} s={s} at="2.00s" code={code} hl={[
      {line: 3, at: '3.56s', from: 7, to: 17, color: C.blue, out: '21.84s'},
      {line: 3, at: '21.84s', from: 7, to: 13, color: C.red},
    ]} />
    {caOn ? <Fx x={tokX} y={tokY} w={tokW} h={tokH} effects={[chromaticAberration({amount: caAmt, angle: 0})]}>
      <div style={{position: 'absolute', inset: 0, background: R.code}} />
      <div style={{position: 'absolute', left: 10, top: 0, lineHeight: `${tokH}px`, fontFamily: monoStack(MONO), fontSize: s, color: R.ident}}>number</div>
    </Fx> : null}
    <Lab at="15.68s" x={FX0} y={300} s={30} c={C.dim} it out="18.88s">with <span style={{fontFamily: monoStack(MONO)}}>let number = 7;</span></Lab>
    <Svg>
      {fork > 0 ? <g opacity={fork}>
        <rect x={FX0 - 90} y={FYc - CH / 2} width={FJ - FX0 + 130} height={CH} fill={WATER} />
        <path d={`M${FJ + 30},${FYc} Q${FJ + 160},${UY} ${AX + 60},${UY}`} fill="none" stroke={WATER} strokeWidth={CH} />
        <path d={`M${FJ + 30},${FYc} Q${FJ + 160},${DY} ${AX + 60},${DY}`} fill="none" stroke={WATER} strokeWidth={CH} />
        {/* gates across each arm */}
        <line x1={GU} y1={UY - CH / 2 - 8} x2={GU} y2={UY + CH / 2 + 8} stroke={WALL} strokeWidth={4} />
        <line x1={GU} y1={DY - CH / 2 - 8} x2={GU} y2={DY + CH / 2 + 8} stroke={WALL} strokeWidth={4} />
        <g transform={`rotate(${-80 * openU} ${GU} ${UY - CH / 2})`}><line x1={GU} y1={UY - CH / 2} x2={GU} y2={UY + CH / 2} stroke={'#d8dbe2'} strokeWidth={10} strokeLinecap="round" /></g>
        <g transform={`rotate(${80 * openD} ${GU} ${DY + CH / 2})`}><line x1={GU} y1={DY - CH / 2} x2={GU} y2={DY + CH / 2} stroke={'#d8dbe2'} strokeWidth={10} strokeLinecap="round" /></g>
        {/* the lock-box with its bool slot */}
        <rect x={FJ - 40} y={FYc - 120} width={150} height={78} rx={12} fill={C.panel2} stroke={mix(C.slate, C.gold, boolLit)} strokeWidth={3 + 3 * boolLit} />
        <rect x={FJ - 22} y={FYc - 96} width={114} height={40} rx={6} fill={R.term} stroke={rgba(C.slate, 0.6)} strokeWidth={2} />
        <text x={FJ + 35} y={FYc - 134} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={700} fill={mix(C.teal, C.gold, boolLit)}>bool</text>
        {slot ? <text x={FJ + 35} y={FYc - 66 - (1 - slotDrop) * 50} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={700} fill={C.gold} opacity={slotDrop}>{slot}</text> : null}
      </g> : null}
      {!boatInFx ? <Boat x={bp.x} y={bp.y} val={bval} o={boatO} /> : null}
    </Svg>
    {caOn ? <Fx x={bp.x - 80} y={bp.y - 32} w={170} h={64} effects={[chromaticAberration({amount: caAmt, angle: 0})]}>
      <div style={{position: 'absolute', inset: 0, background: WATER}} />
      <svg width={170} height={64} style={{position: 'absolute', left: 0, top: 0}}><Boat x={80} y={32} val={bval} /></svg>
    </Fx> : null}
    <In at="4.72s" d={10} x={AX - 120} y={UY - CH / 2 - 60} from="fade"><div style={{...txt(30, 700, C.text)}}>if block</div></In>
    <In at="4.72s" d={10} x={AX - 140} y={DY + CH / 2 + 14} from="fade"><div style={{...txt(30, 700, S.on('7.76s') ? C.gold : C.text)}}>else block</div></In>
    {fork > 0 ? <Illus x={FX0 - 90} y={FYc + 60} /> : null}
    <TerminalCard x={980} y={820} s={28} w={620} at="14.00s" out="14.88s" lines={[{t: 'condition was true', at: '14.00s', d: 18}]} />
    <TerminalCard x={980} y={820} s={28} w={620} at="17.92s" out="18.88s" lines={[{t: 'condition was false', at: '17.92s', d: 18}]} />
    <Msg text={E_BOOL} x={100} y={740} s={26} at="24.72s" lineAt={['24.72s', '24.72s', '24.72s', {at: '25.60s'}]} />
    <In at="34.68s" x={980} y={830} w={700} from="up">
      <div style={{display: 'flex', alignItems: 'center', gap: 24, padding: '16px 24px', borderRadius: 16, border: `2.5px solid ${C.green}`, background: rgba(C.green, 0.1)}}>
        <RL t="if number != 0 {" s={34} />
        <div style={{...txt(30, 600, C.green), fontStyle: 'italic'}}>say what you mean</div>
      </div>
    </In>
    <Mark at="36.88s" x={1720} y={836} s={76} />
  </>);
};

// ---------------------------------------------------------------- S2-2 else if
const ELSEIF = `let number = 6;

if number % 4 == 0 {
    println!("number is divisible by 4");
} else if number % 3 == 0 {
    println!("number is divisible by 3");
} else if number % 2 == 0 {
    println!("number is divisible by 2");
} else {
    println!("number is not divisible by 4, 3, or 2");
}`;
export const F13: React.FC = () => {
  const S = useS();
  const X = 100, Y = 260, s = 28, g = rustGeom(X, Y, s);
  const CXc = 1120, CW = 70, SX1 = 1300;
  const gy = [2, 4, 6, 8].map(i => g.lineY(i));
  const labels = ['% 4', '% 3', '% 2', 'else'];
  // the boat: down the canal, stops at gate 1, on to gate 2, out through it
  const a1 = S.ease('6.80s', 18), on1 = S.ease('9.60s', 22), out2 = S.ease('13.92s', 24);
  const by = out2 > 0 ? gy[1] : lerp(lerp(Y + 10, gy[0] - 34, a1), gy[1] - 34, on1);
  const bx = out2 > 0 ? lerp(CXc, SX1 - 50, out2) : CXc;
  const ba = out2 > 0 ? lerp(90, 0, clamp01(out2 * 2.5)) : 90;
  const red1 = S.ease('9.60s', 10);
  const open2 = S.ease('13.92s', 12);
  // curves: 17.84 s pull into shadow; 24.96 s ease back
  const c0 = S.at('17.84s'), c1 = S.at('24.96s') + 15;
  const cOn = S.f >= c0 && S.f < c1;
  const amt = cOn ? clamp01((S.f - c0) / 14) * clamp01((c1 - S.f) / 15) : 0;
  const FY0 = g.lineTop(6) - 4, FY1 = gy[3] + 46;
  const body = (dx: number, dy: number) => (
    <div style={{position: 'absolute', left: -dx, top: -dy, width: 1920, height: 1080}}>
      <RustCard x={X} y={Y} s={s} at="1.84s" code={ELSEIF} hl={[
        {line: 0, at: '4.72s', color: C.gold, out: '6.80s'},
        {line: 2, at: '6.80s', color: C.red},
        {line: 4, at: '11.60s', color: C.green},
      ]} />
      <Svg>
        <rect x={CXc - CW / 2} y={Y} width={CW} height={gy[3] - Y + 40} fill={WATER} />
        {gy.map((y, i) => <g key={i}>
          <rect x={CXc + CW / 2} y={y - 28} width={SX1 - CXc - CW / 2} height={56} fill={WATER} />
          <line x1={CXc + CW / 2} y1={y - 34} x2={SX1} y2={y - 34} stroke={WALL} strokeWidth={6} />
          <line x1={CXc + CW / 2} y1={y + 34} x2={SX1} y2={y + 34} stroke={WALL} strokeWidth={6} />
          <g transform={`rotate(${i === 1 ? -80 * open2 : 0} ${CXc + CW / 2 + 8} ${y - 28})`}>
            <line x1={CXc + CW / 2 + 8} y1={y - 28} x2={CXc + CW / 2 + 8} y2={y + 28} stroke={i === 0 ? mix('#d8dbe2', C.red, red1) : '#d8dbe2'} strokeWidth={10} strokeLinecap="round" />
          </g>
          <text x={SX1 + 12} y={y + 9} fontFamily={MONO} fontSize={24} fontWeight={700} fill={C.violet}>{labels[i]}</text>
        </g>)}
        <line x1={CXc - CW / 2} y1={Y} x2={CXc - CW / 2} y2={gy[3] + 40} stroke={WALL} strokeWidth={6} />
      </Svg>
      <Lab at="20.72s" x={1400} y={gy[2] - 22} s={28} c={C.dim}><span style={{fontFamily: monoStack(MONO)}}>6 % 2 is 0</span></Lab>
    </div>
  );
  return (<>
    <H at="1.84s" color={C.violet}><span style={{fontFamily: monoStack(MONO)}}>else if</span></H>
    {body(0, 0)}
    {cOn ? <Fx x={X - 10} y={FY0} w={1820 - X} h={FY1 - FY0} effects={[curves({points: [[0, 0], [0.5, 0.16], [1, 0.38]], interpolation: 'smooth', amount: amt})]}>
      <div style={{position: 'absolute', inset: 0, background: 'transparent'}} />
      {body(X - 10, FY0)}
    </Fx> : null}
    {/* gates 1 and 2 in their own colours, outside the shadow layer */}
    <Svg>
      <Boat x={bx} y={by} a={ba} val="6" k={0.62} o={S.ease('6.80s', 10)} />
    </Svg>
    <Lab at="7.60s" x={1400} y={gy[0] - 22} s={28} c={C.red}><span style={{fontFamily: monoStack(MONO)}}>6 % 4 is 2</span>: false</Lab>
    <Lab at="12.40s" x={1400} y={gy[1] - 22} s={28} c={C.green}><span style={{fontFamily: monoStack(MONO)}}>6 % 3 is 0</span>: this arm runs</Lab>
    <Lab at="22.20s" x={1400} y={gy[2] + 18} s={28} c={C.gold} wt={800}>never checked</Lab>
    <Illus x={CXc - 40} y={gy[3] + 54} />
    <TerminalCard x={1240} y={720} s={28} w={580} at="15.20s" lines={[{t: 'number is divisible by 3', at: '15.20s', d: 18}]} />
    {/* bracket the chain */}
    {S.on('26.20s') ? <Svg><path d={`M${X - 14},${g.lineTop(2)} h-22 V${g.lineTop(11) - 6} h22`} fill="none" stroke={C.violet} strokeWidth={5} strokeLinecap="round" opacity={S.ease('26.20s', 12)} /></Svg> : null}
    <Band at="30.72s" c={C.violet} y={910}>many arms? Rust's <span style={{fontFamily: monoStack(MONO), color: C.violet}}>match</span> expression reads better</Band>
  </>);
};

// ---------------------------------------------------------------- S2-3 if in a let
const E_INCOMPAT = `error[E0308]: \`if\` and \`else\` have incompatible types
 --> src/main.rs:4:44
4 |     let number = if condition { 5 } else { "six" };
  |                                 -          ^^^^^ expected integer, found \`&str\`
  |                                 |
  |                                 expected because of this`;

/** The basin (from above) with channels flowing in from the left; shared with S2-4. */
export const Basin: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx={28} fill={WATER} stroke={WALL} strokeWidth={10} />
  </g>
);
export const Plate: React.FC<{children?: React.ReactNode; c?: string; w?: number; glow?: number}> = ({children, c = C.teal, w = 300, glow = 0}) => (
  <div style={{width: w, height: 62, boxSizing: 'border-box', borderRadius: 10, background: '#20343a', border: `3px solid ${c}`, boxShadow: glow ? `0 0 ${20 * glow}px ${rgba(c, 0.8 * glow)}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', ...txt(28, 700, c)}}>
    {[[8, 8], [8, 46], [w - 16, 8], [w - 16, 46]].map(([l, t], i) => <div key={i} style={{position: 'absolute', left: l, top: t, width: 8, height: 8, borderRadius: 4, background: '#d8dbe2'}} />)}
    {children}
  </div>
);

export const F14: React.FC = () => {
  const S = useS();
  const X = 100, Y = 260, s = 30;
  const code = `let condition = true;
let number = if condition { 5 } else { 6 };

println!("The value of number is: {number}");`;
  const BX = 1460, BY = 360, BW = 320, BH = 170;
  const ch = S.ease('8.24s', 22);
  const U0 = {x: 1080, y: 300}, D0 = {x: 1080, y: 600};
  const boats = S.ease('13.04s', 14);
  const flow = S.ease('17.24s', 30);
  const plateIn = S.sp('21.16s', 0, {damping: 11});
  // tear window 27.84–30.96 s
  const t0 = S.at('27.84s'), t1 = S.at('30.96s');
  const tearOn = S.f >= t0 && S.f < t1;
  const tp = tearOn ? Math.min(1.6, Math.max(0, (S.f - t0) / (t1 - t0) * 2.2)) : 0;
  const whole2 = S.sp('30.96s');
  const PX = BX + BW / 2 - 150, PY = BY - 84;
  return (<>
    <H at="1.40s" color={C.violet}><span style={{fontFamily: monoStack(MONO)}}>if</span>&nbsp;in a <span style={{fontFamily: monoStack(MONO)}}>let</span></H>
    <RustCard x={X} y={Y} s={s} at="1.40s" code={code} hl={[
      {line: 1, at: '3.04s', from: 13, to: 43, color: C.blue, out: '6.00s'},
      {line: 1, at: '6.00s', from: 26, to: 31, color: C.gold},
      {line: 1, at: '8.24s', from: 37, to: 42, color: C.gold},
    ]} />
    <TerminalCard x={100} y={520} s={28} w={640} at="18.48s" out="23.64s" lines={[{t: 'The value of number is: 5', at: '18.48s', d: 18}]} />
    <RustCard x={X} y={520} s={s} at="23.64s" d={6} code={`let number = if condition { 5 } else { "six" };`} />
    <Svg>
      {ch > 0 ? <g opacity={ch}>
        <path d={`M${U0.x},${U0.y} C${U0.x + 200},${U0.y} ${BX - 160},${BY + 50} ${BX + 10},${BY + 50}`} fill="none" stroke={WATER} strokeWidth={60} />
        <path d={`M${D0.x},${D0.y} C${D0.x + 200},${D0.y} ${BX - 160},${BY + BH - 50} ${BX + 10},${BY + BH - 50}`} fill="none" stroke={WATER} strokeWidth={60} />
        <Basin x={BX} y={BY} w={BW} h={BH} />
        <text x={BX + BW / 2} y={BY + BH + 50} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={700} fill={C.text}>number</text>
      </g> : null}
      {S.on('10.80s') ? <g opacity={S.lin('10.80s', 10)}>
        {[U0, D0].map((p, i) => <rect key={i} x={p.x - 26} y={p.y - 44} width={52} height={88} rx={10} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="8 6" />)}
        <text x={U0.x} y={U0.y - 56} textAnchor="middle" fontFamily={MONO} fontSize={26} fill={C.gold}>{'{ 5 }'}</text>
        <text x={D0.x} y={D0.y + 80} textAnchor="middle" fontFamily={MONO} fontSize={26} fill={C.gold}>{S.on('23.64s') ? '{ "six" }' : '{ 6 }'}</text>
      </g> : null}
      {boats > 0 ? <>
        <Boat x={flow > 0 ? lerp(U0.x + 90, BX + BW / 2 - 30, flow) : U0.x + 90} y={flow > 0 ? lerp(U0.y, BY + BH / 2, flow) : U0.y} val="5" o={boats} k={0.85} />
        <Boat x={D0.x + 90} y={D0.y} val={S.on('23.64s') ? '"six"' : '6'} c={S.on('23.64s') ? R.str : C.gold} o={boats} k={0.85} />
      </> : null}
    </Svg>
    {ch > 0 ? <Illus x={BX} y={BY + BH + 74} /> : null}
    {/* the type plate: bolts on, tears in two, a whole one returns */}
    {S.on('21.16s') && !S.on('27.84s') ? <div style={{position: 'absolute', left: PX, top: PY - (1 - plateIn) * 40, opacity: Math.min(1, plateIn * 1.6)}}><Plate>one type</Plate></div> : null}
    {tearOn ? <Fx x={PX - 110} y={PY - 100} w={520} h={262} effects={[tear({progress: tp, angle: 0, rotation: 16, jaggedness: 10})]}>
      <div style={{position: 'absolute', left: 110, top: 100}}><Plate>
        <div style={{display: 'flex', width: '100%'}}><div style={{flex: 1, textAlign: 'center'}}>integer</div><div style={{flex: 1, textAlign: 'center', fontFamily: monoStack(MONO), color: C.teal}}>&amp;str</div></div>
      </Plate></div>
    </Fx> : null}
    {S.on('30.96s') ? <div style={{position: 'absolute', left: PX - 40, top: PY - (1 - whole2) * 40, opacity: Math.min(1, whole2 * 1.6)}}><Plate w={380}>one variable, one type</Plate></div> : null}
    <Msg text={E_INCOMPAT} x={100} y={640} s={24} at="25.44s" lineAt={['25.44s', '25.44s', '25.44s', '26.20s', '26.20s', '26.20s']} />
    <Lab at="31.60s" x={1400} y={720} s={34} c={C.text} it>both arms must agree</Lab>
  </>);
};

// ---------------------------------------------------------------- S2-4 Your turn: a missing else (pause)
export const F15: React.FC = () => {
  const S = useS();
  const QX = 100, QY = 240, QW = 1460, QH = 320;
  const AX = 100, AY = 590, AW = 1720, AH = 410;
  const BX = 1560, BY = 690, BW = 220, BH = 220;
  const inflows = [
    {y: 660, label: 'x > 0', val: '1'},
    {y: 790, label: 'x < 0', val: '-1'},
    {y: 930, label: 'x = 0', val: null as string | null},
  ];
  const IX0 = 1080;
  const basin = S.ease('16.91s', 24);
  const unit = S.ease('21.79s', 20);
  const hold = S.ease('24.43s', 10);
  const fill = S.ease('27.79s', 28);
  return (<>
    <QCard at="0.32s" x={QX} y={QY} w={QW} h={QH} label="Your turn" />
    <RustCard x={QX + 40} y={QY + 64} s={32} at="0.32s" d={4} code={`let x = 5;
let n = if x > 0 { 1 } else if x < 0 { -1 };`} hl={[
      {line: 1, at: '1.84s', from: 17, to: 22, color: C.gold},
      {line: 1, at: '4.24s', from: 37, to: 43, color: C.gold},
    ]} />
    <Lab at="6.72s" x={QX + 40} y={QY + 230} s={44} c={C.text} wt={700}>Does this compile?</Lab>
    <Ring x={1760} y={190} />
    <QCard at="11.47s" x={AX} y={AY} w={AW} h={AH} c={C.green} label="Answer" />
    <Lab at="11.47s" x={AX + 40} y={AY + 66} s={48} c={C.red} wt={800}>No.</Lab>
    <ErrLine at="12.51s" x={AX + 40} y={AY + 150} s={24} t={'error[E0317]: `if` may be missing an `else` clause'} />
    <In at="27.79s" x={AX + 40} y={AY + 250} from="left"><RL t="… else { 0 };" s={34} /></In>
    <Mark at="29.71s" x={AX + 40} y={AY + 316} s={64} />
    <Lab at="29.71s" x={AX + 124} y={AY + 326} s={32} c={C.green} it>add an else, and it compiles</Lab>
    {basin > 0 ? <Svg>
      <g opacity={basin}>
        {inflows.map((f, i) => {
          const dry = i === 2;
          const wet = dry ? fill : 1;
          return <g key={i}>
            <path d={`M${IX0 + 90},${f.y} C${IX0 + 260},${f.y} ${BX - 120},${BY + BH / 2 + (i - 1) * 50} ${BX + 10},${BY + BH / 2 + (i - 1) * 50}`} fill="none" stroke={dry ? mix('#3a3428', WATER, wet) : WATER} strokeWidth={50} strokeDasharray={dry && wet < 1 ? undefined : undefined} />
            <text x={IX0} y={f.y + 10} fontFamily={MONO} fontSize={28} fontWeight={700} fill={C.text}>{f.label}</text>
          </g>;
        })}
        <Basin x={BX} y={BY} w={BW} h={BH} />
        <Boat x={IX0 + 200} y={inflows[0].y} val="1" k={0.7} />
        <Boat x={IX0 + 200} y={inflows[1].y} val="-1" k={0.7} />
        <Boat x={IX0 + 200 + 40 * hold * 0} y={inflows[2].y} val={null} k={0.7} o={clamp01(unit * 3) * (1 - clamp01(fill * 2))} />
        <Boat x={lerp(IX0 + 140, IX0 + 260, fill)} y={inflows[2].y} val="0" k={0.7} o={clamp01((fill - 0.3) * 3)} />
        {hold > 0 && fill < 0.5 ? <line x1={IX0 + 300} y1={inflows[2].y - 34} x2={IX0 + 300} y2={inflows[2].y + 34} stroke={C.red} strokeWidth={8} strokeLinecap="round" opacity={hold * (1 - fill * 2)} /> : null}
      </g>
    </Svg> : null}
    {basin > 0 ? <Illus x={IX0} y={AY + 16} /> : null}
    <In at="24.43s" x={BX - 40} y={BY - 64} from="up"><Plate w={300} glow={usePulse('24.43s', 30)}>n: integer</Plate></In>
  </>);
};
