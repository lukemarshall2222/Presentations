// Part 1, what gets checked: slides 8-3-1, 8-4-1, 8-4-2, 8-5-1, 8-5-2, 8-6-1 and 8-7-1.
import React from 'react';
import {vibrance} from '@remotion/effects/vibrance';
import {liquidContours} from '@remotion/effects/liquid-contours';
import {C, FONT, MONO, rgba, useS, In, T, Svg} from '../kit';
import {Stamp} from '../kani';
import {Fx, Illus} from '../fx';
import {Src, Pane, Txt, Cmd, Cap, geo, ly, mix, clamp01, interpolate, CL} from '../motifs';
import {ALIAS, SHIFT, F2I, UNALIGNED, LEAK, OVERFLOW, NONZERO, UNINIT, Plinth, Dock} from '../motifs8';

// ---------------------------------------------------------------- 8-3-1 · Two kinds of limit
export const S0101: React.FC = () => {
  const S = useS();
  const inh = ['bounded model checking', 'undecidable properties', 'undefined behaviour'];
  const ny = ['features not modelled', 'gaps in checks', 'stale lists'];
  const er = S.ease('erase', 20);
  const tag = S.lin('erase', 24, 22);
  return (
    <>
      <In at="piles" x={100} y={130} from="left"><T s={44} w={800}>Two kinds of limit</T></In>
      <In at="inh" x={110} y={250} from="fade"><T s={30} w={800} c={C.dim}>inherent</T></In>
      {inh.map((t, i) => (
        <In key={t} at="inh" d={10 + i * 12} x={110} y={320 + i * 120} w={760} from="fade">
          <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 800, color: rgba(C.text, 0.82), textShadow: '0 2px 0 rgba(0,0,0,0.6), 0 -1px 0 rgba(255,255,255,0.06)'}}>{t}</div>
        </In>
      ))}
      <In at="inh" d={50} x={110} y={690} from="fade"><T s={26} w={600} c={C.dim}>won't change</T></In>
      {/* the blackboard */}
      <In at="ny" x={980} y={240} w={840} h={560} from="up">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 10, background: 'linear-gradient(160deg, #23392f, #1a2c24)', border: '14px solid #6b4a2e', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', position: 'relative', color: C.text}}>
          <div style={{position: 'absolute', left: 36, top: 24, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: 'rgba(240,240,230,0.7)', fontStyle: 'italic'}}>not yet</div>
          {ny.map((t, i) => (
            <div key={t} style={{position: 'absolute', left: 36, top: 100 + i * 100, fontFamily: FONT, fontSize: 44, fontWeight: 600, fontStyle: 'italic', color: 'rgba(240,240,230,0.88)', opacity: S.lin('ny', 12, 8 + i * 12) * (i === 2 ? 1 - er : 1), letterSpacing: 1}}>{t}</div>
          ))}
          {S.on('erase') ? <div style={{position: 'absolute', left: mix(20, 560, er), top: 296, width: 160, height: 70, borderRadius: 8, background: 'linear-gradient(180deg, #c9b38a 0 40%, #3b3b45 40%)', opacity: 1 - S.lin('erase', 8, 22)}} /> : null}
          {S.on('erase', 22) ? <div style={{position: 'absolute', right: 30, bottom: 24, fontFamily: FONT, fontSize: 34, fontWeight: 700, fontStyle: 'italic', color: 'rgba(255,230,160,0.95)', clipPath: `inset(0 ${100 - tag * 100}% 0 0)`}}>Kani 0.68: tested</div> : null}
        </div>
      </In>
      <Cap at="erase" d={40} y={880} s={30} c={C.dim} w={1500}>where Kani's own lists disagree with the tool, the tool is what counts</Cap>
      <Dock n={0} />
    </>
  );
};

// ---------------------------------------------------------------- 8-4-1 · Default checks, firing (smoke alarms)
const DEFAULTS = ['arithmetic overflow', 'division by zero', 'pointer dereference (null, dangling, misaligned …)', 'array and slice bounds', 'panics', 'shift distance', 'float to integer', 'memory leaks'];
const Alarm: React.FC<{on: number; x: number; y: number}> = ({on, x, y}) => (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={70} height={40}>
    <path d="M4,4 H66 Q66,30 35,34 Q4,30 4,4 Z" fill="#e8e4da" stroke="#9aa0ab" strokeWidth={2} />
    <circle cx={35} cy={16} r={6} fill={on > 0 ? C.red : '#5a5f69'} />
    {on > 0 ? <circle cx={35} cy={16} r={6 + 18 * on} fill="none" stroke={C.red} strokeWidth={3} opacity={1 - on} /> : null}
  </svg>
);
const ACARDS = [
  {k: 'a1', lines: SHIFT, msg: 'attempt to shift left with overflow', row: 5},
  {k: 'a2', lines: F2I, msg: 'float_to_int_unchecked: attempt to convert a non-finite value to an integer', row: 6},
  {k: 'a3', lines: UNALIGNED, msg: 'misaligned pointer dereference: address must be a multiple of its type\'s alignment', row: 2},
];
export const DefaultList: React.FC<{tick: (i: number) => number; at?: any; leak?: number}> = ({tick, at = 0, leak = 0}) => {
  const S = useS();
  return (
    <>
      {DEFAULTS.map((t, i) => (
        <In key={t} at={at} d={i * 5} x={100} y={240 + i * 72} w={700} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <div style={{width: 34, height: 34, borderRadius: 8, border: `3px solid ${i === 7 && leak > 0 ? C.gold : C.teal}`, position: 'relative', flexShrink: 0}}>
              {tick(i) > 0 ? <svg width={34} height={34} style={{position: 'absolute', left: -3, top: -3}}><path d="M8,18 L15,25 L28,9" fill="none" stroke={C.green} strokeWidth={4} strokeDasharray="40" strokeDashoffset={40 * (1 - tick(i))} /></svg> : null}
            </div>
            <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, textDecoration: i === 7 && leak > 0.5 ? 'line-through' : undefined, textDecorationColor: C.gold}}>{t}</span>
            {i === 7 && leak > 0 ? <span style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.bg, background: C.gold, borderRadius: 8, padding: '3px 10px', opacity: leak}}>only on request</span> : null}
          </div>
        </In>
      ))}
    </>
  );
};
export const S0102: React.FC = () => {
  const S = useS();
  const blink = (k: string) => (S.on(k, 14) ? ((S.f - S.at(k, 14)) % 30) / 30 : 0);
  return (
    <>
      <In at="list" x={100} y={130} from="left"><T s={44} w={800}>Checked without being asked</T></In>
      <DefaultList at="list" tick={i => { const c = ACARDS.find(a => a.row === i); return c ? S.ease(c.k, 12, 16) : 0; }} />
      {ACARDS.map((c, i) => (
        <React.Fragment key={c.k}>
          <Src x={880} y={230 + i * 250} w={780} s={21} title={`${['shift.rs', 'float2int.rs', 'unaligned.rs'][i]} · for example`} lines={c.lines} at={c.k} />
          <In at={c.k} x={1580} y={206 + i * 250} from="pop"><Alarm on={blink(c.k)} x={0} y={0} /></In>
          <In at={c.k} d={18} x={880} y={230 + i * 250 + 30 + 21 * 1.5 * (c.lines.length + 1) + 6} w={780} from="up">
            <div style={{fontFamily: MONO, fontSize: 18, color: C.red, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>Failed Checks: {c.msg}</div>
          </In>
        </React.Fragment>
      ))}
      <Dock n={0} />
    </>
  );
};

// ---------------------------------------------------------------- 8-4-2 · One correction, and the off switches
export const S0103: React.FC = () => {
  const S = useS();
  const fl = S.ease('float', 50, 10);
  const blinkF = S.on('flag', 30) ? ((S.f - S.at('flag', 30)) % 30) / 30 : 0;
  const blinkO = S.on('over', 20) ? ((S.f - S.at('over', 20)) % 30) / 30 : 0;
  const flip = S.ease('over', 12);
  const TOG = ['--no-default-checks', '--no-memory-safety-checks', '--no-overflow-checks', '--no-undefined-function-checks', '--no-unwinding-checks'];
  return (
    <>
      <In at="tag" x={100} y={130} from="left"><T s={44} w={800}>One correction, and the off switches</T></In>
      <DefaultList tick={i => (i !== 7 ? 1 : 0)} leak={S.lin('tag', 12, 10)} />
      {/* the leak: a Box floats away, no alarm; then the CBMC flag catches it */}
      <Src x={880} y={230} w={760} s={21} title="leak.rs · for example" lines={LEAK} at="float" />
      {S.on('float') && !S.on('flag', 20) ? <div style={{position: 'absolute', left: 1500 + fl * 60, top: 300 - fl * 120, opacity: 1 - fl * 0.8, fontFamily: MONO, fontSize: 22, color: C.bg, background: C.violet, borderRadius: 8, padding: '4px 10px'}}>Box&lt;u32&gt;</div> : null}
      <In at="float" d={20} x={880} y={360} from="up"><span style={{fontFamily: MONO, fontSize: 22, color: C.green, fontWeight: 700}}>VERIFICATION:- SUCCESSFUL</span></In>
      <In at="flag" x={880} y={410} from="up"><Cmd k="o" s={20}>-Z unstable-options --cbmc-args --memory-leak-check</Cmd></In>
      <In at="flag" d={30} x={880} y={470} w={760} from="up"><span style={{fontFamily: MONO, fontSize: 19, color: C.red}}>Failed Checks: dynamically allocated memory never freed</span></In>
      <In at="flag" d={24} x={1660} y={226} from="pop"><Alarm on={blinkF} x={0} y={0} /></In>
      {/* the off switches */}
      {TOG.map((t, i) => {
        const off = i === 2 ? flip : 0;
        return (
          <In key={t} at="toggles" d={i * 5} x={880 + (i % 2) * 400} y={540 + Math.floor(i / 2) * 52} from="fade">
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <div style={{width: 48, height: 26, borderRadius: 99, background: off > 0.5 ? '#3a404d' : rgba(C.teal, 0.6), position: 'relative'}}><div style={{position: 'absolute', top: 3, left: mix(25, 3, off), width: 20, height: 20, borderRadius: 99, background: C.text}} /></div>
              <span style={{fontFamily: MONO, fontSize: 17, color: i === 2 ? C.text : C.dim}}>{t}</span>
            </div>
          </In>
        );
      })}
      <Src x={880} y={720} w={700} s={20} title="overflow.rs · for example" lines={OVERFLOW} at="over" />
      <In at="over" d={20} x={1600} y={700} from="pop"><Alarm on={blinkO} x={0} y={0} /></In>
      <In at="over" d={26} x={880} y={890} w={760} from="up"><span style={{fontFamily: MONO, fontSize: 19, color: C.red}}>still: attempt to add with overflow</span><span style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.gold, marginLeft: 20}}>Rust's own check: compiled in</span></In>
      <Dock n={0} />
    </>
  );
};

// ---------------------------------------------------------------- 8-5-1 · -Z valid-value-checks (vibrance)
export const S0104: React.FC = () => {
  const S = useS();
  const v = S.on('flag') ? mix(-0.55, 0.9, S.ease('flag', 30, 20)) : -0.55;
  const red = S.lin('flag', 12, 40);
  const s = 26, g = geo(s, true);
  return (
    <>
      <In at="plain" x={100} y={130} from="left"><T s={44} w={800}>Checks you turn on: invalid values</T></In>
      <Fx x={100} y={220} w={1560} h={720} effects={[vibrance({amount: v})]}>
        <Src x={0} y={20} w={1200} s={s} title="nonzero2.rs · for example" lines={NONZERO} at="plain" />
        {red > 0 ? <div style={{position: 'absolute', left: g.padL + 54 * g.cw - 4, top: 20 + ly(s, 4), width: 4 * g.cw + 8, height: g.lh, borderRadius: 6, border: `3px solid ${C.red}`, background: rgba(C.red, 0.25 * red), boxShadow: `0 0 ${20 * red}px ${C.red}`}} /> : null}
        <div style={{position: 'absolute', left: 1240, top: 60, width: 300, color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 20, color: C.dim}}>NonZeroU32</div>
          <div style={{marginTop: 8, width: 240, height: 110, borderRadius: 14, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.2), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 64, fontWeight: 700, color: red > 0 ? C.red : C.violet}}>0</div>
          <div style={{marginTop: 8, fontFamily: FONT, fontSize: 20, fontWeight: 600, color: C.dim}}>never 0, by definition</div>
        </div>
        <div style={{position: 'absolute', left: 0, top: 330, opacity: S.lin('plain', 12, 30)}}>
          <span style={{fontFamily: MONO, fontSize: 22, color: C.dim}}>$ kani nonzero2.rs</span>
          <span style={{fontFamily: MONO, fontSize: 22, color: C.green, fontWeight: 700, marginLeft: 24, opacity: 1 - red}}>VERIFICATION:- SUCCESSFUL</span>
        </div>
      </Fx>
      <In at="flag" x={100} y={600} from="up"><Cmd k="o" s={22}>kani nonzero2.rs -Z valid-value-checks</Cmd></In>
      <In at="flag" d={40} x={100} y={680} w={1500} from="up"><span style={{fontFamily: MONO, fontSize: 22, color: C.red}}>Failed Checks: Undefined Behavior: Invalid value of type `std::num::NonZero&lt;u32&gt;`</span></In>
      <Stamp x={110} y={740} ok={false} at="flag" d={46} s={30} />
      <Dock n={0} />
    </>
  );
};

// ---------------------------------------------------------------- 8-5-2 · -Z uninit-checks
export const S0105: React.FC = () => {
  const S = useS();
  const s = 24, g = geo(s, true);
  const red = S.lin('flag', 12, 30);
  const BX = 1180, BY = 330;
  const y0 = 230 + ly(s, 3) + g.lh / 2;
  return (
    <>
      <In at="cells" x={100} y={130} from="left"><T s={44} w={800}>Checks you turn on: uninitialised memory</T></In>
      <Src x={100} y={230} w={900} s={s} title="uninit2.rs · for example" lines={UNINIT} at="cells" />
      <In at="cells" d={10} x={BX} y={BY - 50} from="fade"><T s={24} w={700} c={C.dim}>fresh allocation, never written</T></In>
      {S.on('cells', 10) ? [0, 1, 2, 3].map(i => (
        <div key={i} style={{position: 'absolute', left: BX + i * 120, top: BY, width: 104, height: 104, borderRadius: 12, opacity: S.lin('cells', 10, 10 + i * 3), border: `3px solid ${red > 0.5 ? C.red : C.line}`, overflow: 'hidden', background: '#2a2e36'}}>
          {Array.from({length: 40}, (_, k) => <div key={k} style={{position: 'absolute', left: ((k * 37 + i * 11 + S.f * 7) % 100), top: ((k * 53 + i * 29 + S.f * 5) % 100), width: 4, height: 4, background: rgba('#ffffff', 0.25)}} />)}
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.dim}}>?</div>
        </div>
      )) : null}
      <Svg>{S.on('plain') ? <path d={`M${100 + g.padL + 16 * g.cw},${y0} C ${800},${y0} ${BX - 120},${BY + 52} ${BX - 6},${BY + 52}`} fill="none" stroke={red > 0.5 ? C.red : C.teal} strokeWidth={5} strokeDasharray="900" strokeDashoffset={900 * (1 - S.ease('plain', 18))} /> : null}</Svg>
      <In at="plain" d={16} x={BX} y={470} from="up"><span style={{fontFamily: MONO, fontSize: 22, color: C.green, fontWeight: 700, opacity: 1 - red}}>plain run: VERIFICATION:- SUCCESSFUL</span></In>
      <In at="flag" x={100} y={560} from="up"><Cmd k="o" s={22}>kani uninit2.rs -Z uninit-checks</Cmd></In>
      <In at="flag" d={30} x={100} y={640} w={1500} from="up"><span style={{fontFamily: MONO, fontSize: 22, color: C.red}}>Failed Checks: Undefined Behavior: Reading from an uninitialized pointer of type `*mut u32`</span></In>
      <In at="flag" d={60} x={100} y={720} from="up"><T s={26} w={600} c={C.dim}>both flags are unstable and may change</T></In>
      <Dock n={0} />
    </>
  );
};

// ---------------------------------------------------------------- 8-6-1 · What Kani doesn't check
const NOT = [['data races', 'sequential code only'], ['aliasing', "lifetimes aren't tracked"], ['mutating immutable data', "lifetimes aren't tracked"], ['inline assembly', 'not modelled'], ['ABI, target features', 'left to rustc'], ['invalid values', 'only with the flag']];
export const S0106: React.FC = () => {
  const S = useS();
  const al = S.ease('alias', 18);
  return (
    <>
      <In at="rows" x={100} y={130} from="left"><T s={44} w={800}>Not checked</T></In>
      {NOT.map(([t, why], i) => {
        const solid = i === 1 ? al : 0;
        return (
          <In key={t} at="rows" d={i * 22} x={100} y={220 + i * 100} w={1400} h={84} from="left">
            <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `3px ${solid > 0.5 ? 'solid' : 'dashed'} ${solid > 0.5 ? C.amber : rgba(C.slate, 0.6)}`, background: rgba(C.amber, 0.12 * solid), display: 'flex', alignItems: 'center', gap: 22, padding: '0 24px', color: C.text}}>
              <svg width={44} height={26}><path d="M3,13 Q22,-4 41,13" fill="none" stroke={C.dim} strokeWidth={3} /><path d="M3,13 Q22,22 41,13" fill="none" stroke={C.dim} strokeWidth={3} /><line x1={8} y1={20} x2={36} y2={4} stroke={C.dim} strokeWidth={3} /></svg>
              <span style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, width: 480}}>{t}</span>
              <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>{why}</span>
              {i === 1 && solid > 0 ? (
                <svg width={240} height={70} style={{marginLeft: 'auto', opacity: solid}}>
                  <rect x={160} y={15} width={70} height={40} rx={8} fill="none" stroke={C.text} strokeWidth={3} />
                  <path d="M10,20 C 80,20 100,30 158,30" fill="none" stroke={C.amber} strokeWidth={4} /><path d="M10,50 C 80,50 100,40 158,40" fill="none" stroke={C.amber} strokeWidth={4} />
                </svg>
              ) : null}
            </div>
          </In>
        );
      })}
      <Cap at="alias" d={60} y={840} x={100} w={1400} s={30}>Kani catches the symptom, if there is one. It doesn't catch the rule being broken.</Cap>
      <Dock n={0} add="pillar" />
    </>
  );
};

// ---------------------------------------------------------------- 8-7-1 · UB voids the verdict (liquidContours)
export const S0107: React.FC = () => {
  const S = useS();
  const melt = S.on('melt') ? S.ease('melt', 30) * (1 - S.ease('practical', 30)) : 0;
  const tilt = -6 * melt;
  return (
    <>
      <In at="back" x={100} y={130} from="left"><T s={44} w={800}>Undefined behaviour voids the verdict</T></In>
      <div style={{opacity: 1 - 0.85 * melt}}><Src x={100} y={220} w={760} s={23} title="alias.rs · for example" lines={ALIAS} at="back" /></div>
      {melt > 0.01 ? (
        <Fx x={100} y={220} w={760} h={420} style={{opacity: melt}} effects={[liquidContours({firstColor: '#5b6272', secondColor: '#1b1e25', spacing: 40, scale: 260, complexity: 0.35, smoothness: 0.7, seed: 5, offsetY: -S.f * 1.2, phase: S.f * 0.04})]}><div /></Fx>
      ) : null}
      <Plinth x={1000} y={240} scale={0.95} grow={[1]} tilt={tilt} labels />
      {melt > 0.01 ? (
        <Fx x={960} y={556} w={760} h={60} style={{opacity: melt}} effects={[liquidContours({firstColor: '#7a808c', secondColor: '#262a33', spacing: 26, scale: 120, complexity: 0.5, smoothness: 0.6, seed: 9, offsetX: S.f * 1.5, phase: S.f * 0.06})]}><div /></Fx>
      ) : null}
      <In at="proviso" x={100} y={700} w={1720} from="up"><T s={40} w={800} center>a verdict holds only if the program has no undefined behaviour</T></In>
      <In at="practical" d={10} x={100} y={790} w={1720} from="up"><T s={28} w={600} c={C.dim} center>inside <span style={{fontFamily: MONO}}>unsafe</span>: strong evidence, not a certificate. Use the opt-in checks; keep the unsafe part small.</T></In>
      <In at="list" x={100} y={860} w={1720} from="up"><T s={24} w={600} c={C.dim} center>even Rust's own list of undefined behaviour says it isn't complete</T></In>
    </>
  );
};
