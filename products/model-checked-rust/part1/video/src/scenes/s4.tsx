// Scenes for section 4: Four results (S4-1 … S4-6)
import React from 'react';
import {contrast} from '@remotion/effects/contrast';
import {C, MONO, rgba, useS, In, T, H, Svg, Ring, rnd} from '../kit';
import {CodeCard} from '../kani';
import {Fx, Illus} from '../fx';
import {ROUND_UP_BUG, SMALL, FStrip, Readout, Scope, AltTape, TaxiMini, Cap, Pill, StMark, geo, lerp, clamp01, bell, txt, ROSE, St} from '../motifs';

// ---------------------------------------------------------------- F13 · S4-1 Four results for a check
const SUCC = ['#[kani::proof]', 'fn success_example() {', '    let mut sum = 0;', '    for i in 1..4 {', '        sum += i;', '    }', '    assert_eq!(sum, 6);', '}'];
const FAIL = ['#[kani::proof]', 'fn failure_example() {', '    let arr = [1, 2, 3];', '    assert_ne!(arr.len(), 3);', '}'];
export const F13: React.FC = () => {
  const S = useS();
  const leg = S.ease('s1', 24);
  const toC = S.ease('32.16s', 22);
  const keys = ['2.4s', '5.04s', '7.04s', '11.28s'];
  const sts: St[] = ['ok', 'bad', 'unr', 'und'];
  const big = (i: number) => ({x: 330 + i * 420, y: 560, r: 150});
  const small = (i: number) => ({x: 1010 + i * 232, y: 196, r: 34});
  const centre = (i: number) => ({x: i === 2 ? 700 : 1220, y: 560, r: 150});
  const pos = (i: number) => {
    const a = big(i), b = small(i);
    let p = {x: lerp(a.x, b.x, leg), y: lerp(a.y, b.y, leg), r: lerp(a.r, b.r, leg)};
    if (i >= 2 && toC > 0) { const c = centre(i); p = {x: lerp(p.x, c.x, toC), y: lerp(p.y, c.y, toC), r: lerp(p.r, c.r, toC)}; }
    return p;
  };
  const scopeO = (i: number) => (i < 2 ? 1 - 0.65 * toC : 1);
  const panelsOut = S.lin('29.92s', 12);
  const panelsO = 1 - S.lin('32.16s', 10);
  const sweepU = S.lin('7.04s', 45);
  const climb = S.on('17.52s') ? 6 : S.on('17.08s') ? 3 : S.on('16.56s') ? 1 : 0;
  const climbP = S.ease(S.on('17.52s') ? '17.52s' : S.on('17.08s') ? '17.08s' : '16.56s', 10);
  const prev = S.on('17.52s') ? 3 : S.on('17.08s') ? 1 : 0;
  const cv = lerp(prev, climb, climbP);
  const BAR = {x: 690, y: 330, h: 300};
  const flash = S.on('5.04s') && !S.on('5.04s', 30) ? (Math.floor((S.f - S.at('5.04s')) / 5) % 2 ? 0.3 : 1) : 1;
  return (
    <>
      <H color={C.amber}>Four results for a check</H>
      <Svg>
        {[0, 1, 2, 3].map(i => {
          if (!S.on(keys[i])) return null;
          const p = pos(i), k = p.r / 150, o = S.lin(keys[i], 12) * scopeO(i);
          return (
            <g key={i} opacity={o}>
              <Scope cx={p.x} cy={p.y} r={p.r} sweep={i === 2 && sweepU > 0 && sweepU < 1 ? -90 + 360 * sweepU : null} sweepC={C.amber}>
                {i === 0 ? <g><circle cx={p.x + 40 * k} cy={p.y - 30 * k} r={10 * k} fill={C.green} /><line x1={p.x + 48 * k} y1={p.y - 36 * k} x2={p.x + 70 * k} y2={p.y - 60 * k} stroke={C.green} strokeWidth={2} /><rect x={p.x + 70 * k} y={p.y - 78 * k} width={56 * k} height={22 * k} rx={4} fill={rgba(C.green, 0.2)} stroke={C.green} strokeWidth={2} /></g> : null}
                {i === 1 ? <g opacity={flash}><circle cx={p.x - 30 * k} cy={p.y + 40 * k} r={22 * k} fill={rgba(C.red, 0.3)} /><circle cx={p.x - 30 * k} cy={p.y + 40 * k} r={11 * k} fill={C.red} /></g> : null}
                {i === 3 ? <g><circle cx={p.x + 30 * k} cy={p.y + 20 * k} r={10 * k} fill={C.amber} /><text x={p.x + 30 * k} y={p.y - 4 * k} textAnchor="middle" fill={C.amber} fontFamily="sans-serif" fontWeight={800} fontSize={26 * k}>?</text></g> : null}
              </Scope>
            </g>
          );
        })}
      </Svg>
      {[0, 1, 2, 3].map(i => {
        if (!S.on(keys[i])) return null;
        const p = pos(i), k = p.r / 150;
        return (
          <div key={i} style={{position: 'absolute', left: p.x - 150, top: p.y + p.r + 10 * k, width: 300, display: 'flex', justifyContent: 'center', opacity: S.lin(keys[i], 12) * scopeO(i)}}>
            <StMark st={sts[i]} s={lerp(22, 30, clamp01((k - 0.23) / 0.77))} />
          </div>
        );
      })}
      <Cap at="2.4s" out="s1" x={180} y={780} w={300} center s={26} c={C.dim}>the property holds</Cap>
      <Cap at="5.04s" out="s1" x={600} y={780} w={300} center s={26} c={C.dim}>it doesn't</Cap>
      <Cap at="8.24s" out="s1" x={1000} y={780} w={340} center s={26} c={C.dim}>no execution reaches it</Cap>
      <Cap at="12.52s" out="s1" x={1440} y={780} w={300} center s={26} c={C.dim}>Kani couldn't decide</Cap>
      <Illus x={1700} y={960} t="illustration" at="2.4s" />
      {/* success_example and its climb bar */}
      <div style={{opacity: panelsO * (1 - 0.4 * panelsOut)}}>
        <CodeCard x={100} y={300} w={560} s={26} gut at="s1" lines={SUCC.map((t, i) => ({t, m: i < 2 || i === 7 ? 'h' : 'h' as any}))}
          hl={[{at: '16.56s', a: 5, b: 5, until: '19.92s'}, {at: '19.92s', a: 7, b: 7, c: C.green, until: 's2'}]} />
        {S.on('s1') ? (
          <div style={{position: 'absolute', left: BAR.x, top: BAR.y, width: 70, height: BAR.h, borderRadius: 10, border: `2px solid ${C.slate}`, background: '#0c1016', opacity: S.lin('s1', 12)}}>
            <div style={{position: 'absolute', left: 6, right: 6, bottom: 6, height: (BAR.h - 12) * cv / 6, borderRadius: 6, background: rgba(C.blue, 0.8)}} />
            {[1, 3, 6].map(v => <div key={v} style={{position: 'absolute', left: 80, bottom: (BAR.h - 12) * v / 6 - 10, ...txt(24, 700, climb >= v ? C.text : C.dim, true)}}>{v}</div>)}
          </div>
        ) : null}
        <In at="s1" x={BAR.x - 10} y={BAR.y + BAR.h + 8} from="fade"><T s={24} mono c={C.dim}>sum</T></In>
        <FStrip x={100} y={700} w={760} at="21.52s" from="up" s={22} name="Check 8: success_example.assertion.2" desc="assertion failed: sum == 6" st="ok" />
        {/* failure_example */}
        <CodeCard x={1000} y={300} w={640} s={26} gut at="s2" lines={FAIL.map(t => ({t, m: 'h' as any}))} hl={[{at: '26.72s', a: 4, b: 4, c: C.red, until: 's3'}]} />
        {[1, 2, 3].map((v, i) => (
          <In key={v} at="24.72s" d={i * 3} x={1060 + i * 100} y={560} from="pop">
            <div style={{width: 84, height: 70, borderRadius: 10, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 700, C.text, true)}}>{v}</div>
          </In>
        ))}
        {S.on('24.72s') ? <Svg><path d="M1060,644 q0,14 14,14 h106 q14,0 20,14 q6,-14 20,-14 h106 q14,0 14,-14" fill="none" stroke={C.gold} strokeWidth={3} opacity={S.lin('24.72s', 10, 8)} /></Svg> : null}
        <In at="24.72s" d={10} x={1350} y={656} from="fade"><T s={26} w={700} c={C.gold}>len 3</T></In>
        <FStrip x={1000} y={720} w={820} at="27.92s" from="up" s={22} name="Check 1: failure_example.assertion.1" desc="assertion failed: arr.len() != 3" st="bad" />
      </div>
      <Cap at="32.16s" d={10} x={460} y={800} w={1000} center c={C.amber} s={34} it={false}>the other two</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F14 · S4-2 Pause: an assert behind an if
const UNR = ['#[kani::proof]', 'fn unreachable_example() {', '    let x = 5;', '    let y = x + 2;', '    if x > y {', '        assert!(x < 8);', '    }', '}'];
export const F14: React.FC = () => {
  const S = useS();
  const s = 30, X = 840, Y = 250;
  const g = geo(X, Y, s, true);
  const ats = [0, 0, '1.6s', '2.88s', '5.12s', '8.88s', '5.12s', 0];
  const lines = UNR.map((t, i) => ({t, m: 'h' as any, at: ats[i] || undefined}));
  const TX = 790;
  const taxi = S.ease('s2', 14);
  const blip = S.lin('s2', S.at('24.43s') - S.at('s2'));
  const stop = S.ease('18.43s', 8);
  const dashed = S.on('21.95s');
  const by = lerp(g.top(1), g.top(7) + g.lh, blip);
  const brX0 = TX, brY0 = g.mid(4), brX1 = g.col(8) - 14, brY1 = g.mid(5);
  return (
    <>
      <H color={C.amber}>Pause: an assert behind an if</H>
      <CodeCard x={X} y={Y} w={700} s={s} gut lines={lines} />
      <In at="2.08s" x={g.col(15)} y={g.mid(2) - 20} from="left"><Pill c={C.gold} s={26} mono>x = 5</Pill></In>
      <In at="4.16s" x={g.col(19)} y={g.mid(3) - 20} from="left"><Pill c={C.gold} s={26} mono>y = 7</Pill></In>
      <In at="9.84s" x={100} y={300} w={600} from="left">
        <div style={{borderRadius: 18, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.08), padding: '22px 28px'}}>
          <T s={22} w={800} c={C.amber} style={{letterSpacing: 2, textTransform: 'uppercase', marginBottom: 10}}>your turn</T>
          <T s={36} w={700}>What status does Kani give <span style={{fontFamily: MONO, color: C.text, fontSize: 32}}>assert!(x &lt; 8)</span>?</T>
        </div>
      </In>
      <Ring x={1760} y={160} />
      {/* the taxiway in the code's left margin */}
      {S.on('s2') ? (
        <Svg>
          <g opacity={taxi}>
            <line x1={TX} y1={g.top(1)} x2={TX} y2={g.top(7) + g.lh} stroke={rgba(C.slate, 0.75)} strokeWidth={16} strokeLinecap="round" />
            <line x1={TX} y1={g.top(1)} x2={TX} y2={g.top(7) + g.lh} stroke={C.gold} strokeWidth={2} strokeDasharray="10 10" />
            <path d={`M${brX0},${brY0} C${brX0 + 60},${brY0} ${brX1 - 80},${brY1} ${brX1},${brY1}`} fill="none" stroke={rgba(C.slate, dashed ? 0.45 : 0.7)} strokeWidth={14} strokeDasharray={dashed ? '14 12' : undefined} />
            {stop > 0 ? <g opacity={stop}><line x1={brX0 + 46} y1={brY0 - 4} x2={brX0 + 46} y2={brY0 + 26} stroke={C.red} strokeWidth={8} strokeLinecap="round" /><circle cx={brX0 + 46} cy={brY0 + 11} r={26} fill={rgba(C.red, 0.2)} /></g> : null}
            <circle cx={TX} cy={by} r={13} fill={C.text} />
            <circle cx={TX} cy={by} r={22} fill={rgba(C.text, 0.15)} />
          </g>
        </Svg>
      ) : null}
      <In at="18.43s" x={g.col(14) + 16} y={g.mid(4) - 20} from="left"><Pill c={C.red} s={26} mono>5 &gt; 7: false</Pill></In>
      <Cap at="21.95s" x={100} y={530} w={660} c={C.dim} s={26}>no execution ever gets inside</Cap>
      {S.on('24.43s') ? <div style={{position: 'absolute', left: g.col(23) + 18, top: g.mid(5) - 18}}><StMark st="unr" s={26} p={S.sp('24.43s')} /></div> : null}
      <FStrip x={X} y={680} w={940} at="24.43s" d={6} from="up" s={22} name="Check 2: unreachable_example.assertion.2" desc="assertion failed: x < 8" st="unr" />
      <Readout x={X} y={800} w={700} s={28} at="27.63s" state={S.on('31.47s') ? 'ok' : 'off'} sum={[{t: ' ** 0 of 2 failed (1 unreachable)', c: C.amber}]} />
      {/* reachability is tracked for */}
      <In at="34.71s" x={100} y={610} from="fade"><T s={26} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>reachability tracked for</T></In>
      {[['34.71s', 'asserts'], ['35.39s', 'overflow'], ['36.27s', 'out-of-bounds indexing'], ['37.79s', 'division by zero']].map(([k, t], i) => (
        <In key={i} at={k} x={100 + (i % 2) * 330} y={660 + Math.floor(i / 2) * 62} from="up"><Pill c={C.amber} s={26}>{t}</Pill></In>
      ))}
      <In at="41.15s" x={100} y={820} from="pop">
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <StMark st="unr" s={30} />
          <span style={{...txt(44, 800, C.text)}}>=</span>
          <StMark st="ok" s={30} word={false} />
          <span style={{...txt(30, 700, C.green)}}>counts as a pass</span>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- F15 · S4-3 UNDETERMINED, and a twist
const UND = ['#[kani::proof]', 'fn undetermined_example() {', '    let mut x = 0;', '    unsupp(&mut x);', '    assert!(x == 0);', '}', '', 'fn unsupp(x: &mut u8) {', '    unsafe {', '        std::arch::asm!("nop");', '    }', '}'];
export const F15: React.FC = () => {
  const S = useS();
  const s = 24, X = 100, Y = 440;
  const g = geo(X, Y, s, true);
  const lines = UND.map((t, i) => ({t, m: (i < 6 ? 'h' : i >= 7 ? 'c' : '') as any}));
  const sh = S.ease('6.64s', 24);
  const SH = {x: X + 6, y: g.top(7) - 4, w: 670, h: g.top(12) - g.top(7) + 8};
  const fly = S.lin('s2', S.at('16.04s') - S.at('s2') + 12);
  const path = (u: number): [number, number] => {
    const a: [number, number] = [g.col(19) + 20, g.mid(3)], b: [number, number] = [SH.x + 380, SH.y + SH.h / 2], c: [number, number] = [g.col(20) + 260, g.mid(4)];
    return u < 0.5 ? [lerp(a[0], b[0], u * 2), lerp(a[1], b[1], u * 2)] : [lerp(b[0], c[0], u * 2 - 1), lerp(b[1], c[1], u * 2 - 1)];
  };
  const [bx, by] = path(fly);
  const out = S.on('16.04s');
  const pulse = bell(S.lin('34.8s', 18));
  const shared = S.ease('38.08s', 10);
  const RO = {x: 900, y: 790};
  return (
    <>
      <H color={C.amber}>UNDETERMINED, and a twist</H>
      <CodeCard x={X} y={Y} w={680} s={s} gut lines={lines} marks={[{at: 0, line: 10, a: 8, b: 31, c: C.amber}]} />
      {/* the radar shadow over the assembly */}
      {sh > 0 ? (
        <div style={{position: 'absolute', left: SH.x, top: SH.y, width: SH.w, height: SH.h, borderRadius: 10, background: `radial-gradient(ellipse at 45% 60%, rgba(0,0,0,0.92), rgba(0,0,0,0.82) 60%, rgba(0,0,0,0.6))`, clipPath: `circle(${sh * 80}% at 45% 60%)`, border: `2px solid ${rgba(C.slate, 0.4)}`, boxShadow: shared > 0 ? `0 0 0 ${4 * shared}px ${C.red}` : undefined}}>
          <div style={{position: 'absolute', right: 16, top: 10, ...txt(26, 800, C.slate), letterSpacing: 3, textTransform: 'uppercase'}}>sealed</div>
          <div style={{position: 'absolute', left: 20, bottom: 12, ...txt(22, 600, C.dim)}}>inline assembly: Kani can't model it</div>
        </div>
      ) : null}
      {/* the NOTAM: warned before anything runs */}
      <In at="10.48s" x={100} y={226} w={1180} from="down">
        <div style={{borderRadius: 12, border: `2px solid ${C.amber}`, background: '#0b0c10', overflow: 'hidden', display: 'flex'}}>
          <div style={{width: 120, background: rgba(C.amber, 0.18), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 800, C.amber), letterSpacing: 2}}>BUILD</div>
          <div style={{padding: '10px 20px', ...txt(22, 500, '#c9ced8', true), whiteSpace: 'pre', lineHeight: 1.45}}>
            {'Found the following unsupported constructs:\n    - TerminatorKind::InlineAsm (1)\n\nVerification will fail if one or more of these constructs is reachable.'}
          </div>
        </div>
      </In>
      <Illus x={1300} y={232} t="before the run" at="10.48s" />
      {/* the execution blip */}
      {S.on('s2') ? (
        <Svg>
          <circle cx={bx} cy={by} r={12} fill={C.text} opacity={fly > 0.42 && fly < 0.58 ? 0.25 : 1} />
        </Svg>
      ) : null}
      {S.on('s2') ? <div style={{position: 'absolute', left: bx + 18, top: by - 44, transform: `scale(${1 + 0.25 * pulse})`, transformOrigin: 'left bottom'}}><Pill c={out ? C.amber : C.text} s={24} mono>{out ? 'x = ?' : 'x = 0'}</Pill></div> : null}
      {S.on('16.96s') ? <div style={{position: 'absolute', left: g.col(20) + 14, top: g.mid(4) - 16}}><StMark st="und" s={22} word={false} p={S.sp('16.96s')} /></div> : null}
      {/* the bay */}
      <FStrip x={900} y={460} w={920} at="16.96s" s={22} name="Check 2: undetermined_example.assertion.1" desc="assertion failed: x == 0" st="und" />
      <FStrip x={800} y={SH.y - 8} w={1020} at="24.4s" s={22} from="left" name="Check 1: unsupp.unsupported_construct.1" desc="TerminatorKind::InlineAsm is not currently supported by Kani. …" st="bad" />
      <Readout x={RO.x} y={RO.y} w={640} s={28} at="29.84s" state="bad" sum={[{t: ' ** 1 of 2 failed (1 undetermined)', c: C.red}]} glow={shared} />
      <In at="31.2s" x={RO.x} y={RO.y + 116} w={920} from="fade">
        <div style={{...txt(22, 600, C.amber, true), lineHeight: 1.35}}>** WARNING: A Rust construct that is not currently supported by Kani was found to be reachable. Check the results for more details.</div>
      </In>
      {shared > 0 ? <Svg><path d={`M${SH.x + SH.w},${SH.y + SH.h} C${840},${SH.y + SH.h + 20} ${860},${RO.y + 40} ${RO.x},${RO.y + 40}`} fill="none" stroke={C.red} strokeWidth={4} pathLength={1} style={{strokeDasharray: `${shared} 1`}} /></Svg> : null}
      <Cap at="34.8s" x={100} y={Y - 50} w={700} c={C.amber} s={28} it={false}>Kani won't guess</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F16 · S4-4 Pause: a harness that asks too much
export const F16: React.FC = () => {
  const S = useS();
  const s = 24, X = 100, Y = 240;
  const g = geo(X, Y, s, true);
  const lines = [
    ...ROUND_UP_BUG.map(t => ({t, m: 'c' as any})),
    {t: ''},
    ...SMALL.map((t, i) => ({t, m: 'h' as any, at: i === 4 ? '5.92s' : i === 5 ? '9.92s' : undefined})),
  ];
  const TP = {x: 1500, y: 300, h: 600};
  const tapeOn = S.on('s2');
  const b1 = S.ease('25.71s', 14), b2 = S.ease('26.75s', 14), merge = S.ease('27.99s', 18), drain = S.ease('31.63s', 20);
  const target: [number, number] = [g.col(31) + 14, g.mid(10)];
  const flowing = S.on('s2', 8) && !S.on('31.63s', 20);
  const thin = S.on('22.59s');
  const t = S.f - S.at('s2');
  const dot = (from: [number, number], u: number, bend: number): [number, number] => {
    const mx = target[0] + 260 + bend * 0, my = target[1];
    return [(1 - u) * (1 - u) * from[0] + 2 * (1 - u) * u * mx + u * u * target[0], (1 - u) * (1 - u) * from[1] + 2 * (1 - u) * u * my + u * u * target[1]];
  };
  const XS: [number, number] = [TP.x - 200, TP.y + TP.h * 0.55], AS: [number, number] = [1120, 400];
  const ringP = S.ease('35.39s', 10);
  const aOut = 1 - S.lin('35.39s', 12);
  return (
    <>
      <H color={C.amber}>Pause: a harness that asks too much</H>
      <CodeCard x={X} y={Y} w={820} s={s} gut lines={lines} />
      <In at="12.72s" x={g.col(41)} y={g.mid(0) - 18} from="left"><Pill c={C.red} s={22}>still overflows</Pill></In>
      <In at="14.48s" d={-8} x={100} y={770} w={620} from="left">
        <div style={{borderRadius: 18, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.08), padding: '18px 26px'}}>
          <T s={22} w={800} c={C.amber} style={{letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8}}>your turn</T>
          <T s={32} w={700}><span style={{fontFamily: MONO, fontSize: 28}}>round_up</span> still has its overflow bug. What is the verdict?</T>
        </div>
      </In>
      <Ring x={1760} y={160} />
      <Readout x={760} y={810} w={520} s={26} at="s2" state="ok" />
      {/* the && and its faint || */}
      {S.on('35.39s') ? <Svg><ellipse cx={g.col(26)} cy={g.mid(9)} rx={26 * ringP + 4} ry={20 * ringP + 2} fill="none" stroke={C.gold} strokeWidth={3} /></Svg> : null}
      <In at="36.43s" x={g.col(38) + 10} y={g.mid(9) - 18} from="fade"><span style={{opacity: 0.6}}><Pill c={C.gold} s={22} mono>|| ?</Pill></span></In>
      {/* align: seven values; x: the altitude tape */}
      {tapeOn ? (
        <Svg>
          <g opacity={S.lin('s2', 12)}>
            <AltTape x={TP.x} y={TP.y} h={TP.h} lilac={[[0, 4294967295, 1 - drain]]}
              bands={[[0, 99, b1, merge * 0, 'x < 100'], [1001, 4294967295, b2, 70 * (1 - merge), merge > 0.5 ? undefined : 'x > 1000']]} />
            {/* the align cloud */}
            {Array.from({length: thin ? 7 : 26}, (_, i) => {
              const a = rnd('ac' + i) * Math.PI * 2, d = Math.sqrt(rnd('ad' + i));
              return <circle key={i} cx={AS[0] + (thin ? (i - 3) * 22 : Math.cos(a) * d * 70)} cy={AS[1] + (thin ? 0 : Math.sin(a) * d * 46)} r={7} fill={C.violet} />;
            })}
            {S.on('s2', 8) ? [XS, AS].map((f, j) => { const mx = target[0] + 260, my = target[1]; return <path key={'p' + j} d={`M${f[0]},${f[1]} Q${mx},${my} ${target[0]},${target[1]}`} fill="none" stroke={rgba(C.violet, j === 0 ? 0.3 * (1 - drain) : 0.3 * aOut)} strokeWidth={2} strokeDasharray="4 6" />; }) : null}
            {flowing ? Array.from({length: 8}, (_, i) => {
              const u = ((t / 50 + i / 8) % 1);
              const [x, y] = dot(XS, u, 60);
              return <circle key={'x' + i} cx={x} cy={y} r={6} fill={C.violet} opacity={1 - drain} />;
            }) : null}
            {S.on('s2', 8) && aOut > 0 ? Array.from({length: thin ? 7 : 10}, (_, i) => {
              const u = ((t / 44 + i / (thin ? 7 : 10)) % 1);
              const [x, y] = dot(AS, u, 40);
              return <circle key={'a' + i} cx={x} cy={y} r={6} fill={C.violet} opacity={aOut} />;
            }) : null}
            {merge > 0.6 ? <text x={TP.x + 140} y={TP.y + TP.h * (1 - 0.27) + 8} fill={C.text} fontFamily="sans-serif" fontWeight={700} fontSize={26} opacity={S.lin('27.99s', 10, 12)}>both? none</text> : null}
          </g>
        </Svg>
      ) : null}
      <In at="s2" d={6} x={AS[0] - 100} y={AS[1] - 100} w={200} from="fade"><T s={26} w={700} mono c={C.violet} center>align</T></In>
      <In at="22.59s" x={AS[0] - 140} y={AS[1] - 60} w={280} from="fade"><T s={24} w={600} c={C.dim} center>seven values</T></In>
      <Cap at="31.63s" x={TP.x - 360} y={TP.y + TP.h + 50} w={600} c={C.dim} s={26}>the cloud is empty: nothing gets through</Cap>
      <Illus x={TP.x - 120} y={TP.y - 50} t="illustration" at="s2" />
    </>
  );
};

// ---------------------------------------------------------------- F17 · S4-5 Green, for broken code
const UNRS = [
  ['round_up.assertion.1', 'attempt to add with overflow', '3.6s', 7],
  ['round_up.assertion.2', 'attempt to subtract with overflow', '4.32s', 15],
  ['round_up.assertion.3', 'attempt to divide by zero', '5.48s', 20],
  ['round_up.assertion.4', 'attempt to multiply with overflow', '6.16s', 28],
  ['check_round_up_small.assertion.1', 'assertion failed: r >= x', '8.04s', -1],
] as const;
export const F17: React.FC = () => {
  const S = useS();
  const s = 24, X = 100, Y = 240;
  const g = geo(X, Y, s, true);
  const trace = S.on('s4');
  const tp = S.lin('s4', S.at('23.24s') - S.at('s4'));
  const lastLit = trace ? Math.min(9, 4 + Math.floor(tp * 6)) : -1;
  const unlit = S.on('23.24s');
  const lines = [
    ...ROUND_UP_BUG.map(t => ({t, m: 'c' as any, dim: '23.24s'})),
    {t: ''},
    ...SMALL.map((t, i) => ({t, m: 'h' as any, dim: i + 4 > 9 ? '23.24s' : undefined})),
  ];
  const B = {x: 960, w: 860};
  const sy = (i: number) => 250 + i * 72;
  const outl = S.ease('29.0s', 14);
  return (
    <>
      <H color={C.green}>Green, for broken code</H>
      <CodeCard x={X} y={Y} w={820} s={s} gut lines={lines} />
      {/* the reach trace */}
      {trace ? (
        <div style={{position: 'absolute', left: X + 4, top: g.top(4), width: 812, height: (lastLit - 4 + 1) * g.lh, background: `linear-gradient(90deg, ${rgba(C.amber, 0.2)}, ${rgba(C.amber, 0.06)})`, borderBottom: unlit ? `5px solid ${C.amber}` : undefined}} />
      ) : null}
      {outl > 0 ? <Svg><rect x={X - 8} y={g.top(4) - 8} width={836} height={6 * g.lh + 16} rx={12} fill="none" stroke={C.amber} strokeWidth={3} pathLength={1} style={{strokeDasharray: `${outl} 1`}} /></Svg> : null}
      <Cap at="29.0s" x={X} y={g.top(13) + 20} w={820} c={C.amber} s={30} it={false}>the inputs that got through: none</Cap>
      {/* ? marks on the operators and the assert */}
      {UNRS.map(([, , k, c], i) => S.on(k) ? (
        <div key={i} style={{position: 'absolute', left: c < 0 ? g.col(21) : g.col(c) - 13, top: c < 0 ? g.mid(11) - 14 : g.top(2) - 4}}><StMark st="unr" s={20} word={false} p={S.sp(k)} /></div>
      ) : null)}
      <In at="21.84s" x={g.col(41)} y={g.mid(0) - 18} from="left"><Pill c={C.red} s={22}>still overflows</Pill></In>
      {/* the bay */}
      {UNRS.map(([n, d, k], i) => <FStrip key={i} x={B.x} y={sy(i)} w={B.w} at={k} d={4} s={22} name={n} desc={d} st="unr" />)}
      <FStrip x={B.x} y={sy(5)} w={B.w} at="9.92s" s={22} name="round_up.arithmetic_overflow.1" desc="attempt to divide by zero" st="ok" tag={<Pill c={C.slate} s={18} mono>CBMC</Pill>} />
      <FStrip x={B.x} y={sy(6)} w={B.w} at="9.92s" d={4} s={22} name="round_up.division-by-zero.1" desc="division by zero" st="ok" tag={<Pill c={C.slate} s={18} mono>CBMC</Pill>} />
      <Cap at="9.92s" d={8} x={B.x} y={sy(7) + 2} w={300} c={C.slate} s={24}>from the checker ·</Cap>
      <Cap at="14.48s" x={B.x + 220} y={sy(7) + 2} w={600} c={C.dim} s={24}>reachability not tracked</Cap>
      <Readout x={B.x} y={800} w={640} s={28} at="15.6s" state={S.on('19.68s') ? 'ok' : 'off'} sum={[{t: ' ** 0 of 7 failed (5 unreachable)', c: C.amber}]} />
      <In at="19.68s" x={B.x} y={912} from="fade"><span style={{...txt(22, 600, C.green, true), whiteSpace: 'pre'}}>Complete - 1 successfully verified harnesses, 0 failures, 1 total.</span></In>
    </>
  );
};

// ---------------------------------------------------------------- F18 · S4-6 Two kinds of empty success
export const F18: React.FC = () => {
  const S = useS();
  const P1 = {x: 160, y: 250, w: 740, h: 480}, P2 = {x: 1020, y: 250, w: 740, h: 480};
  const amt = 1 - S.lin('15.52s', 30);
  const fxOn = S.on('15.52s') && !S.on('21.2s');
  const panelsO = 1 - S.lin('20.6s', 18);
  const rise = S.ease('17.36s', 16);
  const bands = S.ease('12.08s', 18);
  const cardsUp = S.on('24.8s');
  const panel = (P: typeof P1, at: string, title: string, child: React.ReactNode, sum: string) => (
    <In at={at} x={P.x - 160} y={P.y - 250} w={P.w} h={P.h} from="fade">
      <div style={{position: 'absolute', left: 0, top: 0, width: P.w, height: P.h, borderRadius: 20, background: C.panel, border: `2px solid ${C.line}`}}>
        <div style={{position: 'absolute', left: 24, top: 16, ...txt(26, 800, C.text)}}>{title}</div>
        {child}
        <Readout x={24} y={P.h - 92} w={460} s={26} state="ok" />
        <div style={{position: 'absolute', left: 24, bottom: 104, ...txt(24, 700, C.amber, true), whiteSpace: 'pre', opacity: S.on('17.36s') ? 0 : 1}}>{sum}</div>
      </div>
    </In>
  );
  const sums = [' ** 0 of 2 failed (1 unreachable)', ' ** 0 of 7 failed (5 unreachable)'];
  return (
    <>
      <H color={C.green}>Two kinds of empty success</H>
      <div style={{opacity: panelsO}}>
        <Fx x={160} y={250} w={1600} h={480} effects={fxOn ? [contrast({amount: Math.max(0, amt)})] : []}>
          {panel(P1, '4.32s', 'an unreachable check', (
            <svg width={P1.w} height={P1.h} style={{position: 'absolute', left: 0, top: 0}}>
              {S.on('4.56s') ? <g opacity={S.lin('4.56s', 12)}><TaxiMini x={250} y={70} s={0.85} stop={S.ease('7.28s', 8)} dashed={S.on('7.28s') ? 1 : 0} /></g> : null}
            </svg>
          ), sums[0])}
          {panel(P2, '8.48s', 'an over-constrained harness', (
            <svg width={P2.w} height={P2.h} style={{position: 'absolute', left: 0, top: 0}}>
              {S.on('9.04s') ? <g opacity={S.lin('9.04s', 12)}><AltTape x={330} y={70} h={250} w={40} s={22} label={false} lilac={[[0, 4294967295, 1 - bands]]} bands={[[0, 99, S.ease('9.04s', 14, 10), 0], [1001, 4294967295, S.ease('9.04s', 14, 14), 0]]} /></g> : null}
              {S.on('12.08s') ? <text x={430} y={70 + 250 * (1 - 0.27) + 8} fill={C.text} fontFamily="sans-serif" fontWeight={700} fontSize={22} opacity={bands}>nothing in both</text> : null}
            </svg>
          ), sums[1])}
        </Fx>
      </div>
      <Illus x={1620} y={206} t="illustration" at="4.32s" />
      {/* the summary lines, lifted out of the grey */}
      {S.on('17.36s') ? [P1, P2].map((P, i) => (
        <div key={i} style={{position: 'absolute', left: P.x + 24, top: P.y + P.h - 104 - 30 - rise * 60 * (1 - S.lin('24.8s', 12)) - S.ease('24.8s', 16) * 170, ...txt(30, 700, C.amber, true), whiteSpace: 'pre'}}>
          {sums[i].slice(0, sums[i].indexOf('('))}
          <span style={{position: 'relative', borderRadius: 99, padding: '0 6px', outline: S.on('20.32s') ? `3px solid ${C.amber}` : undefined, outlineOffset: 4, boxShadow: S.on('20.32s') ? `0 0 18px ${rgba(C.amber, 0.6)}` : undefined}}>{sums[i].slice(sums[i].indexOf('('))}</span>
        </div>
      )) : null}
      <Cap at="17.36s" d={10} x={160} y={800} w={1600} center c={C.amber} s={32} it={false} out="24.8s">read the unreachable count</Cap>
      {cardsUp ? <Cap at="24.8s" x={160} y={520} w={1600} center c={C.text} s={34} it={false}>ask a different kind of question</Cap> : null}
      <In at="26.88s" x={360} y={620} w={540} from="up">
        <div style={{borderRadius: 18, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.1), padding: '22px 28px', textAlign: 'center'}}>
          <div style={{...txt(34, 700, C.teal, true)}}>assert!(c)</div>
          <div style={{...txt(34, 700, C.text), marginTop: 8}}>can this fail?</div>
        </div>
      </In>
      <In at="28.8s" x={1020} y={620} w={540} from="up">
        <div style={{borderRadius: 18, border: `3px solid ${ROSE}`, background: rgba(ROSE, 0.1), padding: '22px 28px', textAlign: 'center'}}>
          <div style={{...txt(34, 700, ROSE, true)}}>kani::cover!(c)</div>
          <div style={{...txt(34, 700, C.text), marginTop: 8}}>can this happen?</div>
        </div>
      </In>
    </>
  );
};
