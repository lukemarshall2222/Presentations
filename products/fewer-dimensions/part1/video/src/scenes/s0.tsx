// Scenes for section 0: Cold open
import React from 'react';
import {irisWipe} from '@remotion/effects/iris-wipe';
import {C, FONT, MONO, Svg, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {D, DIGX, Digit, grey, Lbl, Txt, lerp, clamp01, smooth, SChip} from '../motifs';

// ---------------------------------------------------------------- S0-1 Sixty-four numbers, or four
/** The three, bilinearly upsampled: the smooth image before it is scanned into cells. */
const SMOOTH = (() => {
  const n = 32, out: number[] = [];
  const at = (r: number, c: number) => DIGX[Math.max(0, Math.min(7, r)) * 8 + Math.max(0, Math.min(7, c))];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const y = (i + 0.5) / 4 - 0.5, x = (j + 0.5) / 4 - 0.5;
    const r0 = Math.floor(y), c0 = Math.floor(x), fy = y - r0, fx = x - c0;
    out.push(at(r0, c0) * (1 - fx) * (1 - fy) + at(r0, c0 + 1) * fx * (1 - fy) + at(r0 + 1, c0) * (1 - fx) * fy + at(r0 + 1, c0 + 1) * fx * fy);
  }
  return out;
})();

// the film strip under the digit: 4 rows of 16 frames, winding back and forth
const FS = {x0: 120, x1: 760, y0: 652, pitch: 64, fw: 40, band: 50};
const STRIP_D = (() => {
  const {x0, x1, y0, pitch} = FS, r = pitch / 2;
  let d = `M${x0},${y0} H${x1}`;
  for (let k = 1; k < 4; k++) {
    const y = y0 + k * pitch;
    d += k % 2 ? ` A${r},${r} 0 0 1 ${x1},${y} H${x0}` : ` A${r},${r} 0 0 0 ${x0},${y} H${x1}`;
  }
  return d;
})();
const ROW_L = FS.x1 - FS.x0, ARC_L = Math.PI * FS.pitch / 2, STRIP_L = 4 * ROW_L + 3 * ARC_L;
/** Position along the strip (px from its start) of frame j, and its centre. */
const frameAt = (j: number) => {
  const row = Math.floor(j / 16), k = j % 16;
  const along = row * (ROW_L + ARC_L) + (k + 0.5) * (ROW_L / 16);
  const cx = row % 2 ? FS.x1 - (k + 0.5) * (ROW_L / 16) : FS.x0 + (k + 0.5) * (ROW_L / 16);
  return {along, cx, cy: FS.y0 + row * FS.pitch};
};
const Frame: React.FC<{cx: number; cy: number; o: number}> = ({cx, cy, o}) => (
  <g opacity={o}>
    <rect x={cx - 15} y={cy - 14} width={30} height={28} rx={3} fill={rgba(C.text, 0.16)} stroke={rgba(C.text, 0.35)} strokeWidth={1.2} />
    <rect x={cx - 4} y={cy - 22} width={8} height={4} rx={1} fill={rgba(C.text, 0.4)} />
    <rect x={cx - 4} y={cy + 18} width={8} height={4} rx={1} fill={rgba(C.text, 0.4)} />
  </g>
);

const FALLS: [number, number, number, number][] = [[150, 70, 88, 36], [30, 70, 88, 36], [90, 62, 70, 30]];
const TAGS: [string, string][] = [['19.52s', 'memory and time'], ['21.84s', 'examples needed'], ['25.68s', 'room to fit noise'], ['28.8s', 'cost to measure']];

/** Animation S0-1: the three fades up smooth, is scanned into 64 cells that print their values; a flower (illustration)
    gets teal dimension lines and its four numbers; film strips run out, 64 frames against 4; the costs clip on as tags. */
export const F01: React.FC = () => {
  const S = useS();
  const DX = 190, DY = 150, CELL = 52;
  const up = S.lin('0.48s', 24), scan = S.lin('1.92s', 14);
  const run = S.ease('17.12s', 50), run4 = S.ease('17.12s', 20, 6);
  // flower: centre and the parts that get dimension lines
  const FX = 1360, FY = 360;
  const dl = (k: string, dd = 0) => S.ease(k, 12, dd);
  return (
    <>
      <Svg>
        {/* the handwritten three: smooth, then scanned */}
        <g opacity={up * (1 - scan)}>
          <rect x={DX - 3} y={DY - 3} width={8 * CELL + 6} height={8 * CELL + 6} fill="#0d0e11" rx={4} />
          {SMOOTH.map((v, i) => <rect key={i} x={DX + (i % 32) * CELL / 4} y={DY + Math.floor(i / 32) * CELL / 4} width={CELL / 4 + 0.6} height={CELL / 4 + 0.6} fill={grey(v)} />)}
        </g>
        {scan > 0 ? <Digit x={DX} y={DY} cell={CELL} o={scan} grid={scan} num={i => S.lin('6.08s', 6, (Math.floor(i / 8) + (i % 8)) * 1.4)} /> : null}

        {/* the flower (illustration): three falls (sepals) and three standards (petals) */}
        {S.on('8.24s') ? <g opacity={S.lin('8.24s', 14)}>
          <path d={`M${FX},${FY + 40} C${FX - 6},${FY + 140} ${FX + 8},${FY + 200} ${FX},${FY + 250}`} stroke={C.green} strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d={`M${FX + 2},${FY + 190} q60,-30 92,-92`} stroke={C.green} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />
          {FALLS.map(([t, d, rx, ry]) => { const cx = FX + Math.cos(t * Math.PI / 180) * d, cy = FY + 20 + Math.sin(t * Math.PI / 180) * d; return (
            <ellipse key={t} cx={cx} cy={cy} rx={rx} ry={ry} fill={rgba(C.violet, 0.34)} stroke={C.violet} strokeWidth={3} transform={`rotate(${t} ${cx} ${cy})`} />); })}
          <ellipse cx={FX} cy={FY - 40} rx={22} ry={62} fill={rgba(C.violet, 0.62)} stroke="#d6cbff" strokeWidth={2.5} />
          <circle cx={FX} cy={FY + 6} r={14} fill={C.gold} opacity={0.9} />
        </g> : null}
        {/* dimension lines: a sepal (the fall at lower right), then a petal (the standard on top) */}
        {(() => {
          // the fall at lower right (a sepal), and the upright standard (a petal)
          const a = 30 * Math.PI / 180, cx = FX + Math.cos(a) * 70, cy = FY + 20 + Math.sin(a) * 70;
          const ux = Math.cos(a), uy = Math.sin(a), nx = uy, ny = -ux;
          const L = 88, Wd = 36, off = 52;
          const len = dl('10.72s'), wid = dl('11.28s');
          const pcx = FX, pcy = FY - 40, pL = 62, pW = 22;
          const plen = dl('12.8s'), pwid = dl('12.8s', 10);
          const dim = (x1: number, y1: number, x2: number, y2: number, p: number, k: string) => p > 0 ? <g key={k} opacity={p}>
            <line x1={x1} y1={y1} x2={lerp(x1, x2, p)} y2={lerp(y1, y2, p)} stroke={C.teal} strokeWidth={3} />
            <circle cx={x1} cy={y1} r={4} fill={C.teal} /><circle cx={lerp(x1, x2, p)} cy={lerp(y1, y2, p)} r={4} fill={C.teal} />
          </g> : null;
          return <g>
            {dim(cx - ux * L + nx * off, cy - uy * L + ny * off, cx + ux * L + nx * off, cy + uy * L + ny * off, len, 'sl')}
            {dim(cx + ux * (L + 18) - nx * Wd, cy + uy * (L + 18) - ny * Wd, cx + ux * (L + 18) + nx * Wd, cy + uy * (L + 18) + ny * Wd, wid, 'sw')}
            {dim(pcx - 46, pcy - pL, pcx - 46, pcy + pL - 30, plen, 'pl')}
            {dim(pcx - pW, pcy - pL - 20, pcx + pW, pcy - pL - 20, pwid, 'pw')}
          </g>;
        })()}

        {/* s1: film strips, one frame per input */}
        {run > 0 ? <g>
          <path d={STRIP_D} fill="none" stroke="#0b0c0f" strokeWidth={FS.band} strokeDasharray={`${STRIP_L} ${STRIP_L}`} strokeDashoffset={STRIP_L * (1 - run)} />
          <path d={STRIP_D} fill="none" stroke={rgba(C.slate, 0.35)} strokeWidth={FS.band + 3} strokeDasharray={`${STRIP_L} ${STRIP_L}`} strokeDashoffset={STRIP_L * (1 - run)} style={{mixBlendMode: 'screen'}} opacity={0.25} />
          {Array.from({length: 64}, (_, j) => { const fa = frameAt(j); return <Frame key={j} cx={fa.cx} cy={fa.cy} o={clamp01((run * STRIP_L - fa.along) / 30)} />; })}
        </g> : null}
        {run4 > 0 ? <g>
          <rect x={1250} y={727 - FS.band / 2} width={4 * 40 * run4} height={FS.band} fill="#0b0c0f" />
          {[0, 1, 2, 3].map(j => <Frame key={j} cx={1270 + j * 40} cy={727} o={clamp01(run4 * 4 - j)} />)}
        </g> : null}
        {/* the costs, clipped onto the long strip */}
        {TAGS.map(([k, t], i) => S.on(k) ? (
          <g key={k} opacity={S.lin(k, 10)}>
            <line x1={FS.x1 + FS.pitch / 2 + 4} y1={FS.y0 + i * FS.pitch} x2={850} y2={FS.y0 + i * FS.pitch} stroke={C.gold} strokeWidth={2.5} />
            <circle cx={FS.x1 + FS.pitch / 2 + 4} cy={FS.y0 + i * FS.pitch} r={6} fill={C.gold} />
          </g>
        ) : null)}
      </Svg>
      <Illus x={1570} y={250} at="8.24s" />
      <Lbl at="6.08s" x={DX + 4 * CELL} y={DY + 8 * CELL + 14} anchor="c" width={600} s={30} c={C.dim}>8 × 8 = 64 numbers</Lbl>
      <Lbl at="13.84s" x={1450} y={636} anchor="c" width={700} s={36} mono c={C.teal}>5.1 · 3.5 · 1.4 · 0.2 cm</Lbl>
      <Lbl at="17.12s" d={40} x={68} y={FS.y0 + 3 * FS.pitch - 20} anchor="r" width={100} s={34} mono c={C.gold}>64</Lbl>
      <Lbl at="17.12s" d={20} x={1430} y={727 - 20} s={34} mono c={C.gold}>4</Lbl>
      {TAGS.map(([k, t], i) => (
        <Lbl key={k} at={k} x={858} y={FS.y0 + i * FS.pitch - 20} s={28} c={C.text} style={{background: rgba(C.gold, 0.14), border: `2px solid ${rgba(C.gold, 0.7)}`, borderRadius: 10, padding: '2px 12px'}}>{t}</Lbl>
      ))}
      <Lbl at="32.28s" x={1360} y={850} anchor="c" width={800} s={46} w={800} c={C.gold}>do we need them all?</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0-2 Title: Keep the Spread
const CARD = {y: 330, h: 560, w: 760};
const LX = 140, RX = 1020;
/** Animation S0-2: an iris opens on the title (iris-wipe); two cards: select keeps two chips and drops two through the edge;
    extract stacks four negatives into one exposure, z₁. */
export const F02: React.FC = () => {
  const S = useS();
  // iris: frames 0 .. '1.6 s'; radius from 0 to past the corner (8 blades: inradius = R cos 22.5°)
  const ip = S.ease('0s', 48);
  const irisOn = !S.on('0s', 49);
  const rise = S.ease('s1', 22);
  const tY = lerp(380, 150, rise), tS = lerp(124, 72, rise);
  const cardO = S.lin('s1', 14, 6);
  // select card
  const chipY = CARD.y + 230;
  const cx = (i: number, X: number) => X + 130 + i * 166;
  const keep = S.lin('5.44s', 10), away = S.ease('8.84s', 26);
  // extract card
  const neg = S.lin('10.72s', 12), comb = S.ease('14.24s', 30);
  const mid = RX + CARD.w / 2;
  return (
    <>
      <Txt x={960} y={tY} anchor="c" width={1600} s={tS} w={800} c={C.text}>Keep the Spread</Txt>
      <Txt x={960} y={tY + tS * 1.15} anchor="c" width={1600} s={lerp(40, 30, rise)} w={500} c={C.dim}>Choosing fewer inputs, or building better ones</Txt>
      {cardO > 0 ? <Svg>
        <defs>
          <clipPath id="selclip"><rect x={LX} y={CARD.y} width={CARD.w} height={CARD.h} rx={24} /></clipPath>
        </defs>
        {[LX, RX].map((X, k) => <g key={X} opacity={cardO}>
          <rect x={X} y={CARD.y} width={CARD.w} height={CARD.h} rx={24} fill={C.panel} stroke={rgba(k ? C.gold : C.blue, 0.5)} strokeWidth={2} />
          <rect x={X} y={CARD.y} width={CARD.w} height={6} rx={3} fill={k ? C.gold : C.blue} />
        </g>)}
        {/* select: four chips, two stay lit, two slide out through the card's left edge */}
        {S.on('4.64s') ? <g clipPath="url(#selclip)">
          {[0, 1, 2, 3].map(i => {
            const p = S.sp('4.64s', i * 4);
            const drop = i < 2;
            const dx = drop ? -away * (520 + (1 - i) * 0) : 0;
            const lit = drop ? 1 - keep * 0.75 : 1;
            return <SChip key={i} x={cx(i, LX) + dx} y={chipY + (1 - p) * 30} w={132} h={66} s={34} c={drop ? C.slate : C.blue} fill={drop ? 0.08 : 0.18 + 0.2 * keep} o={Math.min(1, p * 1.5) * lit} t={`x${'₁₂₃₄'[i]}`} />;
          })}
        </g> : null}
        {/* extract: four negatives slide into one multiple exposure */}
        {S.on('10.72s') ? <g>
          {[0, 1, 2, 3].map(i => {
            const x = lerp(cx(i, RX), mid + (i - 1.5) * 10, comb), p = S.sp('10.72s', i * 4);
            return <g key={i} opacity={neg * Math.min(1, p * 1.5) * (1 - 0.6 * smooth((comb - 0.85) / 0.15))} style={{mixBlendMode: 'screen'}}>
              <rect x={x - 66} y={chipY - 33} width={132} height={66} rx={33} fill={rgba(C.text, 0.32)} stroke={rgba(C.text, 0.7)} strokeWidth={2} />
              <text x={x} y={chipY + 12} textAnchor="middle" fill={C.bg} fontFamily={MONO} fontWeight={700} fontSize={34} opacity={1 - comb}>{`x${'₁₂₃₄'[i]}`}</text>
            </g>;
          })}
          {comb > 0.85 ? <SChip x={mid} y={chipY} w={150} h={72} s={38} c={C.gold} fill={0.3} o={smooth((comb - 0.85) / 0.15)} t="z₁" /> : null}
        </g> : null}
        {/* iris-wipe needs nothing here: the cover is a separate layer */}
      </Svg> : null}
      <Lbl at="4.64s" x={LX + 40} y={CARD.y + 40} s={44} w={800} c={C.blue}>select</Lbl>
      <Lbl at="5.44s" x={LX + 40} y={CARD.y + 108} s={30} c={C.dim} w={600}>keep a few of the inputs you have</Lbl>
      <Lbl at="8.84s" x={LX + 40} y={chipY + 70} s={28} c={C.dim} w={600}>the rest thrown away</Lbl>
      <Lbl at="10.72s" x={RX + 40} y={CARD.y + 40} s={44} w={800} c={C.gold}>extract</Lbl>
      <Lbl at="10.72s" d={6} x={RX + 40} y={CARD.y + 108} s={30} c={C.dim} w={600}>build a few new inputs</Lbl>
      <Lbl at="14.24s" d={30} x={mid} y={chipY + 70} anchor="c" width={600} s={30} c={C.gold} w={700}>a mix of all four</Lbl>
      <Lbl at="19.2s" x={LX + CARD.w / 2} y={CARD.y + CARD.h - 90} anchor="c" width={700} s={34} c={C.text} w={700}>greedy subset selection</Lbl>
      <Lbl at="21.04s" x={mid} y={CARD.y + CARD.h - 90} anchor="c" width={700} s={34} c={C.text} w={700}>principal components</Lbl>
      {/* the lens: a black cover with an iris opening in it (iris-wipe hides what lies inside its radius) */}
      {irisOn ? (
        <Fx x={0} y={0} w={1920} h={1080} effects={S.on('0s') ? [irisWipe({center: [0.5, 0.5], points: 8, outerRadius: Math.max(0, Math.min(2000, 1300 * ip)), rotation: 50 * ip, feather: 4})] : []}>
          <div style={{position: 'absolute', inset: 0, background: '#050506'}} />
        </Fx>
      ) : null}
    </>
  );
};
