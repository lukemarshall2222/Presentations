// Lemmas, small conveniences, outro: slides 7-1, 8-1, 9-1.
import React from 'react';
import {C, MONO, FONT, rgba, useS, In, T} from '../kit';
import {Src, Head, Cap, Mark, ly} from '../base';
import {Drop, Tile, TileRow, START, LEMMA_CALL, LEMMA_DEF, CLONE_IMPL, NEW_FN, REASSIGN_EX} from '../motifs';

// ---------------------------------------------------------------- 7-1 · a lemma in amber
const CY = 540, CS = 22;
export const S0501: React.FC = () => {
  const S = useS();
  const slide = S.ease('assert', 26);
  const l2 = CY + ly(CS, 1), l3 = CY + ly(CS, 2);
  const chipX = 1310, chipY0 = l2 + 4, chipY1 = l3 + 70;
  return (
    <>
      <Head at="code">Calling a lemma</Head>
      <Src x={100} y={200} w={1100} s={CS} title="tests/should_succeed/filter_positive.rs · the lemma" lines={LEMMA_DEF} at="code" hl={[{at: 'assert', a: 4, b: 4, c: C.green}]} />
      <Src x={100} y={CY} w={1180} s={CS} title="tests/should_succeed/filter_positive.rs · in the second loop" lines={LEMMA_CALL} at="code"
        hl={[{at: 'lemma', a: 2, b: 2, c: C.gold, until: 'assert'}, {at: 'assert', a: 3, b: 3, c: C.green}]} />
      <In at="code" d={20} x={1310} y={250} w={520} from="fade"><T s={26} w={600} c={C.dim}>code can't call a logic function, but a snapshot can hold the call</T></In>
      {S.on('lemma') ? (
        <Drop x={1310} y={l2 - 40} w={340} h={110} set={S.ease('lemma', 22)} o={S.lin('lemma', 10)}>
          <span style={{fontFamily: MONO, fontSize: 26, fontWeight: 800, color: '#3a2208'}}>lemma(i@, t@)</span>
        </Drop>
      ) : null}
      {S.on('assert') ? (
        <div style={{position: 'absolute', left: chipX, top: chipY0 + (chipY1 - chipY0) * slide, opacity: S.lin('assert', 8)}}>
          <div style={{padding: '8px 16px', borderRadius: 10, border: `2.5px solid ${C.green}`, background: rgba(C.green, 0.12), fontFamily: MONO, fontSize: 20, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>num_of_pos(0,i,t) &lt; num_of_pos(0,i+1,t)</div>
        </div>
      ) : null}
      <Mark x={1290} y={l3 + 4} at="assert" d={26} s={44} />
      <Cap at="assert" d={30} y={900} s={30} c={C.gold}>a lemma, called where code can't, at no run-time cost</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 8-1 · small conveniences
const COLS = [100, 720, 1340];
export const S0502: React.FC = () => {
  const S = useS();
  const vs = ['3', '1', '4'];
  const dissolve = S.ease('reassign', 24, 20);
  const fresh = S.ease('reassign', 24, 34);
  return (
    <>
      <Head at="copy">Small conveniences</Head>
      {/* Copy */}
      <Src x={COLS[0]} y={220} w={560} s={19} title="creusot-std/src/snapshot.rs" lines={CLONE_IMPL} at="copy" hl={[{at: 'copy', a: 3, b: 3, c: C.green}]} />
      {S.on('copy', 10) ? <Drop x={COLS[0] + 10} y={460} w={250} h={120} set={S.ease('copy', 18, 10)} o={S.lin('copy', 10, 10)}><TileRow vs={vs} s={48} gap={10} amber /></Drop> : null}
      {S.on('copy', 30) ? <Drop x={COLS[0] + 300} y={460} w={250} h={120} set={S.ease('copy', 18, 30)} o={S.lin('copy', 10, 30)}><TileRow vs={vs} s={48} gap={10} amber /></Drop> : null}
      <In at="copy" d={40} x={COLS[0]} y={620} w={560} from="fade"><T s={26} w={700} c={C.text} center>copies remember the same value</T></In>
      {/* new */}
      <Src x={COLS[1]} y={220} w={560} s={19} title="creusot-std/src/snapshot.rs" lines={NEW_FN} at="new" hl={[{at: 'new', a: 3, b: 3, c: C.violet}]} />
      {S.on('new', 10) ? <Drop x={COLS[1] + 155} y={460} w={250} h={120} set={S.ease('new', 18, 10)} o={S.lin('new', 10, 10)}><span style={{fontFamily: MONO, fontSize: 26, fontWeight: 800, color: '#3a2208'}}>value</span></Drop> : null}
      <In at="new" d={30} x={COLS[1]} y={620} w={560} from="fade"><T s={26} w={700} c={C.text} center>logic code makes one directly</T></In>
      {/* reassigning */}
      <Src x={COLS[2]} y={220} w={480} s={22} title="for example" lines={REASSIGN_EX} at="reassign" hl={[{at: 'reassign', a: 3, b: 3, c: C.gold}]} />
      {S.on('reassign') ? (
        <>
          <Drop x={COLS[2] + 20} y={460} w={250} h={120} o={(1 - dissolve) * S.lin('reassign', 10)} style={{transform: `scale(${1 - 0.25 * dissolve})`, filter: `blur(${4 * dissolve}px)`}}><TileRow vs={['3', '1']} s={48} gap={10} amber /></Drop>
          {fresh > 0 ? <Drop x={COLS[2] + 200} y={460} w={250} h={120} set={fresh} o={fresh}><TileRow vs={['3', '1', '2']} s={48} gap={10} amber /></Drop> : null}
        </>
      ) : null}
      <In at="reassign" d={40} x={COLS[2]} y={620} w={480} from="fade"><T s={26} w={700} c={C.text} center>the old value is simply forgotten</T></In>
    </>
  );
};

// ---------------------------------------------------------------- 9-1 · the shelf
const ROWS: {k: string; t: React.ReactNode}[] = [
  {k: 'make', t: <><span style={{fontFamily: MONO, color: C.violet}}>snapshot!(expr)</span>: Pearlite inside, no size, nothing moved</>},
  {k: 'read', t: <><span style={{fontFamily: MONO, color: C.violet}}>*s</span> or <span style={{fontFamily: MONO, color: C.violet}}>s@</span>: in specs only</>},
  {k: 'cant', t: <>can't read it in code, or freeze a final value inside it</>},
  {k: 'lemma', t: <>can hold a lemma call</>},
];
export const S0601: React.FC = () => {
  const S = useS();
  const ttl = S.lin('end', 24, 30);
  return (
    <>
      <div style={{opacity: 1 - 0.75 * ttl}}>
        {ROWS.map((r, i) => (
          <In key={r.k} at={r.k} x={100} y={210 + i * 150} w={940} from="left">
            <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
              <div style={{position: 'relative', width: 84, height: 60, flex: 'none'}}><Drop x={0} y={0} w={84} h={60} /></div>
              <T s={32} w={700} c={C.text}>{r.t}</T>
            </div>
          </In>
        ))}
        <Drop x={1180} y={210} w={560} h={230} o={S.lin('card', 14)} label="original">
          <TileRow vs={START.map(String)} s={84} gap={18} amber />
        </Drop>
        <In at="card" d={20} x={1230} y={560} from="fade">
          <TileRow vs={['1', '2', '4', '5']} s={84} gap={18} c={C.green} />
          <T s={24} w={700} c={C.dim} mono style={{marginTop: 10}}>array, sorted</T>
        </In>
      </div>
      {S.on('end', 30) ? (
        <div style={{position: 'absolute', left: 460, top: 360, width: 1000, padding: '40px 0', borderRadius: 30, textAlign: 'center', background: rgba(C.bg, 0.94), border: `4px solid ${rgba('#e9a23b', 0.9)}`, opacity: ttl}}>
          <T s={96} w={800} center>Frozen for the Proof</T>
          <T s={38} w={600} c={C.dim} center style={{marginTop: 10}}>Snapshots in Creusot</T>
        </div>
      ) : null}
    </>
  );
};
