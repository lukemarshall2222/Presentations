// The world of "A Bucket at a Time": a village well (stone wall, windlass, rope, bucket, trough, channel), drawn in SVG,
// plus this video's small recurring pieces (file cards, the stream panel, name cards, the exit chip).
import React from 'react';
import {C, FONT, MONO, rgba, interpolate, CL} from './kit';
import {fixW, paintLean} from './lean';

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const cl01 = (t: number) => Math.max(0, Math.min(1, t));
export const smooth = (t: number) => { const u = cl01(t); return u * u * (3 - 2 * u); };
/** Mixes two #rrggbb colours. */
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b), u = cl01(t);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * u).toString(16).padStart(2, '0')).join('');
};
export const mono = MONO;

// ------------------------------------------------------------------------------------------ the well's palette
export const W = {
  stone: '#7d766c', stoneL: '#a39a8c', stoneD: '#4f4a44', mortar: '#2f2b28',
  wood: '#8a5d37', woodL: '#b07b4b', woodD: '#5a3a20', iron: '#3f444c', ironL: '#6b727c',
  rope: '#cfae73', ropeD: '#9c7f4c', earth: '#3b2f26', earthD: '#2a211b', grass: '#4d6b3a', grassL: '#6f8f4f',
  shaft: '#0f0d0c', back: '#2a2622', water: '#2d4a5c', pellet: C.gold, pelletD: '#b5812f',
};

// geometry of the well, in its own units (origin: centre of the opening at ground level; y grows downwards)
export const WG = {RO: 170, RI: 118, HW: 120, D: 330, postX: 196, postW: 26, postTop: -440, drumY: -362, drumR: 22, hangY: -250,
  bw: 104, bwB: 84, bh: 96, troughX0: 250, troughX1: 540, troughTop: -92, troughWall: 14};

const useIds = (n: number) => { const id = React.useId().replace(/:/g, ''); return Array.from({length: n}, (_, i) => `${id}w${i}`); };

/** Stone courses on a rectangle: rows of blocks with mortar, each block lit from the top left. */
const Stones: React.FC<{x: number; y: number; w: number; h: number; rowH?: number; seed?: number; dark?: number; lightId: string}> = ({x, y, w, h, rowH = 30, seed = 1, dark = 0, lightId}) => {
  const rows = Math.ceil(h / rowH);
  const out: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    const yy = y + r * rowH, hh = Math.min(rowH, y + h - yy);
    let xx = x - ((r * 23 + seed * 17) % 46);
    let k = 0;
    while (xx < x + w) {
      const bw = 44 + ((r * 7 + k * 13 + seed * 5) % 5) * 9;
      const x0 = Math.max(x, xx), x1 = Math.min(x + w, xx + bw);
      if (x1 - x0 > 3) {
        const tone = ((r * 3 + k * 5 + seed) % 4) / 3;
        out.push(<g key={`${r}-${k}`}>
          <rect x={x0 + 1.5} y={yy + 1.5} width={x1 - x0 - 3} height={hh - 3} rx={4} fill={mix(mix(W.stone, W.stoneL, tone * 0.5), W.stoneD, dark)} />
          <rect x={x0 + 1.5} y={yy + 1.5} width={x1 - x0 - 3} height={hh - 3} rx={4} fill={`url(#${lightId})`} />
        </g>);
      }
      xx += bw; k++;
    }
  }
  return <g>{out}</g>;
};

/** The bucket: wooden staves, two iron bands, a handle. (x, y) is the centre of its rim; tilt in degrees about its middle.
    fill 0..1 shows its contents up to that level (pellets drawn by the caller go inside). */
export const Bucket: React.FC<{x: number; y: number; tilt?: number; s?: number; mark?: boolean; children?: React.ReactNode}> = ({x, y, tilt = 0, s = 1, mark, children}) => {
  const [g1, g2] = useIds(2);
  const {bw, bwB, bh} = WG;
  const t = bw / 2, b = bwB / 2;
  return (
    <g transform={`translate(${x},${y}) rotate(${tilt}, 0, ${bh / 2 * s}) scale(${s})`}>
      <defs>
        <linearGradient id={g1} x1="0" x2="1"><stop offset="0" stopColor={W.woodD} /><stop offset="0.35" stopColor={W.woodL} /><stop offset="0.7" stopColor={W.wood} /><stop offset="1" stopColor={W.woodD} /></linearGradient>
        <linearGradient id={g2} x1="0" x2="1"><stop offset="0" stopColor="#2b2f35" /><stop offset="0.35" stopColor={W.ironL} /><stop offset="1" stopColor="#2b2f35" /></linearGradient>
      </defs>
      {/* handle */}
      <path d={`M${-t + 4},6 Q0,${-58} ${t - 4},6`} fill="none" stroke={W.iron} strokeWidth={5} />
      {/* inside (dark), then contents, then the front */}
      <ellipse cx={0} cy={0} rx={t} ry={9} fill="#2a1c10" />
      {children}
      <path d={`M${-t},0 L${-b},${bh} Q0,${bh + 10} ${b},${bh} L${t},0 Q0,10 ${-t},0 Z`} fill={`url(#${g1})`} stroke={W.woodD} strokeWidth={2} />
      {[-0.6, -0.2, 0.2, 0.6].map(k => <line key={k} x1={k * t} y1={4} x2={k * b} y2={bh + 2} stroke={rgba(W.woodD, 0.7)} strokeWidth={1.6} />)}
      {[0.16, 0.8].map(k => { const w0 = lerp(t, b, k); return <path key={k} d={`M${-w0 - 1},${bh * k} Q0,${bh * k + 9} ${w0 + 1},${bh * k} L${w0 + 1},${bh * k + 9} Q0,${bh * k + 18} ${-w0 - 1},${bh * k + 9} Z`} fill={`url(#${g2})`} />; })}
      <ellipse cx={0} cy={0} rx={t} ry={9} fill="none" stroke={W.woodL} strokeWidth={3} />
      {mark ? <g><line x1={-t + 6} y1={22} x2={t - 6} y2={22} stroke={C.gold} strokeWidth={2.5} strokeDasharray="7 5" /></g> : null}
    </g>
  );
};

/** One pellet of input: a small gold bead, a few bytes. */
export const Pellet: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 10, o = 1}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill={W.pelletD} />
    <circle cx={x - r * 0.12} cy={y - r * 0.12} r={r * 0.82} fill={W.pellet} />
    <circle cx={x - r * 0.35} cy={y - r * 0.38} r={r * 0.28} fill="#fff2cf" opacity={0.8} />
  </g>
);

/** Where pellet i of n sits inside a bucket whose rim centre is (0,0), packed from the bottom. */
export const bucketSlot = (i: number, r = 10) => {
  const per = 4, row = Math.floor(i / per), col = i % per;
  const y = WG.bh - r - 4 - row * (r * 1.75);
  const half = lerp(WG.bwB / 2, WG.bw / 2, 1 - y / WG.bh) - r - 3;
  const x = -half + (col + (row % 2) * 0.5) * (2 * half / (per - 0.5));
  return {x, y};
};

/** The well. mode 'front' shows the stone wall's outside; 'cut' shows it in cross-section, the shaft open to view.
    (x, y) is the centre of the opening at ground level. The rope runs from the drum to (ropeTo) if given.
    shaft: drawn inside the shaft (pellets, noise), in the well's own units. */
export const Well: React.FC<{
  x: number; y: number; s?: number; mode?: 'front' | 'cut'; ropeTo?: [number, number]; drumTurn?: number;
  trough?: boolean; troughFill?: React.ReactNode; channel?: boolean; shaft?: React.ReactNode; spring?: number; evening?: number; children?: React.ReactNode;
}> = ({x, y, s = 1, mode = 'cut', ropeTo, drumTurn = 0, trough = true, troughFill, channel, shaft, spring = 0, evening = 0, children}) => {
  const [lt, wd, wdV, gr, sh, rf, er, tr, fg, fm, ev] = useIds(11);
  const {RO, RI, HW, D, postX, postW, postTop, drumY, drumR, troughX0, troughX1, troughTop, troughWall} = WG;
  const ground = <>
    {/* earth around the shaft, with a grass edge */}
    <rect x={-RO - 230} y={0} width={RO * 2 + 860} height={D + 60} fill={`url(#${er})`} mask={`url(#${fm})`} />
    {Array.from({length: 26}, (_, i) => { const xx = -RO - 220 + ((i * 97) % (RO * 2 + 840)), yy = 40 + ((i * 53) % (D - 20)); if (Math.abs(xx) < RO + 6) return null; return <ellipse key={i} cx={xx} cy={yy} rx={7 + (i % 4) * 3} ry={4 + (i % 3) * 2} fill={rgba('#5a4636', 0.55)} />; })}
    <g mask={`url(#${fm})`}>
      <rect x={-RO - 230} y={-6} width={RO * 2 + 860} height={12} rx={4} fill={W.grass} />
      {Array.from({length: 60}, (_, i) => { const xx = -RO - 226 + i * ((RO * 2 + 852) / 60); if (Math.abs(xx) < RO + 2) return null; return <path key={i} d={`M${xx},-4 l3,-11 l3,11`} fill={W.grassL} />; })}
    </g>
  </>;
  const posts = <>
    {[-1, 1].map(k => <g key={k}>
      <rect x={k * postX - postW / 2} y={postTop} width={postW} height={-postTop + 6} fill={`url(#${wdV})`} stroke={W.woodD} strokeWidth={2} />
      <line x1={k * postX - 4} y1={postTop + 20} x2={k * postX - 4} y2={-10} stroke={rgba(W.woodD, 0.6)} strokeWidth={1.5} />
    </g>)}
    {/* the roof */}
    <path d={`M${-postX - 70},${postTop + 14} L0,${postTop - 62} L${postX + 70},${postTop + 14} L${postX + 52},${postTop + 24} L0,${postTop - 40} L${-postX - 52},${postTop + 24} Z`} fill={`url(#${rf})`} stroke={W.woodD} strokeWidth={2} />
    {Array.from({length: 9}, (_, i) => { const t = (i + 1) / 10; return <line key={i} x1={lerp(-postX - 61, 0, t)} y1={lerp(postTop + 19, postTop - 51, t)} x2={lerp(postX + 61, 0, t)} y2={lerp(postTop + 19, postTop - 51, t)} stroke="none" />; })}
    {Array.from({length: 7}, (_, i) => { const xx = -postX - 40 + i * ((postX * 2 + 80) / 6); const yTop = postTop - 62 + Math.abs(xx) * (76 / (postX + 70)); return <line key={i} x1={xx} y1={yTop + 4} x2={xx} y2={yTop + 18} stroke={rgba(W.woodD, 0.8)} strokeWidth={2} />; })}
    {/* the drum, with rope wound on it */}
    <rect x={-postX + postW / 2} y={drumY - drumR} width={2 * postX - postW} height={drumR * 2} rx={6} fill={`url(#${wd})`} stroke={W.woodD} strokeWidth={2} />
    {Array.from({length: 14}, (_, i) => { const xx = -84 + i * 12 + ((drumTurn * 12) % 12) * 0; return <path key={i} d={`M${xx},${drumY - drumR + 2} q5,${drumR} 0,${drumR * 2 - 4}`} fill="none" stroke={i % 2 ? W.ropeD : W.rope} strokeWidth={9} strokeLinecap="round" />; })}
    {/* spokes on the drum's end show it turning */}
    <g transform={`translate(${postX + postW / 2 + 4},${drumY}) rotate(${drumTurn * 360})`}>
      <rect x={-4} y={-4} width={8} height={8} fill={W.iron} />
      <rect x={-3} y={0} width={6} height={58} rx={3} fill={W.iron} />
      <rect x={-5} y={52} width={30} height={10} rx={5} fill={W.woodL} stroke={W.woodD} strokeWidth={1.5} />
    </g>
  </>;
  const trough_ = trough ? <g>
    {channel ? <g>
      <path d={`M${troughX1 - 6},${troughTop + 30} L${troughX1 + 60},${troughTop + 52} L${troughX1 + 200},${troughTop + 70} L${troughX1 + 200},${troughTop + 86} L${troughX1 + 60},${troughTop + 70} L${troughX1 - 6},${troughTop + 50} Z`} fill={W.stoneD} stroke={W.mortar} strokeWidth={2} />
    </g> : null}
    <rect x={troughX0} y={troughTop} width={troughX1 - troughX0} height={-troughTop} rx={6} fill={`url(#${tr})`} stroke={W.woodD} strokeWidth={2.5} />
    <rect x={troughX0 + troughWall} y={troughTop + 8} width={troughX1 - troughX0 - 2 * troughWall} height={-troughTop - 8 - troughWall} rx={3} fill="#24180e" />
    {troughFill}
    <rect x={troughX0} y={troughTop} width={troughX1 - troughX0} height={12} rx={4} fill={W.woodL} stroke={W.woodD} strokeWidth={2} />
    {[0.33, 0.66].map(k => <line key={k} x1={lerp(troughX0, troughX1, k)} y1={troughTop + 12} x2={lerp(troughX0, troughX1, k)} y2={-2} stroke={rgba(W.woodD, 0.5)} strokeWidth={1.5} />)}
  </g> : null;
  const rope = ropeTo ? (() => {
    const [rx, ry] = ropeTo;
    const x0 = Math.max(-80, Math.min(80, rx * 0.25));
    return <path d={`M${x0},${drumY + drumR - 4} Q${lerp(x0, rx, 0.5)},${lerp(drumY, ry, 0.55) + Math.abs(rx - x0) * 0.08} ${rx},${ry}`} fill="none" stroke={W.rope} strokeWidth={5} strokeLinecap="round" />;
  })() : null;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs>
        <linearGradient id={lt} x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity="0.22" /><stop offset="0.5" stopColor="#ffffff" stopOpacity="0" /><stop offset="1" stopColor="#000000" stopOpacity="0.28" /></linearGradient>
        <linearGradient id={wd} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={W.woodL} /><stop offset="0.5" stopColor={W.wood} /><stop offset="1" stopColor={W.woodD} /></linearGradient>
        <linearGradient id={wdV} x1="0" x2="1"><stop offset="0" stopColor={W.woodL} /><stop offset="0.6" stopColor={W.wood} /><stop offset="1" stopColor={W.woodD} /></linearGradient>
        <linearGradient id={gr} x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity="0.55" /><stop offset="0.3" stopColor="#000" stopOpacity="0" /><stop offset="0.75" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.6" /></linearGradient>
        <linearGradient id={sh} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={W.back} /><stop offset="1" stopColor={W.shaft} /></linearGradient>
        <linearGradient id={rf} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a4a30" /><stop offset="1" stopColor="#4e2e1c" /></linearGradient>
        <linearGradient id={er} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={W.earth} /><stop offset="1" stopColor={W.earthD} /></linearGradient>
        <linearGradient id={tr} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={W.woodL} /><stop offset="1" stopColor={W.woodD} /></linearGradient>
        <linearGradient id={fg} gradientUnits="userSpaceOnUse" x1={-RO - 230} y1="0" x2={RO + 630} y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.12" stopColor="#fff" stopOpacity="1" /><stop offset="0.9" stopColor="#fff" stopOpacity="1" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <mask id={fm} maskUnits="userSpaceOnUse" x={-RO - 240} y={-40} width={RO * 2 + 880} height={D + 120}><rect x={-RO - 240} y={-40} width={RO * 2 + 880} height={D + 120} fill={`url(#${fg})`} /></mask>
      </defs>
      {mode === 'cut' ? ground : <>
        <g mask={`url(#${fm})`}>
          <rect x={-RO - 230} y={-6} width={RO * 2 + 860} height={60} fill={W.earth} />
          <rect x={-RO - 230} y={-6} width={RO * 2 + 860} height={12} rx={4} fill={W.grass} />
          {Array.from({length: 60}, (_, i) => { const xx = -RO - 226 + i * ((RO * 2 + 852) / 60); return <path key={i} d={`M${xx},-4 l3,-11 l3,11`} fill={W.grassL} />; })}
        </g>
      </>}
      {mode === 'cut' ? <g>
        {/* the shaft: back wall, then the cut walls either side */}
        <rect x={-RI} y={-HW} width={RI * 2} height={HW + D} fill={`url(#${sh})`} />
        <Stones x={-RI} y={-HW} w={RI * 2} h={HW + D} rowH={34} seed={3} dark={0.72} lightId={lt} />
        <rect x={-RI} y={-HW} width={RI * 2} height={HW + D} fill={`url(#${gr})`} />
        {spring > 0 ? <g opacity={spring}>
          <path d={`M-30,${D} q10,-14 30,-8 q20,6 30,-6`} fill="none" stroke="#7fb8d8" strokeWidth={3} />
          <ellipse cx={0} cy={D - 2} rx={44} ry={7} fill={rgba('#7fb8d8', 0.35)} />
        </g> : null}
        {shaft}
        <Stones x={-RO} y={-HW} w={RO - RI} h={HW + D} rowH={30} seed={1} lightId={lt} />
        <Stones x={RI} y={-HW} w={RO - RI} h={HW + D} rowH={30} seed={2} lightId={lt} />
        <rect x={-RO} y={D} width={RO * 2} height={22} fill={W.stoneD} />
        <rect x={-RO - 6} y={-HW - 14} width={RO - RI + 12} height={16} rx={5} fill={W.stoneL} />
        <rect x={RI - 6} y={-HW - 14} width={RO - RI + 12} height={16} rx={5} fill={W.stoneL} />
      </g> : <g>
        {/* the outside of the wall, a short cylinder */}
        <rect x={-RO} y={-HW} width={RO * 2} height={HW} fill={W.stone} />
        <Stones x={-RO} y={-HW} w={RO * 2} h={HW} rowH={30} seed={4} lightId={lt} />
        <rect x={-RO} y={-HW} width={RO * 2} height={HW} fill={`url(#${gr})`} />
        <ellipse cx={0} cy={-HW} rx={RO + 6} ry={30} fill={W.stoneL} />
        <ellipse cx={0} cy={-HW + 2} rx={RI} ry={18} fill={W.shaft} />
      </g>}
      {posts}
      {rope}
      {trough_}
      {children}
      {evening > 0 ? <g opacity={evening}>
        <defs><radialGradient id={ev} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4a3a78" stopOpacity={0.32} /><stop offset="0.6" stopColor="#3a2a5a" stopOpacity={0.16} /><stop offset="1" stopColor="#3a2a5a" stopOpacity={0} /></radialGradient></defs>
        <ellipse cx={180} cy={(postTop + D) / 2} rx={RO + 560} ry={(-postTop + D) / 2 + 160} fill={`url(#${ev})`} />
      </g> : null}
    </g>
  );
};

/** A small document card with a folded corner; dashed when the file doesn't exist. */
export const FileCard: React.FC<{x: number; y: number; name: string; w?: number; h?: number; missing?: boolean; o?: number; c?: string; s?: number; lines?: number}> = ({x, y, name, w = 150, h = 92, missing, o = 1, c = C.text, s = 24, lines = 2}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <path d={`M2,2 L${w - 24},2 L${w - 2},24 L${w - 2},${h - 2} L2,${h - 2} Z`} fill={missing ? '#171a21' : rgba('#e9e3d6', 0.14)} stroke={missing ? rgba(C.slate, 0.8) : rgba('#e9e3d6', 0.7)} strokeWidth={2} strokeDasharray={missing ? '8 6' : undefined} />
      {missing ? null : <path d={`M${w - 24},2 L${w - 24},24 L${w - 2},24`} fill={rgba('#e9e3d6', 0.25)} stroke={rgba('#e9e3d6', 0.7)} strokeWidth={2} />}
      {missing ? null : Array.from({length: lines}, (_, i) => <line key={i} x1={16} y1={h - 26 - i * 12} x2={w - 30 - (i % 2) * 24} y2={h - 26 - i * 12} stroke={rgba('#e9e3d6', 0.35)} strokeWidth={3} strokeLinecap="round" />)}
    </svg>
    <div style={{position: 'absolute', left: 12, top: 10, fontFamily: MONO, fontSize: s, fontWeight: 700, color: missing ? C.slate : c, whiteSpace: 'nowrap'}}>{name}</div>
  </div>
);

/** The exit-code chip used outside a terminal (S3-3): green for 0, rose otherwise. */
export const ExitChip: React.FC<{x: number; y: number; v: number; s?: number; o?: number; label?: string; style?: React.CSSProperties}> = ({x, y, v, s = 30, o = 1, label = 'exit', style}) => {
  const c = v === 0 ? C.green : C.red;
  return <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, background: rgba(c, 0.14), border: `2.5px solid ${rgba(c, 0.8)}`, borderRadius: 999, padding: `${s * 0.18}px ${s * 0.6}px`, whiteSpace: 'nowrap', lineHeight: 1.15, ...style}}>{label} {v}</div>;
};

/** A name card for one command-line argument (S3-3, S3-4). */
export const NameCard: React.FC<{x: number; y: number; t: string; s?: number; o?: number; c?: string; style?: React.CSSProperties}> = ({x, y, t, s = 28, o = 1, c = C.gold, style}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, background: '#1d1a14', border: `2px solid ${rgba(c, 0.7)}`, borderRadius: 10, padding: `${s * 0.2}px ${s * 0.5}px`, whiteSpace: 'nowrap', lineHeight: 1.2, boxShadow: '0 8px 18px rgba(0,0,0,0.45)', ...style}}>{t}</div>
);

// ------------------------------------------------------------------------------------------ the stream panel (S2-5, S3-1)
export const STREAM_ROWS = [
  {n: 'flush', t: 'IO Unit'},
  {n: 'read', t: 'USize → IO ByteArray'},
  {n: 'write', t: 'ByteArray → IO Unit'},
  {n: 'getLine', t: 'IO String'},
  {n: 'putStr', t: 'String → IO Unit'},
  {n: 'isTty', t: 'BaseIO Bool'},
];
/** Six rows, one per field: name in blue, type in teal. lit: row index lit (gold), or -1. fill: 0..1 per row (how much of the row
    is filled in; 1 = drawn). rowLabel overrides a row's type text. */
export const StreamPanel: React.FC<{x: number; y: number; w?: number; s?: number; title?: React.ReactNode; lit?: number[]; fill?: number[]; o?: number;
  typeOver?: Record<number, React.ReactNode>; emptyRows?: boolean; full?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w = 620, s = 28, title = 'IO.FS.Stream', lit = [], fill, o = 1, typeOver = {}, emptyRows, full, style, children}) => {
  const rh = s * 1.75;
  const tcol = full ? 23 : 8.5;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, ...style}}>
      <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 16, background: '#141821', border: `2.5px solid ${rgba(C.teal, 0.7)}`, boxShadow: '0 16px 40px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
        <div style={{fontFamily: MONO, fontSize: s * 0.82, lineHeight: `${s * 1.1}px`, fontWeight: 700, color: C.teal, padding: `${s * 0.35}px ${s * 0.7}px`, borderBottom: `1.5px solid ${rgba(C.teal, 0.35)}`, background: rgba(C.teal, 0.08)}}>{title}</div>
        {STREAM_ROWS.map((r, i) => {
          const f = fill ? fill[i] ?? 0 : 1;
          const on = lit.includes(i);
          return (
            <div key={i} style={{position: 'relative', height: rh, borderTop: i ? `1px solid ${rgba(C.slate, 0.18)}` : undefined, background: on ? rgba(C.gold, 0.13) : undefined}}>
              {on ? <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 5, background: C.gold}} /> : null}
              <div style={{position: 'absolute', left: s * 0.7, top: 0, lineHeight: `${rh}px`, fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.blue, opacity: emptyRows ? 0.55 : 1, whiteSpace: 'pre'}}>{full ? <><span style={{color: C.teal, fontWeight: 500}}>IO.FS.Stream.</span>{r.n}<span style={{color: C.text, fontWeight: 500}}>{' '.repeat(20 - 13 - r.n.length)} :</span></> : r.n}</div>
              <div style={{position: 'absolute', left: s * 0.7 + s * 0.6 * tcol, top: 0, lineHeight: `${rh}px`, fontFamily: MONO, fontSize: s, color: C.teal, whiteSpace: 'pre', opacity: f, transform: `translateX(${(1 - f) * 30}px)`}}>
                {typeOver[i] ?? paintLean(r.t, 'r' + i)}
              </div>
              {emptyRows && f < 1 ? <div style={{position: 'absolute', left: s * 0.7 + s * 0.6 * tcol, top: rh * 0.3, width: w * 0.45, height: rh * 0.4, borderRadius: 6, border: `2px dashed ${rgba(C.slate, 0.5 * (1 - f))}`}} /> : null}
            </div>
          );
        })}
      </div>
      {children}
    </div>
  );
};
/** Vertical centre of row i of a StreamPanel drawn at y with size s (relative to the frame). */
export const streamRowY = (y: number, s: number, i: number) => y + 2.5 + s * 1.8 + 1.5 + (i + 0.5) * s * 1.75;

export {fixW, interpolate, CL};
