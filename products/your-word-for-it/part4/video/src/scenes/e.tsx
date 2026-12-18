// "A custom derive", first half.
import React, {useMemo} from 'react';
import {burlap} from '@remotion/effects/burlap';
import {RenderTexture, PerspectiveCamera} from '@react-three/drei';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {Illus, Lab, Fx, Tick} from '../motifs';
import {RustCard, rustGeom, TerminalCard, paintRust, ADV} from '../rustkit';
import {R} from '../palette';
import {Stage, Settle, useFontsReady, canvasTex, rr, THREE, V3} from '../gallery';
import {BenchTop, Plate, Cut, Chips, OrderTag, useUid, mono, lerp, smooth, cl01, mix, BRASS, BRASS_D, BRASS_L, STEEL, STEEL_D, STEEL_L, WOOD, WOOD_D, WOOD_L, NICKEL_D, OUT_C, IN_C} from '../world';
import {TRAIT, USER_TAIL, HELLO_OUT, MANUAL_IMPL, MANUAL_OUT, manualFor, MORE_TYPES, TYPE_NAME_TRAIT, TYPE_NAME_IMPL, TYPE_NAME_OUT, DERIVE_TOML, OUTER_FN, DI_IDENT, DI_DATA} from '../code';

const M: React.FC<{c?: string; children: React.ReactNode}> = ({c, children}) => <span style={{fontFamily: mono, fontSize: '0.92em', color: c}}>{children}</span>;
const TopFade = () => <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 175, background: 'linear-gradient(rgba(22,24,29,0.92), rgba(22,24,29,0.0))'}} />;

/** The nameplate: "Hello, Macro! My name is" already cut, then a gap; `fill` is cut into the gap from `at`, over `dur` frames.
    Anything past the plate's right edge is cut into thin air: shown red. */
const NamePlate: React.FC<{x: number; y: number; w: number; h: number; s: number; fill: string; at: string; d?: number; dur?: number}> = ({x, y, w, h, s, fill, at, d = 0, dur = 40}) => {
  const S = useS();
  // set in mono, so the gap's place is known exactly
  const head = 'Hello, Macro! My name is', hw = (head.length + 1) * s * ADV, fw = fill.length * s * ADV;
  const tx = 44, base = h / 2 + s * 0.36;
  const p = S.on(at, d) ? smooth(S.lin(at, dur, d)) : 0;
  const front = tx + hw + fw * p;            // the cutter, in plate coordinates
  const over = Math.max(0, tx + hw + fw - (w - 26));
  const id = useUid();
  return (
    <Svg>
      <defs><clipPath id={id + 'p'}><rect x={x + tx + hw - 4} y={y - 40} width={Math.max(0, front - tx - hw + 4)} height={h + 80} /></clipPath>
        <clipPath id={id + 'i'}><rect x={x} y={y} width={w - 26} height={h} /></clipPath>
        <clipPath id={id + 'o'}><rect x={x + w - 26} y={y - 40} width={1920} height={h + 80} /></clipPath></defs>
      <Plate x={x} y={y} w={w} h={h} tone="nickel">
        <Cut x={tx} y={base} s={s} t={head} m />
        {p < 1 ? <rect x={tx + hw + 6} y={base - s * 0.82} width={Math.max(40, w - 40 - tx - hw - 6)} height={s * 1.06} rx={6} fill="none" stroke={NICKEL_D} strokeWidth={2} strokeDasharray="8 7" opacity={1 - p} /> : null}
      </Plate>
      <g clipPath={`url(#${id}p)`}>
        <g clipPath={`url(#${id}i)`}><g transform={`translate(${x},${y})`}><Cut x={tx + hw} y={base} s={s} t={fill} m fresh={1 - S.lin(at, 30, d + dur)} /></g></g>
        {over > 0 ? <g clipPath={`url(#${id}o)`}><text x={x + tx + hw} y={y + base} fontFamily={mono} fontWeight={800} fontSize={s} fill={rgba(C.red, 0.75)} stroke={C.red} strokeWidth={1.5} style={{whiteSpace: 'pre'}}>{fill}</text></g> : null}
      </g>
      {p > 0 && p < 1 ? <><circle cx={x + front} cy={y + base - s * 0.3} r={8} fill={BRASS_L} /><Chips x={x + front} y={y + base - s * 0.3} t={S.f} n={8} /></> : null}
    </Svg>
  );
};

// ------------------------------------------------------------------ S0401 What we want
const NP1 = {x: 420, y: 206, w: 1080, h: 150};
const UX = 940, UY = 440, US = 28;
export const S0401: React.FC = () => {
  const S = useS();
  useFontsReady();
  const gu = rustGeom(UX, UY, US, 'x');
  // the order tag flies in and hangs on struct Pancakes
  const tp = S.on('derive') ? S.sp('derive', 0, {damping: 9, stiffness: 70}) : 0;
  const pin: [number, number] = [UX + 540, gu.lineY(1)], eye: [number, number] = [1530, 640];
  const swing = S.on('derive') ? 10 * Math.exp(-(S.f - S.at('derive')) / 16) * Math.cos((S.f - S.at('derive')) / 4.5) : 0;
  return (<>
    <Svg><BenchTop /></Svg>
    <TopFade />
    <H at={0} color={C.blue}>What we want</H>
    <NamePlate x={NP1.x} y={NP1.y} w={NP1.w} h={NP1.h} s={48} fill="Pancakes!" at="prints" d={4} dur={44} />
    <RustCard code={TRAIT} x={120} y={UY} s={30} at="crate" title="hello_macro/src/lib.rs" border={C.violet} hl={[{line: 1, at: 'fn', color: C.blue}]} />
    <RustCard code={USER_TAIL} x={UX} y={UY} s={US} w={540} at="derive" d={-12} title="pancakes/src/main.rs" border={C.blue}
      lineAt={[S.at('derive', 26), undefined, 'call', 'call', 'call', 'call']}
      hl={[{line: 0, at: 'derive', d: 24, color: C.orange}, {line: 4, at: 'call', d: 8, color: C.blue}]} />
    {/* the order tag on its string */}
    {tp > 0 ? <Svg>
      <g transform={`translate(${lerp(420, 0, Math.min(1, tp))},${lerp(-520, 0, Math.min(1, tp))})`}>
        <path d={`M${pin[0]},${pin[1]} Q${pin[0] + 4},${eye[1]} ${eye[0]},${eye[1]}`} stroke="#c9b48a" strokeWidth={3} fill="none" />
        <g transform={`rotate(${swing},${eye[0]},${eye[1]})`}>
          <OrderTag x={eye[0] - 22} y={eye[1] - 40} w={330} h={80}>
            <text x={182} y={50} textAnchor="middle" fontFamily={mono} fontSize={21} fontWeight={700} fill="#3a2a10" style={{whiteSpace: 'pre'}}>#[derive(HelloMacro)]</text>
          </OrderTag>
        </g>
      </g>
      <circle cx={pin[0]} cy={pin[1]} r={6} fill={BRASS} stroke={BRASS_D} strokeWidth={2} opacity={Math.min(1, tp * 2)} />
    </Svg> : null}
    <TerminalCard x={120} y={720} s={26} at="prints" d={30} lines={[{t: HELLO_OUT, c: C.green}]} />
  </>);
};

// ------------------------------------------------------------------ S0402 By hand
const HS = 22;
export const S0402: React.FC = () => {
  const S = useS();
  useFontsReady();
  const gone = S.ease('def', 18);
  const stack = [MANUAL_IMPL, manualFor(MORE_TYPES[0]), manualFor(MORE_TYPES[1])];
  const g = rustGeom(100, 200, HS);
  const tnLine = TYPE_NAME_TRAIT.split('\n')[2], tnA = tnLine.indexOf('std::'), tnB = tnLine.indexOf('());') + 2;
  const pile = S.ease('def', 16, 10);
  return (<>
    <H at={0} color={C.blue}>By hand</H>
    {/* one hand-written impl per type */}
    {gone < 1 ? <div style={{position: 'absolute', inset: 0, opacity: 1 - gone}}>
      {stack.map((code, i) => (
        <RustCard key={i} code={code} x={100 + i * 70} y={200 + i * 236} s={HS} at={i === 0 ? 'hand' : 'per'} d={i === 0 ? 0 : (i - 1) * 14} border={C.slate} />
      ))}
      {S.on('per') ? <Illus x={100 + 2 * 70 + 820} y={200 + 2 * 236 + 8} o={S.ease('per', 12, 14)} /> : null}
      <TerminalCard x={1040} y={200} s={24} at="name" lines={[{t: MANUAL_OUT, c: C.green}]} />
      <Lab x={1040} y={420} s={30} c={C.text} o={S.ease('per', 14, 20)}>a block per type</Lab>
    </div> : null}
    {/* the pile they leave */}
    {pile > 0 ? <div style={{position: 'absolute', left: 1500, top: 830, opacity: pile}}>
      {[2, 1, 0].map(k => <div key={k} style={{position: 'absolute', left: k * 14, top: k * -12, width: 230, height: 110, borderRadius: 14, background: R.code, border: `2px solid ${rgba(C.slate, 0.6)}`, borderTop: `5px solid ${C.slate}`, boxShadow: '0 10px 24px rgba(0,0,0,0.4)'}}>
        {[0, 1, 2].map(j => <div key={j} style={{position: 'absolute', left: 22, top: 26 + j * 22, width: [150, 120, 170][j], height: 6, borderRadius: 3, background: rgba(C.slate, 0.35)}} />)}
      </div>)}
      <div style={{position: 'absolute', left: -10, top: 124, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, whiteSpace: 'nowrap'}}>hand-written impls</div>
    </div> : null}
    {/* a default method, using type_name */}
    <RustCard code={TYPE_NAME_TRAIT} x={100} y={200} s={HS} at="def" d={8} border={C.violet} hl={[{line: 2, at: 'tn', color: C.gold, from: tnA, to: tnB}]} />
    <RustCard code={TYPE_NAME_IMPL} x={100} y={432} s={HS} at="def" d={20} border={C.slate} />
    <Lab x={1290} y={214} w={560} s={28} c={C.red} o={S.ease('norefl', 14)}>no reflection</Lab>
    <Lab x={1290} y={254} w={560} s={26} c={C.text} o={S.ease('look', 14)}>no looking a type up by name while the program runs</Lab>
    <Lab x={1290} y={346} w={560} s={26} c={C.gold} o={S.ease('promise', 14)}>the full path, in a form not promised to stay the same</Lab>
    {S.on('full') ? <NamePlate x={300} y={540} w={1000} h={140} s={44} fill="m_type_name::Pancakes!" at="full" d={6} dur={60} /> : null}
    <TerminalCard x={300} y={720} s={24} at="full" d={40} lines={[{t: TYPE_NAME_OUT, c: C.green}]} />
    {S.on('full', 40) ? <Illus x={300 + 760} y={724} t="for example" o={S.ease('full', 12, 40)} /> : null}
    <div style={{position: 'absolute', left: 1100, top: 920, display: 'flex', alignItems: 'center', gap: 16, opacity: S.ease('exact', 14), fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>
      a macro sees <span style={{fontFamily: mono, color: OUT_C, border: `2.5px solid ${OUT_C}`, borderRadius: 10, padding: '2px 14px'}}>Pancakes</span>
    </div>
  </>);
};

// ------------------------------------------------------------------ S0403 Two crates
const CAB = {x: 120, y: 226, w: 860, h: 700};
const OD = {x: 160, y: 290, w: 780, h: 600};    // hello_macro's drawer front
const ID = {x: 300, y: 470, w: 500, h: 330};    // hello_macro_derive, nested in it
const Holder: React.FC<{x: number; y: number; w: number; t: string; o?: number; stripe?: number}> = ({x, y, w, t, o = 1, stripe = 0}) => (
  <g>
    <rect x={x - 4} y={y - 4} width={w + 8} height={58} rx={6} fill={BRASS_D} /><rect x={x} y={y} width={w} height={50} rx={4} fill="#efe6cf" />
    {stripe > 0 ? <rect x={x} y={y} width={22 * stripe} height={50} fill={C.red} /> : null}
    <text x={x + w / 2 + (stripe > 0 ? 10 : 0)} y={y + 34} textAnchor="middle" fontFamily={mono} fontSize={26} fontWeight={700} fill="#2b2723" opacity={o} style={{whiteSpace: 'pre'}}>{t}</text>
    {[x + 8, x + w - 8].map((cx, i) => <circle key={i} cx={cx} cy={y + 25} r={3.5} fill={BRASS_D} />)}
  </g>
);
const Handle: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 120}) => (
  <g><rect x={x - w / 2 + 6} y={y + 6} width={w} height={20} rx={10} fill="#000" opacity={0.35} /><rect x={x - w / 2} y={y} width={w} height={20} rx={10} fill={BRASS} stroke={BRASS_D} strokeWidth={2.5} /><rect x={x - w / 2 + 8} y={y + 3} width={w - 16} height={5} rx={3} fill={BRASS_L} opacity={0.8} /></g>
);
const Crate: React.FC<{x: number; y: number; w: number; h: number; t: string; o?: number}> = ({x, y, w, h, t, o = 1}) => (
  <g opacity={o}>
    <rect x={x + 6} y={y + 8} width={w} height={h} rx={4} fill="#000" opacity={0.35} />
    <rect x={x} y={y} width={w} height={h} rx={4} fill="#b88a55" stroke="#6e4a2e" strokeWidth={3} />
    {[0.33, 0.66].map((k, i) => <line key={i} x1={x} x2={x + w} y1={y + h * k} y2={y + h * k} stroke="#8a6238" strokeWidth={2} />)}
    <rect x={x} y={y} width={w} height={6} fill="#d8ab72" opacity={0.7} />
    <text x={x + w / 2} y={y + h / 2 + 10} textAnchor="middle" fontFamily={mono} fontSize={28} fontWeight={800} fill="#3a230e" style={{whiteSpace: 'pre'}}>{t}</text>
  </g>
);
export const S0403: React.FC = () => {
  const S = useS();
  const inner = S.ease('own', 18, 10), name = S.lin('hmd', 24), out = Math.sin(Math.PI * S.lin('inside', 36));
  const stripe = S.ease('pm', 14);
  const box = (k: number) => smooth(S.lin('sq', 30, k * 12));
  const boxes: {t: string; tx: number}[] = [{t: 'syn', tx: ID.x + 50}, {t: 'quote', tx: ID.x + 270}];
  const strings = S.ease('users', 30), other = S.ease('still', 24);
  const user: [number, number] = [1290, 720], user2: [number, number] = [1290, 880];
  const hO: [number, number] = [OD.x + OD.w / 2, OD.y + OD.h - 46], hI: [number, number] = [ID.x + ID.w / 2, ID.y + ID.h - 48];
  const str = (a: [number, number], b: [number, number], p: number, c: string) => p <= 0 ? null : <path d={`M${a[0]},${a[1]} C${a[0] - 200},${a[1] + 40} ${b[0] + 220},${b[1] + 120} ${b[0]},${b[1] + 12}`} stroke={c} strokeWidth={3.5} fill="none" strokeDasharray="1400 1400" strokeDashoffset={1400 * (1 - p)} />;
  const typed = (t: string, p: number) => t.slice(0, Math.round(t.length * p));
  return (<>
    <H at={0} color={C.blue}>Two crates</H>
    <Svg>
      {/* the cabinet */}
      <rect x={CAB.x + 10} y={CAB.y + 14} width={CAB.w} height={CAB.h} rx={10} fill="#000" opacity={0.4} />
      <rect x={CAB.x} y={CAB.y} width={CAB.w} height={CAB.h} rx={10} fill={WOOD_D} />
      <rect x={CAB.x + 8} y={CAB.y + 8} width={CAB.w - 16} height={14} rx={5} fill={WOOD_L} opacity={0.35} />
      {/* hello_macro's drawer */}
      <rect x={OD.x} y={OD.y} width={OD.w} height={OD.h} rx={8} fill={WOOD} stroke="#2a180c" strokeWidth={3} />
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M${OD.x + 6},${OD.y + 40 + i * 64} C${OD.x + 260},${OD.y + 30 + i * 64} ${OD.x + 520},${OD.y + 52 + i * 64} ${OD.x + OD.w - 6},${OD.y + 38 + i * 64}`} stroke="#2a180c" strokeOpacity={0.18} strokeWidth={2} fill="none" />)}
      <Holder x={OD.x + OD.w / 2 - 150} y={OD.y + 26} w={300} t="hello_macro" />
      <Handle x={hO[0]} y={hO[1]} />
      {/* hello_macro_derive's drawer, set into the front of the first; it slides out a little on "inside" */}
      {inner > 0 ? <g opacity={inner} transform={`translate(${-8 * out},${-10 * out}) scale(${1 + 0.03 * out})`} style={{transformOrigin: `${ID.x + ID.w / 2}px ${ID.y + ID.h / 2}px`}}>
        <rect x={ID.x - 8} y={ID.y - 8} width={ID.w + 16} height={ID.h + 16} rx={8} fill="#1a0f07" />
        <rect x={ID.x + 4 + 14 * out} y={ID.y + 6 + 18 * out} width={ID.w} height={ID.h} rx={8} fill="#000" opacity={0.3 + 0.2 * out} />
        <rect x={ID.x} y={ID.y} width={ID.w} height={ID.h} rx={8} fill={mix(WOOD, WOOD_L, 0.25)} stroke="#2a180c" strokeWidth={3} />
        <Holder x={ID.x + ID.w / 2 - 170} y={ID.y + 24} w={340} t={typed('hello_macro_derive', name)} stripe={stripe} />
        <Handle x={hI[0]} y={hI[1]} w={100} />
      </g> : null}
      {/* syn and quote, delivered from outside and set into the inner drawer */}
      {boxes.map((b, k) => box(k) > 0 ? <Crate key={k} x={lerp(2000, b.tx, box(k))} y={lerp(140, ID.y + 120, box(k)) - 60 * Math.sin(Math.PI * box(k))} w={180} h={84} t={b.t} /> : null)}
      {/* users: one crate takes both, another only the trait */}
      {str(user, hO, strings, C.gold)}{str(user, hI, S.ease('users', 30, 12), C.gold)}
      {str(user2, hO, other, C.teal)}
      {strings > 0 ? <Crate x={user[0]} y={user[1] - 40} w={230} h={84} t="pancakes" o={strings} /> : null}
      {other > 0 ? <Crate x={user2[0]} y={user2[1] - 40} w={280} h={84} t="another_app" o={other} /> : null}
    </Svg>
    <Lab x={1060} y={244} s={28} c={C.dim} o={S.ease('foo', 14) * (1 - S.lin('pm', 10))}>for a crate <M c={C.text}>foo</M>, its derive is <M c={C.text}>foo_derive</M></Lab>
    <RustCard code={DERIVE_TOML} x={1060} y={236} s={30} w={480} at="pm" title="hello_macro_derive/Cargo.toml" border={C.orange}
      hl={[{line: 1, at: 'pm', d: 8, color: C.red}, {line: 4, at: 'sq', color: C.teal}, {line: 5, at: 'sq', d: 8, color: C.teal}]} />
    <Lab x={1060} y={616} w={760} s={26} c={C.dim} o={S.ease('sq', 14, 30)}>both published on crates.io; users add both</Lab>
    <Lab x={user2[0] + 300} y={user2[1] - 18} s={26} c={C.teal} o={S.ease('still', 14, 20)}>the trait alone</Lab>
  </>);
};

// ------------------------------------------------------------------ S0404 The outer function (drei RenderTexture)
const CV = {x: 60, y: 180, w: 880, h: 820};
const OS = 22, OX = 950, OY = 206;
const label = (t: string, w: number, h: number, bg: string, ink: string, s = 0.5, m = true) => canvasTex(w, h, (g, W, Hh) => {
  rr(g, 4, 4, W - 8, Hh - 8, Hh * 0.18); g.fillStyle = bg; g.fill(); g.lineWidth = 6; g.strokeStyle = 'rgba(0,0,0,0.35)'; g.stroke();
  const fam = m ? `"${MONO}", Menlo, monospace` : `"${FONT}", sans-serif`;
  let px = Math.round(Hh * s); g.font = `700 ${px}px ${fam}`;
  const tw = g.measureText(t).width; if (tw > W - Hh * 0.5) { px = Math.floor(px * (W - Hh * 0.5) / tw); g.font = `700 ${px}px ${fam}`; }
  g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, W / 2, Hh / 2 + 2);
});
const Tile: React.FC<{t: string; p: V3; w: number; h?: number; bg: string; ink: string; o?: number; s?: number; m?: boolean}> = ({t, p, w, h = 0.5, bg, ink, o = 1, s, m}) => {
  const tex = useMemo(() => label(t, Math.round(w * 220), Math.round(h * 220), bg, ink, s, m), [t, w, h, bg, ink]);
  return <mesh position={p}><planeGeometry args={[w, h]} /><meshBasicMaterial map={tex} transparent opacity={o} toneMapped={false} /></mesh>;
};
type InnerP = {toSyn: number; tree: number; toQuote: number; code: number};
const Inner: React.FC<InnerP> = ({toSyn, tree, toQuote, code}) => {
  const toks = ['struct', 'Pancakes', ';'];
  const tw = [1.25, 1.4, 0.5];
  const SYN = -1.2, QUO = 2.75, MID = 0.78; // laid out so no label on the screen is under 20 px
  const ty0 = [0.62, 0, -0.62];
  const treeX = lerp(MID, QUO, toQuote), treeK = (1 - 0.8 * toQuote) * tree;
  return (<>
    <color attach="background" args={['#101216']} />
    <PerspectiveCamera makeDefault manual aspect={16 / 9} position={[0, 0, 5.6]} fov={40} onUpdate={(c: any) => c.updateProjectionMatrix()} />
    <Tile t="hello_macro_derive, running" p={[0, 1.66, 0]} w={4.4} h={0.44} bg="#262b35" ink={C.dim} s={0.56} m />
    {/* tokens, stacked at the left, go into syn */}
    {toks.map((t, i) => { const k = 1 - toSyn * cl01((toSyn - 0.6) / 0.4); return k > 0.02 ? <group key={i} scale={[k, k, k]} position={[lerp(-2.8 - (1.4 - tw[i]) / 2, SYN, toSyn), lerp(ty0[i], 0, toSyn), 0.02 * i]}><Tile t={t} p={[0, 0, 0]} w={tw[i]} bg={IN_C} ink="#16181d" /></group> : null; })}
    {/* syn and quote boxes */}
    <mesh position={[SYN, 0, -0.1]}><boxGeometry args={[1.1, 1.0, 0.3]} /><meshBasicMaterial color="#1f6f8b" toneMapped={false} /></mesh>
    <Tile t="syn" p={[SYN, 0, 0.08]} w={0.95} h={0.56} bg="#2b8fb0" ink="#ffffff" s={0.6} />
    <mesh position={[QUO, 0, -0.1]}><boxGeometry args={[1.1, 1.0, 0.3]} /><meshBasicMaterial color="#6a3f8f" toneMapped={false} /></mesh>
    <Tile t="quote" p={[QUO, 0, 0.08]} w={1.0} h={0.56} bg="#8b5bb5" ink="#ffffff" s={0.5} />
    {/* the tree: DeriveInput, ident, data */}
    {treeK > 0.02 && toQuote < 0.9 ? <group position={[treeX, 0.1, 0.1]} scale={[treeK, treeK, treeK]}>
      <Tile t="DeriveInput" p={[0, 0.55, 0]} w={2.0} h={0.5} bg={C.gold} ink="#2a1c06" s={0.56} />
      <Tile t="ident" p={[-0.6, -0.36, 0]} w={1.05} h={0.46} bg="#e8d48a" ink="#2a1c06" s={0.56} />
      <Tile t="data" p={[0.6, -0.36, 0]} w={1.05} h={0.46} bg="#e8d48a" ink="#2a1c06" s={0.56} />
      <mesh position={[-0.3, 0.08, -0.01]} rotation={[0, 0, -0.94]}><planeGeometry args={[0.05, 0.74]} /><meshBasicMaterial color="#c9a24c" toneMapped={false} /></mesh>
      <mesh position={[0.3, 0.08, -0.01]} rotation={[0, 0, 0.94]}><planeGeometry args={[0.05, 0.74]} /><meshBasicMaterial color="#c9a24c" toneMapped={false} /></mesh>
    </group> : null}
    {/* code out */}
    {code > 0.02 ? <Tile t="impl HelloMacro for Pancakes { … }" p={[lerp(QUO, 0.2, code), lerp(0, -1.35, code), 0.2]} w={6.2} h={0.56} bg={OUT_C} ink="#0f2a1c" o={code} s={0.5} /> : null}
  </>);
};
const BedTex = () => useMemo(() => canvasTex(2400, 200, (g, W, Hh) => {
  g.fillStyle = '#efe6cf'; g.fillRect(0, 0, W, Hh); g.fillStyle = '#cdbf9c'; for (let i = 0; i < 60; i++) g.fillRect(i * 40, 0, 2, Hh);
  g.font = `700 92px "${MONO}", Menlo, monospace`; g.textBaseline = 'middle';
  g.fillStyle = C.orange; g.fillText('#[derive(HelloMacro)]', 80, Hh / 2); g.fillStyle = '#2b2723'; g.fillText('struct Pancakes;', 1380, Hh / 2);
}), []);
const Machine: React.FC<{inner: InnerP}> = ({inner}) => {
  const bed = BedTex();
  const metal = useMemo(() => new THREE.MeshStandardMaterial({color: '#4b515e', metalness: 0.4, roughness: 0.55}), []);
  const dark = useMemo(() => new THREE.MeshStandardMaterial({color: '#2a2e37', metalness: 0.3, roughness: 0.6}), []);
  const brass = useMemo(() => new THREE.MeshStandardMaterial({color: BRASS, metalness: 0.6, roughness: 0.35}), []);
  return (<>
    <ambientLight intensity={0.55} />
    <directionalLight position={[4, 8, 6]} intensity={1.6} />
    <directionalLight position={[-6, 3, 4]} intensity={0.4} />
    {/* body */}
    <mesh position={[0, 0, 0]} material={metal}><boxGeometry args={[9, 2.4, 2.2]} /></mesh>
    <mesh position={[0, -1.35, 0]} material={dark}><boxGeometry args={[9.4, 0.3, 2.5]} /></mesh>
    {/* the bed and the stock on it, paused at the derive */}
    <mesh position={[0, 1.32, 0]} material={dark}><boxGeometry args={[11, 0.24, 1.6]} /></mesh>
    <mesh position={[0.4, 1.45, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[9.6, 0.8]} /><meshStandardMaterial map={bed} roughness={0.8} /></mesh>
    {[-4.9, 4.9].map((x, i) => <mesh key={i} position={[x, 1.6, 0]} material={brass}><cylinderGeometry args={[0.22, 0.22, 1.7, 24]} /></mesh>)}
    {/* the screen in its side, showing our function at work */}
    <mesh position={[1.2, -0.1, 1.12]} material={brass}><boxGeometry args={[3.5, 2.0, 0.1]} /></mesh>
    <mesh position={[1.2, -0.1, 1.18]}>
      <planeGeometry args={[3.2, 1.8]} />
      <meshBasicMaterial toneMapped={false}>
        <RenderTexture attach="map" width={1280} height={720} frames={Infinity}><Inner {...inner} /></RenderTexture>
      </meshBasicMaterial>
    </mesh>
    {/* dials */}
    {[-3.2, -2.2].map((x, i) => <mesh key={i} position={[x, -0.1, 1.14]} rotation={[Math.PI / 2, 0, 0]} material={brass}><cylinderGeometry args={[0.32, 0.32, 0.12, 32]} /></mesh>)}
  </>);
};
export const S0404: React.FC = () => {
  const S = useS();
  const ready = useFontsReady();
  // the camera finds the screen in the machine's side
  const k = smooth(S.lin('fn', 60, 4));
  const cam: V3 = [lerp(-1, 1.2, k), lerp(6.5, 1.3, k), lerp(18, 7.2, k)];
  const look: V3 = [lerp(0, 1.2, k), lerp(0, 0.15, k), lerp(0, 1.1, k)];
  const g = rustGeom(OX, OY, OS);
  return (<>
    <H at={0} color={C.blue}>The outer function</H>
    {ready ? <Stage x={CV.x} y={CV.y} w={CV.w} h={CV.h} p={cam} look={look} fov={36} shadows={false}>
      <Machine inner={{toSyn: smooth(S.lin('syn', 40, 6)), tree: smooth(S.lin('tree', 24)), toQuote: smooth(S.lin('quote', 40, 6)), code: smooth(S.lin('quote', 24, 40))}} />
      <Settle draws={4} />
    </Stage> : null}
    <Lab x={CV.x + 20} y={CV.y + 44} s={26} c={C.text} o={1 - S.lin('fn', 20, 20)} style={{background: rgba(C.bg, 0.85), borderRadius: 8, padding: '2px 12px'}}>the compiler, building pancakes</Lab>
    <Lab x={CV.x + 20} y={CV.y + CV.h - 50} s={26} c={C.text} o={S.ease('fn', 16, 60)} style={{background: rgba(C.bg, 0.85), borderRadius: 8, padding: '2px 12px'}}>our function, running inside the compiler</Lab>
    <RustCard code={OUTER_FN} x={OX} y={OY} s={OS} border={C.violet} at="fn" d={10}
      hl={[{line: 0, at: 'attr', out: 'input', color: C.orange}, {line: 1, at: 'input', out: 'syn', color: C.blue, from: 22, to: 41}, {line: 4, at: 'syn', out: 'calls', color: C.teal}, {line: 7, at: 'calls', out: 'pm', color: C.violet}]} />
    {S.on('attr', 10) ? <Lab x={OX + 20} y={OY + 44 + 9 * OS * 1.5 + 16} s={26} c={C.orange} o={S.ease('connects', 14) * (1 - S.lin('pm', 10))}>connects <M c={C.text}>derive(HelloMacro)</M> to this function</Lab> : null}
    {[{at: 'iface', t: 'proc_macro', d: 'the compiler\'s interface', c: C.blue}, {at: 'synl', t: 'syn', d: 'code ⇒ structures', c: C.teal}, {at: 'quote', t: 'quote', d: 'structures ⇒ code', c: C.violet}].map((r, i) => (
      <div key={i} style={{position: 'absolute', left: OX + 20, top: 610 + i * 72, opacity: S.ease(r.at, 14), display: 'flex', gap: 18, alignItems: 'baseline', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>
        <span style={{fontFamily: mono, color: r.c, minWidth: 210}}>{r.t}</span><span>{r.d}</span>
      </div>
    ))}
    <Lab x={OX + 20} y={850} w={880} s={28} c={C.gold} o={S.ease('same', 14)}>much the same in almost every procedural macro</Lab>
  </>);
};

// ------------------------------------------------------------------ S0405 What syn gives back
const SHEET = {x: 150, y: 300, w: 760, h: 300};
const NODES: {id: string; t: string; x: number; y: number; at: string; c: string; m?: boolean; more?: boolean}[] = [
  {id: 'di', t: 'DeriveInput', x: 530, y: 330, at: 'desc', c: C.gold, m: true},
  {id: 'ident', t: 'ident', x: 330, y: 480, at: 'ident', c: C.gold, m: true},
  {id: 'pan', t: '"Pancakes"', x: 330, y: 620, at: 'ident', c: OUT_C, m: true},
  {id: 'data', t: 'data', x: 720, y: 480, at: 'data', c: C.teal, m: true},
  {id: 'unit', t: 'Fields::Unit', x: 720, y: 620, at: 'fields', c: C.teal, m: true},
  {id: 'attrs', t: 'attrs', x: 230, y: 760, at: 'more', c: C.slate, m: true, more: true},
  {id: 'vis', t: 'vis', x: 530, y: 760, at: 'more', c: C.slate, m: true, more: true},
  {id: 'gen', t: 'generics', x: 820, y: 760, at: 'more', c: C.slate, m: true, more: true},
];
const EDGES: [string, string][] = [['di', 'ident'], ['di', 'data'], ['ident', 'pan'], ['data', 'unit'], ['di', 'attrs'], ['di', 'vis'], ['di', 'gen']];
export const S0405: React.FC = () => {
  const S = useS();
  // the sheet is drawn back to the right, folding as it goes
  const back = smooth(S.lin('desc', 40, 4));
  const lit = S.ease('need', 16);
  const node = (id: string) => NODES.find(n => n.id === id)!;
  const vis = (n: typeof NODES[number]) => S.ease(n.at, 14, n.id === 'di' ? 26 : 0);
  const dimmed = (id: string) => ['ident', 'pan', 'di'].includes(id) ? 0 : lit;
  return (<>
    <Svg><BenchTop /></Svg>
    <TopFade />
    <H at={0} color={C.blue}>What syn gives back</H>
    {/* the tree that stands where the stock was */}
    <Svg>{EDGES.map(([a, b], i) => { const A = node(a), B = node(b), o = Math.min(vis(A), vis(B)) * (1 - 0.75 * Math.max(dimmed(a), dimmed(b))) * (B.more ? 0.7 : 1);
      return o > 0 ? <path key={i} d={`M${A.x},${A.y + 26} C${A.x},${A.y + 80} ${B.x},${B.y - 80} ${B.x},${B.y - 26}`} stroke={['ident', 'pan'].includes(b) ? mix(C.gold, '#ffffff', 0.2 * lit) : '#d8cfb8'} strokeWidth={['ident', 'pan'].includes(b) ? 4 + 2 * lit : 4} fill="none" opacity={o} strokeDasharray={B.more ? '8 8' : undefined} /> : null; })}</Svg>
    {NODES.map(n => { const o = vis(n); if (o <= 0) return null;
      const gold = (n.id === 'ident' || n.id === 'pan') ? lit : 0;
      return <div key={n.id} style={{position: 'absolute', left: n.x, top: n.y, transform: `translate(-50%,-50%) scale(${0.85 + 0.15 * o})`, opacity: o * (1 - 0.7 * dimmed(n.id)) * (n.more ? 0.75 : 1),
        fontFamily: n.m ? mono : FONT, fontSize: 30, fontWeight: 700, color: C.text, background: rgba(n.c, 0.16 + 0.2 * gold), border: `${n.more ? 2 : 3}px ${n.more ? 'dashed' : 'solid'} ${rgba(n.c, 0.9)}`, borderRadius: 12, padding: '6px 18px', whiteSpace: 'pre',
        boxShadow: gold > 0 ? `0 0 ${24 * gold}px ${rgba(C.gold, 0.6 * gold)}` : '0 8px 20px rgba(0,0,0,0.35)'}}>{n.t}</div>; })}
    {/* the item the derive was written on */}
    <div style={{position: 'absolute', left: 150, top: 880, opacity: S.ease('sp', 14) * (1 - 0.6 * lit), fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, display: 'flex', gap: 16, alignItems: 'center'}}>
      written on <span style={{fontFamily: mono, fontSize: 28, background: R.code, border: `2px solid ${C.line}`, borderRadius: 10, padding: '4px 14px'}}>{paintRust('struct Pancakes;')}</span>
    </div>
    {/* the stock under a coarse sheet, drawn back on "a structure that describes" */}
    {back < 1 ? <Fx x={SHEET.x - 40} y={SHEET.y - 60} w={SHEET.w + 380} h={SHEET.h + 120} effects={[burlap({amount: 0.7, size: 6, roughness: 0.75, seed: 3, color: '#3b2a14'})]}>
      <div style={{position: 'absolute', left: 40 + SHEET.w * back * 0.85, top: 60 - 30 * back, width: SHEET.w * (1 - 0.85 * back), height: SHEET.h + 60 * back, borderRadius: 14, background: `linear-gradient(${90 + 20 * back}deg, #d8c39a, #c9b083 ${60 - 30 * back}%, #a88d60)`,
        boxShadow: `0 ${12 + 20 * back}px 30px rgba(0,0,0,0.45)`, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 60, top: SHEET.h / 2 - 40, display: 'flex', gap: 22, transform: `scaleX(${1 / Math.max(0.15, 1)})`, opacity: 1 - back * 1.4}}>
          {['struct', 'Pancakes', ';'].map((t, i) => <div key={i} style={{fontFamily: mono, fontSize: 44, fontWeight: 700, color: '#2b2219', border: '3px solid rgba(43,34,25,0.7)', borderRadius: 12, padding: '6px 22px'}}>{t}</div>)}
        </div>
        {/* folds */}
        {[0.3, 0.55, 0.78].map((f, i) => <div key={i} style={{position: 'absolute', left: `${f * 100}%`, top: 0, bottom: 0, width: 16 + 30 * back, background: `linear-gradient(90deg, rgba(0,0,0,0), rgba(0,0,0,${0.12 + 0.25 * back}), rgba(255,255,255,0.08))`}} />)}
      </div>
    </Fx> : null}
    <Lab x={150} y={250} s={28} c={C.dim} o={1 - S.lin('desc', 12)}>the tokens, as they come in</Lab>
    {/* what the macro printed */}
    <RustCard code={DI_IDENT} x={1060} y={250} s={24} at="ident" border={C.gold} title="ast, printed" />
    <RustCard code={DI_DATA} x={1060} y={520} s={24} at="data" border={C.teal} hl={[{line: 2, at: 'fields', color: C.teal}]} style={{opacity: 1 - 0.6 * lit}} />
    {S.on('ident') ? <Illus x={1060 + 300} y={208} t="output trimmed" o={S.ease('ident', 12)} /> : null}
  </>);
};
