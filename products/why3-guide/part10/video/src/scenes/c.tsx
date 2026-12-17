// Chapter 4: induction.
import React from 'react';
import {checkerboard} from '@remotion/effects/checkerboard';
import {C, FONT, MONO, In, H, Svg, Ring, rgba, useS, interpolate, CL} from '../kit';
import {Fx, Illus, Code, W, TaskCard, FAM, Lb, Note, Term, Cmd, Ex, pw, lerp, clamp01, mix} from './_shared';
import {LEX, CHOSEN, BEFORE_CHOSEN, lexLess, WIN, CM_P, CM_P1} from '../model';

const GOLD = FAM.ind.c, TEAL = C.teal;
const Hh: React.FC<{children: React.ReactNode; o?: number; c?: string}> = ({children, o = 0.3, c = TEAL}) => <span style={{background: rgba(c, o), borderRadius: 6, boxShadow: o > 0 ? `0 0 0 2px ${rgba(c, Math.min(1, o * 2.4))}` : undefined}}>{children}</span>;
const HREC = (o: number, c?: string) => <>{pw('axiom Hrec : forall n1:int. n1 < n -> ')}<Hh o={o} c={c}>{pw('p1 n1 ->')}</Hh>{pw(' p n1')}</>;

// ================================================================ S0401 induction on an integer: an escalator rising from a landing
const ES = {x0: 660, y0: 920, dx: 124, dy: 40, n: 9, at: 6, from: 3};
export const S0401: React.FC = () => {
  const S = useS();
  const base = S.ease('base', 26), step = S.ease('step', 30), up = S.ease('from', 30, 6);
  const fade = 1 - S.lin('from', 14);
  const sy = (k: number) => ES.y0 - ES.dy * (k <= ES.from ? k * (1 - up) : k - ES.from * up); // steps sink to the landing as it moves to `from`
  const sx = (k: number) => ES.x0 + (k - 0.5) * ES.dx;
  const edge = ES.x0 + ES.from * ES.dx * up;
  const mk = lerp(0, ES.at, step);
  const mkx = mk < 0.5 ? ES.x0 - 40 + mk * 100 : sx(mk), mky = ES.y0 - ES.dy * mk * 1;
  const hf = S.on('h') ? interpolate(S.f, [S.at('h'), S.at('h', 10), S.at('h', 24), S.at('h', 34), S.at('h', 60)], [0, 0.6, 0.2, 0.6, 0.35], CL) : 0;
  const lower = [[350, ES.y0], [475, ES.y0], [600, ES.y0], ...[1, 2, 3, 4, 5].map(k => [sx(k), ES.y0 - ES.dy * k])];
  return (
    <>
      <H color={GOLD}>Induction on an integer</H>
      <Ex x={1290} y={148} at="card" />
      <In at="card" x={100} y={286} w={400}>
        <TaskCard s={26} w={400} fam="ind" label="task" hyps={['constant n : int', 'predicate p int', 'predicate p1 int', {t: <Hh o={hf}>{pw('axiom h : p1 n')}</Hh>}]} goal={['goal G : p n']} />
      </In>
      <Cmd x={900} y={222} at="card" d={40} out="base" text="induction n" s={34} />
      <In at="base" x={540} y={286} w={400}>
        <TaskCard s={26} w={400} fam="ind" label="base case" hyps={['axiom h : p1 n', {t: 'axiom Init : n <= 0', hl: GOLD}]} goal={['goal G : p n']} />
      </In>
      <In at="step" x={980} y={286} w={840}>
        <TaskCard s={26} w={840} fam="ind" label="step case" hyps={['axiom h : p1 n', {t: 'axiom Init : 0 < n', hl: GOLD}, {t: HREC(hf), hl: GOLD}]} goal={['goal G : p n']} />
      </In>
      <Lb at="base" d={16} x={540} y={464} s={24} c={C.dim} wt={500} it>n, p and p1 declared as in the task</Lb>
      <Svg>
        <g opacity={S.lin('card', 14, 8)}>
          {/* landing */}
          <rect x={0} y={ES.y0} width={edge} height={44} fill="#2b3353" />
          <rect x={0} y={ES.y0} width={edge * base} height={44} fill={rgba(GOLD, 0.75)} />
          {/* steps */}
          {Array.from({length: ES.n}, (_, i) => i + 1).map(k => {
            const y = sy(k), gone = k <= ES.from ? up : 0;
            return (
              <g key={k}>
                <rect x={ES.x0 + (k - 1) * ES.dx} y={y} width={ES.dx - 4} height={ES.y0 + 44 - y} fill={mix('#39456f', '#cfa840', gone * 0.8)} stroke="#151c34" strokeWidth={3} />
                <line x1={ES.x0 + (k - 1) * ES.dx} y1={y} x2={ES.x0 + k * ES.dx - 4} y2={y} stroke="#8f9bb8" strokeWidth={6} />
                <text x={sx(k)} y={y + 34} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={gone > 0.5 ? '#1b1a17' : C.text}>{k === ES.at && step > 0.9 && fade > 0.5 ? 'n' : k}</text>
              </g>
            );
          })}
          <path d={`M${edge - 20},${ES.y0 - 60} L${ES.x0 + ES.n * ES.dx},${sy(ES.n) - 60}`} stroke="#5d6a94" strokeWidth={12} strokeLinecap="round" />
          <line x1={40} y1={ES.y0 - 60} x2={edge - 20} y2={ES.y0 - 60} stroke="#5d6a94" strokeWidth={12} strokeLinecap="round" />
          {['…', '−3', '−2', '−1', '0'].map((t, i) => <text key={t} x={100 + i * 125} y={ES.y0 + 34} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={base > (100 + i * 125) / ES.x0 ? '#1b1a17' : C.text}>{t}</text>)}
        </g>
        {/* any smaller case: a fan of lines to step n */}
        {step > 0 && fade > 0 ? <g opacity={fade}>
          {lower.map(([x, y], i) => { const t = S.ease('step', 18, 60 + i * 5); return t > 0 ? <path key={i} d={`M${x},${y - 8} Q${(x + sx(ES.at)) / 2},${y - 190} ${lerp(x, sx(ES.at), t)},${lerp(y - 8, ES.y0 - ES.dy * ES.at - 36, t)}`} fill="none" stroke={GOLD} strokeWidth={3} opacity={0.8 * t} /> : null; })}
          <circle cx={mkx} cy={mky - 24} r={18} fill={GOLD} stroke="#5a4300" strokeWidth={4} />
        </g> : null}
      </Svg>
      <Lb at="base" d={14} out="from" x={60} y={ES.y0 + 54} s={30} c={GOLD} wt={700}>every n ≤ 0</Lb>
      <Lb at="step" d={64} out="from" x={860} y={536} s={30} c={GOLD} wt={700}>any smaller case: strong induction</Lb>
      <Lb at="step" d={30} x={980} y={492} s={24} c={C.dim} wt={500}>Hrec is the <span style={{color: GOLD, fontWeight: 700}}>induction hypothesis</span></Lb>
      <Cmd x={700} y={540} at="from" text="induction n from 3" s={34} />
      <Illus x={1640} y={ES.y0 + 62} at="card" d={8} />
    </>
  );
};

// ================================================================ S0402 Pause: why does p1 ride along?
export const S0402: React.FC = () => (
  <>
    <H color={GOLD}>Your turn</H>
    <In at={0} x={100} y={290} w={1120}>
      <TaskCard s={34} w={1120} fam="ind" label="step case" hyps={['axiom h : p1 n', 'axiom Init : 0 < n', {t: HREC(0.35, GOLD)}]} goal={['goal G : p n']} />
    </In>
    <In at={0} d={6} x={100} y={570} w={1120}>
      <div style={{boxSizing: 'border-box', width: 1120, padding: '18px 24px', borderRadius: 16, border: `3px dashed ${rgba(C.slate, 0.6)}`, fontFamily: MONO, fontSize: 34, whiteSpace: 'pre', color: C.text, opacity: 0.75, display: 'flex', justifyContent: 'space-between'}}>
        <span style={{color: C.text}}>{pw('axiom Hrec : forall n1:int. n1 < n -> p n1')}</span><span style={{color: W.unknown, fontWeight: 800}}>?</span>
      </div>
    </In>
    <Lb at={0} d={10} x={100} y={730} w={1300} s={44} wt={700}>Why must Hrec carry <span style={{fontFamily: MONO, color: GOLD}}>p1 n1 -&gt;</span> ?</Lb>
    <Ring x={1600} y={480} />
  </>
);

// ================================================================ S0403 Answer: a tow rope
const gx = (n: number) => 210 + (n - 1) * 245, gy = (n: number) => 840 - (n - 1) * 52;
const SLOPE = Math.atan2(52, 245) * -180 / Math.PI;
const Cart: React.FC<{n: number; label: string; rope?: number; big?: number; bad?: boolean; o?: number; post?: boolean}> = ({n, label, rope = 1, big = 0, bad, o = 1, post = true}) => {
  const x = gx(n), y = gy(n), k = 1 + big * 0.5;
  return (
    <g opacity={o}>
      <g>{post ? <rect x={x + 96} y={y - 150} width={18} height={132} fill="#8a6239" stroke="#3a2616" strokeWidth={3} /> : null}
        {rope > 0.5 ? <><path d={`M${x + 60},${y - 60} Q${x + 80},${y - 66} ${x + 104},${y - 100}`} fill="none" stroke={TEAL} strokeWidth={8} /><rect x={x + 62} y={y - 142} width={50} height={36} rx={8} fill={C.bg} stroke={TEAL} strokeWidth={3} /><text x={x + 87} y={y - 115} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={25} fill={TEAL}>p1</text></>
          : <path d={`M${x + 104},${y - 100} Q${x + 92},${y - 70} ${x + 98},${y - 44}`} fill="none" stroke={TEAL} strokeWidth={8} />}</g>
      <g transform={`translate(${x - big * 20},${y}) rotate(${SLOPE}) scale(${k})`}>
        <rect x={-58} y={-84} width={116} height={58} rx={10} fill={bad ? '#7a2b2b' : '#33508f'} stroke={bad ? W.invalid : '#7fa4ea'} strokeWidth={4} />
        {[-36, 36].map(w => <circle key={w} cx={w} cy={-17} r={16} fill="#12172a" stroke="#c5ccdb" strokeWidth={5} />)}
        <text x={0} y={-46} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.text}>{label}</text>
      </g>
    </g>
  );
};
export const S0403: React.FC = () => {
  const S = useS();
  const cut = S.ease('more', 20, 6);
  const below = CM_P.every(v => !v) && CM_P1.filter(Boolean).length === 1 ? WIN[CM_P1.indexOf(true)] : NaN;
  const PL = ['p: false for every number', `p1: true only at ${below}`];
  return (
    <>
      <H color={GOLD}>Answer: you only claimed the conditional</H>
      <Lb at="cart" x={100} y={250} s={40} mono wt={600}><span style={{color: TEAL}}>p1 n</span> -&gt; p n</Lb>
      <Lb at="cart" d={8} x={420} y={258} s={30} c={C.dim} wt={500}>the whole claim, and all there is to carry</Lb>
      <Svg>
        <g opacity={S.lin('cart', 12)}>
          <path d={`M60,${gy(0.4)} L${gx(5) + 130},${gy(5.53)} L${gx(5) + 130},930 L60,930 Z`} fill="#222b48" />
          <line x1={60} y1={gy(0.4)} x2={gx(5) + 130} y2={gy(5.53)} stroke="#5d6a94" strokeWidth={6} />
          {[1, 2, 3, 4, 5].map(n => <text key={n} x={gx(n)} y={gy(n) + 50} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={32} fill={C.dim}>{n === 5 ? 'n = 5' : n}</text>)}
          <Cart n={5} label="p n" />
        </g>
        {[3, 2, 1].map((n, i) => {
          const t = S.ease('down', 30, i * 14);
          if (t <= 0) return null;
          const at = lerp(5, n, t), free = n === 3 ? cut : 0;
          return <Cart key={n} n={at} label={t > 0.9 ? `p ${n}` : 'p'} rope={free > 0.05 ? 0 : 1} big={free} bad={free > 0.3} post={t > 0.97} o={clamp01(t * 6)} />;
        })}
        {cut > 0.5 ? <text x={gx(3) - 26} y={gy(3) - 160} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={60} fill={W.invalid}>✗</text> : null}
      </Svg>
      <Lb at="more" d={20} x={gx(3) - 330} y={420} w={600} center s={30} c={W.invalid} wt={700}>assumes p everywhere below</Lb>
      <In at="false" x={1350} y={270} w={490} from="right">
        <div style={{boxSizing: 'border-box', width: 490, padding: '22px 26px', borderRadius: 18, background: C.panel, border: `3px solid ${W.invalid}`, color: C.text, fontFamily: FONT, fontSize: 27, lineHeight: 1.35}}>
          <div style={{fontWeight: 800, color: W.invalid, marginBottom: 10}}>Without p1: a counter-model</div>
          {PL.map(t => <div key={t} style={{fontFamily: MONO, fontSize: 25, color: C.text}}>{t}</div>)}
          <div style={{height: 2, background: C.line, margin: '14px 0'}} />
          <div style={{opacity: S.lin('bc', 10), color: C.text}}><b style={{color: W.proved}}>✓ base case</b>: p1 fails at every n ≤ 0</div>
          <div style={{opacity: S.lin('sc', 10), color: C.text, marginTop: 8}}><b style={{color: W.proved}}>✓ step case</b>: “p for every smaller n1” never holds</div>
          <div style={{opacity: S.lin('yet', 10), color: C.text, marginTop: 8}}><b style={{color: W.invalid}}>✗ yet</b> p1 {below} is true and p {below} is false</div>
        </div>
      </In>
      <Illus x={1350} y={660} at="false" d={30} t="checked" />
      <Illus x={100} y={950} at="cart" />
    </>
  );
};

// ================================================================ S0404 Induction over a structure: a stack of pancakes
const PK = {x: 1470, y: 850, rx: 190, h: 56};
export const S0404: React.FC = () => {
  const S = useS();
  const away = S.ease('nil', 20), back = S.ease('cons', 22), lift = S.ease('cons', 24, 26);
  const vis = clamp01(1 - away + back);
  const hl = S.on('cons') ? [5] : S.on('nil') ? [4] : [];
  return (
    <>
      <H color={GOLD}>Induction over a structure</H>
      <Ex x={100} y={244} at="goal" />
      <In at="goal" x={100} y={292} w={980}><Code size={32} w={980} code={"goal G: forall l: list 'a. length l >= 0"} /></In>
      <Cmd x={100} y={396} at="goal" d={40} text="induction_ty_lex" s={34} />
      <In at="cases" x={100} y={486} w={980}><Code size={30} w={980} hl={hl} hlColor={GOLD} show={S.lin('cases', 24)} code={"goal G :\n  forall l:list 'a.\n     match l with\n     | Nil -> length l >= 0\n     | Cons a l1 -> length l1 >= 0 -> length l >= 0\n     end"} /></In>
      <Lb at="nil" d={8} out="cons" x={100} y={820} s={32} c={GOLD} wt={700}>Nil: prove it outright</Lb>
      <Lb at="cons" d={8} x={100} y={820} s={32} c={GOLD} wt={700}>Cons a l1: the claim for l1 is assumed</Lb>
      <Svg>
        <g opacity={S.lin('goal', 14, 10)}>
          <ellipse cx={PK.x} cy={PK.y + 40} rx={290} ry={46} fill="#c9d3ea" stroke="#7d8bb3" strokeWidth={5} />
          <ellipse cx={PK.x} cy={PK.y + 34} rx={200} ry={28} fill="#a9b6d6" />
          {['d', 'c', 'b', 'a'].map((n, i) => {
            const top = n === 'a', y = PK.y - i * PK.h - (1 - vis) * (200 + i * 50) - (top ? lift * 120 : 0);
            const as = !top ? lift : 0;
            return (
              <g key={n} opacity={vis}>
                <path d={`M${PK.x - PK.rx},${y} v30 a${PK.rx},34 0 0 0 ${2 * PK.rx},0 v-30 Z`} fill="#a8682c" stroke={as > 0.3 ? GOLD : '#6b3f17'} strokeWidth={as > 0.3 ? 7 : 4} />
                <ellipse cx={PK.x} cy={y} rx={PK.rx} ry={34} fill="#e0a657" stroke={as > 0.3 ? GOLD : '#6b3f17'} strokeWidth={as > 0.3 ? 7 : 4} />
                <text x={PK.x} y={y + 52} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={30} fill="#fff3d6" opacity={top ? 1 - lift : 1}>{n}</text>
                {top && lift > 0 ? <g opacity={lift}><rect x={PK.x - 150} y={y + 66} width={330} height={14} rx={6} fill="#c5ccdb" /><line x1={PK.x + 176} y1={y + 72} x2={PK.x + 300} y2={y + 20} stroke="#5d6a94" strokeWidth={18} strokeLinecap="round" /></g> : null}
              </g>
            );
          })}
        </g>
      </Svg>
      <Lb at="goal" d={14} out="nil" x={PK.x - 200} y={540} w={400} center s={32} mono>[a; b; c; d]</Lb>
      <Lb at="nil" d={16} out="cons" x={PK.x - 200} y={740} w={400} center s={38} mono c={GOLD} wt={700}>Nil</Lb>
      <Lb at="cons" d={46} x={PK.x - 60} y={470} w={120} center s={38} mono c={C.text} wt={700}>a</Lb>
      <Lb at="cons" d={46} x={PK.x - 320} y={760} w={120} s={38} mono c={GOLD} wt={700}>l1</Lb>
      <Lb at="cons" d={46} x={PK.x - 350} y={810} s={28} c={GOLD}>assumed</Lb>
      <Illus x={PK.x - 80} y={PK.y + 108} at="goal" d={14} />
    </>
  );
};

// ================================================================ S0405 Choosing what to induct on: a dowsing rod
const VX = [520, 960, 1400];
export const S0405: React.FC = () => {
  const S = useS();
  const t = S.on('heur') ? (S.f - S.at('heur')) / 30 : 0;
  const free = 960 - 440 * Math.cos(t * 2.2) * 0.9;
  let x = S.on('heur') ? free : 960, dip = S.on('heur') ? 12 * Math.sin(t * 9) : 0;
  if (S.on('tag')) { const xs = 960 - 396 * Math.cos(((S.at('tag') - S.at('heur')) / 30) * 2.2), k = S.ease('tag', 16); x = lerp(xs, VX[0], k); dip = lerp(0, 70, S.sp('tag', 14, {damping: 9})); }
  if (S.on('sev')) {
    const go = S.ease('sev', 22, 90);
    x = lerp(VX[0], VX[1], go);
    dip = interpolate(S.f, [S.at('sev', 20), S.at('sev', 34), S.at('sev', 48), S.at('sev', 62), S.at('sev', 90), S.at('sev', 101), S.at('sev', 112), S.at('sev', 126)], [70, 20, 20, 70, 70, 10, 10, 70], CL);
  }
  const lit = [S.on('tag') ? S.ease('tag', 14) : 0, S.on('sev') ? S.ease('sev', 14) : 0, 0];
  const ty = 560 + dip;
  return (
    <>
      <H color={GOLD}>Choosing what to induct on</H>
      <Ex x={100} y={236} at="vars" />
      <In at="vars" x={100} y={284} w={1330}>
        <div style={{boxSizing: 'border-box', width: 1330, padding: '16px 28px', borderRadius: 16, background: W.code, border: `2px solid ${W.codeEdge}`, fontFamily: MONO, fontSize: 33, lineHeight: 1.45, whiteSpace: 'pre', color: C.text}}>
          <div style={{color: C.text}}>{pw('goal G: forall l1 ')}<span style={{color: lit[0] > 0.5 ? GOLD : W.ghost, opacity: 0.35 + 0.65 * lit[0], fontWeight: 700}}>[@induction]</span>{pw(" l2 l3: list 'a.")}</div>
          <div style={{color: C.text}}>{pw('        l1 ++ (l2 ++ l3) = (l1 ++ l2) ++ l3')}</div>
        </div>
      </In>
      <Svg>
        <g opacity={S.lin('vars', 12, 10)} transform={`translate(${x},${ty})`}>
          <path d="M0,120 L0,44 Q-8,4 -120,-84" fill="none" stroke="#7a5530" strokeWidth={20} strokeLinecap="round" />
          <path d="M0,120 L0,44 Q8,4 120,-84" fill="none" stroke="#9a7040" strokeWidth={20} strokeLinecap="round" />
          <circle cx={0} cy={122} r={10} fill={GOLD} />
        </g>
      </Svg>
      {['l1', 'l2', 'l3'].map((n, i) => (
        <In key={n} at="vars" d={6 + i * 4} x={VX[i] - 130} y={766} w={260} h={110} from="up">
          <div style={{width: 260, height: 110, boxSizing: 'border-box', borderRadius: 20, background: mix('#1d2642', '#6b5a24', lit[i]), border: `4px solid ${lit[i] > 0.5 ? GOLD : C.line}`, textAlign: 'center', fontFamily: MONO, fontSize: 58, fontWeight: 700, lineHeight: '100px', color: C.text}}>{n}</div>
        </In>
      ))}
      <Lb at="tag" d={6} x={VX[0] - 150} y={888} w={300} center s={30} mono c={GOLD} wt={700}>[@induction]</Lb>
      <Lb at="sev" d={6} x={VX[1] - 150} y={888} w={300} center s={30} mono c={GOLD} wt={700}>[@induction]</Lb>
      {[0, 1].map(i => (
        <In key={i} at="sev" d={14 + i * 74} x={VX[i] + 96} y={736} from="pop"><div style={{width: 58, height: 58, borderRadius: 29, background: GOLD, color: C.bg, fontFamily: FONT, fontWeight: 800, fontSize: 34, textAlign: 'center', lineHeight: '58px'}}>{i + 1}</div></In>
      ))}
      <Lb at="heur" d={6} out="tag" x={1470} y={300} w={360} s={30} c={C.dim}>left alone, Why3 picks by a heuristic</Lb>
      <Lb at="sev" d={30} x={1470} y={300} w={360} s={30} c={GOLD}>lexicographic: l1, then l2</Lb>
      <Cmd x={1180} y={478} at="arg" text="induction_arg_ty_lex" s={32} />
      <Lb at="arg" d={22} x={1560} y={560} w={290} s={28} c={C.dim}>the same, for a variable you name</Lb>
      <Illus x={100} y={960} at="vars" />
    </>
  );
};

// ================================================================ S0406 Lexicographic: a board visited row by row (checkerboard)
const BD = {x: 300, y: 330, c: 145};
export const S0406: React.FC = () => {
  const S = useS();
  const visit = S.on('smaller') ? Math.min(16, Math.floor((S.f - S.at('smaller')) / 6) + 1) : 0;
  const pick = S.ease('smaller', 16, 118);
  return (
    <>
      <H color={GOLD}>What lexicographic means</H>
      <div style={{position: 'absolute', left: 0, top: 0, color: C.text, opacity: S.lin('board', 12)}}>
        <Fx x={BD.x} y={BD.y} w={4 * BD.c} h={4 * BD.c} effects={[checkerboard({colors: ['#27325a', '#3b4a80'], cellSize: BD.c, gap: 0, maskToSourceAlpha: true})]}>
          <div style={{width: 4 * BD.c, height: 4 * BD.c, background: '#27325a'}} />
        </Fx>
      </div>
      <Svg>
        <g opacity={S.lin('board', 12)}><rect x={BD.x} y={BD.y} width={4 * BD.c} height={4 * BD.c} fill="none" stroke={C.slate} strokeWidth={5} rx={4} />
          {[0, 1, 2, 3].map(i => <g key={i} fontFamily={MONO} fontWeight={700} fontSize={32} fill={C.text}><text x={BD.x - 36} y={BD.y + (i + 0.5) * BD.c + 11} textAnchor="middle">{i}</text><text x={BD.x + (i + 0.5) * BD.c} y={BD.y - 18} textAnchor="middle">{i}</text></g>)}
        </g>
        {LEX.map(([r, c], i) => {
          if (i >= visit) return null;
          const chosen = r === CHOSEN[0] && c === CHOSEN[1], before = lexLess([r, c], CHOSEN);
          const o = chosen ? 0.85 : before ? 0.62 : lerp(0.62, 0.1, pick);
          const x = BD.x + c * BD.c, y = BD.y + r * BD.c;
          return (
            <g key={i}>
              <rect x={x + 5} y={y + 5} width={BD.c - 10} height={BD.c - 10} rx={10} fill={chosen && pick > 0.5 ? W.proved : GOLD} opacity={o} stroke={chosen && pick > 0.3 ? '#ffffff' : 'none'} strokeWidth={6} />
              <text x={x + BD.c / 2} y={y + BD.c / 2 + 16} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={46} fill={before || chosen || pick < 0.5 ? '#1b1a17' : C.dim}>{i + 1}</text>
            </g>
          );
        })}
        {/* the ghost arrow: rows one after another, up to the chosen square */}
        {pick > 0 ? <g opacity={pick * 0.9}>
          {[0, 1].map(r => <path key={r} d={`M${BD.x + 24},${BD.y + r * BD.c + BD.c - 24} H${BD.x + 4 * BD.c - 24}`} stroke="#ffffff" strokeWidth={5} strokeDasharray="12 9" />)}
          <path d={`M${BD.x + 24},${BD.y + 3 * BD.c - 24} H${BD.x + BD.c + 12}`} stroke="#ffffff" strokeWidth={5} />
          <polygon points="0,-13 24,0 0,13" fill="#ffffff" transform={`translate(${BD.x + BD.c + 10},${BD.y + 3 * BD.c - 24})`} />
        </g> : null}
      </Svg>
      <Lb at="board" d={6} x={100} y={BD.y + 2 * BD.c - 46} w={140} s={28} c={C.dim}>length of <span style={{fontFamily: MONO, color: C.text}}>l1</span></Lb>
      <Lb at="board" d={6} x={BD.x} y={BD.y - 92} w={4 * BD.c} center s={28} c={C.dim}>length of <span style={{fontFamily: MONO, color: C.text}}>l2</span></Lb>
      <Lb at="smaller" d={122} x={1020} y={340} w={800} s={36} wt={700}>smaller than <span style={{color: W.proved}}>({CHOSEN[0]}, {CHOSEN[1]})</span>: {BEFORE_CHOSEN} squares</Lb>
      <Lb at="smaller" d={128} x={1020} y={398} w={800} s={30} c={C.dim} wt={500}>every earlier row, and the earlier squares of its own row</Lb>
      {['ab', 'b'].map((wd, i) => (
        <In key={wd} at="smaller" d={165 + i * 12} x={1020 + i * 260} y={600} w={210} h={130} from="up">
          <div style={{width: 210, height: 130, boxSizing: 'border-box', borderRadius: 14, background: '#f4efe4', border: `4px solid ${GOLD}`, textAlign: 'center', lineHeight: '118px', fontFamily: MONO, fontSize: 62, fontWeight: 700, color: '#1b1a17'}}>{wd}</div>
        </In>
      ))}
      <Lb at="dict" d={20} x={1020} y={754} w={800} s={30} c={C.dim} wt={500}>the first letter decides; only a tie looks further</Lb>
      <Illus x={BD.x} y={940} at="board" />
    </>
  );
};

// ================================================================ S0407 Inductive predicates: a derivation, forward then back
const TR = {x: 1370, y: [330, 520, 710]};
export const S0407: React.FC = () => {
  const S = useS();
  const fwd = [0, 1, 2].map(i => S.ease('fwd', 14, i * 16));
  const back = [2, 1, 0].map((_, i) => S.ease('back', 16, i * 4));
  const isBack = S.on('back');
  const on = (i: number) => (isBack ? (i === 2 ? 1 : 1 - back[0]) : fwd[i]);
  const last = S.ease('back', 16, 18);
  const rules = ['ev0', 'evSS', 'evSS'];
  return (
    <>
      <H color={GOLD}>Inductive predicates</H>
      <In at="tree" x={100} y={290} w={960}><Code size={30} w={960} tag="illustration" title="even numbers" code={'inductive even int =\n  | ev0  : even 0\n  | evSS : forall n:int. even n -> even (n + 2)'} /></In>
      <Term at="tree" d={14} x={100} y={510} word="inductive predicate">a property defined by rules</Term>
      <Svg>
        <g opacity={S.lin('tree', 12, 6)}>
          {[0, 2, 4].map((v, i) => {
            const y = TR.y[i], col = mix(C.slate, GOLD, on(i)), isLast = i === 2 && last > 0;
            return (
              <g key={v}>
                <line x1={TR.x - 150} y1={y - 12} x2={TR.x + 150} y2={y - 12} stroke={i === 2 && isBack ? GOLD : col} strokeWidth={6} />
                <text x={TR.x + 172} y={y - 2} fontFamily={MONO} fontWeight={700} fontSize={32} fill={i === 2 && isBack ? GOLD : col}>{rules[i]}</text>
                {isLast ? <rect x={TR.x - 172} y={y - 48} width={460} height={56} rx={16} fill="none" stroke={GOLD} strokeWidth={5} strokeDasharray="14 9" opacity={last} /> : null}
                <text x={TR.x} y={y + 58} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={48} fill={mix(C.text, GOLD, on(i))}>even {v}</text>
                {i < 2 ? <line x1={TR.x} y1={y + 78} x2={TR.x} y2={TR.y[i + 1] - 24} stroke={mix('#33406b', GOLD, isBack ? 0 : fwd[i + 1])} strokeWidth={6} strokeDasharray="4 12" strokeLinecap="round" /> : null}
              </g>
            );
          })}
          {/* the flow: leaves to root, then root back to its last rule */}
          {S.on('fwd') && !isBack && fwd[2] < 1 ? <circle cx={TR.x - 150} cy={lerp(TR.y[0] - 12, TR.y[2] + 44, S.lin('fwd', 46))} r={15} fill={GOLD} /> : null}
          {isBack && last < 1 ? <circle cx={TR.x - 150} cy={lerp(TR.y[2] + 44, TR.y[2] - 12, last)} r={15} fill={GOLD} /> : null}
        </g>
      </Svg>
      <Cmd x={100} y={610} at="fwd" d={-20} text="induction_pr" s={34} />
      <Lb at="fwd" x={480} y={620} w={520} s={28} c={C.dim} wt={500}>over how the fact was derived</Lb>
      <Cmd x={100} y={710} at="back" d={-20} text="inversion_pr" s={34} />
      <Lb at="back" x={480} y={720} w={520} s={28} c={C.dim} wt={500}>from a fact back to its rules</Lb>
      <Lb at="back" d={24} x={TR.x - 210} y={820} w={500} center s={32} c={GOLD} wt={700}>which rule made this?</Lb>
      <Cmd x={100} y={820} at="arg" text="induction_arg_pr" s={30} />
      <Cmd x={530} y={820} at="arg" d={14} text="inversion_arg_pr" s={30} />
      <Lb at="arg" d={26} x={100} y={886} s={28} c={C.dim} wt={500}>the same, for a hypothesis you name</Lb>
      <Note at="fwd" d={20}>names from Why3's reference; meanings as their names say</Note>
    </>
  );
};
