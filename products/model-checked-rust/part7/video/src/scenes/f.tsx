// Part 5, close: slides 7-20-1 and 7-21-1 (callback: the back of the stamp).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T} from '../kit';
import {Legend, Lk, LockKind, ReportCard, mix, clamp01} from '../motifs';

// ---------------------------------------------------------------- 7-20-1 · The workbench in one page
type CL = [LockKind | null, string];
const GROUPS: {k: string; t: string; from: string; lines: CL[]}[] = [
  {k: 'g1', t: 'Build and test', from: 'One script before every merge', lines: [['s', 'cargo build-dev'], ['s', './scripts/kani-regression.sh'], ['s', 'cargo run -p compiletest -- --suite kani --mode kani']]},
  {k: 'g2', t: 'See what Kani sees', from: 'What Kani keeps · MIR · C · layouts · logs', lines: [['g', 'kani t.rs --keep-temps'], ['g', 'RUSTFLAGS=--emit=mir kani t.rs'], ['o', 'kani t.rs -Z unstable-options --gen-c'], ['g', 'RUSTFLAGS=-Zprint-type-sizes kani t.rs'], ['g', 'kani t.rs --debug · KANI_LOG=<module>=debug']]},
  {k: 'g3', t: 'Talk to CBMC', from: 'Talking to CBMC · one bound per loop', lines: [['o', '-Z unstable-options --output-format old --cbmc-args --show-loops'], ['o', '-Z unstable-options --cbmc-args --unwindset <label>:N']]},
  {k: 'g4', t: 'Contribute', from: 'House rules', lines: [[null, 'squash and merge: the PR title is the commit message']]},
];
export const S0501: React.FC = () => {
  const S = useS();
  const PX = 260, PY = 160, PW = 1400;
  let y = PY + 40;
  const pos = GROUPS.map(g => { const top = y; y += 56 + g.lines.length * 44 + 18; return top; });
  return (
    <>
      <In at="page" x={PX} y={PY} w={PW} h={y - PY + 10} from="up">
        <div style={{width: '100%', height: '100%', borderRadius: 22, background: C.panel, border: `2px solid ${C.line}`, boxShadow: '0 24px 60px rgba(0,0,0,0.5)'}} />
      </In>
      {GROUPS.map((g, gi) => {
        if (!S.on(g.k)) return null;
        // a thumbnail of the slide it came from flashes at the page edge
        const th = S.lin(g.k, 8) * (1 - S.lin(g.k, 14, 22));
        const tx = gi % 2 ? PX + PW + 20 : PX - 250, ty = pos[gi];
        return (
          <React.Fragment key={g.k}>
            <div style={{position: 'absolute', left: tx, top: ty, width: 230, height: 130, opacity: th, borderRadius: 10, background: C.panel2, border: `2px solid ${C.slate}`, padding: 10, boxSizing: 'border-box', fontFamily: FONT, fontSize: 18, fontWeight: 700, color: C.dim}}>{g.from}</div>
            <div style={{position: 'absolute', left: PX + 40, top: pos[gi], opacity: S.lin(g.k, 10), fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text}}>{g.t}</div>
            {g.lines.map(([k, t], li) => {
              const p = S.ease(g.k, 20, 6 + li * 5);
              const x1 = PX + 60, y1 = pos[gi] + 52 + li * 44;
              return (
                <div key={li} style={{position: 'absolute', left: mix(tx, x1, p), top: mix(ty + 40, y1, p), opacity: Math.min(1, p * 1.5), display: 'flex', alignItems: 'center', gap: 12, whiteSpace: 'nowrap'}}>
                  {k ? <Lk k={k} s={22} /> : <span style={{width: 22}} />}
                  <span style={{fontFamily: k ? MONO : FONT, fontSize: k ? 23 : 26, fontWeight: k ? 400 : 700, color: C.text}}>{t}</span>
                </div>
              );
            })}
          </React.Fragment>
        );
      })}
      <Legend at={0} />
    </>
  );
};

// ---------------------------------------------------------------- 7-21-1 · Outro
export const S0502: React.FC = () => {
  const S = useS();
  const tk = (k: string) => S.ease(k, 16, 16);
  const ans = S.sp('answer');
  const lines: [string, string, string][] = [
    ['r1', 'the rule: no false negatives. Refuse, crash with a message, or fail the check, but never SUCCESSFUL on a guess', C.red],
    ['r2', 'seeing what Kani sees: kept files, MIR, C, layouts, logs, down to one loop’s bound', C.blue],
    ['r3', 'keeping it honest: one script before every merge; fixme tests as bug reports you can run', C.green],
    ['r4', 'fast and current: benchmarks tuned to solver noise, flamegraphs, a stable door into the compiler', C.gold],
  ];
  const up = S.ease('answer', 20);
  return (
    <>
      <In at="card" x={140} y={mix(250, 180, up)} from="pop">
        <div style={{transform: `rotate(-3deg) scale(${mix(1, 0.8, up)})`, transformOrigin: '0 0'}}>
          <ReportCard w={560} ticks={[tk('r3'), tk('r4'), tk('r1')]} seen={S.on('r2') ? S.lin('r2', 24, 6) : 0} />
        </div>
      </In>
      <In at="card" d={6} x={140} y={130} from="fade" out="r1"><T s={40} w={800}>So who checks the checker?</T></In>
      {lines.map(([k, t, c], i) => (
        <In key={k} at={k} x={820} y={mix(220, 170, up) + i * mix(130, 110, up)} w={1000} from="left">
          <div style={{borderLeft: `6px solid ${c}`, paddingLeft: 20}}><T s={30} w={600} lh={1.3}>{t}</T></div>
        </In>
      ))}
      {S.on('answer') ? (
        <div style={{position: 'absolute', left: 180, top: 690, width: 1560, padding: '30px 50px', boxSizing: 'border-box', borderRadius: 30, background: rgba(C.bg, 0.95), border: `4px solid ${C.teal}`, textAlign: 'center', opacity: Math.min(1, ans * 1.6), transform: `scale(${0.92 + 0.08 * ans})`}}>
          <T s={40} w={800} center lh={1.25}>A verifier earns your trust the same way your code does: it's tested, it's measured, and when it can't be sure, it says so.</T>
          <T s={28} w={600} c={C.dim} center style={{marginTop: 16}}>Model-Checked Rust · video 7</T>
        </div>
      ) : null}
    </>
  );
};
