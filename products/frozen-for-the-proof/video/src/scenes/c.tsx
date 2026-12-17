// What a snapshot can't do: slides 5-1, 6-1.
import React from 'react';
import {chromaticAberration} from '@remotion/effects/chromatic-aberration';
import {whiteNoise} from '@remotion/effects/white-noise';
import {C, MONO, FONT, rgba, useS, In, T, Ring, Svg, Arrow} from '../kit';
import {Fx} from '../fx';
import {Src, Head, Cap} from '../base';
import {Drop, DropBody, Tile, TileRow, START, PRINT_EX, DEREF_IMPL, INNER_BORROW, DROP_RADIUS, AMBER} from '../motifs';

// ---------------------------------------------------------------- 5-1 · code can't open it (chromaticAberration)
const QX = 1000, QY = 210, QW = 440, QH = 200;
export const S0401: React.FC = () => {
  const S = useS();
  const split = S.ease('a', 18, 10);
  const body = (
    <DropBody w={QW} h={QH}>
      <TileRow vs={START.map(String)} s={64} gap={14} amber />
    </DropBody>
  );
  return (
    <>
      <Head at="q">Not for program code</Head>
      <Src x={100} y={220} w={800} s={30} title="for example" lines={PRINT_EX} at="q" hl={[{at: 'a', a: 1, b: 1, c: C.red}]} />
      <div style={{position: 'absolute', left: QX - 30, top: QY - 30, opacity: S.lin('q', 14, 10)}}>
        {split > 0.01 ? (
          <Fx w={QW + 60} h={QH + 60} effects={[chromaticAberration({amount: 14 * split, angle: 0})]}>
            <div style={{position: 'absolute', left: 30, top: 30}}>{body}</div>
          </Fx>
        ) : <div style={{position: 'relative', left: 30, top: 30}}>{body}</div>}
      </div>
      <In at="q" d={14} x={QX} y={QY + QH + 14} w={QW} from="fade"><T s={24} w={700} c={C.gold} mono center>original</T></In>
      <Ring x={1660} y={320} />
      <Svg><Arrow x1={905} y1={300} x2={QX - 12} y2={300} at="a" color={C.red} dash /></Svg>
      <In at="a" d={20} x={100} y={480} w={560} from="up">
        <div style={{padding: '20px 26px', borderRadius: 14, border: `2.5px solid ${C.red}`, background: rgba(C.red, 0.08)}}>
          <T s={26} w={800} c={C.red}>normal build</T>
          <T s={26} w={600} c={C.text} style={{marginTop: 8}}>no <span style={{fontFamily: MONO}}>Deref</span> at all: <span style={{fontFamily: MONO}}>*original</span> doesn't compile</T>
        </div>
      </In>
      <In at="creusot" x={100} y={690} w={560} from="up">
        <div style={{padding: '20px 26px', borderRadius: 14, border: `2.5px solid ${C.red}`, background: rgba(C.red, 0.08)}}>
          <T s={26} w={800} c={C.red}>under Creusot</T>
          <T s={26} w={600} c={C.text} style={{marginTop: 8}}>precondition <span style={{fontFamily: MONO}}>false</span>: no caller can meet it</T>
        </div>
      </In>
      <Src x={720} y={480} w={1100} s={22} title="creusot-std/src/snapshot.rs" lines={DEREF_IMPL} at="creusot" hl={[{at: 'creusot', a: 5, b: 5, c: C.red}]} />
      <Cap at="free" y={930} s={30} c={C.gold}>nothing in the running program depends on a snapshot: that's why it's free</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 6-1 · the future won't set (whiteNoise)
const FX = 760, FW = 400, FH = 190;
export const S0402: React.FC = () => {
  const S = useS();
  const noise = S.lin('q', 16, 8);
  // the ^x drop never hardens: it flickers at half set
  const flick = 0.35 + 0.08 * Math.sin(S.f / 3);
  return (
    <>
      <Head at="q">No looking ahead</Head>
      <In at="q" x={100} y={270} from="left"><T s={46} w={800} mono c={C.violet}>snapshot!(^x)</T></In>
      {/* a drop that tries to set around a future value: only static inside */}
      {S.on('q', 8) ? (
        <div style={{position: 'absolute', left: FX, top: 210, opacity: noise}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: FW, height: FH, clipPath: 'ellipse(49% 49% at 50% 50%)'}}>
            <Fx w={FW} h={FH} effects={noise > 0.01 ? [whiteNoise({amount: 0.85, seed: Math.floor(S.f / 2)})] : []}>
              <DropBody w={FW} h={FH} set={flick} gloss={false} />
            </Fx>
          </div>
          <div style={{position: 'absolute', left: 0, top: 0, width: FW, height: FH, borderRadius: DROP_RADIUS, border: `3px dashed ${rgba(AMBER, 0.8)}`, boxSizing: 'border-box'}} />
        </div>
      ) : null}
      <Ring x={1600} y={330} />
      <In at="a" x={FX} y={410} w={FW} from="fade"><T s={28} w={800} c={C.red} center>not known yet</T></In>
      <In at="a" d={12} x={1220} y={250} w={600} from="fade"><T s={26} w={600} c={C.dim}>a snapshot captures what's known now; the final value waits for the borrow to end</T></In>
      {/* the borrow itself sets cleanly */}
      <In at="borrow" x={100} y={570} from="left"><T s={46} w={800} mono c={C.violet}>snapshot!(x)</T></In>
      {S.on('borrow') ? (
        <Drop x={FX} y={510} w={FW} h={FH} set={S.ease('borrow', 24, 6)} o={S.lin('borrow', 10)}>
          <Tile v="x" s={80} amber />
        </Drop>
      ) : null}
      <In at="borrow" d={30} x={1220} y={560} w={600} from="right">
        <T s={24} w={700} c={C.dim}>later, in a contract or assertion</T>
        <div style={{marginTop: 8, display: 'inline-block', padding: '10px 20px', borderRadius: 12, border: `2.5px solid ${C.violet}`, background: rgba(C.violet, 0.12), fontFamily: MONO, fontSize: 36, fontWeight: 800, color: C.text}}>^*s</div>
        <T s={20} w={600} c={C.dim} style={{marginTop: 6}}>for example</T>
      </In>
      <Src x={100} y={750} w={1080} s={19} title="tests/should_succeed/bug/final_borrows.rs" lines={INNER_BORROW} at="test" hl={[{at: 'test', a: 3, b: 3, c: C.gold}]} />
    </>
  );
};
