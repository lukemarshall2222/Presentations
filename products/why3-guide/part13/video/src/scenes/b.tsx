// Chapter 2: choosing what to extract.
import React from 'react';
import {lightTrail} from '@remotion/effects/light-trail';
import {uvTranslate} from '@remotion/effects/translate';
import {C, FONT, MONO, In, T, H, Svg, Ring, rgba, useS, interpolate, CL} from '../kit';
import {Fx, Illus, W, B, Lb, M, Term, CC, Cmd, Mini, CHARMS, Tx, useBump, lerp, clamp01, mix, DRV, OCA, WML, PAPER, INK, type K} from './_shared';
import {DECLS, CLOSURE} from '../model';
const HC = CHARMS[1].c;

// ================================================================ S0201 Serving from a stock pot
const SOUP = ['#e08a4a', '#d8b24a', '#b9664a'];
export const S0201: React.FC = () => {
  const S = useS();
  const tip = interpolate(S.f - S.at('file'), [0, 18, 46, 62], [0, 1, 1, 0], CL);
  const up1 = S.ease('mod', 22, -14 + 0), lad = S.ease('mod', 34), sp = S.ease('sym', 34);
  const tur = S.lin('file', 10);
  const PXL = 120, PW = 400, PT = 470, PH = 300;
  const pot = (
    <g transform={`rotate(${tip * 38} ${PXL + PW} ${PT + PH})`}>
      <rect x={PXL} y={PT} width={PW} height={PH} rx={24} fill="#39446d" stroke="#9aa6cc" strokeWidth={6} />
      {[0, 1, 2].map(i => <g key={i}><rect x={PXL + 18 + i * 124} y={PT + 50} width={116} height={PH - 70} rx={12} fill={SOUP[i]} opacity={i === 0 && lad > 0.3 ? 0.35 : 1} />
        <Tx x={PXL + 76 + i * 124} y={PT + 160} s={i ? 26 : 56} mono={!i} c={INK} wt={800}>{i ? 'module' : 'M'}</Tx></g>)}
      <rect x={PXL - 34} y={PT + 60} width={34} height={60} rx={12} fill="none" stroke="#9aa6cc" strokeWidth={10} /><rect x={PXL + PW} y={PT + 60} width={34} height={60} rx={12} fill="none" stroke="#9aa6cc" strokeWidth={10} />
      <Tx x={PXL + PW / 2} y={PT + 36} s={32} mono>f.mlw</Tx>
    </g>
  );
  const knob = S.lin('knob', 10), bump = useBump();
  const tx = 700, tY = lerp(800, 330, up1);
  // the ladle lifts from module M to its row; the teaspoon from the ladle to its own
  const lx = lerp(PXL + 76, 690, lad), ly = lerp(PT + 120, 590, lad) - Math.sin(Math.PI * lad) * 260;
  const sx = lerp(690, 700, sp), sy = lerp(590, 850, sp) - Math.sin(Math.PI * sp) * 60;
  const row = (at: K, y: number, head: React.ReactNode, cmd: string, marks: any[], note?: React.ReactNode) => (
    <>
      <Lb at={at} x={890} y={y} s={32} wt={800} c={HC}>{head}</Lb>
      <Cmd at={at} d={6} x={890} y={y + 50} s={32} text={cmd} marks={marks} />
      {note ? <Lb at={at} d={24} x={894} y={y + 142} s={28} c={C.slate}>{note}</Lb> : null}
    </>
  );
  return (
    <>
      <H color={HC}>A file, a module or a symbol</H>
      <Mini i={1} />
      <Svg>
        <g opacity={S.lin(0, 14)}>
          <rect x={80} y={800} width={480} height={140} rx={14} fill="#1d2440" stroke="#55618c" strokeWidth={5} /><rect x={100} y={782} width={440} height={18} rx={8} fill="#55618c" />
          <circle cx={160} cy={870} r={30 + bump('knob') * 8} fill={mix('#39446d', DRV, knob)} stroke="#9aa6cc" strokeWidth={5} /><path d={`M160,870 L${160 + 22 * Math.cos(-1.2 + knob * 1.2)},${870 + 22 * Math.sin(-1.2 + knob * 1.2)}`} stroke={mix('#c7d0ea', '#3a2c10', knob)} strokeWidth={6} strokeLinecap="round" />
          {pot}
        </g>
        {tip > 0.5 ? <path d={`M${PXL + PW + 130},${PT + 170} Q700,${PT + 190} 704,770`} fill="none" stroke={SOUP[0]} strokeWidth={34 * (tip - 0.5) * 2} strokeLinecap="round" /> : null}
        {/* tureen: the whole pot */}
        {tur > 0 ? <g transform={`translate(${tx},${tY})`} opacity={tur}><path d="M-100,0 H100 C100,86 44,96 44,96 H-44 C-44,96 -100,86 -100,0 Z" fill="#e8ecfa" stroke="#8792b8" strokeWidth={5} /><ellipse rx={100} ry={22} fill="#cfd6ec" stroke="#8792b8" strokeWidth={5} /><ellipse rx={84} ry={15} fill={SOUP[0]} opacity={S.lin('file', 20, 20)} />
          <rect x={-50} y={94} width={100} height={12} rx={5} fill="#8792b8" /><Tx x={0} y={62} s={26} mono c="#1c2442">f.mlw</Tx></g> : null}
        {lad > 0 ? <g transform={`translate(${lx},${ly})`}><path d="M70,0 C120,-30 120,-70 112,-104" fill="none" stroke="#9aa6cc" strokeWidth={14} strokeLinecap="round" /><path d="M-76,-6 H76 C76,70 -76,70 -76,-6 Z" fill="#c9d1e6" stroke="#8792b8" strokeWidth={5} /><ellipse cy={-6} rx={74} ry={18} fill={SOUP[0]} stroke="#8792b8" strokeWidth={4} /><Tx x={0} y={36} s={34} mono c={INK} wt={800}>M</Tx></g> : null}
        {sp > 0 ? <g transform={`translate(${sx},${sy})`}><path d="M34,0 L150,-46" stroke="#9aa6cc" strokeWidth={10} strokeLinecap="round" /><ellipse rx={44} ry={28} fill="#c9d1e6" stroke="#8792b8" strokeWidth={4} /><circle r={22} fill={C.gold} stroke="#7a5a10" strokeWidth={3} /><Tx x={0} y={9} s={28} mono c={INK} wt={800}>s</Tx></g> : null}
      </Svg>
      <Lb at="knob" x={206} y={846} s={34} mono wt={700} c={DRV}>-L &lt;dir&gt;</Lb>
      {row('file', 262, 'a file: every module in it', 'why3 extract -D <driver> f.mlw', [{s: 'f.mlw', at: 'file', d: 24, c: HC}])}
      {row('mod', 486, 'a module: only M', 'why3 extract -D <driver> -L <dir> f.M', [{s: 'f.M', at: 'mod', d: 24, c: HC}, {s: '-L <dir>', at: 'knob'}])}
      {row('sym', 710, 'a symbol: only s', 'why3 extract -D <driver> -L <dir> f.M.s', [{s: 'f.M.s', at: 'sym', d: 24, c: HC}, {s: '-L <dir>', at: 'knob'}], <><M c={HC}>s</M>: a function, a type or an exception</>)}
      <Term at={0} d={10} x={890} y={930} word="entry point" s={26}>the file, module or symbol you ask to extract</Term>
      <Illus x={100} y={966} />
    </>
  );
};

// ================================================================ S0202 Letter tiles lifted and re-laid
type Tok = {t: string; t2?: string; a: [number, number]; b: [number, number]; at: K; c?: string; c2?: string};
const ENQ: Tok[] = [
  {t: 'let enqueue', a: [0, 0], b: [0, 0], at: 'param', c: W.kw},
  {t: "(x: 'a)", a: [0, 12], b: [0, 12], at: 'param'},
  {t: '(q:', a: [0, 20], b: [0, 20], at: 'param'},
  {t: 'queue', a: [0, 24], b: [0, 27], at: 'param', c2: C.teal, c: C.text},
  {t: "'a", a: [0, 30], b: [0, 24], at: 'param', c2: C.teal, c: C.text},
  {t: ')', a: [0, 32], b: [0, 32], at: 'param'},
  {t: ':', a: [0, 34], b: [0, 34], at: 'param'},
  {t: 'queue', a: [0, 36], b: [0, 39], at: 'param', c2: C.teal, c: C.text},
  {t: "'a", a: [0, 42], b: [0, 36], at: 'param', c2: C.teal, c: C.text},
  {t: '=', a: [2, 0], b: [0, 45], at: 'param'},
  {t: 'create', a: [2, 2], b: [1, 2], at: 'post'},
  {t: 'q.front', t2: '(q.front)', a: [2, 9], b: [1, 9], at: 'post'},
  {t: 'q.lenf', t2: '(q.lenf)', a: [2, 17], b: [1, 19], at: 'post'},
  {t: '(Cons x q.rear)', t2: '(x :: (q.rear))', a: [2, 24], b: [1, 28], at: 'cons', c2: OCA},
  {t: '(q.lenr + 1)', t2: '(Z.add (q.lenr) (Z.of_string "1"))', a: [2, 40], b: [2, 4], at: 'add', c2: OCA},
];
export const S0202: React.FC = () => {
  const S = useS();
  const G = 29, F = 38, RX = 120, RY = 560, RH = 92;
  const out = S.ease('post', 30), close = S.ease('post', 24, 22);
  // row 1 holds the ensures clause until it slides off; the OCaml rows then close up
  const tile = (k: Tok, i: number) => {
    // a lift on the tile's own cue changes its text; a second, quiet move closes the rows up
    const own = k.at === 'cons' || k.at === 'add' ? k.at : k.t2 ? 'cons' : k.at === 'param' ? 'param' : 'cons';
    const p = S.ease(own, 26);
    const par = k.t2 && k.at === 'post';
    const moved = k.t !== 'let enqueue' && own === 'param' && (k.a[1] !== k.b[1] || k.a[0] !== k.b[0]);
    const lifted = (k.t2 && !par) || moved ? Math.sin(Math.PI * p) : 0;
    const rb = k.b[0] === 0 ? 0 : k.b[0] + 1 - close;   // rows 1, 2 sit one lower until the clause has gone
    const r = k.at === 'param' || k.at === 'post' || k.t2 ? lerp(k.a[0], rb, p) : k.a[0];
    const c = lerp(k.a[1] + (k.at === 'add' ? 4 * S.ease('cons', 26) : 0), k.b[1], p); // the last tile makes room as its neighbours grow
    const txt = k.t2 && p > 0.5 ? k.t2 : k.t;
    const done = p > 0.5 && (k.c2 ?? null);
    return (
      <B key={i} x={RX + c * G} y={RY + r * RH - lifted * 60} w={txt.length * G - 6} h={66} style={{background: done ? mix('#f1e0b4', k.c2!, 0.28) : 'linear-gradient(180deg,#f6ead0,#e2cd9c)', borderRadius: 10, boxShadow: `0 ${6 + lifted * 18}px ${10 + lifted * 20}px rgba(0,0,0,0.5)`, border: '2px solid #a98e58',
        color: INK, fontFamily: MONO, fontWeight: 700, fontSize: F, textAlign: 'center', lineHeight: '62px', whiteSpace: 'pre', letterSpacing: G - F * 0.6 - 1, zIndex: lifted ? 3 : 1}}>{txt}</B>
    );
  };
  const ENS = 'ensures { sequence result = sequence q ++ Cons x Nil }';
  return (
    <>
      <H color={HC}>Just enqueue</H>
      <In at="kit" x={100} y={226} w={1720} from="up">
        <div style={{display: 'flex', gap: 34, alignItems: 'center', padding: '14px 26px', borderRadius: 16, border: `2px solid ${rgba(C.gold, 0.5)}`, background: rgba(C.panel, 0.95), fontFamily: FONT, fontSize: 28, color: C.text, whiteSpace: 'nowrap'}}>
          <span style={{color: C.gold, fontWeight: 800, letterSpacing: 2}}>THE QUEUE</span><span style={{fontFamily: MONO, fontSize: 27}}>front ++ reverse rear</span><span style={{color: C.dim}}>lengths stored: <M c={C.text}>lenf, lenr</M></span><span style={{color: C.dim}}>rule: <M c={C.text}>length front ≥ length rear</M></span>
        </div>
      </In>
      <Lb at="enq" x={104} y={320} s={28} c={C.slate}><M c={C.text}>enqueue</M> calls <M c={C.text}>create</M>, a smart constructor: it rebuilds the queue when the rule would break</Lb>
      <Cmd at="cmd" x={100} y={376} s={30} text="why3 extract -D ocaml64 -L . aqueue.AmortizedQueue.enqueue -o aqueue.ml" marks={[{s: '.enqueue', at: 'cmd', d: 30, c: HC}]} />
      {/* the rack */}
      <B x={90} y={RY - 70} w={1740} h={430} o={S.lin('enq', 12)} style={{borderRadius: 18, background: 'linear-gradient(180deg,#6b4a2b,#4a3119)', border: '3px solid #8f6a41'}} />
      <div style={{opacity: S.lin('enq', 12), color: C.text}}>
        {[0, 1, 2].map(r => <B key={r} x={106} y={RY + r * RH + 64} w={1708} h={10} style={{background: '#8f6a41', borderRadius: 5}} />)}
        <B x={RX} y={RY - 58} style={{fontSize: 28, fontWeight: 800, color: mix(WML, OCA, S.lin('post', 14, 30)), whiteSpace: 'nowrap'}}>{S.on('post', 36) ? 'OCaml, as extracted' : 'WhyML, as written'}</B>
        {ENQ.map(tile)}
        {out < 1 ? <B x={RX + 2 * G + out * 1500} y={RY + RH + out * 260} w={ENS.length * G} h={66} o={1 - clamp01((out - 0.6) * 3)} style={{transform: `scale(${1 - out * 0.65}) rotate(${out * 6}deg)`, transformOrigin: '0 0', display: 'flex', gap: 0}}>
          {ENS.split(' ').map((w, i, a) => { const c = a.slice(0, i).join(' ').length + (i ? 1 : 0); return <span key={i} style={{position: 'absolute', left: c * G, top: 0, width: w.length * G - 6, height: 66, boxSizing: 'border-box', borderRadius: 10, border: '2px solid #8d7bb0', background: 'linear-gradient(180deg,#e9defa,#c9b6ea)', color: INK, fontFamily: MONO, fontWeight: 700, fontSize: F, lineHeight: '62px', textAlign: 'center', letterSpacing: G - F * 0.6 - 1}}>{w}</span>; })}
        </B> : null}
      </div>
      {/* the box lid */}
      <B x={1480} y={880} w={350} h={96} o={S.lin('post', 8)} style={{borderRadius: 14, background: '#2c3763', border: '4px solid #9aa6cc', textAlign: 'center', fontSize: 28, fontWeight: 700, lineHeight: '88px', color: '#d9c9f6'}}>box lid: <M>ensures …</M></B>
      <Illus x={1660} y={392} />
    </>
  );
};

// ================================================================ S0203 / S0204 the table with empty chairs
const ENQ_ML = `let enqueue (x: 'a) (q: 'a queue) : 'a queue =
  create (q.front) (q.lenf) (x :: (q.rear))
    (Z.add (q.lenr) (Z.of_string "1"))`;
const Table: React.FC<{names: string[]; known?: boolean[]}> = ({names, known = [true, false, false]}) => (
  <g>
    {[-330, 0, 330].map((x, i) => (
      <g key={x} transform={`translate(${x},0)`}>
        <rect x={-80} y={-170} width={160} height={190} rx={18} fill="#5a3d22" stroke="#8f6a41" strokeWidth={5} /><path d="M-40,-150 V0 M0,-150 V0 M40,-150 V0" stroke="#8f6a41" strokeWidth={8} />
        {i === 0 ? <g><circle cy={-196} r={46} fill={HC} /><path d="M-74,30 C-74,-120 74,-120 74,30 Z" fill={HC} /><path d="M-16,-190 q16,16 32,0" fill="none" stroke={INK} strokeWidth={5} /><circle cx={-16} cy={-206} r={5} fill={INK} /><circle cx={16} cy={-206} r={5} fill={INK} /></g> : null}
      </g>
    ))}
    <path d="M-560,30 H560 L620,130 H-620 Z" fill="#f4f0e4" /><rect x={-620} y={130} width={1240} height={26} rx={6} fill="#cfc6ab" />
    <path d="M-520,156 V260 M520,156 V260" stroke="#6b4a2b" strokeWidth={26} />
    {[-330, 0, 330].map((x, i) => (
      <g key={x} transform={`translate(${x},70)`}><path d="M-105,40 L-95,-28 H95 L105,40 Z" fill="#fffdf4" stroke={known[i] ? '#8792b8' : W.unknown} strokeWidth={4} /><Tx x={0} y={22} s={names[i] === '?' ? 46 : 34} mono c={known[i] ? INK : '#a86c10'} wt={800}>{names[i]}</Tx></g>
    ))}
  </g>
);
export const S0203: React.FC = () => (
  <>
    <H color={HC}>Your turn</H>
    <CC x={100} y={230} s={36} code={ENQ_ML} lang="ocaml" tab="OCaml" name="aqueue.ml" tag="the whole file" w={1120} />
    <Svg><g transform="translate(760,730)"><Table names={['enqueue', '?', '?']} /></g></Svg>
    <Lb at="q" x={1270} y={300} w={560} s={42} wt={800}>Which two names are used, but never defined?</Lb>
    <Ring x={1610} y={650} r={80} />
    <Illus x={1660} y={950} />
  </>
);

// ================================================================ S0204 Hauled up from the seabed
const SHELLS: Record<string, [number, number, string]> = {
  queue: [105, 530, '#e8b36a'], sequence: [250, 548, '#b58fd8'], empty: [395, 530, '#8fb0c8'], head: [525, 548, '#9cc2a0'],
  create: [165, 660, '#e58f76'], tail: [325, 672, '#c8a6b0'], enqueue: [480, 660, '#f2d27a'],
};
const SLOT: Record<string, [number, number]> = {queue: [105, 110], create: [300, 110], enqueue: [495, 110]};
const Shell: React.FC<{c: string; s?: number}> = ({c, s = 1}) => (
  <g transform={`scale(${s})`}><path d="M0,34 C-52,28 -60,-18 -34,-36 C-16,-50 16,-50 34,-36 C60,-18 52,28 0,34 Z" fill={c} stroke="#fff6df" strokeWidth={3} /><path d="M0,32 L-34,-30 M0,32 L-13,-42 M0,32 L13,-42 M0,32 L34,-30" stroke="#5b4630" strokeWidth={3} opacity={0.55} /><rect x={-16} y={28} width={32} height={12} rx={5} fill={c} stroke="#fff6df" strokeWidth={3} /></g>
);
const TYPE_ML = `type 'a queue = {
  front: 'a list;
  lenf: Z.t;
  rear: 'a list;
  lenr: Z.t;
  }`;
const CREATE_ML = `let create (f: 'a list) (lf: Z.t) (r: 'a list) (lr: Z.t) : 'a queue =
  if Z.geq lf lr
  then
    { front = f; lenf = lf; rear = r; lenr = lr }
  else
    let f1 = List.append f (List.rev r) in
    { front = f1; lenf = Z.add lf lr; rear = []; lenr = (Z.of_string "0") }
let enqueue (x: 'a) (q: 'a queue) : 'a queue =
  create (q.front) (q.lenf) (x :: (q.rear))
    (Z.add (q.lenr) (Z.of_string "1"))`;
export const S0204: React.FC = () => {
  const S = useS();
  const sea = S.lin('rec', 12, 9), table = 1 - S.lin('rec', 8);
  const haul: Record<string, number> = {enqueue: S.ease('deps', 60, 14), create: S.ease('deps', 60, 34), queue: S.ease('deps', 60, 50)};
  const pos = (d: string): [number, number] => {
    const a = SHELLS[d], b = SLOT[d], p = haul[d];
    return b && p ? [lerp(a[0], b[0], p), lerp(a[1], b[1], p)] : [a[0], a[1]];
  };
  const moving = S.on('deps', 14) && S.f < S.at('deps', 108);
  const fW = 615, fH = 760;
  const [ex, ey] = pos('enqueue'), [cx, cy] = pos('create'), [qx, qy] = pos('queue');
  const line = S.lin('deps', 14);
  return (
    <>
      <H color={HC}>Answer, and --recursive</H>
      {/* the table, its cards filled */}
      {table > 0 ? <div style={{opacity: table, color: C.text}}><Svg><g transform="translate(760,640)"><Table names={['enqueue', S.on('names') ? 'create' : '?', S.on('names', 22) ? "'a queue" : '?']} known={[true, S.on('names'), S.on('names', 22)]} /></g></Svg>
        <Lb at="names" d={44} x={1430} y={600} w={400} s={34} c={C.slate}>one symbol, and nothing it depends on</Lb></div> : null}
      {sea > 0 ? (
        <div style={{position: 'absolute', left: 60, top: 236, width: fW, height: fH, opacity: sea, color: C.text}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 24, background: 'linear-gradient(180deg, #10264c 0%, #10264c 9%, #1a5f95 10%, #0e355f 70%, #0b2747 100%)'}} />
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 290, borderRadius: '0 0 24px 24px', background: 'linear-gradient(180deg, rgba(196,166,104,0.15), #b6945a 60%)'}} />
          <Fx x={0} y={0} w={fW} h={fH} effects={moving ? [lightTrail({direction: 270, distance: 240, intensity: 3, decay: 0.94, samples: 48, threshold: 0.2, color: '#ffe9a8'})] : []}>
            <svg width={fW} height={fH} style={{position: 'absolute', left: 0, top: 0}}>
              {DECLS.filter(d => CLOSURE.includes(d)).map(d => { const [x, y] = pos(d); return <g key={d} transform={`translate(${x},${y})`}><Shell c={SHELLS[d][2]} /></g>; })}
            </svg>
          </Fx>
          <svg width={fW} height={fH} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            {line > 0 ? <g opacity={line}><path d={`M570,-10 Q560,${ey * 0.4} ${ex + 10},${ey - 44}`} fill="none" stroke="#f3f6ff" strokeWidth={4} />
              <path d={`M${ex - 40},${ey + 10} Q${(ex + cx) / 2},${Math.max(ey, cy) + 50} ${cx + 40},${cy + 10} M${ex - 30},${ey + 24} Q${(ex + qx) / 2},${Math.max(ey, qy) + 200} ${qx + 36},${qy + 20}`} fill="none" stroke="#cfe3ff" strokeWidth={2.5} strokeDasharray="6 6" /></g> : null}
            {DECLS.map(d => {
              const [x, y] = pos(d), inC = CLOSURE.includes(d);
              const off = !inC && S.on(d === 'sequence' ? 'spec' : 'none');
              return <g key={d} opacity={inC ? 1 : off ? 0.75 : 1}>{inC ? null : <g transform={`translate(${x},${y})`} opacity={off ? 0.5 : 1}><Shell c={SHELLS[d][2]} /></g>}<Tx x={x} y={y + 66} s={26} mono c={inC ? '#fff' : off ? '#dfe4f3' : '#fff'}>{d}</Tx></g>;
            })}
            {S.on('spec') ? <g opacity={S.lin('spec', 10)}><path d={`M250,506 V470`} stroke={W.spec} strokeWidth={4} /><rect x={126} y={416} width={250} height={54} rx={10} fill="#2b2150" stroke={W.spec} strokeWidth={3} /><Tx x={251} y={452} s={27} c={W.spec}>specification only</Tx></g> : null}
            {S.on('none') ? <Tx x={500} y={474} s={27} c={C.slate} o={S.lin('none', 10)}>stay on the sand</Tx> : null}
          </svg>
        </div>
      ) : null}
      {/* the command and the extracted file */}
      <CC at="rec" x={1300} y={226} s={24} lang="shell" type={40} code={'why3 extract -D ocaml64 -L .\n  --recursive\n  aqueue.AmortizedQueue.enqueue\n  -o aqueue.ml'} marks={[{s: '--recursive', at: 'rec', d: 26, c: HC, kind: 'bg'}]} />
      <CC at="t1" x={700} y={220} s={24} lang="ocaml" tab="OCaml" name="aqueue.ml" code={TYPE_ML} />
      <In at="inv" x={1090} y={426} w={760} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 16, color: C.text, fontFamily: FONT}}><span style={{fontFamily: MONO, fontSize: 25, color: W.spec, border: `3px dashed ${W.spec}`, borderRadius: 10, padding: '6px 12px', opacity: 0.85, whiteSpace: 'nowrap'}}>{'invariant { … }'}</span><span style={{fontSize: 27, fontWeight: 700, color: W.spec, lineHeight: 1.15}}>proved, not checked at run time</span></div>
      </In>
      <CC at="t2" x={700} y={540} s={24} lang="ocaml" code={CREATE_ML} marks={[{s: 'List.append', at: 't2', d: 30}, {s: 'List.rev', at: 't2', d: 36}]} />
      <Lb at="t2" d={34} x={1200} y={596} s={25} c={DRV}>from the driver: <M>++</M> and <M>reverse</M></Lb>
      <Illus x={1640} y={962} at="rec" />
    </>
  );
};

// ================================================================ S0205 A stream and a knife block
const STREAM = [...TYPE_ML.split('\n').map(l => l), ...CREATE_ML.split('\n')].map(l => l.slice(0, 54));
const Knife: React.FC<{x: number; p: number; t: string; c: string}> = ({x, p, t, c}) => p <= 0 ? null : (
  <g transform={`translate(${x},${lerp(-260, 0, p)})`} opacity={clamp01(p * 3)}>
    <path d="M-34,500 H34 V880 Q34,930 -34,946 Z" fill="#dfe5f5" stroke="#8792b8" strokeWidth={4} />
    <rect x={-40} y={486} width={80} height={18} rx={5} fill="#8792b8" /><rect x={-30} y={340} width={60} height={148} rx={16} fill={c} stroke="#0b1020" strokeWidth={4} /><circle cy={380} r={7} fill="#f3f6ff" /><circle cy={446} r={7} fill="#f3f6ff" />
    <Tx x={9} y={906} s={26} mono c="#1c2442" a="start" t="rotate(-90 9 906)">{t}</Tx>
  </g>
);
export const S0205: React.FC = () => {
  const S = useS();
  const LH = 34, n = STREAM.length, BLK = n * LH, WH = 306, TH = WH * 3;
  // the texture is periodic (one block of program text), so scrolling by (f mod block) never runs out
  const t = S.on('stdout') ? (S.f - S.at('stdout')) * 2.4 : 0;
  const off = t % BLK;
  const file = S.ease('stdout', 24, 64), clip = S.ease('both', 22), clip2 = S.ease('both', 22, 26);
  return (
    <>
      <H color={HC}>Flat or modular</H>
      <Lb at="flat" x={100} y={232} s={42} wt={800} mono c={HC}>--flat <span style={{fontFamily: FONT, fontSize: 30, color: C.dim}}>(default): one file</span></Lb>
      <In at="flat" d={8} x={100} y={304} w={800} from="up">
        <div style={{width: 800, height: 370, borderRadius: 16, background: W.code, border: `3px solid ${C.line}`, color: C.text, position: 'relative', boxSizing: 'border-box'}}>
          <div style={{height: 50, display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px', background: '#1d2645', borderRadius: '13px 13px 0 0', color: C.dim, fontFamily: FONT, fontSize: 26, fontWeight: 700}}>{['#e5645e', '#e0a84a', '#4fb37a'].map(c => <span key={c} style={{width: 16, height: 16, borderRadius: 8, background: c}} />)}<span style={{marginLeft: 12}}>standard output</span>{S.on('stdout') ? <span style={{marginLeft: 'auto', color: C.slate}}>no <M c={OCA}>-o</M></span> : null}</div>
        </div>
      </In>
      {S.on('stdout') ? (
        <div style={{position: 'absolute', left: 106, top: 360, width: 788, height: WH, overflow: 'hidden', color: C.text}}>
          <Fx x={0} y={0} w={788} h={Math.ceil(BLK + TH)} effects={[uvTranslate({u: 0, v: -off / Math.ceil(BLK + TH)})]}>
            <div style={{position: 'absolute', inset: 0, background: W.code}}>
              {Array.from({length: Math.ceil((BLK + TH) / LH)}, (_, i) => <div key={i} style={{height: LH, fontFamily: MONO, fontSize: 24, lineHeight: `${LH}px`, whiteSpace: 'pre', color: '#ffc48e', paddingLeft: 18}}>{STREAM[i % n]}</div>)}
            </div>
          </Fx>
        </div>
      ) : null}
      {S.on('stdout', 64) ? <Svg><path d={`M300,676 V${lerp(676, 792, file)} M400,676 V${lerp(676, 792, file)} M500,676 V${lerp(676, 792, file)}`} stroke="#ffc48e" strokeWidth={14} strokeDasharray="16 12" strokeDashoffset={-S.f * 2.4} opacity={0.85 * file} /></Svg> : null}
      <In at="stdout" d={64} x={180} y={800} w={440} from="up"><div style={{height: 110, borderRadius: 14, background: PAPER, color: INK, fontFamily: MONO, fontWeight: 800, fontSize: 38, textAlign: 'center', lineHeight: '110px', border: `4px solid ${OCA}`}}>aqueue.ml</div></In>
      <Lb at="stdout" d={72} x={650} y={796} s={30} mono wt={700} c={OCA}>-o &lt;file&gt;</Lb>
      <Lb at="stdout" d={72} x={650} y={842} s={26} c={C.dim}>gives it one file</Lb>
      <Svg><line x1={960} y1={250} x2={960} y2={990} stroke={C.line} strokeWidth={3} opacity={S.lin('modular', 12)} /></Svg>
      <Lb at="modular" x={1020} y={232} s={42} wt={800} mono c={HC}>--modular <span style={{fontFamily: FONT, fontSize: 30, color: C.dim}}>one file per module</span></Lb>
      <Svg>
        <defs><clipPath id="slot"><rect x={1000} y={240} width={900} height={712} /></clipPath></defs>
        {S.on('modular') ? (
          <g opacity={S.lin('modular', 12)}>
            <rect x={1060} y={500} width={720} height={440} rx={22} fill="#6b4a2b" stroke="#a37b4c" strokeWidth={5} />
            {[1240, 1600].map(x => <rect key={x} x={x - 44} y={508} width={88} height={424} rx={8} fill="#2a1a0c" />)}
            <g clipPath="url(#slot)"><Knife x={1240} p={S.ease('own', 28)} t="aqueue__AmortizedQueue.ml" c="#33406b" /><Knife x={1600} p={S.ease('own', 28, 16)} t="bst__BST.ml" c="#7a2e3a" /></g>
            <rect x={1030} y={940} width={780} height={14} rx={6} fill="#a37b4c" />
          </g>
        ) : null}
      </Svg>
      <Lb at="own" d={30} x={1296} y={560} w={250} s={27} c="#f6e3c4">files are named <M c={C.gold}>f__M.ml</M></Lb>
      <Lb at="dir" x={1030} y={962} s={30} wt={700}><M c={OCA}>-o &lt;directory&gt;</M><span style={{color: C.slate}}>: required, must already exist</span></Lb>
      <Lb at="both" x={100} y={950} s={28} c={C.slate}><M c={C.teal}>--recursive</M>: the entry point and everything it depends on</Lb>
      {clip > 0 ? <B x={lerp(760, 680, clip)} y={lerp(200, 236, clip)} style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, background: C.teal, color: C.bg, borderRadius: 10, padding: '4px 16px'}} o={clip}>--recursive</B> : null}
      {clip2 > 0 ? <B x={lerp(800, 1310, clip2)} y={lerp(240, 420, clip2)} style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, background: C.teal, color: C.bg, borderRadius: 10, padding: '4px 16px'}} o={clip2}>--recursive</B> : null}
      <Illus x={1660} y={318} at="modular" />
    </>
  );
};
