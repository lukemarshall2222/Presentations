// Chapter 5, close: 9-1 (the whole loft, the recap, the title).
import React from 'react';
import {C, FONT, rgba, useS, In, T, Svg} from '../kit';
import {Loft, Store, NestBox, Gatepost, Reader, Arrival, Field, boardXY} from '../dovecote';

const ROWS: [string, string, string][] = [
  ['handlers', 'a parameterless protected procedure, attach handler right after it, interrupt priority, never called by you', C.orange],
  ['sources', 'interrupt on the object; a name if you want precise flow', C.orange],
  ['calls out', 'never down in priority: what a handler touches lives at its priority', C.gold],
  ['owned by one', 'protects: same package, one object, visible only in its body', C.teal],
  ['flags', 'suspension objects: suspendable only, False at start, library level', C.teal],
  ['Atomic', 'small values, declared protected, one read per statement', C.gold],
  ['ports', 'owned, checked with \'Valid, polled or interrupt-driven', C.blue],
];
const LX = 1420, LY = 560, LS = 0.85, G = 900;

export const S0501: React.FC = () => {
  const S = useS();
  const dur = S.at('line') - S.at('recap');
  const rowAt = (i: number) => S.at('recap') + Math.round((i * dur) / ROWS.length * 0.92);
  const lit = (i: number) => S.lin(rowAt(i), 14);
  const [b7x, b7y] = boardXY(LX, LY, LS, 2, 4);
  const titleP = S.ease('title', 20);
  return (
    <>
      <div style={{position: 'absolute', left: 100, top: 130, width: 900, color: C.text, opacity: 1 - 0.6 * titleP}}>
        {ROWS.map(([k, v, c], i) => (
          <In key={k} at={rowAt(i)} x={0} y={i * 100} w={900} from="left">
            <div style={{display: 'flex', gap: 20, alignItems: 'baseline'}}>
              <div style={{width: 200, flexShrink: 0, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: c}}>{k}</div>
              <div style={{fontFamily: FONT, fontSize: 25, fontWeight: 600, lineHeight: 1.3, color: C.text}}>{v}</div>
            </div>
          </In>
        ))}
      </div>
      <div style={{opacity: 1 - 0.5 * titleP}}>
        <Svg>
          <Field ground={G} x0={1040} />
          <Store x={LX + 154} y={LY - 170} w={170} h={130} boxes={['owned']} teal={lit(3)} o={0.4 + 0.6 * lit(3)} />
          <Loft x={LX} y={LY} s={LS} ground={G} hatch={lit(3)} glowB={2} glow={0.6 * lit(0)} lit={0.4 + 0.6 * (S.on('line') ? 1 : 0.5)} plate="FirstFloorFire" plateO={lit(1)} />
          <NestBox x={1840} y={720} ground={G} bird={lit(5)} o={0.4 + 0.6 * lit(5)} />
          <Gatepost x={1110} ground={G} tied={lit(4) * (1 - S.lin('line', 20))} o={0.4 + 0.6 * lit(4)} />
          <Reader x={1240} ground={G} s={0.85} o={0.4 + 0.6 * lit(6)} />
          <Arrival at="line" d={20} from={[2000, 240]} to={[b7x, b7y]} s={0.9} />
        </Svg>
      </div>
      <In at="line" x={100} y={950} w={1720} from="up" out="title">
        <T s={30} w={700} center lh={1.35}>Everything shared is either locked, owned by one, a flag, or a single value, and its annotation says which.</T>
      </In>
      <In at="title" x={460} y={420} w={1000} from="up">
        <div style={{padding: '26px 44px', borderRadius: 24, background: rgba(C.bg, 0.94), border: `3px solid ${rgba(C.teal, 0.85)}`, color: C.text, textAlign: 'center'}}>
          <T s={96} w={800} lh={1.02} center>Owned by One</T>
          <T s={34} w={600} c={C.dim} center style={{marginTop: 12}}>Interrupts and shared state in RavenSPARK</T>
        </div>
      </In>
    </>
  );
};
