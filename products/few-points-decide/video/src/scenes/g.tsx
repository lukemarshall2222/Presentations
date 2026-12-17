// Chapters 10 and 11: Digits, Genes; Hype or hallelujah? (S1002, S1003, S1101, S1102).
import React from 'react';
import {dotGrid} from '@remotion/effects/dot-grid';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, interpolate, CL, rnd} from '../kit';
import {Fx, Lab, Src, Grass, Pts, SvRing, Strip, EarTags, lerp, clamp01} from '../motifs';
import type {Map} from '../motifs';
import {G} from '../palette';
import {V, FIELD, FIELD_Y, USPS, NIST, GENES, fmtInt} from '../values';

// ================================================================ S1002 Handwritten digits
// a handwritten-looking 3 on a 16 x 16 grid (illustration)
const DIGIT = [
  '................', '.....######.....', '...###....###...', '..##........##..', '............##..', '...........##...', '.......#####....', '..........###...',
  '............##..', '.............##.', '.............##.', '..##.........##.', '...##.......##..', '....#########...', '.......###......', '................'];
const Sack: React.FC<{x: number; y: number; w: number; h: number; fill: number; label: string; sub: string; c: string; rosette?: number}> = ({x, y, w, h, fill, label, sub, c, rosette = 0}) => (
  <g>
    <path d={`M${x + w * 0.18},${y} Q${x - w * 0.05},${y + h * 0.5} ${x + w * 0.05},${y + h} L${x + w * 0.95},${y + h} Q${x + w * 1.05},${y + h * 0.5} ${x + w * 0.82},${y} Z`} fill="#8a7a5c" stroke="#5b4f3a" strokeWidth={4} />
    <clipPath id={'sk' + x}><path d={`M${x + w * 0.18},${y} Q${x - w * 0.05},${y + h * 0.5} ${x + w * 0.05},${y + h} L${x + w * 0.95},${y + h} Q${x + w * 1.05},${y + h * 0.5} ${x + w * 0.82},${y} Z`} /></clipPath>
    <rect x={x - 20} y={y + h * (1 - fill)} width={w + 40} height={h * fill} fill={rgba('#f3eed9', 0.85)} clipPath={`url(#sk${x})`} />
    <rect x={x + w * 0.16} y={y - 10} width={w * 0.68} height={16} rx={6} fill="#5b4f3a" />
    <rect x={x + w / 2 - 82} y={y + h * 0.42} width={164} height={48} rx={8} fill={rgba(C.bg, 0.85)} />
    <text x={x + w / 2} y={y + h * 0.42 + 35} textAnchor="middle" fill={c} fontFamily={MONO} fontWeight={700} fontSize={32}>{label}</text>
    <text x={x + w / 2} y={y + h + 40} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={26}>{sub}</text>
    {rosette > 0 ? <g transform={`translate(${x + w * 0.85},${y + 30}) scale(${rosette})`}>
      {Array.from({length: 12}, (_, k) => <circle key={k} cx={22 * Math.cos(k * Math.PI / 6)} cy={22 * Math.sin(k * Math.PI / 6)} r={10} fill={C.gold} />)}
      <circle r={20} fill="#c99a2e" stroke={C.gold} strokeWidth={3} />
      <path d="M-10,18 L-16,52 L0,42 L16,52 L10,18" fill={C.gold} />
    </g> : null}
  </g>
);
export const S1002: React.FC = () => {
  const S = useS();
  const pour = S.ease('sacks', 90, 30);
  const env = Math.round(40 * (1 - pour));
  const grid = S.ease('grid', 20);
  const big = S.ease('big', 24);
  return (
    <>
      <H at={0}>Handwritten digits</H>
      <Svg>
        {/* the bigger set's sacks, behind */}
        {big > 0 ? <g opacity={big}>
          <Sack x={1260} y={560} w={260} h={330} fill={1} label={fmtInt(NIST.train)} sub="train" c={C.gold} rosette={S.ease('big', 20, 30)} />
          <Sack x={1560} y={640} w={210} h={250} fill={1} label={fmtInt(NIST.test)} sub="test" c={C.gold} />
        </g> : null}
        {/* the heap of envelopes */}
        {Array.from({length: env}, (_, k) => {
          const x = 140 + rnd('ex' + k) * 260, y = 700 + rnd('ey' + k) * 140 - (k % 7) * 8;
          return <g key={k} transform={`translate(${x},${y}) rotate(${(rnd('er' + k) - 0.5) * 50})`}><rect x={-28} y={-18} width={56} height={36} rx={3} fill="#f3eed9" stroke="#b8b09a" strokeWidth={2} /><path d="M-28,-18 L0,4 L28,-18" fill="none" stroke="#b8b09a" strokeWidth={2} /></g>;
        })}
        {/* envelopes in flight */}
        {pour > 0 && pour < 1 ? Array.from({length: 8}, (_, k) => {
          const t = (pour * 8 + k / 8) % 1;
          const toB = k % 4 === 3;
          const tx = toB ? 860 : 620, ty = 640;
          const x = lerp(270, tx, t), y = lerp(760, ty, t) - Math.sin(t * Math.PI) * 160;
          return <rect key={k} x={x - 22} y={y - 14} width={44} height={28} rx={3} fill="#f3eed9" stroke="#b8b09a" strokeWidth={2} />;
        }) : null}
        <Sack x={500} y={620} w={240} h={290} fill={pour} label={fmtInt(Math.round(USPS.train * pour))} sub="train" c={C.text} />
        <Sack x={780} y={700} w={170} h={210} fill={pour} label={fmtInt(Math.round(USPS.test * pour))} sub="test" c={C.text} />
        <text x={270} y={640} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={36} opacity={1 - pour * 0.6}>{fmtInt(USPS.total)}</text>
        {/* one envelope opened: a 16 x 16 digit */}
        {grid > 0 ? <g opacity={grid} transform={`translate(1000,240)`}>
          <rect x={-12} y={-12} width={16 * 18 + 24} height={16 * 18 + 24} rx={10} fill="#f3eed9" />
          {DIGIT.flatMap((row, r) => row.split('').map((ch, c) => <rect key={r * 16 + c} x={c * 18} y={r * 18} width={17} height={17} fill={ch === '#' ? '#202428' : '#d9d3bf'} />))}
          <text x={16 * 9} y={16 * 18 + 50} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={26}>16 × 16</text>
        </g> : null}
      </Svg>
      <In at="sacks" d={60} x={100} y={250} w={800}>
        <T s={30} w={600}>US Postal Service digits</T>
        <T s={36} w={700} mono c={C.text} style={{marginTop: 8}}>7,291 + 2,007 = 9,298</T>
        <T s={28} w={500} c={C.dim} style={{marginTop: 10}}>beat a radial basis function network of the same size</T>
      </In>
      <In at="big" d={30} x={1380} y={250} w={460}>
        <T s={30} w={700}>a larger set: 60,000 / 10,000</T>
        <T s={26} w={600} c={C.gold} style={{marginTop: 6}}>an invariant support vector machine: best of all methods compared</T>
      </In>
      <Src at="sacks" d={30}>Schölkopf et al., IEEE Trans. Signal Processing 1997 · DeCoste &amp; Schölkopf, Machine Learning 2001</Src>
    </>
  );
};

// ================================================================ S1003 Genes
const MA = {x: 100, y: 240, w: 840, h: 560};
export const S1003: React.FC = () => {
  const S = useS();
  const arr = S.ease('array', 20);
  const cnt = interpolate(S.f, [S.at('array', 10), S.at('array', 70)], [0, GENES.probes], CL);
  const deck = S.ease('deck', 40);
  const fold = S.ease('fold', 40);
  const sq = S.ease('fold', 30, 34);
  const cell = 12;
  const cols = Math.floor(MA.w / cell), rows = Math.floor(MA.h / cell);
  return (
    <>
      <H at={0}>Genes</H>
      {/* the deck of 30 slides, behind the top one */}
      {deck > 0 ? Array.from({length: 29}, (_, k) => (
        <div key={k} style={{position: 'absolute', left: MA.x + (k + 1) * 4 * deck, top: MA.y + (k + 1) * 3 * deck, width: MA.w, height: MA.h, borderRadius: 14, background: '#0c1410', border: '2px solid #2b3a30', transform: `scaleX(${1 - fold * 0.96})`, transformOrigin: 'left', opacity: 1 - fold, zIndex: -k}} />
      )).reverse() : null}
      {arr > 0 && fold < 1 ? <div style={{position: 'absolute', left: MA.x, top: MA.y, opacity: arr * (1 - fold), transform: `scaleX(${1 - fold * 0.96})`, transformOrigin: 'left'}}>
        <Fx w={MA.w} h={MA.h} effects={[dotGrid({dotSize: 9, gridSize: cell})]}>
          <svg width={MA.w} height={MA.h}>
            <rect width={MA.w} height={MA.h} fill="#000" />
            {Array.from({length: cols * rows}, (_, k) => {
              const r = rnd('g' + k), v = rnd('v' + k);
              const col = r < 0.45 ? `rgb(${Math.round(60 + 190 * v)},40,30)` : r < 0.9 ? `rgb(40,${Math.round(70 + 180 * v)},60)` : `rgb(${Math.round(200 * v)},${Math.round(200 * v)},40)`;
              return <rect key={k} x={(k % cols) * cell} y={Math.floor(k / cols) * cell} width={cell} height={cell} fill={col} />;
            })}
          </svg>
        </Fx>
      </div> : null}
      {arr > 0 ? <div style={{position: 'absolute', left: MA.x + 20, top: MA.y + MA.h - 70, fontFamily: MONO, fontWeight: 700, fontSize: 40, color: C.text, background: rgba(C.bg, 0.85), padding: '2px 14px', borderRadius: 10, opacity: 1 - fold}}>{fmtInt(Math.round(cnt))} genes</div> : null}
      {arr > 0 ? <Lab x={MA.x + MA.w - 170} y={MA.y + 14} s={18} c={C.dim} o={1 - fold} style={{letterSpacing: 2, background: rgba(C.bg, 0.8), padding: '2px 8px', borderRadius: 6}}>ILLUSTRATION</Lab> : null}
      {/* what's left: 30 x 30 similarities */}
      {sq > 0 ? <svg width={420} height={420} style={{position: 'absolute', left: MA.x + 40, top: MA.y + 40, opacity: sq}}>
        {Array.from({length: 900}, (_, k) => {
          const i = Math.floor(k / 30), j = k % 30;
          const v = i === j ? 1 : 0.25 + 0.5 * rnd('s' + Math.min(i, j) + '-' + Math.max(i, j));
          return <rect key={k} x={j * 14} y={i * 14} width={13} height={13} fill={rgba(C.teal, v)} />;
        })}
      </svg> : null}
      {sq > 0 ? <Lab x={MA.x + 40} y={MA.y + 480} s={28} c={C.teal} mono o={sq}>30 × 30 similarities</Lab> : null}
      <In at="deck" x={1000} y={250} w={820}>
        <T s={36} w={700} mono>97,802 × 30</T>
        <T s={28} w={500} c={C.dim} style={{marginTop: 6}}>measurements per sample × samples (ovarian cancer)</T>
        <T s={28} w={500} c={C.dim} style={{marginTop: 6}}>a neural network would need 97,802 inputs</T>
      </In>
      <In at="fold" x={1000} y={450} w={820}><T s={32} w={700}>a support vector machine's cost follows the 30 samples</T></In>
      <In at="res" x={1000} y={570} w={820}>
        <T s={30} w={700}>colon: <span style={{color: C.gold, fontFamily: MONO}}>{GENES.colon.wrong} of {GENES.colon.tumour + GENES.colon.normal}</span> wrong, each left out in turn</T>
      </In>
      <In at="res" d={120} x={1000} y={650} w={820}>
        <T s={30} w={700}>leukaemia: weighted vote <span style={{fontFamily: MONO}}>{GENES.leuk.voteRight} + {GENES.leuk.voteDeclined} declined</span></T>
        <T s={30} w={700} style={{marginTop: 6}}>support vector machines: <span style={{color: C.gold, fontFamily: MONO}}>{GENES.leuk.svmLo}–{GENES.leuk.svmHi} of {GENES.leuk.test}</span></T>
      </In>
      <In at="res" d={260} x={1000} y={800} w={820}><T s={26} w={500} c={C.dim}>also: protein families, where a gene's coding part starts</T></In>
      <Src at="deck">Furey et al., Bioinformatics 2000 · Golub et al., Science 1999</Src>
    </>
  );
};

// ================================================================ S1101 The case for
const TW: Map = {x: 150, y: 470, s: 360};
export const S1101: React.FC = () => {
  const S = useS();
  const drop = S.ease('tags', 40);
  const twin = S.ease('twin', 40);
  const nn = S.ease('l3', 24);
  const lines = [
    {t: 'no false dips', at: 'l1'}, {t: 'two settings: C and σ', at: 'l2'}, {t: 'same answer every time', at: 'twin'},
    {t: 'robust solvers', at: 'l4'}, {t: 'easy to use', at: 'l5'}, {t: 'one method, many jobs', at: 'l6'},
  ];
  const off = (1 - twin) * 520;
  return (
    <>
      <H at={0}>The case for</H>
      <EarTags lit={[1, 1, 1]} x={lerp(1250, 150, drop)} y={lerp(46, 250, drop)} sc={lerp(1, 1.1, drop)} />
      {S.on('twin') ? <Svg>
        <g opacity={0.75}><g transform={`translate(${-off},0)`}><Grass m={TW} id="tw1" /><Strip m={TW} w={V.field.w} b={V.field.b} id="twm1" /><Pts m={TW} P={FIELD} Y={FIELD_Y} r={8} />{V.field.sv.map(i => <SvRing key={i} m={TW} p={FIELD[i]} r={15} />)}</g></g>
        <g opacity={0.75 * (twin < 1 ? 1 : 0.0) + (twin >= 1 ? 0 : 0)}><g transform={`translate(${off},0)`}><Grass m={TW} id="tw2" /><Strip m={TW} w={V.field.w} b={V.field.b} id="twm2" /><Pts m={TW} P={FIELD} Y={FIELD_Y} r={8} />{V.field.sv.map(i => <SvRing key={i} m={TW} p={FIELD[i]} r={15} />)}</g></g>
        {twin >= 1 ? <text x={TW.x + TW.s / 2} y={TW.y + TW.s + 40} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={26}>two runs, one answer</text> : null}
      </Svg> : null}
      {nn > 0 ? <svg width={300} height={300} style={{position: 'absolute', left: 580, top: 500, opacity: nn}}>
        <rect width={300} height={300} rx={14} fill={G.grassDark} stroke={C.line} strokeWidth={2} />
        <path d="M20,240 C90,200 120,80 280,60" fill="none" stroke={C.violet} strokeWidth={5} />
        <path d="M20,200 C130,250 170,40 280,110" fill="none" stroke={C.teal} strokeWidth={5} strokeDasharray="12 8" />
        <text x={150} y={286} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={20}>two neural networks, same data</text>
      </svg> : null}
      {lines.map((l, i) => (
        <In key={i} at={l.at} x={1000} y={270 + i * 92} w={820}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <svg width={40} height={40}><path d="M6,21 L16,31 L35,9" fill="none" stroke={C.green} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></svg>
            <T s={36} w={700}>{l.t}</T>
          </div>
        </In>
      ))}
    </>
  );
};

// ================================================================ S1102 The case against, as of 2000
const QS = ['always best?', 'massive data?', 'choosing settings?', 'prior knowledge?', 'explanations?', 'data format?'];
const PW: Map = {x: 730, y: 470, s: 460};
export const S1102: React.FC = () => {
  const S = useS();
  const end = S.ease('end', 30);
  const gx = (i: number) => 150 + i * 290;
  return (
    <>
      <div style={{opacity: 1 - end}}><H at={0}>The case against, as of 2000</H></div>
      <Svg>
        <Grass m={PW} id="pwclip" r={0} o={0} />
        <rect x={100} y={470} width={1720} height={460} rx={26} fill="url(#pwclipg)" />
        <Strip m={PW} w={V.field.w} b={V.field.b} id="pwm" />
        <Pts m={PW} P={FIELD} Y={FIELD_Y} r={10} />
        {V.field.sv.map(i => <SvRing key={i} m={PW} p={FIELD[i]} r={19} />)}
        {/* the far fence along the top edge, with six gates */}
        <line x1={100} y1={470} x2={1820} y2={470} stroke={G.woodDark} strokeWidth={10} />
        <line x1={100} y1={470} x2={1820} y2={470} stroke={G.wood} strokeWidth={5} strokeDasharray="24 8" />
        {QS.map((q, i) => {
          if (!S.on('g' + (i + 1))) return null;
          const sw = S.ease('g' + (i + 1), 22);
          const ajar = lerp(0.15, 0.62, sw);
          const x = gx(i);
          return <g key={i}>
            <rect x={x - 8} y={400} width={14} height={84} fill={G.woodDark} />
            <g transform={`translate(${x},410) scale(${ajar},1)`}>
              <rect x={0} y={0} width={190} height={70} fill="none" stroke={G.wood} strokeWidth={8} />
              <line x1={0} y1={70} x2={190} y2={0} stroke={G.wood} strokeWidth={7} />
              <line x1={95} y1={0} x2={95} y2={70} stroke={G.wood} strokeWidth={6} />
            </g>
            <rect x={x + 190 * 0.62 + 4} y={400} width={14} height={84} fill={G.woodDark} opacity={0.9} />
            <g opacity={sw} transform={`translate(${x + 60},${330 - (1 - sw) * 20})`}>
              <rect x={-118} y={-30} width={236} height={54} rx={6} fill="#3b2d1e" stroke={G.wood} strokeWidth={3} />
              <text x={0} y={7} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={800} fontSize={25}>{q}</text>
            </g>
          </g>;
        })}
      </Svg>
      {end > 0 ? <div style={{position: 'absolute', left: 0, top: 130, width: 1920, textAlign: 'center', opacity: end, fontFamily: FONT}}>
        <span style={{fontSize: 84, fontWeight: 900, color: C.text}}>neither hype nor hallelujah</span>
        <div style={{fontSize: 44, fontWeight: 700, color: C.gold, marginTop: 6}}>a sound, flexible tool, still growing</div>
      </div> : null}
      {void clamp01}
    </>
  );
};
