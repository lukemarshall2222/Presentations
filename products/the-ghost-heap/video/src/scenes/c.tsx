// Ghost data and the close: slides 7-1, 8-1, 8-2, 9-1, 10-1.
import React from 'react';
import {barrelDistortion} from '@remotion/effects/barrel-distortion';
import {linearProgressiveBlur} from '@remotion/effects/linear-progressive-blur';
import {C, MONO, FONT, rgba, useS, In, T, Svg, Arrow, Ring} from '../kit';
import {Fx} from '../fx';
import {Src, Src0, Head, Cap, Mark, L} from '../base';
import {G, MistFloor, Ground, GhostBox, Tag, Struck, VEC_PUSH, GHOST_VEC, INTEGERS, LOOP} from '../motifs';

// ---------------------------------------------------------------- 7-1 · the vector that can't grow forever (barrelDistortion)
const VX = 160, VY = 300, CELL = 92, NCELL = 12;
const PARADOX = L([
  'proof_assert!(v@.len() <= usize::MAX@); // by definition',
  'proof_assert!(v@.len() > usize::MAX@);  // uh-oh',
]);
export const S0401: React.FC = () => {
  const S = useS();
  const filled = Math.floor(NCELL * S.lin('fill', 60));
  const bulge = S.ease('fill', 40, 62);
  const W = NCELL * CELL;
  const strip = (
    <div style={{position: 'absolute', left: 40, top: 40, width: W, height: 120, borderRadius: 12, border: `3px solid ${C.blue}`, background: C.panel, display: 'flex', overflow: 'hidden'}}>
      {Array.from({length: NCELL}).map((_, i) => (
        <div key={i} style={{width: CELL, height: '100%', boxSizing: 'border-box', borderRight: `1.5px solid ${C.line}`, background: i < filled ? rgba(C.blue, 0.35) : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, color: C.text}}>{i < filled ? '0' : ''}</div>
      ))}
    </div>
  );
  return (
    <>
      <Head at="vec">Why not a Vec?</Head>
      <In at="vec" x={VX - 40} y={VY - 40} from="fade">
        <Fx w={W + 80} h={200} effects={bulge > 0.01 ? [barrelDistortion({amount: 0.55 * bulge})] : []}>{strip}</Fx>
      </In>
      <Svg><line x1={VX + W + 6} y1={VY - 30} x2={VX + W + 6} y2={VY + 150} stroke={C.red} strokeWidth={8} opacity={S.lin('vec', 12, 10)} /></Svg>
      <In at="vec" d={10} x={VX + W + 26} y={VY + 30} from="left"><T s={30} w={800} mono c={C.red}>usize::MAX</T></In>
      <In at="vec" d={12} x={VX} y={VY + 170} from="fade"><T s={26} w={600} c={C.dim}>a Vec lives in real memory: its length stops at usize::MAX</T></In>
      <Src x={VX} y={560} w={1100} s={24} title="if a Vec were allowed in ghost code" lines={PARADOX} at="fill" d={70} border={C.red} />
      <In at="fill" d={78} x={1300} y={590} from="fade"><T s={28} w={800} c={C.red}>both "true": a contradiction</T></In>
      <Src x={VX} y={740} w={860} s={24} title="creusot-std/src/std/vec.rs" lines={VEC_PUSH} at="cap" hl={[{at: 'cap', a: 1, b: 1, c: C.red}]} />
      <In at="cap" d={12} x={1060} y={770} from="left"><Tag c={C.red} s={26}>not #[check(ghost)]</Tag></In>
    </>
  );
};

// ---------------------------------------------------------------- 8-1 · a sequence that just grows
const VALS = ['21', '10', '30'];
export const S0402: React.FC = () => {
  const S = useS();
  const n = S.on('push', 30) ? (S.on('push', 60) ? (S.on('push', 90) ? 3 : 2) : 1) : 0;
  return (
    <>
      <Head at="seq">Ghost data: sequences, maps, sets</Head>
      <Src x={100} y={210} w={760} s={26} title="tests/should_succeed/ghost/ghost_vec.rs · excerpt" lines={GHOST_VEC} at="seq" hl={[{at: 'push', a: 3, b: 6, c: G.mid, until: 'len'}, {at: 'len', a: 7, b: 8, c: G.mid}]} />
      <In at="seq" d={8} x={960} y={210} from="right">
        <div style={{display: 'flex', gap: 14}}>
          <Tag c={G.light}>Seq ↔ Vec</Tag><Tag c={G.light}>FMap ↔ HashMap</Tag><Tag c={G.light}>FSet ↔ HashSet</Tag>
        </div>
      </In>
      <MistFloor x={960} y={300} w={860} h={300}>
        <div style={{position: 'absolute', left: 50, top: 90, display: 'flex', gap: 18}}>
          {VALS.slice(0, n).map((v, i) => <GhostBox key={i} w={130} h={110} label={v} s={44} />)}
        </div>
        <In at="len" x={560} y={120} from="fade"><T s={34} w={800} mono c={G.light}>len() = 3</T></In>
        <In at="push" d={6} x={50} y={226} from="fade"><T s={22} w={600} c={G.mid}>no size limit, no @ needed</T></In>
      </MistFloor>
      <In at="names" x={960} y={680} from="left"><Struck bad="s.push_ghost(0)" good="s.push_back(0)" s={32} /></In>
      <In at="names" d={10} x={960} y={750} from="left"><Struck bad="m.len_ghost()" good="m.len()" s={32} /></In>
      <In at="names" d={20} x={960} y={830} from="fade"><T s={24} w={600} c={C.dim}>at this version the ghost methods have plain names</T></In>
    </>
  );
};

// ---------------------------------------------------------------- 8-2 · pause: Vec::push in ghost code?
export const S0403: React.FC = () => {
  const S = useS();
  const b = S.sp('a', 0, {damping: 8, stiffness: 140});
  const up = S.ease('q', 24, 6) * (1 - 0.7 * b);
  return (
    <>
      <Head at="q">Can ghost code push onto a Vec?</Head>
      <MistFloor x={160} y={220} w={1600} h={360} />
      <div style={{position: 'absolute', left: 160, top: 860, width: 1600}}><Ground x={0} y={0} w={1600} /></div>
      <In at="q" x={420} y={760 - 300 * up} from="fade"><Tag c={S.on('a') ? C.red : C.text} s={34}>Vec::push</Tag></In>
      <Mark x={640} y={S.on('a') ? 690 : 700} kind="bad" s={56} at="a" d={10} />
      <In at="a" d={20} x={980} y={360} from="pop"><Tag c={C.green} s={34}>Seq::push_back</Tag></In>
      <In at="a" d={28} x={980} y={440} from="fade"><T s={24} w={600} c={G.mid}>a ghost function on a ghost sequence</T></In>
      <Ring x={1500} y={760} />
      <Cap at="a" d={16} y={920} s={30} c={C.gold}>Vec::push isn't a ghost function at this version</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 9-1 · integers without an end (linearProgressiveBlur)
export const S0404: React.FC = () => {
  const S = useS();
  const p = S.ease('line', 24);
  const LX = 900, LW = 920, LY = 300;
  const ticks = Array.from({length: 13}).map((_, i) => i);
  const line = (
    <div style={{position: 'relative', width: LW, height: 110}}>
      <div style={{position: 'absolute', left: 0, top: 40, width: LW, height: 5, background: G.light}} />
      {ticks.map(i => (
        <div key={i} style={{position: 'absolute', left: 20 + i * 76, top: 30}}>
          <div style={{width: 3, height: 24, background: G.light}} />
          <div style={{position: 'absolute', left: -20, top: 34, width: 40, textAlign: 'center', fontFamily: MONO, fontSize: 22, color: G.light}}>{i * 10}</div>
        </div>
      ))}
    </div>
  );
  return (
    <>
      <Head at="int">Integers with no limit</Head>
      <Src x={100} y={210} w={720} s={26} title="tests/should_succeed/ghost/integers.rs" lines={INTEGERS} at="int" hl={[{at: 'int', a: 3, b: 5, c: G.mid}]} />
      <In at="line" x={LX} y={LY - 70} from="fade"><T s={30} w={800} mono c={G.light}>Int</T></In>
      <div style={{position: 'absolute', left: LX, top: LY, opacity: p}}>
        <Fx w={LW} h={110} effects={p > 0.01 ? [linearProgressiveBlur({start: [0.45, 0.5], end: [1, 0.5], startBlur: 0, endBlur: 16 * p})] : []}>{line}</Fx>
      </div>
      <In at="line" d={14} x={LX} y={LY + 120} from="fade"><T s={24} w={600} c={G.mid}>no last number: no overflow</T></In>
      {/* a u32 for contrast: a line that hits a wall */}
      <In at="line" d={24} x={LX} y={LY + 180} from="fade">
        <div style={{position: 'relative', width: LW, height: 60}}>
          <div style={{position: 'absolute', left: 0, top: 20, width: 560, height: 4, background: C.dim}} />
          <div style={{position: 'absolute', left: 560, top: 0, width: 8, height: 44, background: C.red}} />
          <div style={{position: 'absolute', left: 584, top: 6, fontFamily: MONO, fontSize: 22, color: C.red, whiteSpace: 'nowrap'}}>u32 stops at 4,294,967,295</div>
        </div>
      </In>
      <Src x={LX} y={600} w={920} s={21} title="tests/should_succeed/ghost/loop_in_ghost.rs" lines={LOOP} at="loop" hl={[{at: 'loop', a: 4, b: 5, c: G.mid}]} />
      <In at="loop" d={12} x={100} y={640} w={720} from="up"><T s={28} w={700} c={G.light}>a ghost loop must end: it carries a variant</T></In>
    </>
  );
};

// ---------------------------------------------------------------- 10-1 · both floors
const RECAP = [
  {at: 'recap', t: 'ghost!: real Rust, checked by the compiler, never run'},
  {at: 'recap', d: 30, t: 'terminate · call only ghost functions · read only copies · write only ghost data'},
  {at: 'ghost', t: 'Ghost<T>: lives in the ghost heap; ordinary code can pass it, never open it'},
  {at: 'ghost', d: 30, t: 'ghost data: Seq, FMap, FSet, Int'},
];
export const S0501: React.FC = () => {
  const S = useS();
  const fade = S.lin('close', 40, 20);
  return (
    <>
      <MistFloor x={160} y={140} w={1600} h={300} o={(1 - fade) * S.lin('recap', 16)} thick={0.5 + fade}>
        <In at="ghost" x={700} y={90} from="fade"><GhostBox w={200} h={110} label="g" sub="Ghost<T>" s={42} /></In>
      </MistFloor>
      <div style={{position: 'absolute', left: 160, top: 880, width: 1600}}><Ground x={0} y={0} w={1600} label="the program: unchanged" /></div>
      {RECAP.map((r, i) => (
        <In key={i} at={r.at} d={r.d || 0} x={200} y={500 + i * 82} w={1560} from="left" out="close">
          <T s={30} w={700} c={i === 2 ? G.light : C.text}>{r.t}</T>
        </In>
      ))}
      <In at="close" d={60} x={460} y={420} w={1000} from="pop">
        <div style={{padding: '34px 50px', borderRadius: 26, background: rgba(C.bg, 0.94), border: `3px solid ${rgba(G.light, 0.8)}`, textAlign: 'center'}}>
          <T s={88} w={800} center c={G.light}>The Ghost Heap</T>
          <T s={34} w={600} center c={G.mid} style={{marginTop: 10}}>Verifying Rust with Creusot</T>
        </div>
      </In>
    </>
  );
};
