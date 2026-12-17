// Divide by 200,000: this video's recurring elements and its watermill world.
// Recurring: the board (chip, copper pins, LED, button, timer block), the register row, the scope panel,
// code cards with gutter roles, the millrace flowchart, the header strip and the gold footnote.
// Mill parts (always labelled illustration): waterwheel, gears, peg and lever, sluice gate, steelyard.
// Plain diagram pieces: history line with commit dots and a tag.
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
type K = string | number;

export const WATER = '#4d8db0';
export const TIMBER = '#a07a55';
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const hx = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
/** Mix two hex colours; returns hex (so rgba() can take it). */
export const mix = (a: string, b: string, t: number) => { const A = hx(a), B = hx(b), k = clamp01(t); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
void interpolateColors;
export {CL, interpolate};

export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});
export const mo = (t: React.ReactNode, c: string = C.text) => <span style={{fontFamily: MONO, fontSize: '0.92em', color: c}}>{t}</span>;

/** An absolutely placed label on a key. align: left (default), center (x is the centre) or right (x is the right edge). */
export const Lb: React.FC<{at?: K; d?: number; out?: K; dim?: K; x: number; y: number; s?: number; c?: string; wt?: number; mono?: boolean; align?: 'left' | 'center' | 'right'; it?: boolean; from?: any; w?: number; wrap?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({at = 0, d = 0, out, dim, x, y, s = 30, c = C.text, wt = 600, mono, align = 'left', it, from = 'fade', w, wrap, style, children}) => {
    const W = w ?? 1400;
    const left = align === 'center' ? x - W / 2 : align === 'right' ? x - W : x;
    return (
      <In at={at} d={d} out={out} dim={dim} x={left} y={y} w={W} from={from}>
        <div style={{...txt(s, wt, c, mono), textAlign: align, fontStyle: it ? 'italic' : 'normal', whiteSpace: wrap ? 'normal' : 'nowrap', ...style}}>{children}</div>
      </In>
    );
  };

/** SVG text helper. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; mono?: boolean; a?: 'start' | 'middle' | 'end'; o?: number; it?: boolean; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, w = 600, mono, a = 'start', o = 1, it, children}) => (
  <text x={x} y={y} fill={c} fontFamily={mono ? MONO : FONT} fontSize={s} fontWeight={w} textAnchor={a} opacity={o} fontStyle={it ? 'italic' : undefined}>{children}</text>
);

// ---------------------------------------------------------------- header strip and footnote
/** The chip's header strip along the top edge (clear of the pill at the left and the ring's corner at the right). */
export const Header: React.FC<{o?: number; bright?: number}> = ({o = 1, bright = 0}) => {
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 700, top: 50, width: 920, display: 'flex', justifyContent: 'flex-end', opacity: o}}>
      <div style={{display: 'flex', gap: 14, alignItems: 'center', padding: '6px 16px', borderRadius: 10, border: `2px solid ${rgba(C.slate, 0.35 + 0.5 * bright)}`, background: rgba(C.slate, 0.06 + 0.12 * bright), boxShadow: bright > 0 ? `0 0 ${24 * bright}px ${rgba(C.gold, 0.35 * bright)}` : undefined}}>
        <span style={txt(24, 700, mix(C.slate, C.text, bright))}>our example chip</span>
        <span style={txt(22, 500, C.dim, true)}>8-bit · 4 MHz · compare ≤ 255 · prescaler ≤ 1,023</span>
      </div>
    </div>
  );
};

/** The gold footnote along the bottom edge (two lines). glow 0..1 brightens it; hi2 brightens its second sentence. */
export const Footnote: React.FC<{o?: number; glow?: number; hi2?: number}> = ({o = 1, glow = 0, hi2 = 0}) => {
  if (o <= 0) return null;
  const base = 0.62 + 0.38 * glow;
  return (
    <div style={{position: 'absolute', left: 100, top: 960, width: 1720, opacity: o, textAlign: 'center', ...txt(24, 600, C.gold), whiteSpace: 'normal', lineHeight: 1.2, textShadow: glow > 0 ? `0 0 ${18 * glow}px ${rgba(C.gold, 0.8 * glow)}` : undefined}}>
      <div style={{opacity: base, color: C.gold}}>In the math, prescaler and compare mean divide-by amounts.</div>
      <div style={{opacity: Math.min(1, base + 0.38 * hi2), color: C.gold, fontWeight: 600 + Math.round(hi2 * 2) * 100}}>A register that counts from 0 holds one less: divide by 1,000 ⇒ write 999. Check your manual.</div>
    </div>
  );
};

// ---------------------------------------------------------------- the board
export type BoardP = {x: number; y: number; s?: number; ledShow?: number; btnShow?: number; led?: number; ledC?: string; btn?: number; timer?: number; timerHi?: number; crystal?: number; pll?: number; rc?: number; core?: number; o?: number; pinLbl?: boolean; children?: React.ReactNode};
/** Local points of the board (before x, y, s). */
export const BP = {led: {x: 340, y: -60}, btn: {x: 340, y: 60}, pinLed: {x: 196, y: -60}, pinBtn: {x: 196, y: 60}, timer: {x: 80, y: 85}, core: {x: -85, y: -105}, pll: {x: -95, y: 20}, rc: {x: -95, y: 115}, xtal: {x: -330, y: 0}, pinX: {x: -196, y: 0}};
export const bpt = (b: {x: number; y: number; s?: number}, k: keyof typeof BP) => ({x: b.x + BP[k].x * (b.s ?? 1), y: b.y + BP[k].y * (b.s ?? 1)});

/** A slate microcontroller with copper pins, an LED (blue) on one pin and a push button on another. SVG. */
export const Board: React.FC<BoardP> = ({x, y, s = 1, ledShow = 1, btnShow = 1, led = 0, ledC = C.blue, btn = 0, timer = 0, timerHi = 0, crystal = 0, pll = 0, rc = 0, core = 0, o = 1, pinLbl = true, children}) => {
  const pins = [-120, -60, 0, 60, 120];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      {/* traces */}
      <line x1={196} y1={-60} x2={196 + 116 * ledShow} y2={-60} stroke={C.copper} strokeWidth={6} />
      <line x1={196} y1={60} x2={196 + 110 * btnShow} y2={60} stroke={C.copper} strokeWidth={6} />
      {crystal > 0 ? <g opacity={crystal}>
        <line x1={-290} y1={0} x2={-196} y2={0} stroke={C.copper} strokeWidth={6} />
        <rect x={-372} y={-34} width={84} height={68} rx={34} fill="#2b303b" stroke={C.slate} strokeWidth={4} />
        <Tx x={-330} y={62} s={24} c={C.slate} a="middle">crystal</Tx>
      </g> : null}
      {/* pins */}
      {pins.map(py => <rect key={'r' + py} x={170} y={py - 9} width={30} height={18} rx={3} fill={C.copper} />)}
      {pins.map(py => <rect key={'l' + py} x={-200} y={py - 9} width={30} height={18} rx={3} fill={C.copper} />)}
      {/* body */}
      <rect x={-172} y={-172} width={344} height={344} rx={24} fill="#252a34" stroke={C.slate} strokeWidth={4} />
      <circle cx={-148} cy={-148} r={8} fill={rgba(C.slate, 0.5)} />
      {pinLbl ? pins.map((py, i) => <Tx key={'t' + py} x={160} y={py + 8} s={22} c={rgba(C.copper, 0.9)} mono a="end">{`P${i + 1}`}</Tx>) : null}
      {core > 0 ? <g opacity={core}><rect x={-150} y={-150} width={130} height={90} rx={12} fill={rgba(C.slate, 0.14)} stroke={rgba(C.slate, 0.7)} strokeWidth={3} /><Tx x={-85} y={-96} s={24} c={C.slate} a="middle">core</Tx></g> : null}
      {pll > 0 ? <g opacity={pll}><rect x={-150} y={-15} width={110} height={70} rx={12} fill={rgba(C.slate, 0.14)} stroke={C.slate} strokeWidth={3} /><Tx x={-95} y={29} s={26} c={C.text} w={700} a="middle">PLL</Tx></g> : null}
      {rc > 0 ? <g opacity={rc}><rect x={-160} y={78} width={140} height={74} rx={12} fill={rgba(C.slate, 0.14)} stroke={C.slate} strokeWidth={3} /><Tx x={-90} y={108} s={22} c={C.text} w={700} a="middle">internal</Tx><Tx x={-90} y={136} s={22} c={C.text} w={700} a="middle">RC</Tx></g> : null}
      {timer > 0 ? <g opacity={timer}>
        <rect x={10} y={30} width={140} height={110} rx={14} fill={mix('#2c323d', '#3a4252', timerHi)} stroke={mix(C.slate, C.gold, timerHi)} strokeWidth={4} />
        <Tx x={80} y={94} s={26} c={C.text} w={700} a="middle">timer</Tx>
      </g> : null}
      {/* LED */}
      <g opacity={clamp01(ledShow * 2 - 1)}>
      <circle cx={340} cy={-60} r={36 + 50 * led} fill={rgba(ledC, 0.22 * led)} />
      <circle cx={340} cy={-60} r={26} fill={mix('#1d2a3d', ledC, led)} stroke={ledC} strokeWidth={4} />
      <Tx x={340} y={-104} s={24} c={C.dim} a="middle">LED</Tx>
      </g>
      <g opacity={clamp01(btnShow * 2 - 1)}>
      {/* button */}
      <rect x={306} y={30} width={64} height={60} rx={10} fill="#2b303b" stroke={C.slate} strokeWidth={4} />
      <circle cx={338} cy={60 + 4 * btn} r={17 - 3 * btn} fill={mix(C.slate, C.gold, btn)} />
      <Tx x={338} y={122} s={24} c={C.dim} a="middle">button</Tx>
      </g>
      {children}
    </g>
  );
};

// ---------------------------------------------------------------- register row
export type RegP = {x: number; y: number; n: number; cw?: number; ch?: number; bits?: (number | boolean)[] | number; c?: string; idx?: boolean; digits?: boolean; o?: number;
  cellC?: (i: number) => string | undefined; cellO?: (i: number) => number; fs?: number; right?: boolean; label?: (i: number) => string | undefined};
/** Lilac bit cells numbered from the right (bit 0 at the right). x is the left edge (or the right edge if right). SVG. */
export const Reg: React.FC<RegP> = ({x, y, n, cw = 56, ch = 56, bits = 0, c = C.lilac, idx = true, digits = true, o = 1, cellC, cellO, fs, right, label}) => {
  const x0 = right ? x - n * cw : x;
  const b = (i: number) => typeof bits === 'number' ? Math.floor(bits / 2 ** i) % 2 : +(bits[i] ?? 0);
  const F = fs ?? Math.min(30, ch * 0.5, cw * 0.62);
  return (
    <g opacity={o}>
      {Array.from({length: n}, (_, j) => {
        const i = n - 1 - j;
        const v = b(i);
        const cc = cellC?.(i) ?? c;
        const co = cellO ? cellO(i) : 1;
        const lb = label?.(i);
        return (
          <g key={i} opacity={co}>
            <rect x={x0 + j * cw + 2} y={y} width={cw - 4} height={ch} rx={Math.min(8, cw * 0.18)} fill={v ? rgba(cc, 0.78) : rgba(cc, 0.08)} stroke={rgba(cc, 0.85)} strokeWidth={2.5} />
            {digits || lb ? <text x={x0 + j * cw + cw / 2} y={y + ch / 2 + F * 0.36} fill={v ? C.bg : rgba(cc, 0.9)} fontFamily={MONO} fontWeight={700} fontSize={F} textAnchor="middle">{lb ?? v}</text> : null}
            {idx ? <text x={x0 + j * cw + cw / 2} y={y + ch + 26} fill={C.dim} fontFamily={MONO} fontSize={22} textAnchor="middle">{i}</text> : null}
          </g>
        );
      })}
    </g>
  );
};
/** Binary string of v grouped in fours from the right. */
export const bin4 = (v: number, n: number) => {
  const s = v.toString(2).padStart(n, '0');
  const out: string[] = [];
  for (let i = s.length; i > 0; i -= 4) out.unshift(s.slice(Math.max(0, i - 4), i));
  return out.join(' ');
};

// ---------------------------------------------------------------- scope
/** A dark scope panel with a faint grid. SVG. */
export const Scope: React.FC<{x: number; y: number; w: number; h: number; o?: number; grid?: number}> = ({x, y, w, h, o = 1, grid = 40}) => {
  if (o <= 0) return null;
  const vs = Array.from({length: Math.floor(w / grid) - 1}, (_, i) => x + (i + 1) * grid);
  const hs = Array.from({length: Math.floor(h / grid) - 1}, (_, i) => y + (i + 1) * grid);
  return (
    <g opacity={o}>
      <rect x={x} y={y} width={w} height={h} rx={18} fill="#101319" stroke={C.line} strokeWidth={2} />
      {vs.map(v => <line key={'v' + v} x1={v} y1={y + 4} x2={v} y2={y + h - 4} stroke={rgba('#ffffff', 0.035)} strokeWidth={1.5} />)}
      {hs.map(v => <line key={'h' + v} x1={x + 4} y1={v} x2={x + w - 4} y2={v} stroke={rgba('#ffffff', 0.035)} strokeWidth={1.5} />)}
    </g>
  );
};
/** Square wave from a list of toggle x positions, starting low (or high). */
export const sqEdges = (x0: number, x1: number, yHi: number, yLo: number, edges: number[], startHigh = false) => {
  let hi = startHigh; let d = `M${x0},${hi ? yHi : yLo}`;
  for (const e of edges) { if (e <= x0 || e >= x1) continue; d += ` L${e},${hi ? yHi : yLo} L${e},${hi ? yLo : yHi}`; hi = !hi; }
  return d + ` L${x1},${hi ? yHi : yLo}`;
};
/** PWM square wave: period p (px), duty 0..1, high first. */
export const pwm = (x0: number, x1: number, yHi: number, yLo: number, p: number, duty: number, ph = 0) => {
  if (duty <= 0.0001) return `M${x0},${yLo} L${x1},${yLo}`;
  if (duty >= 0.9999) return `M${x0},${yHi} L${x1},${yHi}`;
  const edges: number[] = [];
  ph = ((ph % p) + p) % p;
  for (let t = x0 - ph; t < x1 + p; t += p) { edges.push(t, t + duty * p); }
  // start: where are we at x0?
  const local = ((x0 - (x0 - ph)) % p + p) % p;
  const startHigh = local < duty * p;
  return sqEdges(x0, x1, yHi, yLo, edges.filter(e => e > x0), startHigh);
};
/** Gold clock square wave with n cycles over w. */
export const clockPath = (x0: number, w: number, yHi: number, yLo: number, n: number) => pwm(x0, x0 + w, yHi, yLo, w / n, 0.5);

// ---------------------------------------------------------------- code cards
export type CL2 = {t: string; g?: string};
/** A code card with gutter roles: blue application lines, lilac register access, rose interrupt handlers. lit: line index lit. */
export const CodeCard: React.FC<{x: number; y: number; w: number; lines: CL2[]; s?: number; title?: React.ReactNode; color?: string; lit?: number[]; lineO?: (i: number) => number; lineC?: (i: number) => string | undefined; o?: number; at?: K; out?: K; dim?: K; tag?: string; children?: React.ReactNode}> =
  ({x, y, w, lines, s = 28, title, color = C.blue, lit = [], lineO, lineC, o = 1, at = 0, out, dim, tag, children}) => (
    <In at={at} out={out} dim={dim} x={x} y={y} w={w}>
      <div style={{position: 'relative', opacity: o, boxSizing: 'border-box', width: '100%', borderRadius: 18, background: '#121725', border: `2px solid ${rgba(color, 0.55)}`, borderTop: `6px solid ${color}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', padding: `${s * 0.5}px 0`}}>
        {title ? <div style={{...txt(s * 0.8, 700, C.dim), padding: `0 ${s * 0.8}px ${s * 0.3}px`}}>{title}</div> : null}
        {lines.map((l, i) => {
          const on = lit.includes(i);
          const g = l.g || color;
          return (
            <div key={i} style={{display: 'flex', alignItems: 'stretch', opacity: lineO ? lineO(i) : 1, background: on ? rgba(C.gold, 0.13) : undefined}}>
              <div style={{width: 8, background: rgba(g, on ? 1 : 0.7), marginRight: s * 0.6, flexShrink: 0}} />
              <div style={{...txt(s, 500, lineC?.(i) ?? C.text, true), whiteSpace: 'pre', lineHeight: 1.45, paddingRight: s * 0.6}}>{l.t || ' '}</div>
            </div>
          );
        })}
        {children}
      </div>
    </In>
  );

// ---------------------------------------------------------------- mill parts (illustration)
/** A wooden gear: r pitch radius, teeth count, ang in degrees. SVG. */
export const Gear: React.FC<{x: number; y: number; r: number; teeth?: number; ang?: number; c?: string; o?: number; hub?: string; glow?: number}> = ({x, y, r, teeth = 16, ang = 0, c = TIMBER, o = 1, hub, glow = 0}) => {
  const n = teeth, td = Math.max(8, r * 0.16);
  let d = '';
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2, a1 = ((i + 0.25) / n) * Math.PI * 2, a2 = ((i + 0.5) / n) * Math.PI * 2, a3 = ((i + 0.75) / n) * Math.PI * 2;
    const P = (a: number, rr: number) => `${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`;
    d += `${i === 0 ? 'M' : 'L'}${P(a0, r - td / 2)} L${P(a1, r + td / 2)} L${P(a2, r + td / 2)} L${P(a3, r - td / 2)} `;
  }
  d += 'Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${ang})`} opacity={o}>
      {glow > 0 ? <circle r={r + td} fill="none" stroke={C.gold} strokeWidth={8} opacity={glow * 0.6} /> : null}
      <path d={d} fill={mix(c, '#000000', 0.25)} stroke={c} strokeWidth={3} />
      <circle r={r * 0.72} fill={mix(c, '#000000', 0.45)} stroke={c} strokeWidth={2} />
      {[0, 1, 2, 3].map(k => <line key={k} x1={0} y1={0} x2={Math.cos(k * Math.PI / 2) * r * 0.7} y2={Math.sin(k * Math.PI / 2) * r * 0.7} stroke={c} strokeWidth={Math.max(3, r * 0.08)} />)}
      <circle r={Math.max(6, r * 0.14)} fill={hub || '#3a3f4a'} stroke={c} strokeWidth={2} />
    </g>
  );
};

/** A waterwheel: rim, spokes and buckets, turning by ang; water falls on its left. SVG. */
export const Wheel: React.FC<{x: number; y: number; r: number; ang?: number; o?: number; water?: number}> = ({x, y, r, ang = 0, o = 1, water = 1}) => (
  <g opacity={o}>
    {water > 0 ? <g opacity={water}>
      <path d={`M${x - r - 60},${y - r - 30} L${x - r * 0.25},${y - r - 30}`} stroke={WATER} strokeWidth={14} strokeLinecap="round" />
      <path d={`M${x - r * 0.25},${y - r - 30} Q${x + r * 0.1},${y - r - 24} ${x + r * 0.15},${y - r + 10}`} stroke={WATER} strokeWidth={12} fill="none" strokeLinecap="round" />
      <path d={`M${x - r - 40},${y + r + 18} L${x + r + 60},${y + r + 18}`} stroke={rgba(WATER, 0.7)} strokeWidth={12} strokeLinecap="round" strokeDasharray="30 14" strokeDashoffset={-ang * 0.5} />
    </g> : null}
    <g transform={`translate(${x} ${y}) rotate(${ang})`}>
      <circle r={r} fill="none" stroke={TIMBER} strokeWidth={8} />
      <circle r={r * 0.8} fill="none" stroke={rgba(TIMBER, 0.7)} strokeWidth={4} />
      {Array.from({length: 8}, (_, k) => <line key={k} x1={0} y1={0} x2={Math.cos(k * Math.PI / 4) * r * 0.8} y2={Math.sin(k * Math.PI / 4) * r * 0.8} stroke={TIMBER} strokeWidth={6} />)}
      {Array.from({length: 16}, (_, k) => {
        const a = (k / 16) * Math.PI * 2;
        return <rect key={'b' + k} x={-9} y={-r - 16} width={18} height={24} fill={mix(TIMBER, '#000000', 0.2)} stroke={TIMBER} strokeWidth={2} transform={`rotate(${(a * 180) / Math.PI})`} />;
      })}
      <circle r={r * 0.13} fill="#3a3f4a" stroke={TIMBER} strokeWidth={4} />
    </g>
  </g>
);

/** A mill's sluice gate over its race: open 0 (shut) .. 1 (fully open). SVG, x,y = gate centre bottom. */
export const Sluice: React.FC<{x: number; y: number; open?: number; o?: number; w?: number}> = ({x, y, open = 0, o = 1, w = 120}) => {
  const H = 130;
  return (
    <g opacity={o}>
      {/* race before the gate (always full) and after it (flows when open) */}
      <rect x={x - w / 2 - 180} y={y - 36} width={180} height={36} fill={rgba(WATER, 0.85)} />
      <rect x={x + w / 2} y={y - 36} width={200} height={36 * clamp01(open * 1.2)} transform={`translate(0 ${36 * (1 - clamp01(open * 1.2))})`} fill={rgba(WATER, 0.85)} />
      <line x1={x - w / 2 - 180} y1={y} x2={x + w / 2 + 200} y2={y} stroke={C.line} strokeWidth={4} />
      {/* posts */}
      <rect x={x - w / 2 - 14} y={y - H - 40} width={14} height={H + 40} fill={TIMBER} />
      <rect x={x + w / 2} y={y - H - 40} width={14} height={H + 40} fill={TIMBER} />
      <rect x={x - w / 2 - 22} y={y - H - 52} width={w + 44} height={14} rx={4} fill={TIMBER} />
      {/* gate board */}
      <rect x={x - w / 2 + 4} y={y - 70 - 80 * open} width={w - 8} height={70} rx={4} fill={mix(TIMBER, '#000000', 0.25)} stroke={TIMBER} strokeWidth={3} />
      <line x1={x} y1={y - H - 40} x2={x} y2={y - 70 - 80 * open} stroke={rgba(TIMBER, 0.8)} strokeWidth={6} />
    </g>
  );
};

/** A miller's steelyard: pivot at x,y; sack on the short arm; poise at p (0..1) along the long arm; tilt deg. SVG. */
export const Steelyard: React.FC<{x: number; y: number; p?: number; tilt?: number; o?: number; L?: number; sack?: string; marks?: string[]}> = ({x, y, p = 0, tilt = 0, o = 1, L = 560}) => {
  const short = 120;
  return (
    <g opacity={o}>
      <line x1={x} y1={y - 70} x2={x} y2={y - 10} stroke={C.slate} strokeWidth={5} />
      <path d={`M${x - 26},${y - 70} L${x + 26},${y - 70}`} stroke={C.slate} strokeWidth={6} />
      <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
        <rect x={-short} y={-8} width={short + L} height={16} rx={8} fill={TIMBER} />
        {[0.33, 0.66, 1].map((m, i) => <line key={i} x1={m * L - 8} y1={-16} x2={m * L - 8} y2={16} stroke={rgba(C.text, 0.6)} strokeWidth={3} />)}
        <circle r={10} fill="#3a3f4a" stroke={C.slate} strokeWidth={3} />
        {/* hook and sack */}
        <line x1={-short + 14} y1={8} x2={-short + 14} y2={60} stroke={C.slate} strokeWidth={4} />
        <g transform={`translate(${-short + 14} 60) rotate(${-tilt})`}>
          <path d="M-50,0 Q-62,80 -40,110 L40,110 Q62,80 50,0 Q0,-14 -50,0 Z" fill="#6e5a46" stroke={TIMBER} strokeWidth={3} />
        </g>
        {/* poise */}
        <g transform={`translate(${lerp(40, L - 8, p)} 8) rotate(${-tilt})`}>
          <line x1={0} y1={0} x2={0} y2={30} stroke={C.slate} strokeWidth={4} />
          <path d="M-22,30 L22,30 L30,74 L-30,74 Z" fill="#4a505c" stroke={C.slate} strokeWidth={3} />
        </g>
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- history line
export const History: React.FC<{x: number; y: number; w: number; dots: number[]; p?: number; o?: number; tagAt?: number; tag?: number; glint?: number; extra?: number}> = ({x, y, w, dots, p = 1, o = 1, tagAt, tag = 0, glint = 0, extra = 0}) => {
  if (o <= 0 || p <= 0) return null;
  return (
    <g opacity={o}>
      <line x1={x} y1={y} x2={x + w * p} y2={y} stroke={C.slate} strokeWidth={4} strokeLinecap="round" />
      {dots.map((d, i) => (d - x) / w <= p ? <circle key={i} cx={d} cy={y} r={11} fill={C.panel} stroke={C.slate} strokeWidth={4} /> : null)}
      {extra > 0 ? <circle cx={x + w - 40} cy={y} r={11} fill={C.panel} stroke={C.slate} strokeWidth={4} opacity={extra} /> : null}
      {tagAt !== undefined && tag > 0 ? (
        <g opacity={tag} transform={`translate(${tagAt} ${y})`}>
          <line x1={0} y1={-12} x2={0} y2={-70} stroke={C.slate} strokeWidth={3} />
          <path d="M0,-70 L150,-70 L170,-52 L150,-34 L0,-34 Z" fill={rgba(C.gold, 0.15 + 0.4 * glint)} stroke={mix(C.slate, C.gold, 0.4 + 0.6 * glint)} strokeWidth={3} />
          <text x={74} y={-44} fill={mix(C.text, C.gold, glint)} fontFamily={MONO} fontSize={24} fontWeight={700} textAnchor="middle">prototype</text>
          {glint > 0 ? <circle cx={150} cy={-52} r={30 * glint} fill="none" stroke={C.gold} strokeWidth={3} opacity={1 - glint * 0.6} /> : null}
        </g>
      ) : null}
    </g>
  );
};

// ---------------------------------------------------------------- the millrace flowchart
type FCN = {id: string; kind: 'gate' | 'box' | 'done' | 'bad'; x: number; y: number; w: number; t: string; short: string};
export const FC_NODES: FCN[] = [
  {id: 'g1', kind: 'gate', x: 720, y: 270, w: 700, t: 'splits into prescaler × compare that fit?', short: 'split?'},
  {id: 'd1', kind: 'done', x: 1480, y: 270, w: 220, t: 'done', short: 'done'},
  {id: 'b1', kind: 'box', x: 720, y: 400, w: 560, t: 'minimum prescaler, round up', short: 'min. prescaler'},
  {id: 'g2', kind: 'gate', x: 720, y: 530, w: 460, t: 'fits the register?', short: 'fits?'},
  {id: 'x', kind: 'bad', x: 1480, y: 530, w: 260, t: 'exception', short: 'exception'},
  {id: 'b2', kind: 'box', x: 720, y: 660, w: 560, t: 'compare, round to nearest', short: 'compare'},
  {id: 'g3', kind: 'gate', x: 720, y: 790, w: 360, t: 'error OK?', short: 'error OK?'},
  {id: 'd2', kind: 'done', x: 1480, y: 790, w: 220, t: 'done', short: 'done'},
  {id: 'g4', kind: 'gate', x: 720, y: 920, w: 560, t: 'double the prescaler: fits?', short: 'double?'},
  {id: 'bf', kind: 'box', x: 1480, y: 920, w: 420, t: 'brute force: try them all', short: 'brute force'},
];
/** Channel paths in full-size coordinates. */
export const FC_EDGES: Record<string, string> = {
  e0: 'M720,200 L720,236',
  e1y: 'M1070,270 L1370,270',
  e1n: 'M720,304 L720,366',
  eb1: 'M720,434 L720,496',
  e2n: 'M950,530 L1350,530',
  e2y: 'M720,564 L720,626',
  eb2: 'M720,694 L720,756',
  e3y: 'M900,790 L1370,790',
  e3n: 'M720,824 L720,886',
  e4y: 'M440,920 L330,920 L330,790 L540,790',
  e4n: 'M1000,920 L1270,920',
};
export const FC_LBL: Record<string, [string, number, number]> = {e1y: ['yes', 1220, 254], e1n: ['no', 744, 344], e2n: ['no', 1150, 514], e2y: ['yes', 744, 604], e3y: ['yes', 1135, 774], e3n: ['no', 744, 864], e4y: ['yes', 300, 860], e4n: ['no', 1135, 904]};

const pathLen = (d: string) => {
  const pts = d.replace(/[ML]/g, ' ').trim().split(/\s+/).map(p => p.split(',').map(Number));
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return L;
};
/** The flowchart as a millrace. vis: element id -> 0..1 (nodes and edges; missing = 1 unless build). water: edge id -> 0..1.
    lit: node id -> 0..1. shut: gate id -> 0..1 (a red bar across its yes side). mini: the small corner version with short labels. */
export const Flowchart: React.FC<{x?: number; y?: number; k?: number; mini?: boolean; build?: boolean; vis?: Record<string, number>; water?: Record<string, number>; lit?: Record<string, number>; shut?: Record<string, number>; o?: number; t?: number}> =
  ({x = 0, y = 0, k = 1, mini, build, vis = {}, water = {}, lit = {}, shut = {}, o = 1, t = 0}) => {
    const V = (id: string) => vis[id] ?? (build ? 0 : 1);
    const fs = mini ? 24 / k : 28;
    const nh = mini ? 40 / k : 68;
    return (
      <g transform={`translate(${x} ${y}) scale(${k})`} opacity={o}>
        {Object.entries(FC_EDGES).map(([id, d]) => {
          const v = V(id); if (v <= 0) return null;
          const L = pathLen(d);
          const w = water[id] ?? 0;
          return (
            <g key={id}>
              <path d={d} fill="none" stroke={rgba(WATER, 0.35)} strokeWidth={mini ? 14 / k * 0.6 : 16} strokeLinejoin="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - v)} />
              {w > 0 ? <path d={d} fill="none" stroke={WATER} strokeWidth={mini ? 14 / k * 0.6 : 16} strokeLinejoin="round" strokeDasharray={`${L * w} ${L}`} /> : null}
              {w > 0.98 ? <path d={d} fill="none" stroke={rgba('#cfe6f5', 0.6)} strokeWidth={mini ? 3 / k : 4} strokeDasharray="10 22" strokeDashoffset={-t * 2.5} /> : null}
              {!mini && FC_LBL[id] && v > 0.6 ? <Tx x={FC_LBL[id][1]} y={FC_LBL[id][2]} s={24} c={C.dim} w={700}>{FC_LBL[id][0]}</Tx> : null}
            </g>
          );
        })}
        {FC_NODES.map(n => {
          const v = V(n.id); if (v <= 0) return null;
          const l = lit[n.id] ?? 0;
          const col = n.kind === 'gate' ? C.teal : n.kind === 'box' ? C.blue : n.kind === 'done' ? C.green : C.red;
          const w = mini ? Math.max(170, n.short.length * 14 + 40) / k : n.w;
          const label = mini ? n.short : n.t;
          const sh = shut[n.id] ?? 0;
          return (
            <g key={n.id} opacity={Math.min(1, v * 1.4)} transform={`translate(${n.x} ${n.y}) scale(${0.85 + 0.15 * v})`}>
              {l > 0 ? <rect x={-w / 2 - 10} y={-nh / 2 - 10} width={w + 20} height={nh + 20} rx={n.kind === 'gate' ? nh / 2 + 10 : 22} fill="none" stroke={C.gold} strokeWidth={mini ? 5 / k : 5} opacity={l} /> : null}
              {n.kind === 'gate'
                ? <path d={`M${-w / 2 + nh / 2},${-nh / 2} L${w / 2 - nh / 2},${-nh / 2} L${w / 2},0 L${w / 2 - nh / 2},${nh / 2} L${-w / 2 + nh / 2},${nh / 2} L${-w / 2},0 Z`} fill={rgba(col, 0.16 + 0.15 * l)} stroke={col} strokeWidth={mini ? 3 / k : 3.5} />
                : <rect x={-w / 2} y={-nh / 2} width={w} height={nh} rx={n.kind === 'box' ? 12 : nh / 2} fill={rgba(col, 0.14 + 0.2 * l)} stroke={col} strokeWidth={mini ? 3 / k : 3.5} />}
              <text x={0} y={fs * 0.36} fill={C.text} fontFamily={FONT} fontSize={fs} fontWeight={700} textAnchor="middle">{label}</text>
              {sh > 0 ? <g opacity={sh}><rect x={-w / 2 - 6} y={-nh / 2 - 6} width={w + 12} height={nh + 12} rx={n.kind === 'gate' ? nh / 2 : 14} fill="none" stroke={C.red} strokeWidth={mini ? 5 / k : 6} strokeDasharray={mini ? `${12 / k} ${8 / k}` : '14 10'} /></g> : null}
            </g>
          );
        })}
      </g>
    );
  };
/** Where to put the corner flowchart. */
export const FC_MINI = {x: 70 - 300 * 0.4, y: 640 - 236 * 0.4 + 10, k: 0.4};

// ---------------------------------------------------------------- small pieces
/** A plain slate card headed "marketing" (no figure). */
export const Mkt: React.FC<{x: number; y: number; w: number; at?: K; out?: K; dim?: K; children?: React.ReactNode}> = ({x, y, w, at = 0, out, dim, children}) => (
  <In at={at} out={out} dim={dim} x={x} y={y} w={w} from="right">
    <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 20, padding: '16px 24px 20px', background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.slate, 0.6)}`, borderTop: `6px solid ${C.slate}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
      <div style={{...txt(22, 800, C.slate), letterSpacing: 2.5, textTransform: 'uppercase', marginBottom: 8}}>marketing</div>
      {children}
    </div>
  </In>
);

/** A soft rounded tag (HTML) for captions on a key. */
export const Pill: React.FC<{c?: string; s?: number; mono?: boolean; solid?: boolean; children?: React.ReactNode; style?: React.CSSProperties}> = ({c = C.slate, s = 28, mono, solid, children, style}) => (
  <span style={{display: 'inline-block', padding: `${s * 0.22}px ${s * 0.6}px`, borderRadius: 12, ...txt(s, 700, solid ? C.bg : c, mono), background: solid ? c : rgba(c, 0.13), border: `2px solid ${rgba(c, 0.7)}`, ...style}}>{children}</span>
);

/** A small LED glyph (SVG): brightness on 0..1. */
export const Led: React.FC<{x: number; y: number; r?: number; on?: number; c?: string; o?: number}> = ({x, y, r = 26, on = 0, c = C.blue, o = 1}) => (
  <g opacity={o}>
    {on > 0 ? <circle cx={x} cy={y} r={r * (1.4 + 1.6 * on)} fill={rgba(c, 0.22 * on)} /> : null}
    <circle cx={x} cy={y} r={r} fill={mix('#1d2a3d', c, on)} stroke={c} strokeWidth={4} />
    <path d={`M${x - r * 0.5},${y + r} L${x - r * 0.5},${y + r * 1.9} M${x + r * 0.5},${y + r} L${x + r * 0.5},${y + r * 1.6}`} stroke={C.slate} strokeWidth={4} />
  </g>
);

/** A path that draws on with p (uses pathLength). */
export const Draw: React.FC<{d: string; p: number; c?: string; w?: number; o?: number; dash?: string; fill?: string; cap?: 'round' | 'butt'}> = ({d, p, c = C.gold, w = 4, o = 1, dash, fill = 'none', cap = 'round'}) => {
  if (p <= 0) return null;
  return dash
    ? <path d={d} fill={fill} stroke={c} strokeWidth={w} opacity={o * p} strokeDasharray={dash} strokeLinecap={cap} strokeLinejoin="round" />
    : <path d={d} pathLength={1} fill={fill} stroke={c} strokeWidth={w} opacity={o} strokeDasharray={`${p} 2`} strokeLinecap={cap} strokeLinejoin="round" />;
};

/** Pulse helper: 0 → 1 → 0 over dur frames from key. */
export const usePulse = () => {
  const S = useS();
  return (k: K, dur = 16, d = 0) => {
    const a = S.at(k, d);
    if (S.f < a || S.f > a + dur) return 0;
    return Math.sin(((S.f - a) / dur) * Math.PI);
  };
};
/** Gap-aware time in seconds of the scene (frozen during any recorded gap). */
export const useT = () => {
  const S = useS();
  let t = S.f / 30;
  for (const g of S.gaps) { const a = g.at + 0.2, b = a + g.d; if (t > b) t -= g.d; else if (t > a) t = a; }
  return t;
};
