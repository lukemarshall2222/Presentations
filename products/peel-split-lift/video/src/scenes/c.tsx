import React from 'react';
import {rainFall} from '@remotion/effects/rain-fall';
import {tint} from '@remotion/effects/tint';
import {C, FONT, MONO, rgba, useS, H, In, Ring, Svg} from '../kit';
import {GoalView} from '../GoalView';
import {P, monoStack} from '../palette';
import {IndexRow, BitFrame, Shores, Fx, Illus, Lab, Question, ferryPoint, lerp, clamp01, hookColor} from '../motifs';
import {RackCorner, RACK, LeanAt, Pill} from './common';
import {L0, L1, JOINED, JOIN_I, JOIN_J, CELLS, SET_I, SET_J, N300_BITS, N300_LOW8} from '../values';

// ---------------------------------------------------------------- S0401 Reading after writing
export const S0401: React.FC = () => {
  const S = useS();
  const CW = 140, X = 260, Y = 400;
  const drop = S.on('drop') ? S.ease('drop', 18) : 0;
  const ptr = S.on('ptr') ? S.sp('ptr') : 0;
  const px = X + JOIN_I * CW + CW / 2;
  return (
    <>
      <H color={C.gold}>Reading after an append</H>
      <Illus x={X + 5 * CW + 40} y={410} o={S.lin('row', 10)} />
      <Lab x={X} y={290} s={28} c={C.blue} o={S.lin('row', 10)}>l0</Lab>
      <Lab x={X + 3 * CW} y={290} s={28} c={C.teal} o={S.lin('row', 10)}>l1</Lab>
      <IndexRow x={X} y={400} cells={JOINED} cw={CW} at="row" colors={[C.blue, C.blue, C.blue, C.teal, C.teal]} split={L0.length} splitC={C.slate} />
      {S.on('drop', -6) ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('drop', 10, -6)}}>
          {L1.map((_, j) => <div key={j} style={{position: 'absolute', left: X + (L0.length + j) * CW, top: Y + CW + 6, width: CW, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 800, color: C.teal}}>{j}</div>)}
          <Lab x={X + 3 * CW + CW * 2 + 20} y={Y + CW + 6} s={22} c={C.teal}>l1's own index</Lab>
          <Svg><path d={`M ${X + 8} ${Y + CW + 20} q 0 18 18 18 L ${X + 3 * CW - 26} ${Y + CW + 38} q 18 0 18 18`} fill="none" stroke={C.blue} strokeWidth={4} /></Svg>
          <Lab x={X + 60} y={Y + CW + 64} s={26} c={C.blue}>l0.length = {L0.length}</Lab>
        </div>
      ) : null}
      {ptr > 0 ? (
        <div style={{position: 'absolute', left: px - 24, top: lerp(Y - 110, Y + CW + 50, drop) - (1 - ptr) * 40, opacity: Math.min(1, ptr * 1.5)}}>
          <svg width={48} height={36}><polygon points="0,0 48,0 24,32" fill={C.gold} /></svg>
        </div>
      ) : null}
      {ptr > 0 ? <Lab x={px + 40} y={Y - 110} s={28} c={C.gold} o={1 - drop}>i = {JOIN_I}</Lab> : null}
      {drop > 0 ? <Lab x={px + 40} y={Y + CW + 90} s={28} c={C.gold} o={drop}>{JOIN_I} − {L0.length} = {JOIN_J} → '{L1[JOIN_J]}'</Lab> : null}
      {S.on('rule') ? <LeanAt x={260} y={790} t="(l0 ++ l1)[i]  ⇒  l1[i - l0.length]" s={42} o={S.lin('rule', 12)} /> : null}
      {S.on('rule') ? <Lab x={260} y={860} s={24} c={C.dim} o={S.lin('rule', 12, 8)}>when i ≥ l0.length</Lab> : null}
      <RackCorner scene="S0401" />
    </>
  );
};

// ---------------------------------------------------------------- S0402 Pause: what comes back?
const Pipette: React.FC<{x: number; y: number; fill: number}> = ({x, y, fill}) => (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={60} height={200}>
    <rect x={18} y={0} width={24} height={50} rx={12} fill={C.slate} />
    <rect x={22} y={46} width={16} height={130} rx={6} fill="none" stroke={C.text} strokeWidth={3} />
    <rect x={25} y={176 - 120 * fill} width={10} height={120 * fill} fill={C.blue} />
    <path d="M24 176 L30 196 L36 176" fill="none" stroke={C.text} strokeWidth={3} />
  </svg>
);
export const S0402: React.FC = () => {
  const S = useS();
  const CW = 150, X = 360, Y = 560;
  const v0 = S.on('ink') ? S.ease('ink', 14) : 0;
  const v1 = S.on('ink') ? S.ease('ink', 14, 20) : 0;
  const dip = S.on('pip') ? S.ease('pip', 22) : 0;
  const lift = S.on('pip') ? S.ease('pip', 22, 30) : 0;
  const py = Y - 210 + 110 * dip - 110 * lift;
  return (
    <>
      <H color={C.amber}>What comes back?</H>
      <Question x={100} y={280} w={1300} at="q">Set i to v0, then j to v1 (i ≠ j). Read index i.</Question>
      <IndexRow x={X} y={Y} cells={CELLS} cw={CW} at="q"
        ink={i => i === SET_I && v0 > 0 ? {t: 'v0', c: C.blue, p: v0} : i === SET_J && v1 > 0 ? {t: 'v1', c: C.green, p: v1} : null} />
      {S.on('q') ? (
        <>
          <Lab x={X + SET_I * CW} y={Y + CW + 4} w={CW} center s={30} c={C.blue} mono>i = {SET_I}</Lab>
          <Lab x={X + SET_J * CW} y={Y + CW + 4} w={CW} center s={30} c={C.green} mono>j = {SET_J}</Lab>
        </>
      ) : null}
      <Ring x={1560} y={560} />
      {S.on('pip') ? <Pipette x={X + SET_I * CW + CW / 2 - 30} y={py} fill={lift} /> : null}
      {lift > 0.6 ? <Lab x={X + SET_I * CW + CW / 2 + 40} y={Y - 180} s={40} c={C.blue} mono o={S.lin('pip', 10, 40)}>v0</Lab> : null}
      {S.on('pip') ? <LeanAt x={360} y={800} t="get (set (set l i v0) j v1) i = v0" s={40} o={S.lin('pip', 12, 34)} /> : null}
      {S.on('pip') ? <Lab x={360} y={866} s={26} c={C.dim} o={S.lin('pip', 12, 40)}>when i ≠ j</Lab> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0403 Feed it freely (rainFall)
const LEMMAS = ['my_lemma1', 'my_lemma2', 'len_set', 'mod_small', 'min_le', 'get_append', 'set_get', 'my_list_lemma'];
export const S0403: React.FC = () => {
  const S = useS();
  const raining = S.on('pour') && !S.on('stop', 10);
  const rp = S.on('pour') ? S.lin('pour', 12) * (1 - (S.on('stop') ? S.lin('stop', 14) : 0)) : 0;
  const t = S.on('pour') ? (S.f - S.at('pour')) / 30 : 0;
  const HX = 420, HY = 300, HW = 760, HH = 520;
  return (
    <>
      <H color={C.gold}>Feed them freely</H>
      <div style={{position: 'absolute', left: HX, top: HY, width: HW, height: HH, borderRadius: 22, background: rgba(C.panel2, 0.9), border: `2px solid ${rgba(C.line, 0.9)}`}} />
      <Lab x={HX} y={HY + 20} w={HW} center s={34} c={C.gold}>rewrite</Lab>
      <svg style={{position: 'absolute', left: HX + HW / 2 - 24, top: HY + 70}} width={48} height={60}><path d="M24 6 L24 38 Q24 54 8 50" fill="none" stroke={C.gold} strokeWidth={7} strokeLinecap="round" /><circle cx={24} cy={8} r={8} fill={C.gold} /></svg>
      <div style={{position: 'absolute', left: HX, top: HY + 160, width: HW, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
        <Pill c={C.gold} s={34}>simp_scalar</Pill><Pill c={C.gold} s={34}>simp_lists</Pill>
      </div>
      {raining ? (
        <div style={{position: 'absolute', left: HX, top: HY, opacity: rp}}>
          <Fx w={HW} h={HH} effects={[rainFall({time: t, drops: 1400, size: 1.6, speed: 2600, color: C.gold, opacity: 0.35, sceneDepth: 3000})]}>
            <div style={{width: HW, height: HH}} />
          </Fx>
        </div>
      ) : null}
      {/* a few drops are lemma tags */}
      {raining ? LEMMAS.map((n, i) => {
        const st = S.at('pour') + 6 + i * 11;
        const p = clamp01((S.f - st) / 34);
        if (p <= 0 || p >= 1) return null;
        return <div key={n} style={{position: 'absolute', left: HX + 60 + ((i * 97) % (HW - 200)), top: HY - 40 + p * 300, fontFamily: monoStack(MONO), fontSize: 20, fontWeight: 700, color: C.gold, opacity: 1 - p * 0.6}}>@[simp_lists] {n}</div>;
      }) : null}
      {/* the search gauge stays flat */}
      <In at="pour" x={1300} y={380} w={360}>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 10}}>search</div>
        <svg width={360} height={120}><line x1={10} y1={100} x2={350} y2={100} stroke={C.line} strokeWidth={4} /><polyline points="10,96 350,96" fill="none" stroke={C.green} strokeWidth={5} /></svg>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.green}}>flat: rewriting doesn't search</div>
      </In>
      {S.on('stop') ? <LeanAt x={420} y={860} t="simp_lists [my_lemma1, my_lemma2]" s={40} o={S.lin('stop', 12, 10)} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0501 Four worlds
export const S0501: React.FC = () => {
  const S = useS();
  const shrink = S.on('hook') ? S.ease('hook', 22) : 0;
  const MX = 360, MY = 270, MS = 0.95;
  // land on the lift hook of the corner rack
  const hx = RACK.x + (24 + 3 * 148 + 74 - 6 - 58) * RACK.scale, hy = RACK.y + 96 * RACK.scale;
  return (
    <>
      <H color={C.violet}>Four worlds</H>
      <Shores x={lerp(MX, hx, shrink)} y={lerp(MY, hy, shrink)} scale={lerp(MS, 116 / 1200 * RACK.scale, shrink)} o={1 - 0.9 * clamp01((shrink - 0.85) / 0.15)} shoresAt="map" easyAt="easy" ferriesAt={{bvify: 'ferry', natify: ['ferry', 10], zmodify: ['ferry', 20]}} />
      {S.on('hook') ? <Lab x={MX} y={940} s={26} c={C.violet} o={S.lin('hook', 10)}>moving a goal to another type: lifting it</Lab> : null}
      <RackCorner scene="S0501" at="hook" />
    </>
  );
};

// ---------------------------------------------------------------- S0502 bvify and bv_tac (tint)
export const S0502: React.FC = () => {
  const S = useS();
  const MX = 480, MY = 230, MS = 0.62;
  const ride = S.ease('cross', 60, 6);
  const [fx, fy] = ferryPoint('bvify', ride);
  const arrive = S.on('cross') ? clamp01((ride - 0.85) / 0.15) : 0;
  const gx = MX + fx * MS - 200, gy = MY + fy * MS - 30;
  const settle = S.on('byte') ? S.ease('byte', 20) : 0;
  const GX = lerp(gx, 100, settle), GY = lerp(gy, 640, settle);
  const amt = 0.42 * arrive;
  const sideGoal = S.on('crop', 30);
  return (
    <>
      <H color={C.violet}>bvify, then bv_tac</H>
      <Shores x={MX} y={MY} scale={MS} ferriesAt={{bvify: 'cross'}} o={1 - 0.6 * settle} lit={arrive > 0.5 ? 'BitVec' : 'Nat'} />
      <Fx x={GX} y={GY} w={600} h={sideGoal ? 230 : 180} effects={[tint({color: C.violet, amount: amt})]}>
        <GoalView x={0} y={0} w={600} s={26} hyps={[{t: arrive > 0.5 ? 'h : x.bv < y.bv' : 'h : x.val < y.val'}]} goals={[{t: '…', c: C.dim}, ...(sideGoal ? [{t: 'a < 2^8', at: 'crop', d: 30}] : [])]} title={arrive > 0.5 ? 'in BitVec 8' : 'in Nat'} />
      </Fx>
      {S.on('byte') ? <LeanAt x={760} y={650} t="bvify 8 at h" s={34} o={S.lin('byte', 10, 10)} /> : null}
      {S.on('cost') ? (
        <>
          <Lab x={760} y={720} s={26} c={C.amber} o={S.lin('cost', 10)}>moving isn't free:</Lab>
          <BitFrame x={760} y={790} bits={N300_BITS} n={8} at="cost" frameAt="crop" cw={60} />
          <Lab x={760} y={878} s={28} c={C.text} o={S.lin('cost', 10, 8)} mono>300 in binary</Lab>
          {S.on('crop', 20) ? <Lab x={1040} y={878} s={28} c={C.violet} mono o={S.lin('crop', 10, 20)}>low 8 bits: {N300_LOW8}</Lab> : null}
        </>
      ) : null}
      {S.on('bvtac') ? (
        <div style={{position: 'absolute', left: 100, top: 950, display: 'flex', gap: 22, alignItems: 'center', opacity: S.lin('bvtac', 10)}}>
          <span style={{fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 700, color: P.goal}}>⊢ (x &&& 255#u32).val ≤ 255</span>
          <span style={{fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 800, color: P.tactic}}>bv_tac 32</span>
          <span style={{fontFamily: FONT, fontSize: 36, fontWeight: 900, color: C.green, opacity: S.lin('bvtac', 8, 14)}}>✓</span>
        </div>
      ) : null}
      <RackCorner scene="S0502" o={S.on('bvtac') ? 1 : 0.0001} />
    </>
  );
};
