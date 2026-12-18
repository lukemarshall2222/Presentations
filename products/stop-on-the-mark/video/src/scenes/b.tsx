// Things that move (S0101 to S0106): points and a bell, the stepper turntable, the can motor opened in 3D,
// brushless and unrolled, the servo in the signal, and the engine shed roll call.
import React from 'react';
import {C, FONT, MONO, H, Svg, rgba, useS, In, T, Chip} from '../kit';
import {Illus} from '../fx';
import {V} from '../values';
import {Loco, Semaphore, clamp01, lerp, smooth, mix} from '../rail';
import {Coil, Chip as IC} from '../parts';
import {Pane, ez, li, since, span, SLabel} from '../motifs';
import {Stage3D, THREE, project, V3} from '../lib3d';

type S_ = ReturnType<typeof useS>;
/** A snap: 0 before the cue, 1 a few frames after, with a small overshoot. */
const snap = (S: S_, k: string | number, d = 0, dur = 5) => { const t = since(S, k, d); if (t < 0) return 0; const u = clamp01(t / dur); return u + (u >= 1 ? 0.12 * Math.exp(-(t - dur) / 3) * Math.cos((t - dur) * 1.4) : 0); };

// ================================================================ S0101 Points and a bell
/** Track in plan: two steel rails and wooden sleepers along a path (thick strokes laid over each other). */
const PlanTrack: React.FC<{d: string; g?: number}> = ({d, g = 44}) => (
  <g>
    <path d={d} fill="none" stroke={C.sleeper} strokeWidth={g + 30} strokeDasharray="12 14" />
    <path d={d} fill="none" stroke={C.steel} strokeWidth={g + 6} />
    <path d={d} fill="none" stroke={C.baizeLo} strokeWidth={g - 4} />
    <path d={d} fill="none" stroke={C.sleeper} strokeWidth={g - 4} strokeDasharray="12 14" opacity={0.9} />
  </g>
);
const Note: React.FC<{x: number; y: number; o?: number; c?: string}> = ({x, y, o = 1, c = C.mark}) => (
  <g opacity={o}><ellipse cx={x} cy={y} rx={11} ry={8} transform={`rotate(-20 ${x} ${y})`} fill={c} /><line x1={x + 10} y1={y - 2} x2={x + 10} y2={y - 44} stroke={c} strokeWidth={3} /></g>
);
export const S0101: React.FC = () => {
  const S = useS();
  // the pin: 1 from {high}, 0 again from {low}
  const pin = S.on('low') ? 0 : S.on('high') ? 1 : 0;
  const plunger = S.on('low') ? 1 - clamp01(snap(S, 'low')) : clamp01(snap(S, 'high'));
  const blades = S.on('low') ? 1 - smooth(clamp01(since(S, 'low', 3) / 6)) : smooth(clamp01(since(S, 'high', 3) / 6));
  const coilOn = pin ? 1 : 0;
  // points geometry (plan): main line along y = 610, branch curving up to the right
  const Y = 610, toe = 360, heel = 600;
  const tipY = Y - 18 + 36 * blades;               // the blade tips move across between the stock rails
  // buzzer: two beeps from {buzz}, then three notes from {tune}
  const tb = since(S, 'buzz');
  const beep = S.on('buzz') && !S.on('tune') && ((tb > 6 && tb < 24) || (tb > 36 && tb < 54));
  const tones = [0, 1, 2].map(i => S.on('tune', i * 14) ? clamp01(since(S, 'tune', i * 14) / 30) : -1);
  return <>
    <H at={0}>A button in reverse</H>
    <Svg>
      {/* the points, from above */}
      <g opacity={ez(S, 't0', 14)}>
        <rect x={90} y={300} width={980} height={560} rx={20} fill={rgba(C.baize, 0.9)} stroke={rgba(C.steel, 0.25)} strokeWidth={2} />
        <PlanTrack d={`M 110 ${Y} H 1050`} />
        <PlanTrack d={`M ${toe} ${Y} C 560 ${Y} 740 ${Y - 60} 1050 ${Y - 230}`} />
        {/* the two switch blades, pinned at the heel, tips moved by the tie bar */}
        <line x1={heel} y1={Y - 22} x2={toe} y2={tipY - 4} stroke="#d6dbe0" strokeWidth={7} strokeLinecap="round" />
        <line x1={heel} y1={Y + 22} x2={toe} y2={tipY + 40 - 36} stroke="#d6dbe0" strokeWidth={7} strokeLinecap="round" />
        <rect x={toe - 14} y={Math.min(tipY - 26, Y - 40)} width={12} height={110} rx={3} fill="#3b3836" />
        {/* the solenoid under the toe: plunger rod up to the tie bar */}
        <line x1={toe - 8} y1={tipY + 20} x2={toe - 8} y2={735 - 16 * plunger} stroke="#9aa1a8" strokeWidth={8} />
        <g transform="translate(300,735)"><Coil x={0} y={0} w={110} h={70} on={coilOn * ez(S, 'high', 6)} /></g>
        <rect x={toe - 22} y={725 - 16 * plunger} width={28} height={22} rx={3} fill="#b9c0c6" stroke="#5a6066" strokeWidth={2} />
        <SLabel x={355} y={850} t="solenoid" s={26} o={ez(S, 'sol', 12)} />
        {/* the pin and its wire */}
        <path d={`M 170 770 H 300`} stroke={pin ? C.pos : C.steelLo} strokeWidth={4} fill="none" opacity={ez(S, 'sol', 12)} />
        {S.on('sol') ? <g opacity={ez(S, 'sol', 12)}>
          <rect x={100} y={738} width={74} height={64} rx={10} fill="#101316" stroke={pin ? C.pos : C.line} strokeWidth={3} />
          <text x={137} y={784} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={40} fill={pin ? C.pos : C.dim}>{pin}</text>
          <text x={137} y={728} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.dim}>pin</text>
        </g> : null}
        {/* route indicator: a row of lamps that leans up for the branch */}
        <g transform="translate(250,420)">
          <rect x={-60} y={-40} width={120} height={80} rx={10} fill="#111417" stroke="#3a3f44" strokeWidth={3} />
          {[0, 1, 2, 3].map(i => <circle key={'m' + i} cx={-38 + i * 25} cy={0} r={7} fill={blades < 0.5 ? '#f4efe0' : '#2a2d30'} />)}
          {[0, 1, 2, 3].map(i => <circle key={'b' + i} cx={-38 + i * 25} cy={18 - i * 14} r={7} fill={blades >= 0.5 ? '#f4efe0' : 'transparent'} />)}
          <text x={0} y={-52} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.dim}>route</text>
        </g>
      </g>
      {/* the buzzer at the level crossing */}
      {S.on('buzz') ? <g opacity={ez(S, 'buzz', 12)}>
        <rect x={1170} y={560} width={660} height={300} rx={20} fill={rgba(C.baize, 0.9)} stroke={rgba(C.steel, 0.25)} strokeWidth={2} />
        <rect x={1170} y={790} width={660} height={22} fill="#4b4740" />
        <rect x={1360} y={660} width={12} height={140} fill="#e3ddd0" />
        <rect x={1330} y={610} width={72} height={56} rx={10} fill="#22262a" stroke={beep || tones.some(t => t >= 0 && t < 1) ? C.brass : '#555'} strokeWidth={3} />
        <circle cx={1366} cy={638} r={16} fill="#3a3f44" stroke="#111" strokeWidth={2} />
        {beep ? [0, 1, 2].map(i => <path key={i} d={`M ${1412 + i * 14} ${618 - i * 6} q 12 20 0 40`} fill="none" stroke={C.brass} strokeWidth={3} opacity={1 - i * 0.25} />) : null}
        {/* the staff the notes rise onto */}
        {[0, 1, 2, 3, 4].map(i => <line key={i} x1={1470} x2={1800} y1={600 + i * 18} y2={600 + i * 18} stroke={rgba(C.mark, 0.45)} strokeWidth={2} />)}
        {S.on('buzz') && !S.on('tune') ? <Note x={1520} y={654} o={beep ? 1 : 0.35} /> : null}
        {tones.map((t, i) => t >= 0 ? <Note key={i} x={1560 + i * 80} y={lerp(700, 672 - i * 27, smooth(t))} o={Math.min(1, t * 3)} c={C.brass} /> : null)}
      </g> : null}
    </Svg>
    <Pane at="high" x={100} y={900} w={980} s={28}><b style={{color: C.pos}}>pin high</b> → one position · <b style={{color: C.steel}}>pin low</b> → the other</Pane>
    <Pane at="points" x={1170} y={330} w={660} s={28}>only two places, nothing between</Pane>
    <Pane at="buzz" x={1170} y={900} w={660} s={28}><b>buzzer</b>: on, off, or a tune</Pane>
    <Illus x={1600} y={260} at={0} />
  </>;
};

// ================================================================ S0102 The turntable
const ST = V.stepper;
/** A locomotive turntable from above: pit, eight roads, and a deck at angle a (degrees). lamps: which coil is lit (0..3, -1 none). */
export const Turntable: React.FC<{x: number; y: number; r?: number; a: number; lamps?: number; deckO?: number; roads?: string[]; codes?: number; hub?: boolean; children?: React.ReactNode}> = ({x, y, r = 250, a, lamps = -1, deckO = 1, roads, hub = true, children}) => (
  <g transform={`translate(${x},${y})`}>
    {Array.from({length: 8}, (_, i) => {
      const ang = i * 45;
      return <g key={i} transform={`rotate(${ang})`}>
        <rect x={r + 4} y={-34} width={150} height={68} fill={rgba(C.ballast, 0.6)} />
        {Array.from({length: 6}, (_, k) => <rect key={k} x={r + 12 + k * 24} y={-32} width={11} height={64} fill={C.sleeper} />)}
        <rect x={r + 4} y={-22} width={150} height={6} fill={C.steel} /><rect x={r + 4} y={16} width={150} height={6} fill={C.steel} />
      </g>;
    })}
    <circle r={r + 6} fill="#3a3430" />
    <circle r={r - 4} fill="#1d1b19" />
    <circle r={r - 30} fill="none" stroke="#2b2825" strokeWidth={3} />
    {children}
    <g transform={`rotate(${a})`} opacity={deckO}>
      <rect x={-r + 2} y={-44} width={2 * r - 4} height={88} rx={6} fill="#4a3b2e" stroke="#2b221b" strokeWidth={3} />
      {Array.from({length: 19}, (_, k) => <rect key={k} x={-r + 12 + k * ((2 * r - 24) / 19)} y={-34} width={11} height={68} fill={C.sleeper} />)}
      <rect x={-r + 2} y={-22} width={2 * r - 4} height={6} fill={C.steel} /><rect x={-r + 2} y={16} width={2 * r - 4} height={6} fill={C.steel} />
      <rect x={r - 30} y={-50} width={22} height={100} rx={4} fill="#2e2a26" />
    </g>
    {hub ? <g>
      <circle r={66} fill="#16181a" stroke="#555b61" strokeWidth={3} />
      {[0, 1, 2, 3].map(i => { const t = (i * 90 - 135) * Math.PI / 180; return <g key={i}>{lamps === i ? <circle cx={Math.cos(t) * 38} cy={Math.sin(t) * 38} r={24} fill="#ffd27a" opacity={0.3} /> : null}<circle cx={Math.cos(t) * 38} cy={Math.sin(t) * 38} r={15} fill={lamps === i ? '#ffd27a' : '#2c2f33'} stroke="#111" strokeWidth={2} /></g>; })}
    </g> : null}
  </g>
);
/** Stepper motion: n steps from frame f0, one every dt frames; each step snaps and jolts a little. Returns angle and step count. */
export const stepAngle = (f: number, f0: number, n: number, dt: number, deg: number) => {
  const t = f - f0;
  if (t < 0) return {a: 0, k: 0};
  const k = Math.min(n, Math.floor(t / dt) + 1);
  const into = t - (k - 1) * dt;
  const jolt = into < dt ? 0.35 * Math.exp(-into / 2.2) * Math.cos(into * 1.9) : 0;
  const snapIn = clamp01(into / 2);
  return {a: ((k - 1) + snapIn + jolt) * deg, k};
};
export const S0102: React.FC = () => {
  const S = useS();
  const f0 = S.at('order', 6), dt = Math.max(5, Math.floor((S.at('holds') - f0 - 6) / ST.steps_per_road));
  const st = stepAngle(S.f, f0, ST.steps_per_road, dt, ST.deg_per_step);
  const lamp = S.f < f0 ? -1 : (st.k - 1) % 4;
  const hung = S.on('holds') ? ez(S, 'holds', 16) : 0;
  return <>
    <H>The turntable</H>
    <Svg>
      <Turntable x={640} y={610} a={st.a} lamps={lamp} />
      {/* road numbers */}
      {Array.from({length: 8}, (_, i) => { const t = i * 45 * Math.PI / 180; return <text key={i} x={640 + Math.cos(t) * 440} y={610 + Math.sin(t) * 440 + 10} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={i === 1 && st.k >= ST.steps_per_road ? C.brass : C.dim}>{i}</text>; })}
      {/* the weight hung on the deck's far end: it doesn't move the deck */}
      {hung > 0 ? (() => { const t = st.a * Math.PI / 180; const ex = 640 + Math.cos(t) * 220, ey = 610 + Math.sin(t) * 220; return <g opacity={hung}>
        <line x1={ex} y1={ey} x2={ex + 60} y2={ey + 70 * hung} stroke="#c7ccd1" strokeWidth={3} />
        <path d={`M ${ex + 40} ${ey + 70 * hung} h 40 l 8 46 h -56 z`} fill="#6d747b" stroke="#2b2e31" strokeWidth={2} />
        <text x={ex + 60} y={ey + 70 * hung + 34} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} fill="#15181c">kg</text>
      </g>; })() : null}
    </Svg>
    {/* the step counter */}
    <In at="order" x={1180} y={250} from="left">
      <div style={{display: 'flex', alignItems: 'baseline', gap: 16, background: 'rgba(12,14,17,0.85)', borderRadius: 14, padding: '10px 24px', border: `2px solid ${rgba(C.brass, 0.5)}`}}>
        <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim}}>steps</span>
        <span style={{fontFamily: MONO, fontSize: 64, fontWeight: 700, color: C.brass, minWidth: 90, textAlign: 'right'}}>{st.k}</span>
        <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim}}>of {ST.steps_per_road}</span>
      </div>
    </In>
    <Pane at="holds" x={1180} y={400} w={640} s={28}><b style={{color: C.brass}}>stepper</b>: one known step at a time, and it <b>holds</b></Pane>
    <Pane at="open" x={1180} y={500} w={640} s={28}>open loop: count the steps, no sensor</Pane>
    <Pane at="open" d={8} x={1180} y={580} w={640} s={26} c={C.dim}><i>for example</i>: {ST.steps_per_turn} steps a turn, {ST.roads} roads → {ST.steps_per_road} steps from road to road</Pane>
    <In at="lines" x={1180} y={700} from="up">
      <div style={{background: 'rgba(12,14,17,0.88)', borderRadius: 14, padding: '12px 22px', border: `2px solid ${rgba(C.steel, 0.4)}`, width: 640, boxSizing: 'border-box'}}>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, marginBottom: 6}}>four output lines, one step each{S.on('comm') ? <span style={{color: C.brass}}> · commutation</span> : null}</div>
        <div style={{display: 'flex', gap: 22}}>
          {ST.pattern.map((p: string, i: number) => <div key={i} style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, letterSpacing: 4, color: i === lamp ? C.lamp : C.text, background: i === lamp ? rgba(C.lamp, 0.12) : undefined, borderRadius: 6, padding: '0 6px'}}>{p}</div>)}
        </div>
      </div>
    </In>
    <Pane at="jerk" x={1180} y={880} w={640} s={28} c={C.dim}>and a small jerk at every step</Pane>
    <Illus x={100} y={972} at={0} t="for example" />
  </>;
};

// ================================================================ S0103 The motor opened up (three.js)
const MOTOR_PARTS = (ex: number) => ({can: -2.3 * ex, arm: 0, comm: 1.35 * ex, brush: 2.2 * ex, cap: 3.1 * ex, brushY: 0.55 * ex});
const CanMotor: React.FC<{ex: number; spin: number}> = ({ex, spin}) => {
  const p = MOTOR_PARTS(ex);
  return (
    <group rotation={[0, 0, 0]}>
      {/* shaft */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[0.3, 0, 0]}><cylinderGeometry args={[0.09, 0.09, 5.2, 16]} /><meshStandardMaterial color="#c7ccd1" metalness={0.8} roughness={0.25} /></mesh>
      {/* can with its two magnets */}
      <group position={[p.can, 0, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[1.05, 1.05, 2.2, 48, 1, true]} /><meshStandardMaterial color="#c3c9cf" metalness={0.35} roughness={0.38} side={THREE.DoubleSide} /></mesh>
        <mesh rotation={[0, 0, Math.PI / 2]} position={[-1.1, 0, 0]}><cylinderGeometry args={[1.05, 1.05, 0.08, 48]} /><meshStandardMaterial color="#b3b9bf" metalness={0.35} roughness={0.4} /></mesh>
        {[0, 1].map(k => <mesh key={k} rotation={[k * Math.PI, 0, Math.PI / 2]}><cylinderGeometry args={[0.98, 0.98, 1.7, 32, 1, true, -0.9, 1.8]} /><meshStandardMaterial color={k ? '#5a6f9a' : '#9a5a5a'} roughness={0.6} side={THREE.DoubleSide} /></mesh>)}
      </group>
      {/* the wound armature: three poles of copper wire on an iron core */}
      <group rotation={[spin, 0, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.32, 0.32, 1.5, 24]} /><meshStandardMaterial color="#6a7077" metalness={0.3} roughness={0.5} /></mesh>
        {[0, 1, 2].map(k => <group key={k} rotation={[k * 2 * Math.PI / 3, 0, 0]}>
          <mesh position={[0, 0.5, 0]}><boxGeometry args={[1.35, 0.5, 0.46]} /><meshStandardMaterial color="#c8794a" metalness={0.6} roughness={0.35} /></mesh>
          <mesh position={[0, 0.82, 0]}><boxGeometry args={[1.45, 0.14, 0.82]} /><meshStandardMaterial color="#5a6066" metalness={0.5} roughness={0.4} /></mesh>
        </group>)}
      </group>
      {/* commutator: three copper segments */}
      <group position={[1.45 + p.comm, 0, 0]} rotation={[spin, 0, 0]}>
        {[0, 1, 2].map(k => <mesh key={k} rotation={[k * 2 * Math.PI / 3, 0, Math.PI / 2]}><cylinderGeometry args={[0.3, 0.3, 0.42, 24, 1, false, 0, 2 * Math.PI / 3 - 0.18]} /><meshStandardMaterial color="#e0904f" metalness={0.45} roughness={0.3} /></mesh>)}
      </group>
      {/* two carbon brushes on springs */}
      {[1, -1].map(sg => <group key={sg} position={[1.45 + p.brush, sg * (0.47 + p.brushY), 0]}>
        <mesh><boxGeometry args={[0.26, 0.34, 0.3]} /><meshStandardMaterial color="#2b2b2b" roughness={0.9} /></mesh>
        <mesh position={[0, sg * 0.3, 0]}><cylinderGeometry args={[0.07, 0.07, 0.3, 8]} /><meshStandardMaterial color="#b9c0c6" metalness={0.8} roughness={0.3} /></mesh>
      </group>)}
      {/* end cap */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[1.95 + p.cap, 0, 0]}><cylinderGeometry args={[1.05, 1.05, 0.22, 48]} /><meshStandardMaterial color="#2e3236" roughness={0.6} transparent opacity={0.55} /></mesh>
    </group>
  );
};
export const S0103: React.FC = () => {
  const S = useS();
  const see = ez(S, 't0', 20, 4);
  const lift = smooth(clamp01(since(S, 't0', 14) / 46));
  const spin = 2 * Math.PI * smooth(clamp01(since(S, 'cheap') / 70));
  const ex = S.on('stop') ? 1 - smooth(clamp01(since(S, 'stop') / 26)) : smooth(clamp01(since(S, 'one') / 34));
  const cam: V3 = [3.2, 2.6, 10.5], look: V3 = [0.4, 0, 0];
  // the motor rises from where it sits in the loco (lower left) to centre stage
  const pos: V3 = [lerp(-6.6, 0, lift), lerp(-3.4, 0.2, lift), lerp(0, 0, lift)];
  const sc = lerp(0.42, 1, lift);
  const P = MOTOR_PARTS(ex);
  const pr = (p: V3) => project([pos[0] + p[0] * sc, pos[1] + p[1] * sc, pos[2] + p[2] * sc], cam, look, 40);
  const lab = ex > 0.6 ? clamp01((ex - 0.6) / 0.3) : 0;
  const L = [
    {t: 'can and magnets', p: pr([P.can, 1.1, 0]), dx: -40, dy: -90},
    {t: 'wound armature', p: pr([0, -0.9, 0]), dx: -30, dy: 120},
    {t: 'commutator', p: pr([1.45 + P.comm, -0.35, 0]), dx: 40, dy: 150},
    {t: 'carbon brushes', p: pr([1.45 + P.brush, 1.1, 0]), dx: 60, dy: -110},
  ];
  const brush = pr([1.45 + P.brush, 0.47 + P.brushY, 0]);
  return <>
    <H>The can motor</H>
    <Svg><Loco x={760} y={960} s={1.9} see={see} dist={0} /></Svg>
    <Stage3D p={cam} look={look}>
      <group position={pos} scale={sc}><CanMotor ex={ex} spin={spin} /></group>
    </Stage3D>
    <Svg>
      {L.map((l, i) => lab > 0 ? <g key={i} opacity={lab}>
        <line x1={l.p[0]} y1={l.p[1]} x2={l.p[0] + l.dx} y2={l.p[1] + l.dy} stroke={C.dim} strokeWidth={2} />
        <SLabel x={l.p[0] + l.dx} y={l.p[1] + l.dy + (l.dy > 0 ? 30 : -8)} t={l.t} s={26} />
      </g> : null)}
      {S.on('fb') ? <circle cx={brush[0]} cy={brush[1]} r={44} fill="none" stroke={C.brass} strokeWidth={5} opacity={ez(S, 'fb', 12)} strokeDasharray={`${276 * ez(S, 'fb', 16)} 400`} /> : null}
    </Svg>
    <In at="cheap" x={100} y={250} from="left"><Chip color={C.brass} size={28}>brushed DC: cheap</Chip></In>
    <In at="one" x={100} y={320} from="left"><Chip color={C.brass} size={28}>1 line (2 to reverse)</Chip></In>
    <In at="speed" x={100} y={390} from="left"><Chip color={C.brass} size={28}>speed follows voltage</Chip></In>
    <In at="stop" x={100} y={460} from="left"><Chip color={C.red} size={28}>hard to stop in a precise place</Chip></In>
    <Illus x={1600} y={972} at={0} />
  </>;
};

// ================================================================ S0104 No brushes
/** A brushless motor end-on: a stator ring of six coils (phases A B C A B C) around a magnet rotor at angle a. */
const COILS = 6;
export const S0104: React.FC = () => {
  const S = useS();
  const lift = smooth(clamp01(since(S, 't0', 6) / 24));          // the brush lifts away
  const groove = 1 - ez(S, 't0', 30, 26);                        // its worn groove fades
  const showBL = ez(S, 'nothing', 20, 40);
  // phases light in turn from {several}; the rotor follows smoothly (one turn of the field = 120 degrees here, 3 phases)
  const tph = Math.max(0, since(S, 'several')) / 16;
  const field = tph * 60;                                         // degrees: the lit pair moves 60 degrees per phase
  const cut = smooth(clamp01(since(S, 'unroll') / 40));
  const ride = smooth(clamp01(since(S, 'linear') / 50));
  const toCone = smooth(clamp01(since(S, 'speaker') / 18));
  const pulse = S.on('speaker', 18) ? Math.sin(clamp01(since(S, 'speaker', 18) / 16) * Math.PI) : 0;
  const cx = 700, cy = 600, R0 = 200;
  const rowY = 780, rowX0 = 250, pitch = 124;
  // coil i: from its ring place to its row place (the ring is cut at the left and laid flat along the table edge)
  const coilPos = (i: number) => {
    const ang = (180 + i * 60) * Math.PI / 180;
    const ring = [cx + Math.cos(ang) * R0, cy + Math.sin(ang) * R0];
    const row = [rowX0 + i * pitch, rowY];
    return [lerp(ring[0], row[0], cut), lerp(ring[1], row[1], cut), lerp(i * 60 + 90, 0, cut)];
  };
  const lit = (i: number) => S.on('several') ? Math.max(0, Math.cos(((i * 60) - field) * Math.PI / 180)) ** 3 : 0;
  const rowLit = (i: number) => S.on('linear') ? Math.max(0, 1 - Math.abs(i - ride * 11) / 1.2) : 0;
  const extra = clamp01((cut - 0.7) / 0.3);
  const sliderX = lerp(rowX0, rowX0 + 11 * pitch, ride);
  return <>
    <H>No brushes</H>
    <Svg>
      {/* the commutator and the ringed brush from the can motor, lifting away */}
      {showBL < 1 ? <g opacity={1 - showBL}>
        <rect x={240} y={630} width={940} height={36} rx={10} fill="#b9c0c6" />
        <rect x={460} y={520} width={460} height={256} rx={30} fill={C.copper} />
        <rect x={460} y={520} width={460} height={60} rx={20} fill="#f0b07a" opacity={0.35} />
        {[0, 1].map(k => <rect key={k} x={460 + 153 * (k + 1) - 5} y={520} width={10} height={256} fill="#5a3a22" />)}
        <rect x={640} y={520} width={100} height={256} fill="#3a2414" opacity={0.55 * groove} />
        <g transform={`translate(0,${-230 * lift})`}><path d="M 690 360 v -60 M 690 300 l 14 8 l -28 10 l 28 10 l -28 10 l 14 8" fill="none" stroke="#b9c0c6" strokeWidth={4} /><rect x={640} y={400} width={100} height={120} rx={8} fill="#2b2b2b" /><circle cx={690} cy={460} r={96} fill="none" stroke={C.brass} strokeWidth={6} /></g>
        <SLabel x={690} y={850} t="the worn groove fades" s={28} o={clamp01(since(S, 't0', 26) / 12)} />
      </g> : null}
      {showBL > 0 ? <g opacity={showBL}>
        {/* stator ring (drawn while it is still a ring) */}
        <circle cx={cx} cy={cy} r={R0 + 50} fill="none" stroke="#4a5058" strokeWidth={22} opacity={1 - cut} />
        {/* the table edge the ring is unrolled along */}
        <rect x={150} y={rowY + 46} width={1640} height={150} fill={C.baize} opacity={cut} /><rect x={150} y={rowY + 196} width={1640} height={44} fill={C.wood} opacity={cut} /><rect x={150} y={rowY + 196} width={1640} height={6} fill={C.woodHi} opacity={cut} />
        {/* extra coils that continue the row */}
        {Array.from({length: 6}, (_, k) => { const i = 6 + k; return <g key={i} transform={`translate(${rowX0 + i * pitch},${rowY})`} opacity={extra}><rect x={-46} y={-40} width={92} height={80} rx={10} fill={mix('#6b4a33', '#ffb070', rowLit(i))} stroke="#2b221b" strokeWidth={3} />
          <text x={0} y={10} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill="#1a1410">{'ABC'[i % 3]}</text></g>; })}
        {Array.from({length: COILS}, (_, i) => { const [x, y, r] = coilPos(i); const on = Math.max(lit(i) * (1 - cut), rowLit(i)); return <g key={i} transform={`translate(${x},${y}) rotate(${r})`}>
          <rect x={-40} y={-36} width={80} height={72} rx={10} fill={mix('#6b4a33', '#ffb070', on)} stroke="#2b221b" strokeWidth={3} />
          <text x={0} y={10} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill="#1a1410" transform={`rotate(${-r})`}>{'ABC'[i % 3]}</text>
        </g>; })}
        {/* the magnet rotor follows the lit coils; after the cut it becomes the slider */}
        {cut < 0.5 ? <g transform={`translate(${cx},${cy}) rotate(${180 + field})`} opacity={1 - cut * 2}>
          <circle r={110} fill="#2a2e33" stroke="#555b61" strokeWidth={3} />
          <path d="M 0 -100 A 100 100 0 0 1 0 100 Z" fill="#a24a4a" /><path d="M 0 -100 A 100 100 0 0 0 0 100 Z" fill="#4a6aa2" />
          <text x={52} y={12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill="#fff">N</text>
          <text x={-52} y={12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill="#fff">S</text>
        </g> : null}
        {cut >= 0.5 && toCone < 1 ? <g transform={`translate(${sliderX + (1700 - 1614) * toCone},${rowY - 90})`} opacity={clamp01((cut - 0.5) * 3) * (1 - toCone)}>
          <rect x={-50} y={-26} width={100} height={52} rx={8} fill="#2a2e33" stroke="#555b61" strokeWidth={3} />
          <rect x={-46} y={-22} width={46} height={44} rx={6} fill="#4a6aa2" /><rect x={0} y={-22} width={46} height={44} rx={6} fill="#a24a4a" />
        </g> : null}
        {/* the loudspeaker just past the end of the row: the slider becomes the coil at the back of its cone */}
        {S.on('speaker') ? <g transform={`translate(1700,${rowY - 90})`} opacity={toCone}>
          <rect x={-66} y={-50} width={40} height={100} rx={6} fill="#555b61" />
          <path d={`M ${22 + 6 * pulse} -36 L ${128 + 10 * pulse} -112 L ${128 + 10 * pulse} 112 L ${22 + 6 * pulse} 36 Z`} fill="#3a3f45" stroke="#888" strokeWidth={3} />
          <rect x={-26 + 6 * pulse} y={-34} width={48} height={68} rx={6} fill={mix('#6b4a33', '#ffb070', pulse)} stroke="#2b221b" strokeWidth={3} />
          {pulse > 0.1 ? [0, 1].map(k => <path key={k} d={`M ${150 + k * 24} -50 q 22 50 0 100`} fill="none" stroke={C.brass} strokeWidth={4} opacity={pulse} />) : null}
        </g> : null}
      </g> : null}
    </Svg>
    <Pane at="nothing" d={40} x={1180} y={280} w={640} s={28}><b style={{color: C.brass}}>brushless</b>: no rubbing parts · longer life · quiet, efficient</Pane>
    <Pane at="several" x={1180} y={410} w={640} s={28}>several lines · speed easier than position</Pane>
    <Pane at="linear" x={100} y={250} w={760} s={28}><b style={{color: C.brass}}>linear motor</b>: the same, in a straight line</Pane>
    <Illus x={1600} y={972} at={0} />
  </>;
};

// ================================================================ S0105 The signal arm
const CMD = 45; // the command, for example (outline S1-5)
export const S0105: React.FC = () => {
  const S = useS();
  const open = S.on('build') ? 1 - ez(S, 'build', 18) : ez(S, 'sys', 22);
  // the command arrives on the yellow wire at {pot}; the arm swings; the potentiometer follows; the motor stops when they agree
  const cmd = S.on('pot') ? clamp01(since(S, 'pot') / 24) : 0;
  const swing = smooth(clamp01(since(S, 'pot', 24) / 60));
  const arm = CMD * swing;
  const motorRun = S.on('pot', 24) && swing < 0.999;
  const rot = since(S, 'pot', 24) * (motorRun ? 30 : 0) + (S.on('pot', 84) ? 60 * 30 : 0);
  const bx = 360, by = 640, bw = 640, bh = 300;
  return <>
    <H>The signal arm</H>
    <Svg>
      <rect x={100} y={by + bh} width={1300} height={40} fill={C.wood} /><rect x={100} y={by + bh} width={1300} height={6} fill={C.woodHi} />
      <Semaphore x={bx + bw / 2} y={by} a={arm} s={1.15} />
      {/* the three wires */}
      {[{c: '#c4302b', y: 40}, {c: '#222', y: 70}, {c: '#e8c33a', y: 100}].map((w, i) => <path key={i} d={`M ${bx} ${by + w.y} C ${bx - 120} ${by + w.y} ${bx - 150} ${by + 200 + i * 20} ${bx - 240} ${by + 210 + i * 20}`} fill="none" stroke={w.c} strokeWidth={8} strokeLinecap="round" />)}
      {cmd > 0 && cmd < 1 ? (() => { const t = cmd; const x = lerp(bx - 240, bx, t), y = lerp(by + 250, by + 100, t); return <g><circle cx={x} cy={y} r={14} fill="#ffe27a" /></g>; })() : null}
      {/* the box: inside, a motor, gears, a controller chip and a potentiometer on the output shaft */}
      <rect x={bx} y={by} width={bw} height={bh} rx={18} fill="#14171a" stroke="#3a3f44" strokeWidth={4} />
      <g opacity={open}>
        <rect x={bx + 30} y={by + 70} width={150} height={100} rx={20} fill="#9aa1a8" stroke="#5a6066" strokeWidth={3} />
        <text x={bx + 105} y={by + 210} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.text}>motor</text>
        {[{x: 230, y: 120, r: 30, t: 10}, {x: 300, y: 120, r: 46, t: 16}, {x: 400, y: 120, r: 54, t: 18}].map((g, i) => <g key={i} transform={`translate(${bx + g.x},${by + g.y}) rotate(${rot * (i % 2 ? -1 : 1) / (1 + i)})`}>
          {Array.from({length: g.t}, (_, k) => <rect key={k} x={-5} y={-g.r - 6} width={10} height={12} fill={C.brass} transform={`rotate(${k * 360 / g.t})`} />)}
          <circle r={g.r} fill={C.brass} stroke="#8d6f2c" strokeWidth={2} /><circle r={6} fill="#5a4a2a" />
        </g>)}
        <text x={bx + 315} y={by + 210} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.text}>gears</text>
        {/* potentiometer: a dial whose wiper follows the arm */}
        <g transform={`translate(${bx + 530},${by + 120})`}>
          <circle r={56} fill="#2a2e33" stroke="#666" strokeWidth={3} />
          <path d="M -40 40 A 56 56 0 1 1 40 40" fill="none" stroke="#8a6a4a" strokeWidth={10} />
          <line x1={0} y1={0} x2={Math.cos((-90 - 45 + arm * 2) * Math.PI / 180) * 46} y2={Math.sin((-90 - 45 + arm * 2) * Math.PI / 180) * 46} stroke={C.mark} strokeWidth={6} strokeLinecap="round" />
          <circle r={8} fill="#ddd" />
        </g>
        <text x={bx + 530} y={by + 210} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.text}>potentiometer</text>
        <rect x={bx + 200} y={by + 236} width={180} height={44} rx={6} fill="#22303a" stroke="#4a6a7a" strokeWidth={2} />
        <text x={bx + 290} y={by + 266} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.text}>controller</text>
        <line x1={bx + 400} y1={by + 120} x2={bx + 530} y2={by + 120} stroke="#b9c0c6" strokeWidth={6} />
      </g>
      <g opacity={1 - open}><rect x={bx + 4} y={by + 4} width={bw - 8} height={bh - 8} rx={16} fill="#1f2327" /><text x={bx + bw / 2} y={by + bh / 2 + 12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={36} fill={S.on('build') ? C.brass : C.dim}>{S.on('build') ? 'a small system' : 'servo'}</text></g>
      {/* readouts: what was asked, what the arm is at */}
      {S.on('pot') ? <g opacity={ez(S, 'pot', 10)}>
        <SLabel x={bx - 160} y={by + 300} t={`command ${CMD}°`} s={28} c="#e8c33a" />
        <SLabel x={bx + bw / 2 + 230} y={by - 400} t={`arm ${Math.round(arm)}°`} s={28} />
      </g> : null}
    </Svg>
    <Pane at="sys" x={1180} y={260} w={660} s={30}><b style={{color: C.brass}}>servo</b> = motor + sensor + controller</Pane>
    <Pane at="hobby" x={1180} y={350} w={660} s={27}>hobby servo: <b style={{color: '#e8665c'}}>2</b> power wires + <b style={{color: '#e8c33a'}}>1</b> control wire; a potentiometer inside</Pane>
    <Illus x={1600} y={972} at={0} />
    <Illus x={1380} y={972} at="pot" t="for example" />
  </>;
};

// ================================================================ S0106 The engine shed roll call
const CARDS = [
  {t: 'stepper', l: ['precise, holds', 'no sensor', 'a bit rough'], at: 'st'},
  {t: 'brushed DC', l: ['cheap, simple', 'needs feedback', 'to stop'], at: 'br'},
  {t: 'brushless', l: ['long life, quiet', 'several lines'], at: 'bl'},
  {t: 'servo', l: ['the loop is', 'already built'], at: 'sv'},
];
const MotorIcon: React.FC<{k: number; x: number; y: number}> = ({k, x, y}) => (
  <g transform={`translate(${x},${y})`}>
    {k === 0 ? <g><rect x={-60} y={-60} width={120} height={120} rx={10} fill="#3a3f45" stroke="#6d747b" strokeWidth={3} /><circle r={26} fill="#22262a" /><circle r={8} fill="#c7ccd1" />
      {['#c4302b', '#2b6fc4', '#2f9a4a', '#222'].map((c, i) => <path key={i} d={`M ${-30 + i * 20} 60 v 40`} stroke={c} strokeWidth={6} />)}</g> : null}
    {k === 1 ? <g><rect x={-70} y={-48} width={130} height={96} rx={44} fill="#9aa1a8" stroke="#5a6066" strokeWidth={3} /><rect x={60} y={-6} width={44} height={12} fill="#c7ccd1" />
      {['#c4302b', '#222'].map((c, i) => <path key={i} d={`M ${-30 + i * 30} 48 v 52`} stroke={c} strokeWidth={6} />)}</g> : null}
    {k === 2 ? <g><circle r={70} fill="none" stroke="#4a5058" strokeWidth={14} />{Array.from({length: 6}, (_, i) => <rect key={i} x={-16} y={-82} width={32} height={30} rx={6} fill="#c8794a" transform={`rotate(${i * 60})`} />)}<circle r={34} fill="#a24a4a" /><path d="M 0 -34 A 34 34 0 0 0 0 34 Z" fill="#4a6aa2" /></g> : null}
    {k === 3 ? <g><rect x={-60} y={-40} width={120} height={84} rx={10} fill="#14171a" stroke="#3a3f44" strokeWidth={3} /><rect x={-8} y={-110} width={16} height={74} fill="#e3ddd0" /><rect x={-8} y={-110} width={86} height={16} fill="#c4302b" transform="rotate(-30 0 -102)" />
      {['#c4302b', '#222', '#e8c33a'].map((c, i) => <path key={i} d={`M ${-30 + i * 30} 44 v 56`} stroke={c} strokeWidth={6} />)}</g> : null}
  </g>
);
export const S0106: React.FC = () => {
  const S = useS();
  const doorX = [110, 470, 830, 1190], dw = 330, top = 300, dh = 330;
  const door = (i: number) => S.on(CARDS[i].at) ? ez(S, CARDS[i].at, 18) : 0;
  const card = (i: number) => S.on(CARDS[i].at) ? ez(S, CARDS[i].at, 20, 10) : 0;
  const fifth = S.on('chip') ? ez(S, 'chip', 18) : 0;
  const roll = S.on('take') ? smooth(clamp01(since(S, 'take', -6) / 36)) : 0;
  return <>
    <H>Which one?</H>
    <Svg>
      {/* the shed front: brick, four tall doors and a narrow fifth */}
      <rect x={80} y={top - 40} width={1700} height={dh + 50} fill="#6e4436" />
      {Array.from({length: 20}, (_, r) => <line key={r} x1={80} x2={1780} y1={top - 30 + r * 18} y2={top - 30 + r * 18} stroke="#4f2f25" strokeWidth={1.5} opacity={0.6} />)}
      <path d={`M 60 ${top - 40} L 930 ${top - 110} L 1800 ${top - 40} Z`} fill="#3a3f45" stroke="#24282c" strokeWidth={4} />
      {doorX.map((x, i) => <g key={i}>
        <rect x={x} y={top} width={dw} height={dh} fill="#14171a" />
        <MotorIcon k={i} x={x + dw / 2} y={top + dh / 2 + 10} />
        {/* two door leaves, folding back */}
        {[0, 1].map(sd => <rect key={sd} x={sd ? x + dw - (dw / 2) * (1 - door(i) * 0.86) : x} y={top} width={(dw / 2) * (1 - door(i) * 0.86)} height={dh} fill="#355446" stroke="#22382c" strokeWidth={3} />)}
        <rect x={x - 8} y={top - 12} width={dw + 16} height={14} fill="#4f2f25" />
      </g>)}
      <rect x={1560} y={top + 90} width={150} height={dh - 90} fill="#14171a" />
      <rect x={1560} y={top + 90} width={150 * (1 - fifth * 0.9)} height={dh - 90} fill="#355446" stroke="#22382c" strokeWidth={3} />
      {/* the apron */}
      <rect x={80} y={top + dh} width={1700} height={30} fill="#4b4740" />
      <path d={`M 80 ${top + dh + 30} L 1780 ${top + dh + 30} L 1840 ${top + dh + 330} L 20 ${top + dh + 330} Z`} fill="#33302c" opacity={0.8} />
      {/* the fifth: a motor already wired to its chip, on a flat wagon, rolling out by itself */}
      {fifth > 0 ? <g transform={`translate(1635,${top + 250 + roll * 300})`} opacity={fifth}>
        <rect x={-70} y={-10} width={140} height={30} rx={4} fill="#4a3b2e" />
        {[-45, 45].map(wx => <circle key={wx} cx={wx} cy={26} r={14} fill="#1b1917" stroke="#8f979e" strokeWidth={3} />)}
        <rect x={-50} y={-70} width={70} height={56} rx={24} fill="#9aa1a8" stroke="#5a6066" strokeWidth={3} />
        <rect x={26} y={-62} width={40} height={40} rx={4} fill="#22303a" stroke="#4a6a7a" strokeWidth={2} />
        <path d="M 20 -44 h 8" stroke={C.pos} strokeWidth={4} />
      </g> : null}
    </Svg>
    {CARDS.map((c, i) => <div key={i} style={{position: 'absolute', left: doorX[i] + 10, top: top + dh + 40 + (1 - card(i)) * -120, width: dw - 20, opacity: card(i), background: C.paper, color: C.ink, borderRadius: 12, padding: '12px 18px', boxSizing: 'border-box', boxShadow: '0 12px 30px rgba(0,0,0,0.5)', fontFamily: FONT}}>
      <div style={{fontSize: 30, fontWeight: 800, borderBottom: `2px solid ${rgba(C.ink, 0.3)}`, paddingBottom: 4, marginBottom: 6, whiteSpace: 'nowrap'}}>{c.t}</div>
      {c.l.map((l, k) => <div key={k} style={{fontSize: 26, fontWeight: 600, lineHeight: 1.3, whiteSpace: 'nowrap'}}>{l}</div>)}
    </div>)}
    <In at="torque" x={1270} y={170} from="left"><Chip color={C.brass} size={26}>torque: turning force</Chip></In>
    <Pane at="chip" x={1160} y={940} w={620} s={26}>or buy it <b style={{color: C.brass}}>with its controller</b> chip</Pane>
    <Illus x={100} y={972} at={0} />
  </>;
};
