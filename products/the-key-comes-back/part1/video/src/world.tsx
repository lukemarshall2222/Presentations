// Sent and Gone's world: a timber river. Crews in the hills put logs in, a sawmill at the mouth takes them out.
// Drawings only; each takes its state as props computed from the frame. Everything is SVG in frame coordinates.
import React from 'react';
import {C, FONT, MONO, rgba, rnd} from './kit';
import {monoStack} from './palette';

export const mono = monoStack(MONO);
export const BARK = '#6b4c38', BARKD = '#463024', WOOD = '#dcb888', WOODD = '#b98d5c', BURN = '#33211a', PLANK = '#8d6a48', PLANKD = '#5f4630', IRON = '#8f98a8', IROND = '#4d5462', SKIN = '#d0ab88';
export const WATER = '#2a5f7a', WATERD = '#1f4a61', FOAM = '#9fd0dd', GRASS = '#3b5b46', GRASSD = '#2b4535', BED = '#57483a', BEDD = '#3e3329';
export const PAPER = '#e9dcbd', PAPERD = '#cdbb94', INK = '#3b3027';

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const cl01 = (t: number) => Math.max(0, Math.min(1, t));
export const smooth = (t: number) => { const x = cl01(t); return x * x * (3 - 2 * x); };
/** Progress of frame f from a to b, 0..1, eased. */
export const seg = (f: number, a: number, b: number) => smooth((f - a) / Math.max(1, b - a));
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * cl01(t)).toString(16).padStart(2, '0')).join('');
};
export const dk = (c: string, t = 0.35) => mix(c, '#000000', t);
export const lt = (c: string, t = 0.2) => mix(c, '#ffffff', t);
/** An id for gradients and clips that stays unique when several frames share a page. */
export const useUid = () => 'u' + React.useId().replace(/[^a-z0-9]/gi, '');

export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; rot?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, rot, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} transform={rot ? `rotate(${rot},${x},${y})` : undefined} style={{whiteSpace: 'pre'}}>{children}</text>
);

// ---------------------------------------------------------------------------------------- logs
/** The cut end of a log: bark, pale wood, rings, a few radial cracks. */
export const LogEnd: React.FC<{x: number; y: number; r: number; seed?: string; rings?: number; shade?: number}> = ({x, y, r, seed = 'e', rings = 9, shade = 0}) => {
  const wob = (rr: number, k: string, amp: number) => {
    const n = 40; const pts = Array.from({length: n}, (_, i) => { const a = i / n * Math.PI * 2; const q = rr * (1 + amp * (Math.sin(a * 3 + 6 * rnd(seed + k)) * 0.5 + Math.sin(a * 5 + 6 * rnd(seed + k + 'b')) * 0.3 + Math.sin(a * 2 + 2) * 0.4)); return [x + Math.cos(a) * q, y + Math.sin(a) * q]; });
    return 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(',')).join('L') + 'Z';
  };
  return (
    <g>
      <path d={wob(r, 'o', 0.02)} fill={BARKD} /><path d={wob(r * 0.97, 'o', 0.02)} fill={BARK} />
      {r > 60 ? Array.from({length: 60}, (_, i) => { const a = i / 60 * 6.283, q = r * (0.93 + 0.05 * rnd(seed + i)); return <circle key={i} cx={x + Math.cos(a) * q} cy={y + Math.sin(a) * q} r={r * 0.022 * (0.6 + rnd(seed + 'r' + i))} fill={i % 2 ? BARKD : lt(BARK, 0.1)} />; }) : null}
      <path d={wob(r * 0.89, 'o', 0.02)} fill={WOODD} /><path d={wob(r * 0.865, 'o', 0.02)} fill={WOOD} />
      {Array.from({length: rings}, (_, i) => <path key={i} d={wob(r * 0.82 * (i + 0.6) / rings, 'o', 0.024)} fill="none" stroke={WOODD} strokeOpacity={0.45 + 0.35 * rnd(seed + 'q' + i)} strokeWidth={Math.max(1, r * 0.012 * (0.6 + rnd(seed + 'w' + i)))} />)}
      {r > 40 ? [0.4, 2.3, 4.4].map((a, i) => <path key={i} d={`M${x + Math.cos(a) * r * 0.08},${y + Math.sin(a) * r * 0.08} L${x + Math.cos(a + 0.04) * r * (0.4 + 0.3 * rnd(seed + 'c' + i))},${y + Math.sin(a + 0.04) * r * (0.4 + 0.3 * rnd(seed + 'c' + i))}`} stroke={dk(WOODD, 0.25)} strokeOpacity={0.6} strokeWidth={Math.max(1, r * 0.012)} />) : null}
      {shade ? <path d={wob(r, 'o', 0.02)} fill="#000" opacity={shade} /> : null}
    </g>
  );
};

export type LogProps = {x: number; y: number; L?: number; r?: number; t?: string; band?: string; rot?: number; o?: number; float?: number; seed?: string; ts?: number; tc?: string; blazeO?: number};
/** A log lying along x, centre (x, y), its right end towards us. A peeled patch carries the brand `t`.
    band: a painted ring in its crew's colour. float 0..1: how deep in water (the lower part goes blue). */
export const Log: React.FC<LogProps> = ({x, y, L = 260, r = 34, t, band, rot = 0, o = 1, float = 0, seed = 'l', ts, tc = BURN, blazeO = 1}) => {
  const ex = r * 0.36, id = useUid(), h = L / 2;
  const body = `M${-h + ex},${-r} L${h - ex},${-r} A${ex},${r} 0 0 1 ${h - ex},${r} L${-h + ex},${r} A${ex},${r} 0 0 1 ${-h + ex},${-r} Z`;
  const fs = ts ?? r * 1.12, bw = t ? Math.min(L - 4.2 * ex, t.length * fs * 0.6 + fs * 0.9) : 0;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={lt(BARK, 0.2)} /><stop offset="0.35" stopColor={BARK} /><stop offset="1" stopColor={BARKD} /></linearGradient></defs>
      <path d={body} fill={`url(#${id})`} />
      {Array.from({length: Math.round(L / 13)}, (_, i) => { const px = -h + ex * 1.5 + (L - ex * 4) * rnd(seed + 'a' + i), py = -r * 0.82 + r * 1.64 * rnd(seed + 'b' + i), w = 12 + 34 * rnd(seed + 'c' + i); return <path key={i} d={`M${px},${py} q${w / 2},${-3 + 6 * rnd(seed + 'd' + i)} ${Math.min(w, h - ex * 1.6 - px)},0`} stroke={i % 3 ? BARKD : lt(BARK, 0.16)} strokeOpacity={0.75} strokeWidth={2.4} fill="none" strokeLinecap="round" />; })}
      {band ? [-1, 1].map(k => <path key={k} d={`M${k * (h - ex * 2.6) - 7},${-r} a${ex},${r} 0 0 1 0,${2 * r} l14,0 a${ex},${r} 0 0 0 0,${-2 * r} Z`} fill={band} />) : null}
      {t ? <g opacity={blazeO}>
        <path d={`M${-bw / 2 - 4},${-r * 0.66} Q0,${-r * 0.82} ${bw / 2 + 5},${-r * 0.64} L${bw / 2 - 3},${r * 0.62} Q0,${r * 0.78} ${-bw / 2 + 5},${r * 0.64} Z`} fill={WOOD} stroke={BARKD} strokeWidth={2} />
        <text x={0} y={fs * 0.35} fontFamily={mono} fontSize={fs} fontWeight={700} fill={tc} textAnchor="middle">{t}</text></g> : null}
      <ellipse cx={h - ex} cy={0} rx={ex} ry={r} fill={WOODD} /><ellipse cx={h - ex} cy={0} rx={ex * 0.86} ry={r * 0.9} fill={WOOD} />
      {[0.65, 0.42, 0.2].map(k => <ellipse key={k} cx={h - ex} cy={0} rx={ex * 0.86 * k} ry={r * 0.9 * k} fill="none" stroke={WOODD} strokeWidth={1.6} />)}
      {float > 0 ? <g opacity={float}>
        <path d={`M${-h - 8},${r * 0.62} Q0,${r * 0.84} ${h + 6},${r * 0.62} L${h + 4},${r + 4} L${-h - 4},${r + 4} Z`} fill={WATER} opacity={0.86} />
        <path d={`M${-h - 16},${r * 0.62} Q0,${r * 0.86} ${h + 16},${r * 0.62}`} stroke={FOAM} strokeOpacity={0.75} strokeWidth={3} fill="none" strokeLinecap="round" /></g> : null}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- people
type Pt = [number, number];
const joint = (a: Pt, b: Pt, l1: number, l2: number, bend: number): Pt => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.max(1, Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5));
  const k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)), u: Pt = [dx / d, dy / d];
  return [a[0] + u[0] * k - u[1] * h * bend, a[1] + u[1] * k + u[0] * h * bend];
};
const reach = (a: Pt, b: Pt, m: number): Pt => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy); return d <= m ? b : [a[0] + dx / d * m, a[1] + dy / d * m]; };
export type CrewProps = {x: number; y: number; s?: number; flip?: boolean; color?: string; lean?: number; hand?: Pt; hand2?: Pt; walk?: number; sit?: boolean; folded?: boolean; hat?: 'beanie' | 'brim'; look?: number; o?: number; shade?: number; noShadow?: boolean; over?: React.ReactNode; mid?: React.ReactNode};
/** A timber worker in side view, facing right, 400·s tall, feet at (x, y). hand / hand2: near and far hand, in the figure's
    own units. look: head turn, -1 looks back over the shoulder. mid is drawn between body and near arm, over on top. */
export const Crew: React.FC<CrewProps> = ({x, y, s = 1, flip, color = C.orange, lean = 0, hand, hand2, walk, sit, folded, hat = 'beanie', look = 1, o = 1, shade = 0, noShadow, over, mid}) => {
  const rad = lean * Math.PI / 180, rot = (p: Pt): Pt => [p[0] * Math.cos(rad) - p[1] * Math.sin(rad), p[0] * Math.sin(rad) + p[1] * Math.cos(rad)];
  const bob = walk === undefined ? 0 : -Math.abs(Math.cos(walk)) * 6;
  const hip: Pt = sit ? [-24, -118] : [0, -188 + bob];
  const up = (p: Pt): Pt => { const q = rot(p); return [hip[0] + q[0], hip[1] + q[1]]; };
  const sh = up([0, -112]), hd = up([9, -176]);
  const sw = walk === undefined ? 0 : Math.sin(walk), cw = walk === undefined ? 0 : Math.cos(walk);
  const fN: Pt = sit ? [78, 0] : walk === undefined ? [-28, 0] : [sw * 62, -Math.max(0, cw) * 20];
  const fF: Pt = sit ? [104, 0] : walk === undefined ? [34, 0] : [-sw * 62, -Math.max(0, -cw) * 20];
  const T = '#3a3f4d', TD = '#2b2f3a', shirt = color, shirtD = dk(color, 0.3);
  const hN: Pt = folded ? up([38, -62]) : hand ?? (walk === undefined ? [sh[0] - 6, sh[1] + 142] : [sh[0] - sw * 46 + 14, sh[1] + 132]);
  const hF: Pt = folded ? up([44, -78]) : hand2 ?? (walk === undefined ? [sh[0] + 22, sh[1] + 140] : [sh[0] + sw * 46 + 14, sh[1] + 132]);
  const leg = (f: Pt, c: string) => {
    const k = joint(hip, [f[0], f[1] - 16], 92, 90, -1);
    return <g><path d={`M${hip[0]},${hip[1]} L${k[0]},${k[1]} L${f[0]},${f[1] - 20}`} stroke={c} strokeWidth={38} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={`M${f[0] - 19},${f[1]} L${f[0] - 19},${f[1] - 38} L${f[0] + 17},${f[1] - 38} L${f[0] + 20},${f[1] - 19} Q${f[0] + 42},${f[1] - 17} ${f[0] + 42},${f[1]} Z`} fill="#6a4a30" /><rect x={f[0] - 21} y={f[1] - 5} width={64} height={7} rx={2} fill="#241a14" /></g>;
  };
  const arm = (h0: Pt, c: string, far?: boolean) => {
    const a: Pt = [sh[0] + (far ? 8 : -4), sh[1] + 12], h = reach(a, h0, 150), e = folded ? up([far ? 10 : -22, -36]) : joint(a, h, 78, 74, 1);
    const an = Math.atan2(h[1] - e[1], h[0] - e[0]);
    return <g><path d={`M${a[0]},${a[1]} L${e[0]},${e[1]} L${h[0] - 14 * Math.cos(an)},${h[1] - 14 * Math.sin(an)}`} stroke={c} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" fill="none" /><circle cx={h[0]} cy={h[1]} r={14.5} fill={far ? dk(SKIN, 0.2) : SKIN} /></g>;
  };
  const a1 = up([-31, -118]), a2 = up([30, -120]), b1 = up([-30, 10]), b2 = up([32, 10]), nk = up([2, -128]), ch = up([42, -70]);
  const lk = look;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
      {noShadow ? null : <ellipse cx={sit ? 20 : 4} cy={2} rx={84} ry={10} fill="#000" opacity={0.32} />}
      {leg(fF, TD)}{arm(hF, shirtD, true)}
      {/* trunk */}
      <path d={`M${a1[0]},${a1[1]} Q${nk[0]},${nk[1] - 10} ${a2[0]},${a2[1]} Q${ch[0]},${ch[1]} ${b2[0]},${b2[1]} L${b1[0]},${b1[1]} Z`} fill={shirt} stroke={shirt} strokeWidth={12} strokeLinejoin="round" />
      <path d={`M${up([16, -122]).join(',')} L${a2.join(',')} Q${ch.join(',')} ${b2.join(',')} L${up([14, 10]).join(',')} Z`} fill="#fff" opacity={0.1} />
      {/* braces and belt */}
      <path d={`M${up([4, -122]).join(',')} Q${up([22, -70]).join(',')} ${up([12, 4]).join(',')}`} stroke="#2b2f3a" strokeWidth={8} fill="none" />
      {leg(fN, T)}
      <path d={`M${up([-35, 8]).join(',')} L${up([37, 8]).join(',')}`} stroke="#1c1f27" strokeWidth={14} />
      {/* head: neck, skull with a nose, beard, hat */}
      <path d={`M${up([4, -120]).join(',')} L${up([7, -150]).join(',')}`} stroke={dk(SKIN, 0.18)} strokeWidth={24} />
      <g transform={`translate(${hd[0]},${hd[1]}) rotate(${lean * 0.6}) scale(${lk},1)`}>
        <path d="M-27,-6 C-28,-36 26,-38 28,-8 L39,8 L29,12 C30,30 14,36 0,35 C-20,34 -27,18 -27,-6 Z" fill={SKIN} />
        <path d="M-25,6 C-10,12 -6,14 -2,10 C8,20 20,14 30,15 C32,40 12,50 0,48 C-20,46 -27,26 -25,6 Z" fill="#5d4030" />
        {hat === 'beanie' ? <><path d="M-33,-6 C-38,-54 34,-58 33,-10 Z" fill={dk(color, 0.42)} /><path d="M-36,-14 Q0,-24 36,-18 L36,-3 Q0,-9 -36,1 Z" fill={dk(color, 0.22)} /></>
          : <><path d="M-27,-14 C-30,-56 26,-58 27,-16 Z" fill="#6f6250" /><path d="M-48,-11 Q0,-25 50,-14 Q46,-5 0,-11 Q-40,-5 -48,-11 Z" fill="#8a7b64" /><path d="M-28,-17 Q0,-27 28,-19 L28,-27 Q0,-35 -28,-25 Z" fill={color} /></>}
      </g>
      {mid}{arm(hN, lt(shirt, 0.06))}{over}
      {shade > 0 ? null : null}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- flag, gate
/** A flag on a pole, foot at (x, y). up 0..1: pulled out / planted (overshoot allowed). */
export const Flag: React.FC<{x: number; y: number; t: string; c: string; h?: number; up?: number; wave?: number; s?: number; ink?: string; flip?: boolean; o?: number}> = ({x, y, t, c, h = 170, up = 1, wave = 0, s = 34, ink, flip, o = 1}) => {
  const w = t.length * s * 0.6 + 44, fh = s * 1.55, d = flip ? -1 : 1, k = Math.sin(wave) * 6;
  return (
    <g transform={`translate(${x},${y - (1 - Math.min(1, up)) * 90}) scale(1,${up > 1 ? 2 - up : 1})`} opacity={cl01(up * 3) * o}>
      <ellipse cx={0} cy={2} rx={16} ry={5} fill="#000" opacity={0.35 * cl01(up)} />
      <line x1={0} y1={4} x2={0} y2={-h} stroke={ink ?? '#b9a584'} strokeWidth={ink ? 5 : 8} strokeLinecap="round" /><circle cx={0} cy={-h - 4} r={7} fill={ink ?? '#d8c7a4'} />
      <path d={`M${d * 3},${-h + 4} q${d * w * 0.3},${-10 + k} ${d * w * 0.55},${k} t${d * w * 0.45},${-4} l${d * -16},${fh / 2} l${d * 16},${fh / 2} q${d * -w * 0.25},${8 - k} ${d * -w * 0.45},${2 - k} t${d * -w * 0.55},${2 + k} Z`} fill={c} stroke={ink ?? dk(c, 0.35)} strokeWidth={ink ? 3 : 2} />
      <text x={d * w * 0.46} y={-h + 4 + fh * 0.66} fontFamily={mono} fontSize={s} fontWeight={700} fill="#16181d" textAnchor="middle">{t}</text>
    </g>
  );
};

// The river lies along x; depth runs up and to the left, so a wall across it shows its upstream face.
export const FARY = 540, NEARY = 770, DX = -128, DY = FARY - NEARY; // a point at depth 0..1 moves by (DX, DY)·depth
/** A sluice gate across the river. x = where its near post stands. down 0..1. */
export const Sluice: React.FC<{x: number; down: number; o?: number; h?: number}> = ({x, down, o = 1, h = 150}) => {
  const lift = (1 - down) * h * 0.86, q = (d: number, z: number): Pt => [x + DX * d, NEARY + DY * d - z];
  const P = (...p: Pt[]) => p.map(a => a.map(v => v.toFixed(1)).join(',')).join(' ');
  return (
    <g opacity={o}>
      <polygon points={P(q(1, lift - 4), q(0, lift - 4), q(0, lift + h * 0.82), q(1, lift + h * 0.82))} fill={PLANK} stroke={PLANKD} strokeWidth={4} />
      {[1, 2, 3, 4, 5].map(i => <line key={i} x1={q(i / 6, 0)[0]} y1={q(i / 6, lift)[1]} x2={q(i / 6, 0)[0]} y2={q(i / 6, lift + h * 0.82)[1]} stroke={PLANKD} strokeWidth={4} />)}
      {[0.2, 0.62].map(k => <line key={k} x1={q(0, 0)[0]} y1={q(0, lift + h * k)[1]} x2={q(1, 0)[0]} y2={q(1, lift + h * k)[1]} stroke={IROND} strokeWidth={9} />)}
      {/* far post, beam, near post */}
      {[1, 0].map(d => { const a = q(d, 0); return <g key={d}><rect x={a[0] - 13} y={a[1] - h * 1.95} width={26} height={h * 1.95 + 14} fill={d ? dk(PLANK, 0.2) : PLANK} stroke={PLANKD} strokeWidth={3} /><rect x={a[0] - 13} y={a[1] - h * 1.95} width={9} height={h * 1.95 + 10} fill="#fff" opacity={0.1} /></g>; })}
      <polygon points={P(q(1.05, h * 1.82), q(-0.05, h * 1.82), q(-0.05, h * 2.04), q(1.05, h * 2.04))} fill={lt(PLANK, 0.06)} stroke={PLANKD} strokeWidth={4} />
      <g transform={`translate(${q(0.5, h * 1.93).join(',')}) rotate(${down * 260})`}><circle r={24} fill="none" stroke={IRON} strokeWidth={8} />{[0, 60, 120].map(a => <line key={a} x1={-24} x2={24} y1={0} y2={0} transform={`rotate(${a})`} stroke={IRON} strokeWidth={5} />)}</g>
    </g>
  );
};

// ---------------------------------------------------------------------------------------- saw blade, mill
export const Blade: React.FC<{x: number; y: number; r: number; a?: number; o?: number; hot?: boolean}> = ({x, y, r, a = 0, o = 1, hot}) => {
  const n = 22;
  const d = 'M' + Array.from({length: n}, (_, i) => { const t0 = i / n * 360, p = (deg: number, rr: number) => `${(Math.cos(deg * Math.PI / 180) * rr).toFixed(1)},${(Math.sin(deg * Math.PI / 180) * rr).toFixed(1)}`; return `${p(t0, r * 0.88)} L${p(t0 + 5, r)} L${p(t0 + 8, r * 0.98)}`; }).join(' L') + 'Z';
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <g transform={`rotate(${a})`}>
        <path d={d} fill="#aab2c0" /><circle r={r * 0.84} fill="#bcc3cf" /><path d={`M0,0 L${r * 0.8},${-r * 0.2} A${r * 0.84},${r * 0.84} 0 0 1 ${r * 0.5},${r * 0.66} Z`} fill="#fff" opacity={0.2} /><path d={`M0,0 L${-r * 0.8},${r * 0.2} A${r * 0.84},${r * 0.84} 0 0 1 ${-r * 0.5},${-r * 0.66} Z`} fill="#fff" opacity={0.2} />
        {[0, 90, 180, 270].map(k => <rect key={k} x={r * 0.5} y={-r * 0.035} width={r * 0.2} height={r * 0.07} rx={3} fill="#6c7482" transform={`rotate(${k + 20})`} />)}
        <circle r={r * 0.24} fill={IROND} /><circle r={r * 0.1} fill="#20232b" /><rect x={-r * 0.16} y={-r * 0.03} width={r * 0.32} height={r * 0.06} fill="#20232b" />
      </g>
      {hot ? <circle r={r * 0.94} fill="none" stroke="#fff" strokeOpacity={0.25} strokeWidth={r * 0.06} /> : null}
    </g>
  );
};

export const MILL = {x: 1436, w: 420, floor: 730, saw: {x: 1650, y: 700, r: 82}}; // near left corner of the mill, and its saw
/** The sawmill: an open-fronted timber shed standing over the river's mouth. lit 0..1 lamps; spin: blade angle;
    gate 0..1: the door over the intake. children are drawn inside, in front of the blade and behind the posts. */
export const Mill: React.FC<{lit?: number; spin?: number; gate?: number; blade?: boolean; children?: React.ReactNode; part?: 'back' | 'front'}> = ({lit = 1, spin = 0, gate = 0, blade = true, children, part}) => {
  const id = useUid(), X = MILL.x, W = MILL.w, H = 300, B = 800, F = MILL.floor;
  const wall = dk('#6f553c', 0.25), dep = (x: number, y: number, d: number): Pt => [x + DX * d, y + DY * d];
  const P = (...p: Pt[]) => p.map(a => a.map(v => v.toFixed(1)).join(',')).join(' ');
  const back = (
    <g>
      <defs><radialGradient id={id} cx={X + W * 0.55} cy={B - H + 70} r={360} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ffd28a" stopOpacity={0.85 * lit} /><stop offset="0.5" stopColor="#c98a4a" stopOpacity={0.35 * lit} /><stop offset="1" stopColor="#000" stopOpacity={0} /></radialGradient></defs>
      {/* inside: far wall and floor */}
      <rect x={X} y={B - H} width={W} height={H} fill="#231c18" />
      {Array.from({length: 11}, (_, i) => <rect key={i} x={X + i * W / 11} y={B - H} width={W / 11 - 3} height={F - B + H} fill={i % 2 ? '#3a2c22' : '#34281f'} />)}
      <rect x={X} y={B - H} width={W} height={F - B + H} fill={`url(#${id})`} />
      <rect x={X} y={F} width={W} height={B - F} fill="#4b382a" /><rect x={X} y={F} width={W} height={5} fill="#8b6a4a" />
      <g opacity={0.35 + 0.65 * lit}><line x1={X + W * 0.55} y1={B - H - 30} x2={X + W * 0.55} y2={B - H + 46} stroke="#111" strokeWidth={4} /><path d={`M${X + W * 0.55 - 24},${B - H + 62} L${X + W * 0.55 - 9},${B - H + 42} L${X + W * 0.55 + 9},${B - H + 42} L${X + W * 0.55 + 24},${B - H + 62} Z`} fill={IROND} /><ellipse cx={X + W * 0.55} cy={B - H + 66} rx={14} ry={10} fill={mix('#3a3530', '#fff0c8', lit)} /></g>
      {blade ? <Blade x={MILL.saw.x} y={MILL.saw.y} r={MILL.saw.r} a={spin} /> : null}
    </g>
  );
  const front = (
    <g>
      {/* bench the blade stands in */}
      <rect x={X + 100} y={F - 14} width={W - 150} height={16} fill="#9c7650" /><rect x={X + 100} y={F - 14} width={W - 150} height={5} fill="#c29a6c" />
      {[X + 122, X + W - 88].map(x => <rect key={x} x={x} y={F} width={18} height={60} fill="#6a4f37" />)}
      {/* upstream wall with the intake, its door */}
      <path fillRule="evenodd" d={`M${dep(X, B, 1).join(',')} L${X},${B} L${X},${B - H} L${dep(X, B - H, 1).join(',')} Z M${dep(X, B - 12, 0.14).join(',')} L${dep(X, B - 12, 0.9).join(',')} L${dep(X, B - 170, 0.9).join(',')} L${dep(X, B - 170, 0.14).join(',')} Z`} fill={dk(wall, 0.22)} />
      <polygon points={P(dep(X, B - 12, 0.14), dep(X, B - 12, 0.9), dep(X, B - 170, 0.9), dep(X, B - 170, 0.14))} fill="#0e0f13" opacity={0.55} />
      {gate > 0 ? <g>{(() => { const z = 158 * (1 - gate); return <><polygon points={P(dep(X, B - 12 - z, 0.12), dep(X, B - 12 - z, 0.92), dep(X, B - 174, 0.92), dep(X, B - 174, 0.12))} fill={PLANK} stroke={PLANKD} strokeWidth={4} />
        {[0.32, 0.52, 0.72].map(k => <line key={k} x1={dep(X, 0, k)[0]} y1={dep(X, B - 12 - z, k)[1]} x2={dep(X, 0, k)[0]} y2={dep(X, B - 174, k)[1]} stroke={PLANKD} strokeWidth={4} />)}
        {[0.3, 0.72].map(k => <line key={k} x1={dep(X, 0, 0.12)[0]} y1={dep(X, lerp(B - 12 - z, B - 174, k), 0.12)[1]} x2={dep(X, 0, 0.92)[0]} y2={dep(X, lerp(B - 12 - z, B - 174, k), 0.92)[1]} stroke={IROND} strokeWidth={8} />)}</>; })()}</g> : null}
      <polygon points={P(dep(X, B - 170, 0.08), dep(X, B - 170, 0.96), dep(X, B - 190, 0.96), dep(X, B - 190, 0.08))} fill={PLANK} />
      {/* posts and braces of the open front */}
      {[0, 1].map(k => <g key={k}><rect x={X + k * (W - 26)} y={B - H} width={26} height={H + 10} fill={PLANK} stroke={PLANKD} strokeWidth={3} /><rect x={X + 3 + k * (W - 26)} y={B - H} width={8} height={H} fill="#fff" opacity={0.12} /></g>)}
      <path d={`M${X + 26},${B - H + 84} L${X + 96},${B - H + 10} M${X + W - 26},${B - H + 84} L${X + W - 96},${B - H + 10}`} stroke={PLANK} strokeWidth={16} />
      {/* gable and roof */}
      <polygon points={P([X - 20, B - H + 14], [X + W + 20, B - H + 14], [X + W / 2, B - H - 120])} fill="#7a5c40" stroke={PLANKD} strokeWidth={3} />
      {Array.from({length: 13}, (_, i) => { const x = X + 8 + i * W / 12.5, t = 1 - Math.abs(x - X - W / 2) / (W / 2 + 20); return <line key={i} x1={x} x2={x} y1={B - H + 12} y2={B - H + 14 - 134 * t} stroke={PLANKD} strokeWidth={3} />; })}
      <circle cx={X + W / 2} cy={B - H - 36} r={21} fill={mix('#2a2623', '#ffd28a', lit * 0.9)} stroke={PLANKD} strokeWidth={6} />
      <polygon points={P([X + W / 2, B - H - 138], [X - 44, B - H + 22], dep(X - 44, B - H + 22, 1), dep(X + W / 2, B - H - 138, 1))} fill="#3d4450" stroke="#2a2f39" strokeWidth={3} />
      {[0.2, 0.4, 0.6, 0.8].map(k => { const a: Pt = [lerp(X + W / 2, X - 44, k), lerp(B - H - 138, B - H + 22, k)], b = dep(a[0], a[1], 1); return <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#2a2f39" strokeWidth={4} />; })}
      <path d={`M${X - 44},${B - H + 22} L${X + W / 2},${B - H - 138} L${X + W + 44},${B - H + 22}`} stroke="#566072" strokeWidth={16} strokeLinejoin="round" fill="none" />
    </g>
  );
  if (part === 'back') return back;
  if (part === 'front') return front;
  return <g>{back}{children}{front}</g>;
};

// ---------------------------------------------------------------------------------------- the river
export const Pine: React.FC<{x: number; y: number; h: number; c?: string}> = ({x, y, h, c = '#27443a'}) => (
  <g><rect x={x - h * 0.035} y={y - h * 0.14} width={h * 0.07} height={h * 0.14} fill="#3a2a20" />
    {[0, 1, 2].map(i => <polygon key={i} points={`${x - h * (0.25 - i * 0.055)},${y - h * (0.12 + i * 0.25)} ${x + h * (0.25 - i * 0.055)},${y - h * (0.12 + i * 0.25)} ${x},${y - h * (0.5 + i * 0.25)}`} fill={i % 2 ? c : lt(c, 0.05)} />)}
    <polygon points={`${x},${y - h} ${x + h * 0.25},${y - h * 0.12} ${x},${y - h * 0.12}`} fill="#000" opacity={0.16} /></g>
);
/** Ripples for a band of water: short bright strokes moving with `flow` (px). They wrap over width w. */
export const Ripples: React.FC<{x: number; y: number; w: number; h: number; flow?: number; n?: number; seed?: string; o?: number}> = ({x, y, w, h, flow = 0, n = 44, seed = 'rp', o = 1}) => (
  <g opacity={o}>{Array.from({length: n}, (_, i) => {
    const py = y + h * (0.06 + 0.88 * rnd(seed + 'y' + i)), k = 0.5 + (py - y) / h * 0.6, len = (34 + 90 * rnd(seed + 'l' + i)) * k;
    const px = x + (((w * rnd(seed + 'x' + i) + flow) % w) + w) % w, edge = Math.min(1, (px - x) / 60, (x + w - px - len) / 60);
    return <path key={i} d={`M${px},${py} q${len * 0.25},${-5 * k} ${len * 0.5},0 t${len * 0.5},0`} stroke={i % 4 ? FOAM : '#17394c'} strokeOpacity={(i % 4 ? 0.2 + 0.25 * rnd(seed + 'o' + i) : 0.5) * cl01(edge)} strokeWidth={(2 + 2.2 * rnd(seed + 'w' + i)) * k + 0.6} fill="none" strokeLinecap="round" />;
  })}</g>
);
const wavy = (x0: number, x1: number, y: number, amp: number, seed: string, n = 24) => Array.from({length: n + 1}, (_, i) => [lerp(x0, x1, i / n), y + amp * (rnd(seed + i) - 0.5) * 2]);
const curve = (p: number[][]) => p.map((q, i) => i === 0 ? `L${q[0]},${q[1]}` : `Q${(p[i - 1][0] * 0.5 + q[0] * 0.5).toFixed(1)},${(p[i - 1][1] * 0.7 + q[1] * 0.3).toFixed(1)} ${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ');

/** Sky, hills and the far bank (drawn first). eve 0..1 warms the sky for evening. */
export const Land: React.FC<{eve?: number}> = ({eve = 0}) => {
  const id = useUid();
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#16181d" /><stop offset="0.55" stopColor={mix('#1d2a36', '#3a2c3c', eve)} /><stop offset="1" stopColor={mix('#2d4654', '#c07a4e', eve)} /></linearGradient></defs>
      <rect x={-80} y={-60} width={2080} height={520} fill={`url(#${id})`} />
      <path d="M-80,470 L-80,250 Q120,150 330,262 Q460,206 640,320 Q820,268 1000,372 Q1200,330 1420,392 Q1700,330 2000,380 L2000,470 Z" fill={mix('#21323a', '#4a3942', eve)} />
      <path d="M-80,560 L-80,330 Q80,232 300,338 Q470,296 660,408 Q900,372 1120,446 Q1500,420 2000,448 L2000,560 Z" fill={mix('#263f3a', '#3f4038', eve * 0.8)} />
      {Array.from({length: 26}, (_, i) => { const t = rnd('px' + i), x = -50 + t * 1500; const base = 345 + (x / 1500) * 100 + 46 * rnd('py' + i); return [base, x, i] as const; }).sort((a, b) => a[0] - b[0]).map(([b, x, i]) => <Pine key={i} x={x} y={b + 26} h={(96 + 70 * rnd('ph' + i)) * (1 - x / 3200)} c={mix('#24423a', '#39423a', eve * 0.7)} />)}
      <path d={`M-80,470 Q300,430 800,466 T2000,462 L2000,600 L-80,600 Z`} fill={mix(GRASS, '#5a5a42', eve * 0.6)} />
      {Array.from({length: 70}, (_, i) => { const x = -60 + 2040 * rnd('gx' + i), y = 478 + 50 * rnd('gy' + i); return <path key={i} d={`M${x},${y} l4,-10 l3,10 l5,-8`} stroke={i % 2 ? GRASSD : lt(GRASS, 0.12)} strokeWidth={2.2} fill="none" />; })}
    </g>
  );
};
/** The river bed, water and banks' edges. dryFrom..: water is missing left of `dryTo` (px). */
export const Water: React.FC<{flow?: number; dryTo?: number; texture?: boolean; eve?: number; x1?: number}> = ({flow = 0, dryTo = -200, texture = true, eve = 0, x1 = 2000}) => {
  const id = useUid(), far = wavy(-80, x1, FARY, 7, 'fb', 30), front = dryTo > -190;
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mix(WATERD, '#6a5460', eve * 0.6)} /><stop offset="0.5" stopColor={mix(WATER, '#58677a', eve * 0.6)} /><stop offset="1" stopColor={mix('#326f8b', '#3e6478', eve * 0.6)} /></linearGradient>
        <clipPath id={id + 'c'}><path d={`M${dryTo},${FARY - 12} Q${dryTo + 60},${FARY + 70} ${dryTo + 30},${FARY + 130} T${dryTo + 50},${NEARY + 40} L2100,${NEARY + 40} L2100,${FARY - 12} Z`} /></clipPath></defs>
      {front ? <g>
        <rect x={-80} y={FARY - 10} width={x1 + 80} height={NEARY - FARY + 40} fill={BED} />
        {Array.from({length: 60}, (_, i) => <ellipse key={i} cx={-60 + (x1 + 60) * rnd('bx' + i)} cy={FARY + 20 + 200 * rnd('by' + i)} rx={10 + 26 * rnd('bw' + i)} ry={5 + 9 * rnd('bh' + i)} fill={i % 3 ? BEDD : lt(BED, 0.12)} />)}
        <path d={`M-80,${FARY + 110} Q300,${FARY + 84} 700,${FARY + 118} T1500,${FARY + 110}`} stroke={BEDD} strokeWidth={30} strokeOpacity={0.5} fill="none" /></g> : null}
      <g clipPath={front ? `url(#${id}c)` : undefined}>
        <rect x={-80} y={FARY - 10} width={x1 + 80} height={NEARY - FARY + 40} fill={`url(#${id})`} />
        {texture ? <Ripples x={-80} y={FARY} w={x1 + 80} h={NEARY - FARY} flow={flow} n={74} /> : null}
      </g>
      <path d={`M-80,${FARY - 40} ${curve(far)} L${x1},${FARY - 40} Z`} fill={mix(GRASSD, '#4a4636', eve * 0.5)} /><path d={`M-80,${FARY} ${curve(far.map(p => [p[0], p[1] + 4]))}`} stroke="#1c2f27" strokeWidth={9} fill="none" strokeOpacity={0.8} />
    </g>
  );
};
/** The near bank, in front of the water. */
export const NearBank: React.FC<{eve?: number; x1?: number}> = ({eve = 0, x1 = 2000}) => (
  <g>
    <path d={`M-80,1150 L-80,${NEARY} ${curve(wavy(-80, x1, NEARY, 9, 'nb', 26))} L${x1},1150 Z`} fill={mix('#334f3d', '#4a4a38', eve * 0.6)} />
    <path d={`M-80,${NEARY} ${curve(wavy(-80, x1, NEARY, 9, 'nb', 26))}`} stroke={mix('#5d8264', '#8d7b58', eve * 0.6)} strokeWidth={7} fill="none" />
    <path d={`M-80,1150 L-80,900 Q400,860 900,914 T2000,896 L2000,1150 Z`} fill="#000" opacity={0.2} />
    {Array.from({length: 90}, (_, i) => { const x = -60 + (x1 + 60) * rnd('nx' + i), y = NEARY + 26 + 270 * rnd('ny' + i), k = 0.8 + (y - NEARY) / 260; return <path key={i} d={`M${x},${y} l${5 * k},${-15 * k} l${3 * k},${15 * k} l${6 * k},${-12 * k}`} stroke={i % 2 ? '#24392d' : mix('#53785c', '#83785a', eve * 0.5)} strokeWidth={2.6} fill="none" />; })}
    {Array.from({length: 9}, (_, i) => { const x = 60 + 190 * i + 90 * rnd('rd' + i); return x < x1 - 60 ? <g key={i}>{[0, 1, 2].map(k => <g key={k}><path d={`M${x + k * 11},${NEARY + 12} q${4 - k * 4},-30 ${(k - 1) * 10},${-56 - 18 * rnd('rr' + i + k)}`} stroke="#5f7a4e" strokeWidth={3.4} fill="none" /></g>)}</g> : null; })}
  </g>
);

// ---------------------------------------------------------------------------------------- the ink map
export const MAPW = 1240, MAPH = 640;
export const MP = { // paths in map units
  main: 'M150,318 C300,276 420,372 600,340 S860,300 1040,346',
  a: 'M292,96 C372,130 420,220 520,270 S592,316 640,336',
  b: 'M286,556 C380,540 440,470 530,424 S604,368 668,333',
  c: 'M640,84 C650,150 720,190 760,240 S800,300 846,316',
};
export const HEAD = {main: [150, 318], a: [292, 96], b: [286, 556], c: [640, 84]} as Record<string, number[]>;
/** One river on the map. ink 0..1 draws it in; dash: only sketched; water: wash colour strength, run: dash offset of the flow. */
export const Stream: React.FC<{d: string; ink?: number; dash?: boolean; sketch?: number; w?: number; water?: number; run?: number}> = ({d, ink = 1, dash, sketch = 1, w = 24, water = 1, run}) => (
  <g>
    {dash ? <g opacity={sketch}><path d={d} pathLength={1} stroke={INK} strokeOpacity={0.5} strokeWidth={4} fill="none" strokeDasharray="0.028 0.02" /></g> : null}
    {ink > 0 ? <>
      <path d={d} pathLength={1} stroke={INK} strokeWidth={w} strokeDasharray={`${ink} 1.2`} fill="none" strokeLinecap="butt" />
      <path d={d} pathLength={1} stroke={mix(mix(PAPER, PAPERD, 0.6), '#8db3bb', water)} strokeWidth={w - 8} strokeDasharray={`${ink} 1.2`} fill="none" strokeLinecap="butt" />
      {run !== undefined && water > 0 ? <path d={d} pathLength={100} stroke="#4d7f8e" strokeOpacity={0.9 * water} strokeWidth={3.4} fill="none" strokeDasharray="3 4" strokeDashoffset={-run} /> : null}
    </> : null}
  </g>
);
const InkHill: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => (
  <g stroke={INK} fill="none" strokeWidth={3.4} strokeLinecap="round"><path d={`M${x - w},${y} Q${x - w * 0.3},${y - w * 1.15} ${x},${y - w * 0.95} Q${x + w * 0.5},${y - w * 0.9} ${x + w},${y}`} fill={mix(PAPER, PAPERD, 0.55)} />
    {[0.15, 0.36, 0.57, 0.78].map(k => <path key={k} d={`M${x + w * k * 0.9},${y - w * (0.86 - k * 0.5)} l${w * 0.1},${w * 0.3}`} strokeWidth={2.4} />)}</g>
);
const InkPine: React.FC<{x: number; y: number; h?: number}> = ({x, y, h = 40}) => <path d={`M${x},${y} v${-h * 0.2} M${x - h * 0.3},${y - h * 0.2} L${x},${y - h} L${x + h * 0.3},${y - h * 0.2} Z`} stroke={INK} strokeWidth={3} fill={mix(PAPER, '#7d8a62', 0.4)} strokeLinejoin="round" />;
/** The parchment with hills at the left and the mill at the right. children are drawn on it, in map units. */
export const InkMap: React.FC<{x: number; y: number; s?: number; spin?: number; lit?: number; under?: React.ReactNode; children?: React.ReactNode}> = ({x, y, s = 1, spin = 0, under, children}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={10} y={16} width={MAPW} height={MAPH} rx={10} fill="#000" opacity={0.4} />
    <path d={`M4,8 Q300,-4 620,5 T${MAPW - 3},4 Q${MAPW + 6},320 ${MAPW - 4},${MAPH - 5} Q700,${MAPH + 7} 400,${MAPH - 4} T5,${MAPH - 2} Q-6,300 4,8 Z`} fill={PAPER} />
    <rect x={22} y={22} width={MAPW - 44} height={MAPH - 44} fill="none" stroke={INK} strokeWidth={2.5} strokeOpacity={0.7} /><rect x={30} y={30} width={MAPW - 60} height={MAPH - 60} fill="none" stroke={INK} strokeWidth={1.2} strokeOpacity={0.6} />
    {Array.from({length: 26}, (_, i) => <circle key={i} cx={MAPW * rnd('sp' + i)} cy={MAPH * rnd('sq' + i)} r={2 + 10 * rnd('sr' + i)} fill={PAPERD} opacity={0.3} />)}
    {[[96, 250, 46], [205, 214, 58], [92, 420, 54], [196, 470, 50], [420, 92, 44], [530, 120, 34]].map(([a, b, c], i) => <InkHill key={i} x={a} y={b} w={c} />)}
    {[[262, 250], [300, 226], [330, 258], [86, 520], [130, 540], [244, 396], [280, 420], [470, 190], [820, 130], [866, 150], [900, 118], [760, 480], [804, 506], [846, 474], [700, 520]].map(([a, b], i) => <InkPine key={i} x={a} y={b} h={38 + 14 * rnd('ip' + i)} />)}
    {under}
    {/* the mill */}
    <g transform="translate(1110,330)"><path d="M-74,62 L-74,-22 L-92,-22 L0,-92 L92,-22 L74,-22 L74,62 Z" fill={mix(PAPER, '#b98d5c', 0.5)} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" /><path d="M-60,-22 L60,-22" stroke={INK} strokeWidth={3} />
      <g transform="translate(6,22)"><circle r={33} fill={mix(PAPER, '#8f98a8', 0.45)} stroke={INK} strokeWidth={3.5} /><g transform={`rotate(${spin})`}>{Array.from({length: 12}, (_, i) => <path key={i} d="M29,-5 L41,0 L32,6 Z" transform={`rotate(${i * 30})`} fill={INK} />)}<path d="M-24,0 L24,0 M0,-24 L0,24" stroke={INK} strokeWidth={2.6} /></g><circle r={6} fill={INK} /></g></g>
    {children}
  </g>
);
void rgba;

// ---------------------------------------------------------------------------------------- inside the mill
/** The mill from inside, in a w x h box at (x, y): plank walls, a lamp, the intake on the left with the river under it,
    the big saw on its bench. lit 0..1; spin: blade angle; logX: where a log in the intake is (px from the box's left; null: none);
    dry: the intake's water gone; children are drawn in the room, in box units. */
export const MillRoom: React.FC<{x: number; y: number; w: number; h: number; lit?: number; spin?: number; logX?: number | null; logT?: string; dry?: number; flow?: number; children?: React.ReactNode; over?: React.ReactNode}> = ({x, y, w, h, lit = 1, spin = 0, logX = null, logT = '"hi"', dry = 0, flow = 0, children, over}) => {
  const id = useUid(), FL = h * 0.8, IW = w * 0.34, sx = w * 0.66, sr = h * 0.26;
  return (
    <g transform={`translate(${x},${y})`}>
      <defs><clipPath id={id + 'c'}><rect x={0} y={0} width={w} height={h} rx={18} /></clipPath>
        <radialGradient id={id} cx={w * 0.6} cy={h * 0.1} r={w * 0.75} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ffd28a" stopOpacity={0.55 * lit} /><stop offset="0.6" stopColor="#b07a40" stopOpacity={0.18 * lit} /><stop offset="1" stopColor="#000" stopOpacity={0} /></radialGradient></defs>
      <g clipPath={`url(#${id}c)`}>
        <rect width={w} height={h} fill="#1f1914" />
        {Array.from({length: Math.ceil(w / 64)}, (_, i) => <g key={i}><rect x={i * 64} y={0} width={61} height={FL} fill={i % 2 ? '#3b2d22' : '#352820'} />{[0.3, 0.7].map(k => <circle key={k} cx={i * 64 + 30} cy={FL * k} r={2.6} fill="#1a130e" />)}</g>)}
        <rect x={0} y={h * 0.08} width={w} height={22} fill="#4d3a2a" /><rect x={0} y={h * 0.08 + 22} width={w} height={6} fill="#000" opacity={0.3} />
        {/* the intake: an opening onto the river */}
        <rect x={0} y={FL - h * 0.42} width={IW} height={h * 0.42} fill="#10161b" />
        <rect x={0} y={FL - h * 0.42} width={IW} height={h * 0.42} fill={mix('#1c2c38', '#3e5f73', lit * 0.5)} opacity={0.6} />
        <rect x={0} y={FL - h * 0.12} width={IW} height={h * 0.12 + 4} fill={dry ? mix(WATER, BED, dry) : WATER} />
        {dry < 1 ? <Ripples x={0} y={FL - h * 0.12} w={IW} h={h * 0.12} flow={flow} n={14} seed="in" o={1 - dry} /> : null}
        {logX !== null ? <Log x={logX} y={FL - h * 0.12 + 6} L={IW * 0.9} r={h * 0.075} t={logT} band={C.orange} float={1 - dry} seed="ml" ts={h * 0.075} /> : null}
        <rect x={IW} y={FL - h * 0.44} width={20} height={h * 0.44} fill={PLANK} /><rect x={0} y={FL - h * 0.44 - 18} width={IW + 20} height={20} fill={PLANK} />
        {/* floor */}
        <rect x={0} y={FL} width={w} height={h - FL} fill="#4b382a" /><rect x={0} y={FL} width={w} height={5} fill="#8b6a4a" />
        {Array.from({length: 9}, (_, i) => <line key={i} x1={IW + 20 + i * (w - IW) / 9} x2={IW - 40 + i * (w - IW) / 7.5} y1={FL} y2={h} stroke="#3a2b1f" strokeWidth={3} />)}
        {/* lamp */}
        <line x1={w * 0.6} y1={0} x2={w * 0.6} y2={h * 0.2} stroke="#111" strokeWidth={4} />
        <path d={`M${w * 0.6 - 34},${h * 0.24} L${w * 0.6 - 12},${h * 0.2} L${w * 0.6 + 12},${h * 0.2} L${w * 0.6 + 34},${h * 0.24} Z`} fill={IROND} />
        <ellipse cx={w * 0.6} cy={h * 0.245} rx={16} ry={10} fill={mix('#3a3530', '#fff0c8', lit)} />
        {/* the saw and its bench */}
        <Blade x={sx} y={FL - h * 0.2} r={sr} a={spin} />
        <rect x={sx - sr * 1.5} y={FL - h * 0.2 + sr * 0.18} width={sr * 3} height={22} fill="#9c7650" /><rect x={sx - sr * 1.5} y={FL - h * 0.2 + sr * 0.18} width={sr * 3} height={6} fill="#c29a6c" />
        {[-1.35, 1.25].map(k => <rect key={k} x={sx + k * sr} y={FL - h * 0.2 + sr * 0.18 + 22} width={20} height={h * 0.2 - sr * 0.18 - 22} fill="#6a4f37" />)}
        {children}
        <rect width={w} height={h} fill={`url(#${id})`} />
        <rect width={w} height={h} fill="#000" opacity={0.45 * (1 - lit)} />
        {over}
      </g>
      <rect x={0} y={0} width={w} height={h} rx={18} fill="none" stroke={C.line} strokeWidth={3} />
    </g>
  );
};
