// Measuring it, part two (S0204 to S0206).
import React from 'react';
import {scaleLog} from 'd3';
import {dropShadow} from '@remotion/effects/drop-shadow';
import {C, FONT, H, MONO, Svg, rgba, useS, In, T} from '../kit';
import {Fx, Illus} from '../fx';
import {V, n} from '../values';
import {Ground, Hut, FuelStore, Meter, DIAL, sockAt} from '../station';
import {Pane, Sum, B, clamp01, ez, lerp, li, since, smooth} from '../motifs';

/** Current and voltage in the unit the narration uses. */
const unitI = (a: number) => a >= 1e-3 ? `${+(a * 1e3).toPrecision(3)} mA` : `${+(a * 1e6).toPrecision(3)} µA`;
const unitV = (v: number) => v >= 1e-3 ? `${+(v * 1e3).toPrecision(3)} mV` : `${+(v * 1e6).toPrecision(3)} µV`;

// ================================================================ S0204 The readable band
const AX = 1080, AY0 = 960, AY1 = 250;
export const S0204: React.FC = () => {
  const S = useS();
  const P = V.pause_s2;
  const y = scaleLog().domain([V.axis.lo_V, V.axis.hi_V]).range([AY0, AY1]);
  const ticks = Array.from({length: V.axis.decades + 1}, (_, i) => V.axis.lo_V * 10 ** i);
  const axisP = ez(S, 't0', 24, 12), bandP = ez(S, 'choose', 20, 16);
  const rows = V.table as {i_A: number; r_ohm: number; v_V: number}[];
  const keys = ['r1', 'r2', 'r3', 'r4'];
  const verdictTxt: Record<string, string> = {easy: 'easy', 'too small': 'most meters can’t see it', 'good meter': 'needs a very good meter'};
  return <>
    <H>Forty-five microamps</H>
    <Sum x={100} y={240} s={40}>{P.v_mV} mV ÷ {P.r_ohm} Ω = <B c={C.snow}>{P.i_uA} µA</B></Sum>
    <Pane at="same" x={100} y={340} s={28} nowrap>the same current flows through resistor and board</Pane>
    <Svg>
      {/* bands: where a meter can read */}
      {bandP > 0 ? <g opacity={bandP}>
        <rect x={AX} y={y(1)} width={640} height={y(V.bands.most) - y(1)} fill={rgba(C.ice, 0.16)} />
        <rect x={AX} y={y(V.bands.most)} width={640} height={y(V.bands.good) - y(V.bands.most)} fill={rgba(C.amber, 0.2)} />
        <rect x={AX} y={y(V.bands.good)} width={640} height={AY0 - y(V.bands.good)} fill="#050a12" opacity={0.75} />
        <text x={AX + 624} y={y(1) + 36} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.ice}>most meters</text>
        <text x={AX + 624} y={y(V.bands.good) - 16} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.amber}>a very good meter</text>
        <text x={AX + 624} y={AY0 - 20} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.dim}>too small to see</text>
      </g> : null}
      {/* the log axis, one decade per notch */}
      {axisP > 0 ? <g opacity={axisP}>
        <line x1={AX} x2={AX} y1={AY0} y2={lerp(AY0, AY1, axisP)} stroke={C.snow} strokeWidth={4} />
        {ticks.map(t => y(t) >= lerp(AY0, AY1, axisP) - 1 ? <g key={t}><line x1={AX - 14} x2={AX} y1={y(t)} y2={y(t)} stroke={C.snow} strokeWidth={3} />
          <text x={AX - 22} y={y(t) + 9} textAnchor="end" fontFamily={MONO} fontSize={26} fill={C.dim}>{unitV(t).replace('1000 mV', '1 V')}</text></g> : null)}
      </g> : null}
      {rows.map((r, k) => {
        if (!S.on(keys[k])) return null;
        const t = since(S, keys[k]), mx = AX + 80 + k * 130;
        // drops from above the axis to its voltage; the 23 uV row falls straight through the bands into the dark
        const fall = clamp01(t / 26), yy = lerp(AY1 - 40, y(r.v_V), fall * fall);
        const hit = fall >= 1, col = V.verdict[k] === 'easy' ? C.ice : V.verdict[k] === 'good meter' ? C.amber : C.red;
        return <g key={k}>
          <line x1={AX} x2={mx} y1={yy} y2={yy} stroke={col} strokeWidth={2} strokeDasharray="6 6" opacity={hit ? 0.8 : 0} />
          <circle cx={mx} cy={yy} r={16} fill={col} stroke={C.bg} strokeWidth={3} />
          {hit ? <text x={mx + 24} y={yy - 18} fontFamily={MONO} fontWeight={700} fontSize={26} fill={C.snow}>{unitV(r.v_V)}</text> : null}
        </g>;
      })}
    </Svg>
    {rows.map((r, k) => <In key={k} at={keys[k]} x={100} y={440 + k * 128} w={800} from="left">
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(8,15,27,0.82)', borderRadius: 12, padding: '10px 18px', border: `1.5px solid ${rgba(C.dim, 0.25)}`}}>
        <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 600, color: C.snow, whiteSpace: 'nowrap'}}>{unitI(r.i_A)} × {r.r_ohm} Ω = <b>{unitV(r.v_V)}</b></span>
        <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, whiteSpace: 'nowrap', color: V.verdict[k] === 'easy' ? C.ice : V.verdict[k] === 'good meter' ? C.amber : C.red, opacity: li(S, keys[k], 10, 26)}}>{verdictTxt[V.verdict[k]]}</span>
      </div></In>)}
    <Illus x={AX + 10} y={194} t="illustration: readable bands" />
  </>;
};

// ================================================================ S0205 The gatehouse's shadow
/** The gatehouse: a narrow booth on the supply line, labelled with its resistance. (x, y) is the middle of its base. */
export const Gatehouse: React.FC<{x: number; y: number; s?: number; label: string; o?: number}> = ({x, y, s = 1, label, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-50} y={-150} width={100} height={150} fill="#7b5034" stroke="#4a2e1c" strokeWidth={3} />
    {[1, 2, 3, 4, 5, 6].map(i => <line key={i} x1={-50} x2={50} y1={-150 + i * 21} y2={-150 + i * 21} stroke="#5f3d27" strokeWidth={2} />)}
    <polygon points="-66,-148 0,-196 66,-148" fill="#3d2b22" /><polyline points="-70,-154 0,-204 70,-154" fill="none" stroke={C.snow} strokeWidth={9} strokeLinecap="round" />
    <rect x={-46} y={-120} width={92} height={40} rx={5} fill="#d9c7a6" stroke="#6a4a30" strokeWidth={2} />
    <text x={0} y={-90} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={26} fill={C.ink}>{label}</text>
    <rect x={-22} y={-62} width={44} height={62} fill="#4a2e1c" />
  </g>
);
const GX5 = 720, GY5 = 820;
export const S0205: React.FC = () => {
  const S = useS();
  const b = V.burden, sm = V.burden_small;
  const grow = ez(S, 'three', 30);
  const r = lerp(sm.r_ohm, b.r_ohm, grow);
  const drop = (b.i_mA * 1e-3) * r;                     // volts lost in the gatehouse
  const lift = ez(S, 'zero', 26), plank = ez(S, 'zero', 18, 24);
  const shadowOn = S.on('share') && !S.on('zero', 26);
  const len = lerp(40, 420, grow) * (1 - lift);
  const effects = shadowOn ? [dropShadow({offsetX: len, offsetY: 14, radius: 14 + grow * 10, opacity: 0.7 * li(S, 'share', 12), color: '#02060d'})] : [];
  const BX = 1640, BT = 330, BH = 560;                   // the 3 V bar
  const share = (drop / 3) * BH * (1 - lift);
  const left = 3 - drop * (1 - lift);
  return <>
    <H>The resistor takes its share</H>
    <Svg>
      <Ground y0={830} seed="s25" />
      <FuelStore x={240} y={GY5} s={0.95} />
      {/* the supply line on short poles */}
      {[420, 560, 900].map(px => <rect key={px} x={px - 5} y={640} width={10} height={GY5 - 636} fill="#5d3b26" />)}
      <path d={`M 320 650 H ${GX5 - 40} M ${GX5 + 40} 650 H 1060`} stroke="#3b4656" strokeWidth={6} fill="none" />
      {plank > 0 ? <g transform={`translate(0,${(1 - plank) * -120})`} opacity={plank}><rect x={GX5 - 80} y={640} width={160} height={22} rx={4} fill="#a87b52" stroke="#5d3b26" strokeWidth={3} />
        <text x={GX5} y={622} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={30} fill={C.snow}>0 Ω</text></g> : null}
      <Hut x={1200} y={GY5} w={400} h={240} light={0.85} sign="BOARD" signS={24} seed="bd5" />
    </Svg>
    {/* only the gatehouse is in the effect, so its shadow falls across the hut drawn beneath it */}
    <Fx x={560} y={380} w={1000} h={460} effects={effects}>
      <svg width={1000} height={460} style={{position: 'absolute', left: 0, top: 0}}><g transform="translate(-560,-380)">
        <g transform={`translate(0,${-lift * 160})`}><Gatehouse x={GX5} y={GY5} s={lerp(1, 1.7, grow)} label={r >= 99.5 ? '100 Ω' : `${Math.round(r)} Ω`} o={1 - lift} /></g>
      </g></svg>
    </Fx>
    {/* the bar: 3 V split between gatehouse and hut */}
    <Svg>
      <rect x={BX} y={BT} width={90} height={BH} rx={10} fill="#1a2536" stroke="#5b6f8c" strokeWidth={3} />
      <rect x={BX + 6} y={BT + 6 + share} width={78} height={BH - 12 - share} rx={6} fill={C.amber} />
      {share > 0.5 ? <rect x={BX + 6} y={BT + 6} width={78} height={Math.max(2, share)} rx={4} fill={C.red} /> : null}
      <text x={BX + 45} y={BT - 16} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.snow}>3 V</text>
    </Svg>
    <div style={{position: 'absolute', left: BX - 170, top: BT + share + 40, width: 156, textAlign: 'right', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.amber, whiteSpace: 'nowrap'}}>{left > 2.995 ? '3' : Math.abs(left - b.left_V) < 0.005 ? String(b.left_V) : left.toFixed(2)} V</div>
    <div style={{position: 'absolute', left: BX - 150, top: BT + 500, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.amber, whiteSpace: 'nowrap', background: 'rgba(8,15,27,0.85)', borderRadius: 8, padding: '2px 10px'}}>the board</div>
    {share > 8 ? <div style={{position: 'absolute', left: BX - 220, top: BT - 2, width: 206, textAlign: 'right', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.red, whiteSpace: 'nowrap'}}>the resistor</div> : null}
    <Sum at="share" x={100} y={230} s={28}>{sm.r_ohm} Ω: {b.i_mA} mA × {sm.r_ohm} Ω = {sm.drop_mV} mV ({sm.share_pct}%)</Sum>
    <Sum at="three" x={100} y={300} s={28}>{b.r_ohm} Ω: {b.i_mA} mA × {b.r_ohm} Ω = <B c={C.red}>{b.drop_mV} mV ({b.share_pct}%)</B></Sum>
    <Pane at="board" x={100} y={374} s={28} nowrap>the board gets <B>{b.left_V} V</B></Pane>
    <Pane at="burden" x={520} y={374} s={28} c={C.red} nowrap>burden voltage</Pane>
    <Pane at="zero" x={820} y={374} s={28} nowrap>production: <B c={C.ice}>0 Ω</B>, just a wire</Pane>
    <Pane at="measure" x={1000} y={230} s={26} c={C.dim} nowrap>measure the real value: only a few percent accurate</Pane>
    <Illus x={100} y={970} t="illustration" />
  </>;
};

// ================================================================ S0206 The brownout
const SX = 120, SW = 1600, SY = 840, SH = 140;
export const S0206: React.FC = () => {
  const S = useS();
  const d = V.decades, T = V.trace;
  // the hut tries to wake twice: its window flickers up, sags and dies
  const k = since(S, 'wakes', 6);
  const pulse = (t: number) => t < 0 ? 0 : t < 6 ? t / 6 * 0.9 : t < 16 ? lerp(0.9, 0.35, (t - 6) / 10) : t < 22 ? lerp(0.35, 0, (t - 16) / 6) : 0;
  const light = S.on('wakes', 6) ? Math.max(pulse(k), pulse(k - 34)) : 0;
  const draw = ez(S, 'time', 60);
  const ys = scaleLog().domain([1e-7, 1e-2]).range([SY + SH - 18, SY + 18]);
  const pts: string[] = [];
  const per = SW / (T.window_s / T.period_s);
  for (let x = 0; x <= SW; x += 2) { const ph = (x % per) / per; const on = ph > 0.55 && ph < 0.565; pts.push(`${SX + x},${(on ? ys(T.awake_mA * 1e-3) : ys(T.asleep_uA * 1e-6)).toFixed(1)}`); }
  const MXs = 250, MYs = 330, MSs = 0.6;
  const sV = sockAt(MXs, MYs, MSs, 'V'), sC = sockAt(MXs, MYs, MSs, 'COM');
  return <>
    <H>Too wide for one range</H>
    <Svg>
      <Ground y0={720} seed="s26" ridge={false} />
      <path d="M 520 600 H 820 M 980 600 H 1160" stroke="#3b4656" strokeWidth={6} fill="none" />
      <path d={`M ${sC[0]} ${sC[1]} C ${sC[0] + 60} ${sC[1] + 30} 760 640 820 606`} stroke="#202833" strokeWidth={6} fill="none" />
      <path d={`M ${sV[0]} ${sV[1]} C ${sV[0] + 90} ${sV[1] + 20} 1000 650 980 606`} stroke={C.red} strokeWidth={6} fill="none" />
      <Gatehouse x={900} y={730} s={1.15} label="100 kΩ" />
      <Hut x={1330} y={730} w={360} h={200} light={light} ember={0.6 * (1 - light)} sign="BOARD" seed="bd6" glow={false} />
      <Meter x={MXs} y={MYs} s={MSs} text={(d.asleep_A * 100e3 * 1e3).toFixed(1)} unit="mV" angle={DIAL.V} red="V" />
      {/* the profiler strip: the current over time, on a log scale */}
      {S.on('time') ? <g opacity={li(S, 'time', 12)}>
        <rect x={SX - 10} y={SY} width={SW + 20} height={SH} rx={12} fill="#0b1320" stroke="#3a4f6c" strokeWidth={2} />
        <clipPath id="trc"><rect x={SX} y={SY} width={SW * draw} height={SH} /></clipPath>
        <polyline points={pts.join(' ')} fill="none" stroke={C.amber} strokeWidth={4} clipPath="url(#trc)" />
        <text x={SX + 10} y={ys(T.awake_mA * 1e-3) + 8} fontFamily={MONO} fontSize={22} fill={C.dim}>{T.awake_mA} mA</text>
        <text x={SX + 10} y={ys(T.asleep_uA * 1e-6) - 10} fontFamily={MONO} fontSize={22} fill={C.dim}>{T.asleep_uA} µA</text>
      </g> : null}
    </Svg>
    <Pane at="sleep" x={100} y={230} s={28} nowrap>asleep <B c={C.ice}>{T.asleep_uA} µA</B></Pane>
    <Pane at="awake" x={360} y={230} s={28} nowrap>awake <B>{T.awake_mA} mA</B></Pane>
    <Pane at="times" x={590} y={230} s={28} nowrap>{n(d.ratio)} times</Pane>
    <Pane at="ninety" x={1080} y={230} s={28} nowrap>{(100e3 / 1e3).toFixed(0)} kΩ: asleep <B c={C.ice}>{(d.asleep_A * 100e3 * 1e3).toFixed(0)} mV ✓</B></Pane>
    <Pane at="wakes" x={1080} y={310} s={28} nowrap>awake would need <B c={C.red}>{(d.awake_A * 100e3).toFixed(0)} V ✗</B></Pane>
    {S.on('wakes', 6) ? <div style={{position: 'absolute', left: 760, top: 420, opacity: li(S, 'wakes', 10, 6), fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.red, background: 'rgba(8,15,27,0.85)', borderRadius: 10, padding: '4px 14px', whiteSpace: 'nowrap'}}>needs {(d.awake_A * 100e3).toFixed(0)} V · has {V.loop_board.volts} V</div> : null}
    <Pane at="instant" x={100} y={762} s={26} c={C.dim} nowrap>a meter shows <B c={C.snow}>now</B></Pane>
    <Pane at="time" x={440} y={762} s={26} c={C.dim} nowrap>a profiler shows <B c={C.amber}>over time</B></Pane>
    <Illus x={1450} y={760} t="illustration" />
  </>;
};
