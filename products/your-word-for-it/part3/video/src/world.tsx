// Behind a Pointer's world: a draper's shop. Drawings only; each takes its state as props computed from the frame.
import React from 'react';
import {C, FONT, MONO, rgba, rnd} from './kit';
import {R, monoStack} from './palette';
import {paintRust} from './rustkit';

export const PAPER = '#f1e9d6', PAPER2 = '#ddd2b8', INK = '#2b2723', INK2 = '#7b705c', BRASS = '#d8a94c', BRASS_D = '#8a6a26';
export const WOOD = '#6b4830', WOOD_L = '#8f6443', WOOD_D = '#3c281a', WOOD_DD = '#24180f';
export const KRAFT = '#b98a55', KRAFT_D = '#8c6236', KRAFT_L = '#d2a873';
export const MMC = C.blue, MC = C.orange, STRC = C.gold, TICKC = C.teal; // fixed colours: Millimeters, Meters, str, its ticket
export const CLOTH = ['#3f6f8f', '#8b3a3a', '#c9a24a', '#4f7a5a', '#6a5a8c', '#b5734a', '#2f4a63', '#9c8a6a', '#5e2f45', '#3e6b6b'];
export const mono = monoStack(MONO);
export const NEVER = 1e6;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const cl01 = (t: number) => Math.max(0, Math.min(1, t));
export const smooth = (t: number) => { const x = cl01(t); return x * x * (3 - 2 * x); };
/** A value that travels through [frame, value] knots with eased moves. */
export const path = (f: number, K: [number, number][]) => {
  if (f <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) if (f < K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], smooth((f - K[i][0]) / Math.max(1, K[i + 1][0] - K[i][0])));
  return K[K.length - 1][1];
};
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * cl01(t)).toString(16).padStart(2, '0')).join('');
};
export const dk = (c: string, t = 0.35) => mix(c, '#000000', t);
export const lt = (c: string, t = 0.2) => mix(c, '#ffffff', t);
/** An id for gradients and clips that stays unique when several frames share a page. */
export const useUid = () => 'u' + React.useId().replace(/[^a-z0-9]/gi, '');
/** A damped wobble after a frame: 0 before, settles to 0. */
export const wob = (f: number, at: number, amp = 1, freq = 0.55, decay = 0.09) => f < at ? 0 : amp * Math.sin((f - at) * freq) * Math.exp(-(f - at) * decay);

/** Text in SVG. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; i?: boolean; ls?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, i, ls, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} fontStyle={i ? 'italic' : undefined} letterSpacing={ls} style={{whiteSpace: 'pre'}}>{children}</text>
);
/** A loose line of painted Rust (HTML). */
export const Ln: React.FC<{x: number; y: number; t: string; s?: number; o?: number; center?: boolean; w?: number; bg?: boolean; style?: React.CSSProperties}> = ({x, y, t, s = 30, o = 1, center, w = 500, bg, style}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: center ? 'translateX(-50%)' : undefined, opacity: o, fontFamily: mono, fontSize: s, fontWeight: w, lineHeight: 1.3, whiteSpace: 'pre', color: R.ident, ...(bg ? {background: rgba(C.bg, 0.88), border: `2px solid ${C.line}`, borderRadius: 12, padding: '6px 18px'} : {}), ...style}}>{paintRust(t)}</div>
);
/** Painted Rust inline (for composing lines out of parts). */
export const Pr: React.FC<{t: string}> = ({t}) => <>{paintRust(t)}</>;

// ---------------------------------------------------------------------------------------- cloth rolls
/** A roll of cloth seen end-on: layered cloth round a card core. */
export const RollEnd: React.FC<{cx: number; cy: number; r: number; c: string; lit?: number; seed?: string}> = ({cx, cy, r, c, lit = 1, seed = 'r'}) => {
  const id = useUid();
  const L = (x: string) => mix('#090807', x, lit);
  const n = Math.max(5, Math.round(r / 9));
  return (
    <g>
      <defs>
        <radialGradient id={id} cx="0.38" cy="0.32" r="0.8"><stop offset="0" stopColor={L(lt(c, 0.25))} /><stop offset="0.65" stopColor={L(c)} /><stop offset="1" stopColor={L(dk(c, 0.45))} /></radialGradient>
      </defs>
      <ellipse cx={cx + r * 0.08} cy={cy + r * 0.95} rx={r * 0.95} ry={r * 0.16} fill="#000" opacity={0.35 * lit} />
      <circle cx={cx} cy={cy} r={r} fill={`url(#${id})`} />
      {Array.from({length: n}, (_, i) => {
        const rr = r * (0.3 + 0.68 * (i + 0.5) / n), ox = (rnd(seed + 'x' + i) - 0.5) * r * 0.04;
        return <circle key={i} cx={cx + ox} cy={cy + ox * 0.6} r={rr} fill="none" stroke={L(dk(c, 0.5))} strokeOpacity={0.45} strokeWidth={Math.max(1, r * 0.018)} />;
      })}
      <path d={`M${cx - r * 0.98},${cy - r * 0.2} A${r},${r} 0 0 1 ${cx + r * 0.2},${cy - r * 0.98}`} fill="none" stroke={L(lt(c, 0.5))} strokeOpacity={0.5} strokeWidth={r * 0.05} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={r * 0.27} fill={L('#c9a46a')} stroke={L('#8c6a3c')} strokeWidth={r * 0.03} />
      <circle cx={cx} cy={cy} r={r * 0.15} fill={L('#24170e')} />
    </g>
  );
};

/** A roll of cloth seen from the side, lying along x from x0 to x1 at centre height cy, radius r. Its left end faces us a little. */
export const RollSide: React.FC<{x0: number; x1: number; cy: number; r: number; c: string; lit?: number}> = ({x0, x1, cy, r, c, lit = 1}) => {
  const id = useUid();
  const L = (x: string) => mix('#090807', x, lit);
  const e = r * 0.34; // end ellipse half-width
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={L(lt(c, 0.28))} /><stop offset="0.35" stopColor={L(c)} /><stop offset="1" stopColor={L(dk(c, 0.5))} /></linearGradient>
      </defs>
      <ellipse cx={(x0 + x1) / 2} cy={cy + r + 8} rx={(x1 - x0) / 2 + 20} ry={16} fill="#000" opacity={0.3 * lit} />
      <path d={`M${x0},${cy - r} L${x1},${cy - r} A${e},${r} 0 0 1 ${x1},${cy + r} L${x0},${cy + r} Z`} fill={`url(#${id})`} />
      {Array.from({length: Math.floor((x1 - x0) / 14)}, (_, i) => <line key={i} x1={x0 + 10 + i * 14} y1={cy - r + 4} x2={x0 + 10 + i * 14} y2={cy + r - 4} stroke={L(dk(c, 0.3))} strokeOpacity={0.18} strokeWidth={2} />)}
      <line x1={x0} y1={cy - r * 0.62} x2={x1} y2={cy - r * 0.62} stroke={L(lt(c, 0.45))} strokeOpacity={0.35} strokeWidth={r * 0.12} />
      <ellipse cx={x0} cy={cy} rx={e} ry={r} fill={L(dk(c, 0.15))} stroke={L(dk(c, 0.5))} strokeWidth={2} />
      {[0.85, 0.7, 0.55, 0.42].map(k => <ellipse key={k} cx={x0} cy={cy} rx={e * k} ry={r * k} fill="none" stroke={L(dk(c, 0.45))} strokeOpacity={0.5} strokeWidth={1.6} />)}
      <ellipse cx={x0} cy={cy} rx={e * 0.3} ry={r * 0.3} fill={L('#c9a46a')} />
      <ellipse cx={x0} cy={cy} rx={e * 0.17} ry={r * 0.17} fill={L('#24170e')} />
    </g>
  );
};

/** A flat run of cloth (a length drawn off a roll), seen from slightly above. */
export const ClothRun: React.FC<{x0: number; x1: number; y: number; h?: number; c: string; lit?: number; o?: number}> = ({x0, x1, y, h = 46, c, lit = 1, o = 1}) => {
  if (x1 <= x0 + 0.5) return null;
  const L = (x: string) => mix('#090807', x, lit);
  return (
    <g opacity={o}>
      <rect x={x0} y={y + 6} width={x1 - x0} height={h} fill="#000" opacity={0.25} rx={3} />
      <rect x={x0} y={y} width={x1 - x0} height={h} fill={L(c)} rx={2} />
      <rect x={x0} y={y} width={x1 - x0} height={h * 0.32} fill={L(lt(c, 0.18))} rx={2} />
      {Array.from({length: Math.floor((x1 - x0) / 10)}, (_, i) => <line key={i} x1={x0 + 5 + i * 10} y1={y + 2} x2={x0 + 5 + i * 10} y2={y + h - 2} stroke={L(dk(c, 0.35))} strokeOpacity={0.16} strokeWidth={1.5} />)}
      <line x1={x0} y1={y + h} x2={x1} y2={y + h} stroke={L(dk(c, 0.5))} strokeWidth={2} />
    </g>
  );
};

// ---------------------------------------------------------------------------------------- paper tickets
/** A luggage-style paper tag: hole and reinforcing ring on the left, a coloured band, then content (HTML).
    Placed with its top-left at (x, y); rot about the hole. */
export const Tag: React.FC<{x: number; y: number; w: number; h: number; band?: string; rot?: number; o?: number; paper?: string; string?: boolean; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w, h, band, rot = 0, o = 1, paper = PAPER, string = true, children, style}) => {
  const cut = Math.min(h * 0.28, 28);
  const hx = cut + 10, hy = h / 2;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `rotate(${rot}deg)`, transformOrigin: `${hx}px ${hy}px`, ...style}}>
      <svg width={w + 20} height={h + 20} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <path d={`M${cut},6 L${w},6 L${w},${h + 6} L${cut},${h + 6} L6,${h - cut + 6} L6,${cut + 6} Z`} fill="#000" opacity={0.28} transform="translate(4,4)" />
        <path d={`M${cut},0 L${w},0 L${w},${h} L${cut},${h} L0,${h - cut} L0,${cut} Z`} fill={paper} stroke={dk(paper, 0.25)} strokeWidth={2} />
        <path d={`M${cut},0 L${w},0 L${w},${h * 0.12} L${cut},${h * 0.12} Z`} fill="#fff" opacity={0.25} />
        {band ? <rect x={hx + 18} y={0} width={10} height={h} fill={band} /> : null}
        <circle cx={hx} cy={hy} r={13} fill={mix(paper, BRASS, 0.55)} stroke={BRASS_D} strokeWidth={2} />
        <circle cx={hx} cy={hy} r={6.5} fill="#16181d" />
        {string ? <path d={`M${hx},${hy} C${hx - 30},${hy - 10} ${hx - 50},${hy + 20} ${hx - 80},${hy + 6}`} stroke="#e7dcc2" strokeWidth={3} fill="none" strokeLinecap="round" /> : null}
      </svg>
      <div style={{position: 'absolute', left: hx + (band ? 40 : 26), top: 0, right: 10, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', color: INK, fontFamily: FONT}}>{children}</div>
    </div>
  );
};

/** The bolt ticket (Part 3's recurring element): a paper ticket in two equal halves, the picture of a pointer that
    carries one more fact. Front: where / how long. Back: where / its methods. flip runs 0 (front) to 1 (back). */
export const BoltTicket: React.FC<{x: number; y: number; w?: number; h?: number; flip?: number; vals?: [React.ReactNode, React.ReactNode]; backVals?: [React.ReactNode, React.ReactNode]; sizes?: number; lit?: number; o?: number; pin?: boolean; style?: React.CSSProperties}> =
  ({x, y, w = 420, h = 150, flip = 0, vals, backVals, sizes = 0, lit = 1, o = 1, pin = true, style}) => {
    const back = flip > 0.5;
    const sx = Math.abs(Math.cos(flip * Math.PI));
    const paper = mix('#0d0c0a', back ? '#e9dfc6' : PAPER, lit);
    const ink = mix('#0d0c0a', INK, lit);
    const half = (lab: string, v: React.ReactNode, c: string) => (
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, borderTop: `8px solid ${mix('#0d0c0a', c, lit)}`}}>
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: ink, letterSpacing: 0.5}}>{lab}</div>
        {v !== undefined ? <div style={{fontFamily: mono, fontSize: 28, fontWeight: 700, color: mix('#0d0c0a', '#8a5a00', lit)}}>{v}</div> : null}
      </div>
    );
    const labs = back ? ['where', 'its methods'] : ['where', 'how long'];
    const vv = back ? backVals : vals;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, ...style}}>
        <div style={{position: 'absolute', inset: 0, transform: `scaleX(${Math.max(0.02, sx)})`}}>
          <div style={{position: 'absolute', left: 6, top: 8, width: w, height: h, borderRadius: 10, background: '#000', opacity: 0.3}} />
          <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: paper, border: `2px solid ${dk(paper, 0.25)}`, display: 'flex', overflow: 'hidden'}}>
            {half(labs[0], vv?.[0], TICKC)}
            <div style={{width: 0, borderLeft: `3px dashed ${rgba(INK, 0.45 * lit)}`, margin: '14px 0'}} />
            {half(labs[1], vv?.[1], back ? C.violet : STRC)}
          </div>
        </div>
        {pin ? <div style={{position: 'absolute', left: w / 2 - 11, top: -13, width: 22, height: 22, borderRadius: 11, background: `radial-gradient(circle at 35% 35%, #fff3c4, ${BRASS} 45%, ${BRASS_D})`, boxShadow: '0 3px 6px rgba(0,0,0,0.5)'}} /> : null}
        {sizes > 0 ? (
          <div style={{position: 'absolute', left: 0, top: h + 14, width: w, display: 'flex', opacity: sizes}}>
            {['8 bytes', '8 bytes'].map((t, i) => (
              <div key={i} style={{flex: 1, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text, borderTop: `3px solid ${C.dim}`, margin: '0 8px', paddingTop: 6}}>{t}</div>
            ))}
          </div>
        ) : null}
      </div>
    );
  };

// ---------------------------------------------------------------------------------------- the shop
/** A wall of wooden pigeonholes, each holding a roll of cloth end-on with a small ticket. lit 0..1 dims the shop. */
export const PigeonWall: React.FC<{x?: number; y?: number; cols?: number; rows?: number; cw?: number; ch?: number; lit?: number; skip?: (i: number, j: number) => boolean; tix?: number}> =
  ({x = -40, y = 120, cols = 11, rows = 4, cw = 182, ch = 190, lit = 1, skip, tix = 1}) => {
    const L = (c: string) => mix('#070605', c, lit);
    return (
      <g>
        <rect x={x - 24} y={y - 24} width={cols * cw + 48} height={rows * ch + 48} fill={L(WOOD)} />
        {Array.from({length: rows}, (_, j) => Array.from({length: cols}, (_, i) => {
          const cx = x + i * cw, cy = y + j * ch, k = (i * 7 + j * 3) % CLOTH.length;
          return (
            <g key={`${i}-${j}`}>
              <rect x={cx + 8} y={cy + 8} width={cw - 16} height={ch - 16} fill={L(WOOD_DD)} />
              <rect x={cx + 8} y={cy + 8} width={cw - 16} height={22} fill="#000" opacity={0.35} />
              {skip?.(i, j) ? null : <>
                <RollEnd cx={cx + cw / 2} cy={cy + ch / 2 + 8} r={Math.min(cw, ch) / 2 - 22} c={CLOTH[k]} lit={lit} seed={`w${i}${j}`} />
                {tix > 0 ? <g opacity={tix}><rect x={cx + cw / 2 - 26} y={cy + ch / 2 - 6} width={52} height={30} rx={3} fill={L(PAPER)} transform={`rotate(${(rnd('t' + i + j) - 0.5) * 14} ${cx + cw / 2} ${cy + ch / 2 + 8})`} /><circle cx={cx + cw / 2} cy={cy + ch / 2 - 1} r={4} fill={L(BRASS)} /></g> : null}
              </>}
              <rect x={cx + 2} y={cy + ch - 14} width={cw - 4} height={14} fill={L(WOOD_L)} />
              <rect x={cx + 2} y={cy + ch - 2} width={cw - 4} height={4} fill={L(WOOD_D)} />
            </g>
          );
        }))}
        {Array.from({length: cols + 1}, (_, i) => <rect key={i} x={x + i * cw - 8} y={y - 4} width={16} height={rows * ch + 8} fill={L(WOOD_L)} stroke={L(WOOD_D)} strokeWidth={2} />)}
      </g>
    );
  };

/** A wooden counter top seen from the front and a little above: top surface from y to y + depth, apron below. */
export const Counter: React.FC<{x0?: number; x1?: number; y: number; depth?: number; apron?: number; lit?: number}> = ({x0 = -40, x1 = 1960, y, depth = 120, apron = 70, lit = 1}) => {
  const id = useUid();
  const L = (c: string) => mix('#070605', c, lit);
  return (
    <g>
      <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={L('#7a5538')} /><stop offset="1" stopColor={L('#9a6f4a')} /></linearGradient></defs>
      <rect x={x0} y={y} width={x1 - x0} height={depth} fill={`url(#${id})`} />
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M${x0},${y + 12 + i * (depth - 16) / 6} C${x0 + 500},${y + 8 + i * (depth - 16) / 6 + (rnd('g' + i) - 0.5) * 10} ${x1 - 600},${y + 16 + i * (depth - 16) / 6} ${x1},${y + 12 + i * (depth - 16) / 6}`} stroke={L('#5c3d26')} strokeOpacity={0.35} strokeWidth={2} fill="none" />)}
      <rect x={x0} y={y + depth} width={x1 - x0} height={8} fill={L('#c39066')} />
      <rect x={x0} y={y + depth + 8} width={x1 - x0} height={apron} fill={L('#5a3b25')} />
      <rect x={x0} y={y + depth + 8 + apron} width={x1 - x0} height={10} fill="#000" opacity={0.4} />
    </g>
  );
};

/** A brass rule with millimetre marks from 0 to max, laid from x0 to x1 at y. */
export const Rule: React.FC<{x0: number; x1: number; y: number; max?: number; step?: number; label?: number; lit?: number}> = ({x0, x1, y, max = 2000, step = 100, label = 500, lit = 1}) => {
  const L = (c: string) => mix('#070605', c, lit);
  const sx = (v: number) => x0 + (v / max) * (x1 - x0);
  return (
    <g>
      <rect x={x0 - 14} y={y} width={x1 - x0 + 28} height={44} rx={4} fill={L(BRASS)} stroke={L(BRASS_D)} strokeWidth={2} />
      <rect x={x0 - 14} y={y} width={x1 - x0 + 28} height={8} rx={4} fill="#fff" opacity={0.25} />
      {Array.from({length: max / step + 1}, (_, i) => { const v = i * step, big = v % label === 0; return <g key={i}><line x1={sx(v)} y1={y} x2={sx(v)} y2={y + (big ? 22 : 12)} stroke={L('#4a3612')} strokeWidth={big ? 3 : 2} />{big ? <text x={sx(v)} y={y + 40} fill={L('#4a3612')} fontFamily={mono} fontSize={16} fontWeight={700} textAnchor="middle">{v}</text> : null}</g>; })}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- the ampersand key (S0001)
/** A big ampersand drawn like a cut brass key-blank: face, bevel and a moving sheen. turn is a 0..1 turn about its vertical axis. */
export const Amp: React.FC<{x: number; y: number; s: number; turn?: number; sheen?: number; glow?: number}> = ({x, y, s, turn = 0, sheen = -1, glow = 0}) => {
  const sc = Math.cos(turn * Math.PI * 2);
  const face = sc >= 0 ? C.teal : dk(C.teal, 0.25);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: s * 0.62, height: s * 1.2, transform: `scaleX(${Math.max(0.06, Math.abs(sc))})`, transformOrigin: '50% 50%'}}>
      <div style={{position: 'absolute', inset: -s * 0.3, borderRadius: '50%', background: `radial-gradient(closest-side, ${rgba(C.gold, 0.4 * glow)}, transparent)`}} />
      <div style={{position: 'absolute', left: 0, top: 0, fontFamily: mono, fontWeight: 700, fontSize: s, lineHeight: `${s * 1.2}px`, color: dk(face, 0.55), transform: `translate(${s * 0.03}px, ${s * 0.03}px)`}}>&amp;</div>
      <div style={{position: 'absolute', left: 0, top: 0, fontFamily: mono, fontWeight: 700, fontSize: s, lineHeight: `${s * 1.2}px`, backgroundImage: `linear-gradient(115deg, ${face} ${(sheen - 0.12) * 100}%, #f6fffd ${sheen * 100}%, ${face} ${(sheen + 0.12) * 100}%)`, backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent'}}>&amp;</div>
    </div>
  );
};
