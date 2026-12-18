// Part 8's world: a monastery through one night. Cells along the cloister are memory addresses; the slate on each
// cell door is the 32-bit atomic; a candle in a cell is a thread (lit: running, out: asleep). The inner office is the
// kernel, and the waking roll on its desk lists who sleeps at which cell. The gatehouse is the system's libraries.
// Plus the C card (a C name with its system tab) and the small badges.
import React, {useId} from 'react';
import rough from 'roughjs';
import {C, FONT, MONO, HAND, rgba, useS, rnd} from './kit';
import {monoStack} from './palette';
import {TH} from './series';

export {C, FONT, MONO, HAND, rgba, monoStack, TH, useS, rnd};
export type K = string | number;
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const cl01 = (v: number) => Math.max(0, Math.min(1, v));
export const seg = (p: number, a: number, b: number) => cl01((p - a) / (b - a));
export const sm = (t: number) => { const u = cl01(t); return u * u * (3 - 2 * u); };
/** A unique, url-safe id for SVG defs (clips, gradients) inside one scene. */
export const useUid = (p: string) => p + useId().replace(/[^a-zA-Z0-9]/g, '');

/** The monastery's palette (OUTLINE.md, palette and roles). */
export const M = {stone: '#2b2d35', mortar: '#3e414b', stoneL: '#363944', slate: '#4a5560', slateD: '#36404a', chalk: '#ece6d6', flame: '#f6d28b', halo: '#ffb45e',
  vellum: '#d9c9a3', vellumD: '#c3b088', ink: '#2b2118', oak: '#5a4632', oakD: '#3e3022', oakL: '#71593f', iron: '#23252b', night: '#11131a', brass: '#c9a24a', brassD: '#8a6a22'};
/** System tabs. */
export const SYS = {linux: {c: '#7fbf7f', t: 'Linux'}, mac: {c: '#c9c9d6', t: 'macOS'}, win: {c: '#6fa8dc', t: 'Windows'}} as const;
export type Sys = keyof typeof SYS;
/** Priority (S0405 only). */
export const PRI = {high: '#ffcf6b', low: '#7d8799'};
export const MEAS = 'measured on one ARM64 laptop';

// ------------------------------------------------------------------ SVG and HTML basics
export const Sv: React.FC<{children?: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}>{children}</svg>
);
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; a?: 'start' | 'middle' | 'end'; f?: string; i?: boolean; o?: number; ls?: number; rot?: number; children?: React.ReactNode}> =
  ({x, y, s = 30, c = C.text, w = 600, a = 'middle', f = FONT, i, o = 1, ls, rot, children}) => (
    <text x={x} y={y} fontFamily={f} fontSize={s} fontWeight={w} fill={c} textAnchor={a} fontStyle={i ? 'italic' : undefined} opacity={o} letterSpacing={ls} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined} style={{whiteSpace: 'pre'}}>{children}</text>
  );
export const Draw: React.FC<{d: string; p: number; c: string; w?: number; o?: number; dash?: string}> = ({d, p, c, w = 5, o = 1, dash}) =>
  p <= 0 ? null : <path d={d} pathLength={1000} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} strokeDasharray={dash ?? '1000 1000'} strokeDashoffset={dash ? 0 : 1000 * (1 - Math.min(1, p))} />;
export const Lbl: React.FC<{x: number; y: number; w?: number; s?: number; c?: string; wt?: number; o?: number; center?: boolean; right?: boolean; mono?: boolean; hand?: boolean; i?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, s = 30, c = C.text, wt = 600, o = 1, center, right, mono, hand, i, style, children}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: mono ? monoStack(MONO) : hand ? HAND : FONT, fontSize: s, fontWeight: wt, color: c, opacity: o, lineHeight: 1.25,
      textAlign: center ? 'center' : right ? 'right' : undefined, fontStyle: i ? 'italic' : undefined, ...style}}>{children}</div>
  );

// ------------------------------------------------------------------ the night and the stone
/** The night: deep blue-black, a faint moonlit wash from the top right. */
export const Night: React.FC<{o?: number; moon?: [number, number]}> = ({o = 1, moon = [78, 8]}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o, background: M.night, overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(1300px 900px at ${moon[0]}% ${moon[1]}%, rgba(150,170,220,0.12), transparent 70%)`}} />
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.55) 100%)'}} />
  </div>
);
/** An ashlar wall: courses of stone blocks with mortar, seeded, lit from above. Use inside an <svg>. */
export const StoneWall: React.FC<{x: number; y: number; w: number; h: number; seed?: string; row?: number; o?: number; tint?: string}> = ({x, y, w, h, seed = 'w', row = 46, o = 1, tint = M.stone}) => {
  const id = useUid('sw');
  const blocks: React.ReactNode[] = [];
  for (let r = 0, yy = y; yy < y + h; r++, yy += row) {
    let xx = x - rnd(seed + 'o' + r) * 80;
    for (let k = 0; xx < x + w; k++) {
      const bw = 90 + rnd(seed + r + 'b' + k) * 110, l = (rnd(seed + r + 'l' + k) - 0.5) * 0.09;
      blocks.push(<rect key={r + '-' + k} x={xx + 2} y={yy + 2} width={bw - 4} height={row - 4} rx={3} fill={tint} style={{filter: `brightness(${1 + l})`}} />);
      xx += bw;
    }
  }
  return <g opacity={o}>
    <defs><clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath>
      <linearGradient id={id + 'g'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.35" /></linearGradient></defs>
    <g clipPath={`url(#${id})`}><rect x={x} y={y} width={w} height={h} fill={M.mortar} />{blocks}<rect x={x} y={y} width={w} height={h} fill={`url(#${id}g)`} /></g>
  </g>;
};

// ------------------------------------------------------------------ the candle
/** A candle in SVG: base at (x, y), wax of height h. lit 0..1 (0: out, a thin smoke wisp instead). f drives the flicker. */
export const Candle: React.FC<{x: number; y: number; h?: number; w?: number; wax?: string; lit?: number; f?: number; seed?: number; flame?: string; halo?: number; smoke?: number}> =
  ({x, y, h = 90, w = 30, wax = TH.main, lit = 1, f = 0, seed = 0, flame = M.flame, halo = 1, smoke = 0}) => {
    const id = useUid('cd');
    const fl = 1 + 0.06 * Math.sin(f * 0.9 + seed * 2.1) + 0.04 * Math.sin(f * 2.3 + seed);
    const sway = 2.2 * Math.sin(f * 0.6 + seed * 1.3);
    const top = y - h, fh = 34 * lit * fl, fw = 11 * Math.max(0.3, lit);
    return <g>
      <defs>
        <radialGradient id={id + 'h'}><stop offset="0" stopColor={M.halo} stopOpacity="0.55" /><stop offset="0.35" stopColor={M.halo} stopOpacity="0.18" /><stop offset="1" stopColor={M.halo} stopOpacity="0" /></radialGradient>
        <linearGradient id={id + 'w'} x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity="0.28" /><stop offset="0.35" stopColor="#fff" stopOpacity="0.18" /><stop offset="1" stopColor="#000" stopOpacity="0.4" /></linearGradient>
        <radialGradient id={id + 'f'} cx="0.5" cy="0.75" r="0.7"><stop offset="0" stopColor="#fffbe8" /><stop offset="0.45" stopColor={flame} /><stop offset="1" stopColor="#e07a2e" /></radialGradient>
      </defs>
      {lit > 0 && halo > 0 ? <circle cx={x} cy={top - 16} r={150 * lit * halo} fill={`url(#${id}h)`} /> : null}
      <ellipse cx={x} cy={y + 2} rx={w * 0.95} ry={6} fill="rgba(0,0,0,0.45)" />
      <rect x={x - w / 2} y={top} width={w} height={h} rx={4} fill={wax} />
      <rect x={x - w / 2} y={top} width={w} height={h} rx={4} fill={`url(#${id}w)`} />
      <ellipse cx={x} cy={top + 1} rx={w / 2} ry={4} fill={wax} stroke="rgba(0,0,0,0.18)" />
      <path d={`M${x - w / 2 + 3},${top + 2} q 3,10 0,18`} stroke={wax} strokeWidth={4} fill="none" strokeLinecap="round" style={{filter: 'brightness(0.92)'}} />
      <line x1={x} y1={top} x2={x + sway * 0.2} y2={top - 9} stroke="#2a2420" strokeWidth={2.5} strokeLinecap="round" />
      {lit > 0 ? <path d={`M${x - fw},${top - 8} C ${x - fw},${top - 8 - fh * 0.45} ${x + sway - 2},${top - 8 - fh * 0.75} ${x + sway},${top - 8 - fh} C ${x + sway + 2},${top - 8 - fh * 0.75} ${x + fw},${top - 8 - fh * 0.45} ${x + fw},${top - 8} A ${fw} ${fw * 0.9} 0 0 1 ${x - fw},${top - 8} Z`} fill={`url(#${id}f)`} opacity={Math.min(1, lit * 1.5)} /> : null}
      {smoke > 0 ? <path d={`M${x},${top - 10} c -8,-14 10,-22 2,-38 c -6,-12 8,-20 4,-34`} stroke={rgba('#c8ccd6', 0.5 * smoke)} strokeWidth={3} fill="none" strokeLinecap="round" /> : null}
    </g>;
  };

// ------------------------------------------------------------------ the slate
/** A slate in a wooden frame, hung on a cord from a nail; chalked with `t` (Kalam, chalk white). ring 0..1 draws a chalk ring round it. */
export const Slate: React.FC<{x: number; y: number; w?: number; h?: number; t?: React.ReactNode; s?: number; ring?: number; cord?: boolean; o?: number; tc?: string; wipe?: number}> = ({x, y, w = 110, h = 80, t, s = 52, ring = 0, cord = true, o = 1, tc = M.chalk, wipe = 0}) => (
  <g opacity={o}>
    {cord ? <><path d={`M${x + w * 0.2},${y + 2} L${x + w / 2},${y - 22} L${x + w * 0.8},${y + 2}`} stroke="#8b7a5c" strokeWidth={2.5} fill="none" /><circle cx={x + w / 2} cy={y - 23} r={4} fill="#9aa0aa" /></> : null}
    <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} rx={6} fill={M.oak} stroke={M.oakD} strokeWidth={2} />
    <rect x={x} y={y} width={w} height={h} rx={3} fill={M.slate} />
    <rect x={x} y={y} width={w} height={h} rx={3} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={2} />
    <path d={`M${x + 8},${y + h * 0.7} q ${w * 0.3},-6 ${w * 0.55},2`} stroke="rgba(236,230,214,0.08)" strokeWidth={10} fill="none" />
    {t !== undefined ? <text x={x + w / 2} y={y + h / 2 + s * 0.34} fontFamily={HAND} fontSize={s} fontWeight={700} fill={tc} textAnchor="middle" opacity={1 - wipe}>{t}</text> : null}
    {ring > 0 ? <ellipse cx={x + w / 2} cy={y + h / 2} rx={w * 0.78} ry={h * 0.85} fill="none" stroke={C.gold} strokeWidth={5} pathLength={1000} strokeDasharray="1000 1000" strokeDashoffset={1000 * (1 - ring)} strokeLinecap="round" /> : null}
  </g>
);

// ------------------------------------------------------------------ the cell
/** One cell on the cloister: a stone arch with its dark interior, the oak door swung open flat against the wall on the
    left with the slate hanging on it, the cell number on a plaque over the arch, and a candle inside (or none).
    (x, y) is the top left of the arch opening; the door leaf sits to its left. */
export const Cell: React.FC<{x: number; y: number; w?: number; h?: number; n: number | string; slate?: React.ReactNode; slateS?: number; ring?: number;
  candle?: {lit: number; wax?: string; h?: number; smoke?: number; flame?: string} | null; f?: number; seed?: number; dark?: number; door?: boolean; slateWipe?: number; plaque?: boolean; glow?: number; children?: React.ReactNode}> =
  ({x, y, w = 170, h = 270, n, slate, slateS = 50, ring = 0, candle, f = 0, seed = 0, dark = 0, door = true, slateWipe = 0, plaque = true, glow: glow0 = 0, children}) => {
    const id = useUid('cl');
    const r = w / 2, dw = w * 0.62;
    const arch = `M${x},${y + h} L${x},${y + r} A ${r} ${r} 0 0 1 ${x + w},${y + r} L${x + w},${y + h} Z`;
    const glow = candle ? candle.lit : glow0;
    return <g>
      <defs>
        <radialGradient id={id + 'i'} cx="0.5" cy="0.78" r="0.75"><stop offset="0" stopColor={M.halo} stopOpacity={0.42 * glow} /><stop offset="0.6" stopColor="#3a2a1c" stopOpacity={0.35 * glow} /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
        <clipPath id={id + 'c'}><path d={arch} /></clipPath>
      </defs>
      {/* the arch's dressed stones */}
      <path d={`M${x - 16},${y + h} L${x - 16},${y + r} A ${r + 16} ${r + 16} 0 0 1 ${x + w + 16},${y + r} L${x + w + 16},${y + h} Z`} fill={M.stoneL} stroke={M.mortar} strokeWidth={2} />
      {Array.from({length: 9}, (_, k) => { const a = Math.PI * (k / 8); return <line key={k} x1={x + r - Math.cos(a) * r} y1={y + r - Math.sin(a) * r} x2={x + r - Math.cos(a) * (r + 16)} y2={y + r - Math.sin(a) * (r + 16)} stroke={M.mortar} strokeWidth={2} />; })}
      <path d={arch} fill="#0b0c10" />
      <g clipPath={`url(#${id}c)`}>
        <rect x={x} y={y} width={w} height={h} fill={`url(#${id}i)`} />
        <rect x={x} y={y + h - 26} width={w} height={26} fill="#15161b" />
        {candle ? <Candle x={x + w / 2} y={y + h - 12} h={candle.h ?? 92} wax={candle.wax ?? TH.main} lit={candle.lit} f={f} seed={seed} smoke={candle.smoke ?? 0} flame={candle.flame} halo={0.75} /> : null}
        {children}
        <rect x={x} y={y} width={w} height={h} fill="#000" opacity={dark} />
      </g>
      {plaque ? <><rect x={x + r - 30} y={y - 58} width={60} height={34} rx={5} fill={M.oakD} stroke={M.brassD} strokeWidth={2} />
        <text x={x + r} y={y - 32} fontFamily={FONT} fontSize={26} fontWeight={800} fill={M.brass} textAnchor="middle">{n}</text></> : null}
      {door ? <g>
        <rect x={x - 22 - dw} y={y + 24} width={dw} height={h - 24} rx={8} fill={M.oak} stroke={M.oakD} strokeWidth={3} />
        {[0.25, 0.5, 0.75].map(k => <line key={k} x1={x - 22 - dw + dw * k} y1={y + 30} x2={x - 22 - dw + dw * k} y2={y + h - 4} stroke={M.oakD} strokeWidth={2} />)}
        {[0.22, 0.8].map(k => <rect key={k} x={x - 22 - dw} y={y + 24 + (h - 24) * k} width={dw} height={10} fill={M.iron} />)}
        {slate !== undefined ? <Slate x={x - 22 - dw + 8} y={y + 92} w={dw - 16} h={dw * 0.66} t={slate} s={slateS} ring={ring} wipe={slateWipe} /> : null}
      </g> : null}
    </g>;
  };

// ------------------------------------------------------------------ the waking roll
export type RollCard = {row: number; t: string; c?: string; p?: number; strike?: number; dx?: number; dy?: number; o?: number};
/** The kernel's ledger: a vellum sheet between two wooden rods, one ruled row per cell number. Cards are written onto a
    row (p 0..1) and struck through (strike 0..1). No hand is drawn: rows fill and are struck by themselves. */
export const Roll: React.FC<{x: number; y: number; w?: number; rows: (number | string)[]; rowH?: number; cards?: RollCard[]; title?: string; hl?: number[]; o?: number; note?: {row: number; t: string; p: number}}> =
  ({x, y, w = 520, rows, rowH = 62, cards = [], title = 'the waking roll', hl = [], o = 1, note}) => {
    const id = useUid('rl');
    const h = 70 + rows.length * rowH + 20;
    return <g opacity={o}>
      <defs><linearGradient id={id} x1="0" x2="1"><stop offset="0" stopColor={M.vellumD} /><stop offset="0.12" stopColor={M.vellum} /><stop offset="0.88" stopColor={M.vellum} /><stop offset="1" stopColor={M.vellumD} /></linearGradient></defs>
      <rect x={x + 8} y={y + 14} width={w} height={h} fill="rgba(0,0,0,0.45)" rx={6} />
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} rx={4} />
      {[y - 6, y + h - 6].map((ry, k) => <g key={k}><rect x={x - 16} y={ry} width={w + 32} height={16} rx={8} fill={M.oak} stroke={M.oakD} strokeWidth={2} /><circle cx={x - 16} cy={ry + 8} r={10} fill={M.oakL} /><circle cx={x + w + 16} cy={ry + 8} r={10} fill={M.oakL} /></g>)}
      <text x={x + w / 2} y={y + 48} fontFamily={HAND} fontSize={32} fontWeight={700} fill={M.ink} textAnchor="middle">{title}</text>
      {rows.map((r, i) => {
        const ry = y + 70 + i * rowH;
        return <g key={i}>
          {hl.includes(i) ? <rect x={x + 6} y={ry + 2} width={w - 12} height={rowH - 4} fill={rgba(C.gold, 0.28)} rx={4} /> : null}
          <line x1={x + 18} y1={ry + rowH} x2={x + w - 18} y2={ry + rowH} stroke={rgba(M.ink, 0.35)} strokeWidth={1.5} />
          <text x={x + 24} y={ry + rowH * 0.66} fontFamily={HAND} fontSize={28} fontWeight={700} fill={M.ink}>{typeof r === 'number' ? `cell ${r}` : r}</text>
        </g>;
      })}
      {cards.map((c, i) => {
        const p = c.p ?? 1; if (p <= 0) return null;
        const ry = y + 70 + c.row * rowH, cx = x + 150 + (c.dx ?? 0), cy = ry + 8 + (c.dy ?? 0), cw = Math.max(120, c.t.length * 15 + 30);
        return <g key={i} opacity={Math.min(1, p * 1.6) * (c.o ?? 1)} transform={`translate(${(1 - p) * 30},0)`}>
          <rect x={cx} y={cy} width={cw} height={rowH - 16} rx={6} fill="#f6efd9" stroke={c.c ?? M.ink} strokeWidth={3} />
          <rect x={cx} y={cy} width={10} height={rowH - 16} rx={3} fill={c.c ?? TH.main} stroke={rgba(M.ink, 0.5)} strokeWidth={1} />
          <text x={cx + 22} y={cy + (rowH - 16) * 0.7} fontFamily={HAND} fontSize={26} fontWeight={700} fill={M.ink}>{c.t}</text>
          {(c.strike ?? 0) > 0 ? <line x1={cx - 6} y1={cy + (rowH - 16) / 2} x2={cx - 6 + (cw + 12) * (c.strike ?? 0)} y2={cy + (rowH - 16) / 2 - 4} stroke="#8a2c1c" strokeWidth={5} strokeLinecap="round" /> : null}
        </g>;
      })}
      {note && note.p > 0 ? <text x={x + w - 24} y={y + 70 + note.row * rowH + rowH * 0.66} fontFamily={HAND} fontSize={26} fontWeight={700} fill="#6d5130" textAnchor="end" opacity={note.p}>{note.t}</text> : null}
    </g>;
  };
/** The inner office's desk, seen from the front, with the roll's sheet lying on it (draw the Roll above it). */
export const Desk: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 640}) => (
  <g>
    <rect x={x} y={y} width={w} height={34} rx={6} fill={M.oakL} stroke={M.oakD} strokeWidth={3} />
    <rect x={x + 20} y={y + 34} width={w - 40} height={60} fill={M.oak} stroke={M.oakD} strokeWidth={3} />
    {[x + 40, x + w - 70].map((lx, k) => <rect key={k} x={lx} y={y + 94} width={30} height={110} fill={M.oakD} />)}
  </g>
);

// ------------------------------------------------------------------ the gatehouse
/** The gatehouse at the outer wall: a stone tower with a barred window (`win`) beside its oak door. (x, y) top left. */
export const Gatehouse: React.FC<{x: number; y: number; w?: number; h?: number; seed?: string; open?: number; lightWin?: number}> = ({x, y, w = 620, h = 620, seed = 'g', open = 0, lightWin = 0.6}) => {
  const dx = x + w * 0.52, dw = w * 0.34, dy = y + h * 0.34, dh = h * 0.66, wx = x + w * 0.08, wy = y + h * 0.4, ww = w * 0.3, wh = h * 0.24;
  return <g>
    <StoneWall x={x} y={y} w={w} h={h} seed={seed} />
    <path d={`M${x - 20},${y} L${x + w + 20},${y} L${x + w + 20},${y + 26} L${x - 20},${y + 26} Z`} fill={M.stoneL} />
    {Array.from({length: 7}, (_, k) => <rect key={k} x={x - 20 + k * ((w + 40) / 7)} y={y - 40} width={(w + 40) / 14} height={42} fill={M.stoneL} />)}
    {/* the door */}
    <path d={`M${dx},${dy + dh} L${dx},${dy + dw / 2} A ${dw / 2} ${dw / 2} 0 0 1 ${dx + dw},${dy + dw / 2} L${dx + dw},${dy + dh} Z`} fill="#0b0c10" stroke={M.stoneL} strokeWidth={14} />
    <g transform={`translate(${dx},0) scale(${1 - 0.85 * open},1) translate(${-dx},0)`}>
      <path d={`M${dx},${dy + dh} L${dx},${dy + dw / 2} A ${dw / 2} ${dw / 2} 0 0 1 ${dx + dw},${dy + dw / 2} L${dx + dw},${dy + dh} Z`} fill={M.oak} stroke={M.oakD} strokeWidth={3} />
      {[0.25, 0.5, 0.75].map(k => <line key={k} x1={dx + dw * k} y1={dy + 10} x2={dx + dw * k} y2={dy + dh} stroke={M.oakD} strokeWidth={2.5} />)}
      {[0.35, 0.8].map(k => <rect key={k} x={dx} y={dy + dh * k} width={dw} height={12} fill={M.iron} />)}
      <circle cx={dx + dw * 0.82} cy={dy + dh * 0.6} r={8} fill={M.brass} />
    </g>
    {/* the window */}
    <rect x={wx - 10} y={wy - 10} width={ww + 20} height={wh + 20} fill={M.stoneL} />
    <rect x={wx} y={wy} width={ww} height={wh} fill={rgba(M.halo, 0.25 + 0.5 * lightWin)} />
    <rect x={wx} y={wy} width={ww} height={wh} fill="none" stroke={M.iron} strokeWidth={4} />
    {[0.25, 0.5, 0.75].map(k => <line key={k} x1={wx + ww * k} y1={wy} x2={wx + ww * k} y2={wy + wh} stroke={M.iron} strokeWidth={5} />)}
    <rect x={wx - 16} y={wy + wh} width={ww + 32} height={16} fill={M.oakL} stroke={M.oakD} strokeWidth={2} />
  </g>;
};

// ------------------------------------------------------------------ a slip of paper
/** A request slip with a few lines of text (mono), slightly rotated. */
export const Slip: React.FC<{x: number; y: number; w?: number; lines: string[]; s?: number; rot?: number; o?: number; tick?: number; mark?: string; markC?: string}> = ({x, y, w = 340, lines, s = 26, rot = 0, o = 1, tick = 0, mark, markC = C.red}) => {
  const h = 26 + lines.length * s * 1.35;
  return <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    <rect x={4} y={6} width={w} height={h} rx={4} fill="rgba(0,0,0,0.4)" />
    <rect width={w} height={h} rx={4} fill="#efe6cf" stroke="#b9a77d" strokeWidth={2} />
    {lines.map((l, i) => <text key={i} x={16} y={16 + (i + 0.8) * s * 1.35} fontFamily={MONO} fontSize={s} fontWeight={600} fill={M.ink}>{l}</text>)}
    {tick > 0 ? <path d={`M${w - 48},${h / 2} l 12,14 l 24,-28`} stroke={C.green} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={100} strokeDasharray="100 100" strokeDashoffset={100 * (1 - tick)} /> : null}
    {mark ? <text x={w - 14} y={h - 12} fontFamily={HAND} fontSize={26} fontWeight={700} fill={markC} textAnchor="end">{mark}</text> : null}
  </g>;
};

// ------------------------------------------------------------------ cards and badges (HTML)
/** A system tab: Linux, macOS or Windows, in its colour. */
export const SysTab: React.FC<{sys: Sys; s?: number; style?: React.CSSProperties}> = ({sys, s = 24, style}) => (
  <span style={{display: 'inline-block', fontFamily: FONT, fontSize: s, fontWeight: 800, color: C.bg, background: SYS[sys].c, borderRadius: 6, padding: `1px ${s * 0.45}px`, lineHeight: 1.3, whiteSpace: 'nowrap', ...style}}>{SYS[sys].t}</span>
);
/** The cream "this laptop" badge for measured cards. */
export const Laptop: React.FC<{s?: number; style?: React.CSSProperties}> = ({s = 24, style}) => (
  <span style={{display: 'inline-block', fontFamily: FONT, fontSize: s, fontWeight: 800, color: C.bg, background: C.text, borderRadius: 999, padding: `1px ${s * 0.6}px`, lineHeight: 1.3, whiteSpace: 'nowrap', ...style}}>this laptop</span>
);
/** The C card: a C function or type name in mono on a dark panel, with its system tab. */
export const CCard: React.FC<{name: string; sys?: Sys; note?: string; s?: number; o?: number; dim?: boolean; style?: React.CSSProperties}> = ({name, sys, note, s = 28, o = 1, dim, style}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, padding: `8px 16px 8px 14px`, borderRadius: 10, background: '#101318', border: `2px solid ${rgba(sys ? SYS[sys].c : C.slate, 0.45)}`,
    borderLeft: `6px solid ${sys ? SYS[sys].c : C.slate}`, boxShadow: '0 10px 26px rgba(0,0,0,0.45)', opacity: o * (dim ? 0.5 : 1), whiteSpace: 'nowrap', ...style}}>
    <span style={{fontFamily: monoStack(MONO), fontSize: s, fontWeight: 600, color: C.text}}>{name}</span>
    {note ? <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, fontStyle: 'italic', color: C.dim}}>{note}</span> : null}
  </div>
);
/** A column of C cards that appear one by one from cue `at`. */
export const CCards: React.FC<{x: number; y: number; names: (string | [string, string])[]; sys?: Sys; at: K; d?: number; step?: number; gap?: number; s?: number; out?: K}> = ({x, y, names, sys, at, d = 0, step = 4, gap = 60, s = 28, out}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const o = out === undefined ? 1 : 1 - S.lin(out, 10);
  return <>{names.map((n, i) => {
    const p = S.ease(at, 14, d + i * step); if (p <= 0) return null;
    const [name, note] = typeof n === 'string' ? [n, undefined] : n;
    return <div key={i} style={{position: 'absolute', left: x + (1 - p) * -30, top: y + i * gap, opacity: p * o}}><CCard name={name} sys={sys} note={note} s={s} /></div>;
  })}</>;
};
/** A small italic provenance line: "compiled for Linux x86-64, not run", "Windows: not run here". */
export const Prov: React.FC<{x: number; y: number; t: string; c?: string; o?: number; right?: boolean; w?: number}> = ({x, y, t, c = C.dim, o = 1, right, w}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: right ? 'right' : undefined, fontFamily: FONT, fontSize: 24, fontWeight: 600, fontStyle: 'italic', color: c, opacity: o, whiteSpace: 'nowrap'}}>{t}</div>
);

// ------------------------------------------------------------------ Rough.js
export const gen = rough.generator();
type Drawable = ReturnType<typeof gen.rectangle>;
/** Draws a Rough.js shape; t 0..1 draws the outline on, ft the fill. */
export const RP: React.FC<{d: Drawable; t?: number; ft?: number; o?: number}> = ({d, t = 1, ft = t, o = 1}) => {
  const paths = gen.toPaths(d);
  return <g opacity={o}>{paths.map((p, i) => {
    const outline = i === paths.length - 1 && p.stroke === d.options.stroke; const u = outline ? t : ft;
    return <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill && p.fill !== 'none' ? p.fill : 'none'} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - u} strokeLinecap="round" opacity={u > 0 ? 1 : 0} />;
  })}</g>;
};
