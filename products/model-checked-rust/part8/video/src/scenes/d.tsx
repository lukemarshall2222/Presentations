// Part 3, refused and replaced: slides 8-12-1, 8-12-2, 8-13-1, 8-14-1 and 8-14-2.
import React from 'react';
import {lightning} from '@remotion/effects/lightning';
import {dropShadow} from '@remotion/effects/drop-shadow';
import {C, FONT, MONO, rgba, useS, In, T, Svg} from '../kit';
import {Stamp} from '../kani';
import {Fx, Illus} from '../fx';
import {Src, Pane, Txt, Cmd, Cap, PL, ly, mix, clamp01, interpolate, CL} from '../motifs';
import {THREAD, ATOMIC, Dock} from '../motifs8';

// ---------------------------------------------------------------- 8-12-1 · Where Kani stops instead (lightning: the fault beat)
export const S0301: React.FC = () => {
  const S = useS();
  const t0 = S.at('thread', 34);
  const zap = S.f >= t0 && S.f < t0 + 22;
  const hit = S.f >= t0;
  return (
    <>
      <In at="asm" x={100} y={130} from="left"><T s={44} w={800}>Where Kani stops instead</T></In>
      <In at="asm" d={8} x={100} y={220} w={960} from="up">
        <div style={{fontFamily: MONO, fontSize: 19, lineHeight: 1.45, color: '#c9ced8', background: '#0b0c10', border: `2px solid ${rgba(C.red, 0.6)}`, borderRadius: 12, padding: '12px 16px'}}>
          <span style={{color: C.red, fontWeight: 700}}>error</span><span style={{color: C.text, fontWeight: 700}}>: Crate globalasm contains global ASM, which is not supported by Kani.</span><br />Rerun with `-Z unstable-options --ignore-global-asm` to suppress this error<br />(**Verification results may be impacted**).
        </div>
      </In>
      <In at="door" x={1110} y={210} w={560} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <svg width={70} height={100}><rect x={8} y={6} width={54} height={90} rx={4} fill="#2b303a" stroke={C.orange} strokeWidth={4} /><circle cx={50} cy={54} r={4} fill={C.orange} /></svg>
          <div>
            <Cmd k="o" s={20}>--ignore-global-asm</Cmd>
            <div style={{marginTop: 8, display: 'flex', alignItems: 'center', gap: 8}}><svg width={28} height={26}><path d="M14,2 L26,24 H2 Z" fill={C.amber} /><text x={14} y={21} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={16} fill={C.bg}>!</text></svg><T s={22} w={700} c={C.amber}>results may be impacted</T></div>
          </div>
        </div>
      </In>
      {/* threads: spawn crashes the compiler */}
      <Src x={100} y={440} w={760} s={21} title="thread.rs · for example" lines={THREAD} at="thread" />
      <Svg>{S.on('thread', 14) ? <line x1={870} y1={500} x2={mix(870, 990, S.ease('thread', 14, 14))} y2={500} stroke={C.dim} strokeWidth={4} /> : null}</Svg>
      <In at="thread" d={10} x={1000} y={450} w={300} h={110} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 14, background: hit ? rgba(C.red, 0.18) : C.panel, border: `3px solid ${hit ? C.red : C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.text}}>Kani's compiler</div>
      </In>
      {zap ? (
        <Fx x={1000} y={240} w={300} h={220} effects={[lightning({lightningType: 'strike', origin: [0.62, 0.02], direction: [0.48, 0.98], coreColor: '#ffffff', glowColor: '#ff6b6b', glowRadius: 26, coreRadius: 3, seed: Math.floor((S.f - t0) / 3), complexity: 6} as any)]}><div /></Fx>
      ) : null}
      <In at="thread" d={46} x={1000} y={575} w={820} from="up"><span style={{fontFamily: MONO, fontSize: 18, color: C.red}}>thread 'rustc' panicked at kani-compiler/src/intrinsics.rs:243:17</span></In>
      {/* atomics compile, assumed single-threaded */}
      <Src x={100} y={660} w={760} s={21} title="atomic.rs · for example" lines={ATOMIC} at="atomic" />
      <In at="atomic" d={16} x={900} y={680} w={700} from="up"><span style={{fontFamily: MONO, fontSize: 22, color: C.green, fontWeight: 700}}>VERIFICATION:- SUCCESSFUL</span><T s={24} w={700} c={C.dim} style={{marginTop: 6}}>assumed single-threaded</T></In>
      <Cap at="pillar" x={100} y={880} w={1500} s={28} c={C.text}>nothing about concurrency is being checked: for that, use a tool built for it, such as Loom</Cap>
      <Dock n={4} add="pillar" d={10} />
    </>
  );
};

// ---------------------------------------------------------------- 8-12-2 · Panics: abort, not unwind
export const S0302: React.FC = () => {
  const S = useS();
  const a = S.ease('abort', 20), u = S.ease('unwind', 20);
  const box = (x: number, y: number, w: number, t: React.ReactNode, c: string, o: number, mono = false) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 80, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${c}`, background: rgba(c, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono ? MONO : FONT, fontSize: 28, fontWeight: 800, color: C.text, opacity: o}}>{t}</div>
  );
  return (
    <>
      <In at="split" x={100} y={130} from="left"><T s={44} w={800}>A panic can end two ways</T></In>
      {S.on('split') ? box(860, 230, 200, 'panic!', C.red, S.lin('split', 10), true) : null}
      <Svg>
        {S.on('abort') ? <path d={`M920,310 C 920,380 560,380 560,${mix(380, 520, a)}`} fill="none" stroke={C.text} strokeWidth={6} /> : null}
        {S.on('unwind') ? <path d={`M1000,310 C 1000,380 1360,380 1360,${mix(380, 440, u)} M1360,520 V 560 M1360,640 V 680`} fill="none" stroke={rgba(C.dim, 0.6)} strokeWidth={6} strokeDasharray="12 10" /> : null}
      </Svg>
      {S.on('abort') ? <>
        <svg style={{position: 'absolute', left: 500, top: 530, opacity: a}} width={120} height={120}><polygon points="35,2 85,2 118,35 118,85 85,118 35,118 2,85 2,35" fill={C.red} /><text x={60} y={70} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill="#fff">STOP</text></svg>
        <div style={{position: 'absolute', left: 380, top: 670, width: 360, textAlign: 'center', opacity: a, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text}}>abort · what Kani models</div>
      </> : null}
      {S.on('unwind') ? <>
        {box(1240, 440, 240, 'drop()', C.slate, 0.45 * u, true)}
        {box(1240, 560, 240, 'cleanup', C.slate, 0.45 * u)}
        {box(1240, 680, 240, 'exit', C.slate, 0.45 * u)}
        <div style={{position: 'absolute', left: 1080, top: 790, width: 560, textAlign: 'center', opacity: u, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.dim}}>unwind · never checked by Kani</div>
      </> : null}
      <Dock n={5} />
    </>
  );
};

// ---------------------------------------------------------------- 8-13-1 · Intrinsics and unstable features
export const S0303: React.FC = () => {
  const S = useS();
  const BX = 100, BW = 1500, U = BW / 222;
  const g = S.ease('bars', 30);
  const segs: [number, string, string][] = [[73, C.green, '73 yes'], [136, C.amber, '136 partly'], [13, C.red, '13 no']];
  let acc = 0;
  const flip = S.ease('flip', 24, 10);
  return (
    <>
      <In at="bars" x={100} y={130} from="left"><T s={44} w={800}>Intrinsics, and unstable Rust</T></In>
      <In at="bars" x={BX} y={220} from="fade"><T s={26} w={700} c={C.dim}>compiler intrinsics · 222</T></In>
      {segs.map(([n, c, t], i) => {
        const x = BX + acc * U * g; acc += n;
        return (
          <div key={t} style={{position: 'absolute', left: x, top: 264, width: n * U * g, height: 64, background: rgba(c, 0.75), borderRight: `3px solid ${C.bg}`, overflow: 'hidden'}}>
            {i === 1 && S.on('atomics') ? <div style={{position: 'absolute', left: 0, top: 0, width: 101 * U * S.ease('atomics', 20), height: 64, background: `repeating-linear-gradient(135deg, ${rgba('#000', 0.35)} 0 6px, transparent 6px 12px)`}} /> : null}
            <div style={{position: 'absolute', left: 12, top: 16, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.bg, whiteSpace: 'nowrap'}}>{t}</div>
          </div>
        );
      })}
      <In at="bars" d={20} x={BX} y={360} from="fade"><T s={26} w={700} c={C.dim}>SIMD intrinsics · 21</T></In>
      <div style={{position: 'absolute', left: BX, top: 400, width: 21 * U * S.ease('bars', 20, 24), height: 50, background: rgba(C.green, 0.75)}} />
      {[['101 atomics: assumed single-threaded', 0], ['float maths: over-approximated', 520], ['pointer, transmute: not every UB condition checked', 920]].map(([t, x], i) => (
        <In key={t as string} at="atomics" d={20 + i * 10} x={BX + 73 * U + (x as number) * 0.62} y={470 + i * 46} from="up"><T s={22} w={700} c={C.amber}>↑ {t}</T></In>
      ))}
      {/* out of scope */}
      <In at="scope" x={100} y={640} w={760} h={200} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', border: `3px dashed ${C.slate}`, borderRadius: 18, position: 'relative', color: C.text}}>
          <div style={{position: 'absolute', left: 20, top: 14, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.dim}}>unstable Rust: out of scope</div>
        </div>
      </In>
      {['generators', 'C-variadics', 'become'].map((t, i) => {
        const p = S.ease('scope', 18, 12 + i * 8);
        return S.on('scope', 12 + i * 8) ? <div key={t} style={{position: 'absolute', left: mix(900, 130 + i * 240, p), top: mix(560, 720, p), fontFamily: i === 2 ? MONO : FONT, fontSize: 26, fontWeight: 700, color: C.text, background: C.panel2, border: `2px solid ${C.slate}`, borderRadius: 10, padding: '6px 16px'}}>{t}</div> : null;
      })}
      {/* drop_in_place: listed No, works */}
      <In at="flip" x={1000} y={640} w={480} h={200} from="up">
        <div style={{width: 480, height: 200, perspective: 900}}>
          <div style={{position: 'relative', width: '100%', height: '100%', transformStyle: 'preserve-3d', transform: `rotateY(${180 * flip}deg)`}}>
            <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', borderRadius: 16, border: `3px solid ${C.red}`, background: rgba(C.red, 0.14), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: C.text}}>
              <span style={{fontFamily: MONO, fontSize: 30}}>drop_in_place</span><span style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.red, marginTop: 8}}>listed: No</span>
            </div>
            <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', borderRadius: 16, border: `3px solid ${C.green}`, background: rgba(C.green, 0.14), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: C.text}}>
              <span style={{fontFamily: MONO, fontSize: 30}}>drop_in_place</span><span style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.green, marginTop: 8}}>works in 0.68</span>
            </div>
          </div>
        </div>
      </In>
      <Dock n={5} />
    </>
  );
};

// ---------------------------------------------------------------- 8-14-1 · Overrides (dropShadow)
const OVR: [string, string, string][] = [['assert!, assert_eq!, assert_ne!', 'skip string formatting; clearer message', C.teal], ['debug_assert!, …', 'rewritten as assert!', C.teal], ['print!, println!, eprint!, eprintln!', 'skip formatting and output', C.violet], ['unreachable!', 'skip formatting; panic!()', C.violet], ['std::process::exit, abort', 'panic!()', C.orange]];
export const S0304: React.FC = () => {
  const S = useS();
  return (
    <>
      <In at="rows" x={100} y={130} from="left"><T s={44} w={800}>What Kani replaces on purpose</T></In>
      <In at="rows" x={160} y={210} from="fade"><T s={22} w={700} c={C.dim}>what you write</T></In>
      <In at="rows" x={820} y={210} from="fade"><T s={22} w={700} c={C.dim}>what Kani checks instead</T></In>
      {OVR.map(([orig, repl, c], i) => {
        const lift = S.ease('rows', 18, 20 + i * 26);
        const sh = S.on('shadow') ? S.ease('shadow', 20) : 0;
        const y = 250 + i * 124;
        return (
          <React.Fragment key={orig}>
            <div style={{position: 'absolute', left: 160, top: y, width: 600, height: 84, boxSizing: 'border-box', borderRadius: 12, background: '#111318', border: `2px solid ${C.line}`, display: 'flex', alignItems: 'center', padding: '0 20px', fontFamily: MONO, fontSize: 22, color: C.text, opacity: S.lin('rows', 10, i * 6) * (1 - 0.6 * lift)}}>{orig}</div>
            {lift > 0 ? (
              <Fx x={140} y={y - 30} w={1440} h={150} effects={sh > 0.01 ? [dropShadow({radius: 26 * sh, offsetX: -24 * sh, offsetY: 18 * sh, opacity: 0.85 * sh, color: '#000000'})] : []}>
                <div style={{position: 'absolute', left: 680, top: 30 - 16 * lift, width: 740, height: 84, boxSizing: 'border-box', borderRadius: 12, background: rgba(c, 0.22), border: `3px solid ${c}`, display: 'flex', alignItems: 'center', padding: '0 22px', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text, opacity: lift, transform: `translateX(${(1 - lift) * 60}px)`}}>{repl}</div>
              </Fx>
            ) : null}
          </React.Fragment>
        );
      })}
      <Cap at="shadow" d={30} x={100} y={890} w={1500} s={30}>the code an override replaces isn't the code being checked</Cap>
      <Dock n={5} />
    </>
  );
};

// ---------------------------------------------------------------- 8-14-2 · Three consequences
const DEBUGA: PL[] = ['let x: u8 = kani::any();', 'debug_assert!(x < 255);'].map(t => ({t, m: 'h'}));
const EXIT: PL[] = ['let x: u8 = kani::any();', 'if x == 3 {', '    std::process::exit(0);', '}'].map(t => ({t, m: 'h'}));
const LOUD: PL[] = [{t: 'impl fmt::Display for Loud {', m: 'c'}, {t: '    fn fmt(&self, …) -> fmt::Result {', m: 'c'}, {t: '        panic!("formatting ran");', m: 'c'}, {t: '    }', m: 'c'}, {t: '}', m: 'c'}, {t: ''}, {t: 'println!("{}", Loud);', m: 'h'}];
export const S0305: React.FC = () => {
  const S = useS();
  const door = S.ease('r3', 18, 10);
  const col = (x: number, k: string, title: string, lines: PL[], out: React.ReactNode, ok: boolean, extra?: React.ReactNode) => (
    <>
      <Src x={x} y={260} w={540} s={19} title={title} lines={lines} at={k} />
      {extra}
      <In at={k} d={24} x={x} y={560} w={540} from="up">{out}</In>
      <Stamp x={x + 6} y={640} ok={ok} at={k} d={30} s={22} />
    </>
  );
  return (
    <>
      <In at={0} x={100} y={130} from="left"><T s={44} w={800}>Three consequences</T></In>
      {col(100, 'r1', 'debugassert.rs · for example', DEBUGA, <span style={{fontFamily: MONO, fontSize: 18, color: C.red}}>Failed Checks: assertion failed: x &lt; 255</span>, false,
        <In at="r1" d={10} x={100} y={400} from="fade"><div style={{display: 'flex', alignItems: 'center', gap: 10}}><div style={{width: 46, height: 24, borderRadius: 99, background: rgba(C.teal, 0.6), position: 'relative'}}><div style={{position: 'absolute', top: 2, left: 24, width: 20, height: 20, borderRadius: 99, background: C.text}} /></div><T s={20} w={700} c={C.dim}>release build: gone · Kani: still checked</T></div></In>)}
      {col(690, 'r2', 'exit.rs · for example', EXIT, <span style={{fontFamily: MONO, fontSize: 18, color: C.red}}>Failed Checks: Function exit() was invoked</span>, false)}
      {col(1280, 'r3', 'print.rs · for example', LOUD, <span style={{fontFamily: MONO, fontSize: 18, color: C.green}}> ** 0 of 0 failed</span>, true,
        door > 0 ? <div style={{position: 'absolute', left: 1280 + 40, top: 260 + ly(19, 2) - 2, width: 480, height: 28.5 + 4, borderRadius: 6, background: `repeating-linear-gradient(90deg, #4b505b 0 22px, #3f444e 22px 24px)`, border: `2px solid ${C.slate}`, opacity: door, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 18, fontWeight: 800, color: C.text}}>skipped: formatting never runs</div> : null)}
      <Cap at="pillar" x={100} y={760} w={1500} s={28}>a bug inside formatting is invisible: zero checks, SUCCESSFUL</Cap>
      <Dock n={5} add="pillar" d={10} />
    </>
  );
};
