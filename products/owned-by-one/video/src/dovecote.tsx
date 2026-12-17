// Owned by One: the recurring dovecote (a pigeon loft on a post, numbered landing boards = interrupt IDs, a brass
// name plate = a named interrupt source, the keeper = the protected body, a locked store behind the loft = state
// owned by one protected object, a one-bird nest box = an Atomic, a ribbon on the gatepost = a suspension object,
// a reader at the gate = a task), small shared pieces, and the real code from the source.
// Series palette (all Ravenscar videos): tasks blue, protected objects teal, --# annotations lilac, priorities and
// pragmas gold, interrupts orange, errors rose, checked/legal green, clock/time slate.
// Everything here is drawn with solid fills: SVG gradients vanish inside an effect canvas.
import React from 'react';
import {C, FONT, MONO, rgba, useS} from './kit';
import type {PL} from './pat';
type K = string | number;

export const WOOD = '#6b4a2e';
export const WOOD_D = '#3f2b1a';
export const WOOD_L = '#8d6640';
export const ROOF = '#4a3326';
export const BRASS = '#c9a24a';
export const BRASS_L = '#ecd18a';
export const DUSK = '#1b2230';

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const bell = (p: number) => Math.max(0, Math.sin(Math.PI * clamp01(p)));
export const smooth = (u: number) => { const v = clamp01(u); return v * v * (3 - 2 * v); };

// ---------------------------------------------------------------- the loft
/** Where landing board i of n sits on a loft at (x, y) (centre of the floor line), scale s: the bird's perch point. */
export const boardXY = (x: number, y: number, s: number, i: number, n: number): [number, number] =>
  [x - 170 * s + (i + 0.5) * ((340 * s) / n), y + 2 * s];

/** The loft on its post. reveal 0..1 builds it (post, body, roof, boards). boards: painted numbers. glowB: board
    index that glows orange (and how much). lit: window light. keeper: the keeper's silhouette in the window.
    hatch: 0..1, the teal hatch on the right wall that opens onto the store. door: the front door (blocked: rose bar). */
export const Loft: React.FC<{x: number; y: number; s?: number; ground?: number; reveal?: number; boards?: (string | number)[];
  glowB?: number; glow?: number; lit?: number; keeper?: number; hatch?: number; door?: number; blocked?: number; hook?: number;
  plate?: string; plateO?: number; lintel?: string; lintelO?: number; o?: number; dashed?: boolean}> =
  ({x, y, s = 1, ground = 960, reveal = 1, boards = [3, 5, 7, 42], glowB = -1, glow = 0, lit = 1, keeper = 1, hatch = 0, door = 0,
    blocked = 0, hook = -1, plate, plateO = 0, lintel, lintelO = 0, o = 1, dashed}) => {
    const pPost = clamp01(reveal * 4), pBody = clamp01(reveal * 4 - 1), pRoof = clamp01(reveal * 4 - 2), pBoards = clamp01(reveal * 4 - 3);
    const W = 340 * s, H = 210 * s;
    const sw = dashed ? '10 8' : undefined;
    const n = boards.length;
    return (
      <g opacity={o}>
        {/* post */}
        <rect x={x - 14 * s} y={mix(ground, y, pPost)} width={28 * s} height={(ground - y) * pPost} fill={WOOD_D} stroke={dashed ? C.slate : 'none'} strokeDasharray={sw} />
        {/* body */}
        <g opacity={pBody} transform={`translate(0 ${(1 - pBody) * 30})`}>
          <rect x={x - W / 2} y={y - H} width={W} height={H} fill={dashed ? 'none' : WOOD} stroke={dashed ? C.slate : WOOD_D} strokeWidth={4} strokeDasharray={sw} rx={4} />
          {!dashed ? [0.25, 0.5, 0.75].map(k => <line key={k} x1={x - W / 2 + 4} y1={y - H * k} x2={x + W / 2 - 4} y2={y - H * k} stroke={WOOD_D} strokeWidth={2} opacity={0.5} />) : null}
          {/* window with the keeper */}
          <rect x={x - 52 * s} y={y - 168 * s} width={104 * s} height={84 * s} rx={6} fill={dashed ? 'none' : rgba('#ffd98a', 0.12 + 0.6 * lit)} stroke={dashed ? C.slate : WOOD_D} strokeWidth={4} strokeDasharray={sw} />
          {keeper > 0.01 && !dashed ? (
            <g opacity={keeper}>
              <circle cx={x} cy={y - 140 * s} r={13 * s} fill={'#1c1e24'} />
              <path d={`M${x - 26 * s},${y - 86 * s} Q${x},${y - 140 * s} ${x + 26 * s},${y - 86 * s} Z`} fill={'#1c1e24'} />
            </g>
          ) : null}
          {/* front door, at the left */}
          <path d={`M${x - 150 * s},${y} L${x - 150 * s},${y - 92 * s} Q${x - 124 * s},${y - 118 * s} ${x - 98 * s},${y - 92 * s} L${x - 98 * s},${y} Z`} fill={dashed ? 'none' : WOOD_D} stroke={dashed ? C.slate : WOOD_D} strokeWidth={3} strokeDasharray={sw} opacity={1 - 0.3 * door} />
          {blocked > 0.01 ? <rect x={x - 162 * s} y={y - 66 * s} width={76 * s} height={12 * s} rx={4} fill={C.red} opacity={blocked} /> : null}
          {/* the hatch on the right wall, onto the store */}
          {!dashed ? <rect x={x + W / 2 - 34 * s} y={y - 150 * s} width={30 * s} height={60 * s} rx={3} fill={hatch > 0.01 ? rgba(C.teal, 0.25 + 0.6 * hatch) : WOOD_D} stroke={hatch > 0.01 ? C.teal : WOOD_D} strokeWidth={3} /> : null}
        </g>
        {/* roof */}
        <g opacity={pRoof} transform={`translate(0 ${(1 - pRoof) * -30})`}>
          <path d={`M${x - W / 2 - 34 * s},${y - H} L${x},${y - H - 110 * s} L${x + W / 2 + 34 * s},${y - H} Z`} fill={dashed ? 'none' : ROOF} stroke={dashed ? C.slate : WOOD_D} strokeWidth={4} strokeDasharray={sw} strokeLinejoin="round" />
          {lintel ? <text x={x} y={y - H - 14 * s} textAnchor="middle" fontFamily={MONO} fontSize={15 * s} fontWeight={700} fill={rgba(C.violet, 0.95)} opacity={lintelO}>{lintel}</text> : null}
        </g>
        {/* landing boards */}
        <g opacity={pBoards}>
          {!dashed ? <rect x={x - W / 2 - 16 * s} y={y + 6 * s} width={W + 32 * s} height={10 * s} fill={WOOD_D} /> : null}
          {boards.map((b, i) => {
            const [bx, by] = boardXY(x, y, s, i, n);
            const g = i === glowB ? glow : 0;
            return (
              <g key={i}>
                {g > 0.01 ? <ellipse cx={bx} cy={by + 18 * s} rx={46 * s} ry={20 * s} fill={rgba(C.orange, 0.35 * g)} /> : null}
                <rect x={bx - 32 * s} y={by + 8 * s} width={64 * s} height={22 * s} rx={3} fill={dashed ? 'none' : WOOD_L} stroke={i === glowB && g > 0.01 ? C.orange : WOOD_D} strokeWidth={2.5} strokeDasharray={sw} />
                <text x={bx} y={by + 25 * s} textAnchor="middle" fontFamily={MONO} fontSize={16 * s} fontWeight={800} fill={dashed ? C.slate : '#fff4dc'}>{b}</text>
                {i === hook ? <path d={`M${bx + 22 * s},${by + 30 * s} q0,${12 * s} ${-8 * s},${12 * s}`} fill="none" stroke={BRASS} strokeWidth={3} /> : null}
              </g>
            );
          })}
          {plate ? (
            <g opacity={plateO}>
              <rect x={boardXY(x, y, s, Math.max(0, glowB), n)[0] - 80 * s} y={y + 44 * s} width={160 * s} height={30 * s} rx={5} fill={BRASS} stroke={'#7d6227'} strokeWidth={2} />
              <text x={boardXY(x, y, s, Math.max(0, glowB), n)[0]} y={y + 64 * s} textAnchor="middle" fontFamily={MONO} fontSize={15 * s} fontWeight={800} fill={'#3a2a10'}>{plate}</text>
            </g>
          ) : null}
        </g>
      </g>
    );
  };

/** The locked store bolted to the wall behind the loft (to its right). boxes: labels inside. teal: owned. */
export const Store: React.FC<{x: number; y: number; w?: number; h?: number; boxes?: string[]; teal?: number; o?: number; label?: string; plate?: string; plateO?: number; boxC?: string}> =
  ({x, y, w = 190, h = 170, boxes = [], teal = 0, o = 1, label, plate, plateO = 0, boxC}) => (
    <g opacity={o}>
      <rect x={x} y={y} width={w} height={h} rx={6} fill={'#2a2f3a'} stroke={teal > 0.01 ? C.teal : '#4a5160'} strokeWidth={4} />
      {[[x + 12, y + 12], [x + w - 12, y + 12], [x + 12, y + h - 12], [x + w - 12, y + h - 12]].map(([bx, by], i) => <circle key={i} cx={bx} cy={by} r={5} fill={'#6b7280'} />)}
      {/* padlock */}
      <g transform={`translate(${x + w - 34} ${y + h - 46})`}>
        <path d="M4,14 v-6 a8,8 0 0 1 16,0 v6" fill="none" stroke={BRASS} strokeWidth={3.5} />
        <rect x={0} y={13} width={24} height={18} rx={3} fill={BRASS} />
      </g>
      {boxes.map((b, i) => {
        const bw = w - 36, bh = 34, bx = x + 18, by = y + 22 + i * 44;
        const c = boxC || (teal > 0.01 ? C.teal : C.slate);
        return (
          <g key={i}>
            <rect x={bx} y={by} width={bw} height={bh} rx={5} fill={rgba(c, 0.15)} stroke={c} strokeWidth={2} />
            <text x={bx + bw / 2} y={by + 23} textAnchor="middle" fontFamily={MONO} fontSize={16} fontWeight={700} fill={c}>{b}</text>
          </g>
        );
      })}
      {label ? <text x={x + w / 2} y={y + h + 28} textAnchor="middle" fontFamily={FONT} fontSize={20} fontWeight={700} fill={C.dim}>{label}</text> : null}
      {plate ? (
        <g opacity={plateO}>
          <rect x={x + w / 2 - 120} y={y - 44} width={240} height={30} rx={5} fill={BRASS} stroke={'#7d6227'} strokeWidth={2} />
          <text x={x + w / 2} y={y - 24} textAnchor="middle" fontFamily={MONO} fontSize={14} fontWeight={800} fill={'#3a2a10'}>{plate}</text>
        </g>
      ) : null}
    </g>
  );

/** A pigeon at (x, y) (feet), facing right if dir = 1. flap 0..1 raises the wing. c: body colour. */
export const Bird: React.FC<{x: number; y: number; s?: number; dir?: number; flap?: number; o?: number; c?: string}> = ({x, y, s = 1, dir = 1, flap = 0, o = 1, c = '#dfe4ec'}) => (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${dir * s} ${s})`}>
    <ellipse cx={0} cy={-16} rx={20} ry={12} fill={c} stroke={'#7c8494'} strokeWidth={1.5} />
    <circle cx={16} cy={-28} r={8} fill={c} stroke={'#7c8494'} strokeWidth={1.5} />
    <path d="M23,-29 l7,2 l-7,2 Z" fill={C.orange} />
    <circle cx={18} cy={-30} r={1.6} fill={'#1c1e24'} />
    <path d="M-18,-16 l-12,-4 l2,8 Z" fill={'#9aa3b5'} />
    <path d={`M-6,-20 Q4,${-20 - 26 * flap} 14,-20`} fill={'#b8c0cd'} stroke={'#7c8494'} strokeWidth={1.5} />
    <line x1={-3} y1={-5} x2={-4} y2={0} stroke={C.orange} strokeWidth={2} />
    <line x1={5} y1={-5} x2={6} y2={0} stroke={C.orange} strokeWidth={2} />
  </g>
);

/** Position and wing of a bird flying from `a` to `b` along a lifted arc, u 0..1. */
export const flight = (u: number, a: [number, number], b: [number, number], lift = 120): {x: number; y: number; flap: number; dir: number} => {
  const v = smooth(u);
  const x = mix(a[0], b[0], v), y = mix(a[1], b[1], v) - lift * bell(v);
  return {x, y, flap: u >= 1 ? 0 : 0.5 + 0.5 * Math.sin(u * 40), dir: b[0] >= a[0] ? 1 : -1};
};

/** A bird that flies in on a cue from `from` and lands on `to` (dur frames). Nothing before the cue. */
export const Arrival: React.FC<{at: K; d?: number; dur?: number; from: [number, number]; to: [number, number]; s?: number; leave?: K; c?: string}> =
  ({at, d = 0, dur = 34, from, to, s = 1, leave, c}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const u = clamp01((S.f - S.at(at, d)) / dur);
    const p = flight(u, from, to);
    const o = leave === undefined ? 1 : 1 - S.lin(leave, 10);
    return <Bird x={p.x} y={p.y} s={s} dir={p.dir} flap={p.flap} o={o} c={c} />;
  };

/** The one-bird nest box on its side post. bird 0..1. */
export const NestBox: React.FC<{x: number; y: number; ground?: number; bird?: number; label?: string; o?: number}> = ({x, y, ground = 960, bird = 0, label, o = 1}) => (
  <g opacity={o}>
    <rect x={x - 8} y={y} width={16} height={ground - y} fill={WOOD_D} />
    <path d={`M${x - 70},${y - 90} L${x},${y - 130} L${x + 70},${y - 90} Z`} fill={ROOF} stroke={WOOD_D} strokeWidth={3} />
    <rect x={x - 60} y={y - 90} width={120} height={90} rx={4} fill={WOOD} stroke={WOOD_D} strokeWidth={3} />
    <ellipse cx={x} cy={y - 48} rx={34} ry={28} fill={'#14161b'} />
    {bird > 0.01 ? <Bird x={x - 2} y={y - 24} s={0.95} o={bird} /> : null}
    {label ? <text x={x} y={y + 34} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.teal}>{label}</text> : null}
  </g>
);

/** The gatepost with its ribbon: tied 0 (loose) .. 1 (a bow). */
export const Gatepost: React.FC<{x: number; ground?: number; tied?: number; label?: string; o?: number; gate?: number}> = ({x, ground = 960, tied = 0, label, o = 1, gate = 1}) => {
  const top = ground - 170;
  return (
    <g opacity={o}>
      <rect x={x - 10} y={top} width={20} height={170} fill={WOOD_D} />
      <rect x={x - 16} y={top - 10} width={32} height={14} rx={3} fill={WOOD} />
      {gate > 0.01 ? (
        <g opacity={gate}>
          <rect x={x + 10} y={ground - 110} width={150} height={10} fill={WOOD_L} />
          <rect x={x + 10} y={ground - 50} width={150} height={10} fill={WOOD_L} />
          {[40, 80, 120].map(k => <rect key={k} x={x + 10 + k} y={ground - 116} width={8} height={84} fill={WOOD_L} />)}
        </g>
      ) : null}
      {/* ribbon: loose ends hang; tied, a bow */}
      <g transform={`translate(${x} ${top + 34})`}>
        <rect x={-12} y={-6} width={24} height={12} rx={3} fill={C.teal} />
        <path d={`M-4,4 Q${-10 - 4 * (1 - tied)},${30 + 30 * (1 - tied)} ${-14 + 30 * tied},${46 + 24 * (1 - tied) - 30 * tied}`} fill="none" stroke={C.teal} strokeWidth={7} strokeLinecap="round" />
        <path d={`M4,4 Q${10 + 4 * (1 - tied)},${30 + 30 * (1 - tied)} ${14 - 30 * tied},${50 + 26 * (1 - tied) - 34 * tied}`} fill="none" stroke={C.teal} strokeWidth={7} strokeLinecap="round" />
        {tied > 0.01 ? (
          <g opacity={tied}>
            <ellipse cx={-22} cy={-2} rx={20} ry={11} fill="none" stroke={C.teal} strokeWidth={7} />
            <ellipse cx={22} cy={-2} rx={20} ry={11} fill="none" stroke={C.teal} strokeWidth={7} />
          </g>
        ) : null}
      </g>
      {label ? <text x={x} y={ground + 40} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.teal}>{label}</text> : null}
    </g>
  );
};

/** A reader (a task): a simple standing figure. grey 0..1 drains its colour. */
export const Reader: React.FC<{x: number; ground?: number; s?: number; c?: string; o?: number; step?: number}> = ({x, ground = 960, s = 1, c = C.blue, o = 1, step = 0}) => {
  const sw = Math.sin(step * Math.PI * 2) * 12 * s;
  return (
    <g opacity={o}>
      <circle cx={x} cy={ground - 128 * s} r={17 * s} fill="none" stroke={c} strokeWidth={5} />
      <line x1={x} y1={ground - 110 * s} x2={x} y2={ground - 52 * s} stroke={c} strokeWidth={5} strokeLinecap="round" />
      <line x1={x} y1={ground - 92 * s} x2={x - 22 * s} y2={ground - 66 * s} stroke={c} strokeWidth={5} strokeLinecap="round" />
      <line x1={x} y1={ground - 92 * s} x2={x + 22 * s} y2={ground - 66 * s} stroke={c} strokeWidth={5} strokeLinecap="round" />
      <line x1={x} y1={ground - 52 * s} x2={x - 16 * s + sw} y2={ground} stroke={c} strokeWidth={5} strokeLinecap="round" />
      <line x1={x} y1={ground - 52 * s} x2={x + 16 * s - sw} y2={ground} stroke={c} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};

/** The dusk field behind the loft: a ground line and a faint horizon glow (solid fills only). */
export const Field: React.FC<{ground?: number; x0?: number; x1?: number; o?: number}> = ({ground = 960, x1 = 1920, o = 1}) => {
  const x0 = 0;
  return (
  <g opacity={o}>
    <rect x={x0} y={ground} width={x1 - x0} height={1080 - ground} fill={'#151a22'} />
    <line x1={x0} y1={ground} x2={x1} y2={ground} stroke={'#3a404d'} strokeWidth={3} />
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

/** A label block that fades in on a cue (and out on another). */
export const Lbl: React.FC<{at: K; d?: number; x: number; y: number; c?: string; s?: number; w?: number; mono?: boolean; out?: K; center?: boolean; children?: React.ReactNode}> =
  ({at, d = 0, x, y, c = C.text, s = 26, w, mono, out, center, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const o = S.lin(at, 10, d) * (out === undefined ? 1 : 1 - S.lin(out, 8));
    if (o <= 0.001) return null;
    return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: 700, color: c, lineHeight: 1.25, textAlign: center ? 'center' : undefined, whiteSpace: w ? undefined : 'nowrap'}}>{children}</div>;
  };

/** A small tag with a coloured border, at an absolute position. */
export const Pill: React.FC<{x: number; y: number; c?: string; s?: number; o?: number; mono?: boolean; children?: React.ReactNode}> = ({x, y, c = C.teal, s = 22, o = 1, mono, children}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, padding: `${s * 0.2}px ${s * 0.55}px`, borderRadius: 8, background: rgba(c, 0.14), border: `2px solid ${rgba(c, 0.8)}`, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'nowrap'}}>{children}</div>
);

// ---------------------------------------------------------------- real code (material/ravenscar-guide.pdf)
const L = (t: string, spec = false): PL => ({t, spec});
export const lines = (src: string): PL[] => src.split('\n').map(t => L(t, /--#/.test(t)));

/** the handler's protected type; its first annotation's trailing comment ("toggle …") is trimmed */
export const BUTTONS = lines(`protected type Buttons
is
   pragma Interrupt_Priority (31);

   procedure Pressed;
   --# global out P.SO;
   --# derives P.SO from ;
   pragma Attach_Handler (Pressed, -- procedure name
                          7); -- interrupt ID of type Ada.Interrupts.Interrupt_ID
end Buttons;`);
/** the object's own variable, minimal and with a named source */
export const OWN_MIN = lines(`--# own protected TheButton : Buttons (priority => 31,
--#                                    interrupt);`);
export const OWN_NAMED = lines(`--# own protected TheButton : Buttons (priority => 31,
--#                  interrupt => (Pressed => FirstFloorFire));`);
/** the handler that pushes onto the stack */
export const INTERRUPTS = lines(`--# inherit Stack;
package Interrupts
--# own protected Handler : PT
--#   (priority => 31,
--#    interrupt => (Event => TypeOneInterrupt));
is
private
   protected type PT is
      pragma Interrupt_Priority (31);

      procedure Event;
      --# global in out Stack.State;
      --# derives Stack.State from Stack.State;
      pragma Attach_Handler (Event, 42);
   end PT;
end Interrupts;`);
export const STACK_OWN = lines(`package Stack
--# own protected State : StackType (priority => 1, suspendable);`);
export const EVENT_BODY = lines(`procedure Event
is
begin
   Stack.Push (1);
end Event;`);
/** state owned by one protected object */
export const P_ACC = lines(`package P
--# own CallCount, TheStoredData;
--# protected TheAccumulator : Accumulator
--#              (priority => 10,
--#               protects => (CallCount, TheStoredData));
--# initializes CallCount, TheStoredData;`);
export const THEPORT = lines(`--# own protected in ThePort : PT (priority => 12,
--#                                protects => InPort);`);
/** a suspension object (lower-case suspendable, as everywhere else in the source) */
export const DATAREADY_OWN = lines(`--# own protected DataReady (suspendable);`);
export const PROCESS_BODY = lines(`task body ProcessWhenReady
is
begin
   loop
      -- wait until there is something to do
      Ada.Synchronous_Task_Control.Suspend_Until_True (DataReady);
      -- do it
      P.ProcessTheState;
   end loop;
end ProcessWhenReady;`);
/** an Atomic variable */
export const MYINT = lines(`package P
--# own protected State;
is
   type MyInt is range Integer'First .. Integer'Last;
   pragma Atomic (MyInt);

   State : MyInt := 0;
end P;`);
/** the polled port (abridged) */
export const SHARED_SPEC = lines(`package SharedPort
--# own           in RawPort; -- unprotected memory-mapped port
--#     protected in SafePort : PortType
--#        (priority => 10,
--#         protects => RawPort); -- guarantees sole ownership of RawPort
is
   function Read return Natural;
   --# global SafePort;
   ...`);
export const SHARED_BODY = lines(`RawPort : Natural;
for RawPort'Address use 16#FFFF_FFFF#;
pragma Volatile (RawPort); -- stop the compiler optimising the port away!
...
   function PRead return Natural
   --# global RawPort;
   is
      ReadLocal : Natural;
   begin
      ReadLocal := RawPort;
      if not ReadLocal'Valid then
         ReadLocal := 0; -- "safe" value
      end if;
      return ReadLocal;
   end PRead;`);
/** the interrupt-driven port (abridged) */
export const IPORT_SPEC = lines(`package InterruptPort
--# own           in RawPort;
--#     protected    SafePort : PortType
--#        (priority => 31,
--#         protects => RawPort,
--#         interrupt,
--#         suspendable);
is
   procedure Read (X : out Natural);
   --# global in out SafePort;
   --# derives X, SafePort from SafePort;
   --# declare suspends => SafePort;
   ...`);
export const IPORT_BODY = lines(`procedure DataReady
--# global out DataIsReady, TheData; in RawPort;
--# derives DataIsReady from &
--#         TheData     from RawPort;
   ...
   TheData := ReadLocal;
   DataIsReady := True; -- open the barrier to allow data to be read
end DataReady;

entry PRead (X : out Natural) when DataIsReady
--# global out DataIsReady; in TheData;
--# derives DataIsReady from &
--#         X           from TheData;
is
begin
   X := TheData;
   DataIsReady := False; -- don't let data get read more than once
end PRead;`);
