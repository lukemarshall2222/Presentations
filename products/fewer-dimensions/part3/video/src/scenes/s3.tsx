// Scenes for section 3: Two views
import React from 'react';
import {interpolateColors} from 'remotion';
import {chromaticAberration} from '@remotion/effects/chromatic-aberration';
import {colorKey} from '@remotion/effects/color-key';
import {C, FONT, MONO, H, Svg, Ring, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {D, AB, AB_R, Lbl, Txt, Mx, mx, Frac, Needle, Magnet, CanonAxes, CanonPts, abXY, damp, lerp, clamp01, rnd, DEG, Box, V2} from '../motifs';

// ---------------------------------------------------------------- shared little drawings (illustrations)
const wave = (x: number, y: number, w: number, a: number, n = 5, ph = 0) => {
  let d = '';
  for (let i = 0; i <= 80; i++) { const t = i / 80; d += `${i ? 'L' : 'M'}${(x + t * w).toFixed(1)},${(y + Math.sin(t * n * 2 * Math.PI + ph) * a * Math.sin(t * Math.PI)).toFixed(1)}`; }
  return d;
};
/** Lips in profile, facing right, at (x, y). */
const Lips: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = C.text}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M0,-60 C10,-50 18,-36 22,-22 C30,-18 34,-12 30,-6 L14,-2 L30,4 C34,12 30,20 20,22 C14,34 8,46 0,56" />
  </g>
);
const Mouth: React.FC<{x: number; y: number; open: number; c: string}> = ({x, y, open, c}) => (
  <g fill="none" stroke={c} strokeWidth={4}><ellipse cx={x} cy={y} rx={34} ry={6 + open * 18} /><line x1={x - 34} y1={y} x2={x + 34} y2={y} /></g>
);
const Landscape: React.FC<{w: number; h: number}> = ({w, h}) => (
  <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
    <rect x={0} y={0} width={w} height={h} rx={10} fill="#4f8fe0" />
    <ellipse cx={w * 0.25} cy={h * 0.25} rx={w * 0.09} ry={h * 0.06} fill="#e9eef5" />
    <ellipse cx={w * 0.33} cy={h * 0.22} rx={w * 0.07} ry={h * 0.07} fill="#e9eef5" />
    <path d={`M0,${h * 0.7} Q${w * 0.25},${h * 0.45} ${w * 0.5},${h * 0.66} T${w},${h * 0.6} L${w},${h} L0,${h} Z`} fill="#3f9e5a" />
    <path d={`M0,${h * 0.85} Q${w * 0.35},${h * 0.62} ${w * 0.7},${h * 0.82} T${w},${h * 0.8} L${w},${h} L0,${h} Z`} fill="#2f7d47" />
  </svg>
);

// ---------------------------------------------------------------- F09 Two views of one thing
const BC = {x: 130, w: 380}, LC = {x: 590, w: 380};
export const F09: React.FC = () => {
  const S = useS();
  const ab = clamp01(S.lin('4.4s', 30)) * (1 - S.lin('8.56s', 6));
  const fxOn = S.on('4.4s') && !S.on('10.8s');
  const split = S.ease('8.56s', 18), split2 = S.ease('10.24s', 18);
  const cardO = S.lin('3.48s', 10) * (1 - S.lin('8.56s', 6));
  const BX = 320, BY = 260, BW = 460, BH = 220;
  // the block matrix
  const BKX = 1180, BKY = 250, CS = 210;
  const flip = S.ease('38.16s', 22);
  const fcx = BKX + CS, fcy = BKY + CS;
  const nb = S.on('44.8s') ? damp(S.f, S.at('44.8s'), 90, 35, 1.0, 2.6) : 90;
  const nl = S.on('44.8s') ? damp(S.f, S.at('44.8s', 6), 90, 35, 1.0, 2.6) : 90;
  return (
    <>
      <H color={C.lilac}>Two views of one thing</H>
      {/* one example card, splitting into two views */}
      {S.on('3.48s') && cardO > 0 ? (
        <div style={{opacity: cardO}}>
          <Fx x={BX} y={BY} w={BW} h={BH} effects={fxOn && ab > 0 ? [chromaticAberration({amount: 40 * ab, angle: 0})] : []}>
            <div style={{position: 'absolute', left: 0, top: 0, width: BW, height: BH, borderRadius: 20, background: '#1d2027', border: `2px solid ${C.slate}`, boxSizing: 'border-box'}} />
            <svg width={BW} height={BH} style={{position: 'absolute', left: 0, top: 0}}>
              <Lips x={130} y={110} s={1.3} c="#f2f2f2" />
              <path d={wave(200, 110, 200, 40, 5)} fill="none" stroke="#f2f2f2" strokeWidth={5} strokeLinecap="round" />
            </svg>
          </Fx>
        </div>
      ) : null}
      <Lbl at="3.48s" out="8.56s" x={BX + BW / 2} y={BY + BH + 12} center width={500} s={26} w={600} c={C.dim}>one example</Lbl>
      {/* the two views of it */}
      {S.on('8.56s') ? <div style={{position: 'absolute', left: lerp(BX, BC.x, split), top: BY, width: lerp(BW, BC.w, split), height: BH, borderRadius: 20, background: rgba(C.blue, 0.1), border: `2px solid ${rgba(C.blue, 0.7)}`, opacity: split, boxSizing: 'border-box'}}>
        <svg width={BC.w} height={BH} style={{position: 'absolute', left: 0, top: 0}}><path d={wave(40, 120, 300, 50, 7)} fill="none" stroke={C.blue} strokeWidth={5} strokeLinecap="round" /></svg>
        <div style={{position: 'absolute', left: 18, top: 12, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.blue}}>{mx('x')}: the sound</div>
      </div> : null}
      {S.on('10.24s') ? <div style={{position: 'absolute', left: lerp(BX, LC.x, split2), top: BY, width: lerp(BW, LC.w, split2), height: BH, borderRadius: 20, background: rgba(C.lilac, 0.1), border: `2px solid ${rgba(C.lilac, 0.7)}`, opacity: split2, boxSizing: 'border-box'}}>
        <svg width={LC.w} height={BH} style={{position: 'absolute', left: 0, top: 0}}>
          <Mouth x={90} y={130} open={0.1} c={C.lilac} /><Mouth x={190} y={130} open={0.9} c={C.lilac} /><Mouth x={290} y={130} open={0.5} c={C.lilac} />
        </svg>
        <div style={{position: 'absolute', left: 18, top: 12, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.lilac}}>y: the lips</div>
      </div> : null}
      <Illus x={130} y={222} t="illustration" at="3.48s" />
      {/* picture and caption */}
      {S.on('11.28s') ? <div style={{position: 'absolute', left: BC.x, top: 510, width: BC.w, height: 200, borderRadius: 20, background: rgba(C.blue, 0.1), border: `2px solid ${rgba(C.blue, 0.7)}`, opacity: S.lin('11.28s', 10), boxSizing: 'border-box', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 90, top: 24, width: 200, height: 150}}><Landscape w={200} h={150} /></div>
      </div> : null}
      {S.on('11.28s') ? <div style={{position: 'absolute', left: LC.x, top: 510, width: LC.w, height: 200, borderRadius: 20, background: rgba(C.lilac, 0.1), border: `2px solid ${rgba(C.lilac, 0.7)}`, opacity: S.lin('11.28s', 10, 6), boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 32, fontStyle: 'italic', color: C.text}}>"a hill under a blue sky"</div> : null}
      <Lbl at="15.12s" x={BC.x + BC.w / 2} y={730} center width={380} s={40} w={500} mono c={C.blue}>x ∈ ℝ^d</Lbl>
      <Lbl at="17.84s" x={LC.x + LC.w / 2} y={730} center width={380} s={40} w={500} mono c={C.lilac}>y ∈ ℝ^e</Lbl>
      {S.on('19.92s') ? <div style={{position: 'absolute', left: 430, top: 810, width: 240, height: 70, borderRadius: 14, border: `3px dashed ${C.dim}`, opacity: S.lin('19.92s', 10), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, color: C.dim}}>—</div> : null}
      <Lbl at="19.92s" d={4} x={550} y={890} center width={700} s={30} w={600} c={C.text}>no label: both are inputs</Lbl>
      <Lbl at="23.64s" x={550} y={936} center width={700} s={34} w={800} c={C.gold}>unsupervised</Lbl>
      {/* s1: four covariance blocks */}
      <Svg>
        {S.on('s1') ? <g opacity={S.lin('s1', 10)}>
          <rect x={BKX} y={BKY} width={CS * 2} height={CS * 2} rx={10} fill="none" stroke={C.slate} strokeWidth={3} />
          <line x1={BKX + CS} y1={BKY} x2={BKX + CS} y2={BKY + CS * 2} stroke={C.line} strokeWidth={2} />
          <line x1={BKX} y1={BKY + CS} x2={BKX + CS * 2} y2={BKY + CS} stroke={C.line} strokeWidth={2} />
        </g> : null}
        {S.on('27.84s') ? <rect x={BKX + 6} y={BKY + 6} width={CS - 12} height={CS - 12} rx={8} fill={rgba(C.blue, 0.2)} opacity={S.lin('27.84s', 10)} /> : null}
        {S.on('30.48s') ? <rect x={BKX + CS + 6} y={BKY + CS + 6} width={CS - 12} height={CS - 12} rx={8} fill={rgba(C.lilac, 0.2)} opacity={S.lin('30.48s', 10)} /> : null}
        {S.on('33.24s') ? <rect x={BKX + CS + 6} y={BKY + 6} width={CS - 12} height={CS - 12} rx={8} fill={rgba(C.cyan, 0.2)} opacity={S.lin('33.24s', 10)} /> : null}
        {S.on('38.16s') ? <g transform={`translate(${fcx} ${fcy}) matrix(${1 - flip},${flip},${flip},${1 - flip},0,0) translate(${-fcx} ${-fcy})`}>
          <rect x={BKX + CS + 6} y={BKY + 6} width={CS - 12} height={CS - 12} rx={8} fill={rgba(C.cyan, 0.2)} stroke={C.cyan} strokeWidth={2} />
        </g> : null}
        {/* coupled needles */}
        {S.on('39.72s') ? <g opacity={S.lin('39.72s', 10)}>
          <Needle x={1290} y={790} ang={nb} L={80} w={16} c={C.blue} />
          <Needle x={1610} y={790} ang={nl} L={80} w={16} c={C.lilac} />
          <path d="M1310,790 C1400,740 1500,740 1590,790" fill="none" stroke={C.dim} strokeWidth={2} strokeDasharray="6 8" />
        </g> : null}
      </Svg>
      <Lbl at="27.84s" x={BKX + CS / 2} y={BKY + CS / 2 - 40} center width={CS} s={40} w={600} mono c={C.blue}>{'S_{xx}'}</Lbl>
      <Lbl at="27.84s" d={4} x={BKX + CS / 2} y={BKY + CS / 2 + 16} center width={CS} s={26} w={600} c={C.dim}>d × d</Lbl>
      <Lbl at="30.48s" x={BKX + CS * 1.5} y={BKY + CS * 1.5 - 40} center width={CS} s={40} w={600} mono c={C.lilac}>{'S_{yy}'}</Lbl>
      <Lbl at="30.48s" d={4} x={BKX + CS * 1.5} y={BKY + CS * 1.5 + 16} center width={CS} s={26} w={600} c={C.dim}>e × e</Lbl>
      <Lbl at="33.24s" x={BKX + CS * 1.5} y={BKY + CS / 2 - 40} center width={CS} s={40} w={600} mono c={C.cyan}>{'S_{xy}'}</Lbl>
      <Lbl at="33.24s" d={4} x={BKX + CS * 1.5} y={BKY + CS / 2 + 16} center width={CS} s={26} w={600} c={C.dim}>d × e</Lbl>
      <Lbl at="38.16s" d={16} x={BKX + CS / 2} y={BKY + CS * 1.5 - 40} center width={CS} s={40} w={600} mono c={C.cyan}>{'S_{yx}'}</Lbl>
      <Lbl at="38.16s" d={20} x={BKX + CS / 2} y={BKY + CS * 1.5 + 16} center width={CS} s={28} w={600} mono c={C.dim}>{'= S_{xy}^T'}</Lbl>
      <Lbl at="25.04s" x={BKX + CS * 2 + 24} y={BKY + 10} s={26} w={600} c={C.dim}>covariances</Lbl>
      <Lbl at="39.72s" x={1290} y={880} center width={200} s={30} w={700} mono c={C.blue}>x</Lbl>
      <Lbl at="39.72s" x={1610} y={880} center width={200} s={30} w={700} mono c={C.lilac}>y</Lbl>
      <Illus x={1660} y={700} t="illustration" at="39.72s" />
      <Lbl at="45.52s" x={1450} y={930} center width={760} s={30} w={600} c={C.text}>which combination of x moves with which combination of y?</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F10 The criterion, and the answer
export const F10: React.FC = () => {
  const S = useS();
  const top = 1 - S.lin('s2', 14);
  const stretch = S.ease('17.2s', 14) * (1 - S.ease('20.96s', 12));
  const fix = S.ease('20.96s', 16);
  const Lw = lerp(lerp(110, 220, stretch), 90, fix), Lv = lerp(110, 90, fix);
  const strike = S.ease('19.28s', 10);
  const dropD = S.ease('24.6s', 16);
  const mirror = S.ease('40.4s', 24);
  const sq = S.ease('52.56s', 26);
  const FXc = 1240, FYc = 400;
  return (
    <>
      <H color={C.lilac}>The criterion, and the answer</H>
      <div style={{opacity: top}}>
        <Svg>
          {fix > 0 ? <g opacity={fix}>
            <circle cx={230} cy={420} r={90} fill="none" stroke={C.dim} strokeWidth={2} strokeDasharray="6 6" />
            <circle cx={470} cy={420} r={90} fill="none" stroke={C.dim} strokeWidth={2} strokeDasharray="6 6" />
          </g> : null}
          <Needle x={230} y={420} ang={35} L={Lw} w={18} c={C.blue} />
          <Needle x={470} y={420} ang={35} L={Lv} w={18} c={C.lilac} />
        </Svg>
        <Lbl at="1.76s" x={180} y={540} s={40} w={700} mono c={C.blue}>w</Lbl>
        <Lbl at="4.24s" x={420} y={540} s={40} w={700} mono c={C.lilac}>v</Lbl>
        <Lbl at="20.96s" d={8} x={110} y={584} s={28} w={500} mono c={C.blue}>{'w^TS_{xx}w = 1'}</Lbl>
        <Lbl at="20.96s" d={12} x={380} y={584} s={28} w={500} mono c={C.lilac}>{'v^TS_{yy}v = 1'}</Lbl>
        <Lbl at="6.56s" x={700} y={250} s={40} w={500} mono c={C.text}>{S.on('24.6s') ? 'maximise' : 'maximise Corr(w^Tx, v^Ty)'}</Lbl>
        {/* the fraction */}
        <Lbl at="9.6s" x={lerp(FXc, 1060, dropD)} y={lerp(FYc - 66, 250, dropD)} center width={600} s={lerp(42, 40, dropD)} w={500} mono c={C.cyan}>{'w^TS_{xy}v'}</Lbl>
        {S.on('13.76s') ? <Svg><line x1={FXc - 260 * S.ease('13.76s', 12) * (1 - dropD)} y1={FYc} x2={FXc + 260 * S.ease('13.76s', 12) * (1 - dropD)} y2={FYc} stroke={C.text} strokeWidth={4} opacity={1 - dropD} /></Svg> : null}
        <Lbl at="13.76s" d={4} x={FXc} y={FYc + 14 + dropD * 80} center width={700} s={40} w={500} mono c={C.text} o={1 - dropD}>{'√(w^TS_{xx}w) √(v^TS_{yy}v)'}</Lbl>
        <Lbl at="9.6s" x={FXc - 330} y={FYc - 26} right width={300} s={40} w={500} mono c={C.text} o={1 - dropD}>=</Lbl>
        <Lbl at="17.2s" d={4} x={FXc + 170} y={FYc - 64} s={34} w={700} mono c={C.gold} o={1 - S.lin('24.6s', 8)}>×2</Lbl>
        <Lbl at="17.2s" d={8} x={FXc + 290} y={FYc + 18} s={34} w={700} mono c={C.gold} o={1 - S.lin('20.96s', 8)}>×2</Lbl>
        {strike > 0 ? <Svg><g opacity={strike * (1 - S.lin('24.6s', 8))}><line x1={FXc + 164} y1={FYc - 20} x2={FXc + 230} y2={FYc - 60} stroke={C.red} strokeWidth={4} /><line x1={FXc + 284} y1={FYc + 62} x2={FXc + 350} y2={FYc + 22} stroke={C.red} strokeWidth={4} opacity={1 - S.lin('20.96s', 8)} /></g></Svg> : null}
        <Lbl at="19.28s" x={FXc - 160} y={FYc + 160} s={28} w={600} c={C.dim} out="24.6s">stretching w changes nothing</Lbl>
      </div>
      {/* s1: Lagrange, and the two eigenvector problems */}
      <Lbl at="26.48s" x={110} y={656} s={34} w={500} mono c={C.text}>{'w^TS_{xy}v − α(w^TS_{xx}w − 1) − β(v^TS_{yy}v − 1)'}</Lbl>
      <Lbl at="26.48s" d={6} x={1420} y={662} s={28} w={600} c={C.dim}>the Lagrange step</Lbl>
      <Lbl at="32.32s" x={110} y={740} s={34} w={500} mono c={C.blue}>{'w: eigenvector of S_{xx}^{−1}S_{xy}S_{yy}^{−1}S_{yx}'}</Lbl>
      <Lbl at="32.32s" d={6} x={110} y={790} s={26} w={600} c={C.dim}>d × d</Lbl>
      {S.on('40.4s') ? <Svg><line x1={960} y1={720} x2={960} y2={lerp(720, 840, S.ease('40.4s', 8))} stroke={C.slate} strokeWidth={2} /></Svg> : null}
      {S.on('40.4s') ? (
        <div style={{position: 'absolute', left: 1010, top: 740, transformOrigin: '-50px 50%', transform: `scaleX(${mirror < 0.5 ? -1 + 2 * mirror : 2 * mirror - 1})`, opacity: 0.4 + 0.6 * mirror, fontFamily: MONO, fontSize: 34, color: mirror < 0.5 ? C.blue : C.lilac, whiteSpace: 'nowrap'}}>
          {mx(mirror < 0.5 ? 'w: eigenvector of S_{xx}^{−1}S_{xy}S_{yy}^{−1}S_{yx}' : 'v: eigenvector of S_{yy}^{−1}S_{yx}S_{xx}^{−1}S_{xy}')}
        </div>
      ) : null}
      <Lbl at="40.4s" d={24} x={1010} y={790} s={26} w={600} c={C.dim}>e × e</Lbl>
      {S.on('43.44s') ? <Svg><path d={`M110,850 L110,866 L1810,866 L1810,850`} fill="none" stroke={C.green} strokeWidth={3} opacity={S.lin('43.44s', 10)} /></Svg> : null}
      <Lbl at="43.44s" d={4} x={960} y={880} center width={1200} s={32} w={600} c={C.green}>same nonzero eigenvalues <Mx t="λ_1 ≥ λ_2 ≥ …" /></Lbl>
      {/* s2: the eigenvalue is the squared correlation */}
      {S.on('47.68s') ? <div style={{position: 'absolute', left: 110, top: 250, padding: '6px 18px', borderRadius: 10, background: C.amber, color: C.bg, fontFamily: FONT, fontWeight: 800, fontSize: 30, opacity: S.lin('47.68s', 8)}}>careful</div> : null}
      <Lbl at="49.92s" x={110} y={330} s={64} w={500} mono c={C.red}>λ ≠ ρ</Lbl>
      {S.on('52.56s') ? <Svg>
        {(() => {
          const x0 = 700, y0 = 560, L = 220;
          const up = clamp01(sq * 2), fill = clamp01(sq * 2 - 1);
          return <g>
            {fill > 0 ? <rect x={x0} y={y0 - L} width={L} height={L} fill={rgba(C.cyan, 0.22 * fill)} stroke={C.cyan} strokeWidth={3} opacity={fill} /> : null}
            <line x1={x0} y1={y0} x2={x0 + L} y2={y0} stroke={C.cyan} strokeWidth={6} />
            <line x1={x0} y1={y0} x2={x0 + L * Math.cos(-Math.PI / 2 * up)} y2={y0 + L * Math.sin(-Math.PI / 2 * up)} stroke={C.cyan} strokeWidth={6} opacity={up} />
          </g>;
        })()}
      </Svg> : null}
      <Lbl at="52.56s" x={790} y={570} s={30} w={700} mono c={C.cyan}>ρ</Lbl>
      <Lbl at="52.56s" d={20} x={960} y={400} s={48} w={500} mono c={C.text}>λ = ρ^2</Lbl>
      <Lbl at="55.52s" x={960} y={470} s={48} w={500} mono c={C.green}>ρ = √λ</Lbl>
      <Illus x={700} y={286} t="illustration" at="52.56s" />
    </>
  );
};

// ---------------------------------------------------------------- F11 Hidden in the mixtures
const CORR: number[][] = D.ccaCorr;
const RAW = [[CORR[0][2], CORR[0][3]], [CORR[1][2], CORR[1][3]]];
if (Math.max(...RAW.flat().map(Math.abs)) !== 0.47) throw new Error('F11: none stronger than 0.47');
const SC: Box = {x: 1060, y: 270, w: 700, h: 560};
export const F11: React.FC = () => {
  const S = useS();
  const TX = 330, TY = 380, CW = 330, CH = 160;
  const rows = S.ease('16.16s', 22, 10), cols = S.ease('18.88s', 22, 10);
  const tblO = S.lin('3.76s', 10);
  const film = S.ease('30.32s', 28);
  const lift = S.ease('31.28s', 14);
  const filmX = lerp(SC.x - SC.w, SC.x, film);
  const reveal = (i: number, p: V2) => { const q = abXY(SC, p); return S.on('31.28s') ? 1 : S.on('30.32s') && q[0] < filmX + SC.w ? 1 : 0; };
  const one = rows > 0.98 && cols > 0.98;
  // cells move together as the table folds
  const cellX = (j: number) => TX + j * CW * (1 - cols);
  const cellY = (i: number) => TY + i * CH * (1 - rows);
  return (
    <>
      <H color={C.cyan}>Hidden in the mixtures</H>
      <Illus x={120} y={226} t="one simulation" at="1.28s" />
      {/* the chips: row and column labels */}
      {[0, 1].map(i => <Lbl key={'x' + i} at="1.28s" d={i * 3} x={TX - 24} right width={320} y={lerp(TY + i * CH + 46, TY + 46, rows)} s={38} w={600} mono c={C.blue} o={1 - (one ? 1 : 0)}>{S.on('16.16s') ? (i === 0 ? '1.00 · x_1' : '0.78 · x_2') : (i === 0 ? 'x_1' : 'x_2')}</Lbl>)}
      {[0, 1].map(j => <Lbl key={'y' + j} at="1.28s" d={6 + j * 3} x={lerp(TX + j * CW + CW / 2, TX + CW / 2, cols)} y={TY - 60} center width={CW} s={38} w={600} mono c={C.lilac} o={1 - (one ? 1 : 0)}>{S.on('18.88s') ? (j === 0 ? '0.70 · y_1' : '−1.00 · y_2') : (j === 0 ? 'y_1' : 'y_2')}</Lbl>)}
      {one ? <Lbl at="18.88s" d={30} x={TX - 24} right width={300} y={TY + 46} s={40} w={700} mono c={C.blue}>a_1</Lbl> : null}
      {one ? <Lbl at="18.88s" d={30} x={TX + CW / 2} y={TY - 56} center width={CW} s={38} w={700} mono c={C.lilac}>b_1</Lbl> : null}
      {S.on('3.76s') ? [0, 1].flatMap(i => [0, 1].map(j => {
        const v = RAW[i][j];
        return <div key={i + '_' + j} style={{position: 'absolute', left: cellX(j), top: cellY(i), width: CW - 10, height: CH - 10, borderRadius: 14, background: C.panel, border: `2px solid ${C.line}`, opacity: tblO * (one ? 0 : 1)}}>
          <div style={{position: 'absolute', left: 22, top: 14, fontFamily: MONO, fontSize: 46, fontWeight: 600, color: C.text}}>{(v < 0 ? '−' : '') + Math.abs(v).toFixed(2)}</div>
          <div style={{position: 'absolute', left: 22, top: 100, width: 270, height: 18, borderRadius: 9, background: rgba(C.slate, 0.2)}} />
          <div style={{position: 'absolute', left: 22, top: 100, width: 270 * Math.abs(v) * S.ease('3.76s', 16, 6), height: 18, borderRadius: 9, background: C.cyan}} />
          {S.on('8.0s') ? <div style={{position: 'absolute', left: 22 + 270 * 0.47, top: 86 - (1 - S.ease('8.0s', 10)) * 30, width: 0, height: 46, borderLeft: `3px dashed ${C.gold}`, opacity: S.lin('8.0s', 8)}} /> : null}
        </div>;
      })) : null}
      <Lbl at="8.0s" x={TX} y={TY + 2 * CH + 6} s={26} w={600} c={C.gold} o={1 - rows}>0.47 line</Lbl>
      <Lbl at="9.28s" x={TX + 140} y={TY + 2 * CH + 6} s={26} w={600} c={C.dim} o={1 - rows}>no bar passes it (0 to 1 scale)</Lbl>
      <Lbl at="12.88s" x={TX} y={TY + 2 * CH + 60} s={40} w={700} c={C.text} out="14.24s">barely related?</Lbl>
      {/* the folded table: one cell, the eigenvalue */}
      {one ? <div style={{position: 'absolute', left: TX, top: TY, width: CW - 10, height: CH - 10, borderRadius: 14, background: rgba(C.cyan, 0.12), border: `2px solid ${C.cyan}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 44, color: C.cyan}}>{S.on('21.2s') ? <span>{mx('λ_1 = 0.520')}</span> : ''}</div> : null}
      {S.on('23.52s') ? <div style={{position: 'absolute', left: TX + lerp(0, CW + 20, S.ease('23.52s', 14)), top: TY, width: CW - 10, height: CH - 10, borderRadius: 14, background: C.panel, border: `2px dashed ${C.line}`, opacity: 0.8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 36, color: C.dim}}>{S.on('24.64s') ? <span>{mx('λ_2 ≈ 0.0001')}</span> : ''}</div> : null}
      <Lbl at="16.16s" x={120} y={TY + CH + 40} s={28} w={600} c={C.dim} width={600}>one combination of the x's, one of the y's</Lbl>
      {/* s2: the canonical scatter, behind viewing film */}
      {S.on('s2') ? <Svg>
        <g opacity={S.lin('s2', 10)}><CanonAxes b={SC} /></g>
        <CanonPts b={SC} o={reveal} />
        {S.on('30.32s') && lift < 1 ? <rect x={Math.max(SC.x - 40, filmX)} y={SC.y - lift * 80} width={Math.min(SC.w + 40, filmX + SC.w - SC.x + 40)} height={SC.h} rx={12} fill={rgba(C.green, 0.28)} stroke={C.green} strokeWidth={3} opacity={1 - lift} /> : null}
        {S.on('34.72s') ? <g opacity={S.lin('34.72s', 10)}>
          <line x1={SC.x + 200} y1={SC.y + SC.h + 62} x2={SC.x + 200 + 300 * S.ease('34.72s', 14)} y2={SC.y + SC.h + 62} stroke={C.blue} strokeWidth={3} />
          <line x1={SC.x + 210} y1={SC.y - 14} x2={SC.x + 210 + 290 * S.ease('34.72s', 14)} y2={SC.y - 14} stroke={C.lilac} strokeWidth={3} />
        </g> : null}
      </Svg> : null}
      <Lbl at="s2" x={SC.x} y={SC.y + SC.h + 14} s={32} w={600} mono c={C.blue}>{'a_1 ∝ x_1 + 0.78 x_2'}</Lbl>
      <Lbl at="s2" x={SC.x} y={SC.y - 58} s={32} w={600} mono c={C.lilac}>{'b_1 ∝ 0.70 y_1 − y_2'}</Lbl>
      <Illus x={SC.x + SC.w - 300} y={SC.y + SC.h + 20} t="illustration: viewing film" at="30.32s" />
      <Lbl at="34.72s" d={8} x={SC.x + SC.w / 2} y={SC.y + SC.h + 80} center width={760} s={30} w={600} c={C.text}>the link was spread across the variables</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F12 Your turn: eigenvalue to correlation
const SC12: Box = {x: 120, y: 300, w: 620, h: 560};
const HC = {x: 1210, y: 935, r: 320};
const angV = (v: number) => 180 - v * 180;
// dial numbers: 0.5 and 0.75 sit outside the arc, clear of the needles' whole sweep (0.52 to the 0.77 overshoot)
const lr = (v: number) => (v === 0.5 ? HC.r + 50 : v === 0.75 ? HC.r + 58 : HC.r - 54);
export const F12: React.FC = () => {
  const S = useS();
  const g = S.on('12.91s') ? damp(S.f, S.at('12.91s'), 0.52, 0.72, 1.2, 3.4) : 0.52;
  const arcD = (a: number, b: number, r: number) => {
    const p = (v: number) => [HC.x + r * Math.cos(angV(v) * DEG), HC.y - r * Math.sin(angV(v) * DEG)];
    const [x0, y0] = p(a), [x1, y1] = p(b);
    return `M${x0},${y0} A${r},${r} 0 0 1 ${x1},${y1}`;
  };
  const red = S.lin('28.11s', 12);
  return (
    <>
      <H color={C.amber}>Your turn: eigenvalue to correlation</H>
      <Svg>
        <CanonAxes b={SC12} />
        <CanonPts b={SC12} r={5} />
      </Svg>
      <Txt x={SC12.x} y={SC12.y + SC12.h + 12} s={30} w={700} mono c={C.blue}>a_1</Txt>
      <Txt x={SC12.x} y={SC12.y - 50} s={30} w={700} mono c={C.lilac}>b_1</Txt>
      <Illus x={SC12.x + SC12.w - 190} y={SC12.y - 46} t="one simulation" />
      {S.on('1.48s') ? <div style={{position: 'absolute', left: 840, top: 280, width: 700, height: 200, borderRadius: 24, background: rgba(C.amber, 0.08), border: `2px solid ${rgba(C.amber, 0.6)}`, opacity: S.lin('1.48s', 10)}} /> : null}
      <Lbl at="1.48s" x={880} y={310} s={42} w={700} c={C.text}>top CCA eigenvalue: <span style={{fontFamily: MONO}}>0.52</span></Lbl>
      <Lbl at="5.12s" x={880} y={384} s={42} w={700} c={C.text}>correlation of <Mx t="a_1" /> and <Mx t="b_1" />?</Lbl>
      <Ring x={1760} y={160} />
      {/* s1: a half compass card, corrected for declination */}
      {S.on('s1') ? <Svg>
        <g opacity={S.lin('s1', 10)}>
          <path d={`M${HC.x - HC.r},${HC.y} A${HC.r},${HC.r} 0 0 1 ${HC.x + HC.r},${HC.y} Z`} fill={rgba(C.panel2, 0.9)} stroke={C.slate} strokeWidth={3} />
          {Array.from({length: 21}, (_, i) => i / 20).map(v => {
            const a = angV(v) * DEG, big = Math.round(v * 20) % 5 === 0;
            return <g key={v}>
              <line x1={HC.x + Math.cos(a) * HC.r} y1={HC.y - Math.sin(a) * HC.r} x2={HC.x + Math.cos(a) * (HC.r - (big ? 26 : 13))} y2={HC.y - Math.sin(a) * (HC.r - (big ? 26 : 13))} stroke={C.dim} strokeWidth={big ? 3 : 1.5} />
              {big ? <text x={HC.x + Math.cos(a) * lr(v)} y={HC.y - Math.sin(a) * lr(v) + 9} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>{['0', '0.25', '0.5', '0.75', '1'][Math.round(v * 4)]}</text> : null}
            </g>;
          })}
        </g>
        {S.on('14.91s') ? <path d={arcD(0.52, 0.72, HC.r + 22)} fill="none" stroke={interpolateColors(red, [0, 1], [C.green, C.red])} strokeWidth={8} strokeLinecap="round" opacity={S.lin('14.91s', 10)} /> : null}
        {S.on('17.79s') ? (() => { const a = angV(0.721) * DEG; return <line x1={HC.x + Math.cos(a) * (HC.r - 4)} y1={HC.y - Math.sin(a) * (HC.r - 4)} x2={HC.x + Math.cos(a) * (HC.r + 30)} y2={HC.y - Math.sin(a) * (HC.r + 30)} stroke={C.text} strokeWidth={4} opacity={S.lin('17.79s', 8)} />; })() : null}
        <Needle x={HC.x} y={HC.y} ang={angV(0.52)} L={HC.r - 40} tl={30} w={18} c={'#6b7180'} tail={'#3a3f4a'} o={S.lin('s1', 10)} />
        {S.on('23.47s') ? (() => { const a = angV(0.52) * DEG; return <line x1={HC.x} y1={HC.y} x2={HC.x + Math.cos(a) * (HC.r - 40)} y2={HC.y - Math.sin(a) * (HC.r - 40)} stroke={C.red} strokeWidth={22} strokeLinecap="round" fill="none" opacity={0.35 * S.lin('23.47s', 8)} />; })() : null}
        {S.on('12.91s') ? <Needle x={HC.x} y={HC.y} ang={angV(g)} L={HC.r - 40} tl={30} w={18} c={C.green} tail={'#3a3f4a'} o={S.lin('12.91s', 4)} /> : null}
      </Svg> : null}
      <Illus x={HC.x - HC.r - 10} y={HC.y + 14} t="illustration: a compass card" at="s1" />
      <Lbl at="s1" d={6} x={860} y={536} s={28} w={600} c={C.dim}>reading: the eigenvalue</Lbl>
      <Lbl at="23.47s" x={860} y={572} s={28} w={700} c={C.red}>read as the correlation</Lbl>
      <Lbl at="14.91s" x={1310} y={548} s={40} w={700} mono c={C.green} o={1 - red}>√</Lbl>
      <Lbl at="14.91s" d={4} x={1360} y={556} s={28} w={600} c={C.green} o={1 - red}>the correction</Lbl>
      <Lbl at="28.11s" x={1310} y={556} s={30} w={700} c={C.red}>underestimate</Lbl>
      <Lbl at="20.51s" x={1566} y={604} s={28} w={600} c={C.text}>measured on the data:</Lbl>
      <Lbl at="20.51s" d={4} x={1566} y={640} s={36} w={700} mono c={C.green}>0.721</Lbl>
      <Lbl at="12.91s" x={1570} y={790} s={44} w={700} mono c={C.green}>≈ 0.72</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F13 Canonical variates
export const F13: React.FC = () => {
  const S = useS();
  const pair = (i: number) => S.ease('12.0s', 10, i * 6);
  const nudge = Math.sin(Math.PI * clamp01(S.lin('16.24s', 30))) * 36;
  const turn = S.ease('20.24s', 18);
  const snap = S.sp('23.44s', 0, {damping: 11, stiffness: 220, mass: 0.6});
  const creep = S.ease('26.4s', 24);
  const fadeB = 1 - S.lin('38.96s', 12) * 0.85;
  const A1X = lerp(640, 900, snap), A2X = lerp(640, 662, creep);
  const MY1 = 470, MY2 = 640;
  const GR = {x: 1290, y: 420, c: 100, r: 62};
  const labs = ['a_1', 'a_2', 'b_1', 'b_2'];
  const colL = [C.blue, C.blue, C.lilac, C.lilac];
  const val = (i: number, j: number) => (i === j ? '1' : (i === 0 && j === 2) || (i === 2 && j === 0) ? '0.72' : (i === 1 && j === 3) || (i === 3 && j === 1) ? '0.01' : '0');
  const share = S.ease('33.6s', 20);
  const e1 = D.ccaEig[0] / (D.ccaEig[0] + D.ccaEig[1]);
  if (e1 < 0.999) throw new Error('F13: first eigenvalue carries over 99.9 % of the total');
  return (
    <>
      <H color={C.lilac}>Canonical variates</H>
      <Lbl at="1.12s" x={110} y={236} s={44} w={500} mono c={C.blue}>a_i = w_i^Tx</Lbl>
      <Lbl at="1.12s" d={6} x={480} y={236} s={44} w={500} mono c={C.lilac}>b_i = v_i^Ty</Lbl>
      <Lbl at="8.72s" x={880} y={246} s={36} w={700} c={C.text}>canonical variates</Lbl>
      {/* d = 5 and e = 3 slots, for example */}
      <Svg>
        {S.on('10.56s') ? <g opacity={S.lin('10.56s', 10)}>
          {Array.from({length: 5}, (_, i) => <rect key={'d' + i} x={140} y={390 + i * 70} width={90} height={54} rx={10} fill={rgba(C.blue, 0.18)} stroke={C.blue} strokeWidth={2.5} />)}
          {Array.from({length: 3}, (_, i) => <rect key={'e' + i} x={380} y={390 + i * 70} width={90} height={54} rx={10} fill={rgba(C.lilac, 0.18)} stroke={C.lilac} strokeWidth={2.5} />)}
          {[0, 1, 2].map(i => <line key={'p' + i} x1={230} y1={417 + i * 70} x2={lerp(230, 380, pair(i))} y2={417 + i * 70} stroke={C.green} strokeWidth={4} opacity={pair(i) > 0 ? 1 : 0} />)}
        </g> : null}
      </Svg>
      <Lbl at="10.56s" x={140} y={340} s={28} w={700} mono c={C.blue}>d = 5</Lbl>
      <Lbl at="10.56s" x={380} y={340} s={28} w={700} mono c={C.lilac}>e = 3</Lbl>
      <Lbl at="12.0s" d={18} x={140} y={750} s={32} w={600} mono c={C.green}>k ≤ min(d, e)</Lbl>
      <Illus x={140} y={800} t="for example" at="10.56s" />
      {/* bar magnets: each a pulls only on its partner b */}
      <Svg>
        {S.on('14.48s') ? <g opacity={S.lin('14.48s', 10)}>
          <Magnet x={A1X} y={MY1 + nudge} ang={lerp(90, 0, turn)} w={150} h={46} c={C.blue} flip />
          <Magnet x={A2X} y={MY2 - nudge} ang={lerp(90, 0, turn)} w={150} h={46} c={C.blue} o={fadeB} flip />
          <Magnet x={1060} y={MY1} w={150} h={46} c={C.lilac} flip />
          <Magnet x={1060} y={MY2} w={150} h={46} c={C.lilac} flip o={fadeB} />
        </g> : null}
        {S.on('23.44s') ? <circle cx={985} cy={MY1} r={lerp(10, 50, S.lin('23.44s', 10))} fill="none" stroke={C.green} strokeWidth={3} opacity={1 - S.lin('23.44s', 12)} /> : null}
      </Svg>
      <Lbl at="14.48s" x={A1X - 140} y={MY1 + nudge - 20} s={30} w={700} mono c={C.blue}>a_1</Lbl>
      <Lbl at="14.48s" x={A2X - 140} y={MY2 - nudge - 20} s={30} w={700} mono c={C.blue} o={fadeB}>a_2</Lbl>
      <Lbl at="14.48s" x={1150} y={MY1 - 20} s={30} w={700} mono c={C.lilac}>b_1</Lbl>
      <Lbl at="14.48s" x={1150} y={MY2 - 20} s={30} w={700} mono c={C.lilac} o={fadeB}>b_2</Lbl>
      <Lbl at="23.44s" x={880} y={MY1 - 76} s={32} w={700} mono c={C.green}>0.72</Lbl>
      <Lbl at="26.4s" x={760} y={MY2 - 72} s={32} w={700} mono c={C.dim} o={fadeB}>0.01</Lbl>
      <Illus x={600} y={360} t="illustration" at="14.48s" />
      {/* the 4 x 4 correlation grid */}
      {S.on('14.48s') ? <div style={{position: 'absolute', left: GR.x, top: GR.y, opacity: S.lin('14.48s', 10, 6) * (1 - 0.6 * S.lin('42.16s', 10))}}>
        {labs.map((l, j) => <div key={'h' + j} style={{position: 'absolute', left: 90 + j * GR.c, top: -48, width: GR.c, textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: colL[j]}}>{mx(l)}</div>)}
        {labs.map((l, i) => <div key={'r' + i} style={{position: 'absolute', left: 10, top: i * GR.r + 12, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: colL[i]}}>{mx(l)}</div>)}
        {labs.flatMap((_, i) => labs.map((__, j) => {
          const v = val(i, j);
          const at = v === '0.72' ? '23.44s' : v === '0.01' ? '26.4s' : '16.24s';
          const o = S.lin(at, 8);
          const col = v === '0.72' ? C.green : v === '1' ? C.dim : v === '0.01' ? C.text : C.slate;
          return <div key={i + '_' + j} style={{position: 'absolute', left: 90 + j * GR.c + 4, top: i * GR.r, width: GR.c - 8, height: GR.r - 8, borderRadius: 8, background: v === '0.72' ? rgba(C.green, 0.15) : C.panel, border: `1.5px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, color: col}}><span style={{opacity: o}}>{v}</span></div>;
        }))}
      </div> : null}
      <Lbl at="16.24s" x={GR.x + 90} y={GR.y + 4 * GR.r + 8} s={24} w={600} c={C.dim}>correlations (computed)</Lbl>
      {/* s1: how many to keep */}
      {S.on('33.6s') ? <Svg>
        <rect x={140} y={900} width={900 * share} height={50} rx={8} fill={rgba(C.cyan, 0.6)} />
        <rect x={140} y={900} width={900} height={50} rx={8} fill="none" stroke={C.slate} strokeWidth={2} opacity={share} />
        <line x1={140 + 900 * e1} y1={892} x2={140 + 900 * e1} y2={958} stroke={C.text} strokeWidth={2} opacity={share} />
      </Svg> : null}
      <Lbl at="33.6s" d={10} x={140} y={856} s={28} w={600} mono c={C.cyan}>{'λ_1 = 0.520'}</Lbl>
      <Lbl at="33.6s" d={10} x={1040} y={856} right width={400} s={28} w={600} mono c={C.dim}>{'λ_2 ≈ 0.0001'}</Lbl>
      <Lbl at="34.96s" x={1050} y={906} s={28} w={600} c={C.cyan}>share of the total</Lbl>
      <Lbl at="38.96s" x={600} y={780} s={32} w={700} c={C.green}>keep one pair</Lbl>
      {/* the new representation */}
      {S.on('42.16s') ? <div style={{position: 'absolute', left: lerp(1920, 1290, S.ease('42.16s', 16)), top: 730, width: 500, fontFamily: MONO, fontSize: 26, color: C.text}}>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 28, color: C.green, marginBottom: 10}}>the new representation</div>
        {AB.slice(0, 3).map((r, i) => <div key={i} style={{padding: '6px 14px', marginBottom: 6, borderRadius: 8, background: C.panel, border: `1.5px solid ${C.line}`}}>{`example ${i + 1}:  (${r[0] < 0 ? '−' : ''}${Math.abs(r[0]).toFixed(2)}, ${r[1] < 0 ? '−' : ''}${Math.abs(r[1]).toFixed(2)})`}</div>)}
      </div> : null}
    </>
  );
};

// ---------------------------------------------------------------- F14 When to use it
const Iris: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <circle cx={x} cy={y} r={70} fill="#2d5c7a" stroke={C.text} strokeWidth={3} />
    {Array.from({length: 36}, (_, i) => { const a = (i * 10 + rnd('ir' + i) * 6) * DEG; return <line key={i} x1={x + Math.cos(a) * 26} y1={y + Math.sin(a) * 26} x2={x + Math.cos(a) * (58 + rnd('il' + i) * 10)} y2={y + Math.sin(a) * (58 + rnd('il' + i) * 10)} stroke="#8fc3d6" strokeWidth={2} />; })}
    <circle cx={x} cy={y} r={24} fill="#0c0e12" />
  </g>
);
const scrawl = (seed: string, x: number, y: number) => {
  let d = `M${x},${y}`;
  for (let i = 1; i <= 7; i++) { const cx = x + i * 36 - 18, cy = y + (rnd(seed + 'a' + i) - 0.5) * 90; d += ` Q${cx},${cy} ${x + i * 36},${y + (rnd(seed + 'b' + i) - 0.5) * 30}`; }
  return d;
};
const PIC = {x: 140, y: 330, w: 460, h: 300};
const IRIS_COS: number[] = D.ccaLdaCos;
export const F14: React.FC = () => {
  const S = useS();
  const key = clamp01(S.lin('8.24s', 9)) * (1 - S.lin('9.7s', 14));
  const keyOn = S.on('8.24s') && !S.on('10.2s');
  const sky = 1 - clamp01(S.lin('8.56s', 9)) + clamp01(S.lin('9.7s', 14));
  const redraw = S.ease('12.56s', 30);
  const turn = S.ease('28.88s', 70);
  const PL = {x: 1290, y: 440, w: 460, h: 300};
  return (
    <>
      <H color={C.lilac}>When to use it</H>
      <Lbl at="3.44s" x={140} y={236} s={36} w={700} c={C.text}>only when the views depend on each other</Lbl>
      {/* picture and caption, the sky keyed out */}
      {S.on('4.8s') ? <div style={{opacity: S.lin('4.8s', 10)}}>
        <Fx x={PIC.x} y={PIC.y} w={PIC.w} h={PIC.h} effects={keyOn && key > 0 ? [colorKey({keyColor: '#4f8fe0', similarity: Math.min(1, 0.32 * key), smoothness: 0.05, spillSuppression: 0.2})] : []}>
          <Landscape w={PIC.w} h={PIC.h} />
        </Fx>
        <div style={{position: 'absolute', left: PIC.x, top: PIC.y + PIC.h + 16, width: PIC.w, height: 70, borderRadius: 14, background: rgba(C.lilac, 0.1), border: `2px solid ${rgba(C.lilac, 0.7)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, fontFamily: FONT, fontSize: 32, fontStyle: 'italic', color: C.text}}>
          <span style={{opacity: Math.min(1, sky), color: C.blue, fontWeight: 700}}>sky</span><span>over the hills</span>
        </div>
      </div> : null}
      <Illus x={PIC.x} y={PIC.y + PIC.h + 100} t="illustration" at="4.8s" />
      {/* signature and iris: no reason to move together */}
      <Svg>
        {S.on('10.4s') ? <g opacity={S.lin('10.4s', 10)}>
          <rect x={720} y={PIC.y} width={440} height={140} rx={14} fill={rgba(C.blue, 0.08)} stroke={rgba(C.blue, 0.6)} strokeWidth={2} />
          <path d={scrawl('sigA', 800, PIC.y + 76)} fill="none" stroke={C.text} strokeWidth={4} strokeLinecap="round" opacity={1 - redraw} />
          <path d={scrawl('sigB', 800, PIC.y + 76)} fill="none" stroke={C.text} strokeWidth={4} strokeLinecap="round" strokeDasharray="1200" strokeDashoffset={1200 * (1 - redraw)} opacity={redraw > 0 ? 1 : 0} />
          <rect x={720} y={PIC.y + 160} width={440} height={180} rx={14} fill={rgba(C.lilac, 0.08)} stroke={rgba(C.lilac, 0.6)} strokeWidth={2} />
          <Iris x={940} y={PIC.y + 250} />
        </g> : null}
        {S.on('16.16s') ? <g opacity={S.lin('16.16s', 10)}>
          <line x1={1160} y1={PIC.y + 70} x2={1196} y2={PIC.y + 70} stroke={C.blue} strokeWidth={4} />
          <rect x={1200} y={PIC.y + 40} width={56} height={60} rx={8} fill="none" stroke={C.blue} strokeWidth={3} />
          <line x1={1160} y1={PIC.y + 250} x2={1196} y2={PIC.y + 250} stroke={C.lilac} strokeWidth={4} />
          <rect x={1200} y={PIC.y + 220} width={56} height={60} rx={8} fill="none" stroke={C.lilac} strokeWidth={3} />
        </g> : null}
      </Svg>
      <Lbl at="10.4s" x={736} y={PIC.y + 8} s={24} w={600} c={C.blue}>signature</Lbl>
      <Lbl at="10.4s" x={736} y={PIC.y + 168} s={24} w={600} c={C.lilac}>iris</Lbl>
      <Lbl at="12.56s" x={720} y={PIC.y + 356} s={28} w={600} c={C.text}>no reason to be related</Lbl>
      <Lbl at="16.16s" x={720} y={PIC.y + 400} s={28} w={600} c={C.dim}>reduce each on its own</Lbl>
      <Illus x={720} y={PIC.y + 450} t="illustration" at="10.4s" />
      {/* s1: a one-of-K label, and two planes that become one */}
      {S.on('21.12s') ? <div style={{position: 'absolute', left: 1330, top: 236, padding: '8px 20px', borderRadius: 12, background: rgba(C.gold, 0.15), border: `2px solid ${C.gold}`, fontFamily: S.on('22.16s') ? MONO : FONT, fontSize: 32, fontWeight: 700, color: C.gold, opacity: S.lin('21.12s', 8)}}>{S.on('22.16s') ? '(1, 0, 0)' : 'setosa'}</div> : null}
      <Lbl at="22.16s" d={4} x={1560} y={246} s={24} w={600} c={C.dim}>one slot per species</Lbl>
      {S.on('25.44s') ? <div style={{position: 'absolute', left: PL.x, top: PL.y, width: PL.w, height: PL.h, perspective: 900, opacity: S.lin('25.44s', 10)}}>
        {[{c: C.lilac, t: 'CCA', rx: 58, ry: -22, rz: 8}, {c: C.gold, t: 'LDA', rx: 64, ry: 18, rz: -10}].map((p, i) => (
          <div key={i} style={{position: 'absolute', left: 60, top: 40, width: 340, height: 220, borderRadius: 10, background: rgba(p.c, 0.22), border: `3px solid ${p.c}`, transform: `rotateX(${lerp(p.rx, 60, turn)}deg) rotateY(${lerp(p.ry, 0, turn)}deg) rotateZ(${lerp(p.rz, 0, turn)}deg)`, transformStyle: 'preserve-3d'}}>
            <div style={{position: 'absolute', left: i ? 'auto' : 14, right: i ? 14 : 'auto', top: 10, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: p.c}}>{p.t}</div>
          </div>
        ))}
      </div> : null}
      <Illus x={PL.x} y={PL.y + PL.h + 10} t="illustration" at="25.44s" />
      <Lbl at="31.68s" x={PL.x} y={PL.y + PL.h + 60} s={32} w={600} mono c={C.green}>{`cosines ${IRIS_COS.map(v => v.toFixed(3)).join(', ')}`}</Lbl>
      <Lbl at="31.68s" d={4} x={PL.x} y={PL.y + PL.h + 106} s={26} w={600} c={C.dim}>Iris, 150 flowers: the same plane</Lbl>
    </>
  );
};
void Frac; void AB; void AB_R; void Txt;
