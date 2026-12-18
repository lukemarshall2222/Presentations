// "Cold open" and the recap.
import React from 'react';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, rustGeom} from '../rustkit';
import {Lab, Illus} from '../motifs';
import {TimeTerm} from '../timeterm';
import {Sky, DAWN, MORNING, SkyBand, SeaBand, Pier, Angler, Rod, Bell, Float, Line, Rest, Pt, lerp, smooth, clamp01, knots, mono} from '../world';
import {LINEAR, LINEAR_R, BLOCK_ON, parse} from '../code';

// ------------------------------------------------------------------ S0001 All at once, and then for ever
export const S0001: React.FC = () => {
  const S = useS();
  const run = parse(LINEAR_R);
  // the time column: 0.5 s steps, on the narration's beats, then on by itself
  const a = (k: string, d = 0) => S.at(k, d);
  const steps: number[] = [a('send', 40), a('n1'), a('n2'), a('land'), a('land', 46), a('sits'), a('sits', 36)];
  let n = steps.filter(f => S.f >= f).length;
  if (S.f > a('sits', 36)) n += Math.floor((S.f - a('sits', 36)) / 40);
  const clock = (n * 0.5).toFixed(1);
  const started = S.on('code', 40);
  const g = rustGeom(100, 236, 26);
  // which loop line is running: send at each half second, sleep between, until the loop is over
  const phase = n < 4 ? (Math.floor((S.f - a('send', 30)) / 14) % 2) : -1;
  const ask = S.ease('end', 16), ask2 = S.ease('end', 16, 30);
  return (<>
    <H at="code">Four words, half a second apart</H>
    <RustCard x={100} y={236} s={26} code={LINEAR} at="code" d={4}
      hl={S.on('send', 30) && n < 4 ? [{line: 10 + Math.max(0, phase), at: 0, color: phase === 0 ? C.gold : C.violet}] : S.on('land') ? [{line: 14, at: 'land', color: C.blue, from: 0, to: 41}] : []} />
    <TimeTerm x={1010} y={236} w={810} s={26} at="code" d={10} cmdAt={S.at('code', 16)}
      lines={run.map((l, i) => ({...l, at: 'land', d: i * 2}))} clock={started ? clock : undefined} cursor rows={6} />
    {S.on('land') ? <Lab x={1020} y={562} s={24} c={C.dim} o={S.ease('land', 14, 10)}>the left column: the second each line arrived</Lab> : null}
    {S.on('nobug') ? <Lab x={1020} y={620} s={30} c={C.text} wt={600} o={S.ease('nobug', 16)}>No bug: it does what the code says.</Lab> : null}
    {S.on('end') ? <>
      <div style={{position: 'absolute', left: 1020, top: 700, opacity: ask, transform: `translateY(${(1 - ask) * 20}px)`, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.gold}}>1 · why all four at once?</div>
      <div style={{position: 'absolute', left: 1020, top: 760, opacity: ask2, transform: `translateY(${(1 - ask2) * 20}px)`, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.gold}}>2 · why does it never end?</div>
    </> : null}
    <Svg>{S.on('land') ? <g opacity={S.ease('land', 10)}><rect x={g.colX(0) - 14} y={g.lineTop(14) - 2} width={6} height={g.lh * 3 + 4} rx={3} fill={C.blue} /></g> : null}</Svg>
  </>);
};

// ------------------------------------------------------------------ S0002 Title
const TITLE = 'Whose Turn Is It?';
export const S0002: React.FC = () => {
  const S = useS();
  const rise = smooth(S.lin('title', 100, -4));
  const sunY = lerp(735, 560, rise), sunX = 980;
  const p: Sky = DAWN;
  const lit = TITLE.split('').map((_, i) => clamp01((S.f - S.at('title', 8) - i * 4.2) / 10));
  const sub = S.ease('sub', 22);
  const HOR = 640, TOP = 772, FRONT = 812, FB = 912;
  const rods = [1150, 1360, 1570];
  return (<>
    <Svg>
      <SkyBand p={p} hor={HOR} sunX={sunX} sunY={sunY} sunR={64} glow={0.6 + 0.4 * rise} />
      <SeaBand p={p} hor={HOR} t={S.f / 30} sunX={sunX} seed="t" />
      {/* a path of light on the water under the sun */}
      <path d={`M${sunX - 30},${HOR + 4} L${sunX + 30},${HOR + 4} L${sunX + 140},${1080} L${sunX - 140},${1080} Z`} fill={p.glint} opacity={0.12 * rise} />
      {rods.map((bx, i) => {
        const tip: Pt = [bx + 210, TOP - 400];
        return <g key={i}><Line a={tip} b={[tip[0] + 70, 708]} sag={26} /><Float x={tip[0] + 70} y={708} s={0.8} /><Rod bx={bx} by={TOP + 6} tx={tip[0]} ty={tip[1]} bend={10} /><Rest x={bx + 66} y={TOP - 96} /><Bell x={tip[0]} y={tip[1]} s={0.9} /></g>;
      })}
      <Pier p={p} x0={-48} x1={1980} top={TOP} front={FRONT} fb={FB} letters={'  ' + TITLE} lit={[0, 0, ...lit]} letterS={78} light={0.5 + 0.5 * rise} />
    </Svg>
    <div style={{position: 'absolute', left: 0, width: 1920, top: 952, textAlign: 'center', fontFamily: FONT, fontSize: 46, fontWeight: 600, color: '#f6dcc0', opacity: sub, transform: `translateY(${(1 - sub) * 16}px)`}}>taking turns in async Rust</div>
  </>);
};

// ------------------------------------------------------------------ the pier with three rods (S0101, and later S0301, S0501)
export const PIER = {HOR: 560, TOP: 786, FRONT: 842, FB: 930, FEET: 812};
export const RODS = [640, 1000, 1360];
export const restTip = (i: number): Pt => [RODS[i] + 250, PIER.TOP - 380];
export const floatAt = (i: number): Pt => [RODS[i] + 360, 700];
/** A rod either in its rest (h = 0) or in the angler's hands (h = 1, butt at hand). */
export const rodPose = (i: number, h: number, ax: number, lift = 0): {b: Pt; t: Pt} => {
  const rb: Pt = [RODS[i], PIER.TOP + 8], rt = restTip(i);
  const hb: Pt = [ax + 26, PIER.FEET - 132 - lift * 20], ht: Pt = [ax + 26 + 240, PIER.FEET - 132 - 330 - lift * 40];
  return {b: [lerp(rb[0], hb[0], h), lerp(rb[1], hb[1], h)], t: [lerp(rt[0], ht[0], h), lerp(rt[1], ht[1], h)]};
};
/** A cast: the float flies from the tip to the water. q 0..1. */
export const castFloat = (tip: Pt, to: Pt, q: number): Pt => {
  const e = smooth(q);
  return [lerp(tip[0], to[0], e), lerp(tip[1] + 40, to[1], e) - Math.sin(e * Math.PI) * 160];
};

const AS = 0.72;
export const S0101: React.FC = () => {
  const S = useS();
  const p = MORNING;
  const a = (k: string, d = 0) => S.at(k, d);
  // where the angler stands
  const ax = knots(S.f, [[0, 560], [a('else'), 560], [a('else', 26), 920], [a('else', 40), 920], [a('else', 62), 1280], [a('asking', 4), 1280], [a('asking', 140), 520]]);
  const moving = (S.f > a('else') && S.f < a('else', 26)) || (S.f > a('else', 40) && S.f < a('else', 62)) || (S.f > a('asking', 4) && S.f < a('asking', 140));
  const back = S.f > a('asking', 4);
  // which rod is in hand, and how far (0 = in its rest)
  const held = [
    1 - smooth(S.lin('wait', 22, 30)),
    knots(S.f, [[a('else', 22), 0], [a('else', 28), 1], [a('else', 34), 1], [a('else', 40), 0]]),
    knots(S.f, [[a('else', 60), 0], [a('else', 66), 1], [a('asking', -8), 1], [a('asking', -2), 0]]),
  ];
  const cast = [S.lin('wait', 22), S.lin('else', 8, 27), S.lin('asking', 10, -12)];
  // walking back past the rods, the angler taps each one by its rest as they go by
  const touch = [0, 1, 2].map(i => back ? clamp01(1 - Math.abs(ax - (RODS[i] + 150)) / 80) : 0);
  const holding = held.findIndex(h => h > 0.02);
  const pose = holding >= 0 ? rodPose(holding, held[holding], ax) : null;
  const fig = (q: Pt): Pt => [(q[0] - ax) / AS, (q[1] - PIER.FEET) / AS];
  const hr: Pt = holding >= 0 ? fig(pose!.b) : [40, -140];
  const hl: Pt = holding >= 0 ? fig([lerp(pose!.b[0], pose!.t[0], 0.2), lerp(pose!.b[1], pose!.t[1], 0.2)]) : [-40, -140];
  const bellReach = touch.findIndex(v => v > 0.05);
  const reachHand: Pt | null = bellReach >= 0 ? (() => { const t = fig([RODS[bellReach] + 90, PIER.TOP - 112]); const sh: Pt = [-50, -268], d = Math.hypot(t[0] - sh[0], t[1] - sh[1]), k = Math.min(1, 136 / d) * touch[bellReach];
    return [lerp(-40, sh[0] + (t[0] - sh[0]) * Math.min(1, 136 / d), touch[bellReach]), lerp(-140, sh[1] + (t[1] - sh[1]) * Math.min(1, 136 / d), touch[bellReach])] as Pt; })() : null;
  const rods = [0, 1, 2].map(i => {
    const ps = rodPose(i, held[i], ax);
    const tip = ps.t;
    const out = cast[i] > 0;
    const fl = out ? castFloat(tip, floatAt(i), cast[i]) : [tip[0], tip[1] + 60] as Pt;
    return (<g key={i}>
      <Line a={tip} b={fl} sag={out && cast[i] >= 1 ? 50 : 6} />
      <Float x={fl[0]} y={fl[1]} s={0.85} />
      <Rest x={RODS[i] + 70} y={PIER.TOP - 100} />
      <Rod bx={ps.b[0]} by={ps.b[1]} tx={tip[0]} ty={tip[1]} bend={12} />
      <Bell x={tip[0]} y={tip[1]} s={1.1} swing={touch[i] * 14 * Math.sin(S.f / 2)} />
    </g>);
  });
  return (<>
    <Svg>
      <SkyBand p={p} hor={PIER.HOR} />
      <SeaBand p={p} hor={PIER.HOR} t={S.f / 30} seed="r" />
      <Pier p={p} x0={-40} x1={1980} top={PIER.TOP} front={PIER.FRONT} fb={PIER.FB}>
      </Pier>
      {rods}
      <Angler x={ax} y={PIER.FEET} s={AS} turn={back ? -1 : 1} walk={moving ? ax / 22 : undefined} hl={reachHand ?? hl} hr={hr} bendR={-1} />
    </Svg>
    <H at="recap" color={C.violet}>What you need already</H>
    <RustCard x={100} y={240} s={28} code={BLOCK_ON} at="recap" d={10} hl={[{line: 0, at: 'blockon', from: 0, to: 14, color: C.blue}, {line: 0, at: 'recap', d: 40, from: 15, to: 22, color: C.violet}]} />
    <Illus x={622} y={200} o={S.ease('recap', 12, 10)} />
    {S.on('recap', 40) ? <Lab x={840} y={246} s={30} c={C.text} o={S.ease('recap', 16, 40)}><span style={{color: C.violet, fontFamily: mono}}>async {'{ … }'}</span>  =  a future</Lab> : null}
    {S.on('ask') ? <Lab x={840} y={300} s={30} c={C.text} o={S.ease('ask', 16)}><span style={{color: C.violet, fontFamily: mono}}>.await</span>  =  may pause here</Lab> : null}
    {S.on('blockon') ? <Lab x={840} y={354} s={30} c={C.text} o={S.ease('blockon', 16)}><span style={{color: C.blue, fontFamily: mono}}>trpl::block_on</span>  =  starts a runtime</Lab> : null}
  </>);
};
