// Scenes for section 9: Publish and subscribe (S9-1)
import React from 'react';
import {hue} from '@remotion/effects/hue';
import {C, rgba, useS, In, Svg} from '../kit';
import {Fx} from '../fx';
import {Lb, Note, Led, Nest, lerp, mix, txt} from '../motifs';

const KIND = [C.gold, '#4fe9c8', '#dcb3ff']; // gold turned through 0°, 120°, 220°
const DEG = [0, 120, 220];
const CY = 470, X0 = 380, X1 = 1840, EVERY = 16, SPEED = 10;
const READERS = [
  {x: 760, t: 'feeder', sub: 'every few hours', P: 3, kind: 0, at: '10.64s'},
  {x: 1100, t: 'egg blinker', sub: 'every second', P: 1, kind: 0, at: '10.64s'},
  {x: 1440, t: 'Sunday only', sub: 'one in seven', P: 7, kind: 2, at: '15.12s'},
  {x: 1740, t: 'new reader', sub: '', P: 2, kind: 1, at: '20.32s'},
];

const PaperEl: React.FC<{c: string}> = ({c}) => (
  <svg width={64} height={46} style={{position: 'absolute', left: 0, top: 0}}>
    <rect x={2} y={2} width={60} height={42} rx={4} fill={c} />
    <rect x={9} y={9} width={30} height={6} rx={2} fill="rgba(0,0,0,0.45)" />
    {[0, 1, 2].map(k => <rect key={k} x={9} y={20 + k * 7} width={46} height={3} rx={1} fill="rgba(0,0,0,0.3)" />)}
  </svg>
);

// S9-1: one press, many readers, then many kinds of news
export const F26: React.FC = () => {
  const S = useS();
  const F0 = S.at('7.52s');
  const hueOn = S.on('25.36s') && !S.on('25.36s', 90);
  const turned = S.on('25.36s');
  const own = S.on('29.20s');
  const papers: React.ReactNode[] = [];
  const drops: React.ReactNode[] = [];
  if (S.f >= F0) {
    const nMax = Math.floor((S.f - F0) / EVERY);
    for (let i = Math.max(0, nMax - 20); i <= nMax; i++) {
      const fi = F0 + i * EVERY;
      const x = X0 + (S.f - fi) * SPEED;
      const born = fi >= S.at('25.36s');
      const kind = born || turned ? i % 3 : 0;
      const kindNow = turned ? i % 3 : 0;
      if (x < X1 - 40) {
        papers.push(
          <Fx key={i} x={Math.round(x)} y={CY - 23} w={64} h={46} effects={hueOn && kindNow > 0 ? [hue({degrees: DEG[kindNow]})] : []}>
            <PaperEl c={hueOn ? C.gold : KIND[kind]} />
          </Fx>,
        );
      }
      READERS.forEach((r, k) => {
        if (!S.on(r.at)) return;
        const takes = own ? kindNow === r.kind : i % r.P === 0;
        if (!takes) return;
        const fPass = fi + (r.x - X0) / SPEED;
        const dt = S.f - fPass;
        if (dt < 0 || dt > 16) return;
        drops.push(<div key={`${i}-${k}`} style={{position: 'absolute', left: r.x - 22, top: lerp(CY + 10, 640, dt / 14), width: 44, height: 32, borderRadius: 3, background: own || turned ? KIND[kindNow] : C.gold, opacity: dt > 12 ? (16 - dt) / 4 : 1}} />);
      });
    }
  }
  return (
    <>
      {/* the press and the channel */}
      <In at="3.20s" x={90} y={370} w={290} h={200} from="left">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `4px solid ${C.blue}`, background: rgba(C.blue, 0.12), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
          <div style={txt(34, 800, C.blue)}>press</div>
          <div style={{...txt(24, 600, C.text), whiteSpace: 'normal', marginTop: 6}}>scheduler: time passed</div>
        </div>
      </In>
      <Svg>
        {S.on('3.68s') ? <rect x={X0} y={CY - 34} width={(X1 - X0) * S.ease('3.68s', 20)} height={68} rx={12} fill={rgba(C.teal, 0.1)} stroke={C.teal} strokeWidth={3} /> : null}
        {READERS.map((r, k) => S.on(r.at) ? (
          <g key={k} opacity={S.ease(r.at, 12, k === 1 ? 6 : 0)}>
            <rect x={r.x - 120} y={650} width={240} height={150} rx={16} fill={mix(C.bg, C.slate, 0.14)} stroke={own ? KIND[r.kind] : C.slate} strokeWidth={own ? 5 : 3} />
            {k === 0 ? <path d={`M${r.x - 40},680 L${r.x + 40},680 L${r.x + 26},740 L${r.x - 26},740 Z`} fill={mix(C.bg, C.slate, 0.3)} stroke={C.slate} strokeWidth={3} /> : null}
            {k === 1 ? <g><Nest x={r.x - 30} y={735} s={0.7} /><Led x={r.x + 40} y={720} s={0.9} lit={0} /></g> : null}
            {k === 2 ? <rect x={r.x - 30} y={680} width={60} height={60} rx={6} fill="none" stroke={C.slate} strokeWidth={3} /> : null}
            {k === 3 ? <circle cx={r.x} cy={712} r={30} fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="7 6" /> : null}
          </g>
        ) : null)}
      </Svg>
      {papers}
      {drops}
      {READERS.map((r, k) => (
        <In key={k} at={r.at} d={k === 1 ? 6 : 0} x={r.x - 130} y={810} w={260}>
          <div style={{textAlign: 'center'}}>
            <div style={txt(28, 700, C.text)}>{r.t}</div>
            {r.sub ? <div style={txt(24, 600, C.dim)}>{r.sub}</div> : null}
          </div>
        </In>
      ))}
      <Note at="5.60s" x={90} y={300} s={26}>also called observer</Note>
      {/* the press has no list of readers */}
      <In at="17.04s" x={110} y={600} w={260}>
        <div style={{border: `2px dashed ${C.dim}`, borderRadius: 10, padding: '6px 12px', ...txt(24, 600, C.dim)}}>list of readers: none</div>
        <div style={{...txt(28, 700, C.teal), marginTop: 8}}>it just sends</div>
      </In>
      <Lb at="21.36s" x={110} y={710} s={24} c={C.dim} wt={600} out="25.36s">press: unchanged</Lb>
      <Lb at="23.84s" x={X0 + 400} y={CY - 110} s={36} c={C.teal} wt={800} out="25.36s">loose coupling</Lb>
      {/* kinds of news */}
      <Lb at="25.36s" x={X0 + 60} y={CY - 110} s={30} c={C.gold}>time passed</Lb>
      <Lb at="27.04s" x={X0 + 380} y={CY - 110} s={30} c={KIND[1]}>button events</Lb>
      <Lb at="28.00s" x={X0 + 720} y={CY - 110} s={30} c={KIND[2]}>sensor readings</Lb>
      <Lb at="33.52s" x={90} y={880} s={30} c={C.text}>one kind: a scheduler</Lb>
      <Lb at="35.92s" x={90} y={930} s={30} c={C.text}>many kinds: a message system</Lb>
    </>
  );
};
