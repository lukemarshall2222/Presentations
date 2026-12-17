// Chapter 3, the display: 4-1 (the sealed wire), 4-2 (pause: why thirty-one).
import React from 'react';
import {shadowsHighlights} from '@remotion/effects/shadows-highlights';
import {C, FONT, MONO, rgba, useS, Svg, Ring as Countdown} from '../kit';
import {Fx} from '../fx';
import {Src, Title} from '../pat';
import {Watch, Lbl, Pill, HOUSING, TERM, WIRE, P, DISPLAY_SPEC, gearPath, PartialLine, clamp01, bell, smooth, mix} from '../watch';

// ---------------------------------------------------------------- 4-1 · the sealed wire
const CX = 550, CY = 278, SC = 1.5;
const WIN = {x: 90, y: 300, w: 1040, h: 580};
export const S0301: React.FC = () => {
  const S = useS();
  const pt = (x: number, y: number) => P(CX, CY, SC, x, y);
  const [tmx, tmy] = pt(TERM.x, TERM.y);
  const [w0x, wy] = pt(WIRE.x0, WIRE.y);
  const [w1x] = pt(WIRE.x1, WIRE.y);
  const [hx0, hy0] = pt(HOUSING.x, HOUSING.y);
  const [hx1, hy1] = pt(HOUSING.x + HOUSING.w, HOUSING.y + HOUSING.h);
  // the spark from outside, turned away by the sleeve
  const sp = S.f - S.at('protects', 40);
  const sparkU = sp < 0 ? -1 : sp / 40;
  const sparkY = sparkU < 0 ? 0 : sparkU < 0.5 ? mix(wy + 150, wy + 24, smooth(sparkU * 2)) : mix(wy + 24, wy + 150, smooth((sparkU - 0.5) * 2));
  const sparkO = sparkU < 0 ? 0 : sparkU > 1.3 ? 0 : 1 - clamp01((sparkU - 1) / 0.3);
  const sparkX = (w0x + w1x) / 2;
  const rods = S.lin('procs', 18, 6);
  const rodX = [hx0 + 150, hx0 + 390];
  return (
    <>
      <Title at="code">The display and its port</Title>
      {/* a detail window onto the lower half of the works */}
      <div style={{position: 'absolute', left: WIN.x, top: WIN.y, width: WIN.w, height: WIN.h, borderRadius: 28, overflow: 'hidden', border: `3px solid ${C.line}`, background: '#121419', color: C.text}}>
        <svg width={WIN.w} height={WIN.h} viewBox={`${WIN.x} ${WIN.y} ${WIN.w} ${WIN.h}`}>
          <Watch cx={CX} cy={CY} s={SC} front={0} count={0} linkR={1} catchO={0.6} termGlow={S.lin('port', 12)} sleeve={S.lin('protects', 22, 4)}
            glow={{display: S.lin('code', 12) * (1 - S.lin('port', 10))}} />
          {/* push-rods from outside: Initialize and AddSecond press State's Reset and Increment */}
          {rods > 0.01 ? rodX.map((x, i) => (
            <g key={i} opacity={clamp01(rods * 2 - i * 0.4)}>
              <line x1={x} y1={hy1 + 150} x2={x} y2={hy1 - 4 + 30 * (1 - rods)} stroke={C.text} strokeWidth={10} strokeLinecap="round" />
              <rect x={x - 26} y={hy1 + 140} width={52} height={22} rx={6} fill="#3a404c" stroke={C.text} strokeWidth={3} />
            </g>
          )) : null}
          {/* the spark that can't reach the sleeved wire */}
          {sparkO > 0.01 ? (
            <g opacity={sparkO} transform={`translate(${sparkX} ${sparkY})`}>
              {[0, 1, 2, 3, 4, 5].map(i => <line key={i} x1={0} y1={0} x2={18 * Math.cos(i * Math.PI / 3)} y2={18 * Math.sin(i * Math.PI / 3)} stroke={C.red} strokeWidth={4} strokeLinecap="round" />)}
            </g>
          ) : null}
        </svg>
      </div>
      <Lbl at="code" d={10} x={hx0 + 24} y={hy0 + 14} c={C.teal} s={26}>State <span style={{color: C.dim, fontWeight: 600}}>· Counter : Natural := 0</span></Lbl>
      <Lbl at="port" d={6} x={tmx - 110} y={tmy + 34} c={C.slate} s={26} w={220} center>Port (out)</Lbl>
      <Lbl at="port" d={14} x={tmx - 150} y={tmy + 70} c={C.dim} s={20} w={300} center>a fixed memory address</Lbl>
      <Lbl at="protects" d={14} x={w0x + 24} y={wy - 96} c={C.teal} s={24} mono>protects =&gt; Port</Lbl>
      <Lbl at="protects" d={60} x={sparkX - 140} y={wy + 170} c={C.red} s={22} w={280} center>only State writes it</Lbl>
      <Lbl at="procs" d={10} x={rodX[0] - 100} y={hy1 + 170} c={C.text} s={22} w={200} center mono>Initialize</Lbl>
      <Lbl at="procs" d={16} x={rodX[1] - 100} y={hy1 + 170} c={C.text} s={22} w={200} center mono>AddSecond</Lbl>
      <Lbl at="procs" d={22} x={rodX[0] - 100} y={hy1 - 46} c={C.teal} s={18} w={200} center mono>Reset</Lbl>
      <Lbl at="procs" d={26} x={rodX[1] - 100} y={hy1 - 46} c={C.teal} s={18} w={200} center mono>Increment</Lbl>
      <Src x={1170} y={128} w={710} s={14} title="package Display · long comments wrapped" lines={DISPLAY_SPEC} at="code" d={4}
        hl={[
          {at: 'code', a: 35, b: 36, c: C.teal, until: 'port'},
          {at: 'port', a: 2, b: 2, c: C.slate, until: 'protects'},
          {at: 'protects', a: 3, b: 4, c: C.teal, until: 'procs'},
          {at: 'procs', a: 9, b: 15, c: C.text},
        ]} />
    </>
  );
};

// ---------------------------------------------------------------- 4-2 · why thirty-one
const Y31 = 330, Y15 = 640;
const BTN = [300, 440, 580];
const WH = {x: 440, y: 580};
const CATCH = {x: 900, y: 470};
const HB = {x: 1150, y: 560, w: 300, h: 140};
/** The dark corner the effect lifts: the reset call path and the housing. */
const FX = {x: 560, y: 280, w: 980, h: 500};
const Btn: React.FC<{x: number; label: string}> = ({x, label}) => (
  <g>
    <rect x={x - 38} y={Y31 - 40} width={76} height={34} rx={8} fill="#3a404c" stroke={C.orange} strokeWidth={4} />
    <text x={x} y={Y31 - 52} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={800} fill={C.text}>{label}</text>
  </g>
);
export const S0302: React.FC = () => {
  const S = useS();
  const rodP = S.lin('ans', 26, 6);
  const arrived = S.on('ans', 34);
  const ceilU = smooth(S.lin('ceil', 30, 40));
  const ceilY = mix(Y15, Y31, ceilU);
  const ok = ceilU > 0.98;
  const rodColor = !arrived ? C.orange : ok ? C.green : C.red;
  const lift = S.on('ans') ? mix(-0.6, 0.8, smooth(S.lin('ans', 28))) : -0.6;
  const shadeO = 1 - 0.9 * smooth(S.lin('ans', 28));
  const upP = S.lin('up', 24, 6);
  const noneP = S.lin('none', 24, 10);
  const rod: [number, number][] = [[BTN[2], Y31 - 6], [1080, Y31 + 22], [HB.x + 20, HB.y - 4]];
  const corner = (
    <svg width={FX.w} height={FX.h} viewBox={`${FX.x} ${FX.y} ${FX.w} ${FX.h}`}>
      {/* State's housing */}
      <rect x={HB.x} y={HB.y} width={HB.w} height={HB.h} rx={14} fill="#10221f" stroke={C.teal} strokeWidth={4} />
      <text x={HB.x + HB.w - 24} y={HB.y + 92} textAnchor="end" fontFamily={MONO} fontSize={64} fontWeight={800} fill="#d9fff6">0</text>
      <text x={HB.x + 20} y={HB.y + 40} fontFamily={FONT} fontSize={26} fontWeight={800} fill={C.teal}>State</text>
      {/* its ceiling marker */}
      <line x1={HB.x - 30} y1={ceilY} x2={HB.x + HB.w + 30} y2={ceilY} stroke={C.gold} strokeWidth={4} strokeDasharray="14 10" />
      {/* the call path from Reset */}
      <PartialLine pts={rod} p={rodP} color={rodColor} w={8} />
      {/* the corner's shade: the effect lifts the shadows out of it on the answer */}
      <defs>
        <radialGradient id="shade" cx="0.6" cy="0.56" r="0.5">
          <stop offset="0" stopColor="#000" stopOpacity="0.8" />
          <stop offset="0.55" stopColor="#000" stopOpacity="0.55" />
          <stop offset="0.85" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x={FX.x} y={FX.y} width={FX.w} height={FX.h} fill="url(#shade)" opacity={shadeO} />
    </svg>
  );
  return (
    <>
      <Title at="dim">Why thirty-one</Title>
      <Svg>
        {/* priority levels */}
        {[[Y31, '31'], [Y15, '15']].map(([y, t]) => (
          <g key={t as string}>
            <line x1={160} y1={y as number} x2={1520} y2={y as number} stroke={rgba(C.gold, 0.55)} strokeWidth={3} strokeDasharray="4 10" />
            <text x={120} y={(y as number) + 10} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={800} fill={C.gold}>{t}</text>
          </g>
        ))}
        {BTN.map((x, i) => <Btn key={i} x={x} label={['Start', 'Stop', 'Reset'][i]} />)}
        {/* the escapement on fifteen */}
        <g transform={`translate(${WH.x} ${WH.y})`}><path d={gearPath(56, 12)} fill={rgba(C.blue, 0.22)} stroke={C.blue} strokeWidth={4} /><circle r={7} fill={C.blue} /></g>
        {/* the catch: a suspension object, no priority */}
        <g>
          <line x1={CATCH.x + 40} y1={CATCH.y - 20} x2={CATCH.x - 40} y2={CATCH.y + 20} stroke={C.teal} strokeWidth={11} strokeLinecap="round" />
          <circle cx={CATCH.x + 40} cy={CATCH.y - 20} r={10} fill="#0f1115" stroke={C.teal} strokeWidth={4} />
          {noneP > 0.01 ? <circle cx={CATCH.x} cy={CATCH.y} r={66} fill="none" stroke={C.slate} strokeWidth={4} strokeDasharray="8 8" opacity={noneP} /> : null}
        </g>
        {/* the timer's call, going up */}
        <PartialLine pts={[[WH.x + 56, WH.y + 10], [HB.x - 10, HB.y + HB.h - 30]]} p={upP} color={S.on('up', 30) ? C.green : C.blue} w={7} />
        {/* Start and Stop only touch the catch */}
        <PartialLine pts={[[BTN[0], Y31 - 6], [CATCH.x - 50, CATCH.y - 10]]} p={noneP} color={C.orange} w={6} />
        <PartialLine pts={[[BTN[1], Y31 - 6], [CATCH.x - 46, CATCH.y - 2]]} p={noneP} color={C.orange} w={6} />
      </Svg>
      {/* the dark corner where Reset's call reaches the display: lifted on the answer */}
      {Math.abs(lift) > 0.01 ? <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} effects={[shadowsHighlights({shadows: lift, highlights: 0})]}>{corner}</Fx>
        : <div style={{position: 'absolute', left: FX.x, top: FX.y, color: C.text}}>{corner}</div>}
      <Pill x={HB.x + HB.w + 40} y={ceilY - 20} c={C.gold} s={22} o={S.lin('ans', 10, 30)}>{ok ? 'ceiling 31' : 'ceiling 15'}</Pill>
      <Lbl at="ans" d={36} x={HB.x + 50} y={HB.y - 120} c={C.red} s={26} out="ceil">ceiling violation</Lbl>
      <Lbl at="ans" d={6} x={660} y={Y31 + 24} c={C.dim} s={18} mono>ResetClock → Initialize → State.Reset</Lbl>
      <Lbl at="ceil" d={76} x={HB.x - 20} y={HB.y + HB.h + 20} c={C.green} s={24}>same or higher: allowed</Lbl>
      <Lbl at="up" d={30} x={WH.x + 120} y={WH.y + 90} c={C.green} s={24}>15 → 31: going up is fine</Lbl>
      <Lbl at="none" d={30} x={CATCH.x - 90} y={CATCH.y + 76} c={C.slate} s={24}>no ceiling</Lbl>
      {/* the question */}
      <Lbl at="q" d={4} x={760} y={150} w={1040} c={C.text} s={32}>Display has no interrupt handler, yet its protected object sits at 31. Why that high?</Lbl>
      <Countdown x={1700} y={830} r={64} />
      <Src x={120} y={790} w={730} s={15} title="Display's protected type" lines={DISPLAY_SPEC.slice(18, 23)} at="ceil" d={10} />
    </>
  );
};
