// Chapter 0: Cold open and recap (S0001, S0002). Part 2's tree: the restaurant with its public path.
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow} from '../kit';
import {R, monoStack} from '../palette';
import {RustCard} from '../rustkit';
import {Lab} from '../fx';
import {ModuleTree, treeLayout, TNode} from '../ch7-moduletree';
import {LONG} from '../ch7';

/** The tree Part 2 opens on: hosting and its function public, front_of_house private. */
export const P2TREE = (at?: string): TNode[] => [
  {id: 'crate', kind: 'crate', at},
  {id: 'front_of_house', kind: 'mod', parent: 'crate', at, d: 6},
  {id: 'hosting', kind: 'mod', parent: 'front_of_house', at, d: 12, pub: true},
  {id: 'add_to_waitlist', kind: 'fn', parent: 'hosting', at, d: 18, pub: true},
  {id: 'eat_at_restaurant', kind: 'fn', parent: 'crate', at, d: 24, pub: true},
];

// ================================================================ S0001 The same path, again and again
export const S0001: React.FC = () => {
  const S = useS();
  const code = 'pub fn eat_at_restaurant() {\n' + Array(4).fill('    ' + LONG).join('\n') + '\n}';
  const prefixTo = 4 + 'crate::front_of_house::hosting::'.length;
  const nodes = P2TREE('tree');
  const opts = {x: 160, y: 470, colW: 440, rowH: 190, s: 42};
  return (
    <>
      <H at={0}>The same path, again and again</H>
      <RustCard code={code} x={100} y={260} s={30} title="src/lib.rs" at="four" out="tree"
        lineAt={[undefined, 'four', 'again', 'again', 'again', undefined]}
        hl={[1, 2, 3, 4].map(l => ({line: l, at: 'again', d: 10 + (l - 1) * 4, from: 4, to: prefixTo, color: C.gold}))} />
      {S.on('recap') && !S.on('tree') ? <In at="recap" x={1180} y={300} from="fade"><T s={44} w={700} c={C.dim}>first, a quick recap</T></In> : null}
      <ModuleTree nodes={nodes} opts={opts}
        routes={[
          {ids: ['crate', 'front_of_house', 'hosting', 'add_to_waitlist'], at: 'path', color: C.gold, step: 12},
          {ids: ['eat_at_restaurant', 'crate'], at: 'path', d: 30, color: C.blue, step: 14, w: 7},
        ]}
        tags={[
          {id: 'front_of_house', t: 'private', at: 'priv', c: C.slate, side: 't'},
          {id: 'hosting', t: 'pub', at: 'priv', d: 8, c: C.green, side: 't'},
        ]} />
      <In at="path" d={8} x={160} y={760} from="fade"><Lab x={0} y={0} s={26} c={C.gold} style={{position: 'relative'}}>absolute: from <span style={{fontFamily: monoStack(MONO)}}>crate</span></Lab></In>
      <In at="path" d={34} x={760} y={760} from="fade"><Lab x={0} y={0} s={26} c={C.blue} style={{position: 'relative'}}>relative: from where you are</Lab></In>
      <In at="priv" d={16} x={1300} y={760} from="fade"><Lab x={0} y={0} s={26} c={C.dim} style={{position: 'relative'}}>private to its parents, unless <span style={{fontFamily: monoStack(MONO), color: R.kw}}>pub</span></Lab></In>
    </>
  );
};

// ================================================================ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const opts = {x: 420, y: 640, colW: 330, rowH: 120, s: 28};
  const L = treeLayout(P2TREE(), opts);
  const crate = L['crate'], host = L['hosting'], fn = L['add_to_waitlist'];
  const labels = [
    {k: 'use', t: 'use', x: 140, y: 560, to: {x: crate.x - 8, y: crate.cy}},
    {k: 'pubuse', t: 'pub use', x: 140, y: 820, to: {x: crate.x + 20, y: crate.y + crate.h + 4}},
    {k: 'files', t: 'files', x: 1560, y: 470, to: {x: fn.x + fn.w + 6, y: fn.cy}},
  ];
  void host;
  return (
    <>
      <In at="title" x={0} y={210} w={1920}>
        <T s={112} w={800} center lh={1}>Short Names, <span style={{color: C.teal}}>Same Tree</span></T>
        <T s={40} w={500} c={C.dim} center style={{marginTop: 22}}><span style={{fontFamily: monoStack(MONO), color: R.kw}}>use</span>, re-exports and files</T>
      </In>
      <ModuleTree nodes={P2TREE()} layout={L} opts={opts} />
      {labels.map(l => S.on(l.k) ? (
        <React.Fragment key={l.k}>
          <div style={{position: 'absolute', left: l.x, top: l.y, fontFamily: monoStack(MONO), fontSize: 36, fontWeight: 800, color: l.k === 'files' ? C.gold : R.kw, opacity: S.lin(l.k, 10)}}>{l.t}</div>
          <Svg><Arrow x1={l.x + (l.k === 'files' ? 0 : l.t.length * 22 + 10)} y1={l.y + 24} x2={l.to.x} y2={l.to.y} at={l.k} d={4} color={rgba(C.text, 0.6)} w={2} head={false} /></Svg>
        </React.Fragment>
      ) : null)}
    </>
  );
};
