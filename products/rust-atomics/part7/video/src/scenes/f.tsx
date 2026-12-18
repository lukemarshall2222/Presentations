// S6 reordering: store buffer, invalidation queue, pipelining, invisible from inside
import React, {useMemo} from 'react';
import {zigzag} from '@remotion/effects/zigzag';
import {C, FONT, MONO, rgba, useS, Sv, Tx, Lbl, Room, Board, boardCell, W, TOK, Token, Tok, CORAL, mix, seg, cl01, PieceDefs, Piece} from '../world';
import {Fx, Illus, Note} from '../series';
import {Stage3D, useFontsReady, textTexture, project, THREE, V3} from '../lib3d';
import {Board3D, sq3, PAWN3} from '../tex3d';

// ------------------------------------------------------------------ S0601 the pocket set
const MOVES601 = [{k: 52, to: 36, kind: 'pawn' as const}, {k: 62, to: 45, kind: 'knight' as const}, {k: 51, to: 35, kind: 'pawn' as const}];
export const S0601: React.FC = () => {
  const S = useS();
  // move i lands on the pocket set at once, then is copied onto the table board a moment later
  const tP = (i: number) => S.at('carries', i * 26), tT = (i: number) => S.at('background', i * 26 + 10);
  const sqT = 64, TX = 560, TY = 330, sqP = 34, PX = 150, PY = 560, OX = 1380, OY = 380, sqO = 44;
  const pieces = (n: number, which: 'table' | 'pocket' | 'other') => {
    const out: {k: number; kind: 'pawn' | 'knight' | 'rook' | 'king'; hot?: boolean}[] = [];
    for (let f = 0; f < 8; f++) out.push({k: 48 + f, kind: 'pawn'});
    out.push({k: 62, kind: 'knight'}, {k: 57, kind: 'knight'}, {k: 56, kind: 'rook'}, {k: 63, kind: 'rook'}, {k: 60, kind: 'king'});
    MOVES601.forEach((m, i) => {
      const done = which === 'pocket' ? S.f >= tP(i) : S.f >= tT(i);
      if (done) { const p = out.find(o => o.k === m.k); if (p) { p.k = m.to; p.hot = which === 'pocket' && S.f < tT(i); } }
    });
    return out;
  };
  const drawSet = (x: number, y: number, sq: number, which: 'table' | 'pocket' | 'other', id: string) => <g>
    <Board x={x} y={y} sq={sq} id={id} />
    {pieces(0, which).map((p, i) => { const c = boardCell(x, y, sq, p.k); return <Piece key={i} x={c.x + sq / 2} y={c.y + sq / 2 - sq * 0.08} s={sq / 64} kind={p.kind} c={p.hot ? C.gold : '#efe6d2'} />; })}
  </g>;
  const look = S.on('reads') ? S.ease('reads', 16) : 0;
  return <>
    <Room lamp={[40, 35]} />
    <Sv>
      <PieceDefs />
      <rect x={80} y={240} width={1080} height={700} rx={30} fill={W.walnutL} opacity={0.35} />
      {drawSet(TX, TY, sqT, 'table', 's601t')}
      <g opacity={S.lin('sb', 12)}>
        <rect x={PX - 24} y={PY - 24} width={8 * sqP + 48} height={8 * sqP + 48} rx={14} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="10 8" />
        {drawSet(PX, PY, sqP, 'pocket', 's601p')}
        <text x={PX + 4 * sqP} y={PY - 40} textAnchor="middle" fontFamily={FONT} fontSize={28} fontWeight={800} fill={C.gold}>pocket set: store buffer</text>
      </g>
      <text x={TX + 4 * sqT} y={TY - 30} textAnchor="middle" fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.dim}>table board: what other cores see</text>
      {/* copying arrows from pocket to table */}
      {MOVES601.map((m, i) => { const p = seg(S.f, tT(i) - 12, tT(i)); return p > 0 && p < 1 ? <path key={i} d={`M ${PX + 8 * sqP + 10} ${PY + 80} Q ${TX - 40} ${PY + 40} ${TX + 20} ${TY + 300}`} fill="none" stroke={C.gold} strokeWidth={5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} /> : null; })}
      {/* the core reading: checks its own pocket set first */}
      {look > 0 ? <g opacity={look * (1 - S.lin('others', 10))}>
        <circle cx={PX + 4 * sqP} cy={PY + 4 * sqP} r={170} fill="none" stroke={C.green} strokeWidth={6} />
        <text x={PX + 4 * sqP} y={PY + 8 * sqP + 70} textAnchor="middle" fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.green}>its own reads check here first</text>
      </g> : null}
      {/* another table, looking at the table board */}
      <g opacity={S.lin('others', 14)}>
        <rect x={OX - 40} y={OY - 70} width={8 * sqO + 80} height={8 * sqO + 150} rx={24} fill={W.walnutL} opacity={0.35} />
        {drawSet(OX, OY, sqO, 'table', 's601o')}
        <text x={OX + 4 * sqO} y={OY - 26} textAnchor="middle" fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.text}>another core</text>
        <text x={OX + 4 * sqO} y={OY + 8 * sqO + 50} textAnchor="middle" fontFamily={FONT} fontSize={28} fontWeight={700} fill={CORAL}>sees the old position</text>
      </g>
    </Sv>
    <Lbl x={110} y={130} w={1700} s={32} wt={700} o={S.lin('sb', 12)}>store buffer: writes wait here; this core sees them, other cores don't yet</Lbl>
    <Illus x={1640} y={970} t="illustration" at="sb" />
  </>;
};

// ------------------------------------------------------------------ S0602 notes, face down
export const S0602: React.FC = () => {
  const S = useS();
  const sq = 58, bx = 300, by = 330;
  const flip = S.ease('late', 18);
  const cleared = flip > 0.5;
  // reads: every 22 frames from the start; the last few before the flip came after the first note arrived: late
  const f0 = S.at('iq', 10), fNote = S.at('wait', 10);
  const reads: {f: number; late: boolean}[] = [];
  const step = Math.max(22, (S.at('late') - f0) / 20);
  for (let f = f0; f < S.at('late'); f += step) reads.push({f, late: f >= fNote});
  const notes = [0, 1, 2].map(i => S.ease('wait', 16, i * 24));
  return <>
    <Room lamp={[40, 35]} />
    <Sv>
      <PieceDefs />
      <rect x={160} y={230} width={1560} height={700} rx={30} fill={W.walnutL} opacity={0.35} />
      <g opacity={cleared ? 0.25 : 1}><Board x={bx} y={by} sq={sq} id="s602" /></g>
      {!cleared ? [[2, 6, 'pawn'], [3, 4, 'knight'], [5, 3, 'pawn'], [6, 7, 'rook']].map(([f, r, k], i) => <Piece key={i} x={bx + (f as number) * sq + sq / 2} y={by + (r as number) * sq + sq / 2 - 4} s={sq / 64} kind={k as any} />) : null}
      <text x={bx + 4 * sq} y={by - 30} textAnchor="middle" fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.dim}>this cache's copy of board 7</text>
      <Token x={bx + 8 * sq + 50} y={by + 10} t={cleared ? 'I' : 'S'} r={32} />
      {/* notes, face down, stacking up */}
      {notes.map((p, i) => p > 0 ? <g key={i} transform={`translate(${mix(1900, 900 + i * 14, p)},${470 - i * 14}) rotate(${-4 + i * 3})`}>
        <rect x={0} y={0} width={300} height={180} rx={12} fill={i === 2 && flip > 0 ? (flip < 0.5 ? '#cdbf9f' : '#f3ead6') : '#8b6f4e'} stroke="#3b2a1d" strokeWidth={3} transform={i === 2 ? `translate(150,0) scale(${Math.abs(1 - 2 * flip)},1) translate(-150,0)` : undefined} />
        {i !== 2 || flip < 0.5 ? <path d="M 20 20 L 280 160 M 280 20 L 20 160" stroke="rgba(0,0,0,0.15)" strokeWidth={3} /> : <text x={150} y={104} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={800} fill={W.ink} transform={`translate(150,0) scale(${Math.abs(1 - 2 * flip)},1) translate(-150,0)`}>drop board 7</text>}
      </g> : null)}
      {S.on('wait') ? <text x={1050} y={740} textAnchor="middle" fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.dim}>"drop this line" waits, face down</text> : null}
      {/* the reads, as a strip of ticks */}
      <line x1={300} x2={1640} y1={860} y2={860} stroke={C.line} strokeWidth={3} />
      <text x={290} y={868} textAnchor="end" fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.dim}>reads</text>
      {reads.filter(r => S.f >= r.f).map((r, i) => { const x = 320 + i * 60; return <g key={i}>
        <rect x={x} y={836} width={40} height={48} rx={8} fill={r.late && cleared ? rgba(C.slate, 0.7) : rgba(C.green, 0.75)} />
        <text x={x + 20} y={870} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.bg}>{r.late && cleared ? '!' : '✓'}</text>
      </g>; })}
      {cleared ? <text x={1640} y={920} textAnchor="end" fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.slate}>slate: already late</text> : null}
    </Sv>
    <Lbl x={110} y={130} w={1700} s={32} wt={700} o={S.lin('iq', 12)}>invalidation queue: "drop this line" can wait a moment</Lbl>
    <Illus x={1640} y={130} t="illustration" at="iq" />
  </>;
};

// ------------------------------------------------------------------ S0603 grooves of different lengths (zigzag)
const INSTR = [{t: 'ldr  w8, [x0]', kind: 'load', len: 6}, {t: 'add  w9, w9, #1', kind: 'add', len: 2}, {t: 'add  w10, w10, #2', kind: 'add', len: 2}, {t: 'str  w8, [x1]', kind: 'store', len: 4}];
export const S0603: React.FC = () => {
  const S = useS();
  const f0 = S.at('pipe', 10), spd = 10, gap = 15;
  const fin = INSTR.map((s, i) => f0 + i * gap + s.len * spd);
  const order = INSTR.map((_, i) => i).sort((a, b) => fin[a] - fin[b]);
  const resort = S.ease('ooo', 20, 8);
  const zz = S.f >= S.at('ooo') && S.f < S.at('ooo', 30);
  const P: V3 = [0, 10.5, 8.5], L: V3 = [0, 0, 0.6];
  const xs = [-2.1, -0.7, 0.7, 2.1];
  return <>
    <Room lamp={[40, 30]} />
    <Stage3D p={P} look={L} fov={40} w={1200} h={900} style={{top: 120}}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.32, 0]} receiveShadow><planeGeometry args={[30, 20]} /><meshStandardMaterial color="#2a211b" /></mesh>
      <mesh position={[0, -0.15, 0.8]} receiveShadow castShadow><boxGeometry args={[6, 0.3, 7.6]} /><meshStandardMaterial color={W.maple} roughness={0.6} /></mesh>
      {INSTR.map((s, i) => {
        const z0 = -2.4, z1 = z0 + s.len;
        const t = cl01((S.f - (f0 + i * gap)) / (s.len * spd));
        return <group key={i}>
          <mesh position={[xs[i], 0.005, (z0 + z1) / 2]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[0.36, s.len]} /><meshStandardMaterial color={W.walnutD} roughness={0.9} /></mesh>
          <mesh position={[xs[i], 0.02, z1]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[0.6, 0.08]} /><meshBasicMaterial color={C.gold} toneMapped={false} /></mesh>
          <mesh geometry={PAWN3} position={[xs[i], 0.0, mix(z0, z1, t)]} scale={[1.2, 1.2, 1.2]} castShadow><meshStandardMaterial color={s.kind === 'load' ? '#7fc4ff' : s.kind === 'store' ? C.gold : '#efe2c4'} roughness={0.35} /></mesh>
        </group>;
      })}
    </Stage3D>
    <Sv>{INSTR.map((s, i) => { const [x, y] = project([xs[i], 0, -2.7], P, L, 40, 1200, 900); return <Tx key={i} x={x} y={120 + y - 10} s={26} w={800} c={C.text}>{s.kind}</Tx>; })}</Sv>
    {/* the table: started in program order, finished in arrival order */}
    <div style={{position: 'absolute', left: 1180, top: 250, width: 660}}>
      <div style={{display: 'flex', fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.dim, marginBottom: 10}}><span style={{width: 340}}>started</span><span>finished</span></div>
      <div style={{position: 'relative', height: 4 * 62}}>
        {INSTR.map((s, i) => <div key={i} style={{position: 'absolute', left: 0, top: i * 62, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>{i + 1}. {s.t.split(' ')[0]}</div>)}
        <Fx x={340} y={-10} w={320} h={4 * 62 + 20} effects={zz ? [zigzag({colors: [C.gold, '#7a5a1c'], thickness: 6, gap: 10, amplitude: 8, wavelength: 30, maskToSourceAlpha: true} as any)] : []}>
          {INSTR.map((s, i) => {
            const arrived = S.f >= fin[i];
            const rank = order.indexOf(i);
            const y = mix(i, rank, resort) * 62 + 10;
            return arrived ? <div key={i} style={{position: 'absolute', left: 0, top: y, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: s.kind === 'load' ? '#7fc4ff' : C.text}}>{s.t.split(' ')[0]} <span style={{color: C.dim}}>#{rank + 1}</span></div> : null;
          })}
        </Fx>
      </div>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.gold, marginTop: 30, opacity: S.lin('first', 12)}}>the adds don't wait for the load: they finish first</div>
      <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: CORAL, marginTop: 20, opacity: S.lin('ooo', 12)}}>memory operations complete out of order</div>
    </div>
    <Illus x={1180} y={180} t="illustration" at="pipe" />
  </>;
};

// ------------------------------------------------------------------ S0604 two views (a second canvas standing in for RenderTexture)
const Scene604: React.FC<{t: (i: number) => number; bar: number; tex: THREE.Texture[]}> = ({t, bar, tex}) => {
  const spots: [number, number][] = [[2, 5], [4, 3], [6, 6]];
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.32, 0]} receiveShadow><planeGeometry args={[30, 20]} /><meshStandardMaterial color="#2a211b" /></mesh>
    <mesh position={[0, -0.18, 0]} castShadow receiveShadow><boxGeometry args={[4.6, 0.24, 4.6]} /><meshStandardMaterial color={W.walnutL} /></mesh>
    <Board3D size={3.2} />
    {spots.map(([f, r], i) => { const p = t(i); if (p <= 0) return null; const [x, z] = sq3(f, r, 3.2); return <group key={i} position={[x, mix(2.5, 0.06, p), z]}>
      <mesh castShadow><cylinderGeometry args={[0.17, 0.17, 0.1, 32]} /><meshStandardMaterial color={C.gold} roughness={0.4} /></mesh>
      <mesh position={[0, 0.051, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.15, 32]} /><meshBasicMaterial map={tex[i]} toneMapped={false} /></mesh>
    </group>; })}
    {bar > 0 ? <mesh position={[0, 0.1, 1.72]}><boxGeometry args={[3.4 * bar, 0.08, 0.1]} /><meshStandardMaterial color={W.brass} metalness={0.8} roughness={0.25} /></mesh> : null}
  </>;
};
export const S0604: React.FC = () => {
  const S = useS();
  const fonts = useFontsReady();
  const tex = useMemo(() => fonts ? [1, 2, 3].map(n => textTexture([String(n)], {size: 110, w: 128, h: 128, x: 64, y0: 66, align: 'center', color: W.ink, bg: C.gold, font: 'sans', weight: 800})) : null, [fonts]);
  const sp = S.on('special');
  const base = sp ? S.at('special', 10) : S.at('single', 10);
  const arrive = (order: number[]) => (i: number) => S.ease(base, 12, order.indexOf(i) * 24);
  const inside = arrive([0, 1, 2]), outside = sp ? arrive([0, 1, 2]) : arrive([1, 0, 2]);
  const bar = S.ease('special', 14);
  return <>
    <Room lamp={[50, 30]} />
    {tex ? <Stage3D p={[0, 4.2, -5.6]} look={[0, 0, 0]} fov={40} w={1920} h={880} style={{top: 110}}>
      <Scene604 t={outside} bar={bar} tex={tex} />
    </Stage3D> : null}
    <div style={{position: 'absolute', left: 1300, top: 140, width: 540, height: 380, borderRadius: 16, border: `8px solid ${W.walnutD}`, boxShadow: `0 0 0 3px ${W.brass}, 0 20px 40px rgba(0,0,0,0.6)`, overflow: 'hidden', background: '#000'}}>
      {tex ? <Stage3D p={[0, 3.2, 4.4]} look={[0, 0, 0]} fov={40} w={524} h={364}><Scene604 t={inside} bar={bar} tex={tex} /></Stage3D> : null}
      <div style={{position: 'absolute', left: 12, top: 8, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.text, textShadow: '0 2px 8px #000'}}>from A's own seat</div>
    </div>
    <Lbl x={110} y={140} w={900} s={34} wt={800} c={C.text}>from table B, watching A's board</Lbl>
    <Lbl x={1300} y={540} w={540} s={30} wt={800} c={C.green} o={S.lin('single', 12)}>from inside: always in order</Lbl>
    <Lbl x={110} y={190} w={900} s={30} wt={800} c={CORAL} o={S.lin('other', 12)}>from outside: maybe not</Lbl>
    <Lbl x={110} y={900} w={1100} s={30} wt={700} c={W.brass} o={S.lin('special', 12)}>a special instruction: a brass bar, and the order holds in both views</Lbl>
    <Note x={110} y={960} w={1100} at="depends">which ones exist, and what they forbid, depends on the processor</Note>
    <Illus x={1640} y={970} t="illustration" at="single" />
  </>;
};
