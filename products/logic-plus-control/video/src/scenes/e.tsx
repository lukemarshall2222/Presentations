// Chapters 6 and 7: cuts; close.
import React from 'react';
import {tear} from '@remotion/effects/tear';
import {hue} from '@remotion/effects/hue';
import {C, FONT, MONO, In, T, H, rgba, useS, Ring, interpolate, CL} from '../kit';
import {
  trace, ask, session, solText, paintPl, PlListing, SearchTree, MusicBox, Fx, Illus, PROGS, CUT_B, EX1110_CUT, BST1,
  TNode, TPos, clamp01, lerp,
} from '../motifs';
import timingJson from '../timing.json';
import {LEAD} from '../timeline.mjs';

const TIMING = timingJson as Record<string, {words: {w: string; s: number}[]; cues: Record<string, number>}>;
/** The frame (scene-local) of word i (0-based) of a scene's narration: follows the real audio once it exists. */
const wf = (id: string, i: number) => {
  const w = TIMING[id].words[Math.min(i, TIMING[id].words.length - 1)];
  return Math.round((w.s + LEAD) * 30) - 2;
};
type SS = ReturnType<typeof useS>;
const ez = (S: SS, f0: number, dur = 18) => interpolate(S.f, [f0, f0 + dur], [0, 1], {...CL, easing: (t: number) => 1 - Math.pow(1 - t, 3)});
const fadeOut = (S: SS, f0: number, dur = 10) => 1 - interpolate(S.f, [f0, f0 + dur], [0, 1], CL);

const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; mono?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 26, w, center, o = 1, mono, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: 700, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.3, opacity: o, ...style}}>{children}</div>
);
/** A goal box, centred on (x, y). */
const NB: React.FC<{x: number; y: number; t: string; c?: string; o?: number; s?: number; dashed?: boolean; glow?: number; plain?: boolean}> = ({x, y, t, c = C.blue, o = 1, s = 24, dashed, glow = 0, plain}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', opacity: o, padding: `${s * 0.25}px ${s * 0.55}px`, borderRadius: 10, border: `2px ${dashed ? 'dashed' : 'solid'} ${rgba(c, 0.85)}`, background: rgba(c, 0.12 + 0.22 * glow), fontFamily: MONO, fontSize: s, fontWeight: 600, color: C.text, whiteSpace: 'nowrap', boxShadow: glow > 0 ? `0 0 ${20 * glow}px ${rgba(c, 0.7)}` : undefined}}>{plain ? t : paintPl(t)}</div>
);
const Line: React.FC<{x1: number; y1: number; x2: number; y2: number; c?: string; o?: number; w?: number; dash?: string}> = ({x1, y1, x2, y2, c = C.line, o = 1, w = 3, dash}) => (
  <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}><line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth={w} strokeDasharray={dash} opacity={o} strokeLinecap="round" /></svg>
);
/** A small subtree triangle under (x, y). */
const Tri: React.FC<{x: number; y: number; c?: string; o?: number}> = ({x, y, c = C.line, o = 1}) => (
  <svg style={{position: 'absolute', left: x - 40, top: y, overflow: 'visible'}} width={80} height={60} opacity={o}><polygon points="40,0 4,56 76,56" fill={rgba(c, 0.12)} stroke={c} strokeWidth={3} /></svg>
);
/** A dark sheet of paper with faint rules: the search tree is drawn on it. */
const Sheet: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, borderRadius: 14, background: `repeating-linear-gradient(180deg, #161d38 0px, #161d38 37px, ${rgba(C.line, 0.35)} 38px), #161d38`, border: `2px solid ${rgba(C.slate, 0.25)}`, boxShadow: '0 20px 50px rgba(0,0,0,0.45)'}} />
);
/** A perforated line from (x1,y1) to (x2,y2). */
const Perf: React.FC<{x1: number; y1: number; x2: number; y2: number; o?: number}> = ({x1, y1, x2, y2, o = 1}) => (
  <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1} opacity={o}>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.red} strokeWidth={4} strokeDasharray="3 9" strokeLinecap="round" />
    <text x={x1 + 8} y={y1 + 4} fill={C.red} fontFamily={MONO} fontSize={26} fontWeight={800}>!</text>
  </svg>
);

// ================================================================ S0601 What a cut does
const B3 = 'b :- c.\nb :- d.\nb :- e.\nc.\nd.\ne.\ng.';
const B3T = trace(B3, 'b, g', 20, 2);
const B3C = trace(B3.replace('b :- d.', 'b :- !, d.'), 'b, g', 20, 2);
const gG = (s: string) => s.replace(/\bg\b/g, 'G');
const TA = trace(PROGS.cutA, 'a(X)');
const TB = trace(CUT_B, 'a(X)');
const SESA = session(PROGS.cutA, 'a(X)');
const SESB = session(CUT_B, 'a(X)');
// right tree, relative to (RX, RY)
const RX = 1600, RY = 380;
const posA: Record<number, TPos> = {0: {x: 0, y: 0}, 1: {x: -140, y: 145}, 2: {x: -250, y: 290}, 3: {x: -40, y: 290}, 4: {x: -40, y: 430}, 5: {x: 170, y: 145}, 6: {x: 170, y: 290}};
const posB: Record<number, TPos> = {0: {x: 0, y: 0}, 1: {x: -140, y: 145}, 2: {x: -250, y: 290}, 3: {x: -250, y: 430}, 4: {x: -40, y: 290}, 5: {x: 170, y: 145}, 6: {x: 170, y: 290}};
const TPL = ['B', ':-', 'C₁,', '…,', 'Cⱼ₋₁,', '!,', 'Cⱼ₊₁,', '…,', 'Cₖ.'];
const TPX = [0, 70, 160, 270, 360, 530, 620, 790, 880];
export const S0601: React.FC = () => {
  const S = useS();
  const id = 'S0601';
  const bOn = S.at('b'), axOn = S.at('ax');
  const introO = fadeOut(S, bOn - 6);
  // left: b with three rules
  const fCut1 = wf(id, 86), fNever = wf(id, 93);
  const cut1 = S.f >= fCut1;
  const tear1 = interpolate(S.f, [fNever, fNever + 26], [0, 1.6], CL);
  const gone1 = interpolate(S.f, [fNever + 20, fNever + 40], [1, 0], CL);
  // right: a(X)
  const fChange = wf(id, 110), fOff = wf(id, 126), fOnly = wf(id, 128);
  const cut2 = S.f >= fChange;
  const tear2 = interpolate(S.f, [fOff, fOff + 26], [0, 1.6], CL);
  const gone2 = interpolate(S.f, [fOff + 20, fOff + 40], [1, 0], CL);
  const LX = 600, LY = 440;
  const lc = [{x: LX - 260, t: gG(B3T[1].goal)}, {x: LX, t: gG((cut1 ? B3C : B3T)[3].goal)}, {x: LX + 260, t: gG(B3T[5].goal)}];
  const ly = LY + 170;
  const nodesB = TB.map(n => n.id === 4 ? {...n, kind: 'goal' as const} : n);
  const rightTree = cut2 ? nodesB : TA;
  const rightPos = cut2 ? posB : posA;
  const rO = S.ease(axOn, 14);
  const swap = interpolate(S.f, [fChange, fChange + 10], [0, 1], CL);
  return (
    <>
      <H color={C.red}>What a cut does</H>
      <In at={0} x={0} y={0} from="fade"><Sheet x={90} y={250} w={1740} h={760} /></In>
      {/* intro, until the b example */}
      <div style={{opacity: introO}}>
        <In at={0} d={8} x={170} y={300}><T s={38} w={700}><span style={{fontFamily: MONO, color: C.red, fontWeight: 800}}>!</span>&nbsp; prunes the part of the search tree not yet explored</T></In>
        <In at={wf(id, 17)} x={170} y={370}><T s={34} c={C.slate}>saves futile searching · gives a kind of negation</T></In>
        <In at={wf(id, 33)} x={170} y={430}><T s={34} c={C.slate}>impure: the program must be read as a <span style={{color: C.amber}}>procedure</span></T></In>
        <In at="rule" x={0} y={0} from="fade">
          {TPL.map((t, i) => (
            <div key={i} style={{position: 'absolute', left: 300 + TPX[i], top: 620, fontFamily: t === ':-' || t === '!,' ? MONO : FONT, fontStyle: t.startsWith('C') || t === 'B' ? 'italic' : undefined, fontSize: 50, fontWeight: 700, color: t === '!,' ? C.red : t === ':-' ? C.violet : C.text}}>{t}</div>
          ))}
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
            <path d={`M ${300 + TPX[5] + 10} 612 C ${300 + TPX[5] - 40} 500, ${320} 500, ${312} 606`} fill="none" stroke={C.red} strokeWidth={5} strokeDasharray={900} strokeDashoffset={900 * (1 - S.ease('rule', 30, 20))} />
            <polygon points={`${312},${612} ${302},${588} ${326},${592}`} fill={C.red} opacity={S.lin('rule', 6, 46)} />
            <line x1={300 + TPX[2]} y1={700} x2={300 + TPX[5] - 20} y2={700} stroke={C.red} strokeWidth={4} opacity={S.lin('rule', 8, 40)} />
          </svg>
          <In at="rule" d={40} x={300 + TPX[2]} y={716} w={1300}><T s={28} c={C.red} w={700}>when backtracking reaches the cut: straight back past these and the head,</T><T s={28} c={C.red} w={700}>trying no other rules for any of them</T></In>
        </In>
      </div>
      {/* left: b, G */}
      <In at="b" x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: 130, top: 285}}>
          <PlListing x={0} y={0} w={300} s={26} code={['b :- c.', cut1 ? 'b :- !, d.' : 'b :- d.', 'b :- e.'].join('\n')} hl={[{at: fCut1, a: 2, b: 2, c: C.red}]} />
        </div>
        <NB x={LX} y={LY} t="b, G" s={30} />
        <Line x1={LX} y1={LY + 26} x2={lc[0].x} y2={ly - 26} />
        <Line x1={LX} y1={LY + 26} x2={lc[1].x} y2={ly - 26} />
        <NB x={lc[0].x} y={ly} t={lc[0].t} s={30} />
        <NB x={lc[1].x} y={ly} t={lc[1].t} s={30} glow={cut1 ? 1 - S.lin(fCut1 + 10, 20) : 0} c={cut1 ? C.red : C.blue} />
        <Tri x={lc[0].x} y={ly + 34} /><Tri x={lc[1].x} y={ly + 34} />
        {/* the third branch: on a scrap of paper that tears off */}
        {S.f < fNever ? (
          <>
            <Line x1={LX} y1={LY + 26} x2={lc[2].x} y2={ly - 26} />
            <NB x={lc[2].x} y={ly} t={lc[2].t} s={30} />
            <Tri x={lc[2].x} y={ly + 34} />
          </>
        ) : (
          <div style={{opacity: gone1}}>
            <Fx x={620} y={LY + 26} w={360} h={260} effects={[tear({progress: tear1, angle: 0, rotation: 24, jaggedness: 14})]}>
              <div style={{position: 'absolute', left: 180, top: 0, right: 0, bottom: 0, background: '#1c2443', borderRadius: 8}} />
              <Line x1={LX - 620} y1={0} x2={lc[2].x - 620} y2={ly - 26 - LY - 26} />
              <NB x={lc[2].x - 620} y={ly - LY - 26} t={lc[2].t} s={30} />
              <Tri x={lc[2].x - 620} y={ly + 34 - LY - 26} />
            </Fx>
          </div>
        )}
        {cut1 ? <Perf x1={800} y1={LY + 26} x2={800} y2={LY + 280} o={S.lin(fCut1 + 8, 10) * (S.f < fNever ? 1 : gone1)} /> : null}
        {S.f >= fNever + 30 ? <In at={fNever + 30} x={lc[2].x - 60} y={ly - 22}><T s={26} c={C.red} w={700}>never tried</T></In> : null}
      </In>
      {/* right: a(X), without and with the cut */}
      <div style={{opacity: rO}}>
        {S.f >= axOn ? (
          <>
            <div style={{position: 'absolute', left: 960, top: 290}}>
              <PlListing x={0} y={0} w={330} s={26} code={(cut2 ? CUT_B : PROGS.cutA)} hl={[{at: fChange, a: 3, b: 3, c: C.red}]} />
            </div>
            <div style={{position: 'absolute', left: 960, top: 600, opacity: 1}}>
              <PlListing x={0} y={0} w={330} s={26} code={cut2 ? SESB : SESA} hl={cut2 ? [{at: fOnly, a: 2, b: 2, c: C.green}] : []} />
            </div>
            <div style={{opacity: cut2 ? swap : 1}}>
              <SearchTree nodes={rightTree.filter(n => !(cut2 && n.id === 4))} x={RX} y={RY} pos={rightPos} s={26} hot={i => (cut2 && i === 6 ? S.lin(fOnly, 10) : 0)} />
            </div>
            {cut2 ? (S.f < fOff ? (
              <SearchTree nodes={nodesB.filter(n => n.id === 4)} x={RX} y={RY} pos={posB} s={26} />
            ) : (
              <div style={{opacity: gone2}}>
                <Fx x={RX - 180} y={RY + 165} w={220} h={180} effects={[tear({progress: tear2, angle: 0, rotation: 24, jaggedness: 10})]}>
                  <div style={{position: 'absolute', left: 110, top: 0, right: 0, bottom: 0, background: '#1c2443', borderRadius: 8}} />
                  <SearchTree nodes={nodesB.filter(n => n.id === 4)} x={180} y={-165} pos={posB} s={26} />
                </Fx>
              </div>
            )) : null}
            {cut2 ? <Perf x1={RX - 70} y1={RY + 170} x2={RX - 70} y2={RY + 340} o={S.lin(fChange + 10, 10) * (S.f < fOff ? 1 : gone2)} /> : null}
          </>
        ) : null}
      </div>
    </>
  );
};

// ================================================================ S0602 A cut between guess and verify
const T10 = trace(PROGS.ex1110, 'a(Z)');
const T10C = trace(EX1110_CUT, 'a(Z)');
const MINI = ['a(2)', 'a(3)', 'a(4)'].map(q => trace(EX1110_CUT, q));
const ANS10 = ask(PROGS.ex1110, 'a(Z)').sols.map(s => s[0][1]);
const ANS10C = ask(EX1110_CUT, 'a(Z)').sols.map(s => s[0][1]);
const MX = 0, MY = 0;
void MX; void MY;
const pos10: Record<number, TPos> = {0: {x: 1280, y: 300}, 1: {x: 1150, y: 410}, 12: {x: 1690, y: 410}, 13: {x: 1690, y: 520}, 2: {x: 1040, y: 520}, 9: {x: 1470, y: 520}, 3: {x: 820, y: 630}, 5: {x: 1040, y: 630}, 7: {x: 1260, y: 630}, 10: {x: 1470, y: 630}, 4: {x: 820, y: 740}, 6: {x: 1040, y: 740}, 8: {x: 1260, y: 740}, 11: {x: 1470, y: 740}};
const pos10C: Record<number, TPos> = {0: {x: 1280, y: 300}, 1: {x: 1150, y: 410}, 9: {x: 1690, y: 410}, 10: {x: 1690, y: 520}, 2: {x: 1040, y: 520}, 8: {x: 1470, y: 520}, 3: {x: 820, y: 630}, 6: {x: 1040, y: 630}, 7: {x: 1260, y: 630}, 4: {x: 820, y: 760}, 5: {x: 820, y: 870}};
/** Where the lost answers would have been, under the pruned branches (from the tree without the cut). */
const GHOST = [{x: 1040, y: 740, t: 'Z = 2'}, {x: 1260, y: 740, t: 'Z = 3'}, {x: 1470, y: 630, t: 'Z = 4'}];
const Drawbridge: React.FC<{x: number; y: number; lift: number; o?: number; s?: number}> = ({x, y, lift, o = 1, s = 1}) => (
  <svg style={{position: 'absolute', left: x - 60 * s, top: y - 50 * s, overflow: 'visible'}} width={120 * s} height={100 * s} opacity={o}>
    <g transform={`scale(${s})`}>
      <rect x={6} y={30} width={18} height={50} fill={C.slate} rx={3} />
      <rect x={96} y={30} width={18} height={50} fill={C.slate} rx={3} />
      <path d="M6,30 v-8 h5 v6 h3 v-6 h4 v6 h3 v-6 h4 v8 z M96,30 v-8 h5 v6 h3 v-6 h4 v6 h3 v-6 h4 v8 z" fill={C.slate} />
      <g transform={`rotate(${-80 * lift} 24 70)`}><rect x={24} y={64} width={72} height={10} rx={3} fill={C.amber} /></g>
      <line x1={22} y1={34} x2={lerp(94, 30, lift)} y2={lerp(66, 0, lift)} stroke={C.dim} strokeWidth={2} />
    </g>
  </svg>
);
export const S0602: React.FC = () => {
  const S = useS();
  const id = 'S0602';
  const qOn = S.at('question'), aOn = S.at('answer'), mOn = S.at('mini'), bOn = S.at('bridge');
  const inPause = S.f >= qOn && S.f < aOn;
  const leafOn = (k: number) => k < 3 ? wf(id, 19) + k * 6 : k === 3 ? wf(id, 25) : wf(id, 30);
  const cutProg = S.f >= bOn;
  const fKeeps = wf(id, 55), fDrops = wf(id, 60);
  const treeO = S.f < qOn ? 1 : S.f < aOn ? 0 : 1 - S.lin(mOn - 4, 10);
  const lift = S.f >= aOn ? ez(S, fKeeps, 18) : 0;
  const grey = S.f >= aOn ? S.lin(aOn + 4, 12) : 0;
  // which tree: plain until the bridge, then the cut tree (all branches drawn plainly until the answer)
  const cutTree = S.f >= bOn;
  const nodes = cutTree ? T10C.map(n => n.kind === 'pruned' && S.f < aOn ? {...n, kind: 'goal' as const} : n) : T10;
  const pos = cutTree ? pos10C : pos10;
  const leafOf = (n: TNode) => {
    if (!cutTree) { const k = [4, 6, 8, 11, 13].indexOf(n.id); return k < 0 ? 1 : S.lin(leafOn(k), 10); }
    return 1;
  };
  return (
    <>
      <H color={C.red}>A cut between guess and verify</H>
      <In at={0} x={100} y={280}>
        <PlListing x={0} y={0} w={560} s={26} code={cutProg ? EX1110_CUT : PROGS.ex1110} hl={[{at: bOn, a: 3, b: 3, c: C.red}]} />
      </In>
      <In at={wf(id, 19)} x={100} y={720} out={qOn}><T s={30} c={C.slate}>guess, then verify: <span style={{fontFamily: MONO, color: C.text}}>a(Z)</span> has {ANS10.length} answers</T><T s={30} c={C.slate} style={{marginTop: 8}}>{ANS10.map(a => <span key={a} style={{fontFamily: MONO, color: C.green, marginRight: 22}}>{a}</span>)}</T></In>
      {/* the tree, hidden during the countdown */}
      <div style={{opacity: treeO}}>
        {S.f < mOn + 12 ? (
          <SearchTree nodes={nodes} x={0} y={0} pos={pos} s={22} shown={i => leafOf(nodes[i])} hot={i => (S.f >= aOn && cutTree && (i === 5 || i === 10) ? S.lin(aOn, 10) : 0)} />
        ) : null}
        {/* answers lost under the cut: lit until the answer, then grey and struck */}
        {cutTree ? GHOST.map((g, k) => (
          <div key={k} style={{position: 'absolute', left: g.x, top: g.y, transform: 'translate(-50%,-50%)', textAlign: 'center', opacity: S.f < aOn ? 1 : 1 - 0.55 * grey}}>
            <div style={{display: 'inline-block', padding: '4px 11px', borderRadius: 10, border: `2px solid ${rgba(S.f < aOn ? C.green : C.dim, 0.7)}`, fontFamily: MONO, fontSize: 22, fontWeight: 800, color: S.f < aOn ? C.green : C.dim, textDecoration: S.f >= aOn ? 'line-through' : undefined}}>yes</div>
            <div style={{fontFamily: MONO, fontSize: 18, color: S.f < aOn ? C.green : C.dim, marginTop: 4, textDecoration: S.f >= aOn ? 'line-through' : undefined}}>{g.t}</div>
          </div>
        )) : null}
        {cutTree ? <Drawbridge x={820} y={697} lift={lift} o={S.lin(bOn, 10)} /> : null}
      </div>
      {/* the question, alone with the rules during the countdown */}
      <In at="question" x={760} y={330} out="answer" from="fade">
        <T s={44} w={800}>With the cut in <span style={{fontFamily: MONO, color: C.text}}>b</span>’s first rule,</T>
        <T s={44} w={800} style={{marginTop: 10}}>which answers of <span style={{fontFamily: MONO}}>a(Z)</span> survive?</T>
      </In>
      <Ring x={1240} y={700} />
      {/* the answer */}
      <In at="answer" d={4} x={100} y={720} out={mOn}>
        <T s={34} w={800} c={C.green}>survive: {ANS10C.map(a => <span key={a} style={{fontFamily: MONO, marginRight: 22}}>{a}</span>)}</T>
        <T s={28} c={C.slate} style={{marginTop: 10}}>the cut keeps <span style={{fontFamily: MONO}}>g</span>’s first value</T>
        <T s={28} c={C.slate} style={{opacity: S.lin(fDrops, 10)}}>and drops <span style={{fontFamily: MONO}}>b</span>’s second rule</T>
      </In>
      {/* three small trees */}
      {S.f >= mOn ? MINI.map((tr, k) => {
        const cx = [830, 1150, 1500][k];
        const p: Record<number, TPos> = k < 2
          ? {0: {x: 0, y: 0}, 1: {x: 0, y: 100}, 2: {x: 0, y: 200}, 3: {x: 0, y: 300}, 4: {x: 0, y: 420}, 5: {x: 0, y: 520}}
          : {0: {x: 0, y: 0}, 1: {x: 0, y: 100}, 2: {x: -100, y: 200}, 3: {x: 100, y: 200}, 4: {x: 100, y: 300}, 5: {x: 100, y: 400}};
        const f0 = [wf(id, 75), wf(id, 76), wf(id, 78)][k];
        const keep = (n: TNode) => p[n.id] !== undefined;
        return (
          <div key={k} style={{opacity: S.lin(f0, 12)}}>
            <SearchTree nodes={tr} x={cx} y={330} pos={p} s={22} include={keep} hot={i => (k === 2 && i === 2 ? S.lin(wf(id, 95), 10) : 0)} />
            {k < 2 ? <Drawbridge x={cx} y={330 + 360} lift={0} s={0.7} /> : null}
          </div>
        );
      }) : null}
      {S.f >= mOn ? <In at={wf(id, 95)} x={1310} y={900}><T s={26} c={C.red} w={700}>fails before the cut: the bridge never lifts</T></In> : null}
      {S.f >= mOn ? <In at={wf(id, 82)} x={700} y={900}><T s={26} c={C.slate} w={700}>Z known: no backtracking needed</T></In> : null}
    </>
  );
};

// ================================================================ S0603 Green cuts and red cuts
/** Shortens search-tree goals: each node(K,…) subterm becomes nodeK (the subtree rooted at K). */
const abbr = (s: string) => {
  let out = ''; let i = 0;
  while (i < s.length) {
    if (s.startsWith('node(', i)) {
      let d = 0, j = i + 4;
      for (; j < s.length; j++) { if (s[j] === '(') d++; else if (s[j] === ')') { d--; if (d === 0) break; } }
      const k = s.slice(i + 5).match(/^-?\d+/)![0];
      out += `node${k}`; i = j + 1;
    } else out += s[i++];
  }
  return out;
};
const TM = trace(PROGS.bst, `member(1, ${BST1})`, 40, 12).map(n => ({...n, goal: abbr(n.goal)}));
const TMC = trace(PROGS.bstcut, `member(1, ${BST1})`, 40, 12).map(n => ({...n, goal: abbr(n.goal)}));
const ANS_M = ask(PROGS.bst, `member(1, ${BST1})`).sols.length, ANS_MC = ask(PROGS.bstcut, `member(1, ${BST1})`).sols.length;
const posM: Record<number, TPos> = {0: {x: 300, y: 0}, 1: {x: 210, y: 72}, 9: {x: 610, y: 72}, 2: {x: 210, y: 144}, 3: {x: 210, y: 216}, 8: {x: 610, y: 216}, 4: {x: 210, y: 288}, 5: {x: 110, y: 360}, 6: {x: 410, y: 360}, 7: {x: 410, y: 432}};
const posMC: Record<number, TPos> = {0: {x: 300, y: 0}, 1: {x: 210, y: 62}, 11: {x: 610, y: 62}, 2: {x: 210, y: 124}, 3: {x: 210, y: 186}, 4: {x: 210, y: 248}, 10: {x: 610, y: 248}, 5: {x: 210, y: 310}, 6: {x: 210, y: 372}, 7: {x: 100, y: 434}, 8: {x: 420, y: 434}, 9: {x: 420, y: 496}};
const BSTCUT_SHOWN = PROGS.bstcut;
/** The S0602 cut tree, drawn in one colour (for the hue swing). */
const MonoTree: React.FC<{c: string; ox: number; oy: number}> = ({c, ox, oy}) => (
  <div style={{position: 'absolute', left: 0, top: 0}}>
    {T10C.filter(n => n.parent !== null).map(n => { const a = pos10C[n.parent!], b = pos10C[n.id]; return <Line key={'l' + n.id} x1={a.x + ox} y1={a.y + oy + 18} x2={b.x + ox} y2={b.y + oy - 18} c={c} o={n.kind === 'pruned' ? 0.5 : 0.9} dash={n.kind === 'pruned' ? '6 8' : undefined} />; })}
    {T10C.map(n => (
      <NB key={n.id} x={pos10C[n.id].x + ox} y={pos10C[n.id].y + oy} t={n.kind === 'yes' ? `yes  ${n.ans}` : n.goal} c={c} s={21} dashed={n.kind === 'pruned'} o={n.kind === 'pruned' ? 0.55 : 1} plain />
    ))}
  </div>
);
const ruleCount = (prog: string, f: string) => prog.split('\n').filter(l => l.startsWith(f + '(')).length;
const CHOICE = [
  {g: 'a(Z)', left: ruleCount(PROGS.ex1110, 'a') - 1, what: 'rule', drop: false},
  {g: 'b(Z)', left: ruleCount(PROGS.ex1110, 'b') - 1, what: 'rule', drop: true},
  {g: 'g(Z)', left: ruleCount(PROGS.ex1110, 'g') - 1, what: 'fact', drop: true},
];
export const S0603: React.FC = () => {
  const S = useS();
  const id = 'S0603';
  const redOn = S.at('red'), memOn = S.at('memory');
  const f2 = wf(id, 28), f1 = wf(id, 35), fUse = wf(id, 45), fSame = wf(id, 47), fRed = wf(id, 63), fUntil = wf(id, 75);
  const firstO = fadeOut(S, redOn - 4, 12);
  const rev = (tree: TNode[], f0: number) => (i: number) => S.lin(f0 + tree.findIndex(n => n.id === i) * 3, 8);
  const degrees = -140 * ez(S, fRed, 22);
  return (
    <>
      <H color={C.green}>Green cuts and red cuts</H>
      <div style={{opacity: firstO}}>
        <In at={0} x={100} y={262}>
          <div style={{boxSizing: 'border-box', width: 1080, padding: '12px 22px', borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.green, 0.5)}`}}>
            {BSTCUT_SHOWN.split('\n').map((ln, i) => {
              const [a, b] = ln.split('!');
              return <div key={i} style={{fontFamily: MONO, fontSize: 25, lineHeight: 1.42, whiteSpace: 'pre'}}>{paintPl(a)}{b !== undefined ? <><span style={{color: C.green, fontWeight: 800}}>!</span>{paintPl(b)}</> : null}</div>;
            })}
          </div>
        </In>
        <In at={fSame} x={1260} y={278}><T s={30} c={C.slate}>both searches for <span style={{fontFamily: MONO, color: C.text}}>1</span> answer <span style={{fontFamily: MONO, color: C.text}}>{ANS_M === 0 ? 'no' : 'yes'}</span>{ANS_M === ANS_MC ? '' : ' (differ!)'}</T><T s={40} w={800} c={C.green} style={{marginTop: 8}}>same answers: green</T></In>
        {/* without the cut */}
        <In at={f1} x={110} y={420} from="fade"><T s={26} w={700} c={C.dim}>without the cut <span style={{fontWeight: 500, fontSize: 22}}>· <span style={{fontFamily: MONO}}>node15</span> = the subtree rooted at 15</span></T></In>
        {S.f >= f1 ? <SearchTree nodes={TM} x={110} y={480} pos={posM} s={19} shown={rev(TM, f1)} hot={i => ((i === 8 || i === 9) ? S.lin(fUse, 10) : 0)} /> : null}
        {S.f >= fUse ? <><Lab x={110 + 610 + 150} y={480 + 60} c={C.red} s={24}>wasted test</Lab><Lab x={110 + 610 + 150} y={480 + 204} c={C.red} s={24}>wasted test</Lab></> : null}
        {/* with the cut */}
        <In at={f2} x={1010} y={420} from="fade"><T s={26} w={700} c={C.green}>with the cut</T></In>
        {S.f >= f2 ? <SearchTree nodes={TMC} x={1010} y={480} pos={posMC} s={19} shown={rev(TMC, f2)} /> : null}
        {S.f >= fUse ? <><Lab x={1010 + 560} y={480 + 62 + 22} c={C.dim} s={22}>never tried</Lab><Lab x={1010 + 560} y={480 + 248 + 22} c={C.dim} s={22}>never tried</Lab></> : null}
      </div>
      {/* the guess-and-verify cut: green turns red */}
      {S.f >= redOn ? (
        <div style={{opacity: S.lin(redOn, 12)}}>
          <Fx x={100} y={250} w={1200} h={760} effects={[hue({degrees})]}>
            <MonoTree c={C.green} ox={-720} oy={-260} />
            <div style={{position: 'absolute', left: 40, top: 668, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.green}}>
              answers <span style={{fontFamily: MONO}}>{ANS10.join(' ')}</span> → <span style={{fontFamily: MONO}}>{ANS10C.join(' ')}</span>
            </div>
            <div style={{position: 'absolute', left: 40, top: 708, fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.green}}>the cut changed the answers</div>
          </Fx>
          <In at={fRed + 12} x={760} y={950}><T s={48} w={800} c={C.red}>red</T></In>
        </div>
      ) : null}
      {/* memory: the alternatives kept, until the cut commits */}
      {S.f >= memOn ? (
        <div style={{position: 'absolute', left: 1360, top: 300}}>
          <In at={memOn} x={0} y={0} w={460}><T s={28} w={700} c={C.slate}>kept for backtracking</T></In>
          {CHOICE.map((ch, k) => {
            const drop = ch.drop ? ez(S, fUntil, 16) : 0;
            return (
              <In key={k} at={memOn} d={6 + k * 6} x={0} y={60 + k * 84}>
                <div style={{opacity: 1 - drop, transform: `translateX(${drop * 60}px)`, boxSizing: 'border-box', width: 420, padding: '10px 18px', borderRadius: 14, border: `2px solid ${rgba(C.violet, 0.7)}`, background: rgba(C.violet, 0.12), fontFamily: MONO, fontSize: 24, fontWeight: 600, color: C.text}}>
                  {ch.g} <span style={{color: C.dim}}>· {ch.left} more {ch.what}{ch.left === 1 ? '' : 's'}</span>
                </div>
              </In>
            );
          })}
          <In at={fUntil + 10} x={0} y={330} w={460}><T s={26} c={C.red} w={700}>the cut commits: two drop away</T></In>
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0604 lookup, with and without a cut
const LOOKUP_INSTALL = PROGS.lookup + '\n' + PROGS.install;
const valOf = (sol: [string, string][], v: string) => (sol.find(([n]) => n === v) || ['', ''])[1];
/** The entries of an open list D = [e1,e2,…|_]: top-level items, '' for a blank (unbound) line. */
const entries = (d: string) => {
  const body = d.replace(/^\[/, '').replace(/\]$/, '').split('|')[0];
  const out: string[] = []; let dep = 0, cur = '';
  for (const ch of body) { if (ch === '(' || ch === '[') dep++; if (ch === ')' || ch === ']') dep--; if (ch === ',' && dep === 0) { out.push(cur); cur = ''; } else cur += ch; }
  if (cur) out.push(cur);
  return out.map(e => (e.startsWith('_') ? '' : e));
};
const Q1 = 'lookup(p,72,D)', Q2 = 'lookup(p,72,D), lookup(p,73,D)', Q3 = 'lookup(1,58,D), lookup(p,72,D), lookup(p,Y,D)', Q4 = 'install(p,72,D)', Q5 = 'install(p,72,D), install(p,73,D)';
const A1 = ask(PROGS.lookup, Q1), A2 = ask(PROGS.lookup, Q2), A3 = ask(PROGS.lookup, Q3), A4 = ask(PROGS.install, Q4, 3), A5 = ask(PROGS.install, Q5, 1);
const E1 = entries(valOf(A1.sols[0], 'D')), E3 = entries(valOf(A3.sols[0], 'D')), E4 = A4.sols.map(s => entries(valOf(s, 'D'))), E5 = entries(valOf(A5.sols[0], 'D'));
const Y3 = valOf(A3.sols[0], 'Y');
const BK = {x: 1010, y: 280, w: 790, h: 690, lh: 78, top: 100};
const Pen: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <svg style={{position: 'absolute', left: x, top: y - 70, overflow: 'visible'}} width={60} height={80} opacity={o}>
    <g transform="rotate(30 0 70)"><rect x={-7} y={0} width={14} height={56} rx={4} fill={C.violet} /><polygon points="-7,56 7,56 0,72" fill={C.gold} /></g>
  </svg>
);
export const S0604: React.FC = () => {
  const S = useS();
  const id = 'S0604';
  const cOn = S.at('commit'), tOn = S.at('three'), iOn = S.at('install');
  const fThen = wf(id, 58), fCommits = wf(id, 65), fAdded = wf(id, 53), fAsk = wf(id, 81), fFirst = wf(id, 93), fTwo = wf(id, 102);
  const phase = S.f < cOn ? 0 : S.f < fThen ? 1 : S.f < tOn ? 2 : S.f < iOn ? 3 : S.f < fTwo ? 4 : 5;
  const lineY = (i: number) => BK.y + BK.top + i * BK.lh;
  // what is written on the lines, and where the pen is
  let lines: {t: string; wet?: number; ghost?: boolean; bad?: boolean}[] = [];
  let pen: {i: number; o: number} | null = null;
  let ses = '';
  if (phase === 1) { const on = S.f >= cOn + 15; lines = E1.map(t => ({t: on ? t : '', wet: 1 - S.lin(fAdded, 20)})); pen = {i: 0, o: 1 - S.lin(fAdded + 10, 10)}; ses = session(PROGS.lookup, Q1); }
  if (phase === 2) { lines = E1.map(t => ({t, bad: S.f >= fCommits})); pen = {i: 0, o: 1}; ses = session(PROGS.lookup, Q2); }
  if (phase === 3) { const fP = wf(id, 77); const k = S.f < fP ? 0 : 1; lines = E3.map((t, i) => ({t: i <= k ? t : '', wet: i === k && S.f < fAsk ? 1 - S.lin(k ? fP + 8 : wf(id, 74) + 8, 15) : 0})); pen = {i: S.f < fAsk ? k : 1, o: 1}; ses = session(PROGS.lookup, Q3); }
  if (phase === 4) { const k = S.f < wf(id, 94) ? 0 : S.f < wf(id, 95) ? 1 : 2; void fFirst; const e = E4[Math.min(E4.length - 1, k)]; lines = e.map(t => ({t, ghost: true})); pen = {i: e.length - 1, o: 1}; ses = session(PROGS.install, Q4, 3, {stop: true}) + '\n> …'; }
  if (phase === 5) { lines = E5.map(t => ({t})); pen = null; ses = session(PROGS.install, Q5, 1, {stop: true}); }
  const sesKey = phase;
  const showSes = phase === 0 ? 0 : S.lin([0, cOn, fThen, tOn, iOn, fTwo][phase], 10);
  return (
    <>
      <H color={C.violet}>lookup, with and without a cut</H>
      <In at={0} x={100} y={280}>
        <PlListing x={0} y={0} w={860} s={25} code={LOOKUP_INSTALL} hl={[{at: wf(id, 21), a: 1, b: 1, c: C.red, until: wf(id, 34)}, {at: wf(id, 34), a: 2, b: 2, until: wf(id, 37)}, {at: wf(id, 37), a: 3, b: 4, c: C.teal, until: cOn}]} />
      </In>
      {phase > 0 ? (
        <div key={sesKey} style={{position: 'absolute', left: 100, top: 520, opacity: showSes}}>
          <PlListing x={0} y={0} w={860} s={25} code={ses} />
        </div>
      ) : null}
      {phase === 2 ? <In at={fCommits} x={100} y={760}><T s={28} c={C.red} w={700}>the cut commits to <span style={{fontFamily: MONO}}>p</span>’s line: <span style={{fontFamily: MONO}}>73 ≠ 72</span>, and the pen may not move on</T></In> : null}
      {phase === 3 && S.f >= fAsk ? <In at={fAsk} x={100} y={800}><T s={30} c={C.teal} w={700}>reads <span style={{fontFamily: MONO}}>p</span>’s line: <span style={{fontFamily: MONO}}>Y = {Y3}</span></T></In> : null}
      {phase >= 4 ? <In at={iOn} x={100} y={phase === 4 ? 790 : 720}><T s={28} c={C.slate} w={700}>without the cut: any blank line will do{phase === 5 ? <>, and <span style={{fontFamily: MONO}}>p</span> gets two values</> : null}</T></In> : null}
      {/* the hotel register */}
      <In at={wf(id, 18)} x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: BK.x, top: BK.y, width: BK.w, height: BK.h, borderRadius: 16, background: 'linear-gradient(180deg, #232a48, #1a2140)', border: `2px solid ${rgba(C.slate, 0.35)}`, boxShadow: '0 20px 50px rgba(0,0,0,0.45)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 30, top: 24, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.gold, letterSpacing: 2}}>REGISTER <span style={{fontSize: 22, color: C.dim, letterSpacing: 0}}>· an open list of (key,value) pairs</span></div>
          <div style={{position: 'absolute', left: 92, top: 0, bottom: 0, width: 2, background: rgba(C.red, 0.45)}} />
          {Array.from({length: 7}).map((_, i) => (
            <React.Fragment key={i}>
              <div style={{position: 'absolute', left: 20, right: 20, top: BK.top + i * BK.lh + 30, height: 2, background: rgba(C.slate, 0.25 - i * 0.025)}} />
              <div style={{position: 'absolute', left: 36, top: BK.top + i * BK.lh - 8, fontFamily: MONO, fontSize: 24, color: C.dim, opacity: 1 - i * 0.1}}>{i + 1}</div>
            </React.Fragment>
          ))}
          <div style={{position: 'absolute', left: 40, top: BK.top + 7 * BK.lh - 20, fontFamily: MONO, fontSize: 30, color: C.dim}}>⋮ <span style={{fontSize: 22}}>blank lines go on forever: the end marker</span></div>
        </div>
      </In>
      {lines.map((l, i) => l.t ? (
        <div key={i} style={{position: 'absolute', left: BK.x + 130, top: lineY(i) - 26, fontFamily: MONO, fontSize: 38, fontWeight: 700, color: l.bad ? C.red : l.ghost ? C.gold : C.text, textShadow: l.wet ? `0 0 ${16 * l.wet}px ${C.teal}` : undefined, opacity: l.ghost ? 0.85 : 1}}>
          {l.t}{l.bad ? <span style={{marginLeft: 26, fontSize: 30}}>✗ 73 ≠ 72</span> : null}
        </div>
      ) : null)}
      {phase === 2 && S.f >= fCommits ? (
        <div style={{position: 'absolute', left: BK.x + 110, top: lineY(0) + 34, width: 560, height: 6, background: C.red, borderRadius: 3, opacity: S.lin(fCommits, 8)}}>
          <div style={{position: 'absolute', right: -40, top: -22, fontFamily: MONO, fontSize: 36, fontWeight: 800, color: C.red}}>!</div>
        </div>
      ) : null}
      {pen ? <Pen x={BK.x + 420} y={lineY(pen.i) + 6} o={pen.o} /> : null}
    </>
  );
};

// ================================================================ S0605 Negation as failure, from the inside
const NQ1 = 'X = 2, not(X = 1)', NQ2 = 'not(X = 1), X = 2';
const NT1 = trace(PROGS.not, NQ1), NT2 = trace(PROGS.not, NQ2);
const NA1 = ask(PROGS.not, NQ1), NA2 = ask(PROGS.not, NQ2);
const posN1: Record<number, TPos> = {0: {x: 0, y: 0}, 1: {x: 0, y: 100}, 2: {x: -150, y: 200}, 3: {x: 140, y: 200}};
const posN2: Record<number, TPos> = {0: {x: 0, y: 0}, 1: {x: -110, y: 90}, 4: {x: 190, y: 90}, 2: {x: -110, y: 180}, 3: {x: -110, y: 270}};
const Trap: React.FC<{x: number; y: number; snap: number; o?: number}> = ({x, y, snap, o = 1}) => {
  const ang = lerp(-170, -8, snap); // the bar: lying open to the left, snapped down to the right
  return (
    <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={560} height={260} opacity={o}>
      <rect x={0} y={150} width={560} height={70} rx={10} fill="#8a5a33" stroke="#3b2414" strokeWidth={4} />
      <rect x={380} y={128} width={120} height={22} rx={4} fill={C.gold} opacity={0.8} />
      <text x={440} y={122} textAnchor="middle" fill={C.gold} fontFamily={FONT} fontSize={24} fontWeight={700}>X</text>
      {/* spring coil */}
      {Array.from({length: 6}).map((_, k) => <ellipse key={k} cx={250 + k * 10} cy={136} rx={10} ry={16} fill="none" stroke="#c9c9c9" strokeWidth={4} />)}
      <text x={290} y={100} textAnchor="middle" fill={C.red} fontFamily={MONO} fontSize={34} fontWeight={800}>!,</text>
      {/* the bar */}
      <g transform={`translate(275,148) rotate(${ang})`}>
        <path d="M0,-6 L210,-6 L210,6 L0,6" fill="none" stroke="#e2e2e2" strokeWidth={8} strokeLinejoin="round" />
      </g>
      <text x={318} y={100} textAnchor="start" fill={C.red} fontFamily={MONO} fontSize={28} fontWeight={800}>fail</text>
    </svg>
  );
};
const Door: React.FC<{x: number; y: number; open: number}> = ({x, y, open}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 140, height: 210}}>
    <div style={{position: 'absolute', inset: 0, border: `5px solid ${C.slate}`, borderBottom: 'none', borderRadius: '8px 8px 0 0', background: rgba(C.green, 0.15 * open)}} />
    <div style={{position: 'absolute', left: 5, top: 5, width: 130, height: 205, background: '#5a3820', transformOrigin: 'left center', transform: `perspective(600px) rotateY(${-70 * open}deg)`, border: '2px solid #3b2414'}} />
    <div style={{position: 'absolute', left: -20, top: 220, width: 180, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700}}>{paintPl('not(_).')}</div>
  </div>
);
const Token: React.FC<{x: number; y: number; t: string; c?: string; mark?: string}> = ({x, y, t, c = C.blue, mark}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', padding: '6px 16px', borderRadius: 12, border: `3px solid ${c}`, background: rgba(c, 0.2), fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>
    {t}{mark ? <span style={{marginLeft: 12, color: c}}>{mark}</span> : null}
  </div>
);
export const S0605: React.FC = () => {
  const S = useS();
  const id = 'S0605';
  const sOn = S.at('safe'), nOn = S.at('snap'), rOn = S.at('rule');
  const fFails = wf(id, 28), fSecond = wf(id, 33), fSucc = wf(id, 51), fCut = wf(id, 54), fNo = wf(id, 61);
  const phase2 = S.f >= nOn;
  // query 1: the token walks toward the trap and fails short of it
  const walk1 = ez(S, sOn + 30, 40);
  const walk2 = ez(S, nOn + 30, 34);
  const snap = phase2 ? ez(S, fCut, 6) : 0;
  const door = !phase2 ? ez(S, fSecond, 16) : 0;
  const rev = (tree: TNode[], f0: number) => (i: number) => S.lin(f0 + tree.findIndex(n => n.id === i) * 12, 8);
  return (
    <>
      <H color={C.red}>Negation as failure, from the inside</H>
      <In at={0} x={100} y={270}>
        <PlListing x={0} y={0} w={600} s={28} code={PROGS.not} hl={[{at: S.at('trap') + 30, a: 1, b: 1, c: C.red, until: sOn}]} />
      </In>
      <In at={20} x={740} y={285} w={560}><T s={26} c={C.dim}>the cut and <span style={{fontFamily: MONO, color: C.red}}>fail</span> are the spring and the bar;</T><T s={26} c={C.dim}>the second rule is an open door</T></In>
      {/* the query */}
      {S.f >= sOn ? (
        <div key={phase2 ? 2 : 1} style={{position: 'absolute', left: 100, top: 430, opacity: S.lin(phase2 ? nOn : sOn, 10)}}>
          {phase2 ? (
            <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, whiteSpace: 'pre'}}>{paintPl('?- not(X = 1), ')}<span style={{opacity: 1 - 0.65 * S.lin(fNo, 10), textDecoration: S.f >= fNo ? 'line-through' : undefined}}>{paintPl('X = 2')}</span>{paintPl('.')}</div>
          ) : (
            <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, whiteSpace: 'pre'}}>{paintPl(`?- ${NQ1}.`)}</div>
          )}
        </div>
      ) : null}
      <In at="trap" d={10} x={0} y={0} from="fade"><Trap x={330} y={560} snap={snap} /></In>
      <In at="trap" d={16} x={0} y={0} from="fade"><Door x={960} y={540} open={door} /></In>
      {/* the goal token */}
      {S.f >= sOn && !phase2 ? <Token x={lerp(170, 480, walk1)} y={612} t="2 = 1" c={S.f >= fFails ? C.red : C.blue} mark={S.f >= fFails ? '✗' : undefined} /> : null}
      {phase2 ? <Token x={lerp(170, 770, walk2)} y={612} t="X = 1" c={S.f >= fSucc ? C.green : C.blue} mark={S.f >= fSucc ? '✓' : undefined} /> : null}
      {/* replies */}
      {S.f >= fSecond && !phase2 ? <In at={fSecond + 8} x={100} y={880}><T s={34} w={800} c={C.teal}>{NA1.sols.map(solText).join(' ; ')}</T></In> : null}
      {S.f >= fCut + 8 ? <In at={fCut + 8} x={100} y={880}><T s={34} w={800} c={C.red}>{NA2.sols.length ? NA2.sols.map(solText).join(' ; ') : 'no'}</T></In> : null}
      {S.f >= fFails && !phase2 ? <In at={fFails} x={400} y={790}><T s={24} c={C.red} w={700}>fails before the cut</T></In> : null}
      {/* the two search trees */}
      {S.f >= sOn ? <SearchTree nodes={NT1} x={1430} y={330} pos={posN1} s={22} shown={rev(NT1, sOn + 20)} /> : null}
      {S.f >= nOn ? <SearchTree nodes={NT2} x={1420} y={660} pos={posN2} s={22} shown={rev(NT2, nOn + 20)} /> : null}
      <In at="rule" x={100} y={955} from="fade"><T s={30} w={700} c={C.gold}>so <span style={{fontFamily: MONO}}>not</span> is safe on terms with no variables</T></In>
      {void rOn}
    </>
  );
};

// ================================================================ S0701 Where Prolog came from
const HIST_SES = session(PROGS.history, 'influenced(X, prolog)');
const HIST_CODE = [
  '% computation could be subsumed by deduction (Kowalski)',
  'influenced(w_grammars, prolog).    % van Wijngaarden; Algol 68',
  'influenced(resolution, prolog).    % Robinson, 1965',
  '',
  ...HIST_SES.split('\n'),
].join('\n');
export const S0701: React.FC = () => {
  const S = useS();
  const id = 'S0701';
  const qOn = S.at('query'), sOn = S.at('slow');
  const fW = TIMING[id].words.findIndex(w => /^W-grammars/.test(w.w)), fR = TIMING[id].words.findIndex(w => /^Robinson/.test(w.w));
  const show = (i: number) => {
    if (i === 0) return S.lin(qOn, 10);
    if (i === 1) return S.lin(wf(id, fW), 10);
    if (i === 2) return S.lin(wf(id, fR), 10);
    if (i === 3) return 1;
    return S.lin(qOn + 20 + (i - 4) * 14, 8);
  };
  return (
    <>
      <H color={C.gold}>Where Prolog came from</H>
      <In at={0} x={180} y={270}>
        <PlListing x={0} y={0} w={1560} s={30} title="1972 · Colmerauer and Roussel · programmation en logique" code={HIST_CODE} show={show} />
      </In>
      <Illus x={1560} y={232} t="illustration" />
      {[
        'Prolog spread slowly, until David Warren’s interpreters and compilers',
        'difference lists: Colmerauer’s contribution to the first interpreter',
        'cuts: introduced to save memory',
      ].map((t, k) => (
        <In key={k} at={sOn} d={[0, wf(id, TIMING[id].words.findIndex(w => /^Difference/.test(w.w))) - sOn, wf(id, TIMING[id].words.findIndex(w => /^cuts/.test(w.w))) - sOn][k]} x={200} y={790 + k * 56}>
          <T s={32} c={k === 0 ? C.slate : C.text}>{t}</T>
        </In>
      ))}
    </>
  );
};

// ================================================================ S0702 Logic plus control
const PINS = ['append/3', 'path/2', 'member/2', 'enter/3', 'lookup/3'];
const RECAP = ['relations, not functions', 'facts and rules', 'unification + depth-first search', 'terms as data'];
const MB = {x: 300, y: 380, w: 1100};
export const S0702: React.FC = () => {
  const S = useS();
  const id = 'S0702';
  const swOn = S.at('swap'), cOn = S.at('card');
  const recapF = [wf(id, 1), wf(id, 5), wf(id, 8), wf(id, 15)];
  const pins = PINS.length * clamp01((S.f - recapF[0]) / Math.max(1, recapF[3] + 20 - recapF[0]));
  const playStart = recapF[3] + 30;
  const fOrder = wf(id, 30), fCuts = wf(id, 43);
  // playhead: sweeps once, loops on one bar after the swap, then plays through after the swap back
  const h = MB.w * 0.36, dx = MB.w * 0.08, dw = MB.w * 0.74, colW = dw / PINS.length;
  const colP = (i: number) => (i + 0.5) / PINS.length;
  let play: number | null = null; let loopCol: number | null = null;
  if (S.f >= playStart && S.f < fOrder) play = clamp01((S.f - playStart) / Math.max(1, fOrder - playStart - 4));
  else if (S.f >= fOrder && S.f < fCuts) { loopCol = 1; play = colP(1) + 0.06 * Math.sin((S.f - fOrder) / 4); }
  else if (S.f >= fCuts && S.f < cOn + 10) play = lerp(colP(1), 1, clamp01((S.f - fCuts - 10) / Math.max(1, cOn - fCuts - 10)));
  const crank = S.f >= playStart ? (S.f - playStart) * 7 : 0;
  // the swap: columns 1 and 2 trade places, then trade back
  const sw = ez(S, swOn + 4, 12) * (1 - ez(S, fCuts, 12));
  const labelX = (i: number) => {
    const base = i === 1 ? lerp(1, 2, sw) : i === 2 ? lerp(2, 1, sw) : i;
    return MB.x + dx + base * colW;
  };
  const dim = 1 - 0.55 * S.lin(cOn, 14);
  return (
    <>
      <H color={C.teal}>Logic plus control</H>
      {RECAP.map((r, k) => (
        <In key={k} at={recapF[k]} x={100 + [0, 400, 680, 1180][k]} y={262}>
          <div style={{padding: '8px 18px', borderRadius: 999, border: `2px solid ${rgba(C.teal, 0.6)}`, background: rgba(C.teal, 0.12), fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text, whiteSpace: 'nowrap', opacity: dim}}>{r}</div>
        </In>
      ))}
      <In at={0} x={0} y={0} from="fade">
        <div style={{opacity: dim}}>
          <MusicBox x={MB.x} y={MB.y} w={MB.w} rules={PINS} pins={pins} play={play} crank={crank} loopCol={loopCol} labels={false} />
          {PINS.map((p, i) => (
            <div key={p} style={{position: 'absolute', left: labelX(i), top: MB.y + h + 18, width: colW, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 600, opacity: clamp01(pins - i), color: (i === 1 || i === 2) && sw > 0.01 ? C.red : C.text}}>{p}</div>
          ))}
        </div>
      </In>
      {S.f >= fOrder && S.f < fCuts + 20 ? <In at={fOrder} x={MB.x + 1360} y={MB.y + 60} out={fCuts + 8}><T s={30} w={700} c={C.red}>goal order,</T><T s={30} w={700} c={C.red}>rule order:</T><T s={26} c={C.slate} style={{marginTop: 8}}>two pins swapped,</T><T s={26} c={C.slate}>the tune loops</T></In> : null}
      <In at="card" x={0} y={880} from="pop">
        <div style={{width: 1920, textAlign: 'center', fontFamily: FONT, fontSize: 72, fontWeight: 800, color: C.text}}>
          algorithm = <span style={{color: C.gold}}>logic</span> + <span style={{color: C.teal}}>control</span>
        </div>
      </In>
    </>
  );
};
