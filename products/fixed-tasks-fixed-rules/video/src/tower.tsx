// Fixed Tasks, Fixed Rules: this video's own pieces. The recurring bell tower (a Ravenscar program in
// cross-section: each task a bell with its own ringer, floors as priorities, the tower clock as the real-time
// clock, shared state as a locked lever box with a painted ceiling line, interrupts as a bell-pull worked from the
// street), marks, error cards, and the real listings from the PDF (with their page tags).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In} from './kit';
import {Pane, Txt, PL} from './pat';
type K = string | number;

/** Series palette, by meaning (shared by the three Ravenscar videos). */
export const R = {task: C.blue, po: C.teal, ann: C.violet, prio: C.gold, irq: C.orange, bad: C.red, ok: C.green, time: C.slate};
export const STONE = '#2a2f3a';
export const LINE = '#8b94a8';
export const BRONZE = '#c9a35a';

// ---------------------------------------------------------------- the tower (SVG, local units 560 × 880)
export const TW = 560, TH = 880;
/** Floor levels (local y): three ringing floors and the ground. */
export const FLOOR_Y = [420, 560, 700, 850];
export type BellSpec = {x: number; floor: number; swing?: number; c?: string; stopped?: boolean; o?: number; ringer?: boolean; tag?: string; ropeCut?: boolean; bellO?: number; ropeO?: number; dashed?: boolean};

/** The tower shell. Children are SVG, in local units. tick: clock hand angle (deg). floors: gold priority labels. */
export const Tower: React.FC<{x: number; y: number; s?: number; o?: number; tick?: number; floors?: (string | null)[]; bells?: BellSpec[]; walls?: number; children?: React.ReactNode; street?: boolean; hooks?: number[]}> =
  ({x, y, s = 1, o = 1, tick = 0, floors = [], bells = [], walls = 1, children, street = true, hooks = []}) => (
    <div style={{position: 'absolute', left: x, top: y, width: TW * s, height: TH * s, opacity: o, color: C.text}}>
      <svg width={TW * s} height={TH * s} viewBox={`0 0 ${TW} ${TH}`} style={{overflow: 'visible'}}>
        {/* street */}
        {street ? <line x1={-140} y1={850} x2={TW + 160} y2={850} stroke={LINE} strokeWidth={3} opacity={0.6} /> : null}
        {/* walls and roof */}
        <g opacity={walls}>
          <rect x={50} y={150} width={460} height={700} fill={rgba(STONE, 0.55)} stroke={LINE} strokeWidth={3} />
          <polygon points="26,152 280,26 534,152" fill={rgba(STONE, 0.8)} stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
          {/* louvres in the bell chamber */}
          {[0, 1, 2, 3, 4].map(i => (
            <React.Fragment key={i}>
              <line x1={42} y1={190 + i * 26} x2={62} y2={202 + i * 26} stroke={LINE} strokeWidth={3} />
              <line x1={498} y1={202 + i * 26} x2={518} y2={190 + i * 26} stroke={LINE} strokeWidth={3} />
            </React.Fragment>
          ))}
        </g>
        {/* the clock */}
        <circle cx={280} cy={104} r={32} fill="#11141a" stroke={R.time} strokeWidth={3} />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => {
          const a = (i / 12) * Math.PI * 2;
          return <line key={i} x1={280 + Math.sin(a) * 25} y1={104 - Math.cos(a) * 25} x2={280 + Math.sin(a) * 29} y2={104 - Math.cos(a) * 29} stroke={R.time} strokeWidth={2} />;
        })}
        <line x1={280} y1={104} x2={280 + Math.sin((tick * Math.PI) / 180) * 22} y2={104 - Math.cos((tick * Math.PI) / 180) * 22} stroke={C.text} strokeWidth={3} strokeLinecap="round" />
        <line x1={280} y1={104} x2={280 + Math.sin((tick * Math.PI) / 2160) * 14} y2={104 - Math.cos((tick * Math.PI) / 2160) * 14} stroke={C.text} strokeWidth={4} strokeLinecap="round" />
        {/* bell frame */}
        <rect x={84} y={172} width={392} height={12} rx={3} fill={BRONZE} opacity={0.75} />
        <line x1={96} y1={184} x2={84} y2={320} stroke={BRONZE} strokeWidth={5} opacity={0.6} />
        <line x1={464} y1={184} x2={476} y2={320} stroke={BRONZE} strokeWidth={5} opacity={0.6} />
        {/* floors */}
        {FLOOR_Y.slice(0, 3).map((fy, i) => (
          <line key={i} x1={50} y1={fy} x2={510} y2={fy} stroke={LINE} strokeWidth={2.5} opacity={0.7} />
        ))}
        {floors.map((lab, i) => lab ? (
          <text key={'l' + i} x={36} y={FLOOR_Y[i] - 8} textAnchor="end" fill={R.prio} fontFamily={MONO} fontSize={26} fontWeight={800}>{lab}</text>
        ) : null)}
        {hooks.map(hx => <Hook key={hx} x={hx} />)}
        {bells.map((b, i) => <BellG key={i} {...b} />)}
        {children}
      </svg>
    </div>
  );

/** An empty hook on the frame, where a bell could hang. */
export const Hook: React.FC<{x: number; c?: string}> = ({x, c = BRONZE}) => (
  <path d={`M ${x} 184 L ${x} 200 Q ${x} 214 ${x + 10} 210`} fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" />
);

/** The bell outline (local, pivot at 0,0). */
const BELL_D = 'M -8 2 L 8 2 L 10 10 C 30 14 30 50 36 66 L 40 74 L -40 74 L -36 66 C -30 50 -30 14 -10 10 Z';

/** One bell, its rope and its ringer. The bell swings about the frame; the rope runs down to the ringer's floor. */
export const BellG: React.FC<BellSpec> = ({x, floor, swing = 0, c = R.task, stopped, o = 1, ringer = true, tag, ropeCut, bellO = 1, ropeO = 1, dashed}) => {
  const fy = FLOOR_Y[floor];
  const handY = fy - 44;
  return (
    <g opacity={o}>
      <g transform={`translate(${x} 184) rotate(${swing})`} opacity={bellO}>
        <path d={BELL_D} fill={dashed ? 'none' : rgba(c, stopped ? 0.12 : 0.28)} stroke={stopped ? C.dim : c} strokeWidth={3.5} strokeLinejoin="round" strokeDasharray={dashed ? '8 7' : undefined} />
        {dashed ? null : <circle cx={0} cy={78} r={7} fill={stopped ? C.dim : c} />}
      </g>
      <g opacity={ropeO}>
      {/* rope */}
      {ropeCut ? (
        <>
          <line x1={x} y1={262} x2={x} y2={(262 + handY) / 2} stroke={BRONZE} strokeWidth={3} />
          <path d={`M ${x} ${(262 + handY) / 2 + 14} q 8 12 -2 26`} fill="none" stroke={C.red} strokeWidth={3} />
        </>
      ) : <line x1={x} y1={262} x2={x} y2={handY} stroke={BRONZE} strokeWidth={3} />}
      {ringer ? <Ringer x={x + 14} floorY={fy} c={stopped ? C.dim : c} reach={-14} /> : null}
      </g>
      {tag ? <text x={x} y={fy - 96} textAnchor="middle" fill={c} fontFamily={FONT} fontSize={22} fontWeight={800}>{tag}</text> : null}
    </g>
  );
};

/** A ringer standing on a floor. reach: hand offset (local x) from the body. */
export const Ringer: React.FC<{x: number; floorY: number; c?: string; reach?: number; reachY?: number; o?: number}> = ({x, floorY, c = R.task, reach = -14, reachY = -44, o = 1}) => (
  <g opacity={o}>
    <circle cx={x} cy={floorY - 66} r={10} fill="none" stroke={c} strokeWidth={3} />
    <line x1={x} y1={floorY - 56} x2={x} y2={floorY - 24} stroke={c} strokeWidth={3} />
    <line x1={x} y1={floorY - 24} x2={x - 9} y2={floorY} stroke={c} strokeWidth={3} />
    <line x1={x} y1={floorY - 24} x2={x + 9} y2={floorY} stroke={c} strokeWidth={3} />
    <line x1={x} y1={floorY - 48} x2={x + reach} y2={floorY + reachY} stroke={c} strokeWidth={3} strokeLinecap="round" />
  </g>
);

/** The lever box: shared, protected state with a single handle and a lock. ceiling: painted line height (local y). */
export const LeverBox: React.FC<{x: number; y: number; label?: string; ceilingY?: number; ceilingLabel?: string; ceilC?: string; held?: number; lockNum?: string; o?: number; c?: string}> =
  ({x, y, label, ceilingY, ceilingLabel, ceilC = R.prio, held = 0, lockNum, o = 1, c = R.po}) => (
    <g opacity={o}>
      {ceilingY !== undefined ? (
        <>
          <line x1={x - 50} y1={ceilingY} x2={x + 120} y2={ceilingY} stroke={ceilC} strokeWidth={3} strokeDasharray="10 7" />
          {ceilingLabel ? <text x={x + 124} y={ceilingY + 7} fill={ceilC} fontFamily={MONO} fontSize={20} fontWeight={800}>{ceilingLabel}</text> : null}
        </>
      ) : null}
      <rect x={x} y={y} width={72} height={56} rx={6} fill={rgba(c, 0.2)} stroke={c} strokeWidth={3} />
      <line x1={x + 36} y1={y} x2={x + 36 + 18 * (1 - 2 * held)} y2={y - 26} stroke={c} strokeWidth={4} strokeLinecap="round" />
      <circle cx={x + 36 + 18 * (1 - 2 * held)} cy={y - 28} r={5} fill={c} />
      {/* lock */}
      <rect x={x + 26} y={y + 22} width={20} height={16} rx={3} fill={c} />
      <path d={`M ${x + 30} ${y + 22} v -6 a 6 6 0 0 1 12 0 v 6`} fill="none" stroke={c} strokeWidth={3} />
      {lockNum ? <text x={x + 36} y={y + 52} textAnchor="middle" fill={R.prio} fontFamily={MONO} fontSize={14} fontWeight={800}>{lockNum}</text> : null}
      {label ? <text x={x + 36} y={y + 80} textAnchor="middle" fill={c} fontFamily={FONT} fontSize={18} fontWeight={700}>{label}</text> : null}
    </g>
  );

/** A small private cupboard on a floor. */
export const Cupboard: React.FC<{x: number; floorY: number; label?: string; o?: number; c?: string}> = ({x, floorY, label, o = 1, c = C.slate}) => (
  <g opacity={o}>
    <rect x={x} y={floorY - 54} width={52} height={54} rx={3} fill={rgba(c, 0.14)} stroke={c} strokeWidth={2.5} />
    <line x1={x + 26} y1={floorY - 54} x2={x + 26} y2={floorY} stroke={c} strokeWidth={2} />
    <circle cx={x + 21} cy={floorY - 27} r={2.5} fill={c} /><circle cx={x + 31} cy={floorY - 27} r={2.5} fill={c} />
    {label ? <text x={x + 26} y={floorY - 62} textAnchor="middle" fill={c} fontFamily={FONT} fontSize={16} fontWeight={700}>{label}</text> : null}
  </g>
);

/** The street bell-pull: a cord hanging outside the right wall, worked from the street (an interrupt). pull 0..1 */
export const BellPull: React.FC<{pull?: number; o?: number; label?: string}> = ({pull = 0, o = 1, label}) => (
  <g opacity={o}>
    <line x1={510} y1={250} x2={560} y2={250} stroke={R.irq} strokeWidth={3} />
    <line x1={560} y1={250} x2={560} y2={760 + 30 * pull} stroke={R.irq} strokeWidth={3} strokeDasharray="9 6" />
    <rect x={550} y={760 + 30 * pull} width={20} height={34} rx={8} fill={rgba(R.irq, 0.3)} stroke={R.irq} strokeWidth={3} />
    {label ? <text x={575} y={830} fill={R.irq} fontFamily={FONT} fontSize={18} fontWeight={700}>{label}</text> : null}
  </g>
);

/** A brass counter on the wall: a plain shared variable (atomic, or unprotected). */
export const Counter: React.FC<{x: number; y: number; val?: string; o?: number; c?: string; r?: number}> = ({x, y, val = '0', o = 1, c = BRONZE, r = 34}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill="#14110c" stroke={c} strokeWidth={4} />
    <text x={x} y={y + r * 0.32} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={r * 0.9} fontWeight={800}>{val}</text>
  </g>
);
/** A small flag on a hook: a suspension object. up: raised (True). */
export const FlagHook: React.FC<{x: number; y: number; up?: number; o?: number; c?: string}> = ({x, y, up = 0, o = 1, c = R.po}) => (
  <g opacity={o}>
    <path d={`M ${x} ${y} q 0 -12 10 -12`} fill="none" stroke={LINE} strokeWidth={3} />
    <line x1={x} y1={y} x2={x} y2={y + 70} stroke={LINE} strokeWidth={3} />
    <path d={`M ${x} ${y + 40 - 30 * up} l 34 8 l -34 8 z`} fill={rgba(c, 0.5)} stroke={c} strokeWidth={2.5} />
  </g>
);
/** Scaffolding: a section of the tower still being rigged. */
export const Scaffold: React.FC<{x: number; y: number; w: number; h: number; c?: string; o?: number}> = ({x, y, w, h, c = LINE, o = 1}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={c} strokeWidth={2.5} strokeDasharray="7 6" />
    {Array.from({length: Math.floor(w / 40)}, (_, i) => <line key={i} x1={x + i * 40} y1={y + h} x2={x + i * 40 + 40} y2={y} stroke={c} strokeWidth={1.6} opacity={0.6} />)}
  </g>
);

// ---------------------------------------------------------------- marks
export const Tick: React.FC<{size?: number; c?: string}> = ({size = 48, c = C.green}) => (
  <svg width={size} height={size} viewBox="0 0 52 52" style={{display: 'block'}}><circle cx={26} cy={26} r={22} fill={rgba(c, 0.18)} stroke={c} strokeWidth={4} /><path d="M15 27 L23 35 L38 18" fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Cross: React.FC<{size?: number; c?: string}> = ({size = 48, c = C.red}) => (
  <svg width={size} height={size} viewBox="0 0 52 52" style={{display: 'block'}}><circle cx={26} cy={26} r={22} fill={rgba(c, 0.18)} stroke={c} strokeWidth={4} /><path d="M17 17 L35 35 M35 17 L17 35" fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" /></svg>
);
export const Verdict: React.FC<{ok: boolean; text: string; s?: number}> = ({ok, text, s = 28}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 12, color: C.text}}>
    {ok ? <Tick size={s * 1.6} /> : <Cross size={s * 1.6} />}
    <div style={{fontFamily: FONT, fontSize: s, fontWeight: 700, color: ok ? C.green : C.red, whiteSpace: 'nowrap'}}>{text}</div>
  </div>
);
/** A small rounded tag. */
export const Chip: React.FC<{c?: string; s?: number; mono?: boolean; children?: React.ReactNode; style?: React.CSSProperties}> = ({c = C.teal, s = 22, mono, children, style}) => (
  <div style={{display: 'inline-block', padding: `${s * 0.28}px ${s * 0.6}px`, borderRadius: 9, border: `2px solid ${c}`, background: rgba(c, 0.14), fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: 700, color: C.text, whiteSpace: 'nowrap', ...style}}>{children}</div>
);
/** Small italic label for invented things or corrections. */
export const Small: React.FC<{x: number; y: number; at?: K; d?: number; c?: string; out?: K; children?: React.ReactNode}> = ({x, y, at = 0, d = 0, c = C.dim, out, children}) => (
  <In at={at} d={d} out={out} x={x} y={y} from="fade"><div style={{fontFamily: MONO, fontSize: 19, color: c, whiteSpace: 'nowrap'}}>{children}</div></In>
);
/** A run-time output pane. */
export const Out: React.FC<{x: number; y: number; w: number; lines: (string | {t: string; c?: string})[]; at?: K; d?: number; s?: number; out?: K; title?: string}> = ({x, y, w, lines, at = 0, d = 0, s = 22, out, title = 'run time'}) => {
  const rows = lines.map(l => (typeof l === 'string' ? {t: l, c: /error|raised/i.test(l) ? C.red : C.dim} : l));
  return <Pane x={x} y={y} w={w} title={title} term at={at} d={d} s={s} out={out} border={rgba(C.red, 0.7)}><Txt s={s} lines={rows} /></Pane>;
};

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const hump = (p: number) => Math.max(0, Math.sin(Math.PI * clamp01(p)));
/** a bell's swing angle at frame f, by phase */
export const swingAt = (f: number, phase = 0, amp = 18) => amp * Math.sin(f / 9 + phase);

// ---------------------------------------------------------------- real listings (PDF pages in the titles)
const L = (ts: string[]): PL[] => ts.map(t => ({t}));

/** p. 47: the interrupt handler that pushes onto the stack (A.3.2), trimmed to the protected type. */
export const IRQ_PT = L([
  'protected type PT is',
  '   pragma Interrupt_Priority (31);',
  '',
  '   procedure Event;',
  '   --# global in out Stack.State;',
  '   --# derives Stack.State from Stack.State;',
  '   pragma Attach_Handler (Event, 42);',
  'end PT;',
]);
/** p. 47: the handler's body. */
export const IRQ_BODY = L(['procedure Event', 'is', 'begin', '   Stack.Push (1);', 'end Event;']);
/** p. 45: the stack's own variable, with ceiling 1. */
export const STACK_OWN = L(['package Stack', '--# own protected State : StackType (priority => 1, suspendable);']);

/** p. 20: the Timer task body (end-of-line comments omitted). */
export const TIMER_BODY = L([
  'task body Timer',
  'is',
  '   NextPeriod : Ada.Real_Time.Time;',
  'begin',
  '   NextPeriod := Epoch.TimerStart;',
  '   loop',
  '      delay until NextPeriod;',
  '      P.ProcessTheState;',
  '      NextPeriod := NextPeriod + Epoch.TimerPeriodicity;',
  '   end loop;',
  'end Timer;',
]);
/** for example: a task body whose last loop can exit. */
export const WORKER_EXIT = L(['task body Worker is', 'begin', '   loop', '      Do_Work;', '      exit when Done;', '   end loop;', 'end Worker;']);

/** p. 18: ProcessWhenReady, a task type that declares what it suspends on. */
export const PWR = L([
  'task type ProcessWhenReady (Pr : System.Priority)',
  '--# global in out P.State; out DataReady;',
  '--# derives P.State   from * &',
  '--#         DataReady from ;',
  '--# declare Suspends => DataReady;',
  'is',
  '   pragma Priority (Pr);',
  'end ProcessWhenReady;',
]);

/** for example: an elaboration race. */
export const COUNTERS = L(['package Counters is', '   Count : Integer;', 'end Counters;', '', 'package body Counters is', 'begin', '   Count := 0;  -- set while elaborating', 'end Counters;']);
export const MONITOR = L(['package body Monitor is', '   task body Watcher is', '      Seen : Integer;', '   begin', '      Seen := Counters.Count;  -- at once', '      loop', '         null;', '      end loop;', '   end Watcher;', 'end Monitor;']);
