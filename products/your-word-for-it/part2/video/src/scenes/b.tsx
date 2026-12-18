/// <reference path="../types.d.ts" />
// "Associated types": a placeholder in a trait, filling it in, and the D09 bundle (pause).
import React from 'react';
import * as d3 from 'd3';
import {C, FONT, Svg, useS, rgba, Ring} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom} from '../rustkit';
import {Illus, Lab, Question, useAfterGap} from '../motifs';
import {Tx, mix, lerp, smooth, cl01, path, mono, NEVER} from '../world';
import {ITER_TRAIT, COUNTER_IMPL, COUNTER_OUT, E0046, GEN_TRAIT, GEN_IMPLS, LET_N, E0283, E0119_HEAD} from '../code';

/** A slot drawn over a run of columns of a code line: dashed while empty; a type tile drops into it with fill 0..1. */
const Slot: React.FC<{g: ReturnType<typeof rustGeom>; line: number; c0: number; c1: number; o?: number; fill?: number; tile?: string; s: number; drop?: number; lit?: number}> = ({g, line, c0, c1, o = 1, fill = 0, tile = 'u32', s, drop = 0, lit = 0}) => {
  const x0 = g.colX(c0) - 6, x1 = g.colX(c1) + 6, y0 = g.lineTop(line) + 2, h = g.lh - 4;
  return (
    <div style={{position: 'absolute', left: x0, top: y0, width: x1 - x0, height: h, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 8, border: `3px dashed ${C.teal}`, background: rgba(C.teal, 0.08 + 0.1 * lit), boxShadow: lit ? `0 0 ${18 * lit}px ${rgba(C.teal, 0.6)}` : undefined}} />
      {fill > 0 ? <div style={{position: 'absolute', left: -3, top: -3 - (1 - fill) * 90 - drop, width: x1 - x0 + 6, height: h + 6, borderRadius: 8, background: '#173b37', border: `3px solid ${C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontWeight: 700, fontSize: s, color: C.teal, opacity: cl01(fill * 3), boxShadow: '0 8px 18px rgba(0,0,0,.45)'}}>{tile}</div> : null}
    </div>
  );
};

// ------------------------------------------------------------------ S0101 A placeholder in a trait
const Stubs: React.FC<{x: number; y: number; title: string; body: number; c: string; lab: string; o: number}> = ({x, y, title, body, c, lab, o}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 560, opacity: o}}>
    <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: c, marginBottom: 14}}>{lab}</div>
    <div style={{position: 'relative', height: 290, borderRadius: 18, background: '#1b1e25', border: `2px solid ${rgba(c, 0.5)}`, borderTop: `5px solid ${c}`, boxShadow: '0 18px 44px rgba(0,0,0,.45)'}}>
      <div style={{position: 'absolute', left: 30, top: 22, fontFamily: mono, fontSize: 30, fontWeight: 700, color: C.violet}}>{title}</div>
      {[0, 1, 2].map(i => (
        <div key={i} style={{position: 'absolute', left: 54, top: 84 + i * 66, display: 'flex', alignItems: 'center', gap: 10}}>
          <div style={{width: 150 + (i % 2) * 50, height: 22, borderRadius: 11, background: rgba(C.blue, 0.6)}} />
          <div style={{width: 80, height: 22, borderRadius: 11, background: rgba(C.slate, 0.4)}} />
          {body > 0 ? <div style={{width: 150 * cl01(body * 1.4 - i * 0.2), height: 30, borderRadius: 8, background: rgba(C.green, 0.45), border: `2px solid ${rgba(C.green, 0.8)}`}} /> : <div style={{fontFamily: mono, fontSize: 30, color: C.dim}}>;</div>}
        </div>
      ))}
    </div>
  </div>
);
export const S0101: React.FC = () => {
  const S = useS();
  const rem = S.ease('rem', 16), imp = S.ease('impl', 16), body = S.ease('impl', 30, 10);
  const away = S.ease('assoc', 14);
  const X = 360, Y = 360, s = 40, g = rustGeom(X, Y, s);
  const ph = S.ease('ph', 14), use = S.ease('use', 26), use2 = S.ease('use', 12, 22);
  const lit = S.on('each') ? 0.5 + 0.5 * Math.sin((S.f - S.at('each')) / 6) * (1 - S.lin('iter', 10)) : 0;
  // the thread from the slot on line 1 to Self::Item on line 3
  const ax = g.colX(11), ay = g.lineTop(1) + g.lh - 2, bx = g.colX(38), by = g.lineTop(3) + 2;
  const thread = `M${ax},${ay} C${ax},${ay + 70} ${bx},${by - 70} ${bx},${by}`;
  return (<>
    {away < 1 ? <div style={{position: 'absolute', inset: 0, opacity: 1 - away, transform: `translateY(${-away * 60}px)`}}>
      <Stubs x={200} y={300} title="trait Draw" body={0} c={C.violet} lab="a trait: methods a type can have" o={rem} />
      <Stubs x={1120} y={300} title="impl Draw for Button" body={body} c={C.green} lab="an impl block: fills them in" o={imp} />
      {imp > 0 ? <Svg><path d={`M${770},${520} C${900},${470} ${980},${470} ${1110},${520}`} fill="none" stroke={C.dim} strokeWidth={4} strokeDasharray={`${400 * imp} 400`} /></Svg> : null}
      <Illus x={1120} y={720} o={imp} />
    </div> : null}
    {S.on('assoc') ? <RustCard x={X} y={Y} s={s} code={ITER_TRAIT} at="assoc" type="assoc" typeDur={34} hl={[{line: 0, at: 'iter', out: 'next', color: C.teal, from: 10, to: 18}, {line: 3, at: 'next', color: C.blue, from: 7, to: 11}]} /> : null}
    {S.on('ph') ? <Slot g={g} line={1} c0={9} c1={13} s={s} o={ph} lit={lit} /> : null}
    {S.on('use', 22) ? <Slot g={g} line={3} c0={33} c1={43} s={s} o={use2} lit={lit} /> : null}
    {S.on('use') ? <Svg><path d={thread} fill="none" stroke={C.teal} strokeWidth={4} pathLength={1} strokeDasharray={`${use} 1`} strokeLinecap="round" />{use > 0.95 ? <circle cx={bx} cy={by} r={7} fill={C.teal} /> : null}<circle cx={ax} cy={ay} r={7} fill={C.teal} opacity={use > 0 ? 1 : 0} /></Svg> : null}
    <Lab x={g.colX(4)} y={Y - 62} s={32} c={C.teal} o={S.ease('ph', 14, 8) * (1 - S.lin('each', 10))}>type Item: a placeholder for a type</Lab>
    <Lab x={g.colX(4)} y={Y - 62} s={32} c={C.teal} o={S.ease('each', 12, 4)}>each impl says what it really is</Lab>
    <Lab x={g.colX(26)} y={g.lineTop(4) + g.lh + 46} s={30} c={C.teal} o={S.ease('whatever', 14)}>whatever this iterator hands out</Lab>
    {S.on('whatever') ? <Svg><path d={`M${g.colX(38)},${g.lineTop(3) + g.lh + 2} V${g.lineTop(4) + g.lh + 40}`} stroke={C.teal} strokeWidth={3} opacity={S.ease('whatever', 12)} /></Svg> : null}
  </>);
};

// ------------------------------------------------------------------ S0102 Filling it in
export const S0102: React.FC = () => {
  const S = useS();
  const TX = 100, TY = 200, ts = 30, tg = rustGeom(TX, TY, ts);
  const IX = 100, IY = 546, is = 22, ig = rustGeom(IX, IY, is);
  const fillIn = S.on('item') ? S.sp('item', 4, {damping: 12}) : 0;
  const lift = S.ease('leave', 14), back = S.on('leave', 64) ? S.sp('leave', 64, {damping: 13}) : 0;
  const fill = S.on('leave') ? Math.max(1 - lift, back) : fillIn;
  // the numbers 2..5 sliding into 14
  const nums = [2, 3, 4, 5], gather = smooth(S.lin('fourteen', 22));
  const NX = 1080, NY = 440;
  return (<>
    <RustCard x={TX} y={TY} s={ts} code={ITER_TRAIT} at={0} />
    <Lab x={TX + 4} y={TY - 44} s={26} c={C.dim} o={S.ease(0, 12)}>the trait</Lab>
    <Slot g={tg} line={1} c0={9} c1={13} s={ts} fill={fill} />
    <Slot g={tg} line={3} c0={33} c1={43} s={ts} fill={fill} />
    <RustCard x={IX} y={IY} s={is} code={COUNTER_IMPL} at="counter" hl={[{line: 1, at: 'item', out: 'leave', color: C.teal, from: 4, to: 20}, {line: 3, at: 'next', out: 'some', color: C.blue, from: 4, to: 45}, {line: 0, at: 'leave', color: C.red, from: 0, to: 25}]} dimLines={[{lines: [1], at: 'leave'}]} />
    <Lab x={IX + 4} y={IY - 38} s={24} c={C.dim} o={S.ease('counter', 12)}>counts from one to five (for example: the body is ours)</Lab>
    <TerminalCard x={1080} y={200} w={520} s={28} at="some" d={-36} cmd="cargo run" lines={[{t: COUNTER_OUT.split('\n')[0], at: 'some'}, {t: COUNTER_OUT.split('\n')[1], at: 'fourteen', d: 16}]} />
    {S.on('rest') && !S.on('fourteen', 22) ? <Svg>{nums.map((n, i) => {
      const x0 = NX + i * 110, xt = NX + 165, x = lerp(x0, xt, gather), p = S.ease('rest', 10, i * 4);
      return <g key={n} transform={`translate(${x},${NY + (1 - p) * 30})`} opacity={p * (1 - gather * 0.9)}><rect x={-38} y={0} width={76} height={70} rx={12} fill={rgba(C.gold, 0.14)} stroke={C.gold} strokeWidth={3} /><Tx x={0} y={48} s={40} m c={C.gold}>{n}</Tx></g>;
    })}</Svg> : null}
    {S.on('fourteen', 16) ? <div style={{position: 'absolute', left: NX + 165 - 70, top: NY, width: 140, height: 70, borderRadius: 12, background: rgba(C.gold, 0.18), border: `3px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontWeight: 700, fontSize: 46, color: C.gold, transform: `scale(${0.6 + 0.4 * S.sp('fourteen', 16)})`}}>14</div> : null}
    <Lab x={NX} y={NY + 90} s={26} c={C.dim} o={S.ease('rest', 12) * (1 - S.lin('leave', 10))}>2 + 3 + 4 + 5</Lab>
    <CompilerMessage x={880} y={ig.lineY(0) - 37} s={20} at="leave" d={6} text={E0046} />
    <Illus x={880} y={ig.lineY(0) + 170} t="output trimmed" o={S.ease('leave', 10, 10)} />
    {S.on('leave', 6) ? <Svg><path d={`M${872},${ig.lineY(0)} H${ig.colX(27) + 14}`} fill="none" stroke={C.red} strokeWidth={3} opacity={S.ease('leave', 10, 6)} /></Svg> : null}
    <Lab x={880} y={860} s={30} c={C.teal} o={S.ease('deal', 12)}>every impl must name one</Lab>
  </>);
};

// ------------------------------------------------------------------ S0103 Two iterators in one (pause): D09 bundle
const CX = 1390, CY = 560, RR = 230;
const SITES: {x: number; y: number; a: number}[] = Array.from({length: 8}, (_, i) => { const a = (128 + i * (104 / 7)) * Math.PI / 180; return {x: CX + RR * Math.cos(a), y: CY + RR * Math.sin(a), a}; });
const NODES = [-28, 28].map(dg => { const a = dg * Math.PI / 180; return {x: CX + RR * Math.cos(a), y: CY + RR * Math.sin(a)}; });
const ONE = {x: CX + RR, y: CY};
const bundle = (beta: number): ((p: [number, number][]) => string) => d3.line().curve(d3.curveBundle.beta(beta));
export const S0103: React.FC = () => {
  const S = useS();
  const after = useAfterGap();
  const tangle = S.ease('both', 30);
  const fit = S.on('fit') && !S.on('assoc') ? 1 : 0;
  const swap = S.ease('assoc', 14), beta = 0.92 * smooth(S.lin('assoc', 40, 6)), move = smooth(S.lin('assoc', 30, 6));
  const strFade = 1 - S.ease('assoc', 16);
  const node0 = {x: lerp(NODES[0].x, ONE.x, move), y: lerp(NODES[0].y, ONE.y, move)};
  const links: React.ReactNode[] = [];
  SITES.forEach((st, i) => {
    [0, 1].forEach(k => {
      const n = k === 0 ? node0 : NODES[1];
      if (k === 1 && strFade <= 0) return;
      const ph = Math.sin((S.f - (S.on('fit') ? S.at('fit') : 0)) / 4 + i * 1.7 + k * Math.PI);
      const flick = fit ? (ph > 0 ? 1 : 0.15) : 1;
      const pts: [number, number][] = k === 0 ? [[st.x, st.y], [CX - 150, CY + (st.y - CY) * 0.12], [CX - 20, CY], [CX + 120, CY], [n.x, n.y]] : [[st.x, st.y], [n.x, n.y]];
      const d = bundle(k === 0 ? beta : 0)(pts);
      const L = 900;
      links.push(<path key={`${i}-${k}`} d={d} fill="none" stroke={k === 0 ? C.teal : C.orange} strokeWidth={k === 0 ? 2 + 3 * beta : 2.5} strokeOpacity={(k === 0 ? 0.6 + 0.3 * beta : 0.6 * strFade) * flick} strokeDasharray={`${L * tangle} ${L}`} />);
    });
  });
  const cardSwap = S.on('assoc');
  return (<>
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - swap}}>
        <RustCard x={100} y={210} s={26} code={GEN_TRAIT} at="why" />
      </div>
      {cardSwap ? <RustCard x={100} y={210} s={26} code={ITER_TRAIT} at="assoc" d={4} border={C.teal} /> : null}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - after}}>
        <RustCard x={100} y={400} s={24} code={GEN_IMPLS} at="twice" lineAt={['twice', 'both']} />
        <RustCard x={100} y={530} s={28} code={LET_N} at="q" />
        <Illus x={100} y={630} t="for example" o={S.ease('twice', 10)} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: (1 - swap)}}>
        <CompilerMessage x={100} y={410} s={20} at="no" d={4} text={E0283} />
        <Illus x={100} y={676} t="output trimmed" o={S.ease('no', 10, 8)} />
      </div>
      <Svg>
        <circle cx={CX} cy={CY} r={RR} fill="none" stroke={C.line} strokeWidth={2} strokeDasharray="4 10" opacity={S.ease('twice', 14)} />
        {links}
        {SITES.map((st, i) => <circle key={i} cx={st.x} cy={st.y} r={9} fill={C.blue} opacity={S.ease('both', 10, i * 2)} />)}
        <circle cx={node0.x} cy={node0.y} r={16} fill={C.teal} opacity={S.ease('twice', 10)} />
        <circle cx={NODES[1].x} cy={NODES[1].y} r={16} fill={C.orange} opacity={S.ease('twice', 10, 6) * strFade} />
      </Svg>
      {SITES.map((st, i) => <Lab key={i} x={st.x - 214} w={196} y={st.y - 15} s={22} mono c={C.blue} o={S.ease('both', 10, i * 2)} style={{textAlign: 'right'}}>counter.next()</Lab>)}
      <Lab x={node0.x + 26} y={node0.y - 16} s={24} mono c={C.teal} o={S.ease('twice', 10) * (1 - swap)}>Iterator&lt;u32&gt;</Lab>
      <Lab x={NODES[1].x + 26} y={NODES[1].y - 16} s={24} mono c={C.orange} o={S.ease('twice', 10, 6) * strFade}>Iterator&lt;String&gt;</Lab>
      <Lab x={ONE.x - 200} w={400} center y={ONE.y - 76} s={26} mono c={C.teal} o={S.ease('assoc', 12, 26)}>impl Iterator for Counter</Lab>
      <Lab x={ONE.x - 200} w={400} center y={ONE.y + 30} s={24} c={C.dim} o={S.ease('once', 12)}>only one</Lab>
      <CompilerMessage x={100} y={800} s={20} at="conf" text={E0119_HEAD} />
      <Lab x={100} y={760} s={24} c={C.dim} o={S.ease('second', 12)}>a second impl Iterator for Counter:</Lab>
    </div>
    <Question at="q" x={100} y={800} w={780}>Does <span style={{fontFamily: mono, color: C.blue}}>let n = counter.next();</span> compile?</Question>
    <Ring x={1000} y={880} />
  </>);
};
