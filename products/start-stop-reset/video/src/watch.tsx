// The recurring stopwatch of Start, Stop, Reset: the source's own three-button watch (Start, Stop, Reset, a display
// reading 42), drawn large and opened up so each package is a part of its mechanism:
//   buttons = User's interrupt handlers (orange) · a spring-loaded catch = Operate (teal) · the escapement wheel =
//   the Timer task (blue) · the display and its sleeved wire to the port = Display (teal) · a plate in the lid =
//   TuningData · the case back = the main program's partition annotation, drawn as a wiring diagram.
// All drawing is in watch-local units (case 600 x 480, origin at its centre), placed with cx, cy, s.
import React from 'react';
import {C, FONT, MONO, rgba, useS} from './kit';
import type {PL} from './pat';
type K = string | number;

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const bell = (p: number) => Math.max(0, Math.sin(Math.PI * clamp01(p)));
export const smooth = (u: number) => { const v = clamp01(u); return v * v * (3 - 2 * v); };

export const BRASS = '#c9a24a';
export const BRASS_D = '#7d6227';
export const CASE = '#2a2f39';
export const CASE_EDGE = '#5d6575';
export const INNER = '#171a21';

// ---------------------------------------------------------------- geometry (local units)
export const BTN_X = [-150, 0, 150];
export const BTN_LABEL = ['Start', 'Stop', 'Reset'];
export const WHEEL = {x: -110, y: 40, r: 85, n: 15};
export const PIVOT = {x: 40, y: -40};
const ARM = 82.8;
const A_DOWN = (155 * Math.PI) / 180, A_UP = (187 * Math.PI) / 180;
export const pawlTip = (up: number): [number, number] => {
  const a = mix(A_DOWN, A_UP, up);
  return [PIVOT.x + ARM * Math.cos(a), PIVOT.y + ARM * Math.sin(a)];
};
export const pawlAt = (up: number, f: number): [number, number] => {
  const [tx, ty] = pawlTip(up);
  return [mix(PIVOT.x, tx, f), mix(PIVOT.y, ty, f)];
};
export const HOUSING = {x: -230, y: 140, w: 420, h: 96};
export const WIRE = {x0: 190, x1: 302, y: 188};
export const TERM = {x: 318, y: 188};
export const CLOCK = {x: -228, y: -104, r: 30};
/** local -> screen */
export const P = (cx: number, cy: number, s: number, x: number, y: number): [number, number] => [cx + s * x, cy + s * y];

/** A toothed escapement wheel, centred on (0,0). */
export const gearPath = (r: number, n: number) => {
  const ri = r * 0.84;
  let d = '';
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * 2 * Math.PI, a1 = ((i + 0.38) / n) * 2 * Math.PI, a2 = ((i + 0.62) / n) * 2 * Math.PI, a3 = ((i + 1) / n) * 2 * Math.PI;
    const pt = (rr: number, a: number) => `${(rr * Math.cos(a)).toFixed(1)} ${(rr * Math.sin(a)).toFixed(1)}`;
    d += `${i === 0 ? 'M' : 'L'}${pt(ri, a0)} L${pt(r, a1)} L${pt(r, a2)} L${pt(ri, a3)} `;
  }
  return d + 'Z';
};

/** Draw a polyline progressively (0..1). */
export const PartialLine: React.FC<{pts: [number, number][]; p: number; color: string; w?: number; dash?: string; o?: number; cap?: 'round' | 'butt'}> = ({pts, p, color, w = 8, dash, o = 1, cap = 'round'}) => {
  if (p <= 0.001) return null;
  const segs = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  const total = segs.reduce((a, b) => a + b, 0);
  let left = total * clamp01(p);
  const out: [number, number][] = [pts[0]];
  for (let i = 0; i < segs.length && left > 0; i++) {
    const u = Math.min(1, left / segs[i]);
    out.push([mix(pts[i][0], pts[i + 1][0], u), mix(pts[i][1], pts[i + 1][1], u)]);
    left -= segs[i];
  }
  return <polyline points={out.map(q => q.join(',')).join(' ')} fill="none" stroke={color} strokeWidth={w} strokeLinecap={cap} strokeLinejoin="round" strokeDasharray={dash} opacity={o} />;
};

export const LINK_START: [number, number][] = [[-150, -200], [-150, -152], [18, -152]];
export const LINK_STOP: [number, number][] = [[0, -200], [0, -152]];
export const LINK_COMMON: [number, number][] = [[18, -152], [18, -36]];
export const LINK_RESET: [number, number][] = [[150, -200], [150, 140]];

export type WatchProps = {
  cx: number; cy: number; s: number;
  front?: number;              // 1 = closed (front face shown), 0 = cutaway
  count?: string | number;     // the display
  press?: number[];            // per button, 0..1
  wheel?: number;              // wheel angle (rad)
  catchUp?: number;            // 0 holding the wheel, 1 lifted clear
  catchO?: number;             // opacity of the catch (0 to hide it)
  linkSS?: number; linkR?: number;   // draw progress of the Start/Stop and Reset linkages
  sleeve?: number;             // teal sleeve over the port wire, 0..1 drawn
  termGlow?: number;           // the port terminal glowing
  clockO?: number;             // the small clock face
  hand?: number;               // clock hand angle (rad)
  spring?: number;             // re-arm spring visibility
  lid?: number;                // lid swung open to the left (shows TuningData's plate)
  plateHL?: number[];          // per plate row highlight 0..1
  glow?: {user?: number; timer?: number; display?: number; plate?: number};
  dimMech?: number;            // dim everything but the parts named
  wires?: number;              // interrupt wires up from the buttons
  numbers?: number;            // interrupt numbers 1..3 on the caps
  housingO?: number; digitsVivid?: number;
  showWire?: number;
  gate?: number;               // the "for example" gate replacing the catch (6-2)
  digitsFill?: string;
};

/** The stopwatch: front face and/or cutaway works. */
export const Watch: React.FC<WatchProps> = (p) => {
  const {cx, cy, s, front = 1, count = 42, press = [0, 0, 0], wheel = 0, catchUp = 0, catchO = 1, linkSS = 0, linkR = 0, sleeve = 0,
    termGlow = 0, clockO = 0, hand = -Math.PI / 2, spring = 0, lid = 0, plateHL = [], glow = {}, wires = 0, numbers = 0,
    housingO = 1, showWire = 1, gate = 0, digitsFill = '#d9fff6'} = p;
  const inner = 1 - front;
  const [tx, ty] = pawlTip(catchUp);
  const [ax, ay] = pawlAt(catchUp, 0.3);
  const digits = String(count);
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      {/* the lid, swung open to the left, with TuningData's engraved plate */}
      {lid > 0.01 ? (
        <g opacity={clamp01(lid * 1.4)}>
          <path d={`M -300 -190 L ${-300 - 330 * lid} ${-170} L ${-300 - 330 * lid} 260 L -300 280 Z`} fill={CASE} stroke={CASE_EDGE} strokeWidth={4} />
          <g opacity={clamp01((lid - 0.6) / 0.4)}>
            <rect x={-610} y={-110} width={280} height={300} rx={10} fill={BRASS} stroke={BRASS_D} strokeWidth={4} />
            {glow.plate ? <rect x={-618} y={-118} width={296} height={316} rx={14} fill="none" stroke={rgba(C.gold, 0.9 * glow.plate)} strokeWidth={6} /> : null}
            <text x={-470} y={-74} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill="#3b2d10">TuningData</text>
            {[['UserPriority', '31'], ['TimerPriority', '15'], ['DisplayPriority', '31'], ['TimerPeriod', '1 s']].map(([k, v], i) => (
              <g key={k}>
                {plateHL[i] ? <rect x={-600} y={-48 + i * 52} width={260} height={40} rx={6} fill={rgba('#fff3c4', 0.55 * plateHL[i])} /> : null}
                <text x={-590} y={-21 + i * 52} fontFamily={MONO} fontSize={20} fontWeight={700} fill="#4a3913">{k}</text>
                <text x={-352} y={-21 + i * 52} textAnchor="end" fontFamily={MONO} fontSize={22} fontWeight={800} fill="#2d220a">{v}</text>
              </g>
            ))}
          </g>
        </g>
      ) : null}

      {/* interrupt wires running up out of the case from each button */}
      {wires > 0.01 ? BTN_X.map((x, i) => (
        <PartialLine key={i} pts={[[x, -312], [x, -340], [x + (i - 1) * 40, -370]]} p={clamp01(wires * 1.2 - i * 0.1)} color={C.orange} w={5} />
      )) : null}

      {/* case */}
      <rect x={-300} y={-200} width={600} height={480} rx={90} fill={CASE} stroke={CASE_EDGE} strokeWidth={6} />
      {/* buttons */}
      {BTN_X.map((x, i) => {
        const dy = 14 * clamp01(press[i] || 0);
        return (
          <g key={i}>
            <rect x={x - 12} y={-232 + dy} width={24} height={36} fill={CASE_EDGE} />
            <rect x={x - 48} y={-262 + dy} width={96} height={40} rx={10} fill="#3a404c" stroke={rgba(C.orange, 0.55 + 0.45 * (glow.user || 0))} strokeWidth={4} />
            <text x={x} y={-282} textAnchor="middle" fontFamily={FONT} fontSize={30} fontWeight={800} fill={C.text}>{BTN_LABEL[i]}</text>
            {numbers > 0.01 ? <text x={x} y={-233 + dy} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.gold} opacity={clamp01(numbers * 3 - i)}>{i + 1}</text> : null}
          </g>
        );
      })}

      {/* the works */}
      {inner > 0.01 ? (
        <g opacity={inner}>
          <rect x={-272} y={-172} width={544} height={424} rx={70} fill={INNER} stroke={rgba(CASE_EDGE, 0.7)} strokeWidth={2} />
          {/* screws */}
          {[[-230, -130], [230, -130], [-230, 210], [230, 210]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#2e333d" stroke={CASE_EDGE} strokeWidth={2} />)}
          {/* linkages */}
          <PartialLine pts={LINK_START} p={clamp01(linkSS * 1.5)} color={C.orange} w={8} />
          <PartialLine pts={LINK_STOP} p={clamp01(linkSS * 1.5)} color={C.orange} w={8} />
          <PartialLine pts={LINK_COMMON} p={clamp01(linkSS * 1.5 - 0.5)} color={C.orange} w={8} />
          <PartialLine pts={LINK_RESET} p={linkR} color={C.orange} w={8} />
          {/* clock face */}
          {clockO > 0.01 ? (
            <g opacity={clockO}>
              <circle cx={CLOCK.x} cy={CLOCK.y} r={CLOCK.r} fill="#222630" stroke={C.slate} strokeWidth={4} />
              {Array.from({length: 12}, (_, i) => { const a = (i / 12) * 2 * Math.PI; return <line key={i} x1={CLOCK.x + 22 * Math.cos(a)} y1={CLOCK.y + 22 * Math.sin(a)} x2={CLOCK.x + 27 * Math.cos(a)} y2={CLOCK.y + 27 * Math.sin(a)} stroke={C.slate} strokeWidth={2} />; })}
              <line x1={CLOCK.x} y1={CLOCK.y} x2={CLOCK.x + 20 * Math.cos(hand)} y2={CLOCK.y + 20 * Math.sin(hand)} stroke={C.text} strokeWidth={3.5} strokeLinecap="round" />
            </g>
          ) : null}
          {/* escapement wheel (the Timer task) */}
          <g transform={`translate(${WHEEL.x} ${WHEEL.y}) rotate(${(wheel * 180) / Math.PI})`}>
            {glow.timer ? <circle r={WHEEL.r + 14} fill="none" stroke={rgba(C.blue, 0.5 * glow.timer)} strokeWidth={10} /> : null}
            <path d={gearPath(WHEEL.r, WHEEL.n)} fill={rgba(C.blue, 0.22)} stroke={C.blue} strokeWidth={4} strokeLinejoin="round" />
            <circle r={WHEEL.r * 0.45} fill="none" stroke={rgba(C.blue, 0.6)} strokeWidth={3} />
            {[0, 1, 2, 3].map(i => <line key={i} x1={0} y1={0} x2={WHEEL.r * 0.45 * Math.cos(i * Math.PI / 2)} y2={WHEEL.r * 0.45 * Math.sin(i * Math.PI / 2)} stroke={rgba(C.blue, 0.6)} strokeWidth={3} />)}
            <circle r={9} fill={C.blue} />
          </g>
          {/* re-arm spring (the task's Set_True) */}
          {spring > 0.01 ? (
            <g opacity={spring}>
              <polyline points={Array.from({length: 9}, (_, i) => { const u = i / 8; const x = mix(20, ax, u) + (i % 2 ? 8 : -8) * (i > 0 && i < 8 ? 1 : 0); const y = mix(34, ay, u); return `${x},${y}`; }).join(' ')} fill="none" stroke={C.blue} strokeWidth={4} strokeLinejoin="round" />
              <rect x={8} y={32} width={24} height={8} rx={2} fill={C.blue} />
            </g>
          ) : null}
          {/* the catch (Operate) */}
          {catchO > 0.01 ? (
            <g opacity={catchO}>
              <line x1={PIVOT.x} y1={PIVOT.y} x2={tx} y2={ty} stroke={C.teal} strokeWidth={12} strokeLinecap="round" />
              <path d={`M ${tx} ${ty} l -6 14 l 14 -4 Z`} fill={C.teal} />
              <circle cx={PIVOT.x} cy={PIVOT.y} r={11} fill="#0f1115" stroke={C.teal} strokeWidth={4} />
            </g>
          ) : null}
          {/* the gate that replaces it (a for-example sketch) */}
          {gate > 0.01 ? (
            <g opacity={gate}>
              <rect x={-40} y={-70} width={110} height={60} rx={10} fill={rgba(C.teal, 0.14)} stroke={C.teal} strokeWidth={4} />
              <text x={15} y={-33} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.teal}>Gate</text>
            </g>
          ) : null}
          {/* display housing (Display's protected object State) */}
          <g opacity={housingO}>
            {glow.display ? <rect x={HOUSING.x - 10} y={HOUSING.y - 10} width={HOUSING.w + 20} height={HOUSING.h + 20} rx={18} fill="none" stroke={rgba(C.teal, 0.6 * glow.display)} strokeWidth={8} /> : null}
            <rect x={HOUSING.x} y={HOUSING.y} width={HOUSING.w} height={HOUSING.h} rx={12} fill="#10221f" stroke={C.teal} strokeWidth={4} />
            <text x={HOUSING.x + HOUSING.w - 24} y={HOUSING.y + 70} textAnchor="end" fontFamily={MONO} fontSize={62} fontWeight={800} fill={digitsFill}>{digits}</text>
          </g>
          {/* the port wire, its sleeve and the terminal at a fixed address */}
          {showWire > 0.01 ? (
            <g opacity={showWire}>
              <line x1={WIRE.x0} y1={WIRE.y} x2={WIRE.x1} y2={WIRE.y} stroke="#c47a3a" strokeWidth={6} />
              {sleeve > 0.01 ? <rect x={WIRE.x0} y={WIRE.y - 11} width={(WIRE.x1 - WIRE.x0) * clamp01(sleeve)} height={22} rx={11} fill={rgba(C.teal, 0.35)} stroke={C.teal} strokeWidth={3} /> : null}
              {termGlow > 0.01 ? <circle cx={TERM.x} cy={TERM.y} r={26} fill={rgba(C.slate, 0.3 * termGlow)} /> : null}
              <circle cx={TERM.x} cy={TERM.y} r={13} fill="#2a2f39" stroke={C.slate} strokeWidth={4} />
            </g>
          ) : null}
        </g>
      ) : null}

      {/* the front face */}
      {front > 0.01 ? (
        <g opacity={front}>
          <rect x={-300} y={-200} width={600} height={480} rx={90} fill={CASE} stroke={CASE_EDGE} strokeWidth={6} />
          <rect x={-210} y={-80} width={420} height={180} rx={16} fill="#0e1014" stroke={CASE_EDGE} strokeWidth={4} />
          <text x={180} y={52} textAnchor="end" fontFamily={MONO} fontSize={120} fontWeight={800} fill="#e9f7f2">{digits}</text>
        </g>
      ) : null}
    </g>
  );
};

// ---------------------------------------------------------------- the case back: the partition annotation as wiring
export const CB = {
  start: [-220, -120] as [number, number], stop: [-220, -50] as [number, number], reset: [-220, 40] as [number, number], clock: [-220, 140] as [number, number],
  operate: [10, -85] as [number, number], wheel: [115, 5] as [number, number], display: [222, 100] as [number, number], nullStop: [-60, 140] as [number, number],
};
export const WIRE_PATHS: Record<string, [number, number][]> = {
  start: [CB.start, [-120, -120], [-60, -85], CB.operate],
  stop: [CB.stop, [-120, -50], [-60, -85], CB.operate],
  opWheel: [CB.operate, [60, -85], [115, -38]],
  wheelDisp: [[150, 30], [222, 60], CB.display],
  reset: [CB.reset, [-20, 40], [60, 100], CB.display],
  clock: [CB.clock, CB.nullStop],
};
export const WIRE_COLOR: Record<string, string> = {start: C.orange, stop: C.orange, opWheel: C.teal, wheelDisp: C.blue, reset: C.orange, clock: C.slate};

/** Partial length of a polyline, for beads. */
export const along = (pts: [number, number][], u: number): [number, number] => {
  const segs = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  let left = segs.reduce((a, b) => a + b, 0) * clamp01(u);
  for (let i = 0; i < segs.length; i++) {
    if (left <= segs[i]) { const t = left / segs[i]; return [mix(pts[i][0], pts[i + 1][0], t), mix(pts[i][1], pts[i + 1][1], t)]; }
    left -= segs[i];
  }
  return pts[pts.length - 1];
};

export const CaseBack: React.FC<{cx: number; cy: number; s: number; draw?: Record<string, number>; color?: Record<string, string>; endsGreen?: number;
  timerO?: number; broken?: number; selfLoop?: number; litTerm?: Record<string, number>; o?: number}> =
  ({cx, cy, s, draw = {}, color = {}, endsGreen = 0, timerO = 1, broken = 0, selfLoop = 0, litTerm = {}, o = 1}) => (
    <g transform={`translate(${cx} ${cy}) scale(${s})`} opacity={o}>
      <rect x={-300} y={-200} width={600} height={480} rx={90} fill={CASE} stroke={CASE_EDGE} strokeWidth={6} />
      <rect x={-272} y={-172} width={544} height={424} rx={70} fill={BRASS} stroke={BRASS_D} strokeWidth={4} />
      {/* engraved border */}
      <rect x={-252} y={-152} width={504} height={384} rx={58} fill="none" stroke={rgba('#5a4415', 0.5)} strokeWidth={2} />
      {Object.entries(WIRE_PATHS).map(([k, pts]) => {
        const isTimer = k === 'opWheel' || k === 'wheelDisp';
        const p = draw[k] ?? 1;
        const op = isTimer ? timerO : 1;
        const c = color[k] || WIRE_COLOR[k];
        if (k === 'wheelDisp' && broken > 0.01) return <PartialLine key={k} pts={pts} p={p * (1 - 0.55 * broken)} color={C.red} w={9} o={op} />;
        return <PartialLine key={k} pts={pts} p={p} color={c} w={9} o={op} dash={k === 'clock' ? '14 10' : undefined} />;
      })}
      {/* the null stop on the clock wire */}
      {(draw.clock ?? 1) > 0.95 ? <line x1={CB.nullStop[0]} y1={CB.nullStop[1] - 18} x2={CB.nullStop[0]} y2={CB.nullStop[1] + 18} stroke={C.slate} strokeWidth={7} strokeLinecap="round" /> : null}
      {/* Operate's self loop */}
      {selfLoop > 0.01 ? <path d={`M ${CB.operate[0] - 14} ${CB.operate[1] - 14} C ${CB.operate[0] - 60} ${CB.operate[1] - 90}, ${CB.operate[0] + 60} ${CB.operate[1] - 90}, ${CB.operate[0] + 14} ${CB.operate[1] - 14}`} fill="none" stroke={C.teal} strokeWidth={7} strokeDasharray={`${300 * selfLoop} 400`} strokeLinecap="round" /> : null}
      {/* terminals */}
      {(['start', 'stop', 'reset'] as const).map(k => <circle key={k} cx={CB[k][0]} cy={CB[k][1]} r={15} fill="#2a2f39" stroke={(litTerm[k] || 0) > 0.5 ? C.text : C.orange} strokeWidth={5} />)}
      <circle cx={CB.clock[0]} cy={CB.clock[1]} r={15} fill="#2a2f39" stroke={C.slate} strokeWidth={5} />
      <circle cx={CB.operate[0]} cy={CB.operate[1]} r={17} fill={(litTerm.operate || 0) > 0.5 ? C.teal : '#2a2f39'} stroke={endsGreen > 0.5 ? C.green : C.teal} strokeWidth={6} />
      <g opacity={timerO}>
        <g transform={`translate(${CB.wheel[0]} ${CB.wheel[1]})`}>
          <path d={gearPath(36, 10)} fill={(litTerm.wheel || 0) > 0.5 ? rgba(C.blue, 0.6) : rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={4} />
          <circle r={6} fill={C.blue} />
        </g>
      </g>
      <circle cx={CB.display[0]} cy={CB.display[1]} r={17} fill={(litTerm.display || 0) > 0.5 ? C.teal : '#2a2f39'} stroke={endsGreen > 0.5 ? C.green : C.teal} strokeWidth={6} />
    </g>
  );

// ---------------------------------------------------------------- small marks
export const Tick: React.FC<{size?: number; c?: string}> = ({size = 48, c = C.green}) => (
  <svg width={size} height={size} viewBox="0 0 48 48"><circle cx={24} cy={24} r={21} fill={rgba(c, 0.16)} stroke={c} strokeWidth={3} /><path d="M14 25 L21 32 L35 17" fill="none" stroke={c} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Cross: React.FC<{size?: number; c?: string}> = ({size = 48, c = C.red}) => (
  <svg width={size} height={size} viewBox="0 0 48 48"><circle cx={24} cy={24} r={21} fill={rgba(c, 0.16)} stroke={c} strokeWidth={3} /><path d="M16 16 L32 32 M32 16 L16 32" fill="none" stroke={c} strokeWidth={4.5} strokeLinecap="round" /></svg>
);

/** A label block that fades in on a cue (and out on another). */
export const Lbl: React.FC<{at: K; d?: number; x: number; y: number; c?: string; s?: number; w?: number; mono?: boolean; out?: K; center?: boolean; right?: boolean; o?: number; children?: React.ReactNode}> =
  ({at, d = 0, x, y, c = C.text, s = 26, w, mono, out, center, right, o = 1, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const op = S.lin(at, 10, d) * (out === undefined ? 1 : 1 - S.lin(out, 8)) * o;
    if (op < 0.005) return null;
    return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: op, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: 700, color: c, lineHeight: 1.25, textAlign: center ? 'center' : right ? 'right' : undefined, whiteSpace: w ? undefined : 'nowrap'}}>{children}</div>;
  };

/** A small pill tag (screen space). */
export const Pill: React.FC<{x: number; y: number; c: string; o?: number; s?: number; mono?: boolean; children?: React.ReactNode}> = ({x, y, c, o = 1, s = 22, mono = true, children}) => (
  o < 0.005 ? null : <div style={{position: 'absolute', left: x, top: y, opacity: o, padding: `${s * 0.18}px ${s * 0.5}px`, borderRadius: 8, background: rgba(c, 0.16), border: `2px solid ${c}`, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'nowrap'}}>{children}</div>
);

// ---------------------------------------------------------------- real code (the stopwatch example)
const L = (t: string): PL => ({t, spec: /--#/.test(t)});
const lines = (src: string): PL[] => src.split('\n').map(L);

export const TUNING = lines(`package TuningData
is
   -- priorities
   UserPriority    : constant System.Interrupt_Priority := 31;
   TimerPriority   : constant System.Priority := 15;
   DisplayPriority : constant System.Interrupt_Priority := 31;

   -- task periodicities
   TimerPeriod     : constant Ada.Real_Time.Time_Span :=
     Ada.Real_Time.Milliseconds (1000); -- 1 second counter
end TuningData;`);

/** User's specification (long comments wrapped to fit). */
export const USER_SPEC = lines(`package User
--# own protected Buttons : PT -- Buttons will be declared in the package body
--#                 (Interrupt => (StartClock => StartButton,
--#                                StopClock  => StopButton,
--#                                ResetClock => ResetButton),
--#                  -- we provide interrupt stream names for the
--#                  -- three interrupt handlers
--#                  Priority => TuningData.UserPriority);
is
private -- there is no need to make the protected type visible
        -- outside this package
   protected type PT is
      pragma Interrupt_Priority (TuningData.UserPriority);
      -- because the protected type has the interrupt property
      -- it must use pragma Interrupt_Priority

      procedure StartClock;
      --# global out Timer.Operate; -- suspension object that controls the timer
      --# derives Timer.Operate from ;
      pragma Attach_Handler (StartClock, 1);

      procedure StopClock;
      --# global out Timer.Operate;
      --# derives Timer.Operate from ;
      pragma Attach_Handler (StopClock, 2);

      procedure ResetClock;
      --# global in out Display.State;
      --# derives Display.State from *; -- reset the display to 0
      pragma Attach_Handler (ResetClock, 3);
   end PT;
end User;`);

export const TIMER_SPEC = lines(`package Timer
--# own protected Operate (suspendable); -- Operate is a suspension object
--#     task TimingLoop : TT;
is
   procedure StartClock;
   --# global out Operate;
   --# derives Operate from ;

   procedure StopClock;
   --# global out Operate;
   --# derives Operate from ;

private
   task type TT
   --# global    out Operate;
   --#        in out Display.State;
   --#        in     Ada.Real_Time.ClockTime;
   --# derives Operate       from &
   --#         Display.State from * &
   --#         null          from Ada.Real_Time.ClockTime;
   --# declare suspends => Operate;
   is
      pragma Priority (TuningData.TimerPriority);
   end TT;
end Timer;`);

/** Display's specification (long comments wrapped to fit). */
export const DISPLAY_SPEC = lines(`package Display
--# own out       Port; -- an output port ...
--#     protected State : PT (priority => TuningData.DisplayPriority,
--#                           protects => Port); -- which is protected by State
is
   -- these two procedures simply export the protected operations in PT.
   -- Alternatively, we could declare object State in the package
   -- specification and make its operations directly available.
   procedure Initialize;
   --# global in out State;
   --# derives State from *;

   procedure AddSecond;
   --# global in out State;
   --# derives State from *;

private
   protected type PT is
      pragma Interrupt_Priority (TuningData.DisplayPriority);
      -- we need this surprisingly high priority because procedure Reset
      -- is called by interrupt handler User.ResetClock and we would have
      -- a priority ceiling violation if protected object State was lower
      -- than that of the caller.

      -- add 1 second to stored time and send it to port
      procedure Increment;
      --# global in out PT;
      --# derives PT from *;

      -- clear time to 0 and send it to port
      procedure Reset;
      --# global in out PT;
      --# derives PT from *;

   private
      Counter : Natural := 0; -- the second counter
   end PT;
end Display;`);

/** The main program; the StopButton comment, wrapped in the print, is on one line again. */
export const MAIN = lines(`with User, Timer, Display;
--# inherit User, Timer, Display, Ada.Real_Time;
--# main_program;
--# global in     User.StartButton,
--#               User.StopButton,
--#               User.ResetButton,
--#               Ada.Real_Time.ClockTime;
--#        in out Timer.Operate,
--#               Display.State;
--# derives Timer.Operate from *,
--#                            User.StartButton,
--#                            User.StopButton &
--#         Display.State from *,
--#                            Timer.Operate,
--#                            User.StartButton,
--#                            User.StopButton,
--#                            User.ResetButton &
--#         null          from Ada.Real_Time.ClockTime;
procedure Main
--# derives ;
is
   pragma Priority (10);
begin
   null;
end Main;`);

export const TIMER_SS = lines(`procedure StartClock is
begin
   Ada.Synchronous_Task_Control.Set_True (Operate);
end StartClock;

procedure StopClock is
begin
   Ada.Synchronous_Task_Control.Set_False (Operate);
end StopClock;`);

/** Timer's task body, comments as in the source but wrapped to fit. */
export const TT_BODY = lines(`task body TT is
   Release_Time : Ada.Real_Time.Time;
   Period : constant Ada.Real_Time.Time_Span :=
     TuningData.TimerPeriod;
begin
   Display.Initialize; -- ensure we get 0 on the screen at start up
   loop
      -- wait until user allows clock to run
      Ada.Synchronous_Task_Control.Suspend_Until_True (Operate);
      -- Keep the task running, the previous call will have set
      -- Operate to False. Note that this is rather questionable -
      -- we risk a race condition with the operation of the user's
      -- stop button. More robust solutions are left as an
      -- exercise for the reader!
      Ada.Synchronous_Task_Control.Set_True (Operate);
      -- once running, count the seconds
      Release_Time := Ada.Real_Time.Clock; -- must be simple assignment
      Release_Time := Release_Time + Period;
      delay until Release_Time;
      -- each time round, update the display
      Display.AddSecond;
   end loop;
end TT;`);

export const USER_BODY = [
  lines(`procedure StartClock is
begin
   Timer.StartClock;
end StartClock;`),
  lines(`procedure StopClock is
begin
   Timer.StopClock;
end StopClock;`),
  lines(`procedure ResetClock is
begin
   Display.Initialize;
end ResetClock;`),
];

export const DISPLAY_BODY = lines(`package body Display
is
   State : PT;
   Port  : Integer;
   for Port'Address use 16#FFFF_FFFF#;

   protected body PT is
      procedure Increment
      --# global in out Counter; out Port; -- refined annotation
      --# derives Port, Counter from Counter;
      is
      begin
         Counter := Counter + 1;
         Port := Counter;
      end Increment;

      procedure Reset
      --# global out Counter, Port;
      --# derives Counter, Port from ;
      is
      begin
         Counter := 0;
         Port := Counter;
      end Reset;
   end PT;

   procedure Initialize is begin State.Reset; end Initialize;
   procedure AddSecond  is begin State.Increment; end AddSecond;
end Display;`);

/** A race-free timer, sketched for the video (annotations omitted). */
export const GATE = lines(`protected type Gate is
   pragma Interrupt_Priority (31);
   procedure Start;          -- Running := True
   procedure Stop;           -- Running := False
   entry Wait_Running;       -- when Running
private
   Running : Boolean := False;
end Gate;`);
