// Chapters 4 and 5: from boundary to probability; gradient descent.
import React from 'react';
import {curves} from '@remotion/effects/curves';
import {radialProgressiveBlur} from '@remotion/effects/radial-progressive-blur';
import {C, FONT, MONO, In, T, H, Svg, Chip, rgba, useS} from '../kit';
import {P, Fx, Illus, Lbl, Txt, lerp, clamp01, V2, Pl, toS, ellipsePath, SHARED, G_MU, PLUG, sig, GD2, GD1} from './_shared';
import {lineEnds} from './a';

// ---------------------------------------------------------------- S0401 Gaussians give a line
const GPL: Pl = {cx: 560, cy: 620, k: 150};
const PS = {x: 1280, y0: 840, y1: 380}, LO = {x: 1600, y0: 840, y1: 380};
const pY = (p: number) => PS.y0 - p * (PS.y0 - PS.y1), lY = (l: number) => LO.y0 - ((l + 4) / 8) * (LO.y0 - LO.y1);
export const S0401: React.FC = () => {
  const S = useS();
  const m = toS(GPL);
  const [a, b] = lineEnds(PLUG.w, PLUG.b, -1.9, 2.4, -3.4, 3.4);
  const t = S.on('logodds') ? clamp01((S.f - S.at('logodds', 20)) / 120) : 0;
  const pm = lerp(0.12, 0.88, t), lm = Math.log(pm / (1 - pm));
  return (
    <>
      <H color={C.violet}>Gaussians give a line</H>
      <Svg>
        {G_MU.map((mu, k) => [0.6, 1.2, 1.8].map(c => <path key={`${k}_${c}`} d={ellipsePath(mu, SHARED, c, m)} fill="none" stroke={[C.amber, C.teal][k]} strokeWidth={c === 1.8 ? 3 : 1.8} opacity={S.lin('ellipses', 12) * (c === 1.8 ? 1 : 0.55)} />))}
        <line x1={m(a)[0]} y1={m(a)[1]} x2={m(b)[0]} y2={m(b)[1]} stroke={C.gold} strokeWidth={5} strokeDasharray={`${1200 * S.ease('ellipses', 30, 40)} 1200`} />
        {S.on('logodds') ? <g opacity={S.lin('logodds', 12)}>
          <line x1={PS.x} y1={PS.y0} x2={PS.x} y2={PS.y1} stroke={C.violet} strokeWidth={4} />
          <line x1={LO.x} y1={LO.y0} x2={LO.x} y2={LO.y1} stroke={C.slate} strokeWidth={4} />
          {[0.12, 0.5, 0.88].map(p => <g key={p}>
            <line x1={PS.x} y1={pY(p)} x2={LO.x} y2={lY(Math.log(p / (1 - p)))} stroke={rgba(C.dim, 0.5)} strokeWidth={2} strokeDasharray="5 6" />
            <text x={PS.x - 16} y={pY(p) + 8} textAnchor="end" fill={C.violet} fontFamily={MONO} fontSize={24}>{p}</text>
            <text x={LO.x + 16} y={lY(Math.log(p / (1 - p))) + 8} fill={C.slate} fontFamily={MONO} fontSize={24}>{Math.log(p / (1 - p)).toFixed(0)}</text>
          </g>)}
          <circle cx={PS.x} cy={pY(pm)} r={11} fill={C.violet} />
          <circle cx={LO.x} cy={lY(lm)} r={11} fill={C.slate} />
          <line x1={PS.x} y1={pY(pm)} x2={LO.x} y2={lY(lm)} stroke={C.gold} strokeWidth={3} />
        </g> : null}
      </Svg>
      <In at="ellipses" d={50} x={140} y={930} w={1100}><T s={22} w={700} mono c={C.text}>w = Σ⁻¹(μ₁ − μ₂),  w₀ = −(1/2)(μ₁ + μ₂)ᵀΣ⁻¹(μ₁ − μ₂) + log P(C₁)/P(C₂)</T></In>
      <Lbl at="logodds" x={PS.x - 70} y={PS.y1 - 60} c={C.violet} s={24}>posterior y</Lbl>
      <Lbl at="logodds" x={LO.x - 50} y={LO.y1 - 60} c={C.slate} s={24}>log odds</Lbl>
      <Lbl at="logit" x={1240} y={900} c={C.text} s={28} mono>logit: log(y / (1 − y)) = wᵀx + w₀</Lbl>
      <Illus x={900} y={260} o={S.lin('ellipses', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0402 The sigmoid (curves)
const SPX = {x0: 260, x1: 1360};
const sx = (a: number) => SPX.x0 + ((a + 6) / 12) * (SPX.x1 - SPX.x0), sy = (y: number) => 640 - y * 300;
export const S0402: React.FC = () => {
  const S = useS();
  const amt = S.ease('squash', 40);
  const mk = S.on('two') ? S.ease('two', 30) : 0;
  return (
    <>
      <H color={C.violet}>The sigmoid</H>
      <div style={{position: 'absolute', left: SPX.x0, top: 740, width: SPX.x1 - SPX.x0, height: 110, borderRadius: 12, overflow: 'visible', opacity: S.lin('strip', 12)}}>
        <Fx w={SPX.x1 - SPX.x0} h={110} effects={[curves({points: [[0, 0], [0.32, 0.03], [0.5, 0.5], [0.68, 0.97], [1, 1]], interpolation: 'smooth', amount: amt} as any)]}>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(to right, #000000, #ffffff)'}} />
        </Fx>
      </div>
      <Svg>
        {S.on('curve') ? <g opacity={S.lin('curve', 12)}>
          <line x1={SPX.x0} y1={sy(0)} x2={SPX.x1} y2={sy(0)} stroke={C.dim} strokeWidth={2} />
          <line x1={SPX.x0} y1={sy(1)} x2={SPX.x1} y2={sy(1)} stroke={rgba(C.dim, 0.5)} strokeWidth={2} strokeDasharray="6 6" />
          <line x1={SPX.x0} y1={sy(0.5)} x2={SPX.x1} y2={sy(0.5)} stroke={rgba(C.dim, 0.5)} strokeWidth={2} strokeDasharray="6 6" />
          <line x1={sx(0)} y1={sy(0) + 10} x2={sx(0)} y2={sy(1) - 10} stroke={C.dim} strokeWidth={2} />
          <path d={Array.from({length: 121}, (_, i) => { const a = -6 + i * 0.1; return `${i ? 'L' : 'M'}${sx(a).toFixed(1)},${sy(sig(a)).toFixed(1)}`; }).join('')} fill="none" stroke={C.violet} strokeWidth={5} strokeDasharray={`${2000 * S.ease('curve', 30)} 2000`} />
        </g> : null}
        {S.on('two') ? <g>
          <line x1={sx(2)} y1={sy(0)} x2={sx(2)} y2={sy(sig(2) * mk)} stroke={C.gold} strokeWidth={3} strokeDasharray="6 5" />
          <circle cx={sx(2)} cy={sy(sig(2) * mk)} r={11} fill={C.gold} />
        </g> : null}
      </Svg>
      <Lbl at="strip" d={6} x={SPX.x0} y={862} c={C.dim} s={24}>{amt > 0.5 ? 'after the sigmoid: a probability' : 'the discriminant: any number'}</Lbl>
      <Lbl at="strip" d={10} x={SPX.x0 - 30} y={700} c={C.dim} s={22} mono>−</Lbl>
      <Lbl at="strip" d={10} x={SPX.x1 + 10} y={700} c={C.dim} s={22} mono>+</Lbl>
      <Lbl at="strip" d={20} x={1400} y={320} c={C.text} s={23} mono>y = 1 / (1 + exp(−(wᵀx + w₀)))</Lbl>
      <Lbl at="curve" d={20} x={1400} y={400} c={C.violet} s={26}>g(x) &gt; 0  ⇔  y &gt; 0.5</Lbl>
      <Lbl at="curve" d={30} x={sx(0) + 10} y={sy(0.5) - 40} c={C.dim} s={22} mono>0.5</Lbl>
      <Lbl at="two" d={30} x={sx(2) + 20} y={sy(sig(2)) - 46} c={C.gold} s={26} mono>log odds 2 → 0.88</Lbl>
      <Lbl at="two" d={40} x={1400} y={480} c={C.gold} s={26}>odds about 7.4 to 1</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0501 Downhill, one step at a time (radialProgressiveBlur)
const BPL = {x0: 140, y0: 270, w: 1000, h: 620};
const bx = (x: number) => BPL.x0 + ((x + 3.5) / 9.5) * BPL.w, byy = (y: number) => BPL.y0 + BPL.h - ((y + 0.6) / 4) * BPL.h;
const PX = (w: number) => 200 + ((w + 4) / 14) * 1000, PY = (e: number) => 900 - e * 11;
export const S0501: React.FC = () => {
  const S = useS();
  const k = S.on('steps') ? Math.min(GD2.length - 1, Math.floor((S.f - S.at('steps', 10)) / 14)) : 0;
  const cur = GD2[Math.max(0, k)];
  const mapO = S.lin('map', 12) * (1 - S.lin('sizes', 14));
  const seq = S.on('sizes') ? Math.min(2, Math.floor((S.f - S.at('sizes', 10)) / 110)) : -1;
  const stepIn = (j: number) => (S.on('sizes') ? clamp01((S.f - S.at('sizes', 10 + j * 110)) / 90) : 0);
  const map = (
    <svg width={BPL.w} height={BPL.h} style={{position: 'absolute', left: 0, top: 0}}>
      <rect width={BPL.w} height={BPL.h} fill={C.bg} />
      <g transform={`translate(${-BPL.x0} ${-BPL.y0})`}>
        {[0.5, 2, 5, 10, 18, 30, 45, 65].map(c => <ellipse key={c} cx={bx(3)} cy={byy(1)} rx={(Math.sqrt(c) / 9.5) * BPL.w} ry={(Math.sqrt(c) / 2 / 4) * BPL.h} fill="none" stroke={rgba(C.slate, 0.55)} strokeWidth={2} />)}
        <circle cx={bx(3)} cy={byy(1)} r={7} fill={C.slate} />
        {GD2.slice(0, k + 1).map((p, i) => <g key={i}>
          {i ? <line x1={bx(GD2[i - 1][0])} y1={byy(GD2[i - 1][1])} x2={bx(p[0])} y2={byy(p[1])} stroke={rgba(C.gold, 0.6)} strokeWidth={3} /> : null}
          <ellipse cx={bx(p[0])} cy={byy(p[1])} rx={9} ry={6} fill={C.gold} transform={`rotate(-30 ${bx(p[0])} ${byy(p[1])})`} />
        </g>)}
      </g>
    </svg>
  );
  const c = [(bx(cur[0]) - BPL.x0) / BPL.w, (byy(cur[1]) - BPL.y0) / BPL.h];
  return (
    <>
      <H color={C.blue}>Downhill, one step at a time</H>
      {mapO > 0.01 ? <div style={{position: 'absolute', left: BPL.x0, top: BPL.y0, opacity: mapO}}>
        {S.on('steps') ? <Fx w={BPL.w} h={BPL.h} effects={[radialProgressiveBlur({center: c, width: 0.5, height: 0.8, start: 0.15, startBlur: 0, endBlur: 18} as any)]}>{map}</Fx> : map}
      </div> : null}
      {S.on('sizes') ? <Svg>
        <g opacity={S.lin('sizes', 12)}>
          <line x1={PX(-4)} y1={PY(0)} x2={PX(10)} y2={PY(0)} stroke={C.dim} strokeWidth={2} />
          <path d={Array.from({length: 141}, (_, i) => { const w = -4 + i * 0.1; return `${i ? 'L' : 'M'}${PX(w).toFixed(1)},${PY((w - 3) ** 2).toFixed(1)}`; }).join('')} fill="none" stroke={C.slate} strokeWidth={4} />
          {[-4, -2, 0, 2, 3, 4, 6, 8, 10].map(v => <text key={v} x={PX(v)} y={PY(0) + 34} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={20}>{v}</text>)}
        </g>
        {GD1.map((tr, j) => { if (j > seq) return null; const n = Math.round(stepIn(j) * 8); const col = [C.green, C.gold, C.red][j]; return <g key={j} opacity={j < seq ? 0.35 : 1}>
          {tr.slice(0, n + 1).map((w, i) => <g key={i}>
            {i ? <line x1={PX(tr[i - 1])} y1={PY((tr[i - 1] - 3) ** 2)} x2={PX(w)} y2={PY((w - 3) ** 2)} stroke={col} strokeWidth={3} /> : null}
            <circle cx={PX(w)} cy={PY((w - 3) ** 2)} r={8} fill={col} />
          </g>)}
        </g>; })}
      </Svg> : null}
      <Lbl at="map" d={10} x={1220} y={300} c={C.text} s={28} mono>w ← w − η ∂E/∂w</Lbl>
      <Lbl at="steps" d={20} x={1220} y={360} c={C.gold} s={26}>η: the step size</Lbl>
      <Lbl at="steps" d={60} x={1220} y={410} c={C.dim} s={24}>it sees only the slope where it stands:</Lbl>
      <Lbl at="steps" d={66} x={1220} y={444} c={C.dim} s={24}>the nearest minimum, maybe only local</Lbl>
      {[0, 1, 2].map(j => <Lbl key={j} at="sizes" d={10 + j * 110} x={1220} y={540 + j * 52} c={[C.green, C.gold, C.red][j]} s={26} mono>{['η = 0.05: crawls, 1.71 after 8', 'η = 0.45: at 3 in 4 steps', 'η = 1.05: diverges'][j]}</Lbl>)}
      {['second-order', 'conjugate gradient', 'annealing', 'genetic'].map((t, k) => <In key={t} at="others" d={k * 6} x={1220 + (k % 2) * 300} y={760 + Math.floor(k / 2) * 56}><Chip color={C.slate} size={22}>{t}</Chip></In>)}
      <Illus x={980} y={220} />
    </>
  );
};
