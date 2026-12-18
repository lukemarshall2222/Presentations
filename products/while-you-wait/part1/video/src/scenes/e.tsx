// "Two at once" and "Close".
import React from 'react';
import {starburst} from '@remotion/effects/starburst';
import {duotone} from '@remotion/effects/duotone';
import {C, FONT, H, Svg, useS, rgba, Ring, rnd} from '../kit';
import {RustCard, rustGeom, paintRust} from '../rustkit';
import {Lab, Illus, Fx, Question, useGapDim, useAfterGap} from '../motifs';
import {TimeChart, chartGeom} from '../timechart';
import {TimeTerm, timeTermGeom} from '../timeterm';
import {Floor, TableTop, PersonTop, HORSE, seat, stand, lapAt, OPPC, HAIRS, PLAYER, PLHAIR, Table3, OPENING, MIDDLE, Man, Fig, Room, FlagTop, Tx, lerp, smooth, clamp01, mono, mix} from '../world';
import {IN_TURN, SAVED, JOINED, SAVED_R, JOIN_R, SEL, EITHER, RACE1_R, RACE2_R, BLANK_R, LOSER, LOSER_R, SLOW_DONE, parse} from '../code';

const CH = {x: 100, y: 640, w: 1220, t1: 2.5, rows: 2, rowH: 92, labelW: 170};
const rowsInfo = [{name: 'fut_1', color: C.blue, mono: true}, {name: 'fut_2', color: C.orange, mono: true}];
/** Code lines that slide from one listing to another (by index pairs) and fade the rest. */
const Morph: React.FC<{a: string; b: string; x: number; y: number; s: number; p: number; map: [number, number][]; w: number}> = ({a, b, x, y, s, p, map, w}) => {
  const A = a.split('\n'), B = b.split('\n'), lh = s * 1.5, n = lerp(A.length, B.length, p);
  const e = smooth(p);
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: 44 + n * lh}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#1b1e25', border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
    {A.map((l, i) => { const m = map.find(([ai]) => ai === i); const bi = m ? m[1] : i; return <div key={'a' + i} style={{position: 'absolute', left: 32, top: 22 + lerp(i, bi, e) * lh, lineHeight: `${lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: C.text, opacity: m ? 1 - e : 1 - e}}>{paintRust(l)}</div>; })}
    {B.map((l, i) => { const m = map.find(([, bi]) => bi === i); const ai = m ? m[0] : i; return <div key={'b' + i} style={{position: 'absolute', left: 32, top: 22 + lerp(ai, i, e) * lh, lineHeight: `${lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: C.text, opacity: e}}>{paintRust(l)}</div>; })}
  </div>;
};

// ------------------------------------------------------------------ S0601 Save them first (pause)
export const S0601: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.06), after = useAfterGap();
  const g = chartGeom(CH);
  const first = S.on('still') ? 'still' : 'second';
  const play = S.on('didnt') ? clamp01((S.f - S.at('didnt', -6)) / 60) * 2 : 0;
  const b1 = play > 0 ? Math.min(1, play) : 0, b2 = clamp01(play - 1);
  const men2: Man[] = OPENING.map(m => m.k === 'P' && m.w && m.f === 3 ? {...m, to: [3, 4] as [number, number], p: clamp01((play - 1) * 4)} : m);
  const saved = parse(SAVED_R);
  return (<>
    <div style={{opacity: dim}}><H at={0}>Save them first</H></div>
    <Morph a={IN_TURN} b={SAVED} x={100} y={236} s={28} w={900} p={S.lin('try', 30, 4)} map={[[0, 2], [1, 3]]} />
    <Illus x={860} y={196} t="for example" />
    <div style={{opacity: dim}}>
      <TimeChart {...CH} ticks={0.5} rowsInfo={rowsInfo} at="second" d={-6}
        spans={[{row: 0, from: 0, to: 1, kind: 'wait', at: first, d: 4, dur: 26, label: 'page 1', out: S.on('still') ? undefined : 'try'}, {row: 1, from: 1, to: 2, kind: 'wait', at: S.on('still') ? 'still' : 'two', d: S.on('still') ? 30 : 0, dur: 26, label: 'page 2', out: S.on('still') ? undefined : 'try'}]}
        dots={[{row: 0, t: 1, at: first, d: 30, out: S.on('still') ? undefined : 'try'}, {row: 1, t: 2, at: S.on('still') ? 'still' : 'two', d: S.on('still') ? 56 : 26, out: S.on('still') ? undefined : 'try'}]}
        marks={S.on('didnt') ? [{t: Math.min(2, play), at: 'didnt', d: -6, color: C.text, label: play >= 2 ? '' : undefined}] : []} />
      {S.on('two') && !S.on('try') || S.on('still') ? <Lab x={g.tx(2) + 20} y={g.rowY(1) - 20} s={34} c={C.gold} o={S.on('still') ? S.ease('still', 12, 50) : S.ease('two', 12, 26) * (1 - S.lin('try', 8))}>2.0 seconds</Lab> : null}
      {S.on('still') ? <TimeTerm x={1080} y={236} w={760} s={22} cmd="cargo run" cmdAt={S.at('still', -40)} lines={saved.map((l, i) => ({...l, at: 'still', d: 50 + i * 4}))} /> : null}
    </div>
    <Svg>
      {after > 0 && S.on('didnt') ? <g opacity={S.ease('didnt', 14)}>
        <Table3 x={1700} y={760} w={250} men={OPENING.map(m => m.k === 'P' && m.w && m.f === 4 ? {...m, to: [4, 4] as [number, number], p: clamp01(b1 * 4)} : m)} c={C.blue} flag={b1 >= 1 ? 1 : 0} legs={false} />
        <Table3 x={1700} y={930} w={250} men={men2} c={C.orange} flag={b2 >= 1 ? 1 : 0} legs={false} />
      </g> : null}
    </Svg>
    {after > 0 && S.on('didnt') ? <Lab x={1550} y={570} w={300} center s={24} c={C.dim} o={S.ease('didnt', 12)}>{play < 1 ? 'fut_2 not started' : 'fut_2 starts now'}</Lab> : null}
    <Question at="q" y={470} x={100} w={900}>How long does it take now?</Question>
    <Ring x={1640} y={560} r={80} />
  </>);
};

// ------------------------------------------------------------------ S0602 Hand them over together
export const S0602: React.FC = () => {
  const S = useS();
  const g = chartGeom(CH);
  const joined = parse(JOIN_R);
  const glances = [0, 1, 2, 3, 4, 5].map(k => ({row: k % 2, t: 0.03 + k * 0.035, shape: 'tick' as const, color: C.text, at: 'ask', d: 10 + k * 5}));
  const one = S.on('onesec') ? S.ease('onesec', 10) : 0;
  return (<>
    <H at={0}>Hand them over together</H>
    <RustCard x={100} y={236} s={22} code={JOINED} at="join" d={-10} hl={[{line: 1, at: 'join', from: 4, to: 14, color: C.blue}]} />
    <TimeChart {...CH} ticks={0.5} rowsInfo={rowsInfo}
      spans={[{row: 0, from: 0, to: 1, kind: 'wait', label: 'page 1'}, {row: 1, from: 1, to: 2, kind: 'wait', label: 'page 2', moves: [{at: 0, d: 8, dur: 34, from: 0, lift: 50}]}, {row: 1, from: 1, to: 2, kind: 'wait', ghost: true, o: 1 - S.lin(0, 10, 44)}]}
      dots={[{row: 0, t: 1}, {row: 1, t: 1, at: 0, d: 40}, ...glances]} />
    <Svg>{S.on('takes') ? <g opacity={S.ease('takes', 12)}><path d={`M${g.tx(1) + 30},${g.rowY(0)} C${g.tx(1) + 90},${g.rowY(0)} ${g.tx(1) + 90},${g.rowY(1)} ${g.tx(1) + 30},${g.rowY(1)}`} fill="none" stroke={C.text} strokeWidth={4} /><path d={`M${g.tx(1) + 82},${g.rowY(0.5)} H${g.tx(1) + 140}`} stroke={C.text} strokeWidth={4} /><Tx x={g.tx(1) + 152} y={g.rowY(0.5) + 10} s={28} a="start" c={C.text}>one future</Tx></g> : null}</Svg>
    {S.on('ask') ? <Lab x={g.tx(0) - 10} y={CH.y - 52} s={26} c={C.text} o={S.ease('ask', 12)}>asked in turn: 1, 2, 1, 2 …</Lab> : null}
    {S.on('ready') ? <Lab x={g.tx(1) + 150} y={g.rowY(0.5) + 34} s={26} c={C.dim} o={S.ease('ready', 12)}>ready when both are</Lab> : null}
    {one > 0 ? <Lab x={g.tx(1.72)} y={CH.y - 52} s={40} c={C.gold} o={one}>1.0 seconds</Lab> : null}
    <TimeTerm x={1100} y={236} w={760} s={22} at="onesec" d={-30} cmdAt={S.at('onesec', -30)} lines={joined.map((l, i) => ({...l, at: 'onesec', d: i * 4}))} />
  </>);
};

// ------------------------------------------------------------------ S0603 Or take the first
export const S0603: React.FC = () => {
  const S = useS();
  const g = rustGeom(100, 236, 26);
  const R = S.on('either') ? (S.on('left', -6) ? 1 - S.ease('left', 12, -6) : S.sp('either', 4)) : 0, Lf = S.on('left') ? S.sp('left', 6) * (S.on('right') ? 1 - S.ease('right', 12) : 1) : 0;
  const turn = R > 0.5 ? 0.9 : Lf > 0.5 ? -0.9 : 0;
  const both = S.on('right') ? S.ease('right', 12) : 0;
  return (<>
    <H at={0}>Or take the first</H>
    <RustCard x={100} y={236} s={26} code={SEL} at="select" d={-14} hl={[{line: 1, at: 'select', from: 10, to: 22, color: C.blue}, {line: 3, at: 'either', d: 8, out: 'left', from: 8, to: 38, color: C.orange}, {line: 2, at: 'left', d: 8, from: 8, to: 35, color: C.blue}, {line: 3, at: 'right', from: 8, to: 38, color: C.orange}]} />
    {S.on('enum') ? <><RustCard x={1230} y={236} s={26} code={EITHER} at="enum" /><Illus x={1230} y={196} t="simplified" o={S.ease('enum', 12)} /></> : null}
    {S.on('fail') ? <Lab x={1230} y={460} s={26} w={600} c={C.dim} o={S.ease('fail', 12)}>neither failed, so not a <span style={{fontFamily: mono, color: C.teal, textDecoration: 'line-through'}}>Result</span></Lab> : null}
    <Svg>
      <Room y={700} />
      <Table3 x={460} y={900} w={400} men={MIDDLE} c={C.blue} flag={Lf} legs={false} />
      <Table3 x={1460} y={900} w={400} men={MIDDLE} c={C.orange} flag={R} legs={false} />
      <Fig x={960} y={1000} s={1.05} turn={turn} hl={both > 0.5 ? [-140, -230] : Lf > 0.5 ? [-150, -250] : undefined} hr={both > 0.5 ? [140, -230] : R > 0.5 ? [150, -250] : undefined} />
      <Tx x={460} y={640} s={30} m c={C.blue}>title_fut_1</Tx><Tx x={1460} y={640} s={30} m c={C.orange}>title_fut_2</Tx>
    </Svg>
    {both > 0 ? <><Lab x={640} y={700} w={200} center s={32} mono c={C.teal} o={both}>Left</Lab><Lab x={1080} y={700} w={200} center s={32} mono c={C.teal} o={both}>Right</Lab></> : null}
  </>);
};

// ------------------------------------------------------------------ S0604 Run it
export const S0604: React.FC = () => {
  const S = useS();
  const s = 22, X = 100, Y = 236, tg = timeTermGeom(X, Y, s);
  const U = 'http://127.0.0.1:8017/', c1 = `cargo run -- ${U}openings ${U}endgames`, c2 = `cargo run -- ${U}endgames ${U}openings`, c3 = `cargo run -- ${U}blank ${U}endgames`;
  const r1 = parse(RACE1_R), r2 = parse(RACE2_R), r3 = parse(BLANK_R);
  const run1 = S.at('here', 0), d1 = S.at('three') - run1 + 30, now1 = clamp01((S.f - run1) / d1) * 0.3;
  const run2 = S.at('swap', 30), now2 = clamp01((S.f - run2) / 40) * 0.3;
  const CHP = {x: 100, y: 720, w: 1200, t1: 1, rows: 2, rowH: 80, labelW: 210};
  const g = chartGeom(CHP);
  const now = S.f >= run2 ? now2 : now1, fin = S.f >= run2 ? now2 >= 0.3 : now1 >= 0.3;
  const p1 = S.f >= run1 + d1 ? clamp01((S.f - run1 - d1) / 8) : 0;
  const burstT = S.f - (run1 + d1), burst = burstT >= 0 && burstT < 14 ? Math.sin((burstT / 14) * Math.PI) : 0;
  const BW = 360, bx = g.tx(0.3), by = g.rowY(0);
  const lines = [
    {t: r1[0].t, time: r1[0].time, at: run1 + d1}, {t: r1[1].t, time: r1[1].time, at: run1 + d1 + 3},
    {t: '$ ' + c2, at: 'swap'}, {t: r2[0].t, time: r2[0].time, at: run2 + 40}, {t: r2[1].t, time: r2[1].time, at: run2 + 43},
    {t: '$ ' + c3, at: 'own'}, {t: r3[0].t, time: r3[0].time, at: 'own', d: 30}, {t: r3[1].t, time: r3[1].time, at: 'own', d: 33}];
  // the crossing arc over the two swapped addresses
  const a0 = tg.colX(2 + c2.indexOf(U)), a1 = tg.colX(2 + c2.lastIndexOf(U)), ay = tg.lineTop(3) + tg.lh + 2, arc = S.ease('swap', 18, 2);
  return (<>
    <H at={0}>Run it</H>
    <TimeTerm x={X} y={Y} w={1720} s={s} cmd={c1} cmdAt={S.at('here', -60)} lines={lines.map(l => ({...l, c: l.t.startsWith('$') ? C.text : undefined}))} rows={9} />
    {S.on('address') && !S.on('here', -2) ? <RustCard x={100} y={660} s={24} code={'async fn page_title(url: &str) -> (&str, Option<String>) {'} at="address" hl={[{line: 0, at: 'address', d: 10, from: 34, to: 57, color: C.gold}]} /> : null}
    {burst > 0 ? <div style={{position: 'absolute', left: bx - BW / 2, top: by - BW / 2, width: BW, height: BW, opacity: burst, WebkitMaskImage: 'radial-gradient(circle, #000 18%, transparent 68%)', maskImage: 'radial-gradient(circle, #000 18%, transparent 68%)'}}>
      <Fx w={BW} h={BW} effects={[starburst({rays: 14, colors: [C.gold, '#16181d'], rotation: burstT * 4, smoothness: 0.2})]}><div style={{width: BW, height: BW, background: '#fff'}} /></Fx>
    </div> : null}
    {S.on('here', -10) && !S.on('own', -10) ? <TimeChart {...CHP} ticks={0.25} dp={2} at="here" d={-10} out={S.at('own', -10)} rowsInfo={[{name: 'openings', color: C.blue}, {name: 'endgames', color: C.orange}]} now={now}
      spans={[{row: 0, from: 0, to: 0.3, kind: 'wait'}, {row: 1, from: 0, to: 1, kind: 'wait', stop: {t: 0.3}}]} dots={[{row: 0, t: 0.3, label: fin ? 'first' : undefined, mono: false}]} marks={[{t: 1, color: C.orange, dash: true, label: 'would take 1 s', rows: [1, 1], side: 'left', s: 22}]} /> : null}
    {S.on('own', 6) ? <TimeChart {...CHP} ticks={0.25} dp={2} at="own" d={6} rowsInfo={[{name: 'blank', color: C.blue}, {name: 'endgames', color: C.orange}]} now={clamp01((S.f - S.at('own', 6)) / 24) * 0.1}
      spans={[{row: 0, from: 0, to: 0.1, kind: 'wait'}, {row: 1, from: 0, to: 1, kind: 'wait', stop: {t: 0.1}}]} dots={[{row: 0, t: 0.1, at: 'own', d: 30, label: 'first, no title', mono: false}]} marks={[{t: 1, color: C.orange, dash: true, label: 'would take 1 s', rows: [1, 1], side: 'left', s: 22}]} /> : null}
    <Svg>{arc > 0 && arc < 1 || (S.on('swap') && !S.on('swap', 30)) ? <path d={`M${a0 + 120},${ay} C${a0 + 160},${ay + 50} ${a1 + 60},${ay + 50} ${a1 + 120},${ay}`} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="600 600" strokeDashoffset={600 * (1 - arc)} /> : null}</Svg>
    {S.on('here', 20) ? <Lab x={X + 4} y={Y + 46 + 22 + 9 * s * 1.5 + 32} s={22} o={S.ease('here', 12, 20)}>the addresses are a small local server; the time column is when each line arrived</Lab> : null}
    {S.on('web') ? <Lab x={1340} y={g.rowY(0) - 30} s={26} w={480} c={C.dim} o={S.ease('web', 12) * (1 - S.lin('own', 8, -10))}>on the real web, the winner may change</Lab> : null}
    {void p1}
  </>);
};

// ------------------------------------------------------------------ S0605 The loser (pause)
export const S0605: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.06), after = useAfterGap();
  const out = parse(LOSER_R);
  const tone = S.on('drops') ? S.ease('drops', 16) : 0;
  const walk = S.lin('drops', 70, 18);
  const CHL = {x: 1080, y: 812, w: 760, t1: 1.2, rows: 3, rowH: 48, labelW: 110};
  const nowL = S.on('nothing') ? clamp01((S.f - S.at('nothing', -4)) / 60) * 1.1 : 0;
  const BX = 1100, BY = 470, BW = 780, BH = 320;
  const board = (o: number) => <svg width={BW} height={BH} viewBox={`${BX} ${BY} ${BW} ${BH}`} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    <Table3 x={1615} y={740} w={320} men={MIDDLE} c={C.orange} flag={0} legs={false} />
  </svg>;
  return (<>
    <div style={{opacity: dim}}><H at={0}>The loser</H></div>
    <RustCard x={100} y={230} s={23} code={LOSER} at="quick" d={-14} hl={[{line: 0, at: 'quick', from: 4, to: 9, color: C.blue, out: 'q'}, {line: 4, at: 'slow', from: 4, to: 8, color: C.orange, out: 'q'}, {line: 7, at: 'q', from: 4, to: 25, color: C.gold, out: 'no'}]} />
    <Illus x={720} y={190} t="for example" />
    <div style={{position: 'absolute', inset: 0, opacity: dim}}>
    <TimeTerm x={1080} y={230} w={760} s={24} cmd="cargo run" cmdAt={S.at('quick', -40)} lines={[{...out[0], at: 'quick', d: 10}, {...out[1], at: 'no', d: 4}, {...out[2], at: 'nothing', d: 60}]} rows={4} />
    <Svg>
      <Table3 x={1210} y={740} w={320} men={MIDDLE.map(m => m.k === 'N' && m.w ? {...m, to: [3, 3] as [number, number], p: S.lin('no', 14)} : m)} c={C.blue} flag={S.on('no') ? S.sp('no', 4) : 0} legs={false} />
    </Svg>
    {tone < 1 ? <div style={{position: 'absolute', left: BX, top: BY}}>{board(1)}</div> : null}
    {tone > 0 ? <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: BH, opacity: tone}}><Fx w={BW} h={BH} effects={[duotone({darkColor: '#22252c', lightColor: '#8b92a3', threshold: 0.42})]}>{board(1)}</Fx></div> : null}
    <Svg>
      <Tx x={1210} y={505} s={26} m c={C.blue} o={dim}>quick</Tx><Tx x={1615} y={505} s={26} m c={tone > 0.5 ? C.slate : C.orange} o={dim}>slow</Tx>
      {walk > 0 && walk < 1 ? <Fig x={lerp(1060, 1900, walk)} y={1000} s={0.62} walk={S.f * 0.32} turn={1} /> : null}
    </Svg>
    </div>
    {S.on('nothing') ? <TimeChart {...CHL} ticks={0.2} dp={1} at="nothing" d={-12} now={nowL} rowsInfo={[{name: 'quick', color: C.blue, mono: true}, {name: 'slow', color: C.orange, mono: true}, {name: 'main', color: C.slate, mono: true}]} labelS={24} blockH={20}
      spans={[{row: 0, from: 0, to: 0.1, kind: 'wait'}, {row: 1, from: 0, to: 0.5, kind: 'wait', stop: {t: 0.1}}, {row: 2, from: 0.1, to: 1.1, kind: 'wait'}]}
      dots={[{row: 0, t: 0.1, r: 9}, {row: 1, t: 0.5, shape: 'ring', at: 'nothing', d: 30, label: SLOW_DONE + '?', s: 20}, {row: 2, t: 1.1, r: 9}]} /> : null}
    {after > 0 && S.on('drops', 20) ? <Lab x={1490} y={800} w={330} center s={24} c={C.slate} o={S.ease('drops', 12, 20) * (1 - S.lin('nothing', 8, -14))}>dropped: nobody asks it again</Lab> : null}
    <Question at="q" y={760} x={100} w={720}>Does <span style={{fontFamily: mono, color: C.orange}}>slow: done</span> get printed?</Question>
    <Ring x={950} y={830} r={70} />
  </>);
};

// ------------------------------------------------------------------ S0701 Go round
export const S0701: React.FC = () => {
  const S = useS();
  const keys: [number, number][] = [[0, 0], [S.at('mark', 10), 2], [S.at('lazy', 10), 5], [S.at('runtime', 10), 8], [S.at('together', 10), 11]];
  let u = 0;
  for (let k = 0; k < keys.length - 1; k++) { const [f0, u0] = keys[k], [f1, u1] = keys[k + 1]; if (S.f >= f0) u = lerp(u0, u1, smooth((S.f - f0) / (f1 - f0))); }
  const out = smooth(S.lin('together', 30, 16));
  const p = lapAt(Math.min(11.5, u)), moving = (u > 0.02 && u < 10.98 && Math.abs(u - Math.round(u)) > 0.04) || (out > 0 && out < 1);
  const px = out > 0 ? lerp(p.x, 1300, out) : p.x, py = out > 0 ? lerp(p.y, 580, out) : p.y;
  const FL: [number, string, string][] = [[2, 'mark', 'mark the waits'], [5, 'lazy', 'a future is lazy'], [8, 'runtime', 'a runtime runs it'], [11, 'together', 'together, you wait once']];
  return (<>
    <Svg>
      <Floor x={70} y={140} w={1190} h={870} door={[500, 660]} light={0.45} tint="#2e241d" />
      {HORSE.map(([x, y, r], i) => { const [sx, sy] = seat(i); return <g key={i}><PersonTop x={sx} y={sy} rot={r + 180} s={0.92} color={OPPC[i]} hair={HAIRS[i]} chair think={0.5 + 0.5 * rnd('e' + i)} /><TableTop x={x} y={y} rot={r} s={0.94} seed={'b' + i} mine={1} theirs={1} /></g>; })}
      {FL.map(([i, cue], k) => { const [x, y, r] = HORSE[i]; const up = S.on(cue) ? S.sp(cue, 6, {damping: 11}) : 0; const ox = r === 0 ? 62 : r === 180 ? 62 : -62; return <FlagTop key={k} x={x + ox} y={y + (r === 180 ? -30 : 60)} up={up} n={k + 1} />; })}
      <PersonTop x={px} y={py} rot={out > 0 ? 90 : moving ? p.dir : p.face} s={1.05} color={PLAYER} hair={PLHAIR} walk={moving ? S.f * 0.45 : undefined} reach={!moving && u > 0.5 && out === 0 ? 0.6 : 0} />
      <rect x={-60} y={-60} width={2040} height={1200} fill="#0b1030" opacity={0.18} />
    </Svg>
    {FL.map(([, cue, t], k) => S.on(cue) ? <div key={k} style={{position: 'absolute', left: 1330, top: 300 + k * 120, display: 'flex', alignItems: 'center', gap: 22, opacity: S.ease(cue, 12, 6), transform: `translateX(${(1 - S.ease(cue, 16, 6)) * 40}px)`}}>
      <div style={{width: 52, height: 52, borderRadius: 10, background: C.green, color: C.bg, fontFamily: FONT, fontWeight: 800, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{k + 1}</div>
      <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.text}}>{t}</div></div> : null)}
  </>);
};
void [PersonTop, stand];
