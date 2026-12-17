// Same Clock, Fewer Rules, scenes 1-1 (cold open: two pins on one map), 2-1 (the reefed sail), 2-2 (the reflection),
// 3-1 (four beacons on the shore).
import React from 'react';
import {cornerPin} from '@remotion/effects/corner-pin';
import {mirror} from '@remotion/effects/mirror';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Chip} from '../kit';
import {Fx, Illus} from '../fx';
import {Ship, ShipSvg, Water, shipGeom, useShipGeom, REEFS, ROPE, SAND, COPPER, SLATE_SAIL, WATER, WOOD, shade} from '../ship';

const cl = (v: number) => Math.max(0, Math.min(1, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const bell = (p: number) => Math.max(0, Math.sin(Math.PI * cl(p)));
const typed = (t: string, p: number) => t.slice(0, Math.round(t.length * cl(p)));
/** The first t of a quadratic curve, as a path. */
const quadPart = (x1: number, y1: number, cx: number, cy: number, x2: number, y2: number, t: number) => {
  const ax = mix(x1, cx, t), ay = mix(y1, cy, t), bx = mix(cx, x2, t), by = mix(cy, y2, t);
  return `M${x1},${y1} Q${ax},${ay} ${mix(ax, bx, t)},${mix(ay, by, t)}`;
};
/** Catmull-Rom through points, as a smooth path. */
const smoothPath = (pts: [number, number][]) => {
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    d += ` C${p1[0] + (p2[0] - p0[0]) / 6},${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6},${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]},${p2[1]}`;
  }
  return d;
};
const TickMark: React.FC<{x: number; y: number; s?: number; c?: string; p?: number}> = ({x, y, s = 40, c = C.green, p = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s / 48})`} opacity={cl(p * 2)}>
    <circle cx={24} cy={24} r={21} fill={rgba(c, 0.16)} stroke={c} strokeWidth={3} />
    <path d="M14 25 L21 32 L35 17" fill="none" stroke={c} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - cl(p * 1.4 - 0.3)} />
  </g>
);

// ================================================================ 1-1 · two pins on one map
const CLOUD: {t: string; x: number; y: number; s: number}[] = [
  {t: 'select', x: 220, y: 230, s: 56}, {t: 'requeue', x: 690, y: 190, s: 46}, {t: 'new Task_Type', x: 1120, y: 250, s: 40}, {t: 'abort', x: 1560, y: 200, s: 52},
  {t: 'Set_Priority', x: 300, y: 420, s: 42}, {t: 'or terminate', x: 820, y: 400, s: 34}, {t: 'accept', x: 1300, y: 430, s: 50}, {t: 'then abort', x: 1620, y: 470, s: 32},
  {t: 'delay', x: 170, y: 620, s: 48}, {t: 'entry', x: 640, y: 600, s: 54}, {t: 'task type Pump', x: 1040, y: 640, s: 34}, {t: 'requeue Retry', x: 1480, y: 650, s: 36},
  {t: 'entry Get (I)', x: 330, y: 820, s: 34}, {t: 'delay 0.5', x: 820, y: 830, s: 38}, {t: 'select', x: 1220, y: 840, s: 38}, {t: 'Set_Priority (P)', x: 1500, y: 860, s: 30},
];
const MAP = {x: 370, y: 270, w: 1180, h: 700};
const COAST: [number, number][] = [[760, 0], [772, 60], [790, 118], [812, 168], [830, 216], [850, 272], [872, 332], [896, 392], [918, 444], [930, 482], [880, 506], [800, 522], [720, 542], [662, 560], [646, 574], [700, 592], [800, 604], [900, 616], [958, 646], [990, 700]];
const RIVER: [number, number][] = [[648, 570], [602, 540], [562, 506], [520, 474], [470, 436], [432, 392], [400, 350], [372, 304], [330, 262], [278, 224], [214, 196], [150, 182]];
const RAV = {x: 832, y: 222}, JOR = {x: 400, y: 350};

const Pin: React.FC<{x: number; y: number; c: string; p: number}> = ({x, y, c, p}) => {
  if (p <= 0) return null;
  const lift = (1 - cl(p)) * 140;
  return (
    <g>
      <ellipse cx={x + 6} cy={y + 2} rx={14 * cl(p)} ry={5 * cl(p)} fill="rgba(0,0,0,0.45)" />
      <g transform={`translate(0 ${-lift})`} opacity={cl(p * 3)}>
        <line x1={x} y1={y} x2={x + 10} y2={y - 34} stroke="#cfd6e0" strokeWidth={3} strokeLinecap="round" />
        <circle cx={x + 10} cy={y - 40} r={15} fill={c} stroke={shade(c, -0.45)} strokeWidth={3} />
        <circle cx={x + 5} cy={y - 45} r={4.5} fill={rgba('#ffffff', 0.55)} />
      </g>
    </g>
  );
};

const MapFace: React.FC = () => {
  const S = useS();
  const rp = S.sp('ravens', 0, {damping: 13, stiffness: 120});
  const jp = S.sp('jorvik', 0, {damping: 13, stiffness: 120});
  const rl = S.lin('ravens', 12, 8), jl = S.lin('jorvik', 12, 8);
  const ph = S.lin('jorvik', 12, 24), york = S.lin('strict', 12, -22);
  const st1 = S.lin('strict', 12, 18), st2 = S.lin('strict', 12, 111);
  const sea = [...COAST, [1180, 700], [1180, 0]] as [number, number][];
  return (
    <svg viewBox={`0 0 ${MAP.w} ${MAP.h}`} width={MAP.w} height={MAP.h} style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <pattern id="hatch" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="16" stroke={rgba('#9fb4cc', 0.16)} strokeWidth="2" />
        </pattern>
      </defs>
      <rect x={0} y={0} width={MAP.w} height={MAP.h} fill="#1f2a36" />
      {Array.from({length: 19}, (_, k) => <line key={'v' + k} x1={(k + 1) * 59} y1={0} x2={(k + 1) * 59} y2={MAP.h} stroke={rgba('#ffffff', 0.05)} strokeWidth={1.5} />)}
      {Array.from({length: 11}, (_, k) => <line key={'h' + k} x1={0} y1={(k + 1) * 59} x2={MAP.w} y2={(k + 1) * 59} stroke={rgba('#ffffff', 0.05)} strokeWidth={1.5} />)}
      <path d={smoothPath(sea.slice(0, COAST.length)) + ` L1180,700 L1180,0 Z`} fill={rgba(WATER, 0.3)} />
      <path d={smoothPath(sea.slice(0, COAST.length)) + ` L1180,700 L1180,0 Z`} fill="url(#hatch)" />
      <path d={smoothPath(COAST)} fill="none" stroke="#c9d3df" strokeWidth={3.5} strokeLinejoin="round" />
      <path d={smoothPath(RIVER)} fill="none" stroke="#86a6c6" strokeWidth={4} strokeLinecap="round" />
      {/* compass */}
      <g transform="translate(1100 616)">
        <circle r={34} fill="none" stroke={rgba('#cfd6e0', 0.4)} strokeWidth={2} />
        <path d="M0,-30 L8,0 L0,-6 L-8,0 Z" fill="#cfd6e0" />
        <path d="M0,30 L8,0 L0,6 L-8,0 Z" fill={rgba('#cfd6e0', 0.35)} />
        <text x={0} y={-42} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} fill="#cfd6e0">N</text>
      </g>
      {/* Ravenscar */}
      <Pin x={RAV.x} y={RAV.y} c={C.slate} p={rp} />
      <text x={RAV.x - 30} y={RAV.y + 10} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={40} fill={C.text} opacity={rl}>Ravenscar</text>
      <g opacity={st1}>
        <rect x={RAV.x - 238} y={RAV.y + 28} width={208} height={36} rx={18} fill={rgba(C.slate, 0.16)} stroke={C.slate} strokeWidth={2} />
        <text x={RAV.x - 134} y={RAV.y + 53} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={21} fill={C.slate}>first, and strict</text>
      </g>
      {/* Jorvik */}
      <Pin x={JOR.x} y={JOR.y} c={SAND} p={jp} />
      <text x={JOR.x - 26} y={JOR.y + 50} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={46} fill={SAND} opacity={jl}>Jorvik</text>
      <text x={JOR.x - 28} y={JOR.y + 86} textAnchor="end" fontFamily={FONT} fontStyle="italic" fontWeight={500} fontSize={26} fill={C.dim} opacity={ph}>"your-vick"</text>
      <text x={JOR.x - 28} y={JOR.y + 118} textAnchor="end" fontFamily={FONT} fontWeight={500} fontSize={24} fill={rgba(C.dim, 0.8)} opacity={york}>(York)</text>
      <g opacity={st2}>
        <rect x={JOR.x - 236} y={JOR.y + 136} width={208} height={36} rx={18} fill={rgba(SAND, 0.14)} stroke={SAND} strokeWidth={2} />
        <text x={JOR.x - 132} y={JOR.y + 161} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={21} fill={SAND}>newer, and looser</text>
      </g>
      <rect x={2} y={2} width={MAP.w - 4} height={MAP.h - 4} fill="none" stroke="#56677d" strokeWidth={4} />
    </svg>
  );
};

export const S0001: React.FC = () => {
  const S = useS();
  // the keyword cloud drifts, then slows to a stop and dims on "very hard to analyse"
  const f0 = S.at('map', -54);
  const u = cl((S.f - f0) / 18);
  const tau = S.f < f0 ? S.f : f0 + 18 * (u - u * u / 2);
  const cloudO = (1 - 0.62 * S.lin('map', 14, -54)) * (1 - S.lin('map', 18));
  const cloudIn = S.lin('cloud', 14);
  // the map slides onto the table, lying in perspective; on {title} it lifts flat to face the viewer
  const slide = S.ease('map', 40, 6);
  const flat = S.ease('title', 32);
  const tl = (a: number, b: number) => [mix(a, 0, flat), mix(b, 0, flat)] as const;
  const corners = {
    topLeft: [cl(mix(0.14, 0, flat)), cl(mix(0.17, 0, flat))] as const,
    topRight: [cl(mix(0.86, 1, flat)), cl(mix(0.17, 0, flat))] as const,
    bottomRight: [cl(mix(1, 1, flat)), cl(mix(0.96, 1, flat))] as const,
    bottomLeft: [cl(mix(0, 0, flat)), cl(mix(0.96, 1, flat))] as const,
  };
  void tl;
  const tableO = S.lin('map', 20);
  return (
    <>
      {/* the cloud */}
      {cloudO * cloudIn > 0.005 ? (
        <Svg>
          {CLOUD.map((w, k) => {
            const a = 0.9 + ((k * 0.618) % 1) * 1.4, b = 0.7 + ((k * 0.414) % 1) * 1.2;
            const t = tau / 30;
            const dx = 46 * Math.sin(t * a * 0.55 + k) + (k % 2 ? 5 : -5) * t;
            const dy = 26 * Math.cos(t * b * 0.6 + k * 1.7);
            const o = (0.55 + 0.45 * ((k * 0.37) % 1)) * cloudO * cl(cloudIn * 2 - (k % 4) * 0.25);
            return <text key={k} x={w.x + dx} y={w.y + dy} fontFamily={MONO} fontWeight={700} fontSize={w.s} fill={C.blue} opacity={o}>{w.t}</text>;
          })}
        </Svg>
      ) : null}
      {/* the chart table */}
      {tableO > 0 ? (
        <Svg>
          <rect x={90} y={130} width={1740} height={860} rx={26} fill="#1b1814" stroke="#2d2822" strokeWidth={3} opacity={tableO} />
          {Array.from({length: 9}, (_, k) => <path key={k} d={`M110,${190 + k * 92} C600,${178 + k * 92} 1300,${206 + k * 92} 1810,${186 + k * 92}`} fill="none" stroke={rgba('#ffffff', 0.025)} strokeWidth={2} opacity={tableO} />)}
        </Svg>
      ) : null}
      {slide > 0.001 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${(1 - slide) * 1150}px, ${(1 - slide) * 90 - flat * 34}px)`, opacity: cl(slide * 3)}}>
          <Fx x={MAP.x} y={MAP.y} w={MAP.w} h={MAP.h} effects={[cornerPin(corners)]}>
            <MapFace />
          </Fx>
        </div>
      ) : null}
      <Illus x={110} y={950} t="for example: simplified, not to scale" at="map" d={30} />
      {/* the title card, set over the map's top edge */}
      <In at="title" d={20} x={410} y={146} w={1100} from="up">
        <div style={{boxSizing: 'border-box', width: 1100, padding: '24px 40px 28px', borderRadius: 24, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(SAND, 0.5)}`, borderTop: `6px solid ${SAND}`, boxShadow: '0 24px 60px rgba(0,0,0,0.55)', textAlign: 'center', color: C.text}}>
          <T s={84} w={800} lh={1.05} center>Same Clock, Fewer Rules</T>
          <T s={38} w={500} c={C.dim} center style={{marginTop: 14}}>The Jorvik tasking profile</T>
        </div>
      </In>
    </>
  );
};

// ================================================================ 2-1 · the reefed sail
const SHIP21 = {x: 1330, y: 800, scale: 0.95};
const PRAGMA = 'pragma Profile (Ravenscar);';
const COL = ['Max_Protected_Entries => 1', 'Max_Entry_Queue_Length => 1', 'Max_Task_Entries => 0', 'Simple_Barriers', 'No_Relative_Delay',
  'No_Implicit_Heap_Allocations', 'No_Select_Statements', 'No_Requeue_Statements', 'No_Abort_Statements', 'No_Task_Hierarchy',
  'No_Task_Allocators', 'No_Dynamic_Priorities', 'No_Local_Protected_Objects', 'No_Dependence => Ada.Calendar'];
const PX = 110, PY = 214, PFS = 34;
const CX = 112, CY0 = 286, CLH = 37, CFS = 22;
const STACK_Y0 = 290, STACK_LH = 27, STACK_FS = 18;
/** frames after {policies} at which each policy is named */
const POL_D = [48, 216, 336];

export const S0101: React.FC = () => {
  const S = useS();
  const flyAt = (i: number) => S.at('rules', 80 + 6 * i);
  const flyP = (i: number) => S.ease(flyAt(i), 30);
  const bobDip = 11 * bell(S.lin('why', 26, 185));
  const props = {...SHIP21, dy: bobDip};
  const g = useShipGeom(props);
  const tagS = 17 * SHIP21.scale;
  const colCx = (t: string) => CX + (t.length * CFS * 0.6) / 2;
  const rowY = (j: number) => CY0 + j * CLH;
  // the six names that stay behind collapse into a dim stack
  const rest = COL.filter(t => !REEFS.includes(t));
  const stackP = S.ease('rules', 26, 128);
  const rig = POL_D.map(d => S.ease('policies', 26, d + 18));
  const rigT = POL_D.map(d => S.lin('policies', 12, d + 36));
  const pragEnd = PX + PRAGMA.length * PFS * 0.6 + 6;
  const rigMid = [g.pt(201, -371), g.pt(-197, -371), g.pt(24, -337)];
  const tline = S.ease('why', 26, 185);
  return (
    <>
      <Svg>
        {/* the pragma, typed */}
        <text x={PX} y={PY + PFS * 0.36} fontFamily={MONO} fontSize={PFS} fontWeight={700} fill={C.gold}>{typed(PRAGMA, S.lin('line', 50, 27))}</text>
        {S.on('line', 27) && S.f < S.at('line', 77) ? <rect x={PX + typed(PRAGMA, S.lin('line', 50, 27)).length * PFS * 0.6 + 2} y={PY - PFS * 0.55} width={3} height={PFS * 1.1} fill={C.gold} /> : null}
        {/* three gold lines fly from the pragma to become the rigging */}
        {POL_D.map((d, k) => {
          const u = S.lin('policies', 20, d);
          if (u <= 0 || u >= 1) return null;
          const P = rigMid[k];
          const cx = (pragEnd + P.x) / 2, cy = Math.min(PY, P.y) - 120;
          return <path key={k} d={`M${pragEnd},${PY} Q${cx},${cy} ${P.x},${P.y}`} fill="none" stroke={C.gold} strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray="0.16 2" strokeDashoffset={0.16 - 1.16 * u} />;
        })}
        {/* the restriction column unfolds under the pragma */}
        {COL.map((t, j) => {
          if (!S.on('rules', 3 * j)) return null;
          const ri = REEFS.indexOf(t);
          if (ri >= 0 && S.f >= flyAt(ri)) return null;
          const p = S.ease('rules', 16, 3 * j);
          let y = mix(PY, rowY(j), p), fs = CFS, o = cl(p * 1.5), x = CX;
          if (ri < 0) {
            const m = rest.indexOf(t);
            y = mix(y, STACK_Y0 + m * STACK_LH, stackP);
            fs = mix(CFS, STACK_FS, stackP);
            o *= mix(1, 0.42, stackP);
          }
          return <text key={j} x={x} y={y + fs * 0.36} fontFamily={MONO} fontSize={fs} fontWeight={700} fill={shade(ROPE, 0.45)} opacity={o}>{t}</text>;
        })}
        {stackP > 0.01 ? <text x={CX} y={STACK_Y0 + rest.length * STACK_LH + 12} fontFamily={FONT} fontStyle="italic" fontSize={24} fontWeight={600} fill={C.dim} opacity={stackP}>and more</text> : null}
        {/* the ship */}
        <Ship {...props} draw={{at: 'line', dur: 70}} open={0}
          rigging={rig} rigTags={rigT}
          tags={{at: 'sail', dur: 12}} tagText={1} swing={{at: 'sail', d: 2}}
          tagTextAt={(i) => {
            const st = flyAt(i);
            if (S.f < st) return {dx: 0, dy: 0, o: 0};
            const p = flyP(i);
            const home = g.tagText(i);
            const j = COL.indexOf(REEFS[i]);
            return {dx: (colCx(REEFS[i]) - home.x) * (1 - p), dy: (rowY(j) - home.y) * (1 - p), o: 1, s: mix(CFS / tagS, 1, p)};
          }} />
        {/* worst case known in advance */}
        {tline > 0 ? (
          <g>
            <line x1={760} y1={902} x2={mix(760, 1800, tline)} y2={902} stroke={C.slate} strokeWidth={3} strokeLinecap="round" />
            {Array.from({length: 14}, (_, k) => 760 + k * 80 < mix(760, 1800, tline) ? <line key={k} x1={760 + k * 80} y1={895} x2={760 + k * 80} y2={909} stroke={C.slate} strokeWidth={2} /> : null)}
            <path d={`M860,${922} L860,${934} L1700,${934} L1700,${922}`} fill="none" stroke={C.slate} strokeWidth={2.5} opacity={S.lin('why', 12, 205)} />
            <text x={1280} y={966} textAnchor="middle" fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.slate} opacity={S.lin('why', 12, 210)}>worst case known in advance</text>
          </g>
        ) : null}
      </Svg>
      <In at="sail" d={40} x={CX} y={640} w={560} from="up">
        <T s={30} w={700} c={C.text} lh={1.3}>Every reef tied:<br /><span style={{color: C.dim, fontWeight: 600}}>less canvas, safe in any weather</span></T>
      </In>
    </>
  );
};

// ================================================================ 2-2 · the reflection
const SHIP22 = {x: 1160, y: 520, scale: 0.62, bob: 0, water: false, tags: 0, rigTags: 0};
const BOARD_S = 34;
const OLD = 'GNAT_Extended_Ravenscar';
const ALIAS_PRAGMA = 'pragma Profile (GNAT_Extended_Ravenscar);';
const RB = {w: 680, h: 420};

export const S0102: React.FC = () => {
  const S = useS();
  const refl = S.ease('name', 26, 40);
  const dimOld = S.ease('std', 20, 4);
  const lit = S.ease('std', 20, 66);
  const g = shipGeom(SHIP22, S.f);
  const jb = g.board('Jorvik', BOARD_S), ob = g.board(OLD, BOARD_S);
  const wl = SHIP22.y;
  const obR = {x: ob.x, y: 2 * wl - (ob.y + ob.h), w: ob.w, h: ob.h};
  const ali = S.ease('alias', 22);
  const bx = SHIP22.x - RB.w / 2;
  const right = Math.max(jb.x + jb.w, obR.x + obR.w) + 4;
  const tickP = S.lin('alias', 16, 212);
  return (
    <>
      <Svg>
        <Water x={960} y={wl + 2} w={1000} h={440} calm={refl} />
      </Svg>
      {/* the reflection: the same ship, mirrored about the waterline; its board remembers the older name */}
      {refl > 0.001 ? (
        <div style={{position: 'absolute', left: bx, top: wl - RB.h, width: RB.w, height: 2 * RB.h, clipPath: `inset(${RB.h}px 0 0 0)`, WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,1) 50.5%, rgba(0,0,0,0.35) 70%, rgba(0,0,0,0) 90%)', maskImage: 'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,1) 50.5%, rgba(0,0,0,0.35) 70%, rgba(0,0,0,0) 90%)', opacity: 0.7 * refl}}>
          <Fx x={0} y={0} w={RB.w} h={2 * RB.h} effects={[mirror({direction: 'vertical', position: 0.5, invert: true})]}>
            <ShipSvg {...SHIP22} x={RB.w / 2} y={RB.h} w={RB.w} h={2 * RB.h} board={OLD} boardS={BOARD_S} boardFlip boardC={rgba(SAND, 1 - 0.4 * dimOld)} />
          </Fx>
        </div>
      ) : null}
      <Svg>
        {/* faint ripple lines over the reflection */}
        {refl > 0.01 ? Array.from({length: 7}, (_, k) => (
          <line key={k} x1={bx + 60 + ((k * 137) % 420)} y1={wl + 40 + k * 50} x2={bx + 60 + ((k * 137) % 420) + 90 + (k % 3) * 30} y2={wl + 40 + k * 50} stroke={rgba('#cfe0f0', 0.12 * refl)} strokeWidth={2} strokeLinecap="round" />
        )) : null}
        <Ship {...SHIP22} clipWater board="Jorvik" boardS={BOARD_S} boardC={lit > 0.5 ? '#f1dfb4' : SAND} boardO={0.72 + 0.28 * lit} />
        {lit > 0.01 ? <rect x={jb.x - 5} y={jb.y - 5} width={jb.w + 10} height={jb.h + 10} rx={9} fill="none" stroke={rgba(SAND, 0.55 * lit)} strokeWidth={3} /> : null}
        {/* alias: a dashed line joins the two boards */}
        {ali > 0 ? (
          <g>
            <path d={quadPart(jb.x + jb.w + 4, jb.y + jb.h / 2, right + 170, wl, obR.x + obR.w + 4, obR.y + obR.h / 2, ali)} fill="none" stroke={SAND} strokeWidth={3} strokeDasharray="8 7" strokeLinecap="round" />
          </g>
        ) : null}
        {/* the old pragma still builds */}
        <text x={110} y={790} fontFamily={MONO} fontSize={26} fontWeight={700} fill={C.text}>
          {(() => { const t = typed(ALIAS_PRAGMA, S.lin('alias', 60, 40)); const a = 'pragma'.length, b = 'pragma Profile'.length; return [<tspan key={0} fill="#d6a8e8">{t.slice(0, a)}</tspan>, <tspan key={1} fill={C.gold}>{t.slice(a, b)}</tspan>, <tspan key={2} fill={C.text}>{t.slice(b)}</tspan>]; })()}
        </text>
        {tickP > 0 ? <TickMark x={110} y={822} s={44} p={tickP} /> : null}
        {tickP > 0 ? <text x={166} y={853} fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.green} opacity={cl(tickP * 2)}>still accepted</text> : null}
      </Svg>
      <In at="old" d={170} x={obR.x - 480} y={obR.y - 2} w={300} from="fade">
        <T s={24} w={600} c={C.dim} style={{textAlign: 'right'}}>the name it had in GNAT</T>
      </In>
      <In at="std" d={50} x={jb.x + jb.w / 2 - 70} y={jb.y - 62} from="pop">
        <Chip color={C.gold} size={24}>Ada 2022</Chip>
      </In>
      <In at="alias" d={18} x={right + 140} y={wl - 22} from="left">
        <Chip color={SAND} size={24}>alias</Chip>
      </In>
    </>
  );
};

// ================================================================ 3-1 · four beacons on the shore
const BEACONS = [
  {x: 300, t: 'hard real-time', cue: 'rt'},
  {x: 740, t: 'safety-critical: certified', cue: 'sc'},
  {x: 1180, t: 'high-integrity: verified', cue: 'hi'},
  {x: 1620, t: 'small embedded', cue: 'emb'},
];
const SHORE = 568, BASE = 748, POST_H = 150, WL31 = 486, SC31 = 0.42;

const Beacon: React.FC<{x: number; lit: number; dim: number; coil: number; label: string; seed: number}> = ({x, lit, dim, coil, label, seed}) => {
  const S = useS();
  const top = BASE - POST_H;
  const fl = 1 + 0.08 * Math.sin(S.f * 0.55 + seed * 2.1) + 0.05 * Math.sin(S.f * 1.27 + seed);
  const k = cl(lit) * (1 - 0.45 * dim);
  return (
    <g>
      {k > 0.01 ? <circle cx={x} cy={top - 30} r={70 * cl(lit)} fill={rgba(SAND, 0.13 * k)} /> : null}
      <rect x={x - 8} y={top} width={16} height={POST_H} rx={3} fill="#5b6576" stroke="#7d889a" strokeWidth={1.5} />
      <rect x={x - 40} y={BASE - 6} width={80} height={10} rx={3} fill="#4a5262" />
      {/* the brazier */}
      <path d={`M${x - 30},${top - 24} L${x + 30},${top - 24} L${x + 18},${top} L${x - 18},${top} Z`} fill="#3d4450" stroke="#8a94a6" strokeWidth={2} />
      <rect x={x - 24} y={top - 30} width={48} height={7} rx={3} fill={k > 0.01 ? '#7a4a2a' : '#2c3038'} />
      {/* the flame */}
      {lit > 0.01 ? (
        <g transform={`translate(${x} ${top - 28}) scale(${cl(lit) * (0.9 + 0.1 * fl)} ${cl(lit) * fl})`} opacity={1 - 0.45 * dim}>
          <path d="M-22,0 C-24,-22 -8,-30 -6,-52 C4,-38 12,-44 10,-62 C26,-44 26,-20 22,0 Z" fill={SAND} />
          <path d="M-10,0 C-12,-14 -2,-20 0,-32 C8,-22 12,-14 10,0 Z" fill={C.gold} />
        </g>
      ) : null}
      {/* a heavy rope coil: the strictest rules */}
      {coil > 0 ? Array.from({length: 6}, (_, j) => {
        const p = cl(coil * 6 - j);
        return p > 0 ? <ellipse key={j} cx={x} cy={top + 46 + j * 11} rx={19} ry={6} fill="none" stroke={ROPE} strokeWidth={6} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} /> : null;
      }) : null}
      <text x={x} y={BASE + 42} textAnchor="middle" fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.text} opacity={1 - 0.4 * dim}>{label}</text>
    </g>
  );
};

const Crate: React.FC<{x: number; base: number; w: number; h: number; lines?: string[]; stripe?: boolean; o?: number; pop?: number}> = ({x, base, w, h, lines = [], stripe, o = 1, pop = 1}) => {
  if (pop <= 0) return null;
  const hh = h * cl(pop);
  const y = base - hh;
  return (
    <g opacity={o * cl(pop * 2)}>
      <rect x={x} y={y} width={w} height={hh} rx={4} fill="#4e3d2d" stroke={WOOD} strokeWidth={2.5} />
      {Array.from({length: Math.floor(hh / 24)}, (_, k) => <line key={k} x1={x + 3} y1={y + (k + 1) * 24} x2={x + w - 3} y2={y + (k + 1) * 24} stroke={rgba(WOOD, 0.45)} strokeWidth={1.4} />)}
      <rect x={x + 6} y={y + 6} width={8} height={hh - 12} fill={rgba(WOOD, 0.55)} />
      <rect x={x + w - 14} y={y + 6} width={8} height={hh - 12} fill={rgba(WOOD, 0.55)} />
      {stripe ? <rect x={x + 3} y={base - 26} width={w - 6} height={12} fill={SAND} opacity={0.9} /> : null}
      {lines.length ? (
        <g>
          <rect x={x + 20} y={y + 10} width={w - 40} height={lines.length * 26 + 10} rx={5} fill="#2a2119" stroke={rgba(WOOD, 0.8)} strokeWidth={1.5} />
          {lines.map((t, k) => <text key={k} x={x + w / 2} y={y + 32 + k * 26} textAnchor="middle" fontFamily={FONT} fontSize={20} fontWeight={700} fill={C.text}>{t}</text>)}
        </g>
      ) : null}
    </g>
  );
};

export const S0201: React.FC = () => {
  const S = useS();
  // the ship sails out to the left, and later comes back in from the right
  const outU = S.lin('four', 84, 4);
  const back = S.ease('two', 72);
  const inBack = S.on('two');
  const jx = inBack ? mix(2260, 1420, back) : 960 - 1340 * Math.pow(outU, 1.5);
  const moving = inBack ? 1 - back : (outU > 0 && outU < 1 ? 1 : 0);
  const shoreP = S.ease('four', 40, 30);
  const strict = S.lin('strict', 40, 130);
  const dimMid = S.ease('two', 24, 60);
  const linesP = S.ease('two', 30, 70);
  const rv = S.ease('beside', 80, 12);
  const rx = mix(-360, 930, rv);
  const jProps = {x: jx, y: WL31, scale: SC31, flip: true, tags: 0, rigTags: 0, wake: moving, waterW: 0.01};
  const g = shipGeom(jProps, S.f);
  const lineDim = 1 - 0.65 * S.ease('beside', 20, 70);
  return (
    <>
      <Svg>
        {/* the sea */}
        <Water x={960} y={WL31 + 2} w={900} h={SHORE - WL31 + 4} seed={3} />
        {/* the Ravenscar ship (slate sail, every reef tied) moors by the two middle beacons */}
        {S.on('beside', 12) ? <Ship x={rx} y={WL31} scale={SC31} sailC={SLATE_SAIL} tags={0} rigTags={0} wake={1 - rv} water={false} phase={1.3} /> : null}
        {jx > -400 && jx < 2300 ? <Ship {...jProps} water={false} /> : null}
      </Svg>
      {/* the shore, sliding up */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateY(${(1 - shoreP) * 520}px)`}}>
        <Svg>
          <rect x={60} y={SHORE} width={1800} height={988 - SHORE} rx={18} fill="#1f232a" stroke="#3a414d" strokeWidth={3} />
          <line x1={64} y1={SHORE + 2} x2={1856} y2={SHORE + 2} stroke={C.slate} strokeWidth={3} opacity={0.7} />
          {Array.from({length: 30}, (_, k) => <line key={k} x1={90 + k * 60} y1={SHORE + 6} x2={90 + k * 60} y2={SHORE + 30} stroke="#3a414d" strokeWidth={1.5} />)}
          <line x1={64} y1={SHORE + 32} x2={1856} y2={SHORE + 32} stroke="#3a414d" strokeWidth={1.5} />
          {BEACONS.map((b, k) => (
            <Beacon key={k} x={b.x} seed={k} lit={S.sp(b.cue, 4, {damping: 12, stiffness: 110})} dim={k === 1 || k === 2 ? dimMid : 0}
              coil={k === 1 || k === 2 ? strict : 0} label={b.t} />
          ))}
          {strict > 0 ? <text x={960} y={BASE - 70} textAnchor="middle" fontFamily={FONT} fontSize={26} fontWeight={800} fill={shade(ROPE, 0.3)} opacity={S.lin('strict', 12, 150)}>strictest rules</text> : null}
          {/* the price: two crates, Jorvik's one notch taller */}
          <Crate x={150} base={976} w={210} h={100} lines={['run-time:', 'Ravenscar']} pop={S.ease('price', 16, 20)} />
          <Crate x={400} base={976} w={210} h={100 + 26 * S.ease('price', 20, 70)} lines={['run-time:', 'Jorvik']} stripe pop={S.ease('price', 16, 34)} />
          {S.on('price', 165) ? (
            <g opacity={S.lin('price', 12, 165)}>
              <path d="M606,856 Q636,866 648,884" fill="none" stroke={C.green} strokeWidth={2} />
              <rect x={640} y={884} width={320} height={40} rx={8} fill={rgba(C.green, 0.14)} stroke={C.green} strokeWidth={2} />
              <circle cx={652} cy={904} r={4} fill={C.bg} stroke={C.green} strokeWidth={1.5} />
              <text x={806} y={911} textAnchor="middle" fontFamily={FONT} fontSize={21} fontWeight={700} fill={C.green}>still small, still analysable</text>
            </g>
          ) : null}
          {/* several run-time libraries: smaller crates, the same sand stripe */}
          {[{h: 64, d: 44}, {h: 88, d: 52}, {h: 112, d: 60}].map((c, k) => (
            <Crate key={k} x={1000 + k * 100} base={976} w={88} h={c.h} stripe pop={S.ease('libs', 14, c.d)} />
          ))}
          <g opacity={S.lin('libs', 14, 90)}>
            <text x={1320} y={890} fontFamily={FONT} fontSize={27} fontWeight={700} fill={C.text}>same tasking rules,</text>
            <text x={1320} y={924} fontFamily={FONT} fontSize={27} fontWeight={600} fill={C.dim}>more or less of the rest of Ada</text>
          </g>
          <text x={1320} y={968} fontFamily={FONT} fontSize={23} fontWeight={700} fill={shade(ROPE, 0.35)} opacity={S.lin('libs', 14, 246)}>anything not lifted: exactly as Ravenscar</text>
        </Svg>
      </div>
      {/* Jorvik is for those two: dashed sand lines from the bow to the first and fourth beacons */}
      {linesP > 0 ? (
        <Svg>
          {[0, 3].map(k => {
            const bx = BEACONS[k].x, by = BASE - POST_H - 50;
            const sx = g.stem.x, sy = g.stem.y;
            const cx = (sx + bx) / 2, cy = Math.min(sy, by) - (k === 0 ? 150 : 40);
            return <path key={k} d={quadPart(sx, sy, cx, cy, bx, by, linesP)} fill="none" stroke={SAND} strokeWidth={3} strokeDasharray="9 8" strokeLinecap="round" opacity={lineDim} />;
          })}
        </Svg>
      ) : null}
    </>
  );
};
