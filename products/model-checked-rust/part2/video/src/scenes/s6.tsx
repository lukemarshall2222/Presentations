// Scenes for section 6: Overflow and arithmetic (S6-1, S6-2, S6-3, S6-4)
import React from 'react';
import {C, M, FONT, MONO, rgba, useS, In, H, Svg, Arrow, Ring} from '../kit';
import {CodeCard, Stamp} from '../kani';
import {Illus} from '../fx';
import {Pin, Readout, sumRow, verRow, entry, Cap, txt, lerp, clamp01, hatch, mo, gridBg, bell} from '../motifs';

// ---------------------------------------------------------------- S6-1 · Division by zero
export const F16: React.FC = () => {
  const S = useS();
  const cols = S.on('11.04s') ? 0 : S.on('10.40s') ? 1 : S.on('9.84s') ? 2 : 3;
  const snap = S.ease('11.04s', 10);
  const SX = 1150, SY = 250, SW = 670, SH = 360;
  return (
    <>
      <H color={C.red}>Division by zero</H>
      <CodeCard x={100} y={240} w={920} s={24} gut lines={[
        {t: 'fn get_wrapped(i: usize, a: &[u32]) -> u32 {', m: 'c'}, {t: '    if a.len() == 0 {', m: 'c', out: '2.80s'}, {t: '        return 0;', m: 'c', out: '2.80s'}, {t: '    }', m: 'c', out: '2.80s'},
        {t: '    return a[i % a.len() + 1];', m: 'c', out: '6.16s'}, {t: '    return a[i % a.len()];', m: 'c', at: '6.16s'}, {t: '}', m: 'c'},
      ]} marks={[{at: '8.04s', line: 6, a: 15, b: 16, c: C.gold}]} />
      {/* a sheet divided into len columns, until there are none */}
      {S.on('9.28s') ? (
        <div style={{position: 'absolute', left: SX, top: SY, width: SW, height: SH, opacity: S.lin('9.28s', 8)}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 12, border: `2.5px solid ${rgba(C.violet, 0.7)}`, background: rgba(C.violet, 0.08)}} />
          {cols > 1 ? Array.from({length: cols - 1}, (_, i) => <div key={i} style={{position: 'absolute', left: (SW / cols) * (i + 1) - 2, top: 0, width: 4, height: SH, background: C.violet}} />) : null}
          {cols > 0 ? Array.from({length: cols}, (_, i) => <div key={'l' + i} style={{position: 'absolute', left: (SW / cols) * i, width: SW / cols, top: SH / 2 - 20, textAlign: 'center', ...txt(30, 700, rgba(C.text, 0.7), true)}}>{i}</div>) : (
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.red)}}>no columns at all</div>
          )}
          <div style={{position: 'absolute', left: 0, top: SH + 14, ...txt(32, 700, C.text, true)}}>len = <span style={{color: cols ? C.text : C.red}}>{cols}</span></div>
        </div>
      ) : null}
      {/* the % sign, its divider snapping red */}
      {S.on('8.04s') ? (
        <svg style={{position: 'absolute', left: 1600, top: SY + SH + 10, overflow: 'visible', opacity: S.lin('8.04s', 10)}} width={140} height={140} viewBox="0 0 140 140">
          <circle cx={36} cy={34} r={20} fill="none" stroke={C.gold} strokeWidth={9} />
          <circle cx={104} cy={106} r={20} fill="none" stroke={C.gold} strokeWidth={9} />
          <line x1={112} y1={14} x2={70 + 6 * snap} y2={70 - 10 * snap} stroke={snap ? C.red : C.gold} strokeWidth={10} strokeLinecap="round" />
          <line x1={70 - 6 * snap} y1={70 + 10 * snap} x2={28} y2={126} stroke={snap ? C.red : C.gold} strokeWidth={10} strokeLinecap="round" />
        </svg>
      ) : null}
      <Illus x={SX + SW - 170} y={SY - 44} at="9.28s" />
      <Readout x={100} y={620} w={1000} s={22} at="13.28s" rows={[sumRow(1, 350, '(7 unreachable)', '13.28s'), {t: 'Failed Checks: attempt to calculate the remainder with a divisor of zero', at: '16.00s'}, verRow(false, '16.00s')]} />
    </>
  );
};

// ---------------------------------------------------------------- S6-2 · Adding two numbers
export const F17: React.FC = () => {
  const S = useS();
  const RX = 100, RW = 1260, RY = 600;
  const aw = 0.62, bw = 0.55;
  const ra = S.ease('5.92s', 14), rb = S.ease('5.92s', 14, 10);
  const over = S.ease('8.00s', 18);
  const wrap = S.ease('20.88s', 18);
  const bEnd = lerp(aw + bw * 0.78, aw + bw, over);
  const ghost = S.on('27.56s') ? S.lin('27.56s', 14) * (1 - S.lin('27.56s', 16, 34)) : 0;
  return (
    <>
      <H color={C.red}>Adding two numbers</H>
      <CodeCard x={100} y={240} w={1000} s={22} gut at="2.88s" lines={[
        {t: 'fn simple_addition(a: u32, b: u32) -> u32 { return a + b; }', m: 'c', out: '20.88s'},
        {t: 'fn simple_addition(a: u32, b: u32) -> u32 { return a.wrapping_add(b); }', m: 'c', at: '20.88s'},
      ]} />
      <CodeCard x={1150} y={240} w={680} s={22} gut at="2.88s" d={6} title="harness" lines={[
        {t: 'let a: u32 = kani::any();', m: 'k'}, {t: 'let b: u32 = kani::any();', m: 'k'}, {t: 'simple_addition(a, b);', m: 'c'},
      ]} />
      {/* the u32 ruler and two rods laid end to end */}
      <In at="s1" x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: RX, top: RY, width: RW, height: 4, background: C.dim}} />
        {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: RX + i * RW - 2, top: RY - 12, width: 4, height: 28, background: C.dim}} />)}
        <div style={{position: 'absolute', left: RX, top: RY + 22, ...txt(26, 500, C.dim, true)}}>0</div>
        <div style={{position: 'absolute', left: RX + RW - 200, top: RY + 22, width: 200, textAlign: 'right', ...txt(26, 500, C.dim, true)}}>4,294,967,295</div>
        <div style={{position: 'absolute', left: RX + RW + 10, top: RY - 80, width: 400, height: 120, background: hatch(C.slate, 0.12, 16), borderRadius: 10}} />
      </In>
      {ra > 0 ? <div style={{position: 'absolute', left: RX, top: RY - 52, width: RW * aw * ra, height: 36, borderRadius: 8, background: rgba(C.violet, 0.55), border: `2px solid ${C.violet}`, ...txt(24, 800, C.text, true), paddingLeft: 12, boxSizing: 'border-box'}}>a</div> : null}
      {rb > 0 ? (() => {
        const x0 = RX + RW * aw, x1 = RX + RW * Math.min(1, lerp(aw, bEnd, rb));
        const offEnd = RW * Math.max(0, bEnd - 1);
        return <>
          <div style={{position: 'absolute', left: x0, top: RY - 52, width: x1 - x0, height: 36, borderRadius: 8, background: rgba(C.violet, 0.35), border: `2px solid ${C.violet}`, ...txt(24, 800, C.text, true), paddingLeft: 12, boxSizing: 'border-box'}}>b</div>
          {offEnd > 0 && wrap < 1 ? <div style={{position: 'absolute', left: RX + RW, top: RY - 52, width: offEnd * over * (1 - wrap), height: 36, borderRadius: 8, background: rgba(C.red, 0.35), border: `2px dashed ${C.red}`}} /> : null}
          {wrap > 0 ? <div style={{position: 'absolute', left: RX, top: RY + 64, width: offEnd * wrap, height: 30, borderRadius: 8, background: rgba(C.violet, 0.35), border: `2px dashed ${C.violet}`}} /> : null}
        </>;
      })() : null}
      {wrap > 0 ? <Svg><path d={`M${RX + RW},${RY + 20} C${RX + RW - 100},${RY + 140} ${RX + 300},${RY + 140} ${RX + 80},${RY + 98}`} fill="none" stroke={C.violet} strokeWidth={3} strokeDasharray="10 8" opacity={wrap} /></Svg> : null}
      <In at="11.12s" x={RX + RW + 30} y={RY - 160} from="left"><div style={{...txt(28, 700, C.red)}}>debug: panics</div></In>
      <In at="13.28s" x={RX + RW + 30} y={RY + 50} from="left"><div style={{...txt(28, 700, C.amber)}}>release: wraps silently</div></In>
      <In at="15.60s" x={RX + RW + 30} y={RY + 92} from="left"><div style={{...txt(24, 600, C.dim)}}>unless overflow checks are on</div></In>
      <Readout x={100} y={760} w={1000} s={22} at="8.92s" out="20.88s" rows={[sumRow(1, 1), {t: 'Failed Checks: attempt to add with overflow'}, {t: ' File: "src/overflow.rs", line 7, in overflow::simple_addition'}]} />
      <Readout x={100} y={760} w={720} s={24} at="23.68s" rows={[sumRow(0, 0), verRow(true)]} />
      {/* an empty check sheet */}
      {S.on('23.68s') ? (
        <div style={{position: 'absolute', left: 900, top: 760, width: 520, height: 230, opacity: S.lin('23.68s', 10), borderRadius: 10, background: '#f3efe6'}}>
          <div style={{position: 'absolute', left: 18, top: 10, ...txt(26, 800, '#23262d')}}>{S.on('26.44s') ? 'checks: 0' : 'checks:'}</div>
          {[0, 1, 2, 3].map(i => <div key={i} style={{position: 'absolute', left: 18, right: 18, top: 70 + i * 40, height: 2, background: '#c9c2b2'}} />)}
          {ghost > 0 ? <div style={{position: 'absolute', left: 30, top: 36 - (1 - ghost) * 30, opacity: ghost, display: 'flex', alignItems: 'center', gap: 14}}><span style={{...txt(34, 800, C.red, true)}}>+</span><span style={{...txt(22, 700, '#5a5f6a')}}>the only check there was</span></div> : null}
        </div>
      ) : null}
      <Illus x={1440} y={940} at="23.68s" />
    </>
  );
};

// ---------------------------------------------------------------- the ruler with flags (S6-3, S6-4)
const RX = 200, RW = 1300;
const Flag: React.FC<{x: number; y: number; t: string; c?: string; o?: number}> = ({x, y, t, c = C.violet, o = 1}) => (
  <div style={{position: 'absolute', left: x - 3, top: y - 70, opacity: o}}>
    <div style={{width: 4, height: 70, background: C.text}} />
    <div style={{position: 'absolute', left: 4, top: 0, padding: '2px 10px', borderRadius: '0 8px 8px 0', background: c, ...txt(24, 800, C.bg, true)}}>{t}</div>
  </div>
);
const Ruler: React.FC<{y: number; w?: number; lo?: string; hi?: string; o?: number; label?: string}> = ({y, w = RW, lo = '0', hi = '4,294,967,295', o = 1, label}) => (
  <div style={{position: 'absolute', left: RX, top: y, width: w, opacity: o}}>
    <div style={{height: 4, background: C.dim}} />
    <div style={{position: 'absolute', left: -2, top: -12, width: 4, height: 28, background: C.dim}} />
    <div style={{position: 'absolute', right: -2, top: -12, width: 4, height: 28, background: C.dim}} />
    <div style={{position: 'absolute', left: 0, top: 18, ...txt(24, 500, C.dim, true)}}>{lo}</div>
    <div style={{position: 'absolute', right: 0, top: 18, ...txt(24, 500, C.dim, true)}}>{hi}</div>
    {label ? <div style={{position: 'absolute', left: -110, top: -14, ...txt(24, 700, C.dim, true)}}>{label}</div> : null}
  </div>
);
/** A surveyor's chain from x0 to x1 (px), drawn link by link to progress p; links past `redFrom` are red. */
const Chain: React.FC<{x0: number; x1: number; y: number; p: number; lit?: number; redBelow?: number}> = ({x0, x1, y, p, lit = -1, redBelow}) => {
  const n = Math.max(1, Math.round(Math.abs(x1 - x0) / 30));
  const dir = Math.sign(x1 - x0) || 1;
  const L = Math.abs(x1 - x0) / n;
  const shown = Math.floor(n * p + 0.001);
  return (
    <>
      {Array.from({length: shown}, (_, i) => {
        const cx = x0 + dir * (i + 0.5) * L;
        const red = redBelow !== undefined && cx < redBelow;
        const isLit = i === lit;
        return <div key={i} style={{position: 'absolute', left: cx - L * 0.55, top: y - 9 + (i % 2 ? 0 : 0), width: L * 1.1, height: 18, borderRadius: 9, boxSizing: 'border-box', border: `3.5px solid ${red ? C.red : isLit ? C.gold : '#c9bfa3'}`, background: isLit ? rgba(C.gold, 0.4) : 'transparent', boxShadow: isLit ? `0 0 14px ${C.gold}` : undefined, transform: i % 2 ? 'scaleY(0.6)' : undefined}} />;
      })}
    </>
  );
};

// ---------------------------------------------------------------- S6-3 · Pause: the midpoint
export const F18: React.FC = () => {
  const S = useS();
  const RY = 680;
  const fx = (v: number) => RX + RW * v;
  const lo = 0.55;
  const hi = S.on('37.12s') ? lerp(0.8, 0.3, S.ease('37.12s', 20)) : 0.8;
  const rods = S.ease('6.56s', 14), over = S.ease('7.84s', 18);
  const chain1 = S.on('16.64s') && !S.on('37.12s') ? S.lin('16.64s', 40) : 0;
  const chain2 = S.on('39.60s') ? S.lin('39.60s', 40) : 0;
  const after = S.on('s3', 3);
  return (
    <>
      <H color={C.amber}>Pause: the midpoint</H>
      <CodeCard x={100} y={240} w={820} s={24} gut at="1.60s" lines={[
        {t: 'fn find_midpoint(low: u32, high: u32) -> u32 {', m: 'c'}, {t: '    return (low + high) / 2;', m: 'c', out: '14.40s'}, {t: '    return low + (high - low) / 2;', m: 'c', at: '14.40s'}, {t: '}', m: 'c'},
      ]} hl={[{at: '14.40s', a: 3, b: 3, c: C.blue, until: '16.64s'}]} />
      <CodeCard x={100} y={420} w={620} s={22} gut at="s2" title="harness (unchanged)" lines={[
        {t: 'let a: u32 = kani::any();', m: 'k'}, {t: 'let b: u32 = kani::any();', m: 'k'}, {t: 'find_midpoint(a, b);', m: 'c'},
      ]} hl={[{at: '21.56s', a: 1, b: 2, c: C.violet, until: '26.32s'}]} />
      {/* binary-search inset */}
      {S.on('4.24s') && !S.on('s1') ? (
        <div style={{position: 'absolute', left: 980, top: 250, opacity: S.lin('4.24s', 8) * (1 - S.lin('6.30s', 6))}}>
          <div style={{display: 'flex', gap: 6}}>{[2, 5, 8, 12, 16, 23, 38, 56, 72].map((v, i) => <div key={i} style={{width: 54, height: 50, borderRadius: 6, border: `2px solid ${i === 4 ? C.gold : C.slate}`, background: i < 4 ? rgba(C.slate, 0.05) : rgba(C.slate, 0.18), opacity: i < 4 ? 0.4 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(22, 600, C.text, true)}}>{v}</div>)}</div>
          <div style={{marginTop: 8, ...txt(24, 600, C.dim)}}>one halving step: look at the middle</div>
          <div style={{position: 'absolute', left: 0, top: -40}}><Illus x={0} y={0} /></div>
        </div>
      ) : null}
      <In at="12.88s" x={980} y={250} w={560} from="fade"><div style={{...txt(28, 700, C.gold), whiteSpace: 'normal', opacity: S.on('s2') ? 0.5 : 1}}>a bug that sat in binary searches for years</div></In>
      {/* the ruler */}
      <In at="1.60s" x={0} y={0} from="fade">
        <Ruler y={RY} />
        <div style={{position: 'absolute', left: RX + RW + 6, top: RY - 60, width: 300, height: 120, background: hatch(C.slate, 0.12, 16), borderRadius: 10}} />
        <div style={{position: 'absolute', left: 0, top: RY - 60, width: RX - 4, height: 120, background: hatch(C.slate, 0.12, 16), borderRadius: 10}} />
      </In>
      {S.on('1.60s') ? <>
        <Flag x={fx(lo)} y={RY} t="low" />
        <Flag x={fx(hi)} y={RY} t="high" />
        {!S.on('14.40s') ? <Flag x={fx((lo + hi) / 2)} y={RY} t="mid" c={C.blue} o={S.lin('1.60s', 10, 8)} /> : null}
      </> : null}
      {rods > 0 && !S.on('s2') ? <>
        <div style={{position: 'absolute', left: RX, top: RY + 60, width: RW * lo * rods, height: 30, borderRadius: 8, background: rgba(C.violet, 0.5), ...txt(22, 800, C.text, true), paddingLeft: 10, boxSizing: 'border-box'}}>low</div>
        <div style={{position: 'absolute', left: RX + RW * lo, top: RY + 60, width: RW * lerp(0.4, 0.62, over) * rods, height: 30, borderRadius: 8, background: rgba(C.violet, 0.3), border: `2px solid ${over > 0.5 ? C.red : C.violet}`, ...txt(22, 800, C.text, true), paddingLeft: 10, boxSizing: 'border-box'}}>high</div>
      </> : null}
      {chain1 > 0 ? <Chain x0={fx(lo)} x1={fx(0.8)} y={RY - 16} p={chain1} lit={chain1 >= 1 ? 5 : -1} /> : null}
      {chain2 > 0 ? <Chain x0={fx(lo)} x1={RX - 180} y={RY - 16} p={chain2} redBelow={RX} /> : null}
      {S.on('41.08s') ? <>
        <Pin x={fx(hi)} y={RY + 110} p={S.sp('41.08s')} />
        <Pin x={fx(lo)} y={RY + 110} p={S.sp('41.08s', 3)} flag="high < low" />
      </> : null}
      <In at="26.32s" x={760} y={430} w={760} from="fade">
        <div style={{padding: '16px 24px', borderRadius: 16, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.1), ...txt(34, 700, C.text), whiteSpace: 'normal'}}>No more {mo('low + high')}. Does Kani accept it now?</div>
      </In>
      <Ring x={1760} y={160} />
      <Readout x={100} y={820} w={1000} s={22} at="9.36s" out="14.40s" rows={[...entry(1, 'overflow_quicksort::find_midpoint.assertion.1', false, 'attempt to add with overflow'), sumRow(1, 3)]} />
      {after ? <Readout x={100} y={820} w={1000} s={22} at="s3" d={3} rows={[sumRow(1, 4), {t: 'Failed Checks: attempt to subtract with overflow', at: '33.00s'}, verRow(false, '33.00s')]} /> : null}
      <Illus x={RX + RW - 160} y={RY + 70} at="16.64s" />
    </>
  );
};

// ---------------------------------------------------------------- S6-4 · Assume, then prove it right
const Station: React.FC<{x: number; y: number; c?: string; o?: number}> = ({x, y, c = C.teal, o = 1}) => (
  <svg style={{position: 'absolute', left: x - 30, top: y - 60, overflow: 'visible', opacity: o}} width={60} height={60}>
    <line x1={30} y1={10} x2={8} y2={60} stroke={c} strokeWidth={4} /><line x1={30} y1={10} x2={52} y2={60} stroke={c} strokeWidth={4} /><line x1={30} y1={10} x2={30} y2={60} stroke={c} strokeWidth={4} />
    <rect x={18} y={0} width={24} height={14} rx={3} fill={c} />
  </svg>
);
export const F19: React.FC = () => {
  const S = useS();
  const R1 = 640, R2 = 800;
  const fx = (v: number) => RX + RW * v;
  const lo = 0.3, hi = 0.8, mid = 0.55;
  const M = [fx(mid), R1];
  const A = [RX - 60, R1 - 70], B = [RX + 1560 + 40, R2 - 70];
  const tether = S.ease('3.12s', 16) * (1 - S.ease('30.68s', 14));
  const sight1 = S.ease('9.80s', 30) * (1 - S.lin('s2', 10));
  const sight2 = S.on('35.60s') ? S.ease('35.60s', 30) : 0;
  const sp = Math.max(sight1, sight2);
  const caller = S.ease('24.24s', 20);
  return (
    <>
      <H color={C.green}>Assume, then prove it right</H>
      <CodeCard x={100} y={240} w={900} s={22} gut title="harness" lines={[
        {t: 'let a: u32 = kani::any();', m: 'k'}, {t: 'let b: u32 = kani::any();', m: 'k'}, {t: 'kani::assume(a <= b);', m: 'h', at: '1.76s', out: '30.68s'},
        {t: 'let result = find_midpoint(a, b);', m: 'c', at: '4.72s'}, {t: 'assert!(result as u64 == (a as u64 + b as u64) / 2);', m: 'h', at: '4.72s'},
      ]} />
      {S.on('19.44s') && !S.on('30.68s') ? <div style={{position: 'absolute', left: 470, top: 240 + 32 + 11 + 2 * 31.9, display: 'flex', alignItems: 'center', gap: 8, opacity: S.lin('19.44s', 10) * (1 - S.lin('30.68s', 10))}}>
        <svg width={26} height={30}><line x1={3} y1={2} x2={3} y2={30} stroke={C.text} strokeWidth={3} /><path d="M4,3 L24,9 L4,16 Z" fill={C.orange} /></svg>
        <span style={{...txt(24, 700, C.orange)}}>a new way to call it wrong</span>
      </div> : null}
      <CodeCard x={1060} y={240} w={780} s={22} gut title="find_midpoint" lines={[
        {t: 'fn find_midpoint(low: u32, high: u32) -> u32 {', m: 'c'}, {t: '    return low + (high - low) / 2;', m: 'c', out: '27.28s'}, {t: '    return ((low as u64 + high as u64) / 2) as u32;', m: 'c', at: '27.28s'}, {t: '}', m: 'c'},
      ]} />
      {/* the two rulers */}
      <Ruler y={R1} label="u32" />
      {S.on('9.80s') ? <Ruler y={R2} w={1560} hi="" label="u64" o={S.lin('9.80s', 10)} /> : null}
      <Flag x={fx(lo)} y={R1} t="low" />
      <Flag x={fx(hi)} y={R1} t="high" />
      {tether > 0 ? <div style={{position: 'absolute', left: fx(lo), top: R1 - 74, width: (fx(hi) - fx(lo)) * tether, height: 6, borderRadius: 3, background: C.gold}} /> : null}
      {tether > 0.5 ? <div style={{position: 'absolute', left: fx(lo) + 10, top: R1 - 110, ...txt(22, 700, C.gold), opacity: tether}}>low ≤ high</div> : null}
      {caller > 0 && !S.on('30.68s') ? (
        <div style={{position: 'absolute', left: lerp(fx(0.62), fx(1) + 60, caller), top: R1 - 190, opacity: Math.min(1, caller * 3) * (1 - S.lin('30.68s', 10))}}>
          <div style={{padding: '6px 14px', borderRadius: 10, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.15), ...txt(24, 700, C.text, true)}}>find_midpoint(9, 4)</div>
          <div style={{...txt(22, 700, C.dim), marginTop: 4}}>outside the proof · for example</div>
        </div>
      ) : null}
      {/* triangulation: stations A and B */}
      {S.on('9.80s') ? <>
        <Station x={A[0]} y={A[1] + 60} o={S.lin('9.80s', 10)} />
        <Station x={B[0]} y={B[1] + 60} c={C.blue} o={S.lin('9.80s', 10)} />
        <div style={{position: 'absolute', left: 100, top: R1 - 160, ...txt(24, 700, C.teal, true), opacity: S.lin('9.80s', 10)}}>A: {S.on('27.28s') ? '((low as u64 + high as u64) / 2) as u32' : 'low + (high - low) / 2'}</div>
        <div style={{position: 'absolute', left: B[0] - 600, width: 600, textAlign: 'right', top: R2 + 40, ...txt(24, 700, C.blue, true), opacity: S.lin('9.80s', 10)}}>B: (a as u64 + b as u64) / 2</div>
      </> : null}
      {sp > 0 ? <Svg>
        <line x1={A[0]} y1={A[1]} x2={lerp(A[0], M[0], sp)} y2={lerp(A[1], M[1], sp)} stroke={C.teal} strokeWidth={3} strokeDasharray="10 7" />
        <line x1={B[0]} y1={B[1]} x2={lerp(B[0], M[0], sp)} y2={lerp(B[1], M[1], sp)} stroke={C.blue} strokeWidth={3} strokeDasharray="10 7" />
        {sp >= 1 ? <circle cx={M[0]} cy={M[1]} r={10} fill={C.gold} /> : null}
      </Svg> : null}
      {S.on('38.40s') ? (
        <div style={{position: 'absolute', left: M[0] - 26, top: M[1] - 76 - (1 - S.sp('38.40s')) * 40, opacity: S.lin('38.40s', 8)}}>
          <div style={{width: 52, height: 40, borderRadius: '10px 10px 4px 4px', background: C.gold, ...txt(32, 900, C.bg, true), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>=</div>
          <div style={{marginLeft: 22, width: 8, height: 36, background: C.gold}} />
        </div>
      ) : null}
      <Readout x={100} y={880} w={520} s={22} at="13.28s" out="27.28s" rows={[sumRow(0, 8), verRow(true)]} />
      <Readout x={100} y={880} w={520} s={22} at="33.52s" rows={[sumRow(0, 7), verRow(true)]} />
      <Cap at="17.44s" out="s2" y={900} x={700} w={800} s={34} c={C.green} left>for every valid pair</Cap>
      <Cap at="41.20s" y={900} x={700} w={800} s={34} c={C.green} left>two computations, proved equal</Cap>
      <Illus x={1660} y={R2 + 90} at="9.80s" />
    </>
  );
};
