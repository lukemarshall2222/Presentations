// Modules and namespaces: a fourth module joining the force graph; duotone, the project in module tones then namespace
// tones; one name stepping out of the Nat shelf (pause).
import React, {useMemo} from 'react';
import {duotone} from '@remotion/effects/duotone';
import {C, FONT, H, Svg, Ring, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, leanGeom, Info, Nope, paintLean} from '../lean';
import {Term} from '../term';
import {Fx, Illus, Lab, Question, useGapDim} from '../motifs';
import {mono, lerp, smooth, cl01} from '../world';
import {bakeGraph, GNode, GLink, nodeW} from '../graph';
import {SMILE, MAIN_SMILE, SMILE_OUT, LAKE_EXE_RAW, MODNAME_LINE, MODNAME_ERR, OPENNAT, TOFLOAT_CHECK, TOFLOAT_OUT, SUCC_ERR, inDir} from '../code';

// ------------------------------------------------------------------ S0501 A second module
const GB = {cx: 1450, cy: 560, w: 760, h: 560};
export const S0501: React.FC = () => {
  const S = useS();
  const A = S.at('add'), I = S.at('imports');
  // the graph from S0403, continued: settled with its two links, then Smile added and linked
  const frames = useMemo(() => bakeGraph({'Greeting.Basic': [-150, 120], Greeting: [60, -120], Main: [170, 140]}, [['Greeting', 'Greeting.Basic'], ['Main', 'Greeting']],
    [{f: A, add: 'Greeting.Smile'}, {f: I, link: ['Main', 'Greeting.Smile']}], Math.max(I + 200, S.dur + 2), 400, {w: GB.w, h: GB.h}, {'Greeting.Smile': [-200, -60]}), [A, I, S.dur]);
  const fr = frames[Math.max(0, Math.min(frames.length - 1, S.f))];
  const P = (id: string) => ({x: GB.cx + fr[id].x, y: GB.cy + fr[id].y});
  const has = !!fr['Greeting.Smile'];
  const ML = MAIN_SMILE.split('\n');
  const SC = {x: 70, y: 220, s: 24}, MC = {x: 70, y: 340, s: 24};
  const gm = leanGeom(MC.x, MC.y, MC.s, true);
  const hole = {x: gm.col(ML[6].indexOf('{happy}')), y: gm.line(7)};
  // "a big smile" travels Smile → Main → the {happy} hole
  const Pr = S.at('prints'), t = S.f - Pr;
  let wp: {x: number; y: number} | null = null;
  if (has && t >= 0 && t < 40) {
    const a = P('Greeting.Smile'), b = P('Main'), c = {x: hole.x + 10, y: hole.y + 2};
    wp = t < 16 ? {x: lerp(a.x, b.x, smooth(t / 16)), y: lerp(a.y, b.y, smooth(t / 16))} : {x: lerp(b.x, c.x, smooth((t - 16) / 24)), y: lerp(b.y, c.y, smooth((t - 16) / 24))};
  }
  const filled = S.f >= Pr + 40;
  const enter = S.ease('lib', 14);
  const smileIn = S.sp('add');
  return (<>
    <H at="lib" color={C.gold}>A second module</H>
    <LeanCard x={SC.x} y={SC.y} w={740} s={SC.s} title="Greeting/Smile.lean" at="add" lines={SMILE.split('\n')} hl={[{at: 'smile', a: 1, b: 1, c: C.gold, until: 'imports'}]} />
    <LeanCard x={MC.x} y={MC.y} w={740} s={MC.s} title="Main.lean" at="lib" d={8} lines={ML}
      hl={[{at: 'imports', a: 1, b: 2, c: C.blue, until: 'opens'}, {at: 'opens', a: 4, b: 4, c: C.violet, until: 'prints'}, {at: 'prints', a: 7, b: 7, c: C.gold}]} />
    {filled ? <div style={{position: 'absolute', left: hole.x - 4, top: hole.y + 2, height: gm.lh - 4, padding: '0 6px', borderRadius: 6, background: '#111318', border: `2px solid ${C.gold}`, fontFamily: mono, fontSize: MC.s, lineHeight: `${gm.lh - 8}px`, color: C.gold, transform: `scale(${S.sp(Pr + 40)})`}}>a big smile</div> : null}
    <Term x={70} y={720} w={740} s={26} at="imports" d={10} lines={[{t: inDir(LAKE_EXE_RAW), k: 'cmd', at: 'prints'}, {t: SMILE_OUT, at: 'prints', d: 50}]} rows={2} />
    {/* the graph */}
    <div style={{opacity: enter}}>
      <Svg>
        <GLink a={P('Greeting')} b={P('Greeting.Basic')} p={1} color={C.gold} />
        <GLink a={P('Main')} b={P('Greeting')} p={1} color={C.blue} />
        {has ? <GLink a={P('Main')} b={P('Greeting.Smile')} p={S.ease('imports', 14)} color={C.blue} /> : null}
      </Svg>
      <GNode {...P('Main')} w={nodeW('Main')} label="Main" color={C.blue} />
      <GNode {...P('Greeting')} w={nodeW('Greeting')} label="Greeting" color={C.gold} glow={S.ease('root', 12) * (1 - S.ease('add', 12))} />
      <GNode {...P('Greeting.Basic')} w={nodeW('Greeting.Basic')} label="Greeting.Basic" color={C.gold} />
      {has ? <GNode {...P('Greeting.Smile')} w={nodeW('Greeting.Smile')} label="Greeting.Smile" color={C.gold} o={Math.min(1, smileIn * 1.5)} scale={0.7 + 0.3 * smileIn} glow={S.ease('smile', 10) * (1 - S.ease('imports', 10))} /> : null}
    </div>
    {S.on('hier') ? <Lab x={GB.cx - GB.w / 2} y={GB.cy + GB.h / 2 - 6} w={GB.w} center s={24} c={C.dim} o={S.ease('hier', 12)}>modules: files, arranged in a hierarchy</Lab> : null}
    {S.on('root') ? <Lab x={GB.cx - GB.w / 2} y={GB.cy - GB.h / 2 - 20} w={GB.w} center s={24} c={C.gold} o={S.ease('root', 12) * (1 - S.ease('add', 12))}>the root file, named like the library</Lab> : null}
    {wp ? <div style={{position: 'absolute', left: wp.x - 80, top: wp.y - 22, padding: '4px 12px', borderRadius: 10, background: rgba(C.gold, 0.18), border: `2px solid ${C.gold}`, fontFamily: mono, fontSize: 24, fontWeight: 700, color: C.gold, whiteSpace: 'pre'}}>"a big smile"</div> : null}
  </>);
};

// ------------------------------------------------------------------ S0502 Modules aren't namespaces
type Emph = 'none' | 'files' | 'names';
const FILES = [
  {t: 'greeting/', d: 0, k: 'dir'}, {t: 'Main.lean', d: 1, k: 'f'}, {t: 'Greeting.lean', d: 1, k: 'f'}, {t: 'Greeting/', d: 1, k: 'dir'},
  {t: 'Basic.lean', d: 2, k: 'f'}, {t: 'Smile.lean', d: 2, k: 'f'},
];
const PW = 1720, PH = 460, ROW = 60;
const fileXY = (i: number) => ({x: 60 + FILES[i].d * 50, y: 90 + i * ROW});
const NAMES = {hello: {x: 1040, y: 190}, ns: {x: 960, y: 290}};
/** The project drawn once: folder tree left, names right, a line from each file to the names it defines. emph picks which
    side is drawn solid (it stands out under duotone) and which in outline (it recedes). */
const Picture: React.FC<{emph: Emph; cross?: number}> = ({emph, cross = 0}) => {
  const solidF = emph === 'files', solidN = emph === 'names';
  const box = (solid: boolean, color: string): React.CSSProperties => emph === 'none'
    ? {background: rgba(color, 0.14), border: `2.5px solid ${color}`, color: C.text}
    : solid ? {background: '#f2f2f2', border: '2.5px solid #f2f2f2', color: '#141414'} : {background: 'transparent', border: '2.5px solid #d8d8d8', color: '#d8d8d8'};
  const basic = fileXY(4), smile = fileXY(5);
  const fw = (t: string) => t.length * 26 * 0.6 + 40;
  const hx = NAMES.hello.x, hy = NAMES.hello.y, nx = NAMES.ns.x, ny = NAMES.ns.y;
  const lineC = emph === 'none' ? C.dim : '#d8d8d8';
  return (
    <div style={{position: 'absolute', inset: 0, background: '#1b1e25', borderRadius: 0}}>
      <div style={{position: 'absolute', left: 60, top: 26, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: emph === 'none' ? C.gold : '#e0e0e0'}}>modules: files <span style={{fontWeight: 600, fontSize: 26}}>· import</span></div>
      <div style={{position: 'absolute', left: 900, top: 26, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: emph === 'none' ? C.teal : '#e0e0e0'}}>namespaces: prefixes <span style={{fontWeight: 600, fontSize: 26}}>· open</span></div>
      {/* the boundary between the two hierarchies */}
      <div style={{position: 'absolute', left: 820, top: 20, width: 0, height: PH - 40, borderLeft: `3px dashed ${emph === 'none' ? C.line : '#9a9a9a'}`}} />
      <svg width={PW} height={PH} style={{position: 'absolute', left: 0, top: 0}}>
        {FILES.map((f, i) => i === 0 ? null : <path key={i} d={`M${60 + (f.d - 1) * 50 + 14},${fileXY(i).y - ROW + 48} L${60 + (f.d - 1) * 50 + 14},${fileXY(i).y + 24} L${fileXY(i).x},${fileXY(i).y + 24}`} fill="none" stroke={lineC} strokeWidth={2} opacity={0.7} />)}
        <path d={`M${basic.x + fw('Basic.lean')},${basic.y + 24} C${basic.x + 500},${basic.y + 24} ${hx - 260},${hy + 30} ${hx},${hy + 30}`} fill="none" stroke={lineC} strokeWidth={3} />
        <path d={`M${smile.x + fw('Smile.lean')},${smile.y + 24} C${smile.x + 520},${smile.y + 24} ${nx - 260},${ny + 90} ${nx},${ny + 90}`} fill="none" stroke={emph === 'none' ? C.gold : '#f2f2f2'} strokeWidth={3 + 3 * cross} />
      </svg>
      {FILES.map((f, i) => {
        const p = fileXY(i);
        return <div key={i} style={{position: 'absolute', left: p.x, top: p.y, height: 48, padding: '0 18px', borderRadius: 10, display: 'flex', alignItems: 'center', fontFamily: mono, fontSize: 26, fontWeight: 700, boxSizing: 'border-box', ...box(solidF, f.k === 'dir' ? C.gold : C.slate)}}>{f.t}</div>;
      })}
      <div style={{position: 'absolute', left: hx, top: hy, height: 60, padding: '0 22px', borderRadius: 12, display: 'flex', alignItems: 'center', fontFamily: mono, fontSize: 30, fontWeight: 700, boxSizing: 'border-box', ...box(solidN, C.teal)}}>hello</div>
      {/* the Expression namespace: a prefix the folder tree has nothing to match */}
      <div style={{position: 'absolute', left: nx, top: ny, width: 520, height: 150, borderRadius: 18, boxSizing: 'border-box', ...box(solidN, C.teal), background: emph === 'none' ? rgba(C.teal, 0.06) : solidN ? '#f2f2f2' : 'transparent'}}>
        <div style={{position: 'absolute', left: 22, top: 12, fontFamily: mono, fontSize: 28, fontWeight: 700}}>Expression</div>
        <div style={{position: 'absolute', left: 60, top: 64, height: 60, padding: '0 22px', borderRadius: 12, display: 'flex', alignItems: 'center', fontFamily: mono, fontSize: 30, fontWeight: 700, boxSizing: 'border-box',
          border: `2.5px solid ${emph === 'none' ? C.teal : solidN ? '#141414' : '#d8d8d8'}`, color: emph === 'none' ? C.text : solidN ? '#141414' : '#d8d8d8'}}>Expression.happy</div>
      </div>
    </div>
  );
};
export const S0502: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250;
  const gold = S.ease('module', 18), teal = S.ease('ns', 18), lift = S.ease('fails', 16);
  const cross = S.ease('any', 12) * (1 - S.ease('fails', 12));
  const ML = {x: 100, y: 745, s: 26};
  return (<>
    <H at="notice" color={C.teal}>Modules aren't namespaces</H>
    {S.on('notice') ? <div style={{position: 'absolute', left: 100, top: 192, opacity: S.ease('notice', 12), fontFamily: mono, fontSize: 30, whiteSpace: 'pre'}}>
      <span style={{color: C.dim}}>not </span><span style={{textDecoration: 'line-through', textDecorationColor: C.red, color: C.text}}>Greeting.Smile.happy</span>
    </div> : null}
    <div style={{position: 'absolute', left: X, top: Y, width: PW, height: PH, opacity: S.ease('notice', 14)}}>
      <Picture emph="none" cross={cross} />
      {/* module tones: the files stand out */}
      {gold > 0 && lift < 1 ? <div style={{position: 'absolute', inset: 0, opacity: gold * (1 - teal) * (1 - lift)}}>
        <Fx w={PW} h={PH} effects={[duotone({darkColor: '#221c10', lightColor: '#ffcf7a', threshold: 0.45})]}><Picture emph="files" /></Fx>
      </div> : null}
      {/* namespace tones: the names stand out */}
      {teal > 0 && lift < 1 ? <div style={{position: 'absolute', inset: 0, opacity: teal * (1 - lift)}}>
        <Fx w={PW} h={PH} effects={[duotone({darkColor: '#0f201e', lightColor: '#7fe0d2', threshold: 0.45})]}><Picture emph="names" cross={cross} /></Fx>
      </div> : null}
    </div>
    {S.on('separate') ? <Lab x={X + 760} y={Y + PH + 6} s={22} c={C.dim} o={S.ease('separate', 12) * (1 - S.ease('fails', 10))}>two hierarchies that don't line up</Lab> : null}
    <LeanCard x={ML.x} y={ML.y} w={1000} s={ML.s} title="Main.lean" at="fails" lines={[MODNAME_LINE]} marks={[{at: 'fails', line: 1, a: MODNAME_LINE.indexOf('Greeting.Smile'), b: MODNAME_LINE.indexOf('Greeting.Smile') + 20, c: C.red, wave: true}]} />
    <Nope x={1140} y={ML.y} w={680} s={22} at="fails" d={14} msg={[MODNAME_ERR]} />
    {S.on('fails') ? <>
      <Illus x={ML.x} y={ML.y + 130} t="for example" o={S.ease('fails', 12)} />
      <Illus x={1140 + 680 - 200} y={ML.y + 160} t="output trimmed" o={S.ease('fails', 12, 14)} />
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0503 Just one name (pause)
const SHELF = ['toFloat', 'succ', 'pred', 'add', 'sub', 'mul'];
export const S0503: React.FC = () => {
  const S = useS();
  const OC = {x: 70, y: 220, s: 30, w: 600};
  const g = leanGeom(OC.x, OC.y, OC.s);
  const L = OPENNAT.split('\n');
  const dim = useGapDim();
  const fwd = S.ease('paren', 22);
  const fold = S.ease('paren', 14, 16);
  const lit = S.ease('full', 12);
  const shake = S.on('unknown') ? Math.sin((S.f - S.at('unknown')) * 1.6) * 6 * Math.max(0, 1 - (S.f - S.at('unknown')) / 18) : 0;
  const SX = 760, SY = 530, slotW = 172;
  return (<>
    <H at="shelf" color={C.teal}>Just one name</H>
    <div style={{opacity: dim}}>
      <LeanCard x={OC.x} y={OC.y} w={OC.w} s={OC.s} at="shelf" lines={[L[0], L[1], {t: L[2], at: 'nat'}, {t: L[3], at: 'three'}, {t: L[4], at: 'q'}]}
        hl={[{at: 'paren', a: 1, b: 1, c: C.violet, until: 'nat'}, {at: 'after', a: 1, b: 1, c: C.violet, until: 'three'}, {at: 'nat', a: 3, b: 3, c: C.blue, until: 'after'}, {at: 'three', a: 4, b: 4, c: C.gold, until: 'q'}, {at: 'unknown', a: 5, b: 5, c: C.red}]} />
      <Info x={OC.x} y={g.line(6) + 24} w={600} s={26} at="nat" d={10} lines={[TOFLOAT_CHECK, {t: TOFLOAT_OUT, at: 'three', c: C.gold}]} />
      <Nope x={OC.x} y={860} w={1060} s={22} at="unknown" d={10} msg={[SUCC_ERR]} />
      {S.on('unknown') ? <Illus x={OC.x + 1080} y={880} t="for example" /> : null}
      {S.on('only') ? <Lab x={SX + 300} y={SY + 120} w={760} s={28} c={C.text} wt={600} o={S.ease('only', 12)}>only the names in the parentheses lose their prefix</Lab> : null}
    </div>
    {/* the shelf of names under Nat */}
    <div style={{opacity: S.ease('shelf', 14)}}>
      <div style={{position: 'absolute', left: SX, top: SY - 200, fontFamily: mono, fontSize: 40, fontWeight: 700, color: C.teal}}>Nat</div>
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        <rect x={SX - 20} y={SY + 4} width={SHELF.length * slotW + 30} height={22} rx={4} fill="#7a5434" />
        <rect x={SX - 20} y={SY + 4} width={SHELF.length * slotW + 30} height={6} rx={3} fill="#a77a4f" />
        <rect x={SX - 10} y={SY + 26} width={14} height={40} fill="#4e3420" /><rect x={SX + SHELF.length * slotW - 4} y={SY + 26} width={14} height={40} fill="#4e3420" />
      </svg>
      {SHELF.map((n, i) => {
        const isTF = i === 0, isS = i === 1;
        const f = isTF ? fwd : 0;
        const x = SX + i * slotW + (isS ? shake : 0), y = SY - 120 + f * 180;
        const pre = isTF ? 1 - fold : 1;
        const hot = isS ? lit : 0;
        return (
          <div key={n} style={{position: 'absolute', left: x, top: y, height: 118, minWidth: slotW - 20, boxSizing: 'border-box', padding: '0 12px', borderRadius: 12,
            background: `linear-gradient(180deg, #2b313b, #20252d)`, border: `2.5px solid ${rgba(isTF && f > 0 ? C.blue : C.teal, 0.6 + 0.4 * Math.max(f, hot))}`,
            boxShadow: `0 10px 22px rgba(0,0,0,0.45)${hot > 0 ? `, 0 0 ${28 * hot}px ${rgba(C.teal, 0.6)}` : ''}`, display: 'flex', flexDirection: 'column', justifyContent: 'center', transform: `scale(${1 + 0.2 * f})`, transformOrigin: '0 0'}}>
            <div style={{fontFamily: mono, fontSize: 24, color: C.teal, height: 30 * pre, overflow: 'hidden', opacity: pre}}>Nat.</div>
            <div style={{fontFamily: mono, fontSize: 28, fontWeight: 700, color: C.blue}}>{n}</div>
          </div>
        );
      })}
    </div>
    <Question at="q" y={800} w={1060} x={760}>After <span style={{fontFamily: mono}}>open Nat (toFloat)</span>, does <span style={{fontFamily: mono}}>succ 3</span> work?</Question>
    <Ring x={1750} y={240} />
  </>);
};
