// Chapters 9–10: Problem 9 (colouring a graph), and the recap.
import React from 'react';
import {venetianBlinds} from '@remotion/effects/venetian-blinds';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {QScene, QStrip, Takeaway, Listing, Pane, PaneLine, Lab, Mono, Illus, Fx, ez, clamp01} from '../series';
import {COL1, COL1_2, COL2, COL2_2, COLF, CAND81, CAND81_OK, PRUNE, GRAPH, LESSON_ANS, LESSON_DONE} from '../model';
import {COLOR1, COLOR2} from '../prolog';

const m = (t: string, c: string = C.gold) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c}}>{t}</span>;
const INKS: Record<string, string> = {red: '#ff5d6c', blue: '#4f8dff', green: '#43d17a'};

// ================================================================ S0901 Problem 9 question
const QANS = [
  '?- color_graph(G, [red,blue,green], Coloring).',
  ...COL1.ans.map(a => `Coloring = ${a} ;`),
  ...(COL1.done ? ['false.'] : []),
  '?- color_graph(G, [red,blue], Coloring).',
  COL1_2.ans.length ? COL1_2.ans[0] : 'false.',
].join('\n');
export const S0901: React.FC = () => (
  <QScene k={9} n={9} s={31} codeS={22} lang="prolog" y={120} w={1460} code={QANS} text={[
    'Define ', {t: 'color_graph(Graph, Colors, Coloring)', mono: true}, ': Coloring gives each node of Graph a colour from the list Colors, with no two neighbours the same colour. A colouring is a list of ',
    {t: '(node, colour)', mono: true}, ' pairs. With the graph ', {t: 'G', mono: true}, ' of problem 8:',
  ]}>
    <div style={{marginTop: 14, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text}}>Generate and test is enough; better, use the colours already given to a node's neighbours to prune its choices.</div>
  </QScene>
);

// ---------------------------------------------------------------- the 81-cell grid (9 × 9, in generation order: node 1 changes fastest)
const GX = 1010, GY = 230, CELL = 58;
const cellXY = (i: number) => [GX + (i % 9) * CELL, GY + Math.floor(i / 9) * CELL] as const;
const GridCell: React.FC<{i: number; o?: number; lit?: boolean; dim?: boolean}> = ({i, o = 1, lit, dim}) => {
  const [x, y] = cellXY(i);
  const c = CAND81[i];
  return (
    <div style={{position: 'absolute', left: x, top: y, width: CELL - 6, height: CELL - 6, boxSizing: 'border-box', borderRadius: 8, background: lit ? rgba(C.gold, 0.25) : '#141b38', border: `2px solid ${lit ? C.gold : rgba(C.line, 1)}`, opacity: o * (dim ? 0.35 : 1), display: 'grid', gridTemplateColumns: '1fr 1fr', padding: 6, gap: 4}}>
      {[1, 2, 3, 4].map(n => <div key={n} style={{borderRadius: 10, background: INKS[c[n]]}} />)}
    </div>
  );
};
const GRAPHPOS: Record<number, [number, number]> = {1: [1640, 600], 2: [1780, 600], 3: [1640, 730], 4: [1780, 730]};
const MiniGraph: React.FC<{tri?: number; o?: number; col?: Record<number, string>}> = ({tri = 0, o = 1, col}) => {
  const edges: [number, number][] = [];
  GRAPH.nodes.forEach(a => GRAPH.nbrs[a].forEach(b => { if (a < b) edges.push([a, b]); }));
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}} width={1} height={1}>
      {edges.map(([a, b]) => {
        const t = tri > 0 && [1, 2, 3].includes(a) && [1, 2, 3].includes(b);
        return <line key={`${a}${b}`} x1={GRAPHPOS[a][0]} y1={GRAPHPOS[a][1]} x2={GRAPHPOS[b][0]} y2={GRAPHPOS[b][1]} stroke={t ? C.amber : C.line} strokeWidth={t ? 7 : 4} />;
      })}
      {GRAPH.nodes.map(n => (
        <g key={n}>
          <circle cx={GRAPHPOS[n][0]} cy={GRAPHPOS[n][1]} r={28} fill={col ? INKS[col[n]] : '#1b2444'} stroke={C.slate} strokeWidth={3} />
          <text x={GRAPHPOS[n][0]} y={GRAPHPOS[n][1] + 10} textAnchor="middle" fill={col ? '#0a0f1f' : C.text} fontFamily={MONO} fontWeight={700} fontSize={28}>{n}</text>
        </g>
      ))}
    </svg>
  );
};
const P9STRIP = <>Define {m('color_graph(Graph, Colors, Coloring)')}: no two neighbours the same colour</>;
const ansLines = (ans: string[], at: string, step: number, d0 = 0): PaneLine[] => ans.map((a, i) => ({t: `Coloring = ${a} ;`, reply: true, at, d: d0 + i * step} as PaneLine));

// ================================================================ S0902 W1: generate and test
export const S0902: React.FC = () => {
  const S = useS();
  const filled = S.on('gen') ? Math.min(81, Math.floor((S.f - S.at('gen')) / 1.4) + 1) : 0;
  const tested = S.on('test') ? Math.min(81, Math.floor((S.f - S.at('test')) / 1.4) + 1) : 0;
  const order = ez(S, 'first', 30);
  const firstOk = CAND81_OK.indexOf(true);
  const paneLines: PaneLine[] = [
    {t: '?- color_graph(G, [red,blue,green], Coloring).', at: 'order'},
    ...ansLines(COL1.ans, 'order', 8, 8),
    ...(COL1.done ? [{t: 'false.', reply: true, at: 'order', d: 8 + 6 * 8} as PaneLine] : []),
    {t: '?- color_graph(G, [red,blue], Coloring).', at: 'two', d: 20},
    {t: COL1_2.ans.length ? COL1_2.ans[0] : 'false.', reply: true, at: 'two', d: 40},
  ];
  return (
    <>
      <QStrip k={9} n={9} text={P9STRIP} shrink />
      <Listing x={100} y={205} w={890} s={19} lang="prolog" code={COLOR1} show={i => (S.f - S.at('gen') - i * 2) / 10} hl={[{at: 'gen', a: 4, b: 6, c: C.teal, until: 'test'}, {at: 'test', a: 8, b: 14, c: C.violet, until: 'notice'}, {at: 'notice', a: 6, b: 6, c: C.amber, until: 'order'}]} />
      <Illus x={GX} y={GY - 42} o={S.lin('gen', 10)} t="illustration: all 81 colourings, in the order assign makes them" />
      {Array.from({length: filled}, (_, i) => <GridCell key={i} i={i} lit={i < tested && CAND81_OK[i]} dim={i < tested && !CAND81_OK[i]} />)}
      {/* node 4 chosen first, node 1 last */}
      <MiniGraph tri={S.on('two') ? S.lin('two', 10) : 0} o={S.lin('gen', 12)} col={S.on('order') ? CAND81[firstOk] : undefined} />
      {order > 0 ? (
        <div style={{position: 'absolute', left: GX, top: GY + 9 * CELL + 14, opacity: order, display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.amber}}>chosen: node 4 → 3 → 2 → 1</div>
          <div style={{fontFamily: FONT, fontSize: 22, color: C.dim}}>so node 1 changes from cell to cell</div>
        </div>
      ) : null}
      <Pane x={100} y={640} w={880} s={19} lang="prolog" lines={paneLines} />
      {S.on('fwd') ? <Lab x={100} y={952} s={21} c={C.dim} w={1500} o={S.lin('fwd', 10)} style={{whiteSpace: 'normal'}}>With {m('member', C.dim)} before the recursive call, the same six arrive in another order, starting {m(COLF.ans[0].slice(0, 20) + '…', C.dim)}</Lab> : null}
      {S.on('two') ? <Lab x={1600} y={500} s={21} c={C.amber} o={S.lin('two', 10)}>1, 2, 3: all neighbours</Lab> : null}
    </>
  );
};

// ================================================================ S0903 W2: test while you generate
export const S0903: React.FC = () => {
  const S = useS();
  // the shutters: one layer per depth at which a partial colouring is rejected (row of 9, band of 3, single cell)
  const close = (d: number) => clamp01(ez(S, 'check', 26, 10 + (d - 1) * 22));
  const shutter = (d: number) => {
    const rects: {x: number; y: number; w: number}[] = [];
    if (d === 1) for (let r = 0; r < 9; r++) { if (PRUNE[r * 9] === 1) rects.push({x: 0, y: r * CELL, w: 9 * CELL}); }
    if (d === 2) for (let r = 0; r < 9; r++) for (let b = 0; b < 3; b++) { const i = r * 9 + b * 3; if (PRUNE[i] === 2 && PRUNE[i + 1] === 2 && PRUNE[i + 2] === 2) rects.push({x: b * 3 * CELL, y: r * CELL, w: 3 * CELL}); }
    if (d === 3) PRUNE.forEach((p, i) => { if (p === 3) rects.push({x: (i % 9) * CELL, y: Math.floor(i / 9) * CELL, w: CELL}); });
    return rects;
  };
  const paneLines: PaneLine[] = [
    {t: '?- color_graph(G, [red,blue,green], Coloring).', at: 'same'},
    ...ansLines(COL2.ans, 'same', 7, 8),
    ...(COL2.done ? [{t: 'false.', reply: true, at: 'same', d: 8 + 6 * 7} as PaneLine] : []),
    {t: '?- color_graph(G, [red,blue], Coloring).', at: 'np'},
    {t: COL2_2.ans.length ? COL2_2.ans[0] : 'false.', reply: true, at: 'np', d: 16},
  ];
  const survivors = PRUNE.map((p, i) => p === 0 ? i : -1).filter(i => i >= 0);
  return (
    <>
      <QStrip k={9} n={9} text={P9STRIP} />
      <Listing x={100} y={205} w={860} s={20} lang="prolog" code={COLOR2} show={i => (S.f - S.at('better') - i * 3) / 10} hl={[{at: 'check', a: 9, b: 9, c: C.amber, until: 'same'}]} />
      <Lab x={GX} y={GY - 42} s={20} c={C.dim} style={{letterSpacing: 1.5, textTransform: 'uppercase'}}>the same 81 colourings, now checked while they are built</Lab>
      {CAND81.map((_, i) => <GridCell key={i} i={i} lit={S.on('same') && PRUNE[i] === 0} />)}
      {/* shutters close over every band whose shared start already fails */}
      {[1, 2, 3].map(d => close(d) > 0 ? (
        <Fx key={d} x={GX - 4} y={GY - 4} w={9 * CELL + 8} h={9 * CELL + 8} effects={[venetianBlinds({progress: close(d), direction: 'horizontal', slats: 36})]}>
          {shutter(d).map((r, k) => <div key={k} style={{position: 'absolute', left: r.x + 2, top: r.y + 2, width: r.w - 4, height: CELL - 4, borderRadius: 8, background: '#2a3155', border: `2px solid ${rgba(C.slate, 0.4)}`}} />)}
        </Fx>
      ) : null)}
      <div style={{position: 'absolute', left: 1580, top: 240, width: 300, display: 'flex', flexDirection: 'column', gap: 14, fontFamily: FONT, fontSize: 22, color: C.dim, opacity: S.lin('check', 10, 20)}}>
        <span><b style={{color: C.text}}>a whole row</b> shut: node 3 clashes with node 4</span><span><b style={{color: C.text}}>three cells</b>: node 2 clashes</span><span><b style={{color: C.text}}>one cell</b>: node 1 clashes</span>
      </div>
      <MiniGraph o={S.lin('better', 12)} col={S.on('same') ? CAND81[survivors[0]] : undefined} />
      <Pane x={100} y={560} w={880} s={19} lang="prolog" lines={paneLines} />
      {S.on('np') ? <Lab x={100} y={858} s={22} c={C.dim} w={880} o={S.lin('np', 10)} style={{whiteSpace: 'normal'}}>Graph colouring is NP-complete: pruning helps in practice, but can't remove the worst case.</Lab> : null}
      <Takeaway at="np" d={60}>Move the test into the generator, and bad choices die young.</Takeaway>
    </>
  );
};

// ================================================================ S1001 Recap: the lessons as a Prolog interaction
export const S1001: React.FC = () => {
  const S = useS();
  const cues = ['l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7', 'l8', 'l9'];
  const lines: PaneLine[] = [
    {t: '?- lesson(L).', at: 'that'},
    ...LESSON_ANS.map((l, i) => ({t: `L = '${l}' ;`, reply: true, at: cues[i]} as PaneLine)),
    ...(LESSON_DONE ? [{t: 'false.', reply: true, at: 'l9', d: 30} as PaneLine] : []),
  ];
  return (
    <>
      <Mono x={260} y={110} s={44} c={C.text} style={{fontFamily: FONT, fontWeight: 800}}>Nine problems, nine lessons</Mono>
      <Illus x={260} y={180} />
      <Pane x={260} y={230} w={1400} s={36} lang="prolog" lines={lines} />
    </>
  );
};
void Mono;
