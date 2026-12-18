// S4 ARM64: store only if nobody wrote
import React, {useMemo} from 'react';
import * as d3 from 'd3';
import {C, FONT, MONO, HAND, rgba, useS, Sv, Tx, Lbl, Room, W, ARCH, CORAL, mix, seg, cl01, monoStack, AsmCard, asmGeom, RustBit, body, gen, RP, rnd} from '../world';
import {Illus, Note} from '../series';
import {RustCard} from '../rustkit';
import {Ring} from '../kit';
import {Stage3D, bakeMatter, snapAt, Matter, useFontsReady, textTexture, THREE, V3} from '../lib3d';
import * as code from '../code';

const PENCIL = '#e6dccb', PENCILD = '#b5ab99';

// ------------------------------------------------------------------ S0401 a sketched watcher (Rough.js over a projected box)
/** A tiny fixed perspective for the sketch: board in the x-z plane, y up. */
const pj = (x: number, y: number, z: number): [number, number] => { const d = 9, s = 520 / (d + z); return [760 + x * s * 1.0, 640 - y * s + z * s * 0.0 - (z) * 34]; };
export const S0401: React.FC = () => {
  const S = useS();
  // board corners (8 x 8, unit squares, centred), thickness 0.5
  const B = 4;
  const P = (x: number, z: number, y = 0) => pj(x, y, z);
  const op = (seed: number, w = 3, c = PENCIL) => ({seed, roughness: 1.3, bowing: 1.2, stroke: c, strokeWidth: w});
  const draw = S.lin('ll', 40);
  const lines: [number, number, number, number, number, number][] = [];
  for (let i = 0; i <= 8; i++) { lines.push([-B + i, 0, -B, -B + i, 0, B]); lines.push([-B, 0, -B + i, B, 0, -B + i]); }
  const edges: [number, number, number, number, number, number][] = [[-B, 0, -B, -B, -0.5, -B], [B, 0, -B, B, -0.5, -B], [-B, 0, B, -B, -0.5, B], [B, 0, B, B, -0.5, B], [-B, -0.5, -B, B, -0.5, -B], [-B, -0.5, B, B, -0.5, B], [-B, -0.5, -B, -B, -0.5, B], [B, -0.5, -B, B, -0.5, B]];
  // the watched area widens: one square, a rank, the board, the whole (single-core) processor
  const lv = [S.on('watching') ? 1 : 0, S.on('block') ? 1 : 0, S.on('block', 40) ? 1 : 0, S.on('one') ? 1 : 0].reduce((a, b) => a + b, 0);
  const grow = [S.ease('watching', 20), S.ease('block', 20), S.ease('block', 20, 40), S.ease('one', 20)];
  const sqC = P(0.5, 0.5), rankC = P(0, 0.5), boardC = P(0, 0);
  const ell = [{c: sqC, rx: 60, ry: 34}, {c: rankC, rx: 420, ry: 70}, {c: boardC, rx: 520, ry: 330}];
  // refusals: the tally grows faster the rougher the watching
  const rates = [0, 1 / 70, 1 / 30, 1 / 14, 1 / 7];
  let count = 0;
  const marks = [S.at('watching'), S.at('block'), S.at('block', 40), S.at('one'), 1e9];
  for (let k = 0; k < 4; k++) { const a = marks[k], b = Math.min(marks[k + 1], S.f); if (b > a) count += (b - a) * rates[k + 1]; }
  const n = Math.min(40, Math.floor(count));
  return <>
    <Room lamp={[40, 40]} o={0.9} />
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, background: 'radial-gradient(circle at 40% 50%, #2b2722, #1a1714)'}} />
    <Sv>
      {lines.map((l, i) => { const a = P(l[0], l[2], l[1]), b = P(l[3], l[5], l[4]); return <RP key={i} d={gen.line(a[0], a[1], b[0], b[1], op(10 + i, 2.5, PENCILD))} t={cl01(draw * 1.6 - i * 0.03)} />; })}
      {edges.map((l, i) => { const a = P(l[0], l[2], l[1]), b = P(l[3], l[5], l[4]); return <RP key={'e' + i} d={gen.line(a[0], a[1], b[0], b[1], op(50 + i, 3))} t={cl01(draw * 1.6 - 0.6)} />; })}
      {/* the watched square, shaded */}
      {S.on('watching') ? (() => { const q = [P(0, 0), P(1, 0), P(1, 1), P(0, 1)]; return <RP d={gen.polygon(q, {...op(70, 2), fill: rgba(C.gold, 0.5), fillStyle: 'hachure', hachureGap: 7})} t={S.lin('watching', 14)} />; })() : null}
      {ell.map((e, i) => lv > i && lv <= i + 1 + (i === 2 && lv === 4 ? 0 : 0) || (lv === i + 1) ? <RP key={'c' + i} d={gen.ellipse(e.c[0], e.c[1], e.rx * 2, e.ry * 2, op(80 + i, 5, C.gold))} t={grow[i]} /> : null)}
      {lv >= 4 ? <>
        <RP d={gen.rectangle(150, 160, 1220, 760, op(90, 5, C.gold))} t={grow[3]} />
        <RP d={gen.rectangle(1250, 690, 100, 210, op(91, 4, PENCIL))} t={grow[3]} />
        <text x={1300} y={660} textAnchor="middle" fontFamily={HAND} fontSize={30} fill={PENCIL} opacity={grow[3]}>interrupt</text>
        <text x={190} y={215} fontFamily={HAND} fontSize={34} fill={C.gold} opacity={grow[3]}>one core: was it interrupted?</text>
      </> : null}
      {/* tally of refused stores */}
      <text x={1460} y={260} fontFamily={HAND} fontSize={38} fill={PENCIL} opacity={S.lin('refuses', 12)}>refused stores</text>
      {Array.from({length: n}, (_, i) => {
        const g = Math.floor(i / 5), k = i % 5, gx = 1470 + (g % 4) * 100, gy = 300 + Math.floor(g / 4) * 110;
        return k < 4 ? <RP key={'t' + i} d={gen.line(gx + k * 18, gy, gx + k * 18 + 3, gy + 80, op(200 + i, 4))} /> : <RP key={'t' + i} d={gen.line(gx - 10, gy + 60, gx + 72, gy + 18, op(200 + i, 4))} />;
      })}
    </Sv>
    <Lbl x={1460} y={880} w={400} s={30} c={PENCIL} style={{fontFamily: HAND}} o={S.lin('rougher', 12)}>rougher watching, more refusals, simpler hardware</Lbl>
    <div style={{position: 'absolute', left: 160, top: 130, display: 'flex', gap: 18, opacity: S.lin('ll', 12)}}>
      {['load-linked: read, start watching', 'store-conditional: write only if nobody wrote'].map((t, i) => <div key={i} style={{fontFamily: HAND, fontSize: 32, color: PENCIL, border: `2px dashed ${PENCILD}`, borderRadius: 12, padding: '4px 16px', opacity: S.lin('ll', 12, i * 20)}}>{t}</div>)}
    </div>
    <Illus x={160} y={980} t="illustration" at="watching" />
  </>;
};

// ------------------------------------------------------------------ S0402 the watch window
const WinStrip: React.FC<{x: number; y: number; w: number; L: number; seed: string; p: number; label: string; c: string}> = ({x, y, w, L, seed, p, label, c}) => {
  // other cores' writes, at seeded times along the strip
  const ticks: number[] = [];
  let t = 20;
  for (let i = 0; i < 40 && t < w; i++) { t += 50 + rnd(seed + i) * 90; ticks.push(t); }
  const wins: {a: number; b: number; hit: boolean}[] = [];
  let s = 6;
  while (s < w - 10 && wins.length < 12) {
    const b = s + L, hit = ticks.some(k => k > s && k < b);
    wins.push({a: s, b: Math.min(b, w), hit});
    if (!hit) break;
    s = b + 8;
  }
  const shownX = p * w;
  return <g>
    <text x={x} y={y - 22} fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.dim}>{label}</text>
    <line x1={x} x2={x + w} y1={y + 30} y2={y + 30} stroke={C.line} strokeWidth={3} />
    {wins.map((wn, i) => wn.a < shownX ? <g key={i}>
      <rect x={x + wn.a} y={y + 6} width={Math.max(0, Math.min(wn.b, shownX) - wn.a)} height={48} rx={8} fill={rgba(wn.hit ? CORAL : C.green, 0.25)} stroke={wn.hit ? CORAL : C.green} strokeWidth={3} />
      {shownX > wn.b ? <text x={x + (wn.a + wn.b) / 2} y={y + 88} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={700} fill={wn.hit ? CORAL : C.green}>{wn.hit ? 'retry' : 'done'}</text> : null}
    </g> : null)}
    {ticks.map((k, i) => k < shownX ? <line key={i} x1={x + k} x2={x + k} y1={y - 4} y2={y + 64} stroke={C.slate} strokeWidth={4} /> : null)}
    <rect x={x + shownX - 2} y={y - 8} width={4} height={76} fill={c} opacity={p < 1 ? 1 : 0} />
  </g>;
};
export const S0402: React.FC = () => {
  const S = useS();
  const isMax = S.on('max');
  const g = asmGeom(120, 330, 30);
  // add: body lines 0 LBB2_1, 1 ldxr, 2 add, 3 stxr, 4 cbnz, 5 ret; max: 0 mov, 1 LBB, 2 ldxr, 3 cmp, 4 csel, 5 stxr, 6 cbnz, 7 mov, 8 ret
  const a0 = isMax ? 2 : 1, a1 = isMax ? 5 : 3, br = isMax ? 6 : 4;
  const yA = g.lineY(a0), yB = g.lineY(a1), yBr = g.lineY(br), yTop = g.lineY(isMax ? 1 : 0);
  const stretch = isMax ? S.ease('max', 20) : 1;
  return <>
    <Room lamp={[30, 30]} />
    <RustCard code={isMax ? 'x.fetch_max(10, Relaxed)' : 'x.fetch_add(10, Relaxed);'} x={120} y={150} s={28} at={isMax ? 'max' : 0} />
    {!isMax ? <AsmCard code={body(code.A8_ADD_RELAXED)} arch="a8" x={120} y={330} w={560} s={30} at={0} d={6}
      hl={[{line: 1, at: 'ldxr', out: 'add'}, {line: 2, at: 'add', out: 'stxr'}, {line: 3, at: 'stxr', out: 'branch'}, {line: 4, at: 'branch'}]} /> :
      <AsmCard code={body(code.A8_MAX_RELAXED_OLD)} arch="a8" x={120} y={330} w={560} s={30} at="max" />}
    <Sv>
      {/* the watch window: a bracket from ldxr to stxr */}
      <g opacity={S.lin('ldxr', 12) * (isMax ? stretch : 1)}>
        <path d={`M 104 ${yA - 16} L 84 ${yA - 16} L 84 ${yB + 16} L 104 ${yB + 16}`} fill="none" stroke={C.gold} strokeWidth={6} strokeLinejoin="round" />
        <text x={70} y={(yA + yB) / 2} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={700} fill={C.gold} transform={`rotate(-90 70 ${(yA + yB) / 2})`}>watched</text>
      </g>
      {S.on('branch') ? <path d={`M 690 ${yBr} C 780 ${yBr}, 780 ${yTop}, 690 ${yTop}`} fill="none" stroke={CORAL} strokeWidth={5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - S.ease('branch', 16)} /> : null}
      {S.on('branch') ? <Tx x={800} y={(yBr + yTop) / 2 + 10} a="start" s={26} c={CORAL} o={S.lin('branch', 12, 10)}>status 1: again</Tx> : null}
      <WinStrip x={1000} y={300} w={820} L={70} seed="w-add" p={S.lin('ldxr', 120)} label="fetch_add: short window" c={C.gold} />
      {isMax ? <WinStrip x={1000} y={520} w={820} L={130} seed="w-max" p={S.lin('max', 100)} label="fetch_max: longer window" c={C.gold} /> : null}
      {S.on('never') ? <WinStrip x={1000} y={740} w={820} L={260} seed="w-never" p={S.lin('never', 60)} label="too long: every pass is hit" c={C.gold} /> : null}
    </Sv>
    <Lbl x={1000} y={160} w={820} s={26} c={C.dim} o={S.lin('ldxr', 12)}>slate ticks: another core writes there</Lbl>
    <Lbl x={120} y={isMax ? 830 : 680} w={760} s={26} c={C.dim} o={S.lin('branch', 12, 50)}>the old value stays in w8: nothing extra to return it</Lbl>
    <Illus x={1000} y={210} t="illustration" at="ldxr" />
  </>;
};

// ------------------------------------------------------------------ S0403 the marker that falls (Matter.js), and a pause
const MK = {x: 1500, floor: 880};
const bakeMarker = () => bakeMatter(120, (e) => {
  Matter.Composite.add(e.world, Matter.Bodies.rectangle(MK.x, MK.floor + 20, 600, 40, {isStatic: true, friction: 0.8}));
  const m = Matter.Bodies.rectangle(MK.x, MK.floor - 60, 26, 120, {friction: 0.6, density: 0.004, chamfer: {radius: 6}});
  Matter.Composite.add(e.world, m);
  return {track: [m], each: (k) => { if (k === 30) Matter.Body.setVelocity(m, {x: 0, y: 0}), Matter.Body.setAngularVelocity(m, 0.06), Matter.Body.translate(m, {x: 0, y: 0}); }};
});
export const S0403: React.FC = () => {
  const S = useS();
  const snaps = useMemo(bakeMarker, []);
  const g0 = S.gaps[0], gapF = g0 ? Math.round(g0.at * 30) : S.at('weak') - 140;
  const q = S.f >= gapF - 110;
  const k = S.f - S.at('refuse');
  const fallen = snapAt(snaps, k)[0];
  const upright = S.ease('adds', 30, 20);
  const s = k < 0 ? {x: MK.x, y: MK.floor - 60, a: 0} : {x: mix(fallen.x, MK.x, upright), y: mix(fallen.y, MK.floor - 60, upright), a: mix(fallen.a, 0, upright)};
  const jolt = k >= 30 && k < 40 ? Math.sin((k - 30) * 2.2) * 8 * (1 - (k - 30) / 10) : 0;
  const gs = asmGeom(890, 230, 28);
  return <>
    <Room lamp={[60, 30]} />
    <AsmCard code={body(code.A8_CAS_WEAK)} arch="a8" x={100} y={230} w={640} s={28} at={0} title="weak" />
    <AsmCard code={body(code.A8_CAS_STRONG)} arch="a8" x={890} y={230} w={640} s={28} at={0} d={8} title="strong" under={[6]} underAt={q ? 0 : 1e9} />
    <Lbl x={100} y={130} w={1700} s={30} c={C.dim} o={S.lin(0, 12)}>ARM64, first version: compare-and-exchange with load and store exclusive</Lbl>
    {q ? <Lbl x={100} y={700} w={800} s={40} wt={800} c={C.gold} o={S.lin(gapF - 110, 12)}>Which may fail for no reason?</Lbl> : null}
    {q ? <div style={{position: 'absolute', left: 100, top: 760, opacity: S.lin(gapF - 110, 12)}}><RustBit t="compare_exchange  or  compare_exchange_weak" s={28} /></div> : null}
    {S.on('weak') ? <div style={{position: 'absolute', left: 140, top: 162, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.bg, background: C.slate, borderRadius: 10, padding: '4px 14px', opacity: S.lin('weak', 12)}}>may fail for no reason</div> : null}
    <Sv>
      {S.on('adds') ? <path d={`M 1540 ${gs.lineY(6)} C 1660 ${gs.lineY(6)}, 1660 ${gs.lineY(1)}, 1540 ${gs.lineY(1)}`} fill="none" stroke={C.green} strokeWidth={6} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - S.ease('adds', 18)} /> : null}
      {S.on('adds') ? <polygon points={`1538,${gs.lineY(1)} 1558,${gs.lineY(1) - 12} 1558,${gs.lineY(1) + 12}`} fill={C.green} opacity={S.lin('adds', 10, 14)} /> : null}
      <g transform={`translate(${jolt},0)`}>
        <rect x={MK.x - 300} y={MK.floor} width={600} height={40} rx={8} fill={W.walnutL} />
        {Array.from({length: 6}, (_, i) => <rect key={i} x={MK.x - 300 + i * 100} y={MK.floor - 6} width={100} height={12} fill={i % 2 ? W.walnut : W.maple} />)}
      </g>
      <g transform={`translate(${s.x},${s.y}) rotate(${s.a * 180 / Math.PI})`}>
        <rect x={-13} y={-60} width={26} height={120} rx={6} fill={W.brass} stroke={W.brassD} strokeWidth={3} />
        <circle cy={-60} r={16} fill={W.brass} stroke={W.brassD} strokeWidth={3} />
      </g>
      <text x={MK.x} y={MK.floor + 80} textAnchor="middle" fontFamily={FONT} fontSize={28} fontWeight={700} fill={k >= 34 && upright < 1 ? CORAL : C.dim}>{k < 34 ? 'watching' : upright >= 1 ? 'watching again: the second try goes through' : 'store refused'}</text>
    </Sv>
    <Ring x={1000} y={840} />
  </>;
};

// ------------------------------------------------------------------ S0404 the ring closes (three.js)
const Slab: React.FC<{tex: THREE.Texture; pos: V3; rot?: number; w?: number}> = ({tex, pos, rot = 0, w = 1.5}) => (
  <group position={pos} rotation={[0, rot, 0]}>
    <mesh castShadow><boxGeometry args={[w, 0.62, 0.18]} /><meshStandardMaterial color="#2a3340" roughness={0.5} metalness={0.2} /></mesh>
    <mesh position={[0, 0, 0.095]}><planeGeometry args={[w * 0.96, 0.56]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
  </group>
);
const COLS: {loop: string[]; one: string; at: string; dur: number}[] = [
  {loop: ['ldxr', 'add', 'stxr', 'cbnz'], one: 'ldadd', at: 'ldadd', dur: 40},
  {loop: ['ldxr', 'orr', 'stxr', 'cbnz'], one: 'ldset', at: 'ldset', dur: 24},
  {loop: ['ldxr', 'csel', 'stxr', 'cbnz'], one: 'ldsmax', at: 'ldsmax', dur: 24},
  {loop: ['ldxr', 'cmp', 'stxr', 'cbnz'], one: 'cas', at: 'cas', dur: 24},
];
export const S0404: React.FC = () => {
  const S = useS();
  const fonts = useFontsReady();
  const tex = useMemo(() => {
    if (!fonts) return null;
    const m: Record<string, THREE.Texture> = {};
    for (const w of ['ldxr', 'add', 'stxr', 'cbnz', 'orr', 'csel', 'cmp', 'ldadd', 'ldset', 'ldsmax', 'cas']) m[w] = textTexture([w], {size: 96, w: 512, h: 192, x: 256, y0: 96, align: 'center', color: '#7fc4ff', bg: '#1b1e25', weight: 700});
    return m;
  }, [fonts]);
  const XS = [-2.7, -0.9, 0.9, 2.7];
  const cards = [code.M4_ADD_RELAXED, code.M4_OR_RELAXED_OLD, code.M4_MAX_RELAXED_OLD, code.M4_CAS_STRONG];
  const names = ['fetch_add', 'fetch_or', 'fetch_max', 'compare_exchange (weak, strong)'];
  return <>
    <Room lamp={[50, 30]} />
    {tex ? <Stage3D p={[0, 1.7, 4.6]} look={[0, 0.05, 0]} fov={40} w={1920} h={560} style={{top: 170}}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.32, 0]} receiveShadow><planeGeometry args={[40, 20]} /><meshStandardMaterial color="#2a211b" roughness={0.9} /></mesh>
      {COLS.map((c, i) => {
        const p = S.ease(c.at, c.dur, 6), vis = i === 0 ? 1 : S.lin(COLS[i - 1].at, 10, 10);
        if (vis <= 0) return null;
        const rings = i === 3 ? [-0.4, 0.4] : [0];
        return <group key={i} position={[XS[i], 0, 0]}>
          {p < 1 ? rings.map((dx, j) => c.loop.map((w, k) => {
            const a = (k / 4) * Math.PI * 2 + S.f * 0.01, R = mix(0.55, 0, p) * (i === 3 ? 0.6 : 1);
            return <group key={j + '-' + k} scale={[mix(i === 3 ? 0.6 : 1, 0.3, p), 1, 1]}><Slab tex={tex[w]} pos={[dx * 0.6 * (1 - p) / 0.6 + Math.sin(a) * R, 0, Math.cos(a) * R]} rot={a} w={0.7} /></group>;
          })) : null}
          {p > 0.6 ? <group scale={[cl01((p - 0.6) / 0.4), 1, 1]}><Slab tex={tex[c.one]} pos={[0, 0, 0.3]} w={1.45} /></group> : null}
        </group>;
      })}
    </Stage3D> : null}
    {COLS.map((c, i) => <React.Fragment key={i}>
      <Lbl x={70 + i * 455} y={720} w={440} s={26} c={C.dim} o={S.lin(c.at, 12)}>{names[i]}</Lbl>
      <AsmCard code={body(cards[i])} arch="m4" x={70 + i * 455} y={770} w={440} s={26} at={c.at} d={10} />
    </React.Fragment>)}
    <Lbl x={70} y={130} w={1780} s={30} c={C.dim} o={S.lin('single', 12)}>newer ARM64: one instruction each (this laptop has them)</Lbl>
    <Lbl x={1000} y={680} w={860} right s={28} wt={800} c={C.green} o={S.lin('same', 12)}>weak = strong again: one cas</Lbl>
    <Note x={1000} y={185} w={860} right at="ldsmax">x86-64 has no single instruction for fetch_max</Note>
  </>;
};

// ------------------------------------------------------------------ S0405 nesting, as a flame graph (d3.partition)
type FN = {name: string; children?: FN[]; value?: number; loop?: 'outer' | 'inner'};
const leaf = (n: string): FN => ({name: n, value: 1});
const OR_TREE: FN = {name: 'fetch_or: 7', children: [leaf('mov'), {name: 'loop', loop: 'outer', children: ['ldxr', 'orr', 'stxr', 'cbnz'].map(leaf)}, leaf('mov'), leaf('ret')]};
const HAND_TREE: FN = {name: 'by hand: 16', children: [leaf('ldr'), leaf('mov'), {name: 'loop', loop: 'outer', children: [leaf('mov'), leaf('orr'), {name: 'loop', loop: 'inner', children: ['ldxr', 'cmp', 'b.ne', 'stxr', 'cbnz'].map(leaf)}, leaf('mov'), leaf('cbz'), leaf('b'), leaf('clrex'), leaf('b')]}, leaf('mov'), leaf('ret')]};
const Flame: React.FC<{tree: FN; x: number; base: number; w: number; lh: number; p: number; inner: number; c: string; id: string}> = ({tree, x, base, w, lh, p, inner, c, id}) => {
  const root = useMemo(() => d3.partition<FN>().size([w, 1])(d3.hierarchy(tree).sum(d => d.value ?? 0)), [tree, w]);
  const depth = root.height;
  const nodes = root.descendants();
  return <g>
    {nodes.map((n, i) => {
      const lvP = cl01(p * (depth + 1) - n.depth);
      if (lvP <= 0) return null;
      const h = n.children ? lh * 0.62 : lh * 1.6;
      const yBot = base - n.depth * lh * 0.62 - (n.children ? 0 : 0);
      const y = yBot - h * lvP;
      const isLoop = !!n.data.loop, col = n.depth === 0 ? rgba(c, 0.55) : isLoop ? (n.data.loop === 'inner' ? rgba(CORAL, 0.45) : rgba(c, 0.32)) : '#2a313d';
      return <g key={id + i}>
        <rect x={x + n.x0 + 1.5} y={y} width={n.x1 - n.x0 - 3} height={h * lvP - 2} rx={5} fill={col} stroke={n.data.loop === 'inner' && inner > 0 ? CORAL : rgba(C.text, 0.15)} strokeWidth={n.data.loop === 'inner' && inner > 0 ? 3 + 3 * inner : 1.5} />
        {lvP > 0.9 ? (n.children ? <text x={x + (n.x0 + n.x1) / 2} y={y + h * 0.7} textAnchor="middle" fontFamily={n.depth === 0 ? MONO : FONT} fontSize={24} fontWeight={700} fill={C.text}>{n.data.loop === 'inner' ? 'inner loop' : n.data.loop ? 'loop' : n.data.name}</text>
          : <text x={x + (n.x0 + n.x1) / 2 + 8} y={y + h - 10} fontFamily={MONO} fontSize={24} fontWeight={700} fill="#7fc4ff" transform={`rotate(-90 ${x + (n.x0 + n.x1) / 2 + 8} ${y + h - 10})`}>{n.data.name}</text>) : null}
      </g>;
    })}
  </g>;
};
export const S0405: React.FC = () => {
  const S = useS();
  return <>
    <Room lamp={[50, 30]} />
    <AsmCard code={body(code.A8_OR_RELAXED_OLD)} arch="a8" x={90} y={130} w={430} s={26} at={0} title="fetch_or" />
    <AsmCard code={body(code.A8_OR_BY_HAND)} arch="a8" x={1400} y={118} w={440} s={26} at="hand" title="by hand" />
    <Sv>
      <Flame tree={OR_TREE} x={90} base={980} w={430} lh={150} p={S.lin('method', 50)} inner={0} c={C.teal} id="fo" />
      <Flame tree={HAND_TREE} x={600} base={980} w={760} lh={150} p={S.lin('hand', 60)} inner={S.ease('inner', 14)} c={C.teal} id="fh" />
      {S.on('inner') ? <Tx x={980} y={440} s={32} w={800} c={CORAL} o={S.lin('inner', 12)}>a loop inside a loop</Tx> : null}
    </Sv>
    <Lbl x={600} y={170} w={760} center s={26} c={C.dim} o={S.lin('method', 12)}>one cell per instruction, stacked by the loop it sits in</Lbl>
    <Note x={600} y={220} w={760} center at="hand">rustc 1.98.1, ARM64 first version</Note>
    <Lbl x={600} y={300} w={760} center s={38} wt={800} c={C.green} o={S.lin('use', 12)}>there's a method? use it</Lbl>
  </>;
};
