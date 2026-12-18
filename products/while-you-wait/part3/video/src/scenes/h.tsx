// Futures, tasks, threads: three sizes (halftoneLinearGradient), the luggage scale, the fly loft, two rooms, both.
import React from 'react';
import {halftoneLinearGradient} from '@remotion/effects/halftone-linear-gradient';
import {C, FONT, Svg, useS, rgba, rnd} from '../kit';
import {RustCard} from '../rustkit';
import {TimeTerm} from '../timeterm';
import {Lab, Illus, Fx} from '../motifs';
import {Backstage, Fig, Manager, Panel, Tx, track, mono, lerp, smooth, clamp01, settle, mix, dk, lt, PAPER, INK, WOOD, WOOD2, WOODD, BRASS} from '../world';
import {THREADS_ASYNC, THREADS_R, parse} from '../code';

// ------------------------------------------------------------------ S0501 Three sizes
/** A small tree of futures: seven dots, joined by lines as `join` goes 0..1. (x, y) = the root. */
const Tree: React.FC<{x: number; y: number; s?: number; join?: number; dot?: string; line?: string; o?: number; lit?: number}> = ({x, y, s = 1, join = 1, dot = PAPER, line = C.teal, o = 1, lit = 0}) => {
  const N: [number, number][] = [[0, 0], [-46, 46], [46, 46], [-70, 94], [-22, 94], [22, 94], [70, 94]];
  const E: [number, number][] = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {E.map(([a, b], i) => { const L = Math.hypot(N[b][0] - N[a][0], N[b][1] - N[a][1]); const p = clamp01(join * 1.4 - i * 0.08);
        return p > 0 ? <path key={i} d={`M${N[a][0]},${N[a][1]} L${N[b][0]},${N[b][1]}`} stroke={line} strokeWidth={4} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p)} /> : null; })}
      {N.map(([nx, ny], i) => <circle key={i} cx={nx} cy={ny} r={i ? 8 : 11} fill={lit > 0 ? mix(dot, C.gold, lit) : dot} />)}
    </g>
  );
};
export const S0501: React.FC = () => {
  const S = useS();
  const BX = 100, BY = 744, BW = 1720, BH = 150;
  const MX = [330, 960, 1590];
  const band = S.ease('three', 20);
  const fut = S.ease('future', 14), tree = S.lin('tree', 24);
  const task = S.ease('task', 14), ring = S.lin('task', 24, 10);
  const thr = S.ease('thread', 14), big = S.lin('thread', 26, 6);
  const turnK = S.on('turns') ? Math.floor((S.f - S.at('turns')) / 20) % 3 : -1;
  const same = S.on('same') ? (Math.sin((S.f - S.at('same')) * 0.25) + 1) / 2 : 0;
  const circ = (r: number) => 2 * Math.PI * r;
  const labels = [['future', 'in a task'], ['task', 'managed by the runtime'], ['thread', 'managed by the operating system']];
  const lab = [fut, task, thr];
  return (<>
    <Lab x={100} y={190} s={34} wt={800} c={C.text} o={S.ease('when', 14)}>threads, or async?</Lab>
    {S.on('three') ? <Lab x={100} y={244} s={26} wt={600} c={C.dim} o={S.ease('three', 12, 10)}>three sizes of thing</Lab> : null}
    {/* the printed band: fine dots on the left, coarse on the right */}
    {band > 0 ? <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: BH, opacity: band}}>
      <Fx w={BW} h={BH} effects={[halftoneLinearGradient({colorMode: 'source', firstStopPosition: [0, 0.5], secondStopPosition: [1, 0.5], firstStopDotSize: 3, secondStopDotSize: 46, gridSize: 46})]}>
        <div style={{width: BW, height: BH, background: `linear-gradient(90deg, ${rgba(C.teal, 0.85)}, ${rgba(C.violet, 0.85)} 55%, ${rgba(C.slate, 0.85)})`}} />
      </Fx>
    </div> : null}
    <Svg>
      {MX.map((x, i) => lab[i] > 0 ? <polygon key={i} points={`${x - 16},${BY - 4} ${x + 16},${BY - 4} ${x},${BY + 20}`} fill={C.gold} opacity={lab[i]} /> : null)}
      {/* future: dots that join into a small tree */}
      {fut > 0 ? <Tree x={MX[0]} y={440} s={1.3} join={tree} o={fut} /> : null}
      {/* task: the tree with a ring closed round it; inside, futures take turns */}
      {task > 0 ? <g opacity={task}>
        {[-64, 0, 64].map((dx, k) => <Tree key={k} x={MX[1] + dx} y={k === 1 ? 400 : 470} s={0.62} lit={turnK === k ? 1 : 0} />)}
        <circle cx={MX[1]} cy={470} r={150} fill="none" stroke={C.violet} strokeWidth={6} strokeDasharray={`${circ(150)} ${circ(150)}`} strokeDashoffset={circ(150) * (1 - ring)} transform={`rotate(-90 ${MX[1]} 470)`} />
      </g> : null}
      {/* thread: one big dot holding several rings */}
      {thr > 0 ? <g opacity={thr}>
        <circle cx={MX[2]} cy={480} r={230 * smooth(big)} fill={rgba(C.slate, 0.16)} stroke={C.slate} strokeWidth={5} />
        {big >= 1 ? [[-90, -60], [80, -80], [-40, 100], [110, 80]].map(([dx, dy], k) => (
          <g key={k}><circle cx={MX[2] + dx} cy={480 + dy} r={54} fill="none" stroke={C.violet} strokeWidth={4} opacity={0.6 + 0.4 * (k % 2 ? same : 1 - same)} />
            <Tree x={MX[2] + dx} y={480 + dy - 28} s={0.34} /></g>)) : null}
      </g> : null}
    </Svg>
    {MX.map((x, i) => lab[i] > 0 ? <div key={i} style={{position: 'absolute', left: x - 240, top: BY + BH + 14, width: 480, textAlign: 'center', opacity: lab[i]}}>
      <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.text, lineHeight: 1.1}}>{labels[i][0]}</div>
      <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim}}>{labels[i][1]}</div>
    </div> : null)}
    {S.on('same') ? <Lab x={100} y={292} s={26} wt={700} c={C.text} o={S.ease('same', 12)}>at the same time: threads, and tasks too</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0502 What each costs
export const S0502: React.FC = () => {
  const S = useS();
  const rows: {k: string; at: string; a: string; b: string; bAt?: string; tilt: number}[] = [
    {k: 'Run by', at: 'simple', a: 'the operating system', b: 'the runtime', tilt: 7},
    {k: 'Each one costs', at: 'memory', a: 'a fair bit of memory', b: 'very little', tilt: -7},
    {k: 'Need', at: 'device', a: 'an operating system', b: 'a runtime', bAt: 'need', tilt: 4},
    {k: 'Interrupted', at: 'gives', a: 'whenever the system likes', b: 'only at an await', tilt: 0},
  ];
  // the beam: the latest row's tilt, with a damped swing between
  let ang = 0;
  for (let i = 0; i < rows.length; i++) {
    const f0 = S.at(rows[i].at, 14);
    if (S.f >= f0) { const prev = i ? rows[i - 1].tilt : 0; const t = S.f - f0; ang = rows[i].tilt + (prev - rows[i].tilt) * Math.exp(-t / 14) * Math.cos(t / 7); }
  }
  const PX = 960, PY = 236, HL = 400;
  const rad = ang * Math.PI / 180;
  const end = (sg: number) => [PX + sg * HL * Math.cos(rad), PY + sg * HL * Math.sin(rad)];
  const [lx, ly] = end(-1), [rx, ry] = end(1);
  const n = rows.filter(r => S.on(r.at, 14)).length;
  const pan = (x: number, y: number, k: number, label: string, c: string) => (
    <g>
      <path d={`M${x},${y} L${x - 110},${y + 150} M${x},${y} L${x + 110},${y + 150}`} stroke="#8b92a3" strokeWidth={3} />
      <path d={`M${x - 130},${y + 150} Q${x},${y + 196} ${x + 130},${y + 150} Z`} fill={BRASS} stroke="#8a6c34" strokeWidth={3} />
      {Array.from({length: k}, (_, j) => { const drop = settle(S.f - S.at(rows[j].at, 6), 4); return <rect key={j} x={x - 90 + j * 46} y={y + 116 - (1 - Math.min(1, drop)) * 120} width={40} height={34} rx={4} fill={c} stroke={dk(c, 0.4)} strokeWidth={2} />; })}
      <text x={x} y={y + 226} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={c}>{label}</text>
    </g>
  );
  const TX = 260, TY = 600, RH = 72;
  return (<>
    <Svg>
      <g opacity={S.ease('price', 14)}>
        <rect x={PX - 10} y={PY} width={20} height={300} fill="#6d7484" /><rect x={PX - 90} y={PY + 296} width={180} height={16} rx={4} fill="#4a4f5a" />
        <path d={`M${lx},${ly} L${rx},${ry}`} stroke="#c8ccd6" strokeWidth={12} strokeLinecap="round" />
        <circle cx={PX} cy={PY} r={14} fill={BRASS} />
        <path d={`M${PX},${PY - 6} l0,-30`} stroke="#c8ccd6" strokeWidth={6} />
        {pan(lx, ly, n, 'Threads', C.orange)}{pan(rx, ry, n, 'Tasks', C.blue)}
        {S.on('gives', 6) ? <Tx x={PX} y={PY - 50} s={24} c={C.dim} w={700} o={S.ease('gives', 12, 6)}>level: neither is simply better</Tx> : null}
      </g>
    </Svg>
    {/* the table */}
    <div style={{position: 'absolute', left: TX - 30, top: TY - 20, width: 1460, height: 60 + rows.length * RH + 20, borderRadius: 18, background: rgba('#171b23', 0.9), border: `2px solid ${rgba(C.slate, 0.3)}`, opacity: S.ease('simple', 14)}} />
    <div style={{position: 'absolute', left: TX + 360, top: TY, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.orange, opacity: S.ease('simple', 14)}}>Threads</div>
    <div style={{position: 'absolute', left: TX + 900, top: TY, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.blue, opacity: S.ease('simple', 14)}}>Tasks</div>
    {rows.map((r, i) => S.on(r.at) ? <div key={i} style={{position: 'absolute', left: TX, top: TY + 56 + i * RH, width: 1400, height: RH, borderTop: `1px solid ${rgba(C.slate, 0.25)}`, opacity: S.ease(r.at, 12)}}>
      <div style={{position: 'absolute', left: 0, top: 18, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}>{r.k}</div>
      <div style={{position: 'absolute', left: 360, top: 16, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text}}>{r.a}</div>
      <div style={{position: 'absolute', left: 900, top: 16, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text, opacity: r.bAt ? S.ease(r.bAt, 12) : 1}}>{r.k === 'Interrupted' ? <>only at an <span style={{fontFamily: mono, color: C.teal}}>await</span></> : r.b}</div>
      {r.k === 'Each one costs' && S.on('light') ? <div style={{position: 'absolute', left: 1080, top: 18, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.blue, opacity: S.ease('light', 12)}}>so you can have very many</div> : null}
    </div> : null)}
    {S.on('stop') ? <Lab x={TX + 900} y={TY + 56 + rows.length * RH + 12} s={24} wt={600} c={C.dim} o={S.ease('stop', 12)}>tasks: stop one, or wait for the first of several</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0503 They work together
const Cloth: React.FC<{x: number; y: number; c: string; w?: number; h?: number; sway?: number}> = ({x, y, c, w = 34, h = 110, sway = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${sway})`}>
    <path d="M-3,0 V10" stroke="#9aa3b5" strokeWidth={2} />
    <path d={`M${-w / 2},10 H${w / 2} V${h} Q0,${h - 10} ${-w / 2},${h} Z`} fill={c} stroke={dk(c, 0.4)} strokeWidth={2} />
    <path d={`M${-w / 2 + 6},${30} H${w / 2 - 6}`} stroke={lt(c, 0.25)} strokeWidth={2} opacity={0.6} />
  </g>
);
export const S0503: React.FC = () => {
  const S = useS();
  const BXs = [230, 660, 1090, 1520], BW = 330, YB = 380;
  // tasks on each bar before and after two steals
  const s1 = S.lin('takes', 60, 0), s2 = S.lin('takes', 60, 64);
  const phase = (p: number) => ({down: Math.sin(clamp01(p / 0.3) * Math.PI / 2) * (1 - clamp01((p - 0.7) / 0.3)), move: clamp01((p - 0.3) / 0.4)});
  const A = phase(s1), B = phase(s2);
  const counts = [9, 0, 7, 1];
  const load = (i: number) => {
    const n = counts[i] - (i === 0 ? 2 * Math.round(A.move) : 0) + (i === 1 ? 2 * Math.round(A.move) : 0) - (i === 2 ? 2 * Math.round(B.move) : 0) + (i === 3 ? 2 * Math.round(B.move) : 0);
    return n;
  };
  const sag = (n: number) => n * 6;
  const barY = (i: number) => YB + sag(load(i)) - (i === 1 ? -A.down * sag(9) : 0) - (i === 3 ? -B.down * sag(7) : 0);
  const wide = smooth(S.lin('run', 30));
  const blueAt = (k: number) => S.at('two', 10) + Math.floor(rnd('wst' + k) * (S.at('moved', 20) - S.at('two', 10)));
  const stay = new Set(Array.from({length: 200}, (_, k) => k).sort((a, b) => rnd('sty' + a) - rnd('sty' + b)).slice(0, 8));
  const COLS = 25, CW = 64, RH2 = 74, GX = 960 - (COLS - 1) * CW / 2, GY = 262;
  const blue = Array.from({length: 200}, (_, k) => !stay.has(k) && S.f >= blueAt(k));
  const nBlue = blue.filter(Boolean).length;
  return (<>
    <Lab x={100} y={190} s={30} wt={700} c={C.text} o={S.ease('choose', 12)}>you don't have to choose: the runtime has several threads</Lab>
    <Svg>
      {wide < 1 ? <g opacity={1 - wide} transform={`translate(960,560) scale(${lerp(1, 0.4, wide)}) translate(-960,-560)`}>
        <rect x={60} y={250} width={1800} height={640} rx={22} fill="#101217" stroke="#2c303a" strokeWidth={3} />
        {BXs.map((x, i) => {
          const y = barY(i), n = load(i);
          // the two cloths in flight during a steal
          const fl = (i === 1 ? A.move : i === 3 ? B.move : 0);
          return <g key={i}>
            <path d={`M${x - BW / 2 + 30},250 V${y} M${x + BW / 2 - 30},250 V${y}`} stroke="#3a3f4a" strokeWidth={2} />
            <rect x={x - BW / 2} y={y - 8} width={BW} height={14} rx={6} fill="#8b92a3" />
            <Tx x={x} y={y - 28} s={22} c={C.dim} w={700}>thread</Tx>
            {Array.from({length: n}, (_, j) => <Cloth key={j} x={x - (n - 1) * 18 + j * 36} y={y + 6} c={C.slate} sway={Math.sin(S.f * 0.08 + j) * 2} />)}
            {fl > 0 && fl < 1 ? [0, 1].map(j => { const sx = BXs[i - 1] + 80 + j * 36, tx = x - 18 + j * 36; return <Cloth key={'f' + j} x={lerp(sx, tx, smooth(fl))} y={lerp(barY(i - 1), y, smooth(fl)) + 6 - Math.sin(fl * Math.PI) * 60} c={C.blue} />; }) : null}
          </g>;
        })}
        {S.on('moves') ? <Tx x={BXs[0]} y={YB + 230} s={22} c={C.text} w={700} o={S.ease('moves', 12)}>task</Tx> : null}
      </g> : null}
      {wide > 0 ? <g opacity={wide}>
        {Array.from({length: 200}, (_, k) => { const r = Math.floor(k / COLS), c = k % COLS; const x = GX + c * CW, y = GY + r * RH2;
          const flick = S.f >= blueAt(k) && S.f < blueAt(k) + 6 && blue[k];
          return <g key={k}>{c === 0 ? <rect x={GX - 40} y={y - 4} width={(COLS - 1) * CW + 80} height={6} rx={3} fill="#5d6370" /> : null}
            <Cloth x={x + (flick ? 6 : 0)} y={y} c={blue[k] ? C.blue : C.slate} w={26} h={58} /></g>; })}
      </g> : null}
    </Svg>
    {S.on('stealing') ? <Lab x={1300} y={190} s={40} wt={800} c={C.blue} o={S.ease('stealing', 12) * (1 - S.ease('run', 12))}>work stealing</Lab> : null}
    {S.on('two') ? <Lab x={100} y={880} s={30} wt={800} c={C.text} o={S.ease('two', 12)}><span style={{color: C.blue}}>{nBlue}</span> of 200 tasks changed threads</Lab> : null}
    {S.on('moved') ? <Illus x={660} y={886} t="measured on one laptop" o={S.ease('moved', 12)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0504 Which one?  (and the rooms for S0505)
/** A painter at an easel, feet at (x, y); brush moving with phase `ph`. */
const Painter: React.FC<{x: number; y: number; s?: number; ph: number; c?: string; canvas?: string}> = ({x, y, s = 0.6, ph, c = '#7a5a3c', canvas = '#c9d6c3'}) => (
  <g>
    <g transform={`translate(${x + 120 * s},${y})`}>
      <path d={`M${-50 * s},0 L0,${-330 * s} L${50 * s},0 M0,${-330 * s} L${20 * s},0`} stroke={WOODD} strokeWidth={6} fill="none" />
      <rect x={-80 * s} y={-300 * s} width={160 * s} height={130 * s} fill={canvas} stroke={WOOD} strokeWidth={4} />
      <path d={`M${-60 * s},${-220 * s} q${40 * s},${-40 * s} ${80 * s},0 t${40 * s},${-20 * s}`} stroke={dk(canvas, 0.4)} strokeWidth={4} fill="none" />
    </g>
    <Fig x={x} y={y} s={s} color={c} turn={1} hr={[110 + Math.sin(ph) * 20, -250 + Math.cos(ph) * 26]} />
  </g>
);
/** The two rooms side by side: the paint shop and the stage door. Returns SVG; (P) the outer box. */
const Rooms: React.FC<{P: {x: number; y: number; w: number; h: number}; FL: number; f: number; painters?: number; parcels?: number[]; slot?: number; leftLit?: number; rightLit?: number; porterUp?: number; slip?: {p: number; n: string} | null; posted?: string[]}> = ({P, FL, f, painters = 4, parcels = [], slot = 0, leftLit = 0, rightLit = 0, porterUp = 0, slip, posted = []}) => {
  const mid = P.x + P.w / 2;
  const lw = P.w / 2;
  const holes = Array.from({length: 10}, (_, i) => [mid + lw * 0.52 + (i % 5) * 54, P.y + 60 + Math.floor(i / 5) * 50]);
  return (
    <g>
      <Panel x={P.x} y={P.y} w={lw - 10} h={P.h}>
        <Backstage x0={P.x} x1={mid} top={P.y} floor={FL} />
        <Tx x={P.x + 30} y={P.y + 44} s={26} a="start" c={C.orange} w={800}>paint shop</Tx>
        {Array.from({length: painters}, (_, i) => <Painter key={i} x={P.x + 70 + i * (lw - 120) / Math.max(1, painters)} y={FL} s={painters > 2 ? 0.5 : 0.6} ph={f * (0.35 + i * 0.07) + i} c={['#7a5a3c', '#5d6f5a', '#6a5a7a', '#7a6a4a'][i % 4]} canvas={['#c9d6c3', '#d6c9c3', '#c3cad6', '#d6d3c3'][i % 4]} />)}
        {leftLit > 0 ? <rect x={P.x} y={P.y} width={lw - 10} height={P.h} fill="none" stroke={C.orange} strokeWidth={8} opacity={leftLit} /> : null}
      </Panel>
      <Panel x={mid + 10} y={P.y} w={lw - 10} h={P.h}>
        <Backstage x0={mid} x1={P.x + P.w} top={P.y} floor={FL} />
        <Tx x={mid + 40} y={P.y + 44} s={26} a="start" c={C.blue} w={800}>stage door</Tx>
        {/* pigeonholes */}
        {holes.map(([hx, hy], i) => <g key={i}><rect x={hx} y={hy} width={50} height={46} fill="#1f1a15" stroke={WOOD} strokeWidth={4} />
          {posted[i] ? <><rect x={hx + 8} y={hy + 12} width={34} height={26} fill={PAPER} /><text x={hx + 25} y={hy + 32} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={20} fill={INK}>{posted[i]}</text></> : null}</g>)}
        {/* desk and porter */}
        <rect x={mid + 120} y={FL - 110} width={260} height={20} fill={WOOD2} stroke={WOODD} strokeWidth={3} /><rect x={mid + 130} y={FL - 90} width={20} height={90} fill={WOODD} /><rect x={mid + 350} y={FL - 90} width={20} height={90} fill={WOODD} />
        <Fig x={mid + 260} y={FL} s={0.55} color="#5a4a6a" turn={-1} sit={1 - porterUp} hl={porterUp > 0.5 ? [-110, -200] : undefined} />
        {parcels.map((p, i) => p > 0 && p < 1 ? <rect key={i} x={lerp(P.x + P.w + 20, mid + 300, smooth(clamp01(p * 2)))} y={FL - 160 - Math.sin(clamp01(p * 2) * Math.PI) * 30} width={50} height={36} rx={4} fill="#b9905a" stroke="#6a4a2a" strokeWidth={3} opacity={1 - clamp01((p - 0.8) * 5)} /> : null)}
        {rightLit > 0 ? <rect x={mid + 10} y={P.y} width={lw - 10} height={P.h} fill="none" stroke={C.blue} strokeWidth={8} opacity={rightLit} /> : null}
      </Panel>
      {/* the letter slot through the wall between */}
      {slot > 0 ? <g opacity={slot}>
        <rect x={mid - 30} y={FL - 190} width={60} height={14} rx={4} fill="#0b0c10" stroke={BRASS} strokeWidth={3} />
        <Tx x={mid - 46} y={FL - 196} s={22} m a="end" c={C.orange} w={800}>tx</Tx><Tx x={mid + 46} y={FL - 196} s={22} m a="start" c={C.blue} w={800}>rx</Tx>
      </g> : null}
      {slip ? <g transform={`translate(${lerp(mid - 160, mid + 140, slip.p)},${FL - 183 - Math.sin(slip.p * Math.PI) * 30})`}><rect x={-20} y={-14} width={40} height={26} fill={PAPER} stroke={INK} strokeWidth={1.5} /><text x={0} y={6} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={20} fill={INK}>{slip.n}</text></g> : null}
    </g>
  );
};
export const S0504: React.FC = () => {
  const S = useS();
  const P = {x: 60, y: 190, w: 1800, h: 540}, FL = 690;
  // parcels arrive now and then (seeded), the porter rises for each
  const arrivals = [40, 150, 210, 330, 420].map(k => k + Math.floor(rnd('pc' + k) * 20));
  const parcels = arrivals.map(a => (S.f - a) / 40);
  const up = Math.max(0, ...arrivals.map(a => { const t = S.f - a - 20; return t < 0 ? 0 : t < 30 ? 1 : Math.max(0, 1 - (t - 30) / 10); }));
  const type = (k: string, t: string, n = 40) => t.slice(0, Math.ceil(t.length * S.lin(k, n)));
  return (<>
    <Svg><g opacity={S.ease('rules', 14)}><Rooms P={P} FL={FL} f={S.f} parcels={parcels} porterUp={up} /></g></Svg>
    {S.on('heavy') ? <div style={{position: 'absolute', left: 100, top: 770, width: 820}}>
      <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.text}}>{type('heavy', 'much computing, separate parts ⇒ threads')}</div>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.orange, marginTop: 10, opacity: S.ease('cpu', 12)}}>CPU-bound</div>
    </div> : null}
    {S.on('wait') ? <div style={{position: 'absolute', left: 1000, top: 770, width: 820}}>
      <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.text}}>{type('wait', 'much waiting, many sources ⇒ async')}</div>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.blue, marginTop: 10, opacity: S.ease('io', 12)}}>I/O-bound</div>
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0505 Both
export const S0505: React.FC = () => {
  const S = useS();
  const P = {x: 60, y: 640, w: 1800, h: 360}, FL = 960;
  const runs = parse(THREADS_R);
  const t0 = S.at('sends', 20);
  const at = runs.map(r => t0 + Math.round(parseFloat(r.time) * 30));
  const k = at.filter(a => S.f >= a).length; // how many printed
  // the slip in flight for the next number
  const nxt = at.findIndex(a => S.f < a && S.f >= a - 16);
  const slip = nxt >= 0 ? {p: clamp01((S.f - (at[nxt] - 16)) / 16), n: runs[nxt].t} : null;
  const posted = runs.slice(0, k).map(r => r.t);
  const L = THREADS_ASYNC.split('\n');
  return (<>
    <RustCard code={THREADS_ASYNC} x={100} y={190} s={20} at="both"
      hl={[{line: 1, at: 'thread', color: C.orange, from: 0, to: 13}, {line: 3, at: 'sends', color: C.orange, from: 8, to: 18}, {line: 7, at: 'async', color: C.blue, from: 0, to: 14}, {line: 8, at: 'async', d: 8, color: C.blue, from: 4, to: 46}, {line: 0, at: 'joins', color: C.gold, from: 19, to: 34}]} />
    <TimeTerm x={1480} y={190} w={380} s={20} at="both" cmdAt={S.at('sends', 0)} lines={runs.map((r, i) => ({...r, at: 'sends', d: 20 + Math.round(parseFloat(r.time) * 30)}))} rows={11} />
    {S.on('thread') ? <div style={{position: 'absolute', left: 800, top: 200, width: 640}}>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.orange, opacity: S.ease('thread', 12)}}>a thread: slow, blocking work</div>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.blue, marginTop: 14, opacity: S.ease('async', 12)}}>an async block: receives, never blocks</div>
      <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, marginTop: 22, opacity: S.ease('video', 12)}}>like encoding a video on its own thread, while the interface hears its progress{S.on('freezing') ? <span style={{opacity: S.ease('freezing', 10)}}>, never freezing</span> : null}</div>
      <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.gold, marginTop: 14, opacity: S.ease('joins', 12)}}>and the channel joins them</div>
    </div> : null}
    <Svg><g opacity={S.ease('both', 14)}>
      <Rooms P={P} FL={FL} f={S.f} painters={1} slot={S.ease('thread', 12)} leftLit={S.ease('thread', 12) * (1 - S.ease('async', 12))} rightLit={S.ease('async', 12) * (1 - S.ease('joins', 12))} slip={slip} posted={posted} porterUp={slip ? 1 : 0} />
      {S.on('joins') ? <rect x={P.x + P.w / 2 - 40} y={FL - 200} width={80} height={34} rx={8} fill="none" stroke={C.gold} strokeWidth={5} opacity={S.ease('joins', 12)} /> : null}
    </g></Svg>
    {void L}
  </>);
};
void [Manager, track, WOOD2, Illus, rgba];
