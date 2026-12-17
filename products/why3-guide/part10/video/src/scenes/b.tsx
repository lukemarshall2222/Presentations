// Chapters 2 and 3: opening definitions; letting Why3 calculate.
import React from 'react';
import {glow} from '@remotion/effects/glow';
import {scanlines} from '@remotion/effects/scanlines';
import {C, FONT, MONO, In, H, Svg, Ring, rgba, useS, interpolate, CL} from '../kit';
import {Fx, Illus, Code, W, GoalChip, TaskCard, FAM, CMD, Lb, Note, Term, Cmd, ChipAt, Ex, Slot, rowTop, pw, cw, lerp, clamp01, mix} from './_shared';
import {DEFS, MAX_STEPS, SQR3, TRIVIAL, rule1, rule2} from '../model';

const TEAL = FAM.def.c, VIO = FAM.comp.c, ICE = '#bfe6f7';

// ================================================================ S0201 unfold: an ice-cube tray moulded from the definition
const UF = {x: 100, y: 310, s: 26, w: 880};
const CELLS = [{v: '21', x: 1060}, {v: 'x', x: 1318}, {v: '(x - 1)', x: 1576}];
const CELL = {y: 540, w: 244, h: 110};
export const S0201: React.FC = () => {
  const S = useS();
  const cue = ['pour', 'inh', 'inh'], dl = [0, 0, 12];
  const fill = CELLS.map((_, i) => S.ease(cue[i], 14, 4 + dl[i]));
  const set = CELLS.map((_, i) => S.lin(cue[i], 12, 20 + dl[i]));
  const fly = CELLS.map((_, i) => S.ease(cue[i], 26, 34 + dl[i]));
  const HP = 'axiom h : forall x:int. ';
  const CW = cw(UF.s), PAD = 22;
  const body = CELLS.map(c => `${c.v} <= 22`);
  const land = [
    [UF.x + 2 + PAD + 'goal G : '.length * CW, UF.y + rowTop(2, 2, UF.s)],
    [UF.x + 2 + PAD + HP.length * CW, UF.y + rowTop(1, 2, UF.s)],
    [UF.x + 2 + PAD + (HP.length + lerp(3, body[1].length, fly[1]) + 4) * CW, UF.y + rowTop(1, 2, UF.s)],
  ];
  return (
    <>
      <H color={TEAL}>unfold: open a definition</H>
      <Ex x={UF.x} y={256} at="card" />
      <In at="card" x={UF.x} y={UF.y} w={UF.w} from="up">
        <TaskCard s={UF.s} w={UF.w} fam="def" hyps={['predicate p (x:int) = x <= 22',
          {t: <>{pw(HP)}<Slot a="p x" b={body[1]} t={fly[1]} s={UF.s} />{pw(' -> ')}<Slot a="p (x - 1)" b={body[2]} t={fly[2]} s={UF.s} /></>}]}
          goal={[{t: <>{pw('goal G : ')}<Slot a="p 21" b={body[0]} t={fly[0]} s={UF.s} /></>}]} />
      </In>
      <ChipAt at="card" d={8} x={UF.x} y={500} name="G" status="proved" from="unknown" flip={S.at('pour', 62)} size={30} />
      {/* the definition and the tray moulded from its body */}
      <Lb at="card" d={10} x={1060} y={300} s={26} c={C.dim}>the body of p, as a mould</Lb>
      <Lb at="card" d={10} x={1060} y={344} s={32} mono>p (<span style={{color: TEAL}}>x</span>) = <span style={{color: TEAL}}>x</span> &lt;= 22</Lb>
      <In at="card" d={14} x={1036} y={CELL.y - 28} w={810} h={CELL.h + 56} from="fade">
        <div style={{width: '100%', height: '100%', borderRadius: 26, background: '#274a66', border: '4px solid #6fa9c9', boxSizing: 'border-box'}} />
      </In>
      {CELLS.map((c, i) => {
        const HW = 7 * CW;
        return (
          <div key={c.v} style={{position: 'absolute', left: c.x, top: CELL.y, width: CELL.w, height: CELL.h, opacity: S.lin('card', 12, 16), color: C.text}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: mix('#16304a', '#8fc7e2', set[i] * (1 - fly[i])), border: '3px solid #6fa9c9', boxShadow: 'inset 0 6px 14px rgba(0,0,0,0.45)'}} />
            <div style={{position: 'absolute', left: 14, top: CELL.h / 2 - 24, width: HW, height: 48, borderRadius: 8, border: `3px dashed ${TEAL}`, boxSizing: 'border-box', background: rgba('#0a0f1f', 0.35)}} />
            <div style={{position: 'absolute', left: 14 + HW + 6, top: CELL.h / 2 - 18, fontFamily: MONO, fontSize: UF.s, fontWeight: 700, lineHeight: '36px', color: C.text, whiteSpace: 'pre'}}>{'<= 22'}</div>
            <div style={{position: 'absolute', left: 14, width: HW, top: lerp(-60, CELL.h / 2 - 18, fill[i]), textAlign: 'center', fontFamily: MONO, fontSize: UF.s, fontWeight: 800, lineHeight: '36px', color: fill[i] > 0 ? (set[i] > 0.5 && fly[i] < 0.02 ? '#0a2436' : TEAL) : 'transparent', opacity: fly[i] > 0 ? 0 : 1, whiteSpace: 'pre'}}>{c.v}</div>
          </div>
        );
      })}
      {/* the set cubes, popping out and dropping into the card */}
      {CELLS.map((c, i) => {
        const t = fly[i];
        if (t <= 0 || t >= 0.98) return null;
        const w = body[i].length * CW + 16;
        return <div key={i} style={{position: 'absolute', left: lerp(c.x + 14, land[i][0] - 8, t), top: lerp(CELL.y + 36, land[i][1], t) - Math.sin(Math.PI * t) * 110, width: w, height: UF.s * 1.42, borderRadius: 10, background: ICE, border: '2px solid #fff', boxSizing: 'border-box',
          textAlign: 'center', fontFamily: MONO, fontSize: UF.s, fontWeight: 700, lineHeight: `${UF.s * 1.42 - 4}px`, color: '#0a2436', whiteSpace: 'pre'}}>{body[i]}</div>;
      })}
      <Cmd x={100} y={600} at="pour" text="unfold p" s={34} />
      <Cmd x={380} y={600} at="inh" text="unfold p in h" s={34} />
      <Term at="card" d={20} x={100} y={760} word="unfold" c={TEAL}>replace a name by its definition</Term>
      <Lb at="inh" d={14} x={100} y={850} s={28} c={C.dim} wt={500}>in the goal, or in a hypothesis with <span style={{fontFamily: MONO, color: CMD, fontWeight: 700}}>in h</span></Lb>
      <Illus x={1660} y={CELL.y + 160} at="card" d={16} />
    </>
  );
};

// ================================================================ S0202 Inlining, three widths: a trowel, then a tiller
const BED = {x0: 100, x1: 1820, y0: 640, y1: 930};
const BULBS = [
  {n: 'pos', body: 'x >= 0', x: 330, y: 690},
  {n: 'dbl', body: 'x + x', x: 640, y: 780},
  {n: 'sq', body: 'x * x', x: 930, y: 870},
];
const STONE = {x: 1230, y: 770};
const ROW = {x: 1460, w: 340};
export const S0202: React.FC = () => {
  const S = useS();
  const dig = S.ease('goal', 22, 8);
  const tx = S.on('all') ? interpolate(S.f, [S.at('all'), S.at('all', 60)], [20, 1400], CL) : -999;
  const open = BULBS.map((b, i) => (i === 0 ? S.ease('goal', 20, 20) : clamp01((tx - b.x) / 150)));
  const rowO = S.ease('triv', 18);
  const g1 = S.on('goal', 36), g2 = S.on('all', 62);
  const bump = Math.max(0, 1 - Math.abs(tx - STONE.x) / 110) * 34;
  const tilled = clamp01((tx - BED.x0) / (1400 - BED.x0)) * (1400 - BED.x0);
  return (
    <>
      <H color={TEAL}>Inlining, three widths</H>
      <In at="bed" x={100} y={236} w={960}>
        <Code size={24} w={960} title="definitions" tag="illustration" code={'predicate pos (x: int) = x >= 0\nfunction dbl (x: int) : int = x + x\nfunction sq (x: int) : int = x * x\nfunction len (l: list int) : int = … len r …  (* recursive *)'} />
      </In>
      <In at="bed" d={6} x={1100} y={250} w={720}>
        <TaskCard s={25} w={720} fam="def" hyps={[]} goal={[
          {t: g2 ? 'goal G : (a * a) + (a * a) >= 0' : g1 ? 'goal G : dbl (sq a) >= 0' : 'goal G : pos (dbl (sq a))', hl: (g1 && !S.on('goal', 80)) || (g2 && !S.on('all', 110)) ? TEAL : undefined},
          '         /\\ len l >= 0']} />
      </In>
      <Cmd x={1100} y={380} at="goal" out="all" text="inline_goal" s={30} />
      <Cmd x={1100} y={380} at="all" d={4} out="triv" text="inline_all" s={30} />
      <Cmd x={1100} y={380} at="triv" d={4} text="inline_trivial" s={30} />
      <Svg>
        <g opacity={S.lin('bed', 14)}>
          <rect x={BED.x0} y={BED.y0} width={BED.x1 - BED.x0} height={BED.y1 - BED.y0} rx={16} fill="#4a321f" />
          <rect x={BED.x0} y={BED.y0} width={BED.x1 - BED.x0} height={90} rx={16} fill="#5d4128" />
          <rect x={BED.x0} y={BED.y0 + 180} width={BED.x1 - BED.x0} height={110} rx={16} fill="#3a2616" />
          {tilled > 0 ? <rect x={BED.x0} y={BED.y0} width={tilled} height={BED.y1 - BED.y0} rx={16} fill={rgba('#8a6239', 0.45)} /> : null}
          {dig > 0 ? <path d={`M${BULBS[0].x - 120},${BED.y0} q120,${110 * dig} 240,0 Z`} fill="#8a6239" /> : null}
          <line x1={BED.x0} y1={BED.y0} x2={BED.x1} y2={BED.y0} stroke="#6f9a4b" strokeWidth={8} />
          {/* nesting: pos contains dbl contains sq */}
          {[0, 1].map(i => <path key={i} d={`M${BULBS[i].x + 66},${BULBS[i].y + 12} Q${(BULBS[i].x + BULBS[i + 1].x) / 2},${BULBS[i].y + 20} ${BULBS[i + 1].x - 66},${BULBS[i + 1].y}`} fill="none" stroke="#c9a46a" strokeWidth={4} strokeDasharray="4 9" />)}
          {BULBS.map((b, i) => {
            const o = open[i], top = 560;
            return (
              <g key={b.n}>
                {o > 0 ? <path d={`M${b.x},${b.y - 36} L${b.x},${lerp(b.y - 36, top + 20, o)}`} stroke="#6fb35a" strokeWidth={8} /> : null}
                <path d={`M${b.x - 58},${b.y + 8} Q${b.x - 52},${b.y - 34} ${b.x},${b.y - 44} Q${b.x + 52},${b.y - 34} ${b.x + 58},${b.y + 8} Q${b.x + 30},${b.y + 42} ${b.x},${b.y + 42} Q${b.x - 30},${b.y + 42} ${b.x - 58},${b.y + 8} Z`} fill={o > 0.5 ? '#a87f4c' : '#d9b377'} stroke="#7a5530" strokeWidth={4} />
                <text x={b.x} y={b.y + 14} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill="#2a1a0c">{b.n}</text>
                {o > 0.6 ? <g opacity={clamp01((o - 0.6) * 3)}>
                  {[0, 60, 120, 180, 240, 300].map(a => <ellipse key={a} cx={b.x} cy={top - 26} rx={13} ry={34} fill={TEAL} transform={`rotate(${a} ${b.x} ${top})`} opacity={0.85} />)}
                  <rect x={b.x - 70} y={top - 22} width={140} height={44} rx={12} fill={C.bg} stroke={TEAL} strokeWidth={3} />
                  <text x={b.x} y={top + 10} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={27} fill={C.text}>{b.body}</text>
                </g> : null}
              </g>
            );
          })}
          {/* the recursive definition is a stone */}
          <path d={`M${STONE.x - 90},${STONE.y + 46} Q${STONE.x - 100},${STONE.y - 30} ${STONE.x - 30},${STONE.y - 52} Q${STONE.x + 70},${STONE.y - 60} ${STONE.x + 92},${STONE.y + 4} Q${STONE.x + 96},${STONE.y + 50} ${STONE.x},${STONE.y + 54} Z`} fill="#8b93a6" stroke="#5a6277" strokeWidth={5} />
          <text x={STONE.x - 14} y={STONE.y + 14} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill="#141a2c">len</text>
          <path d={`M${STONE.x + 38},${STONE.y - 10} a16,16 0 1 1 -2,22`} fill="none" stroke="#141a2c" strokeWidth={5} /><polygon points={`${STONE.x + 26},${STONE.y + 2} ${STONE.x + 44},${STONE.y + 4} ${STONE.x + 32},${STONE.y + 20}`} fill="#141a2c" />
        </g>
        {/* the trowel */}
        {S.on('goal') && !S.on('all') ? (
          <g transform={`translate(${BULBS[0].x - 150 + dig * 60},${BED.y0 - 20 + Math.sin(Math.PI * dig) * 46}) rotate(${35 - dig * 50})`} opacity={S.lin('goal', 8)}>
            <polygon points="-24,-10 24,-10 0,64" fill="#c5ccdb" stroke="#5a6277" strokeWidth={4} /><rect x={-5} y={-44} width={10} height={36} fill="#9aa3b8" /><rect x={-13} y={-112} width={26} height={70} rx={12} fill="#a8552d" stroke="#5b2a12" strokeWidth={4} />
          </g>
        ) : null}
        {/* the tiller */}
        {tx > 0 && tx < 1399 ? (
          <g transform={`translate(${tx},${BED.y0 - 34 - bump})`}>
            <rect x={-60} y={-60} width={104} height={50} rx={10} fill="#c8453a" stroke="#6b1d16" strokeWidth={4} />
            <line x1={-56} y1={-50} x2={-150} y2={-100} stroke="#9aa3b8" strokeWidth={10} strokeLinecap="round" />
            <g transform={`rotate(${tx * 1.4} 0 16)`}>{[0, 45, 90, 135].map(a => <line key={a} x1={-40} y1={16} x2={40} y2={16} stroke="#c5ccdb" strokeWidth={9} strokeLinecap="round" transform={`rotate(${a} 0 16)`} />)}</g>
          </g>
        ) : null}
        {/* the narrow row marked off with string */}
        {rowO > 0 ? <g opacity={rowO}>
          <rect x={ROW.x} y={BED.y0 + 30} width={ROW.w * rowO} height={200} fill={rgba(TEAL, 0.12)} stroke="#f1e6c8" strokeWidth={4} strokeDasharray="14 8" />
          {[ROW.x, ROW.x + ROW.w * rowO].map(x => <rect key={x} x={x - 7} y={BED.y0 - 40} width={14} height={110} rx={4} fill="#c9a46a" stroke="#5a4024" strokeWidth={3} />)}
        </g> : null}
      </Svg>
      <Lb at="triv" d={14} x={ROW.x} y={BED.y0 + 50} w={ROW.w} center s={27}>argument-passing only</Lb>
      <Lb at="attr" x={ROW.x} y={BED.y0 + 116} w={ROW.w} center s={27} mono c={W.ghost} wt={700}>[@inline:trivial]</Lb>
      <Lb at="attr" d={10} x={ROW.x} y={BED.y0 + 162} w={ROW.w} center s={27} c={C.gold}>force it</Lb>
      <Lb at="all" d={60} x={STONE.x - 130} y={850} w={260} center s={25} c={C.text} it>recursive: stays</Lb>
      <Note at="triv" d={20}>many drivers run inline_trivial before the task reaches a prover</Note>
    </>
  );
};

// ================================================================ S0203 Pause: which ones are trivial?
const Rules: React.FC<{y?: number}> = ({y = 250}) => (
  <div style={{position: 'absolute', left: 100, top: y, display: 'flex', gap: 30, color: C.text}}>
    {['rule 1 · each argument: a ground term (no variables) or a parameter', 'rule 2 · each parameter: at most once'].map(t => (
      <div key={t} style={{fontFamily: FONT, fontSize: 29, fontWeight: 700, color: TEAL, border: `2px solid ${rgba(TEAL, 0.5)}`, background: rgba(TEAL, 0.1), borderRadius: 12, padding: '10px 20px', whiteSpace: 'nowrap'}}>{t}</div>
    ))}
  </div>
);
export const S0203: React.FC = () => (
  <>
    <H color={TEAL}>Your turn: which would inline_trivial expand?</H>
    <In at={0} x={0} y={0} from="fade"><Rules /></In>
    <In at={0} d={6} x={100} y={370} w={1220}>
      <Code size={38} w={1220} tag="illustration" title="four definitions" code={DEFS.map(d => d.line).join('\n')} style={{paddingBottom: 26}} />
    </In>
    <Lb at={0} d={10} x={100} y={760} s={44} wt={700}>Which of these four qualify?</Lb>
    <Ring x={1600} y={500} />
  </>
);

// ================================================================ S0204 Answer: a ticket punch
const TK = {x: 100, y: 246, dy: 150, w: 1400, h: 122, p1: 1120, p2: 1290};
const OFFEND: Record<string, [string, string, string]> = {
  twice: ['function twice (x: int) : int = g x ', 'x', ''],
  next: ['function next (x: int) : int = g ', '(x + 1)', ' 0'],
};
export const S0204: React.FC = () => {
  const S = useS();
  const go = S.ease('slot', 34, 22);
  return (
    <>
      <H color={TEAL}>Answer: two pass, two don't</H>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1660, height: 1080, overflow: 'hidden', color: C.text}}>
        {DEFS.map((d, i) => {
          const r = [rule1(d), rule2(d)], pass = TRIVIAL[i];
          const y = TK.y + i * TK.dy;
          const off = OFFEND[d.name];
          const bad = off && S.on(d.name, r[0] ? 22 : 6);
          const dx = pass ? go * 1640 : 0;
          return (
            <div key={d.name} style={{position: 'absolute', left: TK.x, top: y, width: TK.w, height: TK.h, transform: `translateX(${dx}px)`, opacity: S.lin(0, 10, i * 3), color: '#1b1a17'}}>
              <div style={{position: 'absolute', inset: 0, background: '#efe6cf', borderRadius: 12, borderLeft: '8px dashed #b5a67f', boxSizing: 'border-box'}} />
              <div style={{position: 'absolute', left: 34, top: 36, fontFamily: MONO, fontSize: 34, fontWeight: 600, whiteSpace: 'pre', color: '#1b1a17'}}>
                {off ? <>{off[0]}<span style={{color: bad ? '#b3261e' : '#1b1a17', borderBottom: `5px solid ${bad ? '#b3261e' : 'transparent'}`}}>{off[1]}</span>{off[2]}</> : d.line}
              </div>
              {[TK.p1, TK.p2].map((px, k) => {
                const del = 4 + k * 18, done = S.on(d.name, del + 5), ok = r[k];
                const drop = S.on(d.name, del - 4) ? interpolate(S.f, [S.at(d.name, del - 4), S.at(d.name, del + 4), S.at(d.name, del + 14)], [-70, 0, -90], CL) : -999;
                return (
                  <React.Fragment key={k}>
                    <div style={{position: 'absolute', left: px - 60, top: 8, width: 120, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: '#5b5140'}}>rule {k + 1}</div>
                    {!done ? <div style={{position: 'absolute', left: px - 26, top: 50, width: 52, height: 52, borderRadius: 26, border: '3px dashed #9a8f78', boxSizing: 'border-box'}} />
                      : ok ? <div style={{position: 'absolute', left: px - 28, top: 48, width: 56, height: 56, borderRadius: 28, background: C.bg, border: `4px solid ${W.proved}`, boxSizing: 'border-box', color: W.proved, fontFamily: FONT, fontSize: 34, fontWeight: 800, textAlign: 'center', lineHeight: '48px'}}>✓</div>
                        : <svg width={90} height={72} style={{position: 'absolute', left: px - 45, top: 50}}><polygon points="0,72 45,4 90,72" fill="#c8352b" stroke="#7a1a13" strokeWidth={4} /><text x={45} y={62} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill="#fff">✗</text></svg>}
                    {drop > -88 && drop < 1 ? <svg width={80} height={110} style={{position: 'absolute', left: px - 40, top: 46 + drop - 70, opacity: S.on(d.name, del + 5) ? 1 + drop / 60 : 1}}><rect x={14} y={0} width={52} height={60} rx={10} fill="#9aa3b8" stroke="#3b4254" strokeWidth={4} /><rect x={26} y={58} width={28} height={46} fill="#c5ccdb" stroke="#3b4254" strokeWidth={4} /></svg> : null}
                  </React.Fragment>
                );
              })}
            </div>
          );
        })}
      </div>
      {/* the slot */}
      <div style={{position: 'absolute', left: 1640, top: 236, width: 44, height: 600, borderRadius: 14, background: '#05070f', border: `4px solid ${TEAL}`, boxSizing: 'border-box', opacity: S.lin('slot', 12)}} />
      <Lb at="slot" d={6} x={1700} y={480} w={170} s={28} c={TEAL}>inlined: gone from the task</Lb>
      <Illus x={100} y={930} at={0} />
      <Term at="at3" d={20} x={330} y={926} word="ground term" c={TEAL}>a term with no variables</Term>
    </>
  );
};

// ================================================================ S0301 compute: a hand-cranked desk calculator
const BRASS = '#b88a3c', BRASSD = '#6d4f1c';
const CHIPS = [['if true then a else b', 'a'], ['{x = 1; y = 2}.x', '1'], ['(fun v -> v + 1) 2', '2 + 1', '3']];
export const S0301: React.FC = () => {
  const S = useS();
  const set = S.ease('eval', 16), turn = S.ease('eval', 34, 14);
  const l42 = S.on('eval', 54), tru = S.on('eval', 88);
  const fold = S.ease('none', 20);
  const wheel = (d: number, x: number) => {
    const v = turn * (10 + d);
    return (
      <g key={x}>
        <clipPath id={`wh${x}`}><rect x={x} y={360} width={84} height={96} rx={8} /></clipPath>
        <rect x={x} y={360} width={84} height={96} rx={8} fill="#f4efe4" stroke={BRASSD} strokeWidth={5} />
        <g clipPath={`url(#wh${x})`}>{Array.from({length: 22}, (_, k) => <text key={k} x={x + 42} y={432 + (k - v) * 96} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={66} fill="#1b1a17">{k % 10}</text>)}</g>
      </g>
    );
  };
  return (
    <>
      <H color={VIO}>compute: let Why3 calculate</H>
      <Cmd x={100} y={250} at="card" text="compute" s={36} />
      <div style={{position: 'absolute', left: 100, top: 360, width: 560, opacity: S.lin('card', 10) * (1 - clamp01((fold - 0.5) * 3)), transform: `scale(${1 - 0.6 * fold}, ${1 - 0.8 * fold})`, transformOrigin: '20% 50%', color: C.text}}>
        <TaskCard s={44} w={560} fam="comp" hyps={[]} goal={[tru ? 'goal G : true' : l42 ? 'goal G : 42 = 42' : 'goal G : 6*7 = 42']} />
      </div>
      {fold > 0.5 ? <div style={{position: 'absolute', left: 100, top: 366, opacity: clamp01((fold - 0.5) * 3), color: C.text}}><GoalChip name="G" status="proved" size={44} /></div> : null}
      <Lb at="none" d={16} x={100} y={470} s={32} c={W.proved} wt={700}>nothing left to prove</Lb>
      <Svg>
        <g opacity={S.lin('card', 14, 6)}>
          <rect x={740} y={320} width={480} height={440} rx={30} fill={BRASS} stroke={BRASSD} strokeWidth={8} />
          <rect x={764} y={344} width={432} height={392} rx={20} fill="#8f6a2a" />
          {wheel(4, 886)}{wheel(2, 990)}
          <text x={980} y={496} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill="#f4e7c4">result</text>
          {[6, 7].map((d, k) => {
            const x = 860 + k * 240, v = Math.round(set * d);
            return (
              <g key={d}>
                <rect x={x - 12} y={530} width={24} height={180} rx={12} fill="#3d2b0d" />
                {Array.from({length: 10}, (_, j) => <line key={j} x1={x + 16} y1={700 - j * 18} x2={x + 30} y2={700 - j * 18} stroke="#f4e7c4" strokeWidth={3} />)}
                <circle cx={x} cy={700 - set * d * 18} r={18} fill="#f4efe4" stroke="#3d2b0d" strokeWidth={4} />
                <text x={x - 48} y={636} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={48} fill="#fff6dc">{v}</text>
              </g>
            );
          })}
          <text x={980} y={636} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={44} fill="#fff6dc">*</text>
          <g transform={`rotate(${turn * 720} 1236 560)`}><rect x={1226} y={450} width={20} height={120} rx={8} fill="#9aa3b8" stroke="#3b4254" strokeWidth={4} /><circle cx={1236} cy={446} r={26} fill="#5b2a12" stroke="#2f1508" strokeWidth={5} /></g>
          <circle cx={1236} cy={560} r={20} fill="#c5ccdb" stroke="#3b4254" strokeWidth={5} />
        </g>
      </Svg>
      <Lb at="eval" d={6} x={740} y={784} w={520} center s={27} c={C.dim}>on explicit constants: arithmetic, equality, Boolean logic</Lb>
      {CHIPS.map((c, i) => (
        <In key={i} at="side" d={i * 26} x={1330} y={330 + i * 160} w={510} from="right">
          <div style={{background: W.code, border: `2px solid ${W.codeEdge}`, borderLeft: `6px solid ${VIO}`, borderRadius: 14, padding: '14px 20px', fontFamily: MONO, fontSize: 28, color: C.text, whiteSpace: 'pre', lineHeight: 1.5}}>
            <div style={{color: C.text}}>{pw(c[0])}</div>
            <div style={{color: C.text}}>{c.slice(1).map((r, k) => <span key={k}><span style={{color: VIO, fontWeight: 800}}>{k ? '  → ' : '→ '}</span>{pw(r)}</span>)}</div>
          </div>
        </In>
      ))}
      <Illus x={740} y={268} at="card" d={10} />
      <Illus x={1330} y={268} at="side" />
      <Note at="side" d={60}>if and match simplified · record fields extracted · functions applied</Note>
    </>
  );
};

// ================================================================ S0302 Which definitions it opens: a toll booth
const CARS = [{n: 'sqr', b: 'x * x', c: '#c98bff'}, {n: 'f', b: 'body of f', c: '#5b9dff'}, {n: 'g', b: 'body of g', c: '#3fd6c6'}, {n: 'len', b: 'body of len', c: '#ff9d4d'}];
const RD = {y: 770, booth: 930};
const qx = (i: number) => 720 - i * 190, outx = (i: number) => 1730 - i * 205;
const Car: React.FC<{i: number; x: number; o?: number; opened?: number; sticker?: number}> = ({i, x, o = 1, opened = 0, sticker = 0}) => {
  const c = CARS[i];
  return (
    <g transform={`translate(${x},${RD.y})`} opacity={o}>
      <path d="M-80,-26 Q-78,-58 -46,-60 L-30,-92 L34,-92 L54,-60 Q80,-58 82,-26 Z" fill={c.c} stroke="#0a0f1f" strokeWidth={4} />
      <polygon points="-18,-84 26,-84 40,-60 -30,-60" fill="#dfe9ff" opacity={0.85} />
      {[-46, 46].map(w => <g key={w}><circle cx={w} cy={-22} r={19} fill="#12172a" stroke="#8f9bb8" strokeWidth={5} /></g>)}
      <text x={0} y={-34} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={27} fill="#0a0f1f">{c.n}</text>
      {c.n === 'len' ? <g transform="translate(44,-118)"><path d="M-12,0 a14,14 0 1 1 4,12" fill="none" stroke={C.text} strokeWidth={5} /><polygon points="-22,4 -4,0 -10,18" fill={C.text} /></g> : null}
      {sticker > 0 ? <g transform={`translate(4,${-72 - (1 - sticker) * 70}) scale(${1 + (1 - sticker) * 0.8})`}><circle r={15} fill={C.gold} stroke="#5a4300" strokeWidth={3} /><text y={9} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill="#2a1f00">✓</text></g> : null}
      {opened > 0 ? <g opacity={opened}><rect x={-92} y={-172} width={184} height={50} rx={10} fill={W.code} stroke={c.c} strokeWidth={3} /><text x={0} y={-139} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={600} fill={C.text}>{c.b}</text></g> : null}
    </g>
  );
};
export const S0302: React.FC = () => {
  const S = useS();
  const nod = S.on('nodef');
  const drive = CARS.map((_, i) => S.ease('all', 44, 6 + i * 14));
  const sq = S.ease('meta', 46, 74), lift2 = S.ease('meta', 14, 60) - S.ease('meta', 14, 112);
  const barrier = !nod ? 1 : Math.max(1 - S.ease('nodef', 14), lift2);
  const sticker = S.ease('meta', 16, 44);
  return (
    <>
      <H color={VIO}>Which definitions compute opens</H>
      <Svg>
        <rect x={0} y={RD.y} width={1920} height={70} fill="#232b45" />
        <line x1={0} y1={RD.y + 35} x2={1920} y2={RD.y + 35} stroke="#f1e6c8" strokeWidth={5} strokeDasharray="40 34" opacity={0.6} />
        <g opacity={S.lin('booth', 12)}>
          {!nod ? CARS.map((_, i) => <Car key={i} i={i} x={lerp(qx(i), outx(i), drive[i])} opened={clamp01((drive[i] - 0.8) * 5)} />)
            : CARS.map((_, i) => <Car key={i} i={i} x={i === 0 ? lerp(qx(0), outx(1), sq) : qx(i)} o={S.lin('nodef', 12, 4)} opened={i === 0 ? clamp01((sq - 0.8) * 5) : 0} sticker={i === 0 ? sticker : 0} />)}
          {nod && !S.on('nodef', 10) ? CARS.map((_, i) => <Car key={'o' + i} i={i} x={outx(i)} o={1 - S.lin('nodef', 10)} opened={1} />) : null}
          {/* the booth, behind the lane */}
          <rect x={RD.booth - 70} y={RD.y - 270} width={140} height={270} rx={10} fill="#2b3560" stroke={VIO} strokeWidth={5} />
          <rect x={RD.booth - 48} y={RD.y - 210} width={96} height={80} rx={8} fill="#ffe9ad" opacity={0.9} />
          <rect x={RD.booth - 150} y={RD.y - 330} width={300} height={66} rx={12} fill={VIO} />
          <text x={RD.booth} y={RD.y - 286} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={32} fill="#140b2c">{nod ? 'compute nodef' : 'compute'}</text>
          <circle cx={RD.booth + 70} cy={RD.y - 64} r={17} fill="#c5ccdb" stroke="#3b4254" strokeWidth={4} />
          <g transform={`rotate(${-78 * barrier} ${RD.booth + 70} ${RD.y - 64})`}>
            {[0, 1, 2, 3, 4].map(k => <rect key={k} x={RD.booth + 70 + k * 36} y={RD.y - 73} width={36} height={18} fill={k % 2 ? '#ffffff' : '#d8382c'} />)}
          </g>
        </g>
      </Svg>
      <In at="meta" x={100} y={236} w={760}><Code size={29} w={760} tag="example from Why3's reference" show={S.lin('meta', 26)} code={'function sqr (x:int) : int = x * x\nmeta "rewrite_def" function sqr'} /></In>
      {S.on('meta', 96) ? (
        <div style={{position: 'absolute', left: 1140, top: 236, color: C.text, opacity: S.lin('meta', 10, 96)}}>
          <TaskCard s={30} w={660} fam="comp" hyps={[]} goal={[{t: <>{pw('goal G : ')}{S.on('meta', 150) ? pw('true') : S.on('meta', 122) ? pw(`3 * 3 = ${SQR3}`) : pw(`sqr 3 = ${SQR3}`)}</>}]} />
          <div style={{marginTop: 12, fontFamily: MONO, fontSize: 27, color: C.dim, whiteSpace: 'pre'}}>{'sqr 3 = 9'}<span style={{opacity: S.on('meta', 122) ? 1 : 0}}>{'  →  3 * 3 = 9'}</span><span style={{opacity: S.on('meta', 150) ? 1 : 0, color: W.proved}}>{'  →  true'}</span></div>
        </div>
      ) : null}
      <Lb at="all" d={30} out="nodef" x={1140} y={400} s={30} c={VIO}>every definition, recursive ones too</Lb>
      <Lb at="nodef" d={10} out="meta" x={1140} y={400} s={30} c={W.unknown}>no definition gets through</Lb>
      <Illus x={100} y={960} at="booth" />
      <Term at="meta" d={20} x={330} y={956} word="meta" c={VIO}>a declaration that sets an option on a symbol or a fact</Term>
    </>
  );
};

// ================================================================ S0303 Rewrite rules: an axiom that lights up (glow)
export const S0303: React.FC = () => {
  const S = useS();
  const g = S.ease('rule', 22);
  const s = 40, w = cw(s);
  const A = 'axiom a: forall ... t1 = t2', eq = A.indexOf('=');
  const lg = S.on('local', 20) ? interpolate(S.f, [S.at('local', 20), S.at('local', 32), S.at('local', 70)], [0, 1, 0.25], CL) : 0;
  return (
    <>
      <H color={VIO}>Rewrite rules of your own</H>
      <Ex x={100} y={240} at="lines" />
      <In at="lines" x={100} y={288} w={860} h={118} from="up">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, background: W.code, border: `2px solid ${g > 0.3 ? VIO : W.codeEdge}`}} />
      </In>
      <Fx x={100} y={288} w={860} h={118} effects={g > 0.01 ? [glow({radius: 26, intensity: 1.5 * g, threshold: 0.1, color: VIO})] : []}>
        <div style={{position: 'absolute', left: 30, top: 30, fontFamily: MONO, fontSize: s, lineHeight: '58px', whiteSpace: 'pre', color: C.text, opacity: S.lin('lines', 12)}}>{pw(A)}</div>
        {/* the = grows a single arrowhead, pointing right */}
        <svg width={860} height={118} style={{position: 'absolute', left: 0, top: 0}}>
          <polygon points="0,-13 19,0 0,13" fill={VIO} opacity={g} transform={`translate(${30 + (eq + 0.86) * w},${60}) scale(${g})`} />
        </svg>
      </Fx>
      <In at="iff" x={100} y={424} w={860}><Code size={32} w={860} code={'axiom a: forall ... f1 <-> f2'} /></In>
      <In at="meta" x={1010} y={288} w={810}><Code size={32} w={810} title="declare it" code={'meta "rewrite" prop a'} /></In>
      <In at="attr" x={1010} y={424} w={810}><Code size={30} w={810} title="or tag it" code={'axiom a [@rewrite]: forall ... t1 = t2\nlemma b: [@rewrite] forall ... f1 <-> f2'} /></In>
      <Term at="rule" d={12} x={100} y={540} word="rewrite rule" c={VIO}>an equation used one way only, left to right</Term>
      <In at="check" x={100} y={620} from="pop">
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: W.unknown, border: `3px solid ${W.unknown}`, background: rgba(W.unknown, 0.12), borderRadius: 999, padding: '10px 26px', whiteSpace: 'nowrap'}}>! no check that rules stop, or agree</div>
      </In>
      <In at="local" x={100} y={730} w={1180}>
        <div style={{boxSizing: 'border-box', width: 1180, padding: '20px 28px', borderRadius: 16, background: W.code, border: `2px solid ${W.codeEdge}`, fontFamily: MONO, fontSize: 34, whiteSpace: 'pre', color: C.text}}>
          {pw('lemma l: forall x y. ([@rewrite] ')}<span style={{background: rgba(VIO, 0.6 * lg), boxShadow: lg > 0 ? `0 0 ${24 * lg}px ${VIO}` : undefined, borderRadius: 6}}>{pw('x = y')}</span>{pw(') -> f x = f y')}
        </div>
      </In>
      <Cmd x={100} y={840} at="local" d={70} text="introduce_premises" s={32} />
      <Lb at="local" d={96} x={530} y={848} s={34} c={C.dim}>then</Lb>
      <Cmd x={640} y={840} at="local" d={98} text="compute nodef" s={32} />
      <Lb at="local" d={10} x={1310} y={746} w={500} s={28} c={C.dim} wt={500}>local rewriting: a premise used as a rule, in this lemma only</Lb>
    </>
  );
};

// ================================================================ S0304 A limit on effort: a small monitor counting steps (scanlines)
const MON = {x: 1120, y: 260, w: 640, h: 400};
export const S0304: React.FC = () => {
  const S = useS();
  const span = S.at('stop') - S.at('flip');
  const k = S.on('flip') ? Math.floor((S.f - S.at('flip')) / 9) : 0; // the term flips every 9 frames
  let n = 0;
  if (S.on('stop')) n = MAX_STEPS;
  else if (S.on('flip')) {
    n = Math.min(999, Math.round(Math.exp(Math.log(999) * clamp01((S.f - S.at('flip')) / (span - 6))) - 1 + (k > 0 ? 1 : 0)));
    if (n % 2 !== k % 2) n = Math.max(0, n - 1); // an even count always shows a + b
  }
  const term = n % 2 ? 'b + a' : 'a + b';
  const off = S.on('stop') ? S.at('stop') : S.f;
  const ban = S.ease('stop', 16, 6);
  const SW = MON.w - 50, SH = MON.h - 50;
  const part = (t: string, on: boolean) => <span style={{color: on ? CMD : rgba(CMD, 0.5), background: on ? rgba(CMD, 0.18) : undefined, borderRadius: 6}}>{t}</span>;
  return (
    <>
      <H color={VIO}>A limit on effort</H>
      <Illus x={100} y={256} at="mon" />
      <In at="mon" x={100} y={306} w={910}>
        <TaskCard s={27} w={910} fam="comp" hyps={['axiom c [@rewrite]: forall x y: int. x + y = y + x']} goal={['goal G : p (a + b)']} />
      </In>
      <ChipAt at="stop" d={30} x={100} y={446} name="G" status="unknown" size={30} />
      <Lb at="stop" d={34} x={220} y={452} s={30} c={C.text}>handed back as far as it got</Lb>
      <In at="mon" d={6} x={MON.x} y={MON.y} w={MON.w} h={MON.h} from="fade">
        <div style={{width: MON.w, height: MON.h, borderRadius: 26, background: '#39415a', border: '4px solid #6b7591', boxSizing: 'border-box'}} />
        <div style={{position: 'absolute', left: MON.w / 2 - 110, top: MON.h, width: 220, height: 26, background: '#2b3247', borderRadius: '0 0 14px 14px'}} />
      </In>
      <Fx x={MON.x + 25} y={MON.y + 25} w={SW} h={SH} effects={[scanlines({amount: 0.3, spacing: 6, thickness: 2, offset: (off * 0.6) % 600})]}>
        <div style={{position: 'absolute', inset: 0, background: '#1c1340', color: C.text, fontFamily: MONO}}>
          <div style={{position: 'absolute', left: 30, top: 22, fontSize: 28, color: '#b9a6ee', fontFamily: MONO}}>compute</div>
          <div style={{position: 'absolute', right: 30, top: 22, fontSize: 34, fontWeight: 700, color: S.on('stop') ? W.unknown : C.text, fontFamily: MONO}}>step {n}</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 112, textAlign: 'center', fontSize: 96, fontWeight: 700, color: C.text, fontFamily: MONO}}>{term}</div>
        </div>
      </Fx>
      <div style={{position: 'absolute', left: MON.x + 25, top: MON.y + 25, width: SW, height: SH, overflow: 'hidden', color: C.text}}>
          {ban > 0 ? <div style={{position: 'absolute', left: 0, right: 0, bottom: -80 + ban * 80, height: 78, background: W.unknown, color: '#201500', textAlign: 'center', lineHeight: '78px', fontFamily: FONT, fontWeight: 800, fontSize: 34}}>warning: step limit reached</div> : null}
      </div>
      <In at="max" x={1060} y={730} w={760}><div style={{boxSizing: 'border-box', width: 760, padding: '18px 26px', borderRadius: 16, background: W.code, border: `2px solid ${W.codeEdge}`, color: C.text}}>
        <div style={{fontFamily: MONO, fontSize: 24, color: C.slate, marginBottom: 10}}>raise the limit</div>
        <div style={{fontFamily: MONO, fontSize: 34, whiteSpace: 'pre', color: C.text}}>{pw('meta "compute_max_steps" 1_000_000')}</div>
      </div></In>
      {S.on('inh') ? <div style={{position: 'absolute', left: 100, top: 590, opacity: S.lin('inh', 10), fontFamily: MONO, fontSize: 38, fontWeight: 700, color: CMD, whiteSpace: 'pre', padding: '14px 24px', borderRadius: 12, border: `2px solid ${rgba(CMD, 0.55)}`, background: rgba(CMD, 0.08)}}>
        compute {part('[nodef]', false)} {part('[branches]', S.on('br'))} {part('[in H]', !S.on('br'))}
      </div> : null}
      <Lb at="inh" d={10} x={100} y={690} s={30} c={C.dim} wt={500}><span style={{fontFamily: MONO, color: CMD, fontWeight: 700}}>in H</span>: inside a hypothesis, not the goal</Lb>
      <Lb at="br" d={10} x={100} y={746} s={30} c={C.dim} wt={500}><span style={{fontFamily: MONO, color: CMD, fontWeight: 700}}>branches</span>: an option, left aside here</Lb>
      <Note at="stop" d={40}>checked: the rule x + y = y + x never reaches a final form; after {MAX_STEPS} steps the sum is back at a + b</Note>
    </>
  );
};
