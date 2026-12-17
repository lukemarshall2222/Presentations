// The recurring pieces of Hide What Will Change:
//   the module box (public half plain, private half shaded), the token chips of (512-487)*2;,
//   the 3-cell buffer strip, the list ring, a Pascal / C++ listing card, and the callback props
//   (decision cards, the spindle desk, the graft). Effect wrapper and the "for example" tag too.
import React from 'react';
import {HtmlInCanvas} from 'remotion';
import {C, FONT, MONO, T, rgba, useS, interpolate, CL} from './kit';

export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

// ---------------------------------------------------------------- colours
/** Public is teal, private is slate (shaded), data is gold, tokens amber, calls blue, classes violet. */
export const PUB = C.teal, PRIV = '#8592b8', DATA = C.gold, TOK = C.amber, CALL = C.blue, CLS = C.violet;
/** The diagonal shading the source uses for a private part. */
export const shade = (a = 1) => `repeating-linear-gradient(135deg, ${rgba(PRIV, 0.2 * a)} 0 10px, ${rgba(PRIV, 0.07 * a)} 10px 20px)`;

// ---------------------------------------------------------------- effects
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
/** A quote card: the words, then name and year. */
export const Quote: React.FC<{x: number; y: number; w: number; who: string; year: string; s?: number; color?: string; children?: React.ReactNode}> = ({x, y, w, who, year, s = 34, color = C.gold, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', padding: '26px 32px', borderRadius: 20, background: rgba(color, 0.08), borderLeft: `8px solid ${color}`, fontFamily: FONT}}>
    <div style={{fontSize: s, fontWeight: 600, lineHeight: 1.3, color: C.text}}>“{children}”</div>
    <div style={{marginTop: 14, fontSize: s * 0.72, fontWeight: 800, color}}>{who} <span style={{color: C.dim, fontWeight: 600}}>· {year}</span></div>
  </div>
);

// ---------------------------------------------------------------- code listings
const KW: Record<string, RegExp> = {
  pascal: /\b(program|unit|interface|implementation|uses|procedure|function|var|type|const|begin|end|if|then|else|while|do|repeat|until|for|to|record|array|of|integer|char|boolean|new|return|module|import|from|export|definition)\b/g,
  cpp: /\b(class|struct|public|private|protected|friend|template|int|char|float|void|return|if|while|new|delete|this|const|inline|static|include)\b/g,
  plain: /$^/g,
};
const paint = (line: string, k: number, lang: string) => {
  const ci = line.indexOf(lang === 'pascal' ? '{' : '//');
  const code = ci >= 0 ? line.slice(0, ci) : line, com = ci >= 0 ? line.slice(ci) : '';
  const re = KW[lang] || KW.plain;
  const parts: React.ReactNode[] = []; let last = 0; let m: RegExpExecArray | null; re.lastIndex = 0;
  while ((m = re.exec(code))) {
    if (m[0] === '') { re.lastIndex++; continue; }
    parts.push(code.slice(last, m.index));
    parts.push(<span key={k + '_' + m.index} style={{color: C.violet, fontWeight: lang === 'pascal' ? 700 : 500}}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  parts.push(code.slice(last));
  if (com) parts.push(<span key={k + 'c'} style={{color: rgba(C.green, 0.75)}}>{com}</span>);
  return parts;
};
export type LHL = {at: K; a: number; b: number; c?: string; until?: K};
/** A code card for Pascal, Modula-2 or C++. Lines are 1-based. hl lights a range from its cue
    (until the next hl, or its own until). o dims the whole card. lineY(i) gives a line's centre. */
export const Listing: React.FC<{x: number; y: number; w: number; h?: number; s?: number; lang?: 'pascal' | 'cpp' | 'plain'; title?: string; code: string; hl?: LHL[]; o?: number; color?: string; style?: React.CSSProperties; render?: (ln: string, i: number) => React.ReactNode}> =
  ({x, y, w, h, s = 26, lang = 'cpp', title, code, hl = [], o = 1, color = C.slate, style, render}) => {
    const S = useS();
    const lines = code.replace(/^\n/, '').replace(/\n\s*$/, '').split('\n');
    let cur: LHL | null = null;
    hl.forEach(hh => { if (S.on(hh.at) && !(hh.until !== undefined && S.on(hh.until))) cur = hh; });
    const ch = cur as LHL | null;
    const p = ch ? S.lin(ch.at, 8) : 0;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(color, 0.45)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden', ...style}}>
        {title ? <div style={{fontFamily: MONO, fontSize: s * 0.78, fontWeight: 700, color: C.dim, padding: `${s * 0.34}px ${s * 0.9}px`, borderBottom: `1px solid ${rgba(C.line, 0.9)}`, background: rgba(C.panel2, 0.9)}}>{title}</div> : null}
        <div style={{padding: `${s * 0.5}px 0`}}>
          {lines.map((ln, i) => {
            const inHL = ch && i + 1 >= ch.a && i + 1 <= ch.b;
            const hc = (ch && ch.c) || C.gold;
            return (
              <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.42, whiteSpace: 'pre', color: C.text, opacity: ch ? (inHL ? 1 : 1 - 0.6 * p) : 1, padding: `0 ${s * 0.9}px`, borderLeft: `6px solid ${inHL ? rgba(hc, p) : 'transparent'}`, background: inHL ? rgba(hc, 0.1 * p) : undefined}}>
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

// ---------------------------------------------------------------- the module box
/** A module as the source draws it: a name bar, a public half (plain) and a private half (shaded).
    pub / priv are names (strings render mono). lift (0..1) raises the public half a little;
    cover (0..1) slides an opaque shaded cover down over the whole box (only the name stays). */
export const ModuleBox: React.FC<{x: number; y: number; w: number; name: React.ReactNode; pub?: React.ReactNode[]; priv?: React.ReactNode[]; ph?: number; vh?: number; s?: number; color?: string; o?: number; lift?: number; cover?: number; pubLabel?: string; privLabel?: string; children?: React.ReactNode; privChildren?: React.ReactNode}> =
  ({x, y, w, name, pub = [], priv = [], ph, vh, s = 28, color = PUB, o = 1, lift = 0, cover = 0, pubLabel = 'public', privLabel = 'private', children, privChildren}) => {
    const row = s * 1.5;
    const PH = ph ?? Math.max(1, pub.length) * row + 46;
    const VH = vh ?? Math.max(1, priv.length) * row + 46;
    const nameH = s * 1.9;
    const item = (t: React.ReactNode, i: number, c: string) => (
      <div key={i} style={{fontFamily: typeof t === 'string' ? MONO : FONT, fontSize: s, fontWeight: 600, color: c, lineHeight: `${row}px`, whiteSpace: 'nowrap'}}>{t}</div>
    );
    const lab = (t: string, c: string) => <div style={{position: 'absolute', right: 14, top: 8, fontFamily: FONT, fontSize: 17, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: rgba(c, 0.85)}}>{t}</div>;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o}}>
        <div style={{height: nameH, borderRadius: '18px 18px 0 0', background: rgba(color, 0.22), border: `2.5px solid ${rgba(color, 0.9)}`, borderBottom: 'none', display: 'flex', alignItems: 'center', padding: '0 22px', fontFamily: MONO, fontSize: s * 1.05, fontWeight: 700, color: C.text}}>{name}</div>
        <div style={{position: 'relative', height: PH, boxSizing: 'border-box', padding: '20px 22px', background: '#101833', border: `2.5px solid ${rgba(color, 0.9)}`, borderBottom: `2px dashed ${rgba(color, 0.6)}`, transform: `translateY(${-lift * 14}px)`, zIndex: 2}}>
          {lab(pubLabel, color)}
          {pub.map((t, i) => item(t, i, C.text))}
          {children}
        </div>
        <div style={{position: 'relative', height: VH, boxSizing: 'border-box', padding: '20px 22px', background: `${shade()}, #0c1226`, border: `2.5px solid ${rgba(color, 0.9)}`, borderTop: 'none', borderRadius: '0 0 18px 18px'}}>
          {lab(privLabel, PRIV)}
          {priv.map((t, i) => item(t, i, C.slate))}
          {privChildren}
        </div>
        {cover > 0 ? (
          <div style={{position: 'absolute', left: 0, top: nameH, width: w, height: (PH + VH) * cover, background: `${shade(2.2)}, #141b33`, borderRadius: '0 0 18px 18px', border: `2.5px solid ${rgba(color, 0.9)}`, borderTop: 'none', boxSizing: 'border-box', zIndex: 3}} />
        ) : null}
      </div>
    );
  };

// ---------------------------------------------------------------- tokens of (512-487)*2;
export const EXPR = '(512-487)*2;';
/** The eight tokens, with the characters each covers (start index, length). */
export const TOKENS: {k: string; v?: string; i: number; n: number}[] = [
  {k: 'lparen', i: 0, n: 1}, {k: 'number', v: '512', i: 1, n: 3}, {k: 'minus', i: 4, n: 1}, {k: 'number', v: '487', i: 5, n: 3},
  {k: 'rparen', i: 8, n: 1}, {k: 'times', i: 9, n: 1}, {k: 'number', v: '2', i: 10, n: 1}, {k: 'semicolon', i: 11, n: 1},
];
/** One token chip (a cast slug of type): kind on top, value underneath for numbers. */
export const TokenChip: React.FC<{x: number; y: number; k: string; v?: string; s?: number; o?: number; scale?: number; color?: string}> = ({x, y, k, v, s = 26, o = 1, scale = 1, color = TOK}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${scale})`, transformOrigin: '50% 50%', padding: `${s * 0.3}px ${s * 0.55}px`, borderRadius: 10, background: `linear-gradient(180deg, ${rgba(color, 0.3)}, ${rgba(color, 0.14)})`, border: `2.5px solid ${rgba(color, 0.9)}`, boxShadow: '0 6px 0 rgba(0,0,0,0.35)', fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text, textAlign: 'center', whiteSpace: 'nowrap', lineHeight: 1.15}}>
    {k}{v ? <div style={{fontSize: s * 0.8, color, marginTop: 2}}>{v}</div> : null}
  </div>
);

// ---------------------------------------------------------------- the bounded buffer
/** Fig. 6.5, read from the page image: 3 cells, front above the front element, rear below the next free cell. */
export type BufState = {op: string; cells: (string | null)[]; front: number; rear: number};
export const BUF: BufState[] = [
  {op: 'empty', cells: [null, null, null], front: 0, rear: 0},
  {op: 'put(a)', cells: ['a', null, null], front: 0, rear: 1},
  {op: 'put(b)', cells: ['a', 'b', null], front: 0, rear: 2},
  {op: 'get()', cells: [null, 'b', null], front: 1, rear: 2},
  {op: 'put(c)', cells: [null, 'b', 'c'], front: 1, rear: 0},
  {op: 'get()', cells: [null, null, 'c'], front: 2, rear: 0},
  {op: 'put(d)', cells: ['d', null, 'c'], front: 2, rear: 1},
];
/** The 3-cell strip. front/rear may be fractional while a mark slides. curl (0..1) bends the ends round in 3D. */
export const BufferStrip: React.FC<{x: number; y: number; st: BufState; cw?: number; front?: number; rear?: number; curl?: number; o?: number; marks?: boolean; lit?: number}> =
  ({x, y, st, cw = 150, front, rear, curl = 0, o = 1, marks = true, lit = -1}) => {
    const f = front ?? st.front, r = rear ?? st.rear;
    const W = cw * 3;
    const ang = curl * 60; // each end cell folds up to 60 degrees
    const cell = (i: number) => {
      const v = st.cells[i];
      const rot = i === 0 ? ang : i === 2 ? -ang : 0;
      return (
        <div key={i} style={{position: 'absolute', left: i * cw, top: 0, width: cw, height: cw, boxSizing: 'border-box', border: `3px solid ${rgba(C.slate, 0.9)}`, background: i === lit ? rgba(C.gold, 0.25) : `${shade()}, #0c1226`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: cw * 0.42, fontWeight: 700, color: DATA,
          transformOrigin: i === 0 ? '100% 50%' : '0% 50%', transform: `perspective(900px) rotateY(${rot}deg)`}}>{v ?? ''}</div>
      );
    };
    return (
      <div style={{position: 'absolute', left: x, top: y, width: W, height: cw, opacity: o}}>
        {[0, 1, 2].map(cell)}
        {marks ? (
          <>
            <div style={{position: 'absolute', left: f * cw + cw / 2 - 60, top: -78, width: 120, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.teal}}>front<div style={{fontSize: 30, lineHeight: 1}}>▼</div></div>
            <div style={{position: 'absolute', left: r * cw + cw / 2 - 60, top: cw + 6, width: 120, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.violet}}><div style={{fontSize: 30, lineHeight: 1}}>▲</div>rear</div>
          </>
        ) : null}
      </div>
    );
  };

// ---------------------------------------------------------------- the list ring
/** Ring geometry: n cells on a circle, cell 0 (the rear cell) at the top-left, going clockwise. */
export const ringPos = (i: number, n: number, cx: number, cy: number, r: number, rot = -120) => {
  const a = ((rot + (360 * i) / Math.max(1, n)) * Math.PI) / 180;
  return {x: cx + r * Math.cos(a), y: cy + r * Math.sin(a)};
};
/** A ring of cells in list order starting from rear (whose value is shown empty). Arrows go clockwise. */
export const ListRing: React.FC<{cx: number; cy: number; r?: number; vals: (number | string | null)[]; s?: number; o?: number; flag?: boolean; hide?: number[]; lit?: number}> = ({cx, cy, r = 190, vals, s = 92, o = 1, flag = true, hide = [], lit = -1}) => {
  const n = vals.length;
  const P = vals.map((_, i) => ringPos(i, n, cx, cy, r));
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <defs><marker id="rh" viewBox="0 0 10 10" markerUnits="userSpaceOnUse" markerWidth="24" markerHeight="24" refX="9" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill={C.teal} /></marker></defs>
        {n === 1 ? (
          <path d={`M${P[0].x + s / 2},${P[0].y - 10} C${P[0].x + s * 1.7},${P[0].y - s * 1.3} ${P[0].x + s * 1.7},${P[0].y + s * 1.3} ${P[0].x + s / 2 + 4},${P[0].y + 16}`} fill="none" stroke={C.teal} strokeWidth={5} markerEnd="url(#rh)" />
        ) : P.map((p, i) => {
          if (hide.includes(i)) return null;
          const q = P[(i + 1) % n];
          const dx = q.x - p.x, dy = q.y - p.y, L = Math.hypot(dx, dy);
          const k = (s * 0.62) / L;
          return <line key={i} x1={p.x + dx * k} y1={p.y + dy * k} x2={q.x - dx * k} y2={q.y - dy * k} stroke={C.teal} strokeWidth={5} markerEnd="url(#rh)" />;
        })}
      </svg>
      {P.map((p, i) => (
        <div key={i} style={{position: 'absolute', left: p.x - s / 2, top: p.y - s / 2, width: s, height: s, borderRadius: 16, boxSizing: 'border-box', border: `3px solid ${i === 0 ? C.violet : rgba(C.slate, 0.9)}`, background: i === lit ? rgba(C.gold, 0.28) : i === 0 ? `${shade()}, #0c1226` : '#101833', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s * 0.42, fontWeight: 700, color: DATA}}>
          {i === 0 ? '' : vals[i]}
        </div>
      ))}
      {flag && n > 0 ? (
        <div style={{position: 'absolute', left: P[0].x - 70, top: P[0].y - s / 2 - 62, width: 140, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.violet}}>rear ⚑</div>
      ) : null}
    </div>
  );
};

// ---------------------------------------------------------------- callback props
/** S0002 / S1202: decisions likely to change, taken from examples later in the video. */
export const DECISIONS = ['how a stack is stored', 'how a token reaches the parser', 'where the buffer wraps'];
export const DecisionCard: React.FC<{x: number; y: number; t: string; w?: number; o?: number; rot?: number; scale?: number}> = ({x, y, t, w = 330, o = 1, rot = 0, scale = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: `rotate(${rot}deg) scale(${scale})`, boxSizing: 'border-box', padding: '16px 20px', borderRadius: 8, background: '#f4ecd6', color: '#2a2418', fontFamily: FONT, fontSize: 28, fontWeight: 700, lineHeight: 1.2, boxShadow: '0 10px 24px rgba(0,0,0,0.45)', borderTop: `6px solid ${C.red}`}}>{t}</div>
);
/** S0304 / S1101: StackManager as a desk of receipt spindles. stacks: per spindle, its notes (bottom first). */
export const SpindleDesk: React.FC<{x: number; y: number; scale?: number; stacks: {name: string; notes: string[]; o?: number}[]; slots?: boolean; o?: number}> = ({x, y, scale = 1, stacks, slots = true, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 760, height: 470, transform: `scale(${scale})`, transformOrigin: '0 0', opacity: o}}>
    <div style={{position: 'absolute', left: 0, top: 330, width: 760, height: 30, borderRadius: 8, background: '#6b5537', boxShadow: '0 10px 0 #4a3a25'}} />
    <div style={{position: 'absolute', left: 30, top: 360, width: 700, height: 110, background: '#57452d', borderRadius: '0 0 10px 10px'}} />
    <div style={{position: 'absolute', left: 0, top: 286, width: 760, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.dim}} />
    {slots ? ['newstack', 'push', 'pop'].map((t, i) => (
      <div key={t} style={{position: 'absolute', left: 70 + i * 220, top: 385, width: 180, height: 56, borderRadius: 8, background: '#1b1408', border: '2px solid #8a7048', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.teal}}>{t}</div>
    )) : null}
    {stacks.map((st, i) => {
      const sx = 120 + i * 200;
      return (
        <div key={i} style={{opacity: st.o ?? 1}}>
          <div style={{position: 'absolute', left: sx - 4, top: 60, width: 8, height: 272, borderRadius: 4, background: 'linear-gradient(90deg,#9aa3b8,#e8ecf5,#9aa3b8)'}} />
          <div style={{position: 'absolute', left: sx - 50, top: 318, width: 100, height: 16, borderRadius: 8, background: '#2b3040'}} />
          {st.notes.map((nt, j) => (
            <div key={j} style={{position: 'absolute', left: sx - 64, top: 270 - j * 44, width: 128, height: 40, borderRadius: 4, background: '#f4ecd6', color: '#2a2418', fontFamily: MONO, fontSize: 24, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(${(j % 2 ? -3 : 2)}deg)`, boxShadow: '0 4px 8px rgba(0,0,0,0.4)'}}>{nt}</div>
          ))}
          <div style={{position: 'absolute', left: sx - 60, top: 14, width: 120, textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.gold}}>{st.name}</div>
        </div>
      );
    })}
  </div>
);
/** S0102 / S1201: C++ as a graft, a Simula 67 cutting bound onto a C stem. g (0..1) brings the cutting in. */
export const Graft: React.FC<{x: number; y: number; g?: number; scale?: number; o?: number}> = ({x, y, g = 1, scale = 1, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 300, height: 380, transform: `scale(${scale})`, transformOrigin: '0 0', opacity: o}}>
    <svg width={300} height={380} viewBox="0 0 300 380" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <path d="M150,380 C146,320 154,270 150,210" stroke="#8a6a44" strokeWidth={26} fill="none" strokeLinecap="round" />
      <g transform={`translate(${(1 - g) * 160},${(1 - g) * -90}) rotate(${(1 - g) * 25} 150 200)`} opacity={clamp01(g * 1.5)}>
        <path d="M150,212 C148,160 160,120 150,70" stroke="#6f9a4a" strokeWidth={18} fill="none" strokeLinecap="round" />
        <path d="M150,130 C120,110 96,112 80,92 C108,86 132,96 150,118" fill="#79c267" />
        <path d="M152,96 C178,74 200,74 220,56 C196,50 170,62 152,84" fill="#79c267" />
      </g>
      {g >= 1 ? <rect x={132} y={196} width={36} height={26} rx={6} fill="#d8c08a" stroke="#8a7048" strokeWidth={3} /> : null}
    </svg>
    <div style={{position: 'absolute', left: 190, top: 300, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#c9a477'}}>C</div>
    <div style={{position: 'absolute', left: 196, top: 20, fontFamily: FONT, fontSize: Math.max(24, 23 / scale), fontWeight: 800, color: '#9fe08a', opacity: g, whiteSpace: 'nowrap'}}>Simula 67 class</div>
  </div>
);

export {interpolate, CL, T};
