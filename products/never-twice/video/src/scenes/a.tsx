import React from 'react';
import {Easing} from 'remotion';
import {C, FONT, MONO, In, Card, Chip, T, H, Svg, Arrow, Node, rgba, useS, Fill, interpolate, CL} from '../kit';
import {Gantt, Flow, Foot, Box} from '../lib';
import {Bug, Fence, BugCard, MeansIcon, MC, MNAME, Calendar, MapPins, Dial, Means} from '../motifs';

// ================================================================ 0 Cold open
export const S0001: React.FC = () => {
  const S = useS();
  const a0 = S.at('dial'), a1 = S.at('reset');
  const hand = interpolate(S.f, [a0, a1 + 20], [10, 250], CL);
  const handAtMiss = interpolate(S.at('miss'), [a0, a1 + 20], [10, 250], CL);
  const cmp = S.on('miss') ? handAtMiss - 9 : undefined;
  const blink = S.on('miss') && !S.on('reset') && Math.floor((S.f - S.at('miss')) / 8) % 2 === 0;
  const wd = S.on('miss') ? 1 - S.lin('miss', a1 - S.at('miss')) : 1;
  const flash = S.on('reset') ? interpolate(S.f - S.at('reset'), [0, 4, 18], [0, 1, 0.85], CL) : 0;
  return (
    <Fill>
      <In at="dial" x={100} y={120}><T s={34} w={700} c={C.dim} style={{letterSpacing: 3}}>29 OCTOBER</T><T s={58} w={800}>The first run on the real chip</T></In>
      <Dial cx={760} cy={640} r={290} hand={hand} compare={cmp} cmpColor={blink ? C.red : C.gold} label="time-base counter" />
      <In at="miss" x={1100} y={420} w={300}><T s={30} w={700} c={C.red}>compare set<br />just behind the hand</T></In>
      <In at="miss" d={10} x={1450} y={360} w={340} h={340} from="fade">
        <svg width={340} height={340}><circle cx={170} cy={170} r={130} fill="none" stroke={C.line} strokeWidth={22} />
          <circle cx={170} cy={170} r={130} fill="none" stroke={C.amber} strokeWidth={22} strokeDasharray={`${816.8 * wd} 900`} transform="rotate(-90 170 170)" strokeLinecap="round" /></svg>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={30} w={800} c={C.amber} center>watchdog</T></div>
      </In>
      <Fill style={{background: '#000', opacity: flash}} />
      {S.on('reset') ? <In at="reset" d={6} x={0} y={500} w={1920} from="fade"><T s={64} w={800} c={C.red} center>watchdog reset</T></In> : null}
    </Fill>
  );
};

export const S0002: React.FC = () => {
  const S = useS();
  const z = interpolate(S.f, [S.at('push'), S.at('push') + 34], [1, 1.55], {...CL, easing: Easing.inOut(Easing.cubic), output: 'perceptual-scale'} as any);
  const open = S.ease('hollow', 22);
  const hyps = ['arrivals as declared', 'times as measured', 'the run follows the machine', 'each lock taken once', 'pending bits as modelled'];
  const target = 3;
  const bx = 960, bw = 520, bh = 92, by0 = 960;
  const cy = by0 - target * (bh + 10) + bh / 2;
  return (
    <Fill>
      <In at="tower" x={100} y={120}><T s={34} w={700} c={C.dim} style={{letterSpacing: 3}}>4 DECEMBER</T><T s={58} w={800}>A proven theorem</T></In>
      <div style={{position: 'absolute', inset: 0, transformOrigin: `${bx + bw / 2}px ${cy}px`, transform: `scale(${z})`}}>
        <In at="tower" x={bx - 40} y={by0 - hyps.length * (bh + 10) - 170} w={bw + 80} h={150} from="pop">
          <Card color={C.green} pad="16px 24px"><div style={{display: 'flex', alignItems: 'center', gap: 20}}><T s={84} w={800} c={C.green}>✓</T><T s={26} w={700}>every Job finishes<br />by its deadline</T></div></Card>
        </In>
        {hyps.map((h, i) => {
          const y = by0 - (i + 1) * (bh + 10) + 10;
          const isT = i === target;
          return (
            <In key={h} at="tower" d={4 + i * 4} x={bx} y={y} w={bw} h={bh} from="up">
              <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 14, background: isT && S.on('push') ? rgba(C.red, 0.12) : C.panel2, border: `2.5px solid ${isT && S.on('push') ? C.red : C.line}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 18px', boxSizing: 'border-box', overflow: 'hidden'}}>
                <span style={{fontSize: 30}}>🔒</span><T s={24} w={600} c={isT && S.on('push') ? C.red : C.text}>{h}</T>
                {isT ? <div style={{position: 'absolute', inset: 0, background: '#05070d', clipPath: `inset(0 ${100 - open * 100}% 0 0)`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={20} w={700} c={C.dim}>no run satisfies this</T></div> : null}
              </div>
            </In>
          );
        })}
      </div>
    </Fill>
  );
};

export const S0003: React.FC = () => {
  const S = useS();
  return (
    <Fill>
      <Calendar at="axis" dots="dots" dur={55} open="open" y={700} />
      <In at="dots" d={30} x={100} y={760 + 70} w={1720}><T s={44} w={800} center><span style={{color: C.red}}>116</span> defects found and fixed</T></In>
      <In at="open" x={1500} y={420} w={340}><T s={30} w={700} c={C.amber}>11 still open</T></In>
      <In at="q" x={100} y={160} w={1720}><T s={52} w={800} center>How was each one found, and what stops it coming back?</T></In>
    </Fill>
  );
};

export const S0004: React.FC = () => {
  const S = useS();
  const p = S.sp('title', 0, {damping: 14});
  const line = S.ease('title', 30, 10);
  return (
    <Fill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', opacity: Math.min(1, p * 1.4), transform: `scale(${0.9 + 0.1 * p})`}}>
        <T s={150} w={800} center lh={1}>Never <span style={{color: C.green}}>Twice</span></T>
        <T s={36} w={500} c={C.dim} center style={{marginTop: 56}}>116 defects in a verified real-time kernel:<br />how each was found, and what stops it coming back</T>
      </div>
      <Svg>
        {Array.from({length: 40}, (_, i) => <circle key={i} cx={interpolate(line, [0, 1], [660 + (i * 37) % 600 - 0, 560 + i * 20])} cy={interpolate(line, [0, 1], [700 + ((i * 53) % 160), 528])} r={6} fill={C.red} opacity={1 - line * 0.6} />)}
        <line x1={560} y1={528} x2={560 + 800 * line} y2={528} stroke={C.red} strokeWidth={6} strokeLinecap="round" />
      </Svg>
      <Fence x={998} y={372} w={390} h={156} at="title" d={30} />
    </Fill>
  );
};

// ================================================================ 1 IronOxide in two minutes: one world, a camera between regions
const CELLS = ['kernel', 'walls', 'build', 'proofs', 'rig', 'pace'] as const;
type Cell = typeof CELLS[number];
const CELL_T: Record<Cell, [string, string]> = {kernel: ['Tasks and Jobs', C.blue], walls: ['Partitions', C.violet], build: ['From declaration to binary', C.gold], proofs: ['Four provers', '#8a9cff'], rig: ['The rig', C.slate], pace: ['The second user', '#d58fe0']};
const cellXY = (c: Cell) => { const i = CELLS.indexOf(c); return [(i % 3) * 1920, Math.floor(i / 3) * 1080]; };
/** A static card standing in for a region the camera is not looking at. */
const StaticCell: React.FC<{c: Cell}> = ({c}) => (
  <div style={{position: 'absolute', inset: 120, borderRadius: 40, border: `4px solid ${rgba(CELL_T[c][1], 0.5)}`, background: rgba(CELL_T[c][1], 0.06), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <T s={90} w={800} c={CELL_T[c][1]}>{CELL_T[c][0]}</T>
  </div>
);
/** The world: six regions of 1920×1080. The camera pans from the previous region to this one at the start of the scene. */
const World: React.FC<{cell: Cell; from?: Cell; children: React.ReactNode}> = ({cell, from, children}) => {
  const S = useS();
  const p = from ? S.ease(0, 26) : 1;
  const [x1, y1] = cellXY(cell), [x0, y0] = from ? cellXY(from) : [x1, y1];
  const cx = x0 + (x1 - x0) * p, cy = y0 + (y1 - y0) * p;
  return (
    <Fill style={{overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 5760, height: 2160, transform: `translate(${-cx}px, ${-cy}px)`}}>
        {CELLS.map(c => {
          const [x, y] = cellXY(c);
          return <div key={c} style={{position: 'absolute', left: x, top: y, width: 1920, height: 1080}}>{c === cell ? children : <StaticCell c={c} />}</div>;
        })}
      </div>
    </Fill>
  );
};

export const S0101: React.FC = () => (
  <World cell="kernel">
    <H color={C.blue} sub="a Cortex-M4 microcontroller, the nRF52840">IronOxide</H>
    <Gantt x={100} y={380} w={1720} t0={0} t1={30} rowH={150} lw={240} ticks={[0, 10, 20, 30]} rows={[{t: 'a Task', sub: 'released every 10 ms', c: C.blue}]}
      bars={[{row: 0, a: 0, b: 4, at: 'job', c: C.blue, t: 'Job'}, {row: 0, a: 10, b: 14, at: 'job', d: 20, c: C.blue, t: 'Job'}, {row: 0, a: 20, b: 24, at: 'job', d: 40, c: C.blue, t: 'Job'}]}
      marks={[{row: 0, t: 0, kind: 'rel', at: 'rel', label: 'Release'}, {row: 0, t: 10, kind: 'rel', at: 'rel', d: 6}, {row: 0, t: 20, kind: 'rel', at: 'rel', d: 12}, {row: 0, t: 8, kind: 'dl', at: 'dl', label: 'deadline', c: C.gold}, {row: 0, t: 18, kind: 'dl', at: 'dl', d: 8, c: C.gold}, {row: 0, t: 28, kind: 'dl', at: 'dl', d: 16, c: C.gold}]} />
    <Box at="dl" d={40} x={100} y={760} w={840} c={C.gold} s={30} k="Budget">the most processor time one Job may use</Box>
    <Box at="job" d={10} x={980} y={760} w={840} c={C.blue} s={30} k="Job">one run of a Task, to completion</Box>
  </World>
);

export const S0102: React.FC = () => {
  const S = useS();
  const tilt = 55 * S.ease('tilt', 26) * (1 - S.ease('flat', 26));
  const rise = S.ease('walls', 30) * (1 - S.ease('flat', 26));
  const regs: [string, string, number][] = [['Kernel', C.amber, 300], ['Partition A', C.blue, 360], ['Partition B', C.violet, 360], ['Partition C', C.teal, 360]];
  let x = 0;
  return (
    <World cell="walls" from="kernel">
      <H color={C.violet} sub="each in its own memory, walled off by the memory protection unit">Partitions</H>
      <div style={{position: 'absolute', left: 160, top: 420, width: 1600, height: 300, perspective: 1600}}>
        <div style={{position: 'relative', width: '100%', height: '100%', transformStyle: 'preserve-3d', transform: `rotateX(${tilt}deg)`}}>
          {regs.map(([t, c, w], i) => { const left = x; x += w + 30; return (
            <div key={t} style={{position: 'absolute', left, top: 0, width: w, height: 300, transformStyle: 'preserve-3d'}}>
              <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: rgba(c, 0.12), border: `3px solid ${rgba(c, 0.4)}`}} />
              <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: rgba(c, 0.32), border: `3px solid ${c}`, transform: `translateZ(${120 * rise}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 ${30 * rise}px 40px rgba(0,0,0,${0.5 * rise})`}}><T s={34} w={800}>{t}</T></div>
            </div>); })}
        </div>
      </div>
      <Box at="flat" d={10} x={460} y={820} w={1000} c={C.red} s={30} k="If a fault escalates">the safe state: nothing more is released</Box>
    </World>
  );
};

export const S0103: React.FC = () => {
  const S = useS();
  const pan = interpolate(S.f, [S.at('decl'), S.at('an') + 30], [0, 640], {...CL, easing: Easing.inOut(Easing.sin)});
  const st: [string, string, string, string][] = [['decl', 'Declaration', 'one source', C.gold], ['gen', 'Generator', 'tables and code', C.gold], ['bin', 'One binary', 'compiled and linked', C.slate], ['chk', 'Two checkers', 'read the binary back', '#c3a6ff'], ['an', 'Analyzer', 'worst-case response times', C.gold]];
  return (
    <World cell="build" from="walls">
      <H color={C.gold} sub="everything starts from one declaration">The build</H>
      <div style={{position: 'absolute', left: 0, top: 0, width: 2600, height: 1080, transform: `translateX(${-pan}px)`}}>
        {st.map(([cue, t, sub, c], i) => {
          const lit = S.on(cue) ? 1 : 0.25;
          return (
            <React.Fragment key={cue}>
              <div style={{position: 'absolute', left: 140 + i * 480, top: 460, width: 380, height: 220, opacity: lit, transform: `scale(${0.92 + 0.08 * S.sp(cue)})`}}><Node color={c} s={40} sub={sub} subS={26}>{t}</Node></div>
              {i ? <Svg><Arrow x1={140 + i * 480 - 92} y1={570} x2={140 + i * 480 - 8} y2={570} at={cue} color={c} w={6} /></Svg> : null}
            </React.Fragment>
          );
        })}
      </div>
    </World>
  );
};

export const S0104: React.FC = () => {
  const S = useS();
  const tools: [string, string, string, string][] = [['verus', 'Verus', 'proves the Rust source', '#5ec4b6'], ['lean', 'Aeneas → Lean', 'proves the compiled code again', '#8a9cff'], ['kani', 'Kani', 'checks compiled code bit for bit, at one size', '#f0a35e'], ['cre', 'Creusot', 'proves the application code', '#d58fe0']];
  return (
    <World cell="proofs" from="build">
      <H color="#8a9cff" sub="mutants check that each proof rejects what it should">Four provers</H>
      {tools.map(([cue, t, sub, c], i) => {
        const deal = S.sp('deal', i * 6, {damping: 16});
        const flip = S.ease(cue, 18);
        const x = 100 + i * 436, y = 400;
        const sx = interpolate(deal, [0, 1], [860, x]);
        return (
          <div key={cue} style={{position: 'absolute', left: sx, top: y + (1 - deal) * 200, width: 412, height: 440, perspective: 1400, opacity: Math.min(1, deal * 2)}}>
            <div style={{position: 'relative', width: '100%', height: '100%', transformStyle: 'preserve-3d', transform: `rotateY(${180 - 180 * flip}deg)`}}>
              <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', borderRadius: 24, border: `3px solid ${c}`, background: `linear-gradient(180deg, ${rgba(c, 0.25)}, ${C.panel})`, padding: 30, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 20}}>
                <T s={46} w={800} c={c}>{t}</T><T s={30} w={500}>{sub}</T>
              </div>
              <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', borderRadius: 24, border: `3px solid ${C.line}`, background: `repeating-linear-gradient(45deg, ${C.panel2} 0 18px, ${C.panel} 18px 36px)`}} />
            </div>
          </div>
        );
      })}
    </World>
  );
};

export const S0105: React.FC = () => {
  const boards = [['Target', 260], ['Stimulus', 700], ['Spare', 1140]] as const;
  return (
    <World cell="rig" from="proofs">
      <H color={C.slate} sub="three boards, debug probes, a logic analyzer">The rig</H>
      {boards.map(([t, x], i) => (
        <In key={t} at="boards" d={i * 7} x={x} y={430} w={360} h={220} from="down">
          <div style={{width: '100%', height: '100%', borderRadius: 18, background: '#1c3a2a', border: `3px solid ${rgba(C.green, 0.5)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 24px 40px rgba(0,0,0,0.5)'}}><T s={34} w={800}>{t}</T></div>
        </In>
      ))}
      <In at="wires" x={1540} y={420} w={260} h={240} from="down"><Node color={C.slate} s={30} sub="8 channels">Logic analyzer</Node></In>
      <Svg>
        <Arrow x1={620} y1={540} x2={700} y2={540} at="wires" d={6} color={C.gold} w={6} head={false} />
        <Arrow x1={440} y1={650} x2={1660} y2={680} at="wires" d={12} color={C.teal} w={5} head={false} bend={-90} />
        {[260, 700, 1140].map((x, i) => <Arrow key={x} x1={x + 180} y1={430} x2={x + 180} y2={372} at="wires" d={20 + i * 4} color={C.dim} w={4} head={false} />)}
      </Svg>
      {[260, 700, 1140].map((x, i) => <In key={x} at="wires" d={24 + i * 4} x={x + 110} y={320} w={140} h={52} from="pop"><Node color={C.slate} s={22}>probe</Node></In>)}
    </World>
  );
};

export const S0106: React.FC = () => {
  const S = useS();
  const p = S.lin('trace', 120);
  const W = 1500, x0 = 210;
  const beats = [0.08, 0.3, 0.52, 0.74, 0.95];
  return (
    <World cell="pace" from="rig">
      <H color="#d58fe0" sub="a pacemaker pulse generator on the kernel">The second user</H>
      <Svg>
        <defs><clipPath id="rev"><rect x={x0} y={300} width={W * p} height={500} /></clipPath></defs>
        {[['sensed beats', 470, C.teal], ['paces', 690, '#d58fe0']].map(([t, y, c]) => <text key={t as string} x={x0 - 20} y={(y as number) + 8} fill={c as string} fontFamily={FONT} fontWeight={700} fontSize={26} textAnchor="end">{t}</text>)}
        <g clipPath="url(#rev)">
          <path d={`M${x0} 470 ` + beats.map(b => `L${x0 + W * b - 30} 470 L${x0 + W * b - 10} 400 L${x0 + W * b + 10} 520 L${x0 + W * b + 26} 470`).join(' ') + ` L${x0 + W} 470`} fill="none" stroke={C.teal} strokeWidth={5} />
          <path d={`M${x0} 690 ` + [0.19, 0.63].map(b => `L${x0 + W * b} 690 L${x0 + W * b} 620 L${x0 + W * b + 8} 620 L${x0 + W * b + 8} 690`).join(' ') + ` L${x0 + W} 690`} fill="none" stroke="#d58fe0" strokeWidth={5} />
        </g>
      </Svg>
      <In at="cap" x={100} y={820} w={1720}><T s={36} w={700} c={C.dim} center>a test application, not a medical device</T></In>
    </World>
  );
};

export const S0107: React.FC = () => {
  const S = useS();
  const z = interpolate(S.f, [S.at('pull'), S.at('pull') + 40], [1, 1 / 3], {...CL, easing: Easing.inOut(Easing.cubic), output: 'perceptual-scale'} as any);
  const [px, py] = cellXY('pace');
  const t = S.ease('pull', 40);
  const cx = px + 960 + (2880 - (px + 960)) * t, cy = py + 540 + (1080 - (py + 540)) * t;
  const mapIn = S.lin('pull', 20, 70);
  return (
    <Fill style={{overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 5760, height: 2160, transformOrigin: '0 0', transform: `translate(960px, 540px) scale(${z}) translate(${-cx}px, ${-cy}px)`, opacity: 1 - mapIn}}>
        {CELLS.map(c => { const [x, y] = cellXY(c); return <div key={c} style={{position: 'absolute', left: x, top: y, width: 1920, height: 1080}}><StaticCell c={c} /></div>; })}
      </div>
      {mapIn > 0 ? <div style={{position: 'absolute', inset: 0, opacity: mapIn}}><MapPins at="pull" /></div> : null}
      <In at="pull" d={80} x={100} y={900} w={1720}><T s={36} w={700} center>Built in about two months. Here is what went wrong in it.</T></In>
    </Fill>
  );
};

// ================================================================ 2 Reading a bug
export const S0201: React.FC = () => {
  const S = useS();
  const bins: [string, string][] = [['flight code that misbehaved', C.amber], ['a tool that accepted what it should refuse', C.gold], ['a statement false, or saying nothing', '#8a9cff'], ['a check that passed for the wrong reason', '#c3a6ff']];
  const drop = (i: number) => S.sp('bins', 14 + i * 16, {damping: 14});
  const grey = S.on('grey') ? S.ease('grey', 40) : 0;
  return (
    <Fill>
      <H color={C.red} sub="something that was wrong, and was then changed">What counts as a defect</H>
      {bins.map(([t, c], i) => (
        <React.Fragment key={t}>
          <In at="bins" d={i * 3} x={100 + i * 436} y={640} w={412} h={300} from="up">
            <div style={{width: '100%', height: '100%', borderRadius: '0 0 24px 24px', border: `3px solid ${c}`, borderTop: `10px solid ${c}`, background: rgba(c, 0.08), padding: '120px 22px 0', boxSizing: 'border-box'}}><T s={27} w={700} center>{t}</T></div>
          </In>
          <div style={{position: 'absolute', left: 176 + i * 436, top: interpolate(drop(i), [0, 1], [300, 600]), width: 260, height: 90, opacity: S.on('bins', 14 + i * 16) ? 1 : 0}}>
            <div style={{width: '100%', height: '100%', borderRadius: 14, background: C.panel2, border: `2px solid ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10}}><Bug s={44} /><T s={22} w={700}>a defect</T></div>
          </div>
        </React.Fragment>
      ))}
      {['tuning a Budget', 'accepted margin'].map((t, i) => {
        if (!S.on('grey', i * 6)) return null;
        const g = S.ease('grey', 40, i * 6);
        const bx = 520 + i * 760;
        const x = bx + g * (1500 - bx + 300), y = 340 + 260 * Math.sin(Math.min(1, g * 1.6) * Math.PI) * 0.6 - 120 * g;
        return <div key={t} style={{position: 'absolute', left: x, top: y, width: 300, height: 80, borderRadius: 14, background: '#2a2f40', border: '2px solid #6f7896', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 1 - Math.max(0, g - 0.75) * 4}}><T s={26} w={700} c="#a3abc4">{t}</T></div>;
      })}
      {grey > 0.5 ? <In at="grey" d={30} x={100} y={300} w={1720}><T s={30} w={600} c={C.dim}>not counted: tuning after a measurement, and margins that were accepted</T></In> : null}
    </Fill>
  );
};

export const S0202: React.FC = () => (
  <Fill>
    <H color={C.red} sub="four parts, written down for every defect">The record of a defect</H>
    <BugCard x={360} y={300} w={1200} h={560} id="K-00" date="dd Mmm" means="R" t="A defect, in one line"
      rows={{found: 'how it was found', what: 'what it was', fixed: 'how it was corrected', fence: 'what would catch it if it came back'}}
      at={{card: 'card', found: 'card', what: 'card', fixed: 'card', fence: 'fence'}} s={30} />
    <Fence x={340} y={280} w={1240} h={600} at="fence" d={8} />
    <In at="fence" d={50} x={100} y={920} w={1720}><T s={30} w={600} c={C.dim} center>a proof · a planted mutant · a test · a rig step · or nothing yet, and then the record says so</T></In>
  </Fill>
);

export const S0203: React.FC = () => {
  const S = useS();
  const ks: Means[] = ['R', 'A', 'P', 'J', 'S', 'U'];
  const cues = ['run', 'read', 'proof', 'job', 'search', 'user'];
  let step = 0;
  cues.forEach((c, i) => { if (S.on(c)) step = i + S.ease(c, 18) - 1 + 1 - (S.on(c) ? 0 : 1); });
  let rot = 0;
  cues.forEach((c, i) => { if (S.on(c)) rot = i - 1 + S.ease(c, 18); });
  const turnIn = S.sp('turn');
  return (
    <Fill>
      <H color={C.slate} sub="the first means that showed each defect">Six ways defects were found</H>
      {ks.map((k, i) => {
        const a = ((i - rot) / ks.length) * 2 * Math.PI;
        const x = 960 + 560 * Math.sin(a), z = Math.cos(a);
        const sc = 0.55 + 0.45 * (z + 1) / 2;
        const front = z > 0.95;
        return (
          <div key={k} style={{position: 'absolute', left: x - 130 * sc, top: 640 - 130 * sc - 170 * (1 - z) / 2 * 1.6, width: 260 * sc, zIndex: Math.round(z * 100) + 100, opacity: (0.25 + 0.75 * (z + 1) / 2) * Math.min(1, turnIn * 1.5), textAlign: 'center'}}>
            <div style={{display: 'flex', justifyContent: 'center'}}><MeansIcon k={k} s={180 * sc} /></div>
            {front && S.on(cues[i]) ? <T s={34} w={800} c={MC[k]} center style={{marginTop: 10}}>{MNAME[k]}</T> : null}
          </div>
        );
      })}
    </Fill>
  );
};

export const S0204: React.FC = () => {
  const S = useS();
  const d = interpolate(S.f, [S.at('step'), S.at('step') + 70], [0, 61], {...CL, posterize: 3} as any);
  const x = 140 + (d / 61) * 1640;
  return (
    <Fill>
      <H color={C.slate} sub="roughly the order things were found">From October to December</H>
      <Calendar at="axis" y={640} />
      {S.on('step') ? <Svg><line x1={x} y1={520} x2={x} y2={660} stroke={C.gold} strokeWidth={6} /><circle cx={x} cy={520} r={12} fill={C.gold} /></Svg> : null}
    </Fill>
  );
};
