// Chapter 0, cold open: 1-1 (the tower rings, one bell stops, title) and 1-2 (the frame and the bells).
import React from 'react';
import {waves} from '@remotion/effects/waves';
import {C, FONT, MONO, rgba, useS, In, T} from '../kit';
import {Fx} from '../fx';
import {Tower, BellG, R, TW, clamp01, swingAt, mix, hump} from '../tower';

const BX = [150, 280, 410];

/** The title card used at the start and the end. */
export const TitleCard: React.FC<{at: string; x?: number; y?: number; w?: number}> = ({at, x = 360, y = 380, w = 1200}) => (
  <In at={at} x={x} y={y} w={w} from="up">
    <div style={{padding: '30px 44px', borderRadius: 24, background: rgba(C.bg, 0.92), border: `3px solid ${rgba(C.gold, 0.85)}`, color: C.text, textAlign: 'center'}}>
      <T s={88} w={800} lh={1.04} center style={{whiteSpace: 'nowrap'}}>Fixed Tasks, Fixed Rules</T>
      <T s={34} w={600} c={C.dim} center style={{marginTop: 12}}>Ravenscar and RavenSPARK</T>
    </div>
  </In>
);

/** Little houses along the street, for the town below the tower. */
const Town: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <svg width={1200} height={120} style={{position: 'absolute', left: x, top: y - 100, opacity: o, overflow: 'visible'}}>
    {[0, 1, 2, 3, 4, 5, 6, 7].map(i => {
      const hx = 30 + i * 140 + (i % 2) * 20, hw = 80 + (i % 3) * 14, hh = 46 + (i % 3) * 14;
      return (
        <g key={i}>
          <rect x={hx} y={100 - hh} width={hw} height={hh} fill={rgba('#2a2f3a', 0.7)} stroke="#6f7890" strokeWidth={2} />
          <polygon points={`${hx - 6},${100 - hh} ${hx + hw / 2},${100 - hh - 30} ${hx + hw + 6},${100 - hh}`} fill={rgba('#2a2f3a', 0.9)} stroke="#6f7890" strokeWidth={2} />
          <rect x={hx + hw / 2 - 8} y={100 - 22} width={16} height={22} fill="#11141a" />
        </g>
      );
    })}
  </svg>
);

// ---------------------------------------------------------------- 1-1 · the tower rings
export const S0001: React.FC = () => {
  const S = useS();
  const TX = 140, TY = 120, TS = 0.98;
  const ringing = S.on('ring');
  const lostAt = S.at('lose');
  const sw = (i: number) => {
    if (!ringing) return 0;
    const amp = 18 * S.lin('ring', 20);
    if (i === 1 && S.on('lose')) return swingAt(lostAt, i * 2.1, amp);
    return swingAt(S.f, i * 2.1, amp);
  };
  const dim = 1 - 0.62 * S.lin('cut', 14);
  // the three sound bands over the town, one per bell
  const bandY = [268, 343, 418];
  const flat = S.lin('lose', 30, 4);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: dim}}>
        <In at="tower" x={0} y={0} from="fade">
          <Tower x={TX} y={TY} s={TS} tick={S.f * 3} bells={BX.map((x, i) => ({x, floor: i, swing: sw(i), stopped: i === 1 && S.on('lose', 10)}))} />
          <Town x={TX + TW * TS + 40} y={TY + 850 * TS} />
        </In>
        {/* sound bands: each bell's ringing travels out over the town (waves) */}
        {ringing ? bandY.map((by, i) => {
          const amp = i === 1 ? 12 * (1 - flat) : 12;
          const o = S.lin('ring', 16, i * 6) * (i === 1 ? 1 - S.lin('lose', 26, 26) : 1);
          if (o < 0.01) return null;
          const fx = o > 0.01 ? [waves({colors: [C.blue, rgba(C.blue, 0.25)], thickness: 7, gap: 13, amplitude: Math.max(0, amp), wavelength: 130, phase: ((S.f * 7 + i * 90) % 360), offset: S.f * 3 + i * 40, angle: 0, maskToSourceAlpha: true} as any)] : [];
          return (
            <Fx key={i} x={700} y={by} w={1120} h={54} effects={fx} style={{opacity: o}}>
              <div style={{position: 'absolute', inset: 0, background: `linear-gradient(90deg, rgba(20,24,33,1) 0%, rgba(20,24,33,1) 55%, rgba(20,24,33,0) 100%)`}} />
            </Fx>
          );
        }) : null}
        <In at="lose" d={54} x={760} y={350} from="fade">
          <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.red, whiteSpace: 'nowrap'}}>stopped, and nobody heard</div>
        </In>
      </div>
      <TitleCard at="cut" />
      <In at="spark" x={360} y={640} w={1200} from="fade">
        <T s={30} w={600} c={C.dim} center>Ravenscar fixes the shape · SPARK proves the code · together: ruled out before it runs</T>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- 1-2 · the frame and the bells
export const S0002: React.FC = () => {
  const S = useS();
  const TS = 0.9, TY = 150;
  const apart = S.ease('split', 30, 6) * (1 - S.ease('meet', 30));
  const shapeX = mix(660, 300, apart), codeX = mix(660, 1100, apart);
  const glow = S.on('meet', 20) ? S.lin('meet', 14, 20) : 0;
  const code = (n: number) => (
    <div style={{display: 'flex', flexDirection: 'column', gap: 5}}>
      {[0.8, 0.55, 0.7, 0.45].slice(0, n).map((w, k) => <div key={k} style={{width: 58 * w, height: 5, borderRadius: 3, background: rgba(C.text, 0.75)}} />)}
    </div>
  );
  return (
    <>
      {/* the shape: frame, ropes, ringers, walls (no bells) */}
      <Tower x={shapeX} y={TY} s={TS} tick={S.f * 3} bells={BX.map((x, i) => ({x, floor: i, bellO: 0}))}>
        {glow > 0 ? BX.map((x, i) => <circle key={i} cx={x} cy={262} r={12 + 4 * glow} fill={rgba(C.red, 0.35 * glow)} stroke={C.red} strokeWidth={3} opacity={glow} />) : null}
      </Tower>
      {/* the code: the bells themselves, each holding a little sequential code */}
      <div style={{position: 'absolute', left: codeX, top: TY, width: TW * TS, height: 880 * TS}}>
        <svg width={TW * TS} height={880 * TS} viewBox={`0 0 ${TW} 880`} style={{overflow: 'visible'}}>
          {BX.map((x, i) => <BellG key={i} x={x} floor={i} ropeO={0} />)}
        </svg>
        {BX.map((x, i) => (
          <div key={i} style={{position: 'absolute', left: (x - 26) * TS, top: 222 * TS, color: C.text}}>{code(4)}</div>
        ))}
      </div>
      <In at="split" d={24} x={shapeX - 40} y={TY - 52} w={TW * TS + 80} from="fade" out="meet">
        <T s={30} w={800} c={C.blue} center>Ravenscar: the shape</T>
      </In>
      <In at="split" d={30} x={codeX - 40} y={TY - 52} w={TW * TS + 80} from="fade" out="meet">
        <T s={30} w={800} c={C.green} center>SPARK: the code</T>
      </In>
      <In at="meet" d={30} x={660 + 560 * TS + 30} y={TY + 220 * TS} from="left">
        <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.red}}>the gap</div>
        <T s={24} w={600} c={C.dim} style={{marginTop: 6, width: 520}}>where the concurrent shape meets the sequential code, and where Ravenscar adds run-time errors of its own</T>
      </In>
      {/* the three stops */}
      <In at="stops" x={360} y={955} w={1200} from="up">
        <div style={{display: 'flex', justifyContent: 'space-between', color: C.text}}>
          {[['allowed', C.blue], ['still wrong', C.red], ['ruled out', C.green]].map(([t, c], i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, opacity: S.lin('stops', 10, i * 8)}}>
              <svg width={34} height={36} viewBox="-40 0 80 84"><path d="M -8 2 L 8 2 L 10 10 C 30 14 30 50 36 66 L 40 74 L -40 74 L -36 66 C -30 50 -30 14 -10 10 Z" fill={rgba(c, 0.3)} stroke={c} strokeWidth={5} /></svg>
              <T s={32} w={700} c={c}>{t}</T>
            </div>
          ))}
        </div>
      </In>
    </>
  );
};
void MONO; void clamp01; void hump;
