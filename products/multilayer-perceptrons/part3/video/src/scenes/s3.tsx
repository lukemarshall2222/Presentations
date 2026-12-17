// Scenes for section 3: Autoencoders
import React from 'react';
import {noiseDisplacement} from '@remotion/effects/noise-displacement';
import {C, MONO, FONT, H, Svg, Arrow, Ring, rgba, useS, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {D, Lb, Unit, colY, Wires, Pill, Question, Cells, interpolateGrey, txt, lerp, clamp01, smooth, Sub, Sup, Hat} from '../motifs';

const AE = D.aeimg;

// ---------------------------------------------------------------- F13 The autoencoder
const IMG = {x: 110, y: 380, c: 40};
const OUT = {x: 1490, y: 380, c: 40};
const ENC = {x0: 560, x1: 900}, DEC = {x0: 1020, x1: 1360};
const MIDY = 540;
// a drawn double bar: the mono font has no ‖
const Bar2 = () => <span style={{display: 'inline-block', width: '0.42em', height: '1.05em', verticalAlign: '-0.18em', borderLeft: `3px solid ${C.text}`, borderRight: `3px solid ${C.text}`, boxSizing: 'border-box', margin: '0 0.12em'}} />;
const Recon = () => (
  <span style={{fontFamily: MONO, color: C.text}}>E = Σ<Sub>t</Sub> <Bar2 />x<Sup>t</Sup> − <Hat>x</Hat><Sup>t</Sup><Bar2 /><Sup>2</Sup></span>
);
export const F13: React.FC = () => {
  const S = useS();
  const net = S.lin('4.40s', 14);
  const narrow = S.ease('11.52s', 20);
  const half = lerp(210, 60, narrow); // half-height of the middle
  const nH = 8;
  const hidYs = colY(nH, MIDY, 52);
  const squeeze = S.lin('17.60s', 40);
  const pour = S.lin('22.72s', 40);
  const codeIn = S.lin('17.60s', 10, 32);
  const codeLit = S.lin('30.04s', 10);
  const inCols = colY(9, MIDY, 46), outCols = inCols;
  // the input and the rebuilt image
  const cells = (src: number[][], o: {x: number; y: number; c: number}, k: number) => src.flatMap((row, i) => row.map((v, j) => ({v, x: o.x + j * o.c, y: o.y + i * o.c, k: i * 8 + j})));
  const inC = cells(AE.x, IMG, 0), outC = cells(AE.xh, OUT, 1);
  const slot = (k: number): [number, number] => [960, MIDY + ((k % 8) - 3.5) * 6];
  return (
    <>
      <H color={C.cyan}>The autoencoder</H>
      <Svg>
        {/* encoder and decoder: two trapezoids that meet in a narrow middle */}
        {net > 0 ? (
          <g opacity={net}>
            <path d={`M${ENC.x0},${MIDY - 230} L${ENC.x1},${MIDY - half} L${ENC.x1},${MIDY + half} L${ENC.x0},${MIDY + 230} Z`} fill={rgba(C.violet, 0.07)} stroke={rgba(C.violet, 0.55)} strokeWidth={3} />
            <path d={`M${DEC.x1},${MIDY - 230} L${DEC.x0},${MIDY - half} L${DEC.x0},${MIDY + half} L${DEC.x1},${MIDY + 230} Z`} fill={rgba(C.violet, 0.07)} stroke={rgba(C.violet, 0.55)} strokeWidth={3} />
            {inCols.map((y, i) => <Unit key={'i' + i} x={ENC.x0} y={y} r={13} c={C.blue} />)}
            {outCols.map((y, i) => <Unit key={'o' + i} x={DEC.x1} y={y} r={13} c={C.violet} />)}
            {narrow < 1 ? hidYs.map((y, i) => <Unit key={'h' + i} x={960} y={lerp(y, MIDY + (i < 4 ? -40 : 40), narrow)} r={16} c={C.cyan} o={i === 0 || i === 7 ? 1 : 1 - narrow} />) : null}
          </g>
        ) : null}
        {/* the two code cells */}
        {narrow >= 1 ? [0, 1].map(i => (
          <g key={i}>
            <rect x={960 - 30} y={MIDY - 64 + i * 68} width={60} height={60} rx={8} fill={rgba(C.cyan, 0.2 + 0.6 * Math.max(codeIn * (squeeze >= 1 ? 1 : 0), codeLit))} stroke={C.cyan} strokeWidth={3 + 3 * codeLit} />
          </g>
        )) : null}
        {/* the input image, and the arrow that makes it the target */}
        {S.on('1.76s') ? <Cells x={IMG.x} y={IMG.y} cell={IMG.c} v={AE.x} o={S.lin('1.76s', 12)} /> : null}
        <Arrow x1={DEC.x1 + 40} y1={300} x2={IMG.x + 200} y2={364} at="3.04s" color={C.gold} w={5} bend={50} dur={20} />
        {/* the squeeze: copies of the 64 cells crowd into the slot */}
        {S.on('17.60s') && squeeze < 1 ? inC.map(c => {
          const t = smooth(clamp01(squeeze * 1.5 - (c.k / 64) * 0.5));
          const [sx, sy] = slot(c.k);
          const sc = lerp(1, 0.12, t);
          return <rect key={c.k} x={lerp(c.x, sx, t) + 2} y={lerp(c.y, sy, t) + 2} width={(IMG.c - 4) * sc} height={(IMG.c - 4) * sc} rx={3} fill={interpolateGrey(c.v)} opacity={t < 0.97 ? 1 : 0} />;
        }) : null}
        {/* the pour: the code spreads back out into 64 cells, the rebuilt digit */}
        {S.on('22.72s') ? outC.map(c => {
          const t = smooth(clamp01(pour * 1.5 - (c.k / 64) * 0.5));
          const [sx, sy] = slot(c.k);
          const sc = lerp(0.12, 1, t);
          return <rect key={c.k} x={lerp(sx, c.x, t) + 2} y={lerp(sy, c.y, t) + 2} width={(OUT.c - 4) * sc} height={(OUT.c - 4) * sc} rx={3} fill={interpolateGrey(c.v)} opacity={t > 0.02 ? 1 : 0} />;
        }) : null}
        {S.on('22.72s') && pour >= 1 ? <rect x={OUT.x - 3} y={OUT.y - 3} width={OUT.c * 8 + 6} height={OUT.c * 8 + 6} rx={6} fill="none" stroke={C.line} strokeWidth={2} /> : null}
        {/* the reconstruction error map */}
        {S.on('26.64s') ? <Cells x={150} y={810} cell={20} v={AE.diff} mode="rose" o={S.lin('26.64s', 12)} /> : null}
      </Svg>
      <Lb x={IMG.x + 160} y={IMG.y + 340} at="1.76s" s={28} w={700} c={C.blue} center>input x</Lb>
      <Lb x={760} y={222} at="3.04s" d={10} s={28} w={700} c={C.gold}>the input is its own target</Lb>
      <Lb x={ENC.x0} y={MIDY + 224} at="4.40s" s={28} w={700} c={C.blue} center mono>64</Lb>
      <Lb x={DEC.x1} y={MIDY + 224} at="4.40s" s={28} w={700} c={C.violet} center mono>64</Lb>
      <Lb x={960} y={MIDY + 90} at="11.52s" d={14} s={30} w={700} c={C.cyan} center mono>H &lt; d</Lb>
      <Lb x={960} y={MIDY - 120} at="17.60s" d={32} s={28} w={700} c={C.cyan} center>z<Sub>1</Sub>, z<Sub>2</Sub></Lb>
      <Lb x={(ENC.x0 + ENC.x1) / 2} y={MIDY - 110} at="16.36s" s={32} w={800} c={C.violet} center>encoder</Lb>
      <Lb x={(DEC.x0 + DEC.x1) / 2} y={MIDY - 110} at="21.36s" s={32} w={800} c={C.violet} center>decoder</Lb>
      <Lb x={OUT.x + 160} y={OUT.y + 340} at="22.72s" d={30} s={28} w={700} c={C.text} center>rebuilt <span style={{fontFamily: MONO}}><Hat>x</Hat></span></Lb>
      <Lb x={340} y={812} at="26.64s" s={28} w={700} c={C.rose}>reconstruction error</Lb>
      <Lb x={340} y={858} at="26.64s" d={6} s={34} w={600} c={C.text}><Recon /></Lb>
      {/* the empty label slot */}
      {S.on('28.40s') ? (
        <div style={{position: 'absolute', left: 1080, top: 840, opacity: S.lin('28.40s', 12), display: 'flex', alignItems: 'center', gap: 18}}>
          <svg width={180} height={70}><path d="M8,35 L34,8 H172 V62 H34 Z" fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="8 6" /></svg>
          <div style={txt(30, 700, C.gold)}>no labels needed</div>
        </div>
      ) : null}
      <Lb x={960} y={MIDY + 150} at="30.04s" s={28} w={700} c={C.cyan} center>the learned representation</Lb>
    </>
  );
};

// ---------------------------------------------------------------- F14 A linear autoencoder is PCA
export const F14: React.FC = () => {
  const S = useS();
  const net = S.lin('3.20s', 12);
  const cx = [210, 450, 690];
  const tall = colY(7, 410, 36);
  const bar = {x: 130, w: 640, max: 4};
  const bw = (v: number) => (v / bar.max) * bar.w;
  const cyanW = bw(3.359) * S.ease('13.52s', 20);
  const goldW = bw(3.359) * S.ease('16.00s', Math.round((19.52 - 16.00) * 30));
  const drop = S.ease('21.04s', 18);
  const swing = S.ease('23.76s', 30);
  const sheets = S.lin('s2', 14);
  return (
    <>
      <H color={C.cyan}>A linear autoencoder is PCA</H>
      <Svg>
        {net > 0 ? (
          <g opacity={net}>
            <Wires a={tall.map(y => [cx[0], y] as [number, number])} b={[[cx[1], 370], [cx[1], 450]]} c={C.violet} o={0.25} />
            <Wires a={[[cx[1], 370], [cx[1], 450]]} b={tall.map(y => [cx[2], y] as [number, number])} c={C.violet} o={0.25} />
            {tall.map((y, i) => <Unit key={'a' + i} x={cx[0]} y={y} r={14} c={C.blue} glyph="lin" />)}
            {[370, 450].map((y, i) => <Unit key={'h' + i} x={cx[1]} y={y} r={22} c={C.cyan} glyph="lin" />)}
            {tall.map((y, i) => <Unit key={'b' + i} x={cx[2]} y={y} r={14} c={C.violet} glyph="lin" />)}
          </g>
        ) : null}
        {/* the two bars */}
        {S.on('13.52s') ? <rect x={bar.x} y={lerp(700, 812, drop)} width={cyanW} height={40} rx={8} fill={rgba(C.cyan, 0.25 + 0.5 * (1 - drop))} stroke={C.cyan} strokeWidth={4} /> : null}
        {S.on('16.00s') ? <rect x={bar.x} y={812} width={goldW} height={40} rx={8} fill={rgba(C.gold, 0.55)} stroke={drop > 0 ? 'none' : C.gold} strokeWidth={3} /> : null}
        {S.on('13.52s') ? <line x1={bar.x} y1={660} x2={bar.x} y2={880} stroke={C.dim} strokeWidth={3} /> : null}
      </Svg>
      <Lb x={cx[0]} y={556} at="4.48s" s={30} w={700} c={C.blue} center mono>64</Lb>
      <Lb x={cx[1]} y={556} at="6.00s" s={30} w={700} c={C.cyan} center mono>2</Lb>
      <Lb x={cx[2]} y={556} at="7.32s" s={30} w={700} c={C.violet} center mono>64</Lb>
      <Lb x={cx[0] - 80} y={240} at="3.20s" s={26} w={600} c={C.dim}>linear units, no sigmoid</Lb>
      <Lb x={130} y={608} at="8.96s" s={26} w={600} c={C.dim}>gradient descent on 1,200 digit images · one simulation</Lb>
      <Lb x={bar.x} y={lerp(660, 772, drop) - 6} at="13.52s" s={28} w={700} c={C.cyan}>autoencoder: <span style={{fontFamily: MONO}}>3.359</span> per image</Lb>
      <Lb x={bar.x} y={862} at="16.00s" s={28} w={700} c={C.gold}>PCA, 2 components{S.on('19.52s') ? <span style={{fontFamily: MONO}}>: 3.359</span> : null}</Lb>
      {/* two sheets in 3D: the plane the codes span settles onto the principal plane */}
      {sheets > 0 ? (
        <div style={{position: 'absolute', left: 960, top: 250, width: 860, height: 560, perspective: 1600, opacity: sheets}}>
          <div style={{position: 'absolute', left: 150, top: 110, width: 560, height: 360, transformStyle: 'preserve-3d', transform: 'rotateX(58deg) rotateZ(-22deg)'}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: rgba(C.gold, 0.22), border: `3px solid ${C.gold}`}} />
            <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: rgba(C.cyan, 0.2), border: `3px solid ${C.cyan}`, transformOrigin: '50% 50%', transform: `rotateY(${lerp(-38, 0, swing)}deg) rotateX(${lerp(24, 0, swing)}deg) translateZ(${lerp(40, 1, swing)}px)`}} />
          </div>
        </div>
      ) : null}
      <Lb x={1000} y={270} at="s2" s={28} w={700} c={C.cyan}>the plane the codes span</Lb>
      <Lb x={1500} y={740} at="s2" s={28} w={700} c={C.gold}>the principal plane</Lb>
      <Svg>
        {S.on('25.20s') ? <g opacity={S.lin('25.20s', 10)}><path d="M1080,840 A70,70 0 0 1 1150,810" fill="none" stroke={C.text} strokeWidth={1.5} /><line x1={1080} y1={840} x2={1170} y2={840} stroke={C.text} strokeWidth={1.5} /><line x1={1080} y1={840} x2={1160} y2={806} stroke={C.text} strokeWidth={1.5} /></g> : null}
        {S.on('28.80s') ? <g opacity={S.lin('28.80s', 10)}><path d="M1380,840 A70,70 0 0 1 1446,816" fill="none" stroke={C.text} strokeWidth={1.5} /><line x1={1380} y1={840} x2={1470} y2={840} stroke={C.text} strokeWidth={1.5} /><line x1={1380} y1={840} x2={1462} y2={810} stroke={C.text} strokeWidth={1.5} /></g> : null}
      </Svg>
      <Lb x={1180} y={808} at="25.20s" s={32} w={700} c={C.text} mono>0.04°</Lb>
      <Lb x={1480} y={808} at="28.80s" s={32} w={700} c={C.text} mono>1.8°</Lb>
      <Lb x={1080} y={870} at="25.20s" s={24} w={600} c={C.dim}>angles between the two planes (arcs not to scale)</Lb>
      <Lb x={960} y={940} at="31.76s" s={34} w={800} c={C.green} center>a linear autoencoder finds the principal subspace</Lb>
    </>
  );
};

// ---------------------------------------------------------------- F15 Pause: the same axes?
const PC = {x: 600, y: 600, R: 250};
const AXA = D.aeaxes.cols[1].v as number[]; // the decoder column 23.6° from PC1
const angA = Math.atan2(AXA[1], AXA[0]) * 180 / Math.PI; // in PC coordinates, y up
const scr = (deg: number, r: number): [number, number] => [PC.x + r * Math.cos(deg * Math.PI / 180), PC.y - r * Math.sin(deg * Math.PI / 180)];
export const F15: React.FC = () => {
  const S = useS();
  const pair = S.lin('14.28s', 12);
  const settle = S.ease('14.28s', S.at('19.24s') - S.at('14.28s') + 18);
  const th = angA + 200 * (1 - settle);
  const settled = S.on('19.24s', 18);
  const swap = S.ease('26.12s', 20);
  const edge = S.lin('27.96s', 12);
  const q = S.on('4.56s') ? S.lin('4.56s', 10) * (1 - S.lin('s1', 10)) : 0;
  const pcAxis = (deg: number, c: string, w = 5) => { const [x1, y1] = scr(deg + 180, PC.R), [x2, y2] = scr(deg, PC.R); return <Arrow x1={x1} y1={y1} x2={x2} y2={y2} color={c} w={w} />; };
  const lblA = scr(th, PC.R + 14), lblB = scr(th + 90, PC.R + 14);
  const pa = [lerp(lblA[0], lblB[0], swap), lerp(lblA[1], lblB[1], swap)], pb = [lerp(lblB[0], lblA[0], swap), lerp(lblB[1], lblA[1], swap)];
  return (
    <>
      <H color={C.gold}>Pause: the same axes?</H>
      <div style={{position: 'absolute', left: PC.x - 300, top: PC.y - 300, width: 600, height: 600, borderRadius: 18, background: rgba(C.slate, 0.1), border: `${3 + 3 * edge}px solid ${rgba(C.slate, 0.5 + 0.5 * edge)}`, boxSizing: 'border-box', opacity: S.lin(0, 12)}} />
      <Svg>
        <g opacity={S.lin(0, 12)}>{pcAxis(0, C.gold)}{pcAxis(90, C.gold)}</g>
        {/* the two hidden units, before the pair appears */}
        {S.on('2.24s') ? [0, 1].map(i => { const [x, y] = scr(angA + 90 * i, 170); return <circle key={i} cx={x} cy={y} r={14} fill={C.cyan} stroke={C.bg} strokeWidth={3} opacity={S.lin('2.24s', 10) * (1 - pair)} />; }) : null}
        {/* the AE pair, free to spin in the plane */}
        {pair > 0 ? (
          <g opacity={pair}>
            {[0, 90].map(o => { const [x1, y1] = scr(th + o + 180, PC.R - 30), [x2, y2] = scr(th + o, PC.R - 30); return <g key={o}><line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.cyan} strokeWidth={5} strokeLinecap="round" /><circle cx={x2} cy={y2} r={9} fill={C.cyan} /></g>; })}
            {settled ? (() => { const a = scr(th, 34), b = scr(th + 90, 34), c = scr(th + 45, 48); return <path d={`M${a[0]},${a[1]} L${c[0]},${c[1]} L${b[0]},${b[1]}`} fill="none" stroke={C.cyan} strokeWidth={3} opacity={S.lin('19.24s', 10, 18)} />; })() : null}
          </g>
        ) : null}
        {S.on('21.48s') ? (() => { const r = 150, a = scr(0, r), b = scr(angA, r); return <path d={`M${a[0]},${a[1]} A${r},${r} 0 0 1 ${b[0]},${b[1]}`} fill="none" stroke={C.gold} strokeWidth={4} opacity={S.lin('21.48s', 10)} />; })() : null}
        {/* different axes: the two pairs side by side */}
        {S.on('29.80s') ? (
          <g opacity={S.lin('29.80s', 12)}>
            {[0, 90].map(o => { const c = [1130, 860], r = 80; const e = [c[0] + r * Math.cos(o * Math.PI / 180), c[1] - r * Math.sin(o * Math.PI / 180)]; return <line key={o} x1={c[0]} y1={c[1]} x2={e[0]} y2={e[1]} stroke={C.gold} strokeWidth={5} strokeLinecap="round" />; })}
            {[0, 90].map(o => { const c = [1380, 860], r = 80; const d = (angA + o) * Math.PI / 180; return <line key={o} x1={c[0] - r * Math.cos(d) * 0.2} y1={c[1] + r * Math.sin(d) * 0.2} x2={c[0] + r * Math.cos(d)} y2={c[1] - r * Math.sin(d)} stroke={C.cyan} strokeWidth={5} strokeLinecap="round" />; })}
          </g>
        ) : null}
      </Svg>
      <Lb x={scr(0, PC.R)[0] - 10} y={scr(0, PC.R)[1] - 54} s={30} w={800} c={C.gold} right>PC1</Lb>
      <Lb x={scr(90, PC.R)[0] - 16} y={scr(90, PC.R)[1] - 6} s={30} w={800} c={C.gold} right>PC2</Lb>
      <Lb x={PC.x + 300} y={PC.y + 310} s={24} w={600} c={C.slate} right>the principal plane</Lb>
      <Lb x={scr(angA, 170)[0] + 18} y={scr(angA, 170)[1] - 16} at="2.24s" out="14.28s" s={24} w={700} c={C.cyan}>unit 1</Lb>
      <Lb x={scr(angA + 90, 170)[0] + 18} y={scr(angA + 90, 170)[1] - 16} at="2.24s" out="14.28s" s={24} w={700} c={C.cyan}>unit 2</Lb>
      {q > 0 ? <Question x={1010} y={400} w={560} o={q} s={36}>Are its two hidden units the first two principal components?</Question> : null}
      <Ring x={1760} y={160} />
      <Lb x={1010} y={360} at="9.40s" s={54} w={800} c={C.green}>not necessarily</Lb>
      {pair > 0 ? <Pill x={1010} y={470} c={C.cyan} o={pair} s={30}>reconstruction error <span style={{fontFamily: MONO, color: C.cyan}}>3.359</span></Pill> : null}
      <Lb x={1010} y={560} at="14.28s" s={28} w={600} c={C.text} width={600}>any two directions that span the plane reconstruct equally well</Lb>
      {settled ? <div style={{position: 'absolute', left: pa[0], top: pa[1], transform: 'translate(-50%, -50%)', ...txt(30, 800, C.cyan, true), opacity: S.lin('19.24s', 10, 18), whiteSpace: 'nowrap'}}>AE 1</div> : null}
      {settled ? <div style={{position: 'absolute', left: pb[0], top: pb[1], transform: 'translate(-50%, -50%)', ...txt(30, 800, C.cyan, true), opacity: S.lin('19.24s', 10, 18), whiteSpace: 'nowrap'}}>AE 2</div> : null}
      <Lb x={scr(angA / 2, 170)[0] + 12} y={scr(angA / 2, 170)[1] - 8} at="21.48s" s={30} w={800} c={C.gold} mono>23.6°</Lb>
      <Lb x={1010} y={660} at="26.12s" s={28} w={600} c={C.dim}>in no particular order</Lb>
      <Lb x={PC.x - 300} y={PC.y + 310} at="27.96s" s={28} w={800} c={C.slate}>same plane</Lb>
      <Lb x={1255} y={950} at="29.80s" s={30} w={800} c={C.text} center>different axes</Lb>
      <Lb x={1130} y={744} at="29.80s" s={24} w={700} c={C.gold} center>PCA</Lb>
      <Lb x={1380} y={744} at="29.80s" s={24} w={700} c={C.cyan} center>autoencoder</Lb>
    </>
  );
};

// ---------------------------------------------------------------- F16 Beyond linear
const CW = 410, CY0 = 270, CH = 640;
const cxs = [100, 545, 990, 1435];
// card 1: points on a curved sheet (illustration)
const CURVE = Array.from({length: 26}, (_, i) => { const u = i / 25; return [40 + u * 330, 300 - 150 * Math.sin(u * Math.PI * 1.1) + (rnd('c' + i) - 0.5) * 26]; });
// card 4: a 3-D cloud (illustration) and its map
const CLOUD = Array.from({length: 18}, (_, i) => [rnd('x' + i) * 2 - 1, rnd('y' + i) * 2 - 1, rnd('z' + i) * 2 - 1]);
const PAIRS = [[0, 5], [3, 11], [7, 14]];
const proj3 = (p: number[]): [number, number] => [205 + p[0] * 120 + p[2] * 50, 210 - p[1] * 70 + p[2] * 30];
const flat = (p: number[], k: number): [number, number] => [205 + p[0] * 130 + p[2] * 40 * k, 470 + p[1] * 50 + p[2] * 22 * k];
export const F16: React.FC = () => {
  const S = useS();
  const cards = ['nonlinear, more layers', 'denoising', 'sparse', 'learn a map'];
  const keys = ['0.24s', 's1', 's2', 's3'];
  const noise = S.on('9.20s') ? smooth(S.lin('9.20s', 12)) * (1 - smooth(S.lin('13.90s', 15))) : 0;
  const fxOn = noise > 0.01;
  const fl = S.ease('22.16s', 24);
  const mt = S.ease('26.40s', 20);
  const act = S.on('19.68s') ? [5, 12] : S.on('18.16s') ? [2, 10] : [];
  const actP = S.on('19.68s') ? S.lin('19.68s', 8) : S.lin('18.16s', 8);
  return (
    <>
      <H color={C.cyan}>Beyond linear</H>
      {cxs.map((x, i) => (
        <div key={i} style={{position: 'absolute', left: x, top: CY0, width: CW, height: CH, opacity: S.lin(keys[i], 12) * 0.55 + 0.45 * (S.on(keys[i]) ? 1 : 0) * 0 + (S.on(keys[i]) ? 0.45 : 0.25), boxSizing: 'border-box', borderRadius: 20, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.cyan, S.on(keys[i]) ? 0.5 : 0.2)}`}}>
          <div style={{position: 'absolute', left: 22, top: 16, ...txt(30, 800, C.cyan), opacity: S.on(keys[i]) ? 1 : 0}}>{cards[i]}</div>
        </div>
      ))}
      {/* card 1 */}
      <svg width={CW} height={CH} style={{position: 'absolute', left: cxs[0], top: CY0}}>
        {CURVE.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill={C.blue} opacity={S.lin('0.24s', 14)} />)}
        {S.on('4.48s') ? <path d={CURVE.map(([x], i) => { const u = i / 25; return `${i ? 'L' : 'M'}${x},${300 - 150 * Math.sin(u * Math.PI * 1.1)}`; }).join(' ')} fill="none" stroke={C.cyan} strokeWidth={6} strokeLinecap="round" strokeDasharray="1200" strokeDashoffset={1200 * (1 - S.ease('4.48s', 18))} /> : null}
        {S.on('5.88s') ? <g opacity={S.lin('5.88s', 10)}><line x1={30} y1={240} x2={380} y2={190} stroke={C.dim} strokeWidth={5} /><line x1={160} y1={150} x2={250} y2={280} stroke={C.rose} strokeWidth={6} strokeLinecap="round" /><line x1={250} y1={150} x2={160} y2={280} stroke={C.rose} strokeWidth={6} strokeLinecap="round" /></g> : null}
      </svg>
      <Lb x={cxs[0] + 22} y={CY0 + 470} at="4.48s" s={26} w={600} c={C.cyan} width={370}>follows curved structure</Lb>
      <Lb x={cxs[0] + 22} y={CY0 + 540} at="5.88s" s={26} w={600} c={C.dim} width={370}>a plane can't</Lb>
      {/* card 2: the corrupted input, and the clean output */}
      {S.on('s1') ? (
        <Fx x={cxs[1] + 85} y={CY0 + 80} w={240} h={240} effects={fxOn ? [noiseDisplacement({center: [0.5, 0.5], radius: 0.62, strength: Math.max(0, Math.min(200, 26 * noise)), seed: Math.floor(S.f / 2), grainSize: 9, passes: 4})] : []}>
          <svg width={240} height={240} style={{position: 'absolute', left: 0, top: 0}}><Cells x={8} y={8} cell={28} v={D.dn.x} o={S.lin('s1', 10)} /></svg>
        </Fx>
      ) : null}
      <Svg>
        <Arrow x1={cxs[1] + 205} y1={CY0 + 335} x2={cxs[1] + 205} y2={CY0 + 380} at="11.28s" color={C.violet} w={5} />
        {S.on('11.28s') ? <Cells x={cxs[1] + 135} y={CY0 + 395} cell={17.5} v={D.dn.x} o={S.lin('11.28s', 12)} /> : null}
      </Svg>
      <Lb x={cxs[1] + 330} y={CY0 + 90} at="9.20s" s={24} w={700} c={C.rose}>noisy</Lb>
      <Lb x={cxs[1] + 300} y={CY0 + 440} at="11.28s" s={24} w={700} c={C.green}>clean</Lb>
      <Lb x={cxs[1] + 22} y={CY0 + 546} at="13.56s" s={28} w={700} c={C.text}>learn what is signal</Lb>
      {/* card 3: a sparse row */}
      <svg width={CW} height={CH} style={{position: 'absolute', left: cxs[2], top: CY0}}>
        {S.on('16.24s') ? Array.from({length: 16}, (_, i) => {
          const x = 56 + (i % 8) * 43, y = 260 + Math.floor(i / 8) * 64;
          const on = act.includes(i);
          return <circle key={i} cx={x} cy={y} r={16} fill={rgba(C.cyan, on ? 0.2 + 0.7 * actP : 0.1)} stroke={C.cyan} strokeWidth={on ? 4 : 2} opacity={S.lin('16.24s', 10, i)} />;
        }) : null}
      </svg>
      <Lb x={cxs[2] + 22} y={CY0 + 110} at="16.24s" s={26} w={600} c={C.dim}>16 hidden units</Lb>
      <Lb x={cxs[2] + 22} y={CY0 + 440} at="18.16s" s={26} w={700} c={C.text} width={370}>{S.on('19.68s') ? 'another input: a different two' : 'one input: only two active'}</Lb>
      {/* card 4: a cloud flattened into a map that keeps distances */}
      <svg width={CW} height={CH} style={{position: 'absolute', left: cxs[3], top: CY0}}>
        {S.on('22.16s') ? (
          <g>
            <path d="M40,410 L370,410 L340,540 L70,540 Z" fill={rgba(C.cyan, 0.08)} stroke={rgba(C.cyan, 0.5)} strokeWidth={2} opacity={S.lin('22.16s', 10)} />
            {PAIRS.map(([a, b], i) => {
              const o = S.lin('24.68s', 10);
              const pa = proj3(CLOUD[a]), pb = proj3(CLOUD[b]);
              const fa = flat(CLOUD[a], 1 - mt), fb = flat(CLOUD[b], 1 - mt);
              return o > 0 ? <g key={i}><line x1={pa[0]} y1={pa[1]} x2={pb[0]} y2={pb[1]} stroke={C.dim} strokeWidth={2.5} opacity={o * 0.6} /><line x1={fa[0]} y1={fa[1]} x2={fb[0]} y2={fb[1]} stroke={mt > 0.9 ? C.green : C.dim} strokeWidth={2.5} opacity={o} /></g> : null;
            })}
          </g>
        ) : null}
        {CLOUD.map((p, i) => {
          const a = proj3(p), b = flat(p, 1 - mt);
          const ghost = S.on('22.16s');
          return <g key={i}>
            <circle cx={a[0]} cy={a[1]} r={6} fill={C.blue} opacity={S.on('s3') ? (ghost ? 1 - 0.65 * fl : 1) * S.lin('s3', 10) : 0} />
            {ghost ? <circle cx={lerp(a[0], b[0], fl)} cy={lerp(a[1], b[1], fl)} r={6} fill={C.cyan} /> : null}
          </g>;
        })}
      </svg>
      <Lb x={cxs[3] + 22} y={CY0 + 556} at="29.12s" s={28} w={800} c={C.cyan}>Sammon mapping</Lb>
      <Lb x={cxs[3] + 22} y={CY0 + 598} at="31.60s" s={26} w={700} c={C.text}>the output is the map</Lb>
      <Lb x={cxs[3] + 230} y={CY0 + 300} at="26.40s" s={24} w={600} c={C.green} out="31.60s">lengths match</Lb>
      <Illus x={cxs[0] + 22} y={CY0 + CH + 16} t="illustrations" at="0.24s" />
      <Illus x={cxs[1] + 22} y={CY0 + 600} t="noise: illustration" at="9.20s" />
    </>
  );
};
