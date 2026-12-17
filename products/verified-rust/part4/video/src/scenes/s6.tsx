// Scenes for section 6: Overflow
import React from 'react';
import {C, M, FONT, MONO, In, H, Svg, rgba, useS} from '../kit';
import {Mark, Term} from '../verus';
import {Illus} from '../fx';
import {Code, L2, Lbl, lineTop, lerp, tx, mx, Tok} from '../motifs';

// ---------------------------------------------------------------- F17 Three ways out of overflow
const A = ['fn add_plain(x: u64, y: u64) -> (r: u64)', '    ensures r == x + y,', '{', '    x + y', '}'];
const B = ['fn add_bounded(x: u64, y: u64) -> (r: u64)', '    requires x < 1000000, y < 1000000,', '    ensures r == x + y,', '{', '    x + y', '}'];
const CC = ['fn compute_sum_runtime_check(x: u64, y: u64) -> (result: Option<u64>)', '    ensures', '        match result {', '            Some(z) => z == x + y,', '            None => x + y > u64::MAX,', '        },', '{', '    x.checked_add(y)', '}'];
export const F17: React.FC = () => {
  const S = useS();
  const DX = 1480, GY0 = 425, GY1 = 515, CY = 470;
  // thick plates: laid on "x", pushed on "fit.", and again on "None"
  const lay = S.ease('8.6s', 12);
  const push1 = S.ease('10.1s', 14);
  const shim = S.on('12.4s') && !S.on('s2');
  const through = S.ease('15.6s', 26);
  const again = S.on('22.2s');
  const push2 = S.ease('22.2s', 12), swing = S.ease('22.2s', 12, 10), drop = S.ease('22.2s', 16, 16);
  const thickO = !S.on('12.4s') ? 1 : again ? S.lin('22.2s', 6) : 0;
  const tx0 = again ? lerp(1060, 1226, push2) + drop * 0 : lerp(1060, DX - 226, push1);
  const tY = again ? drop * 210 : 0;
  const guard = S.on('17.6s');
  const Plate: React.FC<{y: number; h: number; t: string; c: string}> = ({y, h, t, c}) => (
    <div style={{position: 'absolute', left: 0, top: y, width: 220, height: h, boxSizing: 'border-box', borderRadius: 4, background: 'linear-gradient(180deg, #a9b0bd, #6c7484)', border: '2px solid #3a404d', display: 'flex', alignItems: 'center', justifyContent: 'center', ...mx(24, c, 700)}}>{t}</div>
  );
  return (
    <>
      <H color={C.blue}>Three ways out of overflow</H>
      <Code x={100} y={240} w={760} s={24} out="s2" lines={A.map((t, i) => ({t, m: (i === 1 ? 's' : 'e') as any, bg: i === 3 ? M.bad : undefined, bgAt: '10.1s'}))} />
      {S.on('10.1s') && !S.on('s2') ? <Mark x={880} y={244} s={46} kind="bad" at="10.1s" label="might not fit" /> : null}
      <Code x={100} y={470} w={760} s={24} at="s1" out="s2" lines={B.map((t, i) => ({t, m: (i === 1 || i === 2 ? 's' : 'e') as any, bg: i === 1 ? C.gold : undefined, bgAt: '12.4s'}))} />
      {S.on('15.6s') && !S.on('s2') ? <Mark x={880} y={474} s={46} kind="ok" at="15.6s" label="fits" /> : null}
      <Code x={100} y={240} w={950} s={22} at={S.at('s2', 6)} out="s3" lines={CC.map((t, i) => ({t, m: (i >= 1 && i <= 5 ? 's' : 'e') as any, bg: i === 4 ? C.gold : i === 7 ? C.blue : undefined, bgAt: i === 4 ? '22.2s' : '17.6s', bgOut: i === 7 ? '22.2s' : undefined}))} />
      {/* the die and its gap */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1}}>
        <Illus x={1060} y={720 - 380} t="die and plates: illustration" at={0} />
        {/* plates and shims */}
        {thickO > 0 ? (
          <div style={{position: 'absolute', left: tx0, top: tY, width: 220, height: 400, opacity: thickO}}>
            <Plate y={CY - 90} h={90} t="x ?" c="#1d2027" />
            {lay > 0 ? <div style={{position: 'absolute', left: 0, top: -(1 - lay) * 60, opacity: lay, width: 220, height: 400}}><Plate y={CY} h={90} t="y ?" c="#1d2027" /></div> : null}
          </div>
        ) : null}
        {shim ? (
          <div style={{position: 'absolute', left: lerp(1060, 1600, through), top: 0, width: 220, height: 600, opacity: S.lin('12.4s', 8)}}>
            <Plate y={CY - 34} h={34} t="< 1000000" c="#1d2027" />
            <Plate y={CY} h={34} t="< 1000000" c="#1d2027" />
          </div>
        ) : null}
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <defs><linearGradient id="die" x1="0" x2="1"><stop offset="0" stopColor="#59606e" /><stop offset="1" stopColor="#3a404d" /></linearGradient></defs>
          <rect x={DX} y={330} width={150} height={GY0 - 330} fill="url(#die)" stroke="#9aa3b5" strokeWidth={3} />
          <rect x={DX} y={GY1} width={150} height={640 - GY1} fill="url(#die)" stroke="#9aa3b5" strokeWidth={3} />
          <line x1={DX + 170} y1={GY0} x2={DX + 170} y2={GY1} stroke={M.bad} strokeWidth={3} />
          {guard ? (
            <g opacity={S.lin('17.6s', 10)}>
              <circle cx={DX - 24} cy={380} r={8} fill={C.gold} />
              <line x1={DX - 24} y1={380} x2={DX - 24 - Math.sin(swing * 1.1) * 190} y2={380 + Math.cos(swing * 1.1) * 190} stroke={C.gold} strokeWidth={12} strokeLinecap="round" />
              <rect x={DX + 160} y={GY1 + 4} width={150} height={14} rx={4} fill={C.green} />
              <rect x={1180} y={CY + 290} width={280} height={14} rx={4} fill={C.amber} />
            </g>
          ) : null}
        </svg>
        <Lbl x={DX} y={290} at={0} s={24} c={M.bad} mono w={700}>u64::MAX</Lbl>
        <Lbl x={DX + 170} y={GY1 + 26} at="17.6s" s={24} c={C.green} mono w={700}>Some(z)</Lbl>
        <Lbl x={1250} y={CY + 310} at="17.6s" s={24} c={C.amber} mono w={700}>None</Lbl>
        <Lbl x={1040} y={680} at="10.4s" out="12.4s" s={26} c={M.bad} w={700}>nothing says the stack is thin enough</Lbl>
      </div>
      {['prove it can’t', 'check, and say so'].map((t, i) => (
        <In key={i} at={i ? '27.5s' : '25.7s'} x={100 + i * 470} y={860} w={440} h={96}>
          <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `2.5px solid ${i ? C.blue : C.teal}`, background: rgba(i ? C.blue : C.teal, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...tx(34, 800, C.text)}}>{t}</div>
        </In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- F18 CheckedU64
const LOOPC: L2[] = [
  {t: 'let mut prev: CheckedU64 = CheckedU64::new(0);', m: 'e'},
  {t: 'let mut cur: CheckedU64 = CheckedU64::new(1);', m: 'e'},
  {t: 'let mut i: u64 = 1;', m: 'e'},
  {t: 'while i < n', m: 'e'},
  {t: '    invariant', m: 's'},
  {t: '        0 < i <= n,', m: 's'},
  {t: '        fib(n as nat) <= u64::MAX,', m: 's'},
  {t: '        cur@ == fib(i as nat),', m: 's', bg: C.teal, bgAt: 's1', bgOut: 's2'},
  {t: '        prev@ == fib((i - 1) as nat),', m: 's', bg: C.teal, bgAt: 's1', bgOut: 's2'},
  {t: '    decreases n - i,', m: 's'},
  {t: '{', m: 'e'},
  {t: '    i = i + 1;', m: 'e'},
  {t: '    let new_cur = cur.add_checked(&prev);', m: 'e'},
  {t: '    prev = cur;', m: 'e'},
  {t: '    cur = new_cur;', m: 'e'},
  {t: '}', m: 'e'},
];
export const F18: React.FC = () => {
  const S = useS();
  const SX = 1080, SY = 640, CW = 112, GAP = 10;
  const cx = (i: number) => SX + i * (CW + GAP) + CW / 2;
  const labels = ['fib(90)', 'fib(91)', 'fib(92)', 'fib(93)', 'fib(94)', 'fib(95)'];
  const ceil = SX + 4 * (CW + GAP) - GAP / 2;
  const step = S.lin('3.0s', S.at('10.1s') - S.at('3.0s'));
  const ghostPos = S.on('10.1s') ? 3 + S.ease('10.1s', 50) * 2 : step * 3.2;
  const bluePos = Math.min(3.45, step * 3.2 + (S.on('10.1s') ? 0.25 : 0));
  const lift = S.ease('16.8s', 16);
  const drop = S.ease('20.0s', 20);
  const np = S.on('s2');
  return (
    <>
      <H color={C.teal}>CheckedU64</H>
      <Lbl x={100} y={200} at={0} s={24} c={C.dim} mono w={500}>use vstd::arithmetic::overflow::*;</Lbl>
      <Code x={100} y={240} w={880} s={22} out="s2" lines={LOOPC} />
      {S.on('s1') && lift < 1 ? (
        <div style={{position: 'absolute', left: 340, top: 800 - lift * 60, opacity: 1 - lift}}>
          <Tok c={C.teal} s={22}>proof {'{'} lemma_fib_is_monotonic(…); {'}'}</Tok>
        </div>
      ) : null}
      <Lbl x={340} y={850} at="16.8s" out="s2" s={24} c={C.dim} w={600}>the monotonic lemma: not needed</Lbl>
      {S.on('19.0s') && !np ? <Mark x={1000} y={250} s={50} kind="ok" at="19.0s" label="6 verified, 0 errors" /> : null}
      {/* no precondition, an Option */}
      {np && drop < 1 ? <div style={{position: 'absolute', left: lerp(100, 600, drop), top: 280, opacity: 1 - drop, ...mx(24, C.violet, 700)}}>requires fib(n as nat) &lt;= u64::MAX,</div> : null}
      <Code x={100} y={330} w={1180} s={24} at={S.at('s2', 10)} lines={[
        {t: 'fn fib_checked_no_precondition(n: u64) -> (result: Option<u64>)', m: 'e', bg: C.gold, bgAt: '22.2s', bgOut: 's3'},
        {t: '    ensures', m: 's', out: 's3'},
        {t: '        match result {', m: 's', out: 's3', bg: C.gold, bgAt: '22.2s', bgOut: 's3'},
        {t: '            Some(x) => x == fib(n as nat),', m: 's', out: 's3'},
        {t: '            None => fib(n as nat) > u64::MAX,', m: 's', out: 's3'},
        {t: '        },', m: 's', out: 's3'},
      ]} />
      {S.on('33.6s') ? (
        <div style={{position: 'absolute', left: 1000, top: 290, transform: `rotate(-6deg) scale(${0.8 + 0.2 * S.sp('33.6s')})`, opacity: S.lin('33.6s', 8), padding: '6px 16px', borderRadius: 6, background: '#efe6c8', ...tx(28, 800, '#3a3326')}}>price: Option</div>
      ) : null}
      <Term x={100} y={480} w={900} s={24} at="27.0s" title="terminal" rows={[
        {t: 'verus fib.rs --compile && ./fib', cmd: true, at: '27.0s'},
        {t: 'fib(93) = Some(12200160415121876738)', c: C.green, at: '28.2s'},
        {t: 'fib(94) = None', c: C.amber, at: '29.7s'},
      ]} />
      {/* the walker and its ghost twin */}
      <Svg>
        {labels.map((l, i) => (
          <g key={i}>
            <rect x={SX + i * (CW + GAP)} y={SY} width={CW} height={56} rx={8} fill={rgba(C.violet, 0.14)} stroke={C.violet} strokeWidth={2.5} />
            <text x={cx(i)} y={SY + 37} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24} fontWeight={700}>{l}</text>
          </g>
        ))}
        <line x1={ceil} y1={SY - 40} x2={ceil} y2={SY + 230} stroke={M.bad} strokeWidth={3} strokeDasharray="10 8" />
        <text x={ceil + 10} y={SY - 16} fill={M.bad} fontFamily={MONO} fontSize={24} fontWeight={700}>u64::MAX</text>
        {S.on('3.0s') ? (
          <g>
            <circle cx={cx(0) + (CW + GAP) * ghostPos} cy={SY + 150} r={26} fill={rgba(C.teal, 0.25)} stroke={C.teal} strokeWidth={3} strokeDasharray="6 5" />
            <circle cx={cx(0) + (CW + GAP) * bluePos} cy={SY + 100} r={26} fill={rgba(C.blue, 0.3)} stroke={C.blue} strokeWidth={3} />
          </g>
        ) : null}
      </Svg>
      {S.on('3.0s') ? <div style={{position: 'absolute', left: cx(0) + (CW + GAP) * bluePos - 80, top: SY + 82, width: 50, textAlign: 'right', ...mx(24, C.blue, 700)}}>cur</div> : null}
      {S.on('10.1s') ? <div style={{position: 'absolute', left: cx(0) + (CW + GAP) * bluePos - 40, top: SY + 2 + 230 - 100, ...tx(24, 700, M.bad), opacity: S.lin('10.1s', 8), whiteSpace: 'nowrap'}}>overflowed</div> : null}
      {S.on('13.5s') ? <div style={{position: 'absolute', left: cx(0) + (CW + GAP) * ghostPos + 34, top: SY + 134, ...mx(26, C.teal, 700), opacity: S.lin('13.5s', 8)}}>cur@</div> : null}
      <Lbl x={1080} y={SY + 260} at="4.0s" s={24} c={C.dim} w={600}>ghost state carries the true value</Lbl>
      <Illus x={1080} y={SY + 300} t="walkers: illustration" at="3.0s" />
    </>
  );
};
