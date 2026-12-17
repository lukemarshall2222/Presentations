// Scenes for section 5: Outro
import React from 'react';
import {grayscale} from '@remotion/effects/grayscale';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Fx} from '../fx';
import {Lab, Tagl, Unit, UpdCard, Truth, Track, CORNERS, sqProj, Half, fm, cm, lerp, Tick, Cross} from '../motifs';

// ---------------------------------------------------------------- F19 The way out
const Q = {ox: 660, oy: 700, L: 260};
export const F19: React.FC = () => {
  const S = useS();
  const tilt = S.ease('9.12s', 22) * (1 - S.ease('16.48s', 20));
  const rise = S.ease('9.12s', 22, 12) * (1 - S.ease('16.48s', 20));
  const P = sqProj(Q.ox, Q.oy, Q.L, tilt, 150);
  const plIn = S.ease('10.16s', 24) * (1 - S.lin('16.48s', 12));
  const plDx = (1 - S.ease('10.16s', 24)) * -300;
  const zp = (a: number, b: number) => ((a + b - 0.5) / 2) * rise;
  const pl = [[-0.15, -0.15], [1.15, -0.15], [1.15, 1.15], [-0.15, 1.15]].map(([a, b]) => { const p = P(a, b, zp(a, b)); return [p[0] + plDx, p[1]]; });
  const top = S.on('s2') ? 1 - 0.45 * S.lin('s2', 12) : 1;
  const hand = S.on('19.28s');
  const layer = S.ease('21.96s', 18);
  const xx = 1 - layer;
  // timeline
  const TY = 900, ST = [300, 820, 1500];
  const grey = S.ease('35.60s', Math.round((38.24 - 35.60) * 30)) * (1 - S.ease('39.48s', 24));
  const fxOn = grey > 0.001;
  const trackSeg = (x0: number, x1: number) => (
    <g>
      {Array.from({length: Math.floor((x1 - x0) / 34)}, (_, i) => <line key={i} x1={x0 + 12 + i * 34} y1={TY - 16} x2={x0 + 12 + i * 34} y2={TY + 16} stroke={rgba(C.violet, 0.6)} strokeWidth={5} />)}
      <line x1={x0} y1={TY - 9} x2={x1} y2={TY - 9} stroke={C.green} strokeWidth={4} />
      <line x1={x0} y1={TY + 9} x2={x1} y2={TY + 9} stroke={C.green} strokeWidth={4} />
    </g>
  );
  const station = (x: number, k: string, c: string) => S.on(k) ? <g opacity={S.lin(k, 10)}><rect x={x - 16} y={TY - 30} width={32} height={60} rx={8} fill={C.bg} stroke={c} strokeWidth={4} /></g> : null;
  return (
    <>
      <H color={C.green}>The way out</H>
      <div style={{position: 'absolute', inset: 0, opacity: top}}>
        <Truth x={100} y={250} rh={62} s={32} cols={[{h: fm('x_1x_2') as any, v: [0, 0, 0, 1], p: S.lin('6.64s', 12), c: C.blue}, {h: 'XOR', v: [0, 1, 1, 0], p: 1}]} />
        <Svg>
          {(() => { const sq = [P(0, 0), P(1, 0), P(1, 1), P(0, 1)]; return <polygon points={sq.map(p => p.join(',')).join(' ')} fill={rgba(C.slate, 0.05)} stroke={rgba(C.slate, 0.55)} strokeWidth={3} />; })()}
          {(() => { const a = P(-0.15, 0), b = P(1.3, 0), c = P(0, -0.15), d = P(0, 1.3); return <g stroke={C.dim} strokeWidth={2.5}><line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} /><line x1={c[0]} y1={c[1]} x2={d[0]} y2={d[1]} /></g>; })()}
          {tilt > 0.01 ? (() => { const a = P(0, 0, 0), b = P(0, 0, 1.3); return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.blue} strokeWidth={3} opacity={tilt} strokeDasharray="8 6" />; })() : null}
          {rise > 0.01 ? (() => { const a = P(1, 1, 0), b = P(1, 1, rise); return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={rgba(C.paper, 0.5)} strokeWidth={3} strokeDasharray="5 5" />; })() : null}
          {plIn > 0.01 ? <polygon points={pl.map(p => p.join(',')).join(' ')} fill={rgba(C.green, 0.16 * plIn)} stroke={rgba(C.green, 0.7 * plIn)} strokeWidth={2.5} /> : null}
          {CORNERS.map(([a, b], i) => {
            const [x, y] = P(a, b, a * b * rise);
            const f = i === 1 || i === 2;
            return <g key={i}>
              <circle cx={x} cy={y} r={20} fill={f ? C.gold : C.bg} stroke={f ? C.gold : C.paper} strokeWidth={4} />
              {S.on('16.48s') ? <Tick x={x + 34} y={y - 30} o={S.lin('16.48s', 8, i * 3)} /> : null}
            </g>;
          })}
        </Svg>
        {(() => { const b = P(1.3, 0), d = P(0, 1.3), z = P(0, 0, 1.3); return <>
          <Lab x={b[0] + 8} y={b[1]} s={28} mono c={C.blue}>{fm('x_1')}</Lab>
          <Lab x={d[0]} y={d[1] - 22} a="c" s={28} mono c={C.blue}>{fm('x_2')}</Lab>
          {tilt > 0.3 ? <Lab x={z[0] - 12} y={z[1] - 6} a="r" s={28} mono c={C.blue} o={tilt}>{fm('x_1x_2')}</Lab> : null}
        </>; })()}
        <Tagl x={Q.ox} y={Q.oy + 85} t="the corner (1, 1) lifted to height 1" at="9.12s" o={tilt} />
        <Unit ix={1240} cx={1570} cy={495} ox={1720} r={60} ir={38} ls={28} ws={28} at={0}
          ins={[
            {y: 300, lab: fm('x_1'), w: '1', wAt: '10.16s', lo: xx, wo: xx},
            {y: 410, lab: fm('x_2'), w: '1', wAt: '10.16s', wd: 3, lo: xx, wo: xx},
            {y: 520, lab: S.on('6.64s') ? fm('x_1x_2') : '', at: '3.76s', w: '−2', wAt: '10.16s', wd: 6, o: xx, wo: xx},
            {y: 690, lab: '+1', c: C.slate, w: <>−<Half /></>, wAt: '10.16s', wd: 9},
          ]} />
        {layer > 0 ? <>
          <Svg>
            <g opacity={layer}>
              {[330, 510].map((y, k) => <g key={k}>
                {[300, 410].map(iy => <line key={iy} x1={1278} y1={iy} x2={1372} y2={y} stroke={rgba(C.blue, 0.5)} strokeWidth={3} />)}
                <line x1={1428} y1={y} x2={1512} y2={495 + (y - 495) * 0.3} stroke={rgba(C.violet, 0.6)} strokeWidth={3} />
                <circle cx={1400} cy={y} r={28} fill={rgba(C.violet, 0.2)} stroke={C.violet} strokeWidth={4} />
              </g>)}
            </g>
          </Svg>
          <Lab x={1400} y={330} a="c" s={24} c={C.violet} bold={700} o={layer}>Σ</Lab>
          <Lab x={1400} y={510} a="c" s={24} c={C.violet} bold={700} o={layer}>Σ</Lab>
          <Tagl x={1330} y={735} o={layer} />
        </> : null}
        {hand ? <Lab x={1240} y={575} a="c" s={24} c={C.gold} bold={700} o={xx}>chosen by hand</Lab> : null}
        <Lab x={1400} y={272} a="c" s={26} c={C.green} bold={700} at="23.68s">learned</Lab>
        <Lab x={100} y={600} s={32} mono c={C.text} bold={700} at="10.16s">y = s({fm('x_1')} + {fm('x_2')} − 2{fm('x_1x_2')} − <Half />)</Lab>
        <Lab x={100} y={670} s={28} c={C.green} bold={700} at="16.48s">all four rows right</Lab>
      </div>
      {S.on('s2') ? <div style={{position: 'absolute', inset: 0, opacity: S.lin('s2', 12)}}>
        <Svg>{trackSeg(140, ST[1])}</Svg>
        <Fx x={ST[1]} y={TY - 60} w={1800 - ST[1]} h={120} effects={fxOn ? [grayscale({amount: Math.min(1, grey)})] : []}>
          <svg width={1800 - ST[1]} height={120} viewBox={`${ST[1]} ${TY - 60} ${1800 - ST[1]} 120`}>{trackSeg(ST[1], 1790)}</svg>
        </Fx>
        <Svg>
          {station(ST[0], '29.28s', C.gold)}
          {station(ST[1], '31.24s', C.red)}
          {station(ST[2], '41.36s', C.green)}
        </Svg>
        <Lab x={ST[0]} y={840} a="c" s={32} c={C.gold} bold={800} at="29.28s">late 1950s</Lab>
        <Lab x={ST[0]} y={960} a="c" s={26} c={C.text} at="29.28s" d={6}>the perceptron's learning rule</Lab>
        <Lab x={ST[1]} y={840} a="c" s={32} c={C.red} bold={800} at="31.24s">1969</Lab>
        <Lab x={ST[1]} y={960} a="c" s={26} c={C.text} at="31.72s">Minsky and Papert: its limits, XOR among them</Lab>
        <Lab x={ST[2]} y={840} a="c" s={32} c={C.green} bold={800} at="41.36s">1980s</Lab>
        <Lab x={ST[2]} y={960} a="c" s={26} c={C.text} at="41.36s" d={4}>backpropagation</Lab>
        <Lab x={1200} y={840} a="c" s={26} c={C.dim} at="38.24s" out="39.48s">the field went quiet</Lab>
        <Tagl x={1780} y={790} t="illustration" a="r" at="s2" d={6} />
      </div> : null}
    </>
  );
};

// ---------------------------------------------------------------- F20 One neuron, one line
export const F20: React.FC = () => {
  const S = useS();
  const TY = 840;
  const xs = [560, 880, 1200, 1520];
  const trk = S.on('s1') ? S.lin('s1', 12) : 0;
  const thrown = S.on('18.08s') ? S.ease('18.08s', 10) : 0;
  const sig = xs.map((x, i) => ({x, o: 1, green: i < 3 ? 1 : 0}));
  return (
    <>
      <H color={C.green}>One Neuron, One Line</H>
      <Lab x={110} y={260} s={42} c={C.text} bold={700} at="2.00s">a weighted sum: {cm('one hyperplane', C.violet)}</Lab>
      {S.on('7.36s') ? <div style={{opacity: S.lin('7.36s', 12)}}><UpdCard x={110} y={315} s={38} /></div> : null}
      <Lab x={760} y={380} s={36} c={C.gold} bold={700} at="7.36s" d={8}>one example at a time</Lab>
      <Lab x={110} y={540} s={42} c={C.text} bold={700} at="12.48s">AND, OR: {cm('yes', C.green)}</Lab>
      {S.on('12.48s') ? <Svg><Tick x={470} y={540} s={1.2} o={S.lin('12.48s', 10, 6)} /></Svg> : null}
      <Lab x={110} y={610} s={42} c={C.text} bold={700} at="15.84s">XOR: {cm('no single line', C.red)}</Lab>
      {S.on('15.84s') ? <Svg><Cross x={640} y={610} s={1.1} o={S.lin('15.84s', 10, 6)} /></Svg> : null}
      {trk > 0 ? <div style={{position: 'absolute', inset: 0, opacity: trk}}>
        <Svg><Track y={TY} sig={sig} bx={1630} branch={1} solid={thrown} thrown={thrown} /></Svg>
        <Lab x={1590} y={935} a="r" s={30} c={C.green} bold={700} at="18.08s">a hidden layer</Lab>
        <Lab x={1590} y={980} a="r" s={30} c={C.green} bold={700} at="19.80s">and a way to train it</Lab>
        <Tagl x={100} y={TY + 40} />
      </div> : null}
    </>
  );
};
