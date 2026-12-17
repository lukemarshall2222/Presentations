// Scenes for section 2: Locally linear embedding
import React from 'react';
import {turbulentDisplace} from '@remotion/effects/turbulent-displace';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {DATA, SPX, ARC, N, toS, hue, lerp, clamp01, smooth, Lbl, Eq, RankTag, SpDots, STRIPS, RANK, stripXY, StripPaper, range, dist, Sb, Sp, xr, fx, V2, Pl, DB} from '../motifs';

const NB: number[] = DATA.lleW, WV: number[] = DATA.lleWv;
const wOf = (i: number) => WV[NB.indexOf(i)];
const ORDER = [76, 77, 78, 79, 81, 82, 83, 84];
const TH = Math.atan2(SPX[84][1] - SPX[76][1], SPX[84][0] - SPX[76][0]);
const ZK = 440, ZC: V2 = [760, 560];
const ZM: Pl = {cx: ZC[0], cy: ZC[1], k: ZK, ox: SPX[80][0], oy: SPX[80][1], rot: -TH};
const zm = toS(ZM);
/** The crease from point 80 to a neighbour: a curved fold line, valley (dashed) or mountain (dash-dot). */
const crease = (i: number, base: (p: V2) => V2 = zm) => {
  const a = base(SPX[80]), b = base(SPX[i]);
  const k = i - 80, side = k % 2 === 0 ? -1 : 1, bend = side * (36 + 12 * Math.abs(k));
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
  const cx = (a[0] + b[0]) / 2 - (dy / L) * bend, cy = (a[1] + b[1]) / 2 + (dx / L) * bend;
  return {d: `M${a[0]},${a[1]} Q${cx},${cy} ${b[0]},${b[1]}`, side, b, L};
};
const dashOf = (w: number) => (w >= 0 ? '14 10' : '18 7 3 7');

/** The creased square: paper, the nine dots, the eight creases with their weights (in zoomed screen coordinates). */
const Creased: React.FC<{ink?: number; tags?: number; tagS?: number; blur?: number}> = ({ink = 1, tags = 1, tagS = 46, blur = 0}) => (
  <g>
    <rect x={ZC[0] - 500} y={ZC[1] - 190} width={1000} height={370} rx={8} fill={rgba(C.paper, 0.12)} stroke={rgba(C.paper, 0.6)} strokeWidth={3} />
    {ORDER.map(i => { const c = crease(i); return <path key={i} d={c.d} fill="none" stroke={C.amber} strokeWidth={4} strokeDasharray={dashOf(wOf(i))} opacity={ink} />; })}
    {[80, ...ORDER].map(i => { const q = zm(SPX[i]); return <circle key={i} cx={q[0]} cy={q[1]} r={i === 80 ? 16 : 13} fill={hue(ARC[i])} stroke={i === 80 ? C.text : 'none'} strokeWidth={4} />; })}
    {tags > 0 ? ORDER.map(i => { const c = crease(i); return <text key={i} x={c.b[0]} y={c.b[1] + c.side * 70 + 16} textAnchor="middle" fill={C.amber} fontFamily={MONO} fontWeight={700} fontSize={tagS} opacity={tags} style={blur ? {filter: `blur(${blur}px)`} : undefined}>{fx(wOf(i))}</text>; }) : null}
  </g>
);

// ---------------------------------------------------------------- F07 Rebuild each point from its neighbours
export const F07: React.FC = () => {
  const S = useS();
  const z = S.ease('4.00s', 75);
  const k = 46 * Math.pow(ZK / 46, z);
  const pl: Pl = {cx: lerp(960, ZC[0], z), cy: lerp(580, ZC[1], z), k, ox: lerp(0.51, SPX[80][0], z), oy: lerp(0.5, SPX[80][1], z), rot: lerp(0, -TH, z)};
  const m = toS(pl);
  const r = lerp(6, 13, z);
  const patch = S.sp('7.12s');
  const flat = S.ease('8.32s', 14);
  const cr = (i: number) => S.ease('11.36s', 12, ORDER.indexOf(i) * 2);
  const tagIn = S.lin('12.80s', 12);
  const ghost = S.ease('14.96s', 24);
  const g80 = zm(DATA.lleRec80);
  const col = S.ease('19.36s', 24);
  const dimO = S.on('20.96s') ? 1 - 0.7 * S.lin('20.96s', 12) : 1;
  // the square lifts off, turns, shrinks, moves, and is kept
  const lift = S.ease('23.28s', 16), rot = S.ease('26.32s', 18), shr = S.ease('27.20s', 14), mov = S.ease('27.84s', 18), keep = S.ease('30.48s', 14);
  const tx = lerp(lerp(0, 330, mov), 260 - ZC[0], keep), ty = lerp(-60 * lift + lerp(0, 220, mov), 870 - ZC[1], keep);
  const sc = lerp(lerp(1, 0.5, shr), 0.3, keep), ang = lerp(40 * rot, 0, keep);
  const lifted = S.on('23.28s');
  const others = range(68, 92).filter(i => i < 76 || i > 84);
  // keep the weight column (right) and the lifted-square captions (top left) clear of the dimmed spiral
  const clear = (q: number[]) => (q[0] > 1500 && q[1] < 960 ? 1 - col : 1) * (q[0] < 660 && q[1] < 420 ? 1 - S.lin('23.28s', 10) : 1);
  return (
    <>
      <H color={C.amber}>Rebuild each point from its neighbours</H>
      <Svg>
        {/* the spiral, then the arc around point 80 (kept below the headline while the camera pushes in) */}
        <defs><clipPath id="f07clip"><rect x={0} y={215} width={1920} height={865} /></clipPath></defs>
        <g clipPath="url(#f07clip)"><SpDots pl={pl} r={r} o={i => (Math.abs(i - 80) > 4 ? dimO * (lifted ? 0.6 : 1) * clear(zm(SPX[i])) : lifted ? 0 : 1)} only={z > 0.9 ? range(60, 100) : z > 0.25 ? range(55, 105) : undefined} /></g>
        {S.on('20.96s') ? others.map(i => { const q = zm(SPX[i]); if (q[0] < 40 || q[0] > 1520 || Math.abs(q[0] - ZC[0]) < 570) return null; const ly = q[1] + (i % 2 ? 58 : -36); return <text key={i} x={q[0]} y={ly} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24} opacity={S.lin('20.96s', 12) * clear([q[0], ly])}>W = 0</text>; }) : null}
        {S.on('7.12s') ? (
          <g transform={`translate(${tx},${ty}) translate(${ZC[0]},${ZC[1]}) rotate(${ang}) scale(${sc}) translate(${-ZC[0]},${-ZC[1]})`}>
            <g opacity={Math.min(1, patch * 1.4)} transform={`translate(${ZC[0]},${ZC[1]}) rotate(${(1 - flat) * 7}) scale(${1 + 0.08 * (1 - flat)}) translate(${-ZC[0]},${-ZC[1]})`}>
              <rect x={ZC[0] - 500} y={ZC[1] - 190} width={1000} height={370} rx={8} fill={rgba(C.paper, 0.12)} stroke={rgba(C.paper, 0.6)} strokeWidth={3} />
            </g>
            {ORDER.map(i => { const c = crease(i); const p = cr(i); return p > 0 ? <path key={i} d={c.d} fill="none" stroke={C.amber} strokeWidth={4} strokeDasharray={p < 1 ? `${c.L * 1.3 * p} ${c.L * 2}` : dashOf(wOf(i))} /> : null; })}
            {lifted ? [80, ...ORDER].map(i => { const q = zm(SPX[i]); return <circle key={i} cx={q[0]} cy={q[1]} r={i === 80 ? 16 : 13} fill={hue(ARC[i])} stroke={i === 80 ? C.text : 'none'} strokeWidth={4} />; }) : null}
            {S.on('12.80s') && (lifted || col < 1) ? ORDER.map(i => { const c = crease(i); return <text key={i} x={c.b[0]} y={c.b[1] + c.side * 70 + 16} textAnchor="middle" fill={C.amber} fontFamily={MONO} fontWeight={700} fontSize={46} opacity={lifted ? S.lin('23.28s', 10) : tagIn * (1 - col)}>{fx(wOf(i))}</text>; }) : null}
          </g>
        ) : null}
        {!lifted && z > 0.9 ? <circle cx={ZC[0]} cy={ZC[1]} r={18} fill="none" stroke={C.text} strokeWidth={4} /> : null}
        {S.on('14.96s') && !lifted ? <circle cx={g80[0]} cy={lerp(g80[1] - 120, g80[1], ghost)} r={18} fill="none" stroke={C.cyan} strokeWidth={4} strokeDasharray="6 5" opacity={Math.min(1, ghost * 2)} /> : null}
        {/* the column of weights */}
        {S.on('19.36s') ? ORDER.map((i, k) => { const c = crease(i); const x = lerp(c.b[0], 1700, col), y = lerp(c.b[1] + c.side * 70 + 16, 360 + k * 54, col); return <text key={i} x={x} y={y} textAnchor="end" fill={C.amber} fontFamily={MONO} fontWeight={700} fontSize={lerp(46, 36, col)}>{fx(wOf(i))}</text>; }) : null}
      </Svg>
      <Lbl x={1560} y={250} at="19.36s" d={10} s={36} mono c={C.text}>Σ<Sb>s</Sb> W<Sb>rs</Sb> = 1</Lbl>
      <Lbl x={1560} y={800} at="19.36s" d={16} s={24} w={500} c={C.dim}>valley fold: positive</Lbl>
      <Lbl x={1560} y={834} at="19.36s" d={16} s={24} w={500} c={C.dim}>mountain fold: negative</Lbl>
      <Lbl x={100} y={850} at="8.32s" out="19.36s" s={32} c={C.paper}>nearly flat</Lbl>
      <Lbl x={100} y={900} at="14.96s" out="19.36s" s={30} w={600} c={C.cyan}>rebuilt from its eight neighbours</Lbl>
      <Lbl x={100} y={850} at="20.96s" out="s1" s={30} w={600} c={C.dim}>only neighbours allowed</Lbl>
      <Lbl x={100} y={250} at="23.28s" out="30.48s" s={32} w={600} c={C.text}>the weights describe the shape</Lbl>
      <Lbl x={100} y={298} at="26.32s" out="30.48s" s={28} w={500} c={C.dim}>rotated, shrunk, moved:</Lbl>
      <Lbl x={100} y={340} at="27.84s" out="30.48s" s={28} w={500} c={C.amber}>the same eight numbers</Lbl>
      <Lbl x={480} y={846} at="30.48s" s={38} c={C.text}>kept: <span style={{fontFamily: MONO, color: C.violet}}>W</span></Lbl>
      {S.on('7.12s') ? <Illus x={100} y={962} t="illustration" at="7.12s" /> : null}
      <Illus x={1560} y={960} t="one simulation" />
    </>
  );
};

// ---------------------------------------------------------------- F08 Same weights, fewer dimensions
const LY = 800, LX = 100, LW = 1150;
const LV: number[] = DATA.spLLE;
const VEC: number[][] = DATA.lleVecs;
const PL8: Pl = {cx: 1520, cy: 830, k: 28};
const NEW = DATA.lleNew;
const lleLo = Math.min(...LV), lleHi = Math.max(...LV);
const NEW01 = (NEW.z - lleLo) / (lleHi - lleLo);
const BIG = 100; // the patch that grows too big

export const F08: React.FC = () => {
  const S = useS();
  const m8 = toS(PL8);
  const line = S.ease('2.80s', 18);
  const press = S.ease('5.04s', 26);
  // the pressed square: local spread of the nine LLE coordinates around x 640
  const zLoc = (z: number) => 640 + (z - LV[80]) * 3200;
  const zRec = NB.reduce((s, j, k) => s + WV[k] * LV[j], 0);
  const vecIn = (k: number) => S.ease('18.08s', 14, k * 4);
  const skip = S.ease('25.84s', 18), next = S.ease('26.88s', 16);
  const shing = (i: number) => S.ease('29.36s', 10, (ARC[i] * (S.at('31.52s') - S.at('29.36s') - 10)));
  const few = S.ease('35.68s', 16) * (1 - S.ease('39.04s', 12));
  const grow = S.ease('39.04s', 30);
  const crump = S.on('40.96s') ? clamp01((S.f - S.at('40.96s')) / 60) : 0;
  const effOn = S.on('40.96s') && !S.on('43.5s');
  const patchO = 1 - S.lin('43.2s', 9);
  const blurT = S.lin('42.40s', 12);
  const upperO = S.on('s1') ? 1 - 0.55 * S.lin('s1', 14) : 1;
  const nIn = S.lin('44.24s', 10), nCr = S.ease('45.56s', 16), nW = S.lin('46.44s', 12), nAp = S.ease('47.60s', 24);
  const np = m8(NEW.x);
  const nx = LX + 16 + NEW01 * (LW - 32);
  const bigC = m8(SPX[BIG]);
  const bigR = lerp(10, 2.1 * PL8.k, grow);
  return (
    <>
      <H color={C.amber}>Same weights, fewer dimensions</H>
      <div style={{opacity: upperO}}>
        <Eq x={980} y={240} at="7.32s" s={38}>Σ<Sb>r</Sb> {DB}{xr('z', 'r')} − Σ<Sb>s</Sb> W<Sb>rs</Sb> {xr('z', 's')}{DB}<Sp>2</Sp> = z<Sp>T</Sp>Mz</Eq>
        <Eq x={980} y={310} at="11.76s" s={38} c={C.violet}>M =</Eq>
        <Eq x={1100} y={310} at="12.88s" s={38} c={C.violet}>(I − W)<Sp>T</Sp></Eq>
        <Eq x={1310} y={310} at="15.08s" s={38} c={C.violet}>(I − W)</Eq>
        <Lbl x={980} y={386} at="18.08s" s={26} w={600} c={C.dim}>eigenvectors of M, smallest eigenvalue first</Lbl>
      </div>
      <Svg>
        {/* the creased square, top-left (callback), pressed onto the new line */}
        {!S.on('s1') ? <g transform={`translate(${lerp(260, 640, press)},${lerp(330, LY, press)}) scale(${0.28},${0.28 * (1 - 0.85 * press)}) translate(${-ZC[0]},${-ZC[1]})`} opacity={1 - 0.6 * press}>
          <Creased tags={1 - press} />
        </g> : null}
        {S.on('2.80s') ? <g opacity={line}>
          <line x1={LX} y1={LY} x2={LX + LW * line} y2={LY} stroke={C.slate} strokeWidth={3} />
        </g> : null}
        {S.on('5.04s') && !S.on('s1') ? <g opacity={press}>
          {ORDER.map(i => <circle key={i} cx={zLoc(LV[i])} cy={LY} r={10} fill={hue(ARC[i])} />)}
          <circle cx={zLoc(zRec)} cy={LY - (1 - S.ease('5.04s', 20, 18)) * 80} r={13} fill={hue(ARC[80])} stroke={C.text} strokeWidth={4} opacity={S.lin('5.04s', 8, 18)} />
        </g> : null}
        {/* four eigenvectors of M as thin strips */}
        <g opacity={upperO}>
          {S.on('18.08s') ? VEC.map((v, k) => {
            const slot = k === 0 ? 0 : k - next;
            const y = 430 + slot * 58, o = vecIn(k) * (k === 0 ? 1 - skip : 1);
            if (o <= 0) return null;
            const sy = k === 0 ? 1 - skip : 1;
            return <g key={k} opacity={o} transform={`translate(0,${y + 18}) scale(1,${sy}) translate(0,${-(y + 18)})`}>
              {v.map((val, i) => <rect key={i} x={980 + i * 5} y={y} width={5.2} height={36} fill={k === 0 ? C.violet : `hsl(${260 + 40 * val}, 60%, ${42 + 22 * val}%)`} />)}
              {k === 1 && next > 0 ? <rect x={976} y={y - 4} width={808} height={44} fill="none" stroke={C.text} strokeWidth={3} opacity={next} /> : null}
            </g>;
          }) : null}
          {S.on('25.84s') && skip < 1 ? <line x1={980} y1={448} x2={1780} y2={448} stroke={C.paper} strokeWidth={3} strokeDasharray="14 10" opacity={1 - skip} /> : null}
        </g>
        {/* shingles: every point's patch laid onto the line */}
        {S.on('s1') ? range(0, N - 1).map(i => {
          const p = shing(i); if (p <= 0) return null;
          const st = stripXY(STRIPS.lle, LX, LY, LW, i, 0);
          const sp = m8(SPX[i]);
          const g = Math.floor(i / 20);
          const x = lerp(sp[0], st[0] + few * (g - 3.5) * 16, p), y = lerp(sp[1], LY, p);
          const w = lerp(26, 6, few);
          return <g key={i}><rect x={x - w / 2} y={y - 16} width={w} height={32} rx={3} fill={rgba(C.paper, 0.22)} stroke={rgba(C.paper, 0.55)} strokeWidth={1.2} /><circle cx={x} cy={y} r={lerp(7, 3.5, few)} fill={hue(ARC[i])} /></g>;
        }) : null}
        {/* the spiral, small, at the right */}
        {S.on('s1') ? <g opacity={S.lin('s1', 12)}><SpDots pl={PL8} r={4} /></g> : null}
        {/* the new point: creases, weights, and its place on the strip */}
        {S.on('44.24s') ? <g>
          {NEW.nb.map((j: number, k: number) => { const q = m8(SPX[j]); return <line key={j} x1={np[0]} y1={np[1]} x2={lerp(np[0], q[0], nCr)} y2={lerp(np[1], q[1], nCr)} stroke={C.amber} strokeWidth={2.5} strokeDasharray={NEW.w[k] >= 0 ? '6 4' : '8 3 2 3'} />; })}
          {S.on('47.60s') ? NEW.nb.map((j: number) => { const q = stripXY(STRIPS.lle, LX, LY, LW, j, 0); return <path key={j} d={`M${nx},${LY} Q${(nx + q[0]) / 2},${LY - 70} ${q[0]},${LY}`} fill="none" stroke={C.amber} strokeWidth={2.5} strokeDasharray="6 4" opacity={nAp} />; }) : null}
          <circle cx={lerp(np[0], nx, nAp)} cy={lerp(np[1], LY, nAp)} r={11} fill={C.text} stroke={C.amber} strokeWidth={3} opacity={nIn} />
        </g> : null}
      </Svg>
      {/* the patch that grows over two turns, then crumples */}
      {S.on('39.04s') && patchO > 0 ? (
        <Fx x={bigC[0] - 150} y={bigC[1] - 150} w={300} h={300} style={{opacity: patchO}}
          effects={effOn ? [turbulentDisplace({amount: Math.min(200, 70 * crump), size: Math.max(1, 40 - 14 * crump), complexity: 1 + 2 * crump, evolution: (S.f - S.at('40.96s')) * 9, seed: 3, pinning: 'none'})] : []}>
          <div style={{position: 'absolute', left: 150 - bigR, top: 150 - bigR, width: 2 * bigR, height: 2 * bigR, background: rgba(C.paper, 0.3), border: `2px solid ${rgba(C.paper, 0.8)}`, boxSizing: 'border-box'}}>
            <svg width={2 * bigR} height={2 * bigR} style={{position: 'absolute', left: 0, top: 0}}>
              {[[-0.8, -0.5], [0.7, -0.6], [-0.5, 0.75], [0.6, 0.6]].map(([a, b], k) => <line key={k} x1={bigR} y1={bigR} x2={bigR + a * bigR} y2={bigR + b * bigR} stroke={C.amber} strokeWidth={2} strokeDasharray="6 4" />)}
            </svg>
            {grow > 0.6 ? [[0.12, 0.12, '0.31'], [0.58, 0.14, '0.22'], [0.1, 0.62, '0.29'], [0.56, 0.64, '0.18']].map(([a, b, t], k) => (
              <div key={k} style={{position: 'absolute', left: (a as number) * 2 * bigR, top: (b as number) * 2 * bigR, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.amber, filter: blurT > 0 && blurT < 1 ? `blur(${3 * Math.sin(Math.PI * blurT)}px)` : undefined}}>{blurT >= 0.5 ? '?' : t}</div>
            )) : null}
          </div>
        </Fx>
      ) : null}
      <Lbl x={LX} y={LY + 40} at="2.80s" out="s1" s={26} w={600} c={C.dim}>the new, one-dimensional space</Lbl>
      <Lbl x={LX} y={LY - 120} at="5.04s" d={18} out="s1" s={28} w={600} c={C.text}>point 80 lands where its neighbours' weights put it</Lbl>
      <Lbl x={980} y={690} at="24.64s" out="25.84s" s={28} w={600} c={C.violet}>constant: skip it</Lbl>
      <Lbl x={980} y={690} at="26.88s" out="s1" s={28} w={600} c={C.text}>take the next ones</Lbl>
      <Lbl x={LX} y={620} at="29.36s" out="s2" s={40} mono c={C.text}>k = 8</Lbl>
      <Lbl x={LX} y={LY + 44} at="31.52s" out="s2" s={26} w={600} c={C.dim}>LLE on the spiral, one number</Lbl>
      <RankTag x={LX + LW - 320} y={LY + 40} v={RANK.lle} at="31.52s" />
      <Lbl x={LX} y={620} at="35.68s" out="39.04s" s={34} c={C.red}>too few: pieces</Lbl>
      <Lbl x={LX} y={620} at="39.04s" out="44.24s" s={34} c={C.red}>too many: not flat</Lbl>
      <Lbl x={LX} y={668} at="42.40s" out="44.24s" s={28} w={500} c={C.dim}>the weights stop describing it</Lbl>
      <Lbl x={LX} y={620} at="44.24s" s={34} c={C.text}>a new point:</Lbl>
      <Lbl x={LX} y={668} at="45.56s" s={28} w={500} c={C.dim}>its neighbours, its weights,</Lbl>
      <Lbl x={LX} y={706} at="47.60s" s={28} w={500} c={C.dim}>applied to their coordinates</Lbl>
      {S.on('46.44s') ? <div style={{position: 'absolute', left: 620, top: 600, opacity: nW, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.amber, lineHeight: 1.35, whiteSpace: 'nowrap'}}>
        <div style={{color: C.amber}}>w = {NEW.w.slice(0, 4).map((v: number) => fx(v)).join('  ')}</div>
        <div style={{color: C.amber, paddingLeft: 64}}>{NEW.w.slice(4).map((v: number) => fx(v)).join('  ')}</div>
      </div> : null}
      {S.on('39.04s') ? <Illus x={1640} y={640} t="illustration" at="39.04s" /> : null}
      {S.on('s1') ? <Illus x={1700} y={980} t="one simulation" at="s1" /> : null}
    </>
  );
};
