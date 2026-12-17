// Scenes for section 2: Many classes
import React from 'react';
import {gridlines} from '@remotion/effects/gridlines';
import {C, DIGIT, FONT, MONO, H, Svg, Ring, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {D, Lbl, Txt, Mx, mx, Frac, ellipseD, lerp, clamp01, rnd, DEG, V2} from '../motifs';

// ---------------------------------------------------------------- F06 More than two classes
const CL3 = [
  {c: C.blue, m: [300, 420] as V2, a: 110, b: 52, ang: 20, n: 50, lab: '*m*_1'},
  {c: C.gold, m: [720, 470] as V2, a: 100, b: 46, ang: -30, n: 30, lab: '*m*_2'},
  {c: C.lilac, m: [470, 800] as V2, a: 105, b: 50, ang: 70, n: 20, lab: '*m*_3'},
];
const MALL: V2 = [(50 * 300 + 30 * 720 + 20 * 470) / 100, (50 * 420 + 30 * 470 + 20 * 800) / 100];
const ptsOf = (k: number) => Array.from({length: 22}, (_, i) => {
  const c = CL3[k];
  const u = (rnd(`u${k}_${i}`) + rnd(`v${k}_${i}`) - 1) * c.a * 0.95, v = (rnd(`w${k}_${i}`) + rnd(`x${k}_${i}`) - 1) * c.b * 0.95;
  const r = -c.ang * DEG;
  return [c.m[0] + Math.cos(r) * u - Math.sin(r) * v, c.m[1] + Math.sin(r) * u + Math.cos(r) * v] as V2;
});
const PTS3 = [0, 1, 2].map(ptsOf);
const FIL = Array.from({length: 54}, (_, i) => ({x: 160 + rnd('fx' + i) * 700, y: 330 + rnd('fy' + i) * 560, a: rnd('fa' + i) * 180, run: i % 3, k: Math.floor(i / 3)}));
export const F06: React.FC = () => {
  const S = useS();
  const s2 = S.lin('s2', 14);
  const leftO = 1 - s2;
  const lift = S.ease('8.48s', 26);
  const SWC: V2 = [1120, 600];
  const one = S.lin('10.8s', 10, -8);
  const runs = S.ease('18.44s', 30);
  const thick = S.ease('20.48s', 14);
  // s2 pieces
  const pass = S.ease('26.0s', 40);
  const det = S.ease('30.28s', 16), prod = S.ease('31.56s', 22);
  const stack = S.ease('36.72s', 22);
  const ring = S.ease('48.16s', 12);
  const tileX = lerp(1060, 1500, pass);
  const tileS = pass < 0.5 ? 100 : lerp(100, 56, clamp01((pass - 0.5) * 2));
  const WX = 1260;
  return (
    <>
      <H color={C.lilac}>More than two classes</H>
      <Svg>
        <g opacity={leftO}>
          {PTS3.map((ps, k) => ps.map((p, i) => <circle key={k + '_' + i} cx={p[0]} cy={p[1]} r={7} fill={CL3[k].c} opacity={S.on('s1') ? 0.45 : 0.85} />))}
          {CL3.map((c, k) => <g key={'m' + k}><circle cx={c.m[0]} cy={c.m[1]} r={9} fill={C.bg} stroke={c.c} strokeWidth={4} /></g>)}
          {/* scatter outlines: lift off, slide to one centre, stack into S_W */}
          {CL3.map((c, k) => {
            const x = lerp(c.m[0], SWC[0], lift), y = lerp(c.m[1], SWC[1], lift);
            return <path key={'e' + k} d={ellipseD(x, y, c.a * 1.25, c.b * 1.35, c.ang)} fill="none" stroke={c.c} strokeWidth={3} strokeDasharray={lift > 0 ? '8 6' : undefined} opacity={0.9 * (1 - one)} />;
          })}
          {one > 0 ? <path d={ellipseD(SWC[0], SWC[1], 150, 95, 20)} fill={rgba(C.lilac, 0.1)} stroke={C.lilac} strokeWidth={4} opacity={one} /> : null}
          {/* filings: scattered, then lined up from the overall mean to each class mean */}
          {S.on('15.92s') ? FIL.map((f, i) => {
            const c = CL3[f.run];
            const t = clamp01((S.f - S.at('18.44s') - i * 0.35) / 22);
            const e = t * t * (3 - 2 * t);
            const fr = (f.k + 0.5) / 18;
            const tx = lerp(MALL[0], c.m[0], fr), ty = lerp(MALL[1], c.m[1], fr);
            const ta = Math.atan2(c.m[1] - MALL[1], c.m[0] - MALL[0]) / DEG;
            const x = lerp(f.x, tx, e), y = lerp(f.y, ty, e), a = lerp(f.a, ta, e);
            const w = lerp(3, (c.n / 50) * 9 + 2, thick);
            const col = e > 0.98 ? c.c : '#7d838f';
            return <line key={i} x1={x - Math.cos(a * DEG) * 14} y1={y - Math.sin(a * DEG) * 14} x2={x + Math.cos(a * DEG) * 14} y2={y + Math.sin(a * DEG) * 14} stroke={col} strokeWidth={w} strokeLinecap="round" opacity={S.lin('15.92s', 10)} />;
          }) : null}
          {S.on('15.92s') ? <circle cx={MALL[0]} cy={MALL[1]} r={16 * S.sp('15.92s')} fill={C.green} stroke={C.bg} strokeWidth={3} /> : null}
          {void runs}
        </g>
        {/* W, a tall thin block */}
        {S.on('3.6s') ? <g opacity={S.lin('3.6s', 10) * (1 - 0.7 * stack)}>
          <rect x={WX} y={250} width={64} height={250} rx={8} fill={rgba(C.lilac, 0.25)} stroke={C.lilac} strokeWidth={3} />
        </g> : null}
        {/* s2: tiles through W */}
        {S.on('26.0s') ? [0, 1].map(k => {
          const y = k === 0 ? 300 : 420;
          const o = clamp01(S.lin('26.0s', 8)) * (1 - stack * 0.7);
          const hidden = tileX + tileS / 2 > WX && tileX - tileS / 2 < WX + 64;
          return <g key={k} opacity={o}>
            <rect x={tileX - tileS / 2} y={y - tileS / 2} width={tileS} height={tileS} rx={8} fill={rgba(C.lilac, hidden ? 0.15 : 0.3)} stroke={C.lilac} strokeWidth={3} />
          </g>;
        }) : null}
        {/* determinant: an ellipse whose axes swing into a rectangle */}
        {S.on('30.28s') ? (() => {
          const cx = 480, cy = 560, a = 230, b = 95, ang = 25;
          const r = -ang * DEG * (1 - prod);
          const e = det * (1 - prod);
          const ux = Math.cos(r), uy = Math.sin(r);
          const sc = lerp(1, 0.5, stack);
          const ox = lerp(cx, 560, stack), oy = lerp(cy, 690, stack);
          return <g opacity={det} transform={`translate(${ox} ${oy}) scale(${sc}) translate(${-cx} ${-cy})`}>
            {e > 0 ? <path d={ellipseD(cx, cy, a, b, ang * (1 - prod))} fill={rgba(C.lilac, 0.12 * e)} stroke={C.lilac} strokeWidth={4} opacity={e} /> : null}
            <line x1={cx - ux * a * (1 - prod)} y1={cy - uy * a * (1 - prod)} x2={cx + ux * a * (1 - prod) + 0} y2={cy + uy * a * (1 - prod)} stroke={C.text} strokeWidth={4} opacity={1 - prod} />
            {prod > 0 ? <rect x={cx - a} y={cy - b} width={2 * a} height={2 * b} fill={rgba(C.lilac, 0.25 * prod)} stroke={C.lilac} strokeWidth={4} opacity={prod} /> : null}
          </g>;
        })() : null}
        {S.on('36.72s') ? <g opacity={stack}>
          <rect x={560 - 200} y={420} width={400} height={170} fill={rgba(C.lilac, 0.25)} stroke={C.lilac} strokeWidth={3} />
          <line x1={330} y1={620} x2={790} y2={620} stroke={C.text} strokeWidth={4} />
        </g> : null}
      </Svg>
      <Illus x={120} y={250} t="illustration" />
      {CL3.map((c, k) => <Lbl key={k} x={c.m[0] + 16} y={c.m[1] - 50} s={32} w={700} mono c={c.c} o={leftO}>{c.lab}</Lbl>)}
      <Lbl at="3.6s" x={1340} y={330} s={44} w={700} mono c={C.lilac}>W</Lbl>
      <Lbl at="3.6s" d={4} x={1340} y={390} s={28} w={600} c={C.dim}>d × k</Lbl>
      <Lbl at="10.8s" x={SWC[0] - 130} y={SWC[1] + 120} s={38} w={500} mono c={C.lilac} out="s2">{'S_W = Σ_iS_i'}</Lbl>
      <Lbl at="15.92s" x={MALL[0] + 22} y={MALL[1] + 10} s={34} w={700} mono c={C.green} o={leftO}>*m*</Lbl>
      {S.on('20.48s') ? CL3.map((c, k) => { const [fx, fy] = [[300, 486], [560, 502], [494, 630]][k]; return <Txt key={'n' + k} x={fx} y={fy} s={28} w={700} mono c={c.c} o={S.lin('20.48s', 10) * leftO}>{`N = ${c.n}`}</Txt>; }) : null}
      <Illus x={120} y={292} t="for example: 50, 30, 20" at="20.48s" />
      <Lbl at="20.48s" d={6} x={920} y={850} s={36} w={500} mono c={C.text} out="s2">{'S_B = Σ_iN_i(*m*_i − *m*)(*m*_i − *m*)^T'}</Lbl>
      {/* s2 labels */}
      <Lbl at="26.0s" out="36.72s" x={1000} y={280} s={28} w={700} mono c={C.lilac} o={1 - pass}>S_B</Lbl>
      <Lbl at="26.0s" out="36.72s" x={1000} y={400} s={28} w={700} mono c={C.lilac} o={1 - pass}>S_W</Lbl>
      <Lbl at="26.0s" d={30} out="36.72s" x={1540} y={282} s={30} w={600} mono c={C.lilac}>W^TS_BW</Lbl>
      <Lbl at="26.0s" d={30} out="36.72s" x={1540} y={402} s={30} w={600} mono c={C.lilac}>W^TS_WW</Lbl>
      <Lbl at="26.0s" d={34} out="36.72s" x={1540} y={470} s={26} w={600} c={C.dim}>k × k</Lbl>
      <Lbl at="31.56s" d={10} out="36.72s" x={250} y={690} s={36} w={600} mono c={C.text}>|·| = λ_1λ_2</Lbl>
      <Lbl at="31.56s" d={16} out="36.72s" x={600} y={694} s={30} w={600} c={C.lilac}>spread</Lbl>
      <Lbl at="31.56s" d={10} out="36.72s" x={260} y={570} s={30} w={600} mono c={C.text}>λ_2</Lbl>
      <Lbl at="31.56s" d={10} out="36.72s" x={460} y={410} s={30} w={600} mono c={C.text}>λ_1</Lbl>
      <Lbl at="36.72s" d={10} x={860} y={566} s={44} w={500} mono c={C.text}><Frac n={<Mx t="|W^TS_BW|" />} d={<Mx t="|W^TS_WW|" />} /></Lbl>
      <Lbl at="36.72s" d={10} x={860} y={490} s={30} w={600} c={C.dim}>maximise</Lbl>
      <Lbl at="43.72s" x={160} y={860} s={46} w={600} mono c={C.green}>{'eigenvectors of S_W^{−1}S_B'}</Lbl>
      <Lbl at="48.16s" x={1100} y={866} s={40} w={500} mono c={C.text}>λ_1 ≥ λ_2 ≥ λ_3 ≥ …</Lbl>
      {ring > 0 ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><rect x={1084} y={852} width={220} height={78} rx={39} fill="none" stroke={C.green} strokeWidth={4} opacity={ring} /></svg> : null}
      <Lbl at="48.16s" d={4} x={1100} y={940} s={28} w={600} c={C.green}>the largest</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F07 Your turn: how many dimensions?
const N: number[] = D.digN;
const MM: V2[] = D.digMeanLDA;
const FC: V2 = [440, 640];
const SK = 100;
const NB = N.reduce((a, b) => a + b, 0) / 10;
const VEC = MM.map((m, i) => [m[0] * SK * N[i] / NB * 1.15, -m[1] * SK * N[i] / NB * 1.15] as V2);
const ORD = VEC.map((v, i) => [Math.atan2(v[1], v[0]), i] as [number, number]).sort((a, b) => a[0] - b[0]).map(r => r[1]);
const LOOP = (() => {
  const pts: V2[] = [[0, 0]];
  ORD.forEach(i => { const p = pts[pts.length - 1]; pts.push([p[0] + VEC[i][0], p[1] + VEC[i][1]]); });
  const cx = pts.slice(0, 10).reduce((s, p) => s + p[0], 0) / 10, cy = pts.slice(0, 10).reduce((s, p) => s + p[1], 0) / 10;
  return pts.map(p => [FC[0] + p[0] - cx, FC[1] + p[1] - cy] as V2);
})();
if (Math.hypot(LOOP[10][0] - LOOP[0][0], LOOP[10][1] - LOOP[0][1]) > 0.5) throw new Error('F07: the weighted offsets must close a loop');
const EIG: number[] = D.ldaDigEig;
const Arr: React.FC<{x1: number; y1: number; x2: number; y2: number; c: string; w?: number; o?: number; dash?: boolean}> = ({x1, y1, x2, y2, c, w = 5, o = 1, dash}) => {
  const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1);
  if (L < 2) return null;
  const hs = Math.min(18, L * 0.4);
  return <g opacity={o}>
    <line x1={x1} y1={y1} x2={x2 - Math.cos(a) * hs * 0.8} y2={y2 - Math.sin(a) * hs * 0.8} stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? '9 8' : undefined} />
    <polygon points={`0,0 ${-hs},${-hs * 0.5} ${-hs},${hs * 0.5}`} fill={c} transform={`translate(${x2} ${y2}) rotate(${a / DEG})`} />
  </g>;
};
export const F07: React.FC = () => {
  const S = useS();
  const fan = S.ease('7.76s', 20);
  const wgt = S.ease('9.68s', 14);
  const tenth = ORD[9];
  return (
    <>
      <H color={C.amber}>Your turn: how many dimensions?</H>
      <Lbl at="3.04s" x={120} y={240} s={42} w={500} mono c={C.text}>{'S_B = Σ_iN_i(*m*_i − *m*)(*m*_i − *m*)^T'}</Lbl>
      {S.on('5.04s') ? <Svg>{DIGIT.map((c, i) => {
        const o = S.lin('5.04s', 8, i * 2);
        return <g key={i} opacity={o}><rect x={1000 + i * 54} y={238} width={44} height={44} rx={6} fill={rgba(c, 0.25)} stroke={c} strokeWidth={2.5} />
          <line x1={1004 + i * 54} y1={278} x2={1040 + i * 54} y2={242} stroke={c} strokeWidth={2} opacity={0.7} /></g>;
      })}</Svg> : null}
      <Lbl at="5.04s" d={10} x={1000} y={292} s={24} w={600} c={C.dim}>ten rank-one tiles, one per digit</Lbl>
      <Svg>
        {S.on('7.76s') ? ORD.map((i, r) => {
          const v0 = [MM[i][0] * SK, -MM[i][1] * SK];
          const v = [lerp(v0[0], VEC[i][0], wgt), lerp(v0[1], VEC[i][1], wgt)];
          const t = clamp01((S.f - S.at('11.12s') - r * 1.6) / 9);
          const e = t * t * (3 - 2 * t);
          const x1 = lerp(FC[0], LOOP[r][0], e), y1 = lerp(FC[1], LOOP[r][1], e);
          const bright = S.on('27.48s') ? (i === tenth ? 0.5 : 1) : S.on('25.0s') ? 0.8 : 1;
          return <Arr key={i} x1={x1} y1={y1} x2={x1 + v[0] * fan} y2={y1 + v[1] * fan} c={DIGIT[i]} w={i === tenth && S.on('30.0s') ? 4 : 5} o={bright} dash={i === tenth && S.on('30.0s')} />;
        }) : null}
        {S.on('7.76s') && !S.on('11.12s') ? <circle cx={FC[0]} cy={FC[1]} r={9} fill={C.green} /> : null}
        {S.on('11.68s') ? <circle cx={LOOP[0][0]} cy={LOOP[0][1]} r={10} fill="none" stroke={C.green} strokeWidth={4} opacity={S.lin('11.68s', 8)} /> : null}
      </Svg>
      <Illus x={120} y={340} t="digits, first two LDA dimensions" at="7.76s" />
      <Lbl at="9.68s" x={120} y={384} s={28} w={600} mono c={C.dim}>{'× N_i'}</Lbl>
      <Lbl at="11.68s" x={FC[0]} y={LOOP.reduce((m, p) => Math.max(m, p[1]), 0) + 16} center width={600} s={34} w={600} mono c={C.green}>{'Σ_iN_i(*m*_i − *m*) = 0'}</Lbl>
      {/* the question card */}
      {S.on('14.8s') ? <div style={{position: 'absolute', left: 860, top: 400, width: 760, height: 210, borderRadius: 24, background: rgba(C.amber, 0.08), border: `2px solid ${rgba(C.amber, 0.6)}`, opacity: S.lin('14.8s', 10)}} /> : null}
      <Lbl at="14.8s" x={900} y={428} s={40} w={700} c={C.text}>Ten digit classes, 64 pixels.</Lbl>
      <Lbl at="17.76s" x={900} y={488} s={40} w={700} c={C.text}>At most how many dimensions</Lbl>
      <Lbl at="19.52s" x={900} y={540} s={40} w={700} c={C.text}>can LDA give?</Lbl>
      <Ring x={1760} y={160} />
      <Lbl at="25.0s" x={900} y={632} s={48} w={800} c={C.green}>nine: K − 1</Lbl>
      <Lbl at="30.0s" x={900} y={706} s={32} w={600} c={C.text}>the tenth is fixed by the other nine</Lbl>
      <Lbl at="33.0s" x={900} y={756} s={40} w={500} mono c={C.text}>rank S_B ≤ 9</Lbl>
      {/* eigenvalue strip */}
      {S.on('38.28s') ? <div style={{position: 'absolute', left: 860, top: 880, display: 'flex', gap: 8, opacity: S.lin('38.28s', 10)}}>
        {EIG.map((v, i) => {
          const o = i < 9 ? S.lin('41.4s', 6, i * 2) : S.lin('43.24s', 6);
          return <div key={i} style={{width: 84, height: 70, borderRadius: 10, border: `2px solid ${i < 9 ? rgba(C.green, 0.6) : rgba(C.red, 0.6)}`, background: C.panel, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 600, color: i < 9 ? C.green : C.red}}><span style={{opacity: o}}>{i < 9 ? (v + 1e-9).toFixed(2) : '0'}</span></div>;
        })}
      </div> : null}
      <Lbl at="38.28s" x={860} y={830} s={28} w={600} c={C.dim}>eigenvalues of <Mx t={'S_W^{−1}S_B'} /> on the digits</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F08 Digits, pulled apart
const PA = {x: 110, y: 236, w: 790, h: 520}, PB = {x: 990, y: 236, w: 760, h: 520};
const dxy = (p: typeof PA, v: number[]) => [p.x + p.w / 2 + v[0] * p.w * 0.17, p.y + p.h / 2 - v[1] * p.h * 0.2];
const AVG: number[] = D.digAvg;
const BLANK: number[] = D.digBlank;
export const F08: React.FC = () => {
  const S = useS();
  const s2 = S.lin('s2', 14);
  const top = 1 - s2;
  const IMG = {x: 690, y: 250, s: 480};
  const cs = IMG.s / 8;
  const gOn = S.on('35.04s') && !S.on('38.5s');
  const gp = S.lin('35.04s', 10) * (1 - S.lin('38.0s', 15));
  const cut = S.on('47.44s') ? lerp(61, 12, S.ease('47.44s', 34)) : 61;
  const bx = (d: number) => 160 + (d / 64) * 1600;
  return (
    <>
      <H color={C.gold}>Digits, pulled apart</H>
      {top > 0 ? <div style={{opacity: top}}>
        {/* seven more LDA axes, behind the right panel */}
        {S.on('23.2s') ? Array.from({length: 7}, (_, i) => 6 - i).map(i => (
          <div key={i} style={{position: 'absolute', left: PB.x + 6 + i * 4 * S.ease('23.2s', 16), top: PB.y - 10 - i * 9 * S.ease('23.2s', 16), width: PB.w, height: PB.h, borderRadius: 18, border: `2px solid ${rgba(C.gold, 0.35)}`, background: rgba(C.panel, 0.9), opacity: 0.8}}>
            <div style={{position: 'absolute', right: 10, top: 2, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: rgba(C.gold, 0.8)}}>{i + 3}</div>
          </div>
        )) : null}
        <div style={{position: 'absolute', left: PA.x, top: PA.y, width: PA.w, height: PA.h, borderRadius: 18, border: `2px solid ${C.line}`, background: rgba(C.panel, 0.75)}} />
        {S.on('7.52s') ? <div style={{position: 'absolute', left: PB.x, top: PB.y, width: PB.w, height: PB.h, borderRadius: 18, border: `2px solid ${C.line}`, background: C.panel, opacity: S.lin('7.52s', 8)}} /> : null}
        <Svg>
          <line x1={PA.x + 30} y1={PA.y + PA.h / 2} x2={PA.x + PA.w - 30} y2={PA.y + PA.h / 2} stroke={C.line} strokeWidth={2} />
          <line x1={PA.x + PA.w / 2} y1={PA.y + 24} x2={PA.x + PA.w / 2} y2={PA.y + PA.h - 24} stroke={C.line} strokeWidth={2} />
          {S.on('7.52s') ? <g opacity={S.lin('7.52s', 8)}>
            <line x1={PB.x + 30} y1={PB.y + PB.h / 2} x2={PB.x + PB.w - 30} y2={PB.y + PB.h / 2} stroke={C.line} strokeWidth={2} />
            <line x1={PB.x + PB.w / 2} y1={PB.y + 24} x2={PB.x + PB.w / 2} y2={PB.y + PB.h - 24} stroke={C.line} strokeWidth={2} />
          </g> : null}
          {(D.digPCA as number[][]).map((p, i) => {
            const q = dxy(PA, p), r = dxy(PB, D.digLDA[i]);
            const k = p[2];
            const o = S.lin('0.6s', 6, i * 0.25);
            const t = S.ease('7.84s', 24, k * 4);
            const fly = t > 0;
            return <g key={i}>
              <text x={q[0]} y={q[1] + 9} textAnchor="middle" fill={DIGIT[k]} fontFamily={MONO} fontWeight={700} fontSize={26} opacity={o * (fly ? 0.3 : 1)}>{k}</text>
              {fly ? <text x={lerp(q[0], r[0], t)} y={lerp(q[1], r[1], t) + 9} textAnchor="middle" fill={DIGIT[k]} fontFamily={MONO} fontWeight={700} fontSize={26}>{k}</text> : null}
            </g>;
          })}
        </Svg>
        <Lbl at="0.6s" x={PA.x + PA.w / 2} y={PA.y + 14} center width={600} s={28} w={700} c={C.cyan}>two principal components</Lbl>
        <Lbl at="12.16s" x={PB.x + PB.w / 2} y={PB.y + 14} center width={600} s={28} w={700} c={C.gold}>two LDA dimensions</Lbl>
        <Lbl at="6.08s" x={PA.x + PA.w / 2} y={PA.y + PA.h + 14} center width={790} s={28} w={600} c={C.dim}>labels not used: the colours are for us</Lbl>
        <Lbl at="18.24s" x={PA.x + PA.w / 2} y={PA.y + PA.h + 62} center width={400} s={56} w={700} mono c={C.cyan}>62 %</Lbl>
        <Lbl at="20.88s" x={PB.x + PB.w / 2} y={PB.y + PB.h + 62} center width={400} s={56} w={700} mono c={C.green}>70 %</Lbl>
        <Lbl at="20.88s" d={6} x={960} y={PA.y + PA.h + 150} center width={1000} s={30} w={600} c={C.text}>nearest mean, 2-D, all 1,797 digits</Lbl>
        <Lbl at="23.2s" d={8} x={PB.x + PB.w} y={PB.y + PB.h + 14} right width={600} s={28} w={600} c={C.gold}>+ seven more LDA dimensions</Lbl>
      </div> : null}
      {/* s2: the singular S_W */}
      <Lbl at="29.44s" x={150} y={300} s={80} w={500} mono c={C.lilac}>{'S_W^{−1}'}</Lbl>
      {S.on('32.48s') ? <Svg><line x1={262} y1={360} x2={322} y2={300} stroke={C.red} strokeWidth={7} strokeLinecap="round" opacity={S.lin('32.48s', 8)} /></Svg> : null}
      <Lbl at="32.48s" x={150} y={420} s={32} w={700} c={C.red}>doesn't exist</Lbl>
      {S.on('33.76s') ? (
        <div style={{opacity: S.lin('33.76s', 12)}}>
          <Fx x={IMG.x} y={IMG.y} w={IMG.s} h={IMG.s} effects={gOn && gp > 0 ? [gridlines({gridSize: cs, lineWidth: Math.max(0, 3 * gp), lineColor: '#5fd3e0', offsetX: 0, offsetY: 0})] : []}>
            <svg width={IMG.s} height={IMG.s} style={{position: 'absolute', left: 0, top: 0}}>
              <rect x={0} y={0} width={IMG.s} height={IMG.s} fill="#0e1014" />
              {AVG.map((v, i) => <rect key={i} x={(i % 8) * cs} y={Math.floor(i / 8) * cs} width={cs} height={cs} fill={`rgba(201,206,214,${(v / 16).toFixed(3)})`} />)}
            </svg>
          </Fx>
        </div>
      ) : null}
      <Lbl at="33.76s" x={IMG.x + IMG.s / 2} y={IMG.y + IMG.s + 10} center width={600} s={26} w={600} c={C.dim}>the average of all 1,797 images</Lbl>
      {S.on('35.72s') ? <Svg>{BLANK.map(b => <rect key={b} x={IMG.x + (b % 8) * cs + 3} y={IMG.y + Math.floor(b / 8) * cs + 3} width={cs - 6} height={cs - 6} fill="none" stroke={C.red} strokeWidth={5} opacity={S.lin('35.72s', 8)} />)}</Svg> : null}
      <Lbl at="35.72s" x={1240} y={300} s={30} w={600} c={C.red}>3 pixels: 0 in every image</Lbl>
      <Lbl at="38.08s" x={1240} y={380} s={40} w={500} mono c={C.text}>S_W: rank 61 of 64</Lbl>
      <Lbl at="38.08s" d={4} x={1240} y={440} s={36} w={700} c={C.red}>singular</Lbl>
      {/* the 64-dimension bar */}
      {S.on('40.96s') ? <Svg>
        <g opacity={S.lin('40.96s', 10)}>
          <rect x={bx(0)} y={830} width={bx(64) - bx(0)} height={36} rx={8} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={2} />
          <rect x={bx(0)} y={830} width={bx(cut) - bx(0)} height={36} rx={8} fill={rgba(C.cyan, 0.3)} />
          <line x1={bx(cut)} y1={812} x2={bx(cut)} y2={884} stroke={C.cyan} strokeWidth={5} />
          <line x1={bx(9)} y1={822} x2={bx(9)} y2={874} stroke={C.gold} strokeWidth={4} />
        </g>
        {(() => { const t = S.ease('40.96s', 20, 8); const red = S.lin('48.84s', 10); const col = red > 0 ? C.red : C.gold; const x2 = bx(9), x1 = bx(cut); return t > 0 && x1 - x2 > 6 ? <g>
          <line x1={x1} y1={920} x2={lerp(x1, x2 + 16, t)} y2={920} stroke={col} strokeWidth={5} />
          <polygon points={`${lerp(x1, x2, t)},920 ${lerp(x1, x2, t) + 18},910 ${lerp(x1, x2, t) + 18},930`} fill={col} opacity={t} />
        </g> : null; })()}
      </Svg> : null}
      <Lbl at="40.96s" x={bx(0)} y={782} s={26} w={600} c={C.dim}>64 pixel dimensions</Lbl>
      <Illus x={bx(64) - 170} y={786} t="illustration" at="40.96s" />
      {S.on('40.96s') ? <Txt x={bx(cut) - 70} y={888} s={26} w={700} c={C.cyan} o={S.lin('40.96s', 10)}>PCA first</Txt> : null}
      <Lbl at="40.96s" d={10} x={bx(9) - 40} y={940} s={28} w={700} c={S.on('48.84s') ? C.red : C.gold}>{`LDA → 9`}</Lbl>
      <Lbl at="48.84s" x={bx(cut) + 30} y={940} s={30} w={700} c={C.red}>not too far</Lbl>
    </>
  );
};
void FONT; void mx;
