// Part 3's own pieces (motifs.tsx and sml.ts stay the series kit; this file only adds).
//   Enclosure   a datatype as a walled enclosure with one gate per constructor (3·S1.2, 3·S1.3, callback 3·S8.1)
//   Flare       a raised exception: a small red flare labelled with its name (3·S4.2 onward)
//   Bracket     a handler: a bracket round its expression, labelled with what it catches (3·S4.2 onward)
//   Locker      a reference cell: a numbered locker with a key (3·S6.1 onward)
//   IPanel      an abstract type's interface panel (3·S3.1, callbacks 3·S7.2, 3·S8.1)
//   Coil        a stream: a coil with a function at its head, cells drawn out of it (3·S7)
//   runAll, valueOf, tuples   engine helpers: every value these draw is computed by src/sml.ts
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import {Session, ex, Ex, val0, TypeChip, paintML, TYC, VALC, CONC, ERRC, KWC, lerp, clamp01} from './motifs';

export type SS = ReturnType<typeof useS>;
/** Runs phrases in a fresh session (throws if any reply is an error), returns the session. */
export const runAll = (...phrases: string[]) => {
  const s = new Session();
  for (const p of phrases) { const r = s.run(p); if (r.some(l => l.k !== 'val' && l.k !== 'type')) throw new Error(`setup failed: ${p}: ${JSON.stringify(r)}`); }
  return s;
};
/** The engine value of an expression, evaluated in session s (or a fresh one). */
export const valueOf = (src: string, s = new Session()) => { const r = s.run(`val it_ = ${src};`); if (r[0].k !== 'val') throw new Error(`valueOf ${src}: ${JSON.stringify(r)}`); return s.d.get('it_')!; };
/** The printed value of an expression, as the engine prints it. */
export const printed = (s: Session, src: string) => val0(ex(s, src + ';')).value;
/** Parses an engine-printed list of int tuples, `[(0,1,1),(0,2,1)]`, into number arrays. */
export const tuples = (txt: string): number[][] => [...txt.matchAll(/\(([~\d,]+)\)/g)].map(m => m[1].split(',').map(x => +x.replace('~', '-')));
/** Asserts a reply's printed text; scenes throw rather than draw a reply that changed. */
export const must = (e: Ex, want: string) => {
  const l = e.lines[0];
  const got = l.k === 'val' ? l.value : l.k === 'type' ? l.text : l.text;
  if (got !== want) throw new Error(`${e.phrase}: expected ${want}, engine says ${got}`);
  return e;
};

// ================================================================ the enclosure
export type Gate = {label: string; intake?: string; at?: string | number; d?: number};
export const gateY = (y: number, h: number, n: number, i: number) => y + (h * (i + 0.5)) / n;
/** A datatype drawn as a walled enclosure: its name on the wall, one gate per constructor on its right wall.
    lit(i) 0..1 lights gate i; intakes are funnels outside a gate, shaped and labelled with the argument type. */
export const Enclosure: React.FC<{x: number; y: number; w: number; h: number; name: string; gates: Gate[]; at?: string | number; lit?: (i: number) => number; s?: number; o?: number; noEq?: boolean}> =
  ({x, y, w, h, name, gates, at = 0, lit, s = 30, o = 1}) => {
    const S = useS();
    if (!S.on(at)) return null;
    const ap = S.ease(at, 18);
    const n = gates.length;
    const gh = Math.min(64, h / n - 18);
    return (
      <div style={{position: 'absolute', left: 0, top: 0, opacity: o * ap}}>
        <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 26, border: `10px solid ${rgba(C.slate, 0.55)}`, background: `repeating-linear-gradient(135deg, ${rgba(TYC, 0.05)} 0 14px, ${rgba(TYC, 0.09)} 14px 28px)`}} />
        <div style={{position: 'absolute', left: x + 24, top: y - s * 0.75}}><TypeChip t={name} s={s} /></div>
        {gates.map((g, i) => {
          const gy = gateY(y, h, n, i);
          const show = g.at === undefined ? 1 : S.ease(g.at, 12, g.d || 0);
          const L = lit ? clamp01(lit(i)) : 0;
          return (
            <div key={i} style={{opacity: show}}>
              {/* the gap in the wall, with violet posts */}
              <div style={{position: 'absolute', left: x + w - 12, top: gy - gh / 2, width: 14, height: gh, background: C.bg}} />
              <div style={{position: 'absolute', left: x + w - 16, top: gy - gh / 2 - 8, width: 22, height: 8, borderRadius: 3, background: CONC}} />
              <div style={{position: 'absolute', left: x + w - 16, top: gy + gh / 2, width: 22, height: 8, borderRadius: 3, background: CONC}} />
              <div style={{position: 'absolute', left: x + w - 14, top: gy - gh / 2, width: 18, height: gh, background: rgba(CONC, 0.15 + 0.6 * L), boxShadow: L ? `0 0 ${30 * L}px ${rgba(CONC, 0.9 * L)}` : undefined, borderRadius: 4}} />
              <div style={{position: 'absolute', left: x + 20, width: w - 50, textAlign: 'right', top: gy - s * 0.66, fontFamily: MONO, fontSize: s, fontWeight: 700, color: L > 0.5 ? C.text : CONC, whiteSpace: 'pre', textShadow: L ? `0 0 ${16 * L}px ${rgba(CONC, L)}` : undefined}}>{g.label}</div>
              {g.intake ? (
                <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
                  <path d={`M ${x + w + 6} ${gy - gh / 2 + 4} L ${x + w + 56} ${gy - gh / 2 - 12} L ${x + w + 56} ${gy + gh / 2 + 12} L ${x + w + 6} ${gy + gh / 2 - 4} Z`} fill={rgba(TYC, 0.14)} stroke={rgba(TYC, 0.85)} strokeWidth={3} />
                  <text x={x + w + 66} y={gy + s * 0.3} fill={TYC} fontFamily={MONO} fontWeight={700} fontSize={s * 0.82}>{g.intake}</text>
                </svg>
              ) : null}
            </div>
          );
        })}
      </div>
    );
  };

// ================================================================ flares and brackets
/** A raised exception: a red flare at (x, y), labelled with its name, with a short trail below. ink recolours it. */
export const Flare: React.FC<{x: number; y: number; label: string; o?: number; ink?: string; s?: number; trail?: number; scale?: number}> = ({x, y, label, o = 1, ink = ERRC, s = 28, trail = 1, scale = 1}) => {
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${scale})`, opacity: o, zIndex: 5}}>
      <div style={{position: 'absolute', left: '50%', top: '60%', width: 10, height: 110 * trail, transform: 'translateX(-50%)', borderRadius: 6, background: `linear-gradient(${rgba(ink, 0.7)}, ${rgba(ink, 0)})`}} />
      <div style={{position: 'relative', fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.bg, background: ink, padding: `${s * 0.18}px ${s * 0.5}px`, borderRadius: s, boxShadow: `0 0 ${s}px ${rgba(ink, 0.85)}, 0 0 ${s * 2}px ${rgba(ink, 0.4)}`, whiteSpace: 'pre'}}>
        <span style={{marginRight: s * 0.25}}>▲</span>{label}
      </div>
    </div>
  );
};
/** A handler drawn as a bracket arched over its expression, labelled with the names it catches.
    A flare rising from the expression meets the arch: catchP flashes it green; passP shows a flare passing through. */
export const Bracket: React.FC<{x: number; y: number; w: number; h: number; label: React.ReactNode; c?: string; catchP?: number; passP?: number; o?: number; s?: number}> = ({x, y, w, h, label, c = C.teal, catchP = 0, passP = 0, o = 1, s = 24}) => {
  const col = catchP > 0 ? C.green : c;
  const glow = catchP > 0 ? `drop-shadow(0 0 ${14 * catchP}px ${rgba(C.green, catchP)})` : undefined;
  const r = 18;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', filter: glow}}>
        <path d={`M ${x} ${y + h} L ${x} ${y + r} Q ${x} ${y} ${x + r} ${y} L ${x + w - r} ${y} Q ${x + w} ${y} ${x + w} ${y + r} L ${x + w} ${y + h}`} fill="none" stroke={col} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={passP > 0 ? '14 10' : undefined} />
      </svg>
      <div style={{position: 'absolute', left: x + 14, top: y - s * 1.9, fontFamily: MONO, fontSize: s, fontWeight: 700, color: col, background: rgba(C.bg, 0.9), border: `2px solid ${rgba(col, 0.8)}`, borderRadius: 10, padding: '2px 12px', whiteSpace: 'pre'}}>handle {label}</div>
    </div>
  );
};

// ================================================================ lockers
/** A reference cell as a numbered locker. open 0..1 swings its door; key, if given, hangs a name tag on it. */
export const Locker: React.FC<{x: number; y: number; n: string; content?: React.ReactNode; open?: number; key_?: string; keyO?: number; w?: number; h?: number; flash?: number; tag?: string; contentC?: string; o?: number}> =
  ({x, y, n, content, open = 0, key_, keyO = 1, w = 150, h = 200, flash = 0, tag, contentC = VALC, o = 1}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${rgba(C.slate, 0.6)}`, boxShadow: flash ? `0 0 ${36 * flash}px ${rgba(C.gold, 0.8 * flash)}` : '0 12px 28px rgba(0,0,0,0.5)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 10, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.dim}}>#{n}</div>
      {/* inside */}
      <div style={{position: 'absolute', left: 14, right: 14, top: 46, bottom: 16, borderRadius: 8, background: rgba('#000000', 0.35), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 44, fontWeight: 700, color: contentC, whiteSpace: 'pre'}}>{content}</div>
      {/* the door swings open from its left hinge */}
      <div style={{position: 'absolute', left: 14, right: 14, top: 46, bottom: 16, transformOrigin: 'left center', transform: `perspective(700px) rotateY(${-100 * open}deg)`, borderRadius: 8, background: `repeating-linear-gradient(180deg, ${C.panel2} 0 16px, ${rgba(C.slate, 0.22)} 16px 19px)`, border: `2px solid ${rgba(C.slate, 0.55)}`, opacity: open > 0.95 ? 0 : 1}}>
        <div style={{position: 'absolute', right: 10, top: '46%', width: 8, height: 26, borderRadius: 4, background: C.slate}} />
      </div>
      {tag ? <div style={{position: 'absolute', left: 0, right: 0, top: h + 8, textAlign: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 700, color: TYC}}>{tag}</div> : null}
      {key_ ? (
        <div style={{position: 'absolute', left: w / 2, top: -64, transform: 'translateX(-50%)', opacity: keyO, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, background: rgba(C.teal, 0.2), border: `2.5px solid ${C.teal}`, borderRadius: 18, padding: '0 16px'}}>{key_}</div>
          <div style={{width: 3, height: 18, background: C.teal}} />
        </div>
      ) : null}
    </div>
  );

// ================================================================ the interface panel
/** An abstract type's interface: a panel listing only what the client may use. */
export const IPanel: React.FC<{x: number; y: number; w: number; title: string; rows: {t: string; at?: string | number; d?: number}[]; s?: number; o?: number; children?: React.ReactNode; h?: number}> = ({x, y, w, title, rows, s = 28, o = 1, children, h}) => {
  const S = useS();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 18, background: `linear-gradient(180deg, #1d2750, #141b35)`, border: `3px solid ${rgba(C.slate, 0.7)}`, boxShadow: '0 18px 40px rgba(0,0,0,0.5)', opacity: o, overflow: 'hidden'}}>
      <div style={{padding: '10px 22px', background: rgba(C.slate, 0.18), borderBottom: `2px solid ${rgba(C.slate, 0.5)}`, fontFamily: MONO, fontSize: s * 0.9, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>
        <span style={{color: KWC}}>{title.split(' ')[0]}</span> {title.split(' ').slice(1).join(' ')}
        <span style={{float: 'right', fontFamily: FONT, fontSize: s * 0.62, letterSpacing: 2, color: C.dim, textTransform: 'uppercase', lineHeight: `${s * 1.3}px`}}>interface</span>
      </div>
      <div style={{padding: '12px 22px 16px', fontFamily: MONO, fontSize: s, lineHeight: 1.5, whiteSpace: 'pre'}}>
        {rows.map((r, i) => {
          const p = r.at === undefined ? 1 : S.ease(r.at, 10, r.d || 0);
          return <div key={i} style={{opacity: p, transform: `translateX(${(1 - p) * 20}px)`}}>{paintML(r.t)}</div>;
        })}
      </div>
      {children}
    </div>
  );
};

// ================================================================ the coil
/** A stream as a coil (illustration): a spiral with a function at its head; cells are drawn out to the right. */
export const Coil: React.FC<{x: number; y: number; r?: number; cells: {t: string; at: number; flash?: number}[]; cw?: number; label?: string; spin?: number; o?: number; s?: number}> = ({x, y, r = 80, cells, cw = 110, label, spin = 0, o = 1, s = 36}) => {
  const S = useS();
  const turns = 4.5, pts: string[] = [];
  for (let k = 0; k <= 180; k++) {
    const a = (k / 180) * turns * 2 * Math.PI + spin;
    const rr = r * (0.18 + 0.82 * (k / 180));
    pts.push(`${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`);
  }
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <polyline points={pts.join(' ')} fill="none" stroke={rgba(C.teal, 0.75)} strokeWidth={7} strokeLinecap="round" />
        <circle cx={x} cy={y} r={r + 8} fill="none" stroke={rgba(C.teal, 0.2)} strokeWidth={2} strokeDasharray="6 8" />
      </svg>
      <div style={{position: 'absolute', left: x - 42, top: y - 20, width: 84, textAlign: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.text, background: rgba(C.bg, 0.85), border: `2px solid ${C.teal}`, borderRadius: 10}}>fn()</div>
      {label ? <div style={{position: 'absolute', left: x - r, top: y + r + 18, width: 2 * r, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: TYC}}>{label}</div> : null}
      {cells.map((c, i) => {
        if (!S.on(c.at)) return null;
        const p = S.ease(c.at, 16);
        const tx = x + r + 40 + i * cw, ty = y;
        const cx = lerp(x + r * 0.6, tx, p), cy = ty;
        return (
          <div key={i} style={{position: 'absolute', left: cx, top: cy, transform: `translate(0, -50%) scale(${0.5 + 0.5 * p})`, width: cw - 14, height: cw - 14, borderRadius: 12, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${rgba(C.teal, 0.8)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: VALC, opacity: Math.min(1, p * 2), boxShadow: c.flash ? `0 0 ${30 * c.flash}px ${rgba(C.gold, c.flash)}` : undefined}}>{c.t}</div>
        );
      })}
    </div>
  );
};

/** A coloured line of code built from parts, for when one token needs its own ink. */
export const Ink: React.FC<{x: number; y: number; s?: number; parts: [string, string?][]; o?: number}> = ({x, y, s = 30, parts, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: s, fontWeight: 600, whiteSpace: 'pre', opacity: o}}>
    {parts.map(([t, c], i) => c ? <span key={i} style={{color: c, fontWeight: 800}}>{t}</span> : <span key={i}>{paintML(t)}</span>)}
  </div>
);

export {interpolate, CL, lerp, clamp01};
