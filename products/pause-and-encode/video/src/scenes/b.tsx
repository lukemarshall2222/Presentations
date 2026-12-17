// Chapter 1 (second half): P1-W2 member (dial indicators), P1-W3 insert (patina: curves), P1-Q3, P1-W4 printtree (print wheel).
import React from 'react';
import {curves} from '@remotion/effects/curves';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {Fx} from '../fx';
import {QScene, QStrip, Banner, Answer, Listing, Pane, paneLines, Illus, Lab, Why, q, md, ez, lin, clamp01, lerp, typeIn, layoutTree, TNode} from '../motifs';
import {V, LST} from '../values';
import {STRIP1} from './a';

const NUMS_LIST = /\[5,3,8,1,4,7,9,3\]/.exec(LST.printtree)![0];

// ================================================================ S0105 P1-W2: member, one path down
/** A tree node with a small dial indicator on its face. ang: needle angle in degrees (0 = rest, + right, − left). */
const DialNode: React.FC<{x: number; y: number; v: React.ReactNode; ang?: number; glow?: number; lit?: number; r?: number}> = ({x, y, v, ang = 0, glow = 0, lit = 0, r = 46}) => (
  <g transform={`translate(${x},${y})`}>
    {glow > 0 ? <circle r={r + 14} fill={rgba(C.green, 0.25 * glow)} stroke={rgba(C.green, 0.9 * glow)} strokeWidth={4} /> : null}
    <circle r={r} fill="url(#disc)" stroke={lit > 0 ? C.gold : C.steelD} strokeWidth={lit > 0 ? 4 : 3} />
    <text y={-8} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={32} fill="#0a1422">{v}</text>
    <path d={`M${-r * 0.55},${r * 0.62} A${r * 0.62},${r * 0.62} 0 0 1 ${r * 0.55},${r * 0.62}`} fill="none" stroke="#33404f" strokeWidth={2.5} transform={`translate(0,${-r * 0.2})`} />
    <line x1={0} y1={r * 0.62} x2={Math.sin(ang * Math.PI / 180) * r * 0.5} y2={r * 0.62 - Math.cos(ang * Math.PI / 180) * r * 0.5} stroke={C.red} strokeWidth={3.5} strokeLinecap="round" />
    <circle cy={r * 0.62} r={4} fill="#33404f" />
  </g>
);
export const S0105: React.FC = () => {
  const S = useS();
  const code = LST.member;
  const show = typeIn(S, code, 18, 70);
  const nodes = layoutTree(V.p1.nums, 1150, 330, 105, 150);
  const by = (v: number) => nodes.find(n => n.v === v)!;
  const STEP = 20;
  // a search: for each visited value, the frame its dial moves, and its direction
  const run = (path: string[], k0: string, step: number, d0: number) => path.map((p, i) => ({v: p === 'empty' ? null : +p.slice(0, -1), dir: p.slice(-1), f: S.at(k0, d0 + i * step)}));
  const r7 = run(V.p1.path7, 'left', STEP, 6), r6 = run(V.p1.path6, 'six', 8, 2);
  const active = S.on('six') ? r6 : r7;
  const angOf = (v: number) => {
    let a = 0;
    for (const st of active) if (st.v === v && S.f >= st.f) a = st.dir === '>' ? 55 : st.dir === '<' ? -55 : 0;
    return a;
  };
  const visited = (rs: typeof r7) => rs.filter(st => st.v !== null && S.f >= st.f).map(st => st.v as number);
  const v7 = S.on('six') ? [] : visited(r7), v6 = S.on('six') ? visited(r6) : [];
  const vis = [...v7, ...v6];
  const found = r7[r7.length - 1];
  const glow7 = S.on('six') ? 0 : clamp01((S.f - found.f) / 10);
  const emp = r6[r6.length - 1];
  const empO = clamp01((S.f - emp.f) / 8);
  const n7 = by(7);
  const ex = n7.x - 52, ey = n7.y + 130;
  return (
    <>
      <QStrip k={1} card={2} cards={3} text={STRIP1[1]} shrink />
      <Listing x={100} y={206} w={990} s={23} code={code} show={show} hl={[{at: 'rel', a: 7, b: 8}]} />
      <Pane x={100} y={520} w={990} s={23} lines={paneLines(LST.pane_member, ['left', 'six'], [STEP * 3 + 10, 14])} />
      <Why x={100} y={668} w={990} s={25} lines={[
        {at: 'left', d: 30, t: md('Only one path is ever followed.')},
        {at: 'rel', t: md('The relations come first, so `member intLt intEq` is already a membership test for int trees.')},
      ]} />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <defs><radialGradient id="disc" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stopColor="#eef3f9" /><stop offset="1" stopColor="#8f9db0" /></radialGradient></defs>
        {nodes.map(n => n.parent ? <line key={'e' + n.v} x1={n.parent.x} y1={n.parent.y} x2={n.x} y2={n.y} stroke={vis.includes(n.v as number) && vis.includes(n.parent.v as number) ? C.gold : rgba(C.steel, 0.45)} strokeWidth={vis.includes(n.v as number) && vis.includes(n.parent.v as number) ? 6 : 3} /> : null)}
        {empO > 0 ? <line x1={n7.x} y1={n7.y} x2={ex} y2={ey} stroke={C.gold} strokeWidth={6} strokeDasharray="10 8" opacity={empO} /> : null}
        {nodes.map(n => <DialNode key={n.v} x={n.x} y={n.y} v={n.v} ang={angOf(n.v as number)} lit={vis.includes(n.v as number) ? 1 : 0} glow={n.v === 7 ? glow7 : 0} />)}
        {empO > 0 ? <g opacity={empO} transform={`translate(${ex},${ey})`}>
          <circle r={38} fill="#1b2738" stroke={C.steelD} strokeWidth={3} strokeDasharray="6 5" />
          <text y={8} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={20} fill={C.dim}>Empty</text>
        </g> : null}
      </svg>
      <Lab x={n7.x + 30} y={n7.y + 60} s={30} mono wt={800} c={C.green} o={glow7}>{String(V.p1.member7)}</Lab>
      <Lab x={ex - 120} y={ey + 46} w={240} center s={30} mono wt={800} c={C.red} o={empO}>{String(V.p1.member6)}</Lab>
      <Lab x={1130} y={230} s={24} c={C.dim} o={lin(S, 0, 14, 20)}><span style={{fontFamily: MONO, color: C.text}}>nums</span>: built from <span style={{fontFamily: MONO}}>{NUMS_LIST}</span></Lab>
      <Lab x={1130} y={262} s={24} c={C.dim} o={lin(S, 'left', 10)}>{S.on('six') ? 'search for 6' : 'search for 7'}</Lab>
      <Illus x={1600} y={930} o={lin(S, 0, 14, 20)} t="dials: illustration" />
    </>
  );
};

// ================================================================ S0106 P1-W3: rebuild the path, share the rest
const P = {5: [1130, 330], 3: [1040, 470], 8: [1230, 470], 1: [985, 610], 4: [1095, 610]} as Record<number, [number, number]>;
const NEW = {7: [1520, 610], 8: [1610, 470], 5: [1510, 330]} as Record<number, [number, number]>;
const Disc: React.FC<{x: number; y: number; v: number; bright?: boolean; o?: number; s?: number}> = ({x, y, v, bright, o = 1, s = 1}) => o <= 0 ? null : (
  <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
    {bright ? <circle r={50} fill="none" stroke={rgba('#ffffff', 0.5)} strokeWidth={3} /> : null}
    <circle r={42} fill={bright ? 'url(#bright)' : 'url(#disc2)'} stroke={bright ? '#ffffff' : C.steelD} strokeWidth={3} />
    <text y={11} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={32} fill="#0a1422">{v}</text>
  </g>
);
export const S0106: React.FC = () => {
  const S = useS();
  const code = LST.insert;
  const show = typeIn(S, code, 18, 64);
  const n7 = ez(S, 'new', 14), n8 = ez(S, 'path', 14), n5 = ez(S, 'path', 14, 16);
  const patF0 = S.at('shared'), pat = clamp01((S.f - patF0) / 30);
  const links = ez(S, 'shared', 16, 14);
  const oldLbl = ez(S, 'old', 14);
  // the old tree's links are drawn inside the patina layer
  const oldTree = (
    <svg width={360} height={420} style={{position: 'absolute', left: 0, top: 0}}>
      <defs><radialGradient id="disc2" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stopColor="#eef3f9" /><stop offset="1" stopColor="#8f9db0" /></radialGradient></defs>
      <g transform="translate(-930,-260)">
        {[[5, 3], [5, 8], [3, 1], [3, 4]].map(([a, b]) => <line key={a + '-' + b} x1={P[a][0]} y1={P[a][1]} x2={P[b][0]} y2={P[b][1]} stroke={C.steel} strokeWidth={4} />)}
        {[5, 3, 8, 1, 4].map(v => <Disc key={v} x={P[v][0]} y={P[v][1]} v={v} />)}
      </g>
    </svg>
  );
  return (
    <>
      <QStrip k={1} card={2} cards={3} text={STRIP1[1]} />
      <Listing x={100} y={206} w={800} s={22} code={code} show={show} hl={[{at: 'path', a: 4, b: 5, until: 'shared'}]} />
      <Why x={100} y={420} w={790} s={25} lines={[
        {at: 'new', d: 40, t: md('An item already present gives back the same tree (`t as …` names it), so `3` is stored once.')},
        {at: 'path', t: md('Nothing is changed in place: new nodes only along the search path; every subtree off it is reused.')},
      ]} />
      <Answer x={100} y={690} w={790} at="old" s={28}>member follows one path; insert rebuilds that one path and shares the rest.</Answer>
      <Lab x={960} y={198} s={26} c={C.dim} o={lin(S, 0, 12, 20)}>insert <span style={{fontFamily: MONO, color: C.text}}>7</span> into the tree <span style={{fontFamily: MONO, color: C.text}}>5; 3, 8; 1, 4</span></Lab>
      {/* the old tree: curves (its only use) lowers its tone curve to aged bronze on "every subtree off the path is shared" */}
      <Fx x={930} y={260} w={360} h={420} effects={S.f >= patF0 ? [
        curves({points: [[0, 0], [0.5, 0.5 - 0.12 * pat], [1, 1 - 0.22 * pat]], channel: 'rgb'}),
        curves({points: [[0, 0], [0.5, 0.5 - 0.2 * pat], [1, 1 - 0.5 * pat]], channel: 'blue'}),
      ] : []}>{oldTree}</Fx>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <defs><radialGradient id="bright" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#c9d6e6" /></radialGradient></defs>
        {n8 > 0 ? <line x1={NEW[8][0]} y1={NEW[8][1]} x2={NEW[7][0]} y2={NEW[7][1]} stroke="#ffffff" strokeWidth={4} opacity={n8} /> : null}
        {n5 > 0 ? <line x1={NEW[5][0]} y1={NEW[5][1]} x2={NEW[8][0]} y2={NEW[8][1]} stroke="#ffffff" strokeWidth={4} opacity={n5} /> : null}
        {/* a thin link from the new root to the shared subtree */}
        {links > 0 ? <path d={`M${NEW[5][0] - 34},${NEW[5][1] + 26} Q${1330},${640} ${P[3][0] + 44},${P[3][1] + 10}`} fill="none" stroke={C.bronze} strokeWidth={3.5} strokeDasharray={`${900 * links} 900`} /> : null}
        <Disc x={NEW[7][0]} y={NEW[7][1] - (1 - n7) * 40} v={7} bright o={n7} />
        <Disc x={NEW[8][0]} y={NEW[8][1]} v={8} bright o={n8} s={0.8 + 0.2 * n8} />
        <Disc x={NEW[5][0]} y={NEW[5][1]} v={5} bright o={n5} s={0.8 + 0.2 * n5} />
      </svg>
      <Lab x={P[3][0] - 150} y={P[1][1] + 56} w={300} center s={22} c={C.bronze} o={links}>shared by both trees</Lab>
      <Lab x={1660} y={455} s={22} c={C.dim} o={n8}>rebuilt</Lab>
      <Lab x={P[5][0] - 100} y={P[5][1] - 80} w={200} center s={22} c={C.dim} o={oldLbl}>old root</Lab>
      <Lab x={NEW[5][0] - 100} y={NEW[5][1] - 80} w={200} center s={22} c={C.text} o={n5}>new root</Lab>
      <Lab x={960} y={730} s={22} c={C.dim} o={links}>old stock (patina): reused, never copied</Lab>
      <Illus x={960} y={770} o={links} t="patina: illustration" />
      <Banner at="un">Pass the comparisons in, and one definition serves every element type.</Banner>
    </>
  );
};

// ================================================================ S0107 P1-Q3
export const S0107: React.FC = () => (
  <QScene k={1} card={3} cards={3} y={200} s={46} text={q('Write `printtree`, which takes a tree and a function that prints one element, and prints the tree\'s contents in order. Then test everything on trees of integers and of strings.')} />
);

// ================================================================ S0108 P1-W4: the print wheel
const Wheel: React.FC<{x: number; y: number; glyphs: string; rot: number; c: string; o?: number}> = ({x, y, glyphs, rot, c, o = 1}) => o <= 0 ? null : (
  <g opacity={o} transform={`translate(${x},${y})`}>
    <circle r={48} fill="#1b2738" stroke={c} strokeWidth={4} />
    <g transform={`rotate(${rot})`}>
      {glyphs.split('').map((g, i) => {
        const a = (i / glyphs.length) * Math.PI * 2;
        return <text key={i} x={Math.sin(a) * 34} y={-Math.cos(a) * 34 + 6} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={15} fill={c} transform={`rotate(${(a * 180) / Math.PI} ${Math.sin(a) * 34} ${-Math.cos(a) * 34})`}>{g}</text>;
      })}
    </g>
    <circle r={10} fill={c} />
  </g>
);
export const S0108: React.FC = () => {
  const S = useS();
  const code = LST.printtree;
  const show = typeIn(S, code, 18, 70);
  const numsT = V.p1.numsPrint.split(' '), fruitT = V.p1.fruitPrint.split(' ');
  const nN = layoutTree(V.p1.nums, 1150, 440, 95, 92), nF = layoutTree(V.p1.fruit, 1160, 440, 130, 92);
  const SN = 16, SF = 18;
  const fW = S.at('walk', 8), fS = S.at('str', 24);
  const kN = S.f < fW ? -1 : Math.min(numsT.length - 1, Math.floor((S.f - fW) / SN));
  const kF = S.f < fS ? -1 : Math.min(fruitT.length - 1, Math.floor((S.f - fS) / SF));
  const swap = ez(S, 'str', 18);             // digit wheel off, lettered wheel on; nums → fruit
  const back = ez(S, 'comp', 14);           // lettered wheel pressed against nums
  const fruitMode = swap > 0.5 && back < 0.5;
  const nodes = fruitMode ? nF : nN;
  const order = fruitMode ? fruitT : numsT.map(Number);
  const k = fruitMode ? kF : kN;
  const cur = k >= 0 ? nodes.find(n => n.v === order[k]) : undefined;
  const cx = back > 0.5 ? 1440 + Math.sin(S.f * 1.3) * 6 * (1 - lin(S, 'comp', 24, 14)) : cur ? cur.x : 1150;
  const treeO = (fruitMode ? 1 : 1) * lin(S, 0, 12, 20);
  const flick = Math.abs(swap - 0.5) * 2;   // fades the tree out and back in around the swap
  const shown = (n: TNode) => fruitMode ? fruitT.slice(0, kF + 1).includes(n.v as string) : numsT.slice(0, kN + 1).includes(String(n.v));
  return (
    <>
      <QStrip k={1} card={3} cards={3} text={STRIP1[2]} shrink />
      <Listing x={100} y={200} w={1720} s={21} code={code} show={show} />
      <Pane x={100} y={398} w={940} s={21} lines={paneLines(LST.pane_print, [0, 'walk', 'str', 'str', 'kiwi', 'kiwi', 'comp', 'comp'], [28, numsT.length * SN + 14, 0, 24 + fruitT.length * SF + 10, 0, 30, -10, 14])} />
      <Why x={100} y={740} w={930} s={24} lines={[
        {at: 'walk', d: 30, t: 'In order means left subtree, element, right subtree, so a search tree prints sorted.'},
        {at: 'walk', d: numsT.length * SN, t: md('The duplicate `3` appears once.')},
      ]} />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} opacity={treeO}>
        <g opacity={swap > 0 && back === 0 ? flick : back > 0 ? Math.abs(back - 0.5) * 2 : 1}>
          {nodes.map(n => n.parent ? <line key={'e' + n.v} x1={n.parent.x} y1={n.parent.y} x2={n.x} y2={n.y} stroke={rgba(C.steel, 0.5)} strokeWidth={3} /> : null)}
          {nodes.map(n => <g key={String(n.v)} transform={`translate(${n.x},${n.y})`}>
            <rect x={fruitMode ? -54 : -32} y={-26} width={fruitMode ? 108 : 64} height={52} rx={12} fill={shown(n) ? rgba(C.gold, 0.25) : '#1b2738'} stroke={cur === n ? C.gold : C.steelD} strokeWidth={cur === n ? 4 : 2.5} />
            <text y={10} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={fruitMode ? C.str : C.int}>{String(n.v)}</text>
          </g>)}
        </g>
        {/* the carriage on its rail, with the wheel */}
        <line x1={1100} y1={720} x2={1800} y2={720} stroke={C.steelD} strokeWidth={6} strokeLinecap="round" />
        <g transform={`translate(${cx},0)`}>
          <rect x={-60} y={700} width={120} height={40} rx={8} fill="#3b4757" stroke={C.steel} strokeWidth={2} />
          <line x1={0} y1={cur && !back ? cur.y + 30 : 640} x2={0} y2={700} stroke={rgba(C.gold, 0.6)} strokeWidth={2} strokeDasharray="5 5" />
          <Wheel x={0} y={790} glyphs="0123456789" rot={-S.f * 4} c={C.int} o={1 - swap} />
          <Wheel x={0} y={790 - (1 - swap) * 60} glyphs="abcdefghijklmnopqrstuvwxyz" rot={-S.f * 3} c={C.str} o={swap} />
        </g>
        {/* the paper strip */}
        <rect x={1100} y={860} width={700} height={56} rx={6} fill={C.paper} />
        <text x={1120} y={899} fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.ink}>{swap > 0.5 ? fruitT.slice(0, kF + 1).join(' ') : numsT.slice(0, kN + 1).join(' ')}</text>
      </svg>
      {back > 0.5 ? <Lab x={1520} y={760} s={24} c={C.red} wt={700}>won't engage</Lab> : null}
      <Lab x={1100} y={384} s={24} c={C.dim} o={treeO}><span style={{fontFamily: MONO, color: C.text}}>{fruitMode ? 'fruit' : 'nums'}</span></Lab>
      <Illus x={1520} y={386} o={treeO} t="print wheel: illustration" />
      <Banner at="comp" d={14}>The caller decides how an element looks; the tree decides the order.</Banner>
    </>
  );
};
void lerp; void FONT;
