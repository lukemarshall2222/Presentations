// Scenes for section 0: Cold open (S0-1 toast, S0-2 the compass road map)
import React from 'react';
import {colorCorrection} from '@remotion/effects/color-correction';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Toaster, Dial, Eye, TorqueArc, CompassCard, LoopRing, Sans, Mono, GREY, txt, lerp, clamp01, mix, bell, useFade, useEase} from '../motifs';

const PALE = '#ece2c8', GOLD = '#d99a3e', CRUST = '#a8743a';
/** A slice of bread, front view, its crown at the top. */
const Slice: React.FC<{x: number; y: number; w: number; h: number; fill: string; o?: number}> = ({x, y, w, h, fill, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', background: fill, border: `7px solid ${CRUST}`, borderRadius: `${w * 0.32}px ${w * 0.32}px 10px 10px / ${h * 0.28}px ${h * 0.28}px 10px 10px`}} />
);

export const F01: React.FC = () => {
  const S = useS();
  const fd = useFade(), ez = useEase();
  // left: the timer toaster
  const LX = 200, LY = 660, LW = 340, LH = 210;
  const sweep1 = S.on('3.44s') ? S.lin('3.44s', S.at('5.60s') - S.at('3.44s')) : 0;
  const sweep2 = S.on('9.12s') ? S.lin('9.12s', S.at('10.72s') - S.at('9.12s')) : 0;
  const thinUp = ez('6.80s', 10), thinOut = fd('8.64s', 10);
  const thickIn = ez('9.12s', 10), thickUp = ez('10.72s', 10);
  const dimL = fd('26.40s', 14);
  // right: the watched toaster
  const RX = 1000, RY = 660, RW = 340, RH = 210;
  const sIn = ez('s2', 14);
  const k = S.on('14.40s') ? clamp01((S.f - S.at('14.40s')) / (S.at('16.72s') - S.at('14.40s'))) : 0; // correction progress
  const hand = S.on('16.72s') ? 1 : clamp01((S.f - (S.at('16.72s') - 8)) / 8); // hand-over to the plain golden fill
  const fxOn = S.on('14.40s') && !S.on('16.72s');
  const pop = S.on('16.72s') ? S.sp('16.72s', 0, {damping: 11, stiffness: 160}) : 0;
  const sliceO = sIn;
  const SW = 200, SH = 230;
  const sx = RX + (RW - SW) / 2;
  const sy = S.on('s2') ? lerp(RY - 330, RY - 70, sIn) - 110 * pop : RY - 330;
  const corr = colorCorrection({temperature: 0.85 * k, saturation: 1 + 2.4 * k, exposure: -0.75 * k, contrast: 1 + 0.15 * k, tint: 0.1 * k});
  return (
    <>
      <H color={C.green} at="0.20s">Two ways to make toast</H>
      {/* left slices sit behind the toaster */}
      {S.on('6.80s') && thinOut < 1 ? <Slice x={LX + LW / 2 - 70} y={LY - 40 - 120 * thinUp} w={140} h={200} fill={GOLD} o={1 - thinOut} /> : null}
      {S.on('9.12s') ? <Slice x={LX + LW / 2 - 95} y={lerp(LY - 300, LY - 60, thickIn) - 120 * thickUp} w={190} h={230} fill={PALE} o={Math.min(1, thickIn * 2)} /> : null}
      {/* the watched slice, colour-corrected towards the swatch while it is watched */}
      {S.on('s2') ? (
        <>
          <Fx x={sx - 10} y={sy - 10} w={SW + 20} h={SH + 20} effects={fxOn ? [corr] : []} style={{opacity: sliceO * (1 - hand)}}>
            <Slice x={10} y={10} w={SW} h={SH} fill={PALE} />
          </Fx>
          {hand > 0 ? <Slice x={sx} y={sy} w={SW} h={SH} fill={GOLD} o={hand} /> : null}
        </>
      ) : null}
      <Svg>
        <g opacity={S.on('1.28s') ? S.lin('1.28s', 12) : 0}>
          <Toaster x={LX} y={LY} w={LW} h={LH} lever={S.on('6.80s') && !S.on('9.12s') ? 1 : S.on('10.72s') ? 1 : 0} />
          {S.on('3.44s') ? <Dial x={LX + LW / 2} y={LY + 100} r={52} p={S.on('9.12s') ? sweep2 : sweep1} label="" o={S.lin('3.44s', 8)} /> : null}
          {S.on('3.44s') ? <Mono x={LX + LW / 2} y={LY + 196} s={30} c={GREY} a="middle" o={S.lin('3.44s', 8)}>2:00</Mono> : null}
          <Sans x={LX + LW / 2} y={LY - 250} s={34} c={GREY} w={700} a="middle">timer</Sans>
        </g>
        <g opacity={S.on('1.28s') ? S.lin('1.28s', 12, 4) : 0}>
          <Toaster x={RX} y={RY} w={RW} h={RH} lever={pop} />
          <Sans x={RX + RW / 2} y={RY - 250} s={34} c={GREY} w={700} a="middle">watched</Sans>
        </g>
      </Svg>
      {/* left labels */}
      {S.on('6.80s') && !S.on('9.12s') ? <div style={{position: 'absolute', left: LX + LW + 50, top: LY - 140, ...txt(30, 700, GOLD), opacity: thinUp}}>thin: fine</div> : null}
      <In at="10.72s" x={LX - 10} y={LY + LH + 34} from="up">
        <div style={{...txt(30, 700, C.red), padding: '8px 18px', border: `3px solid ${C.red}`, borderRadius: 12, background: rgba(C.red, 0.12)}}>thick bread: still pale</div>
      </In>
      {dimL > 0 ? <div style={{position: 'absolute', left: LX - 60, top: LY - 300, width: LW + 300, height: LH + 380, background: C.bg, opacity: 0.6 * dimL}} /> : null}
      <In at="26.40s" x={LX - 10} y={LY + LH + 100} from="fade">
        <div style={{...txt(30, 600, C.dim), fontStyle: 'italic'}}>open loop: no measuring</div>
      </In>
      {/* the swatch, the eye and the difference bar */}
      {S.on('s2') ? (
        <>
          <div style={{position: 'absolute', left: 1600, top: RY - 210, width: 130, height: 130, borderRadius: 18, background: GOLD, border: `6px solid ${C.green}`, boxSizing: 'border-box', opacity: S.lin('s2', 12, 6)}} />
          <div style={{position: 'absolute', left: 1600, top: RY - 66, width: 130, textAlign: 'center', ...txt(28, 700, C.green), opacity: S.lin('s2', 12, 6)}}>target</div>
        </>
      ) : null}
      <Svg>
        {S.on('s2') ? <Eye x={1440} y={RY - 330} s={1.1} o={S.lin('s2', 12, 10)} /> : null}
        {S.on('14.40s') && !S.on('16.72s', 6) ? (
          <g>
            <line x1={lerp(1290, 1435, k)} y1={RY - 145} x2={lerp(1580, 1435, k)} y2={RY - 145} stroke={C.red} strokeWidth={10} strokeLinecap="round" opacity={1 - fd('16.72s', 6)} />
          </g>
        ) : null}
        {S.on('14.40s') && !S.on('16.72s') ? <Sans x={1435} y={RY - 170} s={26} c={C.red} w={700} a="middle" o={1 - k * 0.5}>difference</Sans> : null}
        <Arrow x1={sx + SW + 4} y1={RY - 250} x2={1388} y2={RY - 326} at="20.88s" color={C.amber} w={5} dash bend={-16} />
        <Arrow x1={1494} y1={RY - 316} x2={RX + RW + 40} y2={RY + 36} at="23.28s" color={C.blue} w={5} bend={-100} dur={16} />
        {S.on('33.08s') ? <TorqueArc x={1720} y={900} r={70} a0={150} a1={-100} p={S.ease('33.08s', 16)} c={C.violet} w={8} /> : null}
      </Svg>
      <In at="26.40s" x={1284} y={RY - 196} from="pop">
        <div style={{...txt(38, 800, C.green)}}>feedback</div>
      </In>
      <Illus x={860} y={960} at="1.28s" />
    </>
  );
};

// ---------------------------------------------------------------- S0-2
const CX = 960, CY = 640, CR = 220;
/** Needle angle for the road-map stops: N 0, E 90, S 180, W 270, back to N (360). */
const needleAt = (S: ReturnType<typeof useS>, steps: [string, number][], start = 0) => {
  let a = start;
  for (const [k, to] of steps) if (S.on(k)) { const p = S.sp(k, 0, {damping: 12, stiffness: 120}); a = a + (to - a) * p; }
  return a;
};

export const F02: React.FC = () => {
  const S = useS();
  const fd = useFade();
  const lift = S.on('s1') ? S.ease('s1', 24) : 0;
  const nd = needleAt(S, [['2.96s', 0], ['6.88s', 90], ['13.52s', 180], ['18.88s', 270], ['22.56s', 360]], -40);
  const titleY = lerp(CY - 60, 112, lift);
  const stop = (k: string) => (S.on(k) ? S.lin(k, 12) : 0);
  const many = S.on('16.80s') ? S.ease('16.80s', 16) : 0;
  return (
    <>
      <Svg>
        <CompassCard cx={CX} cy={CY} R={CR} nd={nd} o={fd('0.40s', 14)} />
      </Svg>
      {S.on('0.40s') ? (
        <div style={{position: 'absolute', left: 0, width: 1920, top: titleY, textAlign: 'center', opacity: S.lin('0.40s', 14)}}>
          <div style={{...txt(lerp(84, 64, lift), 800, C.text), textShadow: '0 4px 24px rgba(0,0,0,0.9)'}}>Closing the Loop</div>
          <div style={{...txt(lerp(32, 28, lift), 500, C.dim), marginTop: 8, whiteSpace: 'normal', textShadow: '0 2px 14px rgba(0,0,0,0.9)'}}>How a robot pays for motion, and how feedback keeps it on course</div>
        </div>
      ) : null}
      {/* north */}
      {S.on('2.96s') ? <div style={{position: 'absolute', left: 0, width: 1920, top: 296, textAlign: 'center', ...txt(36, 700, C.violet), opacity: stop('2.96s')}}>what it takes to move</div> : null}
      <Svg>
        {S.on('5.12s') ? <TorqueArc x={1270} y={318} r={30} a0={160} a1={-110} p={S.ease('5.12s', 14)} c={C.violet} w={5} /> : null}
      </Svg>
      {/* east */}
      {S.on('6.88s') ? <div style={{position: 'absolute', left: CX + CR + 80, top: CY - 30, ...txt(36, 700, C.blue), opacity: stop('6.88s')}}>feedback, and PID</div> : null}
      {S.on('11.12s') ? <div style={{position: 'absolute', left: CX + CR + 80, top: CY + 26, ...txt(34, 700, C.blue, true), opacity: stop('11.12s')}}>P · I · D</div> : null}
      {/* south */}
      {S.on('13.52s') ? <div style={{position: 'absolute', left: CX + 50, top: CY + CR + 64, ...txt(34, 700, C.teal), opacity: stop('13.52s')}}>how to organise a robot's mind</div> : null}
      <Svg>
        {S.on('13.52s') ? [0, 1, 2].map(i => (
          <LoopRing key={i} cx={CX - 110 - (i - 1) * 70 * many} cy={CY + CR + 86} R={22} sc={1} boxes={false} show={{r: 0, sum: 0, e: 0, u: 0, x: 0, y: 0, ctl: 0, rob: 0, sen: 0}} o={i === 1 ? stop('13.52s') : many} />
        )) : null}
      </Svg>
      {/* west */}
      {S.on('18.88s') ? <div style={{position: 'absolute', right: 1920 - (CX - CR - 80), top: CY - 30, textAlign: 'right', ...txt(36, 700, C.amber), opacity: stop('18.88s')}}>senses and smarter control</div> : null}
      <Illus x={100} y={960} at="0.40s" />
    </>
  );
};
