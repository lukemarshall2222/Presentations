// Chapter 2, in and out: 3-1 (the airlocks), 3-2 (pause: add), 4-1 (break it, then fix it).
import React from 'react';
import {exposure} from '@remotion/effects/exposure';
import {roughenEdges} from '@remotion/effects/roughen-edges';
import {C, FONT, MONO, rgba, useS, In, T, Ring} from '../kit';
import {Fx} from '../fx';
import {Src, Title, Cap, Note, bell} from '../pat';
import {TenBar, RoomShell, Airlock, Token, Verdict, NZ_TYPE, NZ_NEW, NZ_ADD, HOLDS, mix, clamp01} from '../tbc';

// ---------------------------------------------------------------- 3-1 · in through one airlock, out the other
export const S0201: React.FC = () => {
  const S = useS();
  const RX = 160, RY = 300, RW = 1600, RH = 300;
  const enter = S.ease('enter', 30);
  const inLit = S.lin('enter', 12);
  const outLit = S.lin('exit', 14);
  const flash = S.on('exit') ? bell(S.lin('exit', 34)) : 0;
  const res = S.ease('exit', 24);
  return (
    <>
      <Title at="room">In through one airlock, out the other</Title>
      <In at="room" x={0} y={0} from="fade">
        <RoomShell x={RX} y={RY} w={RW} h={RH} name="pub fn add(self, rhs: Self) -> Self" inLit={inLit} outLit={outLit} />
      </In>
      {/* the exit airlock again, drawn on top, so exposure can light it as the check runs */}
      {flash > 0.01 ? (
        <Fx x={RX + RW - 110} y={RY + RH / 2 - 70 - 50} w={130} h={250} effects={[exposure({stops: 2.6 * flash})]}>
          <Airlock x={20} y={50} lit={outLit} c={C.green} label="" side="out" solid />
        </Fx>
      ) : null}
      {/* arguments come in */}
      {S.on('enter') ? (
        <>
          <Token x={mix(-60, RX + 140, enter)} y={RY + 40} t="self" sub={S.on('enter', 26) ? 'assumed > 0' : undefined} />
          <Token x={mix(-60, RX + 140, enter)} y={RY + 170} t="rhs" sub={S.on('enter', 26) ? 'assumed > 0' : undefined} />
        </>
      ) : null}
      <In at="inside" x={RX + 420} y={RY + 100} w={760} from="fade">
        <div style={{textAlign: 'center'}}>
          <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>Self(self.0 + rhs.0)</div>
          <T s={24} w={600} c={C.dim} center style={{marginTop: 10}}>inside the room: nothing checked</T>
        </div>
      </In>
      {S.on('exit') ? <Token x={mix(RX + 760, RX + 1180, res)} y={RY + 220} t="result" sub={S.on('exit', 30) ? 'proved > 0' : undefined} c={C.green} /> : null}
      {/* the constructor: only an exit airlock */}
      <In at="new" x={0} y={0} from="up">
        <RoomShell x={RX} y={720} w={860} h={180} name="pub fn new(n: u32) -> Self" outLit={S.lin('new', 12, 30)} noEntry />
      </In>
      <Src x={1100} y={700} w={660} s={24} title="non_zero.rs" lines={NZ_NEW} at="new" d={10} hl={[{at: 'new', a: 1, b: 1, c: C.gold}]} />
      <Note x={1100} y={916} at="new" d={20}>tests/should_succeed/type_invariants/non_zero.rs</Note>
    </>
  );
};

// ---------------------------------------------------------------- 3-2 · pause: add
export const S0202: React.FC = () => {
  const S = useS();
  return (
    <>
      <Title at="code">One to try</Title>
      <Src x={100} y={200} w={760} s={26} title="tests/should_succeed/type_invariants/non_zero.rs" lines={NZ_TYPE} at="code" />
      <Src x={100} y={590} w={900} s={26} title="non_zero.rs · add" lines={NZ_ADD} at="code" d={8} hl={[{at: 'q', a: 1, b: 1, c: C.gold}]} />
      <In at="q" x={1080} y={220} w={760} from="fade"><T s={34} w={700}>Can <span style={{fontFamily: MONO, color: C.text}}>add</span> prove its result is non-zero?</T></In>
      <Ring x={1460} y={460} />
      <In at="ans" x={1080} y={340} w={760} from="left">
        <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
          <T s={22} w={700} c={C.dim}>assumed at the entry airlock</T>
          <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.green}}>self.0@ &gt; 0</div>
          <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.green}}>rhs.0@ &gt; 0</div>
        </div>
      </In>
      <In at="ans" d={24} x={1080} y={540} w={760} from="left">
        <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
          <T s={22} w={700} c={C.dim}>from the requires: no overflow</T>
          <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.gold}}>self.0@ + rhs.0@ &lt;= u32::MAX@</div>
        </div>
      </In>
      <In at="ans" d={50} x={1080} y={690} w={760} from="pop">
        <Verdict ok text="result.0@ > 0: proved at the exit" s={28} />
      </In>
    </>
  );
};

// ---------------------------------------------------------------- 4-1 · break it, then fix it
export const S0203: React.FC = () => {
  const S = useS();
  const RX = 100, RY = 600, RW = 1720, RH = 300;
  // a: 3 → 5 on "break"; b: 7 → 5 on "fix"
  const a = mix(3, 5, S.ease('break', 18, 4));
  const b = mix(7, 5, S.ease('fix', 18, 4));
  const rough = clamp01(S.lin('break', 12, 10)) * (1 - S.lin('fix', 10, 14));
  return (
    <>
      <Title at="code">Break it, then fix it</Title>
      <Src x={100} y={190} w={1260} s={22} title="creusot-std/src/invariant.rs · doc example" lines={HOLDS} at="code"
        hl={[{at: 'enter', a: 4, b: 4, c: C.green, until: 'break'}, {at: 'break', a: 5, b: 5, c: C.red, until: 'fix'}, {at: 'fix', a: 6, b: 6, c: C.green, until: 'leave'}, {at: 'leave', a: 7, b: 7, c: C.green}]} />
      <In at="enter" x={0} y={0} from="fade">
        <RoomShell x={RX} y={RY} w={RW} h={RH} name="fn invariant_holds" inLit={S.lin('enter', 12)} outLit={S.lin('leave', 12)} />
      </In>
      {S.on('enter') ? (
        <Fx x={560} y={640} w={880} h={210} effects={rough > 0.01 ? [roughenEdges({amount: rough, border: 22, scale: 0.08, seed: 231})] : []}>
          <TenBar x={60} y={70} a={a} b={b} unit={56} label="x" />
        </Fx>
      ) : null}
      <In at="break" d={20} x={1450} y={RY + 60} w={260} from="fade" out="fix"><T s={26} w={800} c={C.red}>sum 12: invalid, for now</T></In>
      <In at="fix" d={20} x={1450} y={RY + 60} w={260} from="fade"><T s={26} w={800} c={C.green}>sum 10 again</T></In>
      <Cap at="leave" d={16} y={930} s={30}>a promise about what leaves, not about everything in between</Cap>
    </>
  );
};
