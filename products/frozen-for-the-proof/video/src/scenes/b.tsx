// Remembering and reading: slides 3-1, 3-2, 4-1.
import React from 'react';
import {shine} from '@remotion/effects/shine';
import {C, MONO, rgba, useS, In, T, Ring, Svg, Arrow} from '../kit';
import {Fx} from '../fx';
import {Src, Head, Cap, Mark, clamp01} from '../base';
import {Drop, DropBody, Tile, TileRow, Note, START, slotOf, NSWAPS, SORT_LOOP, SORT_CONTRACT, OLD_EX, VEC_PUSH} from '../motifs';

// ---------------------------------------------------------------- 3-1 · now against then
const RX = 1230, RW = 560, RY = 210, RH = 230;      // the drop
const LS = 80, LG = 30, LY = 640;                    // live array tiles
export const S0201: React.FC = () => {
  const S = useS();
  const span = Math.max(60, S.at('end', -10) - S.at('threads', 10));
  const t = clamp01((S.f - S.at('threads', 10)) / span) * NSWAPS;
  const rowW = 4 * LS + 3 * LG;
  const dX0 = RX + (RW - rowW) / 2, dY = RY + (RH - LS) / 2;
  const lX0 = RX + (RW - rowW) / 2;
  const thr = S.lin('threads', 14);
  return (
    <>
      <Head at="loop">Remembering the start</Head>
      <Src x={100} y={200} w={1060} s={21} title="examples/insertion_sort.rs · excerpt" lines={SORT_LOOP} at="loop"
        hl={[{at: 'loop', a: 1, b: 1, c: C.gold, until: 'threads'}, {at: 'threads', a: 5, b: 5, c: C.violet}]} />
      <Src x={100} y={700} w={1060} s={22} title="its contract" lines={SORT_CONTRACT.slice(0, 2)} at="end" hl={[{at: 'end', a: 1, b: 1, c: C.gold}]} />
      <In at="loop" d={10} x={RX} y={RY - 46} w={RW} from="fade"><T s={26} w={700} c={C.gold} mono center>original</T></In>
      <Drop x={RX} y={RY} w={RW} h={RH} o={S.lin('loop', 14, 10)}>
        <TileRow vs={START.map(String)} s={LS} gap={LG} amber />
      </Drop>
      <In at="loop" d={20} x={lX0} y={LY + LS + 62} from="fade"><T s={24} w={700} c={C.dim} mono>array, now</T></In>
      {S.on('loop', 16) ? START.map(v => {
        const p = slotOf(v, t);
        return <div key={v} style={{position: 'absolute', left: lX0 + p.slot * (LS + LG), top: LY - 52 * p.lift, opacity: S.lin('loop', 12, 16)}}><Tile v={String(v)} s={LS} /></div>;
      }) : null}
      {/* one thread per element, from the drop to wherever that element is now */}
      {thr > 0 ? (
        <Svg style={{opacity: thr}}>
          {START.map((v, i) => {
            const p = slotOf(v, t);
            const x1 = dX0 + i * (LS + LG) + LS / 2;
            const dx = (x1 - (RX + RW / 2)) / (RW / 2);
            const y1 = RY + RH / 2 + (RH / 2) * Math.sqrt(Math.max(0, 1 - dx * dx)) - 6;
            const x2 = lX0 + p.slot * (LS + LG) + LS / 2, y2 = LY - 52 * p.lift - 4;
            return <path key={v} d={`M${x1},${y1} C${x1},${(y1 + y2) / 2} ${x2},${(y1 + y2) / 2} ${x2},${y2}`} fill="none" stroke={rgba(C.gold, 0.85)} strokeWidth={3} />;
          })}
        </Svg>
      ) : null}
      <In at="threads" d={30} x={RX} y={LY + LS + 104} w={RW} from="fade"><T s={26} w={700} c={C.violet} center>each element there exactly once: a permutation</T></In>
      <Svg><Arrow x1={1162} y1={758} x2={RX + 110} y2={RY + RH + 6} at="end" d={14} color={C.gold} bend={-70} /></Svg>
      <Cap at="end" d={30} y={930} s={30} c={C.text}>the contract's <span style={{fontFamily: MONO, color: C.violet}}>array@</span> is the value in the drop</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 3-2 · pause
export const S0202: React.FC = () => {
  const S = useS();
  const grow = S.ease('push', 20, 10);
  return (
    <>
      <Head at="q">One to try</Head>
      <Src x={100} y={220} w={860} s={28} title="for example" lines={OLD_EX} at="q" hl={[{at: 'a', a: 1, b: 1, c: C.gold, until: 'push'}, {at: 'push', a: 2, b: 2, c: C.gold}]} />
      <Ring x={1500} y={330} />
      <Mark x={980} y={354} at="push" d={24} s={54} label="proved" />
      {S.on('a') ? (
        <>
          <Drop x={1060} y={560} w={420} h={170} set={S.ease('a', 20)} o={S.lin('a', 10)} label="old">
            <TileRow vs={['7', '3', '9']} s={70} gap={14} amber />
          </Drop>
          <div style={{position: 'absolute', left: 1080, top: 820, opacity: S.lin('a', 12, 8)}}>
            <div style={{display: 'flex', gap: 14}}>
              {['7', '3', '9'].map((v, i) => <Tile key={i} v={v} s={70} />)}
              {grow > 0 ? <div style={{opacity: grow, transform: `scale(${0.6 + 0.4 * grow})`}}><Tile v="1" s={70} c={C.green} /></div> : null}
            </div>
            <T s={22} w={700} c={C.dim} mono style={{marginTop: 8}}>v, now</T>
          </div>
        </>
      ) : null}
      <Src x={100} y={560} w={860} s={24} title="creusot-std/src/std/vec.rs" lines={VEC_PUSH} at="push" hl={[{at: 'push', a: 1, b: 1, c: C.green}]} />
    </>
  );
};

// ---------------------------------------------------------------- 4-1 · holding it to the light (shine)
const PX = 760, PY = 280, PW = 560, PH = 250;
export const S0301: React.FC = () => {
  const S = useS();
  const lift = S.ease('star', 20);
  const sweep = clamp01((S.f - S.at('star', 18)) / 42);
  const body = (
    <DropBody w={PW} h={PH}>
      <TileRow vs={START.map(String)} s={84} gap={18} amber />
    </DropBody>
  );
  return (
    <>
      <Head at="star">Reading a snapshot</Head>
      <div style={{position: 'absolute', left: PX - 40, top: PY - 40 - 26 * lift, transform: `rotate(${-4 * lift}deg)`}}>
        {sweep > 0 && sweep < 1 ? (
          <Fx w={PW + 80} h={PH + 80} effects={[shine({progress: sweep, angle: 25, coreSigma: 55, haloSigma: 170, coreIntensity: 0.75, haloIntensity: 0.45})]}>
            <div style={{position: 'absolute', left: 40, top: 40}}>{body}</div>
          </Fx>
        ) : <div style={{position: 'relative', left: 40, top: 40}}>{body}</div>}
      </div>
      <In at="star" d={6} x={160} y={330} from="left">
        <T s={56} w={800} mono c={C.violet}>*original</T>
        <T s={26} w={600} c={C.dim} style={{marginTop: 6}}>in a spec: the value inside</T>
      </In>
      <In at="at" x={160} y={620} from="left">
        <T s={56} w={800} mono c={C.violet}>original@</T>
        <T s={26} w={600} c={C.dim} style={{marginTop: 6}}>its view</T>
      </In>
      <In at="at" d={16} x={PX + 40} y={620} from="fade">
        <div style={{display: 'inline-block', padding: '14px 26px', borderRadius: 14, border: `2.5px solid ${C.violet}`, background: rgba(C.violet, 0.12), fontFamily: MONO, fontSize: 40, fontWeight: 800, color: C.text}}>Seq [5, 2, 4, 1]</div>
      </In>
      <Svg><Arrow x1={470} y1={660} x2={PX + 26} y2={660} at="at" d={10} color={C.violet} /></Svg>
      <In at="at" d={30} x={160} y={770} w={1600} from="fade"><T s={28} w={600} c={C.text}>no view for the snapshot itself: <span style={{fontFamily: MONO, color: C.violet}}>@</span> is a method call, and looks through it like a reference</T></In>
      <Cap at="same" y={900} s={32} c={C.gold}>to the provers, a snapshot is just its value, with a name</Cap>
    </>
  );
};
