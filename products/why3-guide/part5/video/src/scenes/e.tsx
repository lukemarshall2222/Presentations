// Chapters 6 to 8: the connectives, the four that steer a proof, branching and binding, and the close.
import React from 'react';
import {C, FONT, MONO, In, T, H, Svg, rgba, useS} from '../kit';
import {Lbl, Txt, Illus, ChipAt, GoalChip, W, lerp, ReadingLine, RL, TOKS, BUMP, Tally, tokAt, IFF_CHAIN, IFF_NEST, type Tok} from './_shared';

const Box: React.FC<{c?: string; s?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({c = C.line, s = 40, children, style}) => (
  <div style={{display: 'inline-block', fontFamily: MONO, fontSize: s, color: C.text, padding: '6px 20px', borderRadius: 14, background: rgba(C.panel2, 0.95), border: `2.5px solid ${c}`, whiteSpace: 'pre', ...style}}>{children}</div>
);

// ---------------------------------------------------------------- S0601 The ordinary connectives
type TN = {id: string; t: string; x: number; y: number; kids?: string[]; v: number};
const b2 = (v: boolean) => (v ? 1 : 0);
// leaves A = 0, B = 0, C = 1; values from the model (IFF_CHAIN, IFF_NEST)
const TREE_L: TN[] = [
  {id: 'r', t: '/\\', x: 520, y: 420, kids: ['p', 'q'], v: b2(IFF_CHAIN)},
  {id: 'p', t: '<->', x: 370, y: 560, kids: ['A', 'B1'], v: 1}, {id: 'q', t: '<->', x: 670, y: 560, kids: ['B2', 'C'], v: 0},
  {id: 'A', t: 'A', x: 300, y: 700, v: 0}, {id: 'B1', t: 'B', x: 440, y: 700, v: 0}, {id: 'B2', t: 'B', x: 600, y: 700, v: 0}, {id: 'C', t: 'C', x: 740, y: 700, v: 1},
];
const TREE_R: TN[] = [
  {id: 'r', t: '<->', x: 1300, y: 420, kids: ['A', 'q'], v: b2(IFF_NEST)},
  {id: 'A', t: 'A', x: 1150, y: 560, v: 0}, {id: 'q', t: '<->', x: 1450, y: 560, kids: ['B', 'C'], v: 0},
  {id: 'B', t: 'B', x: 1380, y: 700, v: 0}, {id: 'C', t: 'C', x: 1520, y: 700, v: 1},
];
const depth = (n: TN) => (n.y - 420) / 140; // 0 root, 1, 2
const Tree: React.FC<{nodes: TN[]; grow: number; vals: number}> = ({nodes, grow, vals}) => {
  const by = Object.fromEntries(nodes.map(n => [n.id, n]));
  // values flow up: depth 2 first, then 1, then the root
  const lit = (n: TN) => Math.max(0, Math.min(1, vals * 3 - (2 - Math.round(depth(n)))));
  return (
    <>
      <Svg>
        {nodes.flatMap(n => (n.kids ?? []).map(k => <line key={n.id + k} x1={n.x} y1={n.y + 30} x2={by[k].x} y2={by[k].y - 30} stroke={C.slate} strokeWidth={4} opacity={grow} />))}
      </Svg>
      {nodes.map(n => {
        const l = lit(n);
        return (
          <div key={n.id} style={{position: 'absolute', left: n.x - 55, top: n.y - 32, width: 110, height: 64, borderRadius: 32, opacity: grow, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            background: rgba(C.panel2, 0.95), border: `3px solid ${n.kids ? C.violet : C.blue}`, fontFamily: MONO, fontSize: 30, color: C.text}}>
            {n.t}
            {l > 0 ? <span style={{position: 'absolute', right: -16, top: -26, width: 38, height: 38, borderRadius: 19, background: n.v ? W.proved : W.invalid, color: C.bg, fontWeight: 800,
              display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: l, boxShadow: `0 0 ${14 * l}px ${n.v ? W.proved : W.invalid}`}}>{n.v}</span> : null}
          </div>
        );
      })}
    </>
  );
};
export const S0601: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={C.blue}>The ordinary connectives</H>
      <In at="list" x={100} y={240} from="fade"><T s={32} w={600}><span style={{fontFamily: MONO}}>not  /\  \/  -&gt;  &lt;-&gt;</span><span style={{color: C.dim}}>   all group to the right, except <span style={{fontFamily: MONO, color: C.text}}>&lt;-&gt;</span>, which chains</span></T></In>
      {/* the ladder */}
      <In at="list" d={10} x={1640} y={220} from="right">
        <div style={{color: C.text, fontFamily: MONO, fontSize: 30, lineHeight: 1.5, textAlign: 'center', padding: '10px 18px', borderRadius: 14, border: `2px solid ${C.line}`, background: rgba(C.panel, 0.85)}}>
          <div style={{fontFamily: FONT, fontSize: 24, color: C.dim}}>tightest</div>
          <div>not</div><div>/\</div><div>\/</div><div>-&gt; &lt;-&gt;</div>
          <div style={{fontFamily: FONT, fontSize: 24, color: C.dim}}>loosest</div>
        </div>
      </In>
      <Lbl at="chain" x={520} y={306} center s={36} mono c={C.text}>{'(A <-> B) /\\ (B <-> C)'}</Lbl>
      <Lbl at="chain" d={10} x={1300} y={306} center s={36} mono c={C.text}>{'A <-> (B <-> C)'}</Lbl>
      <Lbl at="chain" x={520} y={784} center s={26} c={C.dim}>the chain: A &lt;-&gt; B &lt;-&gt; C</Lbl>
      <Lbl at="chain" d={10} x={1300} y={784} center s={26} c={C.dim}>nested</Lbl>
      <Tree nodes={TREE_L} grow={S.lin('chain', 14)} vals={S.lin('vals', 60, 6)} />
      <Tree nodes={TREE_R} grow={S.lin('chain', 14, 10)} vals={S.lin('vals', 60, 6)} />
      <In at="rej" x={520} y={860} from="up"><Box s={40} c={W.invalid}>{'A <-> B -> C'}</Box></In>
      <ChipAt at="rej" d={12} x={900} y={866} kind="no" t="add brackets" size={30} />
    </>
  );
};

// ---------------------------------------------------------------- S0602 Four connectives that steer the proof
const RULES: [string, string, string, string, string][] = [
  ['A && B', 'A  ;  A -> B', 'A /\\ B', 'and', 'andp'],
  ['A || B', 'A \\/ B', 'cases  A  ;  not A /\\ B', 'org', 'or'],
  ['A by B', 'B  ;  side condition  B -> A', 'A', 'by', 'byp'],
  ['A so B', 'A  ;  side condition  A -> B', 'A /\\ B', 'so', 'sop'],
];
const BX = 130, BY = 250, RHh = 82, C0 = 260, C1 = 720, C2 = 640;
export const S0602: React.FC = () => {
  const S = useS();
  const ex = S.ease('andp', 20, 40);
  return (
    <>
      <H color={C.blue}>Four connectives that steer the proof</H>
      <In at="board" x={BX} y={BY} from="fade">
        <div style={{position: 'relative', width: C0 + C1 + C2, color: C.text}}>
          <div style={{display: 'flex', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim, height: 50}}>
            <div style={{width: C0}} /><div style={{width: C1}}>as a goal (split)</div><div style={{width: C2}}>as a premise</div>
          </div>
          {RULES.map(([op, g, p, kg, kp], r) => {
            const lg = S.lin(kg, 10), lp = S.lin(kp, 10);
            return (
              <div key={r} style={{display: 'flex', height: RHh - 8, marginBottom: 8, fontFamily: MONO, fontSize: 30, alignItems: 'stretch'}}>
                <div style={{width: C0 - 12, display: 'flex', alignItems: 'center', fontSize: 36, fontWeight: 700, color: lg || lp ? C.text : C.dim}}>{op}</div>
                {[[g, lg, C1], [p, lp, C2]].map(([t, l, w], j) => (
                  <div key={j} style={{width: (w as number) - 12, marginRight: 12, borderRadius: 12, display: 'flex', alignItems: 'center', padding: '0 18px', boxSizing: 'border-box', whiteSpace: 'pre',
                    background: rgba(C.blue, 0.05 + 0.16 * (l as number)), border: `2px solid ${rgba(C.blue, 0.2 + 0.7 * (l as number))}`, color: C.text}}>
                    <span style={{opacity: 0.15 + 0.85 * (l as number)}}>{t as string}</span>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </In>
      {/* a concrete goal */}
      <In at="andp" d={30} x={BX} y={680} from="up"><Box s={34}>{'assert { 0 <= i < length a && a[i] > 0 }'}</Box></In>
      <Illus x={BX + 900} y={692} at="andp" d={30} />
      {S.on('andp', 40) ? (
        <div style={{position: 'absolute', left: BX, top: 790, display: 'flex', gap: 40, opacity: ex, color: C.text}}>
          <GoalChip name="0 <= i < length a" status="pending" size={30} />
          <div style={{position: 'relative'}}>
            <GoalChip name="a[i] > 0" status="pending" size={30} />
            <div style={{position: 'absolute', left: 30, top: 62, fontFamily: MONO, fontSize: 24, color: C.dim, padding: '2px 10px', border: `1.5px dashed ${C.dim}`, borderRadius: 8, whiteSpace: 'nowrap'}}>assuming 0 &lt;= i &lt; length a</div>
          </div>
        </div>
      ) : null}
      <Lbl at="andp" d={60} x={BX + 820} y={800} s={26} c={C.dim}>a[i] is only read with i in range</Lbl>
      {/* attribute tags, briefly */}
      {S.on('attr') && !S.on('lazy') ? (
        <div style={{position: 'absolute', left: 1400, top: 690, display: 'flex', flexDirection: 'column', gap: 14, opacity: S.lin('attr', 10) * (1 - S.lin('lazy', 8, -10))}}>
          <Box s={30} c={W.ghost}><span style={{color: W.ghost}}>[@stop_split]</span></Box>
          <Box s={30} c={W.ghost}><span style={{color: W.ghost}}>[@case_split]</span></Box>
        </div>
      ) : null}
      {S.on('lazy') ? (
        <div style={{position: 'absolute', left: 1240, top: 900, display: 'flex', alignItems: 'center', gap: 16, opacity: S.lin('lazy', 10), color: C.text}}>
          <span style={{fontFamily: FONT, fontSize: 26, color: C.dim}}>in program code:</span>
          <Box s={30}>&amp;&amp;  ||</Box>
          <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.bg, background: C.gold, padding: '2px 12px', borderRadius: 8}}>lazy</span>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0701 if, let, fun and match
export const S0701: React.FC = () => {
  const S = useS();
  const lasso = S.ease('as', 24, 20);
  const PX = 1060, PY = 720, PFS = 56, PCW = PFS * 0.6;
  const P = '(p, q as x)';
  return (
    <>
      <H color={C.violet}>if, let, fun and match</H>
      {[
        ['if', 'if n > 0 then n else -n'],
        ['let', 'let sq y = y * y in sq 3'],
        ['fun', 'fun x -> x + 1'],
        ['match', 'match o with None -> 0 | Some v -> v end'],
      ].map(([k, t], i) => (
        <In key={k} at={k} x={130} y={250 + i * 96} from="left">
          <div style={{fontFamily: MONO, fontSize: 38, color: C.text, whiteSpace: 'pre'}}>
            {k === 'match' ? <>{t.slice(0, -3)}<span style={{color: W.kw, textDecoration: S.on('end') ? 'underline' : 'none', textDecorationColor: C.gold, textDecorationThickness: 5, textUnderlineOffset: 8}}>end</span></> : t}
          </div>
        </In>
      ))}
      <Lbl at="fun" d={14} x={520} y={448} s={28} c={C.dim}>a pure function, a value of type <span style={{fontFamily: MONO, color: C.text}}>int -&gt; int</span></Lbl>
      <In at="pat" x={130} y={680} from="up"><Box s={36} c={W.invalid}>| 0 -&gt; …</Box></In>
      <In at="pat" d={10} x={130} y={780} from="up"><Box s={36} c={W.invalid}>| x when x &gt; 0 -&gt; …</Box></In>
      <ChipAt at="pat" d={20} x={420} y={688} kind="no" t="no number patterns" size={26} />
      <ChipAt at="pat" d={30} x={640} y={788} kind="no" t="no when guards" size={26} />
      {/* as binds tighter than the comma */}
      <In at="as" x={PX} y={PY} from="fade"><T mono s={PFS} style={{whiteSpace: 'pre'}}>{P}</T></In>
      <Svg>
        {S.on('as') ? (
          <>
            <ellipse cx={PX + 7 * PCW} cy={PY + PFS * 0.65} rx={6 * PCW + 40} ry={PFS * 0.95} fill="none" stroke={rgba(C.dim, 0.5)} strokeWidth={3} strokeDasharray="10 8" opacity={S.lin('as', 10, 50)} />
            {S.on('as', 60) ? <line x1={PX + 11 * PCW} y1={PY + 110} x2={PX + 13.5 * PCW} y2={PY - 30} stroke={W.invalid} strokeWidth={5} opacity={S.lin('as', 8, 60)} /> : null}
            <ellipse cx={PX + 4.5 * PCW} cy={PY + PFS * 0.65} rx={lerp(260, 0.5 * PCW + 26, lasso)} ry={lerp(110, PFS * 0.62, lasso)} fill="none" stroke={C.gold} strokeWidth={5} opacity={S.lin('as', 8)} />
          </>
        ) : null}
      </Svg>
      <Lbl at="as" d={40} x={PX + 4.5 * PCW - 40} y={PY - 80} s={30} c={C.gold}>x is q</Lbl>
      <Lbl at="as" d={64} x={PX + 8 * PCW} y={PY + 140} s={26} c={C.dim}>not the pair (OCaml's reading)</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0702 Matches must cover every case
const Fork: React.FC<{x: number; title: string; mode: 'logic' | 'prog'; at: string}> = ({x, title, mode, at}) => {
  const S = useS();
  const on = S.on(at);
  const flash = mode === 'logic' && on ? 0.5 + 0.5 * Math.sin((S.f - S.at(at)) / 3) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: 300, width: 780, height: 560, color: C.text}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 20, border: `2px solid ${C.line}`, background: rgba(C.panel, 0.7)}} />
      <div style={{position: 'absolute', left: 26, top: 18, fontFamily: FONT, fontSize: 32, fontWeight: 800, color: mode === 'logic' ? C.violet : C.blue}}>{title}</div>
      <div style={{position: 'absolute', left: 26, top: 80, fontFamily: MONO, fontSize: 36, color: C.text}}>let Some x = o in e</div>
      <svg width={780} height={560} style={{position: 'absolute', left: 0, top: 0}}>
        <path d="M120,260 L300,260" stroke={C.slate} strokeWidth={8} strokeLinecap="round" />
        <path d="M300,260 C380,260 400,200 480,200 L560,200" stroke={W.proved} strokeWidth={8} fill="none" strokeLinecap="round" />
        <path d="M300,260 C380,260 400,360 480,360 L740,360" stroke={mode === 'logic' ? rgba(W.invalid, 0.4 + 0.6 * flash) : W.unknown} strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray={mode === 'logic' ? '14 12' : undefined} />
        <circle cx={120} cy={260} r={14} fill={C.slate} />
      </svg>
      <div style={{position: 'absolute', left: 420, top: 150, fontFamily: MONO, fontSize: 30, color: W.proved}}>Some x</div>
      <div style={{position: 'absolute', left: 580, top: 178, fontFamily: MONO, fontSize: 40, color: C.text}}>e</div>
      <div style={{position: 'absolute', left: 420, top: 376, fontFamily: MONO, fontSize: 30, color: mode === 'logic' ? W.invalid : W.unknown}}>None</div>
      <div style={{position: 'absolute', left: 60, top: 280, fontFamily: MONO, fontSize: 30, color: C.dim}}>o</div>
      {mode === 'prog' && on ? (
        <div style={{position: 'absolute', left: 440, top: 420, opacity: S.lin(at, 10, 10), padding: '8px 16px', borderRadius: 10, background: '#efe6cf', color: '#2a2418', fontFamily: FONT, fontSize: 26, fontWeight: 700}}>
          prove: o is never None</div>
      ) : null}
    </div>
  );
};
export const S0702: React.FC = () => (
  <>
    <H color={C.violet}>Matches must cover every case</H>
    <In at="fork" x={0} y={0} from="fade"><Fork x={130} title="in a formula" mode="logic" at="logic" /></In>
    <In at="fork" d={8} x={0} y={0} from="fade"><Fork x={1010} title="in a program" mode="prog" at="prog" /></In>
    <Lbl at="fork" d={14} x={130} y={240} s={28} c={C.dim}>a let with a pattern is a one-branch match; o : option 'a</Lbl>
    <ChipAt at="logic" d={20} x={160} y={890} kind="no" t="not exhaustive" size={30} />
    <ChipAt at="prog" d={30} x={1040} y={890} kind="ok" t="accepted, with an obligation" size={30} />
  </>
);

// ---------------------------------------------------------------- S0703 Parameters with or without names
const Tag: React.FC<{name: string; type: string; grey?: boolean; x: number; y: number; o?: number; w?: number; note?: string}> = ({name, type, grey, x, y, o = 1, w = 190, note}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, color: C.text}}>
    <div style={{width: 2, height: 40, background: C.slate, marginLeft: 60}} />
    <div style={{width: w, borderRadius: 12, background: '#efe6cf', padding: '10px 16px', boxSizing: 'border-box', fontFamily: MONO, fontSize: 28, color: '#2a2418'}}>
      <div style={{borderBottom: '2px solid #b9ad8c', minHeight: 36}}><span style={{fontFamily: FONT, fontSize: 24, color: '#7a6d4f'}}>name </span>{name}</div>
      <div style={{minHeight: 36, marginTop: 4, color: grey ? '#8f8670' : '#2a2418'}}><span style={{fontFamily: FONT, fontSize: 24, color: '#7a6d4f'}}>type </span>{type}{note ? <span style={{fontFamily: FONT, fontSize: 24, color: '#8f8670'}}> {note}</span> : null}</div>
    </div>
  </div>
);
export const S0703: React.FC = () => {
  const S = useS();
  const flip = S.on('name');
  const gh = S.ease('ghost', 20);
  return (
    <>
      <H color={C.violet}>Parameters with or without names</H>
      <In at="dbl" x={130} y={250} from="up"><T mono s={44}>function double x = x + x</T></In>
      <In at="dbl" d={16} x={0} y={0} from="fade"><Tag x={130 + 16 * 26.4 - 50} y={306} name="x" type="int" note="(inferred)" grey w={260} /></In>
      <In at="add" x={1000} y={250} from="up"><T mono s={44}>{"function add 'a (set 'a): set 'a"}</T></In>
      <In at="add" d={16} x={0} y={0} from="fade"><Tag x={1000 + 13 * 26.4 - 60} y={306} name="" type="'a" w={170} /></In>
      <In at="add" d={24} x={0} y={0} from="fade"><Tag x={1462} y={306} name="" type="set 'a" w={210} /></In>
      <Lbl at="add" d={40} x={1000} y={540} s={26} c={C.dim}>a type with no name: only the signature matters</Lbl>
      {/* a bare word: type without a definition, name with one */}
      <In at="word" x={130} y={650} from="up">
        <div style={{fontFamily: MONO, fontSize: 44, color: C.text, whiteSpace: 'pre'}}>
          function f <span style={{padding: '0 8px', borderRadius: 8, border: `3px solid ${C.gold}`}}>t</span> : bool<span style={{opacity: flip ? S.lin('name', 10) : 0, color: C.gold}}> = …</span>
        </div>
      </In>
      {S.on('word') ? (
        <div style={{position: 'absolute', left: 900, top: 650, display: 'flex', alignItems: 'center', gap: 16, color: C.text}}>
          <span style={{fontFamily: FONT, fontSize: 30, color: C.dim}}>t is a</span>
          <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.bg, background: flip ? C.teal : C.blue, padding: '4px 16px', borderRadius: 10}}>{flip ? 'parameter name' : 'type'}</span>
          <span style={{fontFamily: FONT, fontSize: 28, color: C.dim}}>{flip ? 'there is a definition' : 'no definition'}</span>
        </div>
      ) : null}
      {/* ghost: programs only */}
      <In at="ghost" x={130} y={820} from="fade"><Box s={38}>{'axiom ax : forall x. p x'}</Box></In>
      {S.on('ghost') ? (
        <div style={{position: 'absolute', left: lerp(900, 700, gh) + (S.on('ghost', 26) ? 30 * S.ease('ghost', 14, 26) : 0), top: 826, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.bg, background: W.ghost,
          padding: '4px 14px', borderRadius: 8, opacity: 1 - 0.4 * S.ease('ghost', 14, 26)}}>ghost</div>
      ) : null}
      <ChipAt at="ghost" d={30} x={1080} y={826} kind="no" t="programs only" size={30} />
      <Illus x={1560} y={940} at="dbl" />
    </>
  );
};

// ---------------------------------------------------------------- S0801 Read it now
const CL_LINES: [string, number, string][] = [['back', 0, 'bump takes an array of integers and returns an integer'], ['len', 1, 'the array has at least one cell'], ['chain', 2, '0 ≤ result and result < length a: one chain, two comparisons'],
  ['cell', 3, 'the cell at result = its value on entry + 1 (old reaches a, not result)'], ['all', 4, 'every other in-range cell is what it was on entry']];
const LH8 = 118, RX = 118, RY = 236;
export const S0801: React.FC = () => {
  const S = useS();
  const read = (l: number) => S.on(CL_LINES[l][0], l === 0 ? 30 : 0);
  const greenAt = (t: Tok) => read(t.line) ? W.proved : W.unknown;
  const unread = TOKS.filter(t => !read(t.line)).length;
  const glossO = (l: number) => S.lin(CL_LINES[l][0], 14, l === 0 ? 30 : 0);
  const rings = S.lin('arrows', 12);
  const arrowsX = TOKS.filter(t => t.line === 4 && t.text === '->');
  return (
    <>
      <ReadingLine x={RX} y={RY} lh={LH8} showEq={false} under={greenAt} />
      {CL_LINES.map(([k, l, g]) => (
        <Txt key={k} x={RX + 30} y={RY + l * LH8 + 58} s={28} w={500} c={C.dim} o={glossO(l)}>{g}</Txt>
      ))}
      <Svg>
        {/* the chain, ringed */}
        <g opacity={S.lin('chain', 12, 10) * 0.8}>
          {[[tokAt(2, '0'), tokAt(2, 'result')], [tokAt(2, 'result'), tokAt(2, 'a')]].map(([a, b], i) => {
            const x0 = a.col * RL.cw, x1 = (b.col + b.len) * RL.cw;
            return <ellipse key={i} cx={RX + (x0 + x1) / 2} cy={RY + 2 * LH8 + 28 + (i ? 4 : -4)} rx={(x1 - x0) / 2 + 18} ry={i ? 36 : 30} fill="none" stroke={C.teal} strokeWidth={3} />;
          })}
        </g>
        {/* the arrows group to the right */}
        <g opacity={rings * 0.85}>
          <rect x={RX + (arrowsX[0].col + 3) * RL.cw - 10} y={RY + 4 * LH8 - 8} width={(BUMP[4].length - arrowsX[0].col - 5) * RL.cw + 20} height={66} rx={20} fill="none" stroke={C.violet} strokeWidth={3} />
          <rect x={RX + (arrowsX[1].col + 3) * RL.cw - 4} y={RY + 4 * LH8 - 2} width={(BUMP[4].length - arrowsX[1].col - 5) * RL.cw + 8} height={54} rx={16} fill="none" stroke={C.violet} strokeWidth={3} />
        </g>
      </Svg>
      <Lbl at="arrows" d={10} x={RX + 30} y={RY + 4 * LH8 + 100} s={28} c={C.violet}>-&gt; groups to the right: A -&gt; (B -&gt; C)</Lbl>
      <Tally x={1620} y={900} n={unread} />
      <Lbl at="done" d={6} x={960} y={900} center s={44} w={800} c={W.proved}>every symbol followed a rule</Lbl>
    </>
  );
};
