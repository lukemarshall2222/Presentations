// Scenes for section 3: Why the usual recipe breaks (S3-1, S3-2)
import React from 'react';
import {vignette} from '@remotion/effects/vignette';
import {C, rgba, useS, In, H, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Sub, Cone, Blob, seabedPath, lerp, clamp01, mix, txt, Draw} from '../motifs';

// S3-1: three pillars under the V&V line's middle station, cracking one by one
const PIL: {x: number; t: string; k: string; crack: string; ct: string}[] = [
  {x: 480, t: 'an adequate specification', k: '3.96s', crack: '20.48s', ct: 'underspecified'},
  {x: 960, t: 'results carry over to operation', k: '7.84s', crack: '22.84s', ct: 'no theory of what to evaluate'},
  {x: 1440, t: 'fits the time and cost', k: '12.64s', crack: '30.76s', ct: 'no bound on "enough"'},
];
export const F08: React.FC = () => {
  const S = useS();
  const TOP = 400, BASE = 800, PW = 150;
  const tilt = S.ease('30.76s', S.at('32.60s') - S.at('30.76s'));
  const ret = S.ease('0.80s', 18);
  const crackPath = (x: number, i: number) => {
    let d = `M${x + 10},${TOP + 4}`;
    for (let j = 1; j <= 8; j++) d += ` L${x + (j % 2 ? -22 : 18) + ((i * 7 + j * 5) % 9)},${TOP + j * (BASE - TOP) / 8}`;
    return d;
  };
  return (
    <>
      <H color={C.gold} at="0.30s">Three assumptions</H>
      <Svg>
        <line x1={160} y1={BASE} x2={1760} y2={BASE} stroke={C.line} strokeWidth={6} strokeLinecap="round" opacity={ret} />
        {PIL.map((p, i) => {
          const rise = S.ease(p.k, 22);
          const cr = S.ease(p.crack, 16);
          const h = (BASE - TOP) * rise;
          return (
            <g key={i}>
              <rect x={p.x - PW / 2} y={TOP} width={PW} height={BASE - TOP} rx={8} fill="none" stroke={rgba(C.gold, 0.35)} strokeWidth={3} strokeDasharray="10 10" opacity={ret} />
              {rise > 0 ? <rect x={p.x - PW / 2} y={BASE - h} width={PW} height={h} rx={8} fill={rgba(C.gold, 0.16)} stroke={C.gold} strokeWidth={4} /> : null}
              <Draw d={crackPath(p.x, i)} p={cr} c={C.red} w={6} len={600} />
            </g>
          );
        })}
      </Svg>
      {/* the station, raised on the pillars; it settles askew once all three crack */}
      <In at="0.80s" x={360} y={300} w={1200} h={96} from="down">
        <div style={{width: '100%', height: '100%', transformOrigin: '50% 100%', transform: `rotate(${-3.5 * tilt}deg) translateY(${8 * tilt}px)`, borderRadius: 18, background: rgba(C.teal, 0.16), border: `4px solid ${C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(44, 800, C.teal)}}>verification</div>
      </In>
      {PIL.map((p, i) => (
        <React.Fragment key={i}>
          <Lb at={p.k} x={p.x - 230} y={BASE + 22} w={460} s={32} c={C.gold} center>{p.t}</Lb>
          <In at={p.crack} x={p.x + PW / 2 + 22} y={TOP + 130} w={300} from="left">
            <div style={{...txt(32, 800, C.red), whiteSpace: 'normal'}}>✗ {p.ct}</div>
          </In>
        </React.Fragment>
      ))}
      <In at="15.44s" x={1440 - 230} y={BASE + 82} w={460}><div style={{textAlign: 'center'}}><Pill c={C.gold} s={26}>still cuts the risk</Pill></div></In>
      <In at="27.92s" x={960 - 230} y={BASE + 82} w={460}><div style={{textAlign: 'center'}}><Pill c={C.red} s={28}>✗ results don't generalize</Pill></div></In>
    </>
  );
};

// S3-2: the lamp pool and a spec card for the lit oval only; the dark closing in (vignette)
export const F09: React.FC = () => {
  const S = useS();
  const SX = 380, SY = 330, SS = 1.6;
  const lx = SX + 58 * SS, ly = SY + 8 * SS;
  const OX = 900, OY = 846, RX = 230, RY = 54;
  const scene = S.ease('0.56s', 18);
  const amb = S.ease('5.60s', 12) * (1 - S.ease('5.60s', 30, 50));
  const lamp = S.ease('9.32s', 14);
  const darkAgain = S.ease('11.52s', 20);
  const after = S.ease('26.00s', 16);
  // vignette window: 23.84 s .. 26.0 s (in at "space", full on "bound.", eased off by 26.0)
  const v0 = S.at('23.84s'), v1 = S.at('24.88s'), v2 = S.at('26.00s');
  const v = S.f < v0 || S.f > v2 ? 0 : S.f <= v1 ? clamp01((S.f - v0) / (v1 - v0)) : 1 - 0.0 * clamp01((S.f - v1) / (v2 - v1));
  const vOut = S.f > v1 ? clamp01((S.f - v1 - (v2 - v1) * 0.5) / ((v2 - v1) * 0.5)) : 0;
  const vAmt = v * (1 - vOut);
  const fxOn = vAmt > 0.001;
  const pts = [[-140, 6], [-70, -22], [-10, 18], [60, -10], [120, 20], [170, -4]];
  const ptsIn = S.ease('22.52s', 16);
  const bedO = lerp(1, 0.55, darkAgain) * (1 - 0.75 * after);
  return (
    <>
      <Fx x={0} y={0} w={1920} h={1080} effects={fxOn ? [vignette({amount: clamp01(0.92 * vAmt), radius: clamp01(lerp(0.6, 0.18, vAmt)), feather: clamp01(lerp(0.4, 0.6, vAmt)), roundness: 1, color: '#0a0f1f', mode: 'color', center: [OX / 1920, (OY - 40) / 1080]})] : []}>
        <div style={{position: 'absolute', inset: 0, background: C.bg, opacity: scene}}>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={0} y={480} width={1920} height={160} fill={rgba(C.panel, 0.5)} />
            <rect x={0} y={640} width={1920} height={200} fill={rgba(C.panel2, 0.35)} />
            <g opacity={bedO}>
              <path d={seabedPath(0, 1920, 860, 2)} fill={mix(C.panel2, C.panel, darkAgain)} stroke={C.line} strokeWidth={3} />
            </g>
            {amb > 0 ? [[220, 900, 60, 1], [520, 950, 46, 2], [1300, 900, 64, 3], [1560, 960, 50, 4], [1760, 890, 44, 5], [760, 990, 40, 6], [1080, 1000, 38, 7]].map(([x, y, r, s]) => <Blob key={s} x={x} y={y} r={r} seed={s} o={amb} />) : null}
            <Cone lx={lx} ly={ly} ox={OX} oy={OY} rx={RX} ry={RY} on={lamp} id="f09" />
            {ptsIn > 0 ? pts.map(([dx, dy], i) => {
              const p = clamp01(ptsIn * 2 - i * 0.18);
              return <circle key={i} cx={OX + dx} cy={OY + dy - 40 * (1 - p)} r={9} fill={C.teal} stroke="#eafffb" strokeWidth={2} opacity={p} />;
            }) : null}
            <Sub x={SX} y={SY} s={SS} lamp={lamp} />
          </svg>
        </div>
      </Fx>
      {/* the beam's reach (s3) */}
      <Svg>
        {S.on('27.52s') ? <ellipse cx={OX} cy={OY} rx={RX + 30} ry={RY + 18} fill="none" stroke={C.teal} strokeWidth={3} opacity={S.ease('27.52s', 12)} /> : null}
        {S.on('28.48s') ? <g opacity={S.ease('28.48s', 10)}><line x1={OX + RX + 50} y1={OY} x2={OX + RX + 50 + 140 * S.ease('28.48s', 14)} y2={OY} stroke={C.amber} strokeWidth={4} /><polygon points={`0,0 -18,-10 -18,10`} fill={C.amber} transform={`translate(${OX + RX + 52 + 140 * S.ease('28.48s', 14)},${OY})`} /></g> : null}
      </Svg>
      <Lb at="27.52s" x={OX - 150} y={OY + 92} w={300} s={30} c={C.teal} center>today's tools</Lb>
      <Illus x={100} y={440} at="0.56s" />
      <Lb at="5.60s" x={0} y={960} w={1920} s={34} c={C.amber} center it out="11.52s">circumstances nobody could list</Lb>
      {/* the spec card: only what lies in the pool */}
      <In at="14.92s" x={1200} y={220} w={600} from="right">
        <div style={{borderRadius: 18, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.08), padding: '18px 26px'}}>
          <div style={{...txt(36, 800, C.gold)}}>
            <span style={{position: 'relative'}}>complete{S.on('16.36s') ? <span style={{position: 'absolute', left: -4, right: -4, top: '52%', height: 5, background: C.red, transformOrigin: 'left', transform: `scaleX(${S.ease('16.36s', 10)})`}} /> : null}</span> specification
          </div>
          {[0.9, 0.7, 0.8].map((w, i) => <div key={i} style={{height: 12, width: `${w * 100}%`, borderRadius: 6, background: rgba(C.gold, 0.35), marginTop: 18}} />)}
          <div style={{...txt(26, 600, C.dim), marginTop: 16}}>covers only what the lamp reaches</div>
        </div>
      </In>
      <Lb at="19.04s" x={1200} y={530} w={600} s={32} c={C.text} wrap>if we could write it, we wouldn't need autonomy</Lb>
      <H color={C.amber} at="0.30s">Underspecified by design</H>
    </>
  );
};
