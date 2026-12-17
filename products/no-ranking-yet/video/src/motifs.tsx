// No Ranking Yet's own pieces:
//   Fx, Illus, Lab, Src     effect wrapper, "illustration" tag, small labels, source tag (bottom left)
//   Leaderboard             verifiers ranked on equal tasks, with SPARK's dashed empty row (recurring: S0001, S0601, S1002)
//   Mark, Hallmarks, HallKey the three hallmarks SAME PROGRAMS / INDEPENDENT / SINCE SPARK 2014 (recurring)
//   SampleCard              an assay sample card carrying a study and its hallmarks
//   GradeStrip              SPARK's metal grades, Stone to Platinum (recurring: S0101, S0401, S0603)
//   Ada                     painted SPARK/Ada code
import React from 'react';
import {HtmlInCanvas} from 'remotion';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import {P, GRADES, monoStack} from './palette';

export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode}> = ({x = 0, y = 0, w: w0, h: h0, effects, children}) => {
  const w = Math.max(1, Math.ceil(w0)), h = Math.max(1, Math.ceil(h0));
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <HtmlInCanvas width={w} height={h} effects={effects}>
      <div style={{position: 'relative', width: w, height: h}}>{children}</div>
    </HtmlInCanvas>
  </div>;
};
export const Illus: React.FC<{x?: number; y?: number; t?: string; o?: number; rel?: boolean}> = ({x = 0, y = 0, t = 'illustration', o = 1, rel}) => (
  <div style={{position: rel ? 'relative' : 'absolute', left: rel ? undefined : x, top: rel ? undefined : y, opacity: o, fontFamily: FONT, fontSize: 19, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap', display: 'inline-block'}}>{t}</div>
);
export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; right?: boolean; o?: number; mono?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 26, w, center, right, o = 1, mono, wt = 700, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : right ? 'right' : undefined, fontFamily: mono ? monoStack(MONO) : FONT, fontSize: s, fontWeight: wt, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
);
/** Who measured what: a small tag at the bottom left. */
export const Src: React.FC<{at?: K; d?: number; children: React.ReactNode; x?: number; y?: number}> = ({at = 0, d = 0, children, x = 100, y = 978}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  return <div style={{position: 'absolute', left: x, top: y, opacity: S.lin(at, 12, d), fontFamily: FONT, fontSize: 21, fontWeight: 600, fontStyle: 'italic', color: rgba(C.dim, 0.9), whiteSpace: 'nowrap'}}>
    <span style={{fontStyle: 'normal', fontWeight: 800, color: rgba(C.brass, 0.85), marginRight: 10, letterSpacing: 1.5, fontSize: 17}}>SOURCE</span>{children}
  </div>;
};

// ---------------------------------------------------------------- Ada code
const KW = new Set(['function', 'procedure', 'return', 'with', 'is', 'begin', 'end', 'type', 'range', 'array', 'of', 'if', 'then', 'else', 'for', 'in', 'loop', 'pragma', 'and', 'or', 'not', 'null', 'others']);
const CONTRACT = new Set(['Pre', 'Post', 'Global', 'SPARK_Mode', 'Assume', 'Loop_Invariant']);
/** Paints one line of SPARK/Ada. */
export const paintAda = (line: string): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  const re = /(--.*$)|("[^"]*")|(\b\d[\d_.]*\b)|([A-Za-z_][A-Za-z0-9_']*)|(\s+)|(.)/g;
  let m: RegExpExecArray | null; let k = 0;
  while ((m = re.exec(line))) {
    const [t, com, str, num, id] = m;
    let c: string = C.text;
    if (com) c = C.dim; else if (str) c = C.gold; else if (num) c = P.num;
    else if (id) { const base = id.split("'")[0]; c = KW.has(id.toLowerCase()) ? P.kw : CONTRACT.has(base) ? P.contract : id.includes("'") ? P.contract : C.text; }
    out.push(<span key={k++} style={{color: c}}>{t}</span>);
  }
  return out;
};
export const Ada: React.FC<{x: number; y: number; w?: number; lines: string[]; s?: number; at?: K; lineAt?: K[]; title?: string; o?: number; edge?: string}> = ({x, y, w, lines, s = 28, at = 0, lineAt, title, o = 1, edge = C.brass}) => {
  const S = useS();
  if (!S.on(at)) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o * S.lin(at, 10), borderRadius: 16, background: P.panel, border: `2px solid ${rgba(edge, 0.5)}`, boxShadow: '0 16px 40px rgba(0,0,0,0.45)', overflow: 'hidden'}}>
      {title ? <div style={{fontFamily: MONO, fontSize: s * 0.72, fontWeight: 700, color: C.dim, padding: `${s * 0.3}px ${s * 0.8}px`, borderBottom: `1px solid ${C.line}`, background: rgba(C.panel2, 0.9)}}>{title}</div> : null}
      <div style={{padding: `${s * 0.5}px ${s * 0.8}px`}}>
        {lines.map((ln, i) => {
          const la = lineAt?.[i];
          const op = la === undefined ? 1 : S.lin(la, 10);
          return <div key={i} style={{fontFamily: monoStack(MONO), fontSize: s, lineHeight: 1.45, whiteSpace: 'pre', opacity: op}}>{paintAda(ln || ' ')}</div>;
        })}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- Leaderboard (recurring)
export type LRow = {t: string; v?: number; at?: K; d?: number; label?: string};
/** A ranking board. Rows with v fill a bar to v% as the number counts up; SPARK's row is the dashed empty one. */
export const Leaderboard: React.FC<{x: number; y: number; w: number; title: string; sub?: string; rows: LRow[]; spark?: {at: K; d?: number; lit?: K}; dim?: K; s?: number; at?: K; rowH?: number; max?: number}> =
  ({x, y, w, title, sub, rows, spark, dim, s = 1, at = 0, rowH = 92, max = 100}) => {
    const S = useS();
    if (!S.on(at)) return null;
    const dimP = dim === undefined ? 0 : S.ease(dim, 14);
    const head = 104 * s;
    const nameW = 210 * s, valW = 170 * s, trackW = w - nameW - valW - 70 * s;
    const all = [...rows, ...(spark ? [{t: 'SPARK', at: spark.at, d: spark.d, empty: true}] : [])] as (LRow & {empty?: boolean})[];
    const H = head + all.length * rowH * s + 30 * s;
    const litP = spark?.lit !== undefined ? S.ease(spark.lit, 14) : 0;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: H, opacity: S.lin(at, 10), transform: `translateY(${(1 - S.ease(at, 16)) * -30}px)`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 22 * s, background: 'linear-gradient(180deg, #1a1d23, #121418)', border: `2px solid ${rgba(C.brass, 0.45)}`, boxShadow: '0 22px 50px rgba(0,0,0,0.5)'}} />
        <div style={{position: 'absolute', left: 32 * s, top: 22 * s, fontFamily: FONT, fontSize: 34 * s, fontWeight: 800, color: C.text}}>{title}</div>
        {sub ? <div style={{position: 'absolute', left: 32 * s, top: 64 * s, fontFamily: FONT, fontSize: 22 * s, fontWeight: 600, color: C.dim}}>{sub}</div> : null}
        {all.map((r, i) => {
          if (r.at !== undefined && !S.on(r.at, r.d ?? 0)) return null;
          const p = r.at === undefined ? 1 : S.ease(r.at, 16, r.d ?? 0);
          const fill = r.at === undefined ? 1 : S.ease(r.at, 26, (r.d ?? 0) + 6);
          const top = head + i * rowH * s;
          const o = r.empty ? (0.55 + 0.45 * Math.max(litP, 1 - dimP)) : 1 - 0.6 * dimP;
          const col = r.empty ? C.brass : C.slate;
          return (
            <div key={i} style={{position: 'absolute', left: 22 * s, top, width: w - 44 * s, height: (rowH - 14) * s, opacity: p * o, transform: `translateX(${(1 - p) * 50}px)`,
              borderRadius: 14 * s, border: r.empty ? `${3 * s}px dashed ${rgba(C.brass, 0.5 + 0.5 * litP)}` : `2px solid ${rgba(C.line, 0.9)}`, background: r.empty ? rgba(C.brass, 0.05 + 0.1 * litP) : rgba(C.panel2, 0.9),
              boxShadow: litP > 0 && r.empty ? `0 0 ${30 * litP}px ${rgba(C.brass, 0.35 * litP)}` : undefined}}>
              <div style={{position: 'absolute', left: 22 * s, top: 0, height: '100%', display: 'flex', alignItems: 'center', fontFamily: FONT, fontSize: 32 * s, fontWeight: 800, color: r.empty ? C.brass : C.text}}>{r.t}</div>
              <div style={{position: 'absolute', left: nameW, top: (rowH - 14) * s / 2 - 13 * s, width: trackW, height: 26 * s, borderRadius: 13 * s, background: rgba('#ffffff', 0.06)}}>
                {r.v !== undefined ? <div style={{width: `${(r.v / max) * 100 * fill}%`, height: '100%', borderRadius: 13 * s, background: `linear-gradient(90deg, ${rgba(col, 0.55)}, ${col})`}} /> : null}
              </div>
              <div style={{position: 'absolute', right: 22 * s, top: 0, height: '100%', display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 32 * s, fontWeight: 700, color: r.empty ? C.brass : C.text}}>
                {r.empty ? '—' : r.v !== undefined ? `${(r.v * fill).toFixed(r.v < 1 ? 2 : r.v % 1 === 0 ? 0 : String(r.v).split('.')[1]?.length ?? 1)}%` : <span style={{color: C.dim, fontSize: 24 * s}}>{r.label ?? ''}</span>}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

// ---------------------------------------------------------------- Hallmarks (recurring)
export const MARKS = [
  {k: 'same', t: 'SAME PROGRAMS', g: '≡'},
  {k: 'indep', t: 'INDEPENDENT', g: '◇'},
  {k: 'since', t: 'SINCE SPARK 2014', g: '14'},
];
/** One hallmark. struck: a sunk brass mark; blank: a hollow dashed outline. p: 0..1 strike progress. */
export const Mark: React.FC<{i: number; struck: boolean; p?: number; size?: number; label?: boolean; ls?: number; lt?: string; lw?: number}> = ({i, struck, p = 1, size = 64, label = true, ls, lt, lw}) => {
  const m = MARKS[i];
  const hit = struck ? p : 0;
  const pop = struck ? 1 + 0.25 * Math.sin(Math.PI * clamp01(p * 1.4)) * (p < 1 ? 1 : 0) : 1;
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: size * 0.14, width: label ? (lw ?? size * 2.6) : size}}>
      <div style={{width: size, height: size, borderRadius: size * 0.22, transform: `scale(${pop})`, boxSizing: 'border-box',
        background: struck ? `radial-gradient(circle at 35% 30%, ${rgba('#fff1c8', 0.55 * hit)}, ${rgba(C.brass, hit)} 55%, ${rgba('#7a5a1e', hit)})` : 'transparent',
        border: struck ? `${size * 0.05}px solid ${rgba('#f3d58a', 0.4 + 0.6 * hit)}` : `${size * 0.045}px dashed ${rgba(C.dim, 0.75)}`,
        boxShadow: struck ? `inset 0 ${size * 0.06}px ${size * 0.12}px rgba(0,0,0,${0.5 * hit})` : undefined,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: i === 2 ? MONO : FONT, fontWeight: 800, fontSize: size * (i === 2 ? 0.36 : 0.5),
        color: struck ? rgba('#2a1d05', hit) : rgba(C.dim, 0.8)}}>{m.g}</div>
      {label ? <div style={{fontFamily: FONT, fontSize: ls ?? size * 0.27, fontWeight: 800, letterSpacing: 1.2, color: struck && hit > 0.5 ? C.brass : C.dim, textAlign: 'center', lineHeight: 1.1, whiteSpace: 'nowrap'}}>{lt ?? m.t}</div> : null}
    </div>
  );
};
/** A row of three hallmarks; st: struck flags; at: cue the strikes start (staggered). */
export const Hallmarks: React.FC<{st: [boolean, boolean, boolean]; at?: K; d?: number; size?: number; gap?: number; label?: boolean; ls?: number; short?: boolean; cap?: string}> = ({st, at, d = 0, size = 56, gap = 6, label = true, ls, short, cap}) => {
  const S = useS();
  return (
    <div style={{display: 'flex', gap}}>
      {st.map((b, i) => {
        const p = at === undefined ? 1 : S.ease(at, 10, d + i * 8);
        const vis = at === undefined ? 1 : S.on(at, d + i * 8) ? 1 : 0;
        return <div key={i} style={{opacity: vis}}><Mark i={i} struck={b} p={p} size={size} label={label} ls={ls} lt={short ? KEY_SHORT[i] : undefined} lw={short ? size * 1.7 : undefined} /></div>;
      })}
      {cap ? <div style={{alignSelf: 'center', marginLeft: 10, fontFamily: FONT, fontSize: 18, fontWeight: 700, color: C.dim, fontStyle: 'italic'}}>{cap}</div> : null}
    </div>
  );
};
/** The docked key in the top-right corner (from S0002 on): three small marks with short labels. */
export const KEY_SHORT = ['SAME', 'INDEP.', '2014+'];
export const KEY = {x: 1556, y: 36, size: 34, step: 92};
export const HallKey: React.FC<{o?: number}> = ({o = 1}) => (
  <div style={{position: 'absolute', left: KEY.x, top: KEY.y, opacity: o, display: 'flex', gap: KEY.step - 70}}>
    {[0, 1, 2].map(i => (
      <div key={i} style={{width: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5}}>
        <Mark i={i} struck size={KEY.size} label={false} />
        <div style={{fontFamily: FONT, fontSize: 15, fontWeight: 800, letterSpacing: 1, color: rgba(C.brass, 0.9)}}>{KEY_SHORT[i]}</div>
      </div>
    ))}
  </div>
);

// ---------------------------------------------------------------- SampleCard
/** An assay sample card: a study, its source, a body, and its hallmarks along the lower edge. */
export const SampleCard: React.FC<{x: number; y: number; w: number; h: number; title: React.ReactNode; src?: string; st?: [boolean, boolean, boolean]; strike?: K; at?: K; age?: number; children?: React.ReactNode; size?: number; from?: 'left' | 'right' | 'up'}> =
  ({x, y, w, h, title, src, st, strike, at = 0, age = 0, children, size = 52, from = 'left'}) => {
    const S = useS();
    if (!S.on(at)) return null;
    const p = S.ease(at, 18);
    const off = (1 - p) * 60;
    const tr = from === 'left' ? `translateX(${-off}px)` : from === 'right' ? `translateX(${off}px)` : `translateY(${off}px)`;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: p, transform: tr}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.brass, 0.55)}`, borderTop: `6px solid ${C.brass}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', filter: age > 0 ? `sepia(${0.55 * age}) brightness(${1 - 0.06 * age})` : undefined}} />
        {/* a punched hole, like a sample tag */}
        <div style={{position: 'absolute', right: 22, top: 22, width: 20, height: 20, borderRadius: 10, background: C.bg, border: `2px solid ${rgba(C.brass, 0.5)}`}} />
        <div style={{position: 'absolute', left: 26, top: 20, right: 56, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text, lineHeight: 1.15}}>{title}</div>
        {src ? <div style={{position: 'absolute', left: 26, top: 60, right: 26, fontFamily: FONT, fontSize: 20, fontWeight: 600, fontStyle: 'italic', color: C.dim}}>{src}</div> : null}
        <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h}}>{children}</div>
        {st ? <div style={{position: 'absolute', left: 18, bottom: 14}}><Hallmarks st={st} at={strike} size={size} ls={14} /></div> : null}
      </div>
    );
  };

// ---------------------------------------------------------------- GradeStrip (recurring)
/** SPARK's metal grades. lit: cue per swatch (or all lit); ring: index outlined; marker: index pointed at. */
export const GradeStrip: React.FC<{x: number; y: number; w: number; h?: number; lit?: (K | undefined)[]; ring?: number; ringAt?: K; marker?: number; markerAt?: K; desc?: boolean; s?: number; dark?: number[]}> =
  ({x, y, w, h = 92, lit, ring, ringAt, marker, markerAt, desc = true, s = 1, dark = []}) => {
    const S = useS();
    const gw = (w - 4 * 14) / 5;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h + (desc ? 40 : 0) * s}}>
        {GRADES.map((g, i) => {
          const la = lit?.[i];
          const on = la === undefined ? 1 : S.ease(la, 14);
          const isDark = dark.includes(i);
          const ringP = ring === i ? (ringAt === undefined ? 1 : S.ease(ringAt, 14)) : 0;
          return (
            <div key={i} style={{position: 'absolute', left: i * (gw + 14), top: 0, width: gw}}>
              <div style={{height: h, borderRadius: 14 * s, background: `linear-gradient(160deg, ${rgba('#ffffff', 0.35 * on * (isDark ? 0.2 : 1))}, ${rgba(g.c, (0.2 + 0.8 * on) * (isDark ? 0.25 : 1))} 45%, ${rgba(g.c, (0.12 + 0.5 * on) * (isDark ? 0.25 : 1))})`,
                border: `${2 + 3 * ringP}px solid ${ringP > 0 ? rgba('#ffffff', 0.4 + 0.6 * ringP) : rgba(g.c, 0.6)}`, boxShadow: ringP > 0 ? `0 0 ${24 * ringP}px ${rgba(g.c, 0.6 * ringP)}` : undefined,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 30 * s, color: on > 0.5 && !isDark ? '#1a1712' : rgba(C.text, 0.7)}}>{g.t}</div>
              {desc ? <div style={{marginTop: 8 * s, fontFamily: FONT, fontSize: 20 * s, fontWeight: 600, color: C.dim, textAlign: 'center', opacity: on, lineHeight: 1.15}}>{g.d}</div> : null}
            </div>
          );
        })}
        {marker !== undefined ? (() => {
          const mp = markerAt === undefined ? 1 : S.sp(markerAt);
          if (markerAt !== undefined && !S.on(markerAt)) return null;
          const cx = marker * (gw + 14) + gw / 2;
          return <div style={{position: 'absolute', left: cx - 18, top: -40 - (1 - mp) * 30, opacity: Math.min(1, mp * 1.5), width: 0, height: 0, borderLeft: '18px solid transparent', borderRight: '18px solid transparent', borderTop: `26px solid ${C.text}`}} />;
        })() : null}
      </div>
    );
  };

export {interpolate, CL, P, monoStack};
