// The polar station in 2D, built once and drawn at many scales: the snow ground, huts (with windows, stoves,
// chimneys), the command hut (R2), the bell on its post, the fuel store, the meter, the annunciator board, and the
// fuel gauge R1 at the right edge (with the layer that keeps it steady between scenes). The 3D station is in
// station3d.tsx. No people, no animals, no lanterns: warmth is window light, stove glow and chimney smoke.
import React from 'react';
import {C, FONT, MONO, rgba, rnd, useS} from './kit';
import {clamp01, lerp, mix} from './motifs';
import {SCENES} from './script.mjs';
import {V} from './values';

const ROOF = '#3d2b22', FRAME = '#b98a62', GLASS = '#142033', WARM = '#ffcf7a', IRON = '#2a3038';
const GREY = '#5f6670';

// ---------------------------------------------------------------- ground
/** Snow from y0 down, with a far ridge line and a few soft drifts. */
export const Ground: React.FC<{y0?: number; ridge?: boolean; seed?: string; tint?: number}> = ({y0 = 820, ridge = true, seed = 'g', tint = 0}) => {
  const ridgeD = (() => { let d = `M -20 ${y0}`; for (let x = -20; x <= 1960; x += 60) d += ` L ${x} ${(y0 - 26 - 34 * Math.abs(Math.sin(x * 0.0031 + rnd(seed + 'r') * 5)) - 14 * rnd(seed + x)).toFixed(1)}`; return d + ` L 1960 ${y0} Z`; })();
  const drift = (i: number) => { const y = y0 + 40 + i * 70, ph = rnd(seed + 'd' + i) * 6; let d = `M -20 ${y}`; for (let x = -20; x <= 1960; x += 40) d += ` L ${x} ${(y + Math.sin(x * 0.006 + ph) * 9).toFixed(1)}`; return d; };
  return <g>
    <defs><linearGradient id={'gs' + seed} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mix('#dfe8f2', '#c7d4e3', tint)} /><stop offset="1" stopColor={mix('#8fa4bd', '#60748f', tint)} /></linearGradient></defs>
    {ridge ? <path d={ridgeD} fill="#22324a" opacity={0.9} /> : null}
    <rect x={-20} y={y0} width={1960} height={1100 - y0} fill={`url(#gs${seed})`} />
    {[0, 1, 2, 3].map(i => <path key={i} d={drift(i)} fill="none" stroke="#ffffff" strokeWidth={2} opacity={0.22} />)}
  </g>;
};

// ---------------------------------------------------------------- huts
export type HutP = {
  x: number; y: number; w?: number; h?: number; light?: number; ember?: number; smoke?: number; grey?: number; door?: boolean; win?: number;
  cupola?: boolean; sign?: string; signS?: number; sled?: boolean; seed?: string; crack?: number; pipe?: boolean; glow?: boolean; stilts?: number; f?: number;
};
/** Smoke puffs from (x, y): amount 0..1. A function of the frame only. */
export const Smoke: React.FC<{x: number; y: number; amount: number; f: number; s?: number; seed?: string; uneven?: number}> = ({x, y, amount, f, s = 1, seed = 's', uneven = 0}) => {
  if (amount <= 0) return null;
  return <g>{Array.from({length: 7}, (_, i) => {
    const ph = ((f / 30) * 0.32 + i / 7 + rnd(seed + i) * 0.05) % 1;
    const gust = uneven ? 0.4 + 0.6 * Math.abs(Math.sin((f / 30) * 2.3 + Math.floor(ph * 3 + i) * 1.7)) : 1;
    const px = x + (Math.sin(ph * 4 + i) * 8 + ph * 46) * s, py = y - ph * 150 * s, r = (7 + ph * 24) * s * (uneven ? gust : 1);
    return <circle key={i} cx={px} cy={py} r={r} fill="#d8e1ec" opacity={amount * (1 - ph) * 0.5 * Math.min(1, ph * 6) * gust} />;
  })}</g>;
};
/** A hut seen from the front: timber walls, a gable roof under snow, lit or dark windows, a stovepipe. (x, y) is the middle of its base. */
export const Hut: React.FC<HutP> = ({x, y, w = 300, h = 190, light = 1, ember = 0, smoke = 0, grey = 0, door = true, win = 1, cupola, sign, signS = 22, sled, seed = 'h', crack = 0, pipe = true, glow = true, stilts = 0, f}) => {
  const S = useS();
  const fr = f ?? S.f;
  const g = (c: string) => mix(c, GREY, grey);
  const by = y - stilts, L = x - w / 2, R = x + w / 2, T = by - h, rh = w * 0.3, o = w * 0.07;
  const apex = T - rh;
  const ww = Math.min(w * 0.2, h * 0.36), wy = T + h * 0.22;
  const doorW = w * 0.2, doorX = door ? x + w * 0.18 : 0;
  const wins = Array.from({length: win}, (_, i) => door ? L + w * 0.12 + i * (ww + w * 0.06) : x - ((win - 1) * (ww + w * 0.08)) / 2 - ww / 2 + i * (ww + w * 0.08));
  const pX = x + w * 0.26, pY = apex + rh * 0.52 + 4, pTop = pY - rh * 0.75;
  const glass = mix(GLASS, WARM, light);
  const id = 'hut' + seed;
  return <g>
    <defs>
      <radialGradient id={id + 'h'}><stop offset="0" stopColor={WARM} stopOpacity={0.55} /><stop offset="1" stopColor={WARM} stopOpacity={0} /></radialGradient>
      <linearGradient id={id + 'e'} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={C.ember} stopOpacity={0.95} /><stop offset="0.45" stopColor={C.ember} stopOpacity={0.25} /><stop offset="1" stopColor={C.ember} stopOpacity={0} /></linearGradient>
    </defs>
    {/* light spilling onto the snow */}
    {glow && light > 0 ? <ellipse cx={x} cy={y + 14} rx={w * 0.75} ry={w * 0.09} fill={WARM} opacity={0.2 * light * (1 - grey)} /> : null}
    {/* drift at the base */}
    <path d={`M ${L - w * 0.18} ${y + 8} Q ${L} ${y - 18} ${x} ${y - 4} Q ${R} ${y - 22} ${R + w * 0.2} ${y + 8} Z`} fill="#e3ebf4" opacity={0.95} />
    {stilts > 0 ? [L + w * 0.08, R - w * 0.08, L + w * 0.36, R - w * 0.36].map((sx, i) => <rect key={i} x={sx - 6} y={by} width={12} height={stilts} fill={g('#4b3a2e')} />) : null}
    {sled ? <g>{[L + w * 0.02, R - w * 0.24].map((sx, i) => <rect key={i} x={sx} y={by - 2} width={w * 0.22} height={14} fill={g('#4b3a2e')} />)}
      <path d={`M ${L - w * 0.1} ${by + 12} H ${R + w * 0.04} Q ${R + w * 0.14} ${by + 12} ${R + w * 0.14} ${by - 8}`} fill="none" stroke={g('#9aa7b6')} strokeWidth={7} strokeLinecap="round" /></g> : null}
    {/* walls and planks */}
    <rect x={L} y={T} width={w} height={h - (sled ? 2 : 0)} fill={g(C.timber)} />
    {Array.from({length: Math.floor(h / 19)}, (_, i) => <line key={i} x1={L} x2={R} y1={T + 19 * (i + 1)} y2={T + 19 * (i + 1)} stroke={g('#6a4329')} strokeWidth={2} />)}
    <polygon points={`${L},${T} ${x},${apex} ${R},${T}`} fill={g('#7b5034')} />
    {Array.from({length: 4}, (_, i) => { const yy = T - (i + 1) * rh / 5; const hw = (w / 2) * (1 - (i + 1) / 5); return <line key={i} x1={x - hw} x2={x + hw} y1={yy} y2={yy} stroke={g('#5f3d27')} strokeWidth={2} />; })}
    <rect x={L} y={T} width={10} height={h} fill={g('#5d3b26')} /><rect x={R - 10} y={T} width={10} height={h} fill={g('#5d3b26')} />
    {/* windows */}
    {wins.map((wx, i) => <g key={i}>
      {light > 0 ? <circle cx={wx + ww / 2} cy={wy + ww / 2} r={ww * 1.5} fill={`url(#${id}h)`} opacity={light * (1 - grey)} /> : null}
      <rect x={wx - 6} y={wy - 6} width={ww + 12} height={ww + 12} rx={3} fill={g(FRAME)} />
      <rect x={wx} y={wy} width={ww} height={ww} fill={g(glass)} />
      {ember > 0 ? <rect x={wx} y={wy} width={ww} height={ww} fill={`url(#${id}e)`} opacity={ember} /> : null}
      <line x1={wx + ww / 2} x2={wx + ww / 2} y1={wy} y2={wy + ww} stroke={g(FRAME)} strokeWidth={4} />
      <line x1={wx} x2={wx + ww} y1={wy + ww / 2} y2={wy + ww / 2} stroke={g(FRAME)} strokeWidth={4} />
      <path d={`M ${wx - 8} ${wy - 6} Q ${wx + ww / 2} ${wy - 16} ${wx + ww + 8} ${wy - 6}`} fill="none" stroke={C.snow} strokeWidth={6} strokeLinecap="round" />
    </g>)}
    {door ? <g><rect x={doorX - doorW / 2} y={by - h * 0.62} width={doorW} height={h * 0.62} fill={g('#5a3824')} stroke={g('#3b2416')} strokeWidth={3} />
      {[1, 2, 3].map(i => <line key={i} x1={doorX - doorW / 2 + (doorW / 4) * i} x2={doorX - doorW / 2 + (doorW / 4) * i} y1={by - h * 0.62} y2={by} stroke={g('#43291a')} strokeWidth={2} />)}
      <circle cx={doorX + doorW * 0.3} cy={by - h * 0.3} r={4} fill={g('#c9a26a')} /></g> : null}
    {sign ? <g><rect x={x - Math.max(w * 0.3, sign.length * signS * 0.32 + 14)} y={T + 8} width={2 * Math.max(w * 0.3, sign.length * signS * 0.32 + 14)} height={signS + 12} rx={4} fill={g('#d9c7a6')} stroke={g('#6a4a30')} strokeWidth={2} />
      <text x={x} y={T + 8 + signS * 0.9 + 2} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={signS} fill={g(C.ink)} letterSpacing={1}>{sign}</text></g> : null}
    {/* stovepipe and smoke */}
    {pipe ? <g><rect x={pX - w * 0.03} y={pTop} width={w * 0.06} height={pY - pTop} fill={g(IRON)} /><rect x={pX - w * 0.045} y={pTop - 8} width={w * 0.09} height={10} rx={2} fill={g('#3b434d')} />
      <Smoke x={pX} y={pTop - 10} amount={smoke * (1 - grey)} f={fr} s={w / 300} seed={seed} /></g> : null}
    {/* roof under snow */}
    <polyline points={`${L - o},${T + o * 0.55} ${x},${apex - o * 0.62} ${R + o},${T + o * 0.55}`} fill="none" stroke={g(ROOF)} strokeWidth={w * 0.05} strokeLinejoin="miter" />
    <polyline points={`${L - o * 1.05},${T + o * 0.1} ${x},${apex - o * 1.25} ${R + o * 1.05},${T + o * 0.1}`} fill="none" stroke={C.snow} strokeWidth={w * 0.045} strokeLinejoin="round" strokeLinecap="round" />
    {Array.from({length: 7}, (_, i) => { const t = (i + 0.5) / 7, sx = lerp(L - o, R + o, t), sy = (t < 0.5 ? lerp(T + o * 0.1, apex - o * 1.25, t * 2) : lerp(apex - o * 1.25, T + o * 0.1, (t - 0.5) * 2)) + w * 0.02;
      return <ellipse key={i} cx={sx} cy={sy} rx={w * 0.05} ry={w * 0.018} fill="#cfdbe8" opacity={0.85} />; })}
    {cupola ? <g><rect x={x - w * 0.08} y={apex - w * 0.16} width={w * 0.16} height={w * 0.12} fill={g('#6f4831')} />
      <rect x={x - w * 0.045} y={apex - w * 0.135} width={w * 0.09} height={w * 0.07} fill={g(glass)} />
      {ember > 0 ? <rect x={x - w * 0.045} y={apex - w * 0.135} width={w * 0.09} height={w * 0.07} fill={`url(#${id}e)`} opacity={ember * 0.7} /> : null}
      <polygon points={`${x - w * 0.11},${apex - w * 0.155} ${x},${apex - w * 0.23} ${x + w * 0.11},${apex - w * 0.155}`} fill={C.snow} /></g> : null}
    {crack > 0 ? <path d={`M ${x - w * 0.3} ${by} l 8 -${h * 0.18} l -10 -${h * 0.14} l 12 -${h * 0.2} l -6 -${h * 0.16} l 10 -${h * 0.18}`} fill="none" stroke="#1a1410" strokeWidth={3} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp01(crack)} /> : null}
  </g>;
};
/** R2, the command hut: the processor. Awake: windows lit, stove burning. Asleep: windows dark, stove banked to embers. */
export const CommandHut: React.FC<{x: number; y: number; w?: number; awake: number; smoke?: number; seed?: string; f?: number; sign?: boolean}> = ({x, y, w = 360, awake, smoke, seed = 'cmd', f, sign = true}) => (
  <Hut x={x} y={y} w={w} h={w * 0.6} win={2} light={awake} ember={(1 - awake) * 0.8} smoke={smoke ?? awake * 0.9} cupola sign={sign ? 'COMMAND' : undefined} signS={Math.max(20, w * 0.065)} seed={seed} f={f} />
);

// ---------------------------------------------------------------- the stove
/** A pot-bellied stove; (x, y) is the middle of its base. flame 0..1 sizes the fire; ember 0..1 a banked glow. */
export const Stove: React.FC<{x: number; y: number; s?: number; flame?: number; ember?: number; seed?: string; f?: number; pipe?: number}> = ({x, y, s = 1, flame = 1, ember = 0, seed = 'st', f, pipe = 120}) => {
  const S = useS();
  const fr = f ?? S.f;
  const fl = (k: number) => 1 + 0.06 * Math.sin(fr * 0.5 + k * 2.1 + rnd(seed) * 6) + 0.04 * Math.sin(fr * 0.83 + k);
  const fh = 78 * flame;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <defs><radialGradient id={'sg' + seed}><stop offset="0" stopColor={C.ember} stopOpacity={0.6} /><stop offset="1" stopColor={C.ember} stopOpacity={0} /></radialGradient></defs>
    {flame + ember > 0 ? <ellipse cx={0} cy={-70} rx={170} ry={130} fill={`url(#sg${seed})`} opacity={0.35 + 0.6 * Math.max(flame, ember * 0.5)} /> : null}
    <rect x={-12} y={-240 - pipe} width={24} height={pipe + 40} fill={IRON} />
    <path d="M -40 -6 L -52 0 M 40 -6 L 52 0" stroke={IRON} strokeWidth={10} strokeLinecap="round" />
    <path d="M -64 -24 Q -84 -110 -50 -180 L 50 -180 Q 84 -110 64 -24 Z" fill="#323944" stroke="#151a20" strokeWidth={4} />
    <rect x={-70} y={-30} width={140} height={22} rx={6} fill="#262c34" />
    <rect x={-58} y={-200} width={116} height={24} rx={6} fill="#262c34" />
    <path d="M -50 -170 Q -66 -110 -48 -50" fill="none" stroke="#5b6573" strokeWidth={5} opacity={0.6} />
    {/* the door with its window */}
    <rect x={-38} y={-138} width={76} height={86} rx={10} fill="#11151b" stroke="#4a525e" strokeWidth={4} />
    <clipPath id={'sc' + seed}><rect x={-34} y={-134} width={68} height={78} rx={8} /></clipPath>
    <g clipPath={`url(#sc${seed})`}>
      {ember > 0 ? <rect x={-34} y={-76} width={68} height={22} fill={C.ember} opacity={0.5 + 0.4 * ember} /> : null}
      {ember > 0 ? [0, 1, 2, 3].map(i => <circle key={i} cx={-24 + i * 16} cy={-62} r={5} fill="#ffb15e" opacity={ember * (0.6 + 0.4 * Math.sin(fr * 0.2 + i))} />) : null}
      {flame > 0 ? [[-14, 0.8, C.ember], [12, 0.85, C.ember], [0, 1, '#ffb347'], [0, 0.6, '#ffe39a']].map(([dx, k, col], i) => {
        const hh = fh * (k as number) * fl(i), ww = 26 * (k as number);
        return <path key={i} d={`M ${(dx as number) - ww} -56 Q ${(dx as number) - ww} ${-56 - hh * 0.6} ${dx} ${-56 - hh} Q ${(dx as number) + ww} ${-56 - hh * 0.6} ${(dx as number) + ww} -56 Z`} fill={col as string} opacity={0.92} />;
      }) : null}
    </g>
  </g>;
};

// ---------------------------------------------------------------- the bell
/** The night bell on its post; ring 0..1 is the progress of one ring (0: still). */
export const Bell: React.FC<{x: number; y: number; s?: number; ring?: number; lit?: number}> = ({x, y, s = 1, ring = 0, lit = 0}) => {
  const a = ring > 0 && ring < 1 ? Math.sin(ring * Math.PI * 7) * 24 * (1 - ring) : 0;
  const bronze = mix('#b07a34', '#ffd48a', lit);
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-8} y={-260} width={16} height={262} fill={C.timber} /><rect x={-60} y={-262} width={120} height={16} rx={3} fill="#6a4329" />
    <path d="M -64 -264 L 0 -300 L 64 -264" fill="none" stroke={C.snow} strokeWidth={8} strokeLinecap="round" />
    <g transform={`rotate(${a}, 0, -246)`}>
      <line x1={0} y1={-246} x2={0} y2={-232} stroke="#2a2a2a" strokeWidth={4} />
      <path d="M -30 -168 Q -32 -232 0 -234 Q 32 -232 30 -168 L 40 -158 L -40 -158 Z" fill={bronze} stroke="#6b4a1c" strokeWidth={3} />
      <path d="M -18 -214 Q -20 -190 -22 -172" stroke="#ffe7b0" strokeWidth={4} opacity={0.5 + 0.5 * lit} fill="none" />
      <circle cx={Math.sin(a * Math.PI / 180) * -10} cy={-152} r={7} fill="#5a3d16" />
    </g>
    {ring > 0 && ring < 1 ? [1, 2, 3].map(k => <path key={k} d={`M ${44 + k * 18} -220 Q ${58 + k * 22} -196 ${44 + k * 18} -172 M ${-44 - k * 18} -220 Q ${-58 - k * 22} -196 ${-44 - k * 18} -172`} fill="none" stroke={C.amber} strokeWidth={4} strokeLinecap="round" opacity={clamp01(1.6 - ring * 2 - k * 0.15)} />) : null}
  </g>;
};

// ---------------------------------------------------------------- the fuel store
/** The fuel store on stilts: a horizontal tank with an amber band. (x, y) is the middle of its base. */
export const FuelStore: React.FC<{x: number; y: number; s?: number; label?: boolean}> = ({x, y, s = 1, label = true}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -150 8 Q 0 -16 150 8 Z" fill="#e3ebf4" />
    {[-110, -40, 40, 110].map(lx => <rect key={lx} x={lx - 6} y={-110} width={12} height={112} fill="#4b3a2e" />)}
    <path d="M -116 -60 L 116 -60 M -116 -30 L 116 -30" stroke="#4b3a2e" strokeWidth={6} />
    <rect x={-150} y={-230} width={300} height={124} rx={62} fill="#9aa8b8" stroke="#55657a" strokeWidth={4} />
    <rect x={-150} y={-188} width={300} height={34} fill={C.amber} />
    <rect x={-132} y={-222} width={264} height={10} rx={5} fill="#d8e2ec" opacity={0.6} />
    <path d="M -140 -232 Q 0 -262 140 -232" fill="none" stroke={C.snow} strokeWidth={12} strokeLinecap="round" />
    {label ? <text x={0} y={-162} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill={C.ink} letterSpacing={3}>FUEL</text> : null}
  </g>
);

// ---------------------------------------------------------------- the meter
export const DIAL: Record<string, number> = {OFF: -110, V: -55, '10 A': 15, mA: 55, 'µA': 100};
/** A bench multimeter, 360 x 560 at s = 1, top-left at (x, y). angle: the range pointer, degrees (see DIAL). */
export const Meter: React.FC<{x: number; y: number; s?: number; text: string; unit?: string; angle?: number; fuse?: number; red?: 'V' | 'A' | 'none'; dim?: number; children?: React.ReactNode; lcd?: React.ReactNode}> = ({x, y, s = 1, text, unit = '', angle = DIAL.mA, fuse, red = 'A', dim = 0, children, lcd}) => {
  const sock = (sx: number, l: string, c: string) => <g><circle cx={sx} cy={480} r={20} fill="#0d131d" stroke={c} strokeWidth={4} /><text x={sx} y={528} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={20} fill={C.dim}>{l}</text></g>;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-14} y={-14} width={388} height={588} rx={40} fill="#16202f" />
    <rect x={0} y={0} width={360} height={560} rx={30} fill="#26364d" stroke="#53698a" strokeWidth={3} />
    <rect x={26} y={26} width={308} height={128} rx={10} fill="#0d131d" />
    <rect x={34} y={34} width={292} height={112} rx={6} fill={mix('#c5d7de', '#3b4650', dim)} />
    {lcd ?? <><text x={268} y={118} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={66} fill="#16202c">{text}</text>
      <text x={316} y={118} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={26} fill="#16202c">{unit}</text></>}
    {/* range dial */}
    <circle cx={180} cy={300} r={92} fill="#1b2638" stroke="#53698a" strokeWidth={3} />
    {Object.entries(DIAL).map(([l, a]) => { const r = 124, ax = 180 + Math.sin(a * Math.PI / 180) * r, ay = 300 - Math.cos(a * Math.PI / 180) * r;
      return <text key={l} x={ax} y={ay + 8} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill={C.snow}>{l}</text>; })}
    <g transform={`rotate(${angle}, 180, 300)`}><circle cx={180} cy={300} r={62} fill="#33445e" /><rect x={172} y={220} width={16} height={84} rx={8} fill={C.snow} /></g>
    {fuse !== undefined ? <g><rect x={262} y={392} width={72} height={26} rx={12} fill={fuse > 0 ? '#3a3f46' : '#c9dbe6'} stroke="#8796a8" strokeWidth={3} opacity={0.95} />
      <line x1={270} x2={326} y1={405} y2={405} stroke={fuse > 0 ? '#1a1d22' : '#7a8794'} strokeWidth={3} strokeDasharray={fuse > 0 ? '10 8' : undefined} />
      <text x={298} y={384} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={20} fill={C.dim}>fuse</text></g> : null}
    {sock(56, '10 A', red === 'A' ? '#53698a' : '#53698a')}{sock(140, 'mA µA', red === 'A' ? C.red : '#53698a')}{sock(222, 'COM', '#1a1a1a')}{sock(304, 'V', red === 'V' ? C.red : '#53698a')}
    {children}
  </g>;
};
/** Where a meter socket is on screen (centre), for drawing leads. */
export const sockAt = (x: number, y: number, s: number, which: '10A' | 'A' | 'COM' | 'V'): [number, number] => [x + s * ({'10A': 56, A: 140, COM: 222, V: 304}[which]), y + s * 480];

// ---------------------------------------------------------------- the annunciator board
/** A wooden board with drop-flags; drop[i] 0 (up) .. 1 (dropped, showing red). (x, y) top-left; 300 x 250 at s = 1. */
export const Annunciator: React.FC<{x: number; y: number; s?: number; drop: number[]; labels?: string[][]}> = ({x, y, s = 1, drop, labels = [['0x01', 'slow timer'], ['0x02', 'converter']]}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={0} y={0} width={300} height={250} rx={12} fill="#6b4329" stroke="#3b2416" strokeWidth={4} />
    {[0, 1, 2, 3, 4, 5].map(i => <line key={i} x1={8} x2={292} y1={30 + i * 38} y2={30 + i * 38} stroke="#5a371f" strokeWidth={2} />)}
    {labels.map(([hex, name], i) => {
      const cx = 78 + i * 144, p = clamp01(drop[i] ?? 0);
      return <g key={i}>
        <rect x={cx - 56} y={34} width={112} height={126} rx={8} fill="#1b1410" stroke="#c9a26a" strokeWidth={3} />
        <rect x={cx - 50} y={40} width={100} height={114} rx={5} fill={C.red} opacity={p} />
        <text x={cx} y={108} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.snow} opacity={p}>{hex}</text>
        {/* the flag: a plate hinged at its bottom edge that falls forward */}
        <g transform={`translate(${cx},154) scale(1, ${Math.cos(p * Math.PI * 0.5)})`}><rect x={-50} y={-114} width={100} height={114} rx={5} fill="#d9c7a6" stroke="#8a6a44" strokeWidth={2} />
          <text x={0} y={-48} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.ink}>{hex}</text></g>
        <text x={cx} y={200} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.snow}>{name}</text>
      </g>;
    })}
  </g>
);
/** The cause word as eight bit cells. */
export const Bits: React.FC<{x: number; y: number; bits: string; s?: number; hot?: number}> = ({x, y, bits, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {bits.split('').map((b, i) => <g key={i}><rect x={i * 38 + (i >= 4 ? 12 : 0)} y={0} width={32} height={46} rx={6} fill={b === '1' ? rgba(C.red, 0.85) : '#0d1626'} stroke={b === '1' ? C.red : C.line} strokeWidth={2} />
      <text x={i * 38 + (i >= 4 ? 12 : 0) + 16} y={33} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.snow}>{b}</text></g>)}
  </g>
);

// ---------------------------------------------------------------- R1 the fuel gauge
/** The fuel gauge: a tall sight-glass in a steel frame, amber fuel up to `level` (0..1). Top-left at (x, y). */
export const Gauge: React.FC<{x?: number; y?: number; w?: number; h?: number; level: number; o?: number; ghost?: boolean; label?: string; cap?: React.ReactNode; band?: [number, number]; id?: string}> = ({x = 1784, y = 150, w = 92, h = 820, level, o = 1, ghost, label = 'FUEL', cap, band, id = 'r1'}) => {
  const tx = x + 16, tw = w - 32, ty = y + 54, th = h - 92, lv = clamp01(level);
  const fy = ty + th * (1 - lv);
  return <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}}>
    <defs>
      <linearGradient id={id + 'f'} x1="0" x2="1"><stop offset="0" stopColor="#a8761f" /><stop offset="0.4" stopColor={C.amber} /><stop offset="0.7" stopColor="#f0c76c" /><stop offset="1" stopColor="#a8761f" /></linearGradient>
      <linearGradient id={id + 'g'} x1="0" x2="1"><stop offset="0" stopColor="#ffffff" stopOpacity={0.12} /><stop offset="0.3" stopColor="#ffffff" stopOpacity={0.28} /><stop offset="0.45" stopColor="#ffffff" stopOpacity={0} /></linearGradient>
    </defs>
    <rect x={x} y={y} width={w} height={h} rx={Math.min(18, w / 4)} fill={ghost ? 'none' : '#1a2536'} stroke={ghost ? rgba(C.dim, 0.6) : '#5b6f8c'} strokeWidth={3} strokeDasharray={ghost ? '10 8' : undefined} />
    {!ghost ? <><circle cx={x + 12} cy={y + 12} r={4} fill="#7a8ba3" /><circle cx={x + w - 12} cy={y + 12} r={4} fill="#7a8ba3" /><circle cx={x + 12} cy={y + h - 12} r={4} fill="#7a8ba3" /><circle cx={x + w - 12} cy={y + h - 12} r={4} fill="#7a8ba3" /></> : null}
    <text x={x + w / 2} y={y + 36} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} letterSpacing={2} fill={ghost ? C.dim : C.amber}>{label}</text>
    <rect x={tx} y={ty} width={tw} height={th} rx={tw / 2.4} fill={ghost ? rgba('#0b1422', 0.4) : '#0b1422'} stroke="#7e93b0" strokeWidth={2} />
    {lv > 0 ? <rect x={tx + 3} y={fy} width={tw - 6} height={ty + th - fy - 3} rx={Math.min((tw - 6) / 2.4, (ty + th - fy - 3) / 2)} fill={`url(#${id}f)`} opacity={ghost ? 0.55 : 1} /> : null}
    {lv > 0.01 ? <rect x={tx + 3} y={fy} width={tw - 6} height={4} rx={2} fill="#ffe3a0" opacity={ghost ? 0.5 : 0.9} /> : null}
    {band ? <rect x={tx - 4} y={ty + th * (1 - band[1])} width={tw + 8} height={th * (band[1] - band[0])} fill="none" stroke={C.ice} strokeWidth={3} strokeDasharray="8 6" /> : null}
    <rect x={tx} y={ty} width={tw} height={th} rx={tw / 2.4} fill={`url(#${id}g)`} />
    {Array.from({length: 11}, (_, i) => <line key={i} x1={tx + tw - (i % 5 === 0 ? 14 : 8)} x2={tx + tw} y1={ty + th * i / 10} y2={ty + th * i / 10} stroke="#c9d5e3" strokeWidth={2} opacity={0.7} />)}
    <text x={x + w / 2} y={y + h - 12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} fill={C.dim}>E</text>
    <polygon points={`${tx - 2},${fy} ${tx - 14},${fy - 9} ${tx - 14},${fy + 9}`} fill={ghost ? C.dim : C.snow} />
    {cap}
  </svg>;
};

// which scenes draw R1 themselves, and which hide it (code slides)
export const GAUGE_OWN = ['S0001', 'S0301', 'S0304', 'S0305', 'S0901'];
export const GAUGE_HIDE = ['S0701', 'S0702', 'S0703'];
const showsEdge = (id: string | undefined, end: boolean) => !!id && !GAUGE_HIDE.includes(id) && (!GAUGE_OWN.includes(id) || (end && id === 'S0001'));
/** R1 held steady at the right edge across scenes; it fades only where the neighbouring scene hides it or draws its own. */
export const GaugeLayer: React.FC<{id: string; f: number; dur: number; still?: boolean}> = ({id, f, dur, still}) => {
  if (GAUGE_HIDE.includes(id) || GAUGE_OWN.includes(id)) return null;
  const i = SCENES.findIndex((s: any) => s.id === id), prev = SCENES[i - 1] as any, next = SCENES[i + 1] as any, me = SCENES[i] as any;
  const fadeIn = !still && !(prev && prev.ch === me.ch && showsEdge(prev.id, true));
  const fadeOut = !still && !(next && next.ch === me.ch && showsEdge(next.id, false));
  const o = (fadeIn ? clamp01(f / 9) : 1) * (fadeOut ? clamp01((dur - 1 - f) / 7) : 1);
  return <Gauge level={V.gauge.winter} o={o} />;
};
