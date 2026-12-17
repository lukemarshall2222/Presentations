// Scenes for section 5: Outro
import React from 'react';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {DATA, SPX, ARC, N, toS, hue, lerp, clamp01, smooth, Lbl, SpDots, SpEdges, STRIPS, stripXY, Strip, StripPaper, range, dist, QUARTERS, IRIS, fx, V2, Pl} from '../motifs';
import {uncoilXY} from './s1';

// ---------------------------------------------------------------- F17 The common thread
const RY = [300, 418, 536, 654, 772], RH = 100;
const TX = 100, TW = 340, KX = 470, SPC_X = 1230;
const ROWS = [
  {t: 'PCA and MDS', k: 'variance, distances', k2: 'all pairs, near and far', c: C.slate, at: '5.92s'},
  {t: QUARTERS[0].t, k: 'distances along the neighbour graph', c: QUARTERS[0].c, at: '15.44s'},
  {t: 'LLE', k: 'reconstruction from neighbours', c: QUARTERS[1].c, at: '19.60s'},
  {t: QUARTERS[2].t, k: 'similar points close', c: QUARTERS[2].c, at: '24.08s'},
  {t: QUARTERS[3].t, k: 'neighbour probabilities', c: QUARTERS[3].c, at: '27.68s'},
];
const miniPl = (r: number): Pl => ({cx: SPC_X, cy: RY[r] + RH / 2, k: 10});
const NUMS = [DATA.spIso, DATA.spLLE, DATA.spLap, IRIS.t0.map((f: number[]) => f[0])];
const CHORDS = [[10, 75], [30, 100], [50, 120], [5, 140]];

export const F17: React.FC = () => {
  const S = useS();
  const sheetIn = S.lin('15.44s', 10);
  const fly = (k: number) => S.ease(ROWS[k].at, 24);
  const crease = S.ease('32.80s', 20);
  const numsIn = (k: number) => S.ease('35.68s', 14, k * 4);
  const fit = S.ease('40.00s', 20);
  return (
    <>
      <H color={C.green}>The common thread</H>
      <Lbl x={TX} y={244} at="4.08s" s={26} w={700} c={C.dim}>method</Lbl>
      <Lbl x={KX} y={244} at="4.08s" s={26} w={700} c={C.dim}>keeps</Lbl>
      <Lbl x={SPC_X - 110} y={244} at="4.08s" s={26} w={700} c={C.dim}>over which pairs</Lbl>
      {/* rows: paper tiles; rows 2-5 are the quarters of the four-panel sheet (callback) */}
      {ROWS.map((r, k) => {
        if (!S.on(r.at)) return null;
        const p = k === 0 ? 1 : fly(k);
        const sx = 1420 + ((k - 1) % 2) * 212, sy = 600 + Math.floor((k - 1) / 2) * 74;
        const x = k === 0 ? TX : lerp(sx, TX, p), y = k === 0 ? RY[0] : lerp(sy, RY[k], p), s = k === 0 ? 1 : lerp(0.6, 1, p);
        return <div key={k} style={{position: 'absolute', left: x, top: y, width: TW, height: RH, transform: `scale(${s})`, transformOrigin: '0 0', background: `linear-gradient(160deg, ${rgba(C.paper, 0.16)}, ${rgba(C.paper, 0.07)})`, border: `2px solid ${rgba(C.paper, 0.5)}`, borderRadius: 6, opacity: k === 0 ? S.lin(r.at, 10) : 1, display: 'flex', alignItems: 'center', paddingLeft: 20, boxSizing: 'border-box', fontFamily: FONT, fontSize: 30, fontWeight: 800, color: r.c}}>{r.t}</div>;
      })}
      {/* the folded sheet waiting at the right before its quarters move into rows */}
      {S.on('15.44s') && !S.on('27.68s', 24) ? range(1, 4).map(k => S.on(ROWS[k].at) ? null : (
        <div key={k} style={{position: 'absolute', left: 1420 + ((k - 1) % 2) * 212, top: 600 + Math.floor((k - 1) / 2) * 74, width: 204, height: 60, background: rgba(C.paper, 0.12), border: `2px solid ${rgba(C.paper, 0.45)}`, borderRadius: 4, opacity: sheetIn}} />
      )) : null}
      {ROWS.map((r, k) => <React.Fragment key={'k' + k}>
        <Lbl x={KX} y={RY[k] + (k === 0 ? 14 : 30)} at={r.at} d={k === 0 ? 0 : 20} s={30} w={600} c={C.text}>{r.k}</Lbl>
        {k === 0 ? <Lbl x={KX} y={RY[0] + 54} at="11.76s" s={26} w={500} c={C.dim}>{r.k2}</Lbl> : null}
      </React.Fragment>)}
      <Svg>
        {ROWS.map((r, k) => {
          if (!S.on(r.at)) return null;
          const pl = miniPl(k), m = toS(pl), c = m(SPX[80]);
          const bandO = k === 0 ? S.lin('11.76s', 12) : S.lin(r.at, 12, 20);
          return <g key={k} opacity={S.lin(r.at, 10)}>
            {bandO > 0 ? (k === 0 ? <circle cx={pl.cx + 1} cy={pl.cy} r={60} fill={rgba(C.slate, 0.18)} stroke={rgba(C.slate, 0.6)} strokeWidth={2} opacity={bandO} />
              : <circle cx={c[0]} cy={c[1]} r={14} fill={rgba(r.c, 0.3)} stroke={r.c} strokeWidth={2} opacity={bandO} />) : null}
            <SpDots pl={pl} r={2.6} />
            {k === 0 && S.on('13.84s') ? CHORDS.map((e, j) => { const a = m(SPX[e[0]]), b = m(SPX[e[1]]); return <line key={j} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.red} strokeWidth={2.5} opacity={S.lin('13.84s', 8)} />; }) : null}
          </g>;
        })}
        {S.on('14.24s') ? <g opacity={S.lin('14.24s', 10)}><Strip x={1400} y={RY[0] + RH / 2} w={400} vals={STRIPS.pca} r={4} h={36} jit={4} /></g> : null}
        {crease > 0 ? <line x1={SPC_X - 14} y1={RY[1] - 6} x2={SPC_X - 14} y2={RY[1] - 6 + (RY[4] + RH - RY[1] + 12) * crease} stroke={C.paper} strokeWidth={3} strokeDasharray="12 8" /> : null}
        {S.on('38.88s') ? <g opacity={S.lin('38.88s', 10)}>
          <path d="M1566,968 a16,16 0 1,1 -4,-12" fill="none" stroke={C.dim} strokeWidth={4} />
          <path d="M1556,948 l9,11 l-13,3 Z" fill={C.dim} />
        </g> : null}
      </Svg>
      <Lbl x={1400} y={RY[0] + 76} at="14.24s" s={24} w={500} c={C.red}>scrambled</Lbl>
      <Lbl x={SPC_X - 110} y={RY[4] + RH + 14} at="32.80s" s={30} c={C.paper}>local only</Lbl>
      {range(0, 3).map(k => S.on('35.68s') ? <div key={k} style={{position: 'absolute', left: 1400, top: RY[k + 1] + 28 + (1 - numsIn(k)) * 20, opacity: numsIn(k), fontFamily: MONO, fontSize: 26, color: C.text, whiteSpace: 'nowrap'}}>
        z: {(k === 3 ? [0, 75, 149] : [0, 80, 159]).map(i => fx(NUMS[k][i], 2)).join('  ')} …
      </div> : null)}
      {S.on('36.88s') ? <div style={{position: 'absolute', left: 1400, top: 900, width: 110, height: 80, borderRadius: 12, border: `3px ${fit > 0 ? 'solid' : 'dashed'} ${fit > 0 ? C.amber : C.dim}`, background: rgba(C.amber, 0.12 * fit), opacity: S.lin('36.88s', 10), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 42, fontWeight: 700, fontStyle: 'italic', color: C.amber}}>{fit > 0 ? <span style={{opacity: fit, color: C.amber}}>f</span> : null}</div> : null}
      <Lbl x={1530} y={898} at="36.88s" out="40.00s" s={28} c={C.dim}>no function</Lbl>
      <Lbl x={1588} y={944} at="38.88s" s={26} w={600} c={C.dim}>rerun</Lbl>
      <Lbl x={1530} y={898} at="40.00s" s={28} c={C.amber}>or fit a regression</Lbl>
      <Lbl x={TX} y={900} at="35.68s" s={30} w={600} c={C.text}>all four return coordinates, not a function</Lbl>
      {S.on('15.44s') ? <Illus x={TX} y={960} t="illustration" at="15.44s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- F18 Follow the fold
const PL18: Pl = {cx: 960, cy: 520, k: 46};
const ST = {x: 260, y: 880, w: 1400};
const TILES = [{x: 260, t: 'select', at: '13.00s'}, {x: 760, t: 'project', at: '14.96s'}, {x: 1260, t: 'embed', at: '17.72s'}];
const TWD = 400, THT = 330, TY = 360;

export const F18: React.FC = () => {
  const S = useS();
  const m = toS(PL18);
  const chord = S.on('2.64s') ? S.ease('2.64s', 8) * (1 - S.lin('3.36s', 12)) : 0;
  const trust = S.lin('4.56s', 12);
  const stitch = (i: number) => S.ease('5.92s', 10, ARC[i] * (S.at('8.56s') - S.at('5.92s') - 12));
  const P = S.lin('8.56s', 40);
  const un = S.on('8.56s');
  const pos = (i: number): V2 => (un ? uncoilXY(i, P, m(SPX[i]), stripXY(STRIPS.iso, ST.x, ST.y, ST.w, i, 0)) : m(SPX[i]));
  const lastFold = S.ease('21.44s', 14);
  const tang = (i: number) => { const a = SPX[Math.max(0, i - 1)], b = SPX[Math.min(N - 1, i + 1)]; return Math.atan2(-(b[1] - a[1]), b[0] - a[0]) * 180 / Math.PI; };
  const tileUp = (k: number) => S.ease(TILES[k].at, 20);
  const edgesO = (un ? 1 - S.lin('8.56s', 12) : 1);
  const foldX = ST.x + ST.w - 160;
  return (
    <>
      <H color={C.green}>Follow the fold</H>
      <Svg>
        {edgesO > 0 ? <g opacity={edgesO}>
          <SpEdges pl={PL18} edges={DATA.spEdges} c={C.slate} w={2} o={0.6} />
          {trust > 0 ? <SpEdges pl={PL18} edges={DATA.spEdges} c={C.green} w={3.5} o={trust} /> : null}
          {chord > 0 ? (() => { const a = m(SPX[20]), b = m(SPX[140]); return <line x1={a[0]} y1={a[1]} x2={lerp(a[0], b[0], chord)} y2={lerp(a[1], b[1], chord)} stroke={C.red} strokeWidth={6} opacity={chord} />; })() : null}
        </g> : null}
        {/* the stitched band */}
        {S.on('5.92s') && !S.on('8.56s', 24) ? range(0, N - 1).map(i => { const p = stitch(i); if (p <= 0) return null; const q = m(SPX[i]); return <rect key={i} x={q[0] - 7} y={q[1] - 13} width={14} height={26} transform={`rotate(${tang(i)} ${q[0]} ${q[1]})`} fill={rgba(C.paper, 0.28)} stroke={rgba(C.paper, 0.5)} strokeWidth={1} opacity={p * (un ? 1 - S.lin('8.56s', 24) : 1)} />; }) : null}
        {un ? <g transform={lastFold > 0 ? undefined : undefined}>
          <StripPaper x={ST.x} y={ST.y} w={lastFold > 0 ? foldX - ST.x : ST.w} o={S.lin('8.56s', 24)} />
          {lastFold > 0 ? <rect x={Math.min(foldX, foldX + 160 * Math.cos(Math.PI * lastFold))} y={ST.y - 28 - Math.sin(Math.PI * lastFold) * 10} width={Math.abs(160 * Math.cos(Math.PI * lastFold))} height={56} rx={6} fill={rgba(C.paper, Math.cos(Math.PI * lastFold) < 0 ? 0.24 : 0.1)} stroke={rgba(C.paper, 0.55)} strokeWidth={2} /> : null}
          {lastFold > 0 ? <line x1={foldX} y1={ST.y - 34} x2={foldX} y2={ST.y + 34} stroke={C.paper} strokeWidth={2} strokeDasharray="6 5" /> : null}
        </g> : null}
        {range(0, N - 1).map(i => { let q = pos(i); if (lastFold > 0 && q[0] > foldX) q = [foldX + (q[0] - foldX) * Math.cos(Math.PI * lastFold), q[1]]; return <circle key={i} cx={q[0]} cy={q[1]} r={un ? 7 : 6} fill={hue(ARC[i])} />; })}
      </Svg>
      {/* three tiles fold up out of the strip */}
      {TILES.map((t, k) => S.on(t.at) ? (
        <div key={k} style={{position: 'absolute', left: t.x, top: TY, width: TWD, height: THT, perspective: 1200}}>
          <div style={{width: TWD, height: THT, transformOrigin: '50% 100%', transform: `rotateX(${(1 - tileUp(k)) * 88}deg)`, background: `linear-gradient(160deg, ${rgba(C.paper, 0.16)}, ${rgba(C.paper, 0.07)})`, border: `2px solid ${rgba(C.paper, 0.5)}`, borderRadius: 6, position: 'relative'}}>
            <div style={{position: 'absolute', left: 24, top: 16, fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.text}}>{t.t}</div>
            <svg width={TWD} height={THT} style={{position: 'absolute', left: 0, top: 0}}>
              {k === 0 ? range(0, 7).map(j => <rect key={j} x={36 + j * 42} y={150} width={32} height={60} rx={4} fill={[1, 3, 4, 6].includes(j) ? C.amber : rgba(C.slate, 0.25)} />) : null}
              {k === 1 ? <>
                <line x1={40} y1={250} x2={360} y2={250} stroke={C.slate} strokeWidth={3} />
                {[[70, 120], [120, 170], [170, 110], [220, 190], [270, 140], [320, 180]].map(([x, y], j) => <g key={j}><line x1={x} y1={y} x2={x} y2={250} stroke={rgba(C.slate, 0.6)} strokeWidth={2} strokeDasharray="4 4" /><circle cx={x} cy={y} r={8} fill={C.blue} opacity={0.5} /><circle cx={x} cy={250} r={8} fill={C.blue} /></g>)}
              </> : null}
              {k === 2 ? (() => {
                const pl: Pl = {cx: 110, cy: 180, k: 9}; const mm = toS(pl); const lit = S.on('19.84s');
                return <>
                  {DATA.spEdges.map((e: number[], j: number) => { const a = mm(SPX[e[0]]), b = mm(SPX[e[1]]); return <line key={j} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={lit ? C.green : C.slate} strokeWidth={lit ? 2.5 : 1.5} />; })}
                  {range(0, N - 1).filter(i => i % 2 === 0).map(i => { const q = mm(SPX[i]); return <circle key={i} cx={q[0]} cy={q[1]} r={2.2} fill={hue(ARC[i])} />; })}
                  <path d="M180,180 L220,180" stroke={C.dim} strokeWidth={3} /><path d="M220,172 l12,8 l-12,8 Z" fill={C.dim} />
                  {range(0, N - 1).filter(i => i % 2 === 0).map(i => <circle key={'s' + i} cx={245 + ARC[i] * 130} cy={180} r={3} fill={hue(ARC[i])} />)}
                  {lit ? <path d="M245,196 L375,196" stroke={C.green} strokeWidth={3} /> : null}
                </>;
              })() : null}
            </svg>
          </div>
        </div>
      ) : null)}
      <Lbl x={TILES[2].x} y={TY + THT + 12} at="19.84s" s={26} w={600} c={C.green}>neighbourhoods survive</Lbl>
      <Lbl x={960} y={ST.y - 96} center width={1400} at="20.96s" s={56} w={800} c={C.text}>Follow the Fold</Lbl>
      <Lbl x={260} y={ST.y + 44} at="8.56s" d={30} out="20.96s" s={26} w={600} c={C.dim}>the shape, unrolled</Lbl>
      {S.on('9.84s') ? <Illus x={1500} y={300} t="illustration" at="9.84s" /> : null}
    </>
  );
};
