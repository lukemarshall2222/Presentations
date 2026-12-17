// Chapters 5, 6 and 7: noise; more than two classes; regression.
import React from 'react';
import {interpolate, Easing} from 'remotion';
import {thermalVision} from '@remotion/effects/thermal-vision';
import {venetianBlinds} from '@remotion/effects/venetian-blinds';
import {C, FONT, MONO, In, T, H, Svg, rgba, useS, CL} from '../kit';
import {P, Illus, Lbl, lerp, rnd, Fx, Axes, Mark, RectU, Handled, Plot, Rect, px, py, polyfit, polyval, TRUEF, REG_X, REG_Y, FITS} from './_shared';

// ---------------------------------------------------------------- S0501 Where noise comes from (the video's only thermal view)
const PANEL = (i: number): Plot => ({x: 120 + i * 590, y: 300, w: 460, h: 400});
export const S0501: React.FC = () => {
  const S = useS();
  const shake = S.on('shake') ? S.ease('shake', 30) : 0;
  const spin = S.on('flip') ? S.ease('flip', 24) : 0;
  const therm = S.on('thermal') ? S.lin('thermal', 14) * (1 - S.lin('back', 14)) : 0;
  const pts1 = [[30, 40], [45, 62], [60, 35], [70, 58], [52, 50]];
  const twins = [{x: 48, y: 52, z: 0.95}, {x: 52, y: 50, z: 0.12}];
  const plane3 = PANEL(2);
  const zLayer = (
    <svg width={plane3.w} height={plane3.h}>
      <rect width={plane3.w} height={plane3.h} fill="#000" />
      {twins.map((t, i) => <circle key={i} cx={(t.x / 100) * plane3.w} cy={plane3.h - (t.y / 100) * plane3.h} r={40} fill={`rgb(${t.z * 255},${t.z * 255},${t.z * 255})`} />)}
      {[[20, 30, 0.5], [75, 70, 0.3], [30, 80, 0.7], [80, 25, 0.6]].map(([x, y, z], i) => <circle key={'o' + i} cx={(x / 100) * plane3.w} cy={plane3.h - (y / 100) * plane3.h} r={26} fill={`rgb(${z * 255},${z * 255},${z * 255})`} />)}
    </svg>
  );
  return (
    <>
      <H color={P.raw}>Where noise comes from</H>
      {[0, 1, 2].map(i => S.on(['shake', 'flip', 'thermal'][i]) ? <div key={i} style={{position: 'absolute', left: PANEL(i).x - 20, top: PANEL(i).y - 20, width: PANEL(i).w + 40, height: PANEL(i).h + 40, borderRadius: 22, border: `2px solid ${C.line}`, background: rgba(C.panel, 0.5), opacity: S.lin(['shake', 'flip', 'thermal'][i], 10)}} /> : null)}
      <Svg>
        {S.on('shake') ? pts1.map(([x, y], i) => {
          const dx = (rnd('nx' + i) - 0.5) * 12, dy = (rnd('ny' + i) - 0.5) * 12, j = shake < 1 ? Math.sin(S.f * 1.7 + i) * 6 * (1 - shake) : 0;
          const p0 = PANEL(0);
          return <g key={i}><line x1={px(p0, x)} y1={py(p0, y)} x2={px(p0, x + dx * shake)} y2={py(p0, y + dy * shake)} stroke={P.par} strokeWidth={3} opacity={shake} /><Mark x={px(p0, x + dx * shake) + j} y={py(p0, y + dy * shake)} pos={i % 2 === 0} /></g>;
        }) : null}
        {S.on('flip') ? <g transform={`translate(${PANEL(1).x + 230} ${PANEL(1).y + 200}) scale(${Math.abs(Math.cos(spin * Math.PI))} 1)`}><Mark x={0} y={0} pos={spin < 0.5} s={3.2} /></g> : null}
      </Svg>
      {S.on('thermal') ? (
        <div style={{position: 'absolute', left: plane3.x, top: plane3.y, width: plane3.w, height: plane3.h, opacity: therm}}>
          <Fx w={plane3.w} h={plane3.h} effects={[thermalVision({amount: 1})]}>{zLayer}</Fx>
        </div>
      ) : null}
      {S.on('thermal') ? <Svg>{twins.map((t, i) => <Mark key={i} x={px(plane3, t.x)} y={py(plane3, t.y)} pos={true} s={1.1} c={therm > 0.5 ? C.text : P.raw} />)}</Svg> : null}
      <Lbl at="shake" d={10} x={PANEL(0).x} y={740} c={P.par} s={26}>imprecise inputs</Lbl>
      <Lbl at="flip" d={10} x={PANEL(1).x} y={740} c={P.neg} s={26}>teacher noise: a wrong label</Lbl>
      <Lbl at="thermal" d={10} x={PANEL(2).x} y={740} c={C.gold} s={26}>{therm > 0.5 ? 'a hidden attribute, z' : 'same price, same power'}</Lbl>
      <Lbl at="back" d={10} x={PANEL(2).x} y={780} c={C.dim} s={24}>hidden attributes look like noise</Lbl>
      <Lbl at="back" d={30} x={960} y={880} center c={C.text} s={30}>with noise, no rectangle may reach zero error</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- noisy data and the wiggly curve (illustration)
export const NOISY: {x: number; y: number; pos: boolean}[] = [
  {x: 42, y: 45, pos: true}, {x: 50, y: 60, pos: true}, {x: 58, y: 47, pos: true}, {x: 64, y: 62, pos: true}, {x: 46, y: 55, pos: true},
  {x: 55, y: 66, pos: true}, {x: 62, y: 40, pos: true}, {x: 78, y: 58, pos: true},
  {x: 38, y: 52, pos: false}, {x: 66, y: 42, pos: false},
  {x: 22, y: 30, pos: false}, {x: 25, y: 75, pos: false}, {x: 85, y: 82, pos: false}, {x: 84, y: 25, pos: false}, {x: 52, y: 22, pos: false}, {x: 50, y: 86, pos: false},
];
const CEN = [55, 54];
/** radius by angle for the wiggly closed curve: a base, a bulge toward (78,58) and dents toward the two inside negatives */
const wigR = (a: number, k = 0) => {
  const bump = (to: number[], amp: number, w: number) => { const t = Math.atan2(to[1] - CEN[1], to[0] - CEN[0]); let d = a - t; d = Math.atan2(Math.sin(d), Math.cos(d)); return amp * Math.exp(-(d * d) / (w * w)); };
  return 18 + bump([78, 58], 9, 0.35) - bump([38, 52], 9, 0.3) - bump([66, 42], 7, 0.28) + 3 * Math.sin(a * 5 + k) * (k ? 1 : 0.3);
};
const NCP = 28;
const wigPts = (k = 0, toward = 0) => Array.from({length: NCP}, (_, i) => {
  const a = (i / NCP) * 2 * Math.PI, r = lerp(wigR(a, k), 19, toward);
  return [CEN[0] + r * Math.cos(a), CEN[1] + r * Math.sin(a)];
});
const pathOf = (pl: Plot, pts: number[][]) => pts.map((q, i) => `${i ? 'L' : 'M'}${px(pl, q[0])},${py(pl, q[1])}`).join(' ') + ' Z';

// ---------------------------------------------------------------- S0502 Wiggly or simple?
const REASONS: [string, string, string][] = [['use', 'use', 'inside or outside: easy'], ['train', 'train', '4 handles, not 28'], ['explain', 'explain', 'two ranges'], ['robust', 'noise', 'one bad point does not bend it']];
export const S0502: React.FC = () => {
  const S = useS();
  const pl: Plot = {x: 200, y: 270, w: 600, h: 600};
  const g = S.on('ghosts') ? Math.min(5, Math.floor((S.f - S.at('ghosts')) / 10) + 1) : 0;
  return (
    <>
      <H color={P.hyp}>Wiggly or simple?</H>
      <Svg>
        <Axes p={pl} xl="" yl="" />
        {Array.from({length: g}, (_, k) => <path key={'gw' + k} d={pathOf(pl, wigPts(k * 1.7 + 1))} fill="none" stroke={P.par} strokeWidth={2} opacity={0.35} transform={`translate(${(rnd('gx' + k) - 0.5) * 50} ${(rnd('gy' + k) - 0.5) * 50})`} />)}
        {Array.from({length: g}, (_, k) => <RectU key={'gr' + k} p={pl} r={[35 + (rnd('rx' + k) - 0.5) * 3, 70 + (rnd('rx2' + k) - 0.5) * 3, 36 + (rnd('ry' + k) - 0.5) * 3, 69 + (rnd('ry2' + k) - 0.5) * 3]} w={2} o={0.35} />)}
        {g >= 5 ? <RectU p={pl} r={[46, 60, 46, 60]} c={C.slate} dash w={3} /> : null}
        {S.on('two') ? <path d={pathOf(pl, wigPts())} fill={rgba(P.par, 0.08)} stroke={P.par} strokeWidth={4} opacity={S.lin('two', 10)} /> : null}
        {S.on('two') ? wigPts().map((q, i) => <circle key={i} cx={px(pl, q[0])} cy={py(pl, q[1])} r={4} fill={P.par} opacity={S.lin('two', 10)} />) : null}
        {S.on('two') ? <Handled p={pl} r={[35, 70, 36, 69]} labels={false} o={S.lin('two', 10, 20)} fill={0.05} /> : null}
        {NOISY.map((c, i) => <Mark key={i} x={px(pl, c.x)} y={py(pl, c.y)} pos={c.pos} />)}
      </Svg>
      <Lbl at="two" d={6} x={200} y={900} c={P.par} s={26}>wiggly: 0 mistakes</Lbl>
      <Lbl at="two" d={24} x={520} y={900} c={P.hyp} s={26}>rectangle: 3 mistakes</Lbl>
      <Illus x={200} y={226} o={S.lin('two', 10)} />
      <Lbl at="why" x={960} y={290} c={C.text} s={32}>unless its error is much worse, pick the rectangle:</Lbl>
      {REASONS.map(([cue, t, sub], i) => (
        <In key={cue} at={cue} x={960} y={350 + i * 120} w={800} h={100} from="left">
          <div style={{height: '100%', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 22, padding: '0 22px', borderRadius: 16, background: rgba(P.hyp, 0.08), border: `2px solid ${rgba(P.hyp, 0.5)}`}}>
            <T s={32} w={800} c={P.hyp} style={{width: 140}}>{t}</T><T s={26} w={500} c={C.dim}>{sub}</T>
          </div>
        </In>
      ))}
      <Lbl at="ghosts" d={10} x={200} y={950} c={P.par} s={24}>resampled 5×: wiggly ghosts sprawl → variance</Lbl>
      <Lbl at="ghosts" d={50} x={200} y={988} c={C.slate} s={24}>too rigid → bias</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0503 Occam's razor (the video's only razor)
export const S0503: React.FC = () => {
  const S = useS();
  const pl: Plot = {x: 560, y: 260, w: 600, h: 600};
  const sweep = S.ease('razor', 50);
  const bx = lerp(pl.x - 60, pl.x + pl.w + 60, sweep);
  const pts = wigPts(0, sweep);
  return (
    <>
      <H color={P.hyp}>Occam's razor</H>
      <Svg>
        <Axes p={pl} xl="" yl="" o={0.5} />
        <path d={pathOf(pl, pts)} fill={rgba(P.par, 0.08)} stroke={P.par} strokeWidth={4} />
        {wigPts().map((q, i) => {
          const x = px(pl, q[0]), cut = x < bx && i % 2 === 1;
          const fall = cut ? Math.min(1, (bx - x) / 200) : 0;
          return <circle key={i} cx={x} cy={py(pl, q[1]) + fall * 220} r={5} fill={P.par} opacity={1 - fall} />;
        })}
        {NOISY.map((c, i) => <Mark key={i} x={px(pl, c.x)} y={py(pl, c.y)} pos={c.pos} o={0.6} />)}
        {S.on('razor') && sweep < 1 ? <g transform={`translate(${bx} ${pl.y + 40})`}><rect x={-14} y={0} width={28} height={520} rx={6} fill={rgba('#dfe5f5', 0.85)} stroke={C.slate} strokeWidth={3} /><rect x={-4} y={0} width={8} height={520} fill={rgba(C.slate, 0.5)} /></g> : null}
      </Svg>
      <Lbl at="name" x={960} y={900} center c={P.hyp} s={40}>Occam's razor</Lbl>
      <Lbl at="name" d={16} x={960} y={954} center c={C.dim} s={26}>simpler, but not too simple</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0601 One hypothesis per class (the video's only blinds)
const CLS = [{n: 'family', c: C.green, r: [30, 66, 25, 58] as Rect}, {n: 'sports', c: C.gold, r: [60, 95, 60, 95] as Rect}, {n: 'luxury', c: C.violet, r: [60, 95, 22, 56] as Rect}];
const CPTS = CLS.flatMap((k, ci) => Array.from({length: 9}, (_, i) => ({x: lerp(k.r[0] + 5, k.r[1] - 5, rnd(k.n + 'x' + i)), y: lerp(k.r[2] + 5, k.r[3] - 5, rnd(k.n + 'y' + i)), ci})));
export const S0601: React.FC = () => {
  const S = useS();
  const pl: Plot = {x: 220, y: 270, w: 620, h: 620};
  const blinds = S.on('blinds') ? S.ease('blinds', 30) : 0;
  const reject = (
    <svg width={pl.w} height={pl.h}>
      <defs><pattern id="rj" width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1={0} y1={0} x2={0} y2={16} stroke={rgba(C.slate, 0.55)} strokeWidth={4} /></pattern></defs>
      <rect width={pl.w} height={pl.h} fill="url(#rj)" />
      {CLS.map((k, i) => <rect key={i} x={(k.r[0] / 100) * pl.w} y={pl.h - (k.r[3] / 100) * pl.h} width={((k.r[1] - k.r[0]) / 100) * pl.w} height={((k.r[3] - k.r[2]) / 100) * pl.h} fill="#0a0f1f" />)}
      <rect x={(60 / 100) * pl.w} y={pl.h - (56 / 100) * pl.h} width={(6 / 100) * pl.w} height={(31 / 100) * pl.h} fill="url(#rj)" />
      <rect x={(60 / 100) * pl.w} y={pl.h - (60 / 100) * pl.h} width={(35 / 100) * pl.w} height={(4 / 100) * pl.h} fill="#0a0f1f" />
      <text x={pl.w * 0.12} y={pl.h * 0.15} fill={C.text} fontFamily={FONT} fontWeight={800} fontSize={44}>?</text>
      <text x={pl.w * 0.615} y={pl.h * 0.62} fill={C.text} fontFamily={FONT} fontWeight={800} fontSize={30}>?</text>
    </svg>
  );
  return (
    <>
      <H color={P.hyp}>One hypothesis per class</H>
      {blinds > 0 ? <div style={{position: 'absolute', left: pl.x, top: pl.y}}><Fx w={pl.w} h={pl.h} effects={[venetianBlinds({progress: blinds, slats: 14, direction: 'horizontal' as any})]}>{reject}</Fx></div> : null}
      <Svg>
        <Axes p={pl} />
        {CLS.map((k, i) => S.on('rects', i * 10) ? <RectU key={i} p={pl} r={k.r} c={k.c} w={4} fill={0.06} o={S.lin('rects', 10, i * 10)} /> : null)}
        {CPTS.map((q, i) => <circle key={i} cx={px(pl, q.x)} cy={py(pl, q.y)} r={9} fill={CLS[q.ci].c} opacity={S.lin('three', 10, q.ci * 8)} />)}
        {S.on('test') ? <g><circle cx={px(pl, 63)} cy={py(pl, 40)} r={16} fill="none" stroke={C.text} strokeWidth={5} /><circle cx={px(pl, 63)} cy={py(pl, 40)} r={5} fill={C.text} /></g> : null}
      </Svg>
      {CLS.map((k, i) => <Lbl key={k.n} at="three" d={i * 8} x={960} y={300 + i * 50} c={k.c} s={30}>● {k.n} · h{['₁', '₂', '₃'][i]}</Lbl>)}
      <Lbl at="blinds" d={20} x={960} y={480} c={C.dim} s={28}>none, or two, say yes → doubt</Lbl>
      <Lbl at="test" d={10} x={960} y={540} c={C.text} s={30}>two say yes → reject</Lbl>
      <In at="sum" x={960} y={620} w={800}><T s={36} w={700} mono>E = Σₜ Σᵢ 1(hᵢ(xᵗ) ≠ rᵢᵗ)</T><T s={24} w={600} c={C.dim}>over every example, and every class</T></In>
      <Illus x={520} y={220} o={S.lin('three', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0602 Do the negatives have a shape?
export const S0602: React.FC = () => {
  const S = useS();
  const pl: Plot = {x: 200, y: 270, w: 560, h: 560};
  const split = S.ease('sports', 20);
  return (
    <>
      <H color={P.hyp}>Do the negatives have a shape?</H>
      <Svg>
        <Axes p={pl} />
        <rect x={pl.x + 4} y={pl.y} width={pl.w - 4} height={pl.h - 4} fill={rgba(C.slate, 0.14 * (1 - split * 0.6))} />
        <RectU p={pl} r={CLS[0].r} c={CLS[0].c} w={4} fill={0.1} />
        {S.on('sports') ? <RectU p={pl} r={CLS[1].r} c={CLS[1].c} w={4} fill={0.1} o={split} /> : null}
        {CPTS.filter(q => q.ci < 2).map((q, i) => <circle key={i} cx={px(pl, q.x)} cy={py(pl, q.y)} r={8} fill={CLS[q.ci].c} opacity={q.ci === 1 ? split : 1} />)}
        {S.on('sedan') ? <g opacity={S.lin('sedan', 10)}><circle cx={px(pl, 82)} cy={py(pl, 38)} r={12} fill={C.violet} /><text x={px(pl, 82) + 20} y={py(pl, 38) + 8} fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={22}>luxury sedan → reject</text></g> : null}
      </Svg>
      <Lbl at="back" d={10} x={pl.x + 20} y={pl.y + 20} c={C.dim} s={24}>everything else</Lbl>
      {S.on('panels') ? (
        <div style={{position: 'absolute', left: 900, top: 300, display: 'flex', gap: 40, opacity: S.lin('panels', 12)}}>
          {[['digits: similar shapes', [[30, 30], [70, 35], [50, 72]].map(([x, y], k) => Array.from({length: 8}, (_, i) => ({x: x + (rnd('dg' + k + i) - 0.5) * 22, y: y + (rnd('dh' + k + i) - 0.5) * 22, c: [C.blue, C.gold, C.teal][k]}))).flat()],
            ['health: one way to be healthy', [...Array.from({length: 10}, (_, i) => ({x: 30 + (rnd('hx' + i) - 0.5) * 16, y: 50 + (rnd('hy' + i) - 0.5) * 16, c: P.pos})), ...Array.from({length: 12}, (_, i) => ({x: 45 + rnd('sx' + i) * 50, y: 10 + rnd('sy' + i) * 80, c: P.neg}))]],
          ].map(([t, pts]: any, j) => (
            <div key={j} style={{width: 380}}>
              <svg width={380} height={380} style={{background: rgba(C.panel2, 0.8), borderRadius: 18, border: `2px solid ${C.line}`}}>
                {pts.map((q: any, i: number) => <circle key={i} cx={q.x * 3.8} cy={380 - q.y * 3.8} r={8} fill={q.c} />)}
              </svg>
              <T s={24} w={700} c={C.dim} style={{marginTop: 10}}>{t}</T>
            </div>
          ))}
        </div>
      ) : null}
      <Lbl at="panels" d={20} x={900} y={760} c={P.neg} s={26}>each sick person is sick in their own way</Lbl>
      <Illus x={500} y={220} o={S.lin('back', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- regression plotting helpers (x in [-1, 1])
const RP: Plot = {x: 220, y: 280, w: 760, h: 560};
const rx = (x: number) => RP.x + ((x + 1.15) / 2.6) * RP.w;
const ry = (y: number) => RP.y + RP.h - ((y + 1.0) / 3.2) * RP.h;
const curveD = (f: (x: number) => number, a: number, b: number, step = 0.01) => { let d = ''; for (let x = a; x <= b + 1e-9; x += step) d += (d ? ' L' : 'M') + `${rx(x)},${ry(f(x))}`; return d; };
const RAxes: React.FC<{o?: number}> = ({o = 1}) => <Axes p={{x: RP.x, y: RP.y, w: RP.w, h: RP.h}} xl="x" yl="r" o={o} />;

// ---------------------------------------------------------------- S0701 Numbers instead of yes and no
const I5X = [-0.8, -0.4, 0, 0.35, 0.7], I5Y = I5X.map(x => TRUEF(x));
const INTERP = polyfit(I5X, I5Y, 4);
export const S0701: React.FC = () => {
  const S = useS();
  const draw = S.ease('interp', 30, 10);
  const ext = S.ease('extrap', 40);
  const reg = S.ease('reg', 26);
  return (
    <>
      <H color={P.hyp}>Numbers instead of yes and no</H>
      <Svg>
        <RAxes />
        {S.on('extrap') ? <rect x={rx(0.72)} y={RP.y} width={rx(1.4) - rx(0.72)} height={RP.h} fill={rgba(C.slate, 0.1)} /> : null}
        {S.on('reg') ? <path d={curveD(TRUEF, -1, 1)} fill="none" stroke={rgba(P.raw, 0.35)} strokeWidth={3} strokeDasharray="8 8" /> : null}
        {S.on('interp') ? <path d={curveD(x => polyval(INTERP, x), -0.85, lerp(-0.85, 0.72, draw))} fill="none" stroke={P.hyp} strokeWidth={5} opacity={1 - reg * 0.7} /> : null}
        {ext > 0 ? <path d={curveD(x => polyval(INTERP, x), 0.72, lerp(0.72, 1.12, ext))} fill="none" stroke={P.hyp} strokeWidth={5} strokeDasharray="12 8" opacity={1 - reg * 0.7} /> : null}
        {I5X.map((x, i) => { const off = reg * 0.28 * (rnd('ro' + i) - 0.5) * 2; return (
          <g key={i}>
            <circle cx={rx(x)} cy={ry(I5Y[i] + off)} r={11} fill={P.raw} />
            {reg > 0 ? <text x={rx(x) + 14} y={ry(I5Y[i] + off) - 12} fill={C.dim} fontFamily={MONO} fontSize={18} opacity={reg}>z</text> : null}
          </g>
        ); })}
      </Svg>
      <Lbl at="interp" d={10} x={1060} y={320} c={P.hyp} s={30}>interpolation: through every point</Lbl>
      <Lbl at="interp" d={24} x={1060} y={366} c={C.dim} s={24}>5 points fix a degree-4 polynomial</Lbl>
      <Lbl at="extrap" d={20} x={1060} y={430} c={C.text} s={30}>extrapolation: beyond the data ?</Lbl>
      <Lbl at="reg" d={10} x={1060} y={500} c={C.text} s={30} mono>r = f(x) + ε</Lbl>
      <Lbl at="reg" d={20} x={1060} y={550} c={C.dim} s={24}>noise: hidden variables z we can't observe</Lbl>
      <Illus x={RP.x + 50} y={RP.y - 44} o={S.lin('interp', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0702 Fitting a line (residual squares)
const LIN = FITS[0];
export const S0702: React.FC = () => {
  const S = useS();
  const t = S.ease('fit', 40);
  const w0 = lerp(1.2, LIN[0], t), w1 = lerp(-0.2, LIN[1], t);
  const abs = S.on('abs') && !S.on('formula') ? 1 : 0;
  const pxPerUnit = RP.h / 3.2;
  const total = REG_X.reduce((a, x, i) => a + (REG_Y[i] - (w0 + w1 * x)) ** 2, 0) / REG_X.length;
  return (
    <>
      <H color={P.hyp}>Fitting a line</H>
      <Svg>
        <RAxes />
        {S.on('sq') ? REG_X.map((x, i) => {
          const yh = w0 + w1 * x, res = REG_Y[i] - yh, side = Math.abs(res) * pxPerUnit;
          return abs ? <line key={i} x1={rx(x)} y1={ry(REG_Y[i])} x2={rx(x)} y2={ry(yh)} stroke={P.neg} strokeWidth={5} /> :
            <rect key={i} x={rx(x)} y={Math.min(ry(REG_Y[i]), ry(yh))} width={side} height={side} fill={rgba(P.neg, 0.28)} stroke={P.neg} strokeWidth={2} opacity={S.lin('sq', 10, i * 3)} />;
        }) : null}
        {S.on('pts') ? <line x1={rx(-1.1)} y1={ry(w0 + w1 * -1.1)} x2={rx(1.1)} y2={ry(w0 + w1 * 1.1)} stroke={P.hyp} strokeWidth={5} opacity={S.lin('pts', 10, 10)} /> : null}
        {REG_X.map((x, i) => <circle key={i} cx={rx(x)} cy={ry(REG_Y[i])} r={11} fill={P.raw} opacity={S.lin('pts', 8, i * 2)} />)}
      </Svg>
      <Lbl at="pts" d={14} x={1060} y={320} c={P.hyp} s={32} mono>g(x) = w₁x + w₀</Lbl>
      {S.on('sq') ? (
        <div style={{position: 'absolute', left: 1060, top: 400, width: 600}}>
          <T s={26} w={700} c={P.neg}>{abs ? 'absolute error: |r − g(x)|' : 'each square: one squared error'}</T>
          <div style={{marginTop: 14, height: 26, borderRadius: 13, background: rgba(C.slate, 0.15), overflow: 'hidden'}}><div style={{height: '100%', width: `${Math.min(100, total * 140)}%`, background: rgba(P.neg, 0.8)}} /></div>
          <T s={24} w={600} c={C.dim} style={{marginTop: 6}}>E: the average squared error = {total.toFixed(3)}</T>
        </div>
      ) : null}
      <In at="formula" x={1060} y={600} w={640}>
        <div style={{padding: '14px 20px', borderRadius: 16, border: `2px solid ${C.line}`, background: rgba(C.panel2, 0.9), fontFamily: MONO, fontSize: 24, lineHeight: 1.6, color: C.text}}>
          w₁ = (Σ xᵗrᵗ − x̄ r̄ N) / (Σ (xᵗ)² − N x̄²)<br />w₀ = r̄ − w₁ x̄
        </div>
        <T s={22} w={600} c={C.dim} style={{marginTop: 6}}>solved exactly</T>
      </In>
      <Illus x={RP.x + 50} y={RP.y - 44} o={S.lin('pts', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0703 Higher orders (elastic band)
const NEWX = 0.7, NEWY = TRUEF(0.7) + 0.04;
export const S0703: React.FC = () => {
  const S = useS();
  const stage = S.on('six') ? 2 : S.on('quad') ? 1 : 0;
  const cue = ['line', 'quad', 'six'][stage];
  const el = interpolate(S.f, [S.at(cue), S.at(cue) + 40], [0, 1], {...CL, easing: Easing.elastic(1.4)});
  const from = FITS[Math.max(0, stage - 1)], to = FITS[stage];
  const f = (x: number) => (stage === 0 ? polyval(to, x) : lerp(polyval(from, x), polyval(to, x), el));
  const trainErr = (w: number[]) => REG_X.reduce((a, x, i) => a + (REG_Y[i] - polyval(w, x)) ** 2, 0) / REG_X.length;
  const errs = FITS.map(trainErr);
  const miss = S.on('miss');
  return (
    <>
      <H color={P.hyp}>Higher orders</H>
      <Svg>
        <RAxes />
        <path d={curveD(f, -0.95, 0.92)} fill="none" stroke={P.hyp} strokeWidth={5} opacity={S.lin('line', 10)} />
        {REG_X.map((x, i) => <circle key={i} cx={rx(x)} cy={ry(REG_Y[i])} r={11} fill={P.raw} />)}
        {miss ? <g opacity={S.lin('miss', 10)}><line x1={rx(NEWX)} y1={ry(NEWY)} x2={rx(NEWX)} y2={ry(polyval(FITS[2], NEWX))} stroke={P.neg} strokeWidth={4} strokeDasharray="6 6" /><circle cx={rx(NEWX)} cy={ry(NEWY)} r={13} fill="none" stroke={P.pos} strokeWidth={4} /></g> : null}
      </Svg>
      <div style={{position: 'absolute', left: 1080, top: 320}}>
        <T s={24} w={700} c={C.dim}>training error</T>
        {['order 1', 'order 2', 'order 6'].map((t, i) => i <= stage ? (
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 12}}>
            <span style={{fontFamily: MONO, fontSize: 24, width: 110, color: C.text}}>{t}</span>
            <div style={{width: Math.max(4, errs[i] * 1400), height: 22, borderRadius: 6, background: rgba(P.neg, 0.75)}} />
            <span style={{fontFamily: MONO, fontSize: 20, color: C.dim}}>{errs[i] < 1e-6 ? '0' : errs[i].toFixed(3)}</span>
          </div>
        ) : null)}
      </div>
      <Lbl at="six" d={30} x={1080} y={540} c={P.hyp} s={28}>threads every point</Lbl>
      <Lbl at="miss" d={10} x={1080} y={590} c={P.neg} s={28}>misses the trend</Lbl>
      <Illus x={RP.x + 50} y={RP.y - 44} o={S.lin('line', 10)} />
    </>
  );
};
