// Scenes for section 3: The map (S3-1)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Lb, Tx, G, EvCard, txt} from '../motifs';

const dots = (cs: string[]) => <div style={{display: 'flex', gap: 6, marginTop: 6}}>{cs.map((c, i) => <div key={i} style={{width: 14, height: 14, borderRadius: 7, background: c}} />)}</div>;
const Band: React.FC<{at: string; x: number; y: number; w: number; h: number; c: string; t: string; dash?: boolean; badges?: string[]; children?: React.ReactNode; s?: number}> = ({at, x, y, w, h, c, t, dash, badges, children, s = 28}) => (
  <In at={at} x={x} y={y} w={w} h={h} from="up">
    <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `3px ${dash ? 'dashed' : 'solid'} ${c}`, background: rgba(c, 0.1), padding: '8px 16px', position: 'relative'}}>
      <div style={{...txt(s, 800, C.text), whiteSpace: 'normal'}}>{t}</div>
      {badges ? dots(badges) : null}
      {children}
    </div>
  </In>
);
const Comp: React.FC<{at: string; x: number; t: string; y?: number}> = ({at, x, t, y = 58}) => {
  const S = useS();
  if (!S.on(at)) return null;
  return <div style={{position: 'absolute', left: x, top: y, opacity: S.lin(at, 8), borderRadius: 10, border: `2px solid ${C.copper}`, background: rgba(C.copper, 0.16), padding: '4px 12px', ...txt(24, 700, C.text)}}>{t}</div>;
};
export const F16: React.FC = () => {
  const S = useS();
  const K = {x: 380, w: 860};
  return (
    <>
      <H color={C.copper}>The system, as a map</H>
      <Band at="30.56s" x={100} y={236} w={250} h={96} c={C.amber} t="Analyzer" badges={[C.verus, C.lean]} />
      <Band at="35.04s" x={K.x + 60} y={250} w={300} h={86} c={C.sky} t="demo" badges={[C.creusot]} s={26} />
      <Band at="36.80s" x={K.x + 400} y={250} w={420} h={86} c={C.sand} t="PACEMAKER (experimental)" badges={[C.creusot]} s={26} />
      <Band at="22.32s" x={K.x} y={350} w={K.w} h={56} c={C.copper} t="Partition API" s={26} />
      <Band at="3.12s" x={K.x} y={422} w={K.w} h={130} c={C.copper} t="Kernel logic" badges={[C.verus, C.lean, C.kani]}>
        <Comp at="4.24s" x={230} y={10} t="scheduler" />
        <Comp at="5.20s" x={380} y={10} t="time" />
        <Comp at="6.40s" x={470} y={10} t="intake" />
        <Comp at="8.24s" x={230} y={66} t="Budgets" />
        <Comp at="9.12s" x={370} y={66} t="Health Monitor" />
      </Band>
      <Band at="10.48s" x={K.x + K.w + 20} y={422} w={180} h={260} c={C.copper} t="memory · MPU" badges={[C.verus, C.kani]} s={26} />
      <Band at="13.52s" x={K.x} y={570} w={K.w} h={112} c={C.copper} t="Kernel_Arch" badges={[C.verus, C.lean, C.kani]}>
        <Comp at="15.12s" x={230} y={12} t="entry code" />
        <Comp at="16.12s" x={400} y={12} t="drivers" />
        <Comp at="16.80s" x={530} y={12} t="assembly stubs" />
      </Band>
      <Band at="18.32s" x={K.x} y={700} w={K.w} h={64} c={C.slate} t="hardware model" dash s={26} />
      <Band at="20.40s" x={K.x + K.w + 220} y={422} w={250} h={110} c={C.copper} t="Endpoints · protocols" badges={[C.verus, C.lean, C.checkers]} s={26} />
      <Band at="24.64s" x={100} y={370} w={250} h={360} c={C.checkers} t="declaration → Generator → tables" badges={[C.verus, C.lean]} s={28} />
      <Band at="28.16s" x={100} y={760} w={250} h={86} c={C.checkers} t="checkers" badges={[C.verus, C.lean]} />
      <Band at="28.16s" x={K.x} y={790} w={K.w} h={56} c={C.slate} t="binary" s={26} />
      <Svg><Arrow x1={356} y1={815} x2={K.x - 8} y2={818} at="28.16s" d={6} color={C.checkers} w={4} /></Svg>
      <EvCard x={1250} y={748} w={580} at="42.72s" ac="44.32s" ah="45.60s" aa="46.56s" file="47.00s" tray={0}
        claim="a Job's frame is 8-aligned and inside its stack" how={['verus']} />
      <Lb at="42.72s" x={1250} y={702} s={26} c={C.dim} wt={600} out="47.00s">for each part: an Evidence Card</Lb>
    </>
  );
};
