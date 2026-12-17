// Scenes for section 2: Two-stage training
import React from 'react';
import {halftoneLinearGradient} from '@remotion/effects/halftone-linear-gradient';
import {C, FONT, MONO, H, Svg, Card, In, Chip, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {Ax, X, Y, fpath, arrPath, Shore, Lamp, Pool, Probe, Lbl, mx, lerp, clamp01, bell, kc, LAMP,
  XS, YS, XV, YV, M6, S6, W6, W0, GRID, GROUP, FAR, fit8, fitHalf, WN, BOUND, hard, SWEEP} from '../motifs';

const A8: Ax = {x0: 150, x1: 1350, lo: -3.2, hi: 3.2, base: 600, k: 200};
const TICKS = [-3, -2, -1, 0, 1, 2, 3];
const Dots: React.FC<{a: Ax; o?: number; hollow?: boolean; xs?: number[]; ys?: number[]}> = ({a, o = 0.4, hollow, xs = XS, ys = YS}) => (
  <g opacity={o}>{xs.map((x, i) => <circle key={i} cx={X(a, x)} cy={Y(a, ys[i])} r={hollow ? 6.5 : 6} fill={hollow ? 'none' : '#c9ccd4'} stroke={hollow ? C.text : 'none'} strokeWidth={2.2} />)}</g>
);
const fitPath = (a: Ax, f: (x: number) => number, p = 1) => fpath(a, f, -3.2, lerp(-3.2, 3.2, clamp01(p)), 320);

// ---------------------------------------------------------------- F05 A network of bells
const IN = [{x: 380, t: 'x_1'}, {x: 560, t: 'x_2'}, {x: 740, t: '⋯'}, {x: 920, t: 'x_d'}];
const LX8 = Array.from({length: 8}, (_, i) => 260 + i * 114);
const MiniBell: React.FC<{x: number; y: number; c: string; r?: number}> = ({x, y, c, r = 40}) => {
  let d = '';
  for (let i = 0; i <= 30; i++) { const u = -1 + (2 * i) / 30; d += `${i ? 'L' : 'M'}${(x + u * r * 0.75).toFixed(1)},${(y + r * 0.42 - Math.exp(-(u * u) / (2 * 0.12)) * r * 0.8).toFixed(1)}`; }
  return <path d={d} fill="none" stroke={c} strokeWidth={3} />;
};
export const F05: React.FC = () => {
  const S = useS();
  const more = S.ease('22.08s', 24);
  const lamps = [0, 1, 2, 3].map(i => ({x: lerp(330 + i * 220, LX8[i * 2], more), i, o: S.ease('2.64s', 14, i * 4)}))
    .concat([0, 1, 2, 3].map(i => ({x: lerp(1300, LX8[i * 2 + 1], more), i: 4 + i, o: more})));
  const gold = S.ease('28.40s', 14), blue = S.ease('32.96s', 14);
  const lift = -36 * S.ease('39.04s', 20);
  const LY = 660, OY = 420, IY = 880, BX = 1180, BY = 560;
  const inO = S.ease('1.84s', 14);
  const outO = S.ease('7.60s', 14), biasO = S.ease('9.68s', 14);
  return (
    <>
      <H color={C.blue}>A network of bells</H>
      <Svg>
        {/* input → lamp wires */}
        {lamps.map(l => l.o > 0 ? IN.filter(n => n.t !== '⋯').map((n, j) => <line key={l.i + '_' + j} x1={n.x} y1={IY - 34} x2={l.x} y2={LY + 40} stroke={rgba(C.slate, 0.35 * l.o)} strokeWidth={2} />) : null)}
        {/* the upper layer: lifts along the seam */}
        <g transform={`translate(0,${lift})`}>
          {lamps.map(l => outO > 0 && l.o > 0 ? <line key={'w' + l.i} x1={l.x} y1={LY - 40} x2={660} y2={OY + 40} stroke={C.blue} strokeWidth={lerp(3, 5, blue)} opacity={outO * l.o} /> : null)}
          {biasO > 0 ? <line x1={BX} y1={BY - 32} x2={700} y2={OY + 20} stroke={C.blue} strokeWidth={lerp(3, 5, blue)} opacity={biasO} /> : null}
          {outO > 0 ? <g opacity={outO}><circle cx={660} cy={OY} r={42} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={3} /><text x={660} y={OY + 12} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={36} fontWeight={700}>y</text></g> : null}
          {biasO > 0 ? <g opacity={biasO}><circle cx={BX} cy={BY} r={32} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={3} /><text x={BX} y={BY + 10} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={28} fontWeight={700}>+1</text></g> : null}
        </g>
        {/* the lamp units */}
        {lamps.map(l => l.o > 0 ? (
          <g key={'l' + l.i} opacity={l.o}>
            <circle cx={l.x} cy={LY} r={40} fill={C.panel2} stroke={gold > 0 ? C.gold : kc(l.i)} strokeWidth={lerp(3, 5, gold)} />
            <MiniBell x={l.x} y={LY} c={kc(l.i)} />
          </g>
        ) : null)}
        {/* inputs */}
        {IN.map((n, j) => <g key={j} opacity={inO}>{n.t === '⋯' ? null : <circle cx={n.x} cy={IY} r={34} fill={C.panel2} stroke={C.slate} strokeWidth={3} />}</g>)}
        {/* H bracket */}
        {S.on('18.24s') ? <path d={`M${LX8[0] - 40},${LY + 58} v12 H${lerp(330 + 3 * 220, LX8[7], more) + 40} v-12`} fill="none" stroke={C.text} strokeWidth={3} opacity={S.lin('18.24s', 10)} /> : null}
        {/* the seam */}
        {S.on('39.04s') ? <line x1={200} y1={LY - 60 + lift / 2} x2={1240} y2={LY - 60 + lift / 2} stroke={rgba(C.text, 0.7)} strokeWidth={2} strokeDasharray="10 8" opacity={S.lin('39.04s', 12)} /> : null}
      </Svg>
      {IN.map((n, j) => <Lbl key={j} at="1.84s" x={n.x} y={IY - 20} center width={120} c={C.text} s={32} mono>{mx(n.t)}</Lbl>)}
      <Lbl at="7.60s" d={8} x={420} y={505 + lift} c={C.blue} s={30} mono style={{background: C.bg, borderRadius: 8, padding: '0 8px'}}>{mx('w_h')}</Lbl>
      <Lbl at="9.68s" d={8} x={960} y={455 + lift} c={C.blue} s={30} mono style={{background: C.bg, borderRadius: 8, padding: '0 8px'}}>{mx('w_0')}</Lbl>
      <In at="11.20s" x={1290} y={300} from="fade">
        <div style={{fontFamily: MONO, fontSize: 40, color: C.text}}>{mx('y^t = Σ_h w_h p_h^t + w_0')}</div>
      </In>
      <Lbl at="18.24s" x={1290} y={440} c={C.text} s={30} w={700}>H bells:</Lbl>
      <Lbl at="18.24s" x={1290} y={478} c={C.text} s={30} w={500}>how complex the model can be</Lbl>
      <Lbl at="22.08s" x={1290} y={530} c={C.dim} s={26} w={600}>H = 4 ⇒ 8, for example</Lbl>
      <Lbl at="28.40s" x={60} y={LY - 24} c={C.gold} s={28} w={700}>centers</Lbl>
      <Lbl at="28.40s" x={60} y={LY + 10} c={C.gold} s={28} w={700}>and spreads</Lbl>
      <Lbl at="32.96s" x={60} y={455 + lift} c={C.blue} s={28} w={700}>weights</Lbl>
      <Lbl at="39.04s" x={1240} y={LY - 30} c={C.text} s={30} mono w={700}>1</Lbl>
      <Lbl at="39.04s" x={1240} y={LY - 120 + lift} c={C.text} s={30} mono w={700}>2</Lbl>
      <Lbl at="39.04s" d={6} x={1290} y={600} c={C.text} s={30} w={700}>one at a time</Lbl>
      {/* inset: four wide pools become eight narrower ones (illustration) */}
      {S.on('24.12s') ? <Inset /> : null}
    </>
  );
};
const Inset: React.FC = () => {
  const S = useS();
  const p = S.ease('24.12s', 22);
  const a: Ax = {x0: 1320, x1: 1800, lo: 0, hi: 8, base: 930, k: 110};
  return (
    <>
      <In at="24.12s" x={1290} y={720} w={540} h={250} from="fade"><div style={{width: '100%', height: '100%', borderRadius: 16, border: `2px solid ${rgba(C.line, 0.9)}`, background: rgba(C.panel, 0.5)}} /></In>
      <Svg>
        <g opacity={S.lin('24.12s', 10)}>
          <Shore a={a} water={24} />
          {[0, 1, 2, 3].map(i => <Pool key={'a' + i} a={a} m={1 + i * 2} s={0.75} c={kc(i * 2)} o={1 - p} fill={0.12} />)}
          {Array.from({length: 8}, (_, i) => <Pool key={'b' + i} a={a} m={0.5 + i} s={0.38} c={kc(i)} o={p} fill={0.12} />)}
        </g>
      </Svg>
      <Illus x={1310} y={736} at="24.12s" />
    </>
  );
};

// ---------------------------------------------------------------- F06 Stage one: place the bells
const A6: Ax = {x0: 150, x1: 1350, lo: -3.2, hi: 3.2, base: 700, k: 250};
export const F06: React.FC = () => {
  const S = useS();
  const col = S.ease('5.92s', 16);
  const tick = (h: number) => S.ease('5.92s', 20, h * 2);
  const rise = (h: number) => S.ease('9.60s', 16, h * 2);
  const taut = S.ease('14.00s', 18);
  const open = S.ease('17.84s', 22);
  const ghost = S.lin('25.84s', 16);
  return (
    <>
      <H color={C.gold}>Stage one: place the bells</H>
      <Svg>
        <Shore a={A6} water={70} ticks={TICKS} />
        {/* pools open out to each group's reach */}
        {open > 0 ? M6.map((m, h) => <Pool key={'p' + h} a={A6} m={m} s={Math.max(0.02, S6[h] * open)} c={kc(h)} fill={0.14} />) : null}
        {S.on('20.40s') ? <Pool a={A6} m={M6[4]} s={S6[4] / 2} c={C.text} fill={0} stroke={3} dash o={S.lin('20.40s', 12)} /> : null}
        {/* taut lines to the farthest point */}
        {taut > 0 ? M6.map((m, h) => <line key={'t' + h} x1={X(A6, m)} y1={A6.base + 16} x2={X(A6, lerp(m, XS[FAR[h]], taut))} y2={A6.base + 16} stroke={kc(h)} strokeWidth={4} />) : null}
        {/* the inputs on the sand */}
        {XS.map((x, i) => <circle key={i} cx={X(A6, x)} cy={A6.base - 9} r={7} fill={col > 0 ? mix('#9aa3b5', kc(GROUP[i]), col) : '#9aa3b5'} stroke={C.bg} strokeWidth={1.5} />)}
        {/* centers settle as gold ticks */}
        {M6.map((m, h) => tick(h) > 0 ? <line key={'k' + h} x1={X(A6, m)} y1={A6.base - 30 - 40 * (1 - tick(h))} x2={X(A6, m)} y2={A6.base + 30 - 40 * (1 - tick(h))} stroke={C.gold} strokeWidth={5} opacity={tick(h)} /> : null)}
        {M6.map((m, h) => rise(h) > 0 ? <Lamp key={'L' + h} a={A6} m={m} rise={rise(h)} lit={open} h={54} /> : null)}
        {/* the outputs, unused */}
        {ghost > 0 ? XS.map((x, i) => <circle key={'g' + i} cx={X(A6, x)} cy={318 - YS[i] * 44} r={6} fill="none" stroke={rgba('#c9ccd4', 0.5)} strokeWidth={2} opacity={ghost} />) : null}
      </Svg>
      <Lbl at="5.92s" d={10} x={150} y={850} c={C.text} s={28} w={500}><b style={{color: C.gold}}>k-means:</b> each center moves to the average of the points nearest it</Lbl>
      <Lbl at="7.72s" x={1410} y={420} c={C.gold} s={34} w={800}>8 groups</Lbl>
      <Lbl at="17.84s" x={1410} y={480} c={C.text} s={28} w={500}>spread = distance to</Lbl>
      <Lbl at="17.84s" x={1410} y={516} c={C.text} s={28} w={500}>the farthest point covered</Lbl>
      <Lbl at="20.40s" x={X(A6, M6[4]) - 30} y={Y(A6, 1) - 76} c={C.text} s={26} w={600}>often suggested: half</Lbl>
      <Lbl at="28.08s" x={1410} y={300} c={C.dim} s={30} w={700}>outputs: not used yet</Lbl>
    </>
  );
};
const mix = (a: string, b: string, t: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round(lerp((pa >> s) & 255, (pb >> s) & 255, clamp01(t)));
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
};

// ---------------------------------------------------------------- F07 Stage two: one solve
export const F07: React.FC = () => {
  const S = useS();
  const frozen = S.ease('2.80s', 14);
  const scaleP = S.ease('17.44s', 20);
  const sink = S.ease('21.84s', 24);
  const thin = S.ease('s1', 16);
  const draw = S.lin('s1', 60, 8);
  const hgt = (h: number) => (W6[h] >= 0 ? lerp(1, W6[h], scaleP) : lerp(lerp(1, 0.12, scaleP), W6[h], sink));
  return (
    <>
      <H color={C.gold}>Stage two: one solve</H>
      <Svg>
        <Shore a={A8} water={300} ticks={TICKS} tickY={A8.base + 330} />
        <Dots a={A8} o={0.38} />
        {M6.map((m, h) => {
          const hh = hgt(h), neg = hh < 0;
          return <Pool key={h} a={A8} m={m} s={S6[h]} h={hh} c={kc(h)} fill={(neg ? 0.1 : 0.16) * (1 - thin)} stroke={neg ? 2.5 : 3} dash={neg} o={neg ? 0.85 : 1} />;
        })}
        {M6.map((m, h) => <Lamp key={'L' + h} a={A8} m={m} h={40} o={1 - 0.5 * thin} />)}
        {/* centers and spreads, frozen */}
        {M6.map((m, h) => (
          <g key={'f' + h} opacity={1 - scaleP}>
            <line x1={X(A8, m - S6[h])} y1={Y(A8, 0.607)} x2={X(A8, m + S6[h])} y2={Y(A8, 0.607)} stroke={frozen > 0 ? mix(kc(h), C.slate, frozen) : kc(h)} strokeWidth={3} />
            <line x1={X(A8, m)} y1={A8.base + 4} x2={X(A8, m)} y2={A8.base + 22} stroke={frozen > 0 ? mix(C.gold, C.slate, frozen) : C.gold} strokeWidth={4} />
          </g>
        ))}
        {scaleP > 0 ? <line x1={A8.x0} y1={Y(A8, W0)} x2={A8.x1} y2={Y(A8, W0)} stroke={C.blue} strokeWidth={2} strokeDasharray="8 8" opacity={scaleP} /> : null}
        {draw > 0 ? <path d={fitPath(A8, x => fit8(x), draw)} fill="none" stroke={C.gold} strokeWidth={6} /> : null}
        {S.on('30.88s') ? <Dots a={A8} xs={XV} ys={YV} hollow o={0.75 * S.lin('30.88s', 14)} /> : null}
      </Svg>
      <Lbl at="2.80s" x={1420} y={540} c={C.slate} s={28} w={700} out="17.44s">{mx('m and s fixed')}</Lbl>
      <In at="9.28s" x={1400} y={250} from="fade">
        <div style={{fontFamily: MONO, fontSize: 36, color: C.text, whiteSpace: 'nowrap'}}>
          {mx('y = Σ_h ')}<span style={{border: `2.5px solid ${C.blue}`, borderRadius: 6, padding: '0 4px', color: C.blue}}>{mx('w_h')}</span>{mx(' p_h + ')}<span style={{border: `2.5px solid ${C.blue}`, borderRadius: 6, padding: '0 4px', color: C.blue}}>{mx('w_0')}</span>
        </div>
      </In>
      <Lbl at="14.32s" x={1400} y={330} c={C.text} s={28} w={600}>least squares:</Lbl>
      <Lbl at="14.32s" x={1400} y={366} c={C.text} s={28} w={500}>one solve, no iterations</Lbl>
      <Lbl at="21.84s" x={1420} y={460} c={C.dim} s={26} w={600}>below the shore:</Lbl>
      <Lbl at="21.84s" x={1420} y={494} c={C.dim} s={26} w={600}>negative weights</Lbl>
      <Lbl at="17.44s" x={A8.x1 + 10} y={Y(A8, W0) - 16} c={C.blue} s={26} mono>{mx('w_0')}</Lbl>
      <Lbl at="28.00s" x={1420} y={560} c={C.gold} s={30} w={700}>RMSE 0.20 training</Lbl>
      <Lbl at="30.88s" x={1420} y={604} c={C.gold} s={30} w={700}>0.19 fresh</Lbl>
      <Lbl at="30.88s" d={6} x={1420} y={648} c={C.dim} s={24} w={600}>○ fresh points</Lbl>
      <Lbl at="33.60s" x={1420} y={700} c={C.text} s={28} w={600}>noise in the data: 0.15</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F08 Spreads matter
/** Stretches of [-3, 3] that no half-width pool reaches (every bell below 0.1). */
const GAPS = (() => {
  const out: [number, number][] = []; let st: number | null = null;
  for (let i = 0; i <= 600; i++) {
    const x = -3 + i / 100, low = M6.every((m, h) => bell(x, m, S6[h] / 2) < 0.1);
    if (low && st === null) st = x; if (!low && st !== null) { out.push([st, x]); st = null; }
  }
  if (st !== null) out.push([st, 3]);
  return out.filter(g => g[1] - g[0] > 0.04);
})();
const SPIKE = GRID.reduce((b, g) => (Math.abs(fitHalf(g) - fit8(g)) > Math.abs(fitHalf(b) - fit8(b)) && g > -3 && g < 3 ? g : b), 0);
export const F08: React.FC = () => {
  const S = useS();
  const sf = lerp(1, 0.5, S.ease('6.64s', 24)) + 0.5 * S.ease('31.28s', 24);
  const gapO = S.lin('12.96s', 12) * (1 - S.lin('31.28s', 16));
  const rose = S.lin('14.96s', 48);
  const roseO = 1 - S.lin('34.00s', 14);
  const goldO = lerp(0.45, 1, S.ease('34.00s', 14));
  const fillUp = S.ease('31.28s', 20);
  return (
    <>
      <H color={C.rose}>Spreads matter</H>
      <Svg>
        <Shore a={A8} water={300} ticks={TICKS} tickY={A8.base + 330} />
        <Dots a={A8} o={0.3} />
        {M6.map((m, h) => <Pool key={h} a={A8} m={m} s={S6[h] * sf} c={kc(h)} fill={0.1 + 0.1 * fillUp} stroke={2.5} o={0.75} />)}
        {M6.map((m, h) => <Lamp key={'L' + h} a={A8} m={m} h={40} flame={sf} />)}
        {gapO > 0 ? GAPS.map(([a, b], i) => <rect key={i} x={X(A8, a)} y={A8.base + 3} width={X(A8, b) - X(A8, a)} height={34} fill="#050608" opacity={0.85 * gapO} />) : null}
        {S.on('3.04s') ? <path d={fitPath(A8, x => fit8(x))} fill="none" stroke={C.gold} strokeWidth={5} opacity={goldO * S.lin('3.04s', 12)} /> : null}
        {rose > 0 && roseO > 0 ? <g opacity={roseO}>
          <line x1={A8.x0} y1={Y(A8, WN[8])} x2={A8.x1} y2={Y(A8, WN[8])} stroke={C.rose} strokeWidth={2} strokeDasharray="8 8" />
          <path d={fitPath(A8, fitHalf, rose)} fill="none" stroke={C.rose} strokeWidth={5} />
          {S.on('17.20s') ? <circle cx={X(A8, SPIKE)} cy={Y(A8, fitHalf(SPIKE))} r={18} fill="none" stroke={C.rose} strokeWidth={3} opacity={S.lin('17.20s', 10)} /> : null}
        </g> : null}
      </Svg>
      <Lbl at="6.64s" x={1410} y={300} c={C.text} s={28} w={600}>same 8 centers,</Lbl>
      <Lbl at="6.64s" x={1410} y={336} c={C.rose} s={28} w={700}>every spread halved</Lbl>
      <Lbl at="14.96s" d={10} out="34.00s" x={A8.x1 + 10} y={Y(A8, WN[8]) - 16} c={C.rose} s={26} w={600}>{mx('toward w_0')}</Lbl>
      <Lbl at="17.20s" out="34.00s" x={X(A8, SPIKE) + 24} y={Y(A8, fitHalf(SPIKE)) - 50} c={C.rose} s={26} w={600}>spike</Lbl>
      <Lbl at="22.56s" x={1410} y={420} c={C.gold} s={28} w={700}>full distance 0.20 · fresh 0.19</Lbl>
      <Lbl at="22.56s" d={6} x={1410} y={462} c={C.rose} s={28} w={700}>half 0.33 · fresh 0.35</Lbl>
      <Lbl at="27.76s" x={1410} y={560} c={C.text} s={28} w={600}>a spread rule is a starting point:</Lbl>
      <Lbl at="29.52s" x={1410} y={598} c={C.text} s={28} w={600}>check it on held-out data</Lbl>
      <Lbl at="31.28s" d={10} x={1410} y={680} c={C.gold} s={28} w={700}>overlap makes the curve smooth</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F09 Hard or soft
const BAND = 56;
export const F09: React.FC = () => {
  const S = useS();
  const off = S.ease('2.32s', 16);
  const stair = S.lin('9.60s', 50);
  const ht0 = S.at('16.72s'), ht1 = S.at('19.8s');
  const htOn = S.f >= ht0 && S.f < ht1;
  const htP = S.ease('16.72s', 30);                  // dots grow in across the band
  const htOut = S.lin('19.2s', ht1 - S.at('19.2s'));  // then give way to soft fills
  const soft = S.on('19.2s') ? htOut : 0;
  const gold = S.lin('18.72s', 40);
  const edges = [-3.2, ...BOUND, 3.2];
  const BY = A8.base + 6, BH = 60;
  return (
    <>
      <H color={C.rose}>Hard or soft</H>
      <Svg>
        <Shore a={A8} water={300} ticks={TICKS} tickY={A8.base + 330} />
        <Dots a={A8} o={0.32} />
        {M6.map((m, h) => <Pool key={h} a={A8} m={m} s={S6[h]} c={kc(h)} fill={0.14} o={1 - off} />)}
        {/* hard-edged blocks of shore */}
        {off > 0 ? M6.map((m, h) => <rect key={'b' + h} x={X(A8, edges[h])} y={BY} width={X(A8, edges[h + 1]) - X(A8, edges[h])} height={BH} fill={rgba(kc(h), 0.5)} opacity={off} />) : null}
        {/* the soft fills the bands settle into */}
        {soft > 0 ? BOUND.map((b, i) => (
          <g key={'s' + i}>
            <defs><linearGradient id={`sb${i}`} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor={kc(i)} stopOpacity={0.5} /><stop offset="1" stopColor={kc(i + 1)} stopOpacity={0.5} /></linearGradient></defs>
            <rect x={X(A8, b) - BAND} y={BY} width={2 * BAND} height={BH} fill="#16181d" opacity={soft} />
            <rect x={X(A8, b) - BAND} y={BY} width={2 * BAND} height={BH} fill={`url(#sb${i})`} opacity={soft} />
          </g>
        )) : null}
        {M6.map((m, h) => <Lamp key={'L' + h} a={A8} m={m} h={40} />)}
        {stair > 0 ? <path d={fitPath(A8, hard, stair)} fill="none" stroke={C.rose} strokeWidth={5} opacity={1 - 0.45 * gold} /> : null}
        {S.on('12.64s') ? BOUND.map((b, i) => <line key={'j' + i} x1={X(A8, b)} y1={Math.min(Y(A8, hard(b - 0.01)), Y(A8, hard(b + 0.01))) - 16} x2={X(A8, b)} y2={Math.max(Y(A8, hard(b - 0.01)), Y(A8, hard(b + 0.01))) + 16} stroke={C.text} strokeWidth={3} opacity={S.lin('12.64s', 8, i * 2)} />) : null}
        {gold > 0 ? <path d={fitPath(A8, x => fit8(x), gold)} fill="none" stroke={C.gold} strokeWidth={6} /> : null}
      </Svg>
      {/* halftone-linear-gradient: each hard boundary dissolves into a printed blend */}
      {htOn ? BOUND.map((b, i) => (
        <React.Fragment key={'h' + i}>
          <div style={{position: 'absolute', left: X(A8, b) - BAND, top: BY, width: 2 * BAND, height: BH, background: C.bg}} />
          {[0, 1].map(side => (
            <Fx key={side} x={Math.round(X(A8, b) - BAND)} y={BY} w={2 * BAND} h={BH} style={{opacity: 1 - htOut}} effects={[halftoneLinearGradient({
              firstStopDotSize: side === 0 ? Math.round(14 * htP) : 0, secondStopDotSize: side === 0 ? 0 : Math.round(14 * htP),
              firstStopPosition: [0, 0.5], secondStopPosition: [1, 0.5], gridSize: 12, colorMode: 'solid', dotColor: side === 0 ? kc(i) : kc(i + 1),
            } as any)]}>
              <div style={{width: 2 * BAND, height: BH}} />
            </Fx>
          ))}
        </React.Fragment>
      )) : null}
      <Lbl at="6.80s" x={1410} y={300} c={C.text} s={28} w={700}>winner-take-all:</Lbl>
      <Lbl at="6.80s" x={1410} y={338} c={C.text} s={28} w={500}>the nearest unit is 1,</Lbl>
      <Lbl at="6.80s" x={1410} y={374} c={C.text} s={28} w={500}>the rest 0</Lbl>
      <Lbl at="9.60s" x={1410} y={440} c={C.rose} s={28} w={700}>a staircase:</Lbl>
      <Lbl at="9.60s" x={1410} y={476} c={C.rose} s={28} w={500}>one constant per region</Lbl>
      <Lbl at="18.72s" x={1410} y={560} c={C.gold} s={28} w={700}>bells: the same 8 regions,</Lbl>
      <Lbl at="18.72s" x={1410} y={596} c={C.gold} s={28} w={500}>blended</Lbl>
      <Lbl at="22.64s" x={1410} y={680} c={C.text} s={34} w={800}>soft membership</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F10 How many bells?
const SX = (i: number) => 270 + i * 124;
const SY = (v: number) => 820 - (v / 0.8) * 520;
const LampCluster: React.FC<{x: number; y: number; n: number; lit?: number}> = ({x, y, n, lit = 0}) => {
  const cols = Math.min(8, n), rows = Math.ceil(n / 8), cw = 13, rh = 27;
  return (
    <g>
      {Array.from({length: n}, (_, k) => {
        const c = k % 8, r = Math.floor(k / 8), cx = x - ((cols - 1) * cw) / 2 + c * cw, cy = y + r * rh;
        return (
          <g key={k}>
            <rect x={cx - 1.5} y={cy} width={3} height={14} fill="#6b7180" />
            {lit > 0 ? <circle cx={cx} cy={cy - 3} r={9} fill={rgba(C.green, 0.3 * lit)} /> : null}
            <circle cx={cx} cy={cy - 3} r={4.5} fill={lit > 0 ? mix('#4a505d', C.green, lit) : '#4a505d'} />
          </g>
        );
      })}
      {rows ? null : null}
    </g>
  );
};
export const F10: React.FC = () => {
  const S = useS();
  const tr = S.lin('8.48s', S.at('12.24s') - S.at('8.48s'));
  const fr1 = S.lin('13.44s', S.at('15.44s') - S.at('13.44s'));
  const fr2 = S.lin('16.80s', 70);
  const frP = fr1 * 4 + fr2 * 5;           // points along the fresh curve (index units)
  const poly = (k: 1 | 2, upto: number) => {
    let d = '';
    for (let i = 0; i <= Math.min(9, Math.floor(upto)); i++) d += `${i ? 'L' : 'M'}${SX(i)},${SY(SWEEP[i][k])}`;
    const i = Math.floor(upto), t = upto - i;
    if (i < 9 && t > 0) d += `L${lerp(SX(i), SX(i + 1), t)},${SY(lerp(SWEEP[i][k], SWEEP[i + 1][k], t))}`;
    return d;
  };
  const shade = S.lin('19.60s', 14);
  const pick = S.ease('23.28s', 14);
  let band = `M${SX(5)},${SY(SWEEP[5][1])}`;
  for (let i = 6; i <= 9; i++) band += `L${SX(i)},${SY(SWEEP[i][1])}`;
  for (let i = 9; i >= 5; i--) band += `L${SX(i)},${SY(SWEEP[i][2])}`;
  return (
    <>
      <H color={C.green}>How many bells?</H>
      <Svg>
        {/* axes */}
        <line x1={210} y1={SY(0)} x2={SX(9) + 50} y2={SY(0)} stroke={C.dim} strokeWidth={3} />
        <line x1={210} y1={SY(0)} x2={210} y2={SY(0.8) - 10} stroke={C.dim} strokeWidth={3} />
        {[0, 0.2, 0.4, 0.6, 0.8].map(v => <g key={v}><line x1={202} y1={SY(v)} x2={210} y2={SY(v)} stroke={C.dim} strokeWidth={2.5} /><text x={192} y={SY(v) + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={22}>{v.toFixed(1)}</text></g>)}
        <text x={222} y={SY(0.8) - 20} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={26}>RMSE</text>
        {SWEEP.map((s, i) => (
          <g key={i}>
            <text x={SX(i)} y={SY(0) + 30} textAnchor="middle" fill={i === 4 && pick > 0 ? C.green : C.dim} fontFamily={MONO} fontSize={24} fontWeight={700}>{s[0]}</text>
            <LampCluster x={SX(i)} y={SY(0) + 56} n={s[0]} lit={i === 4 ? pick : 0} />
          </g>
        ))}
        {shade > 0 ? <path d={band + 'Z'} fill={rgba(C.gold, 0.14 * shade)} /> : null}
        {tr > 0 ? <path d={poly(1, tr * 9)} fill="none" stroke={C.blue} strokeWidth={5} /> : null}
        {tr > 0 ? SWEEP.map((s, i) => i <= tr * 9 ? <circle key={'b' + i} cx={SX(i)} cy={SY(s[1])} r={7} fill={C.blue} /> : null) : null}
        {frP > 0 ? <path d={poly(2, frP)} fill="none" stroke={C.gold} strokeWidth={5} /> : null}
        {frP > 0 ? SWEEP.map((s, i) => i <= frP ? <circle key={'g' + i} cx={SX(i)} cy={SY(s[2])} r={7} fill={i === 4 && pick > 0 ? C.green : C.gold} /> : null) : null}
      </Svg>
      <Lbl at="6.80s" x={1460} y={300} c={C.dim} s={26} w={600}>each point: average of 10 runs</Lbl>
      <Lbl at="8.48s" x={1460} y={360} c={C.blue} s={28} w={700}>training points</Lbl>
      <Lbl at="13.44s" x={1460} y={400} c={C.gold} s={28} w={700}>fresh points</Lbl>
      <Lbl at="12.24s" x={SX(9) + 14} y={SY(0.11) + 4} c={C.blue} s={26} mono w={700}>0.11</Lbl>
      <Lbl at="15.44s" x={SX(4) - 50} y={SY(0.279) + 18} c={C.gold} s={26} mono w={700}>0.28</Lbl>
      <Lbl at="16.80s" d={60} x={SX(9) + 14} y={SY(0.347) - 34} c={C.gold} s={26} mono w={700}>0.35</Lbl>
      <Lbl at="19.60s" x={SX(6) + 20} y={SY(0.5) - 10} c={C.gold} s={28} w={700}>fitting the noise</Lbl>
      <Lbl at="23.28s" x={1460} y={640} c={C.green} s={30} w={800}>choose H on</Lbl>
      <Lbl at="23.28s" x={1460} y={678} c={C.green} s={30} w={800}>held-out data</Lbl>
      <Lbl at={0} x={1460} y={SY(0) + 14} c={C.dim} s={24} w={700}>H (bells)</Lbl>
    </>
  );
};
