// Opening up the operators: div lifted out of the operators into an `other` slot; the Empty slot full of static.
import React from 'react';
import {noise} from '@remotion/effects/noise';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, leanGeom, Info} from '../lean';
import {Fx, Illus, Lab} from '../motifs';
import {RoutePath, SlotRim, OpChip, TreeNode, TreeEdge, TNode, Chip, lerp, smooth, cl01, mix} from '../world';
import {APPLY_EMPTY, OUT_M9, PRIM, CANFAIL, APPLY_PRIM, EVAL_DIVEXC, OUT_DIVEXC} from '../code';
import {PlugSocket} from '../socket';

// ------------------------------------------------------------------ S0201 Special operators
const OPS = ['plus', 'minus', 'times', 'div'];
const OX = 110, OY = 250, OW = 150, OG = 26;
const PC = {x: 110, y: 380, s: 28};
const CF = {x: 110, y: 650, s: 28};
const AP = {x: 960, y: 236, s: 24};
export const S0201: React.FC = () => {
  const S = useS();
  const slotX = OX + 3 * (OW + OG), slotY = OY - 6;
  const lift = S.on('out') ? smooth(S.lin('out', 26)) : 0;
  const slot = S.on('out', 14) ? S.sp('out', 14) : 0;
  const drop = S.on('canfail', 10) ? smooth(S.lin('canfail', 22, 10)) : 0;
  const flash = S.on('canfail', 32) ? interpolate(S.f, [S.at('canfail', 32), S.at('canfail', 36), S.at('canfail', 52)], [0, 1, 0], CL) : 0;
  // div: up and out to the right on "out"; back down into the slot, inside a CanFail tag, on "canfail"
  const park = {x: slotX + 330, y: OY - 30};
  const dx = drop > 0 ? lerp(park.x, slotX + 8, drop) : lerp(slotX, park.x, lift);
  const dy = drop > 0 ? lerp(park.y, slotY + 8, drop) - Math.sin(drop * Math.PI) * 60 : lerp(OY, park.y, lift) - Math.sin(lift * Math.PI) * 70;
  const ga = leanGeom(AP.x, AP.y, AP.s);
  const AL = APPLY_PRIM.split('\n');
  const aw = Math.max(...AL.map(l => l.length)) * AP.s * 0.6 + 52;
  const SX = 1500, SY = 660;
  const EL = EVAL_DIVEXC.split('\n');
  return (<>
    <H color={C.violet}>Special operators</H>
    {OPS.slice(0, 3).map((o, i) => <OpChip key={o} x={OX + i * (OW + OG)} y={OY} t={o} w={OW} o={S.ease('only', 12, i * 3)} />)}
    {slot > 0 ? <SlotRim x={slotX - 4} y={slotY} w={OW + 8} h={84} o={Math.min(1, slot * 1.4)} flash={flash} mouth /> : null}
    {slot > 0 ? <Lab x={slotX - 4} w={OW + 8} center y={slotY + 96} s={26} c={C.violet} mono o={slot}>other</Lab> : null}
    <OpChip x={dx} y={dy} t="div" w={OW - (drop > 0 ? 16 : 0)} h={72 - (drop > 0 ? 4 : 0)} o={S.ease('only', 12, 9)} rot={lift * (1 - drop) * 8} tag={drop > 0 ? 'CanFail' : undefined} s={drop > 0 ? 28 : 32} />
    {S.on('only') && !S.on('out') ? <Lab x={slotX} w={OW} center y={OY + 84} s={24} c={C.red} wt={700} o={S.ease('only', 12, 14)}>can fail</Lab> : null}
    <LeanCard x={PC.x} y={PC.y} s={PC.s} w={700} lines={PRIM.split('\n')} at="prim" hl={[{at: 'prim', a: 2, b: 4, c: C.violet, until: 'other'}, {at: 'other', a: 5, b: 5, c: C.violet}]} />
    <LeanCard x={CF.x} y={CF.y} s={CF.s} w={700} lines={CANFAIL.split('\n')} at="canfail" />
    <LeanCard x={AP.x} y={AP.y} s={AP.s} w={aw} lines={AL} at="any" hl={[{at: 'any', a: 2, b: 2, c: C.blue}]} marks={[{at: 'any', line: 8, a: 29, b: 41, c: C.blue}]} />
    {S.on('any', 10) ? <Svg><path d={`M${ga.col(50) + 4},${ga.mid(2)} C ${ga.col(50) + 150},${ga.mid(2)} ${ga.col(50) + 150},${SY - 100} ${SX + 110},${SY - 100}`} fill="none" stroke={C.blue} strokeWidth={3} strokeDasharray="8 8" opacity={0.75 * S.ease('any', 14, 10)} /></Svg> : null}
    <PlugSocket x={SX} y={SY} side="right" at={['any', 6]} name="applyDiv" relabel={[{name: 'applySpecial', at: ['any', 22]}]}
      plugs={[{name: 'divExcept', tag: 'Except String', park: [SX + 260, SY + 150], show: ['any', 26], in: ['any', 30]}]} />
    <LeanCard x={70} y={796} s={22} w={Math.max(...EL.map(l => l.length)) * 22 * 0.6 + 52} lines={EL} at="any" d={60} />
    <Info x={70} y={914} w={600} lines={[OUT_DIVEXC]} at="any" d={76} s={22} />
    <Illus x={720} y={940} t="for example" o={S.on('any', 60) ? S.ease('any', 10, 60) : 0} />
  </>);
};

// ------------------------------------------------------------------ S0202 No special operators at all
const SL = {x: 150, y: 250, w: 380, h: 270};
const EC = {x: 140, y: 650, s: 24};
export const S0202: React.FC = () => {
  const S = useS();
  const t = Math.min(SL.w, SL.h) * 0.15;
  const mouth = {x: SL.x + t, y: SL.y + t, w: SL.w - 2 * t, h: SL.h - 2 * t};
  const stat = S.ease('novals', 22);
  const g = leanGeom(EC.x, EC.y, EC.s);
  const L = APPLY_EMPTY.split('\n');
  const cardIn = S.on('never');
  // the dashed road from the slot to nomatch op: drawn once, never travelled
  const road = S.ease('never', 30, 6);
  const rx0 = SL.x + SL.w / 2, ry0 = SL.y + SL.h + 66, rx1 = g.col(2) + 3 * g.cw, ry1 = g.line(2) - 4;
  // values that might be put in: there are none, so the ghosts fade before they reach the mouth
  const ghosts = [0, 1, 2].map(i => {
    const p = S.on('nothing', i * 8) ? S.lin('nothing', 40, i * 8) : 0;
    return {p, x: lerp(760 + i * 130, mouth.x + mouth.w / 2 + (i - 1) * 60, smooth(p)), y: lerp(560 - i * 20, mouth.y + mouth.h / 2, smooth(p)), o: p > 0 ? Math.sin(Math.min(1, p) * Math.PI) : 0};
  });
  // the tree plus 5 (-14), collapsing to -9
  const N: TNode[] = [{id: 'p', x: 1480, y: 340, t: 'plus', kind: 'op'}, {id: 'a', x: 1340, y: 530, t: '5', kind: 'num'}, {id: 'b', x: 1620, y: 530, t: '-14', kind: 'num'}];
  const tree = S.ease('id', 18);
  const col = S.on('nine') ? smooth(S.lin('nine', 18)) : 0;
  const kids = N.slice(1).map(n => ({...n, x: lerp(n.x, N[0].x, col), y: lerp(n.y, N[0].y, col)}));
  return (<>
    <H color={C.violet}>No special operators at all</H>
    <SlotRim x={SL.x} y={SL.y} w={SL.w} h={SL.h} label="other" rimText="Empty" rimP={S.ease('empty', 14)} />
    {stat > 0 ? <Fx x={mouth.x} y={mouth.y} w={mouth.w} h={mouth.h} effects={[noise({amount: 0.55 * stat, seed: S.f % 97, premultiply: false})]}>
      <div style={{position: 'absolute', inset: 0, borderRadius: t * 0.8, background: 'linear-gradient(180deg, #4a4f5a, #3b3f48)', opacity: stat}} />
    </Fx> : null}
    {S.on('novals') ? <Lab x={SL.x + SL.w + 60} y={SL.y + 30} s={30} c={C.dim} wt={600} o={S.ease('novals', 14, 8)}>no constructors, so no values</Lab> : null}
    {S.on('like') ? <div style={{position: 'absolute', left: SL.x + SL.w + 60, top: SL.y + 90, display: 'flex', gap: 18, alignItems: 'center', opacity: S.ease('like', 14)}}>
      <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.slate}}>Scala, Kotlin: <span style={{fontFamily: MONO}}>Nothing</span></span>
      <span style={{fontSize: 20, letterSpacing: 2, textTransform: 'uppercase', border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', color: C.dim, fontFamily: FONT, fontWeight: 700}}>other languages</span>
    </div> : null}
    {ghosts.map((q, i) => q.o > 0 ? <Chip key={i} x={q.x} y={q.y} t="  " ghost c={C.gold} o={q.o} s={40} /> : null)}
    {/* the road no value will travel */}
    {road > 0 ? <Svg><RoutePath d={`M${rx0},${ry0} C ${rx0},${ry0 + 70} ${rx1},${ry1 - 80} ${rx1},${ry1}`} p={road} c={C.slate} w={4} /></Svg> : null}
    <LeanCard x={EC.x} y={EC.y} s={EC.s} w={L.reduce((m, l) => Math.max(m, l.length), 0) * EC.s * 0.6 + 60} lines={L} at="never"
      hl={[{at: 'nomatch', a: 1, b: 2, c: C.violet}, {at: 'id', a: 5, b: 5, c: C.blue}]} />
    {cardIn && S.on('nomatch') ? <Svg><rect x={g.col(2) - 6} y={g.line(2) + 2} width={10 * g.cw + 12} height={g.lh - 4} rx={8} fill="none" stroke={C.violet} strokeWidth={3} opacity={S.ease('nomatch', 10)} /></Svg> : null}
    {/* the tree: evaluated in one step, nowhere near the slot */}
    {tree > 0 ? <Svg style={{opacity: tree}}>
      {col < 1 ? kids.map(k => <TreeEdge key={k.id} a={N[0]} b={k} o={1 - col} />) : null}
      {col < 1 ? kids.map(k => <TreeNode key={k.id} n={k} o={1 - col * col} />) : null}
      <TreeNode n={N[0]} o={1 - col} />
    </Svg> : null}
    {col > 0 ? <Chip x={N[0].x} y={N[0].y} t={OUT_M9} s={44} sc={0.6 + 0.4 * smooth(col)} o={col} glow={1 - col * 0.5} /> : null}
    <Info x={1300} y={770} w={260} lines={[OUT_M9]} at="nine" d={10} />
  </>);
};
