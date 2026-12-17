// Chapters 0 and 1: proved is not running; extract, compile, run.
import React from 'react';
import {linearGradient} from '@remotion/effects/linear-gradient';
import {C, FONT, MONO, In, T, H, Svg, rgba, useS, interpolate, CL} from '../kit';
import {Fx, Illus, GoalChip, W, B, Lb, M, Term, ChipAt, CC, Cmd, Bracelet, Mini, CHARMS, Rocket, Tx, plume, useBump, useSwing, lerp, clamp01, mix, DRV, OCA, WML, PAPER, INK} from './_shared';
import {PRINTED, MAX63_TEXT} from '../model';

// ================================================================ S0001 A rocket on its pad
const CHK = ['invariant holds at the start', 'invariant is preserved', 'array accesses in bounds', 'postcondition'];
export const S0001: React.FC = () => {
  const S = useS();
  const p = S.ease('ocaml', 56, 8), fill = S.lin('ocaml', 26, 20), fin = S.lin('drv', 12), wide = S.ease('second', 28);
  const k = lerp(1.08, 1, wide);
  const fx = lerp(640, 1060, p ** 1.4), fy = lerp(420, 345, p), rot = 40 * p ** 1.2, sc = lerp(1, 0.62, p);
  const R2 = [1400, 1580, 1760], TOP = [450, 420, 490];
  return (
    <>
      <H color={W.proved}>Proved is not the same as running</H>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${k})`, transformOrigin: '60px 980px', color: C.text}}>
        <Svg>
          <defs><linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b62b8" /><stop offset="1" stopColor="#182a56" /></linearGradient>
            <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a4bb8" /><stop offset="1" stopColor="#221d4a" /></linearGradient></defs>
          <rect x={450} y={290} width={790} height={380} rx={30} fill="url(#sky1)" opacity={fill * 0.9} />
          <rect x={450} y={290} width={790} height={380} rx={30} fill="none" stroke={C.slate} strokeWidth={4} strokeDasharray="4 14" strokeLinecap="round" opacity={0.9 * (1 - fill * 0.7)} />
          <Tx x={1130} y={630} s={40} c={C.dim} o={1 - fill}>running</Tx>
          <Tx x={550} y={352} s={52} c={OCA} wt={800} o={fill}>OCaml</Tx>
          {/* ground and pad 1 */}
          <rect x={60} y={952} width={1200} height={8} rx={4} fill="#4a557d" />
          <path d="M530,952 L560,918 H720 L750,952 Z" fill="#55618c" />
          <rect x={488} y={560} width={14} height={392} fill="#55618c" /><path d="M502,600 H556 M502,760 H556" stroke="#55618c" strokeWidth={9} />
          {p > 0 ? plume('M640,930 C640,760 690,640 884,548', clamp01(p * 1.05), 520, 30) : null}
          <g transform={`translate(${fx},${fy}) rotate(${rot}) scale(${sc})`}>
            <Rocket h={500} w={150} fin={fin} flame={clamp01(S.lin('ocaml', 6) * (1 - 0.3 * p))}>
              <g opacity={1 - clamp01(p * 4)}>
                <Tx x={-8} y={300} s={24} mono c="#1c2442" t="rotate(-90 -8 300)">let max_sum (a: array int)</Tx>
                <Tx x={30} y={300} s={24} mono c="#1c2442" t="rotate(-90 30 300)">(n: int) : (int, int)</Tx>
              </g>
              <Tx x={18} y={300} s={56} mono c="#1c2442" o={clamp01((p - 0.5) * 3)} t="rotate(-90 18 300)">max_sum</Tx>
            </Rocket>
          </g>
        </Svg>
        {S.on('sum') ? <Lb at="sum" out="ocaml" x={760} y={800} s={30} c={C.slate}>returns <M c={C.text}>(sum, max)</M></Lb> : null}
        <Lb at="drv" x={1090} y={540} s={34} c={DRV} wt={800}>driver</Lb>
        <Svg>{S.on('drv') ? <path d="M1080,562 Q1010,580 950,566" fill="none" stroke={DRV} strokeWidth={4} opacity={S.lin('drv', 12)} /> : null}</Svg>
        {/* inspection board */}
        <B x={60} y={540} w={400} h={390} style={{background: '#1a2243', border: '3px solid #55618c', borderRadius: 14, padding: '14px 16px'}}>
          <T s={27} w={800} c={C.slate} style={{marginBottom: 12}}>goals of <M>max_sum</M></T>
          {CHK.map((n, i) => <div key={n} style={{marginBottom: 14, color: C.text}}>
            <span style={{display: 'inline-flex', alignItems: 'center', gap: 12, color: C.text, fontFamily: FONT, fontSize: 25, whiteSpace: 'nowrap'}}><GoalChip name="" status="proved" from="pending" at={S.at('green', i * 5)} size={26} style={{gap: 0, paddingRight: 6}} />{n}</span>
          </div>)}
        </B>
        {/* the other side */}
        <div style={{opacity: wide, color: C.text}}>
          <Svg>
            <rect x={1320} y={290} width={530} height={380} rx={30} fill="url(#sky2)" opacity={0.9} />
            <rect x={1320} y={952} width={530} height={8} rx={4} fill="#4a557d" />
            <Tx x={1430} y={350} s={46} c={CHARMS[4].c} wt={800}>provers</Tx>
            {R2.map((x, i) => {
              const q = S.ease('second', 44, 16 + i * 16), y = lerp(770, TOP[i], q);
              return (
                <g key={x}>
                  <path d={`M${x - 46},952 l14,-22 h64 l14,22 Z`} fill="#55618c" />
                  {q > 0 ? plume(`M${x},930 L${x},${y + 170}`, 1, 600, 9) : null}
                  <g transform={`translate(${x},${y})`}><Rocket h={150} w={42} fin={1} flame={q > 0 && q < 1 ? 1 : 0} /></g>
                  <rect x={x - 58} y={y - 40} width={116} height={46} rx={8} fill={C.panel2} stroke={C.slate} strokeWidth={2.5} /><Tx x={x} y={y - 8} s={26} mono>{`goal ${i + 1}`}</Tx>
                </g>
              );
            })}
          </Svg>
        </div>
      </div>
      <Illus x={1660} y={985} />
    </>
  );
};

// ================================================================ S0002 Title: a charm bracelet
export const S0002: React.FC = () => {
  const S = useS();
  const sw = useSwing();
  const ks = CHARMS.map(c => c.k);
  return (
    <>
      <In at={0} x={0} y={120} w={1920} from="down"><T s={118} w={800} center lh={1}>Proved, Then Compiled</T></In>
      <In at={0} d={8} x={0} y={254} w={1920} from="fade"><T s={36} w={600} center c={C.dim}>from a proved WhyML program to running OCaml, and the drivers on both sides</T></In>
      <Svg><Bracelet x0={190} x1={1730} y={380} sag={70} scale={1.75} draw={S.ease(0, 40, 10)} drop={ks.map(k => S.sp(k))} swing={ks.map(k => sw(k, 16, 46, 4))} /></Svg>
      {CHARMS.map((c, i) => <Lb key={c.k} at={c.k} d={16} x={190 + 1540 * (0.1 + i * 0.2) - 180} y={740} w={360} s={34} wt={800} center c={c.c}>{c.label}</Lb>)}
      <In at={0} d={20} x={100} y={930} from="fade">
        <div style={{display: 'flex', gap: 22, color: C.text}}>
          <GoalChip name="proved" status="proved" size={26} /><GoalChip name="unknown or obsolete" status="unknown" size={26} /><GoalChip name="invalid" status="invalid" size={26} /><GoalChip name="timeout" status="timeout" size={26} />
        </div>
      </In>
    </>
  );
};

// ================================================================ S0101 A cookie press with an interchangeable disc
const PX = 1500;
export const S0101: React.FC = () => {
  const S = useS();
  const slide = S.ease('drv', 24, 4), press = S.ease('out', 26), drop = S.ease('out', 18, 20);
  const sT = S.f - S.at('swap');
  const swap = interpolate(sT, [0, 20, 66, 84], [0, 1, 1, 0], CL);
  const edge = (x: number, c: string, t?: string) => (
    <g transform={`translate(${x},706)`}><path d="M-130,0 v18 a130,24 0 0 0 260,0 v-18 Z" fill={mix(c === DRV ? DRV : '#8b96b8', '#4a3a1c', 0.35)} /><ellipse rx={130} ry={24} fill={c} stroke="#5d4a22" strokeWidth={3} />
      {t ? <Tx x={0} y={11} s={26} mono c={INK}>{t}</Tx> : null}</g>
  );
  return (
    <>
      <H color={CHARMS[0].c}>One command</H>
      <Mini i={0} />
      <Cmd x={100} y={236} s={30} at="cmd" text="why3 extract -D ocaml64 maxsum.mlw -o max_sum.ml" marks={[{s: '-D ocaml64', at: 'drv'}, {s: 'maxsum.mlw', at: 'drv', d: 45, c: WML}, {s: '-o max_sum.ml', at: 'out', c: OCA}]} />
      <Lb at="drv" d={10} x={104} y={330} s={26} c={C.dim}>long form: <M c={DRV}>--driver=&lt;driver&gt;</M></Lb>
      {/* the disc, face on */}
      <In at="drv" x={100} y={420} w={460} h={460} from="pop">
        <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: `radial-gradient(circle at 35% 30%, #f3dfb4, ${DRV} 60%, #b8975a)`, border: '8px solid #8f713c', color: INK}} />
        <B x={0} y={54} w={460} style={{textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 40, color: INK}}>ocaml64</B>
        {['array → array', '+ → Z.add', 'int → Z.t'].map((m, i) => (
          <B key={m} x={90} y={136 + i * 74} w={280} h={56} o={0.25 + 0.75 * S.lin('maps', 10, i * 14)} style={{borderRadius: 28, background: '#1a1f38', color: C.text, textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 600, lineHeight: '56px'}}>{m}</B>
        ))}
        <B x={150} y={368} w={160} o={S.lin('bits', 8)} style={{textAlign: 'center', fontWeight: 800, fontSize: 30, color: '#fff', background: '#7a4d1a', borderRadius: 12, lineHeight: '44px', transform: `scale(${0.7 + 0.3 * S.sp('bits')})`}}>64-bit</B>
      </In>
      <Term at="cmd" d={10} x={620} y={390} w={600} word="extraction" s={28}>translating a WhyML program into another language, specifications left out</Term>
      <Term at="drv" d={30} x={620} y={530} w={600} c={DRV} word="driver" s={28}>a file of rules saying how each symbol is printed for one target</Term>
      {/* the press */}
      <Svg>
        <defs><clipPath id="barrel"><rect x={PX - 108} y={360} width={216} height={296} rx={10} /></clipPath></defs>
        {S.on('drv') ? <path d="M560,700 C760,760 1080,770 1330,712" fill="none" stroke={DRV} strokeWidth={4} strokeDasharray="4 12" strokeLinecap="round" opacity={0.7 * S.lin('drv', 14, 10)} /> : null}
        <g opacity={S.lin(0, 14)}>
          <rect x={PX - 13} y={236 + press * 90} width={26} height={170} fill="#9aa6cc" />
          <rect x={PX - 86} y={214 + press * 90} width={172} height={30} rx={15} fill={CHARMS[0].c} />
          <rect x={PX - 120} y={350} width={240} height={316} rx={18} fill="#2a3560" stroke="#9aa6cc" strokeWidth={5} />
          <g clipPath="url(#barrel)"><rect x={PX - 108} y={392 + press * 90} width={216} height={300} fill="#e9d2a2" /></g>
          <rect x={PX - 100} y={382 + press * 90} width={200} height={16} rx={6} fill="#9aa6cc" />
          <Tx x={PX} y={560 + press * 34} s={30} mono c={INK}>maxsum.mlw</Tx>
        </g>
        {swap > 0.02 ? <g>{edge(PX + lerp(0, -24, 0), '#8b96b8')}<Tx x={PX + 64} y={698} s={24} c={C.bg} o={0}>x</Tx></g> : null}
        <g opacity={S.lin('drv', 8)}>{edge(lerp(1130, PX, slide) - swap * 150, DRV, 'ocaml64')}</g>
        <path d={`M${PX - 138},668 h276 v12 h-276 Z`} fill="#9aa6cc" opacity={S.lin(0, 14)} />
        {press > 0.2 ? <rect x={PX - 34} y={724} width={68} height={lerp(0, 130, press)} rx={20} fill="#e9d2a2" opacity={1 - drop} /> : null}
        <rect x={PX - 220} y={940} width={440} height={16} rx={8} fill="#9aa6cc" opacity={S.lin('out', 10)} />
        {drop > 0 ? (
          <g transform={`translate(${PX},${lerp(770, 880, drop)})`} opacity={clamp01(drop * 3)}>
            {Array.from({length: 10}, (_, i) => <circle key={i} cx={74 * Math.cos(i * Math.PI / 5)} cy={40 * Math.sin(i * Math.PI / 5)} r={24} fill="#d9a95f" />)}
            <ellipse rx={82} ry={46} fill="#e9bf78" /><Tx x={0} y={11} s={32} c="#6a3a08" wt={800}>OCaml</Tx>
          </g>
        ) : null}
      </Svg>
      <Lb at="out" d={10} x={PX - 220} y={962} w={440} center mono s={28} c={OCA} wt={700}>max_sum.ml</Lb>
      {swap > 0.02 ? <B x={PX + 148} y={690} o={swap} style={{fontSize: 26, fontWeight: 700, color: C.slate, width: 190}}>another language</B> : null}
      <Illus x={1660} y={236} />
    </>
  );
};

// ================================================================ S0102 Lights out: luminous paint
const MS = `let max_sum (a: array int) (n: int) : (int, int)
  requires { n = length a }
  requires { forall i. 0 <= i < n -> a[i] >= 0 }
  returns  { sum, max -> sum <= n * max }
= let sum = ref 0 in
  let max = ref 0 in
  for i = 0 to n - 1 do
    invariant { !sum <= i * !max }
    if !max < a[i] then max := a[i];
    sum := !sum + a[i]
  done;
  !sum, !max`;
export const S0102: React.FC = () => {
  const S = useS();
  const dark = S.ease('dark', 26), s = 28, L = s * 1.38;
  const spec = new Set([1, 2, 3, 7]);
  const glow = '#a8ffc4';
  const ln = MS.split('\n');
  let n = 0;
  const lum = (t: string, i: number) => {
    if (i > 0) return t;
    return t.split(/\b(int)\b/).map((x, k) => {
      if (x !== 'int') return <span key={k}>{x}</span>;
      const j = n++;
      const pulse = S.on('math') && !S.on('zt', j * 9) ? 0.55 + 0.45 * Math.cos(S.f / 4) : 0;
      const z = S.lin('zt', 8, j * 9);
      return <span key={k} style={{color: z > 0.5 ? OCA : pulse ? mix(glow, W.unknown, 0.5 + pulse / 2) : undefined, fontWeight: 800, display: 'inline-block', width: 3 * s * 0.6, transform: `rotateX(${z > 0 && z < 1 ? z * 180 : 0}deg)`}}>{z > 0.5 ? 'Z.t' : 'int'}</span>;
    });
  };
  return (
    <>
      <div style={{position: 'absolute', inset: -200, background: '#02040a', opacity: 0.86 * dark}} />
      <H color={CHARMS[0].c}>What comes out</H>
      <div style={{opacity: 1 - dark, color: C.text}}><CC x={100} y={236} s={s} code={MS} tab="WhyML" name="maxsum.mlw" /></div>
      {dark > 0 ? (
        <B x={100} y={276} w={48 * s * 0.6 + 58} h={12 * L + 40} o={dark} style={{borderRadius: 16, border: `2px solid ${rgba(glow, 0.25)}`, background: '#050a10', padding: '18px 26px'}}>
          <div style={{fontFamily: MONO, fontSize: s, lineHeight: 1.38, whiteSpace: 'pre', color: glow, textShadow: `0 0 14px ${rgba('#58ff94', 0.75)}`, fontWeight: 600}}>
            {ln.map((t, i) => <div key={i} style={{height: L, color: glow, opacity: spec.has(i) ? 0.75 * (1 - S.lin('dark', 24, 10)) : 1}}>{spec.has(i) ? <span style={{color: '#8a90a8', textShadow: 'none'}}>{t}</span> : lum(t, i)}</div>)}
          </div>
        </B>
      ) : null}
      <Lb at="norun" x={120} y={830} s={34} wt={700} c={glow}>no contract checks in the extracted code</Lb>
      <Lb at="norun" d={14} x={120} y={882} s={28} c={C.dim} wt={500}>correct because it was proved, not because it is tested while it runs</Lb>
      <Lb at="math" x={1030} y={320} w={760} s={34} wt={700}><M c={W.unknown}>int</M> in Why3: a mathematical integer, with no upper bound</Lb>
      <Lb at="zt" d={8} x={1030} y={450} s={50} wt={800} mono><span style={{color: W.unknown}}>int</span><span style={{color: C.dim}}> → </span><span style={{color: OCA}}>Z.t</span></Lb>
      <Term at="zarith" x={1030} y={548} w={760} word="ZArith" c={OCA} s={30}>OCaml's library of arbitrary-precision integers</Term>
      <CC at="zt" d={40} x={1030} y={690} s={28} tab="OCaml" name="its shape" code={'max_sum :\n  Z.t array -> Z.t -> Z.t * Z.t'} lang="ocaml" />
      <Illus at="zt" d={46} x={1030} y={860} />
    </>
  );
};

// ================================================================ S0103 A two-piece flute
const MAIN = `let a = Array.map Z.of_int [| 9; 5; 0; 2; 7; 3; 2; 1; 10; 6 |]
let s, m = Max_sum.max_sum a (Z.of_int 10)
let () = Format.printf "sum=%s, max=%s@." (Z.to_string s) (Z.to_string m)`;
export const S0103: React.FC = () => {
  const S = useS();
  const fit = S.ease('build', 30, 6), run = S.ease('run', 34, 8);
  const FY = 700, J = 760;
  const key = (x: number, r = 17) => <g key={x}><circle cx={x} cy={FY - 6} r={r} fill="#eef2ff" stroke="#6f7ba6" strokeWidth={4} /><circle cx={x} cy={FY - 6} r={r * 0.45} fill="#aab4d6" /></g>;
  const nt = run; // the note's flight
  const nx = lerp(1770, 1320, nt), ny = lerp(FY - 10, 880, nt) - Math.sin(Math.PI * nt) * 130;
  return (
    <>
      <H color={CHARMS[0].c}>Calling it from OCaml</H>
      <CC at="main" x={100} y={226} s={28} code={MAIN} lang="ocaml" tab="OCaml" name="main.ml" tag="copied from the source"
        marks={[{s: 'Z.of_int', at: 'ofint'}, {s: 'Max_sum.max_sum', at: 'call', c: OCA}, {s: '(Z.of_int 10)', at: 'ten'}, {s: 'Z.to_string', at: 'print', c: C.teal}, {s: 'Z.to_string', n: 1, at: 'print', c: C.teal}]} />
      <Lb at="call" d={10} x={1440} y={316} w={400} s={26} c={C.dim} wt={500}>the file <M c={OCA}>max_sum.ml</M> is the module <M c={OCA}>Max_sum</M></Lb>
      <Cmd at="build" d={14} x={100} y={464} s={30} text="ocamlbuild -pkg zarith main.native" marks={[{s: '-pkg zarith', at: 'pkg'}]} />
      <Lb at="any" x={810} y={486} s={28} c={C.slate}>any OCaml build will do, with ZArith linked</Lb>
      <Svg>
        <defs><linearGradient id="silver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2f5ff" /><stop offset="0.5" stopColor="#b9c3e0" /><stop offset="1" stopColor="#7e8ab2" /></linearGradient></defs>
        <g opacity={S.lin('main', 14)}>
          {/* body */}
          <rect x={J} y={FY - 46} width={1010} height={92} rx={14} fill="url(#silver)" />
          <rect x={J + 996} y={FY - 52} width={20} height={104} rx={6} fill="#9aa6cc" />
          {[1290, 1345, 1400, 1480, 1535, 1590, 1660].map(x => key(x))}
          {/* head joint: the tenon slides in and turns home */}
          <g transform={`translate(${lerp(0, 190, fit)},0)`}>
            <rect x={570} y={FY - 36} width={70} height={72} rx={6} fill="#8f9bc4" opacity={1 - fit} />
            <rect x={70} y={FY - 46} width={500} height={92} rx={20} fill="url(#silver)" />
            <ellipse cx={200} cy={FY - 14 + Math.sin(Math.PI * fit) * 16} rx={44} ry={20} fill="#e9eeff" stroke="#6f7ba6" strokeWidth={4} /><ellipse cx={200} cy={FY - 14 + Math.sin(Math.PI * fit) * 16} rx={17} ry={10} fill="#27304f" />
            <Tx x={400} y={FY + 13} s={38} mono c="#1c2442">max_sum.ml</Tx>
          </g>
          <Tx x={1030} y={FY + 14} s={40} mono c="#1c2442" o={1 - S.lin('run', 8)}>main.ml</Tx>
          <Tx x={1030} y={FY + 14} s={40} mono c="#7a3a05" o={S.lin('run', 8, 8)}>main.native</Tx>
        </g>
        {fit > 0.9 ? <rect x={J - 18} y={FY - 56} width={36} height={112} rx={8} fill={DRV} stroke="#8f713c" strokeWidth={4} opacity={clamp01((fit - 0.9) * 10)} /> : null}
        {S.on('pkg') ? <path d={`M${J},${FY + 60} v46`} stroke={DRV} strokeWidth={4} opacity={S.lin('pkg', 8)} /> : null}
        {S.on('run', 6) && nt < 1 ? <g transform={`translate(${nx},${ny})`} opacity={1 - clamp01((nt - 0.85) * 6)}><ellipse rx={24} ry={17} fill={C.gold} transform="rotate(-20)" /><path d="M21,-6 V-92 Q52,-74 46,-38" fill="none" stroke={C.gold} strokeWidth={8} /></g> : null}
      </Svg>
      <Lb at="pkg" x={J - 220} y={FY + 108} w={440} center mono s={30} c={DRV} wt={700}>-pkg zarith</Lb>
      <CC at="run" d={34} x={1150} y={830} s={40} code={PRINTED} lang="plain" name="prints" from="pop" />
      <Illus at="run" d={40} x={1600} y={900} t="computed" />
      <Illus x={100} y={FY + 220} at="main" />
    </>
  );
};

// ================================================================ S0104 Open water and a pool lane
const LN = {top: 270, bot: 850};
export const S0104: React.FC = () => {
  const S = useS();
  const lane = (cx: number, t: number, hw0 = 330, hw1 = 62, top = LN.top) => { const q = t ** 0.8; return {x: cx, y: lerp(LN.bot, top, q), hw: lerp(hw0, hw1, q)}; };
  const flow = (S.f / 90) % 1;
  const floats = (cx: number, hw1: number, top: number, fade: boolean, c: string, mv: boolean) => [-1, 1].map(sd => Array.from({length: 17}, (_, i) => {
    const t = (i + (mv ? 1 - flow : 0.5)) / 17, p = lane(cx, t, 330, hw1, top), r = lerp(15, 4, t);
    return <ellipse key={`${sd}${i}`} cx={p.x + sd * p.hw} cy={p.y} rx={r} ry={r * 0.62} fill={i % 2 ? c : '#f3f6ff'} opacity={fade ? clamp01(1.15 - t * 1.35) : 1} />;
  }));
  const WT = 400, RC = 1400, LC = 480;
  const stops = [0.2, 0.46, 0.74];
  const gap = 34;
  const st = S.f - S.at('step');
  const swim = interpolate(st, [0, gap * 0.8, gap, gap * 1.8, gap * 2, gap * 2.8], [0.1, stops[0], stops[0], stops[1], stops[1], stops[2]], CL);
  const sw = lane(RC, swim, 330, 190, WT), ss = lerp(1.15, 0.7, swim), arm = S.on('step') && st < gap * 2.8 ? Math.sin(S.f / 3) : 0.4;
  return (
    <>
      <H color={CHARMS[0].c}>Native integers instead</H>
      {/* open water: a gradient with no far wall */}
      <div style={{position: 'absolute', left: 130, top: LN.top, width: 700, height: LN.bot - LN.top, clipPath: 'polygon(50% 0, 50% 0, 100% 100%, 0 100%)', WebkitClipPath: 'polygon(41% 0, 59% 0, 97% 100%, 3% 100%)', color: C.text}}>
        <Fx x={0} y={0} w={700} h={LN.bot - LN.top} effects={S.on('zlane') ? [linearGradient({start: [0.5, 1], end: [0.5, 0.04], startColor: '#3bb6ee', endColor: 'rgba(59,182,238,0)'})] : []}>
          <div style={{position: 'absolute', inset: 0, background: '#3bb6ee'}} />
        </Fx>
      </div>
      <Svg>
        <g opacity={S.lin('zlane', 12)}>{floats(LC, 62, LN.top, true, C.teal, true)}</g>
        <g opacity={S.lin('nlane', 12)}>
          <path d={`M${RC - 330},${LN.bot} L${RC - 190},${WT} H${RC + 190} L${RC + 330},${LN.bot} Z`} fill="#1f6fa8" />
          {[0.25, 0.5, 0.75].map(t => { const p = lane(RC, t, 330, 190, WT); return <path key={t} d={`M${p.x - p.hw},${p.y} q${p.hw / 2},8 ${p.hw},0 t${p.hw},0`} fill="none" stroke="#7cc4ee" strokeWidth={2.5} opacity={0.5} />; })}
          {floats(RC, 190, WT, false, C.red, false)}
        </g>
        {S.on('wall') ? <g opacity={S.lin('wall', 8)}><rect x={RC - 340} y={WT - 124 + (1 - S.sp('wall')) * 40} width={680} height={126} rx={8} fill="#c9d1e6" stroke="#8792b8" strokeWidth={5} />
          <Tx x={RC} y={WT - 72} s={34} mono c="#1c2442">{`max ${MAX63_TEXT}`}</Tx><Tx x={RC} y={WT - 24} s={34} mono c="#1c2442">(2⁶² − 1)</Tx></g> : null}
        {S.on('step') ? stops.map((t, i) => { const p = lane(RC, t, 330, 190, WT); return <g key={t} opacity={S.lin('step', 8)}><circle cx={p.x + 10} cy={p.y - 20} r={lerp(17, 11, t)} fill={C.gold} stroke="#7a5a10" strokeWidth={3} /></g>; }) : null}
        {S.on('nlane') ? (
          <g transform={`translate(${sw.x - sw.hw * 0.5},${sw.y - 34}) scale(${ss})`} opacity={S.lin('nlane', 10)}>
            <ellipse cx={0} cy={46} rx={24} ry={44} fill="#f0b48a" /><path d={`M-18,24 L-52,${4 - arm * 34} M18,24 L52,${4 + arm * 34}`} stroke="#f0b48a" strokeWidth={15} strokeLinecap="round" />
            <circle cx={0} cy={-8} r={22} fill={C.red} /><path d="M-30,78 q30,14 60,0" stroke="#dff3ff" strokeWidth={6} fill="none" />
          </g>
        ) : null}
      </Svg>
      {stops.map((t, i) => { const p = lane(RC, t, 330, 190, WT); return <ChipAt key={t} at="step" d={i * gap + 6} x={RC + 38} y={p.y - 48} name="stays in range" status="proved" from="unknown" flip={S.at('step', i * gap + 26)} size={lerp(27, 24, t)} style={{background: '#14324a'}} />; })}
      <Lb at="zlane" x={130} y={872} w={700} center mono s={34} c={OCA} wt={700}>int → Z.t <span style={{fontFamily: FONT, color: C.slate}}>(ZArith)</span></Lb>
      <Lb at="nlane" x={1000} y={866} w={800} center mono s={30} c={OCA} wt={700}><div>mach.int.Int63 → OCaml int</div><div>mach.array.Array63 → OCaml array</div></Lb>
      <Lb at="trade" x={130} y={952} w={700} center s={36} wt={800} c={C.teal}>exact · slower</Lb>
      <Lb at="fast" x={1000} y={952} w={800} center s={36} wt={800} c={C.gold}>fast · more goals to prove</Lb>
      <Illus x={860} y={560} />
    </>
  );
};
