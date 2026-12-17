// Scenes for section 9: Writing a logically atomic function
import React from 'react';
import {C, M, In, H, Svg, Arrow, Ring, rgba, useS} from '../kit';
import {CodeCard, Mark} from '../verus';
import {Illus} from '../fx';
import {Tx, KeyGlyph, MiniKey, Envelope, Coin, Msg, ResLine, ExpTag, CallLine, Question, codeY, codeX, mono, txt, lerp, ip, along, clamp01, TEAL, GOLD, BLUE, LIL} from '../motifs';

const ln = (t: string, m: '' | 'e' | 's' | 'p' = 'e', extra: any = {}) => ({t, m, ...extra});

// ---------------------------------------------------------------- F24 reset, logically atomic
const RESET_SIG = [
  ln('fn reset(var: &PAtomicU64)', 'e'),
  ln('    atomically (atomic_update) {', 's'),
  ln('        (perm: PermissionU64) -> (commit: Commit<PermissionU64>),', 's'),
  ln('        requires', 's'),
  ln('            perm@.patomic == var.id(),', 's'),
  ln('        ensures', 's'),
  ln('            commit@@.patomic == perm@.patomic,', 's'),
  ln('            commit@@.value == 0,', 's'),
  ln('        outer_mask any,', 's'),
  ln('        inner_mask none,', 's'),
  ln('    },', 's'),
];
const bodyLines = (v: string, twice = false) => [
  ln('{', ''),
  ln('    try_open_atomic_update!(atomic_update, mut perm => {', 'p'),
  ln(`        var.store(Tracked(&mut perm), ${v});`, 'e'),
  ln('        Tracked(Commit(perm))', 'p'),
  ln('    });', 'p'),
  ...(twice ? [ln('    try_open_atomic_update!(atomic_update, mut perm => { … });', 'p', {at: '49.5s', c: M.bad})] : []),
  ln('}', ''),
];
/** Animation S9-1: a gold second card docks under reset's contract, with ports for the key in and out; the
    envelope's tear strip is pulled, the key stores 0 and leaves in a Commit sleeve; mask gates; then three ways
    to get it wrong: no gold line, a 1 refused at the port, a tear strip already gone. */
export const F24: React.FC = () => {
  const S = useS();
  const CX = 1160, CY = 580, CW = 600, CH = 190;
  const port = (top: boolean) => ({x: CX + CW / 2, y: top ? CY : CY + CH});
  const tear = S.ease('19.7s', 14);
  const keyIn = S.ease('23.9s', 18);
  const keyOut = S.ease('27.8s', 22);
  const ph2 = S.on('s2') && !S.on('s3');
  const ph3 = S.on('s3') && !S.on('s4');
  const ph4 = S.on('s4');
  const zero = S.on('25.2s');
  let kp: [number, number] | null = null;
  if (S.on('23.9s') && !S.on('s2')) kp = keyOut > 0 ? along([[CX + 300, CY + 130], [port(false).x + 60, CY + CH + 70]], keyOut) : along([[CX + 460, 330], [port(true).x, CY - 30], [CX + 300, CY + 130]], keyIn);
  const one = S.ease('44.8s', 20);
  const refuse = ph3 && S.on('47.9s') ? S.ease('47.9s', 14) : 0;
  const ph = S.on('36.7s') ? S.ease('36.7s', 200) : 0;
  const blink = S.on('39.1s') && ph2 ? (Math.floor(S.f / 6) % 2 ? 1 : 0.3) : 0;
  return (
    <>
      <H color={GOLD}>reset, logically atomic</H>
      <ExpTag />
      <CodeCard x={100} y={260} w={920} s={22} gut lines={RESET_SIG} hl={[{at: '6.0s', a: 2, b: 11, c: GOLD, until: '9.4s'}, {at: '9.4s', a: 3, b: 3, c: GOLD, until: '15.2s'}, {at: '15.2s', a: 8, b: 8, c: GOLD, until: 's1'}, {at: '30.6s', a: 9, b: 10, c: GOLD, until: 's2'}]} />
      {!S.on('s2') || ph4 ? <CodeCard x={100} y={650} w={920} s={22} gut lines={bodyLines('0', true)} hl={[{at: 's1', a: 2, b: 5, c: TEAL, until: 's2'}]} /> : null}
      {ph2 ? <CodeCard x={100} y={650} w={920} s={22} gut lines={[ln('{', ''), ln('}', '')]} /> : null}
      {ph3 ? <CodeCard x={100} y={650} w={920} s={22} gut lines={bodyLines('1')} hl={[{at: 's3', a: 3, b: 3, c: M.bad}]} /> : null}
      {/* the two cards */}
      <div style={{position: 'absolute', left: CX, top: 380, width: CW, height: 90, borderRadius: 12, background: '#f3efe6', border: `3px solid ${TEAL}`, padding: '8px 16px', boxSizing: 'border-box'}}>
        <div style={txt(24, 800, '#6b5f45')}>ORDINARY CONTRACT</div>
        <div style={mono(24, '#22252c', 700)}>fn reset(var: &amp;PAtomicU64)</div>
      </div>
      {S.on('6.0s') ? (
        <div style={{position: 'absolute', left: CX, top: lerp(CY + 60, CY, S.ease('6.0s', 16)), width: CW, height: CH, opacity: S.lin('6.0s', 10), borderRadius: 14, background: rgba(GOLD, 0.1), border: `4px solid ${GOLD}`, boxSizing: 'border-box', padding: '12px 18px'}}>
          <div style={txt(24, 800, GOLD)}>ATOMICALLY</div>
          <div style={{...mono(24, C.text, 700), marginTop: 50, background: S.on('18.2s') ? rgba(GOLD, 0.25) : undefined, display: 'inline-block', padding: '0 6px', borderRadius: 6, color: refuse ? M.bad : C.text}}>commit@@.value == 0</div>
          {/* the mask gates */}
          {S.on('30.6s') ? (
            <div style={{position: 'absolute', right: 16, top: 54, display: 'flex', flexDirection: 'column', gap: 10, opacity: S.lin('30.6s', 10)}}>
              {[['outer: any', true], ['inner: none', false]].map(([t, open]) => (
                <div key={t as string} style={{display: 'flex', alignItems: 'center', gap: 10}}>
                  <svg width={36} height={30}><line x1={4} y1={2} x2={4} y2={28} stroke={C.slate} strokeWidth={4} /><line x1={32} y1={2} x2={32} y2={28} stroke={C.slate} strokeWidth={4} />{open ? <line x1={4} y1={4} x2={18} y2={-6} stroke={M.ok} strokeWidth={4} /> : <line x1={4} y1={15} x2={32} y2={15} stroke={M.bad} strokeWidth={4} />}</svg>
                  <span style={mono(24, C.text, 700)}>{t as string}</span>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
      {/* the ports */}
      {S.on('9.4s') ? <><div style={{position: 'absolute', left: port(true).x - 30, top: CY - 10, width: 60, height: 20, borderRadius: 8, background: '#0b0c10', border: `3px solid ${GOLD}`}} /><Tx x={CX - 110} y={CY - 52} s={24} mn w={700} c={GOLD} o={S.lin('9.4s', 10)}>perm: PermissionU64</Tx></> : null}
      {S.on('11.0s') ? <><div style={{position: 'absolute', left: port(false).x - 30, top: CY + CH - 10, width: 60, height: 20, borderRadius: 8, background: '#0b0c10', border: `3px solid ${GOLD}`}} /><Tx x={CX - 130} y={CY + CH + 18} s={24} mn w={700} c={GOLD} o={S.lin('11.0s', 10)}>commit: Commit&lt;PermissionU64&gt;</Tx></> : null}
      {/* the envelope, its tear strip */}
      {!ph2 && !ph3 ? (
        <>
          <Envelope x={CX + 400} y={230} s={0.75} flap={tear} label="" o={S.on('19.0s') ? S.lin('19.0s', 10) : 0} seal={tear > 0 ? C.slate : TEAL} />
          {S.on('19.0s') && tear < 1 ? <div style={{position: 'absolute', left: CX + 400, top: 232, width: 165 * (1 - tear), height: 6, background: C.text, opacity: 0.9}} /> : null}
        </>
      ) : null}
      {kp ? <MiniKey x={kp[0]} y={kp[1]} t={keyOut > 0.3 ? (zero ? 'Commit · 0' : '') : zero ? 'perm · 0' : 'perm'} /> : null}
      <Mark x={CX + CW - 60} y={CY + CH + 20} kind="ok" at="29.2s" out="s2" s={44} />
      {/* three ways to get it wrong */}
      <In at="s2" x={1100} y={250} w={700}><Tx x={0} y={0} s={26} w={700} c={M.bad} width={700}>Three ways to get it wrong</Tx></In>
      {ph2 ? (
        <>
          <CallLine x={1180} y={870} w={560} ticks={[{t: 'entry', f: 0.02, below: true}, {t: 'return', f: 0.98, below: true}]} />
          <div style={{position: 'absolute', left: 1440, top: 810, width: 40, height: 120, borderRadius: 8, border: `3px dashed ${GOLD}`, opacity: blink}} />
          {S.on('36.7s') ? <Svg><polygon points={`${1180 + 560 * ph - 12},830 ${1180 + 560 * ph + 12},830 ${1180 + 560 * ph},852`} fill={GOLD} /></Svg> : null}
        </>
      ) : null}
      <Msg x={100} y={880} at="39.1s" out="s3" w={980} s={22} t="cannot show atomic update resolves at end of function" sub={['unresolved atomic update']} />
      {ph3 && one > 0 ? <MiniKey x={port(false).x + 40} y={lerp(CY + CH + 130, CY + CH + 60, one) + 50 * refuse} t="Commit · 1" c={refuse ? M.bad : TEAL} /> : null}
      <Msg x={100} y={880} at="47.9s" out="s4" w={980} s={22} t="cannot show atomic postcondition holds at end of block" />
      {ph4 ? <Tx x={CX + 120} y={300} s={24} w={700} c={M.bad} o={S.lin('49.5s', 10)}>tear strip already gone</Tx> : null}
      <Msg x={100} y={900} at="50.5s" w={980} s={22} kind="error[E0382]" t="use of moved value: `atomic_update`" />
      <Illus x={1640} y={960} at="9.4s" />
    </>
  );
};

// ---------------------------------------------------------------- F25 increment's promise
const INC_SIG = [
  ln('fn increment(var: &PAtomicU64) -> (out: u64)', 'e'),
  ln('    atomically (atomic_update) {', 's'),
  ln('        (perm: PermissionU64)', 's'),
  ln('            -> (res: Result<PermissionU64, (PermissionU64, OpenInvariantCredit)>),', 's'),
  ln('        …', 's'),
  ln('        ensures match res {', 's'),
  ln('            Err((p, _)) => p@ == perm@,', 's'),
  ln('            Ok(p) => p@.patomic == perm@.patomic', 's'),
  ln('                  && p@.value == perm@.value.wrapping_add(1),', 's'),
  ln('        },', 's'),
  ln('        …', 's'),
  ln('    },', 's'),
  ln('    ensures', 's'),
  ln('        out == perm@.value,', 's'),
];
/** A passbook for the counter, open on two pages: before and after. */
const Passbook: React.FC<{x: number; y: number; left: string[]; right: string[]; o?: number; newLine?: number}> = ({x, y, left, right, o = 1, newLine = 0}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, display: 'flex', boxShadow: '0 14px 34px rgba(0,0,0,0.5)'}}>
    {[left, right].map((pg, k) => (
      <div key={k} style={{width: 210, minHeight: 150, padding: '10px 14px', background: '#efe7d2', borderRadius: k ? '0 10px 10px 0' : '10px 0 0 10px', borderLeft: k ? '3px solid #b9ab8a' : undefined, boxSizing: 'border-box'}}>
        <div style={txt(24, 700, '#7a6c4c')}>{k ? 'after' : 'before'}</div>
        {pg.map((l, i) => <div key={i} style={{...mono(26, '#22252c', 700), opacity: k && i === pg.length - 1 && newLine ? newLine : 1}}>{l}</div>)}
      </div>
    ))}
  </div>
);
/** Animation S9-2: the key as a passbook and a passbook printer: no new line on abort, one new line on commit;
    a wrap dial; out copied from the balance at the commit; a credit coin handed back with the abort. */
export const F25: React.FC = () => {
  const S = useS();
  const PX = 1300, PY = 270;
  const inA = S.on('7.0s') ? Math.sin(clamp01((S.f - S.at('7.0s')) / 40) * Math.PI) : 0;
  const inC = S.on('13.7s') ? Math.sin(clamp01((S.f - S.at('13.7s')) / 40) * Math.PI) : 0;
  const commit = S.on('13.7s', 20);
  const coin = S.ease('26.3s', 20), coinBack = S.ease('28.4s', 26);
  const cp = along([[PX + 60, PY + 170], [PX - 40, PY + 300], [330, 860]], coinBack ? 0.3 + 0.7 * coinBack : 0.3 * coin);
  const out = S.ease('23.3s', 22);
  return (
    <>
      <H color={GOLD}>increment's promise</H>
      <ExpTag />
      <CodeCard x={100} y={260} w={1120} s={22} gut lines={INC_SIG} hl={[{at: '4.9s', a: 4, b: 4, c: GOLD, until: 's1'}, {at: 's1', a: 7, b: 7, c: C.slate, until: 's2'}, {at: 's2', a: 8, b: 9, c: GOLD, until: 's3'}, {at: '18.7s', a: 13, b: 14, c: BLUE, until: 's4'}, {at: 's4', a: 4, b: 4, c: GOLD}]} />
      {/* the passbook printer */}
      {S.on('4.9s') ? (
        <div style={{opacity: S.lin('4.9s', 10)}}>
          <div style={{position: 'absolute', left: PX, top: PY, width: 460, height: 170, borderRadius: 16, background: 'linear-gradient(180deg, #5c6372, #3a404c)', border: `3px solid ${C.slate}`}}>
            <div style={{position: 'absolute', left: 30, top: 20, ...txt(24, 700, C.text)}}>passbook printer</div>
            <div style={{position: 'absolute', left: 30, right: 30, top: 70, height: 18, borderRadius: 8, background: '#0b0c10'}} />
            <div style={{position: 'absolute', left: 30, top: 110, ...mono(24, '#c9ced8', 700)}}>Err · abort</div>
            <div style={{position: 'absolute', right: 30, top: 110, ...mono(24, GOLD, 700)}}>Ok · commit</div>
          </div>
          <Illus x={PX} y={PY + 180} />
        </div>
      ) : null}
      {S.on('4.9s') ? (
        <div style={{position: 'absolute', left: 0, top: -140 * Math.max(inA, inC)}}>
          <Passbook x={PX + 10} y={PY + 240} left={['value 3']} right={commit ? ['value 3', 'value 4'] : ['value 3']} newLine={commit ? S.lin('13.7s', 10, 20) : 0} o={S.lin('4.9s', 10)} />
        </div>
      ) : null}
      {S.on('8.9s') && !S.on('s2') ? <Tx x={PX + 10} y={PY + 440} s={26} w={700} c={C.dim} o={S.lin('8.9s', 10)}>identical</Tx> : null}
      {S.on('10.6s') && !S.on('s2') ? <svg width={50} height={30} viewBox="0 0 44 28" style={{position: 'absolute', left: PX + 150, top: PY + 440, opacity: S.lin('10.6s', 8)}}><path d="M2,14 Q22,-2 42,14 Q22,30 2,14 Z" fill="none" stroke={C.text} strokeWidth={3} /><circle cx={22} cy={14} r={6} fill={C.text} /></svg> : null}
      {S.on('16.3s') && !S.on('s3') ? <Tx x={PX + 240} y={PY + 440} s={26} w={700} c={GOLD}>one higher</Tx> : null}
      {S.on('17.0s') ? (
        <div style={{position: 'absolute', left: PX + 10, top: PY + 500, display: 'flex', alignItems: 'center', gap: 14, opacity: S.lin('17.0s', 10)}}>
          <svg width={70} height={70}><circle cx={35} cy={35} r={30} fill="none" stroke={C.slate} strokeWidth={4} /><line x1={35} y1={35} x2={35 + 24 * Math.sin(S.ease('17.0s', 20) * Math.PI * 2)} y2={35 - 24 * Math.cos(S.ease('17.0s', 20) * Math.PI * 2)} stroke={GOLD} strokeWidth={4} strokeLinecap="round" /></svg>
          <span style={mono(26, C.text, 700)}>u64::MAX → 0</span>
        </div>
      ) : null}
      {/* out: the value at the moment of the commit */}
      {S.on('23.3s') ? (
        <>
          <Svg><Arrow x1={PX + 20} y1={PY + 320} x2={lerp(PX + 20, 1260, out)} y2={lerp(PY + 320, 800, out)} at="23.3s" color={BLUE} w={4} /></Svg>
          <Tx x={1100} y={810} s={30} mn w={700} c={BLUE} o={out}>out = 3</Tx>
        </>
      ) : null}
      {/* the credit, handed back */}
      <Tx x={150} y={900} s={26} w={700} c={C.dim} o={S.lin('26.3s', 10)}>the caller</Tx>
      {S.on('26.3s') ? <><Coin x={cp[0]} y={cp[1]} r={30} /><Tx x={cp[0] + 40} y={cp[1] - 16} s={24} mn w={700} c={GOLD}>OpenInvariantCredit</Tx></> : null}
    </>
  );
};

// ---------------------------------------------------------------- F26 increment's proof
const PROOF_TOP = [
  ln('let wrapped_au = try_open_atomic_update!(au, perm => {', 'p'),
  ln('    curr = var.load(Tracked(&perm));', 'e'),
  ln('    Tracked(Err((perm, credit)))', 'p'),
  ln('});', 'p'),
  ln('proof { au = wrapped_au.get().tracked_unwrap_err() };', 'p'),
];
const PROOF_LOOP = [
  ln('loop invariant au == atomic_update {', 'e'),
  ln('    …', 'e'),
  ln('    let maybe_au = try_open_atomic_update!(au, mut perm => {', 'p'),
  ln('        res = var.compare_exchange_weak(Tracked(&mut perm), curr, next);', 'e'),
  ln('        Tracked(match res { Ok(_) => Ok(perm), Err(_) => Err((perm, credit)) })', 'p'),
  ln('    });', 'p'),
  ln('    match res {', 'e'),
  ln('        Ok(_) => return curr,', 'e'),
  ln('        Err(new) => { proof { au = maybe_au.get().tracked_unwrap_err() }; curr = new; },', 'e'),
  ln('    }', 'e'),
  ln('}', 'e'),
];
/** The lap track: a circle with one gate at angle 0 (right); a marker carries the envelope round. */
export const LapTrack: React.FC<{cx: number; cy: number; r: number; gate?: string; marker?: number | null; o?: number; env?: boolean; snap?: number}> = ({cx, cy, r, gate = C.slate, marker = null, o = 1, env = true, snap = 0}) => {
  if (o <= 0) return null;
  const N = 60;
  // snap: the circle opens at the left and straightens into a segment through the centre line
  const pts = Array.from({length: N + 1}, (_, i) => {
    const a = Math.PI + (i / N) * Math.PI * 2;
    const c: [number, number] = [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    const l: [number, number] = [cx - Math.PI * r + (i / N) * Math.PI * 2 * r, cy];
    return [lerp(c[0], l[0], snap), lerp(c[1], l[1], snap)];
  });
  const mk = marker === null ? null : [cx + r * Math.cos(marker), cy + r * Math.sin(marker)];
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <Svg>
        <path d={`M${pts.map(p => p.join(',')).join(' L')}`} fill="none" stroke={rgba(C.slate, 0.8)} strokeWidth={14} strokeLinecap="round" />
        <path d={`M${pts.map(p => p.join(',')).join(' L')}`} fill="none" stroke={C.bg} strokeWidth={2} strokeDasharray="10 12" />
        {snap === 0 ? <rect x={cx + r - 24} y={cy - 6} width={48} height={12} rx={4} fill={gate} /> : null}
        {mk ? <circle cx={mk[0]} cy={mk[1]} r={12} fill={TEAL} /> : null}
      </Svg>
      {mk && env ? <Envelope x={mk[0] - 44} y={mk[1] - 80} s={0.4} label="" /> : null}
    </div>
  );
};
/** Animation S9-3: the envelope opened over the load and returned in an Err sleeve; the loop as a lap track with one
    gate per lap; the laps unrolled onto the timeline; tags for the two loop attributes and a lap counter at ∞. */
export const F26: React.FC = () => {
  const S = useS();
  const TCX = 1580, TCY = 560, TR = 130;
  // envelope over the load line
  const open1 = S.on('4.4s') && !S.on('7.2s') ? S.ease('4.4s', 10) : 0;
  const sleeve = S.on('7.2s') && !S.on('11.0s', 20) ? 1 - S.ease('11.0s', 20) : 0;
  let mAng: number | null = null;
  if (S.on('14.6s')) {
    if (!S.on('20.0s')) mAng = lerp(Math.PI, Math.PI * 2, S.ease('14.6s', Math.round((18.2 - 14.6) * 30)));
    else if (!S.on('23.0s')) mAng = Math.PI * 2;
    else mAng = Math.PI * 2 + Math.PI * 2 * S.ease('24.2s', 120);
  }
  const exit = S.on('21.0s') && !S.on('23.0s') ? S.ease('21.0s', 20) : 0;
  const gate = S.on('20.0s') && !S.on('23.4s') ? GOLD : C.slate;
  const unroll = S.on('s2');
  const TLX = 200, TLY = 920, TLW = 1000;
  return (
    <>
      <H color={GOLD}>increment's proof</H>
      <ExpTag />
      <CodeCard x={100} y={260} w={1180} s={22} gut lines={PROOF_TOP} hl={[{at: '4.4s', a: 1, b: 3, c: TEAL, until: '11.0s'}, {at: '11.0s', a: 5, b: 5, c: TEAL, until: 's1'}]} />
      <CodeCard x={100} y={460} w={1180} s={22} gut lines={PROOF_LOOP} hl={[{at: '18.2s', a: 3, b: 6, c: TEAL, until: '20.0s'}, {at: '20.0s', a: 8, b: 8, c: GOLD, until: '23.4s'}, {at: '23.4s', a: 9, b: 9, c: C.slate, until: 's2'}]} />
      {/* the first open, and the Err sleeve */}
      {!S.on('s1') ? (
        <>
          <Envelope x={1380} y={270} s={0.8} flap={open1} o={S.lin('1.5s', 10)} label="" />
          {sleeve > 0 ? (
            <div style={{position: 'absolute', left: 1360, top: 280, width: 220, height: 130, borderRadius: 12, border: `4px solid ${C.slate}`, background: rgba(C.slate, 0.35), opacity: sleeve, transform: `translateX(${(1 - S.ease('7.2s', 12)) * 80 + (S.on('11.0s') ? 260 * S.ease('11.0s', 20) : 0)}px)`}}>
              <div style={{position: 'absolute', left: 12, top: 6, ...mono(26, C.text, 700)}}>Err</div>
              <div style={{position: 'absolute', left: 12, top: 60}}><KeyGlyph s={30} /></div>
              <Coin x={160} y={82} r={22} />
            </div>
          ) : null}
          {S.on('13.0s') ? <Tx x={1380} y={430} s={24} w={700} c={TEAL}>the envelope, in hand again</Tx> : null}
        </>
      ) : null}
      {/* the lap track */}
      {S.on('14.6s') && !unroll ? <LapTrack cx={TCX} cy={TCY} r={TR} gate={gate} marker={exit > 0 ? null : mAng} o={S.lin('14.6s', 10)} /> : null}
      {exit > 0 ? <Envelope x={TCX + TR + 20 + exit * 60} y={TCY - 60 - exit * 120} s={0.4} label="" seal={GOLD} /> : null}
      {S.on('20.0s') && !S.on('23.4s') ? <Tx x={TCX + TR + 40} y={TCY - 16} s={26} mn w={700} c={GOLD}>Ok</Tx> : null}
      {S.on('23.4s') && !unroll ? <Tx x={TCX + TR + 40} y={TCY - 16} s={26} mn w={700} c={C.slate}>Err ↺</Tx> : null}
      {S.on('28.3s') && !unroll ? <Tx x={TCX - 80} y={TCY - 16} s={26} mn w={700} c={C.text}>curr = new</Tx> : null}
      {/* the laps, unrolled */}
      {unroll ? (
        <>
          <CallLine x={TLX} y={TLY} w={TLW} ticks={[
            {t: '↺', f: 0.12, c: C.slate, o: S.lin('30.4s', 8)}, {t: '↺', f: 0.32, c: C.slate, o: S.lin('31.4s', 8)}, {t: '↺ …', f: 0.52, c: C.slate, o: 0.6 * S.lin('32.4s', 8)}, {t: '✓', f: 0.85, c: GOLD, o: S.lin('34.2s', 8)},
          ]} draw={S.ease('s2', 20)} />
          <Mark x={TLX + TLW + 30} y={TLY - 30} kind="ok" at="35.0s" s={48} />
          <LapTrack cx={TCX} cy={TCY} r={TR} marker={null} o={1} />
        </>
      ) : null}
      {S.on('40.1s') ? <Tx x={1380} y={760} s={24} mn w={700} c={C.text}>no decreases clause</Tx> : null}
      {S.on('42.3s') ? <Tx x={1380} y={800} s={26} w={700} c={GOLD}>laps: ∞</Tx> : null}
      {S.on('44.6s') ? <Tx x={1380} y={840} s={24} mn w={700} c={C.text}>loop_isolation(false)</Tx> : null}
      <Illus x={1660} y={960} at="14.6s" />
    </>
  );
};

// ---------------------------------------------------------------- F27 Your turn: one try
const ONE_TRY = [
  ln('{', ''),
  ln('    …', 'e'),
  ln('    let wrapped_au = try_open_atomic_update!(au, perm => {', 'p'),
  ln('        curr = var.load(Tracked(&perm));', 'e'),
  ln('        Tracked(Err((perm, credit)))', 'p'),
  ln('    });', 'p'),
  ln('    proof { au = wrapped_au.get().tracked_unwrap_err() };', 'p'),
  ln('', ''),
  ln('    // one try, no retry loop', ''),
  ln('    let next = curr.wrapping_add(1);', 'e'),
  ln('    let res;', 'e'),
  ln('    try_open_atomic_update!(au, mut perm => {', 'p'),
  ln('        res = var.compare_exchange_weak(Tracked(&mut perm), curr, next);', 'e'),
  ln('        Tracked(Ok(perm))     // commit, whatever happened', 'p'),
  ln('    });', 'p'),
  ln('    curr', 'e'),
  ln('}', ''),
];
/** Animation S9-4: the lap track snaps into one straight segment; one gate whose two exits both feed one gold seal;
    the countdown; then two red marks. */
export const F27: React.FC = () => {
  const S = useS();
  const snap = S.ease('2.2s', 22);
  const SY = 480, SX0 = 1240;
  return (
    <>
      <H color={GOLD}>Your turn: one try</H>
      <ExpTag />
      <CodeCard x={100} y={260} w={1060} s={22} gut lines={[ln('    ensures out == perm@.value,', 's')]} marks={[{at: '23.2s', line: 1, a: 12, b: 30, c: M.bad}]} />
      <CodeCard x={100} y={340} w={1060} s={22} gut lines={ONE_TRY} hl={[{at: '3.6s', a: 3, b: 7, c: C.slate, until: '7.0s'}, {at: '7.0s', a: 12, b: 15, c: GOLD, until: 's1'}]}
        marks={[{at: '19.2s', line: 12, a: 4, b: 44, c: M.bad, wave: true}]} />
      <LapTrack cx={1520} cy={SY} r={90} snap={snap} marker={null} env={false} />
      {S.on('5.0s') ? <Tx x={SX0 + 30} y={SY - 70} s={36} w={800} c={C.slate} o={S.lin('5.0s', 10)}>↺</Tx> : null}
      {S.on('5.0s') ? <Tx x={SX0 + 10} y={SY + 20} s={24} w={600} c={C.dim} o={S.lin('5.0s', 10)}>load, abort</Tx> : null}
      {S.on('9.0s') ? <div style={{position: 'absolute', left: 1480, top: SY - 40, width: 14, height: 80, borderRadius: 4, background: C.slate, opacity: S.lin('9.0s', 8)}} /> : null}
      {S.on('9.0s') ? <Tx x={1420} y={SY + 50} s={24} w={600} c={C.dim} o={S.lin('9.0s', 8)}>one cmpxchg</Tx> : null}
      {S.on('9.7s') ? <Envelope x={1690} y={SY - 46} s={0.45} label="" seal={GOLD} o={S.lin('9.7s', 8)} /> : null}
      {S.on('9.7s') ? <Tx x={1680} y={SY + 30} s={24} w={700} c={GOLD} o={S.lin('9.7s', 8)}>commit</Tx> : null}
      {S.on('10.6s') ? (
        <>
          <Svg>
            <path d={`M1496,${SY - 20} Q1600,${SY - 110} 1690,${SY - 20}`} fill="none" stroke={M.ok} strokeWidth={4} opacity={S.lin('10.6s', 10)} />
            <path d={`M1496,${SY + 20} Q1600,${SY + 110} 1690,${SY + 20}`} fill="none" stroke={M.bad} strokeWidth={4} opacity={S.lin('10.6s', 10)} />
          </Svg>
          <Tx x={1580} y={SY - 120} s={28} w={800} c={M.ok}>✓</Tx>
          <Tx x={1580} y={SY + 74} s={28} w={800} c={M.bad}>✗</Tx>
        </>
      ) : null}
      <Illus x={1640} y={SY + 140} at="2.2s" />
      <Question at="s1" x={1220} y={650} w={600}>This version tries the compare-exchange once and commits. Does it verify?</Question>
      <Ring x={1760} y={160} />
      <Msg x={1220} y={800} at="19.2s" w={600} s={22} t="cannot show atomic postcondition" sub={['holds at end of block']} />
      <Msg x={1220} y={890} at="23.2s" w={600} s={22} t="postcondition not satisfied" />
      <ResLine x={1220} y={965} at="s2" v={5} e={1} s={22} />
    </>
  );
};

// ---------------------------------------------------------------- F28 Why one try fails
/** Animation S9-5: the one try split into two lanes: a claim tag that fits, and one that falls; the bottom lane bends
    into the lap track; cut again, the envelope reaches the closing brace unspent, and a day-end ledger won't balance. */
export const F28: React.FC = () => {
  const S = useS();
  const split = S.ease('0.0s', 30, 6);
  const TY = 380, BY = 640, X0 = 160, X1 = 1760;
  const fall = S.on('22.3s') ? S.ease('22.3s', 24) : 0;
  const bend = S.ease('29.9s', 20);
  const cut = S.on('s2');
  const envP = S.on('32.6s') ? S.ease('32.6s', 60) : 0;
  return (
    <>
      <H color={GOLD}>Why one try fails</H>
      <ExpTag />
      <Svg>
        <line x1={X0} y1={lerp(510, TY, split)} x2={X1} y2={lerp(510, TY, split)} stroke={C.slate} strokeWidth={6} strokeLinecap="round" />
        <line x1={X0} y1={lerp(510, BY, split)} x2={X1} y2={lerp(510, BY, split)} stroke={C.slate} strokeWidth={6} strokeLinecap="round" />
        {bend > 0 ? <path d={`M${X1},${BY} C${X1 + 60},${BY + 320 * bend} ${X0 - 60},${BY + 320 * bend} ${X0},${BY}`} fill="none" stroke={C.slate} strokeWidth={6} strokeDasharray={cut ? '8 16' : undefined} opacity={cut ? 0.25 : bend} /> : null}
      </Svg>
      <Tx x={X0} y={TY - 90} s={26} w={700} c={M.ok} o={S.lin('3.6s', 10)}>it succeeds</Tx>
      <Tx x={X0} y={BY - 90} s={26} w={700} c={M.bad} o={S.lin('s1', 10)}>another thread got in first</Tx>
      {/* top lane */}
      {S.on('3.6s') ? <Tx x={560} y={TY - 50} s={30} mn w={700} c={M.ok}>cmpxchg(3, 4) ✓</Tx> : null}
      {S.on('6.3s') ? <Tx x={1000} y={TY - 50} s={30} mn w={700}>value: 4</Tx> : null}
      {S.on('8.9s') ? <div style={{position: 'absolute', left: 1240, top: TY - 60 + 30 * (1 - S.sp('8.9s')), padding: '4px 14px', borderRadius: 8, background: rgba(M.ok, 0.2), border: `3px solid ${M.ok}`, ...mono(28, C.text, 700)}}>value == 3 + 1 ✓</div> : null}
      {/* bottom lane */}
      {S.on('13.0s') ? <Tx x={260} y={BY - 50} s={30} mn w={700}>load: 6</Tx> : null}
      {S.on('15.2s') ? <><Svg><Arrow x1={560} y1={BY + 110} x2={560} y2={BY + 10} at="15.2s" color={C.orange} w={4} /></Svg><Tx x={580} y={BY + 60} s={26} mn w={700} c={C.orange}>other thread: 6 ⇒ 7</Tx></> : null}
      {S.on('17.4s') ? <Tx x={880} y={BY - 50} s={30} mn w={700} c={M.bad}>cmpxchg(6, 7) ✗</Tx> : null}
      {S.on('17.4s') ? <Tx x={1260} y={BY - 50} s={30} mn w={700}>value: 7</Tx> : null}
      {S.on('21.4s') && fall < 1 ? <div style={{position: 'absolute', left: 1480, top: BY - 60 + fall * 260, transform: `rotate(${fall * 40}deg)`, opacity: 1 - fall, padding: '4px 14px', borderRadius: 8, background: rgba(GOLD, 0.2), border: `3px solid ${GOLD}`, ...mono(28, C.text, 700)}}>value == 8</div> : null}
      {S.on('22.3s') ? <Tx x={1500} y={BY + 20} s={26} w={700} c={M.bad} o={S.lin('22.3s', 10)}>it isn't</Tx> : null}
      {S.on('29.9s') && !cut ? <Tx x={760} y={BY + 170} s={26} w={700} c={C.dim}>abort and try again: the loop</Tx> : null}
      {/* s2: commit on ✓, abort on ✗, no loop */}
      {cut ? <Tx x={760} y={BY + 170} s={26} w={700} c={M.bad}>no loop</Tx> : null}
      {cut ? <Tx x={X1 - 60} y={BY + 20} s={44} mn w={700} c={C.text}>{'}'}</Tx> : null}
      {S.on('32.6s') ? <Envelope x={lerp(1320, X1 - 150, envP)} y={BY + 40} s={0.4} label="" /> : null}
      {S.on('32.6s') ? <Tx x={1100} y={BY + 54} s={36} w={800} c={C.slate}>↺</Tx> : null}
      <Msg x={100} y={880} at="36.0s" w={1100} s={22} t="cannot show atomic update resolves at end of function" sub={['unresolved atomic update']} />
      <ResLine x={100} y={970} at="36.0s" v={5} e={1} s={22} />
      {S.on('38.4s') ? (
        <div style={{position: 'absolute', left: 1280, top: 800, width: 520, padding: '12px 18px', borderRadius: 10, background: '#efe7d2', boxSizing: 'border-box', opacity: S.lin('38.4s', 8)}}>
          <div style={txt(24, 800, '#7a6c4c')}>DAY-END LEDGER</div>
          <div style={{...mono(24, '#22252c', 700), display: 'flex', justifyContent: 'space-between'}}><span>increment call</span><span style={{color: '#b3261e'}}>commit: pending</span></div>
          <div style={{...mono(24, '#b3261e', 700), borderTop: '2px solid #7a6c4c', marginTop: 4}}>totals ≠ — won't close</div>
        </div>
      ) : null}
      <Illus x={1600} y={250} t="for example" />
    </>
  );
};
