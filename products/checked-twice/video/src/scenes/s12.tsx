// Scenes for section 12: Proofs about applications (S12-1 … S12-4)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Tx, G, Draw, Mark, Lock, LockI, EvCard, Rig, RRow, Verdict, CodeC, BoardI, EarlierMark, Badge, lerp, clamp01, bump, mix, txt, KW} from '../motifs';

// ------------------------------------------------------------ S12-1: a loop variant that counts down to its floor
export const F55: React.FC = () => {
  const S = useS();
  // the flag: moved inside the Critical Section, closes on one of its two marks
  const cs = S.on('10.08s') ? S.ease('10.08s', 14) : 0;
  const flagV = S.on('10.08s') ? clamp01((S.f - S.at('10.08s') - 10) / 20) : 0;
  const closed = S.on('12.40s');
  // the variant counts 3, 2, 1, 0 from 14.48 to 16.24
  const vt = S.on('14.48s') ? clamp01((S.f - S.at('14.48s')) / (S.at('16.24s') - S.at('14.48s'))) : 0;
  const v = 3 - Math.floor(vt * 3 + 1e-6);
  const done = S.on('16.24s');
  return (
    <>
      <H color={C.creusot}>The demo's Partitions</H>
      <CodeC x={100} y={250} w={760} s={26} at="3.52s" accent={C.creusot} title="a Resource declaration" lines={[
        {t: 'in_cs: v@ <= 1', c: C.creusot, at: '4.96s', hl: rgba(C.creusot, 0.18)},
        {t: '…', c: C.dim},
      ]} />
      <Svg>
        {S.on('6.88s') ? <g opacity={S.lin('6.88s', 8)}>
          <line x1={960} y1={250} x2={960} y2={420} stroke={C.text} strokeWidth={4} />
          <rect x={960} y={lerp(260, 340, flagV)} width={70} height={44} rx={4} fill={C.creusot} />
          <Tx x={1080} y={282} s={28} c={C.text} mono>1</Tx>
          <Tx x={1080} y={372} s={28} c={C.text} mono>0</Tx>
          <line x1={950} y1={282} x2={1060} y2={282} stroke={rgba(C.text, 0.3)} strokeWidth={2} strokeDasharray="5 5" />
          <line x1={950} y1={362} x2={1060} y2={362} stroke={rgba(C.text, 0.3)} strokeWidth={2} strokeDasharray="5 5" />
        </g> : null}
        {cs > 0 ? <rect x={920} y={232} width={220} height={210} rx={14} fill={closed ? 'none' : rgba(C.copper, 0.1)} stroke={C.copper} strokeWidth={3} strokeDasharray={closed ? '10 8' : undefined} opacity={closed ? 1 - S.lin('12.40s', 14) * 0.6 : cs} /> : null}
      </Svg>
      <Lb at="10.08s" x={1160} y={250} s={24} c={C.copper} wt={700}>a Critical Section</Lb>
      <Lb at="12.40s" x={1160} y={300} s={24} c={C.green} wt={700}>closes on 0 or 1 ✓</Lb>
      <Illus x={880} y={484} t="for example" at="13.68s" />
      {/* the loop with its variant */}
      <CodeC x={100} y={480} w={760} s={26} at="13.68s" accent={C.creusot} title="a loop" lines={[
        {t: '#[variant(n)]', c: C.creusot, hl: rgba(C.creusot, 0.18)},
        {t: 'while n > 0 {', c: C.text},
        {t: '    …', c: C.dim},
        {t: '    n -= 1;', c: C.text},
        {t: '}', c: C.text},
      ]} />
      <Svg>
        {S.on('14.48s') && !done ? <path d={`M880,${560} C960,${560} 960,${700} 880,${700}`} fill="none" stroke={C.creusot} strokeWidth={4} strokeDasharray="200" strokeDashoffset={200 - 200 * ((vt * 3) % 1)} /> : null}
        {done ? <Arrow x1={880} y1={740} x2={1000} y2={740} at="16.24s" color={C.green} w={4} /> : null}
      </Svg>
      {S.on('14.48s') ? (
        <div style={{position: 'absolute', left: 1000, top: 560, width: 140, height: 110, borderRadius: 14, border: `3px solid ${C.creusot}`, background: C.panel, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: S.lin('14.48s', 8)}}>
          <div style={{...txt(22, 600, C.dim)}}>variant</div>
          <div style={{...txt(46, 800, done ? C.green : C.text, true)}}>{done ? 0 : v}</div>
        </div>
      ) : null}
      <Lb at="16.24s" x={1010} y={724} s={24} c={C.green} wt={700}>loop exits</Lb>
      <In at="17.36s" x={1160} y={556} from="left"><Pill c={C.creusot} s={24}>within its declared bound</Pill></In>
      <In at="18.64s" x={1160} y={604} from="left"><Pill c={C.green} s={24}>no overflow</Pill></In>
      {/* 26 proof members */}
      <Lb at="20.72s" x={100} y={810} s={30} c={C.creusot} wt={800} mono>26 proof members</Lb>
      <div style={{position: 'absolute', left: 100, top: 860, display: 'flex', gap: 6, flexWrap: 'wrap', width: 560}}>
        {Array.from({length: 26}, (_, i) => S.on('20.72s', i) ? (
          <div key={i} style={{width: 36, height: 36, borderRadius: 6, border: `2px solid ${C.creusot}`, background: rgba(C.creusot, 0.15), display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 4, alignItems: 'center', opacity: S.lin('20.72s', 6, i)}}>
            {S.on('25.52s') ? [0, 1].map(k => <div key={k} style={{width: 22, height: 3, background: C.text}} />) : null}
          </div>
        ) : null)}
      </div>
      <EvCard x={1200} y={700} w={620} s={24} at="28.64s" ac="28.64s" ah="28.64s" aa="28.64s" lock claim="Invariants kept by every Critical Section; every loop ends within its bound; no overflow." how={['creusot']} assumes="the Kernel calls they make (the API's contracts)" />
      <In at="30.72s" x={1200} y={656} from="up"><Pill c={C.verus} s={22}>proved on the Kernel's side</Pill></In>
    </>
  );
};

// ------------------------------------------------------------ S12-2: two windows round each Pace, one forbidding a Pace and one requiring one
export const F56: React.FC = () => {
  const S = useS();
  const TX0 = 520, TX1 = 1800, VY = 620, AY = 520;
  const spikes = [620, 900, 1180, 1460, 1740];
  const tl = S.on('13.36s') ? S.ease('13.36s', 20) : 0;
  const url = S.on('18.40s') ? S.lin('18.40s', 10) : 0;
  const refused = S.on('21.28s') ? clamp01((S.f - S.at('21.28s')) / 24) : 0;
  const pend = S.on('24.64s');
  const esc = S.on('25.52s') ? S.lin('25.52s', 10) : 0;
  return (
    <>
      <H color={C.creusot}>PACEMAKER: two safety properties</H>
      {/* chambers and partitions */}
      <div style={{position: 'absolute', left: 100, top: 300, display: 'flex', gap: 10, opacity: S.on('2.40s') ? S.lin('2.40s', 8) : 0}}>
        {['therapy', 'comms', 'diag'].map(t => <Pill key={t} c={C.rose} s={22} mono>{t}</Pill>)}
      </div>
      {(['atrium', 'ventricle'] as const).map((t, i) => (
        <In key={t} at="2.40s" d={i * 4} x={100} y={i ? VY - 30 : AY - 30} w={260} h={64} from="left">
          <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${C.rose}`, background: rgba(C.rose, 0.1), display: 'flex', alignItems: 'center', paddingLeft: 18, ...txt(28, 700, C.text)}}>{t}</div>
        </In>
      ))}
      <In at="12.08s" x={100} y={250} from="pop"><Badge k="creusot" s={24} /></In>
      <Lb at="8.96s" x={100} y={960} s={26} c={C.dim} wt={600}>an exercise in verification, not a medical device</Lb>
      <Svg>
        {S.on('13.36s') ? <g>
          <line x1={TX0} y1={AY} x2={lerp(TX0, TX1, tl)} y2={AY} stroke={C.dim} strokeWidth={3} />
          <line x1={TX0} y1={VY} x2={lerp(TX0, TX1, tl)} y2={VY} stroke={C.dim} strokeWidth={3} />
          {spikes.map((x, i) => tl * (TX1 - TX0) > x - TX0 ? <line key={i} x1={x} y1={VY} x2={x} y2={VY - 70} stroke={C.rose} strokeWidth={5} /> : null)}
        </g> : null}
        {/* P1: upper-rate windows after each spike */}
        {url > 0 ? spikes.slice(0, 4).map((x, i) => <rect key={i} x={x + 6} y={VY - 90} width={120} height={100} fill={rgba(C.red, 0.16 * url)} stroke={rgba(C.red, 0.7 * url)} strokeWidth={2} />) : null}
        {S.on('21.28s') ? <g opacity={1 - clamp01((refused - 0.7) / 0.3)}>
          <line x1={980} y1={lerp(VY - 160, VY - 50, Math.min(refused * 2, 1))} x2={980} y2={lerp(VY - 160, VY - 50, Math.min(refused * 2, 1)) - 60} stroke={C.red} strokeWidth={5} />
          {refused > 0.5 ? <g><line x1={960} y1={VY - 150} x2={1000} y2={VY - 110} stroke={C.red} strokeWidth={5} /><line x1={1000} y1={VY - 150} x2={960} y2={VY - 110} stroke={C.red} strokeWidth={5} /></g> : null}
        </g> : null}
        {/* P2: a pending Pace inside an escape bracket after each spike */}
        {pend ? spikes.slice(0, 4).map((x, i) => <g key={i} opacity={S.lin('24.64s', 8, i * 2)}>
          <circle cx={x + 200} cy={VY + 40} r={9} fill={C.amber} />
          {esc > 0 ? <path d={`M${x + 140},${VY + 60} l0,14 l${200 * esc},0 l0,-14`} fill="none" stroke={C.amber} strokeWidth={3} /> : null}
        </g>) : null}
        {S.on('29.12s') ? <path d={`M1320,${AY - 50} l14,24 l-28,0 Z`} fill={C.sky} opacity={S.lin('29.12s', 8)} /> : null}
        {S.on('30.64s') ? <rect x={1600} y={AY - 52} width={26} height={26} rx={4} fill={C.checkers} opacity={S.lin('30.64s', 8)} /> : null}
      </Svg>
      <Illus x={TX0} y={420} t="intervals: illustrative" at="13.36s" />
      <Lb at="18.40s" x={620} y={VY - 140} s={22} c={C.red} wt={700}>upper-rate interval: no Pace</Lb>
      <Lb at="25.52s" x={760} y={VY + 84} s={22} c={C.amber} wt={700}>escape interval</Lb>
      <Lb at="29.12s" x={1346} y={AY - 66} s={22} c={C.sky} wt={600}>a State change</Lb>
      <Lb at="30.64s" x={1636} y={AY - 66} s={22} c={C.checkers} wt={600}>a command</Lb>
      {/* the two cards */}
      {([['P1', 'the ventricle is never paced within the upper-rate interval: never too fast', '21.28s', 'url_floor'], ['P2', 'a Pace is always pending within the escape interval: never too slow', '27.76s', 'order of events']] as [string, string, string, string][]).map(([k, t, at, lock], i) => S.on(at) ? (
        <div key={k} style={{position: 'absolute', left: 520 + i * 660, top: 740, width: 620, opacity: S.lin(at, 8), boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.creusot}`, background: C.panel, padding: '12px 18px'}}>
          <div style={{...txt(28, 800, C.creusot)}}>{k}</div>
          <div style={{...txt(24, 600, C.text), whiteSpace: 'normal'}}>{t}</div>
          {S.on('33.04s') ? <div style={{marginTop: 8, display: 'flex', alignItems: 'center', gap: 8, opacity: S.lin('33.04s', 8, i * 4), ...txt(22, 700, C.trust, i === 0)}}><LockI s={0.9} />{lock}</div> : null}
        </div>
      ) : null)}
      <Lb at="36.88s" x={1180} y={940} s={24} c={C.trust} wt={700}>not yet discharged for every Mode</Lb>
    </>
  );
};

// ------------------------------------------------------------ S12-3: a randomized test throwing schedules at the step until one breaks it
export const F57: React.FC = () => {
  const S = useS();
  const STEP = {x: 1080, y: 640, w: 170, h: 100};
  const stream = S.on('29.36s') ? (S.f - S.at('29.36s')) : -1;
  const found = S.on('32.40s');
  return (
    <>
      <H color={C.creusot}>PACEMAKER: more proved, one tested</H>
      {([['the instructions each step returns are those of the Pace its state has pending', '1.52s'], ['a frame from the decoder really had its checksum', '7.12s'], ['only a Pace a timer compare could have delivered is counted as delivered', '12.08s']] as [string, string][]).map(([t, k], i) => (
        <EvCard key={i} x={100 + i * 590} y={236} w={560} s={22} at="0.48s" ac={k} ah={k} claim={t} how={['creusot']} />
      ))}
      {/* the timing Resource */}
      {S.on('16.76s') ? (
        <div style={{position: 'absolute', left: 100, top: 560, width: 500, opacity: S.lin('16.76s', 8), boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.creusot}`, background: rgba(C.creusot, 0.08), padding: '12px 18px'}}>
          <div style={{...txt(28, 800, C.text, true)}}>timing</div>
          <div style={{...txt(22, 600, C.dim)}}>pm-hw · the therapy Partition</div>
          <div style={{...txt(22, 600, S.on('20.00s') ? C.creusot : C.dim), whiteSpace: 'normal'}}>P8: the PVARP is extended in at most one of two successive cycles</div>
        </div>
      ) : null}
      <Svg>
        {S.on('20.00s') ? [0, 1, 2].map(i => {
          const p = clamp01((S.f - S.at('20.00s') - i * 14) / 18);
          return p > 0 && p < 1 ? <rect key={i} x={lerp(80, 600, p)} y={540} width={60} height={170} rx={8} fill={rgba(C.copper, 0.3)} stroke={C.copper} strokeWidth={3} /> : null;
        }) : null}
      </Svg>
      <Lb at="20.00s" x={100} y={770} s={24} c={C.copper} wt={700}>every Critical Section keeps it</Lb>
      {/* tested, not proved */}
      <In at="24.00s" x={1380} y={560} w={440} from="right">
        <div style={{boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.amber}`, background: C.panel, padding: '12px 18px'}}>
          <div style={{...txt(24, 600, C.text), whiteSpace: 'normal'}}>an unconfirmed Chamber always has a report to come</div>
          <div style={{...txt(24, 800, C.amber)}}>tested, not proved</div>
          {S.on('37.76s') ? <div style={{marginTop: 8, display: 'inline-block', borderRadius: 8, border: `2px solid ${C.red}`, padding: '2px 10px', ...txt(22, 700, C.text, true), opacity: S.lin('37.76s', 8)}}>B52 · fixed</div> : null}
        </div>
      </In>
      <In at="29.36s" x={STEP.x} y={STEP.y} w={STEP.w} h={STEP.h} from="pop">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${C.creusot}`, background: C.panel2, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 800, C.text, true)}}>step</div>
      </In>
      <Svg>
        {stream >= 0 ? Array.from({length: 8}, (_, i) => {
          const p = clamp01((stream - i * 9) / 26);
          if (p <= 0 || p >= 1) return null;
          const bad = found && i === 7;
          const x = p < 0.5 ? lerp(700, STEP.x - 100, p * 2) : lerp(STEP.x + STEP.w + 10, STEP.x + STEP.w + 120, (p - 0.5) * 2);
          return <g key={i} transform={`translate(${x},${STEP.y + 30})`}>
            {[0, 1, 2, 3].map(k => <rect key={k} x={k * 22} y={0} width={16} height={36} rx={3} fill={bad && k === 3 && S.on('35.04s') ? C.red : rgba(C.text, 0.5 + ((i * 7 + k * 3) % 5) * 0.1)} />)}
          </g>;
        }) : null}
      </Svg>
      <div style={{position: 'absolute', left: 700, top: 780, display: 'flex', gap: 6, flexWrap: 'wrap', width: 560}}>
        {S.on('31.04s') ? Array.from({length: 10}, (_, i) => <div key={i} style={{opacity: S.lin('31.04s', 6, i * 2), borderRadius: 6, border: `1.5px solid ${C.dim}`, padding: '0 8px', ...txt(22, 600, C.dim, true)}}>Mode</div>) : null}
      </div>
      <Lb at="31.04s" x={700} y={740} s={24} c={C.dim} wt={600}>ten Modes</Lb>
      <Lb at="29.36s" x={700} y={600} s={24} c={C.dim} wt={600}>random event sequences</Lb>
      {S.on('29.36s') && !found ? <Lb at="29.36s" d={14} x={STEP.x + STEP.w + 20} y={STEP.y - 40} s={26} c={C.green} wt={800}>✓</Lb> : null}
      <Lb at="35.04s" x={1290} y={STEP.y + 110} s={24} c={C.red} wt={700}>a late ventricular report</Lb>
      <Svg>
        {S.on('37.76s') ? <g opacity={S.lin('37.76s', 8)}>
          <rect x={1300} y={880} width={110} height={70} rx={10} fill="#0b0e13" stroke={C.dim} strokeWidth={3} />
          <rect x={1430} y={880} width={110} height={70} rx={10} fill={rgba(C.rose, 0.4)} stroke={C.rose} strokeWidth={3} />
        </g> : null}
      </Svg>
      <Lb at="37.76s" x={1560} y={900} s={24} c={C.dim} wt={700}>atrium unpaced</Lb>
    </>
  );
};

// ------------------------------------------------------------ S12-4: a packing log of runs, one line per family
const FAM: [string, string, string][] = [
  ['single-Chamber pacing, parameter table', '37', '8.48s'], ['the inhibition window', '24', '11.52s'], ['hour-long runs, VVI and DDD', '2 + 1', '12.92s'],
  ['dual-Chamber pacing', '16 · 613 Paces judged', '15.12s'], ['the programmer link', '2–4 each', '20.96s'], ['injected faults', '16', '22.08s'],
  ['rate adaptation and related', '29', '23.48s'], ['magnet, battery, temporary pacing', '12', '24.80s'],
];
export const F58: React.FC = () => {
  const S = useS();
  const LG = {x: 100, y: 440, w: 1080};
  return (
    <>
      <H color={C.slate}>On the rig: a heart simulator</H>
      <Svg>
        <G at="1.12s">
          <BoardI x={300} y={236} w={200} h={100} />
          <BoardI x={620} y={236} w={200} h={100} lit={S.on('2.24s') ? S.lin('2.24s', 8) : 0} />
          <line x1={500} y1={286} x2={620} y2={286} stroke={C.dim} strokeWidth={3} />
        </G>
        {[['pace', '5.60s', C.rose], ['sense', '6.16s', C.sky]].map(([t, k, c], i) => S.on(k) ? <line key={t} x1={900} y1={262 + i * 40} x2={1200} y2={262 + i * 40} stroke={c} strokeWidth={4} opacity={S.lin(k, 8)} /> : null)}
      </Svg>
      <Lb at="1.12s" x={300} y={344} s={22} c={C.dim} wt={600}>target</Lb>
      <Lb at="1.12s" x={620} y={344} s={22} c={C.text} wt={700}>heart simulator</Lb>
      <Lb at="2.24s" x={100} y={376} s={22} c={C.dim} wt={600} w={1300} it>illustration: it plays the heart the way a weighted dummy plays the jumper in a drop test</Lb>
      <Lb at="5.60s" x={1210} y={248} s={22} c={C.rose} wt={700} mono>pace</Lb>
      <Lb at="6.16s" x={1210} y={288} s={22} c={C.sky} wt={700} mono>sense</Lb>
      <In at="7.12s" x={1320} y={256} from="pop"><Pill c={C.slate} s={24}>judge, written from the requirements</Pill></In>
      {/* the log page */}
      {S.on('8.48s') ? (
        <div style={{position: 'absolute', left: LG.x, top: LG.y, width: LG.w, opacity: S.lin('8.48s', 8), borderRadius: 10, boxShadow: '0 10px 30px rgba(0,0,0,0.4)', background: '#e9e4da', padding: '10px 20px', boxSizing: 'border-box'}}>
          {FAM.map(([t, n, k]) => (
            <div key={t} style={{display: 'flex', height: 52, alignItems: 'center', borderBottom: `1.5px solid ${rgba('#2a2f3a', 0.3)}`, opacity: S.on(k) ? S.lin(k, 6) : 0}}>
              <div style={{width: 560, ...txt(25, 600, '#1d2129')}}>{t}</div>
              <div style={{width: 320, ...txt(25, 700, '#1d2129', true)}}>{n}</div>
              <div style={{...txt(25, 800, '#1f7a4a', true), opacity: S.on('27.84s') ? 1 : 0}}>PASS</div>
            </div>
          ))}
          {S.on('30.16s') ? <div style={{borderTop: `3px solid ${C.copper}`, marginTop: 6, paddingTop: 4, ...txt(24, 700, '#8a4a22'), opacity: S.lin('30.16s', 8)}}>pacing step changed 12-04 · runs 2026-11-22 to 11-29</div> : null}
          {S.on('32.16s') ? <EarlierMark o={S.lin('32.16s', 8)} style={{top: -22}} /> : null}
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 1240, top: 440, width: 580}}>
        {S.on('35.52s') ? <div style={{...txt(28, 800, C.text, true), opacity: S.lin('35.52s', 8)}}>release lag ≤ 108.0 µs</div> : null}
        {S.on('35.52s') ? <div style={{...txt(24, 600, C.dim, true), opacity: S.lin('35.52s', 8, 6)}}>sense edge → timestamp ≤ 64.4 µs</div> : null}
        {S.on('35.52s') ? <div style={{...txt(24, 600, C.dim, true), opacity: S.lin('35.52s', 8, 10)}}>hold ≤ 81.4 µs</div> : null}
        {S.on('38.48s') ? <div style={{marginTop: 16, ...txt(24, 700, C.dim)}}>longest responses</div> : null}
        {([['pace', '0.363 ms'], ['sense_v', '0.521 ms'], ['sense_a', '0.482 ms'], ['control', '1.080 ms']] as [string, string][]).map(([k, v], i) => S.on('38.48s', i * 8) ? (
          <div key={k} style={{display: 'flex', justifyContent: 'space-between', width: 360, opacity: S.lin('38.48s', 6, i * 8), ...txt(26, 600, i === 3 ? C.text : C.dim, true)}}><span>{k}</span><span>{v}</span></div>
        ) : null)}
      </div>
    </>
  );
};
