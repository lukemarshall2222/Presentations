// Power, and time (S0101 to S0103).
import React from 'react';
import {C, FONT, H, MONO, Svg, rgba, rnd, useS, In, T} from '../kit';
import {Illus} from '../fx';
import {V} from '../values';
import {Stove} from '../station';
import {Pane, Sum, B, clamp01, ez, lerp, li, since, smooth, mix} from '../motifs';

// ================================================================ S0101 A pane of clear glass
// The window's clear patch is current wide and voltage tall, so its area is the power. Scale: 60 px per mA, 170 px per volt.
const GX = 270, GY = 300, GW = 760, GH = 620, PXMA = 60, PXV = 170;
const FERNS = Array.from({length: 70}, (_, i) => {
  const x = GX + rnd('fx' + i) * GW, y = GY + rnd('fy' + i) * GH, a = rnd('fa' + i) * Math.PI * 2, L = 50 + rnd('fl' + i) * 110;
  let d = `M ${x.toFixed(1)} ${y.toFixed(1)} l ${(Math.cos(a) * L).toFixed(1)} ${(Math.sin(a) * L).toFixed(1)}`;
  for (let k = 1; k < 6; k++) { const t = k / 6, bx = x + Math.cos(a) * L * t, by = y + Math.sin(a) * L * t, bl = L * 0.32 * (1 - t);
    for (const sd of [-1, 1]) d += ` M ${bx.toFixed(1)} ${by.toFixed(1)} l ${(Math.cos(a + sd * 0.8) * bl).toFixed(1)} ${(Math.sin(a + sd * 0.8) * bl).toFixed(1)}`; }
  return d;
}).join(' ');
export const S0101: React.FC = () => {
  const S = useS();
  const s = V.s1_1;
  const melt = ez(S, 'clear', 30);
  const drop = ez(S, 'low', 34);
  const volts = lerp(s.v_hi, s.v_lo, drop);
  const cw = s.i_mA * PXMA * melt, ch = volts * PXV * melt;
  const bx = GX + 70, by = GY + GH - 50;            // bottom-left corner of the clear patch
  const pw = (s.i_mA * volts);
  return <>
    <H>Volts times amps</H>
    <Svg>
      <defs>
        <radialGradient id="room" cx="0.45" cy="0.75" r="0.8"><stop offset="0" stopColor="#ffb867" /><stop offset="0.45" stopColor="#b8582a" /><stop offset="1" stopColor="#3a1d12" /></radialGradient>
        <mask id="frost"><rect x={GX} y={GY} width={GW} height={GH} fill="white" /><rect x={bx} y={by - ch} width={cw} height={ch} fill="black" filter="url(#soft)" /></mask>
        <filter id="soft"><feGaussianBlur stdDeviation={3} /></filter>
      </defs>
      {/* the window frame and the warm room behind it */}
      <rect x={GX - 40} y={GY - 40} width={GW + 80} height={GH + 80} rx={10} fill="#8a5a3b" stroke="#5d3b26" strokeWidth={6} />
      <rect x={GX} y={GY} width={GW} height={GH} fill="url(#room)" />
      <g opacity={0.95}><Stove x={GX + 520} y={GY + GH - 20} s={1.25} flame={1} seed="win" /></g>
      {/* frost everywhere but the clear patch */}
      <g mask="url(#frost)">
        <rect x={GX} y={GY} width={GW} height={GH} fill="#dbe7f2" opacity={0.86} />
        <path d={FERNS} stroke="#ffffff" strokeWidth={2.2} opacity={0.75} fill="none" />
      </g>
      {/* where frost grows back: the lost 45% */}
      {drop > 0 ? <rect x={bx} y={by - s.v_hi * PXV} width={cw} height={(s.v_hi - volts) * PXV} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="12 8" opacity={li(S, 'low', 10)} /> : null}
      <rect x={bx} y={by - ch} width={cw} height={ch} fill="none" stroke={C.amber} strokeWidth={4} opacity={melt} />
      <line x1={GX + GW / 2} x2={GX + GW / 2} y1={GY} y2={GY + GH} stroke="#8a5a3b" strokeWidth={14} />
      <line x1={GX} x2={GX + GW} y1={GY + GH / 2} y2={GY + GH / 2} stroke="#8a5a3b" strokeWidth={14} />
      {/* axes: width is current, height is voltage */}
      {melt > 0 ? <g opacity={melt}>
        <line x1={bx} x2={bx + s.i_mA * PXMA} y1={GY + GH + 62} y2={GY + GH + 62} stroke={C.ice} strokeWidth={4} />
        {[0, 5, 10].map(m => <g key={m}><line x1={bx + m * PXMA} x2={bx + m * PXMA} y1={GY + GH + 52} y2={GY + GH + 72} stroke={C.ice} strokeWidth={3} /></g>)}
        <line x1={GX - 70} x2={GX - 70} y1={by} y2={by - s.v_hi * PXV} stroke={C.ice} strokeWidth={4} />
        {[0, 1, 2, 3].map(v => <g key={v}><line x1={GX - 80} x2={GX - 60} y1={by - v * PXV} y2={by - v * PXV} stroke={C.ice} strokeWidth={3} />
          <text x={GX - 88} y={by - v * PXV + 9} textAnchor="end" fontFamily={MONO} fontSize={24} fill={C.dim}>{v}</text></g>)}
        <line x1={GX - 70} x2={bx} y1={by - ch} y2={by - ch} stroke={C.amber} strokeWidth={2} strokeDasharray="6 6" />
      </g> : null}
    </Svg>
    {melt > 0 ? <>
      <div style={{position: 'absolute', left: bx, top: GY + GH + 82, width: s.i_mA * PXMA, textAlign: 'center', opacity: melt, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.ice, whiteSpace: 'nowrap'}}>current: {s.i_mA} mA</div>
      <div style={{position: 'absolute', left: 40, top: by - ch - 20, opacity: melt, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.amber, whiteSpace: 'nowrap', background: 'rgba(8,15,27,0.85)', borderRadius: 8, padding: '2px 10px'}}>{volts.toFixed(1)} V</div>
    </> : null}
    {S.on('ten') ? <div style={{position: 'absolute', left: bx + cw / 2 - 110, top: by - ch / 2 - 40, width: 220, textAlign: 'center', opacity: li(S, 'ten', 12), fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.snow, background: 'rgba(30,14,8,0.72)', borderRadius: 12, padding: '6px 0', whiteSpace: 'nowrap'}}>{Math.round(pw)} mW</div> : null}
    {S.on('half') ? <div style={{position: 'absolute', left: bx + cw / 2 - 130, top: by - s.v_hi * PXV + ((s.v_hi - s.v_lo) * PXV) / 2 - 28, width: 260, textAlign: 'center', opacity: li(S, 'half', 12), fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.red, background: 'rgba(240,246,252,0.9)', borderRadius: 12, padding: '4px 0', whiteSpace: 'nowrap'}}>{s.saving_pct}% less</div> : null}
    <In at="power" x={1130} y={300} from="up"><div style={{fontFamily: MONO, fontSize: 64, fontWeight: 700, color: C.snow, whiteSpace: 'nowrap'}}>P = V × I</div>
      <T s={28} c={C.dim} style={{marginTop: 6, whiteSpace: 'nowrap'}}>watts = volts × amps</T></In>
    <Pane at="core" x={1130} y={480} w={600} s={28}>a processor core often runs at <B>1.8 V</B>; the rest of the board at 3 or 5</Pane>
    <In at="ten" x={1130} y={640} from="left"><div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, letterSpacing: 2, textTransform: 'uppercase'}}>for example</div></In>
    <Sum at="ten" x={1130} y={680}>{s.i_mA} mA at {s.v_hi} V = <B c={C.snow}>{s.p_hi_mW} mW</B></Sum>
    <Sum at="low" x={1130} y={760}>{s.i_mA} mA at {s.v_lo} V = <B c={C.snow}>{s.p_lo_mW} mW</B></Sum>
    <Pane at="half" x={1130} y={850} s={30} c={C.red}><b>{s.saving_pct}% less</b>, same current</Pane>
    <Illus x={GX - 40} y={GY - 100} t="illustration" />
  </>;
};

// ================================================================ S0102 Two stoves, one measure
const BX0 = 200, BW = 1000, JH = 300, JY = 985;            // time bar and the jars' bottom
const STX = [440, 960];
export const S0102: React.FC = () => {
  const S = useS();
  const s = V.s1_2;
  const len = Math.max(150, S.at('two') - S.at('forty') + 20);
  const p = clamp01(since(S, 'forty') / len);                 // 0..1 of four hours
  const hrs = p * s.b_h;
  const onA = hrs < s.a_h;
  const jA = s.a_mW * 1e-3 * Math.min(hrs, s.a_h) * 3600, jB = s.b_mW * 1e-3 * hrs * 3600;
  const jarPx = (j: number) => (j / s.joules) * (JH - 50);
  const drips = (cx: number, rate: number, on: boolean, seed: string) => on && S.on('forty') ? Array.from({length: 3}, (_, i) => {
    const ph = ((since(S, 'forty') * rate) / 30 + i / 3) % 1; return <circle key={seed + i} cx={cx + (rnd(seed + i) - 0.5) * 6} cy={660 + ph * (JY - JH - 660 + 30)} r={6} fill={C.amber} opacity={0.9 * (1 - ph * 0.3)} />;
  }) : null;
  const jar = (cx: number, j: number, mw: number, i: number) => <g key={i}>
    <rect x={cx - 110} y={JY - JH} width={220} height={JH} rx={14} fill={rgba('#cfe3f2', 0.1)} stroke="#cfe3f2" strokeWidth={4} />
    <rect x={cx - 104} y={JY - 6 - jarPx(j)} width={208} height={jarPx(j)} rx={8} fill={C.amber} opacity={0.9} />
    {[0.25, 0.5, 0.75, 1].map(t => <line key={t} x1={cx + 66} x2={cx + 108} y1={JY - 6 - t * (JH - 50)} y2={JY - 6 - t * (JH - 50)} stroke="#cfe3f2" strokeWidth={2} />)}
    <text x={cx} y={JY - 6 - jarPx(j) - 14} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.snow}>{Math.round(j)} J</text>
    <text x={cx - 130} y={420} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={34} fill={C.amber}>{mw} mW</text>
  </g>;
  const sweepX = BX0 + p * BW;
  return <>
    <H>Power times time</H>
    <Svg>
      {/* the time bar: four hours */}
      <rect x={BX0} y={262} width={BW} height={22} rx={11} fill="#1c2b44" />
      {S.on('forty') ? <rect x={BX0} y={262} width={p * BW} height={22} rx={11} fill={C.ice} opacity={0.85} /> : null}
      {[0, 1, 2, 3, 4].map(h => <g key={h}><line x1={BX0 + h * BW / 4} x2={BX0 + h * BW / 4} y1={252} y2={294} stroke={C.dim} strokeWidth={3} />
        <text x={BX0 + h * BW / 4} y={330} textAnchor="middle" fontFamily={MONO} fontSize={26} fill={C.dim}>{h} h</text></g>)}
      {S.on('forty') ? <line x1={sweepX} x2={sweepX} y1={244} y2={302} stroke={C.snow} strokeWidth={5} /> : null}
      <Stove x={STX[0]} y={655} s={1.25} flame={onA ? 1 : 0} ember={onA ? 0 : 0.25 * (1 - li(S, 'forty', 30, len / 4 + 10))} seed="a" pipe={30} />
      <Stove x={STX[1]} y={655} s={1.25} flame={0.25} seed="b" pipe={30} />
      {drips(STX[0], 2.4, onA && p > 0, 'da')}{drips(STX[1], 0.6, p > 0 && p < 1, 'db')}
      {jar(STX[0], jA, s.a_mW, 0)}{jar(STX[1], jB, s.b_mW, 1)}
      {p >= 1 ? <g opacity={li(S, 'forty', 12, len)}><line x1={STX[0] - 130} x2={STX[1] + 130} y1={JY - 6 - jarPx(s.joules)} y2={JY - 6 - jarPx(s.joules)} stroke={C.snow} strokeWidth={3} strokeDasharray="10 8" /></g> : null}
    </Svg>
    <Pane at="less" x={STX[1] + 110} y={560} s={28} c={C.ice} nowrap>draw less</Pane>
    <Pane at="short" x={STX[0] + 110} y={560} s={28} c={C.ice} nowrap>on for less time</Pane>
    <In at="energy" x={1320} y={260} from="up"><div style={{fontFamily: MONO, fontSize: 64, fontWeight: 700, color: C.snow, whiteSpace: 'nowrap'}}>W = P × T</div>
      <T s={26} c={C.dim} style={{marginTop: 6, whiteSpace: 'nowrap'}}>joules = watts × seconds</T></In>
    <In at="ten" d={10} x={1320} y={470} from="left"><div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, letterSpacing: 2, textTransform: 'uppercase'}}>for example</div></In>
    <Sum at="ten" d={10} x={1320} y={510} s={30}>{s.a_mW} mW for {s.a_h} h</Sum>
    <Sum at="ten" d={18} x={1320} y={580} s={30}>= {s.b_mW} mW for {s.b_h} h</Sum>
    <Sum at="ten" d={26} x={1320} y={650} s={30}>= <B c={C.snow}>{s.joules} J</B></Sum>
    <Pane at="pair" x={1320} y={780} w={420} s={28}>two levers: <B c={C.ice}>draw less</B> · <B c={C.ice}>on for less</B></Pane>
    <Illus x={100} y={970} t="illustration" />
  </>;
};

// ================================================================ S0103 The hotter coil
const DIALS = ['voltage', 'resistance', 'current', 'time'];
const KX = (i: number) => 300 + i * 270;
export const S0103: React.FC = () => {
  const S = useS();
  const [a, b] = V.s1_3;
  const turn = ez(S, 'lower', 30);
  const r = lerp(a.r_ohm, b.r_ohm, turn), i_mA = 3 / r * 1e3, p_mW = 3 * i_mA;
  const glow = clamp01((p_mW - a.p_mW) / (b.p_mW - a.p_mW));
  const coilC = mix('#8a2c1c', '#ff8a30', glow);
  const swing = S.on('halve') ? Math.sin(since(S, 'halve') * 0.22) * 22 * Math.exp(-since(S, 'halve') / 40) : 0;
  const knob = (i: number) => {
    const on = S.on('four', i * 6), x = KX(i), ang = i === 1 ? lerp(40, -40, turn) : [10, 0, 25, -20][i];
    const hot = i === 1 && S.on('careful');
    return on ? <g key={i} opacity={li(S, 'four', 10, i * 6)}>
      <circle cx={x} cy={390} r={76} fill="#1b2638" stroke={hot ? C.red : '#c9a26a'} strokeWidth={hot ? 6 : 4} />
      {Array.from({length: 9}, (_, k) => { const t = (-120 + k * 30) * Math.PI / 180; return <line key={k} x1={x + Math.sin(t) * 64} y1={390 - Math.cos(t) * 64} x2={x + Math.sin(t) * 74} y2={390 - Math.cos(t) * 74} stroke={C.dim} strokeWidth={2} />; })}
      <g transform={`rotate(${ang}, ${x}, 390)`}><circle cx={x} cy={390} r={48} fill="#c9a26a" /><rect x={x - 6} y={346} width={12} height={40} rx={6} fill="#3b2a18" /></g>
      <text x={x} y={500} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={C.snow}>{DIALS[i]}</text>
    </g> : null;
  };
  const coil = Array.from({length: 11}, (_, k) => `M ${560 + k * 42} 690 C ${560 + k * 42 - 26} 760 ${560 + k * 42 + 42 + 26} 760 ${560 + k * 42 + 42} 690`).join(' ');
  return <>
    <H>Four knobs, and a trap</H>
    <Svg>
      <defs><filter id="cg" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation={14} /></filter></defs>
      <rect x={170} y={260} width={1100} height={290} rx={18} fill="#6b4329" stroke="#3b2416" strokeWidth={5} />
      {[0, 1, 2, 3, 4, 5].map(k => <line key={k} x1={180} x2={1260} y1={290 + k * 45} y2={290 + k * 45} stroke="#5a371f" strokeWidth={2} />)}
      {DIALS.map((_, i) => knob(i))}
      {/* the heater on a fixed 3 V supply */}
      <rect x={220} y={640} width={190} height={130} rx={12} fill="#26364d" stroke="#53698a" strokeWidth={3} />
      <text x={315} y={700} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={40} fill={C.snow}>3 V</text>
      <text x={315} y={742} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.dim}>fixed</text>
      <path d="M 410 690 H 560 M 1022 690 H 1100 V 860 H 315 V 770" fill="none" stroke="#9aa7b6" strokeWidth={6} />
      <rect x={530} y={760} width={520} height={34} rx={8} fill="#d9d2c2" />
      <path d={coil} fill="none" stroke={coilC} strokeWidth={18} filter="url(#cg)" opacity={0.5 + 0.5 * glow} />
      <path d={coil} fill="none" stroke={coilC} strokeWidth={9} strokeLinecap="round" />
      {/* the trap tag, swinging from the resistance dial */}
      {S.on('halve') ? <g transform={`rotate(${swing}, ${KX(1) + 60}, 450)`} opacity={li(S, 'halve', 8)}>
        <path d={`M ${KX(1) + 60} 450 L ${KX(1) + 80} 520`} stroke="#b9a77d" strokeWidth={3} />
        <rect x={KX(1) + 30} y={520} width={112} height={48} rx={6} fill={C.red} /><text x={KX(1) + 86} y={553} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.snow}>trap</text>
      </g> : null}
    </Svg>
    <In at="lower" x={KX(1) - 70} y={266} from="fade"><div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.snow, background: 'rgba(8,15,27,0.85)', borderRadius: 8, padding: '2px 12px', width: 116, textAlign: 'center', whiteSpace: 'nowrap'}}>{r >= 999.5 ? '1 kΩ' : `${Math.round(r)} Ω`}</div></In>
    <In at="four" x={600} y={880} from="up"><div style={{display: 'flex', gap: 30, fontFamily: MONO, fontSize: 32, fontWeight: 700, whiteSpace: 'nowrap', background: 'rgba(8,15,27,0.85)', borderRadius: 12, padding: '8px 22px'}}>
      <span style={{color: C.ice}}>{i_mA.toFixed(1)} mA</span><span style={{color: mix(C.amber, C.ember, glow)}}>{p_mW.toFixed(1)} mW</span></div></In>
    {/* who sets each knob */}
    {DIALS.map((_, i) => { const sw = i >= 2, k = sw ? 'software' : 'chosen';
      return <In key={i} at={k} d={(i % 2) * 6} x={KX(i) - (sw ? 70 : 115)} y={560} from="down"><div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: sw ? C.bg : C.snow, background: sw ? C.ice : C.off, borderRadius: 8, padding: '3px 12px', whiteSpace: 'nowrap', textAlign: 'center', width: sw ? 116 : 206, boxSizing: 'border-box'}}>{sw ? 'software' : 'chosen with the parts'}</div></In>; })}
    <In at="ohm" x={1340} y={270} from="up"><div style={{fontFamily: MONO, fontSize: 60, fontWeight: 700, color: C.snow, whiteSpace: 'nowrap'}}>V = I × R</div></In>
    <Pane at="four" x={1340} y={380} w={400} s={26}>voltage · resistance · current · time</Pane>
    <In at="lower" x={1340} y={520} from="left"><div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, letterSpacing: 2, textTransform: 'uppercase'}}>at 3 V</div></In>
    <Sum at="lower" x={1340} y={560} s={28}>{a.r_ohm / 1000} kΩ → {a.i_mA} mA, {a.p_mW} mW</Sum>
    <Sum at="halve" x={1340} y={630} s={28}>{b.r_ohm} Ω → {b.i_mA} mA, <B c={C.red}>{b.p_mW} mW</B></Sum>
    <Pane at="want" x={1340} y={740} w={400} s={26}>what you want: parts that <B c={C.ice}>draw less current</B></Pane>
  </>;
};
