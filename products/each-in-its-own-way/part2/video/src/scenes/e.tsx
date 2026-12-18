// "States as types": S0401 to S0406.
import React from 'react';
import {shatter} from '@remotion/effects/shatter';
import {C, FONT, H, Svg, useS, rgba, Ring} from '../kit';
import {RustCard, CompilerMessage, rustGeom, msgGeom, paintRust} from '../rustkit';
import {R} from '../palette';
import {Illus, Fx, Tick, Question, useGapDim, useAfterGap} from '../motifs';
import {Cage, CAGE, RuleCard, CARD_IN, Creature, Butterfly, Leaf, leafTop, Twig, Flower, Hand, Tx, ST, lerp, smooth, span, mono, pulse} from '../world';
import {T_POST, T_DRAFT, T_IMPL_POST, T_IMPL_DRAFT, T_DC_MAIN, E0599_DRAFT, T_RR, T_AP, OLD_LINES, E0382_A, E0382_B, MAIN, T_MAIN, E0599_FORGET, E0451, FORGE_LINE, E0599_LATE} from '../code';

/** A small caterpillar on a leaf's top edge, at t along it (leaf at lx, ly, width lw). */
const onLeaf = (lx: number, ly: number, lw: number, t: number, s: number, len = 170) => {
  const [hx, hy] = leafTop(lw, t + 0.02), [ax, ay] = leafTop(lw, t - 0.03), [bx, by] = leafTop(lw, t + 0.05);
  const ang = Math.atan2(by - ay, bx - ax) * 180 / Math.PI, r = ang * Math.PI / 180;
  return {x: lx + hx - Math.cos(r) * len * s, y: ly + hy + 40 * s - Math.sin(r) * len * s, rot: ang};
};
/** An egg, standing on the leaf; open: 0 whole, 1 split with its cap off. */
const Egg: React.FC<{x: number; y: number; s?: number; open?: number; o?: number}> = ({x, y, s = 1, open = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M-20,0 C-24,-26 -14,-48 0,-48 C14,-48 24,-26 20,0 Z" fill="#efe6c4" stroke="#a8996a" strokeWidth={2.5} />
    {[-10, 0, 10].map(v => <path key={v} d={`M${v},-4 L${v * 0.7},-44`} stroke="#cbbd8e" strokeWidth={1.6} />)}
    {open > 0 ? <g transform={`translate(${18 * open},${-34 - 26 * open}) rotate(${50 * open})`}><path d="M-18,0 C-16,-10 -8,-16 0,-16 C8,-16 16,-10 18,0 L10,4 L4,-2 L-3,4 L-10,-2 Z" fill="#efe6c4" stroke="#a8996a" strokeWidth={2.5} /></g> : null}
    {open > 0 ? <path d="M-19,-30 L-10,-24 L-3,-31 L4,-24 L11,-31 L19,-30" fill="none" stroke="#a8996a" strokeWidth={2} opacity={open} /> : null}
  </g>
);
const Pointer: React.FC<{x1: number; y1: number; x2: number; y2: number; o?: number; c?: string}> = ({x1, y1, x2, y2, o = 1, c = C.blue}) => (
  <g opacity={o}><path d={`M${x1},${y1} L${x2},${y2}`} stroke={c} strokeWidth={3} strokeDasharray="6 6" /><circle cx={x2} cy={y2} r={6} fill={c} /></g>
);

// ------------------------------------------------------------------ S0401 What if a draft had no content?
export const S0401: React.FC = () => {
  const S = useS();
  const lift = smooth(S.lin('again', 44, 10));
  const showCage = !S.on('again', 56);
  const cin = S.ease('two', 26), bin = S.ease('two', 26, 14);
  const LX = 170, LY = 410, LW = 440;
  const cat = onLeaf(LX, LY, LW, 0.62, 0.55);
  const [hx0, hy0] = leafTop(LW, 0.66), headX = LX + hx0, headY = LY + hy0;
  // the look along the caterpillar's back
  const look = S.on('nocontent') ? smooth(S.lin('nocontent', 40)) : 0;
  const lookO = S.on('nocontent') ? (1 - S.lin('field', 14, 12)) : 0;
  const egg = smooth(S.lin('new', 18, 8)), baby = smooth(S.lin('new', 40, 22));
  const BX = 1690, BY = 410;
  return (<>
    <H at="far" color={C.green}>What if a draft had no content?</H>
    <Svg>
      {showCage ? <g transform={`translate(0,${-1000 * lift}) rotate(${-4 * lift} 960 500)`}>
        <Cage x={1150} y={214} s={0.85} winDark={0.6} winText={'""'} plates={1}>
          <RuleCard x={CAGE.slot.x + CAGE.slot.w / 2} y={CAGE.slot.y + CAGE.slot.h / 2 + 6} k="draft" s={CARD_IN} />
        </Cage>
      </g> : null}
      {S.on('two') ? <>
        <g opacity={cin} transform={`translate(${(1 - cin) * -60},0)`}>
          <Leaf x={LX} y={LY} w={LW} />
          <Egg x={LX + 120} y={LY - 70} s={0.9} open={egg} />
          {baby > 0 ? <g transform={`translate(${LX + 150 + 40 * baby},${LY - 64}) scale(${0.22})`}><Creature x={0} y={0} p={0} crawl={S.f / 20} text={0} o={baby} /></g> : null}
          <Creature x={cat.x} y={cat.y} rot={cat.rot} s={0.55} p={0} crawl={S.f / 30} feed={0.5 + 0.5 * Math.sin(S.f / 3)} />
        </g>
        <g opacity={bin} transform={`translate(${(1 - bin) * 60},0)`}>
          <Flower x={BX} y={BY + 110} s={0.8} />
          <Butterfly x={BX} y={BY} s={0.5} open={0.82 + 0.18 * Math.sin(S.f / 11)} />
        </g>
      </> : null}
      {/* methods as body parts */}
      {S.on('nocontent', 40) ? <Tx x={LX + LW / 2} y={LY + 186} s={28} c={C.red} o={S.ease('nocontent', 10, 40)}>no wings: no content</Tx> : null}
      {S.on('draft', 20) ? <>
        <Pointer x1={headX + 120} y1={headY - 30} x2={headX + 30} y2={headY + 6} o={S.ease('draft', 14, 20)} />
        <Tx x={headX + 126} y={headY - 30} s={26} m c={C.blue} a="start" o={S.ease('draft', 14, 20)}>add_text</Tx>
      </> : null}
      {S.on('post', 30) ? <>
        <Pointer x1={BX - 150} y1={BY - 150} x2={BX - 70} y2={BY - 40} o={S.ease('post', 14, 30)} />
        <Tx x={BX - 150} y={BY - 162} s={26} m c={C.blue} a="middle" o={S.ease('post', 14, 30)}>content</Tx>
      </> : null}
      {lookO > 0 ? (() => {
        const lx = cat.x + lerp(-50, 140, look), ly = cat.y - 60;
        return <g opacity={lookO}>
          <circle cx={lx} cy={ly} r={44} fill={rgba('#ffffff', 0.08)} stroke={C.text} strokeWidth={4} />
          <line x1={lx + 31} y1={ly + 31} x2={lx + 60} y2={ly + 60} stroke={C.text} strokeWidth={7} strokeLinecap="round" />
        </g>;
      })() : null}
    </Svg>
    <RustCard code={T_DRAFT} x={110} y={636} s={22} at="draft" border={ST.draft} hl={[{line: 1, at: 'field', color: C.gold}]} />
    <RustCard code={T_IMPL_DRAFT} x={110} y={790} s={22} at="draft" d={8} border={ST.draft} />
    <RustCard code={T_POST} x={960} y={200} s={22} at="post" border={ST.pub} hl={[{line: 1, at: 'field', color: C.gold}]} />
    <RustCard code={T_IMPL_POST} x={960} y={364} s={22} at="post" d={8} border={ST.pub} hl={[{line: 1, at: 'new', color: C.gold}]} />
    {S.on('field', 20) ? <div style={{position: 'absolute', left: 630, top: 640, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, opacity: S.ease('field', 14, 20)}}>no state field:<br /><span style={{color: C.gold}}>the type is the state</span></div> : null}
  </>);
};

// ------------------------------------------------------------------ S0402 The compiler says no
export const S0402: React.FC = () => {
  const S = useS();
  const g = rustGeom(100, 236, 24);
  const fly = smooth(S.lin('list', 30, 10));
  const LX = 1300, LY = 420, LW = 520;
  const cat = onLeaf(LX, LY, LW, 0.55, 0.6);
  const cardX = 1500, cardY = 600;
  const wx = lerp(g.colX(20), cardX + 20, fly), wy = lerp(g.lineTop(5) + 26, cardY + 200, fly) - Math.sin(fly * Math.PI) * 120;
  const run = S.on('built') ? smooth(S.lin('built', 40)) : 0;
  const BX0 = 100, BX1 = 1820, STOP = 860, BY = 930;
  return (<>
    <H at="forget" color={C.red}>The compiler says no</H>
    <RustCard code={T_DC_MAIN} x={100} y={236} s={24} at="forget" lineAt={[undefined, undefined, undefined, undefined, undefined, 'forget', undefined]} hl={[{line: 5, at: 'list', color: C.blue, from: 19, to: 31}]} />
    <Svg>
      <Leaf x={LX} y={LY} w={LW} o={S.ease('forget', 20)} />
      <Creature x={cat.x} y={cat.y} rot={cat.rot} s={0.6} p={0} crawl={S.f / 30} o={S.ease('forget', 20)} />
      {S.on('list') ? <g opacity={S.ease('list', 14)}>
        <rect x={cardX} y={cardY} width={330} height={150} rx={12} fill="#f3ecd9" />
        <rect x={cardX} y={cardY} width={330} height={44} rx={12} fill={ST.draft} /><rect x={cardX} y={cardY + 32} width={330} height={12} fill={ST.draft} />
        <text x={cardX + 16} y={cardY + 31} fontFamily={mono} fontSize={24} fontWeight={700} fill="#1b1a17">DraftPost</text>
        <text x={cardX + 20} y={cardY + 84} fontFamily={mono} fontSize={24} fontWeight={700} fill="#24406e">add_text</text>
        <text x={cardX + 20} y={cardY + 126} fontFamily={mono} fontSize={24} fontWeight={700} fill="#24406e">request_review</text>
        <line x1={cardX + 165} y1={cardY} x2={cat.x + 120} y2={cat.y - 10} stroke="#8a7a5a" strokeWidth={3} />
      </g> : null}
      {S.on('list', 10) ? <text x={wx} y={wy} fontFamily={mono} fontSize={26} fontWeight={700} fill={C.blue}>content</text> : null}
      {S.on('list', 44) ? <text x={cardX + 250} y={cardY + 206} fontFamily={FONT} fontSize={30} fontWeight={800} fill={C.red} textAnchor="middle" opacity={S.ease('list', 12, 44)}>✗ not on it</text> : null}
      {/* the build line, along the foot of the frame */}
      {S.on('built') ? <g opacity={S.ease('built', 12)}>
        <line x1={BX0} y1={BY} x2={BX1} y2={BY} stroke={C.line} strokeWidth={6} strokeLinecap="round" strokeDasharray="2 14" />
        <line x1={BX0} y1={BY} x2={lerp(BX0, STOP, run)} y2={BY} stroke={C.teal} strokeWidth={8} strokeLinecap="round" />
        {run > 0.98 ? <><rect x={STOP - 6} y={BY - 26} width={12} height={52} rx={4} fill={C.red} /><text x={STOP} y={BY - 40} textAnchor="middle" fontFamily={mono} fontSize={26} fontWeight={700} fill={C.text}>blog</text></> : null}
        <text x={BX1} y={BY - 22} textAnchor="end" fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.dim}>readers: nothing</text>
      </g> : null}
    </Svg>
    <CompilerMessage text={E0599_DRAFT} x={100} y={560} s={22} at="err" />
  </>);
};

// ------------------------------------------------------------------ S0403 Each step makes the next thing
const TYPES: [string, string][] = [['DraftPost', ST.draft], ['PendingReviewPost', ST.review], ['Post', ST.pub]];
export const S0403: React.FC = () => {
  const S = useS();
  const TX0 = 140, TX1 = 980, TY = 250, CX = 560, CS = 1.0;
  const p = smooth(S.lin('takes', 110, 10));
  const em = S.lin('approve', 70, 6);
  const grow = smooth(S.lin('approve', 60, 40));
  const textO = smooth(S.lin('approve', 30, 86));
  const crawl = S.on('takes', 10) ? 0 : S.f / 30;
  const bY = TY + 250 * CS + 150;
  const rr = rustGeom(1040, 300, 24), ap = rustGeom(1040, 600, 24);
  const RRL = T_RR.split('\n')[0], APL = T_AP.split('\n')[0];
  const r0 = RRL.indexOf('PendingReviewPost'), a0 = APL.indexOf('self');
  const join = S.ease('single', 24);
  const runP = S.on('single') ? smooth(S.lin('single', 50, 10)) : 0;
  const rowY = 900;
  return (<>
    <H at="how" color={C.violet}>Each step makes the next thing</H>
    <Svg>
      <Creature x={CX} y={TY} s={CS} p={p} crawl={crawl} em={em} text={0.85} />
      <Twig x0={TX0} x1={TX1} y={TY} leaves={false} />
      {runP > 0 ? <line x1={TX0} y1={TY} x2={lerp(TX0, TX1, runP)} y2={TY} stroke="#fff4c8" strokeWidth={5} opacity={0.6 * (1 - S.lin('single', 20, 60))} strokeLinecap="round" /> : null}
      {grow > 0 ? <Butterfly x={CX} y={bY} s={0.9} grow={lerp(0.3, 1, grow)} open={lerp(0.15, 1, grow)} o={Math.min(1, grow * 3)} text={['I ate a salad', 'for lunch today']} textO={textO} gold={1} /> : null}
      {/* the three types, joined end to end */}
      {S.on('single') ? (() => {
        const cw = 18, gap = 70;
        const ws = TYPES.map(([t]) => t.length * cw), total = ws.reduce((a, b) => a + b, 0) + 2 * gap;
        let x = 560 - total / 2;
        return TYPES.map(([t, c], i) => {
          const x0 = x; x += ws[i] + gap;
          return <g key={i} opacity={S.ease('single', 14, 20 + i * 10)}>
            <text x={x0} y={rowY} fontFamily={mono} fontSize={30} fontWeight={700} fill={c}>{t}</text>
            {i < 2 ? <text x={x0 + ws[i] + gap / 2} y={rowY} textAnchor="middle" fontFamily={FONT} fontSize={30} fontWeight={800} fill={C.text} opacity={i === 0 && S.on('review') ? 0.5 + 0.5 * pulse(S.f, S.at('review'), 8, 30, 12) : 1}>⇒</text> : null}
          </g>;
        });
      })() : null}
    </Svg>
    <RustCard code={T_RR} x={1040} y={300} s={24} at="takes" title="impl DraftPost" border={ST.draft} hl={[{line: 0, at: 'pending', color: ST.review, from: r0, to: r0 + 17}, {line: 2, at: 'pending', d: 20, color: C.gold}]} />
    <RustCard code={T_AP} x={1040} y={600} s={24} at="approve" title="impl PendingReviewPost" border={ST.review} hl={[{line: 0, at: 'single', color: ST.review, from: a0, to: a0 + 4}, {line: 0, at: 'approve', d: 20, color: ST.pub, from: APL.indexOf('Post'), to: APL.indexOf('Post') + 4}]} />
  </>);
};

// ------------------------------------------------------------------ S0404 The old draft (pause; shatter)
export const S0404: React.FC = () => {
  const S = useS();
  const dim = useGapDim(), after = useAfterGap();
  const TY = 256, CX = 300, CS = 0.72;
  const LX = 430, LY = 470, LW = 420;
  const sk = onLeaf(0, 0, LW, 0.55, 0.55);
  // the shatter box: from the skin down to the foot of the frame, so the flakes fall out of it
  const BX = LX + sk.x - 140, BY = LY + sk.y - 110, BW = 330, BH = 1080 - BY;
  const t0 = S.at('no', 22);
  const touched = S.f >= t0;
  const reach = smooth(S.lin('no', 22));
  const g = rustGeom(1000, 236, 26);
  const msgIn = S.on('no', 40);
  return (<>
    <div style={{opacity: dim}}><H at="q" color={C.orange}>The old draft</H></div>
    <div style={{position: 'absolute', inset: 0, opacity: dim}}>
      <Svg>
        <Creature x={CX} y={TY} s={CS} p={1} text={0.85} />
        <Twig x0={120} x1={620} y={TY} leaves={false} />
        <Tx x={CX - 60} y={TY + 120} s={28} m c={ST.review} a="end">review</Tx>
        <Leaf x={LX} y={LY} w={LW} />
        <Tx x={LX + LW * 0.5} y={LY - LW * 0.34 - 50} s={28} m c={ST.draft} a="middle" o={touched ? 1 - S.lin('no', 20, 30) : 1}>post</Tx>
        {reach > 0 && !S.on('no', 40) ? <path d={`M${g.colX(0)},${g.lineY(1)} C${g.colX(0) - 200},${g.lineY(1) + 160} ${LX + sk.x + 300},${LY + sk.y - 80} ${lerp(g.colX(0), LX + sk.x + 160, reach)},${lerp(g.lineY(1), LY + sk.y - 40, reach)}`} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="10 8" opacity={1 - S.lin('no', 14, 26)} /> : null}
      </Svg>
      <Fx x={BX} y={BY} w={BW} h={BH} effects={touched ? [shatter({time: (S.f - t0) / 30, pattern: 'triangles', repetitions: 9, center: [0.5, 0.06], radius: 0.6, strength: 2.2, gravity: 6, rotationSpeed: 0.5, seed: 7})] : []}>
        <svg width={BW} height={BH} style={{position: 'absolute', left: 0, top: 0}}>
          <Creature x={LX + sk.x - BX} y={LY + sk.y - BY} rot={sk.rot} s={0.55} p={0} skin />
        </svg>
      </Fx>
    </div>
    <div style={{opacity: S.on('q') ? 1 : 0}}>
      <RustCard code={OLD_LINES} x={1000} y={236} s={26} at="q" lineAt={['q', 'back']} hl={[{line: 1, at: 'no', color: C.red, from: 0, to: 4}]} />
      {S.on('q') ? <Illus x={1002} y={198} t="for example" /> : null}
    </div>
    <Question at="back" x={1000} y={400} w={820}>Then <span style={{fontFamily: mono, color: C.blue}}>post.add_text</span> on the old draft. Does it compile?</Question>
    <Ring x={1440} y={760} />
    {after > 0 && msgIn ? <>
      <CompilerMessage text={E0382_A + '\n' + E0382_B} x={100} y={640} s={22} at="no" d={40} />
      <Illus x={1250} y={646} t="output trimmed" o={S.ease('no', 12, 50)} />
    </> : null}
    {S.on('took') ? <div style={{position: 'absolute', left: 1000, top: 400, opacity: S.ease('took', 14), fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, width: 820}}>request_review took the draft:<br /><span style={{color: C.dim}}>no old draft to write in</span></div> : null}
    {S.on('own') ? <div style={{position: 'absolute', left: 1000, top: 520, opacity: S.ease('own', 14), fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.gold, width: 820}}>ownership, doing an extra job</div> : null}
  </>);
};

// ------------------------------------------------------------------ S0405 What changes for the caller
const ML = MAIN.split('\n'), TL = T_MAIN.split('\n');
export const S0405: React.FC = () => {
  const S = useS();
  const X = 210, Y = 236, FS2 = 24;
  const g = rustGeom(X, Y, FS2);
  const old = 1 - S.lin('keep', 14);
  // the two assertions lift out to the right
  const lifted = [6, 9].map((li, k) => ({t: ML[li].trim(), y0: rustGeom(X, Y, FS2).lineTop(li), p: smooth(S.lin('keep', 30, 4 + k * 8))}));
  const rubbed = S.on('forget') && !S.on('gone') ? smooth(S.lin('forget', 16)) : 0;
  const lab = (i: number) => i === 0 ? ST.draft : i === 1 ? (rubbed > 0.5 ? ST.draft : ST.review) : (rubbed > 0.5 ? C.red : ST.pub);
  const labLines = [1, 4, 5];
  const strike = S.on('gone') ? smooth(S.lin('gone', 20, 20)) : 0;
  return (<>
    <H at="change" color={C.teal}>What changes for the caller</H>
    {old > 0 ? <div style={{opacity: old}}><RustCard code={MAIN} x={X} y={Y} s={FS2} at="change" dimLines={[{lines: [6, 9], at: 'change'}]} /></div> : null}
    {S.on('keep') ? <RustCard code={T_MAIN} x={X} y={Y} s={FS2} at="keep" lineAt={TL.map((_, i) => S.at('keep', 10 + i * 6))} hl={[{line: 4, at: 'let', color: C.gold, from: 4, to: 14}, {line: 5, at: 'let', d: 8, color: C.gold, from: 4, to: 14}]} /> : null}
    {/* the plant labels in the margin: what `post` names, step by step */}
    {S.on('shadow') ? <Svg>
      {labLines.map((li, k) => {
        const y = g.lineY(li), c = lab(k);
        return <g key={k} opacity={S.ease('shadow', 14, k * 8)}>
          <line x1={140} y1={y + 6} x2={140} y2={y + 30} stroke="#8a6a3a" strokeWidth={4} />
          <rect x={80} y={y - 16} width={120} height={30} rx={6} fill={c} />
          <text x={140} y={y + 7} textAnchor="middle" fontFamily={mono} fontSize={22} fontWeight={700} fill="#1b1a17">post</text>
        </g>;
      })}
    </Svg> : null}
    {/* forget the let: the line becomes a bare call */}
    {rubbed > 0 ? <div style={{position: 'absolute', left: g.colX(0) - 4, top: g.lineTop(4), width: g.cw * 40, height: g.lh, background: R.code, opacity: rubbed}}>
      <div style={{fontFamily: mono, fontSize: FS2, lineHeight: `${g.lh}px`, whiteSpace: 'pre', paddingLeft: 4}}>{paintRust('    post.request_review();')}</div>
    </div> : null}
    {rubbed > 0 && S.on('red') ? <div style={{position: 'absolute', left: g.colX(TL[5].indexOf('approve')) - 4, top: g.lineTop(5), width: g.cw * 7 + 8, height: g.lh, borderRadius: 6, background: rgba(C.red, 0.25), border: `3px solid ${C.red}`, opacity: S.ease('red', 10)}} /> : null}
    {S.on('red') && !S.on('gone', 8) ? <>
      <CompilerMessage text={E0599_FORGET} x={X} y={648} s={22} at="red" out="gone" />
      <Illus x={X + 2} y={612} t="for example" o={S.ease('red', 12) * (1 - S.lin('gone', 8))} />
    </> : null}
    {lifted.map((l, k) => l.p > 0 ? (
      <div key={k} style={{position: 'absolute', left: lerp(g.colX(4), 1290, l.p), top: lerp(l.y0, 360 + k * 60, l.p), fontFamily: mono, fontSize: FS2, lineHeight: `${g.lh}px`, whiteSpace: 'pre', opacity: lerp(1, 0.55, l.p)}}>
        {paintRust(l.t)}
        {strike > 0 ? <div style={{position: 'absolute', left: -6, top: g.lh / 2 - 2, width: (l.t.length * g.cw + 12) * strike, height: 4, background: C.red}} /> : null}
      </div>) : null)}
    {S.on('keep', 30) ? <div style={{position: 'absolute', left: 1290, top: 300, opacity: S.ease('keep', 14, 30), fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}>lifted out:</div> : null}
    {S.on('gone', 30) ? <div style={{position: 'absolute', left: 1290, top: 500, opacity: S.ease('gone', 14, 30), fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>can't write them,<br /><span style={{color: C.green}}>don't need them</span></div> : null}
  </>);
};

// ------------------------------------------------------------------ S0406 No way round
export const S0406: React.FC = () => {
  const S = useS();
  const FX = 330, FY = 560;
  const hold = S.ease('cheat', 24);
  const down = smooth(S.lin('no', 20, 8));
  const fold = smooth(S.lin('no', 18, 26));
  const paperGone = S.on('no', 60);
  const flyIn = smooth(S.lin('no', 50, 60));
  const bx = lerp(-200, FX, flyIn), by = lerp(300, FY - 40, flyIn) + Math.sin(flyIn * Math.PI) * -60;
  const offer = S.ease('cake', 20), drop = smooth(S.lin('tongue', 40, 70));
  const zoom = S.on('tongue') ? S.ease('tongue', 20) * (1 - S.lin('rule', 20, 30)) : 0;
  const ZX = 1000, ZY = 886, ZR = 104;
  return (<>
    <H at="cheat" color={C.green}>No way round</H>
    <Svg>
      <Flower x={FX} y={FY} s={0.75} />
      {/* the paper butterfly, cut out, with its code along the edge */}
      {!paperGone ? <g transform={`translate(${FX},${FY - 80 - 140 * (1 - hold)}) scale(1,${lerp(1, 0.08, fold)})`} opacity={hold * (1 - S.lin('no', 14, 46))}>
        <path d="M0,-10 L-150,-110 L-180,-20 L-120,40 L-150,110 L-30,70 L0,20 L30,70 L150,110 L120,40 L180,-20 L150,-110 Z" fill="#efe6d0" stroke="#9a8a64" strokeWidth={3} />
        <path d="M-150,-110 L-180,-20 L-120,40 L-150,110 L-30,70" fill="none" stroke="#e86f8f" strokeWidth={10} opacity={0.5} />
        <path d="M150,-110 L180,-20 L120,40 L150,110 L30,70" fill="none" stroke="#e86f8f" strokeWidth={10} opacity={0.5} />
        <text x={0} y={-50} textAnchor="middle" fontFamily={mono} fontSize={20} fontWeight={700} fill="#3a3020">Post {'{'} content: … {'}'}</text>
      </g> : null}
      {!paperGone && down > 0 ? <rect x={FX - 230} y={lerp(250, FY - 90, down)} width={460} height={8} rx={4} fill={C.red} opacity={1 - S.lin('no', 14, 46)} /> : null}
      {S.on('no', 60) ? <Butterfly x={bx} y={by} s={0.42} open={0.6 + 0.4 * Math.abs(Math.sin(S.f / (flyIn < 1 ? 3 : 10)))} /> : null}
      {/* a piece of leaf, offered; it falls past */}
      {offer > 0 ? <g transform={`translate(${lerp(FX + 300, FX + 110, offer)},${FY - 120 + drop * 700}) rotate(${-20 + drop * 200})`} opacity={1 - S.lin('tongue', 20, 100)}>
        <path d="M0,0 C30,-40 90,-40 120,0 C90,30 30,30 0,0 Z" fill="#5a9a44" stroke="#2e5a24" strokeWidth={2} />
        <path d="M0,0 L120,0" stroke="#8fc46e" strokeWidth={2} />
      </g> : null}
      {offer > 0 && !S.on('tongue', 60) ? <Hand x={lerp(FX + 360, FX + 170, offer)} y={FY - 112} s={0.42} o={offer * (1 - S.lin('tongue', 14, 46))} grip={0.8} /> : null}
      {/* a close view of the head: a coiled tongue, no jaws */}
      {zoom > 0 ? <g opacity={zoom}>
        <circle cx={ZX} cy={ZY} r={ZR + 6} fill={C.bg} stroke={C.text} strokeWidth={5} />
        <clipPath id="zoomhead"><circle cx={ZX} cy={ZY} r={ZR} /></clipPath>
        <g clipPath="url(#zoomhead)"><rect x={ZX - ZR} y={ZY - ZR} width={2 * ZR} height={2 * ZR} fill="#1d2620" /><Butterfly x={ZX} y={ZY + 88} s={2.75} open={1} tongue={1} /></g>
        <Tx x={ZX + ZR + 30} y={ZY + 10} s={28} c={C.text} a="start">close up: a coiled tongue, no jaws</Tx>
      </g> : null}
    </Svg>
    <RustCard code={FORGE_LINE} x={700} y={220} s={22} at="cheat" d={10} hl={[{line: 0, at: 'no', color: C.red, from: 18, to: 25}]} />
    <Illus x={702} y={184} t="for example" o={S.ease('cheat', 12, 10)} />
    <CompilerMessage text={E0451} x={700} y={330} s={22} at="no" />
    <CompilerMessage text={E0599_LATE} x={640} y={560} s={22} at="tongue" d={30} />
    {S.on('rule', 40) ? <div style={{position: 'absolute', left: 1150, top: 846, opacity: S.ease('rule', 14, 40), fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, width: 600}}>no rule written:<br /><span style={{color: C.green}}>no method written</span></div> : null}
  </>);
};
