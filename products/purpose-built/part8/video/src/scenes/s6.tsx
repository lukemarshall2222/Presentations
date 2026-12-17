// Scenes for section 6: Debouncing (S6-1 … S6-7)
import React from 'react';
import {waves} from '@remotion/effects/waves';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Ring, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Tx, Draw, ScopePanel, BOUNCE, IDEAL, traceD, traceLen, risesX, CodeCard, DelayBar, PushBtn, Ball, Insert, DropTarget, CHROME, lerp, clamp01, mix, bump} from '../motifs';

// the analog press: high, a slow sag through the band, low, a slow climb back (fractions of the time axis)
const sm = (a: number, b: number, t: number) => { const u = clamp01((t - a) / (b - a)); return u * u * (3 - 2 * u); };
export const analogV = (t: number) => {
  if (t < 0.17) return 1;
  if (t < 0.19) return lerp(1, 0.64, sm(0.17, 0.19, t));
  if (t < 0.32) return lerp(0.64, 0.36, (t - 0.19) / 0.13);
  if (t < 0.34) return lerp(0.36, 0.05, sm(0.32, 0.34, t));
  if (t < 0.665) return 0.05;
  if (t < 0.685) return lerp(0.05, 0.36, sm(0.665, 0.685, t));
  if (t < 0.815) return lerp(0.36, 0.64, (t - 0.685) / 0.13);
  if (t < 0.835) return lerp(0.64, 1, sm(0.815, 0.835, t));
  return 1;
};
const analogD = (x0: number, w: number, yH: number, yL: number, upto = 1) => {
  let d = '';
  for (let i = 0; i <= 300; i++) {
    const t = (i / 300) * upto;
    d += `${i ? 'L' : 'M'}${(x0 + t * w).toFixed(1)},${lerp(yL, yH, analogV(t)).toFixed(1)} `;
  }
  return d;
};
const READS = '1 1 1 ? ? ? 0 0 0 0 0 0 0 ? ? ? 1 1 1'.split(' ');

// ---------------------------------------------------------------- S6-1: three views of one press
export const F14: React.FC = () => {
  const S = useS();
  const PX = 100, PY = 230, PW = 1720, PH = 560;
  const TX0 = 330, TW = 1440;
  const L1 = {h: 290, l: 360}, L2 = {h: 430, l: 500}, L3 = {h: 580, l: 760};
  const xs = (t: number) => TX0 + t * TW;
  const panel = S.ease('2.92s', 14);
  // ideal: down on "ideal:", back up on "up."
  const idealP = S.on('9.04s') ? lerp(0.66, 1, S.ease('9.04s', 16)) : S.on('6.00s') ? lerp(0, 0.66, S.lin('6.00s', 70)) : 0;
  const bouncyP = S.on('15.36s') ? lerp(0.5, 1, S.lin('15.36s', 30)) : S.on('13.60s') ? lerp(0.12, 0.5, S.lin('13.60s', 30)) : S.on('11.04s') ? lerp(0, 0.12, S.lin('11.04s', 14)) : 0;
  const thr = S.ease('18.48s', 12);
  const anaP = S.on('24.48s') ? lerp(0.6, 1, S.lin('24.48s', 60)) : S.on('20.48s') ? lerp(0, 0.6, S.lin('20.48s', 100)) : 0;
  const tHi = lerp(L3.l, L3.h, 0.65), tLo = lerp(L3.l, L3.h, 0.35);
  // the waves window
  const w0 = S.at('28.16s'), wStop = S.at('34.08s'), wOff = S.at('36.0s');
  const fxOn = S.f >= w0 && S.f < wOff;
  const drift = (Math.min(S.f, wStop) - w0) * 0.7;
  const bandIn = S.on('28.16s') ? S.ease('28.16s', 14) : 0;
  const faint = S.on('34.08s') ? lerp(1, 0.45, S.ease('34.08s', 14)) : 1;
  const readRow = S.ease('30.96s', 14);
  const cellOn = (i: number) => i <= 2 ? S.on('34.96s', i * 2) : i <= 5 ? S.on('35.92s', (i - 3) * 2) : i <= 12 ? S.on('36.80s', (i - 6)) : i <= 15 ? S.on('37.68s', (i - 13) * 2) : S.on('39.04s', (i - 16) * 2);
  const sampleT = (i: number) => 0.05 + i * 0.05;
  return (
    <>
      <H color={C.gold} at="0.30s">Three views of one press</H>
      <Svg>
        {panel > 0 ? <ScopePanel x={PX} y={PY} w={PW} h={PH} o={panel} label="" /> : null}
        {panel > 0 ? (
          <g opacity={panel}>
            {[['ideal', L1], ['bouncy', L2], ['analog', L3]].map(([t, l]: any) => <text key={t} x={PX + 30} y={(l.h + l.l) / 2 + 10} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={30}>{t}</text>)}
            <line x1={PX + 20} y1={395} x2={PX + PW - 20} y2={395} stroke={rgba('#ffffff', 0.08)} strokeWidth={2} />
            <line x1={PX + 20} y1={535} x2={PX + PW - 20} y2={535} stroke={rgba('#ffffff', 0.08)} strokeWidth={2} />
          </g>
        ) : null}
        {idealP > 0 ? <Draw d={traceD(TX0, TW, L1.h, L1.l, IDEAL)} p={idealP} len={traceLen(TW, L1.h, L1.l, IDEAL)} c={C.gold} w={5} /> : null}
        {S.on('9.04s') ? <g opacity={S.ease('9.04s', 10)}><path d={`M${xs(0.16) + 4},${L1.l + 10} L${xs(0.66) - 4},${L1.l + 10}`} stroke={C.gold} strokeWidth={3} /><Tx x={xs(0.41)} y={L1.l - 12} s={24} c={C.gold} mono w={700}>50 ms</Tx></g> : null}
        {bouncyP > 0 ? <Draw d={traceD(TX0, TW, L2.h, L2.l, BOUNCE)} p={bouncyP} len={traceLen(TW, L2.h, L2.l, BOUNCE)} c={C.gold} w={4} /> : null}
        {thr > 0 ? (
          <g opacity={thr}>
            <line x1={TX0} y1={tHi} x2={TX0 + TW} y2={tHi} stroke={C.dim} strokeWidth={2} strokeDasharray="10 8" />
            <line x1={TX0} y1={tLo} x2={TX0 + TW} y2={tLo} stroke={C.dim} strokeWidth={2} strokeDasharray="10 8" />
            <text x={TX0 - 14} y={tHi + 8} fill={C.dim} fontFamily={FONT} fontSize={22} textAnchor="end">high</text>
            <text x={TX0 - 14} y={tLo + 8} fill={C.dim} fontFamily={FONT} fontSize={22} textAnchor="end">low</text>
          </g>
        ) : null}
      </Svg>
      {/* the uncertain band: drifting stripes, masked to the band */}
      {bandIn > 0 ? (
        fxOn ? (
          <Fx x={TX0} y={tHi} w={TW} h={tLo - tHi} effects={[waves({colors: ['#6b5426', '#16181d'], direction: 'horizontal', thickness: 9, gap: 0, angle: 0, offset: drift, amplitude: 5, wavelength: 260, phase: 0, maskToSourceAlpha: true})]}>
            <div style={{position: 'absolute', inset: 0, background: '#16181d', opacity: bandIn * faint}} />
          </Fx>
        ) : (
          <svg width={TW} height={tLo - tHi} style={{position: 'absolute', left: TX0, top: tHi}}>
            {Array.from({length: Math.ceil((tLo - tHi) / 18)}, (_, i) => <rect key={i} x={0} y={i * 18 + 2} width={TW} height={9} fill="#6b5426" opacity={0.45} />)}
          </svg>
        )
      ) : null}
      <Svg>
        {anaP > 0 ? <path d={analogD(TX0, TW, L3.h, L3.l, anaP)} fill="none" stroke={C.gold} strokeWidth={5} /> : null}
        {readRow > 0 ? READS.map((_, i) => <circle key={i} cx={xs(sampleT(i))} cy={lerp(L3.l, L3.h, analogV(sampleT(i)))} r={8} fill={C.gold} stroke={C.bg} strokeWidth={2} opacity={readRow} />) : null}
      </Svg>
      <Lb at="28.16s" x={TX0 + TW * 0.45} y={tHi + 4} s={26} c={C.gold} wt={800}>uncertain</Lb>
      {readRow > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 830, opacity: readRow}}>
          <div style={{position: 'absolute', left: PX, top: 14, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap'}}>reads</div>
          {READS.map((v, i) => {
            const on = cellOn(i);
            const q = v === '?';
            return (
              <div key={i} style={{position: 'absolute', left: xs(sampleT(i)) - 32, top: 0, width: 64, height: 64, boxSizing: 'border-box', borderRadius: 10, border: `2px solid ${q && on ? C.gold : C.line}`, background: on ? rgba(q ? C.gold : C.lilac, 0.12) : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: q ? C.gold : C.text}}>{on ? v : ''}</div>
            );
          })}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S6-2: don't interrupt on chatter
export const F15: React.FC = () => {
  const S = useS();
  const PX = 100, PY = 240, PW = 800, PH = 300, TX0 = PX + 30, TW = PW - 60, YH = PY + 90, YL = PY + 230;
  const rx = risesX(TX0, TW, BOUNCE);
  const away = S.on('17.28s') ? S.ease('17.28s', 16) : 0;
  const tickO = (i: number) => S.on('3.84s', i * 3) ? S.ease('3.84s', 6, i * 3) : 0;
  const isrFlash = S.on('6.40s') && !S.on('7.44s', 10) ? (Math.floor((S.f - S.at('6.40s')) / 3) % 2) : 0;
  const count = S.on('7.44s') ? 9 : S.on('6.40s') ? Math.min(9, Math.floor((S.f - S.at('6.40s')) / 3) + 1) : 0;
  // the backglass: nine jolts between "wasted" and "unstable."
  const j0 = S.at('9.00s'), j1 = S.at('12.80s');
  const jolt = S.f >= j0 && S.f < j1 + 10 ? Math.sin(((S.f - j0) / ((j1 - j0) / 9)) * Math.PI * 2) * 8 * (1 - clamp01((S.f - j1) / 10)) : 0;
  const swing = S.on('9.00s') ? clamp01((S.f - j0) / (j1 - j0)) : 0;
  const bobA = Math.sin((S.f - j0) / 5) * 28 * swing * (S.on('15.12s') ? 1 - S.ease('15.12s', 14) : 1);
  const tilt = S.on('12.80s') && !S.on('15.12s');
  const meter = S.on('9.44s') ? S.ease('9.44s', 60) : 0;
  const ghosts = S.on('10.16s') ? Math.min(9, Math.floor((S.f - S.at('10.16s')) / 3) + 1) : 0;
  const BG = {x: 1000, y: 240, w: 820, h: 440};
  // s3: the debounce idea
  const DX = 1000, DW = 820, DY = 300;
  const dots = S.on('20.56s') ? Math.min(12, Math.floor((S.f - S.at('20.56s')) / 4) + 1) : 0;
  const dotT = (i: number) => 0.1 + i * 0.07;
  const sw5 = [{x: 520, long: false}, {x: 920, long: false}, {x: 1320, long: true}];
  return (
    <>
      <H color={C.rose} at="0.30s">Don't interrupt on chatter</H>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.55 * away}}>
        <Svg>
          {S.on('2.24s') ? <ScopePanel x={PX} y={PY} w={PW} h={PH} o={S.ease('2.24s', 12)} /> : null}
          {S.on('2.24s') ? <Draw d={traceD(TX0, TW, YH, YL, BOUNCE)} p={S.lin('2.24s', 20)} len={traceLen(TW, YH, YL, BOUNCE)} c={C.gold} w={4} /> : null}
          {rx.map((x, i) => tickO(i) > 0 ? <g key={i} opacity={tickO(i)}><line x1={x} y1={YH - 40} x2={x} y2={YH - 12} stroke={C.rose} strokeWidth={4} /><Tx x={x} y={YH - 48} s={22} c={C.rose} mono w={700}>{i + 1}</Tx></g> : null)}
        </Svg>
        {S.on('6.40s') ? (
          <In at="6.40s" x={PX} y={PY + PH + 30} w={340} h={100} from="pop">
            <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 16, border: `3px solid ${C.rose}`, background: rgba(C.rose, 0.12 + 0.4 * isrFlash), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.rose}}>ISR <span style={{color: C.text}}>× {count}</span></div>
          </In>
        ) : null}
      </div>
      {/* the backglass and its tilt bob */}
      {S.on('9.00s') && !S.on('18.24s', 8) ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.ease('9.00s', 10) * (1 - S.lin('18.24s', 8)), transform: `translateX(${jolt}px)`}}>
          <Svg>
            <rect x={BG.x} y={BG.y} width={BG.w} height={BG.h} rx={20} fill="#12151b" stroke={C.slate} strokeWidth={4} />
            {/* cycles meter */}
            <text x={BG.x + 40} y={BG.y + 60} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={26}>cycles</text>
            <rect x={BG.x + 40} y={BG.y + 76} width={300} height={26} rx={13} fill={rgba(C.dim, 0.12)} stroke={rgba(C.dim, 0.5)} strokeWidth={2} />
            <rect x={BG.x + 40} y={BG.y + 76} width={300 * meter} height={26} rx={13} fill={C.dim} />
            {/* phantom press lamps */}
            <text x={BG.x + 40} y={BG.y + 160} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={26}>presses</text>
            {Array.from({length: 9}, (_, i) => <Insert key={i} x={BG.x + 60 + i * 42} y={BG.y + 200} r={16} c={C.rose} lit={i < ghosts ? (i === 0 ? 1 : 0.55) : 0} />)}
            {/* the tilt bob */}
            <circle cx={BG.x + 620} cy={BG.y + 230} r={70} fill="none" stroke={CHROME} strokeWidth={4} />
            <g transform={`rotate(${bobA} ${BG.x + 620} ${BG.y + 70})`}>
              <line x1={BG.x + 620} y1={BG.y + 70} x2={BG.x + 620} y2={BG.y + 230} stroke={CHROME} strokeWidth={4} />
              <circle cx={BG.x + 620} cy={BG.y + 230} r={20} fill={rgba(CHROME, 0.6)} stroke={CHROME} strokeWidth={3} />
            </g>
            <rect x={BG.x + 500} y={BG.y + 330} width={240} height={70} rx={12} fill={tilt ? C.red : '#2a1d20'} stroke={C.red} strokeWidth={3} />
            <text x={BG.x + 620} y={BG.y + 380} fill={tilt ? C.bg : rgba(C.red, 0.5)} fontFamily={FONT} fontWeight={800} fontSize={44} textAnchor="middle" letterSpacing={6}>TILT</text>
          </Svg>
          <Illus x={BG.x + 40} y={BG.y + BH_ILL} />
        </div>
      ) : null}
      <Lb at="12.80s" out="18.24s" x={1000} y={700} s={28} c={C.red}>wasted cycles · phantom presses · possible instability</Lb>
      <Lb at="16.16s" out="18.24s" x={1000} y={752} s={30} c={C.text} wt={700}>back to polling, on purpose</Lb>
      {/* s3: debouncing */}
      <Lb at="18.24s" d={6} x={DX} y={240} s={44} c={C.blue} wt={800}>debouncing</Lb>
      <Svg>
        {S.on('20.56s') ? (
          <g opacity={S.ease('20.56s', 10)}>
            <path d={analogD(DX, DW, DY + 60, DY + 200)} fill="none" stroke={rgba(C.gold, 0.7)} strokeWidth={4} />
            {Array.from({length: dots}, (_, i) => <circle key={i} cx={DX + dotT(i) * DW} cy={lerp(DY + 200, DY + 60, analogV(dotT(i)))} r={9} fill={C.gold} />)}
          </g>
        ) : null}
        {S.on('22.32s') ? <g opacity={S.ease('22.32s', 10)}><rect x={DX + dotT(4) * DW} y={DY + 236} width={(dotT(9) - dotT(4)) * DW} height={18} rx={9} fill={rgba(C.gold, 0.4)} stroke={C.gold} strokeWidth={2} /></g> : null}
        {S.on('25.76s') ? <line x1={DX + dotT(4) * DW - 10} y1={DY + 218} x2={DX + dotT(4) * DW - 10 + S.ease('25.76s', 10) * (dotT(7) - dotT(4) + 0.03) * DW} y2={DY + 218} stroke={C.green} strokeWidth={4} /> : null}
        {S.on('26.20s') ? <g opacity={S.ease('26.20s', 8)}><path d={`M${DX + dotT(4) * DW - 12},${DY + 30} L${DX + dotT(4) * DW - 12},${DY + 14} L${DX + dotT(8) * DW + 12},${DY + 14} L${DX + dotT(8) * DW + 12},${DY + 30}`} fill="none" stroke={C.green} strokeWidth={4} /></g> : null}
        {S.on('27.72s') ? <Arrow x1={DX + dotT(8) * DW + 30} y1={DY + 14} x2={DX + DW - 10} y2={DY + 14} at="27.72s" color={C.green} w={4} /> : null}
      </Svg>
      <Lb at="22.32s" d={6} x={DX + dotT(4) * DW} y={DY + 262} s={26} c={C.gold}>time to respond: several samples</Lb>
      <Lb at="27.72s" d={8} x={DX + DW - 130} y={DY - 30} s={24} c={C.green}>tell the rest</Lb>
      {[['30.48s', 'raw'], ['31.76s', 'counter'], ['32.48s', 'debounced']].map(([k, t], i) => (
        <In key={t} at={k} x={DX + i * 280} y={DY + 320} w={250} h={70} from="left">
          <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 14, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>{t}</div>
        </In>
      ))}
      {/* s5: switches differ */}
      <Svg>
        {S.on('34.72s') ? (
          <g opacity={S.ease('34.72s', 10)}>
            <rect x={120} y={800} width={110} height={140} rx={8} fill={rgba(C.text, 0.06)} stroke={C.dim} strokeWidth={3} />
            {[0, 1, 2, 3, 4].map(i => <line key={i} x1={140} y1={835 + i * 20} x2={i === 4 ? 180 : 210} y2={835 + i * 20} stroke={C.dim} strokeWidth={3} />)}
            <Tx x={175} y={975} s={24} c={C.dim}>datasheet</Tx>
            <PushBtn x={340} y={880} s={0.9} />
          </g>
        ) : null}
        {sw5.map((w, i) => S.on('35.76s', i * 4) ? (
          <g key={i} opacity={S.ease('35.76s', 10, i * 4)}>
            <PushBtn x={w.x} y={900} s={0.7} label={false} />
            <path d={traceD(w.x + 60, 260, 830, 900, w.long ? [0.2, 0.26, 0.3, 0.36, 0.4, 0.46, 0.5, 0.56, 0.6, 0.66, 0.7] : [0.2, 0.26, 0.3, 0.34, 0.38])} fill="none" stroke={C.gold} strokeWidth={3} />
          </g>
        ) : null)}
        {S.on('38.40s') ? <g opacity={S.ease('38.40s', 8)}><path d={`M480,800 L480,786 L1260,786 L1260,800`} fill="none" stroke={C.text} strokeWidth={3} /></g> : null}
      </Svg>
      <Illus x={1600} y={960} t="illustration" at="35.76s" />
      <Lb at="38.40s" x={600} y={740} s={28} c={C.text}>don't size from two buttons</Lb>
    </>
  );
};
const BH_ILL = 400;

// ---------------------------------------------------------------- S6-3: pause: how long is a key down?
export const F16: React.FC = () => {
  const S = useS();
  const BX = 100, BW = 1720, BY = 700, BH = 64;
  const slots = S.on('24.19s') ? S.ease('24.19s', 14) : 0;
  const lift = S.on('25.83s') ? S.ease('25.83s', 20) : 0;
  const split = S.on('28.03s') ? S.ease('28.03s', 14) : 0;
  const keyDown = S.on('34.83s') && !S.on('34.83s', 15) ? 1 : 0;
  const slotW = BW / 10;
  return (
    <>
      <H color={C.gold} at="0.30s">How long is a key down?</H>
      <Svg>
        {S.on('3.04s') ? (
          <g opacity={S.ease('3.04s', 12)}>
            {/* keyboard */}
            <rect x={100} y={280} width={400} height={170} rx={16} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={3} />
            {[0, 1, 2].map(r => Array.from({length: 8 - r}, (_, i) => {
              const hl = r === 1 && i === 3;
              return <rect key={r + '-' + i} x={120 + r * 18 + i * 46} y={300 + r * 46 + (hl ? keyDown * 6 : 0)} width={38} height={36} rx={6} fill={hl && keyDown ? rgba(C.gold, 0.6) : rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={2} />;
            }))}
            {/* stopwatch */}
            <circle cx={600} cy={380} r={60} fill="none" stroke={C.gold} strokeWidth={5} />
            <rect x={588} y={302} width={24} height={14} rx={3} fill={C.gold} />
            <line x1={600} y1={380} x2={600} y2={336} stroke={C.gold} strokeWidth={5} strokeLinecap="round" />
          </g>
        ) : null}
      </Svg>
      <Lb at="5.44s" x={720} y={270} s={32} c={C.text} wt={600}>a fast typist: 120 words a minute</Lb>
      <Lb at="7.28s" x={720} y={320} s={32} c={C.text} wt={600}>5 characters a word</Lb>
      <Lb at="10.24s" x={720} y={370} s={32} c={C.text} wt={600}>each key down about half the time</Lb>
      <Lb at="12.64s" x={720} y={430} s={40} c={C.gold} wt={800}>How long is a key held down?</Lb>
      <Lb at="19.07s" x={100} y={530} s={36} c={C.gold} mono>120 × 5 = 600 keys/min</Lb>
      <Lb at="22.51s" x={100} y={590} s={36} c={C.gold} mono>600 / 60 = 10 keys/s</Lb>
      <Lb at="25.83s" d={10} x={1000} y={530} s={36} c={C.gold} mono>one key per 100 ms</Lb>
      <Lb at="28.99s" x={1000} y={586} s={46} c={C.gold} mono>down half: 50 ms</Lb>
      <Svg>
        {slots > 0 ? (
          <g opacity={slots}>
            <text x={BX} y={BY - 14} fill={C.dim} fontFamily={MONO} fontSize={24}>1 s</text>
            {Array.from({length: 10}, (_, i) => {
              const sel = i === 3;
              return (
                <g key={i} opacity={sel ? 1 - 0.7 * lift : 1}>
                  <rect x={BX + i * slotW + 4} y={BY} width={slotW - 8} height={BH} rx={8} fill={rgba(C.gold, 0.12)} stroke={C.gold} strokeWidth={2} />
                  <rect x={BX + i * slotW + slotW / 2 - 18} y={BY + 14} width={36} height={34} rx={6} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={2} />
                </g>
              );
            })}
          </g>
        ) : null}
        {lift > 0 ? (
          <g>
            <rect x={lerp(BX + 3 * slotW + 4, BX, lift)} y={lerp(BY, 810, lift)} width={lerp(slotW - 8, BW, lift)} height={lerp(BH, 100, lift)} rx={12} fill={rgba(C.gold, 0.1)} stroke={C.gold} strokeWidth={3} />
            {split > 0 ? (
              <g opacity={split}>
                <rect x={BX} y={810} width={BW / 2} height={100} rx={12} fill={rgba(C.gold, 0.45)} />
                <line x1={BX + BW / 2} y1={810} x2={BX + BW / 2} y2={910} stroke={C.gold} strokeWidth={3} strokeDasharray="8 6" />
                <text x={BX + BW / 4} y={872} fill={C.text} fontFamily={FONT} fontWeight={800} fontSize={34} textAnchor="middle">down</text>
                <text x={BX + BW * 0.75} y={872} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={34} textAnchor="middle">up</text>
              </g>
            ) : null}
          </g>
        ) : null}
      </Svg>
      <Lb at="31.87s" x={100} y={940} s={32} c={C.text} wt={700}>a button must see a 50 ms press</Lb>
      <Ring x={1760} y={190} />
    </>
  );
};

// ---------------------------------------------------------------- S6-4: sizing the debounce
export const F17: React.FC = () => {
  const S = useS();
  const X0 = 180, X1 = 1740, T0 = -5, T1 = 65;
  const tx = (ms: number) => X0 + ((ms - T0) / (T1 - T0)) * (X1 - X0);
  const AY = 660, YH = 380, YL = 540;
  const axis = S.ease('0.40s', 14);
  const ring = S.on('2.16s') ? S.ease('2.16s', 12) : 0;
  const press = S.on('6.72s') ? S.ease('6.72s', 20) : 0;
  const ticks = [5, 15, 25, 35, 45, 55];
  const tickO = (i: number) => S.on('13.36s', i * 3) ? S.ease('13.36s', 8, i * 3) : 0;
  // the sampling window
  const win5 = S.on('18.00s') && !S.on('28.20s');
  const slide = S.on('23.36s') ? S.ease('23.36s', 24) : 0;
  const w5a = lerp(5, 15, slide);
  const over = slide >= 1;
  const win3 = S.on('28.20s') ? S.ease('28.20s', 14) : 0;
  const ringLit = S.on('31.44s') ? S.ease('31.44s', 10) : 0;
  const two = S.on('32.40s');
  const winBox = (a: number, b: number, col: string, redEnd = false) => (
    <g>
      <rect x={tx(a) - 22} y={YH - 60} width={tx(b) - tx(a) + 44} height={YL - YH + 110} rx={16} fill={rgba(col, 0.06)} stroke={col} strokeWidth={4} />
      {redEnd ? <rect x={tx(b) - 22} y={YH - 60} width={44} height={YL - YH + 110} rx={14} fill={rgba(C.red, 0.25)} stroke={C.red} strokeWidth={4} /> : null}
    </g>
  );
  // the chatter at the press's start
  let chat = `M${tx(T0)},${YH} L${tx(0)},${YH}`;
  if (press > 0) {
    const pts = [0, 1.5, 3, 4.2, 5.8, 7, 8.4, 9.6, 11, 12.5];
    pts.forEach((p, i) => { chat += ` L${tx(p)},${i % 2 ? YH + 40 : YL} L${tx(p)},${i % 2 ? YL : YH + 40}`; });
    chat += ` L${tx(12.5)},${YL} L${tx(50)},${YL} L${tx(50)},${YH} L${tx(T1)},${YH}`;
  } else chat += ` L${tx(T1)},${YH}`;
  return (
    <>
      <H color={C.gold} at="0.20s">Sizing the debounce</H>
      <Svg>
        <g opacity={axis}>
          <line x1={X0} y1={AY} x2={X1} y2={AY} stroke={C.gold} strokeWidth={3} />
          {[-5, 0, 5, 15, 25, 35, 45, 50, 55, 65].map(v => <g key={v}><line x1={tx(v)} y1={AY - 8} x2={tx(v)} y2={AY + 8} stroke={C.gold} strokeWidth={3} /><text x={tx(v)} y={AY + 36} fill={C.dim} fontFamily={MONO} fontSize={22} textAnchor="middle">{v}</text></g>)}
          <text x={X1 + 20} y={AY + 8} fill={C.dim} fontFamily={MONO} fontSize={22}>ms</text>
        </g>
        {ring > 0 ? <rect x={tx(0)} y={YH - 10} width={tx(12.5) - tx(0)} height={YL - YH + 20} fill={rgba(C.gold, 0.1 + 0.25 * ringLit)} stroke={rgba(C.gold, 0.5)} strokeWidth={2} strokeDasharray="6 5" opacity={ring} /> : null}
        {ring > 0 ? Array.from({length: 7}, (_, i) => <line key={i} x1={tx(0) + i * 42} y1={YL + 10} x2={tx(0) + i * 42 + 40} y2={YH - 10} stroke={rgba(C.gold, 0.25 + 0.3 * ringLit)} strokeWidth={2} opacity={ring} />) : null}
        <path d={chat} fill="none" stroke={C.gold} strokeWidth={5} opacity={axis} />
        {S.on('9.04s') ? <g opacity={S.ease('9.04s', 10)}><path d={`M${tx(12.5)},${YH - 70} L${tx(12.5)},${YH - 84} L${tx(50)},${YH - 84} L${tx(50)},${YH - 70}`} fill="none" stroke={C.gold} strokeWidth={4} /><Tx x={(tx(12.5) + tx(50)) / 2} y={YH - 98} s={30} c={C.gold} w={800} mono>37.5 ms steady</Tx></g> : null}
        {ticks.map((t, i) => tickO(i) > 0 ? <line key={t} x1={tx(t)} y1={YH - 40} x2={tx(t)} y2={AY} stroke={C.text} strokeWidth={3} strokeDasharray="8 7" opacity={tickO(i) * 0.8} /> : null)}
        {S.on('3.20s') ? <g opacity={S.ease('3.20s', 10)}><rect x={(tx(0) + tx(12.5)) / 2 - 100} y={YL + 24} width={200} height={32} rx={6} fill={C.bg} /><Tx x={(tx(0) + tx(12.5)) / 2} y={YL + 46} s={24} c={C.gold} w={700}>12.5 ms ringing</Tx></g> : null}
        {win5 ? <g opacity={S.ease('18.00s', 10)}>{winBox(w5a, w5a + 40, over ? C.text : C.text, over)}</g> : null}
        {win3 > 0 ? <g opacity={win3}>{winBox(15, 35, S.on('30.24s') ? C.green : C.text)}</g> : null}
        {two ? <g opacity={S.ease('32.40s', 10)}><rect x={tx(1) - 4} y={YH + 4} width={tx(11) - tx(1) + 8} height={YL - YH - 8} rx={8} fill="none" stroke={C.rose} strokeWidth={4} /><line x1={tx(1)} y1={YH + 10} x2={tx(1)} y2={YL - 10} stroke={C.rose} strokeWidth={3} /><line x1={tx(11)} y1={YH + 10} x2={tx(11)} y2={YL - 10} stroke={C.rose} strokeWidth={3} /></g> : null}
      </Svg>
      <Lb at="14.88s" x={tx(5)} y={AY + 60} s={28} c={C.text} wt={600}>10 ms apart: 100 Hz</Lb>
      {win5 && S.on('21.44s') ? <Lb at="21.44s" x={tx(w5a) + (tx(w5a + 40) - tx(w5a)) / 2 - 60} y={YL + 66} s={30} c={C.text} mono style={{background: C.bg, padding: '0 8px'}}>40 ms</Lb> : null}
      {win5 && S.on('26.28s') ? <Lb at="26.28s" x={tx(5)} y={AY + 110} s={32} c={C.red}>✗ five can miss the shortest presses</Lb> : null}
      {S.on('29.36s') ? <Lb at="29.36s" x={(tx(15) + tx(35)) / 2 - 50} y={YL + 66} s={30} c={S.on('30.24s') ? C.green : C.text} mono style={{background: C.bg, padding: '0 8px'}}>20 ms</Lb> : null}
      {S.on('30.24s') ? <Lb at="30.24s" x={tx(5)} y={AY + 110} s={32} c={C.green}>✓ three fit</Lb> : null}
      {two ? <Lb at="32.40s" x={90} y={YH - 92} s={26} c={C.rose}>ringing covers 2 samples at most</Lb> : null}
      <Lb at="34.72s" x={tx(5) + 230} y={AY + 110} s={32} c={C.rose}>it can't fake three</Lb>
      {/* the trade-off strip */}
      <Svg>
        {S.on('37.84s') ? (
          <g opacity={S.ease('37.84s', 10)}>
            <rect x={400} y={900} width={1120} height={22} rx={11} fill={rgba(C.text, 0.08)} />
            <rect x={400} y={900} width={140} height={22} rx={11} fill={C.red} />
            {S.on('39.68s') ? <g opacity={S.ease('39.68s', 8)}><rect x={1380} y={900} width={140} height={22} rx={11} fill={C.gold} /><circle cx={960} cy={911} r={18} fill={C.text} /></g> : null}
          </g>
        ) : null}
      </Svg>
      <Lb at="37.84s" x={400} y={940} s={28} c={C.red}>cost of being wrong</Lb>
      <Lb at="39.68s" x={1290} y={940} s={28} c={C.gold}>cost of being slow</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S6-5: the debounce counter
const READ = ['read button:', '  if raw reading is the same as debounced button value,', '    reset the counter (to 5)', '  else', '    decrement the counter', '    if the counter is zero,', '      set debounced button value to raw reading', '      set changed to true', '      reset the counter (to 5)'];
export const F18: React.FC = () => {
  const S = useS();
  // counter value over time
  let cnt = 5;
  if (S.on('13.28s')) cnt = 4;
  if (S.on('15.52s')) cnt = Math.max(0, 4 - Math.floor((S.f - S.at('15.52s')) / 18) - 1);
  if (S.on('15.52s') && S.f >= S.at('15.52s', 18 * 4)) cnt = 0;
  if (S.on('20.80s')) cnt = 5;
  const refill = S.on('10.96s') ? bump(S.lin('10.96s', 16)) : 0;
  const raw = S.on('12.52s') ? 0 : 1;
  const pour = S.on('18.52s') ? S.ease('18.52s', 20) : 0;
  const deb = pour >= 1 ? 0 : 1;
  const same = raw === deb;
  const lit = (i: number) => {
    const ks: [string, number[]][] = [['3.20s', [1]], ['9.16s', [2]], ['13.28s', [3, 4]], ['15.52s', [5]], ['18.52s', [6]], ['20.80s', [8]], ['23.28s', [7]]];
    let cur: number[] = [];
    ks.forEach(([k, l]) => { if (S.on(k)) cur = l; });
    if (S.on('24.80s')) cur = [];
    return cur.includes(i) ? 1 : 0;
  };
  const LX = 1180, DX = 1600, LY = 390;
  const lamp = (x: number, v: number, label: string, dim = 0) => (
    <g>
      <circle cx={x} cy={LY} r={74} fill={v ? rgba(C.lilac, 0.45 * (1 - dim)) : '#1d2028'} stroke={C.lilac} strokeWidth={4} />
      <text x={x} y={LY + 22} fill={C.text} fontFamily={MONO} fontWeight={800} fontSize={62} textAnchor="middle" opacity={1 - 0.5 * dim}>{v}</text>
      <text x={x} y={LY + 120} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={28} textAnchor="middle">{label}</text>
    </g>
  );
  const dimDeb = S.on('26.56s') ? S.ease('26.56s', 12) : 0;
  const chPulse = S.on('26.56s') ? bump(S.lin('26.56s', 24)) : 0;
  return (
    <>
      <H color={C.blue} at="0.20s">The debounce counter</H>
      <CodeCard at="0.40s" x={80} y={240} w={1000} s={26} lines={READ.map(t => ({t}))} lit={lit} focus={S.on('3.20s') && !S.on('24.80s') ? 1 : 0} />
      <Svg>
        {S.on('3.20s') ? (
          same ? <line x1={LX + 80} y1={LY} x2={DX - 80} y2={LY} stroke={S.on('6.88s') ? C.green : C.dim} strokeWidth={5} opacity={S.ease('3.20s', 10)} />
            : <g><line x1={LX + 80} y1={LY} x2={(LX + DX) / 2 - 20} y2={LY - 14} stroke={C.red} strokeWidth={5} /><line x1={(LX + DX) / 2 + 20} y1={LY + 14} x2={DX - 80} y2={LY} stroke={C.red} strokeWidth={5} /></g>
        ) : null}
        {pour > 0 && pour < 1 ? <circle cx={lerp(LX + 80, DX - 80, pour)} cy={LY} r={14} fill={C.lilac} /> : null}
        <g opacity={S.ease('0.40s', 12, 6)}>
          {lamp(LX, raw, 'raw')}
          {lamp(DX, deb, 'debounced', dimDeb)}
        </g>
        {/* the counter box: five notches */}
        <g opacity={S.ease('0.40s', 12, 10)}>
          <text x={LX - 70} y={640} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={28}>counter</text>
          {[0, 1, 2, 3, 4].map(i => <rect key={i} x={LX - 70 + i * 66} y={660} width={58} height={70} rx={8} fill={i < cnt ? rgba(C.lilac, 0.5 + 0.4 * refill) : 'transparent'} stroke={C.lilac} strokeWidth={3} />)}
          <text x={LX + 290} y={714} fill={C.text} fontFamily={MONO} fontWeight={800} fontSize={52}>{cnt}</text>
        </g>
      </Svg>
      {S.on('23.28s') ? (
        <In at="23.28s" x={LX - 70} y={770} w={420} h={80} from="left">
          <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 14, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.15 + 0.4 * chPulse), boxShadow: chPulse > 0 ? `0 0 ${40 * chPulse}px ${rgba(C.lilac, 0.8)}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>changed = <span style={{color: C.green, marginLeft: 12}}>true</span></div>
        </In>
      ) : null}
      <Lb at="24.80s" x={80} y={890} s={32} c={C.text} wt={700}>As with the rising-edge interrupt, the change matters more than the state.</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S6-6: pause: when does it flip?
const RAW = [1, 0, 1, 0, 0, 0, 0, 0, 0];
const KEYS = ['18.03s', '19.31s', '22.27s', '26.43s', '27.27s', '27.95s', '28.51s', '30.59s', '32.11s'];
const CNT = [5, 4, 5, 4, 3, 2, 1, 0, 5];
export const F19: React.FC = () => {
  const S = useS();
  const CX = (i: number) => 330 + i * 130;
  const cellsIn = S.ease('4.88s', 12);
  const valOn = (i: number) => i === 0 ? S.on('6.72s') : i === 1 ? S.on('7.44s') : i === 2 ? S.on('8.24s') : S.on('9.52s', (i - 3) * 2);
  // the cursor walks the samples after the pause
  let cur = -1;
  KEYS.forEach((k, i) => { if (S.on(k)) cur = i; });
  if (S.on('32.11s')) cur = 8;
  // the bank
  let standing = 5;
  if (S.on('19.31s')) standing = 4;
  if (S.on('24.51s')) standing = 5;
  ['26.43s', '27.27s', '27.95s', '28.51s', '30.59s'].forEach(k => { if (S.on(k)) standing -= 1; });
  if (S.on('32.11s')) standing = 5;
  const flash = Math.max(S.on('24.51s') ? bump(S.lin('24.51s', 18)) : 0, S.on('32.11s') ? bump(S.lin('32.11s', 18)) : 0);
  const deb = S.on('32.11s') ? 0 : 1;
  const tgtX = (i: number) => 420 + i * 150;
  const glitch = S.on('37.11s') ? bump(S.lin('37.11s', 24)) : 0;
  return (
    <>
      <H color={C.lilac} at="0.20s">When does it flip?</H>
      <Svg>
        {S.on('2.24s') ? (
          <g opacity={S.ease('2.24s', 12)}>
            {[0, 1, 2, 3, 4].map(i => {
              const isDown = i >= standing;
              return <DropTarget key={i} x={tgtX(i)} y={390} w={100} h={120} down={isDown ? 1 : 0} flash={flash} />;
            })}
          </g>
        ) : null}
        {S.on('4.00s') ? <g opacity={S.ease('4.00s', 10)}><Insert x={1250} y={330} r={46} c={C.lilac} lit={deb ? 0.85 : 0.15} /></g> : null}
      </Svg>
      <Lb at="2.24s" d={6} x={300} y={410} s={30} c={C.lilac} mono>counter = {standing}</Lb>
      <Illus x={420 + 4 * 150 + 70} y={240} t="illustration" at="2.24s" />
      <Lb at="4.00s" x={1320} y={310} s={34} c={C.text} mono>debounced: {deb}</Lb>
      {/* the sample row */}
      {cellsIn > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: cellsIn}}>
          <div style={{position: 'absolute', left: 100, top: 510, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}>raw</div>
          <div style={{position: 'absolute', left: 100, top: 610, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}>counter</div>
          {RAW.map((v, i) => {
            const at = cur === i;
            const g = i === 1 ? glitch : 0;
            return (
              <React.Fragment key={i}>
                <div style={{position: 'absolute', left: CX(i) - 50, top: 460, width: 100, textAlign: 'center', fontFamily: MONO, fontSize: 24, color: C.dim}}>s{i + 1}</div>
                <div style={{position: 'absolute', left: CX(i) - 50, top: 494, width: 100, height: 72, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${at ? C.gold : C.lilac}`, background: rgba(g > 0 ? C.rose : C.lilac, 0.1 + 0.4 * g), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text}}>{valOn(i) ? v : ''}</div>
                <div style={{position: 'absolute', left: CX(i) - 50, top: 572, width: 100, textAlign: 'center', fontFamily: MONO, fontSize: 22, color: C.dim}}>{(i + 1) * 10} ms</div>
                {cur >= i ? <div style={{position: 'absolute', left: CX(i) - 50, top: 606, width: 100, textAlign: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: i === 7 ? C.gold : C.lilac}}>{CNT[i]}</div> : null}
              </React.Fragment>
            );
          })}
        </div>
      ) : null}
      <Svg>
        {S.on('34.75s') && S.on('35.19s') ? <g opacity={S.ease('35.19s', 10)}><path d={`M${CX(3) - 50},${676} L${CX(3) - 50},${690} L${CX(7) + 50},${690} L${CX(7) + 50},${676}`} fill="none" stroke={C.gold} strokeWidth={4} /></g> : null}
        {S.on('40.27s') ? <path d={`M${CX(2)},${494} C${CX(2)},${440} ${tgtX(2)},${460} ${tgtX(2)},${400}`} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="6 6" opacity={S.ease('40.27s', 8)} /> : null}
        {S.on('33.87s') ? <g opacity={S.ease('33.87s', 8)}><Insert x={CX(7)} y={760} r={26} c={C.rose} lit={1} /></g> : null}
      </Svg>
      <Lb at="35.19s" x={CX(3) - 50} y={700} s={26} c={C.gold}>the fifth 0 in a row</Lb>
      <Lb at="33.87s" x={CX(7) + 40} y={740} s={28} c={C.rose} mono>changed = true</Lb>
      {S.on('12.88s') ? (
        <In at="12.88s" x={300} y={830} w={1040} h={100} from="fade">
          <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 18, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.08), display: 'flex', alignItems: 'center', padding: '0 28px', fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text}}>
            At which sample does&nbsp;<span style={{fontFamily: MONO, color: C.lilac}}>debounced</span>&nbsp;become 0?
          </div>
        </In>
      ) : null}
      <Lb at="18.03s" x={1380} y={850} s={44} c={C.green} mono>s8 · 80 ms</Lb>
      <Ring x={1760} y={190} />
    </>
  );
};

// ---------------------------------------------------------------- S6-7: the main loop acts on release
const MAIN3 = ['main loop:', '  if time to read button,', '    read button', '  if button changed and button is no longer pressed,', '    set button changed to false', '    set the delay period (reset or halve it)', '  if time to toggle the LED,', '    toggle LED', 'repeat'];
export const F20: React.FC = () => {
  const S = useS();
  const lit = (i: number) => {
    const ks: [string, number[]][] = [['2.64s', [1, 2]], ['4.44s', [3]], ['6.40s', [4]], ['8.56s', [5]], ['11.32s', [6, 7]], ['13.0s', []], ['21.12s', [3]], ['24.48s', []]];
    let cur: number[] = [];
    ks.forEach(([k, l]) => { if (S.on(k)) cur = l; });
    return cur.includes(i) ? 1 : 0;
  };
  const LX = 1420, LT = 280, LB = 820;
  const pull = S.on('13.36s') && !S.on('18.92s') ? S.ease('13.36s', 14) : S.on('18.92s') ? 1 - S.ease('18.92s', 5) : 0;
  const shoot = S.on('21.12s') ? S.ease('21.12s', 20) : 0;
  const down = S.on('13.36s') && !S.on('18.92s') ? 1 : 0;
  const changed = S.on('14.80s') && !S.on('22.24s');
  const frac = S.on('23.04s') ? lerp(1, 0.5, S.ease('23.04s', 10)) : 1;
  // s4: one tap, one ball
  const tap = S.on('34.32s') ? bump(S.lin('34.32s', 10)) : 0;
  const b2 = S.on('34.32s', 8) ? S.ease('34.32s', 18, 8) : 0;
  const plY = LB - 60 + pull * 70;
  const ballY = shoot > 0 && shoot < 1 ? lerp(plY - 26, LT + 40, shoot) : shoot >= 1 ? -100 : plY - 26;
  return (
    <>
      <H color={C.blue} at="0.20s">The main loop acts on release</H>
      <CodeCard at="0.72s" x={80} y={240} w={1050} s={26} lines={MAIN3.map(t => ({t}))} lit={lit} focus={(S.on('2.64s') && !S.on('13.0s')) || (S.on('21.12s') && !S.on('24.48s')) ? 1 : 0} />
      {S.on('16.16s') && !S.on('18.92s') ? <Lb at="16.16s" x={80} y={202} s={24} c={C.dim} wt={600} it>still pressed: nothing yet</Lb> : null}
      <Svg>
        {S.on('13.36s') ? (
          <g opacity={S.ease('13.36s', 10)}>
            {/* the shooter lane */}
            <path d={`M${LX - 40},${LB + 40} L${LX - 40},${LT} Q${LX - 40},${LT - 40} ${LX + 40},${LT - 40}`} fill="none" stroke={rgba(C.slate, 0.6)} strokeWidth={4} />
            <path d={`M${LX + 40},${LB + 40} L${LX + 40},${LT + 20}`} fill="none" stroke={rgba(C.slate, 0.6)} strokeWidth={4} />
            {/* plunger */}
            <rect x={LX - 16} y={plY} width={32} height={20} rx={4} fill={CHROME} />
            <line x1={LX} y1={plY + 20} x2={LX} y2={plY + 110} stroke={CHROME} strokeWidth={8} />
            <path d={Array.from({length: 7}, (_, i) => `${i ? 'L' : 'M'}${LX + (i % 2 ? 14 : -14)},${plY + 26 + i * (8 + 4 * (1 - pull))}`).join(' ')} fill="none" stroke={CHROME} strokeWidth={3} />
            <rect x={LX - 30} y={plY + 110} width={60} height={26} rx={10} fill={rgba(CHROME, 0.4)} stroke={CHROME} strokeWidth={3} />
            {shoot < 1 ? <Ball x={LX} y={ballY} r={22} /> : null}
            {b2 > 0 ? <Ball x={LX} y={lerp(LB - 86, LT + 40, b2)} r={22} o={1 - clamp01((b2 - 0.85) / 0.15)} /> : null}
          </g>
        ) : null}
        <PushBtn x={1700} y={760} down={Math.max(down, tap)} />
        {S.on('14.80s') ? <g opacity={S.ease('14.80s', 8)}><Insert x={1700} y={450} r={34} c={C.lilac} lit={changed ? 1 : 0} /><Tx x={1700} y={520} s={26} c={C.lilac} mono w={700}>changed</Tx></g> : null}
        <DelayBar x={1180} y={950} w={640} frac={frac} label={false} />
        <Tx x={1180} y={935} s={24} c={C.gold} a="start" w={700}>blink delay</Tx>
      </Svg>
      <Illus x={LX - 40} y={LT - 100} t="illustration" at="13.36s" />
      {/* s3: an asymmetric counter */}
      <Svg>
        {S.on('26.48s') ? <g opacity={S.ease('26.48s', 10)}><rect x={80} y={720} width={160} height={30} rx={15} fill={C.lilac} /></g> : null}
        {S.on('27.68s') ? <g opacity={S.ease('27.68s', 10)}><rect x={80} y={790} width={480} height={30} rx={15} fill={C.lilac} /></g> : null}
      </Svg>
      <Lb at="25.52s" x={80} y={670} s={26} c={C.dim} wt={700}>the counter needn't be symmetric</Lb>
      <Lb at="26.48s" x={260} y={717} s={26} c={C.text}>on a press: quick</Lb>
      <Lb at="27.68s" x={580} y={787} s={26} c={C.text}>on a release: slow</Lb>
      <Illus x={900} y={790} t="for example" at="27.68s" />
      <Lb at="32.96s" x={80} y={860} w={1050} s={28} c={C.text} wt={600} wrap>reading the button, or toggling the LED, could each run from a timer</Lb>
      {S.on('35.68s') ? <Lb at="35.68s" x={1500} y={600} s={30} c={C.green}>one tap = one tap</Lb> : null}
    </>
  );
};
