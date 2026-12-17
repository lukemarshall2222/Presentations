// Scenes for section 3: Recursion and data structures
import React from 'react';
import {C, FONT, rgba, useS, In, H, Svg, Ring} from '../kit';
import {Illus} from '../fx';
import {Code, geo, Mark, Lab, Cap, Y22, FTITLE, txt, clamp01, lerp, mix, bump, MONOF, paintFstar, paintRs, PathDraw, Check, Cross, Garment, Slip, LiftIcon, FWD, BACK, INK, RAILC} from '../motifs';

export const LIST_RS = [
  'enum List<T> { Cons(T, Box<List<T>>), Nil }',
  '',
  "fn list_nth_mut<'a, T>(l: &'a mut List<T>, i: u32) -> &'a mut T {",
  '    match l {',
  '        Nil => { panic!() }',
  '        Cons(x, tl) => { if i == 0 { x } else { list_nth_mut(tl, i - 1) } }',
  '    }',
  '}',
];

/** A hanger without a rail (local to the chain): hook at top (cx, y), shoulders, neck tag. */
const ChainHanger: React.FC<{cx: number; y: number; name?: string}> = ({cx, y, name}) => (
  <g>
    <path d={`M${cx},${y + 36} L${cx},${y + 12} Q${cx},${y - 6} ${cx - 14},${y - 4} Q${cx - 26},${y - 2} ${cx - 22},${y + 12}`} fill="none" stroke={RAILC} strokeWidth={5} strokeLinecap="round" />
    <path d={`M${cx - 88},${y + 70} L${cx},${y + 36} L${cx + 88},${y + 70} Z`} fill="none" stroke={RAILC} strokeWidth={5} strokeLinejoin="round" />
  </g>
);

// ---------------------------------------------------------------- S3-1 · A list, and a borrow into it
export const F11: React.FC = () => {
  const S = useS();
  const X = 100, Y = 230, s = 24;
  const HX = [380, 760, 1140], NIL = 1480, CY = 650;
  const vals = ['19.20s', '19.72s', '20.16s'];
  // the cursor: hanger to hanger (10.08–14.4 s), past the free hook to panic (15.36 s), back to the start
  const tA = S.at('10.08s'), tP = S.at('15.36s');
  let cx = HX[0], cOn = 0;
  if (S.on('10.08s')) {
    cOn = S.lin('10.08s', 8);
    const u = clamp01((S.f - tA) / (tP - tA - 20)) * 2;
    cx = lerp(HX[0], HX[2], clamp01(u / 2));
    if (S.on('15.36s')) cx = lerp(HX[2], NIL, S.ease('15.36s', 14));
    if (S.on('15.36s', 30)) cx = lerp(NIL, HX[0], S.ease('15.36s', 20, 30));
    if (S.on('s1')) cx = HX[0];
    if (S.on('21.68s')) cx = lerp(HX[0], HX[2], S.ease('21.68s', 18, -40));
  }
  const panic = S.on('15.36s', 10) && !S.on('s1') ? S.lin('15.36s', 8, 10) : 0;
  const boxLit = S.on('28.64s') ? S.lin('28.64s', 10) : 0;
  const boxGone = S.on('34.00s') ? S.lin('34.00s', 14) : 0;
  const four = S.on('24.48s') ? S.lin('24.48s', 10) : 0;
  return (
    <>
      <H at="0.2s" color={C.orange}>A list, and a borrow into it</H>
      <In at="0.32s" x={0} y={0} from="fade">
        <Code x={X} y={Y} w={1180} s={s} lang="rust" title="Rust" lines={LIST_RS} />
      </In>
      {S.on('3.52s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('3.52s', 12)}}>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
            <line x1={HX[0] - 120} y1={CY} x2={HX[0] + 60} y2={CY} stroke={RAILC} strokeWidth={7} strokeLinecap="round" />
            {HX.map((x, i) => <ChainHanger key={i} cx={x} y={CY} />)}
            {/* the links: each right shoulder hooks the next hanger; the last hangs free */}
            {HX.map((x, i) => {
              const nx = i < 2 ? HX[i + 1] - 22 : NIL;
              const d = i < 2 ? `M${x + 88},${CY + 70} C${x + 170},${CY + 70} ${nx - 80},${CY - 30} ${nx + 2},${CY + 4}` : `M${x + 88},${CY + 70} C${x + 170},${CY + 70} ${NIL - 60},${CY + 10} ${NIL},${CY + 40} Q${NIL + 10},${CY + 70} ${NIL - 14},${CY + 66}`;
              return <path key={i} d={d} fill="none" stroke={mix(C.orange, RAILC, boxGone)} strokeWidth={5} strokeLinecap="round" strokeDasharray={i === 2 && !S.on('6.64s') ? undefined : undefined} />;
            })}
          </svg>
          {HX.map((x, i) => {
            const v = S.on(vals[i]) ? (i === 2 && four > 0.5 ? '4' : String(i + 1)) : '';
            return <div key={i} style={{position: 'absolute', left: x - 75, top: CY + 76}}><Garment v={v} c={i === 2 && four > 0 ? mix(C.amber, BACK, four) : C.amber} glow={i === 2 ? bump(four) : 0} /></div>;
          })}
          <Lab x={NIL - 40} y={CY + 84} s={30} c={C.dim} mono>Nil</Lab>
          {S.on('6.64s') ? HX.map((x, i) => (
            <div key={i} style={{position: 'absolute', left: (i < 2 ? (x + HX[i + 1]) / 2 : (x + NIL) / 2) - 34, top: CY - 34, ...txt(24, 800, mix(C.orange, '#ffd0b0', boxLit), true), background: '#1b1410', border: `2px solid ${rgba(C.orange, 0.7 + 0.3 * boxLit)}`, borderRadius: 8, padding: '0 8px', opacity: S.lin('6.64s', 10, i * 3) * (1 - boxGone)}}>Box</div>
          )) : null}
          <Illus x={X} y={980} />
        </div>
      ) : null}
      {/* the cursor */}
      {cOn > 0 ? <div style={{position: 'absolute', left: cx - 100, top: CY + 50, width: 200, height: 170, borderRadius: 999, border: `4px solid ${FWD}`, opacity: cOn * (S.on('21.68s') ? 1 : 0.9), boxShadow: `0 0 24px ${rgba(FWD, 0.4)}`}} /> : null}
      {panic > 0 ? <div style={{position: 'absolute', left: NIL + 110, top: CY + 110, opacity: panic, display: 'flex', alignItems: 'center', gap: 12}}>
        <div style={{position: 'relative', width: 40, height: 40}}><Cross x={0} y={0} s={40} /></div>
        <span style={{...txt(30, 800, C.red, true)}}>panic!()</span>
      </div> : null}
      {S.on('21.68s') ? <In at="21.68s" d={16} x={HX[2] + 70} y={CY + 70} from="pop"><span style={{...txt(30, 800, FWD, true), background: '#efe3c8', border: `2px solid ${FWD}`, borderRadius: 8, padding: '2px 12px'}}>x</span></In> : null}
      <In at="27.68s" x={HX[0] - 80} y={CY + 230} from="up">
        <div style={{...txt(40, 800, C.gold, true)}}>1 + 2 + 4 = 7</div>
      </In>
      {S.on('34.00s') ? (
        <In at="34.00s" x={1260} y={CY + 236} from="fade">
          <div style={{fontFamily: MONOF, fontSize: 30, whiteSpace: 'pre', display: 'flex', alignItems: 'center', gap: 18}}>
            <span>{paintRs('Box<List<T>>')}</span><span style={{color: C.dim, fontFamily: FONT}}>⇒</span><span>{paintFstar('list_t t')}</span>
          </div>
        </In>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-2 · list_nth_mut_back rebuilds the list
const BACKFN = [
  'let rec list_nth_mut_back (t : Type) (l : list_t t) (i : u32) (ret : t) : result (list_t t) =',
  '  match l with',
  '  | ListNil -> Fail',
  '  | ListCons x tl ->',
  '    match i with',
  '    | 0 -> Return (ListCons ret tl)',
  '    | _ -> i0 <-- u32_sub i 1;',
  '           l0 <-- list_nth_mut_back t tl i0 ret;',
  '           Return (ListCons x l0)',
];
const Cell: React.FC<{t: string; c?: string; o?: number; dx?: number}> = ({t, c = C.amber, o = 1, dx = 0}) => (
  <span style={{display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 58, height: 54, padding: '0 10px', boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${c}`, background: rgba(c, 0.14), ...txt(32, 800, c, true), opacity: o, transform: `translateX(${dx}px)`}}>{t}</span>
);
const Dot = () => <span style={{...txt(30, 800, C.dim), margin: '0 10px'}}>·</span>;
export const F12: React.FC = () => {
  const S = useS();
  const X = 100, Y = 228, s = 24;
  const g = geo(X, Y, s);
  const RY0 = 634, RH = 78;
  const rows = [{i: 2, cell: '1'}, {i: 1, cell: '2'}, {i: 0, cell: '3'}];
  const swap = S.on('7.44s') ? S.ease('7.44s', 16) : 0;
  const up1 = S.on('17.92s') ? S.ease('17.92s', 18) : 0;
  const up2 = S.on('22.72s') ? S.ease('22.72s', 18) : 0;
  const tailLit = S.on('11.12s') ? S.lin('11.12s', 10) : 0;
  const rowX = (k: number) => 260 + k * 90;
  const lit = (k: string) => S.on(k) ? S.lin(k, 8) : 0;
  const chain0 = <span style={{display: 'inline-flex', alignItems: 'center'}}><Cell t="ret" c={BACK} /><Dot /><span style={{...txt(30, 700, mix(C.slate, C.text, tailLit), true)}}>ListNil</span></span>;
  return (
    <>
      <H at="0.2s" color={BACK}>list_nth_mut_back rebuilds the list</H>
      <In at="0.56s" x={0} y={0} from="fade">
        <Code x={X} y={Y} w={1460} s={s} lang="fstar" title={FTITLE} chip={<Y22 />} lines={BACKFN} />
      </In>
      {S.on('7.44s') ? <Mark g={g} line={6} a={4} b={BACKFN[5].length} c={C.gold} kind="hl" o={lit('7.44s') * (1 - 0.6 * lit('s2'))} /> : null}
      {S.on('11.92s') ? [7, 8, 9].map(l => <Mark key={l} g={g} line={l} a={4} b={BACKFN[l - 1].length} c={BACK} kind="hl" o={lit('11.92s')} />) : null}
      {/* the three levels */}
      {rows.map((r, k) => {
        const y = RY0 + k * RH;
        if (!S.on('3.92s', k * 4)) return null;
        const o = S.lin('3.92s', 10, k * 4);
        return (
          <div key={k} style={{position: 'absolute', left: rowX(k), top: y, opacity: o, display: 'flex', alignItems: 'center', gap: 22, height: 64}}>
            <span style={{...txt(30, 800, C.slate, true), width: 110}}>i = {r.i}</span>
            {k === 2 ? (
              <span style={{display: 'inline-flex', alignItems: 'center', position: 'relative'}}>
                {swap < 1 ? <span style={{position: 'absolute', left: 0}}><Cell t="3" o={1 - swap} dx={-swap * 60} /></span> : null}
                <span style={{opacity: swap, transform: `translateX(${(1 - swap) * 60}px)`}}>{up1 > 0 ? <span style={{opacity: 1 - up1}}>{chain0}</span> : chain0}</span>
              </span>
            ) : k === 1 ? (
              up1 > 0 ? <span style={{display: 'inline-flex', alignItems: 'center', opacity: up2 > 0 ? 1 - up2 * 0.6 : 1, transform: `translateY(${(1 - up1) * RH}px)`}}><Cell t="2" /><Dot />{chain0}</span> : <Cell t="2" />
            ) : (
              up2 > 0 ? <span style={{display: 'inline-flex', alignItems: 'center', transform: `translateY(${(1 - up2) * RH}px)`}}><Cell t="1" /><Dot /><Cell t="2" /><Dot />{chain0}</span> : <Cell t="1" />
            )}
          </div>
        );
      })}
      {S.on('22.72s') ? <In at="22.72s" d={14} x={1080} y={RY0 + 4} from="left"><span style={{...txt(34, 800, C.gold, true)}}>= [1; 2; ret]</span></In> : null}
      <Lab x={1080} y={RY0 + RH + 12} s={24} c={C.dim} o={lit('3.92s') * (1 - lit('22.72s'))}>one row per level of the recursion</Lab>
      {/* s3: used like a lens */}
      {S.on('25.12s') ? (
        <div style={{position: 'absolute', left: 260, top: 884, opacity: S.lin('25.12s', 12), display: 'flex', alignItems: 'center', gap: 22}}>
          <div style={{position: 'relative', width: 120, height: 100}}><LiftIcon x={0} y={0} s={1} /></div>
          {([['26.08s', 'list_nth_mut_fwd', FWD], ['28.24s', '+ 1', C.gold], ['29.20s', 'list_nth_mut_back', BACK]] as [string, string, string][]).map(([k, t, c], i) => (
            <React.Fragment key={i}>
              {i ? <span style={{...txt(32, 800, C.dim)}}>→</span> : null}
              <span style={{...txt(30, 800, mix(C.dim, c, lit(k)), true), padding: '6px 16px', borderRadius: 10, border: `2px solid ${rgba(c, 0.3 + 0.6 * lit(k))}`, background: rgba(c, 0.14 * lit(k))}}>{t}</span>
            </React.Fragment>
          ))}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-3 · Pause: list_nth_mut_back [1; 2; 3] 2 4
export const F13: React.FC = () => {
  const S = useS();
  const Q = 'list_nth_mut_back [1; 2; 3] 2 4';
  const qs = 54, qcw = qs * 0.6;
  const qx = 960 - ((Q.length + 4) * qcw) / 2, qy = 300;
  const lit = (k: string, a: number, c: string) => S.on(k) ? <div style={{position: 'absolute', left: qx + a * qcw - 6, top: qy + 2, width: qcw + 12, height: qs * 1.3, borderRadius: 10, background: rgba(c, 0.22), border: `2px solid ${c}`, opacity: S.lin(k, 8)}} /> : null;
  const items = [['1', '17.48s'], ['2', '17.48s'], ['3', '21.72s']];
  return (
    <>
      <H at="0.2s" color={BACK}>Your turn</H>
      <Ring x={1760} y={190} />
      <In at="1.44s" x={0} y={900} w={1920} from="fade">
        <div style={{textAlign: 'center', fontFamily: MONOF, fontSize: 30, whiteSpace: 'pre', opacity: 0.6}}>{paintFstar('ListCons 1 (ListCons 2 (ListCons 3 ListNil))')}</div>
        <div style={{textAlign: 'center', ...txt(24, 700, C.dim), marginTop: 6}}>the test's list</div>
      </In>
      <In at="4.08s" x={0} y={0} from="fade">
        {lit('7.96s', 28, C.amber)}
        {lit('9.12s', 30, BACK)}
        <div style={{position: 'absolute', left: qx, top: qy, fontFamily: MONOF, fontSize: qs, whiteSpace: 'pre', lineHeight: 1.3}}>{paintFstar(Q)}<span style={{color: C.dim}}> = ?</span></div>
      </In>
      <In at="14.60s" x={420} y={500} from="up">
        <div style={{fontFamily: MONOF, fontSize: 64, fontWeight: 700, color: C.gold, whiteSpace: 'pre'}}>[1; 2; 4]</div>
      </In>
      {S.on('17.48s') ? (
        <Slip x={900} y={450} w={340} title="levels" dx={(1 - S.ease('17.48s', 16)) * 120} o={S.lin('17.48s', 10)}>
          {items.map(([v, k], i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, height: 60, borderBottom: `1px dashed ${rgba(INK, 0.25)}`}}>
              <span style={{...txt(24, 700, '#7a6b4e'), width: 60}}>i = {2 - i}</span>
              {i < 2 ? <>
                <span style={{...txt(40, 800, INK, true), opacity: S.lin(k, 10, i * 6)}}>{v}</span>
                <span style={{...txt(24, 700, '#7a6b4e'), opacity: S.lin(k, 10, i * 6 + 4)}}>kept</span>
              </> : S.on(k) ? <>
                <span style={{position: 'relative', ...txt(40, 800, rgba(INK, 0.5), true)}}>3<span style={{position: 'absolute', left: -4, right: -4, top: '50%', height: 4, background: C.red}} /></span>
                <span style={{...txt(40, 800, BACK, true), opacity: S.lin(k, 10, 6)}}>4</span>
              </> : null}
            </div>
          ))}
          <div style={{height: 4, background: INK, marginTop: 12, width: `${S.ease('24.12s', 14) * 100}%`, opacity: S.on('24.12s') ? 1 : 0}} />
          <div style={{display: 'flex', alignItems: 'center', gap: 18, height: 60, opacity: S.on('26.12s') ? S.lin('26.12s', 10) : 0}}>
            <span style={{...txt(24, 700, '#7a6b4e'), width: 60}}>total</span>
            <span style={{...txt(44, 800, INK, true)}}>7</span>
          </div>
        </Slip>
      ) : null}
      {S.on('26.12s') ? (
        <div style={{position: 'absolute', left: 1300, top: 700, opacity: S.lin('26.12s', 10), display: 'flex', alignItems: 'center', gap: 14}}>
          <span style={{fontFamily: MONOF, fontSize: 32, whiteSpace: 'pre'}}>{paintFstar('massert (i0 = 7)')}</span>
          <div style={{position: 'relative', width: 36, height: 36}}><Check x={0} y={0} s={36} p={S.lin('26.12s', 10, 6)} /></div>
        </div>
      ) : null}
    </>
  );
};
