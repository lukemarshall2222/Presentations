// Order: the number line with a hanging NaN; the contour map (D3); the gradient band; the ringer's rod.
import React from 'react';
// @ts-ignore: d3 ships without type declarations in this project
import {contours, range} from 'd3';
import {linearGradient} from '@remotion/effects/linear-gradient';
import {C, FONT, H, Svg, useS, rgba, Ring} from '../kit';
import {RustCard, CompilerMessage, TerminalCard, rustGeom, paintRust} from '../rustkit';
import {Fx, Illus, Lab, Question, useGapDim, useAfterGap} from '../motifs';
import {Tile, Rod, RingBand, Tx, Ln, Out, TC, mono, lerp, cl01, smooth, mix, NEVER} from '../world';
import {NAN_CMP, NAN_CMP_OUT, MEASURE, MEASURE_SWAPPED, ORD_MAIN, ORD_OUT, ORD_OUT_SWAPPED, AGE_ENUM, AGE_ENUM_SWAPPED, AGE_MAIN, AGE_OUT, AGE_OUT_SWAPPED,
  BTREE_INSERTS, BTREE_OUT, SORT_F64, SORT_F64_ERR} from '../code';

const V = C.violet;
/** A value chip (HTML), mono, in a rounded box. */
const Chip2: React.FC<{x: number; y: number; t: string; c?: string; s?: number; o?: number; w?: number; style?: React.CSSProperties}> = ({x, y, t, c = C.teal, s = 30, o = 1, w, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', opacity: o, fontFamily: mono, fontSize: s, fontWeight: 700, color: c, background: rgba(c, 0.12), border: `2.5px solid ${rgba(c, 0.7)}`, borderRadius: 12, padding: `${s * 0.2}px ${s * 0.45}px`, whiteSpace: 'pre', lineHeight: 1.2, boxSizing: 'border-box', ...style}}>{t}</div>
);
/** Code outputs set beside a card's lines: "⇒ value". */
const Outs: React.FC<{x: number; g: ReturnType<typeof rustGeom>; rows: {line: number; t: string; at: string; d?: number; c?: string; o?: number}[]; s: number}> = ({x, g, rows, s}) => {
  const S = useS();
  return <>{rows.map((r, i) => S.on(r.at, r.d ?? 0) ? <div key={i} style={{position: 'absolute', left: x, top: g.lineTop(r.line), height: g.lh, lineHeight: `${g.lh}px`, fontFamily: mono, fontSize: s, fontWeight: 700, whiteSpace: 'pre',
    color: r.c ?? (r.t === 'true' ? C.green : r.t === 'false' ? C.red : C.gold), opacity: S.ease(r.at, 8, r.d ?? 0) * (r.o ?? 1)}}>{'⇒ ' + r.t}</div> : null)}</>;
};

// ------------------------------------------------------------------ S0401 Less, more, or no answer
const NL = {x0: 200, x1: 1480, y: 700};
const tickX = (v: number) => 300 + v * 360;
const NANX = 1200, NANY = 560;
export const S0401: React.FC = () => {
  const S = useS();
  const ops = ['<', '>', '<=', '>='];
  const drop = S.on('needs') ? S.sp('needs', 0, {damping: 13}) : 0;
  const somes = ['Some(Less)', 'Some(Equal)', 'Some(Greater)'];
  const lineIn = S.on('nan') ? S.ease('nan', 24) : 0;
  const one = S.on('one') ? S.sp('one', 0, {damping: 12}) : 0, two = S.on('one') ? S.sp('one', 8, {damping: 12}) : 0;
  const arc = S.on('one', 18) ? S.ease('one', 20, 18) : 0;
  const nan = S.on('onenan') ? S.sp('onenan', 0, {damping: 9}) : 0;
  // the arrow from 1 looks for the hanging value, can't settle, and fades
  const look = S.on('onenan', 16) ? S.f - S.at('onenan', 16) : -1;
  const lookA = look < 0 ? 0 : -9 + 24 * Math.sin(look / 4.2) * Math.exp(-look / 40);
  const lookO = look < 0 ? 0 : Math.min(1, look / 8) * (1 - cl01((look - 40) / 18));
  const noneO = look < 0 ? 0 : cl01((look - 36) / 10);
  const bob = S.on('onenan') ? 4 * Math.sin((S.f - S.at('onenan')) / 11) : 0;
  const tr = S.on('false') ? S.f - S.at('false') : -1;
  const reach = (d: number) => tr < d ? 0 : tr < d + 14 ? smooth((tr - d) / 14) : tr < d + 30 ? 1 - smooth((tr - d - 14) / 16) * 0.6 : 0.4;
  const grey = (d: number) => tr < d + 12 ? 0 : cl01((tr - d - 12) / 8);
  const g = rustGeom(110, 820, 24);
  const outs = NAN_CMP_OUT.split('\n');
  const ax = tickX(1) + 34, ay = NL.y - 66;
  return (<>
    <H at="order" color={TC.PartialOrd}>Less, more, or no answer</H>
    <div style={{position: 'absolute', left: 110, top: 220, display: 'flex', gap: 18}}>
      {ops.map((o, i) => S.on('ops', i * 5) ? <Chip2 key={i} x={0} y={0} t={o} c={V} s={40} w={96} o={S.ease('ops', 10, i * 5)} style={{position: 'relative', transform: `translateY(${(1 - S.ease('ops', 12, i * 5)) * -24}px)`}} /> : null)}
    </div>
    {S.on('needs') ? <Svg>
      <Tile x={1450} y={290} w={260} h={76} name="PartialEq" ts={28} o={S.ease('needs', 8)} />
      <Tile x={1450} y={lerp(120, 198, drop)} w={260} h={76} name="PartialOrd" ts={28} o={Math.min(1, drop * 2)} />
      <Tx x={1580} y={410} s={22} c={C.dim} w={600} o={S.ease('needs', 10, 14)}>stands on PartialEq</Tx>
    </Svg> : null}
    {S.on('pc') ? <div style={{position: 'absolute', left: 110, top: 362, opacity: S.ease('pc', 10), fontFamily: mono, fontSize: 36, fontWeight: 700, color: C.blue}}>partial_cmp <span style={{color: C.dim, fontFamily: FONT}}>→</span></div> : null}
    <div style={{position: 'absolute', left: 440, top: 352, display: 'flex', gap: 20}}>
      {somes.map((t, i) => S.on('some', i * 6) ? <Chip2 key={i} x={0} y={0} t={t} s={28} o={S.ease('some', 10, i * 6)} style={{position: 'relative'}} /> : null)}
      {S.on('none') ? <Chip2 x={0} y={0} t="None" c={C.slate} s={28} o={S.ease('none', 10)} style={{position: 'relative', marginLeft: 26}} /> : null}
    </div>
    {S.on('none') ? <Lab x={1316} y={430} s={22} c={C.dim} o={S.ease('none', 10, 8)}>no answer</Lab> : null}
    {/* the number line */}
    {lineIn > 0 ? <Svg>
      <path d={`M${NL.x0},${NL.y} H${lerp(NL.x0, NL.x1, lineIn)}`} stroke="#8a91a0" strokeWidth={4} />
      <path d={`M${NL.x1 - 16},${NL.y - 10} L${NL.x1},${NL.y} L${NL.x1 - 16},${NL.y + 10}`} stroke="#8a91a0" strokeWidth={4} fill="none" opacity={lineIn > 0.98 ? 1 : 0} />
      {[0, 1, 2, 3].map(v => tickX(v) <= lerp(NL.x0, NL.x1, lineIn) ? <g key={v}><path d={`M${tickX(v)},${NL.y - 14} V${NL.y + 14}`} stroke="#8a91a0" strokeWidth={4} /><Tx x={tickX(v)} y={NL.y + 52} s={28} c={C.dim} m>{v + '.0'}</Tx></g> : null)}
      {/* 1 and 2 drop onto their ticks; an arrow from 1 to 2 */}
      {one > 0 ? <g transform={`translate(${tickX(1)},${lerp(NL.y - 300, NL.y - 46, one)})`}><circle r={30} fill={rgba(C.gold, 0.16)} stroke={C.gold} strokeWidth={3} /><Tx x={0} y={10} s={28} c={C.gold} m>1</Tx></g> : null}
      {two > 0 ? <g transform={`translate(${tickX(2)},${lerp(NL.y - 300, NL.y - 46, two)})`}><circle r={30} fill={rgba(C.gold, 0.16)} stroke={C.gold} strokeWidth={3} /><Tx x={0} y={10} s={28} c={C.gold} m>2</Tx></g> : null}
      {arc > 0 ? <g opacity={1 - 0.6 * lookO}>
        <path d={`M${tickX(1) + 24},${NL.y - 80} Q${(tickX(1) + tickX(2)) / 2},${NL.y - 190} ${tickX(2) - 24},${NL.y - 80}`} stroke={C.teal} strokeWidth={5} fill="none" pathLength={1} strokeDasharray={`${arc} 1`} />
        {arc > 0.95 ? <path d={`M${tickX(2) - 24},${NL.y - 80} l-4,-22 M${tickX(2) - 24},${NL.y - 80} l-22,-6`} stroke={C.teal} strokeWidth={5} strokeLinecap="round" /> : null}
      </g> : null}
      {/* the hanging value: no tick under it */}
      {nan > 0 ? <g>
        <path d={`M${NANX},${NANY + 36 + bob} V${NL.y - 6}`} stroke={C.red} strokeWidth={2.5} strokeDasharray="6 8" opacity={0.6 * Math.min(1, nan)} />
        <g transform={`translate(${NANX},${lerp(NANY - 260, NANY, nan) + bob})`}><rect x={-66} y={-34} width={132} height={68} rx={14} fill={rgba(C.red, 0.14)} stroke={C.red} strokeWidth={3} /><Tx x={0} y={11} s={30} c={C.red} m>NaN</Tx></g>
      </g> : null}
      {lookO > 0 ? <g transform={`translate(${ax},${ay}) rotate(${lookA})`} opacity={lookO}>
        <path d="M0,0 H440" stroke={C.teal} strokeWidth={5} strokeDasharray="14 10" /><path d="M440,0 l-18,-12 M440,0 l-18,12" stroke={C.teal} strokeWidth={5} strokeLinecap="round" />
      </g> : null}
      {/* < and > try it from each side */}
      {tr >= 0 ? [{t: '<', side: -1, d: 0}, {t: '>', side: 1, d: 8}].map((p, i) => {
        const x = NANX + p.side * lerp(190, 100, reach(p.d)), c = mix(C.violet, '#5d6372', grey(p.d));
        return <g key={i} transform={`translate(${x},${NANY + bob})`} opacity={cl01(tr - p.d) }><rect x={-30} y={-28} width={60} height={56} rx={10} fill={rgba(c, 0.16)} stroke={c} strokeWidth={3} /><Tx x={0} y={10} s={30} c={c} m>{p.t}</Tx></g>;
      }) : null}
    </Svg> : null}
    {arc > 0.6 ? <Chip2 x={(tickX(1) + tickX(2)) / 2 - 100} y={NL.y - 262} w={200} t="Some(Less)" s={26} o={smooth((arc - 0.6) / 0.4)} /> : null}
    {noneO > 0 ? <Chip2 x={NANX - 52} y={NANY - 112} w={104} t="None" c={C.slate} s={26} o={noneO} /> : null}
    {S.on('one') ? <><RustCard x={110} y={820} s={24} code={NAN_CMP} at="one" d={0} lineAt={['one', 'onenan', 'false']} />
      <Outs x={g.colX(45) + 60} g={g} s={24} rows={[{line: 0, t: outs[0], at: 'one', d: 30}, {line: 1, t: outs[1], at: 'onenan', d: 50, c: C.slate}, {line: 2, t: outs[2], at: 'false', d: 30}]} />
      <Illus x={g.colX(45) + 330} y={830} t="for example" o={S.ease('one', 10, 10)} /></> : null}
  </>);
};

// ------------------------------------------------------------------ the contour map (S0402, S0403)
// Each point's rank in the derived order: (wing − 60) × 21 + (weight − 10), exactly; level lines every 7 ranks.
type Seg = [number, number][];
const rankWing = new Array(441).fill(0).map((_, k) => (k % 21) * 21 + Math.floor(k / 21));   // value[j*21+i] = i*21 + j
const rankWeight = new Array(441).fill(0).map((_, k) => Math.floor(k / 21) * 21 + (k % 21)); // fields swapped: j*21 + i
const lines = (vals: number[]): {value: number; segs: Seg[]}[] => contours().size([21, 21]).smooth(false).thresholds(range(7, 441, 7))(vals).map((c: any) => {
  // keep only the level line itself: drop the stretches along the map's border
  const out: Seg[] = [];
  for (const poly of c.coordinates as any[]) for (const ring of poly as any[]) {
    let cur: Seg = [];
    for (const [x, y] of ring as [number, number][]) {
      const edge = x <= 0 || x >= 21 || y <= 0 || y >= 21;
      if (edge) { if (cur.length > 1) out.push(cur); cur = []; } else cur.push([x, y]);
    }
    if (cur.length > 1) out.push(cur);
  }
  return {value: c.value, segs: out};
});
const LINES_A = lines(rankWing), LINES_B = lines(rankWeight);
const MX = 1130, MY = 226, CS = 30, MW = 21 * CS;
const px = (x: number) => MX + x * CS, py = (y: number) => MY + MW - y * CS;
const wingX = (w: number) => px(w - 60 + 0.5), weightY = (g: number) => py(g - 10 + 0.5);
const segD = (s: Seg) => s.map(([x, y], i) => `${i ? 'L' : 'M'}${px(x).toFixed(1)},${py(y).toFixed(1)}`).join('');
const near = (s: Seg, X: number, Y: number) => {
  let d = 1e9;
  for (let i = 1; i < s.length; i++) {
    const [x1, y1] = [px(s[i - 1][0]), py(s[i - 1][1])], [x2, y2] = [px(s[i][0]), py(s[i][1])];
    const dx = x2 - x1, dy = y2 - y1, L = dx * dx + dy * dy || 1, t = cl01(((X - x1) * dx + (Y - y1) * dy) / L);
    d = Math.min(d, Math.hypot(X - (x1 + t * dx), Y - (y1 + t * dy)));
  }
  return d;
};
const ContourMap: React.FC<{set: typeof LINES_A; draw?: number; o?: number; dot?: [number, number] | null; lit?: number[]; litP?: number; flip?: number; axesO?: number; weightDim?: number; wingDim?: number}> = ({set, draw = 1, o = 1, dot = null, lit = [], litP = 0, flip = 0, axesO = 1, weightDim = 0, wingDim = 0}) => {
  const cx = MX + MW / 2, cy = MY + MW / 2, k = Math.cos(Math.PI * flip);
  return (
    <g opacity={o}>
      <rect x={MX} y={MY} width={MW} height={MW} rx={6} fill="#1a1d24" stroke="#3a404c" strokeWidth={2} />
      <g transform={flip > 0 ? `translate(${cx},${cy}) rotate(-45) scale(1,${k}) rotate(45) translate(${-cx},${-cy})` : undefined}>
        {set.map((l, i) => {
          const p = cl01(draw * 1.6 - (i / set.length) * 0.6);
          if (p <= 0) return null;
          const hot = dot ? Math.max(0, ...l.segs.map(s => 1 - near(s, dot[0], dot[1]) / 16)) : 0;
          const isLit = lit.includes(l.value) ? litP : 0;
          const col = isLit > 0 ? mix(V, C.gold, isLit) : hot > 0 ? mix(V, C.gold, hot) : V;
          return <g key={i}>{l.segs.map((s, j) => <path key={j} d={segD(s)} fill="none" stroke={col} strokeWidth={isLit > 0 ? lerp(2, 5, isLit) : hot > 0 ? 2 + 2 * hot : 2} opacity={isLit > 0 || hot > 0 ? 1 : 0.55 + 0.35 * (l.value % 21 === 0 ? 1 : 0)} pathLength={1} strokeDasharray={p < 1 ? `${p} 1` : undefined} />)}</g>;
        })}
      </g>
      {/* axes */}
      <g opacity={axesO}>
        <g opacity={1 - 0.75 * wingDim}>
          {[60, 70, 80].map(w => <Tx key={w} x={wingX(w)} y={MY + MW + 34} s={24} c={C.dim} m>{String(w)}</Tx>)}
          <Tx x={MX + MW / 2} y={MY + MW + 72} s={26} c={C.text} m>wing_mm</Tx>
        </g>
        <g opacity={1 - 0.75 * weightDim}>
          {[10, 20, 30].map(w => <Tx key={w} x={MX - 14} y={weightY(w) + 8} s={24} c={C.dim} m a="end">{String(w)}</Tx>)}
          <g transform={`translate(${MX - 74},${MY + MW / 2}) rotate(-90)`}><Tx x={0} y={0} s={26} c={C.text} m>weight_g</Tx></g>
        </g>
      </g>
    </g>
  );
};
const Dot: React.FC<{x: number; y: number; t: string; o?: number; c?: string; glow?: number; side?: number}> = ({x, y, t, o = 1, c = C.text, glow = 0, side = 1}) => (
  <g opacity={o}>
    {glow > 0 ? <circle cx={x} cy={y} r={26} fill={C.gold} opacity={0.3 * glow} /> : null}
    <circle cx={x} cy={y} r={11} fill={c} stroke="#14161b" strokeWidth={3} />
    <Tx x={x + side * 26} y={y + 9} s={28} c={c} m a={side > 0 ? 'start' : 'end'}>{t}</Tx>
  </g>
);

// ------------------------------------------------------------------ S0402 The first field decides
const WORDS = ['rail', 'raven', 'robin'];
export const S0402: React.FC = () => {
  const S = useS();
  const draw = S.on('field') ? S.lin('field', 60) : 0;
  const mR = S.on('first') ? smooth(S.lin('first', 56)) : 0;
  const mU = S.on('tie') ? smooth(S.lin('tie', 66)) : 0;
  const dot: [number, number] = [lerp(wingX(62), wingX(77), mR), lerp(weightY(13), weightY(28), mU)];
  const trail = S.on('first');
  const l1 = S.on('index', 12) ? S.ease('index', 10, 12) : 0, l2 = S.on('second') ? S.ease('second', 10) : 0;
  const g = rustGeom(110, 250, 30);
  return (<>
    <H at="how" color={TC.PartialOrd}>The first field decides</H>
    <RustCard x={110} y={250} s={30} code={MEASURE} at="how" d={4}
      hl={[{line: 2, at: 'first', color: C.gold}, {line: 3, at: 'tie', color: C.blue}]} />
    {S.on('field') ? <>
      <Lab x={g.colX(20)} y={g.lineTop(2) + 6} s={24} c={C.gold} o={S.ease('field', 10, 8)}>1st</Lab>
      <Lab x={g.colX(20)} y={g.lineTop(3) + 6} s={24} c={C.blue} o={S.ease('field', 10, 20)}>2nd</Lab>
    </> : null}
    <Illus x={110} y={g.lineTop(5) + 40} t="for example" o={S.ease('how', 10, 10)} />
    <Svg>
      {S.on('field') ? <ContourMap set={LINES_A} draw={draw} dot={trail ? dot : null} axesO={S.ease('field', 12)} /> : null}
      {trail ? <g>
        <path d={`M${wingX(62)},${weightY(13)} H${dot[0]}`} stroke={C.gold} strokeWidth={3} strokeDasharray="4 8" opacity={0.7} />
        {mU > 0 ? <path d={`M${wingX(77)},${weightY(13)} V${dot[1]}`} stroke={C.blue} strokeWidth={3} strokeDasharray="4 8" opacity={0.7} /> : null}
        <circle cx={dot[0]} cy={dot[1]} r={13} fill={C.text} stroke="#14161b" strokeWidth={3} opacity={S.ease('first', 8)} />
      </g> : null}
    </Svg>
    {S.on('that') ? <Lab x={110} y={606} s={26} c={C.gold} o={S.ease('that', 10)}>→ the wing changes: line after line</Lab> : null}
    {S.on('tie') ? <Lab x={110} y={648} s={26} c={C.blue} o={S.ease('tie', 10, 20)}>↑ the weight changes: one band, then a step</Lab> : null}
    {/* the index margin */}
    {S.on('index') ? <div style={{position: 'absolute', left: 110, top: 716, opacity: S.ease('index', 12)}}>
      <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, marginBottom: 8}}>an index</div>
      {WORDS.map((w, i) => <div key={i} style={{fontFamily: mono, fontSize: 46, fontWeight: 700, lineHeight: 1.3, whiteSpace: 'pre', color: C.text}}>
        <span style={{color: mix(C.text, C.gold, l1), background: rgba(C.gold, 0.15 * l1), borderRadius: 6}}>{w[0]}</span>
        <span style={{color: mix(C.text, C.blue, l2), background: rgba(C.blue, 0.15 * l2), borderRadius: 6}}>{w[1]}</span>
        <span style={{color: C.dim}}>{w.slice(2)}</span>
      </div>)}
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ line swap inside a code card
/** A code card whose lines i and j trade places with progress p (0..1). */
const SwapCard: React.FC<{code: string; x: number; y: number; s: number; i: number; j: number; p: number; at: string; d?: number; hl?: any[]; children?: React.ReactNode}> = ({code, x, y, s, i, j, p, at, d = 0, hl, children}) => {
  const L = code.split('\n');
  const g = rustGeom(0, 0, s);
  if (p <= 0) return <RustCard x={x} y={y} s={s} code={code} at={at} d={d} hl={hl}>{children}</RustCard>;
  const lineAt = L.map((_, k) => (k === i || k === j ? NEVER : undefined)) as any;
  const row = (k: number, to: number, side: number) => {
    const t = smooth(p), yy = lerp(g.lineTop(k), g.lineTop(to), t), xx = g.colX(0) + side * (side > 0 ? 260 : 60) * Math.sin(Math.PI * t);
    return <div key={k} style={{position: 'absolute', left: xx, top: yy, height: g.lh, lineHeight: `${g.lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre'}}>{paintRust(L[k])}</div>;
  };
  return <RustCard x={x} y={y} s={s} code={code} at={at} d={d} lineAt={lineAt} hl={hl}>{row(i, j, 1)}{row(j, i, -1)}{children}</RustCard>;
};

// ------------------------------------------------------------------ S0403 Wing first (pause)
const A = {w: 70, g: 18}, B = {w: 68, g: 25};
export const S0403: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.16);
  const after = useAfterGap();
  const swapP = S.on('swap') ? S.lin('swap', 30) : 0;
  const flip = S.on('wf') ? smooth(S.lin('wf', 40)) : 0;
  const flipped = flip >= 1;
  const g = rustGeom(110, 250, 24);
  const gm = rustGeom(110, 470, 26);
  const differ = S.on('differ') ? S.ease('differ', 14) : 0;
  const flipLit = S.on('flip') ? S.ease('flip', 14) : 0;
  const pa = [wingX(A.w), weightY(A.g)] as const, pb = [wingX(B.w), weightY(B.g)] as const;
  const swapped = S.on('swap');
  const outO = 1 - (S.on('swap') ? S.ease('swap', 8) : 0);
  return (<>
    <div style={{opacity: dim}}>
      <H at="two" color={TC.PartialOrd}>Wing first</H>
      <RustCard x={110} y={250} s={24} code={ORD_MAIN} at="two" d={4} lineAt={['a', 'b', 'q', 'q']} />
      <Outs x={g.colX(47) + 60} g={g} s={24} rows={[{line: 2, t: ORD_OUT.split('\n')[0], at: 'no', o: outO}, {line: 3, t: ORD_OUT.split('\n')[1], at: 'no', d: 8, o: outO, c: C.teal},
        {line: 2, t: ORD_OUT_SWAPPED.split('\n')[0], at: 'flip'}, {line: 3, t: ORD_OUT_SWAPPED.split('\n')[1], at: 'flip', d: 8, c: C.teal}]} />
      <Illus x={g.colX(47) + 60} y={g.lineTop(0)} t="for example" o={S.ease('two', 10, 10)} />
      {S.on('order') ? <SwapCard code={MEASURE} x={110} y={470} s={26} i={2} j={3} p={swapP} at="order"
        hl={swapped ? [] : [{line: 2, at: 'order', d: 6, color: C.gold}]} /> : null}
      {swapped && S.on('part') ? <div style={{position: 'absolute', left: gm.colX(18), top: gm.lineTop(2) - 4, width: 22, height: 2 * gm.lh + 8, borderRight: `4px solid ${V}`, borderTop: `4px solid ${V}`, borderBottom: `4px solid ${V}`, borderRadius: 6, opacity: S.ease('part', 10)}} /> : null}
      {swapped && S.on('part') ? <Lab x={gm.colX(18) + 40} y={gm.lineTop(2) + 6} w={290} s={26} c={V} o={S.ease('part', 10, 6)}>this order is part of the derive</Lab> : null}
    </div>
    <Svg style={{opacity: dim}}>
      {/* the old lines turn over the diagonal and fade as the recomputed ones (fields swapped) come in: no path morphing */}
      {S.on('two') && !flipped ? <ContourMap set={LINES_A} flip={flip} draw={S.lin('two', 30)} o={1 - smooth((flip - 0.3) / 0.4)}
        lit={[196]} litP={differ * (1 - flip)} weightDim={differ * (1 - flip)} axesO={1} /> : null}
      {flip > 0.4 ? <ContourMap set={LINES_B} o={smooth((flip - 0.4) / 0.5)} lit={[189]} litP={flipLit} wingDim={flipLit} /> : null}
    </Svg>
    <Svg style={{opacity: dim}}>
      {S.on('a') ? <Dot x={pa[0]} y={pa[1]} t="a" o={S.ease('a', 10)} glow={differ * (1 - flip)} /> : null}
      {S.on('b') ? <Dot x={pb[0]} y={pb[1]} t="b" o={S.ease('b', 10)} side={-1} glow={flipLit} /> : null}
    </Svg>
    {S.on('differ') && !S.on('swap') ? <Lab x={110} y={770} s={26} c={C.gold} o={S.ease('differ', 10, 8) * (1 - S.ease('swap', 8))}>70 against 68: a is on the higher side</Lab> : null}
    {S.on('never') && !S.on('swap') ? <Lab x={110} y={814} s={26} c={C.dim} o={S.ease('never', 10) * (1 - S.ease('swap', 8))}>weights never compared</Lab> : null}
    {S.on('flip') ? <Lab x={110} y={770} s={26} c={C.gold} o={S.ease('flip', 10, 8)}>weight first: now b is on the higher side</Lab> : null}
    <Question at="q" x={110} y={780} w={820}>Is <span style={{fontFamily: mono, color: C.gold}}>a</span> less than <span style={{fontFamily: mono, color: C.gold}}>b</span>?</Question>
    <Ring x={1010} y={826} r={62} />
  </>);
};

// ------------------------------------------------------------------ S0404 Declared first, smaller (the gradient band)
const EX = 260, EY = 240, ES = 28;
const BAND_DIM = '#3b3452', BAND_BRIGHT = '#e4dbff';
export const S0404: React.FC = () => {
  const S = useS();
  const ge = rustGeom(EX, EY, ES);
  const sw = S.on('other') ? S.lin('other', 28) : 0;
  const swapped = sw >= 1;
  const bandTop = ge.lineTop(2) - 6, bandH = 2 * ge.lh + 12, bandX = EX - 64, bandW = 34;
  const grow = S.on('small') ? S.ease('small', 26) : 0;
  // shade by place in the definition: line 2 sits at 1/4 of the band, line 3 at 3/4
  const shade = (t: number) => mix(BAND_DIM, BAND_BRIGHT, t);
  const posOf = (name: string) => { const juvFirst = !S.on('other') || sw < 0.5; return (name === 'Juvenile') === juvFirst ? 0.25 : 0.75; };
  const tokP = S.on('sort') ? S.f - S.at('sort') : -1;
  const vec = ['Adult', 'Juvenile', 'Adult'];
  // sorted places: first run on {sort}, again on {other}
  const placeA = [1, 0, 2], placeB = [0, 2, 1];
  const t1 = tokP < 0 ? 0 : smooth(cl01((tokP - 20) / 30));
  const t2 = S.on('other', 30) ? smooth(S.lin('other', 30, 30)) : 0;
  const TX = 1210, TW = 190, TGAP = 22, TY = 590;
  const tx = (slot: number) => TX + slot * (TW + TGAP);
  const gm = rustGeom(EX, 560, 24);
  return (<>
    <H at="enum" color={TC.PartialOrd}>Declared first, smaller</H>
    <SwapCard code={AGE_ENUM} x={EX} y={EY} s={ES} i={2} j={3} p={sw} at="enum"
      hl={S.on('names') && !S.on('only') ? [{line: 2, at: 'names', color: C.dim, from: 4, to: swapped ? 9 : 12}, {line: 3, at: 'names', color: C.dim, from: 4, to: swapped ? 12 : 9}] : []} />
    {/* the band: position in the definition, read as less to greater */}
    {grow > 0 ? <div style={{position: 'absolute', left: bandX, top: bandTop, width: bandW, height: bandH * grow, overflow: 'hidden', borderRadius: 8}}>
      <Fx x={0} y={0} w={bandW} h={bandH} effects={[linearGradient({start: [0.5, 0], end: [0.5, 1], startColor: BAND_DIM, endColor: BAND_BRIGHT})]}>
        <div style={{position: 'absolute', inset: 0, background: '#ffffff'}} />
      </Fx>
    </div> : null}
    {grow > 0 ? <>
      <Lab x={bandX - 92} y={bandTop - 4} s={22} c={C.dim} o={grow}>less</Lab>
      <Lab x={bandX - 92} y={bandTop + bandH - 26} s={22} c={BAND_BRIGHT} o={grow}>greater</Lab>
    </> : null}
    {S.on('only') ? <div style={{position: 'absolute', left: bandX - 8, top: bandTop - 8, width: bandW + 16, height: bandH + 16, borderRadius: 12, border: `3px solid ${C.gold}`, opacity: S.ease('only', 10)}} /> : null}
    {S.on('only') ? <Lab x={EX + 200} y={EY + 5 * ge.lh + 2 * 22 + 12} s={26} c={C.gold} o={S.ease('only', 10, 6)}>only the place counts, not the name</Lab> : null}
    <Illus x={EX} y={EY + 5 * ge.lh + 2 * 22 + 14} t="for example" o={S.ease('enum', 10, 10)} />
    {/* Juvenile < Adult */}
    {S.on('less') ? <div style={{position: 'absolute', left: TX, top: 300, display: 'flex', gap: 22, alignItems: 'center', opacity: S.ease('less', 10)}}>
      {['Juvenile', 'Adult'].map((n, i) => <React.Fragment key={n}>
        {i === 1 ? <div style={{fontFamily: mono, fontSize: 44, fontWeight: 800, color: mix(C.text, '#5d6372', t2)}}>&lt;</div> : null}
        <Tok t={n} c={shade(posOf(n))} />
      </React.Fragment>)}
    </div> : null}
    {/* the list, then sorted */}
    {tokP >= 0 ? vec.map((n, k) => {
      const from = tx(k), mid = tx(placeA[k]), end = tx(placeB[k]);
      const x = t2 > 0 ? lerp(mid, end, t2) : lerp(from, mid, t1);
      const hop = Math.sin(Math.PI * (t2 > 0 ? t2 : t1)) * (k === 1 ? -70 : 50);
      return <div key={k} style={{position: 'absolute', left: x, top: TY + hop, opacity: S.ease('sort', 10, k * 4)}}><Tok t={n} c={shade(posOf(n))} /></div>;
    }) : null}
    {tokP >= 0 ? <Lab x={TX} y={TY - 44} s={24} c={C.dim} o={S.ease('sort', 10)}>sorted</Lab> : null}
    <RustCard x={EX} y={560} s={24} code={AGE_MAIN} at="decl" d={4} lineAt={['less', 'sort', 'sort', 'sort']} />
    {S.on('less') ? <TerminalCard x={TX} y={760} w={640} s={26} cmd="cargo run -q" cmdAt="less" lines={[
      {t: swapped ? AGE_OUT_SWAPPED.split('\n')[0] : AGE_OUT.split('\n')[0], at: 'less', d: 26, c: (swapped ? C.red : C.green)},
      {t: swapped ? AGE_OUT_SWAPPED.split('\n')[1] : AGE_OUT.split('\n')[1], at: 'sort', d: 50}]} /> : null}
    {S.on('other') && !swapped ? <div style={{position: 'absolute', left: TX, top: 760, width: 640, height: 190, background: rgba(C.bg, 0.5 * (1 - sw))}} /> : null}
  </>);
};
const Tok: React.FC<{t: string; c: string}> = ({t, c}) => (
  <div style={{width: 190, height: 66, borderRadius: 33, background: c, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 30, fontWeight: 700, color: '#15131d', boxShadow: '0 8px 20px rgba(0,0,0,0.35)'}}>{t}</div>
);

// ------------------------------------------------------------------ S0405 Always an answer (the ringer's rod)
const RODX = 1000, RODY = 330, RODW = 800, SLOT = [1260, 1460, 1660], ROD2 = 900;
const RINGS = ['L 102', 'K 40217', 'K 40211'];
export const S0405: React.FC = () => {
  const S = useS();
  const phaseA = 1 - (S.on('bt') ? S.ease('bt', 14) : 0);
  const cmpIn = S.on('cmp') ? S.ease('cmp', 10) : 0;
  const drop = S.on('needs') ? S.sp('needs', 0, {damping: 13}) : 0;
  // inserts: one ring every 20 frames from {put}; each drops into its sorted place and the others make room
  const put = S.on('put') ? S.f - S.at('put') : -1;
  const ins = (k: number) => put < 0 ? 0 : smooth(cl01((put - k * 20) / 16));
  // sorted index of ring r after insert k (rings arrive L 102, K 40217, K 40211)
  const slotAfter = (r: number, k: number) => [[0], [1, 0], [2, 1, 0]][k][r];
  const ringX = (r: number) => {
    let x = SLOT[slotAfter(r, r)];
    for (let k = r + 1; k < 3; k++) x = lerp(x, SLOT[slotAfter(r, k)], ins(k));
    return x;
  };
  const tw = S.on('twice') ? S.f - S.at('twice') : -1;
  const twX = tw < 0 ? 0 : tw < 16 ? SLOT[0] - 176 : SLOT[0] - 176 - 14 * smooth((tw - 16) / 8);
  const twY = tw < 0 ? 0 : tw < 16 ? lerp(RODY - 220, RODY, smooth(tw / 16)) : tw < 24 ? RODY : RODY + 0.9 * (tw - 24) * (tw - 24);
  const twO = tw < 0 ? 0 : 1 - cl01((tw - 34) / 12);
  const shake = tw >= 14 && tw < 30 ? 3 * Math.sin(tw * 2.4) * (1 - (tw - 14) / 16) : 0;
  const f64 = S.on('f64') ? S.f - S.at('f64') : -1;
  const wings = ['72.5', '68.0', '75.5'];
  const g = rustGeom(110, 230, 24);
  return (<>
    <H at="ord" color={TC.Ord}>Always an answer</H>
    {/* phase A: partial_cmp's four answers against cmp's three; what Ord stands on */}
    {phaseA > 0 ? <div style={{position: 'absolute', inset: 0, opacity: phaseA}}>
      <div style={{position: 'absolute', left: 110, top: 250, display: 'flex', gap: 18, alignItems: 'center', opacity: S.ease('ord', 12)}}>
        <div style={{fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.blue, width: 260}}>partial_cmp</div>
        {['Some(Less)', 'Some(Equal)', 'Some(Greater)'].map(t => <Chip2 key={t} x={0} y={0} t={t} s={26} o={0.75} style={{position: 'relative'}} />)}
        <div style={{position: 'relative'}}>
          <Chip2 x={0} y={0} t="None" c={C.slate} s={26} style={{position: 'relative'}} />
          {S.on('always') ? <div style={{position: 'absolute', left: -8, top: 22, width: 116 * S.ease('always', 10), height: 4, background: C.red, transform: 'rotate(-12deg)'}} /> : null}
        </div>
      </div>
      {S.on('cmp') ? <div style={{position: 'absolute', left: 110, top: 380, display: 'flex', gap: 18, alignItems: 'center', opacity: cmpIn, transform: `translateY(${(1 - cmpIn) * 20}px)`}}>
        <div style={{fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.blue, width: 260}}>cmp</div>
        {['Less', 'Equal', 'Greater'].map((t, i) => <Chip2 key={t} x={0} y={0} t={t} c={V} s={30} o={S.ease('cmp', 10, 6 + i * 5)} style={{position: 'relative'}} />)}
      </div> : null}
      {S.on('always') ? <Lab x={110 + 278} y={470} s={26} c={V} o={S.ease('always', 10, 8)}>a plain ordering: there's always an answer</Lab> : null}
      {S.on('just') ? <Lab x={110 + 278} y={516} s={26} c={C.dim} o={S.ease('just', 10)}>derived: field by field, the same as partial_cmp</Lab> : null}
      {S.on('needs') ? <Svg>
        <Tile x={1380} y={380} w={230} h={74} name="PartialOrd" ts={26} o={S.ease('needs', 8)} />
        <Tile x={1630} y={380} w={150} h={74} name="Eq" ts={26} o={S.ease('needs', 8, 4)} />
        <Tile x={1440} y={lerp(150, 290, drop)} w={280} h={74} name="Ord" ts={28} o={Math.min(1, drop * 2)} />
      </Svg> : null}
      {S.on('sort') ? <div style={{position: 'absolute', left: 1380, top: 500, display: 'flex', gap: 18, opacity: S.ease('sort', 10)}}>
        <Ln x={0} y={0} t="sort()" s={28} bg style={{position: 'relative'}} />
        {S.on('bt') || S.on('sort', 30) ? <Ln x={0} y={0} t="BTreeSet" s={28} bg style={{position: 'relative', opacity: S.ease('sort', 10, 30)}} /> : null}
      </div> : null}
      {S.on('sort') ? <Lab x={1380} y={580} s={24} c={C.dim} o={S.ease('sort', 10, 10)}>both need Ord</Lab> : null}
    </div> : null}
    {/* phase B: the set on its rod */}
    {S.on('bt') ? <>
      <RustCard x={110} y={230} s={24} code={BTREE_INSERTS} at="bt" d={6} lineAt={[undefined, ['put', 0], ['put', 20], ['put', 40], 'twice'].map((k: any) => Array.isArray(k) ? S.at(k[0], k[1]) : k) as any} />
      <Illus x={110} y={g.lineTop(5) + 40} t="for example" o={S.ease('bt', 10, 10)} />
      <Svg style={{opacity: S.ease('bt', 12, 6)}}>
        <Rod x={RODX} y={RODY} w={RODW} />
        <Tx x={RODX + RODW / 2} y={RODY + 110} s={22} c={C.dim} w={600}>the ringer's rod: kept in order</Tx>
        {[0, 1, 2].map(r => put >= r * 20 ? <g key={r} transform={`translate(${shake * (r === 2 ? 1 : 0)},${lerp(-200, 0, smooth(cl01((put - r * 20) / 12)))})`}>
          <RingBand x={ringX(r)} y={RODY} w={170} h={80} text={RINGS[r]} ts={24} glint={r === 2 && tw >= 14 && tw < 26 ? 1 - (tw - 14) / 12 : 0} />
        </g> : null)}
        {tw >= 0 && twO > 0 ? <g opacity={twO}><RingBand x={twX} y={twY} w={170} h={80} text="K 40211" ts={24} glint={tw >= 14 && tw < 26 ? 1 - (tw - 14) / 12 : 0} /></g> : null}
      </Svg>
      {S.on('three') ? <TerminalCard x={RODX} y={RODY + 150} s={24} cmd="cargo run -q" cmdAt="three" lines={BTREE_OUT.split('\n').map((t, i) => ({t, at: 'three', d: 26 + i * 6}))} /> : null}
    </> : null}
    {/* phase C: f64 */}
    {f64 >= 0 ? <>
      <RustCard x={110} y={580} s={24} code={SORT_F64} at="f64" d={0} />
      <Svg style={{opacity: S.ease('f64', 12)}}>
        <Rod x={RODX + 80} y={ROD2} w={RODW - 80} />
        {wings.map((w, i) => {
          const t = f64 - 8 - i * 5, wont = S.on('wont') ? S.f - S.at('wont') : -1;
          const y = t < 0 ? 760 : wont < 0 ? lerp(760, ROD2 - 58, smooth(cl01(t / 20))) + (t > 20 ? 4 * Math.sin(t / 6) : 0) : lerp(ROD2 - 58, ROD2 - 100, smooth(cl01(wont / 12)));
          const c = wont < 0 ? C.gold : mix(C.gold, C.red, cl01(wont / 10));
          return <g key={i} opacity={t < 0 ? 0 : 1}><rect x={SLOT[i] - 70} y={y - 34} width={140} height={60} rx={12} fill={rgba(c, 0.14)} stroke={c} strokeWidth={3} /><Tx x={SLOT[i]} y={y + 7} s={28} c={c} m>{w}</Tx></g>;
        })}
      </Svg>
      {S.on('wont') ? <><CompilerMessage text={SORT_F64_ERR} x={110} y={720} s={22} at="wont" /><Illus x={110} y={720 + 5 * 33 + 64} t="output trimmed" o={S.ease('wont', 10, 10)} /></> : null}
    </> : null}
  </>);
};
