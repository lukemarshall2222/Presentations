// Scenes for section 7: Outro (S7-1 recap on the compass card, S7-2 title over the wake)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {CompassCard, LoopRing, Joint, Water, Hull, Spring, Capstan, Dashpot, CURVES, angAt, Sans, Mono, GREY, txt, lerp, clamp01, mix, bell, useFade, useEase} from '../motifs';

const DEG = Math.PI / 180;
const CX = 960, CY = 600, CR = 200;

// ---------------------------------------------------------------- S7-1 Recap
export const F23: React.FC = () => {
  const S = useS();
  const fd = useFade(), ez = useEase();
  const swing = (k: string) => (S.on(k) ? S.sp(k, 0, {damping: 12, stiffness: 120}) : 0);
  let nd = 0;
  nd = lerp(nd, 90, swing('s2'));
  nd = lerp(nd, 180, swing('s3'));
  nd = lerp(nd, 270, swing('21.20s'));
  nd = lerp(nd, 360, swing('s5'));
  if (S.on('31.64s')) nd = 360 + 360 * S.ease('31.64s', 26);
  const rim = ez('26.40s', 18);
  const dimF = (1 - 0.88 * ez('s5', 16)) * (1 - ez('27.20s', 14));
  const tok = S.on('11.68s') ? clamp01(S.lin('11.68s', 26)) : -1;
  const pid = S.on('s3') ? S.ease('s3', 40) : 0;
  // mini plot under the card (south)
  const MP = {x: CX - 170, y: CY + CR + 70, w: 340, h: 120};
  const mpX = (t: number) => MP.x + (t / 2) * MP.w, mpY = (a: number) => MP.y + MP.h - (a / 140) * MP.h;
  return (
    <>
      {!S.on('s5', 10) ? <div style={{opacity: 1 - fd('s5', 10)}}><H color={C.green} at="0.00s">Recap</H></div> : null}
      <Svg>
        <CompassCard cx={CX} cy={CY} R={CR} nd={nd} o={fd('0.00s', 12)} rimLoop={rim} />
        {/* north: the held-out joint and its torque */}
        {S.on('0.96s') ? (
          <g opacity={fd('0.96s') * dimF}>
            <Joint x={CX - 90} y={CY - CR - 120} L={130} th={90} r={22} sw={10} kg={false} />
          </g>
        ) : null}
        {/* east: the small loop ring */}
        {S.on('s2') ? <LoopRing cx={CX + CR + 230} cy={CY} R={90} sc={1} boxes={false} fs={20} show={{r: 0}} o={fd('s2') * dimF} token={tok} /> : null}
        {/* south: the PID curve settling on 90° */}
        {S.on('s3') ? (
          <g opacity={fd('s3') * dimF}>
            <line x1={MP.x} y1={mpY(90)} x2={MP.x + MP.w} y2={mpY(90)} stroke={C.green} strokeWidth={2} strokeDasharray="8 6" />
            <line x1={MP.x} y1={MP.y + MP.h} x2={MP.x + MP.w} y2={MP.y + MP.h} stroke={C.dim} strokeWidth={2} />
            <polyline points={CURVES.pid.filter(([t]) => t <= 2 * pid).map(([t, a]) => `${mpX(t)},${mpY(a)}`).join(' ')} fill="none" stroke={C.green} strokeWidth={4} />
          </g>
        ) : null}
        {/* west: three stacked bands, fast at the bottom */}
        {S.on('21.20s') ? (
          <g opacity={fd('21.20s') * dimF}>
            {[['slow', C.teal], ['', C.blue], ['fast', C.amber]].map(([l, c], i) => (
              <g key={i}>
                <rect x={CX - CR - 330} y={CY - 80 + i * 56} width={230} height={46} rx={10} fill={rgba(c, 0.2)} stroke={c} strokeWidth={3} />
                {l ? <Sans x={CX - CR - 215} y={CY - 80 + i * 56 + 32} s={24} c={c} w={700} a="middle">{l}</Sans> : null}
              </g>
            ))}
          </g>
        ) : null}
      </Svg>
      {S.on('0.96s') ? <div style={{position: 'absolute', left: CX + 70, top: CY - CR - 150, ...txt(40, 800, C.green, true), opacity: fd('0.96s') * dimF}}>2.94 N·m</div> : null}
      {/* south chips: spring, capstan, damper */}
      <div style={{position: 'absolute', left: MP.x + MP.w + 30, top: MP.y + 10, display: 'flex', flexDirection: 'column', gap: 8, opacity: dimF}}>
        {[['15.36s', 'P · spring', C.blue], ['16.64s', 'I · capstan', C.green], ['18.64s', 'D · damper', C.amber]].map(([k, l, c]) => S.on(k) ? (
          <span key={l} style={{...txt(24, 700, c), padding: '3px 14px', borderRadius: 999, border: `2px solid ${c}`, background: rgba(c, 0.14), opacity: fd(k), alignSelf: 'flex-start'}}>{l}</span>
        ) : null)}
      </div>
      {/* the takeaway: the rim becomes a loop */}
      {S.on('27.20s') ? <div style={{position: 'absolute', right: 1920 - (CX - CR - 80), top: CY - 26, ...txt(36, 800, C.amber), opacity: fd('27.20s')}}>where I am</div> : null}
      {S.on('28.48s') ? <div style={{position: 'absolute', left: 0, width: 1920, top: CY - CR - 104, textAlign: 'center', ...txt(36, 800, C.green), opacity: fd('28.48s')}}>where I want to be</div> : null}
      {S.on('30.08s') ? <div style={{position: 'absolute', left: CX + CR + 80, top: CY - 26, ...txt(36, 800, C.blue), opacity: fd('30.08s')}}>what to do next</div> : null}
      <In at="s5" d={8} x={160} y={112} w={1600} from="fade">
        <div style={{boxSizing: 'border-box', borderRadius: 18, background: '#1d2a24', border: `3px solid ${C.green}`, padding: '16px 28px', ...txt(32, 700, C.text), whiteSpace: 'normal', textAlign: 'center'}}>
          Control is the loop that turns where I am and where I want to be into what to do next, again and again.
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S7-2 Title card
export const F24: React.FC = () => {
  const S = useS();
  const fd = useFade(), ez = useEase();
  const YC = 640, K = 3.4, X0 = 180, X1 = 1740;
  const tmap = () => {
    const pts: [string, number][] = [['0.00s', 0], ['1.08s', 0.32], ['s1', 1.0], ['3.04s', 2]];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = S.at(pts[i][0]), b = S.at(pts[i + 1][0]);
      if (S.f < b) return lerp(pts[i][1], pts[i + 1][1], clamp01((S.f - a) / Math.max(1, b - a)));
    }
    return 2;
  };
  const ts = tmap();
  const wx = (t: number) => X0 + (t / 2) * (X1 - X0), wy = (a: number) => YC + (90 - a) * K;
  const wake = CURVES.pid.filter(([t]) => t <= ts).map(([t, a]) => `${wx(t)},${wy(a)}`);
  wake.push(`${wx(ts)},${wy(angAt('pid', ts))}`);
  const a1 = angAt('pid', ts), a0 = angAt('pid', Math.max(0, ts - 0.02));
  const head = Math.atan2(wy(a1) - wy(a0), wx(ts) - wx(Math.max(0, ts - 0.02)) || 1) / DEG;
  const title = S.on('s1') ? S.sp('s1', 0, {damping: 14, stiffness: 110}) : 0;
  const pulse = S.on('3.04s') ? bell(S.lin('3.04s', 20)) : 0;
  return (
    <>
      <Svg>
        <Water x={100} y={430} w={1720} h={540} />
        <line x1={130} y1={YC} x2={1790} y2={YC} stroke={C.green} strokeWidth={5} />
        {pulse > 0 ? <circle cx={1790} cy={YC} r={10 + 30 * pulse} fill="none" stroke={C.green} strokeWidth={4} opacity={1 - pulse * 0.6} /> : null}
        <polyline points={wake.join(' ')} fill="none" stroke={rgba('#dfe9ff', 0.75)} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        <Hull x={wx(ts)} y={wy(a1)} a={ts >= 1.99 ? 0 : head} s={1.1} />
      </Svg>
      <div style={{position: 'absolute', left: 0, width: 1920, top: 170, textAlign: 'center', opacity: Math.min(1, title * 1.5), transform: `translateY(${(1 - title) * 30}px)`}}>
        <div style={{...txt(110, 800, C.text)}}>Closing the Loop</div>
        <div style={{...txt(34, 600, C.dim), marginTop: 10}}>measure, compare, correct, and again</div>
      </div>
      <Illus x={130} y={445} />
    </>
  );
};
