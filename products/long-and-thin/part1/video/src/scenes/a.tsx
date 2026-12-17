// Chapters 0 and 1: cold open; why deep.
import React from 'react';
import {linearProgressivePixelate} from '@remotion/effects/linear-progressive-pixelate';
import {whiteNoise} from '@remotion/effects/white-noise';
import {C, FONT, MONO, In, T, H, Svg, Chip, rgba, useS} from '../kit';
import {P, Fx, Illus, Lbl, Txt, lerp, clamp01, FAT_W, THIN_W, SEVEN28, VANISH} from './_shared';

// ---------------------------------------------------------------- shared drawing helpers
/** A layered network: columns of circles with all connections between neighbouring columns. */
export const Net: React.FC<{x: number; y: number; w: number; h: number; sizes: number[]; r?: number; o?: number; lit?: (l: number) => string | null; lineO?: number; colHL?: number}> = ({x, y, w, h, sizes, r = 9, o = 1, lit = () => null, lineO = 0.25}) => {
  const L = sizes.length, cx = (l: number) => x + (w * l) / (L - 1);
  const cy = (l: number, i: number) => y + h / 2 + (i - (sizes[l] - 1) / 2) * Math.min(h / Math.max(1, sizes[l] - 1), r * 3.2);
  return (
    <g opacity={o}>
      {sizes.slice(1).map((n, l) => Array.from({length: sizes[l]}, (_, i) => Array.from({length: n}, (_, j) => <line key={`${l}_${i}_${j}`} x1={cx(l)} y1={cy(l, i)} x2={cx(l + 1)} y2={cy(l + 1, j)} stroke={rgba(C.slate, lineO)} strokeWidth={1} />)))}
      {sizes.map((n, l) => Array.from({length: n}, (_, i) => <circle key={`${l}_${i}`} cx={cx(l)} cy={cy(l, i)} r={r} fill={lit(l) ? rgba(lit(l)!, 0.85) : C.panel2} stroke={lit(l) || C.slate} strokeWidth={2.5} />))}
    </g>
  );
};
/** The 28 x 28 seven as SVG cells. */
export const SevenGrid: React.FC<{x: number; y: number; cell: number; o?: number}> = ({x, y, cell, o = 1}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={28 * cell} height={28 * cell} fill="#05070f" />
    {SEVEN28.flatMap((row, r) => row.map((v, c) => (v > 0 ? <rect key={`${r}_${c}`} x={x + c * cell} y={y + r * cell} width={cell} height={cell} fill={`rgba(240,244,255,${v})`} /> : null)))}
  </g>
);

// ---------------------------------------------------------------- S0001 Long and thin (linearProgressivePixelate)
export const THUMBS = ['pixels', 'edges', 'corners and arcs', 'parts', 'a digit'];
export const Thumb: React.FC<{k: number; s: number}> = ({k, s}) => {
  // what each layer responds to, drawn schematically (illustration)
  const st = {stroke: '#e8ecf8', strokeWidth: s * 0.06, fill: 'none', strokeLinecap: 'round' as const};
  return (
    <svg width={s} height={s} style={{position: 'absolute', left: 0, top: 0}}>
      <rect width={s} height={s} fill="#05070f" />
      {k === 0 ? Array.from({length: 49}, (_, i) => <rect key={i} x={(i % 7) * s / 7 + 2} y={Math.floor(i / 7) * s / 7 + 2} width={s / 7 - 4} height={s / 7 - 4} fill={`rgba(240,244,255,${(i * 37) % 11 / 11})`} />) : null}
      {k === 1 ? [[0.15, 0.2, 0.45, 0.2], [0.6, 0.3, 0.6, 0.6], [0.2, 0.75, 0.45, 0.55], [0.7, 0.8, 0.85, 0.65]].map((l, i) => <line key={i} x1={l[0] * s} y1={l[1] * s} x2={l[2] * s} y2={l[3] * s} {...st} />) : null}
      {k === 2 ? <><path d={`M${0.15 * s},${0.25 * s} L${0.5 * s},${0.25 * s} L${0.4 * s},${0.55 * s}`} {...st} /><path d={`M${0.55 * s},${0.8 * s} A${0.2 * s},${0.2 * s} 0 0 1 ${0.85 * s},${0.6 * s}`} {...st} /></> : null}
      {k === 3 ? <path d={`M${0.2 * s},${0.25 * s} L${0.75 * s},${0.25 * s}`} {...st} strokeWidth={s * 0.08} /> : null}
      {k === 4 ? <path d={`M${0.22 * s},${0.22 * s} L${0.78 * s},${0.22 * s} L${0.45 * s},${0.82 * s}`} {...st} strokeWidth={s * 0.09} /> : null}
    </svg>
  );
};
export const S0001: React.FC = () => {
  const S = useS();
  const fatO = S.lin('fat', 12) * (1 - 0.6 * S.lin('thin', 12));
  const thumbs = S.on('layers');
  const TS = 150, TX = 760, TY = 660;
  return (
    <>
      <Svg>
        <Net x={160} y={260} w={420} h={360} sizes={[6, 26, 3]} r={6} o={fatO} />
        {S.on('thin') ? <Net x={760} y={300} w={1000} h={260} sizes={[6, 5, 5, 5, 5, 5, 3]} r={9} o={S.lin('thin', 14)} lit={l => (thumbs && l >= 1 && l <= 5 && S.on('layers', (l - 1) * 14) ? C.teal : null)} /> : null}
      </Svg>
      <Lbl at="fat" d={10} x={160} y={650} c={C.dim} s={24}>short and fat</Lbl>
      <Lbl at="fat" d={16} x={160} y={688} c={C.text} s={26} mono>{`${FAT_W.toLocaleString('en-GB')} weights`}</Lbl>
      <Lbl at="thin" d={10} x={760} y={250} c={C.gold} s={24}>long and thin</Lbl>
      <Lbl at="thin" d={16} x={1460} y={250} c={C.gold} s={26} mono>{`${THIN_W.toLocaleString('en-GB')} weights`}</Lbl>
      <Lbl at="fat" d={24} x={160} y={730} c={C.dim} s={20}>784 inputs → 10 outputs (illustration)</Lbl>
      {thumbs ? <div style={{position: 'absolute', left: TX, top: TY, opacity: S.lin('layers', 12)}}>
        <Fx w={5 * (TS + 50)} h={TS} effects={S.on('abstract') ? [linearProgressivePixelate({start: [0, 0.5], end: [1, 0.5], startBlockSize: 1, endBlockSize: Math.max(1, 1 + 17 * S.ease('abstract', 30))} as any)] : []}>
          <div style={{position: 'absolute', inset: 0, background: C.bg}}>
            {THUMBS.map((t, k) => <div key={t} style={{position: 'absolute', left: k * (TS + 50), top: 0, width: TS, height: TS, opacity: S.lin('layers', 10, k * 14)}}><Thumb k={k} s={TS} /></div>)}
          </div>
        </Fx>
      </div> : null}
      {THUMBS.map((t, k) => <Lbl key={t} at="layers" d={k * 14 + 6} x={TX + k * (TS + 50) + TS / 2} y={TY + TS + 12} c={C.dim} s={20} center>{t}</Lbl>)}
      <Lbl at="abstract" d={20} x={TX} y={TY + TS + 60} c={C.teal} s={26}>less detail, more meaning: features learned, not designed</Lbl>
      <Illus x={1600} y={TY - 46} o={S.lin('layers', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0002 What's ahead (layer tower)
const AHEAD = ['why depth', 'units that keep learning', 'backprop through many layers', 'faster training', 'keeping it from memorizing'];
export const S0002: React.FC = () => {
  const S = useS();
  return (
    <>
      <Svg>
        {AHEAD.map((t, k) => { const y = 860 - k * 110, on = S.on('t' + (k + 1)); return <g key={t} opacity={S.lin('tower', 10, k * 4)}>
          <rect x={700} y={y} width={520} height={80} rx={14} fill={on ? rgba(C.teal, 0.2) : C.panel2} stroke={on ? C.teal : C.slate} strokeWidth={3} />
          {Array.from({length: 7}, (_, i) => <circle key={i} cx={740 + i * 72} cy={y + 40} r={11} fill={on ? C.teal : C.panel} stroke={C.slate} strokeWidth={2} />)}
        </g>; })}
      </Svg>
      {AHEAD.map((t, k) => <Lbl key={t} at={'t' + (k + 1)} d={4} x={1260} y={880 - k * 110} c={C.text} s={28}>{t}</Lbl>)}
      <In at="t5" d={30} x={0} y={180} w={1920}><T s={96} w={800} center>Long and Thin</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0101 Learned features
export const S0101: React.FC = () => {
  const S = useS();
  const grow = S.ease('stack', 30);
  const Card: React.FC<{x: number; t: string; c: string; children: React.ReactNode; at: string}> = ({x, t, c, children, at}) => (
    <In at={at} x={x} y={300}>
      <div style={{width: 460, height: 420, borderRadius: 18, background: C.panel2, border: `2px solid ${c}`, position: 'relative', color: C.text}}>
        <div style={{position: 'absolute', left: 24, top: 18, fontFamily: FONT, fontWeight: 800, fontSize: 28, color: c}}>{t}</div>
        {children}
      </div>
    </In>
  );
  return (
    <>
      <H color={C.blue}>Learned features</H>
      <Card x={140} t="by hand" c={C.slate} at="cards"><div style={{position: 'absolute', left: 40, top: 150, fontFamily: MONO, fontSize: 40, color: C.text}}>x₁², x₁x₂, …</div><div style={{position: 'absolute', left: 40, top: 240, fontFamily: FONT, fontSize: 24, color: C.dim}}>you must know what's good</div></Card>
      <Card x={730} t="unsupervised" c={C.slate} at="cards">
        <svg width={460} height={420} style={{position: 'absolute', left: 0, top: 0}}>
          {Array.from({length: 40}, (_, i) => { const t = (i / 40 - 0.5) * 3, e = Math.sin(i * 7.1) * 0.5; return <circle key={i} cx={230 + t * 90 - e * 30} cy={230 - t * 50 - e * 50} r={6} fill={P.raw} />; })}
          <line x1={60} y1={330} x2={400} y2={130} stroke={C.gold} strokeWidth={4} />
        </svg>
        <div style={{position: 'absolute', left: 40, top: 360, fontFamily: FONT, fontSize: 24, color: C.dim}}>no labels</div>
      </Card>
      <Card x={1320} t="learned with the labels" c={C.gold} at="cards">
        <svg width={460} height={420} style={{position: 'absolute', left: 0, top: 0}}>
          <Net x={60} y={90} w={340} h={260} sizes={[4, ...Array.from({length: 1 + Math.round(3 * grow)}, (_, k) => 5 - k), 2]} r={10} lit={l => (S.on('learned') && l > 0 && l < 2 + Math.round(3 * grow) ? C.gold : null)} />
        </svg>
      </Card>
      <Lbl at="stack" d={30} x={1320} y={760} c={C.gold} s={26}>levels of abstraction, learned together</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0102 End to end
const PAIRS = [{i: 'The cat sleeps.', o: 'Le chat dort.'}, {i: '[ an image ]', o: 'A cat on a sofa.'}, {i: '[ game screen ]', o: '→ move left'}];
export const S0102: React.FC = () => {
  const S = useS();
  const k = S.on('swap') ? Math.min(2, Math.floor((S.f - S.at('swap')) / 80)) : 0;
  const learned = S.on('learned');
  const flow = S.on('learned', 20) ? clamp01((S.f - S.at('learned', 20)) / 60) : -1;
  return (
    <>
      <H color={C.blue}>End to end</H>
      <Svg>
        <g opacity={S.lin('shape', 12)}>
          <polygon points="520,380 880,500 880,620 520,740" fill={rgba(C.teal, 0.12)} stroke={C.teal} strokeWidth={3} />
          <rect x={890} y={500} width={140} height={120} rx={12} fill={learned ? rgba(C.gold, 0.25) : C.panel2} stroke={learned ? C.gold : C.slate} strokeWidth={3} />
          <polygon points="1040,500 1400,380 1400,740 1040,620" fill={rgba(C.violet, 0.12)} stroke={C.violet} strokeWidth={3} />
          {flow >= 0 && flow < 1 ? <circle cx={lerp(400, 1520, flow)} cy={560} r={14} fill={C.teal} /> : null}
        </g>
      </Svg>
      <Lbl at="shape" d={10} x={700} y={770} c={C.teal} s={26} center>encoder</Lbl>
      <Lbl at="shape" d={10} x={1220} y={770} c={C.violet} s={26} center>decoder</Lbl>
      <Txt x={960} y={636} c={learned ? C.gold : C.dim} s={22} center width={200} o={S.lin('shape', 12)}>{learned ? 'learned' : 'code'}</Txt>
      {S.on('swap') ? <><Txt x={140} y={540} c={C.text} s={30} mono width={360}>{PAIRS[k].i}</Txt><Txt x={1440} y={540} c={C.text} s={30} mono width={420}>{PAIRS[k].o}</Txt></> : null}
      <In at="compiler" x={700} y={860}><Chip color={C.slate} size={26}>like a compiler: front end · intermediate form · back end</Chip></In>
      <Lbl at="learned" d={10} x={960} y={300} c={C.gold} s={28} center>nobody designs the middle: trained end to end</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0103 The price (whiteNoise)
export const S0103: React.FC = () => {
  const S = useS();
  const t = S.on('fade') ? clamp01((S.f - S.at('fade', 10)) / 120) : 0;
  const N = 10, x0 = 200, x1 = 1500, y = 470;
  const pos = lerp(x1, x0, t);
  const strip = (
    <svg width={x1 - x0 + 120} height={240} style={{position: 'absolute', left: 0, top: 0}}>
      <rect width={x1 - x0 + 120} height={240} fill={C.bg} />
      {Array.from({length: N}, (_, i) => <rect key={i} x={20 + i * ((x1 - x0) / (N - 1)) - 18} y={40} width={36} height={160} rx={8} fill={C.panel2} stroke={C.slate} strokeWidth={2} />)}
      {S.on('fade') ? Array.from({length: N}, (_, i) => { const k = N - 1 - i, cx = 20 + i * ((x1 - x0) / (N - 1)); return 20 + (pos - x0) <= cx + 1 ? <circle key={'e' + i} cx={cx} cy={120} r={26} fill={C.red} opacity={Math.max(0.1, 0.72 ** k)} /> : null; }) : null}
      {S.on('fade') && t < 1 ? <circle cx={20 + (pos - x0)} cy={120} r={30} fill={C.red} opacity={Math.max(0.15, 0.72 ** Math.round((1 - (pos - x0) / (x1 - x0)) * 9))} /> : null}
    </svg>
  );
  const noiseAmt = S.on('fade') ? clamp01(t * 1.2) : 0;
  return (
    <>
      <H color={C.blue}>The price</H>
      <In at="gpu" x={160} y={280}><Chip color={C.slate} size={26}>more memory and computation: GPUs made it affordable</Chip></In>
      <div style={{position: 'absolute', left: x0 - 20, top: y - 120, opacity: S.lin('fade', 10)}}>
        <Fx w={x1 - x0 + 120} h={240} effects={[whiteNoise({amount: 0.35 * noiseAmt * clamp01((x1 - pos) / (x1 - x0)) * (1 - S.lin('old', 30)), seed: S.f % 50} as any)]}>{strip}</Fx>
      </div>
      <Lbl at="fade" d={4} x={x1 - 60} y={y + 140} c={C.dim} s={22}>output</Lbl>
      <Lbl at="fade" d={4} x={x0 - 20} y={y + 140} c={C.dim} s={22}>first layer</Lbl>
      <Lbl at="fade" d={60} x={x0} y={y + 190} c={C.red} s={28}>the error fades: vanishing gradient</Lbl>
      {S.on('old') ? <Svg>{[0, 1, 2].map(k => { const snap = S.ease('old', 30, 90), x = lerp(260 + k * 260, 300, snap), yy = lerp(800, 700 + k * 90, snap); return <g key={k} opacity={S.lin('old', 10, k * 20)}>
        <polygon points={`${x},${yy} ${x + 140},${yy} ${x + 70},${yy + 40}`} fill={rgba(C.teal, 0.15)} stroke={C.teal} strokeWidth={2.5} />
        <polygon points={`${x + 70},${yy + 40} ${x},${yy + 80} ${x + 140},${yy + 80}`} fill={rgba(C.teal, 0.15)} stroke={C.teal} strokeWidth={2.5} />
        <text x={x + 156} y={yy + 52} fill={C.green} fontFamily={FONT} fontWeight={800} fontSize={30} opacity={1 - snap}>✓</text>
      </g>; })}</Svg> : null}
      <Lbl at="old" d={100} x={480} y={790} c={C.dim} s={24}>layer by layer as autoencoders, then fine-tuned</Lbl>
      <In at="today" x={1100} y={830}><Chip color={C.gold} size={26}>today: end to end, with transfer</Chip></In>
    </>
  );
};
