// Section 4, function contracts: S4-1 (a play within a play), S4-2 (the closure's hands), S4-3 (the seating
// chart), S4-4 (the tunnel folds flat), S4-5 (pause: one card under two gels, colorCorrection), S4-6 (doors, footlights).
import React from 'react';
import {colorCorrection} from '@remotion/effects/color-correction';
import {C, FONT, MONO, rgba, useS, In, T, Ring, Svg, Arrow} from '../kit';
import {CodeCard, CBMC, Stamp, Padlock, Ln, Mark, Contract, TimeChip} from '../kani';
import {Fx, Illus} from '../fx';
import {Slip, ZChip, Out, Cap, Cloud, Ask, Lbl, Tick, TicketStub, mix, bell, cl01} from '../motifs';
type K = string | number;

const lineMid = (y: number, s: number, i: number, title = false) => y + (title ? s * 0.72 + s * 0.68 + 2 : 0) + s * 0.5 + s * 1.45 * i + s * 0.725;
const GCD_BODY = [
  'fn gcd(mut max: u8, mut min: u8) -> u8 {',
  '    if min > max {',
  '        std::mem::swap(&mut max, &mut min);',
  '    }',
  '',
  '    let rest = max % min;',
  '    if rest == 0 { min } else { gcd(min, rest) }',
  '}',
];
const SIMPLIFY = ['fn simplify(num: u8, den: u8) -> (u8, u8) {', '    let g = gcd(num, den);', '    (num / g, den / g)', '}'];
const CALLS = ['gcd(233, 144)', 'gcd(144, 89)', 'gcd(89, 55)', 'gcd(55, 34)', 'gcd(34, 21)', 'gcd(21, 13)', 'gcd(13, 8)', 'gcd(8, 5)', 'gcd(5, 3)', 'gcd(3, 2)', 'gcd(2, 1)'];
const REQ = [{t: 'min != 0 && max != 0'}];
const ENS = [{t: '|result| *result != 0'}, {t: '  && max % *result == 0'}, {t: '  && min % *result == 0'}];

/** The play within a play: nested proscenium arches, one per call. n: how many are open (0..11, fractional).
    fold: 0..1, arches fold flat innermost first. */
const Tunnel: React.FC<{x: number; y: number; w: number; h: number; n: number; fold?: number; labels?: boolean; o?: number}> = ({x, y, w, h, n, fold = 0, labels = true, o = 1}) => {
  const k0 = 0.86;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h, width: w, height: h, opacity: o}}>
      <svg width={w} height={h + 10} style={{overflow: 'visible'}}>
        {CALLS.map((c, k) => {
          const vis = cl01(n - k);
          if (vis <= 0) return null;
          const sc = Math.pow(k0, k);
          const fk = cl01(fold * 13 - (10 - k)); // innermost folds first
          const aw = w * sc, ah = h * sc * (1 - fk);
          const ax = (w - aw) / 2, ay = h - ah;
          const r = aw / 2;
          const col = k === 0 ? C.slate : `rgba(154,163,181,${0.95 - k * 0.05})`;
          return (
            <g key={k} opacity={vis * (1 - fk * 0.6)}>
              <path d={`M${ax},${h} L${ax},${ay + Math.min(r, ah) * 0.5} Q${ax},${ay} ${ax + aw * 0.18},${ay} L${ax + aw * 0.82},${ay} Q${ax + aw},${ay} ${ax + aw},${ay + Math.min(r, ah) * 0.5} L${ax + aw},${h}`} fill={k === 0 ? rgba(C.blue, 0.04) : 'none'} stroke={col} strokeWidth={Math.max(2, 7 * sc)} />
              {labels && k < 4 && ah > 40 ? <text x={w / 2} y={ay + 34 * sc + 6} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30 * sc} fill={C.blue}>{c}</text> : null}
            </g>
          );
        })}
        {n >= 11 && fold < 0.2 ? <text x={w / 2} y={h - h * Math.pow(k0, 10) * 0.35} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={28} fill={C.green}>1</text> : null}
      </svg>
    </div>
  );
};

/** Three time bars: no bound, unwind(14), stub_verified. */
const TimeBars: React.FC<{x: number; y: number; s?: number; b1: number; b2: number; b3: number; lab1?: number; lab2?: number; lab3?: number; hi2?: number; o?: number}> = ({x, y, b1, b2, b3, lab1 = 0, lab2 = 0, lab3 = 0, hi2 = 0, o = 1}) => {
  // each row: its name above (24 px mono), the bar under it (labels never scale below 24 px)
  const W = 700, rh = 76;
  const rows = [
    {name: 'no bound', c: C.slate, p: b1, full: W * (0.6 + 0.4 * b1), lab: 'still unrolling after 2 minutes', lp: lab1, open: true},
    {name: '#[kani::unwind(14)]', c: C.gold, p: b2, full: W * 0.55, lab: 'about 4 s', lp: lab2},
    {name: '#[kani::stub_verified(gcd)]', c: C.green, p: b3, full: W * 0.02, lab: 'about 0.1 s', lp: lab3},
  ];
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
      {rows.map((r, i) => (i === 2 && r.p === 0 && r.lp === 0 ? null : (
        <div key={i} style={{position: 'absolute', left: 0, top: i * rh}}>
          <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: r.c, whiteSpace: 'nowrap', lineHeight: 1.2}}>{r.name}</div>
          <div style={{position: 'relative', marginTop: 4, width: W, height: 34, borderRadius: 8, border: `2px solid ${rgba(C.line, 1)}`, boxSizing: 'border-box'}}>
            <div style={{position: 'absolute', left: 0, top: 0, height: '100%', width: Math.max(r.p > 0 ? 6 : 0, r.full * r.p), borderRadius: 6, background: r.open ? `linear-gradient(90deg, ${rgba(r.c, 0.8)}, ${rgba(r.c, 0.8)} 85%, transparent)` : rgba(r.c, 0.85), boxShadow: i === 1 && hi2 ? `0 0 ${20 * hi2}px ${C.gold}` : undefined}} />
            {r.lp > 0 ? <div style={{position: 'absolute', left: (i === 0 ? 20 : r.full + 16), top: 0, height: '100%', display: 'flex', alignItems: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: i === 0 ? C.bg : C.text, whiteSpace: 'nowrap', opacity: r.lp}}>{r.lab}</div> : null}
          </div>
        </div>
      )))}
    </div>
  );
};

// ---------------------------------------------------------------- S4-1 · Every caller pays
export const F10: React.FC = () => {
  const S = useS();
  const lines: Ln[] = [...GCD_BODY.map(t => ({t, m: 'c' as const})), {t: ''}, ...SIMPLIFY.map(t => ({t, m: 'c' as const}))];
  const n = S.on('21.04s') ? 1 + 10 * S.lin('21.04s', 70) : S.on('15.84s') ? S.lin('15.84s', 10) : 0;
  const copies = S.ease('25.84s', 20);
  const grow = S.on('30.16s') ? cl01((S.f - S.at('30.16s')) / 120) : 0;
  return (
    <>
      <CodeCard x={100} y={150} w={860} s={25} gut lines={lines} hl={[{at: '6.64s', a: 7, b: 7, c: C.blue, until: '10.28s'}, {at: '10.28s', a: 10, b: 13, c: C.blue, until: 's1'}]} marks={[{at: '6.64s', line: 7, a: 32, b: 46, c: C.blue}]} />
      <Illus x={720} y={668} at="10.28s" t="for example" />
      <In at="10.28s" x={120} y={655} from="fade">
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <span style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.text}}>12/18</span>
          <span style={{fontFamily: FONT, fontSize: 34, color: C.dim}}>⇒</span>
          <span style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.text}}>2/3</span>
          <span style={{fontFamily: FONT, fontSize: 24, color: C.dim}}>divide by gcd = 6</span>
        </div>
      </In>
      {/* faint copies of the whole tunnel, one per pair */}
      {copies > 0 ? [3, 2, 1].map(c => <Tunnel key={c} x={1270 + c * 46 * copies} y={760 - c * 34 * copies} w={560} h={540} n={11} labels={false} o={0.18 * copies} />) : null}
      {n > 0 ? <Tunnel x={1270} y={760} w={560} h={540} n={n} /> : null}
      <Illus x={990} y={180} at="15.84s" />
      {/* the call list beside the tunnel */}
      {CALLS.map((c, k) => S.on(k === 0 ? '15.84s' : '21.04s', k === 0 ? 0 : k * 7) ? (
        <div key={k} style={{position: 'absolute', left: 1610, top: 225 + k * 40, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: rgba(C.blue, 1 - k * 0.04), opacity: S.lin(k === 0 ? '15.84s' : '21.04s', 6, k === 0 ? 0 : k * 7), whiteSpace: 'nowrap'}}>{'  '.repeat(0)}{c}</div>
      ) : null)}
      {S.on('21.04s', 77) ? <div style={{position: 'absolute', left: 1610, top: 225 + 11 * 40, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.green, opacity: S.lin('21.04s', 8, 77)}}>= 1 · eleven deep</div> : null}
      {S.on('25.84s') ? <Lbl x={990} y={800} at="25.84s" s={26} c={C.dim} it>…and one tunnel for every pair</Lbl> : null}
      {/* the caller's time bars */}
      {S.on('s2') ? <TimeBars x={100} y={800} o={S.lin('s2', 12)} b1={grow} b2={S.ease('35.64s', 24)} b3={0} lab1={S.lin('31.60s', 10)} lab2={S.lin('37.44s', 10)} /> : null}
      {S.on('39.04s') ? [0, 1].map(i => (
        <div key={i} style={{position: 'absolute', left: 1000 + i * 300, top: 850, opacity: S.lin('39.04s', 12, i * 8), display: 'flex', alignItems: 'flex-end', gap: 12}}>
          <div style={{position: 'relative', width: 100, height: 100}}><Tunnel x={50} y={100} w={100} h={100} n={11} labels={false} /></div>
          <span style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.blue}}>caller_{i + 2}()</span>
        </div>
      )) : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-2 · The contract
export const F11: React.FC = () => {
  const S = useS();
  const s = 24, X = 100, Y = 150;
  const lines: Ln[] = [
    {t: '#[kani::requires(min != 0 && max != 0)]', m: 'k', at: '8.24s', c: C.violet},
    {t: '#[kani::ensures(|result| *result != 0 && max % *result == 0 && min % *result == 0)]', m: 'k', at: '12.16s', c: C.violet},
    {t: '#[kani::recursion]', m: 'h', at: '35.84s'},
    ...GCD_BODY.map((t, i) => ({t, m: 'c' as const, dim: i > 0 && i < 7 ? 0 : undefined})),
  ];
  // line heights shift as attributes type in
  const f = [S.ease('8.24s', 12), S.ease('12.16s', 12), S.ease('35.84s', 12)];
  const lh = s * 1.45, top = Y + s * 0.5;
  const ly = (i: number) => top + lh * (Math.min(i, 3) > 0 ? f.slice(0, Math.min(i, 3)).reduce((a, b) => a + b, 0) : 0) + lh * Math.max(0, i - 3) + lh / 2;
  const cw = s * 0.6, padL = s * 1.1;
  const cx = (col: number) => X + padL + col * cw;
  const card = S.ease('22.64s', 20);
  const hands = S.ease('18.08s', 16) * (1 - card);
  const chip = S.ease('19.68s', 20);
  const HX = 1610, HY = 330;
  const zero = S.ease('44.08s', 20);
  return (
    <>
      <CodeCard x={X} y={Y} w={1290} s={s} gut lines={lines} />
      {/* the border round the body: callers will not see past it */}
      {S.on('5.44s') ? <div style={{position: 'absolute', left: X + 14, top: ly(4) - lh / 2 - 4, width: 760, height: lh * 6 + 8, border: `3px solid ${rgba(C.blue, 0.8)}`, borderRadius: 10, opacity: S.lin('5.44s', 12), clipPath: `inset(0 ${100 - 100 * S.ease('5.44s', 18)}% 0 0)`}} /> : null}
      <Lbl x={X + 790} y={ly(5)} at="5.44s" s={24} c={C.dim} it>callers don't look inside</Lbl>
      {/* the closure's bars open like hands; the result chip settles between them */}
      {hands > 0 ? (
        <div style={{position: 'absolute', left: HX - 160, top: HY - 120, width: 320, height: 240, opacity: hands}}>
          <div style={{position: 'absolute', left: 60, top: 20, width: 16, height: 200, borderRadius: 8, background: C.violet, transform: `rotate(${-22 * S.ease('18.08s', 16)}deg)`, transformOrigin: 'bottom'}} />
          <div style={{position: 'absolute', left: 244, top: 20, width: 16, height: 200, borderRadius: 8, background: C.violet, transform: `rotate(${22 * S.ease('18.08s', 16)}deg)`, transformOrigin: 'bottom'}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 236, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.violet}}>|result|</div>
        </div>
      ) : null}
      {S.on('19.68s') && card < 1 ? (
        <div style={{position: 'absolute', left: mix(cx(36), HX - 60, chip), top: mix(ly(3) - 18, HY + 40, chip), opacity: 1 - card, padding: '6px 16px', borderRadius: 999, background: rgba(C.violet, 0.3), border: `2px solid ${C.violet}`, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text}}>result</div>
      ) : null}
      <Svg>
        {S.on('21.04s') && card < 1 ? (
          <g opacity={1 - card}>
            {[11, 24].map((c0, k) => <rect key={k} x={cx(c0)} y={ly(3) + s * 0.55} width={cw * 3 * S.ease('21.04s', 10, k * 4)} height={4} rx={2} fill={C.violet} />)}
          </g>
        ) : null}
        {/* gcd calls itself */}
        <Arrow x1={X + 6} y1={ly(9)} x2={X + 6} y2={ly(3)} at="32.16s" color={C.teal} w={4} bend={-50} />
      </Svg>
      <Lbl x={X + 420} y={ly(2) - 16} at="35.84s" d={6} s={24} c={C.teal}>needed because gcd calls itself</Lbl>
      {/* the card, clipped to gcd's box */}
      {S.on('22.64s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: card, transform: `translateY(${(1 - card) * 40}px)`}}>
          <Contract x={1150} y={650} w={600} s={24} sig="gcd" req={REQ} ens={ENS} litTop={S.on('40.32s') ? '40.32s' : '23.72s'} litBot="26.16s"
            topLabel={S.on('23.72s') ? 'what callers must promise' : ' '} botLabel={S.on('26.16s') ? 'what gcd promises back' : ' '} />
          <div style={{position: 'absolute', left: 1130, top: 638, width: 40, height: 24, borderRadius: 6, background: C.slate}} />
        </div>
      ) : null}
      {S.on('41.92s') ? <Lbl x={1150} y={598} at="41.92s" s={26} c={C.gold}>inside gcd's own check: like assume</Lbl> : null}
      {/* inside gcd's own check: two clouds, the zeros fall away */}
      <Cloud x={150} y={640} w={380} h={240} at="40.32s" seed="mx" items={['0', '233', '12', '7', '144', '255', '1', '90']} hide={i => (i === 0 ? zero : 0)} label="max" />
      <Cloud x={600} y={640} w={380} h={240} at="40.32s" seed="mn" items={['0', '18', '3', '89', '200', '5', '64', '2']} hide={i => (i === 0 ? zero : 0)} label="min" />
      {S.on('44.08s') ? [0, 1].map(i => <div key={i} style={{position: 'absolute', left: [150, 600][i] + 380 * [0.15 + 0.7 * 0.5][0] - 20, top: 700 + 300 * zero * zero, opacity: 1 - zero, fontFamily: MONO, fontSize: 32, fontWeight: 800, color: C.red}}>0</div>) : null}
      <Mark x={cx(26)} y={ly(8) - 22} s={44} kind="ok" at="46.32s" label="no divide by zero" />
    </>
  );
};

// ---------------------------------------------------------------- S4-3 · Checking the contract
export const F12: React.FC = () => {
  const S = useS();
  const N = 16, P = 34, CX = 1170, CY = 270;
  const rope = S.on('s3') ? S.ease('34.88s', 16) : S.on('28.88s') ? 1 - S.ease('28.88s', 14) : S.ease('13.80s', 16);
  const sweep = S.on('18.40s') ? cl01((S.f - S.at('18.40s')) / 45) : 0;
  const tick = S.on('20.08s');
  const red = S.on('29.92s') && !S.on('34.88s');
  const failed = S.on('32.16s') && !S.on('35.76s');
  return (
    <>
      <CodeCard x={100} y={160} w={780} s={26} gut lines={[
        {t: '#[kani::proof_for_contract(gcd)]', m: 'h', at: '2.88s'},
        {t: 'fn check_gcd() {', m: 'h', at: '2.88s'},
        {t: '    let max: u8 = kani::any();', m: 'k', at: '8.96s'},
        {t: '    let min: u8 = kani::any();', m: 'k', at: '8.96s'},
        {t: '    gcd(max, min);', m: 'h', at: '10.56s'},
        {t: '}', m: 'h', at: '2.88s'},
      ]} />
      <div style={{position: 'absolute', left: 0, top: 0, filter: S.on('12.48s') ? `drop-shadow(0 0 ${24 * bell(S.lin('12.48s', 24))}px ${C.violet})` : undefined}}>
        <Contract x={100} y={460} w={640} s={24} sig="gcd" req={REQ} ens={ENS} topLabel="requires" botLabel="ensures" />
      </div>
      {S.on('27.12s') && !S.on('34.88s') ? <div style={{position: 'absolute', left: 120, top: 542, width: 600 * S.ease('27.12s', 10), height: 5, background: C.red, borderRadius: 3}} /> : null}
      {/* the seating chart */}
      {S.on('s1') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('s1', 12)}}>
          <div style={{position: 'absolute', left: CX, top: CY - 58, width: N * P, height: 30, borderRadius: '0 0 30px 30px', background: rgba(C.slate, 0.25), border: `2px solid ${C.slate}`, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, textAlign: 'center', lineHeight: '28px', letterSpacing: 3}}>STAGE</div>
          <div style={{position: 'absolute', left: CX, top: CY - 94, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.violet}}>min →</div>
          <div style={{position: 'absolute', left: CX - 80, top: CY + 10, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.violet, writingMode: 'vertical-rl'}}>max →</div>
          <svg style={{position: 'absolute', left: CX, top: CY}} width={N * P} height={N * P}>
            {Array.from({length: N * N}, (_, q) => {
              const r = Math.floor(q / N), c = q % N;
              const roped = r === 0 || c === 0;
              const lit = !roped && (r + c) / (2 * N) < sweep;
              const isRed = red && c === 0 && r === 9;
              const col = isRed ? C.red : lit ? C.green : roped ? rgba(C.gold, 0.25) : rgba(C.slate, 0.35);
              return (
                <g key={q}>
                  <rect x={c * P + 4} y={r * P + 4} width={P - 8} height={P - 8} rx={6} fill={isRed ? C.red : lit ? rgba(C.green, 0.3) : 'none'} stroke={col} strokeWidth={2} />
                  {lit && tick ? <path d={`M${c * P + 10},${r * P + 17} l5,5 l9,-10`} stroke={C.green} strokeWidth={2.5} fill="none" /> : null}
                </g>
              );
            })}
            {/* the gold velvet rope round row 0 and column 0 */}
            {rope > 0 ? <path d={`M${N * P},${P + 1} L${P + 1},${P + 1} L${P + 1},${N * P}`} fill="none" stroke={C.gold} strokeWidth={6} strokeLinecap="round" strokeDasharray={2 * N * P} strokeDashoffset={2 * N * P * (1 - rope)} /> : null}
          </svg>
          <div style={{position: 'absolute', left: CX + 30, top: CY + N * P + 14, fontFamily: FONT, fontSize: 24, color: C.dim, whiteSpace: 'nowrap'}}>256 × 256 pairs, drawn 16 × 16</div>
        </div>
      ) : null}
      <Illus x={1660} y={180} at="s1" />
      <Lbl x={CX + N * P + 20} y={CY + 6} at="13.80s" out="28.88s" s={24} c={C.gold}>zeros roped off</Lbl>
      <Out x={CX - 70} y={CY + N * P + 60} w={680} s={22} at="22.08s" out="32.16s" rows={[{t: ' ** 0 of 346 failed (5 unreachable)'}]} />
      <Stamp x={CX - 60} y={CY + N * P + 132} ok at="22.08s" d={6} s={28} out="32.16s" />
      <Stamp x={CX - 60} y={CY + N * P + 132} ok={false} at="32.16s" s={28} out="35.76s" />
      <Stamp x={CX - 60} y={CY + N * P + 132} ok at="35.76s" s={28} />
      <TimeChip x={CX + 440} y={CY + N * P + 136} t="about 12 s" at="25.68s" s={26} />
      {failed ? <Out x={86} y={780} w={1074} s={22} at="32.16s" border={rgba(C.red, 0.6)} rows={[
        {t: 'Check 85: gcd::{closure#0}::{closure#1}::{closure#1}.assertion.1'},
        {t: '     - Status: FAILURE'},
        {t: '     - Description: "attempt to calculate the remainder with a divisor of zero"'},
      ]} /> : null}
      <Cap at="40.16s" y={900} x={100} w={840} s={32} left>the body, checked against the card, for every pair, once</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S4-4 · The swap: stub_verified
const CALLER: Ln[] = [
  {t: '#[kani::proof]', m: 'h'},
  {t: '#[kani::stub_verified(gcd)]', m: 'h', at: '11.28s'},
  {t: 'fn check_simplify() {', m: 'h'},
  {t: '    let num: u8 = kani::any();', m: 'k'},
  {t: '    let den: u8 = kani::any();', m: 'k'},
  {t: '    kani::assume(num != 0 && den != 0);', m: 'h'},
  {t: '    let (n, d) = simplify(num, den);', m: 'h'},
  {t: '    assert!(n != 0 && d != 0);', m: 'h'},
  {t: '}', m: 'h'},
];
export const F13: React.FC = () => {
  const S = useS();
  const fold = S.ease('22.72s', 50);
  const cardIn = S.ease('22.72s', 16, 46);
  return (
    <>
      <CodeCard x={100} y={160} w={820} s={26} gut lines={CALLER} hl={[{at: '3.68s', a: 7, b: 7, c: C.teal, until: 's1'}, {at: '11.28s', a: 2, b: 2, c: C.teal, until: 's2'}]} />
      <In at="s1" d={10} x={100} y={590} w={820} from="fade">
        <div style={{boxSizing: 'border-box', borderRadius: 12, background: '#0b0c10', border: `2px solid ${C.line}`, padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap'}}>
          <span style={{fontFamily: MONO, fontSize: 24, color: C.text}}><span style={{color: C.green}}>$ </span>kani c05_stub_verified.rs</span>
          {S.on('16.88s') ? <ZChip t="-Z function-contracts" s={24} /> : null}
          {S.on('19.20s') ? <ZChip t="-Z stubbing" s={24} /> : null}
        </div>
      </In>
      {/* the tunnel stands again behind gcd, then folds flat into the card */}
      {S.on('9.28s') && fold < 1 ? <Tunnel x={1370} y={640} w={480} h={460} n={11 * S.lin('9.28s', 20)} fold={fold} /> : null}
      {S.on('9.28s') && !S.on('22.72s', 30) ? <Lbl x={1130} y={660} at="9.28s" s={24} c={C.dim} it>gcd inside simplify: every call unrolled</Lbl> : null}
      <Illus x={1660} y={960} at="9.28s" />
      {cardIn > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: cardIn, transform: `perspective(1400px) rotateX(${(1 - cardIn) * 70}deg)`, transformOrigin: '1370px 640px'}}>
          <Contract x={1080} y={200} w={580} s={24} sig="gcd" req={REQ} ens={ENS} topLabel="requires" botLabel="ensures" />
        </div>
      ) : null}
      <TicketStub x={1390} y={140} at="38.80s" s={22} />
      <Slip x={1000} y={490} w={820} at="25.12s" s={24}>  - Verified stub: c05_stub_verified::gcd</Slip>
      <Out x={1000} y={620} w={560} s={22} at="28.00s" rows={[{t: ' ** 0 of 231 failed (8 unreachable)'}]} />
      <Stamp x={1010} y={700} ok at="28.00s" d={6} s={28} />
      {S.on('s3') ? <TimeBars x={100} y={740} o={S.lin('s3', 12)} b1={1} b2={1} b3={S.ease('29.68s', 14)} lab1={1} lab2={1} lab3={S.lin('29.68s', 10)} hi2={S.on('32.00s') ? 0.4 + 0.6 * bell(S.lin('32.00s', 30)) : 0} /> : null}
      <Cap at="41.92s" x={1000} w={820} y={810} s={32} c={C.gold}>the receipt: its proof_for_contract harness. It must exist.</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S4-5 · Pause: forget the assume
const NO_ASSUME: Ln[] = [
  {t: '#[kani::proof]', m: 'h'},
  {t: '#[kani::stub_verified(gcd)]', m: 'h'},
  {t: 'fn check_simplify_no_assume() {', m: 'h'},
  {t: '    let num: u8 = kani::any();', m: 'k'},
  {t: '    let den: u8 = kani::any();', m: 'k'},
  {t: '    kani::assume(num != 0 && den != 0);', m: 'h', out: '4.72s'},
  {t: '    let (n, d) = simplify(num, den);', m: 'h'},
  {t: '    assert!(n != 0 && d != 0);', m: 'h'},
  {t: '}', m: 'h'},
];
export const F14: React.FC = () => {
  const S = useS();
  // the two gels: warm inside gcd's own proof, cold at the call, neutral by "sound"
  const warm = S.ease('35.33s', 30) * (1 - S.ease('39.65s', 20));
  const cold = S.ease('39.65s', 20) * (1 - S.ease('42.40s', 50));
  const temp = Math.max(-1, Math.min(1, 0.8 * warm - 0.8 * cold));
  const fxOn = S.on('35.33s') && !S.on('42.40s', 52);
  const inside = S.on('35.33s') && !S.on('39.65s');
  const sw = S.ease('25.53s', 24);
  const cardAng = 180 * sw;
  const CX = 1100, CY = 380;
  return (
    <>
      <Fx x={0} y={0} w={1920} h={1080} effects={fxOn ? [colorCorrection({temperature: temp})] : []}>
        <div style={{position: 'absolute', inset: 0, opacity: inside ? 1 - S.lin('35.33s', 10) : S.on('39.65s') ? S.lin('39.65s', 10) : 1}}>
          <CodeCard x={100} y={160} w={820} s={26} gut lines={NO_ASSUME} marks={[{at: '4.72s', line: 6, a: 4, b: 39, c: C.red}]} />
        </div>
        {inside ? (
          <div style={{position: 'absolute', inset: 0, opacity: S.lin('35.33s', 10)}}>
            <CodeCard x={100} y={160} w={820} s={26} gut title="inside gcd's own proof" lines={[
              {t: '#[kani::proof_for_contract(gcd)]', m: 'h'},
              {t: 'fn check_gcd() {', m: 'h'},
              {t: '    let max: u8 = kani::any();', m: 'k'},
              {t: '    let min: u8 = kani::any();', m: 'k'},
              {t: '    gcd(max, min);', m: 'h'},
              {t: '}', m: 'h'},
            ]} />
          </div>
        ) : null}
        <Ask at="11.12s" out="s2" x={100} y={620} w={820}>What does Kani report now?</Ask>
        {/* the card, swinging round on its clip to face the caller */}
        <div style={{position: 'absolute', left: CX - 20, top: CY - 14, width: 40, height: 28, borderRadius: 6, background: C.slate, zIndex: 2}} />
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `perspective(1600px) rotateY(${cardAng > 90 ? cardAng - 180 : cardAng}deg)`, transformOrigin: `${CX}px ${CY}px`}}>
          <Contract x={CX} y={CY} w={640} s={24} sig="gcd" req={REQ} ens={ENS} litTop={S.on('19.01s') ? '19.01s' : undefined}
            topLabel={S.on('35.33s') ? (S.on('39.65s') ? 'checked here' : 'assumed here') : S.on('32.33s') ? 'caller must show' : 'requires'}
            botLabel={S.on('28.77s') ? 'caller may assume' : 'ensures'} />
        </div>
        <TicketStub x={CX + 290} y={CY - 52} at={0} glint="8.48s" s={22} rot={4} />
        {S.on('32.33s') && !S.on('35.33s') ? (
          <div style={{position: 'absolute', left: mix(900, CX - 70, S.ease('32.33s', 14)) - 16 * bell(S.lin('32.33s', 20, 14)), top: CY + 60, fontFamily: MONO, fontSize: 48, fontWeight: 800, color: C.red}}>0</div>
        ) : null}
        <Lbl x={CX} y={CY + 400} at="35.33s" out="39.65s" s={30} c={C.gold}>inside gcd's own proof: the requires is assumed</Lbl>
        <Lbl x={CX} y={CY + 400} at="39.65s" s={30} c={C.teal}>at every call: the requires is checked</Lbl>
        {/* the answer */}
        <Stamp x={100} y={640} ok={false} at="s2" s={30} out="35.33s" />
        <Out x={100} y={730} w={820} s={22} at="17.73s" out="35.33s" rows={[
          {t: 'Check 13: gcd::{closure#1}.assertion.1'},
          {t: '     - Status: FAILURE'},
          {t: '     - Description: "min != 0 && max != 0"', hl: '19.01s'},
          {t: '…'},
          {t: ' ** 1 of 231 failed (8 unreachable)'},
        ]} />
        <Svg>{S.on('19.01s') && !S.on('25.53s') ? <Arrow x1={720} y1={835} x2={CX - 6} y2={CY + 120} at="19.01s" color={C.red} w={3} bend={-40} /> : null}</Svg>
        <Cap at="42.40s" y={940} s={32}>the price of the stand-in, and what makes it sound</Cap>
      </Fx>
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- S4-6 · Two kinds of stand-in
const Door: React.FC<{x: number; y: number; plate: React.ReactNode; plateAt: K; children?: React.ReactNode}> = ({x, y, plate, plateAt, children}) => {
  const S = useS();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 560, height: 620}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: '12px 12px 0 0', background: 'linear-gradient(180deg, #3a3026, #2c241c)', border: '6px solid #5a4330', boxSizing: 'border-box'}} />
      {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: 60, top: 230 + i * 190, width: 440, height: 160, border: '3px solid #4a3a2c', borderRadius: 8}} />)}
      <div style={{position: 'absolute', left: 470, top: 360, width: 30, height: 30, borderRadius: 15, background: '#c9a35a'}} />
      <div style={{position: 'absolute', left: 40, top: 50, width: 480, height: 140, borderRadius: 10, background: '#efe7d4', border: '4px solid #b5a988', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{opacity: S.lin(plateAt, 12), fontFamily: MONO, fontSize: 27, fontWeight: 700, color: '#2a2520', whiteSpace: 'nowrap'}}>{S.on(plateAt) ? plate : null}</div>
      </div>
      {children}
    </div>
  );
};
export const F15: React.FC = () => {
  const S = useS();
  const back = S.ease('s3', 24);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - back, transform: `translateY(${-160 * back}px) scale(${1 - 0.3 * back})`, transformOrigin: '50% 0'}}>
        <Door x={260} y={200} plate="#[kani::stub(f, g)]" plateAt="3.92s">
          {S.on('6.88s') ? <div style={{position: 'absolute', left: 240, top: 210, width: 80, height: 80, borderRadius: 40, border: `3px dashed ${C.dim}`, opacity: S.lin('6.88s', 10)}} /> : null}
          {S.on('8.32s') ? <div style={{position: 'absolute', left: 462, top: 400 - 30 * (1 - S.ease('8.32s', 14)), opacity: S.lin('8.32s', 10)}}><Padlock x={0} y={0} s={46} /></div> : null}
          <Lbl x={260} y={470} at="8.32s" s={30} c={C.orange}>you vouch for it</Lbl>
          <Lbl x={240} y={300} at="6.88s" s={24} c={C.dim} it>nothing checks it</Lbl>
        </Door>
        <Door x={1100} y={200} plate="#[kani::stub_verified(f)]" plateAt="10.16s">
          <TicketStub x={80} y={380} at="13.20s" s={22} rot={-4} />
          <Tick x={90} y={240} at="15.04s" c={C.teal} />
          <Lbl x={150} y={240} at="15.04s" s={26} c={C.teal} w={330}>checked once, for every input it allows</Lbl>
        </Door>
      </div>
      {S.on('s3') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('s3', 14, 10)}}>
          {/* the stage: the function and its card */}
          <div style={{position: 'absolute', left: 100, top: 160, width: 1720, height: 420, background: `linear-gradient(180deg, #1c1f26, #23262e)`, borderRadius: 8}} />
          <div style={{position: 'absolute', left: 140, top: 180, fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 3, color: C.dim}}>STAGE</div>
          <div style={{position: 'absolute', left: 260, top: 290, width: 300, height: 140, borderRadius: 16, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.blue}}>fn gcd</div>
          <Contract x={620} y={230} w={560} s={24} sig="gcd" req={REQ} ens={ENS} topLabel="requires" botLabel="ensures" />
          {/* the footlights */}
          <div style={{position: 'absolute', left: 100, top: 590, width: 1720, height: 16, background: '#2c2f38', borderRadius: 8}} />
          {Array.from({length: 22}, (_, i) => <div key={i} style={{position: 'absolute', left: 130 + i * 78, top: 584, width: 30, height: 20, borderRadius: '15px 15px 4px 4px', background: '#ffe9b0', boxShadow: '0 -10px 30px rgba(255,220,150,0.5)', opacity: S.lin('s3', 4, 10 + i)}} />)}
          <div style={{position: 'absolute', left: 140, top: 640, fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 3, color: C.dim}}>HOUSE</div>
          <CodeCard x={260} y={680} w={720} s={24} gut lines={[{t: '#[kani::stub_verified(gcd)]', m: 'h'}, {t: 'fn check_simplify() { … simplify(num, den) … }', m: 'h'}]} title="the caller's harness" />
          {S.on('25.20s') ? (
            <In at="25.20s" x={1060} y={700} from="pop">
              <div style={{padding: '14px 24px', borderRadius: 14, border: `3px solid ${C.red}`, background: rgba(C.red, 0.16)}}>
                <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.red}}>requires ✗ at a call</div>
                <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text}}>bug in the caller</div>
              </div>
            </In>
          ) : null}
          {S.on('29.68s') ? (
            <In at="29.68s" x={1240} y={330} from="pop">
              <div style={{padding: '14px 24px', borderRadius: 14, border: `3px solid ${C.red}`, background: rgba(C.red, 0.16)}}>
                <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.red}}>ensures ✗ in check_gcd</div>
                <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text}}>bug in the function</div>
              </div>
            </In>
          ) : null}
          <Illus x={1660} y={110} />
        </div>
      ) : null}
    </>
  );
};
void T; void CBMC; void Mark; void Slip; void lineMid; void Tick;
