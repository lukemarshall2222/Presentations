// Scenes for section 7: Pulse-width modulation (S7-1 … S7-5)
import React from 'react';
import {blur} from '@remotion/effects/blur';
import {C, rgba, useS, In, H, Svg, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {Board, Scope, pwm, sqEdges, CodeCard, Mkt, Lb, Tx, Draw, Pill, Header, Footnote, Sluice, Wheel, Led, lerp, clamp01, mix, txt, usePulse} from '../motifs';

/** Filled PWM pulses (for shading the high share). */
const pwmFill = (x0: number, x1: number, yHi: number, yLo: number, p: number, duty: number) => {
  let d = '';
  for (let t = x0; t < x1; t += p) { const e = Math.min(x1, t + duty * p); if (e > t) d += `M${t},${yLo} L${t},${yHi} L${e},${yHi} L${e},${yLo} Z `; }
  return d;
};

// S7-1: a sluice gate only open or shut, beating so the wheel settles at the average
export const F21: React.FC = () => {
  const S = useS();
  const flood = S.ease('2.64s', 14) * (1 - S.ease('s1', 30));
  // gate: open on "on", shut on "off", beat from "fast," ; duty 50% then share from "long", 20% from "period."
  const beatF = 10;
  let duty = 0.5;
  if (S.on('15.44s')) duty = 0.7;
  if (S.on('23.04s')) duty = 0.2;
  const ph = (S.f % beatF) / beatF;
  let open = 0;
  if (S.on('11.84s')) open = S.ease('11.84s', 6);
  if (S.on('12.56s')) open = 1 - S.ease('12.56s', 6);
  if (S.on('14.00s')) open = ph < duty ? 1 : 0;
  const avg = S.on('14.00s') ? duty : open;
  // wheel speed follows the average
  const wAng = (() => { let a = 0; const f0 = S.at('11.84s'); for (let f = f0; f < S.f; f += 1) { const fr = f; let o = 0; if (fr >= S.at('14.00s')) o = fr >= S.at('23.04s') ? 0.2 : fr >= S.at('15.44s') ? 0.7 : 0.5; else if (fr >= S.at('12.56s')) o = 0; else o = 1; a += o * 6; } return a; })();
  const LX0 = 300, LX1 = 1360, P = 106;
  const lanes = [{d: 0.2, y: 712, at: '20.72s', l: '20%'}, {d: 0.5, y: 792, at: '24.44s', l: '50%'}, {d: 0.8, y: 872, at: '29.12s', l: '80%'}];
  const LH = 50;
  const shade = S.ease('32.96s', 14);
  const avgL = S.ease('35.44s', 16);
  const glow = S.ease('37.40s', 14);
  return (
    <>
      <H color={C.gold} at="0.10s">Too bright: duty cycle</H>
      {flood > 0 ? <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 300px 470px, ${rgba('#bcd8ff', 0.85 * flood)} 0%, ${rgba(C.blue, 0.55 * flood)} 25%, ${rgba(C.blue, 0.12 * flood)} 75%)`}} /> : null}
      <Svg>
        <Led x={300} y={470} r={44} on={S.on('s1') ? 0.4 + 0.6 * (S.on('14.00s') ? avg : open) : 1} />
        {S.on('10.80s') ? <g opacity={S.ease('10.80s', 14)}>
          <Sluice x={700} y={600} open={open} />
          <Wheel x={1000} y={510} r={90} ang={wAng} water={0} />
        </g> : null}
        <Scope x={100} y={680} w={1720} h={260} o={S.ease('s2', 14)} />
        {lanes.map((ln, i) => S.on(ln.at) ? <g key={i}>
          {shade > 0 ? <path d={pwmFill(LX0, LX1, ln.y, ln.y + LH, P, ln.d)} fill={rgba(C.gold, 0.22 * shade)} /> : null}
          <Draw d={pwm(LX0, LX1, ln.y, ln.y + LH, P, ln.d)} p={S.ease(ln.at, 22)} c={C.gold} w={4} />
          {avgL > 0 ? <line x1={LX0} y1={ln.y + LH * (1 - ln.d)} x2={LX0 + (LX1 - LX0) * avgL} y2={ln.y + LH * (1 - ln.d)} stroke={C.text} strokeWidth={3} strokeDasharray="10 7" /> : null}
          {glow > 0 ? <Led x={1410} y={ln.y + 20} r={16} on={ln.d * glow} /> : null}
        </g> : null)}
        {S.on('39.44s') ? <g opacity={S.ease('39.44s', 12)}><line x1={1480} y1={762} x2={1780} y2={762} stroke={C.gold} strokeWidth={4} /></g> : null}
        {S.on('42.08s') ? <g opacity={S.ease('42.08s', 12)}><line x1={1480} y1={850} x2={1780} y2={850} stroke={C.gold} strokeWidth={4} /></g> : null}
      </Svg>
      {S.on('10.80s') ? <Illus x={480} y={380} /> : null}
      <Lb at="12.56s" out="14.00s" x={700} y={640} s={28} c={C.text} align="center" w={500}>a pin: on or off</Lb>
      <Lb at="16.96s" x={1480} y={470} s={34} c={C.gold} wt={700} align="center" w={700}>pulse-width modulation (PWM)</Lb>
      {lanes.map((ln, i) => <Lb key={i} at={ln.at} x={120} y={ln.y + 8} s={28} c={C.gold} mono>{ln.l}</Lb>)}
      <Lb at="26.16s" x={1360} y={650} s={26} c={C.text} it align="right" w={600}>50%: the plain timer toggle</Lb>
      <Lb at="32.96s" x={LX0} y={650} s={30} c={C.gold} wt={700} w={400}>duty cycle</Lb>
      <Lb at="35.44s" x={LX0 + 260} y={650} s={26} c={C.text}>- - average</Lb>
      <Lb at="39.44s" x={1480} y={712} s={26} c={C.text}>0%: pin held low</Lb>
      <Lb at="42.08s" x={1480} y={866} s={26} c={C.text}>100%: pin held high</Lb>
      <Mkt at="3.36s" x={1220} y={230} w={600}>
        <div style={{...txt(34, 700, C.text), marginBottom: 12}}>too bright</div>
        <div style={{display: 'flex', gap: 12, height: 52}}>
          {[['100%', '6.80s'], ['80%', '7.68s'], ['70%', '8.44s'], ['50%', '9.36s']].map(([t, k]) => S.on(k) ? <div key={t} style={{opacity: S.ease(k, 10)}}><Pill c={C.blue} s={28} mono>{t}</Pill></div> : null)}
        </div>
      </Mkt>
      <Footnote />
    </>
  );
};

// S7-2: one 200-tick bar with a divider sliding to the blank (pause)
export const F22: React.FC = () => {
  const S = useS();
  const BX0 = 200, BX1 = 1400, BY = 640, BH = 60;
  const bar = S.ease('21.52s', 18);
  const div = S.on('31.63s') ? lerp(0.5, 0.8, S.ease('31.63s', 18)) : 0.5;
  const ghost = S.ease('24.64s', 10);
  const halves = S.ease('35.03s', 12);
  const bp = (S.on('27.04s') && !S.on('27.64s')) ? Math.sin(clamp01(S.lin('27.04s', 16)) * Math.PI) : 0;
  const blank = (n: string, k: string) => S.on(k) ? <span style={{color: C.gold, fontWeight: 700}}>{n}</span> : <span style={{color: C.gold, background: rgba(C.gold, 0.25 * bp), borderRadius: 6}}>___</span>;
  return (
    <>
      <H color={C.rose} at="0.10s">Pause: PWM from two interrupts</H>
      <Header />
      <Ring x={1760} y={190} />
      <In at="0.72s" x={100} y={240} w={1100}>
        <div style={{display: 'inline-block', padding: '14px 22px', borderRadius: 14, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.1), ...txt(32, 700, C.text, true)}}>
          20 Hz: prescaler 1,000 · <span style={{color: S.on('9.68s') ? C.gold : C.text}}>compare 200</span>
        </div>
      </In>
      <Lb at="6.64s" x={100} y={326} s={30} c={C.text} mono>4,000,000 / 1,000 = 4,000 ticks a second</Lb>
      {[1, 2].map(i => (
        <In key={i} at="11.28s" d={i === 2 ? 4 : 0} x={100} y={390 + (i - 1) * 84} w={1300}>
          <div style={{boxSizing: 'border-box', padding: '12px 22px', borderRadius: 14, background: '#1b1520', border: `3px solid ${rgba(C.rose, S.on(i === 1 ? '13.84s' : '18.08s') ? 1 : 0.4)}`, ...txt(30, 500, C.text, true), whiteSpace: 'pre'}}>
            {i === 1 ? <>timer interrupt 1:  LED on;  compare = {blank('160', '31.63s')};  reset timer</> : <>timer interrupt 2:  LED off; compare = {blank('40', '33.39s')};  reset timer</>}
          </div>
        </In>
      ))}
      <Svg>
        {bar > 0 ? <g opacity={bar}>
          <rect x={BX0} y={BY} width={(BX1 - BX0)} height={BH} rx={10} fill={rgba(C.gold, 0.12)} stroke={C.gold} strokeWidth={3} />
          {halves > 0 ? <rect x={BX0} y={BY} width={(BX1 - BX0) * div} height={BH} rx={10} fill={rgba(C.gold, 0.75 * halves)} /> : null}
          {Array.from({length: 21}, (_, i) => <line key={i} x1={BX0 + i * (BX1 - BX0) / 20} y1={BY + BH} x2={BX0 + i * (BX1 - BX0) / 20} y2={BY + BH + (i % 10 === 0 ? 16 : 8)} stroke={rgba(C.gold, 0.7)} strokeWidth={2} />)}
          {ghost > 0 ? <line x1={BX0 + (BX1 - BX0) * div} y1={BY - 16} x2={BX0 + (BX1 - BX0) * div} y2={BY + BH + 16} stroke={S.on('31.63s') ? C.text : rgba(C.text, 0.5)} strokeWidth={5} strokeDasharray={S.on('31.63s') ? undefined : '8 6'} opacity={ghost} /> : null}
        </g> : null}
        {S.on('36.35s') ? <path d={`M${BX0},${BY - 30} L${BX0},${BY - 44} L${BX1},${BY - 44} L${BX1},${BY - 30}`} stroke={C.gold} strokeWidth={4} fill="none" opacity={S.ease('36.35s', 10)} /> : null}
      </Svg>
      <Lb at="21.52s" x={BX0} y={BY + BH + 22} s={24} c={C.dim} mono align="center" w={100}>0</Lb>
      <Lb at="21.52s" x={BX1} y={BY + BH + 22} s={24} c={C.dim} mono align="center" w={100}>200</Lb>
      <Lb at="31.63s" x={BX0 + (BX1 - BX0) * 0.8} y={BY + BH + 22} s={24} c={C.text} mono align="center" w={100}>160</Lb>
      <Lb at="36.35s" x={(BX0 + BX1) / 2} y={BY - 92} s={30} c={C.gold} align="center" w={600}>200 ticks{S.on('39.31s') ? ' = 50 ms' : ''}</Lb>
      <Lb at="41.39s" x={BX0 + (BX1 - BX0) * 0.4} y={BY + 12} s={30} c={C.bg} wt={800} align="center" w={400}>on 40 ms</Lb>
      <Lb at="42.67s" x={BX0 + (BX1 - BX0) * 0.9} y={BY + 12} s={26} c={C.text} wt={700} align="center" w={300}>off 10 ms</Lb>
      <In at="27.04s" x={BX0} y={790} w={1300}>
        <div style={{...txt(34, 600, C.text), whiteSpace: 'normal'}}>Keep the 200-tick cycle with the LED on 80% of it. <span style={{color: C.gold}}>What goes in each blank?</span></div>
      </In>
      <Footnote />
    </>
  );
};

// S7-3: a crowded PWM trace blurred into a flat band at its average (blur)
export const F23: React.FC = () => {
  const S = useS();
  const pulse = usePulse();
  const X0 = 460, X1 = 1800, HI = 380, LO = 620, FY = 330, FH = 340;
  const shrink = S.ease('6.48s', 40);
  const P = lerp(260, 30, shrink);
  const blurR = S.ease('8.32s', S.at('9.40s') - S.at('8.32s'));
  const fxOn = S.on('8.32s') && !S.on('10.90s');
  const band = S.on('10.90s');
  const slowOn = S.on('1.36s') && !S.on('6.48s');
  const cyc = 260;
  const head = slowOn ? ((S.f - S.at('1.36s')) * 9) % (X1 - X0) : 0;
  const ledOn = slowOn ? (((head) % cyc) / cyc < 0.8 ? 1 : 0) : (S.on('10.00s') ? 0.55 : S.on('6.48s') ? 0.55 + 0.45 * (Math.floor(S.f / 2) % 2) : 1);
  const AV = LO - (LO - HI) * 0.8;
  const cnt = S.on('19.52s') ? Math.round(lerp(40, 400, S.ease('19.52s', 24))) : S.on('17.04s') ? 40 : 0;
  const dimEnd = S.ease('25.44s', 14);
  return (
    <>
      <H color={C.gold} at="0.10s">Flashes, or too many interrupts</H>
      <Svg>
        <Led x={250} y={500} r={64} on={ledOn} />
        {slowOn ? <line x1={X0 + head} y1={HI - 30} x2={X0 + head} y2={LO + 20} stroke={rgba(C.text, 0.5)} strokeWidth={2} /> : null}
        {S.on('4.40s') && !S.on('6.48s') ? Array.from({length: 6}, (_, k) => <rect key={k} x={X0 + k * cyc} y={HI - 40} width={cyc * 0.8} height={14} rx={7} fill={rgba(C.blue, 0.6 * S.ease('4.40s', 10))} />) : null}
        {S.on('14.48s') && !band ? null : null}
      </Svg>
      {/* the trace, on its own layer */}
      {!band ? <Fx x={X0 - 20} y={FY} w={X1 - X0 + 40} h={FH} effects={fxOn ? [blur({radius: Math.max(0, 60 * blurR), horizontal: true, vertical: false})] : []}>
        <svg width={X1 - X0 + 40} height={FH} style={{position: 'absolute', left: 0, top: 0}}>
          <g transform={`translate(${20 - X0} ${-FY})`}>
            <path d={pwmFill(X0, X1, HI, LO, P, 0.8)} fill={rgba(C.gold, 0.35)} />
            <path d={pwm(X0, X1, HI, LO, P, 0.8)} fill="none" stroke={C.gold} strokeWidth={5} />
          </g>
        </svg>
      </Fx> : null}
      <Svg>
        {band ? <g>
          <rect x={X0} y={HI} width={X1 - X0} height={LO - HI} fill={rgba(C.gold, 0.28 * 1)} />
          <line x1={X0} y1={AV} x2={X1} y2={AV} stroke={C.gold} strokeWidth={6} />
        </g> : null}
        {S.on('14.48s') ? Array.from({length: 10}, (_, k) => { const x = X0 + k * 134; return <g key={k} opacity={S.ease('14.48s', 10, k)}><line x1={x} y1={LO + 20} x2={x} y2={LO + 50} stroke={C.rose} strokeWidth={4} /><line x1={x + 107} y1={LO + 20} x2={x + 107} y2={LO + 50} stroke={C.rose} strokeWidth={4} /></g>; }) : null}
      </Svg>
      <Lb at="1.36s" out="6.48s" x={X0} y={HI - 100} s={32} c={C.text}>20 cycles a second: you see it flash</Lb>
      <Lb at="5.52s" out="6.48s" x={1300} y={HI - 100} s={32} c={C.dim}><span style={{color: C.dim, textDecoration: 'line-through', textDecorationColor: C.red, textDecorationThickness: 4}}>dim</span></Lb>
      <Lb at="10.00s" x={250} y={610} s={28} c={C.text} align="center" w={400} it>steady, dim glow</Lb>
      <Lb at="10.90s" x={X1} y={AV - 50} s={28} c={C.gold} align="right" w={500}>average: 80%</Lb>
      <Lb at="14.48s" x={X0} y={LO + 58} s={26} c={C.rose}>two interrupts per cycle</Lb>
      {/* the interrupt counter */}
      <In at="12.08s" x={1200} y={740} w={620} dim="25.44s">
        <div style={{boxSizing: 'border-box', padding: '16px 24px', borderRadius: 16, border: `3px solid ${C.rose}`, background: rgba(C.rose, 0.08), display: 'flex', alignItems: 'center', gap: 22}}>
          <div style={txt(64, 700, C.rose, true)}>{cnt}</div>
          <div style={{...txt(26, 600, C.text), whiteSpace: 'normal'}}>interrupts a second{S.on('17.04s') ? <span style={{color: C.dim}}>{S.on('19.52s') ? ' (200 cycles)' : ' (20 cycles)'}</span> : null}</div>
        </div>
      </In>
      <In at="22.60s" x={100} y={780} w={1060} dim="25.44s">
        <div style={{...txt(26, 600, C.text), marginBottom: 8}}>processor time spent answering the timer</div>
        <div style={{height: 26, borderRadius: 13, background: rgba(C.rose, 0.15), border: `2px solid ${rgba(C.rose, 0.6)}`}}><div style={{width: `${60 * S.ease('22.60s', 30)}%`, height: '100%', borderRadius: 13, background: C.rose}} /></div>
      </In>
      <Illus x={1600} y={290} t="schematic" at="0.16s" />
      <Footnote />
    </>
  );
};

/** A sawtooth drawn up to x = upTo. Ramps of length P from yLo to yHi, starting at x0. */
const saw = (x0: number, P: number, n: number, yLo: number, yHi: number, upTo: number) => {
  let d = `M${x0},${yLo}`;
  for (let k = 0; k < n; k++) {
    const a = x0 + k * P, b = a + P;
    if (upTo <= a) break;
    const e = Math.min(b, upTo);
    d += ` L${e},${lerp(yLo, yHi, (e - a) / P)}`;
    if (upTo > b + 0.5) d += ` L${b},${yLo}`;
  }
  return d;
};

// S7-4: a sawtooth tripping two lilac levels, A resetting and B dropping the pin
export const F24: React.FC = () => {
  const S = useS();
  const SX = 780, P = 300, Y0 = 600, YA = 300; // count 0 at Y0, A = 100 at YA
  const yB = (b: number) => Y0 + (YA - Y0) * b / 100;
  const OH = 680, OL = 760;
  // how far the sawtooth has drawn
  let upTo = SX;
  upTo = lerp(SX, SX + P - 2, S.ease('8.72s', S.at('12.56s') - S.at('8.72s'), 0));
  if (S.on('14.16s')) upTo = SX + P + 2;
  if (S.on('18.08s')) upTo = lerp(SX + P + 2, SX + 2 * P + 2, S.ease('18.08s', 40));
  if (S.on('25.68s')) upTo = Math.max(upTo, SX + 2 * P + 2);
  if (S.on('30.80s')) upTo = lerp(SX + 2 * P + 2, 1800, S.ease('30.80s', 60));
  const bOn = S.on('24.72s');
  // output lane: low before the first reset; then high, dropping at B (once B is in use)
  const outEdges: number[] = [];
  for (let k = 1; k < 5; k++) { const r = SX + k * P; outEdges.push(r); if (bOn) outEdges.push(r + 0.8 * P); }
  const outUp = S.on('15.76s') ? Math.max(upTo, SX + P) : SX;
  const shade = S.ease('27.84s', 14);
  return (
    <>
      <H color={C.lilac} at="0.10s">PWM in hardware</H>
      <Header />
      {/* the cabinet, compare split into A and B */}
      <In at="0.10s" x={100} y={250} w={600}>
        <div style={{boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${C.slate}`, background: '#22262f', padding: '16px 20px'}}>
          {['COUNTER', ...(S.on('1.12s') ? ['COMPARE A', 'COMPARE B'] : ['COMPARE'])].map((r, i) => (
            <div key={r} style={{display: 'flex', alignItems: 'center', gap: 14, height: 62}}>
              <div style={{width: 200, ...txt(26, 700, C.lilac, true)}}>{r}</div>
              <div style={{...txt(28, 700, C.text, true), border: `2px solid ${C.lilac}`, borderRadius: 8, padding: '2px 12px', minWidth: 70, textAlign: 'center', background: rgba(C.lilac, 0.15)}}>{i === 1 && S.on('10.88s') ? '100' : i === 2 && S.on('21.04s') ? '80' : i === 0 ? '…' : ' '}</div>
              {S.on('3.68s') && i > 0 ? <div style={{...txt(22, 600, C.copper), opacity: S.ease('3.68s', 10, i * 4)}}>{i === 1 ? 'reset · pin high' : 'pin low'}</div> : null}
            </div>
          ))}
        </div>
      </In>
      <In at="0.10s" x={100} y={520} w={600}>
        <div style={{boxSizing: 'border-box', borderRadius: 16, border: `2px solid ${rgba(C.blue, 0.6)}`, borderTop: `6px solid ${C.blue}`, background: '#121725', padding: '14px 20px', height: 120}}>
          {S.on('6.64s') ? <div style={{...txt(30, 700, C.blue), opacity: S.ease('6.64s', 10)}}>no code</div> : [200, 300, 240].map((w, k) => <div key={k} style={{width: w, height: 12, borderRadius: 6, background: rgba(C.blue, 0.5), marginBottom: 14}} />)}
        </div>
      </In>
      <In at="30.80s" x={100} y={680} w={600}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <div style={{width: 60, height: 6, background: rgba(C.rose, 0.25)}} />
          <span style={txt(28, 600, C.dim)}>interrupts:</span>
          <span style={txt(36, 700, C.rose, true)}>0</span>
        </div>
      </In>
      <Svg>
        <Scope x={740} y={240} w={1080} h={570} o={S.ease('8.72s', 14)} />
        {S.on('10.88s') ? <g opacity={S.ease('10.88s', 10)}><line x1={760} y1={YA} x2={1800} y2={YA} stroke={C.lilac} strokeWidth={4} /></g> : null}
        {S.on('21.04s') ? <g opacity={S.ease('21.04s', 10)}><line x1={760} y1={yB(80)} x2={1800} y2={yB(80)} stroke={C.lilac} strokeWidth={4} strokeDasharray="14 8" /></g> : null}
        {S.on('8.72s') ? <path d={saw(SX, P, 4, Y0, YA, upTo)} fill="none" stroke={C.gold} strokeWidth={5} strokeLinejoin="round" /> : null}
        {S.on('12.56s') && !S.on('14.16s') ? <circle cx={SX + P} cy={YA} r={14} fill="none" stroke={C.gold} strokeWidth={4} /> : null}
        {S.on('22.48s') ? [0, 1, 2, 3].map(k => SX + k * P + 0.8 * P < upTo ? <circle key={k} cx={SX + k * P + 0.8 * P} cy={yB(80)} r={10} fill={C.lilac} opacity={S.ease('22.48s', 10)} /> : null) : null}
        {/* output lane */}
        {S.on('8.72s') ? <g opacity={S.ease('8.72s', 14)}>
          {shade > 0 ? <path d={pwmFill(SX + P, Math.min(outUp, 1800), OH, OL, P, 0.8)} fill={rgba(C.gold, 0.25 * shade)} /> : null}
          <path d={sqEdges(SX, Math.min(Math.max(outUp, SX + 1), 1800), OH, OL, outEdges)} fill="none" stroke={C.gold} strokeWidth={5} />
        </g> : null}
        {S.on('18.08s') ? <g opacity={S.ease('18.08s', 12)}>
          <path d={`M${SX + P},${OL + 22} L${SX + P},${OL + 36} L${SX + 2 * P},${OL + 36} L${SX + 2 * P},${OL + 22}`} stroke={C.gold} strokeWidth={4} fill="none" />
        </g> : null}
      </Svg>
      <Lb at="8.72s" x={760} y={250} s={24} c={C.dim}>count</Lb>
      <Lb at="10.88s" x={1800} y={YA - 44} s={30} c={C.lilac} mono align="right" w={300}>A = 100</Lb>
      <Lb at="21.04s" x={1800} y={yB(80) - 44} s={30} c={C.lilac} mono align="right" w={300}>B = 80</Lb>
      <Lb at="15.76s" x={760} y={OH - 46} s={24} c={C.gold}>pin</Lb>
      <Lb at="18.08s" x={SX + 1.5 * P} y={OL + 40} s={26} c={C.gold} align="center" w={400}>A: the period</Lb>
      <Lb at="29.60s" x={SX + 2.4 * P} y={OH + 14} s={28} c={C.bg} wt={800} align="center" w={200}>80%</Lb>
      <Lb at="27.84s" x={SX + 3.4 * P} y={OL + 40} s={26} c={C.gold} align="center" w={400}>B: the duty cycle</Lb>
      <In at="34.40s" x={100} y={870} w={1720}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, ...txt(32, 600, C.gold, true)}}>
          <span style={{...txt(20, 700, C.dim), letterSpacing: 2, textTransform: 'uppercase', border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px'}}>for example</span>
          {S.on('38.16s') ? <span style={{color: C.gold}}>4 MHz ÷ (200 × 100)</span> : null}
          {S.on('40.92s') ? <span style={{color: C.gold}}>= 200 Hz switching</span> : null}
          {S.on('43.20s') ? <span style={{color: C.gold}}>· 5 ms a cycle</span> : null}
        </div>
      </In>
      <Footnote />
    </>
  );
};

// S7-5: the B trip line stepped down press by press; the LED breathing
export const F25: React.FC = () => {
  const S = useS();
  const pulse = usePulse();
  const press = pulse('6.44s', 10) + pulse('7.24s', 10) + pulse('11.20s', 10) + pulse('2.56s', 12);
  let B = 80;
  if (S.on('6.44s')) B = lerp(80, 70, S.ease('6.44s', 10));
  if (S.on('7.24s')) B = lerp(70, 50, S.ease('7.24s', 10));
  const full = S.on('11.20s') && !S.on('18.64s');
  const breath = S.on('18.64s') ? 0.5 + 0.45 * Math.sin((S.f - S.at('18.64s')) / 18) : -1;
  if (breath >= 0) B = 100 * breath;
  const duty = full ? 1 : B / 100;
  const ledLvl = S.on('9.36s') ? duty : 0.8;
  const SX = 780, P = 200, Y0 = 560, YA = 300;
  const yB = Y0 + (YA - Y0) * Math.min(B, 100) / 100;
  const OH = 600, OL = 650;
  const tri = S.ease('25.92s', 14), mixT = S.ease('28.92s', 20);
  const lv = [lerp(0.5, 0.15, mixT), lerp(0.5, 0.75, mixT), lerp(0.5, 0.65, mixT)];
  return (
    <>
      <H color={C.lilac} at="0.10s">One number per press</H>
      <Svg>
        <Board x={300} y={420} s={0.55} btn={press} led={ledLvl} pinLbl={false} timer={1} />
        <Scope x={760} y={230} w={1060} h={450} />
        <line x1={770} y1={YA} x2={1810} y2={YA} stroke={C.lilac} strokeWidth={3} />
        <line x1={770} y1={yB} x2={1810} y2={yB} stroke={C.lilac} strokeWidth={4} strokeDasharray="14 8" opacity={full ? 0.3 : 1} />
        <path d={saw(SX, P, 5, Y0, YA, 1800)} fill="none" stroke={rgba(C.gold, 0.7)} strokeWidth={4} />
        <path d={pwm(SX, 1800, OH, OL, P, duty)} fill="none" stroke={C.gold} strokeWidth={5} />
      </Svg>
      <Illus x={100} y={250} />
      <Lb at="0.10s" x={1800} y={YA - 42} s={26} c={C.lilac} mono align="right" w={200}>A</Lb>
      <In at="2.56s" x={520} y={250} w={220}>
        <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '8px 14px', borderRadius: 12, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.12 + 0.35 * S.ease('3.84s', 8)), boxShadow: S.on('3.84s') ? `0 0 26px ${rgba(C.lilac, 0.6)}` : undefined}}>
          <span style={txt(30, 700, C.lilac, true)}>B</span>
          <span style={txt(32, 700, C.text, true)}>{S.on('5.68s') ? (full ? '—' : String(Math.round(B))) : ''}</span>
        </div>
      </In>
      <Lb at="11.20s" out="18.64s" x={1800} y={OL + 8} s={26} c={C.gold} align="right" w={500}>100%: pin held on</Lb>
      <CodeCard at="14.56s" x={100} y={560} w={600} s={24} lines={[{t: 'if button pressed: write next B'}]} />
      <Lb at="14.56s" d={8} x={100} y={640} s={26} c={C.red}>✗ main never touches the LED</Lb>
      {/* s2: breathing and the tricolour LED */}
      <Svg>
        {tri > 0 ? <g opacity={tri}>
          <circle cx={1000} cy={820} r={48} fill={mix('#1d2a3d', C.teal, mixT)} stroke={mix(C.slate, C.teal, mixT)} strokeWidth={4} />
          {mixT > 0 ? <circle cx={1000} cy={820} r={90} fill={rgba(C.teal, 0.25 * mixT)} /> : null}
          {[C.red, C.green, C.blue].map((c, i) => <g key={i}><rect x={1080 + i * 34} y={870 - 100 * lv[i]} width={22} height={100 * lv[i]} rx={4} fill={c} /></g>)}
        </g> : null}
      </Svg>
      <Lb at="24.08s" x={800} y={720} s={30} c={C.text} it align="center" w={400}>the snoring fade</Lb>
      <Lb at="25.92s" x={1000} y={890} s={24} c={C.dim} align="center" w={300}>tricolour LED</Lb>
      {/* s3: cautions */}
      <In at="31.84s" x={1220} y={720} w={600}>
        <div style={{...txt(28, 600, C.text), whiteSpace: 'normal'}}>⚠ PWM pins: <span style={{color: S.on('36.32s') ? C.gold : C.text}}>usually a subset of the timer pins</span></div>
      </In>
      <In at="38.32s" x={1220} y={820} w={600}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <svg width={60} height={50}><rect x={4} y={8} width={40} height={34} rx={8} fill="#2b303b" stroke={C.slate} strokeWidth={3} /><line x1={44} y1={25} x2={58} y2={25} stroke={C.slate} strokeWidth={5} /></svg>
          <div style={{...txt(28, 600, C.text), whiteSpace: 'normal', width: 520}}>motors: their own flavours of PWM{S.on('41.68s') ? <span style={{color: C.copper}}> + extra hardware</span> : null}</div>
        </div>
      </In>
      <Footnote />
    </>
  );
};
