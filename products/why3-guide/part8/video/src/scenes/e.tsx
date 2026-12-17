// Chapter 4, the standard library (S0401 to S0408), and chapter 5, the close (S0501).
import React from 'react';
import {contourLines} from '@remotion/effects/contour-lines';
import {lut} from '@remotion/effects/lut';
import {hue} from '@remotion/effects/hue';
import {C, FONT, MONO, In, Svg, Ring, Arrow, rgba, useS} from '../kit';
import {W, Fx, Illus, GoalChip, Lb, Txt, CodeBox, Code, H, SYM, PaintCanvas, PlainFloor, ChipAt, tileAt, lerp} from './_shared';
import {DIV_ROWS, DISAGREE} from '../model';

// ---------------------------------------------------------------- S0401 file.Module (contour terrain)
const HILLS = [
  {f: 'int.mlw', x: 450, y: 300, main: true},
  {f: 'array.mlw', x: 1080, y: 420},
  {f: 'list.mlw', x: 1500, y: 640},
  {f: 'set.mlw', x: 1050, y: 780},
  {f: 'map.mlw', x: 1560, y: 330},
];
const SUMMITS = [{m: 'Int', dx: -120, dy: 130}, {m: 'Abs', dx: 120, dy: 140}, {m: 'EuclideanDivision', dx: -250, dy: 250}, {m: 'ComputerDivision', dx: 60, dy: 320}, {m: 'Power', dx: -110, dy: 420}];
export const S0401: React.FC = () => {
  const S = useS();
  const t = S.lin('lib', 40);
  const intHill = HILLS[0];
  const summit = (k: number) => ({x: intHill.x + SUMMITS[k].dx, y: intHill.y + SUMMITS[k].dy});
  return (
    <>
      <H color={W.proved}>The standard library</H>
      {S.on('lib') ? <Fx x={60} y={220} w={1800} h={720} style={{opacity: 1}}
        effects={[contourLines({lineColor: '#4a5a8a', lineWidth: 1.6, spacing: 30, scale: 300, complexity: 0.5, smoothness: 0.7, seed: 8, opacity: 0.85 * t, offsetX: 0, offsetY: 0})]}>
        <div style={{position: 'absolute', inset: 0, background: 'rgba(10,15,31,0.0)'}} />
      </Fx> : null}
      {/* hills named by file */}
      {HILLS.map((h, i) => <In key={h.f} at="lib" d={10 + i * 6} x={h.x - 120} y={h.y - 20} w={240} from="fade">
        <div style={{textAlign: 'center', fontFamily: MONO, fontSize: h.main ? 30 : 28, fontWeight: 700, color: h.main ? C.text : C.slate, background: rgba(C.bg, 0.8), borderRadius: 10, padding: '2px 8px'}}>{h.f}</div>
      </In>)}
      <Svg>
        <ellipse cx={intHill.x} cy={intHill.y + 250} rx={340} ry={300} fill="none" stroke={rgba(C.slate, 0.35)} strokeWidth={2} strokeDasharray="6 8" opacity={S.lin('mods', 12)} />
        {SUMMITS.map((s, k) => {
          const p = summit(k);
          return S.on('mods', k * 8) ? <g key={s.m} opacity={S.lin('mods', 10, k * 8)}>
            <polygon points={`${p.x},${p.y - 16} ${p.x - 13},${p.y + 8} ${p.x + 13},${p.y + 8}`} fill={k === 0 && S.on('fM') ? C.gold : C.text} />
            <text x={p.x + 20} y={p.y + 8} fontFamily={MONO} fontSize={26} fontWeight={700} fill={C.text}>{s.m}</text>
          </g> : null;
        })}
        {S.on('fM') ? <path d={`M1160,250 C 900,240 600,330 ${summit(0).x + 4},${summit(0).y - 20}`} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="1 13" strokeLinecap="round"
          opacity={S.lin('fM', 10)} /> : null}
      </Svg>
      <In at="fM" x={1170} y={222} from="fade"><div style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.gold, background: rgba(C.bg, 0.85), border: `2px solid ${C.gold}`, borderRadius: 10, padding: '4px 16px'}}>int.Int</div></In>
      <Lb at="fM" d={8} x={1400} y={232} s={26} c={C.dim} it>file . Module</Lb>
      <Lb at="path" x={1150} y={884} s={26} c={C.text} wt={700} style={{background: rgba(C.bg, 0.85), padding: '2px 10px', borderRadius: 8}}>on the default load path: works anywhere</Lb>
      <In at="ex" x={120} y={880} from="up"><Code code={'use int.Int\nuse array.Array'} size={28} /></In>
      <Lb at="web" x={1450} y={950} s={24} c={C.dim} mono style={{background: rgba(C.bg, 0.85), padding: '2px 10px', borderRadius: 8}}>https://www.why3.org/stdlib/</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0402 Machine arithmetic (lut)
// A 2-point cube LUT: the board's navy and blues regraded into a warm "OCaml" palette.
const OCAML_LUT = `TITLE "board to OCaml"
LUT_3D_SIZE 2
0.12 0.06 0.02
1.00 0.55 0.20
0.80 0.70 0.30
1.00 0.85 0.55
0.38 0.16 0.06
0.98 0.50 0.32
0.92 0.70 0.45
1.00 0.96 0.90`;
const MachPanel: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, borderRadius: 0, background: C.panel2, border: `3px solid ${C.blue}`, boxSizing: 'border-box', padding: '20px 30px', color: C.text}}>
    <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.blue}}>mach</div>
    <div style={{fontFamily: FONT, fontSize: 26, color: C.dim, fontStyle: 'italic'}}>machine: bounded</div>
    <div style={{marginTop: 18, fontFamily: MONO, fontSize: 30, color: C.text, lineHeight: 1.5}}>use mach.int.Int63<br />use mach.array.Array63</div>
    <svg width={700} height={120} style={{marginTop: 26}}>
      <line x1={60} y1={60} x2={640} y2={60} stroke={C.blue} strokeWidth={6} />
      <line x1={60} y1={36} x2={60} y2={84} stroke={C.blue} strokeWidth={8} />
      <line x1={640} y1={36} x2={640} y2={84} stroke={C.blue} strokeWidth={8} />
      {[160, 260, 360, 460, 560].map(x => <line key={x} x1={x} y1={50} x2={x} y2={70} stroke={C.slate} strokeWidth={3} />)}
      <text x={350} y={110} textAnchor="middle" fontFamily={MONO} fontSize={26} fill={C.text}>Int63: cut at both ends</text>
    </svg>
  </div>
);
export const S0402: React.FC = () => {
  const S = useS();
  const MP = {x: 1000, y: 300, w: 780, h: 440};
  const wipe = S.ease('ocaml', 46, 26);
  return (
    <>
      <H color={C.blue}>Machine arithmetic</H>
      {/* mathematical */}
      <In at="math" x={110} y={300} w={780}>
        <div style={{borderRadius: 18, background: C.panel, border: `3px solid ${C.slate}`, padding: '20px 30px', height: 440, boxSizing: 'border-box', color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.slate}}>int.Int</div>
          <div style={{fontFamily: FONT, fontSize: 26, color: C.dim, fontStyle: 'italic'}}>mathematical: unbounded, never overflows</div>
          <svg width={774} height={140} style={{marginTop: 80, marginLeft: -30, overflow: 'visible'}}>
            <line x1={0} y1={60} x2={774} y2={60} stroke={C.slate} strokeWidth={6} />
            <polygon points="0,60 26,44 26,76" fill={C.slate} /><polygon points="774,60 748,44 748,76" fill={C.slate} />
            {[147, 267, 387, 507, 627].map(x => <line key={x} x1={x} y1={50} x2={x} y2={70} stroke={C.slate} strokeWidth={3} />)}
            <text x={387} y={112} textAnchor="middle" fontFamily={MONO} fontSize={26} fill={C.text}>… runs off both edges …</text>
          </svg>
        </div>
      </In>
      {/* the mach panel, plain, then regraded through the lookup */}
      {S.on('mach') ? <div style={{position: 'absolute', left: MP.x, top: MP.y, width: MP.w, height: MP.h, opacity: S.lin('mach', 12), color: C.text}}><MachPanel /></div> : null}
      {S.on('ocaml', 26) ? <div style={{position: 'absolute', left: MP.x, top: MP.y, width: MP.w * wipe, height: MP.h, overflow: 'hidden', color: C.text}}>
        <Fx x={0} y={0} w={MP.w} h={MP.h} effects={[lut({content: OCAML_LUT})]}><MachPanel /></Fx>
      </div> : null}
      {S.on('ocaml', 26) ? <div style={{position: 'absolute', left: MP.x + MP.w * wipe - 3, top: MP.y - 10, width: 6, height: MP.h + 20, background: C.gold, opacity: wipe < 1 ? 1 : 0}} /> : null}
      <Lb at="arr" d={10} x={1000} y={760} w={800} s={26} c={C.dim} it>63-bit integers, and arrays indexed by them</Lb>
      {/* the lookup card */}
      <In at="ocaml" x={560} y={800} from="up">
        <div style={{border: `2px solid ${C.gold}`, borderRadius: 12, background: rgba(C.panel, 0.95), padding: '10px 20px', color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 28, color: C.text}}>Int63 → OCaml int</div>
          <div style={{fontFamily: MONO, fontSize: 28, color: C.text}}>Array63 → OCaml array</div>
        </div>
      </In>
      <Illus x={560} y={756} at="ocaml" />
      <Lb at="ocaml" d={74} x={1000} y={830} s={28} c={'#f0a060'} wt={800}>extracted: OCaml's native types</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0403 The int library (a pedigree chart)
type Plate = {n: string; x: number; y: number; g: string};
const PLATES: Plate[] = [
  {n: 'algebra.OrderedUnitaryCommutativeRing', x: 110, y: 240, g: 'main'}, {n: 'int.Int', x: 260, y: 340, g: 'main'},
  {n: 'int.Abs', x: 340, y: 450, g: 'abs'}, {n: 'int.EuclideanDivision', x: 70, y: 570, g: 'div'}, {n: 'int.ComputerDivision', x: 420, y: 570, g: 'div'},
  {n: 'relations.MinMax', x: 760, y: 240, g: 'mm'}, {n: 'int.MinMax', x: 790, y: 340, g: 'mm'}, {n: 'relations.Lex', x: 760, y: 450, g: 'mm'}, {n: 'int.Lex2', x: 790, y: 560, g: 'mm'},
  {n: 'algebra.Monoid', x: 1110, y: 240, g: 'power'}, {n: 'int.Exponentiation', x: 1110, y: 340, g: 'power'}, {n: 'int.Power', x: 1140, y: 450, g: 'power'},
  {n: 'relations.TotalOrder', x: 1480, y: 240, g: 'ind'}, {n: 'int.IntInf', x: 1510, y: 340, g: 'ind'}, {n: 'relations.WellFounded', x: 1480, y: 450, g: 'ind'}, {n: 'int.WFltof', x: 1510, y: 560, g: 'ind'},
  {n: 'int.SimpleInduction', x: 700, y: 760, g: 'ind'}, {n: 'int.Induction', x: 1030, y: 760, g: 'ind'}, {n: 'int.HOInduction', x: 1280, y: 760, g: 'ind'},
  {n: 'int.Fibonacci', x: 160, y: 870, g: 'sums'}, {n: 'int.Div2', x: 400, y: 870, g: 'sums'}, {n: 'int.NumOf', x: 570, y: 870, g: 'sums'}, {n: 'int.Sum', x: 760, y: 870, g: 'sums'},
  {n: 'int.SumParam', x: 920, y: 870, g: 'sums'}, {n: 'int.Fact', x: 1150, y: 870, g: 'sums'}, {n: 'int.Iter', x: 1320, y: 870, g: 'sums'},
];
const PW = (n: string) => n.length * 14.4 + 28;
const EDGES: [string, string][] = [
  ['int.Int', 'algebra.OrderedUnitaryCommutativeRing'], ['int.EuclideanDivision', 'int.Abs'], ['int.ComputerDivision', 'int.Abs'],
  ['int.MinMax', 'relations.MinMax'], ['int.Lex2', 'relations.Lex'], ['int.Exponentiation', 'algebra.Monoid'], ['int.Power', 'int.Exponentiation'],
  ['int.IntInf', 'relations.TotalOrder'], ['int.WFltof', 'relations.WellFounded'],
];
export const S0403: React.FC = () => {
  const S = useS();
  const P = (n: string) => PLATES.find(p => p.n === n)!;
  const lit = (g: string) => (S.on(g) ? S.lin(g, 10) : 0);
  const chain = S.on('power') ? S.lin('power', 14) : 0;
  const inChain = (n: string) => ['int.Power', 'int.Exponentiation', 'algebra.Monoid'].includes(n);
  return (
    <>
      <H color={W.proved}>The int library</H>
      <Svg>
        {EDGES.map(([a, b]) => {
          const pa = P(a), pb = P(b);
          const green = inChain(a) && inChain(b) ? chain : 0;
          return <line key={a + b} x1={pa.x + PW(pa.n) / 2} y1={pa.y} x2={pb.x + PW(pb.n) / 2} y2={pb.y + 44} stroke={green ? W.proved : C.line} strokeWidth={green ? 5 : 3} opacity={S.lin(0, 12)} />;
        })}
      </Svg>
      {PLATES.map(p => {
        const l = Math.max(lit(p.g), p.g === 'main' ? 0 : 0);
        const g = inChain(p.n) ? chain : 0;
        return <div key={p.n} style={{position: 'absolute', left: p.x, top: p.y, height: 44, boxSizing: 'border-box', padding: '0 14px', borderRadius: 8, display: 'flex', alignItems: 'center',
          fontFamily: MONO, fontSize: 24, fontWeight: 700, whiteSpace: 'nowrap', color: C.text, opacity: S.lin(0, 12) * (0.35 + 0.65 * Math.max(l, g)),
          background: g ? rgba(W.proved, 0.2) : rgba(C.panel2, 0.95), border: `2px solid ${g ? W.proved : l ? C.blue : C.line}`}}>{p.n}</div>;
      })}
      {S.on('power') ? <div style={{position: 'absolute', left: 1352, top: 226, opacity: S.lin('power', 12, 10), color: C.text}}>
        <PaintCanvas x={0} y={0} scale={0.24} paint={{t: 1, one: 1, mul: 1}} />
      </div> : null}
      <Lb at="main" d={4} x={1480} y={660} w={380} s={24} c={C.dim} it>int.Int: addition, multiplication, comparisons</Lb>
      <Lb at="lib" x={1480} y={990 - 60} s={28} c={W.proved} wt={800}>prove once, clone many</Lb>
      <Lb at={0} d={10} x={1400} y={140} s={24} c={C.dim} it>lines go up to what a module is built on</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0404 Two ways to divide (a paper trimmer)
const TRIM = {x0: 200, y: 560, unit: 230};
const Trimmer: React.FC<{eu: number; co: number; showCut?: boolean}> = ({eu, co, showCut = true}) => {
  const ux = (v: number) => TRIM.x0 + v * TRIM.unit;
  return (
    <Svg>
      <rect x={TRIM.x0 - 40} y={TRIM.y - 140} width={5.6 * TRIM.unit} height={330} rx={16} fill={rgba(C.panel, 0.7)} stroke={C.line} strokeWidth={3} />
      {/* the strip: 0 to 4 units of the divisor (2) */}
      <rect x={ux(0)} y={TRIM.y - 30} width={ux(3.5) - ux(0)} height={60} fill="#efe8d6" stroke="#9a8a6a" strokeWidth={3} />
      {[0, 1, 2, 3, 4].map(v => <g key={v}>
        {v < 3.5 ? <line x1={ux(v)} y1={TRIM.y - 30} x2={ux(v)} y2={TRIM.y + 30} stroke="#5a4a2a" strokeWidth={3} /> : null}
        <line x1={ux(v)} y1={TRIM.y + 66} x2={ux(v)} y2={TRIM.y + 80} stroke={C.dim} strokeWidth={3} />
        <text x={ux(v)} y={TRIM.y + 112} textAnchor="middle" fontFamily={MONO} fontSize={28} fill={C.text}>{v}</text>
      </g>)}
      {showCut && co > 0 ? <g opacity={co}>
        <rect x={ux(3) + 6} y={TRIM.y - 28} width={ux(3.5) - ux(3) - 8} height={56} fill={C.gold} />
        <text x={(ux(3) + ux(3.5)) / 2 + 3} y={TRIM.y + 9} textAnchor="middle" fontFamily={FONT} fontSize={26} fontWeight={800} fill="#1a2238">left 1</text>
      </g> : null}
      {showCut ? <g>
        <line x1={ux(3.5)} y1={TRIM.y - 50} x2={ux(3.5)} y2={TRIM.y + 50} stroke={C.gold} strokeWidth={4} strokeDasharray="8 6" />
        <text x={ux(3.5)} y={TRIM.y - 64} textAnchor="middle" fontFamily={MONO} fontSize={26} fill={C.gold}>3 1/2</text>
      </g> : null}
      {/* Euclidean blade (above) and computer blade (below) */}
      {eu > 0 ? <g opacity={eu} transform={`translate(${ux(3)} ${TRIM.y - 110 + 70 * eu})`}>
        <rect x={-6} y={-40} width={12} height={80} fill={C.teal} /><text x={-14} y={-50} textAnchor="end" fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.teal}>Euclidean</text>
      </g> : null}
      {co > 0 ? <g opacity={co} transform={`translate(${ux(3)} ${TRIM.y + 110 - 70 * co})`}>
        <rect x={-6} y={-40} width={12} height={80} fill={C.violet} /><text x={-14} y={112} textAnchor="end" fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.violet}>computer</text>
      </g> : null}
    </Svg>
  );
};
export const S0404: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={C.violet}>Two ways to divide</H>
      <Lb at="two" x={200} y={250} s={30} c={C.text} wt={700}>7 ÷ 2, on a strip measured in 2s</Lb>
      <Illus x={1100} y={256} at="two" t="illustration · 7 ÷ 2 = 3 1/2" />
      <In at="two" x={0} y={0} from="fade"><Trimmer eu={S.ease('euc', 16)} co={S.ease('comp', 16)} /></In>
      <Lb at="euc" d={10} x={1490} y={360} w={340} s={26} c={C.teal} wt={700}>int.EuclideanDivision: remainder never negative</Lb>
      <Lb at="comp" d={10} x={1490} y={620} w={340} s={26} c={C.violet} wt={700}>int.ComputerDivision: as C, Java, OCaml; quotient toward zero, remainder takes x's sign</Lb>
      <Lb at="comp" d={30} x={200} y={790} s={30} c={C.text}>both blades land at 3, leftover 1</Lb>
      <Lb at="both" x={200} y={870} s={34} c={C.gold} wt={700} mono>x = y · div x y + mod x y,   |mod x y| &lt; |y|</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0405 Pause: minus seven
export const S0405: React.FC = () => (
  <>
    <H color={C.amber}>Minus seven</H>
    <In at="q" x={200} y={250} from="fade"><div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.text}}>−7 divided by 2</div></In>
    <In at="q" d={6} x={200} y={320} from="fade"><div style={{fontFamily: FONT, fontSize: 30, color: C.text, lineHeight: 1.5}}>
      <span style={{color: C.teal, fontWeight: 700}}>Euclidean:</span> quotient? remainder?<br /><span style={{color: C.violet, fontWeight: 700}}>Computer:</span> quotient? remainder?</div></In>
    <div style={{position: 'absolute', left: 0, top: 120, width: 1920, height: 1080, opacity: 0.55}}><Trimmer eu={1} co={1} showCut={false} /></div>
    <Ring x={1600} y={420} r={90} />
  </>
);

// ---------------------------------------------------------------- S0406 Answer: where they part (thermometers, then a table with hue)
const Thermo: React.FC<{x: number; color: string; label: string; q: number; to: number; p: number; back: number; arc: number; step: string}> = ({x, color, label, q, to, p, back, arc, step}) => {
  const top = 280, bot = 840;
  const vy = (v: number) => top + ((0 - v) / 10) * (bot - top); // 0 at top, -10 at bottom
  const reading = back > 0 ? lerp(to, -7, back) : lerp(-7, to, p);
  return (
    <g>
      <rect x={x - 20} y={top - 20} width={40} height={bot - top + 40} rx={20} fill={rgba(C.panel2, 0.9)} stroke={C.line} strokeWidth={3} />
      <rect x={x - 10} y={vy(reading)} width={20} height={bot + 10 - vy(reading)} fill={color} />
      <circle cx={x} cy={bot + 30} r={30} fill={color} />
      {[0, -2, -4, -6, -8, -10].map(v => <g key={v}>
        <line x1={x + 22} y1={vy(v)} x2={x + 40} y2={vy(v)} stroke={C.dim} strokeWidth={3} />
        <text x={x + 48} y={vy(v) + 9} fontFamily={MONO} fontSize={24} fill={C.dim}>{v === 0 ? '0' : `−${-v}`}</text>
      </g>)}
      <line x1={x - 44} y1={vy(-7)} x2={x - 22} y2={vy(-7)} stroke={C.text} strokeWidth={3} />
      <text x={x - 50} y={vy(-7) + 9} textAnchor="end" fontFamily={MONO} fontSize={26} fontWeight={700} fill={C.text}>−7</text>
      {p > 0.9 ? <line x1={x - 20} y1={vy(to)} x2={x + 20} y2={vy(to)} stroke={C.gold} strokeWidth={5} /> : null}
      {back > 0 ? <g opacity={back * arc}>
        <path d={`M${x + 150},${vy(to)} C${x + 196},${vy(to)} ${x + 196},${vy(-7)} ${x + 156},${vy(-7)}`} fill="none" stroke={C.gold} strokeWidth={4} />
        <text x={x + 204} y={(vy(to) + vy(-7)) / 2 + 9} fontFamily={MONO} fontSize={28} fontWeight={700} fill={C.gold}>{step}</text>
      </g> : null}
      <text x={x} y={top - 40} textAnchor="middle" fontFamily={FONT} fontSize={28} fontWeight={800} fill={color}>{label}</text>
      {p > 0.9 ? <text x={x + 48} y={vy(to) + 9 + 34} fontFamily={MONO} fontSize={24} fontWeight={700} fill={C.text}>{`q = ${q}`}</text> : null}
    </g>
  );
};
export const S0406: React.FC = () => {
  const S = useS();
  const tbl = S.on('neg') ? S.lin('neg', 12) : 0;
  const deg = 135 * S.ease('against', 24);
  const TB = {x: 830, y: 300, rh: 92};
  const cols = [{x: 0, w: 220}, {x: 230, w: 280}, {x: 520, w: 280}];
  const Row: React.FC<{r: typeof DIV_ROWS[number]}> = ({r}) => (
    <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: rgba(C.blue, 0.22), border: `2px solid ${C.blue}`, color: C.text}}>
      {[`${r.x < 0 ? '−' : ''}${Math.abs(r.x)} by ${r.y < 0 ? '−' : ''}${Math.abs(r.y)}`, `${r.e.q < 0 ? '−' : ''}${Math.abs(r.e.q)}, ${r.e.r < 0 ? '−' : ''}${Math.abs(r.e.r)}`, `${r.c.q < 0 ? '−' : ''}${Math.abs(r.c.q)}, ${r.c.r < 0 ? '−' : ''}${Math.abs(r.c.r)}`].map((v, i) => (
        <div key={i} style={{position: 'absolute', left: cols[i].x + 20, top: 0, height: TB.rh - 14, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>{v}</div>
      ))}
    </div>
  );
  return (
    <>
      <H color={C.violet}>Where they part</H>
      <Svg>
        <g opacity={(1 - 0.75 * tbl) * S.lin('euc', 10)}>
          <Thermo x={250} color={C.teal} label="Euclidean" q={-4} to={-8} p={S.ease('euc', 20)} back={S.lin('euc', 14, 34)} arc={1 - tbl} step="+1" />
        </g>
        <g opacity={(1 - 0.75 * tbl) * S.lin('comp', 10)}>
          <Thermo x={600} color={C.violet} label="computer" q={-3} to={-6} p={S.ease('comp', 20)} back={S.lin('comp', 14, 34)} arc={1 - tbl} step="−1" />
        </g>
      </Svg>
      <Lb at="both" x={140} y={950} s={28} c={C.gold} wt={700} mono>2·(−4) + 1 = −7 = 2·(−3) + (−1)</Lb>
      {/* the table */}
      {['x by y', 'Euclidean div, mod', 'Computer div, mod'].map((h, i) => <Txt key={h} x={TB.x + cols[i].x + 20} y={TB.y - 50} s={26} c={C.slate} o={tbl}>{h}</Txt>)}
      {DIV_ROWS.map((r, k) => {
        const o = S.lin(k === 0 ? 'neg' : k === 1 ? 'neg' : k === 2 ? 'neg' : 'nn', 10, k === 1 ? 8 : k === 2 ? 16 : 0);
        const y = TB.y + k * TB.rh;
        return DISAGREE[k] ? (
          <Fx key={k} x={TB.x} y={y} w={820} h={TB.rh - 14} style={{opacity: o}} effects={deg > 0.5 ? [hue({degrees: deg})] : []}><Row r={r} /></Fx>
        ) : (
          <div key={k} style={{position: 'absolute', left: TB.x, top: y, width: 820, height: TB.rh - 14, opacity: o}}><Row r={r} /></div>
        );
      })}
      <Lb at="against" d={20} x={TB.x} y={TB.y + 4 * TB.rh + 10} s={26} c={'#ff8fb0'} wt={700}>rose: the rows where they disagree</Lb>
      <Lb at="agree" x={TB.x} y={TB.y + 4 * TB.rh + 56} s={26} c={C.text} wt={700}>both numbers positive: they agree</Lb>
      <In at="care" x={TB.x + 836} y={TB.y - 6} from="right" w={210}>
        <div style={{border: `2px solid ${W.proved}`, borderRadius: 12, background: rgba(C.bg, 0.92), padding: '8px 14px', color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: W.proved}}>fast_exp</div>
          <div style={{fontFamily: MONO, fontSize: 24, color: C.text}}>mod q 2</div>
          <div style={{fontFamily: MONO, fontSize: 24, color: C.text}}>div q 2</div>
          <div style={{fontFamily: MONO, fontSize: 24, color: C.text}}>0 &lt;= q</div>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0407 Division in program code (an erratum slip)
export const S0407: React.FC = () => {
  const S = useS();
  const paste = S.sp('slip', 0, {damping: 14, stiffness: 120});
  return (
    <>
      <H color={C.gold}>Division in program code</H>
      <In at="claim" x={160} y={270} from="fade">
        <div style={{fontFamily: FONT, fontSize: 30, fontStyle: 'italic', color: C.dim, lineHeight: 1.4}}>
          You may read: “these modules give no division for programs;<br />use <span style={{fontFamily: MONO}}>mach.int.Int</span>”
        </div>
      </In>
      {S.on('slip') ? <div style={{position: 'absolute', left: 140, top: 250, width: 1060, transform: `rotate(-1.5deg) translateY(${(1 - paste) * -60}px) scale(${1.1 - 0.1 * paste})`, opacity: Math.min(1, paste * 1.5),
        background: '#f3ecd8', border: '2px solid #b8a878', boxShadow: '0 14px 30px rgba(0,0,0,0.5)', padding: '16px 24px', color: '#1e2236', borderRadius: 4}}>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, color: '#a0402e'}}>ERRATUM · the library as it stands</div>
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: '#1e2236', marginTop: 6}}>both also declare program <span style={{fontFamily: MONO}}>div</span> and <span style={{fontFamily: MONO}}>mod</span> with <span style={{fontFamily: MONO}}>{'requires { y <> 0 }'}</span></div>
      </div> : null}
      <In at="slip" d={20} x={160} y={460} from="up"><Code code={'val div (x y: int) : int\n  requires { y <> 0 }\n  ensures  { result = div x y }'} size={28} /></In>
      <Illus x={160} y={416} at="slip" d={20} t="illustration · shape of the library's declaration" />
      <In at="fe" x={160} y={680} from="up"><Code code={'if mod q 2 = 1 then r <- mul r p;\nq <- div q 2'} size={28} /></In>
      <Lb at="fe" d={4} x={160} y={640} s={24} c={C.dim} it>fast_exp's loop</Lb>
      <ChipAt at="pre" x={830} y={710} name="2 <> 0" status="proved" size={28} />
      <Lb at="pre" d={8} x={830} y={780} s={26} c={C.dim} it>the precondition is trivial</Lb>
      {S.on('mach') ? <div style={{position: 'absolute', left: 1280, top: 520, opacity: S.lin('mach', 12), color: C.text}}>
        <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.slate, marginBottom: 18}}>mach.int.Int</div>
        <div style={{display: 'flex', gap: 60}}>
          {['x / y', 'x % y'].map(op => <div key={op} style={{textAlign: 'center'}}>
            <div style={{fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.text}}>{op}</div>
            <div style={{width: 2, height: 30, background: C.dim, margin: '4px auto'}} />
            <div style={{fontFamily: MONO, fontSize: 24, color: C.text, border: `2px solid ${C.gold}`, borderRadius: 8, padding: '2px 10px'}}>{'y <> 0'}</div>
          </div>)}
        </div>
      </div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0408 Arrays (a constellation)
type Star = {n: string; x: number; y: number; g: string; on?: string[]};
const STARS: Star[] = [
  {n: 'array.Array', x: 1300, y: 420, g: 'arr'},
  {n: 'int.Int', x: 1060, y: 270, g: 'built'}, {n: 'map.Map', x: 1540, y: 270, g: 'built'},
  {n: 'Sorted', x: 1170, y: 560, g: 'sorted'}, {n: 'IntArraySorted', x: 1170, y: 610, g: 'sorted', on: ['map.MapSorted']}, {n: 'Init', x: 1170, y: 660, g: 'sorted'},
  {n: 'ArraySwap', x: 920, y: 560, g: 'swaps'}, {n: 'ArrayExchange', x: 920, y: 610, g: 'swaps', on: ['map.MapExchange']}, {n: 'ArrayPermut', x: 920, y: 660, g: 'swaps', on: ['map.MapPermut']}, {n: 'ArrayEq', x: 920, y: 710, g: 'swaps', on: ['map.MapEq']},
  {n: 'ArraySum', x: 1430, y: 560, g: 'sums', on: ['int.Sum']}, {n: 'NumOf', x: 1430, y: 610, g: 'sums', on: ['int.NumOf']}, {n: 'NumOfEq', x: 1430, y: 660, g: 'sums'}, {n: 'Inversions', x: 1430, y: 710, g: 'sums'},
  {n: 'ToList', x: 1680, y: 560, g: 'conv', on: ['list.List', 'list.Append']}, {n: 'ToSeq', x: 1680, y: 610, g: 'conv', on: ['seq.Seq']},
  {n: 'map.MapExchange', x: 920, y: 820, g: 'swaps'}, {n: 'map.MapPermut', x: 920, y: 870, g: 'swaps'}, {n: 'map.MapEq', x: 920, y: 920, g: 'swaps'},
  {n: 'map.MapSorted', x: 1170, y: 820, g: 'sorted'},
  {n: 'int.Sum', x: 1430, y: 820, g: 'sums'}, {n: 'int.NumOf', x: 1430, y: 870, g: 'sums'},
  {n: 'list.List', x: 1680, y: 820, g: 'conv'}, {n: 'list.Append', x: 1680, y: 870, g: 'conv'}, {n: 'seq.Seq', x: 1680, y: 920, g: 'conv'},
];
const FIELD = Array.from({length: 70}, (_, i) => ({x: 860 + ((i * 197) % 980), y: 230 + ((i * 131) % 760), r: 1 + (i % 3)}));
export const S0408: React.FC = () => {
  const S = useS();
  const st = (n: string) => STARS.find(s => s.n === n)!;
  const lit = (g: string) => (S.on(g) ? S.lin(g, 10) : 0);
  const isArrayMod = (s: Star) => !s.n.includes('.') ;
  const FR = [
    {k: 'read', c: 'a[i]', cap: 'read, index checked'},
    {k: 'write', c: 'a[i] <- e', cap: 'write, index checked'},
    {k: 'len', c: 'a.length', cap: 'length'},
    {k: 'make', c: 'make l v', cap: 'l cells, all v'},
  ];
  return (
    <>
      <H color={C.gold}>Arrays</H>
      {FR.map((f, i) => <In key={f.k} at={f.k} x={110} y={260 + i * 170} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
          <Code code={f.c} size={34} style={{minWidth: 300}} />
          <div style={{fontFamily: FONT, fontSize: 28, color: C.dim, fontStyle: 'italic', whiteSpace: 'nowrap'}}>{f.cap}</div>
        </div>
      </In>)}
      <Svg>
        <g opacity={S.lin('arr', 12)}>
          {FIELD.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={rgba('#ffffff', 0.25)} />)}
        </g>
        {/* links: each array module to array.Array; each to what it's built on */}
        {STARS.filter(s => isArrayMod(s)).map(s => <line key={s.n} x1={s.x} y1={s.y} x2={1300} y2={420} stroke={C.line} strokeWidth={2} opacity={0.3 + 0.5 * lit(s.g)} />)}
        {STARS.filter(s => s.on).flatMap(s => s.on!.map(o => {
          const k = STARS.filter(t => t.on && t.x === s.x).indexOf(s); // one colour and lane per module, so the links can be told apart
          const a = s.x + s.n.length * 7.2 + 8, b = st(o).x + o.length * 7.2 + 8, side = s.x + 118 + k * 8;
          return <path key={s.n + o} d={`M${a},${s.y} C${side},${s.y} ${side},${s.y + 30} ${side},${s.y + 60} L${side},${st(o).y - 40} C${side},${st(o).y - 10} ${side},${st(o).y} ${b},${st(o).y}`} fill="none" stroke={[C.gold, C.teal, C.violet][k]} strokeWidth={2.5} opacity={0.8 * lit(s.g)} />;
        }))}
        {['int.Int', 'map.Map'].map(n => <line key={n} x1={1300} y1={420} x2={st(n).x} y2={st(n).y} stroke={C.gold} strokeWidth={3} opacity={lit('built')} />)}
      </Svg>
      {STARS.map(s => {
        const main = s.n === 'array.Array';
        const o = main ? S.lin('arr', 12) : s.g === 'built' ? lit('built') : 0.3 * S.lin('arr', 12) + 0.7 * lit(s.g);
        return <div key={s.n} style={{position: 'absolute', left: s.x - 140, top: s.y - 18, width: 280, textAlign: 'center', opacity: o, color: C.text}}>
          <span style={{fontFamily: MONO, fontSize: main ? 32 : 24, fontWeight: 700, color: main ? C.gold : isArrayMod(s) ? C.text : C.slate, background: rgba(C.bg, 0.85), padding: '0 6px', borderRadius: 6,
            textShadow: main ? `0 0 16px ${rgba(C.gold, 0.8)}` : undefined}}>{s.n}</span>
        </div>;
      })}
      <Lb at="sorted" d={-4} x={860} y={980 - 30} s={24} c={C.dim} it>array.* modules in white; what they're built on in grey</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0501 Prove once, clone many (the floor, as a still callback)
export const S0501: React.FC = () => {
  const S = useS();
  const Plate: React.FC<{i: number; j: number; at: string; text: string; chips?: string[]; ill?: boolean; chipAt?: string}> = ({i, j, at, text, chips = [], ill, chipAt}) => {
    const c = tileAt(i, j);
    if (!S.on(at)) return null;
    return <div style={{position: 'absolute', left: c.x - 260, top: c.y - 50, width: 520, display: 'flex', justifyContent: 'center', opacity: S.lin(at, 12), color: C.text}}>
      <div style={{background: rgba(C.bg, 0.94), border: `2px ${ill ? 'dashed' : 'solid'} ${ill ? C.dim : W.proved}`, borderRadius: 12, padding: '8px 16px', textAlign: 'center'}}>
        <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{text}</div>
        {ill ? <div style={{fontFamily: FONT, fontSize: 24, fontStyle: 'italic', color: C.dim}}>illustration · not tried</div> : null}
        {chips.length ? <div style={{display: 'flex', gap: 10, justifyContent: 'center', marginTop: 6, opacity: chipAt ? S.lin(chipAt, 10) : 1}}>
          {chips.map(n => <GoalChip key={n} name={n} status="proved" size={24} />)}
        </div> : null}
      </div>
    </div>;
  };
  return (
    <>
      <PlainFloor o={0.55 * S.lin('one', 20)} />
      <Plate i={-4} j={-2} at="mul" text="int, ×" chips={['neutral', 'assoc']} chipAt="laws" />
      <Plate i={0} j={-2} at="add" text="int, +" chips={['neutral', 'assoc', 'G']} chipAt="laws" />
      <Plate i={4} j={-2} at="add" text="strings, concatenation" ill />
      <Plate i={-3} j={0} at="iface" text="Set ← ListSet" chips={['matches']} />
      <Plate i={2} j={0} at="lib" text="int.Power ← int.Exponentiation" chips={['cloned']} />
      <Plate i={5} j={0} at="lib" text="2×2 matrices" ill />
      <Lb at="one" d={10} x={660} y={150} w={600} s={34} c={C.text} wt={800} center style={{background: rgba(C.bg, 0.94), borderRadius: 12, padding: '6px 0'}}>Exp: proved once, two laws</Lb>
      {S.on('title') ? <div style={{position: 'absolute', left: 0, top: 790, width: 1920, height: 170, background: `linear-gradient(90deg, transparent, ${rgba(C.bg, 0.94)} 20%, ${rgba(C.bg, 0.94)} 80%, transparent)`,
        opacity: S.lin('title', 14), color: C.text, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: FONT, fontSize: 110, fontWeight: 800, color: C.text, transform: `translateY(${(1 - S.ease('title', 22)) * 30}px)`}}>Prove Once, <span style={{color: W.proved}}>Clone Many</span></div>
      </div> : null}
    </>
  );
};
