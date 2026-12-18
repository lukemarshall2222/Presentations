// A few ships at a time (S0801 to S0803).
import React from 'react';
import {irisWipe} from '@remotion/effects/iris-wipe';
import {C, FONT, MONO, HAND, H, Svg, rgba, rnd, useS} from '../kit';
import {Illus, Fx} from '../fx';
import {V, n} from '../values';
import {Defs, Ship, ShipTop, Lamp, PaperLabel, Water, worldT, lerp, clamp01, smooth, since} from '../world';
import {Pane} from '../motifs';

// ================================================================ S0801 The iris
// The fleet is a sunflower of ship dots: point m sits at radius c * sqrt(m + 0.5), so exactly N ships lie inside
// radius c * sqrt(N). With c = 1 / sqrt(fleet), a ring holding a share s of the fleet has radius sqrt(s) (values.json).
const P8 = {cx: 800, cy: 640, R: 360};
const GA = Math.PI * (3 - Math.sqrt(5));
const RINGS: {label: string; count: number; r: number}[] = (V.rings.rings as [string, number][]).map(([k, c]) => ({
  label: k === 'desk' ? 'your desk' : k === 'team' ? 'your team' : k === 'company' ? 'the company' : k, count: c, r: Math.sqrt(c / V.rings.fleet),
}));
const C8 = 1 / Math.sqrt(V.rings.fleet);
const OPEN = 22, TICK = 16, PEN = 12;
const MINSP = 24;
const logLerp = (a: number, b: number, t: number) => Math.exp(lerp(Math.log(a), Math.log(b), t));
const ZA = 290 / RINGS[2].r, ZB = 320 / RINGS[3].r, ZC = 320 / RINGS[4].r, ZD = 350 / RINGS[5].r;
/** Ship dots of one sunflower level (each dot is 4^k ships), on screen, inside screen radius rMax. */
const levelDots = (k: number, Z: number, rMax: number) => {
  const ck = C8 * Math.pow(2, k), out: [number, number][] = [];
  const mMax = Math.min(Math.pow(1 / ck, 2), Math.pow(rMax / (Z * ck), 2) + 2);
  for (let m = 0; m < mMax; m++) {
    const r = ck * Math.sqrt(m + 0.5) * (m === 0 && k === 0 ? 0 : 1), a = m * GA + k * 0.7;
    out.push([P8.cx + Z * r * Math.cos(a), P8.cy + Z * r * Math.sin(a)]);
  }
  return out;
};
const DotField: React.FC<{Z: number; rMax: number; color: string; dx?: number; dy?: number}> = ({Z, rMax, color, dx = 0, dy = 0}) => {
  const sp0 = Z * C8 * Math.sqrt(Math.PI);
  const L = Math.log2(MINSP / sp0);
  const k0 = Math.max(0, Math.floor(L)), fr = L < 0 ? 0 : smooth(L - k0);
  const lv = (k: number, o: number) => {
    if (o <= 0.01) return null;
    const sp = sp0 * Math.pow(2, k), rad = Math.max(1.4, Math.min(6.5, sp * 0.2));
    return <g key={k} opacity={o}>{levelDots(k, Z, rMax).map(([x, y], i) => <circle key={i} cx={x - dx} cy={y - dy} r={rad} fill={color} />)}</g>;
  };
  return <g>{lv(k0, 1 - fr)}{lv(k0 + 1, fr)}</g>;
};
export const S0801: React.FC = () => {
  const S = useS();
  const f = S.f;
  const opens = [S.at('desk', 6), S.at('team', 6), S.at('company', 6), S.at('public', 42), S.at('millions', 38), S.at('stages', -18)];
  const zooms: [number, number, number, number][] = [[S.at('public'), 40, ZA, ZB], [S.at('millions'), 36, ZB, ZC], [S.at('stages', -56), 36, ZC, ZD]];
  let Z = ZA;
  for (const [z0, d, a, b] of zooms) if (f >= z0) Z = logLerp(a, b, smooth((f - z0) / d));
  let j = -1;
  opens.forEach((o, i) => { if (f >= o) j = i; });
  const op = j >= 0 ? smooth((f - opens[j]) / OPEN) : 0;
  const rW = j < 0 ? 0 : lerp(j === 0 ? 0 : RINGS[j - 1].r, RINGS[j].r, op);
  const rS = rW * Z;
  const opening = j >= 0 && f < opens[j] + OPEN;
  const FXB = {x: P8.cx - P8.R - 4, y: P8.cy - P8.R - 4, w: 2 * P8.R + 8};
  return <>
    <Svg>
      <Defs />
      <defs>
        <radialGradient id="p8Sea" cx="0.5" cy="0.5" r="0.6"><stop offset="0" stopColor="#173550" /><stop offset="1" stopColor="#0c1a28" /></radialGradient>
        <clipPath id="p8Port"><circle cx={P8.cx} cy={P8.cy} r={P8.R} /></clipPath>
        <clipPath id="p8Iris"><circle cx={P8.cx} cy={P8.cy} r={Math.max(0.01, rS)} /></clipPath>
      </defs>
      <circle cx={P8.cx} cy={P8.cy} r={P8.R + 16} fill="url(#wBrass)" stroke="#3b2c10" strokeWidth={3} />
      <circle cx={P8.cx} cy={P8.cy} r={P8.R} fill="url(#p8Sea)" />
      {S.on('t0', 4) ? <g clipPath="url(#p8Port)" opacity={S.lin('t0', 16, 4)}><DotField Z={Z} rMax={P8.R} color="#5b6d7f" /></g> : null}
      {/* the new charts, held inside the iris between openings */}
      {j >= 0 && !opening ? <g clipPath="url(#p8Iris)"><DotField Z={Z} rMax={Math.min(P8.R, rS + 8)} color="#8fd0ff" /></g> : null}
      {/* while a ring opens, the lit charts lie under the whole port; the iris below cuts its hole in the unlit cover */}
      {opening ? <g clipPath="url(#p8Port)"><DotField Z={Z} rMax={P8.R} color="#8fd0ff" /></g> : null}
      {/* each reached ring stays as a dashed line, shrinking as the view widens */}
      {RINGS.map((rg, i) => {
        if (j < i || (i === j && opening)) return null;
        const rr = rg.r * Z;
        if (rr < 5 || rr > P8.R + 2) return null;
        return <circle key={i} cx={P8.cx} cy={P8.cy} r={rr} fill="none" stroke={C.brass} strokeWidth={2.5} strokeDasharray="8 6" opacity={0.85} />;
      })}
      {/* the all-clear pennant on the newest ring, once its count has settled */}
      {j >= 0 ? (() => {
        const p = clamp01((f - opens[j] - OPEN - TICK) / PEN);
        const next = j + 1 < opens.length ? Math.min(opens[j + 1], ...zooms.map(z => z[0]).filter(z => z > opens[j])) : 1e9;
        const o = 1 - clamp01((f - next + 6) / 6);
        if (p <= 0 || o <= 0) return null;
        const x = P8.cx, y = P8.cy - rS;
        return <g opacity={o}>
          <line x1={x} y1={y} x2={x} y2={y - 46 * p} stroke="#c9bfa8" strokeWidth={3} />
          <path d={`M ${x} ${y - 46 * p} l 30 7 l -30 7 Z`} fill={C.green} stroke="#0b1118" strokeWidth={1.5} />
        </g>;
      })() : null}
    </Svg>
    {/* irisWipe hides what lies inside its radius: the unlit port (same sea, same dots) is the cover, so the hole shows the lit charts */}
    {opening ? <Fx x={FXB.x} y={FXB.y} w={FXB.w} h={FXB.w} effects={[irisWipe({center: [0.5, 0.5], points: 64, outerRadius: Math.max(0.5, rS), feather: 1.5})]}>
      <div style={{position: 'absolute', left: 0, top: 0, width: FXB.w, height: FXB.w, clipPath: `circle(${P8.R}px at ${FXB.w / 2}px ${FXB.w / 2}px)`,
        background: `radial-gradient(circle ${1.2 * P8.R}px at ${FXB.w / 2}px ${FXB.w / 2}px, #173550 0%, #0c1a28 100%)`}}>
        <svg width={FXB.w} height={FXB.w} style={{position: 'absolute', left: 0, top: 0}}><DotField Z={Z} rMax={P8.R} color="#5b6d7f" dx={FXB.x} dy={FXB.y} /></svg>
      </div>
    </Fx> : null}
    {/* the ledger: each ring's count settles before the next opens */}
    {RINGS.map((rg, i) => {
      if (j < i) return null;
      const tk = clamp01((f - opens[i] - OPEN) / TICK);
      const shown = i === 0 ? rg.count : Math.round(lerp(RINGS[i - 1].count, rg.count, tk));
      const pen = clamp01((f - opens[i] - OPEN - TICK) / PEN);
      return <div key={i} style={{position: 'absolute', left: 1250, top: 270 + i * 74, display: 'flex', alignItems: 'center', gap: 16, opacity: clamp01((f - opens[i]) / 10)}}>
        <div style={{background: C.panel, border: `1.5px solid ${i === j ? C.brass : C.line}`, borderRadius: 10, padding: '6px 18px', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>
          {rg.label}: <span style={{fontFamily: MONO, color: tk >= 1 ? C.text : C.brass}}>{n(shown)}</span>
        </div>
        <svg width={40} height={46} style={{opacity: pen}}><line x1={6} y1={44} x2={6} y2={44 - 40 * pen} stroke="#c9bfa8" strokeWidth={3} /><path d={`M 6 ${44 - 40 * pen} l 28 7 l -28 7 Z`} fill={C.green} /></svg>
      </div>;
    })}
    <Illus x={1250} y={730} at="desk" t="for example" />
    <H at="t0">Widening circles</H>
  </>;
};

// ================================================================ S0802 Far from the desk
const CH8 = {x: 540, y: 240, w: 1290, h: 770};
const DESK: [number, number] = [930, 610];
const LAND = [
  // west shore with the harbour
  'M 540 240 L 700 240 Q 760 330 820 380 Q 880 450 860 540 Q 900 600 880 680 Q 840 760 760 820 Q 700 870 720 960 L 760 1010 L 540 1010 Z',
  // north-east coast
  'M 1180 240 L 1830 240 L 1830 380 Q 1720 400 1640 360 Q 1540 320 1440 350 Q 1330 380 1250 330 Q 1200 300 1180 240 Z',
  // a southern island
  'M 1010 860 Q 1060 800 1140 820 Q 1200 850 1180 920 Q 1150 980 1070 970 Q 990 950 1010 860 Z',
];
const COAST: [number, number][] = Array.from({length: 11}, (_, i) => {
  const x = 1260 + i * 52;
  return [x, 352 + Math.sin(i * 0.9) * 14 + (i > 6 ? 6 : 0)];
});
type Mark = {k: string; at: string; x: number; y: number; t: string; bx: number; by: number};
const MARKS: Mark[] = [
  {k: '1', at: 'dips', x: 1520, y: 400, t: 'ordinary power dips → a flood of alerts', bx: 1470, by: 450},
  {k: '2', at: 'tz', x: 1700, y: 560, t: 'time zones and summer time', bx: 1760, by: 460},
  {k: '3', at: 'gps', x: 1100, y: 900, t: 'GPS readings far from the desk', bx: 1160, by: 760},
  {k: '4', at: 'fog', x: 1420, y: 800, t: 'salt fog in the sensor readings', bx: 1500, by: 690},
  {k: '5', at: 'batt', x: 1060, y: 330, t: 'one production run draining its battery', bx: 910, by: 300},
];
const Clock: React.FC<{x: number; y: number; h: number; m?: number; r?: number}> = ({x, y, h, m = 0, r = 34}) => {
  const ah = ((h % 12) + m / 60) / 12 * 2 * Math.PI, am = m / 60 * 2 * Math.PI;
  return <g>
    <circle cx={x} cy={y} r={r} fill={C.paper} stroke={C.ink} strokeWidth={3} />
    {Array.from({length: 12}, (_, i) => <line key={i} x1={x + Math.sin(i / 6 * Math.PI) * r * 0.8} y1={y - Math.cos(i / 6 * Math.PI) * r * 0.8} x2={x + Math.sin(i / 6 * Math.PI) * r * 0.92} y2={y - Math.cos(i / 6 * Math.PI) * r * 0.92} stroke={C.ink} strokeWidth={2} />)}
    <line x1={x} y1={y} x2={x + Math.sin(ah) * r * 0.5} y2={y - Math.cos(ah) * r * 0.5} stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
    <line x1={x} y1={y} x2={x + Math.sin(am) * r * 0.75} y2={y - Math.cos(am) * r * 0.75} stroke={C.ink} strokeWidth={2.5} strokeLinecap="round" />
  </g>;
};
export const S0802: React.FC = () => {
  const S = useS();
  const f = S.f;
  // the chart unrolls outward from the desk
  const wide = S.ease('t0', 70, 10);
  const cx0 = DESK[0] - 110, cy0 = DESK[1] - 80;
  const clip = {x: lerp(cx0, CH8.x, wide), y: lerp(cy0, CH8.y, wide), w: lerp(220, CH8.w, wide), h: lerp(160, CH8.h, wide)};
  const line = (m: Mark) => S.ease(m.at, 20);
  const flick = (i: number) => S.on('dips') && !S.on('tz') ? rnd('fl' + i + '-' + Math.floor(f / 3)) > 0.45 : true;
  const fogP = S.ease('fog', 50);
  const needle = S.on('fog', 24) ? (S.on('batt') ? 0.85 : 0.5 + 0.4 * Math.sin(f * 1.7) * Math.cos(f * 0.53)) : 0.25;
  const drain = clamp01((f - S.at('batt', 10)) / 60);
  return <>
    <Svg>
      <Defs />
      <defs><clipPath id="ch8"><rect x={clip.x} y={clip.y} width={clip.w} height={clip.h} rx={8} /></clipPath></defs>
      <rect x={clip.x + 6} y={clip.y + 10} width={clip.w} height={clip.h} rx={8} fill="#000" opacity={0.35} />
      <g clipPath="url(#ch8)">
        <rect x={CH8.x} y={CH8.y} width={CH8.w} height={CH8.h} fill="url(#wPaper)" />
        {Array.from({length: 8}, (_, i) => <line key={'v' + i} x1={CH8.x + (i + 1) * 160} y1={CH8.y} x2={CH8.x + (i + 1) * 160} y2={CH8.y + CH8.h} stroke="#d3c7aa" strokeWidth={1.5} />)}
        {Array.from({length: 4}, (_, i) => <line key={'h' + i} x1={CH8.x} y1={CH8.y + (i + 1) * 154} x2={CH8.x + CH8.w} y2={CH8.y + (i + 1) * 154} stroke="#d3c7aa" strokeWidth={1.5} />)}
        {LAND.map((d, i) => <path key={i} d={d} fill="#cdbf9c" stroke="#8d7b56" strokeWidth={2.5} />)}
        {/* the desk: a dot at the harbour */}
        <circle cx={DESK[0]} cy={DESK[1]} r={11} fill={C.brass} stroke="#3b2c10" strokeWidth={2.5} />
        <PaperLabel x={DESK[0]} y={DESK[1] + 46} t="desk" size={24} />
        {/* dotted lines back to the desk */}
        {MARKS.map(m => S.on(m.at) ? <line key={m.k} x1={DESK[0]} y1={DESK[1]} x2={lerp(DESK[0], m.x, line(m))} y2={lerp(DESK[1], m.y, line(m))} stroke="#6b5c3e" strokeWidth={3} strokeDasharray="3 9" strokeLinecap="round" /> : null)}
        {/* 1: lamps flicker along a coast, and alerts flood back */}
        {S.on('dips') ? <g opacity={S.lin('dips', 12)}>
          {COAST.map(([x, y], i) => <Lamp key={i} x={x} y={y} r={6} kind={flick(i) ? 'lamp' : 'off'} />)}
          {S.on('dips', 16) && !S.on('tz') ? Array.from({length: 26}, (_, k) => {
            const u = ((f - S.at('dips', 16)) * 0.025 - k * 0.04);
            if (u < 0 || u > 1) return null;
            return <circle key={k} cx={lerp(MARKS[0].x, DESK[0], u)} cy={lerp(MARKS[0].y, DESK[1], u)} r={6} fill={C.red} />;
          }) : null}
        </g> : null}
        {/* 2: a date line between two clocks that disagree */}
        {S.on('tz') ? <g opacity={S.lin('tz', 12)}>
          <line x1={1700} y1={420} x2={1700} y2={700} stroke={C.red} strokeWidth={3} strokeDasharray="12 8" />
          <Clock x={1630} y={560} h={11} m={0} />
          <Clock x={1770} y={560} h={S.on('tz', 30) ? 1 : 12} m={0} />
          <PaperLabel x={1700} y={732} t="date line" size={22} />
        </g> : null}
        {/* 3: a ship whose position lands on dry land */}
        {S.on('gps') ? <g opacity={S.lin('gps', 12)}>
          <ShipTop x={1000} y={760} s={1.6} a={-10} />
          {(() => {
            const p = S.ease('gps', 18, 16);
            const px = 1100, py = lerp(780, 900, p);
            return <g>
              <path d={`M ${px} ${py} l -14 -26 a 16 16 0 1 1 28 0 Z`} fill={C.red} stroke="#0b1118" strokeWidth={2} />
              <circle cx={px} cy={py - 34} r={6} fill={C.paper} />
            </g>;
          })()}
        </g> : null}
        {/* 4: salt fog rolls over a ship, and its needle jumps */}
        {S.on('fog') ? <g opacity={S.lin('fog', 12)}>
          <ShipTop x={1420} y={800} s={1.6} a={8} />
          <g transform={`translate(${1330},${710})`}>
            <path d="M -30 0 A 30 30 0 0 1 30 0" fill={C.paper} stroke={C.ink} strokeWidth={2.5} />
            <line x1={0} y1={0} x2={-Math.cos(needle * Math.PI) * 26} y2={-Math.sin(needle * Math.PI) * 26} stroke={C.red} strokeWidth={3} strokeLinecap="round" />
          </g>
          {Array.from({length: 7}, (_, k) => <ellipse key={k} cx={lerp(1640, 1300, fogP) + k * 42} cy={800 + Math.sin(k * 1.3) * 22} rx={60} ry={30} fill="#e8eef2" opacity={0.75 * fogP} />)}
        </g> : null}
        {/* 5: five ships from one slipway, batteries running low */}
        {S.on('batt') ? <g opacity={S.lin('batt', 12)}>
          <path d="M 950 300 L 1170 300 L 1170 312 L 950 312 Z" fill="#8d7b56" />
          {Array.from({length: 5}, (_, k) => {
            const x = 970 + k * 46, lvl = lerp(1, 0.15 + k * 0.03, drain);
            return <g key={k}>
              <ShipTop x={x + 4} y={350} s={1.1} a={90} wake={false} />
              <rect x={x - 8} y={382} width={22} height={34} rx={3} fill={C.paper} stroke={C.ink} strokeWidth={2} />
              <rect x={x - 3} y={377} width={12} height={5} fill={C.ink} />
              <rect x={x - 5} y={385 + 28 * (1 - lvl)} width={16} height={28 * lvl} fill={lvl < 0.3 ? C.red : C.green} />
            </g>;
          })}
        </g> : null}
        {/* number badges */}
        {MARKS.map(m => S.on(m.at) ? <g key={m.k} opacity={S.lin(m.at, 10)}>
          <circle cx={m.bx} cy={m.by} r={20} fill={C.brass} stroke="#3b2c10" strokeWidth={2} />
          <text x={m.bx} y={m.by + 8} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill="#2a1d08">{m.k}</text>
        </g> : null)}
      </g>
      <rect x={clip.x} y={clip.y} width={clip.w} height={clip.h} rx={8} fill="none" stroke="#8d8574" strokeWidth={2} />
    </Svg>
    {MARKS.map((m, i) => <Pane key={m.k} at={m.at} x={100} y={250 + i * 116} w={410} s={26} nowrap={false}><span style={{color: C.brass, fontWeight: 800}}>{m.k}</span>  {m.t}</Pane>)}
    <H at="t0">What the desk can't show</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};

// ================================================================ S0803 Two tide gauges
const G8 = V.gauge;
const Gauge: React.FC<{x: number; y: number; days: number; verdict: 'ok' | 'bug' | null; vo: number}> = ({x, y, days, verdict, vo}) => {
  // a tide-gauge board (battery level as water height) and the same numbers drawn as a curve
  const lv = G8.level as number[];
  const d = Math.min(lv.length - 1, days);
  const i0 = Math.floor(d), fr = d - i0;
  const now = i0 >= lv.length - 1 ? lv[lv.length - 1] : lerp(lv[i0], lv[i0 + 1], fr);
  const BH = 300, BY = y, BX = x;
  const cx0 = x + 120, cw = 300, cy0 = y, ch = BH;
  const px = (k: number) => cx0 + (k / (lv.length - 1)) * cw, py = (v: number) => cy0 + ch * (1 - v / 100);
  const pts = lv.slice(0, i0 + 1).map((v, k) => `${px(k)},${py(v)}`);
  if (fr > 0 && i0 < lv.length - 1) pts.push(`${px(i0 + fr)},${py(now)}`);
  return <g>
    {/* the board */}
    <rect x={BX} y={BY} width={70} height={BH} fill="#e9dcc0" stroke="#5b4126" strokeWidth={3} />
    <rect x={BX + 3} y={BY + BH * (1 - now / 100)} width={64} height={BH * now / 100} fill={rgba('#3c7fae', 0.85)} />
    {Array.from({length: 11}, (_, k) => <line key={k} x1={BX} y1={BY + k * BH / 10} x2={BX + (k % 5 === 0 ? 30 : 16)} y2={BY + k * BH / 10} stroke="#3b2c10" strokeWidth={2.5} />)}
    <text x={BX + 35} y={BY - 14} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.text}>battery</text>
    {/* the curve */}
    <line x1={cx0} y1={cy0 + ch} x2={cx0 + cw} y2={cy0 + ch} stroke={C.dim} strokeWidth={2} />
    <line x1={cx0} y1={cy0} x2={cx0} y2={cy0 + ch} stroke={C.dim} strokeWidth={2} />
    <line x1={px(G8.update_day)} y1={cy0} x2={px(G8.update_day)} y2={cy0 + ch} stroke={C.brass} strokeWidth={2} strokeDasharray="6 6" />
    <text x={px(G8.update_day)} y={cy0 + ch + 30} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.brass}>update</text>
    <text x={cx0 + cw} y={cy0 + ch + 30} textAnchor="end" fontFamily={FONT} fontWeight={600} fontSize={22} fill={C.dim}>days</text>
    {pts.length > 1 ? <polyline points={pts.join(' ')} fill="none" stroke={C.text} strokeWidth={4} strokeLinejoin="round" /> : null}
    {verdict ? <g opacity={vo}>
      <ellipse cx={cx0 + cw * 0.75} cy={py(67)} rx={100} ry={70} fill="none" stroke={verdict === 'ok' ? C.green : C.red} strokeWidth={6} />
    </g> : null}
  </g>;
};
export const S0803: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const f = S.f;
  const days = (G8.days - 1) * clamp01((f - S.at('watch', 12)) / Math.max(40, S.at('story', -10) - S.at('watch', 12)));
  // ship A's feature lamp blinks busily while it's used; ship B's log is written in without stopping
  const busy = S.on('feature') && !S.on('fine', 30);
  const lampA = busy ? (Math.floor((f - S.at('feature')) / 3) % 2 === 0 ? 'green' : 'off') : 'green';
  const scrib = clamp01((f - S.at('diag')) / Math.max(30, S.at('read') - S.at('diag')));
  const panels = [
    {x: 100, name: 'group A', what: 'v1.7 · new feature', verdict: S.on('fine') ? 'ok' as const : null, vo: S.lin('fine', 14), tag: 'expected'},
    {x: 980, name: 'group B', what: 'v1.7 · extra logging', verdict: S.on('bug') ? 'bug' as const : null, vo: S.lin('bug', 14), tag: 'a bug'},
  ];
  return <>
    <Svg>
      <Defs />
      {panels.map((p, i) => <g key={i}>
        <rect x={p.x} y={320} width={840} height={600} rx={14} fill={C.panel} stroke={C.line} strokeWidth={2} />
        <rect x={p.x + 20} y={480} width={300} height={290} rx={8} fill="#0f2233" />
        <Water h={690} x0={p.x + 20} x1={p.x + 320} y1={770} t={t} n={6} />
        <Ship x={p.x + 170} y={694} s={0.72} t={t} reflect={false} />
        {i === 0 && S.on('feature') ? <Lamp x={p.x + 262} y={648} r={8} kind={lampA as any} /> : null}
        {/* ship B's log, written in without stopping */}
        {i === 1 && S.on('diag') ? <g transform={`translate(${p.x + 250},${520})`} opacity={S.lin('diag', 10)}>
          <rect x={-40} y={-30} width={80} height={96} rx={4} fill={C.paper} stroke="#8d8574" strokeWidth={2} />
          {Array.from({length: 7}, (_, k) => {
            const w = clamp01(scrib * 7 - k) * 58;
            return w > 0 ? <line key={k} x1={-30} y1={-16 + k * 12} x2={-30 + w} y2={-16 + k * 12} stroke={C.blueInk} strokeWidth={2.5} /> : null;
          })}
          {scrib < 1 ? <line x1={-30 + (scrib * 7 % 1) * 58} y1={-16 + Math.min(6, Math.floor(scrib * 7)) * 12} x2={-30 + (scrib * 7 % 1) * 58 + 14} y2={-36 + Math.min(6, Math.floor(scrib * 7)) * 12} stroke="#5b4126" strokeWidth={4} strokeLinecap="round" /> : null}
        </g> : null}
        <Gauge x={p.x + 360} y={450} days={days} verdict={p.verdict} vo={p.vo} />
      </g>)}
    </Svg>
    {panels.map((p, i) => <div key={i} style={{position: 'absolute', left: p.x + 20, top: 338, display: 'flex', gap: 14, alignItems: 'center', opacity: S.lin('which', 12)}}>
      <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text, whiteSpace: 'nowrap'}}>{p.name}</span>
      <span style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.brass, whiteSpace: 'nowrap'}}>{p.what}</span>
    </div>)}
    {panels.map((p, i) => p.verdict ? <div key={'v' + i} style={{position: 'absolute', left: p.x + 520, top: 852, opacity: p.vo, background: p.verdict === 'ok' ? C.green : C.red, color: '#fff', borderRadius: 10, padding: '4px 16px', fontFamily: FONT, fontSize: 28, fontWeight: 800, whiteSpace: 'nowrap'}}>{p.tag}</div> : null)}
    <Pane at="which" x={100} y={240} s={28}>the server: which group gets which version</Pane>
    <Pane at="watch" x={980} y={240} s={28}>after the update: crashes? battery?</Pane>
    <Pane at="fine" x={100} y={950} s={28}>a new feature drains it: <span style={{color: C.green}}>expected</span></Pane>
    <Pane at="bug" x={980} y={950} s={28}>extra logging drains it: <span style={{color: C.red}}>a bug</span></Pane>
    <H at="t0">Who gets what, and what it did</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};
