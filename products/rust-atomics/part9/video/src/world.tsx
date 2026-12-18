// Part 9's world: an indoor ice rink through one evening. A skater is a thread (a disc seen from above, with its blades);
// the competition ice is the mutex, the gate in the boards is where a skater locks and unlocks, the dressing room is sleep,
// the PA booth is the operating system (every wait or wake lights its lamp and adds one to its tally), loops at the gate are
// spinning, the resurfacer is a writer, and rose skate guards left on the gate ledge mean "someone is waiting".
// The scoreboard: each atomic is a panel of pale LED digits on black.
import React from 'react';
import rough from 'roughjs';
import {C, FONT, MONO, HAND, rgba, useS, rnd} from './kit';
import {monoStack} from './palette';
import {TH} from './series';

export type K = string | number;
export {C, FONT, MONO, HAND, rgba, useS, monoStack, TH};
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const cl01 = (v: number) => Math.max(0, Math.min(1, v));
export const seg = (p: number, a: number, b: number) => cl01((p - a) / (b - a));
export const smooth = (p: number) => { const t = cl01(p); return t * t * (3 - 2 * t); };
/** Mixes two #rrggbb colours. */
export const mixHex = (a: string, b: string, p: number) => { const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16); const ch = (s: number) => Math.round(mix((A >> s) & 255, (B >> s) & 255, cl01(p))); return `rgb(${ch(16)},${ch(8)},${ch(0)})`; };
export const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

/** The rink's colours. */
export const RK = {
  ice: '#d9e8f1', board: '#3a4250', boardD: '#2a303b', rail: '#c9d3df', rose: '#f28cb1', coral: '#ff8a7a', res: '#4fd1c5',
  led: '#eaf4ff', ground: '#121418', rubber: '#23262d', wood: '#7a5a3e', woodD: '#5a412c', woodL: '#9a7652', wall: '#2c313b', wallD: '#1f232b',
  line: '#e05a5a', blue: '#5b8fd8',
};
/** Ordering colours, as in the memory-ordering video. */
export const O = {rlx: '#9aa3b5', rel: '#ffbf5e', acq: '#5fd99a'};
export const MEAS = 'measured on one ARM64 laptop, rustc 1.98.1';

// ------------------------------------------------------------------ SVG and text basics
export const Sv: React.FC<{children?: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}>{children}</svg>
);
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; a?: 'start' | 'middle' | 'end'; f?: string; i?: boolean; o?: number; ls?: number; rot?: number; children?: React.ReactNode}> =
  ({x, y, s = 30, c = C.text, w = 600, a = 'middle', f = FONT, i, o = 1, ls, rot, children}) => (
    <text x={x} y={y} fontFamily={f} fontSize={s} fontWeight={w} fill={c} textAnchor={a} fontStyle={i ? 'italic' : undefined} opacity={o} letterSpacing={ls} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined} style={{whiteSpace: 'pre'}}>{children}</text>
  );
/** A path that draws itself as p goes 0..1. */
export const Draw: React.FC<{d: string; p: number; c: string; w?: number; o?: number; dash?: string}> = ({d, p, c, w = 5, o = 1, dash}) =>
  p <= 0 ? null : <path d={d} pathLength={1000} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} strokeDasharray={dash ?? '1000 1000'} strokeDashoffset={dash ? 0 : 1000 * (1 - Math.min(1, p))} />;
/** A plain label block in HTML. */
export const Lbl: React.FC<{x: number; y: number; w?: number; s?: number; c?: string; wt?: number; o?: number; center?: boolean; right?: boolean; mono?: boolean; i?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, s = 30, c = C.text, wt = 600, o = 1, center, right, mono, i, style, children}) => o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: mono ? monoStack(MONO) : FONT, fontSize: s, fontWeight: wt, color: c, opacity: o, lineHeight: 1.25,
      textAlign: center ? 'center' : right ? 'right' : undefined, fontStyle: i ? 'italic' : undefined, ...style}}>{children}</div>
  );
/** Inline code in running text. */
export const Cd: React.FC<{c?: string; children?: React.ReactNode}> = ({c = C.text, children}) => <span style={{fontFamily: monoStack(MONO), color: c, fontWeight: 600}}>{children}</span>;

// ------------------------------------------------------------------ the arena
/** The arena at night: dark ground, two pools of light from the roof, faint roof trusses. Opaque. */
export const Arena: React.FC<{light?: [number, number]; o?: number; tint?: string}> = ({light = [50, 40], o = 1, tint = '#bcd8ff'}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o, background: RK.ground, overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(115deg, rgba(255,255,255,0.018) 0 2px, transparent 2px 160px), repeating-linear-gradient(65deg, rgba(255,255,255,0.014) 0 2px, transparent 2px 160px)'}} />
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(1100px 720px at ${light[0]}% ${light[1]}%, ${rgba(tint, 0.11)}, transparent 70%)`}} />
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)'}} />
  </div>
);

/** Rink ice from above, with boards round it: sheen, blade scratches, faint markings. All ids prefixed with `id`. */
export const Ice: React.FC<{x: number; y: number; w: number; h: number; r?: number; id: string; marks?: boolean; scratches?: number; board?: number; fresh?: boolean; light?: number}> =
  ({x, y, w, h, r = 90, id, marks = true, scratches = 26, board = 14, fresh, light = 1}) => {
    const sc = Array.from({length: fresh ? 0 : scratches}, (_, i) => {
      const cx = x + 40 + rnd(id + 'x' + i) * (w - 80), cy = y + 30 + rnd(id + 'y' + i) * (h - 60), L = 60 + rnd(id + 'l' + i) * 180, a = rnd(id + 'a' + i) * Math.PI;
      const bx = Math.cos(a) * L / 2, by = Math.sin(a) * L / 2, bend = (rnd(id + 'b' + i) - 0.5) * 60;
      return <path key={i} d={`M${cx - bx},${cy - by} Q${cx - by * bend / L},${cy + bx * bend / L} ${cx + bx},${cy + by}`} fill="none" stroke="#ffffff" strokeOpacity={0.05 + rnd(id + 'o' + i) * 0.07} strokeWidth={1.4} />;
    });
    return <g>
      <defs>
        <linearGradient id={id + '-ice'} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={RK.ice} stopOpacity={0.26 * light} /><stop offset="0.55" stopColor={RK.ice} stopOpacity={0.15 * light} /><stop offset="1" stopColor={RK.ice} stopOpacity={0.22 * light} />
        </linearGradient>
        <radialGradient id={id + '-glint'} cx="0.35" cy="0.3" r="0.6"><stop offset="0" stopColor="#ffffff" stopOpacity={0.12 * light} /><stop offset="1" stopColor="#ffffff" stopOpacity={0} /></radialGradient>
        <clipPath id={id + '-clip'}><rect x={x} y={y} width={w} height={h} rx={r} /></clipPath>
      </defs>
      <rect x={x - board / 2} y={y - board / 2} width={w + board} height={h + board} rx={r + board / 2} fill="none" stroke={RK.board} strokeWidth={board} />
      <rect x={x} y={y} width={w} height={h} rx={r} fill={`url(#${id}-ice)`} />
      <rect x={x} y={y} width={w} height={h} rx={r} fill={`url(#${id}-glint)`} />
      <g clipPath={`url(#${id}-clip)`}>
        {marks ? <>
          <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke={RK.line} strokeOpacity={0.22} strokeWidth={6} />
          <line x1={x + w * 0.32} y1={y} x2={x + w * 0.32} y2={y + h} stroke={RK.blue} strokeOpacity={0.2} strokeWidth={6} />
          <line x1={x + w * 0.68} y1={y} x2={x + w * 0.68} y2={y + h} stroke={RK.blue} strokeOpacity={0.2} strokeWidth={6} />
          <circle cx={x + w / 2} cy={y + h / 2} r={Math.min(w, h) * 0.16} fill="none" stroke={RK.blue} strokeOpacity={0.16} strokeWidth={3} />
        </> : null}
        {sc}
      </g>
      <rect x={x - 2} y={y - 2} width={w + 4} height={h + 4} rx={r + 2} fill="none" stroke={RK.rail} strokeOpacity={0.55} strokeWidth={3} />
    </g>;
  };

/** A skater from above: shadow, two blades along the heading, the body disc and the head. a = heading in degrees (0 = right). */
export const Skater: React.FC<{x: number; y: number; c?: string; a?: number; r?: number; dim?: number; o?: number; lean?: number; ring?: string}> =
  ({x, y, c = TH.A, a = 0, r = 24, dim = 0, o = 1, lean = 0, ring}) => {
    if (o <= 0) return null;
    const body = dim ? mixHex(c, '#1a1d24', dim * 0.55) : c;
    return <g transform={`translate(${x},${y}) rotate(${a})`} opacity={o}>
      <ellipse cx={4} cy={6} rx={r * 1.15} ry={r * 0.95} fill="rgba(0,0,0,0.35)" />
      {[-1, 1].map(s => <g key={s}>
        <line x1={-r * 0.95} y1={s * r * 0.42 + lean} x2={r * 1.05} y2={s * r * 0.42 + lean} stroke="#c9d1dc" strokeWidth={3} strokeLinecap="round" />
        <line x1={-r * 0.95} y1={s * r * 0.42 + lean} x2={r * 1.05} y2={s * r * 0.42 + lean} stroke="#4a5160" strokeWidth={1} strokeLinecap="round" />
      </g>)}
      <circle r={r} fill={body} stroke="rgba(0,0,0,0.45)" strokeWidth={2.5} />
      <circle r={r} fill="url(#skaterShade)" />
      <circle cx={r * 0.15} r={r * 0.42} fill={body} stroke="rgba(0,0,0,0.35)" strokeWidth={2} />
      <circle cx={r * 0.05} cy={-r * 0.12} r={r * 0.16} fill="#ffffff" opacity={0.35 * (1 - dim)} />
      <path d={`M${r * 0.78},${-r * 0.3} Q${r * 1.02},0 ${r * 0.78},${r * 0.3}`} fill="none" stroke="rgba(0,0,0,0.35)" strokeWidth={2.5} strokeLinecap="round" />
      {ring ? <circle r={r + 7} fill="none" stroke={ring} strokeWidth={3} strokeDasharray="5 5" /> : null}
    </g>;
  };
/** Shared shading for skater discs; put once in each SVG that draws skaters. */
export const SkaterDefs: React.FC = () => <defs>
  <radialGradient id="skaterShade" cx="0.38" cy="0.34" r="0.75"><stop offset="0" stopColor="#ffffff" stopOpacity={0.28} /><stop offset="0.55" stopColor="#ffffff" stopOpacity={0} /><stop offset="1" stopColor="#000000" stopOpacity={0.32} /></radialGradient>
</defs>;

/** A pair of rose skate guards, lying on a ledge (side by side, slightly askew). */
export const Guards: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number; c?: string}> = ({x, y, s = 1, rot = 0, o = 1, c = RK.rose}) => o <= 0 ? null : (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    {[[-2, -9, -4], [4, 7, 5]].map(([dx, dy, r], i) => <g key={i} transform={`translate(${dx},${dy}) rotate(${r})`}>
      <rect x={-40} y={-7} width={80} height={14} rx={7} fill={c} stroke="rgba(0,0,0,0.4)" strokeWidth={1.5} />
      <rect x={-34} y={-2.5} width={68} height={5} rx={2.5} fill="rgba(0,0,0,0.25)" />
      {[-24, -8, 8, 24].map(k => <line key={k} x1={k} y1={-7} x2={k} y2={-3} stroke="rgba(0,0,0,0.25)" strokeWidth={1.5} />)}
      <rect x={-38} y={-6} width={76} height={3} rx={1.5} fill="#ffffff" opacity={0.3} />
    </g>)}
  </g>
);

/** The PA booth (front view): a small cabin with a window and a microphone lamp on its roof that lights coral.
    Below it, the call tally. lamp: 0..1. */
export const Booth: React.FC<{x: number; y: number; lamp?: number; s?: number; id: string}> = ({x, y, lamp = 0, s = 1, id}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <defs><radialGradient id={id + '-glow'}><stop offset="0" stopColor={RK.coral} stopOpacity={0.85} /><stop offset="1" stopColor={RK.coral} stopOpacity={0} /></radialGradient></defs>
    {lamp > 0 ? <circle cx={0} cy={-58} r={70} fill={`url(#${id}-glow)`} opacity={lamp} /> : null}
    <rect x={-70} y={-30} width={140} height={110} rx={8} fill="#3b404b" stroke="#596071" strokeWidth={3} />
    <path d="M-80,-30 L0,-52 L80,-30 Z" fill="#4a505d" stroke="#596071" strokeWidth={3} strokeLinejoin="round" />
    <rect x={-52} y={-12} width={104} height={44} rx={5} fill="#141820" stroke="#596071" strokeWidth={2} />
    <rect x={-48} y={-9} width={40} height={38} rx={3} fill={rgba('#9fc4ff', 0.12)} />
    {/* the microphone in the window */}
    <line x1={14} y1={30} x2={14} y2={6} stroke="#8d95a5" strokeWidth={3} />
    <rect x={7} y={-6} width={14} height={18} rx={7} fill="#8d95a5" />
    <rect x={-30} y={44} width={60} height={30} rx={4} fill="#2b2f38" />
    <line x1={0} y1={-52} x2={0} y2={-66} stroke="#596071" strokeWidth={4} />
    <circle cx={0} cy={-74} r={12} fill={lamp > 0 ? RK.coral : '#4a3533'} stroke="#2a2c33" strokeWidth={3} />
    <circle cx={-3} cy={-78} r={4} fill="#ffffff" opacity={0.25 + 0.5 * lamp} />
  </g>
);

/** The call tally: coral digits on black, with a caption. */
export const Tally: React.FC<{x: number; y: number; v: number | string; label?: string; w?: number; s?: number; c?: string; o?: number}> = ({x, y, v, label = 'calls', w = 300, s = 40, c = RK.coral, o = 1}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o}}>
    <div style={{background: '#07080a', border: '3px solid #2b313c', borderRadius: 10, padding: '6px 14px', textAlign: 'right', fontFamily: monoStack(MONO), fontSize: s, fontWeight: 700, color: c, textShadow: `0 0 10px ${rgba(c, 0.7)}`,
      backgroundImage: 'radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1.4px)', backgroundSize: '6px 6px', lineHeight: 1.2}}>{typeof v === 'number' ? fmt(v) : v}</div>
    <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase', marginTop: 4, textAlign: 'right'}}>{label}</div>
  </div>
);

/** A scoreboard panel: one atomic variable, pale LED digits on black. The label is the variable's name. */
export const Panel: React.FC<{x: number; y: number; w?: number; label: string; v: React.ReactNode; c?: string; s?: number; o?: number; sub?: React.ReactNode; glow?: number; style?: React.CSSProperties}> =
  ({x, y, w = 220, label, v, c = RK.led, s = 64, o = 1, sub, glow = 0, style}) => o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, ...style}}>
      <div style={{position: 'relative', background: '#060709', border: '5px solid #2b313c', borderRadius: 10, boxShadow: `inset 0 0 0 2px #0d0f13, 0 14px 30px rgba(0,0,0,0.5)${glow ? `, 0 0 ${30 * glow}px ${rgba(c, 0.6 * glow)}` : ''}`,
        padding: '6px 12px', textAlign: 'center', backgroundImage: 'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1.5px)', backgroundSize: '7px 7px'}}>
        <div style={{fontFamily: monoStack(MONO), fontSize: s, fontWeight: 700, color: c, textShadow: `0 0 12px ${rgba(c === RK.led ? '#9fd0ff' : c, 0.75)}`, lineHeight: 1.15, whiteSpace: 'nowrap'}}>{v}</div>
        {[0, 1].map(k => <div key={k} style={{position: 'absolute', top: -14, left: k ? undefined : 28, right: k ? 28 : undefined, width: 6, height: 12, background: '#3a404c', borderRadius: 2}} />)}
      </div>
      <div style={{fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 700, color: c === RK.led ? C.dim : c, textAlign: 'center', marginTop: 6}}>{label}</div>
      {sub ? <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, textAlign: 'center', marginTop: 2}}>{sub}</div> : null}
    </div>
  );

/** A dressing-room bench from above: a plank with slats. */
export const BenchTop: React.FC<{x: number; y: number; w: number; h?: number}> = ({x, y, w, h = 34}) => <g>
  <rect x={x + 3} y={y + 5} width={w} height={h} rx={5} fill="rgba(0,0,0,0.35)" />
  <rect x={x} y={y} width={w} height={h} rx={5} fill={RK.wood} stroke={RK.woodD} strokeWidth={2} />
  {Array.from({length: 3}, (_, i) => <line key={i} x1={x + 6} y1={y + (i + 1) * h / 4} x2={x + w - 6} y2={y + (i + 1) * h / 4} stroke={RK.woodD} strokeWidth={1.5} opacity={0.6} />)}
</g>;

/** The dressing room from above: walls, a rubber-tiled floor, benches along the walls, and a door in the top wall (door 0 shut .. 1 open). */
export const DressRoom: React.FC<{x: number; y: number; w: number; h: number; door?: number; doorX?: number; dw?: number; id: string; benches?: boolean; label?: boolean}> =
  ({x, y, w, h, door = 0, doorX, dw = 70, id, benches = true, label = true}) => {
    const dx = doorX ?? x + w / 2 - dw / 2;
    const ang = -door * 100;
    return <g>
      <defs><pattern id={id + '-tile'} width={28} height={28} patternUnits="userSpaceOnUse"><rect width={28} height={28} fill="#1c1f25" /><rect width={27} height={27} fill="#20242b" /></pattern></defs>
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id}-tile)`} />
      {benches ? <>
        <BenchTop x={x + 22} y={y + h - 56} w={w - 44} />
        <BenchTop x={x + 14} y={y + 50} w={34} h={h - 120} />
        <BenchTop x={x + w - 48} y={y + 50} w={34} h={h - 120} />
      </> : null}
      <path d={`M${dx},${y} H${x} V${y + h} H${x + w} V${y} H${dx + dw}`} fill="none" stroke={RK.wall} strokeWidth={12} strokeLinejoin="round" />
      <line x1={dx} y1={y} x2={dx + Math.cos(ang * Math.PI / 180) * dw} y2={y + Math.sin(ang * Math.PI / 180) * dw} stroke={RK.woodL} strokeWidth={8} strokeLinecap="round" />
      <circle cx={dx} cy={y} r={5} fill="#8d95a5" />
      {label ? <text x={x + w / 2} y={y + h / 2 + 8} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={700} fill={rgba(C.dim, 0.85)} letterSpacing={2}>DRESSING ROOM</text> : null}
    </g>;
  };

/** The ice resurfacer from above: teal body, cab with its light, conditioner at the back. a = heading (deg). */
export const Resurfacer: React.FC<{x: number; y: number; a?: number; s?: number; cab?: number; o?: number}> = ({x, y, a = 0, s = 1, cab = 0, o = 1}) => o <= 0 ? null : (
  <g transform={`translate(${x},${y}) rotate(${a}) scale(${s})`} opacity={o}>
    <rect x={-74} y={-40} width={150} height={88} rx={14} fill="rgba(0,0,0,0.35)" transform="translate(5,7)" />
    <rect x={-92} y={-44} width={24} height={88} rx={5} fill="#7f8a99" stroke="#4b525e" strokeWidth={2} />
    <rect x={-72} y={-40} width={150} height={80} rx={14} fill={RK.res} stroke="#2c7c74" strokeWidth={3} />
    <rect x={-62} y={-30} width={70} height={60} rx={8} fill="#3fb3a8" stroke="#2c7c74" strokeWidth={2} />
    <rect x={18} y={-26} width={44} height={52} rx={8} fill="#1d2b33" stroke="#2c7c74" strokeWidth={3} />
    <rect x={22} y={-22} width={20} height={44} rx={4} fill={rgba('#bfe9ff', 0.25)} />
    <circle cx={64} cy={0} r={7} fill={cab > 0 ? '#fff6c8' : '#3a4a4a'} stroke="#2c7c74" strokeWidth={2} />
    {cab > 0 ? <path d="M70,-10 L130,-36 L130,36 L70,10 Z" fill="#fff6c8" opacity={0.22 * cab} /> : null}
    {[-30, 50].map(k => [-1, 1].map(sd => <rect key={k + ':' + sd} x={k - 12} y={sd * 40 - 7} width={24} height={14} rx={4} fill="#20252c" />))}
  </g>
);

/** The standard rink plan, drawn in a local 800 x 470 frame: the ice, the gate and its ledge in the bottom boards,
    the corridor, the dressing room below, and the PA booth to the right. Children are drawn in local coordinates. */
export const PLAN = {gate: [280, 300] as [number, number], ledge: [352, 318] as [number, number], door: [280, 372] as [number, number], booth: [690, 95] as [number, number], ice: {x: 0, y: 0, w: 560, h: 300}};
export const RinkPlan: React.FC<{x: number; y: number; s?: number; id: string; lamp?: number; door?: number; gate?: number; children?: React.ReactNode; booth?: boolean}> =
  ({x, y, s = 1, id, lamp = 0, door = 1, gate = 0, children, booth = true}) => (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={232} y={300} width={96} height={72} fill={RK.rubber} />
      <DressRoom x={150} y={372} w={260} h={96} doorX={245} dw={70} door={door} id={id + '-room'} label={false} />
      <text x={280} y={448} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={700} fill={rgba(C.dim, 0.9)} letterSpacing={1.5}>DRESSING ROOM</text>
      <Ice x={0} y={0} w={560} h={300} r={80} id={id + '-ice'} />
      {/* the gate: a gap in the bottom boards with a hinged leaf */}
      <rect x={250} y={293} width={60} height={14} fill={RK.rubber} />
      <line x1={250} y1={300} x2={250 + Math.cos(-gate * 1.4) * 60} y2={300 + Math.sin(-gate * 1.4) * 60} stroke={RK.board} strokeWidth={12} strokeLinecap="round" />
      <rect x={322} y={309} width={62} height={16} rx={3} fill="#4a5262" stroke="#2a303b" strokeWidth={2} />
      {booth ? <Booth x={PLAN.booth[0]} y={PLAN.booth[1]} lamp={lamp} id={id + '-booth'} /> : null}
      {children}
    </g>
  );

/** A stopwatch face; t is 0..1 round the dial; label underneath. */
export const Stopwatch: React.FC<{x: number; y: number; r?: number; t: number; label?: React.ReactNode; c?: string; o?: number}> = ({x, y, r = 46, t, label, c = C.text, o = 1}) => o <= 0 ? null : (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <rect x={-8} y={-r - 16} width={16} height={12} rx={3} fill="#8d95a5" />
    <circle r={r} fill="#14171d" stroke="#8d95a5" strokeWidth={5} />
    {Array.from({length: 12}, (_, i) => { const a = i * Math.PI / 6; return <line key={i} x1={Math.sin(a) * r * 0.78} y1={-Math.cos(a) * r * 0.78} x2={Math.sin(a) * r * 0.9} y2={-Math.cos(a) * r * 0.9} stroke="#8d95a5" strokeWidth={2} />; })}
    <line x1={0} y1={0} x2={Math.sin(t * 2 * Math.PI) * r * 0.75} y2={-Math.cos(t * 2 * Math.PI) * r * 0.75} stroke={c} strokeWidth={4} strokeLinecap="round" />
    <circle r={5} fill={c} />
    {label ? <text y={r + 34} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={700} fill={c}>{label}</text> : null}
  </g>
);

/** Side view: a wooden bench with legs (for the physics scenes). */
export const BenchSide: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => <g>
  <rect x={x + 10} y={y + 14} width={10} height={60} fill={RK.woodD} />
  <rect x={x + w - 20} y={y + 14} width={10} height={60} fill={RK.woodD} />
  <rect x={x} y={y} width={w} height={16} rx={4} fill={RK.wood} stroke={RK.woodD} strokeWidth={2} />
  <rect x={x + 4} y={y + 2} width={w - 8} height={4} rx={2} fill={RK.woodL} opacity={0.6} />
</g>;

/** A sleeper seen from the side: a disc in the thread colour, with closed-eye lines when asleep. */
export const Sleeper: React.FC<{x: number; y: number; r?: number; c?: string; a?: number; asleep?: number; o?: number}> = ({x, y, r = 30, c = TH.C, a = 0, asleep = 1, o = 1}) => o <= 0 ? null : (
  <g transform={`translate(${x},${y}) rotate(${a * 180 / Math.PI})`} opacity={o}>
    <circle r={r} fill={c} stroke="rgba(0,0,0,0.45)" strokeWidth={2.5} />
    <circle r={r} fill="url(#skaterShade)" />
    {asleep > 0.5 ? <>
      <path d={`M${-r * 0.45},${-r * 0.05} q${r * 0.17},${r * 0.17} ${r * 0.34},0`} fill="none" stroke="#1a1d24" strokeWidth={3} strokeLinecap="round" />
      <path d={`M${r * 0.11},${-r * 0.05} q${r * 0.17},${r * 0.17} ${r * 0.34},0`} fill="none" stroke="#1a1d24" strokeWidth={3} strokeLinecap="round" />
    </> : <>
      <circle cx={-r * 0.28} cy={-r * 0.08} r={r * 0.09} fill="#1a1d24" /><circle cx={r * 0.28} cy={-r * 0.08} r={r * 0.09} fill="#1a1d24" />
    </>}
  </g>
);

/** "z z" drifting above a sleeper, drawn from the frame. */
export const Zz: React.FC<{x: number; y: number; f: number; o?: number; seed?: string}> = ({x, y, f, o = 1, seed = 'z'}) => o <= 0 ? null : <g opacity={o}>
  {[0, 1].map(k => { const ph = ((f + rnd(seed + k) * 60 + k * 30) % 60) / 60; return <text key={k} x={x + ph * 18 + k * 10} y={y - ph * 40} fontFamily={HAND} fontSize={26 + k * 4} fontWeight={700} fill={C.dim} opacity={Math.sin(ph * Math.PI)}>z</text>; })}
</g>;

// ------------------------------------------------------------------ Rough.js (for designs only sketched, never built)
export const gen = rough.generator();
type Drawable = ReturnType<typeof gen.rectangle>;
/** Draws a Rough.js shape. t 0..1 draws the outline on; ft fills the shading in (defaults to t). */
export const RP: React.FC<{d: Drawable; t?: number; ft?: number; o?: number}> = ({d, t = 1, ft = t, o = 1}) => {
  if (o <= 0) return null;
  const ps = gen.toPaths(d);
  return <g opacity={o}>{ps.map((p, i) => {
    const outline = i === ps.length - 1 && p.stroke === d.options.stroke, u = outline ? t : ft;
    if (u <= 0) return null;
    return <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill && p.fill !== 'none' ? p.fill : 'none'} pathLength={1} strokeDasharray={u >= 1 ? undefined : '1 1'} strokeDashoffset={u >= 1 ? undefined : 1 - u} strokeLinecap="round" strokeLinejoin="round" />;
  })}</g>;
};

/** A scene clock that stops during the first pause gap: loops driven by it (z's, flicker) hold still while the ring counts. */
export const pauseClock = (S: {f: number; fps: number; gaps: {at: number; d: number}[]}) => {
  const g = S.gaps[0];
  if (!g) return S.f;
  const f0 = Math.round((g.at + 0.2) * S.fps), f1 = f0 + Math.round(g.d * S.fps);
  return S.f < f0 ? S.f : S.f < f1 ? f0 : S.f - (f1 - f0);
};
