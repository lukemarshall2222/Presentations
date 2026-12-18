// Where is it? (S0201 to S0205): the home sensor at the shed door, the striped wheel, the absolute disc under the
// turntable, its eight codes, and the wiring under the baize.
import React from 'react';
import {longShadows} from '@remotion/effects/long-shadows';
import {C, FONT, MONO, H, Svg, rgba, useS, In, T, Chip, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {V} from '../values';
import {Loco, Track, Wheel, clamp01, lerp, smooth, mix} from '../rail';
import {Controller, Chip as IC} from '../parts';
import {Pane, ez, li, since, SLabel} from '../motifs';
import {Turntable} from './b';

type S_ = ReturnType<typeof useS>;

// ================================================================ S0201 Breaking the beam
// The siding runs left into the shed. The doorway is seen a little from the side: the near post stands in front of
// the track, the far post behind it, up and to the left. A lamp on the near post shines across to a sensor on the far one.
const RAIL = 800, DOOR = 640, DEPTH = 80;
const LAMP: [number, number] = [DOOR + 16, 690], SENS: [number, number] = [DOOR - DEPTH + 16, 690 - DEPTH];
const LS = 1.45;           // loco scale
export const S0201: React.FC = () => {
  const S = useS();
  // where the beam crosses the loco's height band: the rear buffers break it here
  const beamX = (LAMP[0] + SENS[0]) / 2;
  const fs = S.at('slow', 6), ft = S.at('trips');
  const v = 2.4;                                                // px a frame: a crawl
  const rear0 = beamX + v * (ft - fs);
  const rear = S.f < fs ? rear0 : S.f < ft ? rear0 - v * (S.f - fs) : beamX - 6 * (1 - Math.exp(-(S.f - ft) / 5));
  const front = rear + 300 * LS;
  const tripped = S.on('trips');
  const duty = S.on('slow') && !tripped ? 8 * ez(S, 'slow', 6) : 0;
  const sh = tripped ? ez(S, 'trips', 10) : 0;
  const counter = S.on('zero') ? '0' : S.on('home') ? '–' : '';
  const home = S.on('home') ? ez(S, 'home', 12) : 0;
  const ticks = S.on('zero') ? ez(S, 'zero', 30, 6) : 0;
  const locoLayer = (
    <svg width={1400} height={560} viewBox="300 330 1400 560" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <Loco x={front} y={RAIL} s={LS} dist={(rear0 - rear)} shadow={false} />
    </svg>
  );
  return <>
    <H>Breaking the beam</H>
    <Svg>
      {/* the baize and the siding */}
      <rect x={0} y={RAIL - 120} width={1920} height={300} fill={C.baize} />
      <rect x={0} y={RAIL + 180} width={1920} height={50} fill={C.wood} /><rect x={0} y={RAIL + 180} width={1920} height={6} fill={C.woodHi} />
      {/* the shed: far wall, roof, and the doorway frame's far post */}
      <rect x={0} y={330} width={DOOR - DEPTH} height={RAIL - 330 - DEPTH + 30} fill="#6e4436" />
      {Array.from({length: 16}, (_, r) => <line key={r} x1={0} x2={DOOR - DEPTH} y1={344 + r * 22} y2={344 + r * 22} stroke="#4f2f25" strokeWidth={1.5} opacity={0.6} />)}
      <path d={`M 0 300 L ${DOOR - DEPTH} 300 L ${DOOR + 20} ${300 + DEPTH - 10} L 0 ${300 + DEPTH - 10} Z`} fill="#3a3f45" opacity={0.92} />
      <rect x={SENS[0] - 14} y={330} width={28} height={RAIL - 330 - DEPTH + 30} fill="#5a3a2e" stroke="#3b241c" strokeWidth={2} />
      {/* the sensor on the far post */}
      <rect x={SENS[0] - 22} y={SENS[1] - 22} width={44} height={44} rx={8} fill="#1d2023" stroke={C.steel} strokeWidth={3} />
      <circle cx={SENS[0]} cy={SENS[1]} r={11} fill={tripped ? '#202326' : '#fff1c0'} />
      <Track x1={-20} x2={1940} y={RAIL} s={1.3} />
      {/* the beam: lamp to sensor */}
      {!tripped || S.f < ft + 3 ? <line x1={LAMP[0]} y1={LAMP[1]} x2={SENS[0]} y2={SENS[1]} stroke="#fff1c0" strokeWidth={4 + 3 * home} opacity={0.85} /> : null}
      {/* the count measured from the beam's line */}
      {ticks > 0 ? <g opacity={ticks}>
        {Array.from({length: 40}, (_, i) => { const x = beamX + i * 24; return x < beamX + 900 * ticks ? <line key={i} x1={x} y1={RAIL + 40} x2={x} y2={RAIL + (i % 5 ? 58 : 70)} stroke={C.mark} strokeWidth={i ? 2.5 : 4} /> : null; })}
        <line x1={beamX} y1={RAIL + 40} x2={beamX + 900 * ticks} y2={RAIL + 40} stroke={C.mark} strokeWidth={3} />
        <text x={beamX} y={RAIL + 104} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.mark}>0</text>
        <text x={beamX + 60} y={RAIL + 104} fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.mark}>count from here →</text>
      </g> : null}
    </Svg>
    {/* R1, with its long shadow thrown up and to the left across the doorway once it breaks the beam */}
    <Fx x={300} y={330} w={1400} h={560} effects={sh > 0 ? [longShadows({length: 130 * sh, angle: 225, color: '#05070a', opacity: 0.85 * sh})] : []}>{locoLayer}</Fx>
    <Svg>
      {/* the near post and its lamp, in front of the loco */}
      <rect x={LAMP[0] - 15} y={300 + DEPTH - 10} width={30} height={RAIL + 40 - 300 - DEPTH + 10} fill="#7a4a3a" stroke="#3b241c" strokeWidth={2} />
      <rect x={LAMP[0] - 24} y={LAMP[1] - 22} width={48} height={44} rx={8} fill="#1d2023" stroke={C.steel} strokeWidth={3} />
      <circle cx={LAMP[0]} cy={LAMP[1]} r={12} fill="#fff1c0" />
      {home > 0 ? <g opacity={home}>
        <line x1={LAMP[0] + 10} y1={LAMP[1] - 26} x2={LAMP[0] + 60} y2={400} stroke={C.dim} strokeWidth={2} />
        <SLabel x={LAMP[0] + 140} y={392} t="home sensor" s={28} />
      </g> : null}
      {/* the counter beside the shed */}
      {counter ? <g transform="translate(160,420)">
        <rect x={0} y={0} width={240} height={110} rx={12} fill="#0e1114" stroke={rgba(C.brass, 0.6)} strokeWidth={3} />
        <text x={20} y={36} fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.dim}>position count</text>
        <text x={220} y={94} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={54} fill={S.on('zero') ? C.brass : C.dim}>{counter}</text>
      </g> : null}
    </Svg>
    <Pane at="abs" x={1080} y={250} w={760} s={28}><b style={{color: C.brass}}>absolute</b>: read it</Pane>
    <Pane at="rel" x={1080} y={330} w={760} s={28}><b style={{color: C.brass}}>relative</b>: count from somewhere</Pane>
    <Pane at="slow" x={1080} y={410} w={760} s={28}><b>home</b>: move slowly until the sensor trips → <b style={{color: C.brass}}>zero</b></Pane>
    <Controller duty={duty} />
    <Illus x={100} y={972} at={0} />
    <Illus x={320} y={972} at="slow" t="for example" />
  </>;
};

// ================================================================ S0202 Counting stripes
const EI = V.encoder_inc;
/** A wheel face painted in n alternating sectors, turned by a (degrees). */
const Striped: React.FC<{r: number; a: number; n: number}> = ({r, a, n}) => (
  <g transform={`rotate(${a})`}>
    {Array.from({length: n}, (_, i) => { const a0 = (i * 360 / n) * Math.PI / 180, a1 = ((i + 1) * 360 / n) * Math.PI / 180;
      return <path key={i} d={`M 0 0 L ${Math.cos(a0) * r} ${Math.sin(a0) * r} A ${r} ${r} 0 0 1 ${Math.cos(a1) * r} ${Math.sin(a1) * r} Z`} fill={i % 2 ? '#141414' : '#f1ece0'} />; })}
    <circle r={r * 0.2} fill={C.maroon} stroke={C.maroonLo} strokeWidth={r * 0.03} />
  </g>
);
export const S0202: React.FC = () => {
  const S = useS();
  const W0 = S.at('stripes', 4);
  const deg = 2.1;                                            // degrees a frame while it turns
  const turn = Math.max(0, S.f - W0) * deg;
  const sector = (a: number) => Math.floor(((90 - a) % 360 + 360) % 360 / (360 / EI.stripes));   // the sector under the eye (at the bottom)
  const level = (a: number) => sector(a) % 2 === 0 ? 1 : 0;      // white reads 1
  const pull = smooth(clamp01(since(S, 'strip') / 40));
  const edges = S.f < W0 ? 0 : Math.floor(turn / (360 / EI.stripes));
  // straight strip after the pull-back: the loco rolls on and the eye under it reads printed marks
  const roll = S.on('strip', 40) ? Math.min(300, (S.f - S.at('strip', 40)) * 4) : 0;
  const stripCount = S.on('strip', 40) ? Math.floor(roll / 28) : 0;
  const count = edges + stripCount;
  // the square wave: one sample a frame, plotted right of the wheel
  const N = Math.max(0, Math.min(S.f - W0, 260));
  const wx0 = 760, wy = 345, wdx = 2.6;
  let d = '';
  for (let k = 0; k <= N; k++) { const a = k * deg, lv = level(a); const x = wx0 + k * wdx, y = wy + (lv ? 0 : 70); d += (k ? ` L ${x} ${y}` : `M ${x} ${y}`); if (k < N && level((k + 1) * deg) !== lv) d += ` L ${x + wdx} ${y} L ${x + wdx} ${wy + (lv ? 70 : 0)}`; }
  // the processor next to the counter is busy with something else
  const busy = (S.f % 40) / 40;
  const LX = 1000, LY = 860, LSc = 1.3, wr = 26 * LSc;
  const wheelT = `translate(${lerp(400, LX - 238 * LSc + roll, pull)},${lerp(600, LY - wr, pull)}) scale(${lerp(1, wr / 236, pull)})`;
  return <>
    <H>Counting stripes</H>
    <Svg>
      {pull > 0 ? <g opacity={pull}>
        <rect x={0} y={LY - 70} width={1920} height={200} fill={C.baize} />
        <Track x1={-20} x2={1940} y={LY} s={1.3} />
        {/* the printed strip of marks beside the rail */}
        {Array.from({length: 68}, (_, i) => <rect key={i} x={i * 28} y={LY + 26} width={14} height={18} fill={i % 2 ? '#141414' : '#f1ece0'} />)}
        <g transform={`translate(${roll},0)`}><Loco x={LX} y={LY} s={LSc} dist={roll / LSc} /><rect x={LX - 150 * LSc} y={LY + 4} width={22} height={18} rx={4} fill="#1d2023" stroke={C.steel} strokeWidth={2} /><circle cx={LX - 150 * LSc + 11} cy={LY + 20} r={5} fill="#e8c33a" /></g>
      </g> : null}
      <g transform={wheelT}>
        <circle r={240} fill="#1b1917" />
        <circle r={236} fill="none" stroke="#8f979e" strokeWidth={10} />
        <Striped r={230} a={turn + roll / (26 * 1.3) * 180 / Math.PI} n={EI.stripes} />
      </g>
      {pull < 1 ? <g opacity={1 - pull}>
        {/* the eye under the wheel */}
        <rect x={370} y={862} width={60} height={46} rx={10} fill="#1d2023" stroke={C.steel} strokeWidth={3} />
        <circle cx={400} cy={862} r={10} fill={S.f >= W0 && level(turn) ? '#e8c33a' : '#55490f'} />
        <line x1={400} y1={852} x2={400} y2={830} stroke="#e8c33a" strokeWidth={3} strokeDasharray="4 4" />
        <SLabel x={400} y={960} t="sensor eye" s={26} />
        {/* the wave */}
        {S.on('stripes') ? <g>
          <text x={wx0 - 20} y={wy + 8} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.text}>1</text>
          <text x={wx0 - 20} y={wy + 78} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.text}>0</text>
          <path d={d} fill="none" stroke="#e8c33a" strokeWidth={4} strokeLinejoin="round" />
        </g> : null}
      </g> : null}
    </Svg>
    {/* the counter and the processor beside it */}
    {S.on('counter') ? <In at="counter" x={1140} y={450} from="up">
      <div style={{display: 'flex', gap: 24, alignItems: 'center'}}>
        <div style={{background: '#0e1114', border: `3px solid ${rgba(C.brass, 0.6)}`, borderRadius: 14, padding: '10px 22px', width: 260, boxSizing: 'border-box'}}>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>counter</div>
          <div style={{fontFamily: MONO, fontSize: 58, fontWeight: 700, color: C.brass, textAlign: 'right'}}>{count}</div>
        </div>
        <div style={{background: '#22262b', border: `2px solid ${C.line}`, borderRadius: 10, padding: '10px 18px', width: 260, boxSizing: 'border-box'}}>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.text}}>processor</div>
          <div style={{fontFamily: FONT, fontSize: 22, color: C.dim}}>busy with something else</div>
          <div style={{height: 8, marginTop: 8, background: rgba(C.out, 0.2), borderRadius: 4}}><div style={{width: `${busy * 100}%`, height: '100%', background: C.out, borderRadius: 4}} /></div>
        </div>
      </div>
    </In> : null}
    <Pane at="ones" x={760} y={260} w={1080} s={28}><b style={{color: C.brass}}>optical encoder</b>: stripes → 1s and 0s → a counter</Pane>
    <Pane at="sixteen" x={760} y={830} w={1080} s={27} out="strip"><i>for example</i>: {EI.stripes} stripes, a wheel {EI.wheel_mm} mm across → about {Math.round(EI.mm_per_count)} mm a count</Pane>
    <Pane at="strip" d={30} x={100} y={470} w={620} s={28}>the same ticks, in a straight line</Pane>
    <Illus x={1600} y={972} at={0} />
  </>;
};

// ================================================================ S0203 Pause: how many positions?
const EA = V.encoder_abs;
/** The absolute disc: three rings (inner = first bit), sector j carries code gray[j]; drawn at angle a. */
export const CodeDisc: React.FC<{r: number; a: number; codes: string[]; o?: number}> = ({r, a, codes, o = 1}) => {
  const rings = [[0.3, 0.53], [0.55, 0.77], [0.79, 1]];
  return (
    <g transform={`rotate(${a})`} opacity={o}>
      <circle r={r} fill="#141414" />
      {codes.map((c, j) => rings.map(([r0, r1], k) => {
        if (c[k] !== '1') return null;
        const a0 = (-j * 45 - 22.5) * Math.PI / 180, a1 = (-j * 45 + 22.5) * Math.PI / 180;
        const R0 = r0 * r, R1 = r1 * r;
        return <path key={j + '-' + k} d={`M ${Math.cos(a0) * R0} ${Math.sin(a0) * R0} L ${Math.cos(a0) * R1} ${Math.sin(a0) * R1} A ${R1} ${R1} 0 0 1 ${Math.cos(a1) * R1} ${Math.sin(a1) * R1} L ${Math.cos(a1) * R0} ${Math.sin(a1) * R0} A ${R0} ${R0} 0 0 0 ${Math.cos(a0) * R0} ${Math.sin(a0) * R0} Z`} fill="#f1ece0" />;
      }))}
      {rings.map(([r0], k) => <circle key={k} r={r0 * r} fill="none" stroke="#444" strokeWidth={1.5} />)}
      <circle r={r * 0.28} fill="#2b2e31" />
    </g>
  );
};
/** Three eyes in a row along the radius at angle 0, each wired to its pin; lit shows the bit each reads. */
const Eyes: React.FC<{x: number; y: number; r: number; bits?: string; pins?: boolean}> = ({x, y, r, bits, pins = true}) => {
  const rr = [0.415, 0.66, 0.895].map(f => f * r);
  return (
    <g>
      {rr.map((d, k) => <g key={k}>
        {pins ? <path d={`M ${x + d} ${y - 14} C ${x + d} ${y - 140 - k * 30} ${x + 420} ${y - 220 - k * 50} ${x + 560} ${y - 240 - k * 50}`} fill="none" stroke={['#e8c33a', '#5fbf7f', '#3a9de8'][k]} strokeWidth={4} /> : null}
        <rect x={x + d - 13} y={y - 13} width={26} height={26} rx={6} fill="#1d2023" stroke={C.steel} strokeWidth={2.5} />
        <circle cx={x + d} cy={y} r={7} fill={bits ? (bits[k] === '1' ? '#e8c33a' : '#3a3420') : '#e8c33a'} />
      </g>)}
      {pins ? <g>
        <rect x={x + 560} y={y - 370} width={170} height={200} rx={10} fill="#22262b" stroke={C.line} strokeWidth={2} />
        {[0, 1, 2].map(k => <g key={k}><rect x={x + 548} y={y - 244 - k * 50} width={16} height={10} fill="#b9c0c6" /><text x={x + 580} y={y - 232 - k * 50} fontFamily={MONO} fontWeight={700} fontSize={22} fill={C.text}>pin {k}</text></g>)}
        <text x={x + 645} y={y - 384} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.dim}>inputs</text>
      </g> : null}
    </g>
  );
};
export const S0203: React.FC = () => {
  const S = useS();
  const see = 1 - 0.8 * ez(S, 'rings', 20);
  return <>
    <H>How many positions?</H>
    <Svg>
      <Turntable x={560} y={620} r={250} a={0} deckO={see} hub={false}>
        {S.on('rings') ? <CodeDisc r={225} a={0} codes={EA.gray} o={ez(S, 'rings', 20)} /> : null}
      </Turntable>
      {S.on('three') ? <g opacity={ez(S, 'three', 14)}><Eyes x={560} y={620} r={225} /></g> : null}
    </Svg>
    <Pane at="three" x={1240} y={560} w={600} s={30}>3 rings · 3 sensors · 3 input pins</Pane>
    <Pane at="mm" x={1240} y={650} w={600} s={30}>1 mm of travel per turn</Pane>
    <Pane at="mm" d={10} x={1240} y={740} w={600} s={30} c={C.amber}>how many positions? how fine?</Pane>
    <Ring x={1540} y={910} r={56} />
    <Illus x={100} y={972} at={0} />
  </>;
};

// ================================================================ S0204 Answer: eight, an eighth of a millimetre
export const S0204: React.FC = () => {
  const S = useS();
  const f0 = S.at('t0', 6), dt = Math.max(16, Math.floor((S.at('mm') - f0) / 8));
  const k = S.f < f0 ? 0 : Math.min(7, Math.floor((S.f - f0) / dt));
  const into = S.f - f0 - k * dt;
  const a = 45 * k + (k < 7 ? 45 * smooth(clamp01((into - dt + 8) / 8)) : 0);
  const written = S.f < f0 ? 0 : Math.min(8, k + 1);
  const lift = S.on('one') ? ez(S, 'one', 20) : 0;
  const wrong = S.on('never') ? ez(S, 'never', 14) : 0;
  const pair = [2, 3];
  const codes = EA.gray as string[];
  const plain = Array.from({length: 8}, (_, i) => i.toString(2).padStart(3, '0'));
  const Dots: React.FC<{c: string; x: number; y: number; diff?: string; s?: number; strike?: boolean}> = ({c, x, y, diff, s = 1, strike}) => (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[0, 1, 2].map(i => <g key={i}>
        {diff && diff[i] !== c[i] ? <circle cx={i * 40} cy={0} r={19} fill="none" stroke={strike ? C.red : C.brass} strokeWidth={4} /> : null}
        <circle cx={i * 40} cy={0} r={13} fill={c[i] === '1' ? '#f1ece0' : '#1b1b1b'} stroke="#888" strokeWidth={2} />
      </g>)}
      <text x={140} y={11} fontFamily={MONO} fontWeight={700} fontSize={32} fill={C.text}>{c}</text>
    </g>
  );
  return <>
    <H>Eight roads, eight codes</H>
    <Svg>
      <Turntable x={540} y={650} r={230} a={a} deckO={0.2} hub={false}>
        <CodeDisc r={205} a={a} codes={codes} />
      </Turntable>
      <Eyes x={540} y={650} r={205} bits={codes[k]} pins={false} />
      {/* each road carries the code read when the deck pointed at it */}
      {codes.map((c, r) => r < written ? (() => { const t = r * 45 * Math.PI / 180; const x = 540 + Math.cos(t) * 385, y = 650 + Math.sin(t) * 370;
        return <g key={r} opacity={clamp01((S.f - f0 - r * dt) / 8)}>
          <rect x={x - 46} y={y - 22} width={92} height={44} rx={8} fill="rgba(12,14,17,0.85)" stroke={r === k && written < 9 ? C.brass : rgba(C.dim, 0.4)} strokeWidth={2} />
          <text x={x} y={y + 11} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={pair.includes(r) && lift > 0 ? C.brass : C.text}>{c}</text>
        </g>; })() : null)}
      {/* two neighbours lifted out: one dot differs */}
      {lift > 0 ? <g opacity={lift}>
        <rect x={1100} y={560} width={360} height={190} rx={14} fill="rgba(12,14,17,0.88)" stroke={rgba(C.brass, 0.6)} strokeWidth={2} />
        <Dots c={codes[pair[0]]} x={1140} y={620} diff={codes[pair[1]]} />
        <Dots c={codes[pair[1]]} x={1140} y={690} diff={codes[pair[0]]} />
        <text x={1280} y={790} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.brass}>one ring changes</text>
      </g> : null}
      {wrong > 0 ? <g opacity={wrong}>
        <rect x={1490} y={560} width={360} height={190} rx={14} fill="rgba(40,12,16,0.85)" stroke={rgba(C.red, 0.7)} strokeWidth={2} />
        <Dots c={plain[3]} x={1530} y={620} diff={plain[4]} strike />
        <Dots c={plain[4]} x={1530} y={690} diff={plain[3]} strike />
        <line x1={1510} y1={655} x2={1830} y2={655} stroke={C.red} strokeWidth={5} />
        <text x={1670} y={790} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.red}>wrong order: all three</text>
      </g> : null}
    </Svg>
    <Pane at="bits" x={1100} y={250} w={750} s={30}>2 × 2 × 2 = <b style={{color: C.brass}}>{EA.positions} positions</b></Pane>
    <Pane at="eighths" x={1100} y={330} w={750} s={30}>360° ÷ {EA.positions} = {EA.deg}°</Pane>
    <Pane at="mm" x={1100} y={410} w={750} s={30}>{EA.mm_per_turn} mm ÷ {EA.positions} = <b style={{color: C.brass}}>{EA.mm_per_position} mm</b></Pane>
    <Illus x={100} y={972} at={0} />
  </>;
};

// ================================================================ S0205 Under the baize
/** The wiring under the table, laid out like the classic motor-and-encoder diagram. */
const Wiring: React.FC<{S: S_}> = ({S}) => {
  const pwm = S.on('pwm') ? since(S, 'pwm') : -1;
  const turning = S.on('gears');
  const creep = S.on('creep') && !S.on('knows');
  const spin = turning ? (creep ? since(S, 'gears') * 3 - since(S, 'creep') * 2.2 : since(S, 'gears') * 3) : 0;
  const homePulse = S.on('creep') ? Math.exp(-Math.max(0, since(S, 'creep', 24)) / 8) * (S.on('creep', 24) ? 1 : 0) : 0;
  const eyeTicks = S.on('eye');
  const W = (d: string, c: string, w = 5, o = 1) => <path d={d} fill="none" stroke={c} strokeWidth={w} opacity={o} strokeLinecap="round" />;
  const yP = 420, yH = 590, yC = 760;
  return (
    <svg width={1720} height={760} viewBox="100 230 1720 760" style={{position: 'absolute', left: 100, top: 230}}>
      <rect x={100} y={230} width={1720} height={760} rx={18} fill="#1a1d20" />
      {Array.from({length: 18}, (_, i) => <line key={i} x1={100 + i * 100} y1={230} x2={100 + i * 100} y2={990} stroke="#22262a" strokeWidth={2} />)}
      {/* processor */}
      <rect x={150} y={330} width={300} height={540} rx={12} fill="#22303a" stroke="#4a6a7a" strokeWidth={3} />
      <text x={300} y={300} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={32} fill={C.text}>processor</text>
      {[{y: yP, t: 'PWM outputs'}, {y: yH, t: 'home input'}, {y: yC, t: 'counter input'}].map((p, i) => <g key={i}><rect x={440} y={p.y - 10} width={30} height={20} fill="#b9c0c6" /><text x={425} y={p.y + 9} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.text}>{p.t}</text></g>)}
      {/* drive circuitry */}
      <rect x={600} y={yP - 70} width={200} height={140} rx={10} fill="#2b2e31" stroke={C.steel} strokeWidth={3} />
      <text x={700} y={yP - 6} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.text}>drive</text>
      <text x={700} y={yP + 26} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.text}>circuitry</text>
      {W(`M 470 ${yP} H 600`, C.out)}{W(`M 800 ${yP} H 930`, C.pos, 9)}
      {pwm >= 0 ? Array.from({length: 4}, (_, i) => { const x = 470 + ((pwm * 4 + i * 34) % 130); return <rect key={i} x={x} y={yP - 22} width={14} height={18} fill={C.out} />; }) : null}
      {pwm >= 0 ? Array.from({length: 4}, (_, i) => { const x = 800 + ((pwm * 4 + i * 34) % 130); return <rect key={i} x={x} y={yP - 26} width={16} height={22} fill={C.pos} />; }) : null}
      {/* motor */}
      <g transform={`translate(1010,${yP})`}><rect x={-80} y={-60} width={160} height={120} rx={50} fill="#3a7bd5" stroke="#1d4a8a" strokeWidth={3} /><rect x={80} y={-10} width={60} height={20} fill="#c7ccd1" /><text x={0} y={-80} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.text}>motor</text></g>
      {/* gears (mechanical, dashed box) */}
      <rect x={1150} y={yP - 110} width={250} height={220} rx={14} fill="none" stroke={C.dim} strokeWidth={2.5} strokeDasharray="10 8" />
      {[{x: 1210, r: 34, t: 10, k: 1}, {x: 1305, r: 54, t: 16, k: -0.63}].map((g, i) => <g key={i} transform={`translate(${g.x},${yP}) rotate(${spin * g.k})`}>
        {Array.from({length: g.t}, (_, k) => <rect key={k} x={-5} y={-g.r - 7} width={10} height={14} fill={C.brass} transform={`rotate(${k * 360 / g.t})`} />)}
        <circle r={g.r} fill={C.brass} /><circle r={6} fill="#5a4a2a" /></g>)}
      <text x={1275} y={yP - 124} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.text}>gears</text>
      {/* encoder disc and its eye */}
      <g transform={`translate(1580,${yP}) rotate(${spin * 0.4})`}>{Array.from({length: 16}, (_, i) => { const a0 = i * 22.5 * Math.PI / 180, a1 = (i + 1) * 22.5 * Math.PI / 180; return <path key={i} d={`M 0 0 L ${Math.cos(a0) * 90} ${Math.sin(a0) * 90} A 90 90 0 0 1 ${Math.cos(a1) * 90} ${Math.sin(a1) * 90} Z`} fill={i % 2 ? '#141414' : '#f1ece0'} />; })}<circle r={16} fill="#555" /></g>
      <text x={1580} y={yP - 112} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.text}>encoder</text>
      {W(`M 1400 ${yP} H 1490`, C.steel, 6)}
      <g transform={`translate(1580,${yP + 130})`}><path d="M -26 0 Q 0 -30 26 0 Q 0 30 -26 0 Z" fill="#3a9de8" /><circle r={9} fill="#0e1114" /></g>
      <text x={1640} y={yP + 210} fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.text}>optical sensor</text>
      {W(`M 1580 ${yP + 155} V ${yC} H 470`, '#e8c33a', 4)}
      {eyeTicks ? Array.from({length: 6}, (_, i) => { const t = ((since(S, 'eye') * 7 + i * 180) % 1100); return <rect key={i} x={1580 - t + (t > 1080 - 1580 + 470 ? 0 : 0)} y={yC - 12} width={6} height={24} fill="#e8c33a" opacity={1580 - t > 470 ? 1 : 0} />; }) : null}
      {/* home sensor: a flag on the gear shaft passes through a slot */}
      <g transform={`translate(1275,${yH + 20})`}><rect x={-40} y={-20} width={80} height={60} rx={6} fill="#2f9a4a" stroke="#1d6a30" strokeWidth={3} /><rect x={-14} y={-46} width={28} height={30} fill="#b9e0c0" /></g>
      <text x={1275} y={yH + 104} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.text}>home sensor</text>
      {W(`M 1235 ${yH + 30} H 470`, S.on('home') ? mix('#6a7a6e', '#9fe0b0', homePulse) : '#4a5a4e', 4 + 6 * homePulse)}
      {homePulse > 0.05 ? <circle cx={lerp(1235, 470, clamp01(since(S, 'creep', 24) / 18))} cy={yH + 30} r={14} fill="#9fe0b0" opacity={homePulse} /> : null}
    </svg>
  );
};
export const S0205: React.FC = () => {
  const S = useS();
  const lid = S.on('knows') ? 1 - ez(S, 'knows', 26, 10) : ez(S, 't0', 30, 4);
  return <>
    <div style={{position: 'absolute', inset: 0}}><Wiring S={S} /></div>
    <H>Under the baize</H>
    {/* the table top, hinged at its far edge, lifts like a lid */}
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, perspective: 1800, perspectiveOrigin: '50% 10%', pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: 100, top: 230, width: 1720, height: 760, transformOrigin: '50% 0%', transform: `rotateX(${-100 * lid}deg)`, opacity: lid > 0.92 ? 0 : 1}}>
        <svg width={1720} height={760} style={{position: 'absolute', inset: 0}}>
          <rect x={0} y={0} width={1720} height={760} rx={14} fill={C.baize} />
          {Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 397) % 1720} cy={(i * 211) % 760} r={2.5} fill={C.baizeHi} opacity={0.4} />)}
          <Track x1={40} x2={1680} y={520} s={1.2} />
          <Loco x={900} y={520} s={1.3} />
          <rect x={0} y={700} width={1720} height={60} fill={C.wood} />
        </svg>
      </div>
    </div>
    <Illus x={1600} y={180} at={0} />
  </>;
};
