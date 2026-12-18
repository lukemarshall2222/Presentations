// S5 caching (first half): copies kept hidden, levels, write-through, M-E-S-I
import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {shadowsHighlights} from '@remotion/effects/shadows-highlights';
import {saturation} from '@remotion/effects/saturation';
import {C, FONT, MONO, HAND, rgba, useS, Sv, Tx, Lbl, Room, W, TOK, Token, Tok, mix, seg, cl01, monoStack, gen, RP} from '../world';
import {Fx, Illus, Note} from '../series';
import {Stage3D, useFontsReady, drawTexture, project, THREE, V3} from '../lib3d';
import {Board3D, PAWN3, boardTexture} from '../tex3d';
import * as code from '../code';

/** An 8 x 8 board texture with its squares numbered from `from`. */
const numberedBoard = (from: number, px = 96) => drawTexture(8 * px, 8 * px, (g) => {
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const dark = (r + f) % 2 === 1; g.fillStyle = dark ? W.walnut : W.maple; g.fillRect(f * px, r * px, px, px);
    g.fillStyle = dark ? W.maple : W.walnutD; g.font = `700 ${px * 0.36}px ${MONO}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(String(from + r * 8 + f), f * px + px / 2, r * px + px / 2);
  }
});

// ------------------------------------------------------------------ S0501 out of the shadows (shadowsHighlights over a 3D canvas)
const P501: V3 = [-0.8, 2.3, 7.2], L501: V3 = [-0.4, -0.4, -2];
export const S0501: React.FC = () => {
  const S = useS();
  const fonts = useFontsReady();
  const tex = useMemo(() => fonts ? {a: numberedBoard(0), b: numberedBoard(64), plain: boardTexture()} : null, [fonts]);
  const num = S.on('sixtyfour');
  const unfold = S.ease('onetwoeight', 30);
  // the piece: out to the back room and back (main), then a short hop from the shelf (near)
  const far = seg(S.f, S.at('main', 10), S.at('main', 70)), back = seg(S.f, S.at('main', 76), S.at('main', 130));
  const near = seg(S.f, S.at('near', 8), S.at('near', 22));
  const CAB: V3 = [3.4, 0.6, -14], TB: V3 = [-0.6, 0.15, 0.6];
  let pp: V3 = TB;
  if (far > 0 && back < 1) { const t = back > 0 ? 1 - back : far; pp = [mix(TB[0], CAB[0], t), TB[1] + Math.sin(t * Math.PI) * 1.2, mix(TB[2], CAB[2], t)]; }
  if (near > 0 && near < 1) pp = [mix(-3.5, TB[0], near), mix(0.0, TB[1], near) + Math.sin(near * Math.PI) * 0.8, mix(2.0, TB[2], near)];
  const lift = S.ease('hidden', 26);
  const lbl112 = project([1.6, 1.3, -6], P501, L501, 40, 1920, 1080);
  const lbl1 = project([-3.3, 0.5, 1.8], P501, L501, 40, 1920, 1080);
  return <>
    <Fx w={1920} h={1080} effects={[shadowsHighlights({shadows: mix(0, 0.85, lift), highlights: mix(0, -0.15, lift)})]}>
      <div style={{position: 'absolute', inset: 0, background: '#0d0b09'}} />
      {tex ? <Stage3D p={P501} look={L501} fov={40} lights={false}>
        <ambientLight intensity={0.12} />
        <spotLight position={[0, 6, 3]} angle={0.55} penumbra={0.5} intensity={110} color="#ffd9a0" castShadow />
        <pointLight position={[CAB[0], 2.5, CAB[2] + 2]} intensity={6} color="#ffe2b8" distance={8} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.6, -6]} receiveShadow><planeGeometry args={[30, 40]} /><meshStandardMaterial color="#2c241d" roughness={0.9} /></mesh>
        {/* the table */}
        <mesh position={[0, -0.2, 0]} castShadow receiveShadow><boxGeometry args={[5.6, 0.3, 3.4]} /><meshStandardMaterial color={W.walnutL} roughness={0.6} /></mesh>
        {[[-2.5, -1.3], [2.5, -1.3], [-2.5, 1.3], [2.5, 1.3]].map(([x, z], i) => <mesh key={i} position={[x, -0.95, z]}><boxGeometry args={[0.2, 1.3, 0.2]} /><meshStandardMaterial color={W.walnutD} /></mesh>)}
        {/* the board, and the hinged second board on this laptop */}
        <group position={[-0.6, 0.06, 0]}>
          <Board3D size={2.4} tex={num ? tex.a : tex.plain} />
          {unfold > 0 ? <group position={[1.2 + 0.08, 0, 0]} rotation={[0, 0, Math.PI * (1 - unfold)]}>
            <group position={[1.2 + 0.08, 0, 0]}><Board3D size={2.4} tex={tex.b} /></group>
            <mesh position={[-0.04, 0.02, 0]}><boxGeometry args={[0.12, 0.08, 2.4]} /><meshStandardMaterial color={W.brass} metalness={0.8} roughness={0.25} /></mesh>
          </group> : null}
        </group>
        {/* a low bookcase beside the table, in the dark: copies, there all along */}
        <group position={[-3.7, -1.6, 1.5]} rotation={[0, 0.5, 0]}>
          <mesh position={[0, 0.8, 0]} castShadow><boxGeometry args={[1.6, 1.6, 1.0]} /><meshStandardMaterial color={W.walnutD} roughness={0.7} /></mesh>
          {[0.35, 0.95, 1.55].map((y, j) => Array.from({length: 4}, (_, i) => <mesh key={j + '-' + i} position={[-0.45 + i * 0.3, y, 0.52]}><boxGeometry args={[0.26, 0.42, 0.06]} /><meshStandardMaterial color={(i + j) % 2 ? W.maple : W.mapleD} roughness={0.6} /></mesh>))}
        </group>
        {/* the back room: a cabinet of master boards */}
        <group position={CAB}>
          <mesh castShadow><boxGeometry args={[2.6, 3.6, 1]} /><meshStandardMaterial color={W.walnutD} roughness={0.7} /></mesh>
          {Array.from({length: 6}, (_, i) => <mesh key={i} position={[0, -1.4 + i * 0.55, 0.52]}><boxGeometry args={[2.2, 0.08, 0.05]} /><meshStandardMaterial color={W.maple} /></mesh>)}
        </group>
        <mesh geometry={PAWN3} position={pp} scale={[0.9, 0.9, 0.9]} castShadow><meshStandardMaterial color="#efe2c4" roughness={0.35} /></mesh>
      </Stage3D> : null}
      {S.on('main') ? <div style={{position: 'absolute', left: lbl112[0], top: lbl112[1], fontFamily: MONO, fontSize: 40, fontWeight: 800, color: '#ff8a7a', opacity: S.lin('main', 12, 30)}}>112 ns</div> : null}
      {S.on('near') ? <div style={{position: 'absolute', left: lbl1[0] - 80, top: lbl1[1], fontFamily: MONO, fontSize: 40, fontWeight: 800, color: C.green, opacity: S.lin('near', 12, 10)}}>1 ns</div> : null}
    </Fx>
    <Lbl x={110} y={130} w={900} s={28} c={C.dim} o={S.lin('main', 12)}>measured: main memory 112–132 ns per load; nearest cache about 1 ns</Lbl>
    <Lbl x={110} y={176} w={900} s={34} wt={800} o={S.lin('lines', 12)}>cache line: 64 bytes on most processors</Lbl>
    <Lbl x={110} y={222} w={900} s={34} wt={800} c={C.gold} o={S.lin('onetwoeight', 12)}>128 on this laptop</Lbl>
    <Lbl x={1380} y={940} w={480} right s={34} wt={700} c={W.maple} o={S.lin('hidden', 12)} i>cache: French for "hidden"</Lbl>
  </>;
};

// ------------------------------------------------------------------ S0502 the club, drawn by hand (Rough.js)
const LAT = [{t: '32 KiB', ns: [1.02, 1.12], lab: '1.0–1.1 ns', c: C.green}, {t: '256 KiB', ns: [4.42, 4.72], lab: '4.4–4.7 ns', c: C.teal}, {t: '4 MiB', ns: [9.49, 10.46], lab: '9.5–10.5 ns', c: C.gold}, {t: '64 MiB', ns: [112.1, 114.2], lab: '112–114 ns', c: '#ff8a7a'}];
export const S0502: React.FC = () => {
  const S = useS();
  const ink = '#e6dccb', inkD = '#9d9384';
  const op = (seed: number, c = ink, w = 3) => ({seed, roughness: 1.4, bowing: 1, stroke: c, strokeWidth: w});
  const d0 = S.lin(0, 40);
  // rooms: two card rooms with two tables each, a corridor, the back room
  const T = [[200, 330], [470, 330], [200, 560], [470, 560]];
  const tables = T.map(([x, y], i) => ({x, y, i}));
  // log scale for the measured paths: 1 ns ... 200 ns over 1000 px
  const lx = (ns: number) => 300 + 1300 * (Math.log10(ns) / Math.log10(200));
  const tell = S.ease('tells', 20);
  return <>
    <div style={{position: 'absolute', inset: 0, background: '#1d1b18'}} />
    <Sv>
      <RP d={gen.rectangle(120, 240, 520, 500, {...op(1), fill: rgba(W.maple, 0.12), fillStyle: 'hachure', hachureGap: 18})} t={d0} />
      <RP d={gen.rectangle(700, 240, 200, 500, {...op(2), fill: rgba(W.walnutL, 0.25), fillStyle: 'cross-hatch', hachureGap: 22})} t={d0} />
      <RP d={gen.rectangle(900, 440, 600, 90, op(3, inkD))} t={d0} />
      <RP d={gen.rectangle(1500, 240, 300, 500, {...op(4), fill: rgba('#ff8a7a', 0.14), fillStyle: 'hachure', hachureGap: 14})} t={d0} />
      <text x={380} y={225} textAnchor="middle" fontFamily={HAND} fontSize={34} fill={ink} opacity={d0}>card room: one group of cores</text>
      <text x={800} y={225} textAnchor="middle" fontFamily={HAND} fontSize={32} fill={ink} opacity={d0}>cabinet: L2</text>
      <text x={1200} y={500} textAnchor="middle" fontFamily={HAND} fontSize={30} fill={inkD} opacity={d0}>corridor</text>
      <text x={1650} y={225} textAnchor="middle" fontFamily={HAND} fontSize={32} fill={ink} opacity={d0}>back room: memory</text>
      {tables.map(t => <g key={t.i}>
        <RP d={gen.rectangle(t.x, t.y, 150, 110, {...op(10 + t.i), fill: rgba(W.walnutL, 0.5), fillStyle: 'solid'})} t={d0} />
        <RP d={gen.rectangle(t.x + 20, t.y + 84, 110, 22, op(20 + t.i, C.green, 2.5))} t={S.lin('l1', 14)} />
        <text x={t.x + 75} y={t.y + 60} textAnchor="middle" fontFamily={HAND} fontSize={28} fill={ink}>core {t.i + 1}</text>
        <text x={t.x + 75} y={t.y + 140} textAnchor="middle" fontFamily={HAND} fontSize={24} fill={C.green} opacity={S.lin('l1', 14)}>drawer: L1</text>
      </g>)}
      {/* log-scale path lengths from table 1 */}
      <line x1={300} x2={1600} y1={860} y2={860} stroke={inkD} strokeWidth={2} />
      {[1, 10, 100].map(v => <g key={v}><line x1={lx(v)} x2={lx(v)} y1={850} y2={870} stroke={inkD} strokeWidth={2} /><text x={lx(v)} y={900} textAnchor="middle" fontFamily={MONO} fontSize={24} fill={inkD}>{v} ns</text></g>)}
      <text x={290} y={866} textAnchor="end" fontFamily={HAND} fontSize={26} fill={inkD}>log time</text>
      {LAT.map((l, i) => { const p = S.ease(i < 2 ? 'levels' : 'l2', 30, i * 8); return p > 0 ? <g key={i}>
        <RP d={gen.line(300, 790 - i * 26, mix(300, lx(l.ns[1]), p), 790 - i * 26, op(30 + i, l.c, 5))} />
        <text x={lx(l.ns[1]) + 12} y={798 - i * 26} fontFamily={MONO} fontSize={24} fill={l.c} opacity={p}>{l.t}: {l.lab}</text>
      </g> : null; })}
      {/* two copies of board 7 */}
      {S.on('own') ? [0, 1].map(k => { const t = tables[k]; return <g key={k} opacity={S.lin('own', 12, k * 8)}>
        <RP d={gen.rectangle(t.x + 96, t.y + 12, 44, 44, {...op(40 + k, ink, 2), fill: W.maple, fillStyle: 'solid'})} />
        <text x={t.x + 118} y={t.y + 42} textAnchor="middle" fontFamily={HAND} fontSize={24} fill={W.ink}>7</text>
      </g>; }) : null}
      {tell > 0 ? <>
        <RP d={gen.line(tables[0].x + 98, tables[0].y + 52, tables[0].x + 138, tables[0].y + 16, op(50, '#ff8a7a', 4))} t={tell} />
        <text x={tables[1].x + 150} y={tables[1].y + 30} fontFamily={HAND} fontSize={60} fontWeight={700} fill={C.gold} opacity={tell}>?</text>
        <text x={tables[0].x - 10} y={tables[0].y - 18} fontFamily={HAND} fontSize={26} fill="#ff8a7a" opacity={tell}>changed, told nobody</text>
      </> : null}
    </Sv>
    <Lbl x={120} y={130} w={1700} s={30} c={C.dim} o={S.lin('l1', 12)}>this laptop: L1 128 KiB per performance core; L2 16 MiB shared by a group</Lbl>
    <Lbl x={120} y={940} w={1700} s={26} c={C.dim} i o={S.lin('levels', 12)}>measured: one dependent load, by working-set size</Lbl>
    <Lbl x={1000} y={600} w={800} s={40} wt={800} c={C.gold} o={S.lin('protocol', 12)}>cache coherence protocol</Lbl>
  </>;
};

// ------------------------------------------------------------------ S0503 every write, everywhere (T02 InstancedMesh wave)
const N = 100;
const Field: React.FC<{f: number; waves: number[]}> = ({f, waves}) => {
  const r = useRef<THREE.InstancedMesh>(null);
  // copies of the written board: three 8 x 8 patches elsewhere on the floor
  const copies = useMemo(() => [[20, 70], [70, 30], [80, 80]], []);
  const SRC = [30, 30];
  useLayoutEffect(() => {
    const m = new THREE.Matrix4(), c = new THREE.Color(), a = new THREE.Color(W.walnutD), a2 = new THREE.Color(W.walnut), b = new THREE.Color(C.gold), cp = new THREE.Color(W.maple), fl = new THREE.Color('#ffffff');
    for (let i = 0; i < N * N; i++) {
      const gx = i % N, gz = Math.floor(i / N), x = gx - N / 2, z = gz - N / 2;
      const d = Math.hypot(gx - SRC[0], gz - SRC[1]);
      let w = 0;
      for (const w0 of waves) { if (f < w0) continue; const rr = (f - w0) * 1.6; w = Math.max(w, Math.exp(-(((d - rr) / 3.2) ** 2))); }
      const isCopy = copies.some(([cx, cz]) => gx >= cx && gx < cx + 8 && gz >= cz && gz < cz + 8);
      const isSrc = gx >= SRC[0] - 4 && gx < SRC[0] + 4 && gz >= SRC[1] - 4 && gz < SRC[1] + 4;
      const h = 0.4 + w * 4;
      m.makeScale(0.86, h, 0.86).setPosition(x, h / 2, z);
      r.current!.setMatrixAt(i, m);
      const base = isSrc ? b : isCopy ? cp : ((gx + gz) % 2 ? a : a2);
      r.current!.setColorAt(i, c.copy(base).lerp(isCopy ? fl : b, w));
    }
    r.current!.instanceMatrix.needsUpdate = true; r.current!.instanceColor!.needsUpdate = true;
  }, [f, waves]);
  return <instancedMesh ref={r} args={[undefined, undefined, N * N]} frustumCulled={false}><boxGeometry /><meshStandardMaterial roughness={0.6} /></instancedMesh>;
};
export const S0503: React.FC = () => {
  const S = useS();
  const waves = [S.at('go'), S.at('hears', 20), S.at('throws')];
  const n = waves.filter(w => S.f >= w).length;
  return <>
    <div style={{position: 'absolute', inset: 0, background: '#0f0d0b'}} />
    <Stage3D p={[-30, 62, 70]} look={[0, 0, 4]} fov={40}>
      <Field f={S.f} waves={waves} />
    </Stage3D>
    <div style={{position: 'absolute', left: 110, top: 130, padding: '14px 24px', background: rgba('#0f0d0b', 0.75), borderRadius: 14, opacity: S.lin('wt', 12)}}>
      <div style={{fontFamily: FONT, fontSize: 38, fontWeight: 800, color: C.text}}>write-through</div>
      <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim}}>every write goes through, and every cache listens</div>
    </div>
    <div style={{position: 'absolute', left: 1480, top: 860, padding: '10px 22px', background: rgba('#0f0d0b', 0.75), borderRadius: 14, fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.gold, opacity: S.lin('go', 12)}}>writes: {n}</div>
    <div style={{position: 'absolute', left: 110, top: 880, padding: '10px 22px', background: rgba('#0f0d0b', 0.75), borderRadius: 14, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: W.maple, opacity: S.lin('hears', 12)}}>light squares: copies of the written board, updated as the wave passes</div>
    <Lbl x={1000} y={140} w={820} right s={34} wt={800} c="#ff8a7a" style={{textShadow: '0 2px 12px #000'}} o={S.lin('throws', 12)}>every write costs the whole room</Lbl>
  </>;
};

// ------------------------------------------------------------------ S0504 from the table to the blueprint (saturation, then Rough.js)
const TableView: React.FC<{tilt: number; has: boolean; moved: number; tex: THREE.Texture}> = ({tilt, has, moved, tex}) => {
  const p: V3 = [0, mix(3.4, 6.5, tilt), mix(3.6, 0.01, tilt)];
  return <Stage3D p={p} look={[0, 0, 0]} fov={40} w={520} h={420}>
    <color attach="background" args={['#1a1714']} />
    <mesh position={[0, -0.2, 0]} receiveShadow castShadow><boxGeometry args={[4.2, 0.3, 3]} /><meshStandardMaterial color={W.walnutL} roughness={0.6} /></mesh>
    {has ? <>
      <Board3D size={2.2} tex={tex} position={[0, 0.06, 0]} />
      <mesh geometry={PAWN3} position={[mix(-0.41, -0.41, moved), 0.06, mix(0.69, 0.14, moved)]} scale={[0.75, 0.75, 0.75]} castShadow><meshStandardMaterial color="#efe2c4" roughness={0.35} /></mesh>
    </> : null}
  </Stage3D>;
};
const STATES: {t: Tok; m: string; cue: string}[] = [
  {t: 'M', m: 'modified: changed here, not written back', cue: 'm'},
  {t: 'E', m: 'exclusive: unchanged, only here', cue: 'e'},
  {t: 'S', m: 'shared: unchanged, maybe elsewhere', cue: 's'},
  {t: 'I', m: 'invalid: empty or dropped', cue: 'i'},
];
export const S0504: React.FC = () => {
  const S = useS();
  const fonts = useFontsReady();
  const tex = useMemo(() => fonts ? boardTexture() : null, [fonts]);
  const tilt = S.ease('many', 24), flat = S.lin('many', 16, 26);
  const drain = S.ease('write', 30);
  // tokens: A gets E, then S (with B), then M; B: S, then I
  const tokA: Tok | null = S.on('write', 20) ? 'M' : S.on('share') ? 'S' : S.on('excl') ? 'E' : null;
  const tokB: Tok | null = S.on('write', 10) ? 'I' : S.on('share') ? 'S' : null;
  const X = [190, 700, 1210];
  const ink = '#e6dccb';
  const op = (seed: number, c = ink, w = 3) => ({seed, roughness: 1.3, stroke: c, strokeWidth: w});
  const BP: Record<string, [number, number]> = {I: [420, 620], E: [880, 420], S: [880, 820], M: [1340, 620]};
  const arrow = (a: string, b: string, label: string, seed: number, t: number, dy = 0) => {
    const [x1, y1] = BP[a], [x2, y2] = BP[b], ang = Math.atan2(y2 - y1, x2 - x1);
    const sx = x1 + Math.cos(ang) * 80, sy = y1 + Math.sin(ang) * 80 + dy, ex = x2 - Math.cos(ang) * 80, ey = y2 - Math.sin(ang) * 80 + dy;
    return <g key={seed} opacity={t}>
      <RP d={gen.line(sx, sy, ex, ey, op(seed, ink, 3))} t={t} />
      <RP d={gen.linearPath([[ex - Math.cos(ang - 0.4) * 26, ey - Math.sin(ang - 0.4) * 26], [ex, ey], [ex - Math.cos(ang + 0.4) * 26, ey - Math.sin(ang + 0.4) * 26]], op(seed + 1, ink, 3))} t={t} />
      <text x={(sx + ex) / 2} y={(sy + ey) / 2 - 16} textAnchor="middle" fontFamily={HAND} fontSize={28} fill={C.gold}>{label}</text>
    </g>;
  };
  return <>
    <Room lamp={[50, 50]} />
    {/* the legend of tokens */}
    <div style={{position: 'absolute', left: 110, top: 130, display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 40, rowGap: 8, opacity: 1 - flat}}>
      {STATES.map(s => <div key={s.t} style={{display: 'flex', alignItems: 'center', gap: 14, opacity: S.lin(s.cue, 12)}}>
        <svg width={56} height={56}><Token x={28} y={28} t={s.t} r={24} /></svg>
        <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text}}><b style={{color: TOK[s.t]}}>{s.t}</b> {s.m}</span>
      </div>)}
    </div>
    {tex && flat < 1 ? X.map((x, i) => {
      const has = i === 0 ? S.on('excl') : i === 1 ? S.on('share') : false;
      const view = <TableView tilt={tilt} has={has} moved={i === 0 ? S.ease('write', 20, 20) : 0} tex={tex} />;
      return <div key={i} style={{position: 'absolute', left: x, top: 330, width: 520, height: 420, opacity: (1 - flat) * S.lin(0, 12, i * 6), borderRadius: 18, overflow: 'hidden', boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}}>
        {i === 1 ? <Fx w={520} h={420} effects={[saturation({amount: mix(1, 0, drain)})]}>{view}</Fx> : view}
      </div>;
    }) : null}
    {flat < 1 ? <Sv>
      {X.map((x, i) => <Tx key={i} x={x + 260} y={800} s={30} w={700} c={C.dim} o={1 - flat}>{['cache A', 'cache B', 'cache C'][i]}</Tx>)}
      {tokA ? <Token x={X[0] + 470} y={380} t={tokA} r={34} o={1 - flat} /> : null}
      {tokB ? <Token x={X[1] + 470} y={380} t={tokB} r={34} o={1 - flat} /> : null}
      {S.on('asks') && !S.on('excl') ? <Tx x={X[0] + 260} y={860} s={28} c={C.gold}>A misses: anyone have board 7?</Tx> : null}
      {S.on('excl') && !S.on('share') ? <Tx x={X[0] + 260} y={860} s={28} c={TOK.E}>nobody: from the next level, exclusive</Tx> : null}
      {S.on('share') && !S.on('write') ? <Tx x={X[1] + 10} y={860} s={28} c={TOK.S}>B asks too: both shared</Tx> : null}
      {S.on('write') ? <Tx x={X[1] + 10} y={860} s={28} c={TOK.M} o={1 - flat}>A writes: B drops its copy first</Tx> : null}
    </Sv> : null}
    {flat > 0 ? <Sv>
      <g opacity={flat}>
        <rect x={0} y={0} width={1920} height={1080} fill="#16304a" opacity={0.92} />
        {Array.from({length: 40}, (_, i) => <line key={'g' + i} x1={i * 50} x2={i * 50} y1={0} y2={1080} stroke="#3a6a96" strokeWidth={1} opacity={0.4} />)}
        {Array.from({length: 22}, (_, i) => <line key={'h' + i} y1={i * 50} y2={i * 50} x1={0} x2={1920} stroke="#3a6a96" strokeWidth={1} opacity={0.4} />)}
        {Object.entries(BP).map(([t, [x, y]], i) => <g key={t}>
          <RP d={gen.circle(x, y, 140, op(300 + i, TOK[t as Tok], 4))} t={S.lin('many', 16, 30 + i * 4)} />
          <text x={x} y={y + 22} textAnchor="middle" fontFamily={HAND} fontSize={64} fontWeight={700} fill={TOK[t as Tok]}>{t}</text>
        </g>)}
        {arrow('I', 'E', 'read, nobody has it', 400, S.lin('many', 16, 44))}
        {arrow('E', 'S', 'another reads', 410, S.lin('many', 16, 50))}
        {arrow('E', 'M', 'write', 420, S.lin('many', 16, 56))}
        {arrow('S', 'M', 'write', 430, S.lin('many', 16, 60))}
        {[[1640, 330, 'O'], [1640, 880, 'F']].map(([x, y, t], i) => <g key={i} opacity={0.45 * S.lin('many', 16, 70)}>
          <RP d={gen.circle(x as number, y as number, 110, op(500 + i, ink, 2))} />
          <text x={x as number} y={(y as number) + 18} textAnchor="middle" fontFamily={HAND} fontSize={48} fill={ink}>{t}</text>
        </g>)}
        <text x={1640} y={620} textAnchor="middle" fontFamily={HAND} fontSize={34} fill={ink} opacity={0.7 * S.lin('many', 16, 74)}>variants</text>
        <text x={420} y={200} fontFamily={HAND} fontSize={40} fill={ink}>the protocol, as a blueprint</text>
      </g>
    </Sv> : null}
  </>;
};
