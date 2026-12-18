// Measuring it, part one (S0201 to S0203).
import React from 'react';
import {exposure} from '@remotion/effects/exposure';
import {C, FONT, H, MONO, Svg, rgba, useS, In, T, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {V} from '../values';
import {Ground, Hut, Meter, DIAL, sockAt} from '../station';
import {Pane, B, clamp01, ez, lerp, li, since, smooth} from '../motifs';

// ---------------------------------------------------------------- plain circuit parts, shared by S0202 to S0206
/** A supply box with a cell symbol; terminals at (x+w, y+40) for + and (x+w/2, y+h) for -. */
export const Supply: React.FC<{x: number; y: number; w?: number; h?: number; label?: string}> = ({x, y, w = 180, h = 180, label = 'supply'}) => (
  <g><rect x={x} y={y} width={w} height={h} rx={14} fill="#26364d" stroke="#53698a" strokeWidth={3} />
    <line x1={x + w / 2 - 34} x2={x + w / 2 + 34} y1={y + 70} y2={y + 70} stroke={C.snow} strokeWidth={6} />
    <line x1={x + w / 2 - 18} x2={x + w / 2 + 18} y1={y + 92} y2={y + 92} stroke={C.snow} strokeWidth={10} />
    <text x={x + w / 2 + 50} y={y + 62} fontFamily={MONO} fontSize={26} fill={C.snow}>+</text>
    <text x={x + w / 2} y={y + h - 26} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.dim}>{label}</text></g>
);
/** The board: a small circuit board with chips; terminals on its left edge. */
export const Board: React.FC<{x: number; y: number; w?: number; h?: number; glow?: number; label?: string}> = ({x, y, w = 250, h = 200, glow = 0, label = 'board'}) => (
  <g><rect x={x} y={y} width={w} height={h} rx={12} fill="#1f4a46" stroke="#3f7d74" strokeWidth={3} />
    {[0, 1, 2].map(i => <line key={i} x1={x + 20} x2={x + w - 20} y1={y + 40 + i * 28} y2={y + 40 + i * 28} stroke="#56a093" strokeWidth={2} opacity={0.6} />)}
    <rect x={x + 40} y={y + 50} width={90} height={70} rx={6} fill="#151a20" /><rect x={x + 150} y={y + 60} width={60} height={46} rx={4} fill="#151a20" />
    <circle cx={x + w - 34} cy={y + 30} r={10} fill={glow > 0 ? '#ffd27a' : '#3a4a48'} opacity={0.5 + 0.5 * glow} />
    <text x={x + w / 2} y={y + h - 22} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.snow}>{label}</text></g>
);
/** A resistor zigzag from (x1, y) to (x2, y). */
export const Resistor: React.FC<{x1: number; x2: number; y: number; label?: string; o?: number; c?: string}> = ({x1, x2, y, label, o = 1, c = C.snow}) => {
  const n = 6, step = (x2 - x1 - 40) / n;
  let d = `M ${x1} ${y} h 20`;
  for (let i = 0; i < n; i++) d += ` l ${step / 2} ${i % 2 ? 22 : -22} l ${step / 2} ${i % 2 ? -22 : 22}`;
  return <g opacity={o}><path d={d + ' h 20'} fill="none" stroke={c} strokeWidth={6} strokeLinejoin="round" />
    {label ? <text x={(x1 + x2) / 2} y={y - 40} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={32} fill={C.amber}>{label}</text> : null}</g>;
};
export const GroundSym: React.FC<{x: number; y: number}> = ({x, y}) => <g stroke={C.snow} strokeWidth={5}><line x1={x} x2={x} y1={y} y2={y + 24} /><line x1={x - 32} x2={x + 32} y1={y + 24} y2={y + 24} /><line x1={x - 20} x2={x + 20} y1={y + 36} y2={y + 36} /><line x1={x - 8} x2={x + 8} y1={y + 48} y2={y + 48} /></g>;
/** Dots of current moving along a polyline, a function of the frame. */
export const Flow: React.FC<{pts: [number, number][]; f: number; on: number; c?: string; n?: number; speed?: number}> = ({pts, f, on, c = C.amber, n = 18, speed = 2.2}) => {
  if (on <= 0) return null;
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), L = seg.reduce((a, b) => a + b, 0);
  const at = (u: number): [number, number] => { let d = ((u % L) + L) % L; for (let i = 0; i < seg.length; i++) { if (d <= seg[i]) { const t = d / seg[i]; return [lerp(pts[i][0], pts[i + 1][0], t), lerp(pts[i][1], pts[i + 1][1], t)]; } d -= seg[i]; } return pts[0]; };
  return <g opacity={on}>{Array.from({length: n}, (_, i) => { const [x, y] = at(f * speed + (i * L) / n); return <circle key={i} cx={x} cy={y} r={7} fill={c} />; })}</g>;
};

// ================================================================ S0201 The borrowed cable
const HX = 1240, HY = 860, HW = 540;
const PLUG = {power: [HX - HW / 2, HY - 110], ground: [HX - HW / 2, HY - 80], debugger: [HX - HW / 2, HY - 190], serial: [HX - HW / 2, HY - 150]} as Record<string, [number, number]>;
export const S0201: React.FC = () => {
  const S = useS();
  const s = V.s2_1;
  const outD = ez(S, 'better', 20), outS = ez(S, 'shift', 20);
  const wobble = s.wobble_mA * (1 - outS) * (Math.sin(S.f * 0.9) * 0.6 + Math.sin(S.f * 2.3 + 1) * 0.4);
  const val = lerp(s.flatter_mA, s.honest_mA, outD) + wobble;
  const cable = (k: string, c: string, d: string, out = 0) => {
    const [px, py] = PLUG[k];
    return <g opacity={1 - 0.6 * out}><path d={d} transform={`translate(${-out * 70},${out * 30})`} fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" />
      <rect x={px - 34 - out * 70} y={py - 11 + out * 30} width={34} height={22} rx={4} fill="#9aa7b6" /></g>;
  };
  const hi = (k: string) => S.on(k) ? li(S, k, 10) : 0;
  return <>
    <H>Unplug everything</H>
    <Svg>
      <Ground y0={830} seed="s21" />
      {/* the serial cable's far end on a higher drift: a different ground */}
      <path d="M -20 840 Q 120 690 330 750 Q 420 780 470 840 Z" fill="#e7eef6" />
      <path d="M -20 840 Q 120 690 330 750" fill="none" stroke={C.ice} strokeWidth={3} opacity={0.5 * hi('serial') + 0.2} />
      {cable('power', C.red, `M -20 830 C 400 832 700 800 ${PLUG.power[0] - 34} ${PLUG.power[1]}`)}
      {cable('ground', '#202833', `M -20 850 C 400 852 700 830 ${PLUG.ground[0] - 34} ${PLUG.ground[1]}`)}
      {cable('serial', '#9aa7b6', `M 250 742 C 520 752 800 710 ${PLUG.serial[0] - 34} ${PLUG.serial[1]}`, outS)}
      {cable('debugger', C.ice, `M -20 640 C 200 640 330 650 460 670 M 600 670 C 760 670 820 670 ${PLUG.debugger[0] - 34} ${PLUG.debugger[1]}`, outD)}
      <rect x={236} y={728} width={30} height={26} rx={4} fill="#9aa7b6" />
      {/* the debugger box with its own fuel can */}
      <g opacity={1 - 0.5 * outD}><rect x={450} y={630} width={160} height={96} rx={10} fill="#26364d" stroke={C.ice} strokeWidth={3 + 3 * hi('debugger')} />
        <text x={530} y={688} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.snow}>debugger</text>
        <g transform="translate(626,670)"><rect x={0} y={0} width={44} height={56} rx={6} fill={C.amber} stroke="#8a6420" strokeWidth={3} /><rect x={8} y={-12} width={16} height={14} rx={3} fill="#8a6420" /><path d="M 8 14 L 36 42 M 36 14 L 8 42" stroke="#8a6420" strokeWidth={4} /></g></g>
      <Hut x={HX} y={HY} w={HW} h={300} win={0} sled sign="INSTRUMENTS" signS={22} light={0.7} seed="ih" />
      {/* the reading on the hut's wall */}
      <rect x={HX - 215} y={HY - 236} width={290} height={104} rx={10} fill="#0d131d" stroke="#53698a" strokeWidth={3} />
      <rect x={HX - 207} y={HY - 228} width={274} height={88} rx={6} fill="#c5d7de" />
      <text x={HX - 22} y={HY - 163} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={58} fill="#16202c">{val.toFixed(2)}</text>
      <text x={HX + 58} y={HY - 163} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={28} fill="#16202c">mA</text>
    </Svg>
    {[['power', 80, 786, C.red], ['ground', 80, 862, C.dim], ['debugger', 60, 596, C.ice], ['serial', 300, 668, '#b8c3cf']].map(([k, x, y, c]) => (
      <div key={k as string} style={{position: 'absolute', left: x as number, top: y as number, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: c as string, background: 'rgba(8,15,27,0.8)', borderRadius: 8, padding: '1px 10px', whiteSpace: 'nowrap', opacity: k === 'debugger' ? 1 - 0.6 * outD : k === 'serial' ? 1 - 0.6 * outS : 1}}>{k}</div>))}
    <Pane at="debugger" x={420} y={540} s={26} c={C.ice} nowrap>feeds the board from your computer</Pane>
    <Pane at="serial" x={60} y={920} s={26} nowrap>a different ground</Pane>
    {S.on('better') ? <div style={{position: 'absolute', left: HX + 84, top: HY - 228, opacity: li(S, 'better', 10, 10), fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.amber, whiteSpace: 'nowrap', background: 'rgba(8,15,27,0.85)', borderRadius: 8, padding: '2px 10px'}}>honest</div> : null}
    <In at="one" x={1080} y={250} from="up"><div style={{background: 'rgba(8,15,27,0.85)', borderRadius: 14, padding: '14px 24px', fontFamily: FONT, fontSize: 30, fontWeight: 700, lineHeight: 1.45, whiteSpace: 'nowrap', border: `1.5px solid ${rgba(C.dim, 0.3)}`}}>
      <div style={{color: C.snow}}>✓ one power wire, one ground</div><div style={{color: C.red}}>✗ debugger</div><div style={{color: C.red}}>✗ serial cable</div></div></In>
    <Illus x={1500} y={960} t="for example" />
  </>;
};

// ================================================================ S0202 Over and under
// supply -> meter (in series, set to current) -> board -> ground. exposure darkens the picture on the 10 A range and
// blows it out on the uA range, where the fuse pops; on mA it reads the example's 12.0 mA.
const MX = 610, MY = 300, MS = 0.92;
export const S0202: React.FC = () => {
  const S = useS();
  const sockA = sockAt(MX, MY, MS, 'A'), sockV = sockAt(MX, MY, MS, 'V'), sockC = sockAt(MX, MY, MS, 'COM');
  const mv = ez(S, 'socket', 26);
  // the red probe lifts from the volts socket and drops into the amps socket
  const probe: [number, number] = [lerp(sockV[0], sockA[0], mv), lerp(sockV[1], sockA[1], mv) - Math.sin(mv * Math.PI) * 120];
  const ang = (k: string, d: number) => ez(S, k, 10, d);
  const angle = !S.on('high') ? lerp(DIAL.V, DIAL.mA, ez(S, 'range', 12)) : !S.on('low') ? lerp(DIAL.mA, DIAL['10 A'], ang('high', 0)) : !S.on('cheap') ? lerp(DIAL['10 A'], DIAL['µA'], ang('low', 0)) : lerp(DIAL['µA'], DIAL.mA, ang('cheap', 6));
  const stops = !S.on('high') ? 0 : !S.on('low') ? -4.6 * li(S, 'high', 12, 8) : !S.on('cheap') ? 3.4 * li(S, 'low', 8, 8) : 3.4 * (1 - li(S, 'cheap', 14, 4));
  const blown = S.on('low', 16) && !S.on('cheap', 20);
  const text = !S.on('high', 8) ? '- - -' : !S.on('low', 8) ? V.s2_2.on_10A : !S.on('cheap', 16) ? (S.on('low', 16) ? '0.0' : 'OL') : V.s2_2.on_mA;
  const unit = !S.on('high', 8) ? '' : !S.on('low', 8) ? 'A' : !S.on('cheap', 16) ? 'µA' : 'mA';
  const flow = S.on('series') ? li(S, 'series', 20) : 0;
  const loop: [number, number][] = [[360, 440], [sockA[0], 440], sockA, sockC, [sockC[0], 440], [1160, 440], [1160, 560], [1160, 900], [270, 900], [270, 620]];
  const effects = stops !== 0 ? [exposure({stops})] : [];
  return <>
    <H>The meter in the line</H>
    <Fx x={140} y={236} w={1290} h={780} effects={effects}>
      <div style={{position: 'absolute', left: 4, top: 4, right: 4, bottom: 4, background: '#101c2e', borderRadius: 24, border: '2px solid #2a3c58'}} />
      <svg width={1290} height={780} style={{position: 'absolute', left: 0, top: 0}}><g transform="translate(-140,-236)">
        <Supply x={180} y={420} />
        <Board x={1160} y={440} glow={1} />
        <GroundSym x={720} y={900} />
        <path d={`M 360 440 H ${sockA[0] - 160}`} fill="none" stroke="#9aa7b6" strokeWidth={6} />
        <path d={`M ${sockA[0] - 160} 440 C ${sockA[0] - 60} 440 ${probe[0] - 140} ${probe[1] + 40} ${probe[0]} ${probe[1]}`} fill="none" stroke={C.red} strokeWidth={8} strokeLinecap="round" />
        <path d={`M ${sockC[0]} ${sockC[1]} C ${sockC[0] + 30} ${sockC[1] + 80} 1080 520 1160 520`} fill="none" stroke="#202833" strokeWidth={8} strokeLinecap="round" />
        <path d="M 1160 600 H 1100 V 900 H 270 V 600" fill="none" stroke="#9aa7b6" strokeWidth={6} />
        <Meter x={MX} y={MY} s={MS} text={text} unit={unit} angle={angle} fuse={blown ? 1 : 0} red="A" />
        <circle cx={probe[0]} cy={probe[1]} r={16} fill={C.red} />
        <Flow pts={loop} f={S.f} on={flow * (S.on('low', 16) && !S.on('cheap', 16) ? 0 : 1)} />
        {S.on('low', 14) && !S.on('low', 40) ? <g transform={`translate(${MX + 330 * MS},${MY + 400 * MS})`}>{[0, 1, 2, 3, 4, 5].map(k => <line key={k} x1={0} y1={0} x2={Math.cos(k) * 60 * li(S, 'low', 12, 14)} y2={Math.sin(k) * 60 * li(S, 'low', 12, 14)} stroke={C.amber} strokeWidth={5} />)}</g> : null}
        {S.on('cheap', 6) && !S.on('cheap', 30) ? <text x={MX + 300 * MS} y={MY + 460 * MS} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.ice}>new fuse</text> : null}
      </g></svg>
    </Fx>
    <Pane at="series" x={100} y={250} s={28} nowrap>meter <B>in series</B>, set to current</Pane>
    <Pane at="range" x={660} y={250} s={28} nowrap>ranges: µA · mA · 10 A</Pane>
    <Pane at="high" x={1450} y={330} w={300} s={28}><B c={C.ice}>too high</B>: reads 0</Pane>
    <Pane at="low" x={1450} y={430} w={300} s={28}><B c={C.red}>too low</B>: blown fuse</Pane>
    <Pane at="cheap" x={1450} y={560} w={300} s={26}>a cheap meter: <B>mA</B></Pane>
    <Pane at="good" x={1450} y={650} w={300} s={26}>a good one: hundreds of <B>µA</B></Pane>
    <Pane at="sleep" x={1450} y={770} w={300} s={26} c={C.ice}>sleep: smaller still</Pane>
    <In at="cheap" d={20} x={MX + 352} y={MY + 56} from="fade"><div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, whiteSpace: 'nowrap'}}>for example</div></In>
  </>;
};

// ================================================================ S0203 Pause: what's the current?
export const S0203: React.FC = () => {
  const S = useS();
  const P = V.pause_s2;
  const MX3 = 520, MY3 = 552, MS3 = 0.66;
  const sV = sockAt(MX3, MY3, MS3, 'V'), sC = sockAt(MX3, MY3, MS3, 'COM');
  const rIn = ez(S, 'resistor', 18), leads = ez(S, 'volt', 20);
  return <>
    <H>A gentler way</H>
    <Svg>
      <Supply x={180} y={420} />
      <Board x={1000} y={420} glow={1} />
      <path d={`M 360 460 H 560 M ${760} 460 H 1000`} fill="none" stroke="#9aa7b6" strokeWidth={6} />
      {rIn < 1 ? <line x1={560} x2={760} y1={460} y2={460} stroke="#9aa7b6" strokeWidth={6} opacity={1 - rIn} /> : null}
      <g transform={`translate(0,${(1 - rIn) * -60})`}><Resistor x1={560} x2={760} y={460} o={rIn} label={S.on('hundred') ? `${P.r_ohm} Ω` : undefined} /></g>
      <path d="M 1000 580 H 940 V 960 H 140 V 600 H 270" fill="none" stroke="#9aa7b6" strokeWidth={6} />
      <Meter x={MX3} y={MY3} s={MS3} text={S.on('reads') ? P.v_mV.toFixed(1) : '- - -'} unit={S.on('reads') ? 'mV' : ''} angle={DIAL.V} red="V" />
      {leads > 0 ? <g opacity={leads}>
        <path d={`M ${sV[0]} ${sV[1]} C ${sV[0] + 60} ${sV[1] + 70} 800 560 760 470`} fill="none" stroke={C.red} strokeWidth={6} strokeLinecap="round" />
        <path d={`M ${sC[0]} ${sC[1]} C ${sC[0] - 60} ${sC[1] + 90} 470 560 560 470`} fill="none" stroke="#202833" strokeWidth={6} strokeLinecap="round" />
        <circle cx={760} cy={466} r={9} fill={C.red} /><circle cx={560} cy={466} r={9} fill="#202833" stroke={C.snow} strokeWidth={2} />
      </g> : null}
    </Svg>
    <Pane at="resistor" x={140} y={260} s={28} nowrap>board <B>in series</B> with {P.r_ohm} Ω</Pane>
    <Pane at="reads" x={740} y={260} s={28} nowrap>meter on volts: <B>{P.v_mV} mV</B></Pane>
    <In at="ohm" x={1320} y={300} from="fade"><div style={{fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap'}}>V = I × R</div></In>
    <In at="q" x={1320} y={740} from="pop"><div style={{border: `4px dashed ${C.amber}`, borderRadius: 16, padding: '18px 40px', fontFamily: MONO, fontSize: 60, fontWeight: 700, color: C.amber, whiteSpace: 'nowrap', background: 'rgba(8,15,27,0.8)'}}>I = ?</div></In>
    <Ring x={1520} y={520} />
  </>;
};
