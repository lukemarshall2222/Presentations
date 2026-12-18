// The weaving mill in cross-section, one wide drawing (3800 × 1240 world units) that S6.4, S7.3 and S8.2 move through
// and that S0.1 shows with its links undone. Left to right: button desk and main lever, sensor, carding comb, spinner,
// gate, the fork, the spool shelf (storage) and the loom (screen). Everything hangs off one line shaft under the roof.
import React from 'react';
import {C, FONT, MONO, rgba, rnd} from './kit';
import {M} from './palette';
import {Head, P2, Plank, Spool, Thread, clamp01, hang, lerp, mix, shade, crv} from './motifs';
import {V} from './values';

export const MW = 3800, MH = 1240, FLOOR = 1160, SHAFT = 250;
export const CX = {buttons: 230, lever: 455, sensor: 760, comb: 1270, spin: 1740, gate: 2170, fork: 2370, store: 3130, screen: 3220};
export const SY = [700, 742, 784, 826];            // the four strands' heights
const KEEP = [1, 2];                               // the two the gate lets through
const SHELF = 540;

/** A camera on the mill: world point (cx, cy) sits at screen point (sx, sy), k px a unit. */
export const view = (cx: number, cy: number, k: number, sx = 960, sy = 600) => `translate(${sx - cx * k},${sy - cy * k}) scale(${k})`;
export const toScreen = (p: P2, cx: number, cy: number, k: number, sx = 960, sy = 600): P2 => [sx + (p[0] - cx) * k, sy + (p[1] - cy) * k];

const Wheel: React.FC<{x: number; y: number; r: number; a?: number; spokes?: number; c?: string; rim?: number}> = ({x, y, r, a = 0, spokes = 6, c = M.iron, rim = 12}) => (
  <g transform={`translate(${x},${y}) rotate(${a})`}>
    <circle r={r} fill="none" stroke={M.ironLo} strokeWidth={rim + 5} /><circle r={r} fill="none" stroke={c} strokeWidth={rim} />
    {Array.from({length: spokes}, (_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * 2 * Math.PI / spokes) * r} y2={Math.sin(i * 2 * Math.PI / spokes) * r} stroke={c} strokeWidth={rim * 0.6} />)}
    <circle r={rim * 1.3} fill={M.ironHi} stroke={M.ironLo} strokeWidth={3} />
  </g>
);
export {Wheel};
const Belt: React.FC<{x: number; y: number; r: number; t: number}> = ({x, y, r, t}) => <g fill="none" stroke="#5b4030" strokeWidth={10}><path d={`M ${x - 30} ${SHAFT} L ${x - r} ${y} M ${x + 30} ${SHAFT} L ${x + r} ${y}`} /><path d={`M ${x - 30} ${SHAFT} L ${x - r} ${y} M ${x + 30} ${SHAFT} L ${x + r} ${y}`} stroke="#8a6548" strokeWidth={3} strokeDasharray="14 22" strokeDashoffset={-t} /></g>;

export const Building: React.FC<{run?: number; dark?: number}> = ({run = 0, dark = 0}) => {
  const teeth = 8, tw = MW / teeth;
  const roof = `M 0 200 ` + Array.from({length: teeth}, (_, i) => `L ${i * tw} 40 L ${(i + 1) * tw} 200`).join(' ') + ` L ${MW} ${FLOOR} L 0 ${FLOOR} Z`;
  const bricks: string[] = [];
  for (let r = 0; r < 24; r++) for (let c = 0; c < 48; c++) if (rnd(`b${r}-${c}`) > 0.72) bricks.push(`M${c * 80 + (r % 2) * 40} ${212 + r * 40}h72v32h-72z`);
  return <g>
    <path d={roof} fill={M.wall} />
    <path d={bricks.join('')} fill={M.wallLine} />
    {Array.from({length: 7}, (_, i) => { const x = 420 + i * 480; return <g key={i}><path d={`M ${x} 560 V 380 a 60 60 0 0 1 120 0 V 560 Z`} fill={mix('#3a4663', '#1c2130', dark)} stroke={M.brickLo} strokeWidth={10} /><path d={`M ${x + 60} 320 V 560 M ${x} 440 H ${x + 120}`} stroke={M.brickLo} strokeWidth={6} /></g>; })}
    <path d={`M 0 200 ` + Array.from({length: teeth}, (_, i) => `L ${i * tw} 40 L ${(i + 1) * tw} 200`).join(' ')} fill="none" stroke={M.brick} strokeWidth={26} strokeLinejoin="round" />
    {Array.from({length: teeth}, (_, i) => <path key={i} d={`M ${i * tw + 14} 72 V 186`} stroke="#6d86b0" strokeWidth={12} opacity={0.55 * (1 - dark)} />)}
    <rect x={-14} y={190} width={28} height={FLOOR - 160} fill={M.brick} /><rect x={MW - 14} y={190} width={28} height={FLOOR - 160} fill={M.brick} />
    {/* the line shaft that drives everything */}
    <rect x={120} y={SHAFT - 8} width={MW - 240} height={16} rx={6} fill={M.iron} /><rect x={120} y={SHAFT - 8} width={MW - 240} height={5} fill={M.ironHi} />
    {Array.from({length: 9}, (_, i) => <rect key={i} x={180 + i * 430} y={200} width={14} height={56} fill={M.ironLo} />)}
    <rect x={-40} y={FLOOR} width={MW + 80} height={46} fill={M.floor} /><rect x={-40} y={FLOOR} width={MW + 80} height={8} fill="#6d5a50" />
    {Array.from({length: 24}, (_, i) => <line key={i} x1={i * 160} y1={FLOOR + 8} x2={i * 160} y2={FLOOR + 46} stroke="#2e2622" strokeWidth={4} />)}
    <rect x={-40} y={FLOOR + 46} width={MW + 80} height={34} fill={M.brickLo} />
    {void run}
  </g>;
};

type On = Partial<Record<'buttons' | 'sensor' | 'comb' | 'spin' | 'gate' | 'store' | 'screen', number>>;
const Glow: React.FC<{x: number; y: number; r: number; o: number; id: string}> = ({x, y, r, o, id}) => o <= 0 ? null : <g><defs><radialGradient id={`gl-${id}`}><stop offset="0" stopColor={M.lamp} stopOpacity={0.42 * o} /><stop offset="1" stopColor={M.lamp} stopOpacity={0} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#gl-${id})`} /></g>;
/** A machine's lamp: lit when it runs. */
const Lamp: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => <g><line x1={x} y1={y - 46} x2={x} y2={y - 14} stroke={M.ironLo} strokeWidth={6} /><path d={`M ${x - 26} ${y + 4} Q ${x} ${y - 32} ${x + 26} ${y + 4} Z`} fill={M.ironLo} /><circle cx={x} cy={y + 8} r={13} fill={mix('#3b4150', M.lamp, o)} /></g>;

/** The button desk: a sloped panel with the twelve keys. */
export const Desk: React.FC<{on?: number; press?: number}> = ({on = 0, press = -1}) => {
  const x = CX.buttons;
  return <g>
    <path d={`M ${x - 110} ${FLOOR} L ${x - 90} 900 H ${x + 90} L ${x + 110} ${FLOOR} Z`} fill={M.woodLo} stroke="#2d1f16" strokeWidth={5} />
    <path d={`M ${x - 118} 900 L ${x - 98} 610 H ${x + 98} L ${x + 118} 900 Z`} fill={mix(M.ironLo, M.iron, 0.3 + on * 0.4)} stroke={M.ironDk} strokeWidth={6} />
    {V.matrix.keys.map((row, r) => [...row].map((k, c) => { const kx = x + (c - 1) * 60, ky = 655 + r * 62, dn = press === r * 3 + c; return <g key={k}><circle cx={kx} cy={ky + 5} r={24} fill="#1d222b" /><circle cx={kx} cy={ky - (dn ? -2 : 3)} r={23} fill={dn ? M.gold : M.linen} /><text x={kx} y={ky + 8 - (dn ? -2 : 3)} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={M.ink}>{k}</text></g>; }))}
  </g>;
};
/** The main lever: v 0 up (off) .. 1 down (on). */
export const Lever: React.FC<{v: number}> = ({v}) => {
  const a = lerp(-42, 42, v);
  return <g><rect x={CX.lever - 34} y={980} width={68} height={FLOOR - 980} rx={8} fill={M.ironLo} stroke={M.ironDk} strokeWidth={5} /><path d={`M ${CX.lever} 968 A 110 110 0 0 1 ${CX.lever + 1} 968`} /><g transform={`translate(${CX.lever},1000) rotate(${a})`}><rect x={-8} y={-190} width={16} height={190} rx={6} fill={M.ironHi} /><circle cy={-196} r={25} fill={M.red} stroke="#7c2230" strokeWidth={5} /></g><circle cx={CX.lever} cy={1000} r={22} fill={M.iron} stroke={M.ironDk} strokeWidth={5} /></g>;
};
/** The sensor: an iron intake with a round glass eye and four cones of raw thread. */
export const SensorM: React.FC<{on?: number; t?: number}> = ({on = 0, t = 0}) => {
  const x = CX.sensor;
  return <g>
    <rect x={x - 120} y={600} width={240} height={FLOOR - 600} rx={14} fill={M.ironLo} stroke={M.ironDk} strokeWidth={6} />
    <rect x={x - 96} y={900} width={192} height={220} rx={8} fill={M.ironDk} />
    {[0, 1, 2].map(i => <rect key={i} x={x - 76} y={925 + i * 58} width={152} height={34} rx={6} fill={M.ironLo} />)}
    <circle cx={x - 40} cy={762} r={74} fill="#141924" stroke={M.ironHi} strokeWidth={12} />
    <circle cx={x - 40} cy={762} r={50} fill={mix('#2b3855', '#7aa3c9', on)} /><path d={`M ${x - 74} 742 a 40 40 0 0 1 34 -26`} stroke="#dbe8f6" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />
    <path d={`M ${x - 72} 762 ` + Array.from({length: 33}, (_, i) => `L ${x - 72 + i * 2} ${762 - V.heartLoop[(Math.floor(i * 5 + t * 2)) % V.heartLoop.length] * 26 * on}`).join(' ')} fill="none" stroke={M.linen} strokeWidth={4} />
    {SY.map((y, i) => <g key={i}><path d={`M ${x + 56} ${y - 15} L ${x + 112} ${y - 6} V ${y + 6} L ${x + 56} ${y + 15} Z`} fill={M.gold} stroke={M.goldLo} strokeWidth={3} /><rect x={x + 108} y={y - 9} width={18} height={18} rx={4} fill={M.ironHi} /></g>)}
  </g>;
};
/** The carding comb: a toothed drum and a small stripping roller; burrs drop into the tray. */
export const CombM: React.FC<{on?: number; t?: number}> = ({on = 0, t = 0}) => {
  const x = CX.comb, R = 118, a = t * 1.6 * (on > 0 ? 1 : 0);
  return <g>
    <path d={`M ${x - 190} ${FLOOR} L ${x - 130} 840 H ${x + 130} L ${x + 190} ${FLOOR} Z`} fill={M.ironLo} stroke={M.ironDk} strokeWidth={6} />
    <rect x={x - 100} y={1020} width={200} height={100} rx={6} fill={M.ironDk} stroke={M.iron} strokeWidth={4} />
    {Array.from({length: Math.round(26 * on)}, (_, i) => <circle key={i} cx={x - 84 + rnd('tray' + i) * 168} cy={1106 - rnd('trayy' + i) * 44} r={8} fill={i % 3 ? '#7a4a2d' : M.red} />)}
    <g transform={`translate(${x},${SY[3] + 26 + R}) rotate(${a})`}>
      <circle r={R} fill={M.iron} stroke={M.ironDk} strokeWidth={6} /><circle r={R - 26} fill="none" stroke={M.ironLo} strokeWidth={6} /><circle r={20} fill={M.ironHi} />
      {Array.from({length: 36}, (_, i) => <path key={i} d={`M ${R - 4} -7 L ${R + 22} 4 L ${R - 4} 7 Z`} fill={M.ironHi} transform={`rotate(${i * 10})`} />)}
    </g>
    <g transform={`translate(${x},${SY[0] - 78}) rotate(${-a * 2})`}><circle r={52} fill={M.iron} stroke={M.ironDk} strokeWidth={6} />{Array.from({length: 20}, (_, i) => <path key={i} d="M 50 -6 L 68 3 L 50 6 Z" fill={M.ironHi} transform={`rotate(${i * 18})`} />)}<circle r={12} fill={M.ironHi} /></g>
  </g>;
};
/** The spinner: a great wheel driving a flyer that twists the strands smooth. */
export const SpinM: React.FC<{on?: number; t?: number}> = ({on = 0, t = 0}) => {
  const x = CX.spin;
  return <g>
    <path d={`M ${x - 150} ${FLOOR} L ${x - 60} 980 H ${x + 60} L ${x + 150} ${FLOOR} Z`} fill={M.woodLo} stroke="#2d1f16" strokeWidth={5} />
    <Wheel x={x} y={1000} r={128} a={t * 2.4 * (on > 0 ? 1 : 0)} spokes={8} c={M.woodHi} rim={14} />
    <rect x={x - 120} y={640} width={240} height={36} rx={8} fill={M.wood} stroke={M.woodLo} strokeWidth={4} /><rect x={x - 104} y={676} width={20} height={300} fill={M.wood} /><rect x={x + 84} y={676} width={20} height={300} fill={M.wood} />
    {SY.map((y, i) => <g key={i}><ellipse cx={x} cy={y} rx={64} ry={15} fill={M.ironLo} stroke={M.ironHi} strokeWidth={4} /><path d={`M ${x - 50} ${y} Q ${x} ${y + 24 * Math.sin(t / 3 + i)} ${x + 50} ${y}`} stroke={M.ironHi} strokeWidth={5} fill="none" /></g>)}
  </g>;
};
/** The gate: four slots; shut 0..1 drops the bars on the two channels that aren't kept. */
export const GateM: React.FC<{shut?: number}> = ({shut = 1}) => {
  const x = CX.gate;
  return <g>
    <rect x={x - 62} y={636} width={28} height={FLOOR - 636} fill={M.wood} stroke={M.woodLo} strokeWidth={4} /><rect x={x + 34} y={636} width={28} height={FLOOR - 636} fill={M.wood} stroke={M.woodLo} strokeWidth={4} />
    <rect x={x - 84} y={612} width={168} height={36} rx={6} fill={M.woodHi} stroke={M.woodLo} strokeWidth={4} />
    <rect x={x - 50} y={870} width={100} height={30} fill={M.wood} stroke={M.woodLo} strokeWidth={4} />
    {SY.map((y, i) => KEEP.includes(i) ? <circle key={i} cx={x} cy={y} r={19} fill="none" stroke={M.tealHi} strokeWidth={6} /> : <g key={i}><rect x={x - 34} y={y - 17} width={68} height={34} rx={5} fill="none" stroke={M.ironLo} strokeWidth={4} /><rect x={x - 34} y={y - 17} width={68 * shut} height={34} rx={5} fill={M.brick} stroke={M.brickLo} strokeWidth={3} /></g>)}
  </g>;
};
/** The spool shelf: storage. fill is how many of its spools are wound (fractions allowed). */
export const ShelfM: React.FC<{fill?: number; n?: number; on?: number}> = ({fill = 0, n = 10}) => (
  <g>
    <rect x={2570} y={SHELF} width={1130} height={26} rx={4} fill={M.wood} stroke={M.woodLo} strokeWidth={4} />
    {[2610, 2990, 3340, 3660].map(x => <path key={x} d={`M ${x} ${SHELF + 26} v 60 l 46 -60`} fill="none" stroke={M.ironLo} strokeWidth={12} />)}
    {Array.from({length: n}, (_, i) => <Spool key={i} x={2650 + i * 108} y={SHELF} s={1.45} c={M.teal} fill={clamp01(fill - i)} />)}
  </g>
);
/** The thinning wheel: ten teeth, one of them long, so every tenth stitch is passed on. */
export const ThinWheel: React.FC<{a: number}> = ({a}) => {
  const n = V.pipeline.thin;
  return <g transform={`translate(2590,930) rotate(${a})`}><circle r={54} fill={M.ironLo} stroke={M.ironHi} strokeWidth={5} />{Array.from({length: n}, (_, i) => <path key={i} d={i === 0 ? 'M 48 -11 L 92 0 L 48 11 Z' : 'M 48 -8 L 66 0 L 48 8 Z'} fill={i === 0 ? M.tealHi : M.iron} transform={`rotate(${i * 360 / n})`} />)}<circle r={14} fill={M.ironHi} /></g>;
};
/** The loom that is the screen: moving cloth with the heart trace (drawn, not recorded). */
export const LoomM: React.FC<{on?: number; t?: number; shown?: number}> = ({on = 0, t = 0, shown = 1}) => {
  const x0 = 2790, w = 840, y0 = 690, h = 330, L = V.heartLoop, off = Math.floor(t * 1.2);
  const n = 120, pts = Array.from({length: n}, (_, i) => `${i ? 'L' : 'M'} ${(x0 + 20 + i * (w - 40) / (n - 1)).toFixed(1)} ${(y0 + h * 0.66 - L[((i * 4 + off) % L.length + L.length) % L.length] * h * 0.42).toFixed(1)}`).slice(0, Math.max(2, Math.round(n * shown))).join(' ');
  return <g>
    <rect x={x0 - 50} y={636} width={40} height={FLOOR - 636} fill={M.ironLo} stroke={M.ironDk} strokeWidth={5} /><rect x={x0 + w + 10} y={636} width={40} height={FLOOR - 636} fill={M.ironLo} stroke={M.ironDk} strokeWidth={5} />
    <rect x={x0 - 70} y={620} width={w + 140} height={44} rx={10} fill={M.iron} stroke={M.ironDk} strokeWidth={5} />
    <rect x={x0 - 10} y={y0} width={w + 20} height={h} fill="#151a24" />
    <path d={Array.from({length: 42}, (_, i) => `M ${x0 + i * 20 + 10 - (t * 3) % 20} ${y0} v ${h}`).join('')} stroke={mix('#1f2634', '#2c3649', on)} strokeWidth={9} />
    <path d={Array.from({length: 17}, (_, i) => `M ${x0 - 10} ${y0 + i * 20 + 8} h ${w + 20}`).join('')} stroke={mix('#1f2634', '#2c3649', on)} strokeWidth={5} strokeDasharray="20 20" strokeDashoffset={(t * 3) % 40} />
    {on > 0 ? <path d={pts} fill="none" stroke={M.teal} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round" opacity={on} /> : null}
    {on > 0 ? <path d={pts} fill="none" stroke={M.tealHi} strokeWidth={5} strokeDasharray="9 7" strokeLinejoin="round" opacity={on} /> : null}
    <rect x={x0 - 60} y={y0 + h} width={w + 120} height={40} rx={20} fill={M.wood} stroke={M.woodLo} strokeWidth={5} />
    <rect x={x0 - 10} y={y0 + h + 40} width={w + 20} height={70} fill={M.ironDk} />
  </g>;
};

/** The whole mill. `on` lights each machine, `t` is the running time in frames, `links` draws the pipeline's threads up to p. */
export const Mill: React.FC<{on?: On; t?: number; lever?: number; links?: number; shelf?: number; shown?: number; dark?: number; press?: number; shut?: number; raw?: boolean; sag?: number; children?: React.ReactNode}> =
  ({on = {}, t = 0, lever = 0, links = 0, shelf = 0, shown = 1, dark = 0, press = -1, shut = 1, sag = 0, children}) => {
    const o = (k: keyof On) => on[k] ?? 0;
    const run = t * 1.5;
    // the line is drawn on in five stretches: sensor→comb, comb→spinner, spinner→gate, gate→fork, then both branches
    const seg = (i: number) => clamp01(links * 5 - i);
    const sx = [CX.sensor + 126, CX.comb, CX.spin, CX.gate, CX.fork];
    return <g>
      <Building dark={dark} />
      {([['sensor', CX.sensor, 600], ['comb', CX.comb, 560], ['spin', CX.spin, 640], ['screen', CX.screen, 620]] as [keyof On, number, number][]).map(([k, x, y]) => <Belt key={k} x={x} y={y} r={46} t={o(k) > 0 ? run * 2 : 0} />)}
      {([['buttons', CX.buttons, 760], ['sensor', CX.sensor, 780], ['comb', CX.comb, 760], ['spin', CX.spin, 800], ['gate', CX.gate, 760], ['store', 3130, 470], ['screen', CX.screen, 830]] as [keyof On, number, number][]).map(([k, x, y]) => <Glow key={k} id={k} x={x} y={y} r={k === 'store' || k === 'screen' ? 560 : 330} o={o(k)} />)}
      {([['sensor', CX.sensor + 190], ['comb', CX.comb + 200], ['spin', CX.spin + 200], ['gate', CX.gate + 120]] as [keyof On, number][]).map(([k, x]) => <Lamp key={k} x={x} y={430} o={o(k)} />)}
      <Desk on={o('buttons')} press={press} /><Lever v={lever} />
      <ShelfM fill={shelf} />
      <SensorM on={o('sensor')} t={run} /><CombM on={o('comb')} t={run} /><SpinM on={o('spin')} t={run} /><GateM shut={shut} />
      <LoomM on={o('screen')} t={t} shown={shown} />
      {links > 0 ? <g>
        {SY.map((y, i) => <g key={i}>
          <Thread d={hang(sx[0], y, sx[1], y, sag)} w={15} p={seg(0)} fuzz={0.95} seed={'r' + i} flow={t * 4} />
          <Thread d={hang(sx[1], y, sx[2], y, sag)} w={13} p={seg(1)} fuzz={0.4} seed={'q' + i} flow={t * 4} />
          <Thread d={hang(sx[2], y, sx[3] - (KEEP.includes(i) ? 0 : 36), y, sag)} w={11} p={seg(2)} flow={t * 4} />
        </g>)}
        {KEEP.map((k, i) => <Thread key={'g' + k} d={`M ${CX.gate + 12} ${SY[k]} L ${CX.fork} ${SY[k]}`} w={11} c={M.teal} p={seg(3)} flow={t * 4} />)}
        {KEEP.map((k, i) => <Thread key={'s' + k} d={crv([[CX.fork, SY[k]], [2470, SY[k] - 60], [2560, 500 - i * 34], [2650 + i * 40, 440 - i * 10]])} w={11} c={M.teal} p={seg(4)} flow={t * 4} />)}
        {seg(4) > 0 ? <g opacity={seg(4)}>
          <path d={`M ${CX.fork} ${SY[2]} C 2440 ${SY[2]}, 2470 ${870}, 2536 ${872}`} fill="none" stroke={M.teal} strokeWidth={9} strokeDasharray="9 14" strokeDashoffset={-t * 4} strokeLinecap="round" />
          <path d={`M 2644 900 C 2700 880, 2720 850, 2780 850`} fill="none" stroke={M.tealHi} strokeWidth={10} strokeDasharray="1 34" strokeDashoffset={-t * 4} strokeLinecap="round" />
        </g> : null}
        <circle cx={CX.fork} cy={SY[1] + 21} r={40} fill={M.iron} stroke={M.ironDk} strokeWidth={6} opacity={seg(3)} /><circle cx={CX.fork} cy={SY[1] + 21} r={12} fill={M.ironHi} opacity={seg(3)} />
      </g> : null}
      <ThinWheel a={run * 3 * (o('screen') > 0 ? 1 : 0)} />
      {children}
    </g>;
  };
void MONO; void Head; void Plank; void rgba; void shade; void C;
