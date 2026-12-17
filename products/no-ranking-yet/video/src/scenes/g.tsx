// Chapters 9 and 10: where proof stops; the gaps; no ranking yet (S0901, S1001, S1002).
import React from 'react';
import {evolve} from '@remotion/effects/evolve';
import {C, FONT, MONO, H, rgba, useS, Svg} from '../kit';
import {Fx, Lab, Src, Leaderboard, Mark, Hallmarks, lerp} from '../motifs';
import {P, monoStack} from '../palette';
import {VERICODING} from '../values';

// ================================================================ S0901 Three borders
export const S0901: React.FC = () => {
  const S = useS();
  const L = 680, R = 1340, T = 270, B = 800;
  const bow = S.ease('propa', 26);
  const BX = L - 330 * bow; // the float border bows out to here
  const mid = (T + B) / 2;
  const region = `M${L},${T} L${R},${T} L${R},${B} L${L},${B} L${L},${B - 90} Q${BX},${mid} ${L},${T + 90} Z`;
  const bd = (k: string) => S.ease(k, 18);
  return (
    <>
      <H at={0} sub="every verifier has borders">Where proof stops</H>
      <Svg>
        <path d={region} fill={rgba(C.teal, 0.08)} stroke="none" opacity={S.lin('borders', 12)} />
        {/* the open side (top) stays faint */}
        <line x1={L} y1={T} x2={R} y2={T} stroke={rgba(C.dim, 0.3)} strokeWidth={2} strokeDasharray="6 10" opacity={S.lin('borders', 12)} />
        {/* float border (left), concurrency (right), heap (bottom) */}
        <path d={`M${L},${T} L${L},${T + 90} Q${BX},${mid} ${L},${B - 90} L${L},${B}`} pathLength={1} stroke={C.amber} strokeWidth={7} fill="none" strokeDasharray="1 1" strokeDashoffset={1 - bd('float')} />
        <line x1={R} y1={T} x2={R} y2={T + (B - T) * bd('conc')} stroke={C.violet} strokeWidth={7} />
        <line x1={L} y1={B} x2={L + (R - L) * bd('heap')} y2={B} stroke={C.red} strokeWidth={7} />
        {/* the TLA+ outpost beyond the concurrency border */}
        {S.on('tla') ? (
          <g opacity={S.lin('tla', 10)} transform={`translate(1560, ${470 - 30 * (1 - S.ease('tla', 16))})`}>
            <rect x={-50} y={-20} width={100} height={90} rx={6} fill={C.panel2} stroke={C.violet} strokeWidth={3} />
            <polygon points="-62,-20 0,-70 62,-20" fill={rgba(C.violet, 0.35)} stroke={C.violet} strokeWidth={3} />
            <line x1={0} y1={-70} x2={0} y2={-120} stroke={C.violet} strokeWidth={3} />
            <polygon points="0,-120 40,-108 0,-96" fill={C.violet} />
            <line x1={-100 - 60} y1={25} x2={-56} y2={25} stroke={rgba(C.violet, 0.6)} strokeWidth={3} strokeDasharray="6 6" />
          </g>
        ) : null}
      </Svg>
      <Lab x={L} y={mid - 40} w={R - L} center s={56} c={rgba(C.teal, 0.85)} wt={800} o={S.lin('borders', 12, 6)}>provable</Lab>
      <Lab x={R - 330} y={T + 40} w={300} right s={22} c={C.text} wt={600} o={S.lin('conc', 10, 16)}>freedom from data races ✓</Lab>
      <Lab x={L} y={B - 60} w={R - L} center s={22} c={C.text} wt={600} o={S.lin('heap', 10, 16)}>non-trivial sequential algorithms ✓</Lab>
      {/* border names */}
      <Lab x={80} y={T - 10} w={560} s={26} c={C.amber} o={S.lin('float', 10)}>floating point: ranges, no special values</Lab>
      <Lab x={80} y={T + 26} w={560} s={19} c={C.dim} wt={600} o={S.lin('float', 10, 10)}>Frama-C, SPARK and KeY alike</Lab>
      <Lab x={R + 30} y={T - 10} s={26} c={C.violet} o={S.lin('conc', 10)}>concurrency: no liveness</Lab>
      <Lab x={L} y={B + 18} w={R - L} center s={26} c={C.red} o={S.lin('heap', 10)}>the heap</Lab>
      <Lab x={L} y={B + 54} w={R - L} center s={19} c={C.dim} wt={600} o={S.lin('heap', 10, 10)}>practical, unless the algorithm uses it</Lab>
      {S.on('tla') ? <Lab x={1500} y={555} w={120} center s={26} c={C.violet} o={S.lin('tla', 10, 6)}>TLA+</Lab> : null}
      {S.on('tla') ? <Lab x={1470} y={592} w={180} center s={20} c={C.text} wt={600} o={S.lin('tla', 10, 12)}>liveness</Lab> : null}
      <Lab x={1380} y={660} w={420} s={19} c={C.dim} wt={600} o={S.lin('tla', 10, 24)}>a 2025 study: SPARK paired with TLA+</Lab>
      {/* PropaFP's new ground: three provers and two flags */}
      {['dReal', 'MetiTarski', 'LPPaver'].map((t, i) => S.on('propa', 14 + i * 8) ? (
        <div key={t} style={{position: 'absolute', left: 370 + (i === 1 ? -10 : 30), top: 420 + i * 70, display: 'flex', alignItems: 'center', gap: 10, opacity: S.lin('propa', 8, 14 + i * 8), transform: `translateY(${(1 - S.ease('propa', 12, 14 + i * 8)) * -24}px)`}}>
          <div style={{width: 16, height: 16, borderRadius: 8, background: C.amber, boxShadow: `0 0 10px ${rgba(C.amber, 0.7)}`}} />
          <span style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.text}}>{t}</span>
        </div>
      ) : null)}
      {['sin', 'sqrt'].map((t, i) => S.on('propa', 40 + i * 8) ? (
        <div key={t} style={{position: 'absolute', left: 580 + i * 0, top: 440 + i * 140, opacity: S.lin('propa', 8, 40 + i * 8)}}>
          <svg width={70} height={60} style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={4} y1={4} x2={4} y2={56} stroke={C.green} strokeWidth={3} />
            <polygon points="4,4 44,14 4,26" fill={C.green} />
          </svg>
          <span style={{position: 'absolute', left: 14, top: 26, fontFamily: monoStack(MONO), fontSize: 22, fontWeight: 700, color: C.green}}>{t}</span>
        </div>
      ) : null)}
      <Lab x={300} y={B - 70} w={360} s={20} c={C.amber} o={S.lin('propa', 10, 30)}>PropaFP: nonlinear real provers · sine and square-root code verified</Lab>
      <Src at="float">PropaFP (Konečný et al.) · a 2025 SPARK concurrency study</Src>
    </>
  );
};

// ================================================================ S1001 What's missing
type Card = {t: string; s: string; st: [boolean, boolean, boolean]};
const CARDS: Card[] = [
  {t: 'The 2010 head-to-head', s: 'SPARK vs ACSL', st: [true, true, false]},
  {t: 'SPARK by Example', s: '2018 port', st: [true, true, true]},
  {t: 'EMBENCH port', s: 'AdaCore, 2021', st: [true, false, true]},
  {t: 'SPARKNaCl', s: 'vs TweetNaCl', st: [true, false, true]},
  {t: 'NVIDIA report', s: 'case study', st: [false, false, true]},
];
const GAPS = [
  {k: 'vendor', t: 'vendor authorship', n: 'EMBENCH, SPARKNaCl, NVIDIA, the Frama-C comparison'},
  {k: 'dated', t: 'a dated head-to-head', n: '2010, before SPARK 2014'},
  {k: 'rivals', t: 'no same-program comparison', n: 'with Rust verifiers or Dafny'},
  {k: 'ai', t: 'absent from the AI benchmarks', n: ''},
  {k: 'metrics', t: 'effort metrics that can’t be compared', n: ''},
];
export const S1001: React.FC = () => {
  const S = useS();
  const CW = 320, CH = 190, CY0 = 270, MS = 40;
  const cx = (i: number) => 90 + i * 356;
  const markPos = (c: number, m: number) => ({x: cx(c) + 26 + m * 60, y: CY0 + CH - 62});
  const GY = (g: number) => 540 + g * 84;
  // which blank mark flies to which gap: [card, mark, gap, slot]
  const FLY: [number, number, number, number][] = [[2, 1, 0, 0], [3, 1, 0, 1], [4, 1, 0, 2], [0, 2, 1, 0], [4, 0, 2, 0]];
  return (
    <>
      <H at={0} sub="five things">What’s missing</H>
      {CARDS.map((c, i) => {
        const at = S.ease('cards', 18, i * 5);
        if (at <= 0) return null;
        const rot = (i - 2) * 3 * (1 - at) * 3;
        return (
          <div key={i} style={{position: 'absolute', left: lerp(960 - CW / 2, cx(i), at), top: CY0, width: CW, height: CH, transform: `rotate(${rot}deg)`, opacity: Math.min(1, at * 2)}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.brass, 0.55)}`, borderTop: `5px solid ${C.brass}`}} />
            <div style={{position: 'absolute', left: 20, top: 14, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.text}}>{c.t}</div>
            <div style={{position: 'absolute', left: 20, top: 48, fontFamily: FONT, fontSize: 18, fontWeight: 600, fontStyle: 'italic', color: C.dim}}>{c.s}</div>
          </div>
        );
      })}
      {/* marks on the cards; blank ones lift off on their gap's cue */}
      {CARDS.map((c, i) => c.st.map((b, m) => {
        const fly = FLY.find(f => f[0] === i && f[1] === m);
        const p = fly ? S.ease(GAPS[fly[2]].k, 24, 8 + fly[3] * 6) : 0;
        const from = markPos(i, m);
        const to = fly ? {x: 110 + fly[3] * 30, y: GY(fly[2]) - 4} : from;
        const arc = Math.sin(Math.PI * p) * -60;
        return (
          <div key={`${i}${m}`} style={{position: 'absolute', left: lerp(from.x, to.x, p), top: lerp(from.y, to.y, p) + arc, opacity: S.lin('cards', 10, 16 + i * 5), zIndex: fly ? 2 : 1}}>
            <Mark i={m} struck={b} size={MS} label={false} />
          </div>
        );
      }))}
      {/* the five gaps */}
      {GAPS.map((g, i) => (
        <div key={g.k} style={{position: 'absolute', left: 290, top: GY(i), opacity: S.lin(g.k, 12, 20), transform: `translateX(${(1 - S.ease(g.k, 16, 20)) * 30}px)`, display: 'flex', alignItems: 'baseline', gap: 18, whiteSpace: 'nowrap'}}>
          <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.text}}>{i + 1}. {g.t}</span>
          {g.n ? <span style={{fontFamily: FONT, fontSize: 21, fontWeight: 600, color: C.dim}}>{g.n}</span> : null}
        </div>
      ))}
      {/* a card that was never made, beside the rivals gap */}
      {S.on('rivals') ? <div style={{position: 'absolute', left: 1360, top: GY(2) - 50, width: 420, height: 120, borderRadius: 14, border: `3px dashed ${rgba(C.brass, 0.8)}`, opacity: S.lin('rivals', 12, 20), fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.brass, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 14, boxSizing: 'border-box'}}>SPARK vs Rust verifiers, Dafny<br />(never made)</div> : null}
      {/* emblems for the two card-less gaps: the empty row and a still lens */}
      {S.on('ai') ? <div style={{position: 'absolute', left: 100, top: GY(3) - 2, width: 150, height: 44, borderRadius: 8, border: `3px dashed ${C.brass}`, opacity: S.lin('ai', 10), fontFamily: FONT, fontSize: 18, fontWeight: 800, color: C.brass, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 12px', boxSizing: 'border-box'}}><span>SPARK</span><span>—</span></div> : null}
      {S.on('metrics') ? (
        <svg width={70} height={70} style={{position: 'absolute', left: 140, top: GY(4) - 14, opacity: S.lin('metrics', 10)}}>
          <circle cx={30} cy={30} r={24} fill={rgba(C.silver, 0.08)} stroke={C.silver} strokeWidth={3} />
          <path d="M14,22 Q30,14 46,22 M12,32 Q30,26 48,32 M14,42 Q30,38 46,42 M22,10 Q18,30 22,50 M38,10 Q42,30 38,50" stroke={rgba(C.silver, 0.6)} strokeWidth={1.5} fill="none" />
          <line x1={48} y1={48} x2={64} y2={64} stroke={C.silver} strokeWidth={5} strokeLinecap="round" />
        </svg>
      ) : null}
    </>
  );
};

// ================================================================ S1002 No ranking yet
export const S1002: React.FC = () => {
  const S = useS();
  const LX = 310, LY = 250, LW = 1300, RH = 92;
  const rowY = LY + 104 + 3 * RH; // SPARK's row
  const grow = S.ease('port', 40, 6);
  const titleP = S.ease('end', 24);
  const COLS = 8;
  return (
    <>
      <H at={0} sub="what has been measured, and what hasn't">No ranking yet</H>
      {/* what has been measured */}
      {!S.on('board', 12) ? ['less effort than Frama-C, for runtime safety', 'close to C on speed', 'converging with the best Rust verifiers'].map((t, i) => (
        <div key={i} style={{position: 'absolute', left: 360, top: 360 + i * 110, opacity: S.lin('measured', 10, i * 18) * (1 - S.lin('board', 10)), display: 'flex', alignItems: 'center', gap: 22}}>
          <span style={{fontFamily: FONT, fontSize: 44, fontWeight: 800, color: C.green}}>✓</span>
          <span style={{fontFamily: FONT, fontSize: 44, fontWeight: 800, color: C.text}}>{t}</span>
        </div>
      )) : null}
      <Leaderboard x={LX} y={LY} w={LW} s={1} rowH={RH} at="board" title="vericoding: solved by any of 9 models" sub="AI models write code to meet given specifications" rows={VERICODING.map(r => ({t: r.t, v: r.v}))} spark={{at: 'board'}} />
      {/* evolve grows SPARK's empty row into a waiting grid */}
      {S.on('port') ? (
        <Fx x={LX + 22} y={rowY} w={LW - 44} h={320} effects={[evolve({progress: grow, direction: 'left', feather: 0.08})]}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: '#14171c', border: `3px solid ${C.brass}`}} />
          <div style={{position: 'absolute', left: 200, top: 14, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.dim, letterSpacing: 1}}>VerifyThis / AlgoVeri problems</div>
          {['SPARK', 'Dafny', 'Verus'].map((r, j) => (
            <React.Fragment key={r}>
              <div style={{position: 'absolute', left: 24, top: 70 + j * 80, height: 64, display: 'flex', alignItems: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 800, color: j === 0 ? C.brass : C.text}}>{r}</div>
              {Array.from({length: COLS}, (_, k) => (
                <div key={k} style={{position: 'absolute', left: 200 + k * 124, top: 74 + j * 80, width: 108, height: 56, borderRadius: 10, boxSizing: 'border-box',
                  border: j === 0 ? `3px dashed ${C.brass}` : `2px solid ${C.line}`, background: j === 0 ? 'transparent' : rgba(C.slate, 0.35)}} />
              ))}
            </React.Fragment>
          ))}
        </Fx>
      ) : null}
      {/* two gaps this would close */}
      {[{t: 'same programs', g: 3}, {t: 'a place on the board', g: 4}].map((x, i) => (
        <div key={i} style={{position: 'absolute', left: 900 + i * 330, top: 168, opacity: S.lin('two', 10, i * 10), display: 'flex', alignItems: 'center', gap: 10, whiteSpace: 'nowrap'}}>
          <span style={{width: 30, height: 30, borderRadius: 8, border: `3px solid ${C.green}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 900, color: C.green}}>{S.on('two', 10 + i * 10) ? '✓' : ''}</span>
          <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.text}}>gap {x.g === 3 ? 3 : 4}: {x.t}</span>
        </div>
      ))}
      {/* the title card returns */}
      {S.on('end') ? (
        <div style={{position: 'absolute', inset: 0, background: rgba(C.bg, 0.94 * titleP), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 50}}>
          <div style={{fontFamily: FONT, fontSize: 130, fontWeight: 900, color: C.brass, opacity: titleP, transform: `scale(${0.94 + 0.06 * titleP})`, letterSpacing: -1}}>No Ranking Yet</div>
          <div style={{opacity: S.lin('end', 14, 14)}}><Hallmarks st={[true, true, true]} size={84} gap={40} ls={20} /></div>
        </div>
      ) : null}
    </>
  );
};
