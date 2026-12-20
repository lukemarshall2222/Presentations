// Cold open: four couplings, four signatures laid over one another; the title printed on a chart legend.
import React from 'react';
import {C, H, useS, rgba} from '../kit';
import {paintLean, fixW} from '../lean';
import {Illus} from '../motifs';
import {Coupling, couplingGeom, CouplingKind} from '../coupling';
import {Legend, legendHeight, lerp, smooth, cl01, eo, mono} from '../world';

// ------------------------------------------------------------------ S0001 Four copies of one idea
type Row = {k: string; T: string; arg: string; kind: CouplingKind; tag: string};
const ROWS: Row[] = [
  {k: 'opt', T: 'Option', arg: 'Option α', kind: 'drop', tag: 'Option'},
  {k: 'exc', T: 'Except ε', arg: 'Except ε α', kind: 'drop', tag: 'Except ε'},
  {k: 'log', T: 'WithLog logged', arg: 'WithLog logged α', kind: 'strips', tag: 'WithLog logged'},
  {k: 'st', T: 'State σ', arg: 'State σ α', kind: 'dial', tag: 'State σ'},
];
const CS = 0.55, CX = 100, RY = (i: number) => 232 + i * 200;
const SX = 700, FS = 30, CWD = FS * 0.6;
const GAPW = 2.2 * CWD; // the blank's width

/** One andThen signature, T α → (α → T β) → T β, its three T's collapsing to grey blanks as gap goes 0 → 1. */
const Sig: React.FC<{T: string; gap: number; o?: number}> = ({T, gap, o = 1}) => {
  const tw = T.length * CWD;
  const w = lerp(tw, GAPW, smooth(gap));
  const Tn = (k: number) => (
    <span key={'t' + k} style={{display: 'inline-block', width: w, height: FS * 1.25, verticalAlign: 'bottom', position: 'relative', overflow: 'hidden'}}>
      <span style={{position: 'absolute', left: 0, top: 0, opacity: 1 - smooth(gap * 1.6), whiteSpace: 'pre'}}>{paintLean(T, 't' + k)}</span>
      <span style={{position: 'absolute', left: 3, right: 3, top: FS * 0.12, bottom: FS * 0.08, borderRadius: 6, background: rgba(C.slate, 0.28 * smooth(gap)), border: `2px solid ${rgba(C.slate, 0.8 * smooth(gap))}`}} />
    </span>
  );
  const P = (t: string, k: string) => <span key={k} style={{whiteSpace: 'pre'}}>{paintLean(t, k)}</span>;
  return (
    <div style={{fontFamily: mono, fontSize: FS, lineHeight: 1.25, whiteSpace: 'pre', color: C.text, opacity: o, display: 'flex', alignItems: 'flex-end'}}>
      {Tn(0)}{P(' α → (α → ', 'a')}{Tn(1)}{P(' β) → ', 'b')}{Tn(2)}{P(' β', 'c')}
    </div>
  );
};

export const S0001: React.FC = () => {
  const S = useS();
  const faint = S.on('code') ? S.ease('code', 18) : 0;
  const lab = S.on('sig') ? S.ease('sig', 14) : 0;
  const okP = S.on('ok') ? S.ease('ok', 14) : 0;
  const ov = S.on('four', 16) ? S.ease('four', 32, 16) : 0;
  const gap = S.on('four') ? S.lin('four', 18) : 0;
  const midY = RY(1) + 40;
  return (<>
    <H at="start">Plain code, four times</H>
    {ROWS.map((r, i) => {
      const on = S.on(r.k) ? S.ease(r.k, 16) : 0;
      const g = couplingGeom(CX, RY(i), CS);
      // each junction's own move, in turn, from "bookkeeping"
      const p = S.on('book', i * 22) ? S.lin('book', 38, i * 22) : 0;
      const frame = i === 0 ? {k: 'none'} : i === 1 ? {k: 'error', v: '"…"'} : undefined;
      const argP = S.on('wrap') ? S.ease('wrap', 14, i * 4) : 0;
      // the signature: first the bare type (dim), then on its name the whole andThen type; then it slides to the middle
      const sy = lerp(RY(i) + 40, midY, smooth(ov));
      return (
        <React.Fragment key={r.k}>
          <Coupling x={CX} y={RY(i)} s={CS} label="andThen" labelO={lab} tag={r.tag} tagO={on} kind={r.kind} p={p}
            frame={frame} rest={false} value={i >= 2 ? '5' : undefined} dial={i === 3 ? '6' : undefined}
            strips={i === 2 ? [['2'], ['4']] : undefined} payloadO={p > 0 ? 1 : 0} o={Math.max(0.25 * faint, on)} />
          {okP > 0 ? <div style={{position: 'absolute', left: g.left.x + g.left.w / 2, top: g.left.y + g.left.h * 0.34, transform: `translate(-50%, -50%) scale(${0.7 + 0.3 * eo(okP)})`, opacity: okP,
            fontFamily: mono, fontWeight: 700, fontSize: 26, color: C.blue, background: rgba(C.blue, 0.12), border: `2px solid ${rgba(C.blue, 0.7)}`, borderRadius: 8, padding: '0 10px'}}>ok</div> : null}
          {argP > 0 ? (
            <div style={{position: 'absolute', left: SX, top: sy, opacity: (ov > 0 && i !== 1 ? 1 - 0.8 * smooth(ov) - 0.2 * smooth(cl01((ov - 0.85) / 0.15)) : 1)}}>
              {on <= 0 || on < 1 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: argP * (1 - on) * 0.6, fontFamily: mono, fontSize: FS, lineHeight: 1.25, whiteSpace: 'pre'}}>{paintLean(r.arg, 'arg' + i)}</div> : null}
              {on > 0 ? <div style={{opacity: on, transform: `translateX(${(1 - on) * 30}px) scale(${1 + 0.4 * smooth(ov)})`, transformOrigin: '0 50%'}}><Sig T={r.T} gap={gap} /></div> : null}
            </div>
          ) : null}
        </React.Fragment>
      );
    })}
    {ov > 0 ? <Illus x={SX} y={midY + 74} t="illustration" o={smooth(cl01((ov - 0.6) / 0.4))} /> : null}
    {void fixW}
  </>);
};

// ------------------------------------------------------------------ S0002 Title
const SUB = 'one class for every monad, and the laws it keeps'.split(' ');
export const S0002: React.FC = () => {
  const S = useS();
  const lg = S.sp('legend', 0, {damping: 17});
  const hp = S.on('title') ? S.lin('title', 30) : 0;
  const fp = S.on('sub') ? S.lin('sub', 34) : 0;
  const W = 1500, X = (1920 - W) / 2, Hh = legendHeight(1, true, 4), Y = 560 - Hh / 2 + 20;
  return (<>
    <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, lg * 1.4), transform: `translateY(${(1 - lg) * 90}px) rotate(${(1 - lg) * -1.5}deg)`}}>
      <Legend x={X} y={Y} w={W} header="Pure and Bind" first={SUB} headP={hp} firstP={fp} rows={8} />
    </div>
    <Illus x={X + W - 170} y={Y + Hh + 18} t="illustration" o={Math.min(1, lg)} />
  </>);
};
