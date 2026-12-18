// Speed, first half (S0301 to S0304): time every leg.
import React from 'react';
import * as d3 from 'd3';
import {contourLines} from '@remotion/effects/contour-lines';
import {pixelate} from '@remotion/effects/pixelate';
import {C, FONT, H, HAND, MONO, Svg, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {V, n} from '../values';
import {Bullets, Code, ForEx, Lab, Pane, clamp01, ez, lerp, li, since, smooth, span} from '../motifs';
import {PackSide, RouteCard, Stopwatch, STROKE} from '../world';

// ================================================================ S0301 The route map
// the route: a flat stretch (start-up) then a switchback climb (the main loop)
const ROUTE: [number, number][] = [[200, 760], [330, 748], [470, 740], [600, 726], [700, 690], [1010, 640], [760, 560], [1040, 500], [790, 420], [1070, 360], [880, 280]];
const routeD = d3.line().curve(d3.curveCatmullRom.alpha(0.5))(ROUTE) as string;
export const S0301: React.FC = () => {
  const S = useS();
  const MX = 100, MY = 190, MW = 1140, MH = 760; // the map
  const fxOn = S.on('where') && !S.on('loop', 66);
  const fade = clamp01(since(S, 'where') / 16) * clamp01((S.at('loop', 66) - S.f) / 16);
  // the stopwatch: along the flat start, a hesitation, then up to the switchback
  const p1 = ez(S, 'once', 40, -20), p2 = ez(S, 'loop', 46);
  const at = (t: number) => { const i = Math.min(ROUTE.length - 2, Math.floor(t * (ROUTE.length - 1))); const f = t * (ROUTE.length - 1) - i; return [lerp(ROUTE[i][0], ROUTE[i + 1][0], f), lerp(ROUTE[i][1], ROUTE[i + 1][1], f)]; };
  const sw = at(lerp(0, 0.3, p1) + 0.47 * p2 + (S.on('once', 20) && !S.on('loop') ? 0.012 * Math.sin(since(S, 'once', 20) / 5) : 0));
  const blob = (cx: number, cy: number, rx: number, ry: number, id: string) => <svg width={rx * 2 + 40} height={ry * 2 + 40}>
    <defs><radialGradient id={id}><stop offset="0" stopColor="#b79e70" stopOpacity={0.95} /><stop offset="0.7" stopColor="#b79e70" stopOpacity={0.6} /><stop offset="1" stopColor="#b79e70" stopOpacity={0} /></radialGradient></defs>
    <ellipse cx={rx + 20} cy={ry + 20} rx={rx} ry={ry} fill={`url(#${id})`} />
  </svg>;
  return <>
    <H>Find the climbs first</H>
    {/* the map paper, with a few hand-drawn rings that stay */}
    <div style={{position: 'absolute', left: MX, top: MY, width: MW, height: MH, background: C.paper, borderRadius: 10, boxShadow: '0 18px 40px rgba(0,0,0,0.5)'}} />
    <Svg>
      {[0, 1, 2].map(k => <ellipse key={'a' + k} cx={410} cy={760} rx={150 + k * 70} ry={70 + k * 34} fill="none" stroke={rgba(C.brown, 0.35)} strokeWidth={2} />)}
      {[0, 1, 2, 3, 4, 5].map(k => <ellipse key={'b' + k} cx={900} cy={470} rx={60 + k * 34} ry={90 + k * 40} fill="none" stroke={rgba(C.brown, 0.35)} strokeWidth={2} />)}
    </Svg>
    {/* the terrain, drawn by the contour effect: lazy rings round the flat start, tight lines round the switchback */}
    {fxOn ? <Fx x={180} y={600} w={500} h={320} effects={[contourLines({lineColor: C.brown, lineWidth: 2, spacing: 46, scale: 520, complexity: 0.3, smoothness: 0.85, seed: 4, opacity: 0.9 * fade, maskToSourceAlpha: true})]}>{blob(250, 160, 230, 140, 'lazy')}</Fx> : null}
    {fxOn ? <Fx x={640} y={200} w={540} h={600} effects={[contourLines({lineColor: C.brown, lineWidth: 1.8, spacing: 7, scale: 420, complexity: 0.25, smoothness: 0.9, seed: 11, opacity: 0.95 * fade, maskToSourceAlpha: true})]}>{blob(270, 300, 250, 280, 'tight')}</Fx> : null}
    <Svg>
      <path d={routeD} fill="none" stroke={C.red} strokeWidth={6} strokeDasharray="14 10" strokeLinecap="round" />
      {S.on('where') ? <Stopwatch x={sw[0]} y={sw[1] - 64} s={0.62} a={S.f * 9} o={li(S, 'where', 10)} /> : null}
    </Svg>
    <Lab x={260} y={830} s={26} c={C.ink} o={ez(S, 'once', 12)} hand style={{fontWeight: 700, background: rgba(C.paper, 0.9), borderRadius: 6, padding: '0 8px'}}>start-up</Lab>
    <Lab x={1080} y={250} s={26} c={C.ink} o={ez(S, 'loop', 12)} hand style={{fontWeight: 700, background: rgba(C.paper, 0.9), borderRadius: 6, padding: '0 8px'}}>main loop</Lab>
    <RouteCard x={150} y={240} w={400} rot={-3} legs={[{name: 'start-up', t: 'runs once'}, {name: 'main loop', t: 'runs forever', c: C.red}]} hl={S.on('loop') ? 1 : S.on('once') ? 0 : -1} />
    <Bullets x={1300} y={300} w={540} s={30} gap={24} items={[
      {at: 'once', t: 'don\'t speed up the part that runs once'},
      {at: 'use', t: 'use the one you have; if not, build one'},
      {at: 'disturb', t: 'a profiler changes what it measures', c: C.orange},
    ]} />
    <Illus x={1300} y={968} />
  </>;
};

// ================================================================ S0302 Calipers on the trace
const IO = V.io_lines;
export const S0302: React.FC = () => {
  const S = useS();
  const X0 = 330, XW = 1460, ms = XW / IO.total;
  const rows = [{k: 'wait', t: 'pin 1 wait for data'}, {k: 'read', t: 'pin 2 read'}, {k: 'transform', t: 'pin 3 transform'}, {k: 'lcd', t: 'pin 4 display write'}];
  const RY = (i: number) => 350 + i * 130, HI = 56;
  // when each pin is high, per round
  const highs = (k: string) => IO.rounds.map((r: any) => {
    const a = k === 'wait' ? r.start : k === 'read' ? r.start + r.wait : k === 'transform' ? r.start + r.wait + r.read : r.start + r.wait + r.read + r.transform;
    return [a, a + r[k]] as [number, number];
  });
  const reveal = span(S, 'four', 'shrink', 0, -10);
  const xr = X0 + XW * reveal;
  const trace = (k: string, y: number) => {
    let d = `M ${X0} ${y}`;
    for (const [a, b] of highs(k)) { if (b <= a) continue; d += ` L ${X0 + a * ms} ${y} L ${X0 + a * ms} ${y - HI} L ${X0 + b * ms} ${y - HI} L ${X0 + b * ms} ${y}`; }
    return d + ` L ${X0 + XW} ${y}`;
  };
  // calipers: the wait trace, round by round, then the display write
  const cal = S.on('shrink') ? Math.min(3, Math.floor(since(S, 'shrink') / 22)) : -1;
  const onLcd = S.on('why');
  const lcdOpen = ez(S, 'why', 24, 10);
  const wr = cal >= 0 ? IO.rounds[cal] : null;
  const calX = onLcd ? X0 + (IO.rounds[2].start + IO.rounds[2].wait + 10) * ms : wr ? X0 + wr.start * ms : 0;
  const calW = onLcd ? lerp(IO.rounds[2].wait * ms, IO.lcd * ms, lcdOpen) : wr ? Math.max(2, wr.wait * ms * ez(S, 'shrink', 10, cal * 22)) : 0;
  const calY = onLcd ? lerp(RY(0), RY(3), ez(S, 'why', 10)) : RY(0);
  return <>
    <H>A pin for every step</H>
    <div style={{position: 'absolute', left: 100, top: 190, width: 1720, height: 640, background: '#0b1410', border: '3px solid #2b3a32', borderRadius: 14, opacity: ez(S, 'pin', 14)}} />
    <Svg>
      <g opacity={ez(S, 'pin', 14)}>
        {Array.from({length: 17}, (_, i) => <line key={'v' + i} x1={X0 + i * XW / 16} x2={X0 + i * XW / 16} y1={200} y2={820} stroke={rgba(C.scope, 0.1)} strokeWidth={1.5} />)}
        {rows.map((r, i) => <line key={'h' + i} x1={X0} x2={X0 + XW} y1={RY(i)} y2={RY(i)} stroke={rgba(C.scope, 0.15)} strokeWidth={1.5} />)}
      </g>
      <defs><clipPath id="rev"><rect x={X0 - 4} y={190} width={xr - X0 + 4} height={640} /></clipPath></defs>
      <g clipPath="url(#rev)">
        {rows.map((r, i) => <path key={r.k} d={trace(r.k, RY(i))} fill="none" stroke={C.scope} strokeWidth={4} strokeLinejoin="round" />)}
      </g>
      {S.on('four') && reveal < 1 ? <line x1={xr} x2={xr} y1={200} y2={820} stroke={rgba(C.scope, 0.5)} strokeWidth={2} /> : null}
      {/* the calipers */}
      {cal >= 0 ? <g transform={`translate(${calX},${calY - HI - 26})`}>
        <rect x={-10} y={-26} width={calW + 20} height={14} rx={4} fill="#c8cdd0" stroke={STROKE} strokeWidth={2} />
        <path d={`M 0 -14 L 0 34 L -10 20 L -10 -14 Z`} fill="#c8cdd0" stroke={STROKE} strokeWidth={2} />
        <path d={`M ${calW} -14 L ${calW} 34 L ${calW + 10} 20 L ${calW + 10} -14 Z`} fill="#c8cdd0" stroke={STROKE} strokeWidth={2} />
      </g> : null}
    </Svg>
    {rows.map((r, i) => <Lab key={r.k} x={124} y={RY(i) - HI / 2} s={24} c={C.scope} o={ez(S, 'four', 10, i * 6)}>{r.t}</Lab>)}
    {cal >= 0 && !onLcd ? <Lab x={calX + calW / 2} y={RY(0) - HI - 76} s={26} c={C.paper} anchor="m" bg>{wr!.wait === 0 ? 'nothing' : `${wr!.wait} ms`}</Lab> : null}
    {onLcd ? <Lab x={calX + calW / 2} y={calY - HI - 76} s={26} c={C.paper} anchor="m" bg o={lcdOpen}>{IO.lcd} of {IO.work} ms</Lab> : null}
    <Pane at="shrink" x={100} y={856} w={760} s={28} nowrap>wait: {IO.waits.slice(0, 4).join(', ')} ms</Pane>
    <Pane at="why" x={900} y={856} w={760} s={28} nowrap>display write: {IO.lcd} of every {IO.work} ms</Pane>
    <ForEx x={1690} y={872} at="shrink" />
    <Illus x={1600} y={140} />
  </>;
};

// ================================================================ S0303 The lap counter
const PROFILE = `profile.start = TimeNow();
ImportantFunction();
profile.end = TimeNow();
profile.sum += profile.end - profile.start;
profile.count++;`;
const TM = V.timer;
export const S0303: React.FC = () => {
  const S = useS();
  const OX = 1380, OY = 560, ORX = 330, ORY = 150; // the loop of trail
  // laps: one slow lap from {thousand}, then faster and faster to a thousand by {total}
  const a = S.at('thousand'), b = S.at('total');
  const t = clamp01((S.f - a) / Math.max(1, b - a));
  const laps = S.on('thousand') ? Math.min(TM.runs, t < 0.25 ? t / 0.25 : 1 + (TM.runs - 1) * Math.pow((t - 0.25) / 0.75, 3)) : 0;
  const lapsDone = Math.floor(laps);
  const speed = (TM.runs - 1) * 3 * Math.pow(Math.max(0, (t - 0.25) / 0.75), 2) / 0.75 / Math.max(1, b - a);
  const blur = clamp01((speed - 0.25) * 3);
  const ang = (laps % 1) * Math.PI * 2;
  const wx = OX + Math.sin(ang) * ORX, wy = OY + Math.cos(ang) * ORY;
  const dir = Math.cos(ang) >= 0 ? 0 : 1;
  const total = S.on('total') ? TM.total : Math.round(TM.total * laps / TM.runs);
  const trailGone = ez(S, 'nothing', 20);
  const zeroStart = S.at('nothing', 24);
  const zeroP = clamp01((S.f - zeroStart) / 12);
  const onLap = S.on('one') && !S.on('total');
  return <>
    <H>A stopwatch on one leg</H>
    <Code x={100} y={190} w={860} s={26} code={PROFILE} at="t0" hl={[{at: 'read', a: 0}, {at: 'call', a: 1}, {at: 'again', a: 2}, {at: 'add', a: 3, b: 4}]} />
    <Svg>
      <g opacity={1 - trailGone}>
        <ellipse cx={OX} cy={OY} rx={ORX} ry={ORY} fill="none" stroke="#3a3328" strokeWidth={14} />
        <ellipse cx={OX} cy={OY} rx={ORX} ry={ORY} fill="none" stroke="#4a4234" strokeWidth={4} strokeDasharray="4 14" />
        <line x1={OX} x2={OX} y1={OY + ORY - 22} y2={OY + ORY + 22} stroke={C.paper} strokeWidth={5} />
        {blur > 0 ? <ellipse cx={OX} cy={OY} rx={ORX} ry={ORY} fill="none" stroke={C.orange} strokeWidth={10} opacity={0.6 * blur} /> : null}
        {S.on('thousand') ? <g opacity={1 - blur}><PackSide x={wx} y={wy} s={0.2} step={laps * 8} walking={1} turn={dir} /></g> : null}
      </g>
      {/* the lap counter at the start line */}
      <g transform={`translate(${OX - 110},${OY + ORY + 40})`} opacity={1 - trailGone}>
        <rect width={220} height={64} rx={10} fill="#1d2420" stroke={C.dim} strokeWidth={3} />
        {String(lapsDone).padStart(4, '0').split('').map((d, i) => <g key={i}><rect x={14 + i * 50} y={10} width={42} height={44} rx={5} fill="#e9e3d2" /><text x={35 + i * 50} y={44} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={32} fill={C.ink}>{d}</text></g>)}
      </g>
      {/* the coarse stopwatch: whole milliseconds only */}
      <Stopwatch x={1000} y={760} s={1.25} a={onLap ? (S.f * 37) % 360 : 0} txt={S.on('nothing', 24) ? (zeroP >= 1 ? '0 ms' : '…') : S.on('one') ? `${TM.one} ms` : '- ms'} o={ez(S, 'one', 14)} />
    </Svg>
    {S.on('thousand') ? <Lab x={OX} y={OY + ORY + 132} s={22} c={C.dim} anchor="m" o={1 - trailGone}>laps</Lab> : null}
    {/* the total wheel and the fraction bar */}
    {S.on('total', -30) && !S.on('each') ? <div style={{position: 'absolute', left: 1130, top: 250, opacity: li(S, 'total', 12, -30) * (1 - trailGone), fontFamily: MONO, fontSize: 44, fontWeight: 800, color: C.paper, background: '#1d2420', border: `2px solid ${C.dim}`, borderRadius: 12, padding: '6px 18px', whiteSpace: 'nowrap'}}>{n(total)} ms</div> : null}
    {S.on('each') ? <div style={{position: 'absolute', left: 1130, top: 250, opacity: li(S, 'each', 12) * (1 - trailGone), display: 'flex', alignItems: 'center', gap: 18, fontFamily: MONO, fontSize: 44, fontWeight: 800, color: C.paper, background: '#1d2420', border: `2px solid ${C.orange}`, borderRadius: 12, padding: '6px 18px', whiteSpace: 'nowrap'}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}><span>{n(TM.total)}</span><span style={{height: 4, width: '100%', background: C.paper, margin: '2px 0'}} /><span>{n(TM.runs)}</span></div>
      <span>=</span><span style={{color: C.orange}}>{TM.each} ms</span>
    </div> : null}
    {S.on('nothing', 24) ? <Lab x={1000} y={860} s={24} c={C.mossL} anchor="m" o={zeroP}>time nothing: 0</Lab> : null}
    <Bullets x={100} y={470} w={760} s={27} gap={16} items={[
      {at: 'one', t: <>1 run: {TM.one} ms · {n(TM.runs)} runs: {n(TM.total)} ms → {TM.each} ms each</>},
      {at: 'nothing', t: 'test it: time nothing, get 0'},
      {at: 'whole', t: 'or start once, and time whole passes of the loop'},
    ]} />
    <Illus x={100} y={968} />
  </>;
};

// ================================================================ S0304 Around the clock face
const SF = V.sampling_face;
const ARC_C: Record<string, string> = {wait: '#8e9a93', read: C.skyL, transform: C.mossL, lcd: C.orange};
const ARC_T: Record<string, string> = {wait: 'wait', read: 'read', transform: 'transform', lcd: 'display write'};
export const S0304: React.FC = () => {
  const S = useS();
  const CX = 600, CY = 590, R = 250;
  // arcs in order round the face, from the share of the samples each got
  let acc = 0;
  const arcs = SF.order.map((k: string) => { const a0 = acc; acc += SF.share[k]; return {k, a0, a1: acc}; });
  const arcOf = (ph: number) => arcs.find((a: any) => ph >= a.a0 && ph < a.a1)!.k;
  const radial = d3.lineRadial<[number, number]>().angle(d => d[0]).radius(d => d[1]).curve(d3.curveLinear);
  const arcPath = (a0: number, a1: number, r: number) => radial(d3.range(0, 41).map(i => [(a0 + (a1 - a0) * i / 40) * Math.PI * 2, r] as [number, number])) as string;
  // snapshots: from {snap}, a thousand of them over five seconds; tick j lands at phase j·φ mod 1
  const winLen = 150;
  const nT = S.on('snap') ? Math.round(SF.n * Math.pow(clamp01(since(S, 'snap') / winLen), 1.6)) : 0;
  const fxOn = S.on('snap') && !S.on('snap', winLen);
  const block = Math.max(1, Math.round(64 / Math.sqrt(1 + nT / 6)));
  const showArcs = S.on('snap');
  const ticks = Array.from({length: Math.min(nT, 400)}, (_, j) => (j * SF.phi) % 1);
  const face = (r: number, c: string, o: number) => <g>
    <circle cx={0} cy={0} r={r + 34} fill="#141b18" stroke={C.line} strokeWidth={3} opacity={o} />
    {Array.from({length: 12}, (_, i) => <line key={i} x1={0} x2={0} y1={-r - 30} y2={-r - 18} stroke={C.dim} strokeWidth={3} transform={`rotate(${i * 30})`} />)}
  </g>;
  const W = 2 * R + 160;
  const faceSvg = <svg width={W} height={W}>
    <g transform={`translate(${W / 2},${W / 2})`}>
      {face(R, C.line, 1)}
      {showArcs ? arcs.map((a: any) => <path key={a.k} d={arcPath(a.a0, a.a1, R)} fill="none" stroke={ARC_C[a.k]} strokeWidth={50} />) : <circle r={R} fill="none" stroke={C.line} strokeWidth={50} strokeDasharray="10 14" />}
      {ticks.map((ph, j) => <line key={j} x1={0} x2={0} y1={-R + 30} y2={-R + 60} stroke={ARC_C[arcOf(ph)]} strokeWidth={2} opacity={0.8} transform={`rotate(${ph * 360})`} />)}
    </g>
  </svg>;
  // the camera clipped to the strap flashes on a few snaps
  const flash = S.on('snap') && fxOn && (since(S, 'snap') % 7) < 2;
  // the ghost camera at 2 Hz on a 10 Hz loop: every tick lands at the same angle
  const ghost = ez(S, 'share', 20);
  return <>
    <H>Snapshots at odd moments</H>
    {fxOn ? <Fx x={CX - W / 2} y={CY - W / 2} w={W} h={W} effects={[pixelate({blockSize: block})]}>{faceSvg}</Fx>
      : <div style={{position: 'absolute', left: CX - W / 2, top: CY - W / 2, width: W, height: W}}>{faceSvg}</div>}
    <Svg>
      {/* the pack with a tiny camera on its strap */}
      <PackSide x={1080} y={540} s={0.36} step={S.f / 30} walking={1}
        clip={<g transform="translate(-40,-470)"><rect x={-22} y={-16} width={44} height={32} rx={6} fill="#2a2f2b" stroke={C.dim} strokeWidth={2} /><circle r={10} fill="#4a5a66" stroke={C.dim} strokeWidth={2} />{flash ? <circle r={40} fill={rgba('#ffffff', 0.6)} /> : null}</g>} />
      {/* the ghost camera's dial */}
      {S.on('share') ? <g transform={`translate(1120,780)`} opacity={ghost * 0.85}>
        <circle r={110} fill="#141b18" stroke={C.line} strokeWidth={3} strokeDasharray="6 6" />
        <circle r={80} fill="none" stroke={rgba(C.dim, 0.4)} strokeWidth={22} />
        {Array.from({length: 40}, (_, j) => <line key={j} x1={0} x2={0} y1={-70} y2={-92 - j * 0.6} stroke={C.red} strokeWidth={2} opacity={0.5} transform={`rotate(${(j * (10 / 2)) % 1 * 360 + 40})`} />)}
      </g> : null}
    </Svg>
    {S.on('share') ? arcs.map((a: any) => { const mid = (a.a0 + a.a1) / 2 * Math.PI * 2; const rr = R + (a.k === 'read' ? 120 : 90); return <Lab key={a.k} x={CX + Math.sin(mid) * rr} y={CY - Math.cos(mid) * rr} s={24} c={ARC_C[a.k]} anchor="m" bg o={li(S, 'share', 12)}>{ARC_T[a.k]} {SF.pct[a.k]}%</Lab>; }) : null}
    {S.on('snap') ? <Lab x={CX} y={CY} s={26} c={C.paper} anchor="m" o={li(S, 'snap', 10)} style={{fontFamily: MONO}}>{n(nT)}</Lab> : null}
    {S.on('share') ? <Lab x={1120} y={920} s={22} c={C.dim} anchor="m" o={ghost}>a 2 Hz camera: every tick at one angle</Lab> : null}
    <Bullets x={1280} y={220} w={560} s={26} gap={14} items={[
      {at: 'odd', t: <>a timer at an odd rate: {SF.odd_hz} Hz, if others run at {SF.others[0]} and {SF.others[1]} Hz (not 1, 2, 3 or 5)</>},
      {at: 'snap', t: 'each tick: save the return address'},
      {at: 'map', t: 'look it up in the map, and count'},
      {at: 'share', t: <>display write {SF.pct.lcd}% · wait {SF.pct.wait}% · transform {SF.pct.transform}% · read {SF.pct.read}%</>},
    ]} />
    {S.on('share') ? <Lab x={1280} y={640} s={22} c={C.orange} o={li(S, 'share', 12)} hand>for example, {n(SF.n)} samples</Lab> : null}
    <Illus x={100} y={968} />
  </>;
};
