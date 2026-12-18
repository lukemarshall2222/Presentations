// "Sending gives it away" and "Many messages".
import React from 'react';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, CompilerMessage, rustGeom, msgGeom} from '../rustkit';
import {Lab, Fx, Illus} from '../motifs';
import {R} from '../palette';
import {RunMark, TH, Step} from '../marks';
import {Crew, Flag, Land, Log, Mill, NearBank, Ripples, Sluice, Water, Tx, mono, mix, lerp, seg, smooth, cl01, dk, lt, WATER, FOAM, FARY, NEARY, MILL, BARK, BARKD, WOOD, PLANK, PLANKD, DX} from '../world';
import {USE_AFTER, E0382_VAL, MANY_MAIN, MANY_OUT, MANY_LOOP} from '../code';
import {radialWipe} from '@remotion/effects/radial-wipe';

const MOUTH = MILL.x - 70;
const back = (t: React.ReactNode) => <span style={{background: 'rgba(16,18,22,.8)', padding: '2px 12px', borderRadius: 8}}>{t}</span>;

// ------------------------------------------------------------------ S0601 It isn't yours now
export const S0601: React.FC = () => {
  const S = useS(), f = S.f, s = 28, x = 60, y = 226, G = rustGeom(x, y, s);
  const PX = 720, PY = 214, PW = 1140, PHh = 380;
  const ms = 22, mx = 60, my = 606, mg = msgGeom(mx, my, ms), ML = Math.max(...E0382_VAL.split('\n').map(l => l.length));
  // the pointer: from {val} to the name, then down into the empty dent
  const p1 = seg(f, S.at('print', 4), S.at('print', 26)), p2 = seg(f, S.at('print', 30), S.at('print', 46));
  const sx = G.colX(26) + 4, sy = G.lineY(3), nx = PX + 500, ny = PY + 168, dx = PX + 560, dy = PY + 282;
  const tipX = p2 > 0 ? lerp(nx + 60, dx, p2) : lerp(sx, nx, p1), tipY = p2 > 0 ? lerp(ny + 28, dy, p2) : lerp(sy, ny, p1);
  const rest = seg(f, S.at('print', 46), S.at('print', 60));
  const lab = [[8, 31, S.ease('ref', 12, 30)], [6, 21, S.ease('took', 12, 4)], [4, 17, S.ease('took', 12, 34)]] as const;
  const logX = 760 + f * 0.9;
  return (<>
    <H at="after" color={C.red}>It isn’t yours now</H>
    <RustCard x={x} y={y} s={s} code={USE_AFTER} hl={[{line: 3, at: 'print', from: 4, to: 28, color: C.red}, {line: 2, at: 'took', d: 4, from: 4, to: 16, color: C.gold}, {line: 1, at: 'took', d: 34, from: 8, to: 11, color: C.gold}]} />
    <Svg>
      <defs><clipPath id="bank601"><rect x={PX} y={PY} width={PW} height={PHh} rx={18} /></clipPath>
        <radialGradient id="dent601" cx="50%" cy="35%" r="70%"><stop offset="0" stopColor="#2a2019" /><stop offset="1" stopColor="#4a3a2c" /></radialGradient></defs>
      <g clipPath="url(#bank601)">
        <rect x={PX} y={PY} width={PW} height={110} fill={WATER} />
        <Ripples x={PX} y={PY + 4} w={PW} h={100} flow={f * 2} n={26} seed="b601" />
        <Log x={PX + logX} y={PY + 60} L={130} r={17} band={TH.one} float={1} seed="far601" />
        <path d={`M${PX},${PY + 104} Q${PX + 300},${PY + 92} ${PX + 600},${PY + 108} T${PX + PW},${PY + 100} L${PX + PW},${PY + PHh} L${PX},${PY + PHh} Z`} fill="#5c4836" />
        <path d={`M${PX},${PY + 104} Q${PX + 300},${PY + 92} ${PX + 600},${PY + 108} T${PX + PW},${PY + 100}`} stroke="#3d2f24" strokeWidth={10} fill="none" />
        {Array.from({length: 46}, (_, i) => { const a = (i * 97) % 113 / 113, b = (i * 61) % 89 / 89; return <ellipse key={i} cx={PX + 20 + a * (PW - 40)} cy={PY + 130 + b * 230} rx={6 + 10 * a} ry={3 + 4 * b} fill={i % 3 ? '#4d3b2c' : '#6d5643'} />; })}
        {/* roll marks from the dent to the water */}
        {[-150, 150].map(k => <path key={k} d={`M${dx + k},${dy - 40} Q${dx + k + 40},${PY + 170} ${dx + k + 70},${PY + 104}`} stroke="#3f3125" strokeWidth={16} strokeLinecap="round" fill="none" opacity={0.7} />)}
        {/* the dent: a log's shape pressed into the mud */}
        <rect x={dx - 320} y={dy - 52} width={640} height={104} rx={50} fill="url(#dent601)" />
        <rect x={dx - 320} y={dy - 52} width={640} height={104} rx={50} fill="none" stroke="#2b2119" strokeWidth={5} />
        {Array.from({length: 14}, (_, i) => <path key={i} d={`M${dx - 280 + i * 42},${dy - 30 + (i % 3) * 18} q14,-4 30,0`} stroke="#1e1712" strokeWidth={3} fill="none" opacity={0.6} />)}
        {/* the name over it */}
        <line x1={nx + 60} y1={ny + 56} x2={nx + 60} y2={dy - 54} stroke="#7a5c40" strokeWidth={8} />
        <rect x={nx} y={ny} width={120} height={58} rx={8} fill={C.panel} stroke={C.gold} strokeWidth={3} />
        <Tx x={nx + 60} y={ny + 42} s={38} c={C.gold} m>val</Tx>
      </g>
      <rect x={PX} y={PY} width={PW} height={PHh} rx={18} fill="none" stroke={C.line} strokeWidth={3} />
      {p1 > 0 ? <g>
        <path d={p2 > 0 ? `M${sx},${sy} C${sx + 160},${sy} ${nx - 160},${ny + 28} ${nx},${ny + 28} L${tipX},${tipY}` : `M${sx},${sy} C${sx + 160},${sy} ${tipX - 160},${tipY + 28 * p1} ${tipX},${tipY + 28 * p1}`} stroke={C.red} strokeWidth={5} fill="none" strokeDasharray={p2 > 0 ? undefined : undefined} />
        <circle cx={tipX} cy={p2 > 0 ? tipY : tipY + 28 * p1} r={9} fill={C.red} />
        {rest > 0 ? <circle cx={dx} cy={dy} r={20 + 26 * rest} fill="none" stroke={C.red} strokeWidth={4} opacity={1 - rest * 0.6} /> : null}
      </g> : null}
    </Svg>
    {S.on('print', 50) ? <Lab x={dx + 336} y={dy - 18} s={26} c={C.text} o={S.ease('print', 12, 50)}>{back('nothing there now')}</Lab> : null}
    {S.on('belongs') ? <Lab x={PX + 700} y={PY + 120} s={26} c={TH.one} o={S.ease('belongs', 12)}>{back('belongs to whoever receives it')}</Lab> : null}
    {S.on('ref') ? <>
      <CompilerMessage x={mx} y={my} s={ms} text={E0382_VAL} at="ref" d={-4} stagger={1} />
      {lab.map(([ln, col, p], k) => p < 1 ? <div key={k} style={{position: 'absolute', left: mg.colX(col) - 4, top: mg.lineTop(ln), width: (ML - col) * mg.cw + 10, height: mg.lh, background: R.term, opacity: 1 - p}} /> : null)}
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0602 Why that's a kindness
const quad = (a: number[], c: number[], b: number[], t: number) => [(1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0], (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1]];
export const S0602: React.FC = () => {
  const S = useS(), f = S.f;
  const LX = 1630, LY = 682, LL = 300, LR = 30;
  const onSaw = seg(f, 10, 110), lx = lerp(MILL.x - 60, LX, onSaw);
  const cut = seg(f, S.at('change', -10), S.at('change', 20)), part = seg(f, S.at('change', 14), S.at('change', 34));
  const chute = (p: number) => [lerp(LX + 120, 1990, p), lerp(LY + 30, 980, p * p)];
  const t1 = seg(f, S.at('throw', 4), S.at('throw', 60)), t2 = seg(f, S.at('there', 8), S.at('there', 60));
  // the dotted line, drawn in, then rubbed out from its far end
  const A = [300, 380], Cc = [980, 120], B = [LX - 10, LY + 14];
  const draw = seg(f, S.at('half', -70), S.at('half', 2)), rub = seg(f, S.at('there', 6), S.at('there', 70));
  const reach = draw * (1 - rub);
  const N = 60, pts = Array.from({length: N + 1}, (_, i) => quad(A, Cc, B, (i / N) * reach));
  const er = quad(A, Cc, B, reach);
  const spin = f * 9;
  const owner = S.ease('same', 16);
  const half = (top: boolean, dxy: number[], rot: number, o = 1) => (
    <g transform={`translate(${dxy[0]},${dxy[1]}) rotate(${rot},${LX},${LY})`} opacity={o}>
      <defs><clipPath id={top ? 'h602t' : 'h602b'}><rect x={LX - 400} y={top ? LY - 200 : LY} width={800} height={200} /></clipPath></defs>
      <g clipPath={`url(#${top ? 'h602t' : 'h602b'})`}><Log x={LX} y={LY} L={LL} r={LR} t={'"hi"'} band={TH.one} seed="saw602" ts={34} /></g>
    </g>
  );
  return (<>
    <Svg>
      <Land /><Water flow={f * 3} />
      <Mill part="back" spin={spin} />
      {cut <= 0 ? <Log x={lx} y={LY} L={LL} r={LR} t={'"hi"'} band={TH.one} seed="saw602" ts={34} /> : <>
        {t1 < 1 ? (t1 > 0 ? half(true, [chute(t1)[0] - LX, chute(t1)[1] - LY - 18], t1 * 70, 1 - seg(t1, 0.7, 1)) : half(true, [0, -22 * part], 0)) : null}
        {t2 < 1 ? (t2 > 0 ? half(false, [chute(t2)[0] - LX, chute(t2)[1] - LY], t2 * 70, 1 - seg(t2, 0.7, 1)) : half(false, [0, 0], 0)) : null}
        {cut < 1 ? <g>{Array.from({length: 14}, (_, i) => { const q = ((f * 7 + i * 13) % 40) / 40; return <circle key={i} cx={LX - LL / 2 + cut * LL + q * 40} cy={LY - q * 50 + (i % 5) * 6} r={3} fill={WOOD} opacity={1 - q} />; })}<line x1={LX - LL / 2} y1={LY} x2={LX - LL / 2 + cut * LL} y2={LY} stroke="#ffd28a" strokeWidth={4} /></g> : null}
      </>}
      <Mill part="front" />
      {/* upstream: the crew already busy with their next log */}
      <Log x={130} y={FARY - 30} L={200} r={28} band={TH.one} seed="next602" />
      <Crew x={300} y={FARY - 4} s={0.62} color={TH.one} flip lean={24} hand={[120, -150]} hand2={[130, -130]} />
      <NearBank />
      {/* the offcut chute */}
      <path d={`M${LX + 110},${LY + 40} Q${1860},${820} ${1990},${980}`} stroke={PLANK} strokeWidth={34} fill="none" /><path d={`M${LX + 110},${LY + 26} Q${1860},${806} ${1990},${966}`} stroke={PLANKD} strokeWidth={6} fill="none" />
      {draw > 0 && reach > 0.002 ? <g>
        <path d={'M' + pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' L')} stroke={C.text} strokeOpacity={0.85} strokeWidth={6} strokeDasharray="2 16" strokeLinecap="round" fill="none" />
        {rub > 0 && rub < 1 ? <g transform={`translate(${er[0]},${er[1]}) rotate(-20)`}><rect x={-26} y={-16} width={52} height={32} rx={6} fill="#e7b7c0" stroke="#7d5a60" strokeWidth={3} /><rect x={-26} y={-16} width={20} height={32} rx={6} fill="#5b7bb0" /></g> : null}
        {rub > 0 && rub < 1 ? Array.from({length: 8}, (_, i) => <circle key={i} cx={er[0] + 30 + (i % 4) * 14 + (f % 7)} cy={er[1] + 22 + Math.floor(i / 4) * 12} r={3} fill="#c9a3aa" opacity={0.7} />) : null}
      </g> : null}
    </Svg>
    <H at="fussy" color={C.teal}>Why that’s a kindness</H>
    {draw > 0 ? <Lab x={760} y={196} s={28} c={C.dim} o={draw * (1 - rub)} style={{fontStyle: 'italic'}}>if it were allowed</Lab> : null}
    {S.on('change') ? <Lab x={1280} y={196} s={28} c={C.text} o={S.ease('change', 12) * (1 - S.ease('half', 12, -70))}>{back(<>it can <span style={{color: C.gold}}>change</span> it{S.on('throw') ? <>, or <span style={{color: C.gold}}>throw it away</span></> : null}</>)}</Lab> : null}
    {S.on('half') ? <Lab x={1120} y={640} s={26} c={C.red} o={S.ease('half', 12) * (1 - S.ease('there', 12, 70))}>{back('half changed')}</Lab> : null}
    {S.on('there') ? <Lab x={1120} y={640} s={26} c={C.red} o={S.ease('there', 12, 70) * (1 - S.ease('same', 12))}>{back('not there at all')}</Lab> : null}
    {owner > 0 ? <>
      <Lab x={180} y={830} s={30} c={TH.one} o={owner}>{back(<>owner: the new thread</>)}</Lab>
      <Lab x={1360} y={830} s={30} c={TH.main} o={owner}>{back(<>owner: main</>)}</Lab>
      <Lab x={180} y={880} s={26} c={C.dim} o={S.ease('same', 12, 14)}>one owner at a time</Lab>
      <Lab x={1360} y={880} s={26} c={C.dim} o={S.ease('same', 12, 14)}>one owner at a time</Lab>
    </> : null}
    {S.on('between') ? <Lab x={0} w={1920} center y={940} s={36} c={C.gold} o={S.ease('between', 14)}>Between threads, it’s the rule that makes messages safe.</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0701 A loop that waits
export const S0701: React.FC = () => {
  const S = useS(), f = S.f, s = 22, x = 60, y = 196, g = rustGeom(0, 0, s);
  const t0 = S.at('second');
  const sweeps = [[t0, t0 + 30], [t0 + 30, t0 + 60], [t0 + 60, t0 + 72], [t0 + 72, t0 + 84]];
  const lands = sweeps.map(w => w[1]);
  const main: Step[] = [{at: 0, line: 1}, {at: 'four', d: -20, line: 3}, {at: 'at', d: -6, line: 17}, {at: 'nopause', d: 30, line: 17, blocked: true},
    ...lands.flatMap(l => [{at: l, line: 18}, {at: l + 7, line: 17, blocked: true}] as Step[])];
  const out = MANY_OUT.split('\n');
  const R0 = 110, D = 240, CY = 400, CX = [960, 1220, 1480, 1740];
  const covers = S.ease('loop', 18);
  return (<>
    <H at="one" color={C.teal}>A loop that waits</H>
    <RustCard x={x} y={y} s={s} code={MANY_MAIN} hl={[{line: 4, at: 'four', from: 8, to: 24, color: C.gold}, {line: 13, at: 'four', d: 30, from: 12, to: 49, color: C.gold}, {line: 17, at: 'at', color: C.teal}]}>
      <RunMark geom={g} steps={main} ring={0} />
    </RustCard>
    {/* the four lines, each under a round cover */}
    <Svg>
      {CX.map((cx, i) => <g key={i} opacity={covers}>
        <circle cx={cx} cy={CY} r={R0} fill="#14171c" stroke={C.line} strokeWidth={3} />
        <text x={cx} y={CY + 12} fontFamily={mono} fontSize={28} fontWeight={700} fill={C.text} textAnchor="middle">{out[i]}</text>
      </g>)}
    </Svg>
    {CX.map((cx, i) => {
      const p = seg(f, sweeps[i][0], sweeps[i][1]);
      return <div key={i} style={{opacity: covers}}>
        <Fx x={cx - D / 2} y={CY - D / 2} w={D} h={D} effects={[radialWipe({progress: p, startAngle: 0, center: [0.5, 0.5], direction: 'clockwise', feather: 4})]}>
          <svg width={D} height={D} style={{position: 'absolute', left: 0, top: 0}}>
            <circle cx={D / 2} cy={D / 2} r={R0} fill="#2a2e37" stroke="#4a5160" strokeWidth={4} />
            {Array.from({length: 12}, (_, k) => <line key={k} x1={D / 2} y1={D / 2 - R0 + 10} x2={D / 2} y2={D / 2 - R0 + (k % 3 ? 22 : 34)} stroke="#8d96a8" strokeWidth={k % 3 ? 3 : 6} transform={`rotate(${k * 30},${D / 2},${D / 2})`} />)}
            <text x={D / 2} y={D / 2 + 50} fontFamily={FONT} fontSize={26} fontWeight={700} fill="#8d96a8" textAnchor="middle">{i + 1}</text>
          </svg>
        </Fx>
      </div>;
    })}
    <Svg>
      {CX.map((cx, i) => { const p = seg(f, sweeps[i][0], sweeps[i][1]); return p > 0 && p < 1 ? <g key={i} transform={`rotate(${p * 360},${cx},${CY})`}><line x1={cx} y1={CY} x2={cx} y2={CY - R0 + 6} stroke={C.gold} strokeWidth={6} strokeLinecap="round" /><circle cx={cx} cy={CY} r={9} fill={C.gold} /></g> : null; })}
      {covers > 0 ? CX.map((cx, i) => <text key={i} x={cx} y={CY + R0 + 40} fontFamily={FONT} fontSize={24} fontWeight={700} fill={C.dim} textAnchor="middle" opacity={covers}>1 s</text>) : null}
    </Svg>
    {S.on('second') ? <Illus x={(CX[2] + CX[3]) / 2 - 72} y={CY + R0 + 62} t="shortened" o={S.ease('second', 12, 58)} /> : null}
    {S.on('four') ? <Lab x={840} y={610} s={30} c={C.text} o={S.ease('four', 12)}>four messages, a one-second rest after each</Lab> : null}
    {S.on('loop') ? <Lab x={840} y={660} s={30} c={C.teal} o={S.ease('loop', 12)}>main loops over the receiver, like any collection</Lab> : null}
    {S.on('nopause') ? <Lab x={840} y={rustGeom(x, y, s).lineTop(17) - 4} s={28} c={C.gold} o={S.ease('nopause', 12)}>← no pause in this loop</Lab> : null}
    {S.on('waiting') ? <Lab x={840} y={860} s={30} c={TH.main} o={S.ease('waiting', 12)}>main is waiting for the next message</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0702 What ends it
export const S0702: React.FC = () => {
  const S = useS(), f = S.f, s = 26, x = 60, y = 196, g = rustGeom(0, 0, s), OY = 40;
  const GX = 520;
  const pack = seg(f, S.at('dropped'), S.at('dropped', 90)), flagUp = 1 - seg(f, S.at('dropped', 4), S.at('dropped', 28)), gate = seg(f, S.at('dropped', 14), S.at('dropped', 52));
  const e = S.at('ends');
  const dryTo = interpolate(f, [S.at('closed'), e, e + 60], [GX - 60, MILL.x + 60, 2100], CL);
  const dry = f >= S.at('closed');
  const logX = Math.min(MOUTH - 110, Math.max(620 + f * 1.1, dry ? dryTo + 220 : -999));
  const logFloat = 1 - cl01((dryTo - (logX - 160)) / 60);
  const tau = 20, spin = f < e ? f * 7 : e * 7 + 7 * tau * (1 - Math.exp(-(f - e) / tau));
  const main: Step[] = [{at: 0, line: 0, blocked: true}, {at: 'ends', d: 4, line: 2}, {at: 'ends', d: 14, line: 3}];
  return (<>
    <Svg>
      <g transform={`translate(0,${OY})`}>
        <Land /><Water flow={f * 3} dryTo={dry ? dryTo : -200} />
        {/* water held back above the gate */}
        {dry ? <g><polygon points={`-80,${FARY + 2} ${GX + DX},${FARY + 2} ${GX},${NEARY + 20} -80,${NEARY + 20}`} fill={WATER} /><Ripples x={-80} y={FARY + 4} w={GX + DX + 80} h={NEARY - FARY - 10} flow={0} n={16} seed="held" o={0.6} /></g> : null}
        <Mill part="back" spin={spin} />
        <Log x={logX} y={FARY + 70} L={240} t={'"thread"'} band={TH.one} float={logFloat} ts={30} seed="l4" />
        <Mill part="front" />
        <Sluice x={GX} down={gate} h={110} />
        <Flag x={300} y={FARY - 6} t="tx" c={TH.one} h={170} up={flagUp} />
        <Crew x={lerp(200, -160, pack)} y={FARY - 4} s={0.62} color={TH.one} flip={pack > 0} walk={pack > 0 && pack < 1 ? f * 0.35 : undefined} />
        <NearBank />
      </g>
    </Svg>
    <H at="how" color={C.teal}>What ends it</H>
    <RustCard x={x} y={y} s={s} code={MANY_LOOP} hl={[{line: 0, at: 'ends', from: 0, to: 18, color: C.teal}]}>
      <RunMark geom={g} steps={main} out="ends" outD={22} />
    </RustCard>
    {S.on('how', 50) ? <Lab x={660} y={204} s={28} c={C.text} o={S.ease('how', 12, 50)}>{back('nobody sends a “finished”')}</Lab> : null}
    {S.on('dropped') ? <Lab x={660} y={252} s={28} c={TH.one} o={S.ease('dropped', 12)}>{back(<>the thread ended; its <span style={{fontFamily: mono}}>tx</span> was dropped</>)}</Lab> : null}
    {S.on('closed') ? <Lab x={660} y={300} s={28} c={C.gold} o={S.ease('closed', 12)}>{back('the channel is closed')}</Lab> : null}
    {S.on('ends') ? <Lab x={660} y={348} s={28} c={C.teal} o={S.ease('ends', 12)}>{back('ends when every transmitter is gone')}</Lab> : null}
    {S.on('ends', 40) ? <Lab x={1450} y={890} s={28} c={C.text} o={S.ease('ends', 12, 40)}>{back('program finished')}</Lab> : null}
    {S.on('either') ? <Lab x={60} y={960} s={30} c={C.text} o={S.ease('either', 12)}>{back(<>A channel is closed as soon as either side is gone: no sender, or no receiver.</>)}</Lab> : null}
  </>);
};
void rgba; void smooth; void dk; void lt; void mix; void BARK; void BARKD; void FOAM; void Flag;
