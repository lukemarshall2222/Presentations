// Scenes for section 3: Judging an estimator
import React from 'react';
import {contrast} from '@remotion/effects/contrast';
import {C, FONT, MONO, H, Svg, Ring, rgba, useS, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {Mx, sb, sp, Fr, xt, St, sig2, s2, Lbl, Txt, X, Y, path, area, Axes, Pl, D, lerp, clamp01, npdf, ChipS, Tick, Badge, mixHex} from '../motifs';

// ---------------------------------------------------------------- F13 Bias and variance
const G: number[] = D.guess.pts;
const ST: Pl = {x: 200, y: 560, w: 1520, h: 140, xr: [3, 7], yr: [0, 1]};
const CHIP_T = ['12.64s', '13.60s', '14.24s', '14.24s', '14.24s', '14.24s', '14.24s'];
const CHIP_D = [0, 0, 0, 5, 10, 15, 20];
const Rake: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => (
  <g opacity={o}>
    <line x1={x} y1={y + 34} x2={x + 230} y2={y + 300} stroke={C.brass} strokeWidth={8} strokeLinecap="round" />
    <rect x={x - 46} y={y + 28} width={92} height={14} rx={5} fill={C.brass} />
  </g>
);
const SMALL = [
  {lab: 'low bias · low variance', c: 6, s: 0.15},
  {lab: 'low bias · high variance', c: 6, s: 0.6},
  {lab: 'high bias · low variance', c: 4.6, s: 0.15},
  {lab: 'high bias · high variance', c: 4.6, s: 0.6},
];
const OFFS = [-1.2, -0.5, 0.1, 0.6, 1.0];
export const F13: React.FC = () => {
  const S = useS();
  const shrink = S.ease('28.68s', 20);
  const Ed = D.guess.Ed;
  const light = (i: number) => {
    // 0 neither, 1 and 2 one problem each, 3 both
    if (S.on('32.96s')) return i === 0 ? 1 : 0.3;
    if (S.on('30.88s')) return i === 0 ? 1 : 0.45;
    if (S.on('30.36s')) return i === 3 ? 1 : 0.45;
    if (S.on('29.20s')) return i === 1 || i === 2 ? 1 : 0.45;
    return 0.8;
  };
  return (
    <>
      <H color={C.red}>Bias and variance</H>
      {/* the rule d: sample in, number out */}
      {S.on('4.96s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: S.lin('4.96s', 10) * (1 - shrink)}}>
          <div style={{position: 'absolute', left: 560, top: 300, width: 190, height: 96, borderRadius: 12, border: `2.5px solid ${C.gold}`, background: rgba(C.gold, 0.08), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, transform: `translateX(${lerp(-60, 0, S.ease('4.96s', 14))}px)`}}>
            {[0, 1, 2, 3, 4].map(i => <div key={i} style={{width: 18, height: 18, borderRadius: 9, background: C.gold}} />)}
          </div>
          <div style={{position: 'absolute', left: 820, top: 296, width: 120, height: 104, borderRadius: 14, background: C.panel2, border: `3px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 56, fontWeight: 800, color: C.text}}>d</div>
          <div style={{position: 'absolute', left: 990, top: 318, fontFamily: FONT, fontSize: 44, fontWeight: 700, color: C.blue, opacity: S.lin('4.96s', 10, 14)}}>a guess for θ</div>
          <Svg><line x1={760} y1={348} x2={808} y2={348} stroke={C.dim} strokeWidth={4} /><line x1={950} y1={348} x2={980} y2={348} stroke={C.dim} strokeWidth={4} /></Svg>
        </div>
      ) : null}
      {/* the strip, shrinking to the top at s1 */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '960px 560px', transform: `translateY(${-shrink * 300}px) scale(${1 - 0.45 * shrink})`}}>
        <div style={{position: 'absolute', left: ST.x - 40, top: ST.y, width: ST.w + 80, height: ST.h, borderRadius: 18, background: C.felt, border: `2px solid ${rgba('#3f5a4c', 0.8)}`}} />
        <Svg>
          <Axes p={ST} xt={[3, 4, 5, 6, 7]} />
          {S.on('20.24s') ? <rect x={X(ST, Ed)} y={ST.y + 4} width={X(ST, 6) - X(ST, Ed)} height={ST.h - 8} fill={rgba(C.red, 0.2 * S.lin('20.24s', 12))} /> : null}
          <line x1={X(ST, 6)} y1={ST.y - 30} x2={X(ST, 6)} y2={ST.y + ST.h} stroke={C.gold} strokeWidth={7} strokeLinecap="round" />
          <circle cx={X(ST, 6)} cy={ST.y - 30} r={10} fill={C.gold} />
          {G.map((g, i) => {
            const t = S.at(CHIP_T[i], CHIP_D[i]);
            if (S.f < t) return null;
            const q = S.ease(t, 10);
            const y = lerp(ST.y + 330, ST.y + 70, q);
            const rakeO = q < 1 ? 1 : Math.max(0, 1 - (S.f - t - 10) / 6);
            return <g key={i}>
              {rakeO > 0 ? <Rake x={X(ST, g)} y={y} o={rakeO} /> : null}
              <ChipS x={X(ST, g)} y={y} r={26} c={C.blue} />
            </g>;
          })}
          {S.on('17.28s') ? <circle cx={X(ST, Ed)} cy={ST.y + 70} r={40} fill="none" stroke={C.blue} strokeWidth={5} opacity={S.lin('17.28s', 10)} transform={`translate(${X(ST, Ed)},${ST.y + 70}) scale(${0.6 + 0.4 * S.sp('17.28s')}) translate(${-X(ST, Ed)},${-(ST.y + 70)})`} /> : null}
          {S.on('23.28s') ? <g opacity={S.lin('23.28s', 8)}>
            <line x1={X(ST, 6) - 10} y1={ST.y - 70} x2={lerp(X(ST, 6) - 10, X(ST, Ed) + 22, S.ease('23.28s', 14))} y2={ST.y - 70} stroke={C.red} strokeWidth={5} />
            <polygon points={`${X(ST, Ed)},${ST.y - 70} ${X(ST, Ed) + 24},${ST.y - 82} ${X(ST, Ed) + 24},${ST.y - 58}`} fill={C.red} opacity={S.lin('23.28s', 6, 10)} />
          </g> : null}
          {S.on('24.96s') ? <path d={`M${X(ST, 3.6)},${ST.y + ST.h + 66} L${X(ST, 3.6)},${ST.y + ST.h + 82} L${X(ST, 6)},${ST.y + ST.h + 82} L${X(ST, 6)},${ST.y + ST.h + 66}`} fill="none" stroke={C.blue} strokeWidth={4} opacity={S.lin('24.96s', 10)} /> : null}
        </Svg>
        <Lbl out="28.68s" at="12.64s" d={8} x={X(ST, 3.6)} y={ST.y + 6} center c={C.blue} s={26} w={700}>d{sb('1')}</Lbl>
        <Lbl out="28.68s" at="13.60s" d={8} x={X(ST, 4.1)} y={ST.y + 6} center c={C.blue} s={26} w={700}>d{sb('2')}</Lbl>
        <Txt x={X(ST, 6) + 20} y={ST.y - 50} c={C.gold} s={32} w={700} o={1 - shrink}>θ = 6</Txt>
        <Lbl out="28.68s" at="17.28s" x={X(ST, Ed) - 30} y={ST.y + ST.h + 96} right c={C.blue} s={30} w={700}>E[d] = 4.81</Lbl>
        <Lbl out="28.68s" at="23.28s" x={(X(ST, 6) + X(ST, Ed)) / 2} y={ST.y - 130} center c={C.red} s={34} w={700}>bias = E[d] − θ = −1.19</Lbl>
        <Lbl out="28.68s" at="27.60s" x={X(ST, 6) + 30} y={ST.y + ST.h + 56} c={C.blue} s={32} w={700}>variance = 0.61</Lbl>
        {shrink < 1 ? <div style={{opacity: 1 - shrink}}><Illus x={ST.x - 40} y={ST.y + ST.h + 130} t="seven guesses · for example" at="12.64s" /></div> : null}
      </div>
      {/* four small strips */}
      {S.on('28.68s') ? SMALL.map((sm, i) => {
        const x0 = i % 2 ? 1000 : 160, y0 = i < 2 ? 520 : 770;
        const P: Pl = {x: x0 + 40, y: y0 + 60, w: 680, h: 90, xr: [3, 7], yr: [0, 1]};
        const L = light(i);
        const won = S.on('32.96s') && i === 0;
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('28.68s', 10, 4 + i * 2) * L}}>
            <div style={{position: 'absolute', left: x0, top: y0, width: 760, height: 200, borderRadius: 16, background: C.felt, border: `${won ? 5 : 2}px solid ${won ? C.green : rgba('#3f5a4c', 0.9)}`}} />
            <div style={{position: 'absolute', left: x0 + 22, top: y0 + 12, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{sm.lab}</div>
            <Svg>
              <line x1={P.x} y1={P.y + P.h} x2={P.x + P.w} y2={P.y + P.h} stroke={C.slate} strokeWidth={3} />
              <line x1={X(P, 6)} y1={P.y + 6} x2={X(P, 6)} y2={P.y + P.h} stroke={C.gold} strokeWidth={6} />
              {OFFS.map((o, k) => {
                const t = S.at('28.68s', 8 + k * 2 + i);
                if (S.f < t) return null;
                const q = S.ease(t, 8);
                return <ChipS key={k} x={X(P, sm.c + o * sm.s)} y={lerp(P.y + 140, P.y + 52, q)} r={18} c={C.blue} />;
              })}
            </Svg>
          </div>
        );
      }) : null}
    </>
  );
};

// ---------------------------------------------------------------- F14 Mean square error
const ST2: Pl = {x: 170, y: 250, w: 800, h: 110, xr: [3, 7], yr: [0, 1]};
const TRI = {x: 300, y: 960, k: 230};
export const F14: React.FC = () => {
  const S = useS();
  const Ed = D.guess.Ed;
  const vLeg = D.guess.sd * TRI.k, bLeg = Math.abs(D.guess.bias) * TRI.k;
  const p1 = S.ease('18.32s', 16), p2 = S.ease('21.64s', 16), p3 = S.ease('28.88s', 18);
  const closed = S.on('27.60s');
  const gap = closed ? 0 : 14;
  return (
    <>
      <H color={C.red}>Mean square error</H>
      {/* callback: the chips on their strip */}
      <div style={{position: 'absolute', left: ST2.x - 30, top: ST2.y, width: ST2.w + 60, height: ST2.h, borderRadius: 14, background: C.felt, border: `2px solid ${rgba('#3f5a4c', 0.8)}`}} />
      <Svg>
        <Axes p={ST2} xt={[3, 4, 5, 6, 7]} s={22} />
        <line x1={X(ST2, 6)} y1={ST2.y - 16} x2={X(ST2, 6)} y2={ST2.y + ST2.h} stroke={C.gold} strokeWidth={6} />
        {S.on('7.04s') ? G.map((g, i) => {
          const x1 = X(ST2, g), x2 = X(ST2, 6), h = 18 + i * 9;
          return <path key={i} d={`M${x1},${ST2.y + 40} Q${(x1 + x2) / 2},${ST2.y + 40 - h * 1.4} ${x2},${ST2.y + 40}`} fill="none" stroke={C.red} strokeWidth={2.5} opacity={S.lin('7.04s', 8, i * 2)} />;
        }) : null}
        {G.map((g, i) => <ChipS key={i} x={X(ST2, g)} y={ST2.y + 62} r={17} c={C.blue} />)}
      </Svg>
      <Lbl at="2.40s" x={1060} y={262} c={C.text} s={46} w={600}>r(d, θ) = E[(d − θ){sp('2')}]</Lbl>
      <Lbl at="9.96s" x={1060} y={328} c={C.red} s={46} w={700}>= 2.02</Lbl>
      {/* add and subtract E[d] */}
      {S.on('11.28s') ? <div style={{position: 'absolute', left: 140, top: 440}}>
        <Mx s={46}>E[(d − θ){sp('2')}] = E[(d <span style={{display: 'inline-block', color: C.gold, opacity: S.lin('11.28s', 12), transform: `translateY(${(1 - S.ease('11.28s', 16)) * -50}px)`}}>− E[d] + E[d]</span> − θ){sp('2')}]</Mx>
      </div> : null}
      <Lbl at="14.96s" x={140} y={556} c={S.on('18.32s') ? C.blue : C.text} s={46} w={600}>= E[(d − E[d]){sp('2')}]</Lbl>
      {S.on('22.80s') ? <div style={{position: 'absolute', left: 580, top: 556, opacity: S.lin('22.80s', 10) * (closed ? 0.4 : 0.75)}}>
        <Mx s={46} c={C.dim}>+ 2(E[d] − θ) · <span style={{textDecoration: closed ? 'line-through' : undefined}}>E[d − E[d]]</span></Mx>
      </div> : null}
      <Lbl at="14.96s" d={6} x={1240} y={556} c={S.on('20.88s') ? C.red : C.text} s={46} w={600}>+ (E[d] − θ){sp('2')}</Lbl>
      <Lbl at="18.32s" x={150} y={626} c={C.blue} s={36} mono w={700}>0.61</Lbl>
      <Lbl at="27.60s" x={1010} y={626} c={C.dim} s={36} mono w={700}>0</Lbl>
      <Lbl at="20.88s" x={1250} y={626} c={C.red} s={36} mono w={700}>1.41</Lbl>
      {/* the right triangle */}
      <Svg>
        {S.on('18.32s') ? <line x1={TRI.x} y1={TRI.y} x2={TRI.x + vLeg * p1} y2={TRI.y} stroke={C.blue} strokeWidth={8} strokeLinecap="round" /> : null}
        {S.on('21.64s') ? <line x1={TRI.x + vLeg + gap} y1={TRI.y - gap} x2={TRI.x + vLeg + gap} y2={TRI.y - gap - bLeg * p2} stroke={C.red} strokeWidth={8} strokeLinecap="round" /> : null}
        {closed ? <path d={`M${TRI.x + vLeg - 26},${TRI.y} L${TRI.x + vLeg - 26},${TRI.y - 26} L${TRI.x + vLeg},${TRI.y - 26}`} fill="none" stroke={C.text} strokeWidth={3} opacity={S.lin('27.60s', 8)} /> : null}
        {S.on('28.88s') ? <line x1={TRI.x} y1={TRI.y} x2={TRI.x + vLeg * p3} y2={TRI.y - bLeg * p3} stroke={C.green} strokeWidth={8} strokeLinecap="round" /> : null}
      </Svg>
      <Lbl at="18.32s" d={10} x={TRI.x + vLeg / 2} y={TRI.y + 12} center c={C.blue} s={28} w={700}>√0.61 = 0.78</Lbl>
      <Lbl at="21.64s" d={10} x={TRI.x + vLeg + 30} y={TRI.y - bLeg / 2 - 18} c={C.red} s={28} w={700}>1.19</Lbl>
      <Lbl at="28.88s" d={10} x={TRI.x + vLeg / 2 - 30} y={TRI.y - bLeg / 2 - 70} right c={C.green} s={30} w={700}>√error</Lbl>
      <Lbl at="28.88s" d={10} x={TRI.x + vLeg / 2 - 30} y={TRI.y - bLeg / 2 - 30} right c={C.green} s={28} w={700}>√2.02 = 1.42</Lbl>
      <Lbl at="31.28s" x={760} y={760} c={C.text} s={50} w={700}>error = <span style={{color: C.blue}}>variance</span> + <span style={{color: C.red}}>bias{sp('2')}</span></Lbl>
      <Lbl at="31.28s" d={6} x={760} y={846} c={C.dim} s={28} w={500}><Badge x={0} y={2} t="illustration" /><span style={{marginLeft: 215}}>no cross term, so the two parts add</span></Lbl>
      <Lbl at="31.28s" d={6} x={975} y={886} c={C.dim} s={28} w={500}>like the sides of a right triangle</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F15 The sample mean is unbiased
const LN = {x0: 300, x1: 1620, y: 470, mu: 960, k: 200};
const UP = [0.4, 0.9, 1.5], DN = [-0.5, -1.0, -1.3];
const BP: Pl = {x: 360, y: 560, w: 1200, h: 380, xr: [-2, 2], yr: [0, 3.37]};
export const F15: React.FC = () => {
  const S = useS();
  const nStep = S.on('21.36s') ? 2 : S.on('19.12s') ? 1 : 0;
  const Ns = [4, 16, 64];
  const sdOf = (k: number) => 1 / Math.sqrt(Ns[k]);
  const tr = nStep === 0 ? 1 : S.ease(nStep === 1 ? '19.12s' : '21.36s', 20);
  const sd = nStep === 0 ? sdOf(0) : lerp(sdOf(nStep - 1), sdOf(nStep), tr);
  const rise = S.ease('16.08s', 20);
  const bell = (u: number) => npdf(u, 0, sd) * rise;
  return (
    <>
      <H color={C.blue}>The sample mean is unbiased</H>
      <Lbl at="4.80s" x={140} y={250} s={46} c={C.text}>E[m] = E<Mx s={46}>[<Fr n={<>{St} {xt}</>} d="N" />]</Mx></Lbl>
      <Lbl at="7.28s" x={520} y={250} s={46} c={C.text}>= <Fr n="1" d="N" /> {St} E[{xt}]</Lbl>
      <Lbl at="8.40s" x={830} y={250} s={46} c={C.blue} w={700}>= μ</Lbl>
      <Lbl at="10.32s" x={980} y={256} s={40} c={C.green} w={700}><Tick s={1.1} /> unbiased</Lbl>
      <Svg>
        <line x1={LN.x0} y1={LN.y} x2={LN.x1} y2={LN.y} stroke={C.slate} strokeWidth={3} />
        <line x1={LN.mu} y1={LN.y - 26} x2={LN.mu} y2={LN.y + 26} stroke={C.gold} strokeWidth={5} />
        {UP.map((o, i) => S.on('12.40s', i * 3) ? <line key={'u' + i} x1={LN.mu + o * LN.k} y1={LN.y - 20} x2={LN.mu + o * LN.k} y2={LN.y + 20} stroke={C.blue} strokeWidth={5} opacity={S.lin('12.40s', 6, i * 3)} /> : null)}
        {DN.map((o, i) => S.on('13.28s', i * 3) ? <line key={'d' + i} x1={LN.mu + o * LN.k} y1={LN.y - 20} x2={LN.mu + o * LN.k} y2={LN.y + 20} stroke={C.blue} strokeWidth={5} opacity={S.lin('13.28s', 6, i * 3)} /> : null)}
        {S.on('15.12s') ? <polygon points={`${LN.mu},${LN.y - 30} ${LN.mu - 14},${LN.y - 54} ${LN.mu + 14},${LN.y - 54}`} fill={C.blue} transform={`translate(0,${(1 - S.ease('15.12s', 12)) * -30})`} /> : null}
        {/* the bell of m, squeezed by N */}
        {S.on('16.08s') ? <g>
          <line x1={BP.x} y1={BP.y + BP.h} x2={BP.x + BP.w} y2={BP.y + BP.h} stroke={C.slate} strokeWidth={3} />
          {nStep >= 1 ? <path d={path(BP, u => npdf(u, 0, sdOf(0)), -2, 2)} fill="none" stroke={rgba(C.blue, 0.25)} strokeWidth={3} /> : null}
          {nStep >= 2 ? <path d={path(BP, u => npdf(u, 0, sdOf(1)), -2, 2)} fill="none" stroke={rgba(C.blue, 0.25)} strokeWidth={3} /> : null}
          <path d={area(BP, bell, -2, 2, 300)} fill={rgba(C.blue, 0.15)} />
          <path d={path(BP, bell, -2, 2, 300, false)} fill="none" stroke={C.blue} strokeWidth={5} />
          <line x1={X(BP, 0)} y1={BP.y + BP.h} x2={X(BP, 0)} y2={BP.y + BP.h + 14} stroke={C.gold} strokeWidth={4} />
        </g> : null}
      </Svg>
      <Txt x={LN.mu} y={LN.y + 34} center c={C.gold} s={34} w={700}>μ</Txt>
      <Lbl at="16.08s" x={X(BP, 0)} y={BP.y + BP.h + 16} center c={C.gold} s={30} w={700}>μ</Lbl>
      {S.on('16.08s') ? <div style={{position: 'absolute', left: X(BP, 1.18 * sd) + 16, top: Y(BP, npdf(0, 0, sd) * rise / 2) - 20, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.blue, opacity: S.lin('16.08s', 10, 10)}}>σ/{[2, 4, 8][nStep]}</div> : null}
      <Lbl at="16.08s" x={1240} y={580} c={C.blue} s={36} w={700}>Var(m) = <Fr n={sig2} d="N" /></Lbl>
      <Lbl at="19.12s" x={1240} y={680} c={C.text} s={36} mono w={700}>N = {Ns[nStep]}</Lbl>
      <Lbl at="27.52s" x={1240} y={760} c={C.green} s={34} w={700}>consistent: closes in on μ</Lbl>
      <Illus x={1240} y={840} t="the N readout · illustration" at="19.12s" />
    </>
  );
};

// ---------------------------------------------------------------- F16 The sample variance runs low
const TILE = 50, TW = 6, TH = 4;
const TV = Array.from({length: TW * TH}, (_, i) => rnd('tile' + i));
const hexOf = (r: number, g: number, b: number) => '#' + [r, g, b].map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
const fullCol = (v: number) => mixHex('#22262e', C.gold, v);
const flatCol = (v: number, k: number) => { const h = parseInt(fullCol(v).slice(1), 16); const ch = (sh: number) => 127.5 + k * (((h >> sh) & 255) - 127.5); return hexOf(ch(16), ch(8), ch(0)); };
const K23 = Math.sqrt(2 / 3);
const Swatch: React.FC<{k: number}> = ({k}) => (
  <div style={{position: 'relative', width: TW * TILE, height: TH * TILE, display: 'grid', gridTemplateColumns: `repeat(${TW}, ${TILE}px)`, borderRadius: 8, overflow: 'hidden'}}>
    {TV.map((v, i) => <div key={i} style={{width: TILE, height: TILE, background: k === 1 ? fullCol(v) : flatCol(v, k), boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.35)'}} />)}
  </div>
);
const Slot: React.FC<{children: React.ReactNode; on: boolean}> = ({children, on}) => (
  <span style={{display: 'inline-block', border: on ? `2.5px dashed ${C.gold}` : '2.5px dashed transparent', borderRadius: 8, padding: '0 6px'}}>{children}</span>
);
export const F16: React.FC = () => {
  const S = useS();
  const varTurn = S.on('15.00s');
  const plug = S.ease('25.92s', 18);
  const fxOn = S.on('37.68s') && !S.on('40.20s');
  const amt = lerp(1, 1 / K23, S.ease('37.68s', 45));
  const restored = S.on('40.20s');
  const nPhase = S.on('43.40s') ? 2 : S.on('42.32s') ? 1 : 0;
  const fac = [<>× <Fr n="N" d="N − 1" /> = × 3/2</>, <>N = 10: × <Fr n="N" d="N − 1" /> = 1.11</>, <>N = 100: × <Fr n="N" d="N − 1" /> = 1.01</>][nPhase];
  const strike = S.lin('28.08s', 10);
  return (
    <>
      <H color={C.red}>The sample variance runs low</H>
      <Lbl at="2.00s" x={140} y={236} s={44} c={C.text}>E[{s2}] = <Fr n={<><Slot on={!S.on('25.92s')}>{St} E[({xt}){sp('2')}]</Slot> − N · <Slot on={!S.on('25.92s')}>E[m{sp('2')}]</Slot></>} d="N" /></Lbl>
      {/* the facts */}
      {S.on('12.64s') ? <div style={{position: 'absolute', left: 140, top: 410, opacity: S.lin('12.64s', 10) * (1 - S.lin('25.92s', 12)), borderRadius: 14, border: `2.5px solid ${C.slate}`, background: rgba(C.slate, 0.08), padding: '10px 22px'}}>
        <Mx s={36} c={C.text}>{varTurn ? <>E[x{sp('2')}] = Var + (E[x]){sp('2')}</> : <>Var = E[x{sp('2')}] − (E[x]){sp('2')}</>}</Mx>
      </div> : null}
      {[{at: '16.16s', x: 760, n: <>E[({xt}){sp('2')}] = {sig2} + μ{sp('2')}</>, tx: 300}, {at: '21.12s', x: 1250, n: <>E[m{sp('2')}] = <Fr n={sig2} d="N" /> + μ{sp('2')}</>, tx: 660}].map((c, i) => S.on(c.at) ? (
        <div key={i} style={{position: 'absolute', left: lerp(c.x, c.tx, plug), top: lerp(404, 250, plug), opacity: S.lin(c.at, 10) * (1 - plug), transform: `scale(${1 - 0.4 * plug})`, transformOrigin: 'left top', borderRadius: 14, border: `2.5px solid ${C.gold}`, background: rgba(C.gold, 0.08), padding: '10px 22px'}}>
          <Mx s={36} c={C.text}>{c.n}</Mx>
        </div>
      ) : null)}
      {/* plug in, cancel, resolve */}
      {S.on('25.92s', 10) ? <div style={{position: 'absolute', left: 300, top: 410, opacity: S.lin('25.92s', 10, 10) * (1 - 0.6 * S.lin('28.84s', 10))}}>
        <Mx s={44}>= <Fr n={<>Nσ{sp('2')} <span style={{position: 'relative', color: strike ? C.red : undefined}}>+ Nμ{sp('2')}{strike ? <span style={{position: 'absolute', left: 0, right: 0, top: '52%', height: 4, background: C.red, transform: `scaleX(${strike})`, transformOrigin: 'left'}} /> : null}</span> − σ{sp('2')} <span style={{position: 'relative', color: strike ? C.red : undefined}}>− Nμ{sp('2')}{strike ? <span style={{position: 'absolute', left: 0, right: 0, top: '52%', height: 4, background: C.red, transform: `scaleX(${strike})`, transformOrigin: 'left'}} /> : null}</span></>} d="N" /></Mx>
      </div> : null}
      <Lbl at="28.84s" x={900} y={418} s={48} c={C.text} w={700}>= <Fr n="N − 1" d="N" /> {sig2}</Lbl>
      <Lbl at="32.96s" x={1240} y={430} s={48} c={C.red} w={700}>≠ {sig2}</Lbl>
      {/* swatches: contrast stands for spread */}
      {S.on('36.56s') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('36.56s', 12)}}>
        <Badge x={140} y={612} t="illustration: shade = distance from the centre, so contrast stands for spread" />
        <div style={{position: 'absolute', left: 160, top: 670}}><Swatch k={1} /></div>
        <Txt x={160} y={884} c={C.text} s={28} w={600}>the population</Txt>
        <div style={{position: 'absolute', left: 560, top: 670}}>
          {fxOn ? <Fx w={TW * TILE} h={TH * TILE} effects={[contrast({amount: Math.max(1, Math.min(1 / K23, amt))})]}><Swatch k={K23} /></Fx> : <Swatch k={restored ? 1 : K23} />}
        </div>
        <Txt x={560} y={884} c={C.text} s={28} w={600}>{s2}, from the sample's own centre</Txt>
        <Txt x={560} y={922} c={C.dim} s={26} w={500}>N = 3</Txt>
      </div> : null}
      {S.on('37.68s') ? <div style={{position: 'absolute', left: 960, top: 690, opacity: S.lin('37.68s', 10), transform: `translateX(${(1 - S.ease('37.68s', 14)) * -60}px)`}}><Mx s={40} c={C.gold} w={700}>{fac}</Mx></div> : null}
      {S.on('41.20s') ? <div style={{position: 'absolute', left: 960, top: 800, opacity: S.lin('41.20s', 10), border: `3px solid ${C.green}`, borderRadius: 14, background: rgba(C.green, 0.08), padding: '4px 22px', display: 'flex', alignItems: 'center', gap: 22}}>
        <Mx s={42} c={C.green} w={700}><Fr n="N" d="N − 1" /> {s2}</Mx><span style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.green}}>unbiased</span>
      </div> : null}
      <Lbl at="46.64s" x={960} y={930} c={C.green} s={34} w={700}>asymptotically unbiased</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F17 Pause: two points
const PL: Pl = {x: 360, y: 600, w: 1200, h: 40, xr: [2, 7], yr: [0, 1]};
export const F17: React.FC = () => {
  const S = useS();
  const base = PL.y + PL.h;
  const arcUp = (a: number, b: number, h: number) => `M${X(PL, a)},${base - 14} Q${(X(PL, a) + X(PL, b)) / 2},${base - 14 - h} ${X(PL, b)},${base - 14}`;
  const arcDn = (a: number, b: number, h: number) => `M${X(PL, a)},${base + 14} Q${(X(PL, a) + X(PL, b)) / 2},${base + 14 + h} ${X(PL, b)},${base + 14}`;
  return (
    <>
      <H color={C.red}>Pause: two points</H>
      <Svg>
        <Axes p={PL} xt={[2, 3, 4, 5, 6, 7]} />
        {S.on('2.56s') ? <line x1={X(PL, 5)} y1={base - 120} x2={X(PL, 5)} y2={base} stroke={C.gold} strokeWidth={4} strokeDasharray="10 8" opacity={S.lin('2.56s', 10)} /> : null}
        {S.on('18.15s') ? <g opacity={S.lin('18.15s', 10)}>
          <path d={arcUp(3, 4.5, 130)} fill="none" stroke={C.teal} strokeWidth={4} />
          <path d={arcUp(4.5, 6, 130)} fill="none" stroke={C.teal} strokeWidth={4} />
        </g> : null}
        {S.on('20.51s') ? <g opacity={S.lin('20.51s', 10)}>
          <path d={arcDn(3, 5, 170)} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="10 8" />
          <path d={arcDn(5, 6, 120)} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="10 8" />
        </g> : null}
        {[3, 6].map((v, i) => S.on('2.56s', i * 4) ? <circle key={v} cx={X(PL, v)} cy={lerp(base - 200, base, S.ease('2.56s', 12, i * 4))} r={14} fill={C.gold} stroke={C.bg} strokeWidth={2} /> : null)}
        {S.on('18.15s') ? <g transform={`translate(0,${(1 - S.ease('18.15s', 10)) * -60})`}>
          <line x1={X(PL, 4.5)} y1={base - 40} x2={X(PL, 4.5)} y2={base + 2} stroke={C.blue} strokeWidth={6} />
          <polygon points={`${X(PL, 4.5)},${base - 40} ${X(PL, 4.5) - 14},${base - 64} ${X(PL, 4.5) + 14},${base - 64}`} fill={C.blue} />
        </g> : null}
      </Svg>
      <Lbl at="2.56s" d={10} x={X(PL, 5) + 14} y={base - 150} c={C.gold} s={30} w={700}>μ = 5</Lbl>
      <Illus x={1400} y={base + 60} t="3 and 6 · for example" at="2.56s" />
      {S.on('4.96s') ? <div style={{position: 'absolute', left: 410, top: 236, width: 1100, opacity: S.lin('4.96s', 10), borderRadius: 18, border: `2.5px solid ${rgba(C.gold, 0.7)}`, background: C.panel, padding: '18px 30px', boxSizing: 'border-box', textAlign: 'center'}}>
        <Mx s={44} c={C.text} w={600}>With N = 2, what does {s2} average to?</Mx>
      </div> : null}
      <Ring x={1760} y={160} />
      <Lbl at="10.11s" x={410} y={360} c={C.green} s={48} w={700}><Fr n={sig2} d="2" /></Lbl>
      <Lbl at="11.87s" x={540} y={366} c={C.text} s={40} w={600}>since <Fr n="N − 1" d="N" /> = 1/2</Lbl>
      <Lbl at="18.15s" x={X(PL, 4.5)} y={base - 120} center c={C.blue} s={30} w={700}>m = 4.5</Lbl>
      <Lbl at="18.15s" d={6} x={X(PL, 3.75)} y={base - 112} center c={C.teal} s={28} mono w={700}>1.5</Lbl>
      <Lbl at="18.15s" d={6} x={X(PL, 5.25)} y={base - 112} center c={C.teal} s={28} mono w={700}>1.5</Lbl>
      <Lbl at="20.51s" d={6} x={X(PL, 4)} y={base + 110} center c={C.red} s={28} mono w={700}>2</Lbl>
      <Lbl at="20.51s" d={6} x={X(PL, 5.5)} y={base + 82} center c={C.red} s={28} mono w={700}>1</Lbl>
      <Lbl at="22.43s" x={360} y={880} c={C.teal} s={36} w={700}>from m: 1.5{sp('2')} + 1.5{sp('2')} = 4.5</Lbl>
      <Lbl at="22.43s" d={6} x={1020} y={880} c={C.red} s={36} w={700}>from μ: 2{sp('2')} + 1{sp('2')} = 5</Lbl>
      <Lbl at="25.95s" x={360} y={936} c={C.teal} s={30} w={600}>always the smaller</Lbl>
    </>
  );
};
