// "A custom derive", second half.
import React, {useMemo} from 'react';
import {emboss} from '@remotion/effects/emboss';
import {ThreeCanvas} from '@remotion/three';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL, Ring} from '../kit';
import {Illus, Lab, Fx, Question, useGapDim, Tick} from '../motifs';
import {RustCard, rustGeom, TerminalCard, CompilerMessage, paintRust, ADV} from '../rustkit';
import {R} from '../palette';
import {useFontsReady, canvasTex, rr, THREE} from '../gallery';
import {Plate, mono, lerp, smooth, cl01, mix, BRASS, BRASS_D, BRASS_L, STEEL, STEEL_D, STEEL_L, PAPER, PAPER_D, INK, OUT_C} from '../world';
import {UNWRAP_LINE, OUTER_SIG, INNER_FN, STRINGIFY_LINE, FORMAT_LINE, STR_OUT1, STR_OUT2, PANCAKES_TOML, PANCAKES_MAIN, MORE_MAIN, E0404, HELLO_OUT, MORE_OUT, blockFace} from '../code';

const M: React.FC<{c?: string; children: React.ReactNode}> = ({c, children}) => <span style={{fontFamily: mono, fontSize: '0.92em', color: c}}>{children}</span>;

// ------------------------------------------------------------------ S0406 Why unwrap
const HOP = {cx: 1350, top: 520, mouth: 320, neck: 160, neckY: 600, bot: 880};
const DOOR = {x: 860, y: 880, w: 230};
export const S0406: React.FC = () => {
  const S = useS();
  const uA = UNWRAP_LINE.indexOf('.unwrap'), sA = OUTER_SIG.indexOf('->'), sB = OUTER_SIG.indexOf(' {');
  // the token stream drops down the chute
  const tok = S.lin('must', 34, 10);
  // the error: appears on "panics", goes to the chute on "no other way", doesn't fit, goes through the trapdoor
  const eIn = S.ease('panics', 16, 10);
  const t = S.f - S.at('noway');
  const ex0 = 900, ey0 = 470;
  let ex = ex0, ey = ey0, eo = eIn;
  if (t >= 0) {
    const toMouth = smooth(cl01(t / 24)), bump = t > 24 && t < 36 ? Math.sin((t - 24) / 12 * Math.PI) * -14 : 0;
    const slide = smooth(cl01((t - 38) / 20)), fall = cl01((t - 64) / 16);
    ex = lerp(lerp(ex0, HOP.cx, toMouth), DOOR.x + DOOR.w / 2, slide); ey = lerp(ey0, HOP.top - 46, toMouth) + bump + lerp(0, DOOR.y - HOP.top + 46 - 30, smooth(cl01((t - 38) / 22))) + 160 * fall * fall;
    eo = eIn * (1 - fall);
  }
  const open = S.on('noway', 56) ? smooth(S.lin('noway', 10, 56)) * (1 - smooth(S.lin('expect', 14))) : 0;
  const note = S.ease('expect', 14, 12);
  return (<>
    <H at={0} color={C.blue}>Why unwrap</H>
    <RustCard code={UNWRAP_LINE} x={100} y={210} s={30} at={0} border={C.violet} hl={[{line: 0, at: 'unwrap', color: C.red, from: uA, to: uA + 9}]} />
    <Lab x={890} y={226} s={28} c={C.dim} o={S.ease('short', 14)}>short, for the example</Lab>
    <RustCard code={OUTER_SIG} x={100} y={330} s={24} at={0} d={6} border={C.violet} hl={[{line: 0, at: 'must', color: C.green, from: sA, to: sB}]} />
    <Lab x={1130} y={340} s={28} c={C.red} o={S.ease('must', 14, 20)}>not <M c={C.text}>{'-> Result<…>'}</M></Lab>
    <Lab x={100} y={560} w={560} s={28} c={C.text} o={S.ease('panics', 14, 14)}>if syn can't make sense of the input, unwrap panics</Lab>
    <Svg>
      {/* the floor, the chute and the trapdoor */}
      <rect x={700} y={DOOR.y} width={1160 - 700} height={14} rx={4} fill={STEEL_D} />
      <path d={`M${HOP.cx - HOP.mouth / 2},${HOP.top} L${HOP.cx + HOP.mouth / 2},${HOP.top} L${HOP.cx + HOP.neck / 2},${HOP.neckY} L${HOP.cx + HOP.neck / 2},${HOP.bot} L${HOP.cx - HOP.neck / 2},${HOP.bot} L${HOP.cx - HOP.neck / 2},${HOP.neckY} Z`} fill="#22262e" stroke={STEEL_L} strokeWidth={4} />
      <path d={`M${HOP.cx - HOP.mouth / 2 + 8},${HOP.top + 6} L${HOP.cx - HOP.neck / 2 + 6},${HOP.neckY}`} stroke="#fff" strokeOpacity={0.18} strokeWidth={4} />
      <rect x={HOP.cx - 150} y={HOP.bot} width={300} height={90} rx={10} fill={STEEL} stroke={STEEL_D} strokeWidth={3} />
      <text x={HOP.cx} y={HOP.bot + 56} textAnchor="middle" fontFamily={FONT} fontSize={26} fontWeight={700} fill="#16181d">the compiler</text>
      {/* the trapdoor, hinged at its left end */}
      <rect x={DOOR.x - 6} y={DOOR.y - 4} width={DOOR.w + 12} height={22} rx={3} fill="#0d0f13" />
      <g transform={`rotate(${78 * open},${DOOR.x},${DOOR.y + 7})`}>
        <rect x={DOOR.x} y={DOOR.y} width={DOOR.w} height={14} rx={3} fill={BRASS} stroke={BRASS_D} strokeWidth={2} />
        <rect x={DOOR.x + 4} y={DOOR.y + 2} width={DOOR.w - 8} height={4} rx={2} fill={BRASS_L} opacity={0.7} />
      </g>
      <circle cx={DOOR.x} cy={DOOR.y + 7} r={7} fill={STEEL_D} />
    </Svg>
    <Lab x={HOP.cx + HOP.neck / 2 + 24} y={HOP.neckY + 60} w={300} s={28} c={C.green} mono>TokenStream</Lab>
    <Lab x={HOP.cx + HOP.neck / 2 + 24} y={HOP.neckY + 100} w={300} s={22} c={C.dim}>all it can return</Lab>
    <Lab x={DOOR.x} y={DOOR.y - 46} w={DOOR.w} center s={28} c={C.red} wt={800} o={1 - open}>panic</Lab>
    {/* the trapdoor's message, once there is one */}
    {note > 0 ? <div style={{position: 'absolute', left: DOOR.x - 40, top: DOOR.y + 24, width: DOOR.w + 80, opacity: note, transform: `rotate(-2deg) scale(${0.9 + 0.1 * note})`, background: PAPER, border: `2px solid ${PAPER_D}`, borderRadius: 6, padding: '4px 10px', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: INK, textAlign: 'center', boxShadow: '0 6px 14px rgba(0,0,0,0.4)'}}>with a message</div> : null}
    <Lab x={1130} y={430} w={700} s={28} c={C.text} o={S.ease('noway', 14, 70) * (1 - S.lin('expect', 10))}>no other way out for an error</Lab>
    <Lab x={1130} y={430} w={700} s={28} c={C.gold} o={S.ease('user', 14)}>so the user learns what went wrong</Lab>
    {/* the token stream, down the chute */}
    {tok > 0 && tok < 1 ? <div style={{position: 'absolute', left: HOP.cx - 70, top: lerp(HOP.top - 80, HOP.bot - 30, tok * tok), width: 140, height: 40, borderRadius: 10, background: OUT_C, opacity: 1 - cl01((tok - 0.8) / 0.2), boxShadow: '0 6px 14px rgba(0,0,0,0.4)'}} /> : null}
    {/* the error */}
    {eo > 0 ? <div style={{position: 'absolute', left: ex - 180, top: ey - 30, width: 360, height: 60, opacity: eo, borderRadius: 10, background: rgba(C.red, 0.2), border: `3px solid ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text, boxShadow: '0 8px 18px rgba(0,0,0,0.45)'}}>an error: can't read it</div> : null}
  </>);
};

// ------------------------------------------------------------------ S0407 Writing the impl (emboss)
const IS = 22, IX = 112, IY = 246;
const IL = INNER_FN.split('\n');
const CART = [{line: 3, col: IL[3].indexOf('#name'), rest: ' {'}, {line: 7, col: IL[7].indexOf('#name'), rest: ')'}];
const OUT_TOKS = ['impl', 'HelloMacro', 'for', 'Pancakes', '{', 'fn', 'hello_macro', '(', ')', '{', 'println', '!', '(', '…', ')', ';', '}', '}'];
export const S0407: React.FC = () => {
  const S = useS();
  const g = rustGeom(IX, IY, IS), cw = IS * ADV;
  const W = Math.round(Math.max(...IL.map(l => l.length)) * cw + 72), Hh = 44 + IL.length * IS * 1.5;
  const hash = S.ease('hash', 12), fill = S.ease('puts', 18);
  const press = S.f - S.at('into');
  const stampY = press < 0 ? -80 : press < 12 ? lerp(-80, 0, smooth(press / 12)) : press < 18 ? 0 : lerp(0, -80, smooth(cl01((press - 18) / 14)));
  const NX = 1090, NW = 770;
  const fadeN = 1 - S.lin('into', 12);
  const stampO = S.ease('into', 8) * (1 - S.lin('into', 10, 34));
  const left = S.ease('into', 1, 14);
  return (<>
    <H at={0} color={C.blue}>Writing the impl</H>
    {/* the quote! block, as the master plate */}
    <Svg><Plate x={IX - 30} y={IY - 30} w={W + 60} h={Hh + 60} tone="brass" bevel={14} /></Svg>
    <RustCard code={INNER_FN} x={IX} y={IY} s={IS} w={W} border={C.violet} at="inner"
      hl={[{line: 1, at: 'name', out: 'quote', color: C.gold}, {line: 3, at: 'impl', out: 'fnp', color: C.green}, ...[4, 5, 6, 7, 8, 9].map(l => ({line: l, at: 'fnp', out: 'into', color: C.green})), {line: 12, at: 'into', color: C.teal}]} />
    {/* the template's extent */}
    <Svg>{S.on('quote') ? <path d={`M${IX + 18},${g.lineTop(2) + 6} h-10 V${g.lineTop(12) - 6} h10`} stroke={C.violet} strokeWidth={5} fill="none" opacity={S.ease('quote', 14)} /> : null}</Svg>
    {/* the two cartouches: outlined on "hash name", filled with the name on "puts in" */}
    {CART.map((c, i) => hash > 0 ? <div key={'o' + i} style={{position: 'absolute', left: g.colX(c.col) - 6, top: g.lineTop(c.line) + 1, width: 5 * cw + 12, height: g.lh - 2, borderRadius: 8, border: `2.5px dashed ${rgba(C.gold, hash * (1 - fill))}`}} /> : null)}
    {fill > 0 ? <>
      {CART.map((c, i) => <div key={'b' + i} style={{position: 'absolute', left: g.colX(c.col) - 4, top: g.lineTop(c.line) + 1, width: (IL[c.line].length - c.col + 4) * cw, height: g.lh - 2, background: R.code, opacity: fill}} />)}
      {CART.map((c, i) => <div key={'r' + i} style={{position: 'absolute', left: g.colX(c.col + 8) + 8, top: g.lineTop(c.line), height: g.lh, lineHeight: `${g.lh}px`, fontFamily: mono, fontSize: IS, whiteSpace: 'pre', color: R.punct, opacity: fill}}>{c.rest}</div>)}
      <Fx x={IX} y={IY} w={W} h={Hh} effects={[emboss({amount: 0.55, size: 9, lineWidth: 2.2, depth: 0.7, angle: 45, lightAngle: 135})]}>
        {CART.map((c, i) => <div key={i} style={{position: 'absolute', left: g.colX(c.col) - IX - 4, top: g.lineTop(c.line) - IY + 2 - 6 * (1 - fill), width: 8 * cw + 8, height: g.lh - 4, borderRadius: 8, opacity: fill,
          background: `linear-gradient(180deg, ${BRASS_L}, ${BRASS} 55%, ${BRASS_D})`, boxShadow: `0 ${3 * fill}px 0 ${BRASS_D}, 0 ${6 * fill}px 10px rgba(0,0,0,0.5)`, textAlign: 'center', lineHeight: `${g.lh - 4}px`, fontFamily: mono, fontSize: IS, fontWeight: 800, color: '#3a2608', textShadow: '0 1px 0 rgba(255,244,207,0.8)'}}>Pancakes</div>)}
      </Fx>
      <Illus x={IX + W - 186} y={IY + Hh + 40} t="filled in" o={fill} />
    </> : null}
    {/* notes */}
    <Lab x={NX} y={IY + 12} w={NW} s={28} c={C.gold} o={S.ease('name', 14) * fadeN}><M c={C.text}>name</M>: the type's name, from the tree</Lab>
    <Lab x={NX} y={IY + 76} w={NW} s={28} c={C.violet} o={S.ease('tmpl', 14) * fadeN}><M c={C.text}>quote!</M>: a template of the code to write</Lab>
    <Lab x={NX} y={IY + 140} w={NW} s={28} c={C.gold} o={S.ease('hash', 14, 6) * fadeN}><M c={C.text}>#name</M>: filled in with the value of <M c={C.text}>name</M></Lab>
    <Lab x={NX} y={IY + 204} w={NW} s={28} c={C.green} o={S.ease('impl', 14)}>an impl of HelloMacro for that type</Lab>
    {/* into(): the plate is pressed onto a strip, leaving tokens */}
    <div style={{position: 'absolute', left: NX, top: 560, width: NW, height: 130, borderRadius: 14, background: '#14161b', border: `2px solid ${C.line}`, opacity: S.ease('into', 10, -6)}} />
    <div style={{position: 'absolute', left: NX + 18, top: 574, width: NW - 36, display: 'flex', flexWrap: 'wrap', gap: 8}}>
      {OUT_TOKS.map((t, i) => { const o = left * S.ease('into', 6, 16 + i * 2); return <span key={i} style={{opacity: o, fontFamily: mono, fontSize: 24, fontWeight: 700, color: '#0f2a1c', background: OUT_C, borderRadius: 7, padding: '2px 8px'}}>{t}</span>; })}
    </div>
    {stampO > 0 ? <div style={{position: 'absolute', left: NX + NW / 2 - 230, top: 540 + stampY, width: 460, height: 70, opacity: stampO, borderRadius: 10, background: `linear-gradient(180deg, ${BRASS_L}, ${BRASS} 60%, ${BRASS_D})`, border: `3px solid ${BRASS_D}`, boxShadow: `0 ${10 - stampY * 0.2}px 20px rgba(0,0,0,0.5)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 30, fontWeight: 800, color: '#3a2608'}}>quote! {'{ … }'}</div> : null}
    <Lab x={NX} y={712} w={NW} s={28} c={C.teal} o={S.ease('into', 14, 40)}><M c={C.text}>into()</M>: a TokenStream, for the compiler</Lab>
    <Lab x={NX} y={786} w={NW} s={28} c={C.dim} o={S.ease('rep', 14)}>quote can repeat parts of a template too, like <M c={C.text}>$( … )*</M> in macro_rules!</Lab>
  </>);
};

// ------------------------------------------------------------------ S0408 Said, not added (pause)
const SX = 100, SY = 220, SS = 30;
const Slip: React.FC<{x: number; y: number; t: string; o?: number; rot?: number; quotes?: number}> = ({x, y, t, o = 1, rot = 0, quotes = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `rotate(${rot}deg)`}}>
    <div style={{position: 'relative', background: PAPER, border: `2px solid ${PAPER_D}`, borderRadius: 6, padding: '14px 40px', fontFamily: mono, fontSize: 64, fontWeight: 700, color: INK, boxShadow: '0 10px 22px rgba(0,0,0,0.45)', whiteSpace: 'pre'}}>
      {quotes > 0 ? <span style={{position: 'absolute', left: 8 - 16 * (1 - quotes), top: 2, color: C.red, opacity: quotes}}>"</span> : null}
      {t}
      {quotes > 0 ? <span style={{position: 'absolute', right: 8 - 16 * (1 - quotes), top: 2, color: C.red, opacity: quotes}}>"</span> : null}
    </div>
  </div>
);
export const S0408: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const sA = STRINGIFY_LINE.indexOf('stringify'), sB = STRINGIFY_LINE.indexOf(');');
  const feed = smooth(S.lin('fmt', 26, 6)), turn = smooth(S.lin('fmt', 30, 28));
  const out3 = S.ease('fmt', 14, 56);
  return (<>
    <div style={{position: 'absolute', inset: 0, opacity: dim}}>
      <H at={0} color={C.blue}>Said, not added</H>
      <Lab x={SX} y={SY + 108} w={800} s={28} c={C.text} o={S.ease('lit', 14)}><M c={R.fn}>stringify!</M>: code into a string literal, while compiling</Lab>
    </div>
    <RustCard code={STRINGIFY_LINE} x={SX} y={SY} s={SS} at="str" border={C.blue} hl={[{line: 0, at: 'str', d: 10, color: C.gold, from: sA, to: sB + 1}]} />
    {S.on('q') ? <Slip x={240} y={430} t="1 + 2" o={S.ease('q', 12)} rot={-2} quotes={S.ease('as', 16)} /> : null}
    <TerminalCard x={SX} y={600} s={28} at="as" d={18} lines={[{t: STR_OUT1, c: C.green}]} />
    {/* format: the same slip through an adding wheel */}
    <RustCard code={FORMAT_LINE} x={1000} y={SY} s={SS} at="fmt" border={C.violet} />
    {S.on('fmt') ? <>
      <Slip x={lerp(240, 1060, feed)} y={lerp(430, 420, feed)} t="1 + 2" o={1 - cl01((feed - 0.85) / 0.15)} rot={-2 + 2 * feed} />
      <Svg>
        <g transform={`translate(1460,470) rotate(${360 * turn})`}>
          {Array.from({length: 12}, (_, i) => <rect key={i} x={-9} y={-92} width={18} height={22} rx={3} fill={BRASS_D} transform={`rotate(${i * 30})`} />)}
          <circle r={74} fill={BRASS} stroke={BRASS_D} strokeWidth={4} />
          {Array.from({length: 10}, (_, i) => <text key={i} x={0} y={-48} textAnchor="middle" fontFamily={mono} fontSize={22} fontWeight={700} fill="#3a2608" transform={`rotate(${i * 36})`}>{i}</text>)}
          <circle r={22} fill={BRASS_D} /><circle r={8} fill={BRASS_L} />
        </g>
        <path d="M1460,362 l-12,-20 h24 Z" fill={C.red} />
      </Svg>
      {out3 > 0 ? <Slip x={1600} y={420} t="3" o={out3} rot={2} /> : null}
    </> : null}
    <TerminalCard x={1000} y={600} s={28} at="fmt" d={70} lines={[{t: STR_OUT2, c: C.green}]} />
    <Lab x={SX} y={830} w={1700} s={30} c={C.text} o={S.ease('why', 14)}>the name comes out exactly as written in the code</Lab>
    <Lab x={SX} y={884} w={1700} s={30} c={C.gold} o={S.ease('cost', 14)}>and costs no allocation at run time</Lab>
    <div style={{position: 'absolute', inset: 0, opacity: dim}}><Illus x={SX + 700} y={SY + 30} t="for example" o={S.ease('str', 12)} /></div>
    <Question at="q">What does <M c={R.fn}>println!("{'{}'}", stringify!(1 + 2))</M> print?</Question>
    <Ring x={1660} y={850} />
  </>);
};

// ------------------------------------------------------------------ S0409 Using it (shadows on a flat card)
const KX = 80, CVX = 60, CVY = 180, CVW = 1060, CVH = 820;
type Blk = {name: string; line26: number; line22: number; at: string; d?: number};
const BLOCKS: Blk[] = [{name: 'Pancakes', line26: 4, line22: 4, at: 'run', d: 20}, {name: 'Waffle', line26: 4, line22: 7, at: 'fields'}, {name: 'Topping', line26: 4, line22: 12, at: 'enum'}];
const faceTex = (t: string, bad: boolean) => canvasTex(1100, 110, (g, W, Hh) => {
  g.fillStyle = '#163024'; g.fillRect(0, 0, W, Hh); g.strokeStyle = OUT_C; g.lineWidth = 6; g.strokeRect(3, 3, W - 6, Hh - 6);
  g.font = `700 48px "${MONO}", Menlo, monospace`; g.textBaseline = 'middle';
  const parts = t.split('HelloMacro'); let x = 34;
  g.fillStyle = OUT_C; g.fillText(parts[0], x, Hh / 2 + 2); x += g.measureText(parts[0]).width;
  g.fillStyle = bad ? C.red : OUT_C; g.fillText('HelloMacro', x, Hh / 2 + 2); x += g.measureText('HelloMacro').width;
  g.fillStyle = OUT_C; g.fillText(parts[1], x, Hh / 2 + 2);
});
// all six face textures (good and red-lettered) are made once, when the canvas mounts, so a frame looks the
// same however the render reached it
const Blocks: React.FC<{items: {name: string; x: number; y: number; o: number}[]; bad: boolean}> = ({items, bad}) => {
  const mats = useMemo(() => BLOCKS.map(b => {
    const side = new THREE.MeshStandardMaterial({color: '#0f2219', transparent: true});
    const good = new THREE.MeshBasicMaterial({map: faceTex(blockFace(b.name), false), transparent: true, toneMapped: false});
    const red = new THREE.MeshBasicMaterial({map: faceTex(blockFace(b.name), true), transparent: true, toneMapped: false});
    return {side, good, red};
  }), []);
  return <>{items.map((it, i) => { const m = mats[i]; const front = bad ? m.red : m.good;
    m.side.opacity = it.o; front.opacity = it.o;
    return <mesh key={i} visible={it.o > 0} position={[it.x, it.y, 70 + 40 * (1 - it.o)]} rotation={[-0.16, 0.2, 0]} castShadow material={[m.side, m.side, m.side, m.side, front, m.side]}><boxGeometry args={[560, 56, 30]} /></mesh>; })}</>;
};
const CardLines: React.FC<{lines: string[]; x: number; y: number; s: number; o: number; lift0?: number}> = ({lines, x, y, s, o, lift0 = 0}) => (
  <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    {lines.map((l, i) => <div key={i} style={{position: 'absolute', left: x + 32, top: y + 22 + i * s * 1.5 - (i === 0 ? 40 * lift0 : 0), height: s * 1.5, lineHeight: `${s * 1.5}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: R.ident, opacity: i === 0 ? 1 - lift0 : 1}}>{paintRust(l)}</div>)}
  </div>
);
export const S0409: React.FC = () => {
  const S = useS();
  const ready = useFontsReady();
  const tomlOut = S.lin('run', 10);
  const main = S.ease('run', 16, 4);
  const grow = smooth(S.lin('tree', 30));          // the card turns into the longer program
  const s = lerp(26, 22, grow), y0 = lerp(200, 196, grow);
  const A = PANCAKES_MAIN.split('\n'), B = MORE_MAIN.split('\n');
  const hgt = 44 + lerp(A.length * 26 * 1.5, B.length * 22 * 1.5, grow);
  const lift = S.ease('leave', 18) * (1 - S.lin('tree', 12));
  const bad = S.on('cant') && !S.on('tree');
  const err = S.on('leave', 14);
  const shadowMat = useMemo(() => new THREE.ShadowMaterial({opacity: 0.5, color: new THREE.Color('#000000')}), []);
  shadowMat.color.set(bad || (S.on('leave', 14) && !S.on('tree')) ? C.red : '#000000'); shadowMat.opacity = bad ? 0.7 : 0.5;
  const toW = (px: number, py: number): [number, number] => [px - (CVX + CVW / 2), (CVY + CVH / 2) - py];
  const lineY = (k: number, l26: number, l22: number) => lerp(200 + 22 + (l26 + 0.5) * 39, 196 + 22 + (l22 + 0.5) * 33, grow);
  const blockX = lerp(KX + 32 + 21 * 15.6, KX + 32 + 21 * 13.2, grow) + 40 + 280;
  return (<>
    <H at={0} color={C.blue}>Using it</H>
    {/* the user's Cargo.toml first */}
    {tomlOut < 1 ? <div style={{position: 'absolute', inset: 0, opacity: 1 - tomlOut}}>
      <RustCard code={PANCAKES_TOML} x={400} y={230} s={26} at="prog" title="pancakes/Cargo.toml" border={C.orange} hl={[{line: 6, at: 'path', color: C.gold}, {line: 7, at: 'path', d: 8, color: C.gold}]} />
      <Lab x={400} y={720} w={1100} s={28} c={C.dim} o={S.ease('bin', 14)}>a new binary crate; the two macro crates, by path</Lab>
    </div> : null}
    {/* the user's main.rs: an ordinary flat card */}
    {main > 0 ? <>
      <div style={{position: 'absolute', left: KX, top: y0, width: 1000, height: hgt, opacity: main, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.blue, 0.45)}`, borderTop: `5px solid ${C.blue}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
      {S.on('scope') && !S.on('leave') ? <div style={{position: 'absolute', left: KX + 10, top: y0 + 22, width: 980, height: s * 1.5, background: rgba(C.gold, 0.16 * S.ease('scope', 10)), borderLeft: `5px solid ${C.gold}`, borderRadius: 6}} /> : null}
      <CardLines lines={A} x={KX} y={y0} s={s} o={main * (1 - grow)} lift0={lift} />
      {grow > 0 ? <CardLines lines={B} x={KX} y={y0} s={s} o={grow} /> : null}
    </> : null}
    {/* the generated impls hang over the card, in 3D, and cast their shadows on it */}
    {ready && main > 0 ? <div style={{position: 'absolute', left: CVX, top: CVY, width: CVW, height: CVH}}>
      <ThreeCanvas width={CVW} height={CVH} orthographic shadows gl={{alpha: true, antialias: true}} camera={{zoom: 1, position: [0, 0, 800], near: 1, far: 3000}}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[-320, 360, 700]} intensity={1.4} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048}
          shadow-camera-left={-700} shadow-camera-right={700} shadow-camera-top={600} shadow-camera-bottom={-600} shadow-camera-near={1} shadow-camera-far={3000} shadow-bias={-0.0005} />
        <mesh position={[0, 0, 0]} receiveShadow material={shadowMat}><planeGeometry args={[CVW, CVH]} /></mesh>
        <Blocks bad={bad} items={BLOCKS.map((b, i) => { const o = b.at === 'run' ? S.ease('run', 18, b.d ?? 0) : S.ease(b.at, 18);
          const [wx, wy] = toW(blockX, lineY(i, b.line26, b.line22) - 22);
          return {name: b.name, x: wx, y: wy + 30 * (1 - o), o}; })} />
      </ThreeCanvas>
    </div> : null}
    <TerminalCard x={1150} y={200} s={26} at="run" d={14} lines={[{t: HELLO_OUT, at: 'out', c: C.green}, {t: MORE_OUT.split('\n')[1], at: 'fields', d: 30, c: C.green}, {t: MORE_OUT.split('\n')[2], at: 'enum', d: 12, c: C.green}]} rows={4} />
    <Lab x={1150} y={470} w={700} s={28} c={C.text} o={S.ease('never', 14) * (1 - S.lin('tree', 12))}>never written in pancakes,</Lab>
    <Lab x={1150} y={510} w={700} s={28} c={C.green} o={S.ease('there', 14) * (1 - S.lin('tree', 12))}>but compiled there</Lab>
    <Lab x={1150} y={580} w={700} s={28} c={C.gold} o={S.ease('scope', 14) * (1 - S.lin('tree', 12))}>so the trait must be in scope there too</Lab>
    <Lab x={1150} y={650} w={700} s={28} c={C.red} o={S.ease('cant', 14) * (1 - S.lin('tree', 12))}>the generated impl can't find HelloMacro</Lab>
    {err ? <CompilerMessage text={E0404} x={KX} y={640} s={22} at="leave" d={14} out="tree" /> : null}
    {err && !S.on('tree', 8) ? <Illus x={KX} y={640 + 44 + 5 * 33 + 12} t="output trimmed" o={S.ease('leave', 12, 14) * (1 - S.lin('tree', 8))} /> : null}
    <Lab x={1150} y={490} w={700} s={28} c={C.text} o={S.ease('fields', 14)}>the same derive: a struct with fields, an enum</Lab>
    {S.on('run', 20) ? <Illus x={1150} y={940} t="illustration: the impls the derive writes" o={S.ease('run', 12, 30)} /> : null}
  </>);
};
