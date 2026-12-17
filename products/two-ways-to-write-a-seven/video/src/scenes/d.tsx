// Chapters 6 to 9: spectral clustering; hierarchical clustering; how many clusters; close.
import React from 'react';
import {liquidContours} from '@remotion/effects/liquid-contours';
import {vibrance} from '@remotion/effects/vibrance';
import {C, FONT, MONO, In, T, H, Svg, Arrow, Chip, Ring, rgba, useS} from '../kit';
import {P, CLS, Fx, Illus, Lbl, Txt, lerp, clamp01, rnd, V2, Pl, toS, ellipsePath, PlaneAxes, meanOf, covOf,
  RINGS, KNN, SPEC, RING_KM, RING_SP, ACC_KM, ACC_SP, TRI, TRI_G, SL, CL, SLG, CLG, Merge, FOUR, KM7, ELBOW, SEV_A, SEV_B, SEVENS, SEV_EM} from './_shared';
import {PL4, BOX4, Cross} from './b';
import {PLS, BOXS} from './a';

// ---------------------------------------------------------------- S0601 When groups aren't blobs (the round trip)
const PLR: Pl = {cx: 600, cy: 610, k: 95};
const EMB: Pl = {cx: 1520, cy: 600, k: 170};
export const S0601: React.FC = () => {
  const S = useS();
  const m = toS(PLR), e = toS(EMB);
  const kmOn = S.on('km') && !S.on('graph');
  const go = S.ease('trip', 30), back = S.ease('trip', 30, 70);
  const pos = (i: number): V2 => { const a = m(RINGS[i]), b = e(SPEC.U[i]); const t = go * (1 - back); return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]; };
  const spCol = S.on('trip', 40);
  const kc = RING_KM.m;
  const mid: V2 = [(kc[0][0] + kc[1][0]) / 2, (kc[0][1] + kc[1][1]) / 2], dir: V2 = [-(kc[1][1] - kc[0][1]), kc[1][0] - kc[0][0]];
  const nrm = Math.hypot(...dir), L = 4;
  return (
    <>
      <H color={C.violet}>When groups aren't blobs</H>
      <Svg>
        {S.on('graph') && !S.on('trip') ? KNN.map((nb, i) => nb.map(j => { const a = m(RINGS[i]), b = m(RINGS[j]); return <line key={`${i}_${j}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={rgba(C.slate, 0.45)} strokeWidth={1.5} opacity={S.lin('graph', 20)} />; })) : null}
        {kmOn ? <line x1={m([mid[0] - dir[0] / nrm * L, mid[1] - dir[1] / nrm * L])[0]} y1={m([mid[0] - dir[0] / nrm * L, mid[1] - dir[1] / nrm * L])[1]} x2={m([mid[0] + dir[0] / nrm * L, mid[1] + dir[1] / nrm * L])[0]} y2={m([mid[0] + dir[0] / nrm * L, mid[1] + dir[1] / nrm * L])[1]} stroke={C.red} strokeWidth={3} strokeDasharray="10 8" /> : null}
        {S.on('trip') ? <g opacity={S.lin('trip', 10) * (1 - S.lin('trip', 12, 96))}><circle cx={EMB.cx} cy={EMB.cy} r={EMB.k} fill="none" stroke={C.line} strokeWidth={2} strokeDasharray="6 6" /></g> : null}
        {RINGS.map((_, i) => { const q = pos(i); const col = kmOn ? CLS[RING_KM.lab[i]] : spCol ? [C.amber, C.teal][RING_SP.lab[i]] : P.raw; return <circle key={i} cx={q[0]} cy={q[1]} r={5.5} fill={col} />; })}
      </Svg>
      {kmOn ? <div style={{position: 'absolute', left: 1200, top: 330}}><Chip color={C.red} mono size={28}>{`k-means: ${Math.round(ACC_KM * 100)} % right · a coin toss`}</Chip></div> : null}
      <Lbl at="graph" d={10} x={1200} y={330} c={C.slate} s={26}>{S.on('trip') ? '' : 'each point: edges to its 8 nearest neighbours'}</Lbl>
      <Lbl at="trip" d={20} x={EMB.cx - 140} y={EMB.cy + EMB.k + 30} c={C.dim} s={22}>the new space: each ring collapses</Lbl>
      {S.on('trip', 100) ? <div style={{position: 'absolute', left: 1200, top: 330, opacity: S.lin('trip', 10, 100)}}><Chip color={C.green} mono size={28}>{`spectral: ${Math.round(ACC_SP * 100)} % right`}</Chip></div> : null}
      <Illus x={PLR.cx + 3.3 * PLR.k - 150} y={PLR.cy - 3.5 * PLR.k} o={S.lin('rings', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0602 Similarity spreads (liquidContours)
const NODES: {id: string; p: V2}[] = [{id: 'a', p: [300, 520]}, {id: 'b', p: [470, 450]}, {id: 'c', p: [640, 530]}, {id: '', p: [800, 470]}, {id: '', p: [960, 540]}, {id: '', p: [1120, 470]}, {id: 'd', p: [1280, 540]}];
export const S0602: React.FC = () => {
  const S = useS();
  const spread = S.on('spread') ? (S.f - S.at('spread')) / 22 : -1;
  const rr = S.on('radius') ? lerp(0.6, 2.3, S.ease('radius', 70)) : 0.6;
  const m = toS({cx: 1620, cy: 410, k: 48});
  return (
    <>
      <H color={C.violet}>Similarity spreads</H>
      {NODES.map((n, k) => {
        const arrive = clamp01(spread - k * 0.9), o = arrive * Math.exp(-k * 0.55), r = 70 * arrive;
        if (o < 0.08 || r < 6) return null;
        return (
          <div key={k} style={{position: 'absolute', left: n.p[0] - r, top: n.p[1] - r, width: 2 * r, height: 2 * r, opacity: o, WebkitMaskImage: 'radial-gradient(circle, black 55%, transparent 70%)', maskImage: 'radial-gradient(circle, black 55%, transparent 70%)'}}>
            <Fx w={Math.ceil(2 * r)} h={Math.ceil(2 * r)} effects={[liquidContours({firstColor: C.violet, secondColor: '#1b1240', spacing: 18, scale: 120, complexity: 0.4, smoothness: 1, seed: 4, offsetX: n.p[0] / 50 + spread * 0.2})]}>
              <div style={{position: 'absolute', inset: 0}} />
            </Fx>
          </div>
        );
      })}
      <Svg>
        {NODES.slice(1).map((n, k) => <line key={k} x1={NODES[k].p[0]} y1={NODES[k].p[1]} x2={n.p[0]} y2={n.p[1]} stroke={C.slate} strokeWidth={4} opacity={S.lin('spread', 10)} />)}
        {NODES.map((n, k) => <g key={k} opacity={S.lin('spread', 10)}><circle cx={n.p[0]} cy={n.p[1]} r={16} fill={C.panel2} stroke={C.slate} strokeWidth={4} />{n.id ? <text x={n.p[0]} y={n.p[1] - 26} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={800} fontSize={30}>{n.id}</text> : null}</g>)}
        {S.on('radius') ? <g opacity={S.lin('radius', 12)}>
          {RINGS.filter((_, i) => i % 2 === 0).map((p, i) => { const q = m(p); return <circle key={i} cx={q[0]} cy={q[1]} r={3} fill={P.raw} />; })}
          {RINGS.filter((_, i) => i % 2 === 0).flatMap((p, i, arr) => arr.slice(i + 1).map((q, j) => (Math.hypot(p[0] - q[0], p[1] - q[1]) < rr && Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.0 ? <line key={`${i}_${j}`} x1={m(p)[0]} y1={m(p)[1]} x2={m(q)[0]} y2={m(q)[1]} stroke={Math.abs(Math.hypot(...p) - Math.hypot(...q)) > 1 ? C.red : rgba(C.slate, 0.4)} strokeWidth={1} /> : null)))}
        </g> : null}
      </Svg>
      <Lbl at="spread" d={60} x={300} y={640} c={C.violet} s={28}>a ends up near c, far from d</Lbl>
      <In at="lap" x={300} y={760} w={760}>
        <T s={28} w={700} mono c={C.text}>L = D − B</T>
        <T s={28} w={700} mono c={C.text} style={{marginTop: 8}}>L_rw = I − D⁻¹B</T>
        <T s={28} w={700} mono c={C.text} style={{marginTop: 8}}>L_sym = I − D^(−1/2) B D^(−1/2)</T>
      </In>
      <Lbl at="radius" d={10} x={1180} y={640} c={C.dim} s={24}>{`neighbourhood radius ${rr.toFixed(1)}`}</Lbl>
      <Lbl at="radius" d={60} x={1180} y={680} c={C.red} s={24}>too wide: edges bridge the rings</Lbl>
      <Lbl at="radius" d={70} x={1180} y={720} c={C.text} s={24}>try several settings</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- shared: dendrograms
const LEAVES = ['a', 'b', 'c', 'g', 'd', 'e', 'f'];
const Dendro: React.FC<{merges: Merge[]; x0: number; w: number; base: number; sc: number; shown: number; c?: string; leaves?: string[]; label: string}> = ({merges, x0, w, base, sc, shown, c = C.slate, leaves, label}) => {
  const lv = (leaves ?? LEAVES).filter(l => merges.some(mg => mg.a.includes(l) || mg.b.includes(l)));
  const pos: Record<string, {x: number; h: number}> = {};
  lv.forEach((l, i) => (pos[l] = {x: x0 + (i + 0.5) * (w / lv.length), h: 0}));
  const out: React.ReactNode[] = [];
  merges.slice(0, shown).forEach((mg, k) => {
    const A = pos[mg.a], B = pos[mg.b], y = base - mg.h * sc;
    out.push(<path key={k} d={`M${A.x},${base - A.h * sc} L${A.x},${y} L${B.x},${y} L${B.x},${base - B.h * sc}`} fill="none" stroke={c} strokeWidth={4} />);
    pos[mg.a + mg.b] = {x: (A.x + B.x) / 2, h: mg.h};
  });
  return (
    <g>
      {out}
      {lv.map(l => <text key={l} x={pos[l].x} y={base + 32} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={24}>{l}</text>)}
      <text x={x0} y={base + 70} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={22}>{label}</text>
    </g>
  );
};
const PLT: Pl = {cx: 320, cy: 640, k: 100};
const TriPlane: React.FC<{g?: number; links?: number; mst?: number}> = ({g = 0, links = 0, mst = 0}) => {
  const m = toS(PLT);
  const P2 = TRI;
  const edge = (u: string, v: string, col: string, o: number) => <line x1={m(P2[u])[0]} y1={m(P2[u])[1]} x2={m(P2[v])[0]} y2={m(P2[v])[1]} stroke={col} strokeWidth={4} opacity={o} />;
  return (
    <g>
      {mst > 0 ? <g opacity={mst}>{[['a', 'b'], ['a', 'c'], ['d', 'e'], ['d', 'f'], ['c', 'd']].map(([u, v]) => <g key={u + v}>{edge(u, v, rgba(C.slate, 0.8), 1)}</g>)}</g> : null}
      {links > 0 ? <g>{edge('c', 'd', C.green, links)}{edge('a', 'f', C.red, links)}</g> : null}
      {Object.entries(P2).map(([k, p]) => { const q = m(p); return <g key={k}><circle cx={q[0]} cy={q[1]} r={11} fill={P.raw} /><text x={q[0] - 8} y={q[1] - 18} fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={24}>{k}</text></g>; })}
      {g > 0 ? <g opacity={g}><circle cx={m(TRI_G)[0]} cy={m(TRI_G)[1]} r={12} fill={C.gold} /><text x={m(TRI_G)[0] - 8} y={m(TRI_G)[1] - 18} fill={C.gold} fontFamily={MONO} fontWeight={800} fontSize={24}>g</text></g> : null}
    </g>
  );
};

// ---------------------------------------------------------------- S0701 Only distances (heat table, taxi)
export const S0701: React.FC = () => {
  const S = useS();
  const keys = Object.keys(TRI);
  const dist = (u: string, v: string) => Math.hypot(TRI[u][0] - TRI[v][0], TRI[u][1] - TRI[v][1]);
  const G = {x: 1120, y: 300, s: 70};
  const taxi = S.ease('taxi', 40);
  return (
    <>
      <H color={C.slate}>Only distances</H>
      <Svg>
        {keys.map((u, i) => keys.map((v, j) => { const d = dist(u, v); return <g key={u + v} opacity={S.lin('table', 8, (i + j) * 2)}>
          <rect x={160 + j * 82} y={300 + i * 82} width={76} height={76} rx={8} fill={rgba(C.violet, Math.max(0.05, 0.85 - d / 6))} />
          <text x={160 + j * 82 + 38} y={300 + i * 82 + 46} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={20}>{d.toFixed(1)}</text></g>; }))}
        {keys.map((k, i) => <g key={k} opacity={S.lin('table', 10)}><text x={160 + i * 82 + 38} y={288} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontWeight={700} fontSize={22}>{k}</text><text x={140} y={300 + i * 82 + 46} textAnchor="end" fill={C.dim} fontFamily={MONO} fontWeight={700} fontSize={22}>{k}</text></g>)}
        {S.on('taxi') ? <g opacity={S.lin('taxi', 12)}>
          {Array.from({length: 6}, (_, i) => <line key={'v' + i} x1={G.x + i * G.s} y1={G.y} x2={G.x + i * G.s} y2={G.y + 4 * G.s} stroke={C.line} strokeWidth={10} />)}
          {Array.from({length: 5}, (_, i) => <line key={'h' + i} x1={G.x} y1={G.y + i * G.s} x2={G.x + 5 * G.s} y2={G.y + i * G.s} stroke={C.line} strokeWidth={10} />)}
          <line x1={G.x} y1={G.y + 4 * G.s} x2={G.x + 4 * G.s} y2={G.y + G.s} stroke={C.violet} strokeWidth={5} strokeDasharray={`${350 * taxi} 400`} />
          <path d={`M${G.x},${G.y + 4 * G.s} L${G.x + 4 * G.s},${G.y + 4 * G.s} L${G.x + 4 * G.s},${G.y + G.s}`} fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray={`${490 * S.ease('taxi', 40, 30)} 600`} />
          <circle cx={G.x} cy={G.y + 4 * G.s} r={10} fill={C.text} /><circle cx={G.x + 4 * G.s} cy={G.y + G.s} r={10} fill={C.text} />
        </g> : null}
      </Svg>
      <Lbl at="table" d={20} x={160} y={810} c={C.dim} s={24}>pairwise distances: all it needs</Lbl>
      <Lbl at="taxi" d={30} x={G.x} y={G.y + 4 * G.s + 30} c={C.violet} s={24}>Euclidean: 5</Lbl>
      <Lbl at="taxi" d={60} x={G.x + 200} y={G.y + 4 * G.s + 30} c={C.gold} s={24}>city block: 4 + 3 = 7</Lbl>
      <Lbl at="taxi" d={70} x={G.x} y={G.y + 4 * G.s + 70} c={C.dim} s={22}>both need the inputs on the same scale</Lbl>
      <In at="dir" x={G.x} y={780} w={700}><Chip color={C.slate} size={24}>agglomerative: many groups → one</Chip></In>
      <In at="dir" d={10} x={G.x} y={840} w={700}><Chip color={C.slate} size={24}>divisive: one group → many</Chip></In>
    </>
  );
};

// ---------------------------------------------------------------- S0702 Single link, complete link (growing trees, knife)
const TREE = {sx: 1000, cx: 1440, w: 380, base: 900, sc: 95};
export const S0702: React.FC = () => {
  const S = useS();
  const shown = S.on('tree') ? Math.min(5, 1 + Math.floor((S.f - S.at('tree')) / 18)) : 0;
  const knife = S.on('knife') ? TREE.base - 2 * TREE.sc * S.ease('knife', 30) : TREE.base + 40;
  return (
    <>
      <H color={C.slate}>Single link, complete link</H>
      <Svg>
        <TriPlane links={S.lin('links', 14)} mst={S.on('mst') ? S.lin('mst', 14) : 0} />
        {shown > 0 ? <Dendro merges={SL} x0={TREE.sx} w={TREE.w} base={TREE.base} sc={TREE.sc} shown={shown} c={C.green} leaves={['a', 'b', 'c', 'd', 'e', 'f']} label="single-link" /> : null}
        {shown > 0 ? <Dendro merges={CL} x0={TREE.cx} w={TREE.w} base={TREE.base} sc={TREE.sc} shown={shown} c={C.red} leaves={['a', 'b', 'c', 'd', 'e', 'f']} label="complete-link" /> : null}
        {S.on('knife') ? <g><line x1={TREE.sx - 30} y1={TREE.base - 2 * TREE.sc} x2={TREE.cx + TREE.w + 20} y2={TREE.base - 2 * TREE.sc} stroke={C.gold} strokeWidth={3} strokeDasharray="12 8" opacity={S.lin('knife', 10, 30)} />
          <polygon points={`${TREE.sx - 60},${knife - 10} ${TREE.sx - 20},${knife} ${TREE.sx - 60},${knife + 10}`} fill={C.gold} /></g> : null}
        {[1, 2, 3, 4, 5].map(h => <text key={h} x={TREE.sx - 70} y={TREE.base - h * TREE.sc + 8} fill={C.dim} fontFamily={MONO} fontSize={20} opacity={S.lin('tree', 10)}>{h}</text>)}
      </Svg>
      <Lbl at="links" d={10} x={80} y={300} c={C.green} s={26}>single: closest pair, 3</Lbl>
      <Lbl at="links" d={20} x={80} y={340} c={C.red} s={26}>complete: farthest pair, 5.03</Lbl>
      <Lbl at="knife" d={36} x={TREE.cx + TREE.w - 60} y={TREE.base - 2 * TREE.sc - 44} c={C.gold} s={24}>cut at 2</Lbl>
      <Lbl at="mst" d={10} x={80} y={850} c={C.dim} s={24}>single-link merges: the minimal spanning tree</Lbl>
      <Lbl at="mst" d={30} x={80} y={890} c={C.dim} s={24}>single: can chain · complete: compact</Lbl>
      <Illus x={560} y={460} o={S.lin('links', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0703 Pause: a bridge (chain links)
const ChainLinks: React.FC<{a: V2; b: V2; p: number}> = ({a, b, p}) => {
  const n = 7, ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  return <g>{Array.from({length: n}, (_, i) => { if (i / n > p) return null; const t = (i + 0.5) / n; return <ellipse key={i} cx={lerp(a[0], b[0], t)} cy={lerp(a[1], b[1], t)} rx={18} ry={9} fill="none" stroke={C.gold} strokeWidth={4} transform={`rotate(${ang + (i % 2 ? 0 : 0)} ${lerp(a[0], b[0], t)} ${lerp(a[1], b[1], t)})`} />; })}</g>;
};
export const S0703: React.FC = () => {
  const S = useS();
  const m = toS(PLT);
  const chain = S.on('chain');
  const sl = chain ? SLG : SL, cl = S.on('complete') ? CLG : CL;
  return (
    <>
      <H color={C.slate}>A bridge</H>
      <Svg>
        <TriPlane g={S.lin('q', 12)} />
        {S.on('q') ? <g opacity={S.lin('q', 12, 10)}>
          <text x={(m(TRI.c)[0] + m(TRI_G)[0]) / 2 - 20} y={m(TRI_G)[1] + 44} fill={C.gold} fontFamily={MONO} fontSize={22}>1.5</text>
          <text x={(m(TRI.d)[0] + m(TRI_G)[0]) / 2 - 20} y={m(TRI_G)[1] + 44} fill={C.gold} fontFamily={MONO} fontSize={22}>1.5</text>
        </g> : null}
        {chain ? <><ChainLinks a={m(TRI.c)} b={m(TRI_G)} p={S.lin('chain', 20)} /><ChainLinks a={m(TRI_G)} b={m(TRI.d)} p={S.lin('chain', 20, 14)} /></> : null}
        <Dendro merges={sl} x0={TREE.sx} w={TREE.w} base={TREE.base} sc={TREE.sc} shown={sl.length} c={C.green} label="single-link" />
        <Dendro merges={cl} x0={TREE.cx} w={TREE.w} base={TREE.base} sc={TREE.sc} shown={cl.length} c={C.red} label="complete-link" leaves={S.on('complete') ? LEAVES : ['a', 'b', 'c', 'd', 'e', 'f']} />
        {S.on('cut') ? <line x1={TREE.sx - 30} y1={TREE.base - 2 * TREE.sc} x2={TREE.cx + TREE.w + 20} y2={TREE.base - 2 * TREE.sc} stroke={C.gold} strokeWidth={3} strokeDasharray="12 8" opacity={S.lin('cut', 10)} /> : null}
        {[1, 2, 3, 4, 5].map(h => <text key={h} x={TREE.sx - 70} y={TREE.base - h * TREE.sc + 8} fill={C.dim} fontFamily={MONO} fontSize={20}>{h}</text>)}
      </Svg>
      <In at="q" d={10} x={80} y={290} w={820}><T s={30} w={700}>Add g, halfway between the triangles.</T><T s={32} w={800} c={C.gold} style={{marginTop: 10}}>With single-link, what happens to the tree?</T></In>
      <Lbl at="chain" d={20} x={TREE.sx} y={300} c={C.green} s={26}>single-link: everything merges at 1.5</Lbl>
      <Lbl at="cut" d={14} x={TREE.sx} y={340} c={C.gold} s={26}>a cut at 2: one cluster</Lbl>
      <Lbl at="complete" d={20} x={TREE.cx} y={380} c={C.red} s={26}>complete-link: g waits until 2.55</Lbl>
      <Ring x={1740} y={210} />
    </>
  );
};

// ---------------------------------------------------------------- S0801 k is a knob
const SEVEN_COLS = [C.amber, C.teal, C.green, C.violet, C.red, C.blue, C.gold];
export const S0801: React.FC = () => {
  const S = useS();
  const m = toS(PL4);
  const turn = S.ease('knob', 30);
  const on = S.on('knob', 30);
  return (
    <>
      <H color={C.gold}>k is a knob</H>
      <Svg>
        <PlaneAxes box={BOX4} xl="x₁" yl="x₂" />
        {FOUR.map((p, t) => { const q = m(p); return <circle key={t} cx={q[0]} cy={q[1]} r={6} fill={on ? SEVEN_COLS[KM7.lab[t]] : P.raw} />; })}
        {on ? KM7.m.map((c, j) => <Cross key={j} p={m(c)} s={11} />) : null}
        <g transform="translate(1440 400)">
          <circle r={90} fill={C.panel2} stroke={C.line} strokeWidth={4} />
          {Array.from({length: 7}, (_, i) => { const a = (-210 + i * 40) * Math.PI / 180; return <text key={i} x={118 * Math.cos(a)} y={118 * Math.sin(a) + 8} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>{i + 1}</text>; })}
          <g transform={`rotate(${-210 + turn * 240 + 90})`}><rect x={-8} y={-86} width={16} height={50} rx={6} fill={C.gold} /></g>
          <text y={150} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={800} fontSize={30}>k</text>
        </g>
      </Svg>
      <Lbl at="knob" d={40} x={1300} y={590} c={C.text} s={28}>ask for 7, get 7: real groups split</Lbl>
      {['the application decides: 256 colours', 'plot along the main spread, and look', 'cap the distance to a centre', 'ask an expert, or look at the image'].map((t, i) => <In key={t} at="cards" d={i * 10} x={1260} y={660 + i * 62} w={620}><Chip color={C.teal} size={24}>{t}</Chip></In>)}
      <Illus x={BOX4[2] - 150} y={BOX4[1] - 50} o={S.lin('knob', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0802 Pause: the elbow
export const S0802: React.FC = () => {
  const S = useS();
  const EP = {x: 200, y: 330, w: 900, h: 520};
  const X = (k: number) => EP.x + ((k - 1) / 6) * EP.w, Y = (e: number) => EP.y + EP.h - (e / ELBOW[0]) * EP.h;
  const plotOn = S.on('plot');
  return (
    <>
      <H color={C.gold}>Where's the elbow?</H>
      {!plotOn ? <In at="q" x={200} y={420} w={1100}>
        <T s={30} w={600} c={C.dim}>error, for 1 to 7 clusters</T>
        <T s={52} w={800} mono c={C.text} style={{marginTop: 16}}>{ELBOW.map(e => Math.round(e)).join('  ')}</T>
        <T s={36} w={800} c={C.gold} style={{marginTop: 24}}>How many clusters are there?</T>
      </In> : null}
      <Lbl at="intro" d={10} x={200} y={300} c={C.dim} s={26}>{plotOn ? '' : 'past the elbow: only splitting real groups'}</Lbl>
      {plotOn ? <Svg>
        <line x1={EP.x} y1={EP.y + EP.h} x2={EP.x + EP.w} y2={EP.y + EP.h} stroke={C.dim} strokeWidth={3} /><line x1={EP.x} y1={EP.y} x2={EP.x} y2={EP.y + EP.h} stroke={C.dim} strokeWidth={3} />
        {ELBOW.map((e, i) => <g key={i} opacity={S.lin('plot', 8, i * 4)}><circle cx={X(i + 1)} cy={Y(e)} r={9} fill={C.gold} /><text x={X(i + 1)} y={EP.y + EP.h + 36} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>{i + 1}</text>
          <text x={X(i + 1) + 14} y={Y(e) - 14} fill={C.text} fontFamily={MONO} fontSize={22}>{Math.round(e)}</text></g>)}
        <path d={ELBOW.map((e, i) => `${i ? 'L' : 'M'}${X(i + 1)},${Y(e)}`).join('')} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray={`${1400 * S.ease('plot', 30, 20)} 1600`} />
        <circle cx={X(4)} cy={Y(ELBOW[3])} r={30} fill="none" stroke={C.green} strokeWidth={4} opacity={S.lin('plot', 10, 50)} />
        <text x={EP.x + EP.w} y={EP.y + EP.h + 74} textAnchor="end" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={22}>clusters</text>
      </Svg> : null}
      <Lbl at="plot" d={56} x={X(4) + 40} y={Y(ELBOW[3]) - 90} c={C.green} s={32}>the elbow: 4</Lbl>
      {S.on('tree') ? <Svg><g opacity={S.lin('tree', 12)}><Dendro merges={CL} x0={1350} w={420} base={860} sc={80} shown={CL.length} c={C.slate} leaves={['a', 'b', 'c', 'd', 'e', 'f']} label="in a dendrogram: a large gap" />
        <line x1={1340} y1={860 - 1.6 * 80} x2={1780} y2={860 - 1.6 * 80} stroke={C.green} strokeWidth={3} strokeDasharray="10 8" /></g></Svg> : null}
      <Ring x={1740} y={210} />
    </>
  );
};

// ---------------------------------------------------------------- S0901 Back to the sevens (vibrance)
export const S0901: React.FC = () => {
  const S = useS();
  const m = toS({cx: 640, cy: 620, k: 130});
  const last = SEV_EM[SEV_EM.length - 1];
  const vib = S.on('sevens') ? lerp(-0.8, 0.9, S.ease('sevens', 40, 20)) : -0.8;
  const col = (t: number) => { const h = last.h[t]; return h[0] > 0.5 ? C.amber : C.teal; };
  return (
    <>
      <In at="dna" x={120} y={150} w={900}>
        <div style={{display: 'flex', gap: 30, alignItems: 'center'}}>
          {['ACGTTA', 'ACGATA'].map((s, k) => <div key={s} style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text, letterSpacing: 6}}>{s.split('').map((ch, i) => <span key={i} style={{color: i === 3 ? C.gold : C.text}}>{ch}</span>)}</div>)}
          <Chip color={C.gold} mono size={28}>1 edit</Chip>
        </div>
        <T s={24} w={600} c={C.dim} style={{marginTop: 10}}>documents, graphs, web pages, gene sequences: no vectors needed</T>
      </In>
      {S.on('sevens') ? <div style={{position: 'absolute', left: 0, top: 260, opacity: S.lin('sevens', 12) * (S.on('last') ? 1 : 1)}}>
        <Fx w={1300} h={780} effects={[vibrance({amount: vib})]}>
          <svg width={1300} height={780} style={{position: 'absolute', left: 0, top: 0}}>
            <g transform="translate(0 -260)">
              {SEVENS.map((p, t) => { const q = m(p); return <circle key={t} cx={q[0]} cy={q[1]} r={8} fill={col(t)} />; })}
              {last.S.map((Sx, i) => <path key={i} d={ellipsePath(last.m[i], Sx, 2, m)} fill="none" stroke={[C.amber, C.teal][i]} strokeWidth={4} />)}
            </g>
          </svg>
        </Fx>
      </div> : null}
      <Lbl at="sevens" d={40} x={1180} y={420} c={C.text} s={30}>two components,</Lbl>
      <Lbl at="sevens" d={50} x={1180} y={464} c={C.text} s={30}>found without labels</Lbl>
      <In at="last" x={1150} y={600} w={720}>
        <div style={{padding: '22px 30px', borderRadius: 22, border: `3px solid ${C.gold}`, background: rgba(C.bg, 0.92), fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, textAlign: 'center', lineHeight: 1.3}}>
          Guess the groups, fit them, and repeat. Soften the guesses when points sit between groups. And ask for only as many groups as the data really has.
        </div>
      </In>
    </>
  );
};
