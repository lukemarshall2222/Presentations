// Scenes for section 8: When one number isn't enough
import React from 'react';
import {zigzag} from '@remotion/effects/zigzag';
import {C, MONO, rgba, useS, H, Svg} from '../kit';
import {CodeCard, Ln} from '../verus';
import {Fx, Illus} from '../fx';
import {Strip, Abs, txt, mono, lerp, cl01, MBox} from '../motifs';

/** One odometer wheel: shows value v (a float rolls between integers). */
const Odo: React.FC<{v: number; c?: string; w?: number; h?: number; grey?: number}> = ({v, c = C.text, w = 130, h = 150, grey = 0}) => {
  const lo = Math.floor(v), t = v - lo;
  return (
    <div style={{position: 'relative', width: w, height: h, overflow: 'hidden', borderRadius: 14, background: '#0b0c10', border: `4px solid ${C.slate}`, opacity: 1 - 0.6 * grey, filter: grey > 0.5 ? 'grayscale(1)' : undefined}}>
      {[lo - 1, lo, lo + 1, lo + 2].map(d => (
        <div key={d} style={{position: 'absolute', left: 0, right: 0, top: (d - v) * -h * 0.8 + h * 0.12, textAlign: 'center', ...mono(h * 0.6, c, 700), opacity: Math.max(0, 1 - Math.abs(d - v))}}>{((d % 10) + 10) % 10}</div>
      ))}
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: h, background: 'linear-gradient(180deg, rgba(0,0,0,0.6), transparent 30%, transparent 70%, rgba(0,0,0,0.6))'}} />
      {void t}
    </div>
  );
};

/** Animation S8-1: a two-wheel counter with a clamp: lexicographic decreases m, n. */
export const F24: React.FC = () => {
  const S = useS();
  const X = 100, Y = 260, s = 24;
  const just = S.on('29.8s');
  const L: Ln[] = [
    {t: 'spec fn ackermann(m: nat, n: nat) -> nat', m: 's'},
    {t: '    decreases m, n,', m: 's', out: '29.8s'}, {t: '    decreases m,', m: 's', at: '29.8s', c: C.gold},
    {t: '{', m: 's'}, {t: '    if m == 0 {', m: 's'}, {t: '        n + 1', m: 's'}, {t: '    } else if n == 0 {', m: 's'},
    {t: '        ackermann((m - 1) as nat, 1)', m: 's'}, {t: '    } else {', m: 's'},
    {t: '        ackermann((m - 1) as nat, ackermann(m, (n - 1) as nat))', m: 's'}, {t: '    }', m: 's'}, {t: '}', m: 's'},
  ];
  // wheels: m, n
  let m = 2, n = 3;
  n = lerp(3, 2, S.ease('6.4s', 12));
  if (S.on('9.8s')) { m = lerp(2, 1, S.ease('9.8s', 12)); }
  if (S.on('11.4s')) { const sp = S.ease('11.4s', 46); n = lerp(2, 19, sp); if (S.on('12.9s')) n = 9 + 10 * (1 - S.ease('12.9s', 6)); }
  if (S.on('s3')) { m = 2; n = 3; }
  if (S.on('31.6s')) { n = lerp(3, 2, S.ease('31.6s', 12)); }
  const clamp = S.ease('7.7s', 10) * (1 - S.lin('s2', 8)) + (S.on('31.6s') ? S.ease('31.6s', 10) : 0);
  const big = S.on('19.7s') && !S.on('s4') ? S.ease('19.7s', 14) : 0;
  const lightDec = S.lin('15.6s', 10);
  return (
    <>
      <H color={C.violet}>Two numbers: ackermann</H>
      <CodeCard x={X} y={Y} w={940} s={s} gut lines={L}
        hl={[{at: '15.6s', a: 2, b: 2, c: C.gold, until: '19.7s'}]}
        marks={[{at: '5.8s', out: 's2', line: 10, a: 34, b: 62, c: C.gold}, {at: 's2', out: 's3', line: 8, a: 8, b: 36, c: C.teal}, {at: 's2', out: 's3', line: 10, a: 8, b: 33, c: C.teal}, {at: '31.6s', line: 10, a: 34, b: 62, c: C.red}]} />
      <div style={{position: 'absolute', left: 1180, top: 280, display: 'flex', gap: 30, alignItems: 'flex-end'}}>
        {[{l: 'm', v: m, k: 0}, {l: 'n', v: n, k: 1}].map(w => (
          <div key={w.l} style={{position: 'relative', textAlign: 'center', transform: `scale(${w.k === 0 ? 1 + 0.15 * big : 1 - 0.1 * big})`, transformOrigin: 'bottom center'}}>
            <div style={mono(34, w.k === 0 ? C.violet : C.teal, 700)}>{w.l}</div>
            <Odo v={w.v} grey={w.k === 1 && just ? S.lin('29.8s', 10) : 0} />
            {w.k === 0 && clamp > 0.02 ? (
              <div style={{position: 'absolute', left: -16, top: 60, width: 162, height: 150, opacity: Math.min(1, clamp)}}>
                <div style={{position: 'absolute', left: 0, top: 50 - 40 * clamp, width: 162, height: 12, borderRadius: 4, background: C.gold}} />
                <div style={{position: 'absolute', left: 0, top: 88 + 40 * clamp, width: 162, height: 12, borderRadius: 4, background: C.gold}} />
              </div>
            ) : null}
          </div>
        ))}
      </div>
      <Abs x={1180} y={520} o={1}><span style={txt(24, 600, C.dim)}>for example, starting at <span style={{fontFamily: MONO, color: C.text}}>2 3</span></span></Abs>
      {S.on('7.7s') && !S.on('s2') ? <Abs x={1540} y={360} o={S.lin('7.7s', 8)}><span style={txt(26, 700, C.gold)}>inner call: m kept</span></Abs> : null}
      {S.on('12.9s') && !S.on('s3') ? <Abs x={1540} y={360} o={S.lin('12.9s', 8)}><span style={txt(26, 700, C.teal)}>outer: m down,<br />any n</span></Abs> : null}
      {S.on('15.6s') ? <Abs x={1180} y={570} w={640} o={lightDec}><span style={txt(26, 700, C.text)}>read like an odometer: </span><span style={mono(26, C.gold, 700)}>m</span><span style={txt(26, 700, C.text)}> decides first</span></Abs> : null}
      {S.on('19.7s') ? <Abs x={1180} y={620} o={S.lin('19.7s', 8)}><span style={mono(26, C.text, 600)}>2 3 ⇒ 1 9</span><span style={txt(24, 600, C.dim)}>   first goes down</span></Abs> : null}
      {S.on('21.3s') ? <Abs x={1180} y={664} o={S.lin('21.3s', 8)}><span style={mono(26, C.text, 600)}>2 3 ⇒ 2 2</span><span style={txt(24, 600, C.dim)}>   first stays, second goes down</span></Abs> : null}
      <CodeCard x={1180} y={730} w={640} s={22} at="26.4s" gut lines={[{t: 'reveal_with_fuel(ackermann, 9);', m: 'p'}, {t: 'assert(ackermann(2, 3) == 9);', m: 'p'}]} hl={[{at: '28.1s', a: 1, b: 2, c: C.green}]} border={S.on('28.1s') ? C.green : C.line} />
      {S.on('28.1s') ? <Abs x={1180} y={850} o={S.lin('28.1s', 8)}><span style={txt(26, 700, C.green)}>✓ checked with fuel</span></Abs> : null}
      <Illus x={1180} y={236} t="counter, clamp: illustration" at={6} />
      <Strip w={940} items={[{at: '32.2s', err: 'could not prove termination', src: '        ackermann((m - 1) as nat, ackermann(m, (n - 1) as nat))', caret: [34, 28]}]} />
    </>
  );
};

/** Animation S8-2: a table-tennis rally between is_even and is_odd; a shared scoreboard; a narrowing zigzag. */
export const F25: React.FC = () => {
  const S = useS();
  const TX = 1250, TY = 380, TW = 570, TH = 240;
  const L: Ln[] = [
    {t: 'spec fn is_even(i: int) -> bool', m: 's'}, {t: '    decreases abs(i),', m: 's'}, {t: '{', m: 's'},
    {t: '    if i == 0 { true } else if i > 0 { is_odd(i - 1) } else { is_odd(i + 1) }', m: 's'}, {t: '}', m: 's'},
    {t: 'spec fn is_odd(i: int) -> bool', m: 's'}, {t: '    decreases abs(i),', m: 's'}, {t: '{', m: 's'},
    {t: '    if i == 0 { false } else if i > 0 { is_even(i - 1) } else { is_even(i + 1) }', m: 's'}, {t: '}', m: 's'},
  ];
  const LX = TX + 30, RX = TX + TW - 30;
  // ball: crossings
  type Cr = {k: string | number; from: number; to: number; v0: number; v1: number};
  const cr: Cr[] = [
    {k: '4.3s', from: LX, to: RX, v0: 3, v1: 2}, {k: '6.2s', from: RX, to: LX, v0: 2, v1: 1},
  ];
  const rally = S.on('16.0s');
  const rStart = S.at('17.9s');
  const step = 12; // frames per crossing in the rally
  let bx = LX, by = TY + TH / 2, bv: number | string = 3, show = S.on('2.0s');
  cr.forEach(c => { if (S.on(c.k)) { const p = S.ease(c.k, 16); bx = lerp(c.from, c.to, p); bv = p > 0.5 ? c.v1 : c.v0; } });
  let score: number | null = S.on('13.8s') ? 3 : null;
  let amp = 1;
  if (rally) {
    const sign = S.on('17.0s') ? -1 : 1;
    const k = Math.min(3, Math.max(0, (S.f - rStart) / step));
    const ki = Math.floor(k), t = k - ki;
    const fromX = ki % 2 === 0 ? LX : RX, toX = ki % 2 === 0 ? RX : LX;
    bx = k >= 3 ? (ki % 2 === 0 ? LX : RX) : lerp(fromX, toX, t);
    const val = 3 - Math.min(3, Math.round(k));
    bv = sign * val;
    if (k >= 3) bv = 0;
    score = Math.abs(val);
    amp = 1 - cl01((S.f - S.at('21.6s')) / 36);
    by = TY + TH / 2 + Math.sin(t * Math.PI) * 60 * amp * (ki % 2 ? 1 : -1);
  }
  const p3 = S.on('s3');
  let second: string | null = null;
  if (p3) { bv = 2; score = 2; bx = lerp(LX, RX, S.ease('24.5s', 14)); if (S.on('26.1s')) second = S.on('30.9s') ? '1' : S.on('29.3s') ? '0' : '·'; }
  const zzOn = S.on('17.9s') && !S.on('23.0s');
  const zzAmp = lerp(40, 0, cl01((S.f - S.at('21.6s')) / 36));
  const scoreIn = S.ease('11.5s', 14);
  const stall = p3 && S.on('24.5s');
  return (
    <>
      <H color={C.violet}>Functions that call each other</H>
      <CodeCard x={100} y={260} w={1110} s={22} gut lines={L} hl={[{at: 's1', a: 2, b: 2, c: C.gold, until: 's2'}]} marks={[{at: 's1', out: 's2', line: 7, a: 14, b: 20, c: C.gold}]} />
      <Abs x={100} y={630} w={1110}><span style={txt(24, 600, C.dim)}>where <span style={{fontFamily: MONO, color: C.violet}}>abs</span> is the spec function <span style={{fontFamily: MONO, color: C.text}}>{'if i < 0 { -i } else { i }'}</span></span></Abs>
      {S.on('s1') ? <Abs x={100} y={700} w={1110} o={S.lin('s1', 10)}><span style={txt(30, 700, C.text)}>Functions that call each other share one measure: <span style={{fontFamily: MONO, color: C.gold}}>abs(i)</span></span></Abs> : null}
      {S.on('26.1s') ? (
        <>
          <MBox x={100} y={780} o={S.lin('26.1s', 10)} c={C.violet} s={24} t={<><span style={{color: C.dim}}>is_even:</span> decreases abs(i), 0int</>} />
          <MBox x={620} y={780} o={S.lin('29.3s', 10)} c={C.violet} s={24} t={<><span style={{color: C.dim}}>is_odd:</span> decreases abs(i), 1int</>} />
          <Abs x={100} y={850} w={1110} o={S.lin('31.0s', 10)}><span style={txt(26, 600, C.dim)}>a variant where one call keeps abs(i): the second number breaks the tie</span></Abs>
        </>
      ) : null}
      {/* table seen from above */}
      <div style={{position: 'absolute', left: TX, top: TY, width: TW, height: TH, borderRadius: 10, background: '#1d3b5a', border: `4px solid ${C.text}`}}>
        <div style={{position: 'absolute', left: TW / 2 - 3, top: -14, width: 6, height: TH + 28, background: C.text}} />
        <div style={{position: 'absolute', left: 0, top: TH / 2 - 1, width: TW, height: 2, background: rgba('#ffffff', 0.4)}} />
      </div>
      <Fx x={TX} y={TY} w={TW} h={TH} effects={zzOn ? [zigzag({colors: ['#ffbf5e', '#1d3b5a'], thickness: 8, gap: 34, amplitude: zzAmp, wavelength: 140, angle: 0, offset: S.f * 2, maskToSourceAlpha: true})] : []}>
        {zzOn ? <div style={{position: 'absolute', inset: 0, background: '#1d3b5a', clipPath: `polygon(0% 0%, 50% ${42 - 30 * amp}%, 100% 0%, 100% 100%, 50% ${58 + 30 * amp}%, 0% 100%)`}} /> : null}
      </Fx>
      {[{x: TX - 34, t: 'is_even'}, {x: TX + TW + 6, t: 'is_odd'}].map((p, i) => (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: p.x, top: TY + TH / 2 - 44, width: 28, height: 88, borderRadius: 14, background: C.red}} />
          <Abs x={i === 0 ? TX : TX + TW - 120} y={TY + TH + 14}><span style={mono(26, C.violet, 700)}>{p.t}</span></Abs>
        </React.Fragment>
      ))}
      {show ? (
        <div style={{position: 'absolute', left: bx - 26, top: by - 26, width: 52, height: 52, borderRadius: 26, background: '#f3efe6', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 14px rgba(0,0,0,0.5)', ...mono(24, '#16181d', 700)}}>{bv}</div>
      ) : null}
      {scoreIn > 0 ? (
        <div style={{position: 'absolute', left: TX + TW / 2 - 110, top: lerp(TY - 40, TY - 150, scoreIn), width: 220, opacity: scoreIn, textAlign: 'center', borderRadius: 12, background: '#0b0c10', border: `3px solid ${stall ? C.amber : C.slate}`, padding: '4px 0'}}>
          <div style={mono(24, C.gold, 700)}>abs(i)</div>
          <div style={mono(44, C.text, 700)}>{score === null ? '·' : score}{second !== null ? <span style={{...mono(30, C.violet, 700)}}>{' , ' + second}</span> : null}</div>
        </div>
      ) : null}
      {S.on('16.0s') && !p3 ? <Abs x={TX} y={TY + TH + 60} o={S.lin('16.0s', 8)}><span style={txt(24, 600, C.dim)}>rallies from 3 and from −3: each call one step closer to 0</span></Abs> : null}
      <Illus x={TX} y={TY + TH + 110} t="table, paddles, scoreboard: illustration" at={6} />
    </>
  );
};
