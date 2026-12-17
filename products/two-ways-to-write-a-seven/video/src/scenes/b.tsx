// Chapter 2: k-means (colour quantization, the algorithm, the pause, local search).
import React from 'react';
import {Img} from 'remotion';
import {duotone} from '@remotion/effects/duotone';
import {brightness} from '@remotion/effects/brightness';
import {C, FONT, MONO, In, T, H, Svg, Arrow, Chip, Ring, rgba, useS} from '../kit';
import {P, CLS, Fx, Illus, Lbl, Txt, lerp, clamp01, rnd, V2, Pl, toS, PlaneAxes, SEA, QUANT, ERRIMG, PALETTE, bmpURL, SEA_HL, PAL_HL, GRID_WASTED, RATIO,
  LINE4, LINE_RUNS, FOUR, KM_START, KM_HIST, KM_LAST, LOCAL_BEST, LOCAL_WORST} from './_shared';

// ---------------------------------------------------------------- the seascape (recurring element 2)
const SEA_URL = bmpURL(SEA), QUANT_URL = bmpURL(QUANT), ERR_URL = bmpURL(ERRIMG.map(p => p.map(v => Math.min(255, v * 20))));
const Pic: React.FC<{src: string; w: number; h: number}> = ({src, w, h}) => <Img src={src} style={{width: w, height: h, imageRendering: 'pixelated', display: 'block', borderRadius: 6}} />;

// ---------------------------------------------------------------- S0201 Sixteen million colours, 256 names (duotone)
const CP = {x: 1040, y: 300, w: 780, h: 560};
const cx = (h: number) => CP.x + (h / 360) * CP.w, cy = (l: number) => CP.y + CP.h - l * CP.h;
export const S0201: React.FC = () => {
  const S = useS();
  const duo = S.on('duo') ? S.lin('duo', 8) * (1 - S.lin('duo', 10, 70)) : 0;
  const even = S.on('even') ? 1 - S.lin('dense', 14) : 0;
  return (
    <>
      <H color={C.gold}>Sixteen million colours, 256 names</H>
      <In at="img" x={120} y={300} w={576}>
        <div style={{position: 'relative', width: 576, height: 384}}>
          {duo > 0 ? <Fx w={576} h={384} effects={[duotone({darkColor: '#123a66', lightColor: '#f2d9a6', threshold: 0.45})]}><Pic src={SEA_URL} w={576} h={384} /></Fx> : <Pic src={SEA_URL} w={576} h={384} />}
        </div>
      </In>
      <Lbl at="img" d={10} x={120} y={700} c={C.dim} s={24}>24 bits a pixel: up to 16 million colours</Lbl>
      <Lbl at="duo" d={6} x={120} y={740} c={C.gold} s={26}>{duo > 0.3 ? 'the extreme: 2 colours' : 'a screen with 8 bits: 256 colours'}</Lbl>
      <Illus x={120 + 576 - 150} y={260} o={S.lin('img', 10)} />
      <Svg>
        {S.on('scatter') ? <g opacity={S.lin('scatter', 14)}>
          <rect x={CP.x} y={CP.y} width={CP.w} height={CP.h} fill={rgba(C.panel, 0.6)} stroke={C.line} strokeWidth={2} rx={10} />
          {SEA_HL.map(([h, l], i) => <circle key={i} cx={cx(h)} cy={cy(l)} r={2.2} fill={rgba('#dfe5f5', 0.55)} />)}
          <text x={CP.x + CP.w} y={CP.y + CP.h + 34} textAnchor="end" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={22}>hue</text>
          <text x={CP.x} y={CP.y - 14} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={22}>lightness</text>
          {[['red', 0], ['green', 120], ['blue', 225]].map(([t, h]) => <text key={t as string} x={cx(h as number)} y={CP.y + CP.h + 34} fill={C.dim} fontFamily={FONT} fontSize={20}>{t}</text>)}
        </g> : null}
        {even > 0 ? <g opacity={even}>
          {Array.from({length: 256}, (_, k) => { const i = k % 16, j = Math.floor(k / 16), h = (i + 0.5) * 22.5, l = (j + 0.5) / 16;
            const used = SEA_HL.some(([hh, ll]) => Math.min(Math.abs(hh - h), 360 - Math.abs(hh - h)) < 11.25 && Math.abs(ll - l) < 1 / 32);
            return <g key={k}><circle cx={cx(h)} cy={cy(l)} r={5} fill={used ? C.gold : 'none'} stroke={used ? 'none' : rgba(C.red, 0.7)} strokeWidth={2} /></g>; })}
        </g> : null}
        {S.on('dense') ? <g opacity={S.lin('dense', 14, 10)}>{PAL_HL.map(([h, l], i) => <circle key={i} cx={cx(h)} cy={cy(l)} r={4.5} fill={C.gold} />)}</g> : null}
      </Svg>
      <Lbl at="even" d={16} x={CP.x} y={CP.y + CP.h + 64} c={C.red} s={24}>{`even palette: ${GRID_WASTED} of 256 entries fall where the image has no colours`}</Lbl>
      <Lbl at="dense" d={24} x={CP.x} y={CP.y + CP.h + 100} c={C.gold} s={24}>k-means palette: follows the image's colours</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0202 Encode, send, decode (row rebuild, brightness)
export const S0202: React.FC = () => {
  const S = useS();
  const bits = S.on('trip') ? lerp(24, 8, S.ease('trip', 20)) : 24;
  const rows = S.lin('trip', 70, 24);
  const bright = -0.85 + 0.85 * S.ease('err', 40, 20);
  return (
    <>
      <H color={C.gold}>Encode, send, decode</H>
      <In at="bits" x={120} y={270} w={384}><Pic src={SEA_URL} w={384} h={256} /></In>
      <Lbl at="bits" x={120} y={536} c={C.dim} s={22}>original</Lbl>
      {/* bits of one pixel */}
      <Svg>
        {S.on('bits') ? Array.from({length: 24}, (_, i) => <rect key={i} x={120 + i * 16} y={590} width={13} height={22} rx={3} fill={i < bits ? C.gold : 'none'} stroke={i < bits ? 'none' : rgba(C.gold, 0.25)} strokeWidth={1.5} opacity={S.lin('bits', 10)} />) : null}
        {/* encoder, line, decoder */}
        {S.on('bits') ? <g opacity={S.lin('bits', 12, 10)}>
          <rect x={580} y={330} width={200} height={140} rx={14} fill={C.panel} stroke={C.line} strokeWidth={3} />
          <rect x={1060} y={330} width={200} height={140} rx={14} fill={C.panel} stroke={C.line} strokeWidth={3} />
          <line x1={780} y1={400} x2={1060} y2={400} stroke={C.dim} strokeWidth={3} strokeDasharray="8 8" />
          {PALETTE.slice(0, 12).map((c, i) => <rect key={i} x={600 + (i % 6) * 26} y={420 + Math.floor(i / 6) * 22} width={22} height={18} rx={3} fill={`rgb(${c.join(',')})`} />)}
          {PALETTE.slice(0, 12).map((c, i) => <rect key={'d' + i} x={1080 + (i % 6) * 26} y={420 + Math.floor(i / 6) * 22} width={22} height={18} rx={3} fill={`rgb(${c.join(',')})`} />)}
        </g> : null}
        {S.on('trip') ? <g transform={`translate(${lerp(780, 1040, (S.f - S.at('trip')) % 40 / 40)} 400)`}><rect x={-34} y={-18} width={68} height={36} rx={8} fill={C.gold} /><text x={0} y={9} textAnchor="middle" fill={C.bg} fontFamily={MONO} fontWeight={800} fontSize={22}>137</text></g> : null}
      </Svg>
      <Txt x={604} y={346} c={C.text} s={24}>encoder</Txt><Txt x={1084} y={346} c={C.text} s={24}>decoder</Txt>
      <Lbl at="bits" d={14} x={600} y={378} c={C.dim} s={18}>nearest code word</Lbl><Lbl at="bits" d={14} x={1080} y={378} c={C.dim} s={18}>look it up</Lbl>
      <Lbl at="trip" d={10} x={120} y={624} c={C.gold} s={24} mono>{`${Math.round(bits)} bits a pixel`}</Lbl>
      {/* rebuilt image, row by row */}
      {S.on('trip') ? <div style={{position: 'absolute', left: 1400, top: 270, width: 384, height: 256, overflow: 'hidden', clipPath: `inset(0 0 ${(1 - rows) * 100}% 0)`}}><Pic src={QUANT_URL} w={384} h={256} /></div> : null}
      <Lbl at="trip" d={20} x={1400} y={536} c={C.dim} s={22}>256 colours, decoded</Lbl>
      <In at="ratio" x={120} y={680} w={1000}>
        <T s={26} w={600} mono c={C.dim}>640 × 480 × 24 = 7,372,800 bits</T>
        <T s={26} w={600} mono c={C.dim} style={{marginTop: 6}}>640 × 480 × 8 + 256 × 24 = 2,463,744 bits</T>
        <T s={34} w={800} mono c={C.gold} style={{marginTop: 10}}>{`${RATIO.toFixed(2)} times smaller`}</T>
      </In>
      {S.on('err') ? <div style={{position: 'absolute', left: 1400, top: 620, opacity: S.lin('err', 12)}}>
        <Fx w={384} h={256} effects={[brightness({amount: bright})]}><Pic src={ERR_URL} w={384} h={256} /></Fx>
      </div> : null}
      <Lbl at="err" d={10} x={1400} y={886} c={C.red} s={22}>the error, turned up × 20</Lbl>
      <Illus x={1630} y={230} o={S.lin('trip', 10, 20)} />
    </>
  );
};

// ---------------------------------------------------------------- shared: the four-group plane (recurring element 3)
export const PL4: Pl = {cx: 720, cy: 610, k: 118};
export const BOX4: [number, number, number, number] = [PL4.cx - 3.2 * PL4.k, PL4.cy - 2.9 * PL4.k, PL4.cx + 3.2 * PL4.k, PL4.cy + 2.9 * PL4.k];
const X = (m: V2[]) => m;
export const Cross: React.FC<{p: V2; c?: string; s?: number}> = ({p, c = C.gold, s = 16}) => (
  <g transform={`translate(${p[0]} ${p[1]})`}><line x1={-s} y1={-s} x2={s} y2={s} stroke={C.bg} strokeWidth={10} /><line x1={-s} y1={s} x2={s} y2={-s} stroke={C.bg} strokeWidth={10} />
    <line x1={-s} y1={-s} x2={s} y2={s} stroke={c} strokeWidth={6} /><line x1={-s} y1={s} x2={s} y2={-s} stroke={c} strokeWidth={6} /></g>
);

// ---------------------------------------------------------------- S0203 Assign, then average (leashes)
export const S0203: React.FC = () => {
  const S = useS();
  const m = toS(PL4);
  // phase: before {assign} only points and start centres; at {assign} round-0 leashes; at {avg} the centres move; {repeat} runs rounds 1..4
  let round = 0, phase: 'none' | 'leash' | 'move' = 'none', tMove = 0;
  if (S.on('assign')) phase = 'leash';
  if (S.on('avg')) { phase = 'move'; tMove = S.ease('avg', 24); }
  if (S.on('repeat')) { const k = Math.floor((S.f - S.at('repeat')) / 30); round = Math.min(KM_HIST.length - 1, 1 + k); const t = ((S.f - S.at('repeat')) % 30) / 30; phase = round === KM_HIST.length - 1 && k >= KM_HIST.length - 1 ? 'move' : t < 0.45 ? 'leash' : 'move'; tMove = round === KM_HIST.length - 1 && k >= KM_HIST.length - 1 ? 1 : clamp01((t - 0.45) / 0.45); }
  const startC: V2[] = round === 0 ? KM_START : KM_HIST[round - 1].m;
  const endC: V2[] = KM_HIST[round].m;
  const cen = startC.map((c, j) => (phase === 'move' ? [lerp(c[0], endC[j][0], tMove), lerp(c[1], endC[j][1], tMove)] as V2 : c));
  const lab = KM_HIST[round].lab;
  const err = KM_HIST[Math.max(0, phase === 'move' && tMove > 0.5 ? round : round - 1)]?.err;
  return (
    <>
      <H color={C.gold}>Assign, then average</H>
      <Svg>
        <PlaneAxes box={BOX4} xl="x₁" yl="x₂" />
        {phase !== 'none' ? FOUR.map((p, t) => { const q = m(p), c = m(cen[lab[t]]); return <line key={t} x1={q[0]} y1={q[1]} x2={c[0]} y2={c[1]} stroke={rgba(CLS[lab[t]], 0.35)} strokeWidth={1.5} />; }) : null}
        {FOUR.map((p, t) => { const q = m(p); return <circle key={t} cx={q[0]} cy={q[1]} r={6} fill={phase === 'none' ? P.raw : CLS[lab[t]]} />; })}
        {cen.map((c, j) => <Cross key={j} p={m(c)} />)}
      </Svg>
      <Lbl at="assign" d={10} x={1300} y={330} c={C.text} s={28}>assign: each point to its nearest centre</Lbl>
      <Lbl at="avg" d={10} x={1300} y={380} c={C.text} s={28}>average: each centre to its points' mean</Lbl>
      <Lbl at="repeat" d={6} x={1300} y={430} c={C.dim} s={26}>{`round ${round + 1}`}</Lbl>
      {S.on('avg', 20) && err !== undefined ? <div style={{position: 'absolute', left: 1300, top: 480}}><Chip color={C.red} mono size={28}>{`error ${Math.round(err)}`}</Chip></div> : null}
      <In at="formula" x={1300} y={600} w={600}>
        <T s={32} w={700} mono c={C.text}>mᵢ = Σₜ bᵢᵗ xᵗ / Σₜ bᵢᵗ</T>
        <T s={24} w={600} c={C.gold} style={{marginTop: 10}}>bᵢᵗ: our own guessed labels, 0 or 1</T>
      </In>
      <Illus x={BOX4[2] - 150} y={BOX4[1] - 50} o={S.lin('pts', 10)} />
    </>
  );
};
void X;

// ---------------------------------------------------------------- S0204 Pause: k-means by hand (the abacus)
export const S0204: React.FC = () => {
  const S = useS();
  const XA = (v: number) => 360 + v * 100, Y = 600;
  const r = S.on('r3') ? 2 : S.on('r2') ? 1 : S.on('r1') ? 0 : -1;
  const prev = r <= 0 ? [0, 2] : LINE_RUNS[r - 1].c;
  const t = r < 0 ? 0 : S.ease(['r1', 'r2', 'r3'][r], 26, 8);
  const beads = r < 0 ? [0, 2] : prev.map((c, j) => lerp(c, LINE_RUNS[r].c[j], t));
  const lab = r < 0 ? null : LINE_RUNS[r].lab;
  return (
    <>
      <H color={C.gold}>k-means by hand</H>
      <Svg>
        <rect x={XA(-1.4)} y={Y - 80} width={XA(13.4) - XA(-1.4)} height={160} rx={18} fill="none" stroke="#8a6a3a" strokeWidth={10} />
        <line x1={XA(-1.4)} y1={Y} x2={XA(13.4)} y2={Y} stroke="#c9a66b" strokeWidth={6} />
        {Array.from({length: 13}, (_, v) => <g key={v}><line x1={XA(v)} y1={Y + 50} x2={XA(v)} y2={Y + 62} stroke={C.dim} strokeWidth={2} /><text x={XA(v)} y={Y + 108} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>{v}</text></g>)}
        {LINE4.map((v, i) => <g key={v}><rect x={XA(v) - 7} y={Y + 18} width={14} height={40} rx={4} fill={lab ? CLS[lab[i]] : P.raw} /><text x={XA(v)} y={Y + 150} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={28}>{v}</text></g>)}
        {beads.map((b, j) => <ellipse key={j} cx={XA(b)} cy={Y} rx={30} ry={24} fill={CLS[j]} stroke={C.bg} strokeWidth={4} />)}
      </Svg>
      <In at="q" d={10} x={360} y={300} w={1200}><T s={34} w={700}>Points at 0, 2, 10 and 12. Centres start at 0 and 2.</T><T s={36} w={800} c={C.gold} style={{marginTop: 12}}>Where do the centres end up?</T></In>
      {r >= 0 ? <div style={{position: 'absolute', left: 360, top: 820}}><Chip color={C.red} mono size={30}>{`round ${r + 1} · centres ${LINE_RUNS[r].c.join(' and ')} · error ${LINE_RUNS[r].err}`}</Chip></div> : null}
      <Lbl at="r3" d={20} x={360} y={890} c={C.dim} s={26}>no change: done</Lbl>
      <Ring x={1740} y={210} />
    </>
  );
};

// ---------------------------------------------------------------- S0205 Where you start matters (rolling marbles)
const land = (x: number) => 0.55 - 0.32 * Math.exp(-((x - 0.28) ** 2) / 0.006) - 0.5 * Math.exp(-((x - 0.66) ** 2) / 0.012) + 0.15 * Math.sin(x * 9);
const minOf = (x0: number) => { let x = x0; for (let i = 0; i < 400; i++) { const g = (land(x + 1e-4) - land(x - 1e-4)) / 2e-4; x -= 0.0008 * Math.sign(g) * Math.min(1, Math.abs(g) * 4); } return x; };
const MARBLES = [0.12, 0.33, 0.5, 0.62, 0.86].map(x0 => ({x0, x1: minOf(x0)}));
export const S0205: React.FC = () => {
  const S = useS();
  const LP = {x: 120, y: 320, w: 900, h: 380};
  const LX = (x: number) => LP.x + x * LP.w, LY = (v: number) => LP.y + LP.h - v * LP.h * 1.2;
  const deep = MARBLES.reduce((a, b) => (land(b.x1) < land(a.x1) ? b : a)).x1;
  const m = toS({cx: 1500, cy: 640, k: 70});
  const far: V2 = [3.4, -0.4];
  return (
    <>
      <H color={C.gold}>Where you start matters</H>
      <Svg>
        <path d={Array.from({length: 201}, (_, i) => { const x = i / 200; return `${i ? 'L' : 'M'}${LX(x)},${LY(land(x))}`; }).join('')} fill="none" stroke={C.slate} strokeWidth={4} opacity={S.lin('land', 12)} />
        {MARBLES.map((mb, i) => { if (!S.on('land', 10 + i * 6)) return null; const t = S.ease('land', 40, 10 + i * 6); const x = lerp(mb.x0, mb.x1, t); const drop = clamp01((S.f - S.at('land', 10 + i * 6)) / 8);
          return <circle key={i} cx={LX(x)} cy={lerp(LP.y - 40, LY(land(x)) - 12, drop)} r={12} fill={Math.abs(mb.x1 - deep) < 0.02 ? C.green : C.red} />; })}
      </Svg>
      <Lbl at="land" d={60} x={LX(deep) - 60} y={LY(land(deep)) + 24} c={C.green} s={26} mono>{`best ${Math.round(LOCAL_BEST)}`}</Lbl>
      <Lbl at="land" d={60} x={LX(0.28) - 80} y={LY(land(minOf(0.28))) + 24} c={C.red} s={26} mono>{`as bad as ${Math.round(LOCAL_WORST)}`}</Lbl>
      <Lbl at="land" d={4} x={LP.x} y={LP.y - 70} c={C.dim} s={22}>error, for different starting centres (illustration)</Lbl>
      {['random inputs', 'mean + small offsets', 'slices along the main spread'].map((t, i) => <In key={t} at="init" d={i * 8} x={120 + i * 300} y={800} w={280}><Chip color={C.teal} size={22}>{t}</Chip></In>)}
      <Svg>
        {S.on('leader') ? <g opacity={S.lin('leader', 12)}>
          {FOUR.map((p, t) => { const q = m(p); return <circle key={t} cx={q[0]} cy={q[1]} r={3.5} fill={CLS[KM_LAST.lab[t]]} />; })}
          {KM_LAST.m.map((c, j) => { const q = m(c); const split = S.on('split') && j === 0; const lonely = S.on('split') && j === 1; const off = split ? 0.5 * S.ease('split', 24) : 0;
            const mv: V2 = lonely ? [lerp(c[0], 0.2, S.ease('split', 30, 20)), lerp(c[1], -2.6, S.ease('split', 30, 20))] : c;
            return <g key={j}><circle cx={m(mv)[0]} cy={m(mv)[1]} r={1.25 * 70} fill="none" stroke={rgba(C.gold, 0.4)} strokeWidth={2} strokeDasharray="6 6" />
              <Cross p={[m(mv)[0] - off * 70, m(mv)[1]]} s={11} />{split ? <Cross p={[q[0] + off * 70, q[1]]} s={11} /> : null}</g>; })}
          <circle cx={m(far)[0]} cy={m(far)[1]} r={7} fill={P.raw} />
          {S.on('leader', 40) ? <Cross p={m(far)} c={C.green} s={11} /> : null}
        </g> : null}
      </Svg>
      <Lbl at="leader" d={30} x={1240} y={330} c={C.green} s={24}>too far from every centre: a new one</Lbl>
      <Lbl at="split" d={10} x={1240} y={930} c={C.dim} s={24}>split a crowded centre · move a lonely one</Lbl>
    </>
  );
};
