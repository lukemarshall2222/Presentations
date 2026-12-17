// Scenes for section 0: Cold open
import React from 'react';
import {C, FONT, MONO, rgba, useS, Svg} from '../kit';
import {CodeCard, Mark} from '../verus';
import {Illus} from '../fx';
import {Strip, Dots, Abs, txt, mono, colX, lineY, cl01, lerp} from '../motifs';

const TRI = [
  'spec fn triangle(n: nat) -> nat',
  '    decreases n,',
  '{',
  '    if n == 0 { 0 } else { n + triangle((n - 1) as nat) }',
  '}',
];
export const TRI_LINES = TRI;

/** Animation S0-1: the definition, its self-call arc, the dot triangle counting itself, a test that fails. */
export const F01: React.FC = () => {
  const S = useS();
  const X = 100, Y = 150, s = 26;
  const call = TRI[3].indexOf('triangle(');
  const callLen = 'triangle((n - 1) as nat)'.length;
  const lift = S.ease('7.0s', 12);
  const cx0 = colX(X, s, call), cy0 = lineY(Y, s, 4);
  const cx1 = colX(X, s, call + callLen), nameX = colX(X, s, 8 + 4);
  const arc = `M${cx1 + 4},${cy0 + 18} C${cx1 + 120},${cy0 + 18} ${cx1 + 140},${Y - 40} ${nameX + 300},${Y - 34} S${nameX + 10},${Y - 30} ${nameX},${Y + 8}`;
  // dot triangle rows on the spoken numbers
  const rows = S.ease('10.7s', 8) + S.ease('11.4s', 8) + S.ease('12.1s', 8) + S.ease('12.6s', 8) + 6 * S.ease('15.0s', 14);
  const vals = [1, 3, 6, 10, 15, 21, 28, 36, 45, 55];
  const k = Math.max(1, Math.round(rows));
  const hot = 10 * S.lin('28.7s', 15);
  const hk = Math.floor(hot + 0.0001);
  const TX = 1450, TY = 250;
  return (
    <>
      <CodeCard x={X} y={Y} w={1000} s={s} gut lines={TRI.map((t, i) => ({t, m: 's' as const, at: 3 + i * 5}))} />
      {lift > 0 ? (
        <Abs x={cx0 - 4} y={cy0 - 6 * lift} style={{background: '#111318', padding: '0 4px', borderRadius: 6, boxShadow: `0 0 ${16 * lift}px ${rgba(C.violet, 0.6 * lift)}`}}>
          <span style={{...mono(s, C.violet, 700), lineHeight: `${s * 1.45}px`}}>{'triangle((n - 1) as nat)'}</span>
        </Abs>
      ) : null}
      <Svg>
        {lift > 0 ? <path d={arc} fill="none" stroke={C.violet} strokeWidth={4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - S.ease('7.0s', 22, 4)} strokeLinecap="round" /> : null}
        {S.on('s1') ? <Dots cx={TX} y={TY} n={10} gap={34} r={12} rows={rows} hot={hot} /> : null}
      </Svg>
      {S.on('10.7s') ? (
        <Abs x={TX - 300} y={TY + 340} w={600} o={S.lin('10.7s', 8)} style={{textAlign: 'center'}}>
          <span style={mono(40, C.text, 700)}>{`triangle(${k}) = `}<span style={{color: C.violet}}>{vals[k - 1]}</span></span>
        </Abs>
      ) : null}
      {S.on('28.7s') ? (
        <Abs x={TX + 230} y={TY + 120} w={170} o={S.lin('28.7s', 6)} style={{textAlign: 'center'}}>
          <div style={txt(24, 700, C.dim)}>count</div>
          <div style={{...mono(64, C.teal, 700), filter: S.on('30.0s') ? `drop-shadow(0 0 ${10 * Math.sin(Math.PI * cl01((S.f - S.at('30.0s')) / 18))}px ${C.teal})` : undefined}}>{hk ? vals[hk - 1] : 0}</div>
        </Abs>
      ) : null}
      {S.on('s1') ? <Illus x={TX - 120} y={TY + 410} t="dots: illustration" at="s1" /> : null}
      <CodeCard x={X} y={430} w={1000} s={s} at="s2" gut
        lines={[{t: 'fn test_triangle_fail() {', m: 'e'}, {t: '    assert(triangle(0) == 0);', m: 'p'}, {t: '    assert(triangle(10) == 55);', m: 'p'}, {t: '}', m: 'e'}]}
        hl={[{at: '21.4s', a: 2, b: 2, c: C.green}, {at: '26.3s', a: 3, b: 3, c: C.red}]}
        marks={[{at: '26.3s', line: 3, a: 11, b: 29}]} />
      <Mark x={colX(X, s, 31)} y={lineY(430, s, 2) - 2} s={40} kind="ok" at="21.4s" />
      <Mark x={colX(X, s, 33)} y={lineY(430, s, 3) - 2} s={40} kind="bad" at="26.3s" />
      <Strip w={1000} pulse="30.0s" items={[{at: '26.3s', err: 'assertion failed', src: '    assert(triangle(10) == 55);', caret: [11, 18], label: 'assertion failed', results: [2, 1]}]} />
    </>
  );
};

/** Animation S0-2: falling numerals 10, 7, 4, 1, and a 0 that lands as the title's last letter. */
export const F02: React.FC = () => {
  const S = useS();
  const keys: (string | number)[] = [0, 's1', 's2', 's3', '15.9s'];
  const nums = ['10', '7', '4', '1'];
  const fall = (i: number) => {
    // numeral i arrives on keys[i] from the top, leaves on keys[i+1] off the bottom
    const inP = i === 0 ? 1 : S.ease(keys[i], 16);
    const outP = S.ease(keys[i + 1], 18);
    const restY = -190;
    const y = lerp(-700, restY, inP) + outP * 1100;
    const o = i === 0 ? 1 : (S.on(keys[i]) ? 1 : 0);
    return {y, o: o * (outP >= 1 ? 0 : 1)};
  };
  const zIn = S.ease('16.5s', 8);
  const zMorph = S.lin('16.5s', 6, 7);
  const qs = [
    {at: 's1', c: C.slate, t: 'Why the solver stops unfolding'},
    {at: 's2', c: C.teal, t: 'How to prove a fact for every n'},
    {at: 's3', c: C.blue, t: 'How a loop carries its proof down to zero'},
  ];
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 330, width: 1920, display: 'flex', justifyContent: 'center'}}>
        <div style={{...txt(150, 800, C.text), letterSpacing: -2, lineHeight: 1, display: 'flex', alignItems: 'baseline'}}>
          <span>Down to Zer</span>
          <span style={{position: 'relative', display: 'inline-block', width: 88, height: 150}}>
            <span style={{position: 'absolute', left: 6, bottom: 4, width: 80, height: 10, borderRadius: 5, background: rgba(C.slate, 0.5 * (1 - zIn))}} />
            {nums.map((n, i) => {
              const {y, o} = fall(i);
              if (!o) return null;
              return <span key={n} style={{position: 'absolute', left: '50%', top: y, transform: 'translateX(-50%)', ...mono(150, C.slate, 700)}}>{n}</span>;
            })}
            {S.on('16.5s') ? (
              <>
                <span style={{position: 'absolute', left: '50%', top: lerp(-700, 0, zIn), transform: 'translateX(-50%)', opacity: 1 - zMorph, ...mono(150, C.gold, 700), lineHeight: 1}}>0</span>
                <span style={{position: 'absolute', left: 0, top: 0, opacity: zMorph, ...txt(150, 800, C.text), lineHeight: 1}}>o</span>
              </>
            ) : null}
          </span>
        </div>
      </div>
      <div style={{position: 'absolute', left: 510, top: 505, width: 900, height: 8, borderRadius: 4, background: C.blue, transformOrigin: 'left', transform: `scaleX(${S.ease(4, 24)})`}} />
      {qs.map((q, i) => {
        if (!S.on(q.at)) return null;
        const p = S.sp(q.at);
        return (
          <Abs key={i} x={520} y={600 + i * 92} o={p} tr={`translateX(${(1 - p) * -30}px)`} style={{display: 'flex', alignItems: 'center', gap: 22}}>
            <div style={{width: 22, height: 22, borderRadius: 11, background: q.c}} />
            <span style={txt(40, 700, C.text)}>{q.t}</span>
          </Abs>
        );
      })}
      <Illus x={1560} y={940} t="numerals: illustration" at={6} />
    </>
  );
};
