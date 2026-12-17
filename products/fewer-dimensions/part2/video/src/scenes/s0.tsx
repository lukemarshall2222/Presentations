// Scenes for section 0: Cold open
import React from 'react';
import {evolve} from '@remotion/effects/evolve';
import {C, MONO, FONT, H, Svg, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {DATA, CITY, CityMap, Cap, txt, lerp, Proscenium, Curtain, PleatDef, Placard, Valance} from '../motifs';

// ---------------------------------------------------------------- F01: a map from a table
const SIX = [0, 1, 3, 4, 7, 11]; // Lisbon, Madrid, London, Paris, Berlin, Moscow
const RW = 170, CW = 150, RH = 72;

const DistTable: React.FC<{k: number}> = ({k}) => {
  const S = useS();
  const RW = lerp(170, 118, k), CW = lerp(150, 96, k), RH = lerp(72, 50, k), hs = lerp(26, 24, k), ns = lerp(28, 22, k);
  const lisbon = S.lin('4.64s', 8) * (1 - S.lin('7.36s', 8));
  const london = S.lin('7.36s', 8);
  const cellLit = (i: number, j: number) =>
    (i === 0 && j === 1 ? S.lin('5.24s', 8) * (1 - S.lin('7.36s', 8)) : 0) + (i === 2 && j === 3 ? S.lin('7.76s', 8) : 0);
  return (
    <div style={{position: 'relative', width: RW + 6 * CW, height: 7 * RH}}>
      {SIX.map((ci, j) => (
        <div key={'h' + j} style={{position: 'absolute', left: RW + j * CW, top: 0, width: CW, height: RH, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(hs, 700, C.cyan)}}>{CITY[ci]}</div>
      ))}
      {SIX.map((ri, i) => {
        const lit = i === 0 ? lisbon : i === 2 ? london : 0;
        return (
          <div key={'r' + i} style={{position: 'absolute', left: 0, top: (i + 1) * RH, width: RW + 6 * CW, height: RH}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: rgba(C.cyan, 0.14 * lit), border: `2px solid ${rgba(C.cyan, 0.7 * lit)}`}} />
            <div style={{position: 'absolute', left: 0, top: 0, width: RW - 16, height: RH, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', ...txt(hs, 700, C.cyan)}}>{CITY[ri]}</div>
            {SIX.map((cj, j) => {
              const v = DATA.D[ri][cj];
              const show = j > i;
              const cl = cellLit(i, j);
              return (
                <div key={j} style={{position: 'absolute', left: RW + j * CW + 6, top: 6, width: CW - 12, height: RH - 12, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: show ? rgba(C.amber, 0.25 * cl) : 'transparent', border: show ? `2px solid ${cl > 0 ? rgba(C.amber, cl) : rgba(C.line, 0.7)}` : 'none',
                  ...txt(ns, cl > 0.5 ? 700 : 500, cl > 0.5 ? C.amber : j === i ? C.dim : C.paper, true)}}>
                  {show ? v.toLocaleString('en-GB') : j === i ? '·' : ''}
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

export const F01: React.FC = () => {
  const S = useS();
  const mv = S.ease('s1', 24);
  const tx = lerp(330, 50, mv), ty = lerp(250, 270, mv);
  const stub = S.lin('10.32s', 10);
  const strike = S.ease('11.36s', 12);
  const stubOut = 1 - S.lin('11.36s', 18, 14);
  const ev = S.lin('18.28s', Math.round((21.72 - 18.28) * 30));
  const evOn = S.on('18.28s') && S.f < S.at('22.0s');
  // thumbnails (lower right)
  const th1 = S.on('30.12s'), th2 = S.on('33.04s');
  const part = S.ease('33.04s', 22, 6);
  return (
    <>
      <H color={C.cyan}>A map from a table</H>
      <div style={{position: 'absolute', left: tx, top: ty, opacity: S.lin(0, 12)}}>
        <DistTable k={mv} />
        {S.on('10.32s') && stubOut > 0 ? (
          <div style={{position: 'absolute', left: RW + 6 * CW + 24, top: 0, opacity: stub * stubOut}}>
            {['lat', 'lon'].map((t, k) => (
              <div key={t} style={{position: 'absolute', left: k * 120, top: 0, width: 100, height: 7 * RH, border: `3px dashed ${C.dim}`, borderRadius: 10, boxSizing: 'border-box'}}>
                <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', ...txt(28, 700, C.dim)}}>{t}</div>
              </div>
            ))}
            <svg width={240} height={7 * RH} style={{position: 'absolute', left: -10, top: 0}}>
              <line x1={0} y1={0} x2={240 * strike} y2={7 * RH * strike} stroke={C.rose} strokeWidth={6} strokeLinecap="round" />
              <line x1={240} y1={0} x2={240 - 240 * strike} y2={7 * RH * strike} stroke={C.rose} strokeWidth={6} strokeLinecap="round" />
            </svg>
          </div>
        ) : null}
      </div>
      <Cap x={330 + (RW + 6 * CW) / 2} y={790} center width={1100} at="13.84s" out="s1" c={C.dim} s={34} w={600}>12 cities · 66 pairs · nothing else</Cap>
      {/* the map */}
      {S.on('18.28s') ? (
        <Fx x={600} y={150} w={1080} h={760} effects={evOn ? [evolve({progress: Math.min(1, Math.max(0, ev)), direction: 'angle', angle: 110, feather: 0.22})] : []}>
          <svg width={1080} height={760} style={{position: 'absolute', left: 0, top: 0}}>
            <CityMap cx={1180 - 600} cy={540 - 150} s={0.235} ls={27} />
          </svg>
        </Fx>
      ) : null}
      <Cap x={1180} y={858} center width={900} at="21.72s" c={C.cyan} s={32} italic>placed from the distances alone</Cap>
      <Cap x={1180} y={918} center width={900} at="26.40s" c={C.text} s={32} w={600}>eigenvectors, as in principal components</Cap>
      {th1 ? (
        <div style={{position: 'absolute', left: 1690, top: 440, width: 200, opacity: S.lin('30.12s', 12)}}>
          <svg width={200} height={150} viewBox="0 0 230 150">
            {[0, 1, 2, 3].map(i => <line key={i} x1={40 + i * 50} y1={30} x2={40 + i * 50} y2={118} stroke={C.text} strokeWidth={2.5} />)}
            {[0, 1, 2, 3].map(i => <rect key={'t' + i} x={26 + i * 50} y={112} width={28} height={24} rx={6} fill={rgba(C.blue, 0.3)} stroke={C.blue} strokeWidth={3} />)}
            <Valance x={10} y={4} w={210} h={40} />
          </svg>
          <div style={{...txt(26, 700, C.slate), textAlign: 'center', marginTop: 6}}>hidden causes</div>
        </div>
      ) : null}
      {th2 ? (
        <div style={{position: 'absolute', left: 1690, top: 700, width: 200, opacity: S.lin('33.04s', 10)}}>
          <svg width={200} height={150} viewBox="0 0 230 170">
            {/* a rectangle that parts into a tall thin strip and a wide thin strip */}
            <rect x={lerp(40, 14, part)} y={lerp(20, 14, part)} width={lerp(150, 34, part)} height={lerp(110, 140, part)} rx={6} fill={rgba(C.violet, 0.2)} stroke={C.violet} strokeWidth={3} />
            <rect x={lerp(40, 62, part)} y={lerp(20, 14, part)} width={lerp(150, 160, part)} height={lerp(110, 30, part)} rx={6} fill={rgba(C.violet, 0.2 * part)} stroke={C.violet} strokeWidth={3} opacity={part} />
          </svg>
          <div style={{...txt(26, 700, C.violet), textAlign: 'center', marginTop: -6}}>a few factors</div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F02: title card, the toy theatre
const X0 = 200, X1 = 1720, Y0 = 300, Y1 = 930, BY = 330;
const PL = [
  {k: '6.64s', c: C.blue, a: 'similarities → coordinates', b: 'feature embedding'},
  {k: '11.12s', c: C.amber, a: 'hidden causes → inputs', b: 'factor analysis'},
  {k: '16.16s', c: C.violet, a: 'one table → two thin ones', b: 'SVD, matrix factorisation'},
  {k: '23.12s', c: C.cyan, a: 'distances → a map', b: 'multidimensional scaling'},
];
export const PLX = [400, 773, 1146, 1519];

export const Placards: React.FC<{lit?: (i: number) => number; sway?: boolean; face?: (i: number) => React.ReactNode; hung?: boolean}> = ({lit, sway = true, face, hung}) => {
  const S = useS();
  return (
    <>
      {PL.map((p, i) => {
        if (!hung && !S.on(p.k)) return null;
        const t = S.f - S.at(hung ? 0 : p.k);
        const drop = hung ? 1 : S.sp(p.k, 0, {damping: 14, stiffness: 90});
        const sw = sway && !hung ? 3.2 * Math.sin(t / 4.2) * Math.exp(-t / 14) : 0;
        return (
          <Placard key={i} cx={PLX[i]} by={BY} y={lerp(-180, 470, Math.min(1.04, drop))} w={340} h={300} c={p.c} sway={sw} lit={lit ? lit(i) : 1}>
            {face ? face(i) : (
              <div style={{padding: '30px 22px', textAlign: 'center'}}>
                <div style={{...txt(34, 800, p.c), whiteSpace: 'normal', lineHeight: 1.18}}>{p.a}</div>
                <div style={{height: 3, background: rgba(p.c, 0.4), margin: '22px 30px'}} />
                <div style={{...txt(28, 600, C.text), whiteSpace: 'normal'}}>{p.b}</div>
              </div>
            )}
          </Placard>
        );
      })}
    </>
  );
};
export const Batten: React.FC<{o?: number; p?: number}> = ({o = 1, p = 1}) => (
  <g opacity={o}>
    <line x1={X0 + 30} y1={BY} x2={lerp(X0 + 30, X1 - 30, p)} y2={BY} stroke={C.amber} strokeWidth={10} strokeLinecap="round" />
    <text x={X0 + 30} y={BY - 22} fill={C.amber} fontFamily={MONO} fontWeight={700} fontSize={40} opacity={p}>λ</text>
  </g>
);
export const Theatre = {X0, X1, Y0, Y1, BY, PL};

export const F02: React.FC = () => {
  const S = useS();
  const rise = S.ease('s1', 36);
  const curtH = (Y1 - Y0) * (1 - rise);
  const titleY = lerp(520, 110, rise);
  const titleS = lerp(92, 66, rise);
  const bat = S.ease('5.12s', 18);
  return (
    <>
      <Svg>
        <PleatDef />
        <Proscenium x0={X0} y0={Y0} x1={X1} y1={Y1} o={S.lin(0, 12)} />
        {S.on('5.12s') ? <Batten p={bat} /> : null}
      </Svg>
      <Placards />
      <Svg><Curtain x0={X0} x1={X1} y0={Y0} h={curtH} /></Svg>
      <div style={{position: 'absolute', left: 0, width: 1920, top: titleY, textAlign: 'center', opacity: S.lin(0, 14)}}>
        <div style={{...txt(titleS, 800, C.text)}}>Hidden Causes, Faithful Maps</div>
        {rise < 1 ? <div style={{...txt(42, 500, C.dim), marginTop: 18, opacity: 1 - Math.min(1, rise * 2.5)}}>One eigenvector trick, four readings</div> : null}
      </div>
      <div style={{position: 'absolute', left: 0, width: 1920, top: 830, textAlign: 'center', opacity: S.lin('26.24s', 12)}}>
        <span style={{...txt(32, 600, C.amber)}}>four readings of one trick</span>
      </div>
      <Illus x={100} y={60} />
    </>
  );
};
