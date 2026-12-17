// Built for the Unknown: this video's own recurring elements and its deep-sea dive world.
// Flat, thin-outlined icons (SVG groups drawn round their centre), the lamp pool, the tether console,
// the dive log, and small helpers. All positions are in the 1920×1080 frame unless a component says "local".
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export {CL, interpolate};

/** Inline text style. */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.22, whiteSpace: 'nowrap'});

/** A placed text label that springs in on a key. */
export const Lb: React.FC<{at: K; d?: number; x: number; y: number; w?: number; s?: number; c?: string; wt?: number; center?: boolean; right?: boolean; from?: any; out?: K; dim?: K; it?: boolean; wrap?: boolean; mono?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({at, d = 0, x, y, w, s = 32, c = C.text, wt = 700, center, right, from = 'up', out, dim, it, wrap, mono, style, children}) => (
    <In at={at} d={d} x={x} y={y} w={w} from={from} out={out} dim={dim}>
      <div style={{...txt(s, wt, c, mono), whiteSpace: wrap ? 'normal' : 'nowrap', textAlign: center ? 'center' : right ? 'right' : 'left', fontStyle: it ? 'italic' : 'normal', ...style}}>{children}</div>
    </In>
  );

/** A rounded tag (pill or box) as a plain element, for use inside placed blocks. */
export const Pill: React.FC<{c?: string; s?: number; solid?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({c = C.teal, s = 30, solid, style, children}) => (
  <span style={{display: 'inline-block', padding: `${s * 0.25}px ${s * 0.6}px`, borderRadius: 12, ...txt(s, 700, solid ? C.bg : c), background: solid ? c : rgba(c, 0.13), border: `2.5px solid ${rgba(c, 0.75)}`, ...style}}>{children}</span>
);

/** A dashed or solid SVG path that draws itself from 0..1. */
export const Draw: React.FC<{d: string; p: number; c?: string; w?: number; len?: number; dash?: string; o?: number; fill?: string; cap?: 'round' | 'butt'}> = ({d, p, c = C.text, w = 4, len = 3000, dash, o = 1, fill = 'none', cap = 'round'}) => {
  if (p <= 0) return null;
  if (dash) return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={dash} opacity={o * clamp01(p * 3)} strokeLinecap={cap} />;
  return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - clamp01(p))} opacity={o} strokeLinecap={cap} />;
};

// ---------------------------------------------------------------- icons (SVG, centred on x,y; about 100 px wide at s = 1)
type IconP = {x: number; y: number; s?: number; c?: string; o?: number; r?: number; fill?: number};
const G: React.FC<IconP & {children: React.ReactNode}> = ({x, y, s = 1, o = 1, r = 0, children}) => <g opacity={o} transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>{children}</g>;
const sw = 4;
const F = (c: string, f = 0.14) => rgba(c, f);

/** The underwater vehicle / submersible: a long hull, a fin, a viewport, a propeller. Lamp at local (58, 6). */
export const Sub: React.FC<IconP & {lamp?: number}> = ({c = C.blue, lamp = 0, fill = 0.16, ...p}) => (
  <G {...p}>
    <path d="M-62,0 C-62,-26 -30,-30 0,-30 C34,-30 62,-22 62,0 C62,22 34,28 0,28 C-30,28 -62,24 -62,0 Z" fill={F(c, fill)} stroke={c} strokeWidth={sw} />
    <path d="M-20,-30 L-12,-46 L14,-46 L18,-30" fill={F(c, fill)} stroke={c} strokeWidth={sw} strokeLinejoin="round" />
    <circle cx={30} cy={-4} r={10} fill={rgba(C.bg, 0.7)} stroke={c} strokeWidth={3} />
    <path d="M-62,0 L-78,-14 L-78,14 Z" fill={F(c, fill)} stroke={c} strokeWidth={3} strokeLinejoin="round" />
    <circle cx={58} cy={8} r={6} fill={lamp > 0 ? mix(C.bg, '#fff6d8', lamp) : C.bg} stroke={c} strokeWidth={2.5} />
  </G>
);
export const Car: React.FC<IconP> = ({c = C.blue, ...p}) => (
  <G {...p}>
    <path d="M-56,10 L-56,-8 L-34,-12 L-18,-32 L22,-32 L38,-12 L56,-8 L56,10 Z" fill={F(c)} stroke={c} strokeWidth={sw} strokeLinejoin="round" />
    <path d="M-14,-27 L-2,-27 L-2,-13 L-28,-13 Z M4,-27 L18,-27 L30,-13 L4,-13 Z" fill={rgba(c, 0.35)} />
    <circle cx={-32} cy={12} r={11} fill={C.bg} stroke={c} strokeWidth={sw} /><circle cx={32} cy={12} r={11} fill={C.bg} stroke={c} strokeWidth={sw} />
  </G>
);
export const Truck: React.FC<IconP> = ({c = C.blue, ...p}) => (
  <G {...p}>
    <rect x={-60} y={-34} width={78} height={44} rx={4} fill={F(c)} stroke={c} strokeWidth={sw} />
    <path d="M18,10 L18,-22 L42,-22 L58,-4 L58,10 Z" fill={F(c)} stroke={c} strokeWidth={sw} strokeLinejoin="round" />
    <circle cx={-40} cy={14} r={9} fill={C.bg} stroke={c} strokeWidth={sw} /><circle cx={38} cy={14} r={9} fill={C.bg} stroke={c} strokeWidth={sw} />
  </G>
);
export const Drone: React.FC<IconP & {spin?: number}> = ({c = C.blue, spin = 0, ...p}) => (
  <G {...p}>
    <line x1={-44} y1={-10} x2={44} y2={-10} stroke={c} strokeWidth={sw} />
    <rect x={-18} y={-20} width={36} height={24} rx={7} fill={F(c, 0.3)} stroke={c} strokeWidth={sw} />
    {[-44, 44].map(xx => <ellipse key={xx} cx={xx} cy={-18} rx={24 * Math.abs(Math.cos(spin + xx))} ry={4} fill={rgba(c, 0.4)} stroke={c} strokeWidth={2.5} />)}
    <line x1={-12} y1={4} x2={-20} y2={18} stroke={c} strokeWidth={3} /><line x1={12} y1={4} x2={20} y2={18} stroke={c} strokeWidth={3} />
  </G>
);
export const Sat: React.FC<IconP> = ({c = C.blue, ...p}) => (
  <G {...p}>
    <rect x={-16} y={-18} width={32} height={36} rx={4} fill={F(c, 0.3)} stroke={c} strokeWidth={sw} />
    {[-1, 1].map(k => (
      <g key={k}>
        <line x1={16 * k} y1={0} x2={24 * k} y2={0} stroke={c} strokeWidth={3} />
        <rect x={k > 0 ? 24 : -62} y={-14} width={38} height={28} fill={F(c)} stroke={c} strokeWidth={3} />
        <line x1={k > 0 ? 43 : -43} y1={-14} x2={k > 0 ? 43 : -43} y2={14} stroke={c} strokeWidth={2} />
      </g>
    ))}
    <line x1={0} y1={-18} x2={0} y2={-30} stroke={c} strokeWidth={3} /><circle cx={0} cy={-33} r={4} fill={c} />
  </G>
);
/** A robot arm on a base: shoulder at local (0,-10). a1/a2 are joint angles in degrees; grip 0 open..1 closed. */
export const Arm: React.FC<IconP & {a1?: number; a2?: number; grip?: number; l1?: number; l2?: number}> = ({c = C.blue, a1 = -60, a2 = 70, grip = 0, l1 = 70, l2 = 60, ...p}) => {
  const r = (d: number) => d * Math.PI / 180;
  const ex = l1 * Math.cos(r(a1)), ey = -10 + l1 * Math.sin(r(a1));
  const t = a1 + a2;
  const wx = ex + l2 * Math.cos(r(t)), wy = ey + l2 * Math.sin(r(t));
  const g = 10 - 6 * grip;
  return (
    <G {...p}>
      <rect x={-30} y={2} width={60} height={18} rx={5} fill={F(c, 0.3)} stroke={c} strokeWidth={sw} />
      <line x1={0} y1={-10} x2={ex} y2={ey} stroke={c} strokeWidth={9} strokeLinecap="round" />
      <line x1={ex} y1={ey} x2={wx} y2={wy} stroke={c} strokeWidth={7} strokeLinecap="round" />
      <circle cx={0} cy={-10} r={9} fill={C.bg} stroke={c} strokeWidth={sw} /><circle cx={ex} cy={ey} r={7} fill={C.bg} stroke={c} strokeWidth={3} />
      <g transform={`translate(${wx},${wy}) rotate(${t - 90})`}>
        <line x1={-g} y1={0} x2={-g} y2={-16} stroke={c} strokeWidth={4} strokeLinecap="round" transform="scale(1,-1)" />
        <line x1={g} y1={0} x2={g} y2={-16} stroke={c} strokeWidth={4} strokeLinecap="round" transform="scale(1,-1)" />
        <line x1={-12} y1={0} x2={12} y2={0} stroke={c} strokeWidth={4} strokeLinecap="round" />
      </g>
    </G>
  );
};
export const Vacuum: React.FC<IconP> = ({c = C.blue, ...p}) => (
  <G {...p}>
    <ellipse cx={0} cy={0} rx={40} ry={16} fill={F(c, 0.25)} stroke={c} strokeWidth={sw} />
    <ellipse cx={0} cy={-6} rx={14} ry={5} fill="none" stroke={c} strokeWidth={2.5} />
  </G>
);
export const Walker: React.FC<IconP & {lean?: number}> = ({c = C.blue, lean = 0, ...p}) => (
  <G {...p}>
    <g transform={`rotate(${lean} 0 40)`}>
      <rect x={-22} y={-50} width={44} height={40} rx={8} fill={F(c, 0.25)} stroke={c} strokeWidth={sw} />
      <rect x={-12} y={-70} width={24} height={16} rx={4} fill={F(c, 0.25)} stroke={c} strokeWidth={3} />
      <path d="M-10,-10 L-14,14 L-8,40" fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10,-10 L24,6 L34,0" fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </G>
);
/** A factory cell: a square bay, an arm in the middle, two benches. */
export const Cell: React.FC<IconP & {parts?: number}> = ({c = C.blue, parts = 0, ...p}) => (
  <G {...p}>
    <rect x={-56} y={-46} width={112} height={92} rx={6} fill={F(c, 0.08)} stroke={c} strokeWidth={3} strokeDasharray="8 6" />
    <rect x={-46} y={16} width={30} height={14} fill={F(c, 0.3)} stroke={c} strokeWidth={2.5} />
    <rect x={16} y={16} width={30} height={14} fill={F(c, 0.3)} stroke={c} strokeWidth={2.5} />
    {/* parts on the benches: squares that turn into circles as parts goes 0..1 */}
    <rect x={-38} y={2} width={14} height={14} rx={7 * parts} fill={C.amber} opacity={0.9} />
    <rect x={24} y={2} width={14} height={14} rx={7 * (1 - parts)} fill={C.amber} opacity={0.9} transform={`rotate(${45 * parts} 31 9)`} />
    <line x1={0} y1={22} x2={0} y2={-12} stroke={c} strokeWidth={6} strokeLinecap="round" />
    <line x1={0} y1={-12} x2={18} y2={-26} stroke={c} strokeWidth={5} strokeLinecap="round" />
    <circle cx={0} cy={-12} r={5} fill={C.bg} stroke={c} strokeWidth={3} />
  </G>
);
export const Calc: React.FC<IconP> = ({c = C.blue, ...p}) => (
  <G {...p}>
    <rect x={-28} y={-38} width={56} height={76} rx={8} fill={F(c)} stroke={c} strokeWidth={sw} />
    <rect x={-18} y={-28} width={36} height={16} rx={3} fill={rgba(c, 0.35)} />
    {[0, 1, 2].map(i => [0, 1, 2].map(j => <rect key={`${i}${j}`} x={-18 + j * 13} y={-4 + i * 13} width={9} height={9} rx={2} fill={c} />))}
  </G>
);
export const Thermo: React.FC<IconP> = ({c = C.blue, ...p}) => (
  <G {...p}>
    <circle cx={0} cy={0} r={34} fill={F(c)} stroke={c} strokeWidth={sw} />
    <circle cx={0} cy={0} r={22} fill="none" stroke={rgba(c, 0.5)} strokeWidth={3} strokeDasharray="4 4" />
    <line x1={0} y1={0} x2={14} y2={-14} stroke={c} strokeWidth={4} strokeLinecap="round" />
  </G>
);
/** A small wheeled robot: box body, head with a sensor eye, two wheels. */
export const Bot: React.FC<IconP & {box?: boolean}> = ({c = C.blue, box, ...p}) => (
  <G {...p}>
    <rect x={-26} y={-30} width={52} height={40} rx={9} fill={F(c, 0.22)} stroke={c} strokeWidth={sw} />
    <rect x={-14} y={-50} width={28} height={18} rx={5} fill={F(c, 0.22)} stroke={c} strokeWidth={3} />
    <circle cx={4} cy={-41} r={4} fill={c} />
    <circle cx={-16} cy={16} r={8} fill={C.bg} stroke={c} strokeWidth={3.5} /><circle cx={16} cy={16} r={8} fill={C.bg} stroke={c} strokeWidth={3.5} />
    {box ? <rect x={-24} y={-27} width={48} height={14} rx={2} fill={rgba(C.amber, 0.25)} stroke={C.amber} strokeWidth={2.5} /> : null}
  </G>
);
/** A faceless role figure (slate outline). */
export const Fig: React.FC<IconP> = ({c = C.slate, ...p}) => (
  <G {...p}>
    <circle cx={0} cy={-38} r={14} fill={F(c, 0.12)} stroke={c} strokeWidth={3.5} />
    <path d="M-22,24 L-22,-2 C-22,-16 -12,-20 0,-20 C12,-20 22,-16 22,-2 L22,24 Z" fill={F(c, 0.12)} stroke={c} strokeWidth={3.5} strokeLinejoin="round" />
  </G>
);
/** A child's hand (slate outline), fingers pointing right. ext stretches the index finger. */
export const Hand: React.FC<IconP & {ext?: number}> = ({c = C.slate, ext = 0, ...p}) => (
  <G {...p}>
    <path d={`M-70,-14 L-20,-16 C-10,-18 0,-14 ${16 + ext},-12 C${24 + ext},-11 ${24 + ext},-3 ${16 + ext},-3 L0,-2 L6,4 C10,8 6,14 0,14 L-20,14 L-70,14 Z`} fill={F(c, 0.12)} stroke={c} strokeWidth={3.5} strokeLinejoin="round" />
  </G>
);
export const Jet: React.FC<IconP> = ({c = C.blue, ...p}) => (
  <G {...p}>
    <path d="M-80,0 C-80,-12 -60,-14 -40,-14 L70,-14 C86,-14 92,-6 92,0 C92,6 86,10 70,10 L-60,10 C-74,10 -80,6 -80,0 Z" fill={F(c)} stroke={c} strokeWidth={sw} />
    <path d="M-10,-2 L-40,40 L-20,40 L20,-2 Z" fill={F(c)} stroke={c} strokeWidth={3} strokeLinejoin="round" />
    <path d="M-70,-12 L-84,-40 L-70,-40 L-52,-14" fill={F(c)} stroke={c} strokeWidth={3} strokeLinejoin="round" />
    {Array.from({length: 11}, (_, i) => <rect key={i} x={-48 + i * 10} y={-8} width={5} height={7} rx={1.5} fill={c} />)}
  </G>
);
export const Sprayer: React.FC<IconP> = ({c = C.blue, ...p}) => (
  <G {...p}>
    <path d="M-40,0 C-40,-8 -28,-10 -16,-10 L30,-10 C40,-10 44,-4 44,0 C44,4 40,8 30,8 L-30,8 C-38,8 -40,4 -40,0 Z" fill={F(c)} stroke={c} strokeWidth={3.5} />
    <path d="M-6,-10 L-6,-34 L8,-34 L8,-10" fill={F(c)} stroke={c} strokeWidth={3} />
    <line x1={-56} y1={-34} x2={70} y2={-34} stroke={c} strokeWidth={4} strokeLinecap="round" />
  </G>
);

// ---------------------------------------------------------------- recurring 3: the tether console
/** The operator's console (slate). mode 0 = one big button (user), 1 = a panel of dials (operator). */
export const Console: React.FC<IconP & {mode?: number; badge?: string; bc?: string}> = ({c = C.slate, mode = 0, badge, bc, ...p}) => (
  <G {...p}>
    <rect x={-90} y={-40} width={180} height={80} rx={12} fill={rgba(c, 0.1)} stroke={c} strokeWidth={3.5} />
    <g opacity={1 - mode}><circle cx={0} cy={0} r={24} fill={rgba(C.slate, 0.3)} stroke={c} strokeWidth={4} /></g>
    <g opacity={mode}>
      {[-60, -20, 20, 60].map((xx, i) => (
        <g key={xx}>
          <circle cx={xx} cy={-6} r={14} fill="none" stroke={c} strokeWidth={3} />
          <line x1={xx} y1={-6} x2={xx + 10 * Math.cos(i * 1.3)} y2={-6 - 10 * Math.sin(i * 1.3 + 0.5)} stroke={c} strokeWidth={3} strokeLinecap="round" />
          <rect x={xx - 10} y={18} width={20} height={6} rx={2} fill={c} />
        </g>
      ))}
    </g>
  </G>
);

// ---------------------------------------------------------------- recurring 4: the dive log (HTML)
export type Entry = {t: string; p?: number; c?: string; mark?: string; mc?: string};
/** A teal-ruled log page. entries write in as p goes 0..1 (left to right). closed 0..1 folds it shut into a folder. */
export const Log: React.FC<{x: number; y: number; w: number; h: number; entries: Entry[]; closed?: number; title?: string; s?: number; o?: number; rowH?: number; head?: React.ReactNode}> =
  ({x, y, w, h, entries, closed = 0, title = 'dive log', s = 28, o = 1, rowH, head}) => {
    const rh = rowH ?? Math.min(64, (h - 70) / Math.max(4, entries.length));
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2.5px solid ${rgba(C.teal, 0.6)}`, borderLeft: `10px solid ${C.teal}`, boxShadow: '0 16px 40px rgba(0,0,0,0.45)', overflow: 'hidden', transformOrigin: 'left center', transform: `scaleX(${1 - 0.92 * closed})`}}>
          <div style={{position: 'absolute', left: 26, top: 14, ...txt(s * 0.82, 800, C.teal), letterSpacing: 2, textTransform: 'uppercase'}}>{title}</div>
          {head}
          {Array.from({length: Math.max(4, entries.length)}, (_, i) => (
            <div key={i} style={{position: 'absolute', left: 26, right: 20, top: 62 + (i + 1) * rh - 6, height: 2, background: rgba(C.teal, 0.28)}} />
          ))}
          {entries.map((e, i) => {
            const p = clamp01(e.p ?? 1);
            if (p <= 0) return null;
            return (
              <div key={i} style={{position: 'absolute', left: 30, top: 62 + i * rh + (rh - s * 1.25) / 2 - 2, display: 'flex', alignItems: 'center', gap: 12}}>
                <div style={{...txt(s, 600, e.c || C.text), clipPath: `inset(0 ${100 - p * 100}% 0 0)`}}>{e.t}</div>
                {e.mark ? <span style={{...txt(s * 0.9, 800, e.mc || C.teal)}}>{e.mark}</span> : null}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

// ---------------------------------------------------------------- recurring 2: the lamp pool (SVG, frame coords)
/** The seabed: an uneven floor line from x0 to x1 at about y, filled below. */
export const seabedPath = (x0: number, x1: number, y: number, seed = 1) => {
  const n = 14, pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const xx = lerp(x0, x1, i / n);
    const yy = y + 14 * Math.sin(i * 1.7 + seed) + 8 * Math.sin(i * 0.6 + seed * 2);
    pts.push(`${xx.toFixed(1)},${yy.toFixed(1)}`);
  }
  return `M${x0},1080 L${pts.join(' L')} L${x1},1080 Z`;
};
/** The lamp's cone from (lx,ly) to the pool (ox,oy,rx,ry); on 0..1. */
export const Cone: React.FC<{lx: number; ly: number; ox: number; oy: number; rx: number; ry: number; on: number; id?: string}> = ({lx, ly, ox, oy, rx, ry, on}) => {
  // solid fills only: SVG gradients (url(#…)) don't survive HtmlInCanvas
  if (on <= 0) return null;
  return (
    <g opacity={on}>
      <path d={`M${lx},${ly - 4} L${ox - rx},${oy} A${rx},${ry} 0 0 0 ${ox + rx},${oy} L${lx},${ly + 4} Z`} fill={rgba('#fff6d8', 0.1)} />
      <path d={`M${lx},${ly - 2} L${ox - rx * 0.55},${oy} A${rx * 0.55},${ry * 0.55} 0 0 0 ${ox + rx * 0.55},${oy} L${lx},${ly + 2} Z`} fill={rgba('#fff6d8', 0.08)} />
      <ellipse cx={ox} cy={oy} rx={rx} ry={ry} fill={rgba(C.teal, 0.2)} stroke={rgba(C.teal, 0.55)} strokeWidth={2} />
      <ellipse cx={ox} cy={oy} rx={rx * 0.62} ry={ry * 0.62} fill={rgba('#d9fff9', 0.16)} />
      <ellipse cx={ox} cy={oy} rx={rx * 0.3} ry={ry * 0.3} fill={rgba('#ffffff', 0.12)} />
    </g>
  );
};
/** Situations in the dark: irregular amber blobs. */
export const Blob: React.FC<{x: number; y: number; r?: number; seed?: number; o?: number; c?: string}> = ({x, y, r = 30, seed = 1, o = 1, c = C.amber}) => {
  const n = 7, pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const rr = r * (0.7 + 0.45 * Math.abs(Math.sin(seed * 3.1 + i * 2.3)));
    pts.push(`${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * 0.62 * Math.sin(a)).toFixed(1)}`);
  }
  return <polygon points={pts.join(' ')} fill={rgba(c, 0.18)} stroke={c} strokeWidth={2.5} strokeLinejoin="round" opacity={o} />;
};

/** A small check or cross mark with a word, HTML. */
export const Mark: React.FC<{ok: boolean; children?: React.ReactNode; s?: number}> = ({ok, children, s = 32}) => (
  <span style={{...txt(s, 800, ok ? C.green : C.red)}}>{ok ? '✓' : '✗'} {children}</span>
);

/** Hook: a 0..1 value that eases in on a key (0 before). */
export const useE = () => {
  const S = useS();
  return (k: K, dur = 18, d = 0) => S.ease(k, dur, d);
};

/** Where an Arm's wrist (gripper centre) lands in frame coordinates. */
export const armWrist = (x: number, y: number, s: number, a1: number, a2: number, l1 = 70, l2 = 60) => {
  const r = (d: number) => d * Math.PI / 180;
  const ex = l1 * Math.cos(r(a1)), ey = -10 + l1 * Math.sin(r(a1));
  const t = a1 + a2;
  return {x: x + s * (ex + l2 * Math.cos(r(t))), y: y + s * (ey + l2 * Math.sin(r(t))), t};
};
