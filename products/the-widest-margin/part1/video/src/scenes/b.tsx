// Chapters 2 and 3: the margin; finding it by eye.
import React from 'react';
import {wave} from '@remotion/effects/wave';
import {C, FONT, MONO, In, T, H, Svg, Ring, rgba, useS} from '../kit';
import {m as mono, hi} from '../lib';
import {
  Fx, Illus, Lbl, Txt, lerp, clamp01, toS, Grid, Sq, Tri, Mark, SVR, Road, Trace, hull, hullPath, gauss,
  RX, RR, RW, RB, NARROW, TESTPT, P1W, P1B, P1NEAR, P1OTHER, QPOS, QNEG, QX, QR, QA, QH, V2, Pl, PL, RING, BOX,
} from './_shared';

/** A formula line in mono. */
const F: React.FC<{x: number; y: number; at?: string; d?: number; s?: number; c?: string; o?: number; children?: React.ReactNode}> = ({x, y, at = 'cons', d = 0, s = 34, c = C.text, o = 1, children}) => (
  <Lbl at={at} d={d} x={x} y={y} s={s} c={c} mono o={o}>{children}</Lbl>
);

// ---------------------------------------------------------------- S0201 Not just the right side (wave)
const JIT: V2[] = Array.from({length: 16}, (_, i) => [0.22 * gauss(`jx${i}`), 0.22 * gauss(`jy${i}`)]);
const PATCH = {x: 300, y: 640, w: 250, h: 230};
export const S0201: React.FC = () => {
  const S = useS();
  const m = toS(PL);
  const narrow = S.on('narrow') && !S.on('back');
  const sw = S.on('narrow') ? (S.on('back') ? 1 - S.lin('back', 14) : S.lin('narrow', 14)) : 0; // 1 = narrow line shown
  const ripple = S.on('noise') ? (S.on('back') ? 1 - S.lin('back', 20) : S.lin('noise', 12)) : 0;
  const cloud = S.lin('noise', 12);
  const cross = (o: V2) => TESTPT[0] + o[0] + TESTPT[1] + o[1] > NARROW.b; // past x1 + x2 = 4.6
  const plane = (inPatch: boolean) => (
    <>
      <Grid pl={PL} o={inPatch ? 1 : S.lin('cons', 12)} labels={!inPatch} />
      <Road pl={PL} w={RW} b={RB} o={1 - sw} />
      <Road pl={PL} w={NARROW.w} b={NARROW.b} o={sw} margins={0} band={0} lw={5} />
      {RX.map((x, i) => <Mark key={i} x={x} r={RR[i]} pl={PL} />)}
      {inPatch && cloud > 0 ? JIT.map((o, i) => {
        const wob = 0.025 * Math.sin(S.f / 5 + i * 1.7);
        const q = m([TESTPT[0] + o[0] + wob, TESTPT[1] + o[1] - wob]);
        const bad = narrow && cross(o);
        return <circle key={i} cx={q[0]} cy={q[1]} r={bad ? 8 : 6} fill={bad ? C.red : rgba(C.teal, 0.85)} opacity={cloud} />;
      }) : null}
      {(() => { const q = m(TESTPT); return <circle cx={q[0]} cy={q[1]} r={11} fill="#c9cfdf" stroke={C.bg} strokeWidth={3} opacity={S.lin('noise', 10)} />; })()}
    </>
  );
  return (
    <>
      <H at="cons" color={C.gold}>Not just the right side</H>
      <Svg>{plane(false)}</Svg>
      {S.on('noise') ? (
        <div style={{position: 'absolute', left: PATCH.x - 4, top: PATCH.y - 4, width: PATCH.w + 8, height: PATCH.h + 8, borderRadius: 22, border: `3px dashed ${C.slate}`, opacity: S.lin('noise', 10), color: C.text}} />
      ) : null}
      {S.on('noise') ? (
        <div style={{color: C.text, position: 'absolute', left: 0, top: 0, opacity: S.lin('noise', 10)}}>
          <Fx x={PATCH.x} y={PATCH.y} w={PATCH.w} h={PATCH.h} effects={ripple > 0.01 ? [wave({amplitude: 7 * ripple, wavelength: 70, phase: S.f / 3, direction: 'horizontal'})] : []}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 20, overflow: 'hidden', background: C.bg, color: C.text}}>
              <svg width={PATCH.w} height={PATCH.h} viewBox={`${PATCH.x} ${PATCH.y} ${PATCH.w} ${PATCH.h}`}>{plane(true)}</svg>
            </div>
          </Fx>
        </div>
      ) : null}
      <F x={1000} y={300} s={30} c={C.teal}>r = +1 : g(x) ≥ +1</F>
      <F x={1000} y={350} s={30} c={C.amber} d={10}>r = −1 : g(x) ≤ −1</F>
      <F x={1000} y={420} s={42} c={C.gold} d={40}>rᵗ(wᵀxᵗ + w₀) ≥ 1</F>
      <Lbl at="cons" d={60} x={1000} y={478} s={24} c={C.dim}>w₀ (often written b) is the bias</Lbl>
      <F at="notjust" x={1000} y={540} s={34} c={C.dim}>rᵗ(wᵀxᵗ + w₀) ≥ 0</F>
      {S.on('notjust') ? <div style={{color: C.text, position: 'absolute', left: 990, top: 562, width: 380 * S.ease('notjust', 14, 16), height: 5, borderRadius: 3, background: C.red}} /> : null}
      <Lbl at="notjust" d={24} x={1400} y={542} s={28} c={C.red}>not enough</Lbl>
      {S.on('margin') ? (() => {
        // a bracket across the lit band, between the two kerbs, beside the plane's lower right
        const a = m([3.6, 0.4]), b = m([5.6, 2.4]), p = S.ease('margin', 18);
        return (
          <Svg>
            <line x1={a[0]} y1={a[1]} x2={lerp(a[0], b[0], p)} y2={lerp(a[1], b[1], p)} stroke={C.text} strokeWidth={4} />
            <circle cx={a[0]} cy={a[1]} r={6} fill={C.text} />
            {p > 0.95 ? <circle cx={b[0]} cy={b[1]} r={6} fill={C.text} /> : null}
          </Svg>
        );
      })() : null}
      <Lbl at="margin" d={10} x={(m([4.6, 1.4])[0]) + 18} y={m([4.6, 1.4])[1] + 4} s={30} c={C.text}>margin</Lbl>
      <Lbl at="noise" d={8} x={1000} y={650} s={30} c={C.text}>noise shifts a test point:</Lbl>
      <Lbl at="noise" d={30} x={1000} y={696} s={30} c={C.teal}>wide road: every copy stays teal</Lbl>
      <Lbl at="narrow" d={16} x={1000} y={756} s={30} c={C.red}>grazing line: some copies cross</Lbl>
      {S.on('back') ? (
        <Svg>
          <g opacity={S.lin('back', 14, 20)}>
            <rect x={1040} y={860} width={140} height={90} fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="8 6" />
            <rect x={1004} y={830} width={212} height={150} fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="8 6" />
            <rect x={1022} y={845} width={176} height={120} fill="none" stroke={C.gold} strokeWidth={5} />
          </g>
        </Svg>
      ) : null}
      <Lbl at="back" d={30} x={1250} y={850} s={28} c={C.text}>tightest, loosest, and</Lbl>
      <Lbl at="back" d={40} x={1250} y={890} s={28} c={C.gold}>halfway between</Lbl>
      <Illus x={1700} y={960} o={S.lin('cons', 14)} />
    </>
  );
};

// ---------------------------------------------------------------- S0202 Fixing the scale
const Tape: React.FC<{a: V2; b: V2; p: number; label: string; side?: number}> = ({a, b, p, label, side = 1}) => {
  const m = toS(PL), A = m(a), B = m(b), E: V2 = [lerp(A[0], B[0], p), lerp(A[1], B[1], p)];
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]), ang = Math.atan2(B[1] - A[1], B[0] - A[0]) * 180 / Math.PI;
  if (p <= 0) return null;
  return (
    <g>
      <g transform={`translate(${A[0]} ${A[1]}) rotate(${ang})`}>
        <rect x={0} y={-9} width={L * p} height={18} rx={3} fill={rgba(C.gold, 0.85)} />
        {Array.from({length: Math.floor((L * p) / 14)}, (_, i) => <line key={i} x1={i * 14} y1={-9} x2={i * 14} y2={i % 5 ? -3 : 3} stroke={C.bg} strokeWidth={2} />)}
      </g>
      <circle cx={E[0]} cy={E[1]} r={5} fill={C.bg} />
      {p > 0.9 ? <text x={(A[0] + B[0]) / 2 + 22 * side} y={(A[1] + B[1]) / 2 + 30 * side} fill={C.gold} fontFamily={MONO} fontSize={26} fontWeight={700} textAnchor={side > 0 ? 'start' : 'end'}>{label}</text> : null}
    </g>
  );
};
export const S0202: React.FC = () => {
  const S = useS();
  const m = toS(PL);
  // the scale k: 1, then 2, then 3, then back to 1 on {fix}
  const k = !S.on('double') ? 1 : S.on('fix') ? lerp(3, 1, S.ease('fix', 20)) : 1 + S.ease('double', 18, 40) + S.ease('double', 18, 110);
  const kk = Math.round(k);
  const wStr = kk === 1 ? '(−1/2, −1/2)' : kk === 2 ? '(−1, −1)' : '(−3/2, −3/2)';
  const lock = S.sp('fix', 26);
  const a = m([2, 2]), b = m([4, 4]);
  return (
    <>
      <H at="tape" color={C.gold}>Fixing the scale</H>
      <Svg>
        <Grid pl={PL} />
        <Road pl={PL} w={RW} b={RB} />
        {RX.map((x, i) => <Mark key={i} x={x} r={RR[i]} pl={PL} o={i === 0 || i === 4 ? 1 : 0.55} />)}
        <SVR x={[2, 2]} pl={PL} /><SVR x={[4, 4]} pl={PL} />
        <Tape a={[3, 3]} b={[2, 2]} p={S.ease('tape', 22, 10)} label="1/‖w‖" side={-1} />
        <Tape a={[3, 3]} b={[4, 4]} p={S.ease('tape', 22, 40)} label="1/‖w‖" side={1} />
        {S.on('fix') ? (() => {
          const A = m([3.6, 0.4]), B = m([5.6, 2.4]), p = S.ease('fix', 18, 90);
          return <g opacity={p}><line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={C.text} strokeWidth={4} /><circle cx={A[0]} cy={A[1]} r={6} fill={C.text} /><circle cx={B[0]} cy={B[1]} r={6} fill={C.text} /></g>;
        })() : null}
      </Svg>
      {S.on('double') ? (
        <>
          <Txt x={a[0] - 150} y={a[1] + 4} s={28} mono c={C.teal} o={S.lin('double', 10)}>{`g = +${kk}`}</Txt>
          <Txt x={b[0] + 30} y={b[1] - 50} s={28} mono c={C.amber} o={S.lin('double', 10)}>{`g = −${kk}`}</Txt>
        </>
      ) : null}
      <Lbl at="fix" d={90} x={m([4.6, 1.4])[0] + 18} y={m([4.6, 1.4])[1] + 4} s={28} c={C.text} mono>2/‖w‖</Lbl>
      <Lbl at="problem" d={120} x={1000} y={870} s={32} c={C.gold} mono>margin 2/‖w‖ = 2/0.707 = 2.83</Lbl>
      <F at="tape" d={30} x={1000} y={300} s={30}>distance = rᵗ(wᵀxᵗ + w₀) / ‖w‖</F>
      <F at="double" x={1000} y={380} s={34} c={C.text}>g(x) = wᵀx + w₀</F>
      {S.on('double') ? (
        <Txt x={1000} y={432} s={34} mono c={kk === 1 ? C.gold : C.violet} o={S.lin('double', 10)}>{`w = ${wStr}   w₀ = ${3 * kk}`}</Txt>
      ) : null}
      <Lbl at="double" d={50} x={1000} y={486} s={26} c={C.dim}>scale it up: the same line</Lbl>
      {lock > 0.01 ? (
        <div style={{position: 'absolute', left: 1460, top: 486, transform: `scale(${lock})`, display: 'flex', alignItems: 'center', gap: 10, color: C.text}}>
          <svg width={30} height={36}><path d="M7,16 V10 a8,8 0 0 1 16,0 V16" fill="none" stroke={C.gold} strokeWidth={4} /><rect x={2} y={15} width={26} height={20} rx={4} fill={C.gold} /></svg>
          <span style={{fontFamily: MONO, fontSize: 28, color: C.gold}}>±1</span>
        </div>
      ) : null}
      <Lbl at="fix" d={40} x={1000} y={540} s={28} c={C.text}>nearest examples give exactly ±1</Lbl>
      <In at="problem" d={4} x={1000} y={630} from="up">
        <div style={{padding: '22px 30px', borderRadius: 20, background: C.panel, border: `2.5px solid ${rgba(C.gold, 0.8)}`, color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 36, color: C.gold}}>min 1/2‖w‖²</div>
          <div style={{color: C.text, fontFamily: MONO, fontSize: 30, marginTop: 10}}>subject to rᵗ(wᵀxᵗ + w₀) ≥ 1, all t</div>
          <div style={{fontFamily: FONT, fontSize: 24, color: C.dim, marginTop: 10}}>a quadratic program in the d weights</div>
        </div>
      </In>
      <Illus x={1700} y={960} o={S.lin('tape', 14)} />
    </>
  );
};

// ---------------------------------------------------------------- S0203 Pause: fix the scale
const PL1: Pl = {cx: 200, cy: 930, k: 150};
const COEF = [[6, 1.2], [8, 1.6], [20, 4]];
export const S0203: React.FC = () => {
  const S = useS();
  const m = toS(PL1);
  const a1 = S.on('a1');
  const sw = S.ease('a1', 16, 30);
  const pulse = S.on('a2') ? 1 + 0.5 * Math.sin(Math.PI * clamp01((S.f - S.at('a2', 60)) / 24)) : 1;
  const w1: V2 = [P1W[0] / 5, P1W[1] / 5];
  return (
    <>
      <H at="q" color={C.amber}>Pause: fix the scale</H>
      <Svg>
        <Grid pl={PL1} lo={0} hi={4} />
        <Road pl={PL1} w={w1} b={P1B / 5} box={[0, 0, 4.1, 4.1]} band={S.lin('a2', 14, 70)} margins={S.lin('a2', 14, 70)} lw={6 * pulse} />
        {P1OTHER.map((p, i) => <Mark key={i} x={p.x} r={p.r} pl={PL1} />)}
        {P1NEAR.map((p, i) => <Mark key={'n' + i} x={p.x} r={p.g > 0 ? 1 : -1} pl={PL1} />)}
      </Svg>
      {P1NEAR.map((p, i) => {
        const q = m(p.x), v = a1 ? (sw > 0.5 ? (p.g > 0 ? '+1' : '−1') : (p.g > 0 ? '+5' : '−5')) : (p.g > 0 ? '+5' : '−5');
        return (
          <div key={i} style={{position: 'absolute', left: q[0] + (p.g > 0 ? 24 : 24), top: q[1] + (p.g > 0 ? -58 : 20), padding: '2px 10px', borderRadius: 8, background: rgba(C.bg, 0.88), fontFamily: MONO, fontSize: 30, color: p.g > 0 ? C.teal : C.amber, opacity: S.lin('q', 12, 20)}}>{`g = ${v}`}</div>
        );
      })}
      <div style={{position: 'absolute', left: 900, top: 330, display: 'flex', alignItems: 'flex-end', gap: 0, fontFamily: MONO, fontSize: 46, color: C.text, opacity: S.lin('q', 12, 10)}}>
        {COEF.map(([a, b], i) => (
          <div key={i} style={{display: 'flex', alignItems: 'flex-end'}}>
            <div style={{position: 'relative', color: a1 && sw > 0.5 ? C.gold : C.text}}>
              {a1 ? <div style={{position: 'absolute', left: 0, right: 0, top: -44, textAlign: 'center', fontSize: 28, color: C.violet, opacity: S.lin('a1', 8, 6 + i * 6)}}>÷5</div> : null}
              {a1 && sw > 0.5 ? b : a}
            </div>
            <span style={{whiteSpace: 'pre'}}>{i === 0 ? 'x₁ + ' : i === 1 ? 'x₂ − ' : ' = 0'}</span>
          </div>
        ))}
      </div>
      <Lbl at="q" d={30} x={900} y={430} s={30} c={C.text}>nearest points give +5 and −5.</Lbl>
      <Lbl at="q" d={40} x={900} y={474} s={30} c={C.text}>Rescale to ±1: new w, w₀, and margin?</Lbl>
      <F at="a1" d={40} x={900} y={560} s={32} c={C.gold}>w = (1.2, 1.6)   w₀ = −4</F>
      <F at="a2" d={0} x={900} y={630} s={32}>‖w‖ = √(1.44 + 2.56) = 2</F>
      <F at="a2" d={30} x={900} y={690} s={32} c={C.gold}>margin = 2/‖w‖ = 2/2 = 1</F>
      <Lbl at="a2" d={80} x={900} y={760} s={28} c={C.dim}>the line hasn't moved</Lbl>
      <Ring x={RING.x} y={RING.y} />
    </>
  );
};

// ---------------------------------------------------------------- S0301 Two hulls, one bisector
const HP = hull([[2, 2], [0, 3], [1, 0], [0, 1]]), HN = hull([[4, 4], [6, 4], [4, 6], [6, 6]]);
const scaled = (H: V2[], s: number): V2[] => { const c: V2 = [H.reduce((t, p) => t + p[0], 0) / H.length, H.reduce((t, p) => t + p[1], 0) / H.length]; return H.map(p => [c[0] + (p[0] - c[0]) * s, c[1] + (p[1] - c[1]) * s] as V2); };
export const S0301: React.FC = () => {
  const S = useS();
  const m = toS(PL);
  const band = (k: number) => { const s = S.sp('band', k, {damping: 7, stiffness: 110}); return {s: 1.7 - 0.7 * s, o: clamp01(s * 2)}; };
  const bp = band(6), bn = band(16);
  // the thread slides along the hull edges from (0, 3)-(4, 6) to (2, 2)-(4, 4)
  const t = S.ease('thread', 50, 20);
  const A: V2 = [lerp(0, 2, t), lerp(3, 2, t)], B: V2 = [4, lerp(6, 4, t)];
  const sA = m(A), sB = m(B);
  const thr = S.lin('thread', 10, 10);
  const mid = m([3, 3]);
  return (
    <>
      <H at="band" color={C.gold}>Two hulls, one bisector</H>
      <Svg>
        <Grid pl={PL} />
        {S.on('band') ? (
          <>
            <path d={hullPath(scaled(HP, bp.s), PL)} fill={rgba(C.teal, 0.08)} stroke={C.teal} strokeWidth={4} strokeLinejoin="round" opacity={bp.o} />
            <path d={hullPath(scaled(HN, bn.s), PL)} fill={rgba(C.amber, 0.08)} stroke={C.amber} strokeWidth={4} strokeLinejoin="round" opacity={bn.o} />
          </>
        ) : null}
        <Road pl={PL} w={RW} b={RB} p={S.ease('bisect', 30, 14)} from={[3, 3]} margins={S.lin('bisect', 16, 40)} band={S.lin('bisect', 16, 40)} />
        {thr > 0 ? <line x1={sA[0]} y1={sA[1]} x2={sB[0]} y2={sB[1]} stroke={C.violet} strokeWidth={4} opacity={thr} /> : null}
        {S.on('bisect') ? <g opacity={S.lin('bisect', 8)}><line x1={mid[0] - 12} y1={mid[1] - 12} x2={mid[0] + 12} y2={mid[1] + 12} stroke={C.text} strokeWidth={4} /><circle cx={mid[0]} cy={mid[1]} r={7} fill={C.text} /></g> : null}
        {RX.map((x, i) => <Mark key={i} x={x} r={RR[i]} pl={PL} />)}
        <SVR x={[2, 2]} pl={PL} p={S.sp('sv', 4)} /><SVR x={[4, 4]} pl={PL} p={S.sp('sv', 10)} />
      </Svg>
      {t > 0.98 ? <Txt x={m([3, 3])[0] - 210} y={m([3, 3])[1] - 90} s={28} mono c={C.violet} o={S.lin('thread', 10, 72) * (1 - S.lin('bisect', 10))}>2√2 ≈ 2.83</Txt> : null}
      <Lbl at="band" d={20} x={1000} y={300} s={30}>convex hull: a rubber band round a class</Lbl>
      <Lbl at="thread" d={60} x={1000} y={360} s={30}>{hi('closest points', C.violet)}: (2, 2) and (4, 4), 2√2 ≈ 2.83 apart</Lbl>
      <Lbl at="bisect" d={10} x={1000} y={420} s={30}>boundary: perpendicular bisector, through (3, 3)</Lbl>
      <Lbl at="sv" d={8} x={1000} y={480} s={30}>support vectors: on the two margins</Lbl>
      <F at="solve" d={10} x={1000} y={570} s={32} c={C.teal}>g(2, 2) = +1</F>
      <F at="solve" d={30} x={1000} y={622} s={32} c={C.amber}>g(4, 4) = −1</F>
      <F at="solve" d={150} x={1000} y={700} s={34} c={C.gold}>w = (−1/2, −1/2)   w₀ = 3</F>
      <Lbl at="band" d={30} x={1000} y={940} s={24} c={C.dim}>a hand method for separable classes</Lbl>
      <Illus x={1700} y={960} o={S.lin('band', 14)} />
    </>
  );
};

// ---------------------------------------------------------------- S0302 Pause: find the support vectors
const PL2: Pl = {cx: 170, cy: 965, k: 72};
const HQP = hull(QPOS), HQN = hull(QNEG);
export const S0302: React.FC = () => {
  const S = useS();
  const m = toS(PL2);
  const qo = 1 - 0.75 * S.lin('a1', 12) - 0.25 * S.lin('a3', 12);
  const c = m(QH.c), e = m(QH.e);
  return (
    <>
      <H at="q" color={C.amber}>Pause: find the support vectors</H>
      <Svg>
        <Grid pl={PL2} lo={0} hi={9} />
        <g opacity={S.lin('a1', 14)}>
          <path d={hullPath(HQP, PL2)} fill={rgba(C.teal, 0.08)} stroke={C.teal} strokeWidth={4} strokeLinejoin="round" />
          <path d={hullPath(HQN, PL2)} fill={rgba(C.amber, 0.08)} stroke={C.amber} strokeWidth={4} strokeLinejoin="round" />
        </g>
        <Road pl={PL2} w={QH.w} b={QH.b} box={[0, 0, 9, 9]} p={S.ease('a3', 26)} from={[4.5, 4.5]} />
        {S.on('a1') ? (
          <g opacity={S.lin('a1', 10, 20)}>
            <line x1={c[0]} y1={c[1]} x2={e[0]} y2={e[1]} stroke={C.violet} strokeWidth={4} />
            <line x1={c[0] - 11} y1={c[1] - 11} x2={c[0] + 11} y2={c[1] + 11} stroke={C.violet} strokeWidth={5} />
            <line x1={c[0] - 11} y1={c[1] + 11} x2={c[0] + 11} y2={c[1] - 11} stroke={C.violet} strokeWidth={5} />
            <circle cx={e[0]} cy={e[1]} r={9} fill={C.violet} />
          </g>
        ) : null}
        {QX.map((x, i) => <Mark key={i} x={x} r={QR[i]} pl={PL2} />)}
        {[0, 1, 3].map((i, k) => <SVR key={i} x={QX[i]} pl={PL2} p={S.sp('a2', 4 + k * 8)} />)}
      </Svg>
      <Txt x={c[0] - 112} y={c[1] + 12} s={24} mono c={C.violet} o={S.lin('a1', 10, 30)}>(3, 3)</Txt>
      {QX.map((x, i) => { const q = m(x); return <Txt key={i} x={q[0] + 18} y={q[1] - 42} s={21} mono c={C.dim} o={S.lin('q', 10, 20) * (1 - S.lin('a1', 10))}>{`(${x[0]}, ${x[1]})`}</Txt>; })}
      {/* coordinate table */}
      <div style={{position: 'absolute', left: 940, top: 290, fontFamily: MONO, fontSize: 26, color: C.text, opacity: S.lin('q', 12, 10)}}>
        <div style={{color: C.text, display: 'grid', gridTemplateColumns: '60px 150px 80px 120px', rowGap: 4}}>
          {['i', 'xᵢ', 'rᵢ', S.on('a4') ? 'αᵢ' : ''].map((h, k) => <div key={k} style={{color: k === 3 ? C.violet : C.dim}}>{h}</div>)}
          {QX.map((x, i) => (
            <React.Fragment key={i}>
              <div style={{color: C.dim}}>{i + 1}</div>
              <div>{`(${x[0]}, ${x[1]})`}</div>
              <div style={{color: QR[i] > 0 ? C.teal : C.amber}}>{QR[i] > 0 ? '+1' : '−1'}</div>
              <div style={{color: C.violet, opacity: S.lin('a4', 10, 10 + i * 4)}}>{QA[i] === 0 ? '0' : QA[i] < 0.1 ? '1/18' : '1/9'}</div>
            </React.Fragment>
          ))}
        </div>
      </div>
      <div style={{position: 'absolute', left: 940, top: 600, width: 860, opacity: S.lin('q', 12, 30) * qo, color: C.text, fontFamily: FONT, fontSize: 28, lineHeight: 1.35}}>
        <div>1. Which hull points are closest?</div>
        <div>2. Which examples are support vectors?</div>
        <div>3. w and w₀, with ±1 on the support vectors?</div>
        <div>4. w as a combination of the support vectors?</div>
      </div>
      <F at="a3" d={20} x={940} y={790} s={30} c={C.gold}>w = (−1/3, −1/3)   w₀ = 3</F>
      <F at="a3" d={160} x={940} y={838} s={26}>g(1, 5) = −2 + 3 = 1  ·  g(6, 6) = −4 + 3 = −1</F>
      <F at="a4" d={10} x={940} y={900} s={26} c={C.text}>w = (1/18)(1, 5) + (1/18)(5, 1) − (1/9)(6, 6)</F>
      <Lbl at="a4" d={80} x={940} y={946} s={26} c={C.violet}>Σ αᵢrᵢ = 1/18 + 1/18 − 1/9 = 0 ✓</Lbl>
      <Lbl at="a3" d={260} x={1440} y={796} s={26} c={C.dim}>margin 3√2 ≈ 4.24</Lbl>
      <Ring x={RING.x} y={RING.y} />
    </>
  );
};

void [T, mono, Sq, Tri, Trace, BOX, FONT];
