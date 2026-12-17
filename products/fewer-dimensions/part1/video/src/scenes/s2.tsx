// Scenes for section 2: Choosing a subset
import React from 'react';
import {C, FONT, MONO, H, Svg, Ring, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {D, SP, SPN, INPUTS, Lbl, Txt, Note, SChip, Ck, Xx, lerp, clamp01, smooth} from '../motifs';

const SUB = '₁₂₃₄';
const xi = (i: number) => `x${SUB[i]}`;

// ---------------------------------------------------------------- S2-1 Forward selection
const BOX = {x: 140, y: 300, w: 520, h: 250};
const slotX = (k: number) => BOX.x + 76 + k * 122;
const SLOTY = BOX.y + 170;
const homeX = (i: number) => 830 + i * 124;
const HOMEY = 340;
const ERR = [[0.24, 0.42, 0.08, 0.06], [0.13, 0.08, 0.04, -1], [0.06, 0.06, -1, -1]]; // for example: rounds 1-3 (−1: not a candidate)
const BASE = [600, 730, 860];
const ES = 250; // px per unit of error
/** Animation S2-1: candidate chips visit the chosen set and leave an error bar each; the shortest joins; a third round
    finds no gain and stops; then training/validation data and their error curves; then backward selection. */
export const F05: React.FC = () => {
  const S = useS();
  const f = S.f;
  const t1 = S.at('6.08s'), tKeep = S.at('11.92s'), t2 = S.at('14.32s'), t3 = S.at('16.64s');
  const tEmpty = S.at('s2'), tAll = S.at('38.64s'), tRem = S.at('39.68s');
  const vis = (start: number, go: number, stay: number, back: number) => {
    if (f < start) return 0;
    if (f < start + go) return smooth((f - start) / go);
    if (f < start + go + stay) return 1;
    return 1 - smooth((f - start - go - stay) / back);
  };
  const ez = (start: number, dur = 12) => smooth((f - start) / dur);
  const chip = (i: number) => {
    let p = 0, slot = 0, out = 0;
    // round 1: every chip visits slot 0
    if (f >= t1 + i * 37 && f < t1 + i * 37 + 40) { p = vis(t1 + i * 37, 10, 17, 10); slot = 0; }
    // round 2: x1, x2, x3 visit slot 1 (x4 is in slot 0)
    const r2 = [0, 1, 2].indexOf(i);
    if (r2 >= 0 && f >= t2 + r2 * 20 && f < t2 + r2 * 20 + 21) { p = vis(t2 + r2 * 20, 6, 8, 6); slot = 1; }
    const r3 = [0, 1].indexOf(i);
    if (r3 >= 0 && f >= t3 + r3 * 18 && f < t3 + r3 * 18 + 19) { p = vis(t3 + r3 * 18, 6, 6, 6); slot = 2; }
    if (i === 3 && f >= tKeep) { p = ez(tKeep); slot = 0; }
    if (i === 2 && f >= t2 + 62) { p = ez(t2 + 62); slot = 1; }
    if (f >= tEmpty && (i === 3 || i === 2)) { p = 1 - ez(tEmpty, 14); slot = i === 3 ? 0 : 1; }
    if (f >= tAll) { p = ez(tAll + i * 3, 12); slot = i; }
    if (i === 0 && f >= tRem) { p = 1 - ez(tRem, 16); slot = 0; out = ez(tRem, 16); }
    return {x: lerp(homeX(i), slotX(slot), p), y: lerp(HOMEY, SLOTY, p), out};
  };
  const barP = (r: number, i: number) => {
    const t = r === 0 ? t1 + i * 37 + 27 : r === 1 ? t2 + [0, 1, 2].indexOf(i) * 20 + 14 : t3 + [0, 1].indexOf(i) * 18 + 12;
    return ez(t, 8);
  };
  const fset = f >= t2 + 62 && f < tEmpty ? 'F = {x₄, x₃}' : f >= tKeep && f < tEmpty ? 'F = {x₄}' : f >= tAll ? (f >= tRem ? 'F = {x₂, x₃, x₄}' : 'F = {x₁, x₂, x₃, x₄}') : 'F = ∅';
  const rowsO = 1 - 0.6 * S.lin('s2', 12);
  const keptY = BASE[2] - 0.04 * ES;
  // the error plot (illustration)
  const PL = {x: 1360, y: 330, w: 420, h: 300};
  const tr = (k: number) => 0.9 * Math.exp(-k / 2.2) + 0.05;
  const va = (k: number) => 0.7 * Math.exp(-k / 2.0) + 0.18 + 0.012 * k * k;
  const curve = (g: (k: number) => number, p: number) => Array.from({length: 41}, (_, j) => j / 40 * 8 * p).map((k, j) => `${j ? 'L' : 'M'}${PL.x + (k / 8) * PL.w},${PL.y + PL.h - g(k) * PL.h}`).join('');
  return (
    <>
      <H color={C.blue}>Forward selection</H>
      <Svg>
        {S.on('3.92s') ? <g opacity={S.lin('3.92s', 12)}>
          <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} rx={22} fill={rgba(C.slate, 0.08)} stroke={C.slate} strokeWidth={3} />
          {[0, 1, 2, 3].map(k => <rect key={k} x={slotX(k) - 52} y={SLOTY - 30} width={104} height={60} rx={30} fill="none" stroke={rgba(C.slate, 0.3)} strokeWidth={2} strokeDasharray="6 6" />)}
        </g> : null}
        {/* error rows */}
        {S.on('6.08s') ? <g opacity={rowsO}>
          {[0, 1, 2].map(r => S.on(r === 0 ? '6.08s' : r === 1 ? '14.32s' : '16.64s') ? <g key={r}>
            <line x1={homeX(0) - 60} y1={BASE[r]} x2={homeX(3) + 60} y2={BASE[r]} stroke={C.dim} strokeWidth={2.5} />
            {ERR[r].map((e, i) => {
              if (e < 0) return null;
              const p = barP(r, i);
              if (p <= 0) return null;
              const lit = (r === 0 && i === 3 && S.on('11.92s')) || (r === 1 && i === 2 && f >= t2 + 62);
              return <rect key={i} x={homeX(i) - 22} y={BASE[r] - e * ES * p} width={44} height={e * ES * p} rx={4} fill={lit ? C.gold : rgba(C.slate, 0.7)} />;
            })}
          </g> : null)}
          {S.on('16.64s') ? <line x1={homeX(0) - 60} y1={keptY} x2={homeX(3) + 60} y2={keptY} stroke={C.gold} strokeWidth={2} strokeDasharray="6 6" opacity={S.lin('16.64s', 10, 30)} /> : null}
          {S.on('16.64s', 40) ? <line x1={homeX(2) + 10} y1={BASE[2] - 70} x2={homeX(2) + 10} y2={BASE[2] + 8} stroke={C.slate} strokeWidth={5} opacity={S.lin('16.64s', 8, 40)} /> : null}
          {S.on('21.44s') ? <rect x={homeX(0) - 60} y={keptY - 14} width={homeX(3) - homeX(0) + 120} height={14} fill={rgba(C.teal, 0.25)} opacity={S.lin('21.44s', 10)} /> : null}
        </g> : null}
        {/* the error plot */}
        {S.on('27.6s') ? <g opacity={S.lin('27.6s', 10)}>
          <line x1={PL.x} y1={PL.y + PL.h} x2={PL.x + PL.w + 10} y2={PL.y + PL.h} stroke={C.dim} strokeWidth={3} />
          <line x1={PL.x} y1={PL.y + PL.h} x2={PL.x} y2={PL.y - 10} stroke={C.dim} strokeWidth={3} />
          <path d={curve(tr, S.ease('27.6s', 40))} fill="none" stroke={C.blue} strokeWidth={4} />
          {S.on('31.28s') ? <path d={curve(va, S.ease('31.28s', 40))} fill="none" stroke={C.gold} strokeWidth={4} /> : null}
        </g> : null}
        {/* the split bar */}
        {S.on('s1') ? <g opacity={S.lin('s1', 12)}>
          <rect x={BOX.x} y={930} width={700} height={50} rx={8} fill={rgba(C.blue, 0.25)} stroke={C.blue} strokeWidth={2} />
          <rect x={BOX.x + 710} y={930} width={300} height={50} rx={8} fill={rgba(C.gold, 0.25)} stroke={C.gold} strokeWidth={2} />
        </g> : null}
        {[0, 1, 2, 3].map(i => {
          if (!S.on('3.92s', i * 3)) return null;
          const c = chip(i);
          const p = S.sp('3.92s', i * 3);
          const home = c.y === HOMEY && f >= tEmpty;
          return <SChip key={i} x={c.x} y={c.y} w={104} h={60} s={32} c={i === 0 && c.out > 0 ? C.slate : C.blue} fill={0.22} o={Math.min(1, p * 1.5) * (1 - 0.5 * c.out) * (home && i === 0 && f >= tRem ? 0.5 : 1)} t={xi(i)} />;
        })}
      </Svg>
      <Lbl at="3.92s" x={BOX.x + 30} y={BOX.y + 24} s={32} w={700} c={C.text}>chosen: <span style={{fontFamily: MONO, color: C.gold}}>{fset}</span></Lbl>
      <Lbl at="3.92s" x={homeX(0) - 60} y={HOMEY - 80} s={26} c={C.dim}>unused inputs</Lbl>
      <Illus x={homeX(3) - 60} y={HOMEY - 82} t="for example" at="3.92s" />
      <Lbl at="6.08s" out="24s" x={homeX(0) - 60} y={BASE[0] - 150} s={28} c={C.dim}>error</Lbl>
      <Lbl at="24s" x={homeX(0) - 60} y={BASE[0] - 150} s={28} c={C.gold}>validation error</Lbl>
      {['round 1', 'round 2', 'round 3'].map((t, r) => <Lbl key={t} at={r === 0 ? '6.08s' : r === 1 ? '14.32s' : '16.64s'} x={homeX(0) - 76} y={BASE[r] - 20} anchor="r" width={160} s={26} c={C.dim} o={rowsO}>{t}</Lbl>)}
      <Lbl at="16.64s" d={40} x={homeX(2) + 26} y={BASE[2] - 104} s={28} c={C.slate} o={rowsO}>stop</Lbl>
      <Lbl at="21.44s" x={homeX(3) + 76} y={keptY - 40} s={26} c={C.teal} width={260} o={rowsO}>too small a gain to count</Lbl>
      <Lbl at="s1" x={BOX.x + 350} y={940} anchor="c" width={700} s={28} c={C.text}>training data</Lbl>
      <Lbl at="s1" x={BOX.x + 860} y={940} anchor="c" width={300} s={28} c={C.text}>validation data</Lbl>
      <Lbl at="27.6s" x={PL.x + 10} y={PL.y - 50} s={26} c={C.dim}>error</Lbl>
      <Lbl at="27.6s" x={PL.x + PL.w} y={PL.y + PL.h + 12} anchor="r" width={400} s={26} c={C.dim}>number of inputs</Lbl>
      <Lbl at="27.6s" d={30} x={PL.x + PL.w - 10} y={PL.y + PL.h - 70} anchor="r" width={300} s={28} c={C.blue}>training</Lbl>
      <Lbl at="31.28s" d={30} x={PL.x + PL.w - 10} y={PL.y + 70} anchor="r" width={300} s={28} c={C.gold}>validation</Lbl>
      <Illus x={PL.x + 150} y={PL.y - 50} at="27.6s" />
      <Lbl at="39.68s" x={BOX.x} y={BOX.y + BOX.h + 20} s={34} w={800} c={C.blue}>backward selection</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S2-2 Iris, one input at a time
const TR: number[][] = D.irisTr;
const MEANS: number[][] = D.irisMeans;
const RANGE = [[4, 8], [2, 4.5], [1, 7], [0, 2.6]];
const ST = {x0: 440, x1: 1320, y0: 345, pitch: 140};
const stX = (j: number, v: number) => ST.x0 + ((v - RANGE[j][0]) / (RANGE[j][1] - RANGE[j][0])) * (ST.x1 - ST.x0);
const jit = (k: number) => ((k * 7919) % 13) / 13 - 0.5;
/** Zones of the nearest-mean classifier along one input: [from, to, species]. */
const zones = (j: number) => {
  const m = MEANS.map((r, s) => [r[j], s]).sort((a, b) => a[0] - b[0]);
  const cuts = [(m[0][0] + m[1][0]) / 2, (m[1][0] + m[2][0]) / 2];
  return {cuts, z: [[RANGE[j][0], cuts[0], m[0][1]], [cuts[0], cuts[1], m[1][1]], [cuts[1], RANGE[j][1], m[2][1]]]};
};
const ACC: number[] = D.acc1;
const ACCK = ['21.6s', '23.28s', '24.88s', '26.56s'];
/** Animation S2-2: four strips, one per input, the 60 training flowers as dots; species averages and midpoint cut lines;
    an accuracy bar for each strip; petal width lifts out first. */
export const F06: React.FC = () => {
  const S = useS();
  const focus = (j: number) => {
    let o = 1;
    if (S.on('29.84s') && !S.on('32.08s')) o = j === 1 ? 1 : 0.4;
    if (S.on('32.08s') && !S.on('s2')) o = j >= 2 ? 1 : 0.4;
    if (S.on('s2')) o = j === 3 ? 1 : 0.45;
    return o;
  };
  const lift = S.ease('36.56s', 16);
  return (
    <>
      <H color={C.blue}>Iris, one input at a time</H>
      <Lbl at="2.24s" x={100} y={226} s={30} w={600} c={C.dim}>150 flowers · 3 species · 4 measurements</Lbl>
      <Svg>
        {[0, 1, 2, 3].map(j => {
          if (!S.on('0.88s', j * 3)) return null;
          const y = ST.y0 + j * ST.pitch - (j === 3 ? lift * 10 : 0);
          const Z = zones(j);
          const o = focus(j) * S.lin('0.88s', 10, j * 3);
          const cut = S.ease('16.56s', 14);
          return <g key={j} opacity={o}>
            {cut > 0 ? Z.z.map(([a, b, s], k) => <rect key={k} x={stX(j, a)} y={y - 34} width={stX(j, b) - stX(j, a)} height={68} fill={rgba(SP[s], 0.12 * cut)} />) : null}
            <line x1={ST.x0} y1={y} x2={ST.x1} y2={y} stroke={C.line} strokeWidth={3} />
            {[RANGE[j][0], RANGE[j][1]].map(v => <text key={v} x={stX(j, v)} y={y + 62} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>{v}</text>)}
            {S.on('6.64s') ? TR.map((r, k) => <circle key={k} cx={stX(j, r[j])} cy={y - 10 + (r[4] - 1) * 9 + jit(k) * 8} r={6} fill={SP[r[4]]} opacity={0.8 * S.lin('6.64s', 6, (k % 20) * 0.6)} />) : null}
            {S.on('14.88s') ? MEANS.map((m, s) => <polygon key={s} points={`${stX(j, m[j])},${y + 22} ${stX(j, m[j]) - 11},${y + 42} ${stX(j, m[j]) + 11},${y + 42}`} fill={SP[s]} stroke={C.bg} strokeWidth={1.5} opacity={S.lin('14.88s', 8, s * 3)} />) : null}
            {cut > 0 ? Z.cuts.map((c, k) => <line key={k} x1={stX(j, c)} y1={y - 40} x2={stX(j, c)} y2={y + 4 + 40 * cut - 4} stroke={C.text} strokeWidth={2.5} strokeDasharray="5 5" opacity={cut} />) : null}
            {S.on(ACCK[j]) ? <rect x={1400} y={y - 14} width={ACC[j] * 280 * S.ease(ACCK[j], 14)} height={28} rx={6} fill={j === 3 && S.on('36.56s') ? C.gold : rgba(C.teal, 0.8)} /> : null}
            {j === 3 && lift > 0 ? <rect x={90} y={y - 54} width={1740} height={108} rx={16} fill="none" stroke={C.gold} strokeWidth={3} opacity={lift} /> : null}
          </g>;
        })}
      </Svg>
      {[0, 1, 2, 3].map(j => {
        const y = ST.y0 + j * ST.pitch - (j === 3 ? S.ease('36.56s', 16) * 10 : 0);
        return <React.Fragment key={j}>
          <Lbl at="0.88s" d={j * 3} x={110} y={y - 30} s={30} w={700} c={C.text} o={focus(j)}>{INPUTS[j]}</Lbl>
          <Lbl at="0.88s" d={j * 3} x={110} y={y + 6} s={24} w={500} c={C.dim} o={focus(j)}>cm</Lbl>
          <Lbl at={ACCK[j]} d={6} x={1700} y={y - 21} s={32} mono w={700} c={C.text} o={focus(j)}>{ACC[j].toFixed(2)}{j === 3 && S.on('36.56s') ? <Ck s={30} /> : null}</Lbl>
        </React.Fragment>;
      })}
      <Lbl at="s1" x={1400} y={236} s={26} w={600} c={C.teal} width={420} lh={1.15}>accuracy on the 90 validation flowers</Lbl>
      <Lbl at="6.64s" x={110} y={900} s={28} w={600} c={C.text}>20 per species train</Lbl>
      <Lbl at="9.76s" x={420} y={900} s={28} w={600} c={C.dim}>· 30 per species validate</Lbl>
      <Lbl at="2.24s" x={110} y={948} s={28} w={700} c={C.text}>
        {SPN.map((n, s) => <span key={n} style={{marginRight: 34, color: SP[s]}}>● <span style={{color: C.text}}>{n}</span></span>)}
      </Lbl>
      <Lbl at="14.88s" x={1000} y={900} s={26} w={600} c={C.dim}>▲ species average (training flowers)</Lbl>
      <Lbl at="36.56s" x={1400} y={ST.y0 + 3 * ST.pitch + 46} s={30} w={800} c={C.gold}>goes in first</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S2-3 A second input, then stop
const PP = {x0: 300, y0: 870, w: 700, h: 540};
const ppx = (pl: number) => PP.x0 + ((pl - 1) / 6.2) * PP.w;
const ppy = (pw: number) => PP.y0 - (pw / 2.7) * PP.h;
const A2: number[] = D.acc2, A3: number[] = D.acc3;
const RT = {x: 1110, n: 1640};
/** Animation S2-3: the petal-width strip stands upright; a rounds table fills; the strip opens sideways into the
    petal-length × petal-width plane; round three finds nothing better; all four inputs do worse than two. */
export const F07: React.FC = () => {
  const S = useS();
  const open = S.ease('14.08s', 36);
  const ax = S.ease('14.08s', 18);
  const row = (k: string, y: number, t: string, v: string, mark?: React.ReactNode, o = 1, c: string = C.text) => (
    <React.Fragment key={t + y}>
      <Lbl at={k} x={RT.x} y={y} s={30} w={600} c={c} o={o}>{t}</Lbl>
      <Lbl at={k} x={RT.n} y={y} s={30} mono w={700} c={c} o={o}>{v}{mark}</Lbl>
    </React.Fragment>
  );
  const worse = S.lin('26.52s', 10);
  const bar = (y: number, a: number, k: string, c: string) => <rect x={RT.x + 160} y={y} width={((a - 0.8) / 0.2) * 420 * S.ease(k, 16)} height={34} rx={6} fill={c} />;
  return (
    <>
      <H color={C.blue}>A second input, then stop</H>
      <Svg>
        <line x1={PP.x0} y1={PP.y0} x2={PP.x0} y2={PP.y0 - PP.h - 10} stroke={C.dim} strokeWidth={3} />
        {[0, 1, 2].map(v => <g key={v}><line x1={PP.x0 - 8} y1={ppy(v)} x2={PP.x0} y2={ppy(v)} stroke={C.dim} strokeWidth={2} /><text x={PP.x0 - 16} y={ppy(v) + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={22}>{v}</text></g>)}
        {ax > 0 ? <>
          <line x1={PP.x0} y1={PP.y0} x2={PP.x0 + (PP.w + 20) * ax} y2={PP.y0} stroke={C.dim} strokeWidth={3} />
          {[1, 3, 5, 7].map(v => <g key={v} opacity={ax}><line x1={ppx(v)} y1={PP.y0} x2={ppx(v)} y2={PP.y0 + 8} stroke={C.dim} strokeWidth={2} /><text x={ppx(v)} y={PP.y0 + 34} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>{v}</text></g>)}
        </> : null}
        {TR.map((r, k) => {
          const x0 = PP.x0 + 22 + (r[4] - 1) * 10 + jit(k) * 8;
          return <circle key={k} cx={lerp(x0, ppx(r[2]), open)} cy={ppy(r[3])} r={7} fill={SP[r[4]]} opacity={0.82} stroke={C.bg} strokeWidth={1} />;
        })}
        {/* round-2 winner bracket */}
        {S.on('28.08s') ? <path d={`M${RT.x - 20},${392} h-12 V${432} h12`} fill="none" stroke={C.gold} strokeWidth={3} opacity={S.lin('28.08s', 10)} /> : null}
        {S.on('35.84s') ? <g>
          {bar(816, A2[2], '35.84s', C.gold)}
          {bar(866, D.acc4, '35.84s', C.slate)}
          <line x1={RT.x + 160} y1={808} x2={RT.x + 160} y2={908} stroke={C.dim} strokeWidth={2} />
        </g> : null}
      </Svg>
      <Txt x={PP.x0 + 14} y={PP.y0 - PP.h - 44} s={28} c={C.dim}>petal width</Txt>
      <Lbl at="14.08s" d={10} x={PP.x0 + PP.w + 30} y={PP.y0 - 50} anchor="r" width={300} s={28} c={C.dim}>petal length</Lbl>
      <Lbl at="19.28s" x={ppx(1.5) + 30} y={ppy(0.25) - 70} s={28} c={SP[0]}>setosa</Lbl>
      <Lbl at="19.28s" d={4} x={ppx(4.6) + 30} y={ppy(1.0)} s={28} c={SP[1]}>versicolor</Lbl>
      <Lbl at="19.28s" d={8} x={ppx(5.5) - 40} y={ppy(2.4) - 80} s={28} c={SP[2]}>virginica</Lbl>
      <Lbl at="0s" x={RT.x} y={230} s={30} w={800} c={C.gold}>round 2: petal width + …</Lbl>
      {row('5.36s', 290, '+ sepal length', A2[0].toFixed(2))}
      {row('8.4s', 340, '+ sepal width', A2[1].toFixed(2))}
      <Lbl at="11.44s" x={RT.x} y={390} s={30} w={700} c={C.text}>+ petal length</Lbl>
      <Lbl at="12.12s" x={RT.n} y={390} s={30} mono w={700} c={C.text}>{A2[2].toFixed(2)}<Ck s={30} /></Lbl>
      <Lbl at="s1" x={RT.x} y={470} s={30} w={800} c={C.gold}>round 3</Lbl>
      {row('22.96s', 520, '+ sepal length', A3[0].toFixed(2), worse > 0 ? <Xx s={30} o={worse} /> : null, 1 - 0.45 * worse)}
      {row('22.96s', 570, '+ sepal width', A3[1].toFixed(2), worse > 0 ? <Xx s={30} o={worse} /> : null, 1 - 0.45 * worse)}
      <Lbl at="28.08s" x={RT.x} y={630} s={32} w={800} c={C.gold}>stop: two inputs</Lbl>
      {row('32.16s', 710, 'all four inputs', D.acc4.toFixed(2))}
      <Lbl at="35.84s" x={RT.x} y={814} s={28} w={600} c={C.text}>2 inputs</Lbl>
      <Lbl at="35.84s" x={RT.x} y={864} s={28} w={600} c={C.text}>4 inputs</Lbl>
      <Lbl at="35.84s" d={14} x={RT.x + 160 + ((A2[2] - 0.8) / 0.2) * 420 + 14} y={814} s={28} mono w={700} c={C.gold}>0.96</Lbl>
      <Lbl at="35.84s" d={14} x={RT.x + 160 + ((D.acc4 - 0.8) / 0.2) * 420 + 14} y={864} s={28} mono w={700} c={C.slate}>0.94</Lbl>
      <Lbl at="35.84s" x={RT.x + 160} y={914} anchor="c" width={100} s={22} mono w={500} c={C.dim}>0.80</Lbl>
      <Lbl at="35.84s" x={RT.x + 580} y={914} anchor="c" width={100} s={22} mono w={500} c={C.dim}>1.00</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S2-4 Cheap, greedy, and fickle
const PNL = [100, 680, 1260], PW = 560, PY = 250, PH = 740;
/** Animation S2-4: three panels lit in turn: a triangle of trainings beside a grid of all 16 subsets; two chips
    useless alone and strong together, passed by; split bars whose winners change. */
export const F08: React.FC = () => {
  const S = useS();
  const lit = (k: number) => {
    const act = S.on('s2') ? 2 : S.on('s1') ? 1 : S.on('2.64s') ? 0 : -1;
    return act === -1 ? 0.7 : act === k ? 1 : 0.35;
  };
  const tri = [4, 3, 2, 1];
  const rowK = ['7.76s', '9.44s', '9.44s', '9.44s'];
  const rowD = [0, 0, 14, 28];
  const together = S.ease('23.36s', 18);
  const splits = D.splits as {train: number[]; acc1: number[]}[];
  const first = Array.from({length: 150}, (_, k) => (k % 50) < 20 ? 1 : 0);
  const Ticks: React.FC<{y: number; m: number[]; k: string}> = ({y, m, k}) => {
    const p = S.ease(k, 20);
    return <g>{m.map((t, i) => <rect key={i} x={1290 + i * 3.3} y={y} width={2.4} height={44} fill={t ? C.blue : rgba(C.slate, 0.4)} opacity={clamp01(p * 150 / 40 - i / 40)} />)}</g>;
  };
  return (
    <>
      <H color={C.blue}>Cheap, greedy, and fickle</H>
      <Svg>
        {PNL.map((x, k) => <rect key={k} x={x} y={PY} width={PW} height={PH} rx={22} fill={rgba(C.slate, 0.06 * lit(k))} stroke={rgba([C.gold, C.red, C.violet][k], 0.3 + 0.5 * lit(k))} strokeWidth={2.5} opacity={S.lin('0s', 10)} />)}
        {/* cheap-ish: a triangle of trainings */}
        <g opacity={lit(0)}>
          {tri.map((n, r) => S.on(rowK[r], rowD[r]) ? Array.from({length: n}, (_, c) => <circle key={r + '-' + c} cx={160 + c * 48} cy={400 + r * 48} r={15} fill={r === 3 ? rgba(C.gold, 0.35) : C.gold} opacity={S.lin(rowK[r], 6, rowD[r] + c * 2)} />) : null)}
          {S.on('11.92s') ? <rect x={136} y={376} width={4 * 48} height={4 * 48} fill="none" stroke={C.teal} strokeWidth={3} strokeDasharray="8 7" opacity={S.lin('11.92s', 10)} /> : null}
          {S.on('14.16s') ? Array.from({length: 16}, (_, s) => {
            const gx = 400 + (s % 4) * 56, gy = 380 + Math.floor(s / 4) * 56;
            return <g key={s} opacity={S.lin('14.16s', 5, s * 1.2)}>
              <rect x={gx} y={gy} width={46} height={46} rx={6} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={1.5} />
              {[0, 1, 2, 3].map(b => <rect key={b} x={gx + 6 + (b % 2) * 18} y={gy + 6 + Math.floor(b / 2) * 18} width={15} height={15} rx={2} fill={(s >> b) & 1 ? C.violet : rgba(C.slate, 0.25)} />)}
            </g>;
          }) : null}
        </g>
        {/* greedy */}
        <g opacity={lit(1)}>
          {S.on('s1') ? [0, 1].map(i => {
            const x = lerp(i ? 1080 : 840, i ? 1015 : 905, together);
            return <g key={i} opacity={S.lin('s1', 10, i * 4)}>
              <SChip x={x} y={400} w={120} h={62} s={32} c={C.blue} t={xi(i)} />
              <rect x={x - 40} y={446} width={80} height={16} rx={4} fill={rgba(C.slate, 0.5)} />
              <rect x={x - 40} y={446} width={8} height={16} rx={3} fill={C.slate} />
            </g>;
          }) : null}
          {together > 0 ? <rect x={900} y={484} width={230 * together} height={18} rx={5} fill={C.green} /> : null}
          {S.on('24.4s') ? <path d="M720,370 C840,300 1080,300 1210,380" fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="9 8" opacity={S.lin('24.4s', 10)} /> : null}
          {S.on('24.4s') ? <polygon points="0,0 -16,-8 -16,8" fill={C.slate} transform="translate(1212,382) rotate(38)" opacity={S.lin('24.4s', 10)} /> : null}
          <rect x={790} y={700} width={340} height={96} rx={16} fill="none" stroke={rgba(C.slate, 0.6)} strokeWidth={2.5} opacity={S.lin('26.32s', 10)} />
          {S.on('26.32s') ? [0, 1].map(i => {
            const p = S.ease('26.32s', 20);
            const back = i === 1 ? S.ease('28.44s', 18) : 0;
            return <SChip key={i} x={lerp(700, 900 + i * 120, p) + back * 140} y={748 + back * 0} w={110} h={58} s={30} c={i ? C.violet : C.teal} o={p * (1 - 0.5 * back)} t={i ? 'x₄' : 'x₃'} />;
          }) : null}
          {S.on('31.2s') ? Array.from({length: Math.round(18 * S.ease('31.2s', 30))}, (_, k) => <line key={k} x1={720 + k * 22 + (k % 5 === 4 ? -40 : 0)} y1={k % 5 === 4 ? 920 : 900} x2={720 + k * 22 + (k % 5 === 4 ? 40 : 0)} y2={k % 5 === 4 ? 870 : 940} stroke={C.red} strokeWidth={3.5} />) : null}
        </g>
        {/* fickle: three splits */}
        <g opacity={lit(2)}>
          {S.on('39.28s') ? <Ticks y={420} m={first} k="39.28s" /> : null}
          {S.on('40.6s') ? <Ticks y={560} m={splits[0].train} k="40.6s" /> : null}
          {S.on('40.6s', 10) ? <Ticks y={700} m={splits[1].train} k="40.6s" /> : null}
        </g>
      </Svg>
      {/* panel titles */}
      {['cheap-ish', 'greedy', 'fickle'].map((t, k) => <Txt key={t} x={PNL[k] + 30} y={PY + 24} s={40} w={800} c={[C.gold, C.red, C.violet][k]} o={lit(k)}>{t}</Txt>)}
      <div style={{opacity: lit(0)}}>
        <Lbl at="7.76s" x={360} y={384} s={26} mono c={C.text}>d</Lbl>
        <Lbl at="9.44s" x={315} y={432} s={26} mono c={C.text}>d−1</Lbl>
        <Lbl at="11.92s" x={136} y={580} s={30} w={800} c={C.teal}>about d²</Lbl>
        <Lbl at="9.44s" d={30} x={136} y={662} s={28} w={600} c={C.text}>Iris: 4 + 3 + 2 = 9 trainings</Lbl>
        <Lbl at="14.16s" d={10} x={400} y={610} s={26} w={600} c={C.violet}>2⁴ = 16 subsets</Lbl>
        <Lbl at="14.16s" d={24} x={130} y={736} s={28} w={600} c={C.text} width={500} lh={1.3}>d = 64: <span style={{color: C.gold}}>2,080</span> trainings against <span style={{color: C.violet}}>1.8 × 10¹⁹</span> subsets</Lbl>
        <Illus x={130} y={850} t="for example" at="14.16s" d={24} />
      </div>
      <div style={{opacity: lit(1)}}>
        <Lbl at="21.8s" x={960} y={560} anchor="c" width={500} s={28} c={C.dim}>alone: no help</Lbl>
        <Lbl at="23.36s" x={960} y={606} anchor="c" width={500} s={30} w={800} c={C.green}>together: strong</Lbl>
        <Lbl at="24.4s" x={960} y={330} anchor="c" width={500} s={26} c={C.slate}>never picked</Lbl>
        <Lbl at="26.32s" x={960} y={810} anchor="c" width={500} s={26} c={C.dim}>add two at once · or remove one</Lbl>
        <Lbl at="31.2s" x={960} y={950} anchor="c" width={500} s={28} w={700} c={C.red}>each fix costs more</Lbl>
      </div>
      <div style={{opacity: lit(2)}}>
        <Lbl at="35.2s" x={1290} y={330} s={30} w={700} c={C.text}>depends on the classifier</Lbl>
        <Lbl at="39.28s" x={1290} y={384} s={24} w={600} c={C.dim}>the split used above</Lbl>
        <Lbl at="40.6s" x={1290} y={524} s={24} w={600} c={C.dim}>split A</Lbl>
        <Lbl at="40.6s" d={10} x={1290} y={664} s={24} w={600} c={C.dim}>split B</Lbl>
        <Lbl at="39.28s" d={6} x={1290} y={472} s={26} w={600} c={C.text}>first in: petal width <span style={{fontFamily: MONO}}>0.94</span></Lbl>
        <Lbl at="43.2s" x={1290} y={612} s={26} w={700} c={C.gold}>first in: petal length <span style={{fontFamily: MONO}}>{splits[0].acc1[2].toFixed(2)}</span></Lbl>
        <Lbl at="43.2s" d={6} x={1290} y={752} s={26} w={700} c={C.gold}>first in: petal length <span style={{fontFamily: MONO}}>{splits[1].acc1[2].toFixed(2)}</span></Lbl>
        <Lbl at="43.2s" d={14} x={1290} y={796} s={24} w={500} c={C.dim}>(petal width {splits[0].acc1[3].toFixed(2)} in both)</Lbl>
        <Lbl at="45.8s" x={1290} y={860} s={30} w={800} c={C.violet}>average over several splits</Lbl>
        <Lbl at="39.28s" x={1290} y={930} s={24} w={600} c={C.dim}><span style={{color: C.blue}}>▮</span> train · <span style={{color: C.slate}}>▮</span> validate</Lbl>
      </div>
    </>
  );
};

// ---------------------------------------------------------------- S2-5 Pause: a pair that only works together
const XP = {x0: 230, y0: 260, s: 260}; // [-1,1]² -> 520 px
const xpx = (v: number) => XP.x0 + (v + 1) * XP.s;
const xpy = (v: number) => XP.y0 + (1 - v) * XP.s;
const XOR: number[][] = D.xor;
/** Animation S2-5: the XOR square; margin rugs that mix the colours; quadrants that separate them; the question,
    the countdown, and the answer: single-input bars at chance, a stop rule, the pair never tried. */
export const F09: React.FC = () => {
  const S = useS();
  const gold = S.lin('3.44s', 10), blue = S.lin('6.48s', 10);
  const col = (r: number[]) => r[2] ? (gold > 0 ? C.gold : C.text) : (blue > 0 ? C.blue : C.text);
  const cO = (r: number[]) => r[2] ? 0.55 + 0.45 * gold : 0.55 + 0.45 * blue;
  const rugB = S.ease('10.64s', 12), rugS = S.ease('11.36s', 12);
  const quad = S.lin('16.48s', 14);
  const bars = S.ease('25.31s', 16);
  return (
    <>
      <H color={C.gold}>A pair that only works together</H>
      <Ring x={1760} y={160} />
      <Svg>
        {S.on('0.68s') ? <g opacity={S.lin('0.68s', 10)}>
          {quad > 0 ? [[0, 1, 1], [1, 1, 0], [0, 0, 0], [1, 0, 1]].map(([qx, qy, g], k) => <rect key={k} x={xpx(qx - 1)} y={xpy(qy)} width={XP.s} height={XP.s} fill={rgba(g ? C.gold : C.blue, 0.12 * quad)} />) : null}
          <rect x={xpx(-1)} y={xpy(1)} width={2 * XP.s} height={2 * XP.s} fill="none" stroke={C.line} strokeWidth={2.5} />
          {S.on('14.56s') ? <g opacity={S.lin('14.56s', 10)}>
            <line x1={xpx(0)} y1={xpy(1)} x2={xpx(0)} y2={xpy(-1)} stroke={C.text} strokeWidth={2.5} />
            <line x1={xpx(-1)} y1={xpy(0)} x2={xpx(1)} y2={xpy(0)} stroke={C.text} strokeWidth={2.5} />
          </g> : null}
          {XOR.map((r, k) => <circle key={k} cx={xpx(r[0])} cy={xpy(r[1])} r={8} fill={col(r)} opacity={cO(r) * S.lin('0.68s', 6, k * 0.4)} stroke={C.bg} strokeWidth={1.5} />)}
          {/* rugs */}
          {rugB > 0 ? XOR.map((r, k) => <line key={'b' + k} x1={xpx(r[0])} y1={xpy(-1) + 16} x2={xpx(r[0])} y2={xpy(-1) + 16 + 30 * rugB} stroke={r[2] ? C.gold : C.blue} strokeWidth={3} />) : null}
          {rugS > 0 ? XOR.map((r, k) => <line key={'s' + k} x1={xpx(-1) - 16} y1={xpy(r[1])} x2={xpx(-1) - 16 - 30 * rugS} y2={xpy(r[1])} stroke={r[2] ? C.gold : C.blue} strokeWidth={3} />) : null}
          {S.on('13.6s') ? <g opacity={S.lin('13.6s', 10)}>
            <rect x={xpx(-1) - 6} y={xpy(-1) + 10} width={2 * XP.s + 12} height={42} rx={6} fill="none" stroke={C.text} strokeWidth={2} />
            <rect x={xpx(-1) - 52} y={xpy(1) - 6} width={42} height={2 * XP.s + 12} rx={6} fill="none" stroke={C.text} strokeWidth={2} />
          </g> : null}
        </g> : null}
        {/* answer: bars at chance, stop rule, the pair never tried */}
        {bars > 0 ? <g>
          <line x1={1000} y1={900} x2={1500} y2={900} stroke={C.dim} strokeWidth={2.5} />
          {[0, 1].map(i => <rect key={i} x={1040 + i * 150} y={900 - 110 * bars} width={90} height={110 * bars} rx={5} fill={rgba(C.slate, 0.7)} />)}
          <line x1={1000} y1={790} x2={1500} y2={790} stroke={C.text} strokeWidth={2.5} strokeDasharray="8 7" />
        </g> : null}
        {S.on('32.59s') ? <line x1={1360} y1={700} x2={1360} y2={910} stroke={C.slate} strokeWidth={6} opacity={S.lin('32.59s', 10)} /> : null}
        {S.on('34.47s') ? <SChip x={1530} y={850} w={170} h={58} s={30} c={C.slate} fill={0.08} dash o={S.lin('34.47s', 10)} t="x₁ + x₂" /> : null}
      </Svg>
      <Txt x={xpx(1) + 10} y={xpy(0) - 18} s={30} mono c={C.dim} o={S.lin('0.68s', 10)}>x₁</Txt>
      <Txt x={xpx(0) + 12} y={xpy(1) - 44} s={30} mono c={C.dim} o={S.lin('0.68s', 10)}>x₂</Txt>
      <Lbl at="0.68s" x={xpx(-1)} y={xpy(-1) + 66} s={24} c={C.dim}>−1</Lbl>
      <Lbl at="0.68s" x={xpx(1)} y={xpy(-1) + 66} anchor="r" width={60} s={24} c={C.dim}>1</Lbl>
      <Illus x={xpx(1) - 210} y={xpy(-1) + 70} t="one simulation" at="0.68s" />
      <Lbl at="3.44s" x={990} y={270} s={32} w={700} c={C.gold}>● same sign</Lbl>
      <Lbl at="6.48s" x={1260} y={270} s={32} w={700} c={C.blue}>● signs differ</Lbl>
      <Lbl at="13.6s" x={990} y={340} s={32} w={700} c={C.text}>each input alone: <span style={{color: C.dim}}>mixed</span></Lbl>
      <Lbl at="16.48s" x={990} y={390} s={32} w={700} c={C.text}>together: <span style={{color: C.green}}>perfect</span></Lbl>
      <Note at="17.68s" x={990} y={460} w={820} c={C.gold} k="question" s={34}>Will forward selection find this pair?</Note>
      <Note at="s1" x={990} y={590} w={820} c={C.green} k="answer" s={30}>No: it scores them one at a time, so neither is ever added.</Note>
      <Lbl at="25.31s" x={1040} y={910} s={26} mono c={C.text}>x₁ alone</Lbl>
      <Lbl at="25.31s" x={1190} y={910} s={26} mono c={C.text}>x₂ alone</Lbl>
      <Lbl at="25.31s" d={8} x={1000} y={746} s={24} c={C.text}>chance</Lbl>
      <Lbl at="28.71s" x={1090} y={746} s={24} c={C.dim}>: no better than guessing</Lbl>
      <Lbl at="32.59s" x={1372} y={700} s={26} c={C.slate}>stop</Lbl>
      <Lbl at="34.47s" x={1530} y={890} anchor="c" width={240} s={24} c={C.dim}>never tried</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S2-6 When no single input will do
const N = 24;
const FACE = (() => {
  const v: number[] = [];
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
    const x = (c + 0.5) / N - 0.5, y = (r + 0.5) / N - 0.5;
    let g = 0.16;
    const oval = (x / 0.36) ** 2 + ((y + 0.02) / 0.46) ** 2;
    if (oval < 1) g = 0.72 - 0.12 * oval;
    if (y < -0.3 && oval < 1.25 && oval > 0.55) g = 0.22; // hair
    for (const ex of [-0.14, 0.14]) {
      const e = ((x - ex) / 0.075) ** 2 + ((y + 0.06) / 0.04) ** 2;
      if (e < 1) g = 0.12;
      if (Math.abs(y + 0.14) < 0.022 && Math.abs(x - ex) < 0.09) g = 0.3; // brows
    }
    if (Math.abs(x) < 0.04 && y > -0.02 && y < 0.14) g = 0.56 - 0.1 * (y > 0.1 ? 1 : 0);
    if (Math.abs(y - 0.24) < 0.03 && Math.abs(x) < 0.14) g = 0.24; // mouth
    v.push(g);
  }
  return v;
})();
const WMASK = Array.from({length: N * N}, (_, i) => { const r = Math.floor(i / N), c = i % N; const x = (c + 0.5) / N - 0.5, y = (r + 0.5) / N - 0.5; return Math.cos(x * 9) * Math.cos((y + 0.05) * 7) - 0.35; });
const HOLES6 = [[5, 15], [9, 6], [13, 18], [17, 10], [20, 4], [6, 20]];
/** Animation S2-6: a coarse pixel face (illustration); a pinhole card shows one pixel; the pattern joins eyes, nose and
    mouth; six pinholes show six pixels and no face; a weight mask sums all pixels into one new feature. */
export const F10: React.FC = () => {
  const S = useS();
  const FX0 = 250, FY0 = 290, CS = 22, FW = N * CS;
  const card1 = S.on('4.4s') && !S.on('7.6s', 20) ? S.ease('4.4s', 18) * (1 - S.ease('7.6s', 18)) : 0;
  const card6 = S.on('11.68s') ? S.ease('11.68s', 18) * (1 - S.ease('s1', 18)) : 0;
  const card = Math.max(card1, card6);
  const holes = card6 > 0 ? HOLES6 : [[11, 12]];
  const slide = card6 > 0 ? (S.on('s1') ? -(1 - card6) * 700 : -(1 - card6) * 700) : (S.on('7.6s') ? 0 : -(1 - card1) * 700);
  const lift = S.on('7.6s') && card6 === 0 ? -(1 - card1) * 300 : 0;
  const mask = S.lin('18.32s', 18);
  const sum = S.ease('20.16s', 24);
  const ctr = (r: number, c: number) => [FX0 + (c + 0.5) * CS, FY0 + (r + 0.5) * CS];
  return (
    <>
      <H color={C.blue}>When no single input will do</H>
      <Svg>
        <defs>
          <mask id="pin">
            <rect x={0} y={0} width={1920} height={1080} fill="white" />
            {holes.map(([r, c], k) => <rect key={k} x={FX0 + c * CS} y={FY0 + r * CS} width={CS} height={CS} fill="black" />)}
          </mask>
        </defs>
        {S.on('2.72s') ? <g opacity={S.lin('2.72s', 12)}>
          {FACE.map((g, i) => { const v = Math.round(20 + g * 220); return <rect key={i} x={FX0 + (i % N) * CS} y={FY0 + Math.floor(i / N) * CS} width={CS + 0.4} height={CS + 0.4} fill={`rgb(${v},${v},${v + 3})`} />; })}
        </g> : null}
        {mask > 0 ? <g opacity={mask * 0.55}>
          {WMASK.map((w, i) => <rect key={i} x={FX0 + (i % N) * CS} y={FY0 + Math.floor(i / N) * CS} width={CS + 0.4} height={CS + 0.4} fill={w > 0 ? rgba('#fff4dc', Math.min(1, w)) : rgba('#000000', Math.min(1, -w * 1.4))} />)}
        </g> : null}
        {S.on('9.24s') && !S.on('11.68s') ? (() => {
          const pts = [ctr(10, 8), ctr(10, 15), ctr(14, 12), ctr(18, 12)];
          return <g opacity={S.lin('9.24s', 12) * (1 - S.lin('11.68s', 8))}>
            {[[0, 1], [0, 2], [1, 2], [2, 3], [0, 3], [1, 3]].map(([a, b], k) => <line key={k} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke={C.teal} strokeWidth={3} />)}
            {pts.map((p, k) => <circle key={k} cx={p[0]} cy={p[1]} r={9} fill={C.teal} />)}
          </g>;
        })() : null}
        {card > 0 ? <g transform={`translate(${slide},${lift})`} opacity={Math.min(1, card * 2)}>
          <rect x={FX0 - 40} y={FY0 - 40} width={FW + 80} height={FW + 80} rx={14} fill="#060608" stroke={C.line} strokeWidth={3} mask="url(#pin)" />
        </g> : null}
        {sum > 0 ? <g>
          {[[0, 0], [0, N - 1], [N - 1, 0], [N - 1, N - 1], [12, 0], [0, 12], [N - 1, 12], [12, N - 1]].map(([r, c], k) => {
            const [x, y] = ctr(r, c);
            return <line key={k} x1={x} y1={y} x2={lerp(x, 1160, sum)} y2={lerp(y, 554, sum)} stroke={C.gold} strokeWidth={2.5} opacity={0.8} />;
          })}
          <rect x={1160} y={504} width={110} height={100} rx={12} fill={rgba(C.gold, 0.2)} stroke={C.gold} strokeWidth={3} opacity={sum} />
        </g> : null}
      </Svg>
      <Illus x={FX0} y={FY0 + FW + 16} at="2.72s" />
      <Lbl at="5.8s" out="7.6s" x={FX0 + FW + 70} y={FY0 + 11 * CS - 30} s={64} w={800} c={C.gold}>?</Lbl>
      <Lbl at="4.4s" out="7.6s" x={900} y={330} s={32} w={700} c={C.text}>one pixel: <span style={{color: C.dim}}>whose face?</span></Lbl>
      <Lbl at="9.24s" out="11.68s" x={900} y={330} s={32} w={700} c={C.teal}>the pattern carries it</Lbl>
      <Lbl at="11.68s" out="s1" x={900} y={330} s={32} w={700} c={C.text}>six pixels: <span style={{color: C.dim}}>no face in them</span></Lbl>
      <Lbl at="15.44s" out="s1" x={900} y={384} s={32} w={800} c={C.red}>the pattern is lost</Lbl>
      <Lbl at="18.32s" x={900} y={780} s={30} w={700} c={C.text}>a weight on every pixel</Lbl>
      <Lbl at="18.32s" x={900} y={826} s={26} w={500} c={C.dim}>light: positive · dark: negative</Lbl>
      <Illus x={1300} y={786} at="18.32s" />
      <Lbl at="20.16s" d={20} x={1215} y={526} anchor="c" width={110} s={40} mono w={700} c={C.gold}>z</Lbl>
      <Lbl at="20.16s" d={20} x={1300} y={500} s={30} w={700} c={C.text} width={520} lh={1.25}>one new feature: <span style={{color: C.gold}}>a weighted sum of all the pixels</span></Lbl>
      <Lbl at="22.56s" x={1160} y={660} s={36} w={800} c={C.gold}>extraction</Lbl>
      <Lbl at="25.52s" x={1160} y={716} s={34} w={700} c={C.text}>principal component analysis</Lbl>
    </>
  );
};
