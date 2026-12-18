// S7 memory ordering on real processors
import React, {useMemo} from 'react';
import * as d3 from 'd3';
import {C, FONT, MONO, rgba, useS, Sv, Tx, Lbl, Room, Board, W, ARCH, O, CORAL, mix, seg, cl01, monoStack, AsmCard, RustBit, body, PieceDefs, Piece, rnd} from '../world';
import {Illus, Note} from '../series';
import {RustCard} from '../rustkit';
import {Stage3D, THREE, V3} from '../lib3d';
import {Board3D, sq3, PAWN3} from '../tex3d';
import * as code from '../code';

// ------------------------------------------------------------------ S0701 moves by post (D3 orthographic globe)
const CITIES: [number, number][] = [[-3, 50], [120, 30], [-75, 38], [150, -30]];
export const S0701: React.FC = () => {
  const S = useS();
  const mca = S.on('both');
  const turn = S.f * 0.12 + (mca ? S.ease('both', 40) * 70 : 0);
  const proj = d3.geoOrthographic().scale(340).translate([1360, 600]).rotate([-30 + turn, -15, 0]).clipAngle(90);
  const path = d3.geoPath(proj);
  const grat = d3.geoGraticule10();
  // two moves from player 1; travel times to players 2 and 3 (frames), differing before "both"
  const base = mca ? S.at('both', 40) : S.at('relaxed', 20);
  const T = mca ? [[40, 40], [40, 40]] : [[30, 80], [80, 30]]; // move m to player 2, player 3
  const send = [0, 20];
  const arc = (to: number, m: number) => {
    const t0 = base + send[m], dur = T[m][to - 1], p = cl01((S.f - t0) / dur);
    if (p <= 0) return null;
    const ip = d3.geoInterpolate(CITIES[0], CITIES[to]);
    const pts = d3.range(0, p + 1e-6, Math.max(0.02, p / 30)).map(t => ip(Math.min(t, p)));
    return <path key={`${to}-${m}`} d={path({type: 'LineString', coordinates: pts}) ?? ''} fill="none" stroke={m ? C.teal : C.gold} strokeWidth={5} strokeLinecap="round" />;
  };
  const arrivals = (to: number) => [0, 1].map(m => ({m, f: base + send[m] + T[m][to - 1]})).filter(a => S.f >= a.f).sort((a, b) => a.f - b.f || a.m - b.m).map(a => a.m);
  return <>
    <Room lamp={[60, 40]} />
    <Sv>
      <path d={path({type: 'Sphere'}) ?? ''} fill="#1a2431" stroke={rgba(C.slate, 0.6)} strokeWidth={2} />
      <path d={path(grat) ?? ''} fill="none" stroke={rgba(C.slate, 0.35)} strokeWidth={1.2} />
      {[1, 2].map(to => [0, 1].map(m => arc(to, m)))}
      {CITIES.map((c, i) => { const p = proj(c), vis = d3.geoDistance(c, [30 - turn, 15]) < Math.PI / 2; return p && vis ? <g key={i}>
        <circle cx={p[0]} cy={p[1]} r={12} fill={i === 0 ? C.gold : C.text} stroke={C.bg} strokeWidth={3} />
        <text x={p[0] + 18} y={p[1] - 12} fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.text}>player {i + 1}</text>
      </g> : null; })}
    </Sv>
    {/* the arrival lists */}
    <div style={{position: 'absolute', left: 110, top: 850, display: 'flex', flexDirection: 'column', gap: 8}}>
      {[1, 2].map(to => <div key={to} style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}>player {to + 1}: {arrivals(to).map(m => <span key={m} style={{fontFamily: MONO, color: m ? C.teal : C.gold, marginLeft: 16}}>move {m + 1}</span>)}</div>)}
    </div>
    {!mca ? <Illus x={110} y={800} t="illustration" at="relaxed" /> : null}
    <Lbl x={520} y={866} w={400} s={30} wt={800} c={mca ? C.green : CORAL} o={S.lin(mca ? 'both' : 'relaxed', 12, mca ? 100 : 140)}>{mca ? 'lists match' : 'lists disagree'}</Lbl>
    {/* the orderings */}
    <div style={{position: 'absolute', left: 110, top: 150, width: 820}}>
      {[['Relaxed', 'any reordering', O.rlx, 'relaxed'], ['SeqCst', 'no reordering', O.sc, 'none'], ['Acquire', 'nothing after it may move before it', O.acq, 'acquire'], ['Release', 'nothing before it may move after it', O.rel, 'release']].map(([t, d, c, cue]) => <div key={t} style={{display: 'flex', gap: 18, alignItems: 'baseline', marginBottom: 22, opacity: S.lin(cue, 12)}}>
        <span style={{width: 170, fontFamily: MONO, fontSize: 32, fontWeight: 800, color: c}}>{t}</span>
        <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text}}>{d}</span>
      </div>)}
    </div>
    <div style={{position: 'absolute', left: 110, top: 560, width: 780, padding: '18px 24px', borderRadius: 14, border: `2px solid ${rgba(C.teal, 0.6)}`, background: rgba(C.teal, 0.08), opacity: S.lin('both', 12)}}>
      <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.teal}}>other-multi-copy atomic</div>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text}}>a write reaches every other core at once: x86-64 and ARM64</div>
    </div>
    <Note x={110} y={740} w={780} at="all" d={40}>some processors, graphics cards for instance, don't even promise that</Note>
  </>;
};

// ------------------------------------------------------------------ S0702 the reorder grid
const Bolt: React.FC<{x: number; y: number; p: number}> = ({x, y, p}) => <g transform={`translate(${x},${y})`} opacity={p}>
  <rect x={-70} y={-14} width={140 * p} height={28} rx={8} fill={W.brass} stroke={W.brassD} strokeWidth={3} />
  <circle cx={-70} cy={0} r={20} fill={W.brassD} />
</g>;
export const S0702: React.FC = () => {
  const S = useS();
  const gx = 160, gy = 300, cs = 230;
  const cells = [[0, 0], [0, 1], [1, 0], [1, 1]]; // [first, second]: 0 load, 1 store
  const gateOpen = S.on('gate') ? Math.sin((S.f - S.at('gate')) / 10) * 0.5 + 0.5 : 0;
  const acq = S.ease('acq', 16), rel = S.ease('acq', 16, 20);
  const rows: [string, string, string, string][] = [
    ['x.store(0, Release)', code.X86_STORE_RELEASE, code.X86_STORE_RELAXED, 'Relaxed'],
    ['x.load(Acquire)', code.X86_LOAD_ACQUIRE, code.X86_LOAD_RELAXED, 'Relaxed'],
    ['x.fetch_add(10, AcqRel)', code.X86_ADD_ACQREL, code.X86_ADD_RELAXED, 'Relaxed'],
  ];
  return <>
    <Room lamp={[30, 30]} />
    <Sv>
      <text x={gx + cs} y={gy - 60} textAnchor="middle" fontFamily={FONT} fontSize={28} fontWeight={800} fill={C.dim}>second operation</text>
      <text x={gx - 70} y={gy + cs} textAnchor="middle" fontFamily={FONT} fontSize={28} fontWeight={800} fill={C.dim} transform={`rotate(-90 ${gx - 70} ${gy + cs})`}>first operation</text>
      {['load', 'store'].map((t, i) => <g key={t}>
        <text x={gx + i * cs + cs / 2} y={gy - 18} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={700} fill={C.text}>{t}</text>
        <text x={gx - 18} y={gy + i * cs + cs / 2 + 10} textAnchor="end" fontFamily={MONO} fontSize={28} fontWeight={700} fill={C.text}>{t}</text>
      </g>)}
      {cells.map(([a, b], i) => { const x = gx + b * cs, y = gy + a * cs, gate = a === 1 && b === 0; return <g key={i} opacity={S.lin('strong', 12, i * 4)}>
        <rect x={x + 6} y={y + 6} width={cs - 12} height={cs - 12} rx={16} fill={gate ? rgba(CORAL, 0.12) : rgba(W.walnutL, 0.35)} stroke={gate ? CORAL : W.walnutL} strokeWidth={3} />
        <text x={x + cs / 2} y={y + 44} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={600} fill={C.dim}>may these swap?</text>
        {gate ? <g transform={`translate(${x + 60},${y + 90})`} opacity={S.lin('gate', 12)}>
          <rect x={0} y={0} width={10} height={100} fill={W.brass} />
          <g transform={`translate(10,0) scale(${Math.cos(gateOpen * 1.2)},1)`}>{[0, 1, 2, 3].map(k => <rect key={k} x={k * 26} y={10} width={10} height={80} fill={W.brass} />)}<rect x={0} y={40} width={100} height={8} fill={W.brass} /></g>
          <text x={60} y={136} textAnchor="middle" fontFamily={FONT} fontSize={26} fontWeight={800} fill={CORAL}>yes: delayed store</text>
        </g> : <><Bolt x={x + cs / 2} y={y + cs / 2 + 20} p={S.ease('strong', 14, 10 + i * 6)} /><text x={x + cs / 2} y={y + cs - 30} textAnchor="middle" fontFamily={FONT} fontSize={26} fontWeight={800} fill={W.brass} opacity={S.lin('strong', 12, 20)}>never</text></>}
      </g>; })}
      {/* acquire: a load followed by anything (first-operation row: load); release: anything followed by a store (second column: store) */}
      <rect x={gx + 14} y={gy + 14} width={(2 * cs - 28) * acq} height={cs - 28} rx={14} fill={rgba(O.acq, 0.22)} stroke={O.acq} strokeWidth={5} opacity={acq} />
      <rect x={gx + cs + 22} y={gy + 22} width={cs - 44} height={(2 * cs - 44) * rel} rx={14} fill={rgba(O.rel, 0.18)} stroke={O.rel} strokeWidth={5} strokeDasharray="14 8" opacity={rel} />
      <text x={gx} y={gy + 2 * cs + 50} fontFamily={FONT} fontSize={28} fontWeight={800} fill={O.acq} opacity={acq}>acquire</text>
      <text x={gx + 160} y={gy + 2 * cs + 50} fontFamily={FONT} fontSize={28} fontWeight={800} fill={O.rel} opacity={rel}>release</text>
      <text x={gx + 330} y={gy + 2 * cs + 50} fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.green} opacity={S.lin('acq', 12, 40)}>all on bolted cells</text>
    </Sv>
    <Lbl x={160} y={140} w={700} s={34} wt={800} o={S.lin('strong', 12)}>x86-64: strongly ordered</Lbl>
    {rows.map((r, i) => <React.Fragment key={i}>
      <div style={{position: 'absolute', left: 900, top: 150 + i * 270, opacity: S.lin('free', 12, i * 10)}}><RustBit t={r[0]} s={28} /></div>
      <AsmCard code={body(r[1])} arch="x86" x={900} y={200 + i * 270} w={440} s={26} at="free" d={i * 10} />
      <AsmCard code={body(r[2])} arch="x86" x={1380} y={200 + i * 270} w={440} s={26} at="free" d={i * 10 + 6} title={r[3]} style={{opacity: 0.85}} />
      <Lbl x={1340} y={226 + i * 270} w={40} center s={34} wt={800} c={C.green} o={S.lin('free', 12, i * 10 + 14)}>=</Lbl>
    </React.Fragment>)}
  </>;
};

// ------------------------------------------------------------------ S0703 pinned
export const S0703: React.FC = () => {
  const S = useS();
  const sq = 120, rx = 120, ry = 330;
  const slide = S.ease('slip', 30, 6) * (1 - S.lin('also', 8));
  const pinned = S.on('also');
  const tryP = pinned ? Math.sin(Math.min(1, S.lin('also', 30, 20)) * Math.PI) * 0.35 : 0;
  const storeF = pinned ? 1 + tryP : mix(1, 5, slide);
  return <>
    <Room lamp={[40, 30]} />
    <Sv>
      <PieceDefs />
      {Array.from({length: 8}, (_, f) => <rect key={f} x={rx + f * sq} y={ry} width={sq} height={sq} fill={f % 2 ? W.walnut : W.maple} />)}
      <rect x={rx - 10} y={ry - 10} width={8 * sq + 20} height={sq + 20} rx={10} fill="none" stroke={W.walnutD} strokeWidth={6} />
      <text x={rx} y={ry + sq + 50} fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.dim}>program order →</text>
      <Piece x={rx + 3 * sq + sq / 2} y={ry + sq / 2 - 8} s={1.6} kind="pawn" c="#7fc4ff" />
      <text x={rx + 3.5 * sq} y={ry - 24} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={700} fill="#7fc4ff">load</text>
      <Piece x={rx + storeF * sq + sq / 2} y={ry + sq / 2 - 8 - (slide > 0 && slide < 1 ? 30 : 0)} s={1.6} kind="rook" c={pinned ? O.sc : C.gold} />
      <text x={rx + storeF * sq + sq / 2} y={ry - 24} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={700} fill={pinned ? O.sc : C.gold}>{pinned ? 'xchg' : 'mov (store)'}</text>
      {pinned ? <>
        <text x={rx + 1.5 * sq} y={ry + sq + 90} textAnchor="middle" fontFamily={FONT} fontSize={26} fontWeight={800} fill={O.sc} opacity={S.lin('also', 12)}>also a load</text>
        <line x1={rx + 1.5 * sq} y1={ry + sq / 2} x2={rx + mix(1.5, 8, S.ease('also', 20, 8)) * sq} y2={ry + sq / 2} stroke={O.sc} strokeWidth={6} opacity={0.9} />
        <text x={rx + 8 * sq} y={ry + sq + 50} textAnchor="end" fontFamily={FONT} fontSize={26} fontWeight={800} fill={O.sc} opacity={S.lin('also', 12, 24)}>pinned: it can't slide past</text>
      </> : S.on('slip') ? <text x={rx + 5.5 * sq} y={ry + sq + 90} textAnchor="middle" fontFamily={FONT} fontSize={26} fontWeight={800} fill={CORAL} opacity={S.lin('slip', 12, 20)}>a plain store slips past the load</text> : null}
    </Sv>
    <Lbl x={120} y={140} w={1700} s={34} wt={800} o={S.lin('xchg', 12)}>x86-64: sequentially consistent</Lbl>
    {[['x.store(0, SeqCst)', code.X86_STORE_SEQCST, 'xchg'], ['x.load(SeqCst)', code.X86_LOAD_SEQCST, 'load'], ['x.fetch_add(10, SeqCst)', code.X86_ADD_SEQCST, 'load']].map(([rs, a, cue], i) => <React.Fragment key={i}>
      <div style={{position: 'absolute', left: 120 + i * 580, top: 640, opacity: S.lin(cue, 12, i * 8)}}><RustBit t={rs} s={26} /></div>
      <AsmCard code={body(a)} arch="x86" x={120 + i * 580} y={690} w={540} s={28} at={cue} d={i * 8} hl={i === 0 ? [{line: 1, at: 'xchg', d: 10}] : i === 1 ? [{line: 0, at: 'load', d: 10}] : []} />
    </React.Fragment>)}
    <Illus x={1640} y={140} t="illustration" at="slip" />
  </>;
};

// ------------------------------------------------------------------ S0704 through the checkerboard (two canvases, a square-by-square mask)
const Crossing: React.FC<{f: number; order: number[]; strict: boolean; bases: number[]}> = ({f, order, strict, bases}) => {
  // four pieces cross the board from rank 7 to rank 0; strict: each starts only when the one ahead has arrived
  const dur = 26;
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.32, 0]} receiveShadow><planeGeometry args={[30, 20]} /><meshStandardMaterial color="#2a211b" /></mesh>
    <Board3D size={3.6} />
    {[0, 1, 2, 3].map(i => {
      const start = strict ? i * dur : order[i] * 9, t = cl01((((f - start) % 140) + 140) % 140 / dur);
      const [x, z0] = sq3(2 + i, 7, 3.6), [, z1] = sq3(2 + i, 0, 3.6);
      const col = bases[i] === 1 ? O.rel : bases[i] === 2 ? O.acq : null;
      return <group key={i} position={[x, 0, mix(z0, z1, t)]}>
        <mesh geometry={PAWN3} scale={[1.1, 1.1, 1.1]} castShadow><meshStandardMaterial color="#efe2c4" roughness={0.35} /></mesh>
        {col ? <mesh position={[0, 0.02, 0]}><cylinderGeometry args={[0.26, 0.26, 0.05, 32]} /><meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.5} /></mesh> : null}
      </group>;
    })}
  </>;
};
export const S0704: React.FC = () => {
  const S = useS();
  const tw = S.at('weak'), p = cl01((S.f - tw) / 30);
  const NC = 12, NR = 4, cw = 1920 / NC, ch = 520 / NR;
  const shown: string[] = [];
  for (let r = 0; r < NR; r++) for (let c = 0; c < NC; c++) if (rnd('cb' + r + '-' + c) * 0.7 + (c / NC) * 0.3 < p) shown.push(`M${c * cw} ${r * ch}h${cw}v${ch}h${-cw}z`);
  const clip = shown.length ? `path('${shown.join(' ')}')` : `path('M0 0z')`;
  const bases = [S.on('stlr') ? 1 : 0, 0, S.on('ldar') ? 2 : 0, 0];
  const P: V3 = [0, 3.4, 3.0], L: V3 = [0, 0, 0.3];
  const sc = S.on('nothing');
  const rowsA: [string, string][] = [[code.A8_STORE_RELEASE, 'x.store(0, Release)'], [code.A8_LOAD_ACQUIRE, 'x.load(Acquire)'], [code.A8_ADD_ACQREL, 'x.fetch_add(10, AcqRel)']];
  const rowsS: [string, string][] = [[code.A8_STORE_SEQCST, 'x.store(0, SeqCst)'], [code.A8_LOAD_SEQCST, 'x.load(SeqCst)'], [code.A8_ADD_SEQCST, 'x.fetch_add(10, SeqCst)']];
  const cues = ['stlr', 'ldar', 'ldar'];
  return <>
    <Room lamp={[50, 30]} />
    {p < 1 ? <div style={{position: 'absolute', left: 0, top: 110, width: 1920, height: 520}}>
      <Stage3D p={P} look={L} fov={40} w={1920} h={520}><color attach="background" args={['#241c16']} /><Crossing f={S.f} order={[0, 1, 2, 3]} strict bases={[0, 0, 0, 0]} /></Stage3D>
      <div style={{position: 'absolute', left: 110, top: 20, fontFamily: FONT, fontSize: 32, fontWeight: 800, color: ARCH.x86.c}}>x86-64 room: one after another</div>
    </div> : null}
    {p > 0 ? <div style={{position: 'absolute', left: 0, top: 110, width: 1920, height: 520, clipPath: p < 1 ? clip : undefined}}>
      <Stage3D p={P} look={L} fov={40} w={1920} h={520}><color attach="background" args={['#16202a']} /><Crossing f={S.f} order={[2, 0, 3, 1]} strict={false} bases={bases} /></Stage3D>
      <div style={{position: 'absolute', left: 110, top: 20, fontFamily: FONT, fontSize: 32, fontWeight: 800, color: ARCH.a8.c}}>ARM64 room: any order that suits</div>
    </div> : null}
    {(sc ? rowsS : rowsA).map(([a, rs], i) => <React.Fragment key={(sc ? 's' : 'a') + i}>
      <div style={{position: 'absolute', left: 110 + i * 600, top: 660, opacity: sc ? S.lin('nothing', 12, i * 6) : S.lin(cues[i], 12, i * 10)}}><RustBit t={rs} s={26} /></div>
      <AsmCard code={body(a)} arch="a8" x={110 + i * 600} y={706} w={560} s={26} at={sc ? 'nothing' : cues[i]} d={sc ? i * 6 : i * 10} />
    </React.Fragment>)}
    <Lbl x={110} y={1000 - 40} w={1700} s={30} wt={800} c={sc ? C.green : C.dim} o={S.lin(sc ? 'nothing' : 'cost', 12, sc ? 30 : 0)}>{sc ? 'SeqCst: the same instructions as acquire and release; Relaxed is cheaper' : 'acquire and release cost something here'}</Lbl>
    {S.on('stlr') ? <Lbl x={1380} y={140} w={440} right s={26} wt={700} c={O.rel} o={S.lin('stlr', 12)}>gold base: store-release</Lbl> : null}
    {S.on('ldar') ? <Lbl x={1380} y={176} w={440} right s={26} wt={700} c={O.acq} o={S.lin('ldar', 12)}>green base: load-acquire</Lbl> : null}
    <Illus x={1640} y={590} t="illustration" at="weak" />
  </>;
};

// ------------------------------------------------------------------ S0705 suffix tiles
const TileWord: React.FC<{x: number; y: number; w: string; suf?: string; p?: number; s?: number}> = ({x, y, w, suf = '', p = 1, s = 64}) => {
  const all = w + suf;
  return <g>
    {all.split('').map((ch, i) => { const isS = i >= w.length, k = i - w.length; const sc = isS ? suf.slice(k, k + 1) : '';
      const col = isS ? (sc === 'a' ? O.acq : O.rel) : '#f4ead2';
      const dx = isS ? (1 - p) * 300 : 0;
      return <g key={i} transform={`translate(${x + i * (s + 6) + dx},${y})`} opacity={isS ? p : 1}>
        <rect width={s} height={s} rx={10} fill={col} stroke="rgba(0,0,0,0.4)" strokeWidth={2} />
        <text x={s / 2} y={s * 0.7} textAnchor="middle" fontFamily={MONO} fontSize={s * 0.62} fontWeight={800} fill={W.ink}>{ch}</text>
      </g>; })}
  </g>;
};
export const S0705: React.FC = () => {
  const S = useS();
  const SUF = ['', 'a', 'l', 'al'];
  const groups: [string, string, number][] = [['ldadd', 'four', 110], ['cas', 'cas', 720], ['swp', 'cas', 1180]];
  const tw = S.on('twist');
  return <>
    <Room lamp={[40, 30]} />
    <Lbl x={110} y={130} w={1700} s={32} wt={800} o={S.lin('four', 12)}>newer ARM64 (this laptop): four flavours each, plain, acquire, release, both</Lbl>
    <Sv>
      <g opacity={1 - S.lin('twist', 12) * 0.85}>
        {groups.map(([w, cue, x], g) => SUF.map((s, i) => <g key={g + '-' + i} opacity={S.lin(cue, 10, g === 2 ? 20 + i * 6 : i * 10)}>
          <TileWord x={x} y={220 + i * 96} w={w} suf={s} s={56} p={S.ease(cue, 14, (g === 2 ? 20 : 0) + i * 10)} />
        </g>))}
      </g>
      {tw ? <g>
        {[['ldapr', 330, 'x.load(Acquire)'], ['ldar', 1110, 'x.load(SeqCst)']].map(([w, x, rs], i) => <g key={i} opacity={S.lin('twist', 12, i * 8)}>
          <TileWord x={x as number} y={560} w={w as string} s={84} />
          <text x={(x as number) + 10} y={530} fontFamily={MONO} fontSize={30} fontWeight={700} fill={C.text}>{rs}</text>
        </g>)}
        {/* an earlier store-release: slips past ldapr, stopped dead by ldar */}
        {(() => { const p1 = S.ease('slip', 30), p2 = S.ease('slip', 30, 36); const y = 740;
          const x1 = mix(180, 860, p1), x2 = mix(1000, 1080, p2);
          return <>
            <line x1={x1 - 120} x2={x1} y1={y} y2={y} stroke={O.rel} strokeWidth={6} opacity={S.lin('slip', 8) * (1 - S.lin('slip', 6, 34))} /><polygon points={`${x1},${y} ${x1 - 22},${y - 12} ${x1 - 22},${y + 12}`} fill={O.rel} opacity={S.lin('slip', 8) * (1 - S.lin('slip', 6, 34))} />
            {S.on('slip', 36) ? <><line x1={x2 - 120} x2={x2} y1={y} y2={y} stroke={O.rel} strokeWidth={6} /><polygon points={`${x2},${y} ${x2 - 22},${y - 12} ${x2 - 22},${y + 12}`} fill={O.rel} /><line x1={1100} x2={1100} y1={y - 40} y2={y + 40} stroke={O.sc} strokeWidth={8} opacity={p2} /></> : null}
            <text x={520} y={y + 60} textAnchor="middle" fontFamily={FONT} fontSize={28} fontWeight={700} fill={O.rel} opacity={S.lin('slip', 12)}>an earlier stlr may slip past</text>
            <text x={1300} y={y + 60} textAnchor="middle" fontFamily={FONT} fontSize={28} fontWeight={700} fill={O.sc} opacity={p2}>stopped</text>
          </>; })()}
      </g> : null}
    </Sv>
    {tw ? <>
      <AsmCard code={body(code.M4_LOAD_ACQUIRE)} arch="m4" x={330} y={840} w={540} s={26} at="twist" />
      <AsmCard code={body(code.M4_LOAD_SEQCST)} arch="m4" x={1110} y={840} w={540} s={26} at="twist" d={8} />
    </> : null}
    {tw ? <Lbl x={110} y={460} w={1700} center s={30} wt={800} c={C.gold} o={S.lin('differ', 12)}>here, acquire and SeqCst loads finally differ</Lbl> : null}
  </>;
};

// ------------------------------------------------------------------ S0706 j'adoube
export const S0706: React.FC = () => {
  const S = useS();
  const lift = S.on('lockor') ? Math.sin(cl01(S.lin('lockor', 40, 10)) * Math.PI) : 0;
  const line = S.ease('across', 20);
  const moves = ['1. e4  e5', '2. Nf3  Nc6', '3. Bb5  a6', '4. Ba4  Nf6', '5. O-O  Be7', '6. Re1  b5'];
  const mx = 1240, my = 300, mh = 70;
  return <>
    <Room lamp={[40, 30]} />
    <Lbl x={110} y={130} w={1100} s={30} wt={700} c={C.dim} i>j'adoube: "I adjust". Touching a piece just to straighten it is not a move.</Lbl>
    <Sv>
      <PieceDefs />
      {/* x86-64: three fences that compile to nothing */}
      {['Acquire', 'Release', 'AcqRel'].map((t, i) => <g key={t} opacity={S.lin('nothing', 12, i * 8)}>
        <rect x={110 + i * 220} y={260} width={160} height={160} fill={i % 2 ? W.walnut : W.maple} stroke={W.walnutD} strokeWidth={4} />
        <text x={190 + i * 220} y={355} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={800} fill={i % 2 ? W.maple : W.ink}>ret</text>
        <text x={190 + i * 220} y={460} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={700} fill={C.text}>fence({t})</text>
      </g>)}
      {/* SeqCst: the piece lifted and set back on its own square */}
      <g opacity={S.lin('lockor', 12)}>
        <rect x={800} y={260} width={160} height={160} fill={W.maple} stroke={W.walnutD} strokeWidth={4} />
        <Piece x={880} y={345 - lift * 90} s={1.5} kind="knight" c="#efe6d2" />
        <text x={880} y={460} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={700} fill={C.text}>fence(SeqCst)</text>
      </g>
      {/* the move list, and the barriers across it */}
      <text x={mx} y={my - 30} fontFamily={FONT} fontSize={26} fontWeight={800} fill={C.dim}>the move list</text>
      {moves.map((m, i) => <text key={i} x={mx} y={my + 30 + i * mh} fontFamily={MONO} fontSize={30} fontWeight={700} fill={C.text}>{m}</text>)}
      {line > 0 ? <line x1={mx - 30} x2={mx - 30 + 520 * line} y1={my + 2 * mh + 54} y2={my + 2 * mh + 54} stroke={O.sc} strokeWidth={7} /> : null}
      {S.on('arm') ? <><line x1={mx - 30} x2={mx + 490} y1={my + 4 * mh + 54} y2={my + 4 * mh + 54} stroke={ARCH.a8.c} strokeWidth={5} strokeDasharray="16 10" opacity={S.lin('arm', 12)} />
        <text x={mx + 500} y={my + 4 * mh + 62} fontFamily={MONO} fontSize={26} fontWeight={700} fill={ARCH.a8.c} opacity={S.lin('arm', 12)}>dmb ishld</text></> : null}
      {S.on('full') ? [0, 3, 5].map((k, i) => <g key={k} opacity={S.lin('full', 12, i * 6)}><line x1={mx - 30} x2={mx + 490} y1={my + k * mh + 54} y2={my + k * mh + 54} stroke={ARCH.a8.c} strokeWidth={6} />
        <text x={mx + 500} y={my + k * mh + 62} fontFamily={MONO} fontSize={26} fontWeight={700} fill={ARCH.a8.c}>dmb ish</text></g>) : null}
    </Sv>
    <AsmCard code={body(code.X86_FENCE_ACQUIRE)} arch="x86" x={110} y={540} w={600} s={26} at="nothing" title="Acquire, Release, AcqRel" />
    <AsmCard code={body(code.X86_FENCE_SEQCST)} arch="x86" x={110} y={700} w={600} s={26} at="lockor" title="SeqCst" />
    <Note x={110} y={870} w={600} at="lockor" d={20}>older compilers: mfence</Note>
    <Lbl x={750} y={720} w={480} s={26} c={O.sc} wt={700} o={S.lin('across', 12)}>nothing is reordered across a locked instruction</Lbl>
    <Lbl x={750} y={800} s={24} c={C.dim} o={S.lin('arm', 12)}>fence(Acquire)</Lbl>
    <AsmCard code={body(code.A8_FENCE_ACQUIRE)} arch="a8" x={750} y={836} w={330} s={26} at="arm" />
    <Lbl x={1110} y={800} s={24} c={C.dim} o={S.lin('full', 12)}>the other three</Lbl>
    <AsmCard code={body(code.A8_FENCE_SEQCST)} arch="a8" x={1110} y={836} w={330} s={26} at="full" />
  </>;
};
