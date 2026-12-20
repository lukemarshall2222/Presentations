// Close: the class (callback) lit, five couplings round it, the chart legend (callback), "Pure and bind."
import React from 'react';
import {C, H, Svg, useS, rgba, FONT} from '../kit';
import {LeanCard, leanGeom} from '../lean';
import {Illus, Lab} from '../motifs';
import {Coupling, couplingGeom, CouplingKind, CtorKind} from '../coupling';
import {Legend, legendHeight, lerp, smooth, cl01, eo, mono} from '../world';
import {MONAD} from '../code';

const wOf = (L: string[], s: number) => Math.round(Math.max(...L.map(l => l.length)) * s * 0.6 + 2 * s * 0.8 + 8);
const KC = {s: 30, y: 200};
const KL = MONAD.split('\n');
const KW = wOf(KL, KC.s);
const KX = (1920 - KW) / 2;
const KG = leanGeom(KX, KC.y, KC.s);
const KH = 2 + KC.s + KL.length * KG.lh + 2;
const CS = 0.36;
const CW = 930 * CS;
type Row = {k: string; tag: string; kind: CouplingKind; frame?: {k: CtorKind; v?: React.ReactNode}; strips?: [React.ReactNode[], React.ReactNode[]]; dial?: string};
const ROWS: Row[] = [
  {k: 'm1', tag: 'Option', kind: 'drop', frame: {k: 'none'}},
  {k: 'm2', tag: 'Except', kind: 'drop', frame: {k: 'error'}},
  {k: 'm3', tag: 'WithLog', kind: 'strips', strips: [['2'], ['4']]},
  {k: 'm4', tag: 'State', kind: 'dial', dial: '6'},
  {k: 'm5', tag: 'Id', kind: 'plain'},
];
const RX = (i: number) => 960 + (i - 2) * (CW + 18) - CW / 2;
const RYC = (i: number) => 392 + [0, 10, 14, 10, 0][i];
const LS = 0.72, LW = 1020, LH = legendHeight(LS, false, 4);
const LX = (1920 - LW) / 2, LY = 562;
export const S0701: React.FC = () => {
  const S = useS();
  const hl = [{at: 'pure', a: 2, b: 2, c: C.blue, until: 'bind'}, {at: 'bind', a: 3, b: 3, c: C.blue, until: 'contract'}, {at: 'contract', a: 2, b: 3, c: C.blue}];
  const pureO = S.on('pure') ? S.ease('pure', 14) : 0;
  const bindO = S.on('bind') ? S.ease('bind', 14) : 0;
  const conO = S.on('contract') ? S.ease('contract', 14) : 0;
  const fnO = S.on('fn') ? S.ease('fn', 14) : 0;
  const lg = S.on('m5', 14) ? S.sp('m5', 14, {damping: 17}) : 0;
  const endO = S.on('m5', 40) ? S.ease('m5', 20, 40) : 0;
  const cx = 960, cy = KC.y + KH;
  return (<>
    <H at="cls">Pure and bind</H>
    <LeanCard x={KX} y={KC.y} s={KC.s} w={KW} lines={KL} hl={hl} at="cls" />
    {/* what each does, beside its line */}
    <Lab x={KX + KW + 30} y={KG.line(2) + 4} s={28} c={C.text} o={pureO}><span style={{fontFamily: mono, color: C.blue}}>pure</span>: a value, no effects</Lab>
    <Lab x={KX + KW + 30} y={KG.line(3) + 4} s={28} c={C.text} o={bindO}><span style={{fontFamily: mono, color: C.blue}}>bind</span>: this, then that</Lab>
    {/* the contract, and the functions written with them */}
    {conO > 0 ? <div style={{position: 'absolute', left: 100, top: KG.line(2) - 2, opacity: conO, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, display: 'flex', alignItems: 'center', gap: 10}}>
      the contract:
      {[1, 2, 3].map(n => <span key={n} style={{display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 40, height: 40, borderRadius: 20, border: `2.5px solid ${C.teal}`, color: C.teal, fontFamily: mono, fontSize: 24, background: rgba(C.teal, 0.1)}}>{n}</span>)}
    </div> : null}
    {fnO > 0 ? <div style={{position: 'absolute', left: 100, top: KG.line(3) + 6, opacity: fnO, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim, whiteSpace: 'pre'}}>
      like <span style={{fontFamily: mono, color: C.text}}>mapM</span>, <span style={{fontFamily: mono, color: C.text}}>evaluateM</span>
    </div> : null}
    {/* five couplings round the class, each joined to it */}
    <Svg>
      {ROWS.map((r, i) => {
        const p = S.on(r.k) ? S.ease(r.k, 12) : 0;
        if (p <= 0) return null;
        const g = couplingGeom(RX(i), RYC(i), CS);
        const tx = g.jx, ty = RYC(i) - 6;
        return <path key={i} d={`M${cx},${cy} L${lerp(cx, tx, p)},${lerp(cy, ty, p)}`} stroke={C.line} strokeWidth={2.5} />;
      })}
    </Svg>
    {ROWS.map((r, i) => {
      const on = S.on(r.k) ? S.ease(r.k, 12) : 0;
      if (on <= 0) return null;
      // WithLog stops before its strips meet under the junction: at this size they would cover its tag
      const p = (S.on(r.k, 6) ? S.lin(r.k, 30, 6) : 0) * (r.kind === 'strips' ? 0.5 : 1);
      return <Coupling key={r.k} x={RX(i)} y={RYC(i)} s={CS} label="bind" tag={r.tag} kind={r.kind} p={p} frame={r.frame} rest={false}
        value={r.kind === 'drop' ? undefined : '5'} dial={r.dial} strips={r.strips} o={on} />;
    })}
    {/* the legend: one key, read the same on every chart */}
    {lg > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, lg * 1.4), transform: `translateY(${(1 - lg) * 60}px)`}}>
      <Legend x={LX} y={LY} w={LW} header="Pure and Bind" s={LS} rows={8} />
      <Illus x={LX + LW + 16} y={LY + LH - 34} t="illustration" />
    </div> : null}
    {endO > 0 ? <div style={{position: 'absolute', left: 0, width: 1920, top: LY + LH + 22, textAlign: 'center', opacity: endO, transform: `translateY(${(1 - endO) * 16}px)`,
      fontFamily: FONT, fontSize: 52, fontWeight: 800, fontStyle: 'italic', color: C.text}}>Pure and bind.</div> : null}
  </>);
};
