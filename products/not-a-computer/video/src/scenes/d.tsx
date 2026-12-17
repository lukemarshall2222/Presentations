// Chapters 5 and 6: the five resources; the hardware, the factory and the field.
import React from 'react';
import {interpolateColors} from 'remotion';
import {pixelate} from '@remotion/effects/pixelate';
import {tile} from '@remotion/effects/tile';
import {scale as scaleFx} from '@remotion/effects/scale';
import {turbulentDisplace} from '@remotion/effects/turbulent-displace';
import {C, FONT, MONO, In, T, H, Svg, Arrow, Ring, rgba, useS, interpolate, CL} from '../kit';
import {Foot} from '../lib';
import {P, Fx, Illus, Chip, Tanks, tankCx, Scope, bitsPath, Mark, lerp, clamp01} from '../motifs';

// ---------------------------------------------------------------- shared bits for chapter 5
const TX = 393, TSC = 1.1; // the tank row, centred
const tcx = (i: number) => TX + tankCx(i) * TSC;
/** Small icons on each tank's front: RAM cells, code lines, a clock dial, a battery, pin blocks. */
const TankIcon: React.FC<{i: number; x: number; y: number; o?: number; dial?: number}> = ({i, x, y, o = 1, dial = 0}) => {
  const st = {position: 'absolute' as const, left: x - 40, top: y, opacity: o, overflow: 'visible' as const};
  const k = '#f1f4ff';
  if (i === 0) return <svg style={st} width={80} height={60}>{[0, 1, 2, 3].map(c => [0, 1].map(r => <rect key={c + '' + r} x={4 + c * 19} y={8 + r * 22} width={14} height={16} rx={2} fill="none" stroke={k} strokeWidth={2.5} />))}</svg>;
  if (i === 1) return <svg style={st} width={80} height={60}>{[0, 1, 2, 3].map(r => <line key={r} x1={10 + (r % 2) * 12} x2={70 - (r === 3 ? 22 : 0)} y1={8 + r * 14} y2={8 + r * 14} stroke={k} strokeWidth={4} strokeLinecap="round" />)}</svg>;
  if (i === 2) return <svg style={st} width={80} height={60}><circle cx={40} cy={30} r={26} fill="none" stroke={k} strokeWidth={3} /><line x1={40} y1={30} x2={40 + 20 * Math.cos(((dial - 90) * Math.PI) / 180)} y2={30 + 20 * Math.sin(((dial - 90) * Math.PI) / 180)} stroke={P.time} strokeWidth={4} strokeLinecap="round" /><circle cx={40} cy={30} r={4} fill={k} /></svg>;
  if (i === 3) return <svg style={st} width={80} height={60}><rect x={8} y={14} width={58} height={32} rx={5} fill="none" stroke={k} strokeWidth={3} /><rect x={66} y={23} width={6} height={14} fill={k} /><rect x={13} y={19} width={24} height={22} fill={P.ok} /></svg>;
  return <svg style={st} width={80} height={60}>{[0, 1, 2].map(c => <g key={c}><rect x={2 + c * 27} y={12} width={22} height={26} rx={3} fill={P.hwFill} stroke={k} strokeWidth={2} />{[0, 1].map(p => <line key={p} x1={8 + c * 27 + p * 10} x2={8 + c * 27 + p * 10} y1={38} y2={48} stroke={P.cu} strokeWidth={3} />)}</g>)}</svg>;
};

// ---------------------------------------------------------------- S0501 The five resources
/** The five gauges: outlines draw on, each fills at its own cue with a slosh, then low caps snap down. */
const FILL_CUES = ['ram', 'code', 'cyc', 'pow', 'per'];
const CAPS = [0.5, 0.42, 0.55, 0.38, 0.48];
export const S0501: React.FC = () => {
  const S = useS();
  const Y = 350;
  const draw = [0, 1, 2, 3, 4].map(i => S.lin('tanks', 26, i * 7));
  const capP = S.sp('caps', 0, {damping: 11, stiffness: 160});
  const capOn = S.on('caps');
  const level = FILL_CUES.map((k, i) => {
    const full = 0.86 * S.ease(k, 34);
    return capOn ? Math.min(full, lerp(1, CAPS[i] - 0.04, S.ease('caps', 30, 6))) : full;
  });
  const slosh = FILL_CUES.map(k => (S.on(k) ? 1 - S.lin(k, 50) : 0) + (capOn ? 0.7 * (1 - S.lin('caps', 50, 6)) : 0));
  const cap = capOn ? CAPS.map(c => lerp(1.12, c, capP)) : undefined;
  return (
    <>
      <H color={P.res}>The five resources</H>
      <Tanks x={TX} y={Y} level={level} cap={cap} scale={TSC} draw={draw} slosh={slosh} />
      {[0, 1, 2, 3, 4].map(i => <TankIcon key={i} i={i} x={tcx(i)} y={Y + 30} o={draw[i]} />)}
      <Foot at="caps" d={10} c={P.res}>Each one is cut to the job.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0502 Trading one for another
/** Communicating vessels. Levels are what is left: code space pays cycles; cycles pay power. */
const Pipe: React.FC<{a: number; b: number; y: number; top: number; open: number; flow: number; f: number}> = ({a, b, y, top, open, flow, f}) => {
  const x1 = tcx(a), x2 = tcx(b);
  const d = `M${x1},${y + 6} V${top + 24} Q${x1},${top} ${x1 + 24},${top} H${x2 - 24} Q${x2},${top} ${x2},${top + 24} V${y + 6}`;
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: open}} width={1920} height={1080}>
      <path d={d} fill="none" stroke={rgba('#dfe6ff', 0.7)} strokeWidth={22} strokeLinecap="round" />
      <path d={d} fill="none" stroke={C.bg} strokeWidth={14} strokeLinecap="round" />
      {flow > 0 ? <path d={d} fill="none" stroke={rgba(P.res, 0.9 * flow)} strokeWidth={12} strokeDasharray="18 14" strokeDashoffset={-f * 3} strokeLinecap="round" /> : null}
    </svg>
  );
};
export const S0502: React.FC = () => {
  const S = useS();
  const Y = 400;
  const p1 = S.ease('pipe', 70, 14), p2 = S.ease('pipe2', 70, 14);
  const level = [
    CAPS[0] - 0.04,
    lerp(0.38, 0.18, p1),
    lerp(0.3, 0.5, p1) - 0.2 * p2,
    lerp(0.2, 0.34, p2),
    CAPS[4] - 0.04,
  ];
  const slosh = [0, p1 > 0 && p1 < 1 ? 0.6 : 0, (p1 > 0 && p1 < 1) || (p2 > 0 && p2 < 1) ? 0.6 : 0, p2 > 0 && p2 < 1 ? 0.6 : 0, 0];
  const open1 = S.lin('pipe', 10) * (1 - S.lin('caps', 14)), open2 = S.lin('pipe2', 10) * (1 - S.lin('caps', 14));
  const flow1 = p1 > 0 && p1 < 1 ? 1 : 0, flow2 = p2 > 0 && p2 < 1 ? 1 : 0;
  const hiCap = [0, 1, 2, 3, 4].map(i => (S.on('caps', 16 + i * 9) && !S.on('caps', 16 + i * 9 + 12) ? 1 : 0));
  return (
    <>
      <H color={P.res}>Trading one for another</H>
      <Tanks x={TX} y={Y} level={level} cap={CAPS} scale={TSC} slosh={slosh} hiCap={hiCap} />
      {[0, 1, 2, 3, 4].map(i => <TankIcon key={i} i={i} x={tcx(i)} y={Y + 30} dial={i === 2 ? 120 - 90 * p2 : 0} />)}
      {open1 > 0 ? <Pipe a={1} b={2} y={Y} top={Y - 66} open={open1} flow={flow1} f={S.f} /> : null}
      {open2 > 0 ? <Pipe a={2} b={3} y={Y} top={Y - 66} open={open2} flow={flow2} f={S.f} /> : null}
      <In at="pipe" d={16} x={300} y={262} w={620}><T s={28} w={800} c={P.res} style={{textAlign: 'right'}}>bigger code, faster code</T></In>
      <In at="pipe2" d={16} x={1010} y={262} w={620}><T s={28} w={800} c={P.res}>slower, but the battery lasts</T></In>
      <Foot at="caps" d={14} c={C.text}>Trade them, but <span style={{color: P.res}}>every supply is limited</span>.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0503 A missing serial port (pause beat 2)
/** A small glass tank in the gauges' style. */
const MiniTank: React.FC<{x: number; y: number; w: number; h: number; level: number; label: string; band?: number; children?: React.ReactNode}> = ({x, y, w, h, level, label, band = 0, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h + 60}}>
    <svg width={w} height={h} style={{position: 'absolute', overflow: 'visible'}}>
      <clipPath id={`mt${x}`}><rect x={0} y={0} width={w} height={h} rx={18} /></clipPath>
      <rect x={0} y={h - level * h} width={w} height={level * h} fill={rgba(P.res, 0.75)} clipPath={`url(#mt${x})`} />
      {band > 0 ? <rect x={0} y={h - level * h - band * h} width={w} height={band * h} fill={rgba(P.sw, 0.35)} stroke={P.sw} strokeWidth={3} strokeDasharray="8 6" clipPath={`url(#mt${x})`} /> : null}
      <rect x={0} y={0} width={w} height={h} rx={18} fill={rgba('#ffffff', 0.04)} stroke={rgba('#dfe6ff', 0.75)} strokeWidth={4} />
    </svg>
    {children}
    <div style={{position: 'absolute', top: h + 12, width: w}}><T s={26} w={800} c={P.res} center>{label}</T></div>
  </div>
);
const BITS = [0, 1, 0, 0, 0, 0, 0, 1, 0, 1]; // start, 'A' = 0x41 least significant first, stop
export const S0503: React.FC = () => {
  const S = useS();
  const ans = S.on('pins');
  const pinLit = S.lin('pins', 12);
  const notch = S.ease('pins', 24, 10);
  // stop-motion: the crank and the waveform move only every third frame
  const BIT_F = 10;
  const prog = S.on('crank') ? interpolate(S.f, [S.at('crank', 8), S.at('crank', 8 + BIT_F * BITS.length)], [0, BITS.length], {...CL, posterize: 3}) : 0;
  const bw = 80, x0 = 70, W = 1000, hi = 80, lo = 170;
  const revealW = x0 - 40 + prog * bw + (prog >= BITS.length ? 80 : 0);
  const crankA = prog * 360;
  const blocks = ['timer', 'ADC', 'serial', 'GPIO'];
  const clipId = 'bits' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <>
      <H color={P.res}>Your turn: a missing serial port</H>
      <Ring x={1700} y={200} />
      {/* the peripherals tank with its pin row; the serial slot is empty */}
      <In at="q" x={110} y={280} w={330} h={520} from="fade">
        <MiniTank x={0} y={0} w={300} h={440} level={0.55} label="peripherals">
          {blocks.map((b, i) => {
            const miss = b === 'serial';
            return (
              <div key={b} style={{position: 'absolute', left: 30, top: 28 + i * 100, width: 240, height: 74, boxSizing: 'border-box', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: miss ? `3px dashed ${P.bad}` : `3px solid ${P.hw}`, background: miss ? 'transparent' : P.hwFill, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: miss ? P.bad : C.text}}>
                {b}
                {b === 'GPIO' ? [0, 1].map(p => (
                  <div key={p} style={{position: 'absolute', right: -26, top: 12 + p * 30, width: 26, height: 14, borderRadius: 3,
                    background: ans ? interpolateColors(pinLit, [0, 1], [P.cu, P.time]) : P.cu, boxShadow: ans ? `0 0 ${16 * pinLit}px ${P.time}` : undefined}} />
                )) : null}
              </div>
            );
          })}
        </MiniTank>
      </In>
      {/* the cycles tank drops a notch on the answer */}
      <In at="q" d={6} x={1600} y={390} w={180} h={420} from="fade">
        <MiniTank x={0} y={0} w={160} h={340} level={0.72 - 0.2 * notch} band={0.2 * notch} label="cycles">
          <TankIcon i={2} x={80} y={24} dial={140} />
        </MiniTank>
      </In>
      {ans ? <In at="pins" d={22} x={1440} y={500} w={140}><T s={24} w={700} c={P.sw} style={{textAlign: 'right'}}>spent</T></In> : null}
      {!ans ? (
        <In at="q" d={16} x={560} y={400} w={920}>
          <T s={38} w={700} lh={1.35}>The product needs a serial port. The processor has none.</T>
          <T s={38} w={800} c={P.res} style={{marginTop: 18}}>What can you spend to get one anyway?</T>
        </In>
      ) : null}
      {/* the answer: wires from the pins to a software module with a crank */}
      {S.on('crank') ? (
        <Svg>
          <Arrow x1={472} y1={655} x2={612} y2={420} at="crank" color={P.time} w={5} head={false} bend={-30} />
          <Arrow x1={472} y1={685} x2={612} y2={470} at="crank" d={4} color={P.time} w={5} head={false} bend={-30} />
        </Svg>
      ) : null}
      <In at="crank" x={612} y={330} w={620} h={190} from="pop">
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, border: `3px solid ${P.sw}`, background: rgba(P.sw, 0.16)}} />
        <div style={{position: 'absolute', left: 26, top: 22, fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.text}}>serial, in software</div>
        <div style={{position: 'absolute', left: 26, top: 74, fontFamily: MONO, fontSize: 24, color: P.sw}}>set pin · wait one bit · next bit</div>
        <div style={{position: 'absolute', left: 26, top: 120, fontFamily: FONT, fontSize: 22, color: C.dim}}>bit {Math.min(BITS.length, Math.floor(prog) + 1)} of {BITS.length}</div>
        <svg style={{position: 'absolute', left: 500, top: 40, overflow: 'visible'}} width={110} height={110}>
          <circle cx={55} cy={55} r={40} fill={P.hwFill} stroke={P.hw} strokeWidth={5} />
          <g transform={`rotate(${crankA} 55 55)`}>
            <line x1={55} y1={55} x2={55} y2={12} stroke={P.you} strokeWidth={8} strokeLinecap="round" />
            <circle cx={55} cy={12} r={10} fill={P.time} />
          </g>
          <circle cx={55} cy={55} r={7} fill={P.you} />
        </svg>
      </In>
      {/* the scope: one bit drawn per crank turn */}
      <In at="crank" d={6} x={560} y={560} w={W} h={280} from="up">
        <Scope x={0} y={0} w={W} h={280} title="TX pin">
          <clipPath id={clipId}><rect x={0} y={0} width={Math.max(0, revealW)} height={280} /></clipPath>
          <path d={bitsPath(x0, bw, lo, hi, BITS, 40, 80)} fill="none" stroke={P.time} strokeWidth={5} clipPath={`url(#${clipId})`} />
          {S.on('frame') ? BITS.map((b, i) => {
            const t = i === 0 ? 'start' : i === BITS.length - 1 ? 'stop' : String(b);
            const o = S.lin('frame', 8, i * 2);
            return <text key={i} x={x0 + i * bw + bw / 2} y={232} textAnchor="middle" fill={i === 0 || i === BITS.length - 1 ? P.sw : C.text} fontFamily={MONO} fontWeight={700} fontSize={i === 0 || i === BITS.length - 1 ? 22 : 28} opacity={o}>{t}</text>;
          }) : null}
          {S.on('frame') ? <line x1={x0 + bw} x2={x0 + 9 * bw} y1={252} y2={252} stroke={rgba(C.text, 0.4 * S.lin('frame', 10, 20))} strokeWidth={2} /> : null}
        </Scope>
      </In>
      <In at="frame" d={20} x={560} y={850} w={W}><T s={24} w={600} c={C.dim} center>the letter A, low bit first</T></In>
      <Illus x={1390} y={854} t="example frame" at="frame" d={24} />
      <Foot at="cost" c={C.text}>It works, paid in <span style={{color: P.res}}>pins and processor time</span>.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- shared bits for chapter 6
/** A circuit board: slate with copper traces and a chip; label sticker; odd = slightly different label. */
const Board: React.FC<{w: number; h: number; c?: string; label?: string; odd?: boolean; pinC?: string}> = ({w, h, c = P.hw, label = 'rev B', odd, pinC}) => (
  <svg width={w} height={h} viewBox="0 0 300 190" style={{display: 'block', overflow: 'visible'}}>
    <rect x={4} y={4} width={292} height={182} rx={16} fill={P.hwFill} stroke={c} strokeWidth={5} />
    {[[30, 40, 110, 40, 110, 80], [30, 150, 120, 150, 120, 120], [270, 60, 190, 60, 190, 85], [270, 140, 200, 140, 200, 115]].map((p, i) => <path key={i} d={`M${p[0]},${p[1]} H${p[2]} V${p[5]}`} fill="none" stroke={rgba(P.cu, 0.8)} strokeWidth={4} />)}
    {[[30, 40], [30, 150], [270, 60], [270, 140]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill={pinC && i === 3 ? pinC : P.cu} />)}
    <rect x={110} y={70} width={90} height={60} rx={6} fill="#10162b" stroke={c} strokeWidth={3} />
    <rect x={20} y={10} width={odd ? 70 : 62} height={22} rx={4} fill={odd ? '#ffd6a8' : '#e9edf7'} transform={odd ? 'rotate(-6 50 20)' : undefined} />
    <text x={odd ? 55 : 51} y={26} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={14} fill="#1a2140" transform={odd ? 'rotate(-6 50 20)' : undefined}>{odd ? 'rev B?' : label}</text>
  </svg>
);
const Bug: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <svg style={{position: 'absolute', left: x - 32 * s, top: y - 28 * s, overflow: 'visible', opacity: o}} width={64 * s} height={56 * s} viewBox="0 0 64 56">
    <ellipse cx={32} cy={32} rx={14} ry={18} fill={P.bad} /><circle cx={32} cy={11} r={8} fill={P.bad} />
    {[-1, 1].map(sg => [20, 32, 44].map(yy => <line key={sg + '' + yy} x1={32} y1={yy} x2={32 + sg * 26} y2={yy - 6} stroke={P.bad} strokeWidth={3} />))}
  </svg>
);

// ---------------------------------------------------------------- S0601 Working with hardware
/** Two layers with a rack focus; a pin driven the wrong way; a knowledge card that pixelates on the next board. */
const KNOW = ['pin 7: 3.3 V only', 'motor driver: 2 A max', 'reset: hold 10 ms', 'LED on pin 12, active low'];
export const S0601: React.FC = () => {
  const S = useS();
  // rack focus: code sharp first, then the board
  const r = S.ease('rack', 22);
  const blurBoard = 7 * (1 - r) * S.lin('layers', 20, 30), blurCode = 7 * r;
  const layersOut = S.lin('smoke', 14);
  // damage
  const drive = S.lin('smoke', 30, 24);
  const pinC = interpolateColors(drive, [0, 1], [P.cu, P.bad]);
  const smoke = S.lin('smoke', 40, 50);
  // next board
  const nx = S.ease('next', 26);
  const px = S.lin('next', 30, 14);
  return (
    <>
      <H color={P.hw}>Working with hardware</H>
      {/* stage 1: hardware or software? */}
      {layersOut < 1 ? (
        <div style={{opacity: 1 - layersOut}}>
          <In at="layers" x={130} y={290} w={700} h={443} from="left">
            <div style={{filter: `blur(${blurBoard}px)`}}><Board w={700} h={443} /></div>
          </In>
          <In at="layers" d={12} x={460} y={480} w={560} h={330} from="right">
            <div style={{filter: `blur(${blurCode}px)`, width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${P.sw}`, background: rgba('#0f1d3d', 0.94), padding: '20px 26px', fontFamily: MONO, fontSize: 28, lineHeight: 1.55, color: C.text}}>
              <div style={{color: P.sw}}>void motor_on() {'{'}</div>
              <div>&nbsp;&nbsp;pwm_start(CH2);</div>
              <div>&nbsp;&nbsp;gpio_set(PIN7);</div>
              <div>&nbsp;&nbsp;wait_ms(10);</div>
              <div style={{color: P.sw}}>{'}'}</div>
            </div>
          </In>
          {S.on('layers', 24) ? <Bug x={770} y={700} s={1.4} o={S.lin('layers', 12, 24)} /> : null}
          <In at="layers" d={34} x={1110} y={420} w={700}><T s={36} w={800}>A new board fails.</T><T s={36} w={800} c={P.bad} style={{marginTop: 10}}>Hardware or software?</T></In>
          <In at="rack" d={10} x={1110} y={560} w={700}><T s={30} w={600} c={C.dim}>During bring-up, it could be either. Look at both.</T></In>
        </div>
      ) : null}
      {/* stage 2: software can break the hardware */}
      {S.on('smoke') ? (
        <>
          <In at="smoke" d={8} x={130} y={330} w={560} h={354} from="up">
            <div style={{transform: `translateX(${-nx * 760}px)`, opacity: 1 - nx}}><Board w={560} h={354} pinC={pinC} /></div>
          </In>
          {nx > 0 ? (
            <div style={{position: 'absolute', left: 130 + (1 - nx) * 900, top: 330, opacity: nx}}>
              <svg width={560} height={354} viewBox="0 0 300 190">
                <rect x={4} y={4} width={292} height={182} rx={40} fill="#22304e" stroke={P.ifc} strokeWidth={5} />
                {[0, 1, 2].map(i => <rect key={i} x={40 + i * 80} y={60} width={56} height={56} rx={6} fill="#10162b" stroke={P.ifc} strokeWidth={3} />)}
                {Array.from({length: 10}, (_, i) => <circle key={i} cx={30 + i * 26} cy={160} r={6} fill={P.cu} />)}
                <text x={150} y={36} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={16} fill={P.ifc}>the next board</text>
              </svg>
            </div>
          ) : null}
          {nx < 1 ? (
            <div style={{opacity: 1 - nx}}>
              <In at="smoke" d={16} x={150} y={720} w={540}><div style={{fontFamily: MONO, fontSize: 28, color: P.sw, padding: '10px 16px', border: `2px solid ${P.sw}`, borderRadius: 10, background: rgba(P.sw, 0.12)}}>gpio_drive(PIN7, HIGH);</div></In>
              <Svg><Arrow x1={520} y1={716} x2={624} y2={615} at="smoke" d={22} color={P.sw} w={5} /></Svg>
              {smoke > 0 ? (
                <svg style={{position: 'absolute', left: 540, top: 230, overflow: 'visible', filter: 'blur(1.5px)'}} width={200} height={380}>
                  <path d="M94,360 C60,320 130,290 100,240 C70,190 140,150 110,100 C90,60 130,30 120,0" fill="none" stroke={rgba('#d7dbe6', 0.7)} strokeWidth={14} strokeLinecap="round" strokeDasharray="520" strokeDashoffset={520 * (1 - smoke)} />
                  <path d="M104,360 C130,320 80,290 116,250 C140,220 120,190 136,160" fill="none" stroke={rgba('#d7dbe6', 0.45)} strokeWidth={9} strokeLinecap="round" strokeDasharray="260" strokeDashoffset={260 * (1 - clamp01(smoke * 1.4 - 0.4))} />
                </svg>
              ) : null}
              <Illus x={700} y={260} t="smoke: illustration" at="smoke" d={50} />
            </div>
          ) : null}
          <In at="smoke" d={30} out="next" x={130} y={850} w={900}><T s={30} w={800} c={P.bad}>Software can break the hardware.</T></In>
        </>
      ) : null}
      {/* the knowledge card */}
      <In at="card" x={1060} y={300} w={720} h={500} from="right">
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#f4f6fb', boxShadow: '0 16px 40px rgba(0,0,0,0.45)'}} />
        <div style={{position: 'absolute', left: 30, top: 22, fontFamily: FONT, fontWeight: 800, fontSize: 32, color: '#1a2140'}}>What this board can do</div>
        <div style={{position: 'absolute', left: 0, top: 90}}>
          <Fx w={720} h={330} effects={px > 0 ? [pixelate({blockSize: Math.max(1, Math.round(px * 22))})] : []}>
            <div style={{position: 'absolute', inset: 0, background: '#f4f6fb'}} />
            {KNOW.map((k, i) => (
              <div key={k} style={{position: 'absolute', left: 34, top: 10 + i * 76, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#1a2140', opacity: S.lin('card', 10, 8 + i * 10)}}>· {k}</div>
            ))}
          </Fx>
        </div>
        <div style={{position: 'absolute', left: 30, bottom: 24, fontFamily: FONT, fontSize: 22, fontWeight: 600, color: '#59607a'}}>details: illustration</div>
      </In>
      <In at="next" d={24} x={1060} y={830} w={720}><T s={32} w={800} c={P.res} center>It may not carry over. Learn fast.</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0602 The factory
/** One board on a bench; tile repeats it into a grid; a scanner checks every copy; one odd board is replaced.
    tile repeats by mirroring, so the board drawn for it is mirror-symmetric and carries no text. */
const SymBoard: React.FC<{w: number; label?: string; odd?: boolean; lo?: number}> = ({w, label, odd, lo = 0}) => (
  <svg width={w} height={w * 190 / 300} viewBox="0 0 300 190" style={{display: 'block', overflow: 'visible'}}>
    <rect x={4} y={4} width={292} height={182} rx={16} fill={P.hwFill} stroke={P.hw} strokeWidth={5} />
    {[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([sx, sy], i) => (
      <g key={i} transform={`translate(150,95) scale(${sx},${sy})`}>
        <path d="M45,18 H85 V55 H118" fill="none" stroke={rgba(P.cu, 0.85)} strokeWidth={4} />
        <circle cx={118} cy={55} r={8} fill={P.cu} />
        {[0, 1, 2].map(k => <line key={k} x1={40} x2={50} y1={k * 10 - 1} y2={k * 10 - 1} stroke={P.cu} strokeWidth={3} />)}
      </g>
    ))}
    <rect x={105} y={60} width={90} height={70} rx={6} fill="#10162b" stroke={P.hw} strokeWidth={3} />
    {label ? (
      <g opacity={lo}>
        <rect x={odd ? 110 : 115} y={150} width={odd ? 80 : 70} height={24} rx={4} fill={odd ? '#ffd6a8' : '#e9edf7'} transform={odd ? 'rotate(-7 150 162)' : undefined} />
        <text x={150} y={168} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={16} fill="#1a2140" transform={odd ? 'rotate(-7 150 162)' : undefined}>{odd ? 'rev B?' : label}</text>
      </g>
    ) : null}
  </svg>
);
const FLOOR = '#0f1631';
const N = 5, GW = 1250, GH = 640, GX = (1920 - GW) / 2, GY = 268, BW = 900;
export const S0602: React.FC = () => {
  const S = useS();
  const z = S.ease('tile', 60);
  const sc = lerp(1, 1 / N, z);
  const tileDone = S.on('tile', 60);
  const lo = S.lin('tile', 16, 64);
  const scanP = S.lin('scan', 54);
  const scanY = GY + scanP * GH;
  const ODD = [2, 3]; // row, col
  const pulled = S.ease('scan', 20, 58);
  const fresh = S.sp('scan', 84);
  const cw = GW / N, ch = GH / N, bw = BW / N, bh = bw * 190 / 300;
  return (
    <>
      <H color={P.hw}>The factory</H>
      {!tileDone ? (
        <In at="bench" x={GX} y={GY} w={GW} h={GH} from="fade">
          <Fx w={GW} h={GH} effects={S.on('tile') ? [scaleFx({scale: sc}), tile()] : []}>
            <div style={{position: 'absolute', inset: 0, background: FLOOR}} />
            <div style={{position: 'absolute', left: (GW - BW) / 2, top: (GH - BW * 190 / 300) / 2}}><SymBoard w={BW} /></div>
          </Fx>
        </In>
      ) : (
        <div style={{position: 'absolute', left: GX, top: GY, width: GW, height: GH, background: FLOOR}}>
          {Array.from({length: N * N}, (_, k) => {
            const r = Math.floor(k / N), c = k % N;
            const odd = r === ODD[0] && c === ODD[1];
            const cx = c * cw + cw / 2, cy = r * ch + ch / 2;
            const scanned = S.on('scan') && scanY > GY + cy + bh / 2;
            const lift = odd ? pulled : 0;
            const bad = odd && fresh < 0.5;
            return (
              <React.Fragment key={k}>
                <div style={{position: 'absolute', left: cx - bw / 2, top: cy - bh / 2 - lift * 150, opacity: 1 - lift}}><SymBoard w={bw} label="rev B" odd={odd} lo={lo} /></div>
                {odd && fresh > 0.01 ? <div style={{position: 'absolute', left: cx - bw / 2, top: cy - bh / 2 + (1 - fresh) * 140, opacity: Math.min(1, fresh * 1.5)}}><SymBoard w={bw} label="rev B" lo={1} /></div> : null}
                {scanned ? <div style={{position: 'absolute', left: cx + bw / 2 - 8, top: cy - bh / 2 - 16, fontFamily: FONT, fontWeight: 800, fontSize: 32, color: bad ? P.bad : P.ok, opacity: bad ? 1 - lift : 1, textShadow: '0 2px 6px #000'}}>{bad ? '✗' : '✓'}</div> : null}
              </React.Fragment>
            );
          })}
        </div>
      )}
      {S.on('bench') && !S.on('tile', 10) ? <div style={{position: 'absolute', left: GX - 40, width: GW + 80, top: GY + (GH + BW * 190 / 300) / 2 + 4, height: 10, borderRadius: 5, background: P.hw, opacity: 1 - S.lin('tile', 10)}} /> : null}
      {S.on('scan') && scanP < 1 ? <div style={{position: 'absolute', left: GX - 20, width: GW + 40, top: scanY - 3, height: 6, background: P.ok, boxShadow: `0 0 24px ${P.ok}`, opacity: 0.9}} /> : null}
      <Illus x={GX - 290} y={GY + 4} t="boards: illustration" at="bench" d={10} />
      <In at="tile" d={40} x={GX + GW + 20} y={GY + 200} w={300}><T s={30} w={800} c={P.hw}>made many times, at reasonable cost</T></In>
      <In at="scan" d={20} x={GX + GW + 20} y={GY + 380} w={300}><T s={30} w={800} c={P.ok}>every copy the same</T></In>
      <Foot at="job" c={C.text}>Supporting the factory is <span style={{color: P.ok}}>part of the software's job</span>.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0603 The field
/** A landscape three screens wide; the camera pans town → critical products → volcano. */
const House: React.FC<{x: number; w: number; h: number; lit: number[]; bug: number}> = ({x, w, h, lit, bug}) => (
  <g transform={`translate(${x},${840 - h})`}>
    <path d={`M-12,70 L${w / 2},0 L${w + 12},70 Z`} fill="#2b3657" stroke={C.line} strokeWidth={3} />
    <rect x={0} y={70} width={w} height={h - 70} fill="#1d2747" stroke={C.line} strokeWidth={3} />
    {lit.map((l, i) => {
      const cx = 26 + (i % 2) * (w - 92), cy = 100 + Math.floor(i / 2) * 90;
      return (
        <g key={i}>
          <rect x={cx} y={cy} width={40} height={50} rx={4} fill={l ? rgba(P.time, 0.85) : '#0c1226'} stroke={C.line} strokeWidth={2} />
          {bug > 0 && l ? <g transform={`translate(${cx + 20},${cy + 26}) scale(${0.36 * bug})`}><ellipse cx={0} cy={6} rx={14} ry={18} fill={P.bad} /><circle cx={0} cy={-14} r={8} fill={P.bad} />{[-1, 1].map(s => [0, 12].map(yy => <line key={s + '' + yy} x1={0} y1={yy} x2={s * 26} y2={yy - 6} stroke={P.bad} strokeWidth={4} />))}</g> : null}
        </g>
      );
    })}
  </g>
);
export const S0603: React.FC = () => {
  const S = useS();
  const e = (k: string, d: number) => S.ease(k, d);
  const camX = 1920 * e('crit', 40) + 1920 * e('volcano', 44);
  const houses = [{x: 150, w: 230, h: 330}, {x: 450, w: 260, h: 420}, {x: 780, w: 220, h: 300}, {x: 1070, w: 280, h: 440}, {x: 1420, w: 240, h: 340}];
  let wi = 0;
  const light = (n: number) => Array.from({length: n}, () => (S.on('town', 20 + (wi++) * 7) ? 1 : 0));
  const bug = S.sp('town', 150);
  const stack = S.ease('crit', 120, 30);
  const stackH = lerp(20, 300, stack);
  const haze = S.on('volcano') ? [turbulentDisplace({amount: 12, size: 70, complexity: 3, evolution: S.f * 8, pinning: 'all'})] : [];
  // the volcano's top, drawn twice: plainly, and inside the haze
  const VX = 3840;
  const volcTop = (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <path d={`M400,840 L870,450 Q960,430 1050,450 L1520,840 Z`} fill="#3a2a2e" stroke="#6d4a46" strokeWidth={4} />
      <path d="M880,452 Q960,500 1040,452 Q960,470 880,452 Z" fill={P.res} />
      <ellipse cx={960} cy={456} rx={84} ry={14} fill={rgba(P.time, 0.8)} />
      {[0, 1, 2].map(i => <path key={i} d={`M${910 + i * 50},430 C${890 + i * 50},380 ${940 + i * 50},350 ${915 + i * 50},300`} fill="none" stroke={rgba(P.res, 0.35)} strokeWidth={5} strokeLinecap="round" />)}
      <path d="M1180,840 L1420,560 L1500,620 L1720,840 Z" fill="#2a2030" opacity={0.7} />
    </svg>
  );
  return (
    <>
      <H color={P.ok}>The field</H>
      <div style={{position: 'absolute', left: -camX, top: 0, width: 5760, height: 1080}}>
        {/* ground */}
        <svg width={5760} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <rect x={0} y={840} width={5760} height={6} fill={C.line} />
          {houses.map((h, i) => <House key={i} x={h.x} w={h.w} h={h.h} lit={light(h.h > 400 ? 6 : 4)} bug={bug} />)}
          {/* hospital */}
          <g transform="translate(2380,420)">
            <rect x={0} y={0} width={560} height={420} fill="#1d2747" stroke={C.line} strokeWidth={3} />
            {[0, 1, 2].map(r => [0, 1, 2, 3].map(c => <rect key={r + '' + c} x={40 + c * 130} y={110 + r * 80} width={70} height={44} rx={3} fill={rgba(P.time, 0.4)} />))}
            <rect x={250} y={20} width={60} height={60} fill={C.text} /><rect x={270} y={28} width={20} height={44} fill={P.bad} /><rect x={258} y={40} width={44} height={20} fill={P.bad} />
            <rect x={235} y={300} width={90} height={120} fill="#0c1226" stroke={C.line} strokeWidth={3} />
          </g>
          {/* aircraft */}
          <g transform={`translate(${3260 + 40 * Math.sin(S.f / 40)},360)`}>
            <path d="M0,40 Q20,20 260,24 Q300,26 310,40 Q300,54 260,56 L20,58 Q0,58 0,40 Z" fill="#c7d0ea" />
            <path d="M130,38 L70,-40 L100,-40 L190,38 Z M130,44 L70,120 L100,120 L190,44 Z M20,40 L-10,-10 L14,-10 L50,38 Z" fill="#9eabd0" />
          </g>
          {/* paper stack */}
          {Array.from({length: Math.floor(stackH / 10)}, (_, i) => <rect key={i} x={3020 + Math.sin(i * 1.7) * 6} y={840 - (i + 1) * 10} width={130} height={8} fill={i % 2 ? '#eef1f8' : '#d8deec'} />)}
          <line x1={2990} x2={3170} y1={720} y2={720} stroke={rgba(C.text, 0.4)} strokeDasharray="6 6" strokeWidth={2} />
          <text x={3180} y={727} fill={C.dim} fontFamily={FONT} fontSize={20}>door</text>
        </svg>
        {/* the volcano, the haze over its rim and air, and the device */}
        <div style={{position: 'absolute', left: VX, top: 0, width: 1920, height: 1080, clipPath: 'inset(519px 0 0 0)'}}>{volcTop}</div>
        <Fx x={VX + 700} y={260} w={520} h={260} effects={haze}>
          <div style={{position: 'absolute', left: -700, top: -260, width: 1920, height: 1080}}>{volcTop}</div>
        </Fx>
        <div style={{position: 'absolute', left: VX + 930, top: 404}}>
          <svg width={60} height={60} style={{overflow: 'visible'}}>
            <line x1={30} y1={10} x2={30} y2={-30} stroke={P.hw} strokeWidth={3} />
            <circle cx={30} cy={-32} r={5} fill={P.ok} opacity={0.5 + 0.5 * Math.sin(S.f / 6)} />
            <rect x={8} y={10} width={44} height={34} rx={6} fill={P.hwFill} stroke={P.hw} strokeWidth={3} />
          </svg>
        </div>
        {/* captions, one per stop */}
        <In at="town" d={150} x={0} y={870} w={1920}><T s={32} w={700} c={C.text} center>Millions of homes, <span style={{color: P.bad}}>every bug included</span>.</T></In>
        <In at="crit" d={40} x={1920} y={870} w={1920}><T s={32} w={700} c={C.text} center>A bug may be catastrophic, <span style={{color: C.dim}}>hence the paperwork</span>.</T></In>
        <In at="volcano" d={50} x={VX + 80} y={300} w={600}><T s={32} w={800} c={P.res}>No one is coming back for it.</T><T s={26} w={500} c={C.dim} style={{marginTop: 8}}>It had better work.</T></In>
        <Illus x={VX + 80} y={410} t="monitor: illustration" at="volcano" d={56} />
      </div>
      <Foot at="life" c={C.text}>Its life after it leaves you <span style={{color: P.ok}}>is part of the design</span>.</Foot>
    </>
  );
};
void Chip; void Mark; void rgba;
