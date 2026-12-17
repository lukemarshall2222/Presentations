// Chapter 3, second half: The trace; Even the highest user locks; Three at once (S0305–S0307).
import React from 'react';
import {curves} from '@remotion/effects/curves';
import {radialWipe} from '@remotion/effects/radial-wipe';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {K, PRIO} from '../palette';
import {V, LST, CONS, lineOf, StripSeg} from '../values';
import {SvgL, Wall, Shelf, Cook, Toque, Code, Console, Lines, Head, Lab, TaskCard, ResTag, Braces, ez, lin, win, pulse, lerp, clamp01, toqueTop, KK} from '../motifs';
import {BainMarie} from './c';

// ================================================================ S0305 The trace
const PAPER = {x: 100, y: 330, w: 1720, h: 580};
const rowY = (L: number) => 860 - L * 128;
// the ceiling line sits exactly on its level; the curves split is the midway line above it
// (levels above the ceiling are lit, the ceiling level and below are shaded)
const CEIL_Y = rowY(V.lock.ceiling);
const SPLIT_Y = (rowY(V.lock.ceiling) + rowY(V.lock.ceiling + 1)) / 2;
// an instant segment (foo at 0 the moment bar preempts it) gets no width: the drop and bar's rise share one x
const SEG_W = [220, 380, 230, 90, 60, 330, 230].map((w, i) => V.lock.strip[i].instant ? 0 : w);
const SEG_X: number[] = []; {let x = 230; for (const w of SEG_W) { SEG_X.push(x); x += w; }}
// when each segment is drawn, and when each printed line is written (cues of S0305)
const SEG_CUE: [KK, number][] = [['a', 0], ['lk', 0], ['baz', 0], ['end', 0], ['end', 12], ['bs', 0], ['e', 0]];
const PRINT_CUE: Record<string, KK> = {A: 'a', B: 'b', C: 'c', D: 'd', E: 'e'};
const INK = '#1b1410';
const TASK_INK: Record<string, string> = {foo: '#0f5f4e', bar: '#1b3f8f', baz: '#7a1f6a'};

const PaperArt: React.FC<{segs: StripSeg[]}> = ({segs}) => {
  const S = useS();
  const prog = SEG_CUE.map(([k, d]) => ez(S, k, 16, d));
  const right = Math.max(PAPER.x + 260, ...prog.map((p, i) => p > 0 ? SEG_X[i] + SEG_W[i] * p + 80 : 0));
  const unroll = Math.min(PAPER.x + PAPER.w, right);
  const waitP = ez(S, 'bar', 14) * (1 - ez(S, 'bs', 10));
  return <g>
    <rect x={PAPER.x} y={PAPER.y} width={unroll - PAPER.x} height={PAPER.h} fill={K.paper} />
    <rect x={PAPER.x} y={PAPER.y} width={unroll - PAPER.x} height={PAPER.h} fill="url(#fibre)" opacity={0.35} />
    <rect x={unroll - 26} y={PAPER.y - 8} width={44} height={PAPER.h + 16} rx={22} fill={K.paperDark} />
    {[0, 1, 2, 3].map(L => <g key={L}>
      <line x1={PAPER.x + 90} y1={rowY(L)} x2={unroll - 30} y2={rowY(L)} stroke={rgba(INK, 0.18)} strokeWidth={2} strokeDasharray="6 10" />
      <text x={PAPER.x + 40} y={rowY(L) + 12} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={34} fill={rgba(INK, 0.75)}>{L}</text>
    </g>)}
    <line x1={PAPER.x + 70} y1={CEIL_Y} x2={unroll - 30} y2={CEIL_Y} stroke={K.shared} strokeWidth={3} strokeDasharray="14 8" opacity={lin(S, 'lk', 12)} />
    <text x={PAPER.x + 90} y={CEIL_Y - 14} fontFamily={MONO} fontWeight={800} fontSize={24} fill="#7a4d00" opacity={lin(S, 'lk', 12)}>ceiling ⌈{V.lock.ceiling}⌉</text>
    {segs.map((g, i) => {
      const p = prog[i];
      if (p <= 0) return null;
      const x0 = SEG_X[i], x1 = x0 + SEG_W[i] * p;
      const prevY = i > 0 ? rowY(segs[i - 1].level) : rowY(g.level);
      const y = rowY(g.level);
      if (g.instant) {                                  // zero width: down to its level and straight back up
        const nextY = rowY(segs[i + 1].level);
        const dn = Math.min(1, p * 2), upP = Math.max(0, p * 2 - 1);
        return <g key={i}>
          <line x1={x0} y1={prevY} x2={x0} y2={prevY + (y - prevY) * dn} stroke={INK} strokeWidth={7} strokeLinecap="round" />
          {upP > 0 ? <line x1={x0} y1={y} x2={x0} y2={y + (nextY - y) * upP} stroke={INK} strokeWidth={7} strokeLinecap="round" /> : null}
        </g>;
      }
      return <g key={i}>
        <line x1={x0} y1={prevY} x2={x0} y2={y} stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <line x1={x0} y1={y} x2={x1} y2={y} stroke={TASK_INK[g.task]} strokeWidth={9} strokeLinecap="round" />
        {g.task !== (segs[i - 1] || {}).task && SEG_W[i] > 100 ? <text x={x0 + 14} y={y + 34} fontFamily={MONO} fontWeight={700} fontSize={22} fill={TASK_INK[g.task]} opacity={p}>{g.task}</text> : null}
        {g.events.filter(e => e[0] === 'print').map((e, j) => {
          const k = PRINT_CUE[e[1][0]];
          if (!S.on(k)) return null;
          return <text key={j} x={x0 + 20} y={y - 18} fontFamily={'"Marker Felt", "Chalkboard SE", ' + FONT} fontWeight={800} fontSize={34} fill={INK} opacity={lin(S, k, 10)}>{e[1]}</text>;
        })}
      </g>;
    })}
    {/* bar, spawned at the ceiling, waits off the line */}
    {waitP > 0 ? <g opacity={waitP}>
      <rect x={SEG_X[1] + 120} y={rowY(2) - 100} width={200} height={40} rx={6} fill="none" stroke={TASK_INK.bar} strokeWidth={4} strokeDasharray="10 8" />
      <text x={SEG_X[1] + 220} y={rowY(2) - 72} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill={TASK_INK.bar}>bar {S.on('wait') ? 'waits' : ''}</text>
    </g> : null}
  </g>;
};
const PaperSvg: React.FC<{x: number; y: number; w: number; h: number; segs: StripSeg[]}> = ({x, y, w, h, segs}) => (
  <svg width={w} height={h} viewBox={`${x} ${y} ${w} ${h}`} style={{position: 'absolute', left: 0, top: 0}}>
    <defs><pattern id="fibre" width={9} height={7} patternUnits="userSpaceOnUse"><path d="M0 3 L9 4 M2 0 L3 7" stroke="#6b4b2a" strokeWidth={0.8} /></pattern></defs>
    <PaperArt segs={segs} />
  </svg>
);
export const S0305: React.FC = () => {
  const S = useS();
  const segs = V.lock.strip;
  const P = V.lock.priorities;
  // the lock's span: below the ceiling into shadow, the spike above it lit (on 0.3 s, off 0.4 s).
  // curves, not the outline's shadowsHighlights: that one barely moves mid-tone paper (STORYBOARD_NOTES)
  const span = S.on('lk') ? ez(S, 'lk', 9) * (1 - ez(S, 'end', 12)) : 0;
  const up = {x: PAPER.x, y: PAPER.y - 10, w: PAPER.w + 20, h: SPLIT_Y - PAPER.y + 10};
  const lo = {x: PAPER.x, y: SPLIT_Y, w: PAPER.w + 20, h: PAPER.y + PAPER.h + 10 - SPLIT_Y};
  return <>
    <Head>The trace</Head>
    <TaskCard x={760} y={200} name="foo" role="sw" prio={P.foo} />
    <TaskCard x={920} y={200} name="bar" role="sw" prio={P.bar} />
    <TaskCard x={1080} y={200} name="baz" role="sw" prio={P.baz} />
    <ResTag x={1260} y={202} name="shared" kind="shared" ceil={V.lock.ceiling} />
    <Lab x={1480} y={208} s={22} c={C.dim} wt={600}>priority over time</Lab>
    {span > 0 ? <>
      <Fx x={up.x} y={up.y} w={up.w} h={up.h} effects={[curves({points: [[0, 0.08], [0.5, 0.74], [1, 1]], amount: span})]}><PaperSvg {...up} segs={segs} /></Fx>
      <Fx x={lo.x} y={lo.y} w={lo.w} h={lo.h} effects={[curves({points: [[0, 0], [0.5, 0.2], [1, 0.48]], amount: span})]}><PaperSvg {...lo} segs={segs} /></Fx>
    </> : <div style={{position: 'absolute', left: PAPER.x, top: PAPER.y - 10}}><PaperSvg x={PAPER.x} y={PAPER.y - 10} w={PAPER.w + 20} h={PAPER.h + 20} segs={segs} /></div>}
    <Illus x={PAPER.x + 10} y={PAPER.y + PAPER.h + 18} at={0} t="illustration: the model's trace" />
  </>;
};

// ================================================================ S0306 Even the highest user locks
export const S0306: React.FC = () => {
  const S = useS();
  const P = V.lock.priorities, ceil = V.lock.ceiling;
  const shelfY = 800, bx = 400, by = 620;
  const hx0 = bx + 96, hx1 = bx + 286;              // the handle's ends
  const showFoo = ez(S, 'ex', 16);
  const barX = 830 + 120 * showFoo;
  const towel = ez(S, 't0', 18, 20);
  const bareT = S.on('only') ? clamp01((S.f - S.at('only')) / 40) : 0;
  const bare = Math.sin(Math.PI * bareT) * 0.92;
  const glow = 0.5 + 0.5 * pulse(S, 'only', 40, 10);
  const wipe = ez(S, 'br', 15);
  const braces = ez(S, 'ex', 18, 8);
  const fooX = 830;
  const brace = {x: 300, y: 470, w: 660, h: 300};
  const fx = {x: fooX - 60, y: shelfY + toqueTop(ceil) - 12, w: brace.x + brace.w + 30 - (fooX - 60), h: 0};
  fx.h = brace.y + brace.h / 2 + 30 - fx.y;
  const centre: [number, number] = [(brace.x + brace.w + 6 - fx.x) / fx.w, (brace.y + brace.h / 2 - fx.y) / fx.h];
  return <>
    <Head>Even the highest user locks</Head>
    <SvgL>
      <Wall x={100} y={330} w={940} h={470} id="s306" />
      <rect x={100} y={by + 140} width={940} height={20} fill={K.steelLo} />
      <BainMarie x={bx} y={by} handleGlow={glow} />
      {/* the towel on the handle: from bar's apron string to the handle, and it stays */}
      <rect x={lerp(barX - 40, hx1 - 110, towel)} y={lerp(shelfY - 30, by - 2, towel)} width={70} height={34} rx={5} fill="#f6f6f2" stroke="#cfcfc8" strokeWidth={2} opacity={towel > 0 ? 1 : 0} />
      <Cook x={barX} y={shelfY} role="sw" level={P.bar} name="bar" prio={P.bar} num o={1 - showFoo} />
      {towel > 0.6 && showFoo < 0.5 ? <line x1={barX - 50} y1={shelfY - 60} x2={hx1 - 60} y2={by + 20} stroke={K.sw} strokeWidth={14} strokeLinecap="round" opacity={1 - showFoo * 2} /> : null}
      {/* a bare hand stops short of the hot handle */}
      {bare > 0 ? <g>
        <line x1={1040} y1={by + 70} x2={lerp(1040, hx1 + 50, bare)} y2={by + 10} stroke="#e7b48f" strokeWidth={14} strokeLinecap="round" />
        <circle cx={lerp(1040, hx1 + 50, bare)} cy={by + 10} r={15} fill="#e7b48f" />
      </g> : null}
      {/* foo's grip, shown again: its toque at the ceiling inside braces */}
      {showFoo > 0 ? <g opacity={showFoo}>
        <Cook x={fooX} y={shelfY} role="sw" level={0} name="foo" prio={P.foo} num={wipe >= 1} />
        <line x1={fooX - 50} y1={shelfY - 60} x2={hx1 - 20} y2={by + 18} stroke={K.sw} strokeWidth={14} strokeLinecap="round" />
      </g> : null}
      <Braces x={brace.x} y={brace.y} w={brace.w} h={brace.h} p={braces} label="lock(|shared| { … })" />
      {S.on('br') ? <circle cx={brace.x + brace.w} cy={brace.y + brace.h / 2} r={22 + 8 * pulse(S, 'br', 20)} fill="none" stroke={C.gold} strokeWidth={3} opacity={1 - lin(S, 'br', 10, 20)} /> : null}
      {S.on('send') ? <g opacity={lin(S, 'send', 10)}>
        <line x1={hx0 + 40} y1={by + 24} x2={hx0 + 40} y2={by + 56} stroke={K.ink} strokeWidth={2} />
        <rect x={hx0 + 4} y={by + 56} width={74} height={30} rx={6} fill={C.panel} stroke={C.gold} strokeWidth={2} />
        <text x={hx0 + 41} y={by + 78} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={20} fill={C.gold}>Send</text>
      </g> : null}
      <Shelf x={100} y={shelfY} w={940} />
    </SvgL>
    {/* the raised part of foo's toque, wiped back at the closing brace */}
    {showFoo > 0 && wipe < 1 ? <Fx x={fx.x} y={fx.y} w={fx.w} h={fx.h} effects={[radialWipe({progress: wipe, startAngle: 0, center: centre, direction: 'clockwise', feather: 10})]}>
      <svg width={fx.w} height={fx.h} viewBox={`${fx.x} ${fx.y} ${fx.w} ${fx.h}`} style={{position: 'absolute', left: 0, top: 0, opacity: showFoo}}>
        <g transform={`translate(${fooX}, ${shelfY})`}><Toque level={ceil} num /></g>
      </svg>
    </Fx> : null}
    <Illus x={110} y={270} at={0} />
    <Lines x={1100} y={330} w={720} s={29} items={[
      {at: 't0', t: 'every task that lists a shared resource uses `lock`, even the highest', c: K.shared},
      {at: 'ex', t: 'the critical section is exactly the closure', c: C.gold},
      {at: 'send', t: 'shared types must be `Send`', c: C.gold},
    ]} />
  </>;
};

// ================================================================ S0307 Three at once
export const S0307: React.FC = () => {
  const S = useS();
  const code = LST('S3.7');
  const con = CONS('S3.7');
  const M = V.multilock;
  const apart = ez(S, 'tup', 24);
  const ticked = S.on('add', 10);
  const names = ['shared1', 'shared2', 'shared3'];
  const pan = {x: 1240, y: 640, w: 560};
  const nest = ['.lock(|s1| {', '    .lock(|s2| {', '        .lock(|s3| {'];
  return <>
    <Head>Three at once</Head>
    <Code x={90} y={190} w={1060} rows={16} s={21} code={code} hl={[
      {at: 'tup', a: lineOf(code, '(s1, s2, s3).lock'), sub: '(s1, s2, s3).lock(|s1, s2, s3|'},
      {at: 'add', a: lineOf(code, '*s1 += 1;'), b: lineOf(code, '*s3 += 1;')},
    ]} />
    <Console x={90} y={700} w={1060} cmd={con.cmd} s={22} rows={1} lines={con.lines.map(t => ({t, at: 'add', d: 12, who: K.sw}))} />
    <Lab x={90} y={810} s={22} c={C.dim} wt={500} o={lin(S, 'fn', 14)} style={{fontStyle: 'italic'}}>file <span style={{fontFamily: MONO, fontStyle: 'normal', color: C.text}}>mutlilock.rs</span>, run as <span style={{fontFamily: MONO, fontStyle: 'normal', color: C.text}}>multilock</span>: spelled as in the source</Lab>
    <SvgL>
      {/* three nesting bowls, each opened inside the last, drifting right and down */}
      {names.map((nm, i) => {
        const cx = 1330 + 110 * i, cy = 330 + 80 * i, w = 300 - 50 * i;
        return <g key={nm} opacity={1 - apart} transform={`translate(0, ${-80 * apart})`}>
          <path d={`M ${cx - w / 2} ${cy} A ${w / 2} ${w / 3} 0 0 0 ${cx + w / 2} ${cy} Z`} fill={K.steel} stroke={K.steelHi} strokeWidth={3} />
          <ellipse cx={cx} cy={cy} rx={w / 2} ry={14} fill="#2a3038" stroke={K.steelHi} strokeWidth={3} />
          <text x={cx} y={cy + 46} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={20} fill="#1d232b">{nm}</text>
        </g>;
      })}
      {nest.map((t, i) => <text key={i} x={1200 + 30 * i + 20 * Math.sin((S.f / 30 + i) * 0.8) * (1 - apart)} y={560 + 34 * i} fontFamily={MONO} fontWeight={700} fontSize={22} fill={rgba(C.gold, 0.8 * (1 - apart))}>{t}</text>)}
      {/* one sheet pan, three portions side by side */}
      {apart > 0 ? <g opacity={apart}>
        <rect x={pan.x} y={pan.y} width={pan.w} height={130} rx={10} fill={K.steelLo} stroke={K.steelHi} strokeWidth={3} />
        {names.map((nm, i) => {
          const px = pan.x + 30 + i * 180, slide = apart;
          return <g key={nm} transform={`translate(0, ${(1 - slide) * -200})`}>
            <rect x={px} y={pan.y + 20} width={140} height={90} rx={8} fill="#c9a06b" stroke="#8d6a43" strokeWidth={2} />
            <text x={px + 70} y={pan.y + 48} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={18} fill="#3a2a17">{`s${i + 1}`}</text>
            <text x={px + 70} y={pan.y + 96} textAnchor="middle" fontFamily={MONO} fontWeight={900} fontSize={36} fill="#1d1208" transform={`translate(0, ${-6 * pulse(S, 'add', 10, 10)})`}>{ticked ? M.after[i] : M.before[i]}</text>
          </g>;
        })}
      </g> : null}
      <Braces x={pan.x - 20} y={pan.y - 20} w={pan.w + 40} h={170} p={apart} label="(s1, s2, s3).lock(|s1, s2, s3| { … })" sw={4} />
    </SvgL>
    <Illus x={1600} y={196} at={0} />
  </>;
};
