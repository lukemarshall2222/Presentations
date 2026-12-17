// Scenes for section 10: The verus_only switch
import React from 'react';
import {evolvePath} from '@remotion/paths';
import {chromaticAberration} from '@remotion/effects/chromatic-aberration';
import {C, M, In, H, Ring, rgba, useS} from '../kit';
import {CodeCard} from '../verus';
import {Fx, Illus} from '../fx';
import {CornerMap, TBox, Typed, RLine, Lbl, Band, lerp, clamp01, mix, lineY, colX, txt, mono} from '../motifs';

const STAGE = 9;

// ---------------------------------------------------------------- F30 What erasure leaves behind
/** S10-1: a harbour (illustration): exec items as boats, ghost_fn as a lilac buoy moored to test_mod's
    boat by the use line; a crane stows the buoy on the quay at erasure; the rope hangs slack; with
    cfg(verus_only) the rope is tagged and stowed too, and the boats sail. */
export const F30: React.FC = () => {
  const S = useS();
  const s = 24, CX = 100, CY = 236;
  const lines = [
    {t: 'pub mod ghost_mod {'},
    {t: '    use vstd::prelude::*;'},
    {t: '    pub closed spec fn ghost_fn() -> bool { true }', m: 's', dim: '14.8s'},
    {t: '}'},
    {t: ''},
    {t: 'pub mod test_mod {'},
    {t: '    #[cfg(verus_only)]', at: '22.8s', c: C.violet},
    {t: '    use crate::ghost_mod::ghost_fn;', dim: '30.2s'},
    {t: ''},
    {t: '    pub fn exec_fn() -> u64 {', m: 'e'},
    {t: '        1', m: 'e'},
    {t: '    }', m: 'e'},
    {t: '}'},
  ];
  // harbour geometry
  const HX = 940, HW = 880, QY = 290, WY = 360, WB = 600;
  const bob = S.on('9.3s') ? Math.sin(clamp01(S.lin('9.3s', 20)) * Math.PI * 2) * 8 : 0;
  const haul = S.ease('14.8s', 40);
  const B0 = {x: 1420, y: 500}, BQ = {x: 1460, y: QY + 20};
  const lift = Math.sin(haul * Math.PI) * 60;
  const bx = lerp(B0.x, BQ.x, haul), by = lerp(B0.y + bob, BQ.y, haul) - lift;
  const sail = S.ease('34.1s', 26);
  const boatA = {x: 1080 + sail * 120, y: 470}, boatB = {x: 1440 + sail * 40, y: 550};
  const stowRope = S.ease('30.2s', 30);
  const slack = S.ease('17.4s', 20);
  const ropeFrom = {x: boatA.x + 90, y: boatA.y - 6};
  const ropeTo = haul < 1 ? {x: bx, y: by - 10} : {x: lerp(bx - 60, B0.x - 40, slack), y: lerp(by, WB - 30, slack)};
  const ropeD = `M${ropeFrom.x},${ropeFrom.y} Q${(ropeFrom.x + ropeTo.x) / 2},${Math.max(ropeFrom.y, ropeTo.y) + 40 + slack * 30} ${ropeTo.x},${ropeTo.y}`;
  const tag = S.ease('22.8s', 14);
  const boat = (x: number, y: number, t: string) => (
    <g>
      <path d={`M${x - 100},${y - 10} H${x + 100} L${x + 74},${y + 26} H${x - 74} Z`} fill={rgba(M.ex, 0.3)} stroke={M.ex} strokeWidth={3} />
      <text x={x} y={y - 22} textAnchor="middle" fill={C.text} fontFamily="JetBrains Mono" fontSize={24} fontWeight={700}>{t}</text>
    </g>
  );
  return (
    <>
      <H color={C.violet}>What erasure leaves behind</H>
      <CornerMap stage={STAGE} />
      <CodeCard x={CX} y={CY} w={790} s={s} gut lines={lines} />
      {/* harbour */}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        <rect x={HX} y={QY} width={HW} height={WY - QY} fill="#3a3f4a" />
        <text x={HX + 16} y={QY + 44} fill={C.dim} fontFamily="Inter, sans-serif" fontSize={24} fontWeight={700}>quay</text>
        <rect x={HX} y={WY} width={HW} height={WB - WY} fill={rgba(M.ex, 0.08)} />
        {[0, 1, 2, 3].map(i => <path key={i} d={`M${HX + 30 + i * 200},${WY + 200} q20,-10 40,0 t40,0`} fill="none" stroke={rgba(M.ex, 0.35)} strokeWidth={2} />)}
        {/* the crane */}
        {S.on('14.6s') && !S.on('14.8s', 50) ? (
          <g opacity={Math.min(S.lin('14.6s', 6), 1 - S.lin('14.8s', 8, 42))}>
            <line x1={1560} y1={QY + 10} x2={1560} y2={QY - 50} stroke={C.slate} strokeWidth={8} />
            <line x1={1560} y1={QY - 50} x2={bx} y2={QY - 50} stroke={C.slate} strokeWidth={6} />
            <line x1={bx} y1={QY - 50} x2={bx} y2={by - 24} stroke={C.slate} strokeWidth={2.5} />
          </g>
        ) : null}
        {/* the rope, tied to the buoy until stowed */}
        {S.on('4.0s') && stowRope < 1 ? (
          <g opacity={1 - stowRope}>
            <path d={ropeD} fill="none" stroke={tag > 0 ? C.violet : '#c9b48a'} strokeWidth={3.5} />
            {tag > 0 ? <rect x={(ropeFrom.x + ropeTo.x) / 2 - 14} y={Math.max(ropeFrom.y, ropeTo.y) + 2 + slack * 15} width={28} height={18} rx={3} fill={C.violet} opacity={tag} /> : null}
          </g>
        ) : null}
        {stowRope > 0 ? <g opacity={stowRope}><circle cx={BQ.x - 80} cy={QY + 30} r={18} fill="none" stroke={C.violet} strokeWidth={4} /><circle cx={BQ.x - 80} cy={QY + 30} r={10} fill="none" stroke={C.violet} strokeWidth={3} /></g> : null}
        {/* the buoy */}
        <g opacity={S.lin('2.8s', 12)}>
          <path d={`M${bx - 22},${by + 18} L${bx},${by - 26} L${bx + 22},${by + 18} Z`} fill={rgba(C.violet, 0.6)} stroke={C.violet} strokeWidth={3} />
          <circle cx={bx} cy={by - 30} r={7} fill={C.violet} />
        </g>
        {slack > 0 && haul >= 1 ? <circle cx={ropeTo.x} cy={ropeTo.y + 6} r={10 + slack * 12} fill="none" stroke={rgba(M.ex, 0.5)} strokeWidth={2} opacity={1 - stowRope} /> : null}
        <g opacity={(1 - sail * 0.75) * S.lin('0.6s', 12)}>
          {boat(boatA.x, boatA.y, 'test_mod')}
          {boat(boatB.x + 220, boatB.y, 'exec_fn')}
        </g>
      </svg>
      <In at="2.8s" x={bx + 32} y={by - 20} w={200}><span style={mono(24, C.violet, 700)}>ghost_fn</span></In>
      <Illus x={HX + HW - 180} y={QY + 14} t="illustration" at="0.6s" d={10} />
      {/* terminals */}
      <TBox x={HX} y={640} w={HW} h={146} at="10.6s" out="s2">
        <Typed x={18} y={10} t="cargo verus verify" at="10.6s" cmd s={22} rate={0.3} />
        <Typed x={18} y={42} t="    Checking my_project v0.1.0" at="11.8s" s={22} />
        <RLine x={18} y={74} v={2} e={0} at="12.5s" s={22} />
      </TBox>
      <TBox x={HX} y={640} w={HW} h={146} at="s2" out="s3">
        <Typed x={18} y={10} t="cargo build" at="s2" cmd s={22} rate={0.3} />
        <Typed x={18} y={42} t="error[E0432]: unresolved import `crate::ghost_mod::ghost_fn`" at="18.6s" s={22} c={C.red} w={600} />
        <Typed x={18} y={74} t="   |   no `ghost_fn` in `ghost_mod`" at="18.9s" s={22} />
      </TBox>
      <TBox x={HX} y={640} w={HW} h={112} at="33.0s">
        <Typed x={18} y={10} t="cargo build" at="33.0s" cmd s={22} rate={0.3} />
        <Typed x={18} y={44} t="    Finished `dev` profile …" at="34.1s" s={22} c={C.green} w={600} />
      </TBox>
      <In at="24.2s" out="33.0s" x={HX} y={660} w={HW}>
        <div style={txt(28, 800, C.violet)}>verus_only: on while Verus runs,</div>
        <div style={{...txt(28, 800, C.text), marginTop: 6}}>off in a plain build</div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- F31 Your turn: what does cargo build print?
const F40 = ['fn f() -> (u: u32)', '    ensures u != 0,', '{', '    #[cfg(verus_only)]', '    { return 42; }', '    #[cfg(not(verus_only))]', '    { return 0; }', '}'];
const F40M = 'ese e e ';
const FMAIN = ['', 'fn main() {', '    let u = f();', '    assert(u != 0);', '    print_u32(u);', '}'];
/** S10-2 (pause 3): a gold bar walks the card; cargo verus build verifies; the question and the ring; the
    plain build prints f() = 0, and a red thread ties the 0 back to ensures u != 0. */
export const F31: React.FC = () => {
  const S = useS();
  const s = 26, CX = 100, CY = 236;
  const lines = [...F40.map((t, i) => ({t, m: F40M[i] === ' ' ? undefined : F40M[i]})), ...FMAIN.map(t => ({t, m: t.startsWith('    assert') ? 'p' : t ? 'e' : undefined}))];
  const T2 = {x: 800, y: 590};
  const zx = T2.x + 18 + 6 * 13.2 + 6, zy = T2.y + 34 + 74 + 14;
  const ex = colX(CX, s, 19, true) + 8, ey = lineY(CY, s, 2) + s * 0.7;
  const thread = `M${zx},${zy} C ${zx - 200},${zy - 40} ${ex + 260},${ey + 160} ${ex},${ey}`;
  const th = S.lin('25.5s', 24);
  return (
    <>
      <H color={C.amber}>Your turn: what does cargo build print?</H>
      <CornerMap stage={STAGE} />
      <CodeCard x={CX} y={CY} w={600} s={s} gut lines={lines}
        hl={[{at: '2.9s', a: 2, b: 2, until: '6.8s'}, {at: '6.8s', a: 4, b: 5, until: '9.4s'}, {at: '9.4s', a: 6, b: 7, until: '13.9s'}]} />
      <TBox x={800} y={236} w={700} h={112} at="13.4s">
        <Typed x={18} y={10} t="cargo verus build" at="13.4s" cmd s={22} rate={0.3} />
        <RLine x={18} y={44} v={2} e={0} at="14.4s" s={22} />
      </TBox>
      <In at="s1" x={800} y={400} w={1000}>
        <div style={txt(34, 800, C.text)}>Verus proved <span style={mono(32, C.violet, 700)}>u != 0</span>.</div>
        <div style={{...txt(34, 800, C.amber), marginTop: 8}}>Built with plain cargo build,</div>
        <div style={{...txt(34, 800, C.amber), marginTop: 4}}>what does this print?</div>
      </In>
      <Ring x={1760} y={160} />
      <TBox x={T2.x} y={T2.y} w={700} h={146} at="s2">
        <Typed x={18} y={10} t="cargo build" at="s2" cmd s={22} rate={0.2} />
        <Typed x={18} y={42} t="./target/debug/my_project" at="24.2s" cmd s={22} rate={0.15} />
        <Typed x={18} y={74} t="f() = 0" at="24.6s" s={24} c={C.red} w={800} />
      </TBox>
      {th > 0 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
          {(() => { const ev = evolvePath(th, thread); return <path d={thread} fill="none" stroke={C.red} strokeWidth={3.5} strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} />; })()}
          <circle cx={zx} cy={zy} r={6} fill={C.red} />
          {th >= 1 ? <circle cx={ex} cy={ey} r={6} fill={C.red} /> : null}
        </svg>
      ) : null}
      <In at="27.8s" x={800} y={770} w={760}><span style={txt(30, 800, C.red)}>Verus proved u != 0, and the program prints 0.</span></In>
    </>
  );
};

// ---------------------------------------------------------------- F32 Two programs in one function
/** S10-3: chromatic-aberration splits the f card into two colour images that drift apart and settle as two
    clean cards: what Verus checked, what cargo build compiled; the two runs; the wall through a function. */
export const F32: React.FC = () => {
  const S = useS();
  const s = 26, CY = 300, CW = 640;
  const LX = 140, RX = 1000, MX = 570;
  const split = S.ease('2.1s', 90);
  const caOn = S.on('2.1s') && !S.on('2.1s', 92);
  const amt = Math.sin(clamp01(S.lin('2.1s', 90)) * Math.PI) * 26;
  const lx = lerp(MX, LX, split), rx = lerp(MX, RX, split);
  const card = (x: number, side: 0 | 1) => (
    <CodeCard x={x} y={CY} w={CW} s={s} gut
      border={side === 0 ? mix(split, C.line, C.green) : mix(split, C.line, C.red)}
      lines={F40.map((t, i) => ({t, m: F40M[i] === ' ' ? undefined : F40M[i], dim: side === 0 ? (i === 5 || i === 6 ? '4.6s' : undefined) : (i === 3 || i === 4 ? '10.0s' : undefined)}))} />
  );
  const both = (
    <>
      {card(lx, 0)}
      {split > 0 ? card(rx, 1) : null}
    </>
  );
  const wall = S.lin('20.3s', 30);
  const wallD = 'M890,236 L906,300 L878,380 L904,460 L876,540 L902,620 L880,700 L896,800';
  return (
    <>
      <H color={C.violet}>Two programs in one function</H>
      <CornerMap stage={10} addAt="20.3s" />
      {caOn ? (
        <Fx x={0} y={0} w={1920} h={760} effects={[chromaticAberration({amount: amt, angle: 0})]}>{both}</Fx>
      ) : both}
      <In at="4.6s" x={LX} y={CY - 56} w={760}><span style={txt(28, 800, C.green)}>what Verus checked </span><span style={mono(24, C.dim, 600)}>· verus_only on</span></In>
      <In at="10.0s" x={RX} y={CY - 56} w={800}><span style={txt(28, 800, C.red)}>what cargo build compiled </span><span style={mono(24, C.dim, 600)}>· verus_only off</span></In>
      <In at="4.6s" d={6} x={LX + 2 + 1.1 * s + 20 * s * 0.6} y={lineY(CY, s, 5)} w={240}><span style={txt(26, 800, C.green)}>returns 42</span></In>
      <In at="10.0s" d={6} x={RX + 2 + 1.1 * s + 20 * s * 0.6} y={lineY(CY, s, 7)} w={240}><span style={txt(26, 800, C.red)}>returns 0</span></In>
      <TBox x={LX - 20} y={680} w={680} h={112} at="13.1s">
        <Typed x={18} y={10} t="cargo verus build && ./target/debug/my_project" at="13.1s" cmd s={20} rate={0.08} />
        <Typed x={18} y={44} t="f() = 42" at="15.2s" s={24} c={C.green} w={800} />
      </TBox>
      <TBox x={RX - 20} y={680} w={680} h={112} at="16.3s">
        <Typed x={18} y={10} t="cargo build && ./target/debug/my_project" at="16.3s" cmd s={20} rate={0.08} />
        <Typed x={18} y={44} t="f() = 0" at="17.9s" s={24} c={C.red} w={800} />
      </TBox>
      {wall > 0 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
          {(() => { const ev = evolvePath(wall, wallD); return <path d={wallD} fill="none" stroke={C.green} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} />; })()}
        </svg>
      ) : null}
      <Band at="s2" y={850} w={1440} s={28} c={C.gold}>verus_only lets the code Verus checks differ from the code that ships. Use it on use lines and attributes. Never on code.</Band>
    </>
  );
};
