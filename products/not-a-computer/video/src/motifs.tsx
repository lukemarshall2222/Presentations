// The recurring pieces of Not a Computer: the palette, flat device icons and the device row
// (with its x-ray pass), chips and boards, the two panels of the computer-and-target diagram,
// the five resource tanks, a scope with pulse trains, a probe, a padlock, a stick figure,
// and wrappers for effects.
import React from 'react';
import {HtmlInCanvas, interpolate} from 'remotion';
import {duotone} from '@remotion/effects/duotone';
import {C, FONT, MONO, T, rgba, useS, CL, In} from './kit';

type K = string | number;

// ---------------------------------------------------------------- palette
/** Colours with a fixed meaning for the whole video (see the outline's visual language). */
export const P = {
  hw: '#8c98b8',        // hardware: chips, boards (slate)
  hwFill: '#2a3352',    // chip body
  cu: '#e0915a',        // copper pins and traces
  you: '#e9edf7',       // your computer, the desk (paper-white)
  sw: C.blue,           // software you write
  ifc: C.teal,          // interfaces, wires, the HAL
  time: C.gold,         // time and signals
  res: C.amber,         // the limited resources
  ok: C.green,
  bad: C.red,
  reg: '#c9a7ff',       // registers (lilac)
};

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

// ---------------------------------------------------------------- effects
/** Wraps HTML so a GPU effect can be applied to it. Pass [] to render it plainly. */
export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode; style?: React.CSSProperties}> = ({x = 0, y = 0, w, h, effects, children, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...style}}>
    {effects.length ? (
      <HtmlInCanvas width={w} height={h} effects={effects}>
        <div style={{position: 'relative', width: w, height: h}}>{children}</div>
      </HtmlInCanvas>
    ) : <div style={{position: 'relative', width: w, height: h}}>{children}</div>}
  </div>
);

/** A label marking something drawn for the video rather than taken from the source. */
export const Illus: React.FC<{x: number; y: number; t?: string; at?: K; d?: number}> = ({x, y, t = 'illustration', at, d = 0}) => {
  const S = useS();
  if (at !== undefined && !S.on(at, d)) return null;
  const o = at !== undefined ? S.lin(at, 12, d) : 1;
  return <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap'}}>{t}</div>;
};

// ---------------------------------------------------------------- chips and boards
/** A slate chip with copper pins on all four sides, an optional label and a status light. */
export const Chip: React.FC<{x: number; y: number; s?: number; label?: string; led?: number; pins?: number; c?: string; glow?: number}> = ({x, y, s = 80, label, led, pins = 5, c = P.hw, glow = 0}) => {
  const p = s / (pins + 1), pl = s * 0.16, pw = Math.max(3, s * 0.06);
  const pinEls: React.ReactNode[] = [];
  for (let i = 1; i <= pins; i++) {
    const o = i * p;
    pinEls.push(<rect key={'t' + i} x={o - pw / 2} y={-pl} width={pw} height={pl} fill={P.cu} />);
    pinEls.push(<rect key={'b' + i} x={o - pw / 2} y={s} width={pw} height={pl} fill={P.cu} />);
    pinEls.push(<rect key={'l' + i} x={-pl} y={o - pw / 2} width={pl} height={pw} fill={P.cu} />);
    pinEls.push(<rect key={'r' + i} x={s} y={o - pw / 2} width={pl} height={pw} fill={P.cu} />);
  }
  return (
    <svg style={{position: 'absolute', left: x - pl, top: y - pl, overflow: 'visible'}} width={s + 2 * pl} height={s + 2 * pl}>
      <g transform={`translate(${pl},${pl})`}>
        {pinEls}
        <rect x={0} y={0} width={s} height={s} rx={s * 0.08} fill={P.hwFill} stroke={c} strokeWidth={Math.max(2, s * 0.035)} style={glow ? {filter: `drop-shadow(0 0 ${12 * glow}px ${rgba(C.gold, 0.8 * glow)})`} : undefined} />
        <circle cx={s * 0.2} cy={s * 0.2} r={s * 0.05} fill={rgba(c, 0.6)} />
        {led !== undefined ? <circle cx={s * 0.78} cy={s * 0.22} r={s * 0.07} fill={led > 0.5 ? P.ok : rgba(P.ok, 0.25)} /> : null}
        {label ? <text x={s / 2} y={s / 2 + s * 0.09} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={s * 0.2}>{label}</text> : null}
      </g>
    </svg>
  );
};

/** A small circuit board: slate rectangle, copper traces, one chip. */
export const BoardIcon: React.FC<{x: number; y: number; w?: number; h?: number; c?: string; chip?: boolean; label?: string; children?: React.ReactNode}> = ({x, y, w = 300, h = 190, c = P.hw, chip = true, label, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <rect x={0} y={0} width={w} height={h} rx={14} fill="#1d3a33" stroke={c} strokeWidth={3} />
      {[0.25, 0.5, 0.75].map((f, i) => <path key={i} d={`M${w * 0.08},${h * f} H${w * 0.32} L${w * 0.38},${h * (f + (i - 1) * 0.08)} H${w * 0.42}`} fill="none" stroke={P.cu} strokeWidth={3} opacity={0.8} />)}
      {[0.3, 0.7].map((f, i) => <path key={'r' + i} d={`M${w * 0.62},${h * f} H${w * 0.92}`} fill="none" stroke={P.cu} strokeWidth={3} opacity={0.8} />)}
      {[[0.08, 0.12], [0.92, 0.12], [0.08, 0.88], [0.92, 0.88]].map(([a, b], i) => <circle key={'h' + i} cx={w * a} cy={h * b} r={6} fill={C.bg} stroke={P.cu} strokeWidth={2} />)}
    </svg>
    {chip ? <Chip x={w * 0.5 - h * 0.2} y={h * 0.5 - h * 0.2} s={h * 0.4} label={label} /> : null}
    {children}
  </div>
);

// ---------------------------------------------------------------- devices
export type DevKind = 'microwave' | 'car' | 'satellite' | 'whale' | 'heart' | 'remote' | 'tower';
export const DEVICES: DevKind[] = ['microwave', 'car', 'satellite', 'whale', 'heart', 'remote'];
export const DEV_NAMES: Record<DevKind, string> = {microwave: 'microwave', car: 'car', satellite: 'satellite', whale: 'whale tag', heart: 'heart monitor', remote: 'remote control', tower: 'computer'};
/** Where each device's chip sits inside its 220×160 icon (x, y, size). */
const CHIP_AT: Record<DevKind, [number, number, number]> = {
  microwave: [150, 52, 36], car: [86, 74, 32], satellite: [92, 62, 36], whale: [118, 34, 22], heart: [92, 54, 34], remote: [96, 48, 26], tower: [80, 40, 60],
};
/** A flat device icon in a 220×160 box. xray shows the casing faint and the chip inside. */
export const Device: React.FC<{kind: DevKind; x: number; y: number; xray?: boolean; s?: number; led?: number; chipLabel?: string; o?: number}> = ({kind, x, y, xray, s = 1, led = 1, chipLabel, o = 1}) => {
  const st = xray ? rgba(P.you, 0.35) : P.you, fl = xray ? 'none' : rgba(P.you, 0.08), w = 4;
  const body: Record<DevKind, React.ReactNode> = {
    microwave: <g><rect x={14} y={30} width={192} height={110} rx={12} fill={fl} stroke={st} strokeWidth={w} /><rect x={30} y={46} width={108} height={78} rx={8} fill="none" stroke={st} strokeWidth={w} /><circle cx={170} cy={110} r={9} fill="none" stroke={st} strokeWidth={w} /></g>,
    car: <g><path d="M16,112 L30,76 Q38,58 62,56 L150,56 Q172,58 184,76 L204,112 Z" fill={fl} stroke={st} strokeWidth={w} strokeLinejoin="round" /><rect x={10} y={108} width={200} height={22} rx={8} fill={fl} stroke={st} strokeWidth={w} /><circle cx={58} cy={134} r={16} fill={C.bg} stroke={st} strokeWidth={w} /><circle cx={162} cy={134} r={16} fill={C.bg} stroke={st} strokeWidth={w} /></g>,
    satellite: <g><rect x={80} y={52} width={60} height={56} rx={6} fill={fl} stroke={st} strokeWidth={w} /><rect x={8} y={62} width={64} height={36} fill={rgba(C.blue, xray ? 0.05 : 0.25)} stroke={st} strokeWidth={w} /><rect x={148} y={62} width={64} height={36} fill={rgba(C.blue, xray ? 0.05 : 0.25)} stroke={st} strokeWidth={w} /><path d="M110,52 L110,30 M98,24 Q110,14 122,24" fill="none" stroke={st} strokeWidth={w} /></g>,
    whale: <g><path d="M14,92 Q20,40 96,40 Q170,40 182,84 Q186,98 200,82 L212,64 Q214,100 196,112 Q170,136 96,132 Q30,130 14,92 Z" fill={fl} stroke={st} strokeWidth={w} strokeLinejoin="round" /><circle cx={50} cy={84} r={5} fill={st} /><rect x={110} y={26} width={34} height={18} rx={5} fill={rgba(C.gold, xray ? 0.1 : 0.5)} stroke={st} strokeWidth={3} /></g>,
    heart: <g><rect x={20} y={24} width={180} height={112} rx={12} fill={fl} stroke={st} strokeWidth={w} /><path d="M34,84 H70 L80,60 L92,108 L104,72 L112,84 H186" fill="none" stroke={xray ? rgba(P.ok, 0.3) : P.ok} strokeWidth={4} strokeLinejoin="round" /></g>,
    remote: <g><rect x={78} y={12} width={64} height={140} rx={22} fill={fl} stroke={st} strokeWidth={w} /><circle cx={110} cy={40} r={9} fill="none" stroke={st} strokeWidth={w} />{[0, 1, 2].map(r => [0, 1].map(c => <circle key={r + '-' + c} cx={98 + c * 24} cy={92 + r * 18} r={5} fill={st} />))}</g>,
    tower: <g><rect x={30} y={14} width={160} height={110} rx={10} fill={fl} stroke={st} strokeWidth={w} /><rect x={90} y={124} width={40} height={18} fill={fl} stroke={st} strokeWidth={w} /><rect x={60} y={142} width={100} height={10} rx={4} fill={fl} stroke={st} strokeWidth={w} /></g>,
  };
  const [cx, cy, cs] = CHIP_AT[kind];
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 220 * s, height: 160 * s, opacity: o}}>
      <div style={{width: 220, height: 160, transform: `scale(${s})`, transformOrigin: '0 0', position: 'relative'}}>
        <svg width={220} height={160} style={{position: 'absolute', overflow: 'visible'}}>{body[kind]}</svg>
        {xray ? <Chip x={cx} y={cy} s={cs} led={led} pins={3} /> : null}
        {xray && kind === 'tower' ? [[44, 26, 26], [150, 30, 22], [48, 90, 22], [148, 82, 30], [104, 104, 14]].map(([a, b, c], i) => <Chip key={i} x={a} y={b} s={c} pins={2} />) : null}
        {xray && chipLabel ? <div style={{position: 'absolute', left: -20, right: -20, top: 166, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: P.cu}}>{chipLabel}</div> : null}
      </div>
    </div>
  );
};

/** The device row (recurring element 1): six devices on a shelf. barX/barW place the x-ray bar;
    inside it the devices show their chips, seen through duotone. labels: names under each device. */
export const ROW_X = [90, 350, 610, 870, 1130, 1390];
export const DeviceRow: React.FC<{y: number; barX?: number; barW?: number; names?: boolean; jobs?: string[]; o?: number; blink?: number; tower?: number}> = ({y, barX = -999, barW = 300, names = true, jobs, o = 1, blink = 0, tower = 0}) => {
  const left = Math.max(0, barX), right = Math.min(1920, barX + barW);
  const kinds: [DevKind, number][] = DEVICES.map((k, i) => [k, ROW_X[i]]);
  const towerX = lerp(1960, 1660, tower);
  const row = (xray: boolean) => (
    <>
      {kinds.map(([k, x], i) => <Device key={k} kind={k} x={x} y={y} xray={xray} led={(Math.floor(blink / 12) + i) % 2} chipLabel={jobs ? jobs[i] : undefined} />)}
      {tower > 0 ? <Device kind="tower" x={towerX} y={y} xray={xray} /> : null}
    </>
  );
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o}}>
      <div style={{position: 'absolute', left: 60, top: y + 170, width: 1820, height: 10, borderRadius: 5, background: rgba(P.you, 0.12)}} />
      {right > left ? (
        <>
          <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${1920 - left}px 0 0)`}}>{row(false)}</div>
          <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 0 0 ${right}px)`}}>{row(false)}</div>
        </>
      ) : <div style={{position: 'absolute', inset: 0}}>{row(false)}</div>}
      {names ? kinds.map(([k, x]) => <div key={k} style={{position: 'absolute', left: x - 20, width: 260, top: y + 188, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>{DEV_NAMES[k]}</div>) : null}
      {right > left ? (
        <>
          <div style={{position: 'absolute', left, top: y - 40, width: right - left, height: 280, overflow: 'hidden'}}>
            <Fx x={-left} y={-(y - 40)} w={1920} h={1080} effects={[duotone({darkColor: '#0a1f4a', lightColor: '#eaf4ff', threshold: 0.1})]}>
              <div style={{position: 'absolute', inset: 0, background: '#06102a'}} />
              {row(true)}
            </Fx>
          </div>
          <div style={{position: 'absolute', left, top: y - 40, width: right - left, height: 280, border: `3px solid ${rgba('#bfe3ff', 0.8)}`, borderRadius: 10, boxShadow: `0 0 30px ${rgba('#7fc8ff', 0.5)}`}} />
        </>
      ) : null}
    </div>
  );
};

// ---------------------------------------------------------------- the two panels (Figure 1-1)
/** Geometry of the two panels and the gap, shared by every scene that draws them. */
export const PANEL = {L: {x: 110, y: 250, w: 700, h: 660}, R: {x: 1110, y: 250, w: 700, h: 660}};
/** Two panels and a gap (recurring element 2): 'Your computer' left, 'Embedded processor' right. */
export const Panels: React.FC<{at?: K; d?: number; o?: number; left?: string; right?: string}> = ({at = 0, d = 0, o = 1, left = 'Your computer', right = 'Embedded processor'}) => (
  <>
    <In at={at} d={d} x={PANEL.L.x} y={PANEL.L.y} w={PANEL.L.w} h={PANEL.L.h} from="left">
      <div style={{width: '100%', height: '100%', borderRadius: 26, border: `3px solid ${rgba(P.you, 0.7)}`, background: rgba(P.you, 0.04), opacity: o, boxSizing: 'border-box'}}>
        <T s={34} w={800} c={P.you} center style={{marginTop: 16}}>{left}</T>
      </div>
    </In>
    <In at={at} d={d + 6} x={PANEL.R.x} y={PANEL.R.y} w={PANEL.R.w} h={PANEL.R.h} from="right">
      <div style={{width: '100%', height: '100%', borderRadius: 26, border: `3px solid ${P.hw}`, background: rgba(P.hwFill, 0.55), opacity: o, boxSizing: 'border-box', boxShadow: `inset 0 0 0 8px ${rgba(P.cu, 0.12)}`}}>
        <T s={34} w={800} c={P.hw} center style={{marginTop: 16}}>{right}</T>
      </div>
    </In>
  </>
);
/** A box inside a panel. */
export const PBox: React.FC<{x: number; y: number; w: number; h: number; at?: K; d?: number; c?: string; s?: number; sub?: React.ReactNode; mono?: boolean; o?: number; children?: React.ReactNode}> = ({x, y, w, h, at = 0, d = 0, c = P.you, s = 28, sub, mono, o = 1, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} h={h} from="pop">
    <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `2.5px solid ${c}`, background: rgba(c, 0.1), display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '8px 16px', opacity: o}}>
      <T s={s} w={700} mono={mono} c={C.text} center lh={1.15}>{children}</T>
      {sub ? <T s={s * 0.72} w={500} c={C.dim} center lh={1.2} style={{marginTop: 4}}>{sub}</T> : null}
    </div>
  </In>
);

// ---------------------------------------------------------------- the five tanks
export const TANKS = ['RAM', 'code space', 'cycles', 'power', 'peripherals'];
export const TANK_SUB = ['memory', 'ROM or flash', 'speed', 'battery', 'timer · serial · ADC'];
/** The five gauges (recurring element 3): glass tanks of amber fluid with cap lines.
    level and cap are 0..1 per tank; show limits how many tanks are drawn; slosh 0..1 wobbles the surface. */
export const Tanks: React.FC<{x: number; y: number; level: number[]; cap?: number[]; show?: number; scale?: number; slosh?: number[]; draw?: number[]; o?: number; labels?: boolean; hiCap?: number[]}> = ({x, y, level, cap, show = 5, scale = 1, slosh = [], draw = [1, 1, 1, 1, 1], o = 1, labels = true, hiCap = []}) => {
  const S = useS();
  const uid = React.useId().replace(/:/g, '');
  const W = 150, H = 300, G = 70;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: (5 * W + 4 * G) * scale, height: (H + 110) * scale, opacity: o}}>
      <div style={{width: 5 * W + 4 * G, height: H + 110, transform: `scale(${scale})`, transformOrigin: '0 0', position: 'relative'}}>
        <svg width={5 * W + 4 * G} height={H + 20} style={{position: 'absolute', overflow: 'visible'}}>
          {TANKS.slice(0, show).map((t, i) => {
            const tx = i * (W + G), lv = clamp01(level[i] ?? 0), sl = slosh[i] ?? 0, dr = draw[i] ?? 1;
            const top = H - lv * H;
            const wob = sl * 14;
            const surf = `M${tx},${top + Math.sin(S.f / 5 + i) * wob} Q${tx + W / 2},${top - Math.cos(S.f / 4 + i) * wob * 1.4} ${tx + W},${top + Math.sin(S.f / 6 + i * 2) * wob}`;
            const per = 2 * (W + H);
            const cp = cap ? cap[i] : undefined;
            return (
              <g key={t}>
                <clipPath id={`tk${uid}${i}`}><rect x={tx} y={0} width={W} height={H} rx={18} /></clipPath>
                {lv > 0 ? <path d={`${surf} L${tx + W},${H} L${tx},${H} Z`} fill={rgba(P.res, 0.75)} clipPath={`url(#tk${uid}${i})`} /> : null}
                <rect x={tx} y={0} width={W} height={H} rx={18} fill={rgba('#ffffff', 0.04)} stroke={rgba('#dfe6ff', 0.75)} strokeWidth={4} strokeDasharray={`${per} ${per}`} strokeDashoffset={per * (1 - dr)} />
                {cp !== undefined ? <g><line x1={tx - 10} x2={tx + W + 10} y1={H - cp * H} y2={H - cp * H} stroke={hiCap[i] ? C.text : P.res} strokeWidth={hiCap[i] ? 8 : 6} strokeLinecap="round" /><text x={tx + W + 14} y={H - cp * H + 8} fill={P.res} fontFamily={FONT} fontWeight={700} fontSize={20}>cap</text></g> : null}
              </g>
            );
          })}
        </svg>
        {labels ? TANKS.slice(0, show).map((t, i) => (
          <div key={t} style={{position: 'absolute', left: i * (W + G) - 20, width: W + 40, top: H + 14, textAlign: 'center', opacity: draw[i] ?? 1}}>
            <T s={28} w={800} c={P.res} center>{t}</T>
            <T s={20} w={500} c={C.dim} center>{TANK_SUB[i]}</T>
          </div>
        )) : null}
      </div>
    </div>
  );
};
/** x of the centre of tank i, in unscaled tank coordinates. */
export const tankCx = (i: number) => i * 220 + 75;

// ---------------------------------------------------------------- scope and pulses
/** A dark scope panel with a faint grid and a title. */
export const Scope: React.FC<{x: number; y: number; w: number; h: number; title?: string; children?: React.ReactNode}> = ({x, y, w, h, title, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 16, background: '#070b16', border: `2px solid ${rgba(P.time, 0.45)}`, overflow: 'hidden',
    backgroundImage: `linear-gradient(${rgba(P.time, 0.08)} 1px, transparent 1px), linear-gradient(90deg, ${rgba(P.time, 0.08)} 1px, transparent 1px)`, backgroundSize: `${w / 10}px ${h / 4}px`}}>
    {title ? <div style={{position: 'absolute', left: 14, top: 8, fontFamily: MONO, fontSize: 20, fontWeight: 700, color: rgba(P.time, 0.8)}}>{title}</div> : null}
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>
  </div>
);
/** A path for a pulse train: pulses are [start, width] in px along w; lo/hi are y values. */
export const pulsePath = (w: number, lo: number, hi: number, pulses: [number, number][]) => {
  let d = `M0,${lo}`;
  for (const [a, b] of pulses) d += ` H${a} V${hi} H${a + b} V${lo}`;
  return d + ` H${w}`;
};
/** A step waveform from bits (1 = high), each bit bw px wide, starting at x0. */
export const bitsPath = (x0: number, bw: number, lo: number, hi: number, bits: number[], idleBefore = 0, idleAfter = 0) => {
  let d = `M${x0 - idleBefore},${hi} H${x0}`;
  let prev = 1;
  bits.forEach((b, i) => {
    const y = b ? hi : lo;
    if (b !== prev) d += ` V${y}`;
    d += ` H${x0 + (i + 1) * bw}`;
    prev = b;
  });
  if (prev !== 1) d += ` V${hi}`;
  return d + ` H${x0 + bits.length * bw + idleAfter}`;
};

// ---------------------------------------------------------------- small icons
/** A debug probe: a slate box with a cable stub and a status light. */
export const Probe: React.FC<{x: number; y: number; s?: number; tab?: 'round' | 'square'}> = ({x, y, s = 1, tab}) => (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={120 * s} height={80 * s} viewBox="0 0 120 80">
    <rect x={10} y={10} width={100} height={56} rx={12} fill={P.hwFill} stroke={P.hw} strokeWidth={4} />
    <circle cx={92} cy={26} r={6} fill={P.ok} />
    <text x={44} y={46} textAnchor="middle" fill={P.hw} fontFamily={MONO} fontWeight={700} fontSize={16}>PROBE</text>
    {tab === 'round' ? <path d="M110,30 h8 a8,8 0 0 1 0,16 h-8" fill={P.cu} /> : tab === 'square' ? <rect x={110} y={28} width={14} height={20} fill={P.cu} /> : null}
  </svg>
);
/** A padlock. */
export const Lock: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = P.hw}) => (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={60 * s} height={70 * s} viewBox="0 0 60 70">
    <path d="M15,32 V20 a15,15 0 0 1 30,0 V32" fill="none" stroke={c} strokeWidth={6} />
    <rect x={6} y={30} width={48} height={36} rx={8} fill={c} />
    <circle cx={30} cy={46} r={5} fill={C.bg} />
  </svg>
);
/** A flat stick figure. */
export const Figure: React.FC<{x: number; y: number; s?: number; c?: string; children?: React.ReactNode}> = ({x, y, s = 1, c = C.blue, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 100 * s, height: 170 * s}}>
    <svg width={100 * s} height={170 * s} viewBox="0 0 100 170" style={{overflow: 'visible'}}>
      <circle cx={50} cy={28} r={22} fill={rgba(c, 0.25)} stroke={c} strokeWidth={5} />
      <path d="M50,50 V112 M50,70 L18,96 M50,70 L82,96 M50,112 L26,162 M50,112 L74,162" fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" />
    </svg>
    {children}
  </div>
);

/** A gold tick or rose cross that pops in. */
export const Mark: React.FC<{x: number; y: number; ok?: boolean; at: K; d?: number; s?: number}> = ({x, y, ok = true, at, d = 0, s = 56}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d);
  return <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontWeight: 800, fontSize: s, color: ok ? P.ok : P.bad, transform: `scale(${0.5 + 0.5 * p})`, opacity: Math.min(1, p * 1.6), lineHeight: 1}}>{ok ? '✓' : '✗'}</div>;
};

/** A thin progress helper: 0 before a cue, 1 after dur frames, eased. */
export const useP = () => {
  const S = useS();
  return (k: K, dur = 20, d = 0) => S.ease(k, dur, d);
};
export {interpolate, CL, useS};
export type {K};
