// The recurring pieces of "As Likely as Possible": maths typesetting (real sub/superscripts, stacked fractions,
// drawn hats), plot helpers, the ten tosses, the felt, the odds board, chips, dice, and the computed data.
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import data from './data.json';

type K = string | number;
export const D = data as any;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const npdf = (x: number, m: number, s: number) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
export const lik = (p: number) => p ** 7 * (1 - p) ** 3;
export const TOSS = [1, 0, 1, 1, 1, 0, 1, 1, 0, 1];

// ---------------------------------------------------------------- maths typesetting
/** Subscript and superscript, set as real lowered/raised smaller text. */
export const sb = (x: React.ReactNode) => <span style={{fontSize: '0.62em', verticalAlign: '-0.4em', lineHeight: 0}}>{x}</span>;
export const sp = (x: React.ReactNode) => <span style={{fontSize: '0.62em', verticalAlign: '0.85em', lineHeight: 0}}>{x}</span>;
/** A stacked fraction. */
export const Fr: React.FC<{n: React.ReactNode; d: React.ReactNode; s?: number; c?: string}> = ({n, d, s = 0.86, c}) => (
  <span style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', verticalAlign: 'middle', margin: '0 0.12em', fontSize: `${s}em`, lineHeight: 1.12, transform: 'translateY(-0.08em)'}}>
    <span style={{padding: '0 0.18em'}}>{n}</span>
    <span style={{alignSelf: 'stretch', height: Math.max(2, 0.06 * 40), background: c || 'currentColor', margin: '0.04em 0', borderRadius: 1}} />
    <span style={{padding: '0 0.18em'}}>{d}</span>
  </span>
);
/** A letter with a drawn hat accent. */
export const Hat: React.FC<{children: React.ReactNode}> = ({children}) => (
  <span style={{position: 'relative', display: 'inline-block', lineHeight: 1.2}}>
    {children}
    <svg viewBox="0 0 20 10" style={{position: 'absolute', left: '50%', top: '0.2em', width: '0.42em', height: '0.22em', transform: 'translateX(-46%)', overflow: 'visible'}}>
      <polyline points="2,9 10,2 18,9" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);
/** A square root with its bar over the radicand. */
export const Sq: React.FC<{children: React.ReactNode; tall?: boolean}> = ({children, tall}) => (
  <span style={{whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', verticalAlign: 'middle'}}>
    <span style={{fontSize: tall ? '1.9em' : '1em', lineHeight: 1, fontWeight: 300, transform: tall ? 'translateY(-0.04em)' : undefined}}>√</span>
    <span style={{display: 'inline-block', borderTop: '0.07em solid currentColor', paddingTop: '0.06em', lineHeight: 1.15, marginLeft: '-0.02em'}}>{children}</span>
  </span>
);
/** A maths run: sans, no wrapping, explicit colour. */
export const Mx: React.FC<{s?: number; c?: string; w?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({s = 40, c = C.text, w = 600, style, children}) => (
  <span style={{fontFamily: FONT, fontSize: s, color: c, fontWeight: w, whiteSpace: 'nowrap', lineHeight: 1.3, ...style}}>{children}</span>
);
// common pieces
export const xt = <>x{sp('t')}</>;
/** The likelihood's lower-case l, set in mono so it never reads as a capital I. */
export const ell = <span style={{fontFamily: MONO, fontWeight: 500}}>l</span>;
export const St = <>Σ{sb('t')}</>;
export const Pt = <>∏{sb('t')}</>;
export const ph = <Hat>p</Hat>;
export const s2 = <>s{sp('2')}</>;
export const sig2 = <>σ{sp('2')}</>;
export const mu0 = <>μ{sb('0')}</>;
export const sig0 = <>σ{sb('0')}</>;
export const subsup = (b: React.ReactNode, t: React.ReactNode) => <span style={{display: 'inline-flex', flexDirection: 'column', fontSize: '0.62em', lineHeight: 0.95, verticalAlign: '0.62em', marginLeft: '0.04em'}}><span>{t}</span><span>{b}</span></span>;
export const sig02 = <>σ{subsup('0', '2')}</>;

// ---------------------------------------------------------------- placed text
export const Lbl: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; c?: string; s?: number; w?: number; center?: boolean; right?: boolean; mono?: boolean; o?: number; children?: React.ReactNode}> =
  ({x, y, at = 0, d = 0, out, c = C.text, s = 30, w = 600, center, right, mono, o = 1, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const p = S.lin(at, 10, d) * (out === undefined ? 1 : 1 - S.lin(out, 10));
    return <div style={{position: 'absolute', left: center ? x - 700 : right ? x - 1400 : x, top: y, width: center ? 1400 : right ? 1400 : undefined, textAlign: center ? 'center' : right ? 'right' : undefined, opacity: p * o, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, whiteSpace: 'nowrap', lineHeight: 1.25}}>{children}</div>;
  };
export const Txt: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; mono?: boolean; o?: number; center?: boolean; right?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, c = C.text, s = 30, w = 600, mono, o = 1, center, right, style, children}) => (
    <div style={{position: 'absolute', left: center ? x - 700 : right ? x - 1400 : x, top: y, width: center || right ? 1400 : undefined, textAlign: center ? 'center' : right ? 'right' : undefined, opacity: o, color: c, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, whiteSpace: 'nowrap', lineHeight: 1.25, ...style}}>{children}</div>
  );
/** The illustration / for-example badge with an explicit opacity. */
export const Badge: React.FC<{x: number; y: number; t?: string; o?: number}> = ({x, y, t = 'illustration', o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 22, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap'}}>{t}</div>
);
/** Writes its children left to right, like chalk or a pen, on a key. */
export const Wipe: React.FC<{at: K; d?: number; dur?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({at, d = 0, dur = 14, style, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.lin(at, dur, d);
  return <span style={{display: 'inline-block', clipPath: `inset(-20% ${(1 - p) * 100}% -20% -2%)`, ...style}}>{children}</span>;
};
export const Tick: React.FC<{c?: string; s?: number}> = ({c = C.green, s = 1}) => (
  <svg viewBox="0 0 24 24" style={{width: `${0.9 * s}em`, height: `${0.9 * s}em`, verticalAlign: '-0.12em'}}><polyline points="4,13 10,19 20,5" fill="none" stroke={c} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" /></svg>
);

// ---------------------------------------------------------------- plots
export type Pl = {x: number; y: number; w: number; h: number; xr: [number, number]; yr: [number, number]};
export const X = (p: Pl, u: number) => p.x + ((u - p.xr[0]) / (p.xr[1] - p.xr[0])) * p.w;
export const Y = (p: Pl, v: number) => p.y + p.h - ((v - p.yr[0]) / (p.yr[1] - p.yr[0])) * p.h;
export const path = (p: Pl, f: (u: number) => number, a: number, b: number, n = 200, clipTop = true) => {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const u = a + ((b - a) * i) / n;
    const yy = Math.max(clipTop ? p.y - 30 : -9999, Math.min(p.y + p.h, Y(p, f(u))));
    d += `${i ? 'L' : 'M'}${X(p, u).toFixed(1)},${yy.toFixed(1)}`;
  }
  return d;
};
export const area = (p: Pl, f: (u: number) => number, a: number, b: number, n = 160) => `${path(p, f, a, b, n)}L${X(p, b).toFixed(1)},${p.y + p.h}L${X(p, a).toFixed(1)},${p.y + p.h}Z`;
/** Axes: x axis with ticks, optional y axis; labels in mono. */
export const Axes: React.FC<{p: Pl; xt?: number[]; xl?: React.ReactNode; yaxis?: boolean; o?: number; dp?: number; fmt?: (v: number) => string; s?: number}> = ({p, xt = [], xl, yaxis = false, o = 1, dp = 0, fmt, s = 24}) => (
  <g opacity={o}>
    <line x1={p.x - 10} y1={p.y + p.h} x2={p.x + p.w + 16} y2={p.y + p.h} stroke={C.slate} strokeWidth={3} />
    {yaxis ? <line x1={p.x} y1={p.y + p.h} x2={p.x} y2={p.y - 10} stroke={C.slate} strokeWidth={3} /> : null}
    {xt.map(u => (
      <g key={u}>
        <line x1={X(p, u)} y1={p.y + p.h} x2={X(p, u)} y2={p.y + p.h + 10} stroke={C.slate} strokeWidth={2.5} />
        <text x={X(p, u)} y={p.y + p.h + 38} fill={C.dim} fontFamily={MONO} fontSize={s} textAnchor="middle">{fmt ? fmt(u) : u.toFixed(dp)}</text>
      </g>
    ))}
    {xl ? <text x={p.x + p.w + 30} y={p.y + p.h + 9} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={30}>{xl}</text> : null}
  </g>
);
/** Partial path for a pen drawing a curve left to right: progress 0..1. */
export const evolve = (len: number, p: number) => ({strokeDasharray: `${len} ${len}`, strokeDashoffset: len * (1 - p)});

// ---------------------------------------------------------------- the desk: felt, coins, chips, dice
export const Felt: React.FC<{x?: number; y?: number; w?: number; h?: number; o?: number}> = ({x = 500, y = 890, w = 1380, h = 112, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, borderRadius: 22, background: `linear-gradient(180deg, ${C.felt}, #18231e)`, border: `2px solid ${rgba('#3f5a4c', 0.8)}`, boxShadow: 'inset 0 6px 18px rgba(0,0,0,0.35)'}} />
);
/** A coin lying flat: heads gold with H, tails dim with T. lit 0..1 warms a head from silver to gold. */
export const Coin: React.FC<{x: number; y: number; r?: number; head: boolean; lit?: number; o?: number; s?: number}> = ({x, y, r = 32, head, lit = 1, o = 1, s = 1}) => {
  const col = head ? (lit >= 1 ? C.gold : mixHex('#b9bec8', C.gold, lit)) : '#7d828c';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <circle r={r} fill={rgba(col, head ? 0.22 : 0.12)} stroke={col} strokeWidth={3.5} />
      <circle r={r - 7} fill="none" stroke={rgba(col, 0.45)} strokeWidth={1.6} />
      <text y={r * 0.34} textAnchor="middle" fill={col} fontFamily={FONT} fontWeight={800} fontSize={r * 0.95}>{head ? 'H' : 'T'}</text>
    </g>
  );
};
export const mixHex = (a: string, b: string, t: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = (sh: number) => Math.round(lerp((pa >> sh) & 255, (pb >> sh) & 255, clamp01(t)));
  return '#' + [16, 8, 0].map(sh => ch(sh).toString(16).padStart(2, '0')).join('');
};
/** A casino chip seen from above, in a given colour. */
export const ChipS: React.FC<{x: number; y: number; r?: number; c?: string; o?: number; label?: React.ReactNode; hollow?: boolean}> = ({x, y, r = 20, c = C.blue, o = 1, label, hollow}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    {hollow ? <circle r={r} fill="none" stroke={c} strokeWidth={4} /> : <>
      <circle r={r} fill={c} />
      <circle r={r} fill="none" stroke={rgba('#ffffff', 0.85)} strokeWidth={r * 0.28} strokeDasharray={`${r * 0.5} ${r * 0.55}`} />
      <circle r={r * 0.58} fill={mixHex(c, '#16181d', 0.25)} stroke={rgba('#ffffff', 0.55)} strokeWidth={1.4} />
    </>}
    {label ? <text y={-r - 12} textAnchor="middle" fill={c} fontFamily={FONT} fontWeight={700} fontSize={26}>{label}</text> : null}
  </g>
);
const PIPS: Record<number, [number, number][]> = {
  1: [[0.5, 0.5]], 2: [[0.27, 0.27], [0.73, 0.73]], 3: [[0.25, 0.25], [0.5, 0.5], [0.75, 0.75]],
  4: [[0.27, 0.27], [0.73, 0.27], [0.27, 0.73], [0.73, 0.73]], 5: [[0.25, 0.25], [0.75, 0.25], [0.5, 0.5], [0.25, 0.75], [0.75, 0.75]],
  6: [[0.27, 0.22], [0.73, 0.22], [0.27, 0.5], [0.73, 0.5], [0.27, 0.78], [0.73, 0.78]],
};
export const pipsOf = (n: number) => PIPS[n];
/** A die face (DOM), size px, pips in a colour; pipO hides pips (0..1). */
export const DieFace: React.FC<{n: number; size?: number; c?: string; bg?: string; pipO?: number; border?: string; style?: React.CSSProperties}> = ({n, size = 100, c = C.bg, bg = '#ece6da', pipO = 1, border, style}) => (
  <div style={{position: 'relative', width: size, height: size, borderRadius: size * 0.16, background: bg, border: border || `2px solid ${rgba('#000000', 0.25)}`, boxSizing: 'border-box', ...style}}>
    {PIPS[n].map(([u, v], i) => <div key={i} style={{position: 'absolute', left: u * size - size * 0.085, top: v * size - size * 0.085, width: size * 0.17, height: size * 0.17, borderRadius: '50%', background: c, opacity: pipO}} />)}
  </div>
);

// ---------------------------------------------------------------- the odds board (recurring element 2)
export type BoardEntry = {node: React.ReactNode; at?: K; d?: number; lit?: K; rubAt?: K; re?: React.ReactNode; reAt?: K};
/** The chalk slate. Entries without `at` are already chalked; `at` chalks one in; `lit` brightens it; `rubAt` rubs it
    out and `reAt` re-chalks `re` in its place. */
export const OddsBoard: React.FC<{x?: number; y?: number; w?: number; entries: BoardEntry[]; at?: K; s?: number; lh?: number; bottom?: number; scale?: number; head?: boolean}> =
  ({x = 40, w = 440, entries, at, s = 28, lh = 46, bottom = 1000, scale = 1, head = true}) => {
    const S = useS();
    if (at !== undefined && !S.on(at)) return null;
    const pin = at === undefined ? 1 : S.sp(at, 0, {damping: 18});
    const h = (head ? 58 : 22) + entries.length * lh + 14;
    const top = bottom - h;
    return (
      <div style={{position: 'absolute', left: x, top, width: w, height: h, opacity: Math.min(1, pin * 1.5), transform: `translateY(${(1 - pin) * 60}px) scale(${scale})`, transformOrigin: 'left bottom',
        borderRadius: 14, background: `linear-gradient(180deg, ${C.board}, #20262b)`, border: `6px solid ${C.brass}`, boxSizing: 'border-box', boxShadow: '0 16px 40px rgba(0,0,0,0.45), inset 0 0 30px rgba(255,255,255,0.03)'}}>
        {head ? <div style={{position: 'absolute', left: 20, top: 10, fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 4, color: rgba(C.chalk, 0.55)}}>ODDS BOARD</div> : null}
        {entries.map((e, i) => {
          const y = (head ? 52 : 14) + i * lh;
          const lit = e.lit !== undefined && S.on(e.lit) ? S.lin(e.lit, 10) : 0;
          const rub = e.rubAt !== undefined ? S.lin(e.rubAt, 14) : 0;
          const show = e.at === undefined || S.on(e.at, e.d || 0);
          return (
            <div key={i} style={{position: 'absolute', left: 22, top: y, height: lh, display: 'flex', alignItems: 'center', fontFamily: FONT, fontSize: s, fontWeight: 600, color: C.green, whiteSpace: 'nowrap',
              textShadow: lit ? `0 0 ${14 * lit}px ${rgba(C.green, 0.8)}` : undefined, filter: lit ? `brightness(${1 + 0.3 * lit})` : undefined}}>
              {lit ? <div style={{position: 'absolute', left: -12, right: -400, top: 2, bottom: 2, borderRadius: 8, background: rgba(C.green, 0.12 * lit), border: `1.5px solid ${rgba(C.green, 0.5 * lit)}`, width: w - 22}} /> : null}
              {show ? (e.at === undefined ? <span style={{position: 'relative', opacity: 1 - rub}}>{e.node}</span> : <span style={{position: 'relative', opacity: 1 - rub}}><Wipe at={e.at} d={e.d || 0} dur={16}>{e.node}</Wipe></span>) : null}
              {e.re && e.reAt !== undefined ? <span style={{position: 'absolute', left: 0, top: 0, height: lh, display: 'flex', alignItems: 'center'}}><Wipe at={e.reAt} dur={16}>{e.re}</Wipe></span> : null}
              {e.rubAt !== undefined && S.on(e.rubAt) && rub < 1 ? <div style={{position: 'absolute', left: -10 + rub * 300, top: 4, width: 70, height: lh - 8, borderRadius: 8, background: '#59606a', border: `2px solid ${C.brass}`}} /> : null}
            </div>
          );
        })}
      </div>
    );
  };
// the entries the video earns, in order
export const B_P = <>{ph} = 0.7</>;
export const B_P2 = <>{ph} = 0.7 <Tick /> = 7/10</>;
export const B_PI = <>{ph}{sb('i')} = count{sb('i')} / N</>;
export const B_MS = <>m,&nbsp; {s2}</>;
export const B_PRICE = <>5 ≤ θ ≤ 9: 9 to 1 on</>;
export const B_85 = <>8.5</>;
