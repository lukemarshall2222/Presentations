// Scenes for section 1: A secret number (S1-1 … S1-4)
import React from 'react';
import {lightLeak} from '@remotion/effects/light-leak';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow, Ring, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom} from '../rustkit';
import {R, monoStack} from '../palette';
import {Fx, Illus} from '../fx';
import {Lab, Cap, Rs, Val, Fork, ForkTag, ToolRoll, RingBox, Strike, txt, lerp, clamp01, mix, WOOD} from '../motifs';

const SECRET = `use rand::Rng;

let secret_number = rand::thread_rng().gen_range(1..=100);`;

// ---------------------------------------------------------------- S1-1 Pick a secret
export const F03: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 32;
  const g = rustGeom(X, Y, s);
  const GX = 160, GY = 500, GW = 440, GH = 92;
  const seeded = S.ease('11.76s', 14, 16);
  const seedP = S.ease('11.76s', 18);
  const thread = S.ease('8.48s', 22);
  const shiver = S.on('17.92s') ? 1 - S.lin('17.92s', 34, 4) : 0;
  return (
    <>
      <H at="1.44s" color={C.gold}>Pick a secret</H>
      <RustCard x={X} y={Y} s={s} at="1.44s" code={SECRET}
        hl={[{line: 2, at: '4.16s', from: 20, to: 38, color: C.teal}, {line: 2, at: '14.00s', from: 38, to: 57, color: C.gold}]} />
      {/* the generator on its thread, seeded by the OS */}
      <Svg>
        <Arrow x1={g.colX(29)} y1={g.lineTop(2) + g.lh + 4} x2={GX + GW / 2 + 60} y2={GY - 6} at="7.04s" color={C.teal} w={4} bend={20} />
        {thread > 0 ? <>
          <line x1={110} y1={GY + GH + 18} x2={lerp(110, 930, thread)} y2={GY + GH + 18} stroke={C.teal} strokeWidth={4} strokeLinecap="round" />
          <circle cx={110} cy={GY + GH + 18} r={9} fill={C.teal} />
          {thread > 0.98 ? <circle cx={930} cy={GY + GH + 18} r={9} fill={C.teal} /> : null}
        </> : null}
        {S.on('11.76s') && seedP < 1 ? (() => {
          const t = seedP; const x = lerp(720, GX + GW - 60, t), y = GY + 20 - 70 * Math.sin(Math.PI * t) + 20 * t;
          return <ellipse cx={x} cy={y} rx={11} ry={8} fill={C.gold} />;
        })() : null}
        <Arrow x1={g.colX(47)} y1={g.lineTop(2) + g.lh + 4} x2={1210} y2={GY - 6} at="15.04s" color={C.gold} w={4} bend={-16} />
      </Svg>
      <In at="7.04s" x={GX} y={GY} w={GW} h={GH} from="pop">
        <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 16, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.12 + 0.18 * seeded), boxShadow: seeded ? `0 0 ${30 * seeded}px ${rgba(C.teal, 0.6 * seeded)}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.text)}}>
          a random number generator
        </div>
      </In>
      <Lab x={700} y={GY + GH + 32} s={28} c={C.teal} o={S.ease('8.48s', 14, 10)}>this thread</Lab>
      <Illus x={640} y={GY + GH + 82} t="illustration" at="8.48s" d={10} />
      <In at="11.76s" x={680} y={GY - 4} w={250} h={78} from="right">
        <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 14, border: `2.5px solid ${C.slate}`, background: rgba(C.slate, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 700, C.slate)}}>operating system</div>
      </In>
      <Cap at="11.76s" d={16} x={GX} y={GY + GH + 32} s={28} c={C.teal}>seeded by the operating system</Cap>
      {/* the range, the fork, the secret */}
      <In at="15.04s" x={1000} y={GY} w={430} h={130} from="up">
        <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 16, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.1), padding: '14px 22px'}}>
          <div style={{...txt(30, 700, C.text)}}>a number in the range</div>
          <div style={{...txt(40, 700, C.gold, true), marginTop: 6}}>1 to 100</div>
        </div>
      </In>
      {S.on('17.92s') ? <Fork x={1500} y={lerp(560, 470, S.ease('17.92s', 12))} sc={0.88} o={S.ease('17.92s', 10)} shiver={shiver} f={S.f} /> : null}
      {S.on('17.92s') ? <Illus x={1640} y={440} t="illustration" /> : null}
      {S.on('18.96s') ? <ForkTag x={1468} y={lerp(830, 866, S.ease('18.96s', 14))} v="?" o={S.ease('18.96s', 12)} /> : null}
      {/* the rand 0.10 aside */}
      <Cap at="20.80s" x={100} y={742} s={28} c={C.dim}>this is rand 0.8, as Cargo.toml says. In rand 0.10:</Cap>
      <RustCard x={100} y={800} s={28} at="30.32s" type="30.32s" typeDur={60} border={C.slate} code={'use rand::RngExt;\nrand::rng().random_range(1..=100)'} />
    </>
  );
};

// ---------------------------------------------------------------- S1-2 A trait brings methods
const MSG = `error[E0599]: no method named \`gen_range\` found for struct \`ThreadRng\`
  in the current scope
  = help: items from traits can only be used if the trait is in scope
help: trait \`Rng\` which provides \`gen_range\` is implemented but not in scope;
  perhaps you want to import it
  1 + use rand::Rng;`;
const MSG_L = MSG.split('\n');
export const F04: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 30;
  const g = rustGeom(X, Y, s);
  const MX = 100, MY = 512, ms = 24;
  const m = msgGeom(MX, MY, ms);
  const BX = 1296, BYb = 610, RX = 1312, RW = 520, RH = 250;
  const RY = BYb - RH - 70;
  // the roll: open on "describes", closed on "Leave", open again after the fix lands
  const open = S.on('29.04s') ? S.ease('29.04s', 16, 18) : S.on('17.36s') ? 1 - S.ease('17.36s', 16) : S.ease('6.08s', 20);
  // the use line: dimmed and struck from "Leave" until the fix lands
  const fixP = S.ease('29.04s', 18);
  const gone = S.on('17.36s') ? S.lin('17.36s', 10) * (1 - S.lin('29.04s', 8, 16)) : 0;
  const scope = S.ease('12.80s', 14);
  const l0 = MSG_L[0];
  const u0 = l0.indexOf('no method');
  const l5 = MSG_L[5];
  const c5 = l5.indexOf('1 +');
  return (
    <>
      <H at="0.40s" color={C.teal}>A trait brings methods</H>
      <RustCard x={X} y={Y} s={s} at={0} code={SECRET} hl={[{line: 0, at: '0.40s', color: C.violet}]}>
        {S.on('2.96s') ? <div style={{position: 'absolute', left: g.colX(39) - X, top: g.lineTop(2) - Y + g.lh - 6, width: (g.colX(48) - g.colX(39)) * S.ease('2.96s', 10), height: 4, borderRadius: 2, background: C.blue}} /> : null}
        {gone > 0 ? <div style={{position: 'absolute', left: 8, right: 8, top: g.lineTop(0) - Y, height: g.lh, background: rgba(R.code, 0.72 * gone)}} /> : null}
      </RustCard>
      {gone > 0 ? <div style={{position: 'absolute', left: g.colX(0) - 6, top: g.lineY(0) - 2, width: (g.colX(14) - g.colX(0) + 12) * clamp01(gone * 1.4), height: 4, background: C.red, opacity: gone}} /> : null}
      {/* bench and tool roll */}
      <Svg>
        <rect x={BX} y={BYb} width={556} height={30} rx={6} fill={rgba(WOOD, 0.5)} stroke={mix(rgba(WOOD, 0.9), C.green, scope)} strokeWidth={2 + 2 * scope} />
        {scope > 0 ? <rect x={BX - 8} y={BYb - 8} width={572} height={46} rx={10} fill="none" stroke={rgba(C.green, 0.5 * scope)} strokeWidth={3} /> : null}
      </Svg>
      {scope > 0 ? <Lab x={BX + 14} y={BYb + 1} s={22} c={C.green} o={scope} wt={800}>in scope</Lab> : null}
      {S.on('3.36s') ? <ToolRoll x={RX} y={RY} w={RW} h={RH} open={open} o={S.ease('3.36s', 12)} /> : null}
      {S.on('3.36s') ? <Illus x={BX + 420} y={BYb + 44} t="illustration" /> : null}
      {/* types that share the methods (sketch) */}
      {S.on('7.92s') ? <>
        <Svg>
          <line x1={1420} y1={700} x2={1430} y2={BYb + 32} stroke={rgba(C.slate, 0.8)} strokeWidth={2.5} opacity={S.ease('7.92s', 14, 6)} />
          <line x1={1690} y1={700} x2={1680} y2={BYb + 32} stroke={rgba(C.slate, 0.8)} strokeWidth={2.5} opacity={S.ease('7.92s', 14, 10)} />
        </Svg>
        <In at="7.92s" x={1320} y={700} w={200} from="up"><div style={{textAlign: 'center', padding: '8px 0', borderRadius: 999, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.12), ...txt(26, 700, C.slate)}}>one type</div></In>
        <In at="7.92s" d={4} x={1570} y={700} w={240} from="up"><div style={{textAlign: 'center', padding: '8px 0', borderRadius: 999, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.12), ...txt(26, 700, C.slate)}}>another type</div></In>
        <Illus x={1320} y={770} t="sketch" />
        <Cap at="7.92s" d={10} x={1320} y={818} s={28} c={C.dim} w={540}>methods different types can share</Cap>
      </> : null}
      {/* use brings them in */}
      <Svg><Arrow x1={g.colX(14) + 16} y1={g.lineY(0)} x2={RX - 12} y2={RY + 40} at="14.16s" out="17.36s" color={C.violet} w={4} bend={-14} /></Svg>
      <Cap at="14.16s" d={8} out="17.36s" x={700} y={448} s={32} c={C.violet}>⇒ its methods can be called</Cap>
      {/* the compiler, without the use line */}
      <Lab x={MX} y={MY - 44} s={24} c={C.dim} o={S.ease('19.12s', 10)}>without the use line · cargo build, trimmed</Lab>
      <CompilerMessage x={MX} y={MY} s={ms} at="19.12s" text={MSG}>
        {S.on('19.12s') ? <div style={{position: 'absolute', left: m.colX(c5) - MX - 2, top: m.lineTop(5) - MY, height: m.lh, lineHeight: `${m.lh}px`, background: R.term, ...txt(ms, 700, C.green, true), whiteSpace: 'pre', opacity: S.lin('19.12s', 6, 15)}}>{l5.slice(c5)}</div> : null}
        {S.on('19.84s') ? <div style={{position: 'absolute', left: m.colX(u0) - MX, top: m.lineTop(0) - MY + m.lh - 5, width: (m.colX(l0.length) - m.colX(u0)) * S.ease('19.84s', 14), height: 4, borderRadius: 2, background: C.red}} /> : null}
        {S.on('22.56s') ? <div style={{position: 'absolute', left: 8, right: 8, top: m.lineTop(2) - MY, height: m.lh, borderRadius: 6, background: rgba(C.blue, 0.2 * S.ease('22.56s', 10)), borderLeft: `4px solid ${C.blue}`}} /> : null}
        {S.on('27.64s') ? <div style={{position: 'absolute', left: 8, right: 8, top: m.lineTop(3) - MY, height: 2 * m.lh, borderRadius: 6, background: rgba(C.green, 0.13 * S.ease('27.64s', 10)), borderLeft: `4px solid ${C.green}`}} /> : null}
      </CompilerMessage>
      {/* the fix flies up into the first line */}
      {S.on('29.04s') && fixP < 1 ? (
        <div style={{position: 'absolute', left: lerp(m.colX(c5 + 4), g.colX(0), fixP), top: lerp(m.lineTop(5) + 2, g.lineTop(0) + 4, fixP), ...txt(lerp(ms, s, fixP), 700, C.green, true), whiteSpace: 'pre', textShadow: `0 0 14px ${rgba(C.green, 0.7)}`}}>use rand::Rng;</div>
      ) : null}
      {S.on('29.04s') && fixP >= 1 ? <RingBox x={g.colX(0) - 8} y={g.lineTop(0)} w={g.colX(14) - g.colX(0) + 16} h={g.lh} at="29.04s" d={18} color={C.green} hold={false} /> : null}
      <Cap at="35.68s" x={100} y={812} s={34} c={C.text}>when a crate's examples bring a trait in, do the same</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S1-3 Your turn: does the range include 100?
const KX = 140, KW = 1640, N = 100;
const kx = (i: number) => KX + (i - 1) * (KW / N);
const Keys: React.FC<{y: number; h: number; lit: number; cols: (i: number) => {fill: string; dy?: number; o?: number; stroke?: string; sw?: number}}> = ({y, h, lit, cols}) => (
  <Svg>
    {Array.from({length: N}, (_, k) => k + 1).map(i => {
      const c = cols(i);
      const on = (i - 1) / (N - 1) <= lit;
      return <rect key={i} x={kx(i) + 1} y={y + (c.dy ?? 0)} width={KW / N - 3} height={h} rx={3} fill={on ? c.fill : rgba('#e9e4d6', 0.16)} stroke={c.stroke ?? 'none'} strokeWidth={c.sw ?? 0} opacity={c.o ?? 1} />;
    })}
  </Svg>
);
export const F05: React.FC = () => {
  const S = useS();
  // the '=' of ..= : falls on "drop", rises back on "equals"
  const fall = S.ease('7.12s', 26), rise = S.ease('23.64s', 20);
  const eqY = S.on('23.64s') ? lerp(820, 0, rise) : lerp(0, 820, fall);
  const eqW = S.on('23.64s') ? rise : 1 - S.ease('7.12s', 12);
  const eqO = S.on('23.64s') ? 1 : S.on('7.12s') ? interpolate(fall, [0.75, 1], [1, 0], CL) : 1;
  const rise0 = S.on('23.64s') ? interpolate(rise, [0, 0.15], [0, 1], CL) : 1;
  const Y1 = 412, H1 = 110, Y2 = 790, H2 = 96;
  const lit1 = S.ease('3.68s', 26);
  const lit2 = S.ease('s1', 22);
  const p1 = S.ease('5.28s', 8), p100 = S.ease('5.84s', 8);
  const amber = S.ease('12.48s', 10);
  const glow = S.ease('23.64s', 14, 8);
  const sink = S.ease('19.44s', 16);
  const last = S.ease('21.88s', 10);
  const FS = 100, cw = FS * 0.6;
  return (
    <>
      <H at="0.24s" color={C.gold}>Your turn: does the range include 100?</H>
      <In at="0.24s" x={100} y={236} from="fade">
        <div style={{display: 'flex', ...txt(FS, 700, C.gold, true), lineHeight: 1.15}}>
          <span style={{color: C.gold}}>1</span><span style={{color: R.punct}}>..</span>
          <span style={{display: 'inline-block', width: cw * eqW, position: 'relative', overflow: 'visible'}}>
            <span style={{position: 'absolute', left: 0, top: eqY, color: R.punct, opacity: eqO * rise0}}>=</span>
          </span>
          <span style={{color: C.gold}}>100</span>
        </div>
      </In>
      {/* the first run of keys, 1..=100 */}
      {S.on('3.68s') ? <div style={{opacity: S.ease('3.68s', 10)}}>
        <Keys y={Y1} h={H1} lit={lit1} cols={i => {
          if (i === 1) return {fill: C.gold, dy: 8 * p1};
          if (i === N) return {fill: mix(rgba(C.gold, 0.55), C.gold, Math.max(p100, glow)), dy: 8 * p100 * (1 - glow), stroke: glow > 0 ? C.green : C.amber, sw: 4 * Math.max(amber, glow)};
          return {fill: rgba(C.gold, 0.55)};
        }} />
        <Lab x={kx(1) - 6} y={Y1 + H1 + 14} s={30} c={C.gold} mono wt={700}>1</Lab>
        <Lab x={kx(N) - 38} y={Y1 + H1 + 14} s={30} c={C.gold} mono wt={700}>100</Lab>
        <Illus x={kx(1)} y={Y1 - 40} t="illustration" />
      </div> : null}
      <Cap at="5.84s" x={0} w={1920} center y={Y1 + H1 + 14} s={32} c={C.gold}>both ends</Cap>
      {/* the question */}
      <In at="8.88s" x={480} y={618} w={960} h={110} from="up">
        <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 18, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22}}>
          <span style={{...txt(38, 700, C.text, true)}}><Rs t="gen_range(1..100)" /></span>
          <span style={{...txt(36, 700, C.text)}}>can it ever return 100?</span>
        </div>
      </In>
      <Ring x={1760} y={190} />
      {/* the second run, 1..100 */}
      {S.on('s1') ? <div style={{opacity: S.ease('s1', 10)}}>
        <Lab x={kx(1)} y={Y2 - 44} s={28} mono wt={700} c={C.text}><Rs t="1..100" /></Lab>
        <Keys y={Y2} h={H2} lit={lit2} cols={i => {
          if (i === N) return {fill: mix(rgba(C.gold, 0.55), '#4a4f5a', sink), dy: 40 * sink, o: 1 - 0.75 * sink};
          if (i === N - 1) return {fill: mix(rgba(C.gold, 0.55), C.gold, last), stroke: last > 0 ? C.gold : 'none', sw: 3 * last};
          return {fill: rgba(C.gold, 0.55)};
        }} />
        <Lab x={kx(1) - 6} y={Y2 + H2 + 10} s={28} c={C.gold} mono wt={700}>1</Lab>
        <Lab x={kx(N - 1) - 30} y={Y2 + H2 + 10} s={28} c={C.gold} mono wt={700} o={last}>99</Lab>
      </div> : null}
      <Cap at="21.88s" x={1240} y={Y2 - 48} s={32} c={C.gold}>No: 1 to 99</Cap>
      <Cap at="23.64s" d={8} x={600} y={262} s={34} c={C.green}><span style={{fontFamily: MONO, fontStyle: 'normal'}}>..=</span> is what brings the end in</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S1-4 Peek while testing
export const F06: React.FC = () => {
  const S = useS();
  const FX = 1380, FY = 236, FW = 460, FH = 760;
  const a0 = S.at('4.56s'), a1 = S.at('6.88s');
  const inLeak = S.f >= a0 && S.f <= a1;
  const lp = clamp01((S.f - a0) / (a1 - a0));
  const val = S.on('6.48s') ? '63' : S.on('4.56s') ? '23' : '?';
  const forkO = S.on('2.08s') ? S.ease('2.08s', 12) * (1 - S.lin('8.30s', 10)) : 0;
  const pageX = 1000, pageY = 300, pageW = 760, pageH = 560;
  const fly = (k: string, d: number, fx: number, fy: number, tx: number, ty: number) => {
    const p = S.ease(k, 18, d);
    return {left: lerp(fx, tx, p), top: lerp(fy, ty, p), opacity: S.on(k, d) ? clamp01(p * 3) : 0};
  };
  const C1 = {x: 120, y: 300}, C2 = {x: 120, y: 450};
  const PL = [
    {t: <span style={{...txt(54, 800, C.text)}}>rand</span>, d: 0, from: C1, dy: 0},
    {t: <Rs t="trait Rng" s={38} />, d: 8, from: C1, dy: 120},
    {t: <Rs t="fn gen_range" s={38} />, d: 16, from: C2, dy: 206},
    {t: <Rs t="fn gen_bool …" s={38} />, d: 24, from: C2, dy: 292},
  ];
  const br = S.ease('20.00s', 14);
  return (
    <>
      <H at="0.0s" color={C.gold}>Peek while testing</H>
      {/* part 1: the temporary line and two runs */}
      <RustCard x={100} y={260} s={30} at="3.68s" out="8.30s" code={'println!("The secret number is: {secret_number}");'} border={C.gold} />
      <In at="3.68s" d={6} out="8.30s" x={1110} y={280} from="left"><Val t="temporary" s={28} style={{fontFamily: FONT}} /></In>
      <TerminalCard x={100} y={430} s={34} at="4.56s" out="8.30s" cmd="" title="one run" lines={['The secret number is: 23']} />
      <TerminalCard x={100} y={650} s={34} at="6.48s" out="8.30s" cmd="" title="another run" lines={['The secret number is: 63']} />
      {forkO > 0 ? (
        <div style={{position: 'absolute', left: FX, top: FY, width: FW, height: FH, opacity: forkO}}>
          <Fork x={100} y={20} sc={1.15} />
          <ForkTag x={95} y={532} v={val} s={1.2} />
        </div>
      ) : null}
      {forkO > 0 ? <Illus x={FX + 290} y={FY + 10} t="illustration" /> : null}
      {forkO > 0 && inLeak ? (
        <Fx x={FX} y={FY} w={FW} h={FH} effects={[lightLeak({progress: lp, seed: 3, hueShift: 0})]}
          style={{opacity: 0.8 * Math.sin(Math.PI * lp) ** 0.5, WebkitMaskImage: 'radial-gradient(ellipse 50% 50% at 50% 55%, black 45%, transparent 100%)', maskImage: 'radial-gradient(ellipse 50% 50% at 50% 55%, black 45%, transparent 100%)'}}>
          <Fork x={100} y={20} sc={1.15} />
          <ForkTag x={95} y={532} v={val} s={1.2} />
        </Fx>
      ) : null}
      {/* part 2: the docs */}
      {S.on('8.40s') ? <>
        {[{p: C1, t: 'use rand::Rng;'}, {p: C2, t: 'gen_range'}].map((c, i) => (
          <In key={i} at="8.40s" d={i * 4} x={c.p.x} y={c.p.y} from="left">
            <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
              <div style={{padding: '10px 20px', borderRadius: 12, background: R.code, border: `2px solid ${rgba(C.violet, 0.5)}`, ...txt(42, 500, C.text, true)}}><Rs t={c.t} /></div>
              <div style={{...txt(60, 800, C.dim)}}>?</div>
            </div>
          </In>
        ))}
      </> : null}
      <TerminalCard x={100} y={620} s={36} at="13.52s" cmd="cargo doc --open" lines={[]} />
      <Cap at="17.04s" x={100} y={810} s={36} c={C.text}>docs for every dependency, built locally</Cap>
      {S.on('15.44s') ? <>
        <div style={{position: 'absolute', left: pageX, top: pageY, width: pageW, height: pageH, borderRadius: 12, background: '#232833', border: `2px solid ${rgba(C.slate, 0.5)}`, opacity: S.ease('15.44s', 10)}} />
        {PL.map((l, i) => {
          const st = fly('15.44s', l.d, l.from.x, l.from.y, pageX + 40, pageY + 40 + l.dy);
          return <div key={i} style={{position: 'absolute', ...st}}>{l.t}</div>;
        })}
        <div style={{position: 'absolute', left: pageX + 40, top: pageY + 108, width: pageW - 80, height: 2, background: rgba(C.slate, 0.4), opacity: S.ease('15.44s', 10, 8)}} />
        <Illus x={pageX + pageW - 130} y={pageY + pageH - 50} t="sketch" />
      </> : null}
      {S.on('20.00s') ? (
        <div style={{position: 'absolute', left: pageX - 24, top: pageY - 84, width: pageW + 48, height: pageH + 108, borderRadius: 18, border: `3px solid ${C.slate}`, opacity: br, transform: `scale(${lerp(1.08, 1, br)})`, boxSizing: 'border-box'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 60, borderBottom: `2px solid ${rgba(C.slate, 0.5)}`, display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 20}}>
            {[C.red, C.gold, C.green].map((c, k) => <div key={k} style={{width: 16, height: 16, borderRadius: 8, background: rgba(c, 0.8)}} />)}
            <div style={{marginLeft: 16, width: 460, height: 30, borderRadius: 15, background: rgba(C.slate, 0.18)}} />
          </div>
        </div>
      ) : null}
      <Cap at="20.00s" d={4} x={pageX} y={pageY + pageH + 40} s={32} c={C.slate}>opened in your browser</Cap>
    </>
  );
};
