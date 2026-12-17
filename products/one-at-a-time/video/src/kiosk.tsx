// One at a Time: the recurring kiosk (one serving window, stock behind a curtain, a roller shutter with an
// OPEN sign as the entry barrier, a single queue rail, the roof height on a gold post as the ceiling), small shared
// pieces (Person, Rail, HeightPost, Lbl, Box, Tick, Cross), and the real code from the source.
// Series palette (all Ravenscar videos): tasks blue, protected objects teal, --# annotations lilac,
// priorities/pragmas gold, interrupts orange, errors rose, checked/legal green, clock/time slate.
import React from 'react';
import {C, FONT, MONO, rgba, useS} from './kit';
import type {PL} from './pat';
type K = string | number;

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const bell = (p: number) => Math.max(0, Math.sin(Math.PI * clamp01(p)));
export const smooth = (u: number) => { const v = clamp01(u); return v * v * (3 - 2 * v); };

export const TEAL_D = '#173733';
export const TEAL_M = '#24524c';
export const BRASS = '#c9a24a';
export const GROUND = '#3a404d';

export type Stock = {t: string; v?: string; c?: string; o?: number};

/** Geometry of a kiosk whose front sits on the ground line `by`, centred on cx. */
export const kgeo = (cx: number, by: number, w = 300, h = 270) => {
  const x0 = cx - w / 2, top = by - h;
  const ww = w * 0.62, wh = h * 0.44;
  const wx = cx - ww / 2, wy = top + 34;
  return {x0, top, w, h, wx, wy, ww, wh, shelfY: wy + wh * 0.78, counterY: wy + wh};
};

/** The kiosk: teal walls, a striped awning roof, one serving window with a shelf of stock behind it, a roller
    shutter (down 0..1 covers the window), a sign under the counter (left of centre, clear of a customer at the window), a name board on the awning, a clerk inside. */
export const Kiosk: React.FC<{cx: number; by: number; w?: number; h?: number; o?: number; draw?: number; name?: string;
  down?: number; sign?: string; signC?: string; stock?: Stock[]; clerk?: boolean; curtain?: number; dim?: number; roofC?: string}> =
  ({cx, by, w = 300, h = 270, o = 1, draw = 1, name, down = 0, sign, signC, stock = [], clerk = true, curtain = 0, dim = 0, roofC}) => {
    const g = kgeo(cx, by, w, h);
    const pW = clamp01(draw * 3), pR = clamp01(draw * 3 - 1), pWin = clamp01(draw * 3 - 2);
    const sw = (w + 40);
    return (
      <g opacity={o * (1 - 0.6 * dim)}>
        {/* walls (grow up from the ground) */}
        <rect x={g.x0} y={by - h * pW} width={w} height={h * pW} rx={6} fill={rgba(C.teal, 0.12)} stroke={C.teal} strokeWidth={3} />
        {/* awning roof */}
        <g opacity={pR}>
          <path d={`M${g.x0 - 20},${g.top} L${g.x0 + w + 20},${g.top} L${g.x0 + w},${g.top - 44} L${g.x0},${g.top - 44} Z`} fill={TEAL_M} stroke={roofC || C.teal} strokeWidth={3} />
          {Array.from({length: 6}, (_, i) => <path key={i} d={`M${g.x0 - 20 + (sw / 6) * i},${g.top} L${g.x0 - 20 + (sw / 6) * i + sw / 12},${g.top} L${g.x0 + (w / 6) * i + w / 12},${g.top - 44} L${g.x0 + (w / 6) * i},${g.top - 44} Z`} fill={rgba(C.teal, 0.45)} />)}
          {name ? (
            <g>
              <rect x={cx - 90} y={g.top - 86} width={180} height={36} rx={6} fill={TEAL_D} stroke={C.teal} strokeWidth={2} />
              <text x={cx} y={g.top - 61} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={700} fill={C.text}>{name}</text>
            </g>
          ) : null}
        </g>
        {/* the window */}
        <g opacity={pWin}>
          <rect x={g.wx} y={g.wy} width={g.ww} height={g.wh} fill="#0d1114" stroke={C.teal} strokeWidth={2.5} />
          {/* shelf and stock */}
          <line x1={g.wx + 6} y1={g.shelfY} x2={g.wx + g.ww - 6} y2={g.shelfY} stroke={rgba(C.teal, 0.6)} strokeWidth={3} />
          {stock.map((s, i) => {
            const bw = Math.min(92, (g.ww - 30) / Math.max(1, stock.length) - 8);
            const bx = g.wx + g.ww - 14 - (stock.length - i) * (bw + 8);
            return (
              <g key={i} opacity={s.o ?? 1}>
                <rect x={bx} y={g.shelfY - 46} width={bw} height={44} rx={4} fill={rgba(s.c || C.teal, 0.25)} stroke={s.c || C.teal} strokeWidth={2} />
                <text x={bx + bw / 2} y={g.shelfY - 27} textAnchor="middle" fontFamily={MONO} fontSize={13} fontWeight={700} fill={C.text}>{s.t}</text>
                {s.v !== undefined ? <text x={bx + bw / 2} y={g.shelfY - 9} textAnchor="middle" fontFamily={MONO} fontSize={15} fontWeight={800} fill={s.c || C.teal}>{s.v}</text> : null}
              </g>
            );
          })}
          {/* clerk: head and shoulders, left of the stock */}
          {clerk ? (
            <g>
              <circle cx={g.wx + 34} cy={g.wy + g.wh * 0.38} r={11} fill={C.teal} />
              <path d={`M${g.wx + 18},${g.counterY - 2} Q${g.wx + 34},${g.wy + g.wh * 0.5} ${g.wx + 50},${g.counterY - 2} Z`} fill={C.teal} />
            </g>
          ) : null}
          {/* plain curtain (a flannel weave is laid over it where it matters) */}
          {curtain > 0.01 ? <rect x={g.wx + 64} y={g.wy + 4} width={(g.ww - 68) * curtain} height={g.wh - 8} fill="#2f6e66" stroke={TEAL_D} strokeWidth={2} /> : null}
          {/* roller shutter */}
          {down > 0.005 ? (
            <g>
              <rect x={g.wx} y={g.wy} width={g.ww} height={g.wh * down} fill="#55606e" stroke="#8a94a3" strokeWidth={2} />
              {Array.from({length: Math.floor(10 * down)}, (_, i) => <line key={i} x1={g.wx + 2} y1={g.wy + (i + 1) * (g.wh / 10)} x2={g.wx + g.ww - 2} y2={g.wy + (i + 1) * (g.wh / 10)} stroke="#3c4450" strokeWidth={2} />)}
            </g>
          ) : null}
          {/* counter ledge */}
          <rect x={g.wx - 14} y={g.counterY} width={g.ww + 28} height={12} rx={3} fill={TEAL_M} stroke={C.teal} strokeWidth={2} />
          {sign ? (
            <g>
              <rect x={cx - 150} y={g.counterY + 30} width={124} height={34} rx={6} fill={rgba(signC || C.green, 0.18)} stroke={signC || C.green} strokeWidth={2.5} />
              <text x={cx - 88} y={g.counterY + 54} textAnchor="middle" fontFamily={FONT} fontSize={20} fontWeight={800} fill={signC || C.green} letterSpacing={2}>{sign}</text>
            </g>
          ) : null}
        </g>
      </g>
    );
  };

/** A person standing on the ground line by: blue for a task. walk 0..1 bobs the head a little. */
export const Person: React.FC<{x: number; by: number; c?: string; s?: number; o?: number; label?: string; labelC?: string; hold?: string; holdC?: string}> =
  ({x, by, c = C.blue, s = 1, o = 1, label, labelC, hold, holdC}) => (
    <g opacity={o} transform={`translate(${x} ${by}) scale(${s})`}>
      <circle cx={0} cy={-92} r={15} fill={c} />
      <path d={`M-22,0 L-22,-46 Q-22,-72 0,-72 Q22,-72 22,-46 L22,0 Z`} fill={c} />
      {hold ? (
        <g transform="translate(18 -58)">
          <rect x={0} y={-16} width={Math.max(46, hold.length * 11 + 16)} height={30} rx={5} fill={rgba(holdC || C.gold, 0.2)} stroke={holdC || C.gold} strokeWidth={2} />
          <text x={Math.max(46, hold.length * 11 + 16) / 2} y={5} textAnchor="middle" fontFamily={MONO} fontSize={17} fontWeight={700} fill={C.text}>{hold}</text>
        </g>
      ) : null}
      {label ? <text x={0} y={30} textAnchor="middle" fontFamily={FONT} fontSize={19} fontWeight={700} fill={labelC || C.dim}>{label}</text> : null}
    </g>
  );

/** A brass queue rail for one waiter: two posts and a bar, standing on by from x to x+w. */
export const Rail: React.FC<{x: number; by: number; w?: number; o?: number}> = ({x, by, w = 120, o = 1}) => (
  <g opacity={o}>
    <line x1={x} y1={by} x2={x} y2={by - 52} stroke={BRASS} strokeWidth={5} strokeLinecap="round" />
    <line x1={x + w} y1={by} x2={x + w} y2={by - 52} stroke={BRASS} strokeWidth={5} strokeLinecap="round" />
    <line x1={x} y1={by - 50} x2={x + w} y2={by - 50} stroke={BRASS} strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** The gold height post beside a kiosk: from the ground up to `top`, with a label at the top. */
export const HeightPost: React.FC<{x: number; by: number; top: number; label: string; o?: number; grow?: number; c?: string}> =
  ({x, by, top, label, o = 1, grow = 1, c = C.gold}) => {
    const y = mix(by, top, grow);
    return (
      <g opacity={o}>
        <line x1={x} y1={by} x2={x} y2={y} stroke={c} strokeWidth={6} strokeLinecap="round" />
        {Array.from({length: Math.floor((by - y) / 30)}, (_, i) => <line key={i} x1={x - 7} y1={by - (i + 1) * 30} x2={x + 7} y2={by - (i + 1) * 30} stroke={c} strokeWidth={2} />)}
        <rect x={x + 12} y={y - 18} width={label.length * 14 + 20} height={34} rx={6} fill={rgba(c, 0.16)} stroke={c} strokeWidth={2} opacity={grow > 0.95 ? 1 : 0} />
        <text x={x + 22 + (label.length * 14) / 2} y={y + 6} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={c} opacity={grow > 0.95 ? 1 : 0}>{label}</text>
      </g>
    );
  };

/** Ground line. */
export const Ground: React.FC<{x1?: number; x2?: number; by: number; o?: number}> = ({x1 = 860, x2 = 1860, by, o = 1}) => (
  <line x1={x1} y1={by} x2={x2} y2={by} stroke={GROUND} strokeWidth={3} opacity={o} />
);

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

/** A small bordered chip (rule card). */
export const Chip2: React.FC<{c?: string; s?: number; mono?: boolean; children?: React.ReactNode; icon?: 'x' | 'ok'}> = ({c = C.teal, s = 22, mono, children, icon}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 10, padding: `${s * 0.35}px ${s * 0.7}px`, borderRadius: 10, background: rgba(c, 0.1), border: `2px solid ${rgba(c, 0.75)}`, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'nowrap'}}>
    {icon === 'x' ? <Cross size={s * 1.3} /> : icon === 'ok' ? <Tick size={s * 1.3} /> : null}
    {children}
  </div>
);

// ---------------------------------------------------------------- real code (material/ravenscar-guide.pdf)
const L = (t: string, spec = false): PL => ({t, spec});
export const lines = (src: string): PL[] => src.split('\n').map(t => L(t, /--#/.test(t)));

/** protected types: the simple store */
export const STORE = lines(`protected type Store
is
   pragma Priority (10);

   function Get return Integer;
   --# global Store;

   procedure Put (X : in Integer);
   --# global out Store;
   --# derives Store from X;

private
   TheStoredData : Integer := 0;
end Store;`);

/** protected types: the accumulator (end-of-line comments omitted) */
export const ACCUMULATOR = lines(`protected type Accumulator (Pr      : System.Any_Priority;
                            InitVal : Integer)
is
   pragma Priority (Pr);

   function Get return Integer;
   --# global Accumulator;

   procedure Clear;
   --# global out Accumulator;
   --# derives Accumulator from ;

   procedure IncBy (X : in Integer);
   --# global in out Accumulator;
   --# derives Accumulator from Accumulator, X;

private
   CallCount     : Integer := 0;
   TheStoredData : Integer := InitVal;
end Accumulator;`);

/** protected subtypes and the object */
export const ACC_SUBTYPES = lines(`subtype SmallLowAccumulator  is Accumulator (10, 0);
subtype LargeHighAccumulator is Accumulator (Pr      => 20,
                                             InitVal => 100);`);
export const ACC_OBJ = lines(`TheAccumulator : SmallLowAccumulator;`);
export const ACC_OWN = lines(`--# own protected TheAccumulator : Accumulator (priority => 10);`);

/** a protected type with an entry */
export const WAIT_DECL = lines(`protected type Wait
is
   pragma Priority (10);

   entry GetDataWhenReady (X : out Integer);
   --# global in out Wait;
   --# derives X, Wait from Wait;

   procedure Release; -- lifts the barrier
   --# global in out Wait;
   --# derives Wait from Wait;
   ...                -- other operations
private
   TheGuard : Boolean := False; -- simple Boolean barrier used by entry
   State    : Integer := 0;     -- other data
end Wait;`);
/** its body (the entry and Release) */
export const WAIT_BODY = lines(`entry GetDataWhenReady (X : out Integer) when TheGuard
--# global in State; out TheGuard;
--# derives X        from State &
--#         TheGuard from ;
is
begin
  X := State;
  TheGuard := False; -- reset barrier
end GetDataWhenReady;

procedure Release
--# global out TheGuard;
--# derives TheGuard from ;
is
begin
  TheGuard := True;
end Release;`);
export const WAIT_OWN = lines(`--# own protected WaitFor : Wait (priority => 10,
--#                               suspendable);`);

/** the accumulator: the operation as callers see it, and its body */
export const INCBY_SPEC = lines(`procedure IncBy (X : in Integer);
--# global in out Accumulator;
--# derives Accumulator from Accumulator, X;`);
export const INCBY_BODY = lines(`procedure IncBy (X : in Integer)
--# global in out CallCount, TheStoredData;
--# derives CallCount     from * &
--#         TheStoredData from *, X;
is
begin
  CallCount := CallCount + 1;
  TheStoredData := TheStoredData + X;
end IncBy;`);

/** for example: a protected function that calls a protected procedure (not allowed) */
export const PEEK = lines(`function Peek return Integer
--# global Accumulator;
is
begin
   Clear;            -- a protected procedure
   return TheStoredData;
end Peek;`);

/** calling a protected operation */
export const PT_CALL = lines(`protected type PT
...
   procedure Modify;
   --# global in out PT;
   --# derives PT from PT;
...
PO : PT;
...
PO.Modify;`);

/** release by entry (spec of the protected object, the entry's annotation as written) */
export const ENTRY_TPL = lines(`package Q
--# own protected PO : PT (priority => 10, suspendable);
is
   protected type PT is
      pragma Priority (10);

      procedure Signal (D: in Data);
      --# global in out PT;
      --# derives PT from PT, D;

      entry Wait       (D: out Data);
      --# global in PT;
      --# derives D from PT;
   private
      TheData    : Data    := ...;
      TheBarrier : Boolean := False;
   end PT;

   PO : PT;
end Q;`);
export const ENTRY_FIX = lines(`--# global in out PT;
--# derives D, PT from PT;`);
/** the waiting task's body (Q.Data, corrected) */
export const TASK_LOOP = lines(`task body T is
   My_Data : Q.Data;
begin
   loop
      Q.PO.Wait (My_Data);
      Operate_On (My_Data);
   end loop;
end T;`);

/** the protected stack: the package specification */
export const STACK_SPEC = lines(`package Stack
--# own protected State : StackType (priority => 1, suspendable);
is
   procedure Push (X : in Integer);
   --# global in out State;
   --# derives State from *, X;

   procedure ClearAndPush (X : in Integer);
   --# global out State;
   --# derives State from X;

   procedure Pop (X : out Integer);
   --# global in out State;
   --# derives X, State from State;
   --# declare suspends => State;`);
export const SPOP_HEAD = lines(`entry SPop (X : out Integer) when NotEmpty`);
