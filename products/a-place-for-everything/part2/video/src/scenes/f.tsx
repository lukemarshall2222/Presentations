// Chapter 6: Close (S0601).
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS} from '../kit';
import {R, monoStack} from '../palette';
import {Lab} from '../fx';
import {ModuleTree, treeLayout} from '../ch7-moduletree';
import {P2TREE} from './a';

// ================================================================ S0601 Short names, same tree
export const S0601: React.FC = () => {
  const S = useS();
  const opts = {x: 220, y: 420, colW: 370, rowH: 190, s: 40};
  const L = treeLayout(P2TREE(), opts);
  const cr = L['crate'];
  const Marker: React.FC<{k: string; x: number; y: number; children: React.ReactNode}> = ({k, x, y, children}) => S.on(k) ? (
    <div style={{position: 'absolute', left: x, top: y - 30 * (1 - S.sp(k)), opacity: S.lin(k, 10)}}>{children}</div>
  ) : null;
  const pill = (t: React.ReactNode, c: string) => <div style={{padding: '6px 16px', borderRadius: 10, border: `2px solid ${c}`, background: rgba(c, 0.12), fontFamily: monoStack(MONO), fontSize: 24, fontWeight: 700, color: c, whiteSpace: 'nowrap'}}>{t}</div>;
  return (
    <>
      <H at={0}>Short names, same tree</H>
      <ModuleTree nodes={P2TREE()} layout={L} opts={opts} />
      {/* use: a link arrow beside the root */}
      <Marker k="use" x={cr.x - 10} y={cr.y - 80}>{pill(<>↪ use</>, R.kw)}</Marker>
      {/* pub use: the shop-window sign at the root (callback) */}
      <Marker k="pubuse" x={cr.x - 10} y={cr.y + cr.h + 24}>{pill(<>restaurant::hosting</>, C.gold)}</Marker>
      {/* external crates: a cloth tag; std already there */}
      <Marker k="ext" x={220} y={780}>{pill(<>rand</>, '#c9a36a')}</Marker>
      <Marker k="std" x={370} y={780}>{pill(<>std</>, C.teal)}</Marker>
      {/* shorter lists */}
      <Marker k="short" x={500} y={780}>{pill(<>{'{…}'} · *</>, C.slate)}</Marker>
      {/* files: an icon under each module */}
      {['front_of_house', 'hosting'].map((id, i) => (
        <Marker key={id} k="files" x={L[id].x + 10} y={L[id].y + L[id].h + 14 + i * 0}>
          <div style={{fontFamily: monoStack(MONO), fontSize: 20, color: C.dim}}>▫ {id === 'hosting' ? 'front_of_house/hosting.rs' : 'front_of_house.rs'}</div>
        </Marker>
      ))}
      <In at="end" x={0} y={900} w={1920} from="fade">
        <T s={40} w={700} center c={C.text}><span style={{fontFamily: monoStack(MONO), color: R.kw}}>use</span> is a local shortcut, <span style={{fontFamily: monoStack(MONO), color: R.kw}}>pub use</span> is a public one, and files follow the tree.</T>
      </In>
    </>
  );
};
