// Scenes for section 8: From one declaration to a checked binary (S8-1 … S8-3)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Tx, LETTER, Plan, roomC, PLAN_ROOMS, PLAN_ROW_Y, RoomId, lerp, clamp01, mix, txt, range} from '../motifs';
type K = string | number;

/** A block that flies from (x0, y0) to (x, y) on a key (with a small arc), shared by sections 8–12. */
export const Fly: React.FC<{at: K; d?: number; x0: number; y0: number; x: number; y: number; dur?: number; arc?: number; out?: K; style?: React.CSSProperties; children?: React.ReactNode}> = ({at, d = 0, x0, y0, x, y, dur = 16, arc = 60, out, style, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.ease(at, dur, d);
  const o = (out === undefined ? 1 : 1 - S.lin(out, 8)) * clamp01(p * 3);
  return <div style={{position: 'absolute', left: lerp(x0, x, p), top: lerp(y0, y, p) - Math.sin(Math.PI * p) * arc, opacity: o, ...style}}>{children}</div>;
};

/** A soft box with explicit text colour. */
export const SBox: React.FC<{c?: string; s?: number; w?: number; h?: number; mono?: boolean; wt?: number; fill?: number; pad?: string; center?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({c = C.slate, s = 28, w, h, mono, wt = 700, fill = 0.12, pad = '10px 18px', center, style, children}) => (
  <div style={{boxSizing: 'border-box', width: w, height: h, padding: pad, borderRadius: 14, background: rgba(c, fill), border: `2.5px solid ${rgba(c, 0.8)}`, ...txt(s, wt, C.text, mono), whiteSpace: 'normal', display: center ? 'flex' : 'block', alignItems: 'center', justifyContent: 'center', textAlign: center ? 'center' : 'left', ...style}}>{children}</div>
);
/** The station plan with its room names set in the upper part of each room, clear of the spine (local font size ts). */
export const PlanL: React.FC<React.ComponentProps<typeof Plan> & {names?: Partial<Record<RoomId, string>>}> = (props) => {
  const {x, y, s = 1, o = 1, p = 1, lit = {}, base = 1, ts = 34, names = {}} = props;
  return (
    <>
      <Plan {...props} labels={false} />
      {p > 0 && o > 0 ? <g transform={`translate(${x},${y}) scale(${s})`} opacity={o * clamp01(p * 2 - 0.6)}>
        {PLAN_ROOMS.map(r => {
          const l = (lit as any)[r.id] ?? base;
          return <text key={r.id} x={r.x + r.w / 2} y={PLAN_ROW_Y[r.row] + 50} textAnchor="middle" fill={mix(C.dim, r.c, 0.3 + 0.7 * l)} fontFamily={FONT} fontWeight={800} fontSize={ts}>{names[r.id] ?? r.t}</text>;
        })}
      </g> : null}
    </>
  );
};
/** The downlink (recurring 4), as motifs' Downlink, but rows broken at the real character advance (0.6 em + 2 px). */
export const Console: React.FC<{x: number; y: number; w: number; h: number; text: string; n?: number; s?: number; o?: number; title?: string; lines?: {t: string; c?: string}[]; grey?: Record<number, number>}> = ({x, y, w, h, text, n, s = 34, o = 1, title = 'downlink', lines = [], grey = {}}) => {
  if (o <= 0) return null;
  const shown = text.slice(0, n === undefined ? text.length : Math.max(0, Math.floor(n)));
  const per = Math.max(1, Math.floor((w - 50) / (s * 0.6 + 2)));
  const rows: string[] = [];
  for (let i = 0; i < shown.length; i += per) rows.push(shown.slice(i, i + per));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 18, background: '#0c0f14', border: `3px solid ${rgba(C.slate, 0.8)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden'}}>
      <div style={{...txt(24, 700, C.slate), letterSpacing: 3, textTransform: 'uppercase', padding: '10px 20px', borderBottom: `2px solid ${rgba(C.slate, 0.35)}`, display: 'flex', alignItems: 'center', gap: 12}}>
        <span style={{width: 12, height: 12, borderRadius: 6, background: C.green, display: 'inline-block'}} />{title}
      </div>
      <div style={{padding: '12px 22px'}}>
        {rows.map((r, i) => (
          <div key={i} style={{...txt(s, 700, C.text, true), letterSpacing: 2}}>
            {r.split('').map((ch, k) => {
              const g = grey[i * per + k] || 0;
              const col = LETTER[ch] || C.text;
              return <span key={k} style={{color: g > 0 ? mix(col, '#4a505c', g) : col}}>{ch}</span>;
            })}
          </div>
        ))}
        {lines.map((l, i) => <div key={'l' + i} style={{...txt(s * 0.78, 700, l.c || C.text, true), marginTop: 6}}>{l.t}</div>)}
      </div>
    </div>
  );
};
export const mono = (t: React.ReactNode, c: string = C.text) => <span style={{fontFamily: MONO, color: c}}>{t}</span>;

// ---------------------------------------------------------------- S8-1: one mission plan fanning into copies; crates sliding into rooms
const GEN: [string, string, React.ReactNode][] = [
  ['6.00s', 'task_model.json', <Pill c={C.slate} s={24}>Analyzer</Pill>],
  ['7.92s', 'link.x', null],
  ['8.88s', 'memory.x', null],
  ['10.24s', 'manifests', <span style={{display: 'flex', gap: 8}}>{[C.sky, C.rose, C.sand].map(c => <span key={c} style={{width: 34, height: 28, borderRadius: 6, background: rgba(c, 0.5), border: `2px solid ${c}`, display: 'inline-block'}} />)}</span>],
  ['12.88s', 'summary.txt', null],
  ['13.68s', 'skeletons/', null],
];
export const F27: React.FC = () => {
  const S = useS();
  const PX = 1110, PY = 520, PS = 0.72;
  const CR: [string, string][] = [['decl/', '17.36s'], ['part/', '19.20s'], ['system/', '21.60s'], ['bin/', '23.92s']];
  const crX = (k: number) => 700 + k * 172;
  const slide = S.ease('30.40s', 24);
  const parts: [string, 'fp0' | 'fp2' | 'fp1'][] = [[C.sky, 'fp0'], [C.rose, 'fp2'], [C.sand, 'fp1']];
  const STEPS: [string, React.ReactNode][] = [
    ['35.28s', 'the macro checks every rule, exports manifests'],
    ['39.84s', 'each partition crate expands its own'],
    ['41.36s', mono('cargo xtask verify', C.lilac)],
    ['44.48s', 'every checker, proof and analysis'],
  ];
  return (
    <>
      {/* the mission plan */}
      <In at="3.12s" x={760} y={150} w={400} h={150} from="pop">
        <SBox c={C.lilac} w={400} h={150} center fill={0.16}><div><div style={{...txt(34, 700, C.lilac, true)}}>rsk::app! {'{ … }'}</div><div style={{...txt(24, 600, C.dim), textAlign: 'center', marginTop: 8}}>the mission plan</div></div></SBox>
      </In>
      <Illus x={1180} y={160} at="3.12s" />
      {/* the gen/ tray */}
      <In at="4.32s" x={100} y={150} w={560} h={560} from="left">
        <div style={{width: 560, height: 560, boxSizing: 'border-box', borderRadius: 18, border: `3px dashed ${rgba(C.lilac, 0.7)}`, background: rgba(C.lilac, 0.05)}}>
          <div style={{...txt(30, 800, C.lilac, true), padding: '12px 22px'}}>gen/</div>
        </div>
      </In>
      {GEN.map(([k, name, extra], i) => (
        <Fly key={name} at={k} x0={860} y0={200} x={124} y={230 + i * 78} arc={40}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <span style={{...txt(30, 700, C.lilac, true), background: rgba(C.lilac, 0.12), border: `2px solid ${rgba(C.lilac, 0.6)}`, borderRadius: 10, padding: '4px 14px'}}>{name}</span>
            {extra}
          </div>
        </Fly>
      ))}
      {/* the four crates */}
      {CR.map(([t, k], i) => (
        <In key={t} at={k} x={crX(i)} y={360} w={150} h={100} from="up">
          <SBox c={i === 0 ? C.lilac : i === 3 ? C.copper : C.slate} w={150} h={100} mono s={28} pad="10px 14px">
            {t}
            {i === 3 && S.on('33.68s') ? <div style={{width: 40, height: 22, marginTop: 8, borderRadius: 5, border: `2.5px solid ${C.copper}`, background: rgba(C.copper, 0.4 * S.lin('33.68s', 10))}} /> : null}
          </SBox>
        </In>
      ))}
      <Lb at="33.68s" x={1360} y={470} w={460} right s={26} c={C.copper}>one application per kernel binary</Lb>
      {/* the station plan, and partition crates sliding into their rooms */}
      {S.on('27.20s') ? <Svg><PlanL x={PX} y={PY} s={PS} p={S.ease('27.20s', 24)} ts={34} base={0.6} /></Svg> : null}
      {S.on('19.20s') ? parts.map(([c, room], i) => {
        const [rx, ry] = roomC(room, PX, PY, PS);
        const x0 = crX(1) + 18 + i * 40, y0 = 418;
        const x = lerp(x0, rx - 20, slide), y = lerp(y0, ry + 14, slide) - Math.sin(Math.PI * slide) * 60;
        return <div key={room} style={{position: 'absolute', left: x, top: y, width: 34, height: 28, borderRadius: 6, background: rgba(c, 0.6), border: `2.5px solid ${c}`, opacity: S.lin('19.20s', 10)}} />;
      }) : null}
      {/* the flow along the bottom */}
      {STEPS.map(([k, t], i) => (
        <In key={k} at={k} x={100 + i * 436} y={880} w={410} h={104} from="up">
          <SBox c={i === 2 ? C.lilac : C.slate} w={410} h={104} s={27} center>{t}</SBox>
        </In>
      ))}
      <Svg>{range(0, 3).map(i => <Arrow key={i} x1={100 + i * 436 + 414} y1={932} x2={100 + (i + 1) * 436 - 4} y2={932} at={STEPS[i + 1][0]} color={C.dim} w={4} dur={8} />)}</Svg>
    </>
  );
};

// ---------------------------------------------------------------- S8-2: concentric shields round the binary, cheapest outermost
const RINGS: {r: number; w: number; t: string; k: string; c: string}[] = [
  {r: 312, w: 4, t: 'compile errors', k: '3.84s', c: C.slate},
  {r: 290, w: 5, t: 'Profile Lint', k: '7.28s', c: C.slate},
  {r: 268, w: 6, t: 'Link Checker', k: '10.88s', c: C.slate},
  {r: 246, w: 7, t: 'Config Checker', k: '13.32s', c: C.slate},
  {r: 220, w: 16, t: 'boot-time checks', k: '19.28s', c: C.slate},
  {r: 192, w: 16, t: 'Verus · Kani: the kernel', k: '21.60s', c: C.green},
  {r: 164, w: 16, t: 'Analyzer', k: '22.96s', c: C.green},
  {r: 136, w: 16, t: 'Creusot: task bodies', k: '24.00s', c: C.green},
  {r: 108, w: 16, t: 'HIL rig', k: '28.16s', c: C.slate},
];
export const F28: React.FC = () => {
  const S = useS();
  const CX = 780, CY = 600;
  const rowY = (i: number) => 250 + i * 76;
  const verify = S.ease('29.44s', 14), hil = S.ease('32.00s', 14);
  const bugs: {t: string; y: number; ring: number; k: string; w: number}[] = [
    {t: "touching what you didn't declare", y: 330, ring: 0, k: '3.84s', w: 300},
    {t: 'unbounded loop', y: 450, ring: 1, k: '7.28s', w: 250},
    {t: 'unsafe', y: 530, ring: 1, k: '7.80s', w: 150},
    {t: 'recursion', y: 640, ring: 2, k: '10.88s', w: 190},
  ];
  const edge = (r: number, y: number) => CX - Math.sqrt(Math.max(0, r * r - (y - CY) * (y - CY)));
  return (
    <>
      <Svg>
        {RINGS.map((g, i) => {
          const app = S.ease('1.76s', 14, (RINGS.length - 1 - i) * 2);
          if (app <= 0) return null;
          const lit = S.ease(g.k, 12);
          const isMid = i >= 1 && i <= 7;
          let col = mix('#3d434f', g.c, lit);
          if (isMid && verify > 0) col = mix(col, C.lilac, verify);
          if (i === 8 && hil > 0) col = mix(col, C.slate, hil);
          return <circle key={i} cx={CX} cy={CY} r={g.r} fill="none" stroke={col} strokeWidth={g.w} opacity={app} />;
        })}
        {S.on('1.76s') ? (
          <g opacity={S.lin('1.76s', 10)}>
            <circle cx={CX} cy={CY} r={80} fill={rgba(C.copper, 0.16)} stroke={C.copper} strokeWidth={4} />
            <Tx x={CX} y={CY - 4} s={28} c={C.text}>the</Tx>
            <Tx x={CX} y={CY + 30} s={28} c={C.text}>binary</Tx>
          </g>
        ) : null}
        {/* leaders to the labels */}
        {RINGS.map((g, i) => {
          const p = S.ease(g.k, 12);
          if (p <= 0) return null;
          const ly = rowY(i) + 18;
          const dy = Math.max(-0.9 * g.r, Math.min(0.9 * g.r, ly - CY));
          const x1 = CX + Math.sqrt(g.r * g.r - dy * dy), y1 = CY + dy;
          return <line key={i} x1={x1} y1={y1} x2={lerp(x1, 1124, p)} y2={lerp(y1, ly, p)} stroke={rgba(C.dim, 0.8)} strokeWidth={2} />;
        })}
        {/* verify bracket */}
        {verify > 0 ? <path d={`M1490,${rowY(1) + 4} L1506,${rowY(1) + 4} L1506,${rowY(7) + 34} L1490,${rowY(7) + 34}`} fill="none" stroke={C.lilac} strokeWidth={3} opacity={verify} /> : null}
      </Svg>
      {RINGS.map((g, i) => (
        <Lb key={i} at={g.k} x={1134} y={rowY(i)} s={28} c={mix(C.text, i === 0 ? C.text : C.text, 0)} wt={700}>
          {g.t}{i === 0 && S.on('35.52s') ? <span style={{color: C.green, opacity: S.lin('35.52s', 10)}}> · Rust's types</span> : null}
        </Lb>
      ))}
      <In at="29.44s" x={1524} y={rowY(4) - 6} from="left"><Pill c={C.lilac} s={26} mono>cargo xtask verify</Pill></In>
      <In at="32.00s" x={1524} y={rowY(8) - 6} from="left"><Pill c={C.slate} s={26} mono>cargo xtask hil</Pill></In>
      {/* bug cards stopping on their rings */}
      {bugs.map(b => {
        const xr = edge(RINGS[b.ring].r, b.y + 30) - 8 - b.w;
        return (
          <Fly key={b.t} at={b.k} x0={-320} y0={b.y} x={xr} y={b.y} dur={18} arc={0} out="34.16s">
            <SBox c={C.red} w={b.w} s={24} pad="8px 14px" style={{color: C.text}}>{b.t}</SBox>
          </Fly>
        );
      })}
      {/* the config checker's own redrawn map */}
      <In at="13.32s" x={140} y={712} w={240} out="34.16s" from="left">
        <svg width={240} height={110}>
          {[0, 1].map(rw => [0, 1, 2, 3].map(k => <rect key={`${rw}${k}`} x={6 + k * 56} y={8 + rw * 46} width={50} height={36} rx={6} fill={rgba([C.copper, C.sky, C.rose, C.sand][k], 0.3)} stroke={[C.copper, C.sky, C.rose, C.sand][k]} strokeWidth={2} />))}
        </svg>
      </In>
      <Lb at="15.44s" x={140} y={824} s={24} c={C.slate} out="34.16s">recomputed independently</Lb>
      {/* the properties, from a proof or an analysis */}
      <In at="36.56s" x={90} y={660} w={340} h={260} from="left">
        <SBox c={C.green} w={340} h={260} s={28} pad="14px 20px">
          <div style={{...txt(26, 800, C.green)}}>a proof or an analysis</div>
          {[['deadlock freedom', '36.56s'], ['timing', '37.84s'], ['panic freedom', '38.48s'], ['stack bounds', '39.20s']].map(([t, k]) => (
            <div key={t} style={{...txt(28, 700, C.text), marginTop: 14, opacity: S.lin(k, 10), transform: `translateX(${(1 - S.ease(k, 12)) * -30}px)`}}>{t}</div>
          ))}
        </SBox>
      </In>
      <Svg><Arrow x1={436} y1={780} x2={CX - 120} y2={CY + 70} at="39.20s" d={6} color={C.green} w={4} bend={-30} /></Svg>
    </>
  );
};

// ---------------------------------------------------------------- S8-3: a vocabulary card whose names take their role's colour
const VOC: {t: string; k: string; c: string; sub?: [string, string]}[][] = [
  [
    {t: 'App_Declaration', k: '5.52s', c: C.lilac},
    {t: 'Kernel', k: '7.28s', c: C.copper},
    {t: 'Health_Monitor', k: '8.44s', c: C.copper, sub: ['overruns · misses · faults', '9.92s']},
    {t: 'Generator', k: '12.64s', c: C.lilac},
    {t: 'Task_Model', k: '14.16s', c: C.lilac},
  ],
  [
    {t: 'Analyzer', k: '15.76s', c: C.green},
    {t: 'App_Prover', k: '17.20s', c: C.green},
    {t: 'Profile_Lint', k: '18.32s', c: C.slate},
    {t: 'Link_Checker', k: '19.52s', c: C.slate},
    {t: 'Config_Checker', k: '20.56s', c: C.slate},
  ],
  [
    {t: 'Flight_Build', k: '22.08s', c: C.text},
    {t: 'HIL rig', k: '23.68s', c: C.slate},
    {t: 'semihosting', k: '24.32s', c: C.slate},
    {t: 'safe state', k: '25.52s', c: C.copper},
    {t: 'operating duration', k: '26.72s', c: C.amber},
  ],
];
export const F29: React.FC = () => {
  const S = useS();
  return (
    <>
      <In at="0.56s" x={100} y={170} w={1720} h={810} from="fade">
        <div style={{width: 1720, height: 810, boxSizing: 'border-box', borderRadius: 26, background: rgba(C.panel2, 0.7), border: `2.5px solid ${rgba(C.hull, 0.4)}`}} />
      </In>
      {S.on('0.56s') ? <Svg>{[1, 2].map(k => <line key={k} x1={100 + k * 573} y1={210} x2={100 + k * 573} y2={940} stroke={rgba(C.line, 0.9)} strokeWidth={2} opacity={S.lin('0.56s', 12)} />)}</Svg> : null}
      {VOC.map((col, ci) => col.map((v, ri) => (
        <In key={v.t} at={v.k} x={150 + ci * 573} y={220 + ri * 146} from="left">
          <div style={{...txt(44, 800, v.c)}}>{v.t}</div>
          {v.sub ? <div style={{...txt(26, 600, C.copper), opacity: 0.85 * S.lin(v.sub[1], 10), marginTop: 6}}>{v.sub[0]}</div> : null}
        </In>
      )))}
    </>
  );
};
