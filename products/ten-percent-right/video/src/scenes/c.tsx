// Chapter 3: understanding the program. The fanfold printout of the annotated program.
import React from 'react';
import {paper} from '@remotion/effects/paper';
import {C, FONT, MONO, In, H, rgba, useS, Ring} from '../kit';
import {ArrayRow, ArrGeo, cellL, Printout, prLineMid, prLineH, ANNOTATED, Fx, Lab, Question, lerp, clamp01, bsearch, PRIMES, ASSERT, paintPs} from '../motifs';
import {ez, gapStart} from './util';

type SS = ReturnType<typeof useS>;
const PRX = 1150, PRY = 214, PRW = 700, PRS = 20;
const PRH = ANNOTATED.length * prLineH(PRS) + 44;

/** The three headings of a loop argument, each ticked from a frame. */
const Heads: React.FC<{S: SS; x: number; y: number; at: number; ticks: number[]; o?: number}> = ({S, x, y, at, ticks, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, display: 'flex', gap: 18, opacity: o}}>
    {['Initialization', 'Preservation', 'Termination'].map((t, i) => {
      const a = clamp01((S.f - at - i * 6) / 10), tk = clamp01((S.f - ticks[i]) / 10);
      return (
        <div key={t} style={{opacity: a, transform: `translateY(${(1 - a) * 16}px)`, display: 'flex', alignItems: 'center', gap: 10, padding: '8px 18px', borderRadius: 12, border: `2.5px solid ${rgba(tk > 0 ? C.green : C.slate, 0.7)}`, background: rgba(tk > 0 ? C.green : C.slate, 0.1)}}>
          <div style={{width: 30, height: 30, borderRadius: 7, border: `2.5px solid ${tk > 0 ? C.green : C.dim}`, position: 'relative'}}>
            {tk > 0 ? <svg width={30} height={30} style={{position: 'absolute', left: 0, top: 0}}><path d="M6,15 L12,22 L25,6" fill="none" stroke={C.green} strokeWidth={4} strokeLinecap="round" strokeDasharray="34 34" strokeDashoffset={34 * (1 - tk)} /></svg> : null}
          </div>
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.text}}>{t}</div>
        </div>
      );
    })}
  </div>
);
const NEVER = 1e9;

// ================================================================ S0301 Every line annotated
export const S0301: React.FC = () => {
  const S = useS();
  const unroll = ez(S, S.at('print'), Math.max(20, S.at('picky') - S.at('print')));
  const tick = (i: number) => (i === 0 ? S.ease('t1', 14, 14) : i === 1 ? S.ease('t2', 14, 6) : i === 2 ? S.ease('t3', 14, 6) : 0);
  const dn = S.ease('picky', 16, 30), up = S.ease('picky', 16, 60);
  return (
    <>
      <H color={C.gold}>Every line annotated</H>
      <Fx x={PRX - 10} y={PRY - 10} w={PRW + 20} h={PRH + 20} effects={[paper({amount: 0.55, colorFront: '#cfd6c9', colorBack: '#ffffff', roughness: 0.25, fiber: 0.25, crumples: 0.15, folds: 0.35, foldCount: 3, drops: 0.08, seed: 83})]}>
        <Printout x={10} y={10} w={PRW} s={PRS} clip={PRH * unroll} ticks={tick} />
      </Fx>
      <div style={{position: 'absolute', left: 120, top: 330, opacity: dn}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 44, color: C.text}}>Developing: <span style={{color: C.blue}}>top-down</span></div>
        <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 30, color: C.dim, marginTop: 8}}>from the idea, to the sketch, to each line</div>
      </div>
      <div style={{position: 'absolute', left: 120, top: 500, opacity: up}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 44, color: C.text}}>Checking: <span style={{color: C.gold}}>bottom-up</span></div>
        <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 30, color: C.dim, marginTop: 8}}>from single lines to how they work together</div>
      </div>
      <In at="t1" x={120} y={700} from="fade">
        <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 30, color: C.dim, lineHeight: 1.5}}>
          <div>line 1: <span style={{color: C.text}}>true by definition</span></div>
          <div style={{opacity: S.ease('t2', 10)}}>line 2: <span style={{color: C.text}}>the assignment</span></div>
          <div style={{opacity: S.ease('t3', 10)}}>line 3: <span style={{color: C.text}}>follows from it</span></div>
        </div>
      </In>
    </>
  );
};

// ================================================================ S0302 Three things to show about a loop
export const S0302: React.FC = () => {
  const S = useS();
  // line 3 (index 2) lifts off and lays itself over line 5 (index 4)
  const mv = S.ease('same', 30, 4);
  const flash = (() => { const t = S.f - S.at('same') - 36; return t < 0 || t > 16 ? 0 : Math.sin((t / 16) * Math.PI); })();
  const y3 = prLineMid(PRY, PRS, 2), y5 = prLineMid(PRY, PRS, 4);
  const lh = prLineH(PRS);
  const yy = lerp(y3, y5, mv) - lh / 2 - Math.sin(Math.PI * mv) * 30;
  return (
    <>
      <H color={C.green}>Three things to show about a loop</H>
      <Heads S={S} x={100} y={240} at={S.at('heads')} ticks={[S.at('tick'), NEVER, NEVER]} />
      <In at="heads" d={8} x={100} y={360} from="fade">
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim, lineHeight: 1.55, width: 960}}>
          <div><b style={{color: C.text}}>Initialization:</b> true when the loop begins</div>
          <div><b style={{color: C.text}}>Preservation:</b> if true before a pass, true after it</div>
          <div><b style={{color: C.text}}>Termination:</b> at exit, it gives the answer</div>
        </div>
      </In>
      <Printout x={PRX} y={PRY} w={PRW} s={PRS} hl={i => (i === 4 ? flash : 0)} hc={ASSERT} />
      {S.on('same', 4) ? (
        <div style={{position: 'absolute', left: PRX + 52 + PRS * 3, top: yy, height: lh, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: PRS, whiteSpace: 'pre', transform: `scale(${1 + 0.12 * Math.sin(Math.PI * mv)})`, transformOrigin: 'left center', textShadow: mv < 1 ? '0 6px 14px rgba(0,0,0,0.35)' : undefined, opacity: mv < 1 ? 1 : 1 - flash * 0.2}}>
          {/* line 3's text, indented to line 5's column as it lands */}
          <span>{' '.repeat(Math.round(4 * mv))}</span>{paintPs('{ MustBe(L,U) }', true)}
        </div>
      ) : null}
      <In at="same" d={40} x={100} y={640} from="fade">
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 34, color: C.text}}>line 3 = line 5: <span style={{color: ASSERT}}>{'{ MustBe(L,U) }'}</span></div>
      </In>
    </>
  );
};

// ================================================================ S0303 Line by line
type FN = {id: string; x: number; y: number; w: number; h: number; t: string; sub?: string; basin?: boolean};
const FNODES: FN[] = [
  {id: 'n5', x: 330, y: 300, w: 420, h: 60, t: '5   { MustBe(L,U) }'},
  {id: 'n6', x: 390, y: 400, w: 300, h: 56, t: '6   if L>U'},
  {id: 'x1', x: 60, y: 500, w: 330, h: 74, t: 'correct: P = 0', sub: 'lines 7–9', basin: true},
  {id: 'n10', x: 470, y: 500, w: 500, h: 74, t: '10–12   M := (L+U) div 2', sub: '{ L<=M<=U }'},
  {id: 'nc', x: 600, y: 616, w: 240, h: 54, t: '13   case'},
  {id: 'b1', x: 120, y: 720, w: 330, h: 74, t: 'X[M] < T', sub: '14–18   L := M+1'},
  {id: 'b2', x: 480, y: 720, w: 300, h: 74, t: 'correct: P = M', sub: 'lines 19–21', basin: true},
  {id: 'b3', x: 810, y: 720, w: 330, h: 74, t: 'X[M] > T', sub: '22–26   U := M-1'},
  {id: 'n27', x: 330, y: 860, w: 420, h: 60, t: '27   { MustBe(L,U) }'},
];
const FE: [string, string, string][] = [
  ['n5', 'n6', 'b1'], ['n6', 'x1', 'b1'], ['n6', 'n10', 'mid'], ['n10', 'nc', 'b2'], ['nc', 'b2', 'b2'],
  ['nc', 'b3', 'b3'], ['b3', 'n27', 'b3'], ['nc', 'b1', 'same'], ['b1', 'n27', 'same'],
];
const nb = (id: string) => FNODES.find(n => n.id === id)!;
export const S0303: React.FC = () => {
  const S = useS();
  const dyeNode: Record<string, number> = {
    n5: S.ease('flow', 12), n6: S.ease('b1', 12, 10), x1: S.ease('b1', 18, 20), n10: S.ease('mid', 12, 10), nc: S.ease('b2', 12, 8),
    b2: S.ease('b2', 18, 18), b3: S.ease('b3', 12, 10), b1: S.ease('same', 12, 10), n27: S.ease('b3', 14, 40),
  };
  const match = S.ease('stop', 14);
  const lines: [string, number, number][] = [['b1', 5, 8], ['mid', 9, 11], ['b2', 18, 20], ['b3', 21, 25], ['same', 13, 17], ['stop', 26, 26]];
  let cur: [number, number] | null = [4, 4];
  for (const [k, a, b] of lines) if (S.on(k)) cur = [a, b];
  const hl = (i: number) => (cur && i >= cur[0] && i <= cur[1] ? 1 : S.on('stop') && i === 4 ? 1 : 0);
  // the stencil array for CantBe(M,N)
  const GS: ArrGeo = {x: 640, y: 960, cw: 34, ch: 30, gap: 6};
  const sten = S.ease('b3', 16, 30);
  return (
    <>
      <H color={ASSERT}>Line by line</H>
      <Heads S={S} x={100} y={214} at={-30} ticks={[-30, S.at('stop') + 10, NEVER]} o={0.9} />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {FE.map(([a, b, cue], k) => {
          const A = nb(a), B = nb(b);
          const x1 = A.x + A.w / 2, y1 = A.y + A.h, x2 = B.x + B.w / 2, y2 = B.y;
          const p = S.ease(cue, 14, cue === 'b1' && a === 'n5' ? 0 : 6);
          const my = (y1 + y2) / 2;
          const d = `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}`;
          return (
            <g key={k}>
              <path d={d} fill="none" stroke={C.line} strokeWidth={4} />
              <path d={d} fill="none" stroke={ASSERT} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
            </g>
          );
        })}
      </svg>
      {FNODES.map(n => {
        const d = dyeNode[n.id] ?? 0;
        const col = n.basin ? C.green : ASSERT;
        const both = (n.id === 'n5' || n.id === 'n27') && match > 0;
        return (
          <div key={n.id} style={{position: 'absolute', left: n.x, top: n.y, width: n.w, height: n.h, boxSizing: 'border-box', borderRadius: n.basin ? '10px 10px 36px 36px' : 14, border: `3px solid ${d > 0 ? rgba(col, 0.4 + 0.6 * d) : C.line}`, background: n.basin ? `linear-gradient(0deg, ${rgba(C.green, 0.35 * d)} ${d * 100}%, ${rgba(C.panel2, 0.9)} ${d * 100}%)` : rgba(d > 0 ? ASSERT : C.panel2, d > 0 ? 0.12 * d + 0.05 : 0.9), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: both ? `0 0 ${22 * match}px ${rgba(ASSERT, 0.7 * match)}` : undefined}}>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, color: n.basin ? (d > 0.5 ? C.green : C.text) : C.text, whiteSpace: 'pre'}}>{n.t}</div>
            {n.sub ? <div style={{fontFamily: MONO, fontSize: 19, color: C.dim, whiteSpace: 'pre'}}>{n.sub}</div> : null}
          </div>
        );
      })}
      {/* CantBe(M,N): the stencil over M..N */}
      <div style={{opacity: sten}}>
        <ArrayRow g={GS} n={10} idx={false} grey={i => (i >= 5 ? 1 : 0)} />
        <div style={{position: 'absolute', left: cellL(GS, 5) - 4, top: GS.y - 8, width: cellL(GS, 10) + GS.cw - cellL(GS, 5) + 8, height: GS.ch + 16, border: `3px dashed ${C.red}`, borderRadius: 8, background: rgba(C.red, 0.18), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 20, color: C.red}}>CantBe(M,N)</div>
        <Lab x={cellL(GS, 5) - 4} y={GS.y + GS.ch + 10} s={18} mono>M</Lab>
        <Lab x={cellL(GS, 10) + 6} y={GS.y + GS.ch + 10} s={18} mono>N</Lab>
      </div>
      <Printout x={PRX} y={PRY} w={PRW} s={PRS} hl={hl} hc={ASSERT} />
      <In at="stop" d={16} x={100} y={985} from="fade"><div style={{fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.green}}>if the loop stops, P is right</div></In>
    </>
  );
};

// ================================================================ S0304 But does it stop? (pause beat 2)
const Candle: React.FC<{x: number; y: number; n: number; max: number; lit: boolean; o?: number; flick?: number}> = ({x, y, n, max, lit, o = 1, flick = 0}) => {
  const notch = 46, H0 = max * notch;
  const h = n * notch;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
      {/* the candle stands on y: its base at y + H0 */}
      <div style={{position: 'absolute', left: -60, top: H0, width: 120, height: 14, borderRadius: 7, background: '#6b7395'}} />
      <div style={{position: 'absolute', left: -32, top: H0 - h, width: 64, height: h, borderRadius: '8px 8px 4px 4px', background: 'linear-gradient(90deg, #efe6cf, #fff8e6 45%, #d9cdb0)'}} />
      {Array.from({length: Math.ceil(n)}, (_, k) => <div key={k} style={{position: 'absolute', left: -32, top: H0 - (k + 1) * notch, width: 20, height: 3, background: '#b6a57f'}} />)}
      {lit && h > 0 ? (
        <>
          <div style={{position: 'absolute', left: -1.5, top: H0 - h - 14, width: 3, height: 14, background: '#2b2b2b'}} />
          <div style={{position: 'absolute', left: -14, top: H0 - h - 62, width: 28, height: 50, borderRadius: '50% 50% 45% 45% / 65% 65% 35% 35%', background: 'radial-gradient(circle at 50% 70%, #fff7c2, #ffcf5c 40%, #ff9d4d 75%, rgba(255,120,60,0) 100%)', transform: `scaleY(${1 + 0.08 * Math.sin(flick)}) scaleX(${1 - 0.05 * Math.sin(flick * 1.3)})`, transformOrigin: '50% 100%', boxShadow: '0 0 40px rgba(255,190,90,0.6)'}} />
        </>
      ) : h <= 0.01 ? <div style={{position: 'absolute', left: -16, top: H0 - 70, fontSize: 34, color: C.dim, fontFamily: FONT}}>~</div> : null}
    </div>
  );
};
const G2: ArrGeo = {x: 780, y: 560, cw: 130, ch: 100, gap: 30};
export const S0304: React.FC = () => {
  const S = useS();
  // part one: the T = 8 replay, range sizes 10, 4, 2, 1, 0 (computed)
  const sizes = bsearch(PRIMES, 10, 8).rows.map(r => r.U - r.L + 1);
  const c0 = S.at('candle') + 10, span = Math.max(60, S.at('out') - c0);
  const k = Math.min(sizes.length - 1, Math.floor(((S.f - c0) / span) * sizes.length));
  const n1 = S.f < c0 ? 10 : sizes[Math.max(0, k)];
  const out1 = S.on('out', 6);
  const partA = 1 - S.ease('q', 10, -6);
  // part two: the L := M bug on [1, 2]: the pass repeats and the candle never shortens
  const ans = S.on('a');
  const iter = !ans ? 0 : !S.on('same') ? 1 : 2 + Math.floor((S.f - S.at('same')) / 30);
  const stuck = bsearch([NaN, 1, 2], 2, 2, {bugL: true, limit: 4}).rows; // every pass: L=1, U=2, M=1 -> L=1
  const partB = S.ease('q', 12);
  const gs = gapStart(S);
  return (
    <>
      <H color={C.red}>But does it stop?</H>
      <div style={{opacity: partA}}>
        <Heads S={S} x={100} y={214} at={-30} ticks={[-30, -30, S.at('out') + 6]} o={0.9} />
        <Printout x={PRX} y={PRY} w={PRW} s={PRS} hl={i => (i === 11 || i === 16 || i === 24 ? S.ease('candle', 12, 40) : 0)} />
        <In at="candle" x={140} y={330} from="fade">
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 34, color: C.text}}>range size <span style={{fontFamily: MONO, color: C.gold}}>U − L + 1</span></div>
          <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 28, color: C.dim, marginTop: 6}}>must go down on every pass</div>
          <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 64, color: C.gold, marginTop: 24}}>{n1}</div>
          <div style={{fontFamily: MONO, fontSize: 24, color: C.dim, marginTop: 6}}>T = 8: {sizes.join(', ')}</div>
        </In>
        <Candle x={760} y={420} n={n1} max={10} lit={!out1} o={S.ease('candle', 14)} flick={S.f / 3} />
      </div>
      {/* the question: only the question, the array, the red line and the ring */}
      <div style={{opacity: partB}}>
        <Question x={100} y={230} w={1300}>One character off: <span style={{fontFamily: MONO, color: C.red}}>L:=M</span> instead of <span style={{fontFamily: MONO}}>L:=M+1</span>. Search for 2 in <span style={{fontFamily: MONO}}>[1, 2]</span>. What happens?</Question>
        <Ring x={1680} y={330} />
        <ArrayRow g={G2} n={2} vals={[1, 2]} lit={i => (ans && i === 1 ? 1 : 0)} />
        <div style={{position: 'absolute', left: 140, top: 560, fontFamily: MONO, fontWeight: 700, fontSize: 34, color: C.text, lineHeight: 1.6}}>
          <div>X[M] &lt; T:  <span style={{color: C.red, background: rgba(C.red, 0.14), padding: '0 8px', borderRadius: 6}}>L:=M</span></div>
        </div>
        {ans ? (
          <>
            <Candle x={1450} y={560 - 2 * 46 + 220} n={2} max={2} lit flick={S.f / 3} />
            <div style={{position: 'absolute', left: 140, top: 680, fontFamily: MONO, fontWeight: 700, fontSize: 32, color: C.text, lineHeight: 1.5}}>
              <div>L = {stuck[0].L}, U = {stuck[0].U}, M = {stuck[0].M}</div>
              <div>X[{stuck[0].M}] = {stuck[0].xm} &lt; 2  →  L = <span style={{color: C.red}}>{stuck[0].nextL}</span></div>
            </div>
            <div style={{position: 'absolute', left: 1300, top: 470, fontFamily: MONO, fontWeight: 800, fontSize: 38, color: C.amber}}>pass {iter}</div>
            <div style={{position: 'absolute', left: 1300, top: 860, fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.dim}}>size stays 2</div>
          </>
        ) : null}
        <In at="still" x={140} y={860} from="fade"><div style={{fontFamily: FONT, fontWeight: 700, fontSize: 32, color: C.dim}}>it would still find 1</div></In>
      </div>
      {void gs}
    </>
  );
};
