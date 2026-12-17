// Chapters 6 and 7: a second dial; close.
import React from 'react';
import {lut} from '@remotion/effects/lut';
import {C, FONT, MONO, In, H, Svg, rgba, useS} from '../kit';
import {
  Fx, Illus, Lbl, Txt, lerp, clamp01, toS, Grid, Mark, SVR, Road, Rod, cube,
  RX, RR, RW, RB, OX, OR, OSOL, CSOL, NUS, NUPICK, V2, Pl, PL,
} from './_shared';

// ---------------------------------------------------------------- S0601 nu-SVM (lut)
/** A warm, sepia-leaning grade: the same scene in a different palette. */
const SEPIA = cube(9, (r, g, b) => {
  const sr = 0.393 * r + 0.769 * g + 0.189 * b, sg = 0.349 * r + 0.686 * g + 0.168 * b, sb = 0.272 * r + 0.534 * g + 0.131 * b;
  return [lerp(r, sr, 0.8), lerp(g, sg, 0.8), lerp(b, sb, 0.8)];
}, 'sepia');
const PLN: Pl = {cx: 170, cy: 930, k: 86};
const ND = {x: 1300, y: 690, r: 170};
const nuAng = (v: number) => Math.PI * (1 - v);
export const S0601: React.FC = () => {
  const S = useS();
  const m = toS(PLN);
  const step = !S.on('turn') ? -1 : [0, 1, 2].filter(k => S.on('turn', 10 + k * 64)).pop() ?? -1;
  const sol = step < 0 ? OSOL : CSOL[NUPICK[step].i];
  const nu = step < 0 ? NUS[0] : NUS[step];
  const nuP = !S.on('turn') ? 0.1 : step <= 0 ? 0.1 : lerp(NUS[step - 1], NUS[step], S.ease('turn', 18, 10 + step * 64));
  const grade = S.lin('nu', 16, 10);
  const face = S.lin('nu', 14, 30); // C face → nu face
  const isSV = (i: number) => sol.a[i] > 1e-6 * Math.min(1, sol.C);
  const nsv = OX.filter((_, i) => isSV(i)).length;
  const body = (
    <>
      <Svg>
        <Grid pl={PLN} />
        <Road pl={PLN} w={sol.w} b={sol.b} />
        <g>{OX.map((x, i) => (sol.xi[i] > 1e-6 ? <Rod key={i} x={x} r={OR[i]} w={sol.w} b={sol.b} pl={PLN} lw={6} /> : null))}</g>
        {OX.map((x, i) => <Mark key={i} x={x} r={OR[i]} pl={PLN} />)}
        {OX.map((x, i) => <SVR key={'r' + i} x={x} pl={PLN} r={20} p={isSV(i) ? 1 : 0} />)}
        <path d={`M${ND.x - ND.r},${ND.y} A${ND.r},${ND.r} 0 0 1 ${ND.x + ND.r},${ND.y}`} fill="none" stroke={C.line} strokeWidth={14} strokeLinecap="round" />
        {/* C face (callback), then the nu face */}
        <g opacity={1 - face}>
          {[-3, 0, 3].map(v => { const t = Math.PI * (1 - (v + 3) / 6); return <text key={v} x={ND.x + (ND.r + 40) * Math.cos(t)} y={ND.y - (ND.r + 40) * Math.sin(t) + 8} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>{`10${['⁻³', '', '', '⁰', '', '', '³'][v + 3]}`}</text>; })}
          <line x1={ND.x} y1={ND.y} x2={ND.x} y2={ND.y - ND.r + 34} stroke={C.red} strokeWidth={8} strokeLinecap="round" />
          <text x={ND.x} y={ND.y + 50} textAnchor="middle" fill={C.red} fontFamily={MONO} fontSize={30}>C</text>
        </g>
        <g opacity={face}>
          {[0, 0.25, 0.5, 0.75, 1].map(v => { const t = nuAng(v); return <g key={v}><line x1={ND.x + (ND.r - 20) * Math.cos(t)} y1={ND.y - (ND.r - 20) * Math.sin(t)} x2={ND.x + (ND.r + 8) * Math.cos(t)} y2={ND.y - (ND.r + 8) * Math.sin(t)} stroke={C.dim} strokeWidth={4} /><text x={ND.x + (ND.r + 40) * Math.cos(t)} y={ND.y - (ND.r + 40) * Math.sin(t) + 8} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>{v}</text></g>; })}
          <line x1={ND.x} y1={ND.y} x2={ND.x + (ND.r - 34) * Math.cos(nuAng(nuP))} y2={ND.y - (ND.r - 34) * Math.sin(nuAng(nuP))} stroke={C.violet} strokeWidth={8} strokeLinecap="round" />
          <text x={ND.x} y={ND.y + 50} textAnchor="middle" fill={C.violet} fontFamily={MONO} fontSize={30}>{`ν = ${nuP.toFixed(1)}`}</text>
        </g>
        <circle cx={ND.x} cy={ND.y} r={16} fill={face > 0.5 ? C.violet : C.red} />
      </Svg>
      <H at="nu" color={C.violet}>A second dial: ν</H>
      <Lbl at="nu" d={40} x={1000} y={290} s={28} mono>min 1/2‖w‖² − νρ + (1/N) Σ ξᵗ</Lbl>
      <Lbl at="nu" d={110} x={1000} y={336} s={28} mono>rᵗ(wᵀxᵗ + w₀) ≥ ρ − ξᵗ</Lbl>
      <Lbl at="nu" d={200} x={1000} y={382} s={28} mono c={C.gold}>margin = 2ρ/‖w‖, ρ learned</Lbl>
      <Lbl at="meaning" d={10} x={1000} y={790} s={26}>margin errors / N  ≤  ν  ≤  support vectors / N</Lbl>
      {step >= 0 ? <Txt x={1000} y={842} s={28} mono c={C.violet}>{`ringed: ${nsv}/24 = ${Math.round((nsv / 24) * 100)} % ≥ ${Math.round(nu * 100)} %`}</Txt> : null}
      <Lbl at="dual" d={10} x={1000} y={910} s={30} mono c={C.violet}>Σ αᵗ ≥ ν,   0 ≤ αᵗ ≤ 1/N</Lbl>
      <Illus x={170} y={990} t="illustration: the C solution that meets each ν's bounds" />
    </>
  );
  return (
    <>
      {body}
      {grade > 0.01 ? (
        <div style={{color: C.text, position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: grade}}>
          <Fx w={1920} h={1080} effects={[lut({content: SEPIA})]}>
            <div style={{color: C.text, position: 'absolute', inset: 0, background: C.bg}} />
            {body}
          </Fx>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0701 The widest margin
const SUM = ['widest margin', '±1 on the edges', 'α > 0: the support vectors', 'slack at a price C, or a fraction ν'];
export const S0701: React.FC = () => {
  const S = useS();
  const dim = 1 - 0.9 * S.lin('dots', 14);
  const cen = S.sp('dots', 16);
  return (
    <>
      <div style={{color: C.text, position: 'absolute', inset: 0, opacity: dim}}>
        <H at="sum" color={C.gold}>The widest margin</H>
        <Svg>
          <Grid pl={PL} />
          <Road pl={PL} w={RW} b={RB} />
          {RX.map((x, i) => <Mark key={i} x={x} r={RR[i]} pl={PL} o={i === 0 || i === 4 ? 1 : 0.6} />)}
          <SVR x={[2, 2]} pl={PL} /><SVR x={[4, 4]} pl={PL} />
        </Svg>
        {SUM.map((t, i) => (
          <In key={i} at="sum" d={i * 70} x={1000} y={340 + i * 80} from="left">
            <div style={{display: 'flex', alignItems: 'center', gap: 18, fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text}}>
              <span style={{width: 16, height: 16, borderRadius: 8, background: [C.gold, C.slate, C.violet, C.red][i]}} />{t}
            </div>
          </In>
        ))}
      </div>
      {cen > 0.01 ? (
        <div style={{position: 'absolute', left: 0, top: 380, width: 1920, textAlign: 'center', opacity: clamp01(cen), transform: `scale(${0.7 + 0.3 * cen})`, color: C.text}}>
          <span style={{fontFamily: MONO, fontSize: 150, color: C.gold, borderBottom: `8px solid ${C.gold}`, paddingBottom: 6}}>(xᵗ)ᵀxˢ</span>
          <div style={{fontFamily: FONT, fontSize: 36, fontWeight: 600, color: C.text, marginTop: 50}}>the data enter only through dot products</div>
        </div>
      ) : null}
    </>
  );
};
void rgba;
