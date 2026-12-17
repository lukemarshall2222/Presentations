// Scenes for section 2: Same skeleton, new program (S2-1, S2-2, S2-3)
import React from 'react';
import {paper} from '@remotion/effects/paper';
import {C, rgba, useS, Svg, H, MONO} from '../kit';
import {Fx} from '../fx';
import {Lb, Tx, Draw, Grid, Bridge, swayOf, Solver, Slot, ORDER_INTRO, slotW, Bubble, txt, lerp, clamp01, mix, FKey} from '../motifs';

const SQ = 300, X0 = 210, Y0 = 300;
const STAGES: [string, string][] = [['represent the program', '4.72s'], ['represent the property', '6.40s'], ['combine into a question', '8.00s'], ['hand to an engine', '10.00s'], ['report a verdict', '11.44s']];
const SCRAP = 'In the low season, admission is 75% of the regular fee.';

/** The scrap of policy: an opaque paper-white card with dark words. */
const Scrap: React.FC<{w: number; h: number; s?: number}> = ({w, h, s = 28}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, boxSizing: 'border-box', borderRadius: 6, background: C.paper, padding: 18, ...txt(s, 600, '#1d2027'), whiteSpace: 'normal', lineHeight: 1.3}}>{SCRAP}</div>
);

// S2-1: five stages as the squares of one crossword entry, filled with things that aren't code (paper)
export const F06: React.FC = () => {
  const S = useS();
  const draw = S.ease('3.36s', 24);
  const brushed = (k: string) => S.ease(k, 14);
  const scrapIn = S.ease('16.72s', 16, 4);
  // paper: ramps in over ~0.5 s from 17.92 s, held, eased off by 21.0 s
  const amt = clamp01(Math.min(S.lin('17.92s', 15), 1 - S.lin('20.40s', 18)));
  const pOn = S.on('17.92s') && !S.on('21.00s');
  const lit = S.ease('21.44s', 16);
  return (
    <>
      <H color={C.blue}>Five stages, revisited</H>
      <Svg>
        {[0, 1, 2, 3, 4].map(i => {
          const p = clamp01(draw * 5 - i);
          if (p <= 0) return null;
          const x = X0 + i * SQ;
          return (
            <g key={i}>
              <rect x={x} y={Y0} width={SQ} height={SQ} fill={i >= 2 ? rgba(C.blue, 0.04 + 0.1 * lit) : rgba(C.blue, 0.04)} stroke={i >= 2 ? mix(C.blue, '#a8ccff', lit) : C.blue} strokeWidth={4} opacity={p} />
              <text x={x + 12} y={Y0 + 34} fill={C.blue} fontFamily={MONO} fontWeight={700} fontSize={26} opacity={p}>{i + 1}</text>
            </g>
          );
        })}
        {draw > 0 ? <Tx x={X0 + 5 * SQ + 20} y={Y0 + SQ / 2 + 14} s={40} c={C.dim} w={500} a="start" mono o={draw}>(5)</Tx> : null}
        {/* code brackets hovering over squares 1 and 2, brushed aside */}
        {[0, 1].map(i => {
          if (!S.on('13.44s')) return null;
          const b = brushed(i === 0 ? '16.72s' : '19.84s');
          const x = X0 + i * SQ + SQ / 2 - b * 140, y = Y0 + SQ / 2 + 24 - b * 120;
          return <Tx key={i} x={x} y={y} s={96} c={C.slate} w={500} mono o={S.lin('13.44s', 10) * (1 - b) * 0.8}>{'{ }'}</Tx>;
        })}
      </Svg>
      {STAGES.map(([t, k], i) => (
        <Lb key={i} at={k} x={X0 + i * SQ} y={Y0 + SQ + 22} w={SQ} center s={30} c={C.text} wt={600} wrap>{t}</Lb>
      ))}
      {/* the scrap of policy text in square 1 */}
      {S.on('16.72s') ? (
        <Fx x={X0 + 20} y={Y0 + 20} w={SQ - 40} h={SQ - 40} effects={pOn ? [paper({amount: amt, colorFront: '#aeb4bd', colorBack: '#f2f0ea', roughness: 0.55, fiber: 0.55, fiberSize: 0.25, crumples: 0.2, folds: 0.25, foldCount: 2, drops: 0.15, contrast: 0.35, scale: 0.7, seed: 11})] : []}
          style={{opacity: Math.min(1, scrapIn * 1.5), transform: `translateX(${(1 - scrapIn) * -160}px)`}}>
          <Scrap w={SQ - 40} h={SQ - 40} s={30} />
        </Fx>
      ) : null}
      {S.on('16.72s') ? <Lb at="17.92s" x={X0} y={Y0 - 52} w={SQ} center s={26} c={C.paper} wt={600} it>written for people</Lb> : null}
      {/* the chatbot's answer in square 2 */}
      {S.on('19.84s') ? (
        <div style={{position: 'absolute', left: X0 + SQ + 26, top: Y0 + 80, opacity: S.lin('19.84s', 8, 4), transform: `translateX(${(1 - S.ease('19.84s', 14, 4)) * -120}px)`}}>
          <Bubble who="bot" s={30} w={250}>No, $35.40 is not enough.</Bubble>
        </div>
      ) : null}
      <Lb at="23.36s" x={0} y={800} w={1920} center s={44} c={C.paper} wt={700}>nothing in the boxes starts out as code</Lb>
    </>
  );
};

// S2-2: the policy inked into a grid and the answer cut into a two-part clue strip; seven enumerated answer slots
export const F07: React.FC = () => {
  const S = useS();
  const mv = S.ease('1.28s', 22);
  // the scrap moves from square 1 to the page spot; the bubble from square 2 to the lower left
  const sx = lerp(X0 + 20, 100, mv), sy = lerp(Y0 + 20, 240, mv), ss = lerp(1, 300 / (SQ - 40), mv);
  const bv = S.ease('5.76s', 20);
  const bx = lerp(X0 + SQ + 26, 100, bv), by = lerp(Y0 + 80, 690, bv);
  const GX = 780, GY = 232, GQ = 42;
  const bridges = S.on('11.48s');
  const glow = S.ease('27.00s', 14);
  const sw = swayOf(S, '14.32s', 34, 20);
  const strip = S.ease('5.76s', 14);
  return (
    <>
      <H color={C.blue}>Two translations, one solver</H>
      <div style={{position: 'absolute', left: sx, top: sy, width: SQ - 40, height: SQ - 40, transform: `scale(${ss})`, transformOrigin: 'top left', opacity: 1}}>
        <Scrap w={SQ - 40} h={SQ - 40} s={30} />
      </div>
      <div style={{position: 'absolute', left: bx, top: by}}>
        <Bubble who="bot" s={30} w={300}>No, $35.40 is not enough.</Bubble>
      </div>
      <Svg>
        {S.on('1.28s') ? <Grid x={GX} y={GY} q={GQ} build={S.ease('1.28s', 30)} ink={S.ease('3.68s', 8)} /> : null}
        {/* plain arrows, then rope bridges */}
        {!bridges ? <>
          <Draw d="M420,360 L760,360" p={S.ease('10.56s', 14)} c={C.dim} w={5} len={400} />
          <Draw d="M420,730 L660,730" p={S.ease('10.56s', 14)} c={C.dim} w={5} len={300} />
        </> : <>
          <Bridge x1={420} y1={370} x2={765} y2={370} sway={sw} glow={glow} sag={40} />
          <Bridge x1={420} y1={740} x2={660} y2={740} sway={sw * 0.8} glow={glow} sag={30} />
        </>}
        {S.on('15.84s') ? <Solver x={1360} y={600} light={0.25} o={S.lin('15.84s', 10)} /> : null}
        {S.on('15.84s') ? <>
          <Draw d={`M${GX + 7 * GQ + 10},${GY + 200} Q1280,${GY + 220} 1300,530`} p={S.ease('15.84s', 16, 6)} c={rgba(C.blue, 0.6)} w={3} len={500} dash="6 8" />
          <Draw d="M1160,730 Q1270,720 1300,670" p={S.ease('15.84s', 16, 6)} c={rgba(C.amber, 0.6)} w={3} len={500} dash="6 8" />
        </> : null}
        {/* the seven answer slots, in two rows along the bottom */}
        {S.on('22.64s') ? (() => {
          const rows: FKey[][] = [ORDER_INTRO.slice(0, 4), ORDER_INTRO.slice(4)];
          const q = 24;
          return rows.map((row, r) => {
            const enW = (k: FKey) => (k === 'AMBIG' || k === 'NOTRANS' ? 110 : k === 'COMPLEX' ? 96 : 66);
            const tot = row.reduce((a, k) => a + slotW(k, q) + 12 + enW(k), 0) + (row.length - 1) * 44;
            let x = 960 - tot / 2;
            return row.map((k, i) => {
              const sx2 = x; x += slotW(k, q) + 12 + enW(k) + 44;
              const p = S.ease('22.64s', 14, r * 6 + i * 3);
              return <g key={k} transform={`translate(0,${(1 - p) * 40})`}><Slot x={sx2} y={882 + r * 60} k={k} q={q} o={p} /></g>;
            });
          });
        })() : null}
      </Svg>
      <Lb at="1.28s" d={12} x={GX} y={GY + 7 * GQ + 12} w={7 * GQ} center s={30} c={C.blue} wt={700}>policy model M</Lb>
      {/* the claim: an amber clue strip cut in two */}
      {S.on('5.76s') ? (
        <div style={{position: 'absolute', left: 680, top: 696, display: 'flex', alignItems: 'center', gap: 18, opacity: Math.min(1, strip * 1.5)}}>
          <div style={{boxSizing: 'border-box', width: 200, height: 72, borderRadius: 8, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 700, C.amber), opacity: S.on('6.96s') ? 1 : 0.35}}>{S.on('6.96s') ? 'premises P' : ''}</div>
          <div style={{...txt(40, 700, C.amber, true), opacity: S.lin('6.96s', 8)}}>⇒</div>
          <div style={{boxSizing: 'border-box', width: 220, height: 72, borderRadius: 8, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 700, C.amber), opacity: S.on('8.72s') ? 1 : 0.35}}>{S.on('8.72s') ? 'conclusion C' : ''}</div>
        </div>
      ) : null}
      <Lb at="5.76s" d={6} x={680} y={786} w={480} center s={28} c={C.amber} wt={700}>claim</Lb>
      <Lb at="11.48s" x={150} y={556} w={520} center s={30} c={C.violet} wt={700}>LLM translations</Lb>
      <Lb at="27.00s" x={150} y={600} w={520} center s={32} c={C.violet} wt={800}>the two translations to trust</Lb>
      {/* the question, above the solver */}
      <Lb at="19.84s" x={1110} y={330} w={500} center s={52} c={C.text} wt={700} mono>M ∧ P ⊨ C</Lb>
      <Lb at="19.84s" d={8} x={1110} y={404} w={500} center s={28} c={C.dim} wt={600} wrap>do the policy and the premises force the conclusion?</Lb>
      <Lb at="22.64s" x={0} y={826} w={1920} center s={28} c={C.dim} wt={600}>seven findings</Lb>
    </>
  );
};

// S2-3: the name solved as a clue; "neurosymbolic" split in two
export const F08: React.FC = () => {
  const S = useS();
  const ink = S.ease('2.48s', 16);
  const part = S.ease('16.96s', 20, 12);
  const tick = Math.floor(Math.max(0, S.f - S.at('15.44s')) / 3);
  return (
    <>
      <H color={C.blue}>Meet ARc</H>
      <Lb at="0.48s" x={180} y={268} s={54} c={C.paper} wt={700}>Automated Reasoning checks <span style={{color: C.dim, fontFamily: MONO, fontWeight: 500}}>(3)</span></Lb>
      <Svg>
        {S.on('0.48s') ? ['A', 'R', 'c'].map((ch, i) => {
          const x = 1220 + i * 110;
          const lp = clamp01(ink * 3 - i);
          return (
            <g key={i} opacity={S.lin('0.48s', 10, 6)}>
              <rect x={x} y={250} width={110} height={110} fill={rgba(C.blue, 0.06 + 0.26 * lp)} stroke={C.blue} strokeWidth={4} />
              {i === 0 ? <text x={x + 8} y={276} fill={C.blue} fontFamily={MONO} fontWeight={700} fontSize={22}>1</text> : null}
              {lp > 0 ? <text x={x + 55} y={333} textAnchor="middle" fill={C.text} opacity={lp} fontFamily={MONO} fontWeight={800} fontSize={70}>{ch}</text> : null}
            </g>
          );
        }) : null}
      </Svg>
      <Lb at="4.68s" x={180} y={372} s={34} c={C.dim} wt={600}>from Amazon Web Services</Lb>
      <Lb at="7.20s" x={180} y={418} s={34} c={C.dim} wt={600}>ships in Bedrock Guardrails</Lb>
      {/* the two halves */}
      {[0, 1].map(i => {
        if (!S.on('9.44s')) return null;
        const p = S.sp('9.44s', i * 4);
        const x = i === 0 ? 180 : 1000;
        const named = S.on(i === 0 ? '10.68s' : '13.76s');
        const c = i === 0 ? C.blue : C.amber;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: 500, width: 740, height: 230, boxSizing: 'border-box', borderRadius: 20, background: C.panel, border: `2px solid ${rgba(c, named ? 0.7 : 0.3)}`, borderTop: `6px solid ${rgba(c, named ? 1 : 0.4)}`, padding: '26px 34px', opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 30}px)`}}>
            <div style={{...txt(44, 800, C.text), opacity: named ? S.lin(i === 0 ? '10.68s' : '13.76s', 8) : 0}}>{i === 0 ? 'Policy Model Creator' : 'Answer Verifier'}</div>
            {i === 0 ? <div style={{...txt(34, 600, C.blue), marginTop: 20, opacity: S.lin('12.16s', 8)}}>once, offline</div>
              : <div style={{display: 'flex', alignItems: 'baseline', gap: 26, marginTop: 20, opacity: S.lin('15.44s', 8)}}>
                <div style={{...txt(34, 600, C.amber)}}>every answer</div>
                <div style={{...txt(30, 500, C.dim, true)}}>answers checked: {tick + 1}</div>
              </div>}
          </div>
        );
      })}
      {/* neurosymbolic, parting in the middle */}
      {S.on('16.96s') ? (
        <>
          <div style={{position: 'absolute', left: 960 - 230 - part * 300, top: 790, width: 230, textAlign: 'right', ...txt(56, 800, mix(C.text, C.violet, part)), opacity: S.lin('16.96s', 8)}}>neuro</div>
          <div style={{position: 'absolute', left: 960 + part * 300, top: 790, width: 360, textAlign: 'left', ...txt(56, 800, mix(C.text, C.green, part)), opacity: S.lin('16.96s', 8)}}>symbolic</div>
        </>
      ) : null}
      <Lb at="20.16s" x={160} y={880} w={800} center s={34} c={C.violet} wt={700}>neuro: LLMs translate</Lb>
      <Lb at="22.00s" x={980} y={880} w={800} center s={34} c={C.green} wt={700}>symbolic: a solver decides</Lb>
    </>
  );
};
