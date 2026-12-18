// The time chart (outline, section 0): one horizontal row per future, time running left to right to a scale.
// Solid block = work, thin line = waiting, dot = a printed line or a message, vertical mark = a moment.
//
// PLACE    const P: ChartPlace = {x, y, w, t0: 0, t1: 4.5, rows: 2, rowH: 70, labelW: 150};
//          (x, y) is the top left of the whole chart (labels included); w its whole width. The scale sits under the rows.
// AIM      const g = chartGeom(P);  g.tx(t) = x of a time; g.len(dt) = px of a duration; g.rowY(i) = middle of row i;
//          g.left, g.right, g.top, g.axisY (the scale's line), g.bottom (under the tick labels).
// DRAW     <TimeChart {...P} unit="s" ticks={0.5} rowsInfo={[{name:'fut_1', color:C.blue}, …]} spans dots marks now … />
//
// Two ways to bring things in, which can be mixed:
//  1. by cue: give a span/dot/mark `at` (and `d`, `dur`). A span grows from `from` to `to`; a dot drops in; a mark draws down.
//  2. by the chart's own clock: pass `now` (in chart units, worked out from the frame). Anything without `at` is drawn only
//     up to `now`, and dots pop as it passes them. `playhead` draws a line at `now`.
// SPANS    {row, from, to, kind:'work'|'wait'|'hollow', color, label, labelPos:'in'|'above'|'below'}
//          ghost: a faint outline copy.  out/outD: cleared on a cue.
//          moves: [{at, d, dur, from, row, lift}] slides the bar (length kept) so that it starts at `from` (and on `row`), in order;
//                 lift = px it rises on the way.
//          stop: {at?, t} the bar ends dead at t with a square end-stop (it never grows past t; with `at`, the stop pops on the cue).
// DOTS     {row, t, color, label, labelPos:'above'|'below'|'right', shape:'dot'|'ring'|'tick'|'stop', at, d, drop, from: row it falls from}
// MARKS    {t, at, d, label, color, dash, rows:[a,b], side:'left'|'right'|'mid', t2 + moveAt: the line slides to t2}
// ROWS     rowsInfo[i] = {name, sub, color, mono, o (opacity), dy (px offset: split one row into two, or slide rows about)}
// `children` are drawn in frame coordinates on top (SVG).
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate} from './kit';
import {monoStack} from './palette';

type K = string | number;
export type ChartPlace = {x: number; y: number; w: number; t0?: number; t1: number; rows: number; rowH?: number; labelW?: number};
export type ChartGeom = {tx: (t: number) => number; len: (dt: number) => number; rowY: (i: number) => number; left: number; right: number; top: number; axisY: number; bottom: number; rowH: number};
/** Time to x, row to y. */
export const chartGeom = ({x, y, w, t0 = 0, t1, rows, rowH = 70, labelW = 150}: ChartPlace): ChartGeom => {
  const left = x + labelW, right = x + w, axisY = y + rows * rowH + 10;
  const k = (right - left) / (t1 - t0);
  return {tx: t => left + (t - t0) * k, len: dt => dt * k, rowY: i => y + (i + 0.5) * rowH, left, right, top: y, axisY, bottom: axisY + 48, rowH};
};

export type ChartRow = {name?: string; sub?: string; color?: string; mono?: boolean; o?: number; dy?: number};
export type Move = {at: K; d?: number; dur?: number; from: number; row?: number; lift?: number};
export type Span = {
  row: number; from: number; to: number; kind?: 'work' | 'wait' | 'hollow'; color?: string; label?: string; labelPos?: 'in' | 'above' | 'below'; labelColor?: string;
  at?: K; d?: number; dur?: number; out?: K; outD?: number; moves?: Move[]; stop?: {at?: K; d?: number; t: number}; ghost?: boolean; o?: number;
};
export type Dot = {row: number; t: number; color?: string; label?: string; labelPos?: 'above' | 'below' | 'right'; shape?: 'dot' | 'ring' | 'tick' | 'stop'; at?: K; d?: number; out?: K; drop?: number; from?: number; r?: number; s?: number; mono?: boolean; o?: number};
export type Mark = {t: number; at?: K; d?: number; out?: K; label?: string; color?: string; dash?: boolean; rows?: [number, number]; side?: 'left' | 'right' | 'mid'; t2?: number; moveAt?: K; moveD?: number; moveDur?: number; s?: number};
export type TimeChartProps = ChartPlace & {
  unit?: string; ticks?: number | number[]; dp?: number; rowsInfo: ChartRow[]; spans?: Span[]; dots?: Dot[]; marks?: Mark[];
  now?: number; playhead?: boolean; at?: K; d?: number; out?: K; o?: number;
  grid?: boolean; scaleLabel?: string; labelS?: number; blockH?: number; children?: React.ReactNode;
};
const sm = (t: number) => { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); };
const mn = monoStack(MONO);

export const TimeChart: React.FC<TimeChartProps> = (p) => {
  const {unit = 's', ticks = 0.5, rowsInfo, spans = [], dots = [], marks = [], now = Infinity, playhead, at = 0, d = 0, out, o = 1, grid = true, scaleLabel, labelS = 28, children} = p;
  const S = useS();
  const g = chartGeom(p), t0 = p.t0 ?? 0, t1 = p.t1;
  if (!S.on(at, d)) return null;
  const inn = S.ease(at, 16, d), gone = out === undefined ? 1 : 1 - S.lin(out, 10);
  if (gone <= 0) return null;
  const tk = Array.isArray(ticks) ? ticks : Array.from({length: Math.floor((t1 - t0) / ticks + 1e-6) + 1}, (_, i) => t0 + i * ticks);
  const step = Array.isArray(ticks) ? Math.min(...tk.slice(1).map((t, i) => t - tk[i])) : ticks;
  const dp = p.dp ?? (Math.abs(step - Math.round(step)) < 1e-9 ? 0 : 1);
  const bh = p.blockH ?? Math.min(40, g.rowH * 0.52);
  const ry = (r: number) => g.rowY(r) + (rowsInfo[Math.round(r)]?.dy ?? 0);
  const col = (r: number, c?: string) => c ?? rowsInfo[r]?.color ?? C.blue;

  const span = (s: Span, i: number) => {
    const ro = rowsInfo[s.row]?.o ?? 1;
    if (ro <= 0 || (s.at !== undefined && !S.on(s.at, s.d ?? 0))) return null;
    const c = col(s.row, s.color);
    const lim = s.stop ? Math.min(s.to, s.stop.t) : s.to;
    let end = s.at !== undefined ? s.from + (s.to - s.from) * S.lin(s.at, s.dur ?? 30, s.d ?? 0) : Math.min(s.to, now);
    end = Math.min(end, lim);
    if (end <= s.from && s.at === undefined) return null;
    let shift = 0, y = ry(s.row), lift = 0, from = s.from;
    (s.moves ?? []).forEach(m => {
      const q = sm(S.lin(m.at, m.dur ?? 24, m.d ?? 0));
      shift += (m.from - from) * q; from = m.from;
      if (m.row !== undefined) y += (ry(m.row) - y) * q;
      lift += (m.lift ?? 0) * Math.sin(q * Math.PI);
    });
    const x0 = g.tx(s.from + shift), x1 = g.tx(end + shift), w = Math.max(0, x1 - x0);
    const fade = (s.out === undefined ? 1 : 1 - S.lin(s.out, 10, s.outD ?? 0)) * (s.o ?? 1) * ro;
    if (fade <= 0) return null;
    const yy = y - lift, kind = s.kind ?? 'work';
    const stopP = s.stop && (s.stop.at !== undefined ? S.on(s.stop.at, s.stop.d ?? 0) : end >= s.stop.t - 1e-9) ? (s.stop.at !== undefined ? Math.min(1.2, S.sp(s.stop.at, s.stop.d ?? 0)) : 1) : 0;
    return (
      <g key={'s' + i} opacity={fade * (s.ghost ? 0.4 : 1)}>
        {lift > 1 ? <rect x={x0 + 4} y={y - bh / 2 + 6} width={w} height={bh} rx={6} fill="#000" opacity={0.3} /> : null}
        {kind === 'wait'
          ? <line x1={x0} x2={x1} y1={yy} y2={yy} stroke={c} strokeWidth={4.5} strokeLinecap="round" strokeDasharray={s.ghost ? '10 9' : undefined} opacity={0.85} />
          : kind === 'hollow' || s.ghost
            ? <rect x={x0} y={yy - bh / 2} width={w} height={bh} rx={Math.min(6, w / 2)} fill={rgba(c, 0.07)} stroke={c} strokeWidth={3} strokeDasharray={s.ghost ? '9 8' : undefined} />
            : <><rect x={x0} y={yy - bh / 2} width={w} height={bh} rx={Math.min(6, w / 2)} fill={c} />
              <rect x={x0} y={yy - bh / 2} width={w} height={bh * 0.32} rx={Math.min(6, w / 2)} fill="#fff" opacity={0.16} />
              <rect x={x0} y={yy + bh * 0.3} width={w} height={bh * 0.2} rx={Math.min(5, w / 2)} fill="#000" opacity={0.16} /></>}
        {stopP > 0 ? <rect x={x1 - 4} y={yy - bh * 0.6 * stopP} width={8} height={bh * 1.2 * stopP} rx={2} fill={C.text} /> : null}
        {s.label && end >= lim - 1e-9 ? (() => {
          const pos = s.labelPos ?? (kind === 'wait' ? 'above' : 'in');
          return <text x={(x0 + x1) / 2} y={pos === 'in' ? yy + labelS * 0.33 : pos === 'above' ? yy - (kind === 'wait' ? 14 : bh / 2 + 10) : yy + (kind === 'wait' ? 0 : bh / 2) + labelS}
            textAnchor="middle" fontFamily={FONT} fontSize={labelS * 0.9} fontWeight={700} fill={s.labelColor ?? (pos === 'in' && kind === 'work' && !s.ghost ? C.bg : c)}>{s.label}</text>;
        })() : null}
      </g>
    );
  };

  const dot = (q: Dot, i: number) => {
    const ro = rowsInfo[q.row]?.o ?? 1;
    const popT = (t1 - t0) * 0.02;
    const a = q.at !== undefined ? (S.on(q.at, q.d ?? 0) ? S.sp(q.at, q.d ?? 0, {damping: 17}) : 0) : now === Infinity ? 1 : Math.max(0, Math.min(1, (now - q.t) / popT + 0.0001));
    const fade = (q.out === undefined ? 1 : 1 - S.lin(q.out, 10)) * ro * (q.o ?? 1);
    if (a <= 0 || fade <= 0) return null;
    const c = col(q.row, q.color), x = g.tx(q.t), y1 = ry(q.row), y0 = q.from !== undefined ? ry(q.from) : y1 - (q.drop ?? 0);
    const y = y0 + (y1 - y0) * Math.min(1.08, a), r = (q.r ?? 12) * (q.from !== undefined || q.drop ? 1 : 0.4 + 0.6 * a), shape = q.shape ?? 'dot', fs = q.s ?? 22;
    const pos = q.labelPos ?? 'above';
    return (
      <g key={'d' + i} opacity={fade * Math.min(1, a * 3)}>
        {q.from !== undefined && a < 1 ? <line x1={x} x2={x} y1={y0} y2={y} stroke={c} strokeWidth={3} opacity={0.5 * (1 - a)} /> : null}
        {shape === 'dot' ? <><circle cx={x} cy={y} r={r} fill={c} /><circle cx={x - r * 0.3} cy={y - r * 0.32} r={r * 0.32} fill="#fff" opacity={0.45} /></>
          : shape === 'ring' ? <circle cx={x} cy={y} r={r} fill={C.bg} stroke={c} strokeWidth={3.5} strokeDasharray="6 5" />
            : shape === 'tick' ? <rect x={x - 1.5} y={y - bh / 2} width={3} height={bh} fill={c} />
              : <rect x={x - 4} y={y - bh * 0.6} width={8} height={bh * 1.2} rx={2} fill={c} />}
        {q.label && a > 0.6 ? <text x={pos === 'right' ? x + r + 8 : x} y={pos === 'above' ? y - Math.max(r, shape === 'dot' || shape === 'ring' ? 0 : bh * 0.6) - 9 : pos === 'below' ? y + r + fs + 4 : y + fs * 0.35}
          textAnchor={pos === 'right' ? 'start' : 'middle'} fontFamily={q.mono === false ? FONT : mn} fontSize={fs} fontWeight={700} fill={c} opacity={Math.min(1, (a - 0.6) * 4)}>{q.label}</text> : null}
      </g>
    );
  };

  const mark = (m: Mark, i: number) => {
    if (m.at !== undefined ? !S.on(m.at, m.d ?? 0) : now < m.t) return null;
    const a = m.at !== undefined ? S.ease(m.at, 14, m.d ?? 0) : 1, fade = m.out === undefined ? 1 : 1 - S.lin(m.out, 10);
    if (fade <= 0) return null;
    const c = m.color ?? C.gold;
    const t = m.t2 !== undefined && m.moveAt !== undefined ? m.t + (m.t2 - m.t) * sm(S.lin(m.moveAt, m.moveDur ?? 30, m.moveD ?? 0)) : m.t;
    const y0 = m.rows ? ry(m.rows[0]) - g.rowH / 2 : g.top - 14, y1 = m.rows ? ry(m.rows[1]) + g.rowH / 2 : g.axisY;
    const x = g.tx(t), side = m.side ?? 'right', fs = m.s ?? 24;
    return (
      <g key={'m' + i} opacity={fade}>
        <line x1={x} x2={x} y1={y0} y2={y0 + (y1 - y0) * a} stroke={c} strokeWidth={4} strokeDasharray={m.dash ? '10 8' : undefined} />
        {m.label ? <text x={side === 'mid' ? x : side === 'left' ? x - 12 : x + 12} y={side === 'mid' ? y0 - 12 : y0 + fs * 0.6 - 4} textAnchor={side === 'mid' ? 'middle' : side === 'left' ? 'end' : 'start'}
          fontFamily={FONT} fontSize={fs} fontWeight={700} fill={c} opacity={a}>{m.label}</text> : null}
      </g>
    );
  };

  const drawn = g.left + (g.right - g.left) * inn;
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o * gone}}>
      {rowsInfo.slice(0, p.rows).map((r, i) => (r.o ?? 1) <= 0 ? null : (
        <g key={i} opacity={inn * (r.o ?? 1)}>
          <rect x={g.left} y={ry(i) - g.rowH / 2 + 5} width={drawn - g.left} height={g.rowH - 10} rx={6} fill="#fff" opacity={0.028} />
          {r.name ? <text x={g.left - 20} y={ry(i) + (r.sub ? 0 : labelS * 0.34)} textAnchor="end" fontFamily={r.mono ? mn : FONT} fontSize={labelS} fontWeight={700} fill={col(i)}>{r.name}</text> : null}
          {r.sub ? <text x={g.left - 20} y={ry(i) + labelS * 0.8} textAnchor="end" fontFamily={FONT} fontSize={labelS * 0.76} fontWeight={600} fill={C.dim}>{r.sub}</text> : null}
        </g>
      ))}
      {/* the scale */}
      <line x1={g.left} x2={drawn} y1={g.axisY} y2={g.axisY} stroke={C.slate} strokeWidth={3} />
      {tk.map((t, i) => {
        const x = g.tx(t); if (x > drawn + 1) return null;
        const last = i === tk.length - 1;
        return (
          <g key={'t' + i}>
            {grid ? <line x1={x} x2={x} y1={g.top} y2={g.axisY} stroke={C.slate} strokeWidth={1.5} opacity={0.16} /> : null}
            <line x1={x} x2={x} y1={g.axisY - 1} y2={g.axisY + 10} stroke={C.slate} strokeWidth={3} />
            <text x={x} y={g.axisY + 38} textAnchor="middle" fontFamily={mn} fontSize={23} fontWeight={500} fill={C.dim}>{t.toFixed(dp)}{last ? ' ' + unit : ''}</text>
          </g>
        );
      })}
      {scaleLabel ? <text x={g.left - 48} y={g.axisY + 38} textAnchor="end" fontFamily={FONT} fontSize={22} fontWeight={600} fill={C.dim} opacity={inn}>{scaleLabel}</text> : null}
      {spans.filter(s => s.ghost).map(span)}
      {spans.filter(s => !s.ghost).map((s, i) => span(s, 1000 + i))}
      {marks.map(mark)}
      {dots.map(dot)}
      {playhead && now > t0 && now < t1 ? <line x1={g.tx(now)} x2={g.tx(now)} y1={g.top - 6} y2={g.axisY + 6} stroke={C.text} strokeWidth={2.5} opacity={interpolate(now, [t0, t0 + (t1 - t0) * 0.01], [0, 0.7], {extrapolateRight: 'clamp'})} /> : null}
      {children}
    </svg>
  );
};
