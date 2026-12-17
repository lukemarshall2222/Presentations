// Chapter 4: debugging across a wire.
import React from 'react';
import {interpolatePath} from '@remotion/paths';
import {vignette} from '@remotion/effects/vignette';
import {glow} from '@remotion/effects/glow';
import {cylinder} from '@remotion/effects/cylinder';
import {scanlines} from '@remotion/effects/scanlines';
import {C, FONT, MONO, In, T, H, Svg, Arrow, Ring, rgba, useS, interpolate, CL} from '../kit';
import {Foot, Chips} from '../lib';
import {P, Fx, Illus, Chip, Panels, PBox, PANEL, Scope, pulsePath, Probe, Lock, Mark, lerp, clamp01} from '../motifs';

// ---------------------------------------------------------------- shared bits for this chapter
/** A two-way teal arrow (two heads), drawn on a cue. */
const TwoWay: React.FC<{x1: number; x2: number; y: number; at: string; d?: number; c?: string}> = ({x1, x2, y, at, d = 0, c = P.ifc}) => (
  <>
    <Arrow x1={x1} y1={y} x2={x2} y2={y} at={at} d={d} color={c} w={9} />
    <Arrow x1={x2} y1={y} x2={x1} y2={y} at={at} d={d + 6} color={c} w={9} />
  </>
);

/** The small program used on the RAM and flash slides: six instruction tiles with addresses. */
const INSTR = ['read the sensor', 'scale the value', 'compare to limit', 'set the output', 'wait for tick', 'loop back'];
const ADDR = ['0x0800_0198', '0x0800_019C', '0x0800_01A0', '0x0800_01A4', '0x0800_01A8', '0x0800_01AC'];
const TILE_H = 64, TILE_GAP = 12;
const tileY = (i: number) => i * (TILE_H + TILE_GAP);

/** The instruction column. pc = index of the program counter (−1 for none); stopAt = line replaced by STOP;
    lift = 0..1 how far the original tile at stopAt has been lifted out; dropIn = 0..1 STOP tile arrival. */
const Program: React.FC<{x: number; y: number; w?: number; pc: number; stopAt?: number; lift?: number; dropIn?: number; addr?: boolean; dots?: {i: number; c: string}[]; halted?: boolean}> =
  ({x, y, w = 560, pc, stopAt = -1, lift = 0, dropIn = 0, addr, dots = [], halted}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 6 * (TILE_H + TILE_GAP)}}>
      {INSTR.map((t, i) => {
        const isStop = i === stopAt;
        const ly = isStop ? -lift * 40 : 0, lx = isStop ? lift * 640 : 0;
        const on = i === pc;
        return (
          <React.Fragment key={i}>
            {!(isStop && lift >= 1) ? (
              <div style={{position: 'absolute', left: 60 + lx, top: tileY(i) + ly, width: w - 60, height: TILE_H, boxSizing: 'border-box', borderRadius: 12, display: 'flex', alignItems: 'center', gap: 18, padding: '0 18px',
                background: on ? rgba(P.time, 0.18) : rgba(P.sw, 0.12), border: `2px solid ${on ? P.time : rgba(P.sw, 0.6)}`, opacity: isStop ? 1 - lift * 0.8 : 1, zIndex: isStop ? 2 : undefined, transform: isStop && lift > 0 ? `rotate(${-lift * 8}deg)` : undefined}}>
                {addr ? <span style={{fontFamily: MONO, fontSize: 20, color: C.dim}}>{ADDR[i]}</span> : null}
                <span style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text}}>{t}</span>
              </div>
            ) : null}
            {isStop && dropIn > 0 ? (
              <div style={{position: 'absolute', left: 60, top: tileY(i) - (1 - dropIn) * 160, width: w - 60, height: TILE_H, boxSizing: 'border-box', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: rgba(P.bad, 0.85), border: `3px solid ${P.bad}`, opacity: Math.min(1, dropIn * 2), fontFamily: FONT, fontWeight: 800, fontSize: 32, color: '#fff', letterSpacing: 4}}>STOP</div>
            ) : null}
          </React.Fragment>
        );
      })}
      {pc >= 0 ? (
        <svg style={{position: 'absolute', left: 6, top: tileY(pc) + TILE_H / 2 - 18, overflow: 'visible'}} width={40} height={36}>
          <polygon points="0,0 34,18 0,36" fill={halted ? P.bad : P.time} />
        </svg>
      ) : null}
      {dots.map((d, k) => <div key={k} style={{position: 'absolute', left: w + 14, top: tileY(d.i) + TILE_H / 2 - 13, width: 26, height: 26, borderRadius: 13, background: d.c}} />)}
    </div>
  );

// ---------------------------------------------------------------- S0401 The debugger lives on the other machine
/** One box (desktop) divides into the two panels with interpolatePath; then Figure 1-1's debug row. */
const poly = (pts: [number, number][]) => 'M' + pts.map(p => p.join(',')).join(' L') + ' Z';
const ONE = poly([[110, 250], [810, 250], [860, 250], [1060, 250], [1110, 250], [1810, 250], [1810, 910], [1110, 910], [1060, 910], [860, 910], [810, 910], [110, 910]]);
const TWO = poly([[110, 250], [810, 250], [810, 580], [1110, 580], [1110, 250], [1810, 250], [1810, 910], [1110, 910], [1110, 580], [810, 580], [810, 910], [110, 910]]);
const Stethoscope: React.FC<{x: number; y: number; p: number}> = ({x, y, p}) => (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible', opacity: p, transform: `translateY(${(1 - p) * -30}px)`}} width={110} height={120}>
    <path d="M20,8 Q14,50 40,62 Q66,50 60,8" fill="none" stroke={P.ifc} strokeWidth={6} strokeLinecap="round" />
    <path d="M40,62 Q40,100 80,96" fill="none" stroke={P.ifc} strokeWidth={6} strokeLinecap="round" />
    <circle cx={88} cy={96} r={14} fill={C.bg} stroke={P.ifc} strokeWidth={6} />
    <circle cx={20} cy={8} r={5} fill={P.ifc} /><circle cx={60} cy={8} r={5} fill={P.ifc} />
  </svg>
);
export const S0401: React.FC = () => {
  const S = useS();
  const m = S.ease('split', 30);
  const morphOut = S.lin('split', 10, 30);
  const deskO = 1 - S.lin('split', 10);
  const listen = S.sp('listen');
  return (
    <>
      <H color={P.ifc}>The debugger lives on the other machine</H>
      {/* the morphing outline: one desktop box pinching into two panels */}
      {S.on('one') && morphOut < 1 ? (
        <Svg style={{opacity: S.lin('one', 12) * (1 - morphOut)}}>
          <path d={interpolatePath(m, ONE, TWO)} fill={rgba(P.you, 0.04)} stroke={rgba(P.you, 0.8)} strokeWidth={4} strokeLinejoin="round" />
        </Svg>
      ) : null}
      {S.on('one') && deskO > 0 ? (
        <div style={{opacity: deskO}}>
          <In at="one" x={110} y={268} w={1700}><T s={34} w={800} c={P.you} center>desktop</T></In>
          <PBox at="one" d={6} x={220} y={420} w={420} h={130} c={P.sw}>compiler</PBox>
          <PBox at="one" d={12} x={750} y={420} w={420} h={130} c={P.sw}>program</PBox>
          <PBox at="one" d={18} x={1280} y={420} w={420} h={130} c={P.sw}>debugger</PBox>
          <In at="one" d={30} x={110} y={640} w={1700}><T s={30} w={600} c={C.dim} center>one machine: the hardware doesn't know it's being debugged</T></In>
        </div>
      ) : null}
      {S.on('split', 26) ? <Panels at="split" d={26} /> : null}
      {/* Figure 1-1's debug row */}
      <In at="rows" x={150} y={500} w={560} h={250} from="pop">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `2.5px solid ${P.you}`, background: rgba(P.you, 0.08), padding: '16px 24px'}}>
          <T s={32} w={800}>Cross-debugger</T>
          {['Stop and step through code', 'Look at variables', 'Reset processor'].map((t, i) => <T key={t} s={26} w={500} c={C.dim} style={{marginTop: 10, opacity: S.lin('rows', 10, 10 + i * 6)}}>· {t}</T>)}
        </div>
      </In>
      <PBox at="rows" d={10} x={1150} y={545} w={620} h={160} c={P.hw} s={30} sub="(limited resources)">Hardware support for debugging</PBox>
      <Svg><TwoWay x1={716} x2={1144} y={625} at="rows" d={16} /></Svg>
      <In at="rows" d={22} x={810} y={560} w={300}><T s={26} w={700} c={P.ifc} center>Debug interface</T></In>
      <In at="jtag" x={810} y={648} w={300}><T s={26} w={700} c={P.ifc} center mono>(JTAG or SWD)</T></In>
      {S.on('listen') ? <Stethoscope x={1050} y={430} p={listen} /> : null}
      {S.on('listen') ? <In at="listen" d={8} x={1170} y={440} w={560}><T s={24} w={600} c={P.ifc}>something outside listens in</T></In> : null}
      {/* what the support costs */}
      <Chips x={1150} y={745} w={640} at="cost" s={22} c={P.hw} items={[
        'halt', 'step', 'read memory',
        {t: 'trace', c: '#4a5372'}, {t: 'watchpoints', c: '#4a5372'},
      ]} />
      <In at="cost" d={20} x={1150} y={810} w={640}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <svg width={70} height={44}><path d="M4,22 L22,4 H66 V40 H22 Z" fill={rgba(P.res, 0.2)} stroke={P.res} strokeWidth={3} /><circle cx={24} cy={22} r={5} fill={P.res} /></svg>
          <T s={24} w={700} c={P.res}>debug support costs; some chips offer only part</T>
        </div>
      </In>
      <Illus x={1150} y={868} t="feature names: for example" at="cost" d={24} />
    </>
  );
};

// ---------------------------------------------------------------- S0402 A breakpoint in RAM
/** Tweezers lift one instruction out and drop a STOP tile in; the PC halts; a vignette closes in. */
const Tweezers: React.FC<{x: number; y: number; o: number; open: number}> = ({x, y, o, open}) => (
  <svg style={{position: 'absolute', left: x - 10, top: y - 150, overflow: 'visible', opacity: o}} width={60} height={160}>
    <path d={`M30,0 L${22 - open * 10},150`} stroke={P.you} strokeWidth={7} strokeLinecap="round" />
    <path d={`M30,0 L${38 + open * 10},150`} stroke={P.you} strokeWidth={7} strokeLinecap="round" />
  </svg>
);
export const S0402: React.FC = () => {
  const S = useS();
  const STOP = 3;
  // the PC steps one line every 14 frames, looping, until it reaches STOP after the swap
  const t0 = S.at('ram');
  const steps = Math.max(0, Math.floor((S.f - t0) / 14));
  const swapDone = S.at('swap', 48);
  let pc = steps % 6;
  let halted = false;
  if (S.f >= swapDone) {
    const s2 = Math.floor((S.f - swapDone) / 14);
    pc = Math.min(STOP, s2);
    if (S.f >= S.at('halt')) { pc = STOP; halted = true; }
    else if (pc >= STOP) { pc = STOP; halted = true; }
  }
  const sw = S.lin('swap', 48);
  const travel = clamp01(sw / 0.3), lift = clamp01((sw - 0.3) / 0.35), drop = clamp01((sw - 0.68) / 0.32);
  const bx = 1020, by = 330;
  const twX = lerp(bx + 900, bx + 420, travel) + lift * 640, twY = lerp(by - 60, by + 60 + tileY(STOP) + 10, travel) - lift * 40;
  const vig = halted ? S.ease('halt', 24) : 0;
  const clockFlat = halted ? 1 : 0;
  const hy = by + 60 + tileY(STOP) + TILE_H / 2; // halted line's centre, for the vignette
  return (
    <>
      <H color={P.sw}>A breakpoint in RAM</H>
      <PBox at="ram" x={130} y={470} w={400} h={170} c={P.you} s={32} sub="on your computer">Cross-debugger</PBox>
      <Svg><Arrow x1={540} y1={555} x2={1000} y2={555} at="ram" d={8} color={P.ifc} w={9} /></Svg>
      <In at="ram" d={10} x={590} y={500} w={360}><T s={24} w={700} c={P.ifc} center>debug interface</T></In>
      <In at="ram" x={bx - 40} y={by - 40} w={800} h={640} from="fade">
        <Fx w={800} h={640} effects={vig > 0 ? [vignette({amount: 0.9 * vig, radius: lerp(0.9, 0.18, vig), feather: 0.4, roundness: 1, color: '#000000', center: [0.5, (hy - (by - 40)) / 640]})] : []}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 800, height: 640, borderRadius: 26, background: rgba(P.hwFill, 0.9), border: `3px solid ${P.hw}`, boxSizing: 'border-box'}} />
          <div style={{position: 'absolute', left: 30, top: 18, fontFamily: MONO, fontWeight: 700, fontSize: 30, color: P.hw}}>RAM</div>
          <Program x={60} y={100} w={640} pc={S.on('ram') ? pc : -1} stopAt={STOP} lift={lift} dropIn={drop} halted={halted} />
          {/* the processor clock along the bottom: a square wave that draws flat when halted */}
          <svg style={{position: 'absolute', left: 40, top: 570}} width={720} height={50}>
            <path d={clockFlat ? 'M0,25 H720' : pulsePath(720, 40, 10, Array.from({length: 18}, (_, i) => [i * 40 + 40 - (S.f * 3) % 40, 20] as [number, number]).filter(p => p[0] < 700))} fill="none" stroke={P.time} strokeWidth={4} />
          </svg>
          <div style={{position: 'absolute', left: 620, top: 534, fontFamily: MONO, fontSize: 20, color: rgba(P.time, 0.8)}}>clock</div>
        </Fx>
      </In>
      {S.on('swap') && sw < 1 ? <Tweezers x={twX} y={twY} o={1 - drop * 0.9} open={lift > 0 ? 0 : 1 - travel * 0.5} /> : null}
      {halted ? <In at="halt" d={6} x={560} y={by + 270} w={380}><T s={30} w={800} c={P.bad} style={{textAlign: 'right'}}>stopped exactly here</T></In> : null}
      <Illus x={bx - 40} y={by - 84} t="instructions: illustration" at="ram" d={10} />
      <Foot at="tag" c={C.text}>RAM can be written, so the debugger just <span style={{color: P.bad}}>edits the code</span>.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0403 A breakpoint in flash (pause beat 1)
/** Flash behind a padlock; STOP bounces off; a lilac hardware-breakpoint register; address compare + glow. */
export const S0403: React.FC = () => {
  const S = useS();
  const STOP = 3;
  const ans = S.on('bounce');
  // STOP tile: hovers during the countdown, drops on 'bounce', hits the lock and fades
  const hover = Math.sin(S.f / 8) * 6;
  const b = S.lin('bounce', 30);
  const bx = b < 0.4 ? lerp(990, 930, b / 0.4) : lerp(930, 1040, (b - 0.4) / 0.6);
  const stopO = ans ? 1 - S.lin('bounce', 14, 22) : S.lin('q', 12);
  // compare: the PC steps one line every 18 frames from 'cmp' and matches at STOP
  const pcStep = S.on('cmp') ? Math.min(STOP, Math.floor((S.f - S.at('cmp')) / 18)) : -1;
  const match = pcStep === STOP;
  const matchF = S.at('cmp', STOP * 18);
  const g = match ? interpolate(S.f, [matchF, matchF + 10, matchF + 50], [0, 1, 0.55], CL) : 0;
  const fx = 140, fy = 330;
  const rx = 1060, ry = 330;
  const regRow = (i: number, at: string, d: number, val: string, label: string, glowOn: boolean) => (
    <In at={at} d={d} x={rx + 30} y={ry + 150 + i * 96} w={660} h={78} from="right">
      <Fx w={660} h={78} effects={glowOn && g > 0 ? [glow({radius: 34, intensity: 2.4 * g, threshold: 0.1, color: P.reg})] : []}>
        <div style={{position: 'absolute', inset: 6, borderRadius: 12, border: `3px solid ${P.reg}`, background: rgba(P.reg, 0.16), display: 'flex', alignItems: 'center', gap: 18, padding: '0 18px'}}>
          <span style={{fontFamily: FONT, fontWeight: 700, fontSize: 22, color: P.reg}}>{label}</span>
          <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.text}}>{val}</span>
        </div>
      </Fx>
    </In>
  );
  const dots = [
    ...(S.on('reg') ? [{i: STOP, c: P.bad}] : []),
    ...(S.on('few') ? [{i: 5, c: P.bad}] : []),
    ...(S.on('few', 24) ? [{i: 1, c: rgba(C.dim, 0.6)}] : []),
  ];
  return (
    <>
      <H color={P.reg}>Your turn: a breakpoint in flash</H>
      <Ring x={1700} y={200} />
      <In at="q" x={fx - 40} y={fy - 20} w={820} h={600} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 26, background: rgba(P.hwFill, 0.9), border: `3px solid ${P.hw}`}} />
        <div style={{position: 'absolute', left: 30, top: 18, fontFamily: MONO, fontWeight: 700, fontSize: 30, color: P.hw}}>flash (read-only)</div>
        <Lock x={720} y={14} s={0.9} />
        <Program x={40} y={100} w={660} pc={pcStep} addr={S.on('cmp')} dots={dots} halted={match} />
      </In>
      {/* the STOP tile that can't be written */}
      {stopO > 0 ? (
        <div style={{position: 'absolute', left: ans ? bx : 990, top: fy + 100 + tileY(STOP) + (ans ? 0 : hover), width: 300, height: 64, borderRadius: 12, background: rgba(P.bad, 0.85), border: `3px solid ${P.bad}`, opacity: stopO,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 32, color: '#fff', letterSpacing: 4, transform: ans ? `rotate(${b * 14}deg)` : undefined}}>STOP {ans ? '' : '?'}</div>
      ) : null}
      {!S.on('reg') ? <Mark x={1110} y={fy + 100 + tileY(STOP) - 80} ok={false} at="bounce" d={14} /> : null}
      {!ans ? <In at="q" d={20} x={990} y={350} w={600}><T s={36} w={700} lh={1.3}>The program runs from flash, which can't be patched.</T><T s={36} w={800} c={P.reg} lh={1.3} style={{marginTop: 14}}>How can it still stop on the right line?</T></In> : null}
      {/* the processor's hardware support, with breakpoint registers */}
      <In at="reg" x={rx} y={ry} w={720} h={570} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 22, border: `3px solid ${P.hw}`, background: rgba(P.hwFill, 0.5)}} />
        <div style={{position: 'absolute', left: 24, top: 16, fontFamily: FONT, fontWeight: 800, fontSize: 28, color: P.hw}}>Hardware support for debugging</div>
        <div style={{position: 'absolute', left: 24, top: 56, fontFamily: FONT, fontWeight: 600, fontSize: 22, color: C.dim}}>breakpoint registers</div>
      </In>
      {regRow(0, 'reg', 8, '0x0800_01A4', 'hardware breakpoint', true)}
      <Illus x={rx + 330} y={ry + 58} t="addresses: for example" at="reg" d={16} />
      {regRow(1, 'few', 0, '0x0800_01AC', 'hardware breakpoint', false)}
      {/* the comparison readout */}
      <In at="few" d={24} x={rx + 36} y={ry + 348} w={648} h={66} from="right">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 12, border: `3px dashed ${rgba(C.dim, 0.6)}`, display: 'flex', alignItems: 'center', padding: '0 18px', fontFamily: FONT, fontWeight: 700, fontSize: 22, color: C.dim}}>a third breakpoint: no register left</div>
      </In>
      <In at="cmp" x={rx + 30} y={ry + 450} w={660} h={90} from="fade">
        <div style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily: MONO, fontSize: 28, fontWeight: 700}}>
          <span style={{color: C.dim, fontFamily: FONT, fontSize: 22}}>running</span>
          <span style={{color: P.time, padding: '6px 12px', border: `2px solid ${P.time}`, borderRadius: 10}}>{ADDR[Math.max(0, pcStep)]}</span>
          <span style={{color: match ? P.ok : C.dim}}>{match ? '= match' : '≠'}</span>
          {match ? <span style={{color: P.bad, fontFamily: FONT, fontWeight: 800}}>→ halt</span> : null}
        </div>
      </In>
      <Foot at="few" d={30} c={C.text}>Each one needs its own register: <span style={{color: P.reg}}>only a few, often as few as two</span>.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0404 The probe and its names
/** A drum of names (cylinder) over the probe; a puzzle-tab connector that fits one chip, not the next; a drawer. */
const NAMES = ['hardware debugger', 'programmer', 'debug probe', 'in-circuit emulator', 'JTAG adapter'];
const Socket: React.FC<{x: number; y: number; kind: 'round' | 'square'; label: string}> = ({x, y, kind, label}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 220, height: 200}}>
    <Chip x={40} y={40} s={120} pins={4} />
    <svg style={{position: 'absolute', left: -4, top: 80, overflow: 'visible'}} width={40} height={40}>
      {kind === 'round' ? <path d="M0,0 h18 a16,16 0 0 1 0,32 h-18" fill={C.bg} stroke={P.cu} strokeWidth={3} /> : <rect x={0} y={2} width={24} height={28} fill={C.bg} stroke={P.cu} strokeWidth={3} />}
    </svg>
    <T s={22} w={700} c={C.dim} center style={{position: 'absolute', top: 176, left: -60, width: 340}}>{label}</T>
  </div>
);
export const S0404: React.FC = () => {
  const S = useS();
  // drum: each name in turn is said within the first ~10 s; rotate one slot per ~2.4 s, then keep turning slowly
  const t = (S.f - S.at('names')) / 30;
  const slot = 360 / NAMES.length;
  const idx = Math.max(0, t) / 2.2;
  const stepped = Math.floor(idx) + clamp01((idx % 1 - 0.7) / 0.3);
  const rot = (stepped - 2) * slot;
  const DW = 1634; // circumference for radius 260
  const drumO = 1 - S.lin('fit', 14) * 0.65;
  const plug = S.ease('fit', 22);
  const swapIn = S.ease('fit', 24, 50);
  const tryNext = S.ease('fit', 22, 80);
  const drawer = S.ease('drawer', 24);
  // the drum: names around a cylinder, faces drawn on a flat strip that the effect wraps
  const strip = (
    <div style={{position: 'absolute', left: 0, top: 0, width: DW, height: 300}}>
      {NAMES.map((n, i) => (
        <div key={n} style={{position: 'absolute', left: (i * DW) / NAMES.length, top: 0, width: DW / NAMES.length, height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', background: i % 2 ? '#16244a' : '#1b2d5a', borderLeft: `2px solid ${rgba(P.ifc, 0.4)}`}}>
          <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 44, color: C.text, textAlign: 'center', padding: '0 16px'}}>{n}</span>
        </div>
      ))}
    </div>
  );
  return (
    <>
      <H color={P.hw}>The probe and its names</H>
      <In at="names" x={143} y={262} w={DW} h={300} from="fade">
        <div style={{opacity: drumO}}>
          <Fx x={0} y={0} w={DW} h={300} effects={[cylinder({radius: 260, rotation: rot, shading: 0.5, render: 'front'})]}>
            {strip}
          </Fx>
        </div>
      </In>
      <In at="names" d={10} x={110} y={580} w={1700}><T s={26} w={600} c={C.dim} center>one device, many names</T></In>
      {/* the wire, the probe in the middle */}
      <Svg>
        <Arrow x1={180} y1={700} x2={1470} y2={700} at="names" d={6} color={P.ifc} w={9} head={false} />
      </Svg>
      <In at="names" d={10} x={110} y={636} w={300}><T s={24} w={700} c={P.you}>your computer</T></In>
      <In at="names" d={4} x={880} y={660} w={160} h={90} from="pop"><Probe x={0} y={0} s={1.3} tab="round" /></In>
      {/* processor-specific: the tab fits this chip, not the next */}
      {S.on('fit') ? (
        <>
          <div style={{opacity: 1 - swapIn, transform: `translateX(${-swapIn * 200}px)`}}>
            <Socket x={1500 - plug * 60} y={600} kind="round" label="this project's chip" />
          </div>
          {swapIn > 0 ? (
            <div style={{opacity: swapIn, transform: `translateX(${(1 - swapIn) * 300}px)`}}>
              <Socket x={1440 + (1 - tryNext) * 0} y={600} kind="square" label="the next project's chip" />
            </div>
          ) : null}
          {swapIn < 0.5 ? <Mark x={1560} y={540} at="fit" d={22} ok s={52} /> : <Mark x={1560} y={540} at="fit" d={60} ok={false} s={52} />}
          <In at="fit" d={64} x={1080} y={860} w={700}><T s={28} w={800} c={P.hw} center>one processor family, one probe</T></In>
        </>
      ) : null}
      {/* the drawer of probes */}
      {S.on('drawer') ? (
        <div style={{position: 'absolute', left: 140, top: 780, width: 760, height: 150 * drawer, overflow: 'hidden', borderRadius: 14, border: `3px solid ${P.hw}`, background: rgba(P.hwFill, 0.7)}}>
          {[0, 1, 2, 3, 4].map(i => {
            const late = i >= 3;
            const p = late ? S.sp('drawer', 20 + (i - 3) * 10) : 1;
            return <Probe key={i} x={20 + i * 146 + (late ? (1 - p) * 300 : 0)} y={34} s={1.05} />;
          })}
          <div style={{position: 'absolute', right: 16, top: 6, fontFamily: FONT, fontWeight: 700, fontSize: 20, color: P.res}}>it adds up</div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0405 printf, and the timing it changes
/** A terminal under scanlines; printf stretches the pulses; removing it brings a bug; a to-do line. */
const LOG = ['temp=21.4 ok', 'temp=21.5 ok', 'valve=open', 'temp=21.7 ok', 'tick 1042', 'temp=21.8 ok', 'valve=shut', 'tick 1043'];
export const S0405: React.FC = () => {
  const S = useS();
  // printf is in the code from the start: task A runs long. Take it out and A snaps back into B.
  const stretch = 1 - S.ease('gone', 14);
  const added = !S.on('gone');
  const W = 820;
  const aBase: [number, number][] = [[40, 90], [260, 90], [480, 90], [700, 90]];
  const aLong: [number, number][] = [[40, 130], [350, 130], [660, 130], [970, 130]];
  const a = aBase.map(([s0, w0], i) => [lerp(s0, aLong[i][0], stretch), lerp(w0, aLong[i][1], stretch)] as [number, number]);
  const bP: [number, number][] = [[290, 50], [590, 40]];
  const hl = S.on('stretch') ? S.lin('stretch', 12) * stretch : 0;
  const bug = S.on('gone') ? S.sp('gone', 14) : 0;
  const scrollEnd = S.on('gone') ? S.at('gone') : S.f;
  const scroll = S.on('term') ? Math.floor((scrollEnd - S.at('term')) / 16) : 0;
  const lines = Array.from({length: Math.min(5, scroll + 1)}, (_, i) => LOG[(Math.max(0, scroll - 4) + i) % LOG.length]);
  return (
    <>
      <H color={P.time}>printf, and the timing it changes</H>
      {/* terminal, left, under scanlines */}
      <In at="term" x={110} y={270} w={640} h={330} from="left">
        <Fx w={640} h={330} effects={[scanlines({amount: 0.45, spacing: 5, thickness: 2, offset: S.f * 0.5})]}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#04110a', border: `3px solid ${rgba(P.you, 0.6)}`}} />
          <div style={{position: 'absolute', left: 22, top: 14, fontFamily: FONT, fontWeight: 700, fontSize: 24, color: P.you}}>Serial port terminal</div>
          {lines.map((l, i) => <div key={i + l} style={{position: 'absolute', left: 26, top: 66 + i * 46, fontFamily: MONO, fontSize: 30, color: '#9df0a8'}}>{l}</div>)}
        </Fx>
      </In>
      <Illus x={110} y={612} t="log lines: illustration" at="term" d={10} />
      <Svg><Arrow x1={1060} y1={420} x2={770} y2={420} at="term" d={6} color={P.time} w={8} /></Svg>
      <In at="term" d={10} x={790} y={364} w={260}><T s={26} w={700} c={P.time} center>Serial</T></In>
      {/* the chip with its code */}
      <In at="term" x={1080} y={270} w={730} h={330} from="right">
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: rgba(P.hwFill, 0.9), border: `3px solid ${P.hw}`}} />
        <div style={{position: 'absolute', left: 22, top: 12, fontFamily: FONT, fontWeight: 700, fontSize: 22, color: P.hw}}>Running software outputs debug messages</div>
        <div style={{position: 'absolute', left: 24, top: 60, fontFamily: MONO, fontSize: 27, lineHeight: 1.5, color: C.text}}>
          <div>t = read_sensor();</div>
          {added ? <div style={{color: P.sw, background: rgba(P.sw, 0.1 + 0.25 * hl), borderRadius: 6}}>printf("t=%d\n", t);</div> : null}
          {S.on('gone') && S.lin('gone', 12) < 1 ? <div style={{color: P.bad, textDecoration: 'line-through', opacity: 1 - S.lin('gone', 12)}}>printf("t=%d\n", t);</div> : null}
          <div>update_valve(t);</div>
          <div>wait_for_tick();</div>
        </div>
      </In>
      {/* the scope: task A and task B */}
      <In at="term" d={14} x={500} y={650} w={W + 120} h={250} from="up">
        <Scope x={0} y={0} w={W + 120} h={250} title="timing">
          <text x={20} y={96} fill={C.dim} fontFamily={FONT} fontSize={22} fontWeight={700}>task A</text>
          <text x={20} y={196} fill={C.dim} fontFamily={FONT} fontSize={22} fontWeight={700}>task B</text>
          <g transform="translate(110,0)">
            {hl > 0 ? aLong.map(([s0, w0], i) => <rect key={i} x={s0 + 90} y={60} width={w0 - 90} height={50} fill={rgba(P.sw, 0.45 * hl)} />) : null}
            <path d={pulsePath(W, 110, 60, a)} fill="none" stroke={P.time} strokeWidth={4} />
            <path d={pulsePath(W, 210, 160, bP)} fill="none" stroke={rgba(P.time, 0.6)} strokeWidth={4} />
            {bug > 0 ? <rect x={286} y={56} width={58} height={160} fill={rgba(P.bad, 0.18 * bug)} stroke={P.bad} strokeWidth={2} strokeDasharray="6 6" opacity={bug} /> : null}
          </g>
        </Scope>
        {bug > 0 ? (
          <svg style={{position: 'absolute', left: 110 + 284, top: -44, overflow: 'visible', opacity: bug, transform: `scale(${0.6 + 0.4 * bug})`}} width={64} height={50}>
            <ellipse cx={32} cy={28} rx={14} ry={18} fill={P.bad} /><circle cx={32} cy={8} r={8} fill={P.bad} />
            {[-1, 1].map(s => [16, 28, 40].map(y => <line key={s + '' + y} x1={32} y1={y} x2={32 + s * 26} y2={y - 6} stroke={P.bad} strokeWidth={3} />))}
          </svg>
        ) : null}
      </In>
      <Illus x={500} y={906} t="pulse widths: illustration" at="term" d={20} />
      {added ? <In at="stretch" d={14} x={110} y={690} w={360}><T s={30} w={800} c={P.sw}>logging takes time</T></In> : null}
      {S.on('gone') ? <In at="gone" d={20} x={110} y={690} w={360}><T s={28} w={800} c={P.bad}>a bug that only shows when you stop watching</T></In> : null}
      <In at="todo" x={1480} y={800} w={340} from="pop">
        <div style={{borderRadius: 14, background: '#f4f6fb', padding: '14px 18px', boxShadow: '0 14px 34px rgba(0,0,0,0.45)'}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 20, color: '#59607a', letterSpacing: 2}}>TO DO</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 6}}>
            <div style={{width: 28, height: 28, border: '3px solid #1a2140', borderRadius: 5}} />
            <span style={{fontFamily: FONT, fontWeight: 700, fontSize: 26, color: '#1a2140'}}>make it debuggable</span>
          </div>
        </div>
      </In>
    </>
  );
};
void Fx; void Chip; void Panels; void PANEL;
