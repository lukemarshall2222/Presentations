// Scenes for section 1: Feature embedding
import React from 'react';
import {C, MONO, FONT, H, Svg, rgba, useS, rnd, Ring} from '../kit';
import {Illus} from '../fx';
import {DATA, Cap, At, Eq, Frac, mx, txt, lerp, cl01, MShape, Tile, comma, FanStack, fanPos} from '../motifs';

const N = 300, D = 90;
/** Zip ties between two matched edges: pts(t) on edge A to pts(t) on edge B, closing one after another. */
const Zip: React.FC<{a: (t: number) => [number, number]; b: (t: number) => [number, number]; p: number; n?: number; o?: number}> = ({a, b, p, n = 9, o = 1}) => (
  <g opacity={o}>
    {Array.from({length: n}, (_, i) => {
      const t = (i + 0.5) / n;
      const q = cl01(p * n - i);
      if (q <= 0) return null;
      const [x1, y1] = a(t), [x2, y2] = b(t);
      return <line key={i} x1={x1} y1={y1} x2={lerp(x1, x2, q)} y2={lerp(y1, y2, q)} stroke={C.amber} strokeWidth={4} strokeLinecap="round" />;
    })}
  </g>
);

// ---------------------------------------------------------------- F03
export const F03: React.FC = () => {
  const S = useS();
  const z1 = S.lin('8.56s', 50, 8), z2 = S.lin('16.80s', 36);
  const r1 = S.ease('10.6s', 16), r2 = S.ease('18.0s', 18);
  const fade1 = 1 - 0.75 * S.lin('14.64s', 12);
  const compact = S.ease('s1', 24);
  const ing = 1 - S.lin('s1', 14); // ingredients go at s1
  // final places of the two squares
  const cyX = lerp(700, 140, compact), cyY = lerp(380, 330, compact);
  const viX = lerp(1500, 300, compact), viY = 330;
  const pulse = S.on('37.52s') ? 1 + 0.06 * Math.sin(Math.PI * cl01((S.f - S.at('37.52s')) / 18)) : 1;
  const strip = S.ease('5.56s', 18);
  // ladder
  const LX = 900;
  const xin = S.ease('25.84s', 18);
  const blue = S.lin('32.48s', 10);
  const lam = S.on('38.72s') ? C.amber : C.text;
  // plumb panel
  const pts = [[-150, -40], [-100, 30], [-60, -70], [-20, 20], [30, 60], [70, -10], [120, 50], [160, -30]];
  const ang = -0.38, ux = Math.cos(ang), uy = Math.sin(ang);
  const PC = [420, 830];
  const proj = pts.map(([x, y]) => x * ux + y * uy);
  const drop = S.lin('43.28s', 24);
  const toCol = S.ease('45.20s', 24);
  const dock = S.ease('49.68s', 24);
  return (
    <>
      <H color={C.violet}>Two matrices, one set of eigenvalues</H>
      {/* pair 1: XᵀX */}
      <div style={{opacity: ing * fade1}}>
        {S.on('1.04s') ? <MShape x={150} y={330} w={D} h={N} c={C.blue} name="X" s={40} o={S.lin('1.04s', 10)} /> : null}
        <At x={92} y={460} at="2.32s"><div style={txt(34, 700, C.dim, true)}>N</div></At>
        <At x={182} y={248} at="3.28s"><div style={txt(34, 700, C.dim, true)}>d</div></At>
        {S.on('5.56s') ? (
          <>
            <div style={{position: 'absolute', left: 150, top: 318 - 22 * strip, width: D, height: 10, borderRadius: 4, background: C.paper, opacity: 1 - 0.6 * strip}} />
            <div style={{position: 'absolute', left: 30, top: 640, opacity: S.lin('5.56s', 10) * (1 - S.lin('8.56s', 10)), ...txt(28, 600, C.paper)}}>each column's mean subtracted: centred</div>
          </>
        ) : null}
        {S.on('8.56s') ? <MShape x={280} y={240} w={N} h={D} c={C.blue} name={mx('X^T')} s={36} o={S.lin('8.56s', 10)} /> : null}
        <Svg><Zip a={t => [240, 330 + N * t]} b={t => [280 + N * t, 330]} p={z1} o={1 - r1 * 0.7} /></Svg>
        {S.on('10.6s') ? <div style={{position: 'absolute', left: 620, top: 395, opacity: r1, ...txt(44, 700, C.dim, true)}}>=</div> : null}
        <Cap x={745} y={495} center width={520} at="12.00s" out="s1" c={C.cyan} s={28}>the covariance, up to a constant</Cap>
      </div>
      {/* pair 2: XXᵀ */}
      <div style={{opacity: ing}}>
        {S.on('14.64s') ? (
          <>
            <MShape x={1000} y={330} w={D} h={N} c={C.blue} name="X" s={40} o={S.lin('14.64s', 10)} />
            <MShape x={1130} y={240} w={N} h={D} c={C.blue} name={mx('X^T')} s={36} o={S.lin('14.64s', 10)} />
          </>
        ) : null}
        <Svg><Zip a={t => [1000 + D * t, 330]} b={t => [1130, 240 + D * t]} p={z2} n={5} o={1 - r2 * 0.7} /></Svg>
        {S.on('18.0s') ? <div style={{position: 'absolute', left: 1440, top: 455, opacity: r2, ...txt(44, 700, C.dim, true)}}>=</div> : null}
      </div>
      {/* the two squares */}
      {S.on('10.6s') ? <MShape x={cyX} y={cyY} w={D} h={D} c={C.cyan} name={mx('X^TX')} s={30} o={r1} top={r1 > 0.5 ? 'd × d' : undefined} /> : null}
      {S.on('18.0s') ? (
        <MShape x={viX} y={viY} w={lerp(60, N, r2)} h={lerp(60, N, r2)} c={C.violet} name={mx('XX^T')} s={48} o={cl01(r2 * 2)} top={r2 > 0.9 ? 'N × N' : undefined}
          style={{transform: `scale(${pulse})`, boxShadow: pulse > 1.001 ? `0 0 40px ${rgba(C.violet, 0.5)}` : undefined, borderRadius: 10}} />
      ) : null}
      {/* principal-components card */}
      <At x={150} y={760} at="7.12s" out="s1">
        <div style={{padding: '18px 26px', borderRadius: 16, border: `2px solid ${rgba(C.cyan, 0.5)}`, background: rgba(C.cyan, 0.07), ...txt(30, 600, C.text)}}>
          principal components: eigenvectors of {mx('X^TX')}, the directions of greatest spread
        </div>
      </At>
      {/* the formula ladder */}
      <At x={LX} y={300} at="24.88s"><Eq s={48}>{mx('X^TX w = ', 'a')}<span style={{color: lam}}>λ</span> w</Eq></At>
      {S.on('25.84s') ? (
        <div style={{position: 'absolute', left: LX, top: 400, opacity: S.lin('25.84s', 8)}}>
          <Eq s={48}>
            <span style={{color: C.blue, display: 'inline-block', transform: `translateX(${(1 - xin) * -60}px)`}}>X</span>{mx('(X^TX w) = ', 'b')}
            <span style={{color: C.blue, display: 'inline-block', transform: `translateX(${(1 - xin) * -60}px)`}}>X</span>(λ w)
          </Eq>
        </div>
      ) : null}
      {S.on('28.56s') ? (
        <div style={{position: 'absolute', left: LX, top: 500, opacity: S.lin('28.56s', 10), transform: `translateY(${(1 - S.ease('28.56s', 14)) * -30}px)`}}>
          <Eq s={48}>
            <span style={{color: C.violet}}>{mx('(XX^T)', 'c')}</span>
            <span style={{color: blue > 0.5 ? C.blue : C.text}}>(Xw)</span>
            <span> = </span><span style={{color: lam}}>λ</span><span> </span>
            <span style={{color: blue > 0.5 ? C.blue : C.text}}>(Xw)</span>
          </Eq>
        </div>
      ) : null}
      <Svg>
        {S.on('38.72s') ? <path d={`M${LX + 640},${330} L${LX + 670},${330} L${LX + 670},${530} L${LX + 640},${530}`} fill="none" stroke={C.amber} strokeWidth={4} strokeDasharray="300" strokeDashoffset={300 * (1 - S.ease('38.72s', 16))} /> : null}
      </Svg>
      <Cap x={LX + 690} y={410} at="38.72s" d={10} c={C.amber} s={30}>same λ</Cap>
      <Cap x={LX} y={610} at="37.52s" c={C.violet} s={30}>an eigenvector of the big matrix</Cap>
      {/* plumb lines */}
      {S.on('43.28s') ? (
        <>
          <Illus x={130} y={680} at="43.28s" />
          <Svg>
            <g opacity={S.lin('43.28s', 10)}>
              <line x1={PC[0] - 260 * ux} y1={PC[1] - 260 * uy} x2={PC[0] + 260 * ux} y2={PC[1] + 260 * uy} stroke={C.amber} strokeWidth={4} />
              <text x={PC[0] + 270 * ux + 10} y={PC[1] + 270 * uy} fill={C.amber} fontFamily={MONO} fontSize={32} fontWeight={700}>w</text>
              {pts.map(([x, y], i) => {
                const fx = PC[0] + proj[i] * ux, fy = PC[1] + proj[i] * uy;
                const q = cl01(drop * 1.6 - i * 0.08);
                const colX = 860, colY = 700 + i * 34;
                const mxp = lerp(fx, colX, toCol), myp = lerp(fy, colY, toCol);
                return (
                  <g key={i}>
                    <circle cx={PC[0] + x} cy={PC[1] + y} r={8} fill={C.blue} opacity={1 - 0.5 * toCol} />
                    <line x1={PC[0] + x} y1={PC[1] + y} x2={lerp(PC[0] + x, fx, q)} y2={lerp(PC[1] + y, fy, q)} stroke={C.text} strokeWidth={2} strokeDasharray="5 5" opacity={1 - toCol} />
                    {q >= 1 && dock < 1 ? <rect x={mxp - 9} y={myp - 9} width={18} height={18} rx={3} fill={C.blue} opacity={1 - dock} /> : null}
                  </g>
                );
              })}
            </g>
          </Svg>
        </>
      ) : null}
      <Cap x={790} y={645} at="45.20s" out="49.68s" c={C.blue} s={30}>{mx('Xw')}</Cap>
      {S.on('49.68s') ? (
        <div style={{position: 'absolute', left: lerp(851, 320, dock), top: lerp(691, 345, dock), width: 18, height: lerp(8 * 34, 270, dock), borderRadius: 4, background: rgba(C.blue, 0.85), opacity: S.lin('49.68s', 6)}} />
      ) : null}
      <Cap x={350} y={640} at="50.4s" c={C.blue} s={28}>{mx('Xw')}: the coordinates</Cap>
      <At x={1150} y={760} at="52.08s">
        <div style={{padding: '18px 34px', borderRadius: 18, border: `3px solid ${C.green}`, background: rgba(C.green, 0.08), ...txt(44, 800, C.green)}}>feature embedding</div>
      </At>
    </>
  );
};

// ---------------------------------------------------------------- F04
export const F04: React.FC = () => {
  const S = useS();
  const ev = DATA.feXtX as number[];
  const keys = ['8.08s', '9.40s', '10.96s', '12.56s'];
  const fly = S.ease('16.76s', 26, 8);
  const cardsO = 1 - S.lin('s1', 14);
  const LX0 = 170, RX0 = 960, VY = 420, SP = 170;
  // vector panel
  const O = [380, 700], R = 120, an = -0.35, ux = Math.cos(an), uy = Math.sin(an);
  const L1 = 1, LX = 3.3;
  const grow = S.ease('27.84s', 24);
  const shrink = S.ease('37.04s', 20), stretch = S.ease('41.28s', 20);
  const len = S.on('41.28s') ? lerp(L1, LX, stretch) : S.on('37.04s') ? lerp(LX, L1, shrink) : lerp(L1, LX, grow);
  const ghost = S.ease('43.76s', 30);
  const ghostO = 1 - S.lin('48.24s', 12);
  return (
    <>
      <H color={C.cyan}>Iris, both ways</H>
      <div style={{opacity: cardsO}}>
        <At x={120} y={232} at="0.64s"><div style={txt(32, 600, C.text)}>Iris: 150 flowers × 4 measurements<span style={{color: C.paper, opacity: S.lin('4.56s', 10)}}>{S.on('4.56s') ? ', centred' : ''}</span></div></At>
        <div style={{position: 'absolute', left: 120, top: 300, width: 740, height: 520, borderRadius: 22, border: `2px solid ${rgba(C.cyan, 0.55)}`, borderTop: `6px solid ${C.cyan}`, background: C.panel, opacity: S.lin(0, 12)}}>
          <div style={{position: 'absolute', left: 30, top: 22, ...txt(36, 700, C.cyan, true)}}>{mx('X^TX', 'l')} · 4 × 4</div>
        </div>
        <div style={{position: 'absolute', left: 910, top: 300, width: 890, height: 520, borderRadius: 22, border: `2px solid ${rgba(C.violet, 0.55)}`, borderTop: `6px solid ${C.violet}`, background: C.panel, opacity: S.lin(0, 12)}}>
          <div style={{position: 'absolute', left: 30, top: 22, ...txt(36, 700, C.violet, true)}}>{mx('XX^T', 'r')} · 150 × 150</div>
        </div>
        {ev.map((v, i) => S.on(keys[i]) ? (
          <div key={i} style={{position: 'absolute', left: LX0 + i * SP, top: VY, width: 150, textAlign: 'center', opacity: S.lin(keys[i], 8) * (S.on('16.76s') ? 0.35 : 1), ...txt(40, 700, C.amber, true)}}>{v.toFixed(1)}</div>
        ) : null)}
        {S.on('16.76s') ? ev.map((v, i) => (
          <React.Fragment key={'t' + i}>
            <div style={{position: 'absolute', left: RX0 + i * SP, top: VY, width: 150, textAlign: 'center', opacity: S.lin('16.76s', 8) * (1 - cl01(fly * 3 - 2)), ...txt(40, 700, rgba(C.violet, 0.9), true)}}>{(DATA.feXXt[i] as number).toFixed(1)}</div>
            <div style={{position: 'absolute', left: lerp(LX0, RX0, fly) + i * SP, top: VY - Math.sin(fly * Math.PI) * 40, width: 150, textAlign: 'center', ...txt(40, 700, C.amber, true)}}>{v.toFixed(1)}</div>
          </React.Fragment>
        )) : null}
        {S.on('20.40s') ? (
          <div style={{position: 'absolute', left: 960, top: 500, width: 800, display: 'flex', flexWrap: 'wrap', opacity: S.lin('20.40s', 10)}}>
            {Array.from({length: 146}, (_, i) => <div key={i} style={{width: 40, height: 30, textAlign: 'center', ...txt(24, 500, rgba(C.paper, 0.45), true)}}>0</div>)}
          </div>
        ) : null}
        <Cap x={960} y={758} at="20.40s" c={C.dim} s={26}>…then 146 zeros</Cap>
      </div>
      {/* the length of Xw */}
      {S.on('s1') ? (
        <Svg>
          <g opacity={S.lin('s1', 12)}>
            <circle cx={O[0]} cy={O[1]} r={R} fill="none" stroke={C.slate} strokeWidth={3} />
            <circle cx={O[0]} cy={O[1]} r={5} fill={C.slate} />
            <text x={O[0] - R} y={O[1] + R + 46} fill={C.slate} fontFamily={FONT} fontSize={26} fontWeight={600}>unit circle</text>
          </g>
          {S.on('43.76s') && ghostO > 0 ? (
            <g opacity={ghostO}>
              <line x1={O[0]} y1={O[1]} x2={O[0] + ux * R * lerp(LX, 25 * LX, ghost)} y2={O[1] + uy * R * lerp(LX, 25 * LX, ghost)} stroke={C.rose} strokeWidth={8} strokeLinecap="round" strokeDasharray="18 10" />
            </g>
          ) : null}
          {S.on('27.84s') ? <line x1={O[0]} y1={O[1]} x2={O[0] + ux * R * len} y2={O[1] + uy * R * len} stroke={S.on('41.28s') ? C.green : C.blue} strokeWidth={10} strokeLinecap="round" /> : null}
          {S.on('25.84s') ? (
            <g opacity={S.lin('25.84s', 10)}>
              <line x1={O[0]} y1={O[1]} x2={O[0] + ux * R} y2={O[1] + uy * R} stroke={C.amber} strokeWidth={10} strokeLinecap="round" />
              <circle cx={O[0] + ux * R} cy={O[1] + uy * R} r={9} fill={C.amber} />
            </g>
          ) : null}
        </Svg>
      ) : null}
      <Cap x={O[0] + 10} y={O[1] + 14} at="25.84s" c={C.amber} s={28}>length 1</Cap>
      {S.on('27.84s') ? <div style={{position: 'absolute', left: O[0] + ux * R * len + 16, top: O[1] + uy * R * len - 56, ...txt(36, 700, S.on('41.28s') ? C.green : C.blue, true)}}>{S.on('41.28s') ? mx('√{λ}·v', 'g') : S.on('37.04s') ? 'v' : 'Xw'}</div> : null}
      <At x={980} y={560} at="28.96s"><Eq s={44}>{mx('‖Xw‖^2 = w^TX^TXw', 'n')}<span style={{opacity: S.lin('33.52s', 8)}}>&nbsp;= λ</span></Eq></At>
      <At x={980} y={660} at="37.04s"><Eq s={44}>v =<Frac n="Xw" d={mx('√{λ}', 'f')} /></Eq></At>
      <At x={1330} y={685} at="41.28s"><Eq s={44} c={C.green}>{mx('Xw = √{λ} · v', 'h')}</Eq></At>
      <At x={980} y={830} at="46.16s">
        <div style={{padding: '14px 26px', borderRadius: 14, border: `3px solid ${C.rose}`, background: rgba(C.rose, 0.08), ...txt(36, 700, C.rose)}}>careful: {mx('√{λ}', 'k')}, not λ</div>
      </At>
      <Cap x={1420} y={830} at="43.76s" out="48.24s" c={C.rose} s={28}>× λ: 25 times too long</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F05
const G = 40, CS = 13;
export const F05: React.FC = () => {
  const S = useS();
  const fan = S.ease('5.68s', 24);
  const big = S.ease('15.68s', 50);
  const sq = S.on('14.08s') && !S.on('22.80s', 8);
  const sqO = S.lin('14.08s', 8) * (1 - S.lin('22.80s', 8));
  const side = S.on('15.68s') ? lerp(150, 2600, big) : 150;
  const gridIn = S.ease('s1', 18);
  const GX = 780, GY = 290;
  const r = 11, s = 27;
  const lift = S.ease('28.24s', 18), over = S.ease('29.28s', 18), pour = S.lin('30.2s', 30);
  const grow = S.ease('57.04s', 16);
  const blank = S.lin('57.76s', 10);
  const g = G + (S.on('57.04s') ? grow : 0);
  const sim = (i: number, j: number) => i === j ? 1 : 0.25 + 0.6 * rnd(`s${Math.min(i, j)}-${Math.max(i, j)}`);
  const FX = 390, FY = 470;
  const fr = fanPos(r, FX, FY), fs = fanPos(s, FX, FY);
  const newT = S.ease('55.60s', 20);
  return (
    <>
      <H color={C.violet}>Forty faces</H>
      <Cap x={120} y={232} at="3.44s" c={C.dim} s={32}>more inputs than examples</Cap>
      {S.on('5.68s') ? (
        <Svg>
          <FanStack cx={FX} cy={FY} p={fan} o={S.lin('5.68s', 8)} skip={S.on('28.24s') ? [r, s] : []} />
          {S.on('55.60s') ? (() => { const f = fanPos(40, FX, FY, 1, 100, 41); return <Tile x={lerp(f.x + 400, f.x, newT)} y={f.y} w={100} rot={f.rot} c={C.amber} o={newT} />; })() : null}
        </Svg>
      ) : null}
      {S.on('5.68s') ? <Illus x={120} y={290} at="5.68s" /> : null}
      <Cap x={390} y={640} center width={500} at="5.68s" d={20} c={C.dim} s={28}>forty photos</Cap>
      <Cap x={120} y={700} at="10.12s" c={C.text} s={30}>256 × 256 = 65,536 pixels</Cap>
      {/* the square too big for the screen */}
      {sq ? (
        <div style={{position: 'absolute', left: 960 - side / 2, top: 560 - side / 2 + (1 - S.ease('14.08s', 14)) * 300, width: side, height: side, opacity: sqO, border: `5px solid ${C.cyan}`, background: rgba(C.cyan, 0.14), borderRadius: 8}} />
      ) : null}
      {sq ? <div style={{position: 'absolute', left: 0, width: 1920, top: 470, textAlign: 'center', opacity: sqO, ...txt(64, 800, C.cyan, true)}}>{mx('X^TX', 'q')}: 65,536 × 65,536</div> : null}
      {sq && S.on('19.52s') ? <div style={{position: 'absolute', left: 0, width: 1920, top: 580, textAlign: 'center', opacity: sqO * S.lin('19.52s', 8), ...txt(54, 800, C.rose)}}>≈ 4.3 billion entries</div> : null}
      {S.on('22.80s') ? (
        <At x={1000} y={330} at="22.80s" out="s1">
          <div style={{width: 160, height: 160, border: `4px solid ${C.violet}`, background: rgba(C.violet, 0.16), borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, 700, C.violet, true)}}>{mx('XX^T', 'v')}</div>
          <div style={{...txt(34, 700, C.violet), marginTop: 18}}>40 × 40 = 1,600 entries</div>
        </At>
      ) : null}
      {/* the 40 × 40 grid */}
      {S.on('s1') ? (
        <Svg>
          <g opacity={gridIn}>
            {Array.from({length: g * g}, (_, k) => {
              const i = Math.floor(k / Math.ceil(g)), j = k % Math.ceil(g);
              if (i >= g || j >= g) return null;
              const fresh = i >= G || j >= G;
              const v = fresh ? 0 : sim(i, j);
              return <rect key={k} x={GX + j * CS} y={GY + i * CS} width={CS - 1.5} height={CS - 1.5} fill={fresh ? rgba(C.amber, 0.5 * grow) : rgba(C.violet, (0.15 + 0.7 * v) * (1 - blank * 0.85))} />;
            })}
            {S.on('53.36s') ? <rect x={GX - 6} y={GY - 6} width={g * CS + 10} height={g * CS + 10} fill="none" stroke={C.amber} strokeWidth={4} opacity={S.lin('53.36s', 10)} rx={6} /> : null}
            {S.on('25.76s') && !S.on('53.36s') ? (
              <g opacity={S.lin('25.76s', 8)}>
                <rect x={GX + s * CS - 3} y={GY + r * CS - 3} width={CS + 4} height={CS + 4} fill={C.amber} stroke={C.text} strokeWidth={2} />
                <line x1={GX - 30} y1={GY + r * CS + 6} x2={GX + s * CS - 6} y2={GY + r * CS + 6} stroke={C.amber} strokeWidth={1.5} opacity={0.6} />
                <line x1={GX + s * CS + 6} y1={GY - 30} x2={GX + s * CS + 6} y2={GY + r * CS - 6} stroke={C.amber} strokeWidth={1.5} opacity={0.6} />
                <text x={GX - 40} y={GY + r * CS + 16} textAnchor="end" fill={C.amber} fontFamily={MONO} fontSize={30} fontWeight={700}>r</text>
                <text x={GX + s * CS + 6} y={GY - 40} textAnchor="middle" fill={C.amber} fontFamily={MONO} fontSize={30} fontWeight={700}>s</text>
              </g>
            ) : null}
          </g>
          {/* photos r and s lifted out, overlaid, poured into the cell */}
          {S.on('28.24s') && !S.on('36.48s') ? (
            <g opacity={1 - S.lin('35.5s', 15)}>
              <Tile x={lerp(fr.x, 500, lift)} y={lerp(fr.y, 770, lift)} w={110} rot={lerp(fr.rot, 0, lift)} c={C.blue} />
              {S.on('29.28s') ? <Tile x={lerp(fs.x, 500, over)} y={lerp(fs.y, 770, over)} w={110} rot={lerp(fs.rot, 0, over)} c={C.amber} o={0.6 + 0.2 * over} /> : null}
              {S.on('30.2s') ? Array.from({length: 7}, (_, k) => {
                const t = cl01(pour * 1.6 - k * 0.1);
                const x0 = 610, y0 = 810, x1 = GX + s * CS + 6, y1 = GY + r * CS + 6;
                return t > 0 && t < 1 ? <circle key={k} cx={lerp(x0, x1, t)} cy={lerp(y0, y1, t) - Math.sin(t * Math.PI) * 120} r={6} fill={C.amber} /> : null;
              }) : null}
            </g>
          ) : null}
        </Svg>
      ) : null}
      <At x={GX} y={GY + G * CS + 30} at="31.28s" out="44.32s"><Eq s={40}>{mx('(XX^T)_{rs} = (x^r)^Tx^s', 'e')}</Eq></At>
      <Cap x={GX} y={GY + G * CS + 90} at="31.28s" out="44.32s" c={C.dim} s={28}>photo r · photo s: how similar they are</Cap>
      <Cap x={1400} y={300} at="36.48s" c={C.violet} s={36} w={700}>a table of similarities</Cap>
      {[['38.88s', 'genes'], ['40.24s', 'documents × words'], ['42.24s', 'films × viewers']].map(([k, t], i) => (
        <At key={i} x={1400} y={370 + i * 62} at={k}><div style={{display: 'inline-block', padding: '6px 18px', borderRadius: 999, border: `2px solid ${rgba(C.violet, 0.6)}`, ...txt(28, 600, C.text)}}>{t}</div></At>
      ))}
      {/* the catch: a projection panel */}
      {S.on('47.20s') ? (
        <Svg>
          <g opacity={S.lin('47.20s', 10)}>
            <rect x={1400} y={600} width={420} height={260} rx={16} fill={C.panel} stroke={C.line} strokeWidth={2} />
            <line x1={1430} y1={800} x2={1790} y2={660} stroke={C.amber} strokeWidth={4} />
            <text x={1770} y={650} fill={C.amber} fontFamily={MONO} fontSize={30} fontWeight={700}>w</text>
            {S.on('50.16s') ? (() => {
              const p = S.ease('50.16s', 20);
              const px = 1560, py = 670, t = ((px - 1430) * 360 + (py - 800) * -140) / (360 * 360 + 140 * 140);
              const fx = 1430 + t * 360, fy = 800 - t * 140;
              return <g><circle cx={px} cy={py} r={10} fill={C.blue} /><line x1={px} y1={py} x2={lerp(px, fx, p)} y2={lerp(py, fy, p)} stroke={C.text} strokeWidth={2.5} strokeDasharray="6 5" /><circle cx={fx} cy={fy} r={8} fill={C.blue} opacity={p} /></g>;
            })() : null}
          </g>
        </Svg>
      ) : null}
      <Cap x={1400} y={870} at="47.20s" c={C.text} s={28}>PCA: any new example projects</Cap>
      <Cap x={1400} y={920} at="53.36s" c={C.amber} s={28}>embedding: only the examples you had</Cap>
      <Cap x={GX} y={GY + 41 * CS + 30} at="57.76s" c={C.amber} s={30}>a new face: add a row, compute again</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F06 (pause 1)
const LOOP = (() => {
  const v = Array.from({length: 40}, (_, i) => [rnd('lx' + i) - 0.5, rnd('ly' + i) - 0.5]);
  const m = [v.reduce((a, p) => a + p[0], 0) / 40, v.reduce((a, p) => a + p[1], 0) / 40];
  const c = v.map(p => [p[0] - m[0], p[1] - m[1]]).sort((a, b) => Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0]));
  const pts: number[][] = [[0, 0]];
  c.forEach(p => pts.push([pts[pts.length - 1][0] + p[0], pts[pts.length - 1][1] + p[1]]));
  return pts;
})();
export const F06: React.FC = () => {
  const S = useS();
  const sub = S.ease('6.36s', 18);
  const stackO = 1 - S.lin('20.73s', 12);
  const build = S.lin('20.73s', Math.round((26.49 - 20.73) * 30));
  const minX = Math.min(...LOOP.map(p => p[0])), maxX = Math.max(...LOOP.map(p => p[0]));
  const minY = Math.min(...LOOP.map(p => p[1])), maxY = Math.max(...LOOP.map(p => p[1]));
  const sc = Math.min(560 / (maxX - minX), 460 / (maxY - minY));
  const ox = 1420 - ((minX + maxX) / 2) * sc, oy = 640 - ((minY + maxY) / 2) * sc;
  const P = LOOP.map(p => [ox + p[0] * sc, oy + p[1] * sc]);
  return (
    <>
      <H color={C.amber}>Your turn</H>
      <At x={120} y={270} at={0}>
        <div style={{width: 860, padding: '28px 34px', boxSizing: 'border-box', borderRadius: 22, border: `2px solid ${rgba(C.amber, 0.5)}`, borderTop: `6px solid ${C.amber}`, background: C.panel}}>
          <div style={{...txt(36, 600, C.text), whiteSpace: 'normal', lineHeight: 1.35}}>Forty face photos, 65,536 pixels each, <span style={{opacity: S.lin('5.36s', 10)}}>the average photo subtracted first.</span></div>
          <div style={{...txt(40, 800, C.amber), whiteSpace: 'normal', marginTop: 22, opacity: S.lin('8.4s', 14)}}>At most how many nonzero eigenvalues?</div>
        </div>
      </At>
      <Svg>
        <g opacity={stackO}>
          <FanStack cx={1300} cy={540} dimP={sub} />
          {S.on('5.36s') ? <Tile x={1240} y={240} w={80} c={C.paper} o={S.lin('5.36s', 10)} /> : null}
          {S.on('6.36s') ? <text x={1200} y={300} textAnchor="end" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={28} opacity={S.lin('6.36s', 10)}>− mean</text> : null}
        </g>
      </Svg>
      <div style={{opacity: stackO}}><Illus x={1120} y={720} at="5.36s" /></div>
      <Ring x={1760} y={160} />
      {/* answer */}
      <At x={120} y={600} at="s1">
        <div style={{display: 'flex', alignItems: 'baseline', gap: 26}}>
          <div style={txt(110, 800, C.green, true)}>39</div>
          <div style={txt(34, 600, C.text)}>nonzero eigenvalues, at most</div>
        </div>
      </At>
      <At x={120} y={760} at="17.85s">
        <Eq s={38}>rank ≤ min(<span style={{borderBottom: `4px solid ${S.on('19.21s') ? C.amber : 'transparent'}`}}>40</span>, 65,536) = 40</Eq>
      </At>
      {S.on('20.73s') ? (
        <Svg>
          {P.slice(1).map((p, i) => {
            const q = cl01(build * 40 - i);
            if (q <= 0) return null;
            const a = P[i];
            const last = i === 39 && S.on('28.29s');
            const x2 = lerp(a[0], p[0], q), y2 = lerp(a[1], p[1], q);
            const ang = Math.atan2(p[1] - a[1], p[0] - a[0]);
            return (
              <g key={i}>
                <line x1={a[0]} y1={a[1]} x2={x2} y2={y2} stroke={last ? C.amber : C.blue} strokeWidth={last ? 6 : 3.5} strokeLinecap="round" />
                {q >= 1 ? <polygon points="0,0 -13,-6 -13,6" fill={last ? C.amber : C.blue} transform={`translate(${p[0]},${p[1]}) rotate(${ang * 180 / Math.PI})`} /> : null}
              </g>
            );
          })}
          {S.on('26.49s') ? <circle cx={P[0][0]} cy={P[0][1]} r={14} fill="none" stroke={C.green} strokeWidth={4} opacity={S.lin('26.49s', 8)} /> : null}
        </Svg>
      ) : null}
      <Illus x={1180} y={340} at="20.73s" t="illustration: 40 centred rows" />
      <Cap x={1150} y={900} at="26.49s" c={C.green} s={30}>the forty rows sum to zero</Cap>
      <Cap x={1150} y={950} at="28.29s" c={C.amber} s={28}>the last = minus the sum of the other 39</Cap>
      <At x={120} y={850} at="30.45s">
        <div style={txt(28, 600, C.dim)}>random 40 × 1000 data, one simulation</div>
        <div style={{display: 'flex', gap: 40, marginTop: 10}}>
          <div style={{...txt(34, 700, C.text, true), opacity: S.lin('32.77s', 8)}}>rank {DATA.rank40[0]} raw</div>
          <div style={{...txt(34, 700, C.green, true), opacity: S.lin('34.49s', 8)}}>{DATA.rank40[1]} centred</div>
        </div>
      </At>
    </>
  );
};
void comma;
