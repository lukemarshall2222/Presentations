// Scenes for section 13: Outro
import React from 'react';
import {C, MONO, FONT, rgba, useS, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Abs, txt, mono, lerp, cl01, Dots, Gauge, Domino, Track, trackPt, Car, Flag, Tally, Switch, stairPts, ringPts, mix, poly} from '../motifs';

const ROWS = [
  {c: C.violet, t: 'Recursion must end', d: 'recursive spec and proof functions need a decreases measure; in exec code it is a lint', at: 's1'},
  {c: C.slate, t: 'Fuel', d: 'the solver unfolds a definition only so far; reveal_with_fuel raises the budget', at: 's2'},
  {c: C.teal, t: 'Induction is recursion', d: 'a lemma that calls itself on something smaller proves a fact for every n', at: 's3'},
  {c: C.blue, t: 'Invariants', d: 'a loop is checked on its own: hold on entry, survive every lap, be enough at the exit', at: 's4'},
];
const RY0 = 236, RH = 132;

/** Animation S13-1: four recap rows, each with a callback; a forall touched in three places; the triangle counts down to zero. */
export const F37: React.FC = () => {
  const S = useS();
  const dim = S.on('s6') ? S.lin('s6', 8) : 0;
  const rowO = (k: string) => (S.on(k) ? S.lin(k, 10) : 0);
  // 1: ring unbends into a staircase; the puck lands
  const y1 = RY0;
  const X0 = 1180, TW = 56, RHs = 16;
  const stair = stairPts(X0, y1 + 30, 5, TW, RHs);
  const ring = ringPts(X0 + 2.5 * TW, y1 + 62, 150, 34, stair.length);
  const unbend = S.ease('2.6s', 36);
  const pts = mix(ring, stair, unbend);
  const pk = S.on('5.4s') ? Math.min(5, (S.f - S.at('5.4s')) / ((S.at('7.3s') - S.at('5.4s')) / 5)) : 0;
  const pki = Math.min(4, Math.floor(pk));
  const pkx = X0 + (pk >= 5 ? 5.3 : pki + 0.5) * TW, pky = pk >= 5 ? y1 + 30 + 5 * RHs + 26 : y1 + 30 + pki * RHs - 12;
  // 2: gauge
  const y2 = RY0 + RH;
  const fuel = 1 + 10 * S.ease('16.2s', 22);
  // 3: dominoes
  const y3 = RY0 + 2 * RH;
  // 4: track
  const y4 = RY0 + 3 * RH;
  const lap = S.on('29.7s') ? cl01((S.f - S.at('29.7s')) / (S.at('32.8s') - S.at('29.7s'))) : 0;
  const [cx4, cy4] = trackPt(1330, y4 + 64, 150, 40, lap);
  const tallies = ['29.7s', '31.2s', '32.8s'].filter(k => S.on(k)).length;
  // 5: forall
  const fo = rowO('s5');
  const spread = S.on('36.7s') ? S.ease('36.7s', 40) : 0;
  const CW = 84, CY = 900;
  const lit = S.on('41.2s') ? S.lin('41.2s', 8) : 0;
  const LIT = [0, 2, 5];
  // 6: the triangle loses its rows
  const gone = S.on('s6') ? Math.min(10, (S.f - S.at('s6')) / 1.8) : 0;
  const card = S.on('43.0s') ? S.ease('43.0s', 10) : 0;
  return (
    <>
      <div style={{opacity: 1 - 0.8 * dim - 0.14 * card}}>
        <H color={C.blue}>Four things to take away</H>
        {ROWS.map((r, i) => {
          const o = rowO(r.at);
          return o > 0 ? (
            <div key={i} style={{position: 'absolute', left: 100, top: RY0 + i * RH, width: 960, opacity: o * (S.on('s5') ? 0.75 : 1), transform: `translateX(${(1 - o) * -20}px)`}}>
              <div style={{position: 'absolute', left: 0, top: 8, width: 22, height: 22, borderRadius: 6, background: r.c}} />
              <div style={{position: 'absolute', left: 40, top: 0, ...txt(32, 800, C.text)}}>{r.t}</div>
              <div style={{position: 'absolute', left: 40, top: 48, width: 920, ...txt(24, 600, C.dim)}}>{r.d}</div>
            </div>
          ) : null;
        })}
        <Svg>
          {rowO('s1') > 0 ? (
            <g opacity={rowO('s1')}>
              <line x1={X0 - 20} y1={y1 + 30 + 5 * RHs + 40} x2={X0 + 6 * TW + 40} y2={y1 + 30 + 5 * RHs + 40} stroke={C.slate} strokeWidth={3} opacity={unbend} />
              <path d={poly(pts, unbend < 0.5)} fill="none" stroke={C.violet} strokeWidth={5} strokeLinejoin="round" />
              {S.on('5.4s') ? <circle cx={pkx} cy={pky} r={11} fill={C.gold} /> : null}
            </g>
          ) : null}
          {rowO('s2') > 0 ? <Gauge cx={1330} cy={y2 + 104} r={82} v={fuel} o={rowO('s2')} label="" /> : null}
          {rowO('s3') > 0 ? Array.from({length: 5}, (_, i) => {
            const a = S.on('22.3s') ? 62 * S.ease(S.at('22.3s') + i * 5, 8) : 0;
            return <Domino key={i} x={1180 + i * 60} y={y3 + 112} w={22} h={86} ang={i < 4 ? Math.min(a, 58) : a} c={C.teal} lit={a > 30 ? 1 : 0} o={rowO('s3')} />;
          }) : null}
          {rowO('s4') > 0 ? (
            <g opacity={rowO('s4')}>
              <Track cx={1330} cy={y4 + 64} rx={150} ry={40} lane={22} />
              <Flag x={1330} y={y4 + 24} h={44} color={C.blue} s={0.8} />
              <Car x={cx4} y={cy4} ang={0} color={C.blue} />
              <Tally x={1560} y={y4 + 40} n={tallies} cols={() => C.text} />
            </g>
          ) : null}
        </Svg>
        {rowO('s1') > 0 && S.on('9.6s') ? <Switch x={1560} y={y1 + 46} on={0} label="exec: lint" o={S.lin('9.6s', 10)} /> : null}
        {rowO('s2') > 0 ? <Abs x={1450} y={y2 + 60} o={rowO('s2')}><span style={mono(24, C.slate, 700)}>reveal_with_fuel</span></Abs> : null}
        {/* the forall */}
        {fo > 0 ? (
          <>
            <div style={{position: 'absolute', left: 100, top: 776, padding: '8px 18px', borderRadius: 10, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.1), opacity: fo, ...mono(26, C.text, 600)}}>
              <span style={{color: C.gold, fontWeight: 800}}>forall</span>|i: int| 0 &lt;= i &lt; iter.index() ==&gt; v[i] &gt; 0
            </div>
            {Array.from({length: 25}, (_, k) => k - 12).map(k => {
              const x = 960 + k * CW;
              if (Math.abs(x - 960) > spread * 1100) return null;
              const on = LIT.includes(k) ? lit : 0;
              return <div key={k} style={{position: 'absolute', left: x - CW / 2 + 2, top: CY, width: CW - 4, height: 60, boxSizing: 'border-box', borderRadius: 6, border: `2px solid ${on ? C.gold : C.slate}`, background: on ? rgba(C.gold, 0.35 * on) : rgba(C.slate, 0.1), opacity: fo, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(24, on ? C.text : C.dim, 700)}}>{k}</div>;
            })}
            {lit > 0 ? (
              <Svg>{LIT.map(k => <g key={k} opacity={lit}><line x1={960 + k * CW} y1={852} x2={960 + k * CW} y2={CY - 10} stroke={C.gold} strokeWidth={4} /><path d={`M${960 + k * CW - 9},${CY - 20} L${960 + k * CW},${CY - 4} L${960 + k * CW + 9},${CY - 20} Z`} fill={C.gold} /></g>)}</Svg>
            ) : null}
            {S.on('36.7s') ? <Abs x={1240} y={790} o={S.lin('36.7s', 10)}><span style={txt(24, 700, C.dim)}>infinitely many i; the solver uses</span><div style={txt(24, 700, C.gold)}>only those something points at</div></Abs> : null}
          </>
        ) : null}
        <Illus x={1600} y={160} t="callbacks" at="s1" />
      </div>
      {/* the countdown triangle and the end card */}
      {dim > 0 && card < 1 ? <Svg><Dots cx={960} y={330} n={10} r={13} gap={40} gone={gone} o={dim * (1 - card)} /></Svg> : null}
      {card > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 440, width: 1920, textAlign: 'center', opacity: card, transform: `scale(${lerp(0.94, 1, card)})`}}>
          <div style={{fontFamily: FONT, fontSize: 120, fontWeight: 800, color: C.text, letterSpacing: -2}}>Down to Zero</div>
        </div>
      ) : null}
      {void MONO}
    </>
  );
};
