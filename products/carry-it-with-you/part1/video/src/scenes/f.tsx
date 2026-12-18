// "Asking for one" and "The whole idea".
import React from 'react';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom} from '../rustkit';
import {Lab, Badge} from '../motifs';
import {W, Sea, Surface, Boat, Tray, ListTray, Shirt, Diver, Hose, Clip, Bubbles, Kelp, Rock, Tx, Tile, Lamp, lerp, smooth, mono, mix, Tag, HL, diverPt, onBoat, BACK, DECK, clamp01, dk} from '../world';
import {Drum, Flare, charColors} from '../props';
import {UOE_DEF, ANY, ANY_OUT, VECNEW, VECNEW_OUT, VEC_LONG, SORT_BOUND, SORT, RMOVE, E0507, RCOUNT, RC_OUT, SC3, SC100, SC1000} from '../code';

const band = (g: ReturnType<typeof rustGeom>, line: number, a: number, b: number, p: number, c: string, key?: string) => p <= 0 ? null :
  <div key={key} style={{position: 'absolute', left: g.colX(a) - 4, top: g.lineTop(line) + 2, width: ((b - a) * g.cw + 8) * p, height: g.lh - 4, borderRadius: 6, background: rgba(c, 0.22), borderBottom: `3px solid ${c}`}} />;

// ------------------------------------------------------------------ S0601 unwrap_or_else asks for little
export const S0601: React.FC = () => {
  const S = useS();
  const X = 60, Y = 196, s = 30, g = rustGeom(X, Y, s), L = UOE_DEF.split('\n');
  const iU = L[1].indexOf('unwrap_or_else'), iG = L[1].indexOf('<F>'), iF = L[1].indexOf('f: F'), iB = L[3].indexOf('FnOnce'), iO = iB + 2;
  const calls = S.on('none') ? (S.f >= S.at('none', 24) ? 1 : 0) : 0, pop = S.on('none') ? interpolate(S.f, [S.at('none', 24), S.at('none', 30), S.at('none', 40)], [1, 1.35, 1], CL) : 1;
  const cx = g.colX(27), cy = g.lineTop(7);
  const tie = S.ease('max', 30);
  const tieD = `M${cx + 150},${cy - 4} L${cx + 150},${g.lineTop(4) + 8} L${g.colX(iO + 2)},${g.lineTop(4) + 8} L${g.colX(iO + 2)},${g.lineTop(4) - 2}`;
  const lampC = [C.teal, C.gold, C.red], slot = [g.colX(iF) + g.cw / 2, g.lineY(1)] as const;
  const AX = 1080, AY = 520, as = 20, ag = rustGeom(AX, AY, as);
  return (<>
    <H at="now" color={C.blue}>What <span style={{fontFamily: mono}}>unwrap_or_else</span> asks for</H>
    <RustCard x={X} y={Y} s={s} code={UOE_DEF} at="now" d={4} dimLines={[]} hl={[
      {line: 1, at: 'uoe', from: iU, to: iU + 14, color: C.blue},
      {line: 1, at: 'f', from: iG, to: iG + 3, color: C.gold}, {line: 1, at: 'f', d: 6, from: iF, to: iF + 4, color: C.gold},
      {line: 3, at: 'bound', from: 8, to: L[3].length - 1, color: C.gold},
    ]} />
    <Tag x={64} y={g.lineTop(11) + 34} t="standard library source, attributes trimmed" o={S.ease('uoe', 12, 10)} />
    {band(g, 6, 12, 25, S.ease('some', 24, 4), C.teal)}
    {band(g, 7, 12, 24, S.ease('none', 24, 4), C.gold)}
    {S.on('some') ? <div style={{position: 'absolute', left: cx, top: cy - 2, opacity: S.ease('some', 12, 18), display: 'flex', alignItems: 'center', gap: 12}}>
      <span style={{fontFamily: FONT, fontSize: 22, color: C.dim}}>calls of <span style={{fontFamily: mono, color: C.text}}>f</span></span>
      <span style={{display: 'inline-block', transform: `scale(${pop})`, fontFamily: mono, fontSize: 34, fontWeight: 700, color: calls ? C.gold : C.text, background: rgba(C.gold, calls ? 0.2 : 0.06), border: `2px solid ${rgba(C.gold, 0.6)}`, borderRadius: 8, padding: '0 12px'}}>{calls}</span>
    </div> : null}
    {S.on('f') ? <Lab x={1080} y={232} s={28} c={C.text} o={S.ease('f', 12, 8)}><span style={{fontFamily: mono, color: C.gold}}>F</span>: the type of the closure</Lab> : null}
    {S.on('bound') ? [['FnOnce', 'called at most once'], ['()', 'no arguments'], ['-> T', 'returns the type inside the Option']].map(([a, b], i) =>
      <Lab key={a} x={1080} y={290 + i * 48} s={26} c={C.text} o={S.ease('bound', 12, 10 + i * 30)}><span style={{fontFamily: mono, color: C.gold, display: 'inline-block', width: 110}}>{a}</span>{b}</Lab>) : null}
    <Svg>
      {tie > 0 ? <path d={tieD} fill="none" stroke={C.gold} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${tie} 1`} /> : null}
      {S.on('any') ? lampC.map((c, i) => { const t = S.lin('any', 22, 6 + i * 22); if (t <= 0 || t >= 1) return null; const u = smooth(t), x0 = AX + 30, y0 = ag.lineY(1 + 2 * i);
        return <g key={i} opacity={1 - smooth((t - 0.8) / 0.2)}><Lamp x={lerp(x0, slot[0], u)} y={lerp(y0, slot[1] - 6, u) - 140 * Math.sin(Math.PI * u)} s={0.42} c={c} /></g>; }) : null}
    </Svg>
    {tie > 0.9 ? <Lab x={g.colX(iO) - 30} y={g.lineTop(2) + 4} s={22} c={C.gold} o={S.ease('max', 12, 26)} style={{marginLeft: 260}}>at most once: that's all it asks</Lab> : null}
    {S.on('any') ? <>
      <RustCard x={AX} y={AY} s={as} code={ANY} at="any" d={2} hl={[1, 3, 5].map((ln, i) => ({line: ln, at: 'any', d: 22 + i * 22, from: 0, to: ANY.split('\n')[ln].length, color: lampC[i]}))} />
      <TerminalCard x={AX} y={826} s={22} w={340} at="any" d={80} cmd="" lines={[ANY_OUT]} />
      <Tag x={AX + 360} y={846} t="for example" o={S.ease('any', 12, 10)} />
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0602 A plain function will do
export const S0602: React.FC = () => {
  const S = useS();
  const s = 32, cw = s * 0.6, LX = 150, Y1 = 300, Y2 = 380, lh = 48;
  const iP = VEC_LONG.indexOf('|| '), iN = VEC_LONG.indexOf('Vec::new()'), cols = charColors(VEC_LONG);
  const m = S.ease('byname', 44, 6);
  const span = (a: number, b: number) => [...VEC_LONG.slice(a, b)].map((ch, j) => <span key={j} style={{color: cols[a + j]}}>{ch}</span>);
  const xB = LX + (iP + 3 * (1 - m)) * cw, xQ = xB + 8 * cw;
  const ghost = (cue: string) => S.on(cue) ? S.ease(cue, 10) * (1 - S.ease(cue, 14, 44)) : 0;
  const L1 = VECNEW.split('\n')[1].trim();
  const hand = S.ease('hand', 22);
  return (<>
    <H at="need" color={C.teal}>A plain function will do</H>
    <div style={{position: 'absolute', left: 100, top: 250, width: 1720, height: 210, borderRadius: 18, background: '#14171d', border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, opacity: S.ease('need', 14)}} />
    <div style={{position: 'absolute', left: LX, top: Y1, fontFamily: mono, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', opacity: S.ease('need', 14, 4)}}>{[...L1].map((ch, j) => <span key={j} style={{color: charColors(L1)[j]}}>{ch}</span>)}</div>
    <div style={{position: 'absolute', left: LX, top: Y2, fontFamily: mono, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', opacity: S.ease('need', 14, 8), display: 'flex'}}>
      <span>{span(0, iP)}</span>
      <span style={{display: 'inline-block', width: 3 * cw * (1 - m), overflow: 'hidden'}}><span style={{display: 'inline-block', transform: `translateX(${-26 * m}px) scaleY(${1 - m})`, opacity: 1 - m}}>{span(iP, iP + 3)}</span></span>
      <span style={{background: rgba(C.gold, 0.18 * S.ease('vec', 12)), borderBottom: `3px solid ${rgba(C.gold, S.ease('vec', 12))}`}}>{span(iN, iN + 8)}</span>
      <span style={{display: 'inline-block', width: 2 * cw * (1 - m), overflow: 'hidden'}}><span style={{display: 'inline-block', transform: `translateX(${26 * m}px)`, opacity: 1 - m}}>{span(iN + 8, iN + 10)}</span></span>
      <span>{span(iN + 10, VEC_LONG.length)}</span>
    </div>
    {/* ghosts: the pipes, then the () that would call it */}
    {[['pipes', '||', xB - 2.5 * cw], ['not', '()', xQ]].map(([cue, t, x]) => { const o = ghost(cue as string); return o <= 0 ? null : <div key={cue as string} style={{position: 'absolute', left: x as number, top: Y2 - 62, fontFamily: mono, fontSize: s, color: C.dim, opacity: o}}>
      {t}<div style={{position: 'absolute', left: -6, top: 26, width: (2 * cw + 12) * S.ease(cue as string, 10, 14), height: 5, borderRadius: 3, background: C.red, transform: 'rotate(-12deg)'}} /></div>; })}
    {S.on('not') ? <Lab x={xQ - 40} y={Y2 + 70} s={26} c={C.text} o={S.ease('not', 12, 20)}>no <span style={{fontFamily: mono}}>()</span>: not called here</Lab> : null}
    {S.on('pipes') ? <Lab x={xB - 2.5 * cw - 40} y={Y2 + 70} s={26} c={C.text} o={S.ease('pipes', 12, 20) * (1 - S.ease('not', 10))}>no pipes: not a closure</Lab> : null}
    <Svg>
      {hand > 0 ? <><path d={`M${xB + 4 * cw},${Y2 + 64} C${xB + 4 * cw},${Y2 + 150} ${xB - 9 * cw},${Y2 + 150} ${xB - 9 * cw},${Y2 + 58}`} fill="none" stroke={C.gold} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={`${hand} 1`} />
        {hand > 0.95 ? <path d={`M${xB - 9 * cw},${Y2 + 52} l-12,20 l24,0 Z`} fill={C.gold} /> : null}</> : null}
      {S.on('none') ? <g opacity={S.ease('none', 14, 16)}><ListTray x={880} y={840} s={1.2} vals={[]} slots={3} label="Vec" /></g> : null}
    </Svg>
    {S.on('hand') ? <Lab x={xB - 9 * cw + 30} y={Y2 + 150} s={26} c={C.gold} o={S.ease('hand', 12, 16)}>handed over, for <span style={{fontFamily: mono}}>unwrap_or_else</span> to call</Lab> : null}
    <TerminalCard x={150} y={640} s={30} w={420} at="none" d={6} cmd="" lines={[VECNEW_OUT]} />
    {S.on('none') ? <Lab x={1090} y={760} w={600} s={30} c={C.text} o={S.ease('none', 12, 24)}>no vector, so an empty one</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0603 sort_by_key asks for more
const RECTS: [number, number][] = [[10, 1], [3, 5], [7, 12]];
const Caliper: React.FC<{x: number; w: number; y: number; p: number; v: number; o?: number}> = ({x, w, y, p, v, o = 1}) => p <= 0 ? null : (
  <g opacity={o}>
    <rect x={x - 6} y={y} width={w * p + 12} height={12} rx={3} fill={W.steelL} />
    <path d={`M${x},${y} l0,-26 l-8,0 l0,38 Z`} fill={W.steel} /><path d={`M${x + w * p},${y} l0,-26 l8,0 l0,38 Z`} fill={W.steel} />
    {p > 0.95 ? <Tx x={x + w / 2} y={y + 56} s={36} m c={C.gold}>{v}</Tx> : null}
  </g>
);
export const S0603: React.FC = () => {
  const S = useS();
  const U = 30, BASE = 868, GAP = 70;
  const order0 = [0, 1, 2], order1 = [1, 2, 0];
  const xs = (ord: number[]) => { const r: number[] = []; let x = 160; for (const i of ord) { r[i] = x; x += RECTS[i][0] * U + GAP; } return r; };
  const a = xs(order0), b = xs(order1), sw = S.ease('ask', 40, 10);
  const gs = rustGeom(100, 196, 34), iK = SORT.indexOf('|r| r.width');
  return (<>
    <H at="rects" color={C.gold}>What <span style={{fontFamily: mono}}>sort_by_key</span> asks for</H>
    <RustCard x={100} y={196} s={34} code={SORT} at="key" d={2} hl={[{line: 0, at: 'ret', from: iK, to: iK + 11, color: C.gold}]} />
    {S.on('bound') ? <RustCard x={100} y={310} s={26} code={SORT_BOUND} at="bound" d={2} hl={[{line: 0, at: 'bound', d: 10, from: 3, to: 8, color: C.gold}]} /> : null}
    {S.on('bound') ? <Tag x={104} y={444} t="the bounds, from its signature" o={S.ease('bound', 12, 10)} /> : null}
    <Svg>
      <line x1={120} x2={1080} y1={BASE} y2={BASE} stroke={C.line} strokeWidth={4} />
      {RECTS.map(([w, h], i) => { const x = lerp(a[i], b[i], sw) + (sw > 0 && sw < 1 ? 0 : 0), y = BASE - h * U - 26 * Math.sin(Math.PI * sw) * (i === 0 ? 1 : 0), p = S.ease('rects', 20, i * 8);
        return <g key={i} opacity={p}>
          <rect x={x} y={y} width={w * U} height={h * U} rx={4} fill={mix('#3a404d', C.gold, 0.12)} stroke={C.slate} strokeWidth={3} />
          <line x1={x} x2={x + w * U} y1={y} y2={y} stroke={C.gold} strokeWidth={5} opacity={S.ease('ret', 12, i * 14)} />
          <Tx x={x + w * U + 8} y={y + 26} s={22} a="start" c={C.dim}>{`h ${h}`}</Tx>
          <Caliper x={x} w={w * U} y={BASE + 16} p={S.ease('ret', 22, 6 + i * 14)} v={w} />
        </g>; })}
    </Svg>
    {S.on('key') ? <Lab x={1160} y={500} w={700} s={30} c={C.text} o={S.ease('key', 12, 16)}>the closure: one item in,<br />the thing to sort by out</Lab> : null}
    {S.on('ask') ? <Lab x={1160} y={620} w={700} s={30} c={C.text} o={S.ease('ask', 12)}>asks about every item:<br /><span style={{color: C.gold}}>many calls</span></Lab> : null}
    {S.on('caps') ? <div style={{position: 'absolute', left: 1160, top: 750, opacity: S.ease('caps', 12), fontFamily: FONT, fontSize: 28, color: C.text}}><Badge t="Fn" color={C.teal} s={30} /><span style={{marginLeft: 16}}>captures nothing, changes nothing</span></div> : null}
    {S.on('more') ? <Lab x={1160} y={834} w={700} s={28} c={C.teal} o={S.ease('more', 12)}>an <span style={{fontFamily: mono}}>Fn</span> closure fits where <span style={{fontFamily: mono}}>FnMut</span> is asked</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0604 One string, many calls
export const S0604: React.FC = () => {
  const S = useS();
  const X = 60, Y = 196, s = 28, L = RMOVE.split('\n');
  const SX = 1330, SY = 330;               // the socket of `value`
  const out = S.ease('given', 36, 14);      // the string slides out of the socket and down into the list
  const strX = SX, strY = lerp(SY, 482, out), inTray = out >= 1;
  const F = SX - 200;                       // the front of the queue
  const q = (i: number) => { // call chips on a track, moving right towards the socket
    const t1 = S.ease('given', 16), t2 = S.ease('second', 24);
    return [lerp(F, SX - 90, t1), lerp(lerp(F - 100, F, t1), SX - 196, t2), lerp(F - 200, F - 100, t1)][i];
  };
  const stopped = S.ease('second', 10, 26);
  const card = S.ease('wont', 16), mg = msgGeom(60, 576, 19), m0 = E0507.split('\n')[0], iFm = m0.indexOf('FnMut');
  const iV = E0507.split('\n')[11].indexOf('^^^^^');
  const veil = 0.55 * card;
  return (<>
    <H at="cur" color={C.red}>One string, many calls</H>
    <RustCard x={X} y={Y} s={s} code={RMOVE} at="cur" d={4} hl={[HL(RMOVE, 4, 'push', C.gold), {line: 4, at: 'word', d: 8, from: L[4].indexOf('value'), to: L[4].indexOf('value') + 5, color: C.red}]} />
    <Svg style={{opacity: 1 - veil}}>
      {/* track and the queue of calls */}
      <line x1={890} x2={SX - 60} y1={SY + 4} y2={SY + 4} stroke={C.line} strokeWidth={5} strokeDasharray="10 10" opacity={S.ease('push', 12)} />
      {S.on('push') ? [0, 1, 2].map(i => { const x = q(i), bad = i === 1 && stopped > 0; return <g key={i} opacity={S.ease('push', 12, 10 + i * 4) * (i === 0 ? 1 - S.ease('second', 10) : 1)}>
        <rect x={x - 44} y={SY - 18} width={88} height={44} rx={10} fill={bad ? rgba(C.red, 0.25) : '#262b35'} stroke={bad ? C.red : C.slate} strokeWidth={3} /><Tx x={x} y={SY + 12} s={20} m c={C.text}>{`call ${i + 1}`}</Tx></g>; }) : null}
      {/* the socket and the string in it */}
      <g opacity={S.ease('cur', 14, 10)}>
        <rect x={SX - 150} y={SY - 52} width={300} height={104} rx={16} fill="#11151b" stroke={W.steel} strokeWidth={6} />
        <rect x={SX - 130} y={SY - 26} width={260} height={52} rx={10} fill="#05070a" />
        <rect x={SX - 50} y={SY - 92} width={100} height={34} rx={6} fill="#f1e8d3" /><Tx x={SX} y={SY - 66} s={24} m c="#23272f">value</Tx>
      </g>
      {S.on('cur') && !inTray ? <g transform={`translate(${strX},${strY})`} opacity={S.ease('cur', 14, 16)}><rect x={-124} y={-22} width={248} height={44} rx={8} fill={C.gold} /><Tx x={0} y={8} s={24} m c="#241a08">closure called</Tx></g> : null}
      <g opacity={S.ease('push', 14)}><Tray x={SX + 10} y={560} w={420} h={70} label="sort_operations" ls={26}>{inTray ? <g><rect x={-124} y={-104} width={248} height={44} rx={8} fill={C.gold} /><Tx x={0} y={-74} s={24} m c="#241a08">closure called</Tx></g> : null}</Tray></g>
      {stopped > 0 ? <g opacity={stopped}><path d={`M${SX - 26},${SY - 26} l52,52 M${SX + 26},${SY - 26} l-52,52`} stroke={C.red} strokeWidth={8} strokeLinecap="round" /></g> : null}
    </Svg>
    {S.on('second') ? <Lab x={SX + 170} y={SY - 20} w={280} s={26} c={C.text} o={stopped * (1 - veil)}>nothing left<br />to give</Lab> : null}
    <Tag x={1060} y={196} t="illustration: the program is never built" o={S.ease('given', 12) * (1 - veil)} />
    {card > 0 ? <>
      <CompilerMessage text={E0507} x={60} y={576} s={19} at="wont" stagger={2} />
      <div style={{position: 'absolute', left: mg.colX(iFm) - 4, top: mg.lineTop(0) - 1, width: 5 * mg.cw + 8, height: mg.lh + 2, borderRadius: 6, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.15), opacity: S.ease('wont', 12, 20)}} />
      <div style={{position: 'absolute', left: mg.colX(iV) - 4, top: mg.lineTop(11) - 1, width: 5 * mg.cw + 8, height: mg.lh + 2, borderRadius: 6, border: `3px solid ${C.red}`, boxShadow: `0 0 16px ${C.red}`, opacity: S.ease('word', 12)}} />
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0605 Count instead
export const S0605: React.FC = () => {
  const S = useS();
  const U = 22, BASE = 900, sorted = [[3, 5], [7, 12], [10, 1]];
  const rx: number[] = []; { let x = 140; for (const [w] of sorted) { rx.push(x); x += w * U + 60; } }
  const cen = (i: number) => rx[i] + sorted[i][0] * U / 2;
  const pairs: [number, number][] = [[0, 1], [1, 2], [0, 2]];
  const CX = 1110, CY = 720;
  const recede = S.ease('thou', 20);
  // +1s: each comparison sends two, one from each end of its bracket
  const cmpAt = (k: number) => S.at('cmp', 6 + k * 34);
  const plus: {x: number; y: number; t: number}[] = [];
  let n = 0;
  if (S.on('cmp')) pairs.forEach(([i, j], k) => { const by = 600 - k * 46; [i, j].forEach((e, side) => { const t = clamp01((S.f - cmpAt(k) - 10 - side * 4) / 18); if (t >= 1) n++; else if (t > 0) plus.push({x: lerp(cen(e), CX, smooth(t)), y: lerp(by - 20, CY, smooth(t)), t}); }); });
  const shown = S.on('cmp') ? n : S.on('six') ? 6 : 0;
  const bar1 = S.ease('k22', 40), bar2 = S.ease('cached', 30);
  return (<>
    <H at="keep" color={C.gold}>Count instead</H>
    <RustCard x={60} y={196} s={22} code={RCOUNT} at="keep" d={4} hl={[HL(RCOUNT, 2, 'chg', C.gold)]} />
    {S.on('chg') ? <div style={{position: 'absolute', left: 760, top: 246 + 33, opacity: S.ease('chg', 12, 10)}}><Badge t="FnMut" color={C.gold} s={28} /></div> : null}
    <TerminalCard x={1060} y={196} s={22} w={800} at="comp" d={4} cmd="" lines={[RC_OUT]} />
    <Tag x={1062} y={330} t="output trimmed" o={S.ease('comp', 12, 10)} />
    {S.on('six') ? <Lab x={1062} y={380} s={30} c={C.text} o={S.ease('six', 12) * (1 - recede)}>three items, <span style={{color: C.gold}}>six</span> calls. Not three.</Lab> : null}
    <div style={{opacity: 1 - recede}}>
      <Svg>
        <line x1={110} x2={900} y1={BASE} y2={BASE} stroke={C.line} strokeWidth={4} opacity={S.ease('keep', 14)} />
        {sorted.map(([w, h], i) => <g key={i} opacity={S.ease('keep', 14, 6 + i * 6)}><rect x={rx[i]} y={BASE - h * U} width={w * U} height={h * U} rx={4} fill={mix('#3a404d', C.gold, 0.12)} stroke={C.slate} strokeWidth={3} /><Tx x={cen(i)} y={BASE + 36} s={28} m c={C.gold}>{w}</Tx></g>)}
        {S.on('cmp') ? pairs.map(([i, j], k) => { const p = S.ease('cmp', 14, 6 + k * 34), by = 600 - k * 46; return p <= 0 ? null : <path key={k} d={`M${cen(i)},${by + 24} L${cen(i)},${by} L${cen(j)},${by} L${cen(j)},${by + 24}`} fill="none" stroke={C.teal} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${p} 1`} />; }) : null}
        {plus.map((q, i) => <Tx key={i} x={q.x} y={q.y} s={28} m c={C.teal} o={1 - q.t * 0.4}>+1</Tx>)}
      </Svg>
      {S.on('six') ? <div style={{position: 'absolute', left: CX - 20, top: CY - 70, opacity: S.ease('six', 12)}}>
        <div style={{fontFamily: mono, fontSize: 24, color: C.dim}}>num_sort_operations</div>
        <div style={{fontFamily: mono, fontSize: 64, fontWeight: 700, color: C.gold}}>{shown}</div>
      </div> : null}
      {S.on('cmp') ? <Tag x={140} y={960} t="illustration of the pairs; the total is the program's" o={S.ease('cmp', 12)} /> : null}
      {S.on('why') ? <Lab x={1110} y={880} w={740} s={26} c={C.text} o={S.ease('why', 12)}>each comparison asks for both keys</Lab> : null}
    </div>
    {S.on('thou') ? <>
      <TerminalCard x={60} y={480} s={20} w={900} at="thou" d={8} cmd="" lines={[SC3, SC100, SC1000]} stagger={6} />
      <Tag x={980} y={500} t="one run of ours: yours will differ" o={S.ease('thou', 12, 20)} />
      <Lab x={60} y={690} s={28} c={C.text} o={bar1 > 0 ? 1 : 0}><span style={{fontFamily: mono, color: C.gold}}>sort_by_key</span>: 22,354 calls</Lab>
      <Svg>
        <rect x={60} y={734} width={1740 * bar1} height={56} rx={8} fill={C.gold} />
        <rect x={60} y={874} width={1740 * 1000 / 22354 * bar2} height={56} rx={8} fill={C.teal} />
      </Svg>
      <Lab x={60} y={830} s={28} c={C.text} o={bar2 > 0 ? 1 : 0}><span style={{fontFamily: mono, color: C.teal}}>sort_by_cached_key</span>: 1,000 calls, one per item</Lab>
      <Tag x={60} y={948} t="1,000 items, same scale" o={bar1 > 0 ? 1 : 0} />
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0701 The whole idea
export const S0701: React.FC = () => {
  const S = useS();
  const wl = 372, bed = 938, b = {x: 478, y: wl, s: 0.84, rock: 0.5 * Math.sin(S.f / 26)};
  const lid = S.ease('what', 24, 10), out = S.ease('needs', 50);
  const D = [640, bed];
  const d = {x: lerp(D[0], 960, out), y: lerp(D[1] - 130, 560, out) + 5 * Math.sin(S.f / 14) * out, s: lerp(0.6, 0.85, out), rot: lerp(-80, -8, out)};
  const clip = onBoat(b, 360, DECK - 60);
  const swap = S.ease('move', 20), tank = S.ease('move', 14, 16);
  const fall = S.lin('one', 46);
  const blink = S.on('many') ? (Math.floor((S.f - S.at('many', 4)) / 7) % 2 === 0 && S.f - S.at('many', 4) < 42 ? 1 : 0.15) : 0;
  return (<>
    <Svg>
      <Sea y={wl} f={S.f} bed={bed} /><Kelp x={150} y={960} f={S.f} h={210} /><Rock x={250} y={968} s={0.7} /><Kelp x={1830} y={1010} f={S.f} h={150} />
      <Boat {...b} name="main" f={S.f} nameX={40}><Tray x={300} y={DECK} w={196} h={60} s={1.05} label="store" ls={34}><Shirt x={0} y={-76} s={0.72} c={W.shirtB} /></Tray></Boat>
      <Surface y={wl} f={S.f} />
      <Drum x={D[0]} y={D[1]} s={0.8} h={296} label="a closure" ls={30} lid={0.45 * lid} />
      {S.on('what') && out > 0 ? <>
        <Hose a={[clip[0], clip[1] + 14]} b={diverPt(d, BACK)} p={Math.min(out * 1.4, 1) * (1 - swap)} slack={120} side={-1} />
        {swap < 1 ? <Clip x={clip[0]} y={clip[1]} s={0.8 * Math.min(1, out * 2)} o={1 - swap} /> : null}
      </> : null}
      {S.on('what') && lid > 0.6 ? <g opacity={Math.min(1, out * 3)}><Diver {...d} kick={S.f / 6} tank={tank > 0 ? '1 2 3' : undefined} tankS={tank} lamp={blink} />
        <Bubbles x={d.x + 150} y={d.y - 40} f={S.f} n={6} top={wl + 8} s={0.8} /></g> : null}
      {fall > 0 && fall < 1 ? <g opacity={1 - smooth((fall - 0.8) / 0.2)}><Flare x={1180} y={lerp(300, 1000, fall * fall)} s={0.6} rot={20 + 40 * fall} used={1} label="value" /></g> : null}
    </Svg>
    {out > 0.8 ? <Lab x={d.x - 60} y={d.y - 150} s={30} wt={700} c={C.blue} o={S.ease('needs', 12, 40)}>the closure</Lab> : null}
    <Lab x={1320} y={430} s={64} wt={700} mono c={C.gold} o={S.ease('what', 14, 4)}>||</Lab>
    <Lab x={1320} y={530} s={34} c={C.text} o={S.ease('light', 14)}>borrow, change, or own</Lab>
    <Lab x={1320} y={582} s={26} c={C.text} o={S.ease('move', 14)}>own it when you say <span style={{fontFamily: mono, color: C.gold}}>move</span></Lab>
    <Lab x={1320} y={650} s={34} wt={700} mono c={C.text} o={S.ease('gives', 14)}><span style={{color: C.red}}>FnOnce</span> ⊃ <span style={{color: C.gold}}>FnMut</span> ⊃ <span style={{color: C.teal}}>Fn</span></Lab>
  </>);
};
