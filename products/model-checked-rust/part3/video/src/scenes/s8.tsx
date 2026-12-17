// Scenes for section 8: Choosing the solver (S8-1).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, H, Chip} from '../kit';
import {CodeCard, CBMC, Stamp, Mark, TimeChip} from '../kani';
import {Illus} from '../fx';
import {Tx, Cap, lerp, ly, lx} from '../motifs';

// ---------------------------------------------------------------- S8-1 · Choosing the solver
/** One drill bit: a shank with a label. */
const Bit: React.FC<{x: number; y: number; t: string; lit?: number; blank?: boolean; w?: number}> = ({x, y, t, lit = 0, blank, w = 170}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 64, display: 'flex', alignItems: 'center'}}>
    <div style={{width: 26, height: 30, background: '#8a93a5', borderRadius: '4px 0 0 4px'}} />
    <div style={{flex: 1, height: 50, borderRadius: '0 25px 25px 0', background: blank ? 'transparent' : `linear-gradient(180deg, ${rgba(C.slate, 0.55 + 0.3 * lit)}, ${rgba(C.slate, 0.3)})`, border: `3px ${blank ? 'dashed' : 'solid'} ${lit > 0.5 ? C.text : C.slate}`,
      boxShadow: lit > 0 ? `0 0 ${16 * lit}px ${rgba('#ffffff', 0.35 * lit)}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.text}}>{t}</div>
  </div>
);

export const F22: React.FC = () => {
  const S = useS();
  const s = 24, HX = 100, HY = 240;
  const MX = 1380, MY = 230;
  const loosen = S.ease('4.4s', 14) * (1 - S.ease('9.2s', 10));
  const inChuck = S.on('31.7s', 24) ? 'kissat' : S.on('31.7s', 12) ? 'minisat' : S.on('9.2s') ? 'cadical' : 'SAT';
  const caseOut = 1 - S.lin('s3', 12);
  const row1 = [{t: 'minisat', k: '17.8s'}, {t: 'cadical', k: '18.8s'}, {t: 'kissat', k: '19.5s'}];
  const row2 = [{t: 'z3', k: '22.3s'}, {t: 'bitwuzla', k: '23.4s'}, {t: 'cvc5', k: '24.6s'}];
  return (
    <>
      <H color={C.teal} at={0}>Choosing the solver</H>
      {/* the machine, and the chuck at its base holding the SAT solver as a bit */}
      <CBMC x={MX} y={MY} s={1.05} at="0.6s" sat={<span style={{color: S.on('3.0s') ? C.gold : C.text}}>SAT</span>} />
      {S.on('3.0s') ? <div style={{position: 'absolute', left: MX + 273 * 0.22, top: MY + 14 + 210 * 0.36 + 2, width: 273 * 0.56, height: 210 * 0.34, borderRadius: 10, boxShadow: `0 0 28px ${rgba(C.gold, 0.7)}`, opacity: S.lin('3.0s', 10)}} /> : null}
      <In at="0.6s" d={10} x={MX + 76} y={MY + 300} w={130} h={250} from="fade">
        <div style={{position: 'absolute', left: 0, top: 0, width: 130, height: 70, borderRadius: 12, background: 'linear-gradient(180deg, #8a93a5, #5a6272)', border: `3px solid ${C.slate}`}}>
          {[0, 1, 2].map(i => <div key={i} style={{position: 'absolute', left: 18 + i * 34, top: 10, width: 22, height: 50, borderRadius: 4, background: '#353b47', transform: `rotate(${loosen * 90}deg)`}} />)}
        </div>
        <div style={{position: 'absolute', left: 50, top: 70 + loosen * 10, width: 30, height: 150, borderRadius: '0 0 15px 15px', background: `linear-gradient(90deg, #8a93a5, #c9ced8, #8a93a5)`, border: `2px solid ${C.slate}`}} />
      </In>
      <In at="0.6s" d={12} x={MX + 160} y={MY + 470} from="fade"><div style={{fontFamily: MONO, fontSize: 28, fontWeight: 800, color: C.gold, whiteSpace: 'nowrap'}}>bit: {inChuck}</div></In>
      <Illus at="0.6s" x={MX + 80} y={MY - 50} />
      <Tx at="10.5s" out="s3" x={MX + 160} y={MY + 515} s={24} c={C.dim} wt={700}>default in 0.68</Tx>
      {/* the harness */}
      <CodeCard x={HX} y={HY} w={640} s={s} gut at="s1" lines={[
        {t: '#[kani::proof]', m: 'h'}, {t: '#[kani::solver(cadical)]', m: 'h'}, {t: 'fn check() {', m: 'h'}, {t: '    let mut a = [2, 3, 1];', m: 'h'}, {t: '    a.sort();', m: 'h'},
        {t: '    assert_eq!(a[0], 1);', m: 'h'}, {t: '    assert_eq!(a[1], 2);', m: 'h'}, {t: '    assert_eq!(a[2], 3);', m: 'h'}, {t: '}', m: 'h'},
      ]} hl={[{at: '6.2s', a: 2, b: 2, c: C.teal, until: '13.8s'}, {at: '13.8s', a: 5, b: 5, c: C.teal, until: 's2'}]} />
      {S.on('47.0s') ? <div style={{position: 'absolute', left: lx(HX, s, 0), top: ly(HY, s, 1) + s * 1.3, width: 24 * s * 0.6 * S.ease('47.0s', 14), height: 5, borderRadius: 3, background: C.gold}} /> : null}
      <Tx at="47.0s" d={6} x={HX + 660} y={ly(HY, s, 1) - 2} s={28} c={C.gold} wt={800}>write it down</Tx>
      {/* the fitted case of bits */}
      {S.on('s2') && caseOut > 0 ? (
        <div style={{position: 'absolute', left: 100, top: 640, width: 1180, height: 340, opacity: Math.min(S.lin('s2', 12), caseOut), borderRadius: 18, background: '#262a33', border: `3px solid ${C.slate}`}}>
          <div style={{position: 'absolute', left: 24, top: 18, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.dim, letterSpacing: 2, textTransform: 'uppercase'}}>SAT solvers</div>
          {S.on('20.8s') ? <div style={{position: 'absolute', left: 24, top: 150, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.dim, letterSpacing: 2, textTransform: 'uppercase'}}>SMT solvers</div> : null}
        </div>
      ) : null}
      {caseOut > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: caseOut}}>
        {row1.map((b, i) => S.on(b.k) ? <div key={b.t} style={{opacity: S.lin(b.k, 8)}}><Bit x={130 + i * 230} y={700} t={b.t} lit={S.lin(b.k, 8) * (1 - S.lin(b.k, 10, 18))} w={210} /></div> : null)}
        {row2.map((b, i) => S.on(b.k) ? <div key={b.t} style={{opacity: S.lin(b.k, 8)}}><Bit x={130 + i * 230} y={830} t={b.t} lit={S.lin(b.k, 8) * (1 - S.lin(b.k, 10, 18))} w={210} /></div> : null)}
        <In at="26.5s" x={840} y={842}><Chip color={C.gold} size={24}>install separately</Chip></In>
        {S.on('29.1s') ? <div style={{opacity: S.lin('29.1s', 8)}}><Bit x={840} y={700} t={'bin="…"'} blank w={260} /></div> : null}
        <Tx at="29.1s" d={4} x={840} y={770} s={24} c={C.dim}>a custom SAT solver</Tx>
      </div> : null}
      {/* same question, three engines */}
      {[{t: 'cadical', d: 0, time: 'about a third of a second', tk: '37.2s'}, {t: 'minisat', d: 12, time: 'about a third of a second', tk: '37.2s'}, {t: 'kissat', d: 24, time: 'about half a second', tk: '39.7s'}].map((r, i) => (
        <React.Fragment key={r.t}>
          <In at="31.7s" d={r.d} x={100 + i * 400} y={650} w={370}>
            <div style={{borderRadius: 16, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.1), padding: '16px 20px', height: 150, boxSizing: 'border-box'}}>
              <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 800, color: C.text}}>{r.t}</div>
              <div style={{fontFamily: MONO, fontSize: 22, color: C.dim, marginTop: 6}}>#[kani::solver({r.t})]</div>
            </div>
          </In>
          <Mark x={100 + i * 400 + 290} y={660} s={54} kind="ok" at="32.8s" d={i * 3} />
          <Stamp x={100 + i * 400} y={815} ok at="32.8s" d={i * 3} s={22} rot={0} />
          <TimeChip x={100 + i * 400} y={890} t={r.time} at={r.tk} d={i === 1 ? 4 : 0} s={24} />
        </React.Fragment>
      ))}
      <Tx at="31.7s" x={100} y={590} s={30} c={C.text} wt={700}>same question, different engine: the answer doesn't change</Tx>
      <Cap at="41.44s" d={10} x={1260} y={940} w={600} c={C.gold} s={26}>the default can change between versions</Cap>
    </>
  );
};
void T; void lerp;
