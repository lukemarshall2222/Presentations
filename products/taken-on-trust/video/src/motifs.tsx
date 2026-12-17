// Taken on Trust: this video's recurring elements and world devices (a border crossing and a notary's office).
// The border (gold dashed line, lanes, swing barriers; an orange barrier is a trusted way through), the inspection
// booth (the provers: window, in-tray of goal slips, lamp, shutter), goal slips, the sworn statement (a contract as
// a lilac card) and its orange wax seal, the diplomatic pouch, and the passport leaf. Positions are in the 1920×1080 frame.
import React from 'react';
import {C, FONT, MONO, rgba, CL, interpolate} from './kit';
import {paintRust} from './creusot';

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const bell = (p: number) => Math.max(0, Math.sin(Math.PI * clamp01(p)));
export {CL, interpolate};

/** Inline text style. */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});
/** Inline mono. */
export const mo = (t: React.ReactNode, c: string = C.text) => <span style={{fontFamily: MONO, fontSize: '0.92em', color: c}}>{t}</span>;
/** Coloured Rust, inline. */
export const rs = (t: string, k: React.Key = 'r') => <>{paintRust(t, k)}</>;

/** An absolutely placed div with opacity and an optional transform. */
export const At: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; tr?: string; origin?: string; z?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, o = 1, tr, origin, z, style, children}) =>
  o <= 0.001 ? null : <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: tr, transformOrigin: origin, zIndex: z, ...style}}>{children}</div>;

/** A small label tag: a rounded outline with text. */
export const Tg: React.FC<{c?: string; s?: number; mono?: boolean; solid?: boolean; dashed?: boolean; children?: React.ReactNode; style?: React.CSSProperties}> = ({c = C.dim, s = 26, mono, solid, dashed, children, style}) => (
  <span style={{display: 'inline-block', padding: `${s * 0.18}px ${s * 0.5}px`, borderRadius: 10, border: `2px ${dashed ? 'dashed' : 'solid'} ${rgba(c, 0.75)}`, background: solid ? c : rgba(c, 0.12), ...txt(s, 700, solid ? C.bg : c, mono), ...style}}>{children}</span>
);

// ---------------------------------------------------------------- the border
/** The border itself: a vertical gold dashed line that draws down with p. */
export const BorderLine: React.FC<{x: number; y0: number; y1: number; p?: number; o?: number; w?: number}> = ({x, y0, y1, p = 1, o = 1, w = 6}) => p <= 0.01 ? null : (
  <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}} width={1920} height={1080}>
    <line x1={x} y1={y0} x2={x} y2={lerp(y0, y1, clamp01(p))} stroke={C.gold} strokeWidth={w} strokeDasharray="22 14" strokeLinecap="round" />
  </svg>
);

/** A lane across the border: a dark road strip with a dashed centre line, seen from above. */
export const Lane: React.FC<{x0: number; x1: number; y: number; h?: number; o?: number}> = ({x0, x1, y, h = 100, o = 1}) => (
  <div style={{position: 'absolute', left: x0, top: y - h / 2, width: x1 - x0, height: h, opacity: o, borderRadius: 10, background: 'linear-gradient(180deg, #2a2e37, #23272f)', borderTop: `2px solid ${C.line}`, borderBottom: `2px solid ${C.line}`}}>
    <div style={{position: 'absolute', left: 10, right: 10, top: h / 2 - 2, height: 4, backgroundImage: `repeating-linear-gradient(90deg, ${rgba(C.text, 0.22)} 0 26px, transparent 26px 50px)`}} />
  </div>
);

/** A swing barrier across a lane, seen from above: a post on the lane's top edge and a striped arm across the lane.
    open 0..1 swings the arm up along the border; kind: shut (gold stripes), orange (trusted), outline (shut, orange edge). */
export const Barrier: React.FC<{x: number; y: number; h?: number; open?: number; kind?: 'shut' | 'orange' | 'outline'; o?: number; glow?: number}> = ({x, y, h = 100, open = 0, kind = 'shut', o = 1, glow = 0}) => {
  const py = y - h / 2 - 10, L = h + 8, aw = 26;
  const a = kind === 'orange' ? C.orange : '#e9e4d8', b = kind === 'orange' ? '#f3efe6' : '#3a404d';
  const n = 6;
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}} width={1920} height={1080}>
      <g transform={`rotate(${-open * 82} ${x} ${py})`}>
        {kind === 'outline' || glow > 0 ? <rect x={x - aw / 2 - 6} y={py - 6} width={aw + 12} height={L + 12} rx={10} fill="none" stroke={C.orange} strokeWidth={7} opacity={kind === 'outline' ? 1 : glow} /> : null}
        {Array.from({length: n}, (_, i) => <rect key={i} x={x - aw / 2} y={py + (i * L) / n} width={aw} height={L / n + 0.5} fill={i % 2 ? b : a} />)}
        <rect x={x - aw / 2} y={py} width={aw} height={L} rx={4} fill="none" stroke={rgba('#000000', 0.4)} strokeWidth={2} />
      </g>
      <circle cx={x} cy={py} r={15} fill="#3a404d" stroke={kind === 'orange' ? C.orange : C.gold} strokeWidth={4} />
    </svg>
  );
};

// ---------------------------------------------------------------- the inspection booth
/**
 * The inspection booth (the provers): a slate booth with a window and a counter, an in-tray of goal slips on its
 * left, a lamp on the roof (lamp = beam angle in degrees, clockwise from straight down; beam = its strength 0..1),
 * a shutter over the window (0..1), greyed out (grey 0..1). name labels the booth (a Coma module).
 */
export const Booth: React.FC<{x: number; y: number; s?: number; o?: number; win?: React.ReactNode; lamp?: number; beam?: number; beamLen?: number; shutter?: number; grey?: number; tray?: number; trayLit?: number; name?: React.ReactNode; label?: string; nameC?: string}> =
  ({x, y, s = 1, o = 1, win, lamp = 0, beam = 0, beamLen = 520, shutter = 0, grey = 0, tray = 0, trayLit = -1, name, label = 'provers', nameC = C.slate}) => {
    const W = 240, H = 210;
    const col = grey > 0 ? interpolate(grey, [0, 1], [0, 1]) : 0;
    const body = col ? `rgba(70,74,84,${1})` : undefined;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: W * s, height: H * s, opacity: o * (1 - 0.55 * col), filter: col ? `grayscale(${col})` : undefined}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transform: `scale(${s})`, transformOrigin: '0 0'}}>
          {beam > 0 ? (
            <svg style={{position: 'absolute', left: W / 2, top: 6, overflow: 'visible'}} width={1} height={1}>
              <g transform={`rotate(${lamp})`}>
                <polygon points={`0,0 ${-beamLen * 0.2},${beamLen} ${beamLen * 0.2},${beamLen}`} fill={rgba(C.gold, 0.18 * beam)} />
              </g>
            </svg>
          ) : null}
          {/* roof */}
          <div style={{position: 'absolute', left: -12, top: 10, width: W + 24, height: 40, borderRadius: '12px 12px 4px 4px', background: body || 'linear-gradient(180deg, #59606f, #444a57)', border: `3px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(22, 800, '#e9ecf2'), letterSpacing: 3, textTransform: 'uppercase'}}>{label}</div>
          <div style={{position: 'absolute', left: W / 2 - 12, top: -6, width: 24, height: 18, borderRadius: '12px 12px 2px 2px', background: beam > 0 ? C.gold : '#6b7280', boxShadow: beam > 0 ? `0 0 18px ${C.gold}` : undefined}} />
          {/* body */}
          <div style={{position: 'absolute', left: 0, top: 50, width: W, height: H - 50, borderRadius: '4px 4px 14px 14px', background: body || 'linear-gradient(180deg, #4a5160, #353b47)', border: `3px solid ${C.slate}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}}>
            <div style={{position: 'absolute', left: 30, top: 18, width: W - 66, height: 88, borderRadius: 8, background: '#14171d', border: `2px solid ${rgba(C.slate, 0.8)}`, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              {win}
              {shutter > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: `${shutter * 100}%`, backgroundImage: `repeating-linear-gradient(180deg, #6b7280 0 12px, #4b515c 12px 15px)`}} /> : null}
            </div>
            <div style={{position: 'absolute', left: -6, right: -6, top: 118, height: 12, borderRadius: 4, background: '#6b7280'}} />
          </div>
          {/* in-tray on the left */}
          <div style={{position: 'absolute', left: -104, top: H - 48, width: 96, height: 40}}>
            {Array.from({length: Math.min(tray, 6)}, (_, i) => (
              <div key={i} style={{position: 'absolute', left: 8 + i * 3, top: 14 - i * 5, width: 76, height: 20, borderRadius: 3, background: i === trayLit ? '#fff3d6' : '#e9e4d8', border: `2px solid ${i === trayLit ? C.gold : '#a8a196'}`}} />
            ))}
            <div style={{position: 'absolute', left: 0, top: 24, width: 96, height: 18, borderRadius: '0 0 6px 6px', background: '#6b7280', border: `2px solid ${C.slate}`}} />
          </div>
        </div>
        {name ? <div style={{position: 'absolute', left: -60, right: -60, top: H * s + 8, textAlign: 'center', ...txt(24 * Math.max(1, s), 700, nameC, true)}}>{name}</div> : null}
      </div>
    );
  };

/** A goal slip: a small paper slip with mono text, and an optional verdict mark at its right end. */
export const Slip: React.FC<{x: number; y: number; t: React.ReactNode; s?: number; mark?: 'ok' | 'bad'; mp?: number; o?: number; gold?: boolean; dashed?: boolean; c?: string; rot?: number; w?: number}> = ({x, y, t, s = 22, mark, mp = 1, o = 1, gold, dashed, c = '#2a2d35', rot = 0, w}) => {
  if (o <= 0.001) return null;
  const mc = mark === 'ok' ? C.green : C.red;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `rotate(${rot}deg)`, display: 'flex', alignItems: 'center', gap: 10}}>
      <div style={{width: w, padding: `${s * 0.28}px ${s * 0.55}px`, borderRadius: 6, background: dashed ? rgba(C.gold, 0.12) : '#ebe6da', border: `2.5px ${dashed ? 'dashed' : 'solid'} ${gold || dashed ? C.gold : '#a8a196'}`, ...txt(s, 700, dashed ? C.gold : c, true), boxShadow: gold ? `0 0 16px ${rgba(C.gold, 0.6)}` : '0 6px 16px rgba(0,0,0,0.4)'}}>{t}</div>
      {mark && mp > 0 ? (
        <svg width={s * 2} height={s * 2} style={{transform: `scale(${0.6 + 0.4 * mp})`, opacity: clamp01(mp * 2)}}>
          <circle cx={s} cy={s} r={s - 3} fill={rgba(mc, 0.18)} stroke={mc} strokeWidth={3} />
          {mark === 'ok'
            ? <path d={`M${s * 0.5},${s * 1.05} L${s * 0.85},${s * 1.4} L${s * 1.5},${s * 0.65}`} fill="none" stroke={mc} strokeWidth={s * 0.18} strokeLinecap="round" strokeLinejoin="round" />
            : <path d={`M${s * 0.6},${s * 0.6} L${s * 1.4},${s * 1.4} M${s * 1.4},${s * 0.6} L${s * 0.6},${s * 1.4}`} fill="none" stroke={mc} strokeWidth={s * 0.18} strokeLinecap="round" />}
        </svg>
      ) : null}
    </div>
  );
};

/** A free-standing verdict mark (✓ or ✗) that draws itself with p. */
export const Tick: React.FC<{x: number; y: number; s?: number; p?: number; kind?: 'ok' | 'bad'; o?: number; label?: React.ReactNode}> = ({x, y, s = 60, p = 1, kind = 'ok', o = 1, label}) => {
  if (p <= 0 || o <= 0) return null;
  const mc = kind === 'ok' ? C.green : C.red;
  const d = kind === 'ok' ? `M${s * 0.25},${s * 0.52} L${s * 0.43},${s * 0.7} L${s * 0.77},${s * 0.32}` : `M${s * 0.3},${s * 0.3} L${s * 0.7},${s * 0.7} M${s * 0.7},${s * 0.3} L${s * 0.3},${s * 0.7}`;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o, display: 'flex', alignItems: 'center', gap: 12}}>
      <svg width={s} height={s}>
        <circle cx={s / 2} cy={s / 2} r={s / 2 - 3} fill={rgba(mc, 0.16)} stroke={mc} strokeWidth={3} opacity={clamp01(p * 3)} />
        <path d={d} fill="none" stroke={mc} strokeWidth={s * 0.1} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp01(p)} />
      </svg>
      {label ? <span style={{...txt(s * 0.5, 700, mc), opacity: clamp01(p * 2)}}>{label}</span> : null}
    </div>
  );
};

// ---------------------------------------------------------------- the sworn statement and its seal
/** The orange wax seal: a scalloped disc pressed on with p (scales down from large), cracked with crack 0..1. */
export const Seal: React.FC<{x: number; y: number; r?: number; p?: number; crack?: number; dashed?: number; o?: number}> = ({x, y, r = 40, p = 1, crack = 0, dashed = 0, o = 1}) => {
  const n = 14;
  const pts = Array.from({length: n * 2}, (_, i) => {
    const a = (i / (n * 2)) * Math.PI * 2, rr = i % 2 ? r * 0.9 : r;
    return `${r + 6 + Math.cos(a) * rr},${r + 6 + Math.sin(a) * rr}`;
  }).join(' ');
  const sc = p > 0 ? 1 + (1 - clamp01(p)) * 0.8 : 1;
  return (
    <svg style={{position: 'absolute', left: x - r - 6, top: y - r - 6, overflow: 'visible', opacity: o}} width={2 * r + 12} height={2 * r + 12}>
      {dashed > 0 ? <circle cx={r + 6} cy={r + 6} r={r + 2} fill="none" stroke={C.orange} strokeWidth={3.5} strokeDasharray="9 8" opacity={dashed} /> : null}
      {p > 0 ? (
        <g transform={`translate(${r + 6} ${r + 6}) scale(${sc}) translate(${-r - 6} ${-r - 6})`} opacity={clamp01(p * 2.5)}>
          <polygon points={pts} fill={C.orange} stroke="#b0613a" strokeWidth={2} />
          <circle cx={r + 6} cy={r + 6} r={r * 0.62} fill="none" stroke="#f7c9a8" strokeWidth={2.5} opacity={0.8} />
          <text x={r + 6} y={r + 6 + r * 0.22} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={r * 0.62} fill="#fff1e6">T</text>
          {crack > 0 ? <path d={`M${r * 0.35},${r * 0.2} L${r * 0.85},${r * 0.9} L${r * 0.7},${r * 1.2} L${r * 1.3},${r * 1.65} L${r * 1.2},${r * 2.0}`} fill="none" stroke="#2a1a12" strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp01(crack)} /> : null}
        </g>
      ) : null}
    </svg>
  );
};

export type SRow = React.ReactNode;
/**
 * The sworn statement: a contract drawn as a lilac card, requires rows above and ensures rows below. seal: the
 * press progress of the orange wax seal on its lower right (undefined: no seal); crack cracks it.
 */
export const Statement: React.FC<{x: number; y: number; w: number; req?: SRow[]; ens?: SRow[]; s?: number; seal?: number; crack?: number; dashedSeal?: number; o?: number; title?: React.ReactNode; tr?: string; glow?: number; plainReq?: boolean; z?: number; body?: React.ReactNode}> =
  ({x, y, w, req, ens = [], s = 26, seal, crack = 0, dashedSeal = 0, o = 1, title = 'sworn statement', tr, glow = 0, z, body}) => {
    if (o <= 0.001) return null;
    const lab = (t: string) => <div style={{...txt(s * 0.72, 800, rgba(C.violet, 0.85)), letterSpacing: 2, textTransform: 'uppercase', marginBottom: 4}}>{t}</div>;
    const row = (r: SRow, i: number) => <div key={i} style={{...txt(s, 600, C.text, true), whiteSpace: 'pre', lineHeight: 1.4}}>{typeof r === 'string' ? paintRust(r, i) : r}</div>;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: tr, zIndex: z}}>
        <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 14, background: 'linear-gradient(180deg, #2c2740, #221f31)', border: `3px solid ${C.violet}`, padding: `${s * 0.5}px ${s * 0.75}px ${s * 0.7}px`, boxShadow: glow ? `0 0 ${30 * glow}px ${rgba(C.gold, 0.7 * glow)}, 0 16px 40px rgba(0,0,0,0.5)` : '0 16px 40px rgba(0,0,0,0.5)'}}>
          <div style={{...txt(s * 0.66, 800, C.violet), letterSpacing: 3, textTransform: 'uppercase', borderBottom: `2px solid ${rgba(C.violet, 0.35)}`, paddingBottom: 6, marginBottom: 10}}>{title}</div>
          {req !== undefined ? <div style={{marginBottom: 10}}>{lab('requires')}{req.length ? req.map(row) : <div style={{...txt(s, 500, C.dim, true)}}>(none)</div>}</div> : null}
          {ens.length ? <div>{lab('ensures')}{ens.map(row)}</div> : null}
          {body}
        </div>
        {seal !== undefined || dashedSeal > 0 ? <Seal x={w - 34} y={-4} r={s * 1.45} p={seal || 0} crack={crack} dashed={dashedSeal} /> : null}
      </div>
    );
  };

// ---------------------------------------------------------------- the diplomatic pouch
/** The diplomatic pouch: an orange canvas sack with a drawstring (shut 0..1 pulls it closed). Children show faintly
    through the canvas with see 0..1. glow lights its edge orange. */
export const Pouch: React.FC<{x: number; y: number; w?: number; h?: number; shut?: number; see?: number; glow?: number; o?: number; children?: React.ReactNode; open?: number}> = ({x, y, w = 380, h = 300, shut = 1, see = 0, glow = 0, o = 1, children, open = 0}) => {
  const neck = lerp(w * 0.62, w * 0.22, shut) * (1 - open) + w * 0.62 * open;
  const cx = w / 2, ny = 54;
  const d = `M${cx - neck / 2},${ny} C${cx - neck / 2 - 10},${ny + 40} ${18},${h * 0.32} ${14},${h * 0.62} C${10},${h * 0.92} ${w * 0.2},${h - 6} ${cx},${h - 6} C${w * 0.8},${h - 6} ${w - 10},${h * 0.92} ${w - 14},${h * 0.62} C${w - 18},${h * 0.32} ${cx + neck / 2 + 10},${ny + 40} ${cx + neck / 2},${ny} Z`;
  const ruff = `M${cx - neck / 2},${ny} L${cx - neck / 2 - 26 * (1 - open)},${ny - 40} L${cx - neck / 4},${ny - 24} L${cx},${ny - 44} L${cx + neck / 4},${ny - 24} L${cx + neck / 2 + 26 * (1 - open)},${ny - 40} L${cx + neck / 2},${ny} Z`;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
      <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <defs>
          <pattern id="canvas" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0,0 L10,10 M10,0 L0,10" stroke={rgba('#000000', 0.12)} strokeWidth={1.5} /></pattern>
        </defs>
        {glow > 0 ? <path d={d} fill="none" stroke={C.orange} strokeWidth={18} opacity={0.35 * glow} /> : null}
        <path d={ruff} fill="#c9774d" stroke="#8f5236" strokeWidth={3} />
        <path d={d} fill="#d98256" stroke="#8f5236" strokeWidth={4} />
        <path d={d} fill="url(#canvas)" />
        <path d={`M${cx - neck / 2 - 6},${ny + 4} Q${cx},${ny + 16} ${cx + neck / 2 + 6},${ny + 4}`} fill="none" stroke="#5c3522" strokeWidth={6} strokeLinecap="round" />
        <path d={`M${cx + neck / 2 + 4},${ny + 6} q18,26 6,56 M${cx + neck / 2 + 4},${ny + 6} q30,18 34,48`} fill="none" stroke="#5c3522" strokeWidth={4} strokeLinecap="round" />
      </svg>
      {children ? <div style={{position: 'absolute', left: 30, right: 30, top: h * 0.34, bottom: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: see}}>{children}</div> : null}
    </div>
  );
};

// ---------------------------------------------------------------- the passport leaf
/** A page (or cover) hinged at the spine (its left edge), turned over to the left with p (CSS 3D). front and back
    are its two faces; the back reads normally once turned. */
export const Leaf: React.FC<{x: number; y: number; w: number; h: number; p: number; front: React.ReactNode; back?: React.ReactNode; z?: number}> = ({x, y, w, h, p, front, back, z}) => {
  const ang = -180 * clamp01(p);
  const face: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: w, height: h, backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden'};
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transformStyle: 'preserve-3d', transform: `perspective(2200px) rotateY(${ang}deg)`, transformOrigin: 'left center', zIndex: z}}>
      <div style={face}>{front}</div>
      <div style={{...face, transform: 'rotateY(180deg)'}}>{back}</div>
    </div>
  );
};

/** A passport page: cream paper with a faint guilloche. */
export const Page: React.FC<{children?: React.ReactNode; side?: 'l' | 'r'; style?: React.CSSProperties}> = ({children, side = 'r', style}) => (
  <div style={{position: 'absolute', inset: 0, borderRadius: side === 'r' ? '4px 16px 16px 4px' : '16px 4px 4px 16px', background: 'linear-gradient(180deg, #efe7d6, #e2d8c2)', border: '2px solid #b9ad94', boxShadow: 'inset 0 0 40px rgba(120,100,60,0.18)', overflow: 'hidden', ...style}}>
    <div style={{position: 'absolute', inset: 0, backgroundImage: `repeating-radial-gradient(circle at ${side === 'r' ? '80% 70%' : '20% 70%'}, ${rgba('#8a7a5a', 0.08)} 0 2px, transparent 2px 14px)`}} />
    <div style={{position: 'relative', width: '100%', height: '100%'}}>{children}</div>
  </div>
);

/** The passport cover: deep blue-grey leather with a gold title. */
export const Cover: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <div style={{position: 'absolute', inset: 0, borderRadius: '6px 18px 18px 6px', background: 'linear-gradient(160deg, #2d3a52, #1f2838)', border: `3px solid ${rgba(C.gold, 0.55)}`, boxShadow: '0 22px 50px rgba(0,0,0,0.55)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18}}>
    {children}
  </div>
);

/** An entry stamp: a rotated rectangular ink stamp that lands with p. */
export const InkStamp: React.FC<{x: number; y: number; p: number; t: React.ReactNode; c?: string; rot?: number; s?: number; w?: number}> = ({x, y, p, t, c = C.orange, rot = -6, s = 30, w}) => {
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, transform: `rotate(${rot}deg) scale(${1.6 - 0.6 * clamp01(p)})`, opacity: clamp01(p * 2), transformOrigin: 'center'}}>
      <div style={{border: `4px double ${c}`, borderRadius: 10, padding: `${s * 0.25}px ${s * 0.5}px`, textAlign: 'center', ...txt(s, 800, c), whiteSpace: 'normal', letterSpacing: 1, background: rgba(c, 0.06)}}>{t}</div>
    </div>
  );
};

/** A no-entry sign. */
export const NoEntry: React.FC<{x: number; y: number; r?: number; p?: number}> = ({x, y, r = 40, p = 1}) => p <= 0 ? null : (
  <svg style={{position: 'absolute', left: x - r, top: y - r, overflow: 'visible', transform: `scale(${0.5 + 0.5 * clamp01(p)})`, opacity: clamp01(p * 2)}} width={2 * r} height={2 * r}>
    <circle cx={r} cy={r} r={r - 2} fill={C.red} stroke="#fff" strokeWidth={3} />
    <rect x={r * 0.38} y={r * 0.82} width={r * 1.24} height={r * 0.36} rx={4} fill="#fff" />
  </svg>
);
