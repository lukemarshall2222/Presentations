// Chapters 7–8: Toolkit I (how Prolog searches), Problem 7 (subsets that add up), Problem 8 (cliques).
import React from 'react';
import {lines} from '@remotion/effects/lines';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {QScene, QStrip, Takeaway, Toolkit, Listing, Pane, PaneLine, Lab, Mono, Illus, Fx, Strike, ez, lerp, clamp01} from '../series';
import {SMALL, SMALL_OK, ADDSTO_ANS, ADDSTO_DONE, ADD_PATHS, ADD_LIST, CAND2, CAND2_OK, CLQ2, CLQ3, CLQ4, CLQ123, CLQ213, GRAPH} from '../model';
import {ADDSTO, CLIQUE} from '../prolog';

const m = (t: string, c: string = C.gold) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c}}>{t}</span>;

// ================================================================ S0701 Toolkit I: how Prolog searches, with a choice pin
export const S0701: React.FC = () => {
  const S = useS();
  const px = 1170, py = 300, s = 34, lh = 58;
  const goalArrow = ez(S, 'left', 14);
  const down = ez(S, 'top', 18);
  const back = ez(S, 'back', 20);
  const firstFail = SMALL_OK.indexOf(false), firstOk = SMALL_OK.indexOf(true);
  const pinRow = back >= 1 ? firstOk : firstFail;
  const pinY = py + 140 + lerp(firstFail, firstOk, back) * lh;
  const failed = S.on('back');
  return (
    <>
      <Toolkit title="How Prolog searches" w={1000} s={30} rows={[
        {at: 'left', k: 'Order:', t: <>solve the leftmost goal first, try clauses top to bottom, and on failure back up to the most recent choice.</>},
        {at: 'semi', k: <>{m(';')}</>, t: <>asks for the next answer; {m('false.')} means there are no more.</>},
        {at: 'gt', k: 'Generate and test:', t: <>one goal produces candidates by backtracking, the next goal rejects the bad ones.</>},
        {at: 'help', k: 'Helpers:', t: <>{m('member(X, L)')} picks each element of L in turn; {m('length(L, N)')}; {m('X \\= Y')} succeeds if X and Y don't unify; {m('not(G)')} succeeds if G can't be proved.</>},
      ]} />
      {/* the device: a two-goal query over a three-clause predicate */}
      <div style={{opacity: S.lin('left', 12)}}>
        <Mono x={px} y={py} s={s} c={C.text}><span style={{color: C.dim}}>?- </span>{'p(X), X > 1.'}</Mono>
        {SMALL.prog.split('\n').map((c, i) => (
          <Mono key={i} x={px + 60} y={py + 140 + i * lh - 20} s={s} c={i === pinRow && S.on('top') ? C.gold : C.text}>{c}</Mono>
        ))}
      </div>
      {/* reading arrow under the first goal (then the second) */}
      <div style={{position: 'absolute', left: px + 3 * s * 0.6 + (failed ? 6 * s * 0.6 * clamp01(back * 3) : 0), top: py + s * 1.35, width: 4 * s * 0.6 + (failed ? 1 * s * 0.6 : 0), height: 6, borderRadius: 3, background: C.teal, opacity: goalArrow}} />
      {/* the clause arrow runs down and plants a pin */}
      {S.on('top') ? <>
        <div style={{position: 'absolute', left: px + 10, top: py + 120, width: 5, height: (pinY - py - 120) * clamp01(down * 1.3), background: C.teal}} />
        <svg style={{position: 'absolute', left: px + 10, top: pinY + 2, overflow: 'visible', opacity: clamp01(down * 2 - 1)}} width={1} height={1}>
          <line x1={0} y1={0} x2={0} y2={-34} stroke={C.red} strokeWidth={4} />
          <circle cx={0} cy={-38} r={11} fill={C.red} />
        </svg>
        <Lab x={px - 120} y={pinY - 50} s={20} c={C.red} o={clamp01(down * 2 - 1)}>choice</Lab>
      </> : null}
      {failed ? <Lab x={px + 380} y={py + 140 + firstFail * lh - 14} s={24} c={C.red} o={S.lin('back', 10)}>{`X = ${SMALL.xs[firstFail]}: X > 1 fails`}</Lab> : null}
      {back >= 1 ? <Lab x={px + 380} y={py + 140 + firstOk * lh - 14} s={24} c={C.green} o={S.lin('back', 10, 20)}>{`X = ${SMALL.first}`}</Lab> : null}
      <Illus x={px} y={py - 60} o={S.lin('left', 12)} />
    </>
  );
};

// ================================================================ S0702 Problem 7 question
export const S0702: React.FC = () => (
  <QScene k={7} n={9} s={40} codeS={32} lang="prolog" y={200} code={`?- addsto(5, [1,2,3,4,2], L).\nL = [1,2,2] ;\nL = [1,4] ;\nL = [2,3] ;\n…`} text={[
    'Define ', {t: 'addsto(N, L, S)', mono: true}, ', which holds when ', {t: 'S', mono: true}, ' is an order-preserving subset of the integer list ', {t: 'L', mono: true}, ' whose elements add up to ', {t: 'N', mono: true}, '. ', {t: 'N', mono: true}, ' and ', {t: 'L', mono: true}, ' are given. For example:',
  ]} />
);

// ================================================================ S0703 W: take it or leave it
export const S0703: React.FC = () => {
  const S = useS();
  const cues = ['a1', 'a2', 'a3', 'fourth'];
  const k = cues.filter(c => S.on(c)).length - 1;              // the answer being shown
  const demo = !S.on('a1') && S.on('take');                    // before the answers: one take and one skip, as a demo
  const path = k >= 0 ? ADD_PATHS[k] : demo ? [0] : [];
  const runAt = k >= 0 ? S.at(cues[k]) : S.at('take');
  const per = 5;                                               // frames per tile
  const tx = 1040, ty = 560, tw = 104;
  const stackX = 1700, stackBase = 860, bh = 54;
  const done = (i: number) => S.f >= runAt + i * per + per;   // tile i decided
  let left = 5; ADD_LIST.forEach((v, i) => { if (done(i) && path.includes(i)) left -= v; });
  if (demo) { left = 5; if (done(0)) left -= ADD_LIST[0]; }
  const chosen: number[] = path.filter(i => done(i));
  const paneLines: PaneLine[] = [
    {t: '?- addsto(5, [1,2,3,4,2], L).', at: 'base'},
    ...ADDSTO_ANS.map((a, i) => ({t: `L = ${a} ;`, reply: true, at: cues[i], d: 14, c: i === 3 ? C.gold : C.teal} as PaneLine)),
    ...(ADDSTO_DONE ? [{t: 'false.', reply: true, at: 'belongs', d: 10} as PaneLine] : []),
  ];
  return (
    <>
      <QStrip k={7} n={9} text={<>Define {m('addsto(N, L, S)')}: the order-preserving subsets of L that add up to N</>} shrink />
      <Listing x={100} y={210} w={1180} s={27} lang="prolog" code={ADDSTO} show={i => (S.f - S.at(i === 0 ? 'base' : 'take') - (i === 2 ? 30 : 0)) / 14} hl={[{at: 'base', a: 1, b: 1, c: C.teal, until: 'take'}]} />
      {/* the list as tiles, the target as unit blocks */}
      <Illus x={tx} y={ty - 150} o={S.lin('take', 10)} />
      <Lab x={tx} y={ty - 100} s={22} c={C.dim} o={S.lin('take', 10)} style={{letterSpacing: 2, textTransform: 'uppercase'}}>chosen</Lab>
      {ADD_LIST.map((v, i) => {
        const decided = done(i) && (k >= 0 || (demo && i === 0));
        const taken = decided && path.includes(i);
        const skipped = decided && !taken;
        const p = decided ? clamp01((S.f - (runAt + i * per)) / per) : 0;
        const slot = chosen.indexOf(i);
        const x = taken ? lerp(tx + i * tw, tx + slot * tw, p) : tx + i * tw;
        const y = taken ? lerp(ty, ty - 60, p) : skipped ? ty + 90 * p : ty;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: 88, height: 76, opacity: S.lin('take', 10) * (skipped ? 1 - 0.75 * p : 1), boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${taken ? C.gold : C.blue}`, background: rgba(taken ? C.gold : C.blue, 0.18), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 38, fontWeight: 700, color: C.text}}>{v}</div>
        );
      })}
      <Lab x={tx} y={ty + 190} s={22} c={C.dim} o={S.lin('take', 10)}>take it (subtract it), or skip it</Lab>
      {/* the stack of five blocks */}
      <Lab x={stackX - 20} y={stackBase - 5 * bh - 50} s={22} c={C.amber} o={S.lin('take', 10)}>{`N = 5, left: ${left}`}</Lab>
      {Array.from({length: 5}, (_, i) => (
        <div key={i} style={{position: 'absolute', left: stackX, top: stackBase - (i + 1) * bh, width: 90, height: bh - 6, borderRadius: 8, background: i < left ? rgba(C.amber, 0.8) : 'transparent', border: `2px ${i < left ? 'solid' : 'dashed'} ${rgba(C.amber, i < left ? 1 : 0.35)}`, opacity: S.lin('take', 10)}} />
      ))}
      <Pane x={100} y={510} w={820} s={28} lang="prolog" lines={paneLines} />
      {S.on('fourth') ? <Lab x={100} y={850} s={23} c={C.dim} w={900} o={S.lin('fourth', 10, 20)} style={{whiteSpace: 'normal'}}>{m('[3,2]')} is the fourth answer: 3, then the last 2, is in order and adds to 5. Any program meeting the description finds it.</Lab> : null}
      <Takeaway at="belongs" d={30}>Take it or leave it, for every element; backtracking tries all the combinations.</Takeaway>
    </>
  );
};

// ================================================================ S0801 Problem 8 question
const GTERM = '([1,2,3,4], [(1,[2,3]), (2,[1,3,4]), (3,[1,2,4]), (4,[2,3])])';
const orFalse = (r: {ans: string[]; done: boolean}, v = 'C') => r.ans.length ? `${v} = ${r.ans.join(' ; ')}${r.done ? ' ; false.' : ''}` : 'false.';
const CQ = [
  `?- clique(G, 2, C).        ${orFalse(CLQ2)}`,
  `?- clique(G, 3, C).        ${orFalse(CLQ3)}`,
  `?- clique(G, 4, C).        ${orFalse(CLQ4)}`,
  `?- clique(G, 3, [1,2,3]).  ${CLQ123.ans.length ? 'true.' : 'false.'}`,
  `?- clique(G, 3, [2,1,3]).  ${CLQ213.ans.length ? 'true.' : 'false.'}     (out of order)`,
].join('\n');
export const S0801: React.FC = () => (
  <QScene k={8} n={9} s={32} codeS={24} lang="prolog" y={150} w={1460} code={GTERM + '\n\n' + CQ} text={[
    'A graph is a pair: its nodes, and each node with its list of neighbours (below). Define ', {t: 'clique(Graph, K, Clique)', mono: true},
    ': Clique is a list of K distinct nodes, in the graph\'s order, all connected to one another. It should list all of them. (', {t: 'G', mono: true}, ' stands for the graph.)',
  ]} />
);

// ================================================================ S0802 W: generate, then test
const NODEPOS: Record<number, [number, number]> = {1: [1500, 300], 2: [1700, 300], 3: [1500, 500], 4: [1700, 500]};
export const S0802: React.FC = () => {
  const S = useS();
  const sheetX = 1030, sheetY = 220, sheetW = 380, rule = 52;
  const nShown = S.on('gen') ? Math.min(CAND2.length, Math.floor((S.f - S.at('gen')) / 12) + 1) : 0;
  // during "For size two", each candidate in turn lights its two nodes
  const testIdx = S.on('two') ? Math.min(CAND2.length - 1, Math.floor((S.f - S.at('two')) / 14)) : -1;
  const failIdx = CAND2_OK.indexOf(false);
  const curIdx = S.on('fails') && !S.on('five') ? failIdx : S.on('five') ? -1 : testIdx;
  const cur = curIdx >= 0 ? JSON.parse(CAND2[curIdx]) as number[] : [];
  const tested = (i: number) => (S.on('fails') && i <= failIdx) || i <= testIdx;
  const edges: [number, number][] = [];
  GRAPH.nodes.forEach(a => GRAPH.nbrs[a].forEach(b => { if (a < b) edges.push([a, b]); }));
  const gap = curIdx === failIdx && curIdx >= 0;
  const paneLines: PaneLine[] = [
    {t: '?- clique(G, 2, C).', at: 'two'},
    ...CLQ2.ans.map((a, i) => ({t: `C = ${a} ;`, reply: true, at: 'two', d: 14 * (CAND2.indexOf(a) + 1)} as PaneLine)),
    {t: 'false.', reply: true, at: 'five'},
    {t: '?- clique(G, 3, C).', at: 'three'},
    {t: `C = ${CLQ3.ans.join(' ; C = ')} ; false.`, reply: true, at: 'three', d: 16},
    {t: '?- clique(G, 4, C).', at: 'four'},
    {t: CLQ4.ans.length ? 'true.' : 'false.', reply: true, at: 'four', d: 14},
  ];
  const strike = ez(S, 'never', 12, 20);
  return (
    <>
      <QStrip k={8} n={9} text={<>Define {m('clique(Graph, K, Clique)')} by generate and test</>} shrink />
      <Listing x={100} y={205} w={890} s={20} lang="prolog" code={CLIQUE} show={i => (S.f - S.at('gen') - i * 2) / 10} hl={[{at: 'gen', a: 2, b: 2, c: C.teal, until: 'test'}, {at: 'test', a: 3, b: 4, c: C.violet, until: 'two'}]} />
      {/* the generator's ruled sheet */}
      <Lab x={sheetX} y={sheetY - 4} s={20} c={C.dim} o={S.lin('gen', 10)} style={{letterSpacing: 2, textTransform: 'uppercase'}}>sublist's candidates of size 2</Lab>
      {S.on('gen') ? (
        <Fx x={sheetX} y={sheetY + 30} w={sheetW} h={rule * 6 + 30} effects={[lines({colors: [...Array(rule / 2 - 1).fill('#f3ecd6'), '#9db6dc'], thickness: 2, direction: 'horizontal', offset: 14, maskToSourceAlpha: true})]}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: '#f3ecd6', opacity: S.lin('gen', 10)}} />
        </Fx>
      ) : null}
      {CAND2.slice(0, nShown).map((c, i) => (
        <div key={c} style={{position: 'absolute', left: sheetX + 30, top: sheetY + 30 + 14 + i * rule, height: rule, display: 'flex', alignItems: 'center', gap: 20, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: '#2c2416'}}>
          <span>{c}</span>
          {tested(i) ? <span style={{fontFamily: FONT, fontWeight: 900, color: CAND2_OK[i] ? '#2f8f4e' : '#d1394b'}}>{CAND2_OK[i] ? '✓' : '✗'}</span> : null}
        </div>
      ))}
      {/* the graph */}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: S.lin('gen', 12)}} width={1} height={1}>
        {edges.map(([a, b]) => {
          const on = cur.includes(a) && cur.includes(b);
          return <line key={`${a}${b}`} x1={NODEPOS[a][0]} y1={NODEPOS[a][1]} x2={NODEPOS[b][0]} y2={NODEPOS[b][1]} stroke={on ? C.green : C.line} strokeWidth={on ? 7 : 4} />;
        })}
        {gap ? <line x1={NODEPOS[1][0]} y1={NODEPOS[1][1]} x2={NODEPOS[4][0]} y2={NODEPOS[4][1]} stroke={C.red} strokeWidth={5} strokeDasharray="10 12" opacity={Math.floor((S.f - S.at('fails')) / 5) % 2 ? 0.3 : 1} /> : null}
        {GRAPH.nodes.map(n => (
          <g key={n}>
            <circle cx={NODEPOS[n][0]} cy={NODEPOS[n][1]} r={36} fill={cur.includes(n) ? rgba(gap ? C.red : C.green, 0.3) : '#1b2444'} stroke={cur.includes(n) ? (gap ? C.red : C.green) : C.slate} strokeWidth={4} />
            <text x={NODEPOS[n][0]} y={NODEPOS[n][1] + 12} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={34}>{n}</text>
          </g>
        ))}
      </svg>
      {gap ? <Lab x={1430} y={570} s={22} c={C.red}>1 and 4 aren't neighbours</Lab> : null}
      <Pane x={1010} y={585} w={810} s={18} lang="prolog" lines={paneLines} />
      {/* out of order: never generated */}
      {S.on('never') ? (
        <div style={{position: 'absolute', left: 100, top: 860, opacity: S.lin('never', 10)}}>
          <Mono x={0} y={0} s={32} c={C.dim}>[2,1,3]</Mono>
          <Strike x={-6} y={0} w={150} h={44} p={strike} />
          <Lab x={180} y={6} s={24} c={C.dim}>out of order: sublist never generates it</Lab>
        </div>
      ) : null}
      <Takeaway at="never" d={40}>Generate only well-formed candidates, then test the property.</Takeaway>
    </>
  );
};
