// Scenes for section 0: Cold open (S0-1)
import React from 'react';
import {mirror} from '@remotion/effects/mirror';
import {C, rgba, useS, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {Frame, Stencil, Tile, slotBox, frameSize, lerp, clamp01, txt, Cap} from '../motifs';

// frame and stencil footprint (shared with the outro's callbacks)
export const F01: React.FC = () => {
  const S = useS();
  const FX = 520, FY = 433, K = 1.5, SXR = 1920 - FX - frameSize(2).w; // stencil home: the frame's mirror image across x 960
  const s0 = slotBox(0), s1b = slotBox(1);
  // the two tiles: on the bench, then into the slots on "together" (x first, then y)
  const t1 = S.on('1.28s') ? S.sp('1.28s') : 0, t2 = S.on('2.72s') ? S.sp('2.72s') : 0;
  const m1 = S.ease('4.64s', 20), m2 = S.ease('4.64s', 20, 10);
  const benchY = 650;
  const tilePos = (bx: number, sb: {x: number; y: number}, m: number) => ({x: lerp(bx, FX + sb.x + 10, m), y: lerp(benchY, FY + sb.y + 8, m)});
  const p1 = tilePos(400, s0, m1), p2 = tilePos(570, s1b, m2);
  const frO = S.on('s1') ? S.lin('s1', 10) : 0;
  const sq = lerp(0.55, 1, S.ease('7.24s', 16));
  const tabP = S.lin('8.72s', 18);
  const benchO = 1 - S.lin('s2', 15);
  // the mirror window: the frame reflected across the centre line, then handed over to the drawn stencil
  const fxOn = S.on('12.56s') && !S.on('14.00s');
  const refl = S.on('12.56s') ? clamp01(S.lin('12.56s', 12)) * (1 - S.lin('13.50s', 14)) : 0;
  const stO = S.on('13.40s') ? S.lin('13.40s', 16) : 0;
  const slide = S.ease('14.00s', 10) * (1 - S.ease('s3', 22));
  const SX = lerp(SXR, FX, slide);
  const fit = S.on('14.20s') ? S.lin('14.20s', 8) : 0;
  const lineP = S.ease('11.80s', 18);
  const halves = S.on('25.48s') ? Math.sin(Math.PI * clamp01(S.lin('25.48s', 24))) : 0;
  const layer = (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${K})`, transformOrigin: '960px 540px'}}>
      <Frame x={FX} y={FY} slots={[{n: 'x'}, {n: 'y'}]} tabP={tabP} sq={sq} o={frO} glow={halves} origin="50% 100%" />
      <Tile x={p1.x} y={p1.y} v="4.3" o={t1} />
      <Tile x={p2.x} y={p2.y} v="3.4" o={t2} />
    </div>
  );
  return (
    <>
      <Svg>
        <line x1={140} y1={831} x2={900} y2={831} stroke={C.line} strokeWidth={6} strokeLinecap="round" opacity={benchO * Math.min(1, t1 * 2)} />
        {lineP > 0 ? <line x1={960} y1={250} x2={960} y2={250 + 640 * lineP} stroke={C.dim} strokeWidth={3} strokeDasharray="14 12" opacity={S.on('s3') ? 1 - 0.5 * S.lin('s3', 15) : 0.9} /> : null}
      </Svg>
      {S.on('1.28s') && !S.on('s2') ? <Illus x={140} y={850} at="1.28s" /> : null}
      {layer}
      {refl > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: refl}}>
          <Fx x={0} y={0} w={1920} h={1080} effects={fxOn ? [mirror({direction: 'horizontal', position: 0.5})] : []}>{fxOn ? layer : null}</Fx>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${K})`, transformOrigin: '960px 540px'}}>
      <Stencil glow={halves} labelY={-88} x={SX} y={FY} label="{ x := a, y := b }" holes={[{n: 'a'}, {n: 'b'}]} o={stO} fit={fit} named={fit} />
      {/* what each hole hands over */}
      {S.on('14.40s') ? <div style={{position: 'absolute', left: SX + s0.x - 20, top: FY + 186 + (1 - S.ease('14.40s', 10)) * -24, width: 190, textAlign: 'center', opacity: S.lin('14.40s', 8), ...txt(36, 700, C.green, true)}}>a = 4.3</div> : null}
      {S.on('15.48s') ? <div style={{position: 'absolute', left: SX + s1b.x - 20, top: FY + 236 + (1 - S.ease('15.48s', 10)) * -24, width: 190, textAlign: 'center', opacity: S.lin('15.48s', 8), ...txt(36, 700, C.green, true)}}>b = 3.4</div> : null}
      </div>
      <Cap at="19.08s" x={960 + (FX - 960) * K - 120} w={frameSize(2).w * K + 240} y={850} c={C.violet} s={40} it={false} w8={800}>build: constructors</Cap>
      <Cap at="21.68s" x={960 + (SXR - 960) * K - 120} w={frameSize(2).w * K + 240} y={850} c={C.blue} s={40} it={false} w8={800}>take apart: matching</Cap>
    </>
  );
};
