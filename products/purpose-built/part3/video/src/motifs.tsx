// One Interface, Any Pipe: this video's recorded elements (the board, the coupling, the code card, the scope
// panel) and its plumbing world (pipes, handwheels, gauges, valves, drops ...). Flat, thin-outlined, schematic.
// SVG pieces are drawn round a local origin and placed with x, y (1920×1080 frame); DOM pieces are placed blocks.
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export {CL, interpolate};
/** Water in the pipes: a pale tint of the software blue. */
export const WATER = rgba(C.blue, 0.3);

/** Inline text style. */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.22, whiteSpace: 'nowrap'});

/** A placed text label that springs in on a key. */
export const Lb: React.FC<{at: K; d?: number; x: number; y: number; w?: number; s?: number; c?: string; wt?: number; center?: boolean; right?: boolean; from?: any; out?: K; dim?: K; it?: boolean; wrap?: boolean; mono?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({at, d = 0, x, y, w, s = 32, c = C.text, wt = 700, center, right, from = 'up', out, dim, it, wrap, mono, style, children}) => (
    <In at={at} d={d} x={x} y={y} w={w} from={from} out={out} dim={dim}>
      <div style={{...txt(s, wt, c, mono), whiteSpace: wrap ? 'normal' : 'nowrap', textAlign: center ? 'center' : right ? 'right' : 'left', fontStyle: it ? 'italic' : 'normal', ...style}}>{children}</div>
    </In>
  );

/** A rounded tag as a plain element. */
export const Pill: React.FC<{c?: string; s?: number; solid?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({c = C.teal, s = 28, solid, style, children}) => (
  <span style={{display: 'inline-block', padding: `${s * 0.22}px ${s * 0.55}px`, borderRadius: 12, ...txt(s, 700, solid ? C.bg : c), background: solid ? c : rgba(c, 0.13), border: `2.5px solid ${rgba(c, 0.75)}`, ...style}}>{children}</span>
);

/** An SVG path that draws itself, 0..1 (dash = dashed, faded in instead). */
export const Draw: React.FC<{d: string; p: number; c?: string; w?: number; len?: number; dash?: string; o?: number; fill?: string; cap?: 'round' | 'butt'}> = ({d, p, c = C.text, w = 4, len = 3000, dash, o = 1, fill = 'none', cap = 'round'}) => {
  if (p <= 0) return null;
  if (dash) return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={dash} opacity={o * clamp01(p * 3)} strokeLinecap={cap} />;
  return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - clamp01(p))} opacity={o} strokeLinecap={cap} strokeLinejoin="round" />;
};

/** SVG text. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; mono?: boolean; a?: 'start' | 'middle' | 'end'; o?: number; it?: boolean; children?: React.ReactNode}> = ({x, y, s = 28, c = C.text, w = 700, mono, a = 'middle', o = 1, it, children}) => (
  <text x={x} y={y} fill={c} fontFamily={mono ? MONO : FONT} fontSize={s} fontWeight={w} textAnchor={a} opacity={o} fontStyle={it ? 'italic' : undefined}>{children}</text>
);

export const G: React.FC<{x?: number; y?: number; s?: number; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s = 1, r = 0, o = 1, children}) =>
  o <= 0 ? null : <g opacity={o} transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>{children}</g>;

// ---------------------------------------------------------------- pipes
/** A pipe along a path: slate walls, a hollow bore (water or a colour can fill it), drawn 0..1. */
export const Pipe: React.FC<{d: string; p?: number; w?: number; c?: string; bore?: string; len?: number; o?: number; dash?: boolean}> = ({d, p = 1, w = 26, c = C.slate, bore = C.bg, len = 3000, o = 1, dash}) => {
  if (p <= 0 || o <= 0) return null;
  const da = dash ? '18 14' : `${len} ${len}`;
  const off = dash ? 0 : len * (1 - clamp01(p));
  return (
    <g opacity={o * (dash ? clamp01(p * 3) : 1)}>
      <path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray={da} strokeDashoffset={off} strokeLinejoin="round" />
      <path d={d} fill="none" stroke={bore} strokeWidth={w - 7} strokeDasharray={da} strokeDashoffset={off} strokeLinejoin="round" />
    </g>
  );
};
/** A copper joint ring across a pipe at x, y (vertical pipe unless h). */
export const Joint: React.FC<{x: number; y: number; w?: number; h?: boolean; o?: number}> = ({x, y, w = 26, h, o = 1}) => (
  <rect x={h ? x - 6 : x - w / 2 - 5} y={h ? y - w / 2 - 5 : y - 6} width={h ? 12 : w + 10} height={h ? w + 10 : 12} rx={3} fill={rgba(C.copper, 0.35)} stroke={C.copper} strokeWidth={2.5} opacity={o} />
);
/** A water drop (blue by default), point up, centred on x, y. */
export const Drop: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; label?: string; ls?: number}> = ({x, y, s = 1, c = C.blue, o = 1, label, ls = 24}) => o <= 0 ? null : (
  <g opacity={o} transform={`translate(${x},${y})`}>
    <path transform={`scale(${s})`} d="M0,-22 C8,-10 16,-2 16,8 C16,18 8,24 0,24 C-8,24 -16,18 -16,8 C-16,-2 -8,-10 0,-22 Z" fill={rgba(c, 0.55)} stroke={c} strokeWidth={2.5} />
    {label ? <text x={26 * s} y={10} fill={c} fontFamily={MONO} fontSize={ls} fontWeight={700}>{label}</text> : null}
  </g>
);
/** A valve handwheel: a ring with four spokes, turned by angle (degrees), on a short stem below. */
export const Handwheel: React.FC<{x: number; y: number; r?: number; a?: number; c?: string; o?: number; stem?: number}> = ({x, y, r = 26, a = 0, c = C.slate, o = 1, stem = 18}) => o <= 0 ? null : (
  <g opacity={o} transform={`translate(${x},${y})`}>
    <line x1={0} y1={r} x2={0} y2={r + stem} stroke={c} strokeWidth={5} />
    <g transform={`rotate(${a})`}>
      <circle r={r} fill={rgba(c, 0.1)} stroke={c} strokeWidth={4.5} />
      {[0, 45, 90, 135].map(k => <line key={k} x1={-r} y1={0} x2={r} y2={0} stroke={c} strokeWidth={3} transform={`rotate(${k})`} />)}
      <circle r={6} fill={c} />
      <circle cx={r} cy={0} r={4.5} fill={C.gold} />
    </g>
  </g>
);
/** A round gauge: a dial with an arc, bands, and a gold needle at v (0..1 across the arc). */
export const Gauge: React.FC<{x: number; y: number; r?: number; v?: number; c?: string; o?: number; band?: [number, number, string]}> = ({x, y, r = 26, v = 0, c = C.slate, o = 1, band}) => {
  if (o <= 0) return null;
  const A = (t: number) => (-210 + 240 * t) * Math.PI / 180;
  const arc = (t0: number, t1: number, rr: number) => `M${rr * Math.cos(A(t0))},${rr * Math.sin(A(t0))} A${rr},${rr} 0 ${t1 - t0 > 0.75 ? 1 : 0} 1 ${rr * Math.cos(A(t1))},${rr * Math.sin(A(t1))}`;
  return (
    <g opacity={o} transform={`translate(${x},${y})`}>
      <circle r={r} fill={C.panel} stroke={c} strokeWidth={4} />
      <path d={arc(0, 1, r * 0.72)} fill="none" stroke={rgba(c, 0.5)} strokeWidth={3} />
      {band ? <path d={arc(band[0], band[1], r * 0.72)} fill="none" stroke={band[2]} strokeWidth={6} /> : null}
      <line x1={0} y1={0} x2={r * 0.78 * Math.cos(A(v))} y2={r * 0.78 * Math.sin(A(v))} stroke={C.gold} strokeWidth={4} strokeLinecap="round" />
      <circle r={4} fill={C.gold} />
    </g>
  );
};
/** ✓ or ✗, drawn. */
export const Mark: React.FC<{x: number; y: number; ok?: boolean; s?: number; p?: number; c?: string}> = ({x, y, ok, s = 1, p = 1, c}) => {
  if (p <= 0) return null;
  const col = c || (ok ? C.green : C.red);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={clamp01(p * 2)}>
      <circle r={24} fill={rgba(col, 0.16)} stroke={col} strokeWidth={3} />
      {ok ? <Draw d="M-11,1 L-3,10 L12,-9" p={p} c={col} w={5} len={40} /> : <><Draw d="M-9,-9 L9,9" p={p} c={col} w={5} len={30} /><Draw d="M9,-9 L-9,9" p={clamp01(p * 1.5 - 0.3)} c={col} w={5} len={30} /></>}
    </g>
  );
};

// ---------------------------------------------------------------- icons
/** Flat laptop, screen centred on x, y; optional screen text (mono). */
export const Laptop: React.FC<{x: number; y: number; s?: number; text?: string; ts?: number; o?: number; tc?: string}> = ({x, y, s = 1, text, ts = 22, o = 1, tc = C.green}) => o <= 0 ? null : (
  <g opacity={o} transform={`translate(${x},${y})`}>
    <g transform={`scale(${s})`}>
      <rect x={-80} y={-52} width={160} height={100} rx={8} fill={C.panel} stroke={C.slate} strokeWidth={4} />
      <rect x={-70} y={-42} width={140} height={80} rx={4} fill="#0b0e14" />
      <path d="M-100,52 L100,52 L110,66 L-110,66 Z" fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={4} strokeLinejoin="round" />
    </g>
    {text ? <text x={0} y={6} textAnchor="middle" fill={tc} fontFamily={MONO} fontSize={ts} fontWeight={700}>{text}</text> : null}
  </g>
);
/** An LED on two legs, lit 0..1. */
export const Led: React.FC<{x: number; y: number; lit?: number; s?: number; c?: string; o?: number}> = ({x, y, lit = 0, s = 1, c = C.red, o = 1}) => o <= 0 ? null : (
  <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
    {lit > 0 ? <circle r={40} fill={rgba(c, 0.28 * lit)} /> : null}
    <path d="M-16,8 L-16,-8 A16,16 0 0 1 16,-8 L16,8 Z" fill={mix(rgba(c, 0.15), c, lit)} stroke={c} strokeWidth={3.5} />
    <rect x={-20} y={8} width={40} height={6} rx={2} fill={rgba(c, 0.4)} stroke={c} strokeWidth={2} />
    <line x1={-7} y1={14} x2={-7} y2={34} stroke={C.slate} strokeWidth={3} /><line x1={7} y1={14} x2={7} y2={30} stroke={C.slate} strokeWidth={3} />
  </g>
);
/** A file icon (dog-eared sheet) with a label under it. */
export const FileIc: React.FC<{x: number; y: number; s?: number; c?: string; label?: string; ls?: number; o?: number; fill?: number}> = ({x, y, s = 1, c = C.slate, label, ls = 24, o = 1, fill = 0.1}) => o <= 0 ? null : (
  <g opacity={o} transform={`translate(${x},${y})`}>
    <path transform={`scale(${s})`} d="M-26,-34 L12,-34 L26,-20 L26,34 L-26,34 Z M12,-34 L12,-20 L26,-20" fill={rgba(c, fill)} stroke={c} strokeWidth={3.5} strokeLinejoin="round" />
    <g transform={`scale(${s})`}>{[-8, 4, 16].map(yy => <line key={yy} x1={-16} y1={yy} x2={16} y2={yy} stroke={rgba(c, 0.6)} strokeWidth={2.5} />)}</g>
    {label ? <text x={0} y={34 * s + ls + 8} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={ls} fontWeight={600}>{label}</text> : null}
  </g>
);
/** A flat music player (rounded body, a screen, a click wheel). */
export const Player: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; dash?: boolean}> = ({x, y, s = 1, c = C.slate, o = 1, dash}) => o <= 0 ? null : (
  <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-70} y={-115} width={140} height={230} rx={22} fill={rgba(c, 0.1)} stroke={c} strokeWidth={4} strokeDasharray={dash ? '12 10' : undefined} />
    <rect x={-52} y={-96} width={104} height={80} rx={8} fill={rgba(c, 0.12)} stroke={c} strokeWidth={3} strokeDasharray={dash ? '10 8' : undefined} />
    <circle cx={0} cy={52} r={40} fill="none" stroke={c} strokeWidth={3.5} strokeDasharray={dash ? '10 8' : undefined} />
    <circle cx={0} cy={52} r={13} fill="none" stroke={c} strokeWidth={3} />
  </g>
);

// ---------------------------------------------------------------- recurring 1: the board
/** Pin ends, local to the board's centre. */
export const PINS: Record<string, [number, number]> = {'P1.0': [-200, -50], 'P1.1': [-200, 0], 'P1.2': [-200, 50], TX: [200, -30], RX: [200, 30]};
/** The board: a slate microcontroller with labelled copper pins (P1.0–P1.2 left, TX, RX right) and a clock symbol.
    clock = the clock hand's angle (degrees); frozen = 0..1 turns the clock red-outlined and still. */
export const McuBoard: React.FC<{x: number; y: number; s?: number; o?: number; clock?: number; frozen?: number; pins?: boolean; label?: string; glow?: string}> = ({x, y, s = 1, o = 1, clock = 0, frozen = 0, pins = true, label = 'microcontroller', glow}) => o <= 0 ? null : (
  <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-170} y={-110} width={340} height={220} rx={16} fill={rgba(C.slate, 0.1)} stroke={C.slate} strokeWidth={4} />
    <rect x={-70} y={-60} width={140} height={120} rx={10} fill={C.panel2} stroke={C.slate} strokeWidth={3.5} />
    {[-40, -13, 13, 40].map(k => <g key={k}><line x1={k} y1={-60} x2={k} y2={-72} stroke={C.copper} strokeWidth={3} /><line x1={k} y1={60} x2={k} y2={72} stroke={C.copper} strokeWidth={3} /></g>)}
    <text x={0} y={10} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontSize={24} fontWeight={700}>{label === 'microcontroller' ? 'MCU' : label}</text>
    {/* clock symbol */}
    <g transform="translate(128,-84)">
      <circle r={17} fill={C.panel} stroke={mix(C.gold, C.red, frozen)} strokeWidth={3.5} />
      <line x1={0} y1={0} x2={11 * Math.sin(clock * Math.PI / 180)} y2={-11 * Math.cos(clock * Math.PI / 180)} stroke={C.gold} strokeWidth={3.5} strokeLinecap="round" />
      <circle r={3} fill={C.gold} />
    </g>
    {pins ? Object.entries(PINS).map(([n, [px, py]]) => {
      const left = px < 0;
      return (
        <g key={n}>
          <line x1={left ? -170 : 170} y1={py} x2={px} y2={py} stroke={C.copper} strokeWidth={6} strokeLinecap="round" />
          <circle cx={px} cy={py} r={6} fill={glow === n ? C.gold : C.copper} />
          <text x={left ? -160 : 160} y={py - 10} textAnchor={left ? 'start' : 'end'} fill={C.copper} fontFamily={MONO} fontSize={22} fontWeight={700}>{n}</text>
        </g>
      );
    }) : null}
  </g>
);

// ---------------------------------------------------------------- recurring 2: the coupling
/** The coupling: the logging interface as a teal pipe coupling. Local origin = the centre of the flange's top.
    Inlet pipe above, a flange (optionally engraved), a body, and a union nut below (spin animates its ridges).
    Open below: a pipe threads on at local y = 150. w = flange half-width. */
export const COUPLING_OPEN = 150;
export const Coupling: React.FC<{x: number; y: number; s?: number; o?: number; w?: number; spin?: number; names?: string[]; ns?: number; glow?: number; title?: React.ReactNode; inlet?: boolean}> = ({x, y, s = 1, o = 1, w = 170, spin = 0, names, ns = 22, glow = 0, title, inlet = true}) => {
  if (o <= 0) return null;
  const ridges = Array.from({length: 8}, (_, i) => -66 + ((i * 19 + spin * 133) % 133 + 133) % 133);
  return (
    <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
      {inlet ? <><rect x={-24} y={-80} width={48} height={80} fill={rgba(C.teal, 0.12)} stroke={C.teal} strokeWidth={4} /></> : null}
      {glow > 0 ? <rect x={-w - 14} y={-14} width={2 * w + 28} height={78} rx={18} fill={rgba(C.teal, 0.35 * glow)} /> : null}
      <rect x={-w} y={0} width={2 * w} height={50} rx={10} fill={mix(rgba(C.teal, 0.18), rgba(C.teal, 0.45), glow)} stroke={C.teal} strokeWidth={4} />
      {names ? names.map((n, i) => <text key={n} x={-w + (2 * w) * (i + 0.5) / names.length} y={33} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={ns} fontWeight={700}>{n}</text>) : null}
      {title ? <text x={0} y={35} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={ns} fontWeight={800}>{title}</text> : null}
      <path d="M-100,50 L100,50 L78,92 L-78,92 Z" fill={rgba(C.teal, 0.14)} stroke={C.teal} strokeWidth={4} strokeLinejoin="round" />
      <rect x={-66} y={92} width={132} height={58} rx={6} fill={rgba(C.teal, 0.2)} stroke={C.teal} strokeWidth={4} />
      <clipPath id="nutclip"><rect x={-64} y={94} width={128} height={54} /></clipPath>
      <g clipPath="url(#nutclip)">{ridges.map((rx, i) => <line key={i} x1={rx} y1={96} x2={rx} y2={146} stroke={rgba(C.teal, 0.7)} strokeWidth={3} />)}</g>
    </g>
  );
};
/** A pipe threaded under the coupling: a vertical slate stub from the coupling's open end, with a copper collar.
    slide 0 = threaded on, 1 = slid away (down and faded). Children are drawn at the stub's lower end (local 0, len). */
export const Stub: React.FC<{x: number; y: number; len?: number; slide?: number; s?: number; children?: React.ReactNode; o?: number; dash?: boolean}> = ({x, y, len = 120, slide = 0, s = 1, children, o = 1, dash}) => {
  const oo = o * (1 - clamp01(slide));
  if (oo <= 0) return null;
  return (
    <g opacity={oo} transform={`translate(${x},${y + slide * 80}) scale(${s})`}>
      <Pipe d={`M0,0 L0,${len}`} w={34} dash={dash} />
      <Joint x={0} y={8} w={34} />
      <g transform={`translate(0,${len})`}>{children}</g>
    </g>
  );
};

// ---------------------------------------------------------------- recurring 3: the code card
/** A code line: text (string or nodes), the key it types in on, an optional gutter colour, highlight keys. */
export type CLn = {t: React.ReactNode; at?: K; g?: string; hl?: K; hlOut?: K; hc?: string; dim?: K; out?: K; c?: string; type?: number};
const COM = /(\/\/.*$|\/\*.*\*\/)/;
const paintC = (t: React.ReactNode, c = C.text) => {
  if (typeof t !== 'string') return t;
  const m = COM.exec(t);
  if (!m) return <span style={{color: c}}>{t || ' '}</span>;
  return <><span style={{color: c}}>{t.slice(0, m.index)}</span><span style={{color: C.dim}}>{m[0]}</span></>;
};
/** The code card (recurring 3): a dark card with a role-coloured gutter; lines can type in, light and dim. */
export const CodeCard: React.FC<{x: number; y: number; w: number; h?: number; s?: number; gutter?: string; lines: CLn[]; at?: K; d?: number; title?: string; out?: K; dim?: K; label?: React.ReactNode; pad?: number; lh?: number}> =
  ({x, y, w, h, s = 26, gutter = C.blue, lines, at = 0, d = 0, title, out, dim, label, pad = 22, lh = 1.5}) => {
    const S = useS();
    return (
      <In at={at} d={d} x={x} y={y} w={w} h={h} out={out} dim={dim} from="fade">
        <div style={{boxSizing: 'border-box', width: '100%', height: h ? '100%' : undefined, borderRadius: 16, background: '#0f1218', border: `2px solid ${rgba(C.line, 1)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden', position: 'relative'}}>
          {title ? <div style={{...txt(s * 0.82, 700, C.dim, true), padding: `${s * 0.3}px ${s * 0.9}px`, borderBottom: `1px solid ${C.line}`, background: C.panel}}>{title}</div> : null}
          <div style={{padding: `${pad * 0.7}px 0`}}>
            {lines.map((ln, i) => {
              const shown = ln.at === undefined || S.on(ln.at);
              const typ = ln.at === undefined ? 1 : S.lin(ln.at, ln.type ?? 12);
              const hp = ln.hl !== undefined ? S.lin(ln.hl, 8) * (ln.hlOut !== undefined ? 1 - S.lin(ln.hlOut, 8) : 1) : 0;
              const hc = ln.hc || C.gold;
              const dm = ln.dim !== undefined ? 1 - 0.6 * S.lin(ln.dim, 10) : 1;
              const ot = ln.out !== undefined ? 1 - S.lin(ln.out, 10) : 1;
              const gc = ln.g || gutter;
              return (
                <div key={i} style={{display: 'flex', alignItems: 'stretch', position: 'relative', background: hp > 0 ? rgba(hc, 0.16 * hp) : undefined}}>
                  <div style={{width: 8, background: shown ? rgba(gc, 0.85 * ot) : 'transparent', flexShrink: 0}} />
                  <div style={{...txt(s, 500, ln.c || C.text, true), lineHeight: lh, whiteSpace: 'pre', padding: `0 ${pad}px`, opacity: shown ? dm * ot : 0,
                    clipPath: typ < 1 ? `inset(0 ${100 - typ * 100}% 0 0)` : undefined, borderLeft: `5px solid ${hp > 0 ? rgba(hc, hp) : 'transparent'}`}}>
                    {paintC(ln.t, ln.c || C.text)}
                  </div>
                </div>
              );
            })}
          </div>
          {label}
        </div>
      </In>
    );
  };
/** A token inside a code line that lights on a key. */
export const Tok: React.FC<{at: K; c?: string; out?: K; children: React.ReactNode; col?: string}> = ({at, c = C.gold, out, children, col}) => {
  const S = useS();
  const p = S.lin(at, 8) * (out !== undefined ? 1 - S.lin(out, 10) : 1);
  return <span style={{color: p > 0.5 ? (col || c) : undefined, background: rgba(c, 0.2 * p), borderRadius: 6, boxShadow: p > 0 ? `0 0 0 2px ${rgba(c, 0.6 * p)}` : undefined}}>{children}</span>;
};

// ---------------------------------------------------------------- recurring 4: the scope panel
/** The scope panel: a dark panel with a faint grid (SVG). Children are drawn in its local coordinates (0..w, 0..h). */
export const Scope: React.FC<{x: number; y: number; w: number; h: number; o?: number; label?: string; children?: React.ReactNode}> = ({x, y, w, h, o = 1, label, children}) => o <= 0 ? null : (
  <g opacity={o} transform={`translate(${x},${y})`}>
    <rect x={0} y={0} width={w} height={h} rx={18} fill="#0d1015" stroke={C.line} strokeWidth={3} />
    {Array.from({length: Math.floor(w / 80)}, (_, i) => <line key={'v' + i} x1={(i + 1) * 80} y1={8} x2={(i + 1) * 80} y2={h - 8} stroke={rgba(C.line, 0.6)} strokeWidth={1.5} />)}
    {Array.from({length: Math.floor(h / 60)}, (_, i) => <line key={'h' + i} x1={8} y1={(i + 1) * 60} x2={w - 8} y2={(i + 1) * 60} stroke={rgba(C.line, 0.6)} strokeWidth={1.5} />)}
    {label ? <text x={20} y={34} fill={C.dim} fontFamily={FONT} fontSize={24} fontWeight={700}>{label}</text> : null}
    {children}
  </g>
);
/** A square-wave path from pulse intervals [a, b] (local x), low at yL and high at yH, from x0 to x1. */
export const pulsePath = (pulses: [number, number][], x0: number, x1: number, yL: number, yH: number) => {
  let d = `M${x0},${yL}`;
  for (const [a, b] of pulses) d += ` L${a},${yL} L${a},${yH} L${b},${yH} L${b},${yL}`;
  return d + ` L${x1},${yL}`;
};

/** A plain caption line (DOM), for the many short captions the slides set. */
export const Cap: React.FC<{at: K; x: number; y: number; w?: number; s?: number; c?: string; center?: boolean; out?: K; dim?: K; wt?: number; it?: boolean; children: React.ReactNode}> = ({at, x, y, w, s = 32, c = C.text, center, out, dim, wt = 700, it, children}) => (
  <Lb at={at} x={x} y={y} w={w} s={s} c={c} center={center} out={out} dim={dim} wt={wt} it={it} wrap={!!w}>{children}</Lb>
);
