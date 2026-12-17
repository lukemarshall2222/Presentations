// Scenes for section 3: Growing a tree
import React from 'react';
import {lines} from '@remotion/effects/lines';
import {tile} from '@remotion/effects/tile';
import {zigzag} from '@remotion/effects/zigzag';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {Tx, Pill, Mx, Frac, Ic, Mark, Oval, Leaf, Edge, Band, Envelope, TwoQ, PL, pmap, CLS, PlaneSvg, PlaneLabels, kf, lerp, clamp01, D, X, PAPER, PAPER2, INK} from '../motifs';
import {TREE0} from './s0';
import {Tray} from './s2';

// ---------------------------------------------------------------- F12 Where to cut a number (lines)
const SX0 = 160, SXW = 1300;
const sx = (v: number) => SX0 + (v / 9.2) * SXW;
const Y1 = 300, Y2 = 384;
const CH = {y0: 470, y1: 890, lo: 0.4, hi: 1.0};
const cy = (v: number) => CH.y1 - ((v - CH.lo) / (CH.hi - CH.lo)) * (CH.y1 - CH.y0);
export const F12: React.FC = () => {
  const S = useS();
  const sw1: number[][] = D.sweep1, sw2: number[][] = D.sweep2;
  const drop = S.ease(6, 30);
  const settle = S.ease('5.76s', 18);
  const fxOn = S.on('1.84s') && !S.on('1.84s', 128);
  const ruled = S.on('1.84s') ? S.lin('1.84s', 8) * (1 - S.lin('13.12s', 14)) : 0;
  const ticks = S.lin('13.12s', 14, 6);
  const sorted1 = [...CLS].sort((a, b) => a[0] - b[0]);
  const diff1 = sw1.map((r, i) => sorted1[i][2] !== sorted1[i + 1][2]);
  const sorted2 = [...CLS].sort((a, b) => a[1] - b[1]);
  const jit = (v: number, arr: number[][], j: number) => { const i = arr.findIndex(p => p[j] === v); return i > 0 && Math.abs(arr[i][j] - arr[i - 1][j]) < 0.25 ? (i % 2 ? -14 : 14) : 0; };
  const x2on = S.lin('24.76s', 12);
  const dropDots = (k: string, i: number) => S.ease(k, 14, i * 2);
  const best1 = D.best1, best2 = D.best2;
  const lift = S.ease('42.56s', 22);
  const path = (sw: number[][], k: string) => sw.map((r, i) => dropDots(k, i) > 0.99 ? `${i && dropDots(k, i - 1) > 0.99 ? 'L' : 'M'}${sx(r[0]).toFixed(1)},${cy(r[1]).toFixed(1)}` : '').join(' ');
  return (
    <>
      <H color={C.violet}>Where to cut a number</H>
      {/* the plane the letters drop from */}
      <Svg><rect x={SX0} y={250} width={SXW} height={650} fill={rgba(C.panel, 0.5)} stroke={C.line} strokeWidth={2} opacity={1 - drop} /></Svg>
      {/* x₁ strip, ruled for every threshold */}
      {fxOn ? (
        <div style={{opacity: Math.min(ruled, 1 - S.lin('1.84s', 8, 120))}}>
          <Fx x={SX0} y={Y1 - 34} w={SXW} h={68} effects={[lines({colors: [C.violet, C.violet], direction: 'vertical', thickness: 2, gap: 6, maskToSourceAlpha: true} as any)]}>
            <div style={{position: 'absolute', inset: 0, background: '#1d2029', borderRadius: 6}} />
          </Fx>
        </div>
      ) : null}
      <Svg>
        {S.on('1.84s', 120) && ruled > 0 ? <g opacity={ruled}>
          <rect x={SX0} y={Y1 - 34} width={SXW} height={68} fill="#1d2029" rx={6} />
          {Array.from({length: Math.floor(SXW / 8)}, (_, i) => <rect key={i} x={SX0 + i * 8} y={Y1 - 34} width={2} height={68} fill={C.violet} />)}
        </g> : null}
        {S.on('9.84s') && ruled > 0 ? <rect x={sx(3.4) + 12} y={Y1 - 40} width={sx(5.0) - sx(3.4) - 24} height={80} fill={rgba(C.green, 0.35 * S.lin('9.84s', 10))} stroke={C.green} strokeWidth={3} opacity={1 - S.lin('13.12s', 10)} /> : null}
        <line x1={SX0} y1={Y1} x2={SX0 + SXW} y2={Y1} stroke={C.slate} strokeWidth={3} opacity={drop} />
        {ticks > 0 ? sw1.map((r, i) => {
          const hot = S.on('20.24s') && diff1[i];
          return <line key={i} x1={sx(r[0])} y1={Y1 - 30} x2={sx(r[0])} y2={Y1 + 30} stroke={hot ? C.green : C.violet} strokeWidth={hot ? 5 : 3} opacity={ticks * (S.on('20.24s') && !diff1[i] ? 0.45 : 1)} />;
        }) : null}
        {/* x₂ strip */}
        {x2on > 0 ? <g opacity={x2on}>
          <line x1={SX0} y1={Y2} x2={SX0 + SXW} y2={Y2} stroke={C.slate} strokeWidth={3} />
          {sw2.map((r, i) => <line key={i} x1={sx(r[0])} y1={Y2 - 26} x2={sx(r[0])} y2={Y2 + 26} stroke={C.teal} strokeWidth={3} />)}
          {CLS.map(([, b, k], i) => <Mark key={i} x={sx(b)} y={Y2 + jit(b, sorted2, 1)} k={k} r={11} />)}
        </g> : null}
        {/* the letters: from the plane to the x₁ strip */}
        {CLS.map(([a, b, k], i) => {
          const y0 = 900 - (b / 9.2) * 650;
          const yS = Y1 + lerp(((i * 37) % 5 - 2) * 9, jit(a, sorted1, 0), settle);
          return <Mark key={i} x={sx(a)} y={lerp(y0, yS, drop)} k={k} r={12} />;
        })}
        {/* the chart */}
        {S.on('23.76s') ? <g>
          <line x1={SX0} y1={CH.y1} x2={SX0 + SXW} y2={CH.y1} stroke={C.slate} strokeWidth={3} />
          <line x1={SX0} y1={CH.y1} x2={SX0} y2={CH.y0 - 10} stroke={C.slate} strokeWidth={3} />
          {[0.5, 0.75, 1].map(v => <line key={v} x1={SX0} y1={cy(v)} x2={SX0 + SXW} y2={cy(v)} stroke={rgba(C.slate, 0.12)} strokeWidth={1.5} />)}
          {sw1.map((r, i) => { const p = dropDots('23.76s', i); return p > 0 ? <g key={i}>
            <line x1={sx(r[0])} y1={Y1 + 30} x2={sx(r[0])} y2={lerp(Y1 + 30, cy(r[1]), p)} stroke={rgba(C.violet, 0.25)} strokeWidth={2} opacity={1 - S.lin('23.76s', 10, 40)} />
            <circle cx={sx(r[0])} cy={lerp(Y1 + 30, cy(r[1]), p)} r={8} fill={C.violet} />
          </g> : null; })}
          <path d={path(sw1, '23.76s')} fill="none" stroke={C.violet} strokeWidth={4} />
          {S.on('24.76s') ? sw2.map((r, i) => { const p = dropDots('24.76s', i); return p > 0 ? <circle key={i} cx={sx(r[0])} cy={lerp(Y2 + 26, cy(r[1]), p)} r={8} fill={C.teal} /> : null; }) : null}
          {S.on('24.76s') ? <path d={path(sw2, '24.76s')} fill="none" stroke={C.teal} strokeWidth={4} /> : null}
          {S.on('28.24s') ? <line x1={SX0} y1={cy(D.rootH)} x2={SX0 + SXW} y2={cy(D.rootH)} stroke={C.text} strokeWidth={3} strokeDasharray="12 9" opacity={S.lin('28.24s', 10)} /> : null}
          {S.on('34.24s') ? <circle cx={sx(best1[0])} cy={cy(best1[1])} r={16} fill="none" stroke={C.green} strokeWidth={4} /> : null}
          {S.on('40.16s') ? <circle cx={sx(best2[0])} cy={cy(best2[1])} r={16} fill="none" stroke={C.teal} strokeWidth={4} /> : null}
        </g> : null}
      </Svg>
      <Tx x={SX0 - 18} y={Y1} s={32} c={C.dim} w={700} a="r" mid o={drop} style={{fontStyle: 'italic'}}><Mx t="x_1" /></Tx>
      <Tx x={SX0 - 18} y={Y2} s={32} c={C.dim} w={700} a="r" mid o={x2on} style={{fontStyle: 'italic'}}><Mx t="x_2" /></Tx>
      <Tx x={(sx(3.4) + sx(5.0)) / 2} y={226} s={28} c={C.green} w={700} a="c" at="9.84s" out="13.12s">all split the same way</Tx>
      <Tx x={SX0 + SXW + 24} y={Y1 - 20} s={30} c={C.text} w={700} at="16.08s"><Mx t="N_m − 1 = 16" /><span style={{color: C.dim, fontWeight: 600}}> candidates</span></Tx>
      <Tx x={SX0 + SXW + 24} y={Y1 + 22} s={26} c={C.green} w={700} at="20.24s">between <Ic k={0} s={0.7} /> and <Ic k={1} s={0.7} />: for entropy</Tx>
      {S.on('23.76s') ? <>
        <Tx x={SX0 + 14} y={CH.y0 - 30} s={26} c={C.dim} w={600}>entropy after the split</Tx>
        {[0.5, 0.75, 1].map(v => <Tx key={v} x={SX0 - 12} y={cy(v)} s={22} mono c={C.dim} a="r" mid>{v.toFixed(2)}</Tx>)}
        <Tx x={SX0 + SXW + 14} y={cy(sw1[15][1])} s={30} c={C.violet} w={800} mid style={{fontStyle: 'italic'}}><Mx t="x_1" /></Tx>
        <Tx x={SX0 + SXW + 14} y={cy(sw2[15][1]) + 34} s={30} c={C.teal} w={800} mid at="24.76s" style={{fontStyle: 'italic'}}><Mx t="x_2" /></Tx>
        <Tx x={SX0 + SXW - 8} y={cy(D.rootH) - 40} s={26} c={C.text} w={700} a="r" at="28.24s">before splitting: {D.rootH}</Tx>
      </> : null}
      {S.on('34.24s') ? <Pill x={lerp(sx(best1[0]) + 24, 1690, lift)} y={lerp(cy(best1[1]) - 20, 200, lift)} s={30} c={C.green} o={1 - S.lin('42.56s', 8, 14)}>{best1[1].toFixed(3)}</Pill> : null}
      <Pill x={sx(best2[0]) + 24} y={cy(best2[1]) - 20} s={30} c={C.teal} at="40.16s">{best2[1].toFixed(3)}</Pill>
      <Tx x={sx(best1[0])} y={CH.y1 + 10} s={26} c={C.green} w={700} a="c" at="34.24s" mono>4.2</Tx>
      <Tx x={sx(best2[0]) + 10} y={CH.y1 + 10} s={26} c={C.teal} w={700} a="l" at="40.16s" mono>4.55</Tx>
      <Oval x={1690} y={222} w={270} h={84} o={S.lin('42.56s', 8, 14)} sc={0.8 + 0.2 * S.lin('42.56s', 10, 14)}><Mx t="x_1 ≤ 4.2" /></Oval>
    </>
  );
};

// ---------------------------------------------------------------- F13 Growing the tree (a paper mail band)
export const F13: React.FC = () => {
  const S = useS();
  const M = pmap();
  const z = S.ease('13.88s', 26) * (1 - S.ease('s2', 26));
  const s = 1.45, c = [694, 545], V0 = [530, 592];
  const k = 1 + z * (s - 1), tx = z * (V0[0] - c[0] * s), ty = z * (V0[1] - c[1] * s);
  const cam = (p: [number, number]): [number, number] => [p[0] * k + tx, p[1] * k + ty];
  const left = CLS.map((p, i) => i).filter(i => CLS[i][0] <= 4.2);
  const below = CLS.map((p, i) => i).filter(i => CLS[i][0] > 4.2 && CLS[i][1] <= 4.55);
  const above = CLS.map((p, i) => i).filter(i => CLS[i][0] > 4.2 && CLS[i][1] > 4.55);
  const centroid = (ids: number[]): [number, number] => { const ps = ids.map(i => M(CLS[i][0], CLS[i][1])); return [ps.reduce((a, p) => a + p[0], 0) / ps.length, ps.reduce((a, p) => a + p[1], 0) / ps.length]; };
  // where the tree sits now, and where it ends (the opening's place)
  const home = S.ease('31.12s', 26);
  const tsc = lerp(0.8, 1, home), tX = lerp(1060, TREE0.x, home), tY = lerp(420, TREE0.y, home);
  const leafAt = (key: 'a' | 'b' | 'c'): [number, number] => { const L = {a: [110, 270], b: [450, 470], c: [750, 470]}[key]; return [tX + L[0] * tsc, tY + L[1] * tsc]; };
  const groups: {ids: number[]; g: string; band: string; drop: string; leaf: 'a' | 'b' | 'c'}[] = [
    {ids: left, g: '4.72s', band: '6.12s', drop: '7.0s', leaf: 'a'},
    {ids: below, g: '22.12s', band: '22.12s', drop: '24.8s', leaf: 'b'},
    {ids: above, g: '23.48s', band: '23.48s', drop: '24.8s', leaf: 'c'},
  ];
  const [cx] = M(4.2, 0), [, c2y] = M(0, 4.55);
  const cut2 = S.ease('20.32s', 18);
  const fadeLbl = 1 - Math.max(S.lin('13.88s', 8), 0) + S.lin('s2', 10, 20);
  return (
    <>
      <H color={C.violet}>Growing the tree</H>
      <Svg>
        <defs><clipPath id="pl13"><rect x={PL.x} y={PL.y} width={PL.s} height={PL.s} /></clipPath></defs>
        <g clipPath="url(#pl13)">
          <g transform={`translate(${tx} ${ty}) scale(${k})`}>
            <PlaneSvg />
            <rect x={cx - 4} y={PL.y} width={8} height={PL.s} fill={C.violet} />
            {S.on('16.4s') ? (D.sweepR2 as number[][]).map((r, i) => { const [, y] = M(0, r[0]); return <g key={i} opacity={S.lin('16.4s', 8, i * 2) * (1 - S.lin('20.32s', 10))}>
              <line x1={cx} y1={y} x2={PL.x + PL.s} y2={y} stroke={rgba(C.teal, 0.45)} strokeWidth={2} strokeDasharray="8 8" />
              <line x1={cx} y1={y} x2={cx + 22} y2={y} stroke={C.teal} strokeWidth={4} />
            </g>; }) : null}
            {cut2 > 0 ? <rect x={cx} y={c2y - 4} width={(PL.x + PL.s - cx) * cut2} height={8} fill={C.violet} /> : null}
          </g>
        </g>
        {/* the letters, bundled and dropped */}
        {CLS.map((p, i) => {
          const g = groups.find(G => G.ids.includes(i));
          let [x, y] = cam(M(p[0], p[1]));
          let o = 1, sc = 1;
          if (g && S.on(g.g)) {
            const cc = cam(centroid(g.ids));
            const t = S.ease(g.g, 16);
            const j = g.ids.indexOf(i), n = g.ids.length;
            const tgt: [number, number] = [cc[0] + (j - (n - 1) / 2) * 18, cc[1] + ((j % 2) - 0.5) * 12];
            x = lerp(x, tgt[0], t); y = lerp(y, tgt[1], t);
            if (S.on(g.drop)) {
              const d = S.ease(g.drop, 16);
              const L = leafAt(g.leaf);
              x = lerp(x, L[0], d); y = lerp(y, L[1], d); sc = lerp(1, 0.3, d); o = 1 - S.lin(g.drop, 6, 12);
            }
          }
          const back = S.on('31.12s') ? S.lin('31.12s', 14, 10) : 0;
          const [hx, hy] = M(p[0], p[1]);
          return <g key={i}>{o > 0 ? <g opacity={o}><Mark x={x} y={y} k={p[2]} r={13 * sc} /></g> : null}{back > 0 ? <Mark x={hx} y={hy} k={p[2]} r={13} o={back} /> : null}</g>;
        })}
        {S.on('31.12s') ? <g opacity={S.lin('31.12s', 12, 16)} fill="none" strokeWidth={5}>
          <rect x={PL.x + 6} y={PL.y + 6} width={cx - PL.x - 14} height={PL.s - 12} rx={6} stroke={C.blue} />
          <rect x={cx + 8} y={c2y + 8} width={PL.x + PL.s - cx - 14} height={PL.y + PL.s - c2y - 14} rx={6} stroke={C.blue} />
          <rect x={cx + 8} y={PL.y + 6} width={PL.x + PL.s - cx - 14} height={c2y - PL.y - 14} rx={6} stroke={C.gold} />
        </g> : null}
        {groups.map((g, gi) => {
          if (!S.on(g.band)) return null;
          const cc = cam(centroid(g.ids));
          const d = S.on(g.drop) ? S.ease(g.drop, 16) : 0;
          const L = leafAt(g.leaf);
          const o = 1 - (S.on(g.drop) ? S.lin(g.drop, 6, 12) : 0);
          const w = g.ids.length * 18 + 30;
          return o > 0 ? <g key={gi} opacity={o}><Band x={lerp(cc[0], L[0], d)} y={lerp(cc[1], L[1], d)} w={w * lerp(1, 0.3, d)} h={lerp(14, 6, d)} p={S.ease(g.band, 12, gi > 0 ? 10 : 0)} /></g> : null;
        })}
      </Svg>
      <PlaneLabels o={clamp01(fadeLbl)} />
      <TwoQ x={tX} y={tY} sc={tsc} n2t={S.on('20.32s') ? <Mx t="x_2 ≤ 4.55" /> : <span style={{color: C.dim}}>?</span>}
        st={{root: 1, ea: 1, a: S.on('7.0s', 14) ? 1 : 0, en2: 1, n2: 1, eb: S.lin('20.32s', 10), b: S.on('24.8s', 14) ? 1 : 0, ec: S.lin('20.32s', 10), c: S.on('24.8s', 14) ? 1 : 0}}
        extra={S.on('11.68s') ? <div style={{position: 'absolute', left: 760, top: 250, opacity: S.lin('11.68s', 8) * (1 - S.lin('20.32s', 10)), color: C.violet, fontFamily: MONO, fontSize: 32, fontWeight: 700, whiteSpace: 'nowrap', transform: 'translateY(-50%)'}}>I = 0.918</div> : null} />
      <Tx x={tX + 410 * tsc} y={tY - 70} s={28} c={C.dim} w={600} a="c" at="8.88s" out="13.88s">6 <Ic k={1} s={0.7} /> and 3 <Ic k={0} s={0.7} /> still mixed</Tx>
      <Tx x={1450} y={950} s={30} c={C.dim} w={600} a="c" at="16.4s" out="20.32s">8 candidate cuts on <Mx t="x_2" /> for those nine</Tx>
      <Tx x={1450} y={950} s={34} c={C.green} w={800} a="c" at="28.24s" out="31.12s">all leaves pure: stop</Tx>
      <Tx x={TREE0.x + 410} y={TREE0.y + 560} s={38} c={C.green} w={800} a="c" at="31.12s" d={20}>the tree from the start</Tx>
    </>
  );
};

// ---------------------------------------------------------------- F14 The algorithm (envelopes inside envelopes)
const CodeLine: React.FC<{x: number; y: number; t: React.ReactNode; on: number; hl?: number; c?: string; s?: number}> = ({x, y, t, on, hl = 0, c = C.text, s = 26}) =>
  on <= 0 ? null : <div style={{position: 'absolute', left: x - 10, top: y - 4, padding: '2px 10px', borderRadius: 8, background: rgba(C.green, 0.2 * hl), boxShadow: hl ? `inset 0 0 0 2px ${rgba(C.green, 0.6 * hl)}` : undefined,
    opacity: on, color: c, fontFamily: MONO, fontSize: s, fontWeight: 600, whiteSpace: 'pre', lineHeight: 1.3}}>{t}</div>;
export const F14: React.FC = () => {
  const S = useS();
  const fold = S.ease('12.4s', 18);
  const open1 = S.ease('13.88s', 14);
  const inner = S.ease('13.88s', 18, 10);
  const open2 = S.ease('13.88s', 14, 36);
  const inner2 = S.ease('13.88s', 18, 44);
  const card2 = S.sp('16.48s');
  const L = [
    {t: 'GenerateTree(X)', k: '3.12s', c: C.violet},
    {t: <>{'  if impurity(X) < '}<Mx t="θ_I" />:</>, k: '6.08s'},
    {t: '    make a leaf labelled with the majority class', k: '6.08s'},
    {t: '  else:', k: '9.92s'},
    {t: '    i ← SplitAttribute(X)', k: '9.92s'},
    {t: '    for each branch of i:', k: '9.92s'},
    {t: "      GenerateTree(that branch's share of X)", k: '9.92s'},
  ];
  const R = [
    {t: 'SplitAttribute(X)', c: C.teal},
    {t: '  for each input j:'},
    {t: '    discrete:  split by value, score it', k: '21.52s'},
    {t: '    numeric:   for each candidate threshold,', k: '24.0s'},
    {t: '               score the split', k: '24.0s'},
    {t: '  return the best', k: '26.4s'},
    {t: '    (lowest impurity after the split)', k: '26.4s'},
  ];
  const sweep = S.on('19.36s') && !S.on('21.52s') ? Math.floor(1 + 6 * S.lin('19.36s', 60)) : -1;
  const hlR = (i: number) => i === sweep ? 1 : R[i].k && S.on(R[i].k as string) && !(i >= 2 && i <= 4 && S.on('26.4s')) && !(i === 2 && S.on('24.0s')) ? S.lin(R[i].k as string, 8) : 0;
  const OE = {x: 150, y: 600, w: 740, h: 300};
  const tabs = [['30.96s', 'CART'], ['31.52s', 'ID3'], ['33.68s', 'C4.5']];
  return (
    <>
      <H color={C.violet}>The algorithm</H>
      {/* GenerateTree: a card that folds into an envelope */}
      <div style={{position: 'absolute', left: 100, top: 240, width: 850, height: 520, opacity: S.lin('1.32s', 10) * (1 - fold), transform: `scaleY(${1 - 0.6 * fold})`, transformOrigin: '50% 100%',
        borderRadius: 22, background: rgba(C.panel2, 0.95), border: `2px solid ${C.line}`, borderTop: `6px solid ${C.violet}`}}>
        {L.map((l, i) => <CodeLine key={i} x={28} y={30 + i * 64} t={l.t} on={S.lin(l.k, 8)} c={l.c} s={i === 0 ? 32 : 26} />)}
        {S.on('8.48s') ? <div style={{position: 'absolute', left: 560, top: 78, opacity: S.lin('8.48s', 8), display: 'flex', alignItems: 'center', gap: 12}}>
          <div style={{width: 56, height: 56, borderRadius: 10, border: `3px solid ${C.green}`, background: rgba(C.green, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34}}><Ic k={0} s={0.9} /></div>
          <span style={{color: C.green, fontFamily: FONT, fontSize: 26, fontWeight: 700}}>majority</span>
        </div> : null}
      </div>
      {fold > 0 ? <>
        <Envelope x={OE.x} y={OE.y} w={OE.w} h={OE.h} open={open1} o={fold} label="GenerateTree(X)" ls={30} />
        {[0, 1].map(j => {
          const w = 320, h = 150, x = OE.x + 30 + j * 370, y = lerp(OE.y + 40, OE.y - 170, inner);
          return <Envelope key={j} x={x} y={y} w={w} h={h} open={j === 0 ? open2 : 0} o={inner}>
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 14, textAlign: 'center', color: INK, fontFamily: FONT, fontSize: 24, fontWeight: 700, lineHeight: 1.15}}>GenerateTree<br /><span style={{fontWeight: 600, color: '#6b604c'}}>{j ? 'right share' : 'left share'}</span></div>
          </Envelope>;
        })}
        {[0, 1].map(j => {
          const w = 150, h = 78, x = OE.x + 30 + 4 + j * 168, y = lerp(OE.y - 150, OE.y - 280, inner2);
          return <Envelope key={'s' + j} x={x} y={y} w={w} h={h} o={inner2}>
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 8, textAlign: 'center', color: INK, fontFamily: FONT, fontSize: 22, fontWeight: 700}}>{j ? 'right' : 'left'}</div>
          </Envelope>;
        })}
        <Tx x={OE.x + OE.w + 20} y={OE.y - 120} s={28} c={C.dim} w={600} at="13.88s" d={50} out="16.48s">the recursion<br />is the nesting</Tx>
        {tabs.map(([k, t], i) => S.on(k) ? (
          <div key={t} style={{position: 'absolute', left: OE.x + 60 + i * 210, top: OE.y + OE.h - 6, width: 170, height: 58, opacity: S.lin(k, 6), transform: `translateY(${(1 - S.sp(k)) * 30}px)`,
            background: C.violet, borderRadius: '0 0 12px 12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.bg, fontFamily: MONO, fontSize: 30, fontWeight: 800}}>{t}</div>
        ) : null)}
      </> : null}
      {/* SplitAttribute */}
      {S.on('16.48s') ? <div style={{position: 'absolute', left: 990, top: 240, width: 830, height: 560, opacity: Math.min(1, card2 * 1.4), transform: `translateY(${(1 - card2) * 40}px) scale(${0.96 + 0.04 * card2})`,
        borderRadius: 22, background: rgba(C.panel2, 0.95), border: `2px solid ${C.line}`, borderTop: `6px solid ${C.teal}`}}>
        {R.map((l, i) => <CodeLine key={i} x={28} y={30 + i * 64 - (i >= 5 ? 12 * S.ease('26.4s', 12) : 0)} t={l.t} on={1} hl={hlR(i)} c={l.c} s={i === 0 ? 32 : 26} />)}
        {S.on('24.0s') ? <svg width={760} height={80} style={{position: 'absolute', left: 40, top: 468, opacity: S.lin('24.0s', 8) * (1 - S.lin('26.4s', 8))}}>
          <line x1={20} y1={40} x2={740} y2={40} stroke={C.slate} strokeWidth={3} />
          {[60, 160, 230, 350, 420, 540, 610, 700].map((x, i) => <Mark key={i} x={x} y={40} k={[0, 0, 1, 0, 1, 1, 0, 1][i]} r={11} />)}
          {[110, 195, 290, 385, 480, 575, 655].map((x, i) => <line key={'t' + i} x1={x} y1={18} x2={x} y2={62} stroke={C.violet} strokeWidth={3} />)}
        </svg> : null}
      </div> : null}
      {S.on('24.0s') && !S.on('26.4s', 8) ? <Illus x={1660} y={815} t="for example" at="24.0s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- F15 The many-values trap (tile)
const ROWS = [{c: 'red', col: C.red, k: 0}, {c: 'red', col: C.red, k: 0}, {c: 'green', col: C.green, k: 1}, {c: 'blue', col: C.blue, k: 0}, {c: 'blue', col: C.blue, k: 1}, {c: 'green', col: C.green, k: 1}];
const Hole: React.FC<{x: number; y: number; w: number; h?: number; ks: number[]; o?: number; label?: string; c?: string; sym?: boolean}> = ({x, y, w, h = 96, ks, o = 1, label, c = C.slate, sym}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 6, background: '#2a2f3b', border: `4px solid ${c}`, borderTopWidth: sym ? 4 : 10}} />
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>{ks.map((k, i) => <Mark key={i} x={w / 2 + (i - (ks.length - 1) / 2) * 40} y={h / 2 + (sym ? 0 : 8)} k={k} r={14} />)}</svg>
    {label ? <div style={{position: 'absolute', left: 0, right: 0, top: h + 6, textAlign: 'center', color: C.dim, fontFamily: MONO, fontSize: 24, fontWeight: 600}}>{label}</div> : null}
  </div>
);
export const F15: React.FC = () => {
  const S = useS();
  const part1 = 1 - S.lin('12.0s', 10);
  const wallOn = S.on('12.0s') && !S.on('20.32s', 12);
  const fxOn = S.on('12.0s') && !S.on('12.0s', 132);
  const wallO = S.lin('12.0s', 10) * (1 - S.lin('20.32s', 12));
  const six = S.lin('20.32s', 12, 6);
  const W0 = {x: 960, y: 600};
  const gr = X.s34;
  const chart = [{n: '1', v: gr.I}, {n: '2', v: gr.two}, {n: '3', v: gr.three}];
  const nl = S.ease('21.44s', 22);
  return (
    <>
      <H color={C.gold}>The many-values trap</H>
      {part1 > 0 ? <div style={{opacity: part1}}>
        <Illus x={1660} y={150} t="for example" />
        {/* the table */}
        <div style={{position: 'absolute', left: 100, top: 250, width: 470, height: 420, borderRadius: 18, background: rgba(C.panel2, 0.9), border: `2px solid ${C.line}`}} />
        {['row', 'colour', 'class'].map((h, j) => <Tx key={h} x={140 + j * 150} y={268} s={28} c={C.dim} w={700}>{h}</Tx>)}
        {S.on('10.8s') ? <div style={{position: 'absolute', left: 118, top: 312, width: 120, height: 346, borderRadius: 10, background: rgba(C.gold, 0.2 * S.lin('10.8s', 8)), border: `2px solid ${rgba(C.gold, S.lin('10.8s', 8))}`}} /> : null}
        {ROWS.map((r, i) => (
          <React.Fragment key={i}>
            <Tx x={160} y={322 + i * 56} s={30} c={S.on('10.8s') ? C.gold : C.text} w={700} mono>{i + 1}</Tx>
            <Tx x={290} y={322 + i * 56} s={28} c={r.col} w={700}>{r.c}</Tx>
            <Tx x={450} y={322 + i * 56} s={30}><Ic k={r.k} s={0.85} /></Tx>
          </React.Fragment>
        ))}
        <Tray x={900} y={300} w={400} h={90} ks={ROWS.map(r => r.k)} r={17} gap={56} />
        <Pill x={1124} y={280} s={28} c={C.text}>{`I = ${gr.I.toFixed(1)}`}</Pill>
        {S.on('3.84s') ? <>
          <Hole x={790} y={470} w={170} ks={[0, 0, 1]} o={S.lin('3.84s', 10)} />
          <Hole x={1010} y={470} w={170} ks={[0, 1, 1]} o={S.lin('3.84s', 10, 4)} />
          <Pill x={1124} y={452} s={28} c={C.violet} at="3.84s" d={8}>{gr.two.toFixed(3)}</Pill>
        </> : null}
        {S.on('5.44s') ? <>
          {[[0, 0], [0, 1], [1, 1]].map((g, j) => <Hole key={j} x={760 + j * 140} y={630} w={124} ks={g} o={S.lin('5.44s', 10, j * 3)} />)}
          <Pill x={1124} y={612} s={28} c={C.violet} at="5.44s" d={8}>{gr.three.toFixed(3)}</Pill>
        </> : null}
        {/* the chips, falling */}
        {S.on('6.64s') ? <Svg>
          {chart.map((b, j) => { const h = 300 * b.v * S.ease('6.64s', 14, j * 4); return <rect key={j} x={1420 + j * 120} y={720 - h} width={80} height={h} rx={6} fill={rgba(C.violet, 0.5)} stroke={C.violet} strokeWidth={3} />; })}
          <line x1={1400} y1={720} x2={1780} y2={720} stroke={C.slate} strokeWidth={3} />
        </Svg> : null}
        {S.on('6.64s') ? chart.map((b, j) => <Tx key={j} x={1460 + j * 120} y={732} s={26} c={C.dim} a="c" mono>{b.n}</Tx>) : null}
        <Tx x={1580} y={790} s={28} c={C.dim} a="c" at="6.64s">branches: more pieces, purer</Tx>
      </div> : null}
      {/* the pigeonhole wall: one per row number there could be */}
      {wallOn ? <div style={{opacity: wallO}}>
        {fxOn ? (
          <Fx x={0} y={230} w={1920} h={780} effects={[tile({horizontal: true, vertical: true})]}>
            <div style={{position: 'absolute', left: W0.x - 80, top: W0.y - 230 - 75, width: 160, height: 150, background: 'rgba(22,24,29,0.92)'}} />
            <div style={{position: 'absolute', left: W0.x - 60, top: W0.y - 230 - 55, width: 120, height: 110}}><Hole x={60} y={55} w={120} h={110} ks={[0]} sym /></div>
          </Fx>
        ) : (
          <div style={{position: 'absolute', left: 0, top: 230, width: 1920, height: 780, overflow: 'hidden'}}>
            {Array.from({length: 14}, (_, i) => Array.from({length: 7}, (_, j) => {
              const x = W0.x + (i - 6) * 160, y = W0.y + (j - 3) * 150;
              return <div key={`${i}-${j}`} style={{position: 'absolute', left: x - 80, top: y - 75 - 230, width: 160, height: 150, background: 'rgba(22,24,29,0.92)'}}><Hole x={80} y={75} w={120} h={110} ks={[0]} sym /></div>;
            }))}
          </div>
        )}
        <Tx x={W0.x} y={W0.y + 62} s={24} c={C.gold} w={800} a="c" mono style={{background: rgba(C.bg, 0.9), padding: '0 8px', borderRadius: 6}}>row 1</Tx>
      </div> : null}
      {wallOn ? <>
        <Pill x={960} y={340} a="c" s={52} c={C.green} at="16.8s" bg={0.3}><Mx t="I′ = 0" /></Pill>
        <Tx x={960} y={440} s={40} c={C.text} w={800} a="c" at="17.84s" style={{background: rgba(C.bg, 0.92), padding: '6px 22px', borderRadius: 12}}>best possible score</Tx>
        <Tx x={960} y={930} s={30} c={C.dim} w={600} a="c" at="12.0s" d={20} style={{background: rgba(C.bg, 0.92), padding: '6px 22px', borderRadius: 12}}>split on the row number: one pigeonhole per row, each pure</Tx>
      </> : null}
      {/* the six real pigeonholes, and a new letter */}
      {S.on('20.32s') ? <>
        {ROWS.map((r, i) => <Hole key={i} x={560 + i * 160} y={400} w={120} h={110} ks={[r.k]} o={six} label={`row ${i + 1}`} />)}
        {S.on('21.44s') ? <div style={{position: 'absolute', left: lerp(1900, 1530, nl) - 60, top: 400 - 40, width: 120, height: 80, background: PAPER, border: `2px solid ${PAPER2}`, borderRadius: 6, opacity: S.lin('21.44s', 6),
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: INK, fontFamily: MONO, fontSize: 24, fontWeight: 800, transform: `rotate(${S.on('22.72s') ? 6 * Math.sin(S.lin('22.72s', 30) * Math.PI * 2) : 0}deg)`}}>row 7</div> : null}
        <Tx x={1530} y={290} s={60} c={C.red} w={800} a="c" at="22.72s">?</Tx>
        <Tx x={1530} y={460} s={28} c={C.red} w={700} a="c" at="22.72s">no pigeonhole</Tx>
        {S.on('29.2s') ? ROWS.map((r, i) => <div key={'t' + i} style={{position: 'absolute', left: 560 + i * 160 + 28, top: 340, width: 50, height: 28, opacity: S.lin('29.2s', 6, i * 2), background: rgba(C.red, 0.85), borderRadius: 5, color: C.bg, fontFamily: FONT, fontSize: 18, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(-8deg)'}}>cost</div>) : null}
        <Tx x={960} y={566} s={32} c={C.text} w={700} a="c" at="29.2s">penalise the number of branches</Tx>
        <Tx x={960} y={660} s={46} c={C.text} w={600} a="c" at="32.64s" style={{fontStyle: 'italic'}}>
          <span style={{fontStyle: 'normal', color: C.dim, fontSize: 36}}>gain ratio = </span>
          <Frac s={1} n={<Mx t="I_m − I′_m" />} d={<span style={{borderBottom: S.on('36.64s') ? `4px solid ${C.gold}` : '4px solid transparent', paddingBottom: 4}}><Mx t="−Σ_j (N_mj / N_m) log_2(N_mj / N_m)" /></span>} />
        </Tx>
        <Tx x={960} y={900} s={32} c={C.gold} w={700} a="c" at="36.64s">how evenly the split scatters the data</Tx>
        <Tx x={1700} y={940} s={24} c={C.dim} w={600} a="c" at="32.64s">C4.5, for example</Tx>
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- F16 Noise, and when to stop (zigzag)
const PP = {x: 110, y: 290, s: 600};
const NINE: [number, number][] = [[0.22, 0.3], [0.38, 0.22], [0.55, 0.28], [0.3, 0.45], [0.5, 0.5], [0.68, 0.42], [0.25, 0.66], [0.45, 0.72], [0.66, 0.65]];
const SQ: [number, number] = [0.58, 0.56];
const NEWP: [number, number] = [0.6, 0.61];
const IMPS = [0.95, 0.8, 0.62, 0.47, 0.35, 0.22, 0.12];
type TN = {id: number; x: number; y: number; par: number; kids: (number | [number, number])[]};
const TN0: TN[] = [
  {id: 0, x: 1340, y: 330, par: -1, kids: [1, 2]},
  {id: 1, x: 1110, y: 460, par: 0, kids: [3, [1210, 590]]},
  {id: 2, x: 1570, y: 460, par: 0, kids: [[1470, 590], 4]},
  {id: 3, x: 1000, y: 590, par: 1, kids: [5, [1090, 720]]},
  {id: 4, x: 1670, y: 590, par: 2, kids: [[1580, 720], 6]},
  {id: 5, x: 920, y: 720, par: 3, kids: [[860, 850], [980, 850]]},
  {id: 6, x: 1740, y: 720, par: 4, kids: [[1680, 850], [1800, 850]]},
];
export const F16: React.FC = () => {
  const S = useS();
  const P = (p: [number, number]): [number, number] => [PP.x + p[0] * PP.s, PP.y + p[1] * PP.s];
  const box = {x: P(SQ)[0] - 34, y: P(SQ)[1] - 30, w: 68, h: 64};
  const cuts = S.lin('6.8s', 14);
  const zzOn = S.on('9.84s') && !S.on('9.84s', 36);
  const zzT = S.lin('9.84s', 36);
  const amp = Math.max(0.5, 10 * Math.sin(zzT * Math.PI));
  // θ over the node impurities
  const th = S.on('26.4s') ? kf(S.f, [S.at('26.4s'), S.at('26.4s', 30)], [0.08, 0.9]) : S.on('19.12s') ? kf(S.f, [S.at('19.12s'), S.at('19.12s', 30)], [0.4, 0.08]) : 0.4;
  const s1 = S.on('s1') ? S.lin('s1', 12) : 0;
  const part2 = s1 * (1 - S.lin('s2', 12));
  const leafy = S.lin('14.12s', 12);
  const inner = (i: number): number => { const n = TN0[i]; const own = clamp01((IMPS[i] - th) / 0.05 + 0.5); return n.par < 0 ? own : Math.min(own, inner(n.par)); };
  const shown = (i: number): number => TN0[i].par < 0 ? 1 : inner(TN0[i].par);
  const boxVis = S.on('s1') ? (S.on('14.12s') ? inner(6) : 1) : 1;
  const AX = {x: 830, y0: 330, y1: 850};
  const ay = (v: number) => AX.y1 - v * (AX.y1 - AX.y0);
  const leafN = TN0.reduce((a, n, i) => a + (inner(i) > 0.5 ? 1 : 0), 0) + 1;
  const big = S.ease('33.2s', 16);
  return (
    <>
      <H color={C.red}>Noise, and when to stop</H>
      <Svg>
        <rect x={PP.x} y={PP.y} width={PP.s} height={PP.s} rx={6} fill={rgba(C.panel, 0.55)} stroke={C.line} strokeWidth={2} />
        {NINE.map((p, i) => <Mark key={i} x={P(p)[0]} y={P(p)[1]} k={0} r={14} o={S.lin(0, 10, i)} />)}
        {S.on('4.08s') ? <g transform={`translate(0 ${(1 - S.sp('4.08s')) * -120})`}><Mark x={P(SQ)[0]} y={P(SQ)[1]} k={1} r={14} /></g> : null}
        {cuts > 0 && boxVis > 0.01 && !zzOn ? <g opacity={boxVis}>
          <line x1={box.x} y1={box.y - 40 * (1 - cuts)} x2={box.x} y2={box.y + box.h * cuts} stroke={C.red} strokeWidth={3} />
          <line x1={box.x + box.w} y1={box.y} x2={box.x + box.w} y2={box.y + box.h * S.lin('6.8s', 14, 4)} stroke={C.red} strokeWidth={3} />
          <line x1={box.x} y1={box.y} x2={box.x + box.w * S.lin('6.8s', 14, 8)} y2={box.y} stroke={C.red} strokeWidth={3} />
          <line x1={box.x} y1={box.y + box.h} x2={box.x + box.w * S.lin('6.8s', 14, 12)} y2={box.y + box.h} stroke={C.red} strokeWidth={3} />
          <rect x={box.x} y={box.y} width={box.w} height={box.h} fill={rgba(C.red, 0.12 * S.lin('6.8s', 8, 16))} />
        </g> : null}
        {S.on('8.96s') && boxVis > 0.01 ? <g transform={`translate(0 ${(1 - S.sp('8.96s')) * -100})`} opacity={boxVis * (S.on('s1') ? 1 - S.lin('14.12s', 10) * 0 : 1)}><Mark x={P(NEWP)[0] + 14} y={P(NEWP)[1] + 10} k={0} r={10} c={C.text} fill={0.15} /></g> : null}
      </Svg>
      {zzOn ? (
        <Fx x={box.x - 20} y={box.y - 20} w={box.w + 40} h={box.h + 40} effects={[zigzag({colors: ['#ff6b6b', '#2a1418'], thickness: 6, gap: 0, amplitude: amp, wavelength: 26, angle: 0, offset: S.f * 3, maskToSourceAlpha: true} as any)]}>
          <div style={{position: 'absolute', left: 20, top: 20, width: box.w, height: box.h, background: '#1a1216', boxShadow: `inset 0 0 0 4px ${C.red}`}} />
        </Fx>
      ) : null}
      {zzOn ? <Svg><Mark x={P(SQ)[0]} y={P(SQ)[1]} k={1} r={14} /><Mark x={P(NEWP)[0] + 14} y={P(NEWP)[1] + 10} k={0} r={10} c={C.text} fill={0.15} /></Svg> : null}
      <Tx x={box.x + box.w + 12} y={box.y - 44} s={26} c={C.gold} w={700} at="4.08s" out="s1">mislabelled</Tx>
      <Tx x={box.x + box.w + 30} y={box.y + box.h + 14} s={28} c={C.red} w={800} at="8.96s" out="s1">answered <Ic k={1} s={0.8} /></Tx>
      <Illus x={PP.x} y={PP.y + PP.s + 16} />
      {/* s1: θ across the node impurities, and the tree it allows */}
      {part2 > 0 ? <div style={{opacity: part2}}>
        <Svg>
          <line x1={AX.x} y1={AX.y1} x2={AX.x} y2={AX.y0 - 10} stroke={C.slate} strokeWidth={3} />
          {IMPS.map((v, i) => { const lf = inner(i) < 0.5 && leafy > 0; return <g key={i}>
            <line x1={AX.x - 14} y1={ay(v)} x2={AX.x + 14} y2={ay(v)} stroke={lf ? C.green : C.violet} strokeWidth={4} />
            <circle cx={AX.x + 30} cy={ay(v)} r={8} fill={lf ? C.green : C.violet} />
          </g>; })}
          <line x1={AX.x - 50} y1={ay(th)} x2={AX.x + 60} y2={ay(th)} stroke={C.violet} strokeWidth={5} />
          {TN0.map((n, i) => n.par >= 0 && shown(i) > 0.01 ? <Edge key={'e' + i} x1={TN0[n.par].x} y1={TN0[n.par].y + 20} x2={n.x} y2={n.y - 20} o={shown(i)} /> : null)}
          {TN0.map((n, i) => inner(i) > 0.01 ? n.kids.map((k, j) => Array.isArray(k) ? <Edge key={`l${i}${j}`} x1={n.x} y1={n.y + 20} x2={k[0]} y2={k[1] - 18} o={inner(i)} /> : null) : null)}
          {TN0.map((n, i) => {
            const iv = inner(i), sh = shown(i);
            if (sh <= 0.01) return null;
            return <g key={'n' + i} opacity={sh}>
              {iv > 0.01 ? <ellipse cx={n.x} cy={n.y} rx={36} ry={22} fill={rgba(C.violet, 0.3)} stroke={C.violet} strokeWidth={3} opacity={iv} /> : null}
              {iv < 0.99 ? <rect x={n.x - 18} y={n.y - 18} width={36} height={36} rx={6} fill={rgba(C.green, 0.2)} stroke={C.green} strokeWidth={3} opacity={1 - iv} /> : null}
            </g>;
          })}
          {TN0.map((n, i) => inner(i) > 0.01 ? n.kids.map((k, j) => Array.isArray(k) ? <rect key={`k${i}${j}`} x={k[0] - 18} y={k[1] - 18} width={36} height={36} rx={6} fill={rgba(C.green, 0.2)} stroke={C.green} strokeWidth={3} opacity={inner(i)} /> : null) : null)}
        </Svg>
        <Tx x={AX.x} y={AX.y0 - 52} s={26} c={C.dim} w={600} a="c">node impurity</Tx>
        <Tx x={AX.x + 68} y={ay(th)} s={34} c={C.violet} w={800} mid style={{fontStyle: 'italic'}}>θ</Tx>
        <Tx x={1340} y={250} s={28} c={C.dim} w={600} a="c">{`the tree: ${leafN} leaves`}</Tx>
        <Tx x={960} y={940} s={30} c={C.text} w={600} a="c" at="11.04s" d={6} out="19.12s">stop splitting a node once its impurity is below <span style={{color: C.violet, fontStyle: 'italic'}}>θ</span>: the complexity knob</Tx>
        <Tx x={960} y={940} s={34} c={C.red} w={800} a="c" at="25.2s" out="26.4s">small θ: low bias, high variance</Tx>
        <Tx x={960} y={940} s={34} c={C.gold} w={800} a="c" at="29.52s">large θ: steadier, but rougher</Tx>
        <Illus x={1660} y={150} at="s1" />
      </div> : null}
      {/* s2: store the proportions */}
      {S.on('s2') ? <>
        <div style={{position: 'absolute', left: 1040 + (1 - big) * 100, top: 420, width: 520 - (1 - big) * 200, height: 170, opacity: S.lin('s2', 10, 8), borderRadius: 16, border: `4px solid ${C.green}`, background: rgba(C.green, 0.1), overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${90 * big}%`, background: rgba(C.blue, 0.55)}} />
          <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: `${10 * big}%`, background: rgba(C.gold, 0.7)}} />
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 70, opacity: 1 - S.lin('35.04s', 10)}}><Ic k={0} s={0.9} /></div>
        </div>
        <Tx x={1300} y={616} s={40} c={C.text} w={800} a="c" at="33.2s" mono><Ic k={0} s={0.7} /> 0.9 · <Ic k={1} s={0.7} /> 0.1</Tx>
        <Tx x={1300} y={370} s={30} c={C.dim} w={600} a="c" at="s2" d={8}>the merged leaf: 9 <Ic k={0} s={0.7} />, 1 <Ic k={1} s={0.7} /></Tx>
        <Tx x={1300} y={720} s={32} c={C.green} w={700} a="c" at="35.04s">store the class proportions, not just the label</Tx>
      </> : null}
    </>
  );
};
