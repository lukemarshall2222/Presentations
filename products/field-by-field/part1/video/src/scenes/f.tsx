// Close: what asks for what (D3 chords), and the robin let go.
import React from 'react';
// @ts-ignore: d3 ships without type declarations in this project
import {chord, ribbon, arc} from 'd3';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {RustCard, rustGeom} from '../rustkit';
import {Illus, Lab} from '../motifs';
import {RobinInHand, Tx, TC, mono, lerp, cl01, smooth, mix} from '../world';
import {RING_ALL} from '../code';

// ------------------------------------------------------------------ S0801 What asks for what (chords)
// Counted from the six uses named, nothing else: a use that asks for two traits is a ribbon between them;
// a use that asks for one is a small self-ribbon on its arc.
const GROUPS = [
  {name: 'Debug', c: TC.Debug},
  {name: 'PartialEq / Eq', c: TC.Eq},
  {name: 'PartialOrd / Ord', c: TC.Ord},
  {name: 'Clone / Copy', c: TC.Clone},
  {name: 'Hash', c: TC.Hash},
  {name: 'Default', c: TC.Default},
];
const M = [
  [1, 1, 0, 0, 0, 0],
  [1, 0, 1, 0, 1, 0],
  [0, 1, 0, 0, 0, 0],
  [0, 0, 0, 1, 0, 0],
  [0, 1, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 1],
];
const USES = [
  {pair: [0, 0], cue: 'q', name: '{:?}', asks: ['Debug']},
  {pair: [0, 1], cue: 'assert', name: 'assert_eq!', asks: ['Debug', 'PartialEq']},
  {pair: [1, 4], cue: 'key', name: 'HashMap key', asks: ['Hash', 'Eq']},
  {pair: [1, 2], cue: 'sort', name: 'sort / BTreeSet', asks: ['Ord', 'Eq', 'PartialOrd']},
  {pair: [3, 3], cue: 'tovec', name: 'to_vec', asks: ['Clone']},
  {pair: [5, 5], cue: 'unwrap', name: 'unwrap_or_default', asks: ['Default']},
];
const CH = chord().padAngle(0.07).sortSubgroups(null)(M) as any;
const R0 = 300, R1 = 336, CX = 680, CY = 600;
const arcGen = arc().innerRadius(R0).outerRadius(R1);
const ribGen = ribbon().radius(R0 - 4);
const findChord = (a: number, b: number) => (CH as any[]).find((c: any) => (c.source.index === a && c.target.index === b) || (c.source.index === b && c.target.index === a));
const traitC = (t: string) => TC[t] ?? C.slate;
export const S0801: React.FC = () => {
  const S = useS();
  const grow = S.on('asks') ? smooth(S.lin('asks', 30)) : 0;
  return (<>
    <H at="so" color={C.violet}>What asks for what</H>
    <Svg>
      <g transform={`translate(${CX},${CY})`}>
        {(CH.groups as any[]).map((g: any, i: number) => {
          const busy = USES.filter(u => u.pair.includes(i) && S.on(u.cue)).length;
          const flash = Math.max(0, ...USES.filter(u => u.pair.includes(i) && S.on(u.cue)).map(u => 1 - cl01((S.f - S.at(u.cue)) / 24)));
          const end = lerp(g.startAngle, g.endAngle, grow);
          const mid = (g.startAngle + g.endAngle) / 2, lr = R1 + 34;
          const lx = Math.sin(mid) * lr, ly = -Math.cos(mid) * lr;
          return <g key={i}>
            {grow > 0 ? <path d={arcGen({...g, endAngle: end} as any) as string} fill={mix(GROUPS[i].c, '#ffffff', 0.25 * flash)} stroke="#14161b" strokeWidth={2} opacity={S.ease('so', 12)} /> : null}
            <Tx x={lx} y={ly + 9} s={26} c={GROUPS[i].c} a={Math.abs(lx) < 40 ? 'middle' : lx > 0 ? 'start' : 'end'} m w={700} o={grow}>{GROUPS[i].name}</Tx>
            {busy >= 3 ? <Tx x={lx} y={ly + 40} s={22} c={C.dim} a={lx > 0 ? 'start' : 'end'} w={700} o={S.ease('sort', 10, 20)}>asked for by three</Tx> : null}
          </g>;
        })}
        {USES.map((u, i) => {
          if (!S.on(u.cue)) return null;
          const c = findChord(u.pair[0], u.pair[1]);
          if (!c) return null;
          const p = S.ease(u.cue, 16);
          const col = GROUPS[u.pair[0] === 0 && u.pair[1] === 1 ? 0 : u.pair[1] === 4 ? 4 : u.pair[1] === 2 ? 2 : u.pair[0]].c;
          return <g key={i} opacity={p} transform={`scale(${lerp(0.85, 1, p)})`}><path d={ribGen(c) as any} fill={rgba(col, 0.55)} stroke={col} strokeWidth={2} /></g>;
        })}
        {/* each ribbon carries its use's number, matching the key */}
        {USES.map((u, i) => {
          if (!S.on(u.cue, 6)) return null;
          const c = findChord(u.pair[0], u.pair[1]);
          if (!c) return null;
          const a0 = (c.source.startAngle + c.source.endAngle) / 2, a1 = (c.target.startAngle + c.target.endAngle) / 2;
          const P = (a: number, r: number) => [Math.sin(a) * r, -Math.cos(a) * r];
          const [x, y] = u.pair[0] === u.pair[1] ? P(a0, R0 - 62) : [(P(a0, R0)[0] + P(a1, R0)[0]) / 2 * 0.9, (P(a0, R0)[1] + P(a1, R0)[1]) / 2 * 0.9];
          return <g key={i} opacity={S.ease(u.cue, 10, 6)}><circle cx={x} cy={y} r={21} fill="#14161b" stroke={C.text} strokeWidth={2} /><Tx x={x} y={y + 8} s={22} c={C.text} m>{String(i + 1)}</Tx></g>;
        })}
      </g>
    </Svg>
    {/* the key */}
    <div style={{position: 'absolute', left: 1220, top: 250}}>
      {USES.map((u, i) => S.on(u.cue) ? <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, height: 104, opacity: S.ease(u.cue, 10)}}>
        <div style={{width: 40, height: 40, borderRadius: 20, border: `2px solid ${C.text}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 22, fontWeight: 700, color: C.text}}>{i + 1}</div>
        <div style={{fontFamily: mono, fontSize: 26, fontWeight: 700, color: C.blue, width: 276, whiteSpace: 'nowrap'}}>{u.name}</div>
        {u.asks.map(t => <div key={t} style={{fontFamily: mono, fontSize: 22, fontWeight: 700, color: '#14161b', background: traitC(t), borderRadius: 8, padding: '4px 10px'}}>{t}</div>)}
      </div> : null)}
    </div>
  </>);
};

// ------------------------------------------------------------------ S0802 Field by field (the robin let go)
const CARD = {x: 330, y: 404, s: 26};
export const S0802: React.FC = () => {
  const S = useS();
  const release = S.on('go') ? S.lin('go', 46, 6) : 0;
  const handO = 1 - (S.on('field') ? S.ease('field', 14) : 0);
  const g = rustGeom(CARD.x, CARD.y, CARD.s);
  const W = Math.round(Math.max(...RING_ALL.split('\n').map(l => l.length)) * CARD.s * 0.6 + 72);
  return (<>
    <H at="go" color={C.violet}>Field by field</H>
    {handO > 0 ? <Svg style={{opacity: handO}}><RobinInHand x={560} y={440} s={1.25} ring={1} turn={1} release={release} /></Svg> : null}
    {S.on('field') ? <RustCard x={CARD.x} y={CARD.y} s={CARD.s} w={W} code={RING_ALL} at="field" d={8}
      hl={[{line: 2, at: 'field', d: 20, out: S.at('field', 44), color: C.gold}, {line: 3, at: 'field', d: 44, out: S.at('field', 68), color: C.gold}, {line: 0, at: 'line', color: C.violet}]}
      dimLines={[{lines: [1, 2, 3, 4], at: 'line'}]} /> : null}
    {S.on('same') ? <Lab x={CARD.x} y={CARD.y + 5 * CARD.s * 1.5 + 70} s={28} c={C.text} o={S.ease('same', 10) * (1 - (S.on('line') ? S.ease('line', 10) : 0))}>the same trait, asked of every field</Lab> : null}
    {S.on('moving') ? <Lab x={CARD.x} y={CARD.y + 5 * CARD.s * 1.5 + 112} s={28} c={C.text} o={S.ease('moving', 10) * (1 - (S.on('line') ? S.ease('line', 10) : 0))}>move a field, and the order changes</Lab> : null}
    {S.on('disp') ? <Lab x={CARD.x + 760} y={CARD.y + 5 * CARD.s * 1.5 + 70} s={28} c={C.teal} o={S.ease('disp', 10) * (1 - (S.on('line') ? S.ease('line', 10) : 0))}>Display: you write it yourself</Lab> : null}
    {S.on('line', 10) ? <div style={{position: 'absolute', left: 0, width: 1920, top: 790, textAlign: 'center', fontFamily: FONT, fontSize: 52, fontWeight: 800, color: C.text, opacity: S.ease('line', 16, 10)}}>Field by field, in the order you wrote them.</div> : null}
  </>);
};
