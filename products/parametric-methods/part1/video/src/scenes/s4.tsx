// Scenes for section 4: Adding a prior
import React from 'react';
import {hue} from '@remotion/effects/hue';
import {rings} from '@remotion/effects/rings';
import {C, FONT, MONO, H, Svg, Ring, rgba, useS, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {Mx, sb, sp, Fr, xt, St, sig2, s2, mu0, sig0, sig02, Lbl, Txt, X, Y, path, area, Axes, Pl, D, lerp, clamp01, npdf, ChipS, Tick, Badge, Felt, OddsBoard, B_P2, B_PI, B_MS, B_PRICE, B_85, Wipe} from '../motifs';

const S0 = D.prior.s0;
const prior = (t: number) => npdf(t, 7, S0);

// ---------------------------------------------------------------- F18 A belief before the data
const PP: Pl = {x: 520, y: 330, w: 1260, h: 430, xr: [2, 12], yr: [0, 0.36]};
const HAZE = Array.from({length: 90}, (_, i) => ({u: 5 + 4 * rnd('hx' + i), v: 0.02 + 0.3 * rnd('hy' + i), ph: rnd('hp' + i) * 6.28, k: i}));
export const F18: React.FC = () => {
  const S = useS();
  const spread = S.ease('17.20s', 24), cond = S.ease('20.44s', 22), settle = S.ease('21.56s', 18);
  const lumpy = (t: number) => prior(t) * (1 + 0.18 * (1 - settle) * Math.sin(3 * t));
  const grow = S.ease('25.92s', 40);
  return (
    <>
      <H color={C.violet}>A belief before the data</H>
      {S.on('4.24s') ? <div style={{position: 'absolute', left: lerp(-360, 140, S.ease('4.24s', 18)), top: 300, borderRadius: 16, background: C.panel2, border: `2.5px solid ${C.violet}`, padding: '14px 26px', fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.text}}>“θ is about 7”</div> : null}
      <Illus x={140} y={402} t="an expert · for example" at="4.24s" d={18} />
      <Svg>
        <Axes p={PP} xt={[2, 4, 5, 6, 7, 8, 9, 10, 12]} xl="θ" />
        {S.on('9.48s') ? <rect x={X(PP, 5)} y={PP.y} width={X(PP, 9) - X(PP, 5)} height={PP.h} fill={rgba(C.violet, 0.06 * S.lin('9.48s', 10))} /> : null}
        {S.on('6.16s') && !S.on('17.20s', 4) ? <line x1={X(PP, 7)} y1={PP.y + PP.h - 50} x2={X(PP, 7)} y2={PP.y + PP.h} stroke={C.violet} strokeWidth={7} strokeLinecap="round" opacity={S.lin('6.16s', 8)} /> : null}
        {S.on('17.20s') && cond < 1 ? HAZE.map(h => {
          const jx = 0.08 * Math.sin(S.f / 9 + h.ph), jy = 0.006 * Math.cos(S.f / 7 + h.ph);
          const hx = lerp(7, h.u + jx, spread), hy = lerp(0.01, h.v + jy, spread);
          const tu = 5 + (4 * h.k) / 89;
          const x = lerp(hx, tu, cond), y = lerp(hy, prior(tu), cond);
          return <circle key={h.k} cx={X(PP, x)} cy={Y(PP, y)} r={6} fill={C.violet} opacity={0.55 * (1 - cond * 0.6)} />;
        }) : null}
        {S.on('23.88s') ? <path d={area(PP, prior, 5, 9)} fill={rgba(C.violet, 0.28 * S.lin('23.88s', 16))} /> : null}
        {S.on('20.44s') ? <path d={path(PP, lumpy, 2, 12, 240)} fill="none" stroke={C.violet} strokeWidth={5} opacity={S.lin('20.44s', 12, 8)} /> : null}
        {S.on('25.92s') ? [-1, 1].map(sg => {
          const e = X(PP, 7 + sg * 2 * grow);
          return <g key={sg}>
            <line x1={X(PP, 7)} y1={PP.y + PP.h + 70} x2={e} y2={PP.y + PP.h + 70} stroke={C.violet} strokeWidth={4} />
            <line x1={e} y1={PP.y + PP.h + 58} x2={e} y2={PP.y + PP.h + 82} stroke={C.violet} strokeWidth={4} />
            <line x1={X(PP, 7)} y1={PP.y + PP.h + 58} x2={X(PP, 7)} y2={PP.y + PP.h + 82} stroke={C.violet} strokeWidth={4} />
          </g>;
        }) : null}
      </Svg>
      <Lbl at="20.44s" d={10} x={X(PP, 7) + 70} y={Y(PP, prior(7)) - 16} c={C.violet} s={34} w={700}>p(θ)</Lbl>
      <Lbl at="23.88s" d={8} x={X(PP, 7)} y={Y(PP, 0.1)} center c={C.text} s={40} w={800}>90%</Lbl>
      <Lbl at="25.92s" d={10} x={X(PP, 6)} y={PP.y + PP.h + 84} center c={C.violet} s={28} w={700}>1.64 {sig0}</Lbl>
      <Lbl at="25.92s" d={10} x={X(PP, 8)} y={PP.y + PP.h + 84} center c={C.violet} s={28} w={700}>1.64 {sig0}</Lbl>
      <Lbl at="31.60s" x={1440} y={360} c={C.violet} s={38} w={700}>1.64 {sig0} = 2</Lbl>
      <Lbl at="33.76s" x={1440} y={420} c={C.violet} s={38} w={700}>{sig0} ≈ 1.22</Lbl>
      <Lbl at="33.76s" d={6} x={1440} y={480} c={C.violet} s={38} w={700}>p(θ) = N(7, 1.22{sp('2')})</Lbl>
      <OddsBoard at="7.24s" entries={[{node: B_P2}, {node: B_PI}, {node: B_MS}, {node: B_PRICE, at: '7.24s', d: 6}]} />
      <Lbl at="7.24s" d={20} x={500} y={950} c={C.dim} s={26} w={500}>90% = 9 to 1 on</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F19 Prior times likelihood
const PQ: Pl = {x: 200, y: 400, w: 1500, h: 400, xr: [3, 14], yr: [0, 0.55]};
const likT = (t: number) => npdf(t, 10, 1);
const prodT = (t: number) => prior(t) * likT(t);
const post = (t: number) => npdf(t, D.prior.postM, D.prior.postS);
const ZN = post(D.prior.postM) / prodT(D.prior.postM);
export const F19: React.FC = () => {
  const S = useS();
  const lift = S.on('20.60s') ? S.sp('20.60s', 0, {damping: 12, stiffness: 90}) : 0;
  const k = lerp(1, ZN, lift);
  const sc = (t: number) => prodT(t) * k;
  const colOn = (key: string, c: string) => (S.on(key) ? c : C.text);
  const bars = [{n: 'prior', v: '1.22', m: 7, sd: S0, c: C.violet}, {n: 'likelihood', v: '1', m: 10, sd: 1, c: C.teal}, {n: 'posterior', v: '0.77', m: D.prior.postM, sd: D.prior.postS, c: C.violet}];
  return (
    <>
      <H color={C.violet}>Prior times likelihood</H>
      <Lbl at="0.56s" x={140} y={250} s={50} c={C.text} w={600}><span style={{color: colOn('3.28s', C.violet)}}>p(θ | X)</span> = <Fr n={<><span style={{color: colOn('7.44s', C.teal)}}>p(X | θ)</span> <span style={{color: colOn('8.72s', C.violet)}}>p(θ)</span></>} d={<span style={{color: colOn('11.20s', C.slate)}}>p(X)</span>} /></Lbl>
      <Lbl at="11.20s" x={720} y={300} c={C.dim} s={30} w={500}>p(X): a constant, it makes the area 1</Lbl>
      <Svg>
        <Axes p={PQ} xt={[4, 6, 7, 8, 10, 12, 14]} xl="θ" />
        {S.on('19.52s') ? <rect x={X(PQ, 7.6)} y={PQ.y} width={X(PQ, 9.9) - X(PQ, 7.6)} height={PQ.h} fill={rgba(C.violet, 0.07 * S.lin('19.52s', 10))} /> : null}
        {S.on('12.64s') ? <path d={path(PQ, prior, 3, 14)} fill="none" stroke={C.violet} strokeWidth={4} strokeDasharray="12 9" opacity={S.lin('12.64s', 10)} /> : null}
        {S.on('18.56s') ? <path d={path(PQ, likT, 3, 14)} fill="none" stroke={C.teal} strokeWidth={4} opacity={S.lin('18.56s', 10)} /> : null}
        {S.on('19.52s') ? <g opacity={S.lin('19.52s', 10)}>
          <path d={area(PQ, sc, 5, 12.5, 220)} fill={rgba(C.violet, 0.15 + 0.4 * lift)} />
          <path d={path(PQ, sc, 5, 12.5, 220)} fill="none" stroke={C.violet} strokeWidth={5} />
        </g> : null}
        {S.on('22.96s') ? <line x1={X(PQ, D.prior.postM)} y1={Y(PQ, post(D.prior.postM)) - 10} x2={X(PQ, D.prior.postM)} y2={PQ.y + PQ.h} stroke={C.text} strokeWidth={2.5} strokeDasharray="7 7" opacity={S.lin('22.96s', 10)} /> : null}
        {S.on('24.28s') ? bars.map((b, i) => {
          const o = S.lin('24.28s', 10, i * 4) * (S.on('27.36s') && i < 2 ? 0.45 : 1);
          const y = 880 + i * 44;
          return <rect key={i} x={X(PQ, b.m - b.sd)} y={y} width={X(PQ, b.m + b.sd) - X(PQ, b.m - b.sd)} height={20} rx={10} fill={rgba(b.c, i === 2 && S.on('27.36s') ? 1 : 0.6)} opacity={o} />;
        }) : null}
      </Svg>
      <Lbl at="12.64s" d={6} x={X(PQ, 7) - 150} y={Y(PQ, prior(7)) - 50} c={C.violet} s={30} w={700}>prior</Lbl>
      <Lbl at="18.56s" d={6} x={X(PQ, 10) + 60} y={Y(PQ, likT(10)) - 20} c={C.teal} s={30} w={700}>likelihood</Lbl>
      <Lbl at="22.96s" x={X(PQ, D.prior.postM) + 14} y={Y(PQ, post(D.prior.postM)) - 34} c={C.violet} s={34} mono w={700}>8.79</Lbl>
      <Illus x={X(PQ, 11.6)} y={PQ.y + 20} t="likelihood at 10 · for example" at="18.56s" />
      {S.on('24.28s') ? bars.map((b, i) => (
        <div key={i} style={{position: 'absolute', left: 200, top: 868 + i * 44, opacity: S.lin('24.28s', 10, i * 4) * (S.on('27.36s') && i < 2 ? 0.5 : 1), fontFamily: FONT, fontSize: 28, fontWeight: 700, color: b.c, whiteSpace: 'nowrap'}}>{b.n} <span style={{fontFamily: MONO}}>{b.v}</span></div>
      )) : null}
      <Lbl at="27.36s" x={X(PQ, D.prior.postM + D.prior.postS) + 20} y={960} c={C.violet} s={28} w={700}>where both agree</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F20 Predict with every theta
const PR: Pl = {x: 300, y: 390, w: 1320, h: 310, xr: [4, 13], yr: [0, 0.42]};
const SQ: number[] = D.chips.sq, NCH: number[] = D.chips.n;
const sqX = (i: number) => 440 + i * 230;
const SQY = 790, SQW = 190;
const chipHome = (j: number): [number, number] => [150 + (j % 6) * 30, 830 + Math.floor(j / 6) * 30];
const chipIn = (i: number, j: number, n: number): [number, number] => {
  const cols = n > 10 ? 6 : 5, sp = n > 10 ? 28 : 34;
  return [sqX(i) + 24 + (j % cols) * sp, SQY + 70 + Math.floor(j / cols) * (n > 10 ? 22 : 34)];
};
export const F20: React.FC = () => {
  const S = useS();
  const spreadP = S.ease('8.56s', 20), back = S.ease('22.56s', 20);
  const owner: number[] = [];
  NCH.forEach((n, i) => { for (let j = 0; j < n; j++) owner.push(i); });
  const mix = (x: number) => SQ.reduce((s, t, i) => s + (NCH[i] / 30) * npdf(x, t, 1), 0);
  const valO = S.lin('25.76s', 12);
  const intC = S.on('16.88s') ? C.red : S.on('13.52s') ? C.blue : C.text;
  return (
    <>
      <H color={C.violet}>Predict with every θ</H>
      <Lbl at="0.2s" x={140} y={240} s={50} c={C.text} w={600}>p(x | X) = <span style={{color: intC, fontWeight: 800}}>∫</span> p(x | θ) p(θ | X) dθ</Lbl>
      <Lbl at="16.88s" x={1010} y={240} c={C.red} s={32} w={600}>usually no closed form</Lbl>
      <Lbl at="19.64s" x={1010} y={290} c={C.dim} s={30} w={500}>except in a few tidy cases</Lbl>
      <Svg>
        {S.on('9.68s') ? <Axes p={PR} xt={[5, 7, 9, 11, 13]} xl="x" o={S.lin('9.68s', 10)} /> : null}
        {S.on('9.68s') ? SQ.map((t, i) => {
          const keep = i === 2;
          const o = (NCH[i] / 10) * S.lin('9.68s', 10, i * 3) * (keep ? 1 : 1 - valO);
          return <path key={i} d={path(PR, u => npdf(u, t, 1), 4, 13)} fill="none" stroke={C.teal} strokeWidth={keep && S.on('25.76s') ? 5 : 3.5} opacity={Math.max(o, keep && S.on('25.76s') ? valO : 0)} />;
        }) : null}
        {S.on('13.52s') ? <path d={path(PR, mix, 4, 13)} fill="none" stroke={C.blue} strokeWidth={7} opacity={S.lin('13.52s', 12) * (1 - valO)} /> : null}
      </Svg>
      <Lbl at="9.68s" out="25.76s" x={PR.x + PR.w - 40} y={PR.y + 40} right c={C.teal} s={28} w={700}>p(x | θ) for each square</Lbl>
      <Lbl at="13.52s" out="25.76s" x={PR.x + PR.w - 40} y={PR.y + 80} right c={C.blue} s={28} w={700}>their weighted average</Lbl>
      <Felt x={110} y={770} w={1690} h={230} />
      {SQ.map((t, i) => (
        <div key={i} style={{position: 'absolute', left: sqX(i), top: SQY, width: SQW, height: 190, borderRadius: 12, border: `2.5px solid ${rgba('#cfe3d6', 0.45)}`, opacity: S.lin('5.12s', 10)}}>
          <div style={{position: 'absolute', left: 12, top: 8, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.blue}}>θ = {t}</div>
        </div>
      ))}
      <Svg>
        {S.on('5.12s') ? owner.map((i, j) => {
          const k = owner.slice(0, j).filter(o => o === i).length;
          const [hx, hy] = chipHome(j), [sx, sy] = chipIn(i, k, NCH[i]), [bx, by] = chipIn(2, j, 30);
          const q = clamp01(spreadP * 1.4 - (j / 30) * 0.4);
          const x = lerp(lerp(hx, sx, q), bx, back), y = lerp(lerp(hy, sy, q), by, back);
          return <ChipS key={j} x={x} y={y} r={11} c={C.violet} o={S.lin('5.12s', 10)} />;
        }) : null}
      </Svg>
      {NCH.map((n, i) => <Lbl key={i} at="8.56s" d={20} out="22.56s" x={sqX(i) + SQW - 16} y={SQY + 8} right c={C.text} s={28} mono w={700}>{n}</Lbl>)}
      <Lbl at="22.56s" d={20} x={sqX(2) + SQW - 16} y={SQY + 8} right c={C.text} s={28} mono w={700}>30</Lbl>
      <Illus x={1630} y={800} t="for example" at="5.12s" />
    </>
  );
};

// ---------------------------------------------------------------- F21 Three single answers
const PT: Pl = {x: 140, y: 280, w: 1360, h: 320, xr: [0, 12], yr: [0, 0.22]};
const gam = (t: number) => (t <= 0 ? 0 : (t * t * Math.exp(-t / 1.4)) / (2 * 1.4 ** 3));
const CS: number[] = D.gamma.cs, PEN: number[] = D.gamma.pen;
const BK = 26, BASE = 930;
export const F21: React.FC = () => {
  const S = useS();
  const hueOn = S.on('15.64s') && !S.on('20.64s', 18);
  const deg = S.on('20.64s') ? lerp(-66, 0, S.ease('20.64s', 18)) : lerp(0, -66, S.ease('15.64s', 36));
  const ml = S.on('18.88s') && !S.on('20.64s');
  const curve = (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <path d={area(PT, gam, 0, 12)} fill={rgba(C.violet, 0.16)} />
      <path d={path(PT, gam, 0.01, 12, 240)} fill="none" stroke={C.violet} strokeWidth={6} style={{strokeDasharray: 2200, strokeDashoffset: 2200 * (1 - S.ease('0.48s', 24))}} />
    </svg>
  );
  const vH = (i: number) => 5.88 * BK * S.ease('32.56s', 12, i * 2);
  const rH = (i: number) => PEN[i] * BK * S.ease('33.88s', 12, i * 2);
  const best = S.on('36.32s');
  const ins: Pl = {x: 1540, y: 720, w: 280, h: 180, xr: [-3, 3], yr: [0, 0.45]};
  const merge = S.ease('41.12s', 16);
  return (
    <>
      <H color={C.violet}>Three single answers</H>
      <Svg><Axes p={PT} xt={[0, 2, 4, 6, 8, 10, 12]} xl="θ" /></Svg>
      {hueOn ? <Fx x={0} y={0} w={1920} h={700} effects={[hue({degrees: deg})]}>{curve}</Fx> : curve}
      <Illus x={1180} y={240} t="a lopsided posterior · for example" at="0.48s" />
      <Svg>
        {S.on('13.68s') && !S.on('20.64s', 12) ? <line x1={PT.x} y1={Y(PT, 0.02)} x2={PT.x + PT.w} y2={Y(PT, 0.02)} stroke={C.violet} strokeWidth={4} opacity={0.45 * S.lin('13.68s', 10) * (1 - S.lin('20.64s', 12))} /> : null}
        {S.on('5.44s') ? <line x1={X(PT, 2.8)} y1={Y(PT, gam(2.8)) - 12} x2={X(PT, 2.8)} y2={PT.y + PT.h} stroke={C.blue} strokeWidth={4} strokeDasharray="10 8" opacity={S.lin('5.44s', 10)} /> : null}
        {S.on('22.64s') ? <line x1={X(PT, 4.2)} y1={Y(PT, gam(4.2)) - 12} x2={X(PT, 4.2)} y2={PT.y + PT.h} stroke={C.green} strokeWidth={4} strokeDasharray="10 8" opacity={S.lin('22.64s', 10)} /> : null}
        {/* five quotes and their penalty bars */}
        {S.on('29.20s') ? CS.map((c, i) => <g key={i} opacity={S.lin('29.20s', 8, i * 3)}>
          <polygon points={`${X(PT, c)},${PT.y + PT.h + 4} ${X(PT, c) - 10},${PT.y + PT.h + 22} ${X(PT, c) + 10},${PT.y + PT.h + 22}`} fill={C.brass} />
          <line x1={X(PT, c)} y1={PT.y + PT.h + 50} x2={X(PT, c)} y2={BASE - 250} stroke={rgba(C.brass, 0.35)} strokeWidth={2} strokeDasharray="4 6" />
          <line x1={X(PT, c) - 36} y1={BASE} x2={X(PT, c) + 36} y2={BASE} stroke={C.slate} strokeWidth={3} />
        </g>) : null}
        {S.on('32.56s') ? CS.map((c, i) => <rect key={'v' + i} x={X(PT, c) - 30} y={BASE - vH(i)} width={60} height={vH(i)} fill={rgba(C.blue, 0.75)} />) : null}
        {S.on('33.88s') ? CS.map((c, i) => <rect key={'r' + i} x={X(PT, c) - 30} y={BASE - vH(i) - rH(i)} width={60} height={rH(i)} fill={rgba(C.red, 0.85)} />) : null}
        {best ? <rect x={X(PT, 4.2) - 34} y={BASE - 5.88 * BK - 4} width={68} height={5.88 * BK + 4} fill="none" stroke={C.green} strokeWidth={5} opacity={S.lin('36.32s', 8)} /> : null}
        {S.on('38.96s') ? <g opacity={S.lin('38.96s', 10)}>
          <rect x={ins.x - 20} y={ins.y - 30} width={ins.w + 40} height={ins.h + 60} rx={12} fill={C.panel} stroke={C.line} strokeWidth={2} />
          <path d={path(ins, u => npdf(u, 0, 1), -3, 3)} fill="none" stroke={C.violet} strokeWidth={4} />
          <line x1={X(ins, lerp(-0.7, 0, merge))} y1={ins.y} x2={X(ins, lerp(-0.7, 0, merge))} y2={ins.y + ins.h} stroke={C.blue} strokeWidth={4} />
          <line x1={X(ins, lerp(0.7, 0, merge))} y1={ins.y} x2={X(ins, lerp(0.7, 0, merge))} y2={ins.y + ins.h} stroke={C.green} strokeWidth={4} strokeDasharray={merge >= 1 ? '10 10' : undefined} />
          <line x1={ins.x} y1={ins.y + ins.h} x2={ins.x + ins.w} y2={ins.y + ins.h} stroke={C.slate} strokeWidth={2} />
        </g> : null}
      </Svg>
      {S.on('29.20s') ? CS.map((c, i) => <Txt key={i} x={X(PT, c)} y={BASE + 6} center c={i === 2 && best ? C.green : C.text} s={24} mono w={700} o={S.lin('29.20s', 8, i * 3)}>{String(c)}</Txt>) : null}
      {S.on('33.88s') ? CS.map((c, i) => <Txt key={'p' + i} x={X(PT, c)} y={BASE - vH(i) - rH(i) - 34} center c={C.red} s={24} mono w={700} o={S.lin('33.88s', 8, 12 + i * 2)}>{PEN[i] === 0 ? '0' : PEN[i].toFixed(2)}</Txt>) : null}
      <Lbl at="29.20s" x={X(PT, 2.8) - 60} y={BASE + 6} right c={C.brass} s={28} w={700}>quote c</Lbl>
      <Lbl at="32.56s" x={1000} y={700} c={C.blue} s={30} w={700}>variance 5.88</Lbl>
      <Lbl at="33.88s" x={1000} y={744} c={C.red} s={30} w={700}>+ (4.2 − c){sp('2')}</Lbl>
      <Lbl at="36.32s" x={1000} y={800} c={C.green} s={30} w={700}>the penalty:</Lbl>
      <Lbl at="36.32s" x={1000} y={840} c={C.green} s={30} w={700}>expected squared error</Lbl>
      <Lbl at="38.96s" x={ins.x + ins.w / 2} y={ins.y + ins.h + 32} center c={C.dim} s={24} w={600}>{merge >= 1 ? 'MAP = Bayes' : 'a normal posterior'}</Lbl>
      {/* labels for the single answers */}
      {S.on('5.44s') ? <div style={{position: 'absolute', left: 980, top: 310, opacity: S.lin('5.44s', 10)}}>
        <Mx s={36} c={C.blue} w={700}>{ml ? <>θ{sb('ML')} = argmax p(X | θ) = 2.8</> : <>θ{sb('MAP')} = argmax p(θ | X) = 2.8</>}</Mx>
      </div> : null}
      <Lbl at="22.64s" x={980} y={370} c={C.green} s={36} w={700}>θ{sb('Bayes')} = E[θ | X] = 4.2</Lbl>
      <Lbl at="13.68s" out="20.64s" x={PT.x + PT.w + 20} y={Y(PT, 0.02) - 40} c={C.violet} s={26} w={600}>flat prior</Lbl>
      <Lbl at="16.40s" out="20.64s" x={X(PT, 5.2)} y={Y(PT, gam(5.2)) - 60} c={C.teal} s={30} w={700}>the likelihood's shape</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F22 Prior mean meets sample mean
const RAIL = {x: 360, y: 620, w: 1200, h: 40};
const nAt = (S: ReturnType<typeof useS>) => {
  // N and the prior variance over time (for example)
  let N = 8, v0 = 1;
  if (S.on('25.28s')) N = Math.exp(lerp(Math.log(8), 0, S.ease('25.28s', 16)));
  if (S.on('26.40s')) v0 = lerp(1, 0.25, S.ease('26.40s', 16));
  if (S.on('30.88s')) N = Math.exp(lerp(0, Math.log(64), S.ease('30.88s', 40)));
  if (S.on('32.88s')) N = Math.exp(lerp(Math.log(64), Math.log(200), S.ease('32.88s', 24)));
  if (S.on('34.56s')) N = Math.exp(lerp(Math.log(200), Math.log(400), S.ease('34.56s', 16)));
  if (S.on('40.08s')) N = Math.exp(lerp(Math.log(400), Math.log(1600), S.ease('40.08s', 20)));
  return {N, v0};
};
export const F22: React.FC = () => {
  const S = useS();
  const {N, v0} = nAt(S);
  const wd = N / 4, wp = 1 / v0, share = wd / (wd + wp);
  const seam = RAIL.x + share * RAIL.w;
  const sd = Math.sqrt(1 / (wd + wp)) * (RAIL.w / 3);
  const bellH = 120 * (Math.sqrt(1 / (400 / 4 + 4)) * (RAIL.w / 3)) / sd;
  const litD = S.on('21.20s') ? S.lin('21.20s', 10) : 0, litP = S.on('24.00s') ? S.lin('24.00s', 10) : 0;
  const grow = S.ease('26.40s', 16);
  const dW = <span style={{color: C.blue, textShadow: litD ? `0 0 ${16 * litD}px ${rgba(C.blue, 0.9)}` : undefined}}>N/{sig2}</span>;
  const pW = <span style={{color: C.violet, fontSize: `${1 + 0.25 * grow}em`, textShadow: litP ? `0 0 ${16 * litP}px ${rgba(C.violet, 0.9)}` : undefined}}>1/{sig02}</span>;
  return (
    <>
      <H color={C.violet}>Prior mean meets sample mean</H>
      <Lbl at="4.48s" x={140} y={236} s={42} c={C.text}>{xt} ~ N(θ, {sig2}),&nbsp;&nbsp; θ ~ N({mu0}, {sig02})</Lbl>
      <Lbl at="12.16s" x={140} y={316} s={44} c={C.text}>E[θ | X] = <Fr n={dW} d={<>{dW} + {pW}</>} /> m + <Fr n={pW} d={<>{dW} + {pW}</>} /> {mu0}</Lbl>
      {S.on('13.20s') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('13.20s', 12)}}>
        <div style={{position: 'absolute', left: RAIL.x, top: RAIL.y, width: RAIL.w, height: RAIL.h, borderRadius: 20, overflow: 'hidden', background: rgba(C.violet, 0.55), border: `2px solid ${C.line}`}}>
          <div style={{width: share * RAIL.w, height: '100%', background: rgba(C.blue, 0.85)}} />
        </div>
        <Txt x={RAIL.x - 24} y={RAIL.y - 2} right c={C.violet} s={40} w={800}>{mu0}</Txt>
        <Txt x={RAIL.x + RAIL.w + 24} y={RAIL.y - 2} c={C.blue} s={40} w={800}>m</Txt>
        <Svg>
          <polygon points={`${seam},${RAIL.y - 4} ${seam - 16},${RAIL.y - 30} ${seam + 16},${RAIL.y - 30}`} fill={C.green} />
          <line x1={seam} y1={RAIL.y - 4} x2={seam} y2={RAIL.y + RAIL.h + 4} stroke={C.green} strokeWidth={5} />
          {S.on('36.16s') ? <path d={Array.from({length: 121}, (_, i) => { const x = seam - 4 * sd + (8 * sd * i) / 120; const y = RAIL.y - 34 - bellH * Math.exp(-((x - seam) ** 2) / (2 * sd * sd)); return `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`; }).join('')} fill={rgba(C.violet, 0.2)} stroke={C.violet} strokeWidth={5} opacity={S.lin('36.16s', 12)} /> : null}
        </Svg>
        <Txt x={960} y={RAIL.y + 64} center c={C.text} s={32} mono w={700}>N = {Math.round(N)}</Txt>
        <Badge x={RAIL.x} y={RAIL.y + 70} t="share rail · for example" />
      </div> : null}
      <Lbl at="25.28s" x={960} y={RAIL.y + 112} center c={C.dim} s={28} w={600}>{S.on('30.32s') ? 'the data take over' : 'few points, or a confident prior'}</Lbl>
      <Lbl at="37.68s" x={RAIL.x} y={RAIL.y + 190} c={C.violet} s={44} w={700}>Var(θ | X) = <Fr n="1" d={<><span style={{color: C.blue}}>N/{sig2}</span> + <span style={{color: C.violet}}>1/{sig02}</span></>} /></Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F23 Pause: where does it land?
const R23 = {x: 560, y: 600, w: 800, h: 40};
export const F23: React.FC = () => {
  const S = useS();
  const fill = S.ease('25.71s', 18);
  const mk = S.ease('27.87s', 14);
  const parts: {at: string; n: React.ReactNode}[] = [
    {at: '3.20s', n: <>{mu0} = 7</>}, {at: '4.56s', n: <>{sig02} = 1</>}, {at: '7.20s', n: <>{sig2} = 4</>}, {at: '8.08s', n: <>N = 4</>}, {at: '9.36s', n: <>m = 10</>},
  ];
  return (
    <>
      <H color={C.violet}>Pause: where does it land?</H>
      {S.on('3.20s') ? <div style={{position: 'absolute', left: 360, top: 230, width: 1160, height: 200, opacity: S.ease('3.20s', 10), borderRadius: 18, border: `2.5px solid ${rgba(C.violet, 0.7)}`, background: C.panel, boxSizing: 'border-box'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 24, display: 'flex', justifyContent: 'center', gap: 48}}>
          {parts.map((p, i) => S.on(p.at) ? <span key={i} style={{opacity: S.ease(p.at, 8)}}><Mx s={44} c={i < 2 ? C.violet : C.blue} w={700}>{p.n}</Mx></span> : null)}
        </div>
        {S.on('11.68s') ? <div style={{position: 'absolute', left: 0, right: 0, top: 112, textAlign: 'center', opacity: S.ease('11.68s', 10), fontFamily: FONT, fontSize: 42, fontWeight: 600, color: C.text}}>Where does the Bayes estimate land?</div> : null}
      </div> : null}
      <Ring x={1760} y={160} />
      {S.on('11.68s') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('11.68s', 10)}}>
        <div style={{position: 'absolute', left: R23.x, top: R23.y, width: R23.w, height: R23.h, borderRadius: 20, overflow: 'hidden', background: rgba(C.slate, 0.15), border: `2px solid ${C.line}`}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: fill * R23.w / 2, height: '100%', background: rgba(C.blue, 0.85)}} />
          <div style={{position: 'absolute', left: R23.w / 2, top: 0, width: fill * R23.w / 2, height: '100%', background: rgba(C.violet, 0.6)}} />
        </div>
        <Txt x={R23.x} y={R23.y + 54} center c={C.violet} s={34} mono w={700}>7</Txt>
        <Txt x={R23.x + R23.w} y={R23.y + 54} center c={C.blue} s={34} mono w={700}>10</Txt>
      </div> : null}
      {S.on('27.87s') ? <Svg><g transform={`translate(0,${(1 - mk) * -40})`} opacity={mk}>
        <polygon points={`${R23.x + R23.w / 2},${R23.y - 4} ${R23.x + R23.w / 2 - 18},${R23.y - 34} ${R23.x + R23.w / 2 + 18},${R23.y - 34}`} fill={C.green} />
        <line x1={R23.x + R23.w / 2} y1={R23.y - 4} x2={R23.x + R23.w / 2} y2={R23.y + R23.h + 4} stroke={C.green} strokeWidth={5} />
      </g></Svg> : null}
      <Lbl at="28.75s" x={R23.x + R23.w / 2} y={R23.y - 96} center c={C.green} s={52} w={800}>8.5</Lbl>
      <Lbl at="19.63s" x={760} y={720} c={C.blue} s={44} w={700}>N/{sig2} = 4/4</Lbl>
      <Lbl at="21.15s" x={1005} y={720} c={C.blue} s={44} w={700}>= 1</Lbl>
      <Lbl at="23.39s" x={760} y={800} c={C.violet} s={44} w={700}>1/{sig02} = 1/1 = 1</Lbl>
      <OddsBoard entries={[{node: B_P2}, {node: B_PI}, {node: B_MS}, {node: B_PRICE}, {node: B_85, at: '28.75s', d: 6}]} />
    </>
  );
};

// ---------------------------------------------------------------- F24 What one number loses
const PM: Pl = {x: 200, y: 300, w: 1520, h: 440, xr: [0, 12], yr: [0, 0.45]};
const mixT = (t: number) => 0.6 * npdf(t, 3.5, 0.9) + 0.4 * npdf(t, 8.5, 0.9);
const DRAWS: number[] = D.draws;
const BIN = 0.2, STEP = 13.2;
const binOf = (v: number) => Math.round(v / BIN);
const SLOT = (() => { const seen: Record<number, number> = {}; return DRAWS.map(v => { const b = binOf(v); const j = seen[b] || 0; seen[b] = j + 1; return j; }); })();
const NR = 12;
export const F24: React.FC = () => {
  const S = useS();
  const reshape = S.ease('8.48s', 22);
  const single = (t: number) => npdf(t, 5.5, 0.9);
  const cur = (t: number) => lerp(single(t), mixT(t), reshape);
  const grey = S.lin('11.88s', 10) * (1 - S.lin('29.04s', 14));
  const t0 = S.at('21.76s'), tR = t0 + 90, tEnd = S.at('29.04s') - 8;
  const landAt = (i: number) => (i < NR ? t0 + i * 7.5 : tR + ((i - NR) / (DRAWS.length - NR)) * (tEnd - tR));
  const base = PM.y + PM.h;
  const valley = 6.05;
  return (
    <>
      <H color={C.violet}>What one number loses</H>
      <Svg>
        <Axes p={PM} xt={[0, 2, 4, 6, 8, 10, 12]} xl="θ" />
        {S.on('5.36s') ? <g opacity={S.lin('5.36s', 10)}>
          <path d={area(PM, cur, 0, 12, 240)} fill={rgba(C.violet, 0.12)} />
          <path d={path(PM, cur, 0, valley, 140)} fill="none" stroke={C.violet} strokeWidth={5} />
          <path d={path(PM, cur, valley, 12, 140)} fill="none" stroke={grey > 0 ? `rgb(${Math.round(lerp(179, 110, grey))},${Math.round(lerp(157, 114, grey))},${Math.round(lerp(255, 124, grey))})` : C.violet} strokeWidth={5} />
        </g> : null}
        {/* draws landing */}
        {S.on('21.76s') ? DRAWS.map((v, i) => {
          const tl = landAt(i);
          if (S.f < tl - 8) return null;
          const q = clamp01((S.f - (tl - 8)) / 8);
          const b = binOf(v), j = SLOT[i];
          const x = X(PM, b * BIN) + (j % 2 ? 6 : -6), y = base - 8 - Math.floor(j / 2) * STEP;
          return <circle key={i} cx={x} cy={lerp(PM.y + 30, y, q * q)} r={6} fill={C.gold} opacity={0.9 * Math.min(1, q * 3)} />;
        }) : null}
      </Svg>
      {/* ripples on the first dozen landings (rings) */}
      {S.on('21.76s') ? DRAWS.slice(0, NR).map((v, i) => {
        const age = S.f - landAt(i);
        if (age < 0 || age > 22) return null;
        const b = binOf(v);
        const cx = X(PM, b * BIN), cy = base - 8;
        const R = 120, rad = 14 + age * 4.5;
        return (
          <Fx key={i} x={cx - R} y={cy - R} w={2 * R} h={2 * R} effects={[rings({colors: ['#b39dff', '#5fd3e0'], center: [0.5, 0.5], thickness: 4, gap: 7, offset: -age * 2.5, maskToSourceAlpha: true})]}>
            <div style={{position: 'absolute', left: R - rad, top: R - rad, width: 2 * rad, height: 2 * rad, borderRadius: '50%', background: `radial-gradient(circle, rgba(22,24,29,0) 30%, rgba(22,24,29,${(1 - age / 22).toFixed(3)}) 62%, rgba(22,24,29,0) 100%)`}} />
          </Fx>
        );
      }) : null}
      {/* single peak, MAP flag, mean */}
      {S.on('5.36s') ? (() => {
        const mx = lerp(X(PM, 5.5), X(PM, 3.5), S.ease('9.84s', 16));
        const lifted = S.on('8.48s') && !S.on('9.84s');
        const my = S.on('9.84s') ? Y(PM, mixT(3.5)) : lerp(Y(PM, single(5.5)), Y(PM, single(5.5)) - 80, S.ease('8.48s', 12));
        return <Svg><g opacity={S.lin('5.36s', 10, 6) * (lifted ? 0.6 : 1)}>
          <line x1={mx} y1={my} x2={mx} y2={my - 60} stroke={C.blue} strokeWidth={4} />
          {S.on('9.84s') ? <polygon points={`${mx},${my - 60} ${mx + 40},${my - 48} ${mx},${my - 36}`} fill={C.blue} /> : null}
          <circle cx={mx} cy={my} r={9} fill={C.blue} />
        </g></Svg>;
      })() : null}
      <Lbl at="5.36s" d={10} out="8.48s" x={X(PM, 5.5) + 30} y={Y(PM, npdf(5.5, 5.5, 0.9)) - 40} c={C.dim} s={30} w={600}>fine here</Lbl>
      <Lbl at="9.84s" d={10} x={X(PM, 3.5) + 50} y={Y(PM, mixT(3.5)) - 76} c={C.blue} s={30} w={700}>MAP 3.5</Lbl>
      {S.on('13.44s') ? <Svg><g opacity={S.lin('13.44s', 8)} transform={`translate(0,${(1 - S.ease('13.44s', 12)) * -40})`}>
        <line x1={X(PM, 5.5)} y1={base - 90} x2={X(PM, 5.5)} y2={base} stroke={C.green} strokeWidth={5} />
        <polygon points={`${X(PM, 5.5)},${base - 90} ${X(PM, 5.5) - 14},${base - 114} ${X(PM, 5.5) + 14},${base - 114}`} fill={C.green} />
      </g></Svg> : null}
      <Lbl at="13.44s" d={8} x={X(PM, 5.5)} y={base - 160} center c={C.green} s={30} w={700}>mean 5.5</Lbl>
      <Lbl at="17.60s" x={X(PM, 5.5)} y={PM.y - 10} center c={C.green} s={28} w={600}>density here: under a tenth of the peak</Lbl>
      <Illus x={PM.x + PM.w - 400} y={base + 60} t="two humps · one simulation" at="5.36s" />
      <Lbl at="24.72s" x={PM.x} y={base + 70} c={C.text} s={32} w={600}>average the predictions over the draws</Lbl>
      <Lbl at="26.48s" x={PM.x} y={base + 130} c={C.dim} s={26} w={500}>Monte Carlo: named after the casino</Lbl>
    </>
  );
};
