// Close (S1101 to S1103).
import React from 'react';
import rough from 'roughjs';
import {C, FONT, MONO, HAND, H, Svg, rgba, rnd, useS, Ring} from '../kit';
import {Illus} from '../fx';
import {V} from '../values';
import {Defs, Sky, Water, Harbour, Ship, Tug, Lamp, Blocks, Cat, Parrot, Seed, PaperLabel, worldT, lerp, clamp01, smooth, since} from '../world';
import {Pane, WaxSeal} from '../motifs';

const Who: React.FC<{k: string; x: number; y: number; s?: number}> = ({k, x, y, s = 1}) =>
  k === 'cat' ? <Cat x={x} y={y} s={s} /> : k === 'parrot' ? <Parrot x={x} y={y} s={s} /> : <Seed x={x} y={y} s={s} />;

// ================================================================ S1101 Pause: three passengers
export const S1101: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const arc = (x1: number, x2: number, y: number, on: string) => S.on(on) ? <g opacity={S.lin(on, 12)}>
    <path d={`M ${x1} ${y} Q ${(x1 + x2) / 2} ${y - 70} ${x2} ${y}`} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="10 7" />
    <path d={`M ${x2 - 14} ${y - 16} L ${x2} ${y} L ${x2 - 20} ${y - 2}`} fill="none" stroke={C.red} strokeWidth={4} />
    <circle cx={(x1 + x2) / 2} cy={y - 50} r={16} fill={C.red} /><text x={(x1 + x2) / 2} y={y - 42} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill="#fff">!</text>
  </g> : null;
  return <>
    <Svg>
      <Defs />
      <Sky h={660} />
      <Water h={660} t={t} />
      {/* two quays: the left with the tug and its three passengers, the right empty */}
      <rect x={0} y={640} width={560} height={40} fill="#6b7886" />
      <Blocks x={0} y={680} w={560} h={350} bw={80} bh={40} seed="q1" />
      <rect x={1380} y={640} width={540} height={40} fill="#6b7886" />
      <Blocks x={1380} y={680} w={540} h={350} bw={80} bh={40} seed="q2" />
      <Tug x={690} y={704} s={1.3} />
      <Cat x={150} y={640} s={1.6} />
      <Parrot x={300} y={640} s={1.6} />
      <Seed x={450} y={640} s={1.6} />
      {arc(180, 290, 520, 'cp')}
      {arc(320, 440, 520, 'ps')}
    </Svg>
    <Pane at="pass" x={600} y={240} s={28}>a cat, a parrot, a sack of seed</Pane>
    <Pane at="one" x={600} y={310} s={28}>a tug that carries one passenger at a time</Pane>
    <Pane at="cp" x={600} y={380} s={28}>cat and parrot alone: <span style={{color: C.red}}>trouble</span>{S.on('ps') ? <span style={{opacity: S.lin('ps', 10)}}> · parrot and seed alone: <span style={{color: C.red}}>trouble</span></span> : null}</Pane>
    <Pane at="q" x={600} y={450} s={28} border={C.brass}>fewest crossings?</Pane>
    <Ring x={1650} y={430} r={78} />
    <H at="t0">Pause: three passengers</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};

// ================================================================ S1102 Sketched, then ruled
const gen = rough.generator();
const PLAN = {x: 270, y: 250, w: 1380, h: 600};
const ROW = (k: number) => 312 + k * 76;
const AX0 = 600, AX1 = 1320;
const QX = {L: 430, R: 1490};
const PY: Record<string, number> = {cat: 380, parrot: 540, seed: 700};
const Rough: React.FC<{d: any; t?: number}> = ({d, t = 1}) => <>{gen.toPaths(d).map((p, i) =>
  <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill && p.fill !== 'none' ? p.fill : 'none'} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - t} strokeLinecap="round" />)}</>;
export const S1102: React.FC = () => {
  const S = useS();
  const f = S.f;
  const FY = V.ferry;
  const plan = FY.plan as (string | null)[];
  const cues = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7'];
  const rough0 = lerp(4.5, 0, S.ease('every', 20, -8));
  const INK = '#2a2b3a';
  // where each passenger is after the moves made so far (and its crossing in flight)
  const side: Record<string, number> = {cat: 0, parrot: 0, seed: 0};
  const flight: Record<string, number> = {cat: -1, parrot: -1, seed: -1};
  plan.forEach((who, k) => {
    if (!who) return;
    const u = clamp01((f - S.at(cues[k], 4)) / 20);
    if (u <= 0) return;
    const from = side[who];
    side[who] = 1 - from;
    if (u < 1) flight[who] = from === 0 ? u : 1 - u;
  });
  const pos = (who: string) => flight[who] >= 0 ? lerp(QX.L, QX.R, smooth(flight[who])) : side[who] ? QX.R : QX.L;
  // the tug's quick run over the ruled chart
  const run0 = S.at('every', 14), runD = Math.max(21, Math.round(S.dur) - 6 - run0);
  const ru = clamp01((f - run0) / runD) * 7;
  const leg = Math.min(6, Math.floor(ru)), lu = ru - leg;
  const legX0 = leg % 2 === 0 ? AX0 : AX1, legX1 = leg % 2 === 0 ? AX1 : AX0;
  const opts = (seed: number, color = INK, w = 3) => ({roughness: rough0, seed, stroke: color, strokeWidth: w, bowing: rough0 > 0 ? 1.4 : 0});
  const segs = ['parrot →', 'back', 'cat →', '← parrot', 'seed →', 'back', 'parrot →'];
  return <>
    <Svg>
      <Defs />
      <rect x={PLAN.x + 8} y={PLAN.y + 12} width={PLAN.w} height={PLAN.h} rx={6} fill="#000" opacity={0.35} />
      <rect x={PLAN.x} y={PLAN.y} width={PLAN.w} height={PLAN.h} rx={6} fill="url(#wPaper)" />
      <Rough d={gen.rectangle(PLAN.x + 30, PLAN.y + 24, 200, PLAN.h - 48, {...opts(3, '#6b5c3e', 2.5), fill: rgba('#cdbf9c', 0.7), fillStyle: rough0 > 0.5 ? 'hachure' : 'solid', hachureGap: 14})} />
      <Rough d={gen.rectangle(PLAN.x + PLAN.w - 230, PLAN.y + 24, 200, PLAN.h - 48, {...opts(5, '#6b5c3e', 2.5), fill: rgba('#cdbf9c', 0.7), fillStyle: rough0 > 0.5 ? 'hachure' : 'solid', hachureGap: 14})} />
      <text x={QX.L} y={PLAN.y + PLAN.h - 40} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={28} fill="#6b5c3e">left quay</text>
      <text x={QX.R} y={PLAN.y + PLAN.h - 40} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={28} fill="#6b5c3e">right quay</text>
      {/* the seven crossings, the parrot's three in red */}
      {plan.map((who, k) => {
        if (!S.on(cues[k])) return null;
        const p = S.ease(cues[k], 18);
        const right = k % 2 === 0, y = ROW(k), x0 = right ? AX0 : AX1, x1 = right ? AX1 : AX0;
        const col = who === 'parrot' ? C.red : INK;
        const dir = right ? -1 : 1;
        return <g key={k}>
          <Rough d={gen.line(x0, y, x1, y, opts(20 + k, col, 3.5))} t={p} />
          {p >= 1 ? <Rough d={gen.linearPath([[x1 + dir * 22, y - 14], [x1, y], [x1 + dir * 22, y + 14]], opts(40 + k, col, 3.5))} /> : null}
          <circle cx={x0 + (right ? -24 : 24)} cy={y} r={17} fill={col} />
          <text x={x0 + (right ? -24 : 24)} y={y + 8} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill="#fff">{k + 1}</text>
          <text x={(AX0 + AX1) / 2} y={y - 12} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={26} fill={col} opacity={p}>{who ?? 'back'}</text>
        </g>;
      })}
      {/* the passengers, on whichever quay they are */}
      {['cat', 'parrot', 'seed'].map(who => <g key={who}>
        {who === 'parrot' && S.on('danger') ? <circle cx={pos(who)} cy={PY[who] - 30} r={46} fill="none" stroke={C.red} strokeWidth={4} opacity={S.lin('danger', 12)} /> : null}
        <Who k={who} x={pos(who)} y={PY[who]} s={1} />
      </g>)}
      {/* the tug runs the route once */}
      {f >= run0 ? <Tug x={lerp(legX0, legX1, smooth(lu))} y={ROW(leg) + 14} s={0.42} flip={leg % 2 === 1} /> : null}
    </Svg>
    <div style={{position: 'absolute', left: 100, top: 878, background: C.panel, border: `1.5px solid ${C.line}`, borderRadius: 10, padding: '8px 18px', fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text, whiteSpace: 'nowrap', opacity: S.lin('m1', 10)}}>
      {segs.map((sg, k) => <span key={k} style={{opacity: S.lin(cues[k], 10), color: plan[k] === 'parrot' ? C.red : C.text}}>{k ? ' · ' : ''}{sg}</span>)}
      <span style={{opacity: S.lin('extra', 10)}}> = <b>{FY.crossings} crossings</b></span>
      <span style={{opacity: S.lin('extra', 10, 20), color: C.dim}}> (cat and seed can trade places)</span>
    </div>
    <H at="t0">Answer: seven</H>
  </>;
};

// ================================================================ S1103 Sealed and numbered
const LINES: [string, string][] = [
  ['pick', 'Pick a way across.'], ['num', 'Number every message.'], ['check', 'Check it arrived.'], ['seal', 'Seal what matters.'],
  ['hold', 'Stage, check, restart, and keep a lifeboat.'], ['few', 'A few ships at a time.'], ['listen', 'Listen for the heartbeats.'],
];
const FLEET11 = Array.from({length: 34}, (_, i) => ({x: 1120 + rnd('lx' + i) * 760, y: 612 + Math.pow(rnd('ly' + i), 1.6) * 110, ph: Math.floor(rnd('lp' + i) * 40)}));
export const S1103: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const f = S.f;
  const glass = S.ease('listen', 60);
  const beat = (i: number) => S.on('listen') && ((f - S.at('listen') - FLEET11[i].ph) % 40 + 40) % 40 < 6;
  const back = S.ease('afloat', 40);
  return <>
    <Svg>
      <Defs />
      <Sky h={600} dawn={1} />
      <Water h={600} t={t} />
      {FLEET11.map((p, i) => <Lamp key={i} x={p.x} y={p.y} r={3 + (p.y - 600) / 40} kind="lamp" o={beat(i) ? 1 : 0.45} glow={beat(i) ? 1.6 : 0.8} />)}
      <Harbour x={780} y={860} s={1} lit={lerp(0.3, 1, glass)} />
      {/* the ship from the start, back on the horizon with a sealed order */}
      {back > 0 ? <g opacity={back}>
        <Ship x={lerp(1060, 990, back)} y={618} s={0.4} t={t} />
        <g transform={`translate(${lerp(1060, 990, back) - 2},${618 - 0.4 * 214})`}>
          <rect x={4} y={-12} width={40} height={30} rx={3} fill={C.paper} stroke="#8d8574" strokeWidth={1.5} />
          <circle cx={24} cy={10} r={7} fill={C.red} />
        </g>
        {back >= 1 ? <PaperLabel x={920} y={540} t="v1.7" size={24} mono o={S.lin('afloat', 12, 40)} /> : null}
      </g> : null}
    </Svg>
    <div style={{position: 'absolute', left: 1100, top: 236, width: 720, background: C.paper, border: '1.5px solid #8d8574', borderRadius: 12, padding: '14px 26px', boxShadow: '0 12px 30px rgba(0,0,0,0.45)', opacity: S.lin('pick', 12, -10)}}>
      {LINES.map(([cue, line]) => <div key={cue} style={{display: 'flex', alignItems: 'center', gap: 14, height: 46, opacity: S.lin(cue, 12)}}>
        <span style={{display: 'inline-block', width: 26, height: 26, borderRadius: 13, background: C.brass, flex: 'none'}} />
        <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.ink, whiteSpace: 'nowrap'}}>{line}</span>
      </div>)}
    </div>
    <H at="t0">Sealed and numbered</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};
