// Chapters 4–5: try, the missing line, the knife switch, the glove box; the timekeeper (S0401–S0503).
import React from 'react';
import {blur} from '@remotion/effects/blur';
import {colorCorrection} from '@remotion/effects/color-correction';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {Fx} from '../fx';
import {W, ez, lin, win, lerp, clamp01, Title, Lab, Illus, Cap, Code, Console, TaskCard, LG, wpt, cradlePt, cradleT, canFly, Wire, Cradle, Canister, Launcher, Desk, Svg, Z, TimeRule, TR, trX} from '../motifs';
import {V, CODE, CON, fmtInt, errOf} from '../values';

// ---------------------------------------------------------------- S0401 Try, now or never
const G5: LG = {x0: 700, y0: 330, x1: 1420, y1: 282, cap: 1};
export const S0401: React.FC = () => {
  const S = useS();
  const g = G5;
  const L1 = {x: 380, y: 450}, LH = {x: 560, y: 450};
  const slot = ez(S, 'slot', 14);
  const pull = S.on('one') ? Math.sin(Math.PI * clamp01((S.f - S.at('one')) / 14)) : 0;
  const up1 = ez(S, 'one', 30, 8);
  const [c1x, c1y] = up1 > 0 ? canFly(g, L1.x, L1.y - 60 * Z, cradleT(g, 0), up1) : [L1.x, L1.y - 60 * Z];
  // {two}: 2 pushed at the slot, which stays shut; it comes back out, stamped
  const push = ez(S, 'two', 12), back = ez(S, 'two', 14, 18);
  const c2x = lerp(L1.x - 24 * Z, L1.x - 200, back), c2y = lerp(lerp(L1.y + 120, L1.y - 10, push), L1.y + 10, back);
  const hw = ez(S, 'hw', 16);
  const out = CON['async-channel-try'];
  const n = S.on('one') ? 1 + (S.on('two', 20) ? 1 : 0) : 0;
  return (
    <>
      <Title>Try, now or never</Title>
      <Svg>
        <Wire g={g} />
        <Cradle x={cradlePt(g, 0)[0]} y={cradlePt(g, 0)[1]} n={1} />
        <text x={cradlePt(g, 0)[0]} y={g.y1 - 30} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={800} fill={W.brassL}>capacity {V.consts.capacity_s2}</text>
        <Desk g={g} />
        <Launcher g={g} x={L1.x} y={L1.y} label="sender1" pull={pull} slot={slot} slotShut={push > 0 ? 1 : 0} />
        <Launcher g={g} x={LH.x} y={LH.y} cord={false} slot={1} o={hw} />
        {S.on('one') ? <Canister x={c1x} y={c1y} v={1} /> : null}
        {S.on('two') ? <Canister x={c2x} y={c2y} v={2} stamp={errOf(CON['async-channel-try'][2])} stampO={back} /> : null}
      </Svg>
      <TaskCard x={L1.x - 70} y={L1.y + 90} name="sender1" kind="sw" s={20} />
      <TaskCard x={LH.x - 50} y={LH.y + 90} name="hw_task" kind="hw" s={20} o={hw} />
      <TaskCard x={1380} y={450} name="receiver" kind="sw" s={20} />
      <Illus x={1600} y={190} />
      <Code x={100} y={660} w={1100} s={21} code={CODE.s4_sender1} hl={[{at: 'one', a: 2, b: 2}, {at: 'two', a: 3, b: 3}]} />
      <Code x={100} y={800} w={700} s={21} code={CODE.s4_hw_task} o={ez(S, 'hw', 14) * 0.7 + 0.3} hl={[{at: 'hw', a: 3, b: 3, c: W.orange}]} />
      <Console x={1220} y={660} w={600} lines={out} n={n} s={19} />
      <Cap x={860} y={830} w={330} s={24} o={ez(S, 'slot', 14, 10)}>try: do it now or say why not</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S0402 Pause: the missing line
export const S0402: React.FC = () => {
  const S = useS();
  const o = ez(S, 'q', 12);
  return (
    <>
      <Title>Pause: the missing line</Title>
      <div style={{position: 'absolute', left: 100, top: 230, width: 1300, opacity: o, fontFamily: FONT, fontSize: 46, fontWeight: 700, color: C.text, lineHeight: 1.3}}>
        The receiver was spawned first, and it receives in a loop. Why is there no <span style={{fontFamily: MONO, color: C.green, fontSize: 40}}>Receiver got: 1</span> line?
      </div>
      <Console x={100} y={520} w={1100} lines={CON['async-channel-try']} s={28} o={o} />
      <Ring x={1600} y={600} r={90} />
    </>
  );
};

// ---------------------------------------------------------------- S0403 Answer: the switch was thrown first
export const S0403: React.FC = () => {
  const S = useS();
  const items = [
    {t: <>receiver: waits</>, k: 'r'},
    {t: <>sender1: send 1 <span style={{color: C.dim}}>(wakes receiver)</span></>, k: 's1'},
    {t: <>try send 2: <span style={{color: C.red}}>Full</span></>, k: 'turn'},
    {t: <>exit</>, k: 'exit'},
  ];
  const thrown = ez(S, 'exit', 8, 30);
  const spark = S.on('exit', 30) ? 1 - lin(S, 'exit', 12, 30) : 0;
  const grey = ez(S, 'exit', 10, 34);
  const woken = ez(S, 's1', 12, 10);
  return (
    <>
      <Title>Answer: the switch was thrown first</Title>
      <div style={{position: 'absolute', inset: 0, filter: `grayscale(${grey}) brightness(${1 - 0.45 * grey})`}}>
        <Svg>
          {/* the knife switch: two jaws, a blade on a hinge, a handle */}
          <rect x={1180} y={230} width={360} height={430} rx={14} fill={W.woodD} stroke={W.wood} strokeWidth={6} />
          <rect x={1250} y={300} width={30} height={60} rx={4} fill={W.brass} /><rect x={1440} y={300} width={30} height={60} rx={4} fill={W.brass} />
          <rect x={1250} y={540} width={30} height={50} rx={4} fill={W.brass} /><rect x={1440} y={540} width={30} height={50} rx={4} fill={W.brass} />
          <g transform={`translate(1360,565) rotate(${-100 * thrown}) translate(-1360,-565)`}>
            <rect x={1255} y={330} width={20} height={240} fill="#d9dde3" /><rect x={1445} y={330} width={20} height={240} fill="#d9dde3" />
            <rect x={1250} y={318} width={220} height={18} rx={6} fill="#2a2a2a" />
            <rect x={1340} y={270} width={40} height={52} rx={8} fill="#1b1b1b" />
          </g>
          {spark > 0 ? <g opacity={spark}>{[...Array(9)].map((_, i) => { const a = (i / 9) * Math.PI * 2; return <line key={i} x1={1360 + 20 * Math.cos(a)} y1={330 + 20 * Math.sin(a)} x2={1360 + (40 + 50 * (1 - spark)) * Math.cos(a)} y2={330 + (40 + 50 * (1 - spark)) * Math.sin(a)} stroke={W.amber} strokeWidth={4} />; })}</g> : null}
        </Svg>
        <TaskCard x={760} y={420} name="sender1" kind="sw" s={26} />
        <TaskCard x={760} y={530} name="receiver" kind="sw" s={26} tag="woken" tagC={W.green} tagO={woken} o={S.on('r') ? 1 - 0.7 * grey : 0} />
        <Lab x={760} y={360} s={22} c={C.dim} wt={700} style={{letterSpacing: 2}}>IN LINE</Lab>
        {items.map((it, i) => {
          const o = ez(S, it.k, 12);
          return (
            <div key={i} style={{position: 'absolute', left: 100, top: 250 + i * 80, opacity: Math.max(0.25, o), display: 'flex', alignItems: 'center', gap: 16, fontFamily: MONO, fontSize: 28, fontWeight: 600, color: C.text}}>
              <span style={{width: 34, height: 34, borderRadius: 8, border: `2px solid ${C.line}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: W.green, fontSize: 26}}>{o > 0.5 ? '✓' : ''}</span>{it.t}
            </div>
          );
        })}
        <Code x={100} y={720} w={1000} s={24} code={V.exit_line} title="sender1 (async-channel-try.rs)" hl={[{at: 'exit', a: 1, b: 1, c: C.red}]} />
        <Illus x={1560} y={240} />
      </div>
    </>
  );
};

// ---------------------------------------------------------------- S0404 The small lock underneath
const BOX = {x: 560, y: 230, w: 800, h: 300};
export const S0404: React.FC = () => {
  const S = useS();
  const g: LG = {x0: BOX.x - 160, y0: 330, x1: BOX.x + BOX.w + 120, y1: 300, cap: 3, t0: 0.32, t1: 0.7};
  const port = {x: BOX.x + BOX.w / 2, y: BOX.y + BOX.h};
  const t = S.on('guard') ? S.f - S.at('guard') : -1;
  // the mint hand: in 0..30, moves a canister 30..50, out 50..70; the orange hand waits, then in 80..110, out 130..150
  const mint = t < 0 ? 0 : t < 30 ? t / 30 : t < 50 ? 1 : t < 70 ? 1 - (t - 50) / 20 : 0;
  const orng = t < 80 ? 0 : t < 110 ? (t - 80) / 30 : t < 130 ? 1 : t < 150 ? 1 - (t - 130) / 20 : 0;
  const moved = clamp01((t - 30) / 20);
  const pv = S.on('provide') ? S.f - S.at('provide') : -1;
  const unscrew = clamp01(pv / 20), offer = clamp01((pv - 18) / 16), fit = clamp01((pv - 50) / 22);
  const Arm: React.FC<{p: number; c: string; side: number}> = ({p, c, side}) => {
    const bx = port.x + side * 260, by = 900;
    const ex = lerp(port.x + side * 120, port.x, p), ey = lerp(port.y + 120, port.y - 150 * p, p);
    return <path d={`M ${bx} ${by} Q ${lerp(bx, ex, 0.4)} ${ey + 140} ${ex} ${ey}`} fill="none" stroke={c} strokeWidth={34} strokeLinecap="round" opacity={0.92 * clamp01(p * 4)} />;
  };
  const ringY = port.y + 70 * unscrew - 70 * fit;
  return (
    <>
      <Title>The small lock underneath</Title>
      <Svg>
        <Wire g={g} />
        {[0, 1, 2].map(i => { const [x, y] = cradlePt(g, i); return <Cradle key={i} x={x} y={y} />; })}
        {(() => { const [x, y] = wpt(g, lerp(cradleT(g, 2), cradleT(g, 1), moved)); return <Canister x={x} y={y} v={7} />; })()}
        <Canister x={cradlePt(g, 0)[0]} y={cradlePt(g, 0)[1]} v={6} />
        <Desk g={g} />
        <Arm p={orng} c={W.orange} side={1} />
        <Arm p={mint} c={W.mint} side={-1} />
        {/* glass box with one glove port */}
        <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} rx={14} fill={rgba(W.glass, 0.1)} stroke={rgba(W.glass, 0.7)} strokeWidth={3} />
        <line x1={BOX.x + 30} y1={BOX.y + 20} x2={BOX.x + 120} y2={BOX.y + 20} stroke={rgba('#ffffff', 0.35)} strokeWidth={4} strokeLinecap="round" />
        <ellipse cx={port.x} cy={port.y} rx={50} ry={14} fill={W.night} stroke={rgba(W.glass, 0.6)} strokeWidth={2} />
        <g transform={`translate(0,${ringY - port.y}) rotate(${unscrew * 200 - fit * 200} ${port.x} ${ringY})`} opacity={1 - 0.6 * (unscrew > 0 && fit === 0 && offer > 0 ? offer : 0)}>
          <ellipse cx={port.x} cy={port.y} rx={58} ry={18} fill="none" stroke={W.brass} strokeWidth={8} />
          {[0, 1, 2, 3].map(i => <circle key={i} cx={port.x + 58 * Math.cos(i * 1.57 + unscrew * 3)} cy={port.y + 18 * Math.sin(i * 1.57 + unscrew * 3)} r={4} fill={W.brassD} />)}
        </g>
      </Svg>
      {offer > 0 ? [0, 1].map(i => (
        <div key={i} style={{position: 'absolute', left: port.x - 520 + i * 560, top: 570 + (1 - offer) * 30 - (i === 0 ? 0 : 0), width: 480, opacity: offer * (i === 0 ? 1 - fit : 1 - 0.5 * fit), textAlign: 'center'}}>
          <svg width={140} height={50}><ellipse cx={70} cy={25} rx={58} ry={18} fill="none" stroke={W.brass} strokeWidth={8} /></svg>
          <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 600, color: W.brassL}}>{i === 0 ? 'cortex-m/critical-section-single-core' : 'esp32c3/critical-section'}</div>
        </div>
      )) : null}
      <Illus x={BOX.x + BOX.w - 150} y={BOX.y - 44} />
      <Cap x={100} y={910} w={820} o={ez(S, 'guard', 14)}>channels guard their queue with a tiny global critical section</Cap>
      <Cap x={960} y={910} w={860} o={ez(S, 'provide', 14)}>you provide it: for example <span style={{fontFamily: MONO, color: C.fn}}>cortex-m/critical-section-single-core</span> or <span style={{fontFamily: MONO, color: C.fn}}>esp32c3/critical-section</span></Cap>
    </>
  );
};

// ---------------------------------------------------------------- S0501 Time since it started
const R51: TR = {x: 160, y: 720, w: 1560, t0: 0, t1: 10000};
// moments inside the loupe that the timer can't tell apart (illustration)
const MOMENTS = [0.13, 0.31, 0.42, 0.58, 0.77, 0.9, 1.18, 1.27, 1.55, 1.71, 1.86, 2.12, 2.34, 2.49, 2.83, 3.07, 3.38, 3.6, 3.79, 4.22, 4.4, 4.66, 4.93, 5.15, 5.52, 5.7, 5.95, 6.3, 6.61, 6.85, 7.24, 7.5, 7.81, 8.13, 8.4, 8.66, 9.07, 9.3, 9.71, 10.2, 10.45];
export const S0501: React.FC = () => {
  const S = useS();
  const draw = ez(S, 'rule', 24);
  const now = S.on('rule') ? Math.min(R51.t1, ((S.f - S.at('rule')) / Math.max(1, S.dur - S.at('rule'))) * R51.t1) : 0;
  const loupe = ez(S, 'res', 18);
  const pre = ez(S, 'pre', 40, 10);
  const div = Math.round(lerp(1, V.consts.prescaler, pre));
  const sp = lerp(120, 120 * V.consts.prescaler, pre);
  const LP = {x: 260, y: 250, w: 1400, h: 300};
  const x0 = LP.x + 80;
  const ticks = [...Array(14)].map((_, i) => x0 + i * sp).filter(x => x < LP.x + LP.w - 20);
  return (
    <>
      <Title>Time since it started</Title>
      <Svg><TimeRule r={R51} minor={500} major={1000} p={draw} now={draw >= 1 ? now : undefined} /></Svg>
      {draw >= 1 ? <Lab x={R51.x} y={R51.y + 70} s={22} c={rgba(W.ink, 0.6)} wt={600}>never going backwards</Lab> : null}
      {loupe > 0 ? <>
        {/* the loupe: a section of the rule enlarged */}
        <div style={{position: 'absolute', left: LP.x, top: LP.y, width: LP.w, height: LP.h, opacity: loupe, transform: `scale(${0.85 + 0.15 * loupe})`, transformOrigin: '50% 100%', borderRadius: 18, background: W.night, border: `4px solid ${W.brass}`}}>
          <Fx x={0} y={130} w={LP.w} h={90} effects={[blur({radius: 6 * (sp / 120) ** 0.5})]}>
            <svg width={LP.w} height={90}>{MOMENTS.map((m, i) => <line key={i} x1={80 + m * 120} y1={20} x2={80 + m * 120} y2={70} stroke={W.amber} strokeWidth={4} />)}</svg>
          </Fx>
          <svg width={LP.w} height={LP.h} style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={0} y1={110} x2={LP.w} y2={110} stroke={W.brassL} strokeWidth={3} />
            {ticks.map((x, i) => <g key={i}><line x1={x - LP.x} y1={80} x2={x - LP.x} y2={240} stroke={W.brassL} strokeWidth={3} /></g>)}
            {ticks.length > 1 ? <g>
              <path d={`M ${ticks[0] - LP.x + 6} 64 L ${ticks[0] - LP.x + 6} 52 L ${ticks[1] - LP.x - 6} 52 L ${ticks[1] - LP.x - 6} 64`} fill="none" stroke={W.ink} strokeWidth={2.5} />
              <text x={(ticks[0] + ticks[1]) / 2 - LP.x} y={40} textAnchor="middle" fill={W.ink} fontFamily={FONT} fontSize={22} fontWeight={700}>one tick</text>
            </g> : null}
            <text x={24} y={276} fill={rgba(W.ink, 0.6)} fontFamily={FONT} fontSize={20} fontWeight={600}>moments inside one tick look the same</text>
          </svg>
        </div>
        <Svg><path d={`M ${LP.x + LP.w / 2 - 60} ${LP.y + LP.h} L ${trX(R51, 3000)} ${R51.y - 6} L ${trX(R51, 3600)} ${R51.y - 6} L ${LP.x + LP.w / 2 + 60} ${LP.y + LP.h}`} fill={rgba(W.brass, 0.08)} stroke={rgba(W.brass, 0.4)} strokeWidth={1.5} opacity={loupe} /></Svg>
      </> : null}
      {S.on('pre') ? <div style={{position: 'absolute', left: 1690, top: 280, opacity: ez(S, 'pre', 12), textAlign: 'center'}}>
        <svg width={130} height={130}>
          <circle cx={65} cy={65} r={56} fill={W.night} stroke={W.brass} strokeWidth={5} />
          <line x1={65} y1={65} x2={65 + 44 * Math.cos(-2.4 + pre * 2.6)} y2={65 + 44 * Math.sin(-2.4 + pre * 2.6)} stroke={W.amber} strokeWidth={5} strokeLinecap="round" />
          <text x={65} y={112} textAnchor="middle" fill={W.brassL} fontFamily={MONO} fontSize={22} fontWeight={800}>÷{div}</text>
        </svg>
        <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 700, color: W.brassL}}>prescaler</div>
      </div> : null}
      <Illus x={1560} y={200} o={loupe} />
      <Cap x={100} y={830} w={560} s={24} o={ez(S, 'rule', 14, 20)}>monotonic: time since it started, never going backwards</Cap>
      <Cap x={680} y={830} w={420} s={24} o={ez(S, 'use', 14)}>use it to delay, and to measure</Cap>
      <Cap x={1120} y={830} w={700} s={24} o={ez(S, 'res', 14)}>resolution: the shortest delay it can time; often set with a prescaler</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S0502 Longer than the hardware lasts
export const S0502: React.FC = () => {
  const S = useS();
  const SK = {x: 280, y: 200, w: 1360, h: 600};
  const pole = {x: SK.w / 2, y: SK.h * 0.38};
  const shutter = S.on('trails') ? (S.f - S.at('trails')) / Math.max(1, S.dur - S.at('trails')) : 0;
  // the sky cycles from {long}, faster and faster, and settles back to night on {years}
  const a = S.at('long'), b = S.at('years');
  const tt = clamp01((S.f - a) / Math.max(1, b - a));
  const raw = 2 * Math.PI * 6 * tt * tt;                 // six days, accelerating
  const settle = ez(S, 'years', 20);
  const phi = S.f < b ? raw : lerp(raw, Math.ceil(raw / (2 * Math.PI)) * 2 * Math.PI, settle);
  // night (phi = 0) -> dawn (warm) -> day (bright, cool) -> dusk (warm) -> night
  const exposure = 4.2 * (1 - Math.cos(phi)) / 2;
  const temperature = Math.sin(phi) ** 2 - 0.35 * ((1 - Math.cos(phi)) / 2) ** 2;
  const shadows = 0.5 * (1 - Math.cos(phi)) / 2;
  const years = S.f < a ? 1 : S.f < b ? Math.round(10 ** (4.2 * tt)) : Math.round(lerp(10 ** 4.2, V.wraps['64bit_years'], settle));
  return (
    <>
      <Title>Longer than the hardware lasts</Title>
      <Fx x={SK.x} y={SK.y} w={SK.w} h={SK.h} effects={S.on('long') ? [colorCorrection({exposure, temperature, shadows, saturation: 1.25})] : []}>
        <svg width={SK.w} height={SK.h}>
          <defs><linearGradient id="sky52" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a1426" /><stop offset="1" stopColor="#1b2a44" /></linearGradient></defs>
          <rect x={0} y={0} width={SK.w} height={SK.h} rx={16} fill="url(#sky52)" />
          {[...Array(26)].map((_, i) => {
            const r = 40 + i * 21 + ((i * 37) % 13);
            const st = (i * 53) % 360;
            const sweep = Math.min(300, 15 + 280 * shutter) * (0.7 + 0.3 * ((i * 7) % 5) / 4);
            const a0 = (st * Math.PI) / 180, a1 = ((st + sweep) * Math.PI) / 180;
            const large = sweep > 180 ? 1 : 0;
            return <path key={i} d={`M ${pole.x + r * Math.cos(a0)} ${pole.y + r * Math.sin(a0)} A ${r} ${r} 0 ${large} 1 ${pole.x + r * Math.cos(a1)} ${pole.y + r * Math.sin(a1)}`} fill="none" stroke={i % 4 === 0 ? '#ffe6b0' : '#dfe8ff'} strokeOpacity={0.75} strokeWidth={i % 3 === 0 ? 2.4 : 1.4} />;
          })}
          <path d={`M 0 ${SK.h - 90} Q ${SK.w * 0.3} ${SK.h - 150} ${SK.w * 0.55} ${SK.h - 100} T ${SK.w} ${SK.h - 120} L ${SK.w} ${SK.h} L 0 ${SK.h} Z`} fill="#06090f" />
          <rect x={SK.w * 0.7} y={SK.h - 170} width={60} height={60} fill="#06090f" /><path d={`M ${SK.w * 0.7 - 6} ${SK.h - 168} A 36 36 0 0 1 ${SK.w * 0.7 + 66} ${SK.h - 168} Z`} fill="#06090f" />
        </svg>
      </Fx>
      <div style={{position: 'absolute', left: SK.x + SK.w - 470, top: SK.y + 24, width: 440, textAlign: 'right', fontFamily: MONO, fontSize: 40, fontWeight: 800, color: W.amber, opacity: ez(S, 'long', 10)}}>{fmtInt(years)} {years === 1 ? 'year' : 'years'}</div>
      <Illus x={SK.x + 16} y={SK.y + 16} />
      <Cap x={100} y={830} w={820} o={ez(S, 'trails', 14, 10)}>guaranteed to keep working longer than the hardware's lifetime</Cap>
      <Cap x={960} y={830} w={860} o={ez(S, 'years', 14, 10)}><span style={{color: C.dim, fontStyle: 'italic'}}>illustration:</span> a 64-bit count of microseconds lasts about {fmtInt(V.wraps['64bit_years'])} years</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S0503 Start it, then delay
const R53: TR = {x: 160, y: 690, w: 1100, t0: 0, t1: 200};
export const S0503: React.FC = () => {
  const S = useS();
  const T0 = V.consts.start_ms, D = V.consts.delay_ms;
  const a = S.at('start'), b = S.at('delay'), c = S.at('up');
  const now = S.f < a ? 0 : S.f < b ? T0 * (S.f - a) / Math.max(1, b - a) : S.f < c ? T0 + D * (S.f - b) / Math.max(1, c - b) : T0 + D + 6 * (S.f - c) / 30;
  const hoist = ez(S, 'delay', 20);
  const drop = S.on('up') ? clamp01((S.f - c) / 7) ** 2 : 0;
  const ballY = lerp(lerp(540, 300, hoist), 540, drop);
  const waiting = S.on('delay') && !S.on('up');
  return (
    <>
      <Title>Start it, then delay</Title>
      <Svg>
        {/* the tower roof and the time-ball mast */}
        <rect x={1360} y={600} width={380} height={70} fill="#1a2330" stroke={rgba(W.brass, 0.4)} />
        <rect x={1540} y={260} width={14} height={340} fill={W.wire} />
        <line x1={1500} y1={290} x2={1594} y2={290} stroke={W.wire} strokeWidth={6} />
        <circle cx={1547} cy={ballY} r={40} fill={W.brass} stroke={W.brassD} strokeWidth={4} />
        <path d={`M 1509 ${ballY} Q 1547 ${ballY - 20} 1585 ${ballY}`} fill="none" stroke={W.brassD} strokeWidth={2} />
        <TimeRule r={R53} minor={10} major={50} now={S.on('start') ? now : undefined} />
        {S.on('delay') ? <g opacity={ez(S, 'delay', 10, 6)}>
          <line x1={trX(R53, T0 + D)} y1={R53.y - 40} x2={trX(R53, T0 + D)} y2={R53.y + 26} stroke={W.amber} strokeWidth={3} strokeDasharray="5 4" />
          <circle cx={trX(R53, T0 + D)} cy={R53.y - 44} r={8} fill={W.red} />
          <text x={trX(R53, T0 + D)} y={R53.y - 100} textAnchor="middle" fill={W.amber} fontFamily={MONO} fontSize={22} fontWeight={700}>now + {D} ms</text>
        </g> : null}
      </Svg>
      <TaskCard x={1400} y={720} name="foo" kind="sw" s={26} dim={waiting ? 1 : 0} tag="await" tagO={waiting ? 1 : 0} />
      <Illus x={1380} y={210} />
      <Code x={100} y={200} w={660} s={20} code={CODE.s5_init} hl={[{at: 'start', a: 5, b: 5, until: 'delay'}]} />
      <Code x={790} y={200} w={530} s={20} code={CODE.s5_foo} hl={[{at: 'delay', a: 4, b: 4}]} />
    </>
  );
};
