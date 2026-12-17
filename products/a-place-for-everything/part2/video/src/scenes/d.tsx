// Chapter 4: Shorter use lists (S0401, S0402, S0403).
import React from 'react';
import {lines as linesFx} from '@remotion/effects/lines';
import {barrelDistortion} from '@remotion/effects/barrel-distortion';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow} from '../kit';
import {R, monoStack} from '../palette';
import {RustCard, TerminalCard, paintRust, ADV} from '../rustkit';
import {Fx, Illus, Lab, lerp} from '../fx';
import {GLOB, GLOB_RUN} from '../ch7';

const Code1: React.FC<{t: string; s?: number; o?: number; style?: React.CSSProperties}> = ({t, s = 28, o = 1, style}) => (
  <div style={{fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', opacity: o, ...style}}>{paintRust(t)}</div>
);
const check = (c = C.green) => <span style={{color: c, fontWeight: 800}}>✓</span>;

// ================================================================ S0401 Nested paths
export const S0401: React.FC = () => {
  const S = useS();
  const s = 44, X = 200, Y1 = 330, Y2 = 420;
  const cw = s * ADV;
  const merge = S.ease('merge', 26, 6);
  const guide = S.ease('two', 18, 8) * (1 - S.ease('merge', 20, 30));
  return (
    <>
      <H at={0}>Nested paths</H>
      {/* fine guide lines run through the shared prefix on both rows (lines: a shared prefix) */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 0.55 * guide, zIndex: 0}}>
        <Fx x={X - 14} y={Y1 - 6} w={9 * cw + 28} h={Y2 - Y1 + s * 1.4 + 12} effects={[linesFx({colors: [C.gold, C.gold], thickness: 2, gap: 9, angle: 0, offset: 0, maskToSourceAlpha: true})]}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: '#ffffff'}} />
        </Fx>
      </div>
      <Code1 t="use std::cmp::Ordering;" s={s} style={{position: 'absolute', left: X, top: Y1, opacity: 1 - merge, zIndex: 2}} />
      <Code1 t="use std::io;" s={s} style={{position: 'absolute', left: X, top: lerp(Y2, Y1, merge), opacity: 1 - merge, zIndex: 2}} />
      {/* the shared prefix glows on both rows */}
      {[Y1, Y2].map((y, k) => S.on('two', 8) ? <div key={k} style={{position: 'absolute', left: X + 4 * cw - 4, top: y + s * 1.15, width: 5 * cw * S.ease('two', 12, 8 + k * 6), height: 5, borderRadius: 3, background: C.gold, opacity: 1 - merge}} /> : null)}
      {S.on('merge', 6) ? <Code1 t="use std::{cmp::Ordering, io};" s={s} style={{position: 'absolute', left: X, top: Y1, opacity: merge}} /> : null}
      {S.on('merge', 34) ? (
        <>
          <Lab x={X} y={Y1 + 100} s={28} c={C.green} o={S.lin('merge', 10, 34)}>{check()} one line, one shared prefix</Lab>
          <TerminalCard x={1100} y={600} s={26} cmd="cargo run -q" at="merge" d={40} lines={['Less']} />
          <In at="merge" d={44} x={1100} y={560} from="fade"><Lab x={0} y={0} s={20} c={C.dim} style={{position: 'relative'}}>a program using both <span style={{fontFamily: monoStack(MONO)}}>Ordering</span> and <span style={{fontFamily: monoStack(MONO)}}>io</span></Lab></In>
        </>
      ) : null}
    </>
  );
};

// ================================================================ S0402 self in a nested path
export const S0402: React.FC = () => {
  const S = useS();
  const s = 44, X = 200, Y1 = 330, Y2 = 420;
  const cw = s * ADV;
  const merge = S.ease('self', 24);
  const tok = S.sp('self', 18, {damping: 10});
  const merged = 'use std::io::{self, Write};';
  const selfC = merged.indexOf('self'), writeC = merged.indexOf('Write');
  return (
    <>
      <H at={0}><span style={{fontFamily: monoStack(MONO)}}>self</span> in a nested path</H>
      <Code1 t="use std::io;" s={s} style={{position: 'absolute', left: X, top: Y1, opacity: 1 - merge}} />
      <Code1 t="use std::io::Write;" s={s} style={{position: 'absolute', left: X, top: lerp(Y2, Y1, merge), opacity: 1 - merge}} />
      {S.on('prefix', 8) ? <div style={{position: 'absolute', left: X + 4 * cw, top: Y1 + s * 1.15, width: 7 * cw * S.ease('prefix', 12, 8), height: 5, borderRadius: 3, background: C.gold, opacity: 1 - merge}} /> : null}
      {S.on('self') ? (
        <div style={{position: 'absolute', left: X, top: Y1, opacity: merge, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre'}}>
          {paintRust('use std::io::{')}
          <span style={{display: 'inline-block', transform: `scale(${0.6 + 0.4 * tok})`, color: R.kw, padding: '0 2px', borderRadius: 6, background: rgba(C.violet, 0.18 * tok)}}>self</span>
          {paintRust(', Write};')}
        </div>
      ) : null}
      {S.on('both') ? (
        <>
          <Svg>
            <Arrow x1={X + (selfC + 2) * cw} y1={Y1 + s * 1.5} x2={X + 240} y2={Y1 + 230} at="both" color={C.violet} w={4} bend={-20} />
            <Arrow x1={X + (writeC + 2.5) * cw} y1={Y1 + s * 1.5} x2={X + 760} y2={Y1 + 230} at="both" d={8} color={C.teal} w={4} bend={20} />
          </Svg>
          <Lab x={X + 120} y={Y1 + 240} s={34} mono o={S.lin('both', 10, 6)}><span style={{color: R.type}}>std::io</span></Lab>
          <Lab x={X + 600} y={Y1 + 240} s={34} mono o={S.lin('both', 10, 14)}><span style={{color: R.type}}>std::io::Write</span></Lab>
          <TerminalCard x={1220} y={640} s={26} cmd="cargo run -q" at="both" d={26} lines={['hello']} />
          <In at="both" d={30} x={1220} y={600} from="fade"><Lab x={0} y={0} s={20} c={C.dim} style={{position: 'relative'}}>a program writing with both</Lab></In>
        </>
      ) : null}
    </>
  );
};

// ================================================================ S0403 The glob: everything, carefully
export const S0403: React.FC = () => {
  const S = useS();
  const PX = 100, PY = 280, PW = 900, PH = 520;
  const bulge = S.ease('glob', 34, 18) * (1 - S.ease('tests', 30));
  const names = ['BTreeMap', 'BTreeSet', 'BinaryHeap', 'HashMap', 'HashSet', 'LinkedList', 'VecDeque', 'binary_heap', 'btree_map', 'hash_map', 'linked_list', 'vec_deque', '…'];
  const pos = (i: number) => ({x: 60 + (i % 3) * 270, y: 130 + Math.floor(i / 3) * 70});
  const hsI = names.indexOf('HashSet');
  return (
    <>
      <H at={0}>The glob: everything, carefully</H>
      <Fx x={PX} y={PY} w={PW} h={PH} effects={[barrelDistortion({amount: 0.55 * bulge})]}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 22, border: `3px solid ${rgba(S.on('tests') ? C.green : C.slate, 0.7)}`, background: rgba(C.slate, 0.06)}} />
        <Lab x={24} y={14} s={22} c={C.slate}>{S.on('tests', 20) ? <span style={{fontFamily: monoStack(MONO), color: C.green}}>mod tests</span> : 'a scope'}</Lab>
        <Code1 t="use std::collections::*;" s={34} style={{position: 'absolute', left: 30, top: 56}} />
        {names.map((n, i) => S.on('glob', 10 + i * 3) ? (
          <div key={n} style={{position: 'absolute', left: pos(i).x, top: pos(i).y + 30, fontFamily: monoStack(MONO), fontSize: 30, color: /^[A-Z]/.test(n) ? R.type : C.slate, opacity: S.lin('glob', 8, 10 + i * 3)}}>{n}</div>
        ) : null)}
      </Fx>
      {/* where did it come from? (drawn outside the distortion so it stays readable) */}
      {S.on('where') ? (
        <>
          <div style={{position: 'absolute', left: PX + pos(hsI).x - 16, top: PY + pos(hsI).y + 18, width: 7 * 30 * ADV + 32, height: 64, borderRadius: 32, border: `4px solid ${C.gold}`, opacity: S.lin('where', 10) * (1 - S.lin('tests', 10))}} />
          <Lab x={PX + pos(hsI).x - 10} y={PY + PH + 16} s={26} c={C.gold} o={S.lin('where', 10, 6) * (1 - S.lin('tests', 10))}><span style={{fontFamily: monoStack(MONO)}}>HashSet</span>: from where?</Lab>
        </>
      ) : null}
      {S.on('clash') ? (
        <In at="clash" x={1060} y={300} from="pop">
          <div style={{display: 'flex', gap: 18, alignItems: 'center'}}>
            <div style={{padding: '10px 18px', borderRadius: 12, border: `2px solid ${C.teal}`, fontFamily: monoStack(MONO), fontSize: 26, color: R.type}}>your name</div>
            <div style={{fontSize: 40, color: C.red, fontWeight: 800}}>✕</div>
            <div style={{padding: '10px 18px', borderRadius: 12, border: `2px dashed ${C.red}`, fontFamily: monoStack(MONO), fontSize: 26, color: C.red}}>a new name, after an upgrade</div>
          </div>
          <div style={{marginTop: 12}}><Illus rel t="illustration" /></div>
        </In>
      ) : null}
      {/* a compiling glob example (for example) */}
      <RustCard code={GLOB} x={1060} y={430} s={22} title="src/main.rs · for example" at="glob" d={30} out="clash" />
      <TerminalCard x={1060} y={720} s={24} cmd="cargo run -q" at="glob" d={44} lines={GLOB_RUN.split('\n')} out="clash" />
      <In at="tests" d={20} x={1060} y={460} from="fade">
        <T s={30} w={600} c={C.dim} lh={1.3} style={{width: 760}}>at home in tests, and in the prelude pattern</T>
      </In>
    </>
  );
};
