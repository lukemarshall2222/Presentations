// Read Twice, Different Answer: the recurring irrigated valley with tracer dye. Variables are basins, statements are
// channels, tasks and handlers are fields, a shared (communicating) variable is a teal basin between fields that any
// field can refill at any moment, a moded protected variable is a weir to the river, and the main program's partition
// annotation is the watershed map pinned at the head of the valley. Plus small shared pieces and the real code.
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

export const WATER = '#27455a';
export const WATER_L = '#3b6680';
export const STONE = '#5c6270';
export const EARTH = '#2a2f27';
export const INK = '#4a2f9c';        // lilac ink on the parchment map
export const PARCH = '#e8dec4';
export const DYE = {blue: C.blue, green: C.green, amber: C.gold, lilac: C.violet, rose: C.red};
export const KIND = {task: C.blue, handler: C.orange, main: C.slate};

/** A basin: an oval pool with a stone rim, seen from a little above. dye colours the water (dyeO 0..1). shared → teal rim. */
export const Basin: React.FC<{x: number; y: number; rx?: number; ry?: number; shared?: boolean; dye?: string; dyeO?: number; label?: string; labelC?: string; o?: number; level?: number; private_?: boolean; sub?: string}> =
  ({x, y, rx = 70, ry = 30, shared, dye, dyeO = 0, label, labelC, o = 1, level = 1, private_, sub}) => (
    <g opacity={o}>
      <ellipse cx={x} cy={y + 6} rx={rx + 6} ry={ry + 6} fill={rgba('#000000', 0.35)} />
      <ellipse cx={x} cy={y} rx={rx + 5} ry={ry + 5} fill={shared ? rgba(C.teal, 0.25) : STONE} stroke={shared ? C.teal : '#7a808c'} strokeWidth={shared ? 5 : 2.5} />
      <ellipse cx={x} cy={y + (1 - level) * ry * 0.6} rx={rx * (0.6 + 0.4 * level)} ry={ry * (0.6 + 0.4 * level)} fill={WATER} />
      {dye && dyeO > 0.005 ? <ellipse cx={x} cy={y + (1 - level) * ry * 0.6} rx={rx * (0.6 + 0.4 * level)} ry={ry * (0.6 + 0.4 * level)} fill={dye} opacity={0.9 * dyeO} /> : null}
      <ellipse cx={x - rx * 0.3} cy={y - ry * 0.35} rx={rx * 0.32} ry={ry * 0.16} fill={rgba('#ffffff', 0.12)} />
      {private_ ? <ellipse cx={x} cy={y} rx={rx + 14} ry={ry + 14} fill="none" stroke={rgba(C.teal, 0.8)} strokeWidth={3} strokeDasharray="6 7" /> : null}
      {label ? <text x={x} y={y + ry + 38} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={700} fill={labelC || (shared ? C.teal : C.text)}>{label}</text> : null}
      {sub ? <text x={x} y={y + ry + 66} textAnchor="middle" fontFamily={FONT} fontSize={19} fontWeight={600} fill={C.dim}>{sub}</text> : null}
    </g>
  );

/** A path through points, with gentle curves (quadratic midpoints). */
export const pathOf = (pts: [number, number][]) => {
  if (pts.length < 2) return '';
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x, y] = pts[i], [nx, ny] = pts[i + 1];
    d += ` Q${x},${y} ${(x + nx) / 2},${(y + ny) / 2}`;
  }
  const L = pts[pts.length - 1];
  d += ` L${L[0]},${L[1]}`;
  return d;
};
const plen = (pts: [number, number][]) => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0) * 1.05;

/** A channel: a water-filled ditch along pts. draw 0..1 lays it; flow {c, p} runs dye along it (p 0..1). */
export const Channel: React.FC<{pts: [number, number][]; draw?: number; flow?: {c: string; p: number} | null; w?: number; o?: number; dashed?: boolean; c?: string}> =
  ({pts, draw = 1, flow, w = 12, o = 1, dashed, c}) => {
    const d = pathOf(pts), L = plen(pts);
    return (
      <g opacity={o}>
        <path d={d} fill="none" stroke={c || '#1c2b36'} strokeWidth={w + 6} strokeLinecap="round" strokeDasharray={dashed ? '4 14' : `${L} ${L}`} strokeDashoffset={dashed ? 0 : L * (1 - draw)} opacity={dashed ? draw : 1} />
        {dashed ? null : <path d={d} fill="none" stroke={WATER_L} strokeWidth={w} strokeLinecap="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - draw)} />}
        {flow && flow.p > 0.001 ? <path d={d} fill="none" stroke={flow.c} strokeWidth={w - 2} strokeLinecap="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - clamp01(flow.p))} opacity={0.95} /> : null}
      </g>
    );
  };

/** A terraced field: one task (blue), handler (orange) or the main program's own thread (slate). */
export const Field: React.FC<{x: number; y: number; w: number; h: number; kind?: 'task' | 'handler' | 'main'; label?: string; o?: number; draw?: number; outline?: boolean}> =
  ({x, y, w, h, kind = 'task', label, o = 1, draw = 1, outline}) => {
    const c = KIND[kind];
    const rows = Math.floor(h / 26);
    return (
      <g opacity={o}>
        <rect x={x} y={y} width={w} height={h} rx={22} fill={outline ? 'none' : rgba(c, 0.09)} stroke={rgba(c, outline ? 0.45 : 0.8)} strokeWidth={outline ? 2 : 3} strokeDasharray={outline ? '8 8' : undefined} />
        {outline ? null : Array.from({length: rows}, (_, i) => (
          <line key={i} x1={x + 24} y1={y + 26 + i * 26} x2={x + 24 + (w - 48) * clamp01(draw * 1.3 - i * 0.04)} y2={y + 26 + i * 26} stroke={rgba(c, 0.16)} strokeWidth={2} />
        ))}
        {label ? <text x={x + 22} y={y - 14} fontFamily={MONO} fontSize={24} fontWeight={700} fill={c}>{label}</text> : null}
      </g>
    );
  };

/** A falling drop of dye; p 0..1 from (x, y0) to (x, y1). */
export const Drop: React.FC<{x: number; y0: number; y1: number; p: number; c: string; r?: number}> = ({x, y0, y1, p, c, r = 11}) => {
  if (p <= 0 || p >= 1) return null;
  const y = mix(y0, y1, p * p);
  return <path d={`M${x},${y - r * 1.8} Q${x + r},${y - r * 0.2} ${x},${y + r} Q${x - r},${y - r * 0.2} ${x},${y - r * 1.8} Z`} fill={c} stroke={rgba('#000', 0.3)} strokeWidth={1.5} />;
};

/** A sluice gate across a channel end: open 0..1 lifts it. */
export const Sluice: React.FC<{x: number; y: number; open: number; c?: string; w?: number}> = ({x, y, open, c = '#8a8f9a', w = 34}) => (
  <g>
    <rect x={x - w / 2 - 6} y={y - 34} width={8} height={56} fill="#454b57" />
    <rect x={x + w / 2 - 2} y={y - 34} width={8} height={56} fill="#454b57" />
    <rect x={x - w / 2} y={y - 18 - open * 30} width={w} height={26} rx={3} fill={c} stroke="#2b2f37" strokeWidth={2} />
  </g>
);

/** A weir at the valley's edge, spilling into a river that runs off. */
export const Weir: React.FC<{x: number; y: number; o?: number; spill?: number; label?: string}> = ({x, y, o = 1, spill = 0, label}) => (
  <g opacity={o}>
    <path d={`M${x + 40},${y + 10} C${x + 160},${y + 60} ${x + 220},${y + 180} ${x + 330},${y + 230}`} fill="none" stroke={WATER_L} strokeWidth={46} strokeLinecap="round" />
    <path d={`M${x + 40},${y + 10} C${x + 160},${y + 60} ${x + 220},${y + 180} ${x + 330},${y + 230}`} fill="none" stroke={rgba('#ffffff', 0.18)} strokeWidth={4} strokeDasharray="18 22" strokeDashoffset={-spill * 400} />
    <rect x={x - 56} y={y - 26} width={112} height={44} rx={8} fill={rgba(C.teal, 0.35)} stroke={C.teal} strokeWidth={4} />
    {[0, 1, 2, 3].map(i => <line key={i} x1={x - 40 + i * 26} y1={y + 18} x2={x - 40 + i * 26 + 6} y2={y + 34 + 8 * Math.sin(spill * 9 + i)} stroke={rgba('#cfe9ff', 0.6)} strokeWidth={3} />)}
    {label ? <text x={x} y={y - 42} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={700} fill={C.teal}>{label}</text> : null}
  </g>
);

/** The watershed map: a parchment strip pinned at the head of the valley, written in lilac ink. */
export const Parch: React.FC<{x: number; y: number; w: number; lines: {t: string; at?: K; c?: string}[]; s?: number; o?: number; title?: string; children?: React.ReactNode}> =
  ({x, y, w, lines, s = 22, o = 1, title, children}) => {
    const S = useS();
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, color: C.text}}>
        <div style={{position: 'relative', boxSizing: 'border-box', width: w, padding: '18px 26px 16px', borderRadius: 6, background: `linear-gradient(180deg, ${PARCH}, #d9ccab)`, boxShadow: '0 14px 34px rgba(0,0,0,0.5)', border: '2px solid #b9a77c', color: '#2b2416'}}>
          {[18, w - 18].map((px, i) => <div key={i} style={{position: 'absolute', left: px - 7, top: -8, width: 14, height: 14, borderRadius: 99, background: '#9a7a3a', border: '2px solid #5e4720'}} />)}
          {title ? <div style={{fontFamily: FONT, fontSize: 17, fontWeight: 800, letterSpacing: 1.5, textTransform: 'uppercase', color: '#7d6a45', marginBottom: 8}}>{title}</div> : null}
          {lines.map((l, i) => {
            const vis = l.at === undefined ? 1 : S.lin(l.at, 12);
            return <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.45, whiteSpace: 'pre', color: l.c || INK, fontWeight: 700, opacity: vis}}>{l.t}</div>;
          })}
          {children}
        </div>
      </div>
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
export const Lbl: React.FC<{at: K; d?: number; x: number; y: number; c?: string; s?: number; w?: number; mono?: boolean; out?: K; center?: boolean; weight?: number; children?: React.ReactNode}> =
  ({at, d = 0, x, y, c = C.text, s = 26, w, mono, out, center, weight = 700, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const o = S.lin(at, 10, d) * (out === undefined ? 1 : 1 - S.lin(out, 8));
    if (o <= 0.001) return null;
    return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: weight, color: c, lineHeight: 1.25, textAlign: center ? 'center' : undefined, whiteSpace: w ? undefined : 'nowrap'}}>{children}</div>;
  };

/** A tag chip: small rounded label. */
export const TagChip: React.FC<{c?: string; s?: number; mono?: boolean; children?: React.ReactNode}> = ({c = C.dim, s = 20, mono, children}) => (
  <span style={{display: 'inline-block', padding: `${s * 0.25}px ${s * 0.6}px`, borderRadius: 8, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: 700, color: c, background: rgba(c, 0.12), border: `2px solid ${rgba(c, 0.6)}`, whiteSpace: 'nowrap'}}>{children}</span>
);

// ---------------------------------------------------------------- real code (material/ravenscar-guide.pdf)
const L = (t: string, spec = false): PL => ({t, spec});
export const lines = (src: string): PL[] => src.split('\n').map(t => L(t, /--#/.test(t)));

/** the main program and its partition annotation (main subprogram example) */
export const MAIN = lines(`with P;           -- P is the only other package in the program closure and declares a task
--# inherit P;
--# main_program; -- main program annotation
--# global in out P.State; -- partition annotation follows main_program
--# derives P.State from P.State;
procedure Main
--# derives ; -- this is the flow relation for the environment task only
is
  pragma Priority (10); -- a priority is mandatory and must appear here
begin
   null; -- all the real work is done somewhere else, in this case by the task in package P
end Main;`);
/** the same, without its long end-of-line comments (for narrow cards) */
export const MAIN_SHORT = lines(`with P;
--# inherit P;
--# main_program;
--# global in out P.State;
--# derives P.State from P.State;
procedure Main
--# derives ;
is
  pragma Priority (10);
begin
   null;
end Main;`);

/** a swap through a shared variable, as first annotated (thread-level flow example) */
export const SWAP = lines(`procedure Swap (X, Y : in out Integer)
--# global out T; -- T is a communicating protected variable
--# derives Y    from X &
--#         X    from Y &
--#         T    from X;
is
begin
   T := X; -- definitely puts X in T and this value may get read by another thread
   X := Y; -- no communicating variables involved, straightforward assignment
   Y := T; -- T may no longer have X in it, another thread may have updated it
end Swap;`);
/** the same, comments trimmed to fit beside the valley */
export const SWAP_SHORT = lines(`procedure Swap (X, Y : in out Integer)
--# global out T;
--# derives Y    from X &
--#         X    from Y &
--#         T    from X;
is
begin
   T := X;
   X := Y;
   Y := T;
end Swap;`);
/** the corrected annotation, as given */
export const SWAP_FIXED_GLOBAL = '--# global in out T;';
export const SWAP_FIXED_DERIVES = '--# derives Y    from X, T &';

/** three operations on a communicating protected variable P (single-update rule) */
export const P_OPS = lines(`procedure SetTo (X : in Integer);
--# global out P;
--# derives P from X; -- updates P without referencing it

procedure Modify;
--# global in out P;
--# derives P from P;

procedure Get (X : out Integer);
--# global in P;
--# derives X from P;`);
export const SEQ = lines(`SetTo (10);
Modify;
SetTo (20); --!
SetTo (30); --!
Get (X);`);
/** for example: compute in a local, write the shared variable once */
export const SEQ_ONCE = lines(`V := 10;
V := V * 2;     -- for example
V := V + 10;
SetTo (V);
Get (X);`);

/** a protected body with postconditions (proof support example) */
export const ACC_A = lines(`protected body Accumulator
is
   function Get return Integer
   --# global TheStoredData;
   --# return TheStoredData;
   is
   begin
      return TheStoredData;
   end Get;

   procedure Clear
   --# global out CallCount, TheStoredData;
   --# derives CallCount, TheStoredData from ;
   --# post CallCount = 0 and TheStoredData = InitVal;
   is
   begin
     CallCount := 0;
     TheStoredData := InitVal;
   end Clear;`);
export const ACC_B = lines(`   procedure IncBy (X : in Integer)
   --# global in out CallCount, TheStoredData;
   --# derives CallCount     from * &
   --#         TheStoredData from *, X;
   --# post CallCount = CallCount~ + 1 and
   --#      TheStoredData = TheStoredData~ + X;
   is
   begin
     CallCount := CallCount + 1;
     TheStoredData := TheStoredData + X;
   end IncBy;
end Accumulator;`);

/** the stopwatch program's partition annotation, its first lines (comments omitted) */
export const STOPWATCH_PREVIEW = `--# main_program;
--# global in     User.StartButton,
--#               User.StopButton,
--#               User.ResetButton,
--#               Ada.Real_Time.ClockTime; …`;
