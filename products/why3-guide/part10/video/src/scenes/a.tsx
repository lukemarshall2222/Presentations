// Chapters 0 and 1: when the prover needs a hand; using an equation.
import React from 'react';
import {magnify} from '@remotion/effects/magnify';
import {tint} from '@remotion/effects/tint';
import {C, FONT, MONO, In, T, H, Svg, Arrow, Ring, rgba, useS, interpolate, CL} from '../kit';
import {Fx, Illus, Code, W, GoalChip, TaskCard, Swatch, PaintFan, FAMS, FAM, COPPER, CMD, Lb, Note, Term, Cmd, ChipAt, Ex, Zoom, pw, cw, lerp, clamp01, useBump, useType, mix} from './_shared';
import {DIAL_Y, DIAL_OK} from '../model';

// ================================================================ S0001 One step short: a log split down the grain
const LOG = {cx: 960, cy: 585, r: 320};
const Grain: React.FC = () => (
  <>
    <circle cx={LOG.cx} cy={LOG.cy} r={LOG.r} fill="#c4955a" stroke="#4a2f17" strokeWidth={26} />
    {[290, 250, 205, 165, 120, 80, 42].map((r, i) => <circle key={r} cx={LOG.cx + (i % 2 ? 6 : -4)} cy={LOG.cy + (i % 3) * 3} r={r} fill="none" stroke="#9c6f3c" strokeWidth={i % 2 ? 3 : 5} opacity={0.75} />)}
    <circle cx={LOG.cx + 4} cy={LOG.cy + 2} r={12} fill="#8a5d2e" />
  </>
);
export const OPEN_CARD = {hyps: ['h1 : 0 <= n', 'h2 : n < 10'], goal: ['G : 0 <= n * n < 100']};
export const S0001: React.FC = () => {
  const S = useS();
  // the wedge taps twice, then the log opens; on "Prove those" both halves go green and close
  const tap = interpolate(S.f, [S.at('split'), S.at('split', 4), S.at('split', 10), S.at('split', 14)], [0, 0.5, 0.5, 1], CL);
  const open = S.ease('split', 26, 14);
  const close = S.ease('prove', 24, 38);
  const sep = Math.max(0, open - close);
  const dx = sep * 175, rot = sep * 5;
  const whole = clamp01(1 - open * 1.6 + close * 1.6);
  const half = (side: -1 | 1) => (
    <div style={{position: 'absolute', inset: 0, transform: `translateX(${side * dx}px) rotate(${side * rot}deg)`, transformOrigin: `${LOG.cx}px ${LOG.cy + LOG.r}px`}}>
      <Svg>
        <defs><clipPath id={`half${side}`}><rect x={side < 0 ? 0 : LOG.cx} y={0} width={side < 0 ? LOG.cx : 960} height={1080} /></clipPath></defs>
        <g clipPath={`url(#half${side})`}><Grain /></g>
        {open > 0.05 ? <line x1={LOG.cx} y1={LOG.cy - LOG.r} x2={LOG.cx} y2={LOG.cy + LOG.r} stroke="#3a220e" strokeWidth={6} opacity={open} /> : null}
      </Svg>
      <div style={{position: 'absolute', left: side < 0 ? LOG.cx - 300 : LOG.cx + 14, top: 470, width: 286, opacity: clamp01((open - 0.4) * 2) * (1 - close), color: C.text}}>
        <TaskCard s={23} pad={14} hyps={OPEN_CARD.hyps} goal={[side < 0 ? 'G1 : 0 <= n * n' : 'G2 : n * n < 100']} />
        <div style={{marginTop: 12}}><GoalChip name={side < 0 ? 'G1' : 'G2'} status="proved" from="unknown" at={S.at('prove', side < 0 ? 0 : 18)} size={24} /></div>
      </div>
    </div>
  );
  return (
    <>
      <H color={FAM.eq.c}>One step short</H>
      {/* chopping block */}
      <Svg>
        <g opacity={S.lin('log', 12)}>
          <ellipse cx={960} cy={928} rx={520} ry={62} fill="#5b3b22" stroke="#3a220e" strokeWidth={5} />
          <rect x={440} y={928} width={1040} height={90} fill="#4a2f17" />
          <ellipse cx={960} cy={928} rx={500} ry={52} fill="#7a5530" />
        </g>
      </Svg>
      <div style={{opacity: S.lin('log', 12)}}>{half(-1)}{half(1)}</div>
      {/* the wedge */}
      {S.on('split') ? (
        <Svg>
          <g transform={`translate(${LOG.cx},${LOG.cy - LOG.r - 70 + tap * 120 - close * 160})`} opacity={1 - close}>
            <polygon points="-46,-90 46,-90 0,40" fill="#9aa3b8" stroke="#3b4254" strokeWidth={5} />
            <polygon points="-46,-90 0,-90 0,40" fill="#c5ccdb" opacity={0.7} />
          </g>
        </Svg>
      ) : null}
      {/* the original task card, on the end of the log */}
      <div style={{position: 'absolute', left: LOG.cx - 235, top: 455, width: 470, opacity: whole, color: C.text}}>
        <TaskCard s={28} hyps={OPEN_CARD.hyps} goal={OPEN_CARD.goal} />
        <div style={{marginTop: 14, display: 'flex', justifyContent: 'center'}}><GoalChip name="G" status="proved" from="unknown" at={S.at('prove', 54)} size={28} /></div>
      </div>
      <Term at="log" d={8} x={90} y={300} w={350} word="task">hypotheses above a line, one goal below it</Term>
      <Term at="split" d={6} x={90} y={450} w={350} word="transformation">turns one task into zero or more tasks; prove them all and the original is proved</Term>
      <Lb at="prove" d={22} x={1540} y={540} s={34} c={W.proved} wt={800}>these proved ⇒</Lb>
      <Lb at="prove" d={22} x={1540} y={586} s={34} c={W.proved} wt={800}>that proved</Lb>
      <Illus x={1520} y={940} at="log" d={10} />
    </>
  );
};

// ================================================================ S0002 Toolkit card and the six families
export const FAN_OPEN = [-60, -36, -12, 12, 36, 60];
export const S0002: React.FC = () => {
  const S = useS();
  const bump = useBump();
  const open = S.ease('fan', 26);
  const row = (k: string, head: React.ReactNode, gloss: string) => (
    <In at={k} x={0} y={0} from="left" style={{position: 'relative'}}>
      <div style={{marginBottom: 26, color: C.text}}>
        {head}
        <div style={{fontFamily: FONT, fontSize: 27, color: C.dim, marginTop: 6}}>{gloss}</div>
      </div>
    </In>
  );
  return (
    <>
      <H color={C.gold}>Toolkit: applying a transformation</H>
      <In at={0} x={100} y={260} w={820} from="up">
        <div style={{boxSizing: 'border-box', width: 820, padding: '24px 32px', borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.gold, 0.5)}`, borderTop: `6px solid ${C.gold}`, color: C.text}}>
          <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, letterSpacing: 3, color: C.gold, marginBottom: 22}}>TOOLKIT</div>
          {row('gui', <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text}}>In the graphical tool</div>, 'select a goal, then right-click and pick it, or type it in the command field, arguments and all')}
          {row('cli', <Code lang="shell" size={29} code={'$ why3 prove -a <name> …'} />, 'on the command line: apply it before calling a prover')}
          {row('show', <Code lang="shell" size={29} code={'$ why3 show transformations'} />, 'list every transformation your installation has')}
        </div>
      </In>
      <div style={{opacity: S.lin('fan', 10)}}>
        <PaintFan px={1420} py={930} ang={FAN_OPEN.map(a => a * open)} lift={FAMS.map((_, i) => 34 * bump(`f${i + 1}`, 0.25))} />
      </div>
      <Note at="fan" d={10}>each section's task cards wear their family's chip in the corner</Note>
    </>
  );
};

// ================================================================ S0101 rewrite: a lens hunting for the pattern
const RW = {x: 100, y: 300, w: 820, s: 26, pad: 22};
const rwLine = (i: number) => RW.pad * 0.8 + i * RW.s * 1.42 + (i >= 4 ? RW.s * 0.36 + 2 : 0); // line top within the card
const rwCx = (c: number) => RW.pad + c * cw(RW.s);
export const S0101: React.FC = () => {
  const S = useS();
  const lensOn = S.on('look') && !S.on('repl', 10);
  const lo = S.lin('look', 10) * (1 - S.lin('repl', 10));
  const gy = rwLine(4) + RW.s * 0.71;
  const c = S.on('ay') ? 10.5 : interpolate(S.f, [S.at('look'), S.at('look') + (S.at('ay') - S.at('look')) * 0.65, S.at('ay')], [3, 16.5, 10.5], {...CL, easing: (t: number) => t * t * (3 - 2 * t)});
  const lx = rwCx(c), mag = S.on('ay') ? lerp(170, 215, S.ease('ay', 10)) : 170;
  const side = S.on('second');
  const sp = (t: string, k: number, col?: string) => <span key={k} style={{background: col ? rgba(col, 0.28) : undefined, borderRadius: 6, boxShadow: col ? `0 0 0 2px ${rgba(col, 0.8)}` : undefined}}>{pw(t)}</span>;
  return (
    <>
      <H color={FAM.eq.c}>rewrite: use an equation</H>
      <Ex x={RW.x} y={250} at="card" />
      <Fx x={RW.x} y={RW.y - 24} w={RW.w + 24} h={290} effects={lensOn && lo > 0.01 ? [magnify({shape: 'circle', center: [clamp01(lx / (RW.w + 24)), clamp01((gy + 24) / 290)], magnification: mag, size: 54, feather: 6, opacity: lo, scaling: 'soft'})] : []}>
        <div style={{opacity: S.lin('card', 10), color: C.text, paddingTop: 24}}>
          <TaskCard s={RW.s} w={RW.w} pad={RW.pad} fam="eq" hyps={['function a int : bool', 'function b int : bool', 'constant y : int',
            {t: <>{sp('axiom eq : forall x:int. ', 0)}{sp('not x = 0', 1, side ? COPPER : undefined)}{sp(' -> ', 2)}{sp('a x', 3, S.on('ay') && !S.on('repl') ? C.gold : undefined)}{sp(' = b x', 4)}</>}]}
            goal={['goal G : a y = True']} />
        </div>
      </Fx>
      {lensOn ? (
        <Svg>
          <g opacity={lo}>
            <circle cx={RW.x + lx} cy={RW.y + gy} r={58} fill="none" stroke="#e8dcc0" strokeWidth={8} />
            <line x1={RW.x + lx + 38} y1={RW.y + gy + 38} x2={RW.x + lx + 96} y2={RW.y + gy + 96} stroke="#8a6a3c" strokeWidth={16} strokeLinecap="round" />
          </g>
        </Svg>
      ) : null}
      {/* the left side of the equation lines up over the match */}
      <In at="ay" d={6} out="repl" x={RW.x + rwCx(9) - 8} y={RW.y + 262} from="up">
        <div style={{fontFamily: MONO, fontSize: 30, color: C.gold, opacity: 0.85, whiteSpace: 'nowrap'}}>a x</div>
      </In>
      <In at="ay" d={22} out="repl" x={RW.x + rwCx(13)} y={RW.y + 264} from="pop">
        <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.bg, background: C.gold, borderRadius: 8, padding: '2px 10px', whiteSpace: 'nowrap'}}>x := y</div>
      </In>
      <Cmd x={1000} y={232} at="look" text="rewrite eq" />
      {/* after cards */}
      <In at="repl" x={1000} y={330} w={820} from="right">
        <TaskCard s={RW.s} w={820} fam="eq" hyps={[{t: '(the same four hypotheses)', style: {color: C.dim, fontFamily: FONT, fontStyle: 'italic'}}]}
          goal={[{t: <>{pw('goal G : ')}<span style={{background: rgba(C.gold, 0.25), borderRadius: 6}}>{pw('b y')}</span>{pw(' = True')}</>}]} />
      </In>
      <ChipAt at="repl" d={10} x={1000} y={476} name="G" status="unknown" />
      <In at="second" x={1000} y={560} w={820} from="right">
        <TaskCard s={RW.s} w={820} fam="eq" hyps={[{t: '(the same four hypotheses)', style: {color: C.dim, fontFamily: FONT, fontStyle: 'italic'}}]}
          goal={[{t: <>{pw('goal G : ')}<span style={{color: COPPER, fontWeight: 700}}>not y = 0</span></>}]} />
      </In>
      <ChipAt at="second" d={10} x={1000} y={706} name="G" status="unknown" />
      <Term at="ay" d={14} x={100} y={660} w={820} word="instance">the equation's left side with its variables filled in: here a x with x := y</Term>
      <Term at="second" d={14} x={100} y={800} w={820} c={COPPER} word="side goal">a premise the step leaves to prove, as applying any hypothesis would</Term>
    </>
  );
};

// ================================================================ S0102 rewrite with: a two-socket plug strip
const RWW = {x: 100, y: 250, s: 28, pad: 22};
export const S0102: React.FC = () => {
  const S = useS();
  const goalY = RWW.y + RWW.pad * 0.8 + RWW.s * 1.42 + RWW.s * 0.36 + 2 + RWW.s * 0.71;
  const yX = RWW.x + RWW.pad + 11.5 * cw(RWW.s);
  const SX = {x: 380, z: 640}, SY = 560;
  const py = S.ease('read', 26, 6);
  const p0 = S.ease('cmd', 24, 16);
  const bz = (t: number, a: number[], c: number[], b: number[]) => [(1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1]];
  const yPlug = bz(py, [yX, goalY + 30], [yX + 30, 470], [SX.x, SY - 60]);
  const zPlug = bz(p0, [1060, 470], [860, 400], [SX.z, SY - 60]);
  const lit = (on: boolean) => (on ? W.proved : '#2a3354');
  return (
    <>
      <H color={FAM.eq.c}>rewrite … with: naming what the goal can't decide</H>
      <In at="ax" x={RWW.x} y={RWW.y} w={1180} from="up">
        <TaskCard s={RWW.s} w={1180} fam="eq" hyps={['axiom eq : forall x:int, z:int. z = 0 -> not x = 0 -> a x = b x']} goal={['goal G : a y = True']} />
      </In>
      <Ex x={1320} y={262} at="ax" d={6} />
      <Lb at="ax" d={8} x={1320} y={310} w={500} s={26} c={C.dim} wt={500}>a, b and y declared as before</Lb>
      <Svg>
        <g opacity={S.lin('ax', 12, 10)}>
          <rect x={260} y={SY - 40} width={520} height={90} rx={18} fill="#1d2440" stroke={C.slate} strokeWidth={3} />
          {(['x', 'z'] as const).map(v => (
            <g key={v}>
              <rect x={SX[v] - 38} y={SY - 22} width={76} height={52} rx={10} fill="#0a0f1f" stroke={C.line} strokeWidth={3} />
              <circle cx={SX[v] + 60} cy={SY + 4} r={9} fill={lit(v === 'x' ? S.on('read', 32) : S.on('cmd', 40))} />
              <text x={SX[v]} y={SY - 52} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={30} fontWeight={700}>{v}</text>
            </g>
          ))}
        </g>
        {S.on('read') ? <path d={`M${yX},${goalY + 26} Q${yX + 30},470 ${yPlug[0]},${yPlug[1] + 30}`} fill="none" stroke={C.slate} strokeWidth={4} opacity={0.7} /> : null}
      </Svg>
      {S.on('read') ? (
        <div style={{position: 'absolute', left: yPlug[0] - 32, top: yPlug[1] - 4 + py * 40, width: 64, height: 56, borderRadius: 10, background: '#7d879e', border: '3px solid #c8cfdf', fontFamily: MONO, fontWeight: 700, fontSize: 32, color: C.bg, textAlign: 'center', lineHeight: '50px'}}>y</div>
      ) : null}
      <Lb at="read" d={30} x={260} y={SY + 70} s={26} c={C.dim} wt={500}>x is read off the goal: <span style={{fontFamily: MONO, color: C.text}}>a x</span> matches <span style={{fontFamily: MONO, color: C.text}}>a y</span></Lb>
      <Cmd x={900} y={470} at="cmd" text="rewrite eq with 0" />
      {S.on('cmd') ? (
        <div style={{position: 'absolute', left: zPlug[0] - 32, top: zPlug[1] - 4 + p0 * 40, width: 64, height: 56, borderRadius: 10, background: CMD, border: '3px solid #ffd2a8', fontFamily: MONO, fontWeight: 700, fontSize: 32, color: C.bg, textAlign: 'center', lineHeight: '50px', opacity: S.lin('cmd', 8, 16)}}>0</div>
      ) : null}
      {['goal G : b y = True', 'goal G : 0 = 0', 'goal G : not y = 0'].map((g, i) => (
        <In key={g} at="three" d={i * 7} x={100 + i * 560} y={700} w={500} from="down">
          <TaskCard s={26} w={500} fam="eq" hyps={[]} goal={[g]} />
          <div style={{marginTop: 10}}><GoalChip name={`goal ${i + 1}`} status={i === 1 ? 'proved' : 'unknown'} size={24} /></div>
        </In>
      ))}
      <Lb at="three" d={26} x={830} y={806} s={24} c={W.proved} wt={600} it>trivially true</Lb>
      <In at="list" x={100} y={898} from="fade">
        <div style={{display: 'flex', gap: 18, alignItems: 'baseline', color: C.text}}>
          <span style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: CMD}}>rewrite_list</span>
          <span style={{fontFamily: FONT, fontSize: 27, fontStyle: 'italic', color: C.dim}}>the same, in several hypotheses or goals at once</span>
        </div>
      </In>
      <Note at="read" d={4} y={980}>with fills, in quantifier order, only the variables the goal can't decide: the pattern every example follows</Note>
    </>
  );
};

// ================================================================ S0103 Pause: what must `with` supply?
export const S0103: React.FC = () => (
  <>
    <H color={FAM.eq.c}>Your turn</H>
    <Illus x={240} y={262} />
    <In at={0} x={240} y={310} w={940} from="up">
      <TaskCard s={30} w={940} fam="eq" hyps={['axiom e : forall x k m: int. k = m -> f x = g x']} goal={['goal G : f 7 = 0']} />
    </In>
    <In at={0} d={8} x={240} y={560} w={1100} from="up">
      <div style={{fontFamily: FONT, fontSize: 44, fontWeight: 700, color: C.text, lineHeight: 1.3}}>
        <span style={{fontFamily: MONO, color: CMD}}>rewrite e with …</span>
        <div>which variables must you give?</div>
      </div>
    </In>
    <Ring x={1600} y={470} />
  </>
);

// ================================================================ S0104 Answer: three mailboxes with flags
const MB = {s: 42, x: 150, y: 560};
const AX = 'axiom e : forall x k m: int. k = m -> f x = g x';
const GL = 'goal G : f 7 = 0';
const mbx = (i: number) => MB.x + (i + 0.5) * cw(MB.s);
const BOX = {x: 560, k: 820, m: 1080} as const;
export const S0104: React.FC = () => {
  const S = useS();
  const vars = ['x', 'k', 'm'] as const;
  const idx = {x: AX.indexOf('x k m'), k: AX.indexOf('k m:'), m: AX.indexOf('m:')};
  const fx = AX.indexOf('f x');
  const g7 = MB.y + 130;
  const env = (from: [number, number], to: [number, number], t: number, label: string, col: string, key: string) => t <= 0 || t >= 1 ? null : (
    <div key={key} style={{position: 'absolute', left: lerp(from[0], to[0], t) - 34, top: lerp(from[1], to[1], t) - 24 - Math.sin(Math.PI * t) * 60, width: 68, height: 48, borderRadius: 6, background: '#f4efe4', border: `3px solid ${col}`, fontFamily: MONO, fontWeight: 700, fontSize: 28, color: '#1b1a17', textAlign: 'center', lineHeight: '42px'}}>{label}</div>
  );
  const t7 = S.ease('x', 24, 10), tk = S.ease('cmd', 22, 18), tm = S.ease('cmd', 22, 36);
  const filled = {x: t7 >= 1, k: tk >= 1, m: tm >= 1};
  const amber = {x: false, k: S.on('km', 10), m: S.on('km', 10)};
  return (
    <>
      <H color={FAM.eq.c}>Answer: the ones the goal can't decide</H>
      {/* mailboxes on posts above each variable */}
      <Svg>
        {vars.map(v => {
          const bx = BOX[v], vx = mbx(idx[v]);
          const flag = filled[v];
          const col = flag ? (v === 'x' ? W.proved : CMD) : amber[v] ? W.unknown : C.slate;
          return (
            <g key={v}>
              <path d={`M${bx},${410} C${bx},${470} ${vx},${470} ${vx},${MB.y - 8}`} fill="none" stroke={C.line} strokeWidth={4} strokeDasharray="8 7" />
              <rect x={bx - 70} y={280} width={140} height={110} rx={50} fill="#253058" stroke={col} strokeWidth={amber[v] && !flag ? 6 : 4} />
              <rect x={bx - 70} y={330} width={140} height={60} fill="#253058" stroke="none" />
              <rect x={bx - 70} y={330} width={140} height={60} fill="none" stroke={col} strokeWidth={amber[v] && !flag ? 6 : 4} strokeDasharray="0" />
              <text x={bx} y={370} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={34}>{flag ? (v === 'x' ? '7' : '0') : ''}</text>
              <g transform={`rotate(${flag ? 0 : 90} ${bx + 74} ${350})`}>
                <line x1={bx + 74} y1={350} x2={bx + 74} y2={300} stroke="#d9d0bd" strokeWidth={5} />
                <rect x={bx + 74} y={292} width={34} height={22} fill={flag ? (v === 'x' ? W.proved : CMD) : '#6b7591'} />
              </g>
              <text x={bx - 90} y={270} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={30} fontWeight={700}>{v}</text>
            </g>
          );
        })}
        {S.on('km') ? <rect x={mbx(fx) - cw(MB.s) / 2 - 8} y={MB.y - 6} width={cw(MB.s) * 3 + 16} height={MB.s * 1.3 + 8} rx={10} fill="none" stroke={W.unknown} strokeWidth={4} strokeDasharray="10 8" opacity={S.lin('km', 10)} /> : null}
      </Svg>
      <In at={0} x={MB.x} y={MB.y} from="fade"><div style={{fontFamily: MONO, fontSize: MB.s, whiteSpace: 'pre', color: C.text}}>{pw(AX)}</div></In>
      <In at={0} x={MB.x} y={g7} from="fade"><div style={{fontFamily: MONO, fontSize: MB.s, whiteSpace: 'pre', color: C.text}}>{pw(GL)}</div></In>
      {env([mbx(GL.indexOf('7')), g7 + 20], [BOX.x, 340], t7, '7', W.proved, 'e7')}
      {env([1440, 330], [BOX.k, 340], tk, '0', CMD, 'ek')}
      {env([1440, 330], [BOX.m, 340], tm, '0', CMD, 'em')}
      <Lb at="km" d={14} x={mbx(fx) - 60} y={MB.y + 64} s={26} c={W.unknown} wt={600} it>no k, no m in here</Lb>
      <Cmd x={1300} y={300} at="cmd" text="rewrite e with 0, 0" />
      {/* the tray */}
      <In at="g7" x={150} y={830} w={1620} from="fade">
        <div style={{height: 130, borderRadius: 18, border: `3px solid ${C.line}`, background: rgba(C.panel, 0.6)}} />
      </In>
      {['goal G : g 7 = 0', 'goal G : 0 = 0'].map((g, i) => (
        <In key={g} at="g7" d={4 + i * 8} x={200 + i * 760} y={852} w={460} from="down">
          <TaskCard s={28} w={460} fam="eq" hyps={[]} goal={[g]} />
        </In>
      ))}
      <ChipAt at="g7" d={6} x={690} y={866} name="rewritten" status="unknown" />
      <ChipAt at="g7" d={14} x={1450} y={866} name="premise" status="proved" />
    </>
  );
};

// ================================================================ S0105 replace: a pawn ticket
const RP = {x: 100, y: 300, s: 30, pad: 22};
export const S0105: React.FC = () => {
  const S = useS();
  const sw = S.ease('swap', 22, 4);
  const tk = S.sp('ticket', 6, {damping: 13});
  const bright = S.lin('never', 14, 16);
  const strike = S.ease('never', 16);
  const term = (
    <span style={{position: 'relative', display: 'inline-block', width: cw(RP.s) * 7, height: RP.s * 1.42, verticalAlign: 'top'}}>
      <span style={{position: 'absolute', left: 0, top: -sw * 46, opacity: 1 - sw, whiteSpace: 'pre'}}>{pw('(y + 1)')}</span>
      <span style={{position: 'absolute', left: (1 - sw) * 60, top: 0, opacity: sw, whiteSpace: 'pre', color: COPPER, fontWeight: 700}}>(x + 2)</span>
    </span>
  );
  return (
    <>
      <H color={FAM.eq.c}>replace: swap a term, owe the equality</H>
      <Zoom k={1.2}>
      <Ex x={RP.x} y={250} at="card" />
      <In at="card" x={RP.x} y={RP.y} w={680} from="up">
        <TaskCard s={RP.s} w={680} fam="eq" hyps={['constant x : int', 'constant y : int', {t: <>{pw('axiom h : x >= ')}{term}</>, strike}]} goal={['goal G : true']} />
      </In>
      <Cmd x={RP.x} y={590} at="swap" text="replace (y + 1) (x + 2) in h" />
      {/* the pawn ticket, torn off and pinned to the card's edge */}
      {S.on('ticket') ? (
        <div style={{position: 'absolute', left: 800 + (1 - tk) * 160, top: 330 + (1 - tk) * -90, width: 620, transform: `rotate(${-3 + (1 - tk) * 12}deg)`, opacity: Math.min(1, tk * 1.5), transformOrigin: '20px 30px'}}>
          <div style={{position: 'relative', boxSizing: 'border-box', padding: '20px 30px 24px', background: mix('#e9dfc6', '#fff6dc', bright), borderRadius: 8, color: '#1b1a17',
            boxShadow: bright > 0 ? `0 0 ${30 * bright}px ${rgba(C.gold, 0.7 * bright)}, 0 14px 30px rgba(0,0,0,0.5)` : '0 14px 30px rgba(0,0,0,0.5)', borderLeft: '6px dashed #a89b7c'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT, fontWeight: 800, fontSize: 26, color: '#6b3b1c', letterSpacing: 2}}><span>PAWN TICKET</span><span>No. 2</span></div>
            <div style={{fontFamily: FONT, fontSize: 25, color: '#4a4235', margin: '6px 0 10px'}}>the second goal, h as it was:</div>
            <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#1b1a17', whiteSpace: 'pre'}}>goal G : (y + 1) = (x + 2)</div>
            <div style={{position: 'absolute', left: 6, top: 12, width: 22, height: 22, borderRadius: 11, background: W.invalid, border: '3px solid #7a2b1c'}} />
          </div>
        </div>
      ) : null}
      <Lb at="never" d={10} x={RP.x} y={680} s={28} c={W.invalid} wt={700}>x ≥ x + 2 is never true</Lb>
      <Illus x={RP.x + 360} y={682} at="never" d={14} t="checked" />
      <Lb at="never" d={30} x={800} y={600} w={620} s={28} c={C.gold} wt={700}>everything rests on redeeming the ticket</Lb>
      </Zoom>
      <Note at="ticket" d={30}>replace = assert the equality + rewrite with it, in one step</Note>
    </>
  );
};

// ================================================================ S0106 subst: tinted copies landing where x stood (tint)
const SB = {x: 100, y: 300, s: 38, pad: 28, w: 900};
const SBH = SB.s * 1.42;
export const S0106: React.FC = () => {
  const S = useS();
  const land = [S.ease('writes', 26, 6), S.ease('writes', 26, 14)];
  const gone = S.ease('deletes', 22);
  const tintAmt = Math.min(land[0], land[1]);
  // rows: 0 constant x, 1 constant y, 2 constant z, 3 axiom h, 4 axiom h1, [rule], 5 goal
  const rowsGone = [0, 3];
  const rowY = (i: number) => {
    const up = rowsGone.filter(g => g < i).length * SBH * gone;
    return SB.pad * 0.8 + i * SBH + (i >= 5 ? SB.s * 0.36 + 4 : 0) - up;
  };
  const CW = cw(SB.s);
  const slotW = (t: number) => CW * lerp(1, 7, t);
  const slot = (t: number) => (
    <span style={{display: 'inline-block', width: slotW(t), whiteSpace: 'pre', verticalAlign: 'top'}}>
      <span style={{opacity: 1 - clamp01(t * 3)}}>{pw('x')}</span>
    </span>
  );
  const rows: {i: number; node: React.ReactNode; o?: number; dx?: number; hl?: boolean}[] = [
    {i: 0, node: pw('constant x : int'), o: 1 - gone, dx: -gone * 300},
    {i: 1, node: pw('constant y : int')},
    {i: 2, node: pw('constant z : int')},
    {i: 3, node: pw('axiom h : x = y + 1'), o: 1 - gone, dx: -gone * 300, hl: S.on('finds')},
    {i: 4, node: <>{pw('axiom h1 : z = (')}{slot(land[0])}{pw(' + y)')}</>},
    {i: 5, node: <>{pw('goal G : ')}{slot(land[1])}{pw(' = z')}</>},
  ];
  // where each copy starts (y + 1 in h) and lands (the x it replaces)
  const from = [SB.pad + 14 * CW - CW, rowY(3)];
  const dests = [[SB.pad + 16 * CW, rowY(4)], [SB.pad + 9 * CW, rowY(5)]];
  return (
    <>
      <H color={FAM.eq.c}>subst: write it out, drop the name</H>
      <In at="card" out="you" x={SB.x} y={240}><Ex x={0} y={0} /></In>
      <div style={{position: 'absolute', left: SB.x, top: SB.y, width: SB.w, height: rowY(5) + SBH + SB.pad * 0.8, boxSizing: 'border-box', borderRadius: 16, background: 'linear-gradient(180deg, #1d2642, #151c34)',
        border: `2px solid ${rgba(C.slate, 0.45)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', opacity: S.lin('card', 10), color: C.text}}>
        <Swatch fam="eq" style={{position: 'absolute', right: -14, top: -18}} />
        {rows.map(r => (
          <div key={r.i} style={{position: 'absolute', left: 0, right: 0, top: rowY(r.i), height: SBH, lineHeight: `${SBH}px`, padding: `0 ${SB.pad}px`, fontFamily: MONO, fontSize: SB.s, whiteSpace: 'pre', color: C.text,
            opacity: r.o ?? 1, transform: `translateX(${r.dx ?? 0}px)`, background: r.hl ? rgba(COPPER, 0.16) : undefined, boxShadow: r.hl ? `inset 0 0 0 2px ${COPPER}` : undefined, borderRadius: 6}}>{r.node}</div>
        ))}
        <div style={{position: 'absolute', left: SB.pad, right: SB.pad, top: rowY(5) - SB.s * 0.18 - 3, height: 2, background: rgba(C.slate, 0.55)}} />
      </div>
      {/* the copies of y + 1: they fly from h and land tinted copper (tint, its only use) */}
      {S.on('writes') ? (
        <Fx x={SB.x} y={SB.y} w={SB.w} h={480} effects={tintAmt > 0.01 ? [tint({color: COPPER, amount: 0.9 * tintAmt})] : []}>
          {dests.map(([dx, dy], k) => {
            const t = land[k];
            return <div key={k} style={{position: 'absolute', left: lerp(from[0], dx, t), top: lerp(from[1], dy, t) - Math.sin(Math.PI * t) * 50, height: SBH, lineHeight: `${SBH}px`,
              fontFamily: MONO, fontSize: SB.s, fontWeight: 700, color: '#ffffff', whiteSpace: 'pre'}}>{t < 0.6 ? ' y + 1 ' : '(y + 1)'}</div>;
          })}
        </Fx>
      ) : null}
      <Cmd x={1080} y={300} at="card" d={8} text="subst x" s={36} />
      <Lb at="deletes" d={16} x={1080} y={400} s={32} c={C.dim} wt={500}>h and x are gone</Lb>
      {/* reading glasses over the after card */}
      {S.on('you') ? (
        <Svg>
          <g transform={`translate(${SB.x + SB.w / 2},${SB.y - 34 + (1 - S.ease('you', 18)) * -60})`} opacity={S.lin('you', 12)}>
            <circle cx={-70} cy={0} r={46} fill={rgba('#cfe3ff', 0.12)} stroke="#e8dcc0" strokeWidth={7} />
            <circle cx={70} cy={0} r={46} fill={rgba('#cfe3ff', 0.12)} stroke="#e8dcc0" strokeWidth={7} />
            <path d="M-24,-6 Q0,-24 24,-6" fill="none" stroke="#e8dcc0" strokeWidth={7} />
            <line x1={-116} y1={-8} x2={-170} y2={-26} stroke="#e8dcc0" strokeWidth={7} strokeLinecap="round" />
            <line x1={116} y1={-8} x2={170} y2={-26} stroke="#e8dcc0" strokeWidth={7} strokeLinecap="round" />
          </g>
        </Svg>
      ) : null}
      <Lb at="you" d={10} x={1080} y={480} w={740} s={36} c={C.text} wt={600}>for readability; provers substitute on their own</Lb>
      <Term at="writes" d={10} x={100} y={860} word="substitute" c={COPPER}>write a term in place of a name, everywhere it occurs</Term>
    </>
  );
};

// ================================================================ S0107 subst_all: sugar cubes dissolving
const CUBES = [{n: 'x', at: 26}, {n: 'x1', at: 46}, {n: 'z', at: 6}]; // dissolve order z, x, x1: shuffled, unnumbered
export const S0107: React.FC = () => {
  const S = useS();
  const dis = CUBES.map(c => S.ease('cubes', 22, c.at));
  const all = Math.min(...dis);
  const DX = (i: number) => 1210 + i * 80;
  const sweep = S.on('zero') ? interpolate(S.f, [S.at('zero'), S.at('zero', 60)], [0, 6], CL) : -1;
  return (
    <>
      <H color={FAM.eq.c}>subst_all: every constant it can</H>
      <Ex x={100} y={240} at="card" />
      <In at="card" x={100} y={290} w={620} from="up">
        <TaskCard s={27} w={620} fam="eq" hyps={['constant x : int', 'constant x1 : int', 'constant y : int', 'constant z : int', 'axiom h : x = (y + 1)', 'axiom hx1 : x = x1', 'axiom h1 : z = (x + y)']} goal={['goal G : x = z']} />
      </In>
      <ChipAt at="truth" x={100} y={720} name="before" status="unknown" size={28} />
      <Cmd x={780} y={290} at="cubes" text="subst_all" />
      {/* sugar cubes */}
      <Svg>
        {CUBES.map((c, i) => {
          const t = dis[i];
          const cx = 830 + i * 110, cy = 470 - t * 30;
          return (
            <g key={c.n} opacity={(1 - t) * S.lin('card', 10, 8)} transform={`translate(${cx},${cy}) scale(${1 - 0.5 * t})`}>
              <polygon points="-40,-20 0,-40 40,-20 0,0" fill="#ffffff" stroke="#c9d1e4" strokeWidth={3} />
              <polygon points="-40,-20 0,0 0,46 -40,26" fill="#e3e8f2" stroke="#c9d1e4" strokeWidth={3} />
              <polygon points="40,-20 0,0 0,46 40,26" fill="#cdd5e6" stroke="#c9d1e4" strokeWidth={3} />
              <text x={0} y={30} textAnchor="middle" fill="#1b2444" fontFamily={MONO} fontWeight={700} fontSize={28}>{c.n}</text>
            </g>
          );
        })}
        {CUBES.map((c, i) => {
          const t = dis[i];
          if (t <= 0 || t >= 1) return null;
          return Array.from({length: 9}, (_, k) => {
            const sx = 830 + i * 110 + (k - 4) * 8, sy = 470;
            const ex = DX(k % 5) + 40, ey = 520;
            return <circle key={c.n + k} cx={lerp(sx, ex, t)} cy={lerp(sy, ey, t) - Math.sin(Math.PI * t) * (30 + k * 6)} r={5} fill="#ffffff" opacity={1 - t * 0.6} />;
          });
        })}
      </Svg>
      <In at="cubes" d={64} x={1140} y={430} w={680} from="fade">
        <TaskCard s={27} w={680} fam="eq" hyps={['constant y : int']} goal={['goal G : (y + 1) = ((y + 1) + y)']} />
      </In>
      <div style={{position: 'absolute', left: 1140, top: 380, opacity: all > 0.99 ? 0 : S.lin('cubes', 10) * 0.9, fontFamily: FONT, fontStyle: 'italic', fontSize: 26, color: C.dim}}>dissolving, in no set order…</div>
      {/* the dial: y from -3 to 3 */}
      {S.on('zero') ? (
        <div style={{position: 'absolute', left: 1140, top: 640, color: C.text}}>
          <div style={{fontFamily: FONT, fontSize: 26, color: C.dim, marginBottom: 10}}>is the goal true? try y from −3 to 3</div>
          <div style={{display: 'flex', gap: 10}}>
            {DIAL_Y.map((y, i) => {
              const done = sweep >= i;
              const ok = DIAL_OK[i];
              const col = !done ? C.line : ok ? W.proved : W.invalid;
              return (
                <div key={y} style={{width: 86, height: 96, borderRadius: 12, border: `3px solid ${col}`, background: done ? rgba(col, ok ? 0.3 : 0.12) : 'transparent', textAlign: 'center', color: C.text,
                  boxShadow: Math.round(sweep) === i ? `0 0 0 4px ${rgba(C.gold, 0.8)}` : undefined}}>
                  <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, marginTop: 8, color: C.text}}>{y < 0 ? `−${-y}` : y}</div>
                  <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: done ? col : 'transparent'}}>{ok ? '✓' : '✗'}</div>
                </div>
              );
            })}
          </div>
          <div style={{fontFamily: FONT, fontSize: 26, color: W.proved, marginTop: 10, opacity: sweep >= 6 ? 1 : 0}}>true only at y = 0, and so was the original</div>
          <Illus x={560} y={-46} t="checked" />
        </div>
      ) : null}
      <ChipAt at="truth" x={1140} y={570} name="after" status="unknown" size={28} />
      <Lb at="truth" d={10} x={100} y={800} w={980} s={30} c={C.gold} wt={700}>same truth, before and after: rewriting changes how a task looks</Lb>
    </>
  );
};
