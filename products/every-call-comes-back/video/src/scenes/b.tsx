// Chapter 2, checked code: 3-1 (the loop that rolls forever, pause), 4-1 (three rules), 4-2 (a ring of calls).
import React from 'react';
import {cylinder} from '@remotion/effects/cylinder';
import {shatter} from '@remotion/effects/shatter';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Ring} from '../kit';
import {Fx} from '../fx';
import {Src, Title, Cap, Note, Tag} from '../pat';
import {Throw, Hand, Err, errH, NONSENSE, F_VARIANT, clamp01, mix} from '../ecc';

// ---------------------------------------------------------------- 3-1 · the loop that rolls forever
export const S0201: React.FC = () => {
  const S = useS();
  // the drum turns until the question, then stays still
  const tStop = S.at('q');
  const rot = (Math.min(S.f, tStop) - S.at('code')) * 6;
  const withTag = S.on('tag');
  const lines = withTag ? [{t: '#[check(terminates)]', c: C.teal}, ...NONSENSE] : NONSENSE;
  const drumO = withTag ? 1 - S.lin('tag', 12) : 1;
  return (
    <>
      <Title at="code">The price of "if"</Title>
      <Src x={100} y={210} w={700} s={30} title="nonsense" lines={lines} at="code" hl={withTag ? [{at: 'tag', a: 1, b: 1, c: C.teal}] : [{at: 'code', a: 3, b: 3, c: C.gold}]} />
      {drumO > 0.01 ? (
        <In at="code" d={10} x={0} y={0} from="fade">
          <div style={{opacity: drumO}}>
            <Fx x={940} y={200} w={760} h={420} effects={[cylinder({radius: 200, rotation: rot, shading: 0.5, render: "front"} as any)]}>
              <div style={{position: 'absolute', left: 0, top: 160, width: 760, height: 100, display: 'flex', alignItems: 'center', justifyContent: 'space-around', background: rgba(C.gold, 0.14), borderTop: `3px solid ${C.gold}`, borderBottom: `3px solid ${C.gold}`}}>
                {[0, 1, 2].map(i => <div key={i} style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>while true {'{}'}</div>)}
              </div>
            </Fx>
            <In at="code" d={20} x={940} y={640} w={760} from="fade"><T s={26} w={600} c={C.dim}>round and round: the <span style={{fontFamily: MONO, color: C.text}}>1</span> never reaches the front</T></In>
          </div>
        </In>
      ) : null}
      <Ring x={1560} y={760} />
      <In at="q" x={100} y={560} w={760} from="fade" out="tag"><T s={34} w={700}>Does it verify, by default?</T></In>
      {S.on('ans') && !withTag ? (
        <In at="ans" x={100} y={630} w={800} from="pop">
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <svg width={52} height={52}><circle cx={26} cy={26} r={22} fill={rgba(C.green, 0.18)} stroke={C.green} strokeWidth={4} /><path d="M15 27 L23 35 L38 18" fill="none" stroke={C.green} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></svg>
            <T s={30} w={700} c={C.green}>verifies, vacuously: it never returns</T>
          </div>
        </In>
      ) : null}
      {withTag ? (
        <Err x={940} y={300} w={900} at="tag" d={14} s={22} file="tests/should_fail/terminates/loops_in_terminates.rs · the same error"
          lines={['error: `#[check(terminates)]` function must not', '       contain loops without variants.', 'help: Add a variant here: `#[variant(...)]`', 'note: looping occurs here']} />
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- 4-1 · three rules
const RULES = [
  {at: 'r1', text: 'call a function not marked to terminate', err: 'error: called program function `i_dont` in program (terminates) context', file: 'terminates-calls-nonterminate.rs'},
  {at: 'r2', text: 'recurse without a variant', err: 'error: Recursive program function without a `#[variant]` clause', file: 'simple_recursion.rs'},
  {at: 'r3', text: 'loop without a variant', err: 'error: `#[check(terminates)]` function must not contain loops without variants.', file: 'loops_in_terminates.rs'},
];
export const S0202: React.FC = () => {
  const S = useS();
  const vOn = S.on('var');
  return (
    <>
      <Title at="rules">A terminating function may not…</Title>
      <Svg>
        {RULES.map((r, i) => S.on(r.at) ? (
          <g key={i} opacity={vOn ? 1 - 0.55 * S.lin('var', 12) : 1}>
            <Hand x={150} y={250 + i * 150} c={C.blue} s={0.8} />
            <Throw hx={150} hy={250 + i * 150} L={240} h={40} p={S.lin(r.at, 40)} kind="broken" s={0.7} />
          </g>
        ) : null)}
      </Svg>
      {RULES.map((r, i) => S.on(r.at) ? (
        <In key={i} at={r.at} d={4} x={430} y={208 + i * 150} w={1400} from="left" dim={vOn ? 'var' : undefined}>
          <T s={30} w={700}>{r.text}</T>
          <div style={{fontFamily: MONO, fontSize: 19, color: C.red, marginTop: 6, whiteSpace: 'nowrap'}}>{r.err}</div>
          <div style={{fontFamily: MONO, fontSize: 16, color: C.dim, marginTop: 2}}>tests/should_fail/terminates/{r.file}</div>
        </In>
      ) : null)}
      {vOn ? (
        <>
          <Src x={100} y={690} w={820} s={24} title="f" lines={F_VARIANT} at="var" hl={[{at: 'var', a: 2, b: 2, c: C.green}]} />
          <Svg>
            <Hand x={1080} y={820} c={C.green} label="f(3)" s={0.85} />
            {[3, 2, 1, 0].map((v, i) => {
              const p = S.lin('var', 34, 8 + i * 22);
              return p > 0 ? (
                <g key={i}>
                  <Throw hx={1080} hy={820} L={360 - i * 70} h={70 - i * 12} p={p} kind="returns" s={0.7} trail={p < 1} />
                  {p >= 1 ? <text x={1180 + i * 150} y={770} textAnchor="middle" fill={C.green} fontFamily={MONO} fontWeight={700} fontSize={30}>{`x = ${v}`}</text> : null}
                </g>
              ) : null;
            })}
          </Svg>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- 4-2 · a ring of calls
const MUT = [
  'error: Mutually recursive functions: when calling `f3`...',
  'note: `f3` calls `m::f1`...',
  'note: then `m::f1` calls `f2`...',
  'note: finally `f2` calls `f3`.',
];
export const S0203: React.FC = () => {
  const S = useS();
  const crack = S.lin('crack', 50);
  const t = (S.f - S.at('ring')) / 45;   // the boomerang circles the ring
  const cx = 520, cy = 560, R = 230;
  const names = ['f1', 'f2', 'f3'];
  const pos = names.map((_, i) => [cx + R * Math.cos(-Math.PI / 2 + (i * 2 * Math.PI) / 3), cy + R * Math.sin(-Math.PI / 2 + (i * 2 * Math.PI) / 3)]);
  const seg = Math.floor(t) % 3, fr = t - Math.floor(t);
  const a0 = -Math.PI / 2 + (seg * 2 * Math.PI) / 3, a1 = a0 + (2 * Math.PI) / 3;
  const ang = mix(a0, a1, fr);
  const ring = (
    <Svg>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={rgba(C.gold, 0.5)} strokeWidth={4} strokeDasharray="14 10" />
      {pos.map(([x, y], i) => <Hand key={i} x={x} y={y} label={names[i]} c={C.blue} />)}
      {crack < 0.01 ? (
        <g transform={`translate(${cx + R * Math.cos(ang)},${cy + R * Math.sin(ang)}) rotate(${t * 360})`}>
          <path d="M -34 10 Q -2 -40 34 10 Q 30 18 22 15 Q -2 -18 -24 15 Q -31 18 -34 10 Z" fill={C.gold} />
        </g>
      ) : null}
    </Svg>
  );
  return (
    <>
      <Title at="ring">A ring of calls</Title>
      <In at="ring" x={0} y={0} from="fade">
        <Fx x={0} y={0} w={1060} h={1000} effects={crack > 0.01 ? [shatter({time: 1.6 * crack, pattern: 'glass', repetitions: 9, center: [0.49, 0.56], origin: [0.49, 0.56], strength: 3, gravity: 2.5, seed: 11} as any)] : []}>
          {ring}
        </Fx>
      </In>
      <Err x={1000} y={250} w={860} at="crack" d={10} s={20} lines={MUT} file="tests/should_fail/terminates/mutual_recursion.rs" />
      <Cap at="crack" d={40} x={1000} w={860} y={520} s={28} c={C.dim}>rejected outright, even when it would end</Cap>
    </>
  );
};
