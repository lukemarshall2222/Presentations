// Scenes for section 2: Dead units
import React from 'react';
import {speckle} from '@remotion/effects/speckle';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {X, M0, TRAJ, DATA, V2, toS, Pitch, Ctr, Cap, League, Jersey, lerp, clamp01, along, useFade, MF} from '../motifs';
import {PL, BOX} from './s0';

const lerp2 = (a: V2, b: V2, t: number): V2 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const CORNER: V2 = DATA.M0d[3];
const NEAR_PT: V2 = X[102]; // the data point nearest the corner (1.31, -2.67)

const FIXES: {t: string; at: string}[] = [
  {t: 'start at a data point', at: '25.92s'},
  {t: 'add units where needed', at: '29.2s'},
  {t: 'update more than the winner', at: '35.64s'},
  {t: 'a conscience', at: '39.52s'},
];

// ---------------------------------------------------------------- F10 A unit that never wins
export const F10: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const p = S.lin('6.88s', S.at('10.24s') - S.at('6.88s'));
  const paths = [0, 1, 2].map(i => TRAJ.map(ms => toS(PL, ms[i])));
  const heads = paths.map(ps => along(ps, p));
  // disc 4: runs on, then lands in the empty corner
  const runIn = S.ease('2.08s', 22), land = S.ease('4.16s', 18);
  const out: V2 = [4.2, -1.2];
  const d4 = lerp2(lerp2([5.6, -1.2], out, runIn), CORNER, land);
  const d4s = toS(PL, d4);
  // speckle window: 'dead' for about 2 s
  const sp0 = S.at('20.72s'), sp1 = sp0 + 60;
  const inFx = S.f >= sp0 && S.f < sp1;
  const eat = clamp01((S.f - sp0) / (sp1 - sp0));
  const dead = S.f >= sp1;
  const fillO = inFx ? 1 - eat : dead ? 0 : 1;
  const disc4 = (x: number, y: number) => (
    <svg width={110} height={110} style={{position: 'absolute', left: x, top: y}}>
      <circle cx={55} cy={55} r={26} fill={rgba(C.gold, fillO)} stroke={inFx || dead ? C.red : C.bg} strokeWidth={inFx || dead ? 5 : 3} strokeDasharray={dead ? '5 4' : undefined} />
      <text x={55} y={65} textAnchor="middle" fill={fillO > 0.5 ? C.bg : C.red} fontFamily={MONO} fontWeight={800} fontSize={28}>4</text>
    </svg>
  );
  // fix demos
  const g1 = S.ease('25.92s', 16), g1o = fade('25.92s', '29.2s');
  const g2o = fade('29.2s', '35.64s');
  const g3 = S.ease('35.64s', 40, 8), g3o = fade('35.64s', '39.52s');
  const pulled = lerp2(CORNER, [1.6, -2.2], g3);
  const lets = S.ease('43.2s', 14);
  const rowsIn = S.on('13.52s');
  return (
    <>
      <H color={C.red}>A unit that never wins</H>
      <Svg>
        <Pitch pl={PL} box={BOX} />
        {X.map((x, i) => { const q = toS(PL, x); return <circle key={i} cx={q[0]} cy={q[1]} r={5.5} fill={C.dim} opacity={0.6} />; })}
        {M0.map((m, i) => { const q = toS(PL, m); return <circle key={'o' + i} cx={q[0]} cy={q[1]} r={9} fill="none" stroke={C.gold} strokeWidth={2.5} opacity={p > 0 ? 0.5 : 0} />; })}
        {/* demo 1: a ghost of 4 snaps onto a nearby point */}
        {g1o > 0 ? (() => { const a = toS(PL, lerp2(CORNER, NEAR_PT, g1)); return <g opacity={g1o}><circle cx={a[0]} cy={a[1]} r={24} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="7 6" /><circle cx={a[0]} cy={a[1]} r={6} fill={C.gold} /></g>; })() : null}
        {/* demo 2: a new disc inside a group */}
        {g2o > 0 ? (() => { const a = toS(PL, [-2.0, 2.0]); const s = S.sp('29.2s', 4); return <g opacity={g2o} transform={`translate(${a[0]},${a[1]}) scale(${s})`}><circle r={24} fill={rgba(C.gold, 0.25)} stroke={C.gold} strokeWidth={3} strokeDasharray="7 6" /><text y={11} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={800} fontSize={32}>+</text></g>; })() : null}
        {/* demo 3: a neighbour's tether pulls the ghost in */}
        {g3o > 0 ? (() => { const a = toS(PL, pulled), b = heads[2]; return <g opacity={g3o}>
          <line x1={b[0]} y1={b[1]} x2={a[0]} y2={a[1]} stroke={C.green} strokeWidth={4} />
          <circle cx={a[0]} cy={a[1]} r={24} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="7 6" />
        </g>; })() : null}
        {heads.map((h, i) => <Ctr key={i} p={h} n={i + 1} r={24} ring={i === 2 && g3o > 0 ? C.green : undefined} />)}
      </Svg>
      {/* disc 4, eaten by speckle while it is declared dead */}
      {S.on('2.08s') ? (inFx ? (
        <Fx x={d4s[0] - 55} y={d4s[1] - 55} w={110} h={110} effects={[speckle({density: Math.min(0.92, 0.08 + 0.84 * eat), size: 6 + 4 * eat, randomness: 1})]}>
          {disc4(0, 0)}
        </Fx>
      ) : disc4(d4s[0] - 55, d4s[1] - 55)) : null}
      <Cap x={d4s[0] - 230} y={d4s[1] - 100} at={sp0} d={30} s={32} w={800} c={C.red}>dead unit</Cap>
      {/* the league table */}
      {rowsIn ? (
        <div style={{position: 'absolute', left: 1110 + (1 - S.sp('13.52s')) * 80, top: 240, opacity: Math.min(1, S.sp('13.52s') * 1.5)}}>
          <League x={0} y={0} w={460} title="league table" head={['unit', 'wins']} rh={52} rows={[0, 1, 2, 3].map(i => {
            const zero = i === 3 && S.on('17.68s');
            const hcap = i === 2 && S.on('39.52s');
            return {
              n: <><Jersey n={i + 1} size={36} c={i === 3 ? (zero ? C.red : C.gold) : C.gold} />{hcap ? <span style={{fontFamily: FONT, fontSize: 24, color: C.red, fontWeight: 700, opacity: S.lin('39.52s', 8, 6), marginLeft: 6}}>handicap</span> : null}</>,
              v: i === 3 ? (S.on('43.2s') ? <span style={{color: C.green}}>1 <span style={{fontFamily: FONT, fontSize: 24}}>first win</span></span> : zero ? '0 of 450' : '0') : String(DATA.winsd[i]),
              c: i === 3 && zero && !S.on('43.2s') ? C.red : C.text,
              o: i === 2 && S.on('43.2s') ? lerp(1, 0.45, lets) : 1,
              bg: zero && !S.on('43.2s') ? rgba(C.red, 0.12) : undefined,
            };
          })} />
          {/* the handicap weight drops onto row 3 */}
          {S.on('39.52s') ? (() => { const dr = S.ease('39.52s', 14); return (
            <div style={{position: 'absolute', left: 300, top: lerp(-60, 196, dr) , width: 60, height: 36, borderRadius: '10px 10px 4px 4px', background: C.slate, opacity: Math.min(1, dr * 2) * (1 - S.lin('43.2s', 10)), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 22, color: C.bg}}>kg</div>
          ); })() : null}
        </div>
      ) : null}
      {S.on('39.52s') ? <Illus x={1600} y={538} t="illustration" /> : null}
      {/* four fix cards */}
      <Cap x={1110} y={560} at="s1" s={30} w={800} c={C.text}>four standard fixes</Cap>
      {FIXES.map((fx, i) => {
        const k = i === 0 ? 's1' : fx.at;
        const on = S.on(fx.at);
        if (!S.on(i === 0 ? '25.92s' : fx.at)) return null;
        const s = S.sp(fx.at);
        return (
          <div key={i} style={{position: 'absolute', left: 1110, top: 610 + i * 92, width: 700, height: 78, opacity: Math.min(1, s * 1.5), transform: `translateX(${(1 - s) * 40}px)`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px', boxSizing: 'border-box', borderRadius: 16, background: C.panel2, border: `2px solid ${on ? C.green : C.line}`}}>
            <span style={{fontFamily: MF, fontSize: 28, fontWeight: 800, color: C.green}}>{i + 1}</span>
            <span style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text}}>{fx.t}</span>
            {void k}
          </div>
        );
      })}
    </>
  );
};
