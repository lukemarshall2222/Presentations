// Every Time Round: this video's own recurring elements and its railway world.
// The loop line (entry, a balloon loop with the body platform on top, exit to a buffer stop marked sum),
// the loop-head signal with its teal plates, the signal box (provers) with its lamp panel, and the railway
// pieces later slides call back: the timetable sheet, the line of mileposts and buffer stop, the loading
// gauge and the wagon. All positions are in the 1920×1080 frame unless a component says "local".
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
import {paintRust, MODE} from './creusot';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export {CL, interpolate};

/** Inline text style. */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});
/** Inline mono. */
export const mo = (t: React.ReactNode, c?: string) => <span style={{fontFamily: MONO, fontStyle: 'normal', fontSize: '0.92em', color: c}}>{t}</span>;

/** A caption, italic, on a key. */
export const Cap: React.FC<{at: K; d?: number; y?: number; x?: number; w?: number; c?: string; s?: number; out?: K; left?: boolean; children?: React.ReactNode}> = ({at, d = 0, y = 930, x = 100, w = 1720, c = C.text, s = 34, out, left, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade" out={out}>
    <div style={{textAlign: left ? 'left' : 'center', fontFamily: FONT, fontSize: s, fontStyle: 'italic', fontWeight: 600, color: c, lineHeight: 1.25}}>{children}</div>
  </In>
);

// ---------------------------------------------------------------- track
export const RAIL = '#cfd3dc';
export const SLEEPER = '#434a58';

/** A straight run of track (SVG): sleepers and two rails, drawn from x1 towards x2 as p goes 0..1. */
export const Track: React.FC<{x1: number; x2: number; y: number; p?: number; c?: string; o?: number; dash?: boolean; sleepers?: boolean; g?: number}> = ({x1, x2, y, p = 1, c = RAIL, o = 1, dash, sleepers = true, g = 8}) => {
  if (p <= 0) return null;
  const xe = x1 + (x2 - x1) * clamp01(p);
  return (
    <g opacity={o}>
      {sleepers ? <line x1={x1} y1={y} x2={xe} y2={y} stroke={SLEEPER} strokeWidth={g * 4} strokeDasharray="8 12" /> : null}
      <line x1={x1} y1={y - g} x2={xe} y2={y - g} stroke={c} strokeWidth={4} strokeDasharray={dash ? '16 12' : undefined} strokeLinecap="round" />
      <line x1={x1} y1={y + g} x2={xe} y2={y + g} stroke={c} strokeWidth={4} strokeDasharray={dash ? '16 12' : undefined} strokeLinecap="round" />
    </g>
  );
};

// ---------------------------------------------------------------- the loop line (local geometry)
/** Local geometry of the loop line: main line at y 340, the loop an ellipse resting on it at J (560, 340). */
export const LL = {Y: 340, J: 560, cx: 560, cy: 190, rx: 230, ry: 150, x0: 0, x1: 1000, W: 1040, top: -70, bot: 460};
/** A point on the loop, t in turns from J, going right, up, over the top and back down to J. */
export const loopPt = (t: number) => {
  const th = Math.PI / 2 - 2 * Math.PI * t;
  const x = LL.cx + LL.rx * Math.cos(th), y = LL.cy + LL.ry * Math.sin(th);
  const a = Math.atan2(-LL.ry * Math.cos(th), LL.rx * Math.sin(th)) * 180 / Math.PI;
  return {x, y, a};
};
/** A train position along the whole route. u 0..1: entry from the left to J; 1..1+n: n passes round the loop;
    then on to the exit: u from 1+n to 2+n runs J to the buffer stop. */
export const routePt = (u: number, n: number) => {
  if (u <= 1) return {x: lerp(40, LL.J, Math.max(0, u)), y: LL.Y, a: 0};
  if (u <= 1 + n) return loopPt(u - 1);
  return {x: lerp(LL.J, 930, Math.min(1, u - 1 - n)), y: LL.Y, a: 0};
};
/** Where the five goal markers stand (local), by program point. */
export const MK = {
  entry: {x: 430, y: 404}, inc: {x: 790, y: 72}, sum: {x: 330, y: 72}, end: {x: 286, y: 262}, exit: {x: 830, y: 404},
};
export type Plate = {t: string; o?: number; lit?: number; c?: string};
export type Marker = {x: number; y: number; o?: number; lamp?: string; q?: string; label?: string};

/** A train (local SVG): one wagon on the track, rotated to it, with optional tags. */
export const Train: React.FC<{x: number; y: number; a?: number; o?: number; c?: string; tags?: string[]; tagC?: string; len?: number; side?: boolean}> = ({x, y, a = 0, o = 1, c = '#dfe3ea', tags = [], tagC = C.text, len = 76, side}) => (
  <g opacity={o}>
    <g transform={`translate(${x},${y}) rotate(${a})`}>
      <rect x={-len / 2} y={-20} width={len} height={34} rx={9} fill={c} stroke="#0b0c10" strokeWidth={3} />
      <rect x={-len / 2 + 10} y={-13} width={len - 20} height={10} rx={3} fill={rgba('#0b0c10', 0.55)} />
      <circle cx={-len / 2 + 16} cy={15} r={7} fill="#0b0c10" /><circle cx={len / 2 - 16} cy={15} r={7} fill="#0b0c10" />
    </g>
    {tags.map((t, i) => (
      <g key={i}>
        <rect x={(side ? x + 140 : x) - 80} y={(side ? y - 40 : y + 34) + i * 40} width={160} height={34} rx={8} fill={rgba('#0b0c10', 0.85)} stroke={rgba(tagC, 0.7)} strokeWidth={2} />
        <text x={side ? x + 140 : x} y={(side ? y - 15 : y + 59) + i * 40} textAnchor="middle" fill={tagC} fontFamily={MONO} fontSize={24} fontWeight={700}>{t}</text>
      </g>
    ))}
  </g>
);

/** The loop-head signal (local SVG): a post rising from J inside the loop, a lamp head, teal plates under it. */
export const Signal: React.FC<{x?: number; y?: number; lamp?: string; plates?: Plate[]; o?: number; glow?: number; plateW?: number; fs?: number}> = ({x = LL.J, y = LL.Y - 14, lamp = '#2a2e37', plates = [], o = 1, glow = 0, plateW = 330, fs = 28}) => {
  const headY = y - 236;
  return (
    <g opacity={o}>
      <line x1={x} y1={y} x2={x} y2={headY + 40} stroke="#8a92a3" strokeWidth={7} strokeLinecap="round" />
      <rect x={x - 32} y={headY - 34} width={64} height={78} rx={14} fill="#0b0c10" stroke="#8a92a3" strokeWidth={3} />
      {glow > 0 ? <circle cx={x} cy={headY - 2} r={30 + 10 * glow} fill={lamp} opacity={0.35 * glow} /> : null}
      <circle cx={x} cy={headY - 2} r={20} fill={lamp} />
      {plates.map((p, i) => {
        const py = headY + 54 + i * 56;
        const lit = p.lit ?? 0;
        return (
          <g key={i} opacity={p.o ?? 1}>
            <rect x={x - plateW / 2} y={py} width={plateW} height={46} rx={8} fill={mix('#123a36', '#1d5c54', lit)} stroke={p.c || C.teal} strokeWidth={3} />
            <text x={x} y={py + 33} textAnchor="middle" fill={p.c ? p.c : mix('#bdeee7', '#ffffff', lit)} fontFamily={MONO} fontSize={fs} fontWeight={700}>{p.t}</text>
          </g>
        );
      })}
    </g>
  );
};

/** A lineside marker (local SVG): a short post with a round lamp, red "?", green ✓, or unlit. */
export const LineMarker: React.FC<Marker> = ({x, y, o = 1, lamp, q, label}) => (
  <g opacity={o}>
    <line x1={x} y1={y + 20} x2={x} y2={y + 46} stroke="#8a92a3" strokeWidth={5} />
    <circle cx={x} cy={y} r={22} fill={lamp ? rgba(lamp, 0.25) : '#0b0c10'} stroke={lamp || '#8a92a3'} strokeWidth={3.5} />
    {q ? <text x={x} y={y + 10} textAnchor="middle" fill={lamp || C.dim} fontFamily={FONT} fontWeight={800} fontSize={28}>{q}</text> : null}
    {label ? <text x={x} y={y - 34} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={24}>{label}</text> : null}
  </g>
);

/**
 * Recurring element 1 and 2: the loop line, drawn in local coordinates and placed at (x, y) with scale k.
 * draw 0..1 builds entry, loop and exit in turn; route 0 sets the points for the loop, 1 for the exit;
 * body shows the platform label; signal/plates/lamp are the loop-head signal; markers are lineside markers;
 * dimLoop dims everything but the signal. children are drawn in the same local coordinates.
 */
export const LoopLine: React.FC<{
  x: number; y: number; k?: number; draw?: number; route?: number; body?: number; stop?: number; signal?: number; lamp?: string; glow?: number;
  plates?: Plate[]; markers?: Marker[]; dimLoop?: number; train?: {x: number; y: number; a?: number; tags?: string[]; o?: number; c?: string; side?: boolean; tagC?: string} | null; o?: number; children?: React.ReactNode; under?: React.ReactNode; plateW?: number; fs?: number;
}> = ({x, y, k = 1, draw = 1, route = 0, body = 1, stop = 1, signal = 1, lamp, glow, plates = [], markers = [], dimLoop = 0, train, o = 1, children, under, plateW, fs}) => {
  const pIn = clamp01(draw * 3), pLoop = clamp01(draw * 3 - 1), pOut = clamp01(draw * 3 - 2);
  const dm = 1 - 0.7 * dimLoop;
  const {J, Y, cx, cy, rx, ry} = LL;
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}}>
      <g transform={`translate(${x},${y}) scale(${k})`}>
        {under}
        <g opacity={dm}>
          <Track x1={LL.x0} x2={J} y={Y} p={pIn} />
          {pLoop > 0 ? (
            <g>
              <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={SLEEPER} strokeWidth={32} strokeDasharray="8 12" opacity={pLoop} />
              {[-8, 8].map(g => (
                <path key={g} d={`M${cx},${cy + ry + g} A${rx + g},${ry + g} 0 1 0 ${cx - 0.01},${cy + ry + g}`} fill="none" stroke={RAIL} strokeWidth={4} pathLength={1} strokeDasharray={`${pLoop} 1`} />
              ))}
            </g>
          ) : null}
          <Track x1={J} x2={LL.x1} y={Y} p={pOut} />
          {pOut > 0.95 && stop > 0 ? (
            <g opacity={stop}>
              <rect x={LL.x1 - 6} y={Y - 34} width={22} height={58} rx={4} fill="#b54848" stroke="#0b0c10" strokeWidth={3} />
              <text x={LL.x1 + 4} y={Y + 70} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={28} fontWeight={700}>sum</text>
            </g>
          ) : null}
          {pLoop > 0.98 && body > 0 ? (
            <g opacity={body}>
              <rect x={cx - 120} y={cy - ry - 34} width={240} height={14} rx={4} fill="#59606e" />
              <text x={cx} y={cy - ry - 48} textAnchor="middle" fill={C.blue} fontFamily={MONO} fontSize={26} fontWeight={700}>i += 1; sum += i;</text>
            </g>
          ) : null}
          {/* the points at J: a gold blade set for the loop or for the exit */}
          {pOut > 0.3 ? (
            <g>
              <path d={`M${J - 30},${Y} Q${J + 20},${Y} ${J + 60},${Y - 14}`} fill="none" stroke={C.gold} strokeWidth={6} strokeLinecap="round" opacity={1 - route} />
              <line x1={J - 30} y1={Y} x2={J + 66} y2={Y} stroke={C.gold} strokeWidth={6} strokeLinecap="round" opacity={route} />
            </g>
          ) : null}
          {markers.map((m, i) => <LineMarker key={i} {...m} />)}
        </g>
        {signal > 0 ? <Signal lamp={lamp} plates={plates} o={signal} glow={glow} plateW={plateW} fs={fs} /> : null}
        {train ? <g opacity={dm}><Train {...train} /></g> : null}
        {children}
      </g>
    </svg>
  );
};

// ---------------------------------------------------------------- recurring 3: the signal box
export type Lamp = 'off' | 'red' | 'green';
/** The signal box: a slate cabin labelled provers, with a panel of lamps (red "?" stuck, green ✓ proved).
    col: lamps in a column with labels beside them. */
export const SignalBox: React.FC<{x: number; y: number; s?: number; lamps: Lamp[]; labels?: string[]; at?: K; d?: number; out?: K; col?: boolean; pop?: number[]}> = ({x, y, s = 1, lamps, labels, at = 0, d = 0, out, col, pop = []}) => {
  const n = lamps.length;
  const lr = 22 * s;
  const W = col ? 560 * s : Math.max(230, 70 * n + 70) * s;
  const panelH = col ? n * 66 * s + 24 * s : 74 * s;
  const H = 66 * s + panelH + 30 * s;
  return (
    <In at={at} d={d} out={out} x={x} y={y} w={W} h={H + 50 * s} from="pop">
      {/* roof */}
      <div style={{position: 'absolute', left: -14 * s, top: 0, width: W + 28 * s, height: 40 * s, background: '#59606e', clipPath: 'polygon(6% 0, 94% 0, 100% 100%, 0 100%)', borderRadius: 4}} />
      <div style={{position: 'absolute', left: 0, top: 40 * s, width: W, height: H, borderRadius: `0 0 ${16 * s}px ${16 * s}px`, background: 'linear-gradient(180deg, #4a5160, #363c48)', border: `3px solid ${C.slate}`, boxSizing: 'border-box', boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 10 * s, textAlign: 'center', ...txt(28 * s, 800, '#e9ecf2'), letterSpacing: 3 * s}}>provers</div>
        <div style={{position: 'absolute', left: 16 * s, right: 16 * s, top: 54 * s, height: panelH, borderRadius: 10 * s, background: '#1a1d23', border: `2px solid ${rgba(C.slate, 0.6)}`}}>
          {lamps.map((l, i) => {
            const c = l === 'red' ? C.red : l === 'green' ? C.green : '#3a3f4a';
            const cxp = col ? 30 * s : (W - 32 * s) / 2 + (i - (n - 1) / 2) * 70 * s;
            const cyp = col ? 12 * s + lr + i * 66 * s : panelH / 2;
            const pp = pop[i] ?? 1;
            return (
              <React.Fragment key={i}>
                <div style={{position: 'absolute', left: cxp - lr, top: cyp - lr, width: 2 * lr, height: 2 * lr, borderRadius: 99, background: l === 'off' ? '#262a33' : rgba(c, 0.25), border: `${3 * s}px solid ${c}`, boxSizing: 'border-box', boxShadow: l === 'off' ? undefined : `0 0 ${18 * s}px ${rgba(c, 0.7)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.8 + 0.2 * pp})`}}>
                  {l === 'off' ? null : <span style={{...txt(26 * s, 800, c)}}>{l === 'red' ? '?' : '✓'}</span>}
                </div>
                {col && labels ? <div style={{position: 'absolute', left: cxp + lr + 16 * s, top: cyp - 16 * s, ...txt(24 * s, 700, l === 'green' ? C.green : l === 'red' ? C.red : C.dim, true)}}>{labels[i]}</div> : null}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </In>
  );
};

// ---------------------------------------------------------------- the timetable sheet (S0-1, S8-2)
/** A ruled timetable sheet with columns n and sum_up_to(n). rows: [n, value, colour, opacity]. */
export const Sheet: React.FC<{x: number; y: number; w: number; rows: {n: string; v: string; c?: string; o?: number; lit?: boolean; fill?: number}[]; rowH?: number; o?: number}> = ({x, y, w, rows, rowH = 50, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, borderRadius: 12, background: '#efe9dc', boxShadow: '0 16px 40px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
    <div style={{display: 'flex', borderBottom: '3px solid #2a2d35', background: '#e2dac8'}}>
      <div style={{width: '34%', padding: '10px 20px', ...txt(28, 800, '#2a2d35', true)}}>n</div>
      <div style={{width: '66%', padding: '10px 20px', ...txt(28, 800, '#2a2d35', true), borderLeft: '2px solid #b9b09c'}}>sum_up_to(n)</div>
    </div>
    {rows.map((r, i) => (
      <div key={i} style={{display: 'flex', height: rowH, alignItems: 'center', borderBottom: '1.5px solid #c9c0ac', opacity: r.o ?? 1, background: r.lit ? rgba(C.gold, 0.3) : r.fill ? rgba(C.violet, 0.35 * r.fill) : undefined}}>
        <div style={{width: '34%', padding: '0 20px', boxSizing: 'border-box', ...txt(28, 700, r.c || '#2a2d35', true)}}>{r.n}</div>
        <div style={{width: '66%', padding: '0 20px', boxSizing: 'border-box', height: '100%', display: 'flex', alignItems: 'center', borderLeft: '2px solid #b9b09c', ...txt(28, 700, r.c || '#2a2d35', true)}}>{r.v}</div>
      </div>
    ))}
  </div>
);

// ---------------------------------------------------------------- mileposts and buffer stop (S3-1, S3-2, S6-3)
/** A buffer stop (SVG) standing on a track at (x, y). */
export const BufferStop: React.FC<{x: number; y: number; s?: number; o?: number; c?: string}> = ({x, y, s = 1, o = 1, c = '#d05050'}) => (
  <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-4} y={-46} width={16} height={60} rx={3} fill="#6b6f78" />
    <rect x={-14} y={-40} width={30} height={22} rx={4} fill={c} stroke="#0b0c10" strokeWidth={2.5} />
    <rect x={-18} y={-36} width={6} height={14} rx={2} fill="#e9ecf2" />
  </g>
);
/** A milepost (SVG): a short white post with a label under the track. */
export const Milepost: React.FC<{x: number; y: number; label: string; o?: number; c?: string; fs?: number; sx?: number}> = ({x, y, label, o = 1, c = C.dim, fs = 26, sx = 1}) => (
  <g opacity={o}>
    <rect x={x - 4} y={y - 52} width={8} height={36} rx={2} fill="#e9ecf2" />
    <g transform={`translate(${x},${y + 58}) scale(${sx},1)`}><text x={0} y={0} textAnchor="middle" fill={c} fontFamily={MONO} fontSize={fs} fontWeight={600}>{label}</text></g>
  </g>
);
/** The billion-scale line as S3-1 leaves it and S3-2 changes it: 0 … 6 billion over w px. stopV: where the
    buffer stop stands, in billions; green up to it, dashed grey from it to the cutoff, red beyond. */
export const CUT = 6.074000999;
export const BillionLine: React.FC<{x: number; y: number; w: number; stopV: number; o?: number; fs?: number; labels?: boolean; redO?: number; greyO?: number; cutLabel?: number}> = ({x, y, w, stopV, o = 1, fs = 26, labels = true, redO = 1, greyO = 1, cutLabel = 0}) => {
  const max = 6.6;
  const sx = (v: number) => x + (v / max) * w;
  const stopX = Math.max(sx(stopV), x + 8);
  return (
    <g opacity={o}>
      <Track x1={x} x2={x + w} y={y} />
      <line x1={x} y1={y} x2={stopX} y2={y} stroke={C.green} strokeWidth={14} strokeLinecap="round" opacity={0.85} />
      {stopX < sx(CUT) ? <line x1={stopX} y1={y} x2={sx(CUT)} y2={y} stroke={'#8d939f'} strokeWidth={10} strokeDasharray="18 12" opacity={greyO} /> : null}
      <line x1={sx(CUT)} y1={y} x2={x + w} y2={y} stroke={C.red} strokeWidth={14} opacity={redO} />
      {labels ? [0, 1, 2, 3, 4, 5, 6].map(v => <Milepost key={v} x={sx(v)} y={y} fs={fs} label={v === 0 ? '0' : `${v} billion`} o={v === 6 && cutLabel > 0 ? 0 : 1} />) : null}
      <BufferStop x={stopX} y={y} />
      {cutLabel > 0 ? <g opacity={cutLabel}><rect x={sx(CUT) - 4} y={y - 52} width={8} height={36} rx={2} fill={C.gold} /><text x={sx(CUT)} y={y + 58} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontSize={fs} fontWeight={700}>6,074,000,999</text></g> : null}
    </g>
  );
};

// ---------------------------------------------------------------- the loading gauge and a wagon (S2-3, S6-2)
/** A loading gauge (SVG) over a short track: two posts and a gold top bar at height h above the rail. */
export const Gauge: React.FC<{x: number; y: number; w?: number; h?: number; barC?: string; label?: React.ReactNode; o?: number}> = ({x, y, w = 300, h = 260, barC = C.gold, label = 'u64::MAX', o = 1}) => (
  <g opacity={o}>
    <rect x={x - w / 2 - 14} y={y - h - 10} width={14} height={h + 10} fill="#7d8494" />
    <rect x={x + w / 2} y={y - h - 10} width={14} height={h + 10} fill="#7d8494" />
    <rect x={x - w / 2 - 20} y={y - h - 22} width={w + 40} height={16} rx={4} fill={barC} />
    {typeof label === 'string' ? <text x={x} y={y - h - 38} textAnchor="middle" fill={barC} fontFamily={MONO} fontSize={30} fontWeight={700}>{label}</text> : label}
  </g>
);
/** A wagon (SVG) at (x, y = rail level) with a load of height load above the deck. */
export const Wagon: React.FC<{x: number; y: number; w?: number; load?: number; label?: string; loadC?: string; c?: string; o?: number; loadLabel?: string}> = ({x, y, w = 200, load = 0, label, loadC = C.blue, c = '#5a6070', o = 1, loadLabel}) => (
  <g opacity={o}>
    <rect x={x - w / 2} y={y - 54} width={w} height={36} rx={6} fill={c} stroke="#0b0c10" strokeWidth={3} />
    <circle cx={x - w / 2 + 34} cy={y - 14} r={13} fill="#0b0c10" /><circle cx={x + w / 2 - 34} cy={y - 14} r={13} fill="#0b0c10" />
    {load > 0 ? <rect x={x - w / 2 + 14} y={y - 54 - load} width={w - 28} height={load} rx={6} fill={rgba(loadC, 0.55)} stroke={loadC} strokeWidth={3} /> : null}
    {label ? <text x={x} y={y - 28} textAnchor="middle" fill="#ffffff" fontFamily={MONO} fontSize={24} fontWeight={700}>{label}</text> : null}
    {loadLabel && load > 40 ? <text x={x} y={y - 54 - load / 2 + 9} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24} fontWeight={700}>{loadLabel}</text> : null}
  </g>
);

/** A small triangle of dots (SVG), rows 1..n, left-aligned, dot spacing g. */
export const Dots: React.FC<{x: number; y: number; n: number; g?: number; r?: number; c?: string; o?: number; flip?: boolean; extra?: number; extraC?: string}> = ({x, y, n, g = 40, r = 13, c = C.gold, o = 1, flip, extra = 0, extraC = C.teal}) => {
  const out: React.ReactNode[] = [];
  for (let row = 0; row < n; row++) for (let j = 0; j <= row; j++) {
    const rr = flip ? n - 1 - row : row;
    out.push(<circle key={`${row}-${j}`} cx={x + j * g} cy={y + rr * g} r={r} fill={c} opacity={o} />);
  }
  return <g>{out}</g>;
};

/** A mono label in SVG. */
export const Mono: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; a?: 'start' | 'middle' | 'end'; o?: number; children?: React.ReactNode}> = ({x, y, s = 28, c = C.text, w = 700, a = 'start', o = 1, children}) => (
  <text x={x} y={y} fill={c} fontFamily={MONO} fontSize={s} fontWeight={w} textAnchor={a} opacity={o}>{children}</text>
);
/** A sans label in SVG. */
export const Sans: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; a?: 'start' | 'middle' | 'end'; o?: number; it?: boolean; children?: React.ReactNode}> = ({x, y, s = 28, c = C.text, w = 600, a = 'start', o = 1, it, children}) => (
  <text x={x} y={y} fill={c} fontFamily={FONT} fontSize={s} fontWeight={w} textAnchor={a} opacity={o} fontStyle={it ? 'italic' : undefined}>{children}</text>
);

/** useS shortcut: a 0..1 fade that is 0 before the key. */
export const useFade = () => {
  const S = useS();
  return (k: K, dur = 12, d = 0) => (S.on(k, d) ? S.lin(k, dur, d) : 0);
};

// ---------------------------------------------------------------- the running code (from the source)
export const WHILE = ['pub fn sum_up_to(n: u64) -> u64 {', '    let mut sum = 0;', '    let mut i = 0;', '    while i < n {', '        i += 1;', '        sum += i;', '    }', '    sum', '}'];
export const REQ_EXACT = '#[requires(n@ * (n@ + 1) / 2 <= u64::MAX@)]';
export const ENS = '#[ensures(result@ == n@ * (n@ + 1) / 2)]';
export const INV1 = '#[invariant(i@ <= n@)]';
export const INV2 = '#[invariant(sum@ == i@ * (i@ + 1) / 2)]';
/** Geometry of a CodeCard: line top (1-based line index) and column x, for overlays. */
export const cg = (x: number, y: number, s: number, gut = true, title = false) => {
  const lh = s * 1.45, padL = gut ? s * 1.1 : s * 0.8, top = y + 2 + s * 0.5 + (title ? s * 0.72 * 1.25 + s * 0.68 + 1 : 0);
  return {lh, line: (i: number) => top + (i - 1) * lh, col: (c: number) => x + 2 + padL + c * s * 0.6, cw: s * 0.6};
};

// ---------------------------------------------------------------- a code panel with per-line motion
export type PL = {t: string; m?: string; o?: number; dy?: number; dx?: number; h?: number; bg?: string; c?: string; typed?: number; node?: React.ReactNode};
/** A code panel like CodeCard (same geometry: lh = 1.45 s, gutter), but each line can move (dx, dy), fade (o),
    close up (h 0..1), type in (typed 0..1), take a background (bg) or be replaced by a node. */
export const Panel: React.FC<{x: number; y: number; w: number; s?: number; lines: PL[]; o?: number; gut?: boolean; border?: string; style?: React.CSSProperties}> = ({x, y, w, s = 28, lines, o = 1, gut = true, border = C.line, style}) => {
  const lh = s * 1.45, padL = gut ? s * 1.1 : s * 0.8;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, boxSizing: 'border-box', borderRadius: 16, background: '#111318', border: `2px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', ...style}}>
      <div style={{padding: `${s * 0.5}px 0`, position: 'relative'}}>
        {lines.map((ln, i) => {
          const h = ln.h ?? 1;
          if (h <= 0.005) return null;
          const t = ln.typed === undefined ? ln.t : ln.t.slice(0, Math.round(ln.t.length * clamp01(ln.typed)));
          const lc = ln.c || (/^\s*#\[invariant/.test(ln.t) ? C.teal : undefined); // proof annotations are teal
          return (
            <div key={i} style={{position: 'relative', height: lh * h, opacity: (ln.o ?? 1) * Math.min(1, h * 1.5), background: ln.bg}}>
              {gut && ln.m ? <div style={{position: 'absolute', left: s * 0.35, top: lh * 0.12, width: s * 0.22, height: lh * 0.76, borderRadius: 3, background: MODE[ln.m]}} /> : null}
              <div style={{position: 'absolute', left: 0, top: 0, transform: `translate(${ln.dx ?? 0}px, ${ln.dy ?? 0}px)`, fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: lc || C.text, paddingLeft: padL, fontWeight: lc && !ln.c ? 700 : undefined}}>
                {ln.node ?? (lc ? t || ' ' : paintRust(t || ' ', i))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
/** A box drawn over columns a..b of a panel line (1-based), for rings, highlights and underlines. */
export const ColBox: React.FC<{g: ReturnType<typeof cg>; line: number; a: number; b: number; c?: string; kind?: 'ring' | 'fill' | 'under' | 'hl'; o?: number; pad?: number; dy?: number}> = ({g, line, a, b, c = C.gold, kind = 'fill', o = 1, pad = 4, dy = 0}) => {
  const x = g.col(a) - pad, w = (b - a) * g.cw + 2 * pad, y = g.line(line) + dy;
  if (o <= 0) return null;
  if (kind === 'under') return <div style={{position: 'absolute', left: x + pad, top: y + g.lh * 0.88, width: w - 2 * pad, height: 4, borderRadius: 2, background: c, opacity: o}} />;
  if (kind === 'ring') return <div style={{position: 'absolute', left: x - 4, top: y + 2, width: w + 8, height: g.lh - 4, borderRadius: 999, border: `3px solid ${c}`, opacity: o, boxSizing: 'border-box'}} />;
  if (kind === 'hl') return <div style={{position: 'absolute', left: x, top: y + 3, width: w, height: g.lh - 6, borderRadius: 6, background: rgba(c, 0.38), opacity: o, mixBlendMode: 'screen'}} />;
  return <div style={{position: 'absolute', left: x, top: y + 3, width: w, height: g.lh - 6, borderRadius: 6, background: rgba(c, 0.25), border: `2px solid ${c}`, opacity: o, boxSizing: 'border-box'}} />;
};
