// Chapters 6 and 7: Why threads can't; What async and await add (S0601, S0701-S0703).
import React from 'react';
import {linearProgressiveBlur} from '@remotion/effects/linear-progressive-blur';
import {evolve} from '@remotion/effects/evolve';
import {C, FONT, MONO, H, rgba, useS, Svg} from '../kit';
import {Fx, Lab, Def, Pool, BenchTop, Illus, Badge, rust, lerp, clamp01, MATH, SERIF} from '../bench';
import {CODE, monoStack} from '../palette';
import {V, THREADED, THREADED_BLUR, MATCH, AWAITS} from '../values';

// ================================================================ S0601 What a thread hides: a listing out of focus
const LS = {x: 90, y: 330, w: 930, h: 470};
export const S0601: React.FC = () => {
  const S = useS();
  const scroll = S.ease('list', 40);
  const blur = S.ease('blur', 40);
  const decl = S.lin('decl', 12);
  const {pA, pB, piR} = V.example;
  return (
    <>
      <H at={0}>What a thread hides</H>
      {/* compile time -> run time */}
      <Svg>
        <line x1={LS.x + 20} x2={LS.x + LS.w - 30} y1={280} y2={280} stroke={C.muted} strokeWidth={3} />
        <polygon points={`${LS.x + LS.w - 20},280 ${LS.x + LS.w - 40},270 ${LS.x + LS.w - 40},290`} fill={C.muted} />
      </Svg>
      <Lab x={LS.x + 20} y={234} s={24} c={C.ink}>compile time</Lab>
      <Lab x={LS.x + LS.w - 30} y={234} s={24} c={C.ink} right w={300}>run time</Lab>
      <Fx x={LS.x} y={LS.y} w={LS.w} h={LS.h} effects={blur > 0 ? [linearProgressiveBlur({start: [0.3, 0.5], end: [1, 0.5], startBlur: 0, endBlur: 24 * blur})] : []}>
        <div style={{position: 'absolute', inset: 0, background: C.panel, border: `2px solid ${C.line}`, borderRadius: 14}} />
        <div style={{position: 'absolute', left: 22, top: 18 + (1 - scroll) * 300, opacity: Math.min(1, scroll * 3), fontFamily: monoStack(MONO), fontSize: 23, lineHeight: 1.6, whiteSpace: 'pre'}}>
          {THREADED.map((l, i) => <div key={i} style={{minHeight: 36.8, background: THREADED_BLUR.includes(i) ? rgba(CODE.kw, 0.06) : undefined}}>{rust(l)}</div>)}
        </div>
        {/* the thread-to-mutex wiring, drawn faintly: it blurs out with the run-time lines */}
        <svg width={LS.w} height={LS.h} style={{position: 'absolute', left: 0, top: 0, opacity: 0.45 * scroll}}>
          <path d={`M 690 ${18 + 3.5 * 36.8} C 880 ${18 + 2 * 36.8}, 880 ${18 + 0.6 * 36.8}, 760 ${18 + 0.5 * 36.8}`} fill="none" stroke={CODE.fn} strokeWidth={2} strokeDasharray="5 5" />
          <path d={`M 420 ${18 + 7.5 * 36.8} C 900 ${18 + 7 * 36.8}, 920 ${18 + 1 * 36.8}, 860 ${18 + 0.5 * 36.8}`} fill="none" stroke={CODE.fn} strokeWidth={2} strokeDasharray="5 5" />
        </svg>
      </Fx>
      <Illus x={LS.x + LS.w - 190} y={LS.y + LS.h + 16} at="list" />
      <div style={{position: 'absolute', left: LS.x, top: LS.y + LS.h + 70, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.ink, lineHeight: 1.4}}>
        <div style={{opacity: S.lin('blur', 12, 20)}}>threads: dependencies unknown at compile time</div>
        <div style={{opacity: S.lin('blur', 12, 60), color: C.muted}}>→ no ceilings, no LIFO guarantee</div>
      </div>
      {/* the declaration, perfectly sharp */}
      <div style={{position: 'absolute', left: 1120, top: 360, width: 700, opacity: decl, boxSizing: 'border-box', padding: '26px 32px', background: C.panel, border: `2px solid ${rgba(C.brass, 0.7)}`, borderRadius: 14, fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.ink, lineHeight: 1.6}}>
        <div style={{fontSize: 21, fontWeight: 800, letterSpacing: 2, color: C.brass}}>RTIC: DECLARED UP FRONT</div>
        <div>tasks: A ({pA}), B ({pB})</div>
        <div>resources: R used by A, B</div>
        <div style={{fontFamily: MATH, color: C.brass, opacity: S.lin('decl', 14, 30)}}><i>π</i>(R) = {piR}</div>
      </div>
    </>
  );
};

// ================================================================ S0701 Pausing without a heap: a flower press
const CARD = ['let mut count = 0;', 'let buf = [0u8; 16];', 'let next = read();', 'send(buf).await;', 'count += next;'];
const LEAVES = ['count', 'buf', 'next'];
const Leaf: React.FC<{x: number; y: number; t: string; flat?: number; rot?: number}> = ({x, y, t, flat = 0, rot = 0}) => (
  <g transform={`translate(${x}, ${y}) rotate(${rot}) scale(1, ${1 - 0.55 * flat})`}>
    <path d="M -70 0 Q -20 -44 70 0 Q -20 44 -70 0 Z" fill={rgba(C.green, 0.75)} stroke="#cdeec2" strokeWidth={2} />
    <line x1={-64} y1={0} x2={64} y2={0} stroke="#cdeec2" strokeWidth={1.5} />
    <text x={0} y={-6} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill="#0d1117">{t}</text>
  </g>
);
const PRESS = {x: 800, y: 380, w: 300, h: 260};
export const S0701: React.FC = () => {
  const S = useS();
  const read = S.ease('card', 50);
  const press = S.ease('press', 26);
  const screw = S.ease('press', 30, 22);
  const heap = S.lin('heap', 14) * (1 - S.lin('static', 14));
  const slot = S.ease('static', 30, 10);
  const px = lerp(PRESS.x, 1420, slot), py = lerp(PRESS.y, 360, slot);
  const wob = Math.sin(S.f / 5) * 4 * heap;
  return (
    <>
      <Pool x={900} y={560} r={620} />
      <BenchTop y={866} />
      <H at={0}>Pausing without a heap</H>
      {/* the task's code, in a narrow card */}
      <div style={{position: 'absolute', left: 110, top: 280, width: 480, boxSizing: 'border-box', padding: '16px 20px', background: C.panel, border: `2px solid ${C.line}`, borderRadius: 14, fontFamily: monoStack(MONO), fontSize: 25, lineHeight: 1.7, whiteSpace: 'pre', opacity: S.lin('card', 12)}}>
        <div style={{fontFamily: FONT, fontSize: 18, fontWeight: 800, letterSpacing: 2, color: C.dim}}>ASYNC TASK</div>
        {CARD.map((l, i) => <div key={i} style={{background: i === 3 && S.on('press') ? rgba(C.amber, 0.18) : i < Math.floor(read * 3.99) && !S.on('press') ? rgba('#ffffff', 0.04) : undefined, borderLeft: i === 3 ? `4px solid ${C.amber}` : '4px solid transparent', paddingLeft: 8}}>{rust(l)}</div>)}
      </div>
      <Lab x={120} y={570} s={26} c={C.amber} o={S.lin('press', 12)}>await: pause here</Lab>
      <Svg>
        {/* the rack, with its one fixed slot */}
        <g opacity={S.lin('static', 12)}>
          <rect x={1380} y={300} width={380} height={400} rx={10} fill="#5a3a22" stroke="#8a5a34" strokeWidth={4} />
          <rect x={1400} y={340} width={340} height={300} fill="#2a1a0c" />
          <text x={1570} y={680} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={26} fill={C.brass}>fixed when compiled</text>
        </g>
        {/* the ghost press, growing on a heap of loose cards */}
        {heap > 0 ? <g opacity={0.55 * heap} transform={`translate(${1250 + wob}, 520) rotate(${wob})`}>
          {[0, 1, 2, 3, 4].map(k => <rect key={k} x={-140 + k * 22} y={160 - k * 18} width={220} height={40} rx={4} fill="#c9c2b0" transform={`rotate(${(k % 2 ? 1 : -1) * 6 * k})`} />)}
          <rect x={-150} y={-120 - 60 * S.lin('heap', 60)} width={300} height={260 + 60 * S.lin('heap', 60)} rx={8} fill="none" stroke="#c9c2b0" strokeWidth={4} strokeDasharray="10 8" />
        </g> : null}
        {/* the press */}
        <g transform={`translate(${px}, ${py}) scale(${lerp(1, 1.04, slot)})`} opacity={S.lin('card', 12, 20)}>
          <rect x={0} y={PRESS.h - 40} width={PRESS.w} height={40} rx={6} fill="#8a5a34" stroke="#c08048" strokeWidth={3} />
          <rect x={0} y={lerp(30, PRESS.h - 90, screw)} width={PRESS.w} height={40} rx={6} fill="#8a5a34" stroke="#c08048" strokeWidth={3} />
          <rect x={PRESS.w / 2 - 8} y={-40} width={16} height={lerp(70, PRESS.h - 110, screw) + 40} fill="#9aa3ad" />
          <rect x={PRESS.w / 2 - 70} y={-52} width={140} height={16} rx={6} fill="#9aa3ad" transform={`rotate(${screw * 180} ${PRESS.w / 2} -44)`} />
          {press > 0.6 ? <rect x={10} y={PRESS.h - 52} width={PRESS.w - 20} height={14} fill="#efe6cf" /> : null}
        </g>
        {LEAVES.map((t, i) => {
          const x0 = 690 + (i % 2) * 70, y0 = 300 + i * 120;
          const x = lerp(x0, PRESS.x + 60 + i * 90, press), y = lerp(y0, PRESS.y + PRESS.h - 60 - screw * 8, press);
          return <Leaf key={t} x={x + (px - PRESS.x)} y={y + (py - PRESS.y)} t={t} flat={screw} rot={lerp(-15 + i * 12, 0, press)} />;
        })}
      </Svg>
      {heap > 0 ? <Lab x={1110} y={330} s={34} c={C.red} o={heap}>out of memory?</Lab> : null}
      <div style={{position: 'absolute', left: 110, top: 640, fontFamily: FONT, fontSize: 27, fontWeight: 600, color: C.ink, lineHeight: 1.45}}>
        <div style={{opacity: S.lin('press', 12, 40)}}>saved: the locals that span the await</div>
        <div style={{opacity: S.lin('heap', 12, 20), color: C.muted}}>dynamic allocation: slow, can run out</div>
        <div style={{opacity: S.lin('static', 12, 20), color: C.brass}}>static allocation</div>
      </div>
      <Illus x={110} y={232} at="card" />
      <Def at="card" d={30} out="press" term="async / await" y={226} x={640}>a task that can pause at an await and resume later</Def>
    </>
  );
};

// ================================================================ S0702 Running to completion, in pieces: evolve
const BAR = {x: 180, y: 430, w: 1560, h: 90};
export const S0702: React.FC = () => {
  const S = useS();
  const n = V.async_example.sections;
  const steps = ['s1', 's2', 's3', 's4'];
  let prog = 0;
  steps.forEach((k, i) => { prog = lerp(prog, (i + 1) / n, S.ease(k, 18)); });
  const sw = BAR.w / n;
  const lock = S.ease('lock', 20);
  const cut = S.lin('lock', 10, 26);
  const note = S.sp('lock', 40);
  const L0 = BAR.x + sw * 1.28, L1 = BAR.x + sw * 1.86, cutX = BAR.x + sw * 1.57;
  return (
    <>
      <H at={0}>Running to completion, in pieces</H>
      {/* the bar's outline and its three await marks, before evolve reveals each section */}
      <div style={{position: 'absolute', left: BAR.x, top: BAR.y, width: BAR.w, height: BAR.h, border: `2px dashed ${rgba(C.teal, 0.5)}`, borderRadius: 12, boxSizing: 'border-box', opacity: S.lin('bar', 12)}} />
      {Array.from({length: n - 1}, (_, i) => <div key={'m' + i} style={{position: 'absolute', left: BAR.x + sw * (i + 1) - 2, top: BAR.y - 10, width: 4, height: BAR.h + 20, background: rgba(C.amber, 0.6), opacity: S.lin('bar', 12)}} />)}
      <Fx x={BAR.x - 20} y={BAR.y - 70} w={BAR.w + 40} h={BAR.h + 190} effects={[evolve({progress: clamp01(prog * 1.01), direction: 'left', feather: 0.05})]}>
        <div style={{position: 'absolute', left: 20, top: 70, width: BAR.w, height: BAR.h, background: C.teal, borderRadius: 12}} />
        {Array.from({length: n - 1}, (_, i) => <div key={i} style={{position: 'absolute', left: 20 + sw * (i + 1) - 4, top: 60, width: 8, height: BAR.h + 20, background: C.bg}} />)}
        {Array.from({length: n - 1}, (_, i) => <div key={'a' + i} style={{position: 'absolute', left: 20 + sw * (i + 1) - 60, top: 18, width: 120, textAlign: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.amber}}>.await</div>)}
        {Array.from({length: n}, (_, i) => <div key={'s' + i} style={{position: 'absolute', left: 20 + sw * i, top: 70, width: sw, height: BAR.h, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 800, color: '#0d1117'}}>section {i + 1}</div>)}
        {Array.from({length: n}, (_, i) => <div key={'e' + i} style={{position: 'absolute', left: 20 + sw * (i + 1) - 200, top: 70 + BAR.h + 14, width: 190, textAlign: 'right', fontFamily: SERIF, fontStyle: 'italic', fontSize: 22, fontWeight: 700, color: C.brass}}>runs to completion ▮</div>)}
      </Fx>
      <Illus x={BAR.x} y={BAR.y - 150} />
      <Lab x={BAR.x + 210} y={BAR.y - 146} s={26} c={C.muted} wt={600}>one task, {V.async_example.awaits} awaits = {n} sections</Lab>
      {/* the lock bracket: R's badge, and an await trying to cut inside it */}
      {lock > 0 ? <Svg>
        <path d={`M ${L0} ${BAR.y - 26} l -14 0 l 0 ${BAR.h + 52} l 14 0 M ${L1} ${BAR.y - 26} l 14 0 l 0 ${BAR.h + 52} l -14 0`} fill="none" stroke={C.slate} strokeWidth={6} opacity={lock}
          transform={`translate(0, 0)`} />
        <line x1={lerp(L0 - 30, L0, lock)} x2={lerp(L1 + 30, L1, lock)} y1={BAR.y - 26} y2={BAR.y - 26} stroke={C.slate} strokeWidth={6} opacity={lock} />
        <g opacity={lock}><Badge x={(L0 + L1) / 2} y={BAR.y - 70} name="R" s={0.8} /></g>
        {cut > 0 ? <rect x={cutX - 4} y={BAR.y - 10} width={8} height={(BAR.h + 20) * cut} fill={C.red} /> : null}
        {cut > 0 ? <circle cx={cutX} cy={BAR.y + BAR.h / 2} r={34 * cut} fill={rgba(C.red, 0.25)} /> : null}
      </Svg> : null}
      {S.on('lock', 40) ? <div style={{position: 'absolute', left: BAR.x + sw * 1.1, top: BAR.y + BAR.h + 90 + (1 - note) * 40, opacity: Math.min(1, note * 2), fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.red, background: C.panel, border: `2px solid ${C.red}`, borderRadius: 10, padding: '10px 18px', whiteSpace: 'nowrap'}}>
        error: await inside a lock: rejected at compile time</div> : null}
    </>
  );
};

// ================================================================ S0703 Each await is a state: a match that straightens out
const CODEX = 140, CODEY = 300, LH = 52;
export const S0703: React.FC = () => {
  const S = useS();
  const st = S.ease('straight', 34);
  const either = S.lin('either', 14), all = S.lin('all', 14), timer = S.lin('timer', 14);
  const arms = [1, 2, 3];
  const colX = 1000, colY = 360;
  return (
    <>
      <H at={0}>Each await is a state</H>
      <div style={{position: 'absolute', left: CODEX - 20, top: CODEY - 50, width: 760, height: 380, background: C.panel, border: `2px solid ${C.line}`, borderRadius: 14, opacity: S.lin('match', 12) * (1 - st)}} />
      <Lab x={CODEX} y={CODEY - 38} s={18} c={C.dim} o={S.lin('match', 12) * (1 - st)}>BY HAND: A STATE VARIABLE</Lab>
      {MATCH.map((l, i) => {
        const isArm = arms.includes(i);
        const fade = isArm ? 1 : 1 - st;
        return <div key={i} style={{position: 'absolute', left: CODEX, top: CODEY + i * LH, fontFamily: monoStack(MONO), fontSize: 28, whiteSpace: 'pre', opacity: S.lin('match', 12) * (isArm ? 1 - st : fade)}}>{rust(l)}</div>;
      })}
      {/* the looping arrows from each arm back to the top */}
      <Svg>
        {arms.map(i => {
          const r = 1 - st;
          if (r <= 0.02 || !S.on('match')) return null;
          const y = CODEY + i * LH + 22;
          return <path key={i} d={`M ${CODEX + 600} ${y} C ${CODEX + 600 + 80 * r} ${y}, ${CODEX + 600 + 80 * r} ${CODEY + 18}, ${CODEX + 330} ${CODEY + 18}`} fill="none" stroke={rgba(C.muted, 0.8 * r)} strokeWidth={2.5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - S.lin('match', 30, 20) * r} />;
        })}
      </Svg>
      {/* the same steps, written with awaits: the arm bodies slide into a straight column */}
      {AWAITS.map((l, i) => {
        if (!S.on('straight')) return null;
        const y = lerp(CODEY + (i + 1) * LH, colY + i * 90, st);
        const x = lerp(CODEX + 130, colX, st);
        return <div key={i} style={{position: 'absolute', left: x, top: y, fontFamily: monoStack(MONO), fontSize: 34, whiteSpace: 'pre', opacity: st}}>
          {rust(l)}<span style={{marginLeft: 26, fontFamily: FONT, fontSize: 22, color: C.dim}}>state {V.async_example.states[i]}</span></div>;
      })}
      {/* the brass fork: either of two, then all */}
      <Svg>
        {either > 0 ? <g opacity={either * (1 - all * 0.6)}>
          <path d={`M ${colX - 30} ${colY + 22} L ${colX - 70} ${colY + 22} L ${colX - 70} ${colY + 112} L ${colX - 30} ${colY + 112} M ${colX - 70} ${colY + 67} L ${colX - 120} ${colY + 67}`} fill="none" stroke={C.brass} strokeWidth={4} />
        </g> : null}
        {all > 0 ? <g opacity={all}>
          <path d={`M ${colX - 30} ${colY + 22} L ${colX - 150} ${colY + 22} L ${colX - 150} ${colY + 202} L ${colX - 30} ${colY + 202} M ${colX - 150} ${colY + 112} L ${colX - 200} ${colY + 112}`} fill="none" stroke={C.brass} strokeWidth={4} strokeDasharray="10 6" />
        </g> : null}
      </Svg>
      <Lab x={colX - 230} y={colY + 48} s={26} c={C.brass} o={either * (1 - all * 0.6)} right w={100}>either</Lab>
      <Lab x={colX - 330} y={colY + 93} s={26} c={C.brass} o={all} right w={120}>all · any</Lab>
      <Lab x={colX - 66} y={colY + 118} s={20} c={C.amber} o={timer}>timer</Lab>
      <Lab x={colX} y={colY + 300} s={30} c={C.ink} o={timer} wt={600}>either / all / any → timeouts</Lab>
      <Lab x={colX} y={colY - 70} s={18} c={C.dim} o={st}>WITH ASYNC: EACH AWAIT IS A STATE</Lab>
      <Illus x={CODEX - 20} y={CODEY + 350} at="match" />
      <Def at="either" d={10} term="future" y={880}>a value that will be ready later; awaiting it pauses until it is</Def>
    </>
  );
};
void Pool; void BenchTop;
