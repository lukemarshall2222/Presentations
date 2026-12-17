// Scenes for section 0: Cold open
import React from 'react';
import {rainFall} from '@remotion/effects/rain-fall';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {X, M0, Pl, V2, toS, Pitch, Ctr, Cap, Tx, lerp, clamp01, useFade} from '../motifs';

// the shared pitch: data box x -4..5, y -3.6..3.4 at 100 px per unit
export const PL: Pl = {cx: 560, cy: 590, k: 100};
export const BOX: [number, number, number, number] = [-4, -3.6, 5, 3.4];

const TAGS = ['a sensor reading', 'a click', 'a frame of video'];
const FIRST = ['0.0s', '2.48s', '3.68s', '4.48s'];

// ---------------------------------------------------------------- F01 One point at a time
export const F01: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const s1 = S.at('s1'), rainEnd = S.at('13.28s');
  // landing frame of each point: the first four on their words, the rest spread over the rain
  const land = (i: number) => i < 4 ? S.at(FIRST[i]) : Math.round(lerp(s1 + 3, rainEnd, (i - 4) / 145));
  const ghost = S.lin('9.68s', 14);
  const lastFade = S.lin('25.2s', 18, 6);
  const rainOn = S.f >= s1 - 1 && S.f <= s1 + 80;
  const rt = Math.max(0, (S.f - s1) / 30);
  const pitch = (
    <Svg style={{left: -150, top: -240}}>
      <Pitch pl={PL} box={BOX} />
      {X.map((x, i) => {
        const f0 = land(i);
        if (S.f < f0) return null;
        const t = clamp01((S.f - f0) / 7);
        const p = toS(PL, x);
        const settled = i < 4 ? lerp(1, 0.45, ghost) : lerp(1, 0.45, clamp01((S.f - f0 - 6) / 10));
        let o = settled * (i === 149 ? 1 - lastFade : 1);
        const ripple = clamp01((S.f - f0) / 14);
        return (
          <g key={i}>
            <circle cx={p[0]} cy={p[1] - (1 - t) * 40} r={6.5} fill={C.text} opacity={o * t} />
            {ripple < 1 ? <circle cx={p[0]} cy={p[1]} r={6 + 16 * ripple} fill="none" stroke={C.text} strokeWidth={2} opacity={(1 - ripple) * 0.6} /> : null}
          </g>
        );
      })}
      {S.on('25.2s') ? (() => { const p = toS(PL, X[149]); const o = S.lin('25.2s', 8) * (1 - S.lin('25.2s', 12, 20)); return <circle cx={p[0]} cy={p[1]} r={20} fill="none" stroke={C.gold} strokeWidth={3} opacity={o} />; })() : null}
    </Svg>
  );
  // the three competitors: run on from the left touchline, then take their starting spots
  const line: V2[] = [[-3.6, 0.7], [-3.6, 0], [-3.6, -0.7]];
  const run = S.ease('15.32s', 26), spot = S.ease('20.32s', 24);
  return (
    <>
      <H color={C.gold}>One point at a time</H>
      <Fx x={150} y={240} w={920} h={720} effects={rainOn ? [rainFall({time: Math.min(10, rt), drops: 220, size: 3, speed: 1500, color: '#ebe7e0', opacity: 0.75, appearance: 'soft-solid', seed: 7} as any)] : []}>
        {pitch}
      </Fx>
      {/* tags for the first points */}
      {TAGS.map((t, k) => {
        const i = k + 1, f0 = S.at(FIRST[i]);
        if (S.f < f0) return null;
        const o = clamp01((S.f - f0) / 6) * (1 - clamp01((S.f - f0 - 22) / 10));
        const p = toS(PL, X[i]);
        return <Tx key={k} x={p[0] + 22} y={p[1] - 48} s={28} w={700} c={C.text} o={o} style={{background: rgba(C.panel2, 0.92), padding: '4px 12px', borderRadius: 10, border: `2px solid ${C.line}`}}>{t}</Tx>;
      })}
      {S.on('2.48s') && !S.on('5.9s') ? <Illus x={190} y={890} at="2.48s" t="for example" /> : null}
      <Svg>
        {[0, 1, 2].map(i => {
          if (!S.on('15.32s')) return null;
          const start: V2 = [70, toS(PL, line[i])[1]];
          const a = toS(PL, line[i]), b = toS(PL, M0[i]);
          const r = clamp01(run * 1.15 - i * 0.07);
          const p: V2 = [lerp(lerp(start[0], a[0], r), b[0], spot), lerp(lerp(start[1], a[1], r), b[1], spot)];
          return <Ctr key={i} p={p} n={i + 1} r={24} o={clamp01(r * 3)} />;
        })}
      </Svg>
      {/* the caption column */}
      <Cap x={1140} y={300} at="9.68s" s={40} w={800} c={C.text}>each point seen once</Cap>
      <Cap x={1140} y={356} at="9.68s" d={6} s={40} w={800} c={C.gold}>nothing stored</Cap>
      <Cap x={1140} y={440} at="9.68s" d={14} s={30} w={500} c={C.dim} width={620}>shown for you; the learner keeps none</Cap>
      <Cap x={1140} y={530} at="13.28s" d={6} s={30} w={600} c={C.text}>150 points, computed</Cap>
      <Cap x={1140} y={620} at="15.32s" s={30} w={600} c={C.gold}>three centers take the field</Cap>
      <Cap x={1140} y={670} at="20.32s" s={30} w={500} c={C.dim} width={620}>starting near the middle</Cap>
      <Cap x={1140} y={790} at="25.2s" s={34} w={700} c={C.gold}>used once, then forgotten</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F02 Title
const COLS = [0, 1, 2, 3].map(k => 150 + 420 * k);
const SLOT = 290;
const slotY = (k: number, j: number) => {
  // round k has 8 >> k slots; each is the middle of its two feeders
  const n = 8 >> k, step = 54 * (1 << k);
  return 345 + step / 2 - 27 + j * step + 0 * n;
};
const ROUND = ['round 1', 'round 2', 'semi-final', 'final'];
const TOPIC: {t: string; at: string; c: string}[] = [
  {t: 'online k-means', at: '4.16s', c: C.gold},
  {t: 'dead units', at: '8.88s', c: C.red},
  {t: 'growing units', at: '13.36s', c: C.gold},
  {t: 'maps', at: '18.08s', c: C.violet},
];

export const F02: React.FC = () => {
  const S = useS();
  const rise = S.ease('s1', 24);
  const ts = S.sp(0, 0);
  const draw = (k: number) => S.ease('s1', 16, 14 + k * 9);
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: lerp(380, 120, rise), width: 1920, textAlign: 'center', opacity: Math.min(1, ts * 1.5), transform: `scale(${lerp(1, 0.62, rise)})`, transformOrigin: '50% 0'}}>
        <div style={{fontFamily: FONT, fontSize: 132, fontWeight: 800, color: C.text, letterSpacing: -1}}>Winner Takes All</div>
        <div style={{fontFamily: FONT, fontSize: 48, fontWeight: 500, color: C.dim, marginTop: 12, opacity: 1 - rise * 0.2}}>learning clusters one point at a time</div>
      </div>
      <Svg>
        {[0, 1, 2, 3].map(k => {
          const p = draw(k);
          if (p <= 0) return null;
          const n = 8 >> k, x0 = COLS[k], lit = S.on(TOPIC[k].at);
          const col = lit ? TOPIC[k].c : C.slate;
          const L = SLOT;
          return (
            <g key={k} opacity={lit ? 1 : 0.7}>
              {Array.from({length: n}, (_, j) => {
                const y = slotY(k, j);
                const len = L * p;
                const feeder = k < 3 && j % 2 === 0 ? (() => {
                  const y2 = slotY(k, j + 1), ym = (y + y2) / 2;
                  return <path d={`M${x0 + L},${y} H${x0 + L + 50} V${y2} H${x0 + L}`} fill="none" stroke={col} strokeWidth={3} opacity={clamp01(p * 2 - 1)} />;
                })() : null;
                const out = k < 3 && j % 2 === 0 ? (() => { const ym = (y + slotY(k, j + 1)) / 2; return <line x1={x0 + L + 50} y1={ym} x2={COLS[k + 1]} y2={ym} stroke={col} strokeWidth={3} opacity={clamp01(p * 2 - 1)} />; })() : null;
                return (
                  <g key={j}>
                    <line x1={x0} y1={y} x2={x0 + len} y2={y} stroke={col} strokeWidth={lit ? 6 : 4} strokeLinecap="round" />
                    {feeder}{out}
                  </g>
                );
              })}
              <text x={x0} y={318} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={26} letterSpacing={2} opacity={p}>{ROUND[k].toUpperCase()}</text>
            </g>
          );
        })}
      </Svg>
      {/* the rounds' boxes under the bracket */}
      {TOPIC.map((tp, k) => {
        const p = S.ease('s1', 16, 14 + k * 9);
        if (p <= 0) return null;
        const lit = S.on(tp.at), q = S.sp(tp.at, 0);
        const fin = k === 3;
        return (
          <div key={k} style={{position: 'absolute', left: COLS[k] - 10, top: 800, width: 380, height: fin ? 170 : 100, opacity: p, boxSizing: 'border-box', borderRadius: 18, border: lit ? `3px solid ${tp.c}` : `3px dashed ${rgba(C.slate, 0.5)}`, background: lit ? rgba(tp.c, 0.1) : 'transparent', display: 'flex', alignItems: 'center', padding: '0 24px', gap: 26}}>
            {lit ? <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: tp.c, opacity: Math.min(1, q * 1.5), transform: `translateY(${(1 - q) * 14}px)`}}>{tp.t}</div> : null}
            {fin && S.on('21.84s') ? (
              <svg width={130} height={130} style={{opacity: S.lin('21.84s', 10)}}>
                {[0, 1, 2].map(a => [0, 1, 2].map(b => (
                  <g key={`${a}${b}`}>
                    {a < 2 ? <line x1={20 + a * 45} y1={20 + b * 45} x2={65 + a * 45} y2={20 + b * 45} stroke={C.violet} strokeWidth={3} /> : null}
                    {b < 2 ? <line x1={20 + a * 45} y1={20 + b * 45} x2={20 + a * 45} y2={65 + b * 45} stroke={C.violet} strokeWidth={3} /> : null}
                  </g>
                )))}
                {[0, 1, 2].map(a => [0, 1, 2].map(b => <circle key={`c${a}${b}`} cx={20 + a * 45} cy={20 + b * 45} r={9} fill={C.violet} />))}
              </svg>
            ) : null}
          </div>
        );
      })}
      <Illus x={1600} y={318} at="s1" d={20} />
    </>
  );
};
