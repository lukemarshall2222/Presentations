// Chapter 2, first half: the split family, the _full variants, && and ||, by, hints in disjunctions.
import React from 'react';
import {shatter} from '@remotion/effects/shatter';
import {C, FONT, MONO, In, H, Svg, rgba, useS} from '../kit';
import {
  W, Fx, Illus, Lbl, Txt, CodeLine, Sheet, sheetH, lineTop, colX, LH, BranchG, Knot, FAM, lerp, clamp01, type P2,
} from './_shared';
import {cnf} from '../model';

// ---------------------------------------------------------------- S0201 The split family (tangram)
const TG = {x: 120, y: 290, w: 720, s: 28};
const SQA = {x: 940, y: 270, L: 220};
const SQG = {x: 1260, y: 250, L: 280};
const K21: P2 = [480, 520];
const KC21 = [300, 760, 1220];
type Piece = {pts: number[][]; lab: string; c: number[]};
const tri = (L: number, pts: number[][]) => pts.map(([a, b]) => [a * L, b * L]);
const PA: Piece[] = [
  {pts: [[0, 0], [1, 0], [0, 1]], lab: 'p', c: [0.3, 0.3]},
  {pts: [[1, 0], [1, 1], [0, 1]], lab: 'q', c: [0.68, 0.68]},
];
const PG: Piece[] = [
  {pts: [[0, 0], [1, 0], [0, 1]], lab: 'r', c: [0.3, 0.3]},
  {pts: [[1, 0], [1, 1], [0.5, 0.5]], lab: 's -> t', c: [0.8, 0.5]},
  {pts: [[0, 1], [1, 1], [0.5, 0.5]], lab: 's -> u', c: [0.5, 0.82]},
];
const PieceG: React.FC<{x: number; y: number; L: number; p: Piece; dx?: number; dy?: number; rot?: number; o?: number; shade: number; fs?: number}> = ({x, y, L, p, dx = 0, dy = 0, rot = 0, o = 1, shade, fs = 26}) => {
  const pts = tri(L, p.pts);
  const cx = p.c[0] * L, cy = p.c[1] * L;
  return <g opacity={o} transform={`translate(${x + dx},${y + dy}) rotate(${rot} ${cx} ${cy})`}>
    <polygon points={pts.map(q => q.join(',')).join(' ')} fill={rgba(C.teal, shade)} stroke={C.bg} strokeWidth={4} strokeLinejoin="round" />
    <text x={cx} y={cy + 9} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={fs} fill={C.text}>{p.lab}</text>
  </g>;
};
export const S0201: React.FC = () => {
  const S = useS();
  const pH = sheetH(3, TG.s);
  const sp = S.on('sp');
  const lines = [sp ? 'axiom h1 : p' : 'axiom h : p /\\ q', {t: 'axiom h2 : q', o: S.lin('sp', 10, 10)}, 'goal G : r /\\ (s -> t /\\ u)'];
  const fly = PG.map((_, i) => S.ease('sg', 24, i * 6));
  const kidO = KC21.map((_, i) => clamp01((S.f - S.at('sg') - 16 - i * 6) / 10));
  const apart = S.ease('sp', 18);
  const both = S.on('both') ? 0.5 + 0.5 * Math.sin((S.f - S.at('both')) / 5) * (1 - S.lin('both', 40)) : 0;
  const si = S.on('si');
  const siP = S.ease('si', 22, 4);
  return (
    <>
      <H color={FAM.split}>The split family</H>
      <Illus x={1590} y={150} />
      <Sheet x={TG.x} y={TG.y} w={TG.w} s={TG.s} name="task" lines={lines} />
      <Svg>
        {PA.map((p, i) => <PieceG key={i} x={SQA.x} y={SQA.y} L={SQA.L} p={p} shade={i ? 0.55 : 0.35} dx={(i ? 28 : -28) * apart} dy={(i ? 28 : -28) * apart} />)}
        {PG.map((p, i) => {
          const tx = KC21[i] - (SQG.x + p.c[0] * SQG.L), ty = 600 + 40 - (SQG.y + p.c[1] * SQG.L);
          return <PieceG key={i} x={SQG.x} y={SQG.y} L={SQG.L} p={p} shade={0.3 + i * 0.18} dx={tx * fly[i]} dy={ty * fly[i]} rot={-25 * fly[i]} o={1 - clamp01((fly[i] - 0.75) * 4)} />;
        })}
        {both > 0 ? <>
          <rect x={SQA.x - 40} y={SQA.y - 40} width={SQA.L + 80} height={SQA.L + 80} rx={20} fill="none" stroke={C.gold} strokeWidth={4} opacity={both} />
        </> : null}
        <BranchG p={[TG.x + TG.w / 2, TG.y + pH]} k={K21} kids={KC21.map(c => [c, 600] as P2)} grow={S.ease('sg', 18, 4)} />
      </Svg>
      <Lbl out="sp" x={SQA.x + SQA.L / 2} y={SQA.y - 46} s={26} c={C.dim} mono center>{'h : p /\\ q'}</Lbl>
      <Lbl x={SQG.x + SQG.L / 2} y={SQG.y + SQG.L + 18} s={26} c={C.dim} mono center o={1 - S.lin('sg', 10)}>{'G : r /\\ (s -> t /\\ u)'}</Lbl>
      <Knot k={K21} label={si ? 'split_intro' : 'split_goal'} c={FAM.split} o={S.lin('sg', 8, 10)} />
      {KC21.map((c, i) => {
        const g = ['goal G : r', 'goal G : s -> t', 'goal G : s -> u'][i];
        const after = ['goal G : r', 'goal G : t', 'goal G : u'][i];
        const lines2 = i === 0 ? [{t: '', o: 0}, g] : [{t: 'axiom H : s', o: si ? clamp01((siP - 0.7) * 4) : 0}, si && siP > 0.5 ? after : g];
        return <Sheet key={i} x={c - 210} y={600} w={420} lines={lines2} o={kidO[i]} />;
      })}
      {si ? [1, 2].map(i => {
        const x0 = colX(KC21[i] - 210, 26, 9), y0 = lineTop(600, 26, 1);
        const x1 = colX(KC21[i] - 210, 26, 10), y1 = lineTop(600, 26, 0);
        return <div key={i} style={{position: 'absolute', left: lerp(x0, x1, siP), top: lerp(y0, y1, siP) - 30 * Math.sin(Math.PI * siP), opacity: siP < 0.9 ? 1 : 0, padding: '0 6px',
          borderRadius: 8, background: rgba(C.teal, 0.35), border: `2px solid ${C.teal}`, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>s</div>;
      }) : null}
      <Lbl at="sp" d={16} x={SQA.x + SQA.L / 2} y={SQA.y - 70} s={26} c={FAM.split} center>split_premise</Lbl>
      <Lbl at="both" x={1550} y={330} s={30} c={C.gold} center>split_all = split_premise + split_goal</Lbl>
      <Lbl at="si" d={24} x={1550} y={400} s={30} c={FAM.split} center>split_intro = split_goal + introduce_premises</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0202 The _full variants (shatter)
const FULL = 'goal G : (A1 /\\ B1) \\/ (A2 /\\ B2) \\/ (A3 /\\ B3)';
const CL3 = cnf(3);
const K22: P2 = [960, 440];
const CW = 425;
const clausePos = (i: number): [number, number] => [i < 4 ? 290 : 1205, 500 + (i % 4) * 90];
const clauseAnchor = (i: number): P2 => [i < 4 ? 290 + CW : 1205, 500 + (i % 4) * 90 + 35];
export const S0202: React.FC = () => {
  const S = useS();
  const pH = sheetH(1, 28);
  const sh = S.on('shat');
  const ts = S.f - S.at('shat');
  const clO = (i: number) => clamp01((ts - 22 - (i % 4) * 4 - (i >= 4 ? 2 : 0)) / 10);
  const kids: P2[] = CL3.map((_, i) => clauseAnchor(i));
  return (
    <>
      <H color={FAM.split}>The _full variants</H>
      <Illus x={1590} y={150} />
      <Sheet x={495} y={280} w={930} s={28} name="task" lines={[FULL]} />
      <Svg>
        {sh ? <BranchG p={[960, 280 + pH]} k={K22} kids={kids} grow={0.5 + 0.5 * clamp01((ts - 16) / 14)} side />
          : <BranchG p={[960, 280 + pH]} k={K22} kids={[[960, 510]]} grow={S.ease(0, 16, 6)} />}
      </Svg>
      <Knot k={K22} label="split_goal" c={FAM.split} o={S.lin(0, 8, 14) * (1 - S.lin('full', 8))} />
      <Knot k={K22} label="split_goal_full" c={FAM.split} o={S.lin('full', 8)} />
      {!sh ? <Sheet x={495} y={510} w={930} s={28} lines={[FULL]} o={S.lin(0, 10, 16)} /> : null}
      <Lbl at={0} d={24} out="full" x={1450} y={524} s={28} c={W.unknown}>disjunction:</Lbl>
      <Lbl at={0} d={24} out="full" x={1450} y={560} s={28} c={W.unknown}>left whole</Lbl>
      {sh && ts < 44 ? (
        <Fx x={435} y={470} w={1050} h={560} effects={[shatter({time: Math.max(0.001, ts / 30 * 1.1), pattern: 'glass', repetitions: 9, origin: [0.5, 0.12], center: [0.5, 0.12], radius: 0.5, strength: 4, gravity: 4, seed: 7, rotationSpeed: 0.4})]}>
          <Sheet x={60} y={40} w={930} s={28} lines={[FULL]} />
        </Fx>
      ) : null}
      {CL3.map((c, i) => <Sheet key={i} x={clausePos(i)[0]} y={clausePos(i)[1]} w={CW} lines={[`goal G : ${c}`]} o={clO(i)} />)}
      {S.on('four') ? <div style={{position: 'absolute', left: 1437, top: 296, opacity: 0.6 * S.lin('four', 10), fontFamily: MONO, fontSize: 28, color: C.dim, border: `2px dashed ${C.dim}`, borderRadius: 8, padding: '2px 10px'}}>{'\\/ (A4 /\\ B4)'}</div> : null}
      <Lbl at="three" x={1440} y={372} s={36} c={C.text} mono>3 pairs → <span style={{color: C.gold}}>8</span> goals</Lbl>
      <Lbl at="four" x={1440} y={420} s={36} c={C.text} mono>4 pairs → <span style={{color: C.gold}}>16</span> goals</Lbl>
      <Lbl at="four" d={50} x={960} y={880} s={30} c={W.unknown} center>each pair doubles the count: exponential</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0203 Two connectives (bento box)
const Bento: React.FC<{x: number; y: number; w: number; lid: number; label: string; right: string; dish: string; dishLab: string; o?: number; show: number}> = ({x, y, w, lid, label, right, dish, dishLab, o = 1, show}) => {
  const bodyH = 250, lw = Math.round(w * 0.36);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: bodyH + 100, opacity: o, color: C.text}}>
      <div style={{position: 'absolute', left: 0, top: 100, width: w, height: bodyH, borderRadius: 18, background: '#3a1d1a', border: '5px solid #a8453a', boxSizing: 'border-box', boxShadow: '0 20px 40px rgba(0,0,0,0.45)'}}>
        <div style={{position: 'absolute', left: 16, top: 16, width: lw, bottom: 16, borderRadius: 10, background: '#1c0f0e', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: show}}>
          <span style={{fontFamily: MONO, fontSize: 52, fontWeight: 700, color: C.text}}>A</span>
        </div>
        <div style={{position: 'absolute', left: lw + 32, top: 16, right: 16, bottom: 16, borderRadius: 10, background: '#1c0f0e', opacity: show}}>
          <span style={{position: 'absolute', left: 50, top: 70, fontFamily: MONO, fontSize: 52, fontWeight: 700, color: C.text}}>{right}</span>
          <div style={{position: 'absolute', right: 30, top: 30, width: 150, height: 150, borderRadius: 75, background: '#f2ece0', border: '4px solid #cfc4ad', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#2a2216'}}>{dish}</span>
          </div>
          <span style={{position: 'absolute', right: 30, bottom: -2, width: 150, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: '#ff7aa8'}}>{dishLab}</span>
        </div>
      </div>
      <div style={{position: 'absolute', left: -6, top: 14, width: w + 12, height: 86, borderRadius: 16, background: 'linear-gradient(180deg, #c4584a, #8e352c)', border: '4px solid #6b2620',
        boxSizing: 'border-box', transformOrigin: '0% 100%', transform: `translateY(${-56 * lid}px) rotate(${-4 * lid}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 24px rgba(0,0,0,0.4)'}}>
        <div style={{background: W.code, borderRadius: 10, padding: '4px 20px'}}><CodeLine t={label} s={30} /></div>
      </div>
    </div>
  );
};
export const S0203: React.FC = () => {
  const S = useS();
  const l1 = S.ease('lid', 18), l2 = S.ease('or', 18, 14);
  return (
    <>
      <H color={FAM.split}>Two connectives that change the split</H>
      <Illus x={1590} y={150} />
      <Bento x={120} y={320} w={760} lid={l1} label="goal G : A && B" right="B" dish="A" dishLab="hypothesis" o={S.lin(0, 10, 8)} show={l1} />
      <Bento x={1040} y={320} w={760} lid={l2} label="axiom h : A || B" right="B" dish="not A" dishLab="" o={S.lin(0, 10, 14) * (0.45 + 0.55 * S.lin('or', 10))} show={l2} />
      <Sheet x={120} y={750} w={330} lines={['goal G : A']} o={S.lin('lid', 10, 26)} />
      <Sheet x={480} y={750} w={400} lines={['goal G : A -> B']} o={S.lin('lid', 10, 34)} />
      <Lbl at="lid" d={44} x={500} y={840} s={26} c={C.dim} center>{'&& in a goal: A /\\ (A -> B)'}</Lbl>
      {S.on('or', 34) ? <div style={{position: 'absolute', left: 1040, top: 750, opacity: S.lin('or', 10, 34), color: C.text}}>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, marginBottom: 6}}>{'|| in a hypothesis reads as'}</div>
        <div style={{background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 12, padding: '8px 18px', display: 'inline-block'}}><CodeLine t={'A \\/ ((not A) /\\ B)'} s={30} /></div>
      </div> : null}
      <Lbl at="knows" x={1040} y={890} s={30} c={'#ff7aa8'}>the second case knows A failed</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0204 by: a hint and a side condition (zip line)
const TB = {x: 540, base: 640, top: 290};
const PA2 = {x: 1380, w: 320, top: 530};
const KID4 = ['goal G1 : B', 'goal G2 : A -> C', 'goal G3 : B -> A (* side-condition *)'];
export const S0204: React.FC = () => {
  const S = useS();
  const pic = 1 - S.lin('ex', 12);
  const keep = 1 - 0.88 * S.ease('hyp', 16);
  const climb = S.ease('climb', 40, 4);
  const cab = S.ease('zip', 22);
  const ride = S.ease('zip', 36, 26);
  const ax = TB.x + 50, ay = TB.top + 10, bx = PA2.x + 10, by = PA2.top - 6;
  const fx = ride > 0 ? lerp(ax, bx, ride) : TB.x, fy = ride > 0 ? lerp(ay, by, ride) + 30 : lerp(TB.base - 20, TB.top - 18, climb);
  const exO = S.lin('ex', 12, 8);
  const K: P2 = [460, 480];
  return (
    <>
      <H color={FAM.split}>by: a hint, and a side condition</H>
      <Illus x={1590} y={150} />
      {pic > 0 ? <>
        <Svg>
          <g opacity={pic}>
            <line x1={100} y1={TB.base} x2={1820} y2={TB.base} stroke={C.line} strokeWidth={4} />
            <g opacity={keep}>
              {[[-60, 60], [60, -60]].map(([a, b], i) => <line key={i} x1={TB.x + a} y1={TB.base} x2={TB.x + b * 0.35} y2={TB.top} stroke={C.slate} strokeWidth={6} />)}
              {Array.from({length: 6}, (_, i) => {
                const y1 = TB.base - i * 58, y2 = y1 - 58, w1 = 60 - (i * 58) / 350 * 39, w2 = 60 - ((i + 1) * 58) / 350 * 39;
                return <g key={i}><line x1={TB.x - w1} y1={y1} x2={TB.x + w2} y2={y2} stroke={C.slate} strokeWidth={3} /><line x1={TB.x + w1} y1={y1} x2={TB.x - w2} y2={y2} stroke={C.slate} strokeWidth={3} /></g>;
              })}
              <rect x={TB.x - 60} y={TB.top - 12} width={120} height={14} rx={4} fill={C.slate} />
              {cab > 0 ? <path d={`M${ax},${ay} Q${(ax + bx) / 2},${(ay + by) / 2 + 60} ${bx},${by}`} fill="none" stroke={C.gold} strokeWidth={4} pathLength={1} strokeDasharray={`${cab} 1`} /> : null}
              <g transform={`translate(${fx},${fy})`} opacity={S.on('climb') ? 1 : 0}>
                <circle cx={0} cy={-34} r={13} fill={C.text} />
                <line x1={0} y1={-20} x2={0} y2={10} stroke={C.text} strokeWidth={5} strokeLinecap="round" />
                <line x1={-14} y1={-8} x2={14} y2={-14} stroke={C.text} strokeWidth={4} strokeLinecap="round" />
                <line x1={0} y1={10} x2={-10} y2={30} stroke={C.text} strokeWidth={4} strokeLinecap="round" />
                <line x1={0} y1={10} x2={10} y2={30} stroke={C.text} strokeWidth={4} strokeLinecap="round" />
              </g>
              <text x={TB.x - 108} y={TB.top + 36} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={60} fill={C.text}>B</text>
            </g>
            <rect x={PA2.x} y={PA2.top} width={PA2.w} height={TB.base - PA2.top} rx={8} fill={rgba(C.teal, 0.25)} stroke={C.teal} strokeWidth={4} />
            <text x={PA2.x + PA2.w / 2} y={PA2.top + 80} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={60} fill={C.text}>A</text>
          </g>
        </Svg>
        <Lbl at="climb" d={30} x={TB.x + 90} y={TB.top + 4} s={28} c={C.gold} o={pic * keep}>goal 1: prove B</Lbl>
        <Lbl at="zip" d={20} x={1000} y={380} s={30} c={C.gold} mono o={pic * keep}>{'B -> A'}</Lbl>
        <Lbl at="zip" d={20} x={1000} y={420} s={26} c={C.dim} o={pic * keep}>(side condition)</Lbl>
        <Lbl at="hyp" d={10} x={PA2.x + PA2.w / 2} y={PA2.top - 120} s={28} c={C.teal} center o={pic}>as a hypothesis:</Lbl>
        <Lbl at="hyp" d={10} x={PA2.x + PA2.w / 2} y={PA2.top - 84} s={28} c={C.teal} center o={pic}>only A is kept</Lbl>
        <Lbl at="hyp" d={40} x={960} y={720} s={30} c={C.text} center o={pic}>splitting stops at disjunctions, but not for by</Lbl>
      </> : null}
      {exO > 0 ? <>
        <Sheet x={160} y={300} w={600} s={28} name="task" tag="copied from the source" lines={['goal G : (A by B) && C']} o={exO} />
        <Svg><BranchG p={[460, 300 + sheetH(1, 28)]} k={K} kids={[0, 1, 2].map(i => [820, 560 + i * 110 + 35] as P2)} grow={S.ease('ex', 20, 10)} side /></Svg>
        <Knot k={K} label="split_goal" c={FAM.split} o={S.lin('ex', 8, 16)} />
        {KID4.map((l, i) => <Sheet key={i} x={820} y={560 + i * 110} w={760} s={28} lines={[l]} o={S.lin('ex', 10, 24 + i * 8)} />)}
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0205 Hints inside disjunctions (window envelopes)
type Pg = {lines: string[]; band?: boolean};
const ENV = [
  {k: 'e1', front: '(A by B) \\/ (C by D)', win: 'B \\/ D', pages: [{lines: ['B -> A']}, {lines: ['D -> C']}] as Pg[]},
  {k: 'e2', front: '(A by B) || (C by D)', win: 'B || D', pages: [{lines: ['B -> A']}, {lines: ['B ||', '(D -> C)'], band: true}] as Pg[], note: 'guard', noteT: 'the guard is kept'},
  {k: 'e3', front: 'exists x. P x by x = 42', win: 'exists x. x = 42', pages: [{lines: ['forall x.', 'x = 42 -> P x'], band: true}] as Pg[], note: 'closed', noteT: 'context universally closed'},
];
const EW = 540, EH = 230, EY = 270;
export const S0205: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={FAM.split}>Hints inside disjunctions and quantifiers</H>
      {ENV.map((e, j) => {
        const cx = 330 + j * 630;
        if (j && !S.on(e.k)) return null;
        const o = j ? S.lin(e.k, 10) : S.lin(0, 10, 8);
        let py = EY + EH + 44;
        return <React.Fragment key={e.k}>
          <div style={{position: 'absolute', left: cx - EW / 2, top: EY, width: EW, height: EH, opacity: o, borderRadius: 8, background: '#e8e0cc', border: '3px solid #c9bea4', boxSizing: 'border-box', boxShadow: '0 18px 40px rgba(0,0,0,0.45)', color: C.text}}>
            <svg width={EW} height={EH} style={{position: 'absolute', left: -3, top: -3}}><polyline points={`0,0 ${EW / 2},${EH * 0.42} ${EW},0`} fill="none" stroke="#c9bea4" strokeWidth={3} /></svg>
            <div style={{position: 'absolute', left: 22, top: 14, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: '#2a2216', background: '#e8e0cc', padding: '0 6px'}}>{e.front}</div>
            <div style={{position: 'absolute', left: 60, right: 60, top: 120, height: 74, borderRadius: 8, background: W.code, border: '3px solid #b3a88c', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <CodeLine t={e.win} s={30} o={S.lin(e.k, 10, 6)} />
            </div>
          </div>
          <Lbl at={e.k} d={14} x={cx} y={EY + EH + 2} s={24} c={C.dim} center>{e.pages.length > 1 ? 'side conditions' : 'side condition'}</Lbl>
          {e.pages.map((p, i) => {
            const y = py; py += sheetH(p.lines.length, 28) + 22;
            const s2 = S.ease(e.k, 18, 18 + i * 12);
            return <div key={i} style={{position: 'absolute', left: cx - 250, top: lerp(EY + 120, y, s2), opacity: s2, color: C.text}}>
              <Sheet x={0} y={0} w={500} s={28} lines={p.lines.map((l, k) => (k === 1 && p.band ? '  ' + l : l))}>
                {p.band ? <div style={{position: 'absolute', left: 8, right: 8, top: 12, height: LH(28) + 4, borderRadius: 6, background: rgba(e.k === 'e2' ? C.gold : C.teal, 0.3), borderLeft: `5px solid ${e.k === 'e2' ? C.gold : C.teal}`}} /> : null}
              </Sheet>
            </div>;
          })}
          {e.note ? <Lbl at={e.note} x={cx} y={py + 6} s={28} c={e.k === 'e2' ? C.gold : C.teal} center>{e.noteT}</Lbl> : null}
        </React.Fragment>;
      })}
    </>
  );
};
