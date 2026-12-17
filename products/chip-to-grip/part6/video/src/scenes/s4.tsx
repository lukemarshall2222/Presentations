// Scenes for section 4: Copying the body (S4-1, S4-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {PAPER, LIL, lerp, clamp01, mix, txt, Lbl, Tg, StopTags, chain, ChainDraw, Motor, Cup, emgPath, burst} from '../motifs';

type P = [number, number];
const segD = (a: P, b: P, c: P) => {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const t = clamp01(((c[0] - a[0]) * dx + (c[1] - a[1]) * dy) / (dx * dx + dy * dy || 1));
  return Math.hypot(a[0] + t * dx - c[0], a[1] + t * dy - c[1]);
};
/** Contact angles for a two-segment finger curling (dir = +1 clockwise, −1 counter-clockwise) onto a round object. */
const contact = (base: P, a0: number, lens: number[], dir: number, c: P, r: number, w: number): [number, number] => {
  let t1 = 0;
  for (; t1 < 90; t1 += 0.5) { const q = chain(base, a0 + dir * t1, lens, [0, 0]).pts; if (segD(q[0], q[1], c) <= r + w / 2) break; }
  let t2 = 0;
  for (; t2 < 120; t2 += 0.5) { const q = chain(base, a0 + dir * t1, lens, [0, dir * t2]).pts; if (segD(q[1], q[2], c) <= r + w / 2) break; }
  return [t1, t2];
};

// ---------------------------------------------------------------- S4-1 Six joints, three motors
export const F15: React.FC = () => {
  const S = useS();
  // the weigh-in scale (prelude)
  const scO = S.on('2.80s') ? S.lin('2.80s', 12) * (S.on('s1') ? 1 - S.lin('s1', 12) : 1) : 0;
  const stack = S.on('2.80s') ? clamp01(S.lin('2.80s', 30)) : 0;
  const lift = S.on('4.64s') ? S.ease('4.64s', 18) : 0;
  const load = stack * 6 - lift * 3;
  const needle = -70 + load * 24; // degrees
  // the hand
  const hand = S.on('6.40s') ? S.ease('6.40s', 16) : 0;
  const W = 46, LENS = [140, 120];
  const BL: P = [820, 410], BM: P = [870, 410], BR: P = [1100, 410];
  const objs = [{k: 'ball', c: [960, 610] as P, r: 110}, {k: 'egg', c: [960, 610] as P, r: 96}, {k: 'cup', c: [960, 610] as P, r: 106}];
  let obj = objs[0];
  if (S.on('27.36s')) obj = objs[1];
  if (S.on('28.08s')) obj = objs[0];
  if (S.on('28.72s')) obj = objs[2];
  const cR = contact(BR, 72, LENS, 1, obj.c, obj.r, W);
  const cL = contact(BL, 108, LENS, -1, obj.c, obj.r, W);
  const cM = contact(BM, 102, LENS, -1, obj.c, obj.r, W);
  // the demo finger (right): directly (13.36), follows (14.80), relax at s2, then onto the ball
  let r1 = 0, r2 = 0;
  if (S.on('13.36s')) r1 = 16 * S.ease('13.36s', 14);
  if (S.on('14.80s')) r2 = 18 * S.ease('14.80s', 14);
  const relax = S.on('s2') ? S.ease('s2', 10) : 0;
  r1 *= 1 - relax; r2 *= 1 - relax;
  if (S.on('s2', 12)) r1 = cR[0] * S.ease('s2', Math.max(1, S.at('17.32s') - S.at('s2') - 12), 12);
  const stop1 = S.on('17.32s');
  if (S.on('21.80s')) r2 = cR[1] * S.ease('21.80s', Math.max(1, S.at('22.80s') - S.at('21.80s')));
  const all = S.on('24.88s') ? S.ease('24.88s', 18) : 0;
  // re-settle on each new object: open a little, close again
  const swapK = ['27.36s', '28.08s', '28.72s'].reduce((m, k) => (S.on(k) ? 1 - Math.sin(Math.PI * S.lin(k, 16)) * 0.35 : m), 1);
  const fR: [number, number] = all > 0 ? [cR[0] * swapK, cR[1] * swapK] : [r1, r2];
  const fL: [number, number] = [cL[0] * all * swapK, cL[1] * all * swapK];
  const fM: [number, number] = [cM[0] * all * swapK, cM[1] * all * swapK];
  const ptsR = chain(BR, 72 + fR[0], LENS, [0, fR[1]]).pts;
  const ptsL = chain(BL, 108 - fL[0], LENS, [0, -fL[1]]).pts;
  const ptsM = chain(BM, 102 - fM[0], LENS, [0, -fM[1]]).pts;
  const objO = S.on('s2') ? S.lin('s2', 12) : 0;
  const pulse = S.on('19.60s') ? clamp01(S.lin('19.60s', 30)) : 0;
  const tight = S.on('13.36s') && !S.on('s3') ? 1 : 0;
  // tendon along the right finger (inner side)
  const tend = (pts: P[], dir: number): P[] => pts.map((p, i) => {
    const q = pts[Math.min(i + 1, pts.length - 1)], pr = pts[Math.max(i - 1, 0)];
    const dx = q[0] - pr[0], dy = q[1] - pr[1], L = Math.hypot(dx, dy) || 1;
    return [p[0] - dir * dy / L * 16, p[1] + dir * dx / L * 16] as P;
  });
  const tR = [[BR[0] - 6, 360] as P, ...tend(ptsR, -1)];
  const pulseP = (() => { const segs = tR.slice(1).map((p, i) => Math.hypot(p[0] - tR[i][0], p[1] - tR[i][1])); const tot = segs.reduce((a, b) => a + b, 0); let d = pulse * tot; for (let i = 0; i < segs.length; i++) { if (d <= segs[i]) { const t = d / segs[i]; return [lerp(tR[i][0], tR[i + 1][0], t), lerp(tR[i][1], tR[i + 1][1], t)]; } d -= segs[i]; } return tR[tR.length - 1]; })();
  const objDraw = () => {
    if (obj.k === 'cup') return <Cup x={obj.c[0]} y={obj.c[1] + 104} w={196} h={208} />;
    if (obj.k === 'egg') return <ellipse cx={obj.c[0]} cy={obj.c[1]} rx={84} ry={104} fill={rgba(PAPER, 0.2)} stroke={PAPER} strokeWidth={4} />;
    return <circle cx={obj.c[0]} cy={obj.c[1]} r={obj.r} fill={rgba(PAPER, 0.2)} stroke={PAPER} strokeWidth={4} />;
  };
  const tick = (p: P, k: string) => S.on(k) ? <path d={`M${p[0] - 14},${p[1]} l10,12 l20,-24`} fill="none" stroke={C.green} strokeWidth={6} strokeLinecap="round" opacity={S.lin(k, 6) * (all > 0 ? 0 : 1)} /> : null;
  const touchP = (a: P, b: P): P => { const dx = b[0] - a[0], dy = b[1] - a[1]; const t = clamp01(((obj.c[0] - a[0]) * dx + (obj.c[1] - a[1]) * dy) / (dx * dx + dy * dy)); return [a[0] + t * dx, a[1] + t * dy]; };
  return (
    <>
      <StopTags cur={3} at="0.00s" />
      <H color={C.violet} at="0.20s">Six joints, three motors</H>
      {scO > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: scO}}>
          <Svg>
            <g transform="translate(960,640)">
              <rect x={-200} y={60} width={400} height={180} rx={20} fill="#262b35" stroke={C.slate} strokeWidth={5} />
              <path d="M-150,150 A150,150 0 0 1 150,150" fill="none" stroke={C.slate} strokeWidth={4} transform="translate(0,-10)" />
              <path d="M70,15 A150,150 0 0 1 150,140" fill="none" stroke={C.red} strokeWidth={10} />
              <line x1={0} y1={140} x2={130 * Math.cos((needle - 90) * Math.PI / 180)} y2={140 + 130 * Math.sin((needle - 90) * Math.PI / 180)} stroke={C.text} strokeWidth={6} strokeLinecap="round" />
              <rect x={-240} y={30} width={480} height={30} rx={8} fill={C.slate} />
              {Array.from({length: 6}, (_, k) => {
                const on = clamp01(stack * 6 - k);
                const off = k >= 3 ? lift : 0;
                return on > 0 ? <g key={k} opacity={on * (1 - off)} transform={`translate(${-120 + (k % 3) * 120},${-30 - Math.floor(k / 3) * 70 - off * 120 - (1 - on) * 60})`}><Motor x={0} y={0} s={1.2} /></g> : null;
              })}
            </g>
          </Svg>
          <Illus x={1220} y={880} />
          <Lbl at="2.80s" x={1220} y={760} s={30} w={700} c={C.red}>motors are heavy</Lbl>
        </div>
      ) : null}
      {hand > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: hand}}>
          <Svg><g transform="translate(960,330) scale(1.4) translate(-960,-330)">
            {objO > 0 ? <g opacity={objO}>{objDraw()}</g> : null}
            <rect x={740} y={320} width={440} height={90} rx={20} fill={rgba(LIL, 0.3)} stroke={LIL} strokeWidth={4} />
            <ChainDraw pts={ptsM} w={W} c={mix(LIL, '#000000', 0.35)} />
            <ChainDraw pts={ptsL} w={W} c={LIL} />
            <ChainDraw pts={ptsR} w={W} c={LIL} />
            {S.on('9.20s') ? [BL, [960, 410] as P, BR].map((p, i) => <g key={i} opacity={S.lin('9.20s', 8, i * 3)}><Motor x={p[0] - 6} y={364} s={0.9} /></g>) : null}
            {tight ? <path d={tR.map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ')} fill="none" stroke={C.text} strokeWidth={4} /> : null}
            {pulse > 0 && pulse < 1 ? <circle cx={pulseP[0]} cy={pulseP[1]} r={14} fill="#ffffff" /> : null}
            {S.on('7.76s') ? [ptsL, ptsM, ptsR].map((pp, i) => pp.slice(0, 2).map((p, j) => <circle key={`${i}${j}`} cx={p[0]} cy={p[1]} r={12} fill={C.amber} opacity={S.lin('7.76s', 8, i * 2 + j)} />)) : null}
            {stop1 ? tick(touchP(ptsR[0], ptsR[1]), '17.32s') : null}
            {S.on('22.80s') ? tick(touchP(ptsR[1], ptsR[2]), '22.80s') : null}
          </g></Svg>
          <Lbl at="6.40s" x={100} y={300} s={30} w={700} c={LIL}>three fingers, two segments each</Lbl>
          <Lbl at="7.76s" x={100} y={350} s={30} w={700} c={C.amber}>six joints</Lbl>
          <Lbl at="9.20s" x={100} y={400} s={30} w={700} c={LIL}>three motors, one per finger</Lbl>
          {!S.on('s3') ? <Lbl at="13.36s" x={1330} y={460} s={28} w={600} c={C.text} out="s2">pulls one joint directly</Lbl> : null}
          {!S.on('s3') ? <Lbl at="14.80s" x={1330} y={504} s={28} w={600} c={C.dim} out="s2">the other follows</Lbl> : null}
          {!S.on('s3') ? <Lbl at="17.32s" x={1330} y={460} s={28} w={600} c={C.green} out="s3">first segment touches, stops</Lbl> : null}
          {!S.on('s3') ? <Lbl at="19.60s" x={1330} y={504} s={28} w={600} c={C.text} out="s3">the pull carries on</Lbl> : null}
          {!S.on('s3') ? <Lbl at="22.80s" x={1330} y={548} s={28} w={600} c={C.green} out="s3">second touches too</Lbl> : null}
          <Lbl at="27.36s" x={1330} y={460} s={34} w={700} c={PAPER}>{({ball: 'a ball', egg: 'an egg', cup: 'a cup'} as any)[obj.k]}</Lbl>
          {S.on('30.12s') ? (
            <div style={{position: 'absolute', left: 1330, top: 600, opacity: S.lin('30.12s', 10), boxSizing: 'border-box', width: 360, padding: '16px 20px', borderRadius: 16, background: rgba(C.blue, 0.12), border: `3px solid ${C.blue}`}}>
              <div style={{...txt(26, 700, C.blue)}}>controller</div>
              <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 10}}><span style={txt(28, 700, C.text, true)}>shape:</span><div style={{width: 170, height: 40, borderRadius: 8, border: `2px dashed ${C.dim}`}} /></div>
            </div>
          ) : null}
          <Lbl at="32.96s" x={100} y={860} s={44} w={800} c={C.text}>underactuation</Lbl>
          <Lbl at="34.56s" x={100} y={924} s={34} w={700} c={LIL} mono>3 motors &lt; 6 joints</Lbl>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-2 Tendons in pairs
export const F16: React.FC = () => {
  const S = useS();
  const rodO = S.on('1.68s') ? S.lin('1.68s', 12) * (S.on('s1') ? 1 - S.lin('s1', 12) : 1) : 0;
  const fin = S.on('s1') ? S.lin('s1', 14, 6) * (S.on('s4') ? 1 - S.lin('s4', 14) : 1) : 0;
  // curl: palm pull (15.28 → 17.20), back pull (18.88 → 19.76)
  let curl = 0;
  if (S.on('15.28s')) curl = S.ease('15.28s', Math.max(1, S.at('17.20s') - S.at('15.28s')));
  if (S.on('18.88s')) curl = 1 - S.ease('18.88s', Math.max(1, S.at('19.76s') - S.at('18.88s')));
  const palmPull = S.on('15.28s') && !S.on('18.88s');
  const backPull = S.on('18.88s') && !S.on('22.04s');
  const meet = S.on('22.04s') ? S.ease('22.04s', 14) : 0;
  const BASE: P = [760, 560];
  const f = chain(BASE, 0, [210, 160, 120], [28 * curl, 42 * curl, 38 * curl]);
  const off = (pts: P[], d: number): P[] => pts.map((p, i) => {
    const q = pts[Math.min(i + 1, pts.length - 1)], pr = pts[Math.max(i - 1, 0)];
    const dx = q[0] - pr[0], dy = q[1] - pr[1], L = Math.hypot(dx, dy) || 1;
    return [p[0] - dy / L * d, p[1] + dx / L * d] as P;
  });
  const palm = off(f.pts, 26), back = off(f.pts, -26);
  const PP: P = [440, 640], PB: P = [440, 480];
  const spinP = curl * 260, spinB = -curl * 260;
  const pd = (pts: P[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ');
  const muscle = (y: number, k: string, lbl: string) => S.on(k) ? (
    <g opacity={S.lin(k, 12)}>
      <path d={`M120,${y} C200,${y - 46} 320,${y - 46} 400,${y} C320,${y + 46} 200,${y + 46} 120,${y} Z`} fill={rgba(PAPER, 0.2)} stroke={PAPER} strokeWidth={3} />
      <text x={260} y={y + 10} textAnchor="middle" fill={PAPER} fontFamily={FONT} fontWeight={700} fontSize={28}>{lbl}</text>
    </g>
  ) : null;
  // s3 inset: top view, side to side
  const ins = S.on('26.96s') ? S.lin('26.96s', 12) * (S.on('s4') ? 1 - S.lin('s4', 14) : 1) : 0;
  const sway = ins > 0 ? Math.sin((S.f - S.at('26.96s')) / 9) * 18 : 0;
  // s4 anatomy → parts
  const an = S.on('31.04s') ? S.lin('31.04s', 14) : 0;
  const rep = (i: number) => (S.on('36.64s', i * 14) ? S.ease('36.64s', 12, i * 14) : 0);
  const AY = 620;
  return (
    <>
      <StopTags cur={3} at={-100} />
      <H color={C.violet} at="0.20s">Tendons in pairs</H>
      {rodO > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: rodO}}>
          <Svg>
            <rect x={300} y={530} width={320} height={60} rx={30} fill={rgba(LIL, 0.4)} stroke={LIL} strokeWidth={4} />
            <rect x={636} y={530} width={300} height={60} rx={30} fill={rgba(LIL, 0.4)} stroke={LIL} strokeWidth={4} />
            <circle cx={628} cy={560} r={16} fill={C.bg} stroke={LIL} strokeWidth={4} />
          </Svg>
          <Lbl at="1.68s" x={300} y={460} s={28} w={600} c={C.dim}>a plain finger prosthesis</Lbl>
          {[['7.84s', 'too few joints'], ['8.96s', 'too little range'], ['10.32s', 'no sideways spread']].map(([k, t], i) => (
            <In key={i} at={k} x={1040} y={420 + i * 84} from="left"><Tg c={C.red} s={34}>✗ {t}</Tg></In>
          ))}
          <Lbl at="4.96s" x={1040} y={340} s={30} w={700} c={C.red}>often rejected</Lbl>
        </div>
      ) : null}
      {fin > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: fin}}>
          <Svg>
            {muscle(PP[1] + 140, '23.52s', 'flexor')}
            {muscle(PB[1] - 150, '24.16s', 'extensor')}
            {/* pulleys */}
            {[[PP, spinP, palmPull], [PB, spinB, backPull]].map(([p, sp, on]: any, i) => (
              <g key={i} transform={`translate(${p[0]},${p[1]})`}>
                <circle r={46} fill="#262b35" stroke={LIL} strokeWidth={on ? 7 : 4} />
                <g transform={`rotate(${sp})`}><line x1={-36} y1={0} x2={36} y2={0} stroke={LIL} strokeWidth={4} /><line x1={0} y1={-36} x2={0} y2={36} stroke={LIL} strokeWidth={4} /></g>
                <text x={0} y={i === 0 ? 84 : -64} textAnchor="middle" fill={LIL} fontFamily={FONT} fontWeight={600} fontSize={24}>motor</text>
              </g>
            ))}
            <ChainDraw pts={f.pts} w={56} c={LIL} />
            {/* tendons: palm side solid, back side dashed */}
            <path d={`M${PP[0]},${PP[1] - 46} L${BASE[0] - 40},${palm[0][1]} ${pd(palm).replace('M', 'L')}`} fill="none" stroke={palmPull ? C.text : rgba(C.text, 0.6)} strokeWidth={palmPull ? 5 : 3} />
            <path d={`M${PB[0]},${PB[1] + 46} L${BASE[0] - 40},${back[0][1]} ${pd(back).replace('M', 'L')}`} fill="none" stroke={backPull ? C.text : rgba(C.text, 0.6)} strokeWidth={backPull ? 5 : 3} strokeDasharray="12 9" />
            {palmPull && meet === 0 ? <Arrow x1={680} y1={PP[1] - 14} x2={540} y2={PP[1] - 30} at="15.28s" color={C.text} w={4} /> : null}
            {backPull && meet === 0 ? <Arrow x1={680} y1={PB[1] + 14} x2={540} y2={PB[1] + 30} at="18.88s" color={C.text} w={4} /> : null}
            {meet > 0 ? <g opacity={meet}>
              <Arrow x1={600} y1={PP[1] - 60} x2={600} y2={lerp(PP[1] - 60, 572, meet)} at="22.04s" color={C.amber} w={6} />
              <Arrow x1={600} y1={PB[1] + 60} x2={600} y2={lerp(PB[1] + 60, 548, meet)} at="22.04s" color={C.amber} w={6} />
            </g> : null}
          </Svg>
          <Lbl at="s1" x={1180} y={300} s={28} w={700} c={C.dim}>palm side: solid · back side: dashed</Lbl>
          <Lbl at="17.20s" x={1180} y={350} s={32} w={700} c={C.text} out="18.88s">pull the palm side: it curls</Lbl>
          <Lbl at="19.76s" x={1180} y={350} s={32} w={700} c={C.text}>pull the back: it straightens</Lbl>
          <Lbl at="22.04s" x={1180} y={404} s={30} w={700} c={C.amber}>two motors, against each other</Lbl>
        </div>
      ) : null}
      {ins > 0 ? (
        <div style={{position: 'absolute', left: 1300, top: 500, width: 480, height: 360, opacity: ins, borderRadius: 18, background: '#1d2129', border: `3px solid ${C.slate}`}}>
          <svg width={480} height={360} style={{position: 'absolute', left: 0, top: 0}}>
            <g transform={`translate(120,210) rotate(${sway})`}><rect x={0} y={-26} width={300} height={52} rx={26} fill={rgba(LIL, 0.4)} stroke={LIL} strokeWidth={4} /></g>
            <circle cx={120} cy={210} r={14} fill={C.bg} stroke={LIL} strokeWidth={4} />
            {S.on('29.36s') ? <path d={emgPath(20, 80, 200, 30, burst(0.2, 0.8), 'f16', 80, 1, 0.05)} fill="none" stroke={C.amber} strokeWidth={3} opacity={S.lin('29.36s', 8)} /> : null}
            {S.on('29.36s') ? <path d="M220,80 C260,80 120,140 120,190" fill="none" stroke={C.amber} strokeWidth={2.5} strokeDasharray="6 6" opacity={S.lin('29.36s', 8)} /> : null}
          </svg>
          <div style={{position: 'absolute', left: 20, top: 310, ...txt(24, 600, C.dim)}}>seen from above: spreads sideways</div>
          {S.on('29.36s') ? <div style={{position: 'absolute', left: 250, top: 60, opacity: S.lin('29.36s', 8), ...txt(26, 700, C.amber)}}>on command</div> : null}
        </div>
      ) : null}
      {an > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: an}}>
          <Svg>
            {/* bones */}
            {[[300, 600], [640, 870], [900, 1080]].map(([a, b], i) => <rect key={i} x={a} y={AY - 34} width={b - a - 26} height={68} rx={30} fill={rgba(PAPER, 0.15)} stroke={PAPER} strokeWidth={4} />)}
            {/* hinge: the joint */}
            <g opacity={1 - rep(0)}><circle cx={620} cy={AY} r={20} fill={rgba(PAPER, 0.3)} stroke={PAPER} strokeWidth={4} /></g>
            <g opacity={rep(0)}><circle cx={620} cy={AY} r={22} fill={rgba(LIL, 0.4)} stroke={LIL} strokeWidth={5} /><circle cx={620} cy={AY} r={7} fill={LIL} /></g>
            {/* pulley: the sheath that guides the tendon */}
            <g opacity={1 - rep(1)}><ellipse cx={460} cy={AY + 54} rx={26} ry={14} fill="none" stroke={PAPER} strokeWidth={4} /></g>
            <g opacity={rep(1)}><circle cx={460} cy={AY + 58} r={22} fill="#262b35" stroke={LIL} strokeWidth={5} /><circle cx={460} cy={AY + 58} r={6} fill={LIL} /></g>
            {/* cable: the tendon */}
            <path d={`M200,${AY + 70} L1020,${AY + 70} L1050,${AY + 40}`} fill="none" stroke={mix(PAPER, LIL, rep(2))} strokeWidth={5} strokeDasharray={rep(2) > 0.5 ? '18 6' : undefined} />
          </Svg>
          <Lbl at="32.88s" x={300} y={AY - 150} s={30} w={700} c={PAPER}>study the anatomy</Lbl>
          {[['hinge', 560, AY - 100], ['pulley', 400, AY + 110], ['cable', 860, AY + 110]].map(([t, x, y]: any, i) => (
            <In key={i} at="34.24s" d={i * 6} x={x} y={y} from="pop"><Tg c={rep(i) > 0.5 ? LIL : PAPER} s={30}>{t}</Tg></In>
          ))}
          <Lbl at="36.64s" x={1180} y={AY - 40} s={30} w={700} c={LIL}>imitate it, part by part</Lbl>
          <Lbl at="39.60s" x={960} width={1000} center y={850} s={56} w={800} c={C.text}>biomimetics</Lbl>
        </div>
      ) : null}
    </>
  );
};
