// Scenes for section 2: Numbers (S2-1 … S2-8)
import React from 'react';
import {C, H, useS, rgba, Ring, interpolate, CL, MONO, Chip} from '../kit';
import {RustCard, TerminalCard, rustGeom, termGeom, paintRust, paintRustc} from '../rustkit';
import {Fx, Illus} from '../fx';
import {hue} from '@remotion/effects/hue';
import {linearGradient} from '@remotion/effects/linear-gradient';
import {sphere} from '@remotion/effects/sphere';
import {Msg, Cap, Lab, Ins, ColBox, Tick, QA, SeatPlan, seatPos, ChalkPath, chalk, lerp, clamp01, txt, RS, CHALK, BOARD, WOOD} from '../motifs';
import {R, monoStack} from '../palette';

const mono = (s: number, w = 600, c: string = C.text) => txt(s, w, c, true);

// ---------------------------------------------------------------- S2-1 Every value has one type
const GUESS = 'let guess = "42".parse().expect("Not a number!");';
const E0284 = `error[E0284]: type annotations needed
 --> src/main.rs:2:9
2 |     let guess = "42".parse().expect("Not a number!");
  |         ^^^^^        ----- type must be known at this point
help: consider giving \`guess\` an explicit type`;
const OPTS = [['A', 'i32', '15.28s'], ['B', 'u32', '16.64s'], ['C', 'f64', '17.96s'], ['D', '…', '18.64s']] as const;
export const F09: React.FC = () => {
  const S = useS();
  const CS = 30, CW = 1080;
  const ins = S.ease('24.48s', 16);
  const MX = 160, MY = 470, MW = 540, MH = 490, ROW = 90, R0 = 120;
  const h0 = S.at('15.28s'), h1 = S.at('25.04s');
  const hueOn = S.f >= h0 && S.f < h1;
  const hp = interpolate(S.f, [h0, h1], [0, 1], CL);
  const settled = S.f >= h1;
  const hop = settled ? 1 : Math.floor((S.f - h0) / 9) % 4;
  // only options already shown can be lit
  const shown = OPTS.filter(o => S.on(o[2])).length;
  const band = settled ? 1 : (shown ? hop % shown : 0);
  const pick = S.ease('25.04s', 12);
  return (
    <>
      <H at={0} color={C.teal}>Every value has one type</H>
      <Cap at="0.84s" x={100} y={226} s={34} c={C.dim} wt={600}><span style={{color: C.teal}}>statically typed:</span> every type known before the program runs</Cap>
      <RustCard x={100} y={300} s={CS} w={CW} at="12.08s" code={GUESS}>
        <ColBox line={0} from={12} to={16} s={CS} c={C.gold} p={S.ease('12.72s', 12)} />
        {S.on('24.48s') ? <Ins line={0} s={CS} w={CW} pre="let guess" ins=": u32" post={' = "42".parse().expect("Not a number!");'} p={ins} color={C.teal} /> : null}
      </RustCard>
      <Tick x={1200} y={306} s={60} p={S.ease('27.68s', 14)} />
      {/* the multiple-choice card nobody can answer */}
      {S.on('15.28s') ? (
        <div style={{position: 'absolute', left: MX, top: MY, width: MW, height: MH, opacity: S.ease('15.28s', 10), borderRadius: 18, background: BOARD, border: `8px solid ${WOOD}`, boxSizing: 'border-box'}}>
          <div style={{position: 'absolute', left: 30, top: 22, ...chalk(30, 600), color: rgba(CHALK, 0.8)}}>which type is <span style={{fontFamily: monoStack(MONO)}}>guess</span>?</div>
        </div>
      ) : null}
      {S.on('15.28s') ? (
        <Fx x={MX + 20} y={MY + R0 - 8} w={MW - 40} h={4 * ROW} effects={hueOn ? [hue({degrees: 720 * hp})] : []}>
          <div style={{position: 'absolute', left: 0, top: band * ROW, width: MW - 40, height: ROW - 10, opacity: S.ease('15.28s', 10), borderRadius: 12, background: rgba(C.teal, settled ? 0.35 : 0.55), border: `3px solid ${C.teal}`, boxSizing: 'border-box'}} />
        </Fx>
      ) : null}
      {OPTS.map(([k, t, at], i) => S.on(at) ? (
        <div key={k} style={{position: 'absolute', left: MX + 50, top: MY + R0 + i * ROW + 6, ...chalk(46, 700), fontFamily: monoStack(MONO), opacity: S.ease(at, 10) * (settled && i !== 1 ? 1 - 0.6 * pick : 1)}}>
          {k}  <span style={{color: i === 1 && settled ? C.green : CHALK}}>{t}</span>
        </div>
      ) : null)}
      <Tick x={MX + MW - 120} y={MY + R0 + ROW - 4} s={58} p={pick} />
      <Illus x={MX} y={MY + MH + 12} at="15.28s" />
      <Msg text={E0284} x={740} y={490} s={26} at="21.48s" draw={[{line: 3, at: '22.16s', dur: 18}]} />
    </>
  );
};

// ---------------------------------------------------------------- S2-2 Integer types
const ROWS = [['8-bit', 'i8', 'u8'], ['16-bit', 'i16', 'u16'], ['32-bit', 'i32', 'u32'], ['64-bit', 'i64', 'u64'], ['128-bit', 'i128', 'u128'], ['word', 'isize', 'usize']];
const DARK = '#3d2c1c', LIGHT = '#d9b682';
const Ruler: React.FC<{x: number; y: number; w: number; h: number; b: number; fxOn: boolean; p: number; zero: number; name: string}> = ({x, y, w, h, b, fxOn, p, zero, name}) => {
  if (p <= 0) return null;
  const bb = Math.max(-0.5, Math.min(1.5, b));
  const css = `linear-gradient(90deg, ${DARK} 0%, ${DARK} ${(bb - 0.03) * 100}%, ${LIGHT} ${(bb + 0.03) * 100}%, ${LIGHT} 100%)`;
  const ticks: React.ReactNode[] = [];
  for (let i = 0; i < 256; i++) {
    const tx = 6 + (i / 255) * (w - 12);
    const L = i === zero ? h * 0.62 : i % 16 === 0 ? h * 0.38 : h * 0.18;
    ticks.push(<line key={i} x1={tx} y1={0} x2={tx} y2={L} stroke={i === zero ? C.text : 'rgba(20,14,8,0.75)'} strokeWidth={i === zero ? 3 : 1} />);
  }
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * 60}px)`}}>
      <Fx w={w} h={h} effects={fxOn ? [linearGradient({start: [bb - 0.03, 0.5], end: [bb + 0.03, 0.5], startColor: DARK, endColor: LIGHT})] : []} style={{borderRadius: 8, overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, background: css}} />
      </Fx>
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={w} height={h}>
        <rect x={0} y={0} width={w} height={h} rx={8} fill="none" stroke="#5e4630" strokeWidth={2} />
        {ticks}
      </svg>
      <div style={{position: 'absolute', left: -92, top: h / 2 - 26, width: 80, textAlign: 'right', ...mono(40, 700, C.teal)}}>{name}</div>
    </div>
  );
};
export const F10: React.FC = () => {
  const S = useS();
  const CX = 100, CY = 250, CW = 680, RH = 96, HH = 70;
  const iL = S.ease('5.52s', 12), uL = S.ease('8.16s', 12), bL = S.ease('11.60s', 12), word = S.ease('s2', 14);
  const RX = 1000, RW = 800, RHt = 80;
  const Y1 = 340, Y2 = 600;
  // linearGradient: i8's shade spreads from the left end to its zero (21.28 s); u8's sits at its left end (26.68 s)
  const a1 = S.at('21.28s'), a2 = S.at('26.68s');
  const on1 = S.f >= a1 && S.f < a1 + 120, on2 = S.f >= a2 && S.f < a2 + 120;
  const b1 = lerp(-0.04, 128 / 255, S.ease('21.28s', 36, 10));
  const b2 = -0.04;
  return (
    <>
      <H at={0} color={C.teal}>Integer types</H>
      {S.on('1.04s') ? (
        <div style={{position: 'absolute', left: CX, top: CY, width: CW, height: HH + 6 * RH + 20, opacity: S.ease('1.04s', 12), borderRadius: 16, background: '#1d2027', border: `2.5px solid ${rgba(C.slate, 0.6)}`}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: HH, display: 'flex', opacity: S.ease('3.60s', 12)}}>
            <div style={{width: 220}} />
            <div style={{width: 230, ...txt(30, 700, C.dim), lineHeight: `${HH}px`, textAlign: 'center', letterSpacing: 2, textTransform: 'uppercase'}}>signed</div>
            <div style={{width: 230, ...txt(30, 700, C.dim), lineHeight: `${HH}px`, textAlign: 'center', letterSpacing: 2, textTransform: 'uppercase'}}>unsigned</div>
          </div>
          {ROWS.map(([b, i, u], k) => (
            <div key={k} style={{position: 'absolute', left: 0, right: 0, top: HH + k * RH, height: RH, display: 'flex', alignItems: 'center', borderTop: `1.5px solid ${rgba(C.slate, 0.3)}`, background: k === 5 ? rgba(C.teal, 0.15 * word) : undefined}}>
              <div style={{width: 220, paddingLeft: 30, boxSizing: 'border-box', ...txt(34, 700, bL > 0 ? `rgb(${Math.round(lerp(163, 255, bL))},${Math.round(lerp(169, 191, bL))},${Math.round(lerp(182, 94, bL))})` : C.dim)}}>{b}</div>
              <div style={{width: 230, textAlign: 'center', ...mono(42, 700, C.teal)}}><span style={{color: iL > 0.5 ? C.gold : C.teal}}>i</span>{i.slice(1)}</div>
              <div style={{width: 230, textAlign: 'center', ...mono(42, 700, C.teal)}}><span style={{color: uL > 0.5 ? C.gold : C.teal}}>u</span>{u.slice(1)}</div>
            </div>
          ))}
        </div>
      ) : null}
      <Illus x={CX + CW - 170} y={CY + HH + 6 * RH + 32} at="1.04s" />
      {/* two rulers of the same length */}
      <Cap at="13.76s" x={RX - 90} y={250} s={40} wt={700}>signed: <span style={{color: C.gold}}>−2ⁿ⁻¹ … 2ⁿ⁻¹ − 1</span></Cap>
      <Ruler x={RX} y={Y1} w={RW} h={RHt} b={b1} fxOn={on1} p={S.ease('21.28s', 14)} zero={128} name="i8" />
      <Lab x={RX - 40} y={Y1 + RHt + 12} w={80} center s={32} mono c={C.gold} wt={700} o={S.ease('23.84s', 10)}>−128</Lab>
      <Lab x={RX + RW / 2 - 40} y={Y1 + RHt + 12} w={80} center s={32} mono c={C.text} wt={700} o={S.ease('21.28s', 14, 10)}>0</Lab>
      <Lab x={RX + RW - 50} y={Y1 + RHt + 12} w={100} center s={32} mono c={C.gold} wt={700} o={S.ease('25.28s', 10)}>127</Lab>
      <Cap at="26.68s" x={RX - 90} y={510} s={40} wt={700}>unsigned: <span style={{color: C.gold}}>0 … 2ⁿ − 1</span></Cap>
      <Ruler x={RX} y={Y2} w={RW} h={RHt} b={b2} fxOn={on2} p={S.ease('26.68s', 14)} zero={0} name="u8" />
      <Lab x={RX - 30} y={Y2 + RHt + 12} w={60} center s={32} mono c={C.text} wt={700} o={S.ease('26.68s', 14, 10)}>0</Lab>
      <Lab x={RX + RW - 50} y={Y2 + RHt + 12} w={100} center s={32} mono c={C.gold} wt={700} o={S.ease('33.32s', 10)}>255</Lab>
      <Illus x={RX + RW - 170} y={Y1 - 44} at="21.28s" />
      <Cap at="38.16s" x={RX - 90} y={810} s={36} wt={600}><span style={{fontFamily: monoStack(MONO), color: C.teal}}>isize</span>, <span style={{fontFamily: monoStack(MONO), color: C.teal}}>usize</span>: 64 bits on a 64-bit machine</Cap>
      <Cap at="40.44s" x={RX - 90} y={870} s={30} c={C.dim} wt={500}>signed values are stored in two's complement</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S2-3 Writing numbers
const CARDS = [
  {lit: '98_222', v: '98222', cap: 'decimal', a: '4.80s', b: '7.20s'},
  {lit: '0xff', v: '255', cap: 'hex', a: '10.60s', b: '13.36s'},
  {lit: '0o77', v: '63', cap: 'octal', a: '14.88s', b: '17.44s'},
  {lit: '0b1111_0000', v: '240', cap: 'binary', a: '18.72s', b: '20.08s'},
  {lit: "b'A'", v: '65', cap: '', a: '21.20s', b: '24.92s'},
  {lit: '57u8', v: '57', cap: 'with a type suffix', a: '30.40s', b: '31.12s'},
];
export const F11: React.FC = () => {
  const S = useS();
  const W = 262, G = 29, Y = 300, HT = 280;
  return (
    <>
      <H at={0} color={C.gold}>Writing numbers</H>
      {CARDS.map((c, i) => {
        const x = 100 + i * (W + G);
        const inP = S.ease('1.28s', 14, i * 3);
        if (inP <= 0) return null;
        const flip = S.ease(c.b, 14);
        const ang = flip * 180;
        const front = ang < 90;
        const sx = Math.abs(Math.cos(ang * Math.PI / 180));
        const fs = Math.min(54, (W - 36) / (c.lit.length * 0.6));
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: x, top: Y + (1 - inP) * 30, width: W, height: HT, opacity: inP, transform: `scaleX(${Math.max(0.02, sx)})`}}>
              <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: front ? '#f0eadc' : '#22262f', border: `3px solid ${front ? '#c9bfa6' : C.gold}`, boxShadow: '0 16px 36px rgba(0,0,0,0.45)'}} />
              {front ? (
                <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.ease(c.a, 10)}}>
                  <span style={{...mono(fs, 700, '#1b1e25')}}>{c.lit}</span>
                </div>
              ) : (
                <>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 22, textAlign: 'center', ...mono(26, 600, C.dim)}}>{c.lit}</div>
                  <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(70, 800, C.gold)}}>{c.v}</div>
                </>
              )}
            </div>
            {c.cap ? <Lab x={x - 10} y={Y + HT + 22} w={W + 20} center s={30} c={C.text} wt={700} o={S.ease(c.b, 12, 10)}>{c.cap}</Lab> : null}
          </React.Fragment>
        );
      })}
      {S.on('26.96s') ? <div style={{position: 'absolute', left: 100 + 4 * (W + G) - 20, top: Y + HT + 20, width: W + 40, textAlign: 'center', opacity: S.ease('26.96s', 12)}}><Chip color={C.teal} size={28}>byte, <span style={{fontFamily: monoStack(MONO)}}>u8</span> only</Chip></div> : null}
      <Illus x={100} y={Y - 46} at="1.28s" />
      <Cap at="7.20s" x={100} y={720} w={1720} center s={30} c={C.dim} wt={500}>values printed by a real run</Cap>
      {S.on('34.56s') ? <div style={{position: 'absolute', left: 0, width: 1920, top: 830, display: 'flex', justifyContent: 'center', gap: 40}}>
        <div style={{opacity: S.ease('34.56s', 12)}}><Chip color={C.teal} size={40}>integers default to <span style={{fontFamily: monoStack(MONO)}}>i32</span></Chip></div>
        <div style={{opacity: S.ease('37.44s', 12)}}><Chip color={C.teal} size={40}>indexes are <span style={{fontFamily: monoStack(MONO)}}>usize</span></Chip></div>
      </div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S2-4 When a number is too big
const WW = 70, WH = 110, WG = 8, NG = 22;
const wheelX = (ox: number, k: number) => ox + k * (WW + WG) + (k >= 4 ? NG : 0);
export const F12: React.FC = () => {
  const S = useS();
  const OX = 1000, OY = 250;
  const up = (k: number) => S.ease('5.16s', 12, (7 - k) * 2);
  const rollStart = S.at('23.08s');
  const roll = (k: number) => interpolate(S.f, [rollStart + (7 - k) * 5, rollStart + (7 - k) * 5 + 6], [0, 1], CL);
  const jamF = S.f - S.at('11.60s');
  const jam = S.on('11.60s') && !S.on('18.56s') ? (jamF < 8 ? 0.3 * Math.sin(Math.PI * jamF / 8) : 0) : 0;
  const catchP = S.ease('11.60s', 10, 6) * (1 - S.ease('18.56s', 12));
  const plus = S.ease('6.80s', 10) * (1 - S.lin('23.08s', 8));
  // the carry: hops left with the roll, then falls off the left end
  const rk = Math.min(7, Math.max(0, Math.floor((S.f - rollStart) / 5)));
  const carryOn = S.f >= rollStart && S.f < S.at('24.48s') + 40;
  const fall = S.ease('24.48s', 26);
  const carryX = S.on('24.48s') ? lerp(wheelX(OX, 0) + WW / 2, wheelX(OX, 0) - WW + 10, clamp01(fall * 2)) : wheelX(OX, 7 - rk) + WW / 2 - (S.f - rollStart - rk * 5) / 5 * (WW + WG) * 0.6;
  const carryY = OY - 34 + (S.on('24.48s') ? Math.max(0, fall - 0.45) * 2 * 260 : 0);
  const val = S.on('27.44s') ? '0' : '255';
  const valO = S.ease('5.16s', 10, 16) * (S.on('27.44s') ? S.ease('27.44s', 8) : 1);
  const BAD = 'let x: u8 = 255;  let y = x + 1;';
  const g = termGeom(1000, 510, 26);
  return (
    <>
      <H at={0} color={C.red}>When a number is too big</H>
      <RustCard x={100} y={246} s={30} at="0.24s" code={'let x: u8 = read_number(); // 255\nlet y = x + 1;'} />
      <Cap at="0.24s" x={100} y={394} s={28} c={C.dim} wt={500}>x is read while the program runs</Cap>
      {/* the binary odometer */}
      {S.on('1.36s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('1.36s', 12)}}>
          <div style={{position: 'absolute', left: OX - 16, top: OY - 14, width: 8 * WW + 7 * WG + NG + 32, height: WH + 28, borderRadius: 14, background: '#2a2f3a', border: `2.5px solid ${rgba(C.slate, 0.6)}`}} />
          <div style={{position: 'absolute', left: OX - WW - 26, top: OY, width: WW, height: WH, borderRadius: 8, border: `2.5px dashed ${rgba(C.slate, 0.45)}`, boxSizing: 'border-box'}} />
          {Array.from({length: 8}, (_, k) => {
            const v = up(k) + roll(k) + (k === 7 ? jam : k === 6 ? jam * 0.5 : 0);
            return (
              <div key={k} style={{position: 'absolute', left: wheelX(OX, k), top: OY, width: WW, height: WH, borderRadius: 8, overflow: 'hidden', background: 'linear-gradient(180deg, #0d0f13, #262b35 30%, #2f3542 50%, #262b35 70%, #0d0f13)'}}>
                {['0', '1', '0'].map((d, j) => <div key={j} style={{position: 'absolute', left: 0, width: WW, top: (j - v) * WH, height: WH, lineHeight: `${WH}px`, textAlign: 'center', ...mono(64, 700, C.text)}}>{d}</div>)}
              </div>
            );
          })}
          {catchP > 0 ? <svg style={{position: 'absolute', left: wheelX(OX, 7) - WG / 2 - 14, top: OY - 60 + catchP * 50, overflow: 'visible', opacity: catchP}} width={28} height={80}><polygon points="0,0 28,0 28,50 14,74 0,50" fill={C.red} /></svg> : null}
          <div style={{position: 'absolute', left: wheelX(OX, 7) + 6, top: OY - 58, ...mono(36, 800, C.gold), opacity: plus}}>+1</div>
          <div style={{position: 'absolute', left: wheelX(OX, 7) + WW + 26, top: OY + 22, ...mono(50, 700, C.gold), opacity: valO}}>= {val}</div>
          {carryOn ? <div style={{position: 'absolute', left: carryX - 14, top: carryY, ...mono(34, 800, C.gold), transform: `rotate(${S.on('24.48s') ? fall * 120 : 0}deg)`, opacity: 1 - clamp01((fall - 0.7) * 3.3)}}>1</div> : null}
        </div>
      ) : null}
      <Illus x={OX + 8 * WW + 7 * WG + NG + 40} y={OY - 50} at="1.36s" />
      {/* debug build */}
      <Cap at="8.08s" x={100} y={450} s={38} c={C.red} wt={800}>debug build</Cap>
      <TerminalCard x={100} y={510} s={26} w={840} at="13.24s" cmd="" lines={[
        {t: "thread 'main' (…) panicked at src/main.rs:20:13:", at: '13.24s', c: C.red},
        {t: 'attempt to add with overflow', at: '16.00s', c: C.red}]} />
      {/* release build */}
      <Cap at="18.56s" x={1000} y={450} s={38} c={C.gold} wt={800}>release build</Cap>
      <TerminalCard x={1000} y={510} s={26} w={820} at="20.72s" cmd="cargo run --release" lines={[{t: 'y = 0', at: '27.44s'}]} />
      {S.on('30.48s') ? <div style={{position: 'absolute', left: g.colX(0) - 4, top: g.lineTop(1) + g.lh - 4, width: 5 * g.cw * S.ease('30.48s', 10) + 8, height: 4, background: C.gold, borderRadius: 2}} /> : null}
      <Cap at="30.48s" x={1000} y={700} s={32} c={C.gold} wt={700}>no crash, but a wrong answer</Cap>
      {/* a constant overflow never builds */}
      {S.on('38.56s') ? (
        <div style={{position: 'absolute', left: 100, top: 780, width: 1720, height: 170, opacity: S.ease('38.56s', 12) * 0.98, borderRadius: 16, background: R.term, border: `2px solid ${rgba(C.slate, 0.4)}`, borderLeft: `6px solid ${S.on('39.76s') ? C.red : C.slate}`, padding: '18px 32px', boxSizing: 'border-box'}}>
          <div style={{...mono(28, 500, R.ident), lineHeight: '44px'}}>{paintRust(BAD)}</div>
          <div style={{...mono(26, 500, C.text), lineHeight: '42px', opacity: S.ease('39.76s', 8)}}>{paintRustc('error: this arithmetic operation will overflow', 'error')}</div>
          <div style={{...mono(26, 500, C.dim), lineHeight: '42px', opacity: S.ease('39.76s', 8, 4)}}>{'  attempt to compute `u8::MAX + 1_u8`, which would overflow'}</div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S2-5 Say what you mean
const FAM = [
  {call: 'a.wrapping_add(10)', res: '4', note: 'wraps on purpose', at: 's1', rAt: '15.68s'},
  {call: 'a.checked_add(10)', res: 'None', note: 'did it fit? no', at: 's2', rAt: '19.00s'},
  {call: 'a.overflowing_add(10)', res: '(4, true)', note: 'the value and a flag', at: 's3', rAt: '26.64s'},
  {call: 'a.saturating_add(10)', res: '255', note: 'stops at the limit', at: '28.64s', rAt: '31.60s'},
];
const hops = (S: ReturnType<typeof useS>, k: string, from: number, n: number, per: number) => {
  const t = (S.f - S.at(k)) / per;
  if (t <= 0) return from;
  const i = Math.floor(t);
  if (i >= n) return from + n;
  const fr = t - i;
  return from + i + clamp01(fr * 1.6) ** 0.7;
};
export const F13: React.FC = () => {
  const S = useS();
  const PX = 1180, PY = 250, PS = 640;
  // where the marker is, phase by phase
  let v = 250, flag = 0, wall = 0, mo = S.ease('9.12s', 10);
  if (S.on('s1')) v = hops(S, '12.80s', 250, 10, 5);
  if (S.on('s2')) { v = hops(S, '18.00s', 250, 5, 5); wall = S.ease('18.00s', 8, 25); }
  if (S.on('s2') && S.f >= S.at('18.00s') + 25) v = 255 + 0.12 * Math.max(0, Math.sin((S.f - S.at('18.00s') - 25) / 2.2)) * Math.max(0, 1 - (S.f - S.at('18.00s') - 25) / 20);
  if (S.on('s3')) { v = hops(S, '25.76s', 250, 10, 2); wall = 0; flag = S.ease('26.64s', 12); }
  if (S.on('s4')) { v = hops(S, '30.32s', 250, 5, 4); flag = 0; }
  // a fresh start at 250 for each family
  const reset = ['s2', 's3', 's4'].some(k => S.on(k) && S.f < S.at(k) + 8) ? 0.4 : 1;
  const wallPhase = S.on('s2') && !S.on('s3');
  const mv = wallPhase ? Math.min(v, 255.99) : v;
  const mp = seatPos(PX, PY, PS, mv);
  const seat = Math.floor(mv) % 256;
  const RY = 430, RHh = 112, RGap = 18;
  return (
    <>
      <H at={0} color={C.blue}>Say what you mean</H>
      <Cap at="4.00s" x={100} y={232} s={36} wt={700}>four families of methods</Cap>
      <RustCard x={100} y={296} s={28} at="8.56s" code={'let a: u8 = 250;   // then a + 10, four ways'} />
      {FAM.map((r, i) => {
        if (!S.on('6.88s')) return null;
        const fill = S.ease(r.at, 12);
        const y = RY + i * (RHh + RGap);
        const active = S.on(r.at) && (i === 3 || !S.on(FAM[i + 1].at));
        return (
          <div key={i} style={{position: 'absolute', left: 100, top: y, width: 1000, height: RHh, opacity: S.ease('6.88s', 10, i * 3), borderRadius: 16, border: `2.5px solid ${rgba(active ? C.blue : C.slate, active ? 0.85 : 0.4)}`, background: rgba(C.blue, active ? 0.08 : 0.02)}}>
            <div style={{position: 'absolute', left: 28, top: 0, height: RHh, ...mono(30, 600), lineHeight: `${RHh}px`, opacity: fill}}>{paintRust(r.call)}</div>
            <div style={{position: 'absolute', left: 420, top: 0, height: RHh, ...mono(30, 500, C.dim), lineHeight: `${RHh}px`, opacity: S.ease(r.rAt, 10)}}>→</div>
            <div style={{position: 'absolute', left: 462, top: 0, height: RHh, ...mono(38, 700, C.gold), lineHeight: `${RHh}px`, opacity: S.ease(r.rAt, 10)}}>{paintRust(r.res)}</div>
            <div style={{position: 'absolute', left: 700, top: 0, width: 290, height: RHh, display: 'flex', alignItems: 'center', ...txt(26, 600, C.dim), whiteSpace: 'normal', opacity: S.ease(r.rAt, 10, 4)}}>{r.note}</div>
          </div>
        );
      })}
      {/* the seating plan */}
      <SeatPlan x={PX} y={PY} size={PS} o={S.ease('9.12s', 12)} glow={{from: 251, to: 255, p: S.ease('10.72s', 12) * 0.8}}
        mark={S.on('9.12s') ? {v: mv, o: mo * reset} : undefined} flag={flag} wall={wall} />
      {S.on('9.12s') ? <div style={{position: 'absolute', left: mp.x - 40, top: mp.y + (mp.y < PY + 60 ? 26 : -64), width: 80, textAlign: 'center', ...mono(26, 800, C.gold), opacity: mo * reset * mp.o, textShadow: '0 2px 6px #000'}}>{seat}</div> : null}
      {wall > 0 ? <Lab x={PX + PS + 22} y={PY + PS - 150} s={24} c={C.red} wt={700} o={wall} style={{writingMode: 'vertical-rl'}}>no seat 256</Lab> : null}
      <Illus x={PX + PS - 170} y={PY + PS + 22} at="9.12s" />
    </>
  );
};

// ---------------------------------------------------------------- S2-6 Your turn: wrap it
export const F14: React.FC = () => {
  const S = useS();
  const ans = S.ease('s1', 16);
  const PX = 1300, PY = 520, PS = 480;
  const t = interpolate(S.f, [S.at('12.76s', 12), S.at('12.76s', 70)], [0, 1], {...CL, easing: (x: number) => x * x * (3 - 2 * x)});
  const v = 200 + 100 * t;
  const vv = v >= 256 ? v - 256 : v;
  const mp = seatPos(PX, PY, PS, Math.min(vv, 255.99));
  const plan = S.ease('12.76s', 12);
  return (
    <>
      <H at={0} color={C.gold}>Your turn: wrap it</H>
      <QA x={100} y={250} w={1100} h={300} c={C.gold} p={S.ease('0.00s', 14)} />
      <RustCard x={150} y={290} s={56} at="1.12s" code={'200u8.wrapping_add(100)'} />
      <Lab x={170} y={440} s={64} mono c={C.gold} wt={800} o={S.ease('5.04s', 10)}>= ?</Lab>
      <Ring x={1760} y={190} />
      <QA x={100} y={590} w={1100} h={390} c={C.green} p={ans} label="answer">
        <div style={{position: 'absolute', left: 40, top: 60, ...mono(160, 800, C.green), lineHeight: 1}}>44</div>
        <div style={{position: 'absolute', left: 380, top: 110, ...mono(50, 700, C.text), opacity: S.ease('14.76s', 12)}}>300 − 256 = 44</div>
        <div style={{position: 'absolute', left: 40, top: 300, ...mono(32, 500, C.dim), opacity: S.ease('16.84s', 12)}}>
          {'checked_add(100) → None'}<span style={{opacity: S.ease('19.24s', 12)}}>{'  ·  saturating_add(100) → 255'}</span>
        </div>
      </QA>
      <SeatPlan x={PX} y={PY} size={PS} o={plan} rowLabels={false} mark={plan > 0 ? {v: Math.min(vv, 255.99), o: plan} : undefined} picks={[{i: 200, c: C.slate, p: plan}, {i: 44, c: C.green, p: S.ease('12.76s', 12, 70)}]} />
      {plan > 0 ? <div style={{position: 'absolute', left: mp.x - 40, top: mp.y - 58, width: 80, textAlign: 'center', ...mono(26, 800, C.gold), opacity: plan * mp.o, textShadow: '0 2px 6px #000'}}>{Math.floor(vv) % 256}</div> : null}
      <Illus x={PX + PS - 170} y={PY - 50} at="12.76s" />
    </>
  );
};

// ---------------------------------------------------------------- S2-7 Floats and arithmetic
const OPS = [
  {l: '5 + 10', r: '15', at: '15.28s', lit: '16.12s', out: '18.40s'},
  {l: '95.5 - 4.3', r: '91.2', at: '15.28s'},
  {l: '4 * 30', r: '120', at: '15.28s'},
  {l: '56.7 / 32.2', r: '1.7608695652173911', at: '15.28s', lit: '18.40s', out: '24.80s'},
  {l: '-5 / 3', r: '-1', at: '24.80s', lit: '24.80s', out: '35.28s'},
  {l: '43 % 5', r: '3', at: '35.28s', lit: '38.52s', out: '41.52s'},
  {l: '-43 % 5', r: '-3', at: '41.52s', lit: '41.52s'},
];
export const F15: React.FC = () => {
  const S = useS();
  const OX = 1000, OY = 290, RH = 74, FS = 34, cw = FS * 0.6;
  const dimDigits = S.ease('22.12s', 12);
  // number line
  const NX = 160, NW = 680, NY = 700;
  const nx = (v: number) => NX + ((v + 2) / 4) * NW;
  const dot = S.ease('26.16s', 10);
  const snap = S.sp('26.96s', 0, {damping: 13, stiffness: 160});
  const dv = S.on('26.96s') ? lerp(-5 / 3, -1, snap) : -5 / 3;
  const cross = S.ease('32.96s', 12);
  // the sign travelling from the left operand to the result
  const tr = S.ease('41.52s', 50, 26);
  return (
    <>
      <H at={0} color={C.gold}>Floats and arithmetic</H>
      <RustCard x={100} y={250} s={30} at="3.20s" lineAt={['3.20s', '4.68s']} code={'let x = 2.0;      // f64\nlet y: f32 = 3.0; // f32'} />
      {S.on('6.24s') ? <div style={{position: 'absolute', left: 620, top: 250 + 22 + 6, opacity: S.ease('6.24s', 10), transform: `translateX(${(1 - S.ease('6.24s', 10)) * 30}px)`}}><Chip color={C.teal} size={26}>default</Chip></div> : null}
      <Cap at="11.40s" x={100} y={400} s={30} c={C.dim} wt={500}>f64 by default · IEEE-754</Cap>
      {/* the operations column */}
      {S.on('13.44s') ? <div style={{position: 'absolute', left: OX - 20, top: OY - 70, width: 840, height: 7 * RH + 100, borderRadius: 18, border: `2px solid ${rgba(C.slate, 0.4)}`, background: rgba(C.panel, 0.6), opacity: S.ease('13.44s', 12)}}>
        <div style={{position: 'absolute', left: 24, top: 16, ...txt(24, 700, C.dim), letterSpacing: 2, textTransform: 'uppercase'}}>results from a real run</div>
      </div> : null}
      {OPS.map((o, i) => {
        if (!S.on(o.at)) return null;
        const y = OY + i * RH;
        const lit = o.lit && S.on(o.lit) ? S.ease(o.lit, 10) * (o.out ? 1 - S.ease(o.out, 10) : 1) : 0;
        const travel = i === 6;
        const ex = o.l.length + 3;
        return (
          <div key={i} style={{position: 'absolute', left: OX, top: y, width: 800, height: RH - 10, opacity: S.ease(o.at, 10, i < 4 ? i * 3 : 0), borderRadius: 10, background: rgba(C.gold, 0.14 * lit)}}>
            <div style={{position: 'absolute', left: 16, top: 0, height: RH - 10, ...mono(FS, 600), lineHeight: `${RH - 10}px`}}>
              {travel ? <><span style={{opacity: tr > 0 && tr < 1 ? 0.35 : 1}}>{paintRust('-')}</span>{paintRust('43 % 5')}</> : paintRust(o.l)}
              <span style={{color: C.dim}}>{' → '}</span>
              {i === 3 ? <><span style={{color: C.gold}}>1.76</span><span style={{color: C.gold, opacity: 1 - 0.7 * dimDigits}}>08695652173911</span></>
                : travel ? <><span style={{color: C.gold, opacity: tr >= 1 ? 1 : 0}}>-</span><span style={{color: C.gold}}>3</span></>
                : <span style={{color: C.gold}}>{o.r}</span>}
            </div>
            {travel && tr > 0 && tr < 1 ? <div style={{position: 'absolute', left: 16 + lerp(0, ex, tr) * cw, top: Math.sin(Math.PI * tr) * 46, height: RH - 10, ...mono(FS, 800, C.gold), lineHeight: `${RH - 10}px`}}>-</div> : null}
          </div>
        );
      })}
      <Cap at="44.16s" x={OX} y={OY + 7 * RH + 50} s={30} c={C.gold} wt={700}>a remainder takes the sign of the left side</Cap>
      {/* chalk number line with a magnet at zero */}
      {S.on('26.16s') ? (
        <div style={{position: 'absolute', left: 100, top: 520, width: 800, height: 300, borderRadius: 16, background: BOARD, border: `10px solid ${WOOD}`, boxSizing: 'border-box', opacity: S.ease('26.16s', 12)}} />
      ) : null}
      {S.on('26.16s') ? (
        <>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
            <ChalkPath d={`M${NX - 20},${NY} L${NX + NW + 20},${NY}`} p={S.ease('26.16s', 14)} w={5} />
            {[-2, -1, 0, 1, 2].map(t => <ChalkPath key={t} d={`M${nx(t)},${NY - 16} L${nx(t)},${NY + 16}`} p={S.ease('26.16s', 10, 4)} w={4} />)}
            <ChalkPath d={`M${nx(-2) - 26},${NY - 26} L${nx(-2) + 26},${NY + 26} M${nx(-2) + 26},${NY - 26} L${nx(-2) - 26},${NY + 26}`} p={cross} w={6} c={'#ff9a9a'} />
            <circle cx={nx(0)} cy={NY - 50} r={26} fill="#c0392b" stroke="#7a1f16" strokeWidth={3} opacity={S.ease('26.16s', 10, 6)} />
            <circle cx={nx(0) - 7} cy={NY - 57} r={7} fill="rgba(255,255,255,0.35)" opacity={S.ease('26.16s', 10, 6)} />
            {dot > 0 ? <circle cx={nx(dv)} cy={NY} r={14} fill={C.gold} opacity={dot} /> : null}
          </svg>
          {[-2, -1, 0, 1, 2].map(t => <div key={t} style={{position: 'absolute', left: nx(t) - 40, top: NY + 26, width: 80, textAlign: 'center', ...chalk(32, 600), opacity: S.ease('26.16s', 10, 4)}}>{t < 0 ? `−${-t}` : t}</div>)}
          <div style={{position: 'absolute', left: nx(dv) - 80, top: NY - 66, width: 160, textAlign: 'center', ...chalk(28, 600), color: C.gold, opacity: dot * (1 - S.ease('26.96s', 8))}}>−1.67</div>
          <Illus x={720} y={540} at="26.16s" />
          <div style={{position: 'absolute', left: 130, top: 540, ...chalk(28, 600), opacity: S.ease('26.16s', 12)}}>toward zero</div>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S2-8 bool and char
const SCRIPTS = ['A z ß π Ж ع अ 中 あ 한 ℤ Ω ñ ç', 'ψ ש ก ሀ Ꭰ ᚠ ∑ € ø ł ő ž Δ λ', '日 本 ü é ĸ ð þ Ѯ ﬁ ∞ ≠ ★ ♪ Я', 'ب ت ث ج 字 文 ㅎ ㄱ ア ン ق ক ம ગ'];
const Badge: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 80, o = 1}) => o <= 0 ? null : (
  <svg style={{position: 'absolute', left: x, top: y, opacity: o, overflow: 'visible'}} width={s} height={s} viewBox="0 0 100 100">
    <circle cx={50} cy={50} r={48} fill={rgba(C.gold, 0.15)} stroke={C.gold} strokeWidth={3} />
    <path d="M22,40 L26,14 L44,30 Q50,28 56,30 L74,14 L78,40 Q84,72 50,80 Q16,72 22,40 Z" fill="#f2c14e" stroke="#8a6a20" strokeWidth={2.5} />
    <path d="M33,44 c-3,-6 6,-8 6,-2 c0,-6 9,-4 6,2 l-6,7 z" fill="#ff5b6e" />
    <path d="M55,44 c-3,-6 6,-8 6,-2 c0,-6 9,-4 6,2 l-6,7 z" fill="#ff5b6e" />
    <path d="M40,62 Q50,70 60,62" fill="none" stroke="#5a3f10" strokeWidth={3} strokeLinecap="round" />
  </svg>
);
export const F16: React.FC = () => {
  const S = useS();
  const BX = 100, BY = 240, BW = 560, BH = 380;
  const KX = 700, KW = 600;
  const GX = 1360, GY = 250, GS = 440, GR = 200;
  const g0 = S.at('12.72s'), g1 = S.at('18.80s');
  const sphOn = S.f >= g0 && S.f < g1;
  const wrap = interpolate(S.f, [g0 + 8, g0 + 34], [0, 1], {...CL, easing: (x: number) => 1 - (1 - x) ** 3});
  const radius = Math.max(1, Math.min(1000, lerp(1000, GR, wrap)));
  const rotY = interpolate(S.f, [g0, g1], [0, 70], CL);
  const after = interpolate(S.f, [g1 - 10, g1], [0, 1], CL);
  const slideIn = S.ease('12.72s', 12);
  const fly = (k: string) => S.ease(k, 16);
  const strip = (
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #17324f, #1f4a6e 50%, #17324f)'}}>
      {SCRIPTS.map((r, i) => <div key={i} style={{position: 'absolute', left: -20 - i * 30, top: 24 + i * 104, whiteSpace: 'nowrap', fontFamily: 'Figtree, "Noto Sans", sans-serif', fontSize: 52, fontWeight: 700, color: i % 2 ? '#ffe2a6' : '#f3efe6', letterSpacing: 4}}>{r} {r}</div>)}
    </div>
  );
  const lineY = (i: number) => BY + 230 + i * 56;
  return (
    <>
      <H at={0} color={C.violet}><span style={{fontFamily: monoStack(MONO)}}>bool</span> and <span style={{fontFamily: monoStack(MONO)}}>char</span></H>
      {/* bool */}
      {S.on('2.08s') ? (
        <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: BH, opacity: S.ease('2.08s', 12), borderRadius: 20, background: C.panel, border: `2.5px solid ${rgba(C.blue, 0.6)}`, borderTop: `6px solid ${C.blue}`}}>
          <div style={{position: 'absolute', left: 30, top: 20, ...mono(46, 700, C.teal)}}>bool</div>
          <div style={{position: 'absolute', left: 30, top: 100, ...mono(32, 500), opacity: S.ease('2.96s', 10)}}>{paintRust('let t = true;')}</div>
          <div style={{position: 'absolute', left: 30, top: 152, ...mono(32, 500), opacity: S.ease('3.52s', 10)}}>{paintRust('let f: bool = false;')}</div>
          <div style={{position: 'absolute', left: 30, top: 250, width: 76, height: 76, borderRadius: 10, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.15), opacity: S.ease('4.80s', 10)}} />
          <div style={{position: 'absolute', left: 130, top: 266, ...txt(34, 700, C.text), opacity: S.ease('4.80s', 10)}}>1 byte</div>
        </div>
      ) : null}
      {/* char */}
      {S.on('8.16s') ? (
        <div style={{position: 'absolute', left: KX, top: BY, width: KW, height: BH, opacity: S.ease('8.16s', 12), borderRadius: 20, background: C.panel, border: `2.5px solid ${rgba(C.violet, 0.6)}`, borderTop: `6px solid ${C.violet}`}}>
          <div style={{position: 'absolute', left: 30, top: 20, ...mono(46, 700, C.teal)}}>char</div>
          {[0, 1, 2, 3].map(k => <div key={k} style={{position: 'absolute', left: 30 + k * 64, top: 96, width: 54, height: 54, borderRadius: 8, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.15), opacity: S.ease('11.04s', 10, k * 2)}} />)}
          <div style={{position: 'absolute', left: 300, top: 98, width: 280, ...txt(26, 600, C.text), whiteSpace: 'normal', lineHeight: 1.15, opacity: S.ease('11.04s', 10, 8)}}>4 bytes · one Unicode scalar value</div>
          <div style={{position: 'absolute', left: 30, top: 200, ...mono(32, 500), opacity: S.ease('15.20s', 8, 14)}}>{paintRust("let c = 'z';")}</div>
          <div style={{position: 'absolute', left: 30, top: 256, ...mono(32, 500), opacity: S.ease('16.72s', 8, 14)}}>{paintRust("let z: char = 'ℤ';")}</div>
          <Badge x={430} y={196} s={110} o={S.ease('18.16s', 12)} />
        </div>
      ) : null}
      {/* the globe of characters */}
      {S.on('12.72s') ? (
        <>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: S.ease('12.72s', 12)}} width={1920} height={1080}>
            <path d={`M${GX + GS / 2 - 235},${GY + GS / 2 + 40} A240,240 0 0,0 ${GX + GS / 2 + 40},${GY + GS / 2 + 236}`} fill="none" stroke={WOOD} strokeWidth={12} strokeLinecap="round" />
            <rect x={GX + GS / 2 - 8} y={GY + GS / 2 + 236} width={16} height={60} fill={WOOD} />
            <rect x={GX + GS / 2 - 90} y={GY + GS / 2 + 292} width={180} height={22} rx={8} fill={WOOD} />
          </svg>
          {sphOn ? (
            <Fx x={GX} y={GY} w={GS} h={GS} effects={[sphere({radius, rotationX: 12, rotationY: rotY, rotationZ: -18, position: [0.5, 0.5], render: 'front', shading: 0.45})]} style={{opacity: Math.max(0.01, (1 - after) * slideIn)}}>
              {strip}
            </Fx>
          ) : null}
          {after > 0 ? (
            <div style={{position: 'absolute', left: GX + GS / 2 - GR, top: GY + GS / 2 - GR, width: 2 * GR, height: 2 * GR, borderRadius: '50%', overflow: 'hidden', opacity: after, transform: 'rotate(-18deg)'}}>
              <div style={{position: 'absolute', left: GR - GS / 2, top: GR - GS / 2, width: GS, height: GS}}>{strip}</div>
              <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: 'radial-gradient(circle at 38% 35%, transparent 45%, rgba(0,0,0,0.6) 100%)'}} />
            </div>
          ) : null}
          <Illus x={GX + GS - 170} y={GY + GS + 120} />
        </>
      ) : null}
      {/* z and ℤ lift off the globe into the card */}
      {[['15.20s', 'z', 0], ['16.72s', 'ℤ', 1]].map(([k, ch, i]) => {
        const p = fly(k as string);
        if (p <= 0 || p >= 1) return null;
        return <div key={ch as string} style={{position: 'absolute', left: lerp(GX + GS / 2 - 20, KX + 30 + 9 * 19.2, p), top: lerp(GY + GS / 2 - 40, BY + 200 + (i as number) * 56 - 10, p) + Math.sin(Math.PI * p) * 110 * (i as number), ...mono(lerp(80, 32, p), 800, C.gold), textShadow: '0 4px 14px #000'}}>{ch}</div>;
      })}
      {/* quotes */}
      <Cap at="20.24s" x={BX} y={650} s={34} wt={600}><RS t="'z'" s={36} /> is a <span style={{fontFamily: monoStack(MONO), color: C.teal}}>char</span></Cap>
      <Cap at="21.36s" x={BX + 420} y={650} s={34} wt={600}><RS t={'"z"'} s={36} /> is a string</Cap>
      {/* valid values */}
      {S.on('26.56s') ? (
        <div style={{position: 'absolute', left: BX, top: 740, display: 'flex', alignItems: 'center', gap: 0, opacity: S.ease('26.56s', 12)}}>
          <div style={{padding: '10px 22px', borderRadius: '12px 0 0 12px', border: `2.5px solid ${C.violet}`, background: rgba(C.violet, 0.14), ...mono(28, 600)}}>U+0000 … U+D7FF</div>
          <div style={{width: 150, height: 54, background: `repeating-linear-gradient(45deg, ${rgba(C.slate, 0.25)} 0 8px, transparent 8px 16px)`, border: `2px dashed ${rgba(C.slate, 0.4)}`, boxSizing: 'border-box'}} />
          <div style={{padding: '10px 22px', borderRadius: '0 12px 12px 0', border: `2.5px solid ${C.violet}`, background: rgba(C.violet, 0.14), ...mono(28, 600)}}>U+E000 … U+10FFFF</div>
        </div>
      ) : null}
      {S.on('28.08s') ? (
        <div style={{position: 'absolute', left: BX, top: 860, width: 1720, height: 100, borderRadius: 16, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.1), display: 'flex', alignItems: 'center', paddingLeft: 36, boxSizing: 'border-box', opacity: S.ease('28.08s', 12), ...txt(36, 700, C.text)}}>
          <span style={{color: C.gold, marginRight: 18}}>caution:</span> what a person sees as one character can take several <span style={{fontFamily: monoStack(MONO), color: C.teal, marginLeft: 12}}>char</span>s
        </div>
      ) : null}
    </>
  );
};
