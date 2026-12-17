// Chapters 5 and 6: many classes, close.
import React from 'react';
import {colorKey} from '@remotion/effects/color-key';
import {C, FONT, MONO, In, T, H, Svg, Chip, Ring, rgba, useS} from '../kit';
import {
  Fx, Illus, Lbl, Txt, P, Swap, DOTF, KF, Dot, Frame, RoadG, roadOf, toS, runsD, lerp, clamp01, type V2,
  MC3, MC3_X, MC3_M, MC3_Q, MC3_OUT, MC3_SOFT, mcArg, runs, OVA, PW, PAIRS, ECOC, ECOC_OUT, ECOC_D, MC, MC_OVA, MC_PW, MC_PW_N, MC_ONE,
  XOR, xorG, GP, GP_BOX, GP_FIT,
} from './_shared';
import {LinPlane, LPL} from './a';

// ---------------------------------------------------------------- S0501 One against the rest (colorKey)
const MB = [-4.6, 4.6, -4, 4];
const MPL = {cx: 510, cy: 600, k: 76};
const mmap = toS(MPL);
const MA = mmap([MB[0], MB[3]]), MZ = mmap([MB[1], MB[2]]);
const MW = MZ[0] - MA[0], MH = MZ[1] - MA[1];
const REG = [0, 1, 2].map(k => runsD(runs((x: number[]) => (mcArg(x) === k ? 1 : -1), MB, 70, (v: number) => v > 0), mmap));
const lineOf = (k: number): [V2, V2] => {
  const {w, b} = MC3_M[k];
  // w.x + b = 0, drawn long and clipped to the plane
  const p0 = [-b * w[0], -b * w[1]], d = [-w[1], w[0]];
  return [mmap([p0[0] - 9 * d[0], p0[1] - 9 * d[1]]), mmap([p0[0] + 9 * d[0], p0[1] + 9 * d[1]])];
};
const GREY = '#7d859e';
export const S0501: React.FC = () => {
  const S = useS();
  const mid = Math.round((S.at('rest') + S.at('next')) / 2);
  const ph = S.on('max') ? 3 : S.on('next') ? 2 : S.f >= mid ? 1 : S.on('rest') ? 0 : -1;
  const keyed = ph >= 0 && ph < 3 ? [0, 1, 2].filter(k => k !== ph) : [];
  const fx = keyed.map(k => colorKey({keyColor: MC3.c[k], similarity: 0.12, smoothness: 0.05, spillSuppression: 0}));
  const on = (k: number) => (k === 0 ? S.on('rest', 16) : k === 1 ? S.f >= mid + 16 : S.on('next', 16));
  const soft = S.ease('soft', 30, 90);
  const q = mmap(MC3_Q);
  return (
    <>
      <H color={C.violet}>One against the rest</H>
      <Svg>
        <defs><clipPath id="mcbox"><rect x={MA[0]} y={MA[1]} width={MW} height={MH} rx={14} /></clipPath></defs>
        <Frame map={mmap} box={MB} axes={false} />
        <g opacity={S.lin('max', 16)}>{REG.map((d, k) => <path key={k} d={d} fill={rgba(MC3.c[k], 0.16)} />)}</g>
        {MC3_X.flat().map((p: V2, i: number) => { const s = mmap(p); return <circle key={i} cx={s[0]} cy={s[1]} r={13} fill={GREY} opacity={S.lin('rest', 8)} />; })}
      </Svg>
      {/* coloured dots on top; keyed colours drop out to the grey layer beneath (the video's only keying) */}
      <Fx x={MA[0]} y={MA[1]} w={MW} h={MH} effects={fx}>
        <svg width={MW} height={MH} style={{position: 'absolute', left: 0, top: 0}}>
          {MC3_X.map((pts: V2[], k: number) => pts.map((p, i) => { const s = mmap(p); return <circle key={`${k}${i}`} cx={s[0] - MA[0]} cy={s[1] - MA[1]} r={13} fill={MC3.c[k]} opacity={S.lin('three', 10, k * 6 + i)} />; }))}
        </svg>
      </Fx>
      <Svg>
        <g clipPath="url(#mcbox)">
          {[0, 1, 2].map(k => { if (!on(k)) return null; const [a, b] = lineOf(k); return <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={MC3.c[k]} strokeWidth={ph === k ? 7 : 4} strokeDasharray={ph === k ? undefined : '14 10'} opacity={ph === 3 ? 0.5 : ph === k ? 1 : 0.55} />; })}
        </g>
        {S.on('soft') ? <Dot p={q} c={C.text} r={12} sv /> : null}
      </Svg>
      <Illus x={MZ[0] - 190} y={MZ[1] + 10} />
      {[0, 1, 2].map(k => <Lbl key={k} at={k === 0 ? 'rest' : k === 1 ? mid : 'next'} d={10} x={1000} y={300 + k * 56} s={30} c={MC3.c[k]}>{`machine ${k + 1}: ${MC3.name[k]} (+1) against the rest (−1)`}</Lbl>)}
      <Lbl at="max" d={10} x={1000} y={480} s={30} c={C.gold}>test: compute all K, take the largest</Lbl>
      {/* outputs at the test point, then a softmax */}
      {S.on('soft', 30) ? <div style={{position: 'absolute', left: 1000, top: 580, color: C.text, opacity: S.lin('soft', 12, 30)}}>
        {[0, 1, 2].map(k => {
          const raw = MC3_OUT[k], pr = MC3_SOFT[k];
          const w = lerp(Math.abs(raw) * 130, pr * 460, soft), neg = raw < 0 && soft < 0.5;
          return <div key={k} style={{display: 'flex', alignItems: 'center', height: 64}}>
            <div style={{width: 120, fontFamily: MONO, fontSize: 26, color: MC3.c[k]}}>{soft < 0.5 ? `g${['₁', '₂', '₃'][k]}` : `P${['₁', '₂', '₃'][k]}`}</div>
            <div style={{position: 'relative', width: 480, height: 34}}>
              <div style={{position: 'absolute', left: 0, top: 0, width: w, height: 34, borderRadius: 8, background: neg ? rgba(MC3.c[k], 0.35) : MC3.c[k], border: neg ? `2px dashed ${MC3.c[k]}` : 'none', boxSizing: 'border-box'}} />
            </div>
            <div style={{width: 160, fontFamily: MONO, fontSize: 26, color: C.text}}>{soft < 0.5 ? raw.toFixed(2).replace('-', '−') : pr.toFixed(2)}</div>
          </div>;
        })}
      </div> : null}
      <Lbl at="soft" d={30} x={1000} y={540} s={24} c={C.dim} out={S.at('soft', 90)}>outputs at the white point (dashed: negative)</Lbl>
      <Lbl at="soft" d={100} x={1000} y={540} s={24} c={C.gold}>{`softmax: ${MC3_SOFT.map((v: number) => v.toFixed(2)).join(' + ')} = 1`}</Lbl>
      <Lbl at="soft" d={200} x={1000} y={800} s={24} c={C.dim}>train the softmax on different data from the machines</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0502 Pairs, codes, one big problem
const C4 = [C.teal, C.amber, C.violet, C.green];
const TBX = 260, TBY = 360, CW = 70, CH = 64;
const CodeT: React.FC<{M: number[][]; o: number; hl?: number; squeeze?: number}> = ({M, o, hl = -1, squeeze = 0}) => (
  <div style={{position: 'absolute', left: TBX, top: TBY, opacity: o, color: C.text}}>
    {M.map((row, i) => row.map((v, j) => (
      <div key={`${i}${j}`} style={{position: 'absolute', left: lerp(j * CW, 0, squeeze), top: i * CH, width: CW - 6, height: CH - 6, borderRadius: 8, boxSizing: 'border-box',
        background: v > 0 ? rgba(C.teal, 0.3) : v < 0 ? rgba(C.amber, 0.25) : 'transparent', border: v === 0 ? `2px dashed ${C.line}` : hl === i ? `3px solid ${C.gold}` : 'none',
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, color: C.text, opacity: 1 - squeeze * 0.7}}>{v > 0 ? '+1' : v < 0 ? '−1' : ''}</div>
    )))}
  </div>
);
if (PW[0].length !== (4 * 3) / 2) throw new Error('pairwise columns');
const BEST = ECOC_D.indexOf(Math.min(...ECOC_D));
export const S0502: React.FC = () => {
  const S = useS();
  const oOva = 1 - S.lin('pairs', 12);
  const oPw = S.lin('pairs', 12, 6) * (1 - S.lin('ecoc', 12));
  const oEc = S.lin('ecoc', 12, 6);
  const sq = S.ease('one', 30, 20);
  const cols = S.on('ecoc') ? 7 : S.on('pairs') ? 6 : 4;
  return (
    <>
      <H color={C.violet}>Pairs, codes, one big problem</H>
      {C4.map((c, i) => <div key={i} style={{position: 'absolute', left: TBX - 80, top: TBY + i * CH + 14, width: 30, height: 30, borderRadius: 15, background: c}} />)}
      <Txt x={TBX - 110} y={TBY - 46} s={22} c={C.dim}>class</Txt>
      {Array.from({length: cols}, (_, j) => <Txt key={`${cols}${j}`} x={TBX + j * CW + (CW - 6) / 2} y={TBY - 40} center width={CW} s={20} c={C.dim} mono o={1 - sq}>{`m${j + 1}`}</Txt>)}
      {oOva > 0 ? <CodeT M={OVA} o={oOva} /> : null}
      {oPw > 0 ? <CodeT M={PW} o={oPw} /> : null}
      {oEc > 0 ? <CodeT M={ECOC} o={oEc * (1 - sq)} hl={S.on('test', 40) ? BEST : -1} /> : null}
      {S.on('pairs') && !S.on('ecoc') ? PAIRS.map(([a, b]: number[], j: number) => <div key={j} style={{position: 'absolute', left: TBX + j * CW + 10, top: TBY + 4 * CH + 6, display: 'flex', gap: 6, opacity: S.lin('pairs', 10, 20 + j * 4)}}>
        <div style={{width: 18, height: 18, borderRadius: 9, background: C4[a]}} /><div style={{width: 18, height: 18, borderRadius: 9, background: C4[b]}} /></div>) : null}
      {/* a test example's outputs, compared with every row */}
      {S.on('test') && !S.on('one') ? <div style={{position: 'absolute', left: TBX, top: TBY + 4 * CH + 24, opacity: S.lin('test', 12), color: C.text}}>
        {ECOC_OUT.map((v: number, j: number) => <div key={j} style={{position: 'absolute', left: j * CW, top: 0, width: CW - 6, height: CH - 6, borderRadius: 8, background: C.panel2, border: `2.5px solid ${C.text}`, boxSizing: 'border-box',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, color: C.text}}>{v > 0 ? '+1' : '−1'}</div>)}
        <div style={{position: 'absolute', left: -150, top: 14, fontFamily: FONT, fontSize: 22, color: C.dim}}>test</div>
      </div> : null}
      {S.on('test', 20) && !S.on('one') ? ECOC_D.map((d: number, i: number) => <Txt key={i} x={TBX + 7 * CW + 24} y={TBY + i * CH + 12} s={26} mono c={i === BEST && S.on('test', 40) ? C.gold : C.dim} o={S.lin('test', 10, 20 + i * 6)}>{`${d} off`}</Txt>) : null}
      {S.on('one') ? <div style={{position: 'absolute', left: TBX, top: TBY - 10, width: lerp(7 * CW, 150, sq), height: 4 * CH + 10, borderRadius: 14, background: rgba(C.gold, 0.25 * sq), border: `3px solid ${rgba(C.gold, sq)}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, color: C.gold, opacity: S.lin('one', 10, 20), textAlign: 'center'}}>{sq > 0.8 ? 'K·N vars' : ''}</div> : null}
      <Lbl at={0} d={6} x={960} y={330} s={30} c={C.teal} out="pairs">one-vs-all: K machines, each on all N</Lbl>
      <Lbl at="pairs" d={10} x={960} y={330} s={30} c={C.amber} out="ecoc">pairwise: K(K − 1)/2 machines</Lbl>
      <Lbl at="pairs" d={30} x={960} y={376} s={24} c={C.dim} out="ecoc">each on two classes only: smaller, easier</Lbl>
      <Lbl at="ecoc" d={10} x={960} y={330} s={30} c={C.violet} out="one">error-correcting output codes</Lbl>
      <Lbl at="ecoc" d={30} x={960} y={376} s={24} c={C.dim} out="one">one-vs-all and pairwise are special cases</Lbl>
      <Lbl at="test" d={40} x={960} y={440} s={26} c={C.gold} out="one">{`closest row: class ${BEST + 1}`}</Lbl>
      <Lbl at="test" d={120} x={960} y={490} s={24} c={C.dim} out="one">add machines for pairs that stay confused</Lbl>
      <Lbl at="one" d={10} x={960} y={330} s={30} c={C.gold}>one multiclass problem</Lbl>
      <Lbl at="one" d={30} x={960} y={390} s={28} mono>min  Σᵢ 1/2 |wᵢ|² + C Σ ξ</Lbl>
      <Lbl at="one" d={50} x={960} y={440} s={24} c={C.dim}>each example's own class beats every other by 2, less its slack</Lbl>
      <Lbl at="one" d={140} x={960} y={520} s={26} c={C.text}>K·N variables at once; one-vs-all: K problems of N</Lbl>
      <div style={{opacity: 1 - sq}}><Illus at="ecoc" d={20} x={TBX + 7 * CW - 120} y={TBY + 4 * CH + 110} t="codes: illustration" /></div>
    </>
  );
};

// ---------------------------------------------------------------- S0503 Pause: how many machines?
const TEN = Array.from({length: MC.K}, (_, i) => `hsl(${(i * 36 + 170) % 360}, 70%, 62%)`);
const ROWS = [
  {t: 'one-vs-all', a: `${MC_OVA} machines × ${MC.N.toLocaleString('en-US')}`, v: MC.N, cue: 'a1'},
  {t: 'pairwise', a: `${MC_PW} machines × ${MC_PW_N}`, v: MC_PW_N, cue: 'a2'},
  {t: 'single problem', a: `${MC_ONE.toLocaleString('en-US')} variables`, v: MC_ONE, cue: 'a3'},
];
export const S0503: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={C.violet}>Pause: how many machines?</H>
      <In at="q" x={120} y={280}>
        <div style={{display: 'flex', gap: 14, alignItems: 'center', color: C.text}}>
          {TEN.map((c, i) => <div key={i} style={{width: 36, height: 36, borderRadius: 18, background: c}} />)}
          <T s={34} mono style={{marginLeft: 30}}>{`K = ${MC.K},  N = ${MC.N.toLocaleString('en-US')},  ${MC.per} per class`}</T>
        </div>
      </In>
      <Ring x={1700} y={330} />
      {ROWS.map((r, i) => {
        const y = 480 + i * 150, e = S.ease(r.cue, 40, 10);
        return <React.Fragment key={i}>
          <In at="q" d={10 + i * 6} x={120} y={y}><T s={34} w={700}>{r.t}</T></In>
          <In at="q" d={14 + i * 6} x={460} y={y - 12}>
            <div style={{width: 420, height: 64, borderRadius: 14, border: `3px dashed ${S.on(r.cue) ? 'transparent' : C.line}`, display: 'flex', alignItems: 'center', paddingLeft: 18, boxSizing: 'border-box', color: C.text}}>
              <span style={{fontFamily: MONO, fontSize: 30, color: C.gold, opacity: S.lin(r.cue, 10)}}>{r.a}</span>
            </div>
          </In>
          {S.on(r.cue) ? <div style={{position: 'absolute', left: 920, top: y - 4, width: r.v * 0.6 * e, height: 48, borderRadius: 10, background: rgba(C.violet, 0.8)}} /> : null}
          <Lbl at={r.cue} d={30} x={920} y={y + 50} s={22} c={C.dim}>{`largest single problem: ${r.v.toLocaleString('en-US')}`}</Lbl>
        </React.Fragment>;
      })}
    </>
  );
};

// ---------------------------------------------------------------- S0601 Similar enough
const SQ = {x: LPL.cx, y: LPL.cy - 10.5 * LPL.k, s: 10.5 * LPL.k};
const fitTo = (box: number[]) => { const k = SQ.s / Math.max(box[1] - box[0], box[3] - box[2]); return toS({cx: SQ.x + SQ.s / 2 - k * (box[0] + box[1]) / 2, cy: SQ.y + SQ.s / 2 + k * (box[2] + box[3]) / 2, k}); };
const XB2 = [-2, 2, -2, 2];
const xm = fitTo(XB2), gm = fitTo([-3.2, 3.2, -3.2, 3.2]);
const XR2 = roadOf(xorG, XB2, xm, 110, 90);
const GR2 = roadOf(GP_FIT[1].g, [-3.2, 3.2, -3.2, 3.2], gm, 120, 100);
export const S0601: React.FC = () => {
  const S = useS();
  const k = S.ease('bend', 14, 4);
  const toX = S.lin('bend', 24, 70), toG = S.lin('pick', 24, 30);
  const oL = 1 - toX, oX = toX * (1 - toG), oG = toG;
  return (
    <>
      <H color={C.gold}>Similar enough</H>
      <Svg>
        <defs><clipPath id="closebox"><rect x={SQ.x} y={SQ.y} width={SQ.s} height={SQ.s} rx={14} /></clipPath></defs>
        {oL > 0 ? <LinPlane o={oL} /> : null}
        {oX > 0 ? <g opacity={oX} clipPath="url(#closebox)">
          <rect x={SQ.x} y={SQ.y} width={SQ.s} height={SQ.s} fill={rgba(C.panel, 0.55)} />
          <RoadG r={XR2} tint={0.12} />
          {XOR.X.map((x: number[], i: number) => <Dot key={i} p={xm(x)} c={XOR.r[i] > 0 ? P.pos : P.neg} r={16} sv />)}
        </g> : null}
        {oG > 0 ? <g opacity={oG} clipPath="url(#closebox)">
          <rect x={SQ.x} y={SQ.y} width={SQ.s} height={SQ.s} fill={rgba(C.panel, 0.55)} />
          <RoadG r={GR2} tint={0.12} />
          {GP.X.map((x: number[], i: number) => <Dot key={i} p={gm(x)} c={GP.r[i] > 0 ? P.pos : P.neg} r={11} sv={GP_FIT[1].sv.includes(i)} />)}
        </g> : null}
        <rect x={SQ.x} y={SQ.y} width={SQ.s} height={SQ.s} rx={14} fill="none" stroke={C.line} strokeWidth={2} />
      </Svg>
      <In at={0} d={6} x={880} y={300} w={980}>
        <div style={{fontFamily: MONO, fontSize: 40, color: C.text, whiteSpace: 'nowrap'}}>g(x) = Σ αᵗ rᵗ <Swap faces={[DOTF, KF]} k={k} s={38} /> + b</div>
      </In>
      {['a standard kernel', 'or one built for the application', 'add them, weight them, learn the weights', 'many classes: many two-class machines'].map((t, i) => (
        <In key={i} at="pick" d={i * 40} x={880} y={420 + i * 74} w={960} from="left"><Chip color={[C.blue, C.green, C.red, C.violet][i]} size={28}>{t}</Chip></In>
      ))}
      <In at="line" d={4} x={880} y={760} w={960} from="up">
        <T s={46} w={800} c={C.gold} lh={1.15}>Swap every dot product for a similarity, and the line bends.</T>
      </In>
    </>
  );
};
