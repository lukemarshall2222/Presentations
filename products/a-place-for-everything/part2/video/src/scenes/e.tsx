// Chapter 5: Modules in their own files (S0501, S0502, S0503).
import React from 'react';
import {linearProgressivePixelate} from '@remotion/effects/linear-progressive-pixelate';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring} from '../kit';
import {R, monoStack} from '../palette';
import {RustCard, CompilerMessage} from '../rustkit';
import {Fx, Illus, Lab, lerp} from '../fx';
import {FileTree} from '../files';
import {ModuleTree, treeLayout} from '../ch7-moduletree';
import {P2TREE} from './a';
import {R717, MID_LIB, MID_FOH, SPLIT_FOH, SPLIT_HOST, E0583_FOH, E0583_HOST, E0761} from '../ch7';

const TREE_OPTS = {x: 380, y: 250, colW: 330, rowH: 70, s: 24};
const check = (c = C.green) => <span style={{color: c, fontWeight: 800}}>✓</span>;

// ================================================================ S0501 Move the body out
export const S0501: React.FC = () => {
  const S = useS();
  const lift = S.ease('decl', 24, 4);
  const gone = S.on('missing') && !S.on('missing', 70);   // the new file is briefly removed
  // the braced body (lines 0-4 of the original lib.rs) lifts out into front_of_house.rs
  const body = R717.split('\n').slice(0, 5).join('\n');
  return (
    <>
      <H at={0}>Move the body out</H>
      <ModuleTree nodes={P2TREE()} opts={TREE_OPTS} />
      <Lab x={1500} y={340} s={22} c={C.dim}>the tree doesn't move</Lab>
      {/* before: lib.rs with the module inline */}
      <RustCard code={R717} x={100} y={420} s={22} title="src/lib.rs" at={0} out="decl" hl={[{line: 0, at: 'grow', to: 19, color: C.gold}]} />
      {/* the body travelling */}
      {S.on('decl') && !S.on('decl', 30) ? (
        <div style={{position: 'absolute', left: lerp(100, 980, lift), top: lerp(460, 470, lift), opacity: 1 - S.lin('decl', 8, 24)}}>
          <RustCard code={body} x={0} y={0} s={22} at="decl" border={C.gold} />
        </div>
      ) : null}
      {/* after: lib.rs keeps the declaration; the body lives in its own file */}
      <RustCard code={MID_LIB} x={100} y={420} s={22} title="src/lib.rs" at="decl" d={4} hl={[{line: 0, at: 'decl', d: 14, color: C.gold}]} />
      {!gone ? <RustCard code={MID_FOH} x={980} y={470} s={22} title="src/front_of_house.rs" at="file" border={C.teal} /> : null}
      {S.on('look') ? <Svg><Arrow x1={100 + 22 * 0.6 * 22 + 60} y1={420 + 46 + 22 + 16} x2={975} y2={500} at="look" color={C.teal} w={4} bend={-24} /></Svg> : null}
      <In at="once" x={980} y={660} from="fade" out="missing"><Lab x={0} y={0} s={26} c={C.text} style={{position: 'relative'}}>declared <b>once</b>, in the tree; elsewhere, by path</Lab></In>
      {/* not an include */}
      {S.on('include') ? (
        <In at="include" x={980} y={720} from="fade" out="missing">
          <div style={{position: 'relative', display: 'inline-block'}}>
            <span style={{fontFamily: monoStack(MONO), fontSize: 30, color: C.dim}}>#include "front_of_house.rs"</span>
            <div style={{position: 'absolute', left: -6, right: -6, top: '52%', height: 4, background: C.red, transformOrigin: 'left', transform: `scaleX(${S.ease('include', 12, 10)})`}} />
          </div>
          <div style={{marginTop: 6}}><Illus rel t="for example: what other languages do" /></div>
        </In>
      ) : null}
      <CompilerMessage text={E0583_FOH} x={100} y={770} s={17} at="missing" d={6} out={S.at('missing', 70) as any} />
      {S.on('missing', 70) ? <Lab x={100} y={780} s={28} c={C.green} o={S.lin('missing', 10, 74)}>{check()} file back: compiles</Lab> : null}
    </>
  );
};

// ================================================================ S0502 A child module's file (pause)
export const S0502: React.FC = () => {
  const S = useS();
  const L = treeLayout(P2TREE(), TREE_OPTS);
  const hostB = L['hosting'];
  const FX = 160, FY = 430, s = 30;
  const rowH = s * 1.7;
  const rowY = (i: number) => FY + s * 1.6 + i * rowH + rowH / 2;
  return (
    <>
      <H at={0}>A child module's file</H>
      <ModuleTree nodes={P2TREE()} layout={L} opts={TREE_OPTS} pulse={[{ids: ['hosting'], at: 'ans', d: 14}]} />
      <RustCard code={SPLIT_FOH} x={1100} y={430} s={28} title="src/front_of_house.rs" at="child" hl={[{line: 0, at: 'child', d: 8, color: C.gold}]} />
      <FileTree x={FX} y={FY} s={s} title="the files" entries={[
        {path: 'src', depth: 0, dir: true},
        {path: 'lib.rs', depth: 1},
        {path: 'front_of_house.rs', depth: 1},
        {path: 'front_of_house', depth: 1, dir: true},
        {path: 'hosting.rs', depth: 2, at: 'ans', c: C.teal, hl: 'ans'},
        {path: 'hosting.rs', depth: 1, at: 'wrong', bad: 'wrong', out: 'same', dy: rowH * 0.0},
      ]} />
      <In at="q" x={1100} y={600} w={760} from="fade">
        <T s={38} w={700} lh={1.25}>Which file does the compiler open for <span style={{fontFamily: monoStack(MONO), color: R.type}}>hosting</span>?</T>
      </In>
      <Ring x={1480} y={830} />
      {S.on('ans') ? <Svg><Arrow x1={FX + 2 * s * 1.3 + 320} y1={rowY(4)} x2={hostB.cx} y2={hostB.y + hostB.h + 6} at="ans" d={10} color={C.teal} w={3} bend={-40} /></Svg> : null}
      <In at="ans" d={16} x={1100} y={700} from="fade"><Lab x={0} y={0} s={26} c={C.teal} style={{position: 'relative'}}>{check(C.teal)} <span style={{fontFamily: monoStack(MONO)}}>src/front_of_house/hosting.rs</span></Lab></In>
      <In at="old" x={1100} y={750} from="fade"><Lab x={0} y={0} s={24} c={C.dim} style={{position: 'relative'}}>or, older: <span style={{fontFamily: monoStack(MONO)}}>src/front_of_house/hosting/mod.rs</span></Lab></In>
      <CompilerMessage text={E0583_HOST} x={100} y={790} s={18} at="wrong" d={10} out="same" />
      <RustCard code={'pub fn eat_at_restaurant() {\n    hosting::add_to_waitlist();\n}'} x={100} y={820} s={24} title="src/lib.rs · unchanged" at="same" d={6} border={C.green} />
    </>
  );
};

// ================================================================ S0503 The older mod.rs style
export const S0503: React.FC = () => {
  const S = useS();
  const s = 34;
  const pix = S.ease('tabs', 40, 14);
  const tabs = ['mod.rs', 'mod.rs', 'mod.rs', 'mod.rs', 'mod.rs'];
  return (
    <>
      <H at={0}>The older <span style={{fontFamily: monoStack(MONO)}}>mod.rs</span> style</H>
      <FileTree x={100} y={250} s={s} title="named files" at={0} entries={[
        {path: 'src', depth: 0, dir: true}, {path: 'lib.rs', depth: 1}, {path: 'front_of_house.rs', depth: 1},
        {path: 'front_of_house', depth: 1, dir: true}, {path: 'hosting.rs', depth: 2},
      ]} />
      <FileTree x={720} y={250} s={s} title="older: mod.rs" at="older" entries={[
        {path: 'src', depth: 0, dir: true}, {path: 'lib.rs', depth: 1},
        {path: 'front_of_house', depth: 1, dir: true}, {path: 'mod.rs', depth: 2}, {path: 'hosting', depth: 2, dir: true}, {path: 'mod.rs', depth: 3},
      ]} />
      <In at="mix" x={100} y={640} from="fade"><Lab x={0} y={0} s={26} c={C.dim} style={{position: 'relative'}}>mixing styles across modules: allowed, but confusing</Lab></In>
      {/* both styles for one module: an error */}
      <FileTree x={1360} y={250} s={s} title="the same module, twice" at="both" entries={[
        {path: 'front_of_house', depth: 0, dir: true}, {path: 'hosting.rs', depth: 1, bad: 'both', d: 10},
        {path: 'hosting', depth: 1, dir: true}, {path: 'mod.rs', depth: 2, bad: 'both', d: 10},
      ]} />
      <CompilerMessage text={E0761} x={100} y={700} s={19} at="both" d={12} out="tabs" />
      {/* an editor full of mod.rs tabs, blurring into each other */}
      {S.on('tabs') ? (
        <In at="tabs" x={100} y={720} from="up">
          <Fx w={1720} h={120} effects={[linearProgressivePixelate({start: [0, 0.5], end: [1, 0.5], startBlockSize: 1, endBlockSize: 1 + 26 * pix})]}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: '#14171d', border: `2px solid ${rgba(C.slate, 0.4)}`}} />
            {tabs.map((t, i) => (
              <div key={i} style={{position: 'absolute', left: 20 + i * 330, top: 26, width: 300, height: 66, borderRadius: '12px 12px 0 0', background: i === 2 ? '#262b35' : '#1b1f26', border: `2px solid ${rgba(C.slate, 0.5)}`, borderBottom: 'none',
                display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 22, boxSizing: 'border-box', fontFamily: monoStack(MONO), fontSize: 28, color: C.text}}>
                <span style={{color: C.orange}}>◆</span>{t}
              </div>
            ))}
          </Fx>
          <div style={{marginTop: 134}}><Illus rel t="illustration: an editor's tabs" /></div>
        </In>
      ) : null}
    </>
  );
};
