// Scenes for section 4: Regression trees
import React from 'react';
import {C, FONT, MONO, H, Svg, Ring, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Tx, Pill, Mx, Frac, Edge, kf, lerp, clamp01, D, X, REG, RBox, rmap, RegAxes, RegLabels, RegDots, Stairs, Seg, meanIn, PauseTicks} from '../motifs';

const mean = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length;
// number tags in F17: only points whose tags would not collide (greedy, left to right)
const TAGGED: number[] = (() => {
  const B = {x: 170, y: 250, w: 1160, h: 430}, M = rmap(B), kept: [number, number][] = [], out: number[] = [];
  REG.map((p, i) => [i, ...M(p[0], p[1])] as [number, number, number]).sort((a, b) => a[1] - b[1]).forEach(([i, x, y]) => {
    if (kept.every(([kx, ky]) => Math.abs(kx - x) > 80 || Math.abs(ky - y) > 60)) { kept.push([x, y]); out.push(i); }
  });
  return out;
})();

// ---------------------------------------------------------------- F17 Predicting numbers
export const F17: React.FC = () => {
  const S = useS();
  const B: RBox = {x: 170, y: 250, w: 1160, h: 430};
  const M = rmap(B);
  const g = mean(REG.map(p => p[1]));
  const line = S.ease('8.64s', 18);
  const [, gy] = M(0, g);
  const gaps = S.lin('14.48s', 16);
  const even = S.ease('16.64s', 20);
  const sq = REG.map(p => (p[1] - g) ** 2);
  const Em = mean(sq);
  const col = 1 - S.lin('s2', 12);
  // the sliding cut
  const sw: number[][] = D.regSweep;
  const t0 = S.at('23.44s'), step = 12;
  const back = S.at('31.76s');
  const idxF = S.f < back ? clamp01((S.f - t0) / (step * (sw.length - 1))) * (sw.length - 1) : kf(S.f, [back, S.at('33.84s')], [sw.length - 1, 5]);
  const idx = Math.round(idxF);
  const cutOn = S.on('23.44s');
  const w = sw[Math.max(0, Math.min(sw.length - 1, idx))][0];
  const lock = S.on('33.84s');
  const split = S.lin('25.68s', 10);
  const L = REG.filter(p => p[0] <= w).map(p => p[1]), R = REG.filter(p => p[0] > w).map(p => p[1]);
  const mL = L.length ? mean(L) : g, mR = R.length ? mean(R) : g;
  const CY = {y0: 770, y1: 960, max: 2.2};
  const ey = (v: number) => CY.y1 - (v / CY.max) * (CY.y1 - CY.y0);
  const passed = S.on('27.2s') ? (S.f < back ? Math.floor(clamp01((S.f - t0) / (step * (sw.length - 1))) * (sw.length - 1)) : sw.length - 1) : -1;
  const cx = M(S.f < back || !cutOn ? w : lerp(sw[sw.length - 1][0], 2.99, clamp01((S.f - back) / (S.at('33.84s') - back))), 0)[0];
  return (
    <>
      <H color={C.green}>Predicting numbers</H>
      <Svg>
        <RegAxes B={B} />
        {gaps > 0 ? REG.map((p, i) => { const [x, y] = M(p[0], p[1]); return <line key={i} x1={x} y1={y} x2={x} y2={lerp(y, gy, gaps)} stroke={C.red} strokeWidth={3} opacity={col} />; }) : null}
        {line > 0 && split < 1 ? <line x1={B.x} y1={gy} x2={B.x + B.w * line} y2={gy} stroke={C.green} strokeWidth={6} opacity={1 - split} /> : null}
        {cutOn && split > 0 ? <g>
          <line x1={B.x} y1={M(0, mL)[1]} x2={cx} y2={M(0, mL)[1]} stroke={C.green} strokeWidth={6} opacity={split} />
          <line x1={cx} y1={M(0, mR)[1]} x2={B.x + B.w} y2={M(0, mR)[1]} stroke={C.green} strokeWidth={6} opacity={split} />
        </g> : null}
        <RegDots B={B} />
        {cutOn ? <line x1={cx} y1={B.y - 10} x2={cx} y2={CY.y1} stroke={lock ? C.green : C.violet} strokeWidth={lock ? 6 : 4} strokeDasharray={lock ? undefined : '10 8'} /> : null}
        {/* squared gaps into a column */}
        {S.on('14.48s') && col > 0 ? <g opacity={col}>
          <line x1={1440} y1={262} x2={1440} y2={262 + 20 * 21} stroke={C.slate} strokeWidth={3} />
          {sq.map((v, i) => { const d = S.ease('14.48s', 14, i * 1.2); const len = lerp(v, Em, even) * 52 * d; return <rect key={i} x={1442} y={266 + i * 21} width={len} height={16} rx={3} fill={rgba(C.red, 0.7)} />; })}
          {even > 0 ? <line x1={1442 + Em * 52} y1={258} x2={1442 + Em * 52} y2={262 + 20 * 21 + 6} stroke={C.text} strokeWidth={2} strokeDasharray="6 6" opacity={even} /> : null}
        </g> : null}
        {/* the error-after-split curve */}
        {S.on('27.2s') ? <g>
          <line x1={B.x} y1={CY.y1} x2={B.x + B.w} y2={CY.y1} stroke={C.slate} strokeWidth={3} />
          <line x1={B.x} y1={CY.y1} x2={B.x} y2={CY.y0 - 6} stroke={C.slate} strokeWidth={3} />
          <path d={sw.slice(0, passed + 1).map((r, i) => `${i ? 'L' : 'M'}${M(r[0], 0)[0].toFixed(1)},${ey(r[1]).toFixed(1)}`).join(' ')} fill="none" stroke={C.violet} strokeWidth={4} />
          {sw.slice(0, passed + 1).map((r, i) => <circle key={i} cx={M(r[0], 0)[0]} cy={ey(r[1])} r={i === 5 && lock ? 11 : 7} fill={i === 5 && lock ? C.green : C.violet} />)}
        </g> : null}
      </Svg>
      <RegLabels B={B} />
      {REG.map((p, i) => {
        const k = '1.48s', dd = i * 4;
        if (!TAGGED.includes(i)) return null;
        if (!S.on(k, dd) || S.on(k, dd + 40)) return null;
        const [x, y] = M(p[0], p[1]);
        return <Tx key={i} x={x} y={y - 46} s={22} mono c={C.blue} w={700} a="c" o={S.lin(k, 6, dd) * (1 - S.lin(k, 8, dd + 32))} style={{background: 'rgba(22,24,29,0.85)', padding: '0 4px', borderRadius: 4}}>{p[1].toFixed(2)}</Tx>;
      })}
      <Tx x={B.x + B.w + 14} y={gy} s={34} c={C.green} w={800} mid at="10.72s" out="25.68s" style={{fontStyle: 'italic'}}><Mx t="g_m" /></Tx>
      <Tx x={B.x + 20} y={B.y + 10} s={28} c={C.text} w={600} at="10.72s" out="s2"><span style={{color: C.green, fontWeight: 800}}>predict</span> the average of the outputs</Tx>
      {col > 0 ? <>
        <Tx x={1440} y={226} s={26} c={C.red} w={700} at="14.48s" o={col}>squared gaps</Tx>
        <Tx x={1440} y={720} s={34} c={C.text} w={700} at="20.4s" o={col}><Mx t={`E_m = ${Em.toFixed(2)}`} /></Tx>
        <Tx x={1440} y={770} s={26} c={C.dim} w={600} at="16.64s" o={col}>their average: the variance</Tx>
      </> : null}
      <Tx x={1440} y={250} s={30} c={C.text} w={700} at="s2"><Mx t={`root: E_m = ${Em.toFixed(2)}`} /></Tx>
      <Tx x={1440} y={330} s={28} c={C.dim} w={600} at="23.44s" style={{whiteSpace: 'normal', width: 420}}>each side gets its own average; add both sides' squared errors, divide by <Mx t="N_m" /></Tx>
      {S.on('27.2s') ? <>
        <Tx x={B.x - 12} y={ey(2)} s={22} mono c={C.dim} a="r" mid>2</Tx>
        <Tx x={B.x - 12} y={ey(0)} s={22} mono c={C.dim} a="r" mid>0</Tx>
        <Tx x={B.x + B.w + 14} y={ey(1.5)} s={26} c={C.violet} w={700} mid>error after the split</Tx>
      </> : null}
      <Tx x={cx} y={B.y - 50} s={28} c={C.green} w={800} a="c" mono at="33.84s">x ≤ 2.99</Tx>
      <Pill x={M(2.99, 0)[0] + 24} y={ey(sw[5][1]) - 22} s={30} c={C.green} at="36.4s">{sw[5][1].toFixed(2)}</Pill>
    </>
  );
};

// ---------------------------------------------------------------- F18 How far to split (steps that break in place)
type TN = {w?: number; leaf?: number; lo: number; hi: number; L?: TN; R?: TN};
const near = (a: number, b: number) => Math.abs(a - b) < 0.02;
const findIn = (T: TN, lo: number, hi: number): TN | null => {
  if (near(T.lo, lo) && near(T.hi, hi)) return T;
  if (T.L) return findIn(T.L, lo, hi) || findIn(T.R!, lo, hi);
  return null;
};
export const F18: React.FC = () => {
  const S = useS();
  const B: RBox = {x: 140, y: 280, w: 1000, h: 500};
  const M = rmap(B);
  const trees: TN[] = [{leaf: +meanIn(0, 8).toFixed(2), lo: 0, hi: 8}, D['tree0.5'], D['tree0.2'], D['tree0.05']];
  const keys = ['9.12s', '14.88s', '18.72s', '23.12s'];
  const pr = keys.map((k, i) => (i === 0 ? S.lin(k, 12) : S.ease(k, 22)));
  const stage = pr.filter((p, i) => i > 0 && S.on(keys[i])).length;
  const valAt = (T: TN, x: number): number => T.leaf !== undefined ? T.leaf : valAt(x <= T.w! ? T.L! : T.R!, x);
  const brks = [0, 0.922, 2.992, 3.652, 5.603, 6.359, 6.473, 7.083, 8];
  const segs: Seg[] = brks.slice(0, -1).map((lo, i) => {
    const hi = brks[i + 1], mid = (lo + hi) / 2;
    let v = valAt(trees[0], mid);
    for (let k = 1; k <= 3; k++) v = lerp(v, valAt(trees[k], mid), k <= stage ? pr[k] : 0);
    return {lo, hi, v};
  });
  // the tree beside it: final layout from θ_r = 0.05
  const T3: TN = D['tree0.05'];
  type P = {n: TN; x: number; y: number; d: number; par?: P};
  const nodes: P[] = [];
  let li = 0;
  const lay = (n: TN, d: number, par?: P): P => {
    const me: P = {n, x: 0, y: 330 + d * 104, d, par};
    nodes.push(me);
    if (n.L) { const a = lay(n.L, d + 1, me), b = lay(n.R!, d + 1, me); me.x = (a.x + b.x) / 2; } else { me.x = 1230 + li * 86; li++; }
    return me;
  };
  lay(T3, 0);
  const status = (n: TN) => {
    // the latest stage at which this interval exists, and whether it is split there
    let born = -1, inner = -1;
    for (let k = 0; k <= stage; k++) { const f = findIn(trees[k] as TN, n.lo, n.hi); if (f) { if (born < 0) born = k; if (f.L) { if (inner < 0) inner = k; } } }
    return {born, inner};
  };
  const tal = [['16.32s', '0.5', '4'], ['18.72s', '0.2', '5'], ['24.72s', '0.05', '8']];
  const nar = M(6.359, 0)[0], nbr = M(6.473, 0)[0];
  return (
    <>
      <H color={C.green}>How far to split</H>
      <Pill x={1140} y={214} a="r" s={30} c={C.violet} at="4.64s">stop when <Mx t="E_m < θ_r" /></Pill>
      <Svg>
        <RegAxes B={B} />
        {S.on('11.76s') ? [0.922, 2.992, 7.083, 5.603, 3.652, 6.359, 6.473].map((x, i) => <line key={i} x1={M(x, 0)[0]} y1={B.y + B.h - 16} x2={M(x, 0)[0]} y2={B.y + B.h} stroke={C.green} strokeWidth={3} opacity={0.5 * S.lin('11.76s', 10, i * 2)} />) : null}
        <RegDots B={B} r={8} />
        {pr[0] > 0 ? <Stairs B={B} segs={segs} p={pr[0]} /> : null}
        {S.on('26.56s') ? <rect x={nar - 8} y={M(0, 1.17)[1] - 26} width={nbr - nar + 16} height={52} rx={8} fill="none" stroke={C.gold} strokeWidth={4} opacity={S.lin('26.56s', 8)} /> : null}
        {/* tree edges */}
        {nodes.map((p, i) => { if (!p.par) return null; const st = status(p.n); if (st.born < 0 || st.born > stage) return null; const o = st.born === 0 ? pr[0] : pr[st.born]; return <Edge key={i} x1={p.par.x} y1={p.par.y + 18} x2={p.x} y2={p.y - 18} o={o} w={3} />; })}
      </Svg>
      <RegLabels B={B} />
      {nodes.map((p, i) => {
        const st = status(p.n);
        if (st.born < 0) return null;
        const o = st.born === 0 ? pr[0] : pr[st.born];
        const io = st.inner >= 0 ? pr[st.inner] : 0;
        const v = segs.find(s => s.lo >= p.n.lo - 0.01 && s.hi <= p.n.hi + 0.01)!;
        const lv = meanIn(p.n.lo, p.n.hi);
        return (
          <React.Fragment key={i}>
            {io < 1 ? <div style={{position: 'absolute', left: p.x - 40, top: p.y - 19, width: 80, height: 38, borderRadius: 7, border: `3px solid ${C.green}`, background: rgba(C.green, 0.12), opacity: o * (1 - io),
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.text, fontFamily: MONO, fontSize: 22, fontWeight: 700}}>{lv.toFixed(2).replace('-', '−')}</div> : null}
            {io > 0 ? <div style={{position: 'absolute', left: p.x - 50, top: p.y - 20, width: 100, height: 40, borderRadius: '50%', border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.2), opacity: io,
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.text, fontFamily: MONO, fontSize: 22, fontWeight: 700}}>{`≤${p.n.w!.toFixed(2)}`}</div> : null}
            {void v}
          </React.Fragment>
        );
      })}
      {tal.map(([k, th, n], i) => <Pill key={k} x={140 + i * 390} y={870} s={26} c={i === 2 ? C.gold : C.green} at={k}><Mx t={`θ_r = ${th}`} /> · {n} leaves</Pill>)}
      <Tx x={(nar + nbr) / 2} y={M(0, 1.17)[1] - 74} s={26} c={C.gold} w={700} a="c" at="26.56s">one point, 1.17</Tx>
      <Tx x={640} y={950} s={34} c={C.text} w={700} a="c" at="34.56s">closer fit, <span style={{color: C.red}}>until it fits the noise</span></Tx>
    </>
  );
};

// ---------------------------------------------------------------- F19 Pause: a leaf's value and error (unit tiles that level out)
export const F19: React.FC = () => {
  const S = useS();
  const v: number[] = X.p2.v;
  const T = 70, G = 6, BASE = 880, CX = (i: number) => 330 + i * 170;
  const k1 = (k: string, d = 0) => (S.on('s1', 3) ? S.ease(k, 18, d) : 0);
  const lvl = k1('14.87s');
  // tiles that move: the 6-column's levels 4, 5, 6 go to column 1 (levels 2, 3) and column 2 (level 3)
  const moves: Record<string, [number, number]> = {'3-3': [0, 1], '3-4': [0, 2], '3-5': [1, 2]};
  const tileY = (lv: number) => BASE - (lv + 1) * (T + G);
  const outl = k1('18.03s');
  const sqK = ['20.11s', '20.75s', '21.55s', '22.47s'];
  return (
    <>
      <PauseTicks />
      <H color={C.gold}>Your turn: a leaf's value and error</H>
      <Illus x={130} y={250} t="for example" at="3.36s" />
      <Svg>
        <line x1={CX(0) - 70} y1={BASE + 4} x2={CX(3) + 70} y2={BASE + 4} stroke={C.slate} strokeWidth={4} />
        {outl > 0 ? v.map((h, i) => <rect key={'o' + i} x={CX(i) - T / 2 - 6} y={BASE - h * (T + G) - 4} width={T + 12} height={h * (T + G) + 4} rx={8} fill="none" stroke={rgba(C.text, 0.5)} strokeWidth={3} strokeDasharray="8 7" opacity={outl} />) : null}
        {outl > 0 ? v.map((h, i) => h === 3 ? null : <g key={'g' + i} opacity={outl}>
          <line x1={CX(i) + T / 2 + 14} y1={BASE - 3 * (T + G)} x2={CX(i) + T / 2 + 14} y2={BASE - h * (T + G)} stroke={C.red} strokeWidth={5} />
          <line x1={CX(i) + T / 2 + 6} y1={BASE - 3 * (T + G)} x2={CX(i) + T / 2 + 22} y2={BASE - 3 * (T + G)} stroke={C.red} strokeWidth={4} />
          <line x1={CX(i) + T / 2 + 6} y1={BASE - h * (T + G)} x2={CX(i) + T / 2 + 22} y2={BASE - h * (T + G)} stroke={C.red} strokeWidth={4} />
        </g>) : null}
        {lvl > 0 ? <line x1={CX(0) - 60} y1={BASE - 3 * (T + G) + 2} x2={CX(3) + 60} y2={BASE - 3 * (T + G) + 2} stroke={C.green} strokeWidth={3} strokeDasharray="10 8" opacity={S.lin('16.99s', 10)} /> : null}
      </Svg>
      {v.map((h, i) => Array.from({length: h}, (_, lv) => {
        const key = ['3.36s', '4.08s', '4.64s', '5.2s'][i];
        const appear = S.sp(key, lv * 2);
        if (!S.on(key, lv * 2)) return null;
        const mv = moves[`${i}-${lv}`];
        const x = mv ? lerp(CX(i), CX(mv[0]), lvl) : CX(i);
        const y = mv ? lerp(tileY(lv), tileY(mv[1]), lvl) - Math.sin(lvl * Math.PI) * 60 : tileY(lv);
        return <div key={`${i}-${lv}`} style={{position: 'absolute', left: x - T / 2, top: y + (1 - appear) * -40, width: T, height: T, opacity: Math.min(1, appear * 1.5), borderRadius: 8,
          background: rgba(C.blue, 0.4), border: `3px solid ${C.blue}`}} />;
      }))}
      {v.map((h, i) => <Tx key={'l' + i} x={CX(i)} y={BASE + 14} s={34} c={C.text} w={800} a="c" mono at={['3.36s', '4.08s', '4.64s', '5.2s'][i]}>{h}</Tx>)}
      {X.p2.sq.map((q: number, i: number) => <Pill key={'q' + i} x={CX(i)} y={BASE - Math.max(3, v[i]) * (T + G) - 62} a="c" s={30} c={C.red} at={sqK[i]}>{String(q)}</Pill>)}
      <Ring x={1760} y={160} />
      {/* the two questions, then their answers */}
      <Tx x={1120} y={400} s={48} c={C.text} w={600} at="7.24s" style={{fontStyle: 'italic'}}><Mx t="g_m = " />{S.on('16.99s') ? <span style={{color: C.green, fontStyle: 'normal'}}><Frac n="12" d="4" /> = 3</span> : S.on('15.55s') ? <span style={{fontStyle: 'normal'}}><Frac n="12" d="4" /></span> : <span style={{color: C.dim}}>?</span>}</Tx>
      <Tx x={1120} y={560} s={48} c={C.text} w={600} at="8.48s" style={{fontStyle: 'italic'}}><Mx t="E_m = " />{S.on('25.59s') ? <span style={{color: C.green, fontStyle: 'normal'}}><Frac n="4 + 1 + 0 + 9" d="4" /> = <Frac n="14" d="4" /> = 3.5</span> : S.on('23.99s') ? <span style={{fontStyle: 'normal'}}><Frac n="4 + 1 + 0 + 9" d="4" /> = <Frac n="14" d="4" /></span> : <span style={{color: C.dim}}>?</span>}</Tx>
      <Tx x={1120} y={700} s={30} c={C.dim} w={600} at="14.87s">the mean: tiles level out</Tx>
      <Tx x={1120} y={750} s={30} c={C.dim} w={600} at="18.03s">squared gaps from 3, then their average</Tx>
    </>
  );
};

// ---------------------------------------------------------------- F20 Other leaves
const fitLine = (pts: [number, number][]) => {
  const n = pts.length, mx = mean(pts.map(p => p[0])), my = mean(pts.map(p => p[1]));
  const sxx = pts.reduce((a, p) => a + (p[0] - mx) ** 2, 0), sxy = pts.reduce((a, p) => a + (p[0] - mx) * (p[1] - my), 0);
  const b = sxx ? sxy / sxx : 0;
  void n;
  return {a: my - b * mx, b, my};
};
export const F20: React.FC = () => {
  const S = useS();
  // panel 1: mean vs median
  const P1 = {x: 300, y0: 860, y1: 320, lo: 0.5, hi: 6.5};
  const vy = (v: number) => P1.y0 - ((v - P1.lo) / (P1.hi - P1.lo)) * (P1.y0 - P1.y1);
  const s44 = X.s44;
  const haul = S.ease('8.08s', 20);
  const meanV = lerp(s44.mean0, s44.mean1, haul), medV = lerp(s44.med0, s44.med1, haul);
  const wild = S.on('6.96s') ? S.sp('6.96s') : 0;
  const dim1 = 1 - 0.55 * S.lin('s1', 12);
  // panel 2: worst error
  const P2 = {x0: 720, x1: 1180, yc: 600, sc: 160};
  const pts2 = [1.62, 2.31, 1.85, 2.6, 2.02, 1.5];
  const g2 = mean(pts2);
  const far = pts2.reduce((bi, v, i) => Math.abs(v - g2) > Math.abs(pts2[bi] - g2) ? i : bi, 0);
  const y2 = (v: number) => P2.yc - (v - g2) * P2.sc;
  const th2 = Math.abs(pts2[far] - g2) + 0.08;
  const dim2 = 1 - 0.55 * S.lin('s2', 12);
  // panel 3: flat steps that tilt
  const P3 = {x0: 1330, x1: 1810, y0: 860, y1: 420};
  const cloud: [number, number][] = Array.from({length: 16}, (_, i) => { const x = (i + 0.5) / 16; const t = x < 0.5 ? 0.2 + 1.4 * x : 0.9 + 0.5 * (x - 0.5); return [x, t + 0.06 * Math.sin(i * 2.7)]; });
  const p3 = (x: number, y: number): [number, number] => [P3.x0 + x * (P3.x1 - P3.x0), P3.y0 - (y / 1.2) * (P3.y0 - P3.y1)];
  const tilt = S.ease('25.6s', 22), merge = S.ease('29.52s', 22);
  const quarter = [0, 1, 2, 3].map(q => { const ps = cloud.filter(p => p[0] >= q / 4 && p[0] < (q + 1) / 4); return {lo: q / 4, hi: (q + 1) / 4, ...fitLine(ps)}; });
  const half = [0, 1].map(h => { const ps = cloud.filter(p => p[0] >= h / 2 && p[0] < (h + 1) / 2); return fitLine(ps); });
  const segY = (q: typeof quarter[0], x: number) => {
    const flat = q.my, tl = q.a + q.b * x, hf = half[q.lo < 0.5 ? 0 : 1], mg = hf.a + hf.b * x;
    return lerp(lerp(flat, tl, tilt), mg, merge);
  };
  return (
    <>
      <H color={C.green}>Other leaves</H>
      {/* panel 1 */}
      <div style={{opacity: dim1}}>
        <Tx x={360} y={236} s={30} c={C.text} w={800} a="c">median, not mean</Tx>
        <Svg>
          <line x1={P1.x} y1={P1.y0} x2={P1.x} y2={P1.y1 - 10} stroke={C.slate} strokeWidth={3} />
          {[1, 2, 3, 4, 5, 6].map(v => <line key={v} x1={P1.x - 8} y1={vy(v)} x2={P1.x + 8} y2={vy(v)} stroke={C.slate} strokeWidth={3} />)}
          {s44.v.map((v: number, i: number) => <circle key={i} cx={P1.x + 60} cy={vy(v)} r={10} fill={rgba(C.blue, 0.85)} stroke={C.blue} strokeWidth={2} opacity={S.lin(0, 10, i * 3)} />)}
          {wild > 0 ? <circle cx={P1.x + 60} cy={lerp(P1.y1 - 120, vy(s44.wild), wild)} r={12} fill={rgba(C.red, 0.85)} stroke={C.red} strokeWidth={2} /> : null}
          {haul > 0 ? <path d={`M ${P1.x + 30} ${vy(meanV)} Q ${P1.x + 40} ${(vy(meanV) + vy(s44.wild)) / 2} ${P1.x + 52} ${vy(s44.wild)}`} fill="none" stroke={C.red} strokeWidth={2.5} strokeDasharray="6 5" /> : null}
          <line x1={P1.x + 20} y1={vy(meanV)} x2={P1.x + 100} y2={vy(meanV)} stroke={C.green} strokeWidth={6} opacity={S.lin(0, 10, 12)} />
          <line x1={P1.x + 20} y1={vy(medV) + (haul < 0.05 ? 0 : 0)} x2={P1.x + 100} y2={vy(medV)} stroke={C.teal} strokeWidth={6} strokeDasharray="12 8" opacity={S.lin(0, 10, 16)} />
        </Svg>
        {[1, 2, 3, 4, 5, 6].map(v => <Tx key={v} x={P1.x - 16} y={vy(v)} s={22} mono c={C.dim} a="r" mid>{v}</Tx>)}
        <Tx x={P1.x + 116} y={vy(meanV) - (haul > 0.5 ? 0 : 20)} s={28} c={C.green} w={800} mid o={S.lin(0, 10, 12)}>mean <span style={{fontFamily: MONO}}>{meanV.toFixed(2)}</span></Tx>
        <Tx x={P1.x + 116} y={vy(medV) + (haul > 0.5 ? 0 : 20)} s={28} c={C.teal} w={800} mid o={S.lin(0, 10, 16)}>median <span style={{fontFamily: MONO}}>{medV.toFixed(2)}</span></Tx>
        <Tx x={P1.x + 86} y={vy(s44.wild)} s={28} c={C.red} w={800} mid at="6.96s">a wild value, 6.0</Tx>
        <Illus x={120} y={900} t="for example" at={0} d={6} />
      </div>
      {/* panel 2 */}
      {S.on('s1') ? <div style={{opacity: dim2 * S.lin('s1', 10)}}>
        <Tx x={950} y={236} s={30} c={C.text} w={800} a="c">worst error, not mean</Tx>
        <Svg>
          {S.on('18.88s') ? <rect x={P2.x0} y={y2(g2 + th2)} width={P2.x1 - P2.x0} height={y2(g2 - th2) - y2(g2 + th2)} fill={rgba(C.violet, 0.15 * S.lin('18.88s', 10))} stroke={rgba(C.violet, 0.6 * S.lin('18.88s', 10))} strokeWidth={2} strokeDasharray="8 6" /> : null}
          <line x1={P2.x0} y1={y2(g2)} x2={P2.x1} y2={y2(g2)} stroke={C.green} strokeWidth={6} opacity={S.lin('11.84s', 10)} />
          {pts2.map((v, i) => <circle key={i} cx={P2.x0 + 40 + i * 76} cy={y2(v)} r={11} fill={rgba(C.blue, 0.85)} stroke={C.blue} strokeWidth={2} opacity={S.lin('11.84s', 10, i * 2)} />)}
          {S.on('11.84s', 14) ? (() => { const x = P2.x0 + 40 + far * 76 + 26; const a = y2(g2), b = y2(pts2[far]); const p = S.ease('11.84s', 12, 14); const e = lerp(a, b, p); return <g>
            <line x1={x} y1={a} x2={x} y2={e} stroke={C.red} strokeWidth={4} />
            <polygon points={`${x},${a + 2} ${x - 9},${a - 14} ${x + 9},${a - 14}`} fill={C.red} />
            {p > 0.9 ? <polygon points={`${x},${b - 2} ${x - 9},${b + 14} ${x + 9},${b + 14}`} fill={C.red} /> : null}
          </g>; })() : null}
        </Svg>
        <Tx x={P2.x1 - 10} y={y2(g2) + 16} s={28} c={C.green} w={800} a="r" at="11.84s" style={{fontStyle: 'italic'}}><Mx t="g_m" /></Tx>
        <Pill x={P2.x0 + 40 + far * 76 + 44} y={y2(pts2[far]) - 70} a="c" s={30} c={C.red} at="13.6s"><Mx t="max_t |r^t − g_m|" /></Pill>
        <Tx x={P2.x0 + 4} y={y2(g2 + th2) - 40} s={28} c={C.violet} w={700} at="18.88s"><Mx t="± θ" /></Tx>
        <Tx x={950} y={800} s={28} c={C.text} w={700} a="c" at="21.44s">no training point off by more than <span style={{color: C.violet, fontStyle: 'italic'}}>θ</span></Tx>
        <Illus x={720} y={900} t="for example" at="s1" />
      </div> : null}
      {/* panel 3 */}
      {S.on('s2') ? <div style={{opacity: S.lin('s2', 10)}}>
        <Tx x={1570} y={236} s={30} c={C.text} w={800} a="c">a line in each leaf</Tx>
        <Svg>
          <line x1={P3.x0} y1={P3.y0} x2={P3.x1} y2={P3.y0} stroke={C.slate} strokeWidth={3} />
          {cloud.map((p, i) => { const [x, y] = p3(p[0], p[1]); return <circle key={i} cx={x} cy={y} r={8} fill={rgba(C.blue, 0.85)} stroke={C.blue} strokeWidth={2} />; })}
          {S.on('23.76s') ? quarter.map((q, i) => {
            const [xa, ya] = p3(q.lo, segY(q, q.lo)), [xb, yb] = p3(q.hi, segY(q, q.hi));
            return <line key={i} x1={xa + 3} y1={ya} x2={xb - 3} y2={yb} stroke={C.green} strokeWidth={6} strokeLinecap="round" opacity={S.lin('23.76s', 8, i * 3)} />;
          }) : null}
          {S.on('23.76s') ? [1, 2, 3].map(i => <line key={'b' + i} x1={p3(i / 4, 0)[0]} y1={P3.y0} x2={p3(i / 4, 0)[0]} y2={P3.y1 - 20} stroke={rgba(C.slate, i === 2 ? 0.5 : 0.5 * (1 - merge))} strokeWidth={2} strokeDasharray="6 6" />) : null}
        </Svg>
        <Pill x={1570} y={880} a="c" s={30} c={C.green} at="31.12s">4 → 2 leaves</Pill>
        {S.on('33.24s') ? half.map((h, i) => { const xm = i ? 0.75 : 0.25; const [x, y] = p3(xm, h.a + h.b * xm); return <Pill key={i} x={x + (i ? 30 : 90)} y={y + (i ? 50 : 40)} a="c" s={24} c={C.text} at="33.24s" d={i * 4}><Mx t="w_m^T x + w_{m0}" /></Pill>; }) : null}
        <Illus x={1330} y={300} at="s2" />
      </div> : null}
    </>
  );
};
