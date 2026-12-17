// Same Clock, Fewer Rules, scenes 7-1 (two rows of ticks), 8-1 (the sealed crates), 8-2 (from steel to daylight),
// 9-1 (what's still tied, pause beat 3) and 10-1 (two ships, outro).
// Untie scenes open on the big ship, untie the next reef on {untie}, then the ship shrinks into the bottom-right
// corner (CORNER) and stays there, small, for the rest of the scene. 9-1 sends it to the same corner for the pause.
import React from 'react';
import {whiteBalance} from '@remotion/effects/white-balance';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Chip, Ring} from '../kit';
import {Src} from '../pat';
import {Fx, Illus} from '../fx';
import {Ship, Water, shipGeom, useShipGeom, ShipProps, ROPE, ROPE_D, SAND, SAND_D, COPPER, COPPER_D, SLATE_SAIL, WOOD, HULL, HULL_L, SPAR, G, shade} from '../ship';

const cl = (v: number) => Math.max(0, Math.min(1, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const bell = (p: number) => Math.max(0, Math.sin(Math.PI * cl(p)));
const typed = (t: string, p: number) => t.slice(0, Math.round(t.length * cl(p)));

const TickMark: React.FC<{x: number; y: number; s?: number; c?: string; p?: number}> = ({x, y, s = 40, c = C.green, p = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s / 48})`} opacity={cl(p * 2)}>
    <circle cx={24} cy={24} r={21} fill={rgba(c, 0.16)} stroke={c} strokeWidth={3} />
    <path d="M14 25 L21 32 L35 17" fill="none" stroke={c} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - cl(p * 1.4 - 0.3)} />
  </g>
);
const CrossMark: React.FC<{x: number; y: number; s?: number; c?: string; p?: number}> = ({x, y, s = 40, c = C.red, p = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s / 48})`} opacity={cl(p * 2)}>
    <circle cx={24} cy={24} r={21} fill={rgba(c, 0.16)} stroke={c} strokeWidth={3} />
    <path d="M16 16 L32 32 M32 16 L16 32" fill="none" stroke={c} strokeWidth={4.5} strokeLinecap="round" />
  </g>
);

// ================================================================ the untie opener and the corner ship (7-1, 8-1, 8-2)
const BIG = {x: 1250, y: 900, s: 1};
const CORNER = {x: 1730, y: 968, s: 0.2};
const shipAt = (m: number) => ({x: mix(BIG.x, CORNER.x, m), y: mix(BIG.y, CORNER.y, m), scale: BIG.s * Math.pow(CORNER.s / BIG.s, cl(m))});
/** The big ship unties reef i on {untie}; once the band has dropped it shrinks into the bottom-right corner. */
const UntieShip: React.FC<{i: number}> = ({i}) => {
  const S = useS();
  const m = S.ease('untie', 24, 32);
  return (
    <Svg>
      <Ship {...shipAt(m)} open={i} untie={{i, at: 'untie'}} pure={1} pureLabel={1} tags={1 - cl(m * 2.5)} rigTags={1 - cl(m * 2.5)} calm={m} />
    </Svg>
  );
};

// ================================================================ 7-1 · two rows of ticks
const RX0 = 300, PXS = 600, RY = 770, T1Y = 340, T2Y = 620;
const tx = (t: number) => RX0 + t * PXS;
const WORK = [0.04, 0.03, 0.04, 0.03], PRE = [0, 0.04, 0, 0.02];
const REL1 = [0, 0.5, 1, 1.5, 2];
const REL2 = [0];
for (let k = 0; k < 4; k++) REL2.push(+(REL2[k] + WORK[k] + PRE[k] + 0.5).toFixed(3));
/** relay: command arrivals, and the actuations a `delay 0.2` after each switch allows */
const ARR = [0.10, 0.18, 0.22, 0.26, 0.70, 1.15, 1.22, 1.80];
const ACT: number[] = [];
{ let ready = 0; ARR.forEach(a => { const t = Math.max(a, ready); ACT.push(t); ready = t + 0.2; }); }

/** One row of task releases: a mark drops at each release, then work (orange), preemption (slate), then the delay. */
const Releases: React.FC<{y: number; rel: number[]; t0: number; fps: number; untilGrid?: boolean; o?: number; flag?: number}> = ({y, rel, t0, fps, untilGrid, o = 1, flag = 0}) => {
  const S = useS();
  const tau = (S.f - t0) / fps;
  if (tau < -0.2 || o <= 0.001) return null;
  return (
    <g opacity={o}>
      {rel.map((r, k) => {
        const d = cl((S.f - (t0 + r * fps)) / 9);
        if (d <= 0) return null;
        const last = k === rel.length - 1;
        const x = tx(r);
        const rose = last && flag > 0;
        const mc = rose ? C.red : C.blue;
        const w = last ? 0 : WORK[k], p = last ? 0 : PRE[k];
        const ww = PXS * Math.max(0, Math.min(w, tau - r));
        const pw = PXS * Math.max(0, Math.min(p, tau - r - w));
        const dEnd = last ? r : untilGrid ? rel[k + 1] : rel[k + 1];
        const ds = r + w + p;
        const dw = PXS * Math.max(0, Math.min(dEnd - ds, tau - ds));
        return (
          <g key={k}>
            {ww > 0 ? <rect x={x} y={y - 9} width={ww} height={18} rx={3} fill={C.orange} /> : null}
            {pw > 0 ? <rect x={x + PXS * w} y={y - 9} width={pw} height={18} rx={3} fill={C.slate} /> : null}
            {dw > 0 ? <line x1={tx(ds) + 3} y1={y} x2={tx(ds) + dw} y2={y} stroke={rgba(C.blue, 0.75)} strokeWidth={3} strokeDasharray="7 6" /> : null}
            <g transform={`translate(0 ${-(1 - d) * 60})`} opacity={cl(d * 2)}>
              <line x1={x} y1={y - 48} x2={x} y2={y + 2} stroke={mc} strokeWidth={5} strokeLinecap="round" />
              <circle cx={x} cy={y - 50} r={9} fill={mc} />
            </g>
          </g>
        );
      })}
    </g>
  );
};

const Relay: React.FC<{p: number; closed: number; click: number; cool: number}> = ({p, closed, click, cool}) => {
  if (p <= 0.001) return null;
  const px = 1075, py = 245, L = 440;
  const ang = mix(-4, 4.6, closed) * Math.PI / 180;
  const ex = px + L * Math.cos(ang), ey = py + L * Math.sin(ang);
  const coilTurns = Array.from({length: 17}, (_, k) => 284 + k * 9);
  return (
    <g opacity={cl(p * 1.5)} transform={`translate(0 ${(1 - p) * 30})`}>
      {/* base, yoke, pivot */}
      <rect x={1000} y={440} width={560} height={18} rx={4} fill="#4a5262" stroke={C.slate} strokeWidth={2} />
      <path d={`M1032,440 L1032,${py - 20} L${px},${py - 20}`} fill="none" stroke="#6b7588" strokeWidth={14} strokeLinejoin="round" />
      {/* the coil: slate core, copper windings */}
      <rect x={1112} y={270} width={76} height={170} rx={6} fill="#5b6576" />
      {coilTurns.map((y, k) => <line key={k} x1={1100} y1={y} x2={1200} y2={y} stroke={k % 2 ? COPPER : shade(COPPER, -0.2)} strokeWidth={6} strokeLinecap="round" />)}
      <rect x={1120} y={256} width={60} height={14} rx={3} fill="#8a94a6" />
      {/* the fixed contact */}
      <rect x={1500} y={294} width={30} height={146} rx={4} fill="#5b6576" />
      <rect x={1494} y={288} width={42} height={10} rx={3} fill="#cfd6e0" />
      {/* the armature: a copper lever that snaps down onto the coil */}
      <g transform={`rotate(${ang * 180 / Math.PI} ${px} ${py})`}>
        <rect x={px} y={py - 7} width={L} height={14} rx={6} fill={COPPER} stroke={COPPER_D} strokeWidth={2} />
        <rect x={px + L - 36} y={py + 6} width={34} height={8} rx={2} fill="#cfd6e0" />
      </g>
      <circle cx={px} cy={py} r={10} fill="#8a94a6" stroke="#cfd6e0" strokeWidth={2} />
      {/* click */}
      {click > 0.01 ? Array.from({length: 6}, (_, k) => {
        const a = (-150 + k * 24) * Math.PI / 180;
        const r0 = 26 + 10 * (1 - click), r1 = 44 + 12 * (1 - click);
        return <line key={k} x1={ex - 18 + r0 * Math.cos(a)} y1={ey + 8 + r0 * Math.sin(a)} x2={ex - 18 + r1 * Math.cos(a)} y2={ey + 8 + r1 * Math.sin(a)} stroke={C.gold} strokeWidth={3.5} strokeLinecap="round" opacity={click} />;
      }) : null}
      {/* cool-down bar */}
      <text x={1232} y={392} fontFamily={FONT} fontSize={19} fontWeight={700} fill={COPPER}>cool-down, 0.2 s</text>
      <rect x={1232} y={402} width={240} height={16} rx={8} fill={rgba(COPPER, 0.12)} stroke={rgba(COPPER, 0.7)} strokeWidth={2} />
      {cool > 0 ? <rect x={1234} y={404} width={236 * cl(cool)} height={12} rx={6} fill={COPPER} /> : null}
      {/* labels */}
      <text x={1150} y={488} textAnchor="middle" fontFamily={FONT} fontSize={20} fontWeight={600} fill={C.dim}>coil</text>
      <text x={1290} y={200} textAnchor="middle" fontFamily={FONT} fontSize={20} fontWeight={600} fill={C.dim}>armature</text>
      <text x={1515} y={488} textAnchor="middle" fontFamily={FONT} fontSize={20} fontWeight={600} fill={C.dim}>contact</text>
    </g>
  );
};

const PER_CODE = 'delay until Next; Next := Next + Period;';
const REL_CODE = 'loop Work; delay 0.5; end loop;';
const RELAY_CODE = [
  'Max_Per_Second : constant := 5;',
  '...',
  'loop',
  '   Commands.Get (C);      --  wait for a command',
  '   Actuate (C);',
  '   delay 1.0 / Max_Per_Second;',
  'end loop;',
];

export const S0501: React.FC = () => {
  const S = useS();
  const rulerP = S.ease('until', 30);
  const rowsO = 1 - S.lin('relay', 12);
  const t1 = S.at('until', 235), f1 = 72;
  const t2 = S.at('drift', 105), f2 = 85;
  const drift = S.ease('drift', 16, 316);
  // relay simulation (sim seconds from {cool})
  const T0 = S.at('cool', -6), FB = 90;
  const tau = (S.f - T0) / FB;
  const simOn = tau > -0.05;
  const closed = Math.max(0, ...ACT.map(a => { const d = tau - a; return d < 0 ? 0 : d < 0.07 ? 1 : cl(1 - (d - 0.07) / 0.05); }));
  const click = Math.max(0, ...ACT.map(a => { const d = (tau - a) * FB; return d < 0 ? 0 : cl(1 - d / 14); }));
  const lastAct = ACT.filter(a => a <= tau).pop();
  const cool = lastAct === undefined ? 0 : tau - lastAct < 0.2 ? (tau - lastAct) / 0.2 : 0;
  const relayP = S.ease('relay', 24, 14);
  const laneP = S.ease('relay', 20, 40);
  return (
    <>
      <Svg>
        {/* the time ruler */}
        {rulerP > 0 ? (
          <g>
            <line x1={RX0} y1={RY} x2={mix(RX0, tx(2.25), rulerP)} y2={RY} stroke={C.slate} strokeWidth={4} strokeLinecap="round" />
            {Array.from({length: 23}, (_, k) => {
              const t = k / 10, x = tx(t);
              if (x > mix(RX0, tx(2.25), rulerP)) return null;
              const major = k % 5 === 0;
              return (
                <g key={k}>
                  <line x1={x} y1={RY - (major ? 12 : 6)} x2={x} y2={RY + (major ? 12 : 6)} stroke={C.slate} strokeWidth={major ? 3 : 2} />
                  {major ? <text x={x} y={RY + 44} textAnchor="middle" fontFamily={FONT} fontSize={26} fontWeight={600} fill={C.slate}>{t === 0 ? '0 s' : `${t} s`}</text> : null}
                </g>
              );
            })}
          </g>
        ) : null}
        {/* faint gridlines every 0.5 s through both rows */}
        {rulerP > 0 && rowsO > 0 ? REL1.map((r, k) => (
          <g key={k} opacity={rowsO * cl(rulerP * 2 - k * 0.2)}>
            <line x1={tx(r)} y1={T1Y - 70} x2={tx(r)} y2={T1Y + 22} stroke={rgba(C.slate, 0.35)} strokeWidth={2} strokeDasharray="4 6" />
            {S.on('drift') ? <line x1={tx(r)} y1={T2Y - 70} x2={tx(r)} y2={T2Y + 22} stroke={rgba(C.slate, 0.35 * S.lin('drift', 12))} strokeWidth={2} strokeDasharray="4 6" /> : null}
          </g>
        )) : null}
        {/* row tracks and labels */}
        <g opacity={rowsO}>
          {S.on('until', 20) ? <line x1={RX0} y1={T1Y} x2={tx(2.25)} y2={T1Y} stroke={rgba(C.slate, 0.4)} strokeWidth={2} opacity={S.lin('until', 14, 20)} /> : null}
          {S.on('until', 20) ? <text x={110} y={T1Y + 8} fontFamily={MONO} fontSize={22} fontWeight={700} fill={C.blue} opacity={S.lin('until', 14, 20)}>delay until</text> : null}
          {S.on('drift', 10) ? <line x1={RX0} y1={T2Y} x2={tx(2.25)} y2={T2Y} stroke={rgba(C.slate, 0.4)} strokeWidth={2} opacity={S.lin('drift', 14, 10)} /> : null}
          {S.on('drift', 10) ? <text x={110} y={T2Y + 8} fontFamily={MONO} fontSize={22} fontWeight={700} fill={C.blue} opacity={S.lin('drift', 14, 10)}>delay 0.5</text> : null}
        </g>
        <Releases y={T1Y} rel={REL1} t0={t1} fps={f1} untilGrid o={rowsO} />
        <Releases y={T2Y} rel={REL2} t0={t2} fps={f2} o={rowsO} flag={drift} />
        {/* the drift bracket */}
        {drift > 0 && rowsO > 0 ? (
          <g opacity={drift * rowsO}>
            <path d={`M${tx(2)},${T2Y - 84} L${tx(2)},${T2Y - 96} L${tx(REL2[4])},${T2Y - 96} L${tx(REL2[4])},${T2Y - 84}`} fill="none" stroke={C.red} strokeWidth={3} />
            <text x={(tx(2) + tx(REL2[4])) / 2} y={T2Y - 108} textAnchor="middle" fontFamily={FONT} fontSize={28} fontWeight={800} fill={C.red}>drift</text>
          </g>
        ) : null}
        {/* the relay */}
        <Relay p={relayP} closed={simOn ? closed : 0} click={simOn ? click : 0} cool={simOn ? cool : 0} />
        {/* arrivals lane and switches on the ruler */}
        {laneP > 0 ? (
          <g opacity={laneP}>
            <line x1={RX0} y1={T2Y} x2={tx(2.25)} y2={T2Y} stroke={rgba(C.blue, 0.35)} strokeWidth={2} />
            <text x={110} y={T2Y + 8} fontFamily={FONT} fontSize={24} fontWeight={700} fill={C.blue}>commands</text>
            <text x={110} y={RY + 8} fontFamily={FONT} fontSize={24} fontWeight={700} fill={COPPER}>switches</text>
          </g>
        ) : null}
        {simOn && tau <= 2.05 ? <line x1={tx(Math.max(0, tau))} y1={T2Y - 110} x2={tx(Math.max(0, tau))} y2={RY + 14} stroke={rgba(C.text, 0.35)} strokeWidth={2} /> : null}
        {simOn ? ACT.map((a, k) => {
          if (tau < a) return null;
          const cw = PXS * Math.min(0.2, tau - a);
          return (
            <g key={'c' + k}>
              <rect x={tx(a) + 4} y={RY - 16} width={Math.max(0, cw - 10)} height={10} rx={5} fill={rgba(COPPER, 0.6)} />
              <line x1={tx(a)} y1={RY - 34} x2={tx(a)} y2={RY} stroke={COPPER} strokeWidth={5} strokeLinecap="round" opacity={cl((tau - a) * FB / 5)} />
            </g>
          );
        }) : null}
        {simOn ? ARR.map((a, k) => {
          if (tau < a) return null;
          const act = ACT[k];
          const waiting = tau < act;
          const q = ARR.filter((b, j) => j < k && b <= tau && tau < ACT[j]).length;
          const drop = waiting ? 0 : cl((tau - act) * FB / 7);
          const x = waiting ? tx(tau) : tx(act);
          const y = waiting ? T2Y - 24 * q : mix(T2Y, RY - 36, drop);
          return (
            <g key={'a' + k}>
              <circle cx={tx(a)} cy={T2Y} r={7} fill="none" stroke={rgba(C.blue, 0.6)} strokeWidth={2} />
              {act > a ? <line x1={tx(a) + 7} y1={T2Y} x2={tx(Math.min(tau, act))} y2={T2Y} stroke={rgba(C.blue, 0.5)} strokeWidth={2} strokeDasharray="4 5" /> : null}
              {drop < 1 ? <circle cx={x} cy={y} r={10} fill={C.blue} stroke={shade(C.blue, -0.4)} strokeWidth={2} opacity={1 - drop * 0.8} /> : null}
            </g>
          );
        }) : null}
      </Svg>
      {/* code cards */}
      <Src x={100} y={150} w={720} s={26} title="a periodic task" lines={[{t: PER_CODE}]} at="until" d={14} out="relay" />
      <In at="until" d={20} x={840} y={162} from="fade" out="relay"><Illus x={0} y={0} t="for example" /></In>
      <Src x={100} y={430} w={720} s={26} title="a loop with a relative delay" lines={[{t: REL_CODE}]} at="drift" d={4} out="relay" />
      <In at="drift" d={10} x={840} y={442} from="fade" out="relay"><Illus x={0} y={0} t="for example" /></In>
      <Src x={100} y={150} w={760} s={24} title="a relay that must not switch too often" lines={RELAY_CODE.map(t => ({t}))} at="relay" d={30}
        hl={[{at: S.at('relay', 178), a: 1, b: 1, c: C.gold, until: 'cool'}, {at: 'cool', a: 6, b: 6, c: COPPER}]} />
      <In at="relay" d={38} x={100} y={474} from="fade"><Illus x={0} y={0} t="for example" /></In>
      <In at="cool" d={176} x={300} y={846} w={1200} from="up">
        <T s={34} w={800} c={C.green} center>at most five a second</T>
      </In>
      <UntieShip i={3} />
    </>
  );
};

// ================================================================ 8-1 · the sealed crates
const SLOT_W = 136, SLOT_H = 96;
const SLOTS = [
  ...Array.from({length: 7}, (_, k) => ({n: k + 1, x: 300 + k * 146, y: 534})),
  ...Array.from({length: 6}, (_, k) => ({n: k + 8, x: 380 + k * 146, y: 676})),
];
const EMPTY = [3, 6, 9, 12];
const MANIFEST: [string, string, string][] = [
  ['01', 'Sensor_Buf', '256 B'], ['02', 'Cmd_Queue', '512 B'], ['04', 'Log_Ring', '1024 B'], ['05', 'Pid_State', '64 B'], ['07', 'Frame', '128 B'],
  ['08', 'Config', '96 B'], ['10', 'Stack_A', '2048 B'], ['11', 'Stack_B', '2048 B'], ['13', 'Map', '384 B'],
];
const HULL_OUT = 'M150,470 L1470,470 C1440,640 1340,850 1150,878 L470,878 C280,850 180,640 150,470 Z';
const HULL_IN = 'M215,500 L1405,500 C1380,640 1300,815 1140,842 L480,842 C320,815 240,640 215,500 Z';
const TASK_CR = {x: 230, y: 372, w: 140, h: 86}, PO_CR = {x: 400, y: 372, w: 256, h: 86};
const HEAP_PRAGMA = 'pragma Restrictions (No_Implicit_Heap_Allocations);';

const Box: React.FC<{x: number; y: number; w: number; h: number; c?: string; edge?: string; label?: string; lc?: string; fs?: number; ly?: number}> = ({x, y, w, h, c = '#4e3d2d', edge = WOOD, label, lc = '#e9dcc0', fs = 24, ly = 0}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={4} fill={c} stroke={edge} strokeWidth={2.5} />
    <line x1={x + 4} y1={y + h / 2} x2={x + w - 4} y2={y + h / 2} stroke={rgba(edge, 0.45)} strokeWidth={1.5} />
    <rect x={x + 6} y={y + 6} width={7} height={h - 12} fill={rgba(edge, 0.5)} />
    <rect x={x + w - 13} y={y + 6} width={7} height={h - 12} fill={rgba(edge, 0.5)} />
    {label ? <text x={x + w / 2} y={y + h / 2 + fs * 0.36 + ly} textAnchor="middle" fontFamily={FONT} fontSize={fs} fontWeight={800} fill={lc}>{label}</text> : null}
  </g>
);

const CopperTag: React.FC<{x: number; y: number; t: string; p: number}> = ({x, y, t, p}) => {
  if (p <= 0) return null;
  const fs = 20, w = Math.round(t.length * fs * 0.6 + 30), h = 34;
  return (
    <g opacity={cl(p * 1.6)} transform={`translate(${(1 - p) * -20} 0)`}>
      <rect x={x} y={y} width={w} height={h} rx={7} fill={shade(COPPER_D, -0.35)} stroke={COPPER} strokeWidth={2.4} />
      <circle cx={x + 12} cy={y + h / 2} r={3.6} fill={C.bg} stroke={COPPER} strokeWidth={1.6} />
      <text x={x + 22} y={y + h / 2 + fs * 0.36} fontFamily={MONO} fontSize={fs} fontWeight={700} fill="#f0c9a6">{t}</text>
    </g>
  );
};

const Straps: React.FC<{b: {x: number; y: number; w: number; h: number}; p: number}> = ({b, p}) => {
  if (p <= 0) return null;
  return (
    <g>
      {[0, 1].map(k => (
        <rect key={k} x={k ? b.x + b.w - 20 : b.x + 8} y={b.y - 3} width={12} height={(b.h + 6) * cl(p * 1.3 - k * 0.3)} rx={3} fill={COPPER} stroke={COPPER_D} strokeWidth={1.5} />
      ))}
      <rect x={b.x - 3} y={b.y + b.h - 18} width={(b.w + 6) * cl(p * 1.6 - 0.6)} height={10} rx={3} fill={COPPER} stroke={COPPER_D} strokeWidth={1.5} />
      <rect x={b.x + b.w / 2 - 9} y={b.y + b.h - 21} width={18} height={16} rx={3} fill="none" stroke={COPPER} strokeWidth={3} opacity={cl(p * 2 - 1)} />
    </g>
  );
};

export const S0601: React.FC = () => {
  const S = useS();
  const hullP = S.ease('hold', 26);
  const slotP = S.ease('hold', 20, 18);
  const manP = S.ease('hold', 22, 34);
  const accounted = S.lin('hold', 14, 368);
  const inA = S.ease('hold', 24, 200), outA = S.ease('hold', 26, 262), inB = S.ease('lift', 26, 113);
  const heap = Math.max(inA * (1 - outA), inB);
  const implLab = S.lin('hold', 12, 214);
  const ravLab = S.lin('hold', 12, 255) * (1 - S.lin('lift', 10, 100));
  const jorLab = S.lin('lift', 12, 122);
  const sT = S.ease('narrow', 18, 100), sP = S.ease('narrow', 18, 123);
  const rope = S.ease('back', 40, 116);
  const prag = S.lin('back', 40, 160);
  const tick = S.lin('back', 16, 208);
  const hy = (1 - hullP) * 120;
  return (
    <>
      <Svg>
        <defs><clipPath id="hold81"><path d={HULL_IN} /></clipPath></defs>
        <g opacity={cl(hullP * 1.4)} transform={`translate(0 ${hy})`}>
          {/* the hull in cutaway: planking, the dark hold, the deck */}
          <path d="M150,470 C130,430 118,400 128,372 C136,350 160,352 158,372" fill="none" stroke={HULL} strokeWidth={14} strokeLinecap="round" />
          <path d="M1470,470 C1492,420 1506,370 1488,340 C1474,318 1448,330 1460,352" fill="none" stroke={HULL} strokeWidth={14} strokeLinecap="round" />
          <path d={HULL_OUT} fill={HULL} stroke={HULL_L} strokeWidth={3} />
          <path d={HULL_IN} fill="#1a1613" stroke={shade(HULL_L, -0.2)} strokeWidth={2} />
          <g clipPath="url(#hold81)">{Array.from({length: 9}, (_, k) => <line key={k} x1={330 + k * 120} y1={502} x2={330 + k * 120} y2={840} stroke={rgba(HULL_L, 0.18)} strokeWidth={3} />)}</g>
          <rect x={140} y={458} width={1340} height={24} rx={4} fill={HULL_L} stroke={shade(HULL_L, -0.3)} strokeWidth={2} />
          {/* the mast, and the hatch on the deck */}
          <rect x={1014} y={140} width={14} height={320} rx={4} fill={SPAR} />
          <rect x={712} y={428} width={216} height={32} rx={4} fill={shade(WOOD, -0.25)} stroke={WOOD} strokeWidth={2.5} />
          {Array.from({length: 5}, (_, k) => <line key={k} x1={730 + k * 44} y1={431} x2={730 + k * 44} y2={457} stroke={rgba('#000000', 0.35)} strokeWidth={2} />)}
          <text x={820} y={420} textAnchor="middle" fontFamily={FONT} fontSize={20} fontWeight={600} fill={C.dim} opacity={S.lin('back', 12, 110)}>hatch</text>
          {/* numbered slots */}
          {SLOTS.map((s, k) => (
            <g key={k} opacity={cl(slotP * 1.8 - k * 0.06)}>
              <rect x={s.x} y={s.y} width={SLOT_W} height={SLOT_H} rx={5} fill="none" stroke={rgba(C.slate, 0.45)} strokeWidth={2} strokeDasharray="6 5" />
              {EMPTY.includes(s.n) ? <text x={s.x + SLOT_W / 2} y={s.y + SLOT_H / 2 + 7} textAnchor="middle" fontFamily={MONO} fontSize={20} fill={rgba(C.slate, 0.85)}>{String(s.n).padStart(2, '0')}</text> : null}
              {!EMPTY.includes(s.n) ? <Box x={s.x + 10} y={s.y + 8} w={SLOT_W - 20} h={SLOT_H - 26} label={String(s.n).padStart(2, '0')} fs={22} /> : null}
            </g>
          ))}
          {/* implicit allocations: unmarked sand crates rising into the empty slots */}
          {heap > 0.001 ? (
            <g clipPath="url(#hold81)">
              {SLOTS.filter(s => EMPTY.includes(s.n)).map((s, k) => (
                <g key={k} transform={`translate(0 ${(1 - heap) * 280})`}>
                  <Box x={s.x + 10} y={s.y + 8} w={SLOT_W - 20} h={SLOT_H - 26} c={shade(SAND, -0.35)} edge={SAND} />
                </g>
              ))}
            </g>
          ) : null}
          {/* deck crates: a task and a protected object */}
          <g opacity={cl(slotP * 1.5)}>
            <Box {...TASK_CR} label="task" ly={-10} />
            <Box {...PO_CR} label="protected object" fs={22} ly={-10} />
          </g>
          <Straps b={TASK_CR} p={sT} />
          <Straps b={PO_CR} p={sP} />
        </g>
        {/* the narrower rules, on copper tags */}
        {sP > 0 ? <path d={`M630,${257} Q640,${310} 600,${372}`} fill="none" stroke={COPPER} strokeWidth={2.4} opacity={cl(sP * 1.6)} /> : null}
        {sT > 0 ? <line x1={300} y1={334} x2={300} y2={372} stroke={COPPER} strokeWidth={2.4} opacity={cl(sT * 1.6)} /> : null}
        <CopperTag x={110} y={300} t="No_Implicit_Task_Allocations" p={sT} />
        <CopperTag x={110} y={240} t="No_Implicit_Protected_Object_Allocations" p={sP} />
        {/* the rope re-tied round the hatch */}
        {rope > 0 ? (
          <g>
            <path d="M704,430 L936,458 M704,458 L936,430 M726,422 L726,466 M914,422 L914,466" fill="none" stroke={ROPE} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - rope} />
            <circle cx={820} cy={444} r={8 * cl(rope * 2 - 1)} fill={ROPE} stroke={ROPE_D} strokeWidth={2} />
          </g>
        ) : null}
        {/* the old rule, added back by hand */}
        <text x={300} y={940} fontFamily={MONO} fontSize={26} fontWeight={700}>
          {(() => { const t = typed(HEAP_PRAGMA, prag); const a = 'pragma'.length, b = 'pragma Restrictions'.length; return [<tspan key={0} fill="#d6a8e8">{t.slice(0, a)}</tspan>, <tspan key={1} fill={C.gold}>{t.slice(a, b)}</tspan>, <tspan key={2} fill={C.text}>{t.slice(b)}</tspan>]; })()}
        </text>
        {tick > 0 ? <TickMark x={1112} y={908} s={44} p={tick} /> : null}
        {/* labels for the implicit crates */}
        {implLab > 0 ? (
          <g opacity={implLab}>
            <text x={1500} y={600} fontFamily={FONT} fontSize={28} fontWeight={800} fill={SAND}>implicit allocation</text>
            <text x={1500} y={634} fontFamily={FONT} fontSize={22} fontWeight={600} fill={C.dim}>no manifest line</text>
          </g>
        ) : null}
        {ravLab > 0 ? (
          <g opacity={ravLab}>
            <CrossMark x={1500} y={662} s={38} c={C.red} />
            <text x={1548} y={690} fontFamily={FONT} fontSize={26} fontWeight={800} fill={shade(ROPE, 0.35)}>Ravenscar: refused</text>
          </g>
        ) : null}
        {jorLab > 0 ? (
          <g opacity={jorLab}>
            <TickMark x={1500} y={662} s={38} p={jorLab} />
            <text x={1548} y={690} fontFamily={FONT} fontSize={26} fontWeight={800} fill={SAND}>Jorvik: they stay</text>
          </g>
        ) : null}
      </Svg>
      {/* the manifest pinned to the mast */}
      {manP > 0 ? (
        <div style={{position: 'absolute', left: 1040, top: 150 + hy, width: 340, height: 300, opacity: cl(manP * 1.5), transform: `rotate(${(1 - manP) * 6 + 1.2}deg)`, transformOrigin: '0 0'}}>
          <div style={{boxSizing: 'border-box', width: 340, height: 300, background: '#e9e2d0', borderRadius: 4, boxShadow: '0 10px 26px rgba(0,0,0,0.5)', padding: '12px 18px', color: '#2b2620'}}>
            <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: '#2b2620', marginBottom: 6}}>manifest</div>
            {MANIFEST.map(([n, name, b], k) => (
              <div key={k} style={{display: 'flex', fontFamily: MONO, fontSize: 17, lineHeight: '24px', color: '#2b2620'}}>
                <span style={{width: 34, color: '#5d6b80'}}>{n}</span><span style={{flex: 1, color: '#2b2620'}}>{name}</span><span style={{color: '#2b2620'}}>{b}</span>
              </div>
            ))}
          </div>
          <div style={{position: 'absolute', left: -14, top: 8, width: 16, height: 16, borderRadius: 99, background: '#8a94a6', border: '2px solid #cfd6e0'}} />
        </div>
      ) : null}
      {accounted > 0 ? <div style={{position: 'absolute', left: 1530, top: 236, opacity: accounted, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: shade(ROPE, 0.45), lineHeight: 1.25}}>every byte<br />accounted for</div> : null}
      <In at="narrow" d={8} x={110} y={176} from="pop"><Chip color={COPPER} size={24}>GNAT's Jorvik</Chip></In>
      <UntieShip i={4} />
    </>
  );
};

// ================================================================ 8-2 · from steel to daylight
const CAB = {x: 90, y: 130, w: 1520, h: 850};
const RT = {x: 260, y: 220, r: 140}, CALC = {x: 680, y: 220, r: 140}, PORT = {x: 1200, y: 215, r: 112};
const LOGS = [
  {ts: '2026-12-15 09:41:07', m: 'relay: 4 actuations', d: 20},
  {ts: '2026-12-15 09:41:08', m: 'relay: 5 actuations', d: 70},
  {ts: '2026-12-15 09:41:10', m: 'relay: idle', d: 112},
];
const INK = '#2b2620', INK2 = '#3d5a80';

const Cabin: React.FC = () => {
  const S = useS();
  const warm = S.ease('warm', 60, 50);
  const rtP = S.ease('rt', 18, 28);
  const calP = S.ease('warm', 18, 17);
  const ang = (S.f / 30) * 36; // one turn in 10 s, smooth
  // the calendar reads 09:41:07 when the first log line is written
  const secs = Math.floor((S.f - S.at('log', LOGS[0].d)) / 30) + 9 * 3600 + 41 * 60 + 7;
  const hh = Math.floor(secs / 3600) % 12, mm = Math.floor(secs / 60) % 60, ss = ((secs % 60) + 60) % 60;
  const lineP = S.ease('split', 30, 10), sandP = S.ease('split', 30, 81);
  const cardP = S.ease('split', 16);
  const glass = (a: string, b: string) => {
    const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
    const ch = (s: number) => Math.round(mix((pa >> s) & 255, (pb >> s) & 255, warm));
    return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
  };
  return (
    <svg viewBox={`0 0 ${CAB.w} ${CAB.h}`} width={CAB.w} height={CAB.h} style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <clipPath id="cab82"><rect x={0} y={0} width={CAB.w} height={CAB.h} rx={24} /></clipPath>
        <radialGradient id="port82" cx="0.4" cy="0.35" r="0.8">
          <stop offset="0" stopColor={glass('#3a4c64', '#fff4d6')} />
          <stop offset="1" stopColor={glass('#1b2533', '#e9c98a')} />
        </radialGradient>
      </defs>
      <g clipPath="url(#cab82)">
        {/* wall and desk */}
        <rect x={0} y={0} width={CAB.w} height={500} fill="#3c4047" />
        {Array.from({length: 9}, (_, k) => <line key={k} x1={0} y1={55 + k * 55} x2={CAB.w} y2={55 + k * 55} stroke={rgba('#000000', 0.16)} strokeWidth={2} />)}
        <rect x={0} y={500} width={CAB.w} height={350} fill="#5b4a3a" />
        <rect x={0} y={500} width={CAB.w} height={10} fill="#7a6450" />
        {Array.from({length: 6}, (_, k) => <path key={k} d={`M0,${560 + k * 52} C400,${550 + k * 52} 1000,${574 + k * 52} ${CAB.w},${556 + k * 52}`} fill="none" stroke={rgba('#000000', 0.12)} strokeWidth={2} />)}
        {/* the porthole: steel-dark, then daylight */}
        {warm > 0.01 ? <path d={`M${PORT.x - 70},${PORT.y + 60} L${PORT.x + 70},${PORT.y + 60} L${PORT.x + 300},${CAB.h} L${PORT.x - 330},${CAB.h} Z`} fill={rgba('#fff1c9', 0.10 * warm)} /> : null}
        <circle cx={PORT.x} cy={PORT.y} r={PORT.r} fill="url(#port82)" />
        <circle cx={PORT.x} cy={PORT.y} r={PORT.r} fill="none" stroke={SPAR} strokeWidth={18} />
        {Array.from({length: 8}, (_, k) => { const a = k * Math.PI / 4; return <circle key={k} cx={PORT.x + (PORT.r + 1) * Math.cos(a)} cy={PORT.y + (PORT.r + 1) * Math.sin(a)} r={4} fill={shade(SPAR, -0.35)} />; })}
        {/* Ada.Real_Time: slate, evenly ticked, sweeping smoothly */}
        <g opacity={cl(rtP * 1.4)} transform={`translate(0 ${(1 - rtP) * 20})`}>
          <circle cx={RT.x} cy={RT.y} r={RT.r} fill="#262b34" stroke={C.slate} strokeWidth={6} />
          {Array.from({length: 60}, (_, k) => {
            const a = k * 6 * Math.PI / 180, big = k % 5 === 0;
            return <line key={k} x1={RT.x + (RT.r - 12) * Math.sin(a)} y1={RT.y - (RT.r - 12) * Math.cos(a)} x2={RT.x + (RT.r - (big ? 30 : 20)) * Math.sin(a)} y2={RT.y - (RT.r - (big ? 30 : 20)) * Math.cos(a)} stroke={C.slate} strokeWidth={big ? 3.5 : 2} />;
          })}
          <line x1={RT.x} y1={RT.y} x2={RT.x + (RT.r - 34) * Math.sin(ang * Math.PI / 180)} y2={RT.y - (RT.r - 34) * Math.cos(ang * Math.PI / 180)} stroke="#cfd6e0" strokeWidth={5} strokeLinecap="round" />
          <circle cx={RT.x} cy={RT.y} r={9} fill="#cfd6e0" />
          <text x={RT.x} y={RT.y + RT.r + 50} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={700} fill={C.slate}>Ada.Real_Time</text>
          <text x={RT.x} y={RT.y + RT.r + 86} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={600} fill="#c9ced8" opacity={S.lin('rt', 12, 126)}>monotonic, never jumps</text>
        </g>
        {/* Ada.Calendar: sand, hours and a date window */}
        {calP > 0 ? (
          <g opacity={cl(calP * 1.4)} transform={`translate(0 ${(1 - calP) * 20})`}>
            <circle cx={CALC.x} cy={CALC.y} r={CALC.r} fill="#ece2cc" stroke={SAND_D} strokeWidth={6} />
            {Array.from({length: 12}, (_, k) => {
              const a = (k + 1) * 30 * Math.PI / 180;
              return <text key={k} x={CALC.x + (CALC.r - 30) * Math.sin(a)} y={CALC.y - (CALC.r - 30) * Math.cos(a) + 9} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={700} fill="#3a3127">{k + 1}</text>;
            })}
            <rect x={CALC.x + 50} y={CALC.y - 15} width={40} height={30} rx={3} fill="#ffffff" stroke="#3a3127" strokeWidth={1.5} />
            <text x={CALC.x + 70} y={CALC.y + 8} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={700} fill="#3a3127">15</text>
            {(() => {
              const ha = ((hh + mm / 60) * 30) * Math.PI / 180, ma = (mm * 6 + ss * 0.1) * Math.PI / 180, sa = ss * 6 * Math.PI / 180;
              return (
                <g>
                  <line x1={CALC.x} y1={CALC.y} x2={CALC.x + 70 * Math.sin(ha)} y2={CALC.y - 70 * Math.cos(ha)} stroke="#3a3127" strokeWidth={8} strokeLinecap="round" />
                  <line x1={CALC.x} y1={CALC.y} x2={CALC.x + 104 * Math.sin(ma)} y2={CALC.y - 104 * Math.cos(ma)} stroke="#3a3127" strokeWidth={5} strokeLinecap="round" />
                  <line x1={CALC.x} y1={CALC.y} x2={CALC.x + 112 * Math.sin(sa)} y2={CALC.y - 112 * Math.cos(sa)} stroke={C.red} strokeWidth={2} strokeLinecap="round" />
                  <circle cx={CALC.x} cy={CALC.y} r={8} fill="#3a3127" />
                </g>
              );
            })()}
            <text x={CALC.x} y={CALC.y + CALC.r + 50} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={700} fill={SAND}>Ada.Calendar</text>
            <text x={CALC.x} y={CALC.y + CALC.r + 86} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={600} fill="#c9ced8" opacity={S.lin('warm', 12, 60)}>the clock people read</text>
          </g>
        ) : null}
        {/* the ship's log */}
        <g opacity={cl(rtP * 1.4)}>
          <rect x={700} y={540} width={790} height={286} rx={10} fill="#3c2a20" />
          <rect x={716} y={552} width={758} height={262} rx={4} fill="#e7dfcf" />
          {Array.from({length: 5}, (_, k) => <line key={k} x1={736} y1={610 + k * 48} x2={1454} y2={610 + k * 48} stroke={rgba('#8a9ab0', 0.45)} strokeWidth={1.5} />)}
          <text x={736} y={590} fontFamily={FONT} fontStyle="italic" fontSize={22} fontWeight={700} fill={INK}>ship's log</text>
          {LOGS.map((l, k) => {
            const p = S.lin('log', 34, l.d);
            if (p <= 0) return null;
            const full = `${l.ts}  ${l.m}`;
            const t = typed(full, p);
            return (
              <text key={k} x={736} y={650 + k * 48} fontFamily={MONO} fontSize={24} fontWeight={700}>
                <tspan fill={INK2}>{t.slice(0, l.ts.length)}</tspan><tspan fill={INK}>{t.slice(l.ts.length)}</tspan>
              </text>
            );
          })}
        </g>
        {/* the delay until card, fed only by real time */}
        {cardP > 0 ? (
          <g opacity={cl(cardP * 1.5)}>
            <rect x={70} y={600} width={380} height={92} rx={14} fill="#1f2a3a" stroke={C.blue} strokeWidth={2.5} />
            <text x={96} y={642} fontFamily={FONT} fontSize={20} fontWeight={700} fill={C.blue}>a periodic task</text>
            <text x={96} y={676} fontFamily={MONO} fontSize={26} fontWeight={700}><tspan fill="#d6a8e8">delay until</tspan><tspan fill={C.text}> Next;</tspan></text>
          </g>
        ) : null}
        {lineP > 0 ? <line x1={RT.x} y1={RT.y + RT.r + 100} x2={RT.x} y2={mix(RT.y + RT.r + 100, 598, lineP)} stroke={C.slate} strokeWidth={3} /> : null}
        {sandP > 0 ? <path d={`M${CALC.x},${CALC.y + CALC.r + 100} C${CALC.x},${520} ${880},${470} ${900},${552}`} fill="none" stroke={SAND} strokeWidth={3} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - sandP} /> : null}
      </g>
    </svg>
  );
};

export const S0602: React.FC = () => {
  const S = useS();
  const show = S.ease('rt', 16);
  const temp = Math.max(-1, Math.min(1, mix(-0.7, 0.5, S.ease('warm', 60, 50))));
  return (
    <>
      {show > 0.001 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: show}}>
          <Fx x={CAB.x} y={CAB.y} w={CAB.w} h={CAB.h} effects={[whiteBalance({temperature: temp, tint: 0})]}>
            <Cabin />
          </Fx>
        </div>
      ) : null}
      <In at="log" d={12} x={CAB.x + 1272} y={CAB.y + 566} from="fade"><Illus x={0} y={0} t="for example" /></In>
      <UntieShip i={5} />
    </>
  );
};

// ================================================================ 9-1 · what's still tied
const KEPT = ['Max_Task_Entries => 0', 'No_Abort_Statements', 'No_Task_Hierarchy', 'No_Task_Allocators', 'No_Dynamic_Priorities', 'No_Local_Protected_Objects', 'No_Task_Termination'];
/** frames after {rest} at which each kept rule is named */
const KEPT_D = [242, 155, 42, 114, -1, 279, -1];
const SYNC = 'No_Dependence => Ada.Synchronous_Barriers';
const SA = {x: 1250, y: 850, s: 0.9}, SB = {x: 1380, y: 905, s: 1.12};
const STK = {x: 110, y0: 330, lh: 46, fs: 22};
const Q91 = 'A working Ravenscar program is rebuilt with the Jorvik profile. Must any of its code change?';
const BODY = ['protected Box is', '   entry Get (V : out Integer);', '   procedure Put (V : Integer);', 'private', '   Ready : Boolean := False;', 'end Box;'];

const RopeIcon: React.FC<{x: number; y: number; c?: string; fall?: number}> = ({x, y, c = ROPE, fall = 0}) => (
  <g transform={`translate(${x} ${y + 30 * fall * fall}) rotate(${-30 * fall} 14 0)`} opacity={1 - fall}>
    <line x1={2} y1={-12} x2={26} y2={-12} stroke={rgba(c, 0.5)} strokeWidth={2} />
    <line x1={2} y1={12} x2={26} y2={12} stroke={rgba(c, 0.5)} strokeWidth={2} />
    <rect x={9} y={-15} width={10} height={30} rx={4} fill={c} stroke={shade(c, -0.35)} strokeWidth={1.5} />
    <line x1={10} y1={-6} x2={18} y2={6} stroke={shade(c, -0.35)} strokeWidth={1.3} />
    <path d="M13,15 q-3,7 -2,11 M15,15 q3,6 3,10" fill="none" stroke={c} strokeWidth={2.4} strokeLinecap="round" />
  </g>
);

export const S0701: React.FC = () => {
  const S = useS();
  const zoom = S.ease('tied', 40, 60);
  const toCorner = S.ease('q', 30);
  const base = {x: mix(SA.x, SB.x, zoom), y: mix(SA.y, SB.y, zoom), scale: mix(SA.s, SB.s, zoom)};
  const props: ShipProps = {
    x: mix(base.x, CORNER.x, toCorner), y: mix(base.y, CORNER.y, toCorner), scale: base.scale * Math.pow(CORNER.s / base.scale, toCorner),
    open: 6, pure: 1, pureLabel: 1, tags: 1 - cl(toCorner * 2.5), rigTags: 1 - cl(toCorner * 2.5),
    rigPulse: bell(S.lin('policies', 50, 20)), bob: 1 - toCorner, calm: toCorner,
  };
  const g = useShipGeom(props);
  const stackO = S.ease('tied', 24, 92) * (1 - S.lin('q', 12));
  const glow = (S.ease('tied', 20, 90) * 0.5 + bell(S.lin('rest', 50, 178)) * 0.8) * (1 - S.lin('q', 10));
  const syncIn = S.ease('sync', 18, 10), syncOff = S.ease('sync', 30, 112);
  // pause and answer
  const strike = S.ease('q', 16, 100);
  const jor = S.lin('q', 12, 110);
  const ansTick = S.lin('ans', 18, 2);
  const big = S.ease('ans', 26, 37), small = S.ease('ans', 22, 230), inArrow = S.ease('ans', 20, 246), outArrow = S.ease('ans', 24, 363);
  const r1 = S.ease('pick', 20, 88), r2 = S.ease('pick', 20, 207);
  const t6 = g.tag(6), t7 = g.tag(7);
  const gx0 = Math.min(t6.x, t7.x) - 10, gx1 = Math.max(t6.x + t6.w, t7.x + t7.w) + 10;
  return (
    <>
      <Svg>
        {/* the two remaining ties, glowing */}
        {glow > 0.01 ? <rect x={gx0} y={t6.y - 10} width={gx1 - gx0} height={t7.y + t7.h - t6.y + 20} rx={12} fill={rgba(ROPE, 0.12 * glow)} stroke={rgba(ROPE, 0.8 * glow)} strokeWidth={2.5} /> : null}
        <Ship {...props} />
      </Svg>
      {/* what else stays tied */}
      {stackO > 0.001 ? (
        <Svg>
          <g opacity={stackO} transform={`translate(${(1 - S.ease('tied', 24, 92)) * -60} 0)`}>
            <text x={STK.x} y={STK.y0 - 40} fontFamily={FONT} fontSize={30} fontWeight={800} fill={shade(ROPE, 0.45)}>still tied</text>
            {KEPT.map((t, k) => {
              const y = STK.y0 + k * STK.lh;
              const hlP = KEPT_D[k] >= 0 ? bell(S.lin('rest', 40, KEPT_D[k])) : 0;
              return (
                <g key={k}>
                  {hlP > 0.01 ? <rect x={STK.x - 8} y={y - 20} width={44 + t.length * STK.fs * 0.6 + 20} height={40} rx={8} fill={rgba(ROPE, 0.22 * hlP)} /> : null}
                  <RopeIcon x={STK.x} y={y} />
                  <text x={STK.x + 44} y={y + STK.fs * 0.36} fontFamily={MONO} fontSize={STK.fs} fontWeight={700} fill={shade(ROPE, 0.45 + 0.3 * hlP)}>{t}</text>
                </g>
              );
            })}
            <text x={STK.x + 44} y={STK.y0 + KEPT.length * STK.lh + 8} fontFamily={FONT} fontStyle="italic" fontSize={24} fontWeight={600} fill={C.dim}>and more</text>
            {syncIn > 0 ? (() => {
              const y = STK.y0 + (KEPT.length + 1) * STK.lh + 16;
              const c = syncOff > 0 ? `rgb(${Math.round(mix(0xa7, 0xd9, syncOff))},${Math.round(mix(0xb4, 0xc4, syncOff))},${Math.round(mix(0xcd, 0x9a, syncOff))})` : shade(ROPE, 0.45);
              return (
                <g opacity={cl(syncIn * 1.5)}>
                  <RopeIcon x={STK.x} y={y} fall={syncOff} />
                  <g transform={`translate(${6 * syncOff} ${10 * syncOff}) rotate(${2 * syncOff} ${STK.x + 44} ${y})`}>
                    <rect x={STK.x + 36} y={y - 19} width={SYNC.length * STK.fs * 0.6 + 18} height={38} rx={7} fill={rgba(SAND, 0.14 * syncOff)} stroke={rgba(SAND, syncOff)} strokeWidth={2} />
                    <text x={STK.x + 44} y={y + STK.fs * 0.36} fontFamily={MONO} fontSize={STK.fs} fontWeight={700} fill={c}>{SYNC}</text>
                  </g>
                </g>
              );
            })() : null}
          </g>
        </Svg>
      ) : null}
      {stackO > 0.001 ? <In at="sync" d={124} x={STK.x + 86 + SYNC.length * STK.fs * 0.6} y={STK.y0 + (KEPT.length + 1) * STK.lh + 6} from="pop" out="q"><Chip color={SAND} size={22}>also lifted</Chip></In> : null}

      {/* the pause */}
      <In at="q" d={10} x={100} y={140} w={1500} from="up"><T s={40} w={700} lh={1.25}>{Q91}</T></In>
      <Src x={100} y={280} w={580} s={24} title="a Ravenscar program" at="q" d={30} lines={[{t: 'pragma Profile (Ravenscar);'}, {t: ''}, ...BODY.map(t => ({t}))]} />
      <Src x={760} y={280} w={580} s={24} title="rebuilt with Jorvik" at="q" d={44} lines={[{t: 'pragma Profile (Ravenscar);', c: strike > 0 ? rgba(C.dim, 1 - 0.4 * strike) : undefined}, {t: 'pragma Profile (Jorvik);', at: S.at('q', 110)}, ...BODY.map(t => ({t}))]}>
        {strike > 0 ? <div style={{position: 'absolute', left: 26, top: 36 + 12 + 18, width: 27 * 14.4 * strike, height: 3, background: C.red}} /> : null}
      </Src>
      <In at="q" d={60} x={692} y={480} from="fade"><T s={56} w={800} c={C.dim}>=</T></In>
      <In at="q" d={64} x={100} y={640} from="fade"><Illus x={0} y={0} t="for example" /></In>
      <Ring x={1760} y={190} />
      {/* the answer */}
      <Svg>
        {ansTick > 0 ? <TickMark x={1360} y={290} s={60} p={ansTick} /> : null}
        {ansTick > 0 ? <text x={1432} y={331} fontFamily={FONT} fontSize={34} fontWeight={800} fill={C.green} opacity={cl(ansTick * 2)}>no change</text> : null}
        {big > 0 ? (
          <g opacity={cl(big * 1.5)}>
            <circle cx={380} cy={830} r={150 * (0.85 + 0.15 * big)} fill={rgba(SAND, 0.12)} stroke={SAND} strokeWidth={3.5} />
            <text x={380} y={744} textAnchor="middle" fontFamily={FONT} fontSize={26} fontWeight={800} fill={SAND}>Jorvik programs</text>
          </g>
        ) : null}
        {small > 0 ? (
          <g opacity={cl(small * 1.5)}>
            <circle cx={370} cy={870} r={66 * (0.8 + 0.2 * small)} fill={rgba(C.slate, 0.16)} stroke={shade(ROPE, 0.3)} strokeWidth={3} />
            <text x={370} y={866} textAnchor="middle" fontFamily={FONT} fontSize={21} fontWeight={800} fill={shade(ROPE, 0.45)}>Ravenscar</text>
            <text x={370} y={892} textAnchor="middle" fontFamily={FONT} fontSize={21} fontWeight={800} fill={shade(ROPE, 0.45)}>programs</text>
          </g>
        ) : null}
        {inArrow > 0 ? (
          <g opacity={inArrow}>
            <path d={`M372,${802} L372,${mix(802, 770, inArrow)}`} stroke={C.green} strokeWidth={4} strokeLinecap="round" />
            <polygon points="372,760 363,776 381,776" fill={C.green} opacity={cl(inArrow * 2 - 1)} />
          </g>
        ) : null}
        {outArrow > 0 ? (
          <g>
            <path d={`M440,878 Q520,900 ${mix(440, 600, outArrow)},${mix(878, 930, outArrow)}`} fill="none" stroke={C.red} strokeWidth={3} strokeLinecap="round" />
            {outArrow > 0.9 ? <polygon points="606,934 588,932 598,918" fill={C.red} /> : null}
            <text x={616} y={914} fontFamily={FONT} fontSize={24} fontWeight={700} fill={C.red} opacity={cl(outArrow * 2 - 1)}>the other way:</text>
            <text x={616} y={944} fontFamily={FONT} fontSize={24} fontWeight={700} fill={C.red} opacity={cl(outArrow * 2 - 1)}>check each lifted rule</text>
          </g>
        ) : null}
      </Svg>
      {/* which to pick */}
      <In at="pick" d={30} x={960} y={672} w={640} from="up">
        <div style={{boxSizing: 'border-box', width: 640, padding: '18px 26px 22px', borderRadius: 20, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.gold, 0.45)}`, borderTop: `6px solid ${C.gold}`, color: C.text, fontFamily: FONT}}>
          <div style={{fontSize: 24, fontWeight: 700, color: C.dim, marginBottom: 10}}>which to pick</div>
          {[{a: 'must be certified or verified', b: 'Ravenscar', c: shade(ROPE, 0.3), p: r1}, {a: 'real-time or embedded, neither', b: 'Jorvik', c: SAND, p: r2}].map((r, k) => (
            <div key={k} style={{display: 'flex', alignItems: 'center', gap: 16, height: 64, opacity: cl(r.p * 1.5), transform: `translateX(${(1 - r.p) * 20}px)`}}>
              <div style={{width: 390, fontSize: 26, fontWeight: 600, color: C.text, whiteSpace: 'nowrap'}}>{r.a}</div>
              <div style={{fontFamily: MONO, fontSize: 30, color: C.dim}}>⇒</div>
              <Chip color={r.c} size={26}>{r.b}</Chip>
            </div>
          ))}
        </div>
      </In>
    </>
  );
};

// ================================================================ 10-1 · two ships
const RECAP: {k: string; t: string; c: string; d: number}[] = [
  {k: 'entries', t: 'more than one per protected object, and entry families with many members', c: SAND, d: 55},
  {k: 'queues', t: 'many callers per entry, in order, each queue optionally capped (and enforced)', c: SAND, d: 150},
  {k: 'barriers', t: "pure: real Boolean expressions over the object's own data and counts, with no calls, side effects or exceptions", c: COPPER, d: 362},
  {k: 'delays', t: 'relative delays allowed, for rules that are really relative; delay until for cycles', c: SAND, d: 587},
  {k: 'non-tasking', t: 'implicit heap use and the calendar allowed; tasks and protected objects still never allocated implicitly (GNAT)', c: SAND, d: 709},
  {k: 'kept', t: 'the three policies and every other Ravenscar rule. Every Ravenscar program is a Jorvik program.', c: ROPE, d: 814},
];
const RopeEnd: React.FC<{c: string}> = ({c}) => (
  <svg width={40} height={40} viewBox="0 0 40 40" style={{flex: 'none', marginTop: 2}}>
    <path d="M4,34 C12,28 18,20 26,12" fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" />
    <path d="M7,32 C13,27 17,22 22,16" fill="none" stroke={shade(c, -0.3)} strokeWidth={1.4} strokeDasharray="3 4" />
    <rect x={21} y={9} width={9} height={11} rx={2} fill={shade(c, -0.35)} transform="rotate(45 25.5 14.5)" />
    <path d="M28,10 l6,-5 M29,12 l8,-3 M27,8 l3,-6" fill="none" stroke={c} strokeWidth={2} strokeLinecap="round" />
  </svg>
);

export const S0801: React.FC = () => {
  const S = useS();
  const center = S.ease('line', 50, 6);
  const recapO = 1 - S.lin('line', 14);
  const shipsIn = S.ease('recap', 30, 10);
  const R = {x: mix(1220, 600, center), y: mix(640, 820, center), scale: mix(0.38, 0.62, center)};
  const J = {x: mix(1635, 1330, center), y: mix(640, 820, center), scale: mix(0.38, 0.62, center)};
  const common = {tags: 0, rigTags: 0, calm: 1, wake: 1, water: false};
  const wc = mix(1425, 965, center), ww = mix(415, 750, center);
  const jProps: ShipProps = {...J, ...common, open: 6, pure: 1, pureLabel: 1, phase: 1.1};
  const gj = shipGeom(jProps, S.f);
  // "tie them back in": ghost ties flicker on Jorvik's open bands, then fade, and the bands stay open
  const fl = S.f - S.at('line', 318);
  const flick = fl < 0 || fl > 54 ? 0 : (0.25 + 0.75 * (Math.sin(fl * 0.9) > 0.2 ? 1 : 0)) * Math.sin(Math.PI * fl / 54);
  const labY = (y: number, s: number) => y + 60 * s + 40;
  return (
    <>
      {/* the recap */}
      {recapO > 0.001 ? (
        <div style={{position: 'absolute', left: 100, top: 150, width: 800, opacity: recapO, display: 'flex', flexDirection: 'column', gap: 22}}>
          {RECAP.map((r, k) => {
            const p = S.ease('recap', 18, r.d);
            return (
              <div key={k} style={{display: 'flex', gap: 16, alignItems: 'flex-start', opacity: cl(p * 1.5), transform: `translateX(${(1 - p) * -24}px)`}}>
                <RopeEnd c={r.c} />
                <div style={{fontFamily: FONT, fontSize: 26, lineHeight: 1.3, color: '#c9ced8', fontWeight: 500}}>
                  <span style={{fontWeight: 800, color: r.c === ROPE ? shade(ROPE, 0.45) : r.c}}>{r.k}: </span>{r.t}
                </div>
              </div>
            );
          })}
        </div>
      ) : null}
      {/* the two ships, side by side on calm water */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: shipsIn, transform: `translateX(${(1 - shipsIn) * 80}px)`}}>
        <Svg>
          <Water x={wc} y={R.y + 2 * R.scale} w={ww} h={60 * R.scale} calm={1} seed={7} />
          <Ship {...R} {...common} open={0} sailC={SLATE_SAIL} phase={0} />
          <Ship {...jProps} />
          {flick > 0.01 ? [0, 1, 2, 3, 4, 5].map(i => {
            const r = gj.row(i);
            const yb = r.y + r.h - 4;
            return G.wrapX.map((wx, k) => {
              const p = gj.pt(wx, 0);
              return <rect key={`${i}-${k}`} x={p.x - 3} y={yb - 5} width={6} height={10} rx={2} fill={ROPE} opacity={flick * 0.9} />;
            });
          }) : null}
          <text x={R.x} y={labY(R.y, R.scale)} textAnchor="middle" fontFamily={FONT} fontSize={mix(30, 36, center)} fontWeight={800} fill={shade(ROPE, 0.45)}>Ravenscar</text>
          <text x={J.x} y={labY(J.y, J.scale)} textAnchor="middle" fontFamily={FONT} fontSize={mix(30, 36, center)} fontWeight={800} fill={SAND}>Jorvik</text>
        </Svg>
      </div>
      {/* the title card */}
      <In at="title" d={6} x={410} y={170} w={1100} from="up">
        <div style={{boxSizing: 'border-box', width: 1100, padding: '24px 40px 28px', borderRadius: 24, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(SAND, 0.5)}`, borderTop: `6px solid ${SAND}`, boxShadow: '0 24px 60px rgba(0,0,0,0.55)', textAlign: 'center', color: C.text}}>
          <T s={84} w={800} lh={1.05} center>Same Clock, Fewer Rules</T>
          <T s={38} w={500} c={C.dim} center style={{marginTop: 14}}>The Jorvik tasking profile</T>
        </div>
      </In>
    </>
  );
};

