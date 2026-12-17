// Chapter 5, second half (typed declarations, the inference hook), chapter 6 and chapter 7.
import React from 'react';
import {saturation} from '@remotion/effects/saturation';
import {radialProgressiveBlur} from '@remotion/effects/radial-progressive-blur';
import {C, FONT, MONO, In, H, T, Svg, Arrow, useS} from '../kit';
import {CARDS} from '../cards';
import {Fx, Illus, Code, W, CodeAt, Tok, colOf, Lb, Def, M, Output, Glyph, SigRow, SIGS, SIGC, PAPER, INK, rgba, lerp, clamp01, mix, codeTop, interpolate, CL} from './_shared';

const O = SIGC[4], R = SIGC[5];
// ================================================================ S0506 A herb garden with two beds
const c56 = CARDS.S0506[0];
const Herb: React.FC<{x: number; y: number; c: string; k?: number; o?: number}> = ({x, y, c, k = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${k})`} opacity={o}><path d="M0,0 q4,-40 0,-84" stroke="#4b7a3c" strokeWidth={6} fill="none" />{[[-1, -24], [1, -36], [-1, -52], [1, -64]].map(([s, y0], i) => <ellipse key={i} cx={s * 17} cy={y0} rx={18} ry={9} fill={c} transform={`rotate(${s * -28} ${s * 17} ${y0})`} />)}<ellipse cx={0} cy={-90} rx={10} ry={14} fill={c} /></g>
);
export const S0506: React.FC = () => {
  const S = useS();
  const sprig = (cue: string, d: number, x0: number, x1: number, l: string, ty: string, c: string) => {
    const t = S.ease(cue, 26, d); if (!S.on(cue, d)) return null;
    return <React.Fragment key={cue}><Svg><Herb x={lerp(x0, x1 - 118, t)} y={lerp(850, 702, t) - Math.sin(Math.PI * t) * 40} c={c} k={lerp(1, 0.92, t)} /></Svg>
      <div style={{position: 'absolute', left: x1 - 84, top: 618, opacity: clamp01(t * 2 - 1), color: C.text}}><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 38, color: c}}>{l}</div><div style={{fontFamily: MONO, fontSize: 28, color: C.dim}}>{ty}</div></div></React.Fragment>;
  };
  const bed = (x: number, w: number, cue: string, title: string, code: string, c: string, n: number) => {
    const lit = S.lin(cue, 12);
    return <div key={x} style={{opacity: S.lin('read', 12), color: C.text}}>
      <Svg>{Array.from({length: n}, (_, i) => <Herb key={i} x={x + 70 + i * (w - 140) / (n - 1)} y={862} c={c} k={0.82} o={0.45 + 0.4 * lit} />)}
        <path d={`M${x + 14},862 q${w / 2 - 14},-34 ${w - 28},0 Z`} fill="#3d2a18" /><rect x={x} y={860} width={w} height={96} rx={8} fill="#7a5530" stroke={lit > 0.5 ? c : '#4a3018'} strokeWidth={lit > 0.5 ? 5 : 3} /></Svg>
      <div style={{position: 'absolute', left: x, top: 868, width: w, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 32, color: '#fff3d6'}}>{title}<div style={{fontFamily: MONO, fontWeight: 600, fontSize: 27}}>{code}</div></div>
    </div>;
  };
  return (
    <>
      <H color={O}>Typed directly: find the parts</H>
      <CodeAt x={100} y={225} s={26} code={c56} at="q" dur={80} hls={[{k: 'read', lines: [1, 5], until: 'logic'}, {k: 'logic', lines: [2, 3, 4], until: 'prog'}, {k: 'prog', lines: [6], until: 'rt'}, {k: 'rt', lines: [7], until: 'rf'}, {k: 'rf', lines: [8], until: 'bang'}, {k: 'bang', lines: [9]}]} />
      {bed(100, 780, 'logic', 'logic', 'mod_theory … th_export', '#8fb8ff', 8)}{bed(1000, 820, 'prog', 'program', 'mod_export_intf', O, 8)}
      {sprig('ge', 2, 420, 300, '>=', 'lsymbol', '#8fb8ff')}{sprig('rt', 2, 1160, 730, 'ref', 'itysymbol', O)}{sprig('rf', 2, 1400, 1160, 'ref', 'rsymbol', O)}{sprig('bang', 2, 1640, 1590, '!', 'rsymbol', O)}
      <Def at="read" d={6} x={1400} y={240} w={420} word="module" c={O}>program parts plus a theory of its logical parts</Def>
      <Illus x={1600} y={972} at="read" />
    </>
  );
};

// ================================================================ S0507 Litmus strips taking colour
const c57 = CARDS.S0507;
type LN = {id: string; x: number; y: number; w: number; t: string; c: string; cue?: string; d?: number; ty?: string};
const FN: LN[] = [
  {id: 'f2', x: 960, y: 40, w: 190, t: 'f2 ()', c: '#f2a24b', cue: 'cfun', ty: 'unit -> int'},
  {id: 'let', x: 620, y: 140, w: 240, t: 'let x = … in', c: '#b08cff', cue: 'let', ty: 'int'},
  {id: 'post', x: 1300, y: 140, w: 230, t: 'result >= 0', c: '#ff8fa3', cue: 'piece', ty: 'formula'},
  {id: 'ref', x: 360, y: 250, w: 150, t: 'ref …', c: '#3fd6c6', cue: 'app', ty: 'ref int'},
  {id: 'bang', x: 880, y: 250, w: 110, t: '!x', c: '#5b9dff', cue: 'get', ty: 'int'},
  {id: 'c42', x: 360, y: 360, w: 110, t: '42', c: '#ffcf5c', cue: 'c42', ty: 'int'},
];
const FE = [['f2', 'let'], ['f2', 'post'], ['let', 'ref'], ['let', 'bang'], ['ref', 'c42']];
const TX = 100, TY = 566;
export const S0507: React.FC = () => {
  const S = useS();
  const nd = (id: string) => FN.find(n => n.id === id)!;
  const sat = S.ease('vc', 36, 4);
  return (
    <>
      <H color={O}>Typed directly: build and close</H>
      <CodeAt x={100} y={225} s={24} code={c57[1]} tag="corrected" at="q" dur={50} out="let" hls={[{k: 'piece', lines: [3, 4, 5], until: 'c42'}, {k: 'c42', lines: [6], until: 'app'}, {k: 'app', lines: [7]}]} />
      <CodeAt x={100} y={225} s={24} code={c57[2]} at="let" d={6} dur={12} out="mod" hls={[{k: 'let', d: 6, lines: [1], until: 'get'}, {k: 'get', lines: [2], until: 'cfun'}, {k: 'cfun', lines: [4, 5, 6, 7]}]} />
      <CodeAt x={100} y={225} s={24} code={c57[3]} tag="corrected" at="mod" d={6} dur={20} hls={[{k: 'mod', d: 6, lines: [2, 3, 4], until: 'vc'}, {k: 'vc', lines: [5], until: 'split'}, {k: 'split', lines: [7]}]}>
        <Tok line={6} col={colOf(c57[3], 6, 'List.rev')} len={8} s={24} head at="split" c={W.proved} />
      </CodeAt>
      <CodeAt x={1340} y={225} s={27} w={480} code={c57[0]} lang="whyml" at="q" d={6} dur={20} />
      {/* the function's tree: grey until every part carries a type */}
      <Fx x={TX} y={TY} w={1500} h={410} effects={[saturation({amount: sat})]}>
        <svg width={1500} height={410} style={{position: 'absolute', left: 0, top: 0}}>{FE.map(([a, b]) => <line key={a + b} x1={nd(a).x} y1={nd(a).y} x2={nd(b).x} y2={nd(b).y} stroke={nd(b).c} strokeWidth={5} />)}</svg>
        {FN.map(n => <div key={n.id} style={{position: 'absolute', left: n.x - n.w / 2, top: n.y - 30, width: n.w, height: 60, boxSizing: 'border-box', borderRadius: 30, background: n.c, border: '3px solid #0e1428', textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 28, lineHeight: '52px', color: '#10162c'}}>{n.t}</div>)}
      </Fx>
      {/* litmus strips */}
      {FN.map(n => { const t = S.ease(n.cue!, 16, 4); return <div key={n.id} style={{position: 'absolute', left: TX + n.x + n.w / 2 + 4, top: TY + n.y - 22, height: 44, width: Math.max(80, n.ty!.length * 17 + 26), background: mix('#e9e6dc', n.c, t), borderRadius: '0 6px 6px 0', border: '2px solid #7a745f', borderLeft: 'none', boxSizing: 'border-box', textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 26, lineHeight: '38px', color: rgba('#14182a', t), opacity: S.lin('q', 12, 10)}}>{n.ty}</div>; })}
      <div style={{position: 'absolute', left: 1270, top: 880, width: 300, height: 58, boxSizing: 'border-box', background: mix('#e9e6dc', '#4fb37a', S.ease('vc', 18, 24)), borderRadius: 6, border: '2px solid #7a745f', textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 32, lineHeight: '52px', color: rgba('#0e1c14', S.lin('vc', 12, 24)), opacity: S.lin('mod', 12)}}>f2'vc</div>
      <Lb at="vc" d={26} x={1220} y={944} w={400} center s={26} c={C.dim}>the generated condition</Lb>
      <Lb at="piece" x={100} y={980} s={26} c={C.dim}>a blank strip: no type yet; a coloured one: typed</Lb>
      <Illus x={1600} y={984} at="q" d={10} />
    </>
  );
};

// ================================================================ S0508 A cuckoo clock
const c58 = CARDS.S0508;
export const S0508: React.FC = () => {
  const S = useS();
  const op = S.ease('after', 12), out = S.sp('after', 8, {damping: 11});
  const sw = Math.sin(S.f / 14) * 12;
  const CX = 1470;
  return (
    <>
      <H color={O}>A hook for inferred invariants</H>
      <CodeAt x={100} y={225} s={28} w={690} code={c58[0]} lang="whyml" at="q" dur={40}>
        <Tok line={0} col={colOf(c58[0], 0, '[@infer]')} len={8} s={28} at="attr" c={W.ghost} />
      </CodeAt>
      <CodeAt x={100} y={566} s={27} w={880} code={c58[1]} tag="corrected" at="attr" dur={40} hls={[{k: 'attr', lines: [1, 2], until: 'hook'}, {k: 'hook', lines: [4, 5, 6]}]} />
      <Svg>
        <g opacity={S.lin('q', 14)}>
          {/* pendulum */}
          <g transform={`rotate(${sw} ${CX} 730)`}><line x1={CX} y1={730} x2={CX} y2={905} stroke="#c9a56a" strokeWidth={8} /><circle cx={CX} cy={915} r={36} fill="#d9a441" stroke="#6f5119" strokeWidth={5} /></g>
          <rect x={CX - 170} y={410} width={340} height={330} rx={10} fill="#7a4a28" stroke="#3f2411" strokeWidth={6} />
          <polygon points={`${CX - 230},430 ${CX},250 ${CX + 230},430`} fill="#4f2e17" stroke="#2e1a0c" strokeWidth={6} />
          <circle cx={CX} cy={610} r={92} fill="#f1ead8" stroke="#3f2411" strokeWidth={8} />
          {Array.from({length: 12}, (_, i) => <line key={i} x1={CX} y1={532} x2={CX} y2={546} stroke="#3f2411" strokeWidth={5} transform={`rotate(${i * 30} ${CX} 610)`} />)}
          <line x1={CX} y1={610} x2={CX} y2={552} stroke="#26221a" strokeWidth={7} strokeLinecap="round" /><line x1={CX} y1={610} x2={CX + 34} y2={636} stroke="#26221a" strokeWidth={8} strokeLinecap="round" />
          <rect x={CX - 52} y={382} width={104} height={96} rx={6} fill="#1d120a" />
          {/* cuckoo */}
          <rect x={CX - 52} y={382} width={lerp(52, 10, op)} height={96} fill="#a8683a" stroke="#3f2411" strokeWidth={4} /><rect x={CX + 52 - lerp(52, 10, op)} y={382} width={lerp(52, 10, op)} height={96} fill="#a8683a" stroke="#3f2411" strokeWidth={4} />
          {op > 0 ? <g transform={`translate(${-out * 16},${out * 8}) scale(${0.7 + 0.5 * out})`} style={{transformOrigin: `${CX}px 436px`}}><ellipse cx={CX} cy={442} rx={30} ry={24} fill="#5b9dff" /><circle cx={CX - 24} cy={420} r={17} fill="#7fb2ff" /><circle cx={CX - 29} cy={417} r={3.5} fill="#10162c" /><polygon points={`${CX - 38},418 ${CX - 62},424 ${CX - 38},428`} fill="#ffcf5c" /></g> : null}
        </g>
        {S.on('hook') ? <Arrow x1={984} y1={800} x2={CX - 76} y2={466} at="hook" d={4} color={O} w={5} bend={-110} /> : null}
      </Svg>
      <Lb at="q" d={10} x={CX - 130} y={958} w={260} center s={30} wt={700} c="#e7c489">typing</Lb>
      {S.on('after', 8) ? <div style={{position: 'absolute', left: 1000, top: 244, width: 350, opacity: S.lin('after', 10, 10), color: INK}}>
        <div style={{boxSizing: 'border-box', padding: '14px 18px', background: PAPER, borderRadius: 8, boxShadow: '0 10px 22px rgba(0,0,0,0.5)', fontFamily: FONT, fontWeight: 700, fontSize: 29, lineHeight: 1.35, textAlign: 'center', color: INK}}>while loop<br />↔ <span style={{fontFamily: MONO}}>x &lt;= 100</span></div></div> : null}
      <In at="debug" x={100} y={886} from="up"><Code lang="ocaml" size={26} code="Debug.set_flag Infer_loop.print_inferred_invs" /></In>
      <Lb at="debug" d={12} x={128} y={968} s={24} mono c={rgba('#9eabd0', 0.75)} wt={500}>Infer_cfg.infer_print_ai_result   Infer_cfg.infer_print_cfg</Lb>
      <Illus x={1610} y={236} at="q" />
    </>
  );
};

// ================================================================ S0601 A pair of binoculars
const c61 = CARDS.S0601;
const BN = {cx: 1496, cy: 606, r: 294};
export const S0601: React.FC = () => {
  const S = useS();
  const foc = S.ease('loc', 24), blur = S.ease('notd', 24);
  const turn = S.lin('trace', 60) * 220;
  const D = 2 * BN.r;
  const lab = (x: number, y: number, t: string, fs = 54) => <div key={t} style={{position: 'absolute', left: BN.r + x - 130, top: BN.r + y - 44, width: 260, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: fs, color: C.text}}>{t}</div>;
  return (
    <>
      <H color={R}>Name it, place it</H>
      <SigRow i={5} />
      <CodeAt x={100} y={225} s={26} code={c61[0]} at="q" dur={50} hls={[{k: 'trace', lines: [1, 2, 5], until: 'loc'}, {k: 'loc', lines: [4], until: 'ann'}]} />
      <CodeAt x={100} y={510} s={26} code={c61[1]} tag="corrected" at="notd" dur={40} hls={[{k: 'ann', lines: [5, 6, 7]}]} />
      <div style={{opacity: S.lin('q', 14), color: C.text}}>
        <Svg>
          {/* the second barrel, off the right edge, and the bridge with its focus wheel */}
          <circle cx={BN.cx + 646} cy={BN.cy} r={BN.r + 34} fill="#20242f" stroke="#0a0c12" strokeWidth={6} /><rect x={BN.cx + 250} y={BN.cy - 250} width={180} height={70} rx={14} fill="#2b303e" stroke="#0a0c12" strokeWidth={5} />
          <circle cx={BN.cx} cy={BN.cy} r={BN.r + 34} fill="#20242f" stroke="#0a0c12" strokeWidth={6} /><circle cx={BN.cx} cy={BN.cy} r={BN.r + 6} fill="#3b4254" />
          {/* focus wheel */}
          <g><rect x={1766} y={326} width={110} height={54} rx={10} fill="#3b4254" stroke="#0a0c12" strokeWidth={4} />{Array.from({length: 9}, (_, i) => { const x = 1770 + ((i * 13 + turn) % 104); return <line key={i} x1={x} y1={332} x2={x} y2={374} stroke="#8d96aa" strokeWidth={4} />; })}</g>
        </Svg>
        <div style={{position: 'absolute', left: BN.cx - BN.r, top: BN.cy - BN.r, width: D, height: D, clipPath: 'circle(50%)', color: C.text}}>
          <Fx x={0} y={0} w={D} h={D} effects={[radialProgressiveBlur({center: [0.5, 0.5], width: 1, height: 1, start: 0.3, startBlur: 3 * (1 - foc), endBlur: 3 + 30 * blur})]}>
            <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle, #2c4470, #14203c)'}} />
            {lab(0, 8, 'A', 110)}{lab(-196, -62, 'B')}{lab(196, -50, 'i')}{lab(-164, 188, 'tmp')}
          </Fx>
        </div>
      </div>
      <Lb at="loc" d={8} x={BN.cx - 200} y={BN.cy + 74} w={400} center mono s={34} c={C.gold} wt={700}>my_A · line 28</Lb>
      <Lb at="notd" d={10} x={BN.cx - 60} y={BN.cy + 166} w={260} center s={28} c={C.text} wt={700}>no location: not displayed</Lb>
      {/* the goal, at the top of the field */}
      <Lb at="notd" d={30} x={BN.cx - 220} y={BN.cy - 236} w={440} center mono s={36} wt={700}>A -&gt; A /\ B</Lb>
      <In at="ann" d={4} x={BN.cx - 220} y={BN.cy - 182} w={440} from="pop"><div style={{textAlign: 'center', color: C.text}}><span style={{display: 'inline-block', padding: '6px 16px', borderRadius: 8, background: '#163a3a', border: `2.5px solid ${W.ghost}`, fontFamily: MONO, fontWeight: 700, fontSize: 27, color: W.ghost}}>[@vc:annotation] line 42</span></div></In>
      <Lb at="ann" d={24} x={100} y={872} w={980} s={28} c={C.dim} wt={500}>The counterexample transformations then copy each variable to that line.</Lb>
      <Def at="trace" x={100} y={928} w={980} word="model_trace" mono c={R}>an attribute: the name to show the variable by</Def>
      <Illus x={1600} y={970} at="q" />
    </>
  );
};

// ================================================================ S0602 A gold pan
const c62 = CARDS.S0602[0];
const STEPS = ['Pinterp.mk_rac', 'Check_ce.models_from_rac', 'Check_ce.best_rac_result', 'print_model_classification'];
export const S0602: React.FC = () => {
  const S = useS();
  const CX = 1420, CY = 780;
  const wash = S.ease('pick', 44, 4);
  const spin = S.on('models') ? Math.sin((S.f - S.at('models')) / 8) * 8 * (1 - 0.8 * S.lin('pick', 40, 30)) : 0;
  const peb = (i: number, x: number, y: number, full: boolean) => {
    const t = S.ease('models', 16, i * 6); if (t <= 0) return null;
    const g = full ? 0 : wash;
    const px = CX + x + spin * (1 + i * 0.4) + g * (i === 0 ? -290 : 290), py = CY + y - 20 - Math.sin(Math.PI * g) * 110 + g * 130;
    return <g key={i} transform={`translate(${lerp(px, CX, full ? wash : 0)},${lerp(py, CY - 10, full ? wash : 0)})`} opacity={t * (1 - clamp01(g * 2.2 - 1.2))}>
      <path d="M-92,6 C-96,-40 -40,-50 4,-48 C56,-48 98,-30 92,10 C86,44 40,50 -6,48 C-56,48 -88,40 -92,6 Z" fill={full ? '#e8b93e' : '#8d96aa'} stroke="#2a2013" strokeWidth={4} /><text y={-1} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={29} fill={INK}>model {i + 1}</text><text y={28} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={25} fill={INK}>{full ? 'values' : 'empty'}</text></g>;
  };
  return (
    <>
      <H color={R}>Reading and checking a model</H>
      <CodeAt x={100} y={225} s={25} code={c62} tag="corrected" at="q" dur={60} hls={[{k: 'models', lines: [4], until: 'pick'}, {k: 'pick', lines: [3, 4], until: 'json'}, {k: 'json', lines: [5], until: 'chk'}]} />
      <Svg><g opacity={S.lin('q', 14)}>
        <ellipse cx={CX} cy={CY + 6} rx={370} ry={150} fill="#59627a" stroke="#2b3350" strokeWidth={6} /><ellipse cx={CX} cy={CY} rx={340} ry={126} fill="#39415a" /><ellipse cx={CX + spin} cy={CY + 6} rx={284} ry={92} fill="#3c7fae" opacity={0.75} />
        {[0, 1].map(k => <ellipse key={k} cx={CX + spin * 2} cy={CY + 6} rx={210 - k * 80} ry={66 - k * 24} fill="none" stroke="#8fcbe8" strokeWidth={4} strokeDasharray="90 60" strokeDashoffset={S.f * 2} opacity={0.6 * (1 - S.lin('chk', 20))} />)}
        {peb(0, -170, -10, false)}{peb(2, 150, -24, false)}{peb(1, -6, 34, true)}
      </g></Svg>
      <In at="best" d={4} x={CX - 130} y={CY - 150} w={260} from="pop"><div style={{textAlign: 'center', color: C.text}}><span style={{display: 'inline-block', padding: '6px 22px', borderRadius: 8, background: PAPER, color: INK, fontFamily: FONT, fontWeight: 800, fontSize: 30, boxShadow: '0 6px 14px rgba(0,0,0,0.5)'}}>classified</span></div></In>
      <Def at="q" d={8} x={100} y={544} w={1010} word="counterexample model" c={R}>values, from the prover, that may break the goal</Def>
      {S.on('chk') ? <div style={{position: 'absolute', left: 100, top: 636, width: 860, color: C.text}}>
        {STEPS.map((t, i) => <div key={t} style={{opacity: S.lin(i < 3 ? 'chk' : 'chk', 10, 4 + i * 26), marginBottom: 12, display: 'flex', alignItems: 'center', gap: 18, color: C.text}}>
          <span style={{width: 46, height: 46, borderRadius: 23, background: i === 2 && S.on('best') ? C.gold : R, color: C.bg, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 28, lineHeight: '46px'}}>{i + 1}</span>
          <span style={{fontFamily: MONO, fontWeight: 600, fontSize: 31, color: i === 2 && S.on('best') ? C.gold : C.text}}>{t}</span></div>)}
        <div style={{position: 'absolute', left: 640, top: 246, fontFamily: FONT, fontStyle: 'italic', fontSize: 26, color: C.dim, whiteSpace: 'nowrap'}}>schematic: names only</div>
      </div> : null}
      <Illus x={1600} y={972} at="q" />
    </>
  );
};

// ================================================================ S0701 A fortune cookie with a new slip
const c71 = CARDS.S0701[0];
const MSG = 'expected function name must be a non-reserved uncapitalized identifier (token LIDENT_NQ), found "$0"';
export const S0701: React.FC = () => {
  const S = useS();
  const sl = S.ease('app', 40, 20), shut = S.ease('app', 16, 62), ex = S.lin('expl', 12);
  const cut = c71.split('\n').slice(0, 7).join('\n');
  const X = 1626, Y = 318;
  const half = (s: 1 | -1) => <g transform={`translate(${s * lerp(64, 4, shut)},0) rotate(${s * lerp(22, 0, shut)})`}><path d={`M0,-70 C${s * 120},-88 ${s * 176},-10 ${s * 140},62 C${s * 108},30 ${s * 50},30 0,74 Z`} fill="#dba356" stroke="#7a4f1c" strokeWidth={5} /><path d={`M${s * 14},-48 C${s * 80},-58 ${s * 124},-20 ${s * 120},20`} fill="none" stroke="#f0cd8c" strokeWidth={7} strokeLinecap="round" /></g>;
  return (
    <>
      <H color={W.proved}>A better syntax error</H>
      <In at="q" d={8} x={100} y={230} from="up"><Code lang="whyml" size={32} code="function let int : int" /></In>
      <Output at="bare" x={640} y={230} w={680} s={30} text="syntax error" o={1 - ex} />
      {ex > 0 ? <div style={{position: 'absolute', left: 640, top: 230, width: 680, boxSizing: 'border-box', padding: '16px 24px', borderRadius: 16, background: '#1c3a2c', border: `3px solid ${W.proved}`, fontFamily: FONT, fontWeight: 600, fontSize: 28, lineHeight: 1.35, color: C.text, opacity: ex}}>{MSG}</div> : null}
      <Svg><g transform={`translate(${X},${Y}) scale(0.84)`} opacity={S.lin('bare', 12)}>{half(-1)}{half(1)}</g></Svg>
      {/* the new message, written on a slip and slid into the cookie */}
      {S.on('app', 8) && shut < 1 ? <div style={{position: 'absolute', left: lerp(1130, X - 110, sl), top: lerp(560, Y - 22, sl), width: 220, height: 44, boxSizing: 'border-box', background: PAPER, border: '2px solid #b5ab90', borderRadius: 3, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 25, lineHeight: '38px', color: INK, opacity: S.lin('app', 8, 8) * (1 - clamp01(shut * 2 - 1))}}>new message</div> : null}
      <In at="men" x={100} y={420} from="up"><div style={{position: 'relative'}}>
        <Code lang="shell" size={25} w={1370} code={cut} tag="example output, paths shortened" hl={S.on('expl') ? [] : S.on('state') && !S.on('app') ? [4] : S.on('men') && !S.on('state') ? [1] : []} show={S.on('state') ? 1 : 2 / 7} />
        {S.on('state') ? <div style={{margin: '0 0 0 0', position: 'absolute', left: 0, top: 336, width: 1370, boxSizing: 'border-box', padding: '12px 26px', borderRadius: 16, border: `2px solid ${S.on('app') ? W.proved : W.codeEdge}`, background: S.on('app') ? '#14291f' : W.code, fontFamily: MONO, fontSize: 25, lineHeight: 1.38, color: S.on('app') ? '#bfeed2' : W.unknown, minHeight: 60}}>{S.on('app') ? MSG : c71.split('\n')[7]}</div> : null}
      </div></In>
      <div style={{position: 'absolute', left: 1500, top: 600, width: 320, height: 330, opacity: S.lin('app', 12), color: INK}}>
        <div style={{position: 'absolute', left: 40, right: 40, top: 0, height: 30, borderRadius: 8, background: '#a9793d', border: '2px solid #5e4020'}} /><div style={{position: 'absolute', left: 0, right: 0, top: 30, bottom: 0, borderRadius: '34px 34px 24px 24px', background: 'rgba(200,225,245,0.14)', border: '4px solid #b9d4ea', boxSizing: 'border-box'}} />
        <svg width={320} height={330} style={{position: 'absolute', left: 0, top: 0}}>{[[90, 270], [160, 280], [232, 268], [126, 226], [200, 222]].map(([x, y], i) => <path key={i} d={`M${x - 34},${y + 14} Q${x},${y - 40} ${x + 34},${y + 14} Q${x},${y - 4} ${x - 34},${y + 14} Z`} fill="#dba356" stroke="#7a4f1c" strokeWidth={3} />)}</svg>
        <div style={{position: 'absolute', left: 14, right: 14, top: 80, background: PAPER, borderRadius: 4, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 26, lineHeight: 1.3, padding: '10px 0', color: INK}}>handcrafted<br />.messages</div>
      </div>
      <Lb at="app" d={6} x={110} y={870} w={1300} s={28} c={C.dim} wt={500}>append the whole output to <M>handcrafted.messages</M>, with your message in place of the last line</Lb>
      <Illus x={1600} y={960} at="bare" />
    </>
  );
};

// ================================================================ S0702 Close: the bound book
export const S0702: React.FC = () => {
  const S = useS();
  const shut = S.ease('last', 22);
  const bh = 92, gap = lerp(14, 0, shut), x = 400, w = 1120, base = 900;
  const cue = ['l1', 'l2', 'l3', 'l4', 'l5', 'last'];
  const top = base - 6 * (bh + gap);
  return (
    <>
      <Svg><g opacity={S.lin('q', 12)}>
        <rect x={x - 40} y={base} width={w + 70} height={26} rx={8} fill="#2a6a48" />
        <g transform={`translate(0 ${lerp(-40, 0, shut)}) rotate(${lerp(-5, 0, shut)} ${x - 30} ${top})`}><rect x={x - 40} y={top - 26} width={w + 70} height={26} rx={8} fill="#2a6a48" /></g>
        <rect x={x - 40} y={top - 10} width={22} height={base - top + 20} rx={8} fill="#1f5238" />
        <line x1={x - 14} y1={top + 10} x2={x - 14} y2={base - 10} stroke="#fdf6df" strokeWidth={5} strokeDasharray="30 14" />
      </g></Svg>
      {SIGS.map((n, i) => {
        const y = base - (6 - i) * (bh + gap), lit = S.on(cue[i]) ? S.lin(cue[i], 10) : 0;
        return <div key={n} style={{position: 'absolute', left: x, top: y, width: w, height: bh - 4, boxSizing: 'border-box', borderLeft: `16px solid ${SIGC[i]}`, background: mix('#a29a85', '#f6efdc', lit), borderRadius: '4px 10px 10px 4px', display: 'flex', alignItems: 'center', gap: 26, paddingLeft: 28, fontFamily: FONT, fontWeight: 800, fontSize: 42, color: INK, opacity: S.lin('q', 12, i * 2), boxShadow: lit > 0 && shut < 1 ? `0 0 ${22 * lit}px ${rgba(SIGC[i], 0.55)}` : undefined}}>
          <span style={{fontFamily: MONO, color: mix(SIGC[i], '#26221a', 0.45)}}>{i + 1}</span>{n}</div>;
      })}
      <In at={0} x={0} y={948} w={1920} out="last" from="fade"><T s={54} w={700} center c={C.dim}>Why3 from the inside</T></In>
      {shut > 0 ? <div style={{position: 'absolute', left: 0, top: lerp(60, 110, shut), width: 1920, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 120, lineHeight: 1.1, color: C.text, opacity: shut}}>Why3 as a Library</div> : null}
    </>
  );
};
