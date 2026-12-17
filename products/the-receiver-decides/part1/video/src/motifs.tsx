// Shared visual language of The Receiver Decides (video 1) and Everything Is an Object (video 2).
// Keep this file identical in part1/video/src and part2/video/src.
//   Envelope    a message: name and arguments on the front
//   ClassBox    a class as the source draws it: name, methods, variables
//   Diagram     the source–compiler–target shapes, laid out at an angle (plus primitives)
//   Listing     C++, Smalltalk or pseudocode card
//   Fx, Illus, Quote
import React from 'react';
import {HtmlInCanvas} from 'remotion';
import {C, FONT, MONO, T, rgba, useS, interpolate, CL} from './kit';

export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

// ---------------------------------------------------------------- colours
/** Messages are gold; classes violet; objects teal; C++ blue; Smalltalk amber; private slate. */
export const MSG = C.gold, CLS = C.violet, OBJ = C.teal, CPP = C.blue, ST = C.amber, PRIV = '#8592b8', PROT = '#c58cff';
export const shade = (a = 1) => `repeating-linear-gradient(135deg, ${rgba(PRIV, 0.2 * a)} 0 10px, ${rgba(PRIV, 0.07 * a)} 10px 20px)`;

// ---------------------------------------------------------------- effects and tags
export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode}> = ({x = 0, y = 0, w: w0, h: h0, effects, children}) => {
  // HtmlInCanvas needs positive integer sizes
  const w = Math.max(1, Math.ceil(w0)), h = Math.max(1, Math.ceil(h0));
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <HtmlInCanvas width={w} height={h} effects={effects}>
      <div style={{position: 'relative', width: w, height: h}}>{children}</div>
    </HtmlInCanvas>
  </div>;
};
/** Marks anything made up for a demonstration. */
export const Illus: React.FC<{x: number; y: number; t?: string}> = ({x, y, t = 'for example'}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap'}}>{t}</div>
);
export const Quote: React.FC<{x: number; y: number; w: number; who: string; year: string; s?: number; color?: string; children?: React.ReactNode}> = ({x, y, w, who, year, s = 34, color = C.gold, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', padding: '26px 32px', borderRadius: 20, background: rgba(color, 0.08), borderLeft: `8px solid ${color}`, fontFamily: FONT}}>
    <div style={{fontSize: s, fontWeight: 600, lineHeight: 1.3, color: C.text}}>“{children}”</div>
    <div style={{marginTop: 14, fontSize: s * 0.72, fontWeight: 800, color}}>{who} <span style={{color: C.dim, fontWeight: 600}}>· {year}</span></div>
  </div>
);

// ---------------------------------------------------------------- the message envelope
/** A message: a paper envelope with the selector (and arguments) on the front.
    x, y are its centre. o fades it; rot tilts it; open (0..1) lifts the flap. */
export const Envelope: React.FC<{x: number; y: number; label: React.ReactNode; s?: number; o?: number; rot?: number; open?: number; color?: string; stamp?: React.ReactNode}> = ({x, y, label, s = 1, o = 1, rot = 0, open = 0, color = MSG, stamp}) => {
  const W = 230 * s, H = 120 * s;
  return (
    <div style={{position: 'absolute', left: x - W / 2, top: y - H / 2, width: W, height: H, opacity: o, transform: `rotate(${rot}deg)`, zIndex: 5}}>
      <svg width={W} height={H} viewBox="0 0 230 120" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <rect x={2} y={2} width={226} height={116} rx={8} fill="#f6eedb" stroke={color} strokeWidth={3} />
        <path d={`M4,6 L115,${70 - 60 * open} L226,6`} fill="none" stroke="#c8b78f" strokeWidth={3} />
        <rect x={188} y={10} width={30} height={34} rx={3} fill={rgba(color, 0.55)} />
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: H * 0.52, textAlign: 'center', fontFamily: MONO, fontSize: 25 * s, fontWeight: 700, color: '#2a2418', whiteSpace: 'nowrap'}}>{label}</div>
      {stamp ? <div style={{position: 'absolute', left: W * 0.08, top: H * 0.12, transform: 'rotate(-12deg)', border: `3px solid ${C.red}`, color: C.red, borderRadius: 6, padding: '0 8px', fontFamily: FONT, fontWeight: 800, fontSize: 18 * s, letterSpacing: 1, textTransform: 'uppercase', background: 'rgba(246,238,219,0.8)'}}>{stamp}</div> : null}
    </div>
  );
};

// ---------------------------------------------------------------- the class box
/** A class as the source draws it: a name bar, then "methods", then "variables".
    methods/vars entries may be strings (mono) or {t, c, o, strike} objects. */
export type Entry = string | {t: React.ReactNode; c?: string; o?: number; strike?: boolean; mono?: boolean};
export const ClassBox: React.FC<{x: number; y: number; w?: number; name: React.ReactNode; sup?: string; methods?: Entry[]; vars?: Entry[]; s?: number; color?: string; o?: number; dashed?: boolean; hl?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w = 360, name, sup, methods = [], vars = [], s = 26, color = CLS, o = 1, dashed, hl, style, children}) => {
    const row = (e: Entry, i: number) => {
      const o2 = typeof e === 'string' ? {t: e} : e;
      return <div key={i} style={{fontFamily: o2.mono === false ? FONT : MONO, fontSize: s, fontWeight: 600, lineHeight: 1.38, color: o2.c || C.text, opacity: o2.o ?? 1, textDecoration: o2.strike ? 'line-through' : undefined, whiteSpace: 'nowrap'}}>{o2.t}</div>;
    };
    const lab = (t: string) => <div style={{fontFamily: FONT, fontSize: s * 0.62, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, margin: '8px 0 2px'}}>{t}</div>;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, boxSizing: 'border-box', borderRadius: 16, background: '#101833', border: `2.5px ${dashed ? 'dashed' : 'solid'} ${rgba(color, 0.9)}`, boxShadow: hl ? `0 0 0 5px ${rgba(C.gold, 0.6)}, 0 14px 34px rgba(0,0,0,0.45)` : '0 14px 34px rgba(0,0,0,0.45)', overflow: 'hidden', ...style}}>
        <div style={{padding: `${s * 0.3}px ${s * 0.7}px`, background: rgba(color, 0.22), borderBottom: `2px solid ${rgba(color, 0.6)}`, fontFamily: FONT, fontSize: s * 1.05, fontWeight: 800, color: C.text, whiteSpace: 'nowrap'}}>
          <span style={{color: C.dim, fontWeight: 600, fontSize: s * 0.8}}>class </span>{name}
          {sup ? <span style={{color: C.dim, fontWeight: 600, fontSize: s * 0.7}}>  ▸ {sup}</span> : null}
        </div>
        <div style={{padding: `${s * 0.2}px ${s * 0.7}px ${s * 0.5}px`}}>
          {methods.length ? <>{lab('methods')}{methods.map(row)}</> : null}
          {vars.length ? <>{lab('variables')}{vars.map(row)}</> : null}
          {children}
        </div>
      </div>
    );
  };

// ---------------------------------------------------------------- shapes and the diagram
export type ShapeKind = 'ellipse' | 'box' | 'line' | 'text';
export type ShapeSpec = {k: ShapeKind; t?: string; w?: number; h?: number; shaded?: boolean};
/** One shape centred at (x, y). draw (0..1) strokes it on. */
export const ShapeEl: React.FC<{x: number; y: number; sp: ShapeSpec; draw?: number; color?: string; s?: number; rot?: number}> = ({x, y, sp, draw = 1, color = C.text, s = 1, rot = 0}) => {
  const w = (sp.w ?? (sp.k === 'line' ? 70 : sp.k === 'text' ? 0 : sp.k === 'box' ? 190 : 170)) * s;
  const h = (sp.h ?? (sp.k === 'box' ? 62 : 58)) * s;
  const per = sp.k === 'ellipse' ? Math.PI * (1.5 * (w / 2 + h / 2) - Math.sqrt((w / 2) * (h / 2))) : 2 * (w + h);
  const dash = {strokeDasharray: per, strokeDashoffset: per * (1 - draw)};
  if (sp.k === 'text') {
    const n = Math.round((sp.t || '').length * draw);
    return <div style={{position: 'absolute', left: x - 200, top: y - 22 * s, width: 400, textAlign: 'center', fontFamily: 'Georgia, serif', fontSize: 30 * s, color, transform: `rotate(${rot}deg)`, whiteSpace: 'nowrap'}}>{(sp.t || '').slice(0, n)}</div>;
  }
  return (
    <svg style={{position: 'absolute', left: x - w / 2 - 6, top: y - h / 2 - 6, overflow: 'visible', transform: `rotate(${rot}deg)`}} width={w + 12} height={h + 12}>
      {sp.k === 'ellipse' ? <ellipse cx={w / 2 + 6} cy={h / 2 + 6} rx={w / 2} ry={h / 2} fill={sp.shaded ? rgba(C.slate, 0.35) : 'none'} stroke={color} strokeWidth={3} style={dash} /> : null}
      {sp.k === 'box' ? <rect x={6} y={6} width={w} height={h} fill={sp.shaded ? rgba(C.slate, 0.35) : 'none'} stroke={color} strokeWidth={3} style={dash} /> : null}
      {sp.k === 'line' ? <line x1={6} y1={h / 2 + 6} x2={6 + w * draw} y2={h / 2 + 6} stroke={color} strokeWidth={3} /> : null}
    </svg>
  );
};
/** The source–compiler–target diagram, as a list of shapes. Text sits on the shape before it. */
export const SCT: ShapeSpec[] = [
  {k: 'ellipse'}, {k: 'text', t: 'source'}, {k: 'line'}, {k: 'box'}, {k: 'text', t: 'compiler'}, {k: 'line'}, {k: 'ellipse'}, {k: 'text', t: 'target'},
];
/** Lay a list of shapes out, each at angle deg to the previous (0 right, 90 up, negative down).
    Returns centres; text shapes centre on the previous shape and do not advance. */
export const layout = (list: ShapeSpec[], x0: number, y0: number, deg: number, s = 1, gap = 0) => {
  const rad = (deg * Math.PI) / 180, dx = Math.cos(rad), dy = -Math.sin(rad);
  const out: {x: number; y: number}[] = [];
  let cx = x0, cy = y0, prevHalf = 0, first = true;
  for (const sp of list) {
    if (sp.k === 'text') { out.push(out.length ? {...out[out.length - 1]} : {x: cx, y: cy}); continue; }
    const w = (sp.w ?? (sp.k === 'line' ? 70 : sp.k === 'box' ? 190 : 170)) * s, h = (sp.h ?? (sp.k === 'box' ? 62 : 58)) * s;
    // half-extent along the direction of travel
    const half = sp.k === 'line' ? w / 2 : Math.abs(dx) * w / 2 + Math.abs(dy) * h / 2;
    if (!first) { cx += dx * (prevHalf + half + gap); cy += dy * (prevHalf + half + gap); }
    out.push({x: cx, y: cy}); prevHalf = half; first = false;
  }
  return out;
};
/** Draws a list laid out at an angle. draw(i) gives each shape's stroke progress. Lines rotate with the angle. */
export const Diagram: React.FC<{list?: ShapeSpec[]; x: number; y: number; deg?: number; s?: number; draw?: (i: number) => number; color?: (i: number) => string; o?: number}> = ({list = SCT, x, y, deg = 0, s = 1, draw = () => 1, color = () => C.text, o = 1}) => {
  const P = layout(list, x, y, deg, s);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o}}>
      {list.map((sp, i) => <ShapeEl key={i} x={P[i].x} y={P[i].y} sp={sp} s={s} draw={draw(i)} color={color(i)} rot={sp.k === 'line' ? -deg : 0} />)}
    </div>
  );
};

// ---------------------------------------------------------------- code listings
const KW: Record<string, RegExp> = {
  cpp: /\b(class|struct|public|private|protected|virtual|friend|template|int|char|float|void|return|if|while|do|new|delete|this|const|using|include)\b/g,
  st: /\b(self|super|true|false|nil|class|superclass|instance|methods|variables)\b/g,
  pseudo: /\b(class|method|returns|send|message|to|for|each|on|do|begin|end|case|of|procedure|return|if|then|else)\b/g,
  plain: /$^/g,
};
const paint = (line: string, k: number, lang: string) => {
  const ci = lang === 'st' ? line.indexOf('"') : line.indexOf('//');
  const code = ci >= 0 ? line.slice(0, ci) : line, com = ci >= 0 ? line.slice(ci) : '';
  const re = KW[lang] || KW.plain;
  const parts: React.ReactNode[] = []; let last = 0; let m: RegExpExecArray | null; re.lastIndex = 0;
  while ((m = re.exec(code))) {
    if (m[0] === '') { re.lastIndex++; continue; }
    parts.push(code.slice(last, m.index));
    parts.push(<span key={k + '_' + m.index} style={{color: lang === 'st' ? C.amber : C.violet, fontWeight: lang === 'pseudo' ? 700 : 600}}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  parts.push(code.slice(last));
  if (com) parts.push(<span key={k + 'c'} style={{color: rgba(C.green, 0.75)}}>{com}</span>);
  return parts;
};
export type LHL = {at: K; a: number; b: number; c?: string; until?: K};
/** A code card. Lines are 1-based. hl lights a range from its cue (until the next hl or its own until).
    lang 'pseudo' sets the text in a serif, as the source's pseudocode is. */
export const Listing: React.FC<{x: number; y: number; w: number; h?: number; s?: number; lang?: 'cpp' | 'st' | 'pseudo' | 'plain'; title?: string; code: string; hl?: LHL[]; o?: number; color?: string; style?: React.CSSProperties; render?: (ln: string, i: number) => React.ReactNode}> =
  ({x, y, w, h, s = 26, lang = 'cpp', title, code, hl = [], o = 1, color = C.slate, style, render}) => {
    const S = useS();
    const lines = code.replace(/^\n/, '').replace(/\n\s*$/, '').split('\n');
    let cur: LHL | null = null;
    hl.forEach(hh => { if (S.on(hh.at) && !(hh.until !== undefined && S.on(hh.until))) cur = hh; });
    const ch = cur as LHL | null;
    const p = ch ? S.lin(ch.at, 8) : 0;
    const fam = lang === 'pseudo' ? 'Georgia, serif' : MONO;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(color, 0.45)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden', ...style}}>
        {title ? <div style={{fontFamily: MONO, fontSize: s * 0.78, fontWeight: 700, color: C.dim, padding: `${s * 0.34}px ${s * 0.9}px`, borderBottom: `1px solid ${rgba(C.line, 0.9)}`, background: rgba(C.panel2, 0.9)}}>{title}</div> : null}
        <div style={{padding: `${s * 0.5}px 0`}}>
          {lines.map((ln, i) => {
            const inHL = ch && i + 1 >= ch.a && i + 1 <= ch.b;
            const hc = (ch && ch.c) || C.gold;
            return (
              <div key={i} style={{fontFamily: fam, fontStyle: lang === 'pseudo' ? 'italic' : undefined, fontSize: s, lineHeight: 1.42, whiteSpace: 'pre', color: C.text, opacity: ch ? (inHL ? 1 : 1 - 0.6 * p) : 1, padding: `0 ${s * 0.9}px`, borderLeft: `6px solid ${inHL ? rgba(hc, p) : 'transparent'}`, background: inHL ? rgba(hc, 0.1 * p) : undefined}}>
                {render ? render(ln, i) : paint(ln || ' ', i, lang)}
              </div>
            );
          })}
        </div>
      </div>
    );
  };
/** Vertical centre of line i (1-based) in a Listing at y with size s (and a title bar or not). */
export const lineY = (y: number, s: number, i: number, title = false) => y + 2 + (title ? s * 0.78 * 1.2 + s * 0.68 + 1 : 0) + s * 0.5 + (i - 0.5) * s * 1.42;

export {interpolate, CL, T};
