// Scenes for section 1: The parametric idea
import React from 'react';
import {vibrance} from '@remotion/effects/vibrance';
import {curves} from '@remotion/effects/curves';
import {C, FONT, MONO, H, Svg, Card, T, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {Mx, sb, sp, xt, ell, St, Pt, sig2, s2, Lbl, Txt, X, Y, path, area, Axes, Pl, D, lerp, clamp01, npdf, lik, Tick, Badge} from '../motifs';

// ---------------------------------------------------------------- F03 Assume the shape
const P03: Pl = {x: 140, y: 330, w: 760, h: 470, xr: [-3.6, 5.6], yr: [0, 18]};
const HM = D.hist.m, HS = Math.sqrt(D.hist.s2);
const bell03 = (u: number) => D.hist.n * D.hist.w * npdf(u, HM, HS);
const MUTED = '#8c9bb0';
const VIVID = '#5d9cf2';
const CAT = {x: 1020, y: 340, cw: 180, ch: 122, g: 16};
const MU_PX = [56, 72, 88, 104], SG_PX = [16, 24, 31.6, 40];
const cardBell = (mu: number, sg: number) => {
  const amp = 60 * Math.pow(31.6 / sg, 0.7);
  let d = '';
  for (let i = 0; i <= 60; i++) { const x = (180 * i) / 60; const y = 112 - amp * Math.exp(-((x - mu) ** 2) / (2 * sg * sg)); d += `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`; }
  return d;
};
const unknown03 = (u: number) => Math.max(0, 9 + 5 * Math.sin(u * 1.3 + 0.4) + 3 * Math.cos(u * 2.6) - 0.35 * (u - 1) ** 2);

export const F03: React.FC = () => {
  const S = useS();
  const stepP = S.ease('16.64s', 24), spreadP = S.ease('18.12s', 24);
  const pull = S.ease('24.48s', 26);
  const catOut = S.lin('29.64s', 12);
  const fadeBars = S.lin('36.16s', 24);
  const vib = S.lin('27.12s', S.at('28.80s') - S.at('27.12s'));
  const vibOn = S.on('27.12s') && !S.on('29.40s');
  const vivid = S.on('29.40s');
  const bellO = S.lin('24.48s', 8, 24);
  const reach = vib * 5.2;
  const bellSvg = (col: string, clip?: number) => (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      {clip !== undefined ? <defs><clipPath id={'vb' + (clip > 0 ? 'a' : 'b')}><rect x={X(P03, HM - clip)} y={0} width={Math.max(0, X(P03, HM + clip) - X(P03, HM - clip))} height={1080} /></clipPath></defs> : null}
      <g clipPath={clip !== undefined ? `url(#vb${clip > 0 ? 'a' : 'b'})` : undefined}>
        <path d={area(P03, bell03, -3.6, 5.6)} fill={rgba(col, 0.1)} />
        <path d={path(P03, bell03, -3.6, 5.6)} fill="none" stroke={col} strokeWidth={6} />
      </g>
    </svg>
  );
  return (
    <>
      <H color={C.blue}>Assume the shape</H>
      <Svg>
        <Axes p={P03} xt={[-2, 0, 2, 4]} xl="x" o={S.lin('2.32s', 10)} />
        {D.hist.counts.map((c: number, i: number) => {
          const lo = D.hist.lo + i * D.hist.w;
          const g = S.ease('2.32s', 16, i * 3);
          if (g <= 0) return null;
          const y0 = Y(P03, c * g);
          return <rect key={i} x={X(P03, lo) + 3} y={y0} width={X(P03, lo + D.hist.w) - X(P03, lo) - 6} height={P03.y + P03.h - y0} rx={4}
            fill={rgba(C.gold, 0.55 * (1 - fadeBars) + 0.0)} stroke={rgba(C.gold, 0.9 - 0.55 * fadeBars)} strokeWidth={2.5} />;
        })}
        {S.on('8.40s') && !S.on('10.92s', 10) ? <g opacity={S.lin('8.40s', 12) * (1 - S.lin('10.92s', 10))}>
          <path d={path(P03, unknown03, -3.4, 5.4)} fill="none" stroke={C.slate} strokeWidth={4} strokeDasharray="12 10" />
          <text x={X(P03, 1)} y={Y(P03, 16.5)} fill={C.slate} fontFamily={FONT} fontWeight={800} fontSize={64} textAnchor="middle">?</text>
        </g> : null}
      </Svg>
      <Illus x={150} y={870} t="82 values · for example" at="2.32s" />
      {/* the catalogue */}
      {S.on('10.92s') && catOut < 1 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - catOut, transform: `translateX(${(1 - S.sp('10.92s', 0, {damping: 18})) * 300}px)`}}>
          <div style={{position: 'absolute', left: CAT.x, top: 278, width: 4 * CAT.cw + 3 * CAT.g, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 34, color: S.on('16.64s') ? C.teal : C.dim}}>μ →</div>
          <div style={{position: 'absolute', left: 938, top: CAT.y + 230, fontFamily: FONT, fontWeight: 800, fontSize: 34, color: S.on('18.12s') ? C.teal : C.dim, lineHeight: 1.2, textAlign: 'center'}}>{sig2}<br />↓</div>
          {Array.from({length: 16}, (_, k) => {
            const r = Math.floor(k / 4), c = k % 4;
            const isPick = r === 2 && c === 2;
            const mu = lerp(88, MU_PX[c], stepP), sg = lerp(24, SG_PX[r], spreadP);
            const dimO = S.on('24.48s') && !isPick ? 0.3 : 1;
            if (isPick && S.on('24.48s')) return null;
            return (
              <div key={k} style={{position: 'absolute', left: CAT.x + c * (CAT.cw + CAT.g), top: CAT.y + r * (CAT.ch + CAT.g), width: CAT.cw, height: CAT.ch, borderRadius: 12, background: C.panel2, border: `2px solid ${rgba(C.teal, 0.35)}`, opacity: dimO, overflow: 'hidden'}}>
                <svg width={CAT.cw} height={CAT.ch} viewBox="0 0 180 122"><path d={cardBell(mu, sg)} fill="none" stroke={C.teal} strokeWidth={3.5} /></svg>
                {isPick && S.on('20.32s') ? <div style={{position: 'absolute', right: 6, top: 4, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.blue, background: rgba(C.bg, 0.85), borderRadius: 6, padding: '0 6px', opacity: S.lin('20.32s', 8)}}>θ = (μ, {sig2})</div> : null}
              </div>
            );
          })}
        </div>
      ) : null}
      {/* the pulled card flying to the plot */}
      {S.on('24.48s') && pull < 1 ? (() => {
        const x0 = CAT.x + 2 * (CAT.cw + CAT.g), y0 = CAT.y + 2 * (CAT.ch + CAT.g);
        const x = lerp(x0, P03.x, pull), y = lerp(y0, P03.y, pull), w = lerp(CAT.cw, P03.w, pull), h = lerp(CAT.ch, P03.h, pull);
        return (
          <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 12, background: rgba(C.panel2, 1 - pull), border: `2px solid ${rgba(C.blue, 0.6 * (1 - pull))}`, overflow: 'hidden'}}>
            <svg width={w} height={h} viewBox="0 0 180 122" preserveAspectRatio="none"><path d={cardBell(MU_PX[2], SG_PX[2])} fill="none" stroke={MUTED} strokeWidth={3.5} vectorEffect="non-scaling-stroke" /></svg>
          </div>
        );
      })() : null}
      {/* the bell on the data: muted, then flooded with colour (vibrance) */}
      {S.on('24.48s', 24) && !vivid ? <div style={{position: 'absolute', inset: 0, opacity: bellO}}>{bellSvg(MUTED)}</div> : null}
      {vibOn ? <Fx x={0} y={0} w={1920} h={1080} effects={[vibrance({amount: clamp01(vib)})]}>{bellSvg(MUTED, Math.max(0.01, reach))}</Fx> : null}
      {vivid ? bellSvg(VIVID) : null}
      {/* N(mu, sigma^2) and the plug */}
      {S.on('24.48s', 20) ? (
        <div style={{position: 'absolute', left: 140, top: 262, opacity: S.lin('24.48s', 10, 20)}}>
          <Mx s={46} c={C.blue} w={700}>N(<span style={{display: 'inline-block', minWidth: 96, textAlign: 'center'}}>{S.on('25.88s') ? <span style={{display: 'inline-block', transform: `translateY(${(1 - S.sp('25.88s')) * -50}px)`}}>0.87</span> : 'μ'}</span>, <span style={{display: 'inline-block', minWidth: 96, textAlign: 'center'}}>{S.on('25.88s', 6) ? <span style={{display: 'inline-block', transform: `translateY(${(1 - S.sp('25.88s', 6)) * -50}px)`}}>2.61</span> : sig2}</span>)</Mx>
        </div>
      ) : null}
      {/* statistics card */}
      {S.on('32.00s') ? (
        <div style={{position: 'absolute', left: 1020, top: 380, width: 770, opacity: S.lin('32.00s', 12), transform: `translateY(${(1 - S.sp('32.00s')) * 30}px)`}}>
          <Card color={C.slate} fill={false} pad="26px 34px">
            <T s={40} w={800} c={S.on('37.68s') ? C.green : C.slate}>{S.on('37.68s') ? 'sufficient statistics' : 'statistic'}</T>
            <T s={32} w={500} c={C.text} style={{marginTop: 8}}>anything computed from a sample</T>
            <div style={{display: 'flex', gap: 60, marginTop: 26, minHeight: 60}}>
              {S.on('34.40s') ? <span style={{opacity: S.lin('34.40s', 8)}}><Mx s={48} c={C.blue} w={700}>m = 0.87</Mx></span> : null}
              {S.on('34.96s') ? <span style={{opacity: S.lin('34.96s', 8)}}><Mx s={48} c={C.blue} w={700}>{s2} = 2.61</Mx></span> : null}
            </div>
          </Card>
        </div>
      ) : null}
      <Lbl at="36.16s" x={1030} y={760} c={C.dim} s={30} w={500}>two numbers carry the picture</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F04 The likelihood
const P04: Pl = {x: 120, y: 300, w: 860, h: 340, xr: [-1.5, 5], yr: [0, 0.45]};
const T04: Pl = {x: 120, y: 770, w: 860, h: 170, xr: [-1.5, 5], yr: [0, 1.3e-3]};
const FIVE: number[] = D.five.pts;
const prodAt = (mu: number) => FIVE.reduce((s, x) => s * npdf(x, mu, 1), 1);
const fmtH = (v: number) => (v < 0.001 ? v.toFixed(4) : v.toFixed(3));
const LEG = {x: 1150, dx: 150, base: 600, k: 600};

export const F04: React.FC = () => {
  const S = useS();
  // the bell's centre over time
  let mu = 0.8, bellO = 1;
  if (S.on('20.96s')) mu = lerp(0.8, 3.2, S.ease('20.96s', 60));
  const fS = S.at('29.36s');
  if (S.f >= fS) {
    if (S.f < fS + 6) { bellO = 1 - (S.f - fS) / 6; mu = 3.2; }
    else { bellO = Math.min(1, (S.f - fS - 6) / 4); mu = lerp(-1, 3, clamp01((S.f - fS - 10) / 66)); }
  }
  if (S.on('36.56s')) mu = lerp(3, D.five.argmax, S.ease('36.56s', 24));
  const worse = S.on('20.96s') && !S.on('29.36s');
  const bc = worse ? C.red : C.blue;
  const bell = (u: number) => npdf(u, mu, 1);
  const hs = FIVE.map(x => npdf(x, mu, 1));
  const stickO = S.lin('6.00s', 12);
  const lift = S.ease('13.84s', 22);
  const sweepTo = S.f >= fS + 10 ? lerp(-1, 3, clamp01((S.f - fS - 10) / 66)) : -1;
  const fixedP = S.lin('31.68s', 10);
  return (
    <>
      <H color={C.blue}>The likelihood</H>
      <Svg>
        <Axes p={P04} xt={[-1, 0, 1, 2, 3, 4, 5]} xl="x" />
        <g opacity={bellO}>
          <path d={area(P04, bell, -1.5, 5)} fill={rgba(bc, 0.12)} />
          <path d={path(P04, bell, -1.5, 5)} fill="none" stroke={bc} strokeWidth={5} />
        </g>
        {S.on('6.00s') ? FIVE.map((x, i) => <line key={i} x1={X(P04, x)} y1={P04.y + P04.h} x2={X(P04, x)} y2={lerp(P04.y + P04.h, Y(P04, hs[i]), S.ease('6.00s', 14, i * 2))} stroke={i === 0 && S.on('25.44s') && !S.on('29.36s') ? C.red : C.blue} strokeWidth={6} strokeLinecap="round" opacity={stickO} />) : null}
        {FIVE.map((x, i) => <circle key={i} cx={X(P04, x)} cy={P04.y + P04.h} r={11} fill={C.gold} stroke={fixedP > 0 ? '#5a3d0a' : C.bg} strokeWidth={2 + 3 * fixedP} />)}
        {/* likelihood trace */}
        {S.on('29.36s') ? <g opacity={S.lin('29.36s', 10)}>
          <Axes p={T04} xt={[-1, 0, 1, 2, 3, 4]} xl="θ" />
          {sweepTo > -1 ? <path d={path(T04, prodAt, -1, sweepTo, 200)} fill="none" stroke={C.teal} strokeWidth={5} /> : null}
        </g> : null}
        {S.on('36.56s') ? <g opacity={S.lin('36.56s', 10)}>
          <line x1={X(T04, D.five.argmax)} y1={Y(T04, D.five.max) + 10} x2={X(T04, D.five.argmax)} y2={T04.y + T04.h} stroke={C.blue} strokeWidth={3} strokeDasharray="8 8" />
          <circle cx={X(T04, D.five.argmax)} cy={Y(T04, D.five.max)} r={10} fill={C.blue} />
        </g> : null}
      </Svg>
      <Illus x={130} y={250} t="for example · σ = 1" at="0.2s" />
      {/* height labels on the plot, until the legs take them */}
      {S.on('6.00s') ? FIVE.map((x, i) => (
        <div key={i} style={{position: 'absolute', left: i < 3 ? X(P04, x) - 96 : X(P04, x) + 10, width: 86, textAlign: i < 3 ? 'right' : 'left', top: Y(P04, hs[i]) - 30, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.blue, background: rgba(C.bg, 0.8), borderRadius: 6, opacity: S.lin('6.00s', 10, 6 + i * 2) * (1 - S.lin('13.84s', 8))}}>{fmtH(hs[i])}</div>
      )) : null}
      <Lbl at="29.36s" d={6} x={T04.x + 560} y={T04.y + 30} c={C.teal} s={26} w={700}>the product, for each θ</Lbl>
      <Lbl at="31.68s" x={P04.x + 620} y={P04.y + P04.h + 66} c={C.dim} s={26} w={500}>the data stay put</Lbl>
      <Lbl at="36.56s" x={X(T04, D.five.argmax) + 18} y={Y(T04, D.five.max) - 20} c={C.blue} s={30} w={700}>θ = 0.78</Lbl>
      {/* the accumulator: five legs multiplied */}
      {S.on('13.84s') ? (
        <>
          <Svg>
            {FIVE.map((x, i) => {
              const sx = lerp(X(P04, x), LEG.x + i * LEG.dx, lift), base = lerp(P04.y + P04.h, LEG.base, lift);
              const k = lerp(P04.h / 0.45, LEG.k, lift);
              const col = i === 0 && S.on('25.44s') && !S.on('29.36s') ? C.red : C.blue;
              return <g key={i}>
                <rect x={sx - 14} y={base - hs[i] * k} width={28} height={Math.max(1, hs[i] * k)} rx={6} fill={rgba(col, 0.35)} stroke={col} strokeWidth={3} />
              </g>;
            })}
            {lift >= 1 ? [0, 1, 2, 3].map(i => <text key={i} x={LEG.x + i * LEG.dx + LEG.dx / 2} y={LEG.base - 40} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={40} textAnchor="middle">×</text>) : null}
          </Svg>
          {lift >= 1 ? FIVE.map((_, i) => (
            <div key={i} style={{position: 'absolute', left: LEG.x + i * LEG.dx - 70, width: 140, textAlign: 'center', top: LEG.base + 12, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: i === 0 && S.on('25.44s') && !S.on('29.36s') ? C.red : C.text}}>{fmtH(hs[i])}</div>
          )) : null}
        </>
      ) : null}
      <Lbl at="13.84s" d={18} x={1120} y={700} c={C.dim} s={26} w={500}><Badge x={0} y={0} t="illustration" o={1} /><span style={{marginLeft: 215}}>every leg must come in</span></Lbl>
      <Lbl at="14.64s" out="20.96s" x={LEG.x + 2 * LEG.dx} y={760} center c={C.blue} s={44} w={700}>= 1.2 × 10{sp('−3')}</Lbl>
      <Lbl at="26.64s" out="29.36s" x={LEG.x + 2 * LEG.dx} y={760} center c={C.red} s={44} w={700}>= 5.2 × 10{sp('−10')}</Lbl>
      <Lbl at="16.80s" x={LEG.x + 2 * LEG.dx} y={262} center c={C.text} s={44} w={600}>{ell}(θ | X) = {Pt} p({xt} | θ)</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F05 Take the log
const PA: Pl = {x: 140, y: 500, w: 620, h: 220, xr: [0, 1], yr: [0, 0.0025]};
const PB: Pl = {x: 1150, y: 500, w: 620, h: 220, xr: [0, 1], yr: [-22, -4]};
const STRIP = {x: 140, y: 772, w: 620, h: 54};
const TC_X = [0, 0.01, 0.025, 0.05, 0.1, 0.2, 0.35, 0.5, 0.7, 1];
const tone = (x: number) => Math.log(1 + 40 * x) / Math.log(41);
const TC: [number, number][] = TC_X.map(x => [x, +tone(x).toFixed(4)]);
const tcInterp = (v: number) => { for (let i = 1; i < TC.length; i++) if (v <= TC[i][0]) { const [a, fa] = TC[i - 1], [b, fb] = TC[i]; return fa + ((v - a) / (b - a)) * (fb - fa); } return 1; };
const PEAK = lik(0.7);
const Strip: React.FC<{remap?: boolean; id: string}> = ({remap, id}) => (
  <svg width={STRIP.w} height={STRIP.h} style={{position: 'absolute', left: 0, top: 0}}>
    <defs><linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
      {Array.from({length: 121}, (_, i) => { const p = i / 120; let g = lik(p) / PEAK; if (remap) g = tcInterp(g); const v = Math.round(g * 255); return <stop key={i} offset={p} stopColor={`rgb(${v},${v},${v})`} />; })}
    </linearGradient></defs>
    <rect x={0} y={0} width={STRIP.w} height={STRIP.h} rx={6} fill={`url(#${id})`} />
  </svg>
);
const FACT = D.five.h8 as number[];

export const F05: React.FC = () => {
  const S = useS();
  const flip = S.lin('8.00s', 12);
  const contract = S.ease('9.68s', 20);
  const fxOn = S.on('11.84s') && !S.on('14.60s');
  const amt = clamp01(S.lin('11.84s', 60));
  const remapped = S.on('14.60s');
  const stripO = S.lin('11.04s', 12) * (1 - S.lin('20.08s', 14));
  const logL = (p: number) => Math.log(lik(p));
  const tcIn = S.ease('11.84s', 20);
  return (
    <>
      <H color={C.blue}>Take the log</H>
      <Lbl at="4.24s" x={140} y={232} s={46} c={C.text}>L(θ | X) = log {ell}(θ | X)</Lbl>
      {/* the accumulator row returns; × turns into +, each factor gains a log */}
      {S.on('2.00s') && contract < 1 ? (
        <div style={{position: 'absolute', left: lerp(140, 640, contract), top: lerp(330, 232, contract), opacity: S.lin('2.00s', 10) * (1 - contract), transform: `scale(${1 - 0.5 * contract})`, transformOrigin: 'left top', display: 'flex', alignItems: 'center', gap: 14, whiteSpace: 'nowrap'}}>
          {FACT.map((v, i) => (
            <React.Fragment key={i}>
              <div style={{display: 'flex', alignItems: 'flex-end', gap: 8}}>
                <svg width={16} height={60}><rect x={1} y={60 - v * 140} width={14} height={v * 140} rx={4} fill={rgba(C.blue, 0.4)} stroke={C.blue} strokeWidth={2} /></svg>
                <span style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text}}>
                  {S.on('8.00s') ? <span style={{color: C.blue, opacity: S.lin('8.00s', 10, 4 + i * 2)}}>log </span> : null}{v.toFixed(3)}
                </span>
              </div>
              {i < 4 ? <span style={{display: 'inline-block', width: 40, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 44, color: C.dim, transform: `scaleX(${Math.abs(Math.cos(Math.PI * flip))})`}}>{flip < 0.5 ? '×' : '+'}</span> : null}
            </React.Fragment>
          ))}
        </div>
      ) : null}
      {S.on('9.68s', 10) ? <div style={{position: 'absolute', left: 640, top: 232, opacity: S.lin('9.68s', 10, 10)}}><Mx s={46} c={C.text}>= {St} log p({xt} | θ)</Mx></div> : null}
      {/* the coin's likelihood, a brightness strip, and the tone curve */}
      <Svg>
        {S.on('11.04s') ? <g opacity={S.lin('11.04s', 12)}>
          <Axes p={PA} xt={[0, 0.5, 1]} fmt={v => String(v)} xl="p" />
          <path d={path(PA, lik, 0, 1, 200)} fill="none" stroke={C.teal} strokeWidth={5} />
          <line x1={X(PA, 0.7)} y1={PA.y - 10} x2={X(PA, 0.7)} y2={PA.y + PA.h} stroke={C.gold} strokeWidth={2.5} />
          <line x1={X(PA, 0.7)} y1={PA.y + PA.h} x2={X(PA, 0.7)} y2={STRIP.y} stroke={C.gold} strokeWidth={2.5} opacity={stripO} />
        </g> : null}
        {S.on('19.12s') ? <g opacity={S.lin('19.12s', 10)}>
          <Axes p={PB} xt={[0, 0.5, 1]} fmt={v => String(v)} xl="p" />
          <path d={path(PB, logL, 0.045, 0.975, 200)} fill="none" stroke={C.blue} strokeWidth={5} style={{strokeDasharray: 1400, strokeDashoffset: 1400 * (1 - S.ease('19.12s', 24))}} />
          <line x1={X(PB, 0.7)} y1={PB.y - 10} x2={X(PB, 0.7)} y2={PB.y + PB.h} stroke={C.gold} strokeWidth={2.5} />
        </g> : null}
      </Svg>
      <Lbl at="11.04s" x={PA.x + 10} y={PA.y - 64} c={C.teal} s={32} w={700}>{ell}(p) = p{sp('7')}(1 − p){sp('3')}</Lbl>
      <Lbl at="19.12s" x={PB.x + 10} y={PB.y - 64} c={C.blue} s={32} w={700}>log {ell}(p)</Lbl>
      <Lbl at="19.12s" d={10} x={X(PB, 0.7) + 14} y={PB.y + PB.h - 50} c={C.gold} s={26} w={700}>0.7</Lbl>
      {S.on('11.04s') && stripO > 0 ? (
        <div style={{position: 'absolute', left: STRIP.x, top: STRIP.y, width: STRIP.w, height: STRIP.h, opacity: stripO}}>
          {fxOn ? <Fx w={STRIP.w} h={STRIP.h} effects={[curves({points: TC, interpolation: 'linear', amount: amt})]}><Strip id="stA" /></Fx> : <Strip id={remapped ? 'stR' : 'stP'} remap={remapped} />}
          <div style={{position: 'absolute', left: X(PA, 0.7) - STRIP.x - 1.5, top: -2, width: 3, height: STRIP.h + 4, background: C.gold}} />
        </div>
      ) : null}
      {S.on('11.04s') && stripO > 0 ? <div style={{opacity: stripO}}><Illus x={STRIP.x} y={STRIP.y + STRIP.h + 16} t="illustration: brightness = likelihood" /></div> : null}
      {S.on('11.84s') && stripO > 0 ? (
        <div style={{position: 'absolute', left: 840, top: 540, width: 220, opacity: stripO * S.lin('11.84s', 8)}}>
          <svg width={220} height={220} viewBox="0 0 220 220">
            <rect x={10} y={10} width={200} height={200} rx={10} fill={C.panel} stroke={C.line} strokeWidth={2} />
            <line x1={30} y1={190} x2={190} y2={30} stroke={rgba(C.dim, 0.4)} strokeWidth={2} strokeDasharray="5 6" />
            <path d={Array.from({length: 81}, (_, i) => { const x = i / 80; return `${i ? 'L' : 'M'}${(30 + 160 * x).toFixed(1)},${(190 - 160 * tcInterp(x)).toFixed(1)}`; }).join('')} fill="none" stroke={C.gold} strokeWidth={4} style={{strokeDasharray: 320, strokeDashoffset: 320 * (1 - tcIn)}} />
          </svg>
          <div style={{textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>tone curve: log</div>
        </div>
      ) : null}
      <Lbl at="17.20s" out="20.08s" x={STRIP.x} y={892} c={C.text} s={28} w={500}>an increasing remap: the brightest stays brightest</Lbl>
      {[{at: '23.84s', t: 'a product becomes a sum', x: 140}, {at: '25.44s', t: 'term by term', x: 760}, {at: '30.32s', t: 'exponents come down', x: 1240}].map((it, i) => (
        <Lbl key={i} at={it.at} x={it.x} y={900} c={C.text} s={34} w={600}><Tick s={1.1} /> {it.t}</Lbl>
      ))}
    </>
  );
};
