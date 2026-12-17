// Chapters 0 and 1: cold open; likelihoods or boundaries.
import React from 'react';
import {fractalNoise} from '@remotion/effects/fractal-noise';
import {C, FONT, MONO, In, T, H, Svg, Chip, rgba, useS} from '../kit';
import {P, Fx, Illus, Lbl, Txt, lerp, clamp01, V2, Pl, toS, ellipsePath, ODD_A, ODD_B, ODD_LINE, gLin} from './_shared';

// ---------------------------------------------------------------- the odd-shaped classes (recurring element 1)
export const OPL: Pl = {cx: 900, cy: 620, k: 165};
/** End points of a line g(x) = 0 clipped to a y range (units). */
export const lineEnds = (w: V2, b: number, ylo: number, yhi: number, xlo = -10, xhi = 10): [V2, V2] => {
  if (Math.abs(w[0]) > Math.abs(w[1])) return [[-(b + w[1] * ylo) / w[0], ylo], [-(b + w[1] * yhi) / w[0], yhi]];
  return [[xlo, -(b + w[0] * xlo) / w[1]], [xhi, -(b + w[0] * xhi) / w[1]]];
};
export const OddClasses: React.FC<{pl?: Pl; o?: number; line?: number}> = ({pl = OPL, o = 1, line = 0}) => {
  const m = toS(pl);
  const [a, b] = lineEnds(ODD_LINE.w, ODD_LINE.b, -2.2, 2.2);
  const A = m(a), B = m(b), len = Math.hypot(B[0] - A[0], B[1] - A[1]);
  return (
    <g opacity={o}>
      {ODD_A.map((p, i) => <circle key={'a' + i} cx={m(p)[0]} cy={m(p)[1]} r={8} fill={C.amber} />)}
      {ODD_B.map((p, i) => <circle key={'b' + i} cx={m(p)[0]} cy={m(p)[1]} r={8} fill={C.teal} />)}
      {line > 0 ? <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={C.gold} strokeWidth={6} strokeLinecap="round" strokeDasharray={`${len * line} ${len}`} /> : null}
    </g>
  );
};

// ---------------------------------------------------------------- S0001 Draw the line (fractalNoise)
const BLOBS = [{cx: -1.7, cy: 1.25, rx: 0.9, ry: 0.75}, {cx: -1.5, cy: -1.3, rx: 0.9, ry: 0.75}, {cx: 0.25, cy: 0, rx: 0.75, ry: 2.2}];
export const S0001: React.FC = () => {
  const S = useS();
  const m = toS(OPL);
  const tex = S.lin('texture', 20) * (1 - S.lin('line', 16));
  return (
    <>
      {tex > 0.02 ? BLOBS.map((bl, k) => {
        const c = m([bl.cx, bl.cy]), w = bl.rx * OPL.k * 2, h = bl.ry * OPL.k * 2;
        return (
          <div key={k} style={{position: 'absolute', left: c[0] - w / 2, top: c[1] - h / 2, width: w, height: h, opacity: tex * 0.75, WebkitMaskImage: 'radial-gradient(ellipse, black 35%, transparent 70%)', maskImage: 'radial-gradient(ellipse, black 35%, transparent 70%)'}}>
            <Fx w={Math.round(w)} h={Math.round(h)} effects={[fractalNoise({scale: 55, complexity: 6, contrast: 1.4, brightness: -0.1, evolution: S.f * 3, seed: k + 2} as any)]}>
              <div style={{position: 'absolute', inset: 0, background: k < 2 ? C.amber : C.teal}} />
            </Fx>
          </div>
        );
      }) : null}
      <Svg><OddClasses o={S.lin('classes', 14)} line={S.ease('line', 30)} /></Svg>
      <Lbl at="texture" d={20} x={1300} y={330} c={C.slate} s={30}>a density model: all of this</Lbl>
      <Lbl at="line" d={20} x={1300} y={420} c={C.gold} s={30}>a boundary: one line</Lbl>
      <Lbl at="why" x={1300} y={540} c={C.slate} s={34}>densities: hard</Lbl>
      <Lbl at="why" d={20} x={1300} y={600} c={C.gold} s={34}>boundary: easy</Lbl>
      <Illus x={1200} y={250} o={S.lin('classes', 12)} />
    </>
  );
};

// ---------------------------------------------------------------- S0002 What's ahead (ticks on the line)
const TOPICS = ['geometry', 'classes and pairs', 'curves from lines', 'probability', 'one step at a time', 'many classes, many labels', 'order'];
export const S0002: React.FC = () => {
  const S = useS();
  const y = 640, x0 = 120, x1 = 1800;
  return (
    <>
      <Svg>
        <line x1={x0} y1={y} x2={lerp(x0, x1, S.ease('spine', 30))} y2={y} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
        {TOPICS.map((t, i) => { const x = 220 + i * 240, up = i % 2 === 0; return S.on('t' + (i + 1)) ? <line key={t} x1={x} y1={y} x2={x} y2={y + (up ? -40 : 40) * S.sp('t' + (i + 1))} stroke={C.gold} strokeWidth={5} /> : null; })}
      </Svg>
      {TOPICS.map((t, i) => { const x = 220 + i * 240, up = i % 2 === 0; return <Lbl key={t} at={'t' + (i + 1)} d={4} x={x} y={up ? y - 96 : y + 54} c={C.text} s={26} center>{t}</Lbl>; })}
      <In at="t7" d={36} x={0} y={300} w={1920}><T s={100} w={800} center>Draw the Line</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0101 Two ways to classify (two routes)
const ST = [{x: 720, label: 'priors'}, {x: 1000, label: 'class densities'}, {x: 1280, label: "Bayes' rule"}];
export const S0101: React.FC = () => {
  const S = useS();
  const uy = 470, ly = 760, dx0 = 330, dx1 = 1600;
  const tu = S.on('upper') ? clamp01((S.f - S.at('upper', 10)) / 150) : 0;
  const tl = S.on('lower') ? clamp01((S.f - S.at('lower', 10)) / 40) : 0;
  const upX = tu < 1 / 3 ? lerp(dx0, ST[0].x, tu * 3) : tu < 2 / 3 ? lerp(ST[0].x, ST[1].x, tu * 3 - 1) : lerp(ST[1].x, dx1, tu * 3 - 2);
  const dimUp = S.lin('bias', 14) * 0.6;
  const Box: React.FC<{x: number; y: number; t: string}> = ({x, y, t}) => <div style={{position: 'absolute', left: x - 110, top: y - 44, width: 220, height: 88, borderRadius: 16, background: C.panel2, border: `2px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text}}>{t}</div>;
  return (
    <>
      <H color={C.blue}>Two ways to classify</H>
      <div style={{opacity: S.lin('routes', 12)}}>
        <Box x={200} y={615} t="data" />
        <Box x={1730} y={615} t="decision" />
      </div>
      <Svg>
        <g opacity={S.lin('routes', 12) * (1 - dimUp)}>
          <path d={`M310,600 C400,${uy} 500,${uy} ${ST[0].x},${uy} L${ST[2].x},${uy} C1500,${uy} 1560,${uy} 1620,600`} fill="none" stroke={C.slate} strokeWidth={4} />
          {ST.map(s => <circle key={s.label} cx={s.x} cy={uy} r={16} fill={C.panel2} stroke={C.slate} strokeWidth={4} />)}
        </g>
        <path d={`M310,640 C400,${ly} 500,${ly} 700,${ly} L1300,${ly} C1500,${ly} 1560,${ly} 1620,640`} fill="none" stroke={C.gold} strokeWidth={5} opacity={S.lin('routes', 12)} />
        {S.on('upper') && tu < 1 ? <circle cx={upX} cy={uy} r={13} fill={C.slate} /> : null}
        {S.on('lower') && tl < 1 ? <circle cx={lerp(dx0, dx1, tl)} cy={ly} r={13} fill={C.gold} /> : null}
      </Svg>
      {ST.map((s, k) => <Lbl key={s.label} at="upper" d={k * 50} x={s.x} y={uy - 70} c={C.slate} s={26} center o={1 - dimUp}>{s.label}</Lbl>)}
      <Lbl at="lower" x={1000} y={ly - 64} c={C.gold} s={28} center>the boundary</Lbl>
      <Lbl at="upper" d={4} x={330} y={330} c={C.slate} s={26}>likelihood-based</Lbl>
      <Lbl at="lower" d={4} x={330} y={860} c={C.gold} s={26}>discriminant-based</Lbl>
      <Lbl at="bias" d={10} x={1000} y={uy + 40} c={C.dim} s={24} center>assume the shape of the classes</Lbl>
      <Lbl at="bias" d={20} x={1000} y={ly + 40} c={C.gold} s={24} center>assume the shape of the boundary</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0102 Why a straight line (waterfall)
const SEGS = [{t: 'income', v: 3.2, c: C.gold}, {t: 'debts', v: -1.6, c: C.red}, {t: 'years at the address', v: 0.8, c: C.gold}];
export const S0102: React.FC = () => {
  const S = useS();
  const x0 = 260, u = 150, y = 560, thr = 1.8;
  let acc = 0;
  const pl: Pl = {cx: 1500, cy: 800, k: 75}, m = toS(pl);
  const Sh: [[number, number], [number, number]] = [[0.7, 0.45], [0.45, 0.6]];
  return (
    <>
      <H color={C.blue}>Why a straight line</H>
      <In at="formula" x={180} y={260}><T s={40} w={700} mono c={C.text}>g(x) = wᵀx + w₀</T></In>
      <Lbl at="formula" d={20} x={180} y={330} c={C.dim} s={26}>time and memory grow with d</Lbl>
      <Svg>
        {S.on('score') ? <g>
          <line x1={x0} y1={y - 60} x2={x0} y2={y + 150} stroke={C.dim} strokeWidth={3} />
          <line x1={x0 + thr * u} y1={y - 60} x2={x0 + thr * u} y2={y + 150} stroke={C.text} strokeWidth={3} strokeDasharray="8 6" opacity={S.lin('score', 10, 80)} />
          {SEGS.map((s, k) => { const st = acc; acc += s.v; const p = S.ease('score', 22, 10 + k * 22); const a = x0 + st * u, b = x0 + (st + s.v * p) * u; return <rect key={k} x={Math.min(a, b)} y={y + k * 46} width={Math.abs(b - a)} height={36} rx={6} fill={s.c} />; })}
        </g> : null}
      </Svg>
      {SEGS.map((s, k) => { const st = SEGS.slice(0, k).reduce((a, q) => a + q.v, 0); return <Lbl key={s.t} at="score" d={20 + k * 22} x={x0 + Math.max(st, st + s.v) * u + 16} y={y + k * 46 + 2} c={C.dim} s={22}>{s.t}</Lbl>; })}
      <Lbl at="score" d={80} x={x0 + thr * u + 10} y={y - 60} c={C.text} s={22}>threshold</Lbl>
      <Lbl at="score" d={90} x={x0} y={y + 170} c={C.gold} s={26}>score above threshold: approve</Lbl>
      <In at="caveat" x={180} y={830}><Chip color={C.gold} size={24}>if the inputs share a scale, and the others are held fixed</Chip></In>
      <Svg>
        {S.on('gauss') ? <g opacity={S.lin('gauss', 14)}>
          <path d={ellipsePath([-1.2, 0.5], Sh, 1.8, m)} fill={rgba(C.amber, 0.12)} stroke={C.amber} strokeWidth={3} />
          <path d={ellipsePath([1.2, -0.5], Sh, 1.8, m)} fill={rgba(C.teal, 0.12)} stroke={C.teal} strokeWidth={3} />
          {(() => { const det = Sh[0][0] * Sh[1][1] - Sh[0][1] * Sh[1][0], d: V2 = [-2.4, 1.0]; const w: V2 = [(Sh[1][1] * d[0] - Sh[0][1] * d[1]) / det, (-Sh[1][0] * d[0] + Sh[0][0] * d[1]) / det]; const [a, b] = lineEnds(w, 0, -2.1, 2.1); return <line x1={m(a)[0]} y1={m(a)[1]} x2={m(b)[0]} y2={m(b)[1]} stroke={C.gold} strokeWidth={5} />; })()}
        </g> : null}
      </Svg>
      <Lbl at="gauss" d={10} x={1300} y={560} c={C.text} s={26}>shared covariance: the best boundary is straight</Lbl>
      <Lbl at="gauss" d={30} x={1300} y={980} c={C.gold} s={28}>try linear first</Lbl>
      <Illus x={680} y={460} o={S.lin('score', 10)} />
    </>
  );
};
