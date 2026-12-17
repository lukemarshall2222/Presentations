// Chapters 5–6: Problem 4, cliques by select and check (P4-Q … P4-W3), and the outro (S1).
import React from 'react';
import {checkerboard} from '@remotion/effects/checkerboard';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {QCard, Paras, QStrip, Answer, Banner, Listing, Pane, PaneLine, SvgBox, ez, lin, clamp01, lerp, K} from '../motifs';
import {V, N, LST, queryText, paneText, val, listOf, EDGES, adjacent} from '../values';
import {runLines} from './b';

const RING = {x: 1760, y: 190};
/** The card's query lines, as the question prints them: answers after the query, values only after the first. */
export const cardClique = () => {
  const pad = (q: string) => q.padEnd(27);
  const vals = (k: string) => V.runs[k].sols.map(s => s.split('=')[1]);
  const lines = [
    {q: queryText('cl2', true), a: `C = ${vals('cl2').join(' ; ')} ; false.`, u: `C = ${vals('cl2').join(' ; ')}`},
    {q: queryText('cl3', true), a: `C = ${vals('cl3').join(' ; ')} ; false.`, u: `C = ${vals('cl3').join(' ; ')}`},
    {q: queryText('cl4', true), a: paneText('cl4')[0], u: paneText('cl4')[0]},
    {q: queryText('cl123', true), a: 'true', u: ''},                       // the question prints a bare true (outline A.2.6)
    {q: queryText('cl213', true), a: `${paneText('cl213')[0]}    (out of the graph's order)`, u: ''},
  ];
  return lines.map(l => ({...l, text: pad(l.q) + l.a}));
};
const POS: Record<number, [number, number]> = {2: [0.5, 0], 1: [0, 0.5], 4: [1, 0.5], 3: [0.5, 1]};
const GraphPic: React.FC<{x: number; y: number; w: number; h: number; o?: number; r?: number; s?: number}> = ({x, y, w, h, o = 1, r = 28, s = 28}) => {
  const P = (n: number) => [x + POS[n][0] * w, y + POS[n][1] * h];
  return (
    <g opacity={o}>
      {EDGES.map(([a, b], i) => <line key={i} x1={P(a)[0]} y1={P(a)[1]} x2={P(b)[0]} y2={P(b)[1]} stroke={C.slate} strokeWidth={4} />)}
      {[1, 2, 3, 4].map(n => <g key={n}><circle cx={P(n)[0]} cy={P(n)[1]} r={r} fill={C.panel2} stroke={C.blue} strokeWidth={4} /><text x={P(n)[0]} y={P(n)[1] + s * 0.35} fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={s} textAnchor="middle">{n}</text></g>)}
    </g>
  );
};

// ================================================================ S0501 P4-Q
export const S0501: React.FC = () => {
  const S = useS();
  const lines = cardClique();
  const QS = 21, CW = QS * 0.6, LH = QS * 1.45;
  const qy = 560;
  const shown = (i: number) => (S.on('def', 50 + i * 10) ? 1 : 0);
  const und = ez(S, 'counts', 14);
  return (
    <>
      <QCard k={4} s={28} tw={900} paras={[
        {at: 6, runs: ['A graph is a pair: its list of nodes, and each node with its list of neighbours. This graph:'], gap: 10},
        {at: 6, d: 60, runs: ['is the term'], gap: 6},
        {at: 6, d: 70, runs: [{t: LST.graph, mono: true}], s: 25},
      ]}>
        <SvgBox>
          <GraphPic x={1080} y={70} w={260} h={220} o={lin(S, 6, 14, 20)} />
        </SvgBox>
        <Paras x={56} y={350} w={1450} s={28} paras={[
          {at: 'clique', runs: ['A ', {t: 'clique', b: true}, ' is a set of nodes all connected to one another; a ', {t: 'k-clique', b: true}, ' has k nodes.'], gap: 10},
          {at: 'def', runs: ['Define ', {t: 'clique(Graph, K, Clique)', mono: true, b: true}, ': Clique is a list of K distinct nodes, kept in the order the graph lists them, that form a clique in Graph.'], gap: 10},
          {at: 'def', d: 40, runs: ['It should list all of them (G is the graph above):'], gap: 250},
          {at: 'hint', runs: [{t: 'Hint: ', b: true}, 'generate and test. First define ', {t: 'selectk(L1, K, L2)', mono: true}, ', where L2 is K members selected from L1, and ', {t: 'isclique(G, Ns)', mono: true}, ', where the nodes Ns form a clique in G. Then ', {t: 'clique', mono: true}, ' is one line.'], c: C.dim, s: 26},
        ]} />
        <div style={{position: 'absolute', left: 56, top: qy, visibility: shown(0) ? 'visible' : 'hidden', padding: '10px 22px', borderRadius: 14, background: rgba('#000', 0.28), border: `1.5px solid ${rgba(C.line, 0.8)}`}}>
          {lines.map((l, i) => (
            <div key={i} style={{position: 'relative', fontFamily: MONO, fontSize: QS, lineHeight: 1.45, whiteSpace: 'pre', color: C.text, opacity: shown(i)}}>
              <span style={{color: C.dim}}>?- </span><span>{l.text.slice(3, 27)}</span><span style={{color: C.teal}}>{l.text.slice(27)}</span>
              {i < 3 && und > 0 ? <div style={{position: 'absolute', left: 27 * CW, top: LH - 5, height: 4, width: und * l.u.length * CW, background: C.amber, borderRadius: 2}} /> : null}
            </div>
          ))}
        </div>
      </QCard>
      <Ring {...RING} />
    </>
  );
};

// ================================================================ S0502 P4-W1: generate with selectk (a forager and four mushrooms)
const SEL = V.runs.sel2.sols.map((_, i) => listOf(val('sel2', i, 'S')) as number[]);
const MX = [300, 520, 740, 960], PATHY = 690;
const Mushroom: React.FC<{x: number; y: number; n: number; lit?: number; o?: number; s?: number}> = ({x, y, n, lit = 0, o = 1, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {lit > 0 ? <circle cx={0} cy={-30} r={52} fill={rgba(C.gold, 0.25 * lit)} /> : null}
    <rect x={-12} y={-30} width={24} height={34} rx={8} fill="#efe6d2" />
    <path d="M-46,-26 C-44,-70 44,-70 46,-26 Z" fill="#c8553d" stroke="#7a2e20" strokeWidth={3} />
    <circle cx={-18} cy={-46} r={6} fill="#f5e9d6" /><circle cx={16} cy={-40} r={5} fill="#f5e9d6" />
    <text x={0} y={-2} fill="#2a1a10" fontFamily={MONO} fontWeight={700} fontSize={24} textAnchor="middle">{n}</text>
  </g>
);
const Forager: React.FC<{x: number; y: number; basket: number[]; glance?: number}> = ({x, y, basket, glance = 0}) => (
  <g transform={`translate(${x},${y})`}>
    <circle cx={0} cy={-150} r={22} fill="#d9b08c" stroke="#6b4a2c" strokeWidth={3} />
    <path d="M-24,-158 Q0,-190 24,-158 Z" fill="#5b7a3a" />
    <rect x={-20} y={-128} width={40} height={70} rx={14} fill="#5b7a3a" stroke="#34501f" strokeWidth={3} />
    <line x1={-10} y1={-60} x2={-16} y2={0} stroke="#3b2c20" strokeWidth={8} strokeLinecap="round" />
    <line x1={10} y1={-60} x2={16} y2={0} stroke="#3b2c20" strokeWidth={8} strokeLinecap="round" />
    {glance > 0 ? <path d={`M6,-152 L${40 + 20 * glance},${-110}`} stroke={rgba(C.gold, 0.7 * glance)} strokeWidth={3} strokeDasharray="5 5" /> : null}
    {/* the basket, two places */}
    <path d="M18,-100 C18,-60 118,-60 118,-100 Z" fill="#a0753f" stroke="#5b3d1f" strokeWidth={3} />
    <path d="M24,-100 Q68,-140 112,-100" fill="none" stroke="#5b3d1f" strokeWidth={4} />
    {[0, 1].map(k => <g key={k}>
      <circle cx={46 + k * 44} cy={-86} r={14} fill="none" stroke={rgba('#f5e9d6', 0.5)} strokeWidth={2} strokeDasharray="4 4" />
      {basket[k] !== undefined ? <Mushroom x={46 + k * 44} y={-70} n={basket[k]} s={0.5} /> : null}
    </g>)}
  </g>
);
export const S0502: React.FC = () => {
  const S = useS();
  const s0 = S.at('sels'), W = (S.at('six') - s0) / SEL.length;
  const j = S.f < s0 ? -1 : Math.min(SEL.length - 1, Math.floor((S.f - s0) / W));
  const u = j < 0 ? 0 : clamp01((S.f - s0 - j * W) / (W * 0.85));
  let fx = 180, basket: number[] = [], glance = 0;
  const picked = new Set<number>();
  if (j < 0) {
    const pk = ez(S, 'pick', 20), sk = ez(S, 'skip', 24);
    fx = lerp(180, MX[0] - 40, pk) + (MX[1] + 60 - MX[0]) * sk;
    if (pk > 0.9) { basket = [1]; picked.add(1); }
    glance = S.on('skip') ? Math.sin(Math.PI * clamp01(sk * 1.3)) : 0;
  } else {
    fx = lerp(180, MX[3] + 80, u);
    SEL[j].forEach(n => { if (fx >= MX[n - 1] - 40) { basket.push(n); picked.add(n); } });
  }
  const paneLines: PaneLine[] = [{t: queryText('sel2'), at: 'zero'}, ...paneText('sel2').map((t, i) => ({t, at: 'sels', d: Math.round((i + 0.9) * W), kind: t === 'false.' ? 'end' as const : 'a' as const}))];
  return (
    <>
      <QStrip k={4} shrink text="clique(Graph, K, Clique), part one: generate with selectk" />
      <Listing x={100} y={204} w={1720} s={24} code={LST.selectk} type={[['zero', 1, 1], ['pick', 2, 2], ['skip', 3, 3]]} hl={[{at: 'pick', a: 2, b: 2, until: 'skip'}, {at: 'skip', a: 3, b: 3, until: 'sels'}]} />
      <SvgBox>
        <path d={`M120,${PATHY + 20} C400,${PATHY - 10} 800,${PATHY + 40} 1180,${PATHY + 10}`} stroke="#5a4330" strokeWidth={46} fill="none" strokeLinecap="round" opacity={0.8} />
        <text x={120} y={PATHY + 90} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={22}>the path: [1,2,3,4], in order</text>
        {MX.map((x, i) => <Mushroom key={i} x={x} y={PATHY} n={i + 1} o={picked.has(i + 1) ? 0.18 : 1} lit={j < 0 && i === 1 ? glance : 0} />)}
        <Forager x={fx} y={PATHY + 20} basket={basket} glance={glance} />
        {j >= 0 ? <text x={1180} y={460} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={30} textAnchor="end">selection {j + 1}: [{SEL[j].join(',')}]</text> : null}
      </SvgBox>
      <Pane x={1270} y={500} w={550} s={24} lines={paneLines} />
      {S.on('six') ? <div style={{position: 'absolute', left: 1700, top: 640, fontFamily: MONO, fontSize: 90, fontWeight: 700, color: C.amber, opacity: lin(S, 'six', 12)}}>{N.sel2}</div> : null}
      {S.on('six') ? <div style={{position: 'absolute', left: 1600, top: 750, width: 220, textAlign: 'center', whiteSpace: 'nowrap', fontFamily: FONT, fontSize: 19, fontWeight: 700, color: C.amber, opacity: lin(S, 'six', 12)}}>ways to choose 2 of 4</div> : null}
      <Illus x={120} y={880} />
    </>
  );
};

// ================================================================ S0503 P4-W2: test with isclique (a spider's web)
const WEB: Record<number, [number, number]> = {1: [1190, 420], 2: [1470, 240], 4: [1750, 420], 3: [1470, 600]};
export const S0503: React.FC = () => {
  const S = useS();
  const tz = S.at('size2'), t14 = S.at('no14');
  const T = [tz, (tz + t14) / 2, t14, t14 + 24, t14 + 40, t14 + 56];
  const SPIN = 16;
  const strand = (a: number, b: number, p: number, ok: boolean, o = 1, key?: string) => {
    if (p <= 0) return null;
    const [x1, y1] = WEB[a], [x2, y2] = WEB[b];
    const q = ok ? p : Math.min(p, 0.42);
    return <line key={key} x1={x1} y1={y1} x2={lerp(x1, x2, q)} y2={lerp(y1, y2, q)} stroke={ok ? '#f2f1ea' : C.red} strokeWidth={ok ? 3.5 : 3} strokeDasharray={ok ? undefined : '6 6'} opacity={o} />;
  };
  // spider position: centre, then the tip of whichever strand is being spun
  let sp: [number, number] = [1470, 420];
  const now = (t: number, len = SPIN) => clamp01((S.f - t) / len);
  const adjDemo = ez(S, 'adj', 18);
  const s3a = S.at('size3'), s3b = S.at('size3', 40), s4 = S.at('none');
  const tri = (ns: number[], t0: number) => [[0, 1], [1, 2], [0, 2]].map(([i, k], m) => strand(ns[i], ns[k], now(t0 + m * 10), true, S.f >= s4 ? 0.35 : 1, `${t0}-${m}`));
  if (S.f < tz && adjDemo > 0) sp = [lerp(WEB[1][0], WEB[2][0], adjDemo), lerp(WEB[1][1], WEB[2][1], adjDemo)];
  SEL.forEach((pr, i) => { if (S.f >= T[i] && S.f < s3a) { const ok = adjacent(pr[0], pr[1]); const p = now(T[i]); const q = ok ? p : Math.min(p, 0.42); sp = [lerp(WEB[pr[0]][0], WEB[pr[1]][0], q), lerp(WEB[pr[0]][1], WEB[pr[1]][1], q)]; } });
  const c3 = V.runs.cl3.sols.map((_, i) => listOf(val('cl3', i, 'C')) as number[]);
  const cl2 = V.runs.cl2.sols.map(s => s.replace('=', ' = '));
  const ci = cl2.map(c => SEL.findIndex(p => c === `C = [${p.join(',')}]`));
  const tail2: PaneLine = {t: ' ', at: 'size2', tail: []}, tail2b: PaneLine = {t: ' ', at: 'size2', tail: []};
  let col = 0;
  cl2.forEach((c, k) => { const ln = k < 3 ? tail2 : tail2b; if (k === 3) col = 0; ln.tail!.push({t: c + ' ;', at: 'size2', d: Math.round(T[ci[k]] - tz + SPIN), col}); col += c.length + 3; });
  tail2b.tail!.push({t: 'false.', at: 'size2', d: Math.round(T[5] - tz + SPIN + 6), col});
  const cl3t = paneText('cl3');
  const lines: PaneLine[] = [
    {t: queryText('cl2', true), at: 'size2'}, tail2, tail2b,
    {t: queryText('cl3', true), at: 'size3'}, {t: ' ', at: 'size3', tail: cl3t.map((t, k) => ({t, at: 'size3', d: [24, 64, 74][k] ?? 74, col: cl3t.slice(0, k).reduce((a, x) => a + x.length + 2, 0)}))},
    {t: queryText('cl4', true), at: 'none'}, {t: paneText('cl4')[0], at: 'none', d: 40, kind: 'end'},
  ];
  return (
    <>
      <QStrip k={4} text="clique(Graph, K, Clique), part two: test with isclique" />
      <Listing x={100} y={204} w={980} s={21} code={LST.isclique} type={[[2, 1, 2], ['adj', 4, 5], ['look', 6, 6], ['one', 8, 9]]} hl={[{at: 'adj', a: 2, b: 2, until: 'look'}, {at: 'look', a: 6, b: 6, until: 'one'}, {at: 'one', a: 8, b: 9, until: 'size2'}]} />
      <Pane x={100} y={560} w={980} s={22} lines={lines} />
      <SvgBox>
        {/* twigs and the graph's edges, faint: the only lines a strand can follow */}
        {[1, 2, 3, 4].map(n => { const [x, y] = WEB[n]; const dx = x - 1470, dy = y - 420, L = Math.hypot(dx, dy); return <line key={n} x1={x} y1={y} x2={x + dx / L * 70} y2={y + dy / L * 70} stroke="#6b4a2c" strokeWidth={9} strokeLinecap="round" />; })}
        {EDGES.map(([a, b], i) => <line key={i} x1={WEB[a][0]} y1={WEB[a][1]} x2={WEB[b][0]} y2={WEB[b][1]} stroke={rgba(C.slate, 0.25)} strokeWidth={2} strokeDasharray="3 7" />)}
        {S.f < tz ? strand(1, 2, adjDemo, true) : null}
        {S.f < s3a ? SEL.map((pr, i) => strand(pr[0], pr[1], now(T[i]), adjacent(pr[0], pr[1]), 1, 'p' + i)) : null}
        {S.f >= s3a ? tri(c3[0], s3a) : null}
        {S.f >= s3b ? tri(c3[1], s3b) : null}
        {S.f >= s4 ? <>{[2, 3].map(n => strand(1, n, 1, true, 0.9, 'a' + n))}{strand(1, 4, now(s4 + 10, 20), false, 1, 'f14')}</> : null}
        {[1, 2, 3, 4].map(n => <g key={n}><circle cx={WEB[n][0]} cy={WEB[n][1]} r={24} fill={C.panel2} stroke={C.blue} strokeWidth={3} /><text x={WEB[n][0]} y={WEB[n][1] + 9} fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={26} textAnchor="middle">{n}</text></g>)}
        {/* the spider */}
        <g transform={`translate(${sp[0]},${sp[1]})`}>
          {[-1, 1].map(sx => [0, 1, 2, 3].map(k => <path key={`${sx}${k}`} d={`M0,0 Q${sx * 18},${-14 + k * 9} ${sx * 26},${-6 + k * 10}`} stroke="#1b1a17" strokeWidth={3} fill="none" />))}
          <ellipse cx={0} cy={4} rx={11} ry={13} fill="#2b2a26" stroke="#b9b4a8" strokeWidth={1.5} /><circle cx={0} cy={-10} r={7} fill="#2b2a26" stroke="#b9b4a8" strokeWidth={1.5} />
        </g>
        {S.on('no14') && S.f < s3a ? <text x={WEB[1][0] + 130} y={WEB[1][1] + 30} fill={C.red} fontFamily={MONO} fontWeight={700} fontSize={26} stroke={C.bg} strokeWidth={8} paintOrder="stroke" opacity={lin(S, 'no14', 10, 10)}>[1,4] ✗ no edge</text> : null}
        {S.on('none', 30) ? <text x={WEB[1][0] + 120} y={WEB[1][1] + 30} fill={C.red} fontFamily={MONO} fontWeight={700} fontSize={26} stroke={C.bg} strokeWidth={8} paintOrder="stroke" opacity={lin(S, 'none', 10, 30)}>1–4 fails again: false.</text> : null}
      </SvgBox>
      <Illus x={1600} y={196} t="web: illustration" />
      {S.on('size3', 60) ? <div style={{position: 'absolute', left: 1120, top: 690, width: 700, fontFamily: FONT, fontSize: 22, fontWeight: 500, color: C.dim, lineHeight: 1.4, opacity: lin(S, 'size3', 12, 60)}}>
        Aside: <span style={{fontFamily: MONO}}>isclique(G, [2,3,4])</span> is {paneText('isc234')[0].replace('.', '')}, <span style={{fontFamily: MONO}}>isclique(G, [1,4])</span> is {paneText('isc14')[0].replace('.', '')}; K = 1 gives {V.runs.cl1.sols.map(s => s.split('=')[1]).join(', ')}; K = 0 gives {V.runs.cl0.sols[0].split('=')[1]}.
      </div> : null}
      <Answer x={1120} y={770} w={700} at="none" d={40} s={21} mono>{LST.isclique.split('\n').slice(-2).map(s => s.trim()).join(' ').replace('Clique', 'C').replace('Clique', 'C').replace('Clique', 'C')}</Answer>
    </>
  );
};

// ================================================================ S0504 P4-W3: why each clique comes once (every ordered pair, checkerboard)
export const S0504: React.FC = () => {
  const S = useS();
  const GX = 230, GY = 280, CS = 104;
  const ord = ez(S, 'order', 16), clr = ez(S, 'without', 14), strike = ez(S, 'ten', 12);
  const ng = V.runs.noguard.sols.map(s => s.split('=')[1]);
  const seen: Record<string, number> = {};
  const rows = ng.map((v, i) => { seen[v] = (seen[v] || 0) + 1; const path = V.noguard_paths[i].replace(/[\[\]]/g, '').split(/,(?=[a-z])/); const lastPick = path.map(x => x.startsWith('pick')).lastIndexOf(true); const extra = path.slice(lastPick + 1).filter(x => x.startsWith('skip')).map(x => x.replace(/skip\((\d+)\)/, '$1')); return {v, extra, dup: seen[v] > 1}; });
  const nExtra = rows.filter(r => r.dup).length;
  const board = (
    <div style={{position: 'absolute', inset: 0, background: '#33443a'}} />
  );
  return (
    <>
      <QStrip k={4} shrink text="Why does each clique come out exactly once?" />
      {/* the grid of every ordered pair */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - clr}}>
        <Fx x={GX} y={GY} w={4 * CS} h={4 * CS} effects={[checkerboard({colors: ['#3d5243', '#26332a'], cellSize: CS, gap: 4, maskToSourceAlpha: true})]}>{board}</Fx>
        {[1, 2, 3, 4].map(n => <div key={'c' + n} style={{position: 'absolute', left: GX + (n - 1) * CS, top: GY - 44, width: CS, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.dim}}>{n}</div>)}
        {[1, 2, 3, 4].map(n => <div key={'r' + n} style={{position: 'absolute', left: GX - 50, top: GY + (n - 1) * CS + CS / 2 - 18, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.dim}}>{n}</div>)}
        <div style={{position: 'absolute', left: GX - 70, top: GY - 90, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>every ordered pair [first, second]</div>
        {[1, 2, 3, 4].flatMap(r => [1, 2, 3, 4].map(c => {
          const up = c > r; const dimmed = !up ? ord : 0; const lit = up ? ord : 0;
          return <div key={`${r}${c}`} style={{position: 'absolute', left: GX + (c - 1) * CS + 2, top: GY + (r - 1) * CS + 2, width: CS - 4, height: CS - 4, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 6,
            background: lit > 0 ? rgba(C.green, 0.28 * lit) : dimmed > 0 ? rgba('#000', 0.55 * dimmed) : undefined, border: r === 2 && c === 1 && ord > 0 ? `3px solid ${rgba(C.red, ord)}` : undefined,
            fontFamily: MONO, fontSize: 25, fontWeight: 700, color: up && ord > 0 ? C.text : rgba(C.text, 1 - 0.6 * ord)}}>[{r},{c}]</div>;
        }))}
        {ord > 0 ? <div style={{position: 'absolute', left: GX + 4 * CS + 24, top: GY + CS + 30, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.red, opacity: ord, width: 180}}>← [2,1] is never generated</div> : null}
        {ord > 0 ? <div style={{position: 'absolute', left: GX - 70, top: GY + 4 * CS + 30, fontFamily: FONT, fontSize: 27, fontWeight: 700, color: C.gold, opacity: ord}}>for K = 3: {N.sel3} selections in order, not {N.ordered3}</div> : null}
      </div>
      {/* without the guards: the ten answers, one column */}
      {clr > 0 ? <div style={{position: 'absolute', left: 170, top: 214, opacity: clr}}>
        <div style={{fontFamily: MONO, fontSize: 23, color: C.dim, marginBottom: 6}}>{queryText('noguard')} <span style={{fontFamily: FONT, fontSize: 20}}>(no K &gt; 0 guards)</span></div>
        {rows.map((r, i) => (
          <div key={i} style={{position: 'relative', fontFamily: MONO, fontSize: 26, lineHeight: 1.5, color: r.dup ? C.amber : C.teal, fontWeight: 600, whiteSpace: 'pre', opacity: r.dup ? 1 - 0.5 * strike : 1}}>
            S = {r.v} ;{r.extra.length ? <span style={{color: C.dim, fontFamily: FONT, fontSize: 21, fontWeight: 500}}>{'   then skips '}{r.extra.join(', ')}</span> : null}
            {r.dup && strike > 0 ? <div style={{position: 'absolute', left: -6, top: '52%', height: 3, width: 190 * strike, background: C.red}} /> : null}
          </div>
        ))}
        <div style={{fontFamily: MONO, fontSize: 26, color: C.slate, lineHeight: 1.5}}>false.</div>
      </div> : null}
      {/* the two details */}
      <div style={{position: 'absolute', left: 800, top: 230, width: 1020, opacity: lin(S, 'order', 12)}}>
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.teal}}>Order kept.</div>
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 500, color: C.text, lineHeight: 1.35, marginTop: 6}}><span style={{fontFamily: MONO}}>selectk</span> only ever picks in the graph's order. So <span style={{fontFamily: MONO}}>[2,1,3]</span> is never generated, and each 3-clique is found once, not 3! = {N.orders3} times.</div>
      </div>
      <div style={{position: 'absolute', left: 800, top: 450, width: 1020, opacity: lin(S, 'without', 12)}}>
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.teal}}>The <span style={{fontFamily: MONO}}>K &gt; 0</span> guards.</div>
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 500, color: C.text, lineHeight: 1.35, marginTop: 6}}>Without them, the skip clause still applies after K reaches 0, so the same selection comes out again: <b>{N.noguard} answers instead of {N.sel2}</b>, the {nExtra} extras struck.</div>
      </div>
      <Answer x={800} y={700} w={1020} at="ten" d={30} s={28}>Generate each candidate once, in order, then test it. The guards stop finished selections being found again.</Answer>
      <Banner at="take">Generate well-formed candidates, each once, then test the property.</Banner>
    </>
  );
};

// ================================================================ S0601 S1: outro (a honeycomb)
const CELLS = [
  {t: 'give append a shape', at: 'c1', x: 690, y: 410},
  {t: 'take one out, two at a time, forever', at: 'c2', x: 1060, y: 410},
  {t: 'same goals, other order', at: 'c3', x: 875, y: 730},
  {t: 'generate once, then test', at: 'c4', x: 1245, y: 730},
];
const hex = (cx: number, cy: number, r: number) => Array.from({length: 6}, (_, i) => { const a = (Math.PI / 3) * i - Math.PI / 2; return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`; }).join(' ');
export const S0601: React.FC = () => {
  const S = useS();
  const R = 200;
  return (
    <>
      <div style={{position: 'absolute', left: 100, top: 130, fontFamily: FONT, fontSize: 56, fontWeight: 800, color: C.text}}>Four problems, one line each</div>
      <SvgBox>
        <defs>{CELLS.map((c, i) => <clipPath key={i} id={`hx${i}`}><polygon points={hex(c.x, c.y, R - 10)} /></clipPath>)}</defs>
        {CELLS.map((c, i) => {
          const p = ez(S, c.at, 30);
          return <g key={i}>
            <polygon points={hex(c.x, c.y, R)} fill="#3a3020" stroke="#c9a24a" strokeWidth={8} opacity={lin(S, 0, 12, i * 4)} />
            <rect x={c.x - R} y={c.y + R - 2 * R * p} width={2 * R} height={2 * R * p} fill="#e3a83a" opacity={0.92} clipPath={`url(#hx${i})`} />
          </g>;
        })}
      </SvgBox>
      {CELLS.map((c, i) => {
        const p = ez(S, c.at, 14, 18);
        return p > 0 ? <div key={i} style={{position: 'absolute', left: c.x - 150, top: c.y - 70, width: 300, height: 140, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', opacity: p}}>
          <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: '#5a3b0e'}}>Problem {i + 1}</div>
          <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: '#2a1a05', lineHeight: 1.12, marginTop: 4}}>{c.t}</div>
        </div> : null;
      })}
      <Illus x={1560} y={900} />
    </>
  );
};
