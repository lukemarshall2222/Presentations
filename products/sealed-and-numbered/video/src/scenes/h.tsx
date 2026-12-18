// Watching the fleet (S0901 to S0903).
import React, {useMemo} from 'react';
import * as d3 from 'd3';
import {halftone} from '@remotion/effects/halftone';
import {C, FONT, MONO, HAND, H, Svg, rgba, rnd, useS} from '../kit';
import {Illus, Fx} from '../fx';
import {V, n} from '../values';
import {Defs, Sky, Water, Ship, ShipTop, Lamp, PaperLabel, worldT, lerp, clamp01, smooth, since} from '../world';
import {Pane} from '../motifs';

// ================================================================ S0901 A million dots
// The halftone's grid is centred on its box with pitch SP; each ship is drawn as a small dark disc on the cell
// nearest it, so each ship prints as exactly one dot, sized by its fault count. After the days have run, the
// same dots are drawn in SVG with the shader's own formula (radius = dotSize / 2 x (1 - luminance)).
const HT = V.halftone;
const BOX = {x: 96, y: 300, w: 1776, h: 660};
const SP = 16, DOT = 30, SEA_LUM = 237 / 255;
/** One halftone dot as the shader draws it: a circle of radius r, cut to its own SP-wide cell (a pixel only ever sees its nearest cell). */
const CellDot: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => {
  const h = SP / 2;
  if (r <= h) return <circle cx={x} cy={y} r={r} fill={C.ink} />;
  if (r >= h * Math.SQRT2) return <rect x={x - h} y={y - h} width={SP} height={SP} fill={C.ink} />;
  const s = Math.sqrt(r * r - h * h), arc = (px: number, py: number) => `A ${r} ${r} 0 0 1 ${x + px} ${y + py}`;
  return <path fill={C.ink} d={`M ${x + h} ${y - s} L ${x + h} ${y + s} ${arc(s, h)} L ${x - s} ${y + h} ${arc(-h, s)} L ${x - h} ${y - s} ${arc(-s, -h)} L ${x + s} ${y - h} ${arc(h, -s)} Z`} />;
};
const BCX = BOX.x + BOX.w / 2, BCY = BOX.y + BOX.h / 2;
const CELLS: [number, number][] = (HT.ships as [number, number][]).map(([x, y]) => [BCX + Math.round((x - BCX) / SP) * SP, BCY + Math.round((y - BCY) / SP) * SP]);
const alphaOf = (k: number) => k <= 0 ? 0.2 : k === 1 ? 0.5 : k === 2 ? 0.68 : 0.82;
const onLane = (x: number, y: number) => Math.abs(y - (820 - 0.28 * (x - 120))) < 46;
const FOCUS9 = (() => {
  let best = 0, bd = 1e9;
  (HT.ships as [number, number][]).forEach(([x, y], i) => { const d = Math.hypot(x - 960, y - 620); if (d < bd) { bd = d; best = i; } });
  return best;
})();
export const S0901: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const f = S.f;
  const F = V.fault;
  // the pull-back from one ship, then the paper, then the days
  const Z = lerp(8, 1, smooth(clamp01((f - S.at('t0', 4)) / Math.max(30, S.at('one', 6) - S.at('t0', 4)))));
  const [fx0, fy0] = (HT.ships as [number, number][])[FOCUS9];
  const paper = clamp01((f - S.at('one', 6)) / 16);
  const tone = clamp01((f - S.at('one', 14)) / 20);
  const D0 = S.at('one', 40), DAYS = HT.days as number, DUR = 120;
  const dayNow = clamp01((f - D0) / DUR) * DAYS;
  const fxOn = f >= S.at('one', 14) && f < D0 + DUR + 4;
  const counts = new Array((HT.ships as any[]).length).fill(0);
  const grow = new Array(counts.length).fill(1);
  (HT.events as number[]).forEach((e, k) => {
    if (k < dayNow) { counts[e] += 1; const fe = D0 + (k / DAYS) * DUR; grow[e] = clamp01((f - fe) / 4); }
  });
  const alpha = (i: number) => {
    const a = alphaOf(counts[i]), a0 = alphaOf(counts[i] - 1);
    return tone * (counts[i] > 0 ? lerp(a0, a, grow[i]) : a);
  };
  const seaLum = lerp(1, SEA_LUM, tone);
  // the halftone's own formula, for the frames after its window
  const rOf = (lum: number) => (DOT / 2) * (1 - lum);
  return <>
    <Svg>
      <Defs />
      <defs>
        <pattern id="ht9" patternUnits="userSpaceOnUse" width={SP} height={SP} x={BCX - SP / 2} y={BCY - SP / 2}>
          <circle cx={SP / 2} cy={SP / 2} r={rOf(SEA_LUM)} fill={C.ink} />
        </pattern>
        <clipPath id="box9"><rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} rx={10} /></clipPath>
      </defs>
      {/* the night fleet, seen from one ship as the camera pulls back */}
      {paper < 1 ? <g clipPath="url(#box9)">
        <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} fill="#0d1a28" />
        {(HT.ships as [number, number][]).map(([x, y], i) => {
          const sx = fx0 + (x - fx0) * Z, sy = fy0 + (y - fy0) * Z;
          if (sx < BOX.x - 60 || sx > BOX.x + BOX.w + 60 || sy < BOX.y - 60 || sy > BOX.y + BOX.h + 60) return null;
          return <ShipTop key={i} x={sx} y={sy} s={0.8 * Z} a={-16} wake={Z < 3} />;
        })}
      </g> : null}
      {/* the printed sheet */}
      {paper > 0 ? <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} rx={10} fill={C.paper} opacity={paper} /> : null}
      {!fxOn && f >= D0 + DUR + 4 ? <g clipPath="url(#box9)">
        <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} fill="url(#ht9)" />
        {CELLS.map(([x, y], i) => <CellDot key={i} x={x} y={y} r={rOf(SEA_LUM * (1 - alphaOf(counts[i])))} />)}
      </g> : null}
      {/* the lane the faults gather on */}
      {S.on('often') ? <path d={`M 120 ${820 - 46} L 1856 ${820 - 0.28 * 1736 - 46} L 1856 ${820 - 0.28 * 1736 + 46} L 120 ${820 + 46} Z`}
        fill={rgba(C.red, 0.08)} stroke={C.red} strokeWidth={3} strokeDasharray="12 8" opacity={S.lin('often', 14)} clipPath="url(#box9)" /> : null}
    </Svg>
    {fxOn ? <Fx x={BOX.x} y={BOX.y} w={BOX.w} h={BOX.h} effects={[halftone({shape: 'circle', dotSize: DOT, dotSpacing: SP, colorMode: 'solid', dotColor: C.ink, sampling: 'nearest'} as any)]}>
      <svg width={BOX.w} height={BOX.h} style={{position: 'absolute', left: 0, top: 0}}>
        <rect width={BOX.w} height={BOX.h} fill={`rgb(${Math.round(seaLum * 255)},${Math.round(seaLum * 255)},${Math.round(seaLum * 255)})`} />
        {CELLS.map(([x, y], i) => <circle key={i} cx={x - BOX.x} cy={y - BOX.y} r={5} fill="#000" opacity={alpha(i)} />)}
      </svg>
    </Fx> : null}
    {f >= D0 ? <div style={{position: 'absolute', left: 1640, top: 236, background: C.panel, border: `1.5px solid ${C.line}`, borderRadius: 10, padding: '4px 16px', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>
      day <span style={{fontFamily: MONO, color: C.brass}}>{Math.max(1, Math.ceil(dayNow))}</span>
    </div> : null}
    <Pane at="one" d={20} x={100} y={966} s={26}>a one-in-a-million-a-day fault × {n(V.bricks.devices)} devices ≈ <b>{F.per_day} a day</b> ({Math.round(F.p_any_day * 100)}% chance on any given day; about {F.per_year} a year)</Pane>
    <H at="t0">One in a million, every day</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};

// ================================================================ S0902 The watch-glass
const WIN = {x: 980, y: 250, w: 840, h: 480};
const HB_SHIPS: {x: number; y: number; s: number; ph: number}[] = [
  {x: 1070, y: 470, s: 0.42, ph: 0}, {x: 1190, y: 430, s: 0.3, ph: 11}, {x: 1300, y: 492, s: 0.48, ph: 23}, {x: 1420, y: 418, s: 0.26, ph: 5},
  {x: 1530, y: 458, s: 0.36, ph: 17}, {x: 1640, y: 426, s: 0.28, ph: 29}, {x: 1740, y: 486, s: 0.44, ph: 8},
];
const MISSING = 4, PERIOD = 46;
export const S0902: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const f = S.f;
  const HB = V.heartbeats.per_day;
  const hb0 = S.at('hb', 6), still = S.at('still', 10);
  // each ship's beats: a lamp flash at hb0 + ph + k * PERIOD; the missing ship stops after "still"
  const beats = (i: number) => {
    const out: number[] = [];
    for (let k = 0; k < 40; k++) {
      const b = hb0 + HB_SHIPS[i].ph + k * PERIOD;
      if (b > f) break;
      if (i === MISSING && b > still) break;
      out.push(b);
    }
    return out;
  };
  // boot causes: three coded rows; tallies grow on "hangs" and on "drains"
  const rows = [['1', 'crash', ''], ['2', 'user restart', 'hangs'], ['3', 'flat battery', 'drains']];
  const tally = (k: string) => k ? Math.floor(clamp01((f - S.at(k, 6)) / 50) * 9) : 0;
  const volt = clamp01((f - S.at('volt', 6)) / 70);
  const sweep1 = clamp01((f - S.at('q15', 4)) / 70), sweep2 = clamp01((f - S.at('m1', 4)) / 90);
  const STR = {x: 100, w: 1720};
  return <>
    <Svg>
      <Defs />
      <rect x={0} y={0} width={1920} height={1080} fill="#24303b" />
      {Array.from({length: 12}, (_, i) => <line key={i} x1={i * 170} y1={0} x2={i * 170} y2={1080} stroke="#1d2731" strokeWidth={4} />)}
      {/* the office window on the sea; its lower glass is etched with a chart */}
      <rect x={WIN.x - 14} y={WIN.y - 14} width={WIN.w + 28} height={WIN.h + 28} fill="#5b4126" stroke="#0b1118" strokeWidth={3} />
      <svg x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} viewBox={`${WIN.x} ${WIN.y} ${WIN.w} ${WIN.h}`}>
        <Sky h={WIN.y + 150} x0={WIN.x} x1={WIN.x + WIN.w} y0={WIN.y} stars={18} />
        <Water h={WIN.y + 150} x0={WIN.x} x1={WIN.x + WIN.w} y1={WIN.y + WIN.h} t={t} n={10} />
        {HB_SHIPS.map((p, i) => {
          const b = beats(i), last = b.length ? b[b.length - 1] : -1e9;
          const on = f - last < 6;
          const lit = !S.on('hb') || on;
          return <Ship key={i} x={p.x} y={p.y} s={p.s} t={t} lamp={lit ? 'lamp' : 'off'} lampGlow={S.on('hb') && on ? 1.6 : 0.8} reflect={false} />;
        })}
        {/* the glass chart */}
        <rect x={WIN.x} y={WIN.y + 300} width={WIN.w} height={WIN.h - 300} fill={rgba('#cfe3ef', 0.16)} />
        {Array.from({length: 9}, (_, i) => <line key={i} x1={WIN.x + i * 105} y1={WIN.y + 300} x2={WIN.x + i * 105} y2={WIN.y + WIN.h} stroke={rgba('#cfe3ef', 0.25)} strokeWidth={1.5} />)}
        {HB_SHIPS.map((p, i) => {
          const b = beats(i), last = b.length ? b[b.length - 1] : -1e9;
          const glow = S.on('hb') ? Math.max(0, 1 - (f - last) / 70) : 0;
          const lost = i === MISSING && f > still + 2 * PERIOD;
          const lx = p.x, ly = WIN.y + 390;
          return <g key={'g' + i}>
            <circle cx={lx} cy={ly} r={18} fill="none" stroke={lost ? '#7d8a96' : rgba('#cfe3ef', 0.7)} strokeWidth={3} />
            <circle cx={lx} cy={ly} r={12} fill={C.lamp} opacity={0.15 + 0.85 * glow} />
            {glow > 0.3 ? <circle cx={lx} cy={ly} r={30} fill="url(#wLamp)" opacity={glow * 0.6} /> : null}
          </g>;
        })}
      </svg>
      {/* boot causes */}
      {S.on('t0', 20) ? <g opacity={S.lin('t0', 12, 20)}>
        <rect x={100} y={250} width={820} height={250} rx={12} fill="url(#wPaper)" stroke="#8d8574" strokeWidth={2} />
        <text x={124} y={292} fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.ink}>boot cause</text>
        {rows.map(([code, name, at], i) => S.on('crash', i * 14) ? <g key={code} opacity={S.lin('crash', 10, i * 14)}>
          <rect x={124} y={318 + i * 58} width={42} height={42} rx={6} fill={at && S.on(at) ? C.brass : '#d8ccb0'} stroke="#8d8574" strokeWidth={1.5} />
          <text x={145} y={348 + i * 58} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={C.ink}>{code}</text>
          <text x={184} y={348 + i * 58} fontFamily={FONT} fontWeight={700} fontSize={28} fill={C.ink}>{name}</text>
          {Array.from({length: tally(at)}, (_, k) => <line key={k} x1={420 + k * 18 + (k % 5 === 4 ? 0 : 0)} y1={322 + i * 58} x2={420 + k * 18} y2={356 + i * 58} stroke={C.blueInk} strokeWidth={4} strokeLinecap="round" />)}
          {at === 'drains' && S.on('drains') ? <line x1={404} y1={318 + i * 58} x2={404} y2={362 + i * 58} stroke={C.red} strokeWidth={3} strokeDasharray="5 4" /> : null}
          {at && tally(at) >= 9 ? <text x={600} y={348 + i * 58} fontFamily={HAND} fontWeight={700} fontSize={28} fill={C.red}>→ {at === 'hangs' ? 'it hangs?' : 'the update drains it?'}</text> : null}
        </g> : null)}
      </g> : null}
      {/* voltage, with time awake and asleep */}
      {S.on('volt') ? <g opacity={S.lin('volt', 12)}>
        <rect x={100} y={530} width={820} height={200} rx={12} fill="url(#wPaper)" stroke="#8d8574" strokeWidth={2} />
        <text x={124} y={570} fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.ink}>voltage over time, with time awake and asleep</text>
        {Array.from({length: 6}, (_, k) => <rect key={k} x={124 + k * 128} y={590} width={44} height={120} fill={rgba(C.brass, 0.3)} />)}
        <path d={Array.from({length: 49}, (_, k) => {
          const x = 124 + k * 16, awake = (k % 8) < 3;
          const v = 600 + k * 1.6 + (awake ? 14 : 0);
          return `${k ? 'L' : 'M'} ${x} ${v}`;
        }).join(' ')} fill="none" stroke={C.blueInk} strokeWidth={4} pathLength={1} strokeDasharray={`${volt} 1`} />
      </g> : null}
      {/* two strips tick through a day */}
      {[[HB['every 15 min'], 'every 15 min', sweep1, 'q15', 800], [HB['every minute'], 'every minute', sweep2, 'm1', 920]].map(([cnt, name, sw, at, y]) => {
        if (!S.on(at as string)) return null;
        const N = cnt as number, yy = y as number, sw_ = sw as number;
        const shown = Math.floor(N * sw_);
        return <g key={name as string} opacity={S.lin(at as string, 10)}>
          <rect x={STR.x} y={yy} width={STR.w} height={60} rx={8} fill="#13202c" stroke={C.line} strokeWidth={2} />
          <path d={Array.from({length: shown}, (_, k) => { const x = STR.x + 10 + (k + 0.5) * (STR.w - 20) / N; return `M ${x.toFixed(1)} ${yy + 10} L ${x.toFixed(1)} ${yy + 50}`; }).join(' ')} stroke={C.lamp} strokeWidth={N > 500 ? 1 : 3} />
          {sw_ < 1 ? <line x1={STR.x + 10 + sw_ * (STR.w - 20)} y1={yy - 6} x2={STR.x + 10 + sw_ * (STR.w - 20)} y2={yy + 66} stroke={C.text} strokeWidth={3} /> : null}
        </g>;
      })}
    </Svg>
    {S.on('q15') ? <div style={{position: 'absolute', left: 100, top: 752, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, whiteSpace: 'nowrap', opacity: S.lin('q15', 10)}}>heartbeat every 15 min: <span style={{fontFamily: MONO, color: C.brass}}>{n(HB['every 15 min'])}</span> a day</div> : null}
    {S.on('m1') ? <div style={{position: 'absolute', left: 100, top: 872, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, whiteSpace: 'nowrap', opacity: S.lin('m1', 10)}}>every minute: <span style={{fontFamily: MONO, color: C.brass}}>{n(HB['every minute'])}</span> a day</div> : null}
    {S.on('radio') ? <div style={{position: 'absolute', left: 1440, top: 872, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.red, whiteSpace: 'nowrap', opacity: S.lin('radio', 10)}}>{HB['every minute'] / HB['every 15 min']} × the radio time</div> : null}
    {S.on('q15') ? <Illus x={1600} y={752} at="q15" t="for example" /> : null}
    <H at="t0">Still afloat</H>
  </>;
};

// ================================================================ S0903 Falling reports
const CR = V.crashes;
const DAYS9 = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const PER = 6; // crashes per dot
const DOTP = 22, COLW = 4;
const BASE9 = 940;
export const S0903: React.FC = () => {
  const S = useS();
  const f = S.f;
  // the crash reports: one dot for every six, binned by day with d3
  const dots = useMemo(() => {
    const ev: {day: number; hour: number; k: number}[] = [];
    DAYS9.forEach((d, di) => {
      const nDots = (CR.by_day[d] as number) / PER;
      for (let k = 0; k < nDots; k++) ev.push({day: di, hour: -1, k: 0});
    });
    const bins = d3.bin<typeof ev[0], number>().value(e => e.day).domain([0, 7]).thresholds(d3.range(0, 8))(ev);
    const out: {day: number; slot: number; hour: number; hslot: number; start: number}[] = [];
    bins.forEach(b => b.forEach((e, slot) => out.push({day: e.day, slot, hour: -1, hslot: 0, start: 0})));
    // Tuesday's dots, by hour (one dot = six crashes)
    const tueHours = (CR.tue_by_hour as number[]).map(c => c / PER);
    let h = 0, hs = 0;
    out.filter(o => o.day === 1).forEach(o => { while (hs >= tueHours[h]) { h++; hs = 0; } o.hour = h; o.hslot = hs; hs++; });
    // falling order: interleaved at random, so every column grows together
    const order = d3.shuffler(d3.randomLcg(0.42))(out.map((_, i) => i));
    order.forEach((i, r) => { out[i].start = r / out.length; });
    // within a column the dots land bottom first, so no slot is left empty
    d3.range(7).forEach(di => {
      const col = out.filter(o => o.day === di);
      const starts = col.map(o => o.start).sort((a, b) => a - b);
      col.sort((a, b) => a.slot - b.slot).forEach((o, k) => { o.start = starts[k]; });
    });
    return out;
  }, []);
  const fall0 = S.at('t0', 12), fallDur = Math.max(60, S.at('patterns', -20) - fall0);
  const x = d3.scaleBand<number>().domain(d3.range(7)).range([260, 1660]).padding(0.38);
  const y = (v: number) => BASE9 - v / PER / COLW * DOTP;
  const unfold = S.ease('midnight', 40);
  const xh = d3.scaleBand<number>().domain(d3.range(24)).range([200, 1720]).padding(0.2);
  const HW = 2; // dots across an hour column
  const others = 1 - S.lin('midnight', 18);
  return <>
    <Svg>
      <Defs />
      {/* the axis */}
      <line x1={200} y1={BASE9 + 6} x2={1720} y2={BASE9 + 6} stroke={C.dim} strokeWidth={3} />
      {S.on('hundreds') && unfold < 1 ? <g opacity={S.lin('hundreds', 12) * (1 - unfold)}>
        <line x1={200} y1={y(CR.by_day.Mon)} x2={1720} y2={y(CR.by_day.Mon)} stroke={C.brass} strokeWidth={2} strokeDasharray="8 8" />
        <text x={1728} y={y(CR.by_day.Mon) + 8} fontFamily={MONO} fontWeight={700} fontSize={26} fill={C.brass}>{CR.by_day.Mon}</text>
      </g> : null}
      {S.on('tuesday') && unfold < 1 ? <g opacity={S.lin('tuesday', 12) * (1 - unfold)}>
        <line x1={200} y1={y(CR.by_day.Tue)} x2={1720} y2={y(CR.by_day.Tue)} stroke={C.red} strokeWidth={2} strokeDasharray="8 8" />
        <text x={1728} y={y(CR.by_day.Tue) + 8} fontFamily={MONO} fontWeight={700} fontSize={26} fill={C.red}>{CR.by_day.Tue}</text>
      </g> : null}
      {unfold > 0 ? <g opacity={unfold}>
        <line x1={200} y1={BASE9 - (CR.tue_by_hour[0] / PER / HW) * DOTP} x2={1720} y2={BASE9 - (CR.tue_by_hour[0] / PER / HW) * DOTP} stroke={C.red} strokeWidth={2} strokeDasharray="8 8" />
        <text x={1728} y={BASE9 - (CR.tue_by_hour[0] / PER / HW) * DOTP + 8} fontFamily={MONO} fontWeight={700} fontSize={26} fill={C.red}>{CR.tue_by_hour[0]}</text>
      </g> : null}
      {dots.map((d, i) => {
        const s0 = fall0 + d.start * fallDur, u = clamp01((f - s0) / 18);
        if (u <= 0) return null;
        const col = d.slot % COLW, row = Math.floor(d.slot / COLW);
        const bx = x(d.day)! + (x.bandwidth() - COLW * DOTP) / 2 + col * DOTP + DOTP / 2;
        const by = BASE9 - row * DOTP - DOTP / 2;
        const yy = lerp(300, by, u * u);
        const isTue = d.day === 1;
        if (!isTue && others <= 0) return null;
        let px = bx, py = yy;
        if (isTue && unfold > 0) {
          const hx = xh(d.hour)! + (xh.bandwidth() - HW * DOTP) / 2 + (d.hslot % HW) * DOTP + DOTP / 2;
          const hy = BASE9 - Math.floor(d.hslot / HW) * DOTP - DOTP / 2;
          px = lerp(bx, hx, unfold); py = lerp(by, hy, unfold);
        }
        return <circle key={i} cx={px} cy={py} r={8} fill={isTue && S.on('tuesday') ? (d.hour === 0 && unfold > 0 ? C.red : '#f08a9a') : C.lamp} opacity={isTue ? 1 : others} />;
      })}
      {/* day and hour labels */}
      {DAYS9.map((d, i) => <text key={d} x={x(i)! + x.bandwidth() / 2} y={BASE9 + 42} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={i === 1 && S.on('tuesday') ? C.red : C.text} opacity={1 - unfold}>{d}</text>)}
      {unfold > 0 ? d3.range(24).map(h => <text key={h} x={xh(h)! + xh.bandwidth() / 2} y={BASE9 + 42} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={20} fill={h === 0 ? C.red : C.dim} opacity={unfold}>{String(h).padStart(2, '0')}</text>) : null}
    </Svg>
    <Pane at="hundreds" x={100} y={240} s={28}>{CR.by_day.Mon} crashes a day</Pane>
    <Illus x={480} y={250} at="hundreds" t="for example" />
    <Pane at="tuesday" x={760} y={240} s={28} out="midnight">by day: Tuesday, {CR.by_day.Tue}</Pane>
    <Pane at="midnight" d={30} x={760} y={240} s={28}>by hour: Tuesday 00:00, local time, {CR.tue_by_hour[0]}</Pane>
    <H at="t0">Crashes are statistics</H>
  </>;
};
