// Scenes for section 8: Synthesis (S8-1 … S8-4)
import React from 'react';
import {linearGradient} from '@remotion/effects/linear-gradient';
import {C, rgba, useS, In, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {MPlate, Trap, FacePlate, Tag, Tx, Lb, Draw, lerp, clamp01, mix, bump, txt} from '../motifs';

// ---------------------------------------------------------------- S8-1: four freeze-frames, one camera move, one band of colour
export const F39: React.FC = () => {
  const S = useS();
  // the camera: world plates at centre 480 + i·960 (width 760); pans plate to plate, then pulls back
  const pan = S.ease('8.1s', 22) + S.ease('13.1s', 22) + S.ease('18.6s', 22);
  const back = S.ease('23.7s', 40);
  const z = lerp(1, 0.47, back);
  const camX = lerp(480 + pan * 960, 1920, back);
  const cy = lerp(470, 440, back);
  const PW = 760;
  const glow1 = bump(S.lin('6.7s', 24));
  const outline2 = S.ease('11.5s', 16);
  const fan = S.ease('16.6s', 16);
  const lit = (d: number) => 0.3 + 0.7 * S.ease('22.6s', 10, d);
  const plates = [
    {n: '#1', kind: 'mcr' as const, k: [1, 1], cap: 'Model checkers', cap2: 'code → constraints', at: '2.9s', glow: glow1},
    {n: '#2', kind: 'dv' as const, k: [1, 1, outline2], cap: 'Verus', cap2: 'code → obligations', at: '8.1s', glow: 0},
    {n: '#2b', kind: 'dv2' as const, k: [1, 1, 0, fan], cap: 'Creusot', cap2: 'code → functional program → obligations', at: '13.1s', glow: 0},
    {n: '#3', kind: 'pa' as const, k: [lit(0), lit(6), lit(12)], cap: 'Lean', cap2: 'code is already math', at: '18.6s', glow: 0},
  ];
  // the band: its own canvas layer behind the plates, grown in from the left by a plain clip (no opacity on the canvas)
  const BX = 70, BY = 300, BW = 1780, BH = 420;
  const grow = S.ease('25.2s', S.at('26.4s') - S.at('25.2s'));
  const fxOn = S.on('25.2s');
  return (
    <>
      {fxOn ? <div style={{position: 'absolute', left: BX, top: BY, width: Math.max(1, Math.round(BW * grow)), height: BH, overflow: 'hidden'}}>
        <Fx x={0} y={0} w={BW} h={BH} effects={[linearGradient({start: [0, 0.5], end: [1, 0.5], startColor: mix(C.bg, C.mc, 0.3), endColor: mix(C.bg, C.pa, 0.3)})]}>
          <div style={{position: 'absolute', inset: 0, background: '#888888'}} />
        </Fx>
        {/* the cyan middle: a plain SVG stop laid over the two-colour band */}
        <svg width={BW} height={BH} style={{position: 'absolute', left: 0, top: 0}}>
          <defs><linearGradient id="dvmid" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0.2" stopColor={C.dv} stopOpacity={0} />
            <stop offset="0.5" stopColor={C.dv} stopOpacity={0.3} />
            <stop offset="0.8" stopColor={C.dv} stopOpacity={0} />
          </linearGradient></defs>
          <rect x={0} y={0} width={BW} height={BH} fill="url(#dvmid)" />
        </svg>
      </div> : null}
      {plates.map((p, i) => {
        const sx = (480 + i * 960 - camX) * z + 960;
        const w = PW * z, h = w * 0.625;
        if (sx + w / 2 < -40 || sx - w / 2 > 1960) return null;
        return <MPlate key={i} x={sx - w / 2} y={cy - h / 2} w={w} n={p.n} kind={p.kind} k={p.k} glow={p.glow} o={S.lin('0.5s', 12, i * 3)}
          cap={p.cap} capP={S.lin(p.at, 10)} cap2={p.cap2} cap2P={S.lin(p.at, 10, 12)} capS={Math.max(26, Math.round(36 * z))} />;
      })}
      <Illus x={1680} y={200} at="0.5s" />
      <Lb at="26.4s" x={0} y={880} w={1920} center s={36} c={C.text}>one spectrum</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S8-2: the representation table, each cell on its word
type Cell = {t: string; at: string; mono?: boolean};
const ROWS: {label: string; at: string; cells: Cell[]}[] = [
  {label: 'program becomes', at: '3.2s', cells: [{t: 'GOTO → SSA → bits', at: '5.2s'}, {t: 'logical formulas over integers', at: '6.9s'}, {t: 'Expr, a term', at: '9.8s'}]},
  {label: 'annotations become', at: '11.4s', cells: [{t: 'ASSERT / ASSUME', at: '13.3s', mono: true}, {t: 'VCs', at: '14.2s'}, {t: 'types (Props)', at: '16.1s'}]},
  {label: 'how they meet', at: '17.2s', cells: [{t: 'C ∧ ¬P', at: '19.1s', mono: true}, {t: 'per-function VCs', at: '20.6s'}, {t: 'term : type', at: '23.5s', mono: true}]},
  {label: 'loops', at: '24.7s', cells: [{t: 'unrolled k times', at: '25.4s'}, {t: 'cut open with invariants', at: '26.2s'}, {t: 'recursion + induction', at: '28.7s'}]},
  {label: 'engine', at: '29.8s', cells: [{t: 'SAT solver', at: '31.1s'}, {t: 'SMT solver(s)', at: '32.5s'}, {t: 'you + tactics; kernel checks', at: '34.1s'}]},
  {label: 'your job', at: '36.7s', cells: [{t: 'harness, bounds', at: '37.9s'}, {t: 'specs, invariants, hints', at: '39.3s'}, {t: 'the whole proof', at: '41.0s'}]},
  {label: '“yes” means', at: '42.3s', cells: [{t: 'no bug up to the bound', at: '44.7s'}, {t: 'all inputs, if you trust the solver', at: '46.7s'}, {t: 'kernel-checked', at: '49.0s'}]},
  {label: '“no” gives you', at: '50.3s', cells: [{t: 'a concrete trace', at: '51.9s'}, {t: 'an unproved obligation', at: '52.6s'}, {t: 'an open goal', at: '54.2s'}]},
];
const HEADS = [{t: 'CBMC / Kani', c: C.mc}, {t: 'Verus / Creusot', c: C.dv}, {t: 'Lean', c: C.pa}];
export const F40: React.FC = () => {
  const S = useS();
  const TX = 80, TY = 150, TW = 1760, LW = 340, HH = 64, RH = 98;
  const CW = (TW - LW) / 3;
  const TH = HH + RH * ROWS.length;
  const frame = S.ease('0.7s', 24);
  const all = S.ease('54.6s', 10);
  const rowO = (r: number) => {
    if (r === ROWS.length - 1) return 1;
    const next = S.ease(ROWS[r + 1].at, 10);
    return lerp(1, lerp(0.6, 1, all), next);
  };
  return (
    <>
      <Svg>
        <Draw d={`M${TX},${TY} H${TX + TW} V${TY + TH} H${TX} Z`} p={frame} c={C.line} w={3} len={2 * (TW + TH)} />
        {frame >= 1 ? <g>
          <line x1={TX} y1={TY + HH} x2={TX + TW} y2={TY + HH} stroke={C.line} strokeWidth={3} />
          {[0, 1, 2].map(i => <line key={i} x1={TX + LW + i * CW} y1={TY} x2={TX + LW + i * CW} y2={TY + TH} stroke={C.line} strokeWidth={2} />)}
          {ROWS.map((r, i) => i > 0 && S.on(r.at) ? <line key={i} x1={TX} y1={TY + HH + i * RH} x2={TX + TW} y2={TY + HH + i * RH} stroke={rgba(C.line, S.lin(r.at, 8))} strokeWidth={1.5} /> : null)}
        </g> : null}
      </Svg>
      {HEADS.map((h, i) => <Lb key={i} at="2.1s" d={i * 3} x={TX + LW + i * CW} y={TY + 14} w={CW} center s={30} c={h.c} wt={800}>{h.t}</Lb>)}
      {ROWS.map((r, ri) => {
        const y = TY + HH + ri * RH;
        const o = rowO(ri);
        return <div key={ri} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
          <In at={r.at} x={TX + 20} y={y} h={RH} from="left">
            <div style={{height: RH, display: 'flex', alignItems: 'center', ...txt(28, 700, C.text)}}>{r.label}</div>
          </In>
          {r.cells.map((c, ci) => (
            <In key={ci} at={c.at} x={TX + LW + ci * CW + 20} y={y} w={CW - 40} h={RH}>
              <div style={{height: RH, display: 'flex', alignItems: 'center', ...txt(c.mono ? 28 : 27, c.mono ? 700 : 600, C.text, c.mono), whiteSpace: 'normal'}}>{c.t}</div>
            </In>
          ))}
        </div>;
      })}
    </>
  );
};

// ---------------------------------------------------------------- S8-3: the trap scoreboard
export const F41: React.FC = () => {
  const S = useS();
  const PX = (i: number) => 80 + i * 445, PY = 290, PW = 425, PH = 500;
  const heads = ['CBMC', 'Kani', 'Verus / Creusot', 'Lean'];
  const hc = [C.mc, C.mc, C.dv, C.pa];
  const bolt = S.ease('16.9s', 14) * (1 - S.ease('19.4s', 16));
  const shut = S.ease('14.3s', 6);
  const col = S.ease('21.4s', 20);
  return (
    <>
      {heads.map((h, i) => S.on('0.7s', i * 3) ? (
        <div key={i} style={{position: 'absolute', left: PX(i), top: PY, width: PW, height: PH, borderRadius: 16, border: `2.5px solid ${rgba(hc[i], 0.7)}`, background: rgba(hc[i], 0.05), opacity: S.lin('0.7s', 10, i * 3)}}>
          <div style={{position: 'absolute', left: 0, width: PW, top: 18, textAlign: 'center', ...txt(32, 800, hc[i])}}>{h}</div>
        </div>
      ) : null)}
      <Svg>
        {/* the trap, small above the four */}
        {S.on('2.5s') ? <Trap x={960} y={230} s={1.3} o={S.lin('2.5s', 8)} /> : null}
        {/* 1. CBMC: a lit stretch of a dark line; the trap far out in the dark */}
        {S.on('6.7s') ? <g opacity={S.lin('6.7s', 10)}>
          <line x1={PX(0) + 30} y1={560} x2={PX(0) + PW - 30} y2={560} stroke="#2a2f38" strokeWidth={10} strokeLinecap="round" />
          <line x1={PX(0) + 30} y1={560} x2={PX(0) + 30 + 120 * S.ease('6.7s', 14)} y2={560} stroke={C.green} strokeWidth={10} strokeLinecap="round" />
          <Tx x={PX(0) + 90} y={620} s={26} c={C.green} mono>0 … 100</Tx>
        </g> : null}
        {S.on('8.9s') ? <g opacity={S.lin('8.9s', 10)}>
          <Trap x={PX(0) + PW - 70} y={548} s={1.2} />
          <Tx x={PX(0) + PW - 70} y={620} s={26} c={C.red} mono>92,682</Tx>
        </g> : null}
        {/* 2. Kani: u8, the trap shut at 23 */}
        {S.on('14.3s') ? <Trap x={PX(1) + PW / 2} y={600} s={1.6} shut={shut} o={S.lin('14.3s', 6)} /> : null}
        {/* 3. Verus / Creusot: the bolt thrown, then drawn back once the limit is stated */}
        {S.on('16.9s') ? <FacePlate x={PX(2) + 90} y={430} w={PW - 180} h={170} bolt={bolt} o={S.lin('16.9s', 10)} /> : null}
        {/* 4. Lean: the Nat column with no top and no trap; Aeneas brings an outline back */}
        {S.on('21.4s') ? <g opacity={S.lin('21.4s', 10)}>
          <defs><linearGradient id="natfade2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.bg} stopOpacity={1} /><stop offset="1" stopColor={C.bg} stopOpacity={0} /></linearGradient></defs>
          <rect x={PX(3) + 150} y={lerp(720, 430, col)} width={125} height={720 - lerp(720, 430, col)} fill={rgba(C.blue, 0.12)} />
          <line x1={PX(3) + 150} y1={720} x2={PX(3) + 150} y2={lerp(720, 430, col)} stroke={C.steel} strokeWidth={5} />
          <line x1={PX(3) + 275} y1={720} x2={PX(3) + 275} y2={lerp(720, 430, col)} stroke={C.steel} strokeWidth={5} />
          <rect x={PX(3) + 140} y={lerp(720, 430, col)} width={145} height={70} fill="url(#natfade2)" />
          <Tx x={PX(3) + 212} y={700} s={36} c={C.blue} mono>Nat</Tx>
        </g> : null}
        {S.on('26.6s') ? <Trap x={PX(3) + 330} y={712} s={1.1} c={C.amber} outline o={S.lin('26.6s', 10)} /> : null}
      </Svg>
      <Lb at="11.0s" x={PX(1)} y={400} w={PW} center s={56} c={C.text} mono>u8</Lb>
      <Lb at="14.3s" x={PX(1)} y={650} w={PW} center s={34} c={C.red} mono>n = 23</Lb>
      {S.on('14.3s') ? <div style={{position: 'absolute', left: PX(1) + PW - 140, top: PY + PH + 12, opacity: S.lin('14.3s', 10)}}><Tag x={0} y={0} rel /></div> : null}
      <Lb at="19.4s" x={PX(2)} y={650} w={PW} center s={26} c={C.amber} mono>requires n ≤ 92,681</Lb>
      {S.on('19.4s') ? <div style={{position: 'absolute', left: PX(2) + PW - 140, top: PY + PH + 12, opacity: S.lin('19.4s', 10)}}><Tag x={0} y={0} rel /></div> : null}
      <Lb at="21.4s" x={PX(3)} w={PW} center y={366} s={24} c={C.dim} wt={600}>no ceiling, no trap</Lb>
      <Lb at="26.6s" x={PX(3)} y={735} w={PW} center s={26} c={C.amber}>via Aeneas: an obligation</Lb>
      <Lb at="30.2s" x={0} y={850} w={1920} center s={36} c={C.text}>each story is a fact about what the tool represents</Lb>
      <Illus x={1700} y={960} at="0.7s" />
    </>
  );
};

// ---------------------------------------------------------------- S8-4: the safe dial, the blur, and when to reach for which
const polar = (cx: number, cy: number, r: number, deg: number) => [cx + r * Math.cos((deg * Math.PI) / 180), cy - r * Math.sin((deg * Math.PI) / 180)];
const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const [x0, y0] = polar(cx, cy, r, a0), [x1, y1] = polar(cx, cy, r, a1);
  return `M${x0},${y0} A${r},${r} 0 0 ${a0 > a1 ? 1 : 0} ${x1},${y1}`;
};
const CARDS = [
  {a: 'find bugs fast in tricky, bounded code', b: 'model checker', c: C.mc, k1: '27.0s', k2: '30.6s'},
  {a: 'prove a Rust library correct for all inputs', b: 'deductive verifier', c: C.dv, k1: '32.2s', k2: '35.0s'},
  {a: 'deep mathematical properties', b: 'proof assistant', c: C.pa, k1: '36.7s', k2: '38.8s'},
];
export const F42: React.FC = () => {
  const S = useS();
  const sh = S.ease('25.8s', 24);
  const cx = lerp(960, 520, sh), cy = lerp(830, 790, sh), R = lerp(600, 330, sh);
  const face = S.ease('0.6s', 20);
  const autoL = S.ease('2.8s', 12), exprL = S.ease('6.8s', 12), effort = S.ease('11.4s', 20);
  const soft = S.ease('13.3s', 16);
  const marks = [{t: 'CBMC · Kani', a: 145, k: '9.2s'}, {t: 'Verus · Creusot', a: 90, k: '9.2s'}, {t: 'Lean', a: 35, k: '9.2s'}];
  const rust = S.lin('23.1s', S.at('24.8s') - S.at('23.1s'));
  const rustA = lerp(165, 35, rust);
  const [rx, ry] = polar(cx, cy, R + 4, rustA);
  const arrowsO = 1 - 0.6 * sh;
  const arr = (a0: number, a1: number, key: string, r: number, c: string) => {
    if (!S.on(key)) return null;
    const p = S.ease(key, 18);
    const a = lerp(a0, a1, p);
    const [hx, hy] = polar(cx, cy, r, a);
    const dir = a1 > a0 ? 1 : -1;
    const [tx, ty] = polar(cx, cy, r, a - dir * 3);
    const ang = Math.atan2(hy - ty, hx - tx);
    return <g opacity={arrowsO}>
      <path d={arc(cx, cy, r, a0, a)} fill="none" stroke={c} strokeWidth={4} strokeDasharray="10 8" />
      {p > 0.1 ? <polygon points={`${hx + 14 * Math.cos(ang)},${hy + 14 * Math.sin(ang)} ${hx - 10 * Math.cos(ang) + 9 * Math.sin(ang)},${hy - 10 * Math.sin(ang) - 9 * Math.cos(ang)} ${hx - 10 * Math.cos(ang) - 9 * Math.sin(ang)},${hy - 10 * Math.sin(ang) + 9 * Math.cos(ang)}`} fill={c} /> : null}
    </g>;
  };
  const [lx, ly] = polar(cx, cy, R, 180), [ex, ey] = polar(cx, cy, R, 0);
  return (
    <>
      <Svg>
        <defs><filter id="soften" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={3 * soft} /></filter></defs>
        <g opacity={face}>
          {/* the dial's half face and its rim of ticks */}
          <path d={`${arc(cx, cy, R, 180, 0)} Z`} fill="#1d2027" stroke={C.steel} strokeWidth={4} />
          {Array.from({length: 61}, (_, i) => {
            const a = 180 - i * 3;
            const [x0, y0] = polar(cx, cy, R - 4, a), [x1, y1] = polar(cx, cy, R - (i % 5 ? 18 : 34), a);
            return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={rgba(C.steel, 0.7)} strokeWidth={i % 5 ? 2 : 3} />;
          })}
          <circle cx={cx} cy={cy} r={R * 0.12} fill={STEEL} stroke={C.steel} strokeWidth={3} />
        </g>
        {/* the scale's two ends */}
        {autoL > 0 ? <path d={arc(cx, cy, R + 14, 180, 150)} fill="none" stroke={C.green} strokeWidth={10} strokeLinecap="round" opacity={autoL} /> : null}
        {exprL > 0 ? <path d={arc(cx, cy, R + 14, 30, 0)} fill="none" stroke={C.amber} strokeWidth={10} strokeLinecap="round" opacity={exprL} /> : null}
        {/* the push-button */}
        {S.on('3.9s') ? <g opacity={S.lin('3.9s', 8) * (1 - sh)}>
          <rect x={lx - 30} y={ly + 70} width={60} height={22} rx={6} fill={STEEL} stroke={C.steel} strokeWidth={2} />
          <circle cx={lx} cy={ly + 66} r={20} fill={C.green} stroke={C.steel} strokeWidth={2} />
        </g> : null}
        {/* your effort: an inner scale rising from left to right */}
        {effort > 0 ? <g opacity={1 - sh}>
          {Array.from({length: 30}, (_, i) => {
            if (i / 30 > effort) return null;
            const a = 175 - i * 5.6;
            const [x0, y0] = polar(cx, cy, R * 0.62, a), [x1, y1] = polar(cx, cy, R * 0.62 + 4 + i * 1.6, a);
            return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={C.violet} strokeWidth={6} strokeLinecap="round" />;
          })}
        </g> : null}
        {/* the tools' marks on the rim */}
        {marks.map((m, i) => {
          if (!S.on(m.k, i * 3)) return null;
          const [x, y] = polar(cx, cy, R + 14, m.a);
          return <circle key={i} cx={x} cy={y} r={15} fill={[C.mc, C.dv, C.pa][i]} opacity={S.lin(m.k, 8, i * 3)} filter={soft > 0 ? 'url(#soften)' : undefined} />;
        })}
        {/* one arrow per claim */}
        {arr(142, 105, '15.3s', R + 52, C.mc)}
        {arr(90, 50, '17.5s', R + 52, C.dv)}
        {arr(35, 160, '22.1s', R * 0.8, C.pa)}
        {S.on('23.1s') && rust < 1 ? <g opacity={S.lin('23.1s', 6) * (1 - clamp01((rust - 0.9) * 10))}>
          <rect x={rx - 40} y={ry - 22} width={80} height={44} rx={10} fill={rgba(C.mc, 0.25)} stroke={C.mc} strokeWidth={3} />
          <Tx x={rx} y={ry + 9} s={26} c={C.text}>Rust</Tx>
        </g> : null}
      </Svg>
      {/* labels: fixed sizes while the dial shrinks */}
      {S.on('2.8s') ? <div style={{position: 'absolute', left: lx - 150, width: 300, top: ly + 24 + (sh > 0 ? 0 : 76), textAlign: 'center', opacity: autoL, ...txt(30, 700, C.green)}}>automation</div> : null}
      {S.on('6.8s') ? <div style={{position: 'absolute', left: ex - 170, width: 340, top: ey + 24, textAlign: 'center', opacity: exprL}}>
        <div style={{...txt(30, 700, C.amber)}}>expressiveness</div>
        {S.on('9.2s') ? <div style={{...txt(26, 600, C.amber), opacity: S.lin('9.2s', 8), marginTop: 4}}>and guarantee strength</div> : null}
      </div> : null}
      {marks.map((m, i) => {
        if (!S.on(m.k, i * 3)) return null;
        const [x, y] = polar(cx, cy, i === 1 ? R + 60 : R + 14, m.a);
        const pos: React.CSSProperties = i === 0 ? {left: x - 348, width: 320, top: y - 18, textAlign: 'right'} : i === 2 ? {left: x + 28, width: 320, top: y - 18, textAlign: 'left'} : {left: x - 160, width: 320, top: y - 34, textAlign: 'center'};
        return <div key={i} style={{position: 'absolute', ...pos, opacity: S.lin(m.k, 8, i * 3), ...txt(28, 700, [C.mc, C.dv, C.pa][i])}}>{m.t}</div>;
      })}
      {effort > 0 && sh < 1 ? <div style={{position: 'absolute', left: cx + R * 0.1, top: cy - R * 0.5, opacity: effort * (1 - sh), ...txt(28, 700, C.violet)}}>your effort →</div> : null}
      {/* when to reach for which */}
      {CARDS.map((c, i) => S.on(c.k1) ? (
        <div key={i} style={{position: 'absolute', left: 1050, top: 250 + i * 225, width: 800, height: 190, boxSizing: 'border-box', borderRadius: 16, border: `2.5px solid ${c.c}`, background: rgba(c.c, 0.07), padding: '24px 30px', opacity: S.lin(c.k1, 10), transform: `translateX(${(1 - S.ease(c.k1, 12)) * 40}px)`}}>
          <div style={{...txt(32, 600, C.text), whiteSpace: 'normal'}}>{c.a}</div>
          {S.on(c.k2) ? <div style={{...txt(38, 800, c.c), marginTop: 16, opacity: S.lin(c.k2, 8)}}>→ {c.b}</div> : null}
        </div>
      ) : null)}
      <Illus x={sh > 0.5 ? 60 : 1660} y={sh > 0.5 ? 960 : 960} at="0.6s" />
    </>
  );
};
const STEEL = '#4a5059';
