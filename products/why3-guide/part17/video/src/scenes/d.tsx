// Chapter 4: your own transformation.
import React from 'react';
import {C, FONT, MONO, In, H, Svg, Arrow, Ring, useS} from '../kit';
import {CARDS} from '../cards';
import {Illus, Code, W, CodeAt, Tok, colOf, Lb, Def, M, Output, Glyph, SigRow, SIGC, PAPER, INK, rgba, lerp, clamp01, mix, codeTop} from './_shared';
import {WINGS} from '../model';

const V = SIGC[3];
// ================================================================ S0401 A mole burrowing down through the formula
const c41 = CARDS.S0401;
const ND = {neg: [1440, 296], and: [1440, 440], a: [1250, 640], all: [1620, 640], p: [1620, 850]} as const;
const Mound: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => t <= 0 ? null : (
  <g transform={`translate(${x},${y}) scale(${t})`}><path d="M-52,24 Q-40,-30 0,-32 Q40,-30 52,24 Z" fill="#6b4526" stroke="#3b2411" strokeWidth={4} /><text x={0} y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill="#ffe3a1">¬</text></g>
);
const Mole: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${r})`} opacity={o}>
    <ellipse cx={0} cy={0} rx={24} ry={36} fill="#33261f" stroke="#0f0a07" strokeWidth={3} /><ellipse cx={0} cy={33} rx={10} ry={8} fill="#f2a0a8" />
    <circle cx={-9} cy={18} r={3} fill="#fff" /><circle cx={9} cy={18} r={3} fill="#fff" /><path d="M-22,8 l-17,12 m6,3 l-8,-4 M22,8 l17,12 m-6,3 l8,-4" stroke="#f2a0a8" strokeWidth={7} strokeLinecap="round" />
  </g>
);
const SNode: React.FC<{x: number; y: number; t: string; t2?: string; flip?: number; w?: number}> = ({x, y, t, t2, flip = 0, w = 96}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y - 38, width: w, height: 76, borderRadius: 38, boxSizing: 'border-box', background: flip > 0.5 ? '#3a2c5e' : '#1d2642', border: `4px solid ${flip > 0.5 ? V : C.slate}`, textAlign: 'center', lineHeight: '66px', fontFamily: FONT, fontWeight: 700, fontSize: 42, color: C.text, transform: `rotateY(${flip * 180}deg)`}}>
    <span style={{display: 'inline-block', transform: flip > 0.5 ? 'scaleX(-1)' : undefined}}>{flip > 0.5 ? t2 : t}</span></div>
);
export const S0401: React.FC = () => {
  const S = useS();
  // one burrow: not -> and (becomes), forks to A (atom) and to forall -> P x (fa)
  const d1 = S.ease('becomes', 24, 2), f1 = S.ease('becomes', 12, 20), d2 = S.ease('becomes', 26, 40), dA = S.ease('becomes', 26, 40);
  const f2 = S.ease('fa', 14, 4), d3 = S.ease('fa', 28, 24);
  const mA = S.ease('atom', 14, 4), mP = S.ease('fa', 12, 54);
  const tun = (a: readonly [number, number] | readonly number[], b: readonly number[], t: number) => t <= 0 ? null : <line x1={a[0]} y1={a[1]} x2={lerp(a[0], b[0], t)} y2={lerp(a[1], b[1], t)} stroke="#150d07" strokeWidth={54} strokeLinecap="round" />;
  const at = (a: readonly number[], b: readonly number[], t: number) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
  const mole = d2 <= 0 ? at(ND.neg, [ND.and[0], ND.and[1]], d1) : d3 <= 0 ? at(ND.and, [ND.all[0] - 66, ND.all[1] - 60], d2) : at([ND.all[0] - 66, ND.all[1] - 60], [ND.p[0] - 94, ND.p[1] - 20], d3);
  const rule = (k: string, d: number, i: number, l: string, r: string) => <Lb key={i} at={k} d={d} x={i < 4 ? 112 : 560} y={704 + (i % 4) * 54} s={33} wt={600}><span style={{color: C.text}}>{l}</span><span style={{color: C.dim}}>{'  ⇒  '}</span><span style={{color: V}}>{r}</span></Lb>;
  const imp = S.lin('imp', 12);
  return (
    <>
      <H color={V}>Push negations down</H>
      <SigRow i={3} />
      <CodeAt x={100} y={225} s={25} w={918} code={c41[0]} at="q" dur={70} out="open" hls={[{k: 'becomes', lines: [7, 8], until: 'fa'}, {k: 'fa', lines: [9, 10, 11, 12], until: 'tf'}, {k: 'tf', lines: [4, 5, 6], until: 'atom'}, {k: 'node', lines: [3]}]} />
      <CodeAt x={100} y={225} s={25} w={918} code={c41[1]} at="open" d={4} dur={20} hls={[{k: 'open', lines: [2, 3]}]} />
      {/* soil */}
      <Svg>
        <g opacity={S.lin('q', 12)}>
          <rect x={1080} y={296} width={740} height={704} fill="#5a3b21" />
          <path d="M1080,520 q180,-26 370,0 t370,0 L1820,1000 L1080,1000 Z" fill="#4a2f1a" /><path d="M1080,740 q180,24 370,0 t370,0 L1820,1000 L1080,1000 Z" fill="#3a2414" />
          {Array.from({length: 26}, (_, i) => <ellipse key={i} cx={1100 + (i * 137) % 700} cy={340 + (i * 211) % 640} rx={9} ry={6} fill="#8a6643" opacity={0.55} />)}
          <rect x={1080} y={284} width={740} height={16} fill="#5f9c4a" />
          <path d={Array.from({length: 46}, (_, i) => `M${1088 + i * 16},286 l4,-14 l4,14`).join(' ')} stroke="#79bb5f" strokeWidth={3} fill="none" />
        </g>
        {tun(ND.neg, ND.and, d1)}{tun(ND.and, ND.a, dA)}{tun(ND.and, ND.all, d2)}{tun(ND.all, ND.p, d3)}
        <g stroke={C.slate} strokeWidth={4} opacity={0.8 * S.lin('q', 12, 8)}>
          <line x1={ND.neg[0]} y1={ND.neg[1]} x2={ND.and[0]} y2={ND.and[1]} opacity={1 - d1} /><line x1={ND.and[0]} y1={ND.and[1]} x2={ND.a[0]} y2={ND.a[1]} /><line x1={ND.and[0]} y1={ND.and[1]} x2={ND.all[0]} y2={ND.all[1]} /><line x1={ND.all[0]} y1={ND.all[1]} x2={ND.p[0]} y2={ND.p[1]} />
        </g>
      </Svg>
      <div style={{opacity: S.lin('q', 12, 8), color: C.text}}>
        {d1 < 0.15 ? <SNode x={ND.neg[0]} y={ND.neg[1] - 4} t="¬" /> : null}
        <SNode x={ND.and[0]} y={ND.and[1]} t="∧" t2="∨" flip={f1} />
        <SNode x={ND.a[0]} y={ND.a[1]} t="A" /><SNode x={ND.all[0]} y={ND.all[1]} t="∀x" t2="∃x" flip={f2} w={120} /><SNode x={ND.p[0]} y={ND.p[1]} t="P x" w={130} />
      </div>
      <Svg>
        <Mound x={ND.a[0]} y={ND.a[1] - 58} t={mA} /><Mound x={ND.p[0]} y={ND.p[1] - 58} t={mP} />
        {S.on('becomes') ? <Mole x={mole[0]} y={mole[1]} r={d2 > 0 && d2 < 1 ? -38 : d3 > 0 ? -8 : 0} o={S.lin('becomes', 5)} /> : null}
        {/* the implication the mole leaves alone */}
        {imp > 0 ? <g opacity={imp}><line x1={1230} y1={880} x2={1180} y2={950} stroke={C.slate} strokeWidth={4} /><line x1={1230} y1={880} x2={1280} y2={950} stroke={C.slate} strokeWidth={4} /></g> : null}
        <Mound x={1230} y={812} t={S.ease('imp', 14, 8)} />
      </Svg>
      {imp > 0 ? <div style={{opacity: imp, color: C.text}}><SNode x={1230} y={872} t="->" /><SNode x={1168} y={954} t="B" w={76} /><SNode x={1292} y={954} t="C" w={76} /></div> : null}
      <Illus x={1600} y={940} at="q" />
      {rule('becomes', 4, 0, '¬(A ∧ B)', '¬A ∨ ¬B')}{rule('becomes', 60, 1, '¬(A ∨ B)', '¬A ∧ ¬B')}
      {rule('fa', 4, 2, '¬∀x. F', '∃x. ¬F')}{rule('fa', 50, 3, '¬∃x. F', '∀x. ¬F')}
      {rule('tf', 2, 4, '¬true', 'false')}{rule('tf', 12, 5, '¬false', 'true')}{rule('tf', 34, 6, '¬¬F', 'F')}{rule('atom', 2, 7, 'anything else', '¬ in front')}
      <Def at="node" x={100} y={930} w={918} word="negate" mono c={V}>returns the negation of its argument, pushed down</Def>
    </>
  );
};

// ================================================================ S0402 A fingerpost with a new arm
const c42 = CARDS.S0402[0];
const ARMS: [string, number, 1 | -1][] = [['split_vc', 712, 1], ['inline_goal', 770, -1], ['compute_in_goal', 838, 1], ['induction', 896, -1]];
export const S0402: React.FC = () => {
  const S = useS();
  const nail = S.sp('reg', 12, {damping: 11}), menu = S.ease('menu', 20);
  const X = 1440;
  const arm = (n: string, y: number, dir: 1 | -1, c: string, hot?: boolean) => {
    const w = hot ? 424 : 330;
    const poly = dir > 0 ? 'polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%)' : 'polygon(10% 0, 100% 0, 100% 100%, 10% 100%, 0 50%)';
    return <div key={n} style={{boxSizing: 'border-box', paddingLeft: hot ? 34 : 0, position: 'absolute', left: dir > 0 ? X - 40 : X + 40 - w, top: y, width: w, height: 62, background: c, clipPath: poly, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 29, lineHeight: '62px', color: INK}}>{n}</div>;
  };
  return (
    <>
      <H color={V}>Make it a transformation, and register it</H>
      <CodeAt x={100} y={225} s={26} code={c42} at="trav" dur={60} hls={[{k: 'reb', lines: [1], until: 'wrap'}, {k: 'wrap', lines: [2], until: 'reg'}, {k: 'reg', lines: [3, 4, 5, 6]}]}>
        <Tok line={0} col={colOf(c42, 0, 'traverse')} len={8} s={26} at="trav" d={50} until="reb" c={V} />
      </CodeAt>
      <Def at="trav" d={10} x={100} y={520} w={880} word="traverse" mono c={V}>walks the formula, and calls <M>negate</M> wherever it meets a ¬</Def>
      <In at="wrap" x={100} y={640} from="up">
        <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 600, color: C.text, padding: '18px 26px', border: `2px solid ${rgba(V, 0.6)}`, borderRadius: 14, background: rgba(V, 0.1), lineHeight: 1.5}}>
          prsymbol → term → decl list<br /><span style={{color: C.dim, fontFamily: FONT}}>Trans.goal turns it into  </span><span style={{color: V}}>Task.task Trans.trans</span>
        </div>
      </In>
      <Def at="reg" d={6} x={100} y={800} w={880} word="register" c={C.gold}>give it a name and a description, so the tools can find it</Def>
      <div style={{opacity: S.lin('trav', 14, 20) * (1 - menu), color: C.text}}>
        <Svg><rect x={X - 14} y={520} width={28} height={450} fill="#7a5530" stroke="#4a3018" strokeWidth={3} /><ellipse cx={X} cy={976} rx={120} ry={18} fill="#3c5a30" /><circle cx={X} cy={514} r={20} fill="#96703f" /></Svg>
        {ARMS.map(([n, y, d]) => arm(n, y, d, '#d9c79c'))}
        {S.on('reg', 12) ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `rotate(${(1 - nail) * 24}deg)`, transformOrigin: `${X}px 551px`, opacity: clamp01(nail * 2), color: INK}}>
          {arm('push_negations_down', 520, 1, '#7fd6a3', true)}<div style={{position: 'absolute', left: X - 7, top: 544, width: 14, height: 14, borderRadius: 7, background: '#39415a'}} />
        </div> : null}
      </div>
      {S.on('reg', 34) ? <div style={{position: 'absolute', left: X + 70, top: 588, width: 300, padding: '10px 14px', boxSizing: 'border-box', background: PAPER, color: INK, fontFamily: FONT, fontSize: 24, fontWeight: 600, lineHeight: 1.25, borderRadius: 4, opacity: S.lin('reg', 12, 34) * (1 - menu), zIndex: 3}}>push negations down, across logical connectives</div> : null}
      {menu > 0 ? <div style={{position: 'absolute', left: 1180, top: 530, width: 560, opacity: menu, background: '#f2f0e8', borderRadius: 12, overflow: 'hidden', color: INK, boxShadow: '0 20px 44px rgba(0,0,0,0.5)', fontFamily: MONO, fontSize: 31}}>
        <div style={{background: '#3a4a78', color: '#fff', fontFamily: FONT, fontWeight: 700, fontSize: 28, padding: '12px 24px'}}>Transformations</div>
        {['compute_in_goal', 'induction', 'inline_goal', 'push_negations_down', 'split_vc'].map(n => <div key={n} style={{padding: '11px 24px', background: n.startsWith('push') ? '#7fd6a3' : undefined, fontWeight: n.startsWith('push') ? 700 : 500, color: INK}}>{n}</div>)}
      </div> : null}
      <Illus x={1600} y={940} at="trav" d={20} />
    </>
  );
};

// ================================================================ S0403 / S0404: what comes out?
const Slot: React.FC<{filled?: number; y?: number}> = ({filled = 0}) => (
  <>
    <div style={{position: 'absolute', left: 120, top: 270, fontFamily: MONO, fontWeight: 700, fontSize: 56, color: C.text, whiteSpace: 'pre'}}><span style={{color: W.kw}}>not</span>{' (A /\\ '}<span style={{color: W.kw}}>forall</span>{' x. P x)'}</div>
    <Svg><line x1={220} y1={362} x2={220} y2={436} stroke={V} strokeWidth={7} /><polygon points="220,462 202,430 238,430" fill={V} /></Svg>
    <div style={{position: 'absolute', left: 262, top: 388, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: V}}>push_negations_down</div>
    <div style={{position: 'absolute', left: 120, top: 478, width: 1260, height: 112, boxSizing: 'border-box', borderRadius: 16, border: `4px ${filled > 0 ? 'solid' : 'dashed'} ${filled > 0 ? W.proved : C.slate}`, background: rgba(filled > 0 ? W.proved : C.slate, 0.1), display: 'flex', alignItems: 'center', paddingLeft: 34, fontFamily: MONO, fontWeight: 700, fontSize: 56, color: C.text, whiteSpace: 'pre'}}>
      <span style={{opacity: filled}}><span style={{color: W.kw}}>not</span>{' A \\/ ('}<span style={{color: W.kw}}>exists</span>{' x. '}<span style={{color: W.kw}}>not</span>{' P x)'}</span></div>
  </>
);
export const S0403: React.FC = () => (
  <>
    <H color={V}>Your turn: what comes out?</H>
    <In at={0} x={0} y={110} from="fade"><Slot /></In>
    <Ring x={1640} y={580} />
  </>
);
export const S0404: React.FC = () => {
  const S = useS();
  const k = lerp(1, 0.72, S.ease('truth', 22));
  const bits = (w: typeof WINGS[number]) => `A=${w.a ? 'T' : 'F'} P=${w.p.map(b => (b ? 'T' : 'F')).join('')}`;
  return (
    <>
      <H color={V}>Same truth value, every time</H>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateY(${(1 - S.ease('truth', 22)) * 110}px) scale(${k})`, transformOrigin: '100px 225px', color: C.text}}><Slot filled={S.lin('ans', 12)} /></div>
      {S.on('truth') ? (
        <div style={{opacity: S.lin('truth', 12), color: INK}}>
          <div style={{position: 'absolute', left: 100, top: 516, width: 1720, height: 412, boxSizing: 'border-box', background: '#e9e0c8', border: '16px solid #7a5530', borderRadius: 8}} />
          <Svg>{WINGS.map((w, i) => {
            const t = S.ease('truth', 12, 10 + i * 5); if (t <= 0) return null;
            const x = 222 + (i % 8) * 211, y = 606 + Math.floor(i / 8) * 178;
            const wing = (v: boolean, s: 1 | -1) => <g transform={`scale(${s * t},1)`}><path d="M4,0 C20,-62 84,-58 78,-14 C74,8 40,10 4,4 Z" fill={v ? '#2f6b4c' : '#c9b48a'} stroke="#3b2e17" strokeWidth={3} /><path d="M4,4 C40,12 62,24 50,46 C38,62 12,40 4,10 Z" fill={v ? '#3f8a63' : '#d9c9a4'} stroke="#3b2e17" strokeWidth={3} /></g>;
            return <g key={i} transform={`translate(${x},${y})`}>{wing(w.before, -1)}{wing(w.after, 1)}<rect x={-4} y={-30} width={8} height={72} rx={4} fill="#2a2013" /><circle cx={0} cy={0} r={4.5} fill="#e8edf6" />
              <text x={0} y={88} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={25} fill={INK}>{bits(w)}</text></g>;
          })}</Svg>
        </div>
      ) : null}
      <Lb at="truth" d={14} x={1230} y={300} w={590} s={29} c={C.dim} wt={600}>left wing: before · right wing: after<br /><span style={{color: '#63b98a'}}>dark = true</span>, <span style={{color: '#d9c9a4'}}>pale = false</span><br />P=TFT: P at three values of x</Lb>
      <Lb at="brute" x={100} y={946} s={33} c={W.proved} wt={700}>4,000 random formulas · every valuation · 0 mismatches</Lb>
      <Illus x={1600} y={948} at="truth" />
    </>
  );
};

// ================================================================ S0405 Nesting dolls
const c45 = CARDS.S0405[0];
const Doll: React.FC<{x: number; y: number; k: number; c: string; open?: number; o?: number; face?: boolean}> = ({x, y, k, c, open = 0, o = 1}) => {
  const top = 'M-84,-10 C-92,-70 -66,-92 -62,-122 C-58,-176 58,-176 62,-122 C66,-92 92,-70 84,-10 Z', bot = 'M-84,-6 C-104,60 -84,130 -56,142 L56,142 C84,130 104,60 84,-6 Z';
  return (
    <g transform={`translate(${x},${y}) scale(${k})`} opacity={o}>
      <path d={bot} fill={c} stroke="#2a1633" strokeWidth={5} /><text x={0} y={88} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={84} fill="#fff3d6" opacity={1}>¬</text>
      <g transform={`translate(${open * 84},${-open * 64}) rotate(${open * 24})`}><path d={top} fill={c} stroke="#2a1633" strokeWidth={5} /><circle cx={0} cy={-114} r={38} fill="#f6dcc0" stroke="#2a1633" strokeWidth={4} /><circle cx={-13} cy={-116} r={4} fill="#2a1633" /><circle cx={13} cy={-116} r={4} fill="#2a1633" /><path d="M-11,-100 q11,9 22,0" fill="none" stroke="#b3322c" strokeWidth={4} /></g>
    </g>
  );
};
export const S0405: React.FC = () => {
  const S = useS();
  const o1 = S.ease('top', 20, 4), m1 = S.ease('top', 24, 20), o2 = S.ease('top', 20, 30), m2 = S.ease('top', 24, 46);
  const fx = S.ease('add', 34, 40);
  const cx = 830, cy = 570;
  return (
    <>
      <H color={V}>One case slips through</H>
      <Lb at="q" d={6} x={100} y={240} mono s={44} wt={700}>not (not (not (B /\ C)))</Lb>
      <Svg>
        {/* core */}
        <g opacity={clamp01(fx * 2 - 0.4)}>{[-1, 1].map(q => <React.Fragment key={q}><circle cx={cx + q * 100 * fx} cy={cy + 100} r={70} fill="#f1ead8" stroke="#2a1633" strokeWidth={5} /><text x={cx + q * 100 * fx} y={cy + 118} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={52} fill={INK}>{q < 0 ? '¬B' : '¬C'}</text></React.Fragment>)}
          <text x={cx} y={cy + 116} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={46} fill={W.proved}>∨</text></g>
        <Doll x={cx} y={lerp(cy + 8, cy + 8, fx)} k={1.0} c="#7a4fb0" o={clamp01(1 - fx * 1.6)} open={clamp01(fx * 1.4)} />
        <Doll x={lerp(cx, 520, m2)} y={lerp(cy, cy + 40, m2)} k={lerp(1.22, 0.92, m2)} c="#a44f87" open={o2} o={1 - 0.45 * m2} />
        <Doll x={lerp(cx, 240, m1)} y={lerp(cy - 6, cy + 40, m1)} k={lerp(1.46, 0.92, m1)} c="#c0574f" open={o1} o={1 - 0.45 * m1} />
      </Svg>
      <Lb at="top" d={64} x={130} y={770} w={500} center s={30} c={C.dim}>two negations cancelled by negate</Lb>
      <Lb at="left" out="add" x={cx + 170} y={470} mono s={52} wt={700} c={W.unknown}>not (B /\ C)</Lb>
      <In at="left" out="add" x={cx + 170} y={560} from="pop"><div style={{display: 'flex', alignItems: 'center', gap: 18, color: C.text, fontFamily: FONT, fontSize: 32, fontWeight: 600}}><Glyph status="unknown" size={40} />still unpushed</div></In>
      <Lb at="fix" x={cx + 220} y={cy + 66} mono s={46} wt={700} c={W.proved}>not B \/ not C</Lb>
      <CodeAt at="add" x={1000} y={228} s={28} code={c45} tag="corrected" dur={14} hls={[{k: 'add', d: 8, lines: [3]}]} hlColor={W.proved} />
      <Lb at="add" d={60} x={100} y={860} w={1720} s={29} c={C.dim} wt={500}>Found by testing random formulas. With the line added, all 4,000 end with negations only on atoms, implications and equivalences.</Lb>
      <Illus x={1600} y={960} at="q" />
    </>
  );
};

// ================================================================ S0406 A bookmark ribbon
export const S0406: React.FC = () => {
  const S = useS();
  const t = S.ease('ex', 30);
  return (
    <>
      <H color={V}>Proof sessions, from a program</H>
      <Svg><g opacity={S.lin('q', 14)}>
        <polygon points="420,400 1330,400 1440,480 530,480" fill="#2e4a7c" stroke="#1a2c50" strokeWidth={4} />
        <polygon points="530,480 1440,480 1440,610 530,610" fill="#efe7d2" stroke="#1a2c50" strokeWidth={4} />
        {Array.from({length: 11}, (_, i) => <line key={i} x1={534} y1={491 + i * 11} x2={1436} y2={491 + i * 11} stroke="#c9bd9c" strokeWidth={2.5} />)}
        <path d="M420,400 L530,480 L530,626 L420,540 Z" fill="#23395f" stroke="#1a2c50" strokeWidth={4} /><polygon points="530,610 1456,610 1456,628 530,628" fill="#2e4a7c" stroke="#1a2c50" strokeWidth={3} />
        {t > 0 ? <><path d={`M1180,600 L1180,${lerp(604, 770, t)} L1212,${lerp(604, 748, t)} L1244,${lerp(604, 770, t)} L1244,600 Z`} fill={W.proved} stroke="#2a7a4c" strokeWidth={3} /></> : null}
      </g></Svg>
      <div style={{position: 'absolute', left: 560, top: 408, width: 760, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 46, color: '#dfe9ff', opacity: S.lin('q', 14), transform: 'skewX(40deg)'}}>session API</div>
      <Def at="sess" x={100} y={250} w={1200} word="session">the record of every proof attempt, as the graphical tool keeps it</Def>
      <In at="ex" d={16} x={920} y={784} w={600} from="down"><div style={{boxSizing: 'border-box', width: 600, padding: '16px 24px', background: PAPER, color: INK, borderRadius: 8, fontFamily: FONT, fontSize: 32, fontWeight: 700, lineHeight: 1.3, textAlign: 'center', boxShadow: '0 10px 24px rgba(0,0,0,0.45)'}}>example program in the Why3 sources: creating a session</div></In>
      <Illus x={420} y={700} at="q" />
    </>
  );
};
