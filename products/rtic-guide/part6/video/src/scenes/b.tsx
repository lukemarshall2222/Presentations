// Chapter 2: Source masking, step by step (S0201, S0202, S0203, S0204).
import React from 'react';
import {C, FONT, MONO, In, H, rgba, useS, Ring, interpolate, CL} from '../kit';
import {P, PRIO, Illus, Lab, Src, Type, TaskChip, Badge, MaskTimeline, mtx, lerp, clamp01} from '../terminal';
import type {Lane, Seg} from '../terminal';
import {V, tOf, outcome, fmtInt} from '../values';

const PR = V.figure.priorities, CEIL = V.figure.ceiling_R;
const LM = V.figure.masking;
const T = {
  b0: tOf(LM, 'B starts'), t1: tOf(LM, 'B locks R'), t2: tOf(LM, 'A pending'), t3: tOf(LM, 'A starts'),
  t4: tOf(LM, 'A completes'), t5: tOf(LM, 'B completes'),
};
const LANES: Lane[] = [
  {k: 'A', name: 'A', prio: PR.A, c: P.A},
  {k: 'B', name: 'B', prio: PR.B, c: P.B},
  {k: 'idle', name: 'idle', prio: PR.idle, c: P.idle},
];
const SEGS: Seg[] = [
  {lane: 'idle', a: -0.6, b: T.b0, kind: 'run'},
  {lane: 'B', a: T.b0, b: T.t3, kind: 'run'},
  {lane: 'A', a: T.t2, b: T.t3, kind: 'wait'},
  {lane: 'A', a: T.t3, b: T.t4, kind: 'run'},
  {lane: 'B', a: T.t3, b: T.t4, kind: 'pre'},
  {lane: 'B', a: T.t4, b: T.t5, kind: 'run'},
  {lane: 'idle', a: T.t5, b: 5.6, kind: 'run'},
];

/** A gate seen from the concourse with a jet-bridge door that slides along a rail. shut: 0 open .. 1 shut. */
const JetGate: React.FC<{t: string; p: number; c: string; shut: number; strip?: number; label?: string}> = ({t, p, c, shut, strip = 0, label}) => (
  <div style={{position: 'relative', width: 340, height: 300}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 340, height: 60, borderRadius: '12px 12px 0 0', background: '#1f2a36', border: `3px solid ${c}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 18px', boxSizing: 'border-box'}}>
      <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 900, color: c}}>GATE {t}</span>
      <span style={{fontFamily: MONO, fontSize: 22, fontWeight: 800, color: '#0d1117', background: PRIO[p], borderRadius: 8, padding: '1px 9px'}}>{p}</span>
    </div>
    <div style={{position: 'absolute', left: 0, top: 60, width: 340, height: 240, background: '#0e1620', border: `3px solid ${rgba(c, 0.6)}`, borderTop: 'none', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 340, height: 240, background: `linear-gradient(180deg, ${rgba(P.glass, 0.2)}, transparent)`}} />
      <div style={{position: 'absolute', left: 30, top: 16, right: 30, height: 6, background: '#4a5663', borderRadius: 3}} />
      <div style={{position: 'absolute', left: 30 + (1 - shut) * 280, top: 22, width: 280, height: 218, background: 'linear-gradient(90deg, #3d4a58, #2c3743)', borderLeft: '4px solid #6b7886'}}>
        {[0.3, 0.6].map(f => <div key={f} style={{position: 'absolute', left: 0, right: 0, top: 218 * f, height: 3, background: 'rgba(0,0,0,0.25)'}} />)}
        {strip > 0 ? <div style={{position: 'absolute', left: -4, right: 0, top: 92, height: 40, background: P.amber, opacity: strip, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 24, letterSpacing: 3, color: '#2a1c04'}}>DISABLED</div> : null}
      </div>
    </div>
    {label ? <div style={{position: 'absolute', left: 0, top: 306, width: 340, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>{label}</div> : null}
  </div>
);

// ================================================================ S0201 A lock in four moments
const TLX = 110, TLY = 640, TLW = 1700;
export const S0201: React.FC = () => {
  const S = useS();
  const ease = (k: string, d = 0, dur = 22) => S.ease(k, dur, d);
  let cursor = lerp(-0.6, T.t1, ease('setup', 40, 60));
  if (S.on('t2')) cursor = lerp(T.t1, T.t2, ease('t2', 0, 20));
  if (S.on('t3')) cursor = lerp(T.t2, T.t3, ease('t3', 0, 20));
  if (S.on('t4')) cursor = lerp(T.t3, T.t4, ease('t4', 0, 20)) + (5.6 - T.t4) * ease('t4', 40, 40);
  const lit = [1, 2, 3, 4].filter(k => S.on(`t${k}`));
  const shut = S.ease('t1', 18, 20) * (1 - S.ease('t3', 18, 14));
  const chipIn = S.sp('t2', 30);
  const walk = S.ease('t3', 30, 30);
  const evs: [string, string][] = [['t1', 'B locks R'], ['t2', 'A pending'], ['t3', 'B unlocks R'], ['t4', 'A completes']];
  const cur = [...evs].reverse().find(([k]) => S.on(k));
  const curText = cur ? LM.filter(e => e.t === T[cur[0] as 't1']).map(e => e.e) : [];
  // badge R: on B's lane from t1, moves to A's lane at t3
  const bx = (t: number) => TLX + mtx(TLW, t);
  const toA = S.ease('t3', 24, 26);
  const badgeX = lerp(bx(T.t1), bx(T.t3), toA), badgeY = lerp(TLY + 74 + 37 - 66, TLY + 37 - 66, toA);
  return (
    <>
      <H at={0} color={P.rv}>A lock in four moments</H>
      <In at="setup" x={130} y={250} from="up"><JetGate t="A" p={PR.A} c={P.A} shut={shut} strip={shut} /></In>
      <In at="setup" d={8} x={520} y={250} from="up"><JetGate t="B" p={PR.B} c={P.B} shut={0} label="B running" /></In>
      {S.on('t2', 30) ? <div style={{position: 'absolute', left: lerp(lerp(30, 160, chipIn), 300, walk), top: 470 - walk * 30, opacity: 1 - clamp01((walk - 0.7) / 0.3)}}>
        <TaskChip t="A" p={PR.A} s={1.1} />
        {!S.on('t3') ? <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: P.A, textAlign: 'center', marginTop: 4}}>pending</div> : null}
      </div> : null}
      <In at="setup" d={20} x={960} y={256} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 18, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>
          <Badge ceil={CEIL} /><span>R used by <b style={{color: P.A}}>A</b> and <b style={{color: P.B}}>B</b></span>
        </div>
        <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 800, color: C.text, marginTop: 14}}>π(R) = {CEIL}</div>
        <div style={{fontFamily: FONT, fontSize: 22, color: C.dim, marginTop: 4}}>R's ceiling: the highest priority of any task that uses R</div>
      </In>
      {cur ? <div style={{position: 'absolute', left: 960, top: 470, width: 850, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, lineHeight: 1.4}}>
        <span style={{fontFamily: MONO, color: C.gold, marginRight: 16}}>{cur[0]}</span>
        {curText.map((t, i) => <div key={i} style={{display: 'inline'}}>{i ? ' · ' : ''}{t}</div>)}
        {cur[0] === 't1' || cur[0] === 't2' ? <div style={{fontSize: 24, color: P.amber, marginTop: 4}}>A disabled in the NVIC</div> : null}
      </div> : null}
      <In at="setup" x={TLX} y={TLY} from="fade">
        <MaskTimeline x={0} y={0} w={TLW} laneH={74} lanes={LANES} segs={SEGS} cursor={cursor} lit={lit} band={{lane: 'A', a: T.t1, b: T.t3, label: 'A disabled'}} />
      </In>
      {S.on('t1', 10) ? <div style={{position: 'absolute', left: badgeX - 26, top: badgeY, opacity: S.lin('t1', 10, 10)}}><Badge s={0.8} /></div> : null}
      <Src at="setup" d={20}>Source masking, moments t1 to t4</Src>
    </>
  );
};

// ================================================================ S0202 A task above the ceiling (pause)
const L4: Lane[] = [{k: 'C', name: 'C', prio: V.pause1.C, c: P.C}, ...LANES];
const LC = V.pause1.masking;
const CS = tOf(LC, 'C starts'), CRUN = 0.45; // C completes in the same moment; drawn as a short run
const SEGS4: Seg[] = [
  {lane: 'idle', a: -0.6, b: T.b0, kind: 'run'},
  {lane: 'B', a: T.b0, b: CS, kind: 'run'},
  {lane: 'C', a: CS, b: CS + CRUN, kind: 'run'},
  {lane: 'B', a: CS, b: CS + CRUN, kind: 'pre'},
  {lane: 'B', a: CS + CRUN, b: 5.6, kind: 'run'},
];
export const S0202: React.FC = () => {
  const S = useS();
  const answered = S.on('yes');
  const cursor = !answered ? T.t2 : S.on('run') ? lerp(CS + CRUN, T.t3 - 0.15, S.ease('run', 30)) : lerp(T.t2, CS + CRUN, S.ease('yes', 24, 10));
  const walk = S.ease('yes', 50, 0);
  // floor plan: three gates along the top wall; the belt runs in front of gates 1 and 2 and stops
  const FX = 110, FY = 430, GX = [80, 230, 380];
  const path = [[220, 380], [420, 330], [440, 200], [435, 70]];
  const seg = walk * (path.length - 1), si = Math.min(path.length - 2, Math.floor(seg)), sf = seg - si;
  const cx = lerp(path[si][0], path[si + 1][0], sf), cy = lerp(path[si][1], path[si + 1][1], sf);
  return (
    <>
      <H at={0} color={P.rv}>A task above the ceiling</H>
      <In at="q" x={110} y={232} w={1400} from="up">
        <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, background: rgba(C.panel, 0.95), border: `2px solid ${rgba(C.gold, 0.6)}`, borderRadius: 14, padding: '14px 24px', lineHeight: 1.35}}>
          Task <b style={{color: P.C}}>C</b>, priority {V.pause1.C}, uses no resource. It becomes pending at <b style={{fontFamily: MONO, color: C.gold}}>t2</b>, while B holds the lock. <b>Does C start?</b>
        </div>
      </In>
      <Ring x={1720} y={300} r={62} />
      <In at="q" d={6} x={FX} y={FY} from="fade">
        <svg width={520} height={460}>
          <rect x={10} y={10} width={500} height={440} rx={16} fill="#121a23" stroke={C.line} strokeWidth={2} />
          <rect x={10} y={10} width={500} height={60} fill="#1b2633" />
          {GX.map((x, i) => <g key={i}>
            <rect x={x} y={40} width={110} height={34} fill="#0b1118" stroke={rgba('#ffffff', 0.2)} />
            <rect x={x + 30} y={6} width={50} height={30} rx={6} fill={PRIO[i + 1]} />
            <text x={x + 55} y={30} textAnchor="middle" fill="#0d1117" fontFamily={MONO} fontWeight={800} fontSize={22}>{i + 1}</text>
          </g>)}
          {/* the retractable-belt stanchion line: posts and belt from gate 1 to gate 2, then it stops */}
          <line x1={70} y1={120} x2={350} y2={120} stroke={P.amber} strokeWidth={7} />
          {[70, 210, 350].map(x => <g key={x}><circle cx={x} cy={120} r={13} fill="#c9ced4" stroke="#6b737c" strokeWidth={3} /><circle cx={x} cy={120} r={5} fill="#6b737c" /></g>)}
          <text x={70} y={160} fill={P.amber} fontFamily={FONT} fontWeight={700} fontSize={20}>held: 2 and below</text>
        </svg>
        <div style={{position: 'absolute', left: cx - 40, top: cy - 25, opacity: 1 - clamp01((walk - 0.85) / 0.15)}}><TaskChip t="C" p={V.pause1.C} s={0.95} /></div>
        {!answered ? <div style={{position: 'absolute', left: 140, top: 410, fontFamily: FONT, fontSize: 22, fontWeight: 800, color: P.C}}>C pending at t2</div> : null}
      </In>
      <In at="q" d={6} x={700} y={460} from="fade">
        <MaskTimeline x={0} y={0} w={1110} lanes={L4} segs={SEGS4} cursor={cursor} lit={[1, 2]} band={{lane: 'A', a: T.t1, b: T.t3, label: 'A disabled'}} laneH={58} />
        {!answered ? <div style={{position: 'absolute', left: mtx(1110, CS) - 30, top: 2}}><div style={{width: 60, height: 22, borderRadius: 11, border: `3px dashed ${P.C}`}} /></div> : null}
        <div style={{position: 'absolute', left: mtx(1110, T.t1) - 26, top: 58 * 2 + 29 - 64}}><Badge s={0.7} /></div>
      </In>
      <Illus x={700} y={410} at="q" d={6} />
      {answered ? <div style={{position: 'absolute', left: 700, top: 800, fontFamily: MONO, fontSize: 34, fontWeight: 800, color: C.text}}>
        <Type at="yes" d={20} cps={36} text={`C: ${V.pause1.C} > π(R) = ${V.pause1.ceiling} → starts at t2`} />
      </div> : null}
    </>
  );
};

// ================================================================ S0203 Same events, either way
type Mk = {t: number; who: string; kind: 'pend' | 'start' | 'done'};
const marks = (log: {t: number; e: string}[], only?: string[]): Mk[] => outcome(log)
  .map(x => ({t: x.t, who: x.e.split(' ')[0], kind: (/pending/.test(x.e) ? 'pend' : /starts/.test(x.e) ? 'start' : 'done') as Mk['kind']}))
  .filter(m => !only || only.includes(m.who));
// A and B from the source's moments; C from the pause; D from the non-sharer run
const ROWS = {
  basepri: [...marks(V.figure.basepri), ...marks(V.pause1.basepri, ['C'])],
  masking: [...marks(V.figure.masking), ...marks(V.pause1.masking, ['C'])],
};
const DROWS = {basepri: marks(V.same_level_nonsharer.basepri, ['D']), masking: marks(V.same_level_nonsharer.masking, ['D'])};
const Marker: React.FC<{m: Mk; x: number; y: number; o: number; dy: number}> = ({m, x, y, o, dy}) => {
  const c = ({A: P.A, B: P.B, C: P.C, D: P.D} as Record<string, string>)[m.who] || P.idle;
  return <g opacity={o} transform={`translate(${x},${y - dy})`}>
    {m.kind === 'pend' ? <circle r={11} fill="none" stroke={c} strokeWidth={4} /> : m.kind === 'start' ? <polygon points="-11,-12 13,0 -11,12" fill={c} /> : <rect x={-10} y={-10} width={20} height={20} fill={c} />}
    <text y={-18} textAnchor="middle" fill={c} fontFamily={FONT} fontWeight={800} fontSize={16}>{m.who}</text>
  </g>;
};
const Monitor: React.FC<{x: number; title: string; ph: number; kind: 'basepri' | 'masking'; dOn: number; dPh: number}> = ({x, title, ph, kind, dOn, dPh}) => {
  const S = useS();
  const locked = ph >= T.t1 && ph < T.t3;
  const gates = [{t: 'B', p: PR.B}, {t: 'A', p: PR.A}, {t: 'C', p: V.pause1.C}];
  return (
    <div style={{position: 'absolute', left: x, top: 250, width: 760, height: 400}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 760, height: 400, borderRadius: 26, background: '#20242a', boxShadow: '0 20px 50px rgba(0,0,0,0.6)'}} />
      <div style={{position: 'absolute', left: 22, top: 22, width: 716, height: 340, borderRadius: 14, background: '#0d1410', overflow: 'hidden'}}>
        <svg width={716} height={340} style={{position: 'absolute'}}>
          <defs>
            <filter id={`grain${kind}`}><feTurbulence type="fractalNoise" baseFrequency={0.9} numOctaves={1} seed={Math.floor(S.f / 3) % 50} /><feColorMatrix values="0 0 0 0 0.6  0 0 0 0 0.7  0 0 0 0 0.6  0 0 0 0.22 0" /></filter>
          </defs>
          <rect width={716} height={340} fill="#1b2620" />
          <polygon points="0,340 716,340 520,200 196,200" fill="#26332b" />
          {gates.map((g, i) => {
            const gx = 120 + i * 200;
            const isA = g.t === 'A';
            const closed = kind === 'masking' && isA && locked;
            return <g key={i}>
              <rect x={gx} y={110} width={110} height={150} fill={closed ? '#141a16' : '#33443a'} stroke="#7d9283" strokeWidth={3} />
              <text x={gx + 55} y={100} textAnchor="middle" fill="#bcd0c0" fontFamily={MONO} fontWeight={800} fontSize={24}>{g.t} {g.p}</text>
              {kind === 'masking' ? <circle cx={gx + 128} cy={150} r={9} fill={closed ? P.amber : '#3d4a43'} /> : null}
            </g>;
          })}
          {kind === 'basepri' ? <g>
            <rect x={200} y={26} width={320} height={46} rx={6} fill="#1a1408" stroke={P.amber} strokeWidth={3} />
            <text x={360} y={58} textAnchor="middle" fill={P.amber} fontFamily={MONO} fontWeight={800} fontSize={22}>GROUPS ABOVE {locked ? CEIL : 0}</text>
          </g> : null}
          {dOn > 0 ? <g opacity={dOn}>
            <rect x={400 - 70 + dPh * 50} y={262 - dPh * 30} width={46} height={40} rx={10} fill={P.D} />
            <text x={423 - 70 + dPh * 50} y={290 - dPh * 30} textAnchor="middle" fill="#0d1117" fontFamily={FONT} fontWeight={900} fontSize={22}>D</text>
          </g> : null}
          <rect width={716} height={340} filter={`url(#grain${kind})`} />
          <text x={20} y={322} fill="#d8e8dc" fontFamily={MONO} fontSize={20} opacity={0.85}>CAM {kind === 'basepri' ? '01' : '02'} · t = {ph.toFixed(1)}</text>
          <circle cx={690} cy={24} r={7} fill="#e5534b" opacity={Math.floor(S.f / 15) % 2 ? 1 : 0.3} />
        </svg>
      </div>
      <div style={{position: 'absolute', left: 0, top: 410, width: 760, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 800, color: kind === 'basepri' ? P.arm : P.rv}}>{title}</div>
    </div>
  );
};
export const S0203: React.FC = () => {
  const S = useS();
  let ph = S.on('same') ? interpolate(S.f, [S.at('same'), S.at('same') + 150], [-0.3, 5.2], CL) : -0.3;
  const dOn = S.lin('d', 12);
  if (S.on('d')) ph = interpolate(S.f, [S.at('d'), S.at('d') + 70], [1.6, T.t3], CL);
  const dPh = S.on('d') ? clamp01((ph - T.t3 + 0.05) / 0.05) * S.ease('d', 20, 74) : 0;
  const SX = 140, SW = 1640, SY = 740;
  const sx = (t: number) => SX + 130 + ((t + 0.3) / 5.6) * (SW - 160);
  const replayF = (t: number) => S.at('same') + ((t + 0.3) / 5.5) * 150;
  const n = S.on('same') ? Math.round(interpolate(S.f, [S.at('same', 40), S.at('same', 140)], [0, V.exhaustive_runs], CL)) : 0;
  return (
    <>
      <H at={0} color={P.rv}>Same events, either way</H>
      <In at="mon" x={0} y={0} from="fade"><Monitor x={140} title="Cortex-M4 · BASEPRI" ph={ph} kind="basepri" dOn={dOn} dPh={dPh} /></In>
      <In at="mon" d={8} x={0} y={0} from="fade"><Monitor x={1020} title="Cortex-M0 · masking" ph={ph} kind="masking" dOn={dOn} dPh={dPh} /></In>
      <In at="same" x={0} y={0} from="fade">
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <rect x={SX} y={SY - 30} width={SW} height={170} rx={14} fill={rgba(C.panel, 0.9)} stroke={C.line} strokeWidth={2} />
          {(['basepri', 'masking'] as const).map((k, r) => <g key={k}>
            <text x={SX + 20} y={SY + 22 + r * 74} fill={k === 'basepri' ? P.arm : P.rv} fontFamily={FONT} fontWeight={800} fontSize={22}>{k === 'basepri' ? 'BASEPRI' : 'masking'}</text>
            <line x1={SX + 130} y1={SY + 16 + r * 74} x2={SX + SW - 20} y2={SY + 16 + r * 74} stroke={rgba('#ffffff', 0.12)} strokeWidth={2} />
            {ROWS[k].map((m, i) => {
              const same = ROWS[k].filter(x => x.t === m.t), j = same.indexOf(m);
              const f0 = replayF(m.t) + j * 5;
              const o = clamp01((S.f - f0) / 8);
              return <Marker key={i} m={m} x={sx(m.t) + (j - (same.length - 1) / 2) * 34} y={SY + 16 + r * 74} o={o} dy={(1 - o) * 30} />;
            })}
            {DROWS[k].map((m, i) => {
              const f0 = S.at('d') + interpolate(m.t, [1.6, T.t3], [0, 70], CL);
              const o = S.on('d') ? clamp01((S.f - f0) / 8) : 0;
              return <Marker key={'d' + i} m={m} x={sx(m.t) + (m.kind === 'pend' ? -80 : 80)} y={SY + 16 + r * 74 + 28} o={o} dy={(1 - o) * 30} />;
            })}
          </g>)}
          {[1, 2, 3, 4].map(k => <text key={k} x={sx(k)} y={SY + 128} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={20}>t{k}</text>)}
        </svg>
      </In>
      {S.on('same', 40) ? <div style={{position: 'absolute', left: 140, top: 900, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text}}>
        <span style={{fontFamily: MONO, color: C.gold}}>{fmtInt(n)}</span> runs, all identical
      </div> : null}
      <In at="rule" x={900} y={900} w={900} from="left">
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim, textAlign: 'right'}}>the rule goes by <span style={{color: C.text}}>priority</span>, not by who shares</div>
      </In>
      <Illus x={1600} y={200} at="d" />
      {S.on('d', 76) ? <div style={{position: 'absolute', left: 1380, top: 204, fontFamily: MONO, fontSize: 22, fontWeight: 800, color: C.gold, opacity: S.lin('d', 8, 76)}}>PAUSED t3</div> : null}
    </>
  );
};

// ================================================================ S0204 Four gates with no door
export const S0204: React.FC = () => {
  const S = useS();
  const sweep = S.ease('sweep', 60, 4);
  const sweepX = lerp(80, 1860, sweep);
  const reopen = S.ease('rest', 24);
  const OG = [{n: 1, x: 120}, {n: 2, x: 330}, {n: 3, x: 540}];
  const BG = V.exceptions.map((e, i) => ({e, x: 820 + i * 260}));
  const reach = S.ease('share', 34, 6);
  const sys = BG[BG.length - 1];
  const tipX = lerp(330, sys.x + 40, reach * 0.86);
  return (
    <>
      <H at={0} color={P.rv}>Four gates with no door</H>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={80} y={640} width={1780} height={16} fill="#26313d" />
        {OG.map(g => {
          const closed = sweepX > g.x + 90 ? 1 - reopen : 0;
          return <g key={g.n}>
            <rect x={g.x} y={320} width={180} height={320} fill="#0e1620" stroke={P.rv} strokeWidth={4} />
            <rect x={g.x + 50} y={276} width={80} height={44} rx={8} fill={PRIO[g.n]} />
            <text x={g.x + 90} y={308} textAnchor="middle" fill="#0d1117" fontFamily={MONO} fontWeight={800} fontSize={28}>{g.n}</text>
            <rect x={g.x + 4} y={324} width={172 * closed} height={312} fill="#3d4a58" />
            <rect x={g.x + 186} y={430} width={22} height={36} rx={4} fill="#d6d9dd" />
            <circle cx={g.x + 197} cy={442} r={7} fill={closed > 0.5 ? P.amber : '#3d4a43'} />
          </g>;
        })}
        {BG.map((b, i) => <g key={b.e} opacity={S.lin('bus', 12, 8 + i * 8)}>
          <rect x={b.x} y={600} width={200} height={40} fill="none" stroke="#e7e2d0" strokeWidth={4} strokeDasharray="18 12" />
          <line x1={b.x} y1={600} x2={b.x} y2={360} stroke="#59636d" strokeWidth={8} />
          <line x1={b.x + 200} y1={600} x2={b.x + 200} y2={360} stroke="#59636d" strokeWidth={8} />
          <rect x={b.x - 10} y={300} width={220} height={60} rx={8} fill="#1f2a36" stroke="#59636d" strokeWidth={3} />
          <text x={b.x + 100} y={341} textAnchor="middle" fill="#e6edf3" fontFamily={MONO} fontWeight={800} fontSize={b.e.length > 7 ? 26 : 28}>{b.e}</text>
          <rect x={b.x + 206} y={430} width={22} height={36} rx={4} fill="none" stroke="#6b737c" strokeWidth={2} strokeDasharray="4 3" />
        </g>)}
        {S.on('sweep', 4) && sweep < 1 ? <line x1={sweepX} y1={280} x2={sweepX} y2={660} stroke={P.amber} strokeWidth={6} strokeDasharray="14 10" /> : null}
        {S.on('share') ? <g>
          <path d={`M300,760 C 500,820 ${tipX - 200},800 ${tipX},700`} fill="none" stroke={P.badge} strokeWidth={5} />
          {reach > 0.95 ? <g opacity={S.lin('share', 10, 40)}>
            <rect x={tipX + 6} y={676} width={10} height={48} fill={C.red} />
            <text x={tipX + 30} y={712} fill={C.red} fontFamily={FONT} fontWeight={800} fontSize={28}>no shared resources</text>
          </g> : null}
        </g> : null}
      </svg>
      {S.on('share') ? <div style={{position: 'absolute', left: 230, top: 720}}><Badge s={1} /></div> : null}
      <In at="bus" d={30} x={820} y={220} w={1000} from="fade">
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim}}>core exceptions: <span style={{color: C.text, fontFamily: MONO}}>{V.exceptions.join(' · ')}</span></div>
      </In>
      <In at="share" d={20} x={120} y={850} w={1700} from="up">
        <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.text}}>
          <span style={{color: P.rv}}>ARMv6-M · ARMv8-M-base</span> (masking): a task bound to one <span style={{color: C.red}}>can't share resources</span>
        </div>
      </In>
      <Src at="bus" d={20}>Target architecture: exception handlers cannot be masked</Src>
    </>
  );
};
