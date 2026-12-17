// The recurring pieces of Switch It Off: status colours, the gutter switch, the twin pips,
// the tutorial code card (real lines from the example crate), the Z3 box, a terminal, effect wrappers.
import React from 'react';
import {HtmlInCanvas} from 'remotion';
import {C, FONT, MONO, T, rgba, useS, interpolate, CL} from './kit';
import {LIB, ELS} from './data';

export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

// ---------------------------------------------------------------- colours
/** One colour per status, kept everywhere. Switches are gold; spec teal, safety violet; Z3 blue. */
export const ST: Record<string, string> = {
  necessary: C.green, redundant: '#ff7eb6', unused: '#8592b8', assumed_necessary: C.amber,
  trusted: '#ff6f3c', not_verified: C.red,
};
export const SW = C.gold;
export const SPEC = C.teal, SAFE = C.violet, Z3C = C.blue;
export const stColor = (s?: string) => (s ? ST[s.split(':')[0]] ?? C.dim : undefined);
export const LABEL: Record<string, string> = {
  necessary: 'necessary', redundant: 'redundant', unused: 'unused', assumed_necessary: 'assumed necessary', trusted: 'trusted', not_verified: 'not verified',
};

// ---------------------------------------------------------------- effects
export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode}> = ({x = 0, y = 0, w, h, effects, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <HtmlInCanvas width={w} height={h} effects={effects}>
      <div style={{position: 'relative', width: w, height: h}}>{children}</div>
    </HtmlInCanvas>
  </div>
);
/** Marks anything made up for a demonstration. */
export const Illus: React.FC<{x: number; y: number; t?: string}> = ({x, y, t = 'illustration'}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap'}}>{t}</div>
);
/** Small source caption, bottom right of a figure. */
export const Src: React.FC<{x: number; y: number; children?: React.ReactNode}> = ({x, y, children}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontSize: 21, fontWeight: 600, color: C.dim, fontStyle: 'italic', whiteSpace: 'nowrap'}}>{children}</div>
);

// ---------------------------------------------------------------- the gutter switch
/** A small toggle. on: gold track, knob right. ring: a circle round it (an unsat core). mark: a status colour for the knob. */
export const Switch: React.FC<{x: number; y: number; on: number; ring?: number; mark?: string; s?: number; o?: number}> = ({x, y, on, ring = 0, mark, s = 1, o = 1}) => {
  const w = 52 * s, h = 28 * s, k = 22 * s;
  const kx = lerp(3 * s, w - k - 3 * s, on);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: h, background: on > 0.5 ? rgba(SW, 0.25 + 0.55 * on) : '#1a2140', border: `2px solid ${on > 0.5 ? SW : '#3a4470'}`, boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: kx, top: (h - k) / 2, width: k, height: k, borderRadius: k, background: mark || (on > 0.5 ? '#fff6d8' : '#59638a'), boxShadow: '0 2px 5px rgba(0,0,0,0.5)'}} />
      {ring > 0 ? <div style={{position: 'absolute', left: -9 * s, top: -9 * s, width: w + 18 * s, height: h + 18 * s, borderRadius: h, border: `3px solid ${rgba(C.text, 0.9 * ring)}`, transform: `scale(${1.25 - 0.25 * ring})`, boxSizing: 'border-box'}} /> : null}
    </div>
  );
};

// ---------------------------------------------------------------- the twin pips
/** Two circles: spec (teal ring) and safety (violet ring), filled with a status colour when known. */
export const Pips: React.FC<{x: number; y: number; sp?: string; sa?: string; r?: number; o?: number; lbl?: boolean}> = ({x, y, sp, sa, r = 11, o = 1, lbl}) => {
  const one = (c: string, st: string | undefined, dx: number, t: string) => (
    <div style={{position: 'absolute', left: dx, top: 0, width: 2 * r, height: 2 * r, borderRadius: r, border: `3px solid ${c}`, background: st ? stColor(st) : 'transparent', boxSizing: 'border-box'}}>
      {lbl ? <div style={{position: 'absolute', top: -30, ...(t === 'spec' ? {right: 0} : {left: 0}), fontFamily: FONT, fontWeight: 700, fontSize: 17, color: c, whiteSpace: 'nowrap'}}>{t}</div> : null}
    </div>
  );
  return <div style={{position: 'absolute', left: x, top: y, opacity: o}}>{one(SPEC, sp, 0, 'spec')}{one(SAFE, sa, 2 * r + 10, 'safety')}</div>;
};

// ---------------------------------------------------------------- Verus syntax
const RK = /\b(pub|fn|let|mut|if|else|while|use|proof|by|verus|true|false)\b/g;
const SK = /\b(requires|ensures|invariant|decreases|assert|assume)\b/g;
export const paintV = (line: string, key: string) => {
  const ci = line.indexOf('//');
  const code = ci >= 0 ? line.slice(0, ci) : line, com = ci >= 0 ? line.slice(ci) : '';
  const marks: {i: number; n: number; c: string}[] = [];
  let m: RegExpExecArray | null;
  RK.lastIndex = 0; while ((m = RK.exec(code))) marks.push({i: m.index, n: m[0].length, c: C.violet});
  SK.lastIndex = 0; while ((m = SK.exec(code))) marks.push({i: m.index, n: m[0].length, c: '#c9a7ff'});
  marks.sort((a, b) => a.i - b.i);
  const out: React.ReactNode[] = []; let last = 0;
  marks.forEach((mk, j) => { out.push(code.slice(last, mk.i)); out.push(<span key={key + j} style={{color: mk.c, fontWeight: mk.c === C.violet ? 500 : 700}}>{code.slice(mk.i, mk.i + mk.n)}</span>); last = mk.i + mk.n; });
  out.push(code.slice(last));
  if (com) out.push(<span key={key + 'c'} style={{color: rgba(C.green, 0.7)}}>{com}</span>);
  return out;
};
export const isEl = (l: number) => ELS.some(e => e.l === l);
export const el = (l: number) => ELS.find(e => e.l === l)!;

// ---------------------------------------------------------------- the tutorial code card
export type LineOpt = {sw?: number; ring?: number; swMark?: string; c?: string; tag?: React.ReactNode; tagC?: string; pips?: [string?, string?]; dim?: number; bg?: string; strike?: number; o?: number};
/** Lines a..b of the example crate, with real line numbers. Per-line options: a gutter switch,
    an underline colour, a tag at the right, twin pips, dimming. Hidden lines may be listed in skip. */
export const TutCard: React.FC<{x: number; y: number; w: number; a: number; b: number; s?: number; opts?: Record<number, LineOpt>; gutter?: boolean; title?: string; skip?: number[]; o?: number; tagX?: number; style?: React.CSSProperties}> =
  ({x, y, w, a, b, s = 24, opts = {}, gutter, title = 'src/lib.rs', skip = [], o = 1, tagX, style}) => {
    const lh = s * 1.5;
    const lines: number[] = [];
    for (let l = a; l <= b; l++) if (!skip.includes(l)) lines.push(l);
    const gw = gutter ? 74 : 0;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.35)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', ...style}}>
        <div style={{height: s * 1.4, boxSizing: 'border-box', display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: s * 0.75, fontWeight: 700, color: C.dim, padding: `0 ${s * 0.8}px`, borderBottom: `1px solid ${rgba(C.line, 0.9)}`}}>{title}</div>
        <div style={{padding: `${s * 0.4}px 0`, position: 'relative'}}>
          {lines.map(l => {
            const op = opts[l] || {};
            const txt = LIB[l - 1] ?? '';
            return (
              <div key={l} style={{position: 'relative', height: lh, display: 'flex', alignItems: 'center', opacity: (op.o ?? 1) * (1 - 0.6 * (op.dim ?? 0)), background: op.bg}}>
                <div style={{width: 56, textAlign: 'right', fontFamily: MONO, fontSize: s * 0.72, color: rgba(C.dim, 0.7), flexShrink: 0}}>{l}</div>
                <div style={{width: gw + 16, position: 'relative', flexShrink: 0, height: lh}}>
                  {gutter && op.sw !== undefined ? <Switch x={18} y={(lh - 28 * (s / 24)) / 2} s={s / 24} on={op.sw} ring={op.ring} mark={op.swMark} /> : null}
                </div>
                <div style={{fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: C.text, position: 'relative'}}>
                  {paintV(txt, 'l' + l)}
                  {op.c ? <div style={{position: 'absolute', left: Math.max(0, txt.search(/\S/)) * s * 0.6, right: 0, bottom: -3, height: 4, borderRadius: 2, background: op.c}} /> : null}
                  {op.strike ? <div style={{position: 'absolute', left: Math.max(0, txt.search(/\S/)) * s * 0.6, width: `${op.strike * 100}%`, top: '52%', height: 3, background: C.red}} /> : null}
                </div>
                {op.tag ? <div style={{position: 'absolute', left: tagX ?? w - 330, top: 0, height: lh, display: 'flex', alignItems: 'center', fontFamily: FONT, fontSize: s * 0.82, fontWeight: 700, color: op.tagC || op.c || C.dim, whiteSpace: 'nowrap'}}>{op.tag}</div> : null}
                {op.pips ? <Pips x={w - 70} y={(lh - 22) / 2} sp={op.pips[0]} sa={op.pips[1]} /> : null}
              </div>
            );
          })}
        </div>
      </div>
    );
  };
/** The y of a line's centre in a TutCard placed at y with lines a.. (no skips). */
export const lineY = (y: number, a: number, l: number, s = 24) => y + 2 + s * 1.4 + s * 0.4 + (l - a) * s * 1.5 + s * 0.75;
/** Approximate x of character column col in a TutCard at x. */
export const colX = (x: number, col: number, s = 24, gutter = false) => x + 2 + 56 + (gutter ? 74 : 0) + 16 + col * s * 0.6;

// ---------------------------------------------------------------- the Z3 box
export const Z3Box: React.FC<{x: number; y: number; w?: number; h?: number; ans?: string; ansC?: string; p?: number; busy?: number; sub?: React.ReactNode}> = ({x, y, w = 220, h = 150, ans, ansC = C.green, p = 1, busy = 0, sub}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: p}}>
    <div style={{height: h, borderRadius: 22, background: `linear-gradient(180deg, ${rgba(Z3C, 0.35)}, ${rgba(Z3C, 0.15)})`, border: `3px solid ${Z3C}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 ${30 * busy}px ${rgba(Z3C, 0.6 * busy)}, 0 16px 36px rgba(0,0,0,0.45)`}}>
      <T s={56} w={800} mono>Z3</T>
      {sub ? <T s={20} w={600} c={C.dim}>{sub}</T> : null}
    </div>
    {ans ? <div style={{marginTop: 14, textAlign: 'center'}}><span style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, color: C.bg, background: ansC, borderRadius: 10, padding: '4px 16px'}}>{ans}</span></div> : null}
  </div>
);

// ---------------------------------------------------------------- terminal
/** A terminal that prints its lines one after another from a cue. Lines can carry a colour. */
export const Term: React.FC<{x: number; y: number; w: number; lines: (string | [string, string])[]; at?: K; step?: number; s?: number; title?: string; o?: number}> = ({x, y, w, lines, at = 0, step = 5, s = 24, title = 'terminal', o = 1}) => {
  const S = useS();
  const shown = S.on(at) ? Math.min(lines.length, 1 + Math.floor((S.f - S.at(at)) / step)) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, borderRadius: 16, background: '#070b16', border: `2px solid ${rgba(C.slate, 0.35)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
      <div style={{display: 'flex', gap: 8, alignItems: 'center', padding: '10px 16px', borderBottom: `1px solid ${rgba(C.line, 0.8)}`}}>
        {[C.red, C.amber, C.green].map(c => <div key={c} style={{width: 12, height: 12, borderRadius: 6, background: rgba(c, 0.7)}} />)}
        <span style={{fontFamily: FONT, fontSize: 18, color: C.dim, marginLeft: 10}}>{title}</span>
      </div>
      <div style={{padding: '12px 20px', minHeight: s * 1.4}}>
        {lines.slice(0, shown).map((ln, i) => {
          const [t, c] = typeof ln === 'string' ? [ln, '#cfe8d6'] : ln;
          return <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.4, whiteSpace: 'pre', color: c}}>{t || ' '}</div>;
        })}
      </div>
    </div>
  );
};

/** A status swatch with its name. */
export const StatusChip: React.FC<{st: string; s?: number; o?: number}> = ({st, s = 24, o = 1}) => {
  const c = stColor(st)!;
  return <span style={{display: 'inline-flex', alignItems: 'center', gap: 8, opacity: o, fontFamily: MONO, fontWeight: 700, fontSize: s, color: c, background: rgba(c, 0.14), border: `2px solid ${rgba(c, 0.75)}`, borderRadius: 10, padding: '2px 12px', whiteSpace: 'nowrap'}}>{st}</span>;
};

/** A padlock glyph drawn in SVG (for trusted elements). */
export const Lock: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = ST.trusted, o = 1}) => (
  <svg width={30 * s} height={36 * s} viewBox="0 0 30 36" style={{position: 'absolute', left: x, top: y, opacity: o}}>
    <path d="M8 16 V10 a7 7 0 0 1 14 0 V16" fill="none" stroke={c} strokeWidth={4} />
    <rect x={3} y={15} width={24} height={19} rx={4} fill={c} />
  </svg>
);

export {CL as CLAMP, interpolate, useS};
