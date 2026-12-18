// "A first async program".
import React from 'react';
import {C, FONT, H, Svg, useS, rgba, Ring, rnd} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, termGeom, msgGeom, paintRust} from '../rustkit';
import {Lab, Illus, Val, Question, Tick, useGapDim, useAfterGap} from '../motifs';
import {R} from '../palette';
import {Tx, lerp, smooth, clamp01, mono, NEVER, PAPER, INK, INK2, mix, dk, lt, SQL, SQD, Table3, OPENING, Man, Run, PressHand, useUid} from '../world';
import {PT, PT_SHORT, PT_LONG, CHAIN, PREFIX_FORM, LAZY, W_LAZY, LAZY_R, LAZY_AWAIT_R, HELLO_NEW, HELLO_ADD, parse} from '../code';

// ------------------------------------------------------------------ S0401 The plan
/** A web page as a sheet: a bar with its address and greeked lines. */
const Page: React.FC<{x: number; y: number; w: number; h: number; c: string; url?: string; o?: number; fill?: number}> = ({x, y, w, h, c, url, o = 1, fill = 1}) => (
  <g transform={`translate(${x},${y})`} opacity={o}><rect x={6} y={9} width={w} height={h} rx={10} fill="#000" opacity={0.35} /><rect width={w} height={h} rx={10} fill={fill ? PAPER : '#20242d'} stroke={c} strokeWidth={4} /><path d={`M0,10 Q0,0 10,0 H${w - 10} Q${w},0 ${w},10 V34 H0 Z`} fill={c} />
    {[0, 1, 2].map(k => <circle key={k} cx={16 + k * 15} cy={17} r={4.5} fill="#fff" opacity={0.6} />)}{url ? <Tx x={w / 2} y={64} s={22} c={fill ? INK : c} m>{url}</Tx> : null}
    {[0, 1, 2, 3].map(k => <rect key={k} x={18} y={82 + k * 20} width={(w - 36) * [0.9, 0.7, 0.95, 0.5][k]} height={8} rx={4} fill={fill ? '#b7ab8d' : C.line} />)}</g>
);
export const S0401: React.FC = () => {
  const S = useS();
  const c = 92, X = 1084, Y = 222; // the diagram
  const sq = (f: number, r: number): [number, number] => [X + (f + 0.5) * c, Y + (r + 0.5) * c];
  const inn = S.ease('two', 16, -16);
  const tool: [number, number] = [sq(1, 4)[0], sq(1, 4)[1] - c / 2], p1 = sq(6, 1), p2 = sq(6, 6);
  const arrow = (a: [number, number], b: [number, number], q: number, col: string, o: number, dash?: boolean, off = 0) => {
    if (q <= 0) return null; const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy * off, ny = ux * off, s0 = 74, s1 = L - 108, e = lerp(s0, s1, q);
    const P = (d: number): [number, number] => [a[0] + ux * d + nx, a[1] + uy * d + ny], [x0, y0] = P(s0), [x1, y1] = P(Math.max(s0, e - 30)), [hx, hy] = P(e);
    return <g opacity={o}><path d={`M${x0},${y0} L${x1},${y1}`} stroke={col} strokeWidth={17} strokeDasharray={dash ? '22 16' : undefined} /><path d={`M${hx + ux * 14},${hy + uy * 14} L${hx - ux * 30 - uy * 27},${hy - uy * 30 + ux * 27} L${hx - ux * 30 + uy * 27},${hy - uy * 30 - ux * 27} Z`} fill={col} /></g>;
  };
  const go = (d: number) => smooth(S.lin('two', 22, 10 + d)), back = (d: number) => smooth(S.lin('two', 22, 50 + d)), win = S.ease('first', 14);
  const tg = termGeom(0, 0, 29), typed = Math.floor(HELLO_ADD.length * S.lin('trpl', 24, -6));
  const rx = S.ease('reexports', 18);
  return (<>
    <H at={0}>The plan</H>
    <TerminalCard x={100} y={250} w={860} s={29} rows={3} at="tool" d={-10} cmd={HELLO_NEW} lines={[]}>
      {S.on('trpl', -8) ? <div style={{position: 'absolute', left: tg.colX(0), top: tg.lineTop(1), lineHeight: `${tg.lh}px`, fontFamily: mono, fontSize: 29, whiteSpace: 'pre', color: R.termText}}><span style={{color: C.green}}>$ </span>{HELLO_ADD.slice(0, typed)}</div> : null}
    </TerminalCard>
    {S.on('rust') && !S.on('trpl', -4) ? <div style={{position: 'absolute', left: 100, top: 560, opacity: S.ease('rust', 12) * (1 - S.lin('trpl', 8, -12))}}><Lab x={0} y={0} s={30} c={C.text}>from Rust itself:</Lab><div style={{position: 'absolute', left: 0, top: 52, display: 'flex', gap: 18}}><Val t="Future" color={C.teal} /><Val t="async" color={C.violet} /><Val t="await" color={C.violet} /></div></div> : null}
    <Svg>
      {S.on('trpl') ? <g opacity={S.ease('trpl', 14)}>
        <rect x={120} y={570} width={820} height={330} rx={22} fill="#1b1e25" stroke={C.blue} strokeWidth={4} /><Tx x={530} y={628} s={44} m c={C.blue}>trpl</Tx><Tx x={530} y={668} s={26} c={C.dim}>a small teaching crate</Tx>
        {[['futures', C.teal, 0], ['tokio', C.teal, 1]].map(([t, col, k]) => { const q = smooth(S.lin('reexports', 22, (k as number) * 10)); return q > 0 ? <g key={t as string} transform={`translate(${lerp(k ? 1150 : -330, k ? 560 : 160, q)},${lerp(760, 706, q)})`} opacity={Math.min(1, q * 2)}><rect x={5} y={9} width={340} height={150} rx={14} fill="#000" opacity={0.35} /><rect width={340} height={150} rx={14} fill="#28423f" stroke={col as string} strokeWidth={3.5} /><path d="M0,44 H340" stroke={col as string} strokeWidth={2} opacity={0.5} /><rect x={150} y={-3} width={40} height={54} fill="#3e635e" /><Tx x={170} y={108} s={36} m c={C.text}>{t as string}</Tx></g> : null; })}
      </g> : null}
      {inn > 0 ? <g opacity={inn}>
        <rect x={X - 14} y={Y - 14} width={8 * c + 28} height={8 * c + 28} rx={6} fill="#2b2f39" />
        {Array.from({length: 64}, (_, i) => { const f = i % 8, r = Math.floor(i / 8); return <rect key={i} x={X + f * c} y={Y + r * c} width={c} height={c} fill={(f + r) % 2 ? '#434956' : '#565d6d'} />; })}
        <g transform={`translate(${tool[0] - 78},${tool[1] - 56})`}><rect x={5} y={8} width={156} height={112} rx={12} fill="#000" opacity={0.35} /><rect width={156} height={112} rx={12} fill={R.term} stroke={C.slate} strokeWidth={4} /><path d="M0,26 H156" stroke={C.slate} strokeWidth={2} /><path d="M26,50 l22,18 l-22,18" fill="none" stroke={C.green} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /><path d="M62,88 h38" stroke={C.text} strokeWidth={7} strokeLinecap="round" /></g>
        <Page x={p1[0] - 92} y={p1[1] - 88} w={184} h={176} c={C.blue} url="page 1" /><Page x={p2[0] - 92} y={p2[1] - 88} w={184} h={176} c={C.orange} url="page 2" />
        {arrow(tool, p1, go(0), C.blue, 0.85, false, -26)}{arrow(tool, p2, go(8), C.orange, 0.85, false, 26)}
        {arrow(p1, tool, back(0), win > 0 ? mix(C.blue, C.green, win) : C.blue, 0.55 + 0.45 * win, win < 0.5, -26)}{arrow(p2, tool, back(8), C.orange, 0.5, true, 26)}
        {win > 0 ? <g transform={`translate(${tool[0]},${tool[1] + 100}) scale(${S.sp('first', 10)})`}><rect x={-92} y={-30} width={184} height={60} rx={14} fill="#3b2f17" stroke={C.gold} strokeWidth={4} /><Tx x={0} y={11} s={32} c={C.gold}>its title</Tx></g> : null}
      </g> : null}
    </Svg>
    {S.on('two') ? <Lab x={X} y={Y + 8 * c + 28} w={8 * c} center s={30} c={C.text} o={S.ease('two', 12)}>two addresses in, the first title out</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0402 Two waits, not one
const PT3 = PT.split('\n').slice(0, 3).join('\n');
const BODY = ['<html><head>', '<title>Chess o', 'penings</title>', '</head><body>', '…</html>'];
const Post: React.FC<{x: number; y: number; rot: number; t: string; small?: boolean; label?: string; c?: string}> = ({x, y, rot, t, small, label, c = C.blue}) => { const w = small ? 210 : 250, h = small ? 118 : 130; return (
  <g transform={`translate(${x},${y}) rotate(${rot})`}><rect x={-w / 2 + 5} y={-h / 2 + 8} width={w} height={h} rx={5} fill="#000" opacity={0.35} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={5} fill={PAPER} stroke="#b7a780" strokeWidth={2} />
    <rect x={w / 2 - 46} y={-h / 2 + 12} width={34} height={40} fill={mix(PAPER, c, 0.55)} stroke={dk(c, 0.3)} strokeWidth={2} strokeDasharray="5 3" />
    {label ? <Tx x={-w / 2 + 16} y={-h / 2 + 36} s={small ? 26 : 24} a="start" c={small ? INK : INK2}>{label}</Tx> : null}<Tx x={-w / 2 + 16} y={small ? 26 : h / 2 - 22} s={small ? 20 : 25} m a="start" c={INK}>{t}</Tx>
    {small ? <path d={`M${-w / 2 + 16},44 h130`} stroke="#b5a988" strokeWidth={4} /> : <path d={`M${-w / 2 + 16},${-12} h150 M${-w / 2 + 16},6 h110`} stroke="#c9bd9c" strokeWidth={5} />}</g>); };
export const S0402: React.FC = () => {
  const S = useS(); const id = useUid();
  const s = 29, X = 100, Y = 290, g = rustGeom(X, Y, s, 'src/main.rs');
  const DX = 1500, SL = 520; // the door's middle, and its slot
  const out = smooth(S.lin('sends', 34, 0)), outIn = smooth(S.lin('sends', 14, 32));
  const fall = (f0: number, tx: number, ty: number, rot: number, el: (x: number, y: number, r: number) => React.ReactNode, h: number, key: number) => {
    const t = S.f - f0; if (t <= 0) return null; const e = clamp01(t / 12), q = clamp01((t - 10) / 13), y = t < 12 ? lerp(SL - h / 2, SL + h / 2 + 4, e) : lerp(SL + h / 2 + 4, ty, q * q), b = q >= 1 ? -9 * Math.exp(-(t - 23) / 5) * Math.abs(Math.cos((t - 23) / 3)) : 0;
    return <g key={key} clipPath={q <= 0 ? `url(#${id})` : undefined}>{el(lerp(DX, tx, smooth(q)), y + b, rot * smooth(q))}</g>;
  };
  const p0 = S.at('piece', 0), drops = [-6, 2, 8, 16, 24].map(d => p0 + d * 1.0), done = drops[4] + 18;
  const spots: [number, number, number][] = [[1215, 786, -6], [1440, 800, 4], [1665, 786, -3], [1330, 922, 5], [1555, 922, -4]];
  const line1 = S.on('headers', 22), line2 = S.f >= done;
  const ry = line1 ? lerp(g.lineY(1), g.lineY(2), smooth(S.lin('headers', 12, 30))) : S.on('response', -10) ? lerp(g.lineY(0), g.lineY(1), smooth(S.lin('response', 12, -10))) : g.lineY(0);
  const aw = (i: number) => { const L = PT3.split('\n')[i], k = L.indexOf('.await'); return {x: g.colX(k) - 5, y: g.lineTop(i) + 2, w: 6 * g.cw + 10}; };
  const tw = S.on('twice') ? 1 : 0;
  return (<>
    <H at={0}>Two waits, not one</H>
    <RustCard x={X} y={Y} s={s} at="fn" d={-8} title="src/main.rs" code={PT3} w={970}
      hl={[{line: 1, at: 'headers', d: 24, from: 4, to: 41, color: C.green}]} lineAt={[undefined, 'sends', 'text']} />
    {S.on('fn') ? <Lab x={X + 4} y={Y + 254} s={22} o={S.ease('fn', 12)}>the start of the function</Lab> : null}
    <Svg>
      <defs><clipPath id={id}><rect x={DX - 400} y={SL} width={800} height={600} /></clipPath></defs>
      {/* the door and its letter slot, from inside */}
      <path d="M1110,948 H1900" stroke="#4b392c" strokeWidth={6} />
      <rect x={DX - 262} y={208} width={524} height={742} fill="#20160f" /><rect x={DX - 244} y={222} width={488} height={728} fill="#3f5c57" /><rect x={DX - 244} y={222} width={488} height={10} fill="#fff" opacity={0.1} />
      {[[DX - 206, 254, 196, 180], [DX + 10, 254, 196, 180], [DX - 206, 630, 196, 270], [DX + 10, 630, 196, 270]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} rx={4} fill="#35504b" /><path d={`M${x},${y + h} V${y} H${x + w}`} fill="none" stroke="#000" strokeWidth={5} opacity={0.3} /><path d={`M${x},${y + h} H${x + w} V${y}`} fill="none" stroke="#fff" strokeWidth={4} opacity={0.12} /></g>)}
      <rect x={DX - 186} y={SL - 34} width={372} height={66} rx={9} fill="#8a6a2c" /><rect x={DX - 182} y={SL - 31} width={364} height={58} rx={7} fill="#c9a45c" /><rect x={DX - 164} y={SL - 9} width={328} height={17} rx={4} fill="#0d0b09" /><path d={`M${DX - 176},${SL - 26} H${DX + 176}`} stroke="#f4dfa8" strokeWidth={4} />
      {/* the request goes out */}
      {S.on('sends') && outIn < 1 ? <g clipPath={outIn > 0 ? `url(#${id}o)` : undefined}><clipPath id={id + 'o'}><rect x={DX - 400} y={SL} width={800} height={600} /></clipPath><Post x={lerp(700, DX, out)} y={lerp(450, SL + 88, out) - Math.sin(out * Math.PI) * 60 - outIn * 180} rot={lerp(-8, 0, out)} t="/openings" label="please send" /></g> : null}
      {fall(S.at('headers', 0), 1180, 655, -5, (x, y, r) => <Post x={x} y={y} rot={r} t="200 OK" small label="headers" c={C.green} />, 118, 0)}
      {spots.map(([x, y, r], i) => fall(drops[i], x, y, r, (a, b, c) => <Post x={a} y={b} rot={c} t={BODY[i]} label={`body ${i + 1}`} />, 130, i + 1))}
      {S.on('fn', 4) ? <Run x={X - 4} y={ry} s={0.8} /> : null}
      {S.on('response') ? (() => { const a = aw(1), p = S.ease('response', 12); return <rect x={a.x} y={a.y} width={a.w * p} height={g.lh - 4} rx={7} fill={rgba(C.violet, 0.2 + 0.15 * tw)} stroke={C.violet} strokeWidth={tw ? 3.5 : 0} />; })() : null}
      {S.on('text') ? (() => { const a = aw(2), p = S.ease('text', 12); return <rect x={a.x} y={a.y} width={a.w * p} height={g.lh - 4} rx={7} fill={rgba(C.violet, 0.2 + 0.15 * tw)} stroke={C.violet} strokeWidth={tw ? 3.5 : 0} />; })() : null}
      {line2 ? <rect x={g.colX(4) - 6} y={g.lineTop(2)} width={(46 - 4) * g.cw * clamp01((S.f - done) / 8)} height={g.lh} rx={6} fill={rgba(C.green, 0.18)} /> : null}
    </Svg>
    {line1 ? <Tick x={X + 915} y={g.lineTop(1) + 2} at="headers" d={26} s={38} /> : null}{line2 ? <div style={{position: 'absolute', left: X + 915, top: g.lineTop(2) + 2, fontFamily: FONT, fontSize: 38, fontWeight: 900, color: C.green, lineHeight: 1}}>✓</div> : null}
    {tw ? <div style={{position: 'absolute', left: X, top: 620, width: 970}}>
      <Lab x={0} y={0} s={34} c={line1 ? C.green : C.violet} o={S.ease('twice', 12)}>1. the headers: the reply has begun</Lab><Lab x={0} y={58} s={34} c={line2 ? C.green : C.violet} o={S.ease('twice', 12, 8)}>2. the body: the reply is complete</Lab></div> : null}
    {tw ? <Illus x={X} y={760} o={S.ease('twice', 12)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0403 Finding the title
type Nd = {t: string; x: number; y: number; p?: number; on?: boolean; lv: number};
const TREE: Nd[] = [{t: 'html', x: 400, y: 40, lv: 0, on: true}, {t: 'head', x: 210, y: 170, p: 0, lv: 1, on: true}, {t: 'body', x: 610, y: 170, p: 0, lv: 1}, {t: 'meta', x: 70, y: 300, p: 1, lv: 2}, {t: 'title', x: 270, y: 300, p: 1, lv: 2, on: true}, {t: 'h1', x: 490, y: 300, p: 2, lv: 2}, {t: 'p', x: 620, y: 300, p: 2, lv: 2}, {t: 'p', x: 740, y: 300, p: 2, lv: 2}];
const Tree: React.FC<{grow: number; pick: number; leaf: number; noTitle?: boolean; miss?: number}> = ({grow, pick, leaf, noTitle, miss = 0}) => (
  <g>{TREE.map((n, i) => { if (n.p === undefined || (noTitle && n.t === 'title')) return null; const a = TREE[n.p], q = clamp01(grow * 3 - n.lv + 0.6), d = n.on ? 0 : clamp01(pick * 3 - n.lv + 0.4); return q > 0 ? <path key={i} d={`M${a.x},${a.y + 26} C${a.x},${a.y + 80} ${n.x},${n.y - 80} ${n.x},${lerp(a.y, n.y, q) - 26}`} fill="none" stroke={n.on && pick > 0 ? mix(C.slate, C.gold, pick) : mix(C.slate, C.line, d)} strokeWidth={n.on && pick > 0.4 ? 6 : 4} opacity={q * (1 - 0.5 * d)} /> : null; })}
    {TREE.map((n, i) => { if (noTitle && n.t === 'title') return null; const q = clamp01(grow * 3 - n.lv + 0.3), d = n.on ? 0 : clamp01(pick * 3 - n.lv + 0.4), w = Math.max(84, n.t.length * 22 + 44); return q > 0 ? <g key={i} transform={`translate(${n.x},${n.y + d * 8}) scale(${0.5 + 0.5 * q})`} opacity={q * (1 - 0.6 * d)}><rect x={-w / 2} y={-28} width={w} height={56} rx={12} fill={n.on && pick > 0.3 ? '#3b2f17' : '#262b35'} stroke={n.on && pick > 0.3 ? C.gold : mix(C.blue, C.line, d)} strokeWidth={3.5} /><Tx x={0} y={11} s={31} m c={n.on && pick > 0.3 ? C.gold : mix(C.text, C.dim, d)}>{n.t}</Tx></g> : null; })}
    {leaf > 0 ? <g opacity={Math.min(1, leaf * 1.5)}><path d={`M270,328 V${lerp(328, 388, leaf)}`} stroke={C.gold} strokeWidth={6} /><g transform={`translate(270,${lerp(380, 424, leaf)})`}><rect x={-165} y={-32} width={330} height={64} rx={14} fill="#3b2f17" stroke={C.gold} strokeWidth={4} /><Tx x={0} y={11} s={33} c={C.gold}>Chess openings</Tx></g></g> : null}
    {noTitle && miss > 0 ? <g opacity={miss}><path d="M210,196 C210,250 270,220 270,280" fill="none" stroke={C.gold} strokeWidth={6} strokeDasharray="5 12" strokeLinecap="round" /></g> : null}
  </g>
);
export const S0403: React.FC = () => {
  const S = useS();
  const s = 27, X = 100, Y = 270, g = rustGeom(X, Y, s);
  const sq = smooth(S.lin('parse', 20, -44)), open = smooth(S.lin('parse', 18, 4)), grow = S.lin('parse', 36, 10), pick = S.lin('first', 30, 0), leaf = S.on('inside') ? S.ease('inside', 20) : 0;
  const up = smooth(S.lin('none', 24, -8)), no = S.on('none') ? S.ease('none', 30, 4) : 0;
  const PX = 1020, sc = lerp(1, 0.72, up);
  return (<>
    <H at={0}>Finding the title</H>
    <RustCard x={X} y={Y} s={s} at={0} code={PT} w={880} dimLines={[{lines: [1, 2], at: 'parse'}]}
      hl={[{line: 3, at: 'parse', from: 4, to: 32, color: C.blue, out: 'first'}, {line: 4, at: 'first', from: 8, to: 30, color: C.blue, out: 'inside'}, {line: 5, at: 'inside', from: 8, to: 40, color: C.blue, out: 'none'}, {line: 0, at: 'option', from: 34, to: 48, color: C.teal}]} />
    <Svg>
      {/* the cards become a page; the page becomes a tree */}
      {grow < 0.35 ? <g opacity={1 - smooth(S.lin('parse', 10, 12))}>
        {sq < 1 ? BODY.map((t, i) => <Post key={i} x={lerp([1200, 1420, 1650, 1300, 1560][i], 1430, sq)} y={lerp([420, 450, 420, 590, 600][i], 360 + i * 84, sq)} rot={lerp([-7, 4, -3, 5, -5][i], 0, sq)} t={t} label={sq > 0.6 ? '' : `body ${i + 1}`} />) : null}
        {sq >= 1 ? <g transform={`translate(1430,530) scale(${lerp(1, 1.04, open)})`}><rect x={-206} y={-246} width={412} height={508} rx={8} fill="#000" opacity={0.35} /><rect x={-210} y={-254} width={412} height={508} rx={8} fill={PAPER} />{BODY.map((t, i) => <Tx key={i} x={-176} y={-190 + i * 92} s={35} m a="start" c={INK}>{t}</Tx>)}</g> : null}
      </g> : null}
      {grow > 0 ? <g transform={`translate(${PX},${lerp(330, 236, up)}) scale(${sc})`}><Tree grow={grow} pick={pick} leaf={leaf} /></g> : null}
      {up > 0 ? <g transform={`translate(${PX},${636}) scale(0.72)`} opacity={smooth(S.lin('none', 18))}><Tree grow={1} pick={1} leaf={0} noTitle miss={no} /></g> : null}
      {no > 0.5 ? <g transform={`translate(${PX + 270 * 0.72},${636 + 320 * 0.72}) scale(${S.sp('none', 20)})`}><rect x={-72} y={-30} width={144} height={60} rx={12} fill="#18302f" stroke={C.teal} strokeWidth={4} /><Tx x={0} y={11} s={34} m c={C.teal}>None</Tx></g> : null}
      {S.on('option') ? <g opacity={S.ease('option', 14)}><rect x={PX + 400} y={507} width={424} height={66} rx={12} fill="#18302f" stroke={C.teal} strokeWidth={4} /><text x={PX + 612} y={551} textAnchor="middle" fontFamily={mono} fontSize={30} fontWeight={700} fill={C.teal}>Some(<tspan fill={C.gold}>"Chess openings"</tspan>)</text><path d={`M${PX + 270 * 0.72 + 124},${541} H${PX + 388}`} stroke={C.teal} strokeWidth={4} strokeDasharray="4 10" strokeLinecap="round" /></g> : null}
    </Svg>
    <Illus x={1680} y={196} o={S.ease('parse', 12)} />
    {S.on('option') ? <Lab x={X} y={Y + 350} s={32} c={C.teal} o={S.ease('option', 12)}><span style={{fontFamily: mono}}>Option&lt;String&gt;</span><span style={{color: C.text}}>: some title, or none</span></Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0404 No await (pause)
export const S0404: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.06), after = useAfterGap();
  const s = 25, X = 100, Y = 232, g = rustGeom(X, Y, s), L = LAZY.split('\n');
  const aw = S.on('until') ? Math.floor(6 * S.lin('until', 14, 6)) : 0;
  const code = L.map((l, i) => i === 7 ? l.replace('greet()', 'greet()' + '.await'.slice(0, aw)) : l).join('\n');
  const TX = 1080, TY = 232, tg = termGeom(TX, TY, 28), out = parse(LAZY_R), all = parse(LAZY_AWAIT_R);
  const ins = S.on('until', 40) ? smooth(S.lin('until', 14, 40)) : 0;
  const set = S.on('makes', 10) ? S.sp('makes', 10, {damping: 14}) : 0, mv = S.lin('until', 16, 22), flag = S.on('until', 44) ? S.sp('until', 44, {damping: 11}) : 0;
  const men: Man[] = OPENING.map(m => m.k === 'P' && m.w && m.f === 4 ? {...m, to: [4, 4] as [number, number], p: mv} : m);
  // the cursor: before, then greet(), and on past it
  const c1 = smooth(S.lin('ans', 12)), c2 = smooth(S.lin('ans', 12, 14)), m0 = smooth(S.lin('makes', 10, -8)), m1 = smooth(S.lin('makes', 14, 46));
  const ry = S.on('makes', -8) ? lerp(lerp(g.lineY(8), g.lineY(7), m0), g.lineY(8), m1) : lerp(lerp(g.lineY(5), g.lineY(6), c1), g.lineY(8), c2);
  const t = (r: number, txt: string, f0: number, c: string = R.termText, o = 1) => S.f >= f0 ? <div style={{position: 'absolute', left: tg.colX(0), top: tg.lineTop(r), lineHeight: `${tg.lh}px`, fontFamily: mono, fontSize: 28, whiteSpace: 'pre', color: c, opacity: clamp01((S.f - f0) / 6) * o}}>{txt}</div> : null;
  const gx = g.colX(L[7].indexOf('greet')), warnO = S.ease('warn', 10) * (1 - S.lin('until', 10));
  const row = (cue: string, y: number, who: string, what: string, c: string) => S.on(cue) ? <div style={{position: 'absolute', left: X + 10, top: y, opacity: S.ease(cue, 12), fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}><span style={{display: 'inline-block', width: 220, color: c}}>{who}</span>{what}</div> : null;
  return (<>
    <div style={{opacity: dim}}><H at={0}>No await</H></div>
    <RustCard x={X} y={Y} s={s} at="prog" d={-8} code={code} w={900} hl={[{line: 7, at: 'no', from: 8, to: 16, color: C.gold, out: 'ans'}, {line: 0, at: 'greet', from: 0, to: 18, color: C.violet, out: 'no'}]} />
    <div style={{opacity: dim}}>
      <Illus x={X + 748} y={Y - 42} t="for example" o={S.ease('prog', 12)} />
      <TerminalCard x={TX} y={TY} w={740} s={28} rows={4} at="prog" d={6} cmdAt="prog" cmd="cargo run" lines={[]} />
      {after > 0 ? <>{t(1, out[0].t, S.at('ans', 6))}{t(2 + ins, out[1].t, S.at('ans', 26))}{ins > 0 ? <div style={{opacity: ins, transform: `translateX(${(1 - ins) * 60}px)`}}>{t(2, all[1].t, S.at('until', 40), C.green)}</div> : null}</> : null}
      {S.on('ans') && !S.on('makes') ? <Lab x={TX + 420} y={tg.lineTop(2) + 4} s={28} c={C.gold} o={S.ease('ans', 10, 44)}>no hello</Lab> : null}
    </div>
    <Svg>
      {after > 0 && S.on('ans', -4) ? <Run x={X - 2} y={ry} s={0.8} /> : null}
      {set > 0 ? <g transform={`translate(0,${(1 - set) * -90})`} opacity={Math.min(1, set * 1.5)}>
        <Table3 x={1470} y={890} w={460} men={men} c={C.blue} flag={flag} legs={false} />
      </g> : null}
      {set > 0.2 ? <path d={`M${gx + 8 * g.cw + 100 + (aw ? 60 : 0)},${g.lineY(7)} C1060,${g.lineY(7) + 10} 1060,640 1170,770`} fill="none" stroke={C.blue} strokeWidth={5} strokeDasharray="4 13" strokeLinecap="round" opacity={S.ease('makes', 14, 8)} /> : null}
      {S.on('warn') ? <path d={Array.from({length: 13}, (_, i) => `${i ? 'L' : 'M'}${gx + i * 7 * g.cw / 12},${g.lineTop(8) - 5 + (i % 2 ? 5 : 0)}`).join(' ')} fill="none" stroke={C.gold} strokeWidth={3.5} strokeDasharray="200 200" strokeDashoffset={200 * (1 - S.ease('warn', 14))} opacity={1 - S.lin('until', 10)} /> : null}
    </Svg>
    {S.on('makes', 12) ? <Lab x={1180} y={960} w={580} center s={30} c={flag > 0.5 ? C.green : C.blue} o={S.ease('makes', 12, 12)}>{flag > 0.5 ? 'awaited: the game begins' : S.on('lazy') ? 'a future: made, and left alone' : 'a future'}</Lab> : null}
    {warnO > 0 ? <div style={{opacity: warnO}}><CompilerMessage text={W_LAZY} x={X} y={Y + 474} s={21} at="warn" d={4} stagger={3} /></div> : null}
    {warnO > 0 && S.on('warn', 20) ? <Lab x={X + 700} y={Y + 474 + 268} s={20} o={warnO}>output trimmed</Lab> : null}
    {row('until', 776, 'an iterator', 'waits until you ask', C.teal)}{row('until', 832, 'a future', 'waits until you await', C.blue)}{row('spawn', 888, 'a thread', 'starts as soon as you spawn it', C.orange)}
    <Question at="q" y={770} x={100} w={900}>What comes out?</Question>
    <Ring x={1480} y={700} r={84} />
  </>);
};

// ------------------------------------------------------------------ S0405 It goes at the end
export const S0405: React.FC = () => {
  const S = useS();
  const s = 58, cw = s * 0.6, RUST = CHAIN.slice(CHAIN.indexOf('trpl'), -1);
  const X1 = 960 - PREFIX_FORM.length * cw / 2, X2 = 960 - RUST.length * cw / 2, Y1 = 440, Y2 = 790;
  // order of reading the prefix form: get(url), the inner await, .text(), the outer await
  const mid = (a: string, n = 0, w = a.length) => { let i = -1; for (let k = 0; k <= n; k++) i = PREFIX_FORM.indexOf(a, i + 1); return X1 + (i + w / 2) * cw; };
  const st = [mid('get(url)'), mid('await', 1), mid('.text()'), mid('await', 0)];
  const tot = S.at('get') - S.at('odd') - 20, seg = tot / 4;
  const f = S.f - S.at('odd', 4);
  const hop = (k: number) => smooth((f - (k + 1) * seg + 16) / 22); // move from st[k] to st[k + 1]
  let fx = st[0] - 190 * (1 - smooth(f / 14)), fy = 0; [0, 1, 2].forEach(k => { fx = lerp(fx, st[k + 1], hop(k)); fy -= Math.sin(hop(k) * Math.PI) * [96, 150, 220][k]; });
  const arc = (k: number) => { const q = hop(k); if (q <= 0) return null; const n = 40, m = Math.ceil(n * q), h = [96, 150, 220][k]; return <path key={k} d={Array.from({length: m + 1}, (_, i) => { const t = Math.min(q, i / n); return `${i ? 'L' : 'M'}${lerp(st[k], st[k + 1], t)},${Y1 - 52 - Math.sin(t * Math.PI) * h}`; }).join(' ')} fill="none" stroke={C.gold} strokeWidth={6} strokeLinecap="round" opacity={0.9} />; };
  const lp = (k: number) => { const t0 = k === 0 ? 2 : (k) * seg + 4, q = clamp01((f - t0) / 16); if (q <= 0) return null; const w = [8, 5, 7, 5][k] * cw / 2; return <ellipse key={'l' + k} cx={st[k]} cy={Y1 + 4} rx={w + 10} ry={46} fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray={`${4 * (w + 60)} 2000`} strokeDashoffset={4 * (w + 60) * (1 - q)} opacity={0.75} />; };
  const line = smooth(S.lin('left', S.f > 0 ? 34 : 34, -6)), g2 = S.ease('get', 10);
  const hand1 = S.on('odd') && !S.on('get', 6), hand2 = S.on('get');
  const painted = (t: string, x: number, y: number, dimmed?: boolean, o = 1) => <div style={{position: 'absolute', left: x, top: y - s * 0.75, lineHeight: `${s * 1.5}px`, fontFamily: mono, fontSize: s, fontWeight: 500, whiteSpace: 'pre', color: dimmed ? C.slate : C.text, opacity: o}}>{dimmed ? t : paintRust(t)}</div>;
  const num = (k: number) => { const t0 = k * seg + 6; return f > t0 ? <g key={'n' + k} transform={`translate(${st[k]},${Y1 + 84}) scale(${clamp01((f - t0) / 8)})`}><circle r={24} fill={C.gold} /><Tx x={0} y={10} s={28} c={C.bg}>{k + 1}</Tx></g> : null; };
  return (<>
    <H at={0}>It goes at the end</H>
    {S.on('front') ? <>{painted(PREFIX_FORM, X1, Y1, true, S.ease('front', 12))}<Illus x={X1 + PREFIX_FORM.length * cw + 30} y={Y1 - 18} t="not Rust" o={S.ease('front', 12)} /></> : null}
    {S.on('after') ? painted(RUST, X2, Y2, false, S.ease('after', 14) * (S.on('odd') && !S.on('get') ? 1 - 0.65 * S.lin('odd', 10) : 0.35 + 0.65 * Math.max(g2, S.on('odd') ? 0 : 1))) : null}
    <Svg>
      {S.on('odd') ? <g opacity={S.on('get') ? 0.62 : 1}>{[0, 1, 2].map(arc)}{[0, 1, 2, 3].map(lp)}{[0, 1, 2, 3].map(num)}</g> : null}
      {hand1 ? <g opacity={S.ease('odd', 8) * (1 - S.lin('get', 8, -4))}><circle cx={fx} cy={Y1 - 52 + fy} r={17} fill={C.gold} /><circle cx={fx - 5} cy={Y1 - 57 + fy} r={6} fill="#fff" opacity={0.6} /></g> : null}
      {S.on('get') ? ['get', '.await', 'text', '.await'].map((w, k) => { const i = k === 3 ? RUST.lastIndexOf('.await') : k === 1 ? RUST.indexOf('.await') : RUST.indexOf(w); const d = k * 13; const p = S.ease('get', 10, d); return p > 0 ? <rect key={k} x={X2 + i * cw - 4} y={Y2 - 44} width={(w.length * cw + 8) * p} height={88} rx={9} fill={rgba(k % 2 ? C.violet : C.blue, 0.2)} /> : null; }) : null}
      {line > 0 ? <path d={`M${X2},${Y2 + 64} H${X2 + RUST.length * cw * line}`} stroke={C.green} strokeWidth={9} strokeLinecap="round" /> : null}
      {hand2 ? <g opacity={S.ease('get', 10)}><circle cx={X2 + RUST.length * cw * line} cy={Y2 + 64} r={17} fill={C.green} /><circle cx={X2 + RUST.length * cw * line - 5} cy={Y2 + 59} r={6} fill="#fff" opacity={0.6} /></g> : null}
    </Svg>
    {S.on('odd') ? <Lab x={X1} y={Y1 + 124} w={PREFIX_FORM.length * cw} center s={30} c={C.gold} o={S.ease('odd', 12) }>start in the middle, and jump about</Lab> : null}
    {S.on('left') ? <Lab x={X2 - 10} y={Y2 - 112} s={30} c={C.green} o={S.ease('left', 12)}>left to right</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0406 What the compiler makes of it
export const S0406: React.FC = () => {
  const S = useS();
  const s = 28, cw = s * 0.6, lh = s * 1.5, X = 100, Y = 330, px = X + 32, py = Y + 22;
  const A = PT_SHORT.split('\n'), B = PT_LONG.split('\n');
  const lift = smooth(S.lin('ordinary', 22, 0)), ret = smooth(S.lin('returns', 24, 6)), body = smooth(S.lin('moves', 26, 0)), down = smooth(S.lin('moves', 24, 22)), mv = S.ease('move', 14), link = S.ease('along', 26, 4);
  const nL = lerp(A.length, B.length, body);
  const pc = (key: string, t: string, col: number, ln: number, o = 1, extra: React.CSSProperties = {}) => <div key={key} style={{position: 'absolute', left: px + col * cw, top: py + ln * lh, lineHeight: `${lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: C.text, opacity: o, ...extra}}>{paintRust(t)}</div>;
  const OPT = 'Option<String>', IMP = 'impl Future<Output = ', sig = 'fn page_title(url: &str) -> ';
  const shift = -6 * smooth(S.lin('ordinary', 16, 16));
  const c0 = 6 + shift + sig.length, cOpt = c0 + IMP.length * ret;
  const ul = (col: number, n: number, ln: number, o: number) => o > 0 ? <path d={`M${px + col * cw},${py + (ln + 1) * lh - 4} h${n * cw}`} stroke={C.gold} strokeWidth={3} opacity={0.55 * o} /> : null;
  const end = S.ease('along', 16, 20);
  const asyncY = lerp(lerp(0, -2.35, lift), 1, down), asyncX = lerp(0, 4, down);
  const uSig = px + (sig.indexOf('url')) * cw, uBody = px + (B[2].indexOf('url)')) * cw;
  const note = (cue: string, d: number, ln: number, t: React.ReactNode, c: string) => S.on(cue, d) ? <Lab x={1330} y={py + ln * lh + 2} s={30} c={c} o={S.ease(cue, 12, d)}>{t}</Lab> : null;
  return (<>
    <H at={0}>What async on a function means</H>
    <div style={{position: 'absolute', left: X, top: Y, width: 1200, height: 44 + nL * lh, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', boxSizing: 'border-box'}} />
    {pc('sig', sig, 6 + shift, 0)}
    {ret > 0 ? <>{pc('imp', IMP, c0 - (1 - ret) * 5, 0, ret)}{pc('gt', '>', cOpt + OPT.length + (1 - ret) * 5, 0, ret)}</> : null}
    {pc('opt', OPT, cOpt, 0)}{pc('br', ' {', cOpt + OPT.length + ret, 0)}
    {A.slice(1, 5).map((l, i) => pc('b' + i, l, 4 * body, i + 1 + body))}
    {pc('end', '}', 0, lerp(5, 7, body))}
    {body > 0 ? <>{pc('open', '{', 4 + 6 + 5 * mv, 1, clamp01(body * 2 - 1))}{pc('shut', '    }', 0, 6, clamp01(body * 2 - 1))}</> : null}
    {mv > 0 ? pc('move', 'move', 10 + (1 - mv) * 4, 1, mv) : null}
    {pc('async', 'async', asyncX, asyncY, 1, lift > 0.05 && down < 0.95 ? {filter: 'drop-shadow(0 12px 10px rgba(0,0,0,0.5))'} : {})}
    <Svg>
      {lift > 0 && down < 1 ? <path d={`M${px - 10},${py + (asyncY + 1) * lh - 2} h${5 * cw + 20}`} stroke={C.violet} strokeWidth={4} opacity={lift * (1 - down)} /> : null}
      {ul(sig.length, IMP.length, 0, end)}{ul(sig.length + IMP.length + OPT.length, 1, 0, end)}{ul(4, 10, 1, end)}
      {/* braces round the body */}
      {body > 0.5 ? <path d={`M${px + 4 * cw + 6},${py + 2 * lh + 4} V${py + 6 * lh - 4}`} stroke={C.violet} strokeWidth={3} strokeDasharray={`${4 * lh} ${4 * lh}`} strokeDashoffset={4 * lh * (1 - S.ease('moves', 20, 16))} opacity={0.55} /> : null}
      {link > 0 ? <g><rect x={uSig - 4} y={py + 4} width={3 * cw + 8} height={lh - 8} rx={6} fill="none" stroke={C.gold} strokeWidth={3.5} /><path d={`M${uSig + 1.5 * cw},${py + lh - 4} C${uSig + 1.5 * cw},${py + 1.9 * lh} ${uBody + 1.5 * cw},${py + 1.1 * lh} ${uBody + 1.5 * cw},${py + 2 * lh + 2}`} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="420 420" strokeDashoffset={420 * (1 - link)} />{link > 0.9 ? <rect x={uBody - 4} y={py + 2 * lh + 4} width={3 * cw + 8} height={lh - 8} rx={6} fill="none" stroke={C.gold} strokeWidth={3.5} /> : null}</g> : null}
    </Svg>
    {note('ordinary', 10, 0, 'an ordinary function', C.text)}{note('returns', 16, 1, <span style={{color: C.teal}}>returns a future</span>, C.teal)}{note('moves', 26, 3, <span style={{color: C.violet}}>the body, inside the future</span>, C.violet)}{note('along', 24, 5, 'url goes along with it', C.gold)}
  </>);
};
void [NEVER, lt, SQL, SQD, msgGeom, rnd];
