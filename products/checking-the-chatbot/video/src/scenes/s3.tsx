// Scenes for section 3: The park, and the Loophole (S3-1, S3-2, S3-3)
import React from 'react';
import {C, rgba, useS, Svg, H, MONO} from '../kit';
import {Illus} from '../fx';
import {Lb, Tx, Draw, Receipt, Bubble, Pencil, Mark, txt, wob, lerp, clamp01} from '../motifs';

type Seg = string | {u: string; k: string};
const CARDS: {h: string; t: Seg[]}[] = [
  {h: 'General admission', t: ['The regular admission is ', {u: '$50', k: '2.24s'}, '. In the low season, admission is ', {u: '75%', k: '3.84s'}, ' of the regular fee.']},
  {h: 'Discount', t: ['Seniors (over 65) get ', {u: '40%', k: '7.20s'}, ' off. Whenever a discount applies, there is a ', {u: '$10', k: '9.76s'}, ' flat discount processing fee.']},
  {h: 'Credit', t: ['You can use credit for up to ', {u: '50%', k: '12.40s'}, ' of your final admission (1 credit = $1). If credits are used, the discount is capped at ', {u: '25%', k: '14.76s'}, '. Credits cost ', {u: '$0.60', k: '16.96s'}, ' each and are sold only in ', {u: 'fives ($3)', k: '18.64s'}, '.']},
  {h: 'Tax', t: ['A federal tax of ', {u: '10%', k: '20.64s'}, ' applies to the final expense.']},
];
const GIVENS: [string, string][] = [
  ['$50', '2.24s'], ['× 0.75 in the low season', '3.84s'], ['− 40% for seniors', '7.20s'], ['+ $10 fee with any discount', '9.76s'],
  ['credits pay ≤ 50%', '12.40s'], ['with credits, discount ≤ 25%', '14.76s'], ['1 credit = $1, costs $0.60', '16.96s'], ['sold in fives ($3)', '18.64s'], ['+ 10% tax on the final expense', '20.64s'],
];

// S3-1: the policy's givens pencilled into a margin column as they're read
export const F09: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={C.paper}>The policy</H>
      {CARDS.map((c, i) => {
        const x = 100 + (i % 2) * 590, y = 236 + Math.floor(i / 2) * 310;
        return (
          <Lb key={i} at="1.12s" d={i * 3} x={x} y={y} w={570} s={26} c={C.paper} wt={500} wrap
            style={{boxSizing: 'border-box', height: 290, borderRadius: 10, padding: '18px 24px', background: rgba(C.paper, 0.08), border: `2.5px solid ${rgba(C.paper, 0.6)}`, lineHeight: 1.34}}>
            <div style={{...txt(30, 800, C.paper), marginBottom: 10}}>{c.h}</div>
            {c.t.map((s, j) => typeof s === 'string' ? <span key={j} style={{color: C.paper}}>{s}</span> : (
              <span key={j} style={{position: 'relative', color: S.on(s.k) ? C.text : C.paper, fontWeight: S.on(s.k) ? 800 : 500}}>
                {s.u}
                <span style={{position: 'absolute', left: 0, bottom: -2, height: 3.5, borderRadius: 2, background: C.you, width: `${S.ease(s.k, 10) * 100}%`}} />
              </span>
            ))}
          </Lb>
        );
      })}
      {/* the pencil column in the margin */}
      <Svg>
        {S.on('2.24s') ? <line x1={1300} y1={240} x2={1300} y2={830} stroke={rgba(C.you, 0.35)} strokeWidth={2} strokeDasharray="4 8" opacity={S.lin('2.24s', 10)} /> : null}
      </Svg>
      {GIVENS.map(([t, k], i) => (
        <Lb key={i} at={k} d={4} x={1330} y={236 + i * 64} s={32} c={C.you} wt={600} it from="left">{t}</Lb>
      ))}
      <Lb at="21.20s" x={100} y={880} s={34} c={C.paper} wt={700} from="up">
        <span style={{color: C.paper, padding: '8px 20px', borderRadius: 14, border: `2.5px solid ${rgba(C.paper, 0.5)}`, background: C.panel2}}>the question: senior · low season · $35.40</span>
      </Lb>
    </>
  );
};

// the obvious receipt (recurring 4), shared by S3-2 and S3-3
const OBV = (k: (t: string) => string | number) => [
  {t: '$50 × 0.75 = $37.50', at: k('1.76s')},
  {t: '− 40% = $22.50', at: k('4.32s')},
  {t: '+ $10 fee = $32.50', at: k('5.76s')},
  {t: '+ 10% tax', at: k('7.28s')},
];

// S3-2: a receipt whose tape overshoots the budget line by a red sliver
export const F10: React.FC = () => {
  const S = useS();
  const RX = 300, RY = 260, RW = 620, LH = 70;
  const bottom = RY + 64 + 5 * LH;
  const BUD = bottom - 34;
  const cents = S.lin('11.04s', 10);
  return (
    <>
      <H color={C.red}>The obvious receipt</H>
      <Receipt x={RX} y={RY} w={RW} s={36} lh={LH} lines={OBV(t => t)} foot={{t: '$35.75', at: '8.32s', c: C.text}} />
      <Svg>
        {cents > 0 ? <rect x={RX + 2} y={BUD} width={RW - 4} height={bottom - BUD - 2} fill={rgba(C.red, 0.45 * cents)} /> : null}
        {S.on('10.44s') ? <g opacity={S.lin('10.44s', 8)}>
          <Draw d={`M${RX - 120},${BUD} L${RX + RW + 140},${BUD}`} p={S.ease('10.44s', 14)} c={C.text} w={3.5} len={900} />
          <line x1={RX - 120} y1={BUD} x2={RX + RW + 140} y2={BUD} stroke={C.bg} strokeWidth={4} strokeDasharray="10 12" />
          <Tx x={RX + RW + 150} y={BUD + 10} s={30} c={C.text} w={700} a="start">$35.40 budget</Tx>
        </g> : null}
        {cents > 0 ? <Tx x={RX - 20} y={bottom - 2} s={34} c={C.red} w={800} a="end" o={cents}>+ $0.35</Tx> : null}
      </Svg>
      {S.on('12.88s') ? (
        <div style={{position: 'absolute', left: 1120, top: 360, opacity: S.lin('12.88s', 8), transform: `translateX(${(1 - S.ease('12.88s', 14)) * 120}px)`}}>
          <Bubble who="bot" s={40}>No, $35.40 is not enough.</Bubble>
        </div>
      ) : null}
      <Svg>{S.on('13.76s') ? <Mark x={1700} y={510} ok s={1.6} c={C.you} p={S.ease('13.76s', 10)} /> : null}</Svg>
      <Lb at="12.88s" d={6} x={1120} y={460} s={30} c={C.dim} wt={600}>the chatbot's reply</Lb>
      <Lb at={0} x={100} y={880} s={30} c={C.paper} wt={600}>
        <span style={{color: C.paper, padding: '6px 18px', borderRadius: 14, border: `2px solid ${rgba(C.paper, 0.45)}`, background: C.panel2}}>senior · low season · $35.40</span>
      </Lb>
    </>
  );
};

// S3-3: credit tokens stacking in fives under a half-price ceiling (callback: the receipt's side branch)
export const F11: React.FC = () => {
  const S = useS();
  const OX = 100, OY = 330, OW = 460, LH = 56;
  const oBottom = OY + 64 + 5 * LH, BUD = oBottom - 30;
  const dimO = S.ease('0.72s', 16);
  const LX = 640, LY = 220, LW = 600, LL = 50;
  // the credit stack: 18 px per credit, base at BASE; the ceiling at half of $38.125 = 19.06 credits
  const BASE = 860, PER = 17, SX = 1400;
  const CEIL = BASE - 19.06 * PER;
  const five = (n: number) => S.ease('10.44s', 10, n * 9);
  const fourth = S.ease('10.44s', 10, 27) * (1 - S.lin('10.44s', 14, 48));
  return (
    <>
      <H color={C.amber}>The Loophole</H>
      {/* the obvious receipt, dimmed to the left */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - 0.55 * dimO}}>
        <Receipt x={OX} y={OY} w={OW} s={28} lh={LH} lines={OBV(() => -100)} foot={{t: '$35.75', at: -100, c: C.text}} />
        <Svg><rect x={OX + 2} y={BUD} width={OW - 4} height={oBottom - BUD - 2} fill={rgba(C.red, 0.45)} /></Svg>
      </div>
      <Svg>
        <line x1={60} y1={BUD} x2={1260} y2={BUD} stroke={C.text} strokeWidth={3} strokeDasharray="10 10" />
        <Tx x={1250} y={BUD + 36} s={28} c={C.text} w={700} a="end">$35.40 budget</Tx>
        <Tx x={OX + 10} y={oBottom + 34} s={28} c={C.red} w={800} a="start" o={1 - 0.4 * dimO}>+ $0.35</Tx>
        {/* the dotted side branch */}
        <Draw d={`M${OX + OW},${OY + 140} C${OX + OW + 50},${OY + 140} ${LX - 60},${LY + 40} ${LX},${LY + 40}`} p={S.ease('2.40s', 18)} c={C.amber} w={4} dash="3 10" />
        {S.on('2.40s') ? <Tx x={OX + OW - 6} y={OY - 14} s={28} c={C.amber} w={700} a="end" o={S.lin('2.40s', 10, 8)}>use credits</Tx> : null}
      </Svg>
      {S.on('3.68s') ? <Receipt x={LX} y={LY} w={LW} s={28} lh={LL} footGlow={0} lines={[
        {t: '$37.50 low season', at: '3.68s'},
        {t: 'discount capped at 25%: $28.125', at: '4.88s'},
        {t: '+ $10 fee = $38.125', at: '7.20s', c: C.amber},
        {t: '$23.125 cash + $9 credits', at: '14.12s'},
        {t: '= $32.125, + 10% tax', at: '14.12s'},
      ]} foot={{t: '$35.3375', at: '15.60s', c: S.on('16.80s') ? C.green : C.text}} /> : null}
      {S.on('7.20s') && !S.on('14.12s') ? <Lb at="7.20s" d={4} x={LX + LW + 16} y={LY + 112} s={30} c={C.amber} wt={800} style={{textShadow: `0 0 14px ${rgba(C.amber, 0.6)}`}}>higher</Lb> : null}
      {S.on('16.80s') ? <Lb at="16.80s" x={LX + LW - 130} y={BUD - 46} s={30} c={C.green} wt={800}>under</Lb> : null}
      {/* the credit stack under the half-price ceiling */}
      <Svg>
        {S.on('9.92s') ? <g opacity={S.lin('9.92s', 10)}>
          <line x1={1300} y1={CEIL} x2={1860} y2={CEIL} stroke={C.amber} strokeWidth={3} strokeDasharray="12 8" />
          <Tx x={1300} y={CEIL - 16} s={28} c={C.amber} w={700} a="start">half of $38.125 = $19.06</Tx>
          <line x1={1340} y1={BASE} x2={1560} y2={BASE} stroke={C.slate} strokeWidth={4} />
        </g> : null}
        {[0, 1, 2].map(n => {
          const p = five(n);
          if (p <= 0) return null;
          const top = BASE - (n + 1) * 5 * PER;
          return (
            <g key={n} opacity={clamp01(p * 2)} transform={`translate(0,${(1 - p) * -120})`}>
              {[0, 1, 2, 3, 4].map(j => <rect key={j} x={SX - 50} y={top + j * PER + 1} width={100} height={PER - 3} rx={7} fill={rgba(C.amber, 0.3)} stroke={C.amber} strokeWidth={2} />)}
              <Tx x={SX + 70} y={top + 52} s={28} c={C.amber} w={700} a="start">{(n + 1) * 5}</Tx>
            </g>
          );
        })}
        {fourth > 0 ? <g opacity={fourth}>
          {[0, 1, 2, 3, 4].map(j => <rect key={j} x={SX - 50} y={BASE - 20 * PER + j * PER + 1} width={100} height={PER - 3} rx={7} fill="none" stroke={C.amber} strokeWidth={2} strokeDasharray="5 5" />)}
          <Tx x={SX + 70} y={BASE - 20 * PER + 70} s={26} c={C.amber} w={600} a="start">20 would exceed half</Tx>
        </g> : null}
      </Svg>
      <Lb at="13.08s" x={1300} y={BASE + 22} w={560} s={28} c={C.amber} wt={700} wrap>15 credits = $15 of value, costing $9</Lb>
      {/* the bot's answer, struck and rewritten */}
      <div style={{position: 'absolute', left: OX, top: 760}}>
        <Bubble who="bot" s={34}><span style={{position: 'relative', color: C.paper}}>No<span style={{position: 'absolute', left: -4, right: -4, top: '52%', height: 4, background: C.red, transform: `scaleX(${S.ease('18.04s', 10)})`, transformOrigin: 'left'}} /></span>, $35.40 is not enough.</Bubble>
      </div>
      <Lb at="20.56s" x={OX + 10} y={860} s={36} c={C.you} wt={700} it>yes, if you buy 15 credits</Lb>
      <Lb at="21.92s" x={0} y={950} w={1920} center s={36} c={C.paper} wt={700}>consistent with the policy, but not implied by it</Lb>
    </>
  );
};
