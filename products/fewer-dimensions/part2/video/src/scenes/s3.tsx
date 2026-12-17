// Scenes for section 3: SVD and matrix factorisation
import React from 'react';
import {lut} from '@remotion/effects/lut';
import {C, MONO, FONT, H, Svg, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {DATA, Cap, At, Eq, mx, txt, lerp, cl01, MShape} from '../motifs';

// ---------------------------------------------------------------- F12: any table, the SVD
export const F12: React.FC = () => {
  const S = useS();
  const slide = S.ease('1.60s', 24);
  const SV = [25.10, 6.01, 3.41, 1.88];
  const EV = DATA.feXtX as number[];
  const sheetsO = S.lin('28.48s', 12) * (1 - S.lin('s2', 12));
  const order = S.ease('36.00s', 24);
  const out = S.ease('37.44s', 20);
  const press = S.ease('39.52s', 24);
  // sheets: initial order (unsorted) → sorted
  const init = [2, 0, 3, 1]; // positions of sheets 0..3 before sorting
  const SX = 1330, SY0 = 330, GAP = 92;
  const sheet = (i: number) => {
    const pos = lerp(init[i], i, order);
    let x = SX, y = SY0 + pos * GAP;
    if (i >= 2) x += out * 700;
    if (i < 2) y = lerp(y, SY0 + 40 + i * 4, press);
    return {x, y, t: Math.max(4, SV[i] * 2.6)};
  };
  const sqK = 11;
  const col = S.ease('50.80s', 24);
  const sqKeys = ['44.88s', '46.24s', '47.84s', '49.36s'], svKeys = ['51.12s', '52.16s', '52.84s', '54.08s'];
  return (
    <>
      <H color={C.violet}>Any table: the SVD</H>
      {/* top row: X, with the two square matrices sliding in */}
      <MShape x={150} y={270} w={130} h={220} c={C.blue} name="X" s={48} o={S.lin(0, 10)} top={S.on('5.36s') ? 'N × d' : undefined} />
      <Cap x={150} y={505} at="5.36s" c={C.dim} s={28}>any rectangle</Cap>
      {S.on('1.60s') ? <MShape x={lerp(-300, 520, slide)} y={270} w={220} h={220} c={C.violet} name={mx('XX^T', 'a')} s={44} /> : null}
      {S.on('1.60s') ? <MShape x={lerp(1950, 960, slide)} y={330} w={130} h={130} c={C.cyan} name={mx('X^TX', 'b')} s={34} /> : null}
      {/* bottom row: X = V A Wᵀ */}
      <At x={150} y={700} at="7.52s"><Eq s={52}>X =</Eq></At>
      {S.on('7.92s') ? <MShape x={520} y={620} w={220} h={220} c={C.violet} name="V" s={48} o={S.lin('7.92s', 8)} top="N × N" /> : null}
      {S.on('8.80s') ? (
        <div style={{position: 'absolute', left: 780, top: 620, width: 130, height: 220, opacity: S.lin('8.80s', 8)}}>
          <MShape x={0} y={0} w={130} h={220} c={C.violet} top="N × d" />
          <svg width={130} height={220} style={{position: 'absolute', left: 0, top: 0}}>
            {[0, 1, 2, 3].map(i => <circle key={i} cx={18 + i * 31} cy={18 + i * 31} r={9} fill={S.on('20.84s') ? C.amber : C.violet} />)}
          </svg>
          <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', ...txt(44, 700, C.violet, true)}}>A</div>
        </div>
      ) : null}
      {S.on('9.68s') ? <MShape x={960} y={620} w={130} h={130} c={C.violet} name={mx('W^T', 'c')} s={40} o={S.lin('9.68s', 8)} top="d × d" /> : null}
      <Svg>
        {S.on('11.56s') ? <line x1={630} y1={575} x2={630} y2={495} stroke={C.violet} strokeWidth={4} strokeDasharray="10 7" opacity={S.lin('11.56s', 10)} /> : null}
        {S.on('16.32s') ? <line x1={1025} y1={575} x2={1025} y2={465} stroke={C.cyan} strokeWidth={4} strokeDasharray="10 7" opacity={S.lin('16.32s', 10)} /> : null}
      </Svg>
      <Cap x={645} y={520} at="11.56s" c={C.violet} s={26}>{mx('columns: eigenvectors of XX^T', 'd')}</Cap>
      <Cap x={1045} y={485} at="16.32s" c={C.cyan} s={26}>{mx('columns of W: of X^TX', 'e')}</Cap>
      <Cap x={780} y={860} at="20.84s" c={C.amber} s={28}>diagonal: singular values</Cap>
      <At x={780} y={910} at="23.68s"><Eq s={40} c={C.amber}>{mx('a_i = √{λ_i}', 'f')}</Eq></At>
      {/* rank-one sheets */}
      {S.on('28.48s') && sheetsO > 0 ? (
        <Svg>
          <g opacity={sheetsO}>
            {SV.map((a, i) => {
              const {x, y, t} = sheet(i);
              const w = 300, dp = 60;
              const thinO = i >= 2 ? 1 - out : 1;
              return (
                <g key={i} opacity={thinO}>
                  <polygon points={`${x},${y} ${x + w},${y} ${x + w + dp},${y - dp * 0.5} ${x + dp},${y - dp * 0.5}`} fill={rgba(C.blue, 0.22)} stroke={C.blue} strokeWidth={2.5} />
                  <polygon points={`${x},${y} ${x + w},${y} ${x + w},${y + t} ${x},${y + t}`} fill={rgba(C.amber, 0.55)} stroke={C.amber} strokeWidth={2} />
                  <polygon points={`${x + w},${y} ${x + w + dp},${y - dp * 0.5} ${x + w + dp},${y - dp * 0.5 + t} ${x + w},${y + t}`} fill={rgba(C.amber, 0.35)} />
                  <text x={x - 16} y={y + t / 2 + 10} textAnchor="end" fill={C.amber} fontFamily={MONO} fontSize={26} fontWeight={700} opacity={1 - press}>a<tspan dy={6} fontSize={18}>{i + 1}</tspan></text>
                </g>
              );
            })}
            {S.on('40.80s') ? <rect x={SX + 4} y={SY0 + 120} width={300} height={10} rx={4} fill={rgba(C.rose, 0.35)} opacity={S.lin('40.80s', 10)} /> : null}
          </g>
        </Svg>
      ) : null}
      <Cap x={1330} y={250} at="28.48s" out="s2" c={C.text} s={30}>a sum of layers</Cap>
      <At x={1330} y={720} at="34.40s" out="s2"><Eq s={36}>{mx('a_i v_i w_i^T', 'g')}<span style={{fontFamily: FONT, fontSize: 28, color: C.dim}}>  a column × a row: rank one</span></Eq></At>
      <Cap x={1330} y={790} at="39.52s" out="s2" c={C.text} s={30}>rebuild X from the two thick layers</Cap>
      <Cap x={1330} y={500} at="40.80s" out="s2" c={C.rose} s={28}>little error</Cap>
      {/* squares to their sides */}
      <Cap x={1300} y={250} at="42.00s" c={C.text} s={32} w={700}>Iris</Cap>
      {S.on('44.88s') ? (
        <Svg>
          {EV.map((l, i) => {
            if (!S.on(sqKeys[i])) return null;
            const side = Math.sqrt(l) * sqK;
            const xs = [1300, 1610, 1720, 1790][i], base = 640;
            const h = lerp(side, 10, col);
            return (
              <g key={i} opacity={S.lin(sqKeys[i], 8)}>
                <rect x={xs} y={base - h} width={side} height={h} fill={rgba(C.amber, lerp(0.3, 0.85, col))} stroke={C.amber} strokeWidth={2.5} />
                <text x={xs} y={base + 40} fill={C.amber} fontFamily={MONO} fontSize={26} fontWeight={600} opacity={1 - col}>{l.toFixed(1)}</text>
                {S.on(svKeys[i]) ? <text x={xs} y={base + 40 + (i % 2) * 36} fill={C.amber} fontFamily={MONO} fontSize={30} fontWeight={700} opacity={S.lin(svKeys[i], 8)}>{SV[i].toFixed(2)}</text> : null}
              </g>
            );
          })}
        </Svg>
      ) : null}
      <Cap x={1300} y={320} at="44.88s" c={C.dim} s={26}>areas: the eigenvalues</Cap>
      <Cap x={1300} y={760} at="50.80s" c={C.amber} s={28}>{mx('sides: a_i = √{λ_i}', 'h')}</Cap>
    </>
  );
};

// ---------------------------------------------------------------- the purchase table
export const CUST = ['#1', '#2', 'Cara', 'Dev'], PROD = ['flour', 'sugar', 'water', 'balls', 'shoes'], FAC = ['baking', 'sport'];
const CW = 96, RH = 64, LW = 100;
type Cell = (i: number, j: number) => React.ReactNode;
const Grid: React.FC<{x: number; y: number; rows: string[]; cols: string[]; cell: Cell; rowO?: number; colO?: number; c?: string; o?: number; hiRow?: number; hiCol?: number; lw?: number; cellStyle?: (i: number, j: number) => React.CSSProperties}> =
  ({x, y, rows, cols, cell, rowO = 1, colO = 1, c = C.blue, o = 1, hiRow = 0, hiCol = 0, lw = LW, cellStyle}) => (
    <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
      {cols.map((t, j) => <div key={'c' + j} style={{position: 'absolute', left: lw + j * CW, width: CW, top: 0, textAlign: 'center', opacity: colO, ...txt(24, 700, C.dim)}}>{t}</div>)}
      {rows.map((t, i) => (
        <React.Fragment key={'r' + i}>
          <div style={{position: 'absolute', left: 0, width: lw - 14, top: 40 + i * RH + 16, textAlign: 'right', opacity: rowO, ...txt(26, 700, C.text)}}>{t}</div>
          {cols.map((_, j) => (
            <div key={j} style={{position: 'absolute', left: lw + j * CW + 4, top: 40 + i * RH + 4, width: CW - 8, height: RH - 8, borderRadius: 8, boxSizing: 'border-box',
              border: `2px solid ${rgba(c, 0.45)}`, background: rgba(c, 0.07 + 0.2 * ((i === hiRow - 1 ? 1 : 0) + (j === hiCol - 1 ? 1 : 0))), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 600, C.text, true), ...(cellStyle ? cellStyle(i, j) : {})}}>
              {cell(i, j)}
            </div>
          ))}
        </React.Fragment>
      ))}
    </div>
  );

export const F13: React.FC = () => {
  const S = useS();
  const X = DATA.mfX as number[][], F = DATA.mfF as number[][], G = DATA.mfG as number[][], sv = DATA.mfSV as number[];
  const o0 = S.lin('4.08s', 10);
  const XX = 120, FX = 760, GXp = 1130, Y = 300;
  const lift = S.ease('33.44s', 18), turn = S.ease('39.36s', 22), sum = S.ease('43.84s', 16);
  const lights = [['47.28s', 1], ['48.88s', 0.55], ['50.64s', 0], ['50.64s', 0]] as const;
  return (
    <>
      <H color={C.violet}>Customers times products</H>
      <Grid x={XX} y={Y} rows={CUST} cols={PROD} o={o0} rowO={S.lin('5.68s', 10)} colO={S.lin('7.96s', 10)}
        cell={(i, j) => {
          if (i === 3 && j === 2 && S.on('43.84s')) return <span style={{color: C.green, opacity: sum}}>{X[i][j]}</span>;
          return S.on('10.80s') ? <span style={{opacity: S.lin('10.80s', 10)}}>{X[i][j]}</span> : null;
        }}
        cellStyle={(i, j) => (i === 3 && j === 2 && S.on('43.84s') ? {border: `3px solid ${C.green}`} : {})} />
      <div style={{position: 'absolute', left: XX + LW + 5 * CW + 14, top: Y + 40 + 2 * RH - 4, opacity: o0, ...txt(52, 700, C.dim, true)}}>=</div>
      <Grid x={FX} y={Y} rows={CUST} cols={FAC.map((f, k) => (S.on(['21.20s', '22.00s'][k]) ? f : ''))} o={o0} rowO={S.lin('5.68s', 10)} c={C.violet} hiRow={S.on('33.44s') && !S.on('39.36s') ? 4 : 0}
        cell={(i, j) => (S.on('23.12s') ? <span style={{opacity: S.lin('23.12s', 10)}}>{F[i][j]}</span> : null)} />
      <div style={{position: 'absolute', left: FX + LW + 2 * CW + 14, top: Y + 40 + 2 * RH - 4, opacity: o0, ...txt(52, 700, C.dim, true)}}>×</div>
      <Grid x={GXp} y={Y} rows={FAC.map((f, k) => (S.on(['21.20s', '22.00s'][k]) ? f : ''))} cols={PROD} o={o0} colO={S.lin('7.96s', 10)} c={C.violet} lw={110} hiCol={S.on('38.24s') ? 3 : 0}
        cell={(i, j) => (S.on('26.72s') ? <span style={{opacity: S.lin('26.72s', 10)}}>{G[i][j]}</span> : null)} />
      <Cap x={XX + LW} y={Y + 40 + 4 * RH + 14} at="4.08s" c={C.blue} s={30}>X: 4 × 5</Cap>
      <Cap x={FX + LW} y={Y + 40 + 4 * RH + 14} at="4.08s" c={C.violet} s={30}>F: 4 × 2</Cap>
      <Cap x={GXp + 110 + 3 * CW} y={Y - 56} at="4.08s" c={C.violet} s={30}>G: 2 × 5</Cap>
      {S.on('15.28s') ? (
        <div style={{position: 'absolute', left: FX + LW - 6, top: Y - 14, width: 2 * CW + 12, height: 40 + 4 * RH + 20, borderRadius: 12, border: `3px dashed ${rgba(C.amber, 0.8)}`, opacity: S.lin('15.28s', 10) * (1 - S.lin('s1', 10))}} />
      ) : null}
      <Cap x={FX + LW - 6} y={Y - 64} at="15.28s" out="s1" c={C.amber} s={28}>hidden factors</Cap>
      {/* Dev's row of F, lifted and laid along G's water column */}
      {S.on('33.44s') ? [2, 1].map((v, k) => {
        const x0 = FX + LW + k * CW, y0 = Y + 40 + 3 * RH;
        const xL = x0 + 10 * lift, yL = y0 + 110 * lift;
        const xT = GXp + 110 + 2 * CW, yT = Y + 40 + 2 * RH + 24 + k * RH;
        const x = lerp(xL, xT, turn), y = lerp(yL, yT, turn);
        return (
          <div key={k} style={{position: 'absolute', left: x + 4, top: y + 4, width: CW - 8, height: RH - 8, borderRadius: 8, boxSizing: 'border-box', border: `3px solid ${C.amber}`,
            background: rgba(C.amber, S.on(['34.88s', '37.28s'][k]) ? 0.35 : 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 800, C.text, true)}}>{v}</div>
        );
      }) : null}
      <Cap x={FX + LW} y={Y + 40 + 4 * RH + 70} at="33.44s" out="39.36s" c={C.amber} s={28}>Dev: bakes a lot (2), a little sport (1)</Cap>
      <At x={GXp + 110 + 3 * CW + 10} y={Y + 40 + 2 * RH + 36} at="39.36s" d={14}><Eq s={32} c={C.amber}>2·1</Eq></At>
      <At x={GXp + 110 + 3 * CW + 10} y={Y + 40 + 3 * RH + 36} at="39.36s" d={14}><Eq s={32} c={C.amber}>1·1</Eq></At>
      <At x={GXp - 60} y={Y + 40 + 4 * RH + 70} at="43.84s"><Eq s={36} c={C.green}>Dev buys 2·1 + 1·1 = 3 water</Eq></At>
      {/* footlights */}
      {S.on('s2') ? (
        <Svg>
          <g opacity={S.lin('s2', 12)}>
            <rect x={120} y={790} width={1480} height={150} rx={18} fill={C.panel} stroke={C.line} strokeWidth={2} />
            {sv.map((v, i) => {
              const [k, b] = lights[i];
              const on = S.lin(k, 12) * b;
              const cx = 330 + i * 330;
              return (
                <g key={i}>
                  {on > 0 ? <ellipse cx={cx} cy={835} rx={120 * on + 10} ry={40 * on} fill={rgba(C.amber, 0.22 * on)} /> : null}
                  <path d={`M${cx - 60},${880} L${cx + 60},${880} L${cx + 40},${840} L${cx - 40},${840} Z`} fill={on > 0 ? rgba(C.amber, 0.35 + 0.6 * on) : '#2b313c'} stroke={C.slate} strokeWidth={2.5} />
                  {S.on(k) ? <text x={cx} y={922} textAnchor="middle" fill={on > 0 ? C.amber : C.dim} fontFamily={MONO} fontSize={30} fontWeight={700}>{v === 0 ? '0' : v.toFixed(2)}</text> : null}
                </g>
              );
            })}
          </g>
        </Svg>
      ) : null}
      <Cap x={140} y={748} at="s2" c={C.text} s={28}>singular values of the table</Cap>
      <Illus x={1420} y={752} at="s2" />
      <Cap x={1640} y={820} at="53.28s" c={C.green} s={30} w={700} width={260}>two factors account for everything</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F14: topics, parts and gaps
const WORDS = ['goal', 'match', 'team', 'score', 'vote', 'party', 'law', 'poll'];
const DOCS = 6;
const docW = (d: number, w: number) => {
  const sport = [0.9, 0.7, 0.8, 0.2, 0.5, 0.1][d];
  const base = w < 4 ? sport : 1 - sport;
  return cl01(base * (0.6 + 0.5 * ((d * 7 + w * 3) % 5) / 5));
};
// the diverging factor table: three parts, entries in −1..1 (illustration)
const PARTS = [
  [0.8, 0.6, -0.5, 0.3, -0.4, 0.0, 0.5, -0.3],
  [-0.4, 0.5, 0.7, -0.6, 0.2, 0.6, -0.2, 0.4],
  [0.3, -0.5, 0.2, 0.7, 0.6, -0.4, 0.3, 0.6],
];
/** A 17³ cube that sends rose (red well above green and blue) to the ground colour and passes everything else. */
const CUBE = (() => {
  const n = 17, bg = [0x16 / 255, 0x18 / 255, 0x1d / 255];
  const rows: string[] = [`TITLE "negatives to zero"`, `LUT_3D_SIZE ${n}`];
  for (let b = 0; b < n; b++) for (let g = 0; g < n; g++) for (let r = 0; r < n; r++) {
    const R = r / (n - 1), G = g / (n - 1), B = b / (n - 1);
    const rose = R - Math.max(G, B) > 0.12;
    const o = rose ? bg : [R, G, B];
    rows.push(o.map(v => v.toFixed(4)).join(' '));
  }
  return rows.join('\n');
})();
const FactorTable: React.FC<{neg: number; sep: number}> = ({neg, sep}) => (
  <div style={{position: 'relative', width: 640, height: 420}}>
    {PARTS.map((row, i) => (
      <div key={i} style={{position: 'absolute', left: 0, top: 30 + i * 100 + sep * (i - 1) * 50}}>
        <div style={{position: 'absolute', left: 0, top: 18, width: 100, ...txt(26, 700, C.paper)}}>part {i + 1}</div>
        {row.map((v, j) => (
          <div key={j} style={{position: 'absolute', left: 110 + j * 64, top: 0, width: 58, height: 72, borderRadius: 6,
            background: v >= 0 ? `rgba(150, 196, 255, ${0.25 + 0.7 * v})` : neg > 0 ? `rgba(255, 70, 70, ${(0.3 + 0.7 * -v) * neg})` : 'transparent'}} />
        ))}
      </div>
    ))}
  </div>
);
export const F14: React.FC = () => {
  const S = useS();
  const X = DATA.mfX as number[][], F = DATA.mfF as number[][], G = DATA.mfG as number[][];
  const A = 1 - S.lin('s2', 12);
  const tint = S.lin('6.88s', 12);
  const lutWin = S.on('17.08s') && S.f < S.at('17.08s', 64);
  const lutP = S.lin('17.08s', 54);
  const sep = S.ease('19.36s', 16) * (1 - S.ease('20.56s', 16));
  const KNOWN = [[0, 0], [0, 2], [1, 3], [1, 4], [2, 0], [2, 2], [3, 1], [3, 3]];
  const known = (i: number, j: number) => KNOWN.some(([a, b]) => a === i && b === j);
  return (
    <>
      <H color={C.violet}>Topics, parts, and gaps</H>
      <div style={{opacity: A}}>
        {S.on('3.52s') ? (
          <div style={{position: 'absolute', left: 120, top: 300, opacity: S.lin('3.52s', 10)}}>
            {WORDS.map((w, j) => <div key={w} style={{position: 'absolute', left: 90 + j * 74, width: 74, top: 0, textAlign: 'center', opacity: S.lin('4.96s', 10), ...txt(24, 600, tint > 0.5 ? (j < 4 ? C.blue : C.violet) : C.dim)}}>{w}</div>)}
            {Array.from({length: DOCS}, (_, d) => (
              <React.Fragment key={d}>
                <div style={{position: 'absolute', left: 0, top: 44 + d * 62 + 14, width: 80, textAlign: 'right', ...txt(24, 600, C.text)}}>doc {d + 1}</div>
                {WORDS.map((_, j) => {
                  const v = docW(d, j);
                  const col = tint > 0 ? (j < 4 ? C.blue : C.violet) : C.paper;
                  return <div key={j} style={{position: 'absolute', left: 92 + j * 74, top: 44 + d * 62, width: 68, height: 54, borderRadius: 6, background: rgba(col, 0.1 + 0.6 * v), border: `1.5px solid ${rgba(col, 0.4)}`}} />;
                })}
                {S.on('10.92s') ? (() => {
                  const s = [0, 1, 2, 3].reduce((a, j) => a + docW(d, j), 0), t = [4, 5, 6, 7].reduce((a, j) => a + docW(d, j), 0);
                  const p = S.ease('10.92s', 14, d * 2);
                  return (
                    <div style={{position: 'absolute', left: 92 + 8 * 74 + 20, top: 44 + d * 62 + 12, width: 150 * p, height: 30, display: 'flex', borderRadius: 6, overflow: 'hidden'}}>
                      <div style={{width: `${(100 * s) / (s + t)}%`, background: C.blue}} />
                      <div style={{flex: 1, background: C.violet}} />
                    </div>
                  );
                })() : null}
              </React.Fragment>
            ))}
          </div>
        ) : null}
        <Illus x={210} y={250} at="3.52s" t="for example" />
        <Cap x={210} y={720} at="6.88s" c={C.text} s={28}><span style={{color: C.blue}}>sport words</span> · <span style={{color: C.violet}}>politics words</span>: two topics</Cap>
        <Cap x={892} y={260} at="10.92s" c={C.dim} s={24}>mix</Cap>
        <Cap x={210} y={770} at="12.80s" c={C.violet} s={34} w={700}>latent semantic indexing</Cap>
        {/* nonnegative: the lut */}
        {S.on('s1') ? (
          <Fx x={1170} y={290} w={640} h={420} effects={lutWin ? [lut({content: CUBE})] : []} style={{opacity: S.lin('s1', 12)}}>
            {lutWin ? <FactorTable neg={1} sep={0} /> : <FactorTable neg={S.on('17.08s') ? 0 : 1} sep={sep} />}
          </Fx>
        ) : null}
        {lutWin ? (
          // the un-mapped copy fades out over the mapped one: the LUT takes hold over about 2 s
          <div style={{position: 'absolute', left: 1170, top: 290, opacity: (1 - lutP)}}><FactorTable neg={1} sep={0} /></div>
        ) : null}
        <Illus x={1280} y={250} at="s1" />
        <Cap x={1180} y={730} at="s1" c={C.text} s={28}><span style={{color: '#96c4ff'}}>positive</span> · <span style={{color: C.rose}}>negative</span>: parts that cancel</Cap>
        <Cap x={1180} y={780} at="17.08s" c={C.blue} s={30} w={700}>nonnegative: every negative mapped to zero</Cap>
        <Cap x={1180} y={830} at="21.76s" c={C.green} s={30} w={700}>parts add up; nothing cancels out</Cap>
      </div>
      {/* gaps */}
      {S.on('s2') ? (
        <>
          <Grid x={120} y={330} rows={CUST} cols={PROD} o={S.lin('s2', 12)}
            cell={(i, j) => {
              const kn = known(i, j);
              const cara = i === 2 && j === 4;
              if (!S.on('27.36s') || kn) return X[i][j];
              if (cara) {
                if (S.on('36.48s')) return <span style={{color: C.green, fontStyle: 'italic'}}>1</span>;
                return <span style={{color: S.on('35.24s') ? C.amber : C.dim}}>?</span>;
              }
              if (S.on('33.76s')) return <span style={{color: rgba(C.text, 0.55), fontStyle: 'italic', opacity: S.lin('33.76s', 10)}}>{X[i][j]}</span>;
              return <span style={{color: C.dim}}>?</span>;
            }}
            cellStyle={(i, j) => {
              const st: React.CSSProperties = {};
              if (known(i, j) && S.on('32.40s')) st.border = `3px solid ${C.blue}`;
              if (i === 2 && j === 4 && S.on('35.24s')) { st.border = `3px solid ${C.amber}`; st.background = rgba(C.amber, 0.15); }
              return st;
            }} />
          {S.on('30.24s') ? (
            <>
              <Grid x={820} y={330} rows={CUST} cols={FAC} c={C.violet} o={S.lin('30.24s', 10)} cell={(i, j) => F[i][j]} cellStyle={(i) => (i === 2 && S.on('36.48s') ? {border: `3px solid ${C.amber}`} : {})} />
              <Grid x={1120} y={330} rows={FAC} cols={PROD} c={C.violet} lw={110} o={S.lin('30.24s', 10)} cell={(i, j) => G[i][j]} cellStyle={(i, j) => (j === 4 && S.on('36.48s') ? {border: `3px solid ${C.amber}`} : {})} />
            </>
          ) : null}
          <Cap x={220} y={630} at="27.36s" c={C.dim} s={28}>most entries unknown</Cap>
          <Cap x={220} y={680} at="32.40s" c={C.blue} s={28}>fitted to the known entries only</Cap>
          <At x={820} y={640} at="36.48s"><Eq s={40} c={C.amber}>Cara's shoes: 1·0 + 1·1 = 1</Eq></At>
          <Cap x={820} y={710} at="39.28s" c={C.green} s={36} w={800}>≈ 1 pair</Cap>
        </>
      ) : null}
    </>
  );
};
