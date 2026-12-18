// "Where patterns go": if let and its chain, and the new age.
import React, {useMemo} from 'react';
import {lut} from '@remotion/effects/lut';
import {C, FONT, H, useS, rgba} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom} from '../rustkit';
import {Fx, Illus, Lab} from '../motifs';
import {Tile} from '../template';
import {lerp, cl01, smooth, path, mono, CodeCard, L, CL, Swatch, Wire, mix} from '../world';
import {IF_LET, IF_LET_OUT, LET_CHAIN, LET_CHAIN_2021, IF_LET_FORM} from '../code';

/** A 17³ .cube LUT that pulls shadows and mid-tones toward violet #b39dff, by amount p (0..1). Highlights move least,
    so light text keeps its contrast. */
const violetLut = (p: number) => {
  const N = 17, out = ['TITLE "violet"', `LUT_3D_SIZE ${N}`, ''];
  const T = [0xb3 / 255, 0x9d / 255, 1];
  for (let b = 0; b < N; b++) for (let g = 0; g < N; g++) for (let r = 0; r < N; r++) {
    const c = [r / (N - 1), g / (N - 1), b / (N - 1)];
    const Lm = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
    const a = p * 0.62 * (1 - 0.65 * Lm);
    const lift = 0.1 * p * (1 - Lm);
    const o = c.map((v, i) => Math.min(1, v * (1 - a) + a * (T[i] * (Lm * 1.25 + 0.12)) + lift * T[i] * 0.6));
    out.push(o.map(v => v.toFixed(4)).join(' '));
  }
  return out.join('\n');
};

// ------------------------------------------------------------------ S0204 if let, else if, else if let
const SW = [
  {c: [C.red, C.gold, C.green, C.blue], label: 'your favourite', line: 4, code: 5, cue: 'fav'},
  {c: '#4fbf6a', label: 'green', line: 6, code: 7, cue: 'tue'},
  {c: '#9b6cff', label: 'purple', line: 9, code: 10, cue: 'purple'},
  {c: '#f08a3c', label: 'orange', line: 11, code: 12, cue: 'orange'},
  {c: '#4f8df5', label: 'blue', line: 14, code: 15, cue: 'blue'},
];
const CODE_X = 120, CODE_Y = 196, CS = 24;
export const IfLetCard: React.FC<{lines?: CL[]; rows?: number; hl?: {line: number; c: string; o: number}[]; s?: number; children?: React.ReactNode}> = ({lines, rows, hl = [], s = CS, children}) => {
  const g = rustGeom(CODE_X, CODE_Y, s);
  return (
    <CodeCard x={CODE_X} y={CODE_Y} s={s} w={Math.round(62 * 0.6 * s + 80)} lines={lines ?? L(IF_LET).map(t => ({t}))} rows={rows}>
      {hl.map((h, i) => h.o > 0 ? <div key={i} style={{position: 'absolute', left: 8, right: 8, top: g.lineTop(h.line) - CODE_Y + 1, height: g.lh - 2, borderRadius: 6, background: rgba(h.c, 0.16 * h.o), borderLeft: `5px solid ${rgba(h.c, h.o)}`}} /> : null)}
      {children}
    </CodeCard>
  );
};
export const S0204: React.FC = () => {
  const S = useS();
  const g = rustGeom(CODE_X, CODE_Y, CS);
  const SX = 1190, SY0 = 200, SDY = 110;
  // the walk: favourite and Tuesday go grey, Ok(age) then age > 30 light, purple is picked out
  const walkFav = S.ease('walk', 12), walkTue = S.ease('nottue', 12), okAge = S.ease('reads', 10), gt = S.ease('reads', 10, 34);
  const grey = [walkFav, walkTue, 0, gt, gt];
  const pick = [0, 0, gt, 0, 0];
  const hl = [
    {line: 4, c: walkFav > 0 ? C.slate : C.gold, o: S.on('walk') ? 1 - 0.4 * walkFav : S.ease('fav', 10) * (1 - S.lin('tue', 12))},
    {line: 6, c: walkTue > 0 ? C.slate : C.gold, o: S.on('nottue') ? 1 - 0.4 * walkTue : S.ease('tue', 10) * (1 - S.lin('age', 12))},
    {line: 8, c: C.gold, o: S.on('reads') ? okAge : S.ease('age', 10) * (1 - S.lin('purple', 12))},
    {line: 9, c: C.violet, o: S.on('reads', 34) ? gt : S.ease('purple', 10) * (1 - S.lin('orange', 10))},
    {line: 11, c: C.gold, o: S.ease('orange', 10) * (1 - S.lin('blue', 10))},
    {line: 14, c: C.gold, o: S.ease('blue', 10) * (1 - S.lin('diff', 12))},
    {line: 10, c: C.violet, o: S.ease('reads', 10, 44)},
  ];
  const wireP = (i: number) => S.on(SW[i].cue) ? S.ease(SW[i].cue, 14) * (1 - 0.7 * S.lin(i === 0 ? 'tue' : SW[Math.min(4, i + 1)].cue, 12) * (i === 4 ? 0 : 1)) : 0;
  // lut: the program's choice applied to the whole slide
  const grade = S.ease('using', 30, 6);
  const q = Math.round(grade * 20) / 20;
  const content = useMemo(() => violetLut(q), [q]);
  const fxOn = S.on('using', -2);
  const body = (<>
    {fxOn ? <div style={{position: 'absolute', inset: 0, background: '#16181d', opacity: cl01(grade * 3)}} /> : null}
    <H at="iflet">if let, else if, else if let</H>
    {S.on('prog') ? <div style={{opacity: S.ease('prog', 12)}}><IfLetCard hl={hl} /></div> : null}
    {!S.on('prog') ? <RustCard code={IF_LET_FORM} x={CODE_X} y={CODE_Y} s={30} at="iflet" out="prog" /> : null}
    {!S.on('prog') ? <Illus x={CODE_X} y={CODE_Y + 300} t="illustration" o={S.lin('iflet', 10) * (1 - S.lin('prog', 8))} /> : null}
    {S.on('chain') && !S.on('prog') ? <Lab x={CODE_X} y={CODE_Y + 360} s={32} c={C.dim} o={S.ease('chain', 10)}>…and chained with ordinary conditions</Lab> : null}
    {SW.map((sw, i) => S.on(sw.cue) ? <React.Fragment key={i}>
      <Wire x1={CODE_X + 980} y1={g.lineY(sw.line)} x2={SX - 6} y2={SY0 + i * SDY + 42} c={i === 2 && pick[2] > 0 ? '#9b6cff' : C.gold} p={wireP(i) + pick[i]} o={0.9 - 0.5 * grey[i]} />
      <Swatch x={SX} y={SY0 + i * SDY} c={sw.c} label={sw.label} grey={grey[i]} pick={pick[i]} o={S.ease(sw.cue, 12)} w={370} />
    </React.Fragment> : null)}
    {S.on('diff') ? <Lab x={SX} y={SY0 + 5 * SDY + 6} w={640} s={28} c={C.dim} o={S.ease('diff', 12) * (1 - S.lin('walk', 10))}>three conditions, three different values</Lab> : null}
    <TerminalCard x={SX} y={800} s={26} at="using" d={-24} cmdAt="using" lines={[{t: IF_LET_OUT, at: 'using', d: 4}]} />
  </>);
  return fxOn ? <Fx x={0} y={0} w={1920} h={1080} effects={grade > 0 ? [lut({content})] : []}>{body}</Fx> : body;
};

// ------------------------------------------------------------------ S0205 A new age
/** A pennant on a short staff, the height of one code line, naming a variable and what it holds. */
const Flag: React.FC<{x: number; y: number; t: string; c: string; lit: number; o?: number; hidden?: number; h?: number}> = ({x, y, t, c, lit, o = 1, hidden = 0, h = 32}) => {
  const fs = h * 0.7, w = t.length * 0.6 * fs + 34;
  const col = mix(mix('#5b6372', c, 0.35 + 0.65 * lit), '#3a404d', hidden * 0.7);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w + 12, height: h, opacity: o}}>
      <div style={{position: 'absolute', left: 0, top: -4, width: 4, height: h + 8, borderRadius: 2, background: '#8a8f99'}} />
      <svg width={w + 12} height={h} style={{position: 'absolute', left: 4, top: 0}}><path d={`M0,1 L${w},1 L${w - 10},${h / 2} L${w},${h - 1} L0,${h - 1} Z`} fill={col} opacity={0.95} /></svg>
      <div style={{position: 'absolute', left: 12, top: 0, height: h, lineHeight: `${h}px`, fontFamily: mono, fontSize: fs, fontWeight: 700, color: lit > 0.5 && hidden < 0.5 ? '#16181d' : C.text, whiteSpace: 'pre'}}>{t}</div>
      {lit > 0 && hidden < 0.5 ? <div style={{position: 'absolute', left: 4, top: 1, width: w, height: h - 2, boxShadow: `0 0 ${20 * lit}px ${rgba(c, 0.6 * lit)}`, borderRadius: 3}} /> : null}
    </div>
  );
};
export const S0205: React.FC = () => {
  const S = useS();
  const CS = 22, CW = Math.round(62 * 0.6 * CS + 80);
  const g = rustGeom(CODE_X, CODE_Y, CS);
  const base = L(IF_LET);
  // drop the last else: lines 14..16 lifted away, line 14 becomes the closing brace
  const dr = S.ease('drop', 22), cls = smooth((S.f - S.at('drop') - 12) / 14);
  const lines: CL[] = base.map((t, i) => i === 14 ? {t: dr > 0.5 ? '}' : t, o: dr > 0.5 ? 1 : 1 - dr * 2} : i > 14 ? {t, o: 1 - dr, dx: 120 * dr, dy: -0.5 * dr} : {t});
  const lifted = base.slice(14, 17);
  // the block: a bracket in the left margin from line 8's { to its }
  const bTop = g.lineTop(8) + 4, bBot = g.lineTop(14) + g.lh - 4;
  // a cursor walks the code; above the block it sees the outer age, inside it the inner one
  const cur = path(S.f, [[S.at('shadows'), 1.6], [S.at('shadows', 30), 2], [S.at('shadows', 60), 5], [S.at('shadows', 90), 8], [S.at('shadows', 120), 10.5], [S.at('hidden', 40), 12]]);
  const curOn = S.on('shadows') && !S.on('join', 10);
  const inBlock = cur >= 8 && cur <= 14;
  const inner = S.on('new') ? (curOn ? (inBlock ? 1 : 0.25) : S.on('join', 10) ? 0.3 : 1) : 0;
  const outerLit = curOn ? (inBlock ? 0.15 : 1) : S.on('shadows') ? 0.15 : 1;
  const hid = S.ease('hidden', 14) * (S.on('join', 10) ? 1 - S.lin('join', 12, 10) : 1);
  // the let chain, on the right
  const JX = 1030, JY = 250, js = 26, jg = rustGeom(JX, JY, js);
  const chain = L(LET_CHAIN)[0];
  const scopeA = lerp(chain.length - 1, chain.indexOf('&&'), S.ease('from', 24));
  const ed = S.on('older') && !S.on('older', 96) ? 2021 : 2024;
  const red = S.on('older') ? S.ease('older', 8, 8) * (1 - S.lin('older', 10, 96)) : 0;
  const demoO = S.ease('join', 12) * (1 - S.lin('check', 14));
  // nothing matches: a value runs down the chain and out of the bottom
  const nv = S.at('nothing');
  const ny = lerp(g.lineY(4) - 40, CODE_Y + 44 + 15 * 37 + 140, cl01((S.f - nv) / 60));
  return (<>
    <H at="look">A new age</H>
    <IfLetCard s={CS} lines={lines} rows={17 - 2 * cls} hl={[
      {line: 8, c: C.gold, o: S.ease('look', 10) * (S.on('drop') ? 1 - S.lin('drop', 10) : 1)},
      {line: 9, c: C.violet, o: S.ease('test', 10) * (1 - S.lin('join', 10))},
      {line: 2, c: C.teal, o: S.on('new') ? 0.6 * (1 - S.lin('join', 10)) : 0},
    ]} />
    {/* flags for the two ages */}
    {S.on('new') && !S.on('join', 14) ? <>
      <Flag x={g.colX(39) + 14} y={g.lineTop(2) + 1} t="age = Ok(34)" c={C.teal} lit={outerLit} hidden={hid} o={S.ease('new', 12) * (1 - S.lin('join', 14))} />
      <Flag x={g.colX(30) + 14} y={g.lineTop(8) + 1} t="age = 34" c={C.gold} lit={inner} o={S.ease('new', 12, 10) * (1 - S.lin('join', 14))} />
    </> : null}
    {S.on('hidden') && hid > 0 ? <Lab x={g.colX(39) + 14 + 230} y={g.lineTop(2) + 2} s={24} c={C.dim} o={hid}>hidden</Lab> : null}
    {/* the block's bracket */}
    {S.on('new') ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('new', 12) * (S.on('drop') ? 1 - S.lin('drop', 10) : 1)}}>
      <path d={`M${CODE_X - 8},${bTop} H${CODE_X - 26} V${bBot} H${CODE_X - 8}`} fill="none" stroke={C.gold} strokeWidth={S.on('only') ? 4 + 4 * Math.sin(Math.PI * cl01((S.f - S.at('only')) / 20)) : 4} strokeLinejoin="round" />
    </svg> : null}
    {curOn ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <path d={`M${CODE_X + CW + 22},${g.lineY(0) + cur * g.lh} l-20,-12 v24 Z`} fill={C.text} />
    </svg> : null}
    {/* the let chain: the new age begins at the && */}
    {demoO > 0 ? <div style={{position: 'absolute', inset: 0, opacity: demoO}}>
      <CodeCard x={JX} y={JY} s={js} lines={[{t: chain, red}]} />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={`M${jg.colX(scopeA)},${JY + 44 + 39 + 14} H${jg.colX(chain.length) + 4}`} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
        <path d={`M${jg.colX(scopeA)},${JY + 44 + 39 + 4} v20`} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
      </svg>
      <Lab x={jg.colX(scopeA) - 10} y={JY + 118} s={26} c={C.gold}>the new age exists from here</Lab>
      <Illus x={JX} y={JY - 40} t="for example" />
      <div style={{position: 'absolute', left: JX + 470, top: JY - 46, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: ed === 2021 ? C.red : C.green, border: `2px solid ${ed === 2021 ? C.red : C.green}`, borderRadius: 8, padding: '2px 10px',
        transform: `rotateX(${S.on('older') ? Math.abs(Math.sin(Math.PI * cl01((S.f - S.at('older')) / 10))) * 80 + Math.abs(Math.sin(Math.PI * cl01((S.f - S.at('older', 96)) / 10))) * 80 : 0}deg)`}}>edition {ed}</div>
      <CompilerMessage text={LET_CHAIN_2021} x={JX} y={JY + 180} s={22} at="older" d={10} out={S.at('older', 96)} />
    </div> : null}
    {/* the last else lifted away, with its blue swatch */}
    {S.on('drop') && dr < 1 ? <div style={{position: 'absolute', left: CODE_X + 32 + 260 * dr, top: g.lineTop(14) - 90 * dr, opacity: 1 - dr}}>
      <div style={{fontFamily: mono, fontSize: CS, lineHeight: `${g.lh}px`, whiteSpace: 'pre', color: C.text}}>{lifted.join('\n')}</div>
      <Swatch x={560} y={-10} c="#4f8df5" label="blue" w={220} />
    </div> : null}
    {S.on('nothing') && S.f < nv + 64 ? <Tile x={88} y={ny} v="?" s={0.6} lift={0.6} o={1 - cl01((S.f - nv - 50) / 12)} /> : null}
    {S.on('nothing', 30) ? <TerminalCard x={JX} y={680} s={26} at="nothing" d={30} cmdAt="nothing" lines={[]} rows={2} w={520} /> : null}
    {S.on('nothing', 60) ? <Lab x={JX} y={850} s={30} c={C.dim} o={S.lin('nothing', 12, 60)}>nothing printed, no warning</Lab> : null}
  </>);
};
