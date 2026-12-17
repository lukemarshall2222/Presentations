// Scenes for section 1: Parametric classification
import React from 'react';
import {saturation} from '@remotion/effects/saturation';
import {C, FONT, MONO, H, Svg, Ring, Arrow, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {D, Eq, Fr, Hat, mx, cs, Lbl, Txt, Tape, Car, Pin, Draw, Gauge, BraceH, lerp, clamp01, npdf, fmt, INK, CHALK, FM, Pl, PX, PY, pathF, Axes} from '../motifs';

const CAR = [C.blue, C.gold, C.violet];
/** Bell on a horizontal axis: screen x of a value sx, baseline y, mean m, sd s, peak height px. */
const bellD = (sx: (v: number) => number, base: number, m: number, s: number, peak: number, a: number, b: number, n = 120, closed = false) => {
  let d = '';
  for (let i = 0; i <= n; i++) { const v = a + ((b - a) * i) / n; const y = base - peak * Math.exp(-((v - m) ** 2) / (2 * s * s)); d += `${i ? 'L' : 'M'}${sx(v).toFixed(1)},${y.toFixed(1)}`; }
  return closed ? d + `L${sx(b).toFixed(1)},${base}L${sx(a).toFixed(1)},${base}Z` : d;
};
const tapeX = (x0: number, w: number, v0: number, v1: number) => (v: number) => x0 + ((v - v0) / (v1 - v0)) * w;

// ---------------------------------------------------------------- F03 From densities to decisions
export const F03: React.FC = () => {
  const S = useS();
  const h = D.bars3.h as number[], lg = D.bars3.log as number[];
  const sq = S.ease('16.72s', 30);                               // the squeeze onto a log scale
  const base = 800, top = 360, bx = [1080, 1300, 1520];
  const linH = (v: number) => (v / 0.024) * (base - top);
  const logH = (v: number) => ((v + 6) / 3) * (base - top);       // log axis from -6 to -3
  const hh = h.map((v, i) => lerp(linH(v), logH(lg[i]), sq));
  const rank = [2, 1, 3];
  const grow = S.ease('7.28s', 22, 10);
  const den = S.on('14.96s') ? S.ease('14.96s', 24) : 0;
  const denOut = 1 - S.lin('14.96s', 14, 40);
  const win = S.lin('26.8s', 10);
  return (
    <>
      <H color={C.violet}>From densities to decisions</H>
      <Eq x={110} y={330} s={48}>
        {mx('P(C_i | x) = ')}
        <Fr n={<>
          <span style={{color: C.teal, opacity: S.lin('7.28s', 10)}}>{mx('p(x | C_i)')}</span>{' '}
          <span style={{color: C.violet, opacity: S.lin('10.24s', 10)}}>{mx('P(C_i)')}</span>
        </>} d={<span style={{color: C.slate, opacity: S.lin('11.52s', 10)}}>{mx('Σ_k p(x | C_k) P(C_k)')}</span>} c={rgba(C.text, S.lin('11.52s', 10))} />
      </Eq>
      <Lbl at="7.28s" d={6} x={110} y={500} s={28} c={C.teal}>how likely x is under the class</Lbl>
      <Lbl at="10.24s" d={4} x={110} y={542} s={28} c={C.violet}>times how common the class is</Lbl>
      <Lbl at="11.52s" d={6} x={110} y={584} s={28} c={C.slate}>over the same sum for every class</Lbl>
      <Svg>
        {/* axis: linear, then the shifted log axis */}
        <line x1={990} y1={base} x2={1640} y2={base} stroke={C.dim} strokeWidth={3} opacity={grow} />
        <line x1={990} y1={base} x2={990} y2={top - 20} stroke={C.dim} strokeWidth={3} opacity={grow} />
        {grow > 0 ? [0, 0.012, 0.024].map(v => <text key={'a' + v} x={975} y={base - linH(v) + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={22} opacity={grow * (1 - sq)}>{v.toFixed(3)}</text>) : null}
        {sq > 0 ? [-6, -5, -4, -3].map(v => <text key={'l' + v} x={975} y={base - logH(v) + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={22} opacity={sq}>{fmt(v, 0)}</text>) : null}
        {bx.map((x, i) => (
          <g key={i}>
            <rect x={x - 60} y={base - hh[i] * grow} width={120} height={hh[i] * grow} rx={6} fill={rgba(i === 1 && win > 0 ? C.green : C.teal, 0.75)} stroke={i === 1 && win > 0 ? C.green : C.teal} strokeWidth={2} />
            <text x={x} y={base + 40} textAnchor="middle" fill={i === 1 && win > 0 ? C.green : C.text} fontFamily={FM} fontSize={28} fontWeight={700} opacity={grow}>C{['₁', '₂', '₃'][i]}</text>
            <text x={x} y={base - hh[i] * grow - 14} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24} opacity={grow * (1 - sq)}>{h[i].toFixed(3)}</text>
            <text x={x} y={base - hh[i] * grow - 14} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24} opacity={sq}>{fmt(lg[i])}</text>
            {/* rank chips: fixed above the plot, never move */}
            <g opacity={S.lin('7.28s', 10, 30)}>
              <circle cx={x} cy={300} r={22} fill={C.bg} stroke={C.slate} strokeWidth={3} />
              <text x={x} y={309} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={26}>{rank[i]}</text>
            </g>
          </g>
        ))}
        {/* one copy of the denominator slides under all three bars */}
        {den > 0 && denOut > 0 ? <g opacity={denOut}>
          <rect x={lerp(420, 1010, den)} y={lerp(420, base + 62, den)} width={600} height={50} rx={10} fill={rgba(C.slate, 0.18)} stroke={C.slate} strokeWidth={2} />
          <text x={lerp(720, 1310, den)} y={lerp(455, base + 97, den)} textAnchor="middle" fill={C.slate} fontFamily={FM} fontSize={28}>÷ the same denominator</text>
        </g> : null}
      </Svg>
      <Lbl at="7.28s" d={36} x={990} y={900} s={26} c={C.dim}>numerators, for one x</Lbl>
      <Illus x={1450} y={902} t="for example" at="7.28s" d={36} />
      <Lbl at="16.72s" d={20} x={1660} y={520} s={30} c={C.slate} w={700}>log keeps</Lbl>
      <Lbl at="16.72s" d={20} x={1660} y={560} s={30} c={C.slate} w={700}>the order</Lbl>
      <Lbl at="16.72s" d={4} x={990} y={232} s={24} c={C.dim}>rank</Lbl>
      {S.on('20.64s') ? (
        <div style={{position: 'absolute', left: 110, top: 700, opacity: S.lin('20.64s', 12), padding: '22px 30px', borderRadius: 16, border: `3px solid ${C.green}`, background: rgba(C.green, 0.1)}}>
          <Eq x={0} y={0} s={40} c={C.green} style={{position: 'relative'}}>{mx('g_i(x) = log p(x | C_i) + log P(C_i)')}</Eq>
        </div>
      ) : null}
      <Lbl at="20.64s" d={10} x={110} y={640} s={28} c={C.dim}>the discriminant: the largest score wins</Lbl>
      <Lbl at="26.8s" x={1240} y={236} s={32} c={C.green} w={800}>{mx('choose C_2')}</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F04 One bell per class
const BELLS = [{m: 35, s: 10, p: 0.5}, {m: 60, s: 14, p: 0.3}, {m: 90, s: 12, p: 0.2}]; // for example
export const F04: React.FC = () => {
  const S = useS();
  const X0 = 400, W = 840, sx = tapeX(X0, W, 0, 120), base = 900, PK = 480;
  const stripY = 270, stripH = 40;
  const segs = BELLS.reduce((a: number[], b) => [...a, a[a.length - 1] + b.p], [0]);
  const gold = BELLS[1];
  const flashW = S.on('26.16s') ? Math.sin(clamp01((S.f - S.at('26.16s')) / 40) * Math.PI) : 0;
  const terms = [
    {k: '24.72s', t: <span style={{color: C.slate}}>{'−'}<Fr n="1" d="2" />{' log 2π'}</span>, note: 'a constant'},
    {k: '26.16s', t: <span style={{color: C.teal}}>{mx('− log σ_i')}</span>, note: 'the bell’s width'},
    {k: '28.24s', t: <span style={{color: C.gold}}>{'− '}<Fr n={mx('(x − μ_i)^2')} d={mx('2σ_i^2')} /></span>, note: 'squared distance from the mean'},
    {k: '32.32s', t: <span style={{color: C.violet}}>{mx('+ log P(C_i)')}</span>, note: 'the log prior'},
  ];
  const ty = [330, 470, 610, 790];
  return (
    <>
      <H color={C.violet}>One bell per class</H>
      <Svg>
        {[0, 1, 2].map(i => <Car key={i} x={110} y={270 + i * 110} c={CAR[i]} o={S.lin('1.52s', 10, i * 5)} />)}
        <Tape x={X0} y={base} w={W} v0={0} v1={120} step={20} minor={10} prog={S.ease('8.32s', 40)} />
        {/* share strip */}
        {S.on('11.36s') ? BELLS.map((b, i) => {
          const q = S.ease('11.36s', 16, i * 8);
          const a = X0 + segs[i] * W, w = b.p * W;
          return <g key={i}>
            <rect x={a + 2} y={stripY} width={Math.max(0, w * q - 4)} height={stripH} rx={6} fill={rgba(CAR[i], 0.8)} />
            <text x={a + w / 2} y={stripY + 29} textAnchor="middle" fill={C.bg} fontFamily={MONO} fontWeight={700} fontSize={24} opacity={q}>{Math.round(b.p * 100)} %</text>
          </g>;
        }) : null}
        {/* bells grown to their share */}
        {S.on('16.68s') ? BELLS.map((b, i) => {
          const q = S.ease('16.68s', 30, i * 8);
          const peak = PK * b.p * q;
          const hl = i === 1 && S.on('32.32s') ? 1 : 0;
          return <g key={i}>
            <path d={bellD(sx, base, b.m, b.s, peak, 0, 120, 160, true)} fill={rgba(CAR[i], 0.28)} stroke={C.teal} strokeWidth={3} />
            <line x1={X0 + (segs[i] + b.p / 2) * W} y1={stripY + stripH} x2={sx(b.m)} y2={base - peak} stroke={hl ? C.violet : rgba(CAR[i], 0.7)} strokeWidth={hl ? 4 : 2} strokeDasharray="5 6" opacity={q} />
          </g>;
        }) : null}
        {/* features of the gold bell the terms point at */}
        {flashW > 0 ? <g opacity={flashW}>
          <line x1={sx(gold.m - gold.s)} y1={base - PK * gold.p * 0.6} x2={sx(gold.m + gold.s)} y2={base - PK * gold.p * 0.6} stroke={C.teal} strokeWidth={4} />
          <line x1={sx(gold.m - gold.s)} y1={base - PK * gold.p * 0.6 - 12} x2={sx(gold.m - gold.s)} y2={base - PK * gold.p * 0.6 + 12} stroke={C.teal} strokeWidth={4} />
          <line x1={sx(gold.m + gold.s)} y1={base - PK * gold.p * 0.6 - 12} x2={sx(gold.m + gold.s)} y2={base - PK * gold.p * 0.6 + 12} stroke={C.teal} strokeWidth={4} />
        </g> : null}
        {S.on('28.24s') ? <g opacity={S.lin('28.24s', 10)}>
          <line x1={sx(50)} y1={base - 26} x2={sx(50)} y2={base + 6} stroke={CHALK} strokeWidth={5} strokeLinecap="round" />
          <text x={sx(50)} y={base - 34} textAnchor="middle" fill={CHALK} fontFamily={FM} fontSize={24}>x</text>
        </g> : null}
        <Arrow x1={sx(50)} y1={base - 50} x2={sx(60)} y2={base - 50} at="28.24s" d={8} color={C.gold} w={4} />
        {terms.map((t, i) => <Arrow key={i} x1={1300} y1={ty[i] + 30} x2={i === 0 ? 1260 : i === 1 ? sx(gold.m + gold.s) + 14 : i === 2 ? sx(55) : sx(gold.m) + 40} y2={i === 0 ? ty[i] + 30 : i === 1 ? base - PK * gold.p * 0.6 : i === 2 ? base - 60 : stripY + stripH + 60} at={t.k} d={6} out={i < 3 ? terms[i + 1].k : undefined} color={rgba(C.slate, 0.7)} w={2.5} dash={i > 0} head={i > 0} />)}
      </Svg>
      {[0, 1, 2].map(i => <Lbl key={i} at="1.52s" d={i * 5 + 4} x={262} y={268 + i * 110} s={26} c={CAR[i]} w={700}>car {i + 1}</Lbl>)}
      <Lbl at="11.36s" d={6} x={X0} y={stripY - 44} s={24} c={C.dim}>share of customers: the prior</Lbl>
      <Illus x={X0 + W - 150} y={stripY - 46} t="for example" at="11.36s" d={10} />
      <Lbl at="8.32s" d={20} x={X0 + W + 48} y={base + 4} s={24} c={C.dim}>income</Lbl>
      <Lbl at="s1" x={1320} y={250} s={38} c={C.text} mono>{mx('g_i(x) =')}</Lbl>
      {terms.map((t, i) => (
        <React.Fragment key={i}>
          <Eq x={1320} y={ty[i]} s={38} o={S.lin(t.k, 10)}>{t.t}</Eq>
          <Lbl at={t.k} d={8} x={1320} y={ty[i] + (i === 2 ? 108 : i === 0 ? 74 : 58)} s={24} c={C.dim}>{t.note}</Lbl>
        </React.Fragment>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- F05 Estimate each class from labelled data
const SAMPLE = (() => {
  const cls = [1, 2, 3].map(k => D.cars.inc[k].x as number[]);
  const out: {v: number; c: number}[] = [];
  const idx = [0, 0, 0];
  // the labelled sample in arrival order: round-robin over the cars until each list is used up
  while (out.length < 22) for (let c = 0; c < 3; c++) if (idx[c] < cls[c].length) out.push({v: cls[c][idx[c]++], c});
  return out;
})();
export const F05: React.FC = () => {
  const S = useS();
  const X0 = 170, W = 1060, sx = tapeX(X0, W, 0, 120), base = 930;
  const railY = [380, 520, 660];
  const lift = S.ease('s1', 30, 6);
  // stack close dots on the tape; spread hanging lengths on the rails
  const lvl: number[] = [];
  SAMPLE.forEach((d, i) => { let l = 0; while (SAMPLE.slice(0, i).some((e, j) => lvl[j] === l && Math.abs(sx(e.v) - sx(d.v)) < 20)) l++; lvl.push(l); });
  const hang: number[] = [];
  SAMPLE.forEach((d, i) => { let l = 0; while (SAMPLE.slice(0, i).some((e, j) => e.c === d.c && hang[j] === l && Math.abs(sx(e.v) - sx(d.v)) < 20)) l++; hang.push(l); });
  const est = [1, 2, 3].map(k => D.cars.inc[k]);
  const grid = S.lin('9.68s', 12) * (1 - S.lin('s1', 12));
  return (
    <>
      <H color={C.violet}>Estimate each class from labelled data</H>
      <Svg>
        <Tape x={X0} y={base} w={W} v0={0} v1={120} step={20} minor={10} />
        {/* rails */}
        {S.on('s1') ? railY.map((y, c) => <g key={c} opacity={S.lin('s1', 12, c * 4)}>
          <line x1={X0 - 10} y1={y} x2={X0 + W + 10} y2={y} stroke={rgba(CAR[c], 0.9)} strokeWidth={6} strokeLinecap="round" />
          <Car x={X0 - 175} y={y - 20} c={CAR[c]} s={0.8} />
        </g>) : null}
        {/* the dots: on the tape, then hanging on their rail by their tags */}
        {SAMPLE.map((d, i) => {
          if (!S.on('4.96s', i * 2)) return null;
          const drop = S.ease('4.96s', 14, i * 2);
          const tapeY = base - 14 - lvl[i] * 22;
          const y0 = lerp(tapeY - 120, tapeY, drop);
          const railDot = railY[d.c] + 46 + hang[i] * 26;
          const y = lerp(y0, railDot, lift);
          const tag = S.lin('7.44s', 10, i);
          const first6 = i < 6 && grid > 0;
          return <g key={i}>
            {tag > 0 ? <g opacity={tag}>
              <line x1={sx(d.v)} y1={lerp(y - 26, railY[d.c] + 18, lift)} x2={sx(d.v)} y2={y - 8} stroke={CHALK} strokeWidth={1.5} />
              <rect x={sx(d.v) - 6} y={lerp(y - 42, railY[d.c] + 2, lift)} width={12} height={16} rx={2} fill={CAR[d.c]} />
            </g> : null}
            <circle cx={sx(d.v)} cy={y} r={9} fill={tag > 0 ? CAR[d.c] : CHALK} stroke="#000" strokeOpacity={0.3} />
            {first6 ? <text x={sx(d.v)} y={y - 52} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={22} opacity={grid}>{i + 1}</text> : null}
          </g>;
        })}
        {/* estimates on each rail: mean triangle, ± one spread, share */}
        {railY.map((y, c) => {
          const e = est[c];
          const m = S.ease('21.52s', 16, c * 4), b = S.ease('25.12s', 18, c * 4);
          return <g key={c}>
            {m > 0 ? <path d={`M${sx(e.m)},${y + 8} l-14,24 l28,0 Z`} fill={CHALK} opacity={m} transform={`translate(0 ${(1 - m) * -20})`} /> : null}
            {b > 0 ? <g opacity={b}>
              <line x1={sx(e.m - e.s * b)} y1={y - 22} x2={sx(e.m + e.s * b)} y2={y - 22} stroke={CHALK} strokeWidth={3} />
              <line x1={sx(e.m - e.s * b)} y1={y - 32} x2={sx(e.m - e.s * b)} y2={y - 12} stroke={CHALK} strokeWidth={3} />
              <line x1={sx(e.m + e.s * b)} y1={y - 32} x2={sx(e.m + e.s * b)} y2={y - 12} stroke={CHALK} strokeWidth={3} />
            </g> : null}
          </g>;
        })}
        {S.on('37.44s') ? est.map((e: any, c: number) => <path key={c} d={bellD(sx, base, e.m, e.s, 150 * (e.p / 0.455) * S.ease('37.44s', 16, c * 3), 0, 120, 140, true)} fill={rgba(CAR[c], 0.22)} stroke={C.teal} strokeWidth={3} />) : null}
      </Svg>
      <Lbl at="4.96s" d={6} x={X0} y={base + 52} s={24} c={C.dim}>incomes, each tagged with the car bought</Lbl>
      <Illus x={X0 + W - 150} y={base + 54} t="for example" at="4.96s" d={10} />
      {/* indicator grid beside the first six examples */}
      {grid > 0 ? (
        <div style={{position: 'absolute', left: 1290, top: 250, opacity: grid, fontFamily: FM, color: C.text}}>
          <div style={{display: 'flex', gap: 6, marginLeft: 92, marginBottom: 8}}>
            {SAMPLE.slice(0, 6).map((d, i) => <div key={i} style={{width: 66, textAlign: 'center', fontSize: 22, color: CAR[d.c], fontWeight: 700}}>{d.v}k</div>)}
          </div>
          {[0, 1, 2].map(r => (
            <div key={r} style={{display: 'flex', gap: 6, marginBottom: 6, alignItems: 'center'}}>
              <div style={{width: 86, fontSize: 30, color: CAR[r]}}>{mx(`r_${r + 1}^t`)}</div>
              {SAMPLE.slice(0, 6).map((d, i) => {
                const one = d.c === r;
                const vis = one ? S.lin('13.04s', 8, i * 2) : S.lin('16.32s', 8, i);
                return <div key={i} style={{width: 66, height: 56, borderRadius: 8, border: `2px solid ${rgba(C.slate, 0.5)}`, background: one && vis > 0 ? rgba(CAR[r], 0.35) : rgba(C.panel2, 0.8), display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 700, color: one ? C.text : C.dim}}><span style={{opacity: vis}}>{one ? 1 : 0}</span></div>;
              })}
            </div>
          ))}
          <div style={{fontFamily: FONT, fontSize: 24, color: C.dim, marginTop: 6, marginLeft: 92}}>the first six examples, t = 1 … 6</div>
        </div>
      ) : null}
      {/* stats beside each rail */}
      {railY.map((y, c) => {
        const e = est[c];
        return <React.Fragment key={c}>
          <Lbl at="21.52s" d={c * 4 + 6} x={1270} y={y - 44} s={28} c={CAR[c]} mono out="s2">{mx(`m_${c + 1}`)} = {e.m.toFixed(1)}k</Lbl>
          <Lbl at="25.12s" d={c * 4 + 6} x={1530} y={y - 44} s={28} c={CAR[c]} mono out="s2">{mx(`s_${c + 1}`)} = {e.s.toFixed(1)}k</Lbl>
          <Lbl at="32.16s" d={c * 4} x={1270} y={y + 4} s={28} c={CAR[c]} mono out="s2">{e.n}/22 = {(e.n / 22).toFixed(2)}</Lbl>
        </React.Fragment>;
      })}
      <Lbl at="21.52s" d={2} x={1270} y={286} s={24} c={C.dim} out="s2">mean · spread · share</Lbl>
      {/* s2: the estimates fly into the score */}
      {S.on('s2') ? (() => {
        const fl = S.ease('s2', 22);
        const chip = (t: React.ReactNode, x0: number, y0: number, x1: number, y1: number, c: string) => <div style={{position: 'absolute', left: lerp(x0, x1, fl), top: lerp(y0, y1, fl), fontFamily: FM, fontSize: 32, color: c, opacity: 1 - S.lin('s2', 6, 22)}}>{t}</div>;
        return <>
          {chip(mx('m_i'), 1270, 340, 1180, 220, C.gold)}
          {chip(mx('s_i'), 1530, 340, 820, 220, C.teal)}
          {chip(<><Hat>P</Hat>{mx('(C_i)')}</>, 1270, 520, 1460, 220, C.violet)}
          <Eq x={300} y={206} s={36} o={S.lin('s2', 8, 18)}>
            {mx('g_i(x) = ')}{'−'}<Fr n="1" d="2" />{' log 2π '}<span style={{color: C.teal}}>{mx('− log s_i')}</span>{' − '}<Fr n={<>{'(x − '}<span style={{color: C.gold}}>{mx('m_i')}</span>{')²'}</>} d={<>{'2'}<span style={{color: C.teal}}>{mx('s_i^2')}</span></>} />{' + log '}<span style={{color: C.violet}}><Hat>P</Hat>{mx('(C_i)')}</span>
          </Eq>
        </>;
      })() : null}
      <Lbl at="37.44s" d={4} x={X0 + W + 20} y={base - 120} s={26} c={C.green} w={700}>a working</Lbl>
      <Lbl at="37.44s" d={4} x={X0 + W + 20} y={base - 88} s={26} c={C.green} w={700}>classifier</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F06 Same spread: nearest mean
export const F06: React.FC = () => {
  const S = useS();
  const X0 = 170, W = 820, sx = tapeX(X0, W, 0, 80), base = 520, PK = 200;
  const sat = S.lin('7.68s', 45);
  const drop = S.ease('9.16s', 16);
  const effOn = S.on('7.68s') && !S.on('9.16s', 18);
  const close = S.ease('10.56s', 20);
  // term layout (screen x of each term in a row)
  const R0 = 160, rowY = [600, 700];
  const cols = {g: R0, c: R0 + 190, ls: R0 + 470, minus: R0 + 640, fr: R0 + 680, sq: R0 + 790, lp: R0 + 1010};
  const shared = (i: number) => (
    <>
      <Eq x={cols.c} y={rowY[i]} s={36} c={C.teal}>{'−'}<Fr n="1" d="2" />{' log 2π'}</Eq>
      <Eq x={cols.ls} y={rowY[i]} s={36} c={C.teal}>{'− log σ'}</Eq>
      <Eq x={cols.fr} y={rowY[i] - 6} s={36} c={C.teal}><Fr n="1" d="2σ²" /></Eq>
      <Eq x={cols.lp} y={rowY[i]} s={36} c={C.violet}>{mx(`+ log P(C_${i + 1})`)}</Eq>
    </>
  );
  const nm = S.on('16.96s');
  const arm = S.ease('16.96s', 16, 6);
  const won = S.lin('16.96s', 10, 26);
  const post = S.ease('s1', 22);
  const pp: Pl = {x: X0, y: 800, w: W, h: 170, x0: 0, x1: 80, y0: 0, y1: 1};
  const p1 = (v: number) => { const a = npdf(v, 30, 9), b = npdf(v, 50, 9); return a / (a + b); };
  return (
    <>
      <H color={C.violet}>Same spread: nearest mean</H>
      <Svg>
        <Tape x={X0} y={base} w={W} v0={0} v1={80} step={10} minor={5} />
        {S.on('1.28s') ? [30, 50].map((m, i) => <path key={i} d={bellD(sx, base, m, 9, PK * S.ease('1.28s', 20, i * 6), 0, 80, 140, true)} fill={rgba(CAR[i], 0.25)} stroke={C.teal} strokeWidth={3} />) : null}
        {nm ? <g>
          <line x1={sx(37)} y1={base - 30} x2={sx(37)} y2={base + 4} stroke={won > 0 ? C.blue : CHALK} strokeWidth={5} strokeLinecap="round" />
          <line x1={sx(37)} y1={base - 60} x2={lerp(sx(37), sx(30), arm)} y2={base - 60} stroke={won > 0 ? C.blue : CHALK} strokeWidth={4} />
          <line x1={sx(37)} y1={base - 90} x2={lerp(sx(37), sx(50), arm)} y2={base - 90} stroke={CHALK} strokeWidth={4} opacity={0.7} />
          <text x={(sx(37) + sx(30)) / 2} y={base - 70} textAnchor="middle" fill={won > 0 ? C.blue : CHALK} fontFamily={MONO} fontSize={24} opacity={arm}>7k</text>
          <text x={(sx(37) + sx(50)) / 2} y={base - 100} textAnchor="middle" fill={CHALK} fontFamily={MONO} fontSize={24} opacity={arm}>13k</text>
        </g> : null}
        {post > 0 ? <g opacity={post} transform={`translate(0 ${(1 - post) * 60})`}>
          <Axes p={pp} yt={[0, 1]} s={22} />
          <path d={pathF(pp, p1, 0, 80, 160)} fill="none" stroke={C.blue} strokeWidth={4} />
          <path d={pathF(pp, v => 1 - p1(v), 0, 80, 160)} fill="none" stroke={C.gold} strokeWidth={4} />
          <text x={pp.x + 20} y={pp.y - 8} fill={C.violet} fontFamily={FM} fontSize={24}>posteriors</text>
        </g> : null}
        {S.on('20.88s') ? <line x1={sx(40)} y1={lerp(base - 230, base - 230, 1)} x2={sx(40)} y2={lerp(base - 230, pp.y + pp.h, S.ease('20.88s', 18))} stroke={C.green} strokeWidth={4} strokeDasharray="12 9" /> : null}
        {S.on('24.96s') ? <circle cx={sx(40)} cy={PY(pp, 0.5)} r={12 * S.sp('24.96s')} fill={C.green} /> : null}
      </Svg>
      <Lbl at="1.28s" d={10} x={1080} y={300} s={30} c={C.text}>equal priors, equal variances (σ = 9k)</Lbl>
      <Illus x={1080} y={350} t="for example" at="1.28s" d={16} />
      {/* the two score rows: shared terms in their own layer (saturation), class terms above */}
      {S.on('1.28s') && drop < 1 ? (
        <Fx x={0} y={560} w={1500} h={240} effects={effOn ? [saturation({amount: Math.max(0, 1 - sat)})] : []} style={{opacity: S.lin('1.28s', 12, 16) * (1 - drop), transform: `translateY(${drop * 90}px)`}}>
          <div style={{position: 'absolute', left: 0, top: -560}}>{shared(0)}{shared(1)}</div>
        </Fx>
      ) : null}
      {[0, 1].map(i => {
        const y = lerp(rowY[i], 540 + i * 90, close);
        const mvx = 920 * close;
        const o = S.lin('1.28s', 12, 16);
        return <React.Fragment key={i}>
          <Eq x={cols.g + mvx} y={y} s={36} c={CAR[i]} o={o}>{mx(`g_${i + 1}(x) =`)}</Eq>
          <Eq x={lerp(cols.minus, cols.c, close) + mvx} y={y} s={36} c={CAR[i]} o={o}>{'−'}</Eq>
          <Eq x={lerp(cols.sq, cols.c + 36, close) + mvx} y={y} s={36} c={CAR[i]} o={o}>{mx(`(x − m_${i + 1})^2`)}</Eq>
        </React.Fragment>;
      })}
      <Lbl at="9.16s" d={6} x={160} y={540} s={24} c={C.dim} out="s1">the same for every class: they drop out</Lbl>
      <Lbl at="16.96s" d={20} x={1080} y={430} s={32} c={C.blue} w={700}>nearest mean wins: class 1</Lbl>
      <Lbl at="20.88s" d={10} x={sx(40) + 16} y={base - 250} s={26} c={C.green} w={700}>{mx('x* = (m_1 + m_2)/2 = 40k')}</Lbl>
      <Lbl at="24.96s" d={6} x={1080} y={870} s={28} c={C.green}>the posteriors cross at the threshold</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F07 Pause: where do you switch?
export const F07: React.FC = () => {
  const S = useS();
  const X0 = 170, W = 1080, sx = tapeX(X0, W, 0, 80), base = 700;
  // the answer starts at s1, but never before the countdown ring has finished
  const g0 = S.gaps[0];
  const A1 = Math.max(S.at('s1'), g0 ? Math.round((g0.at + 0.2) * 30) + Math.round(g0.d * 30) + 1 : 0);
  const pin1 = S.ease(A1, 14);
  const moved = S.ease('23.14s', 30);
  const pinX = lerp(sx(40), sx(D.pause1.xs), moved);
  // pin: hovering (lift 140) before s1; drops in; pulled out and pushed back in on "slides"
  const pull = S.on('23.14s') ? Math.sin(moved * Math.PI) * 90 : 0;
  const lift = S.on(A1) ? (1 - pin1) * 140 + pull : 140 * S.ease('8.16s', 16);
  const bells = S.ease('17.02s', 24);
  const P1 = 0.75, P2 = 0.25, PK = 300;
  return (
    <>
      <H color={C.violet}>Pause: where do you switch?</H>
      <div style={{position: 'absolute', left: 100, top: 230, width: 1380, opacity: S.lin(0, 12), padding: '18px 28px', boxSizing: 'border-box', borderRadius: 16, border: `2px solid ${rgba(C.slate, 0.6)}`, background: rgba(C.panel2, 0.9), fontFamily: FONT, fontSize: 32, color: C.text, lineHeight: 1.3}}>
        Two classes: mean incomes 30k and 50k, equal variances, equal priors. <b style={{color: C.green}}>Where is the threshold?</b>
      </div>
      <Svg>
        <Tape x={X0} y={base} w={W} v0={0} v1={80} step={10} minor={5} />
        {bells > 0 ? <>
          <path d={bellD(sx, base, 30, 10, PK * bells, 0, 80, 140, true)} fill={rgba(C.blue, 0.22)} stroke={C.teal} strokeWidth={3} />
          <path d={bellD(sx, base, 50, 10, PK * (P2 / P1) * bells, 0, 80, 140, true)} fill={rgba(C.gold, 0.22)} stroke={C.teal} strokeWidth={3} />
        </> : null}
        {S.on('2.32s') ? <circle cx={sx(30)} cy={base - 12} r={12 * S.sp('2.32s')} fill={C.blue} /> : null}
        {S.on('3.6s') ? <circle cx={sx(50)} cy={base - 12} r={12 * S.sp('3.6s')} fill={C.gold} /> : null}
        {S.on('23.14s') ? <line x1={sx(40)} y1={base - 4} x2={sx(40)} y2={base + 44} stroke={CHALK} strokeWidth={4} strokeDasharray="7 6" opacity={S.lin('23.14s', 10, 14)} /> : null}
        {S.on('8.16s') ? <Pin x={pinX} y={base + 14} head={S.on(A1) ? C.green : C.slate} lift={lift} o={S.lin('8.16s', 10)} /> : null}
        {/* halfway: two equal brackets */}
        {S.on('14.3s') ? <g opacity={S.lin('14.3s', 10) * (1 - S.lin('23.14s', 10))}>
          <BraceH x1={sx(30)} x2={sx(40) - 4} y={base + 52} c={CHALK} p={S.ease('14.3s', 14)} />
          <BraceH x1={sx(40) + 4} x2={sx(50)} y={base + 52} c={CHALK} p={S.ease('14.3s', 14)} />
          <text x={sx(35)} y={base + 120} textAnchor="middle" fill={CHALK} fontFamily={MONO} fontSize={26}>10k</text>
          <text x={sx(45)} y={base + 120} textAnchor="middle" fill={CHALK} fontFamily={MONO} fontSize={26}>10k</text>
        </g> : null}
        <Arrow x1={sx(40)} y1={base + 70} x2={sx(50) + 20} y2={base + 70} at="23.14s" d={20} color={C.gold} w={4} />
        {S.on('32.58s') ? <g opacity={S.lin('32.58s', 10)}>
          <line x1={sx(40)} y1={base + 140} x2={sx(D.pause1.xs)} y2={base + 140} stroke={C.green} strokeWidth={4} />
          <line x1={sx(40)} y1={base + 128} x2={sx(40)} y2={base + 152} stroke={C.green} strokeWidth={4} />
          <line x1={sx(D.pause1.xs)} y1={base + 128} x2={sx(D.pause1.xs)} y2={base + 152} stroke={C.green} strokeWidth={4} />
        </g> : null}
      </Svg>
      {S.on('8.16s') && !S.on(A1) ? <Txt x={sx(40) + 34} y={base - 260} s={56} w={800} c={C.slate} o={S.lin('8.16s', 10)}>?</Txt> : null}
      <Lbl at="23.14s" d={26} x={sx(50) + 40} y={base + 52} s={26} c={C.gold} w={700}>toward the rarer class</Lbl>
      <Lbl at="17.02s" d={10} x={sx(30) - 50} y={base - PK - 10} s={26} c={C.blue} w={700} right>class 1: three times as common</Lbl>
      <Lbl at="17.02s" d={16} x={sx(56)} y={base - 140} s={26} c={C.gold} w={700}>class 2 · σ = 10k</Lbl>
      <Lbl at={A1} d={10} x={sx(40) + 30} y={base - 220} s={30} c={C.green} w={800} out="23.14s">40k</Lbl>
      {S.on('36.02s') ? <Txt x={pinX + 22} y={base - 230} s={32} w={800} c={C.green} o={S.lin('36.02s', 10)}>≈ {D.pause1.xs.toFixed(1)}k</Txt> : null}
      <Eq x={1300} y={480} s={34} o={S.lin('26.26s', 12)}>{mx('x* = ')}<Fr n={mx('m_1 + m_2')} d="2" />{' + '}<Fr n={mx('σ^2 ln(P_1/P_2)')} d={mx('m_2 − m_1')} /></Eq>
      <Lbl at="32.58s" d={4} x={sx(40)} y={base + 162} s={28} c={C.green} mono>100 · ln 3 / 20 ≈ {D.pause1.shift.toFixed(1)}k</Lbl>
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- F08 Different spreads: two thresholds
export const F08: React.FC = () => {
  const S = useS();
  const X0 = 170, W = 1500, sx = tapeX(X0, W, -8, 9), base = 840;
  const [ra, rb] = D.twoT.roots as number[];
  const pp: Pl = {x: X0, y: 300, w: W, h: 480, x0: -8, x1: 9, y0: -4, y1: 1.6};
  const par = S.ease('4.96s', 30) * (1 - S.lin('s1', 14));
  const narrow = S.ease('10s', 22), wide = S.ease('11.36s', 22);
  const PKs = 1050;   // px per unit density
  const paint = S.ease('12.4s', 60), band = S.ease('21.28s', 24);
  return (
    <>
      <H color={C.violet}>Different spreads: two thresholds</H>
      <Svg>
        <clipPath id="f08c"><rect x={pp.x - 10} y={pp.y - 10} width={pp.w + 20} height={pp.h + 20} /></clipPath>
        {par > 0 ? <g opacity={par}>
          <line x1={X0} y1={PY(pp, 0)} x2={X0 + W} y2={PY(pp, 0)} stroke={C.dim} strokeWidth={2} strokeDasharray="6 6" />
          <g clipPath="url(#f08c)"><Draw d={pathF(pp, v => -(v * v) / 2 + ((v - 1) ** 2) / 18 + Math.log(3), -8, 9, 200)} p={S.ease('4.96s', 30)} c={C.red} w={5} /></g>
          {S.on('7.16s') ? [ra, rb].map((r, i) => <g key={i} opacity={S.lin('7.16s', 8, i * 6)}><line x1={sx(r)} y1={PY(pp, 0) - 16} x2={sx(r)} y2={PY(pp, 0) + 16} stroke={C.green} strokeWidth={5} /></g>) : null}
        </g> : null}
        <Tape x={X0} y={base} w={W} v0={-8} v1={9} step={2} minor={1} unit="" lbl={v => (v < 0 ? '−' + Math.abs(v) : String(v))} />
        {/* paint on the tape: gold from the flanks inward, then the blue band */}
        {paint > 0 ? <>
          <rect x={X0} y={base + 2} width={(sx(ra) - X0) * paint} height={14} fill={rgba(C.gold, 0.85)} />
          <rect x={X0 + W - (X0 + W - sx(rb)) * paint} y={base + 2} width={(X0 + W - sx(rb)) * paint} height={14} fill={rgba(C.gold, 0.85)} />
        </> : null}
        {band > 0 ? <rect x={sx(ra)} y={base + 2} width={(sx(rb) - sx(ra)) * band} height={14} fill={rgba(C.blue, 0.9)} /> : null}
        {wide > 0 ? <path d={bellD(sx, base, 1, 3, PKs * npdf(1, 1, 3) * wide, -8, 9, 200, true)} fill={rgba(C.gold, 0.22)} stroke={C.gold} strokeWidth={3} /> : null}
        {narrow > 0 ? <path d={bellD(sx, base, 0, 1, PKs * npdf(0, 0, 1) * narrow, -8, 9, 200, true)} fill={rgba(C.blue, 0.25)} stroke={C.blue} strokeWidth={3} /> : null}
        {S.on('24.88s') ? <line x1={sx(ra)} y1={base - 10} x2={sx(ra)} y2={base + 62} stroke={C.green} strokeWidth={3} opacity={S.lin('24.88s', 8)} /> : null}
        {S.on('26.8s') ? <line x1={sx(rb)} y1={base - 10} x2={sx(rb)} y2={base + 62} stroke={C.green} strokeWidth={3} opacity={S.lin('26.8s', 8)} /> : null}
      </Svg>
      <Lbl at="4.96s" d={10} x={1080} y={300} s={32} c={C.red} mono out="s1">{mx('g_1(x) − g_2(x)')}</Lbl>
      <Lbl at="4.96s" d={18} x={1080} y={350} s={26} c={C.dim} out="s1">quadratic in x</Lbl>
      <Lbl at="7.16s" d={6} x={X0 + 10} y={PY(pp, 0) + 22} s={26} c={C.green} out="s1">two zero crossings: two thresholds</Lbl>
      <Lbl at="10s" d={8} x={sx(0) - 340} y={base - 440} s={28} c={C.blue} w={700}>{'narrow: N(0, 1)'}</Lbl>
      <Lbl at="11.36s" d={8} x={sx(4.3)} y={base - 190} s={28} c={C.gold} w={700}>{mx('wide: N(1, 3^2)')}</Lbl>
      <Lbl at="12.4s" d={30} x={X0} y={base - 70} s={26} c={C.gold}>wide class wins the flanks</Lbl>
      <Lbl at="21.28s" d={8} x={sx(0.1)} y={base + 112} s={26} c={C.blue} center width={600}>narrow class owns the middle</Lbl>
      <Lbl at="24.88s" x={sx(ra) - 75} y={base + 66} s={30} c={C.green} mono w={700}>≈ {fmt(ra)}</Lbl>
      <Lbl at="26.8s" x={sx(rb) - 40} y={base + 66} s={30} c={C.green} mono w={700}>≈ {fmt(rb)}</Lbl>
      <Lbl at="10s" d={20} x={1460} y={300} s={24} c={C.dim}>equal priors</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F09 Check the shape first
export const F09: React.FC = () => {
  const S = useS();
  const E = D.hist.edges as number[], one = D.hist.one as number[], two = D.hist.two as number[];
  const pa: Pl = {x: 140, y: 280, w: 720, h: 320, x0: -4.5, x1: 4.5, y0: 0, y1: 0.36};
  const pb: Pl = {...pa, x: 1000};
  const hist = (p: Pl, v: number[], k: string, c: string) => v.map((h, i) => {
    const q = S.ease(k, 16, i);
    return <rect key={i} x={PX(p, E[i]) + 2} y={PY(p, h * q)} width={PX(p, E[i + 1]) - PX(p, E[i]) - 4} height={p.y + p.h - PY(p, h * q)} fill={rgba(c, 0.55)} stroke={c} strokeWidth={1.5} />;
  });
  const sd = D.hist.twoS as number;
  const drape = S.sp('17.08s', 0, {damping: 11, stiffness: 70});
  const dropY = (1 - drape) * -260;
  const valley = S.lin('20s', 16);
  const cards = S.ease('s1', 20);
  const fadeB = 1 - S.lin('31.68s', 16);
  const mini = (x: number, y: number, o = 1) => <g opacity={o}>
    <path d={pathF({x, y, w: 260, h: 80, x0: -4, x1: 4, y0: 0, y1: 0.42}, v => npdf(v, -1.4, 0.8), -4, 4, 60)} fill="none" stroke={C.blue} strokeWidth={3} />
    <path d={pathF({x, y, w: 260, h: 80, x0: -4, x1: 4, y0: 0, y1: 0.42}, v => npdf(v, 1.4, 0.9), -4, 4, 60)} fill="none" stroke={C.gold} strokeWidth={3} />
  </g>;
  return (
    <>
      <H color={C.violet}>Check the shape first</H>
      <Svg>
        <line x1={pa.x} y1={pa.y + pa.h} x2={pa.x + pa.w} y2={pa.y + pa.h} stroke={C.dim} strokeWidth={3} opacity={S.lin('11.64s', 8)} />
        {S.on('11.64s') ? hist(pa, one, '11.64s', C.teal) : null}
        {S.on('14.48s') ? <line x1={PX(pa, 0)} y1={pa.y - 10} x2={PX(pa, 0)} y2={lerp(pa.y - 10, pa.y + pa.h, S.ease('14.48s', 14))} stroke={CHALK} strokeWidth={3} strokeDasharray="10 8" /> : null}
        <line x1={pb.x} y1={pb.y + pb.h} x2={pb.x + pb.w} y2={pb.y + pb.h} stroke={C.dim} strokeWidth={3} opacity={S.lin('16.32s', 8)} />
        {S.on('16.32s') ? hist(pb, two, '16.32s', C.teal) : null}
        {valley > 0 ? <path d={pathF(pb, v => npdf(v, 0, sd), -1.15, 1.15, 40) + `L${PX(pb, 1.15)},${PY(pb, 0)} L${PX(pb, -1.15)},${PY(pb, 0)} Z`} fill={rgba(C.red, 0.35 * valley)} /> : null}
        {S.on('17.08s') ? <g transform={`translate(0 ${dropY})`} opacity={S.lin('17.08s', 6)}>
          <path d={pathF(pb, v => npdf(v, 0, sd), -4.5, 4.5, 160)} fill="none" stroke={C.red} strokeWidth={5} />
        </g> : null}
      </Svg>
      <Lbl at="11.64s" d={8} x={pa.x} y={pa.y + pa.h + 14} s={26} c={C.dim}>one class: one hump, roughly symmetric</Lbl>
      <Lbl at="16.32s" d={8} x={pb.x} y={pb.y + pb.h + 14} s={26} c={C.dim}>another class: two humps</Lbl>
      <Illus x={pa.x + pa.w - 150} y={pa.y - 40} t="for example" at="11.64s" d={10} />
      <Illus x={pb.x + pb.w - 150} y={pb.y - 40} t="for example" at="16.32s" d={10} />
      <Lbl at="17.08s" d={14} x={pb.x} y={pb.y + pb.h + 52} s={24} c={C.red} mono>one bell: mean 0, s ≈ {sd.toFixed(2)}</Lbl>
      <Lbl at="20s" d={6} x={PX(pb, -1.7)} y={pb.y - 50} s={26} c={C.red} w={700}>mass where there is no data</Lbl>
      {cards > 0 ? <>
        <div style={{position: 'absolute', left: 140, top: 700 + (1 - cards) * 80, width: 720, height: 280, opacity: cards, borderRadius: 18, border: `2px solid ${rgba(C.teal, 0.6)}`, background: rgba(C.panel2, 0.9)}}>
          <div style={{position: 'absolute', left: 28, top: 20, fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.teal, opacity: S.lin('22.16s', 10)}}>likelihood-based</div>
          <div style={{position: 'absolute', left: 28, top: 214, fontFamily: FONT, fontSize: 28, color: C.text, opacity: S.lin('22.16s', 10, 8)}}>density per class → Bayes' rule</div>
        </div>
        <div style={{position: 'absolute', left: 1000, top: 700 + (1 - cards) * 80, width: 720, height: 280, opacity: cards * S.lin('28.12s', 10), borderRadius: 18, border: `2px solid ${rgba(C.slate, 0.6)}`, background: rgba(C.panel2, 0.9)}}>
          <div style={{position: 'absolute', left: 28, top: 20, fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.slate}}>discriminant-based</div>
          <div style={{position: 'absolute', left: 28, top: 214, fontFamily: FONT, fontSize: 28, color: C.text, opacity: S.lin('31.68s', 10)}}>the boundary, directly</div>
        </div>
        <Svg>
          {S.on('22.16s') ? mini(360, 790, S.lin('22.16s', 10)) : null}
          {S.on('28.12s') ? mini(1220, 790, S.lin('28.12s', 10) * fadeB) : null}
          {S.on('28.12s') ? <line x1={1350} y1={780} x2={1350} y2={890} stroke={C.green} strokeWidth={5} opacity={S.lin('28.12s', 10)} /> : null}
        </Svg>
      </> : null}
    </>
  );
};
