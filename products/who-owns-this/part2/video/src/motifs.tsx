// Borrow, Don't Take: this video's recorded elements (memory diagram, staged compiler message) and its world
// (a bicycle-share scheme: docks, bikes, key fobs). The shared Rust cards stay in rustkit.tsx, unchanged.
import React, {useEffect, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';
import {C, FONT, MONO, rgba, useS, CL, interpolate} from './kit';
import {R, monoStack} from './palette';
import {paintRustc, Geom, ADV, LH} from './rustkit';

type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const MS = monoStack(MONO);

/** A text label, absolutely placed. Always has an explicit colour. */
export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; right?: boolean; o?: number; mono?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, c = C.text, s = 30, w, center, right, o = 1, mono, wt = 600, style, children}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : right ? 'right' : undefined, fontFamily: mono ? MS : FONT, fontSize: s, fontWeight: wt, color: c,
      whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
  );

/** Inline mono in a colour. */
export const Mo: React.FC<{c?: string; children?: React.ReactNode}> = ({c = C.text, children}) => <span style={{fontFamily: MS, color: c, fontSize: '0.94em'}}>{children}</span>;

/** A tick or cross that pops on a cue, with an optional word after it. */
export const Verdict: React.FC<{x: number; y: number; at: K; ok?: boolean; s?: number; word?: string; o?: number}> = ({x, y, at, ok = true, s = 54, word, o = 1}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.sp(at, 0, {damping: 12});
  const c = ok ? C.green : C.red;
  return (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 16, opacity: Math.min(1, p * 1.6) * o, transform: `scale(${0.6 + 0.4 * p})`, transformOrigin: 'left center'}}>
      <div style={{width: s * 1.3, height: s * 1.3, borderRadius: s, background: rgba(c, 0.16), border: `3px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: s * 0.8, color: c}}>{ok ? '✓' : '✗'}</div>
      {word ? <div style={{fontFamily: FONT, fontSize: s * 0.8, fontWeight: 800, color: c}}>{word}</div> : null}
    </div>
  );
};

/** A coloured mark round columns a..b of line i of a code card (aimed with rustGeom / msgGeom). */
export const Mark: React.FC<{g: Geom; line: number; a: number; b: number; at: K; c?: string; out?: K; o?: number; fill?: number}> = ({g, line, a, b, at, c = C.violet, out, o = 1, fill = 0.16}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.ease(at, 10) * (out === undefined ? 1 : 1 - S.lin(out, 10));
  if (p <= 0) return null;
  return <div style={{position: 'absolute', left: g.colX(a) - 5, top: g.lineTop(line) + 3, width: (b - a) * g.cw + 10, height: g.lh - 6, borderRadius: 8,
    border: `3px solid ${c}`, background: rgba(c, fill), opacity: p * o, transform: `scale(${1.15 - 0.15 * p})`}} />;
};

/** A thin leader line from a point to a label. */
export const Lead: React.FC<{x1: number; y1: number; x2: number; y2: number; c?: string; o?: number; dash?: boolean}> = ({x1, y1, x2, y2, c = C.dim, o = 1, dash}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth={2.5} opacity={o} strokeDasharray={dash ? '6 6' : undefined} />
    <circle cx={x1} cy={y1} r={4.5} fill={c} opacity={o} />
  </svg>
);

// ------------------------------------------------------------------------------------------ compiler message, staged
const PAD_X = 32, PAD_Y = 22;
const splitLines = (t: string) => t.replace(/^\n/, '').replace(/\n\s*$/, '').split('\n');
/** rustc's message, coloured by rustkit's paintRustc, but each line can enter on its own cue (lineAt), and lines can
    be re-coloured gold (the = help: lines in S4-2). Geometry matches msgGeom(x, y, s). */
export const Msg: React.FC<{text: string; x: number; y: number; s?: number; at: K; w?: number; lineAt?: (K | undefined)[]; gold?: {lines: number[]; at: K}; o?: number; children?: React.ReactNode}> =
  ({text, x, y, s = 26, at, w, lineAt, gold, o = 1, children}) => {
    const S = useS();
    if (!S.on(at)) return null;
    const L = splitLines(text);
    const sp = S.sp(at);
    const W = w ?? Math.round(Math.max(...L.map(l => l.length)) * s * ADV + 2 * PAD_X + 8);
    const H = 2 * PAD_Y + L.length * s * LH;
    const gp = gold ? S.ease(gold.at, 12) : 0;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: W, height: H, opacity: Math.min(1, sp * 1.6) * o, transform: `translateY(${(1 - sp) * 24}px)`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: R.term, border: `2px solid ${rgba(R.err, 0.45)}`, borderLeft: `6px solid ${R.err}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} />
        {L.map((l, i) => {
          const la = lineAt?.[i] ?? at;
          if (!S.on(la)) return null;
          const p = S.ease(la, 8);
          const isGold = gold && gold.lines.includes(i) && gp > 0;
          let body: React.ReactNode = paintRustc(l, 'error');
          if (isGold) {
            const m = /^(\s*=\s*help:)(.*)$/.exec(l);
            const gc = interpolate(gp, [0, 1], [0, 1]) > 0.5 ? C.gold : C.text;
            body = m ? <><span style={{color: R.note, fontWeight: 700}}>{m[1].replace('help:', '')}</span><span style={{color: gc, fontWeight: 700}}>help:</span><span style={{color: gc}}>{m[2]}</span></> : <span style={{color: gc}}>{l}</span>;
          }
          return (
            <div key={i} style={{position: 'absolute', left: PAD_X, top: PAD_Y + i * s * LH, height: s * LH, lineHeight: `${s * LH}px`, fontFamily: MS, fontSize: s, whiteSpace: 'pre', opacity: p}}>{body}</div>
          );
        })}
        {children}
      </div>
    );
  };

// ------------------------------------------------------------------------------------------ memory diagram (recurring 4)
/** A stack entry: a name above, then rows. kind 'ref' is violet (one row, ptr •), 'mut' gold with a violet &,
    'str' gold (ptr • · len 5 · capacity 5). */
export const Entry: React.FC<{x: number; y: number; w?: number; name: React.ReactNode; kind?: 'ref' | 'mut' | 'str'; rowH?: number; s?: number; o?: number; rows?: React.ReactNode[]; glow?: number}> =
  ({x, y, w = 260, name, kind = 'ref', rowH = 56, s = 28, o = 1, rows, glow = 0}) => {
    const c = kind === 'ref' ? C.violet : C.gold;
    const rs = rows ?? (kind === 'str' ? [['ptr', '•'], ['len', '5'], ['capacity', '5']] : [['ptr', '•']]).map(([a, b], k) => (
      <div key={k} style={{display: 'flex', justifyContent: 'space-between', width: '100%'}}><span style={{color: C.dim}}>{a}</span><span style={{color: b === '•' ? (kind === 'str' ? C.blue : c) : C.gold, fontWeight: 700}}>{b}</span></div>
    ));
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o}}>
        <div style={{position: 'absolute', left: 0, top: -s * 1.45, fontFamily: MS, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'nowrap'}}>{name}</div>
        <div style={{borderRadius: 12, border: `3px solid ${c}`, background: rgba(c, 0.1 + 0.2 * glow), overflow: 'hidden', boxShadow: glow ? `0 0 ${30 * glow}px ${rgba(c, 0.6 * glow)}` : undefined}}>
          {rs.map((r, k) => (
            <div key={k} style={{height: rowH, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '0 18px', borderTop: k ? `2px solid ${rgba(c, 0.4)}` : undefined, fontFamily: MS, fontSize: s, color: C.text}}>{r}</div>
          ))}
        </div>
      </div>
    );
  };

/** The heap bytes: blue cells with their indices beneath. */
export const Heap: React.FC<{x: number; y: number; chars?: string[]; cw?: number; h?: number; s?: number; o?: number; idx?: boolean; color?: string; cellO?: number[]; label?: string}> =
  ({x, y, chars = ['h', 'e', 'l', 'l', 'o'], cw = 70, h = 70, s = 34, o = 1, idx = true, color = C.blue, cellO, label}) => (
    <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
      {label ? <div style={{position: 'absolute', left: 0, top: -38, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, letterSpacing: 2, textTransform: 'uppercase', whiteSpace: 'nowrap'}}>{label}</div> : null}
      {chars.map((ch, i) => (
        <div key={i} style={{position: 'absolute', left: i * cw, top: 0, width: cw, height: h, boxSizing: 'border-box', border: `3px solid ${color}`, marginLeft: i ? -3 : 0, background: rgba(color, 0.14),
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MS, fontSize: s, fontWeight: 700, color: C.text, opacity: cellO ? cellO[i] ?? 1 : 1,
          borderRadius: i === 0 ? '10px 0 0 10px' : i === chars.length - 1 ? '0 10px 10px 0' : 0}}>{ch}</div>
      ))}
      {idx ? chars.map((_, i) => <div key={'i' + i} style={{position: 'absolute', left: i * cw - (i ? 3 : 0), top: h + 6, width: cw, textAlign: 'center', fontFamily: MS, fontSize: 22, color: C.dim, opacity: cellO ? cellO[i] ?? 1 : 1}}>{i}</div>) : null}
    </div>
  );

// ------------------------------------------------------------------------------------------ the bike-share world (illustration)
/** A bike, drawn flat: two wheels and a frame, centred on (x, y) at the hubs' height. */
export const Bike: React.FC<{x: number; y: number; k?: number; c?: string; o?: number; spin?: number}> = ({x, y, k = 1, c = C.text, o = 1, spin = 0}) => (
  <g transform={`translate(${x},${y}) scale(${k})`} opacity={o}>
    {[-38, 38].map(cx => (
      <g key={cx}>
        <circle cx={cx} cy={0} r={27} fill="none" stroke={c} strokeWidth={4} />
        <line x1={cx} y1={0} x2={cx + 24 * Math.cos(spin)} y2={24 * Math.sin(spin)} stroke={rgba(c, 0.6)} strokeWidth={2} />
        <circle cx={cx} cy={0} r={3.5} fill={c} />
      </g>
    ))}
    <path d="M -38 0 L -8 -42 L 0 0 Z M -8 -42 L 28 -42 L 38 0 M 0 0 L 28 -42 M -14 -52 L 2 -52 M 24 -54 L 36 -54 M 28 -42 L 30 -54" fill="none" stroke={c} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
  </g>
);

/** One dock: a post with a lamp on top and a nameplate below the rail. lamp: a colour or null (dark). k scales it. */
export const Dock: React.FC<{x: number; y: number; k?: number; lamp?: string | null; lampP?: number; name?: React.ReactNode; nameC?: string; pulse?: number}> = ({x, y, k = 1, lamp, lampP = 1, name, nameC = C.dim, pulse = 0}) => (
  <g transform={`translate(${x},${y}) scale(${k})`}>
    <rect x={-9} y={-96} width={18} height={96} rx={6} fill={C.panel2} stroke={C.slate} strokeWidth={3} />
    <rect x={-26} y={-46} width={52} height={14} rx={5} fill={C.panel} stroke={C.slate} strokeWidth={2.5} />
    <circle cx={0} cy={-112} r={15} fill={C.panel} stroke={C.slate} strokeWidth={3} />
    {lamp ? <circle cx={0} cy={-112} r={15} fill={lamp} opacity={lampP} /> : null}
    {lamp ? <circle cx={0} cy={-112} r={30} fill={rgba(lamp, 0.25)} opacity={lampP} /> : null}
    {name ? (
      <g transform={`translate(0,34) scale(${1 + 0.18 * pulse})`}>
        <rect x={-48} y={-20} width={96} height={40} rx={8} fill={C.panel} stroke={nameC} strokeWidth={2.5} />
        <text x={0} y={9} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={nameC}>{name}</text>
      </g>
    ) : null}
  </g>
);

/** The station's rail, x0..x1 at height y. */
export const Rail: React.FC<{x0: number; x1: number; y: number}> = ({x0, x1, y}) => (
  <g>
    <rect x={x0} y={y - 4} width={x1 - x0} height={12} rx={6} fill={C.panel2} stroke={C.slate} strokeWidth={2.5} />
  </g>
);

/** A key fob: a small rounded tab with a ring hole and a label. */
export const Fob: React.FC<{x: number; y: number; t?: string; c?: string; o?: number; rot?: number}> = ({x, y, t = '&mut', c = C.gold, o = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    <rect x={-58} y={-26} width={116} height={52} rx={22} fill={rgba(c, 0.2)} stroke={c} strokeWidth={3.5} />
    <circle cx={-38} cy={0} r={8} fill={C.bg} stroke={c} strokeWidth={3} />
    <text x={10} y={9} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={c}>
      {t.startsWith('&') ? <><tspan fill={C.violet}>&amp;</tspan>{t.slice(1)}</> : t}
    </text>
  </g>
);

/** The pause question: a gold card. Fades out when the gap ends (the verdict replaces it). */
export const Question: React.FC<{x: number; y: number; w: number; at: K; s?: number; children?: React.ReactNode}> = ({x, y, w, at, s = 40, children}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const g = S.gaps[0];
  const f1 = g ? Math.round((g.at + 0.2) * S.fps) + Math.round(g.d * S.fps) : 1e9;
  const gone = interpolate(S.f, [f1, f1 + 8], [1, 0], CL);
  if (gone <= 0) return null;
  const p = S.sp(at);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', opacity: Math.min(1, p * 1.6) * gone, transform: `translateY(${(1 - p) * 24}px)`,
      background: rgba(C.gold, 0.1), border: `3px solid ${rgba(C.gold, 0.8)}`, borderRadius: 22, padding: '26px 34px', fontFamily: FONT, fontSize: s, fontWeight: 800, color: C.gold, lineHeight: 1.25}}>
      {children}
    </div>
  );
};

/** The read-only grade's .cube (public/lut/read-only.cube), fetched once; null until loaded. */
let cubeCache: string | null = null;
export const useCube = (): string | null => {
  const [content, setContent] = useState<string | null>(cubeCache);
  const [handle] = useState(() => (cubeCache ? null : delayRender('read-only.cube')));
  useEffect(() => {
    if (cubeCache) { if (handle !== null) continueRender(handle); return; }
    fetch(staticFile('lut/read-only.cube')).then(r => r.text()).then(t => { cubeCache = t; setContent(t); if (handle !== null) continueRender(handle); });
  }, [handle]);
  return content;
};

/** A line highlight over a code card that can also go out again (RustCard's own hl keeps its left bar after an out). */
export const LineHl: React.FC<{g: Geom; x: number; w: number; line: number; at: K; out?: K; c?: string}> = ({g, x, w, line, at, out, c = C.gold}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.ease(at, 10) * (out === undefined ? 1 : 1 - S.lin(out, 10));
  if (p <= 0) return null;
  return <div style={{position: 'absolute', left: x + 10, top: g.lineTop(line), width: w - 20, height: g.lh, background: rgba(c, 0.16), borderLeft: `5px solid ${c}`, borderRadius: 6, opacity: p}} />;
};
