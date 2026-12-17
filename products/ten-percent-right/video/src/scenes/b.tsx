// Chapter 2: writing the program. The corral (L and U fence posts) is introduced here.
import React from 'react';
import {grayscale} from '@remotion/effects/grayscale';
import {C, FONT, MONO, In, H, rgba, useS, interpolate, CL, Ring} from '../kit';
import {ArrayRow, ArrGeo, cellL, cellC, Corral, hop, Pseudo, psLineY, SKETCH, PROGRAM, Fx, Illus, Lab, Question, TraceTable, lerp, clamp01, bsearch, PRIMES, ASSERT, paintPs} from '../motifs';
import {wordF, ez, li, gapEnd} from './util';

type SS = ReturnType<typeof useS>;
/** Post positions over time. Each move replants one post: lifted, carried and set down over `dur` frames. */
type Move = {f: number; L?: number; U?: number};
const posts = (S: SS, L0: number, U0: number, moves: Move[], dur = 18) => {
  let L = L0, U = U0, liftL = 0, liftU = 0;
  for (const m of moves) {
    const p = clamp01((S.f - m.f) / dur);
    if (p <= 0) break;
    const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    if (m.L !== undefined) { liftL = hop(p, 60); L = lerp(L, m.L, e); }
    if (m.U !== undefined) { liftU = hop(p, 60); U = lerp(U, m.U, e); }
  }
  return {L, U, liftL, liftU};
};
const VALS = PRIMES.slice(1);
const Tchip: React.FC<{x: number; y: number; t: string; o?: number}> = ({x, y, t, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: MONO, fontWeight: 800, fontSize: 36, color: C.bg, background: C.gold, borderRadius: 12, padding: '6px 18px'}}>{t}</div>
);

// ================================================================ S0201 An invariant first
const GA: ArrGeo = {x: 400, y: 800, cw: 92, ch: 72, gap: 22};
export const S0201: React.FC = () => {
  const S = useS();
  const per = 5;
  const show = (i: number) => clamp01((S.f - S.at('sketch') - i * per) / 6);
  const cor = S.ease('corral', 20);
  const pulse = (() => { const t = S.f - S.at('keep'); return t < 0 || t > 30 ? 0 : Math.sin((t / 30) * Math.PI); })();
  return (
    <>
      <H color={ASSERT}>An invariant first</H>
      <Pseudo x={360} y={228} w={1200} s={28} lines={SKETCH} show={show} hl={i => (i === 2 ? Math.max(S.ease('inv', 12), pulse) : 0)} hc={ASSERT} />
      <div style={{opacity: cor}}>
        <ArrayRow g={GA} n={10} />
        <Corral g={GA} L={1} U={10} tag="T, if anywhere, is inside" tagO={cor} pulse={pulse} />
      </div>
    </>
  );
};

// ================================================================ S0202 Two numbers for a range
const G: ArrGeo = {x: 150, y: 600, cw: 78, ch: 78, gap: 20};
const CODE_X = 1180, CODE_W = 640;
export const S0202: React.FC = () => {
  const S = useS();
  const lines = ['L:=1; U:=N', 'if L>U then P:=0; break', 'M := (L+U) div 2'];
  const cueOf = ['init', 'empty', 'div'];
  const show = (i: number) => S.ease(cueOf[i], 10);
  const lu = S.ease('lu', 16);
  // the posts settle at 1 and 10 on "init": they arrive from the middle
  const settle = S.ease('init', 22);
  const L = lerp(4, 1, settle), U = lerp(7, 10, settle);
  // ghost demo on "empty": ghost posts slide together, pass, rope drops, fade
  const g0 = S.at('empty') + 6;
  const gp = clamp01((S.f - g0) / 34);
  const gL = lerp(1, 7, gp), gU = lerp(10, 4, gp);
  const gSlack = clamp01((S.f - g0 - 26) / 14);
  const gO = S.on('empty', 6) ? clamp01(0.55 - clamp01((S.f - g0 - 54) / 12) * 0.55) : 0;
  // div: 3.5 loses its .5
  const dv = S.ease('div', 12, 10);
  const drop = clamp01((S.f - S.at('div') - 40) / 20);
  return (
    <>
      <H color={C.gold}>Two numbers for a range</H>
      <Pseudo x={CODE_X} y={230} w={CODE_W} s={30} lines={lines} show={show} title="the program so far" />
      <div style={{opacity: lu}}>
        <ArrayRow g={G} n={10} />
        <Corral g={G} L={L} U={U} />
      </div>
      {gO > 0 ? <div style={{opacity: gO, filter: 'saturate(0.3)'}}><Corral g={{...G, y: G.y - 230}} L={gL} U={gU} slack={gSlack} labels={false} /></div> : null}
      {gO > 0 ? <Lab x={G.x} y={G.y - 360} s={26} c={C.dim} o={gO / 0.55}>if L &gt; U, the range is empty</Lab> : null}
      {/* integer division */}
      <div style={{position: 'absolute', left: CODE_X, top: 470, opacity: dv}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 40, color: C.text, position: 'relative'}}>
          7 / 2 = 3<span style={{display: 'inline-block', color: C.red, transform: `translate(${drop * 30}px, ${drop * drop * 520}px) rotate(${drop * 40}deg)`, opacity: 1 - drop}}>.5</span>
        </div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 40, color: C.gold, marginTop: 18, opacity: clamp01(drop * 2)}}>7 div 2 = 3</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 40, color: C.gold, marginTop: 10, opacity: clamp01(drop * 2)}}>6 div 2 = 3</div>
      </div>
    </>
  );
};

// ================================================================ S0203 Three cases
const CASE = ['case', '    X[M] < T:  L:=M+1', '    X[M] = T:  P:=M; break', '    X[M] > T:  U:=M-1'];
const HUE = ['#5b9dff', '#6aa7ff', '#7c8cff', '#8f7bff', '#a46dff', '#b267f5', '#c262e0', '#cf5fca', '#d95db1', '#e05d98'];
export const S0203: React.FC = () => {
  const S = useS();
  const M = 5;
  const show = (i: number) => clamp01((S.f - S.at('case') - i * 5) / 6);
  const hl = (i: number) => (i === 2 && S.on('b') && !S.on('less') ? 1 : i === 1 && S.on('less') && !S.on('mirror') ? 1 : i === 3 && S.on('mirror') ? 1 : 0);
  // cells 1..M drain to grey one after another
  const g0 = S.at('less') + 30;
  const grey = (i: number) => i <= M ? clamp01((S.f - g0 - (i - 1) * 7) / 12) : 0;
  const mv = posts(S, 1, 10, [{f: S.at('lm') + 4, L: M + 1}], 24);
  return (
    <>
      <H color={C.violet}>Three cases</H>
      <Pseudo x={CODE_X - 40} y={230} w={CODE_W + 40} s={30} lines={CASE} show={show} hl={hl} />
      {/* coloured cells; 1..M under grayscale, each cell its own canvas so they drain in turn */}
      {Array.from({length: 10}, (_, k) => {
        const i = k + 1;
        const cell = <div style={{position: 'absolute', left: 4, top: 4, width: G.cw, height: G.ch, borderRadius: 12, background: `linear-gradient(180deg, ${HUE[k]}, ${rgba(C.bg, 0.2)})`, border: `2.5px solid ${i === M ? C.gold : HUE[k]}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 28, color: C.bg}}>{i === M ? 'X[M]' : ''}</div>;
        if (i <= M && S.on('less')) {
          return <Fx key={i} x={cellL(G, i) - 4} y={G.y - 4} w={G.cw + 8} h={G.ch + 8} effects={[grayscale({amount: grey(i)})]}>{cell}</Fx>;
        }
        return <div key={i} style={{position: 'absolute', left: cellL(G, i) - 4, top: G.y - 4, width: G.cw + 8, height: G.ch + 8}}>{cell}</div>;
      })}
      {Array.from({length: 10}, (_, k) => <div key={'i' + k} style={{position: 'absolute', left: cellL(G, k + 1), width: G.cw, top: G.y + G.ch + 8, textAlign: 'center', fontFamily: MONO, fontSize: 22, color: C.dim}}>{k + 1 === M ? 'M' : k + 1}</div>)}
      {Array.from({length: M}, (_, k) => grey(k + 1) > 0.5 ? <div key={'x' + k} style={{position: 'absolute', left: cellL(G, k + 1) + G.cw - 26, top: G.y - 30, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.dim, opacity: grey(k + 1)}}>✕</div> : null)}
      <Lab x={cellL(G, 1)} y={G.y + G.ch + 44} s={26} c={C.dim} o={grey(M)}>can't be here: X[1] ≤ … ≤ X[M] &lt; T</Lab>
      <Corral g={G} L={mv.L} U={mv.U} liftL={mv.liftL} />
      {/* T on its tag above X[M] */}
      <In at="case" x={cellC(G, M) - 50} y={G.y - 190} from="down"><Tchip x={0} y={0} t="T" /></In>
      {S.on('case') ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><line x1={cellC(G, M)} y1={G.y - 128} x2={cellC(G, M)} y2={G.y - 72} stroke={C.gold} strokeWidth={3} strokeDasharray="6 6" opacity={S.ease('case', 12)} /></svg> : null}
      <In at="lm" d={20} x={cellL(G, M + 2)} y={G.y - 150} from="fade"><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.teal}}>MustBe(M+1, U)</div></In>
    </>
  );
};

// ================================================================ S0204 Ten lines and one invariant
const PX = 520, PY = 230, PW = 880, PS = 30;
// where each sketch line sits: line k of the sketch over program line MAP[k]
const MAP = [0, 1, 2, 3, 4, 5, 6, 8, 9, 10];
export const S0204: React.FC = () => {
  const S = useS();
  const peel = S.ease('peel', 34);
  const cnt = S.ease('peel', 14, 26);
  const pg = (
    <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: 11 * PS * 1.42 + PS * 0.9 + 4}}>
      {PROGRAM.map((ln, i) => <div key={i} style={{position: 'absolute', left: PS * 0.8, top: PS * 0.45 + i * PS * 1.42, fontFamily: MONO, fontSize: PS, whiteSpace: 'pre', color: C.text}}>{paintPs(ln)}</div>)}
    </div>
  );
  return (
    <>
      <H color={C.green}>Ten lines and one invariant</H>
      {/* the code, beneath */}
      <div style={{position: 'absolute', left: PX - 4, top: PY - 4, width: PW + 8, height: 11 * PS * 1.42 + PS * 0.9 + 12, borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.4)}`}} />
      {pg}
      {/* the top sheet, carrying the English sketch, peels off from its top-right corner */}
      {peel < 1 ? (
        <div style={{position: 'absolute', left: PX - 4, top: PY - 4, width: PW + 8, height: 11 * PS * 1.42 + PS * 0.9 + 12, transformOrigin: '0% 100%', transform: `rotate(${-peel * 28}deg) translate(${peel * -60}px, ${peel * -420}px)`, opacity: 1 - peel * peel, boxShadow: `${8 + peel * 30}px ${8 + peel * 30}px 40px rgba(0,0,0,${0.4 + 0.3 * peel})`, borderRadius: 18, background: '#e9e4d2', overflow: 'hidden'}}>
          {SKETCH.map((ln, k) => <div key={k} style={{position: 'absolute', left: PS * 0.8, top: PS * 0.45 + MAP[k] * PS * 1.42, fontFamily: MONO, fontSize: PS * 0.86, whiteSpace: 'pre', color: k === 2 ? '#0b7d72' : '#26304a', fontWeight: k === 2 ? 700 : 500}}>{ln}</div>)}
          {/* folded corner */}
          <div style={{position: 'absolute', right: 0, top: 0, width: 60 + peel * 120, height: 60 + peel * 120, background: 'linear-gradient(225deg, #0a0f1f 50%, #c9c2aa 50%)'}} />
        </div>
      ) : null}
      <In at="peel" d={26} x={PX + PW + 40} y={PY + 20} from="fade">
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 40, color: C.gold, lineHeight: 1.3, opacity: cnt}}>10 lines<br /><span style={{color: ASSERT}}>1 invariant</span></div>
      </In>
    </>
  );
};

// ================================================================ S0205 Run it once
const TB = {x: 1250, y: 560};
export const S0205: React.FC = () => {
  const S = useS();
  const run = bsearch(PRIMES, 10, 17).rows; // (1,10,5) (6,10,8) (6,7,6) (7,7,7)
  const cues = ['m5', 'm8', 'm6', 'm7'];
  const opened = (i: number) => { const k = run.findIndex(r => r.M === i); return k >= 0 && S.on(cues[k], 22); };
  const moves: Move[] = run.slice(0, 3).map((r, k) => (r.nextL !== r.L ? {f: S.at(cues[k]) + 26, L: r.nextL} : {f: S.at(cues[k]) + 26, U: r.nextU}));
  const pp = posts(S, 1, 10, moves);
  const found = S.on('m7', 22);
  const drills = run.map((r, k) => {
    const t = S.f - S.at(cues[k]);
    if (t < 0 || t > 60) return null;
    const M = r.M as number, x = cellC(G, M);
    const down = clamp01(t / 10), up = clamp01((t - 10) / 12), gone = clamp01((t - 40) / 12);
    const tip = lerp(G.y - 150, G.y + G.ch * 0.8, down) - up * (G.ch + 110);
    const gold = k === 3;
    return (
      <div key={k} style={{position: 'absolute', left: 0, top: 0, opacity: 1 - gone}}>
        <div style={{position: 'absolute', left: x - 3, top: G.y - 240, width: 6, height: Math.max(0, tip - (G.y - 240)), background: C.slate, borderRadius: 3}} />
        {up > 0 ? <div style={{position: 'absolute', left: x - 30, top: tip - 6, width: 60, height: 64, borderRadius: 10, background: gold ? C.gold : '#c9b98f', border: '2px solid #6e5a2e', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 28, color: C.bg}}>{r.xm}</div> : null}
      </div>
    );
  });
  const rows = run.map(r => [r.L, r.U, r.M as number, r.xm as number]);
  return (
    <>
      <H color={C.blue}>Run it once</H>
      <Tchip x={150} y={250} t="T = 17" />
      <Illus x={340} y={262} />
      <ArrayRow g={G} n={10} vals={VALS} valO={i => (opened(i) ? 1 : 0)} lit={i => (found && i === 7 ? 1 : 0)} />
      {drills}
      <Corral g={G} L={pp.L} U={pp.U} liftL={pp.liftL} liftU={pp.liftU} />
      <TraceTable x={TB.x} y={TB.y - 100} rows={rows} show={i => S.ease(cues[i], 10, 22)} />
      <In at="m7" d={30} x={TB.x} y={TB.y + 160} from="pop"><div style={{fontFamily: MONO, fontWeight: 800, fontSize: 52, color: C.gold}}>P = 7</div></In>
      <In at="four" x={TB.x} y={TB.y + 250} from="fade"><div style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.dim}}>4 probes: the most for 10 items</div></In>
    </>
  );
};

// ================================================================ S0206 A miss (pause beat 1)
export const S0206: React.FC = () => {
  const S = useS();
  const run = bsearch(PRIMES, 10, 8).rows; // (1,10,5) (1,4,2) (3,4,3) (4,4,4) then (5,4)
  const cues = ['a5', 'a2', 'a3', 'a4'];
  const probes = run.filter(r => r.M !== null);
  const shown = (i: number) => { const k = probes.findIndex(r => r.M === i); return k >= 0 ? S.ease(cues[k], 10, 6) : 0; };
  const moves: Move[] = probes.map((r, k) => (r.nextL !== r.L ? {f: S.at(cues[k]) + 12, L: r.nextL} : {f: S.at(cues[k]) + 12, U: r.nextU}));
  const pp = posts(S, 1, 10, moves);
  const slack = S.ease('cross', 20, 8);
  const qO = 1;
  return (
    <>
      <H color={C.amber}>A miss</H>
      <Question x={150} y={230} w={1180} o={qO}>Same ten primes, T = 8. Which values does it probe, and what is P?</Question>
      <Ring x={1660} y={330} />
      <Tchip x={150} y={400} t="T = 8" />
      <ArrayRow g={G} n={10} vals={VALS} valO={shown} />
      <Corral g={G} L={pp.L} U={pp.U} liftL={pp.liftL} liftU={pp.liftU} slack={slack} tag={S.on('why') ? 'T, if anywhere, is inside' : undefined} tagO={S.ease('why', 12)} />
      <TraceTable x={TB.x} y={TB.y - 60} rows={probes.map(r => [r.L, r.U, r.M as number, r.xm as number]).concat([[5, 4, '', '']])} show={i => (i < 4 ? S.ease(cues[i], 10, 6) : S.ease('cross', 10))} />
      <In at="cross" d={16} x={TB.x} y={TB.y + 260} from="pop"><div style={{fontFamily: MONO, fontWeight: 800, fontSize: 52, color: C.amber}}>L &gt; U: P = 0</div></In>
    </>
  );
};
void wordF; void ez; void li; void gapEnd; void psLineY; void interpolate; void CL;
