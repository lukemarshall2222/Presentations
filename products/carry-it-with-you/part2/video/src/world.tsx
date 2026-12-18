// Nothing Until You Ask's world: a street organ that reads a folding cardboard book.
// Drawings only; each takes its state as props computed from the frame.
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import {R, monoStack} from './palette';
import {paintRust, rustGeom} from './rustkit';

export const BOARD = '#dcc08c', BOARD2 = '#c7a76f', EDGE = '#8d7145', INK = '#33291b', OX = '#7d2b33', OX2 = '#5c1f27', GILT = '#d9a849', GILT2 = '#9a7430',
  BRASS = '#d4a94f', BRASS2 = '#8f6c2b', IRON = '#4a5060', WOOD = '#7a5233', WOOD2 = '#573a24', PAPER = '#efe7d2', PAPER2 = '#d9ceb1', HOLE = '#101216';
export const mono = monoStack(MONO);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const cl = (t: number) => Math.max(0, Math.min(1, t));
export const smooth = (t: number) => { const x = cl(t); return x * x * (3 - 2 * x); };
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * cl(t)).toString(16).padStart(2, '0')).join('');
};
const dk = (c: string, t = 0.35) => mix(c, '#000000', t);
const lt = (c: string, t = 0.2) => mix(c, '#ffffff', t);
/** An id for gradients and masks that stays unique when several frames share a page. */
export const useUid = () => 'u' + React.useId().replace(/[^a-z0-9]/gi, '');
type K = string | number;
type ST = ReturnType<typeof useS>;
/** Progress 0..1 between two cues (with frame offsets): survives a faster or slower voice. */
export const seg = (S: ST, a: K, b: K, da = 0, db = 0) => cl((S.f - S.at(a, da)) / Math.max(1, S.at(b, db) - S.at(a, da)));
/** n even steps across a 0..1 progress, each eased and then held: 0..n. */
export const steps = (p: number, n: number, hold = 0.35) => { const q = cl(p) * n, i = Math.min(n - 1, Math.floor(q)); return i + smooth((q - i) / (1 - hold)); };

/** Text in SVG. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} style={{whiteSpace: 'pre'}}>{children}</text>
);

// ---------------------------------------------------------------------------------------- code helpers
/** Painted code text at a point: (x, y) is the top-left of its line box, as rustGeom's colX / lineTop give it. */
export const Piece: React.FC<{t: string; x: number; y: number; s: number; o?: number; rot?: number; c?: string; k?: number; style?: React.CSSProperties}> = ({t, x, y, s, o = 1, rot = 0, c, k = 1, style}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, height: s * 1.5, lineHeight: `${s * 1.5}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: c ?? R.ident, opacity: o, transform: `rotate(${rot}deg) scale(${k})`, ...style}}>{c ? t : paintRust(t)}</div>
);
/** A code card whose lines, and stretches of lines, can move or leave. cut = [line, from, to, amount 0..1]. */
export const Code: React.FC<{code: string; x: number; y: number; s?: number; w?: number; h?: number; o?: number; border?: string; title?: string;
  dy?: (i: number) => number; dx?: (i: number) => number; lo?: (i: number) => number; cut?: [number, number, number, number][]; hl?: [number, number, number, number, string?][]; bare?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({code, x, y, s = 28, w, h, o = 1, border = C.violet, title, dy, dx, lo, cut = [], hl = [], bare, style, children}) => {
    if (o <= 0) return null;
    const L = code.split('\n'), g = rustGeom(0, 0, s, title), W = w ?? Math.round(Math.max(...L.map(l => l.length)) * g.cw + 72), H = h ?? (title ? 46 : 0) + 44 + L.length * g.lh;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: W, height: H, opacity: o, ...style}}>
        {bare ? null : <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', borderRadius: 18, background: R.code, border: `2px solid ${rgba(border, 0.45)}`, borderTop: `5px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />}
        {title ? <div style={{position: 'absolute', left: 32, top: 10, fontFamily: MONO, fontSize: 22, color: C.dim}}>{title}</div> : null}
        {hl.map(([l, a, b, p, c = C.gold], k) => p > 0 ? <div key={'h' + k} style={{position: 'absolute', left: g.colX(a) - 6 + (dx?.(l) ?? 0), top: g.lineTop(l) + (dy?.(l) ?? 0) + 2, width: ((b - a) * g.cw + 12) * cl(p), height: g.lh - 4, background: rgba(c, 0.2), borderRadius: 6}} /> : null)}
        {L.map((l, i) => {
          const op = lo?.(i) ?? 1; if (op <= 0) return null;
          const cs = cut.filter(c => c[0] === i && c[3] > 0);
          return (
            <div key={i} style={{position: 'absolute', left: g.colX(0) + (dx?.(i) ?? 0), top: g.lineTop(i) + (dy?.(i) ?? 0), height: g.lh, lineHeight: `${g.lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: R.ident, opacity: op}}>
              {paintRust(l)}
              {cs.map((c, k) => <div key={'c' + k} style={{position: 'absolute', left: c[1] * g.cw - 2, width: (c[2] - c[1]) * g.cw + 4, top: 0, height: g.lh, background: R.code, opacity: c[3]}} />)}
            </div>
          );
        })}
        {children}
      </div>
    );
  };

/** A strip of paper with one line of text on it. */
export const Slip: React.FC<{x: number; y: number; w: number; h?: number; s?: number; t?: React.ReactNode; rot?: number; o?: number; glow?: string; c?: string; center?: boolean; style?: React.CSSProperties}> = ({x, y, w, h = 54, s = 26, t, rot = 0, o = 1, glow, c = INK, center = true, style}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', background: `linear-gradient(180deg, ${PAPER}, #e2d6ba)`, boxShadow: glow ? `0 0 0 3px ${glow}, 0 10px 22px rgba(0,0,0,.45)` : '0 8px 18px rgba(0,0,0,.45)', borderRadius: 3, transform: `rotate(${rot}deg)`, opacity: o, fontFamily: mono, fontSize: s, fontWeight: 700, color: c, lineHeight: `${h}px`, textAlign: center ? 'center' : 'left', paddingLeft: center ? 0 : 16, whiteSpace: 'pre', overflow: 'hidden', ...style}}>{t}</div>
);

// ---------------------------------------------------------------------------------------- the street
export const Street: React.FC<{y?: number; lx?: number; warm?: number}> = ({y = 900, lx = 700, warm = 1}) => (
  <div style={{position: 'absolute', left: -60, top: -60, width: 2040, height: 1220, overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(900px 640px at ${lx + 60}px 520px, rgba(255,190,110,${0.13 * warm}), transparent 72%)`}} />
    <svg width={2040} height={1220 - y} style={{position: 'absolute', left: 0, top: y + 60}}>
      <rect width={2040} height={400} fill="#1e2028" /><rect width={2040} height={5} fill="#3b3f4c" />
      {Array.from({length: 5}, (_, r) => Array.from({length: 32}, (_, k) => <rect key={`${r}.${k}`} x={k * 68 - (r % 2) * 34 + 3} y={10 + r * 30} width={62} height={25} rx={9} fill={['#262932', '#23262f', '#292c36'][(k * 7 + r * 5) % 3]} />))}
      <rect width={2040} height={400} fill="#000" opacity={0.12} />
    </svg>
  </div>
);

// ---------------------------------------------------------------------------------------- the folding book
const SLOTS: Record<number, number[]> = {0: [], 1: [3], 2: [2, 4], 3: [1, 3, 5], 4: [0, 2, 4, 6]};
export const track = (y: number, h: number, t: number) => y + h * (0.14 + 0.12 * t);
/** The cardboard book, standing on its edge, running left to right past the key at kx. Item i is under the key when adv = i + 1.
    It lies open for `open` panels either side of the key and folds up like an accordion beyond that. */
export const Book: React.FC<{kx: number; y: number; h: number; w?: number; adv: number; open?: [number, number]; items?: number[]; lead?: number; tail?: number; glow?: number; squash?: number}> =
  ({kx, y, h, w = 130, adv, open = [3.6, 2.2], items = [1, 2, 3], lead = 6, tail = 7, glow = 0, squash = 0.13}) => {
    const m = (u: number) => { const L = (u < 0 ? open[0] : open[1]) * w, a = Math.abs(u); return kx + Math.sign(u) * (a < L ? a : L + (a - L) * squash); };
    const z = (u: number, j: number) => { const L = (u < 0 ? open[0] : open[1]) * w, c = smooth((Math.abs(u) - L + w * 0.6) / (w * 1.2)); return (j % 2 ? 1 : -1) * lerp(h * 0.02, h * 0.075, c); };
    const P = [] as React.ReactNode[];
    const ks = Array.from({length: lead + items.length + tail}, (_, i) => i - lead);
    // far ends first, so that nearer panels lie over them
    for (const k of ks) {
      const u1 = (adv - (k + 1) + 0.5) * w, u0 = u1 - w, x0 = m(u0), x1 = m(u1), j = k + 40;
      const z0 = z(u0, j + 1), z1 = z(u1, j), pw = x1 - x0, it = items[k], even = j % 2 === 0;
      P.push(
        <g key={k}>
          <polygon points={`${x0},${y + z0} ${x1},${y + z1} ${x1},${y + h + z1} ${x0},${y + h + z0}`} fill={even ? BOARD : BOARD2} stroke={EDGE} strokeWidth={2} strokeLinejoin="round" />
          <polygon points={`${x0},${y + h + z0 - 5} ${x1},${y + h + z1 - 5} ${x1},${y + h + z1} ${x0},${y + h + z0}`} fill={EDGE} opacity={0.55} />
          {pw > w * 0.3 && it !== undefined ? (
            <g transform={`translate(${(x0 + x1) / 2},0) scale(${pw / w},1)`}>
              {glow > 0 ? <rect x={-w / 2 + 5} y={y + h * 0.05} width={w - 10} height={h * 0.9} rx={8} fill={C.gold} opacity={0.35 * glow} /> : null}
              <Tx x={-w * 0.2} y={y + h * 0.62} s={h * 0.4} c={INK} m w={700}>{it}</Tx>
              {SLOTS[it].map(t => <rect key={t} x={w * 0.14} y={track(y, h, t) - h * 0.035} width={w * 0.24} height={h * 0.07} rx={h * 0.035} fill={HOLE} />)}
            </g>
          ) : null}
        </g>);
    }
    return <g>{P}</g>;
  };
/** Which tracks are over holes at this position. */
export const reading = (adv: number, items = [1, 2, 3]) => { const i = Math.round(adv - 1); return items[i] !== undefined && Math.abs(adv - 1 - i) < 0.2 ? SLOTS[items[i]] : []; };

/** The key frame, seen over the book: a brass bar with a row of small fingers on its left. clamp 0 = raised, 1 = shut on the card. */
export const KeyFrame: React.FC<{x: number; y: number; h: number; clamp?: number; on?: number[]; label?: string; w?: number}> = ({x, y, h, clamp = 1, on = [], w = h * 0.2}) => {
  const top = y - h * 0.14, H = h * 1.28, up = (1 - clamp) * h * 0.1;
  return (
    <g>
      <rect x={x - w * 0.72} y={top - h * 0.1 + 8} width={w * 1.44} height={h * 0.12} rx={5} fill={WOOD2} /><rect x={x - w * 0.72} y={top + H - h * 0.02} width={w * 1.44} height={h * 0.12} rx={5} fill={WOOD2} />
      {clamp < 1 ? <rect x={x - w / 2 + up} y={top + up * 0.6} width={w} height={H} rx={10} fill="#000" opacity={0.3} /> : null}
      <g transform={`translate(${-up * 0.25},${-up})`}>
        {Array.from({length: 7}, (_, t) => {
          const ty = track(y, h, t), lit = on.includes(t), len = w * 0.62;
          return (
            <g key={t}>
              <path d={`M${x - w * 0.4},${ty - h * 0.022} L${x - w / 2 - len},${ty - h * 0.016} a${h * 0.02},${h * 0.02} 0 0 0 0,${h * 0.034} L${x - w * 0.4},${ty + h * 0.022} Z`} fill={lit ? C.gold : '#b9bfca'} stroke={lit ? '#fff0c8' : '#5d6472'} strokeWidth={h * 0.006} />
              {lit ? <circle cx={x - w / 2 - len} cy={ty} r={h * 0.05} fill={C.gold} opacity={0.35} /> : null}
            </g>
          );
        })}
        <rect x={x - w / 2} y={top} width={w} height={H} rx={w * 0.16} fill={BRASS} stroke={BRASS2} strokeWidth={3} />
        <rect x={x - w / 2 + w * 0.12} y={top + 8} width={w * 0.16} height={H - 16} rx={w * 0.08} fill="#f5dc9a" opacity={0.75} />
        <rect x={x + w / 2 - w * 0.24} y={top + 4} width={w * 0.2} height={H - 8} rx={w * 0.06} fill={BRASS2} opacity={0.5} />
        {[top + H * 0.06, top + H * 0.94].map((cy, k) => <g key={k}><circle cx={x} cy={cy} r={w * 0.2} fill={BRASS2} /><circle cx={x} cy={cy} r={w * 0.15} fill="#efd08a" /><path d={`M${x - w * 0.1},${cy - w * 0.06} L${x + w * 0.1},${cy + w * 0.06}`} stroke={BRASS2} strokeWidth={w * 0.045} /></g>)}
      </g>
    </g>
  );
};

/** The flywheel and its handle. turn counts whole turns; 0 leaves the handle hanging straight down. */
export const Handle: React.FC<{x: number; y: number; r?: number; turn?: number; label?: string; lc?: string; ls?: number}> = ({x, y, r = 120, turn = 0, label, lc = C.violet, ls}) => {
  const a = turn * 360, rad = (a + 90) * Math.PI / 180, px = Math.cos(rad) * r * 0.98, py = Math.sin(rad) * r * 0.98;
  return (
    <g transform={`translate(${x},${y})`}>
      <circle r={r * 0.94} cx={5} cy={9} fill="none" stroke="#000" strokeWidth={r * 0.13} opacity={0.35} />
      <circle r={r * 0.92} fill="none" stroke={OX2} strokeWidth={r * 0.17} /><circle r={r * 0.92} fill="none" stroke={OX} strokeWidth={r * 0.11} /><circle r={r * 0.99} fill="none" stroke={GILT} strokeWidth={r * 0.022} /><circle r={r * 0.845} fill="none" stroke={GILT} strokeWidth={r * 0.018} />
      <g transform={`rotate(${a})`}>
        {[0, 60, 120, 180, 240, 300].map(t => <path key={t} transform={`rotate(${t})`} d={`M0,0 Q${r * 0.2},${r * 0.45} 0,${r * 0.84}`} stroke={t === 0 ? GILT : OX} strokeWidth={r * 0.09} fill="none" />)}
        <rect x={-r * 0.075} y={-r * 0.1} width={r * 0.15} height={r * 1.16} rx={r * 0.07} fill="#aeb6c4" stroke="#565e6e" strokeWidth={2.5} /><rect x={-r * 0.045} y={-r * 0.06} width={r * 0.035} height={r * 1.06} rx={2} fill="#e9edf4" opacity={0.8} />
      </g>
      <circle r={r * 0.37} fill={BRASS2} /><circle r={r * 0.33} fill={label ? '#1b1e25' : BRASS} stroke={GILT} strokeWidth={3} />
      {label ? <Tx x={0} y={(ls ?? r * 0.24) * 0.34} s={ls ?? r * 0.24} c={lc} m>{label}</Tx> : <circle r={r * 0.12} fill="#f5dc9a" />}
      <g transform={`translate(${px},${py})`}>
        <circle r={r * 0.175} cx={3} cy={6} fill="#000" opacity={0.35} /><circle r={r * 0.175} fill={WOOD2} /><circle r={r * 0.145} fill="#a8713f" /><circle r={r * 0.07} cx={-r * 0.04} cy={-r * 0.045} fill="#d7a56c" /><circle r={r * 0.04} fill="#d5dae3" stroke="#565e6e" strokeWidth={1.5} />
      </g>
    </g>
  );
};

/** A small mechanical counter. */
export const Counter: React.FC<{x: number; y: number; n: number; w?: number; a?: string; b?: string; s?: number; hot?: number}> = ({x, y, n, a = 'called', b = n === 1 ? 'time' : 'times', s = 1, hot = 0}) => {
  const i = Math.floor(n + 1e-6), q = n - i;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `scale(${s})`, transformOrigin: '0 0', display: 'flex', alignItems: 'center', gap: 12, background: '#14161b', border: `3px solid ${mix(BRASS2, C.gold, hot)}`, borderRadius: 12, padding: '6px 16px', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap', boxShadow: `0 8px 20px rgba(0,0,0,.45), 0 0 ${30 * hot}px ${rgba(C.gold, 0.6 * hot)}`}}>
      {a}
      <div style={{position: 'relative', width: 34, height: 46, background: PAPER, borderRadius: 5, overflow: 'hidden', boxShadow: 'inset 0 6px 8px rgba(0,0,0,.35), inset 0 -6px 8px rgba(0,0,0,.25)'}}>
        {[i, i + 1].map((d, k) => <div key={k} style={{position: 'absolute', left: 0, right: 0, top: (k - q) * 46, height: 46, lineHeight: '46px', textAlign: 'center', fontFamily: mono, fontSize: 34, color: INK}}>{d}</div>)}
      </div>
      {b}
    </div>
  );
};

/** The sliding plate that stands for map: glass in a brass frame, with the closure on it. */
export const Plate: React.FC<{x: number; y: number; w: number; h: number; s?: number; t?: string; o?: number; hot?: number}> = ({x, y, w, h, s = 30, t = '|x| x + 1', o = 1, hot = 0}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', opacity: o, borderRadius: 12, border: `${Math.max(6, w * 0.035)}px solid ${BRASS}`, outline: `2px solid ${BRASS2}`, background: `linear-gradient(115deg, ${rgba(C.blue, 0.3 + 0.25 * hot)}, ${rgba(C.blue, 0.16)} 45%, rgba(255,255,255,.16) 50%, ${rgba(C.blue, 0.2)} 56%)`, boxShadow: '0 16px 34px rgba(0,0,0,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{fontFamily: mono, fontSize: s, fontWeight: 700, whiteSpace: 'pre', background: 'rgba(16,18,22,.88)', padding: '6px 12px', borderRadius: 8}}>{paintRust(t)}</div>
  </div>
);

// ---------------------------------------------------------------------------------------- the organ, whole
/** The organ from the front: 1180 wide, 720 tall, its wheels on y = 720. The book crosses its top at y = 62..192; the key is at x = 560. */
export const ORG = {kx: 560, by: 70, bh: 130, wheel: [1010, 420] as [number, number], plate: [170, 498, 700, 66] as [number, number, number, number]};
export const Organ: React.FC<{adv?: number; turn?: number; clamp?: number; glow?: number; sound?: number; label?: string; children?: React.ReactNode}> = ({adv = 0, turn = 0, clamp = 1, glow = 0, sound = 0, label}) => {
  const pipes = [168, 196, 222, 244, 222, 196, 168];
  const bay = (bx: number, n: number, hs: number[], w: number) => (
    <g>
      <path d={`M${bx - 10},474 V290 Q${bx + (n * w) / 2},236 ${bx + n * w + 10},290 V474 Z`} fill="#1a0f12" stroke={GILT} strokeWidth={6} />
      {Array.from({length: n}, (_, i) => {
        const x = bx + i * w, t = 470 - hs[i] * 0.78, lit = sound > 0 && (i % 3 === 1);
        return <g key={i}><rect x={x + 3} y={t} width={w - 6} height={470 - t} rx={4} fill={lit ? mix('#c9ced8', '#ffe2a0', sound) : '#b4bac6'} /><rect x={x + 6} y={t + 4} width={(w - 6) * 0.26} height={464 - t} fill="#eef1f6" opacity={0.85} /><rect x={x + w - 10} y={t + 2} width={4} height={466 - t} fill="#6b7282" opacity={0.7} /><ellipse cx={x + w / 2} cy={t} rx={(w - 6) / 2} ry={4} fill="#767d8c" /><path d={`M${x + 6},440 L${x + w - 6},440 L${x + w / 2 + 3},428 L${x + w / 2 - 3},428 Z`} fill="#2a2f3a" /></g>;
      })}
    </g>
  );
  return (
    <g>
      {/* carriage */}
      <ellipse cx={560} cy={720} rx={590} ry={16} fill="#000" opacity={0.45} />
      <rect x={90} y={606} width={930} height={34} rx={6} fill={WOOD2} /><rect x={90} y={606} width={930} height={10} rx={5} fill={WOOD} />
      <path d="M90,622 L-10,606" stroke={WOOD2} strokeWidth={14} strokeLinecap="round" />
      {[250, 860].map(cx => <g key={cx} transform={`translate(${cx},658)`}><circle r={60} fill="none" stroke="#2b2f3a" strokeWidth={10} /><circle r={52} fill="none" stroke={OX} strokeWidth={9} />{Array.from({length: 10}, (_, i) => <line key={i} x1={0} y1={0} x2={50 * Math.cos(i * 0.6283)} y2={50 * Math.sin(i * 0.6283)} stroke={OX} strokeWidth={6} />)}<circle r={13} fill={GILT} /></g>)}
      {/* case */}
      <rect x={110} y={222} width={900} height={386} rx={8} fill={OX} /><rect x={110} y={222} width={900} height={14} fill={GILT} /><rect x={110} y={594} width={900} height={14} fill={GILT2} />
      <rect x={900} y={236} width={110} height={358} fill={OX2} opacity={0.75} />
      <rect x={126} y={250} width={758} height={330} rx={6} fill="none" stroke={GILT} strokeWidth={3} opacity={0.8} />
      {bay(160, 6, pipes.slice(0, 6).map(v => v * 0.82), 33)}{bay(394, 7, pipes, 34)}{bay(664, 6, pipes.slice(1).map(v => v * 0.82), 33)}
      {[376, 648].map(cx => <g key={cx}><rect x={cx - 7} y={262} width={14} height={222} rx={4} fill={GILT2} /><rect x={cx - 4} y={262} width={4} height={222} fill="#f0cf86" /><circle cx={cx} cy={258} r={11} fill={GILT} /></g>)}
      {/* shelf for the book */}
      <rect x={-16} y={204} width={1152} height={20} rx={5} fill={WOOD} /><rect x={-16} y={204} width={1152} height={6} rx={3} fill="#a77747" />
      {[10, 1108].map(cx => <path key={cx} d={`M${cx},224 q${cx < 500 ? 8 : -8},60 ${cx < 500 ? 98 : -98},76`} stroke={WOOD2} strokeWidth={12} fill="none" />)}
      <g opacity={1}><Book kx={ORG.kx} y={ORG.by} h={ORG.bh} w={122} adv={adv} glow={glow} open={[3.4, 2.9]} /></g>
      <KeyFrame x={ORG.kx} y={ORG.by} h={ORG.bh} clamp={clamp} on={reading(adv)} w={34} />
      <Handle x={ORG.wheel[0]} y={ORG.wheel[1]} r={118} turn={turn} label={label} />
      {/* the plate the line of code is lettered on */}
      <rect x={ORG.plate[0] - 5} y={ORG.plate[1] - 5} width={ORG.plate[2] + 10} height={ORG.plate[3] + 10} rx={12} fill={GILT} /><rect x={ORG.plate[0]} y={ORG.plate[1]} width={ORG.plate[2]} height={ORG.plate[3]} rx={9} fill={R.code} />
    </g>
  );
};
/** A gloved hand on a sleeve, reaching left; the fingertips are at (x, y). grip 0 = open, 1 = pinching. */
export const Hand: React.FC<{x: number; y: number; s?: number; grip?: number; sleeve?: string; label?: string; len?: number; rot?: number; o?: number}> = ({x, y, s = 1, grip = 0, sleeve = '#34507e', label, len = 420, rot = 0, o = 1}) => {
  const G = '#e9e2d2', G2 = '#c4bba6', f = (dy: number, a: number, l: number, c = G) => <g transform={`translate(112,${dy}) rotate(${a})`}><rect x={-l} y={-15} width={l + 14} height={30} rx={15} fill={c} /><path d={`M${-l + 14},13 H8`} stroke={G2} strokeWidth={3} /></g>;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <rect x={208} y={-52} width={len} height={118} rx={10} fill={sleeve} /><rect x={208} y={34} width={len} height={32} rx={8} fill="#000" opacity={0.2} /><rect x={190} y={-60} width={64} height={134} rx={12} fill={mix(sleeve, '#ffffff', 0.18)} /><rect x={190} y={44} width={64} height={30} rx={10} fill="#000" opacity={0.16} />
      {f(-34 + 12 * grip, 12 - 12 * grip, 104)}{f(-6, 3, 116)}{f(22, -5, 108)}
      <path d="M96,-50 Q150,-66 196,-46 V58 Q150,74 108,52 Q84,10 96,-50 Z" fill={G} /><path d="M108,52 Q150,74 196,58 V40 Q150,54 104,34 Z" fill={G2} />
      <g transform={`translate(138,44) rotate(${lerp(-58, 10, grip)})`}><rect x={-92} y={-15} width={104} height={31} rx={15} fill={G} /><path d="M-78,14 H4" stroke={G2} strokeWidth={3} /></g>
      {label ? <Tx x={346} y={18} s={34} c="#fff" m>{label}</Tx> : null}
    </g>
  );
};
/** A cardboard folder with named slots. */
export const Folder: React.FC<{x: number; y: number; w: number; h: number; t: string; o?: number; children?: React.ReactNode}> = ({x, y, w, h, t, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
    <div style={{position: 'absolute', left: 0, top: -38, width: 220, height: 60, borderRadius: '12px 12px 0 0', background: '#b48a4e'}} /><div style={{position: 'absolute', inset: 0, borderRadius: '0 14px 14px 14px', background: 'linear-gradient(180deg, #c79f62, #a98048)', boxShadow: '0 20px 40px rgba(0,0,0,.5)'}} />
    <div style={{position: 'absolute', left: 22, top: -32, fontFamily: mono, fontSize: 30, fontWeight: 700, color: INK}}>{t}</div>{children}
  </div>
);
export {interpolate, CL};
