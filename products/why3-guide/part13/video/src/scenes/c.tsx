// Chapters 3 and 4: functors from scopes; a driver of your own.
import React from 'react';
import {pattern} from '@remotion/effects/pattern';
import {C, FONT, MONO, In, H, Svg, Ring, rgba, useS, interpolate, CL} from '../kit';
import {Fx, Illus, GoalChip, W, B, Lb, M, Term, CC, Cmd, Mini, CHARMS, Tx, useBump, lerp, clamp01, mix, DRV, OCA, WML, PAPER, INK} from './_shared';
import {NUMS, NUMS5, WORDS, subst, type Tree} from '../model';
const CASE = CHARMS[2].c, BLANK = CHARMS[3].c;

// ================================================================ S0301 A pastry case baked blind
const BST1 = `module BST
  scope Make
    scope Ord
      type t
      val compare : t -> t -> int
    end
    type elt = Ord.t
    type t = E | N t elt t
    use int.Int`;
const BST2 = `    let rec insert (x: elt) (t: t)
    = match t with
      | E -> N E x E
      | N l y r ->
          if Ord.compare x y > 0 then N l y (insert x r)
          else N (insert x l) y r
      end
  end
end`;
/** A crimped pastry rim round a rectangle. */
const Rim: React.FC<{x: number; y: number; w: number; h: number; p: number; c: string}> = ({x, y, w, h, p, c}) => {
  const step = 38, pts: [number, number][] = [];
  const nx = Math.round(w / step), ny = Math.round(h / step);
  for (let i = 0; i < nx; i++) pts.push([x + i * w / nx, y]);
  for (let i = 0; i < ny; i++) pts.push([x + w, y + i * h / ny]);
  for (let i = 0; i < nx; i++) pts.push([x + w - i * w / nx, y + h]);
  for (let i = 0; i < ny; i++) pts.push([x, y + h - i * h / ny]);
  const n = Math.ceil(pts.length * p);
  return <g><rect x={x} y={y} width={w} height={h} rx={10} fill={c} opacity={0.13 * p} />{pts.slice(0, n).map(([a, b], i) => <g key={i}><circle cx={a} cy={b} r={25} fill={c} stroke="#8a5f22" strokeWidth={3} /><path d={`M${a - 9},${b - 9} L${a + 9},${b + 9}`} stroke="#8a5f22" strokeWidth={3} /></g>)}</g>;
};
export const S0301: React.FC = () => {
  const S = useS();
  const down = S.ease('bst', 20), bake = S.ease('make', 40), ord = S.ease('ord', 16), beans = S.lin('ord', 26, 8);
  const s = 25, L = s * 1.38, cw = s * 0.6, X1 = 140, Y = 300, X2 = 710;
  const bx = X1 + 28 + 3.4 * cw, by = Y + 60 + 2 * L - 2, bw = 30 * cw, bh = 4 * L + 4;
  return (
    <>
      <H color={CASE}>No functors, only scopes</H>
      <Mini i={2} />
      <Svg>{bake > 0 ? <Rim x={102} y={282} w={1600} h={446} p={bake} c={mix('#f2dfb0', CASE, bake)} /> : null}</Svg>
      <CC at="bst" x={X1} y={Y} s={s} w={546} code={BST1} tab="WhyML" name="" hl={S.on('make') ? [2] : []} hlColor={CASE} />
      <CC at="bst" d={5} x={X2} y={Y} s={s} w={956} code={BST2} tab="WhyML" name="(continued)" tag="specifications omitted" hl={S.on('make') ? [8] : []} hlColor={CASE} />
      {/* the well: declared, not defined */}
      {ord > 0 ? <B x={bx} y={by} w={bw} h={bh} o={ord} style={{border: `3px dashed ${C.gold}`, borderRadius: 10, background: rgba(C.gold, 0.1)}} /> : null}
      <Svg>{beans > 0 ? Array.from({length: 13}, (_, i) => { const q = clamp01(beans * 13 - i); return q > 0 ? <ellipse key={i} cx={bx + 250 + (i % 5) * 34 + (i % 2) * 8} cy={by + (i < 5 ? 14 : i < 8 ? 50 : 128) - (1 - q) * 120 + (i % 3) * 4} rx={13} ry={10} fill="#e9e2d4" stroke="#8d8674" strokeWidth={2.5} opacity={i >= 5 && i < 8 && false ? 0 : q} /> : null; }) : null}</Svg>
      <Lb at="ord" d={14} x={110} y={766} s={30} c={C.gold} wt={700}><M>scope Ord</M>: <M>type t</M> and <M>compare</M> are declared, not defined</Lb>
      <Lb at="param" x={1120} y={766} w={620} s={30} c={CASE} wt={800}>the filling comes later: the parameter</Lb>
      <div style={{position: 'absolute', inset: 0, color: C.text, transformOrigin: '110px 840px', transform: `translateY(${-460 * (1 - down)}px) scale(${lerp(1.04, 1, down)})`}}>
      <Term at={0} d={12} x={110} y={840} w={800} word="functor" s={28}>an OCaml module with modules as parameters</Term>
      <Term at="scopes" x={950} y={840} w={800} word="scope" s={28} c={WML}>a named group of declarations inside a module</Term>
      <Lb at="nosub" x={114} y={948} s={28} c={C.dim} wt={500}>a WhyML file is a list of modules; a module is a list of declarations, grouped by scopes</Lb>
      </div>
      <Illus x={1530} y={946} at="make" />
    </>
  );
};

// ================================================================ S0302 A camera body with interchangeable lenses
const F1 = `module Make (Ord: sig type t
  val compare : t -> t -> Z.t end) =
struct
  type elt = Ord.t
  type t =
  | E
  | N of t * Ord.t * t`;
const F2 = `  let rec insert (x: Ord.t) (t: t) : t =
    match t with
    | E -> N (E, x, E)
    | N (l, y, r) ->
        if Z.gt (Ord.compare x y) Z.zero
        then N (l, y, insert x r)
        else N (insert x l, y, r)
end`;
const TreeG: React.FC<{t: Tree<any>; x: number; y: number; dx: number; extra?: number; hot?: string; s?: number}> = ({t, x, y, dx, extra = 1, hot, s = 34}) => {
  if (!t) return null;
  const kid = (k: Tree<any>, sx: number) => k ? <g opacity={hot === `${k.v}` && sx < 0 ? extra : 1}><line x1={x} y1={y} x2={x + sx * dx} y2={y + 92} stroke="#7d89b3" strokeWidth={5} /><TreeG t={k} x={x + sx * dx} y={y + 92 - (hot === `${k.v}` && sx < 0 ? (1 - extra) * 60 : 0)} dx={dx * 0.55} s={s} /></g> : null;
  const w = Math.max(34, String(t.v).length * s * 0.33 + 14);
  return <g>{kid(t.l, -1)}{kid(t.r, 1)}<rect x={x - w} y={y - 32} width={2 * w} height={64} rx={32} fill="#1d2b58" stroke={C.blue} strokeWidth={4} /><Tx x={x} y={y + s * 0.35} s={s} mono>{t.v}</Tx></g>;
};
export const S0302: React.FC = () => {
  const S = useS();
  const t1 = S.at('lens'), l1 = S.ease('lens', 18), swap = S.lin(t1 + 62, 16), back = S.lin('dup', 12);
  const showInt = !S.on(t1 + 70) || S.on('dup', 4);
  const dup = S.ease('dup', 26, 22);
  const cx = 1180, cy = 720, pulse = S.on('zt') ? 0.5 + 0.5 * Math.cos((S.f - S.at('zt')) / 5) : 0;
  const lens = (p: number, t: string, c: string, key: string) => p <= 0 ? null : (
    <g key={key} transform={`translate(${cx + (1 - p) * 120},${cy + (1 - p) * 240}) rotate(${(1 - p) * 70})`} opacity={clamp01(p * 2)}>
      <circle r={138} fill="#151c36" stroke={c} strokeWidth={16} /><circle r={102} fill="#0b1126" stroke="#55618c" strokeWidth={5} /><circle r={66} fill="#1c3f7a" /><circle cx={-22} cy={-24} r={18} fill="#bcd6ff" opacity={0.7} />
      <Tx x={0} y={12} s={28} c="#fff">{t}</Tx>
    </g>
  );
  return (
    <>
      <H color={CASE}>What OCaml gets</H>
      <Cmd at="cmd" x={970} y={226} s={28} text="why3 extract -D ocaml64 bst.mlw --modular -o ." marks={[{s: '--modular', at: 'cmd', d: 20, c: CASE}]} />
      <CC at="fun" x={100} y={226} s={25} w={760} code={F1} lang="ocaml" tab="OCaml" name="bst__BST.ml" tag="copied from the source"
        marks={[{s: 'module Make', at: 'fun', d: 8, c: CASE}, {s: 'Ord: sig type t', at: 'sig', c: C.gold}, {s: 'val compare : t -> t -> Z.t end', at: 'sig', c: C.gold}, {s: 'Z.t', at: 'zt', c: W.unknown, kind: 'bg'}, {s: 'type t =', at: 'body', c: C.teal}]} />
      <CC at="fun" d={6} x={100} y={586} s={25} w={760} code={F2} lang="ocaml" marks={[{s: 'let rec insert', at: 'body', d: 8, c: C.teal}, {s: 'insert x l', at: 'dup', c: C.amber, kind: 'bg'}]} />
      {S.on('sig') ? (
        <>
          <Svg>
            <g opacity={S.lin('sig', 14)}>
              <rect x={cx - 100} y={cy - 250} width={200} height={70} rx={12} fill="#39446d" stroke="#9aa6cc" strokeWidth={5} /><rect x={cx - 48} y={cy - 236} width={96} height={42} rx={8} fill="#7fb2ff" opacity={0.6} />
              <rect x={cx - 270} y={cy - 190} width={540} height={360} rx={34} fill="#2a3560" stroke="#9aa6cc" strokeWidth={6} /><rect x={cx + 170} y={cy - 208} width={64} height={20} rx={8} fill={C.red} />
              <Tx x={cx - 200} y={cy - 132} s={40} mono c={CASE} wt={800}>Make</Tx>
              <circle cx={cx} cy={cy} r={140} fill="#0a0f1f" stroke="#c9d1e6" strokeWidth={12} strokeDasharray="60 22" />
              {l1 <= 0.5 ? <Tx x={cx} y={cy + 12} s={32} c={C.dim}>empty mount</Tx> : null}
            </g>
            {lens(S.on('dup') ? back : l1 * (1 - swap), 'integer order', C.teal, 'i')}
            {lens(S.on('dup') ? 1 - back : clamp01(swap * 1.2 - 0.2), 'string order', C.gold, 's')}
          </Svg>
          <Lb at="sig" d={8} x={cx - 270} y={cy + 190} w={540} center mono s={26} c={C.gold} wt={600}>Ord: sig type t<br />val compare … end</Lb>
        </>
      ) : null}
      {S.on('lens') ? (
        <Svg>
          <g opacity={S.lin('lens', 12, 14)}>
            <path d={`M${cx + 50},${cy - 216} L1480,352 V640 Z`} fill="#7fb2ff" opacity={0.12} />
            <rect x={1480} y={340} width={370} height={360} rx={20} fill="#0d1430" stroke="#7fb2ff" strokeWidth={4} />
            <Tx x={1665} y={385} s={26} c={C.dim}>through the viewfinder</Tx>
            {showInt ? <TreeG t={S.on('dup', 20) ? NUMS5 : NUMS} x={1650} y={450} dx={92} extra={dup} hot="5" /> : <TreeG t={WORDS} x={1655} y={450} dx={84} s={30} />}
          </g>
        </Svg>
      ) : null}
      <Lb at="lens" d={16} x={1480} y={716} w={370} center s={28} c={C.slate}>the same shape as OCaml's <M c={C.text}>Set</M> and <M c={C.text}>Map</M></Lb>
      <Lb at="zt" x={1480} y={806} w={370} center s={28} c={mix('#e0a84a', '#ffffff', pulse * 0.5)} wt={700}><M>compare</M> returned <M>int</M>, so here it returns <M>Z.t</M></Lb>
      <Lb at="dup" d={14} x={1480} y={896} w={370} center s={28} c={C.amber} wt={700}>an equal element goes left: duplicates are kept</Lb>
      <Illus x={930} y={1000 - 14} at="sig" />
    </>
  );
};

// ================================================================ S0303 A lace-maker's pricked pattern card
const SHAPE = `module M
  scope A
    scope X ... end
    scope Y ... end
    scope Z ... end
  end
  ...
end`;
const SMALL: [string, number, number][] = [['X', -120, 70], ['Y', 0, -70], ['Z', 120, 70]];
export const S0303: React.FC = () => {
  const S = useS();
  const CX = 800, CY = 640, R = 330, CW = 480, TILE = 34;
  const weave = S.ease('becomes', 34), lift = S.ease('becomes', 34, 34), pins = S.lin('pins', 30);
  const LX = lerp(CX, 1500, lift), LY = lerp(CY, 650, lift) - Math.sin(Math.PI * lift) * 90;
  const bobbin = S.on('becomes') && weave < 1;
  return (
    <>
      <H color={CASE}>The pattern to follow</H>
      <CC at={0} x={100} y={240} s={27} code={SHAPE} tab="WhyML" name="f.mlw" marks={[{s: 'scope A', at: 'mod', d: 20, c: CASE}]} />
      <Svg>
        <defs><radialGradient id="pil" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#4f74b8" /><stop offset="1" stopColor="#22335f" /></radialGradient></defs>
        <g opacity={S.lin(0, 14)}><circle cx={CX} cy={CY} r={R} fill="url(#pil)" stroke="#7f9bd0" strokeWidth={6} /></g>
      </Svg>
      {/* the card: one prick motif, repeated row on row */}
      <div style={{position: 'absolute', left: CX - CW / 2, top: CY - CW / 2 + 15, width: CW, height: CW - 30, background: '#d9b987', borderRadius: 10, opacity: S.lin(0, 14), color: INK}} />
      <Fx x={CX - CW / 2} y={CY - CW / 2 + 15} w={CW} h={CW - 30} effects={[pattern({scale: 1, cropRight: CW - TILE, cropBottom: CW - 30 - TILE, rowOffset: TILE / 2, rowOffsetEvery: 2})]}>
        <div style={{position: 'absolute', left: 0, top: 0, width: TILE, height: TILE}}><div style={{position: 'absolute', left: 13, top: 13, width: 8, height: 8, borderRadius: 4, background: '#6d4a1d'}} /></div>
      </Fx>
      <Svg>
        {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => <circle key={`${a}${b}`} cx={CX + a * (CW / 2 - 16)} cy={CY + b * (CW / 2 - 30)} r={9} fill={C.red} stroke="#fff" strokeWidth={2} opacity={S.lin(0, 14)} />)}
        <g opacity={S.lin('mod', 14)}>
          <circle cx={CX} cy={CY} r={205} fill="none" stroke="#5a2f10" strokeWidth={7} strokeDasharray="16 8" />
          <rect x={CX - 70} y={CY - 196} width={140} height={46} rx={8} fill="#d9b987" /><Tx x={CX} y={CY - 162} s={30} mono c="#5a2f10" wt={800}>scope A</Tx>
          {SMALL.map(([n, dx, dy]) => <g key={n}><circle cx={CX + dx} cy={CY + dy} r={52} fill="#ecd7ad" stroke="#5a2f10" strokeWidth={5} /><Tx x={CX + dx} y={CY + dy + 14} s={40} mono c="#5a2f10" wt={800}>{n}</Tx></g>)}
        </g>
        {/* pins, and no thread, in the small regions */}
        {pins > 0 ? SMALL.map(([n, dx, dy], i) => Array.from({length: 7}, (_, k) => { const q = clamp01(pins * 3 - i * 0.7 - k * 0.08), a = k * Math.PI * 2 / 7; return q > 0 ? <g key={n + k} transform={`translate(${CX + dx + 42 * Math.cos(a)},${CY + dy + 42 * Math.sin(a) - (1 - q) * 40})`}><circle r={7} fill={C.gold} stroke="#7a5a10" strokeWidth={2} /></g> : null; })) : null}
        {/* the lace: threads over A, holes at X, Y, Z */}
        {weave > 0 ? (
          <g transform={`translate(${LX},${LY}) scale(${lerp(1, 1.02, lift)})`}>
            <defs><mask id="holes"><circle r={205} fill="#fff" />{SMALL.map(([n, dx, dy]) => <circle key={n} cx={dx} cy={dy} r={54} fill="#000" />)}</mask></defs>
            <g mask="url(#holes)" opacity={0.95}>
              {Array.from({length: 21}, (_, i) => { const o = (i - 10) * 21, n = clamp01(weave * 21 - i); return <g key={i} stroke="#fdfbf4" strokeWidth={4} fill="none"><path d={`M${o - 205},-205 L${lerp(o - 205, o + 205, n)},${lerp(-205, 205, n)}`} /><path d={`M${o + 205},-205 L${lerp(o + 205, o - 205, n)},${lerp(-205, 205, n)}`} /></g>; })}
            </g>
            <circle r={205} fill="none" stroke="#fdfbf4" strokeWidth={10} opacity={weave} />
            {SMALL.map(([n, dx, dy]) => <g key={n} opacity={weave}><circle cx={dx} cy={dy} r={54} fill="none" stroke="#fdfbf4" strokeWidth={8} /><Tx x={dx} y={dy + 14} s={40} mono c={OCA} wt={800} o={lift}>{n}</Tx></g>)}
          </g>
        ) : null}
        {bobbin ? [0, 1].map(i => { const a = S.f / 5 + i * Math.PI; return <g key={i} transform={`translate(${CX + 190 * Math.cos(a)},${CY + 120 * Math.sin(a * 1.3) + 60}) rotate(${a * 40})`}><rect x={-9} y={-44} width={18} height={88} rx={9} fill="#a9713b" stroke="#3a220e" strokeWidth={3} /></g>; }) : null}
        {S.on('file') ? <path d="M1695,610 q60,-14 90,20" stroke="#fdfbf4" strokeWidth={4} fill="none" opacity={S.lin('file', 10)} /> : null}
      </Svg>
      <CC at="becomes" d={40} x={1138} y={226} s={25} code={'module A (X: ...) (Y: ...) (Z: ...) = struct\n  ...\nend'} lang="ocaml" tab="OCaml" name="" />
      <In at="file" x={1700} y={634} from="pop"><div style={{background: PAPER, color: INK, fontFamily: MONO, fontWeight: 800, fontSize: 28, padding: '10px 14px', borderRadius: 8, transform: 'rotate(4deg)', border: '2px solid #a98e58'}}>f__M.ml</div></In>
      <Lb at="pins" d={14} x={100} y={660} w={340} s={28} c={C.gold} wt={700}>pins only, no thread:<div style={{color: C.text, fontWeight: 600, marginTop: 8}}>abstract types</div><div style={{color: C.text, fontWeight: 600}}>function signatures</div><div style={{color: C.text, fontWeight: 600}}>exceptions</div></Lb>
      <Term at="pins" d={40} x={100} y={860} w={370} word="non-defined symbol" s={25}>one of these three: declared, with no definition</Term>
      <In at="only" x={1250} y={905} w={500} from="up"><div style={{background: '#c9a86b', color: INK, fontFamily: FONT, fontWeight: 800, fontSize: 34, textAlign: 'center', padding: '14px 0', borderRadius: 10, border: '3px solid #8a6a35'}}><M>--modular</M> only</div></In>
      <Illus x={935} y={968} />
    </>
  );
};

// ================================================================ S0304 Three easels
const L1 = `scope Make
  scope Ord
    type t
    val compare : t -> t -> int
  end
  type elt = Ord.t
  type t = E | N t elt t
  let rec insert ...
end`;
const L2 = `scope Make
  scope Ord
    type t
    val compare : t -> t -> int
    let max (x y: t) : t =
      if compare x y > 0
      then x else y
  end
  type elt = Ord.t
  type t = E | N t elt t
  let rec insert ...
end`;
const L3 = `scope Ord
  type t
  val compare : t -> t -> int
end
type elt = Ord.t
type t = E | N t elt t
let rec insert ...`;
export const S0304: React.FC = () => (
  <>
    <H color={CASE}>Your turn</H>
    <Svg>{[370, 960, 1550].map(x => <g key={x} stroke="#8f6a41" strokeWidth={16} strokeLinecap="round"><path d={`M${x - 130},700 L${x - 170},816 M${x + 130},700 L${x + 170},816 M${x},700 V800`} /><path d={`M${x - 250},748 H${x + 250}`} strokeWidth={20} stroke="#a97e4c" /></g>)}</Svg>
    {[L1, L2, L3].map((c, i) => (
      <React.Fragment key={i}>
        <B x={[370, 960, 1550][i] - 272} y={226} w={62} h={62} style={{borderRadius: 31, background: CASE, color: INK, fontWeight: 800, fontSize: 38, textAlign: 'center', lineHeight: '62px', zIndex: 2}}>{i + 1}</B>
        <B x={[370, 960, 1550][i] - 272} y={256} w={544} h={484} style={{background: W.code, border: '10px solid #a97e4c', borderRadius: 12}} />
        <div style={{position: 'absolute', left: [370, 960, 1550][i] - 258, top: 296, color: C.text}}>
          <CC x={0} y={0} w={516} s={24} code={c} style={{}} />
        </div>
      </React.Fragment>
    ))}
    <Lb at="q" x={360} y={870} w={1200} center s={42} wt={800}>With <M c={CASE}>--modular</M>, which of them extract as a functor?</Lb>
    <Ring x={1730} y={890} r={50} />
    <Illus x={100} y={966} />
  </>
);

// ================================================================ S0305 A cabin-bag sizer
const Bag: React.FC<{n: number; burst?: number}> = ({n, burst = 0}) => {
  const shell = n !== 3;
  const item = (x: number, y: number, w: number, h: number, t: string, c: string, dash: boolean, k: number) => {
    const a = burst * [(-1), 1.3, -0.4][k % 3] * 60, b = burst * [(-40), 70, 90][k % 3];
    return <g transform={`translate(${a},${b}) rotate(${burst * [-14, 18, 9][k % 3]} ${x + w / 2} ${y + h / 2})`}><rect x={x} y={y} width={w} height={h} rx={8} fill={rgba(c, 0.25)} stroke={c} strokeWidth={4} strokeDasharray={dash ? '10 7' : undefined} /><Tx x={x + w / 2} y={y + h / 2 + 9} s={25} mono wt={600}>{t}</Tx></g>;
  };
  return (
    <g>
      {shell ? <g><path d="M-60,-118 q0,-34 60,-34 q60,0 60,34" fill="none" stroke="#c9d1e6" strokeWidth={10} /><rect x={-205} y={-118} width={410} height={236} rx={22} fill="#3b2f1c" stroke={CASE} strokeWidth={7} /><Tx x={-185} y={-84} s={26} mono a="start" c={CASE}>scope Make</Tx></g> : null}
      {item(-185, -66, 370, 52, n === 3 ? 'Ord: type t, val …' : 'Ord: type t, val …', C.gold, true, 0)}
      {n === 2 ? <g><rect x={-60} y={-18} width={330} height={46} rx={8} fill="#5a1f24" stroke={W.invalid} strokeWidth={4} /><Tx x={105} y={13} s={25} mono wt={700}>let max = …</Tx></g> : null}
      {item(-185, n === 2 ? 42 : 2, 175, 52, 'type t', C.blue, false, 1)}
      {item(10, n === 2 ? 42 : 2, 175, 52, 'insert', C.teal, false, 2)}
    </g>
  );
};
export const S0305: React.FC = () => {
  const S = useS();
  const SX = 1430, SY = 600, HX = 320, HY = [372, 622, 872];
  const bag = (n: number, cue: string) => {
    const t = S.f - S.at(cue), i = n - 1;
    // the bag goes into the sizer, is tried, then fades back to its own place in the row
    const t0 = n === 1 ? 0 : n === 2 ? 18 : 12;
    const go = interpolate(t, [t0, t0 + (n === 1 ? 16 : 26)], [0, 1], CL), e = go * go * (3 - 2 * go);
    const bk = n === 1 ? interpolate(t, [24, 36], [0, 1], CL) : S.lin(n === 2 ? 'third' : 'refused', 12);
    const shake = n === 2 && t > t0 + 26 && t < t0 + 56 ? Math.sin(t * 1.3) * 8 : 0;
    const home = bk >= 0.5, o = Math.abs(bk * 2 - 1);
    const x = home ? HX : lerp(HX, SX - (n === 2 ? 26 : 0), e) + shake, y = home ? HY[i] : lerp(HY[i], SY, e);
    const sc = home ? 0.92 : lerp(0.92, 1.32, e);
    const burst = n === 3 ? (home ? 0.25 : interpolate(t, [t0 + 20, t0 + 42], [0, 1], CL)) : 0;
    return <g key={n} transform={`translate(${x},${y}) scale(${sc})`} opacity={o}><Bag n={n} burst={burst} /></g>;
  };
  const inside = S.on('third') ? 3 : S.on('second') ? 2 : 1;
  const order = [1, 2, 3].sort((a, b) => (a === inside ? 1 : 0) - (b === inside ? 1 : 0));
  return (
    <>
      <H color={CASE}>Answer: only the first</H>
      <In at="first" d={30} x={630} y={330} from="pop"><GoalChip name="extracts" status="proved" size={32} /></In>
      <In at="second" d={50} x={630} y={580} w={420} from="pop"><GoalChip name="refused" status="invalid" size={32} /><div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.slate, marginTop: 12}}>defined and non-defined mixed</div></In>
      <In at="third" d={50} x={630} y={830} w={420} from="pop"><GoalChip name="refused" status="invalid" size={32} /><div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.slate, marginTop: 12}}>no surrounding scope</div></In>
      <Svg>
        {/* the sizer frame behind */}
        <rect x={SX - 320} y={SY - 270} width={640} height={540} rx={20} fill="#10182f" stroke="#9aa6cc" strokeWidth={18} />
        <rect x={SX - 320} y={SY + 270} width={640} height={60} rx={10} fill="#55618c" />
        <Tx x={SX} y={SY + 311} s={30} c="#fff">the sizer: scope A, with room for parameters</Tx>
        <rect x={SX - 268} y={SY - 104} width={536} height={100} rx={12} fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray="14 10" opacity={0.7} />
        <Tx x={SX} y={SY - 216} s={28} mono c={CASE}>A</Tx>
        {order.map(n => bag(n, ['first', 'second', 'third'][n - 1]))}
      </Svg>
      {[1, 2, 3].map(n => <B key={n} x={60} y={HY[n - 1] - 128} w={50} h={50} style={{borderRadius: 25, background: CASE, color: INK, fontWeight: 800, fontSize: 32, textAlign: 'center', lineHeight: '50px'}}>{n}</B>)}
      <In at="refused" x={1060} y={236} from="fade"><div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: W.invalid, whiteSpace: 'nowrap'}}>error: non-defined symbols cannot be extracted <span style={{color: C.dim, fontStyle: 'italic', fontWeight: 500}}>(paraphrase)</span></div></In>
      <Illus x={1660} y={966} />
    </>
  );
};

// ================================================================ S0401 A fill-in-the-blanks card
const FMLW = `module M
  type elt
  val f (x y: elt) : elt
  let double (x: elt) : elt = f x x
  ...`;
const MYD = `module file.M
  syntax type elt "int"
  syntax val  f   "%1 + %2"
end`;
export const S0401: React.FC = () => {
  const S = useS();
  const s = 28, cw = s * 0.6, L = s * 1.38;
  const Y1 = 236, Y2 = 620;
  const grow = S.ease('print', 34, 4), a1 = S.ease('args', 30, 4), a2 = S.ease('args', 30, 22);
  const CX = 1000, CY = 400, CWd = 800, CHt = 330;
  const sx = 100 + 28 + 18 * cw, sy = Y2 + 60 + 2 * L;
  const ax = (k: number) => 100 + 28 + (32 + k * 2) * cw, ay = Y1 + 60 + 3 * L;
  const bl = [CX + 190, CX + 570], by = CY + 150;
  const arg = (p: number, k: number) => p > 0 ? <B key={k} x={lerp(ax(k), bl[k] + 24, p)} y={lerp(ay, by - 80, p) - Math.sin(Math.PI * p) * 70} style={{fontFamily: MONO, fontWeight: 800, fontSize: lerp(s, 84, p), lineHeight: 1, color: mix('#3fd6c6', '#8a3d08', p)}}>x</B> : null;
  return (
    <>
      <H color={BLANK}>Map a symbol to OCaml you already have</H>
      <Mini i={3} />
      <CC at="mod" x={100} y={Y1} s={s} w={760} code={FMLW} tab="WhyML" name="file.mlw" marks={[{s: 'type elt', at: 'elt', c: C.gold}, {s: 'val f (x y: elt) : elt', at: 'f', c: C.gold}, {s: 'let double (x: elt) : elt = f x x', at: 'dbl', c: WML}, {s: 'x x', at: 'args', c: C.teal, kind: 'bg'}]} />
      <Lb at="f" d={10} x={530} y={Y1 + 60 + L - 2} s={26} c={C.gold}>declared, not defined</Lb>
      <CC at="file" x={100} y={Y2} s={s} w={760} code={MYD} tab="driver" name="mydriver.drv" lang="whyml" marks={[{s: '"int"', at: 'int', kind: 'bg'}, {s: '"%1 + %2"', at: 'print', kind: 'bg'}]} />
      <Lb at="int" d={8} x={540} y={Y2 + 60 + L - 2} s={26} c={DRV}>elt prints as int</Lb>
      {grow > 0 ? (
        <div style={{position: 'absolute', left: lerp(sx, CX, grow), top: lerp(sy, CY, grow), width: CWd, height: CHt, transform: `scale(${lerp(0.2, 1, grow)})`, transformOrigin: '0 0', opacity: clamp01(grow * 2), background: PAPER, borderRadius: 16, border: '4px solid #b99a5c', color: INK, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
          <B x={30} y={18} style={{fontSize: 28, fontWeight: 700, fontStyle: 'italic', color: '#7b6a42', whiteSpace: 'nowrap'}}>to print <M>f</M>, fill in:</B>
          <B x={190 - 90} y={146} w={250} h={6} style={{background: INK}} /><B x={570 - 90} y={146} w={250} h={6} style={{background: INK}} />
          <B x={384} y={76} style={{fontFamily: MONO, fontWeight: 800, fontSize: 76, color: INK, lineHeight: 1}}>+</B>
          <B x={85} y={176} w={280} style={{textAlign: 'center', fontSize: 28, color: INK, fontWeight: 700}}><M c="#8a3d08">%1</M>: first argument</B><B x={460} y={176} w={290} style={{textAlign: 'center', fontSize: 28, color: INK, fontWeight: 700}}><M c="#8a3d08">%2</M>: second argument</B>
        </div>
      ) : null}
      {arg(a1, 0)}{arg(a2, 1)}
      <Lb at="args" d={56} x={CX} y={CY + 248} w={CWd} center s={36} c="#8a3d08" wt={800}><M>f x x</M> prints as <M>{subst('%1 + %2', ['x', 'x'])}</M></Lb>
      <Lb at={0} d={10} out="print" x={CX} y={430} w={CWd} s={40} c={C.slate}>a driver rule can name any symbol: the standard library's, or your own</Lb>
      <Illus x={1660} y={966} at="print" />
    </>
  );
};

// ================================================================ S0402 An optometrist's trial frame
export const S0402: React.FC = () => {
  const S = useS();
  const l1 = S.ease('l1', 22), l2 = S.ease('l2', 22);
  const CX = 1150, CY = 622, RX = 560, RY = 150, s = 44;
  const strike = S.ease('ghost', 16, 30);
  const G = 'why3 extract -D ocaml64 -D mydriver.drv file.mlw';
  const lens = (p: number, c: string, t: string, tx: number) => p <= 0 ? null : (
    <g transform={`translate(0,${-(1 - p) * 420})`} opacity={clamp01(p * 2.5)}>
      <ellipse cx={CX} cy={CY} rx={RX - 16} ry={RY - 14} fill={c} opacity={0.12} /><ellipse cx={CX} cy={CY} rx={RX - 16} ry={RY - 14} fill="none" stroke={c} strokeWidth={6} />
      <rect x={tx - 130} y={CY - RY - 52} width={260} height={50} rx={10} fill={c} /><Tx x={tx} y={CY - RY - 18} s={28} mono c={C.bg} wt={800}>{t}</Tx>
    </g>
  );
  const kw = (t: string) => <span style={{color: W.kw, fontWeight: 700}}>{t}</span>;
  const thru = l2 > 0.85;
  return (
    <>
      <H color={BLANK}>Stack the drivers</H>
      <Cmd at="cmd" x={100} y={226} s={30} text="$ why3 extract -D ocaml64 -D mydriver.drv -L . file.M" marks={[{s: '-D ocaml64', at: 'cmd', d: 34, c: '#8fb9e8'}, {s: '-D mydriver.drv', at: 'cmd', d: 42}, {s: '-L . file.M', at: 'name', c: WML, kind: 'bg'}]} />
      {S.on('ghost') ? (
        <div style={{position: 'absolute', left: 100, top: 318, opacity: 0.75, color: C.text}}>
          <CC x={0} y={0} at="ghost" s={30} lang="shell" code={G} />
          <B x={24} y={38} w={(G.length * 18 + 8) * strike} h={5} style={{background: W.invalid, borderRadius: 3}} />
        </div>
      ) : null}
      <Lb at="ghost" d={34} x={1044} y={338} s={28} c={W.invalid} wt={700}>no file names with a custom driver</Lb>
      <Svg>
        <g opacity={S.lin(0, 14)}>
          <path d={`M${CX - RX - 6},${CY - 30} Q${CX - RX - 60},${CY - 80} ${CX - RX - 112},${CY - 30}`} fill="none" stroke="#9aa6cc" strokeWidth={16} />
          <path d={`M${CX + RX},${CY - 50} l90,-40`} stroke="#9aa6cc" strokeWidth={16} strokeLinecap="round" />
          <ellipse cx={290} cy={CY} rx={190} ry={RY} fill="#05070f" stroke="#9aa6cc" strokeWidth={18} /><Tx x={290} y={CY + 10} s={28} c={C.dim}>covered eye</Tx>
          <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="#101834" stroke="#9aa6cc" strokeWidth={18} />
        </g>
        {lens(l1, '#8fb9e8', 'ocaml64', CX - 170)}{lens(l2, DRV, 'mydriver.drv', CX + 170)}
      </Svg>
      <B x={CX - RX} y={CY - 32} w={2 * RX} o={S.lin(0, 14)} style={{textAlign: 'center', fontFamily: MONO, fontSize: s, fontWeight: 600, whiteSpace: 'pre', lineHeight: 1.3}}>
        {thru ? <>{kw('let')} double (x: <span style={{color: DRV, fontWeight: 800}}>int</span>) : <span style={{color: DRV, fontWeight: 800}}>int</span> = <span style={{color: DRV, fontWeight: 800}}>x + x</span></> : <>{kw('let')} double (x: elt) : elt = f x x</>}
      </B>
      <Lb at="l1" d={16} out="l2" x={CX - RX} y={800} w={2 * RX} center s={30} c={C.slate}>no rule for <M>elt</M> or <M>f</M>: the line looks the same</Lb>
      <Lb at="l2" d={18} out="res" x={CX - RX} y={800} w={2 * RX} center s={30} c={DRV}>through both, every symbol has a rule</Lb>
      <CC at="res" x={CX - 400} y={800} w={800} s={32} tab="OCaml" name="output" tag="copied from the source" code={'let double (x: int) : int = x + x\n...'} lang="ocaml" />
      <Lb at="name" x={100} y={836} w={600} s={30} c={WML} wt={700}>name the module; <M>-L</M> says where its file is</Lb>
      <Illus x={100} y={966} />
    </>
  );
};
