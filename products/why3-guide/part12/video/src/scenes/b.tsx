// Chapter 2: reading the values.
import React from 'react';
import {lensBlur} from '@remotion/effects/lens-blur';
import {C, FONT, MONO, In, T, H, Svg, Ring, rgba, useS} from '../kit';
import {Fx, Illus, Code, W, B, Lb, ChipAt, CeCode, M, useBump, lerp, PAPER, INK, type CeLine} from './_shared';
import {MAP_X, MAP_R, lit} from '../model';

// ---------------------------------------------------------------- S0201 A spice rack
const JARS: {k: string; h: string; t: React.ReactNode; c: string}[] = [
  {k: 'int', h: 'int, real', t: 'decimal', c: '#c8553d'},
  {k: 'bv', h: 'bitvector', t: <>decimal<br />and binary</>, c: '#d99a2b'},
  {k: 'range', h: 'range type', t: <>its integer<br />projection</>, c: '#8a9a3c'},
  {k: 'float', h: 'float', t: <>bit pattern<br />and hex<br /><M>+oo -oo NaN</M></>, c: '#b5763f'},
  {k: 'alg', h: 'algebraic, record', t: <>Why3 syntax</>, c: '#7d5a8c'},
  {k: 'map', h: 'map', t: <>function literal</>, c: W.proved},
];
export const S0201: React.FC = () => {
  const S = useS();
  const shelf = 880, w = 250, gap = 42;
  return (
    <>
      <H color={C.gold}>How values are written</H>
      <Illus x={1600} y={140} />
      <Svg>
        <rect x={90} y={shelf} width={1740} height={34} rx={8} fill="#7a5632" stroke="#4d351d" strokeWidth={4} />
        <rect x={90} y={shelf - 150} width={1740} height={12} rx={6} fill="#5f4226" />
      </Svg>
      {JARS.map((j, i) => {
        if (!S.on(j.k)) return null;
        const tall = j.k === 'map', h = tall ? 560 : 430;
        const p = S.ease(j.k, 20), x = 105 + i * (w + gap);
        const dim = !tall && S.on('map') ? 1 - 0.6 * S.lin('map', 16) : 1;
        return (
          <B key={j.k} x={lerp(1960, x, p)} y={shelf - h} w={w} h={h} style={{filter: dim < 1 ? `brightness(${dim})` : undefined}}>
            <div style={{position: 'absolute', left: 22, right: 22, top: 0, height: 58, borderRadius: '12px 12px 4px 4px', background: 'linear-gradient(90deg,#9aa4bd,#e4e9f5 40%,#8a94ad)'}} />
            <div style={{position: 'absolute', left: 0, right: 0, top: 54, bottom: 0, borderRadius: '34px 34px 18px 18px', background: rgba('#dfe9ff', 0.13), border: `4px solid ${rgba('#dfe9ff', 0.55)}`, overflow: 'hidden', boxShadow: tall ? `0 0 50px ${rgba(W.proved, 0.45)}` : undefined}}>
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, top: 50, background: `radial-gradient(${rgba('#000000', 0.25)} 2px, transparent 2.5px) 0 0/12px 12px, ${j.c}`}} />
            </div>
            <div style={{position: 'absolute', left: 8, right: 8, top: 150, minHeight: 160, background: PAPER, borderRadius: 8, boxSizing: 'border-box', padding: '14px 6px', textAlign: 'center', color: INK, fontFamily: FONT}}>
              <div style={{fontSize: 29, fontWeight: 800, color: INK, whiteSpace: 'nowrap', letterSpacing: i === 4 ? -0.6 : 0}}>{j.h}</div>
              <div style={{height: 3, background: j.c, margin: '8px 20px'}} />
              <div style={{fontSize: 26, fontWeight: 600, color: '#4b431f', lineHeight: 1.25, opacity: S.lin(j.k, 10, 16)}}>{j.t}</div>
            </div>
          </B>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------- S0202 Numbered garden plots
const LIT = lit(MAP_X);
const Tulip: React.FC<{x: number; y: number; p: number; c: string}> = ({x, y, p, c}) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${p})`}>
    <path d="M0,0 V-72" stroke="#3f8f4f" strokeWidth={7} /><path d="M0,-12 C-26,-20 -28,-46 -24,-54 C-8,-44 0,-30 0,-12" fill="#4fa85f" />
    <path d="M-22,-112 C-26,-76 -14,-66 0,-66 C14,-66 26,-76 22,-112 L10,-94 L0,-116 L-10,-94 Z" fill={c} />
  </g>
);
export const S0202: React.FC = () => {
  const S = useS();
  const s = 100, cw = s * 0.6, x0 = 960 - LIT.length * cw / 2, ly = 254;
  const part = (a: number, b: number, k: string, c: string, label: string | null, lx?: number) => {
    const p = S.ease(k, 14); if (p <= 0) return null;
    const xa = x0 + a * cw, w = (b - a) * cw;
    return <React.Fragment key={k + a}><B x={xa + 4} y={ly + 124} w={(w - 8) * p} h={8} style={{background: c, borderRadius: 4}} />
      {label ? <Lb at={k} d={6} x={(lx ?? xa + w / 2) - 220} y={ly + 146} w={440} center s={30} c={c} wt={700}>{label}</Lb> : null}</React.Fragment>;
  };
  const PW = 216, py = 560, px = (i: number) => 960 - PW / 2 + (i - 1) * PW;
  return (
    <>
      <H color={W.proved}>A map, as a function literal</H>
      <B x={x0} y={ly} style={{fontFamily: MONO, fontSize: s, fontWeight: 700, whiteSpace: 'pre', lineHeight: 1.25, opacity: S.lin('lit', 12)}}>
        {LIT.split('').map((ch, i) => <span key={i} style={{color: i < 2 || i >= 16 ? C.slate : i < 8 ? W.unknown : i === 8 ? C.text : C.teal}}>{ch}</span>)}
      </B>
      {part(0, 2, 'brackets', C.slate, null)}{part(16, 18, 'brackets', C.slate, null)}
      {part(2, 8, 'case', W.unknown, 'index => value')}{part(8, 9, 'semi', C.text, null)}{part(10, 16, 'under', C.teal, 'every other index')}
      <Svg>
        {Array.from({length: 13}, (_, k) => k - 5).map(i => {
          const x = px(i), lawn = i !== 1 ? S.lin('else', 12, Math.abs(i - 1) * 5) : 0;
          return (
            <g key={i} opacity={S.lin('under', 14, 30)}>
              <rect x={x + 8} y={py} width={PW - 16} height={230} rx={10} fill="#4a3522" stroke="#7a5632" strokeWidth={6} />
              {lawn > 0 ? <g opacity={lawn}><rect x={x + 14} y={py + 6} width={PW - 28} height={218} rx={7} fill="#2f6b41" />
                {Array.from({length: 14}, (_, g) => <path key={g} d={`M${x + 26 + g * 12.4},${py + 218} l3,-${14 + (g * 7) % 12} l3,${14 + (g * 7) % 12}`} stroke="#5fae6f" strokeWidth={3} fill="none" />)}
                <text x={x + PW / 2} y={py + 140} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={76} fill="#d7f5de">0</text></g> : null}
              <text x={x + PW / 2} y={py + 280} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={38} fill={i === 1 && S.on('one') ? W.unknown : C.slate}>{i < 0 ? `−${-i}` : i}</text>
            </g>
          );
        })}
        {[0, 1, 2].map(t => <Tulip key={t} x={px(1) + 52 + t * 56} y={py + 216} p={S.sp('one', t * 5, {damping: 10})} c={['#ff6b7a', '#ffcf5c', '#ff9d4d'][t]} />)}
      </Svg>
      <Lb at="one" d={14} x={px(1)} y={py + 12} w={PW} center s={54} mono c="#ffe3a8" wt={700}>3</Lb>
      <Lb at="whole" x={0} y={896} w={1920} center s={40} c={C.teal} wt={800}>a value at every integer: a whole map</Lb>
      <Illus x={1600} y={140} />
    </>
  );
};

// ---------------------------------------------------------------- the two birdhouses (S0203 and S0204)
const TEST_MAP = `use int.Int
use map.Map

let ghost test_map (ghost x : (map int int)) : map int int
  ensures { result[0] <> result[1] }
 =
   Map.set x 0 3`;
const Egg: React.FC<{x: number; y: number}> = ({x, y}) => <ellipse cx={x} cy={y} rx={15} ry={20} fill="#dff1ff" stroke="#8fb4cf" strokeWidth={3} />;
const Birdhouses: React.FC<{n0: string; n1: string; drop: number[]; eggs1: number; eq: number}> = ({n0, n1, drop, eggs1, eq}) => {
  const house = (x: number, name: string, n: string, c: string) => (
    <g>
      <rect x={x - 130} y={420} width={260} height={230} rx={8} fill={c} stroke="#43301a" strokeWidth={6} />
      <polygon points={`${x - 165},428 ${x},310 ${x + 165},428`} fill="#7d3d33" stroke="#43301a" strokeWidth={6} strokeLinejoin="round" />
      <circle cx={x} cy={490} r={44} fill="#20160c" stroke="#43301a" strokeWidth={5} />
      <rect x={x - 70} y={556} width={140} height={78} rx={10} fill="#0e1428" stroke="#43301a" strokeWidth={4} />
      <text x={x} y={615} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={56} fill={n === '?' ? C.dim : '#ffe3a8'}>{n}</text>
      <text x={x} y={404} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={48} fill="#fff3dc">{name}</text>
    </g>
  );
  return (
    <Svg>
      <rect x={1040} y={650} width={790} height={26} rx={6} fill="#7a5632" stroke="#43301a" strokeWidth={4} />
      {[1226, 1636].map(x => <rect key={x} x={x - 18} y={676} width={36} height={150} fill="#6a4a2a" stroke="#43301a" strokeWidth={4} />)}
      {house(1226, '0', n0, '#b98a4e')}{house(1636, '1', n1, '#8fa36a')}
      {eggs1 > 0 ? <g opacity={eggs1}>{[-24, 0, 24].map(d => <Egg key={d} x={1636 + d} y={502} />)}</g> : null}
      {drop.map((p, i) => p > 0 ? <Egg key={i} x={1226 + (i - 1) * 24} y={lerp(250, 502, p)} /> : null)}
      {eq > 0 ? <g opacity={eq}><circle cx={1431} cy={540} r={50} fill={W.unknown} /><text x={1431} y={566} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={76} fill={C.bg}>=</text></g> : null}
    </Svg>
  );
};
export const S0203: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={C.amber}>Which maps break it?</H>
      <In at="code" x={80} y={256} from="left"><Code code={TEST_MAP} size={25} w={930} tag="copied from the source" hl={S.on('houses') ? [5] : []} /></In>
      <div style={{opacity: S.lin('houses', 14), color: C.text}}><Birdhouses n0="?" n1="?" drop={[0, 0, 0]} eggs1={0} eq={0} /></div>
      <Illus x={1600} y={140} at="houses" />
      <Lb at="houses" d={14} x={1010} y={850} w={850} center s={30} c={C.slate}><M c={C.text}>Map.set x 0 3</M> puts 3 eggs in house 0</Lb>
      <Lb at="q" x={80} y={680} w={640} s={42} c={C.amber} wt={800}>Which <M>x</M> make houses 0 and 1 hold the same?</Lb>
      <Ring x={860} y={760} />
    </>
  );
};
export const S0204: React.FC = () => {
  const S = useS();
  const eggs = [0, 1, 2].map(i => { const p = S.lin('over', 12, i * 7); return p * p; });
  const red = S.lin('eq', 10), m = S.ease('model', 14), r = S.ease('model', 14, 90), c = S.ease('call', 14);
  const lines: CeLine[] = [
    {t: 'use int.Int'}, {t: 'use map.Map'}, {t: ''},
    {t: 'let ghost test_map (ghost x : (map int int)) : map int int'},
    {t: `(* x : int -> int = ${lit(MAP_X)}; *)`, ce: true, show: m, marks: [['1 => 3', W.unknown, S.lin('model', 10, 24)]]},
    {t: '  ensures { result[0] <> result[1] }', marks: [['<>', W.invalid, red]]},
    {t: `(* result : int -> int = ${lit(MAP_R)} *)`, ce: true, show: r, marks: [['0 => 3; 1 => 3', W.unknown, S.lin('model', 10, 110)]]},
    {t: ' ='}, {t: '   Map.set x 0 3'},
    {t: `(* result of call … = ${lit(MAP_R)} *)`, ce: true, show: c},
  ];
  return (
    <>
      <H color={W.unknown}>Three at index one</H>
      <B x={80} y={256}><CeCode lines={lines} size={25} w={930} tag={S.on('model') ? 'example output, excerpt' : 'copied from the source'} /></B>
      <Birdhouses n0={S.on('over', 26) ? '3' : '?'} n1={S.on('one', 12) ? '3' : '?'} drop={eggs} eggs1={S.lin('one', 10, 8)} eq={S.lin('eq', 10)} />
      <Illus x={1600} y={140} />
      <Lb at="eq" x={1010} y={850} w={850} center s={36} mono c={W.unknown} wt={700}>result[0] = result[1] = 3</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0205 The pasta machine
const STRIPS = [['int', '#e9c46a'], ['bool', '#e0a36a'], ['real', '#d7b98a']];
export const S0205: React.FC = () => {
  const S = useS();
  const feed = S.ease('poly', 30), out = S.ease('copy', 40, 6), bad = S.lin('bad', 50, 14);
  const turn = (feed + out) * 220;
  return (
    <>
      <H color={W.unknown}>Where counterexamples struggle</H>
      <Illus x={1600} y={140} />
      <Svg>
        {/* dough going in */}
        <path d={`M${lerp(-560, 90, feed)},470 h560 v110 h-560 q-22,-55 0,-110 z`} fill="#ecd9a8" stroke="#b99d5c" strokeWidth={4} />
        {/* strips coming out and fanning */}
        {STRIPS.map(([, c], i) => {
          const y1 = 525 + (i - 1) * 205, w = 1060 * out, k1 = Math.min(380, w), yy = lerp(525, y1, out);
          if (out <= 0) return null;
          return <path key={i} d={`M770,${505 + (i - 1) * 34} C${770 + k1 * 0.5},${505 + (i - 1) * 34} ${770 + k1 * 0.5},${yy - 40} ${770 + k1},${yy - 40} H${770 + w} V${yy + 40} H${770 + k1} C${770 + k1 * 0.5},${yy + 40} ${770 + k1 * 0.5},${539 + (i - 1) * 34} 770,${539 + (i - 1) * 34} Z`} fill={c} stroke="#8f7338" strokeWidth={4} />;
        })}
        {/* the machine */}
        <rect x={620} y={300} width={190} height={450} rx={26} fill="#8f9bb8" stroke="#3f4a69" strokeWidth={6} />
        {[455, 595].map((y, k) => <g key={y} transform={`rotate(${(k ? -1 : 1) * turn} 715 ${y})`}><circle cx={715} cy={y} r={64} fill="#d8deed" stroke="#3f4a69" strokeWidth={6} />{[0, 60, 120].map(a => <line key={a} x1={715 - 54} y1={y} x2={715 + 54} y2={y} stroke="#9aa4bd" strokeWidth={5} transform={`rotate(${a} 715 ${y})`} />)}</g>)}
        <g transform={`rotate(${turn} 715 350)`}><rect x={708} y={268} width={14} height={90} rx={7} fill="#3f4a69" /><circle cx={715} cy={264} r={20} fill="#c8553d" /></g>
      </Svg>
      <Lb at="poly" d={8} x={130} y={496} w={460} center s={38} mono c={INK} wt={700}>f (x: 'a) : 'a</Lb>
      <Lb at="poly" d={14} x={110} y={600} w={460} center s={30} c={C.dim}>polymorphic: any type <M>'a</M></Lb>
      {STRIPS.map(([t], i) => <Lb key={t} at="copy" d={34} x={1390} y={502 + (i - 1) * 205} w={430} center s={36} mono c={INK} wt={700}>{`f (x: ${t}) : ${t}`}</Lb>)}
      {S.on('bad') ? (
        <div style={{position: 'absolute', left: 0, top: (1 - S.ease('bad', 14)) * -60, color: C.text}}>
          <Fx x={850} y={410} w={530} h={230} effects={bad > 0 ? [lensBlur({radius: 0.5 + 11 * bad, irisShape: 'circle', samples: 160, repeatEdgePixels: true})] : []}>
            <div style={{position: 'absolute', inset: 20, background: W.code, border: `3px solid ${W.unknown}`, borderRadius: 16, padding: '22px 28px', boxSizing: 'border-box', color: C.text}}>
              <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim}}>counterexample</div>
              <div style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, color: W.unknown, marginTop: 16}}>a : array int = …</div>
            </div>
          </Fx>
        </div>
      ) : null}
      <Lb at="arrays" x={110} y={858} s={34} wt={700} style={{border: `3px solid ${C.line}`, borderRadius: 14, background: C.panel, padding: '12px 24px'}}>standard library: <M c={C.teal}>array.Array</M></Lb>
      <ChipAt at="arrays" d={10} x={770} y={866} name="goal" status="unknown" size={34} />
      <Lb at="care" x={1010} y={866} w={820} s={36} c={W.unknown} wt={800}>polymorphic code: treat the values with care</Lb>
    </>
  );
};
