// Chapters 0 and 1: opening; the two teaching languages.
import React from 'react';
import {mirror} from '@remotion/effects/mirror';
import {duotone} from '@remotion/effects/duotone';
import {C, FONT, MONO, In, H, Svg, Ring, rgba, useS, interpolate, CL} from '../kit';
import {Fx, Illus, W, Lst, lY, lX, cw, LH, lstH, pw, Lb, M, Note, Term, StatusKey, Pen, PenCorner, INK, TEACH, YEL, AMB, PAPER, PINK, lerp, clamp01, mix} from './_shared';

// ================================================================ S0001 A mannequin changing outfits
const JACKET = 'M110,20 L150,6 Q190,44 230,6 L270,20 L372,96 L340,166 L325,150 L325,350 L55,350 L55,150 L40,166 L8,96 Z';
const Outfit: React.FC<{kind: 'ml' | 'c' | 'py' | 'cfg' | 'old'; fade?: number}> = ({kind, fade = 0}) => {
  const edge = {ml: W.proved, c: TEACH, py: YEL, cfg: C.violet, old: AMB}[kind];
  const lines: Record<string, [string, any][]> = {
    ml: [['let find v a', 'whyml'], ['  requires { … }', 'whyml'], ['  ensures { … }', 'whyml'], ['= …', 'whyml']],
    c: [['int find(…)', 'c'], ['//@ requires …', 'c'], ['//@ ensures …', 'c'], ['{ … }', 'c']],
    py: [['def find(v, a):', 'py'], ['  #@ ensures …', 'py'], ['  #@ invariant …', 'py'], ['  return -1', 'py']],
    old: [['use import …', 'old'], ["'L: x := !x", 'old'], ['loop … end', 'old']],
    cfg: [],
  };
  const col = kind === 'ml' && fade > 0 ? mix(W.proved, AMB, fade) : edge;
  const show = kind === 'ml' && fade > 0.5 ? lines.old : lines[kind];
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 380, height: 360, color: C.text}}>
      <svg viewBox="0 0 380 360" width={380} height={360} style={{position: 'absolute', overflow: 'visible'}}>
        {kind === 'cfg' ? (
          <g>
            <path d={JACKET} fill={rgba('#b08cff', 0.1)} stroke={edge} strokeWidth={3} strokeDasharray="9 8" />
            {[[190, 92, 100, 140], [190, 92, 285, 165], [100, 140, 190, 235], [285, 165, 190, 235], [190, 235, 110, 315], [190, 235, 275, 315], [275, 315, 285, 165]].map(([a, b, c, d], i) => (
              <line key={i} x1={a} y1={b} x2={c} y2={d} stroke={edge} strokeWidth={4} />))}
            {[[190, 92, 'L'], [100, 140, ''], [285, 165, ''], [190, 235, 'L1'], [110, 315, ''], [275, 315, 'L2']].map(([a, b, t], i) => (
              <g key={i}><rect x={+a - 34} y={+b - 22} width={68} height={44} rx={8} fill="#241b44" stroke={edge} strokeWidth={3} /><text x={+a} y={+b + 9} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={700} fill={C.text}>{t}</text></g>))}
          </g>
        ) : (
          <g>
            <path d={JACKET} fill={mix(W.code, '#3a2c12', kind === 'ml' ? fade : 0)} stroke={col} strokeWidth={5} strokeLinejoin="round" />
            <path d="M150,6 Q190,44 230,6" fill="none" stroke={col} strokeWidth={5} />
            {kind === 'c' ? <line x1={66} y1={150} x2={66} y2={336} stroke={W.proved} strokeWidth={3} strokeDasharray="7 6" /> : null}
          </g>
        )}
      </svg>
      {show.map(([t, l], i) => <div key={i} style={{position: 'absolute', left: 74, top: 150 + i * 44, fontFamily: MONO, fontSize: 25, whiteSpace: 'pre', color: C.text}}>{pw(t.replace(/^ +/, ''), l)}</div>)}
    </div>
  );
};
export const S0001: React.FC = () => {
  const S = useS();
  const MX = 770, MY = 338, RY = 300; // garment left/top on the mannequin; on the rail
  const slot = {c: 70, py: 440, cfg: 1100, ml: 1470};
  // one garment's path: in from above, on the mannequin, then along to its place on the rail
  const pos = (k: 'c' | 'py' | 'cfg', inC: string, outC: string) => {
    const a = S.ease(inC, 20, 6), b = S.ease(outC, 22);
    return {x: lerp(MX, slot[k], b), y: lerp(lerp(MY - 130, MY, a), RY, b) - Math.sin(Math.PI * b) * 26, o: S.lin(inC, 8, 6), lab: S.lin('way', 12, 8)};
  };
  const c = pos('c', 'c', 'py'), py = pos('py', 'py', 'cfg'), cfg = pos('cfg', 'cfg', 'old');
  const m1 = S.ease('c', 22), m2 = S.ease('old', 22, 16), m3 = S.ease('way', 22);
  const mt = S.on('way') ? m3 : S.on('old') ? 1 - m2 : m1;
  const ml = {x: lerp(MX, slot.ml, mt), y: lerp(MY, RY, mt), o: S.lin('mann', 10)};
  const fade = S.ease('old', 18, 2);
  const lab = (t: string, x: number, col: string, i: number) => <Lb key={t} at="way" d={10 + i * 5} x={x} y={690} w={380} center s={32} c={col} wt={800}>{t}</Lb>;
  return (
    <>
      <H color={W.proved}>Not every program starts as WhyML</H>
      <Svg>
        <line x1={60} y1={282} x2={1860} y2={282} stroke="#7d88a6" strokeWidth={10} strokeLinecap="round" opacity={S.lin(0, 12)} />
        {/* the mannequin */}
        <g opacity={S.lin('mann', 10)}>
          <rect x={948} y={690} width={24} height={240} fill="#6d4a2a" />
          <path d="M850,960 Q960,900 1070,960 Z" fill="#5b3b22" />
          <path d="M880,372 Q960,340 1040,372 Q1064,470 1030,540 Q1052,640 1036,700 L884,700 Q868,640 890,540 Q856,470 880,372 Z" fill="#cbb48c" stroke="#8d744c" strokeWidth={5} />
          <rect x={942} y={322} width={36} height={40} rx={8} fill="#cbb48c" stroke="#8d744c" strokeWidth={4} />
          <circle cx={960} cy={316} r={16} fill="#8d744c" />
          <line x1={960} y1={372} x2={960} y2={696} stroke="#a58d63" strokeWidth={3} strokeDasharray="8 8" />
        </g>
        {/* hangers */}
        {[[c, 'py', slot.c], [py, 'cfg', slot.py], [cfg, 'old', slot.cfg], [ml, 'c', slot.ml]].map(([g, k, sx]: any, i) => {
          const near = Math.abs(g.x - sx) < 40; return near ? <path key={i} d={`M${g.x + 190},${g.y + 18} L${g.x + 190},${282} q14,-14 0,-22`} fill="none" stroke={C.slate} strokeWidth={5} /> : null;
        })}
      </Svg>
      {([['ml', ml], ['c', c], ['py', py], ['cfg', cfg]] as any[]).map(([k, g]) => (
        <div key={k} style={{position: 'absolute', left: g.x, top: g.y, opacity: g.o, color: C.text}}><Outfit kind={k} fade={k === 'ml' ? fade : 0} /></div>
      ))}
      <In at="mann" d={6} x={876} y={790} from="pop">
        <div style={{width: 168, textAlign: 'center', background: PAPER, color: PINK, borderRadius: 8, fontFamily: MONO, fontWeight: 700, fontSize: 36, padding: '6px 0', border: '3px solid #a58d63'}}>find</div>
      </In>
      {lab('in C', slot.c, TEACH, 0)}{lab('in Python', slot.py, YEL, 1)}{lab('a graph of gotos', slot.cfg, C.violet, 2)}{lab('older WhyML', slot.ml, AMB, 3)}
      <Lb at="way" d={34} x={1180} y={800} w={640} s={34} c={C.slate} wt={600}>the same function, four outfits</Lb>
      <Illus x={100} y={960} at="mann" d={8} />
    </>
  );
};

// ================================================================ S0002 Title: the four-colour click pen
export const S0002: React.FC = () => {
  const S = useS();
  const cues = ['t1', 't2', 't3', 't4'];
  const press = cues.map((k, i) => S.ease(k, 9, 2) * (i < 3 ? 1 - S.ease(cues[i + 1], 8) : 1));
  const sub = ['micro-C, micro-Python', 'MLCFG: WhyML with labelled blocks and gotos', 'doc · pp · show · wc', 'reading code written before today’s syntax'];
  return (
    <>
      <In at={0} x={0} y={90} w={1920} from="down"><div style={{textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 124, lineHeight: 1.05, color: C.text}}>Not Only WhyML</div></In>
      <Lb at={0} d={8} x={0} y={232} w={1920} center s={40} c={W.proved} wt={700}>the other ways into Why3</Lb>
      <div style={{opacity: S.lin(0, 12), color: C.text}}><Pen x={330} y={330} k={1} press={press} /></div>
      {INK.map((q, i) => {
        const p = S.ease(cues[i], 16, 8), y = 356 + i * 138;
        return (
          <React.Fragment key={i}>
            <Svg><path d={`M640,${y + 42} q22,-40 44,0 t44,0 t44,0`} fill="none" stroke={q.c} strokeWidth={12} strokeLinecap="round" strokeDasharray="220 220" strokeDashoffset={220 * (1 - p)} opacity={p > 0 ? 1 : 0} /></Svg>
            <Lb at={cues[i]} d={10} x={820} y={y} s={50} c={q.c} wt={800}>{q.name}</Lb>
            <Lb at={cues[i]} d={16} x={820} y={y + 66} s={31} c={C.slate} wt={500}>{sub[i]}</Lb>
          </React.Fragment>
        );
      })}
      <StatusKey x={100} y={966} at={0} d={14} />
    </>
  );
};

// ================================================================ S0101 A flame test, suffix by suffix
const SFX = [
  {f: '.mlw', t: 'WhyML', c: '#e9edf8'}, {f: '.c', t: 'micro-C', c: '#5b9dff'}, {f: '.py', t: 'micro-Python', c: '#ffd24d'},
  {f: '.mlcfg', t: 'MLCFG', c: '#b08cff'}, {f: '.coma', t: 'Coma: Continuation Machine', c: '#5fe08a'},
];
const flame = (cx: number, by: number, s: number, f: number) => {
  const w = 6 * Math.sin(f / 5), v = 5 * Math.sin(f / 3.7 + 1);
  return `M${cx - 70 * s},${by} Q${cx - 98 * s},${by - 110 * s} ${cx - 34 * s + w},${by - 190 * s} Q${cx - 26 * s},${by - 130 * s} ${cx + w},${by - 300 * s + v} Q${cx + 36 * s},${by - 170 * s} ${cx + 44 * s - w},${by - 200 * s} Q${cx + 96 * s},${by - 100 * s} ${cx + 70 * s},${by} Z`;
};
export const S0101: React.FC = () => {
  const S = useS();
  const order = ['c', 'py', 'cfg', 'coma'];
  let cur = 0; order.forEach((k, i) => { if (S.on(k)) cur = i + 1; });
  const fc = SFX[cur].c, name = cur === 0 ? 'find.c' : 'find' + SFX[cur].f;
  const dip = cur === 0 ? 0 : S.ease(order[cur - 1], 12);
  const low = S.on('tiny') ? 0.75 : 1;
  const bx = 430, by = 800;
  const t1 = S.ease('tiny', 18), t2 = S.ease('tiny', 18, 10);
  return (
    <>
      <PenCorner tab={0} />
      <H color={TEACH}>The suffix decides</H>
      <Svg>
        <g opacity={S.lin('suffix', 10)}>
          <path d={flame(bx, by, 1.15 * low, S.f)} fill={rgba(fc, 0.85)} />
          <path d={flame(bx, by, 0.62 * low, S.f + 9)} fill={cur === 0 ? '#ffffff' : mix(fc.startsWith('#') ? fc : '#ffffff', '#ffffff', 0.55)} opacity={0.85} />
          <rect x={bx - 46} y={by} width={92} height={130} rx={8} fill="#7d88a6" /><rect x={bx - 62} y={by - 10} width={124} height={26} rx={8} fill="#a7b0c8" />
          <path d={`M${bx - 150},${by + 158} L${bx - 100},${by + 126} L${bx + 100},${by + 126} L${bx + 150},${by + 158} Z`} fill="#5c6685" />
          <path d={`M${bx - 290},${by - 150 - (1 - dip) * 70} L${bx - 120},${by - 270 + (1 - dip) * -70}`} stroke="#c9cfdf" strokeWidth={7} strokeLinecap="round" />
        </g>
      </Svg>
      <div style={{position: 'absolute', left: bx - 125, top: by - 330 - (1 - dip) * 90, width: 250, height: 88, lineHeight: '84px', boxSizing: 'border-box', borderRadius: 12, background: W.code, border: `4px solid ${cur ? fc : C.slate}`, textAlign: 'center',
        fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text, opacity: S.lin('suffix', 10), boxShadow: cur ? `0 0 40px ${rgba(fc, 0.5)}` : undefined}}>{name}</div>
      {SFX.map((r, i) => {
        const on = i === 0 ? S.on('suffix', 16) : S.on(order[i - 1], 8);
        const lit = i === cur && cur > 0 && !S.on('tiny');
        const y = 250 + i * 84;
        return (
          <div key={r.f} style={{position: 'absolute', left: 900, top: y, width: 920, height: 74, boxSizing: 'border-box', borderRadius: 14, display: 'flex', alignItems: 'center', gap: 22, padding: '0 24px', opacity: S.lin('suffix', 10, 4 + i * 3),
            background: lit ? rgba(r.c, 0.2) : rgba(C.panel, 0.85), border: `2px solid ${on ? rgba(r.c, 0.8) : C.line}`, color: C.text}}>
            <svg width={34} height={48} viewBox="-100 -310 200 315"><path d={flame(0, 0, 1, 0)} fill={r.c} /></svg>
            <span style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, width: 170}}>{r.f}</span>
            <span style={{fontFamily: FONT, fontSize: 33, fontWeight: 700, color: r.c, opacity: on ? (i === 0 ? S.lin('suffix', 10, 16) : S.lin(order[i - 1], 10, 8)) : 0, whiteSpace: 'nowrap'}}>{r.t}</span>
          </div>
        );
      })}
      <Svg>
        {[[1080, t1, 'C', 'micro-C', TEACH], [1560, t2, 'Python 3', 'micro-Python', YEL]].map(([cx, p, a, b, col]: any) => p > 0 ? (
          <g key={a} opacity={p}>
            <circle cx={cx} cy={808} r={122 * (0.7 + 0.3 * p)} fill={rgba(col, 0.07)} stroke={col} strokeWidth={4} />
            <text x={cx} y={742} textAnchor="middle" fontFamily={FONT} fontSize={32} fontWeight={700} fill={C.text}>{a}</text>
            <circle cx={cx} cy={812} r={30} fill={col} />
            <text x={cx} y={876} textAnchor="middle" fontFamily={FONT} fontSize={25} fontWeight={800} fill={col}>{b}</text>
          </g>
        ) : null)}
      </Svg>
      <Lb at="tiny" d={16} x={1216} y={770} w={210} center s={26} c={C.slate} wt={500}>tiny subsets, for teaching</Lb>
      <Lb at="com" x={950} y={948} w={260} center s={36} mono c={W.proved} wt={700}>//@   /*@</Lb>
      <Lb at="com" d={8} x={1430} y={948} w={260} center s={36} mono c={W.proved} wt={700}>#@</Lb>
      <Lb at="com" d={14} x={1210} y={952} w={220} center s={26} c={C.dim} wt={500}>specification in</Lb>
      <Illus x={100} y={236} at="suffix" d={6} />
    </>
  );
};

// ================================================================ S0102 micro-C under a polarizing filter
export const C_FIND = `int find(int v, int a[], int n)
//@ requires n == length(a);
//@ ensures result == -1 -> occurrence(v, a) == 0;
//@ ensures result != -1 -> 0 <= result && result < n && a[result] == v;
{
  for (int i = 0; i < n; i++) {
    //@ invariant 0 <= i && i <= n && forall j. 0 <= j && j < i -> a[j] != v;
    //@ variant n - i;
    if (a[i] == v) return i;
  }
  return -1;
}`;
export const PY_FIND = `def find(v: int, a: list[int]) -> int:
    #@ ensures result == -1 -> occurrence(v, a) == 0
    #@ ensures result != -1 -> 0 <= result and result < len(a) and a[result] == v
    for i in range(0, len(a)):
        #@ invariant forall j. 0 <= j and j < i -> a[j] != v
        if a[i] == v:
            return i
    return -1`;
const CA = {x: 130, y: 256, s: 28, w: 1390};
export const S0102: React.FC = () => {
  const S = useS();
  const turn = S.ease('comp', 24) - S.ease('back', 22);
  const g = S.ease('place', 14) - S.ease('comp', 12, -24);
  const gapH = g * 2 * CA.s * LH;
  const ann = new Set([2, 3, 4, 7, 8]);
  const lines = C_FIND.split('\n');
  const word = (ln: number, w: string, p: number) => {
    const t = lines[ln - 1], i = t.indexOf(w);
    return <span style={{color: W.proved, fontWeight: 600}}>{t.slice(0, i)}<span style={{borderRadius: 6, boxShadow: `0 0 0 ${3 * p}px ${C.gold}`, background: rgba(C.gold, 0.18 * p)}}>{w}</span>{t.slice(i + w.length)}</span>;
  };
  const DX = 1692, DY = 470;
  const annCol = (ln: number, node: React.ReactNode) => <span style={{filter: `grayscale(${turn})`}}>{node}</span>;
  const nodes: Record<number, React.ReactNode> = {};
  for (const n of ann) nodes[n] = annCol(n, n === 2 ? word(2, 'length', S.lin('len', 10)) : n === 3 ? word(3, 'occurrence', S.lin('occ', 10)) : pw(lines[n - 1], 'c'));
  const gy = lY(CA.y, 5, CA.s, true);
  const shade = turn;
  return (
    <>
      <H color={TEACH}>A function in micro-C</H>
      <In at="card" x={CA.x} y={CA.y} w={CA.w} from="up">
        <Lst code={C_FIND} lang="c" s={CA.s} w={CA.w} edge={TEACH} title="find.c" tag="illustration; compiled and tested" nodes={nodes} gap={{6: gapH}} op={i => (ann.has(i) ? 1 - 0.72 * shade : 1)} />
      </In>
      {/* the ghost copy of the loop annotations, above the for line */}
      {g > 0.4 ? <div style={{position: 'absolute', left: CA.x + 6, top: gy, width: CA.w - 10, height: gapH, opacity: (g - 0.4) / 0.6 * 0.6, color: C.text}}>
        {['  ' + lines[6].trim(), '  ' + lines[7].trim()].map(t => <div key={t} style={{fontFamily: MONO, fontSize: CA.s, lineHeight: `${CA.s * LH}px`, whiteSpace: 'pre', paddingLeft: 26, color: W.proved, fontWeight: 600}}>{t}</div>)}
        <div style={{position: 'absolute', inset: '0 16px 0 40px', border: `2px dashed ${rgba(W.proved, 0.8)}`, borderRadius: 8}} />
      </div> : null}
      {/* bracket on lines 2-4 */}
      <Svg>
        {S.on('between') ? <path d={`M${CA.x - 12},${lY(CA.y, 1, CA.s, true) + 4} h-18 v${3 * CA.s * LH - 8} h18`} fill="none" stroke={C.gold} strokeWidth={5} opacity={S.lin('between', 10) * (1 - S.lin('place', 10))} /> : null}
        {/* the filter's grain lies over the card, and turns with the dial */}
        <defs>
          <clipPath id="cardclip"><rect x={CA.x} y={CA.y} width={CA.w} height={lstH(12, CA.s, true) + gapH} rx={16} /></clipPath>
          <pattern id="grain" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform={`rotate(${90 * turn})`}><line x1={0} y1={7} x2={14} y2={7} stroke="#bcd0ff" strokeWidth={2} /></pattern>
        </defs>
        <g opacity={S.lin('card', 12, 8)}>
          <rect x={CA.x} y={CA.y} width={CA.w} height={700} fill="url(#grain)" opacity={0.09} clipPath="url(#cardclip)" />
          <circle cx={DX} cy={DY} r={120} fill={rgba('#9db8ff', 0.1)} />
          <circle cx={DX} cy={DY} r={120} fill="url(#grain)" opacity={0.75} />
          <circle cx={DX} cy={DY} r={126} fill="none" stroke="#c9cfdf" strokeWidth={14} />
          <g transform={`rotate(${90 * turn} ${DX} ${DY})`}><rect x={DX - 10} y={DY - 158} width={20} height={44} rx={6} fill={C.gold} /></g>
        </g>
      </Svg>
      <Lb at="card" d={10} x={DX - 150} y={DY + 150} w={300} center s={26} c={C.dim} wt={500}>polarizing filter</Lb>
      <In at="card" d={10} x={DX - 170} y={DY + 190} w={340} from="fade">
        <div style={{textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 32, color: turn > 0.5 ? C.slate : W.proved}}>{turn > 0.5 ? 'the compiler’s view' : 'Why3’s view'}</div>
      </In>
      <Term at="between" d={8} x={130} y={892} word="annotation comment" c={W.proved}><M>//@ …</M> or <M>/*@ …</M> : a comment that Why3 reads</Term>
      <Note at="place" d={10} x={130} y={960}>loop annotations: before the block, or first thing inside it; both are allowed</Note>
    </>
  );
};

// ================================================================ S0103 Six steamer baskets
const BSK: {k: string; t: string; items: string[]; h: number}[] = [
  {k: 'types', t: 'types', h: 78, items: ['int x', 'int x[]', 'int', 'void']},
  {k: 'stmt', t: 'statements', h: 132, items: ['if', 'else', 'while', 'for', 'break', 'return', 'int x;', 'int x[e];', '= += -= *= /=', '++ --', '+ - * / %', '== != < <= > >=', '&& || !', 'a[i]', 'f(e)']},
  {k: 'ann', t: 'in-code annotations', h: 78, items: ['//@ label L;', '//@ assert t;', '//@ assume t;', '//@ check t;']},
  {k: 'logic', t: 'logic, after //@', h: 132, items: ['function int f(…);', 'function int f(…) = t;', 'predicate p(…);', 'predicate p(…) = t;', 'axiom a: t;', 'lemma l: t;', 'goal g: t;']},
  {k: 'terms', t: 'terms', h: 132, items: ['old(t)', 'at(t, L)', 't[i <- v]', 'forall x, y[]. t', 'exists x. t', '-> <-> && || !', 'if t then t else t', 'let x = t in t']},
  {k: 'built', t: 'built-ins', h: 78, items: ['scanf("%d", &x)', 'printf("…%d…", e)', 'rand()', 'length(a)', 'occurrence(v, a)']},
];
export const S0103: React.FC = () => {
  const S = useS();
  let y = 228;
  return (
    <>
      <H color={TEACH}>The rest of micro-C</H>
      {BSK.map((b, bi) => {
        const top = y; y += b.h + 10;
        const lift = S.ease(b.k, 16), o = S.lin('stack', 8, bi * 3);
        return (
          <React.Fragment key={b.k}>
            {/* basket with its lid */}
            <svg width={330} height={b.h + 60} viewBox={`0 -46 330 ${b.h + 60}`} style={{position: 'absolute', left: 90, top: top - 46, overflow: 'visible', opacity: o}}>
              <rect x={6} y={10} width={318} height={b.h - 12} rx={16} fill="#b98f55" stroke="#6e4f27" strokeWidth={4} />
              <rect x={6} y={b.h - 20} width={318} height={12} fill="#8a6537" /><rect x={6} y={16} width={318} height={8} fill="#8a6537" />
              <g transform={`translate(${-lift * 20},${-lift * 22}) rotate(${-lift * 10} 10 10)`} opacity={1 - clamp01(lift * 1.6 - 0.6)}>
                <path d="M2,14 Q165,-34 328,14 Z" fill="#d9b679" stroke="#6e4f27" strokeWidth={4} /><circle cx={165} cy={-13} r={8} fill="#6e4f27" />
              </g>
              <text x={165} y={b.h / 2 + 13} textAnchor="middle" fontFamily={FONT} fontSize={28} fontWeight={800} fill="#2b1b08">{b.t}</text>
            </svg>
            <div style={{position: 'absolute', left: 440, top: top + 2, width: 1400, height: b.h - 4, display: 'flex', flexWrap: 'wrap', gap: '8px 12px', alignContent: 'center', color: C.text}}>
              {b.items.map((t, i) => {
                const a = S.sp(b.k, 6 + i * 2); if (!S.on(b.k, 6 + i * 2)) return null;
                const amber = t.startsWith('printf') && S.on('count'), only = t.startsWith('function') && S.on('only');
                return (
                  <div key={t} style={{height: 50, lineHeight: '46px', boxSizing: 'border-box', padding: '0 18px', borderRadius: 25, background: '#f4ead6', border: `3px solid ${amber ? AMB : only ? TEACH : '#cdb894'}`, fontFamily: MONO, fontSize: b.k === 'built' ? 24 : 25, fontWeight: 700,
                    color: '#241a10', whiteSpace: 'pre', transform: `translateX(${(1 - a) * -60}px) scale(${0.8 + 0.2 * a})`, opacity: Math.min(1, a * 1.5)}}>{t}</div>
                );
              })}
              {b.k === 'logic' && S.on('only') ? <div style={{height: 50, lineHeight: '50px', fontFamily: FONT, fontWeight: 800, fontSize: 26, color: TEACH, opacity: S.lin('only', 10)}}>functions: int only</div> : null}
              {b.k === 'built' && S.on('count') ? <div style={{height: 50, lineHeight: '50px', fontFamily: FONT, fontWeight: 800, fontSize: 26, color: AMB, opacity: S.lin('count', 10), whiteSpace: 'nowrap'}}>count unchecked</div> : null}
            </div>
          </React.Fragment>
        );
      })}
      <Svg><rect x={70} y={920} width={1780} height={8} rx={4} fill="#6e4f27" opacity={S.lin('stack', 10)} /></Svg>
      <In at="inc" x={96} y={944} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 22, color: C.text, whiteSpace: 'nowrap'}}>
          <span style={{height: 50, lineHeight: '46px', boxSizing: 'border-box', padding: '0 18px', borderRadius: 25, background: '#f4ead6', border: '3px solid #cdb894', fontFamily: MONO, fontSize: 25, fontWeight: 700, color: '#241a10'}}>#include &lt;stdio.h&gt;</span>
          <span style={{fontFamily: FONT, fontSize: 28, color: C.slate}}>skipped by Why3, needed by the compiler</span>
        </div>
      </In>
      <Lb at="built" d={30} x={1290} y={952} s={25} c={C.dim} wt={500}><M c={C.slate}>rand()</M>: 0 to RAND_MAX, inclusive</Lb>
      <Illus x={1640} y={150} at="stack" />
    </>
  );
};

// ================================================================ S0104 micro-Python as the reflection (mirror)
const MC = {x: 100, y: 222, s: 24, w: 1270};
const MCH = Math.ceil(lstH(12, MC.s));
export const S0104: React.FC = () => {
  const S = useS();
  const mOn = S.on('mirror', 4) && !S.on('mirror', 62);
  const py = PY_FIND.split('\n');
  const shown = S.lin('mirror', 40, 28) * py.length;
  const pyY = MC.y + MCH + 16;
  const key = S.on('novar') ? 'novar' : S.on('hints') ? 'hints' : S.on('under') ? 'under' : '';
  const hlP = key === 'under' ? [2, 3, 5] : key === 'hints' ? [1] : key === 'novar' && !S.on('words') ? [4] : S.on('words') && !S.on('run') ? [3] : [];
  const R = 1410, RW = 420;
  const row = (k: string, y: number, head: React.ReactNode, sub: React.ReactNode) => (
    <In at={k} x={R} y={y} w={RW} from="right"><div style={{borderLeft: `5px solid ${YEL}`, paddingLeft: 18, color: C.text}}>
      <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: YEL}}>{head}</div><div style={{fontFamily: FONT, fontSize: 26, color: C.slate, lineHeight: 1.25, marginTop: 4}}>{sub}</div></div></In>
  );
  return (
    <>
      <H color={TEACH}>The same function in micro-Python</H>
      {/* the micro-C card, and, through the mirror, its reflection */}
      {mOn ? (
        <Fx x={MC.x} y={MC.y} w={MC.w} h={848} effects={[mirror({direction: 'vertical', position: 1 - (MCH + 8) / 848, invert: true})]}>
          <Lst code={C_FIND} lang="c" s={MC.s} w={MC.w} edge={TEACH} style={{boxShadow: 'none', fontFamily: MONO}} />
        </Fx>
      ) : <div style={{position: 'absolute', left: MC.x, top: MC.y, opacity: S.lin(0, 8)}}><Lst code={C_FIND} lang="c" s={MC.s} w={MC.w} edge={TEACH} hl={S.on('novar') ? [8] : []} hlColor={AMB} /></div>}
      <Svg><line x1={60} y1={MC.y + MCH + 8} x2={1372} y2={MC.y + MCH + 8} stroke="#dfe8ff" strokeWidth={4} opacity={0.85 * S.lin('mirror', 10)} /></Svg>
      {S.on('mirror', 24) ? (
        <div style={{position: 'absolute', left: MC.x, top: pyY, width: MC.w, opacity: S.lin('mirror', 14, 24), color: C.text}}>
          <Lst code={PY_FIND} lang="py" s={MC.s} w={MC.w} edge={YEL} op={i => clamp01(shown - i + 1)} hl={hlP} hlColor={YEL} />
        </div>
      ) : null}
      {row('under', 232, '#@ …', <>under <M>def</M>, or first in a loop body</>)}
      {row('hints', 352, "int  list[int]  'a", 'types from Python’s own hints')}
      {row('novar', 472, 'range(0, len(a))', <>no variant: the lit C line above has no partner here</>)}
      {row('words', 622, 'and  or  not  len', 'in the terms too')}
      <In at="run" x={R} y={742} w={RW} from="up">
        <Lst lang="py" s={25} edge={C.slate} w={RW} title="python3" code={'>>> find(3, [1, 3, 3])\n1'} op={i => (i === 2 ? S.lin('run', 4, 22) : 1)} />
      </In>
      <Illus x={R} y={930} at="mirror" d={30} t="illustration; run and tested" />
    </>
  );
};

// ================================================================ S0105 Pause: who reads this line?
const QL: [string, any, string][] = [['#include <stdio.h>', 'c', 'C'], ['//@ variant n - i;', 'c', 'C'], ['from random import randint', 'py', 'Python'], ['if a[i] == v:', 'py', 'Python']];
const TICKS: [boolean, boolean][] = [[true, false], [false, true], [true, false], [true, true]];
const Quiz: React.FC<{tick?: (row: number) => number; x?: number; y?: number}> = ({tick, x = 150, y = 300}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 1330, color: C.text}}>
    <div style={{position: 'absolute', left: 746, top: 12, width: 312, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 30, whiteSpace: 'nowrap', color: C.slate, lineHeight: 1.15}}>compiler / interpreter</div>
    <div style={{position: 'absolute', left: 1080, top: 10, width: 200, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 30, color: W.proved}}>Why3</div>
    {QL.map(([t, l, n], i) => {
      const p = tick ? tick(i) : 0;
      return (
        <div key={i} style={{position: 'absolute', left: 0, top: 80 + i * 128}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 720, height: 96, lineHeight: '92px', boxSizing: 'border-box', borderRadius: 14, background: W.code, border: `2px solid ${W.codeEdge}`, borderLeft: `6px solid ${l === 'c' ? TEACH : YEL}`, paddingLeft: 26,
            fontFamily: MONO, fontSize: 36, whiteSpace: 'pre', color: C.text}}>{pw(t, l)}</div>
          <div style={{position: 'absolute', left: 600, top: 32, width: 100, textAlign: 'right', fontFamily: FONT, fontSize: 24, color: C.dim}}>{n}</div>
          {[864, 1142].map((bx, j) => (
            <div key={j} style={{position: 'absolute', left: bx, top: 10, width: 76, height: 76, boxSizing: 'border-box', borderRadius: 12, border: `4px solid ${C.slate}`, textAlign: 'center', lineHeight: '66px', fontFamily: FONT, fontWeight: 800, fontSize: 60,
              color: j ? W.proved : '#8fb4ff'}}><span style={{display: 'inline-block', opacity: TICKS[i][j] ? p : 0, transform: `scale(${0.6 + 0.4 * p})`}}>✓</span></div>
          ))}
        </div>
      );
    })}
  </div>
);
export const S0105: React.FC = () => (
  <>
    <H color={TEACH}>Who reads this line?</H>
    <In at={0} x={0} y={0} from="fade"><Quiz /></In>
    <Illus x={150} y={930} />
    <Ring x={1660} y={540} />
  </>
);

// ================================================================ S0106 Answer: two inks (duotone)
const FA: [string, 'm' | 'w' | 'b'][] = [['#include <stdio.h>', 'm'], ['int find(int v, int a[], int n)', 'b'], ['//@ requires …   //@ ensures …', 'w'], ['{ for (int i = 0; i < n; i++) {', 'b'], ['    //@ invariant …', 'w'], ['    //@ variant n - i;', 'w'], ['    if (a[i] == v) return i;', 'b'], ['  } return -1; }', 'b']];
const FB: [string, 'm' | 'w' | 'b'][] = [['from random import randint', 'm'], ['def find(v: int, a: list[int]):', 'b'], ['    #@ ensures …', 'w'], ['    for i in range(0, len(a)):', 'b'], ['        #@ invariant …', 'w'], ['        if a[i] == v:', 'b'], ['            return i', 'b'], ['    return -1', 'b']];
export const S0106: React.FC = () => {
  const S = useS();
  const keys = ['inc', 'var', 'imp', 'if'];
  const gone = S.lin('trick', 12), inP = S.ease('trick', 18, 6), ink = S.on('trick', 34);
  const FW = 800, RH = 62, GAP = 60, FX = 130, FY = 296;
  const band = (k: 'm' | 'w' | 'b') => (
    <><div style={{position: 'absolute', inset: 0, background: k === 'w' ? '#b9b9b9' : '#3c3c3c'}} />{k === 'b' ? <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: '38%', background: '#b9b9b9'}} /> : null}</>
  );
  return (
    <>
      <H color={TEACH}>One file, two readers</H>
      {gone < 1 ? <div style={{opacity: 1 - gone, color: C.text}}><Quiz tick={i => S.ease(keys[i], 10, 8)} />
        <Lb at="inc" d={30} x={1500} y={390} w={340} s={27} c={C.slate} wt={500}>skipped by Why3, so calls to <M>printf</M> still compile</Lb>
        <Lb at="var" d={30} x={1500} y={524} w={340} s={27} c={C.slate} wt={500}>comment to one, specification to the other</Lb>
        <Lb at="imp" d={30} x={1500} y={652} w={340} s={27} c={C.slate} wt={500}>the include’s twin: Why3 ignores it</Lb>
        <Lb at="if" d={16} x={1500} y={798} w={340} s={27} c={C.slate} wt={500}>shared</Lb></div> : null}
      {S.on('trick', 6) ? (
        <div style={{position: 'absolute', left: 0, top: (1 - inP) * 120, width: 1920, height: 1080, color: C.text}}>
          {/* the bands are inked by duotone; the text lies over them */}
          <Fx x={FX} y={FY} w={2 * FW + GAP} h={8 * RH} effects={ink ? [duotone({darkColor: '#2f4f86', lightColor: '#2c8050', threshold: 0.5})] : []}>
            {[FA, FB].map((F, j) => F.map(([, k], i) => <div key={j + '-' + i} style={{position: 'absolute', left: j * (FW + GAP), top: i * RH, width: FW, height: RH - 5}}>{band(k)}</div>))}
          </Fx>
          {[FA, FB].map((F, j) => (
            <React.Fragment key={j}>
              <div style={{position: 'absolute', left: FX + j * (FW + GAP), top: FY - 46, width: FW, fontFamily: MONO, fontSize: 26, color: j ? YEL : TEACH, fontWeight: 700}}>{j ? 'find.py' : 'find.c'}<span style={{float: 'right', fontFamily: FONT, fontStyle: 'italic', fontSize: 24, color: C.dim, fontWeight: 500}}>shortened</span></div>
              {F.map(([t], i) => <div key={i} style={{position: 'absolute', left: FX + j * (FW + GAP) + 22, top: FY + i * RH, lineHeight: `${RH - 5}px`, fontFamily: MONO, fontSize: 29, fontWeight: 700, whiteSpace: 'pre', color: '#ffffff', textShadow: '0 1px 4px rgba(0,0,0,0.9)'}}>{t}</div>)}
            </React.Fragment>
          ))}
        </div>
      ) : null}
      {[['#2f4f86', null, 'read by the compiler or interpreter'], ['#2c8050', null, 'read by Why3'], ['#2f4f86', '#2c8050', 'read by both']].map(([a, b, t], i) => (
        <In key={i} at="trick" d={40 + i * 6} x={130 + [0, 660, 1010][i]} y={850} from="up">
          <div style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>
            <div style={{width: 60, height: 42, borderRadius: 6, background: `linear-gradient(180deg, ${a} 62%, ${b ?? a} 62%)`}} />{t}
          </div>
        </In>
      ))}
      <Illus x={130} y={950} at={0} />
    </>
  );
};

// ================================================================ S0107 An advent calendar for a fixed-size list
export const S0107: React.FC = () => {
  const S = useS();
  const LIST: [string, string[]][] = [['const', ['#@ constant']], ['func', ['#@ function']], ['top', ['top-level statements']], ['expr', ['elif', '//  %', '[e, …]', 'e if c else e']], ['byso', ['by', 'so']], ['built', ['pow', 'len', 'int(input())', 'range(l, u)', 'randint(l, u)']]];
  const vals = [4, 1, 5, 8, 2, 6];
  const DX = 1010, DY = 300, DW = 118, GX = 14;
  const open = S.ease('size', 14, 6), swap = S.ease('size', 14, 24);
  const glue = S.ease('app', 14), fall = S.ease('app', 22, 22);
  return (
    <>
      <H color={TEACH}>The rest of micro-Python</H>
      {LIST.map(([k, ts], i) => (
        <In key={k} at={k} x={100} y={[236, 304, 372, 440, 508, 576][i]} w={820} from="left">
          <div style={{display: 'flex', gap: 12, color: C.text}}>
            {ts.map(t => <span key={t} style={{height: 54, lineHeight: '50px', boxSizing: 'border-box', padding: '0 16px', borderRadius: 10, background: W.code, border: `2px solid ${rgba(YEL, 0.5)}`, fontFamily: k === 'top' ? FONT : MONO, fontSize: 24, fontWeight: 600, whiteSpace: 'pre', color: t.startsWith('#@') ? W.proved : C.text}}>{t}</span>)}
            {k === 'func' ? <span style={{lineHeight: '54px', fontFamily: FONT, fontSize: 26, color: C.slate, whiteSpace: 'nowrap'}}>above a <M>def</M>: usable in specifications</span> : k === 'byso' ? <span style={{lineHeight: '54px', fontFamily: FONT, fontSize: 26, color: C.slate, whiteSpace: 'nowrap'}}>in terms</span> : null}
          </div>
        </In>
      ))}
      {/* the calendar */}
      <div style={{position: 'absolute', left: DX - 24, top: DY - 68, width: 6 * (DW + GX) + 34, height: 292, borderRadius: 16, background: '#7a2533', border: '4px solid #d9b679', opacity: S.lin('const', 14), color: C.text}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 12, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 30, color: '#ffe9b8'}}>a: list[int]</div>
        {vals.map((v, i) => {
          const o = i === 2 ? open : 0;
          return (
            <div key={i} style={{position: 'absolute', left: 20 + i * (DW + GX), top: 64, width: DW, height: 200, perspective: 500}}>
              <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: '#f4ead6', textAlign: 'center', lineHeight: '200px', fontFamily: MONO, fontSize: 60, fontWeight: 700, color: '#241a10', overflow: 'hidden'}}>
                {i === 2 ? <><span style={{position: 'absolute', left: 0, right: 0, top: -swap * 200}}>{v}</span><span style={{position: 'absolute', left: 0, right: 0, top: 200 - swap * 200, color: '#a3192e'}}>7</span></> : null}
              </div>
              <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: '#2f6b4a', border: '3px solid #d9b679', boxSizing: 'border-box', transformOrigin: 'left', transform: `rotateY(${-112 * o}deg)`, textAlign: 'center', lineHeight: '190px', fontFamily: FONT, fontWeight: 800, fontSize: 56, color: '#ffe9b8'}}>{o > 0.75 ? '' : i}</div>
            </div>
          );
        })}
      </div>
      <Lb at="size" d={6} x={DX} y={544} s={30} mono c={C.text}>a[2] = 7 <span style={{color: W.proved}}>✓</span></Lb>
      {S.on('app') ? (
        <div style={{position: 'absolute', left: lerp(1790, 1800, glue), top: lerp(560, 364, glue) + fall * 260, width: DW * 0.9, height: 180, borderRadius: 8, background: '#2f6b4a', border: '3px dashed #d9b679', boxSizing: 'border-box', transform: `rotate(${fall * 38}deg)`, opacity: 1 - S.lin('app', 14, 34),
          textAlign: 'center', lineHeight: '170px', fontFamily: FONT, fontWeight: 800, fontSize: 56, color: '#ffe9b8'}}>6</div>
      ) : null}
      <Lb at="app" d={4} x={1300} y={544} s={30} mono c={C.text}>a.append(9) <span style={{color: W.invalid}}>✗</span></Lb>
      <Lb at="app" d={26} x={DX} y={590} s={28} c={AMB} wt={700}>fixed size: a list is modelled as an array</Lb>
      {/* the two notes that disagree */}
      <In at="caution" x={130} y={712} w={790} from="up">
        <div style={{boxSizing: 'border-box', height: 170, background: PAPER, color: PINK, borderRadius: 8, padding: '22px 28px', transform: 'rotate(-1deg)', boxShadow: '0 12px 30px rgba(0,0,0,0.5)'}}>
          <div style={{fontFamily: FONT, fontSize: 26, color: '#6a573a', fontWeight: 700}}>the grammar <span style={{color: '#1f7a48', fontWeight: 800}}>✓</span></div>
          <div style={{fontFamily: MONO, fontSize: 31, fontWeight: 700, marginTop: 18, whiteSpace: 'pre'}}>#@ function f(x: int) -&gt; int = t</div>
        </div>
      </In>
      <In at="note" x={1000} y={712} w={790} from="up">
        <div style={{boxSizing: 'border-box', height: 170, background: PAPER, color: PINK, borderRadius: 8, padding: '22px 28px', transform: 'rotate(1deg)', boxShadow: '0 12px 30px rgba(0,0,0,0.5)'}}>
          <div style={{fontFamily: FONT, fontSize: 26, color: '#6a573a', fontWeight: 700}}>the rule printed with it <span style={{color: '#b0700c', fontWeight: 800}}>?</span></div>
          <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, marginTop: 10, lineHeight: 1.25}}>“cannot be given definitions … axiomatized, using toplevel assume statements”</div>
        </div>
      </In>
      <Svg>{S.on('note') ? <path d={`M520,896 v28 H1390 v-28`} fill="none" stroke={AMB} strokeWidth={6} opacity={S.lin('note', 12, 14)} /> : null}</Svg>
      <Lb at="note" d={20} x={520} y={936} w={870} center s={32} c={AMB} wt={800}>the two disagree<span style={{color: C.text, fontWeight: 600, opacity: S.lin('use', 10)}}>: if one form is rejected, use the other</span></Lb>
      <Illus x={1640} y={642} at="const" />
    </>
  );
};
void interpolate; void CL; void cw; void lX;
