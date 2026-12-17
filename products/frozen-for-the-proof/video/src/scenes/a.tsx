// Cold open, title, making a snapshot: slides 1-1, 1-2, 2-1.
import React from 'react';
import {halftone} from '@remotion/effects/halftone';
import {bevelAlpha} from '@remotion/effects/bevel-alpha';
import {C, MONO, rgba, useS, In, T} from '../kit';
import {Fx} from '../fx';
import {Src, Src0, Head, Cap, clamp01} from '../base';
import {Drop, DropBody, Tile, TileRow, Note, START, slotOf, NSWAPS, SORT_CONTRACT, SNAP_LINE, SNAP_DOCS} from '../motifs';

// ---------------------------------------------------------------- 1-1 · the start fades (halftone)
const TS = 110, TG = 30, AX = 1150, AY = 600, GY = 330;
export const S0001: React.FC = () => {
  const S = useS();
  // the five swaps run from {swaps} to just after {fade}
  const span = Math.max(60, S.at('fade', 40) - S.at('swaps', 10));
  const t = clamp01((S.f - S.at('swaps', 10)) / span) * NSWAPS;
  const gone = clamp01((t - 1) / (NSWAPS - 1)); // 0..1: how far the remembered start has broken up (from the second swap)
  const ghostRow = (
    <div style={{position: 'absolute', left: 20, top: 20, display: 'flex', gap: TG}}>
      {START.map((v, i) => <Tile key={i} v={String(v)} s={TS} c={C.text} style={{background: '#4a5263'}} />)}
    </div>
  );
  const GW = 4 * TS + 3 * TG + 40, GH = TS + 40;
  return (
    <>
      <Src x={100} y={200} w={860} s={26} title="examples/insertion_sort.rs · excerpt" lines={SORT_CONTRACT} at="sort" hl={[{at: 'sort', a: 1, b: 2, c: C.violet, until: 'swaps'}]} />
      <In at="sort" d={20} x={AX} y={GY - 50} from="fade"><T s={24} w={700} c={C.dim}>the array that came in</T></In>
      {S.on('sort', 20) ? (
        <div style={{position: 'absolute', left: AX - 20, top: GY - 20, opacity: (1 - 0.75 * gone) * S.lin('sort', 14, 20)}}>
          {gone > 0.01 ? (
            <Fx w={GW} h={GH} effects={[halftone({dotSize: 3 + 11 * gone, dotSpacing: 5 + 9 * gone, shape: 'circle', colorMode: 'source'} as any)]}>{ghostRow}</Fx>
          ) : <div style={{position: 'relative', width: GW, height: GH}}>{ghostRow}</div>}
        </div>
      ) : null}
      {S.on('sort', 26) ? START.map(v => {
        const p = slotOf(v, t);
        return <div key={v} style={{position: 'absolute', left: AX + p.slot * (TS + TG), top: AY - 72 * p.lift, opacity: S.lin('sort', 12, 26)}}><Tile v={String(v)} s={TS} /></div>;
      }) : null}
      <In at="sort" d={30} x={AX} y={AY + TS + 86} from="fade"><T s={24} w={700} c={C.dim}>the array now</T></In>
      <In at="fade" d={30} x={AX} y={GY + 20} w={530} from="fade"><T s={34} w={800} c={C.gold} center>what did it start as?</T></In>
      <Cap at="q" y={900} s={32} c={C.text}>a proof doesn't need a copy, only a name for a value</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 1-2 · title
export const S0002: React.FC = () => {
  const S = useS();
  const set = S.ease('drop', 30);
  const stops = ['make', 'read', "can't"];
  return (
    <>
      <In at="title" x={0} y={210} w={1920} from="up">
        <T s={120} w={800} center>Frozen for the Proof</T>
        <T s={44} w={600} c={C.dim} center style={{marginTop: 10}}>Snapshots in Creusot</T>
      </In>
      {S.on('drop') ? (
        <Drop x={700} y={470} w={520} h={220} set={set} o={S.lin('drop', 14)}>
          <div style={{opacity: set}}><TileRow vs={START.map(String)} s={78} gap={16} amber /></div>
        </Drop>
      ) : null}
      {stops.map((s, i) => (
        <In key={s} at="stops" d={i * 10} x={600 + i * 300} y={790} from="up">
          <Drop x={30} y={0} w={120} h={80} set={0.9}>
            <span style={{fontFamily: MONO, fontSize: 20, fontWeight: 800, color: '#3a2208'}}>{i + 1}</span>
          </Drop>
          <div style={{position: 'absolute', left: -10, top: 96, width: 200, textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>{s}</div>
        </In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- 2-1 · sealing the drop (bevelAlpha)
const DX = 1060, DY = 330, DW = 600, DH = 270;
export const S0101: React.FC = () => {
  const S = useS();
  const lift = S.ease('seal', 26);            // the copy rises from the array into the drop
  const set = S.ease('seal', 30, 18);          // the resin closes and hardens
  const tileS = 90, tileG = 18;
  const fromX = 160, fromY = 470;
  const rowW = 4 * tileS + 3 * tileG;
  const toX = DX + (DW - rowW) / 2, toY = DY + (DH - tileS) / 2;
  const drop = <DropBody w={DW} h={DH} set={set} />;
  return (
    <>
      <Head at="make">Making a snapshot</Head>
      <Src x={100} y={220} w={1180} s={28} lines={SNAP_LINE} at="make" border={C.violet} />
      {/* the array, which stays where it is */}
      <In at="make" d={12} x={fromX} y={fromY - 44} from="fade"><T s={24} w={700} c={C.dim} mono>array</T></In>
      <In at="make" d={12} x={fromX} y={fromY} from="fade"><TileRow vs={START.map(String)} s={tileS} gap={tileG} /></In>
      <In at="kept" x={fromX} y={fromY + tileS + 16} from="fade"><T s={24} w={700} c={C.green}>still usable: nothing moved, nothing borrowed</T></In>
      {/* the drop forms, with a bevelled rim */}
      {S.on('seal') ? (
        <div style={{position: 'absolute', left: DX - 30, top: DY - 30, opacity: S.lin('seal', 10)}}>
          {set > 0.01 ? (
            <Fx w={DW + 60} h={DH + 60} effects={[bevelAlpha({edgeThickness: 4 + 16 * set, lightAngle: -50, lightIntensity: 0.3 + 0.55 * set})]}>
              <div style={{position: 'absolute', left: 30, top: 30}}>{drop}</div>
            </Fx>
          ) : <div style={{position: 'relative', left: 30, top: 30}}>{drop}</div>}
        </div>
      ) : null}
      {S.on('seal') ? (
        <div style={{position: 'absolute', left: fromX + (toX - fromX) * lift, top: fromY + (toY - fromY) * lift - 60 * Math.sin(Math.PI * lift), opacity: S.lin('seal', 8)}}>
          <TileRow vs={START.map(String)} s={tileS} gap={tileG} amber={lift > 0.6} />
        </div>
      ) : null}
      <In at="seal" d={40} x={DX} y={DY + DH + 14} w={DW} from="fade"><T s={26} w={700} c={C.gold} mono center>original</T></In>
      {/* program memory: nothing */}
      <In at="bytes" x={160} y={680} from="fade">
        <T s={22} w={700} c={C.dim}>program memory</T>
        <div style={{marginTop: 8, width: 520, height: 34, borderRadius: 8, border: `2px solid ${C.line}`, background: '#111318'}} />
        <T s={24} w={800} c={C.gold} mono style={{marginTop: 6}}>0 bytes</T>
      </In>
      {/* two more snapshots, from creusot-std's own docs */}
      <Src x={760} y={680} w={1000} s={22} title="creusot-std/src/snapshot.rs · doc example" lines={SNAP_DOCS} at="more" />
      {S.on('more', 20) ? (
        <>
          <Drop x={820} y={820} w={160} h={96} set={S.ease('more', 20, 20)} o={S.lin('more', 12, 20)}>
            <span style={{fontFamily: MONO, fontSize: 34, fontWeight: 800, color: '#3a2208'}}>1</span>
          </Drop>
          <Drop x={1040} y={820} w={200} h={96} set={S.ease('more', 20, 30)} o={S.lin('more', 12, 30)}>
            <svg width={120} height={60} viewBox="0 0 120 60">
              <line x1={8} y1={52} x2={112} y2={52} stroke={rgba('#3a2208', 0.5)} strokeWidth={2} />
              <line x1={10} y1={50} x2={110} y2={10} stroke="#3a2208" strokeWidth={4} strokeLinecap="round" />
            </svg>
          </Drop>
          <Note x={1270} y={850} w={460} s={22} o={S.lin('more', 12, 36)}>an Int, and a function <span style={{fontFamily: MONO, color: C.text}}>|x| x + 1</span></Note>
        </>
      ) : null}
    </>
  );
};
