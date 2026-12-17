// Chapters 0 and 1: the tool behind the tools; formulas and tasks.
import React from 'react';
import {lines} from '@remotion/effects/lines';
import {C, FONT, MONO, In, H, T, Svg, Arrow, useS} from '../kit';
import {CARDS} from '../cards';
import {Fx, Illus, Code, GoalChip, W, CodeAt, Tok, colOf, Lb, Def, M, Output, SigRow, SIGS, SIGC, PAPER, INK, rgba, lerp, clamp01, mix, interpolate, CL} from './_shared';

// ================================================================ S0001 A stage flat, seen from backstage
const FL = {x: 640, y: 250, w: 1100, h: 640};
const MODS: {n: string; c: string}[] = [
  {n: 'Term', c: 'm1'}, {n: 'Decl', c: 'm2'}, {n: 'Task', c: 'm2'}, {n: 'Theory', c: 'm2'}, {n: 'Whyconf', c: 'm3'},
  {n: 'Driver', c: 'm3'}, {n: 'Call_provers', c: 'm3'}, {n: 'Trans', c: 'm4'}, {n: 'Ptree', c: 'm5'}, {n: 'Typing', c: 'm5'},
];
const Front: React.FC = () => {
  const row = (name: string, st: any, ind: number) => <div key={name} style={{marginLeft: ind * 30, marginBottom: 14}}><GoalChip name={name} status={st} size={24} /></div>;
  return (
    <div style={{position: 'absolute', inset: 0, background: '#e9e3d2', borderRadius: 10, border: '10px solid #8a6a42', boxSizing: 'border-box', color: INK, overflow: 'hidden'}}>
      <div style={{height: 54, background: '#3a4a78', color: '#fff', fontFamily: FONT, fontWeight: 700, fontSize: 28, lineHeight: '54px', paddingLeft: 22}}>Why3</div>
      <div style={{position: 'absolute', left: 18, top: 72, width: 400, bottom: 18, background: '#151c36', borderRadius: 8, padding: 22, boxSizing: 'border-box', color: C.text}}>
        {row('file.mlw', 'proved', 0)}{row('Theory', 'proved', 1)}{row('goal1', 'proved', 2)}{row('goal2', 'proved', 2)}{row('goal3', 'proved', 2)}
      </div>
      <div style={{position: 'absolute', left: 436, top: 72, right: 18, height: 360, background: '#fbf8ee', borderRadius: 8, padding: 24, boxSizing: 'border-box', fontFamily: MONO, fontSize: 26, lineHeight: 1.5, color: INK, whiteSpace: 'pre'}}>
        {'Task\n\npredicate A\npredicate B\n\ngoal goal2 : A /\\ B -> A'}
      </div>
      <div style={{position: 'absolute', left: 436, right: 18, bottom: 18, display: 'flex', gap: 16}}>
        {['Alt-Ergo', 'CVC5', 'Z3', 'Split'].map(b => <div key={b} style={{flex: 1, textAlign: 'center', padding: '18px 0', background: '#cfd6ea', border: '3px solid #6a779f', borderRadius: 10, fontFamily: FONT, fontWeight: 700, fontSize: 26, color: INK}}>{b}</div>)}
      </div>
    </div>
  );
};
export const S0001: React.FC = () => {
  const S = useS();
  const a = 180 * S.ease('swing', 34);
  const back = a > 90;
  const dock = S.ease('yours', 22);
  return (
    <>
      <H color={W.proved}>The tool behind the tools</H>
      <div style={{position: 'absolute', left: FL.x, top: FL.y, width: FL.w, height: FL.h, opacity: S.lin(0, 12), transform: `perspective(2600px) rotateY(${back ? a - 180 : a}deg)`, transformOrigin: '50% 50%', color: C.text}}>
        {back ? (
          <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: '#3d2d1b', border: '22px solid #a87c4a', boxSizing: 'border-box'}}>
            <svg viewBox="0 0 1056 596" width={1056} height={596} style={{position: 'absolute', left: 0, top: 0}}>
              <line x1={0} y1={0} x2={1056} y2={596} stroke="#7d5a33" strokeWidth={34} /><line x1={1056} y1={0} x2={0} y2={596} stroke="#7d5a33" strokeWidth={34} />
              <rect x={511} y={0} width={34} height={596} fill="#96703f" />
            </svg>
            {MODS.map((m, i) => {
              const c = i % 2, r = Math.floor(i / 2), o = S.lin('swing', 8, 26 + i * 7);
              const lit = S.lin(m.c, 8) * (1 - 0.55 * S.lin(m.c, 14, 50));
              return (
                <div key={m.n} style={{position: 'absolute', left: 14 + c * 528, top: 18 + r * 114, width: 500, height: 84, background: mix('#b88b55', '#e7c489', lit), borderRadius: 5, boxShadow: '0 4px 8px rgba(0,0,0,0.4)', borderBottom: '5px solid #7d5a33', boxSizing: 'border-box',
                  fontFamily: MONO, fontWeight: 700, fontSize: 40, lineHeight: '80px', textAlign: 'center', color: rgba('#2a1a08', o)}}>{m.n}</div>
              );
            })}
          </div>
        ) : <Front />}
      </div>
      <Illus x={1560} y={912} at={0} d={8} />
      <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - S.lin('nowhy', 12), color: C.text}}>
        <In at={0} d={10} x={110} y={330} from="left"><Code lang="shell" size={34} code="$ why3 prove" /></In>
        <Lb x={118} y={426} at={0} d={16} c={C.dim} s={28} w={420} wt={500}>a command, or a button in the graphical tool</Lb>
      </div>
      {S.on('yours') ? (
        <div style={{position: 'absolute', left: lerp(-560, 110, dock), top: 560, width: 560, color: C.text}}>
          <Code lang="ocaml" size={30} code={'open Why3\n(* your program *)'} w={540} />
          <div style={{position: 'absolute', left: 534, top: 50, width: 34, height: 40, background: C.gold, borderRadius: 6}} />
        </div>
      ) : null}
      <Lb x={118} y={722} at="nowhy" d={4} c={C.gold} s={32} wt={700} w={480}>no WhyML text needed</Lb>
    </>
  );
};

// ================================================================ S0002 Title: six folded signatures sewn to a spine
export const S0002: React.FC = () => {
  const S = useS();
  const sew = S.lin('p6', 40, 22), tight = S.ease('p6', 18, 62);
  const pitch = lerp(282, 262, tight), x0 = 960 - 3 * pitch;
  const wd = 258;
  return (
    <>
      <In at={0} x={0} y={96} w={1920} from="down"><T s={124} w={800} center>Why3 as a Library</T></In>
      <Lb at={0} d={10} x={0} y={252} w={1920} center s={44} c={C.dim}>driving Why3 from your own OCaml program</Lb>
      {/* the binding cradle */}
      <Svg><g opacity={S.lin('six', 12)}>
        <path d="M70,846 L1850,846 L1800,906 L120,906 Z" fill="#6f5233" stroke="#4a3520" strokeWidth={4} />
        <rect x={70} y={826} width={1780} height={22} rx={6} fill="#96703f" />
      </g></Svg>
      {SIGS.map((n, i) => {
        if (!S.on(`p${i + 1}`)) return null;
        const s = S.sp(`p${i + 1}`, 0, {damping: 13});
        return (
          <div key={n} style={{position: 'absolute', left: x0 + i * pitch + (pitch - wd) / 2, top: 400 - (1 - s) * 240, width: wd, height: 426, opacity: clamp01(s * 2), color: INK}}>
            {[10, 5, 0].map(k => <div key={k} style={{position: 'absolute', left: k, top: k, right: -k + 10, bottom: 0, background: k ? '#cfc6ae' : PAPER, borderRadius: '5px 14px 3px 3px', border: '1.5px solid #b5ab90'}} />)}
            <div style={{position: 'absolute', left: 0, right: 10, top: 0, height: 16, background: SIGC[i], borderRadius: '5px 14px 0 0'}} />
            <div style={{position: 'absolute', left: 18, right: 24, top: 46, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: mix(SIGC[i], '#26221a', 0.45)}}>{i + 1}</div>
            <div style={{position: 'absolute', left: 18, right: 16, top: 116, fontFamily: FONT, fontSize: 34, lineHeight: 1.2, fontWeight: 700, color: INK}}>{i === 3 ? <>your own<br />transfor-<br />mation</> : i === 5 ? <>counter-<br />examples</> : n}</div>
          </div>
        );
      })}
      {/* thread and needle through the folds */}
      <Svg>
        {sew > 0 ? <>
          <line x1={x0 - 30} y1={764} x2={lerp(x0 - 30, x0 + 6 * pitch + 30, sew)} y2={764} stroke="#fdf6df" strokeWidth={5} strokeDasharray="34 16" />
          <g transform={`translate(${lerp(x0 - 30, x0 + 6 * pitch + 34, sew)},764)`} opacity={1 - tight}><polygon points="0,-5 74,0 0,5" fill="#dfe6f3" /><ellipse cx={10} cy={0} rx={7} ry={2.4} fill="#2b3350" /></g>
        </> : null}
        {S.on('fit') ? <line x1={x0 - 20} y1={790} x2={lerp(x0 - 20, x0 + 6 * pitch + 20, S.ease('fit', 26))} y2={790} stroke={W.proved} strokeWidth={9} strokeLinecap="round" /> : null}
      </Svg>
      <In at="six" d={8} x={110} y={940} from="fade">
        <div style={{display: 'flex', gap: 26}}>{([['proved', 'proved'], ['unknown', 'unknown'], ['invalid', 'invalid'], ['timeout', 'timeout']] as const).map(([n, st]) => <GoalChip key={n} name={n} status={st} size={24} />)}</div>
      </In>
    </>
  );
};

// ================================================================ S0101 A ticker prints the formula
const c11 = CARDS.S0101[0];
export const S0101: React.FC = () => {
  const S = useS();
  const s = 27, slide = S.ease('print', 30, 4), feed = S.ease('print', 60, 22);
  const TX = 800, TW = 1020;
  const treeO = 1 - S.lin('print', 10, 28);
  const node = (x: number, y: number, t: string, at: string, d = 0) => (
    <In key={t + x} at={at} d={d} x={x - 90} y={y - 30} w={180} from="pop"><div style={{textAlign: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, padding: '8px 0', borderRadius: 14, border: `3px solid ${C.teal}`, background: '#12303f'}}>{t}</div></In>
  );
  return (
    <>
      <H color={SIGC[0]}>One type: term</H>
      <SigRow i={0} />
      <CodeAt x={100} y={230} s={s} code={c11} at="card" dur={110} hls={[{k: 'tt', lines: [2, 3], until: 'tor'}, {k: 'tor', lines: [4], until: 'one'}, {k: 'print', lines: [5, 6], until: 'comp'}]}>
        {[1, 2, 3].map(l => <Tok key={l} line={l} col={colOf(c11, l, 'Term.term')} len={9} s={s} at="one" until="print" />)}
      </CodeAt>
      <Def at="one" d={8} x={1260} y={262} w={560} word="term" c={W.unknown}>terms, which have a value, and formulas, which are true or false</Def>
      {/* the formula tree slides into the machine */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${slide * 300}px, ${slide * 54}px) scale(${1 - 0.82 * slide})`, transformOrigin: '300px 650px', opacity: treeO, color: C.text}}>
        <Svg>{S.on('tor') ? <g opacity={S.lin('tor', 10)}><line x1={300} y1={590} x2={200} y2={710} stroke={C.teal} strokeWidth={4} /><line x1={300} y1={590} x2={400} y2={710} stroke={C.teal} strokeWidth={4} /></g> : null}</Svg>
        {node(300, 590, 't_or', 'tor')}{node(200, 710, 't_true', 'tt')}{node(400, 710, 't_false', 'tt', 8)}
      </div>
      {S.on('print') ? <div style={{opacity: S.lin('print', 10), color: C.text}}>
        {/* tape, ruled by the lines effect */}
        <Fx x={TX} y={636} w={TW} h={136} effects={[lines({colors: ['#f4ecd2', '#e3d6ae'], direction: 'horizontal', thickness: 17, gap: 0, offset: feed * 34, maskToSourceAlpha: true})]}>
          <div style={{position: 'absolute', left: 0, top: 0, width: Math.max(2, TW * feed), height: 136, background: '#f4ecd2'}} />
        </Fx>
        <div style={{position: 'absolute', left: TX, top: 636, width: TW * feed, height: 136, overflow: 'hidden', color: INK}}>
          <div style={{position: 'absolute', left: 60, top: 38, fontFamily: MONO, fontSize: 42, fontWeight: 700, color: INK, whiteSpace: 'pre', opacity: S.lin('run', 10)}}>{'formula 1 is: true \\/ false'}</div>
        </div>
        <Svg><g transform="translate(0 36)">
          <rect x={590} y={560} width={220} height={216} rx={22} fill="#b5893c" stroke="#6f5119" strokeWidth={6} />
          <path d="M610,560 A90,90 0 0 1 790,560 Z" fill="#dfe8f4" opacity={0.35} stroke="#6f5119" strokeWidth={5} />
          <circle cx={700} cy={668} r={50} fill="#8f6a27" stroke="#f1d58f" strokeWidth={6} />
          <g transform={`rotate(${S.f * 5 * (feed < 1 ? 1 : 0)} 700 668)`}><line x1={700} y1={622} x2={700} y2={714} stroke="#f1d58f" strokeWidth={7} /><line x1={654} y1={668} x2={746} y2={668} stroke="#f1d58f" strokeWidth={7} /></g>
          <rect x={800} y={592} width={16} height={152} rx={4} fill="#6f5119" /><rect x={584} y={640} width={14} height={56} fill="#3a2a0e" />
        </g></Svg>
        <Illus x={596} y={826} />
      </div> : null}
      <In at="comp" x={100} y={900} from="up"><Code lang="shell" size={28} code="$ ocamlfind ocamlc -package why3 -linkpkg f.ml -o f" /></In>
      <In at="run" x={1608} y={790} from="fade"><div style={{border: `1.5px solid ${rgba(C.slate, 0.7)}`, borderRadius: 8, padding: '4px 14px', fontFamily: FONT, fontStyle: 'italic', fontSize: 26, color: C.dim}}>example output</div></In>
    </>
  );
};

// ================================================================ S0102 Two glass beads
const c12 = CARDS.S0102[0];
const Bead: React.FC<{x: number; y: number; r: number; l: string; cool: number; mount?: number}> = ({x, y, r, l, cool, mount = 0}) => (
  <g>
    {mount > 0 ? <g opacity={mount}><circle cx={x} cy={y} r={r + 13} fill="none" stroke="#c79a45" strokeWidth={12} /><rect x={x - 20} y={y + r + 12} width={40} height={18} rx={5} fill="#8f6a27" /></g> : null}
    <circle cx={x} cy={y} r={r} fill={mix('#ff8a2a', '#9fd0e8', cool)} fillOpacity={lerp(1, 0.36, cool)} stroke={mix('#ffd08a', '#e6f6ff', cool)} strokeWidth={5} />
    <ellipse cx={x - r * 0.34} cy={y - r * 0.42} rx={r * 0.26} ry={r * 0.15} fill="#fff" opacity={0.75} />
    <text x={x} y={y + r * 0.36} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={r * 1.02} fill={C.text} opacity={clamp01(cool * 2)}>{l}</text>
  </g>
);
export const S0102: React.FC = () => {
  const S = useS();
  const g1 = S.ease('fresh', 30), c1 = S.lin('fresh', 24, 28), g2 = S.ease('fresh', 28, 56), c2 = S.lin('fresh', 24, 82);
  const mt = S.lin('app', 14), jn = S.ease('join', 22);
  const r = 58;
  // beads travel from the bench to the row under it when they are joined
  const ax = lerp(1240, 1150, jn), bx = lerp(1590, 1430, jn), by = lerp(490, 790, jn);
  const pipe = (g: number, c: number, x: number) => g > 0 && c < 1 ? (
    <g opacity={1 - clamp01(c * 1.6 - 0.6)}><line x1={x + 20} y1={462} x2={x + 210} y2={330} stroke="#9aa3b8" strokeWidth={14} strokeLinecap="round" /><circle cx={x} cy={490} r={lerp(24, r, g)} fill="#ff8a2a" opacity={0.25 + 0.2 * Math.sin(S.f / 3)} /></g>
  ) : null;
  return (
    <>
      <H color={SIGC[0]}>Symbols before atoms</H>
      <CodeAt x={100} y={230} s={27} code={c12} at="q" dur={90} hls={[{k: 'decl', lines: [1, 2, 3, 4], until: 'app'}, {k: 'app', lines: [5, 6], until: 'join'}, {k: 'join', lines: [7, 8], until: 'cap'}]} />
      <Svg>
        <g opacity={S.lin('decl', 12) * (1 - 0.75 * jn)}>
          <rect x={1050} y={560} width={760} height={24} rx={6} fill="#7a5530" /><rect x={1090} y={584} width={26} height={46} fill="#4a3018" /><rect x={1744} y={584} width={26} height={46} fill="#4a3018" />
          <path d="M1378,560 q8,-96 38,-110 q30,14 38,110 Z" fill="#4d5568" /><path d={`M1416,452 q-20,-34 0,-${70 + 10 * Math.sin(S.f / 2.5)} q20,36 0,70`} fill="#ffb14d" opacity={1 - jn} />
        </g>
        {jn > 0 ? <g opacity={clamp01(jn * 2 - 1)}>
          <path d={`M${1150 + r},${790} L${1430 - r},${790}`} stroke="#c79a45" strokeWidth={7} /><path d={`M${1430 + r},790 L${1710 - r},790`} stroke="#c79a45" strokeWidth={7} />
        </g> : null}
        {pipe(g1, c1, 1240)}{g1 > 0 ? <Bead x={ax} y={by} r={lerp(24, r, g1)} l="A" cool={c1} mount={mt} /> : null}
        {pipe(g2, c2, 1590)}{g2 > 0 ? <Bead x={bx} y={by} r={lerp(24, r, g2)} l="B" cool={c2} mount={mt} /> : null}
        {jn > 0 ? <g opacity={clamp01(jn * 2 - 1)}><Bead x={1710} y={790} r={r} l="A" cool={1} mount={1} /></g> : null}
      </Svg>
      {jn > 0.6 ? ['/\\', '->'].map((t, i) => <div key={t} style={{position: 'absolute', left: 1290 + i * 280 - 46, top: 728, width: 92, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 36, color: '#f1d58f', opacity: S.lin('join', 10, 12)}}>{t}</div>) : null}
      {[[1240, 0], [1590, 8]].map(([x, d]) => <Lb key={x} at="ls" d={d} out="app" x={x - 110} y={592} w={220} center mono s={30} c={C.gold}>lsymbol</Lb>)}
      {[[1240, 4], [1590, 12]].map(([x, d]) => <Lb key={x} at="app" d={d} out="join" x={x - 110} y={592} w={220} center mono s={30} c={W.proved}>term</Lb>)}
      <Illus x={1600} y={244} at="decl" />
      <Def at="ls" x={100} y={608} w={870} word="logic symbol" >a function or predicate symbol, declared before use; type <M>lsymbol</M></Def>
      <Def at="app" d={6} x={100} y={722} w={870} word="atom" c={W.proved}>a predicate symbol applied to its arguments, here none; type <M>term</M></Def>
      <Output at="join" d={22} x={1080} y={890} s={28} text={'formula 2 is: A /\\ B -> A'} w={740} />
      <In at="cap" x={100} y={852} w={870} from="up">
        <div style={{boxSizing: 'border-box', padding: '14px 20px', borderRadius: 12, border: `2px solid ${W.unknown}`, background: rgba(W.unknown, 0.12), fontFamily: FONT, fontSize: 28, lineHeight: 1.4, color: C.text}}>
          <b style={{color: W.unknown}}>WhyML text:</b> lower-case symbol names<br /><b style={{color: W.unknown}}>The library:</b> not checked
        </div>
      </In>
    </>
  );
};

// ================================================================ S0103 A kebab skewer threaded with declarations
const c13 = CARDS.S0103;
export const S0103: React.FC = () => {
  const S = useS();
  const Y = 880, TIP = 1400;
  const cube = (cue: string, d: number, x: number, w: number, label: string, c: string, pt?: boolean) => {
    if (!S.on(cue, d)) return null;
    const t = S.ease(cue, 26, d);
    const left = lerp(TIP + 60, x, t);
    return (
      <div key={label} style={{position: 'absolute', left, top: Y - 56, width: w, height: 112, opacity: S.lin(cue, 8, d), color: C.bg, filter: 'drop-shadow(0 8px 10px rgba(0,0,0,0.45))'}}>
        <div style={{position: 'absolute', inset: 0, background: c, clipPath: pt ? 'polygon(0 0, 88% 0, 100% 50%, 88% 100%, 0 100%)' : undefined, borderRadius: pt ? 0 : 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 27, fontWeight: 700, color: '#1b1308', paddingRight: pt ? 40 : 0, boxSizing: 'border-box'}}>{label}</div>
      </div>
    );
  };
  const flag = (i: number, n: string, g: string, c: string) => {
    const t = S.ease('kinds', 16, i * 9), fall = i === 1 ? S.ease('lem', 18) : 0;
    return t <= 0 ? null : (
      <div key={n} style={{position: 'absolute', left: 1330 + i * 168, top: 640, width: 160, height: 170, color: C.text, opacity: t * (1 - 0.5 * fall)}}>
        <div style={{position: 'absolute', left: 8, bottom: 0, width: 6, height: 160 * t, background: '#c9b48a', transformOrigin: '50% 100%', transform: `rotate(${fall * 9}deg)`}}>
          <div style={{position: 'absolute', left: 6, top: fall * 84, transform: `rotate(${fall * 16}deg)`, transformOrigin: '0 0', width: 136, height: 54, background: c, borderRadius: '0 8px 8px 0', fontFamily: MONO, fontWeight: 700, fontSize: 25, lineHeight: '54px', textAlign: 'center', color: C.bg}}>{n}</div>
        </div>
        <div style={{position: 'absolute', left: 22, top: 66, fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, opacity: 1 - fall}}>{g}</div>
      </div>
    );
  };
  return (
    <>
      <H color={SIGC[0]}>A task is a list that ends in a goal</H>
      <CodeAt x={100} y={225} s={25} code={c13[0]} tag="corrected" at="q" dur={110} hls={[{k: 'none', lines: [1], until: 'pr'}, {k: 'pr', lines: [2], until: 'kinds'}, {k: 'kinds', lines: [3], until: 'first'},
        {k: 'first', lines: [5], until: 'first', ud: 20}, {k: 'first', d: 20, lines: [6], until: 'last'}, {k: 'last', lines: [7, 8]}]} />
      <Output x={1330} y={225} s={24} w={490} at="last" d={22} text={c13[1]} />
      {/* definitions wait where the output will print */}
      <Def at="q" d={10} out="last" x={1330} y={240} w={490} word="task">a list of declarations ending in one goal</Def>
      <Def at="pr" out="last" x={1330} y={382} w={490} word="proposition symbol">the name of a goal, axiom or lemma; type <M>prsymbol</M></Def>
      {flag(0, 'Paxiom', 'axiom', C.blue)}{flag(1, 'Plemma', 'lemma', C.violet)}{flag(2, 'Pgoal', 'goal', C.gold)}
      <Lb at="lem" d={6} x={1330} y={905} w={490} s={27} c={C.violet} wt={700}>lemmas: in theories, not in tasks</Lb>
      <Svg><g opacity={S.lin('none', 12)}>
        <circle cx={150} cy={Y} r={24} fill="none" stroke="#c9a56a" strokeWidth={10} />
        <rect x={172} y={Y - 5} width={TIP - 172} height={10} fill="#c9a56a" /><polygon points={`${TIP},${Y - 5} ${TIP + 46},${Y} ${TIP},${Y + 5}`} fill="#c9a56a" />
      </g></Svg>
      <Lb at="none" x={206} y={Y - 78} out="first" mono s={38} c={C.text} wt={700}>None</Lb>
      <Lb at="none" d={6} x={330} y={Y - 70} out="first" s={28} c={C.dim} wt={500}>the empty task</Lb>
      {cube('first', 4, 210, 250, 'predicate A', '#7fb2ff')}{cube('first', 24, 476, 250, 'predicate B', '#7fb2ff')}{cube('last', 4, 742, 560, 'goal goal2 : A /\\ B -> A', C.gold, true)}
      <Illus x={100} y={970} at="none" />
    </>
  );
};
