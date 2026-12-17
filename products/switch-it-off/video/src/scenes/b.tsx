// Chapters 3 and 4: a first run; reading the findings.
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring} from '../kit';
import {Foot} from '../lib';
import {Illus, TutCard, Term, Pips, lineY, lerp, clamp01, SPEC, SAFE, ST, LineOpt} from '../motifs';

// ---------------------------------------------------------------- S0301 In place of verus
export const S0301: React.FC = () => {
  const S = useS();
  const sw = S.ease('swap', 18);
  const passDim = S.on('pass') ? 1 : 0;
  const CY = 330;
  return (
    <>
      <H color={C.blue}>In place of verus</H>
      <In at="cmd" x={160} y={CY - 50} w={1600} h={100}>
        <div style={{height: '100%', borderRadius: 16, background: '#070b16', border: `2px solid ${rgba(C.slate, 0.35)}`, display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: MONO, fontSize: 44, color: '#cfe8d6', overflow: 'hidden', whiteSpace: 'pre'}}>
          <span>$ </span>
          <span style={{position: 'relative', display: 'inline-block', width: lerp(5, 9, sw) * 26.4, height: 60}}>
            <span style={{position: 'absolute', left: 0, top: 4 + sw * 50, opacity: 1 - sw}}>verus</span>
            <span style={{position: 'absolute', left: 0, top: 4 - (1 - sw) * 50, opacity: sw, color: C.gold, fontWeight: 700}}>verus-cov</span>
          </span>
          <span> src/lib.rs --crate-type=lib</span>
        </div>
      </In>
      <In at="swap" d={14} x={160} y={CY + 64} w={1000}><T s={26} w={600} c={C.dim}>the same arguments, unchanged</T></In>
      <Svg>
        <Arrow x1={400} y1={CY + 120} x2={400} y2={560} at="fork" color={C.dim} w={6} head={false} />
        <Arrow x1={400} y1={560} x2={880} y2={720} at="fail" color={C.red} w={6} bend={-60} />
        <Arrow x1={400} y1={560} x2={880} y2={480} at="pass" color={C.green} w={6} bend={40} />
      </Svg>
      <In at="fork" x={180} y={580} w={200}><T s={28} w={800}>Verus runs</T><T s={22} w={600} c={C.dim}>normally, first</T></In>
      <In at="fail" x={900} y={660} w={860} h={130} dim={passDim ? 'pass' : undefined}>
        <div style={{height: '100%', borderRadius: 16, border: `3px solid ${C.red}`, background: rgba(C.red, 0.1), padding: '16px 24px', boxSizing: 'border-box'}}>
          <T s={30} w={800} c={C.red}>does not verify → exit 1</T>
          <T s={24} w={600} c={C.dim} style={{marginTop: 6}}>the failed goals are listed; no coverage is computed</T>
        </div>
      </In>
      <In at="pass" x={900} y={420} w={860} h={130}>
        <div style={{height: '100%', borderRadius: 16, border: `3px solid ${C.green}`, background: rgba(C.green, 0.12), padding: '16px 24px', boxSizing: 'border-box'}}>
          <T s={30} w={800} c={C.green}>verifies → re-check every goal</T>
          <T s={24} w={600} c={C.dim} style={{marginTop: 6}}>with Z3, to work out what each proof used</T>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0302 The summary
const SUMMARY: (string | [string, string])[] = [
  ['verus-cov: verified', C.green],
  'Spec coverage: 58.62% (necessary 17, redundant 0, assumed_necessary 0, unused 12, trusted 2, not_verified 1)',
  'Safety coverage: 20.69% (necessary 6, redundant 0, assumed_necessary 0, unused 23, trusted 2, not_verified 1)',
  'Trusted base functions: external_body 1, external 0, contains_assume 1',
  'Vacuity warnings: 4',
  'Diagnostics: 0',
  'Time budget exhausted: no',
  'Report: verus-cov-report.json',
];
const JQ = [
  'lib.rs:21  ensures_clause         unused', 'lib.rs:26  proof_statement        unused', 'lib.rs:32  requires_clause        unused',
  'lib.rs:34  ensures_clause         unused', 'lib.rs:45  ensures_clause         unused', 'lib.rs:51  loop_invariant_clause  unused',
  'lib.rs:52  decreases_clause       unused', 'lib.rs:63  ensures_clause         unused', 'lib.rs:65  exec_statement         unused',
  'lib.rs:73  ensures_clause         unused', 'lib.rs:79  ensures_clause         unused', 'lib.rs:94  exec_statement         unused (no_hypothesis_occurrence)',
];
export const S0302: React.FC = () => {
  const S = useS();
  const seg = S.ease('strip', 26);
  const U = 17; // px per element
  const BX = 1310, BY = 360;
  return (
    <>
      <Term x={90} y={150} w={1180} s={16.5} at="print" step={5} lines={SUMMARY} title="verus-cov src/lib.rs --crate-type=lib" />
      <In at="strip" x={BX} y={BY - 70} w={520}><T s={28} w={800} c={SPEC}>spec: 58.62%</T></In>
      {S.on('strip') ? (
        <div style={{position: 'absolute', left: BX, top: BY, opacity: Math.min(1, seg * 2)}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 17 * U * seg, height: 46, background: ST.necessary, borderRadius: '10px 0 0 10px'}} />
          <div style={{position: 'absolute', left: 17 * U, top: 0, width: 12 * U * clamp01(seg * 1.4 - 0.4), height: 46, background: ST.unused, borderRadius: '0 10px 10px 0'}} />
          <T s={22} w={700} c={C.bg} style={{position: 'absolute', left: 12, top: 9, whiteSpace: 'nowrap'}}>17 necessary</T>
          <T s={22} w={700} c={C.bg} style={{position: 'absolute', left: 17 * U + 10, top: 9, opacity: seg, whiteSpace: 'nowrap'}}>12 unused</T>
          {[ST.trusted, ST.trusted, ST.not_verified].map((c, i) => (
            <div key={i} style={{position: 'absolute', left: 29 * U + 18 + i * 22, top: 6 + 20 * seg, width: 16, height: 34, border: `2.5px solid ${c}`, borderRadius: 4, opacity: seg, boxSizing: 'border-box'}} />
          ))}
          <T s={19} w={600} c={C.dim} style={{position: 'absolute', left: 0, top: 60, opacity: seg, whiteSpace: 'nowrap'}}>outside the bar: trusted 2, not verified 1</T>
        </div>
      ) : null}
      <In at="strip" d={20} x={BX} y={BY + 120} w={520}><T s={28} w={800} c={SAFE}>safety: 20.69%</T></In>
      <In at="caption" x={BX} y={BY + 200} w={520} h={120}>
        <div style={{height: '100%', borderRadius: 16, background: rgba(C.blue, 0.1), border: `2px solid ${rgba(C.blue, 0.5)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26}}>
          <T s={30} w={800}>18 goals</T><T s={30} w={800} c={C.dim}>·</T><T s={30} w={800}>70 checks</T><T s={30} w={800} c={C.dim}>·</T><T s={30} w={800}>~1 s</T>
        </div>
      </In>
      <Term x={90} y={560} w={1150} s={17} at="jq" step={3} title="jq … verus-cov-report.json   (elements no spec goal needed)" lines={JQ} />
    </>
  );
};

// ---------------------------------------------------------------- S0401 An assert and a requires nobody needs
export const S0401: React.FC = () => {
  const S = useS();
  const s = 22, Y = 250, X2 = 1000;
  const o: Record<number, LineOpt> = {};
  if (S.on('assert')) o[26] = {c: ST.unused, tag: 'unused', tagC: ST.unused};
  if (S.on('lemma')) o[24] = {c: ST.necessary, tag: 'necessary', tagC: ST.necessary};
  const o2: Record<number, LineOpt> = {};
  if (S.on('grey')) o2[32] = {c: ST.unused, dim: S.lin('grey', 12), tag: 'unused', tagC: ST.unused};
  const ly = (l: number) => lineY(Y, 17, l, s);
  const PR = [{x: 0, r: 0}, {x: 5, r: 0}];
  return (
    <>
      <TutCard x={90} y={Y} w={860} a={17} b={28} s={s} opts={o} tagX={640} />
      <In at="assert" d={8} x={90} y={Y + 470} w={860}><T s={24} w={600} c={ST.unused}>line 26: every goal in square was proved without it</T></In>
      <Svg>
        <Arrow x1={630} y1={ly(24)} x2={420} y2={ly(27)} at="lemma" d={10} color={ST.necessary} w={3} bend={-40} />
        <Arrow x1={630} y1={ly(24)} x2={380} y2={ly(21)} at="lemma" d={16} color={ST.necessary} w={3} bend={40} />
      </Svg>
      <In at="lemma" d={22} x={90} y={Y + 510} w={860}><T s={24} w={600} c={ST.necessary}>line 24 serves the overflow check (27) and the postcondition (21)</T></In>
      <In at="clamp" x={X2} y={Y} w={830}>
        <TutCard x={0} y={0} w={830} a={30} b={41} s={s} opts={o2} tagX={420} />
      </In>
      <In at="probe" x={X2} y={720} w={830} h={200}>
        <div style={{height: '100%', borderRadius: 16, background: rgba(C.blue, 0.08), border: `2px solid ${rgba(C.blue, 0.45)}`, padding: '14px 22px', boxSizing: 'border-box'}}>
          <T s={24} w={800} c={C.blue}>probe: hi = 0</T>
          {PR.map((p, i) => (
            <In key={i} at="probe" d={10 + i * 14} x={22} y={56 + i * 60} w={780} from="left">
              <T s={30} w={700} mono>clamp({p.x}, 0) = 0   <span style={{color: C.dim}}>r &lt;= hi:</span> <span style={{color: C.green}}>0 &lt;= 0 ✓</span></T>
            </In>
          ))}
        </div>
      </In>
      {S.on('probe') ? <Illus x={X2 + 640} y={730} t="for example" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0402 One loop, two answers (pause)
const SIGNS = [
  {t: 'invariant i <= n', sp: 'necessary', sa: 'unused', k: 'a1'},
  {t: 'invariant i >= 0', sp: 'unused', sa: 'unused', k: 'a2'},
  {t: 'decreases n - i', sp: 'unused', sa: 'necessary', k: 'a3'},
];
export const S0402: React.FC = () => {
  const S = useS();
  const cx = 470, cy = 560, rx = 300, ry = 190;
  const run = S.on('loop') ? Math.min(S.f, S.at('ask')) - S.at('loop') : 0;
  const ang = run / 24; // a lap every ~5 s, stopped at the question
  const i = Math.min(5, Math.floor(ang / (2 * Math.PI) * 1.6));
  const dx = cx + rx * Math.cos(ang - Math.PI / 2), dy = cy + ry * Math.sin(ang - Math.PI / 2);
  const flag = S.ease('a3', 18);
  return (
    <>
      <H color={C.amber} sub="count_up: let mut i = 0; while i < n { i = i + 1; }">One loop, two answers</H>
      <Svg>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={rgba(C.blue, 0.6)} strokeWidth={14} opacity={S.lin('loop', 12)} />
        {S.on('loop') ? <circle cx={dx} cy={dy} r={20} fill={C.gold} /> : null}
        {flag > 0 ? <g transform={`translate(${cx + rx - 6}, ${cy - 30}) scale(${flag})`}><line x1={0} y1={0} x2={0} y2={-70} stroke={C.text} strokeWidth={5} /><path d="M0,-70 L46,-58 L0,-46 Z" fill={C.green} /></g> : null}
      </Svg>
      {S.on('loop') ? <T s={40} w={800} mono style={{position: 'absolute', left: cx - 90, top: cy - 28}}>i = {i}</T> : null}
      <In at="loop" d={10} x={cx - 150} y={cy + ry + 30} w={300}><T s={22} w={600} c={C.dim} center>n = 5, for example</T></In>
      {SIGNS.map((g, k) => {
        const ans = S.on(g.k);
        return (
          <In key={k} at="loop" d={12 + k * 8} x={900} y={300 + k * 140} w={700} h={100} from="right">
            <div style={{height: '100%', borderRadius: 14, background: rgba(C.panel2, 0.95), border: `2px solid ${ans ? rgba(C.text, 0.6) : rgba(C.line, 0.9)}`, display: 'flex', alignItems: 'center', padding: '0 24px', boxSizing: 'border-box'}}>
              <T s={34} w={700} mono>{g.t}</T>
            </div>
            <Pips x={600} y={39} sp={ans ? g.sp : undefined} sa={ans ? g.sa : undefined} lbl={k === 0} />
          </In>
        );
      })}
      {S.on('a2') ? (
        <div style={{position: 'absolute', left: 1620, top: 420, opacity: S.lin('a2', 12)}}>
          <svg width={220} height={140}>
            <path d="M20 120 A90 90 0 0 1 200 120" fill="none" stroke={rgba(C.blue, 0.5)} strokeWidth={10} />
            <text x={14} y={138} fill={C.text} fontFamily={MONO} fontSize={22} fontWeight={700}>0</text>
            <text x={150} y={138} fill={C.dim} fontFamily={MONO} fontSize={18}>2³²−1</text>
          </svg>
          <T s={20} w={700} c={C.dim} style={{marginTop: -4}}>u32: no negative side</T>
        </div>
      ) : null}
      <Ring x={1700} y={830} r={64} />
      <In at="a3" d={20} x={900} y={760} w={700}><T s={26} w={700}>The two categories, kept apart.</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0403 Unused exec code is a spec question
export const S0403: React.FC = () => {
  const S = useS();
  const s = 24, Y = 240, Y2 = 640;
  const o: Record<number, LineOpt> = {};
  if (S.on('wire')) o[65] = {c: ST.unused, tag: 'unused (spec)', tagC: ST.unused};
  const o2: Record<number, LineOpt> = {};
  if (S.on('log')) { o2[94] = {dim: 0.6, tag: 'no_hypothesis_occurrence', tagC: ST.unused}; o2[93] = {tag: 'missing_ensures', tagC: C.amber}; }
  const w65 = lineY(Y, 59, 65, s), w63 = lineY(Y, 59, 63, s);
  return (
    <>
      <TutCard x={90} y={Y} w={900} a={59} b={66} s={s} opts={o} tagX={560} />
      <Svg>
        <Arrow x1={300} y1={w65} x2={480} y2={w63 + 4} at="wire" color={C.text} w={4} bend={-70} head={false} />
      </Svg>
      <In at="wire" d={10} x={490} y={w63 - 26} w={300} h={52} from="fade">
        <div style={{height: '100%', borderRadius: 10, border: `3px dashed ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={20} w={700} c={C.red}>what does next return?</T></div>
      </In>
      <TutCard x={90} y={Y2} w={900} a={93} b={95} s={s} opts={o2} tagX={480} o={S.lin('log', 12)} />
      <In at="proof" x={1100} y={300} w={720} h={170}>
        <div style={{height: '100%', borderRadius: 16, background: rgba(ST.redundant, 0.08), border: `2.5px solid ${ST.redundant}`, padding: '18px 24px', boxSizing: 'border-box'}}>
          <T s={22} w={800} c={ST.redundant} style={{letterSpacing: 2, textTransform: 'uppercase'}}>unused proof element</T>
          <T s={34} w={700} mono style={{marginTop: 14, textDecoration: `line-through ${ST.redundant} 4px`}}>assert(v &lt; 20);</T>
          <T s={22} w={600} c={C.dim} style={{marginTop: 8}}>usually: delete it</T>
        </div>
      </In>
      <In at="exec" x={1100} y={510} w={720} h={290}>
        <div style={{height: '100%', borderRadius: 16, background: rgba(C.red, 0.06), border: `2.5px solid ${C.red}`, padding: '18px 24px', boxSizing: 'border-box'}}>
          <T s={22} w={800} c={C.red} style={{letterSpacing: 2, textTransform: 'uppercase'}}>unused exec statement</T>
          <T s={30} w={600} style={{marginTop: 12}}>don't delete it: no spec checks it</T>
          <div style={{marginTop: 18, fontFamily: MONO, fontSize: 30, color: '#c9a7ff', display: 'flex', alignItems: 'center', gap: 14}}>
            ensures <div style={{width: 300, height: 46, borderRadius: 10, border: `3px dashed ${rgba(C.text, 0.6)}`}} />
          </div>
          <T s={20} w={600} c={C.dim} style={{marginTop: 10}}>a stronger spec goes here</T>
        </div>
      </In>
      <Illus x={1600} y={810} />
    </>
  );
};

// ---------------------------------------------------------------- S0404 Why every ensures looks unused
const NODES = [
  {n: 'lemma_square_bound', x: 120, y: 330, sock: 13},
  {n: 'square', x: 640, y: 330, sock: 21},
  {n: 'clamp', x: 1040, y: 330, sock: 34},
  {n: 'count_up', x: 1440, y: 330, sock: 45},
  {n: 'next', x: 640, y: 560, sock: 63},
  {n: 'impossible', x: 1040, y: 560, sock: 73},
  {n: 'increment_unchecked', x: 1440, y: 560, sock: 79},
  {n: 'read_sensor', x: 640, y: 790, sock: 88, trusted: true},
  {n: 'log_value', x: 1040, y: 790},
];
export const S0404: React.FC = () => {
  const S = useS();
  const W = 340, Hh = 90;
  return (
    <>
      <H color={C.green} sub="An ensures is used only when another proof relies on it">Why every ensures looks unused</H>
      {S.on('api') ? <div style={{position: 'absolute', left: 610, top: 280, width: 1200, height: 400, borderRadius: 26, border: `3px dashed ${rgba(C.slate, 0.7)}`, opacity: S.lin('api', 12)}}>
        <div style={{position: 'absolute', left: 24, top: -20, background: C.bg, padding: '0 12px', fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.slate}}>public API</div>
      </div> : null}
      {NODES.map((nd, i) => {
        const lemma = i === 0;
        const sc = nd.sock === undefined ? null : lemma ? (S.on('arrow', 20) ? ST.necessary : C.dim) : nd.trusted ? ST.trusted : S.on('slate') ? ST.unused : C.dim;
        return (
          <In key={i} at="graph" d={i * 3} x={nd.x} y={nd.y} w={W} h={Hh} from="pop">
            <div style={{height: '100%', borderRadius: 16, background: rgba(C.panel2, 0.95), border: `2.5px solid ${rgba(C.blue, 0.7)}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <T s={nd.n.length > 14 ? 25 : 30} w={700} mono>{nd.n}</T>
            </div>
            {sc ? <div style={{position: 'absolute', left: W / 2 - 46, top: -26, width: 92, height: 36, borderRadius: '18px 18px 0 0', background: rgba(sc, 0.25), border: `3px solid ${sc}`, borderBottom: 'none', boxSizing: 'border-box', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
              <T s={17} w={800} c={sc} mono>ens {nd.sock}</T>
            </div> : null}
          </In>
        );
      })}
      <Svg><Arrow x1={640} y1={375} x2={470} y2={375} at="arrow" color={ST.necessary} w={5} /></Svg>
      <In at="arrow" d={8} x={470} y={420} w={170}><T s={22} w={700} c={ST.necessary} center>calls</T></In>
      <In at="api" d={14} x={120} y={560} w={440}>
        <T s={26} w={700} c={C.dim}>No caller in this crate: their ensures are unused here.</T>
        <div style={{marginTop: 30, display: 'flex', alignItems: 'center', gap: 16, opacity: 0.6 - 0.35 * S.lin('api', 30, 20)}}>
          <svg width={70} height={70}><circle cx={35} cy={35} r={30} fill="none" stroke={C.dim} strokeWidth={5} /><circle cx={35} cy={35} r={14} fill="none" stroke={C.dim} strokeWidth={5} /></svg>
          <T s={44} w={800} c={C.dim}>100%</T>
        </div>
        <T s={22} w={600} c={C.dim} style={{marginTop: 8}}>not the target</T>
      </In>
    </>
  );
};
