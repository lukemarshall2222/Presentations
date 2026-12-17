// Cold open, title, ghost blocks, ghost functions: slides 1-1, 1-2, 2-1, 3-1.
import React from 'react';
import {duotone} from '@remotion/effects/duotone';
import {C, MONO, FONT, rgba, useS, In, T, Svg, Arrow} from '../kit';
import {Fx} from '../fx';
import {Src, Src0, Head, Cap, Mark, geo, panelH, mix} from '../base';
import {G, MistFloor, Ground, GhostBox, RealBox, Tag, ErrCard, EX1, EXPAND, ADD_ONE, NON_GHOST, NON_GHOST_ERR} from '../motifs';

// ---------------------------------------------------------------- 1-1 · a value that has to move
const FNX = [220, 800, 1380];
export const S0001: React.FC = () => {
  const S = useS();
  // the log travels f1 -> f2 -> f3, gaining a tick at each
  const seg = (i: number) => S.ease('move', 34, 12 + i * 48);
  const s1 = seg(0), s2 = seg(1);
  const lx = mix(mix(FNX[0], FNX[1], s1), FNX[2], s2) + 40;
  const ticks = !S.on('move', 4) ? 0 : 1 + (s1 > 0.6 ? 1 : 0) + (s2 > 0.6 ? 1 : 0);
  const names = ['step_a', 'step_b', 'step_c'];
  return (
    <>
      <Head at="log">A value that has to move</Head>
      {FNX.map((x, i) => (
        <In key={i} at="log" d={i * 6} x={x} y={300} w={320} h={120} from="up">
          <RealBox w={320} h={120} label={`${names[i]}()`} s={34} c={C.blue} />
        </In>
      ))}
      <In at="log" d={20} x={220} y={260} from="fade"><T s={22} w={700} c={C.dim}>for example</T></In>
      {S.on('log', 24) ? (
        <div style={{position: 'absolute', left: lx, top: 470, opacity: S.lin('log', 12, 24)}}>
          <RealBox w={240} h={120} label={'|'.repeat(ticks) || '·'} sub="log" s={44} c={C.gold} />
        </div>
      ) : null}
      <Svg>
        <Arrow x1={FNX[0] + 320} y1={360} x2={FNX[1] - 10} y2={360} at="move" d={12} color={C.gold} w={4} />
        <Arrow x1={FNX[1] + 320} y1={360} x2={FNX[2] - 10} y2={360} at="move" d={60} color={C.gold} w={4} />
      </Svg>
      <In at="move" d={8} x={FNX[0] + 380} y={318} from="fade"><T s={22} w={700} c={C.gold}>moved</T></In>
      <Cap at="move" d={110} y={640} s={32} c={C.text}>changes, is owned, is passed on: that needs Rust's rules</Cap>
      <In at="frozen" x={220} y={760} w={620} from="pop">
        <div style={{display: 'flex', alignItems: 'center', gap: 16, opacity: 1 - 0.55 * S.lin('frozen', 16, 14), filter: `grayscale(${S.lin('frozen', 16, 14)})`}}>
          <div style={{padding: '14px 22px', borderRadius: 999, border: `2.5px solid ${C.violet}`, background: rgba(C.violet, 0.12), fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.violet}}>snapshot</div>
          <svg width={70} height={40}><line x1={4} y1={20} x2={60} y2={20} stroke={C.dim} strokeWidth={4} /><line x1={24} y1={6} x2={44} y2={34} stroke={C.red} strokeWidth={5} /></svg>
        </div>
        <T s={24} w={600} c={C.dim} style={{marginTop: 12}}>frozen: can't be handed on like this</T>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- 1-2 · title
const STOPS = ['ghost blocks', 'the rules', 'Ghost<T>', 'ghost data'];
export const S0002: React.FC = () => {
  const S = useS();
  return (
    <>
      <MistFloor x={160} y={160} w={1600} h={440} o={S.lin('floors', 20)}>
        <In at="title" x={0} y={120} w={1600} from="up">
          <T s={104} w={800} center lh={1.05} c={G.light}>The Ghost Heap</T>
          <T s={40} w={600} center c={G.mid} style={{marginTop: 18}}>Ghost code in Creusot</T>
        </In>
      </MistFloor>
      <div style={{position: 'absolute', left: 160, top: 800, width: 1600, opacity: S.lin('floors', 20, 8)}}>
        <Ground x={0} y={0} w={1600} label="the program" />
      </div>
      {STOPS.map((t, i) => (
        <In key={i} at="stops" d={i * 8} x={260 + i * 380} y={700} from="up">
          <Tag c={i === 2 ? G.light : C.dim} s={26}>{t}</Tag>
        </In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- 2-1 · there, but behind if false (duotone)
const EXX = 100, EXY = 210, EXW = 820, EXS = 32;
export const S0101: React.FC = () => {
  const S = useS();
  const g = geo(EXS, true);
  const pale = S.lin('pale', 16);
  const lift = S.ease('pale', 22, 14);
  // the ghost block is lines 2-4 (1-based); clip the overlay to them
  const top = g.th + g.pt + 1 * g.lh, bottom = panelH(EXS, EX1.length, true) - (g.th + g.pt + 4 * g.lh);
  const ph = panelH(EXS, EX1.length, true);
  return (
    <>
      <Head at="code">A ghost block</Head>
      <Src x={EXX} y={EXY} w={EXW} s={EXS} title="a first ghost block" lines={EX1} at="code" />
      {pale > 0.01 ? (
        <div style={{position: 'absolute', left: EXX, top: EXY - 6 * lift, width: EXW, height: ph, opacity: pale, clipPath: `inset(${top}px 0 ${bottom}px 0 round 6px)`}}>
          <Fx w={EXW} h={ph} effects={[duotone({darkColor: '#263247', lightColor: G.mid, threshold: 0.32})]}>
            <Src x={0} y={0} w={EXW} s={EXS} title="a first ghost block" lines={EX1} at={0} from="fade" />
          </Fx>
        </div>
      ) : null}
      <In at="pale" d={10} x={EXX + EXW + 30} y={EXY + top + 20} from="left"><T s={26} w={700} c={G.light}>ghost: drawn pale</T></In>
      <Src x={EXX} y={560} w={1000} s={26} title="normal build · creusot-std-proc/src/dummy.rs" lines={EXPAND} at="expand" hl={[{at: 'expand', a: 1, b: 1, c: G.mid}]} />
      <In at="expand" d={16} x={1160} y={570} from="right">
        <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
          <Tag c={C.green}>type-checked ✓</Tag>
          <Tag c={C.green}>borrow-checked ✓</Tag>
          <Tag c={C.red}>never runs</Tag>
        </div>
      </In>
      <MistFloor x={1180} y={200} w={640} h={300} o={S.lin('up', 16)}>
        <In at="up" d={10} x={230} y={90} from="up"><GhostBox w={180} h={120} label="100" sub="g" s={44} /></In>
      </MistFloor>
      <Cap at="up" d={24} y={900} s={30} c={G.light}>the block's value comes back wrapped: a Ghost&lt;T&gt;</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 3-1 · ghost functions
export const S0102: React.FC = () => {
  const S = useS();
  const back = S.on('call', 40);
  return (
    <>
      <Head at="fn">Ghost functions</Head>
      <Src x={100} y={200} w={780} s={24} title="the add_one example" lines={ADD_ONE} at="fn" hl={[{at: 'fn', a: 1, b: 1, c: G.mid, until: 'call'}, {at: 'call', a: 8, b: 12, c: G.mid}]} />
      <MistFloor x={980} y={200} w={840} h={260}>
        <In at="call" x={60} y={100} from="fade"><Tag c={G.light} s={28}>add_one(&amp;mut *g)</Tag></In>
        <In at="call" d={4} x={560} y={70} from="fade"><GhostBox w={170} h={110} label={back ? '42' : '41'} sub="g" s={42} /></In>
      </MistFloor>
      <div style={{position: 'absolute', left: 980, top: 640, width: 840}}><Ground x={0} y={0} w={840} /></div>
      <In at="fn" d={8} x={1120} y={520} from="up">
        <div style={{position: 'relative'}}>
          <RealBox w={280} h={100} label="add_one" s={34} c={C.blue} />
          <div style={{position: 'absolute', left: 296, top: 30}}><Tag c={G.light} s={20}>#[check(ghost)]</Tag></div>
        </div>
      </In>
      <Svg>
        <Arrow x1={1130} y1={340} x2={1200} y2={510} at="call" d={8} color={G.light} w={4} dash />
        <Arrow x1={1400} y1={510} x2={1600} y2={390} at="call" d={34} color={C.green} w={4} dash />
      </Svg>
      <In at="call" d={38} x={1720} y={410} from="fade"><T s={22} w={700} c={C.green}>returns 42</T></In>
      {/* a function marked only to terminate */}
      <In at="bad" x={1500} y={700} from="up">
        <div style={{position: 'relative'}}>
          <RealBox w={300} h={100} label="terminating" s={30} c={C.slate} />
          <div style={{position: 'absolute', left: 0, top: -44}}><Tag c={C.dim} s={20}>#[check(terminates)]</Tag></div>
        </div>
      </In>
      <Svg><Arrow x1={1700} y1={460} x2={1690} y2={580} at="bad" d={10} color={C.red} w={4} dash head={false} /></Svg>
      <Mark x={1662} y={575} kind="bad" s={50} at="bad" d={22} />
      <In at="bad" d={14} x={100} y={730} w={1000} from="up"><ErrCard lines={NON_GHOST_ERR} s={20} /></In>
      <Src0 x={100} y={860} t="tests/should_fail/ghost/non_ghost.rs" at="bad" d={20} />
    </>
  );
};
