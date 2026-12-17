// Chapters 3 and 4: data structures; programming techniques.
// Every answer, list and tree is computed with the Prolog engine in ../prolog.ts.
import React from 'react';
import {radialProgressivePixelate} from '@remotion/effects/radial-progressive-pixelate';
import {C, FONT, MONO, T, H, rgba, useS, Ring, interpolate, CL, rnd} from '../kit';
import {PlListing, Pl1, Cells, Fx, Illus, ask, session, solText, PROGS, BST1, BST2, paintPl} from '../motifs';
import timingJson from '../timing.json';
import {LEAD} from '../timeline.mjs';

// ================================================================ timing helpers
const TIMING = timingJson as Record<string, {words: {w: string; s: number}[]}>;
/** The frame (scene-local) of the nth word matching re in a scene's narration: follows the real audio once it exists. */
const wordF = (id: string, re: RegExp, nth = 0) => {
  let k = 0;
  for (const w of TIMING[id].words) if (re.test(w.w) && k++ === nth) return Math.round((w.s + LEAD) * 30) - 2;
  throw new Error(`${id}: no word ${re}`);
};
type SS = ReturnType<typeof useS>;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const ez = (S: SS, f0: number, dur = 18) => interpolate(S.f, [f0, f0 + dur], [0, 1], {...CL, easing: easeOut});
/** Visible from frame a (fade in) until frame b (fade out). */
const win = (S: SS, a: number, b?: number, dur = 10) => ez(S, a, dur) * (b === undefined ? 1 : 1 - ez(S, b, dur));
const must = (ok: boolean, what: string) => { if (!ok) throw new Error('c.tsx: computed check failed: ' + what); };

const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; weight?: number; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 26, w, center, o = 1, weight = 700, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: FONT, fontSize: s, fontWeight: weight, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o}}>{children}</div>
);
const Mono: React.FC<{x: number; y: number; c?: string; s?: number; o?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.text, s = 34, o = 1, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'pre', opacity: o, ...style}}>{children}</div>
);
/** A mono box (a list element or a hole). */
const Bx: React.FC<{x: number; y: number; w?: number; h?: number; t: React.ReactNode; c?: string; dash?: boolean; s?: number; o?: number; style?: React.CSSProperties}> = ({x, y, w = 90, h = 70, t, c = C.blue, dash, s = 32, o = 1, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 12, border: `3px ${dash ? 'dashed' : 'solid'} ${rgba(c, 0.9)}`, background: rgba(c, dash ? 0.06 : 0.16), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text, opacity: o, ...style}}>{t}</div>
);
/** Replies of one solution as "X = …" for display; '_' for anonymous parts where asked. */
const firstSol = (p: string, q: string) => { const a = ask(p, q, 1); must(a.sols.length > 0, q); return a.sols[0]; };
const val = (p: string, q: string, name: string) => { const s = firstSol(p, q).find(([n]) => n === name); must(!!s, q + ' ' + name); return s![1]; };

// ================================================================ S0301 Lists are terms
const SPELL = ['[a,b,c]', '[a,b,c|[]]', '[a,b|[c]]', '[a|[b,c]]'];
const DOT = '.(a, .(b, .(c, [])))';
SPELL.forEach(s => must(ask('', `${s} = ${DOT}`).sols.length === 1, 'spelling ' + s));
const HT = firstSol('', '[H|T] = [a,b,c]');          // H = a, T = [b,c]
const HALF = firstSol('', '[a|T] = [H,b,c]');         // T = [b,c], H = a
must(solText(HT) === 'H = a, T = [b,c]' && solText(HALF) === 'T = [b,c], H = a', 'H|T replies');
const S0301_SPLIT = session('', '[H|T] = [a,b,c]', 1, {stop: true}) + '\n' + session('', '[a|T] = [H,b,c]', 1, {stop: true});
const S0301_APP = PROGS.append + '\n' + [
  session(PROGS.append, 'append([a,b], [c,d], Z)', 1, {stop: true}),
  session(PROGS.append, 'append([a,b], Y, [a,b,c,d])', 1, {stop: true}),
  session(PROGS.append, 'append(X, [c,d], [a,b,c,d])', 1, {stop: true}),
  session(PROGS.append, 'append(X, [d,c], [a,b,c,d])', 1),
].join('\n');
const S0301_DOT = session('', '.(H,T) = [a,b,c]', 1, {stop: true});
const CHAIN = {x: 1070, y: 520, step: 210};
const ELEMS = ['a', 'b', 'c'];
/** The dot term as a chain: each '.' a node, its element hanging below, the last one ending in []. */
const DotChain: React.FC<{p: number; hot?: number; o?: number}> = ({p, hot = 0, o = 1}) => {
  const {x, y, step} = CHAIN;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        {ELEMS.map((_, i) => {
          const q = interpolate(p, [i / 3, (i + 1) / 3], [0, 1], CL);
          return <g key={i} opacity={q}>
            <line x1={x + i * step} y1={y} x2={x + (i + 1) * step - 26} y2={y} stroke={C.slate} strokeWidth={4} />
            <polygon points={`${x + (i + 1) * step - 16},${y} ${x + (i + 1) * step - 32},${y - 9} ${x + (i + 1) * step - 32},${y + 9}`} fill={C.slate} />
            <line x1={x + i * step} y1={y} x2={x + i * step} y2={y + 92} stroke={C.slate} strokeWidth={4} />
            <circle cx={x + i * step} cy={y} r={20} fill={rgba(C.blue, 0.35 + 0.5 * (i === 0 ? hot : 0))} stroke={C.blue} strokeWidth={4} />
            <text x={x + i * step} y={y + 9} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={800} fill={C.text}>.</text>
          </g>;
        })}
      </svg>
      {ELEMS.map((e, i) => <Mono key={e} x={x + i * step - 11} y={y + 96} s={38} o={interpolate(p, [i / 3 + 0.1, (i + 1) / 3], [0, 1], CL)}>{e}</Mono>)}
      <Mono x={x + 3 * step - 22} y={y - 24} s={32} c={C.dim} o={interpolate(p, [0.9, 1], [0, 1], CL)}>[]</Mono>
    </div>
  );
};
const Crystals: React.FC<{seed: string; w: number; h: number; melt: number; n?: number}> = ({seed, w, h, melt, n = 26}) => (
  <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={w} height={h}>
    {Array.from({length: n}).map((_, i) => {
      const cx = rnd(seed + 'x' + i) * w, cy = rnd(seed + 'y' + i) * h, sz = 9 + rnd(seed + 's' + i) * 12, rot = rnd(seed + 'r' + i) * 90;
      const m = clampN((melt - rnd(seed + 'd' + i) * 0.5) * 2);
      return <rect key={i} x={cx - sz / 2} y={cy - sz / 2 + m * 60} width={sz * (1 - 0.7 * m)} height={sz * (1 - 0.7 * m)} rx={2} fill="rgba(245,248,255,0.92)" stroke="rgba(200,220,255,0.9)" strokeWidth={1.5} transform={`rotate(${rot} ${cx} ${cy})`} opacity={1 - m} />;
    })}
  </svg>
);
const clampN = (x: number) => Math.min(1, Math.max(0, x));

export const S0301: React.FC = () => {
  const S = useS();
  const id = 'S0301';
  const fSugar = wordF(id, /^sugar:?$/), fSplit = S.at('split'), fApp = S.at('append'), fDot = S.at('dot');
  const fGives = wordF(id, /^gives$/), fHalf = wordF(id, /^halfway:?$/);
  const melt = interpolate(S.f, [fSugar, fSugar + 40], [0, 1], CL);
  const chainP = interpolate(S.f, [fSugar + 30, fSugar + 75], [0, 1], CL);
  const spellO = 1 - ez(S, fSplit, 12);
  const htO = win(S, fGives, fApp) + win(S, fDot + 10);
  const halfIn = win(S, fHalf, fApp);
  const slide = ez(S, fHalf + 12, 24);
  const filled = ez(S, fHalf + 36, 12);
  return (
    <>
      <H color={C.blue}>Lists are terms</H>
      {/* four spellings, crusted with sugar */}
      {SPELL.map((s, i) => {
        const o = win(S, i * 10, undefined) * spellO;
        return (
          <div key={s} style={{position: 'absolute', left: 110, top: 300 + i * 120, width: 520, height: 86, opacity: o}}>
            <Pl1 x={20} y={12} t={s} s={48} />
            <Crystals seed={'sp' + i} w={480} h={80} melt={melt} />
            {/* converging arrow toward the dot term */}
          </div>
        );
      })}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        {SPELL.map((_, i) => {
          const p = interpolate(S.f, [fSugar + 24 + i * 4, fSugar + 44 + i * 4], [0, 1], CL) * spellO;
          const x1 = 640, y1 = 343 + i * 120, x2 = 990, y2 = 420;
          return <path key={i} d={`M${x1},${y1} C${x1 + 180},${y1} ${x2 - 160},${y2} ${x2},${y2}`} fill="none" stroke={rgba(C.teal, 0.8)} strokeWidth={4} strokeDasharray="600" strokeDashoffset={600 * (1 - p)} />;
        })}
      </svg>
      <Mono x={1040} y={300} s={40} c={C.text} o={ez(S, fSugar + 30, 16)}>{DOT}</Mono>
      <Lab x={1042} y={358} s={24} o={ez(S, fSugar + 40, 16)}>the dot functor: like cons</Lab>
      <DotChain p={chainP} hot={htO} />
      {/* H and T over the chain */}
      <div style={{opacity: htO}}>
        <Lab x={CHAIN.x - 12} y={CHAIN.y - 84} c={C.gold} s={34} weight={800}>H</Lab>
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
          <path d={`M${CHAIN.x + CHAIN.step - 30},${CHAIN.y - 40} L${CHAIN.x + CHAIN.step - 30},${CHAIN.y - 56} L${CHAIN.x + 3 * CHAIN.step + 10},${CHAIN.y - 56} L${CHAIN.x + 3 * CHAIN.step + 10},${CHAIN.y - 40}`} fill="none" stroke={C.gold} strokeWidth={4} />
        </svg>
        <Lab x={CHAIN.x + 2 * CHAIN.step - 10} y={CHAIN.y - 100} c={C.gold} s={34} weight={800}>T</Lab>
      </div>
      {/* left: the H|T queries */}
      <PlListing x={110} y={300} w={760} s={30} code={S0301_SPLIT} o={win(S, fSplit, fApp)}
        show={i => i === 0 ? 1 : i === 1 ? ez(S, fGives, 10) : i === 2 ? ez(S, fHalf, 10) : ez(S, fHalf + 40, 10)} />
      {/* halfway: two partial lists slide together and fill each other's holes */}
      <div style={{opacity: halfIn}}>
        <Lab x={1060} y={700} s={24}>partly known lists meet halfway</Lab>
        {filled < 1 ? <>
          <div style={{position: 'absolute', left: 0, top: 65 * slide, opacity: 1 - filled}}>
            <Bx x={1060} y={750} t="a" />
            <Bx x={1166} y={750} w={196} t="T" c={C.gold} dash />
          </div>
          <div style={{position: 'absolute', left: 0, top: -65 * slide, opacity: 1 - filled}}>
            <Bx x={1060} y={880} t="H" c={C.gold} dash />
            <Bx x={1166} y={880} t="b" />
            <Bx x={1272} y={880} t="c" />
          </div>
        </> : null}
        <div style={{opacity: filled}}>
          <Bx x={1060} y={815} t="a" style={{boxShadow: `0 0 0 4px ${rgba(C.gold, 0.5)}`}} />
          <Bx x={1166} y={815} t="b" style={{boxShadow: `0 0 0 4px ${rgba(C.gold, 0.5)}`}} />
          <Bx x={1272} y={815} t="c" style={{boxShadow: `0 0 0 4px ${rgba(C.gold, 0.5)}`}} />
          <Lab x={1080} y={895} c={C.gold} s={24}>H</Lab>
          <Lab x={1250} y={895} c={C.gold} s={24}>T</Lab>
          <Lab x={1420} y={830} c={C.teal} s={30}>{solText(HALF)}</Lab>
        </div>
      </div>
      {/* append in Prolog */}
      <PlListing x={110} y={290} w={840} s={25} code={S0301_APP} o={win(S, fApp, undefined)} show={i => i < 2 ? ez(S, fApp, 10) : ez(S, fApp + 12 + Math.floor((i - 2) / 2) * 14 + ((i - 2) % 2) * 6, 8)} />
      <PlListing x={1000} y={680} w={760} s={30} code={S0301_DOT} o={win(S, fDot)} show={i => i === 0 ? 1 : ez(S, wordF(id, /^binds$/, 0), 10)} />
    </>
  );
};

// ================================================================ S0302 Trees are terms
type BN = {k: number; l: BN | null; r: BN | null; depth: number; slot: number};
const parseBST = (src: string): BN | null => {
  const tok = src.match(/\d+|empty|node|[(),]/g) || []; let i = 0;
  const go = (d: number): BN | null => {
    const t = tok[i++];
    if (t === 'empty') return null;
    must(t === 'node' && tok[i++] === '(', 'bst parse');
    const k = +tok[i++]; i++; const l = go(d + 1); i++; const r = go(d + 1); i++;
    return {k, l, r, depth: d, slot: 0};
  };
  const root = go(0); let s = 0;
  const ino = (n: BN | null) => { if (!n) return; ino(n.l); n.slot = s++; ino(n.r); };
  ino(root);
  return root;
};
const nodesOf = (n: BN | null): BN[] => n ? [...nodesOf(n.l), n, ...nodesOf(n.r)] : [];
const T1 = parseBST(BST1)!, T2 = parseBST(BST2)!;
const IN1 = val(PROGS.inorder, `inorder(${BST1}, L)`, 'L'), IN2 = val(PROGS.inorder, `inorder(${BST2}, L)`, 'L');
must(IN1 === '[' + nodesOf(T1).map(n => n.k).join(',') + ']' && IN1 === IN2, 'in-order of the two trees');
must(JSON.stringify(nodesOf(T1).map(n => n.k)) === JSON.stringify([...nodesOf(T1).map(n => n.k)].sort((a, b) => a - b)), 'tree 1 is a search tree');
const MEM9 = ask(PROGS.bst, `member(9, ${BST1})`).sols.length > 0;
const MEM11 = ask(PROGS.bst, `member(11, ${BST1})`).sols.length > 0;
must(MEM9 && !MEM11, 'member 9 / 11');
/** The pinball path of key k: nodes visited, the comparison made at each, and whether it ends on a node (found) or drains. */
const ballPath = (root: BN, k: number) => {
  const steps: {n: BN; cmp: string; dir: 'l' | 'r' | 'found'}[] = []; let n: BN | null = root;
  while (n) {
    if (k === n.k) { steps.push({n, cmp: `${k} = ${n.k}`, dir: 'found'}); break; }
    const dir: 'l' | 'r' = k < n.k ? 'l' : 'r';
    steps.push({n, cmp: `${k} ${dir === 'l' ? '<' : '>'} ${n.k}`, dir});
    n = dir === 'l' ? n.l : n.r;
  }
  return steps;
};
const P9 = ballPath(T1, 9), P11 = ballPath(T1, 11);
must(P9.map(s => s.dir).join('') === 'lrlfound' && P11.map(s => s.dir).join('') === 'lrrl', 'ball paths');
const TB = {x: 830, y: 330, dx: 64, dy: 104};
const tbX = (n: BN) => TB.x + n.slot * TB.dx, tbY = (n: BN) => TB.y + n.depth * TB.dy;
const TREES6 = ['leaf', 'nonleaf(leaf, leaf)', 'nonleaf(nonleaf(leaf, leaf), leaf)', 'nonleaf(leaf, nonleaf(leaf, leaf))', 'nonleaf(nonleaf(leaf, leaf), nonleaf(leaf, leaf))'];
type LN = {leaf: boolean; l?: LN; r?: LN};
const parseLN = (s: string): LN => {
  const tok = s.match(/leaf|nonleaf|[(),]/g) || []; let i = 0;
  const go = (): LN => { const t = tok[i++]; if (t === 'leaf') return {leaf: true}; i++; const l = go(); i++; const r = go(); i++; return {leaf: false, l, r}; };
  return go();
};
/** A small binary tree: hollow dots for leaf, filled for nonleaf. Laid out by leaf order. */
const MiniTree: React.FC<{t: LN; x: number; y: number; p: number}> = ({t, x, y, p}) => {
  const pts: {x: number; y: number; leaf: boolean; px?: number; py?: number; d: number}[] = []; let slot = 0;
  const go = (n: LN, d: number, px?: number, py?: number): number => {
    if (n.leaf) { const xx = slot++ * 30; pts.push({x: xx, y: d * 30, leaf: true, px, py, d}); return xx; }
    const idx = pts.length; pts.push({x: 0, y: d * 30, leaf: false, px, py, d});
    const a = go(n.l!, d + 1, undefined, undefined), b = go(n.r!, d + 1, undefined, undefined);
    pts[idx].x = (a + b) / 2; return pts[idx].x;
  };
  go(t, 0);
  // connect parents: recompute with a second pass
  const edges: [number, number, number, number, number][] = [];
  let k = 0;
  const link = (n: LN, d: number): {x: number; y: number} => {
    const me = pts[k++];
    if (!n.leaf) { const a = link(n.l!, d + 1), b = link(n.r!, d + 1); edges.push([me.x, me.y, a.x, a.y, d], [me.x, me.y, b.x, b.y, d]); }
    return me;
  };
  link(t, 0);
  const maxD = Math.max(...pts.map(q => q.d));
  const w = Math.max(...pts.map(q => q.x));
  return (
    <svg style={{position: 'absolute', left: x - w / 2, top: y, overflow: 'visible'}} width={1} height={1}>
      {edges.map(([x1, y1, x2, y2, d], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.slate} strokeWidth={3} opacity={clampN(p * (maxD + 1) - d)} />)}
      {pts.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={8} fill={q.leaf ? C.bg : C.blue} stroke={q.leaf ? C.slate : C.blue} strokeWidth={3} opacity={clampN(p * (maxD + 1) - q.d + 0.5)} />)}
    </svg>
  );
};
/** The search-tree drawing for a parsed tree: nodes as circles (bumpers on the pinball table), edges between. */
const BstDraw: React.FC<{root: BN; X: (n: BN) => number; Y: (n: BN) => number; r: number; s: number; hot?: (n: BN) => number; color?: string}> = ({root, X, Y, r, s, hot = () => 0, color = C.blue}) => {
  const ns = nodesOf(root);
  return (
    <>
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        {ns.flatMap(n => [n.l, n.r].filter(Boolean).map((c, i) => <line key={n.k + '-' + i} x1={X(n)} y1={Y(n)} x2={X(c!)} y2={Y(c!)} stroke={C.slate} strokeWidth={3} opacity={0.8} />))}
        {ns.map(n => { const h = hot(n); return <circle key={n.k} cx={X(n)} cy={Y(n)} r={r} fill={rgba(h > 0 ? C.green : color, 0.25 + 0.4 * h)} stroke={h > 0 ? C.green : color} strokeWidth={4} />; })}
      </svg>
      {ns.map(n => <div key={n.k} style={{position: 'absolute', left: X(n) - r, top: Y(n) - s * 0.62, width: 2 * r, textAlign: 'center', fontFamily: MONO, fontSize: s, fontWeight: 800, color: C.text}}>{n.k}</div>)}
    </>
  );
};
const Ball: React.FC<{x: number; y: number; o?: number; k: number}> = ({x, y, o = 1, k}) => (
  <div style={{position: 'absolute', left: x - 17, top: y - 17, width: 34, height: 34, borderRadius: 17, background: 'radial-gradient(circle at 35% 35%, #ffffff, #b9c2d6 55%, #6b7590)', boxShadow: '0 6px 14px rgba(0,0,0,0.5)', opacity: o, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 16, fontWeight: 800, color: '#1b2030'}}>{k}</div>
);

export const S0302: React.FC = () => {
  const S = useS();
  const id = 'S0302';
  const fPin = S.at('pin'), fDrain = S.at('drain'), fSecond = S.at('second'), fShare = S.at('share');
  // ball 9: enters on "Nine", kicked at 15, 2, 10; rests on "found"
  const k9 = [wordF(id, /^Nine:?$/), wordF(id, /^fifteen,?$/), wordF(id, /^two,?$/), wordF(id, /^ten:?$/), wordF(id, /^found\.?$/)];
  const k11 = [fDrain, wordF(id, /^left,$/, 0), wordF(id, /^right,$/, 0), wordF(id, /^right,$/, 1), wordF(id, /^left,$/, 1), wordF(id, /^empty$/), wordF(id, /^No\.$/)];
  // position of a ball along a path: before step i's time it sits on node i-1, moving to node i over 12 frames
  const ballAt = (path: typeof P9, times: number[], drain: boolean) => {
    const pts = path.map(s => ({x: tbX(s.n), y: tbY(s.n) - 34}));
    const start = {x: pts[0].x, y: 270};
    let x = start.x, y = start.y;
    const seq = [start, ...pts];
    for (let i = 1; i < seq.length; i++) {
      const q = ez(S, times[i - 1], 12);
      x = lerp(x, seq[i].x, q); y = lerp(y, seq[i].y, q);
    }
    if (drain) { // off the last node, down the side it was kicked to, and out through the bottom
      const last = path[path.length - 1];
      const ex = tbX(last.n) + (last.dir === 'l' ? -40 : 40);
      const q = ez(S, times[times.length - 2], 14), q2 = ez(S, times[times.length - 2] + 14, 16);
      x = lerp(x, ex, q); y = lerp(y, tbY(last.n) + 70, q); y = lerp(y, 880, q2);
    }
    return {x, y};
  };
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const tableO = win(S, fPin);
  const b9 = ballAt(P9, k9, false), b11 = ballAt(P11, k11, true);
  const o9 = ez(S, k9[0], 8) * (1 - ez(S, fDrain, 10)), o11 = ez(S, fDrain + 4, 8) * (1 - ez(S, k11[6] + 10, 12));
  const flips = (path: typeof P9, times: number[], o: number) => path.map((st, i) => {
    if (st.dir === 'found') return null;
    const t = times[i + 1]; const q = ez(S, t - 4, 8) * (1 - ez(S, t + 22, 10)) * o;
    if (q <= 0) return null;
    const left = st.dir === 'l'; const nx = tbX(st.n), ny = tbY(st.n);
    return (
      <React.Fragment key={i}>
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
          <line x1={nx} y1={ny + 34} x2={nx + (left ? -1 : 1) * 46} y2={ny + 34 + 22 * q} stroke={C.amber} strokeWidth={9} strokeLinecap="round" opacity={q} />
        </svg>
        <div style={{position: 'absolute', left: left ? nx - 196 : nx + 34, top: ny - 64, width: 160, textAlign: left ? 'right' : 'left', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.amber, opacity: q}}>{st.cmp}</div>
      </React.Fragment>
    );
  });
  const hot = (n: BN) => (n.k === 9 ? ez(S, k9[4], 10) * (1 - ez(S, fDrain, 10)) : 0);
  // BST2 (second tree), plain
  const T2X = (n: BN) => 1480 + n.slot * 46, T2Y = (n: BN) => 360 + n.depth * 100;
  return (
    <>
      <H color={C.blue}>Trees are terms</H>
      {/* leaf / nonleaf terms grow their trees as they're typed */}
      {TREES6.map((t, i) => {
        const f0 = 6 + i * 26; const typed = Math.round(interpolate(S.f, [f0, f0 + 18], [0, t.length], CL));
        const o = (S.f >= f0 ? 1 : 0) * (1 - ez(S, fPin, 10));
        return (
          <div key={i} style={{opacity: o}}>
            <MiniTree t={parseLN(t)} x={280} y={292 + i * 128} p={interpolate(S.f, [f0 + 8, f0 + 26], [0, 1], CL)} />
            <Pl1 x={440} y={300 + i * 128} t={t.slice(0, typed)} s={34} />
          </div>
        );
      })}
      {/* member rules */}
      <PlListing x={60} y={292} w={690} s={21} code={PROGS.bst} o={win(S, fPin)} />
      {/* the pinball table */}
      <div style={{opacity: tableO}}>
        <div style={{position: 'absolute', left: 770, top: 280, width: 640, height: 580, borderRadius: 34, background: 'linear-gradient(180deg, #10402f, #0b2a22)', border: '6px solid #6b4a2a', boxShadow: 'inset 0 0 40px rgba(0,0,0,0.6), 0 20px 40px rgba(0,0,0,0.45)'}} />
        <div style={{position: 'absolute', left: 1040, top: 842, width: 100, height: 22, borderRadius: 11, background: '#05140f'}} />
        <BstDraw root={T1} X={tbX} Y={tbY} r={27} s={24} hot={hot} />
      </div>
      {flips(P9, k9, 1 - ez(S, fDrain, 8))}
      {flips(P11, k11, 1)}
      <Ball x={b9.x} y={b9.y} o={o9} k={9} />
      <Ball x={b11.x} y={b11.y} o={o11} k={11} />
      <Lab x={790} y={872} c={C.green} s={28} o={ez(S, k9[4], 10) * (1 - ez(S, fDrain, 8))}>member 9: yes</Lab>
      <Lab x={790} y={872} c={C.red} s={28} o={ez(S, k11[6], 10) * (1 - ez(S, fSecond, 8))}>member 11: no</Lab>
      {/* second tree and in-order readouts */}
      <div style={{opacity: win(S, fSecond)}}>
        <Lab x={1450} y={290} s={22}>same keys, another tree</Lab>
        <BstDraw root={T2} X={T2X} Y={T2Y} r={21} s={20} color={C.violet} />
        <Lab x={1450} y={758} s={22}>in order:</Lab>
        <Mono x={1450} y={790} s={22} c={C.teal}>{IN2}</Mono>
      </div>
      <Lab x={790} y={872} s={22} o={win(S, fSecond + 8)}>in order: <span style={{fontFamily: MONO, color: C.teal}}>{IN1}</span></Lab>
      {/* sharing, and the typed-language datatype */}
      <div style={{opacity: win(S, fShare)}}>
        <Pl1 x={110} y={560} t="node(K,S,S)" s={34} />
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
          <circle cx={420} cy={660} r={28} fill={rgba(C.blue, 0.3)} stroke={C.blue} strokeWidth={4} />
          <path d="M398,680 Q340,730 404,790" fill="none" stroke={C.teal} strokeWidth={4} />
          <path d="M442,680 Q500,730 436,790" fill="none" stroke={C.teal} strokeWidth={4} />
          <polygon points="420,786 360,862 480,862" fill={rgba(C.violet, 0.25)} stroke={C.violet} strokeWidth={4} />
        </svg>
        <Mono x={408} y={640} s={26}>K</Mono>
        <Mono x={408} y={818} s={26}>S</Mono>
        <Lab x={530} y={760} s={24}>one subtree, shared</Lab>
      </div>
      <div style={{opacity: win(S, wordF(id, /^constructors,?$/))}}>
        <Illus x={110} y={900} t="in a typed language" />
        <Mono x={110} y={940} s={24} c={C.dim}>datatype searchtree = empty | node of int * searchtree * searchtree</Mono>
      </div>
    </>
  );
};

// ================================================================ S0401 Guess and verify (pause beat 2)
const GUESSES = ask(PROGS.member, 'member(M, [a,b,c,d])', 10);
must(GUESSES.status === 'no' && GUESSES.sols.map(s => s[0][1]).join('') === 'abcd', 'guesses');
const G = GUESSES.sols.map(s => s[0][1]);
const VERIFY = G.map(m => ask(PROGS.member, `member(${m}, [1,2,c,d])`).sols.length > 0); // a,b fail; c,d pass
const OVERLAP = session(PROGS.member + '\n' + PROGS.overlap, 'overlap([a,b,c,d], [1,2,c,d])', 1, {stop: true});
const Q401 = 'member(M, [a,b,c,d]), member(M, [1,2,c,d])';
const A401 = session(PROGS.member, Q401);
const A401L = A401.split('\n'); // ?- …, > M = c ;, > M = d ;, > no
must(A401L.slice(1).join('|') === '> M = c ;|> M = d ;|> no', 'S0401 answer');
const QORD1 = 'X = [1,2,3], member(a,X)', QORD2 = 'member(a,X), X = [1,2,3]';
const ORD1 = ask(PROGS.member, QORD1), ORD2 = ask(PROGS.member, QORD2);
must(ORD1.status === 'no' && !ORD1.sols.length && ORD2.status === 'infinite' && !ORD2.sols.length, 'goal order');
const ENDLESS = ask(PROGS.member, 'member(a,X)', 40).sols.map(s => s[0][1].replace(/_\d+/g, '_'));
const WALL = {x: 990, y: 290, w: 520, h: 560};
/** Placard font and figure width for a candidate: shrink long lists down to 22 px. */
const fitS = (t: string) => Math.max(22, Math.min(34, 470 / (t.length * 0.6)));
const fitW = (t: string) => Math.max(200, Math.min(580, t.length * fitS(t) * 0.6 + 50));
const CX = WALL.x + WALL.w / 2;
/** A lineup figure: a head and a placard body with the candidate on it. */
const Suspect: React.FC<{x: number; y: number; t: string; o?: number; w?: number; mark?: 'x' | 'v' | null; markO?: number; s?: number}> = ({x, y, t, o = 1, w = 150, mark = null, markO = 0, s = 44}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, opacity: o}}>
    <div style={{width: 76, height: 76, borderRadius: 38, margin: '0 auto', background: '#2b3556', border: `3px solid ${C.slate}`}} />
    <div style={{marginTop: 8, height: 230, borderRadius: '30px 30px 10px 10px', background: '#222b48', border: `3px solid ${C.slate}`, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 30, boxSizing: 'border-box'}}>
      <div style={{background: '#efe6d2', color: '#1d1a14', fontFamily: MONO, fontWeight: 800, fontSize: s, padding: '4px 12px', borderRadius: 6, whiteSpace: 'nowrap'}}>{t}</div>
    </div>
    {mark ? <div style={{position: 'absolute', left: 0, right: 0, top: -64, textAlign: 'center', fontFamily: FONT, fontSize: 54, fontWeight: 900, color: mark === 'v' ? C.green : C.red, opacity: markO}}>{mark === 'v' ? '✓' : '✗'}</div> : null}
  </div>
);
const Wall: React.FC<{o: number; label?: string}> = ({o, label = 'guess'}) => (
  <div style={{position: 'absolute', left: WALL.x, top: WALL.y, width: WALL.w, height: WALL.h, opacity: o, borderRadius: 18, background: '#121a33', border: `2px solid ${C.line}`, overflow: 'hidden'}}>
    {Array.from({length: 11}).map((_, i) => (
      <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 40 + i * 48, height: 2, background: rgba(C.slate, i % 2 ? 0.18 : 0.38)}}>
        {i % 2 === 0 ? <div style={{position: 'absolute', left: 10, top: -14, fontFamily: MONO, fontSize: 20, color: rgba(C.slate, 0.7)}}>{10 - i / 2 * 2}</div> : null}
      </div>
    ))}
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 10, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 3, color: C.gold, textTransform: 'uppercase'}}>{label}</div>
  </div>
);
/** The witness: an eye that checks each candidate against the other list; shakes when it doesn't recognise one. */
const Witness: React.FC<{o: number; list: string; shake?: number; ok?: number; note?: string}> = ({o, list, shake = 0, ok = 0, note = 'verify'}) => (
  <div style={{position: 'absolute', left: 1560, top: 420, width: 280, opacity: o}}>
    <div style={{transform: `translateX(${Math.sin(shake * Math.PI * 6) * 14 * (shake > 0 && shake < 1 ? 1 : 0)}px)`}}>
      <svg width={280} height={120}>
        <path d="M30,60 Q140,-10 250,60 Q140,130 30,60 Z" fill="#e9eef8" stroke={ok > 0 ? C.green : C.slate} strokeWidth={5} />
        <circle cx={140 + (shake > 0 && shake < 1 ? Math.sin(shake * Math.PI * 6) * 22 : 0)} cy={60} r={26} fill="#2a3a66" />
        <circle cx={132} cy={52} r={7} fill="#fff" />
      </svg>
    </div>
    <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 3, color: C.teal, textTransform: 'uppercase', textAlign: 'center'}}>{note}</div>
    <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, textAlign: 'center', marginTop: 8, whiteSpace: 'nowrap'}}>{list}</div>
  </div>
);

export const S0401: React.FC = () => {
  const S = useS();
  const id = 'S0401';
  const fW = S.at('witness'), fQ = S.at('question'), fA = S.at('answer'), fO = S.at('order'), fE = S.at('endless');
  const g = S.gaps[0]; const gapEnd = g ? Math.round((g.at + g.d + LEAD) * 30) : fA;
  const tA = wordF(id, /^a,$/), tB = wordF(id, /^b,$/), tC = wordF(id, /^c:$/), tYes = wordF(id, /^yes\.$/);
  const steps = [tA, tB, tC];
  // --- lineup phase: which candidate stands at the wall
  const cur = S.f < tB ? 0 : S.f < tC ? 1 : 2;
  const enter = ez(S, steps[cur], 12), leaveNext = cur < 2 ? ez(S, steps[cur + 1] - 6, 8) : 0;
  const lineupO = win(S, fW, fQ);
  const shake = cur < 2 ? interpolate(S.f, [steps[cur] + 12, steps[cur] + 34], [0, 1], CL) : 0;
  // --- order phase: one candidate [1,2,3]; endless phase: candidates stream in
  const ordO = win(S, fO, fE);
  const ordShake = interpolate(S.f, [wordF(id, /^rejected$/), wordF(id, /^rejected$/) + 22], [0, 1], CL);
  // endless: candidate n enters at frame fE + sum of shrinking intervals
  const iv = (n: number) => Math.max(12, Math.round(26 * Math.pow(0.85, n)));
  let tt = fE + 10; let n = -1; let tN = tt;
  for (let i = 0; i < ENDLESS.length; i++) { if (S.f >= tt) { n = i; tN = tt; } tt += iv(i); }
  const endO = win(S, fE);
  const ep = n >= 0 ? ez(S, tN, Math.max(3, iv(n) - 1)) : 0;
  return (
    <>
      <H color={C.teal}>Guess and verify</H>
      {/* the two strengths and the form */}
      <div style={{opacity: win(S, 0, fW)}}>
        <Lab x={110} y={310} s={32} c={C.text} weight={600}><span style={{color: C.teal, fontWeight: 800}}>backtracking</span> finds a solution if there is one</Lab>
        <Lab x={110} y={370} s={32} c={C.text} weight={600}><span style={{color: C.gold, fontWeight: 800}}>unification</span> lets a variable hold a place</Lab>
        <Pl1 x={110} y={500} t="?- guess(S), verify(S)." s={40} />
        <Lab x={208} y={566} s={24} c={C.gold}>generate …</Lab>
        <Lab x={520} y={566} s={24} c={C.teal}>… and test</Lab>
      </div>
      <Wall o={win(S, 6, fQ)} />
      <Witness o={win(S, fW, fQ)} list="[1,2,c,d]" shake={shake} ok={ez(S, tYes, 8)} />
      {/* the overlap program and query */}
      <PlListing x={90} y={300} w={860} s={26} code={PROGS.member + '\n' + PROGS.overlap + '\n' + OVERLAP} o={lineupO} show={i => i < 4 ? 1 : ez(S, tYes, 8)} />
      {S.f >= tA && S.f < fQ + 10 ? G.slice(0, 3).map((m, i) => {
        if (i !== cur && !(i === cur - 1 && S.f < steps[cur] + 8)) return null;
        const comeIn = i === cur ? enter : 1; const goOut = i === cur ? leaveNext : ez(S, steps[cur] - 6, 8);
        const x = CX - 300 * (1 - comeIn) - 420 * goOut;
        return <Suspect key={m} x={x} y={WALL.y + 180} t={m} o={lineupO * comeIn * (1 - goOut)} mark={i === 2 ? 'v' : 'x'} markO={i === 2 ? ez(S, tYes, 8) : ez(S, steps[i] + 14, 8)} />;
      }) : null}
      {/* pause: only the query and the question */}
      <div style={{opacity: win(S, fQ + 6, fA)}}>
        <Pl1 x={110} y={420} t={'?- ' + Q401 + '.'} s={40} />
        <Lab x={110} y={520} s={44} c={C.text} weight={800}>Every answer, in order?</Lab>
      </div>
      <Ring x={1620} y={720} />
      {/* answer: all four in a row, then the replies */}
      <div style={{opacity: win(S, Math.max(fA, gapEnd), fO)}}>
        <Wall o={1} label="guesses" />
        {G.map((m, i) => <Suspect key={m} x={WALL.x + 75 + i * 124} y={WALL.y + 190} w={112} s={38} t={m} mark={VERIFY[i] ? 'v' : 'x'} markO={ez(S, fA + 4 + i * 6, 6)} />)}
        <PlListing x={90} y={300} w={860} s={26} code={A401} show={i => i === 0 ? 1 : ez(S, fA + 14 + i * 6, 6)} />
      </div>
      {/* goal order: one candidate, rejected at once */}
      <div style={{opacity: ordO}}>
        <PlListing x={90} y={300} w={860} s={28} code={session(PROGS.member, QORD1)} show={i => i === 0 ? 1 : ez(S, wordF(id, /^rejected$/), 8)} />
        <Wall o={1} />
        <Suspect x={CX - 260 * (1 - ez(S, fO + 8, 14))} y={WALL.y + 180} w={200} s={38} t="[1,2,3]" mark="x" markO={ez(S, wordF(id, /^rejected$/) + 10, 8)} />
      </div>
      <Witness o={ordO} list="has a?" note="member(a,X)" shake={ordShake} />
      {/* endless: candidates for member(a,X), none of them [1,2,3] */}
      <div style={{opacity: endO}}>
        <PlListing x={90} y={300} w={860} s={28} code={session(PROGS.member, QORD2)} show={i => i === 0 ? 1 : ez(S, fE + 60, 10)} />
        <Wall o={1} />
        {n >= 0 ? <Suspect key={n} x={CX - 260 * (1 - ep)} y={WALL.y + 180} w={fitW(ENDLESS[n])} s={fitS(ENDLESS[n])} t={ENDLESS[n]} mark="x" markO={ep} /> : null}
        {n >= 1 ? <Suspect x={CX - 260 - 300 * ep} y={WALL.y + 180} w={fitW(ENDLESS[n - 1])} s={fitS(ENDLESS[n - 1])} t={ENDLESS[n - 1]} o={Math.max(0, 1 - ep * 3)} /> : null}
        <Lab x={110} y={560} s={30} c={C.text}>candidates tried: <span style={{fontFamily: MONO, color: C.amber}}>{Math.max(0, n + 1)}</span></Lab>
        <Lab x={110} y={610} s={24}>each puts <span style={{fontFamily: MONO, color: C.gold}}>a</span> one place further along; none is <span style={{fontFamily: MONO, color: C.gold}}>[1,2,3]</span></Lab>
      </div>
      <Witness o={endO} list="= [1,2,3]?" note="X = [1,2,3]" shake={n >= 0 ? interpolate(S.f, [tN + 2, tN + Math.max(8, iv(Math.max(n, 0)))], [0, 1], CL) : 0} />
    </>
  );
};

// ================================================================ S0402 Open lists
const OL_NIL = firstSol('', 'L = [a,b|X], X = []');
const OL_C = firstSol('', 'L = [a,b|X], X = [c]');
must(solText(OL_NIL) === 'L = [a,b], X = []' && solText(OL_C) === 'L = [a,b,c], X = [c]', 'open list closings');
const OL_S1 = session('', 'L = [a,b|X]', 1, {stop: true}), OL_S2_RAW = session('', 'L = [a,b|X], X = [c|Y]', 1, {stop: true});
// Prolog makes fresh variables for each query: the second reply's end marker is shown as _2, as in the source
const OL_S2 = OL_S2_RAW.replace(/_1/g, '_2');
must(OL_S1.includes('L = [a,b|_1], X = _1') && OL_S2_RAW.includes('L = [a,b,c|_1], X = [c|_1], Y = _1'), 'open list sessions');
const CW = 96, GAP = 70, STEP = CW + GAP, OLX = 250, OLY = 480;
const CLOUD = {w: 300, h: 160};
/** The unknown rest of a list: a jumble of glyphs under radialProgressivePixelate. 'clear' (0..1) brings the block size
    down and cross-fades to what the rest turned out to be. */
const Cloud: React.FC<{x: number; y: number; clear: number; reveal: React.ReactNode; seed: string; scale?: number; o?: number}> = ({x, y, clear, reveal, seed, scale = 1, o = 1}) => {
  const bs = interpolate(clear, [0, 1], [26, 1], CL);
  const glyphs = 'abcxyz[]|_,.;'.split('');
  return (
    <div style={{position: 'absolute', left: x, top: y, width: CLOUD.w, height: CLOUD.h, transform: `scale(${scale})`, transformOrigin: '0 50%', opacity: o}}>
      <Fx w={CLOUD.w} h={CLOUD.h} effects={[radialProgressivePixelate({center: [0.5, 0.5], width: 1.5, height: 1.5, start: 0, startBlockSize: bs, endBlockSize: Math.max(1, bs * 1.4)})]}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - clear}}>
          <div style={{position: 'absolute', left: 10, top: 14, right: 10, bottom: 14, borderRadius: 70, background: `radial-gradient(ellipse at center, ${rgba(C.slate, 0.55)}, ${rgba(C.violet, 0.3)} 60%, transparent 75%)`}} />
          {Array.from({length: 60}).map((_, i) => (
            <div key={i} style={{position: 'absolute', left: 20 + rnd(seed + 'x' + i) * (CLOUD.w - 70), top: 10 + rnd(seed + 'y' + i) * (CLOUD.h - 60), fontFamily: MONO, fontSize: 26 + rnd(seed + 's' + i) * 18, fontWeight: 800, color: [C.blue, C.gold, C.teal, C.violet, C.slate][Math.floor(rnd(seed + 'c' + i) * 5)]}}>{glyphs[Math.floor(rnd(seed + 'g' + i) * glyphs.length)]}</div>
          ))}
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: clear}}>{reveal}</div>
      </Fx>
    </div>
  );
};
const NilBox: React.FC<{x: number; y: number}> = ({x, y}) => (
  <div style={{position: 'absolute', left: x, top: y, height: 60, minWidth: 60, padding: '0 10px', boxSizing: 'border-box', borderRadius: 10, border: `2px solid ${C.dim}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.dim}}>[]</div>
);

export const S0402: React.FC = () => {
  const S = useS();
  const id = 'S0402';
  const fNil = S.at('nil'), fC = S.at('c'), fExt = S.at('extend'), fConst = S.at('const');
  const fExtends = wordF(id, /^extends$/), fUnd = wordF(id, /^underscore$/, 0);
  const cloudY = OLY + 36 - CLOUD.h / 2;
  // which phase the cloud is in
  const phase = S.f < fC ? 'nil' : S.f < fExt ? 'c' : 'ext';
  const clear = phase === 'nil' ? ez(S, fNil + 4, 22) : phase === 'c' ? ez(S, fC + 10, 22) * 1 : 0;
  const pull = ez(S, fExtends, 22);
  const reveal = phase === 'nil'
    ? <NilBox x={10} y={50} />
    : <><div style={{position: 'absolute', left: 10, top: 44, width: CW, height: 72, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${rgba(C.blue, 0.9)}`, background: rgba(C.blue, 0.16), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.text}}>c</div>
      <svg style={{position: 'absolute', left: 0, top: 0}} width={CLOUD.w} height={CLOUD.h}><line x1={10 + CW} y1={80} x2={10 + CW + 48} y2={80} stroke={C.slate} strokeWidth={4} /><polygon points={`${10 + CW + 60},80 ${10 + CW + 44},71 ${10 + CW + 44},89`} fill={C.slate} /></svg>
      <NilBox x={10 + CW + 66} y={50} /></>;
  // cloud x: at slot 2, then (extend) slides to slot 3 and shrinks as c is revealed in slot 2
  const cx = OLX + 2 * STEP + pull * STEP;
  const reply = phase === 'nil' ? solText(OL_NIL) : phase === 'c' ? solText(OL_C) : '';
  const items = phase === 'ext' && pull > 0 ? ['a', 'b', 'c'] : ['a', 'b'];
  const endName = phase !== 'ext' ? 'X' : pull > 0.5 ? 'Y = _2' : 'X = _1';
  const extO = ez(S, fExt, 12);
  return (
    <>
      <H color={C.gold}>Open lists</H>
      {/* completely vs partly specified */}
      <div style={{opacity: win(S, 0, fNil)}}>
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
          <circle cx={150} cy={330} r={10} fill={C.bg} stroke={C.slate} strokeWidth={3} />
          <line x1={330} y1={320} x2={310} y2={344} stroke={C.slate} strokeWidth={3} /><line x1={330} y1={320} x2={350} y2={344} stroke={C.slate} strokeWidth={3} />
          <circle cx={330} cy={318} r={9} fill={C.blue} stroke={C.blue} strokeWidth={3} /><circle cx={310} cy={346} r={8} fill={C.bg} stroke={C.slate} strokeWidth={3} /><circle cx={350} cy={346} r={8} fill={C.bg} stroke={C.slate} strokeWidth={3} />
        </svg>
        <Pl1 x={180} y={312} t="leaf" s={30} />
        <Pl1 x={380} y={312} t="nonleaf(leaf,leaf)" s={30} />
        <Lab x={760} y={316} s={26} c={C.green}>completely specified</Lab>
        <Lab x={OLX} y={OLY + 110} s={26} c={C.gold}>partly specified: X is the rest</Lab>
      </div>
      <Pl1 x={OLX} y={OLY - 110} t="[a,b|X]" s={40} o={1 - ez(S, fExt, 10)} />
      <Cells x={OLX} y={OLY} items={items} tail={null} shown={i => i === 2 ? ez(S, fExtends + 6, 12) : 1} />
      {/* the arrow from b (or c) into the cloud */}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        <line x1={OLX + (items.length - 1) * STEP + CW} y1={OLY + 36} x2={cx + 4} y2={OLY + 36} stroke={C.slate} strokeWidth={4} />
      </svg>
      <Cloud x={cx + 10} y={cloudY} clear={clear} reveal={reveal} seed={'cl' + phase} scale={1 - 0.2 * pull} />
      {/* the end-marker variable over the cloud */}
      <div style={{position: 'absolute', left: cx + 40, top: OLY - 100, padding: '4px 16px', borderRadius: 30, border: `3px dashed ${C.gold}`, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.gold, opacity: 1 - clear, whiteSpace: 'nowrap'}}>{endName}</div>
      <Lab x={OLX} y={OLY + 110} s={34} c={C.teal} o={phase !== 'ext' ? ez(S, (phase === 'nil' ? fNil : fC) + 20, 10) : 0}>{reply}</Lab>
      {/* naming and extending */}
      <div style={{opacity: extO}}>
        <Lab x={OLX} y={OLY + 110} s={26} c={C.text} weight={600}>a list ending in a variable: an <span style={{color: C.gold, fontWeight: 800}}>open list</span>; the variable is its <span style={{color: C.gold, fontWeight: 800}}>end marker</span></Lab>
        <PlListing x={OLX} y={OLY + 170} w={900} s={27} code={OL_S1 + '\n' + OL_S2} o={ez(S, fUnd - 6, 10)} show={i => i < 2 ? ez(S, fUnd, 10) : ez(S, fExtends - 8, 10)} />
      </div>
      {/* constant time: one arrow straight to the end */}
      <div style={{opacity: ez(S, fConst, 12)}}>
        <div style={{position: 'absolute', left: 1380, top: 300, padding: '6px 18px', borderRadius: 30, border: `3px dashed ${C.gold}`, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.gold}}>Y</div>
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
          <path d={`M1400,350 Q1300,${OLY - 60} ${cx + 120},${OLY - 6}`} fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray="700" strokeDashoffset={700 * (1 - ez(S, fConst + 6, 18))} />
        </svg>
        <Lab x={1380} y={380} s={26} c={C.text} weight={600} w={460}>bind the end marker: like assignment, reached in constant time</Lab>
      </div>
    </>
  );
};

// ================================================================ S0403 Queues
const QPARTS = ['setup(Q)', 'enter(a,Q,R)', 'enter(b,R,S)', 'leave(X,S,T)', 'leave(Y,T,U)', 'wrapup(U)'];
const QRUN = firstSol(PROGS.queue, QPARTS.join(', '));
const QX = QRUN.find(([n]) => n === 'X')![1], QY = QRUN.find(([n]) => n === 'Y')![1];
must(QX === 'a' && QY === 'b', 'queue run');
const DPARTS = ['setup(Q)', 'leave(X,Q,R)', 'enter(a,R,S)', 'wrapup(S)'];
const DRUN = firstSol(PROGS.queue, DPARTS.join(', '));
const DX = DRUN.find(([n]) => n === 'X')![1];
must(DX === 'a', 'deficit queue');
const SETUP = val(PROGS.queue, 'setup(Q)', 'Q'); // q(_1,_1)
const LINE = {y: 560, x0: 170, x1: 1500};
const slotX = (i: number) => 360 + i * 250;           // card centre
const pegX = (i: number) => slotX(i) - 125;           // between cards
const Peg: React.FC<{x: number; c: string; label: string; sub?: string; up?: boolean; o?: number}> = ({x, c, label, sub, up, o = 1}) => (
  <div style={{position: 'absolute', left: x - 15, top: LINE.y - 44, width: 30, opacity: o}}>
    <div style={{width: 30, height: 88, borderRadius: 8, background: 'linear-gradient(90deg, #c9a36a, #e8c88f 50%, #b48c52)', border: '2px solid #6b4a2a', position: 'relative'}}>
      <div style={{position: 'absolute', left: 4, right: 4, top: 30, height: 12, borderRadius: 6, background: '#8c8c8c'}} />
    </div>
    <div style={{position: 'absolute', left: -70, width: 170, textAlign: 'center', top: up ? -78 : 100, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: c, whiteSpace: 'nowrap'}}>{label}{sub ? <span style={{fontFamily: MONO, fontSize: 24, color: C.dim}}> {sub}</span> : null}</div>
  </div>
);
const QCard: React.FC<{i: number; t: string; drop: number; o?: number; dim?: number; note?: string; noteO?: number}> = ({i, t, drop, o = 1, dim = 0, note, noteO = 0}) => (
  <div style={{position: 'absolute', left: slotX(i) - 70, top: LINE.y - 8 - (1 - drop) * 90, width: 140, opacity: drop * o}}>
    <div style={{height: 150, borderRadius: 10, background: '#efe6d2', border: '2px solid #b9ab8a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 56, fontWeight: 800, color: '#1d1a14', opacity: 1 - 0.55 * dim, transform: `rotate(${(i % 2 ? 1.5 : -1.5)}deg)`}}>{t}</div>
    {note ? <div style={{textAlign: 'center', marginTop: 12, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.teal, opacity: noteO}}>{note}</div> : null}
  </div>
);
const PartChips: React.FC<{parts: string[]; lit: number; o: number; y?: number}> = ({parts, lit, o, y = 300}) => (
  <div style={{position: 'absolute', left: 110, top: y, display: 'flex', gap: 12, opacity: o}}>
    <span style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.violet, alignSelf: 'center'}}>?-</span>
    {parts.map((p, i) => (
      <span key={i} style={{fontFamily: MONO, fontSize: 28, fontWeight: 600, padding: '6px 12px', borderRadius: 10, border: `2px solid ${i === lit ? C.gold : rgba(C.line, 0.9)}`, background: i === lit ? rgba(C.gold, 0.14) : 'transparent', opacity: i <= lit ? 1 : 0.55}}>{paintPl(p)}</span>
    ))}
  </div>
);

export const S0403: React.FC = () => {
  const S = useS();
  const id = 'S0403';
  const fEnter = S.at('enter'), fLeave = S.at('leave'), fWrap = S.at('wrap'), fDef = S.at('deficit');
  const tSetup = wordF(id, /^Setup$/);
  const tEa = wordF(id, /^a,$/, 0), tEb = wordF(id, /^b\.$/, 0), tLa = wordF(id, /^a,$/, 1), tLb = wordF(id, /^b\.$/, 1), tEmpty = wordF(id, /^empty\.$/);
  const tDLeave = wordF(id, /^leave$/, 1), tDEnter = wordF(id, /^a,$/, 2), tDa = wordF(id, /^a\.$/);
  const run = 1 - ez(S, fDef, 12), def = ez(S, fDef + 6, 12);
  // run: back peg slot, front peg slot
  const back = ez(S, tEa + 8, 14) + ez(S, tEb + 8, 14);
  const front = ez(S, tLa, 14) + ez(S, tLb, 14);
  const endNames = ['_1', '_2', '_3'];
  const lit = S.f < tSetup ? -1 : S.f < tEa ? 0 : S.f < tEb ? 1 : S.f < tLa ? 2 : S.f < tLb ? 3 : S.f < fWrap ? 4 : 5;
  const tie = ez(S, tEmpty, 12);
  // deficit
  const dLit = S.f < fDef + 10 ? -1 : S.f < tDLeave ? 0 : S.f < tDEnter ? 1 : S.f < tDa ? 2 : 3;
  const dFront = ez(S, tDLeave + 6, 14), dBack = ez(S, tDEnter + 6, 14);
  return (
    <>
      <H color={C.teal}>Queues</H>
      <div style={{opacity: run}}>
        <PartChips parts={QPARTS} lit={lit} o={ez(S, 4, 12)} />
        <Lab x={110} y={370} s={26} c={C.dim} o={ez(S, tSetup, 10)}>a queue is <span style={{fontFamily: MONO, color: C.text}}>q(L,E)</span>: an open list <span style={{color: C.teal}}>L</span> and its end marker <span style={{color: C.gold}}>E</span> · setup: <span style={{fontFamily: MONO, color: C.text}}>Q = {SETUP}</span></Lab>
        <Lab x={1340} y={370} s={30} c={C.teal} o={ez(S, tLb + 16, 10)}>X = {QX}, Y = {QY}</Lab>
      </div>
      <div style={{opacity: def}}>
        <PartChips parts={DPARTS} lit={dLit} o={1} />
        <Lab x={110} y={370} s={26} c={C.dim}>an element can leave before it enters</Lab>
        <Lab x={1340} y={370} s={30} c={C.teal} o={ez(S, tDa, 10)}>X = {DX}</Lab>
      </div>
      {/* the washing line */}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        <line x1={LINE.x0} y1={LINE.y - 70} x2={LINE.x0} y2={LINE.y + 190} stroke="#7a5a3a" strokeWidth={10} />
        <line x1={LINE.x1} y1={LINE.y - 70} x2={LINE.x1} y2={LINE.y + 190} stroke="#7a5a3a" strokeWidth={10} opacity={1 - tie * run} />
        <line x1={LINE.x0} y1={LINE.y} x2={LINE.x1 - (LINE.x1 - pegX(2) - 40) * tie * run} y2={LINE.y} stroke="#d9d4c7" strokeWidth={4} />
      </svg>
      {/* run: cards a, b */}
      <div style={{opacity: run}}>
        <QCard i={0} t="a" drop={ez(S, tEa, 12)} dim={ez(S, tLa + 10, 10)} note={`X = ${QX}`} noteO={ez(S, tLa + 12, 10)} />
        <QCard i={1} t="b" drop={ez(S, tEb, 12)} dim={ez(S, tLb + 10, 10)} note={`Y = ${QY}`} noteO={ez(S, tLb + 12, 10)} />
        <Peg x={pegX(back) + 10} c={C.gold} label="E" sub={endNames[Math.round(back)]} o={ez(S, tSetup, 10)} />
        <Peg x={pegX(front) - 10} c={C.teal} label="L" up o={ez(S, tSetup, 10)} />
        <div style={{position: 'absolute', left: pegX(2) + 30, top: LINE.y - 24, padding: '2px 10px', borderRadius: 8, border: `2px solid ${C.dim}`, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.dim, background: C.bg, opacity: tie}}>[]</div>
      </div>
      <PlListing x={110} y={830} w={980} s={22} code={PROGS.queue} o={win(S, fEnter - 10, fDef) * 1} />
      {/* deficit: the front peg passes a blank card X, which 'a' later fills */}
      <div style={{opacity: def}}>
        <QCard i={0} t={S.f >= tDEnter + 10 ? 'a' : 'X'} drop={ez(S, tDLeave, 12)} note={S.f >= tDa ? `X = ${DX}` : 'X ?'} noteO={ez(S, tDLeave + 10, 10)} />
        <Peg x={pegX(dBack) + 10} c={C.gold} label="E" o={1} />
        <Peg x={pegX(dFront) - 10} c={C.teal} label="L" up o={1} />
      </div>
    </>
  );
};

// ================================================================ S0404 Difference lists
const DLS: {t: string; items: string[]; tail: string; e: number}[] = [
  {t: 'dl([a,b], [])', items: ['a', 'b'], tail: '[]', e: 2},
  {t: 'dl([a,b,c], [c])', items: ['a', 'b', 'c'], tail: '[]', e: 2},
  {t: 'dl([a,b|E], E)', items: ['a', 'b'], tail: 'E', e: 2},
  {t: 'dl([a,b,c|F], [c|F])', items: ['a', 'b', 'c'], tail: 'F', e: 2},
];
DLS.forEach(d => must(ask(PROGS.dl, `contents([a,b], ${d.t})`).sols.length > 0, 'contents ' + d.t));
const APDL = firstSol(PROGS.dl, 'append_dl(dl([a,b|M],M), dl([c|N],N), Z)');
const APDL_Z = APDL.find(([n]) => n === 'Z')![1]; // dl([a,b,c|_1],_1)
must(APDL_Z === 'dl([a,b,c|_1],_1)', 'append_dl');
const CONT = session(PROGS.dl, 'contents([a,b], dl([a,b,c],[c]))');
must(CONT.split('\n')[1] === '> yes', 'contents yes');
const DCW = 84, DGAP = 50, DSTEP = DCW + DGAP;
const SCW = 104, SGAP = 60, SSTEP = SCW + SGAP; // the press-stud pieces, drawn larger

export const S0404: React.FC = () => {
  const S = useS();
  const id = 'S0404';
  const fStud = S.at('stud'), fCont = S.at('contents');
  const tFour = wordF(id, /^four$/);
  const tLN = wordF(id, /^to$/, 2); // "… runs from L to N"
  const snap = ez(S, tLN, 16);
  const click = interpolate(S.f, [tLN + 14, tLN + 20, tLN + 32], [0, 1, 0], CL);
  const resO = ez(S, wordF(id, /^give$/), 12);
  return (
    <>
      <H color={C.violet}>Difference lists</H>
      {/* four difference lists that all hold [a,b] */}
      <div style={{opacity: 1 - ez(S, fStud, 12)}}>
        <Lab x={110} y={290} s={26} c={C.dim} o={ez(S, 6, 10)}><span style={{fontFamily: MONO, color: C.text}}>dl(L,E)</span>: a list L and a suffix E of it; it holds what is in L but not in E</Lab>
        {DLS.map((d, i) => {
          const o = ez(S, tFour - 30 + i * 8, 10); const y = 380 + i * 140;
          const x0 = 820;
          return (
            <div key={i} style={{opacity: o}}>
              <Pl1 x={110} y={y + 12} t={d.t} s={34} />
              <div style={{position: 'absolute', left: x0 - 12, top: y - 10, width: d.e * DSTEP - DGAP + 24, height: 82, borderRadius: 16, background: rgba(C.teal, 0.2), border: `2px solid ${rgba(C.teal, 0.6)}`}} />
              <Cells x={x0} y={y} items={d.items} tail={d.tail} cw={DCW} gap={DGAP} ch={62} s={30} />
              <Lab x={x0 + 26} y={y - 46} s={24} c={C.teal}>L</Lab>
              <Lab x={x0 + d.e * DSTEP + 20} y={y - 46} s={24} c={C.gold}>E</Lab>
            </div>
          );
        })}
      </div>
      {/* append by a press stud: X ends at M, Y starts at M */}
      <div style={{opacity: win(S, fStud, fCont)}}>
        <PlListing x={110} y={300} w={1300} s={28} code={PROGS.dl.split('\n')[1]} />
        <Lab x={110} y={524 + 100 * snap} s={30} c={C.dim}>X</Lab>
        <Cells x={300} y={510 + 100 * snap} items={['a', 'b']} tail={null} cw={SCW} gap={SGAP} ch={74} s={36} />
        <div style={{position: 'absolute', left: 300 + 2 * SSTEP - 40, top: 517 + 100 * snap, width: 60, height: 60, borderRadius: 30, background: 'radial-gradient(circle at 40% 35%, #f3f3f3, #9a9a9a)', border: '3px solid #5b5b5b', boxShadow: click > 0 ? `0 0 ${34 * click}px ${C.gold}` : undefined}} />
        <Lab x={300 + 2 * SSTEP - 22} y={452} s={30} c={C.gold}>M</Lab>
        <div style={{position: 'absolute', left: 0, top: -100 * snap}}>
          <Lab x={110} y={724} s={30} c={C.dim} o={1 - snap}>Y</Lab>
          <div style={{position: 'absolute', left: 300 + 2 * SSTEP - 40 + 240 * (1 - snap), top: 717, width: 60, height: 60, borderRadius: 30, background: 'radial-gradient(circle at 40% 35%, #d9d9d9, #7a7a7a)', border: '3px dashed #5b5b5b'}} />
          <Cells x={300 + 2 * SSTEP + 50 + 240 * (1 - snap)} y={710} items={['c']} tail="N" cw={SCW} gap={SGAP} ch={74} s={36} />
        </div>
        <Lab x={110} y={830} s={30} c={C.text} weight={600} o={snap}>one rule, no recursion, constant time</Lab>
        <div style={{opacity: resO}}>
          <Lab x={110} y={884} s={30} c={C.teal}>Z = {APDL_Z}</Lab>
          <Illus x={760} y={890} t="for example" />
        </div>
      </div>
      {/* contents */}
      <PlListing x={110} y={300} w={1300} s={30} code={PROGS.dl.split('\n')[0] + '\n' + CONT} o={win(S, fCont)} show={i => i < 2 ? 1 : ez(S, wordF(id, /^yes\.$/), 8)} />
      <div style={{opacity: win(S, fCont + 10)}}>
        <div style={{position: 'absolute', left: 300 - 12, top: 600 - 10, width: 2 * DSTEP - DGAP + 24, height: 82, borderRadius: 16, background: rgba(C.teal, 0.2), border: `2px solid ${rgba(C.teal, 0.6)}`}} />
        <Cells x={300} y={600} items={['a', 'b', 'c']} tail="[]" cw={DCW} gap={DGAP} ch={62} s={30} />
        <Lab x={300 + 26} y={554} s={24} c={C.teal}>L</Lab>
        <Lab x={300 + 2 * DSTEP + 20} y={554} s={24} c={C.gold}>E = [c]</Lab>
        <Lab x={300} y={700} s={28} c={C.text} weight={600}>contents: <span style={{fontFamily: MONO, color: C.teal}}>[a,b]</span></Lab>
      </div>
    </>
  );
};
