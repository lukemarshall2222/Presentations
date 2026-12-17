// Chapter 4, implication and quantifiers: slides 8-1 (four lamps), 8-2 (invisible brackets), 8-3 (pause: nothing
// to check), 9-1 (it never stops raining) and 9-2 (two spellings).
import React from 'react';
import {rainFall} from '@remotion/effects/rain-fall';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Ring, rnd} from '../kit';
import {Fx} from '../fx';
import {Src, Title, Cap, Note, Strand, paint, clamp01, mix} from '../pl';

// ---------------------------------------------------------------- 8-1 · four lamps
const ROWS: [string, string, boolean, string][] = [['true', 'true', true, 'r1'], ['false', 'true', true, 'r2'], ['false', 'false', true, 'r3'], ['true', 'false', false, 'r4']];
export const S0401: React.FC = () => {
  const S = useS();
  const X = 520, Y = 330, CW = [220, 220, 300], RH = 92;
  return (
    <>
      <Title at="intro">Implication</Title>
      <In at="intro" x={100} y={200} w={1720} from="fade"><T s={32} w={600} c={C.dim} center><span style={{fontFamily: MONO, color: C.text}}>=&gt;</span> is taken by match arms, so Pearlite writes <span style={{fontFamily: MONO, color: C.violet, fontWeight: 800}}>==&gt;</span>: if a, then b</T></In>
      <In at="intro" d={8} x={X} y={Y} w={900} from="up">
        <div style={{display: 'flex', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.dim, borderBottom: `2px solid ${C.line}`, paddingBottom: 12}}>
          <div style={{width: CW[0], textAlign: 'center'}}>a</div><div style={{width: CW[1], textAlign: 'center'}}>b</div><div style={{width: CW[2], textAlign: 'center', color: C.violet}}>a ==&gt; b</div>
        </div>
      </In>
      {ROWS.map(([a, b, v, k], i) => {
        const lit = S.lin(k, 8);
        const c = v ? C.green : C.red;
        return (
          <In key={k} at="intro" d={12 + i * 3} x={X} y={Y + 70 + i * RH} w={900} from="up">
            <div style={{display: 'flex', alignItems: 'center', height: RH, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.text, background: lit > 0 ? rgba(c, 0.08 * lit) : undefined, borderRadius: 12}}>
              <div style={{width: CW[0], textAlign: 'center', color: '#d6a8e8'}}>{a}</div>
              <div style={{width: CW[1], textAlign: 'center', color: '#d6a8e8'}}>{b}</div>
              <div style={{width: CW[2], display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22}}>
                <div style={{width: 34, height: 34, borderRadius: '50%', background: lit > 0 ? c : '#2a2f39', boxShadow: lit > 0 ? `0 0 ${24 * lit}px ${rgba(c, 0.8)}` : undefined, border: `3px solid ${lit > 0 ? c : C.line}`}} />
                <span style={{opacity: lit, color: c}}>{v ? 'holds' : 'false'}</span>
              </div>
            </div>
          </In>
        );
      })}
      <Strand n={2} adds={['intro']} />
    </>
  );
};

// ---------------------------------------------------------------- 8-2 · invisible brackets
const BS = 50, BCW = BS * 0.6;
/** One line of code with faint brackets around columns [a, b). */
const Bracketed: React.FC<{x: number; y: number; t: string; a: number; b: number; p: number; k: string}> = ({x, y, t, a, b, p, k}) => (
  <div style={{position: 'absolute', left: x, top: y}}>
    <div style={{fontFamily: MONO, fontSize: BS, fontWeight: 700, whiteSpace: 'pre', color: C.text}}>{paint(t, k)}</div>
    {p > 0 ? <>
      <div style={{position: 'absolute', left: a * BCW - BCW * 0.75, top: -6, fontFamily: MONO, fontSize: BS * 1.25, color: rgba(C.violet, 0.55 * p), fontWeight: 400}}>(</div>
      <div style={{position: 'absolute', left: b * BCW - BCW * 0.2, top: -6, fontFamily: MONO, fontSize: BS * 1.25, color: rgba(C.violet, 0.55 * p), fontWeight: 400}}>)</div>
    </> : null}
  </div>
);
export const S0402: React.FC = () => {
  const S = useS();
  const L1 = 'i >= 0 && i < n ==> P';
  const L2 = 'a ==> b ==> c';
  return (
    <>
      <Title at="line">How it groups</Title>
      <In at="line" x={160} y={250} from="up"><T s={30} w={700} c={C.dim}>binds more loosely than && and ||</T></In>
      <In at="line" d={6} x={0} y={0} from="fade"><Bracketed x={160} y={320} t={L1} a={0} b={15} p={S.lin('br1', 14)} k="l1" /></In>
      <In at="br1" d={12} x={160} y={420} w={1500} from="up"><T s={30} w={700} c={C.violet}>if i is in range, then P</T></In>
      <In at="chain" x={160} y={560} from="up"><T s={30} w={700} c={C.dim}>a chain groups to the right</T></In>
      <In at="chain" d={6} x={0} y={0} from="fade"><Bracketed x={160} y={630} t={L2} a={6} b={13} p={S.lin('br2', 14)} k="l2" /></In>
      <In at="br2" d={12} x={160} y={730} w={1500} from="up"><T s={26} w={600} c={C.dim}>faint brackets: what the parser reads, not what you type</T></In>
      <Strand n={3} />
    </>
  );
};

// ---------------------------------------------------------------- 8-3 · pause: nothing to check
export const S0403: React.FC = () => {
  const S = useS();
  const F = 'forall<i: Int> 0 <= i && i < v@.len() ==> v@[i]@ > 0';
  const walk = S.on('ans') ? (S.f - S.at('ans', 6)) : -1;
  const N = [-2, -1, 0, 1, 2, 3];
  const gx = 960, gy = 600;
  const green = S.lin('ans', 12, 70);
  return (
    <>
      <In at="q" x={100} y={140} w={1600} from="up"><div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, whiteSpace: 'pre', color: C.text, padding: '10px 18px', borderRadius: 12, border: `2.5px solid ${green > 0 ? rgba(C.green, green) : 'transparent'}`, width: 'fit-content'}}>{paint(F, 'f')}</div></In>
      <In at="q" d={10} x={100} y={240} from="fade"><div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.text}}>v<span style={{color: C.violet}}>@</span> = <span style={{color: C.dim}}>[ ]</span> <span style={{fontFamily: FONT, fontSize: 28, color: C.dim, fontWeight: 600}}>· empty</span></div></In>
      <Ring x={1720} y={270} />
      {S.on('ans') ? <>
        {/* the guard: a gate with no gap */}
        <div style={{position: 'absolute', left: gx - 16, top: gy - 120, width: 32, height: 240, borderRadius: 8, background: '#5a606d', border: `3px solid ${C.line}`}} />
        <div style={{position: 'absolute', left: gx - 220, top: gy - 190, width: 440, textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.amber}}>0 &lt;= i &amp;&amp; i &lt; 0</div>
        <div style={{position: 'absolute', left: gx + 120, top: gy - 30, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.dim, opacity: 0.6}}>v@[i]@ &gt; 0 <span style={{fontFamily: FONT, fontSize: 24}}>· never checked</span></div>
        <Svg>
          {N.map((n, j) => {
            const t = walk - j * 9;
            if (t < 0) return null;
            // walk up to the gate, then bounce back
            const go = clamp01(t / 18), back = clamp01((t - 18) / 16);
            const x = 260 + j * 0 + mix(0, gx - 300, go) - (gx - 360) * 0.5 * back - j * 60 * back;
            const y = gy + (j - 2.5) * 26;
            return <g key={n} opacity={1 - 0.5 * back}><circle cx={x} cy={y} r={24} fill={C.panel2} stroke={'#f2c38b'} strokeWidth={3} /><text x={x} y={y + 9} textAnchor="middle" fill={'#f2c38b'} fontFamily={MONO} fontSize={24} fontWeight={700}>{n}</text></g>;
          })}
        </Svg>
      </> : null}
      <Cap at="ans" d={70} y={800} c={C.green}>true, because there's nothing to check</Cap>
      <Strand n={3} />
    </>
  );
};

// ---------------------------------------------------------------- 9-1 · it never stops raining
const DROPS = Array.from({length: 46}, (_, i) => ({x: 60 + rnd('dx' + i) * 1400, v: 6 + rnd('dv' + i) * 7, ph: rnd('dp' + i) * 700, n: Math.round((rnd('dn' + i) - 0.5) * 2000)}));
export const S0404: React.FC = () => {
  const S = useS();
  const t = S.on('rain') ? S.f - S.at('rain') : 0;
  const ex = S.on('exists');
  const held = DROPS[17];
  const field = (
    <div style={{position: 'relative', width: 1520, height: 600}}>
      {DROPS.map((d, i) => {
        if (ex && i === 17) return null;
        const y = ((d.ph + t * d.v) % 760) - 80;
        // keep the held integer clear of its neighbours
        if (ex && Math.abs(d.x - held.x) < 110 && Math.abs(y - 70) < 60) return null;
        return <div key={i} style={{position: 'absolute', left: d.x, top: y, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: rgba('#cfe0ff', 0.75)}}>{d.n}</div>;
      })}
    </div>
  );
  const o = S.lin('rain', 14);
  return (
    <>
      <Title at="rain">For every integer</Title>
      {S.on('rain') ? <Fx x={200} y={220} w={1520} h={600} effects={[rainFall({drops: 3000, time: Math.min(10, t / 30), size: 1.4, speed: 2400, opacity: 0.5, color: '#cfe0ff', wind: 120} as any)]} style={{opacity: o}}>{field}</Fx> : null}
      <In at="rain" d={4} x={100} y={440} w={1720} from="pop">
        <div style={{margin: '0 auto', width: 'fit-content', padding: '18px 34px', borderRadius: 18, background: rgba(C.bg, 0.88), border: `3px solid ${rgba(C.violet, 0.8)}`, fontFamily: MONO, fontSize: 60, fontWeight: 700, whiteSpace: 'pre'}}>{paint(ex ? 'exists<i: Int> P(i)' : 'forall<i: Int> P(i)', ex ? 'e' : 'f')}</div>
      </In>
      {ex ? <div style={{position: 'absolute', left: 200 + held.x - 10, top: 290, padding: '4px 10px', borderRadius: 10, fontFamily: MONO, fontSize: 30, fontWeight: 800, color: C.amber, background: rgba(C.amber, 0.12), boxShadow: `0 0 26px ${rgba(C.amber, 0.7)}`, opacity: S.lin('exists', 10)}}>{held.n}</div> : null}
      <Cap at="rain" d={40} y={850} s={30} c={C.dim}>no loop could run this</Cap>
      <Strand n={3} adds={['rain', 'exists']} />
    </>
  );
};

// ---------------------------------------------------------------- 9-2 · two spellings
const TRIG = [
  'forall(',
  '    #[trigger(a + c, a + d)]',
  '    |c, d| a + c - c == a && a - d + d == a,',
  ')',
];
export const S0405: React.FC = () => {
  const S = useS();
  const tr = S.on('trigger');
  return (
    <>
      <Title at="two">Two spellings</Title>
      <Src x={100} y={220} w={820} s={28} title="bracket form · for example" at="two" lines={[{t: 'forall<c: Int> a + c - c == a', spec: true}]} />
      <In at="two" d={8} x={100} y={330} w={820} from="fade"><T s={28} w={700} c={C.violet}>Pearlite's own</T></In>
      <Src x={1000} y={220} w={820} s={tr ? 22 : 28} title="forall_syntax.rs" at="closure" lines={tr ? TRIG.map(t => ({t, spec: true})) : [{t: 'forall(|c| a + c - c == a)', spec: true}]} />
      <In at="closure" d={10} x={1000} y={tr ? 420 : 330} w={820} from="fade"><T s={28} w={700} c={C.teal}>plain Rust: no macro needed</T></In>
      {tr ? <>
        <Svg>
          <line x1={1520} y1={262} x2={1520} y2={322} stroke={C.text} strokeWidth={4} opacity={S.lin('trigger', 8)} />
          <path d={`M1520,262 L1600,278 L1520,296 Z`} fill={C.amber} opacity={S.lin('trigger', 8, 4)} />
        </Svg>
        <In at="trigger" d={10} x={1000} y={480} w={820} from="up"><T s={28} w={700} c={C.amber}>a trigger: a hint for the prover</T></In>
      </> : null}
      <Note x={1000} y={540} at="trigger" d={16}>tests/should_succeed/forall_syntax.rs</Note>
      <Strand n={5} />
    </>
  );
};
