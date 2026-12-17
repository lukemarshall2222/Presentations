// Scenes for section 4: Polling (S4-1, S4-2)
import React from 'react';
import {C, MONO, rgba, useS, In, Svg} from '../kit';
import {Illus} from '../fx';
import {Lb, Draw, ChipIc, Stick, Bell, Hourglass, Chicken, Fox, LoopRing, ringPt, lerp, clamp01, mix, txt} from '../motifs';

const Bubble: React.FC<{x: number; y: number; t?: string; o?: number}> = ({x, y, t = 'done yet?', o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, padding: '4px 12px', borderRadius: 14, border: `2px solid ${C.blue}`, background: rgba(C.blue, 0.14), ...txt(24, 700, C.blue)}}>{t}</div>
);

// S4-1: the same question asked until only one side tires
export const F11: React.FC = () => {
  const S = useS();
  const big = S.ease('1.64s', 16);
  // person: five bubbles between "done" and "annoyed."
  const pf0 = S.at('10.36s'), pf1 = S.at('12.56s');
  const pn = S.f < pf0 ? 0 : Math.min(5, 1 + Math.floor(((S.f - pf0) / (pf1 - pf0)) * 5));
  const annoyed = S.ease('12.56s', 10);
  // chip: bubbles race on "thousand", tally to 5,000 by "mind."
  const cf0 = S.at('15.12s'), cf1 = S.at('16.72s');
  const cn = S.f < S.at('14.16s', 10) ? 0 : S.f < cf0 ? 1 : Math.min(5000, Math.round(1 + 4999 * clamp01((S.f - cf0) / (cf1 - cf0))));
  const done = S.on('16.72s');
  const bubbles = (k: number, x0: number, x1: number, y: number, per: number, f0: number) => Array.from({length: k}, (_, i) => {
    const t = ((S.f - f0) / per - i / k) % 1;
    if (S.f < f0 || t < 0) return null;
    return <Bubble key={i} x={lerp(x0, x1, t)} y={y} o={t > 0.85 ? (1 - t) / 0.15 : 1} />;
  });
  const personOn = S.on('10.36s') && !S.on('12.56s', 6);
  const chipOn = S.on('14.16s', 10) && !S.on('16.72s');
  const barP = S.ease('19.36s', 18);
  const grey = S.ease('23.20s', 14);
  const free = S.ease('24.72s', 14);
  return (
    <>
      <Svg>
        <g opacity={S.ease('1.64s', 10)}><ChipIc x={280} y={300} w={lerp(110, 190, big)} h={lerp(110, 190, big)} pins={lerp(4, 7, big) > 5.5 ? 7 : 4} /></g>
        {S.on('9.40s') ? <g opacity={S.ease('9.40s', 10)}><Stick x={440} y={660} s={1.4} c={mix(C.slate, C.red, annoyed)} /></g> : null}
        {annoyed > 0 ? <path d="M410,520 L425,500 L440,522 L455,498 L470,520" stroke={C.red} strokeWidth={5} fill="none" opacity={annoyed} strokeLinejoin="round" /> : null}
        {S.on('14.16s') ? (
          <g opacity={S.ease('14.16s', 10)}>
            <ChipIc x={1480} y={640} w={170} h={140} pins={6} />
            <rect x={1452} y={612} width={56} height={56} rx={8} fill={done ? C.lilac : rgba(C.lilac, 0.12)} stroke={C.lilac} strokeWidth={4} />
            <text x={1480} y={652} textAnchor="middle" fill={done ? C.bg : C.lilac} fontFamily={MONO} fontWeight={700} fontSize={32}>{done ? '1' : '0'}</text>
          </g>
        ) : null}
        {/* the time bar */}
        {barP > 0 ? (
          <g>
            <rect x={100} y={900} width={1720 * barP} height={44} rx={10} fill={rgba(C.gold, 0.18)} stroke={C.gold} strokeWidth={3} />
            {grey > 0 ? <rect x={960} y={900} width={860 * grey} height={44} rx={10} fill={rgba('#8b919c', 0.35)} /> : null}
            {Array.from({length: 42}, (_, i) => {
              const x = 120 + i * 41;
              if (x > 100 + 1720 * barP) return null;
              const inGrey = x > 960;
              return (
                <g key={i}>
                  <line x1={x} y1={906} x2={x} y2={938} stroke={C.blue} strokeWidth={4} />
                  <rect x={x - 6} y={884} width={12} height={12} rx={2} fill={C.gold} opacity={inGrey ? 1 - free : 1} />
                </g>
              );
            })}
          </g>
        ) : null}
      </Svg>
      <Lb at="1.64s" d={10} x={150} y={420} s={28} c={C.slate}>a faster processor</Lb>
      <In at="5.72s" x={880} y={230} w={300}>
        <div style={{border: `2px solid ${C.line}`, borderLeft: `6px solid ${C.blue}`, borderRadius: 12, background: '#0f1218', padding: '14px 18px'}}>
          {[200, 150, 220].map((w, i) => <div key={i} style={{height: 12, width: w, borderRadius: 6, background: rgba(C.blue, 0.55), margin: '8px 0'}} />)}
        </div>
        <div style={{...txt(28, 700, C.blue), marginTop: 10}}>software</div>
      </In>
      <Lb at="7.76s" x={500} y={278} s={48} c={C.gold} wt={800}>polling</Lb>
      {personOn ? bubbles(1, 100, 300, 560, 13, pf0) : null}
      {S.on('11.16s') || pn > 0 ? <div style={{position: 'absolute', left: 560, top: 600, ...txt(60, 800, mix(C.text, C.red, annoyed), true), opacity: S.ease('10.36s', 8)}}>{pn}</div> : null}
      {chipOn ? bubbles(3, 880, 1320, 560, 6, S.at('14.16s', 10)) : null}
      {S.on('14.16s', 10) ? <div style={{position: 'absolute', left: 1600, top: 600, ...txt(60, 800, C.text, true)}}>{cn.toLocaleString('en-US')}</div> : null}
      <Lb at="15.12s" x={1600} y={680} s={26} c={C.dim} wt={600} out="16.72s">each read: not yet</Lb>
      <Lb at="16.72s" x={1600} y={680} s={30} c={C.lilac}>done</Lb>
      <Lb at="18.16s" x={1600} y={730} s={30} c={C.gold}>polling</Lb>
      <Lb at="21.44s" x={160} y={956} s={26} c={C.dim} wt={600}>no event</Lb>
      <Lb at="23.20s" x={980} y={956} s={26} c={C.dim} wt={700}>idle loop: going round anyway</Lb>
    </>
  );
};

// S4-2: the operator's round past the panel lamps; an hourglass on the hardware lamp
export const F12: React.FC = () => {
  const S = useS();
  const RC = [900, 560], RXr = 330, RYr = 290;
  const tokOn = S.on('5.20s');
  const tok = tokOn ? (S.f - S.at('5.20s')) * (0.2 / 30) : 0;
  const retract = S.ease('8.60s', 14);
  const stations = [0.75, 0.62, 0.9].map((a, i) => ({a, c: C.blue, o: S.ease('8.60s', 10, 10 + i * 4) * (i < 2 ? 1 : S.ease('11.28s', 10))}));
  const lampK = ['12.48s', '13.84s', '14.96s'];
  const lampT = ['fox button pressed?', 'time to feed?', 'hardware finished?'];
  const pick = S.ease('20.08s', 10);
  const hg = S.ease('21.60s', 10);
  const run = S.lin('21.60s', S.at('24.88s') - S.at('21.60s'));
  const branch = S.ease('24.88s', 16);
  const sleepDim = S.ease('27.92s', 10) * (1 - S.ease('29.44s', 10, 6));
  const [fx, fy] = ringPt(RC[0], RC[1], RXr, RYr, 0.75), [tx, ty] = ringPt(RC[0], RC[1], RXr, RYr, 0.62);
  const [bx, by] = ringPt(RC[0], RC[1], RXr, RYr, 0.4);
  return (
    <>
      <Svg>
        <LoopRing cx={RC[0]} cy={RC[1]} rx={RXr} ry={RYr} tok={tok} tokO={tokOn ? 1 : 0} stations={stations} o={S.ease('1.20s', 14)} />
        {/* fox button and timer, their rose lines into the ring, retracting on "checks" */}
        <g opacity={S.ease('1.20s', 12)}>
          <rect x={150} y={330} width={100} height={60} rx={12} fill={mix(C.bg, C.slate, 0.25)} stroke={C.slate} strokeWidth={4} />
          <ellipse cx={200} cy={326} rx={30} ry={13} fill={C.rose} />
          <Fox x={200} y={250} s={0.8} />
        </g>
        {S.on('2.16s') ? (
          <g opacity={S.ease('2.16s', 12)}>
            <circle cx={200} cy={760} r={56} fill={rgba(C.gold, 0.1)} stroke={C.gold} strokeWidth={5} />
            <text x={200} y={850} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={26}>TIM2</text>
          </g>
        ) : null}
        <Draw d={`M250,360 L${fx - 22},${fy}`} p={S.ease('1.20s', 14) * (1 - retract)} c={C.rose} w={6} len={800} />
        <Draw d={`M256,760 L${tx - 18},${ty + 8}`} p={S.ease('2.16s', 14) * (1 - retract)} c={C.rose} w={6} len={800} />
        {/* the red timed-out branch */}
        <Draw d={`M${bx + 22},${by} C${bx + 110},${by + 5} ${bx + 150},${by + 110} ${bx + 230},${by + 115}`} p={branch} c={C.red} w={6} len={500} />
        {/* sleeping chip at the right, woken by a rose bell */}
        {S.on('27.92s') ? (
          <g opacity={S.ease('27.92s', 10)}>
            <g opacity={1 - 0.6 * sleepDim}><ChipIc x={1560} y={300} w={120} h={110} pins={4} /></g>
            {sleepDim > 0 ? <path d="M1640,210 A34,34 0 1 0 1676,250 A26,26 0 1 1 1640,210 Z" fill={C.gold} opacity={sleepDim} /> : null}
          </g>
        ) : null}
        {S.on('29.44s') ? <Bell x={1430} y={240} ring={clamp01(S.lin('29.44s', 30))} /> : null}
        {S.on('31.28s') ? <g opacity={S.ease('31.28s', 10)}><Chicken x={180} y={960} s={0.9} /></g> : null}
      </Svg>
      {/* the lamp panel inside the ring */}
      <In at="11.28s" x={RC[0] - 230} y={RC[1] - 150} w={460} h={300} from="pop">
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.07)}} />
        {lampT.map((t, i) => {
          const on = S.ease(lampK[i], 8);
          const dim = i === 2 ? 0 : pick * 0.6;
          return (
            <div key={i} style={{position: 'absolute', left: 24, top: 30 + i * 84, display: 'flex', alignItems: 'center', gap: 18, opacity: S.ease(lampK[i], 8) * (1 - dim)}}>
              <div style={{width: 40, height: 40, borderRadius: 20, border: `3px solid ${C.lilac}`, background: i === 2 && S.on('22.88s') ? '#24212f' : rgba(C.lilac, 0.25 + 0.5 * on), boxShadow: i === 2 && pick > 0 ? `0 0 0 5px ${rgba(C.gold, pick)}` : undefined}} />
              <span style={txt(28, 700, C.text)}>{t}</span>
            </div>
          );
        })}
        {S.on('32.72s') ? (
          <svg width={70} height={70} style={{position: 'absolute', right: 14, top: 10, opacity: S.ease('32.72s', 10)}}>
            <circle cx={35} cy={35} r={26} fill={rgba(C.gold, 0.12)} stroke={C.gold} strokeWidth={4} />
            <line x1={35} y1={35} x2={35} y2={17} stroke={C.gold} strokeWidth={4} strokeLinecap="round" /><line x1={35} y1={35} x2={48} y2={40} stroke={C.gold} strokeWidth={4} strokeLinecap="round" />
          </svg>
        ) : null}
      </In>
      <Illus x={RC[0] - 230} y={RC[1] + 162} at="11.28s" />
      {hg > 0 ? <svg width={80} height={90} style={{position: 'absolute', left: RC[0] + 150, top: RC[1] + 40, opacity: hg}}><Hourglass x={40} y={45} t={run} s={1.1} /></svg> : null}
      <Lb at="24.88s" d={8} x={bx + 245} y={by + 96} s={28} c={C.red}>timed out: handle it</Lb>
      {/* the three checks, in one place */}
      <In at="16.52s" x={1340} y={470} w={480}>
        <div style={{border: `2px solid ${C.line}`, borderLeft: `8px solid ${C.blue}`, borderRadius: 14, background: '#0f1218', padding: '12px 18px'}}>
          {lampT.map((t, i) => <div key={i} style={txt(26, 600, C.text, true)}>{t}</div>)}
        </div>
        <div style={{...txt(26, 700, C.dim), marginTop: 8}}>all in one place</div>
      </In>
      <Lb at="29.44s" d={8} x={1350} y={390} s={28} c={C.rose}>the one case you can't poll</Lb>
      <Lb at="32.72s" x={300} y={930} s={30} c={C.gold}>waiting for time to pass</Lb>
    </>
  );
};
