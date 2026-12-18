// "Enums".
import React, {useMemo} from 'react';
import * as d3 from 'd3';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {TerminalCard, CompilerMessage, msgGeom, ADV, LH} from '../rustkit';
import {Illus, Lab} from '../motifs';
import {Tile, seat} from '../template';
import {CodeLines, GlowRow, cl01, lerp, smooth, mix, path, mono, colX, rowY} from '../world';
import {MSG_DEF, MSG_MATCH, CC_OUT, MSG_LET_CC, WRONG_ARM, E0023, COLOR_DEF, NESTED_MATCH, HSV_OUT, NESTED_LET, NESTED_OUT} from '../code';

// ------------------------------------------------------------------ S0201 Shaped like the definition
const DEF = MSG_DEF.split('\n'), ARMS = MSG_MATCH.split('\n');
/** The bracketed span after a variant's name on a line: [open col, close col], or null for none. */
const span = (l: string, name: string) => {
  const i = l.indexOf(name) + name.length, o = l[i] === ' ' && l[i + 1] === '{' ? i + 1 : l[i] === '(' ? i : -1;
  if (o < 0) return null;
  const close = l[o] === '{' ? '}' : ')';
  return [o, l.indexOf(close, o)] as [number, number];
};
const VARS = ['Quit', 'Move', 'Write', 'ChangeColor'];
export const S0201: React.FC = () => {
  const S = useS();
  const s = 32, DX = 80, Y = 300, DW = Math.round(31 * s * ADV + 72), MX = DX + DW + 90;
  const cues = ['quit', 'move', 'write', 'cc'];
  // the outlines of each row's brackets, drawn on its variant's cue
  const outline = (x: number, row: number, sp: [number, number] | null, k: number, lit: number, col: string) => {
    if (!sp) return null;
    const p = S.ease(cues[k] === 'move' ? 'braces' : cues[k] === 'cc' ? 'round' : cues[k], 16, cues[k] === 'write' ? 10 : 0);
    if (p <= 0) return null;
    const x0 = colX(x, s, sp[0]) - 4, x1 = colX(x, s, sp[1] + 1) + 4, yc = rowY(Y, s, row), h = s * LH - 6, w = x1 - x0;
    const r = k === 1 ? 10 : h / 2, L = 2 * (w + h);
    return <rect x={x0} y={yc - h / 2} width={w} height={h} rx={r} fill={rgba(col, 0.08 + 0.14 * lit)} stroke={col} strokeWidth={3 + 2 * lit} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p)} style={lit > 0 ? {filter: `drop-shadow(0 0 ${8 * lit}px ${col})`} : undefined} />;
  };
  const make = S.f >= S.at('make');
  const go = smooth(S.lin('make', 26, 14));
  const VAL = MSG_LET_CC.slice(MSG_LET_CC.indexOf('ChangeColor'), -1);
  const vx = lerp(DX + 300, MX + 300, go), vy = lerp(700, 712, go);
  const lastLit = S.ease('prints', 10);
  // the three numbers, out of the value into r, g, b
  const rgb = ['r', 'g', 'b'].map(n => ARMS[4].indexOf(n + (n === 'b' ? ')' : ',')));
  const drop = (i: number) => seat(S.f, S.at('make', 46 + i * 5), [vx + 120 + i * 80, vy], [colX(MX, s, rgb[i]) + 9 + (i - 1) * 70, rowY(Y, s, 5) + 14], 14, 0.55);
  const split = S.f >= S.at('make', 44);
  return (<>
    <H at="four">Shaped like the definition</H>
    <CodeLines x={DX} y={Y} s={s} w={DW} lines={DEF} border={C.teal} o={S.ease('four', 12)} boxes={[{line: 0, from: 5, to: 12, o: S.ease('msg', 10) * (1 - S.lin('quit', 10)), color: C.teal}]} />
    <CodeLines x={MX} y={Y} s={s} lines={ARMS} o={S.ease('four', 12, 8)} boxes={[{line: 4, from: 4, to: 33, o: lastLit, color: C.gold}]} />
    <Illus x={MX + 690} y={Y - 40} t="bodies trimmed" o={S.ease('four', 12, 8)} />
    <Svg>
      {VARS.map((v, k) => <g key={v}>{outline(DX, k + 1, span(DEF[k + 1], v), k, k === 3 ? lastLit : 0, C.teal)}{outline(MX, k + 1, span(ARMS[k + 1], v), k, k === 3 ? lastLit : 0, C.gold)}</g>)}
      {/* Quit: just its name on both sides */}
      {[DX, MX].map((x, i) => { const p = S.ease('quit', 14, i * 6); const l = (i ? ARMS : DEF)[1]; const c0 = l.indexOf('Quit'); return p > 0 ? <path key={i} d={`M${colX(x, s, c0)},${rowY(Y, s, 1) + 20} H${colX(x, s, c0) + 4 * s * ADV * p}`} stroke={i ? C.gold : C.teal} strokeWidth={4} strokeLinecap="round" /> : null; })}
      {/* row links between the two cards */}
      {VARS.map((v, k) => { const p = S.ease(cues[k], 12); return p > 0 ? <path key={'l' + k} d={`M${DX + DW + 8},${rowY(Y, s, k + 1)} H${lerp(DX + DW + 8, MX - 10, p)}`} stroke={rgba(C.slate, 0.55)} strokeWidth={2.5} strokeDasharray="3 8" strokeLinecap="round" /> : null; })}
    </Svg>
    {make && !split ? <Tile x={vx} y={vy} v={VAL} s={0.72} w={VAL.length * 0.6 * 38 * 0.82 + 40} lift={go > 0 && go < 1 ? 0.8 : 0.2} /> : null}
        {split ? [0, 1, 2].map(i => { const d = drop(i); return <Tile key={i} x={d.x} y={d.y} v={['0', '160', '255'][i]} s={0.55} lift={d.lift} sx={d.sx} sy={d.sy} />; }) : null}
    {split ? <Svg>{[0, 1, 2].map(i => { const d = drop(i); return d.done > 0 ? <path key={i} d={`M${colX(MX, s, rgb[i]) + 9},${rowY(Y, s, 4) + 18} L${colX(MX, s, rgb[i]) + 9 + (i - 1) * 70},${rowY(Y, s, 5) - 8}`} stroke={C.gold} strokeWidth={2.5} opacity={d.done} /> : null; })}</Svg> : null}
    {make ? <Lab x={DX + 60} y={650} s={24} c={C.dim} o={S.ease('make', 10) * (1 - S.lin('make', 8, 44))}>{'the value: ' + MSG_LET_CC.slice(0, 9) + '…'}</Lab> : null}
    <TerminalCard x={MX} y={810} w={880} at="prints" cmdAt={S.at('prints', -34)} lines={[{t: CC_OUT[CC_OUT.length - 1], at: 'prints', d: 6}]} />
  </>);
};

// ------------------------------------------------------------------ S0202 Count the places
const EL = E0023.split('\n');
export const S0202: React.FC = () => {
  const S = useS();
  const MX = 80, MY = 380, ms = 26, g = msgGeom(MX, MY, ms);
  const dashes = [...EL[4].matchAll(/---/g)].map(m => m.index! + 1);
  const carets = [...EL[7].matchAll(/\^/g)].map(m => m.index!);
  const under = EL[11].indexOf('_'), plus = EL[12].indexOf('+');
  const cx = (c: number) => g.colX(c) + g.cw / 2;
  const y4 = g.lineY(4) + 6, y5 = g.lineY(5), y7b = g.lineY(7) + 14, y8 = g.lineY(8), y10 = g.lineY(10), y11t = g.lineY(11) - 14;
  // three routes that never cross: the first round the left of line 11's code, the others round its right
  const routes = [
    `M${cx(dashes[0])},${y4} V${y5 + 6} H${cx(8)} V${y8 - 6} H${cx(carets[0])} V${y7b}`,
    `M${cx(dashes[1])},${y4} V${y5 + 8} H${cx(65)} V${y8 + 2} H${cx(carets[1])} V${y7b}`,
    `M${cx(dashes[2])},${y4} V${y5 - 6} H${cx(68)} V${y8 + 10}`,
  ];
  const ext = `M${cx(68)},${y8 + 10} V${y10} H${cx(under)} V${y11t}`;
  const L = 1400;
  const lit = (i: number) => S.ease('three', 8, i * 9);
  const conn = (i: number) => S.ease('three', 18, 30 + i * 8);
  const sug = S.ease('sug', 10), extP = S.ease('one', 20, -4);
  const box = (line: number, c0: number, c1: number, o: number, col: string) => o > 0 ? <rect x={g.colX(c0) - 4} y={g.lineTop(line) + 3} width={(c1 - c0) * g.cw + 8} height={g.lh - 6} rx={6} fill={rgba(col, 0.2 * o)} stroke={rgba(col, 0.9 * o)} strokeWidth={2.5} /> : null;
  return (<>
    <H at="count">Count the places</H>
    <CodeLines x={MX} y={250} s={28} lines={[WRONG_ARM]} o={S.ease('write', 12)} boxes={[{line: 0, from: 21, to: 25, o: S.ease('write', 10, 10), color: C.blue}]} />
    <Illus x={MX + 940} y={262} t="for example" o={S.ease('write', 12)} />
    <Illus x={MX + 1480} y={MY - 44} t="output trimmed" o={S.ease('says', 10, 6)} />
    <CompilerMessage x={MX} y={MY} s={ms} text={E0023} at="says" stagger={2} />
    {S.on('three') ? <Svg>
      {/* the routes run under the message's text, in the gaps between its lines */}
      {routes.map((d, i) => conn(i) > 0 ? <path key={i} d={d} fill="none" stroke={i === 2 && sug > 0 ? C.green : C.slate} strokeOpacity={0.75} strokeWidth={3} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - conn(i))} strokeLinejoin="round" /> : null)}
      {conn(2) >= 1 && extP <= 0 ? <circle cx={cx(68)} cy={y8 + 10} r={6} fill="none" stroke={C.slate} strokeWidth={3} /> : null}
      {extP > 0 ? <path d={ext} fill="none" stroke={C.green} strokeOpacity={0.85} strokeWidth={3} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - extP)} strokeLinejoin="round" /> : null}
      {dashes.map((c, i) => <React.Fragment key={'d' + i}>{box(4, c - 1, c + 2, lit(i), C.blue)}</React.Fragment>)}
      {carets.map((c, i) => <React.Fragment key={'c' + i}>{box(7, c, c + 1, S.ease('three', 8, 30 + i * 8), C.red)}</React.Fragment>)}
      {box(12, plus, plus + 3, sug, C.green)}{box(11, under, under + 1, extP, C.green)}
    </Svg> : null}
    {S.on('three', 60) ? <Lab x={cx(68) + 20} y={y8 - 4} s={22} c={C.slate} o={S.ease('three', 10, 60) * (1 - S.lin('one', 10))}>nothing to match</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0203 Nested
type N = {name: string; children?: N[]};
const VALUE: N = {name: 'ChangeColor', children: [{name: 'Hsv', children: [{name: '0'}, {name: '160'}, {name: '255'}]}]};
const PCX = 1440, PCY = 600, PR = 320;
const useLayouts = () => useMemo(() => {
  const h = () => d3.hierarchy<N>(VALUE, d => d.children).count();
  const t = d3.tree<N>().size([440, 400])(h());
  const p = d3.pack<N>().size([2 * PR, 2 * PR]).padding(d => (d.depth === 0 ? 80 : 30))(h());
  const tn = t.descendants(), pn = p.descendants();
  return tn.map((d, i) => {
    const q = pn[i], tw = Math.max(64, d.data.name.length * 21 + 44);
    return {name: d.data.name, depth: d.depth, par: d.parent ? tn.indexOf(d.parent) : -1,
      tree: {x: PCX - 220 + d.x, y: 330 + d.y, w: tw, h: 64, r: 32},
      pack: {x: PCX - PR + q.x, y: PCY - PR + q.y, w: 2 * q.r, h: 2 * q.r, r: q.r}};
  });
}, []);
/** The arm's pattern, written above the rings; its two layers point down to the rims they reach. */
const PAT_RGB = 'Message::ChangeColor(Color::Rgb(r, g, b))', PAT_HSV = 'Message::ChangeColor(Color::Hsv(h, s, v))';
const PS_ = 26, PC_ = PS_ * ADV, PX_ = PCX - (PAT_HSV.length * PC_) / 2, PY_ = 196;
export const S0203: React.FC = () => {
  const S = useS();
  const L = useLayouts();
  const u = smooth(S.lin('reach', 30));
  const at = (k: number) => { const a = L[k].tree, b = L[k].pack; return {x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), w: lerp(a.w, b.w, u), h: lerp(a.h, b.h, u), r: lerp(a.r, b.r, u)}; };
  const pat = S.ease('pat', 14), val = S.ease('value', 10) * (1 - S.lin('first', 10));
  const first = S.ease('first', 12) * (1 - S.lin('second', 10));
  const fail = S.on('fails') ? Math.max(0, Math.sin(((S.f - S.at('fails')) / 8) * Math.PI)) * (1 - S.lin('fails', 30, 10)) + 0.35 * S.lin('fails', 6) * (1 - S.lin('second', 8)) : 0;
  const second = S.ease('second', 12);
  const seatP = (i: number) => S.ease('second', 12, 14 + i * 5);
  const code = COLOR_DEF + '\n\n' + NESTED_MATCH, CL_ = code.split('\n');
  // the pattern's brackets: arcs on the left and right of a circle
  const brackets = (k: number, col: string, o: number, w = 7) => {
    const n = at(k); if (o <= 0) return null;
    const arc = (a0: number, a1: number) => { const r = n.r + 2; const p0 = [n.x + r * Math.cos(a0), n.y + r * Math.sin(a0)], p1 = [n.x + r * Math.cos(a1), n.y + r * Math.sin(a1)]; return `M${p0[0]},${p0[1]} A${r},${r} 0 0 1 ${p1[0]},${p1[1]}`; };
    return <g opacity={o}><path d={arc(Math.PI * 0.78, Math.PI * 1.22)} stroke={col} strokeWidth={w} fill="none" strokeLinecap="round" /><path d={arc(-Math.PI * 0.22, Math.PI * 0.22)} stroke={col} strokeWidth={w} fill="none" strokeLinecap="round" /></g>;
  };
  const inner = 1, outer = 0;
  const rimCol = (k: number) => k === inner && fail > 0 ? mix(C.gold, C.red, cl01(fail * 2)) : C.gold;
  return (<>
    <H at="nest">Nested</H>
    <CodeLines x={80} y={250} s={24} lines={CL_} o={S.ease('nest', 12)} boxes={[{line: 6, from: 4, to: 45, o: first, color: C.red, dash: true, fill: 0.05}, {line: 7, from: 4, to: 45, o: second, color: C.green}, {line: 0, from: 0, to: 10, o: S.ease('now', 10) * (1 - S.lin('reach', 10)), color: C.teal}]} />
    <Illus x={700} y={212} t="bodies trimmed" o={S.ease('nest', 12)} />
    <Svg>
      {/* tree links, fading as the layout becomes circles */}
      {L.map((n, k) => n.par >= 0 ? <line key={'l' + k} x1={at(n.par).x} y1={at(n.par).y} x2={at(k).x} y2={at(k).y} stroke={C.line} strokeWidth={4} opacity={(1 - u) * S.ease('nest', 14)} /> : null)}
      {L.map((n, k) => { const a = at(k), leaf = n.depth === 2; const fill = leaf ? mix('#3a2c10', C.gold, 0.25 + 0.2 * val) : n.depth === 0 ? '#1f2530' : '#252c38';
        return <rect key={k} x={a.x - a.w / 2} y={a.y - a.h / 2} width={a.w} height={a.h} rx={a.r} fill={fill} fillOpacity={leaf ? 1 : lerp(1, 0.75, u)} stroke={leaf ? C.gold : n.depth === 0 ? C.teal : C.violet} strokeWidth={3} opacity={S.ease('nest', 14, k * 3)} />; })}
      {brackets(outer, rimCol(outer), Math.max(pat * (1 - first) * (1 - second), first, second) * u, 7 + 3 * second)}
      {brackets(inner, rimCol(inner), Math.max(pat * (1 - first) * (1 - second), first, second) * u, 7 + 3 * second)}
      {fail > 0 ? <circle cx={at(inner).x} cy={at(inner).y} r={at(inner).r + 4} fill="none" stroke={C.red} strokeWidth={6} opacity={fail} /> : null}
      {second > 0 ? [outer, inner].map(k => <circle key={'g' + k} cx={at(k).x} cy={at(k).y} r={at(k).r + 3} fill="none" stroke={C.green} strokeWidth={3} opacity={second * 0.8} />) : null}
    </Svg>
    {/* labels: the value's own names inside, numbers in the leaves */}
    {L.map((n, k) => { const a = at(k), leaf = n.depth === 2; const y = leaf ? a.y - 20 - 10 * u : lerp(a.y - 20, a.y - a.r + 18 + (n.depth === 0 ? 0 : 6), u);
      return <div key={'t' + k} style={{position: 'absolute', left: a.x - 150, width: 300, top: y, textAlign: 'center', fontFamily: mono, fontWeight: 700, fontSize: leaf ? 32 : 28, color: leaf ? C.gold : n.depth === 0 ? C.teal : C.violet, opacity: S.ease('nest', 14, k * 3)}}>{n.name}</div>; })}
    {(() => { const o = Math.max(pat * (1 - first) * (1 - second), first, second) * u; if (o <= 0) return null;
      const rgb = first > 0.01 && second < 0.5, t = rgb ? PAT_RGB : PAT_HSV, inCol = rgb ? mix(C.gold, C.red, cl01(fail * 2)) : C.gold;
      const lead = (k: number, c: number, col: string) => { const n = at(k), x = PX_ + c * PC_, dx = x - n.x; const y1 = n.y - Math.sqrt(Math.max(0, n.r * n.r - dx * dx)) - 6;
        return <line x1={x} y1={PY_ + PS_ * 1.3 + 6} x2={x} y2={y1} stroke={col} strokeWidth={3} strokeDasharray="2 7" strokeLinecap="round" />; };
      return <>
        <div style={{position: 'absolute', left: PX_, top: PY_, fontFamily: mono, fontSize: PS_, lineHeight: `${PS_ * 1.3}px`, fontWeight: 700, whiteSpace: 'pre', opacity: o}}>
          <span style={{color: C.gold}}>{t.slice(0, 21)}</span><span style={{color: inCol}}>{t.slice(21, 32)}</span><span style={{color: '#cfd3dc'}}>{t.slice(32, 39)}</span><span style={{color: inCol}}>)</span><span style={{color: C.gold}}>)</span>
        </div>
        <Svg style={{opacity: o}}>{lead(outer, 14.5, C.gold)}{lead(inner, 29.5, inCol)}</Svg>
      </>; })()}
    {['h', 's', 'v'].map((t, i) => { const p = seatP(i), a = at(2 + i); return p > 0 ? <div key={t} style={{position: 'absolute', left: a.x - 22, top: a.y + 26 + (1 - p) * -30, width: 44, height: 36, borderRadius: 9, textAlign: 'center', lineHeight: '36px', fontFamily: mono, fontSize: 26, fontWeight: 700, background: C.gold, color: '#2a1b05', opacity: p}}>{t}</div> : null; })}
    {S.on('first') ? <Lab x={PCX - 400} w={800} center y={PCY + PR + 14} s={24} c={first > 0 ? C.red : C.green} o={Math.max(first, second)}>{second > 0.5 ? 'second arm: fits all the way down' : 'first arm: Rgb inside, but the value holds Hsv'}</Lab> : null}
    <TerminalCard x={80} y={700} w={880} at="prints" cmdAt={S.at('prints', -34)} lines={[{t: HSV_OUT[HSV_OUT.length - 1], at: 'prints', d: 6}]} />
  </>);
};

// ------------------------------------------------------------------ S0204 Mix and match
// the pattern and the value, token by token: each column is as wide as the wider of the two
const PT = ['((', 'feet', ', ', 'inches', '), ', 'Point { ', 'x', ', ', 'y', ' })'];
const VT = ['((', '3', ', ', '10', '), ', 'Point { ', 'x: 3', ', ', 'y: -10', ' })'];
const NUMS = [1, 3, 6, 8];   // the columns that hold names / numbers
export const S0204: React.FC = () => {
  const S = useS();
  const s0 = 32, s1 = 50, c0 = s0 * ADV, c1 = s1 * ADV;
  const lhs = 'let ' + PT.join(''), rhs = VT.join('') + ';';
  const full = lhs + ' = ' + rhs;
  const X0 = 960 - full.length * c0 / 2, Y0 = 330;
  // the aligned layout: column widths in chars
  const cw = PT.map((t, i) => Math.max(t.length, VT[i].length));
  const AW = cw.reduce((a, b) => a + b, 0) * c1, AX = 960 - AW / 2 + 60;
  const colStart = (i: number) => AX + cw.slice(0, i).reduce((a, b) => a + b, 0) * c1;
  const split = smooth(S.lin('so', 26)), spread = smooth(S.lin('so', 26, 20));
  const PY = 420, VY = 610;
  // where each token sits: in the one line (start), or in its aligned column (end)
  const lineX = (side: 0 | 1, i: number) => { const before = side === 0 ? 'let '.length + PT.slice(0, i).join('').length : lhs.length + 3 + VT.slice(0, i).join('').length; return X0 + before * c0; };
  const rise = S.on('four') ? S.f >= S.at('four', 4) ? Math.min(1, (S.f - S.at('four', 4)) / 16) : 0 : 0;
  const riseE = rise * rise * (3 - 2 * rise);
  const tok = (side: 0 | 1, i: number) => {
    const t = side ? VT[i] : PT[i];
    const sz = lerp(s0, s1, spread), cc = sz * ADV;
    const x0 = lineX(side, i), yA = Y0 + (side ? 0 : 0);
    const xB = colStart(i) + (cw[i] - t.length) * c1 / 2, yB = side ? VY : PY;
    const liftX = side ? x0 - split * (lhs.length + 3 - 'let '.length) * c0 : x0;   // the whole value slides under the pattern, unchanged
    const x = lerp(liftX, xB, spread), y = side ? lerp(lerp(yA, yA + 110, split), yB, spread) : lerp(yA, yB, spread);
    const isNum = side === 1 && NUMS.includes(i);
    const numOnly = isNum ? t.replace(/^[xy]: /, '') : t;
    return {t, x, y, sz, cc, isNum, numOnly, pre: isNum ? t.length - numOnly.length : 0};
  };
  const nameBox = S.ease('one', 12);
  return (<>
    <H at="any">Mix and match</H>
    {/* the left side: let + pattern */}
    <div style={{position: 'absolute', left: lerp(X0, AX - 4 * c1, spread), top: lerp(Y0, PY, spread), fontFamily: mono, fontSize: lerp(s0, s1, spread), lineHeight: `${lerp(s0, s1, spread) * LH}px`, fontWeight: 700, color: C.violet}}>let</div>
    {PT.map((_, i) => { const k = tok(0, i), named = NUMS.includes(i); const boxW = cw[i] * c1;
      return <div key={'p' + i} style={{position: 'absolute', left: k.x, top: k.y, fontFamily: mono, fontSize: k.sz, lineHeight: `${k.sz * LH}px`, fontWeight: 700, whiteSpace: 'pre', color: named ? (rise >= 1 ? C.gold : C.text) : i === 5 ? C.teal : '#cfd3dc'}}>
        {named && nameBox > 0 ? <div style={{position: 'absolute', left: -(boxW - k.t.length * k.cc) / 2 - 6, top: -4, width: boxW + 12, height: k.sz * LH + 8 + riseE * (s1 * LH - 6), borderRadius: 12, border: `3px solid ${rgba(C.gold, 0.8 * nameBox)}`, background: rgba(C.gold, 0.08 * nameBox + 0.14 * riseE)}} /> : null}
        <span style={{position: 'relative', textDecoration: i === 5 ? undefined : undefined}}>{i === 5 ? <><span style={{color: C.teal}}>Point</span><span style={{color: '#cfd3dc'}}> {'{'} </span></> : k.t}</span>
      </div>; })}
    {/* the middle: = and ; fade as the line splits */}
    <div style={{position: 'absolute', left: X0 + lhs.length * c0, top: Y0, fontFamily: mono, fontSize: s0, lineHeight: `${s0 * LH}px`, fontWeight: 700, whiteSpace: 'pre', color: '#cfd3dc', opacity: 1 - split}}>{' = '}</div>
    <div style={{position: 'absolute', left: lerp(X0 + (full.length - 1) * c0, colStart(9) + cw[9] * c1, spread), top: lerp(Y0, VY, spread), fontFamily: mono, fontSize: lerp(s0, s1, spread), lineHeight: `${lerp(s0, s1, spread) * LH}px`, fontWeight: 700, color: '#cfd3dc', opacity: 1 - spread}}>;</div>
    {/* the right side: the value, its numbers rising into the names */}
    {VT.map((_, i) => { const k = tok(1, i);
      if (!k.isNum) return <div key={'v' + i} style={{position: 'absolute', left: k.x, top: k.y, fontFamily: mono, fontSize: k.sz, lineHeight: `${k.sz * LH}px`, fontWeight: 700, whiteSpace: 'pre', color: i === 5 ? C.teal : '#cfd3dc', opacity: (1 - 0.55 * spread) * (1 - 0.6 * riseE)}}>{i === 5 ? <><span style={{color: C.teal}}>Point</span> {'{'} </> : k.t}</div>;
      const nx = k.x + k.pre * k.cc, numW = k.numOnly.length * k.cc;
      const tx = colStart(i) + cw[i] * c1 / 2 - numW / 2;
      const nnx = lerp(nx, tx, riseE), ny = lerp(k.y, PY + s1 * LH - 8, riseE);
      return <React.Fragment key={'v' + i}>
        {k.pre ? <div style={{position: 'absolute', left: k.x, top: k.y, fontFamily: mono, fontSize: k.sz, lineHeight: `${k.sz * LH}px`, fontWeight: 700, whiteSpace: 'pre', color: '#cfd3dc', opacity: (1 - 0.55 * spread) * (1 - 0.6 * riseE)}}>{k.t.slice(0, k.pre)}</div> : null}
        <div style={{position: 'absolute', left: nnx, top: ny, fontFamily: mono, fontSize: k.sz, lineHeight: `${k.sz * LH}px`, fontWeight: 700, whiteSpace: 'pre', color: C.gold, textShadow: rise > 0 && rise < 1 ? `0 0 14px ${rgba(C.gold, 0.8)}` : undefined}}>{k.numOnly}</div>
      </React.Fragment>; })}
    {spread > 0 ? <>
      <Lab x={AX - 4 * c1 - 10} y={PY - 40} s={24} c={C.dim} o={spread * (1 - riseE)}>the pattern</Lab>
      <Lab x={AX - 4 * c1 - 10} y={VY - 40} s={24} c={C.dim} o={spread * (1 - riseE)}>the value, bracket under bracket</Lab>
    </> : null}
    {S.on('fi') ? <Lab x={colStart(1) - 10} y={VY + 96} s={26} c={C.gold} o={S.ease('fi', 10)}>from the pair</Lab> : null}
    {S.on('xy') ? <Lab x={colStart(6) - 10} y={VY + 96} s={26} c={C.gold} o={S.ease('xy', 10)}>from the point</Lab> : null}
    <TerminalCard x={960 - 300} y={790} w={600} at="xy" cmdAt={S.at('xy', -34)} lines={[{t: NESTED_OUT[0], at: 'xy', d: 8}]} />
    <Illus x={960 + 316} y={800} t="for example" o={S.ease('xy', 10, 8)} />
  </>);
};
