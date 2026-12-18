// Your Word for It's world: a power substation behind its fence. Drawings only; each takes its state as props computed
// from the frame. The fence and its gate (gateposts = an unsafe block's braces) and the permit card recur.
import React from 'react';
import {C, FONT, MONO, rgba, rnd} from './kit';
import {R, monoStack} from './palette';
import {paintRust} from './rustkit';

export const mono = monoStack(MONO);
export const AMBER = '#b8904f';      // the unsafe yard: the kit's gold at about 60 %
export const AMBER_L = '#ffd08a';
export const CREAM = '#efe4c6', CREAM_D = '#d6c7a2', STRIPE = '#c8463d', INK = '#2c2722', INK2 = '#6d6252';
export const STEEL = '#8c96a5', STEEL_D = '#4c5461', STEEL_L = '#c9d0da', GROUND = '#1d1f24', BRASS = '#d4a64a';
export const SAFE = C.blue;          // safe code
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
/** An id for gradients and patterns that stays unique when several frames share a page. */
export const useUid = () => 'u' + React.useId().replace(/[^a-z0-9]/gi, '');
/** Damped swing: starts at amp, rings down. t in frames. */
export const swing = (t: number, amp: number, per = 26, decay = 30) => t < 0 ? amp : amp * Math.cos((2 * Math.PI * t) / per) * Math.exp(-t / decay);

/** Text in SVG. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; i?: boolean; ls?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, i, ls, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} fontStyle={i ? 'italic' : undefined} letterSpacing={ls} style={{whiteSpace: 'pre'}}>{children}</text>
);
/** A loose line of painted Rust (HTML). */
export const Ln: React.FC<{x: number; y: number; t: string; s?: number; o?: number; center?: boolean; w?: number; bg?: boolean; style?: React.CSSProperties}> = ({x, y, t, s = 30, o = 1, center, w = 500, bg, style}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: center ? 'translateX(-50%)' : undefined, opacity: o, fontFamily: mono, fontSize: s, fontWeight: w, lineHeight: 1.3, whiteSpace: 'pre', color: R.ident, ...(bg ? {background: R.code, border: `2px solid ${C.line}`, borderRadius: 12, padding: '6px 18px'} : {}), ...style}}>{paintRust(t)}</div>
);

// ---------------------------------------------------------------------------------------------- the fence and its gate
export type Gate = {cx: number; w: number; open?: number; solid?: number; posts?: [string, string]; plate?: number; plateY?: number; plateS?: number};
/** A chain-link fence from x0 to x1, standing on `ground`, `h` tall, with barbed wire on top and (optionally) one narrow gate.
    open: 0 shut, 1 swung fully back. solid: the gate's opening drawn as plain fence. posts: text painted on two plates on the gateposts. */
export const Fence: React.FC<{x0: number; x1: number; ground: number; h: number; gate?: Gate; draw?: number; o?: number; mesh?: number; tint?: string; barbed?: boolean; step?: number; cell?: number}> = ({x0, x1, ground, h, gate, draw = 1, o = 1, mesh = 0.5, tint = STEEL, barbed = true, step = 230, cell = 22}) => {
  const id = useUid();
  const top = ground - h, xe = lerp(x0, x1, cl01(draw));
  if (draw <= 0) return null;
  const gl = gate ? gate.cx - gate.w / 2 : NEVER, gr = gate ? gate.cx + gate.w / 2 : NEVER;
  const posts: number[] = [];
  for (let x = x0; x <= x1 + 1; x += step) if (!gate || x < gl - 60 || x > gr + 60) posts.push(x);
  if (gate) posts.push(gl, gr);
  posts.sort((a, b) => a - b);
  const pw = Math.max(10, h * 0.035), gpw = pw * 1.7;
  const panel = (a: number, b: number, k: string) => b > a ? <rect key={k} x={a} y={top + 6} width={b - a} height={h - 6} fill={`url(#${id}m)`} opacity={mesh} /> : null;
  const op = gate?.open ?? 0, sol = gate?.solid ?? 0;
  const ang = op * 1.35; // radians the leaves have swung
  const leaf = (hx: number, dir: 1 | -1, k: string) => {
    const lw = gate!.w / 2 - 4, fx = hx + dir * lw * Math.cos(ang), dy = Math.sin(ang) * h * 0.09;
    const pts = `${hx},${top + 14} ${fx},${top + 14 + dy} ${fx},${ground - 6 - dy} ${hx},${ground - 6}`;
    return <g key={k}><polygon points={pts} fill={`url(#${id}m)`} opacity={mesh * 1.2} /><polygon points={pts} fill="none" stroke={tint} strokeWidth={pw * 0.55} strokeLinejoin="round" />
      <line x1={hx} y1={(top + ground) / 2} x2={fx} y2={(top + ground) / 2} stroke={tint} strokeWidth={pw * 0.4} /></g>;
  };
  return (
    <g opacity={o}>
      <defs>
        <pattern id={id + 'm'} width={cell} height={cell} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width={cell} height={cell} fill="none" stroke={lt(tint, 0.15)} strokeWidth={2.2} />
        </pattern>
        <linearGradient id={id + 'p'} x1="0" x2="1"><stop offset="0" stopColor={dk(tint, 0.35)} /><stop offset="0.45" stopColor={lt(tint, 0.35)} /><stop offset="1" stopColor={dk(tint, 0.45)} /></linearGradient>
        <clipPath id={id + 'c'}><rect x={x0 - 40} y={top - h} width={xe - x0 + 80} height={h * 2 + 40} /></clipPath>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        {gate ? <>{panel(x0, gl, 'a')}{panel(gr, x1, 'b')}{sol > 0 ? <rect x={gl} y={top + 6} width={gate.w} height={h - 6} fill={`url(#${id}m)`} opacity={mesh * sol} /> : null}</> : panel(x0, x1, 'a')}
        {/* bottom tension wire and top rail */}
        <line x1={x0} y1={ground - 4} x2={x1} y2={ground - 4} stroke={dk(tint, 0.2)} strokeWidth={3} />
        <line x1={x0} y1={top + 4} x2={gate ? gl : x1} y2={top + 4} stroke={`url(#${id}p)`} strokeWidth={pw * 0.8} />
        {gate ? <line x1={gr} y1={top + 4} x2={x1} y2={top + 4} stroke={tint} strokeWidth={pw * 0.8} /> : null}
        {barbed ? posts.map((x, i) => <path key={'a' + i} d={`M${x},${top} l${-h * 0.09},${-h * 0.1}`} stroke={tint} strokeWidth={pw * 0.5} strokeLinecap="round" />) : null}
        {barbed ? [0, 1, 2].map(k => <path key={'w' + k} d={`M${x0},${top - h * 0.035 * (k + 1)} H${x1}`} stroke={dk(tint, 0.1)} strokeWidth={2} strokeDasharray="9 4 2 4" transform={`translate(${-h * 0.03 * (k + 1)},0)`} />) : null}
        {posts.map((x, i) => { const g = x === gl || x === gr; const w = g ? gpw : pw; return <g key={'p' + i}><rect x={x - w / 2} y={top - (g ? 14 : 0)} width={w} height={h + (g ? 14 : 0)} rx={w / 3} fill={`url(#${id}p)`} /><ellipse cx={x} cy={top - (g ? 14 : 0)} rx={w / 2 + 2} ry={w / 4} fill={lt(tint, 0.3)} /></g>; })}
        {gate && sol < 1 ? <g opacity={1 - sol}>{leaf(gl + gpw / 2, 1, 'l')}{leaf(gr - gpw / 2, -1, 'r')}</g> : null}
      </g>
      {gate?.posts && (gate.plate ?? 1) > 0 ? gate.posts.map((t, k) => {
        const s = gate.plateS ?? 34, pw2 = t.length * s * 0.6 + 34, px = k === 0 ? gl - pw2 + gpw / 2 + 6 : gr - gpw / 2 - 6, py = gate.plateY ?? top + h * 0.28, p = cl01(gate.plate ?? 1);
        return <g key={'pl' + k} opacity={p} transform={`translate(${px + (k === 0 ? pw2 : 0)},${py}) scale(${0.6 + 0.4 * p}) translate(${k === 0 ? -pw2 : 0},0)`}>
          <rect x={0} y={0} width={pw2} height={s * 1.55} rx={6} fill={AMBER_L} stroke={dk(AMBER, 0.3)} strokeWidth={3} />
          <circle cx={9} cy={9} r={3} fill={dk(AMBER, 0.4)} /><circle cx={pw2 - 9} cy={9} r={3} fill={dk(AMBER, 0.4)} />
          <text x={pw2 / 2} y={s * 1.08} fontFamily={mono} fontSize={s} fontWeight={700} fill="#3a2a10" textAnchor="middle" style={{whiteSpace: 'pre'}}>{t}</text>
        </g>;
      }) : null}
    </g>
  );
};

// ---------------------------------------------------------------------------------------------- the permit
/** The permit-to-work card: cream, a red stripe, small print, a signature line. sig 0..1 writes the signature. */
export const Permit: React.FC<{x: number; y: number; w?: number; s?: number; lines?: string[]; sig?: number; signer?: string; rot?: number; o?: number; title?: string; clip?: boolean; small?: boolean}> = ({x, y, w = 340, s = 1, lines = [], sig = 0, signer, rot = 0, o = 1, title = 'PERMIT TO WORK', clip, small}) => {
  const h = (small ? 120 : 150) + lines.length * 30;
  const L = 420;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <rect x={6} y={8} width={w} height={h} rx={8} fill="#000" opacity={0.35} />
      <rect x={0} y={0} width={w} height={h} rx={8} fill={CREAM} stroke={CREAM_D} strokeWidth={2} />
      <rect x={0} y={0} width={w} height={34} rx={8} fill={STRIPE} /><rect x={0} y={20} width={w} height={14} fill={STRIPE} />
      <text x={16} y={25} fontFamily={FONT} fontSize={20} fontWeight={800} fill="#fff4e8" letterSpacing={2}>{title}</text>
      {lines.map((l, i) => <text key={i} x={16} y={66 + i * 30} fontFamily={FONT} fontSize={21} fontWeight={600} fill={INK} style={{whiteSpace: 'pre'}}>{l}</text>)}
      <line x1={16} y1={h - 34} x2={w - 16} y2={h - 34} stroke={INK2} strokeWidth={1.5} strokeDasharray="4 3" />
      <text x={16} y={h - 10} fontFamily={FONT} fontSize={18} fontWeight={600} fill={INK2}>signed</text>
      {sig > 0 ? <path d={`M${24},${h - 44} c 14,-26 22,-18 18,2 c -3,14 14,-24 30,-16 c 12,6 -6,18 8,14 c 16,-6 22,-22 34,-12 c 8,8 0,16 14,8 c 18,-10 30,-18 46,-6 c 8,6 20,2 34,-6`} fill="none" stroke="#1d3f8f" strokeWidth={3.2} strokeLinecap="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - cl01(sig))} /> : null}
      {signer && sig > 0.6 ? <text x={w - 16} y={h - 10} fontFamily={FONT} fontSize={20} fontWeight={700} fill="#1d3f8f" textAnchor="end" opacity={cl01((sig - 0.6) * 3)}>{signer}</text> : null}
      {clip ? <g><rect x={w / 2 - 34} y={-14} width={68} height={22} rx={5} fill={STEEL_L} stroke={STEEL_D} strokeWidth={2} /><rect x={w / 2 - 22} y={-6} width={44} height={8} rx={3} fill={STEEL_D} /></g> : null}
    </g>
  );
};

// ---------------------------------------------------------------------------------------------- the yard's equipment
/** A porcelain insulator stack: n sheds (discs) on a column, brown glaze. Base at (x, y), going up. */
export const Insulator: React.FC<{x: number; y: number; n?: number; r?: number; lit?: number; glaze?: string}> = ({x, y, n = 6, r = 16, lit = 1, glaze = '#8b4f2c'}) => {
  const g = mix('#140c08', glaze, 0.3 + 0.7 * lit), hl = mix('#140c08', lt(glaze, 0.35), 0.3 + 0.7 * lit);
  return <g>{Array.from({length: n}, (_, i) => { const cy = y - 10 - i * r * 0.95; return <g key={i}><rect x={x - r * 0.32} y={cy - r * 0.5} width={r * 0.64} height={r * 0.95} fill={dk(g, 0.25)} /><ellipse cx={x} cy={cy} rx={r} ry={r * 0.32} fill={g} /><ellipse cx={x - r * 0.25} cy={cy - r * 0.07} rx={r * 0.45} ry={r * 0.12} fill={hl} opacity={0.7} /></g>; })}
    <rect x={x - 4} y={y - 14 - n * r * 0.95} width={8} height={14} fill={STEEL_L} /></g>;
};
/** A power transformer: tank with radiator fins, three bushings on top, a nameplate. Base centre (x, y), scale s. */
export const Transformer: React.FC<{x: number; y: number; s?: number; lit?: number; tank?: string}> = ({x, y, s = 1, lit = 1, tank = '#59636f'}) => {
  const id = useUid();
  const T = mix('#0d0f12', tank, 0.25 + 0.75 * lit);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs><linearGradient id={id} x1="0" x2="1"><stop offset="0" stopColor={dk(T, 0.35)} /><stop offset="0.35" stopColor={lt(T, 0.12)} /><stop offset="1" stopColor={dk(T, 0.5)} /></linearGradient></defs>
      <ellipse cx={0} cy={4} rx={150} ry={14} fill="#000" opacity={0.45} />
      <rect x={-120} y={-30} width={240} height={30} fill={dk(T, 0.4)} />
      {/* radiator fins either side */}
      {[-1, 1].map(sd => Array.from({length: 7}, (_, i) => <rect key={sd + '' + i} x={sd < 0 ? -168 + i * 7 : 120 + i * 7} y={-176} width={4} height={140} fill={i % 2 ? dk(T, 0.15) : lt(T, 0.06)} />))}
      <rect x={-112} y={-210} width={224} height={182} rx={6} fill={`url(#${id})`} />
      <rect x={-112} y={-210} width={224} height={14} fill={lt(T, 0.18)} />
      {[-70, -20, 30, 80].map(v => <line key={v} x1={v} y1={-196} x2={v} y2={-36} stroke={dk(T, 0.3)} strokeWidth={3} />)}
      <rect x={-46} y={-120} width={70} height={40} rx={3} fill={mix('#222', '#c9c2a8', lit)} /><rect x={-40} y={-112} width={58} height={4} fill={dk(T, 0.2)} /><rect x={-40} y={-102} width={40} height={4} fill={dk(T, 0.2)} />
      {/* conservator tank */}
      <rect x={-104} y={-262} width={150} height={34} rx={17} fill={`url(#${id})`} /><rect x={-40} y={-232} width={10} height={24} fill={dk(T, 0.2)} />
      {[-60, 0, 60].map(bx => <Insulator key={bx} x={bx + 20} y={-210} n={5} r={15} lit={lit} />)}
    </g>
  );
};
/** A steel lattice gantry: two lattice legs and a beam, with three hanging insulator strings. */
export const Gantry: React.FC<{x: number; y: number; w?: number; h?: number; lit?: number; tint?: string}> = ({x, y, w = 420, h = 360, lit = 1, tint = STEEL}) => {
  const c = mix('#0b0c0f', tint, 0.25 + 0.6 * lit);
  const leg = (lx: number) => <g>{[0, 1].map(k => <line key={k} x1={lx + k * 26} y1={y} x2={lx + k * 26} y2={y - h} stroke={c} strokeWidth={5} />)}
    {Array.from({length: Math.floor(h / 40)}, (_, i) => <path key={i} d={`M${lx},${y - i * 40} L${lx + 26},${y - i * 40 - 40} M${lx + 26},${y - i * 40} L${lx},${y - i * 40 - 40}`} stroke={c} strokeWidth={2} />)}</g>;
  return (
    <g>
      {leg(x)}{leg(x + w - 26)}
      <rect x={x - 10} y={y - h - 40} width={w + 20} height={40} fill="none" stroke={c} strokeWidth={5} />
      {Array.from({length: Math.floor(w / 40) + 1}, (_, i) => <path key={i} d={`M${x - 10 + i * 40},${y - h} L${x + 30 + i * 40},${y - h - 40}`} stroke={c} strokeWidth={2} />)}
      {[0.25, 0.5, 0.75].map(t => <g key={t}><line x1={x + w * t} y1={y - h} x2={x + w * t} y2={y - h + 56} stroke={c} strokeWidth={2} /><Insulator x={x + w * t} y={y - h + 70} n={4} r={9} lit={lit} glaze="#c9d0da" /></g>)}
    </g>
  );
};
/** A floodlight on a pole, aimed down into the yard, with its pool of light on the ground. */
export const Flood: React.FC<{x: number; y: number; h?: number; on?: number; dir?: 1 | -1}> = ({x, y, h = 360, on = 1, dir = 1}) => {
  const id = useUid();
  return (
    <g>
      <defs><radialGradient id={id}><stop offset="0" stopColor="#ffe6b0" stopOpacity={0.55 * on} /><stop offset="1" stopColor="#ffe6b0" stopOpacity={0} /></radialGradient>
        <linearGradient id={id + 'b'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0c8" stopOpacity={0.22 * on} /><stop offset="1" stopColor="#fff0c8" stopOpacity={0} /></linearGradient></defs>
      <ellipse cx={x + dir * 120} cy={y} rx={260} ry={46} fill={`url(#${id})`} />
      <path d={`M${x + dir * 18},${y - h + 10} L${x + dir * 330},${y} L${x - dir * 60},${y} Z`} fill={`url(#${id}b)`} />
      <rect x={x - 5} y={y - h} width={10} height={h} fill="#3a404b" />
      <g transform={`translate(${x + dir * 6},${y - h}) rotate(${dir * 28})`}><rect x={-6} y={-12} width={40 * dir} height={24} rx={4} fill="#2b2f37" /><rect x={dir > 0 ? 30 : -34} y={-10} width={4} height={20} fill={mix('#3a3a3a', '#fff6d8', on)} /></g>
    </g>
  );
};

/** The substation at night (dawn 0) or dawn (1): sky, gantries, transformers, insulators, floodlights, gravel.
    Everything behind the fence; draw the Fence over it. ground: the yard's ground line. */
export const Yard: React.FC<{ground?: number; dawn?: number; lit?: number; o?: number; sky?: boolean}> = ({ground = 820, dawn = 0, lit = 1, o = 1, sky = true}) => {
  const id = useUid();
  const top = mix('#0a0d16', '#2b3756', dawn), mid = mix('#121829', '#c88a6a', dawn), low = mix('#1a1c26', '#f2c28a', dawn);
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, opacity: o}} width={1920} height={1080} viewBox="0 0 1920 1080">
      <defs>
        <linearGradient id={id + 's'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="0.7" stopColor={mid} /><stop offset="1" stopColor={low} /></linearGradient>
        <linearGradient id={id + 'g'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={mix('#24262c', '#4a4440', dawn)} /><stop offset="1" stopColor="#0e0f12" /></linearGradient>
        <radialGradient id={id + 'h'} cx="0.5" cy="1"><stop offset="0" stopColor="#ffc98a" stopOpacity={0.5 * lit} /><stop offset="1" stopColor="#ffc98a" stopOpacity={0} /></radialGradient>
      </defs>
      {sky ? <rect x={0} y={0} width={1920} height={ground} fill={`url(#${id}s)`} /> : null}
      {sky && dawn < 0.6 ? Array.from({length: 40}, (_, i) => <circle key={i} cx={rnd('sx' + i) * 1920} cy={rnd('sy' + i) * (ground - 300)} r={1 + rnd('sr' + i) * 1.4} fill="#fff" opacity={(0.25 + 0.5 * rnd('so' + i)) * (1 - dawn / 0.6)} />) : null}
      {/* distant line of hills */}
      <path d={`M0,${ground - 150} C300,${ground - 200} 520,${ground - 130} 800,${ground - 170} C1100,${ground - 215} 1400,${ground - 140} 1920,${ground - 180} V${ground} H0 Z`} fill={mix('#0d1018', '#6e5a5a', dawn)} />
      <ellipse cx={960} cy={ground} rx={900} ry={260} fill={`url(#${id}h)`} />
      <Gantry x={150} y={ground - 30} w={520} h={420} lit={0.55 + 0.45 * lit} />
      <Gantry x={1240} y={ground - 30} w={520} h={420} lit={0.55 + 0.45 * lit} />
      {/* wires between gantries */}
      {[0.25, 0.5, 0.75].map(t => <path key={t} d={`M${150 + 520 * t},${ground - 380} Q960,${ground - 300} ${1240 + 520 * t},${ground - 380}`} stroke={mix('#30343c', '#8c96a5', 0.5 + 0.5 * lit)} strokeWidth={2.5} fill="none" />)}
      <rect x={0} y={ground - 40} width={1920} height={1080 - ground + 40} fill={`url(#${id}g)`} />
      {Array.from({length: 90}, (_, i) => <circle key={i} cx={rnd('gx' + i) * 1920} cy={ground - 34 + rnd('gy' + i) * (1080 - ground + 30)} r={1.4 + rnd('gr' + i) * 2} fill="#8a8274" opacity={0.15 + 0.2 * rnd('go' + i)} />)}
      <Flood x={300} y={ground - 24} h={380} on={lit} dir={1} />
      <Flood x={1620} y={ground - 24} h={380} on={lit} dir={-1} />
      <Transformer x={560} y={ground - 22} s={0.95} lit={0.4 + 0.6 * lit} />
      <Transformer x={1360} y={ground - 22} s={0.95} lit={0.4 + 0.6 * lit} tank="#5f6a66" />
      {[820, 900, 1020, 1100].map((x, i) => <g key={x}><rect x={x - 14} y={ground - 150} width={28} height={130} fill={mix('#101215', STEEL_D, 0.5 + 0.5 * lit)} /><Insulator x={x} y={ground - 150} n={6} r={14} lit={0.4 + 0.6 * lit} glaze={i % 2 ? '#8b4f2c' : '#7f4a2b'} /></g>)}
    </svg>
  );
};

// ---------------------------------------------------------------------------------------------- memory
/** A memory cell: a rounded box with a gold value; optional small label under it. */
export const Cell: React.FC<{x: number; y: number; w?: number; h?: number; v?: React.ReactNode; vs?: number; c?: string; stroke?: string; fill?: string; label?: string; lc?: string; o?: number; sw?: number}> = ({x, y, w = 150, h = 150, v, vs = 80, c = C.gold, stroke, fill = '#20242c', label, lc = C.dim, o = 1, sw = 4}) => (
  <g opacity={o}>
    <rect x={x + 4} y={y + 8} width={w} height={h} rx={16} fill="#000" opacity={0.3} />
    <rect x={x} y={y} width={w} height={h} rx={16} fill={fill} stroke={stroke ?? rgba(c, 0.55)} strokeWidth={sw} />
    <rect x={x + 6} y={y + 6} width={w - 12} height={h * 0.22} rx={10} fill="#fff" opacity={0.04} />
    {v !== undefined ? <text x={x + w / 2} y={y + h / 2 + vs * 0.36} fontFamily={mono} fontSize={vs} fontWeight={700} fill={c} textAnchor="middle">{v}</text> : null}
    {label ? <text x={x + w / 2} y={y + h + 34} fontFamily={mono} fontSize={24} fontWeight={700} fill={lc} textAnchor="middle">{label}</text> : null}
  </g>
);
/** A thick amber pointer arrow from (x1,y1) to (x2,y2), drawn to p (0..1). */
export const PtrArrow: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; c?: string; w?: number; bend?: number; o?: number; dash?: boolean}> = ({x1, y1, x2, y2, p = 1, c = C.gold, w = 9, bend = 0, o = 1, dash}) => {
  if (p <= 0) return null;
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
  const cx = (x1 + x2) / 2 - (dy / L) * bend, cy = (y1 + y2) / 2 + (dx / L) * bend;
  const q = cl01(p), qt = (t: number) => [lerp(lerp(x1, cx, t), lerp(cx, x2, t), t), lerp(lerp(y1, cy, t), lerp(cy, y2, t), t)];
  const [ex, ey] = qt(q), [bx, by] = qt(Math.max(0, q - 0.02));
  const ang = Math.atan2(ey - by, ex - bx), hs = w * 2.6;
  const sx = ex - Math.cos(ang) * hs * 0.9, sy = ey - Math.sin(ang) * hs * 0.9;
  // a quadratic sub-curve from 0 to q
  const c1x = lerp(x1, cx, q), c1y = lerp(y1, cy, q);
  return (
    <g opacity={o}>
      <circle cx={x1} cy={y1} r={w * 1.1} fill={c} />
      <path d={`M${x1},${y1} Q${c1x},${c1y} ${sx},${sy}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? `${w * 1.8} ${w * 1.6}` : undefined} />
      <polygon points={`0,0 ${-hs * 1.5},${-hs * 0.8} ${-hs * 1.5},${hs * 0.8}`} fill={c} transform={`translate(${ex},${ey}) rotate(${ang * 180 / Math.PI})`} />
    </g>
  );
};
/** The output of a program printed on a small strip of paper-like terminal, used where a whole TerminalCard is too much. */
export const OutLine: React.FC<{x: number; y: number; t: string; s?: number; o?: number; c?: string}> = ({x, y, t, s = 28, o = 1, c = R.termText}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: c, background: R.term, border: `2px solid ${rgba(C.slate, 0.35)}`, borderRadius: 12, padding: '8px 18px'}}>{t}</div>
);
