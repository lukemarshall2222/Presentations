// Scenes for section 3: Laplacian eigenmaps
import React from 'react';
import {C, FONT, MONO, H, Svg, Ring, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {DATA, SPX, ARC, N, toS, hue, lerp, clamp01, smooth, Lbl, Eq, RankTag, SpDots, STRIPS, RANK, stripXY, Strip, StripPaper, range, dist, Sb, Sp, xr, Frac, IRIS, IrisPts, Legend, SPC, V2, Pl, DB} from '../motifs';

// ---------------------------------------------------------------- F09 Keep neighbours close
const SIG: number = DATA.lapSig;
const B = (d: number) => Math.exp(-(d * d) / (2 * SIG * SIG));
const SIX = range(100, 105);
const TH9 = Math.atan2(SPX[105][1] - SPX[100][1], SPX[105][0] - SPX[100][0]);
const PL9: Pl = {cx: 500, cy: 400, k: 420, ox: (SPX[102][0] + SPX[103][0]) / 2, oy: (SPX[102][1] + SPX[103][1]) / 2, rot: -TH9};
const GP = {x: 1080, y: 250, w: 640, h: 230, dmax: 2.2};
const gx = (d: number) => GP.x + (d / GP.dmax) * GP.w, gy = (v: number) => GP.y + GP.h - v * GP.h;
const TAB_W = 46;
const LINE9 = 820;
const CH = [[0, 0.8, 0, 0], [0.8, 0, 0.5, 0], [0, 0.5, 0, 0.9], [0, 0, 0.9, 0]];
const DG = CH.map(r => r.reduce((s, v) => s + v, 0));
const MB = {x: 1100, y: 680, c: 58}, MD = {x: 1440, y: 680};

const Tab: React.FC<{a: V2; b: V2; w: number; c?: string; o?: number}> = ({a, b, w, c = C.paper, o = 1}) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = (-dy / L) * w / 2, ny = (dx / L) * w / 2;
  return <path d={`M${a[0] + nx},${a[1] + ny} L${b[0] + nx},${b[1] + ny} L${b[0] - nx},${b[1] - ny} L${a[0] - nx},${a[1] - ny} Z`} fill={rgba(c, 0.32)} stroke={rgba(c, 0.85)} strokeWidth={2} opacity={o} />;
};
const fmt1 = (v: number) => (v === 0 ? '0' : v.toFixed(1));

export const F09: React.FC = () => {
  const S = useS();
  const m = toS(PL9);
  const tabsIn = S.lin('4.80s', 14);
  const gIn = S.ease('6.08s', 20);
  const fall = S.on('9.60s') ? S.ease('9.60s', S.at('12.24s') - S.at('9.60s') - 4) : 0;
  const md = lerp(0, 2.0, fall);
  const back = S.ease('12.24s', 12);
  const drop = S.ease('s1', 24);
  const pull = S.ease('23.36s', S.at('25.76s') - S.at('23.36s'));
  const wig = S.on('26.48s') ? Math.sin((S.f - S.at('26.48s')) / 9) * 90 * S.lin('26.48s', 12) * (1 - S.lin('29.4s', 12)) : 0;
  const pos = (i: number): V2 => {
    const a = m(SPX[i]);
    const b: V2 = [a[0], LINE9];
    const q: V2 = [lerp(a[0], b[0], drop), lerp(a[1], b[1], drop)];
    if (i >= 103) q[0] += 170 * pull;
    return q;
  };
  const far: V2 = [lerp(560, 1000, drop) + wig, lerp(640, LINE9, drop)];
  const tabW = (i: number) => {
    const d = dist(SPX[i], SPX[i + 1]);
    let w = TAB_W * B(d);
    if (i === 102 && S.on('9.60s')) w = lerp(TAB_W * B(md), w, back);
    return w;
  };
  const dz = pull * 170 / PL9.k;
  const cost1 = B(dist(SPX[102], SPX[103])) * (dz * dz + 2 * dz * dist(SPX[102], SPX[103]));
  const sumIn = (r: number) => S.ease('37.44s', 14, r * 14);
  return (
    <>
      <H color={C.violet}>Keep neighbours close</H>
      <Svg>
        {/* the Gaussian similarity against distance */}
        {S.on('6.08s') ? <g opacity={gIn}>
          <line x1={GP.x} y1={GP.y + GP.h} x2={GP.x + GP.w + 20} y2={GP.y + GP.h} stroke={C.dim} strokeWidth={3} />
          <line x1={GP.x} y1={GP.y + GP.h} x2={GP.x} y2={GP.y - 20} stroke={C.dim} strokeWidth={3} />
          <path d={range(0, 80).map(k => { const d = (k / 80) * GP.dmax; return `${k ? 'L' : 'M'}${gx(d)},${gy(B(d))}`; }).join('')} fill="none" stroke={C.cyan} strokeWidth={5} strokeDasharray={`${1400 * gIn} 1400`} />
          <text x={GP.x + GP.w} y={GP.y + GP.h + 40} textAnchor="end" fill={C.dim} fontFamily={FONT} fontSize={26} fontWeight={600}>distance</text>
        </g> : null}
        {S.on('7.92s') ? <g opacity={S.lin('7.92s', 10)}><circle cx={gx(0)} cy={gy(1)} r={9} fill={C.amber} /><text x={GP.x - 16} y={gy(1) + 9} textAnchor="end" fill={C.amber} fontFamily={MONO} fontSize={28}>1</text><text x={GP.x - 16} y={gy(0) + 9} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={28}>0</text></g> : null}
        {S.on('9.60s') && !S.on('s1') ? <circle cx={gx(md)} cy={gy(B(md))} r={12} fill={C.amber} stroke={C.bg} strokeWidth={3} /> : null}
        {/* the tabs and dots */}
        {S.on('4.80s') ? range(100, 104).map(i => {
          const red = i === 102 ? pull : 0;
          return <Tab key={i} a={pos(i)} b={pos(i + 1)} w={tabW(i) * (1 - 0.45 * red)} c={red > 0.05 ? C.red : C.paper} o={tabsIn} />;
        }) : null}
        {SIX.map(i => { const q = pos(i); return <circle key={i} cx={q[0]} cy={q[1]} r={15} fill={hue(ARC[i])} stroke={C.bg} strokeWidth={3} />; })}
        {S.on('12.24s') ? <g opacity={S.lin('12.24s', 10)}>
          <circle cx={far[0]} cy={far[1]} r={15} fill={hue(ARC[130])} stroke={C.bg} strokeWidth={3} />
          {!S.on('s1') ? <line x1={pos(102)[0]} y1={pos(102)[1] + 20} x2={far[0]} y2={far[1] - 20} stroke={C.dim} strokeWidth={2} strokeDasharray="4 10" /> : null}
        </g> : null}
        {/* the line, and the cost bars */}
        {S.on('s1') ? <line x1={150} y1={LINE9} x2={1060} y2={LINE9} stroke={C.slate} strokeWidth={3} opacity={drop} /> : null}
        {S.on('23.36s') ? <g>
          <rect x={950} y={600 - Math.min(150, cost1 * 260)} width={50} height={Math.min(150, cost1 * 260)} fill={C.red} />
          <line x1={940} y1={600} x2={1010} y2={600} stroke={C.dim} strokeWidth={2} />
        </g> : null}
        {S.on('26.48s') ? <g opacity={S.lin('26.48s', 10)}>
          <rect x={1020} y={598} width={50} height={2} fill={C.green} />
          <line x1={1010} y1={600} x2={1080} y2={600} stroke={C.dim} strokeWidth={2} />
        </g> : null}
        {/* the 4-dot chain, B and D */}
        {S.on('33.88s') ? <g opacity={S.lin('33.88s', 12)}>
          {[0, 1, 2].map(k => <Tab key={k} a={[MB.x + 30 + k * 130, 600]} b={[MB.x + 30 + (k + 1) * 130, 600]} w={30 * CH[k][k + 1]} />)}
          {[0, 1, 2, 3].map(k => <g key={k}><circle cx={MB.x + 30 + k * 130} cy={600} r={13} fill={C.blue} /><text x={MB.x + 30 + k * 130} y={575} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>{k + 1}</text></g>)}
          {[0, 1, 2].map(k => <text key={'w' + k} x={MB.x + 95 + k * 130} y={640} textAnchor="middle" fill={C.amber} fontFamily={MONO} fontSize={24}>{CH[k][k + 1]}</text>)}
          {CH.map((r, i) => r.map((v, j) => <text key={i * 4 + j} x={MB.x + 30 + j * MB.c} y={MB.y + 60 + i * 50} textAnchor="middle" fill={v ? C.text : C.dim} fontFamily={MONO} fontSize={26}>{fmt1(v)}</text>))}
          <path d={`M${MB.x + 4},${MB.y + 22} l-8,0 l0,200 l8,0 M${MB.x + 4 * MB.c + 4},${MB.y + 22} l8,0 l0,200 l-8,0`} fill="none" stroke={C.violet} strokeWidth={3} />
          {range(0, 3).map(i => range(0, 3).map(j => i === j ? null : <text key={i * 4 + j} x={MD.x + 30 + j * MB.c} y={MB.y + 60 + i * 50} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={26}>0</text>))}
          <path d={`M${MD.x + 4},${MB.y + 22} l-8,0 l0,200 l8,0 M${MD.x + 4 * MB.c + 4},${MB.y + 22} l8,0 l0,200 l-8,0`} fill="none" stroke={C.violet} strokeWidth={3} />
        </g> : null}
        {S.on('37.44s') ? CH.map((r, i) => r.map((v, j) => { if (!v) return null; const p = sumIn(i); if (p >= 1) return null; return <text key={i * 4 + j} x={lerp(MB.x + 30 + j * MB.c, MD.x + 30 + i * MB.c, p)} y={MB.y + 60 + i * 50} textAnchor="middle" fill={C.amber} fontFamily={MONO} fontSize={26} opacity={p > 0 ? 1 : 0}>{fmt1(v)}</text>; })) : null}
        {S.on('37.44s') ? DG.map((v, i) => sumIn(i) >= 1 ? <text key={i} x={MD.x + 30 + i * MB.c} y={MB.y + 60 + i * 50} textAnchor="middle" fill={C.amber} fontFamily={MONO} fontWeight={700} fontSize={26}>{fmt1(v)}</text> : null) : null}
        {S.on('43.28s') ? <line x1={1100} y1={958} x2={1100 + 640 * S.ease('43.28s', 16)} y2={958} stroke={C.violet} strokeWidth={4} /> : null}
      </Svg>
      <Lbl x={GP.x + 24} y={GP.y - 52} at="6.08s" s={30} mono c={C.cyan}>B<Sb>rs</Sb> = exp(−{DB}{xr('x', 'r')} − {xr('x', 's')}{DB}<Sp>2</Sp> / 2σ<Sp>2</Sp>)</Lbl>
      <Lbl x={100} y={250} at="4.80s" out="s1" s={30} w={600} c={C.paper}>a tab between neighbours: as wide as their similarity</Lbl>
      {S.on('12.24s') && !S.on('s1') ? <Lbl x={600} y={622} at="12.24s" s={28} w={600} c={C.dim}>next turn: not a neighbour, <span style={{fontFamily: MONO, color: C.text}}>0</span></Lbl> : null}
      <Eq x={100} y={560} at="s1" s={38}>(1/2) Σ<Sb>rs</Sb> B<Sb>rs</Sb> ({xr('z', 'r')} − {xr('z', 's')})<Sp>2</Sp></Eq>
      <Eq x={640} y={560} at="31.68s" s={38}>= z<Sp>T</Sp>Lz</Eq>
      <Lbl x={150} y={LINE9 + 40} at="s1" d={20} out="s2" s={26} w={600} c={C.dim}>the new space</Lbl>
      <Lbl x={150} y={LINE9 + 80} at="23.36s" out="s2" s={30} w={600} c={C.red}>similar, placed far apart: costs a lot</Lbl>
      <Lbl x={150} y={LINE9 + 124} at="26.48s" out="s2" s={30} w={600} c={C.green}>dissimilar: costs nothing, wherever it goes</Lbl>
      <Lbl x={936} y={610} at="23.36s" s={24} w={600} c={C.dim}>cost</Lbl>
      <Eq x={100} y={640} at="33.88s" s={40} c={C.violet}>L = D − B</Eq>
      <Lbl x={100} y={712} at="33.88s" d={10} s={28} w={500} c={C.dim}>D: each point's total similarity</Lbl>
      <Lbl x={MB.x} y={MB.y - 8} at="33.88s" s={30} mono c={C.violet}>B</Lbl>
      <Lbl x={MD.x} y={MB.y - 8} at="33.88s" s={30} mono c={C.violet}>D</Lbl>
      <Illus x={1600} y={MB.y - 6} t="for example" at="33.88s" />
      <Lbl x={1100} y={912} at="43.28s" s={30} w={700} c={C.text}>again: the smallest eigenvalues</Lbl>
      {S.on('4.80s') ? <Illus x={100} y={300} t="illustration" at="4.80s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- F10 Your turn: the zero eigenvalue
const EIG = ['0.0000', '0.0054', '0.0216', '0.0484'];
const FX0 = 560, FW = 1200, FY = 680, FH = 60;
const LAP = STRIPS.lap;
const NF = 5;
/** Strip folding: after `steps` (fractional) folds of the right half over the left, where does x land (and how far is it lifted)? */
const foldX = (x: number, steps: number) => {
  let w = FW, y = 0;
  for (let j = 0; j < NF; j++) {
    const p = clamp01(steps - j);
    if (p <= 0) break;
    const mid = FX0 + w / 2;
    if (x > mid) { const off = x - mid; x = mid + off * Math.cos(Math.PI * p); y -= Math.sin(Math.PI * p) * off * 0.25; }
    w /= 2;
  }
  return {x, y};
};

export const F10: React.FC = () => {
  const S = useS();
  const lit0 = S.on('5.44s') && !S.on('26.67s');
  const steps = S.on('15.15s') ? (NF * (S.f - S.at('15.15s'))) / (S.at('18.59s') - S.at('15.15s') - 6) : 0;
  const done = S.on('18.59s');
  const sq = S.ease('18.59s', 12);
  const flip = S.on('24.07s') ? S.ease('24.07s', 40) : 0;
  const unf = S.ease('26.67s', 30);
  const wNow = FW / Math.pow(2, Math.min(NF, Math.floor(steps)));
  const sqC: V2 = [FX0 + FW / 64, FY];
  return (
    <>
      <H color={C.violet}>Your turn: the zero eigenvalue</H>
      <Ring x={1760} y={160} />
      <Lbl x={100} y={260} at="2.00s" s={28} w={600} c={C.dim}>smallest eigenvalues of the spiral's Laplacian</Lbl>
      {EIG.map((v, k) => {
        const lit = (k === 0 && lit0) || (k === 1 && S.on('26.67s'));
        return <Lbl key={k} x={100} y={320 + k * 64} at="2.00s" d={k * 4} s={42} mono c={lit ? C.amber : C.text}>
          <span style={{display: 'inline-block', padding: '2px 12px', borderRadius: 8, border: `3px solid ${lit ? C.amber : 'transparent'}`, color: lit ? C.amber : C.text}}>{v}</span>
        </Lbl>;
      })}
      <Lbl x={100} y={640} at="8.16s" out="12.82s" s={40} w={800} c={C.amber}>Why throw its eigenvector away?</Lbl>
      <Svg>
        {/* the constant vector: 160 equal bars */}
        {S.on('13.55s') ? range(0, N - 1).map(i => <rect key={i} x={FX0 + i * (FW / N)} y={330} width={FW / N - 1.5} height={130 * S.ease('13.55s', 14, i * 0.05)} fill={C.violet} opacity={0.85} transform="translate(0,0)" />) : null}
        {/* the strip, folded in half again and again */}
        {S.on('12.82s') ? (() => {
          const o = S.lin('12.82s', 12);
          if (!done) {
            const k = Math.min(NF - 1, Math.floor(steps)), p = clamp01(steps - k);
            const w = FW / Math.pow(2, k), mid = FX0 + w / 2, flapW = (w / 2) * Math.cos(Math.PI * p);
            return <g opacity={o}>
              <rect x={FX0} y={FY - FH / 2} width={steps > 0 ? w / 2 : FW} height={FH} fill={rgba(C.paper, 0.14)} stroke={rgba(C.paper, 0.5)} strokeWidth={2} />
              {steps > 0 ? <rect x={Math.min(mid, mid + flapW)} y={FY - FH / 2 - Math.sin(Math.PI * p) * 14} width={Math.abs(flapW)} height={FH} fill={rgba(C.paper, flapW < 0 ? 0.26 : 0.14)} stroke={rgba(C.paper, 0.6)} strokeWidth={2} /> : null}
              {steps > 0 ? <line x1={mid} y1={FY - FH / 2 - 6} x2={mid} y2={FY + FH / 2 + 6} stroke={C.paper} strokeWidth={2} strokeDasharray="6 5" /> : null}
              {range(0, N - 1).map(i => { const x0 = FX0 + 14 + LAP[i] * (FW - 28); const q = foldX(x0, steps); return <circle key={i} cx={q.x} cy={FY + q.y} r={7} fill={hue(ARC[i])} />; })}
            </g>;
          }
          // one small folded square; then both blank faces; then it unfolds into the strip
          const side = lerp(FH, 110, sq) * Math.abs(Math.cos(Math.PI * 2 * flip));
          if (S.on('26.67s')) {
            const w = lerp(110, FW, unf), x = lerp(sqC[0] - 55, FX0, unf);
            return <g>
              <rect x={x} y={FY - lerp(55, FH / 2, unf)} width={w} height={lerp(110, FH, unf)} fill={rgba(C.paper, 0.14)} stroke={rgba(C.paper, 0.5)} strokeWidth={2} />
              {range(0, N - 1).map(i => <circle key={i} cx={lerp(sqC[0], FX0 + 14 + LAP[i] * (FW - 28), unf)} cy={FY} r={7} fill={hue(ARC[i])} opacity={unf} />)}
            </g>;
          }
          return <g>
            <rect x={sqC[0] - side / 2} y={FY - lerp(FH / 2, 55, sq)} width={side} height={lerp(FH, 110, sq)} fill={rgba(C.paper, flip > 0.25 && flip < 0.75 ? 0.26 : 0.16)} stroke={rgba(C.paper, 0.7)} strokeWidth={2} />
            {flip === 0 ? <circle cx={sqC[0]} cy={FY} r={10} fill={hue(0.5)} stroke={C.text} strokeWidth={2} /> : null}
          </g>;
        })() : null}
      </Svg>
      <Lbl x={FX0} y={480} at="13.55s" out="15.15s" s={32} c={C.violet}>its eigenvector: the constant vector</Lbl>
      <Lbl x={FX0} y={480} at="15.15s" out="26.67s" s={30} w={600} c={C.dim}>every point in the same place</Lbl>
      <Lbl x={760} y={610} at="19.19s" out="26.67s" s={34} c={C.text}>every distance 0</Lbl>
      <Lbl x={760} y={660} at="19.95s" out="26.67s" s={36} mono c={C.amber}>cost = 0</Lbl>
      <Lbl x={760} y={716} at="21.71s" out="26.67s" s={34} c={C.green}>perfect score</Lbl>
      <Lbl x={FX0} y={790} at="24.07s" out="26.67s" s={30} w={600} c={C.dim}>both faces blank: no order to read</Lbl>
      <Lbl x={FX0} y={790} at="26.67s" d={20} s={30} w={600} c={C.text}>the next eigenvector: the spiral in order</Lbl>
      {S.on('12.82s') ? <Illus x={FX0 + FW - 180} y={FY + 60} t="illustration" at="12.82s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- F11 Unrolled, and split
const CP = {x: 200, y: 270, w: 1300, h: 300};
const LS = {x: 100, y: 250, w: 820, h: 620}, RS = {x: 1000, y: 250, w: 820, h: 620};
const lp = (f: number[]): V2 => [510 + f[0] * 360, 560 - f[1] * 260];
const rp = (f: number[]): V2 => [1410 + f[0] * 360, 560 - f[1] * 260];
const rl = (f: number[]): V2 => [1410 + (f[0] - 0.25) * 480, 560 - f[1] * 250];
const CREASE = 1380;
const groupBox = (sel: (c: number) => boolean) => {
  const pts = IRIS.lap.filter(f => sel(f[2])).map(rl);
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  return {cx: (Math.min(...xs) + Math.max(...xs)) / 2, cy: (Math.min(...ys) + Math.max(...ys)) / 2, rx: (Math.max(...xs) - Math.min(...xs)) / 2 + 34, ry: (Math.max(...ys) - Math.min(...ys)) / 2 + 30};
};
const GB = [groupBox(c => c === 0), groupBox(c => c !== 0)];

export const F11: React.FC = () => {
  const S = useS();
  const curve = S.ease('1.76s', 40);
  const fillP = S.lin('4.32s', 40);
  const aOut = S.on('s1') ? 1 - S.lin('s1', 12) : 1;
  const lAppear = S.lin('9.36s', 10), spread = S.ease('14.48s', 26);
  const rAppear = S.lin('16.88s', 10), pullP = S.ease('20.72s', 30);
  const flash = S.on('19.52s') ? Math.sin(Math.PI * S.lin('19.52s', 30)) : 0;
  const links2 = S.on('28.32s') ? S.lin('28.32s', 12) * (1 - (S.on('30.24s') ? S.lin('30.24s', 20) * 0.6 : 0)) : 0;
  const hinge = S.ease('30.24s', 24);
  const gap = 40 * hinge;
  const axesB = S.on('34.40s') ? S.lin('34.40s', 12) : 0;
  const lapC: number[] = DATA.spLap;
  const rPos = (i: number): V2 => {
    const f = IRIS.pca[i], g = IRIS.lap[i];
    const a = rp(f), b = rl(g);
    const q: V2 = [lerp(a[0], b[0], pullP), lerp(a[1], b[1], pullP)];
    if (g[2] === 0 && hinge > 0) q[0] += gap;
    return q;
  };
  const cross: number[][] = DATA.irisCross;
  return (
    <>
      <H color={C.violet}>Unrolled, and split</H>
      {aOut > 0 ? <div style={{opacity: aOut}}>
        <Svg>
          <line x1={CP.x} y1={CP.y + CP.h / 2} x2={CP.x + CP.w} y2={CP.y + CP.h / 2} stroke={C.line} strokeWidth={2} />
          <line x1={CP.x} y1={CP.y} x2={CP.x} y2={CP.y + CP.h} stroke={C.dim} strokeWidth={3} />
          <line x1={CP.x} y1={CP.y + CP.h} x2={CP.x + CP.w} y2={CP.y + CP.h} stroke={C.dim} strokeWidth={3} />
          {S.on('1.76s') ? range(0, N - 1).filter(i => ARC[i] <= curve).map(i => <circle key={i} cx={CP.x + ARC[i] * CP.w} cy={CP.y + CP.h / 2 - lapC[i] * (CP.h / 2 - 10)} r={6} fill={hue(ARC[i])} />) : null}
          <text x={CP.x - 16} y={CP.y + 10} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={26}>+1</text>
          <text x={CP.x - 16} y={CP.y + CP.h} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={26}>−1</text>
          {S.on('4.32s') ? <Strip x={CP.x} y={720} w={CP.w} vals={LAP} show={i => (LAP[i] <= fillP ? 1 : 0)} /> : null}
        </Svg>
        <Lbl x={CP.x + CP.w} y={CP.y + CP.h + 14} right width={700} at={0} s={26} w={600} c={C.dim}>position along the spiral</Lbl>
        <Lbl x={CP.x + 20} y={CP.y - 46} at={0} s={28} w={600} c={C.violet}>second eigenvector of the Laplacian, 160 values</Lbl>
        <RankTag x={CP.x + CP.w - 330} y={770} v={RANK.lap} at="4.32s" d={30} />
      </div> : null}
      {S.on('s1') ? <>
        <div style={{position: 'absolute', left: LS.x, top: LS.y, width: LS.w, height: LS.h, background: rgba(C.paper, 0.07), border: `2px solid ${rgba(C.paper, 0.35)}`, borderRadius: 8, opacity: S.lin('s1', 12)}} />
        <Svg>
          <g opacity={S.lin('s1', 12)}>
            {hinge <= 0 ? <rect x={RS.x} y={RS.y} width={RS.w} height={RS.h} fill={rgba(C.paper, 0.07)} stroke={rgba(C.paper, 0.35)} strokeWidth={2} /> : <>
            <path d={`M${RS.x},${RS.y} L${CREASE},${RS.y} L${CREASE},${RS.y + RS.h} L${RS.x},${RS.y + RS.h} Z`} fill={rgba(C.paper, 0.07)} stroke={rgba(C.paper, 0.35)} strokeWidth={2} />
            <path d={`M${CREASE + gap},${RS.y} L${RS.x + RS.w + gap},${RS.y} L${RS.x + RS.w + gap},${RS.y + RS.h} L${CREASE + gap},${RS.y + RS.h} Z`} fill={rgba(C.paper, 0.07)} stroke={rgba(C.paper, 0.35)} strokeWidth={2} /></>}
            {hinge > 0 ? <rect x={CREASE} y={RS.y + RS.h - 40} width={gap} height={40} fill={rgba(C.paper, 0.2)} stroke={rgba(C.paper, 0.5)} strokeWidth={2} /> : null}
            {S.on('30.24s') ? <line x1={CREASE} y1={RS.y} x2={CREASE} y2={RS.y + RS.h} stroke={C.paper} strokeWidth={3} strokeDasharray="12 8" opacity={S.lin('30.24s', 8)} /> : null}
          </g>
          {axesB > 0 ? <g opacity={0.3 + 0.7 * axesB}>
            <line x1={RS.x + 30} y1={560} x2={RS.x + RS.w - 20 + gap} y2={560} stroke={C.violet} strokeWidth={3} />
            <line x1={1410 - 0.25 * 480} y1={RS.y + 110} x2={1410 - 0.25 * 480} y2={RS.y + RS.h - 50} stroke={C.violet} strokeWidth={3} />
          </g> : null}
          {flash > 0 ? DATA.irisEdges.map((e: number[], k: number) => { const a = rp(IRIS.pca[e[0]]), b = rp(IRIS.pca[e[1]]); return <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.slate} strokeWidth={1} opacity={0.5 * flash} />; }) : null}
          {links2 > 0 ? DATA.irisEdges.map((e: number[], k: number) => { const a = rPos(e[0]), b = rPos(e[1]); return <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.slate} strokeWidth={1} opacity={0.45 * links2} />; }) : null}
          {links2 > 0 ? cross.map((e, k) => { const a = rPos(e[0]), b = rPos(e[1]); return <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.text} strokeWidth={2.5} opacity={links2} />; }) : null}
          {S.on('9.36s') ? <IrisPts pts={i => { const a: V2 = [510, 560], b = lp(IRIS.pca[i]); return [lerp(a[0], b[0], spread), lerp(a[1], b[1], spread)]; }} o={lAppear} /> : null}
          {S.on('16.88s') ? <IrisPts pts={rPos} o={rAppear} /> : null}
          {S.on('37.36s') ? GB.map((g, k) => { const p = S.ease('37.36s', 20, k * 6); const L = 2 * Math.PI * Math.max(g.rx, g.ry); return <ellipse key={k} cx={g.cx + (k === 0 ? gap : 0)} cy={g.cy} rx={g.rx} ry={g.ry} fill="none" stroke={C.green} strokeWidth={4} strokeDasharray={`${L * p} ${L}`} />; }) : null}
        </Svg>
        <Lbl x={LS.x + 24} y={LS.y + 16} at="9.36s" s={30} c={C.text}>principal components</Lbl>
        <Lbl x={LS.x + 24} y={LS.y + 56} at="14.48s" s={26} w={600} c={C.dim}>PCA = classical MDS here</Lbl>
        <Lbl x={RS.x + 24} y={RS.y + 16} at="16.88s" s={30} c={C.text}>Laplacian eigenmap</Lbl>
        <Lbl x={RS.x + 24} y={RS.y + 56} at="19.52s" s={26} w={600} c={C.dim}>10 neighbours each</Lbl>
        <Lbl x={RS.x + 460} y={RS.y + 16} at="24.88s" s={28} mono c={C.text}>0 · <span style={{color: C.amber, fontWeight: 700}}>0.0001</span> · 0.041</Lbl>
        <Lbl x={RS.x + 460} y={RS.y + 56} at="24.88s" d={6} s={24} w={500} c={C.dim}>eigenvalues</Lbl>
        <Lbl x={CREASE + 70} y={RS.y + RS.h - 100} at="30.24s" s={30} c={C.paper}>very nearly two pieces</Lbl>
        <Lbl x={RS.x} y={RS.y + RS.h + 18} at="32.80s" s={32} c={C.violet}>spectral clustering</Lbl>
        <Lbl x={RS.x + 330} y={RS.y + RS.h + 22} at="37.36s" s={28} w={600} c={C.green}>then cluster in this space</Lbl>
        <Legend x={LS.x + 24} y={LS.y + LS.h + 24} o={S.lin('9.36s', 12)} />
      </> : null}
      {S.on('s1') ? null : <Illus x={1600} y={960} t="one simulation" />}
    </>
  );
};
