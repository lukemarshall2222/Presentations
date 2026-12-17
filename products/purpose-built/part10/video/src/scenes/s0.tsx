// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {glow} from '@remotion/effects/glow';
import {C, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Mcu, LoopRing, Chicken, Button, CodeCard, lapAng, ringPt, qpath, qpt, lerp, clamp01, mix, txt, pinY, Draw, Tx, Pill} from '../motifs';

// S0-1: the token frozen mid-lap, a notch cut where it stopped, a hop to a one-line handler and back
export const F01: React.FC = () => {
  const S = useS();
  const BX = 360, BY = 300, BW = 700, BH = 600;
  const RX = 610, RY = 600, RR = 175;
  const PIN = pinY(BY, BH, 1);
  const stopF = S.at('18.24s'), backF = S.at('27.84s');
  const ang = lapAng(S.f, S.at('2.40s'), 54, [[stopF, backF]]);
  const stopAng = lapAng(stopF, S.at('2.40s'), 54);
  const [nx, ny] = ringPt(RX, RY, RR, stopAng);
  const CX = 1250, CY = 540, CW = 580;
  const tx = CX - 6, ty = CY + 50;
  const arcP = S.ease('21.36s', 14);
  const hopOut = S.lin('21.36s', 14), hopBack = S.lin('27.84s', 14);
  const arcO = 1 - S.lin('27.84s', 14, 14) * 0.75;
  const press = S.ease('13.28s', 8) * (1 - S.ease('13.28s', 10, 14));
  const wire = `M262,402 L300,402 L300,${PIN} L${BX - 26},${PIN}`;
  // the pulse runs the wire: 14.48 s to 16.32 s
  const pp = S.lin('14.48s', S.at('16.32s') - S.at('14.48s'));
  const wpts: [number, number][] = [[262, 402], [300, 402], [300, PIN], [BX - 26, PIN]];
  const segL = [38, PIN - 402, BX - 26 - 300], tot = segL.reduce((a, b) => a + b, 0);
  let rem = pp * tot, px = 262, py = 402;
  for (let i = 0; i < 3; i++) {
    const L = segL[i];
    const [a, b] = [wpts[i], wpts[i + 1]];
    if (rem <= L) { px = lerp(a[0], b[0], rem / L); py = lerp(a[1], b[1], rem / L); break; }
    rem -= L; px = b[0]; py = b[1];
  }
  const flash = S.on('16.32s') ? 1 - S.lin('16.32s', 16) : 0;
  const fill = S.ease('26.00s', 10);
  const gIn = S.ease('26.00s', 12), gOut = S.lin('30.48s', S.at('31.36s') - S.at('30.48s'));
  const gAmt = gIn * (1 - gOut);
  const glowOn = S.f >= S.at('26.00s') && S.f < S.at('31.36s') && gAmt > 0.001;
  const FX = 860, FY = 560, FW = 160, FH = 80;
  // the token passes the flag cell on "finds"
  const link = S.on('30.48s') ? S.ease('30.48s', 8) * (1 - S.lin('33.6s', 10)) : 0;
  const [tkx, tky] = ringPt(RX, RY, RR, ang);
  const never = S.ease('32.88s', 16);
  const strike = S.ease('32.88s', 10, 16);
  const runLine = S.on('24.08s') ? S.ease('24.08s', 8) : 0;
  return (
    <>
      <H color={C.blue} at="0.20s">Something changed a variable</H>
      <Svg>
        {S.on('0.40s') ? (
          <g opacity={S.ease('0.40s', 14)}>
            <Mcu x={BX} y={BY} w={BW} h={BH} flash={flash} />
            {S.on('2.40s') ? <LoopRing cx={RX} cy={RY} r={RR} ang={ang} notch={S.on('20.08s') ? stopAng : null} notchP={S.ease('20.08s', 10)} o={S.ease('2.40s', 12)} /> : null}
          </g>
        ) : null}
        {S.on('8.72s') ? <Draw d={wire} p={S.ease('8.72s', 16)} c={C.copper} w={6} len={500} /> : null}
        {S.on('6.32s') ? (
          <g opacity={S.ease('6.32s', 12)}>
            <Button x={228} y={384} dip={press} />
            <Chicken x={150} y={318} s={1.15} foot={press} />
          </g>
        ) : null}
        {pp > 0 && pp < 1 ? <circle cx={px} cy={py} r={14} fill={C.rose} stroke={C.text} strokeWidth={3} /> : null}
        {/* the hop: notch to handler, and back */}
        {arcP > 0 ? <path d={qpath(nx, ny, tx, ty, -260)} fill="none" stroke={C.rose} strokeWidth={5} strokeDasharray="1400 1400" strokeDashoffset={1400 * (1 - arcP)} opacity={arcO} /> : null}
        {hopOut > 0 && hopOut < 1 ? (() => { const [a, b] = qpt(nx, ny, tx, ty, -260, hopOut); return <circle cx={a} cy={b} r={13} fill={C.rose} />; })() : null}
        {hopBack > 0 && hopBack < 1 ? (() => { const [a, b] = qpt(nx, ny, tx, ty, -260, 1 - hopBack); return <circle cx={a} cy={b} r={13} fill={C.rose} />; })() : null}
        {link > 0 ? <line x1={tkx} y1={tky} x2={FX} y2={FY + FH / 2} stroke={C.lilac} strokeWidth={3} opacity={link} /> : null}
        {never > 0 ? (
          <g>
            <Arrow x1={RX + 40} y1={RY + RR + 60} x2={CX + 40} y2={CY + 120} at="32.88s" color={C.dim} w={4} dash bend={60} />
            <line x1={950} y1={800} x2={950 + 70 * strike} y2={800 - 90 * strike} stroke={C.red} strokeWidth={6} strokeLinecap="round" />
          </g>
        ) : null}
      </Svg>
      {/* the flag cell, on its own layer for the glow */}
      {S.on('10.88s') ? (
        <Fx x={FX - 40} y={FY - 40} w={FW + 80} h={FH + 80} effects={glowOn ? [glow({radius: 26, intensity: 1.5 * gAmt, threshold: 0.25, color: C.lilac})] : []}>
          <div style={{position: 'absolute', left: 40, top: 40, width: FW, height: FH, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.08 + 0.8 * fill), opacity: S.ease('10.88s', 10), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 800, fill > 0.5 ? C.bg : C.dim, true)}}>{fill > 0.5 ? 'TRUE' : 'FALSE'}</div>
        </Fx>
      ) : null}
      <Lb at="10.88s" x={FX - 40} y={FY + FH + 12} w={FW + 80} s={26} c={C.lilac} center>feed-chicken flag</Lb>
      {/* the one-line handler */}
      <In at="21.36s" d={8} x={CX} y={CY} w={CW} from="right">
        <CodeCard x={0} y={0} w={CW} s={34} lines={[{t: 'gFeedChicken = TRUE;', g: C.rose, hl: runLine, hc: C.rose}]} />
      </In>
      <Lb at="21.36s" d={8} x={CX} y={CY - 52} s={28} c={C.rose}>a tiny piece of code</Lb>
      <Lb at="32.88s" d={10} x={CX + 60} y={CY + 150} s={32} c={C.dim} it>never called</Lb>
      <In at="35.28s" x={BX} y={935} w={BW} from="up"><div style={{textAlign: 'center', ...txt(64, 800, C.rose)}}>interrupt</div></In>
    </>
  );
};

// S0-2: a monster's shadow on the wall shrinking to the switchboard plug that casts it; the title along its cord
const MON = 'M-200,240 C-300,200 -320,80 -300,20 L-400,-30 L-290,-60 C-290,-140 -250,-200 -200,-230 L-270,-320 L-130,-260 C-60,-290 60,-290 130,-260 L270,-320 L200,-230 C250,-200 290,-140 290,-60 L400,-30 L300,20 C320,80 300,200 200,240 L150,200 L100,250 L50,200 L0,250 L-50,200 L-100,250 L-150,200 Z';
const CORD = 'M960,800 L360,800 Q260,800 260,700 L260,640 Q260,560 360,560 L1560,560 Q1660,560 1660,640 L1660,700 Q1660,800 1560,800 L1010,800';
export const F02: React.FC = () => {
  const S = useS();
  const rise = S.ease('0.96s', 26);
  const shrink = S.ease('19.64s', 30);
  const gone = S.ease('26.24s', 20);
  const sc = lerp(1, 0.34, shrink) * lerp(0.6, 1, rise);
  const MX = 960, MY = lerp(560, 500, rise) + 120 * shrink;
  const lampY = lerp(970, 930, shrink);
  const plug = S.ease('22.00s', 18);
  const capO = 1 - S.lin('19.64s', 12);
  const cord = S.ease('26.24s', S.at('28.40s') - S.at('26.24s'));
  // the out-of-step tick: a new place each 2/3 s from "asynchronously," until s2
  const jumps = S.on('15.20s') ? Math.min(Math.floor((Math.min(S.f, S.at('s2')) - S.at('15.20s')) / 20), 5) : 0;
  const TK = [0.18, 0.71, 0.36, 0.88, 0.09, 0.55];
  const spikes: [number, number][] = [[-270, -320], [270, -320], [-400, -30], [400, -30]];
  const capP = [[100, 150, 'right'], [1260, 150, 'left'], [-10, 440, 'right'], [1400, 440, 'left']] as const;
  const anc: [number, number][] = [[632, 172], [1250, 172], [542, 462], [1390, 462]];
  const caps: [string, string][] = [['2.48s', 'out of nowhere: changes the flow'], ['6.32s', 'only some functions are safe to call'], ['11.92s', 'must be fast'], ['15.20s', 'bugs that happen out of step']];
  const words: [string, string, number][] = [['28.56s', 'Save,', 420], ['29.40s', 'Look Up,', 720], ['30.36s', 'Call,', 1120], ['30.96s', 'Restore', 1380]];
  return (
    <>
      <Svg>
        {/* the lamp's light on the wall */}
        <ellipse cx={960} cy={500} rx={760} ry={420} fill={rgba('#ffffff', 0.025 * rise * (1 - gone))} />
        {rise > 0 ? (
          <g opacity={rise * (1 - gone) * 0.9} transform={`translate(${MX},${MY}) scale(${sc})`}>
            <path d={MON} fill={rgba(C.rose, 0.32)} stroke={rgba(C.rose, 0.7)} strokeWidth={4 / sc} />
          </g>
        ) : null}
        {/* leaders from each spike to its caption */}
        {spikes.map(([sx, sy], i) => {
          if (!S.on(caps[i][0])) return null;
          const ex = MX + sx * sc, ey = MY + sy * sc;
          const [cx, cy] = anc[i];
          return <line key={i} x1={ex} y1={ey} x2={cx} y2={cy} stroke={rgba(C.rose, 0.6)} strokeWidth={2.5} opacity={S.lin(caps[i][0], 10) * capO} />;
        })}
        {/* the program timeline with the tick that will not stay put */}
        {S.on('15.20s') ? (
          <g opacity={S.lin('15.20s', 10) * capO}>
            <line x1={1400} y1={540} x2={1800} y2={540} stroke={C.dim} strokeWidth={4} strokeLinecap="round" />
            <line x1={1400 + 400 * TK[jumps]} y1={520} x2={1400 + 400 * TK[jumps]} y2={560} stroke={C.rose} strokeWidth={6} strokeLinecap="round" />
            <Tx x={1600} y={592} s={24} c={C.dim} w={600}>your program</Tx>
          </g>
        ) : null}
        {/* the plug on its cord, in the light */}
        <g opacity={lerp(0.0, 1, plug) * (rise > 0 ? 1 : 0)}>
          <path d="M960,860 L960,836" stroke={C.teal} strokeWidth={8} strokeLinecap="round" />
          <rect x={942} y={780} width={36} height={56} rx={8} fill={rgba(C.teal, 0.35)} stroke={C.teal} strokeWidth={4} />
          <rect x={954} y={752} width={12} height={30} rx={4} fill={C.teal} />
        </g>
        {cord > 0 ? <Draw d={CORD} p={cord} c={C.teal} w={8} len={4200} /> : null}
        {/* the lamp, low in the foreground */}
        {rise > 0 ? (
          <g opacity={rise * (1 - gone)} transform={`translate(960,${lampY})`}>
            <path d="M-34,0 L34,0 L22,-34 L-22,-34 Z" fill={rgba(C.slate, 0.35)} stroke={C.slate} strokeWidth={3} />
            <circle cx={0} cy={-40} r={9} fill="#fff1c9" />
            <rect x={-6} y={0} width={12} height={34} fill={C.slate} />
          </g>
        ) : null}
        {words.map(([k, w, x]) => S.on(k) ? <Tx key={w} x={x} y={530} s={84} c={C.text} w={800} a="start" o={S.ease(k, 8)}>{w}</Tx> : null)}
      </Svg>
      {caps.map(([k, t], i) => (
        <In key={k} at={k} x={capP[i][0]} y={capP[i][1]} w={520} out="19.64s" from="fade">
          <div style={{...txt(32, 700, C.text), textAlign: capP[i][2], whiteSpace: 'normal'}}>{t}</div>
        </In>
      ))}
      <Illus x={100} y={960} t="illustration" at="0.96s" />
      <In at="24.96s" x={1020} y={770} out="26.24s" from="fade"><Pill c={C.teal} s={32}>a useful design tool</Pill></In>
    </>
  );
};
