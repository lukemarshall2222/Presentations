// One shape: the four couplings as a table, framed as a monad; then the close, where the four junctions slide together into
// one andThen under the club's finished task, and the line "Say it once."
import React from 'react';
import {C, FONT, MONO, H, Svg, useS, rgba} from '../kit';
import {Illus, Lab} from '../motifs';
import {Coupling, CouplingProps, Strip, couplingGeom} from '../coupling';
import {Hills, PaperStrip, cl01, lerp, smooth} from '../world';

type Row = {tag: string; kind: CouplingProps['kind']; extra: Partial<CouplingProps>};
const ROWS: Row[] = [
  {tag: 'Option', kind: 'drop', extra: {frame: {k: 'none'}, rest: false}},
  {tag: 'Except ε', kind: 'drop', extra: {frame: {k: 'error', v: 'e'}, rest: false}},
  {tag: 'WithLog logged', kind: 'strips', extra: {value: '()'}},
  {tag: 'State σ', kind: 'dial', extra: {dial: '5'}},
];
const CS = 0.36;
/** At this small size the coupling's own strips would sit on its tag, so the two log strips are drawn just below the tag:
    one under each card, joined end to end under the junction as p runs (as the coupling's 'strips' move does). */
const MiniStrips: React.FC<{x: number; y: number; p: number; o?: number}> = ({x, y, p, o = 1}) => {
  const g = couplingGeom(x, y, CS), cw = 44, sy = g.tagY + 36;
  const j = smooth(cl01((p - 0.3) / 0.58)), joined = cl01((p - 0.88) / 0.12);
  const ax = lerp(g.left.x + (g.left.w - cw) / 2, g.jx - cw, j), bx = lerp(g.right.x + (g.right.w - cw) / 2, g.jx, j);
  return <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    {joined > 0 ? <Strip x={g.jx - cw} y={sy} cells={['a', 'b']} cw={cw} h={36} s={20} join={1} joinO={joined} />
      : <><Strip x={ax} y={sy} cells={['a']} cw={cw} h={36} s={20} /><Strip x={bx} y={sy} cells={['b']} cw={cw} h={36} s={20} /></>}
  </div>;
};

// ------------------------------------------------------------------ S0601 Four times over
const RY0 = 262, RP = 178, CX0 = 110;
const COLS = [{x: 500, w: 420, t: 'andThen handles'}, {x: 950, w: 330, t: 'ok'}, {x: 1310, w: 470, t: 'its own operations'}];
const CELLS: React.ReactNode[][] = [
  [<>stopping at <M>none</M></>, <M>some</M>, <M>none</M>],
  [<>passing the error on</>, <M>Except.ok</M>, <M>fail</M>],
  [<>appending the logs</>, <>empty log</>, <M>save</M>],
  [<>passing the state on</>, <>state unchanged</>, <><M>get</M>, <M>set</M></>],
];
function M({children}: {children: React.ReactNode}) { return <span style={{fontFamily: MONO, color: C.gold, fontWeight: 700}}>{children}</span>; }
export const S0601: React.FC = () => {
  const S = useS();
  const rowIn = (r: number) => (S.on('back', 10 + r * 12) ? S.sp('back', 10 + r * 12) : 0);
  const tagO = (r: number) => (S.on('type', 10 + r * 34) ? S.ease('type', 10, 10 + r * 34) : 0);
  const rep = (r: number) => (S.on('bind', 60 + r * 40) ? S.lin('bind', 36, 60 + r * 40) : 0);
  const col = (c: number, r: number) => {
    const k = c === 0 ? S.at('bind', 70 + r * 40) : c === 1 ? S.at('ok', 6 + r * 8) : S.at('own', 6 + r * 14);
    return S.on(k) ? S.ease(k, 10) : 0;
  };
  const head = (c: number) => { const k = c === 0 ? S.at('bind', 40) : c === 1 ? S.at('ok') : S.at('own'); return S.on(k) ? S.ease(k, 10) : 0; };
  const frame = S.on('monad') ? smooth(S.lin('monad', 30)) : 0;
  const word = S.on('monad', 20) ? S.ease('monad', 14, 20) : 0;
  const FR = {x: 70, y: 236, w: 1780, h: 4 * RP + 30};
  const per = 2 * (FR.w + FR.h);
  return (<>
    <H at="back">Four times over</H>
    {COLS.map((c, i) => <Lab key={i} x={c.x} y={194} w={c.w} s={26} c={C.teal} o={head(i)}>{c.t}</Lab>)}
    {ROWS.map((r, i) => {
      const y = RY0 + i * RP, cg = couplingGeom(CX0, y, CS);
      const o = rowIn(i);
      if (o <= 0) return null;
      return <React.Fragment key={i}>
        <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, o * 1.5)}}>
          <Coupling x={CX0} y={y} s={CS} label="andThen" tag={r.tag} tagO={tagO(i)} kind={r.kind} p={rep(i)} pulse={Math.sin(Math.PI * rep(i)) * 0.8} {...r.extra} />
          {r.kind === 'strips' ? <MiniStrips x={CX0} y={y} p={rep(i)} /> : null}
        </div>
        {CELLS[i].map((cell, c) => <Lab key={c} x={COLS[c].x} y={cg.jy - 18} w={COLS[c].w} s={30} c={C.text} o={col(c, i)}>{cell}</Lab>)}
        {i > 0 ? <div style={{position: 'absolute', left: 480, top: y - 20, width: 1340, height: 1, background: rgba(C.line, 0.7 * head(0))}} /> : null}
      </React.Fragment>;
    })}
    {frame > 0 ? <Svg><rect x={FR.x} y={FR.y} width={FR.w} height={FR.h} rx={24} fill="none" stroke={C.gold} strokeWidth={3.5} strokeDasharray={`${frame * per} ${per}`} /></Svg> : null}
    {word > 0 ? <div style={{position: 'absolute', left: FR.x + 36, top: FR.y - 26, padding: '0 16px', background: C.bg, fontFamily: FONT, fontSize: 40, fontWeight: 800, fontStyle: 'italic', color: C.gold, opacity: word,
      letterSpacing: 1, lineHeight: '52px'}}>monad</div> : null}
  </>);
};

// ------------------------------------------------------------------ S0602 Say it once
const TPS = ['1  Hill Farm', '2  Reservoir', '3  Water Tower', '4  Church'];
const TP = [[150, 520], [255, 478], [360, 528], [462, 486]];
// the track: from the start line, round each turnpoint once, home
const TRACK = (() => {
  let d = `M110,600 L${TP[0][0] - 22},${TP[0][1] + 18}`;
  TP.forEach(([x, y], i) => {
    const nx = i < TP.length - 1 ? TP[i + 1] : [500, 610];
    d += ` C${x - 30},${y - 34} ${x + 34},${y - 40} ${x + 24},${y + 4} L${nx[0] - (i < TP.length - 1 ? 22 : 0)},${nx[1] + (i < TP.length - 1 ? 18 : 0)}`;
  });
  return d;
})();
const EFF: React.ReactNode[] = [
  <><M>Option</M>: might fail</>, <><M>Except</M>: throws an error</>, <><M>WithLog</M>: keeps a log</>, <><M>State</M>: one changeable variable</>,
];
const CX1 = 700, RY1 = 290, RP1 = 170;
export const S0602: React.FC = () => {
  const S = useS();
  const worldO = S.on('cat', 10) ? S.ease('cat', 14, 10) : 0;
  const track = S.on('cat', 30) ? smooth(S.lin('cat', 190, 30)) : 0;
  const strip = S.on('matter') ? Math.min(TPS.length, S.lin('matter', 70) * TPS.length) : 0;
  const keys = ['opt', 'exc', 'wl', 'st'];
  const cIn = (r: number) => (S.on('effect', 20 + r * 10) ? S.sp('effect', 20 + r * 10) : 0);
  const lineIn = (r: number) => (S.on(keys[r]) ? S.sp(keys[r]) : 0);
  const rep = (r: number) => (S.on(keys[r], 6) ? S.lin(keys[r], 36, 6) : 0);
  const merge = S.on('once') ? smooth(S.lin('once', 30)) : 0;
  const oneIn = S.on('once', 22) ? S.ease('once', 14, 22) : 0;
  const says = S.on('says') ? S.sp('says') : 0;
  // the merged junction sits where the column's junctions meet
  const j0 = couplingGeom(CX1, RY1, CS);
  const MJ = {x: j0.jx, y: RY1 + 1.5 * RP1 + (j0.jy - RY1)};
  const BIG = 1, bg = couplingGeom(0, 0, BIG);
  return (<>
    <H at="cat">Say it once</H>
    {/* the gliding club: the finished task from above, and the printed strip beside it */}
    <div style={{position: 'absolute', left: 0, top: 0, opacity: worldO}}>
      <Illus x={100} y={260} />
      <Svg>
        <Hills x0={90} x1={530} y0={440} layers={3} />
        <path d={TRACK} stroke={C.blue} strokeWidth={3} fill="none" pathLength={1} strokeDasharray={`${track} 1`} />
        {TP.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={13} fill="none" stroke={C.gold} strokeWidth={3} /><circle cx={x} cy={y} r={4} fill={C.gold} />
          <text x={x} y={y + 40} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={700} fill={C.dim}>{i + 1}</text></g>)}
        <path d="M100,612 h22" stroke={C.text} strokeWidth={4} />
      </Svg>
      <PaperStrip cx={310} y={900} w={250} lineH={40} s={22} shown={strip} lines={TPS.slice(0, Math.ceil(strip)).reverse()} />
    </div>
    {/* the four couplings, each beside its effect; then they slide together into one junction */}
    {ROWS.map((r, i) => {
      const o = cIn(i);
      if (o <= 0 || oneIn >= 1) return null;
      const y = RY1 + i * RP1, cg = couplingGeom(CX1, y, CS);
      const dx = (MJ.x - cg.jx) * merge, dy = (MJ.y - cg.jy) * merge;
      return <div key={i} style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, o * 1.5) * (1 - oneIn), transform: `translate(${dx}px, ${dy}px)`}}>
        <Coupling x={CX1} y={y} s={CS} label="andThen" tag={r.tag} kind={r.kind} p={rep(i)} pulse={Math.sin(Math.PI * rep(i)) * 0.8} cardsO={1 - merge} tagO={1 - merge} {...r.extra} />
        {r.kind === 'strips' ? <MiniStrips x={CX1} y={y} p={rep(i)} o={1 - merge} /> : null}
      </div>;
    })}
    {EFF.map((e, i) => {
      const o = lineIn(i);
      if (o <= 0) return null;
      const cg = couplingGeom(CX1, RY1 + i * RP1, CS);
      return <div key={i} style={{position: 'absolute', left: 1130, top: cg.jy - 24, opacity: Math.min(1, o * 1.5), transform: `translateX(${(1 - o) * 30}px)`, fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{e}</div>;
    })}
    {oneIn > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: oneIn}}>
      <Coupling x={MJ.x - bg.jx} y={MJ.y - bg.jy} s={BIG} label="andThen" kind="drop" cardsO={0} pulse={Math.max(0, 1 - S.lin('once', 30, 30))} />
    </div> : null}
    {says > 0 ? <div style={{position: 'absolute', left: MJ.x - 400, width: 800, top: MJ.y + 130, textAlign: 'center', opacity: Math.min(1, says * 1.5), transform: `translateY(${(1 - says) * 24}px)`,
      fontFamily: FONT, fontSize: 72, fontWeight: 800, color: C.text, letterSpacing: 1}}>Say it once.</div> : null}
  </>);
};
