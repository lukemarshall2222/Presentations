// The budget (S0301 to S0305).
import React from 'react';
import rough from 'roughjs';
import {C, FONT, H, HAND, MONO, Svg, rgba, rnd, useS, In, Ring} from '../kit';
import {Illus} from '../fx';
import {V, n} from '../values';
import {Gauge, Stove, Hut} from '../station';
import {Pane, Sum, B, clamp01, ez, lerp, li, since, smooth, mix} from '../motifs';

// ---------------------------------------------------------------- hand-drawn helpers (Rough.js, fixed seeds)
const gen = rough.generator();
type D = ReturnType<typeof gen.line>;
/** A Rough.js drawable, drawn on as t goes 0..1. */
export const R: React.FC<{d: D; t?: number}> = ({d, t = 1}) => <>{gen.toPaths(d).map((p, i) => (
  <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill && p.fill !== 'none' ? p.fill : 'none'} pathLength={1} strokeDasharray={p.fill && p.fill !== 'none' ? undefined : '1 1'} strokeDashoffset={p.fill && p.fill !== 'none' ? undefined : 1 - t} strokeLinecap="round" opacity={t > 0 ? 1 : 0} />
))}</>;
const ink = (seed: number, w = 3) => ({seed, roughness: 1.3, bowing: 1.2, stroke: C.ink, strokeWidth: w});
/** Handwriting that writes itself in from the left over `dur` frames. */
export const Hand: React.FC<{x: number; y: number; t: number; s?: number; c?: string; w?: number; anchor?: 'start' | 'middle' | 'end'; id: string; children: React.ReactNode}> = ({x, y, t, s = 40, c = C.ink, w = 420, anchor = 'start', id, children}) => {
  if (t <= 0) return null;
  const x0 = anchor === 'start' ? x : anchor === 'middle' ? x - w / 2 : x - w;
  return <g>
    <clipPath id={'hw' + id}><rect x={x0 - 6} y={y - s * 1.2} width={(w + 12) * t} height={s * 1.7} /></clipPath>
    <text x={x} y={y} textAnchor={anchor} fontFamily={HAND} fontWeight={700} fontSize={s} fill={c} clipPath={`url(#hw${id})`}>{children}</text>
  </g>;
};

// ================================================================ S0301 The narrow spout
/** A wall calendar pad: a big number, its unit, and the top page lifting by `flip` 0..1. */
const Calendar: React.FC<{x: number; y: number; num: string; unit: string; sub?: string; flip: number; prev: string}> = ({x, y, num, unit, sub, flip, prev}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={0} y={0} width={300} height={330} rx={10} fill="#e9e2d2" stroke="#8a7a5e" strokeWidth={3} />
    <rect x={0} y={0} width={300} height={64} rx={10} fill={C.red} /><rect x={0} y={40} width={300} height={24} fill={C.red} />
    {[60, 150, 240].map(cx => <g key={cx}><circle cx={cx} cy={10} r={9} fill="#2a2f38" /><rect x={cx - 3} y={-14} width={6} height={30} rx={3} fill="#a6b0bd" /></g>)}
    <text x={150} y={48} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.snow} letterSpacing={3}>{unit.toUpperCase()}</text>
    <text x={150} y={220} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={130} fill={C.ink}>{num}</text>
    {sub ? <text x={150} y={300} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill="#5b5446">{sub}</text> : null}
    {flip > 0 && flip < 1 ? <g transform={`translate(0,64) scale(1,${1 - flip})`}>
      <rect x={0} y={0} width={300} height={266} fill={mix('#e9e2d2', '#b9b09c', flip)} stroke="#8a7a5e" strokeWidth={2} />
      <text x={150} y={156} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={130} fill={C.ink}>{prev}</text>
    </g> : null}
  </g>
);
export const S0301: React.FC = () => {
  const S = useS();
  const Bt = V.battery;
  // R1 leaves the right edge and becomes the tank
  const mv = ez(S, 'rated', 34);
  const gx = lerp(1784, 700, mv), gy = lerp(150, 236, mv), gw = lerp(92, 230, mv), gh = lerp(820, 664, mv);
  const a1 = S.at('thirty'), a2 = S.at('three'), a3 = S.at('thousand');
  const D1 = Math.max(30, Math.min(96, a2 - a1 - 10)), D2 = Math.max(24, Math.min(50, a3 - a2 - 24));
  let level = lerp(V.gauge.winter, V.gauge.full, ez(S, 'aa', 24)), hours = 0, unit = '', flow = 0, flame = 0, stuck = 0;
  if (S.f >= a1) { const p = clamp01((S.f - a1) / D1); level = 1 - p; hours = p * Bt.runs[0].h; unit = 'days'; flow = p < 1 ? 0.35 : 0; flame = p < 1 ? 0.45 : 0; }
  if (S.f >= a2) { const r = clamp01((S.f - a2) / 12), p = clamp01((S.f - a2 - 14) / D2); level = r < 1 ? r : 1 - p; hours = p * Bt.runs[1].h; unit = 'hours'; flow = r >= 1 && p < 1 ? 0.75 : 0; flame = r >= 1 && p < 1 ? 0.8 : 0; }
  if (S.f >= a3) {
    const r = clamp01((S.f - a3) / 12), k = S.f - a3 - 14;
    level = r < 1 ? r : 1 - 0.05 * clamp01(k / 60); hours = 0; unit = 'hours';
    stuck = r >= 1 ? 1 : 0; flow = stuck ? 0.75 : 0;
    // the burner asks for more than the spout can pour: it sputters
    flame = stuck ? (((S.f * 7) % 13) < 5 ? 0.95 : 0.18) * (0.7 + 0.3 * rnd('sp' + Math.floor(S.f / 3))) : 0;
  }
  const isDays = unit === 'days';
  const frac = isDays ? hours / 24 : hours;
  const N = Math.floor(frac + 1e-9), part = frac - N;
  const flip = stuck ? Math.max(0, Math.sin((S.f - a3) * 0.35)) * 0.35 : (N > 0 && part < 0.35 && frac < (isDays ? Bt.runs[0].h / 24 : Bt.runs[1].h) - 1e-6 ? part / 0.35 : 0);
  const calO = li(S, 'thirty', 12);
  // the pipe from the tank to the burner, with a narrow neck (the spout)
  const py = 830, NX0 = 975, NX1 = 1035, SX = 1190;
  const neckHot = li(S, 'speed', 14);
  return <>
    <Svg>
      <rect x={0} y={0} width={1920} height={1080} fill="#2a1d16" opacity={0.42} />
      {Array.from({length: 9}, (_, i) => <line key={i} x1={0} x2={1920} y1={120 + i * 88} y2={120 + i * 88} stroke="#1a110c" strokeWidth={3} opacity={0.35} />)}
      <rect x={0} y={900} width={1920} height={180} fill="#3b2a1f" />
      {[0, 1, 2].map(i => <line key={i} x1={0} x2={1920} y1={930 + i * 44} y2={930 + i * 44} stroke="#2a1d16" strokeWidth={3} />)}
    </Svg>
    <H>What's in the tank</H>
    <Svg>
      {mv > 0.6 ? <g opacity={(mv - 0.6) / 0.4}>
        <path d={`M ${gx + gw - 10} ${py} H ${NX0} M ${NX1} ${py} H ${SX - 70}`} stroke="#59636f" strokeWidth={22} strokeLinecap="round" />
        <path d={`M ${NX0} ${py} H ${NX1}`} stroke={mix('#59636f', C.red, neckHot)} strokeWidth={8} />
        <rect x={NX0 - 8} y={py - 18} width={10} height={36} rx={3} fill="#3b434d" /><rect x={NX1 - 2} y={py - 18} width={10} height={36} rx={3} fill="#3b434d" />
        {neckHot > 0 ? <ellipse cx={(NX0 + NX1) / 2} cy={py} rx={52} ry={34} fill="none" stroke={C.red} strokeWidth={4} opacity={neckHot} /> : null}
        {/* fuel moving down the pipe; through the neck it can only go so fast */}
        {flow > 0 ? Array.from({length: 10}, (_, i) => {
          const sp = flow * 0.05, ph = ((S.f * sp) + i / 10) % 1;
          const x = lerp(gx + gw, SX - 74, ph);
          return <circle key={i} cx={x} cy={py} r={x > NX0 && x < NX1 ? 3 : 6} fill={C.amber} />;
        }) : null}
        {stuck ? Array.from({length: 5}, (_, i) => <circle key={i} cx={NX0 - 14 - i * 13} cy={py} r={7} fill={C.amber} opacity={0.9} />) : null}
      </g> : null}
      <Stove x={SX} y={900} s={1.1} flame={flame} ember={flame > 0 ? 0 : 0.25 * mv} seed="s31" />
      {calO > 0 ? <g opacity={calO}><Calendar x={1360} y={270} num={stuck ? '0' : String(N)} prev={String(Math.max(0, N - 1))} unit={unit || 'days'} sub={isDays ? `${Math.round(hours)} h` : undefined} flip={flip} /></g> : null}
      {stuck && S.on('thousand', 40) ? <text x={1510} y={660} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.red} opacity={li(S, 'thousand', 12, 40)}>stops short</text> : null}
      {S.on('aa') ? <g opacity={li(S, 'aa', 12)}><rect x={gx - 12} y={gy - 62} width={gw + 24} height={48} rx={8} fill="#d9c7a6" stroke="#6a4a30" strokeWidth={2} />
        <text x={gx + gw / 2} y={gy - 28} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={28} fill={C.ink}>{n(Bt.cap_mAh)} mAh</text></g> : null}
      {S.on('data') ? <g opacity={li(S, 'data', 12)}>
        <path d={`M ${(NX0 + NX1) / 2} ${py + 12} L ${(NX0 + NX1) / 2 + 20} ${py + 64}`} stroke="#c9b08a" strokeWidth={2} />
        <g transform={`rotate(-4, ${(NX0 + NX1) / 2 + 20}, ${py + 64})`}><rect x={(NX0 + NX1) / 2 - 120} y={py + 62} width={290} height={44} rx={6} fill="#e9e2d2" stroke="#8a7a5e" strokeWidth={2} />
          <text x={(NX0 + NX1) / 2 + 25} y={py + 93} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.ink}>datasheet: peak current</text></g>
      </g> : null}
    </Svg>
    <Gauge x={gx} y={gy} w={gw} h={gh} level={level} />
    <Pane at="aa" x={100} y={236} s={30} nowrap>AA: <B>{Bt.volts} V</B>, about <B>{n(Bt.cap_mAh)} mAh</B></Pane>
    <Sum at="cap" x={100} y={316} s={30}>capacity = current × time</Sum>
    <Pane at="thirty" x={100} y={410} s={30} nowrap>{Bt.runs[0].mA} mA → {Bt.runs[0].h} h <span style={{color: C.dim}}>(about {Math.floor(Bt.days_30)} days)</span></Pane>
    <Pane at="three" x={100} y={486} s={30} nowrap>{Bt.runs[1].mA} mA → {Bt.runs[1].h} h</Pane>
    <Pane at="thousand" x={100} y={562} s={30} nowrap>{n(Bt.runs[2].mA)} mA → <B c={C.red}>not even {Bt.runs[2].h} h</B></Pane>
    <Illus x={1360} y={850} t="illustration" />
  </>;
};

// ================================================================ S0302 The station logbook
const PX = 110, PY = 214, PW = 1100, PH = 720;
const COL = [140, 470, 720, 970, 1190], ROWY = [320, 430, 540, 650];
export const S0302: React.FC = () => {
  const S = useS();
  const L = V.log;
  const w = (k: string, d = 0, dur = 14) => li(S, k, dur, d);
  const page = gen.rectangle(PX, PY, PW, PH, {seed: 3, roughness: 1.1, stroke: '#a99a7c', strokeWidth: 2, fill: C.paper, fillStyle: 'solid'});
  const lineH = (y: number, s: number, x0 = COL[0], x1 = COL[4]) => gen.line(x0, y, x1, y, ink(s, 2.5));
  const lineV = (x: number, s: number) => gen.line(x, 250, x, 770, ink(s, 2.5));
  const dbl = (x0: number, x1: number, s: number) => [gen.line(x0 + 18, 680, x1 - 18, 680, ink(s, 3)), gen.line(x0 + 18, 692, x1 - 18, 692, ink(s + 1, 3))];
  // the little station map: one hut per row, ticked as its row is filled
  const ticks = [w('screen', 0, 10), w('proc', 0, 10), w('sending', 0, 10)];
  const MX = 1270, MY = 226, MW = 470, MH = 470;
  return <>
    <H>A logbook with columns</H>
    <Svg>
      <g opacity={li(S, 't0', 10)}><R d={page} /></g>
      {/* ruling: rows and the first two columns as the parts are listed */}
      {ROWY.map((y, i) => <R key={y} d={lineH(y, 10 + i)} t={w('list', i * 5, 18)} />)}
      <R d={lineV(COL[1], 20)} t={w('list', 6, 18)} />
      <R d={lineV(COL[2], 21)} t={w('list', 12, 18)} />
      <R d={lineV(COL[3], 22)} t={w('off', 0, 18)} />
      {/* part names */}
      {['screen', 'processor', 'radio'].map((p, i) => <Hand key={p} id={'p' + i} x={COL[0] + 10} y={ROWY[i] + 72} t={w('list', 10 + i * 8, 14)} s={42}>{p}</Hand>)}
      {/* on column */}
      <Hand id="h1" x={(COL[1] + COL[2]) / 2} y={296} anchor="middle" w={160} t={w('column', 0, 10)} s={40} c={C.blueInk}>on</Hand>
      <Hand id="h2" x={(COL[2] + COL[3]) / 2} y={296} anchor="middle" w={200} t={w('column', 10, 12)} s={40} c={C.blueInk}>asleep</Hand>
      <Hand id="h3" x={(COL[3] + COL[4]) / 2} y={296} anchor="middle" w={210} t={w('sending', 0, 12)} s={40} c={C.blueInk}>sending</Hand>
      <Hand id="v1" x={(COL[1] + COL[2]) / 2} y={ROWY[0] + 72} anchor="middle" w={180} t={w('screen', 0, 14)} s={42}>{L.rows[0][1]} mA</Hand>
      <Hand id="v2" x={(COL[1] + COL[2]) / 2} y={ROWY[1] + 72} anchor="middle" w={190} t={w('proc', 0, 14)} s={42}>{L.rows[1][1]} mA</Hand>
      {dbl(COL[1], COL[2], 30).map((d, i) => <R key={i} d={d} t={w('total', i * 6, 12)} />)}
      <Hand id="t1" x={(COL[1] + COL[2]) / 2} y={752} anchor="middle" w={210} t={w('total', 10, 14)} s={46} c={C.red}>{L.on_total} mA</Hand>
      {/* asleep column */}
      <Hand id="a1" x={(COL[2] + COL[3]) / 2} y={ROWY[0] + 72} anchor="middle" w={60} t={w('off', 12, 10)} s={42}>{L.rows[0][2]}</Hand>
      <Hand id="a2" x={(COL[2] + COL[3]) / 2} y={ROWY[1] + 62} anchor="middle" w={170} t={w('sleep', 0, 14)} s={42}>{Math.round(L.rows[1][2] * 1000)} µA</Hand>
      <Hand id="a3" x={(COL[2] + COL[3]) / 2} y={ROWY[1] + 98} anchor="middle" w={170} t={w('sleep', 14, 14)} s={28} c="#5b5446">= {L.rows[1][2]} mA</Hand>
      {dbl(COL[2], COL[3], 40).map((d, i) => <R key={i} d={d} t={w('column', 24 + i * 6, 12)} />)}
      <Hand id="t2" x={(COL[2] + COL[3]) / 2} y={752} anchor="middle" w={210} t={w('column', 34, 14)} s={46} c={C.red}>{L.sleep_total} mA</Hand>
      {/* radio: from its datasheet */}
      <Hand id="r1" x={(COL[3] + COL[4]) / 2} y={ROWY[2] + 50} anchor="middle" w={160} t={w('sending', 8, 12)} s={30} c="#5b5446">from its</Hand>
      <Hand id="r2" x={(COL[3] + COL[4]) / 2} y={ROWY[2] + 86} anchor="middle" w={160} t={w('sending', 16, 12)} s={30} c="#5b5446">datasheet</Hand>
      {/* map of the station */}
      <g opacity={li(S, 'list', 14)}>
        <rect x={MX} y={MY} width={MW} height={MH} rx={14} fill="#0b1422" stroke={rgba(C.dim, 0.35)} strokeWidth={2} />
        <rect x={MX + 14} y={MY + 300} width={MW - 28} height={MH - 314} rx={8} fill="#dfe8f2" />
        <Hut x={MX + 90} y={MY + 330} w={120} h={80} light={0.8} sign="SCREEN" signS={18} seed="m1" glow={false} pipe={false} />
        <Hut x={MX + 235} y={MY + 330} w={130} h={86} light={0.8} cupola sign="COMMAND" signS={16} seed="m2" glow={false} pipe={false} />
        <Hut x={MX + 385} y={MY + 330} w={110} h={76} light={0.8} sign="RADIO" signS={18} seed="m3" glow={false} pipe={false} />
        <line x1={MX + 418} x2={MX + 418} y1={MY + 120} y2={MY + 240} stroke="#9aa7b6" strokeWidth={4} />
        <path d={`M ${MX + 404} ${MY + 130} L ${MX + 418} ${MY + 120} L ${MX + 432} ${MY + 130}`} stroke="#9aa7b6" strokeWidth={3} fill="none" />
        {[90, 235, 385].map((dx, i) => ticks[i] > 0 ? <g key={i} transform={`translate(${MX + dx},${MY + 400}) scale(${0.6 + 0.4 * ticks[i]})`} opacity={ticks[i]}>
          <circle r={24} fill={C.amber} /><path d="M -11 0 L -3 9 L 12 -9" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g> : null)}
      </g>
    </Svg>
    <Pane at="add" x={1270} y={720} s={28} nowrap>currents add <span style={{color: C.dim}}>(same voltage)</span></Pane>
    <Pane at="notice" x={1270} y={800} w={470} s={26}>states a user would notice, not the states in your code</Pane>
    <Illus x={1270} y={180} t="illustration" at="list" />
  </>;
};

// ================================================================ S0303 Pause: one day on a dial
const DCX = 560, DCY = 610, DR = 300;
const arc = (a0: number, a1: number, r: number) => {
  const p = (a: number) => [DCX + r * Math.sin(a * 2 * Math.PI), DCY - r * Math.cos(a * 2 * Math.PI)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `M ${DCX} ${DCY} L ${x0} ${y0} A ${r} ${r} 0 ${a1 - a0 > 0.5 ? 1 : 0} 1 ${x1} ${y1} Z`;
};
const Slip: React.FC<{x: number; y: number; at: string; children: React.ReactNode}> = ({x, y, at, children}) => (
  <In at={at} x={x} y={y} from="left"><div style={{background: C.paper, color: C.ink, fontFamily: HAND, fontWeight: 700, fontSize: 38, padding: '8px 22px', borderRadius: 6, transform: 'rotate(-1.2deg)', boxShadow: '0 6px 18px rgba(0,0,0,0.35)', whiteSpace: 'nowrap'}}>{children}</div></In>
);
export const S0303: React.FC = () => {
  const S = useS();
  const Dy = V.duty;
  const onW = ez(S, 'on', 16), sl = ez(S, 'asleep', 36);
  const cur = S.on('cur');
  return <>
    <H>Pause: the average</H>
    <Svg>
      <circle cx={DCX} cy={DCY} r={DR + 16} fill="#0b1422" stroke="#3a4f6c" strokeWidth={4} />
      {sl > 0 ? <path d={arc(Dy.duty, Dy.duty + (1 - Dy.duty) * sl - 1e-4, DR)} fill={C.ice} opacity={0.85} /> : null}
      {onW > 0 ? <path d={arc(0, Dy.duty * onW, DR)} fill={C.ember} /> : null}
      {Array.from({length: 24}, (_, i) => { const a = i / 24 * 2 * Math.PI, r0 = DR + 2, r1 = DR + (i % 6 === 0 ? 30 : 16); return <line key={i} x1={DCX + r0 * Math.sin(a)} y1={DCY - r0 * Math.cos(a)} x2={DCX + r1 * Math.sin(a)} y2={DCY - r1 * Math.cos(a)} stroke={C.snow} strokeWidth={i % 6 === 0 ? 4 : 2} />; })}
      {[0, 6, 12, 18].map(h => { const a = h / 24 * 2 * Math.PI, r = DR + 58; return <text key={h} x={DCX + r * Math.sin(a)} y={DCY - r * Math.cos(a) + 10} textAnchor="middle" fontFamily={MONO} fontSize={28} fill={C.dim}>{h} h</text>; })}
      <circle cx={DCX} cy={DCY} r={92} fill="#0b1422" stroke="#3a4f6c" strokeWidth={3} />
      <text x={DCX} y={DCY + 14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={36} fill={C.snow}>one day</text>
      {onW > 0 ? <g opacity={onW}><path d={`M ${DCX + 30} ${DCY - DR - 4} Q ${DCX + 90} ${DCY - DR - 90} ${DCX + 190} ${DCY - DR - 70}`} stroke={C.ember} strokeWidth={3} fill="none" />
        <text x={DCX + 200} y={DCY - DR - 62} fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.ember}>on: 1%</text></g> : null}
    </Svg>
    <Slip x={1040} y={300} at="on"><span>on: </span><span style={{color: C.red}}>{cur ? `${Dy.on_mA} mA` : '____'}</span><span> for {Math.round(Dy.duty * 100)}% of the time</span></Slip>
    <Slip x={1040} y={400} at="asleep"><span>asleep: </span><span style={{color: C.blueInk}}>{cur ? `${Dy.sleep_mA} mA` : '____'}</span><span> for {Math.round((1 - Dy.duty) * 100)}%</span></Slip>
    <In at="q" x={1040} y={540} from="pop"><div style={{border: `4px dashed ${C.amber}`, borderRadius: 14, padding: '12px 30px', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.amber, whiteSpace: 'nowrap', background: 'rgba(8,15,27,0.8)'}}>average = ?</div></In>
    <In at="aa" x={1040} y={660} from="pop"><div style={{border: `4px dashed ${C.amber}`, borderRadius: 14, padding: '12px 30px', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.amber, whiteSpace: 'nowrap', background: 'rgba(8,15,27,0.8)'}}>a {n(V.battery.cap_mAh)} mAh AA lasts = ?</div></In>
    <Ring x={1500} y={860} />
  </>;
};

// ================================================================ S0304 Levelling the snow
const X0 = 140, X1 = 1400, BASE = 900, KMA = 560 / V.duty.on_mA;   // px per mA (the on current stands 560 px)
export const S0304: React.FC = () => {
  const S = useS();
  const Dy = V.duty;
  const W = X1 - X0;
  const p = smooth(clamp01((S.f - S.at('one')) / Math.max(30, S.at('together') + 12 - S.at('one'))));
  const px = X0 + p * W;
  const onW = Dy.duty * W;
  const sleepH = Dy.sleep_mA * KMA, onH = Dy.on_mA * KMA;
  const layerE = Dy.on_part * KMA, layerI = Dy.sleep_part * KMA;      // ember and ice parts of the level layer
  // what the plank has gathered and not yet laid down (area kept)
  const collected = Dy.on_part * Math.min(1, p / Dy.duty) + Dy.sleep_part * Math.max(0, (p - Dy.duty) / (1 - Dy.duty));
  const pile = Math.max(0, collected - Dy.avg_mA * p);
  const pileH = Math.sqrt(pile * KMA * W);                         // a wedge twice as long as it is tall
  const done = p >= 1;
  // the inset: the level layer magnified
  const MAG = 30, IX = 760, IY = 430, IW = 460, IH = (layerE + layerI) * MAG;
  const inset = ez(S, 'together', 20, 14);
  // the gauges: R1 counts down 609 days; a ghost, always on, empties in 10
  const g3 = S.at('three'), refill = clamp01((S.f - g3) / 10), drain = clamp01((S.f - g3 - 12) / 84);
  const r1 = S.f < g3 ? V.gauge.winter : refill < 1 ? lerp(V.gauge.winter, 1, refill) : 1 - drain;
  const days = Math.round(drain * Dy.life_days);
  const gl = S.at('left'), gd = clamp01((S.f - gl - 8) / 6);
  const sleepHot = li(S, 'sleep', 14);
  return <>
    <H>About a fifth of a milliamp</H>
    <Svg>
      {/* axes */}
      <line x1={X0} x2={X1 + 20} y1={BASE} y2={BASE} stroke={C.snow} strokeWidth={3} />
      <line x1={X0} x2={X0} y1={BASE} y2={BASE - onH - 30} stroke={C.snow} strokeWidth={3} />
      {[0, 6, 12, 18, 24].map(h => <text key={h} x={X0 + W * h / 24} y={BASE + 40} textAnchor="middle" fontFamily={MONO} fontSize={26} fill={C.dim}>{h} h</text>)}
      <text x={X0 - 14} y={BASE - onH + 8} textAnchor="end" fontFamily={MONO} fontSize={24} fill={C.dim} opacity={1 - li(S, 'one', 20)}>{Dy.on_mA}</text>
      {/* the slab of sleep, and the thin block of on, right of the plank */}
      {px < X0 + onW ? <rect x={px} y={BASE - onH} width={X0 + onW - px} height={onH} fill={C.ember} /> : null}
      <rect x={Math.max(px, X0 + onW)} y={BASE - sleepH} width={X1 - Math.max(px, X0 + onW)} height={sleepH} fill={C.ice} />
      {/* the level layer behind the plank: ember under ice, 61 : 39 */}
      {p > 0 ? <><rect x={X0} y={BASE - layerE} width={px - X0} height={layerE} fill={C.ember} /><rect x={X0} y={BASE - layerE - layerI} width={px - X0} height={layerI} fill={mix(C.ice, '#ffffff', sleepHot * 0.5)} /></> : null}
      {/* the pile pushed ahead of the plank */}
      {pileH > 1 && !done ? <path d={`M ${px} ${BASE} L ${px} ${BASE - pileH} Q ${px + pileH * 0.7} ${BASE - pileH * 0.75} ${px + pileH * 2} ${BASE} Z`} fill={mix(C.ember, C.ice, 0.25)} /> : null}
      {/* the plank */}
      {S.on('one') && !done ? <g transform={`rotate(-8, ${px}, ${BASE})`}><rect x={px - 16} y={BASE - 150} width={18} height={150} rx={3} fill="#a87b52" stroke="#5d3b26" strokeWidth={3} /></g> : null}
      {done ? <g opacity={li(S, 'together', 12, 12)}><line x1={X0} x2={X1} y1={BASE - layerE - layerI} y2={BASE - layerE - layerI} stroke={C.amber} strokeWidth={2} strokeDasharray="8 6" />
        <text x={X1 + 10} y={BASE - 20} fontFamily={MONO} fontWeight={700} fontSize={26} fill={C.amber}>{Dy.avg_mA.toFixed(3)} mA</text></g> : null}
      {/* the inset */}
      {inset > 0 ? <g opacity={inset}>
        <path d={`M ${IX} ${IY + IH + 60} L ${1000} ${BASE - 12} M ${IX + IW} ${IY + IH + 60} L ${1040} ${BASE - 12}`} stroke={C.dim} strokeWidth={2} strokeDasharray="5 6" />
        <rect x={994} y={BASE - 14} width={52} height={16} fill="none" stroke={C.dim} strokeWidth={2} />
        <rect x={IX - 20} y={IY - 50} width={IW + 40} height={IH + 110} rx={14} fill="#0b1422" stroke={rgba(C.dim, 0.5)} strokeWidth={2} />
        <rect x={IX} y={IY + IH - layerE * MAG} width={IW} height={layerE * MAG} fill={C.ember} />
        <rect x={IX} y={IY} width={IW} height={layerI * MAG} fill={mix(C.ice, '#ffffff', sleepHot * 0.5)} />
        {sleepHot > 0 ? <rect x={IX - 4} y={IY - 4} width={IW + 8} height={layerI * MAG + 8} fill="none" stroke={C.snow} strokeWidth={4} opacity={sleepHot} /> : null}
        <text x={IX} y={IY - 16} fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.dim}>height ×{MAG}</text>
        <g opacity={sleepHot}><text x={IX + IW / 2} y={IY + IH - layerE * MAG / 2 + 12} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={34} fill={C.ink}>on {Dy.on_share_pct.toFixed(0)}%</text>
        <text x={IX + IW / 2} y={IY + layerI * MAG / 2 + 12} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={34} fill={C.ink}>asleep {Dy.sleep_share_pct.toFixed(0)}%</text></g>
      </g> : null}
    </Svg>
    <Sum at="one" x={100} y={206} s={32}>
      <span>{Dy.duty} × {Dy.on_mA}</span>
      <span style={{opacity: li(S, 'ninety', 10)}}> + {1 - Dy.duty} × {Dy.sleep_mA}</span>
      <span> = {Dy.on_part}</span>
      <span style={{opacity: li(S, 'ninety', 10, 10)}}> + {Dy.sleep_part.toFixed(3)}</span>
      <span style={{opacity: li(S, 'together', 10)}}> = <B>{Dy.avg_mA.toFixed(3)} mA</B></span>
    </Sum>
    <Sum at="three" x={100} y={280} s={30}>{n(V.battery.cap_mAh)} mAh ÷ {Dy.avg_mA.toFixed(3)} mA ≈ {n(Dy.life_h)} h ≈ <B>{Dy.life_days} days</B></Sum>
    <Pane at="left" x={100} y={356} s={28} nowrap>always on: about <B c={C.red}>{Math.round(Dy.always_on_days)} days</B></Pane>
    <Pane at="sleep" x={100} y={428} s={28} nowrap>sleep is <B c={C.ice}>{Math.round(Dy.sleep_share_pct)}%</B> of the average</Pane>
    {/* the gauges */}
    {S.on('left') ? <Gauge x={1660} y={150} w={92} h={820} level={1 - gd} ghost label="ON" id="ghost" o={li(S, 'left', 8)} /> : null}
    <Gauge level={r1} />
    {S.on('three') ? <div style={{position: 'absolute', left: 1430, top: 560, opacity: li(S, 'three', 10), background: 'rgba(8,15,27,0.85)', borderRadius: 10, padding: '6px 14px', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.amber, whiteSpace: 'nowrap', transform: S.on('left') ? 'translateX(-110px)' : undefined}}>{days} days</div> : null}
    {S.on('left') ? <div style={{position: 'absolute', left: 1430, top: 640, opacity: li(S, 'left', 10), background: 'rgba(8,15,27,0.85)', borderRadius: 10, padding: '6px 14px', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.red, whiteSpace: 'nowrap', transform: 'translateX(-110px)'}}>always on: {Math.round(gd * Dy.always_on_days)} days</div> : null}
  </>;
};

// ================================================================ S0305 The daily ration
const CW = 22, CH = 34, GX0 = 200, GY0 = 310;
export const S0305: React.FC = () => {
  const S = useS();
  const Ra = V.ration, Bk = V.backwards;
  // R1 moves to the left of the grid and pours itself into 365 cups, month by month
  const mv = ez(S, 'year', 30);
  const gx = lerp(1784, 40, mv), gy = lerp(150, GY0 - 40, mv), gh = lerp(820, 12 * (CH + 6) + 60, mv), gw = lerp(92, 80, mv);
  const fill = clamp01((S.f - S.at('year', 24)) / 44);                 // share of the year poured into cups
  const cupsFull = Math.round(fill * 365);
  const fwdAt = Math.min(S.at('allows', 70), S.at('share', -16));
  const fwd = ez(S, fwdAt, 22);
  const big = {x: 1120, y: 400};
  const scoop = ez(S, 'share', 26), pour = clamp01((S.f - S.at('half')) / 40), barFill = clamp01((S.f - S.at('half', 12)) / 34);
  const cupLevel = 1 - (Ra.sleep_mAh / Ra.per_day_mAh) * scoop - (Ra.left_mAh / Ra.per_day_mAh) * barFill;
  const BX = 1050, BT = 560, BH = 300, MAXMIN = 40;                     // the minutes bar: 0..40 min
  const gaugeO = 1 - li(S, 'year', 16, 60);
  let k = 0;
  const qs = ['How big and how costly can the battery be?', 'How long between changes?', 'What draws the most?', "What are the device's states,", 'and how long can it spend in each?'];
  const page = gen.rectangle(1340, 330, 400, 660, {seed: 51, roughness: 1.1, stroke: '#a99a7c', strokeWidth: 2, fill: C.paper, fillStyle: 'solid'});
  return <>
    <H>Run it backwards</H>
    <Svg>
      {/* 365 ration cups, one row per month */}
      {S.on('year') ? Ra.months.map((m, r) => Array.from({length: m}, (_, c) => {
        const i = k++, x = GX0 + c * CW, y = GY0 + r * (CH + 6);
        const isFwd = r === 0 && c === 0;
        const full = i < cupsFull;
        return <g key={i} opacity={li(S, 'year', 10, 10)}>
          <path d={`M ${x + 3} ${y + 4} L ${x + 6} ${y + CH - 2} L ${x + CW - 8} ${y + CH - 2} L ${x + CW - 5} ${y + 4} Z`} fill={full && !(isFwd && fwd > 0) ? C.amber : 'none'} stroke={rgba(C.snow, 0.55)} strokeWidth={1.5} />
        </g>;
      })) : null}
      {S.on('year', 20) ? Ra.months.map((m, r) => <text key={r} x={GX0 - 12} y={GY0 + r * (CH + 6) + 26} textAnchor="end" fontFamily={MONO} fontSize={20} fill={C.dim} opacity={li(S, 'year', 12, 20)}>{m}</text>) : null}
      {/* the cup that comes forward */}
      {fwd > 0 ? (() => {
        const x = lerp(GX0 + CW / 2, big.x, fwd), y = lerp(GY0 + CH / 2, big.y, fwd), s = lerp(1, 6, fwd);
        const lv = cupLevel;
        return <g transform={`translate(${x},${y}) scale(${s})`}>
          <clipPath id="cupclip"><path d="M -10 -13 L -7 15 L 7 15 L 10 -13 Z" /></clipPath>
          <rect x={-12} y={15 - 28 * lv} width={24} height={28 * lv} fill={C.amber} clipPath="url(#cupclip)" />
          <path d="M -10 -13 L -7 15 L 7 15 L 10 -13" fill="none" stroke={C.snow} strokeWidth={1.2 / Math.max(1, s / 2)} />
        </g>;
      })() : null}
      {/* the scoop: a whole day asleep comes out first */}
      {scoop > 0 ? (() => {
        const sx = lerp(big.x + 10, 1250, scoop), sy = lerp(big.y - 40, 310, scoop);
        return <g opacity={Math.min(1, scoop * 3)}>
          <path d={`M ${sx + 40} ${sy - 10} L ${sx + 86} ${sy - 56}`} stroke="#8a96a6" strokeWidth={8} strokeLinecap="round" />
          <path d={`M ${sx - 40} ${sy - 10} Q ${sx} ${sy + 40} ${sx + 44} ${sy - 10} Z`} fill={C.ice} stroke="#8a96a6" strokeWidth={4} />
        </g>;
      })() : null}
      {/* pouring into the minutes bar */}
      {pour > 0 && pour < 1 ? <path d={`M ${big.x + 40} ${big.y + 80} Q ${big.x + 40} ${BT - 20} ${BX + 50} ${BT + BH * (1 - barFill * Ra.awake_min / MAXMIN)}`} stroke={C.amber} strokeWidth={8} fill="none" opacity={0.85} /> : null}
      {S.on('half') ? <g opacity={li(S, 'half', 10)}>
        <rect x={BX} y={BT} width={100} height={BH} rx={10} fill="#1a2536" stroke="#5b6f8c" strokeWidth={3} />
        <rect x={BX + 6} y={BT + BH - 6 - (BH - 12) * barFill * Ra.awake_min / MAXMIN} width={88} height={(BH - 12) * barFill * Ra.awake_min / MAXMIN} rx={6} fill={C.amber} />
        {[0, 10, 20, 30, 40].map(m => <g key={m}><line x1={BX + 100} x2={BX + 116} y1={BT + BH - 6 - (BH - 12) * m / MAXMIN} y2={BT + BH - 6 - (BH - 12) * m / MAXMIN} stroke={C.snow} strokeWidth={2} />
          <text x={BX + 124} y={BT + BH - (BH - 12) * m / MAXMIN} fontFamily={MONO} fontSize={22} fill={m === Ra.awake_min ? C.amber : C.dim}>{m}</text></g>)}
        <text x={BX + 50} y={BT + BH + 32} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.dim}>min awake</text>
      </g> : null}
      {/* the logbook margin, with the five questions */}
      {S.on('back') ? <g opacity={li(S, 'back', 12)}><R d={page} />
        <Hand id="qh" x={1365} y={392} t={li(S, 'back', 14, 4)} s={34} c={C.blueInk} w={340}>the questions</Hand></g> : null}
      {qs.map((q, i) => {
        const words = q.split(' '), lines: string[] = [];
        let cur = '';
        for (const wd of words) { if ((cur + ' ' + wd).trim().length > 22) { lines.push(cur.trim()); cur = wd; } else cur += ' ' + wd; }
        lines.push(cur.trim());
        const y0 = 456 + i * 106;
        return <g key={i}>{lines.map((ln, j) => <Hand key={j} id={`q${i}${j}`} x={1365} y={y0 + j * 40} t={li(S, `q${i + 1}`, 14, j * 10)} s={30} w={360}>{(j === 0 ? `${i + 1}. ` : '   ') + ln}</Hand>)}</g>;
      })}
    </Svg>
    {gaugeO > 0 ? <Gauge x={gx} y={gy} w={gw} h={gh} level={1 - fill} o={gaugeO} /> : null}
    <Sum at="year" x={100} y={206} s={30}>1 year = {n(Bk.hours)} h</Sum>
    <Sum at="allows" x={470} y={206} s={30}>{n(V.battery.cap_mAh)} ÷ {n(Bk.hours)} = <B>{Bk.allowed_mA} mA</B> allowed</Sum>
    {fwd > 0 ? <div style={{position: 'absolute', left: big.x - 125, top: big.y + 96, opacity: fwd, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.amber, background: 'rgba(8,15,27,0.85)', borderRadius: 10, padding: '4px 14px', whiteSpace: 'nowrap'}}>{Ra.per_day_mAh} mAh a day</div> : null}
    {scoop > 0.5 ? <div style={{position: 'absolute', left: 1150, top: 226, opacity: (scoop - 0.5) * 2, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.ice, background: 'rgba(8,15,27,0.85)', borderRadius: 10, padding: '4px 14px', whiteSpace: 'nowrap'}}>a day asleep: {Ra.sleep_mAh} mAh</div> : null}
    <Sum at="half" d={30} x={100} y={920} s={28}>{Ra.per_day_mAh} mAh a day: sleep {Ra.sleep_mAh}, left {Ra.left_mAh.toFixed(2)} → <B>about {Ra.awake_min} min a day awake</B></Sum>
  </>;
};
