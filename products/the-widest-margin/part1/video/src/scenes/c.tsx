// Chapter 4: the dual.
import React from 'react';
import {cornerPin} from '@remotion/effects/corner-pin';
import {vignette} from '@remotion/effects/vignette';
import {C, FONT, MONO, In, H, Svg, Arrow, rgba, useS} from '../kit';
import {
  Fx, Illus, Lbl, Txt, lerp, clamp01, toS, Grid, Mark, SVR, Road,
  RX, RR, RW, RB, RA, DROP44, DROP44_SV, TEST2, dot, V2, PL,
} from './_shared';

// ---------------------------------------------------------------- S0401 One multiplier per example (cornerPin)
const CARD = {x: 160, y: 380, w: 900, h: 320};
const Saddle: React.FC<{x: number; y: number; o: number; dot: number}> = ({x, y, o, dot: dp}) => {
  // z = u² − v², drawn as a wireframe in a simple oblique projection
  const P = (u: number, v: number): V2 => { const z = u * u - v * v; return [x + 150 * u - 110 * v, y + 60 * u + 50 * v - 90 * z]; };
  const lines: string[] = [];
  for (let k = -4; k <= 4; k++) {
    const a = k / 4;
    lines.push(Array.from({length: 21}, (_, i) => P(-1 + i / 10, a)).map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(''));
    lines.push(Array.from({length: 21}, (_, i) => P(a, -1 + i / 10)).map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(''));
  }
  const c = P(0, 0);
  return (
    <g opacity={o}>
      {lines.map((d, i) => <path key={i} d={d} fill="none" stroke={rgba(i % 2 ? C.violet : C.blue, 0.55)} strokeWidth={2} />)}
      <circle cx={c[0]} cy={c[1]} r={12} fill={C.gold} opacity={dp} />
    </g>
  );
};
export const S0401: React.FC = () => {
  const S = useS();
  const t = S.lin('dual', 44);
  const k = Math.sin(Math.PI * t) * 0.9;
  const isDual = t >= 0.5;
  const sad = S.lin('saddle', 14);
  return (
    <>
      <H at="lag" color={C.violet}>One multiplier per example</H>
      <Lbl at="lag" d={10} x={160} y={290} s={30} mono c={C.text}>Lp = 1/2‖w‖² − Σ αᵗ[rᵗ(wᵀxᵗ + w₀) − 1]</Lbl>
      <Lbl at="lag" d={60} x={1120} y={293} s={26} c={C.violet}>one αᵗ ≥ 0 per example</Lbl>
      <In at="lag" d={0} x={0} y={0} from="fade">
        <Fx x={CARD.x - 20} y={CARD.y - 20} w={CARD.w + 40} h={CARD.h + 40} effects={k > 0.01 ? [cornerPin({topLeft: [0.14 * k, 0.55 * k], topRight: [1 - 0.14 * k, 0.55 * k], bottomRight: [1, 1], bottomLeft: [0, 1]})] : []}>
          <div style={{position: 'absolute', left: 20, top: 20, width: CARD.w, height: CARD.h, boxSizing: 'border-box', padding: '22px 34px', borderRadius: 22, background: C.panel, border: `3px solid ${isDual ? C.violet : C.gold}`, color: C.text}}>
            <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: isDual ? C.violet : C.gold, letterSpacing: 2, textTransform: 'uppercase'}}>{isDual ? 'dual' : 'primal'}</div>
            {isDual ? (
              <>
                <div style={{color: C.text, fontFamily: MONO, fontSize: 34, marginTop: 22}}>max Σ αᵗ − 1/2 Σ Σ αᵗαˢrᵗrˢ (xᵗ)ᵀxˢ</div>
                <div style={{fontFamily: MONO, fontSize: 30, marginTop: 18, color: C.violet}}>Σ αᵗrᵗ = 0,   αᵗ ≥ 0</div>
              </>
            ) : (
              <>
                <div style={{fontFamily: MONO, fontSize: 44, marginTop: 18, color: C.gold}}>min 1/2‖w‖²</div>
                <div style={{color: C.text, fontFamily: MONO, fontSize: 30, marginTop: 14}}>subject to rᵗ(wᵀxᵗ + w₀) ≥ 1</div>
              </>
            )}
            <div style={{position: 'absolute', left: 34, bottom: 22, fontFamily: FONT, fontSize: 26, color: C.dim}}>{isDual ? 'in the examples: N unknowns' : 'in the weights: d unknowns'}</div>
          </div>
        </Fx>
      </In>
      <Svg>
        <Saddle x={1460} y={560} o={sad} dot={S.lin('saddle', 12, 30)} />
        <Arrow x1={380} y1={CARD.y + CARD.h + 8} x2={380} y2={CARD.y + CARD.h + 92} at="facts" d={6} color={C.violet} w={4} />
        <Arrow x1={820} y1={CARD.y + CARD.h + 8} x2={820} y2={CARD.y + CARD.h + 92} at="facts" d={90} color={C.violet} w={4} />
      </Svg>
      <Lbl at="saddle" d={20} x={1180} y={370} s={26} c={C.blue}>min over w, w₀</Lbl>
      <Lbl at="saddle" d={26} x={1560} y={370} s={26} c={C.violet}>max over α</Lbl>
      <Lbl at="saddle" d={40} x={1340} y={720} s={28} c={C.gold}>a saddle point</Lbl>
      <Lbl at="saddle" d={130} x={1180} y={800} s={26} c={C.dim}>convex: the two orders agree</Lbl>
      <In at="facts" d={20} x={230} y={CARD.y + CARD.h + 104} from="up">
        <div style={{padding: '10px 20px', borderRadius: 14, background: rgba(C.violet, 0.14), border: `2.5px solid ${C.violet}`, fontFamily: MONO, fontSize: 32, color: C.text}}>w = Σ αᵗrᵗxᵗ</div>
      </In>
      <In at="facts" d={104} x={660} y={CARD.y + CARD.h + 104} from="up">
        <div style={{padding: '10px 20px', borderRadius: 14, background: rgba(C.violet, 0.14), border: `2.5px solid ${C.violet}`, fontFamily: MONO, fontSize: 32, color: C.text}}>Σ αᵗrᵗ = 0</div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0402 What the dual says
const TB = {x: 140, y: 290, hw: 100, cw: 82, ch: 54};
const VAL = RX.map((a, t) => RX.map((b, s) => RR[t] * RR[s] * dot(a, b)));
export const S0402: React.FC = () => {
  const S = useS();
  const dots = S.on('dots');
  const dS = S.ease('sizes', 30, 40), nS = S.ease('sizes', 24, 130);
  const n9 = nS > 0.5;
  const cell = (t: number, s: number) => ({left: TB.x + TB.hw + s * TB.cw, top: TB.y + TB.ch + t * TB.ch});
  const lbl = (x: V2) => `(${x[0]},${x[1]})`;
  return (
    <>
      <H at="table" color={C.violet}>What the dual says</H>
      {RX.map((x, i) => (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: TB.x + TB.hw + i * TB.cw, top: TB.y + 10, width: TB.cw, textAlign: 'center', fontFamily: MONO, fontSize: 20, color: RR[i] > 0 ? C.teal : C.amber, opacity: S.lin('table', 10)}}>{lbl(x)}</div>
          <div style={{position: 'absolute', left: TB.x, top: TB.y + TB.ch + i * TB.ch + 14, width: TB.hw - 14, textAlign: 'right', fontFamily: MONO, fontSize: 20, color: RR[i] > 0 ? C.teal : C.amber, opacity: S.lin('table', 10)}}>{lbl(x)}</div>
        </React.Fragment>
      ))}
      {VAL.map((row, t) => row.map((v, s) => {
        const o = S.lin('table', 4, 14 + t * 9 + s);
        if (o <= 0) return null;
        const c = cell(t, s);
        const shown = dots ? Math.abs(v) : v;
        return (
          <div key={`${t}_${s}`} style={{position: 'absolute', ...c, width: TB.cw - 4, height: TB.ch - 4, borderRadius: 8, background: dots ? rgba(C.gold, 0.12) : v > 0 ? rgba(C.teal, 0.1) : v < 0 ? rgba(C.amber, 0.1) : rgba(C.slate, 0.06), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, color: dots ? C.gold : C.text, opacity: o}}>
            {shown > 0 && !dots ? '+' + shown : shown < 0 ? '−' + Math.abs(shown) : String(shown)}
          </div>
        );
      }))}
      {nS > 0.01 ? (
        <>
          <div style={{position: 'absolute', left: TB.x + TB.hw + 8 * TB.cw, top: TB.y + TB.ch, width: TB.cw - 4, height: 9 * TB.ch - 4, borderRadius: 8, border: `2.5px dashed ${C.violet}`, opacity: n9 ? S.lin('sizes', 8, 142) : 0, color: C.text}} />
          <div style={{position: 'absolute', left: TB.x + TB.hw, top: TB.y + TB.ch + 8 * TB.ch, width: 9 * TB.cw - 4, height: TB.ch - 4, borderRadius: 8, border: `2.5px dashed ${C.violet}`, opacity: n9 ? S.lin('sizes', 8, 142) : 0, color: C.text}} />
        </>
      ) : null}
      <Lbl at="table" d={4} x={TB.x} y={TB.y + TB.ch * 9 + 70} s={24} c={dots ? C.gold : C.dim}>{dots ? 'each cell now: (xᵗ)ᵀxˢ alone, the dot product' : 'each cell: rᵗrˢ (xᵗ)ᵀxˢ for the running plane'}</Lbl>
      {/* the dual, with its dot product underlined in gold on {dots} */}
      <div style={{position: 'absolute', left: 1080, top: 300, fontFamily: MONO, fontSize: 30, color: C.text, opacity: S.lin('table', 12)}}>
        Ld = Σ αᵗ − 1/2 Σ Σ αᵗαˢ rᵗrˢ <span style={{color: dots ? C.gold : C.text, borderBottom: dots ? `4px solid ${C.gold}` : '4px solid transparent'}}>(xᵗ)ᵀxˢ</span>
      </div>
      <Lbl at="table" d={20} x={1080} y={356} s={28} mono c={C.violet}>Σ αᵗrᵗ = 0,  αᵗ ≥ 0</Lbl>
      {S.on('sizes') ? (
        <Svg>
          {[0, 1].map(i => {
            const y = 520 + i * 110, p = i ? nS : dS;
            return (
              <g key={i} opacity={S.lin('sizes', 10, i * 20)}>
                <line x1={1160} y1={y} x2={1600} y2={y} stroke={C.line} strokeWidth={8} strokeLinecap="round" />
                <line x1={1160} y1={y} x2={1160 + 440 * (i ? 0.3 + 0.12 * p : 0.05 + 0.9 * p)} y2={y} stroke={i ? C.violet : C.blue} strokeWidth={8} strokeLinecap="round" />
                <circle cx={1160 + 440 * (i ? 0.3 + 0.12 * p : 0.05 + 0.9 * p)} cy={y} r={15} fill={C.text} />
                <text x={1100} y={y + 11} fill={i ? C.violet : C.blue} fontFamily={MONO} fontSize={32} fontWeight={700}>{i ? 'N' : 'd'}</text>
              </g>
            );
          })}
        </Svg>
      ) : null}
      {S.on('sizes') ? <Txt x={1630} y={500} s={28} mono c={C.blue} o={S.lin('sizes', 10)}>{`d = ${dS > 0.98 ? '1,000' : Math.round(lerp(2, 1000, dS))}`}</Txt> : null}
      {S.on('sizes') ? <Txt x={1630} y={610} s={28} mono c={C.violet} o={S.lin('sizes', 10, 20)}>{`N = ${n9 ? 9 : 8}`}</Txt> : null}
      <Lbl at="sizes" d={60} x={1160} y={548} s={24} c={C.dim}>table size: unchanged</Lbl>
      <Lbl at="sizes" d={150} x={1160} y={658} s={24} c={C.dim}>adds a row and a column</Lbl>
      <Lbl at="sizes" d={200} x={1080} y={740} s={30} mono c={C.text}>time ~ N³   memory ~ N²</Lbl>
      <Lbl at="dots" d={20} x={1080} y={840} s={32} c={C.gold} w={800}>only dot products between examples</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0403 The support vectors (vignette)
export const S0403: React.FC = () => {
  const S = useS();
  const m = toS(PL);
  const vig = S.on('fade') ? (S.on('contrast') ? 1 - S.lin('contrast', 20) : S.ease('fade', 30)) : 0;
  const lift66 = S.on('remove') ? (S.on('contrast') ? 1 - S.lin('contrast', 14) : S.ease('remove', 24, 6)) : 0;
  const back = S.at('contrast', 300);
  const lift44 = S.on('contrast') ? (S.f >= back ? 1 - S.lin(back, 20) : S.ease('contrast', 24, 30)) : 0;
  const mv = S.on('contrast') ? (S.f >= back ? 1 - S.ease(back, 26) : S.ease('contrast', 30, 50)) : 0;
  const w: V2 = [lerp(RW[0], DROP44.w[0], mv), lerp(RW[1], DROP44.w[1], mv)], b = lerp(RB, DROP44.b, mv);
  const c33 = m([3, 3]);
  const plane = (
    <Svg>
      <Grid pl={PL} />
      <Road pl={PL} w={w} b={b} />
      {RX.map((x, i) => {
        const sv = RA[i] > 0;
        const up = i === 7 ? lift66 : i === 4 ? lift44 : 0;
        const [X, Y] = m(x);
        const bh = RA[i] * 240 * S.ease('bars', 18, 10 + i * 3);
        return (
          <g key={i} transform={`translate(0 ${-110 * up})`} opacity={1 - up * 0.85}>
            <rect x={X - 8} y={Y - 34 - Math.max(3, bh)} width={16} height={Math.max(3, bh)} rx={3} fill={C.violet} opacity={S.lin('bars', 10)} />
            <Mark x={x} r={RR[i]} pl={PL} o={sv ? 1 : 1 - 0.35 * vig} />
          </g>
        );
      })}
      <SVR x={[2, 2]} pl={PL} p={S.sp('margin', 4)} />
      <SVR x={[4, 4]} pl={PL} p={S.sp('margin', 10) * (1 - lift44)} />
      {DROP44_SV.map((x, i) => <SVR key={i} x={x} pl={PL} p={mv > 0.9 ? S.sp('contrast', 64 + i * 8) * (S.f >= back ? 1 - S.lin(back, 10) : 1) : 0} />)}
    </Svg>
  );
  return (
    <>
      <Fx w={1920} h={1080} effects={vig > 0.01 ? [vignette({amount: 0.92 * vig, radius: 0.12, feather: 0.22, center: [c33[0] / 1920, c33[1] / 1080], color: '#05070f'} as any)] : []}>
        {plane}
      </Fx>
      <H at="bars" color={C.violet}>The support vectors</H>
      {S.on('bars') ? (() => { const q = m([2, 2]), r = m([4, 4]); return <><Txt x={q[0] - 60} y={q[1] - 130} s={24} mono c={C.violet} o={S.lin('bars', 10, 30)}>1/4</Txt><Txt x={r[0] + 14} y={r[1] - 130} s={24} mono c={C.violet} o={S.lin('bars', 10, 30) * (1 - lift44)}>1/4</Txt></>; })() : null}
      <Lbl at="bars" d={10} x={1000} y={290} s={30}>most αᵗ = 0; α &gt; 0: the {hiS('support vectors')}</Lbl>
      <Lbl at="margin" d={4} x={1000} y={345} s={28} mono>rᵗ(wᵀxᵗ + w₀) = 1: on the margin</Lbl>
      <Lbl at="bias" d={6} x={1000} y={410} s={28} mono c={C.gold}>w₀ = rᵗ − wᵀxᵗ</Lbl>
      <Lbl at="bias" d={40} x={1000} y={456} s={26} mono>(2, 2): 1 − (−2) = 3  ·  (4, 4): −1 − (−4) = 3</Lbl>
      <Lbl at="bias" d={150} x={1000} y={500} s={26} c={C.dim}>for stability: average over all of them</Lbl>
      <Lbl at="fade" d={10} x={1000} y={580} s={30}>beyond the margin: α = 0, no information</Lbl>
      <Lbl at="remove" d={30} x={1000} y={636} s={30} c={C.green}>remove (6, 6): w, w₀ unchanged ✓</Lbl>
      <Lbl at="contrast" d={30} x={1000} y={700} s={30} c={C.red}>remove (4, 4): the road moves</Lbl>
      <Lbl at="contrast" d={70} x={1000} y={746} s={28} mono>x₁ + x₂ = 7,  margin 2.83 → 4.24</Lbl>
      <Lbl at="contrast" d={100} x={1000} y={792} s={26} c={C.dim}>new support vectors (6, 4) and (4, 6)</Lbl>
      {S.on('test') ? (() => { const q = m(TEST2); return (
        <>
          <Svg><circle cx={q[0]} cy={q[1]} r={12} fill="#c9cfdf" stroke={C.bg} strokeWidth={3} opacity={S.lin('test', 10)} /></Svg>
          <div style={{position: 'absolute', left: q[0] + 22, top: q[1] - 20, padding: '2px 10px', borderRadius: 8, background: rgba(C.bg, 0.9), fontFamily: MONO, fontSize: 26, color: C.teal, opacity: S.lin('test', 10, 20)}}>sign(g) = +</div>
        </>
      ); })() : null}
      <Lbl at="test" d={10} x={1000} y={870} s={28} mono>{`test: g(${TEST2[0]}, ${TEST2[1]}) = ${(dot(RW, TEST2) + RB).toFixed(1)} → class +1`}</Lbl>
      <Illus x={1700} y={960} o={S.lin('bars', 14)} />
    </>
  );
};
const hiS = (t: string) => <span style={{color: C.text, fontWeight: 800, borderBottom: `3px solid ${C.violet}`}}>{t}</span>;
void clamp01;
