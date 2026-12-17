// Scenes for section 7: 60 seconds, 20 rounds (S7-1 two displays, S7-2 tape loops with leader, S7-3 the jog wheel).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, Ring} from '../kit';
import {CodeCard, CBMC, Mark} from '../kani';
import {Illus} from '../fx';
import {Cap, Shell, KTab, Mono, Lamp, Counter, LockIcon, mix, clamp01} from '../motifs';

// ---------------------------------------------------------------- shared: a tape with turns, a head and white leader
const CW = 36, CG = 2, TW = 11;
const turnX = (x0: number, i: number) => i <= 20 ? x0 + (i - 1) * (CW + CG) : x0 + 20 * (CW + CG) + (i - 21) * TW;
const TapeRun: React.FC<{x0: number; y: number; full?: number; tail?: number; leader?: number; head?: number; bound?: boolean; o?: number; leaderO?: number}> =
  ({x0, y, full = 20, tail = 0, leader, head, bound = true, o = 1, leaderO = 1}) => (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      {Array.from({length: full}, (_, k) => {
        const i = k + 1;
        if (leader !== undefined && i >= leader) return null;
        return <div key={k} style={{position: 'absolute', left: turnX(x0, i), top: y, width: CW, height: 44, borderRadius: 5, background: '#3b3324', border: '2px solid #6b5a3a', boxSizing: 'border-box', fontFamily: MONO, fontSize: 18, color: '#d8c7a0', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i % 5 === 0 || i === 1 ? i : ''}</div>;
      })}
      {tail > 0 ? Array.from({length: Math.round(44 * tail)}, (_, k) => (
        <div key={'t' + k} style={{position: 'absolute', left: turnX(x0, 21 + k), top: y + 4, width: TW - 2, height: 36, borderRadius: 3, background: rgba('#6b5a3a', 0.45)}} />
      )) : null}
      {leader !== undefined ? <div style={{position: 'absolute', left: turnX(x0, leader), top: y - 2, width: 64, height: 48, borderRadius: 6, background: '#f3efe6', opacity: leaderO, fontFamily: FONT, fontSize: 16, fontWeight: 800, color: '#3a3f49', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>leader</div> : null}
      {bound ? <div style={{position: 'absolute', left: turnX(x0, 21) - 4, top: y - 20, width: 6, height: 84, borderRadius: 3, background: C.gold}} /> : null}
      {head !== undefined ? <div style={{position: 'absolute', left: turnX(x0, Math.max(1, head)) + CW / 2 - 14 + (head > 20 ? 0 : 0), top: y - 34, width: 0, height: 0, borderLeft: '14px solid transparent', borderRight: '14px solid transparent', borderTop: `22px solid ${C.text}`}} /> : null}
    </div>
  );

// ---------------------------------------------------------------- S7-1 · Two limits on every automatic harness
export const F16: React.FC = () => {
  const S = useS();
  const roll = S.on('27.36s') ? S.ease('27.36s', 24) : 0;
  return (
    <>
      <In at={0} x={100} y={180} w={640} h={220} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.08), padding: '18px 26px'}}>
          <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.teal}}>automatic harness</div>
          <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.teal, marginTop: 30}}>x = any(); f(x)</div>
        </div>
      </In>
      <CBMC x={1450} y={180} s={0.9} at={0} d={6} />
      <Illus x={780} y={140} at="7.12s" />
      {/* the two displays clip on */}
      <In at="7.12s" x={780} y={190} from="left">
        <div style={{padding: 8, background: '#0b0c10', border: `3px solid ${C.slate}`, borderRadius: 10, fontFamily: MONO, fontSize: 56, fontWeight: 700, color: C.red, letterSpacing: 4, textShadow: `0 0 12px ${rgba(C.red, 0.7)}`}}>1:00</div>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, textAlign: 'center', marginTop: 6}}>timeout</div>
      </In>
      {S.on('9.76s') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('9.76s', 8)}}><Counter x={1030} y={190} v="020" s={56} label="loop bound" roll={Math.sin(Math.PI * roll) * 0.5} /></div> : null}
      {S.on('13.76s') ? <><Lamp x={1050} y={360} r={14} on={S.lin('13.76s', 8)} c={C.green} /><div style={{position: 'absolute', left: 1076, top: 344, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text, opacity: S.lin('13.76s', 8)}}>unwinding checks: on</div></> : null}
      {S.on('17.20s') ? <div style={{position: 'absolute', left: 1076, top: 384, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.red, opacity: S.lin('17.20s', 8)}}>more turns needed ⇒ FAILURE</div> : null}

      {/* a harness you wrote: bare clips */}
      <In at="s3" x={100} y={470} w={640} h={180} from="up">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.04), padding: '18px 26px'}}>
          <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.text}}>a harness you wrote</div>
          <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.teal, marginTop: 22}}>#[kani::proof]</div>
        </div>
      </In>
      {S.on('21.20s') ? [0, 1].map(k => <div key={k} style={{position: 'absolute', left: 780 + k * 150, top: 520, width: 110, height: 70, boxSizing: 'border-box', border: `3px dashed ${rgba(C.slate, 0.7)}`, borderRadius: 10, opacity: S.lin('21.20s', 8, k * 3)}} />) : null}
      <Cap at="24.60s" x={1080} y={535} w={500} s={30} c={C.dim}>its usual limits</Cap>

      {/* changing them */}
      <Shell x={100} y={700} s={26} at="27.36s" parts={[{t: 'cargo kani autoharness ', at: 0}, {t: '-Z autoharness', at: 0, c: C.orange, lock: true}, {t: ' --default-unwind N', at: '27.36s', c: C.gold}]} />
      <Shell x={100} y={800} s={26} at="30.72s" parts={[{t: 'cargo kani autoharness ', at: 0}, {t: '-Z autoharness', at: 0, c: C.orange, lock: true}, {t: ' --harness-timeout …', at: '30.72s', c: C.text}, {t: ' -Z unstable-options', at: '33.60s', c: C.orange, lock: true}]} />
      {S.on('30.72s', 12) ? <Mono x={100} y={910} s={23} c={C.red} w={700} style={{opacity: S.lin('30.72s', 8, 12)}}>error: The `--harness-timeout` option is unstable and requires `-Z unstable-options` to be used.</Mono> : null}
    </>
  );
};

// ---------------------------------------------------------------- S7-2 · Pause: which loop gets through?
export const F17: React.FC = () => {
  const S = useS();
  const X0 = 330, DY = 660, BY = 830;
  const dHead = S.on('s2') ? mix(0, 10, clamp01((S.f - S.at('s2')) / (S.at('27.87s') - S.at('s2')))) : 0;
  const bHead = S.on('29.39s') ? mix(0, 20, S.ease('29.39s', 40)) : 0;
  const tail = S.on('33.99s') ? S.ease('33.99s', 30) : 0;
  const countOn = S.on('14.08s') ? S.lin('14.08s', 8) : 0;
  return (
    <>
      <CodeCard x={100} y={150} w={600} s={24} gut title="digits" lines={['pub fn digits(mut n: u32) -> u32 {', '    let mut count = 1;', '    while n >= 10 {', '        n /= 10;', '        count += 1;', '    }', '    count', '}'].map(t => ({t, m: 'c' as const}))} hl={[{at: '4.72s', a: 4, b: 4, c: C.gold}]} />
      <CodeCard x={760} y={150} w={640} s={24} gut title="bit_count" lines={['pub fn bit_count(mut n: u64) -> u32 {', '    let mut count = 0;', '    while n != 0 {', '        count += (n & 1) as u32;', '        n >>= 1;', '    }', '    count', '}'].map(t => ({t, m: 'c' as const}))} hl={[{at: '10.76s', a: 5, b: 5, c: C.gold}]} />
      <In at="16.72s" out="s2" x={100} y={500} w={1300} from="fade">
        <div style={{display: 'inline-block', padding: '14px 28px', borderRadius: 16, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.1), fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.text}}>Each loop is unrolled 20 times. Which function passes?</div>
      </In>
      <KTab x={100} y={500} s={26} rows={[{c: ['loops', 'digits', '#[kani::proof]', 'Success'], at: '27.87s'}, {c: ['loops', 'bit_count', '#[kani::proof]', 'Failure'], at: '29.39s'}]} />
      <Ring x={1760} y={160} />

      {/* tape loops with white leader */}
      <Illus x={1420} y={620} at={0} d={10} />
      {[{n: 'digits', y: DY, lead: 10, head: dHead}, {n: 'bit_count', y: BY, lead: tail > 0 ? 65 : undefined, head: bHead}].map((r, i) => (
        <React.Fragment key={r.n}>
          <In at={0} d={10 + i * 4} x={X0} y={r.y - 66} from="fade"><Mono x={0} y={0} s={24} c={C.blue} w={700}>{r.n}</Mono></In>
          <In at={0} d={10 + i * 4} x={0} y={0} from="fade"><TapeRun x0={X0} y={r.y} leader={r.lead} head={S.on(i ? '29.39s' : 's2') ? r.head : undefined} tail={i ? tail : 0} leaderO={i ? tail : 1} /></In>
          {countOn > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: countOn}}><Counter x={110} y={r.y - 22} v="020" s={40} /></div> : null}
        </React.Fragment>
      ))}
      <Mark x={1150} y={DY - 6} s={54} kind="ok" at="27.87s" label="Success" />
      {S.on('29.39s', 30) ? <Mono x={X0} y={BY + 60} s={24} c={C.red} w={700} style={{opacity: S.lin('29.39s', 8, 30)}}>Failed Checks: unwinding assertion loop 0</Mono> : null}
      {S.on('33.99s') ? <div style={{position: 'absolute', left: turnX(X0, 64) - 10, top: BY - 44, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.dim, opacity: tail}}>64</div> : null}

      {/* the reminder under the table */}
      {S.on('37.03s') ? (
        <div style={{position: 'absolute', left: 100, top: 935, opacity: S.lin('37.03s', 8), fontFamily: MONO, fontSize: 21, color: '#c9ced8', whiteSpace: 'pre', lineHeight: 1.5}}>
          <div>Note that `kani autoharness` sets default --harness-timeout of 60s and --default-unwind of 20.</div>
          <div>If verification failed because of timing out or <span style={{color: S.on('47.59s') ? C.gold : '#c9ced8', fontWeight: S.on('47.59s') ? 700 : 500, background: S.on('47.59s') ? rgba(C.gold, 0.16) : undefined}}>too low of an unwinding bound</span>, try passing larger values …</div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S7-3 · Raise the bound
export const F18: React.FC = () => {
  const S = useS();
  const X0 = 330, TY = 330;
  const v65 = S.on('3.12s');
  const counter = S.on('17.20s') ? '065' : S.on('13.84s') ? '064' : v65 ? '065' : '020';
  const run = S.on('4.24s') ? S.ease('4.24s', 40) : 0;
  // the jog wheel: zoomed turns 60..66 under a fixed head
  const ZX = 760, ZW = 110;
  const pos = S.on('17.20s') ? mix(64, 65, S.ease('17.20s', 10)) : S.on('13.84s') ? 64 : S.on('10.64s') ? mix(64, 65, S.ease('10.64s', 10)) : S.on('9.20s') ? mix(61, 64, S.ease('9.20s', 16)) : 61;
  const wheel = (pos - 60) * 60;
  const tick = S.on('24.80s') ? Math.min(65, Math.floor((S.f - S.at('24.80s')) / 0.6)) : 0;
  return (
    <>
      <Shell x={100} y={140} s={26} at={0} parts={[{t: 'kani autoharness ', at: 0}, {t: '-Z autoharness', at: 0, c: C.orange, lock: true}, {t: ' loops.rs', at: 0}, {t: ' --default-unwind 65', at: '3.12s', c: C.gold}]} />
      <Counter x={100} y={TY - 16} v={counter} s={40} />
      <Mono x={X0} y={TY - 64} s={24} c={C.blue} w={700}>bit_count</Mono>
      <TapeRun x0={X0} y={TY} leader={65} tail={1} head={run > 0 ? mix(20, 65, run) : 20} bound={!v65} />
      {v65 ? <div style={{position: 'absolute', left: turnX(X0, 65) + 70, top: TY - 16, width: 6, height: 84, borderRadius: 3, background: C.gold}} /> : null}
      <KTab x={100} y={430} s={26} rows={[
        {c: ['loops', 'digits', '#[kani::proof]', 'Success'], at: 0},
        {c: ['loops', 'bit_count', '#[kani::proof]', run >= 1 ? 'Success' : 'Failure'], at: 0, hl: '23.64s', hc: C.green},
      ]} />
      {!S.on('6.56s', 10) ? <Mono x={100} y={520} s={21} c="#c9ced8" style={{opacity: 1 - (S.on('6.56s') ? S.lin('6.56s', 10) : 0)}}>Note that `kani autoharness` sets default --harness-timeout of 60s and --default-unwind of 20.</Mono> : null}
      {S.on('6.56s') ? <Mono x={100} y={520} s={26} c={C.text} w={700} style={{opacity: S.lin('6.56s', 10, 6)}}>Complete - 2 successfully verified functions, 0 failures, 2 total.</Mono> : null}

      {/* s2: the jog wheel scrubs turn 64 to 65 */}
      {S.on('s2') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('s2', 10)}}>
          <div style={{position: 'absolute', left: ZX - 330, top: 640, width: 760, height: 120, overflow: 'hidden', borderRadius: 12, border: `2px solid ${C.line}`, background: '#121419'}}>
            {[58, 59, 60, 61, 62, 63, 64, 65, 66, 67].map(t => {
              const x = 330 + (t - pos) * ZW - ZW / 2 + 4;
              const lead = t >= 65;
              return <div key={t} style={{position: 'absolute', left: x, top: 22, width: ZW - 8, height: 76, borderRadius: 8, boxSizing: 'border-box', background: lead ? '#f3efe6' : '#3b3324', border: lead ? 'none' : '2px solid #6b5a3a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: lead ? FONT : MONO, fontSize: lead ? 22 : 30, fontWeight: 800, color: lead ? '#3a3f49' : '#d8c7a0'}}>{t === 65 ? 'leader' : lead ? '' : t}</div>;
            })}
          </div>
          <div style={{position: 'absolute', left: ZX - 16, top: 606, width: 0, height: 0, borderLeft: '16px solid transparent', borderRight: '16px solid transparent', borderTop: `26px solid ${C.text}`}} />
          <div style={{position: 'absolute', left: ZX - 40, top: 770, width: 80, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>head</div>
          {/* the wheel */}
          <div style={{position: 'absolute', left: 1220, top: 590, width: 220, height: 220, borderRadius: 999, background: 'radial-gradient(circle, #4a5160, #2b3039)', border: `5px solid ${C.slate}`, transform: `rotate(${wheel}deg)`}}>
            {Array.from({length: 12}, (_, k) => <div key={k} style={{position: 'absolute', left: 106, top: 6, width: 8, height: 22, background: rgba(C.text, 0.5), transformOrigin: '4px 104px', transform: `rotate(${k * 30}deg)`}} />)}
            <div style={{position: 'absolute', left: 140, top: 50, width: 34, height: 34, borderRadius: 99, background: '#1d2027', border: `3px solid ${C.slate}`}} />
          </div>
          <div style={{position: 'absolute', left: 1220, top: 822, width: 220, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>jog wheel</div>
          <Illus x={1480} y={600} />
        </div>
      ) : null}
      <Cap at="10.64s" out="13.84s" x={100} y={850} w={1100} s={32} c={C.text}>the 65th unrolling sees the loop end</Cap>
      {S.on('13.84s') ? <Cap at="13.84s" out="17.20s" x={100} y={850} w={1100} s={32} c={C.dim}>with 64: one click short, tape still under the head</Cap> : null}
      <Mark x={1480} y={700} s={60} kind="bad" at="15.76s" out="17.20s" label="Failure" />

      {/* s3: every turn checked */}
      {tick > 0 ? (
        <div style={{position: 'absolute', left: 100, top: 930, display: 'flex', gap: 4, alignItems: 'center'}}>
          {Array.from({length: tick}, (_, k) => <div key={k} style={{width: 20, height: 30, borderRadius: 4, background: rgba(C.green, 0.85)}} />)}
          {tick >= 65 ? <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.green, marginLeft: 12}}>65 turns</span> : null}
        </div>
      ) : null}
    </>
  );
};
void T; void LockIcon;
