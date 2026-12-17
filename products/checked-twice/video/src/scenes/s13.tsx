// Scenes for section 13: Keeping the proofs honest (S13-1, S13-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Tx, G, Draw, Mark, Bug, Lock, Rig, RRow, Verdict, CodeC, RegPage, Badge, lerp, clamp01, bump, mix, txt} from '../motifs';

// ------------------------------------------------------------ S13-1: the same planted bug run against an empty statement and a real one
const TARGETS: [string, string][] = [['Rust source', '11.92s'], ['a Lean file', '13.12s'], ['the Generator', '14.24s'], ['a configuration', '15.84s']];
export const F59: React.FC = () => {
  const S = useS();
  const hollow = S.on('5.76s');
  const dimL = S.on('28.20s') ? S.lin('28.20s', 10) : 0;
  const bugIn = S.on('9.68s') ? S.ease('9.68s', 12) : 0;
  const caught = S.on('10.32s');
  const roll = S.on('20.00s') ? Math.min(915, Math.round(915 * clamp01((S.f - S.at('20.00s')) / (S.at('22.80s') - S.at('20.00s'))))) : 0;
  return (
    <>
      <H color={C.red}>A ✓ that means something</H>
      <CodeC x={100} y={250} w={620} s={26} at="0.48s" title="fn f(…)" lines={[{t: 'ensures true', c: C.text, hl: rgba(C.text, 0.08)}, {t: '{ … }', c: C.dim}]} />
      <CodeC x={1000} y={250} w={620} s={26} at="6.96s" title="fn f(…)" lines={[{t: 'ensures  a real statement', c: C.verus, hl: rgba(C.verus, 0.1)}, {t: '{ … }', c: C.dim}]} />
      <Svg>
        {S.on('5.28s') ? <g opacity={(1 - 0.7 * dimL) * S.lin('5.28s', 8)}>
          <circle cx={790} cy={310} r={34} fill={hollow ? 'none' : rgba(C.green, 0.3)} stroke={C.green} strokeWidth={4} />
          <path d="M772,310 l12,13 l22,-26" fill="none" stroke={C.green} strokeWidth={hollow ? 3 : 7} strokeDasharray={hollow ? '5 5' : undefined} />
        </g> : null}
        {S.on('6.96s') ? <g opacity={S.lin('6.96s', 8)}>
          <circle cx={1690} cy={310} r={34} fill={caught ? rgba(C.red, 0.25) : rgba(C.green, 0.3)} stroke={caught ? C.red : C.green} strokeWidth={4} />
          {caught ? <g><line x1={1676} y1={296} x2={1704} y2={324} stroke={C.red} strokeWidth={6} /><line x1={1704} y1={296} x2={1676} y2={324} stroke={C.red} strokeWidth={6} /></g>
            : <path d="M1672,310 l12,13 l22,-26" fill="none" stroke={C.green} strokeWidth={7} />}
        </g> : null}
        {S.on('9.68s') ? <><Bug x={420} y={lerp(180, 372, bugIn)} s={0.9} /><Bug x={1320} y={lerp(180, 372, bugIn)} s={0.9} /></> : null}
      </Svg>
      <Lb at="5.76s" x={740} y={360} s={22} c={C.dim} wt={600}>nothing inside</Lb>
      <Lb at="10.32s" x={1640} y={360} s={26} c={C.red} wt={700}>caught</Lb>
      <Lb at="10.32s" x={740} y={400} s={22} c={C.dim} wt={600} out="28.20s">still ✓</Lb>
      <Illus x={1000} y={214} t="for example" at="6.96s" />
      {/* four targets */}
      <div style={{position: 'absolute', left: 100, top: 520, display: 'flex', gap: 24}}>
        {TARGETS.map(([t, k]) => S.on(k) ? (
          <div key={t} style={{width: 380, opacity: S.lin(k, 8)}}>
            <div style={{borderRadius: 12, border: `2.5px solid ${rgba(C.text, 0.5)}`, background: C.panel, padding: '10px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', ...txt(26, 700, C.text)}}>
              {t}<span style={{color: C.red, opacity: S.on(k, 12) ? 1 : 0}}>✗</span>
            </div>
            {S.on('17.12s') ? <div style={{marginTop: 6, paddingLeft: 16, borderLeft: `2px solid ${C.dim}`, opacity: S.lin('17.12s', 8), ...txt(22, 600, C.dim), whiteSpace: 'normal'}}>registered with the proof that must reject it</div> : null}
          </div>
        ) : null)}
      </div>
      <Svg>
        {TARGETS.map(([t, k], i) => S.on(k) && !S.on(k, 12) ? <Bug key={t} x={100 + i * 404 + 340} y={lerp(470, 545, S.ease(k, 10))} s={0.6} /> : null)}
      </Svg>
      {/* the terminal */}
      {S.on('20.00s') ? (
        <div style={{position: 'absolute', left: 100, top: 700, width: 1100, opacity: S.lin('20.00s', 8), borderRadius: 12, background: '#0b0e13', border: `2px solid ${rgba(C.slate, 0.6)}`, padding: '12px 20px', boxSizing: 'border-box'}}>
          <div style={{...txt(26, 600, C.text, true)}}><span style={{color: C.dim}}>$ </span>cargo xtask mutations</div>
          {[0, 1, 2].map(i => S.on('20.00s', 6 + i * 6) ? <div key={i} style={{...txt(24, 600, C.dim, true)}}>… killed</div> : null)}
          <div style={{...txt(32, 800, S.on('22.80s') ? C.green : C.text, true)}}>{S.on('22.80s') ? '915 / 915 caught' : String(roll)}</div>
        </div>
      ) : null}
      <Lb at="28.20s" x={1260} y={760} s={26} c={C.dim} wt={700} w={560} wrap>a proof that passed with its bug in place would have an empty statement</Lb>
    </>
  );
};

// ------------------------------------------------------------ S13-2: two inspection tags on every pack
export const F60: React.FC = () => {
  const S = useS();
  const blink = S.on('12.72s') ? bump((S.f - S.at('12.72s')) / 18) : 0;
  const tick = S.on('18.72s') ? clamp01((S.f - S.at('18.72s')) / 50) : 0;
  return (
    <>
      <H color={C.text}>And the rest of the bookkeeping</H>
      {/* Creusot goals, two disjoint solver sets */}
      <div style={{position: 'absolute', left: 100, top: 240, display: 'flex', gap: 16}}>
        {Array.from({length: 4}, (_, i) => S.on('2.24s', i * 3) ? (
          <div key={i} style={{width: 300, opacity: S.lin('2.24s', 8, i * 3), borderRadius: 12, border: `2.5px solid ${C.creusot}`, background: C.panel, padding: '8px 12px', boxSizing: 'border-box'}}>
            <div style={{...txt(24, 700, C.text)}}>goal</div>
            {S.on('4.24s') ? <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6, marginTop: 6, opacity: S.lin('4.24s', 8, i * 2)}}><Pill c={C.creusot} s={22}>Alt-Ergo · Z3</Pill><Pill c={C.creusot} s={22}>CVC5 · CVC4</Pill></div> : null}
          </div>
        ) : null)}
      </div>
      <div style={{position: 'absolute', left: 100, top: 440, display: 'flex', gap: 16}}>
        {Array.from({length: 4}, (_, i) => S.on('6.76s', i * 3) ? (
          <div key={i} style={{width: 300, opacity: S.lin('6.76s', 8, i * 3), borderRadius: 12, border: `2.5px solid ${C.copper}`, background: C.panel, padding: '8px 12px', boxSizing: 'border-box'}}>
            <div style={{...txt(24, 700, C.text)}}>Kernel function</div>
            {S.on('8.08s') ? <div style={{display: 'flex', gap: 6, marginTop: 6, opacity: S.lin('8.08s', 8, i * 2)}}><Badge k="verus" s={22} /><Badge k="lean" s={22} /></div> : null}
          </div>
        ) : null)}
      </div>
      <Illus x={100} y={204} t="illustration: two inspection tags on every pack" at="4.24s" />
      {/* the register of trusted items */}
      <Svg>
        {S.on('11.56s') ? <RegPage x={1440} y={250} w={340} n={4} o={S.lin('11.56s', 8)} /> : null}
        {S.on('12.72s') ? <circle cx={1610} cy={560} r={20} fill={blink > 0.05 ? C.red : rgba(C.dim, 0.4)} /> : null}
      </Svg>
      <Lb at="11.56s" x={1440} y={210} s={24} c={C.trust} wt={700}>every trusted item, registered</Lb>
      <Lb at="12.72s" x={1440} y={594} s={22} c={C.dim} wt={600} w={380} wrap>a padlock with no line: the check fails</Lb>
      {/* coverage */}
      <Rig x={100} y={600} w={1060} h={380} at="16.80s" cmd="--coverage">
        <div style={{padding: '10px 22px'}}>
          {Array.from({length: 6}, (_, i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, height: 44, opacity: S.on('20.96s', i * 2) ? 1 : 0.25}}>
              <div style={{width: 160, ...txt(24, 600, C.dim, true)}}>run {i + 1}</div>
              {S.on('20.96s', i * 2) ? <Verdict at="20.96s" s={26} date="2026-12-04" /> : null}
            </div>
          ))}
        </div>
      </Rig>
      {S.on('18.72s') ? (
        <div style={{position: 'absolute', left: 1220, top: 640, width: 600, opacity: S.lin('18.72s', 8), borderRadius: 12, background: '#0b0e13', border: `2px solid ${rgba(C.copper, 0.5)}`, padding: '10px 16px', boxSizing: 'border-box'}}>
          <div style={{...txt(22, 600, C.dim)}}>Kernel source lines</div>
          {Array.from({length: 7}, (_, i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, height: 36}}>
              <div style={{width: 24, ...txt(24, 800, C.slate)}}>{tick * 7 > i ? '✓' : ''}</div>
              <div style={{height: 10, borderRadius: 5, width: 120 + ((i * 97) % 300), background: rgba(C.text, 0.25)}} />
            </div>
          ))}
        </div>
      ) : null}
    </>
  );
};
