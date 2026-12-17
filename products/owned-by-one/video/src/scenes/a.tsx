// Chapter 0, cold open: 1-1 (the loft fills in, and the title).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, Svg} from '../kit';
import {Loft, Store, NestBox, Gatepost, Arrival, Field, boardXY, Pill, mix, clamp01, bell} from '../dovecote';

const LX = 960, LY = 640, LS = 1.15, G = 960;

/** The whole dovecote as it stands at the end of 1-1; the outro and thumbnail draw their own. */
export const S0001: React.FC = () => {
  const S = useS();
  const reveal = S.ease('build', 54);
  const keeper = S.lin('keeper', 14);
  const [b7x, b7y] = boardXY(LX, LY, LS, 2, 4);
  const [b3x, b3y] = boardXY(LX, LY, LS, 0, 4);
  const glow = S.on('bird', 30) ? bell(clamp01((S.f - S.at('bird', 30)) / 30)) : 0;
  const store = S.ease('store', 22);
  const flag = S.ease('flag', 18);
  const nest = S.ease('nest', 18);
  const ann = S.on('ann') ? clamp01((S.f - S.at('ann')) / 40) : 0;
  const LINE = '--# own protected TheButton : Buttons (priority => 31, interrupt);';
  const lift = S.ease('title', 26);
  const four = (k: number) => S.lin('four', 12, k * 16);
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateY(${mix(0, 90, lift)}px) scale(${mix(1, 0.8, lift)})`, transformOrigin: '50% 100%'}}>
        <Svg>
          <Field ground={G} />
          {/* behind the loft: the store, bolted to its wall */}
          <g transform={`translate(${mix(-120, 0, store)} 0)`}><Store x={LX + 150} y={LY - 200} w={180} h={150} o={store} /></g>
          <Loft x={LX} y={LY} s={LS} ground={G} reveal={reveal} keeper={keeper} lit={0.25 + 0.75 * keeper} glowB={2} glow={glow} />
          <Gatepost x={480} ground={G} o={flag} />
          <NestBox x={1500} y={760} ground={G} o={nest} />
          <Arrival at="bird" from={[2000, 300]} to={[b7x, b7y]} s={1.1} />
          <Arrival at="title" d={14} from={[2000, 220]} to={[b3x, b3y]} s={1.1} />
        </Svg>
        {/* the plate on the post */}
        {S.on('keeper') ? <Pill x={LX - 92} y={LY + 120} c={C.teal} s={22} o={keeper * (1 - lift)}>protected object</Pill> : null}
        {/* the annotation, painted along the plank at the loft's foot */}
        {S.on('ann') ? (
          <div style={{position: 'absolute', left: 0, width: 1920, top: G + 34, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.violet, opacity: 1 - lift, whiteSpace: 'pre'}}>
            {LINE.slice(0, Math.round(LINE.length * ann))}
          </div>
        ) : null}
        {/* the four kinds, each tagged where it lives */}
        <div style={{opacity: 1 - lift}}>
          {S.on('four') ? <Pill x={b7x - 120} y={LY + 70} c={C.orange} s={22} o={four(0)}>interrupt handlers</Pill> : null}
          {S.on('four') ? <Pill x={LX + 140} y={LY - 250} c={C.teal} s={22} o={four(1)}>owned by one</Pill> : null}
          {S.on('four') ? <Pill x={380} y={G - 240} c={C.teal} s={22} o={four(2)}>suspension object</Pill> : null}
          {S.on('four') ? <Pill x={1450} y={560} c={C.gold} s={22} o={four(3)}>Atomic</Pill> : null}
        </div>
      </div>
      <In at="title" x={460} y={90} w={1000} from="up">
        <div style={{padding: '26px 44px', borderRadius: 24, background: rgba(C.bg, 0.92), border: `3px solid ${rgba(C.teal, 0.85)}`, color: C.text, textAlign: 'center'}}>
          <T s={100} w={800} lh={1.02} center>Owned by One</T>
          <T s={34} w={600} c={C.dim} center style={{marginTop: 12}}>Interrupts and shared state in RavenSPARK</T>
        </div>
      </In>
      {void FONT}
    </>
  );
};
