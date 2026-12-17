// Chapter 5: overlapping classes.
import React from 'react';
import {invert} from '@remotion/effects/invert';
import {saturation} from '@remotion/effects/saturation';
import {C, FONT, MONO, In, H, Svg, Ring, rgba, useS} from '../kit';
import {
  Fx, Illus, Lbl, Txt, lerp, clamp01, toS, Grid, Mark, Sq, SVR, Road, Rod, kerbOf, Plot, sx_, sy_, Axes, pathOf,
  RW, RB, CASES, OX, OR, OSOL, CSOL, CGRID, CBEST, LY, LOSSES, C3, dot, norm, V2, Pl, PL, RING, BOX,
} from './_shared';

const F: React.FC<{x: number; y: number; at: string; d?: number; s?: number; c?: string; children?: React.ReactNode}> = ({x, y, at, d = 0, s = 30, c = C.text, children}) => (
  <Lbl at={at} d={d} x={x} y={y} s={s} c={c} mono>{children}</Lbl>
);
const f2 = (v: number) => v.toFixed(2);

// ---------------------------------------------------------------- S0501 Slack
const SLACK = OSOL.xi.map((v, i) => ({i, v})).filter(o => o.v > 1e-6);
export const S0501: React.FC = () => {
  const S = useS();
  const m = toS(PL);
  const nrm = norm(OSOL.w);
  // the rods leave the plane and stack end to end in a column
  const CX = 940, CB = 900;
  let cum = 0;
  const stack = SLACK.map((o, k) => {
    const A = m(OX[o.i]), B = m(kerbOf(OX[o.i], OR[o.i], OSOL.w, OSOL.b)), L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const y0 = CB - cum; cum += L;
    return {A, B, T0: [CX, y0] as V2, T1: [CX, y0 - L] as V2, p: S.ease('stack', 26, 6 + k * 10)};
  });
  const sumXi = SLACK.reduce((t, o) => t + o.v, 0);
  return (
    <>
      <H at="plane" color={C.red}>Slack</H>
      <Svg>
        <Grid pl={PL} />
        <Road pl={PL} w={OSOL.w} b={OSOL.b} p={S.ease('plane', 30, 20)} />
        {OX.map((x, i) => <Mark key={i} x={x} r={OR[i]} pl={PL} sc={S.sp('plane', 4 + i)} />)}
        {stack.map((s, k) => {
          const g = S.ease('rods', 16, k * 12);
          if (g <= 0) return null;
          const a = [lerp(s.A[0], s.T0[0], s.p), lerp(s.A[1], s.T0[1], s.p)], bb = [lerp(s.B[0], s.T1[0], s.p), lerp(s.B[1], s.T1[1], s.p)];
          const e = [lerp(a[0], bb[0], g), lerp(a[1], bb[1], g)];
          return <line key={k} x1={a[0]} y1={a[1]} x2={e[0]} y2={e[1]} stroke={C.red} strokeWidth={8} strokeLinecap="round" />;
        })}
        {S.on('stack') ? <line x1={CX - 22} y1={CB} x2={CX + 22} y2={CB} stroke={C.dim} strokeWidth={4} opacity={S.lin('stack', 10)} /> : null}
      </Svg>
      <Lbl at="rods" d={70} x={1080} y={530} s={26} mono c={C.red}>{`slacks here: ${[...SLACK].sort((p, q) => q.v - p.v).map(o => f2(o.v)).join(', ')}`}</Lbl>
      {SLACK.map((o, k) => {
        if (o.v < 0.1 || true) return null;
        const A = m(OX[o.i]), B = m(kerbOf(OX[o.i], OR[o.i], OSOL.w, OSOL.b));
        const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
        return <Txt key={k} x={A[0] + (L > 90 ? 20 : 22)} y={A[1] + (OR[o.i] > 0 ? 6 : -44)} s={22} mono c={C.red} o={S.lin('rods', 10, 20 + k * 12) * (1 - S.lin('stack', 10))}>{`ξ = ${f2(o.v)}`}</Txt>;
      })}
      <Lbl at="stack" d={60} x={CX - 60} y={CB - cum - 50} s={26} mono c={C.red}>{`Σ ξᵗ = ${f2(sumXi)}`}</Lbl>
      <F at="rods" d={4} x={1080} y={290}>rᵗ(wᵀxᵗ + w₀) ≥ 1 − ξᵗ,   ξᵗ ≥ 0</F>
      <Lbl at="cases" d={4} x={1080} y={370} s={28} c={C.text}>ξ = 0: no problem</Lbl>
      <Lbl at="cases" d={60} x={1080} y={416} s={28} c={C.gold}>0 &lt; ξ &lt; 1: right side, inside the margin</Lbl>
      <Lbl at="cases" d={130} x={1080} y={462} s={28} c={C.red}>ξ ≥ 1: wrong side, misclassified</Lbl>
      <In at="stack" d={40} x={1080} y={600} from="up">
        <div style={{padding: '18px 28px', borderRadius: 18, background: C.panel, border: `2.5px solid ${C.red}`, color: C.text}}>
          <div style={{color: C.text, fontFamily: MONO, fontSize: 36}}>min 1/2‖w‖² + C Σ ξᵗ</div>
          <div style={{fontFamily: FONT, fontSize: 26, color: C.dim, marginTop: 8}}>soft error Σ ξᵗ: charges the margin too</div>
        </div>
      </In>
      <Illus x={1080} y={960} t={`illustration · C = 1 · ‖w‖ = ${f2(nrm)}`} o={S.lin('plane', 14)} />
    </>
  );
};

// ---------------------------------------------------------------- S0502 Four cases (invert)
const PATCH4 = (() => { const q = toS(PL)(CASES[3].x); return {x: Math.round(q[0] - 80), y: Math.round(q[1] - 80), w: 160, h: 160}; })();
const AR = ['α = 0', '0 ≤ α ≤ C', 'α = C', 'α = C'];
const ALV = [0, 0.5, 1, 1];
export const S0502: React.FC = () => {
  const S = useS();
  const m = toS(PL);
  const keys = ['a', 'b', 'c', 'd'];
  const inv = S.ease('d', 16, 20);
  const plane = (patch: boolean) => (
    <>
      <Grid pl={PL} labels={!patch} />
      <Road pl={PL} w={RW} b={RB} />
      {CASES.map((c, i) => (S.on(keys[i]) || patch ? <Sq key={i} x={c.x} pl={PL} sc={patch ? 1 : S.sp(keys[i], 2)} /> : null))}
    </>
  );
  return (
    <>
      <H at="a" color={C.red}>Four cases</H>
      <Svg>{plane(false)}</Svg>
      {S.on('d') ? (
        <div style={{color: C.text, position: 'absolute', left: 0, top: 0, opacity: S.lin('d', 8, 10)}}>
          <Fx x={PATCH4.x} y={PATCH4.y} w={PATCH4.w} h={PATCH4.h} effects={inv > 0.01 ? [invert({amount: inv})] : []}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 18, overflow: 'hidden', background: C.bg, color: C.text}}>
              <svg width={PATCH4.w} height={PATCH4.h} viewBox={`${PATCH4.x} ${PATCH4.y} ${PATCH4.w} ${PATCH4.h}`}>{plane(true)}</svg>
            </div>
          </Fx>
        </div>
      ) : null}
      {CASES.map((c, i) => { const q = m(c.x); return <Txt key={i} x={q[0] + (i === 3 ? 90 : 22)} y={q[1] + (i === 3 ? -20 : -50)} s={26} c={C.text} o={S.lin(keys[i], 10, 6)}>{c.t}</Txt>; })}
      {CASES.map((c, i) => (
        <Lbl key={i} at={keys[i]} d={8} x={1000} y={290 + i * 52} s={28} mono c={i === 3 ? C.red : C.text}>
          {`${c.t} g = ${c.g.toFixed(1)} · ξ = ${c.xi === 0 ? '0' : c.xi.toFixed(1)} · ${AR[i]}`}
        </Lbl>
      ))}
      <Lbl at="a" d={30} x={1000} y={504} s={24} c={C.dim}>(a) beyond · (b) on the margin · (c) inside · (d) wrong side</Lbl>
      {S.on('box') ? (
        <Svg>
          <g opacity={S.lin('box', 12)}>
            <rect x={1110} y={600} width={690} height={250} rx={16} fill={rgba(C.violet, 0.07)} stroke={C.violet} strokeWidth={4} />
            <text x={1090} y={858} textAnchor="end" fill={C.violet} fontFamily={MONO} fontSize={28}>0</text>
            <text x={1090} y={610} textAnchor="end" fill={C.violet} fontFamily={MONO} fontSize={28}>C</text>
          </g>
        </Svg>
      ) : null}
      {CASES.map((c, i) => {
        const p = S.sp('box', 14 + i * 8);
        const y = lerp(796, 612, ALV[i]);
        return p > 0.01 ? (
          <div key={i} style={{position: 'absolute', left: 1124 + i * 168, top: y - 40 * (1 - p), opacity: clamp01(p), width: 162, boxSizing: 'border-box', textAlign: 'center', padding: '6px 0', borderRadius: 10, background: C.panel2, border: `2px solid ${C.violet}`, fontFamily: MONO, fontSize: 19, color: C.text, whiteSpace: 'nowrap'}}>
            {c.t} {AR[i]}
          </div>
        ) : null;
      })}
      <Lbl at="box" d={60} x={1000} y={548} s={26} c={C.violet}>support vectors: (b), (c), (d); w₀ from 0 &lt; α &lt; C</Lbl>
      <F at="bound" d={10} x={1000} y={900} s={30}>E[P(error)] ≤ E[# support vectors] / N</F>
      <Illus x={1700} y={960} o={S.lin('a', 14)} />
    </>
  );
};

// ---------------------------------------------------------------- S0503 Hinge loss
const PLOT: Plot = {x: 200, y: 290, w: 960, h: 620};
const YLO = -2, YHI = 2, LHI = 9.4;
const COL = [C.slate, C.gold, C.red, C.violet];
const CUE = ['c01', 'chinge', 'csq', 'cxent'];
const lossPath = (k: number) => {
  if (k === 0) {
    const a = [sx_(PLOT, -2, YLO, YHI), sy_(PLOT, 1, 0, LHI)], b = [sx_(PLOT, 0, YLO, YHI), sy_(PLOT, 1, 0, LHI)], c = [sx_(PLOT, 0, YLO, YHI), sy_(PLOT, 0, 0, LHI)], d = [sx_(PLOT, 2, YLO, YHI), sy_(PLOT, 0, 0, LHI)];
    return `M${a}L${b}L${c}L${d}`;
  }
  return pathOf(PLOT, LOSSES[k].f, YLO, YHI, 0, LHI, 200, YLO, YHI);
};
export const S0503: React.FC = () => {
  const S = useS();
  // the probe: five stops, 42 frames apart, sliding for 20 frames between them
  const st = S.on('probe') ? Math.min(4, (S.f - S.at('probe')) / 42) : -1;
  const si = Math.floor(st), fr = st - si;
  const yv = st < 0 ? YLO : si >= 4 ? LY[4] : lerp(LY[si], LY[si + 1], clamp01((fr * 42 - 22) / 20));
  const stop = st >= 0 && (si >= 4 || fr * 42 <= 22) ? Math.min(4, si) : -1;
  const px = sx_(PLOT, yv, YLO, YHI);
  return (
    <>
      <H at="c01" color={C.gold}>Hinge loss</H>
      <Svg>
        <Axes p={PLOT} yl="loss" />
        <text x={PLOT.x + PLOT.w / 2} y={PLOT.y + PLOT.h + 84} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={26}>output y (label r = +1)</text>
        {[-2, -1, 0, 1, 2].map(v => <g key={v}><line x1={sx_(PLOT, v, YLO, YHI)} y1={PLOT.y + PLOT.h} x2={sx_(PLOT, v, YLO, YHI)} y2={PLOT.y + PLOT.h + 10} stroke={C.dim} strokeWidth={3} /><text x={sx_(PLOT, v, YLO, YHI)} y={PLOT.y + PLOT.h + 40} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>{v}</text></g>)}
        {[1, 3, 5, 7, 9].map(v => <g key={v}><line x1={PLOT.x - 10} y1={sy_(PLOT, v, 0, LHI)} x2={PLOT.x + PLOT.w} y2={sy_(PLOT, v, 0, LHI)} stroke={rgba(C.line, 0.6)} strokeWidth={1.5} /><text x={PLOT.x - 18} y={sy_(PLOT, v, 0, LHI) + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={22}>{v}</text></g>)}
        {[0, 1, 2, 3].map(k => <path key={k} d={lossPath(k)} fill="none" stroke={COL[k]} strokeWidth={k === 1 ? 7 : 5} strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - S.ease(CUE[k], 40, 4)} />)}
        {st >= 0 ? <line x1={px} y1={PLOT.y - 10} x2={px} y2={PLOT.y + PLOT.h} stroke={C.text} strokeWidth={3} strokeDasharray="6 6" opacity={S.lin('probe', 8)} /> : null}
        {stop >= 0 ? LOSSES.map((L, k) => <circle key={k} cx={px} cy={sy_(PLOT, L.f(LY[stop]), 0, LHI)} r={9} fill={COL[k]} stroke={C.bg} strokeWidth={3} />) : null}
        {S.on('two') ? (() => { const q = [sx_(PLOT, 2, YLO, YHI), sy_(PLOT, 1, 0, LHI)]; return <g opacity={S.lin('two', 10, 20)}><line x1={q[0]} y1={q[1]} x2={q[0] - 50} y2={q[1] - 80} stroke={C.red} strokeWidth={3} /><rect x={q[0] - 82} y={q[1] - 128} width={60} height={52} rx={10} fill={C.red} /><text x={q[0] - 52} y={q[1] - 89} textAnchor="middle" fill={C.bg} fontFamily={FONT} fontWeight={800} fontSize={36}>?</text></g>; })() : null}
      </Svg>
      <F at="chinge" d={20} x={1300} y={290} s={28} c={C.gold}>hinge = 0 if yr ≥ 1</F>
      <F at="chinge" d={40} x={1300} y={334} s={28} c={C.gold}>       1 − yr otherwise</F>
      {LOSSES.map((L, k) => <Lbl key={k} at={CUE[k]} d={10} x={1300 + (k % 2) * 270} y={400 + Math.floor(k / 2) * 44} s={26} c={COL[k]}>{['0/1', 'hinge', 'squared', 'cross-entropy'][k]}</Lbl>)}
      {/* readout table: a row per stop the probe has reached */}
      <div style={{position: 'absolute', left: 1300, top: 520, fontFamily: MONO, fontSize: 24, color: C.text, opacity: S.lin('probe', 10)}}>
        <div style={{color: C.text, display: 'grid', gridTemplateColumns: '80px 90px 100px 100px 100px', rowGap: 6}}>
          {['y', '0/1', 'hinge', 'sq', 'x-ent'].map((h, k) => <div key={h} style={{color: k ? COL[k - 1] : C.dim}}>{h}</div>)}
          {LY.map((y, i) => (st >= i ? (
            <React.Fragment key={i}>
              <div style={{color: C.dim}}>{y}</div>
              {LOSSES.map((L, k) => <div key={k} style={{color: COL[k], fontWeight: stop === i ? 700 : 400, textDecoration: S.on('two') && i === 4 && (k === 1 || k === 2) ? 'underline' : 'none'}}>{String(L.vals[i])}</div>)}
            </React.Fragment>
          ) : null))}
        </div>
      </div>
      <Lbl at="two" d={30} x={1300} y={800} s={26} c={C.red}>squared: y = 2 costs 1, as much as y = 0</Lbl>
      <Lbl at="two" d={60} x={1300} y={842} s={26} c={C.gold}>hinge: 0</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0504 Choosing C (saturation)
const PLC: Pl = {cx: 170, cy: 930, k: 86};
const DIAL = {x: 1300, y: 610, r: 200};
const angOf = (l: number) => Math.PI * (1 - (l + 3) / 6); // logC -3 at the left, 3 at the right
const solAt = (l: number) => {
  const t = clamp01((l + 3) / 6) * (CGRID.length - 1), i0 = Math.min(CGRID.length - 2, Math.floor(t)), fr = t - i0;
  const A = CSOL[i0], B = CSOL[i0 + 1];
  return {w: [lerp(A.w[0], B.w[0], fr), lerp(A.w[1], B.w[1], fr)] as V2, b: lerp(A.b, B.b, fr), near: CSOL[Math.round(t)]};
};
const VC = {x: 1020, y: 790, w: 680, h: 150, lo: 0.94, hi: 0.99};
export const S0504: React.FC = () => {
  const S = useS();
  const m = toS(PLC);
  const best = CGRID[CBEST];
  const l = !S.on('up') ? 0 : !S.on('down') ? lerp(0, 3, S.ease('up', 150, 10)) : !S.on('cv') ? lerp(3, -3, S.ease('down', 200, 10)) : lerp(-3, best, S.ease('cv', 40, 80));
  const sol = solAt(l);
  const sat = lerp(0.08, 1.7, (l + 3) / 6);
  const g = (x: V2) => dot(sol.w, x) + sol.b;
  const slack = OX.map((x, i) => Math.max(0, 1 - OR[i] * g(x)));
  const click = S.on('cv') ? S.sp('cv', 122, {damping: 9}) : 0;
  const a = angOf(l);
  const clipId = 'plc';
  const [bx0, by0] = m([BOX[0], BOX[3]]), [bx1, by1] = m([BOX[2], BOX[1]]);
  return (
    <>
      <H at="trade" color={C.red}>Choosing C</H>
      <Svg>
        <defs><clipPath id={clipId}><rect x={bx0} y={by0} width={bx1 - bx0} height={by1 - by0} /></clipPath></defs>
        <Grid pl={PLC} />
        <Road pl={PLC} w={sol.w} b={sol.b} />
        {OX.map((x, i) => (slack[i] > 1e-6 ? null : <Mark key={i} x={x} r={OR[i]} pl={PLC} />))}
        {OX.map((x, i) => <SVR key={'r' + i} x={x} pl={PLC} r={20} p={sol.near.a[i] > 1e-6 * Math.min(1, sol.near.C) ? 1 : 0} />)}
      </Svg>
      <Fx w={1000} h={1080} effects={[saturation({amount: sat})]}>
        <svg width={1000} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <defs><clipPath id={clipId + 'f'}><rect x={bx0} y={by0} width={bx1 - bx0} height={by1 - by0} /></clipPath></defs>
          <g clipPath={`url(#${clipId}f)`}>
            {OX.map((x, i) => (slack[i] > 1e-6 ? <Rod key={i} x={x} r={OR[i]} w={sol.w} b={sol.b} pl={PLC} lw={6} /> : null))}
            {OX.map((x, i) => (slack[i] > 1e-6 ? <Mark key={'m' + i} x={x} r={OR[i]} pl={PLC} /> : null))}
          </g>
        </svg>
      </Fx>
      <Svg>
        <path d={`M${DIAL.x - DIAL.r},${DIAL.y} A${DIAL.r},${DIAL.r} 0 0 1 ${DIAL.x + DIAL.r},${DIAL.y}`} fill="none" stroke={C.line} strokeWidth={14} strokeLinecap="round" />
        {[-3, -2, -1, 0, 1, 2, 3].map(v => { const t = angOf(v); return <line key={v} x1={DIAL.x + (DIAL.r - 22) * Math.cos(t)} y1={DIAL.y - (DIAL.r - 22) * Math.sin(t)} x2={DIAL.x + (DIAL.r + 8) * Math.cos(t)} y2={DIAL.y - (DIAL.r + 8) * Math.sin(t)} stroke={C.dim} strokeWidth={4} />; })}
        <line x1={DIAL.x} y1={DIAL.y} x2={DIAL.x + (DIAL.r - 34) * Math.cos(a)} y2={DIAL.y - (DIAL.r - 34) * Math.sin(a)} stroke={C.red} strokeWidth={8} strokeLinecap="round" />
        <circle cx={DIAL.x} cy={DIAL.y} r={16} fill={C.red} />
        {S.on('cv') ? (
          <g opacity={S.lin('cv', 12)}>
            <rect x={VC.x} y={VC.y} width={VC.w} height={VC.h} fill="none" stroke={C.line} strokeWidth={2} />
            <path d={CSOL.map((s, i) => `${i ? 'L' : 'M'}${(VC.x + (VC.w * i) / (CSOL.length - 1)).toFixed(1)},${(VC.y + VC.h - ((s.acc - VC.lo) / (VC.hi - VC.lo)) * VC.h).toFixed(1)}`).join('')}
              fill="none" stroke={C.green} strokeWidth={4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - S.ease('cv', 60, 10)} />
            {click > 0.01 ? <circle cx={VC.x + (VC.w * CBEST) / (CSOL.length - 1)} cy={VC.y + VC.h - ((CSOL[CBEST].acc - VC.lo) / (VC.hi - VC.lo)) * VC.h} r={11 * click} fill={C.gold} /> : null}
          </g>
        ) : null}
      </Svg>
      {[-3, -2, -1, 0, 1, 2, 3].map(v => { const t = angOf(v); return <Txt key={v} x={DIAL.x + (DIAL.r + 46) * Math.cos(t) - 40} y={DIAL.y - (DIAL.r + 46) * Math.sin(t) - 16} width={80} center s={22} mono c={C.dim}>{`10${['⁻³', '⁻²', '⁻¹', '⁰', '¹', '²', '³'][v + 3]}`}</Txt>; })}
      <Txt x={DIAL.x} y={DIAL.y + 30} center width={560} s={24} c={C.dim} o={S.lin('trade', 10)}>C: shown 10⁻³ … 10³ (search 10⁻⁶ … 10⁶)</Txt>
      <Txt x={1000} y={290} s={28} mono o={S.lin('trade', 10)}>{`C = ${(10 ** l) < 0.01 ? (10 ** l).toExponential(1) : (10 ** l) < 10 ? (10 ** l).toFixed(2) : Math.round(10 ** l)}`}</Txt>
      <Txt x={1360} y={290} s={28} mono c={C.text} o={S.lin('trade', 10)}>{`support vectors ${sol.near.nsv}/24`}</Txt>
      <Txt x={1360} y={334} s={28} mono c={C.gold} o={S.lin('trade', 10)}>{`margin ${(2 / norm(sol.w)).toFixed(2)}`}</Txt>
      <Lbl at="up" d={60} x={1000} y={680} s={26} c={C.red}>up: slack is expensive, overfitting</Lbl>
      <Lbl at="down" d={60} x={1000} y={720} s={26} c={C.slate}>down: errors are cheap, underfitting</Lbl>
      <Lbl at="cv" d={10} x={VC.x} y={VC.y + VC.h + 12} s={22} c={C.green}>validation accuracy (94 % – 99 %)</Lbl>
      <Lbl at="cv" d={130} x={VC.x + 400} y={VC.y - 40} s={24} c={C.gold} mono>{`best C = ${10 ** best}: ${(CSOL[CBEST].acc * 100).toFixed(0)} %`}</Lbl>
      <Illus x={170} y={990} t="illustration: 24 examples, 300 for validation" o={S.lin('trade', 14)} />
    </>
  );
};

// ---------------------------------------------------------------- S0505 Pause: which case?
const AX = {x0: 160, y: 640, k: 320};
const ax = (v: number) => AX.x0 + AX.k * v;
const CH = [
  ['g = 2', 'ξ = 0', 'α = 0'],
  ['g = 1', 'ξ = 0', '0 ≤ α ≤ C'],
  ['g = 0.5', 'ξ = 0.5', 'α = C'],
  ['g = −1', 'ξ = 2', 'α = C'],
];
export const S0505: React.FC = () => {
  const S = useS();
  const at = ['a1', 'a2', 'a3', 'a4'];
  return (
    <>
      <H at="q" color={C.amber}>Pause: which case?</H>
      <Svg>
        <g opacity={S.lin('q', 12)}>
          <rect x={ax(1)} y={AX.y - 110} width={ax(3) - ax(1)} height={220} fill={rgba(C.gold, 0.1)} />
          <line x1={ax(0) - 20} y1={AX.y} x2={ax(5) + 30} y2={AX.y} stroke={C.dim} strokeWidth={4} />
          {[0, 1, 2, 3, 4, 5].map(v => <g key={v}><line x1={ax(v)} y1={AX.y - 10} x2={ax(v)} y2={AX.y + 10} stroke={C.dim} strokeWidth={3} /><text x={ax(v)} y={AX.y + 44} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>{v}</text></g>)}
          <text x={ax(5) + 40} y={AX.y + 8} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={28}>x₁</text>
          {[1, 3].map(v => <line key={v} x1={ax(v)} y1={AX.y - 110} x2={ax(v)} y2={AX.y + 110} stroke={C.slate} strokeWidth={3.5} strokeDasharray="14 11" />)}
          <line x1={ax(2)} y1={AX.y - 120} x2={ax(2)} y2={AX.y + 120} stroke={C.gold} strokeWidth={6} />
        </g>
        {C3.map((c, i) => { const s = 30, X = ax(c.x1); return <rect key={i} x={X - s / 2} y={AX.y - s / 2} width={s} height={s} rx={4} fill={C.teal} stroke={rgba('#000000', 0.35)} strokeWidth={2} opacity={S.lin('q', 10, 20 + i * 6)} />; })}
        {C3.map((c, i) => (i > 0 ? <circle key={i} cx={ax(c.x1)} cy={AX.y} r={26} fill="none" stroke="#fff" strokeWidth={4} opacity={S.lin('a4', 12, 70 + i * 8)} /> : null))}
      </Svg>
      <Txt x={ax(2)} y={AX.y - 160} center width={300} s={26} mono c={C.gold} o={S.lin('q', 12)}>g = x₁ − 2</Txt>
      <Lbl at="q" d={20} x={160} y={300} s={32}>Class +1 examples at x₁ = 4, 3, 2.5 and 1.</Lbl>
      <Lbl at="q" d={40} x={160} y={348} s={32}>For each: its slack ξ, and what can α be?</Lbl>
      {C3.map((c, i) => {
        const row = i % 2, X = ax(c.x1);
        return S.on(at[i]) ? (
          <In key={i} at={at[i]} d={4} x={X - 92} y={row ? AX.y - 236 : AX.y + 130} w={184} from={row ? 'down' : 'up'}>
            <div style={{boxSizing: 'border-box', width: 184, padding: '8px 6px', borderRadius: 12, background: C.panel, border: `2px solid ${i === 0 ? C.slate : C.violet}`, textAlign: 'center', fontFamily: MONO, fontSize: 22, lineHeight: 1.35, color: C.text}}>
              {CH[i].map((t, k) => <div key={k} style={{color: k === 1 && c.xi > 0 ? C.red : k === 2 ? C.violet : C.text}}>{t}</div>)}
            </div>
          </In>
        ) : null;
      })}
      <Lbl at="a4" d={90} x={160} y={940} s={28} c={C.text}>the slacks are the hinge losses: 0, 0, 0.5, 2</Lbl>
      <Ring x={RING.x} y={RING.y} />
    </>
  );
};
void [Rod, PL];
