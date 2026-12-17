// Chapters 4 and 5: classification by neighbours; keeping only what matters.
import React from 'react';
import {lines} from '@remotion/effects/lines';
import {colorKey} from '@remotion/effects/color-key';
import {C, FONT, MONO, In, T, H, Svg, Chip, Ring, rgba, useS} from '../kit';
import {P, Fx, Illus, Lbl, Txt, lerp, clamp01, V2, Pl, toS, TC, TCL, TC_BOX, KV_Q, KV_W, KV_TOT, KV_WIN, KNN_Q, KNN5, VOR, BOUNDARY, KEPT, vorSub, cellPath, CNN_ORDER, CNN_PASSES, P2NB, P2D, P3PTS, P3ORDER, P3RUN} from './_shared';

// ---------------------------------------------------------------- the two-class plane (recurring element 3)
export const TP: Pl = {cx: 640, cy: 620, k: 150};
const CC = [C.amber, C.teal];
const dist = (a: V2, b: V2) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const PlanePts: React.FC<{pl?: Pl; r?: number; o?: (i: number) => number; only?: (i: number) => boolean}> = ({pl = TP, r = 9, o = () => 1, only = () => true}) => {
  const m = toS(pl);
  return <g>{TC.map((p, i) => (only(i) ? <circle key={i} cx={m(p)[0]} cy={m(p)[1]} r={r} fill={CC[TCL[i]]} stroke={C.bg} strokeWidth={2} opacity={o(i)} /> : null))}</g>;
};
const Frame: React.FC<{pl?: Pl; o?: number}> = ({pl = TP, o = 1}) => {
  const m = toS(pl), a = m([TC_BOX[0], TC_BOX[3]]), b = m([TC_BOX[2], TC_BOX[1]]);
  return <rect x={a[0]} y={a[1]} width={b[0] - a[0]} height={b[1] - a[1]} rx={14} fill="none" stroke={C.line} strokeWidth={2} opacity={o} />;
};
const boundaryEdges = (m: (p: V2) => V2) => VOR.flatMap((es, i) => es.filter(e => e.nb > i && TCL[e.nb] !== TCL[i]).map(e => [m(e.a), m(e.b)]));
const Query: React.FC<{p: V2; c?: string; pl?: Pl}> = ({p, c = C.gold, pl = TP}) => { const q = toS(pl)(p); return <g><circle cx={q[0]} cy={q[1]} r={15} fill={c} stroke={C.bg} strokeWidth={3} /><circle cx={q[0]} cy={q[1]} r={24} fill="none" stroke={c} strokeWidth={3} /></g>; };

// ---------------------------------------------------------------- S0401 Every example votes (ballot boxes)
const BOX = [{x: 1300, c: C.amber}, {x: 1600, c: C.teal}];
const BY = 600;
export const S0401: React.FC = () => {
  const S = useS();
  const m = toS(TP), q = m(KV_Q);
  const order = TC.map((_, i) => i).sort((a, b) => KV_W[b] - KV_W[a]);
  const landT = 22 + TC.length * 1.2;
  const lid = S.ease('win', 20);
  return (
    <>
      <H color={C.violet}>Every example votes</H>
      <Svg>
        <Frame />
        <PlanePts o={() => S.lin('plane', 12)} />
        {S.on('plane', 20) ? <Query p={KV_Q} c={S.on('win', 10) ? CC[KV_WIN] : C.gold} /> : null}
        {BOX.map((b, k) => <g key={k} opacity={S.lin('ballots', 12)}>
          <rect x={b.x} y={BY} width={200} height={240} rx={14} fill={C.panel2} stroke={b.c} strokeWidth={4} />
          <rect x={b.x + 70} y={BY - 2} width={60} height={10} rx={4} fill={C.bg} />
          <g transform={`rotate(${k === KV_WIN ? 38 * lid : 0} ${b.x + 206} ${BY - 14})`}><rect x={b.x - 6} y={BY - 26} width={212} height={22} rx={8} fill={b.c} /></g>
        </g>)}
        {S.on('ballots') ? order.map((i, r) => {
          const t = S.ease('ballots', 22, 10 + r * 1.2);
          if (t <= 0 || t >= 1) return null;
          const p = m(TC[i]), b = BOX[TCL[i]];
          const x = lerp(p[0], b.x + 100, t), y = lerp(p[1], BY, t) - Math.sin(Math.PI * t) * 120;
          return <circle key={i} cx={x} cy={y} r={3 + 16 * Math.sqrt(KV_W[i])} fill={CC[TCL[i]]} stroke={C.bg} strokeWidth={1.5} />;
        }) : null}
      </Svg>
      {BOX.map((b, k) => <Lbl key={k} at="ballots" d={10 + landT} x={b.x + 100} y={BY + 90} c={b.c} s={40} mono center>{KV_TOT[k].toFixed(2)}</Lbl>)}
      {BOX.map((b, k) => <Lbl key={'t' + k} at="ballots" d={10 + landT} x={b.x + 100} y={BY + 150} c={C.dim} s={22} center>total weight</Lbl>)}
      <Lbl at="ballots" d={4} x={1300} y={330} c={C.text} s={28}>each example → its own class's box</Lbl>
      <Lbl at="ballots" d={10} x={1300} y={372} c={C.dim} s={24}>token size = kernel weight at the query</Lbl>
      <In at="win" d={10} x={1260} y={880} w={640}><T s={25} w={700} mono c={C.text}>gᵢ(x) = (1/(N hᵈ)) Σₜ K((x − xᵗ)/h) rᵢᵗ</T></In>
      <Lbl at="win" d={20} x={1260} y={930} c={C.dim} s={22}>rᵢᵗ = 1 only for examples of class i</Lbl>
      <Illus x={1000} y={210} o={S.lin('plane', 12)} />
    </>
  );
};

// ---------------------------------------------------------------- S0402 The k-nn classifier (lines hatching)
export const S0402: React.FC = () => {
  const S = useS();
  const m = toS(TP), q = m(KNN_Q);
  const r5 = dist(TC[KNN5[4]], KNN_Q) * TP.k + 14;
  const grow = S.ease('sphere', 40);
  const cellsO = S.lin('one', 20);
  const a = m([TC_BOX[0], TC_BOX[3]]), b = m([TC_BOX[2], TC_BOX[1]]), W = b[0] - a[0], Hh = b[1] - a[1];
  const local = (p: V2): V2 => { const s = m(p); return [s[0] - a[0], s[1] - a[1]]; };
  const layer = (c: number, ang: number) => (
    <Fx x={a[0]} y={a[1]} w={W} h={Hh} effects={[lines({colors: [CC[c], C.bg], thickness: 7, gap: 0, angle: ang, maskToSourceAlpha: true} as any)]}>
      <svg width={W} height={Hh} style={{position: 'absolute', left: 0, top: 0}}>
        {VOR.map((es, i) => (TCL[i] === c ? <path key={i} d={cellPath(es, local)} fill={CC[c]} /> : null))}
      </svg>
    </Fx>
  );
  return (
    <>
      <H color={C.violet}>The k-nearest-neighbour classifier</H>
      {S.on('one') ? <div style={{position: 'absolute', inset: 0, opacity: cellsO * 0.6}}>{layer(0, 45)}{layer(1, -45)}</div> : null}
      <Svg>
        <Frame />
        {S.on('one') ? VOR.map((es, i) => <path key={i} d={cellPath(es, m)} fill="none" stroke={rgba(C.slate, 0.45)} strokeWidth={1.5} opacity={cellsO} />) : null}
        {S.on('wall') ? boundaryEdges(m).map((e, k) => <line key={k} x1={e[0][0]} y1={e[0][1]} x2={e[1][0]} y2={e[1][1]} stroke={C.violet} strokeWidth={6} strokeLinecap="round" opacity={S.lin('wall', 10, k * 0.6)} />) : null}
        <PlanePts />
        {!S.on('one') ? <>
          <circle cx={q[0]} cy={q[1]} r={r5 * grow} fill={rgba(C.gold, 0.08)} stroke={C.gold} strokeWidth={4} />
          {KNN5.map((i, k) => grow > dist(TC[i], KNN_Q) * TP.k / r5 ? <circle key={i} cx={m(TC[i])[0]} cy={m(TC[i])[1]} r={16} fill="none" stroke={C.gold} strokeWidth={3} /> : null)}
          <Query p={KNN_Q} />
        </> : null}
      </Svg>
      {S.on('sphere', 40) && !S.on('one') ? <div style={{position: 'absolute', left: 1280, top: 360, display: 'flex', gap: 12}}>
        {KNN5.map((i, k) => <div key={i} style={{width: 54, height: 54, borderRadius: 12, background: CC[TCL[i]], opacity: S.lin('sphere', 8, 40 + k * 5)}} />)}
      </div> : null}
      <Lbl at="sphere" d={20} x={1280} y={290} c={C.gold} s={28}>the 5 nearest neighbours</Lbl>
      <Lbl at="sphere" d={70} x={1280} y={450} c={C.text} s={30} mono>P(amber | x) = 3/5</Lbl>
      <Lbl at="equal" x={1280} y={520} c={C.text} s={28}>the majority wins; equal votes</Lbl>
      <Lbl at="equal" d={20} x={1280} y={562} c={C.dim} s={24}>two classes: an odd k avoids ties</Lbl>
      <Lbl at="one" d={10} x={1280} y={660} c={C.text} s={28}>k = 1: the nearest example decides</Lbl>
      <Lbl at="one" d={30} x={1280} y={704} c={C.dim} s={24}>one Voronoi cell per example</Lbl>
      <Lbl at="wall" d={10} x={1280} y={770} c={C.violet} s={28}>boundary: the cell walls between classes</Lbl>
      <Illus x={1000} y={210} />
    </>
  );
};

// ---------------------------------------------------------------- S0403 Pause: who wins the vote?
const P2PL: Pl = {cx: 760, cy: 640, k: 230};
export const S0403: React.FC = () => {
  const S = useS();
  const m = toS(P2PL);
  const kk = S.on('k5') ? 5 : S.on('k3') ? 3 : S.on('k1') ? 1 : 0;
  const cue = kk === 5 ? 'k5' : kk === 3 ? 'k3' : 'k1';
  const prevR = kk === 5 ? P2D[2] : kk === 3 ? P2D[0] : 0;
  const r = kk ? lerp(prevR, P2D[kk - 1], S.ease(cue, 18)) * P2PL.k + 26 : 0;
  const verdict = (k: number) => { const x = P2NB.slice(0, k).filter(n => n.c === 'x').length, o = k - x; return x > o ? `×  ${x} : ${o}` : `○  ${o} : ${x}`; };
  const Sym: React.FC<{c: 'x' | 'o'; x: number; y: number; col: string}> = ({c, x, y, col}) => c === 'x'
    ? <g stroke={col} strokeWidth={7} strokeLinecap="round"><line x1={x - 16} y1={y - 16} x2={x + 16} y2={y + 16} /><line x1={x - 16} y1={y + 16} x2={x + 16} y2={y - 16} /></g>
    : <circle cx={x} cy={y} r={17} fill="none" stroke={col} strokeWidth={7} />;
  return (
    <>
      <H color={C.violet}>Pause: who wins the vote?</H>
      <Lbl at="q" x={1250} y={330} c={C.text} s={30}>Five nearest neighbours,</Lbl>
      <Lbl at="q" d={4} x={1250} y={372} c={C.text} s={30}>nearest first: × ○ ○ × ×</Lbl>
      <Lbl at="q" d={10} x={1250} y={430} c={C.gold} s={30}>One neighbour? Three? Five?</Lbl>
      <Svg>
        {kk ? <circle cx={m([0, 0])[0]} cy={m([0, 0])[1]} r={r} fill={rgba(C.gold, 0.07)} stroke={C.gold} strokeWidth={4} /> : null}
        {P2NB.map((n, i) => { const p = m(n.p); const col = n.c === 'x' ? C.amber : C.teal; return <g key={i}><Sym c={n.c} x={p[0]} y={p[1]} col={col} /><text x={p[0] + 26} y={p[1] - 22} fill={C.dim} fontFamily={MONO} fontSize={24}>{`${i + 1}`}</text></g>; })}
        <Query p={[0, 0]} pl={P2PL} />
      </Svg>
      {[1, 3, 5].map((k, j) => S.on(['k1', 'k3', 'k5'][j]) ? <In key={k} at={['k1', 'k3', 'k5'][j]} d={14} x={1250} y={540 + j * 80}><Chip color={k === 3 ? C.teal : C.amber} size={32} mono>{`k = ${k}:  ${verdict(k)}`}</Chip></In> : null)}
      <Lbl at="k5" d={40} x={1250} y={800} c={C.dim} s={26}>the answer flips twice</Lbl>
      <Ring x={1740} y={300} />
    </>
  );
};

// ---------------------------------------------------------------- S0404 Never worse than twice the best
export const S0404: React.FC = () => {
  const S = useS();
  const base = 860, unit = 110;
  const ks = [1, 5, 25, 125];
  const ki = S.on('more') ? Math.min(3, Math.floor((S.f - S.at('more')) / 40)) : -1;
  const knnH = ki < 0 ? 0 : [1.8, 1.4, 1.15, 1.03][ki];
  return (
    <>
      <H color={C.violet}>Never worse than twice the best</H>
      <Svg>
        <line x1={140} y1={base} x2={1060} y2={base} stroke={C.dim} strokeWidth={3} />
        <g opacity={S.lin('bars', 12)}>
          <rect x={200} y={base - unit} width={150} height={unit} fill={C.slate} />
          <rect x={200} y={base - 2 * unit} width={150} height={2 * unit} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="10 8" />
          <line x1={180} y1={base - unit} x2={1040} y2={base - unit} stroke={rgba(C.slate, 0.6)} strokeWidth={2} strokeDasharray="6 8" />
        </g>
        {S.on('bars', 30) ? <rect x={430} y={base - 1.7 * unit * S.ease('bars', 30, 30)} width={150} height={1.7 * unit * S.ease('bars', 30, 30)} fill={C.gold} /> : null}
        {ki >= 0 ? <rect x={700} y={base - knnH * unit} width={150} height={knnH * unit} fill={rgba(C.gold, 0.75)} /> : null}
      </Svg>
      <Lbl at="bars" x={275} y={base + 20} c={C.slate} s={22} center>Bayes error</Lbl>
      <Lbl at="bars" d={10} x={180} y={base - 2 * unit - 44} c={C.dim} s={22}>2 × Bayes</Lbl>
      <Lbl at="bars" d={30} x={505} y={base + 20} c={C.gold} s={22} center>1-nn, N → ∞</Lbl>
      <Lbl at="more" x={775} y={base + 20} c={C.gold} s={22} center>k-nn</Lbl>
      {ki >= 0 ? <Txt x={700} y={base - knnH * unit - 44} c={C.gold} s={24} mono>{`k = ${ks[ki]}`}</Txt> : null}
      <Lbl at="more" d={20} x={660} y={base + 56} c={C.dim} s={22}>k grows, but more slowly than N</Lbl>
      <Illus x={900} y={330} o={S.lin('bars', 12)} />
      <Lbl at="bars" d={40} x={180} y={300} c={C.text} s={28}>half the information is in the nearest neighbour</Lbl>
      {/* one face per person */}
      {S.on('faces') ? <Svg>
        {[0, 1, 2, 3].map(i => { const x = 1270 + i * 150, y = 560; const hit = i === 2 && S.on('faces', 50); return <g key={i} opacity={S.lin('faces', 10, i * 5)}>
          <circle cx={x} cy={y - 30} r={34} fill="none" stroke={hit ? C.gold : C.slate} strokeWidth={4} />
          <path d={`M${x - 54},${y + 70} Q${x},${y - 10} ${x + 54},${y + 70}`} fill="none" stroke={hit ? C.gold : C.slate} strokeWidth={4} />
          <text x={x} y={y + 110} textAnchor="middle" fill={hit ? C.gold : C.dim} fontFamily={FONT} fontWeight={700} fontSize={22}>{['A', 'B', 'C', 'D'][i]}</text>
        </g>; })}
        <g opacity={S.lin('faces', 12, 30)}>
          <circle cx={1570} cy={780} r={30} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="7 5" />
          <path d={`M1522,880 Q1570,810 1618,880`} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="7 5" />
          <line x1={1570} y1={740} x2={1570} y2={686} stroke={C.gold} strokeWidth={3} opacity={S.lin('faces', 10, 50)} />
        </g>
      </Svg> : null}
      <Lbl at="faces" x={1220} y={400} c={C.text} s={26}>one image per person</Lbl>
      <Lbl at="faces" d={30} x={1650} y={800} c={C.gold} s={22}>new face</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0501 Only the boundary matters (colorKey)
export const S0501: React.FC = () => {
  const S = useS();
  const m = toS(TP);
  const keep = TC.map((_, i) => i).filter(i => BOUNDARY[i]);
  const sub = vorSub(keep);
  const k = S.ease('key', 50);
  const a = m([TC_BOX[0], TC_BOX[3]]), b = m([TC_BOX[2], TC_BOX[1]]), W = b[0] - a[0], Hh = b[1] - a[1];
  const local = (p: V2): V2 => { const s = m(p); return [s[0] - a[0], s[1] - a[1]]; };
  const interior = (c: number) => (
    <Fx x={a[0]} y={a[1]} w={W} h={Hh} effects={[colorKey({keyColor: CC[c], similarity: 0.02 + 0.5 * k, smoothness: 0.05, spillSuppression: 0})]}>
      <svg width={W} height={Hh} style={{position: 'absolute', left: 0, top: 0}}>
        {TC.map((p, i) => (!BOUNDARY[i] && TCL[i] === c ? <circle key={i} cx={local(p)[0]} cy={local(p)[1]} r={9} fill={CC[c]} /> : null))}
      </svg>
    </Fx>
  );
  return (
    <>
      <H color={C.green}>Only the boundary matters</H>
      <Svg>
        <Frame />
        {VOR.map((es, i) => <path key={i} d={cellPath(es, m)} fill={rgba(CC[TCL[i]], 0.1)} stroke={rgba(C.slate, 0.4)} strokeWidth={1.5} opacity={(1 - k) * S.lin('plane', 12)} />)}
        {S.on('key') ? sub.map((es, j) => <path key={j} d={cellPath(es, m)} fill={rgba(CC[TCL[keep[j]]], 0.1)} stroke={rgba(C.slate, 0.4)} strokeWidth={1.5} opacity={k} />) : null}
        {boundaryEdges(m).map((e, j) => <line key={j} x1={e[0][0]} y1={e[0][1]} x2={e[1][0]} y2={e[1][1]} stroke={C.violet} strokeWidth={6} strokeLinecap="round" opacity={S.lin('plane', 12, 20)} />)}
        <PlanePts only={i => BOUNDARY[i]} />
      </Svg>
      {S.on('key') ? <div style={{position: 'absolute', inset: 0}}>{interior(0)}{interior(1)}</div> : <Svg><PlanePts only={i => !BOUNDARY[i]} /></Svg>}
      <Lbl at="key" d={10} x={1280} y={330} c={C.text} s={28}>inside its class's region:</Lbl>
      <Lbl at="key" d={16} x={1280} y={372} c={C.text} s={28}>its nearest neighbour agrees anyway</Lbl>
      <Lbl at="key" d={60} x={1280} y={440} c={C.violet} s={28}>the boundary doesn't move</Lbl>
      <Lbl at="kept" x={1280} y={540} c={C.gold} s={36} mono>{`kept: ${KEPT} of ${TC.length}`}</Lbl>
      <Lbl at="kept" d={14} x={1280} y={600} c={C.text} s={28}>a consistent subset</Lbl>
      <Lbl at="kept" d={24} x={1280} y={642} c={C.dim} s={24}>we want the smallest one</Lbl>
      <Illus x={1000} y={210} />
    </>
  );
};

// ---------------------------------------------------------------- S0502 Condensed nearest neighbour (the gate)
type Ev = {pass: number; i: number; stored: boolean; nn: number};
const EVENTS: Ev[] = (() => {
  const Z: number[] = [], out: Ev[] = [];
  CNN_PASSES.forEach((_, p) => {
    for (const i of CNN_ORDER) {
      if (Z.includes(i)) continue;
      if (!Z.length) { Z.push(i); out.push({pass: p, i, stored: true, nn: -1}); continue; }
      const nb = Z.reduce((b, j) => (dist(TC[j], TC[i]) < dist(TC[b], TC[i]) ? j : b), Z[0]);
      const st = TCL[nb] !== TCL[i]; if (st) Z.push(i);
      out.push({pass: p, i, stored: st, nn: nb});
    }
  });
  return out;
})();
const SPF = [3, 2, 1.2]; // frames per check in each pass
const EV_T: number[] = (() => { let t = 0; return EVENTS.map((e, k) => { const v = t; t += SPF[e.pass] + (k && EVENTS[k - 1].pass !== e.pass ? 20 : 0); return v; }); })();
const LPL: Pl = {cx: 500, cy: 660, k: 92}, RPL: Pl = {cx: 1420, cy: 660, k: 92};
export const S0502: React.FC = () => {
  const S = useS();
  const t = S.on('gate') ? S.f - S.at('gate', 40) : -1;
  const cur = EV_T.filter(v => v <= t).length - 1;
  const ml = toS(LPL), mr = toS(RPL);
  const ev = cur >= 0 ? EVENTS[cur] : null;
  const stored = new Set(EVENTS.slice(0, cur + 1).filter(e => e.stored).map(e => e.i));
  const pass = ev ? ev.pass + 1 : 0;
  const LINES = ['Z ← ∅', 'repeat: for each x, in random order', '  find its nearest stored x′', '  if class(x) ≠ class(x′): add x to Z', 'until Z does not change'];
  const hl = !ev ? -1 : ev.stored ? 3 : 2;
  return (
    <>
      <H color={C.green}>Condensed nearest neighbour</H>
      <In at="gate" x={120} y={240} w={900}>
        <div style={{padding: '14px 22px', borderRadius: 14, background: C.panel2, border: `2px solid ${C.line}`, width: 'fit-content', color: C.text}}>
          {LINES.map((l, k) => <div key={k} style={{fontFamily: MONO, fontSize: 23, whiteSpace: 'pre', color: k === hl ? C.gold : C.text, lineHeight: 1.45}}>{l}</div>)}
        </div>
      </In>
      <Svg>
        <Frame pl={LPL} o={S.lin('gate', 10)} />
        <Frame pl={RPL} o={S.lin('gate', 10)} />
        <PlanePts pl={LPL} r={7} o={i => S.lin('gate', 10) * (stored.has(i) ? 1 : 0.4)} />
        {[...stored].map(i => <circle key={i} cx={mr(TC[i])[0]} cy={mr(TC[i])[1]} r={8} fill={CC[TCL[i]]} stroke={C.bg} strokeWidth={2} />)}
        {ev && t < EV_T[EV_T.length - 1] + 20 ? <g>
          {ev.nn >= 0 ? <line x1={ml(TC[ev.i])[0]} y1={ml(TC[ev.i])[1]} x2={ml(TC[ev.nn])[0]} y2={ml(TC[ev.nn])[1]} stroke={C.gold} strokeWidth={3} /> : null}
          <circle cx={ml(TC[ev.i])[0]} cy={ml(TC[ev.i])[1]} r={16} fill="none" stroke={C.gold} strokeWidth={4} />
          <text x={ml(TC[ev.i])[0] + 22} y={ml(TC[ev.i])[1] - 18} fill={ev.stored ? C.red : C.slate} fontFamily={FONT} fontWeight={800} fontSize={34}>{ev.stored ? '✗' : '✓'}</text>
        </g> : null}
      </Svg>
      <Lbl at="gate" d={10} x={1100} y={420} c={C.text} s={26}>the store</Lbl>
      {pass ? <Txt x={1300} y={420} c={C.gold} s={26} mono>{`pass ${pass}   |Z| = ${stored.size}`}</Txt> : null}
      <Lbl at="local" d={10} x={1100} y={300} c={C.dim} s={24}>greedy, order-dependent; the smallest is NP-complete</Lbl>
      <In at="cost" d={4} x={1100} y={920} w={800}><T s={28} w={700} mono c={C.text}>E′(Z | X) = E(X | Z) + λ |Z|</T></In>
      <Lbl at="cost" d={20} x={120} y={930} c={C.dim} s={24}>{`kept ${CNN_PASSES.flatMap(p => p.added).length} of ${TC.length}, in ${CNN_PASSES.length} passes`}</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0503 Pause: what gets stored?
const L3 = {x0: 300, x1: 1500, y: 620};
const l3 = (v: number) => L3.x0 + (v / 9) * (L3.x1 - L3.x0);
export const S0503: React.FC = () => {
  const S = useS();
  const step = S.on('run') ? Math.min(6, Math.floor((S.f - S.at('run')) / 45) + 1) : 0;
  const shown = P3RUN.slice(0, step);
  const store = shown.filter(r => r.stored).map(r => r.v);
  const cA = C.amber, cB = C.teal;
  const col = (v: number) => (P3PTS.find(p => p.v === v)!.c === 'A' ? cA : cB);
  const minO = S.lin('min', 14);
  return (
    <>
      <H color={C.green}>Pause: what gets stored?</H>
      <Lbl at="q" x={300} y={290} c={C.text} s={30}>A at 1, 2, 3. B at 5, 6, 8. Seen in this order:</Lbl>
      <div style={{position: 'absolute', left: 300, top: 350, display: 'flex', gap: 14}}>
        {P3ORDER.map((v, k) => <div key={v} style={{width: 64, height: 56, borderRadius: 12, border: `3px solid ${col(v)}`, background: k < step ? rgba(col(v), 0.25) : C.panel2, color: C.text, fontFamily: MONO, fontSize: 30, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin('q', 10, k * 3)}}>{v}</div>)}
      </div>
      <Lbl at="q" d={20} x={860} y={360} c={C.gold} s={30}>Which are stored? The smallest set?</Lbl>
      <Svg>
        <line x1={L3.x0 - 20} y1={L3.y} x2={L3.x1 + 20} y2={L3.y} stroke={C.dim} strokeWidth={3} />
        {Array.from({length: 10}, (_, v) => <g key={v}><line x1={l3(v)} y1={L3.y} x2={l3(v)} y2={L3.y + 10} stroke={C.dim} strokeWidth={2} /><text x={l3(v)} y={L3.y + 42} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>{v}</text></g>)}
        {P3PTS.map(p => <g key={p.v}><circle cx={l3(p.v)} cy={L3.y - 26} r={15} fill={p.c === 'A' ? cA : cB} /><text x={l3(p.v)} y={L3.y - 54} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={22}>{p.c}</text></g>)}
        {shown.length && shown[shown.length - 1].nn !== null && !S.on('min') ? (() => { const r = shown[shown.length - 1]; const a = l3(r.v), b = l3(r.nn!); return <path d={`M${a},${L3.y - 44} Q${(a + b) / 2},${L3.y - 140} ${b},${L3.y - 44}`} fill="none" stroke={C.slate} strokeWidth={3} />; })() : null}
        <rect x={300} y={780} width={700} height={110} rx={16} fill={C.panel} stroke={C.line} strokeWidth={2} opacity={S.lin('q', 10)} />
      </Svg>
      <Lbl at="q" d={10} x={300} y={740} c={C.dim} s={24}>store</Lbl>
      <div style={{position: 'absolute', left: 330, top: 805, display: 'flex', gap: 16}}>
        {store.map(v => <div key={v} style={{width: 64, height: 56, borderRadius: 12, border: `3px ${v === 8 && minO > 0 ? 'dashed' : 'solid'} ${col(v)}`, background: rgba(col(v), v === 8 ? 0.25 * (1 - minO) : 0.25), color: v === 8 ? rgba(C.text, 1 - 0.6 * minO) : C.text, fontFamily: MONO, fontSize: 30, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{v}</div>)}
      </div>
      {step ? <Txt x={1100} y={800} c={shown[step - 1].stored ? C.red : C.slate} s={28}>{(() => { const r = shown[step - 1]; return r.nn === null ? `${r.v}: store empty → stored` : r.stored ? `${r.v}: nearest ${r.nn} → misread → stored` : `${r.v}: nearest ${r.nn} → read right`; })()}</Txt> : null}
      <Lbl at="run" d={6 * 45 + 20} x={1100} y={850} c={C.dim} s={24}>second pass: no change</Lbl>
      <Lbl at="min" d={10} x={1100} y={900} c={C.gold} s={28}>but 8 isn't needed: {'{3, 5}'} is enough</Lbl>
      <Ring x={1740} y={300} />
    </>
  );
};
