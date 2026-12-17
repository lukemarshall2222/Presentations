// Until the Next Tick: the recurring orrery (planets on closed, notched rings; the epoch alignment; the comet on a
// tethered flag), small shared pieces (Tick, Cross, Err, Lbl, Seal), and the real code from the source.
// Series palette (all three Ravenscar videos): tasks blue, protected objects teal, --# annotations lilac,
// priorities/pragmas gold, interrupts orange, errors rose, checked/legal green, clock/time slate.
import React from 'react';
import {C, FONT, MONO, rgba, useS} from './kit';
import type {PL} from './pat';
type K = string | number;

export const BRASS = '#c9a24a';
export const BRASS_D = '#7d6227';
export const BRASS_L = '#ecd18a';
export const TILT = 0.36;       // ellipse ratio: the orrery is seen from a little above

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const bell = (p: number) => Math.max(0, Math.sin(Math.PI * clamp01(p)));
export const smooth = (u: number) => { const v = clamp01(u); return v * v * (3 - 2 * v); };

/** Point on a ring of radius r (ellipse, tilted) at angle a (radians, 0 = front-right going anticlockwise as seen). */
export const orb = (cx: number, cy: number, r: number, a: number, tilt = TILT): [number, number] => [cx + r * Math.cos(a), cy + r * tilt * Math.sin(a)];

/** A planet's angle when it steps notch to notch: it rests at each notch for `dwell` of the step, then sweeps on. */
export const notchAngle = (t: number, stepFrames: number, n: number, dwell = 0.45, a0 = -Math.PI / 2) => {
  if (t <= 0) return a0;
  const k = Math.floor(t / stepFrames), u = (t % stepFrames) / stepFrames;
  const mv = u < dwell ? 0 : smooth((u - dwell) / (1 - dwell));
  return a0 + ((k + mv) * 2 * Math.PI) / n;
};

/** The brass base plate, spindle and sun at the centre (cx, cy). reveal 0..1 builds it from the bottom up. */
export const Base: React.FC<{cx: number; cy: number; w?: number; reveal?: number; engr?: string[]; engrO?: number[]; rim?: string; rimO?: number}> =
  ({cx, cy, w = 520, reveal = 1, engr = [], engrO = [], rim, rimO = 0}) => {
    const baseY = cy + 210;
    const pb = clamp01(reveal * 3), ps = clamp01(reveal * 3 - 1), pn = clamp01(reveal * 3 - 2);
    return (
      <g>
        <g opacity={pb}>
          <path d={`M${cx - w / 2},${baseY + 64} L${cx + w / 2},${baseY + 64} L${cx + w / 2 - 46},${baseY} L${cx - w / 2 + 46},${baseY} Z`} fill={`url(#brassG)`} stroke={BRASS_D} strokeWidth={3} />
          <rect x={cx - w / 2 - 10} y={baseY + 62} width={w + 20} height={18} rx={6} fill={BRASS_D} />
          {rim ? <text x={cx} y={baseY + 42} textAnchor="middle" fontFamily={MONO} fontSize={19} fontWeight={700} fill={rgba(C.violet, 0.95)} opacity={rimO}>{rim}</text> : null}
        </g>
        <line x1={cx} y1={baseY} x2={cx} y2={mix(baseY, cy, ps)} stroke={BRASS} strokeWidth={9} strokeLinecap="round" />
        {pn > 0 ? <circle cx={cx} cy={cy} r={26 * pn} fill="url(#sunG)" stroke={BRASS_D} strokeWidth={2} /> : null}
        {engr.map((t, i) => (
          <g key={i} opacity={engrO[i] ?? 0}>
            <rect x={cx - w / 2 + 20 + i * ((w - 40) / engr.length)} y={baseY + 88} width={(w - 40) / engr.length - 12} height={34} rx={6} fill={rgba(BRASS_D, 0.55)} stroke={BRASS} strokeWidth={1.5} />
            <text x={cx - w / 2 + 20 + i * ((w - 40) / engr.length) + ((w - 40) / engr.length - 12) / 2} y={baseY + 111} textAnchor="middle" fontFamily={FONT} fontSize={17} fontWeight={700} fill={BRASS_L}>{t}</text>
          </g>
        ))}
      </g>
    );
  };

/** Gradients the orrery needs; put once inside an <svg>. */
export const Defs: React.FC = () => (
  <defs>
    <linearGradient id="brassG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9b45c" /><stop offset="1" stopColor="#8a6b2a" /></linearGradient>
    <radialGradient id="sunG" cx="0.35" cy="0.35" r="0.7"><stop offset="0" stopColor="#fff1c2" /><stop offset="0.5" stopColor="#e8b84a" /><stop offset="1" stopColor="#9a6c1c" /></radialGradient>
    <radialGradient id="planetB" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stopColor="#d6e8ff" /><stop offset="0.55" stopColor="#6aa9ff" /><stop offset="1" stopColor="#2a4f86" /></radialGradient>
    <radialGradient id="planetG" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stopColor="#e9ffef" /><stop offset="0.55" stopColor="#5fd99a" /><stop offset="1" stopColor="#226b45" /></radialGradient>
    <radialGradient id="planetR" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stopColor="#ffe3e3" /><stop offset="0.55" stopColor="#ff6b6b" /><stop offset="1" stopColor="#8a2a2a" /></radialGradient>
    <radialGradient id="planetS" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stopColor="#eef1f6" /><stop offset="0.55" stopColor="#9aa3b5" /><stop offset="1" stopColor="#4a5160" /></radialGradient>
    <radialGradient id="cometG" cx="0.4" cy="0.4" r="0.7"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#bfe9ff" /><stop offset="1" stopColor="#5ec4b6" /></radialGradient>
  </defs>
);

/** A graduated ring (closed, unless gap = [a0, a1] in radians is given). Notches every 2π/n from a0. */
export const Ring: React.FC<{cx: number; cy: number; r: number; n?: number; a0?: number; o?: number; color?: string; w?: number; gap?: [number, number]; draw?: number; labels?: {i: number; t: string; c?: string}[]; tilt?: number}> =
  ({cx, cy, r, n = 12, a0 = -Math.PI / 2, o = 1, color = BRASS, w = 3, gap, draw = 1, labels = [], tilt = TILT}) => {
    const pts: string[] = [];
    const A0 = gap ? gap[1] : 0, A1 = gap ? gap[0] + 2 * Math.PI : 2 * Math.PI;
    const steps = 96;
    for (let k = 0; k <= steps * draw; k++) { const a = A0 + (A1 - A0) * (k / steps); const [x, y] = orb(cx, cy, r, a, tilt); pts.push(`${x.toFixed(1)},${y.toFixed(1)}`); }
    return (
      <g opacity={o}>
        <polyline points={pts.join(' ')} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" />
        {Array.from({length: n}, (_, i) => {
          const a = a0 + (i * 2 * Math.PI) / n;
          if (gap && ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) > ((gap[0] % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) && ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) < ((gap[1] % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) return null;
          const [x1, y1] = orb(cx, cy, r - 9, a, tilt), [x2, y2] = orb(cx, cy, r + 9, a, tilt);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={2.5} opacity={draw >= 1 ? 1 : 0} />;
        })}
        {labels.map(L => { const a = a0 + (L.i * 2 * Math.PI) / n; const [x, y] = orb(cx, cy, r + 34, a, tilt); return <text key={L.i} x={x} y={y + 7} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={700} fill={L.c || C.dim}>{L.t}</text>; })}
      </g>
    );
  };

/** A planet on its arm: the arm runs from the centre to the planet. fill = gradient id. */
export const Planet: React.FC<{cx: number; cy: number; r: number; a: number; size?: number; fill?: string; arm?: boolean; o?: number; flash?: number; tilt?: number; label?: string; solid?: string}> =
  ({cx, cy, r, a, size = 22, fill = 'planetB', arm = true, o = 1, flash = 0, tilt = TILT, label, solid}) => {
    const [x, y] = orb(cx, cy, r, a, tilt);
    const behind = Math.sin(a) < 0;   // the far side of the ring: slightly smaller and dimmer
    const sz = size * (behind ? 0.9 : 1);
    return (
      <g opacity={o * (behind ? 0.85 : 1)}>
        {arm ? <line x1={cx} y1={cy} x2={x} y2={y} stroke={BRASS} strokeWidth={3} opacity={0.75} /> : null}
        {flash > 0.01 ? <circle cx={x} cy={y} r={sz + 22 * flash} fill={rgba(BRASS_L, 0.5 * (1 - flash * 0.5))} /> : null}
        <circle cx={x} cy={y} r={sz} fill={solid || `url(#${fill})`} stroke={rgba('#000000', 0.35)} strokeWidth={1.5} />
        {solid ? <circle cx={x - sz * 0.3} cy={y - sz * 0.35} r={sz * 0.35} fill={rgba('#ffffff', 0.45)} /> : null}
        {label ? <text x={x} y={y - sz - 10} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill={C.dim}>{label}</text> : null}
      </g>
    );
  };

/** The comet: a bright head with a tail pointing away from dir (radians). */
export const Comet: React.FC<{x: number; y: number; dir?: number; s?: number; o?: number; tail?: number}> = ({x, y, dir = 0, s = 16, o = 1, tail = 1}) => {
  const tx = x - Math.cos(dir) * 110 * tail, ty = y - Math.sin(dir) * 110 * tail;
  const nx = -Math.sin(dir), ny = Math.cos(dir);
  return (
    <g opacity={o}>
      <path d={`M${x + nx * s * 0.8},${y + ny * s * 0.8} L${tx},${ty} L${x - nx * s * 0.8},${y - ny * s * 0.8} Z`} fill={rgba('#bfe9ff', 0.35)} />
      <circle cx={x} cy={y} r={s} fill="url(#cometG)" />
    </g>
  );
};

/** A small signal flag on a post: up 0..1. */
export const Flag: React.FC<{x: number; y: number; up: number; label?: string; c?: string}> = ({x, y, up, label, c = C.teal}) => {
  const fy = mix(y - 22, y - 92, up);
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={y - 104} stroke={C.slate} strokeWidth={4} strokeLinecap="round" />
      <path d={`M${x + 2},${fy} L${x + 58},${fy + 13} L${x + 2},${fy + 26} Z`} fill={rgba(c, 0.35 + 0.6 * up)} stroke={c} strokeWidth={2} />
      {label ? <text x={x} y={y + 30} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={700} fill={c}>{label}</text> : null}
    </g>
  );
};

// ---------------------------------------------------------------- small marks
export const Tick: React.FC<{size?: number; c?: string}> = ({size = 48, c = C.green}) => (
  <svg width={size} height={size} viewBox="0 0 48 48"><circle cx={24} cy={24} r={21} fill={rgba(c, 0.16)} stroke={c} strokeWidth={3} /><path d="M14 25 L21 32 L35 17" fill="none" stroke={c} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Cross: React.FC<{size?: number; c?: string}> = ({size = 48, c = C.red}) => (
  <svg width={size} height={size} viewBox="0 0 48 48"><circle cx={24} cy={24} r={21} fill={rgba(c, 0.16)} stroke={c} strokeWidth={3} /><path d="M16 16 L32 32 M32 16 L16 32" fill="none" stroke={c} strokeWidth={4.5} strokeLinecap="round" /></svg>
);

/** A small source tag in mono: "§3.3.2 · p. 18", "for example", "corrected". */
export const Src_: React.FC<{t: string; c?: string}> = ({t, c = C.dim}) => (
  <span style={{fontFamily: MONO, fontSize: 18, color: c, whiteSpace: 'nowrap'}}>{t}</span>
);

/** A label block that fades in on a cue. */
export const Lbl: React.FC<{at: K; d?: number; x: number; y: number; c?: string; s?: number; w?: number; mono?: boolean; out?: K; center?: boolean; children?: React.ReactNode}> =
  ({at, d = 0, x, y, c = C.text, s = 26, w, mono, out, center, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const o = S.lin(at, 10, d) * (out === undefined ? 1 : 1 - S.lin(out, 8));
    return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: 700, color: c, lineHeight: 1.25, textAlign: center ? 'center' : undefined, whiteSpace: w ? undefined : 'nowrap'}}>{children}</div>;
  };

// ---------------------------------------------------------------- real code (material/ravenscar-guide.pdf)
const L = (t: string, spec = false): PL => ({t, spec});
const lines = (src: string): PL[] => src.split('\n').map(t => L(t, /--#/.test(t)));

/** §3.3.1 · p. 17 */
export const DELAY_GRAMMAR = lines(`delay_statement ::= delay until expression;`);
/** §3.3.2.4 · p. 20 (one line of the Timer body) */
export const TIMER_DELAY = lines(`delay until NextPeriod;`);
/** §3.3.1 · p. 17; `declare delay` in lower case as §3.3.4 writes it */
export const WAIT_UNTIL = lines(`procedure Wait_Until (T : in Ada.Real_Time.Time);
--# derives null from T;
--# declare delay;`);
export const WAIT_UNTIL_BODY = lines(`procedure Wait_Until (T : in Ada.Real_Time.Time)
is
begin
   delay until T;
end Wait_Until;`);
/** §3.3.2.1 · p. 18 */
export const TIMER = lines(`task type Timer
--# global in out P.State;
--# derives P.State from P.State;
is
   pragma Priority (10);
end Timer;`);
/** §3.3.2.1 · p. 18 */
export const TIMER2 = lines(`task type Timer2 (Pr : System.Priority)
--# global in out P.State;
--# derives P.State from P.State;
is
   pragma Priority (Pr);
end Timer2;`);
/** §3.3.2.2–3 · p. 19 */
export const TIMER2_USE = lines(`subtype SameAsTimer is Timer2 (10);
TheTimer : SameAsTimer;
--# own task TheTimer : Timer2;`);
/** §3.3.2.4 · p. 20 */
export const TIMER_BODY = lines(`task body Timer
is
   NextPeriod : Ada.Real_Time.Time;
begin
   NextPeriod := Epoch.TimerStart;
   loop
      delay until NextPeriod;
      P.ProcessTheState;
      NextPeriod := NextPeriod + Epoch.TimerPeriodicity;
   end loop;
end Timer;`);
/** A.2.1.3 · pp. 42–43 */
export const P_SPEC = lines(`package P
--# own protected SO (suspendable);
--#     task      T : TT;
--#               LocalState;
is
   procedure StartTask;
   --# global out SO;
   --# derives SO from ;
private
   task type TT
   --# global    out LocalState,
   --#               SO;
   --# derives LocalState,
   --#         SO         from ;
   --# declare suspends => SO;
   is
      pragma Priority (10);
   end TT;
end P;`);
export const TT_TYPE = lines(`task type TT
--# global    out LocalState, -- may not import unprotected LocalState
--#               SO;
--# derives LocalState,
--#         SO         from ;
--# declare suspends => SO;
is
   pragma Priority (10);
end TT;`);
export const TT_BODY = lines(`task body TT is
begin
   LocalState := 0; -- a task is responsible for initializing unprotected state it uses
   loop
      Ada.Synchronous_Task_Control.Suspend_Until_True (SO);
      LocalState := LocalState + 1;
   end loop;
end TT;`);
export const P_BODY = lines(`procedure StartTask
is
begin
   Ada.Synchronous_Task_Control.Set_True (SO);
end StartTask;

task body TT is
begin
   LocalState := 0;
   loop
      Ada.Synchronous_Task_Control.Suspend_Until_True (SO);
      LocalState := LocalState + 1;
   end loop;
end TT;`);
/** A.1.2 · p. 41 (template body; its long opening comment is summarised beside it, corrected) */
export const PERIODIC = lines(`task body T
is
   Release_Time: Ada.Real_Time.Time:= Epoch.T_Start;
   Period : Ada.Real_Time.Time_Span :=
              Ada.Real_Time.Milliseconds(50);
begin
   <initialisation code>
   loop
      delay until Release_Time;  -- deterministic release
      Do_Periodic_Work;
      Release_Time := Release_Time + Period;
   end loop;
end T;`);
/** A.2.1.2 · p. 42 (comment corrected: Synchronous, not Asynchronous) */
export const SPORADIC_OWN = lines(`package P
--# own task TheTask : T;
--#     protected T_SO (suspendable);
-- T_SO will be of type Ada.Synchronous_Task_Control.Suspension_Object`);
export const SPORADIC = lines(`task type T
--# global ...;
--# derives ...;
--# declare suspends => T_SO;
is
   pragma Priority (...);
end T;

task body T is
begin
   loop
      Ada.Synchronous_Task_Control.Suspend_Until_True (T_SO);
      Do_Aperiodic_Work;
   end loop;
end T;`);
/** A.4 · p. 50 */
export const EPOCH = lines(`package Epoch
is
   StartTime  : constant Ada.Real_Time.Time := Ada.Real_Time.Clock;

   StartTask1 : constant Ada.Real_Time.Time := StartTime +
                           Ada.Real_Time.Milliseconds (10);
   StartTask2 : constant Ada.Real_Time.Time := StartTime +
                           Ada.Real_Time.Milliseconds (20);
   StartTask3 : constant Ada.Real_Time.Time := StartTime +
                           Ada.Real_Time.Milliseconds (30);

   Task1Period : constant Ada.Real_Time.Time_Span :=
                            Ada.Real_Time.Milliseconds (7);
   Task2Period : constant Ada.Real_Time.Time_Span :=
                            Ada.Real_Time.Milliseconds (19);
   Task3Period : constant Ada.Real_Time.Time_Span :=
                            Ada.Real_Time.Milliseconds (23);
end Epoch;`);
/** A.4 · p. 50 (end name corrected: end Task1;) */
export const TASK1 = lines(`task body Task1
is
   Release_Time: Ada.Real_Time.Time:= Epoch.StartTask1;
begin
   loop
      delay until Release_Time;
      Do_Periodic_Work;
      Release_Time := Release_Time + Epoch.Task1Period;
   end loop;
end Task1;`);
