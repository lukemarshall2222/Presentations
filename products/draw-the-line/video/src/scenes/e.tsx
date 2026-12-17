// Chapters 7 to 9: many classes and labels; learning to rank; close.
import React from 'react';
import {tint} from '@remotion/effects/tint';
import {halftoneLinearGradient} from '@remotion/effects/halftone-linear-gradient';
import {C, FONT, MONO, In, T, H, Svg, Chip, rgba, useS} from '../kit';
import {P, Fx, Illus, Lbl, Txt, lerp, clamp01, V2, Pl, toS, softmax, sig, SM, smPost, TRI_X, TRI_ALL, TRI_LAB, MOV, RANK, HIDDEN, RANK_W, RPAIRS, violated, angDeg, polyPath} from './_shared';
import {lineEnds, OddClasses} from './a';
import {TPL, TBOX, TriPts} from './b';

const CC = [C.amber, C.teal, C.green];
const hex = (c: string) => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));

// ---------------------------------------------------------------- S0701 Softmax
export const S0701: React.FC = () => {
  const S = useS();
  const a = [2, 1, 0], e = a.map(Math.exp), y = softmax(a);
  const ex = S.ease('exp', 30), nm = S.ease('norm', 30);
  const base = 760, u = 50, bw = 90, x0 = 260;
  const tot = 1100;
  return (
    <>
      <H color={C.violet}>Softmax</H>
      <Svg>
        {nm < 1 ? a.map((v, k) => { const h = lerp(v, e[k], ex) * u * (1 - nm); return <rect key={k} x={x0 + k * 160} y={base - h} width={bw} height={h} rx={6} fill={CC[k]} opacity={S.lin('bars', 10, k * 6)} />; }) : null}
        {S.on('norm') ? y.map((v, k) => { const st = y.slice(0, k).reduce((p, q) => p + q, 0); return <rect key={'n' + k} x={x0 + st * tot * nm} y={base + 70} width={v * tot * nm} height={60} fill={CC[k]} stroke={C.bg} strokeWidth={2} />; }) : null}
        {S.on('two') ? <g opacity={S.lin('two', 14)}>
          <line x1={1300} y1={700} x2={1820} y2={700} stroke={C.dim} strokeWidth={2} />
          <path d={Array.from({length: 101}, (_, i) => { const d = -5 + i * 0.1; return `${i ? 'L' : 'M'}${1300 + (d + 5) * 52},${700 - softmax([d, 0])[0] * 260}`; }).join('')} fill="none" stroke={C.violet} strokeWidth={5} />
        </g> : null}
      </Svg>
      {nm < 0.5 ? a.map((v, k) => <Lbl key={k} at="bars" d={k * 6} x={x0 + k * 160 + bw / 2} y={base + 10} c={C.dim} s={24} mono center>{ex > 0.5 ? `e${'²¹⁰'[k]}` : String(v)}</Lbl>) : null}
      {S.on('exp', 30) && nm < 0.5 ? e.map((v, k) => <Txt key={k} x={x0 + k * 160} y={base - v * u - 40} c={CC[k]} s={24} mono>{v.toFixed(2)}</Txt>) : null}
      {S.on('norm', 30) ? y.map((v, k) => { const st = y.slice(0, k).reduce((p, q) => p + q, 0); return <Txt key={'y' + k} x={x0 + st * tot + 10} y={base + 145} c={CC[k]} s={26} mono>{v.toFixed(2)}</Txt>; }) : null}
      <Lbl at="norm" d={20} x={x0} y={base + 190} c={C.dim} s={24}>adds to 1</Lbl>
      <Lbl at="bars" d={20} x={1300} y={300} c={C.text} s={26} mono>yᵢ = exp(aᵢ) / Σⱼ exp(aⱼ)</Lbl>
      <Lbl at="exp" d={10} x={1300} y={350} c={C.dim} s={24}>exponentiate: the largest pulls ahead</Lbl>
      <Lbl at="norm" d={10} x={1300} y={390} c={C.dim} s={24}>normalize: a smooth maximum</Lbl>
      <Lbl at="two" d={10} x={1300} y={740} c={C.violet} s={24}>K = 2: a sigmoid of the difference</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0702 Training many classes at once
const MAPC = 0.11;
const MAP = (() => { const out: {p: V2; c: string}[] = []; for (let x = -3.3; x < 3.3; x += MAPC) for (let y = -2.7; y < 3.3; y += MAPC) { const q: V2 = [x + MAPC / 2, y + MAPC / 2], pp = smPost(q); const rgb = [0, 1, 2].map(j => Math.round(pp.reduce((s, v, k) => s + v * hex(CC[k])[j], 0))); out.push({p: [x, y], c: `rgb(${rgb.join(',')})`}); } return out; })();
export const S0702: React.FC = () => {
  const S = useS();
  const m = toS(TPL);
  const W = SM.W;
  const ex = TRI_X[1][4];
  const nudge = S.ease('every', 30, 20);
  return (
    <>
      <H color={C.violet}>Training many classes at once</H>
      <Svg>
        <defs><clipPath id="tbox2"><path d={polyPath(TBOX, m)} /></clipPath></defs>
        <g clipPath="url(#tbox2)" opacity={0.45 * S.lin('map', 16)}>
          {MAP.map((c, i) => <rect key={i} x={m([c.p[0], c.p[1] + MAPC])[0]} y={m([c.p[0], c.p[1] + MAPC])[1]} width={MAPC * TPL.k + 0.6} height={MAPC * TPL.k + 0.6} fill={c.c} />)}
        </g>
        <g clipPath="url(#tbox2)">
          {S.on('lines') ? W.map((w, k) => { const [a, b] = lineEnds([w[1], w[2]], w[0], -2.7, 3.3, -3.3, 3.3); return <line key={k} x1={m(a)[0]} y1={m(a)[1]} x2={m(b)[0]} y2={m(b)[1]} stroke={CC[k]} strokeWidth={2} strokeDasharray="8 6" opacity={S.lin('lines', 12, k * 8)} />; }) : null}
          {S.on('lines') ? [[0, 1], [0, 2], [1, 2]].map(([i, j], k) => { const w: V2 = [W[i][1] - W[j][1], W[i][2] - W[j][2]], b = W[i][0] - W[j][0]; const [a, c] = lineEnds(w, b, -2.7, 3.3, -3.3, 3.3); // keep only the part where i and j are the top two
            const pts = Array.from({length: 120}, (_, t) => [lerp(a[0], c[0], t / 119), lerp(a[1], c[1], t / 119)] as V2).filter(p => { const y = smPost(p); const o = [0, 1, 2].filter(z => z !== i && z !== j)[0]; return y[o] < Math.min(y[i], y[j]); });
            return pts.length > 1 ? <line key={'b' + k} x1={m(pts[0])[0]} y1={m(pts[0])[1]} x2={m(pts[pts.length - 1])[0]} y2={m(pts[pts.length - 1])[1]} stroke={C.gold} strokeWidth={6} opacity={S.lin('lines', 12, 30)} /> : null; }) : null}
        </g>
        <path d={polyPath(TBOX, m)} fill="none" stroke={C.line} strokeWidth={2} />
        <TriPts sets={TRI_X} />
        {S.on('every') ? <g>
          <circle cx={m(ex)[0]} cy={m(ex)[1]} r={18} fill="none" stroke={C.gold} strokeWidth={4} />
          {[0, 1, 2].map(k => { const c = m([0, 0.2]); const base = Math.atan2(-(TRI_X[k][0][1]), TRI_X[k][0][0]); const toward = Math.atan2(-(ex[1] - 0.2), ex[0]); const dirA = k === 1 ? lerp(base, toward, 0.25 * nudge) : base - 0.12 * nudge * (k === 0 ? 1 : -1); const L = 120; return <line key={k} x1={c[0]} y1={c[1]} x2={c[0] + Math.cos(dirA) * L} y2={c[1] + Math.sin(dirA) * L} stroke={CC[k]} strokeWidth={6} strokeLinecap="round" />; })}
        </g> : null}
      </Svg>
      <Lbl at="map" d={10} x={1180} y={300} c={C.text} s={24} mono>E = −Σₜ Σᵢ rᵢᵗ log yᵢᵗ</Lbl>
      <Lbl at="map" d={20} x={1180} y={346} c={C.text} s={24} mono>Δwⱼ = η Σₜ (rⱼᵗ − yⱼᵗ) xᵗ</Lbl>
      <Lbl at="lines" d={10} x={1180} y={420} c={C.dim} s={24}>thin: each gᵢ(x) = 0;  thick: where the largest changes</Lbl>
      <Lbl at="every" d={10} x={1180} y={500} c={C.gold} s={26}>one example, three updates</Lbl>
      <Lbl at="every" d={40} x={1180} y={546} c={C.dim} s={24}>3 × 40 examples, all separated (computed)</Lbl>
      <Illus x={1000} y={220} />
    </>
  );
};

// ---------------------------------------------------------------- S0703 Many labels (tint)
const LABELS = [{t: 'beach', c: '#e9c46a', v: 0.9}, {t: 'sunset', c: '#ff8a3d', v: 0.7}, {t: 'people', c: '#b08cff', v: 0.8}];
const SC = {x: 160, y: 270, w: 900, h: 560};
export const S0703: React.FC = () => {
  const S = useS();
  const scene = (
    <svg width={SC.w} height={SC.h} style={{position: 'absolute', left: 0, top: 0}}>
      <rect width={SC.w} height={SC.h * 0.45} fill="#7d8fb3" />
      <circle cx={SC.w * 0.7} cy={SC.h * 0.42} r={60} fill="#f4e3c1" />
      <rect y={SC.h * 0.45} width={SC.w} height={SC.h * 0.25} fill="#4b6b8f" />
      <rect y={SC.h * 0.7} width={SC.w} height={SC.h * 0.3} fill="#cfc2a3" />
      {[0, 1].map(i => <g key={i} fill="#3a3f55"><circle cx={260 + i * 90} cy={SC.h * 0.7 - 8} r={18} /><rect x={244 + i * 90} y={SC.h * 0.7 + 10} width={32} height={80} rx={12} /></g>)}
    </svg>
  );
  const effs = LABELS.map((l, k) => tint({color: l.c, amount: l.v * 0.3 * S.lin('tint', 20, k * 20)} as any));
  return (
    <>
      <H color={C.violet}>Many labels</H>
      <div style={{position: 'absolute', left: SC.x, top: SC.y, opacity: S.lin('scene', 12), borderRadius: 16}}>
        {S.on('tint') ? <Fx w={SC.w} h={SC.h} effects={effs}>{scene}</Fx> : scene}
      </div>
      {LABELS.map((l, k) => <div key={l.t} style={{position: 'absolute', left: 1180, top: 320 + k * 110, opacity: S.lin('scene', 10, 20 + k * 6)}}>
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: l.c}}>{l.t}</div>
        <div style={{position: 'absolute', left: 170, top: 8, width: 400, height: 22, borderRadius: 11, background: C.panel2, border: `1px solid ${C.line}`}}>
          <div style={{width: `${l.v * 100 * S.lin('tint', 20, k * 20)}%`, height: '100%', borderRadius: 11, background: l.c}} />
        </div>
        <div style={{position: 'absolute', left: 590, top: 2, fontFamily: MONO, fontSize: 26, color: C.text}}>{S.on('tint', k * 20) ? l.v.toFixed(1) : ''}</div>
      </div>)}
      <Lbl at="tint" d={70} x={1180} y={680} c={C.text} s={26}>separate sigmoids: 0.9 + 0.7 + 0.8 &gt; 1</Lbl>
      <Lbl at="contrast" x={1180} y={730} c={C.dim} s={24}>softmax: classes compete, sum to 1</Lbl>
      <Lbl at="contrast" d={10} x={1180} y={770} c={C.dim} s={24}>separate labels: they don't</Lbl>
      <Illus x={SC.x + SC.w - 170} y={SC.y - 46} />
    </>
  );
};

// ---------------------------------------------------------------- S0801 Order, not labels
const Card: React.FC<{x: number; y: number; c: string; t: string}> = ({x, y, c, t}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 150, height: 210, borderRadius: 14, background: C.panel2, border: `3px solid ${c}`, color: C.text}}>
    <div style={{position: 'absolute', left: 20, top: 24, width: 110, height: 110, borderRadius: 10, background: rgba(c, 0.3)}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: c}}>{t}</div>
  </div>
);
export const S0801: React.FC = () => {
  const S = useS();
  const click = S.on('search', 50);
  const lift = S.ease('search', 30, 70);
  const rowsY = [0, 1, 2, 3, 4].map(i => (i === 2 ? lerp(330 + i * 90, 330, lift) : 330 + (i < 2 ? i + lift : i) * 90));
  return (
    <>
      <H color={C.blue}>Order, not labels</H>
      <In at="cards" x={160} y={290}><Card x={0} y={0} c={C.gold} t="u" /></In>
      <In at="cards" d={10} x={460} y={290}><Card x={0} y={0} c={C.slate} t="v" /></In>
      <Lbl at="cards" d={20} x={345} y={360} c={C.gold} s={60} mono center>≻</Lbl>
      <Lbl at="cards" d={30} x={160} y={530} c={C.text} s={26}>enjoyed u more than v</Lbl>
      {[{t: 'yes / no', l: 'too coarse'}, {t: '1 2 3 4 5 6 7 8 9 10', l: 'hard to pin down'}, {t: 'u ≻ v', l: 'easy'}].map((w, k) => <In key={k} at="widgets" d={k * 14} x={160} y={620 + k * 100}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <div style={{padding: '8px 18px', borderRadius: 10, background: C.panel2, border: `2px solid ${k === 2 ? C.gold : C.line}`, fontFamily: MONO, fontSize: 26, color: C.text}}>{w.t}</div>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: k === 2 ? C.gold : C.dim}}>{w.l}</div>
        </div>
      </In>)}
      {S.on('search') ? [0, 1, 2, 3, 4].map(i => <div key={i} style={{position: 'absolute', left: 1080, top: rowsY[i], width: 700, height: 74, borderRadius: 10, background: C.panel2, border: `2px solid ${i === 2 && click ? C.gold : C.line}`, opacity: S.lin('search', 8, i * 4)}}>
        <div style={{position: 'absolute', left: 18, top: 18, fontFamily: MONO, fontSize: 26, color: C.dim}}>{i + 1}</div>
        <div style={{position: 'absolute', left: 70, top: 20, width: 380, height: 14, borderRadius: 7, background: rgba(C.blue, 0.6)}} />
        <div style={{position: 'absolute', left: 70, top: 44, width: 520, height: 10, borderRadius: 5, background: rgba(C.dim, 0.35)}} />
      </div>) : null}
      {S.on('search', 30) && !S.on('search', 70) ? <Svg><path d="M1700,560 l0,36 l10,-10 l10,20 l8,-4 l-10,-20 l14,0 z" fill={C.text} /></Svg> : null}
      <Lbl at="search" d={80} x={1080} y={790} c={C.gold} s={26}>3 should rank above 1 and 2</Lbl>
      <Lbl at="search" d={4} x={1080} y={270} c={C.dim} s={24}>a search: skip 1 and 2, click 3</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0802 A linear ranker (halftoneLinearGradient)
const RPL: Pl = {cx: 300, cy: 880, k: 170};
export const S0802: React.FC = () => {
  const S = useS();
  const m = toS(RPL);
  const pass = S.on('passes') ? Math.max(0, Math.min(RANK_W.length - 1, Math.floor((S.f - S.at('passes', 10)) / 40))) : 0;
  const w = RANK_W[pass], ang = Math.atan2(w[1], w[0]);
  const viol = violated(w);
  const score = (i: number) => w[0] * MOV[i][0] + w[1] * MOV[i][1];
  const order = MOV.map((_, i) => i).sort((a, b) => score(b) - score(a));
  const box = {x: m([-0.2, 3.4])[0], y: m([-0.2, 3.4])[1], w: 3.8 * RPL.k, h: 3.6 * RPL.k};
  // halftone ramp along w, in box uv (square-ish box)
  const c: [number, number] = [0.5, 0.5], d = 0.5;
  const A: [number, number] = [c[0] - d * Math.cos(ang), c[1] + d * Math.sin(ang) * (box.w / box.h)], B: [number, number] = [c[0] + d * Math.cos(ang), c[1] - d * Math.sin(ang) * (box.w / box.h)];
  return (
    <>
      <H color={C.blue}>A linear ranker</H>
      <div style={{position: 'absolute', left: box.x, top: box.y, opacity: 0.5 * S.lin('field', 14)}}>
        <Fx w={Math.round(box.w)} h={Math.round(box.h)} effects={[halftoneLinearGradient({firstStopDotSize: 0, secondStopDotSize: 22, firstStopPosition: A, secondStopPosition: B, gridSize: 26, dotColor: C.gold} as any)]}>
          <div style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,0)'}} />
        </Fx>
      </div>
      <Svg>
        {(() => { const o: V2 = [1.7, 1.6], hl = 1.3 / Math.hypot(...HIDDEN); return <g opacity={S.lin('field', 12)}>
          <line x1={m(o)[0]} y1={m(o)[1]} x2={m([o[0] + HIDDEN[0] * hl, o[1] + HIDDEN[1] * hl])[0]} y2={m([o[0] + HIDDEN[0] * hl, o[1] + HIDDEN[1] * hl])[1]} stroke={C.slate} strokeWidth={3} strokeDasharray="10 8" />
          <line x1={m(o)[0]} y1={m(o)[1]} x2={m([o[0] + Math.cos(ang) * 1.3, o[1] + Math.sin(ang) * 1.3])[0]} y2={m([o[0] + Math.cos(ang) * 1.3, o[1] + Math.sin(ang) * 1.3])[1]} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
          <circle cx={m(o)[0]} cy={m(o)[1]} r={6} fill={C.gold} />
        </g>; })()}
        {S.on('update') ? viol.map(([u, v], k) => <line key={k} x1={m(MOV[u])[0]} y1={m(MOV[u])[1]} x2={m(MOV[v])[0]} y2={m(MOV[v])[1]} stroke={C.red} strokeWidth={3} opacity={0.8} />) : null}
        {MOV.map((p, i) => <g key={i}><circle cx={m(p)[0]} cy={m(p)[1]} r={16} fill={C.panel2} stroke={C.text} strokeWidth={3} /><text x={m(p)[0]} y={m(p)[1] + 8} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={22}>{RANK[i]}</text></g>)}
      </Svg>
      <Lbl at="field" d={10} x={1080} y={290} c={C.text} s={24} mono>score = wᵀx   (no w₀)</Lbl>
      <Lbl at="field" d={20} x={1080} y={330} c={C.dim} s={22} mono>E = Σ over u ≻ v of [wᵀ(xᵛ − xᵘ)]₊</Lbl>
      <Lbl at="update" x={1080} y={380} c={C.text} s={24} mono>wrong pair: w ← w − η (xᵛ − xᵘ)</Lbl>
      {S.on('field') ? <div style={{position: 'absolute', left: 1080, top: 450, opacity: S.lin('field', 12, 20)}}>
        <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, marginBottom: 8}}>order along w</div>
        <div style={{display: 'flex', gap: 10}}>{order.map(i => <div key={i} style={{width: 56, height: 56, borderRadius: 28, border: `3px solid ${C.text}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text}}>{RANK[i]}</div>)}</div>
      </div> : null}
      {S.on('update') ? <Txt x={1080} y={580} c={viol.length ? C.red : C.green} s={30} mono>{`wrong pairs: ${viol.length} of ${RPAIRS.length}`}</Txt> : null}
      {S.on('passes') ? <Txt x={1080} y={630} c={C.dim} s={24} mono>{`pass ${pass}`}</Txt> : null}
      <Lbl at="passes" d={300} x={1080} y={680} c={C.gold} s={24}>{`learned ${angDeg(RANK_W[RANK_W.length - 1]).toFixed(1)}°, hidden ${angDeg(HIDDEN).toFixed(1)}°`}</Lbl>
      <In at="margin" x={1080} y={760}><Chip color={C.gold} size={24}>margin: score u ≥ score v + 1</Chip></In>
      <Illus x={box.x + box.w - 170} y={box.y - 46} />
    </>
  );
};

// ---------------------------------------------------------------- S0901 The most used classifier
export const S0901: React.FC = () => {
  const S = useS();
  return (
    <>
      <Svg><OddClasses line={1} o={S.lin('back', 14)} pl={{cx: 900, cy: 560, k: 150}} /></Svg>
      <Lbl at="back" d={10} x={1300} y={330} c={C.text} s={30}>the most used classifier</Lbl>
      <Lbl at="back" d={16} x={1300} y={376} c={C.text} s={30}>in pattern recognition</Lbl>
      <In at="last" d={10} x={120} y={970} w={1700}><T s={32} w={800} c={C.text}>Don't model the classes; draw the line between them, weigh the inputs, and nudge the weights by the error times the input.</T></In>
      <Illus x={1200} y={250} />
    </>
  );
};
