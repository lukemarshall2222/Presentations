// Scenes for section 1: What to carry in
import React from 'react';
import {C, M, H, Svg, Arrow, rgba, useS} from '../kit';
import {Contract, Mark} from '../verus';
import {Illus} from '../fx';
import {Slot, Wall, Pill, tx, mn, lerp} from '../motifs';

/** Packs a centred picture (bounding centre cx, cy) into a compartment (tx, ty) as p goes 0..1. */
const Pack: React.FC<{p: number; cx: number; cy: number; tx: number; ty: number; sc?: number; children?: React.ReactNode}> = ({p, cx, cy, tx: X, ty: Y, sc = 0.3, children}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: `${cx}px ${cy}px`, transform: `translate(${(X - cx) * p}px, ${(Y - cy) * p}px) scale(${lerp(1, sc, p)})`, opacity: 1 - Math.max(0, Math.min(1, (p - 0.55) / 0.45))}}>{p < 1 ? children : null}</div>
);

const CASE = {x: 250, y: 790, w: 1420, h: 210};
const comp = (i: number) => ({x: CASE.x + 20 + i * 345, y: CASE.y + 20, w: 325, h: CASE.h - 40, cx: CASE.x + 20 + i * 345 + 162, cy: CASE.y + CASE.h / 2});

// ---------------------------------------------------------------- F03 What to carry in
/** S1-1: a carry-on case with four compartments; each idea is shown large, then packed. */
export const F03: React.FC = () => {
  const S = useS();
  const p1 = S.ease('13.0s', 22), p2 = S.ease('s3', 22), p3 = S.ease('s4', 22), p4 = S.ease('38.2s', 12);
  const lid = S.ease('38.6s', 14);
  const ghost = S.lin('22.1s', 10), gone = S.lin('23.4s', 14);
  const pass = S.ease('37.2s', 24);
  return (
    <>
      <H color={C.teal}>What to carry in</H>
      {/* the case */}
      <div style={{position: 'absolute', left: CASE.x, top: CASE.y, width: CASE.w, height: CASE.h, borderRadius: 26, background: '#2a2430', border: `4px solid #6b5a74`, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}} />
      <div style={{position: 'absolute', left: CASE.x + 560, top: CASE.y - 34, width: 300, height: 40, borderRadius: '18px 18px 0 0', border: '6px solid #6b5a74', borderBottom: 'none'}} />
      {[0, 1, 2, 3].map(i => {
        const c = comp(i);
        return <div key={i} style={{position: 'absolute', left: c.x, top: c.y, width: c.w, height: c.h, borderRadius: 14, border: `2px dashed ${rgba('#c7b3d6', 0.35)}`, background: 'rgba(0,0,0,0.25)'}} />;
      })}
      <Illus x={CASE.x + CASE.w - 190} y={CASE.y - 44} />
      {/* once packed, each compartment shows its name */}
      {[p1, p2, p3, p4].map((p, i) => p > 0.55 ? (
        <div key={i} style={{position: 'absolute', left: comp(i).x, top: comp(i).y, width: comp(i).w, height: comp(i).h, display: 'flex', alignItems: 'center', justifyContent: 'center', ...tx(30, 800, C.teal), opacity: Math.min(1, (p - 0.55) / 0.45)}}>{['contracts', 'modes', 'views', 'loops'][i]}</div>
      ) : null)}
      {/* 1 contracts */}
      {S.on('s1') ? (
        <Pack p={p1} cx={1000} cy={460} tx={comp(0).cx} ty={comp(0).cy} sc={0.28}>
          <div style={{position: 'absolute', left: 1250, top: 300, width: 470, height: 300, borderRadius: 18, background: C.panel, border: `2px solid ${C.line}`, opacity: 1 - 0.85 * S.lin('11.3s', 14), boxSizing: 'border-box', padding: '0 0 0 150px'}}>
            <div style={{...tx(24, 700, C.dim), marginTop: 20}}>body</div>
            <div style={{...mn(30, C.text, 500), marginTop: 30}}>{'{\n    *x += 1;\n}'}</div>
          </div>
          <Contract at="s1" x={420} y={290} w={880} s={30} sig="fn add_1(x: &mut u8)" topLabel="what callers promise" botLabel="what it promises back"
            req={[{t: 'requires *x < 255', at: '3.4s'}]} ens={[{t: 'ensures *final(x) == *old(x) + 1', at: '6.2s'}]} litTop="3.4s" litBot="6.2s" />
          {p1 < 0.05 ? <div style={{position: 'absolute', left: 1300, top: 620, ...tx(26, 700, C.dim), opacity: S.lin('11.3s', 10)}}>callers never see this</div> : null}
          <div style={{position: 'absolute', left: 420, top: 240, ...tx(30, 800, C.teal)}}>contracts</div>
        </Pack>
      ) : null}
      {/* 2 modes */}
      {S.on('s2') ? (
        <Pack p={p2} cx={960} cy={430} tx={comp(1).cx} ty={comp(1).cy} sc={0.3}>
          <div style={{position: 'absolute', left: 300, top: 290, ...tx(30, 800, C.teal), opacity: S.lin('s2', 10)}}>three modes</div>
          {[['14.5s', 'spec', M.sp, 'says what\'s true', true], ['16.6s', 'proof', M.pf, 'says why', true], ['18.6s', 'exec', M.ex, 'does the work', false]].map(([k, t, c, d, g], i) => {
            const o = S.lin(k as string, 10) * (g ? (1 - 0.5 * ghost) * (1 - gone) : 1);
            return (
              <div key={t as string} style={{position: 'absolute', left: 300 + i * 450, top: 360, width: 420, textAlign: 'center', opacity: o, transform: `scale(${0.8 + 0.2 * S.sp(k as string)})`}}>
                <Pill c={c as string} s={52} mono solid={!g || ghost < 0.5}>{t as string}</Pill>
                <div style={{...tx(30, 600, C.text), marginTop: 22}}>{d as string}</div>
              </div>
            );
          })}
          <div style={{position: 'absolute', left: 300, top: 560, width: 1320, textAlign: 'center', ...tx(30, 700, C.teal), opacity: S.lin('22.1s', 10)}}>spec and proof are ghost: checked, then erased</div>
        </Pack>
      ) : null}
      {/* 3 views */}
      {S.on('s3') ? (
        <Pack p={p3} cx={960} cy={460} tx={comp(2).cx} ty={comp(2).cy} sc={0.32}>
          <div style={{position: 'absolute', left: 600, top: 290, ...tx(30, 800, C.teal), opacity: S.lin('s3', 10)}}>views</div>
          <div style={{position: 'absolute', left: 600, top: 365, ...mn(32, C.blue, 700), opacity: S.lin('s3', 10)}}>v: Vec&lt;u64&gt;</div>
          {[10, 20, 30].map((v, i) => <Slot key={i} x={880 + i * 130} y={350} w={115} h={80} o={S.lin('s3', 10, i * 3)}>{v}</Slot>)}
          {S.on('29.6s') ? (
            <div style={{position: 'absolute', left: 0, top: lerp(-60, 0, S.ease('29.6s', 16)), opacity: S.lin('29.6s', 12)}}>
              {[10, 20, 30].map((v, i) => <Slot key={i} x={880 + i * 130} y={460} w={115} h={80} c={C.violet}>{v}</Slot>)}
              <div style={{position: 'absolute', left: 520, top: 480, ...mn(32, C.violet, 700)}}>v@ : Seq&lt;u64&gt;</div>
            </div>
          ) : null}
        </Pack>
      ) : null}
      {/* 4 loops */}
      {S.on('s4') ? (
        <Pack p={p4} cx={960} cy={480} tx={comp(3).cx} ty={comp(3).cy} sc={0.3}>
          <Wall x={720} y={330} w={480} h={300} at="s4" />
          <div style={{position: 'absolute', left: 720, top: 455, width: 480, textAlign: 'center', ...tx(32, 700, C.dim), opacity: S.lin('s4', 12, 10)}}>loop body</div>
          {S.on('37.2s') ? <div style={{position: 'absolute', left: lerp(380, 800, pass), top: 380}}><Pill c={C.teal} s={30} mono solid>invariant</Pill></div> : null}
          <Svg><Arrow x1={1640} y1={560} x2={1215} y2={560} at="37.2s" color={C.slate} w={5} dur={18} /></Svg>
          {S.on('37.2s') ? <div style={{position: 'absolute', left: 1330, top: 590, ...tx(26, 700, C.slate)}}>anything else</div> : null}
          <Mark x={1230} y={470} kind="bad" s={50} at="37.2s" d={16} />
        </Pack>
      ) : null}
      {/* the lid closes */}
      {lid > 0 ? (
        <div style={{position: 'absolute', left: CASE.x, top: CASE.y, width: CASE.w, height: CASE.h * lid, borderRadius: 26, background: '#3a3142', border: `4px solid #6b5a74`, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', ...tx(34, 800, '#d9c8e4'), boxSizing: 'border-box'}}>
          <span style={{opacity: lid}}>contracts · modes · views · loops</span>
        </div>
      ) : null}
    </>
  );
};
