// Cold open (S0001, S0002): the layout under the work lamp, and the track plan with its four questions.
import React from 'react';
import {C, FONT, MONO, H, Svg, rgba, useS, In, T} from '../kit';
import {Illus} from '../fx';
import {V} from '../values';
import {Layout, Loco, RX, ride, view, clamp01, lerp, smooth, mix, toScreen} from '../rail';
import {Controller} from '../parts';
import {ez, li, since, span} from '../motifs';

// ================================================================ S0001 The first move
/** The cold open's run: full power from rest (the plant's own shape, v = top (1 - e^(-t/tau))), timed to hit the buffers on "bumps". */
export const coldRun = (S: ReturnType<typeof useS>) => {
  const f0 = S.at('knob', 10), f1 = S.at('bump');
  const tau = V.pid.plant.tau_s, T = (f1 - f0) / 30;
  const D = RX.stop - 1 - RX.start;
  const vtop = D / (T - tau * (1 - Math.exp(-T / tau)));
  const t = Math.max(0, (S.f - f0) / 30);
  const raw = vtop * (t - tau * (1 - Math.exp(-t / tau)));
  const hit = S.f >= f1;
  const k = (S.f - f1) / 30;
  // a small rebound off the buffer stop, damped
  const back = hit ? -10 * Math.exp(-k * 6) * Math.sin(Math.min(Math.PI, k * 14)) : 0;
  const x = RX.start + Math.min(D, raw) + back;
  const v = hit ? 0 : vtop * (1 - Math.exp(-t / tau));
  // the body pitches back as it lurches away, and nose-down at the bump
  const pitch = (t > 0 && !hit ? 5 * Math.exp(-t * 2.2) * Math.cos(t * 9) : 0) + (hit ? -4 * Math.exp(-k * 5) * Math.cos(k * 16) : 0);
  return {x, dist: Math.min(D, raw) + back, v, pitch, hit};
};
export const S0001: React.FC = () => {
  const S = useS();
  // the lamp clicks on, with one flicker
  const lamp = S.f < 8 ? 0 : S.f < 11 ? 0.6 : S.f < 13 ? 0.15 : ez(S, 13, 10);
  const duty = 100 * smooth(clamp01(since(S, 'knob') / 9));
  const r = coldRun(S);
  const rd = ride(r.x);
  // the camera follows the run across the table, from the start to the buffer stop
  const cx = lerp(1700, 2880, smooth(clamp01((r.x - RX.start) / (RX.stop - RX.start))));
  const cam = {x: cx, y: 543, k: 0.7};
  const tIn = S.sp('easy', 0, {damping: 14, stiffness: 90});
  return <>
    <Svg>
      <g transform={view(cam.x, cam.y, cam.k)}>
        <Layout lamp={lamp} lit={lamp} dent={r.hit ? clamp01(since(S, 'bump') / 6) : 0}>
          <Loco x={r.x} y={rd.y} rot={-rd.rot} dist={r.dist} pitch={r.pitch} />
        </Layout>
      </g>
    </Svg>
    {S.on('easy') ? <div style={{position: 'absolute', left: 0, right: 0, top: 150 - (1 - tIn) * 60, textAlign: 'center', opacity: Math.min(1, tIn * 1.4)}}>
      <T s={124} w={800} center style={{letterSpacing: -2, textShadow: '0 10px 40px rgba(0,0,0,0.8)'}}>Stop on the Mark</T>
      <T s={34} w={500} c={C.dim} center style={{marginTop: 8}}>how software makes a thing move, smoothly, and stop where it should</T>
    </div> : null}
    <Controller duty={duty} />
    <Illus x={100} y={972} at={20} />
  </>;
};

// ================================================================ S0002 Four questions: the track plan
/** The layout as a flat track plan in thin steel lines (screen units). hot: which of the four places are lit (0..1 each). */
const PLAN = {x1: 130, y1: 250, x2: 1790, y2: 820, main: 740, stop: 1700, mark: 1470, pts: 620, grade: 1020, tt: [300, 470] as [number, number]};
export const TrackPlan: React.FC<{hot: number[]; mark?: number}> = ({hot, mark = 0}) => {
  const P = PLAN, st = C.steel;
  const glow = (i: number) => hot[i] || 0;
  const G = ({i, children}: {i: number; children: React.ReactNode}) => <g style={{filter: glow(i) > 0.05 ? `drop-shadow(0 0 ${10 * glow(i)}px ${rgba(C.brass, 0.9)})` : undefined}}>{children}</g>;
  const sleepers = (x1: number, x2: number, y: number) => Array.from({length: Math.floor((x2 - x1) / 18)}, (_, i) => <line key={i} x1={x1 + i * 18} x2={x1 + i * 18} y1={y - 9} y2={y + 9} stroke={rgba(st, 0.35)} strokeWidth={2} />);
  const hc = (i: number, base: string) => mix(base, C.brass, glow(i));
  return (
    <g>
      <rect x={P.x1} y={P.y1} width={P.x2 - P.x1} height={P.y2 - P.y1} rx={18} fill={rgba(C.baize, 0.55)} stroke={rgba(C.steel, 0.5)} strokeWidth={2.5} />
      {/* town blocks at the back */}
      {[[700, 280, 130, 90], [850, 290, 100, 70], [970, 275, 140, 95], [1130, 288, 110, 72]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} rx={4} fill="none" stroke={rgba(st, 0.45)} strokeWidth={2} />)}
      {/* main line with its sleepers */}
      {sleepers(170, P.stop, P.main)}
      <line x1={170} y1={P.main - 5} x2={P.stop} y2={P.main - 5} stroke={st} strokeWidth={2.5} />
      <line x1={170} y1={P.main + 5} x2={P.stop} y2={P.main + 5} stroke={st} strokeWidth={2.5} />
      {/* level crossing */}
      <rect x={840} y={P.main - 40} width={60} height={80} fill="none" stroke={rgba(st, 0.5)} strokeWidth={2} strokeDasharray="6 6" />
      {/* points, siding to the shed, and the turntable */}
      <G i={0}>
        <path d={`M ${P.pts} ${P.main} C ${P.pts - 80} ${P.main} ${P.pts - 150} ${P.main - 150} ${P.pts - 240} ${P.main - 190}`} fill="none" stroke={hc(0, st)} strokeWidth={3} />
        <circle cx={P.pts} cy={P.main} r={10} fill="none" stroke={hc(0, st)} strokeWidth={3} />
        <circle cx={P.tt[0]} cy={P.tt[1]} r={78} fill={rgba('#0d1210', 0.5)} stroke={hc(0, st)} strokeWidth={3} />
        {Array.from({length: 8}, (_, i) => { const a = i * Math.PI / 4; return <line key={i} x1={P.tt[0] + Math.cos(a) * 80} y1={P.tt[1] + Math.sin(a) * 80} x2={P.tt[0] + Math.cos(a) * 120} y2={P.tt[1] + Math.sin(a) * 120} stroke={hc(0, st)} strokeWidth={2.5} />; })}
        <line x1={P.tt[0] - 74} y1={P.tt[1]} x2={P.tt[0] + 74} y2={P.tt[1]} stroke={hc(0, st)} strokeWidth={6} />
      </G>
      <G i={1}>
        <rect x={400} y={310} width={210} height={110} rx={4} fill={rgba('#000', 0.25)} stroke={hc(1, st)} strokeWidth={3} />
        {[0, 1].map(k => <line key={k} x1={430} x2={590} y1={345 + k * 40} y2={345 + k * 40} stroke={hc(1, st)} strokeWidth={2} />)}
        <path d={`M 590 385 C 620 400 ${P.pts - 240} ${P.main - 210} ${P.pts - 240} ${P.main - 190}`} fill="none" stroke={hc(1, st)} strokeWidth={2.5} />
      </G>
      {/* gradient: chevrons along the climb, the station and its platform with the mark */}
      <G i={3}>
        {Array.from({length: 9}, (_, i) => { const x = P.grade + 30 + i * 70; return <path key={i} d={`M ${x} ${P.main + 26} l 18 10 l -18 10`} fill="none" stroke={hc(3, st)} strokeWidth={2.5} />; })}
        <rect x={1260} y={P.main - 52} width={360} height={30} rx={3} fill={rgba('#9a9690', 0.25)} stroke={hc(3, st)} strokeWidth={2.5} />
        <rect x={1300} y={P.main - 160} width={280} height={90} rx={4} fill={rgba('#000', 0.25)} stroke={hc(3, st)} strokeWidth={3} />
        <rect x={P.stop} y={P.main - 18} width={14} height={36} fill={hc(3, C.beam)} />
      </G>
      <line x1={P.mark} y1={P.main - 54} x2={P.mark} y2={P.main - 20} stroke={C.mark} strokeWidth={5} />
      <circle cx={P.mark} cy={P.main - 62} r={7 + 5 * mark} fill={C.mark} opacity={0.7 + 0.3 * mark} />
      {mark > 0 ? <circle cx={P.mark} cy={P.main - 40} r={34} fill="none" stroke={C.mark} strokeWidth={3} opacity={mark} /> : null}
      {/* controller and its transformer, off the table edge */}
      <G i={2}>
        <path d={`M ${P.stop - 260} ${P.main + 5} V 880 H 1500`} fill="none" stroke={hc(2, rgba(st, 0.8))} strokeWidth={3} />
        <rect x={1340} y={850} width={130} height={90} rx={8} fill={rgba('#000', 0.3)} stroke={hc(2, st)} strokeWidth={3} />
        {[0, 1, 2, 3].map(k => <line key={k} x1={1355 + k * 30} x2={1355 + k * 30} y1={862} y2={928} stroke={hc(2, st)} strokeWidth={2} />)}
      </G>
    </g>
  );
};
const Q4 = [
  {q: 'What makes it move?', x: 210, y: 610, at: 'q1'},
  {q: 'Where is it?', x: 400, y: 268, at: 'q2'},
  {q: 'How hard do we push?', x: 930, y: 890, at: 'q3'},
  {q: 'How should it move?', x: 1140, y: 492, at: 'q4'},
];
export const S0002: React.FC = () => {
  const S = useS();
  const rise = smooth(clamp01(since(S, 't0', 4) / 34));
  const side = 1 - smooth(clamp01(since(S, 't0') / 26));
  const r = {x: RX.stop - 1};
  const rd = ride(r.x);
  const hot = Q4.map(q => S.on(q.at) ? ez(S, q.at, 12) * (0.55 + 0.45 * Math.exp(-since(S, q.at) / 40)) : 0);
  return <>
    {side > 0 ? <Svg style={{opacity: side, transform: `scaleY(${lerp(0.25, 1, side)})`, transformOrigin: '50% 92%'}}>
      <g transform={view(2880, 543, 0.7)}><Layout dent={1}><Loco x={r.x} y={rd.y} rot={-rd.rot} /></Layout></g>
    </Svg> : null}
    <div style={{position: 'absolute', inset: 0, perspective: 1500, perspectiveOrigin: '50% 30%', opacity: clamp01(rise * 1.6)}}>
      <div style={{position: 'absolute', inset: 0, transform: `rotateX(${lerp(72, 0, rise)}deg)`, transformOrigin: '50% 85%'}}>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', inset: 0, overflow: 'visible'}}><TrackPlan hot={hot} mark={S.on('end') ? ez(S, 'end', 16) : 0} /></svg>
      </div>
    </div>
    <H at={'four'}>Four questions</H>
    {Q4.map((q, i) => <In key={i} at={q.at} x={q.x} y={q.y} from="pop">
      <div style={{display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(12,14,17,0.88)', border: `2px solid ${rgba(C.brass, 0.7)}`, borderRadius: 12, padding: '8px 18px', whiteSpace: 'nowrap'}}>
        <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.bg, background: C.brass, borderRadius: 999, width: 36, height: 36, display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</span>
        <span style={{fontFamily: FONT, fontWeight: 700, fontSize: 32, color: C.text}}>{q.q}</span>
      </div>
    </In>)}
    <Controller duty={0} dim={0} />
    <Illus x={100} y={972} at={20} />
  </>;
};
