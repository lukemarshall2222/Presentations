// Scenes for section 11: Outro
import React from 'react';
import {C, M, MONO, H, rgba, useS} from '../kit';
import {Bars, Machine, lerp, txt} from '../motifs';

const V = [3, 8, 12, 15, 21, 27, 30, 34];
const LINES = [
  {k: 's1', chip: 'is_even(s[?])', t: 'A forall is used only where a trigger matches: instances for terms in your proof with the trigger\'s shape, and no others.'},
  {k: 's2', chip: 's[i], s[j]', t: 'Choose triggers on purpose: every variable covered, no == or <. Several parts in one trigger: all must match. Several triggers: any may.'},
  {k: 's3', chip: 's[i + 1]', strike: true, t: 'Watch for matching loops: quantify over i and j, not i and i + 1.'},
  {k: 's4', chip: 'v[3]', t: 'An exists needs a witness: mention one to prove it, choose one to use it.'},
];

// ---------------------------------------------------------------- F32 What the solver sees
export const F32: React.FC = () => {
  const S = useS();
  const BX = 1100, BASE = 940, BW = 60, G = 22, KS = 8;
  const bx = (i: number) => BX + i * (BW + G);
  const only = S.on('45.7s') ? S.ease('45.7s', 24) : 0;
  const fadeNG = 1 - only; // everything that is not gold
  const gchip = (t: string, strike?: boolean) => (
    <span style={{position: 'relative', display: 'inline-block', padding: '4px 12px', borderRadius: 10, background: '#1a1408', border: `2.5px solid ${C.gold}`, whiteSpace: 'pre', ...txt(26, 700, C.gold, true)}}>
      {t}
      {strike ? <span style={{position: 'absolute', left: 6, right: 6, top: '50%', height: 3, background: M.bad, opacity: fadeNG}} /> : null}
    </span>
  );
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: fadeNG}}><H color={C.gold}>What the solver sees</H></div>
      {/* behind, dimmed: the sorted bars and the two gold terms */}
      <div style={{position: 'absolute', left: 0, top: 0, opacity: 0.22 * fadeNG}}>
        <Bars x={BX} y={BASE} vals={V} bw={BW} gap={G} k={KS} />
      </div>
      <div style={{position: 'absolute', left: bx(3) - 20, top: BASE - V[3] * KS - 86, opacity: 0.55 + 0.45 * only}}>{gchip('v[ix]')}</div>
      <div style={{position: 'absolute', left: bx(5) - 50, top: BASE - V[5] * KS - 86, opacity: 0.55 + 0.45 * only}}>{gchip('v[i_witness]')}</div>
      {/* four lines, each with its gold chip */}
      {LINES.map((l, i) => S.on(l.k) ? (
        <div key={l.k} style={{position: 'absolute', left: 100, top: 250 + i * 150, width: 1000, display: 'flex', gap: 24, alignItems: 'flex-start', opacity: S.lin(l.k, 12), transform: `translateY(${(1 - S.ease(l.k, 14)) * 20}px)`}}>
          <div style={{width: 240, flexShrink: 0, display: 'flex', justifyContent: 'flex-end'}}>{gchip(l.chip, l.strike)}</div>
          <div style={{...txt(30, 600, C.text), opacity: fadeNG}}>
            {l.t}
            {i === 3 && S.on('37.1s') ? <span style={{color: C.teal, opacity: S.lin('37.1s', 10)}}> To prove a forall with a lemma: <span style={{fontFamily: MONO, fontSize: 27}}>assert forall … by</span>.</span> : null}
          </div>
        </div>
      ) : null)}
      <div style={{position: 'absolute', inset: 0, opacity: fadeNG}}>
        <Machine x={1600} y={260} s={0.7} at="41.4s" q={C.amber} />
      </div>
      {S.on('46.8s') ? <div style={{position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', opacity: S.lin('46.8s', 16), transform: `translateY(${(1 - S.ease('46.8s', 20)) * 30}px)`, ...txt(84, 800, C.text)}}>What the Solver Sees</div> : null}
    </>
  );
};
