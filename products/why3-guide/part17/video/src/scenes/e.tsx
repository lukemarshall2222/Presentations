// Chapter 5, first half: programs through the untyped parse tree.
import React from 'react';
import {dotGrid} from '@remotion/effects/dot-grid';
import {C, FONT, MONO, In, H, Svg, useS} from '../kit';
import {CARDS} from '../cards';
import {Fx, Illus, Code, W, CodeAt, Tok, colOf, Lb, Def, M, Output, Glyph, SigRow, SIGC, PAPER, INK, rgba, lerp, clamp01, mix, codeTop, interpolate, CL} from './_shared';
import {SPEC} from '../model';

const O = SIGC[4];
// ================================================================ S0501 A triptych
const PNL = {w: 520, h: 560, y: 250};
const TREE: {x: number; y: number; t: string; lv: number}[] = [{x: 260, y: 110, t: '=', lv: 0}, {x: 160, y: 220, t: '+', lv: 1}, {x: 370, y: 220, t: '4', lv: 1}, {x: 90, y: 330, t: '2', lv: 2}, {x: 230, y: 330, t: '2', lv: 2}];
const EDG = [[0, 1], [0, 2], [1, 3], [1, 4]];
const MiniTree: React.FC<{show: (lv: number) => number; c: string}> = ({show, c}) => (
  <svg width={520} height={400} style={{position: 'absolute', left: 0, top: 70}}>
    {EDG.map(([a, b]) => <line key={`${a}${b}`} x1={TREE[a].x} y1={TREE[a].y} x2={TREE[b].x} y2={TREE[b].y} stroke="#8a7f66" strokeWidth={4} opacity={Math.min(show(TREE[a].lv), show(TREE[b].lv))} />)}
    {TREE.map((n, i) => { const t = show(n.lv); return t <= 0 ? null : <g key={i} transform={`translate(${n.x},${n.y}) scale(${t})`}><circle r={36} fill={c} stroke={INK} strokeWidth={3} /><text y={13} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={38} fill={INK}>{n.t}</text></g>; })}
  </svg>
);
export const S0501: React.FC = () => {
  const S = useS();
  const open = S.ease('tree', 26), fold = S.ease('fold', 15);
  const ang = lerp(88, 10, open) + 80 * fold;
  const panel = (i: number, title: string, children: React.ReactNode) => {
    const x = 180 + i * PNL.w;
    const tr = i === 0 ? `perspective(2400px) rotateY(${ang}deg)` : i === 2 ? `perspective(2400px) rotateY(${-ang}deg)` : undefined;
    return (
      <div key={i} style={{position: 'absolute', left: x, top: PNL.y, width: PNL.w, height: PNL.h, transform: tr, transformOrigin: i === 0 ? '100% 50%' : '0 50%', opacity: ang > 82 && i !== 1 ? 0 : 1, background: '#efe6cf', border: '16px solid #8a6a42', borderRadius: 6, boxSizing: 'border-box', color: INK}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 14, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 32, color: INK, opacity: 1 - fold}}>{title}</div>
        <div style={{position: 'absolute', left: -16, top: -16, opacity: 1 - fold}}>{children}</div>
      </div>
    );
  };
  return (
    <>
      <H color={O}>Three ways to build a program</H>
      <SigRow i={4} />
      <div style={{opacity: S.lin('q', 14), color: C.text}}>
        {panel(1, 'parse tree, top down', <MiniTree c="#ffd59a" show={lv => S.ease('td', 14, 4 + lv * 14)} />)}
        {panel(0, 'parse tree, bottom up', <MiniTree c="#b7d3ff" show={lv => S.ease('bu', 14, 4 + (2 - lv) * 14)} />)}
        {panel(2, 'typed declarations', <div style={{position: 'absolute', left: 70, top: 124, width: 380, opacity: S.lin('ty', 12, 4)}}>
          {[['2 + 2 : int', '#c9ecd6'], ['4 : int', '#c9ecd6'], ['2 + 2 = 4 : formula', '#c9ecd6'], ['goal g', '#ffe3a1']].map(([t, c], i) => <div key={t} style={{margin: '0 0 16px', padding: '12px 0', textAlign: 'center', background: c, border: `3px solid ${INK}`, borderRadius: 10, fontFamily: MONO, fontWeight: 700, fontSize: 29, color: INK, opacity: S.lin('ty', 10, 6 + i * 9)}}>{t}</div>)}
        </div>)}
        {/* the closed frame */}
        {fold > 0.6 ? <div style={{position: 'absolute', left: 180 + PNL.w + 30, top: PNL.y + 190, width: PNL.w - 60, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 40, lineHeight: 1.35, color: INK, opacity: clamp01(fold * 2.5 - 1.5)}}>a typed module:<br />VCs, tasks, provers</div> : null}
      </div>
      <div style={{opacity: 1 - fold, color: C.text}}>
        <Svg><g opacity={S.lin('td', 12, 40)}><path d="M210,836 q0,20 24,20 l440,0 q20,0 20,18 q0,-18 20,-18 l440,0 q24,0 24,-20" fill="none" stroke={C.slate} strokeWidth={4} /></g></Svg>
        <Lb at="td" d={40} x={210} y={886} w={970} center s={34} wt={700}>then Why3 types it</Lb>
        {S.on('hard') ? <div style={{position: 'absolute', left: 430 + (1 - S.ease('hard', 24)) * -120, top: 928, opacity: S.lin('hard', 14), display: 'flex', alignItems: 'center', gap: 16, color: C.text}}>
          <svg width={110} height={70}><g fill="#8f9bb8"><circle cx={34} cy={44} r={22} /><circle cx={58} cy={30} r={26} /><circle cx={82} cy={44} r={20} /><rect x={30} y={44} width={54} height={22} rx={10} /></g></svg>
          <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim}}>errors surface during typing: harder to trace</span></div> : null}
        {S.on('easy') ? <div style={{position: 'absolute', left: 1240, top: 850, opacity: S.lin('easy', 8), color: C.text}}>
          <svg width={60} height={80} style={{position: 'absolute', left: 206, top: lerp(60, 0, S.ease('easy', 10))}}><polygon points="30,0 46,36 35,32 35,78 25,78 25,32 14,36" fill={W.proved} /></svg>
          <div style={{position: 'absolute', left: 0, top: 88, width: 480, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: W.proved}}>the misused function shows</div></div> : null}
      </div>
      <Illus x={1560} y={206} at="q" />
    </>
  );
};

// ================================================================ S0502 A cairn built stone by stone
const c52 = CARDS.S0502;
const Stone: React.FC<{x: number; y: number; w: number; h: number; t: string; c?: string; a: number; fs?: number; dx?: number}> = ({x, y, w, h, t, c = '#9aa2b3', a, fs = 40, dx = 0}) => a <= 0 ? null : (
  <g transform={`translate(${x + dx},${y - (1 - a) * 90})`} opacity={clamp01(a * 2)}>
    <path d={`M${w * 0.08},${h} C${-w * 0.05},${h * 0.7} ${-w * 0.02},${h * 0.2} ${w * 0.12},${h * 0.06} C${w * 0.4},${-h * 0.08} ${w * 0.7},${-h * 0.04} ${w * 0.9},${h * 0.08} C${w * 1.04},${h * 0.3} ${w * 1.03},${h * 0.75} ${w * 0.92},${h} Z`} fill={c} stroke="#3b4152" strokeWidth={4} />
    <text x={w / 2} y={h / 2 + fs * 0.34} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={fs} fill="#141824">{t}</text>
  </g>
);
export const S0502: React.FC = () => {
  const S = useS();
  const L = (d: number) => S.ease('leaves', 16, d), G = 940;
  const sw = S.on('mind', 20) ? interpolate(S.f - S.at('mind', 20), [0, 20, 70, 90], [0, 1, 1, 0], CL) : 0;
  const shL = sw * 420, shR = -sw * 420; // the two sides of = change places and back
  return (
    <>
      <H color={O}>Bottom up: a goal</H>
      <CodeAt x={100} y={225} s={25} code={c52[1]} tag="corrected" at="q" dur={80} hls={[{k: 'm1', lines: [3], until: 'leaves'}, {k: 'leaves', lines: [5, 6], until: 'term'}, {k: 'term', lines: [7, 8, 9, 10], until: 'decl'}, {k: 'decl', lines: [11], until: 'mod'}, {k: 'mod', lines: [12], until: 'mind'}]}>
        <Tok line={9} col={colOf(c52[1], 9, '[two_plus_two')} len={21} s={25} head at="mind" c={W.proved} />
      </CodeAt>
      <CodeAt x={1330} y={225} s={28} w={490} code={c52[0]} lang="whyml" at="m1" dur={20} />
      <Def at="mods" x={100} y={730} w={896} word="Ptree" mono c={O}>the untyped parse tree; <M>Ptree_helpers</M> gives the builders <M>ident</M>, <M>qualid</M>, <M>tconst</M>, <M>tapp</M></Def>
      <Svg>
        <ellipse cx={1430} cy={G + 8} rx={400} ry={26} fill="#34502e" opacity={S.lin('leaves', 12)} />
        <Stone x={1130} y={G - 74} w={150} h={74} t="2" a={L(0)} dx={shL} /><Stone x={1290} y={G - 74} w={150} h={74} t="2" a={L(8)} dx={shL} />
        <Stone x={1560} y={G - 152} w={170} h={152} t="4" a={L(16)} dx={shR} />
        <Stone x={1150} y={G - 150} w={270} h={74} t="+" a={S.ease('term', 16, 4)} dx={shL} c="#7fc9c0" />
        <Stone x={1150} y={G - 232} w={560} h={78} t="=" a={S.ease('term', 16, 30)} c="#e7c489" />
        <Stone x={1270} y={G - 316} w={320} h={82} t="goal g" a={S.ease('decl', 16, 4)} c="#c4b2ee" />
        {S.on('mod') ? <g opacity={S.lin('mod', 10)}><rect x={1424} y={G - 420} width={8} height={106} fill="#c9b48a" /><polygon points={`1432,${G - 420} 1556,${G - 392} 1432,${G - 362}`} fill={O} /><text x={1462} y={G - 382} fontFamily={MONO} fontWeight={700} fontSize={30} fill={INK}>M1</text></g> : null}
        <Stone x={1012} y={G + 10} w={210} h={54} t="use int.Int" fs={26} a={S.ease('mod', 14, 12)} c="#8fb8ff" />
      </Svg>
      {S.on('mind', 24) ? <div style={{position: 'absolute', left: 100, top: 850, display: 'flex', gap: 40, fontFamily: MONO, fontWeight: 700, fontSize: 36, color: C.text}}>
        <span style={{color: W.proved}}>[two_plus_two ; four]  2 + 2 = 4</span></div> : null}
      {S.on('mind', 44) ? <div style={{position: 'absolute', left: 100, top: 906, fontFamily: MONO, fontWeight: 700, fontSize: 36, color: W.invalid, opacity: S.lin('mind', 10, 44)}}>[four ; two_plus_two]  4 = 2 + 2</div> : null}
      <Illus x={1600} y={990} at="leaves" />
    </>
  );
};

// ================================================================ S0503 An abacus of ten rods
const c53 = CARDS.S0503;
export const S0503: React.FC = () => {
  const S = useS();
  const AX = 1346, AY = 225, RH = 60;
  const bead = (k: string, d: number) => S.ease(k, 18, d);
  const beads: Record<string, [number, string]> = {sp_pre: [bead('req', 4), O], sp_post: [bead('ens', 4), O], sp_writes: [bead('arr', 60), '#8fb8ff']};
  return (
    <>
      <H color={O}>Bottom up: a function</H>
      <CodeAt x={100} y={225} s={25} code={c53[1]} tag="regrouped" at="q" dur={50} out="ten" />
      <CodeAt x={100} y={225} s={24} code={c53[2]} tag="regrouped, shortened" at="ten" d={6} dur={30} hls={[{k: 'ten', lines: [2, 3, 4, 5], until: 'req'}, {k: 'req', lines: [2], until: 'ens'}, {k: 'ens', lines: [3], until: 'body'}, {k: 'body', lines: [7, 8, 9, 10], until: 'ref'}, {k: 'arr', d: 60, lines: [4], until: 'file'}, {k: 'file', lines: [12]}]} />
      <CodeAt x={100} y={722} s={26} w={478} code={c53[0]} lang="whyml" at="q" d={8} dur={24} hls={[{k: 'req', lines: [3], until: 'ens'}, {k: 'ens', lines: [4], until: 'body'}, {k: 'body', lines: [5], until: 'ref'}]} />
      {/* the abacus */}
      {S.on('ten') ? <div style={{opacity: S.lin('ten', 10), color: C.text}}>
        <div style={{position: 'absolute', left: AX, top: AY, width: 478, height: 10 * RH + 44, boxSizing: 'border-box', border: '14px solid #7a5530', borderRadius: 10, background: '#2a1d10'}} />
        {SPEC.map((n, i) => {
          const y = AY + 22 + i * RH + RH / 2, fl = i >= 7, b = beads[n];
          const lit = S.on('ten', 6 + i * 4);
          return <React.Fragment key={n}>
            <div style={{position: 'absolute', left: AX + 24, top: y - 18, fontFamily: MONO, fontSize: 26, fontWeight: 600, color: b && b[0] > 0.3 ? '#ffe3a1' : '#d9c9a4', opacity: lit ? 1 : 0}}>{n}</div>
            <div style={{position: 'absolute', left: AX + 196, top: y - 3, width: 266, height: 6, background: '#b9a27a'}} />
            {fl ? <div style={{position: 'absolute', left: AX + 278, top: y - 20, width: 100, textAlign: 'center', background: '#2a1d10', border: '2px solid #b9a27a', borderRadius: 8, fontFamily: MONO, fontSize: 26, lineHeight: '34px', color: W.kw, opacity: lit ? 1 : 0}}>false</div> : null}
            {b && b[0] > 0 ? <div style={{position: 'absolute', left: AX + lerp(420, 216, b[0]), top: y - 22, width: 36, height: 44, borderRadius: 18, background: b[1], border: '3px solid #1a1208', boxSizing: 'border-box'}} /> : null}
          </React.Fragment>;
        })}
      </div> : null}
      <Illus x={1612} y={886} at="ten" />
      <Lb at="arr" d={66} x={1346} y={930} w={478} s={26} c="#8fb8ff" wt={600}>light bead: the array example</Lb>
      {/* the other two examples */}
      <In at="ref" x={604} y={722} w={704} from="up"><div style={{boxSizing: 'border-box', padding: '10px 20px', borderRadius: 14, border: `2px solid ${W.codeEdge}`, background: W.code, fontFamily: MONO, fontSize: 24, lineHeight: 1.42, color: C.text, whiteSpace: 'pre'}}>
        <Wh t="let f() : int … = let x = ref 42 in !x" /><div style={{color: C.dim}}>{'qualid ["Ref";"ref"]   Ident.op_prefix "!"'}</div></div></In>
      <In at="arr" x={604} y={824} w={704} from="up"><div style={{boxSizing: 'border-box', padding: '10px 20px', borderRadius: 14, border: `2px solid ${W.codeEdge}`, background: W.code, fontFamily: MONO, fontSize: 24, lineHeight: 1.42, color: C.text, whiteSpace: 'pre'}}>
        <Wh t="let f (a:array int) : unit …" /><Wh t="  writes { a } … = a[0] <- 42" /><div style={{color: C.dim}}>{'Ident.op_get ""   Ident.op_set ""'}</div><div style={{color: '#8fb8ff'}}>{'sp_writes = [tvar (Qident id_a)]'}</div></div></In>
    </>
  );
};
/** One WhyML line painted like the series code card. */
const Wh: React.FC<{t: string}> = ({t}) => <div>{t.split(/(\blet\b|\bin\b|\bwrites\b|\brequires\b|\bensures\b|\bmodule\b|\buse\b|\bend\b|\b\d+\b)/).map((w, i) => {
  const c = /^(writes|requires|ensures)$/.test(w) ? W.spec : /^(let|in|module|use|end)$/.test(w) ? W.kw : /^\d+$/.test(w) ? W.num : undefined;
  return <span key={i} style={{color: c ?? C.text, fontWeight: c && c !== W.num ? 700 : 500}}>{w}</span>;
})}</div>;

// ================================================================ S0504 A zipper closing top to bottom
const c54 = CARDS.S0504;
const M5: [string, string][] = [['module M5', 'b1'], ['  use int.Int   use array.Array', 'b2'], ['  let f (a:array int) : unit', 'b3'], ['    requires { a.length >= 1 }', 'b4'], ['    writes   { a }', 'b5'], ['    ensures  { a[0] = 42 }', 'b6'], ['    = a[0] <- 42', 'b7'], ['end', 'b8']];
const IMP = `let mlw_file_I =
  I.begin_module "M6";
  I.use ~import:false ["int";"Int"];
  I.use ~import:false ["array";"Array"];
  I.begin_let "f" (one_binder ~pty:array_int_type "a");
  …
  I.add_pre pre;
  I.add_writes [tvar id_a];
  I.add_post post;
  I.add_body body;
  I.end_module ();
  I.get_mlw_file ()`;
export const S0504: React.FC = () => {
  const S = useS();
  const hl = [['b1', [3]], ['b2', [4, 5]], ['b3', [6]], ['b4', [7]], ['b5', [8]], ['b6', [9]], ['b7', [10]], ['b8', [11]], ['b9', [12]]] as [string, number[]][];
  const GX = 1130, GY = 712, RW = 34;
  let done = 0; M5.forEach(([, k], i) => { if (S.on(k)) done = i + S.ease(k, 12); });
  const zy = GY + 22 + Math.min(7.2, done) * RW;
  return (
    <>
      <H color={O}>Top down, with a builder</H>
      <CodeAt x={100} y={225} s={24} code={c54[1]} tag="regrouped" at="order" dur={50} out="imp" hls={hl.map(([k, l], i) => ({k, lines: l, until: i < 8 ? hl[i + 1][0] : 'state'}))}>
        {Array.from({length: 10}, (_, i) => <Tok key={i} line={i + 1} col={6} len={2} s={24} head at="state" d={i * 5} c={C.gold} />)}
      </CodeAt>
      <CodeAt x={100} y={225} s={24} w={1200} code={IMP} tag="shortened" at="imp" d={8} dur={26} />
      <In at="q" d={6} x={100} y={716} from="up"><Code lang="ocaml" size={24} code={c54[0]} title="names used in the builder" /></In>
      {/* the jacket */}
      <Svg>
        <g opacity={S.lin('order', 14)}>
          <path d={`M${GX + 40},${GY - 6} L${GX + 270},${GY - 6} L${GX + 330},${GY + 20} L${GX + 390},${GY - 6} L${GX + 640},${GY - 6} L${GX + 690},${GY + 60} L${GX + 670},${GY + 304} L${GX - 10},${GY + 304} L${GX - 30},${GY + 60} Z`} fill="#22305c" stroke={O} strokeWidth={5} strokeLinejoin="round" />
        </g>
        {S.on('order') ? <g opacity={S.lin('order', 14)}>
          {Array.from({length: 17}, (_, i) => { const y = GY + 22 + i * RW / 2; const shut = y < zy; return <g key={i}><rect x={GX + 560 + (shut ? -12 : -22)} y={y} width={14} height={8} fill={shut ? '#ffe3a1' : '#8d96aa'} /><rect x={GX + 560 + (shut ? -2 : 8)} y={y + 8} width={14} height={8} fill={shut ? '#ffe3a1' : '#8d96aa'} /></g>; })}
          <rect x={GX + 542} y={zy - 6} width={36} height={30} rx={7} fill="#e6ebf5" stroke="#39415a" strokeWidth={3} /><rect x={GX + 554} y={zy + 22} width={12} height={32} rx={5} fill="#c5ccdb" stroke="#39415a" strokeWidth={3} />
        </g> : null}
      </Svg>
      {M5.map(([t, k], i) => S.on(k) ? <div key={i} style={{position: 'absolute', left: GX + 26, top: GY + 18 + i * RW, fontFamily: MONO, fontSize: 25, lineHeight: `${RW}px`, whiteSpace: 'pre', color: C.text, opacity: S.lin(k, 8)}}><Wh t={t} /></div> : null)}
      <Illus x={1600} y={160} at="order" />
      <Lb at="imp" d={30} x={1330} y={300} w={480} s={30} c={C.text} wt={600}><M c={C.gold}>F</M>: each step returns the new state<br /><M c={C.gold}>I</M>: the builder keeps the state</Lb>
      <In at="warn" x={1330} y={420} w={490} from="up"><div style={{boxSizing: 'border-box', padding: '14px 20px', borderRadius: 12, border: `2px solid ${W.unknown}`, background: rgba(W.unknown, 0.12), fontFamily: FONT, fontSize: 30, lineHeight: 1.35, color: C.text}}><b style={{color: W.unknown}}>one module at a time</b><br />not thread-safe, not re-entrant</div></In>
    </>
  );
};

// ================================================================ S0505 A cinema seating chart
const c55 = CARDS.S0505[0];
const GR = {x: 800, y: 664, p: 34, cols: 30, rows: 8};
const TXT = ['module M2', '  let f (x:int) : int', '    requires { x=6 }', '    ensures { result=42 }', '   = x*7', 'end'];
const ERR = '(* unbound symbol … *)';
const NODES: [string, number, number][] = [['x', 1, 14], ['=', 1, 23], ['int', 2, 26], ['6', 3, 24], ['result', 4, 27], ['42', 6, 13], ['*', 7, 20], ['7', 8, 8]]; // name, seat line, seat column
export const S0505: React.FC = () => {
  const S = useS();
  const show = S.lin('pos', 14), seat = (r: number, c: number) => [GR.x + c * GR.p + GR.p / 2, GR.y + (r - 1) * GR.p + GR.p / 2];
  const W0 = GR.cols * GR.p, H0 = GR.rows * GR.p;
  const mk = S.ease('mark', 16, 6);
  const red = [7, 20];
  return (
    <>
      <H color={O}>Print it, type it, find the error</H>
      <CodeAt x={100} y={225} s={25} code={c55} at="pp" dur={60} hls={[{k: 'pp', lines: [1], until: 'ty'}, {k: 'ty', lines: [3], until: 'fail'}, {k: 'fail', lines: [4], until: 'mark'}, {k: 'mark', lines: [5, 6, 7, 8]}]} />
      <Def at="fail" x={1370} y={236} w={450} word="location" c={O}>a file, a line and a column range, attached to each node; errors are reported by location</Def>
      {S.on('pos') ? <>
        <Fx x={GR.x} y={GR.y} w={W0} h={H0} effects={[dotGrid({dotSize: 11, gridSize: GR.p})]}>
          <div style={{position: 'absolute', inset: 0, background: '#2c3866', opacity: Math.max(0.02, show * 0.75)}} />
        </Fx>
        <div style={{opacity: show, color: C.text}}>
          {Array.from({length: GR.rows}, (_, i) => <div key={i} style={{position: 'absolute', left: GR.x - 110, top: GR.y + i * GR.p, width: 96, textAlign: 'right', fontFamily: FONT, fontSize: 24, lineHeight: `${GR.p}px`, color: C.dim}}>line {i + 1}</div>)}
          <div style={{position: 'absolute', left: GR.x, top: GR.y - 36, width: W0, textAlign: 'center', fontFamily: FONT, fontSize: 24, color: C.dim}}>columns →</div>
          {[...TXT.slice(0, 4), ...(mk > 0 ? ['', TXT[4], TXT[5]] : [TXT[4], TXT[5]])].map((t, r) => <div key={r} style={{position: 'absolute', left: GR.x, top: GR.y + r * GR.p, height: GR.p}}>
            {[...t].map((ch, c) => ch === ' ' ? null : <span key={c} style={{position: 'absolute', left: c * GR.p, width: GR.p, textAlign: 'center', fontFamily: MONO, fontSize: 28, lineHeight: `${GR.p}px`, color: ch === '*' && mk > 0 ? W.invalid : rgba('#f1f4ff', 0.62), fontWeight: ch === '*' && mk > 0 ? 800 : 500}}>{ch}</span>)}</div>)}
          {mk > 0 ? <div style={{position: 'absolute', left: GR.x, top: GR.y + 4 * GR.p, height: GR.p, opacity: mk}}>{[...ERR].map((ch, c) => ch === ' ' ? null : <span key={c} style={{position: 'absolute', left: (c + 3) * GR.p, width: GR.p, textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, lineHeight: `${GR.p}px`, color: W.unknown}}>{ch}</span>)}</div> : null}
        </div>
      </> : null}
      {/* tree nodes pile on one seat, then take one each */}
      {S.on('dont') ? NODES.map(([n, r, c], i) => {
        const drop = S.ease('dont', 18, i * 4), go = S.ease('next', 24, i * 4);
        const p0 = [200 + (i % 4) * 120, 840 + Math.floor(i / 4) * 64], p1 = [GR.x + GR.p / 2 + (i % 3) * 5 - 4, GR.y + GR.p / 2 - i * 9 + 8], p2 = seat(r, c);
        const x = lerp(lerp(p0[0], p1[0], drop), p2[0], go), y = lerp(lerp(p0[1], p1[1], drop), p2[1], go);
        const hot = S.on('mark') && r === red[0] && c === red[1];
        const w = Math.max(40, n.length * 17 + 22);
        return <div key={n} style={{position: 'absolute', left: x - w / 2, top: y - 19, width: w, height: 38, boxSizing: 'border-box', borderRadius: 10, background: hot ? W.invalid : O, border: '2.5px solid #14182a', textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 25, lineHeight: '32px', color: hot ? '#fff' : '#1b1308', boxShadow: hot ? `0 0 26px ${W.invalid}` : undefined}}>{n}</div>;
      }) : null}
      <Lb at="dont" d={8} out="next" x={100} y={690} w={560} s={31} c={W.unknown} wt={700}>every node on one seat: <M c={W.unknown}>dummy_position</M></Lb>
      <Lb at="next" d={6} x={100} y={690} w={560} s={31} c={W.proved} wt={700}><M c={W.proved}>next_pos</M>: a seat of its own for every node</Lb>
      <Lb at="mark" d={6} x={100} y={800} w={560} s={31} c={W.invalid} wt={700}><M c={W.invalid}>with_marker</M>: the error, as a comment just before the node at that position</Lb>
      <Illus x={100} y={964} at="pos" />
    </>
  );
};
