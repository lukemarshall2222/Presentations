// Scenes for section 12: Outro
import React from 'react';
import {C, M, H, rgba, useS} from '../kit';
import {Ex, Machine, machGeo, Drop, Tower, BedPlan, Pill, Layer, lerp, clamp01, txt} from '../motifs';

// ---------------------------------------------------------------- F35 Types from types
const PILLS = [
  {n: 'sort', c: M.kd, dial: false}, {n: 'var', c: M.tm, dial: true}, {n: 'weak', c: M.ctx, dial: true}, {n: 'form', c: M.ty, dial: true},
  {n: 'appl', c: M.app, dial: false}, {n: 'abst', c: M.lam, dial: true}, {n: 'conv', c: M.tl, dial: true},
];
const PX0 = 760, PSTEP = 138, PMID = 500, PUP = 430, PDN = 572, PS = 26;
export const F35: React.FC = () => {
  const S = useS();
  const away = 1 - S.lin('last', 16);
  // the machine
  const MX = 140, MY = 250, MW = 280, MH = 110;
  const g = machGeo(MX, MY, MW, MH);
  const mach = S.ease('1.6s', 12);
  const roll = S.on('3.44s') ? S.ease('3.44s', 22) : 0;
  // the tower
  const fl = (k: string, d: number) => S.ease(k, 16, d);
  const p = [fl('4.96s', 0), fl('4.96s', 6), fl('4.96s', 12), fl('6.88s', 0)];
  // the rule pills
  const pills = S.lin('11.2s', 12);
  const split = S.on('13.6s') ? S.ease('13.6s', 22) : 0;
  const eqG = S.on('20.92s') ? S.ease('20.92s', 12) : 0;
  // the bed plan and the seed
  const plan = S.on('last') ? S.ease('last', 18) : 0;
  const lt = (k: string) => (S.on(k) ? S.ease(k, 12) : 0);
  const seed = S.on('27.28s') ? S.ease('27.28s', 24) : 0;
  const seedGlow = S.on('29.68s') ? S.ease('29.68s', 20) * 0.7 : 0;
  const title = S.on('31.68s') ? S.ease('31.68s', 22) : 0;
  const shrink = S.on('title') ? S.ease('title', 22) : 0;
  const BP = {x: 460, y: 240, w: 1000, h: 680};
  return (
    <>
      <H color={M.tl}>The whole picture</H>
      {away > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: away}}>
          <Machine x={MX} y={MY} w={MW} h={MH} label="List" ls={28} hop="∗" out="∗" kls={30} o={mach} />
          {S.on('1.6s') && !S.on('1.6s', 16) ? <Drop t="nat" x0={g.hx - 130} y0={g.hy - 40} x1={g.hx} y1={g.hy + 30} p={S.ease('1.6s', 16)} s={28} sink /> : null}
          {roll > 0 ? <Drop t="List nat" x0={g.cx - 10} y0={g.cy - 10} x1={g.cx + 120} y1={g.cy + 30} p={roll} s={28} /> : null}
          <Tower x={150} y={900} w={150} fh={80} p={p} s={24} roof={0} o={S.lin('4.96s', 8)} />
          {/* seven rule pills, split over two floors on 'two' */}
          {pills > 0 ? PILLS.map((r, i) => {
            const x = PX0 + i * PSTEP;
            const upY = r.dial || r.n === 'sort' ? lerp(PMID, PUP, split) : PMID;
            const isAppl = r.n === 'appl';
            return (
              <React.Fragment key={r.n}>
                <Pill x={x} y={isAppl ? lerp(PMID, PUP, split) : upY} t={`(${r.n})`} c={r.c} s={PS} mono o={pills}
                  style={isAppl ? {height: lerp(PS * 1.2, PDN - PUP + PS * 1.2, split), boxSizing: 'content-box', display: 'flex', alignItems: 'center', borderRadius: 24} : undefined} />
                {r.dial && split > 0 ? <Pill x={x} y={lerp(PMID, PDN, split)} t={`(${r.n})`} c={r.c} s={PS} mono o={pills * clamp01(split * 1.5)} /> : null}
              </React.Fragment>
            );
          }) : null}
          {split > 0 ? (
            <>
              <Layer o={split}><line x1={PX0 - 20} y1={(PUP + PDN) / 2 + 20} x2={PX0 + 7 * PSTEP} y2={(PUP + PDN) / 2 + 20} stroke={M.kd} strokeWidth={3} strokeDasharray="12 8" /></Layer>
              <div style={{position: 'absolute', left: PX0 + 7 * PSTEP + 12, top: PUP + 4, opacity: split, ...txt(24, 700, M.kd)}}>kinds</div>
              <div style={{position: 'absolute', left: PX0 + 7 * PSTEP + 12, top: PDN + 4, opacity: split, ...txt(24, 700, M.ty)}}>types</div>
            </>
          ) : null}
          {eqG > 0 ? (
            <Pill x={PX0 + 6 * PSTEP + 6} y={PDN + 70} t={<Ex t="=β" s={28} />} c={M.tl} s={26} o={eqG}
              style={{boxShadow: `0 0 ${26 * eqG}px ${rgba(M.tl, 0.6 * eqG)}`}} />
          ) : null}
          {eqG > 0 ? <Layer o={eqG}><line x1={PX0 + 6 * PSTEP + 50} y1={PDN + 46} x2={PX0 + 6 * PSTEP + 50} y2={PDN + 68} stroke={M.tl} strokeWidth={3} /></Layer> : null}
        </div>
      ) : null}
      {/* the bed plan: three plots, one seed */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: `${BP.x}px ${BP.y}px`,
        transform: `translate(${lerp(0, 100 - BP.x, shrink)}px, ${lerp(0, 290 - BP.y, shrink)}px) scale(${lerp(1, 0.8, shrink)})`}}>
        <BedPlan {...BP} o={plan} g={{tt: 1, tT: 1, TT: 1}} lit={{tt: lt('22.24s'), tT: lt('23.6s'), TT: lt('25.04s')}} cap={0} q={1 - seed} seed={seed} seedGlow={seedGlow} s={30} />
      </div>
      {title > 0 ? (
        <div style={{position: 'absolute', left: 990, top: 430 + (1 - title) * 16, width: 840, opacity: title}}>
          <div style={{...txt(84, 800, C.text), lineHeight: 1.05, whiteSpace: 'nowrap'}}>Types From Types</div>
          <div style={{width: 120, height: 6, borderRadius: 3, background: M.tl, margin: '22px 0 20px'}} />
          <div style={{...txt(34, 500, C.dim)}}>type constructors, kinds, and a type system that checks its own types</div>
        </div>
      ) : null}
    </>
  );
};
