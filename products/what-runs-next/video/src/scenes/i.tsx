// Chapters 6 and 7: S0601 the corner from above; S0602 folding the map; S0603 a bicycle waits; S0701 towards morning.
import React from 'react';
import {C, FONT, MONO, rgba, useS, Ring, rnd} from '../kit';
import {Illus} from '../fx';
import {D, MAIN, AMBER, FAULT, LIGHT, IRQ} from '../palette';
import {V, St} from '../values';
import {SvgL, Head, Panel, Lab, Stoplight, PegBoard, ez, lin, win, pulse, lerp, clamp01, easeIO, KK} from '../motifs';
import {House, StreetBack, Night, Lantern, Stars, Fade, TopFade, Glow, Dog, Bowl, Gate, Tree, useUid, Light} from '../town';
import {Chip, B} from './a';
import {Booth, StateBox} from './b';
import {lane, GroundTile, SG} from './g';

const X6 = V.crossroads;
type Dir = 'N' | 'E' | 'S' | 'W';
const DIRS: Dir[] = ['N', 'E', 'S', 'W'];
const pairOf = (d: Dir) => (d === 'N' || d === 'S' ? 0 : 1);

// ================================================================ the corner, straight down
const HALF = 420, RW = 118; // half the map, and half a road
const roof = (x: number, y: number, w: number, h: number, c: string, k: number) => <g key={k}>
  <rect x={x + 8} y={y + 10} width={w} height={h} fill="#00000038" /><rect x={x} y={y} width={w} height={h} fill={c} />
  {w > h ? <g><path d={`M ${x} ${y} L ${x + h / 2} ${y + h / 2} H ${x + w - h / 2} L ${x + w} ${y} Z`} fill="#ffffff22" /><path d={`M ${x} ${y + h} L ${x + h / 2} ${y + h / 2} H ${x + w - h / 2} L ${x + w} ${y + h} Z`} fill="#00000026" /></g>
    : <g><path d={`M ${x} ${y} L ${x + w / 2} ${y + w / 2} V ${y + h - w / 2} L ${x} ${y + h} Z`} fill="#ffffff22" /><path d={`M ${x + w} ${y} L ${x + w / 2} ${y + w / 2} V ${y + h - w / 2} L ${x + w} ${y + h} Z`} fill="#00000026" /></g>}
  <rect x={x} y={y} width={w} height={h} fill="none" stroke="#00000045" strokeWidth={3} /><rect x={x + w * 0.2} y={y + h * 0.18} width={18} height={18} fill="#9b6a56" stroke="#4b2f1e" strokeWidth={3} />
</g>;
const treeTop = (x: number, y: number, r: number, k: number) => <g key={k}><circle cx={x + 5} cy={y + 7} r={r} fill="#00000035" /><circle cx={x} cy={y} r={r} fill={D.leafDark} /><circle cx={x - r * 0.15} cy={y - r * 0.15} r={r * 0.74} fill={D.leaf} /><circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.36} fill={D.leafHi} /></g>;
const ROOFS = ['#5d6884', '#a2583f', '#6c4a4c', '#485468', '#6a5a6e', '#8a6a4a'];
/** One quarter block: pavement, roofs, trees. (sx, sy) says which corner. */
const Block: React.FC<{sx: 1 | -1; sy: 1 | -1; seed: number}> = ({sx, sy, seed}) => {
  const a = RW + 34, b = HALF; // pavement edge to map edge
  const X = (v: number, w: number) => (sx > 0 ? v : -v - w), Y = (v: number, h: number) => (sy > 0 ? v : -v - h);
  const bx: [number, number, number, number][] = [[a + 12, a + 12, 118, 84], [a + 144, a + 12, 108, 148], [a + 12, a + 112, 84, 140], [a + 112, a + 176, 140, 78]];
  return <g><rect x={X(RW, b - RW)} y={Y(RW, b - RW)} width={b - RW} height={b - RW} fill={D.pave} /><rect x={X(RW, 12)} y={Y(RW, b - RW)} width={12} height={b - RW} fill={D.kerb} /><rect x={X(RW, b - RW)} y={Y(RW, 12)} width={b - RW} height={12} fill={D.kerb} /><rect x={X(a, b - a)} y={Y(a, b - a)} width={b - a} height={b - a} fill={D.grass} />
    {bx.map(([x, y, w, h], k) => roof(X(x, w), Y(y, h), w, h, ROOFS[(k + seed) % ROOFS.length], k))}{treeTop(sx * (a + 122), sy * (a + 128), 25, 9)}</g>;
};
/** The place a car waits (its sensor), and where its light stands. Cars keep right. */
const SENS: Record<Dir, [number, number]> = {N: [-58, -206], S: [58, 206], E: [206, -58], W: [-206, 58]};
const POST: Record<Dir, [number, number]> = {N: [-172, -318], S: [172, 200], E: [262, -290], W: [-262, 172]};
const Paper: React.FC<{names?: number; sensors?: number; hot?: Partial<Record<Dir, number>>}> = ({names = 0, sensors = 1, hot = {}}) => <g>
  <rect x={-HALF} y={-HALF} width={2 * HALF} height={2 * HALF} fill="#8b867f" />
  {Array.from({length: 120}, (_, k) => { const v = k < 60, u = -HALF + 2 + (k % 60) / 60 * (2 * HALF - 24), w = -RW + 12 + rnd('pr' + k) * (2 * RW - 36); return <rect key={k} x={v ? w : u} y={v ? u : w} width={22} height={13} rx={5} fill={k % 3 ? '#95908a' : '#807b75'} />; })}
  {[[1, 1, 0], [1, -1, 2], [-1, 1, 3], [-1, -1, 5]].map(([x, y, s]) => <Block key={s} sx={x as 1} sy={y as 1} seed={s} />)}
  <g stroke="#f0e6cc" strokeWidth={7} strokeDasharray="26 20"><path d={`M 0 ${-HALF} V ${-RW - 56} M 0 ${RW + 56} V ${HALF} M ${-HALF} 0 H ${-RW - 56} M ${RW + 56} 0 H ${HALF}`} /></g>
  <g stroke="#f0e6cc" strokeWidth={10}><path d={`M ${-RW + 8} ${-RW - 16} H -6 M 6 ${RW + 16} H ${RW - 8} M ${RW + 16} ${-RW + 8} V -6 M ${-RW - 16} 6 V ${RW - 8}`} /></g>
  {DIRS.map((d, i) => { const p = clamp01(sensors * 4 - i), h = hot[d] || 0; return p <= 0 ? null : <g key={d} transform={`translate(${SENS[d][0]},${SENS[d][1]})`}><circle r={44} fill={h ? rgba(MAIN, 0.4 * h) : '#00000022'} /><circle r={44} fill="none" stroke={h ? '#a9f1f3' : '#f6ecd2'} strokeWidth={8} strokeDasharray={`${276 * p} 300`} transform="rotate(-90)" /><circle r={27} fill="none" stroke={h ? '#a9f1f3' : '#f6ecd2'} strokeWidth={4} opacity={p} /></g>; })}
  {names > 0 ? <g opacity={names} fontFamily={FONT} fontWeight={800} fontSize={38} fill="#fff4d6" textAnchor="middle" letterSpacing={2}><text transform="translate(74,-288) rotate(-90)" y={0}>north–south</text><text x={300} y={84}>east–west</text></g> : null}
</g>;
const LITE: React.FC<{d: Dir; lit: St | null; drop?: number; o?: number; s?: number}> = ({d, lit, drop = 1, o = 1, s = 0.42}) => { const [x, y] = POST[d]; return drop <= 0 ? null : <g opacity={o * Math.min(1, drop * 2)} transform={`translate(${x},${y}) rotate(${(1 - drop) * (d === 'N' || d === 'W' ? -80 : 80)} 0 150)`}><ellipse cx={6} cy={s * 350} rx={30} ry={9} fill="#00000050" /><Stoplight x={0} y={0} s={s} lit={lit} name={null} /></g>; };
const Dark: React.FC<{p?: number; hole?: number}> = ({p = 0.42, hole = 0.5}) => { const id = useUid(); return <g><defs><radialGradient id={id}><stop offset={hole} stopColor="#0e1a34" stopOpacity={p * 0.35} /><stop offset="1" stopColor="#0e1a34" stopOpacity={p} /></radialGradient></defs><rect x={-HALF} y={-HALF} width={2 * HALF} height={2 * HALF} fill={`url(#${id})`} /></g>; };

// ================================================================ S0601 Pause: how many lights?
export const S0601: React.FC = () => {
  const S = useS();
  return <>
    <SvgL>
      <rect x={-80} y={-60} width={2080} height={1220} fill="#121a2e" />
      <g transform="translate(560,602)"><rect x={-HALF - 12} y={-HALF - 12} width={2 * HALF + 24} height={2 * HALF + 24} rx={10} fill="#f4ead4" opacity={0.9} /><Paper sensors={ez(S, 'sens', 44)} /><Dark />
        {DIRS.map((d, i) => <LITE key={d} d={d} lit={null} drop={S.on('four', i * 8) ? S.sp('four', i * 8) : 0} />)}</g>
    </SvgL>
    <div style={{position: 'absolute', left: 960, top: 0, width: 960, whiteSpace: 'nowrap'}}><Head>The busiest corner</Head></div>
    <Chip x={1060} y={212} c={AMBER} s={40} o={ez(S, 'four', 12)} t={<><B c={AMBER}>{X6.lights_total}</B> lights: red, yellow, green</>} />
    <Chip x={1060} y={300} c={AMBER} s={40} o={ez(S, 'sens', 12)} t={<><B c={AMBER}>{X6.sensors}</B> sensors: is a car waiting?</>} />
    <div style={{position: 'absolute', left: 1060, top: 430, width: 740, opacity: ez(S, 'q', 14), fontFamily: FONT, fontWeight: 800, fontSize: 58, lineHeight: 1.2, color: C.text}}>How many separate things are you really controlling?</div>
    <Ring x={1430} y={790} r={96} />
    <Illus x={1655} y={984} at={0} />
  </>;
};

// ================================================================ the ring of six states
const BEAD = (i: number) => (-90 + i * 60) * Math.PI / 180;
const beadCol = (n: string) => (n === 'all red' ? LIGHT.Red : n.endsWith('green') ? LIGHT.Green : LIGHT.Yellow);
const StateRing: React.FC<{cx: number; cy: number; R: number; r?: number; p?: number; tok?: number; swell?: number; fs?: number; dial?: number; stuck?: number}> = ({cx, cy, R, r = 58, p = 1, tok = 0, swell = 0, fs = 27, dial = 0, stuck = 0}) => <g>
  <circle cx={cx} cy={cy} r={R} fill="none" stroke="#aab6d2" strokeWidth={6} strokeDasharray={`${2 * Math.PI * R * p} 9999`} transform={`rotate(-90 ${cx} ${cy})`} opacity={0.8} />
  {[0, 1, 2, 3, 4, 5].map(i => p * 6 > i + 0.7 ? <polygon key={i} points="13,0 -11,-13 -11,13" fill="#aab6d2" transform={`translate(${cx + R * Math.cos(BEAD(i + 0.5))},${cy + R * Math.sin(BEAD(i + 0.5))}) rotate(${-90 + (i + 0.5) * 60 + 90})`} /> : null)}
  {X6.cycle.map((n, i) => { const q = clamp01(p * 6 - i), x = cx + R * Math.cos(BEAD(i)), y = cy + R * Math.sin(BEAD(i)); const here = Math.round(((tok % 6) + 6) % 6) % 6 === i && q >= 1; const rr = r * (n === 'all red' ? 1 + 0.2 * swell : 1), [a, b] = n.split(' ');
    return q <= 0 ? null : <g key={i} transform={`translate(${x},${y}) scale(${0.6 + 0.4 * q})`} opacity={q}><circle r={rr + (here ? 14 : 0)} fill={beadCol(n)} opacity={here ? 0.35 : 0} /><circle r={rr} fill="#18213a" stroke={beadCol(n)} strokeWidth={here ? 10 : 6} /><text y={-4} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={fs} fill={C.text}>{a}</text><text y={fs - 4} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={fs} fill={C.text}>{b}</text>
      {dial > 0 && n.endsWith('green') ? <g transform={`translate(${r * 0.8},${-r * 0.82}) scale(${dial})`}><circle r={30} fill="#7c5fd0" stroke="#3a2f66" strokeWidth={5} /><circle r={21} fill="#f3eeff" /><path d="M 0 0 V -15 M 0 0 L 10 5" stroke="#3a2f66" strokeWidth={5} strokeLinecap="round" /><rect x={-7} y={-42} width={14} height={12} rx={3} fill="#3a2f66" /></g> : null}</g>; })}
  {p >= 1 ? (() => { const x = cx + (R - r - 34) * Math.cos(BEAD(tok)), y = cy + (R - r - 34) * Math.sin(BEAD(tok)); return <g transform={`translate(${x},${y}) rotate(${-90 + tok * 60})`}><circle r={21} fill={stuck ? FAULT : '#fff'} stroke={AMBER} strokeWidth={6} /><path d="M 14 -13 L 36 0 L 14 13 Z" fill={AMBER} /></g>; })() : null}
</g>;
const lightsAt = (tok: number): [St, St] => X6.lights[Math.round(((tok % 6) + 6) % 6) % 6];

// ================================================================ S0602 Folding the map
export const S0602: React.FC = () => {
  const S = useS();
  // the far half folds away behind the near half, and north lands on south; opened out; then the right half behind the left, and east lands on west
  const there = (d: number) => easeIO(lin(S, 'two', 34, d)), backAgain = (d: number) => easeIO(lin(S, 'two', 26, d));
  const f1 = there(26), a1 = f1 * (1 - backAgain(72)), f2 = there(110), a2 = f2 * (1 - backAgain(156));
  const sh = easeIO(lin(S, 'draw', 32, -14));
  const cx = 560, cy = 602, k = lerp(1, 0.45, sh);
  const order = 5, steps6 = S.on('go') ? clamp01((S.f - S.at('go')) / (S.at('safe') - S.at('go') - 14)) * 6 : 0;
  const hold = (v: number) => { const b = Math.floor(v), fr = v - b; return b + easeIO(clamp01((fr - 0.55) / 0.45)); };
  const tok = order + (steps6 >= 6 ? 6 : hold(steps6));
  const now: [St, St] = S.on('go', -20) ? lightsAt(Math.round(tok)) : ['Red', 'Red'];
  const ids = {t: useUid(), b: useUid(), l: useUid(), r: useUid()};
  const sheet = <g><Paper names={ez(S, 'ns', 14)} /><Dark /></g>;
  const lights = (which: Dir[]) => which.map(d => <LITE key={d} d={d} lit={now[pairOf(d)]} />);
  const halfOf = (id: string, which: Dir[], sc: string, shade: number) => <g transform={`scale(${sc})`}><g clipPath={`url(#${id})`}>{sheet}{shade > 0 ? <rect x={-HALF} y={-HALF} width={2 * HALF} height={2 * HALF} fill="#0b1222" opacity={shade} /> : null}</g>{lights(which)}</g>;
  const east: Dir[] = f2 > 0 ? [] : ['E'], north: Dir[] = f1 > 0 ? [] : ['N'];
  const fly = (from: Dir, to: Dir, p: number) => p > 0 && p < 1 ? <g transform={`translate(${(POST[to][0] - POST[from][0]) * p},${(POST[to][1] - POST[from][1]) * p})`}>{lights([from])}</g> : null;
  const land = (d: Dir, k0: number) => { const q = S.f >= S.at('two', k0) ? Math.min(1, (S.f - S.at('two', k0)) / 8) * (1 - lin(S, 'ns', 14)) : 0; return q > 0 ? <rect x={POST[d][0] - 48} y={POST[d][1] - 18} width={96} height={178} rx={22} fill="none" stroke={AMBER} strokeWidth={7} opacity={q} /> : null; };
  return <>
    <SvgL>
      <rect x={-80} y={-60} width={2080} height={1220} fill="#121a2e" />
      <defs><clipPath id={ids.t}><rect x={-HALF - 2} y={-HALF - 2} width={2 * HALF + 4} height={HALF + 2} /></clipPath><clipPath id={ids.b}><rect x={-HALF - 2} y={0} width={2 * HALF + 4} height={HALF + 2} /></clipPath><clipPath id={ids.l}><rect x={-HALF - 2} y={-HALF - 2} width={HALF + 2} height={2 * HALF + 4} /></clipPath><clipPath id={ids.r}><rect x={0} y={-HALF - 2} width={HALF + 2} height={2 * HALF + 4} /></clipPath></defs>
      <g transform={`translate(${cx},${cy}) scale(${k})`}>
        {a2 > 0 ? <g>{halfOf(ids.r, ['S'], `${Math.max(0.001, 1 - a2)},1`, 0.55 * a2)}{halfOf(ids.l, ['W'], '1,1', 0)}</g>
          : <g>{halfOf(ids.t, [...north, ...east], `1,${Math.max(0.001, 1 - a1)}`, 0.55 * a1)}{halfOf(ids.b, ['S', 'W'], '1,1', 0)}</g>}
        {a1 > 0 && a1 < 1 ? <path d={`M ${-HALF} 0 H ${HALF}`} stroke="#f4ead4" strokeWidth={5} /> : null}{a2 > 0 && a2 < 1 ? <path d={`M 0 ${-HALF} V ${HALF}`} stroke="#f4ead4" strokeWidth={5} /> : null}
        {fly('N', 'S', f1)}{fly('E', 'W', f2)}{a2 > 0 ? null : land('S', 58)}{land('W', 142)}
      </g>
      {sh > 0 ? <StateRing cx={cx} cy={cy} R={344} r={60} p={ez(S, 'draw', 46)} tok={tok} /> : null}
      {/* the two lights, large, as the token goes round */}
      {sh > 0 ? <g opacity={ez(S, 'draw', 20)}>{[0, 1].map(i => <g key={i}><Stoplight x={[1270, 1610][i]} y={296} s={1.24} lit={now[i]} /><text x={[1270, 1610][i]} y={266} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={C.text}>{X6.pairs[i]}</text></g>)}</g> : null}
    </SvgL>
    <div style={{position: 'absolute', left: 960, top: 0, width: 960, whiteSpace: 'nowrap'}}><Head>Two, not four</Head></div>
    {S.on('two', 70) && sh < 1 ? <div style={{position: 'absolute', left: 1060, top: 230, width: 760, opacity: ez(S, 'two', 14, 70) * (1 - sh), fontFamily: FONT, fontWeight: 600, fontSize: 36, color: C.text, whiteSpace: 'nowrap'}}>Opposite lights always show the same thing.</div> : null}
    {S.on('name') && sh < 1 ? <div style={{position: 'absolute', left: 1060, top: 400, opacity: 1 - sh}}><div style={{fontFamily: FONT, fontWeight: 600, fontSize: 34, color: C.dim, opacity: ez(S, 'name', 12)}}>Name them first</div>{X6.pairs.map((n, i) => <div key={n} style={{marginTop: 16, fontFamily: FONT, fontWeight: 800, fontSize: 64, color: AMBER, opacity: ez(S, i ? 'ew' : 'ns', 12)}}>{n}</div>)}</div> : null}
    {S.on('left') ? <div style={{position: 'absolute', left: 1120, top: 834, display: 'flex', gap: 24, opacity: ez(S, 'left', 12)}}>{['left-turn light?', 'crossing?'].map((t, i) => <div key={t} style={{position: 'relative', fontFamily: FONT, fontWeight: 700, fontSize: 32, color: C.dim, border: `2px dashed ${C.line}`, borderRadius: 12, padding: '8px 20px', opacity: ez(S, 'left', 12, i * 34)}}>{t}<span style={{color: C.text}}>{S.on('left', 90) ? '  none here' : ''}</span></div>)}</div> : null}
    <Chip x={1120} y={920} c={LIGHT.Red} s={34} o={ez(S, 'safe', 12)} t={<>start on <B c={LIGHT.Red}>all red</B>: a safe choice</>} />
    <Illus x={1655} y={996} at={0} />
  </>;
};

// ================================================================ S0603 Then the world arrives
/** A bicycle seen from above, riding right, and the side view its low shadow draws on the road. */
const Bicycle: React.FC<{x: number; y: number; shadow: number; o?: number}> = ({x, y, shadow, o = 1}) => o <= 0 ? null : <g transform={`translate(${x},${y})`} opacity={o}>
  <g transform={`translate(0,8) skewX(${-28}) scale(1,${0.35 + shadow * 1.5})`} stroke="#0c1222" fill="none" strokeWidth={6} opacity={0.62}><circle cx={-34} cy={34} r={24} /><circle cx={34} cy={34} r={24} /><path d="M -34 34 L -10 6 H 24 L 34 34 M -10 6 L 4 36 L 24 6 M -34 34 H 4 M -18 -2 H 0 M 24 6 L 20 -8 H 34" /></g>
  <path d="M -62 0 H -12 M 12 0 H 62" stroke="#1c2130" strokeWidth={12} strokeLinecap="round" /><path d="M -40 0 H 42" stroke={AMBER} strokeWidth={9} /><path d="M 34 -26 Q 44 0 34 26" stroke="#d9dfea" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M -32 -9 Q -8 -6 -6 0 Q -8 6 -32 9 Z" fill="#3a2416" /><circle cx={46} cy={0} r={5} fill="#fff6da" /></g>;
const Car: React.FC<{x: number; y: number; rot?: number; c?: string}> = ({x, y, rot = 0, c = '#c9604f'}) => <g transform={`translate(${x},${y}) rotate(${rot})`}><rect x={-72} y={-36} width={150} height={78} rx={24} fill="#00000040" /><rect x={-76} y={-40} width={150} height={78} rx={24} fill={c} stroke="#2a1a1a" strokeWidth={4} /><path d="M 18 -30 Q 38 0 18 30 L 2 26 V -26 Z" fill="#b9d3e2" /><path d="M -46 -27 Q -56 0 -46 27 L -34 24 V -24 Z" fill="#9fb8c8" /><rect x={-32} y={-28} width={34} height={56} rx={6} fill="#00000022" /><circle cx={66} cy={-24} r={7} fill="#fff6da" /><circle cx={66} cy={22} r={7} fill="#fff6da" /></g>;
export const S0603: React.FC = () => {
  const S = useS();
  const A = (k: KK, d = 0) => S.at(k, d);
  const T = A('trap', 4);
  // the token: stuck on NS green until a timer is clipped on, then round; one slower lap at the all-red beads
  const tok = lane(S.f, [[T, 0], [T + 12, 1], [T + 24, 1], [T + 34, 2], [T + 42, 2], [T + 52, 3], [A('run', 30), 3], [A('run', 42), 4], [A('red', -10), 4], [A('red', 2), 5], [A('clear', 22), 5], [A('clear', 34), 6], [A('easy', 10), 6], [A('easy', 22), 7], [A('easy', 60), 7], [A('easy', 72), 8], [A('easy', 124), 8], [A('easy', 136), 9], [A('easy', 180), 9], [A('easy', 192), 10], [A('easy', 222), 10], [A('easy', 234), 11]]);
  const now = lightsAt(Math.round(tok));
  const shadow = S.on('bike', 40) ? clamp01((S.f - A('bike', 40)) / (T - A('bike', 40))) : 0;
  const bx = lane(S.f, [[A('bike', -10), -HALF - 90], [A('bike', 34), SENS.W[0]], [T + 54, SENS.W[0]], [T + 110, HALF + 120]], true);
  const car = lane(S.f, [[A('run', 26), HALF + 110], [A('red', 4), 130], [A('clear', 16), -HALF - 110]]);
  const car2y = lane(S.f, [[A('red', 4), HALF + 100], [A('red', 40), SENS.S[1] + 14], [A('clear', 38), SENS.S[1] + 14], [A('easy', 2), -HALF - 120]], true);
  const swell = S.on('red') ? ez(S, 'red', 18) : 0;
  const stuck = S.on('forever') && S.f < T ? 1 : 0;
  const id = useUid();
  return <>
    <SvgL>
      <rect x={-80} y={-60} width={2080} height={1220} fill="#121a2e" /><defs><clipPath id={id}><rect x={-HALF} y={-HALF} width={2 * HALF} height={2 * HALF} /></clipPath></defs>
      <g transform="translate(560,602)"><Paper names={0} hot={{S: S.on('red', 34) && S.f < A('easy') ? 1 : 0}} /><Dark p={0.36} />
        <g clipPath={`url(#${id})`}>
          <Bicycle x={bx} y={SENS.W[1]} shadow={shadow} />
          {S.f > A('run', 20) && car > -HALF - 105 ? <Car x={car} y={SENS.E[1]} rot={180} /> : null}
          {S.on('red') ? <Car x={SENS.S[0]} y={car2y} rot={-90} c="#4f86a6" /> : null}
        </g>
        {DIRS.map(d => <LITE key={d} d={d} lit={now[pairOf(d)]} />)}
        {S.on('bike', 44) && S.f < T ? <g transform={`translate(${SENS.W[0]},${SENS.W[1] + 78})`} opacity={ez(S, 'bike', 12, 44)}><rect x={-92} y={-6} width={184} height={46} rx={9} fill="#101729" stroke={FAULT} strokeWidth={3} /><text y={27} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={29} fill={FAULT}>no signal</text></g> : null}
      </g>
      <StateRing cx={1410} cy={657} R={230} r={60} tok={tok} swell={swell} dial={ez(S, 'timer', 16)} stuck={stuck} />
      {stuck ? <text x={1410} y={669} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={38} fill={FAULT} opacity={ez(S, 'forever', 12)}>stuck</text> : null}
    </SvgL>
    <div style={{position: 'absolute', left: 960, top: 0, width: 960, whiteSpace: 'nowrap'}}><Head>Then reality turns up</Head></div>
    <Chip x={1060} y={196} c={MAIN} s={32} o={ez(S, 'timer', 12)} t={<>broken sensor, or a bicycle  →  <B c={MAIN}>a timer on green</B></>} />
    <Chip x={1060} y={266} c={LIGHT.Red} s={32} o={ez(S, 'red', 12)} t={<>cars run the yellow  →  <B c={LIGHT.Red}>a moment of all red</B></>} />
    <Chip x={1060} y={968} c={AMBER} s={32} o={ez(S, 'easy', 14, 116)} t="How would you test this controller?" />
    <Illus x={1655} y={992} at={0} />
  </>;
};

// ================================================================ S0701 Towards morning
export const S0701: React.FC = () => {
  const S = useS();
  const BOOTH = 720, BOARD = 1770, GATEX = 3080, DOGX = 2740, RX = 4010, HOOK = 5060;
  const A = (k: KK, d = 0) => S.at(k, d);
  // one quiet round, left to right; round the ring of road once; then to the hook
  const wx = lane(S.f, [[0, 330], [A('share'), 690], [A('share', 70), 900], [A('states', -10), 1560], [A('states', 60), 1960], [A('dog', -6), 2560], [A('dog', 34), 2560], [A('loop', -14), RX - 380]], false);
  const ringP = clamp01((S.f - A('loop', -14)) / (A('hook', -16) - A('loop', -14)));
  const onRing = S.f >= A('loop', -14) && S.f < A('hook', -16), hk = easeIO(lin(S, 'hook', 46, -16));
  const ang = Math.PI + ringP * 2 * Math.PI;
  const lw = hk > 0 ? lerp(RX - 380, HOOK, hk) : onRing ? RX + 380 * Math.cos(ang) : wx;
  const cam = lane(S.f, [[0, 0], [A('share', 60), 0], [A('states', -4), 800], [A('states', 60), 880], [A('dog', -4), 1870], [A('dog', 50), 1890], [A('loop', -6), RX - 960], [A('hook', -10), RX - 960], [A('hook', 46), HOOK - 800]], true);
  const gy = 836 - (hk > 0 || onRing ? 0 : Math.abs(Math.sin(S.f * 0.3)) * 5);
  const hang = {x: HOOK, y: 372};
  const ly = hk > 0 ? lerp(884, hang.y, hk) : onRing ? 884 + 62 * Math.sin(ang) : gy;
  const dawn = clamp01((S.f - A('dog')) / (A('title') - A('dog')));
  const near = (c: number, r = 420) => clamp01(1.3 - Math.abs(lw - c) / r);
  const pet = pulse(S, 'dog', 34, -4);
  const title = ez(S, 'title', 18);
  const items: [KK, React.ReactNode, string][] = [['share', 'protect what’s shared', MAIN], ['states', 'an answer for every event in every state', AMBER], ['dog', 'one place for the watchdog', '#e8a94a'], ['loop', 'the simplest loop that answers in time', MAIN]];
  const listO = 1 - ez(S, 'hook', 16, 10);
  const lights: Light[] = [{x: lw - cam, y: ly - 10, r: 520, ry: 400}, {x: BOARD - cam, y: 480, r: 420, ry: 330, a: 0.35 + 0.5 * near(BOARD), cool: true}, {x: DOGX - cam, y: 860, r: 360, ry: 240, a: 0.6, cool: true}];
  return <>
    <SvgL>
      <StreetBack horizon={640} px={-120 - cam * 0.02} />
      <g transform={`translate(${-cam},0)`}>
        {[0, 1, 2, 3].map(k => <g key={k}>{(k + 1) * 1920 > cam - 100 && k * 1920 < cam + 2000 ? <GroundTile x={k * 1920} /> : null}</g>)}
        {/* a low garden wall all the way, with houses where nothing else stands */}
        {Array.from({length: 13}, (_, k) => { const x = 60 + k * 320; if (x < cam - 400 || x > cam + 2000 || x > 2700) return null; return <g key={k}><rect x={x} y={SG - 140} width={320} height={140} fill="#a0704f" />{Array.from({length: 24}, (_, j) => <rect key={j} x={x + (j % 8) * 40 + 2} y={SG - 136 + Math.floor(j / 8) * 46} width={35} height={40} rx={3} fill={(j + k) % 3 ? '#b27f5c' : '#96654a'} />)}<rect x={x} y={SG - 154} width={320} height={18} fill={D.stone} /></g>; })}
        <House i={0} x={40} y={SG} s={0.98} noSign /><Tree x={1120} y={SG} s={1.7} /><House i={1} x={2080} y={SG} s={1.0} noSign /><Tree x={2470} y={SG} s={1.6} />
        <g transform={`translate(0,${SG - 930 + 90})`}><Booth x={BOOTH} y={900} s={0.86} close={1} glow={0.4 * near(BOOTH)} /></g>
        <rect x={BOARD - 250} y={250} width={500} height={SG - 250} fill="#e2d2ae" stroke={D.stoneDark} strokeWidth={6} /><rect x={BOARD - 266} y={236} width={532} height={22} rx={5} fill={D.stone} />
        <PegBoard x={BOARD} y={466} u={122} labels={0} />
        <Gate x={GATEX} y={SG + 46} s={1.28} open={ez(S, 'dog', 24, 30)} lamp={near(GATEX, 700)} /><Tree x={3300} y={SG + 8} s={1.6} />
        <Bowl x={DOGX - 224} y={936} s={1.05} level={lerp(0.5, 1, S.on('dog', 8) ? 1 : 0)} /><Dog x={DOGX} y={934} s={1.12} happy={pet > 0.2} wag={pet * 14 * Math.sin(S.f * 0.8)} />
        {/* the ring of road, past the gate */}
        <ellipse cx={RX} cy={912} rx={440} ry={92} fill={D.grass} /><ellipse cx={RX} cy={912} rx={380} ry={62} fill="none" stroke={D.kerb} strokeWidth={54} /><ellipse cx={RX} cy={912} rx={380} ry={62} fill="none" stroke="#8b867f" strokeWidth={42} /><Tree x={RX + 10} y={910} s={0.9} />
        {/* the hook */}
        <path d={`M ${HOOK - 210} ${SG + 40} V 190`} stroke={D.iron} strokeWidth={22} strokeLinecap="round" /><path d={`M ${HOOK - 210} 214 H ${HOOK - 6} q 20 0 20 22 M ${HOOK - 210} 320 Q ${HOOK - 120} 300 ${HOOK - 96} 216`} stroke={D.iron} strokeWidth={13} fill="none" strokeLinecap="round" /><path d={`M ${HOOK - 250} ${SG + 46} H ${HOOK - 170} L ${HOOK - 184} ${SG + 10} H ${HOOK - 236} Z`} fill={D.iron} />
      </g>
      <Night p={1 - 0.42 * dawn} lights={lights} />
      <Stars h={300} o={1 - 0.85 * dawn} />
      <g transform={`translate(${-cam},0)`}>
        {lw < 2200 ? <g transform={`translate(${BOOTH},392)`}><rect x={-74} y={-30} width={148} height={72} rx={14} fill={AMBER} stroke="#1c2335" strokeWidth={5} /><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill="#10182a">taken</text></g> : null}
        {ringP > 0 ? <ellipse cx={RX} cy={912} rx={380} ry={62} fill="none" stroke={MAIN} strokeWidth={9} strokeLinecap="round" pathLength={100} strokeDasharray={`${100 * ringP} 200`} transform={`rotate(180 ${RX} 912)`} /> : null}
        <Lantern x={lw} y={ly} s={lerp(1.2, 1.75, hk)} t={S.f} swing={hk > 0 && hk < 1 ? 10 * Math.sin(S.f * 0.2) : 14 * pulse(S, 'hook', 40, 30) * Math.sin(S.f * 0.25) + (hk > 0 ? 0 : 4 * Math.sin(S.f * 0.18))} />
      </g>
      <Fade /><TopFade h={S.on('hook') ? lerp(340, 60, ez(S, 'hook', 40)) : 340} />
    </SvgL>
    {/* a few shades of morning, as a plain gradient */}
    <div style={{position: 'absolute', inset: 0, opacity: 0.5 * dawn, background: 'linear-gradient(180deg, rgba(64,92,150,0.15) 0%, rgba(150,130,160,0.30) 34%, rgba(240,178,120,0.42) 58%, rgba(240,178,120,0) 74%)'}} />
    {listO > 0 ? <div style={{opacity: listO}}><Head>So, what runs next?</Head>{items.map(([c, t, col], i) => <Chip key={i} x={[100, 500, 100, 580][i]} y={[190, 190, 262, 262][i]} c={col} s={30} o={ez(S, c, 12)} t={<><B c={col}>✓</B>  {t}</>} />)}</div> : null}
    {title > 0 ? <div style={{position: 'absolute', left: 662, top: 548, whiteSpace: 'nowrap', opacity: title, transform: `translateY(${(1 - title) * 20}px)`}}><span style={{fontFamily: FONT, fontWeight: 800, fontSize: 132, letterSpacing: -2, color: '#fff7e2', textShadow: '0 4px 30px rgba(14,21,36,0.9), 0 0 6px rgba(14,21,36,0.8)'}}>What Runs Next</span></div> : null}
    <Illus x={100} y={984} at={0} />
  </>;
};
void Panel; void Lab; void win; void IRQ; void MONO; void StateBox; void Glow;
