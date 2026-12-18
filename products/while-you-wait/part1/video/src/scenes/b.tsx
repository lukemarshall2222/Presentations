// "Concurrent, or parallel" and "Futures".
import React from 'react';
import {checkerboard} from '@remotion/effects/checkerboard';
import {C, FONT, H, Svg, useS, rgba, Chip} from '../kit';
import {Lab, Illus, Fx, Badge, Val} from '../motifs';
import {ScoreSheet, sheetRow, SHEET_W, SHEET_ROW, Pen, Tx, lerp, smooth, clamp01, mix, dk, lt, PAPER, INK, PLAYER, Table3, MIDDLE, Man, Bust, Fig, Room, proj, CodeStrips, stripGeom, Run, mono, Flag} from '../world';
import {TWO_MOVES} from '../code';

const AX = 250, BX = 1110, SY = 250;
const STA = ['A1', 'A2', 'A3', 'A4'], STB = ['B1', 'B2', 'B3'];
/** A pen's path over a list of steps [sheet x, row] with start frames and lengths: written amounts and the nib. */
type Stp = {x: number; i: number; f: number; d: number};
const penAt = (f: number, st: Stp[], rest: [number, number]): {x: number; y: number; lift: number; q: number[]} => {
  const q = st.map(s => clamp01((f - s.f) / s.d));
  let k = -1; st.forEach((s, i) => { if (f >= s.f) k = i; });
  if (k < 0) { const [x1, y1] = sheetRow(st[0].x, SY, st[0].i, 0), t = smooth((f - st[0].f + 16) / 16); return {x: lerp(rest[0], x1, t), y: lerp(rest[1], y1, t), lift: 50 * (1 - t), q}; }
  const s = st[k];
  if (q[k] < 1) { const [x, y] = sheetRow(s.x, SY, s.i, q[k]); return {x, y, lift: 0, q}; }
  const [x0, y0] = sheetRow(s.x, SY, s.i, 1), n = st[k + 1];
  const [x1, y1] = n ? sheetRow(n.x, SY, n.i, 0) : rest, a = s.f + s.d, b = n ? n.f : a + 18, t = smooth((f - a) / Math.max(1, b - a));
  return {x: lerp(x0, x1, t), y: lerp(y0, y1, t), lift: n ? Math.sin(t * Math.PI) * 46 : 46 * t, q};
};
const thread = (st: Stp[], f: number) => st.slice(1).map((s, k) => { const a = st[k], [x0, y0] = sheetRow(a.x, SY, a.i, 1), [x1, y1] = sheetRow(s.x, SY, s.i, 0), t = clamp01((f - a.f - a.d) / Math.max(1, s.f - a.f - a.d)); if (t <= 0 || a.x === s.x) return null; const L = Math.hypot(x1 - x0, y1 - y0); return <path key={k} d={`M${x0},${y0} L${x1},${y1}`} stroke="#8fa8dd" strokeWidth={4} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - smooth(t))} opacity={0.85} strokeLinecap="round" />; });

// ------------------------------------------------------------------ S0201 One person, two tasks
export const S0201: React.FC = () => {
  const S = useS();
  const t0 = S.at('bit', 2), t1 = S.at('both', 26);
  const gapW = (S.at('only') - t0) / 4;
  const st: Stp[] = [[AX, 0], [BX, 0], [AX, 1], [BX, 1]].map(([x, i], k) => ({x, i, f: t0 + k * gapW, d: gapW * 0.6}));
  const fin: Stp[] = [[AX, 2], [AX, 3], [BX, 2]].map(([x, i], k) => ({x, i, f: t1 + k * 22, d: k === 1 ? 17 : 14}));
  const all = [...st, ...fin];
  const hang: [number, number] = [842, 560];
  // it stops in the air between the sheets on "only doing one thing"
  let P = penAt(S.f, all, [842, 560]);
  if (S.f >= st[3].f + st[3].d && S.f < t1) { const [x0, y0] = sheetRow(BX, SY, 1, 1), a = smooth((S.f - st[3].f - st[3].d) / 18), b = smooth((S.f - t1 + 14) / 14), [x2, y2] = sheetRow(AX, SY, 2, 0); P = {...P, x: lerp(lerp(x0, hang[0], a), x2, b), y: lerp(lerp(y0, hang[1], a), y2, b), lift: 44 * a * (1 - b)}; }
  const q = (x: number) => all.map((s, k) => ({s, p: P.q[k]})).filter(e => e.s.x === x).sort((a, b) => a.s.i - b.s.i).map(e => e.p);
  const inn = S.ease('jobs', 18, -4), lit = S.ease('both', 12) ;
  const orderP = S.ease('bit', 12);
  const seq = ['A1', 'B1', 'A2', 'B2', 'A3', 'A4', 'B3'];
  return (<>
    <H at={0}>One person, two jobs</H>
    <Svg>
      <g transform={`translate(0,${(1 - inn) * 500})`} opacity={inn}>
        <ScoreSheet x={AX} y={SY} head="A" c={C.blue} steps={STA} p={q(AX)} lit={lit} /><ScoreSheet x={BX} y={SY} head="B" c={C.orange} steps={STB} p={q(BX)} lit={lit} />
      </g>
      {thread(st, S.f)}{S.f >= t1 - 14 ? (() => { const [x0, y0] = sheetRow(BX, SY, 1, 1), [x1, y1] = sheetRow(AX, SY, 2, 0), L = Math.hypot(x1 - x0, y1 - y0), t = smooth((S.f - t1 + 14) / 14); return <path d={`M${x0},${y0} L${x1},${y1}`} stroke="#8fa8dd" strokeWidth={4} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - t)} opacity={0.85} />; })() : null}{thread(fin, S.f)}
      {S.on('jobs') ? <Pen x={P.x} y={P.y} lift={P.lift} s={1} /> : null}
    </Svg>
    {S.on('bit') ? <div style={{position: 'absolute', left: 100, top: 838, width: 1720, display: 'flex', justifyContent: 'center', gap: 22, opacity: orderP}}>{seq.map((t, k) => { const done = P.q[k] > 0.05; return <span key={k} style={{fontFamily: mono, fontSize: 36, fontWeight: 700, color: done ? (t[0] === 'A' ? C.blue : C.orange) : rgba(C.dim, 0.25)}}>{t}</span>; })}</div> : null}
    {S.on('conc') ? <div style={{position: 'absolute', left: 0, width: 1920, top: 906, textAlign: 'center', transform: `scale(${S.sp('conc')})`}}><Chip color={C.gold} size={40}>concurrency</Chip></div> : null}
  </>);
};

/** A bar of steps, to scale. */
const StepBar: React.FC<{x: number; y: number; u: number; n: number; cols: (i: number) => string; labs: (i: number) => string; p: number; h?: number}> = ({x, y, u, n, cols, labs, p, h = 46}) => <g>{Array.from({length: n}, (_, i) => { const q = clamp01(p * n - i); return q > 0 ? <g key={i}><rect x={x + i * u} y={y} width={(u - 4) * q} height={h} rx={6} fill={cols(i)} />{q > 0.8 ? <Tx x={x + i * u + u / 2 - 2} y={y + h * 0.5 + 9} s={25} c={C.bg} m>{labs(i)}</Tx> : null}</g> : null; })}</g>;

// ------------------------------------------------------------------ S0202 Two people
export const S0202: React.FC = () => {
  const S = useS();
  const t0 = S.at('really', 2), step = 27;
  const a: Stp[] = STA.map((_, i) => ({x: AX, i, f: t0 + i * step, d: step * 0.7})), b: Stp[] = STB.map((_, i) => ({x: BX, i, f: t0 + i * step, d: step * 0.7}));
  const PA = penAt(S.f, a, [770, 560]), PB = penAt(S.f, b, [1600, 600]);
  const inB = smooth(S.lin('give', 26, 14));
  const pb = clamp01((S.f - t0) / (4 * step)), seq = ['A1', 'B1', 'A2', 'B2', 'A3', 'A4', 'B3'];
  const u = 130, x0 = 560, y0 = 850;
  return (<>
    <H at={0}>Two people, two jobs</H>
    <Svg>
      <g transform="translate(0,-18)">
        <ScoreSheet x={AX} y={SY} head="A" c={C.blue} steps={STA} p={PA.q} /><ScoreSheet x={BX} y={SY} head="B" c={C.orange} steps={STB} p={PB.q} />
        <Pen x={PA.x} y={PA.y} lift={PA.lift} /><g transform={`translate(${(1 - inB) * 620},${(1 - inB) * -120})`}><Pen x={PB.x} y={PB.y} lift={PB.lift} c="#6b3a22" sleeve="#8fa3c4" /></g>
      </g>
      {S.on('really') ? <g opacity={S.ease('really', 12)}>
        <Tx x={x0 - 30} y={y0 + 24} s={29} a="end" c={C.text}>two people</Tx>
        <StepBar x={x0} y={y0 - 12} u={u} n={4} p={pb} cols={() => C.blue} labs={i => STA[i]} h={26} /><StepBar x={x0} y={y0 + 18} u={u} n={3} p={clamp01((S.f - t0) / (3 * step))} cols={() => C.orange} labs={i => STB[i]} h={26} />
        {pb >= 1 ? <Tx x={x0 + 4 * u + 20} y={y0 + 25} s={29} a="start" c={C.text}>4 steps</Tx> : null}
      </g> : null}
      {S.on('par') ? <g opacity={S.ease('par', 12)}>
        <Tx x={x0 - 30} y={y0 + 99} s={29} a="end" c={C.dim}>one person</Tx>
        <g opacity={0.62}><StepBar x={x0} y={y0 + 66} u={u} n={7} p={S.lin('par', 34)} cols={i => seq[i][0] === 'A' ? C.blue : C.orange} labs={i => seq[i]} /></g>
        {S.on('par', 34) ? <Tx x={x0 + 7 * u + 20} y={y0 + 99} s={29} a="start" c={C.dim}>7 steps</Tx> : null}
      </g> : null}
    </Svg>
    {S.on('par') ? <div style={{position: 'absolute', left: 1500, width: 320, top: 132, textAlign: 'right', transform: `scale(${S.sp('par')})`, transformOrigin: '100% 50%'}}><Chip color={C.gold} size={40}>parallelism</Chip></div> : null}
    {S.on('two') ? <Lab x={1080} y={146} w={400} c={C.text} s={30} o={S.ease('two', 12)} style={{textAlign: 'right'}}>two people, or two cores</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0203 When one needs the other
export const S0203: React.FC = () => {
  const S = useS();
  const tb = S.at('needs', 16), d = S.at('done', 2), stB = (d + 6 - tb) / 3;
  const a: Stp[] = [{x: AX, i: 0, f: 12, d: 26}, {x: AX, i: 1, f: 50, d: 26}];
  const b: Stp[] = STB.map((_, i) => ({x: BX, i, f: tb + i * stB, d: stB * 0.72}));
  const tear = S.at('done', 22), mv = smooth((S.f - tear - 10) / 34), torn = S.f >= tear, land = S.at('done', 70);
  const a2: Stp[] = [{x: AX, i: 2, f: land, d: 26}, {x: AX, i: 3, f: land + 36, d: 24}];
  const hx = AX + 160, hy = SY + 112 + 2 * SHEET_ROW, sx = BX + 12, sy = SY + 112 + 2 * SHEET_ROW;
  const over: [number, number] = [AX + 250, SY + 168 + 2 * SHEET_ROW - 40];
  let PA = penAt(S.f, a, over);
  const hang = S.f >= a[1].f + a[1].d;
  if (hang) PA = {...PA, lift: 40 + 5 * Math.sin(S.f / 12)};
  if (S.f >= land - 16) { const q = penAt(S.f, a2, [770, 560]), t = smooth((S.f - land + 16) / 16); PA = {x: S.f < land ? lerp(over[0], q.x, t) : q.x, y: S.f < land ? lerp(over[1], q.y, t) : q.y, lift: S.f < land ? 40 * (1 - t) : q.lift, q: [1, 1, ...q.q]}; }
  const PB = penAt(S.f, b, [1600, 620]);
  const px = lerp(sx, hx, mv), py = lerp(sy, hy, mv) - Math.sin(mv * Math.PI) * 130, wig = torn ? (1 - mv) * 5 * Math.sin((S.f - tear) / 2.2) + Math.sin(mv * Math.PI) * -9 : 0;
  const need = S.on('needs') ? S.ease('needs', 14) : 0;
  const u = 100, y0 = 862, xA = 560, bars = S.ease('serial', 12);
  const bar = (i: number, at: number, y: number, t: string, c: string, dl: number) => { const q = S.ease('serial', 10, dl); return q > 0 ? <g><rect x={xA + at * u} y={y} width={(u - 4) * q} height={36} rx={6} fill={c} /><Tx x={xA + at * u + u / 2 - 2} y={y + 27} s={24} m c={C.bg} o={q}>{t}</Tx></g> : null; };
  return (<>
    <H at={0}>When one needs the other</H>
    <Svg>
      <g transform="translate(0,-18)">
        <ScoreSheet x={AX} y={SY} head="A" c={C.blue} steps={STA} p={PA.q} hole={need > 0 ? 2 : -1} />
        <ScoreSheet x={BX} y={SY} head="B" c={C.orange} steps={STB} p={PB.q} rows={3} perf={need} torn={torn ? 1 : 0} />
        {need > 0 && !torn ? <g opacity={need}><path d={`M${hx + 160},${hy + 34} C${hx + 420},${hy + 10} ${sx - 300},${sy + 60} ${sx - 20},${sy + 36}`} fill="none" stroke={C.gold} strokeWidth={4.5} strokeDasharray="4 13" strokeLinecap="round" /><rect x={sx} y={sy} width={174} height={74} fill="none" stroke={C.gold} strokeWidth={4} rx={4} /><rect x={hx - 4} y={hy - 4} width={158} height={74} fill="none" stroke={C.gold} strokeWidth={4} rx={4} /></g> : null}
        {torn ? <g transform={`translate(${px},${py}) rotate(${wig})`}><rect x={6 + 20 * Math.sin(mv * Math.PI)} y={8 + 26 * Math.sin(mv * Math.PI)} width={150} height={66} fill="#000" opacity={mv < 1 ? 0.35 : 0} /><path d="M0,0 l8,-3 l10,4 l12,-4 l14,3 l12,-3 l14,4 l12,-4 l16,3 l14,-4 l12,4 l26,-2 V66 H0 Z" fill={mix(PAPER, C.orange, 0.22)} stroke="#8c7d5a" strokeWidth={2} /><text x={22} y={50} fontFamily={mono} fontSize={48} fontWeight={700} fill={mix(INK, dk(C.orange, 0.45), 0.6)}>B3</text></g> : null}
        <Pen x={PB.x} y={PB.y} lift={PB.lift} c="#6b3a22" sleeve="#8fa3c4" /><Pen x={PA.x} y={PA.y} lift={PA.lift} />
      </g>
      {S.on('serial') ? <g opacity={bars}>
        <Tx x={xA - 30} y={y0 + 27} s={29} a="end" c={C.blue}>A</Tx><Tx x={xA - 30} y={y0 + 75} s={29} a="end" c={C.orange}>B</Tx>
        {bar(0, 0, y0, 'A1', C.blue, 0)}{bar(1, 1, y0, 'A2', C.blue, 4)}{bar(2, 3, y0, 'A3', C.blue, 16)}{bar(3, 4, y0, 'A4', C.blue, 20)}
        <g opacity={S.ease('serial', 12, 10)}><path d={`M${xA + 2 * u + 2},${y0 + 18} H${xA + 3 * u - 8}`} stroke={C.blue} strokeWidth={4.5} /><Tx x={xA + 2.5 * u - 2} y={y0 - 10} s={23} c={C.gold}>waiting</Tx></g>
        {bar(4, 0, y0 + 48, 'B1', C.orange, 0)}{bar(5, 1, y0 + 48, 'B2', C.orange, 4)}{bar(6, 2, y0 + 48, 'B3', C.orange, 10)}
      </g> : null}
    </Svg>
    {S.on('serial') ? <div style={{position: 'absolute', left: 1180, top: 858, transform: `scale(${S.sp('serial')})`, transformOrigin: '0 50%'}}><Chip color={C.gold} size={40}>serial</Chip></div> : null}
    {S.on('own') ? <Lab x={1380} y={862} s={29} w={420} c={C.text} o={S.ease('own', 12)}>B3 first, then A3: however many people there are</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0204 On one core
export const S0204: React.FC = () => {
  const S = useS();
  const c = 100, n = 15, X = 280, Y = 330, W = c * n, Y2 = 690;
  const cut = S.lin('switching', 46, -6), inn = S.ease('one', 22);
  const op = S.on('several');
  const rock = S.on('depends') ? 24 * Math.exp(-(S.f - S.at('depends')) / 22) * Math.cos((S.f - S.at('depends')) / 5.2) : 24;
  return (<>
    <H at={0}>One core, or several</H>
    <Lab x={X} y={Y - 50} s={32} c={C.text} o={inn}>one core</Lab>
    <Svg><rect x={X} y={Y} width={W * inn} height={c} rx={8} fill="#4a5162" /><rect x={X} y={Y} width={W * inn} height={26} rx={8} fill="#fff" opacity={0.08} /></Svg>
    {cut > 0 ? <div style={{position: 'absolute', left: X, top: Y, width: W, height: c, clipPath: `inset(0 ${W * (1 - cut)}px 0 0)`}}>
      <Fx w={W} h={c} effects={[checkerboard({colors: [C.blue, C.orange], cellSize: c, offsetX: c * 1.5, offsetY: c / 2})]}><div style={{width: W, height: c, background: '#fff'}} /></Fx>
    </div> : null}
    <Svg>
      {cut > 0 ? Array.from({length: n - 1}, (_, i) => cut * n > i + 1 ? <line key={i} x1={X + (i + 1) * c} x2={X + (i + 1) * c} y1={Y} y2={Y + c} stroke={C.bg} strokeWidth={4} /> : null) : null}
      {cut > 0 && cut < 1 ? <rect x={X + W * cut - 3} y={Y - 16} width={6} height={c + 32} rx={3} fill={C.text} /> : null}
      <path d={`M${X},${Y + c + 24} H${X + W * inn}`} stroke={C.slate} strokeWidth={3} /><path d={`M${X + W * inn},${Y + c + 24} l-16,-8 v16 Z`} fill={C.slate} /><Tx x={X + W} y={Y + c + 58} s={24} a="end" c={C.dim} o={inn}>time</Tx>
      {op ? Array.from({length: n}, (_, i) => { const blue = i % 2 === 0, k = Math.floor(i / 2); const lift = smooth(S.lin('several', 26, 0)), slide = smooth(S.lin('several', 30, 24 + k * 2));
        const x = lerp(X + i * c, X + k * c, slide), y = lerp(Y, blue ? Y2 : Y2 + c + 20, lift); return <g key={i}><rect x={x} y={y} width={c + (slide >= 1 ? 1 : -4)} height={c} fill={blue ? C.blue : C.orange} /><rect x={x} y={y} width={c + (slide >= 1 ? 1 : -4)} height={26} fill="#fff" opacity={0.12} /></g>; }) : null}
      {op ? <g opacity={S.ease('several', 14, 40)}><path d={`M${X},${Y2 + 2 * c + 44} H${X + W}`} stroke={C.slate} strokeWidth={3} /><path d={`M${X + W},${Y2 + 2 * c + 44} l-16,-8 v16 Z`} fill={C.slate} /></g> : null}
      {/* the switch: which of the two pictures you get */}
      {S.on('depends', -14) ? <g opacity={S.ease('depends', 10, -14)} transform="translate(1390,560)">
        <rect x={-120} y={-12} width={240} height={50} rx={12} fill="#2d313c" stroke={C.slate} strokeWidth={3} /><rect x={-46} y={-2} width={92} height={16} rx={8} fill="#0f1115" />
        <g transform={`translate(0,8) rotate(${rock})`}><rect x={-8} y={-84} width={16} height={84} rx={7} fill="#c8ccd6" /><rect x={-8} y={-84} width={6} height={84} rx={3} fill="#fff" opacity={0.5} /><circle cy={-88} r={17} fill={C.gold} /><circle cx={-5} cy={-93} r={5} fill="#fff" opacity={0.6} /></g>
      </g> : null}
    </Svg>
    {op ? <><Lab x={X} y={Y2 - 50} s={32} c={C.text} o={S.ease('several', 12, 14)}>two cores</Lab></> : null}
    {S.on('conc') ? <Lab x={X + 620} y={Y - 52} w={W - 620} s={32} c={C.gold} o={S.ease('conc', 12)} style={{textAlign: 'right'}}>concurrent: always</Lab> : null}
    {S.on('depends') ? <Lab x={X + 200} y={548} w={760} s={32} c={C.gold} o={S.ease('depends', 12)} style={{textAlign: 'right'}}>parallel: depends on the machine and the runtime</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0301 A value that isn't ready yet
export const S0301: React.FC = () => {
  const S = useS();
  const tx = 1210, ty = 730, tw = 560;
  const up = S.on('here') ? S.sp('here', 8, {damping: 11}) : 0, mv = S.lin('here', 18, -10);
  const men: Man[] = [...MIDDLE.map(m => m.k === 'N' && !m.w ? {...m, to: [3, 4] as [number, number], p: mv} : m)];
  const far = proj(tx, ty, tw, 3.5, -0.5), v = proj(tx, ty, tw, 3, 5);
  // the player paces at some distance, glances, walks on; at "here you are" comes over
  const w1 = S.lin('trait', S.at('notyet') - S.at('trait'), 6), w2 = S.lin('notyet', S.at('here', 6) - S.at('notyet')), w3 = smooth(S.lin('here', 30, 12));
  const px = lerp(lerp(lerp(-120, 420, w1), 330, w2), 450, w3);
  const walking = (w1 > 0 && w1 < 1) || (w2 > 0 && w2 < 1) || (w3 > 0 && w3 < 1);
  const gl1 = S.ease('ask', 12) * (1 - S.lin('notyet', 12, 4)), gl = w3 > 0 || S.on('here', 6) ? 1 : gl1;
  const rem = S.ease('remembers', 14);
  const ray = (o: number, c: string) => <path d={`M${px + 50},${420} L${tx + 250},${ty - 120}`} stroke={c} strokeWidth={4} strokeDasharray="3 13" strokeLinecap="round" opacity={o} />;
  const bub = (cue: string, t: string, c: string, out?: string) => { if (!S.on(cue)) return null; const p = S.sp(cue, 0, {damping: 13}), o = out ? 1 - S.lin(out, 6, -2) : 1; return o > 0 ? <g transform={`translate(1540,330) scale(${p})`} opacity={o}><path d="M-150,-44 H150 Q170,-44 170,-24 V24 Q170,44 150,44 H-92 L-150,80 L-128,44 H-150 Q-170,44 -170,24 V-24 Q-170,-44 -150,-44 Z" fill="#1b1e25" stroke={c} strokeWidth={4} /><Tx x={0} y={13} s={37} c={c}>{t}</Tx></g> : null; };
  return (<>
    <Svg><Room y={690} /></Svg>
    <H at={0}>A value that isn't ready yet</H>
    <Svg>
      <g opacity={S.ease('future', 14, -20)}>
        <Table3 x={tx} y={ty} w={tw} wide={0.96} men={men} c={C.blue} flag={up} behind={<Bust x={far.x} y={far.y - 16} s={1.35} color="#4f6390" hair="#3a2f28" think={S.on('here', -14) ? 1 - S.ease('here', 8, -14) : 1} hr={mv > 0 && mv < 1 ? [26, 26] : up > 0 ? [112, 4] : undefined} />}>
          {/* the score sheet at the table */}
          <g transform={`translate(${tx - tw * 0.73},${ty - 64}) scale(${1 + rem * 0.12})`}>
            {rem > 0 ? <path d="M-74,-82 H62 L92,66 H-104 Z" fill="none" stroke={C.gold} strokeWidth={6} opacity={rem} /> : null}
            <path d="M-62,-72 H52 L78,56 H-90 Z" fill={mix('#b9ae93', '#fff6dc', rem)} stroke="#8c7d5a" strokeWidth={2} />{[0, 1, 2, 3, 4].map(k => <path key={k} d={`M${-58 - k * 5},${-44 + k * 21} h${40 + k * 4} M${-6 - k},${-44 + k * 21} h${k === 4 ? 20 : 46 + k * 4}`} stroke={INK} strokeWidth={4} strokeLinecap="round" opacity={0.75} />)}
          </g>
        </Table3>
        {S.on('here', 14) ? (() => { const p = S.sp('here', 14); return <g transform={`translate(${v.x},${v.y - 34}) scale(${p})`}><ellipse cx={4} cy={34} rx={64} ry={12} fill="#000" opacity={0.35} /><rect x={-70} y={-32} width={140} height={62} rx={14} fill="#3b2f17" stroke={C.gold} strokeWidth={4} /><Tx x={0} y={11} s={34} c={C.gold}>value</Tx></g>; })() : null}
      </g>
      {gl1 > 0.05 ? ray(gl1 * 0.9, C.text) : null}
      {S.on('trait') ? <Fig x={px} y={960} s={1.45} color={PLAYER} walk={walking ? S.f * 0.3 : undefined} turn={gl > 0.5 ? 1 : w2 > 0 && !S.on('here', 6) ? -0.6 : 0.5} flip={false} /> : null}
      {bub('notyet', 'not yet', C.dim, 'here')}{bub('here', 'here you are', C.green)}
    </Svg>
    {S.on('future') ? <Lab x={128} y={236} s={40} c={C.text} o={S.ease('future', 12)}>a future{S.on('promise') ? <span style={{color: C.dim, fontSize: 30, opacity: S.ease('promise', 10) * (1 - S.lin('trait', 10))}}>  (elsewhere: a promise)</span> : null}</Lab> : null}
    {S.on('trait') ? <div style={{position: 'absolute', left: tx - 108, top: ty + 62, width: 216, textAlign: 'center', transform: `scale(${S.sp('trait')})`}}><Badge t="Future" s={36} style={{background: '#18302f'}} /></div> : null}
    {S.on('remembers') ? <Lab x={tx - tw * 0.73 - 210} y={ty - 200} w={300} center s={27} c={C.gold} o={rem}>the position so far</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0302 async and await
export const S0302: React.FC = () => {
  const S = useS();
  const s = 33, X = 330, w = 1060, cuts = [2, 4];
  const g1 = smooth(S.lin('each', 20)), wide = smooth(S.lin('pause', 14, 8)), settle = smooth(S.lin('carry', 14, 6));
  const gaps = [g1 * 46 + wide * 44 - settle * 10, g1 * 46 + 34 * wide - 0 * settle], y = 262;
  const g = stripGeom(y, s, 7, cuts, gaps);
  // the cursor: down strip one, stop at the cut; over to strip two; through to the end
  const a = S.lin('pause', 12, -20), b = smooth(S.lin('carry', 12, -2)), c = S.lin('runs', 22, 0);
  const at = (i: number) => g.lineY(i);
  const ry = c > 0 ? (c < 0.4 ? lerp(at(3), at(4), c / 0.4) : c < 0.6 ? lerp(at(4), at(5), (c - 0.4) / 0.2) : lerp(at(5), at(6), (c - 0.6) / 0.4)) : b > 0 ? lerp(at(2), at(3), b) : lerp(at(0), at(2), a);
  const wk = S.lin('pause', 26, 14), wk2 = S.lin('runs', 16, 0);
  const hl = (cue: string, line: number, c0: number, c1: number, d = 0) => { const p = S.ease(cue, 12, d) ; return p > 0 ? <rect x={g.colX(X, c0) - 5} y={g.lineTop(line) + 3} width={((c1 - c0) * s * 0.6 + 10) * p} height={g.lh - 6} rx={7} fill={rgba(C.violet, 0.24)} /> : null; };
  return (<>
    <H at={0} color={C.violet}>async and await</H>
    <CodeStrips code={TWO_MOVES} x={X} y={y} w={w} s={s} cuts={cuts} gaps={gaps} />
    <Illus x={X + w - 152} y={218} t="for example" />
    <Svg>
      {hl('async', 0, 0, 5)}{hl('await', 2, 17, 23)}{hl('await', 4, 17, 23, 8)}
      {[0, 1].map(k => { const q = smooth(k ? wk2 : wk), yy = g.gapTop(k) + gaps[k] / 2; return q > 0 ? <g key={k}><rect x={X - 60} y={yy - 14} width={(w + 120) * q} height={28} rx={8} fill={C.orange} /><rect x={X - 60} y={yy - 14} width={(w + 120) * q} height={9} rx={4} fill="#fff" opacity={0.18} /></g> : null; })}
      {a > 0 ? <Run x={X - 12} y={ry} /> : null}
    </Svg>
    {S.on('async') ? <Lab x={X + w + 60} y={g.lineTop(0) + 2} s={34} c={C.teal} o={S.ease('async', 12)}>a future</Lab> : null}
    {g1 > 0.6 ? <Lab x={X + w + 80} y={g.gapTop(0) + gaps[0] / 2 - 22} s={32} c={wk > 0.9 ? C.orange : C.violet} o={S.ease('each', 10, 12)}>{wk > 0.9 ? 'other work runs' : 'may pause here'}</Lab> : null}
    {g1 > 0.6 ? <Lab x={X + w + 80} y={g.gapTop(1) + gaps[1] / 2 - 22} s={32} c={wk2 > 0.9 ? C.orange : C.violet} o={S.ease('each', 10, 18)}>{wk2 > 0.9 ? 'other work runs' : 'and here'}</Lab> : null}
  </>);
};
void [FONT, Val, lt, SHEET_W, Flag];
