// A search, part one: a grid of combined results; Many's cell row pixelating past the first answer; five helper pictures.
import React from 'react';
import {linearProgressivePixelate} from '@remotion/effects/linear-progressive-pixelate';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, leanGeom, paintLean} from '../lean';
import {Fx, Illus, Lab} from '../motifs';
import {TreeNode, TreeEdge, TNode, Chip, CellRow, Tx, lerp, smooth, cl01, mix} from '../world';
import {SEARCH_RULES, SEARCH_EX, MANY, M_ONE, M_UNION, M_FROM, M_TAKE, M_TAKEALL} from '../code';

/** A plain card of mono lines (for drawn rules, tagged on screen). */
const Rules: React.FC<{x: number; y: number; w: number; s?: number; lines: {t: string; at: string}[]; tag?: string}> = ({x, y, w, s = 30, lines, tag = 'illustration'}) => {
  const S = useS();
  const first = lines[0].at;
  if (!S.on(first)) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w}}>
      <div style={{borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, padding: `${s * 0.5}px ${s * 0.8}px`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', opacity: S.ease(first, 10)}}>
        {lines.map((l, i) => {
          const p = S.on(l.at) ? S.ease(l.at, 12) : 0;
          return <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: `${s * 1.5}px`, whiteSpace: 'pre', color: C.text, opacity: p, transform: `translateX(${(1 - p) * -20}px)`}}>{paintLean(l.t, i)}</div>;
        })}
      </div>
      <div style={{position: 'absolute', right: 0, bottom: -44}}><Illus x={-160} y={0} t={tag} o={S.ease(first, 10)} /></div>
    </div>
  );
};

// ------------------------------------------------------------------ S0301 Pick either
const LEFT = [6, 12], RIGHT = [0, 2, 3];
const GX = 1110, GY = 270, GC = 150, GR = 96;
export const S0301: React.FC = () => {
  const S = useS();
  const rl = SEARCH_RULES.split('\n');
  // the opening: a failing division, then a choice
  const fail = S.ease('back', 14) * (1 - S.ease('choose', 12));
  const back = S.on('try') ? S.ease('try', 20) : 0;
  const ch = S.on('choose') ? S.sp('choose') : 0;
  const coll = S.on('coll') ? S.ease('coll', 18) : 0;
  const introOut = S.on('plus') ? S.ease('plus', 14) : 0;
  // the grid
  const g = S.on('combine') ? 1 : 0;
  const isDiv = S.on('div');
  const op = isDiv ? '/' : '+';
  const struck = S.on('zero') ? S.ease('zero', 12) : 0;
  const cell = (i: number, j: number) => {
    const a = LEFT[i], b = RIGHT[j];
    if (!isDiv) return String(a + b);
    if (b === 0) return null;
    return String(Math.trunc(a / b));
  };
  // the two examples as trees
  const A: TNode[] = [{id: 'ap', x: 330, y: 700, t: '+', kind: 'op'}, {id: 'a1', x: 210, y: 850, t: '1', kind: 'num'}, {id: 'ac', x: 450, y: 850, t: 'choose', kind: 'op'}];
  const B: TNode[] = [{id: 'bp', x: 1330, y: 700, t: '+', kind: 'op'}, {id: 'b1', x: 1210, y: 850, t: '1', kind: 'num'}, {id: 'bd', x: 1450, y: 850, t: '/', kind: 'op'}];
  const ta = S.ease('ex1', 16), tb = S.ease('ex2', 16);
  const ansA = S.on('ex1', 24) ? S.sp('ex1', 24) : 0;
  const emptyB = S.on('ex2', 20) ? S.ease('ex2', 12, 20) : 0, emptyB2 = S.on('ex2', 34) ? S.ease('ex2', 12, 34) : 0;
  const ex = SEARCH_EX.split('\n');
  return (<>
    <H color={C.gold}>Pick either</H>
    <Rules x={110} y={250} w={720} lines={[{t: rl[0], at: 'const'}, {t: rl[1], at: 'plus'}, {t: rl[2], at: 'div'}, {t: rl[3], at: 'ch'}]} />
    {/* opening: a division by zero fails; back up; choose between two */}
    {introOut < 1 ? <Svg style={{opacity: 1 - introOut}}>
      {fail > 0 ? <g opacity={fail}>
        <TreeNode n={{id: 'f', x: 1300 - back * 60, y: 380, t: '/', kind: 'op'}} ring={C.red} />
        <TreeNode n={{id: 'f0', x: 1420 - back * 60, y: 520, t: '0', kind: 'num'}} ring={C.red} />
        <TreeEdge a={{id: 'f', x: 1300 - back * 60, y: 380, t: '', kind: 'op'}} b={{id: 'f0', x: 1420 - back * 60, y: 520, t: '', kind: 'num'}} c={C.red} />
        <Tx x={1300 - back * 60} y={300} s={30} c={C.red}>fails</Tx>
        {back > 0 ? <path d={`M1480,330 C 1560,250 1660,300 1640,400`} fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray="1 1" pathLength={1} strokeDashoffset={1 - back} /> : null}
        {back > 0.9 ? <Tx x={1660} y={450} s={28} c={C.gold}>try another way</Tx> : null}
      </g> : null}
      {ch > 0 ? <g opacity={Math.min(1, ch * 1.4)}>
        <TreeNode n={{id: 'c', x: 1300, y: 340, t: 'choose', kind: 'op'}} sc={0.8 + 0.2 * ch} />
        {[1180, 1420].map((x, i) => <g key={i}><TreeEdge a={{id: 'c', x: 1300, y: 340, t: '', kind: 'op'}} b={{id: 'v', x, y: 500, t: '', kind: 'num'}} /><TreeNode n={{id: 'cv' + i, x, y: 500, t: ['2', '5'][i], kind: 'num'}} /></g>)}
      </g> : null}
      {coll > 0 ? <g opacity={coll}>
        <Tx x={1640} y={354} s={44} c={C.gold} m>{'{2, 5}'}</Tx>
        <Tx x={1640} y={410} s={26} c={C.dim} w={600}>possible results</Tx>
      </g> : null}
    </Svg> : null}
    {/* the grid: every left result with every right result */}
    {g ? <>
      <Svg>
        <line x1={GX + 70} y1={GY + 50} x2={GX + 70 + GC * 3 + 20} y2={GY + 50} stroke={C.line} strokeWidth={3} />
        <line x1={GX + 70} y1={GY + 50} x2={GX + 70} y2={GY + 60 + GR * 2 + 10} stroke={C.line} strokeWidth={3} />
        <Tx x={GX + 30} y={GY + 40} s={48} c={C.blue} m>{op}</Tx>
      </Svg>
      {LEFT.map((v, i) => { const p = S.sp('combine', i * 4); return <Chip key={'l' + i} x={GX + 20 - (1 - p) * 120} y={GY + 110 + i * GR} t={String(v)} o={Math.min(1, p * 1.5)} />; })}
      {RIGHT.map((v, j) => { const p = S.sp('combine', 4 + j * 4); return <Chip key={'r' + j} x={GX + 160 + j * GC} y={GY - (1 - p) * 100} t={String(v)} o={Math.min(1, p * 1.5)} struck={j === 0 ? struck : 0} />; })}
      {LEFT.map((_, i) => RIGHT.map((_, j) => {
        const p = S.on('combine', 16 + (i * 3 + j) * 3) ? S.sp('combine', 16 + (i * 3 + j) * 3) : 0;
        const v = cell(i, j);
        const flip = isDiv ? S.ease('div', 12, j * 2) : 1;
        const gone = j === 0 && isDiv;
        if (p <= 0) return null;
        return gone
          ? <Chip key={`${i}${j}`} x={GX + 160 + j * GC} y={GY + 110 + i * GR} t={struck > 0.5 ? ' ' : '?'} c={struck > 0.5 ? C.slate : C.slate} ghost={struck > 0.5} o={1} s={30} />
          : <Chip key={`${i}${j}`} x={GX + 160 + j * GC} y={GY + 110 + i * GR} t={v} s={30} sc={0.9 + 0.1 * flip} o={Math.min(1, p * 1.5) * (0.4 + 0.6 * flip)} c={C.text} />;
      }))}
      {struck > 0 ? <Lab x={GX + 160 - 100} w={200} center y={GY - 74} s={24} c={C.red} wt={700} o={struck}>no answers</Lab> : null}
    </> : null}
    {/* the two examples */}
    {ta > 0 ? <Svg style={{opacity: ta}}>
      <Tx x={330} y={620} s={28} c={C.dim} m w={600}>{ex[0].split('⇒')[0].trim()}</Tx>
      <TreeEdge a={A[0]} b={A[1]} /><TreeEdge a={A[0]} b={A[2]} />
      {A.map(n => <TreeNode key={n.id} n={n} />)}
    </Svg> : null}
    {ta > 0 ? <><Chip x={540} y={850} t="2" s={28} o={ta} /><Chip x={610} y={850} t="5" s={28} o={ta} /></> : null}
    {ansA > 0 ? <><Chip x={440} y={700} t="3" sc={ansA} glow={1 - ansA * 0.6} /><Chip x={520} y={700} t="6" sc={ansA} glow={1 - ansA * 0.6} /></> : null}
    {tb > 0 ? <Svg style={{opacity: tb}}>
      <Tx x={1330} y={620} s={28} c={C.dim} m w={600}>{ex[1].split('⇒')[0].trim()}</Tx>
      <TreeEdge a={B[0]} b={B[1]} /><TreeEdge a={B[0]} b={B[2]} c={emptyB2 > 0 ? C.red : C.line} />
      {B.map(n => <TreeNode key={n.id} n={n} ring={n.id === 'bd' && emptyB > 0 ? C.red : n.id === 'bp' && emptyB2 > 0 ? C.red : undefined} />)}
    </Svg> : null}
    {tb > 0 ? <><Chip x={1540} y={850} t="2" s={28} o={tb} /><Chip x={1610} y={850} t="0" s={28} o={tb} /></> : null}
    {emptyB > 0 ? <Chip x={1450} y={950} t="  " ghost c={C.red} o={emptyB} s={30} /> : null}
    {emptyB2 > 0 ? <><Chip x={1440} y={700} t="  " ghost c={C.red} o={emptyB2} s={30} /><Lab x={1490} y={680} s={28} c={C.red} o={emptyB2}>nothing at all</Lab></> : null}
    {S.on('dup') ? <Lab x={110} y={548} s={26} c={C.dim} wt={600} o={S.ease('dup', 14)}>duplicates are kept: <span style={{fontFamily: MONO, color: C.gold}}>{'choose(2, 2) ⇒ {2, 2}'}</span></Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0302 Many
const ROWV = ['2', '4', '6', '8', '10', '12', '14'];
const RX = 330, CW = 118, CG = 14, LY = 610, MY = 790;
export const S0302: React.FC = () => {
  const S = useS();
  const card = {x: 110, y: 250, s: 30};
  const rowIn = S.on('more') ? S.ease('more', 18) : 0;
  const listIn = S.on('list') ? S.sp('list') : 0;
  const pix = S.on('rest') ? S.ease('rest', 34) : 0;
  const stop = S.on('stop') ? S.ease('stop', 24) : 0;
  const W = ROWV.length * (CW + CG);
  const c1 = S.on('need') ? S.ease('need', 14) : 0, c2 = S.on('oneans') ? S.ease('oneans', 14) : 0;
  return (<>
    <H color={C.teal}>Many</H>
    <LeanCard x={card.x} y={card.y} s={card.s} w={760} lines={MANY.split('\n')} at="many" hl={[{at: 'many', a: 2, b: 2, c: C.violet}, {at: 'more', a: 3, b: 3, c: C.violet}]} />
    {/* the two cases */}
    {c1 > 0 ? <div style={{position: 'absolute', left: 1000, top: 250, opacity: c1}}>
      <Lab x={0} y={0} s={26} c={C.dim} wt={600}>no answers</Lab>
      <div style={{position: 'absolute', left: 0, top: 44, width: 96, height: 70, borderRadius: 12, border: `2.5px dashed ${rgba(C.slate, 0.6)}`}} />
      <Lab x={112} y={62} s={28} c={C.violet} mono>none</Lab>
    </div> : null}
    {c2 > 0 ? <div style={{position: 'absolute', left: 1300, top: 250, opacity: c2}}>
      <Lab x={0} y={0} s={26} c={C.dim} wt={600}>one answer, and the rest</Lab>
      <div style={{position: 'absolute', left: 0, top: 44, width: 96, height: 70, borderRadius: 12, border: `2.5px solid ${rgba(C.gold, 0.85)}`, background: rgba(C.gold, 0.16), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 32, color: C.gold}}>2</div>
      <div style={{position: 'absolute', left: 112, top: 44, width: 290, height: 70, borderRadius: 12, border: `2.5px dashed ${rgba(C.blue, 0.8)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.blue}}>{'fun () => …'}</div>
      <Lab x={0} y={130} s={28} c={C.violet} mono>more</Lab>
    </div> : null}
    {listIn > 0 ? <>
      <Lab x={110} y={LY + 18} s={30} c={C.teal} mono o={Math.min(1, listIn * 1.4)}>List</Lab>
      <div style={{position: 'absolute', left: 0, top: (1 - listIn) * -40, opacity: Math.min(1, listIn * 1.4)}}><CellRow x={RX} y={LY} vals={ROWV} cw={CW} h={80} gap={CG} s={34} /></div>
    </> : null}
    {rowIn > 0 ? <>
      <Lab x={110} y={MY + 18} s={30} c={C.teal} mono o={rowIn}>Many</Lab>
      <Fx x={RX - 10} y={MY - 10} w={W + 20} h={110} effects={pix > 0 ? [linearProgressivePixelate({start: [(CW + CG + 10) / (W + 20), 0.5], end: [1, 0.5], startBlockSize: 1 + 9 * pix, endBlockSize: 1 + 44 * pix})] : []}>
        <div style={{opacity: rowIn}}><CellRow x={10} y={10} vals={ROWV} cw={CW} h={80} gap={CG} s={34} o={pix > 0 ? [0, 1 - stop, 1 - stop] : []} /></div>
      </Fx>
      {/* the sharp part, outside the effect: the first answer, and after the stop marker the first three */}
      {pix > 0 ? <CellRow x={RX} y={MY} vals={ROWV.slice(0, 3)} cw={CW} h={80} gap={CG} s={34} o={[1, stop, stop]} /> : null}
      <Illus x={RX + W - 200} y={MY + 118} t="illustration" o={rowIn} />
    </> : null}
    {pix > 0 ? <Lab x={RX + CW + 40} y={MY - 60} s={26} c={C.dim} wt={600} o={pix * (1 - stop)}>not computed yet</Lab> : null}
    {stop > 0 ? <Svg>
      <line x1={RX + 3 * (CW + CG) - CG / 2} y1={MY - 30} x2={RX + 3 * (CW + CG) - CG / 2} y2={MY + 110} stroke={C.green} strokeWidth={5} strokeLinecap="round" opacity={stop} />
      <Tx x={RX + 3 * (CW + CG) + 12} y={MY - 34} s={26} c={C.green} a="start" o={stop}>enough: stop here</Tx>
    </Svg> : null}
  </>);
};

// ------------------------------------------------------------------ S0303 Helpers
const HC = {x: 90, y: 236, s: 24};
export const S0303: React.FC = () => {
  const S = useS();
  const defs = [M_ONE, M_UNION, M_FROM, M_TAKE, M_TAKEALL];
  const cues = ['one', 'union', 'from', 'take', 'all'];
  const lines: {t: string; at: string}[] = [];
  const startLine: number[] = [];
  defs.forEach((d, k) => {
    if (k > 0) lines.push({t: '', at: cues[k]});
    startLine.push(lines.length + 1);
    d.split('\n').forEach(t => lines.push({t, at: cues[k]}));
  });
  const g = leanGeom(HC.x, HC.y, HC.s);
  const w = Math.max(...lines.map(l => l.t.length)) * HC.s * 0.6 + 52;
  const PX = HC.x + w + 50;
  const cw = 64, ch = 46, gap = 8;
  const at = (k: number) => g.mid(startLine[k]) - ch / 2 + (k === 0 ? 0 : g.lh * 0.5);
  const show = (k: number) => S.on(cues[k], 6) ? S.ease(cues[k], 16, 6) : 0;
  const trace = S.on('trace') ? S.lin('trace', 40) : 0;
  const fl = S.on('from', 18) ? smooth(S.lin('from', 24, 18)) : 0;
  const tk = S.on('take', 18) ? S.sp('take', 18) : 0;
  const ta = S.on('all', 6) ? S.sp('all', 6) : 0;
  const pic = (k: number, node: React.ReactNode) => { const o = show(k); return o > 0 ? <div style={{position: 'absolute', left: 0, top: (1 - o) * 14, opacity: o}}>{node}</div> : null; };
  return (<>
    <H color={C.teal}>Helpers</H>
    <LeanCard x={HC.x} y={HC.y} s={HC.s} w={w} lines={lines} at="one" />
    {/* one: a single cell */}
    {pic(0, <><CellRow x={PX} y={at(0)} vals={['5']} cw={cw} h={ch} s={26} /><Lab x={PX + cw + 20} y={at(0) + 8} s={24} c={C.dim} wt={600}>one answer</Lab></>)}
    {/* union: gold row then blue row, traced left to right */}
    {pic(1, <>
      <CellRow x={PX} y={at(1)} vals={['1', '2', '3', '4']} cw={cw} h={ch} gap={gap} s={26} c={[C.gold, C.gold, C.blue, C.blue]} />
      {trace > 0 && trace < 1 ? <div style={{position: 'absolute', left: PX + trace * 4 * (cw + gap) - 6, top: at(1) - 10, width: 6, height: ch + 20, borderRadius: 3, background: C.text, boxShadow: `0 0 16px ${C.text}`}} /> : null}
      {trace > 0 ? <div style={{position: 'absolute', left: PX, top: at(1) + ch + 6, width: trace * 4 * (cw + gap) - gap, height: 5, borderRadius: 3, background: `linear-gradient(90deg, ${C.gold} 0, ${C.gold} 50%, ${C.blue} 50%, ${C.blue} 100%)`, backgroundSize: `${4 * (cw + gap) - gap}px 5px`}} /> : null}
      <Lab x={PX + 4 * (cw + gap) + 14} y={at(1) + 8} s={24} c={C.dim} wt={600}>first's, then second's</Lab>
    </>)}
    {/* fromList: a list chip becoming cells */}
    {pic(2, <>
      <Lab x={PX} y={at(2) + 4} s={28} c={C.gold} mono o={1 - fl}>[1, 2, 3]</Lab>
      <div style={{opacity: fl}}><CellRow x={PX + (1 - fl) * 20} y={at(2)} vals={['1', '2', '3']} cw={cw} h={ch} gap={gap} s={26} /></div>
    </>)}
    {/* take 2: the first two cells lifted out */}
    {pic(3, <>
      <CellRow x={PX} y={at(3) + 10} vals={['1', '2', '3', '4']} cw={cw} h={ch} gap={gap} s={26} lift={[tk * 22, tk * 22, 0, 0]} o={[1, 1, 0.45, 0.45]} />
      <Lab x={PX + 4 * (cw + gap) + 14} y={at(3) + 18} s={24} c={C.dim} wt={600} mono>take 2</Lab>
    </>)}
    {pic(4, <>
      <CellRow x={PX} y={at(4) + 10} vals={['1', '2', '3', '4']} cw={cw} h={ch} gap={gap} s={26} lift={[0, 1, 2, 3].map(i => 22 * (S.on('all', 6 + i * 3) ? S.sp('all', 6 + i * 3) : 0))} />
      <Lab x={PX + 4 * (cw + gap) + 14} y={at(4) + 18} s={24} c={C.dim} wt={600} mono>takeAll</Lab>
    </>)}
    {ta > 0 ? null : null}
  </>);
};
