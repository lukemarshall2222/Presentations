// Part 3 drawing helpers: labels, the provenance badge at a legible size, the three keys and their program cards,
// the Toolkit card, list cells, the chessboard, the gauges and the clotheslines.
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import {W} from './series';

type K = string | number;
export const LILAC = C.violet;
export const BRASS = '#c9a14a';
export const ROSE = W.invalid;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** Text that fades in on a cue (and out on another). Raw divs always carry a colour. */
export const Txt: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; c?: string; s?: number; w?: number; mono?: boolean; center?: boolean; width?: number; o?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, at, d = 0, out, c = C.text, s = 28, w = 600, mono, center, width, o = 1, style, children}) => {
    const S = useS();
    if (at !== undefined && !S.on(at, d)) return null;
    const p = (at === undefined ? 1 : S.lin(at, 10, d)) * (out === undefined ? 1 : 1 - S.lin(out, 10));
    if (p <= 0) return null;
    const ww = width ?? (center ? 1200 : undefined);
    return <div style={{position: 'absolute', left: center ? x - (ww as number) / 2 : x, top: y, width: ww, textAlign: center ? 'center' : undefined, opacity: p * o, color: c,
      fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, lineHeight: 1.25, whiteSpace: width ? 'normal' : 'nowrap', ...style}}>{children}</div>;
  };

/** Provenance badge (illustration, corrected ...). The series' Illus is 19 px; this one keeps the 24 px floor. */
export const Prov: React.FC<{x: number; y: number; t?: string; at?: K; d?: number; c?: string}> = ({x, y, t = 'illustration', at, d = 0, c = C.dim}) => {
  const S = useS();
  if (at !== undefined && !S.on(at, d)) return null;
  const o = at !== undefined ? S.lin(at, 12, d) : 1;
  return <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 24, fontWeight: 700, letterSpacing: 1.5, color: c,
    border: `2px solid ${rgba(c, 0.55)}`, borderRadius: 9, padding: '2px 12px', whiteSpace: 'nowrap', background: rgba(C.bg, 0.7)}}>{t}</div>;
};

/** Code line metrics for the series Code card (padding 18 px, line height 1.38). */
export const lineY = (y: number, size: number, line: number, title = false) => y + 18 + (title ? size * 0.72 * 1.4 + 10 : 0) + (line - 1) * size * 1.38;
export const charX = (x: number, size: number, col: number) => x + 26 + col * size * 0.6;

// ---------------------------------------------------------------- the three keys
/** A lilac key, drawn pointing down, its bit's tip at (x, y); rot turns it about the tip. */
export const KeyG: React.FC<{x: number; y: number; rot?: number; k?: number; o?: number; label?: string}> = ({x, y, rot = 0, k = 1, o = 1, label}) => {
  // the label stays upright: beside the bow while the key hangs, lifted clear of the bow and the keyhole's glow once it has turned
  const t = clamp01(-rot / 90);
  return (
    <g transform={`translate(${x},${y}) scale(${k})`} opacity={o}>
      <g transform={`rotate(${rot}) translate(0,-118)`}>
        <circle cx={0} cy={0} r={24} fill="none" stroke={LILAC} strokeWidth={11} />
        <rect x={-5.5} y={22} width={11} height={96} rx={3} fill={LILAC} />
        <rect x={5} y={84} width={18} height={10} rx={2} fill={LILAC} />
        <rect x={5} y={100} width={13} height={10} rx={2} fill={LILAC} />
      </g>
      {label ? <text x={lerp(34, -150, t)} y={lerp(-112, -68, t)} fill={LILAC} fontFamily={MONO} fontWeight={700} fontSize={26 / k}>{label}</text> : null}
    </g>
  );
};
/** A brass keyhole plate centred at (x, y); glow 0..1 lights it lilac. */
export const Keyhole: React.FC<{x: number; y: number; k?: number; glow?: number}> = ({x, y, k = 1, glow = 0}) => (
  <g transform={`translate(${x},${y}) scale(${k})`}>
    {glow > 0 ? <circle r={58} fill={rgba(LILAC, 0.28 * glow)} /> : null}
    {glow > 0 ? <circle r={42} fill={rgba(LILAC, 0.3 * glow)} /> : null}
    <circle r={30} fill="#2d2716" stroke={BRASS} strokeWidth={4} />
    <circle cx={0} cy={-6} r={8} fill="#05070d" />
    <polygon points="-6,-2 6,-2 9,16 -9,16" fill="#05070d" />
  </g>
);
/** One program card with its keyhole at the lower edge and its key.
    drop: 0 = key off the top of the frame, 1 = hanging above the keyhole. turn: 0..1 = inserted, then turned 90°. */
export const ProgCard: React.FC<{x: number; y: number; w: number; h: number; name: string; q?: string; label?: string; drop: number; turn: number; glow?: number; k?: number; o?: number; s?: number}> =
  ({x, y, w, h, name, q, label, drop, turn, glow = 0, k = 1, o = 1, s = 40}) => {
    const hx = x + w / 2, hy = y + h - 52 * k;
    const ins = clamp01(turn / 0.4), rot = -90 * clamp01((turn - 0.4) / 0.6);
    const hangY = hy - 70 * k;
    const tipY = drop < 1 ? lerp(-60, hangY, drop) : lerp(hangY, hy + 2 * k, ins);
    return (
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o, pointerEvents: 'none'}}>
        <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 22 * k, padding: `${18 * k}px ${22 * k}px`,
          background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(LILAC, 0.45)}`, borderTop: `${6 * k}px solid ${LILAC}`, color: C.text}}>
          <div style={{fontFamily: FONT, fontSize: s, fontWeight: 800, color: C.text, lineHeight: 1.1}}>{name}</div>
          {q ? <div style={{fontFamily: FONT, fontSize: s * 0.75, fontWeight: 600, color: C.gold, marginTop: 10 * k}}>{q}</div> : null}
        </div>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Keyhole x={hx} y={hy} k={k} glow={glow} />
          {drop > 0 ? <KeyG x={hx} y={tipY} rot={rot} k={k * 0.9} label={label} /> : null}
        </svg>
      </div>
    );
  };
/** The small program card in the top-right corner, whose key turns on a cue. */
export const CornerKey: React.FC<{name: string; label: string; at: K}> = ({name, label, at}) => {
  const S = useS();
  const turn = S.ease(at, 30);
  // the label sits in the card, above the turned key, so the two never overlap
  return <>
    <ProgCard x={1570} y={34} w={300} h={170} name={name} drop={1} turn={turn} glow={S.lin(at, 12, 24)} k={0.62} s={26} />
    <div style={{position: 'absolute', left: 1592, top: 96, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: LILAC, opacity: S.lin(at, 12, 18)}}>{label}</div>
  </>;
};

// ---------------------------------------------------------------- Toolkit card
export type TRow = {code: string; note: string; at: K; c?: string};
/** The Toolkit card: rows type in on their cues. */
export const Toolkit: React.FC<{x: number; y: number; w: number; rows: TRow[]; s?: number; title?: string; cols?: number; rowH?: number}> = ({x, y, w, rows, s = 32, title = 'Toolkit', cols = 1, rowH}) => {
  const S = useS();
  const rh = rowH ?? s * 2.4;
  const per = Math.ceil(rows.length / cols), cw = (w - 60) / cols;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 90 + per * rh, boxSizing: 'border-box', borderRadius: 24, padding: '22px 30px',
      background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.teal, 0.5)}`, borderTop: `6px solid ${C.teal}`, color: C.text, boxShadow: '0 20px 50px rgba(0,0,0,0.45)'}}>
      <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.teal, letterSpacing: 3, textTransform: 'uppercase'}}>{title}</div>
      {rows.map((r, i) => {
        if (!S.on(r.at)) return null;
        const p = S.lin(r.at, 24);
        const n = Math.ceil(r.code.length * p);
        const col = Math.floor(i / per), row = i % per;
        return (
          <div key={i} style={{position: 'absolute', left: 30 + col * cw, top: 70 + row * rh, width: cw - 20, color: C.text}}>
            <div style={{fontFamily: MONO, fontSize: s, fontWeight: 700, color: r.c || W.kw, whiteSpace: 'pre'}}>{r.code.slice(0, n)}</div>
            <div style={{fontFamily: FONT, fontSize: s * 0.8, fontWeight: 500, color: C.dim, opacity: S.lin(r.at, 12, 14), whiteSpace: 'nowrap'}}>{r.note}</div>
          </div>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------- list cells
export const HATCH = (c: string) => `repeating-linear-gradient(135deg, ${rgba(c, 0.55)} 0 6px, transparent 6px 16px)`;
/** One list cell. hatch (0..1) sweeps grey hatching in from the left; mark rings it. */
export const Cell: React.FC<{x: number; y: number; v: React.ReactNode; w?: number; h?: number; s?: number; c?: string; o?: number; hatch?: number; dashed?: boolean; fill?: string; style?: React.CSSProperties}> =
  ({x, y, v, w = 110, h = 110, s = 50, c = C.slate, o = 1, hatch = 0, dashed, fill, style}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 16, opacity: o,
      border: `3px ${dashed ? 'dashed' : 'solid'} ${c}`, background: fill ?? (dashed ? 'transparent' : rgba(c, 0.14)), overflow: 'hidden', color: C.text, ...style}}>
      {hatch > 0 ? <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${hatch * 100}%`, background: HATCH(C.dim)}} /> : null}
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text}}>{v}</div>
    </div>
  );
/** Small link arrows between cells at x0 + i*step (drawn in an Svg). */
export const Links: React.FC<{x0: number; y: number; step: number; cw: number; n: number; o?: number; c?: string}> = ({x0, y, step, cw, n, o = 1, c = C.dim}) => (
  <g opacity={o}>
    {Array.from({length: n - 1}, (_, i) => {
      const a = x0 + i * step + cw + 6, b = x0 + (i + 1) * step - 8;
      return <g key={i}><line x1={a} y1={y} x2={b - 10} y2={y} stroke={c} strokeWidth={4} /><polygon points={`${b},${y} ${b - 13},${y - 8} ${b - 13},${y + 8}`} fill={c} /></g>;
    })}
  </g>
);

// ---------------------------------------------------------------- chessboard
/** A queen glyph, drawn as a crown, centred at (x, y) with size s (svg). */
export const QueenG: React.FC<{x: number; y: number; s: number; c?: string; o?: number}> = ({x, y, s, c = C.gold, o = 1}) => {
  const k = s / 100;
  return (
    <g transform={`translate(${x},${y}) scale(${k})`} opacity={o}>
      <polygon points="-38,22 -44,-24 -22,2 0,-34 22,2 44,-24 38,22" fill={c} stroke={C.bg} strokeWidth={4} strokeLinejoin="round" />
      <rect x={-40} y={24} width={80} height={14} rx={5} fill={c} stroke={C.bg} strokeWidth={4} />
      <circle cx={-44} cy={-28} r={7} fill={c} /><circle cx={0} cy={-38} r={7} fill={c} /><circle cx={44} cy={-28} r={7} fill={c} />
    </g>
  );
};
/** Board squares (svg): n x n at (x, y), square size sq. */
export const Squares: React.FC<{x: number; y: number; n: number; sq: number; o?: number; rows?: number}> = ({x, y, n, sq, o = 1, rows}) => (
  <g opacity={o}>
    {Array.from({length: (rows ?? n) * n}, (_, k) => {
      const r = Math.floor(k / n), c = k % n;
      return <rect key={k} x={x + c * sq} y={y + r * sq} width={sq} height={sq} fill={(r + c) % 2 ? '#26314f' : '#3b4870'} />;
    })}
    <rect x={x} y={y} width={n * sq} height={(rows ?? n) * sq} fill="none" stroke={C.line} strokeWidth={3} />
  </g>
);

// ---------------------------------------------------------------- gauges
/** Four round gauges in a row with links between neighbours. vals may be fractional (needles animate). */
export const Gauges: React.FC<{x: number; y: number; r: number; gap: number; vals: number[]; labels: string[]; max?: number; links: number[]; linkC: string[]; syms?: string[]; s?: number}> =
  ({x, y, r, gap, vals, labels, max = 4, links, linkC, syms = ['=', '>=', '='], s = 24}) => {
    const cx = (i: number) => x + r + i * (2 * r + gap);
    const ang = (v: number) => (-120 + (240 * Math.min(v, max)) / max) * Math.PI / 180;
    return (
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {links.map((p, i) => p > 0 ? (
          <g key={'l' + i} opacity={p}>
            <line x1={cx(i) + r + 4} y1={y} x2={cx(i + 1) - r - 4} y2={y} stroke={linkC[i]} strokeWidth={6} strokeLinecap="round" />
            <rect x={(cx(i) + cx(i + 1)) / 2 - 30} y={y - 24} width={60} height={46} rx={10} fill={C.bg} stroke={linkC[i]} strokeWidth={3} />
            <text x={(cx(i) + cx(i + 1)) / 2} y={y + 9} textAnchor="middle" fill={linkC[i]} fontFamily={MONO} fontWeight={700} fontSize={26}>{syms[i]}</text>
          </g>
        ) : null)}
        {vals.map((v, i) => {
          const a = ang(v);
          return (
            <g key={i}>
              <circle cx={cx(i)} cy={y} r={r} fill={C.panel2} stroke={C.slate} strokeWidth={4} />
              {Array.from({length: max + 1}, (_, t) => { const b = ang(t); return <line key={t} x1={cx(i) + Math.sin(b) * (r - 14)} y1={y - Math.cos(b) * (r - 14)} x2={cx(i) + Math.sin(b) * (r - 4)} y2={y - Math.cos(b) * (r - 4)} stroke={C.dim} strokeWidth={3} />; })}
              <line x1={cx(i)} y1={y} x2={cx(i) + Math.sin(a) * (r - 18)} y2={y - Math.cos(a) * (r - 18)} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
              <circle cx={cx(i)} cy={y} r={8} fill={C.gold} />
              <text x={cx(i)} y={y + r * 0.62} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={s + 4}>{Math.round(v)}</text>
              <text x={cx(i)} y={y + r + s + 12} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontWeight={600} fontSize={s}>{labels[i]}</text>
            </g>
          );
        })}
      </svg>
    );
  };
export const GAUGE_LABELS = ['length front', 'lenf', 'length rear', 'lenr'];

// ---------------------------------------------------------------- clotheslines
/** A clothesline (svg) from x to x + w at height y, with a sag, its name and an end arrow. */
export const LineG: React.FC<{x: number; y: number; w: number; name: string; arrow: 'pop' | 'push'; o?: number; s?: number}> = ({x, y, w, name, arrow, o = 1, s = 28}) => (
  <g opacity={o}>
    <line x1={x} y1={y - 30} x2={x} y2={y + 30} stroke={C.slate} strokeWidth={6} strokeLinecap="round" />
    <line x1={x + w} y1={y - 30} x2={x + w} y2={y + 30} stroke={C.slate} strokeWidth={6} strokeLinecap="round" />
    <path d={`M${x},${y} Q${x + w / 2},${y + 18} ${x + w},${y}`} fill="none" stroke={C.dim} strokeWidth={3} />
    <text x={x - 24} y={y - 44} textAnchor="start" fill={C.text} fontFamily={FONT} fontWeight={800} fontSize={s}>{name}</text>
    {arrow === 'pop'
      ? <g><line x1={x - 20} y1={y + 70} x2={x - 120} y2={y + 70} stroke={C.teal} strokeWidth={5} /><polygon points={`${x - 132},${y + 70} ${x - 116},${y + 60} ${x - 116},${y + 80}`} fill={C.teal} /><text x={x - 76} y={y + 110} textAnchor="middle" fill={C.teal} fontFamily={FONT} fontWeight={700} fontSize={s - 2}>pop</text></g>
      : <g><line x1={x - 130} y1={y + 70} x2={x - 30} y2={y + 70} stroke={C.gold} strokeWidth={5} /><polygon points={`${x - 18},${y + 70} ${x - 34},${y + 60} ${x - 34},${y + 80}`} fill={C.gold} /><text x={x - 76} y={y + 110} textAnchor="middle" fill={C.gold} fontFamily={FONT} fontWeight={700} fontSize={s - 2}>push</text></g>}
  </g>
);
/** A pegged card hanging from a clothesline: (x, y) is the peg point. sx (-1..1) flips it. */
export const PegCard: React.FC<{x: number; y: number; v: React.ReactNode; w?: number; h?: number; s?: number; c?: string; o?: number; sx?: number; dashed?: boolean}> =
  ({x, y, v, w = 96, h = 120, s = 48, c = C.blue, o = 1, sx = 1, dashed}) => (
    <div style={{position: 'absolute', left: x - w / 2, top: y - 8, width: w, height: h + 8, opacity: o, transform: `scaleX(${sx})`, color: C.text}}>
      <div style={{position: 'absolute', left: w / 2 - 7, top: 0, width: 14, height: 26, borderRadius: 4, background: '#b78b5a', zIndex: 2}} />
      <div style={{position: 'absolute', left: 0, top: 10, width: w, height: h, boxSizing: 'border-box', borderRadius: 12, border: `3px ${dashed ? 'dashed' : 'solid'} ${c}`,
        background: dashed ? 'transparent' : `linear-gradient(180deg, ${rgba(c, 0.32)}, ${rgba(c, 0.16)})`, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text}}>{v}</div>
    </div>
  );

/** Pause beats: the shared Main.tsx now holds the push-in while the ring runs, so this only wraps the scene.
    (It used to cancel the push-in itself; doing both would shrink the picture during the countdown.) */
export const Freeze: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080}}>{children}</div>
);

export {interpolate, CL};
