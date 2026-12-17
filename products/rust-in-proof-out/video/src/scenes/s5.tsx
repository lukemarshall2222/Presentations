// Scenes for section 5: Step 3: a Lean project
import React from 'react';
import {glow} from '@remotion/effects/glow';
import {C, FONT, MONO, H, Svg, rgba, useS, interpolate, CL} from '../kit';
import {Fx, Illus} from '../fx';
import {P, monoStack} from '../palette';
import {Route, Term, Lab, LangCard, MiniCard, Paper, tok, clamp01, lerp, qpt, routeX, ROUTE_Y} from '../motifs';

type K = string | number;
// ---------------------------------------------------------------- the project tree, in two inks
type Kind = 'root' | 'cfg' | 'dir' | 'gen' | 'ext' | 'yours';
export const TREE: {g: string; n: string; k: Kind}[] = [
  {g: '', n: 'proofs/', k: 'root'},
  {g: '├── ', n: 'lakefile.lean', k: 'cfg'},
  {g: '├── ', n: 'lean-toolchain', k: 'cfg'},
  {g: '├── ', n: 'MyCrate.lean', k: 'cfg'},
  {g: '└── ', n: 'MyCrate/', k: 'dir'},
  {g: '    ├── ', n: 'Code/', k: 'dir'},
  {g: '    │   ├── ', n: 'Types.lean', k: 'gen'},
  {g: '    │   ├── ', n: 'Funs.lean', k: 'gen'},
  {g: '    │   ├── ', n: 'FunsExternal.lean', k: 'ext'},
  {g: '    │   └── ', n: 'TypesExternal.lean', k: 'ext'},
  {g: '    ├── ', n: 'Spec/', k: 'dir'},
  {g: '    │   └── ', n: 'Basic.lean', k: 'yours'},
  {g: '    └── ', n: 'Properties/', k: 'dir'},
  {g: '        └── ', n: 'Basic.lean', k: 'yours'},
];
export const TROW = 46, TS = 28;
const inkOf = (k: Kind) => k === 'cfg' ? C.slate : k === 'gen' ? C.blue : k === 'ext' ? rgba(C.gold, 0.6) : k === 'yours' ? C.gold : C.text;
/** The project tree. at[i]: key a row appears on (default: shown). type[i]: rows typed letter by letter. lit: rows lit. ticks: rows with ✓ from a key. */
export const Tree: React.FC<{x: number; y: number; sc?: number; at?: (K | undefined)[]; type?: number[]; lit?: number[]; litAt?: K; ticks?: number[]; tickAt?: K; pen?: number[]; o?: number; style?: React.CSSProperties; cut?: number; cutO?: number}> =
  ({x, y, sc = 1, at, type = [], lit = [], litAt, ticks = [], tickAt, pen = [], o = 1, style, cut, cutO = 0}) => {
    const S = useS();
    const lp = litAt !== undefined && S.on(litAt) ? S.lin(litAt, 10) : 0;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: 720, height: TREE.length * TROW, transform: `scale(${sc})`, transformOrigin: '0 0', opacity: o, ...style}}>
        {TREE.map((r, i) => {
          const k = at ? at[i] : undefined;
          if (at && (k === undefined || !S.on(k))) return null;
          if (cut !== undefined && i >= cut && cutO <= 0) return null;
          const p = (k !== undefined ? S.ease(k, 12) : 1) * (cut !== undefined && i >= cut ? cutO : 1);
          const typed = type.includes(i) && k !== undefined ? Math.ceil(r.n.length * S.lin(k, r.n.length * 1.5)) : r.n.length;
          const isLit = lit.includes(i) ? lp : 0;
          const tk = ticks.includes(i) && tickAt !== undefined && S.on(tickAt) ? S.sp(tickAt, ticks.indexOf(i) * 4) : 0;
          const pp = pen.includes(i) && k !== undefined ? S.ease(k, 18, 8) : 0;
          const nameW = r.n.length * 0.6 * TS;
          return (
            <div key={i} style={{position: 'absolute', left: 0, top: i * TROW, height: TROW, display: 'flex', alignItems: 'center', opacity: p, whiteSpace: 'pre', fontFamily: monoStack(MONO), fontSize: TS}}>
              <span style={{color: rgba(C.dim, 0.7), fontWeight: 500}}>{r.g}</span>
              <span style={{position: 'relative', color: inkOf(r.k), fontWeight: r.k === 'gen' ? 500 : 700, background: isLit ? rgba(C.gold, 0.18 * isLit) : undefined, outline: isLit ? `2px solid ${rgba(C.gold, isLit)}` : undefined, borderRadius: 6, padding: '0 4px'}}>
                {r.n.slice(0, typed)}
                {pp > 0 ? <svg width={nameW + 10} height={14} style={{position: 'absolute', left: 2, top: TS * 1.15, overflow: 'visible'}}>
                  <path d={`M2,6 C${nameW * 0.3},2 ${nameW * 0.6},11 ${nameW + 4},5`} fill="none" stroke={C.gold} strokeWidth={3} strokeLinecap="round" pathLength={1} strokeDasharray={`${pp} 1`} />
                </svg> : null}
              </span>
              {tk > 0 ? <span style={{marginLeft: 14, fontFamily: FONT, fontWeight: 900, fontSize: TS * 1.1, color: C.green, opacity: Math.min(1, tk * 1.5), display: 'inline-block', transform: `scale(${0.5 + 0.5 * tk})`}}>✓</span> : null}
            </div>
          );
        })}
      </div>
    );
  };

// ================================================================ F13 Step 3: the project folder
export const F13: React.FC = () => {
  const S = useS();
  const TX = 140, TY = 236;
  const ry = (i: number) => TY + i * TROW + TROW / 2;
  const atRows: (K | undefined)[] = ['4.40s', '6.80s', '9.44s', '13.44s', '18.32s', '18.32s', S.at('18.32s') + 6, S.at('18.32s') + 20, S.at('18.32s') + 30, S.at('18.32s') + 34, '23.44s', '23.44s', '26.20s', '26.20s'];
  const fan = S.ease('15.76s', 18) * (1 - S.lin('18.32s', 14));
  const NX = 900;
  return (
    <>
      <H at={0}>Step 3: a Lean project</H>
      <Route lit={[{i: 0, at: 0}, {i: 1, at: 0}, {i: 2, at: '0.40s'}]} />
      <Tree x={TX} y={TY} at={atRows} type={[6, 7]} pen={[11, 13]} />
      {fan > 0 ? (
        <Svg>
          {[5, 9, 12].map((r, k) => {
            const x0 = TX + 16 * 0.6 * TS + 20, y0 = ry(3);
            return <path key={r} d={`M${x0},${y0} C${x0 + 140},${y0} ${700},${ry(r) - 60} ${700},${ry(r)}`} fill="none" stroke={C.slate} strokeWidth={2.5} strokeDasharray="5 8" pathLength={1} opacity={fan * 0.8} />;
          })}
        </Svg>
      ) : null}
      <Lab x={NX} y={ry(1) - 19} at="6.80s" d={6} s={30} c={C.slate}>how to build</Lab>
      <Lab x={NX} y={ry(2) - 19} at="9.44s" d={6} s={30} c={C.slate}>which Lean</Lab>
      <Lab x={NX} y={ry(3) - 19} at="13.44s" d={6} s={30} c={C.slate}>imports everything</Lab>
      {S.on('20.00s') ? (
        <>
          <Svg><path d={`M${NX - 30},${ry(6) - 16} L${NX - 18},${ry(6) - 16} L${NX - 18},${ry(7) + 16} L${NX - 30},${ry(7) + 16}`} fill="none" stroke={C.blue} strokeWidth={3} opacity={S.lin('20.00s', 10)} /></Svg>
          <div style={{position: 'absolute', left: NX, top: ry(6) + 2, opacity: S.lin('20.00s', 10)}}>
            <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.bg, background: C.blue, borderRadius: 8, padding: '3px 14px'}}>written by Aeneas</span>
          </div>
        </>
      ) : null}
      <Lab x={NX} y={ry(11) - 19} at="23.44s" d={10} s={30} c={C.gold}>your specifications</Lab>
      <Lab x={NX} y={ry(13) - 19} at="26.20s" d={10} s={30} c={C.gold}>your proofs</Lab>
      {/* key to the inks */}
      {S.on('20.00s') ? (
        <div style={{position: 'absolute', left: 1400, top: 300, opacity: S.lin('20.00s', 12, 6), fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, lineHeight: 2}}>
          <div><span style={{display: 'inline-block', width: 26, height: 6, background: C.slate, borderRadius: 3, marginRight: 12, verticalAlign: 'middle'}} />configuration</div>
          <div><span style={{display: 'inline-block', width: 26, height: 6, background: C.blue, borderRadius: 3, marginRight: 12, verticalAlign: 'middle'}} />generated by Aeneas</div>
          {S.on('23.44s') ? <div><span style={{display: 'inline-block', width: 26, height: 6, background: C.gold, borderRadius: 3, marginRight: 12, verticalAlign: 'middle'}} />yours</div> : null}
        </div>
      ) : null}
    </>
  );
};

// ================================================================ F14 Toolchain and lakefile: a carbon copy
const LAKE = `import Lake
open Lake DSL

require aeneas from "/path/to/aeneas/backends/lean"

package «my-crate» {}

@[default_target]
lean_lib «MyCrate»`;
const TCLINE = 'leanprover/lean4:v4.…';
const TCBox: React.FC<{x: number; y: number; name: string; o?: number; border?: string; nameC?: string; bg?: string}> = ({x, y, name, o = 1, border = rgba(C.slate, 0.6), nameC = C.dim, bg = P.panel}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 470, height: 110, opacity: o, boxSizing: 'border-box', borderRadius: 12, background: bg, border: `2.5px solid ${border}`, padding: '10px 20px'}}>
    <div style={{fontFamily: monoStack(MONO), fontSize: 20, fontWeight: 600, color: nameC, whiteSpace: 'nowrap'}}>{name}</div>
    <div style={{fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700, color: C.text, marginTop: 10}}>{TCLINE}</div>
  </div>
);
export const F14: React.FC = () => {
  const S = useS();
  const shrink = S.ease('1.36s', 22);
  // copy: slides right, then down over the library's line
  const cp1 = S.ease('3.84s', 20), cp2 = S.ease('11.00s', 22);
  const cx = lerp(100, 590, cp1), cy = lerp(270, 440, cp2);
  const crisp = S.on('11.00s', 22) ? S.lin('11.00s', 10, 22) : 0;
  const LKX = 1090, LKY = 250, ls = 22;
  const req = tok(ls, 3, 0, 51);
  const reqY = LKY + req.y + req.h / 2;
  const path = S.ease('16.24s', 18);
  const FOLD = [1560, 720];
  const into: [number, number] = [380, 680];
  const chips: [string, string, string][] = [['20.88s', 'U32', C.slate], ['22.16s', 'Result', C.slate], ['23.04s', 'the tactics', C.teal]];
  return (
    <>
      <H at={0}>Toolchain and lakefile</H>
      <Tree x={lerp(140, 100, shrink)} y={lerp(236, 650, shrink)} sc={lerp(1, 0.85, shrink)} lit={[1, 2]} litAt="1.36s" cut={5} cutO={1 - shrink} />
      {/* the carbon copy */}
      {S.on('s1') ? <TCBox x={100} y={270} name="aeneas/backends/lean/lean-toolchain" o={S.lin('s1', 10)} /> : null}
      {S.on('7.68s') ? <TCBox x={590} y={440} name="Aeneas library: built with" o={S.lin('7.68s', 10)} border={crisp > 0 ? rgba(C.green, 0.4 + 0.6 * crisp) : rgba(C.slate, 0.6)} /> : null}
      {S.on('3.84s') ? (
        <div style={{position: 'absolute', left: cx, top: cy, width: 470, height: 110, opacity: (1 - 0.85 * crisp)}}>
          <TCBox x={0} y={0} name="proofs/lean-toolchain" bg={rgba(C.blue, 0.1)} border={rgba(C.blue, 0.8)} nameC={C.blue} o={cp2 > 0.3 ? 1 - clamp01((cp2 - 0.3) * 2) * 0.4 : 1} />
        </div>
      ) : null}
      {S.on('s1') ? <Illus x={100} y={392} t="illustration" at="s1" d={10} /> : null}
      <Lab x={590} y={566} at="11.00s" d={24} s={30} c={C.green}>same Lean as the Aeneas library</Lab>
      {/* the lakefile */}
      {S.on('s2') ? (
        <div style={{position: 'absolute', left: LKX, top: LKY, opacity: Math.min(1, S.sp('s2') * 1.5)}}>
          <LangCard x={0} y={0} w={720} lang="lean" code={LAKE} s={ls} file="lakefile.lean" hl={[{at: '14.24s', a: 4, b: 4, c: C.gold}]} />
        </div>
      ) : null}
      <Svg>
        {path > 0 ? <path d={`M${LKX + 712},${reqY} C${1840},${reqY + 60} ${1700},${FOLD[1] - 60} ${FOLD[0] + 40},${FOLD[1] - 14}`} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="4 9" pathLength={1} style={{strokeDasharray: undefined}} opacity={path} /> : null}
        {S.on('17.96s') ? <path d={`M${FOLD[0] - 30},${FOLD[1] + 30} Q${1000},${820} ${into[0]},${into[1]}`} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="4 9" opacity={S.lin('17.96s', 12)} /> : null}
      </Svg>
      {S.on('16.24s') ? (
        <div style={{position: 'absolute', left: FOLD[0] - 10, top: FOLD[1] - 30, opacity: path}}>
          <svg width={90} height={66}><path d="M4,12 L32,12 L40,4 L86,4 L86,62 L4,62 Z" fill={rgba(C.violet, 0.2)} stroke={C.violet} strokeWidth={3} strokeLinejoin="round" /></svg>
          <div style={{position: 'absolute', left: -120, top: 74, width: 330, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 24, fontWeight: 600, color: C.violet}}>aeneas/backends/lean</div>
        </div>
      ) : null}
      {chips.map(([k, t, c], i) => {
        if (!S.on(k)) return null;
        const p = S.ease(k, 20);
        const end: [number, number] = [into[0] + 40 + i * 150 + (i === 2 ? 30 : 0), into[1] + 60];
        const pt = p < 1 ? qpt([FOLD[0] - 30, FOLD[1] + 30], [1000, 820], end, p) : end;
        return <div key={t} style={{position: 'absolute', left: pt[0], top: pt[1] - 22, fontFamily: c === C.teal ? FONT : monoStack(MONO), fontSize: 30, fontWeight: 700, color: c, background: P.panel, border: `2.5px solid ${c}`, borderRadius: 999, padding: '2px 16px', whiteSpace: 'nowrap', transform: 'translateX(-10%)'}}>{t}</div>;
      })}
    </>
  );
};

// ================================================================ F15 Templates: a tear-off pad, your copy left alone
const Stub: React.FC<{fill?: number; text?: string; w?: number}> = ({fill = 0, text, w = 260}) => (
  <div style={{display: 'flex', alignItems: 'center', height: 50, gap: 12}}>
    <div style={{width: 60, height: 12, borderRadius: 6, background: rgba(C.slate, 0.3)}} />
    {fill > 0 ? (text ? <span style={{fontFamily: monoStack(MONO), fontSize: 28, fontWeight: 600, color: C.gold, opacity: fill}}>{text}</span>
      : <div style={{width: w * fill, height: 14, borderRadius: 7, background: rgba(C.gold, 0.75)}} />)
      : <span style={{fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 700, color: C.gold, border: `2px dashed ${rgba(C.gold, 0.6)}`, borderRadius: 6, padding: '0 10px'}}>[ … ]</span>}
  </div>
);
const Sheet: React.FC<{name: string; fills?: number[]; texts?: (string | undefined)[]; dashed?: boolean; nameN?: number; mine?: boolean}> = ({name, fills = [0, 0, 0], texts = [], dashed = true, nameN, mine}) => (
  <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', borderRadius: 14, background: C.panel, border: `2.5px ${dashed ? 'dashed' : 'solid'} ${rgba(C.gold, mine ? 0.9 : 0.5)}`, padding: '18px 26px', boxShadow: '0 10px 30px rgba(0,0,0,0.35)'}}>
    <div style={{fontFamily: monoStack(MONO), fontSize: 28, fontWeight: 700, color: mine ? C.gold : rgba(C.gold, 0.75), whiteSpace: 'nowrap'}}>{nameN === undefined ? name : name.slice(0, nameN)}</div>
    <div style={{marginTop: 14}}>{fills.map((f, i) => <Stub key={i} fill={f} text={texts[i]} />)}</div>
  </div>
);
export const F15: React.FC = () => {
  const S = useS();
  const PX = 100, PY = 280, PW = 640, PH = 270, CX = 1060;
  const peel = S.ease('2.00s', 22);
  const NAME = 'FunsExternal_Template.lean';
  // drop '_Template' letter by letter: keep 'FunsExternal' + remaining tail
  const drop = Math.round(9 * S.lin('3.96s', 22));
  const nm = (base: string) => { const i = base.indexOf('_Template'); return base.slice(0, i) + base.slice(i + drop); };
  const sweepX = S.on('8.40s') ? interpolate(S.f, [S.at('8.40s'), S.at('10.72s'), S.at('12.08s')], [40, 780, 930], CL) : -100;
  const sweepO = S.on('8.40s') ? Math.min(S.lin('8.40s', 8), 1 - S.lin('12.08s', 20, 10)) : 0;
  const tear = S.ease('10.72s', 22);
  const f1 = S.lin('15.44s', 14), t1 = S.on('17.00s');
  const f2 = S.lin('18.00s', 14), f3 = S.lin('20.24s', 8);
  const fills = [t1 ? 1 : f1, f2, f3];
  const texts = [t1 ? '-- your model of it' : undefined];
  const row2 = 0.55;
  return (
    <>
      <H at={0}>Templates: copy, then fill in</H>
      {/* the pad */}
      {S.on('0.48s') ? (
        <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, opacity: Math.min(1, S.sp('0.48s') * 1.5)}}>
          {[3, 2, 1].map(k => <div key={k} style={{position: 'absolute', left: k * 9, top: k * 9, width: PW, height: PH, borderRadius: 14, border: `2px dashed ${rgba(C.gold, 0.25)}`, background: C.panel}} />)}
          <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH}}><Sheet name={NAME} /></div>
          {tear < 1 ? <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, transform: `translate(${tear * -60}px, ${tear * 260}px) rotate(${-tear * 18}deg)`, transformOrigin: '100% 0', opacity: 1 - tear}}><Sheet name={NAME} /></div> : null}
        </div>
      ) : null}
      <Lab x={PX} y={PY + PH + 30} at="10.72s" d={10} s={26} c={C.dim}>a fresh template, every run</Lab>
      {/* your copy */}
      {S.on('2.00s') ? (
        <div style={{position: 'absolute', left: lerp(PX, CX, peel), top: PY - 30 * Math.sin(peel * Math.PI), width: PW, height: PH, transform: `rotate(${Math.sin(peel * Math.PI) * 3}deg)`}}>
          <Sheet name={NAME} nameN={undefined} dashed={false} mine={drop >= 9} fills={fills} texts={texts} />
          <div style={{position: 'absolute', left: 26, top: 18, width: PW - 52, height: 40, background: C.panel}} />
          <div style={{position: 'absolute', left: 26, top: 18, fontFamily: monoStack(MONO), fontSize: 28, fontWeight: 700, color: drop >= 9 ? C.gold : rgba(C.gold, 0.75), whiteSpace: 'nowrap'}}>{nm(NAME)}</div>
        </div>
      ) : null}
      {S.on('15.44s') ? <Illus x={CX + PW - 170} y={PY - 46} t="for example" at="15.44s" /> : null}
      <Lab x={CX} y={PY + PH + 30} at="13.24s" s={30} c={C.green}>left alone</Lab>
      <Lab x={CX + 200} y={PY + PH + 30} at="18.96s" s={26} c={C.dim}><span style={{color: C.gold}}>†</span> what Aeneas couldn't translate</Lab>
      {/* the second, dim row: TypesExternal */}
      {S.on('2.00s') ? (
        <>
          {[PX, lerp(PX, CX, peel)].map((x, k) => (
            <div key={k} style={{position: 'absolute', left: x, top: 700, width: 460, height: 80, opacity: 0.5 * S.lin('2.00s', 12, 6), boxSizing: 'border-box', borderRadius: 12, background: C.panel, border: `2px ${k === 0 ? 'dashed' : 'solid'} ${rgba(C.gold, 0.5)}`, display: 'flex', alignItems: 'center', paddingLeft: 22}}>
              <span style={{fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 700, color: C.gold, whiteSpace: 'nowrap'}}>{k === 0 ? 'TypesExternal_Template.lean' : nm('TypesExternal_Template.lean')}</span>
            </div>
          ))}
          <Svg><line x1={PX + 490} y1={740} x2={CX - 30} y2={740} stroke={rgba(C.dim, 0.4)} strokeWidth={3} strokeDasharray="6 8" /></Svg>
        </>
      ) : null}
      <Svg><line x1={PX + PW + 40} y1={PY + PH / 2} x2={lerp(PX + PW + 40, CX - 30, peel)} y2={PY + PH / 2} stroke={rgba(C.gold, 0.5)} strokeWidth={3} strokeDasharray="6 8" opacity={S.on('2.00s') ? 1 : 0} /><text x={PX + PW + 60} y={PY + PH / 2 - 16} fill={C.dim} fontFamily={MONO} fontSize={24} opacity={S.lin('3.96s', 10)}>cp</text></Svg>
      {/* the aeneas run mark sweeping across */}
      {sweepO > 0 ? (
        <div style={{position: 'absolute', left: sweepX - 10, top: 250, width: 20, height: 680, opacity: sweepO}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 20, height: 680, borderRadius: 10, background: `linear-gradient(90deg, transparent, ${rgba(C.blue, 0.7)}, transparent)`}} />
          <div style={{position: 'absolute', left: -50, top: -40, width: 120, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.blue}}>aeneas</div>
        </div>
      ) : null}
    </>
  );
};

// ================================================================ F16 Build once, before proving: the dependencies lit warm
export const F16: React.FC = () => {
  const S = useS();
  const DX = 100, DY = 620, N = 6, BW = 112, GAP = 24, DW = N * BW + (N - 1) * GAP + 40, DH = 130;
  const k0 = S.at('13.04s'), k1 = S.at('15.68s');
  const gOn = S.on('13.04s') && !S.on(S.at('15.70s'));
  const env = interpolate(S.f, [k0, k0 + 10, k1 - 4, S.at('15.70s')], [0, 1, 1, 0], CL);
  const long = S.on('18.04s');
  const lc = S.ease('18.04s', 26, 14);
  const mx = routeX(3) - 34, my = ROUTE_Y - 70;
  return (
    <>
      <H at={0}>Build once, before proving</H>
      <Route lit={[{i: 0, at: 0}, {i: 1, at: 0}, {i: 2, at: 0}]} once="2.56s" />
      {S.on('s1') ? <Term x={100} y={260} w={820} s={30} o={Math.min(1, S.sp('s1') * 1.5)} lines={[
        {p: '~/proofs $', t: 'lake build', at: '5.60s', dur: 10},
        {t: '✓ build succeeded', at: '7.28s', c: C.green, instant: true},
      ]} /> : null}
      {S.on('9.28s') ? (
        <>
          <div style={{position: 'absolute', left: 100, top: 470, width: 320, height: 84, opacity: S.lin('9.28s', 10), boxSizing: 'border-box', borderRadius: 14, border: `2.5px solid ${C.violet}`, background: rgba(C.violet, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>Aeneas library</div>
          <div style={{position: 'absolute', left: 560, top: 470, width: 320, height: 84, opacity: S.lin('9.28s', 10, 6), boxSizing: 'border-box', borderRadius: 14, border: `2.5px solid ${C.blue}`, background: rgba(C.blue, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.blue}}>MyCrate/Code</div>
          <Svg><line x1={420} y1={512} x2={420 + 140 * S.ease('9.28s', 12, 8)} y2={512} stroke={C.slate} strokeWidth={3} /></Svg>
        </>
      ) : null}
      <Tree x={1300} y={270} sc={0.85} ticks={[1, 2]} tickAt="11.76s" cut={5} />
      {/* the dependency row behind the Aeneas library */}
      {S.on('13.04s') ? (
        <>
          <Svg>{Array.from({length: N}, (_, i) => <line key={i} x1={DX + 20 + i * (BW + GAP) + BW / 2} y1={DY + 20} x2={260} y2={554} stroke={rgba(C.slate, 0.35)} strokeWidth={2} opacity={S.lin('13.04s', 10)} />)}</Svg>
          <Fx x={DX} y={DY} w={DW} h={DH} effects={gOn ? [glow({radius: 22, intensity: 1.1 * env, threshold: 0.3, color: '#ffb766'})] : []}>
            {Array.from({length: N}, (_, i) => {
              const ki = k0 + (i * (k1 - k0)) / (N - 1);
              const l = S.f >= ki ? clamp01((S.f - ki) / 6) : 0;
              return <div key={i} style={{position: 'absolute', left: 20 + i * (BW + GAP), top: 20, width: BW, height: 80, borderRadius: 12, opacity: S.lin('13.04s', 8),
                background: l > 0 ? `rgba(255,${Math.round(lerp(120, 183, l))},${Math.round(lerp(80, 102, l))},${0.25 + 0.65 * l})` : rgba(C.slate, 0.15), border: `2.5px solid ${l > 0 ? '#ffc58a' : rgba(C.slate, 0.4)}`}} />;
            })}
          </Fx>
          <Illus x={DX} y={DY + DH + 6} t="dependencies, for example" at="13.04s" />
        </>
      ) : null}
      {/* the editor answers quickly */}
      {S.on('16.16s') ? (
        <div style={{position: 'absolute', left: 980, top: 600, display: 'flex', gap: 18, alignItems: 'center', opacity: S.lin('16.16s', 6)}}>
          <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>editor</span>
          <span style={{fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 700, color: C.text, background: P.panel, border: `2px solid ${C.teal}`, borderRadius: '16px 16px 16px 4px', padding: '4px 18px'}}>⊢ …</span>
          {S.on('16.16s', 5) ? <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.teal, opacity: S.lin('16.16s', 4, 5)}}>answered</span> : null}
        </div>
      ) : null}
      {/* the long build, compressed into the build-once mark */}
      {long && lc < 1 ? (
        <div style={{position: 'absolute', left: lerp(100, mx - 50, lc), top: lerp(800, my, lc), width: lerp(1300, 100, lc), opacity: Math.min(S.lin('18.04s', 6), 1 - clamp01((lc - 0.7) / 0.3))}}>
          <div style={{height: 26, borderRadius: 13, background: `linear-gradient(90deg, ${rgba(C.blue, 0.75)}, ${rgba(C.blue, 0.35)})`, border: `2px solid ${C.blue}`}} />
          {lc < 0.4 ? <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.blue, marginTop: 8, opacity: 1 - lc * 2.5}}>the long build</div> : null}
        </div>
      ) : null}
    </>
  );
};
void FONT; void Paper; void MiniCard; void Lab;
