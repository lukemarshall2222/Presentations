// Appending: a second head steps down into the first tail.
import React from 'react';
import {C, FONT, H, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, Info} from '../lean';
import {Illus, Lab} from '../motifs';
import {lerp, cl01, smooth, mix, mono} from '../world';
import {APPEND_INST, HAPPEND_INST, APPEND_OUT_TRIM, HAPPEND_OUT} from '../code';

// ------------------------------------------------------------------ S0301 Plus plus
const NAMES = ['Banded', 'Long-legged', 'Wolf', 'Hobo', 'Cat-faced'];
const CW = 158, GAP = 12, X0 = 90;
const cx = (i: number) => X0 + i * (CW + GAP);
/** A spider cell: a head is raised and lilac-edged; a tail cell is plain; a lone list cell is grey-edged. */
const Cell: React.FC<{x: number; y: number; t: string; head?: boolean; plain?: boolean; lit?: number; o?: number}> = ({x, y, t, head, plain, lit = 0, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: CW, height: 60, borderRadius: 12, opacity: o, display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: head ? mix(C.panel2, C.violet, 0.22) : plain ? C.panel : mix(C.panel2, C.gold, 0.1 + 0.15 * lit),
    border: `2.5px solid ${head ? C.violet : plain ? C.slate : mix(C.gold, '#ffffff', 0.3 * lit)}`, boxShadow: `0 ${head ? 14 : 8}px 22px rgba(0,0,0,0.45)`,
    fontFamily: FONT, fontSize: 23, fontWeight: 700, color: head ? C.text : plain ? C.text : C.gold, whiteSpace: 'nowrap'}}>{t}</div>
);
export const S0301: React.FC = () => {
  const S = useS();
  const show = S.sp('head', -40);
  const YA = 572, YB = 700, RAISE = -26;
  const keep = S.ease('head', 12), tailLit = S.ease('tail', 12);
  // the second copy: its head steps down out of its raised place and joins the end of the first tail; its tail follows
  const h2 = S.on('second') ? smooth(S.lin('second', 26)) : 0;
  const t2 = S.on('second') ? smooth(S.lin('second', 26, 22)) : 0;
  const ten = S.ease('ten', 14);
  const third = S.on('plain') ? S.sp('plain') : 0;
  const lone = S.on('plain') ? smooth(S.lin('plain', 26, 16)) : 0;
  const cardsO = 1;
  return (<>
    <H at="pp" color={C.gold}>Plus plus</H>
    <LeanCard x={880} y={230} w={950} s={22} lines={APPEND_INST.split('\n')} at="same" />
    <LeanCard x={880} y={362} w={950} s={22} lines={HAPPEND_INST.split('\n')} at="plain" d={-10} />
    {/* what ++ stands for */}
    <div style={{position: 'absolute', left: 90, top: 240, width: 760, opacity: S.ease('pp', 14)}}>
      <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, lineHeight: 1.4, color: C.text}}><span style={{fontFamily: mono, color: C.blue}}>++</span> is shorthand for <span style={{fontFamily: mono, color: C.teal}}>HAppend</span>: three types,<br />like <span style={{fontFamily: mono, color: C.teal}}>HAdd</span> for <span style={{fontFamily: mono, color: C.blue}}>+</span></div>
      <div style={{marginTop: 14, fontFamily: FONT, fontSize: 30, fontWeight: 600, lineHeight: 1.4, color: C.text, opacity: S.ease('same', 14)}}>one type on both sides: <span style={{fontFamily: mono, color: C.teal}}>Append</span></div>
    </div>
    {/* two copies of the spiders */}
    {S.on('head', -40) ? <div style={{opacity: Math.min(1, show * 1.5)}}>
      <Lab x={X0} y={YA - 70} s={24} c={C.dim}>idahoSpiders, appended to itself</Lab>
      {NAMES.map((n, i) => <Cell key={'a' + i} x={cx(i)} y={YA + (i === 0 ? RAISE : 0)} t={n} head={i === 0} lit={i === 0 ? 0 : tailLit} />)}
      {keep > 0 ? <Lab x={cx(0) + 10} y={YA + RAISE + 70} s={22} c={C.violet} o={keep * (1 - S.ease('ten', 10))}>head kept</Lab> : null}
      {NAMES.map((n, i) => {
        // second copy: head goes first (to slot 5), its tail after (slots 6..9)
        const p = i === 0 ? h2 : t2;
        const x = lerp(cx(i), cx(5 + i), p), y = lerp(YB + (i === 0 ? RAISE : 0), YA, p) + (i === 0 ? -Math.sin(Math.PI * p) * 30 : 0);
        return <Cell key={'b' + i} x={x} y={y} t={n} head={i === 0 && p < 0.5} lit={p > 0.5 ? 1 : 0} />;
      })}
      {ten > 0 ? <div style={{position: 'absolute', left: cx(1), top: YA + 74, width: 9 * CW + 8 * GAP, opacity: ten * (1 - S.ease('plain', 10))}}>
        <div style={{height: 10, borderLeft: `3px solid ${C.gold}`, borderRight: `3px solid ${C.gold}`, borderBottom: `3px solid ${C.gold}`, borderRadius: '0 0 6px 6px'}} />
        <div style={{textAlign: 'center', marginTop: 6, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.gold}}>one head, nine tail cells: ten spiders</div>
      </div> : null}
    </div> : null}
    {/* a third copy, and an ordinary list with no head of its own */}
    {third > 0 ? <div style={{opacity: Math.min(1, third * 1.5)}}>
      {NAMES.map((n, i) => <Cell key={'c' + i} x={cx(i)} y={YB + (i === 0 ? RAISE : 0) + (1 - third) * 30} t={n} head={i === 0} />)}
      <Cell x={lerp(cx(7), cx(5), lone)} y={YB - Math.sin(Math.PI * lone) * 40} t="Trapdoor" plain />
      <Lab x={cx(6) + 20} y={YB + 14} s={24} c={C.slate} o={S.ease('plain', 10, 30)}>an ordinary list, with no head</Lab>
    </div> : null}
    {/* the results */}
    <Info x={90} y={808} w={1740} s={22} title="Lean says" at="ten" lines={[...APPEND_OUT_TRIM.split('\n').map(t => ({t})), ...HAPPEND_OUT.split('\n').map(t => ({t, at: 'plain'}))]} />
    {S.on('ten') ? <Illus x={1630} y={770} t="output trimmed" o={S.ease('ten', 12)} /> : null}
  </>);
};
