// Chapters 7 and 8: The whole recipe; Training at scale (S0701, S0702, S0801, S0802, S0803).
import React from 'react';
import {rainFall} from '@remotion/effects/rain-fall';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, interpolate, CL} from '../kit';
import {Fx, Lab, Src, Grass, Pts, Dot, SvRing, Strip, Pen, Hedge, Fence, px, lerp, clamp01, norm} from '../motifs';
import type {Map} from '../motifs';
import {G, MATH} from '../palette';
import {V, FIELD, FIELD_Y, fmtInt, SCALE} from '../values';
import type {Pt} from '../values';

const W = V.field.w, B = V.field.b;

// ================================================================ S0701 Four steps
const M7: Map = {x: 1040, y: 220, s: 540};
const SL = {x: 980, y: 880, w: 840, lo: -20, hi: 12};
const sx = (v: number) => SL.x + ((v - SL.lo) / (SL.hi - SL.lo)) * SL.w;
export const S0701: React.FC = () => {
  const S = useS();
  const steps = [
    {t: <>choose <i style={{fontFamily: MATH}}>C</i>, a kernel and its settings (σ)</>, at: 's1'},
    {t: <>solve the weights problem</>, at: 's2'},
    {t: <>recover the offset <i style={{fontFamily: MATH}}>b</i> from the support vectors</>, at: 's3'},
    {t: <>classify: add up the support vectors' votes</>, at: 's4'},
  ];
  const parts = V.vote.parts;
  const hopAt = [S.at('s4', 133), S.at('s4', 174), S.at('s4', 218), S.at('hops', 4)]; // "each one pushes", "toward", "in proportion" (real audio)
  const vals = [0, parts[0], parts[0] + parts[1], parts[0] + parts[1] + parts[2], V.vote.total];
  let k = 0;
  while (k < 4 && S.f >= hopAt[k]) k++;
  const hp = k > 0 ? clamp01((S.f - hopAt[k - 1]) / 18) : 0;
  const cur = k > 0 ? lerp(vals[k - 1], vals[k], hp) : 0;
  const arc = k > 0 ? Math.sin(hp * Math.PI) * 50 : 0;
  const landed = S.on('land');
  const fieldO = S.lin('s4', 14);
  const [nx, ny] = px(M7, V.vote.x);
  const hopC = [G.squareEdge, G.circle, G.circle, C.gold];
  const hopL = ['−17.97', '+9.70', '+6.66', '+2.24 (−b)'];
  return (
    <>
      <H at={0}>Four steps</H>
      {steps.map((s, i) => (
        <In key={i} at={s.at} x={100} y={250 + i * 92} w={840}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <div style={{width: 44, height: 44, borderRadius: 22, background: S.on(s.at, 30) ? C.green : C.line, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.bg}}>{S.on(s.at, 30) ? '✓' : i + 1}</div>
            <T s={32} w={600}>{s.t}</T>
          </div>
        </In>
      ))}
      <In at="s4" d={20} x={100} y={640} w={860}>
        <div style={{fontFamily: MATH, fontSize: 44, color: C.text}}>f(<i>x</i>) = sign( Σ <i>y</i><sub>i</sub> α<sub>i</sub> <i>K</i>(<i>x</i>, <i>x</i><sub>i</sub>) − <i>b</i> )</div>
        <T s={26} w={500} c={C.dim} style={{marginTop: 10}}><i style={{fontFamily: MATH}}>y</i><sub>i</sub>: label · α<sub>i</sub>: weight · <i style={{fontFamily: MATH}}>K</i>: similarity</T>
      </In>
      {fieldO > 0 ? <Svg style={{opacity: fieldO}}>
        <Grass m={M7} id="f7clip" />
        <Strip m={M7} w={W} b={B} id="mow7" />
        <Pts m={M7} P={FIELD} Y={FIELD_Y} r={11} />
        {V.vote.sv.map((i, j) => {
          const fl = S.f >= hopAt[j] && S.f < hopAt[j] + 20 ? 1 : 0;
          const [x, y] = px(M7, FIELD[i]);
          return <g key={i}><SvRing m={M7} p={FIELD[i]} r={21} />{fl ? <circle cx={x} cy={y} r={30} fill={rgba(C.gold, 0.45)} /> : null}</g>;
        })}
        <circle cx={nx} cy={ny} r={13} fill={landed ? G.circle : '#9aa29c'} stroke={landed ? G.circleEdge : '#e0e0e0'} strokeWidth={3} />
        <text x={nx + 18} y={ny + 38} textAnchor="start" fill={C.text} fontFamily={MONO} fontSize={22} stroke={C.bg} strokeWidth={4} paintOrder="stroke">(4.4, 6.0)</text>
        {/* the score line */}
        <defs><linearGradient id="sl" x1="0" x2="1"><stop offset="0" stopColor="#2a2a2a" /><stop offset={(0 - SL.lo) / (SL.hi - SL.lo)} stopColor="#777" /><stop offset="1" stopColor={G.circle} /></linearGradient></defs>
        <rect x={SL.x} y={SL.y - 6} width={SL.w} height={12} rx={6} fill="url(#sl)" />
        {[-20, -10, 0, 10].map(t => <g key={t}><line x1={sx(t)} y1={SL.y - 14} x2={sx(t)} y2={SL.y + 14} stroke={t === 0 ? C.text : C.dim} strokeWidth={t === 0 ? 4 : 2} /><text x={sx(t)} y={SL.y + 42} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>{t}</text></g>)}
        {vals.slice(1, k + 1).map((v, j) => {
          const a = sx(vals[j]), b = sx(j === k - 1 ? cur : v);
          const mid = (a + b) / 2, hgt = 40 + j * 18;
          return <g key={j}>
            <path d={`M${a},${SL.y - 10} Q${mid},${SL.y - 10 - hgt * 2} ${b},${SL.y - 10}`} fill="none" stroke={hopC[j]} strokeWidth={3} strokeDasharray="6 5" />
            <text x={mid} y={SL.y - 18 - hgt} textAnchor="middle" fill={hopC[j]} fontFamily={MONO} fontWeight={700} fontSize={22} stroke={C.bg} strokeWidth={4} paintOrder="stroke">{hopL[j]}</text>
          </g>;
        })}
        <circle cx={sx(cur)} cy={SL.y - 10 - arc} r={11} fill={C.gold} stroke={C.bg} strokeWidth={3} />
        {landed ? <text x={sx(V.vote.total)} y={SL.y + 76} textAnchor="middle" fill={G.circle} fontFamily={MONO} fontWeight={700} fontSize={30}>+{V.vote.total.toFixed(2)}: a circle</text> : null}
      </Svg> : null}
    </>
  );
};

// ================================================================ S0702 Choosing the settings
export const S0702: React.FC = () => {
  const S = useS();
  const a = S.at('cv', 30), z = S.at('one', -6);
  const rot = S.on('rot') ? Math.min(4, Math.floor(interpolate(S.f, [S.at('rot'), z], [0, 5], CL))) : 0;
  const closed = S.on('cv', 30) && !S.on('one') ? rot : -1;
  const fold = S.ease('one', 24);
  const PW = FM7.s / 5;
  void a;
  return (
    <>
      <H at={0}>Choosing the settings</H>
      <Svg>
        <Grass m={FM7} id="f72clip" />
        <g clipPath="url(#f72clip)">
          {Array.from({length: 5}, (_, i) => {
            const x = FM7.x + i * PW;
            const isClosed = i === closed;
            const mown = (closed >= 0 && !isClosed) || fold > 0;
            return <g key={i}>
              {mown ? <rect x={x} y={FM7.y} width={PW} height={FM7.s} fill="url(#mowpat)" opacity={fold > 0 ? 1 : 0.9} /> : null}
              {isClosed ? <rect x={x} y={FM7.y} width={PW} height={FM7.s} fill={rgba('#4a4f4c', 0.75)} /> : null}
            </g>;
          })}
          <defs><pattern id="mowpat" width={30} height={30} patternUnits="userSpaceOnUse" patternTransform="rotate(90)"><rect width={30} height={15} fill={G.mownStripe} /><rect y={15} width={30} height={15} fill={G.mown} /></pattern></defs>
        </g>
        <Pts m={FM7} P={FIELD} Y={FIELD_Y} o={i => { const p = Math.min(4, Math.floor(FIELD[i][0] / 2)); return p === closed ? 0.45 : 1; }} />
        {Array.from({length: 4}, (_, i) => {
          const x = FM7.x + (i + 1) * PW;
          const h = FM7.s * (1 - fold);
          return <g key={i} opacity={1 - fold}>
            <line x1={x} y1={FM7.y + FM7.s - h} x2={x} y2={FM7.y + FM7.s} stroke={G.woodDark} strokeWidth={12} />
            <line x1={x} y1={FM7.y + FM7.s - h} x2={x} y2={FM7.y + FM7.s} stroke={G.wood} strokeWidth={7} strokeDasharray="20 6" />
          </g>;
        })}
        {closed >= 0 ? (() => {
          const x = FM7.x + closed * PW;
          return <g>
            <rect x={x + 6} y={FM7.y + FM7.s - 60} width={PW - 12} height={46} rx={4} fill="none" stroke={C.amber} strokeWidth={5} />
            {[1, 2, 3].map(k => <line key={k} x1={x + 6 + k * (PW - 12) / 4} y1={FM7.y + FM7.s - 60} x2={x + 6 + k * (PW - 12) / 4} y2={FM7.y + FM7.s - 14} stroke={C.amber} strokeWidth={4} />)}
            <text x={x + PW / 2} y={FM7.y + 46} textAnchor="middle" fill={C.amber} fontFamily={FONT} fontWeight={800} fontSize={24}>held back</text>
          </g>;
        })() : null}
      </Svg>
      {closed >= 0 ? <Lab x={FM7.x} y={FM7.y + FM7.s + 16} s={30} c={C.text} mono>run {closed + 1} of 5</Lab> : null}
      <In at="cv" x={900} y={260} w={920}>
        <T s={40} w={800} c={C.gold}>cross-validation</T>
        <T s={30} w={500} c={C.dim} style={{marginTop: 6}}>hold back a part, train on the rest, test on the part, rotate</T>
      </In>
      <In at="rot" d={20} x={900} y={420} w={920}><T s={32} w={600}>it works, but it's slow: five trainings</T></In>
      <In at="one" x={900} y={540} w={920}>
        <T s={40} w={800} c={C.gold}>estimate from one run</T>
        <T s={30} w={500} c={C.dim} style={{marginTop: 6}}>a bound on the <span style={{color: C.text}}>leave-one-out</span> error, from one solution's weights</T>
      </In>
      <Src at="one" d={20}>Joachims, ICML 2000</Src>
    </>
  );
};
const FM7: Map = {x: 100, y: 230, s: 640};

// ================================================================ S0801 The memory wall
const BX = {x: 1100, y: 330, s: 420};
const hash = (k: number) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const S0801: React.FC = () => {
  const S = useS();
  const prog = S.on('mem') ? interpolate(S.f, [S.at('mem', 10), S.at('burst')], [0, 4], CL) : 0;
  const k = Math.floor(prog + 1e-6);
  const n = 1000 * Math.pow(2, k);
  const side = BX.s * (n / 8000);
  const sideA = BX.s * (1000 * Math.pow(2, prog) / 8000);
  const burst = S.on('burst');
  const flash = burst ? Math.abs(Math.sin(S.lin('burst', 30) * Math.PI * 2)) : 0;
  const rainT = S.on('mem') ? (S.f - S.at('mem')) / 30 : 0;
  const FW = 700, FH = 560;
  const dots = Math.round(Math.min(n, 16000) / 60);
  return (
    <>
      <H at={0}>The memory wall</H>
      <In at="solvers" x={100} y={232} w={1700}>
        <T s={30} w={600}>general-purpose solvers: <span style={{color: C.gold}}>{SCALE.qp}</span> of points · linear-programming solvers: <span style={{color: C.gold}}>{SCALE.lp}</span></T>
      </In>
      <div style={{position: 'absolute', left: 100, top: 320}}>
        <Fx w={FW} h={FH} effects={S.on('mem') ? [rainFall({time: Math.min(10, rainT), drops: Math.round(400 + 2600 * clamp01(prog / 4)), size: 1.4, speed: 2400, seed: 3, opacity: 0.7, color: '#d9e6ff'} as any)] : []}>
          <div style={{position: 'absolute', inset: 0, background: G.grassDark, borderRadius: 20}} />
          <svg width={FW} height={FH} style={{position: 'absolute', left: 0, top: 0}}>
            {Array.from({length: dots}, (_, i) => <rect key={i} x={20 + hash(i) * (FW - 40)} y={20 + hash(i + 9999) * (FH - 40)} width={7} height={7} fill={i % 2 ? G.circle : '#e9e6dc'} />)}
          </svg>
        </Fx>
      </div>
      <Lab x={100} y={890} s={30} c={C.text} mono o={S.lin('mem', 10)}>{fmtInt(n)} points</Lab>
      {S.on('mem') ? <>
        <div style={{position: 'absolute', left: BX.x, top: BX.y, width: Math.min(sideA, 2000), height: Math.min(sideA, 2000), background: rgba(C.teal, 0.3), border: `3px solid ${C.teal}`, backgroundImage: `linear-gradient(${rgba(C.teal, 0.3)} 1px, transparent 1px), linear-gradient(90deg, ${rgba(C.teal, 0.3)} 1px, transparent 1px)`, backgroundSize: '12px 12px'}} />
        <div style={{position: 'absolute', left: BX.x, top: BX.y, width: BX.s, height: BX.s, border: `5px solid ${flash > 0.3 ? C.red : C.slate}`, borderRadius: 6}} />
        <Lab x={BX.x} y={BX.y - 50} s={30} c={C.slate}>memory</Lab>
        <Lab x={BX.x + BX.s + 30} y={BX.y + 40} s={28} c={C.teal} mono o={burst ? 0 : 1} style={{background: rgba(C.bg, 0.85), padding: '4px 10px', borderRadius: 8}}>{fmtInt(n)}² = {fmtInt(n * n)}</Lab>
      </> : null}
      <In at="burst" x={1100} y={800} w={800}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 40, color: C.red, background: rgba(C.bg, 0.88), padding: '6px 14px', borderRadius: 10, display: 'inline-block'}}>16,000 × 16,000 = {fmtInt(SCALE.points * SCALE.points)}</div>
      </In>
      {void side}
    </>
  );
};

// ================================================================ S0802 A few at a time
const Bale: React.FC<{x: number; y: number; w: number; h: number; v: string; hl?: boolean}> = ({x, y, w, h, v, hl}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={10} fill={G.hay} stroke={hl ? C.gold : G.hayDark} strokeWidth={hl ? 5 : 3} />
    {Array.from({length: Math.max(2, Math.floor(h / 16))}, (_, k) => <line key={k} x1={x + 8} y1={y + 10 + k * 16} x2={x + w - 8} y2={y + 10 + k * 16} stroke={rgba(G.hayDark, 0.45)} strokeWidth={2} />)}
    <line x1={x + w * 0.3} y1={y} x2={x + w * 0.3} y2={y + h} stroke="#6b4a2a" strokeWidth={4} />
    <line x1={x + w * 0.7} y1={y} x2={x + w * 0.7} y2={y + h} stroke="#6b4a2a" strokeWidth={4} />
    <rect x={x + w / 2 - 54} y={y + h / 2 - 22} width={108} height={44} rx={8} fill={rgba(C.bg, 0.85)} />
    <text x={x + w / 2} y={y + h / 2 + 11} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={28}>{v}</text>
  </g>
);
export const S0802: React.FC = () => {
  const S = useS();
  const K = 900, base = 900, BW = 220;
  const a = V.field.alpha as Record<string, number>;
  const s1 = S.on('one') && !S.on('two') ? Math.sin(Math.PI * S.lin('one', 50)) * 0.08 : 0;
  const s2 = S.on('two') ? Math.sin(Math.PI * S.lin('two', 70)) * 0.08 : 0;
  const c1 = a['6'] + s1 + s2, c2 = a['8'], sq = a['13'] + s2;
  const xs = 420, xq = 760;
  const topC = base - (c1 + c2) * K, topQ = base - sq * K;
  const show = S.ease('bal', 20);
  const methods = [
    {t: 'one at a time', sub: 'Kernel Adatron'},
    {t: 'working sets', sub: 'chunking, decomposition: SVMTorch, SVMLight'},
    {t: 'two at a time', sub: 'Sequential Minimal Optimization'},
  ];
  return (
    <>
      <H at={0}>A few at a time</H>
      {methods.map((m, i) => (
        <In key={i} at="pieces" d={i * 60 + 30} x={100 + i * 580} y={250} w={560}>
          <div style={{borderTop: `5px solid ${i === 2 && S.on('two') ? C.gold : C.line}`, paddingTop: 10}}>
            <T s={34} w={800} c={i === 2 && S.on('two') ? C.gold : C.text}>{m.t}</T>
            <T s={24} w={500} c={C.dim} style={{marginTop: 4}}>{m.sub}</T>
          </div>
        </In>
      ))}
      {show > 0 ? <Svg style={{opacity: show}}>
        <line x1={xs - 30} y1={base} x2={xq + BW + 30} y2={base} stroke={C.line} strokeWidth={4} />
        <Bale x={xs} y={base - c2 * K} w={BW} h={c2 * K} v={c2.toFixed(3)} />
        <Bale x={xs} y={topC} w={BW} h={c1 * K} v={c1.toFixed(3)} hl={s1 + s2 > 0.001} />
        <Bale x={xq} y={topQ} w={BW} h={sq * K} v={sq.toFixed(3)} hl={s2 > 0.001} />
        <line x1={xs + BW / 2} y1={topC} x2={xq + BW / 2} y2={topQ} stroke={Math.abs(topC - topQ) > 1 ? C.red : '#f4f1e8'} strokeWidth={4} />
        <circle cx={xs + BW / 2} cy={topC} r={7} fill={C.text} /><circle cx={xq + BW / 2} cy={topQ} r={7} fill={C.text} />
        <text x={xs + BW / 2} y={base + 44} textAnchor="middle" fill={G.circle} fontFamily={FONT} fontWeight={700} fontSize={28}>circles</text>
        <text x={xq + BW / 2} y={base + 44} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={28}>squares</text>
      </Svg> : null}
      <In at="bal" x={1100} y={440} w={720}>
        <T s={34} w={700}>balance:</T>
        <T s={34} w={700} mono c={C.gold} style={{marginTop: 6}}>0.170 + 0.163 = 0.333</T>
      </In>
      <In at="one" x={1100} y={600} w={720}><T s={32} w={600}>change one weight alone: the balance breaks</T></In>
      <In at="two" x={1100} y={700} w={720}><T s={32} w={600}>change two together: it holds, and a formula solves it</T></In>
      <Src at="pieces" d={40}>Friess, Cristianini &amp; Campbell, ICML 1998 · Platt 1999</Src>
    </>
  );
};

// ================================================================ S0803 Reshaping the problem
const TM: Map = {x: 1560, y: 226, s: 260};
export const S0803: React.FC = () => {
  const S = useS();
  const lines = S.lin('lines', 66, 10);
  const cnt = interpolate(S.f, [S.at('sixty'), S.at('sixty', 70)], [1, 60], CL);
  const dust = Math.round(interpolate(S.f, [S.at('sixty'), S.at('sixty', 70)], [40, 2200], CL));
  return (
    <>
      <H at={0}>Reshaping the problem</H>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('reshape', 14)}}>
        <Grass m={TM} id="tmclip" r={14} />
        <Hedge m={TM} P={V.field.hullO} r={1 / norm(W)} id="th1" />
        <Hedge m={TM} P={V.field.hullB} r={1 / norm(W)} id="th2" />
        <Pen m={TM} P={V.field.hullO} w={5} />
        <Pen m={TM} P={V.field.hullB} w={5} color={'#7c6a58'} />
        <Fence m={TM} n={W} c={B} w={4} />
        <Pts m={TM} P={FIELD} Y={FIELD_Y} r={6} />
      </svg>
      <Lab x={TM.x} y={TM.y + TM.s + 8} s={20} c={C.dim} o={S.lin('reshape', 14)} wt={600}>the closest points of the pens</Lab>
      {S.on('sixty') ? <svg width={840} height={350} style={{position: 'absolute', left: 980, top: 570, opacity: S.lin('sixty', 10)}}>
        <rect width={840} height={350} rx={18} fill={G.grassDark} />
        {Array.from({length: dust}, (_, i) => <rect key={i} x={10 + hash(i + 3) * 820} y={10 + hash(i + 7777) * 330} width={dust > 1000 ? 2.5 : 6} height={dust > 1000 ? 2.5 : 6} fill={i % 2 ? G.circle : '#e9e6dc'} opacity={0.85} />)}
      </svg> : null}
      <In at="lines" x={140} y={250} w={700}>
        <div style={{width: 640, height: 600, borderRadius: 12, background: '#f3eed9', boxShadow: '0 18px 40px rgba(0,0,0,0.5)', position: 'relative'}}>
          <div style={{position: 'absolute', left: 60, top: 0, bottom: 0, width: 3, background: rgba(C.red, 0.5)}} />
          {Array.from({length: 11}, (_, i) => {
            const p = clamp01(lines * 11 - i);
            const len = [0.7, 0.55, 0.82, 0.4, 0.66, 0.75, 0.5, 0.62, 0.35, 0.58, 0.3][i];
            return <div key={i} style={{position: 'absolute', left: 84, top: 40 + i * 48, width: 500 * len * p, height: 16, borderRadius: 8, background: '#8a8f96'}} />;
          })}
          <div style={{position: 'absolute', right: 16, bottom: 12, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: '#6c6a60', letterSpacing: 1.5, textTransform: 'uppercase'}}>illustration</div>
        </div>
      </In>
      <In at="lines" d={40} x={980} y={250} w={540}>
        <T s={32} w={700}>eleven lines of Matlab</T>
        <T s={26} w={500} c={C.dim} style={{marginTop: 6}}>millions of points in minutes, on a Pentium III</T>
      </In>
      {S.on('sixty') ? <div style={{position: 'absolute', left: 1010, top: 600, fontFamily: MONO, fontWeight: 700, fontSize: 64, color: C.gold, background: rgba(C.bg, 0.8), padding: '4px 18px', borderRadius: 12}}>{Math.round(cnt)} million</div> : null}
      <In at="sixty" d={60} x={1010} y={850} w={720}><T s={30} w={700} style={{background: rgba(C.bg, 0.8), padding: '4px 12px', borderRadius: 8, display: 'inline-block'}}>{SCALE.big / 1e6} million points, {SCALE.dims} dimensions</T></In>
      <Src at="reshape" d={20}>Keerthi et al. 1999 · Mangasarian &amp; Musicant 2000 · Ferris &amp; Munson 2000</Src>
    </>
  );
};
void Dot; void lerp; void SL;
