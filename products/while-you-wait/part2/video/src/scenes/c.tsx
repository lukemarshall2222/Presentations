// "Sending messages": the channel, while let, one block, two blocks, the hang, move, several senders.
import React from 'react';
import {noiseDisplacement} from '@remotion/effects/noise-displacement';
import {fractalNoise} from '@remotion/effects/fractal-noise';
import {glow} from '@remotion/effects/glow';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL, Ring} from '../kit';
import {RustCard, rustGeom} from '../rustkit';
import {Lab, Illus, Fx, Question, useGapDim} from '../motifs';
import {TimeChart, chartGeom, Dot, Span} from '../timechart';
import {TimeTerm} from '../timeterm';
import {MORNING, Sky, SkyBand, SeaBand, Pier, Buoy, Wheel, Tag, Hand, Rope, Run, FlowCard, CodeLine, Pt, lerp, smooth, clamp01, knots, mono, mix, dk, useUid} from '../world';
import {ONE, ONE_R, WHILE_LET, LINEAR_FOLD, TWO_FOLD, TWO_R, MOVE_FOLD, MOVE_R, MULTI_FOLD, MULTI_R, parse} from '../code';

// ------------------------------------------------------------------ the rope line out to the bell-buoy (S0201, S0202)
const PAN = {x: 60, y: 600, w: 1800, h: 400};
const WL: Pt = [330, 700], WR: Pt = [1580, 870];
const UP0: Pt = [WL[0], WL[1] - 24], UP1: Pt = [WR[0], WR[1] - 20];
const LO0: Pt = [WL[0], WL[1] + 24], LO1: Pt = [WR[0], WR[1] + 20];
const onUp = (u: number): Pt => [lerp(UP0[0], UP1[0], u), lerp(UP0[1], UP1[1], u)];
type TagIn = {t: string; u: number; o?: number; sw?: number};
const RopeScene: React.FC<{tags: TagIn[]; hitch?: number; rot?: number; ring?: number; swing?: number; noise?: number; f: number; children?: React.ReactNode}> = ({tags, hitch = 1, rot = 0, ring = 0, swing = 0, noise = 0, f, children}) => {
  const id = useUid();
  const p: Sky = MORNING, HOR = 700;
  const lx = lerp(1500, WL[0], hitch);
  const fx = {x: 1470, y: 912, w: 340, h: 80};
  const sea = (seed: string) => <SeaBand p={p} hor={HOR} x={PAN.x} w={PAN.w} y1={PAN.y + PAN.h} t={f / 30} seed={seed} />;
  return (
    <>
      <Svg>
        <defs><clipPath id={id}><rect x={PAN.x} y={PAN.y} width={PAN.w} height={PAN.h} rx={22} /></clipPath></defs>
        <g clipPath={`url(#${id})`}>
          <SkyBand p={p} hor={HOR} x={PAN.x} w={PAN.w} y0={PAN.y} />
          {sea('w')}
          <Pier p={p} x0={PAN.x - 20} x1={420} top={850} front={880} fb={940} rail={false} pileTo={1010} />
          <rect x={WL[0] - 10} y={WL[1]} width={20} height={850 - WL[1] + 6} fill={p.woodDark} />
          {/* the rope: out along the top, round the wheel, back along the bottom */}
          <Rope d={`M${lx},${lerp(UP1[1], UP0[1], hitch)} L${UP1[0]},${UP1[1]}`} w={6} />
          <Rope d={`M${lx},${lerp(LO1[1], LO0[1], hitch)} L${LO1[0]},${LO1[1]}`} w={6} />
          <path d={`M${UP1[0]},${UP1[1]} A20,20 0 0 1 ${LO1[0]},${LO1[1]}`} fill="none" stroke="#c8a673" strokeWidth={6} />
          {hitch > 0.98 ? <path d={`M${UP0[0]},${UP0[1]} A24,24 0 0 0 ${LO0[0]},${LO0[1]}`} fill="none" stroke="#c8a673" strokeWidth={6} /> : null}
          <Wheel x={WL[0]} y={WL[1]} r={24} rot={rot} />
          <path d={`M${WR[0]},${WR[1]} L1636,${880}`} stroke="#8a2f28" strokeWidth={8} />
          <Wheel x={WR[0]} y={WR[1]} r={20} rot={rot * 1.2} />
          <Buoy x={1660} y={950} s={0.85} swing={swing} ring={ring} />
          {tags.map((tg, i) => { const q = onUp(tg.u); return (tg.o ?? 1) > 0 ? <Tag key={i} x={q[0]} y={q[1]} t={tg.t} sw={tg.sw ?? 0} o={tg.o} /> : null; })}
        </g>
      </Svg>
      {noise > 0.001 ? <Fx {...fx} effects={[noiseDisplacement({center: [0.55, 0.45], radius: 0.9, strength: 16 * noise, grainSize: 10, seed: Math.floor(f / 2), feather: 0.4})]}>
        <svg width={fx.w} height={fx.h} viewBox={`${fx.x} ${fx.y} ${fx.w} ${fx.h}`}>{sea('w')}
          <ellipse cx={1660} cy={958} rx={90} ry={12} fill="#000" opacity={0.25} />
          {[0, 1, 2].map(k => <ellipse key={k} cx={1660} cy={960 + k * 8} rx={110 + k * 30} ry={6 + k * 3} fill="none" stroke={p.glint} strokeWidth={2.5} opacity={0.5 - k * 0.12} />)}
        </svg>
      </Fx> : null}
      {noise > 0.001 ? <Svg><Buoy x={1660} y={950} s={0.85} swing={swing} ring={ring} /></Svg> : null}
      {children}
    </>
  );
};

// ------------------------------------------------------------------ S0201 An async channel
export const S0201: React.FC = () => {
  const S = useS();
  const a = (k: string, d = 0) => S.at(k, d);
  const arrive = a('nothing', 40);
  const u = knots(S.f, [[a('send', 26), 0.05], [arrive, 1]]);
  const travelling = S.f >= a('send', 26) && S.f < arrive;
  const taken = smooth(S.lin('nothing', 34, 58));
  const clip = smooth(S.lin('send', 22));
  const noise = interpolate(S.f, [arrive, arrive + 5, arrive + 22], [0, 1, 0], CL);
  const ring = interpolate(S.f, [arrive + 2, arrive + 8, arrive + 40], [0, 1, 0], CL);
  const swing = ring * 18 * Math.sin((S.f - arrive) / 2.2);
  const tags: TagIn[] = S.on('send', 4) ? [{t: '"hi"', u: S.f < a('send', 26) ? 0.05 : u, sw: travelling ? 4 * Math.sin(S.f / 6) : 0, o: S.on('nothing', 58) ? 0 : 1}] : [];
  const run = parse(ONE_R);
  return (<>
    <H at="chan">An async channel</H>
    <RustCard x={100} y={230} s={26} code={ONE} at="chan" d={6} hl={[{line: 0, at: 'ends', from: 4, to: 16, color: C.gold}, {line: 3, at: 'send', from: 0, to: 12, color: C.blue}, {line: 5, at: 'recv', from: 15, to: 30, color: C.violet}]} />
    <TimeTerm x={1300} y={230} w={520} s={24} at="chan" d={20} cmdAt={S.at('chan', 30)} lines={run.map(l => ({...l, at: arrive, d: 4}))} rows={2} />
    <RopeScene f={S.f} tags={tags} rot={travelling ? S.f / 8 : 0} ring={ring} swing={swing} noise={noise}>
      <Svg>
        {S.on('send') && !S.on('send', 40) ? <Hand x={lerp(160, onUp(0.05)[0], clip)} y={onUp(0.05)[1] + 28} rot={-8} s={0.8} pinch={clip} o={1 - S.lin('send', 10, 28)} /> : null}
        {S.on('nothing', 58) ? <Tag x={lerp(onUp(1)[0], 1780, taken)} y={lerp(onUp(1)[1], 820, taken)} t={'"hi"'} o={taken > 0 ? 1 : 0} /> : null}
        {S.on('nothing', 40) ? <Hand x={lerp(1990, 1784, smooth(S.lin('nothing', 18, 40)))} y={lerp(lerp(onUp(1)[1], 820, taken) + 4, 824, 0)} rot={180} s={0.8} pinch={smooth(S.lin('nothing', 10, 56))} /> : null}
      </Svg>
    </RopeScene>
    {S.on('ends') ? <Lab x={130} y={620} s={30} c={C.gold} mono o={S.ease('ends', 14)}>tx: the sender</Lab> : null}
    {S.on('ends') ? <Lab x={1400} y={620} s={30} c={C.gold} mono o={S.ease('ends', 14, 10)}>rx: the receiver</Lab> : null}
    {S.on('unb') ? <Lab x={830} y={330} s={26} c={C.text} wt={600} o={S.ease('unb', 14)}>send: no await, always room</Lab> : null}
    {S.on('nothing') ? <Lab x={830} y={400} s={26} c={C.text} wt={600} o={S.ease('nothing', 14)}>recv: nothing yet, so it waits</Lab> : null}
    {S.on('while') ? <Lab x={830} y={470} s={26} c={C.green} wt={600} o={S.ease('while', 14)}>while it waits, others run</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0202 Until there are no more
const WORDS = ['"hi"', '"from"', '"the"', '"future"'];
export const S0202: React.FC = () => {
  const S = useS();
  const a = (k: string, d = 0) => S.at(k, d);
  const arr = [a('match', 14), a('match', 64), a('match', 114), a('match', 164)];
  const tags: TagIn[] = WORDS.map((t, k) => {
    const u = knots(S.f, [[arr[k] - 80, 0.4], [arr[k], 1]]);
    const gone = S.lin(arr[k], 10, 6);
    return {t, u, o: S.f < arr[k] - 80 ? 0 : (1 - gone) * clamp01((u - 0.4) * 8), sw: 3 * Math.sin(S.f / 5 + k)};
  });
  const lit = arr.reduce((m, f0) => Math.max(m, interpolate(S.f, [f0, f0 + 4, f0 + 30], [0, 1, 0], CL)), 0);
  const clear = smooth(S.lin('closed', 36));
  const hitch = 1 - smooth(S.lin('closed', 70, 20));
  const none = S.ease('none', 12);
  const g = rustGeom(100, 236, 30);
  const mist = {x: 60, y: 600, w: 900, h: 400};
  const curY = S.on('none') ? lerp(g.lineY(0), g.lineY(2) + 80, smooth(S.lin('none', 26, 8))) : S.on('wl') ? (lit > 0.2 ? g.lineY(1) : g.lineY(0)) : -100;
  return (<>
    <H at="four">Until there are no more</H>
    <RustCard x={100} y={236} s={30} code={WHILE_LET} at="four" d={4} hl={[
      ...arr.map(f0 => ({line: 0, at: f0, out: f0 + 30, from: 10, to: 21, color: C.teal})),
      {line: 0, at: 'none', from: 10, to: 21, color: C.red},
    ]} />
    <Svg>{S.on('wl') ? <Run x={92} y={curY} c={S.on('none') ? C.red : C.green} /> : null}</Svg>
    {S.on('wl') ? <>
      <Lab x={1010} y={250} s={30} c={C.teal} o={S.ease('wl', 14)}><span style={{fontFamily: mono}}>Some(value)</span>  ⇒  the body runs</Lab>
      <Lab x={1010} y={310} s={30} c={C.red} o={S.ease('wl', 14, 10) * (0.5 + 0.5 * none)}><span style={{fontFamily: mono}}>None</span>  ⇒  out of the loop</Lab>
      <Lab x={1010} y={370} s={24} c={C.dim} o={S.ease('wl', 14, 20)}>a message: Some · the channel closed: None</Lab>
    </> : null}
    <RopeScene f={S.f} tags={tags} hitch={hitch} rot={S.f / 8} />
    {/* the mist over the sender's end: nobody at the buoy can see what is still on its way */}
    {clear < 1 ? <div style={{position: 'absolute', left: mist.x, top: mist.y, width: mist.w, height: mist.h, opacity: 0.62 * (1 - clear),
      WebkitMaskImage: 'linear-gradient(90deg, black 0%, black 52%, transparent 96%)', maskImage: 'linear-gradient(90deg, black 0%, black 52%, transparent 96%)'}}>
      <Fx w={mist.w} h={mist.h} effects={[fractalNoise({fractalType: 'turbulent-smooth', scale: 260, complexity: 5, evolution: S.f * 1.6, offsetX: -S.f * 1.2, contrast: 0.9, brightness: 0.22, seed: 7})]}><div style={{width: mist.w, height: mist.h, background: '#dfe6ee'}} /></Fx>
    </div> : null}
    {S.on('how') && !S.on('closed') ? <Lab x={140} y={620} s={26} c="#ffffff" wt={700} o={S.ease('how', 14) * (1 - S.lin('closed', 10))}>how many more?</Lab> : null}
    {S.on('closed', 20) ? <Lab x={760} y={650} s={26} c={C.text} wt={600} o={S.ease('closed', 14, 30)}>the sender is gone: the channel is closed</Lab> : null}
    {S.on('for') ? <Lab x={100} y={470} s={28} c={C.dim} wt={600} o={S.ease('for', 14)}>no <span style={{fontFamily: mono, color: C.violet}}>for</span> loop awaits: hence while let</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0203 One block, one order
const LF = LINEAR_FOLD.split('\n');
export const S0203: React.FC = () => {
  const S = useS();
  const g = rustGeom(100, 230, 24);
  const CH = {x: 960, y: 250, w: 880, t1: 2.5, rows: 1, rowH: 96, labelW: 150};
  const cg = chartGeom(CH);
  const now = S.on('sends') ? Math.min(2.0, (S.f - S.at('sends')) / 56) : -1;
  const burst = S.on('after') ? smooth(S.lin('after', 26)) : 0;
  // the running line: send, then its sleep, four times; then the while let
  const k = now < 0 ? -1 : Math.min(3, Math.floor(now / 0.5 + 1e-6));
  const inSend = now >= 0 && now < 2 && (now - k * 0.5) < 0.12;
  const curLine = !S.on('order') ? -1 : now < 0 ? 0 : now >= 2 ? 8 : inSend ? 4 : 5;
  const spans: Span[] = [0, 1, 2, 3].map(i => ({row: 0, from: i * 0.5 + 0.03, to: i * 0.5 + 0.5, kind: 'wait', color: C.blue}));
  const dots: Dot[] = [0, 1, 2, 3].map(i => ({row: 0, t: i * 0.5, shape: 'tick', color: C.gold, label: i === 0 ? 'send' : undefined, labelPos: 'above', s: 22, mono: false}));
  const HX = 1060, HY = 560;
  return (<>
    <H at="why">One block, one order</H>
    <RustCard x={100} y={230} s={24} code={LINEAR_FOLD} at="why" d={4} hl={curLine >= 0 ? [{line: curLine, at: 0, color: curLine === 8 ? C.blue : curLine === 4 ? C.gold : C.violet}] : []} />
    <Illus x={800} y={194} t="trimmed" o={S.ease('why', 12, 4)} />
    <Svg>
      {S.on('one') ? <path d={`M${g.colX(-1) - 4},${g.lineTop(0)} H${g.colX(-1) - 14} V${g.lineTop(11)} H${g.colX(-1) - 4}`} fill="none" stroke={C.blue} strokeWidth={5} opacity={S.ease('one', 14) * (1 - S.lin('order', 10, 30))} /> : null}
      {curLine >= 0 ? <Run x={88} y={g.lineY(curLine)} c={C.green} /> : null}
    </Svg>
    {S.on('one') ? <Lab x={CH.x} y={CH.y + 170} s={26} c={C.blue} o={S.ease('one', 14)}>one async block: one row</Lab> : null}
    <TimeChart {...CH} ticks={0.5} rowsInfo={[{name: 'one block', color: C.blue}]} at="one" now={now >= 0 ? now : 0} spans={now >= 0 ? spans : []} dots={now >= 0 ? dots : []} labelS={26}>
      {burst > 0 ? <g opacity={burst}>{[0, 1, 2, 3].map(i => <circle key={i} cx={cg.tx(2) + (i - 1.5) * 10 * burst} cy={cg.rowY(0) - 26 + i * 17} r={8} fill={C.blue} />)}
        <text x={cg.tx(2) + 30} y={cg.rowY(0) - 30} fontFamily={FONT} fontSize={22} fontWeight={700} fill={C.blue}>4 receives</text></g> : null}
    </TimeChart>
    {/* the hook board beside rx: each sent tag waits on it, its waiting time growing under it */}
    <Svg>
      {S.on('sends', -20) ? <g opacity={S.ease('sends', 16, -20)}>
        <rect x={HX - 30} y={HY - 40} width={760} height={330} rx={14} fill="#5a4334" /><rect x={HX - 30} y={HY - 40} width={760} height={12} rx={6} fill="#fff" opacity={0.1} />
        <rect x={HX - 30} y={HY + 278} width={760} height={12} fill="#000" opacity={0.2} />
        <text x={HX - 6} y={HY - 4} fontFamily={mono} fontSize={30} fontWeight={700} fill="#f0dcb8">rx</text>
        <rect x={HX + 40} y={HY + 12} width={660} height={10} rx={5} fill="#b9a06a" />
        {[0, 1, 2, 3].map(i => {
          const sent = now >= i * 0.5;
          if (!sent) return null;
          const wait = (now >= 2 ? 2 : now) - i * 0.5;
          const x = HX + 120 + i * 160, off = burst;
          return <g key={i} opacity={1 - off}>
            <circle cx={x} cy={HY + 17} r={7} fill="#d9c189" />
            <Tag x={x} y={HY + 18 - off * 30} t={['hi', 'from', 'the', 'future'][i]} sw={i * 2 - 3} />
            <rect x={x - 60} y={HY + 120} width={120 * wait / 2} height={14} rx={7} fill={S.on('lying') ? C.gold : '#d9c189'} />
            <text x={x} y={HY + 176} textAnchor="middle" fontFamily={mono} fontSize={28} fontWeight={700} fill={S.on('lying') ? C.gold : '#f0dcb8'}>{wait.toFixed(1)} s</text>
          </g>;
        })}
        {burst > 0 ? <g opacity={burst}>{[0, 1, 2, 3].map(i => <text key={i} x={HX + 120 + i * 160} y={HY + 176} textAnchor="middle" fontFamily={mono} fontSize={28} fontWeight={700} fill={S.on('lying') ? C.gold : '#f0dcb8'}>{(2 - i * 0.5).toFixed(1)} s</text>)}
          <text x={HX + 360} y={HY + 240} textAnchor="middle" fontFamily={FONT} fontSize={26} fontWeight={700} fill="#f0dcb8">how long each one waited</text></g> : null}
      </g> : null}
    </Svg>
    {S.on('order') ? <Lab x={100} y={720} s={30} c={C.text} wt={600} o={S.ease('order', 14)}>inside one block: strictly in order</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0204 Two blocks
const TF = TWO_FOLD.split('\n');
const TWO_IN = TF.slice(1, 18).map(l => l.slice(4));
// LINEAR_FOLD line -> [TWO_IN row, extra indent in columns]
const MAP: Record<number, [number, number]> = {0: [0, 0], 2: [3, 4], 3: [4, 4], 4: [5, 4], 5: [6, 4], 6: [7, 4], 8: [11, 4], 9: [12, 4], 10: [13, 4]};
const NEW = [2, 8, 10, 14, 16];
export const S0204: React.FC = () => {
  const S = useS();
  const m = smooth(S.lin('sendb', 40, -6));
  const items = [
    ...LF.map((t, i) => MAP[i] ? {t, row: lerp(i, MAP[i][0], m), dx: MAP[i][1] * m} : {t, row: i, o: 0}),
    ...NEW.map(r => ({t: TWO_IN[r], row: r, o: smooth(clamp01((m - 0.82) * 5.5))})),
  ];
  const rows = lerp(11, 17, m);
  const g = rustGeom(100, 230, 22);
  const CH = {x: 980, y: 260, w: 860, t1: 2.5, rows: 2, rowH: 84, labelW: 130};
  const split = m;
  const run2 = S.on('turn') ? Math.min(2.0, (S.f - S.at('turn', 6)) / 44) : -1;
  const dots: Dot[] = run2 < 0 ? [
    ...[0, 1, 2, 3].map(i => ({row: 0, t: i * 0.5, shape: 'tick' as const, color: C.blue})),
    ...[0, 1, 2, 3].map(i => ({row: 1, t: 2.0, color: C.orange, o: 1 - S.lin('turn', 8, -10)})),
  ] : [
    ...[0, 1, 2, 3].map(i => ({row: 0, t: i * 0.5, shape: 'tick' as const, color: C.blue})),
    ...[0, 1, 2, 3].map(i => ({row: 1, t: i * 0.5, color: C.orange, from: 0})),
  ];
  const run = parse(TWO_R);
  const blk = (r0: number, r1: number, c: string, name: string, at: string) => {
    const o = S.ease(at, 14);
    return o > 0 ? <g opacity={o}><rect x={g.colX(0) - 10} y={g.lineTop(r0) - 2} width={760} height={(r1 - r0 + 1) * g.lh + 4} rx={10} fill={rgba(c, 0.06)} stroke={rgba(c, 0.6)} strokeWidth={2.5} />
      <text x={g.colX(4) + 4} y={g.lineY(r0) + 8} fontFamily={mono} fontSize={22} fontWeight={700} fill={c} opacity={0}>{name}</text></g> : null;
  };
  return (<>
    <H at="give">Two blocks</H>
    <FlowCard x={100} y={230} s={22} w={800} rows={rows} items={items} />
    <Svg>{blk(2, 8, C.blue, 'tx_fut', 'sendb')}{blk(10, 14, C.orange, 'rx_fut', 'recvb')}</Svg>
    <Illus x={780} y={194} t="trimmed" o={S.ease('give', 12)} />
    {S.on('join') ? <div style={{position: 'absolute', left: g.colX(0) - 8, top: g.lineTop(16), width: 34 * 13.2 + 16, height: g.lh, borderRadius: 6, border: `2.5px solid ${rgba(C.violet, S.ease('join', 12))}`}} /> : null}
    <TimeChart {...CH} ticks={0.5} rowsInfo={[{name: 'tx_fut', color: C.blue, mono: true, dy: (1 - split) * CH.rowH / 2}, {name: 'rx_fut', color: C.orange, mono: true, dy: -(1 - split) * CH.rowH / 2, o: split > 0.05 ? 1 : 0}]} at="give" now={run2 >= 0 ? run2 : Infinity} dots={dots} labelS={26} />
    <TimeTerm x={1000} y={560} w={600} s={24} at="turn" d={-30} cmdAt={S.at('turn', -26)} lines={run.map(l => ({...l, at: S.at('turn', 6 + +l.time * 44)}))} rows={5} />
    {S.on('apart') ? <Lab x={1620} y={600} s={28} c={C.gold} w={220} o={S.ease('apart', 14)}>half a second apart</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0205 It never ends (pause) and S0206 Add move
const TS = 22, TX = 100, TY = 230;
const tg = rustGeom(TX, TY, TS);
// the four places the rope runs through: the outer block's end, the join, the loop, tx's let line (line ends)
const PL: Pt[] = [[tg.colX(3) + 6, tg.lineY(18)], [tg.colX(38) + 6, tg.lineY(17)], [tg.colX(49) + 6, tg.lineY(12)], [tg.colX(39) + 6, tg.lineY(1)]];
const CARD_R = 945;
/** The rope: outer end -> join -> loop -> tx, then round the card's right side back to the outer end. upTo = segments drawn (0..4). */
const ropePath = (pts: Pt[]) => {
  // every segment runs from a line's end out to a lane beside the card, along it, and back in: the rope never crosses code
  const [o, j, l, t] = pts, A = CARD_R + 14, B = CARD_R + 46, r = 12;
  const up = (a: Pt, b: Pt) => `M${a[0]},${a[1]} H${A - r} Q${A},${a[1]} ${A},${a[1] - r} V${b[1] + r} Q${A},${b[1]} ${A - r},${b[1]} H${b[0]}`;
  const lo = o[1] + 18;
  return [up(o, j), up(j, l), up(l, t),
    `M${t[0]},${t[1]} H${B - r} Q${B},${t[1]} ${B},${t[1] + r} V${lo - r} Q${B},${lo} ${B - r},${lo} H${o[0] + r} Q${o[0]},${lo} ${o[0]},${o[1]}`];
};
const LINKS = ['the outer block ends', 'the join finishes', 'the loop ends', 'tx is dropped'];
const Links: React.FC<{lit: number[]; done?: number[]; back: number}> = ({lit, done = [], back}) => {
  const x = 1040, y0 = 300, dy = 78;
  return (<>
    {LINKS.map((t, i) => lit[i] > 0 ? <div key={i} style={{position: 'absolute', left: x, top: y0 + i * dy, opacity: lit[i], transform: `translateX(${(1 - lit[i]) * 20}px)`, fontFamily: FONT, fontSize: 28, fontWeight: 700,
      color: done[i] ? C.green : C.text, background: rgba(done[i] ? C.green : '#c8a673', 0.12), border: `2px solid ${rgba(done[i] ? C.green : '#c8a673', 0.7)}`, borderRadius: 12, padding: '6px 16px', whiteSpace: 'nowrap'}}>
      {i === 3 ? <span style={{fontFamily: mono}}>tx</span> : null}{i === 3 ? ' is dropped' : t}{done[i] ? '  ✓' : ''}</div> : null)}
    <Svg>
      {[0, 1, 2].map(i => lit[i + 1] > 0 ? <g key={i} opacity={lit[i + 1]}><path d={`M${x + 30},${y0 + i * dy + 50} V${y0 + (i + 1) * dy - 2}`} stroke="#c8a673" strokeWidth={3} /><text x={x + 44} y={y0 + i * dy + 70} fontFamily={FONT} fontSize={20} fontWeight={600} fill={C.dim}>waits for</text></g> : null)}
      {back > 0 ? <g opacity={back}><path d={`M${x + 380},${y0 + 3 * dy + 24} H${x + 440} V${y0 + 24} H${x + 400}`} fill="none" stroke="#c8a673" strokeWidth={3} /><polygon points={`${x + 392},${y0 + 24} ${x + 404},${y0 + 17} ${x + 404},${y0 + 31}`} fill="#c8a673" />
        <text x={x + 452} y={y0 + 1.5 * dy + 30} fontFamily={FONT} fontSize={20} fontWeight={600} fill={C.dim}>waits for</text></g> : null}
    </Svg>
  </>);
};

export const S0205: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.08);
  const run = parse(TWO_R);
  // the clock runs on, stopping for the countdown
  const g0 = S.gaps[0], gf0 = Math.round((g0.at + 0.2) * 30), gf1 = gf0 + Math.round(g0.d * 30);
  const live = Math.min(S.f, gf0) + Math.max(0, S.f - gf1);
  const clock = (2.0 + Math.floor(Math.max(0, live - S.at('nicely', 20)) / 30) * 0.5);
  const segs = ropePath(PL);
  const segP = [S.ease('cant', 34), S.ease('join', 34), S.ease('loop', 34), S.ease('circle', 40)];
  const lit = [S.ease('cant', 14), S.ease('cant', 14, 20), S.ease('join', 14, 10), S.ease('loop', 14, 10)];
  const tight = S.ease('circle', 20, 40);
  const glowP = S.ease('belongs', 20, 10);
  const gx = {x: Math.round(tg.colX(9) - 24), y: Math.round(tg.lineTop(1) - 14), w: Math.round(2 * tg.cw + 48), h: Math.round(tg.lh + 28)};
  return (<>
    <div style={{opacity: dim}}><H at="nicely">It never ends</H></div>
    <RustCard x={TX} y={TY} s={TS} code={TWO_FOLD} at="nicely" d={-8}
      dimLines={[{lines: [3, 4, 5, 6, 7, 8, 9, 10], at: S.at('done')}]}
      hl={[{line: 12, at: 'stops', from: 8, to: 49, color: C.blue, out: 'done'}, {line: 1, at: 'stops', d: 50, from: 9, to: 11, color: C.gold, out: 'q'},
        {line: 0, at: 'belongs', from: 0, to: 22, color: C.violet}, {line: 18, at: 'belongs', from: 0, to: 3, color: C.violet}, {line: 6, at: 'borrow', from: 8, to: 10, color: C.gold, out: 'belongs'}]} />
    <Illus x={820} y={194} t="trimmed" o={S.ease('nicely', 12)} />
    {S.on('done') && !S.on('belongs') ? <Lab x={tg.colX(30)} y={tg.lineTop(9) + 2} s={22} c={C.dim} o={S.ease('done', 12) * dim}>finished</Lab> : null}
    {S.on('borrow') && !S.on('belongs') ? <Lab x={tg.colX(37)} y={tg.lineTop(6) + 4} s={22} c={C.gold} o={S.ease('borrow', 12)}>only borrowed</Lab> : null}
    {glowP > 0 ? <Fx {...gx} effects={[glow({radius: 16, intensity: 1.6 * glowP, threshold: 0.1, color: '#ffbf5e'})]}>
      <div style={{position: 'absolute', left: 24, top: 14, height: tg.lh, lineHeight: `${tg.lh}px`, fontFamily: mono, fontSize: TS, fontWeight: 700, color: mix('#f3efe6', '#ffd88a', glowP)}}>tx</div>
    </Fx> : null}
    <Svg>
      {segs.map((d, i) => segP[i] > 0 ? <Rope key={i} d={d} w={lerp(7, 6, tight)} drawn={segP[i]} /> : null)}
      {segP[0] > 0 ? PL.map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={7} fill="#8a6a3e" opacity={i === 0 || segP[i - 1] >= 1 ? 1 : 0} />) : null}
    </Svg>
    <Links lit={lit} back={S.ease('circle', 16, 30)} />
    <div style={{opacity: dim}}>
      <TimeTerm x={1040} y={680} w={560} s={22} at="nicely" d={-8} cmdAt={-200} lines={run.map(l => ({...l, at: 0}))} clock={clock.toFixed(1)} cursor />
    </div>
    {S.on('still') ? <Lab x={1620} y={720} s={26} c={C.gold} w={220} o={S.ease('still', 14) * dim}>still running</Lab> : null}
    <Question at="q" x={1040} y={490} w={780}>So why is the channel still open?</Question>
    <Ring x={1430} y={310} r={70} />
  </>);
};

export const S0206: React.FC = () => {
  const S = useS();
  const run = parse(MOVE_R);
  const typed = Math.round(5 * S.lin('word', 20));
  const code = TWO_FOLD.replace('let tx_fut = async {', 'let tx_fut = async ' + 'move '.slice(0, typed) + '{');
  // tx leaves its let line and settles inside the sending block; the rope's end comes with it
  const mv = smooth(S.lin('takes', 36, 6));
  const txFrom: Pt = [tg.colX(9), tg.lineTop(1)], txTo: Pt = [tg.colX(34), tg.lineTop(5)];
  const txAt: Pt = [lerp(txFrom[0], txTo[0], mv), lerp(txFrom[1], txTo[1], mv) - Math.sin(mv * Math.PI) * 40];
  const gone = smooth(S.lin('dropped', 18));
  const tie: Pt = [txAt[0] + 2 * tg.cw + 10, txAt[1] + tg.lh / 2];
  const pts: Pt[] = [PL[0], PL[1], PL[2], mv > 0 ? [tie[0], tie[1]] : PL[3]];
  const segs = ropePath(pts);
  // after tx is dropped the rope runs out backwards: the loop, then the join, then the block
  const out = [S.lin('closes', 26, 75), S.lin('closes', 26, 50), S.lin('closes', 26, 25), S.lin('closes', 26, 0)];
  const done = [S.on('closes', 101) ? 1 : 0, S.on('closes', 76) ? 1 : 0, S.on('closes', 51) ? 1 : 0, S.on('dropped', 10) ? 1 : 0];
  const runLine = S.on('fin') && !S.on('dropped') ? 4 + Math.min(5, Math.floor((S.f - S.at('fin')) / 12)) : -1;
  const pops = [{t: 'None: loop over', i: 2, at: 51}, {t: 'join done', i: 1, at: 76}, {t: 'block over', i: 0, at: 101}];
  return (<>
    <H at="cure">Add move</H>
    <RustCard x={TX} y={TY} s={TS} code={code} at="cure" d={-8}
      hl={[{line: 3, at: 'word', from: 17, to: 28, color: C.violet}, ...(runLine >= 0 ? [{line: runLine, at: 0, color: C.blue}] : [])]}
      dimLines={[{lines: [3, 4, 5, 6, 7, 8, 9, 10], at: S.at('dropped')}]} />
    <Illus x={820} y={194} t="trimmed" o={S.ease('cure', 12)} />
    {/* the moving tx (its old place goes blank) */}
    <div style={{position: 'absolute', left: txFrom[0] - 2, top: txFrom[1] + 3, width: 2 * tg.cw + 4, height: tg.lh - 6, background: '#1b1e25', opacity: mv > 0 ? 1 : 0}} />
    <div style={{position: 'absolute', left: txAt[0] - 6, top: txAt[1] + 2, height: tg.lh - 4, lineHeight: `${tg.lh - 4}px`, padding: '0 6px', borderRadius: 8, fontFamily: mono, fontSize: TS, fontWeight: 700,
      color: '#ffd88a', background: rgba(C.gold, 0.16 * (mv > 0 ? 1 : 0)), border: `2px solid ${rgba(C.gold, mv > 0 ? 0.7 : 0)}`, opacity: 1 - gone, transform: `scale(${1 - 0.4 * gone})`}}>tx</div>
    <Svg>
      {segs.map((d, i) => out[i] < 1 ? <Rope key={i} d={d} w={6} drawn={1 - out[i]} /> : null)}
    </Svg>
    {pops.map((p, k) => S.on('closes', p.at) ? <Lab key={k} x={pts[p.i][0] + 16} y={pts[p.i][1] - 15} s={22} c={C.green} o={S.ease('closes', 10, p.at)}>{p.t}</Lab> : null)}
    <Links lit={[1, 1, 1, 1]} done={done} back={1 - S.lin('closes', 20, 75)} />
    <TimeTerm x={1040} y={680} w={560} s={22} at="cure" d={-8} cmdAt={-200} rows={6}
      lines={[...run.map(l => ({...l, at: 0})), {t: '$', time: '2.0', c: C.green, at: 'two', d: 4, timeColor: C.green}]} />
    {S.on('two') ? <Lab x={1620} y={720} s={26} c={C.green} w={220} o={S.ease('two', 14, 6)}>ends after 2.0 s</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0207 More than one sender
export const S0207: React.FC = () => {
  const S = useS();
  const CH = {x: 100, y: 670, w: 1720, t1: 6.5, rows: 3, rowH: 80, labelW: 150};
  const now = S.on('rates') ? (S.f - S.at('rates', 6)) / 60 : -1;
  const run = parse(MULTI_R);
  const blueT = [0, 0.5, 1, 1.5], orT = [0, 1.5, 3, 4.5];
  const word = (t: string) => t.replace(/^received '(.*)'$/, '$1');
  const recv = run.map(l => ({t: +l.time, w: word(l.t), blue: ['hi', 'from', 'the', 'future'].includes(word(l.t))}));
  const dots: Dot[] = [
    ...blueT.map(t => ({row: 0, t, shape: 'tick' as const})),
    ...orT.map(t => ({row: 1, t, shape: 'tick' as const})),
    ...recv.map((r, i) => {
      const same = recv.findIndex(q => q.t === r.t) !== i;
      return {row: 2, t: r.t, color: r.blue ? C.blue : C.orange, from: r.blue ? 0 : 1, label: r.w, labelPos: same ? 'below' as const : 'above' as const, s: 22};
    }),
    {row: 0, t: 2.0, shape: 'stop' as const, color: C.blue},
    {row: 1, t: 6.0, shape: 'stop' as const, color: C.orange},
    {row: 2, t: 6.0, shape: 'stop' as const, color: C.slate, label: 'None', labelPos: 'right' as const, s: 24},
  ];
  const spans: Span[] = [{row: 0, from: 0, to: 2.0, kind: 'wait'}, {row: 1, from: 0, to: 6.0, kind: 'wait'}, {row: 2, from: 0, to: 6.0, kind: 'wait', color: C.slate}];
  return (<>
    <H at="several">More than one sender</H>
    <RustCard x={100} y={230} s={24} code={MULTI_FOLD} at="several" d={4}
      hl={[{line: 2, at: 'clone', from: 0, to: 21, color: C.gold, out: 'both'}, {line: 3, at: 'both', from: 20, to: 24, color: C.violet, out: 'rates'}, {line: 5, at: 'both', from: 19, to: 23, color: C.violet, out: 'rates'},
        {line: 7, at: 'macro', from: 0, to: 11, color: C.blue, out: 'mix'}, {line: 3, at: 'order', color: C.slate, out: 'together'}, {line: 4, at: 'order', color: C.slate, out: 'together'}, {line: 5, at: 'order', color: C.slate, out: 'together'},
        {line: 7, at: 'together', from: 0, to: 37, color: C.blue}]} />
    <Illus x={890} y={194} t="trimmed" o={S.ease('several', 12)} />
    <TimeChart {...CH} ticks={0.5} rowsInfo={[{name: 'tx1_fut', color: C.blue, mono: true}, {name: 'tx_fut', color: C.orange, mono: true}, {name: 'rx_fut', color: C.slate, mono: true}]} at="clone"
      now={now >= 0 ? now : 0} dots={now >= 0 ? dots : []} spans={now >= 0 ? spans : []} labelS={26} />
    <TimeTerm x={1100} y={230} w={560} s={22} at="rates" d={-20} cmdAt={S.at('rates', -16)} lines={run.map(l => ({...l, at: S.at('rates', 6 + +l.time * 60)}))} rows={9} />
    {S.on('three') ? <Lab x={1690} y={420} s={26} c={C.text} w={170} o={S.ease('three', 14)}>three futures</Lab> : null}
    {S.on('order') ? <Lab x={100} y={580} s={26} c={C.dim} wt={600} o={S.ease('order', 14)}>made in this order: it doesn't matter</Lab> : null}
    {S.on('together') ? <Lab x={620} y={580} s={26} c={C.blue} wt={700} o={S.ease('together', 14)}>awaited together: that's what matters</Lab> : null}
  </>);
};
