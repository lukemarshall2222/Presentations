// Scenes for section 10: When it is slow
import React from 'react';
import {halftoneLinearGradient} from '@remotion/effects/halftone-linear-gradient';
import {C, M, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {ErrBlock, Term} from '../verus';
import {Fx, Illus} from '../fx';
import {Code, Lbl, lerp, mx, tx, Strip, Mach, Tok} from '../motifs';

const STRIP = ['quantifiers', 'too slow'];

/** A stack of budget tiles, base at (x, y), n tiles of which `left` are still there. */
const Stack: React.FC<{x: number; y: number; n: number; left?: number; o?: number; c?: string; step?: number}> = ({x, y, n, left = n, o = 1, c = C.gold, step = 12}) => (
  <svg width={90} height={n * step + 4} style={{position: 'absolute', left: x, top: y - n * step - 2, opacity: o, overflow: 'visible'}}>
    {Array.from({length: n}, (_, i) => i < left ? <rect key={i} x={2} y={(n - 1 - i) * step + 2} width={80} height={step - 3} rx={3} fill={rgba(c, 0.55)} stroke={c} strokeWidth={1.5} /> : null)}
  </svg>
);

// ---------------------------------------------------------------- F28 Measure it
export const F28: React.FC = () => {
  const S = useS();
  const seg1 = !S.on('s1');
  const clockAside = S.ease('7.8s', 16);
  // the budget: 10 tiles; 3 spent on fib.rs; the circle eats a fresh 10, then a taller 22
  const eat1 = 10 - Math.ceil(10 * S.lin('19.4s', S.at('20.2s') - S.at('19.4s')));
  const eat2 = 22 - Math.ceil(22 * S.lin('21.2s', S.at('24.3s') - S.at('21.2s'), 10));
  const spin = S.on('19.4s') ? (S.f - S.at('19.4s')) * 9 : 0;
  const loopO = S.lin('19.4s', 8);
  const chalk = S.ease('30.6s', 20);
  return (
    <>
      <Strip lit={STRIP} />
      <H color={C.slate}>Measure it</H>
      <Mach x={180} y={300} ledgeW={0} busy={['s2', 's4']} />
      {/* the budget beside the machine */}
      {!S.on('s2') ? <Stack x={460} y={480} n={10} left={S.on('14.7s') ? 7 : 10} o={S.lin(0, 10)} /> : null}
      {S.on('14.7s') && !S.on('s2') ? <div style={{position: 'absolute', left: 0, top: 0, transform: `translate(${120 * S.ease('14.7s', 14)}px, 0)`, opacity: 0.55}}><Stack x={460} y={480} n={10} left={10} o={1} c={C.dim} /></div> : null}
      {S.on('s2') && !S.on('s3') ? <Stack x={460} y={480} n={10} left={eat1} /> : null}
      {S.on('s3') ? <Stack x={460} y={480} n={22} left={eat2} step={11} /> : null}
      <Lbl x={180} y={520} at={0} out="s2" s={24} c={C.gold} w={700}>the budget: the rlimit</Lbl>
      <Lbl x={180} y={556} at={0} out="s1" s={24} c={C.dim} w={600}>counted in solver work</Lbl>
      {/* not seconds, and not the machine */}
      {seg1 ? (
        <Svg>
          <g transform={`translate(${720 + 60 * clockAside} 380)`} opacity={1 - 0.6 * clockAside}>
            <circle r={52} fill="#111318" stroke={C.slate} strokeWidth={4} />
            <line x1={0} y1={0} x2={0} y2={-38} stroke={C.text} strokeWidth={4} strokeLinecap="round" />
            <line x1={0} y1={0} x2={26} y2={10} stroke={C.text} strokeWidth={4} strokeLinecap="round" />
            {clockAside > 0 ? <line x1={-60} y1={60} x2={60} y2={-60} stroke={M.bad} strokeWidth={5} opacity={clockAside} /> : null}
          </g>
        </Svg>
      ) : null}
      <Lbl x={700} y={460} at="7.8s" out="s1" s={24} c={C.dim} w={600}>not seconds</Lbl>
      <Mach x={1060} y={270} s={1.3} at="10.2s" out="s1" ledgeW={0} />
      {S.on('10.2s') && seg1 ? <Stack x={1420} y={504} n={10} o={S.lin('10.2s', 10)} /> : null}
      <Lbl x={1060} y={560} at="10.2s" out="s1" s={24} c={C.text} w={700}>a faster machine, the same count</Lbl>
      {/* --time */}
      <Term x={700} y={240} w={1120} s={22} at="s1" out="s2" title="terminal" rows={[
        {t: 'verus --time fib.rs', cmd: true},
        {t: 'verification results:: 5 verified, 0 errors', c: C.green},
        {t: 'total-time:             309 ms'},
        {t: '    verification-time:         212 ms'},
        {t: '…', c: C.dim},
        {t: 'total smt-run:                  5 ms,    49887 rlimit (1 threads)', out: '14.7s'},
        {t: 'total smt-run:                  5 ms,    49887 rlimit (1 threads)', at: '14.7s', c: C.gold},
      ]} />
      {!S.on('s2') ? <Illus x={700} y={516} t="one run" at="s1" /> : null}
      <Lbl x={580} y={300} at="14.7s" out="s2" s={24} c={C.dim} w={600}>spent</Lbl>
      {/* sorted_far, and its circle */}
      <Code x={700} y={240} w={1120} s={22} at="s2" lines={[
        {t: '#[verifier::rlimit(100)]', at: 's3', bg: C.gold, bgAt: 's3', m: 'p'},
        {t: 'proof fn sorted_far(s: Seq<int>)', m: 'p'},
        {t: '    requires', m: 's'},
        {t: '        2000 <= s.len(),', m: 's'},
        {t: '        forall|i: int| 0 <= i < s.len() - 1 ==> #[trigger] s[i] <= s[i + 1],', m: 's', bg: C.gold, bgAt: '19.4s'},
        {t: '{', m: 'p'},
        {t: '    assert(s[2] <= s[1500]);', m: 'p'},
        {t: '}', m: 'p'},
      ]} />
      {S.on('19.4s') ? (
        <Svg>
          <g transform="translate(380 760)" opacity={loopO}>
            <circle r={78} fill="none" stroke={rgba(C.gold, 0.3)} strokeWidth={6} />
            <g transform={`rotate(${spin})`}>
              <path d="M 78,0 A 78,78 0 1,1 0,-78" fill="none" stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
              <polygon points="-2,-92 22,-78 -2,-64" fill={C.gold} />
            </g>
          </g>
          {chalk > 0 ? <path d="M 380,575 C 560,570 590,760 560,860 C 520,960 230,960 195,840 C 160,720 220,585 392,578" fill="none" stroke="#e8e6df" strokeWidth={5} strokeLinecap="round" strokeDasharray="1300" strokeDashoffset={1300 * (1 - chalk)} opacity={0.9} /> : null}
        </Svg>
      ) : null}
      {S.on('19.4s') ? <div style={{position: 'absolute', left: 298, top: 742, opacity: loopO}}><Tok c={C.gold} s={24}>s[i + 1]</Tok></div> : null}
      <Lbl x={600} y={700} at="19.4s" s={24} c={C.gold} w={700}>each match makes a new s[…] to match</Lbl>
      <ErrBlock x={700} y={790} w={1120} s={22} at="20.2s" out="s3" msg="function body check: resource limit (rlimit) exceeded;" extra={[{t: 'consider rerunning with `--profile` for more details', c: C.text}]} />
      <ErrBlock x={700} y={790} w={1120} s={22} at="24.3s" msg="assertion failed" src="    assert(s[2] <= s[1500]);" caret={[11, 16]} />
      <Lbl x={600} y={740} at="30.6s" s={26} c="#e8e6df" w={800}>find the circle</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F29 Find the circle: the profiler
const TF2 = [
  'proof fn trigger_forever2()',
  '    requires',
  '        forall|x: nat| g(x),',
  '        forall|x: nat, y: nat| h(x, y) == f(x, y),',
  '        forall|x: nat, y: nat| f(x + 1, 2 * y) && f(2 * x, y + x) || f(y, x) ==> #[trigger] f(x, y),',
  '    ensures',
  '        forall|x: nat, y: nat| x > 2318 && y < 100 ==> h(x, y),',
  '{',
  '    assert(g(4));',
  '}',
];
const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

export const F29: React.FC = () => {
  const S = useS();
  const s = 22, cw = s * 0.6, padL = s * 1.1;
  const trig = (line: string, sub: string, at: any = 0) => {
    const a = line.indexOf(sub);
    return <div style={{position: 'absolute', left: padL + a * cw - 3, top: 3, width: sub.length * cw + 6, height: s * 1.45 - 6, borderRadius: 5, border: `2px solid ${C.gold}`, background: rgba(C.gold, 0.12), boxSizing: 'border-box', opacity: S.on(at) ? 1 : 0}} />;
  };
  const badge = (n: number, line: string) => (
    <div style={{position: 'absolute', left: padL + line.length * cw + 14, top: 3, width: 26, height: 26, borderRadius: 13, background: C.violet, ...tx(20, 800, '#111318'), textAlign: 'center', lineHeight: '26px'}}>{n}</div>
  );
  // the bars: q3 solid, q2 the same height in halftone, q1 a sliver
  const BY = 900, BH = 290, BW = 80;
  const bx = (q: number) => ({3: 1480, 2: 1600, 1: 1720} as Record<number, number>)[q];
  const sink = S.ease('34.0s', 20);
  const h3 = BH * S.ease('17.7s', 20) * (1 - sink * 0.92);
  const h2 = BH * S.ease('s3', 20) * (1 - sink * 0.92);
  const h1 = Math.max(4, 8 * S.lin('29.5s', 8));
  const ht0 = S.at('24.1s'), ht1 = S.at('27.8s');
  const halftone = S.f >= ht0 && S.f < ht1;
  const thin = S.ease('24.1s', 24);                         // dots thin upward over 0.8 s
  const pale = S.lin('26.5s', ht1 - S.at('26.5s'));          // then settle to a pale fill by "term."
  const count = S.on('13.9s') ? 44193 * S.ease('13.9s', 36) : 0;
  return (
    <>
      <Strip lit={STRIP} />
      <H color={C.slate}>Find the circle: the profiler</H>
      <Code x={100} y={240} w={1352} s={s} lines={TF2.map((t, i) => ({
        t, m: (i === 1 || i === 5 ? 's' : i >= 2 && i <= 6 ? 's' : 'p') as any,
        dim: i >= 2 && i <= 4 ? '34.0s' : undefined,
        node: i === 2 ? <>{trig(t, 'g(x)')}{badge(1, t)}</> : i === 3 ? <>{trig(t, 'f(x, y)')}{badge(2, t)}</> : i === 4 ? <>{trig(t, '#[trigger] f(x, y)')}{badge(3, t)}</> : undefined,
      }))} />
      {/* the third quantifier feeds itself */}
      {S.on('7.2s') && !S.on('s1') ? (
        <div style={{position: 'absolute', left: 100, top: 640, display: 'flex', alignItems: 'center', gap: 14, opacity: 1 - S.lin('s1', 8, -8)}}>
          {['f(x, y)', 'f(x + 1, 2 * y)', 'f(x + 2, 4 * y)', 'f(x + 3, 8 * y)', 'f(x + 4, 16 * y)'].map((t, k) => {
            const at = k === 0 ? S.at('7.2s') : k === 1 ? S.at('7.2s', 10) : S.at('9.3s', (k - 2) * 10);
            if (S.f < at) return null;
            return (
              <React.Fragment key={k}>
                {k > 0 ? <span style={{...tx(30, 800, C.gold), opacity: S.lin(at, 6)}}>→</span> : null}
                <span style={{opacity: S.lin(at, 6)}}><Tok c={k === 0 ? C.gold : C.violet} s={24}>{t}</Tok></span>
              </React.Fragment>
            );
          })}
        </div>
      ) : null}
      <Lbl x={100} y={720} at="9.3s" out="s1" s={24} c={C.dim} w={700}>each new f term matches the trigger again</Lbl>
      {/* the profile */}
      <Term x={100} y={600} w={1330} s={22} at="s1" title="terminal" rows={[
        {t: 'verus --profile --rlimit 1 forever.rs', cmd: true},
        {t: `note: Observed ${fmt(count)} total instantiations of user-level quantifiers`, at: '13.9s', c: C.text},
        {t: '(Instantiated 22,096 times - 49% of the total, cost 635796) top 1 …', at: 's2', c: C.text},
        {t: '(Instantiated 22,096 times - 49% of the total, cost 102907) top 2 …', at: 's3', c: '#c9ced8'},
        {t: '(Instantiated 1 times - 0% of the total, cost 3) top 3 …', at: '29.5s', c: C.dim},
      ]} />
      {/* the bars */}
      {S.on('s2') ? (
        <Svg>
          <line x1={1460} y1={BY} x2={1820} y2={BY} stroke={C.slate} strokeWidth={3} />
          <rect x={bx(3)} y={BY - h3} width={BW} height={h3} rx={4} fill={C.violet} />
          {S.on('31.8s') ? <rect x={bx(3) - 7} y={BY - h3 - 7} width={BW + 14} height={h3 + 14} rx={8} fill="none" stroke={C.gold} strokeWidth={4} opacity={S.lin('31.8s', 8)} /> : null}
          {S.on('s3') && !halftone ? <rect x={bx(2)} y={BY - h2} width={BW} height={h2} rx={4} fill={S.f >= ht1 ? rgba(C.violet, 0.28) : C.violet} stroke={S.f >= ht1 ? rgba(C.violet, 0.6) : 'none'} strokeWidth={2} /> : null}
          {S.on('29.5s') ? <rect x={bx(1)} y={BY - h1} width={BW} height={h1} rx={2} fill={C.violet} /> : null}
        </Svg>
      ) : null}
      {halftone ? (
        <Fx x={bx(2) - 10} y={BY - BH - 10} w={BW + 20} h={BH + 10} effects={[halftoneLinearGradient({
          firstStopPosition: [0.5, 1], secondStopPosition: [0.5, 0],
          firstStopDotSize: lerp(16, 9, thin), secondStopDotSize: lerp(16, 2, thin),
          gridSize: 14, colorMode: 'source',
        })]}>
          <div style={{position: 'absolute', left: 10, top: 10 + BH - h2, width: BW, height: h2, background: C.violet, borderRadius: 4}} />
        </Fx>
      ) : null}
      {halftone && pale > 0 ? <div style={{position: 'absolute', left: bx(2), top: BY - h2, width: BW, height: h2, borderRadius: 4, background: rgba(C.violet, 0.28), border: `2px solid ${rgba(C.violet, 0.6)}`, boxSizing: 'border-box', opacity: pale}} /> : null}
      <Lbl x={bx(3) + BW / 2} y={BY - h3 - 40} at="19.6s" s={24} c={C.text} mono w={700} center width={120}>635796</Lbl>
      <Lbl x={bx(2) + BW / 2} y={BY - h2 - 40} at="24.1s" s={24} c={C.dim} mono w={700} center width={120}>102907</Lbl>
      <Lbl x={bx(1) + BW / 2} y={BY - h1 - 40} at="29.5s" s={24} c={C.dim} mono w={700} center width={60}>3</Lbl>
      {[3, 2, 1].map(q => <Lbl key={q} x={bx(q) + BW / 2} y={BY + 8} at="s2" s={24} c={C.violet} w={800} center width={60}>{String(q)}</Lbl>)}
      <Lbl x={1460} y={520} at="s2" out="34.0s" s={24} c={C.dim} w={600}>bar: count · top: cost</Lbl>
      <Lbl x={1460} y={520} at="34.0s" s={24} c={C.dim} w={600}>all short: look elsewhere</Lbl>
    </>
  );
};
