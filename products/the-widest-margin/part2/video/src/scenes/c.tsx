// Chapter 3: kernels built for the application.
import React from 'react';
import {pattern} from '@remotion/effects/pattern';
import {uvTranslate} from '@remotion/effects/translate';
import {C, FONT, MONO, In, T, H, Svg, Chip, rgba, useS} from '../kit';
import {
  Fx, Illus, Lbl, Txt, P, lerp, clamp01, type V2,
  DOC1, DOC2, STOP, SHARED, GENE_A, GENE_B, GENE_AL, TEMPLATES, TEMPLATE_SCORES, align, PG_N, PG_E, PG_A, PG_B, PG_PATHS,
} from './_shared';

// ---------------------------------------------------------------- S0301 Similarity is knowledge (pattern)
const VOCAB = ['kernel', 'similarity', 'documents', 'words', 'graph', 'tree', 'string', 'model'];
const VEC = [DOC1, DOC2].map(d => VOCAB.map(w => (d.includes(w) ? 1 : 0)));
const VDOT = VEC[0].reduce((s, v, i) => s + v * VEC[1][i], 0);
if (VDOT !== SHARED.length) throw new Error('bag of words dot product');
const WS = 36, wordW = (w: string) => Math.round(w.length * WS * 0.53 + 26);
const Motif: React.FC<{w: number; h: number}> = ({w, h}) => (
  <div style={{position: 'absolute', inset: 0, background: rgba(C.gold, 0.22), display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.gold}}>
    <svg width={w} height={h}><polygon points={`${w / 2},${h * 0.12} ${w / 2 + h * 0.38},${h / 2} ${w / 2},${h * 0.88} ${w / 2 - h * 0.38},${h / 2}`} fill={rgba(C.gold, 0.6)} /></svg>
  </div>
);
const Doc: React.FC<{words: string[]; x: number; n: number}> = ({words, x, n}) => {
  const S = useS();
  const pat = S.on('shared');
  return (
    <In at="docs" d={n * 8} x={x} y={370} w={820}>
      <div style={{width: 820, minHeight: 150, boxSizing: 'border-box', padding: '18px 22px', borderRadius: 18, background: C.panel, border: `3px solid ${C.slate}`, color: C.text}}>
        <div style={{fontFamily: FONT, fontSize: 22, color: C.dim, marginBottom: 8}}>{`D${n ? '₂' : '₁'}`}</div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: '8px 4px'}}>
          {words.map((w, i) => {
            const shared = SHARED.includes(w), stop = STOP.includes(w);
            const ww = wordW(w), hh = 52;
            return <div key={i} style={{position: 'relative', width: ww, height: hh}}>
              {shared && pat ? <Fx x={0} y={0} w={ww} h={hh} style={{borderRadius: 10, overflow: 'hidden', opacity: S.lin('shared', 12, 10 + n * 6)}}
                effects={[pattern({scale: 0.25, offsetU: S.f / 240})]}><Motif w={ww} h={hh} /></Fx> : null}
              <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: WS, fontWeight: shared && pat ? 800 : 500,
                color: stop && S.on('count', 60) ? rgba(C.dim, 0.45) : C.text}}>{w}</div>
            </div>;
          })}
        </div>
      </div>
    </In>
  );
};
export const S0301: React.FC = () => {
  const S = useS();
  const vecO = 1 - 0.75 * S.lin('count', 16, 10);
  const rule = S.ease('vocab', 50, 6);
  return (
    <>
      <H color={C.green}>Similarity is knowledge</H>
      <In at="sim" d={10} x={100} y={256} from="fade">
        <div style={{display: 'flex', gap: 16, alignItems: 'center', color: C.text}}>
          <T s={28} c={C.dim}>a kernel is a similarity:</T>
          <Chip color={C.green} size={26}>string kernels</Chip><Chip color={C.green} size={26}>tree kernels</Chip><Chip color={C.green} size={26}>graph kernels</Chip>
        </div>
      </In>
      <Doc words={DOC1} x={100} n={0} />
      <Doc words={DOC2} x={1000} n={1} />
      <Illus at="docs" x={1660} y={330} t="sentences ours" />
      {S.on('docs', 60) ? <div style={{position: 'absolute', left: 100, top: 630, opacity: S.lin('docs', 12, 60) * vecO, color: C.text}}>
        <div style={{display: 'flex', marginLeft: 70}}>{VOCAB.map(w => <div key={w} style={{width: 150, textAlign: 'center', fontFamily: FONT, fontSize: 21, color: C.dim}}>{w}</div>)}</div>
        {VEC.map((row, r) => <div key={r} style={{display: 'flex', alignItems: 'center', marginTop: 8}}>
          <div style={{width: 70, fontFamily: FONT, fontSize: 24, color: C.dim}}>{`D${r ? '₂' : '₁'}`}</div>
          {row.map((v, i) => { const both = VEC[0][i] && VEC[1][i] && S.on('shared', 20); return <div key={i} style={{width: 140, margin: '0 5px', height: 46, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28,
            background: both ? rgba(C.gold, 0.3) : C.panel2, color: both ? C.gold : v ? C.text : C.dim}}>{v}</div>; })}
        </div>)}
      </div> : null}
      <Lbl at="docs" d={70} x={100} y={588} s={22} c={C.dim} out="count">a binary vector over M = 8 chosen words</Lbl>
      <Lbl at="count" d={24} x={100} y={588} s={24} c={C.green}>count the shared words directly: no list of M words needed</Lbl>
      <In at="shared" d={50} x={1400} y={770} from="pop"><Chip color={C.gold} size={36} mono solid>{`K(D₁, D₂) = ${SHARED.length}`}</Chip></In>
      <Lbl at="count" d={60} x={1400} y={724} s={22} c={C.dim}>{`stop words dropped: ${STOP.slice(0, 3).join(', ')}`}</Lbl>
      {/* the vocabulary ruler stretches off both edges */}
      {S.on('vocab') ? <svg width={1920} height={140} style={{position: 'absolute', left: 0, top: 820, overflow: 'visible'}}>
        {(() => { const w = lerp(1200, 5200, rule), x0 = 960 - w / 2, n = 40; return <g opacity={S.lin('vocab', 10)}>
          <line x1={x0} y1={60} x2={x0 + w} y2={60} stroke={C.green} strokeWidth={5} />
          {Array.from({length: n + 1}, (_, i) => <line key={i} x1={x0 + (w * i) / n} y1={i % 5 ? 48 : 38} x2={x0 + (w * i) / n} y2={60} stroke={C.green} strokeWidth={3} />)}
        </g>; })()}
      </svg> : null}
      <Lbl at="vocab" d={20} x={960} y={890} s={26} c={C.green} center>M: as large as you like</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0302 Scores, graphs and models (uvTranslate)
const GT = 66, GG = 8, GX0 = 220;
const TA = TEMPLATES.map((t: string) => align(GENE_A, t).d);
const EKM = TA.reduce((s: number, v: number, i: number) => s + v * TEMPLATE_SCORES[i], 0);
const Tile: React.FC<{ch: string; c: string; s?: number; w?: number; dashed?: boolean}> = ({ch, c, s = 34, w = GT, dashed}) => (
  <div style={{width: w, height: w, borderRadius: 10, boxSizing: 'border-box', background: dashed ? 'transparent' : rgba(c, 0.22), border: `2.5px ${dashed ? 'dashed' : 'solid'} ${c}`,
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text}}>{ch === '-' ? '' : ch}</div>
);
const GPL = {x: 1000, y: 560, k: 130};
const gpt = (i: number): V2 => [GPL.x + PG_N[i][0] * GPL.k, GPL.y + 140 - PG_N[i][1] * GPL.k];
export const S0302: React.FC = () => {
  const S = useS();
  const slide = S.ease('align', 50, 6);
  const settled = S.on('align', 58);
  const ncols = GENE_AL.cols.length;
  let edits = 0;
  GENE_AL.cols.forEach(([a, b]: string[], i: number) => { if (a !== b && S.on('align', 64 + i * 6)) edits++; });
  const dimS = 1 - 0.6 * S.lin('graph', 16);
  const path = S.on('graph', 40) ? Math.floor((S.f - S.at('graph', 40)) / 30) % PG_PATHS.length : -1;
  const colOf = (a: string, b: string) => (!settled ? C.slate : a === b ? C.gold : a === '-' || b === '-' ? C.dim : C.red);
  return (
    <>
      <H color={C.green}>Scores, graphs and models</H>
      <div style={{position: 'absolute', left: 0, top: 0, opacity: dimS}}>
        <In at="strings" x={GX0} y={270}>
          <div style={{display: 'flex', gap: GG}}>{GENE_AL.cols.map(([a, b]: string[], i: number) => <Tile key={i} ch={a} c={colOf(a, b)} dashed={a === '-'} />)}</div>
        </In>
        {/* the lower string slides along under the upper one until it lines up best */}
        <In at="strings" d={8} x={GX0} y={270 + GT + 14}>
          <Fx w={ncols * (GT + GG)} h={GT} effects={S.on('align') && !settled ? [uvTranslate({u: lerp(0.42, 0, slide)})] : []}>
            <div style={{display: 'flex', gap: GG, transform: S.on('align') ? undefined : 'translateX(0)'}}>{GENE_AL.cols.map(([a, b]: string[], i: number) => <Tile key={i} ch={b} c={colOf(a, b)} dashed={b === '-'} />)}</div>
          </Fx>
        </In>
        <Txt x={GX0 - 80} y={290} s={26} c={C.dim} mono o={S.lin('strings', 10)}>A</Txt>
        <Txt x={GX0 - 80} y={290 + GT + 14} s={26} c={C.dim} mono o={S.lin('strings', 10, 8)}>B</Txt>
        <Illus at="strings" x={GX0 + ncols * (GT + GG) + 30} y={280} />
        <Lbl at="align" d={60} x={GX0 + ncols * (GT + GG) + 30} y={330} s={30} c={C.text}>edits: <span style={{color: C.red, fontFamily: MONO}}>{edits}</span></Lbl>
        <Lbl at="align" d={70} x={GX0 + ncols * (GT + GG) + 30} y={376} s={22} c={C.dim}>gold: match · rose: substitute · gap: insert or delete</Lbl>
      </div>
      {/* the empirical kernel map: scores against M templates, then a dot product */}
      {S.on('templates') ? <div style={{position: 'absolute', left: 120, top: 520, opacity: S.lin('templates', 12) * (1 - 0.5 * S.lin('graph', 16)), color: C.text}}>
        <div style={{display: 'flex', gap: 18, marginLeft: 330, fontFamily: FONT, fontSize: 22, color: C.dim}}><div style={{width: 80, textAlign: 'center'}}>A</div><div style={{width: 80, textAlign: 'center'}}>B</div></div>
        {TEMPLATES.map((t: string, i: number) => (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 10, opacity: S.lin('templates', 10, 20 + i * 12)}}>
            <div style={{display: 'flex', gap: 3, width: 312}}>{t.split('').map((ch, j) => <Tile key={j} ch={ch} c={C.violet} s={20} w={34} />)}</div>
            <div style={{width: 80, textAlign: 'center', fontFamily: MONO, fontSize: 32, color: C.teal}}>{TA[i]}</div>
            <div style={{width: 80, textAlign: 'center', fontFamily: MONO, fontSize: 32, color: C.teal}}>{TEMPLATE_SCORES[i]}</div>
          </div>
        ))}
        <div style={{marginTop: 16, fontFamily: MONO, fontSize: 28, color: C.gold, opacity: S.lin('templates', 10, 120)}}>{`K(A, B) = ${TA.map((v: number, i: number) => `${v}·${TEMPLATE_SCORES[i]}`).join(' + ')} = ${EKM}`}</div>
      </div> : null}
      <Lbl at="templates" d={6} x={120} y={480} s={24} c={C.violet}>M = 3 templates: describe each string by its edit scores</Lbl>
      <Lbl at="templates" d={140} x={120} y={830} s={24} c={C.green}>the empirical kernel map: always a valid kernel</Lbl>
      {/* the diffusion kernel: short paths between two unlinked proteins */}
      <Svg>
        <g opacity={S.lin('graph', 14)}>
          {PG_E.map(([a, b]: number[], i: number) => { const p = gpt(a), q = gpt(b); return <line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={C.line} strokeWidth={5} />; })}
          {path >= 0 ? PG_PATHS[path].slice(1).map((v: number, j: number) => { const p = gpt(PG_PATHS[path][j]), q = gpt(v); return <line key={j} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={C.gold} strokeWidth={8} strokeLinecap="round" />; }) : null}
          {PG_N.map((_: number[], i: number) => { const p = gpt(i), end = i === PG_A || i === PG_B; return <circle key={i} cx={p[0]} cy={p[1]} r={end ? 22 : 16} fill={end ? C.green : C.panel2} stroke={end ? C.text : C.slate} strokeWidth={3} />; })}
        </g>
      </Svg>
      <Lbl at="graph" d={10} x={gpt(PG_A)[0] - 20} y={gpt(PG_A)[1] + 30} s={24} c={C.green} mono>a</Lbl>
      <Lbl at="graph" d={10} x={gpt(PG_B)[0] - 6} y={gpt(PG_B)[1] + 30} s={24} c={C.green} mono>b</Lbl>
      <Lbl at="graph" d={30} x={GPL.x - 30} y={GPL.y - 60} s={24} c={C.text}>{`a and b: no link, ${PG_PATHS.length} short paths`}</Lbl>
      <Lbl at="graph" d={60} x={GPL.x - 30} y={GPL.y + 330} s={24} c={C.green}>the diffusion kernel</Lbl>
      {/* the Fisher kernel: a small sequence model */}
      <Svg>
        <g opacity={S.lin('fisher', 14)}>
          {[0, 1, 2].map(i => <g key={i}>
            <circle cx={1600 + i * 100} cy={600} r={32} fill={C.panel2} stroke={C.violet} strokeWidth={3} />
            <path d={`M${1588 + i * 100},${570} C${1574 + i * 100},${526} ${1626 + i * 100},${526} ${1612 + i * 100},${570}`} fill="none" stroke={C.violet} strokeWidth={3} />
            {i < 2 ? <line x1={1632 + i * 100} y1={600} x2={1668 + i * 100} y2={600} stroke={C.violet} strokeWidth={3} /> : null}
          </g>)}
        </g>
      </Svg>
      <Lbl at="fisher" d={10} x={1700} y={652} s={26} c={C.violet} center mono>p(x | θ)</Lbl>
      <Lbl at="fisher" d={30} x={1700} y={700} s={28} c={C.text} center mono>K(x, y) = p(x) p(y)</Lbl>
      <Lbl at="fisher" d={60} x={1700} y={748} s={24} c={C.green} center>learn θ: the Fisher kernel</Lbl>
    </>
  );
};
