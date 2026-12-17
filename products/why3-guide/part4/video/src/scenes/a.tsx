// Chapters 0 and 1: cold open; one question per function.
import React from 'react';
import {halftoneLinearGradient} from '@remotion/effects/halftone-linear-gradient';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {Fx, GoalChip} from '../series';
import {Code4, At, Txt, Badge, Head, Slip, Bars, SlipText, Thread, typed, lerp, clamp01, charW, codeLineY, SEC, TABS, INK, INK2, PAPER, PAPER2, W} from '../p4';

// ---------------------------------------------------------------- the wall with a slot (S0-1, called back in S9-1)
export const WALL = {x: 1000, t: 40, top: 250, bot: 1000, gap0: 560, gap1: 640};
export const Wall: React.FC<{p: number; o?: number; x?: number}> = ({p, o = 1, x = WALL.x}) => {
  const yb = WALL.top + (WALL.bot - WALL.top) * clamp01(p);
  const up = Math.min(yb, WALL.gap0) - WALL.top, lo = Math.max(0, yb - WALL.gap1);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <defs>
        <pattern id="brick" width="40" height="36" patternUnits="userSpaceOnUse">
          <rect width="40" height="36" fill="#2a3358" />
          <path d="M0 18 H40 M20 0 V18 M0 18 V36" stroke="#3a4675" strokeWidth="2" />
        </pattern>
      </defs>
      {up > 0 ? <rect x={x} y={WALL.top} width={WALL.t} height={up} fill="url(#brick)" stroke="#46548a" strokeWidth={2} /> : null}
      {lo > 0 ? <rect x={x} y={WALL.gap1} width={WALL.t} height={lo} fill="url(#brick)" stroke="#46548a" strokeWidth={2} /> : null}
      {yb > WALL.gap1 ? <>
        <rect x={x - 6} y={WALL.gap0 - 8} width={WALL.t + 12} height={10} rx={3} fill="#c9a24a" />
        <rect x={x - 6} y={WALL.gap1 - 2} width={WALL.t + 12} height={10} rx={3} fill="#c9a24a" />
      </> : null}
    </svg>
  );
};
export const Prover: React.FC<{x: number; y: number; w: number; h: number; lit: number; o?: number}> = ({x, y, w, h, lit, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 20, opacity: o, color: C.text,
    background: `linear-gradient(180deg, ${rgba(C.panel2, 0.7)}, ${rgba(C.panel, 0.7)})`, border: `2px solid ${rgba(C.slate, 0.25 + 0.5 * lit)}`,
    boxShadow: lit ? `0 0 ${60 * lit}px ${rgba(C.gold, 0.35 * lit)}, inset 0 0 ${80 * lit}px ${rgba(C.gold, 0.18 * lit)}` : undefined}}>
    <div style={{position: 'absolute', left: 24, top: 16, fontFamily: FONT, fontSize: 30, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: rgba(C.slate, 0.55 + 0.4 * lit)}}>prover</div>
  </div>
);

// ---------------------------------------------------------------- S0001 The prover never reads your code
const S01_CODE = `let f (x: int) : int
  requires { x >= 0 }
  ensures  { result > x }
= x + 1`;
export const S0001: React.FC = () => {
  const S = useS();
  const sp = S.sp('never', 0, {damping: 8, stiffness: 140, mass: 0.8});
  const push = 222 * (sp > 1 ? 2 - sp : sp);
  const slide = S.ease('one', 46, 4);
  const slipX = lerp(420, 1290, slide);
  const lit = S.ease('one', 16, 44);
  const t = S.ease('sense', 18);
  return (
    <>
      <Prover x={1240} y={440} w={560} h={320} lit={lit} o={S.lin('hand', 14, 8)} />
      {S.on('one') ? (
        <div style={{position: 'absolute', left: slipX, top: 569, opacity: S.lin('one', 6)}}>
          <Slip w={440} h={62} pad={0} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px'}}>
            <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: INK}}>f'vc</span>
            <Bars w={300} n={1} />
          </Slip>
        </div>
      ) : null}
      <At at="code" x={140 + push} y={478} w={640}>
        <Code4 code={S01_CODE} size={30} tag="illustration" w={640} />
      </At>
      <Wall p={S.ease('hand', 26)} />
      <At at="never" d={14} x={560} y={790} w={420}><Txt s={28} c={C.dim} i center>code: too big to pass</Txt></At>
      <At at="one" d={30} x={1290} y={650} w={440}><Txt s={28} c={C.gold} i center>one formula</Txt></At>
      {S.on('sense') ? (
        <div style={{position: 'absolute', left: 0, top: 120, width: 1920, textAlign: 'center', opacity: t, transform: `translateY(${(1 - t) * -24}px)`, fontFamily: FONT, fontSize: 84, fontWeight: 800, color: C.text}}>What the Prover Is Asked</div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0002 The plan: index tabs on the slip
export const Tabs: React.FC<{x: number; y: number; tw: number; th: number; gap: number; labels: string[]; ps: number[]; s?: number}> = ({x, y, tw, th, gap, labels, ps, s = 26}) => (
  <>
    {labels.map((l, i) => (
      <div key={i} style={{position: 'absolute', left: x + i * (tw + gap), top: y + (1 - ps[i]) * th, width: tw, height: th + 12, borderRadius: '14px 14px 0 0', background: SEC[i],
        opacity: ps[i] > 0 ? 1 : 0, color: C.bg, fontFamily: FONT, fontWeight: 800, fontSize: s, textAlign: 'center', paddingTop: 16, boxSizing: 'border-box', whiteSpace: 'nowrap'}}>{l}</div>
    ))}
  </>
);
export const S0002: React.FC = () => {
  const S = useS();
  const ps = TABS.map((_, i) => S.ease(`t${i + 1}`, 14));
  return (
    <>
      <Head c={C.gold}>In this video</Head>
      <Tabs x={180} y={548} tw={185} th={92} gap={12} labels={TABS} ps={ps} />
      <div style={{position: 'absolute', left: 160, top: 640}}>
        <Slip head="f'vc" w={1600} h={250}><Bars w={1500} n={3} /></Slip>
      </div>
      <At x={160} y={920} w={1600}><Txt s={28} c={C.dim} center>one formula per function, and eight things that shape it</Txt></At>
    </>
  );
};

// ---------------------------------------------------------------- S0101 The shape: tethered terms
const S11_CODE = `let f (x1: t1) ... (xn: tn): t
  requires { Pre }
  ensures  { Post }
= body`;
export const S0101: React.FC = () => {
  const S = useS();
  const cx = 110, cy = 300, cs = 32, cw = charW(cs), L = (n: number) => cy + codeLineY(n, cs);
  const col = (c: number) => cx + 26 + c * cw;
  const fs = 38, fw = charW(fs), fx = 1030, fy = 488;
  const pieces = [
    {t: '∀ x₁ … xₙ.', c0: 0, cue: 'forall', c: C.teal, from: [cx + 786, L(1)]},
    {t: 'Pre ⇒', c0: 12, cue: 'pre', c: W.spec, from: [cx + 786, L(2)]},
    {t: 'WP(body, Post)', c0: 18, cue: 'wp', c: C.gold, from: [cx + 786, L(4)]},
  ];
  const drop = 1 - S.lin('one', 14);
  const glow = S.ease('one', 16);
  return (
    <>
      <Head c={SEC[0]}>One goal per function</Head>
      <At x={cx} y={cy} w={780}><Code4 code={S11_CODE} size={cs} tag="copied from the source" w={780} hlColor={C.gold}
        hl={S.on('one') ? [] : S.on('wp') ? [3, 4] : S.on('pre') ? [2] : S.on('forall') ? [1] : []} /></At>
      <div style={{position: 'absolute', left: 1000, top: 300}}>
        <Slip head={<>{typed("f'vc", S.lin('named', 14))}<span style={{opacity: S.f % 30 < 15 && !S.on('named', 16) ? 1 : 0}}>|</span></>} w={820} h={400} glow={glow} />
      </div>
      <At at="named" d={10} x={1030} y={372}><Txt s={26} c={INK2} i>verification condition</Txt></At>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {pieces.map((p, i) => {
          const tx = fx + (p.c0 + p.t.length / 2) * fw, ty = fy + 34;
          const e = S.ease(p.cue, 18);
          return <g key={i} opacity={drop}>
            <Thread x1={p.from[0]} y1={p.from[1]} x2={tx} y2={ty} p={e} c={p.c} w={4} bend={70 + i * 30} />
            {i === 2 ? <Thread x1={p.from[0]} y1={L(3)} x2={tx} y2={ty} p={e} c={W.spec} w={4} bend={90} /> : null}
            {e > 0 ? <circle cx={p.from[0]} cy={p.from[1]} r={7} fill={p.c} /> : null}
            {e > 0.95 ? <circle cx={tx} cy={ty} r={6} fill={p.c} /> : null}
          </g>;
        })}
      </svg>
      {pieces.map((p, i) => (
        <At key={i} at={p.cue} d={14} x={fx + p.c0 * fw} y={fy - 24} rise={0}>
          <span style={{fontFamily: MONO, fontSize: fs, fontWeight: 700, color: INK, whiteSpace: 'nowrap'}}>{p.t}</span>
        </At>
      ))}
      <At at="least" x={1030} y={560} w={760}><Txt s={26} c={INK} i>WP(body, Post): the least you need before the body so that Post holds after</Txt></At>
      <At at="one" d={8} x={1000} y={730} w={820}><Txt s={30} c={C.gold} w={700} center>the whole function: one implication</Txt></At>
    </>
  );
};

// ---------------------------------------------------------------- S0102 Built backwards: a condition rising through the code
const S12_CODE = `x <- x + 1;
if x > 2 then y <- x else y <- 0`;
export const S0102: React.FC = () => {
  const S = useS();
  const cx = 140, cy = 400, cs = 36, cw = charW(cs), L = (n: number) => cy + codeLineY(n, cs);
  const Lend = 655, Lif = (L(1) + L(2)) / 2, Lasg = L(1) - 34;
  const k1 = S.ease('ifs', 26), k2 = S.ease('asg', 26);
  const lev = lerp(lerp(Lend, Lif, k1), Lasg, k2);
  const stage = S.on('asg') ? 2 : S.on('ifs') ? 1 : 0;
  const chain = S.ease('chain', 16);
  const flash = S.on('asg') ? Math.max(0, 1 - Math.abs(S.f - S.at('asg', 22)) / 14) : 0;
  // halftone overlay region: the card from the rising line down
  const FX = {x: 128, y: 388, w: 1010, h: 300};
  const uvTop = clamp01((lev - FX.y) / FX.h);
  const sub = (t: string) => <span style={{background: rgba(C.gold, 0.55 * flash), borderRadius: 6}}>{t}</span>;
  const rows: React.ReactNode[][] = stage === 0 ? [[<>y {'>'} 0</>]]
    : stage === 1 ? [[<>x {'>'} 2 ⇒ x {'>'} 0</>], [<>x ≤ 2 ⇒ 0 {'>'} 0</>]]
    : [[<>{sub('x + 1')} {'>'} 2 ⇒ {sub('x + 1')} {'>'} 0</>], [<>{sub('x + 1')} ≤ 2 ⇒ 0 {'>'} 0</>]];
  const occ = [[1, 0, 'x'], [1, 5, 'x'], [2, 3, 'x'], [2, 14, 'y'], [2, 19, 'x'], [2, 26, 'y']] as const;
  const reg = S.ease('regions', 18);
  return (
    <>
      <Head c={SEC[0]}>Built backwards</Head>
      <At x={cx} y={cy} w={980}><Code4 code={S12_CODE} size={cs} tag="illustration" w={980} /></At>
      <At x={cx + 26} y={590}><span style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: W.spec}}>ensures {'{'} y {'>'} 0 {'}'}</span></At>
      {/* the processed code below the condition: a dot screen, dense at the bottom, thinning up to the line */}
      {S.on('end') ? (
        <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} effects={[halftoneLinearGradient({colorMode: 'source', firstStopPosition: [0.5, 1], secondStopPosition: [0.5, uvTop], firstStopDotSize: 13, secondStopDotSize: 1, gridSize: 14})]}>
          <div style={{position: 'absolute', left: 0, top: lev - FX.y, width: FX.w, height: Math.max(0, FX.y + FX.h - lev), background: rgba(C.teal, 0.36)}} />
        </Fx>
      ) : null}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {S.on('end') ? <line x1={cx - 10} y1={lev} x2={1170} y2={lev} stroke={C.amber} strokeWidth={4} strokeDasharray="14 10" opacity={S.lin('end', 10)} /> : null}
        {occ.map(([ln, c, v], i) => (
          <rect key={i} x={cx + 26 + c * cw - 4} y={L(ln) - 25} width={cw + 8} height={50} rx={8} fill="none" stroke={v === 'x' ? C.teal : C.violet} strokeWidth={3} opacity={0.85 * reg} />
        ))}
      </svg>
      {S.on('end') ? (
        <div style={{position: 'absolute', left: 1190, top: lev - (stage === 0 ? 30 : chain > 0 ? 92 : 62), opacity: S.lin('end', 10), color: C.text}}>
          <div style={{display: 'flex', alignItems: 'stretch', gap: 14}}>
            {chain > 0 ? <div style={{width: 16, border: `4px solid ${C.gold}`, borderRight: 'none', borderRadius: '10px 0 0 10px', opacity: chain}} /> : null}
            <div>
              {rows.map((r, i) => (
                <React.Fragment key={i}>
                  {i === 1 && chain > 0 ? <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.gold, opacity: chain, height: 54 * chain, overflow: 'hidden'}}>/\</div> : null}
                  <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: stage === 0 ? C.amber : C.text, lineHeight: 1.6, whiteSpace: 'nowrap'}}>{r}</div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      ) : null}
      <At at="end" d={6} x={1190} y={720} w={640}><Txt s={26} c={C.dim} i>start from the postcondition, then step up line by line</Txt></At>
      <At at="chain" d={10} x={1190} y={800} w={640}><Txt s={30} c={C.gold} w={700}>what must be true before the code</Txt></At>
      <At at="regions" x={cx} y={740} w={980}>
        <div style={{display: 'flex', gap: 20, alignItems: 'center'}}>
          <span style={{fontFamily: MONO, fontSize: 28, color: C.teal, border: `3px solid ${C.teal}`, borderRadius: 10, padding: '2px 14px'}}>x</span>
          <span style={{fontFamily: MONO, fontSize: 28, color: C.violet, border: `3px solid ${C.violet}`, borderRadius: 10, padding: '2px 14px'}}>y</span>
          <Txt s={28} c={C.dim}>regions: which memory each piece may change</Txt>
        </div>
      </At>
      <At at="regions" d={6} x={cx} y={820} w={1000}><Txt s={26} c={C.dim} i>rules: the classic calculus of the 1970s, adapted to Why3's language</Txt></At>
    </>
  );
};

// ---------------------------------------------------------------- S0103 One goal, many pieces: the perforated slip
const S13_CODE = `let incr (x:int) : int
  ensures { result = max x 0 }
= let i = ref 0 in
  while !i < x do
    variant { x - !i }
    incr i;
  done;
  !i`;
const STUBS = ['loop invariant init', 'loop variant decrease', 'loop invariant preservation', 'postcondition'];
const STUB_LINE = [4, 5, 4, 2];
export const S0103: React.FC = () => {
  const S = useS();
  const cx = 90, cy = 250, cs = 28, L = (n: number) => cy + codeLineY(n, cs);
  const SL = {x: 960, y: 270, w: 860, h: 150};
  const torn = S.on('sub');
  return (
    <>
      <Head c={SEC[0]}>One goal, many pieces</Head>
      <At x={cx} y={cy} w={760}><Code4 code={S13_CODE} size={cs} tag="shortened" w={760} /></At>
      <At x={cx} y={660} w={760}><Txt s={24} c={C.dim} i>No invariant is written here: Why3 infers one, as shown near the end.</Txt></At>
      {!torn ? (
        <div style={{position: 'absolute', left: SL.x, top: SL.y}}>
          <Slip head="incr'vc" w={SL.w} h={SL.h}><Bars w={780} n={2} /></Slip>
        </div>
      ) : null}
      {!torn ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          {[1, 2, 3].map(k => <line key={k} x1={SL.x + k * SL.w / 4} y1={SL.y} x2={SL.x + k * SL.w / 4} y2={SL.y + SL.h * S.ease('split', 16, k * 4)} stroke={INK} strokeWidth={4} strokeDasharray="3 9" strokeLinecap="round" />)}
        </svg>
      ) : null}
      {torn ? STUBS.map((s, i) => {
        const e = S.ease('sub', 26, i * 5);
        const x = lerp(SL.x + i * SL.w / 4, 1080, e), y = lerp(SL.y, 470 + i * 118, e), w = lerp(SL.w / 4, 720, e), h = lerp(SL.h, 92, e);
        const rot = Math.sin(e * Math.PI) * (i % 2 ? 5 : -5);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)`, background: `linear-gradient(180deg, ${PAPER}, ${PAPER2})`, borderRadius: 4,
            boxShadow: '0 10px 26px rgba(0,0,0,0.45)', borderLeft: i ? `4px dotted ${rgba(INK, 0.5)}` : undefined, borderRight: i < 3 ? `4px dotted ${rgba(INK, 0.5)}` : undefined,
            display: 'flex', alignItems: 'center', paddingLeft: 18, boxSizing: 'border-box', color: INK, overflow: 'hidden'}}>
            {e > 0.7 ? <div style={{opacity: (e - 0.7) / 0.3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', paddingRight: 16, color: INK}}>
              <span style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: INK, whiteSpace: 'nowrap'}}>{i}  {s}</span>
              <span style={{background: C.bg, borderRadius: 30, padding: 4}}><GoalChip name="" status={S.on('which', 8) ? 'unknown' : 'pending'} size={26} /></span>
            </div> : null}
          </div>
        );
      }) : null}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {STUBS.map((_, i) => <Thread key={i} x1={1076} y1={470 + i * 118 + 46} x2={cx + 760 + 6} y2={L(STUB_LINE[i])} p={S.ease('which', 18, i * 5)} c={W.unknown} w={3} bend={i % 2 ? 40 : -40} dash />)}
      </svg>
      <At at="which" d={24} x={1080} y={950} w={720}><Txt s={26} c={C.dim} i>each label points back to the promise it checks</Txt></At>
    </>
  );
};
