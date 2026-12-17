// Up to Sixteen: this video's own pieces. Code-card geometry, small text helpers, and the workshop objects
// that come back as callbacks: the casting tray and its castings (S0), the endless trough (S2-4, S4-2, S10-1),
// the comb (S3-2, S4-3, S12-1), the type mould (S2-1, S12-1), the pattern roller's printed road (S7-1, S7-3)
// and the shadow board (S11-1, S12-1). Everything here is flat line art in slate with role colours.
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, rnd, CL, interpolate} from './kit';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

// ---------------------------------------------------------------- code-card geometry (CodeCard, no title)
/** Top of line i (0-based) in a CodeCard at y with font size s. */
export const ly = (y: number, s: number, i: number) => y + 2 + s * 0.5 + i * s * 1.45;
/** Left of column c in a CodeCard at x with font size s (gutter on by default). */
export const lx = (x: number, s: number, c: number, gut = true) => x + 2 + (gut ? 1.1 : 0.8) * s + c * 0.6 * s;
/** Height of a CodeCard with n lines. */
export const ch = (s: number, n: number) => 4 + s + n * s * 1.45;

// ---------------------------------------------------------------- text
/** A positioned line of text that springs in on a key and can fade out. */
export const Tx: React.FC<{at?: K; d?: number; out?: K; x: number; y: number; w?: number; s?: number; c?: string; wt?: number; mono?: boolean; center?: boolean; from?: any; dim?: K; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({at = 0, d = 0, out, x, y, w, s = 30, c = C.text, wt = 600, mono, center, from = 'up', dim, style, children}) => (
    <In at={at} d={d} out={out} x={x} y={y} w={w} from={from} dim={dim}>
      <T s={s} w={wt} c={c} mono={mono} center={center} style={{whiteSpace: w ? undefined : 'nowrap', ...style}}>{children}</T>
    </In>
  );

/** A caption in a soft box with a coloured left rule. */
export const Cap: React.FC<{at?: K; d?: number; out?: K; x: number; y: number; w?: number; c?: string; s?: number; dim?: K; children?: React.ReactNode}> =
  ({at = 0, d = 0, out, x, y, w, c = C.gold, s = 30, dim, children}) => (
    <In at={at} d={d} out={out} x={x} y={y} w={w} dim={dim}>
      <div style={{display: 'inline-block', boxSizing: 'border-box', maxWidth: w, background: rgba(c, 0.1), borderLeft: `6px solid ${c}`, borderRadius: 10, padding: '10px 20px', fontFamily: FONT, fontSize: s, fontWeight: 650, color: C.text, lineHeight: 1.25}}>{children}</div>
    </In>
  );

/** Inline mono, in a colour. */
export const mo = (t: React.ReactNode, c: string = C.text) => <span style={{fontFamily: MONO, color: c, fontSize: '0.92em'}}>{t}</span>;

/** A strike-through line drawn across a box, on a key. */
export const Strike: React.FC<{at: K; x: number; y: number; w: number; c?: string; t?: number}> = ({at, x, y, w, c = C.red, t = 4}) => {
  const S = useS();
  const p = S.ease(at, 10);
  if (p <= 0) return null;
  return <div style={{position: 'absolute', left: x, top: y - t / 2, width: w * p, height: t, borderRadius: t, background: c}} />;
};

/** Wraps children so they can be moved, scaled and faded as one (absolute children keep frame coordinates). */
export const Move: React.FC<{dx?: number; dy?: number; sc?: number; o?: number; ox?: number; oy?: number; children?: React.ReactNode}> = ({dx = 0, dy = 0, sc = 1, o = 1, ox = 0, oy = 0, children}) => (
  o <= 0.001 ? null : <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${dx}px, ${dy}px) scale(${sc})`, transformOrigin: `${ox}px ${oy}px`, opacity: o}}>{children}</div>
);

/** A small odometer digit pair that rolls from one number to another on a key. */
export const Odo: React.FC<{at: K; x: number; y: number; s: number; from: string; to: string; c?: string; h: number}> = ({at, x, y, s, from, to, c = C.gold, h}) => {
  const S = useS();
  const p = S.ease(at, 16);
  return (
    <div style={{position: 'absolute', left: x, top: y, height: h, width: from.length * 0.6 * s + 4, overflow: 'hidden', background: rgba(c, 0.16), borderRadius: 4}}>
      {[from, to].map((t, i) => (
        <div key={i} style={{position: 'absolute', left: 2, top: (i - p) * h, height: h, lineHeight: `${h}px`, fontFamily: MONO, fontSize: s, fontWeight: 800, color: c}}>{t}</div>
      ))}
    </div>
  );
};

// ---------------------------------------------------------------- castings (S0-1, S0-2, S10-3)
/** A seeded true/false pattern for a casting of length L (seeded by its length, not by the frame). */
export const pat = (L: number) => Array.from({length: L}, (_, i) => rnd(`cast${L}-${i}`) > 0.5);

/** A row of cells. letters: per-cell text (or null). fill: lilac fill 0..1. */
export const Cells: React.FC<{x: number; y: number; n: number; s?: number; gap?: number; letters?: (string | null)[]; c?: string; fill?: number; red?: number[]; dimFrom?: number; ls?: number}> =
  ({x, y, n, s = 40, gap = 4, letters = [], c = C.violet, fill = 1, red = [], dimFrom = 999, ls}) => (
    <>
      {Array.from({length: n}, (_, i) => {
        const isRed = red.includes(i);
        const col = isRed ? C.red : i >= dimFrom ? C.slate : c;
        return (
          <div key={i} style={{position: 'absolute', left: x + i * (s + gap), top: y, width: s, height: s, boxSizing: 'border-box', borderRadius: s * 0.16,
            border: `2.5px solid ${rgba(col, i >= dimFrom ? 0.35 : 0.9)}`, background: rgba(col, (i >= dimFrom ? 0.04 : 0.32) * fill),
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: ls || s * 0.62, color: isRed ? C.red : C.text}}>
            {letters[i] ?? ''}
          </div>
        );
      })}
    </>
  );

/**
 * The casting tray (illustration): an open tray of n cells with a gold stop block after cell `stop`
 * (fractional while it slides). pour: lilac poured from the left up to the block, 0..1. faint: outline only.
 */
export const Tray: React.FC<{x: number; y: number; n?: number; s?: number; gap?: number; stop: number; pour?: number; faint?: number}> = ({x, y, n = 20, s = 48, gap = 4, stop, pour = 0, faint = 0}) => {
  const step = s + gap;
  const W = n * step + 16;
  const bx = x + 8 + stop * step - gap / 2;
  const o = 1 - 0.75 * faint;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <div style={{position: 'absolute', left: x, top: y, width: W, height: s + 20, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${C.slate}`, borderTop: 'none', background: rgba(C.slate, 0.06 * (1 - faint))}} />
      {Array.from({length: n}, (_, i) => (
        <div key={i} style={{position: 'absolute', left: x + 8 + i * step, top: y + 6, width: s, height: s, boxSizing: 'border-box', borderRadius: 6, border: `2px solid ${rgba(C.slate, i < stop ? 0.55 : 0.25)}`}} />
      ))}
      {pour > 0 ? <div style={{position: 'absolute', left: x + 8, top: y + 6, width: Math.max(0, (bx - x - 8 - 3) * pour), height: s, borderRadius: 6, background: rgba(C.violet, 0.55 * (1 - faint))}} /> : null}
      <div style={{position: 'absolute', left: bx - 7, top: y - 14, width: 14, height: s + 34, borderRadius: 4, background: faint > 0.5 ? 'transparent' : C.gold, border: `2px solid ${C.gold}`, boxShadow: faint > 0.5 ? undefined : `0 0 14px ${rgba(C.gold, 0.5)}`}} />
    </div>
  );
};

// ---------------------------------------------------------------- the endless trough (S2-4, S4-2, S10-1)
/** A trough of cells running off the right edge (no end wall). pan scrolls it; pour is a thin lilac floor line (px long). */
export const Trough: React.FC<{x: number; y: number; w?: number; s?: number; pan?: number; pour?: number; stopAt?: number; stopDash?: boolean; stopO?: number; dark?: number; darkFrom?: number; cellC?: string}> =
  ({x, y, w = 1920 - x, s = 64, pan = 0, pour = 0, stopAt, stopDash = true, stopO = 1, dark = 0, darkFrom = 0, cellC = C.slate}) => {
    const step = s + 6;
    const n = Math.ceil((w + pan) / step) + 2;
    return (
      <div style={{position: 'absolute', left: x, top: y - 20, width: w, height: s + 50, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: -pan, top: 20, width: n * step + 40, height: s + 16}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: n * step + 40, height: s + 14, borderLeft: `4px solid ${C.slate}`, borderBottom: `4px solid ${C.slate}`, borderRadius: '0 0 0 12px', boxSizing: 'border-box'}} />
          {Array.from({length: n}, (_, i) => (
            <div key={i} style={{position: 'absolute', left: 8 + i * step, top: 4, width: s, height: s, boxSizing: 'border-box', borderRadius: 8, border: `2px solid ${rgba(cellC, 0.5)}`,
              background: dark > 0 && i >= darkFrom ? rgba('#000000', 0.45 * dark) : undefined}} />
          ))}
          {pour > 0 ? <div style={{position: 'absolute', left: 6, top: s + 2, width: pour, height: 6, borderRadius: 3, background: rgba(C.violet, 0.85)}} /> : null}
          {stopAt !== undefined && stopO > 0 ? (
            <div style={{position: 'absolute', left: 8 + stopAt * step - 3 - 9, top: -14, width: 18, height: s + 30, borderRadius: 4, boxSizing: 'border-box', opacity: stopO,
              border: `3px ${stopDash ? 'dashed' : 'solid'} ${C.gold}`, background: stopDash ? 'transparent' : C.gold}} />
          ) : null}
        </div>
      </div>
    );
  };

// ---------------------------------------------------------------- the comb (S3-2, S4-3, S12-1)
/** A board of numbered fingers; odd ones can be routed out (cut 0..1, sweeping left to right). */
export const Comb: React.FC<{x: number; y: number; labels: (string | null)[]; fw?: number; fh?: number; gap?: number; cut?: number; isOdd?: (i: number) => boolean; c?: string; ls?: number; lit?: number[]}> =
  ({x, y, labels, fw = 46, fh = 110, gap = 6, cut = 0, isOdd = i => i % 2 === 1, c = C.violet, ls = 22, lit = []}) => {
    const n = labels.length;
    return (
      <>
        <div style={{position: 'absolute', left: x - 8, top: y + fh - 6, width: n * (fw + gap) + 10, height: 22, borderRadius: 6, background: rgba(c, 0.35), border: `2px solid ${rgba(c, 0.8)}`}} />
        {labels.map((l, i) => {
          const gone = isOdd(i) && l !== null ? clamp01((cut * (n + 2) - i)) : 0;
          if (l === null) return <div key={i} style={{position: 'absolute', left: x + i * (fw + gap), top: y + fh * 0.4, width: fw, textAlign: 'center', fontFamily: MONO, fontSize: 28, color: C.dim}}>…</div>;
          return (
            <div key={i} style={{position: 'absolute', left: x + i * (fw + gap), top: y + gone * fh, width: fw, height: fh * (1 - gone), boxSizing: 'border-box', borderRadius: '8px 8px 0 0', overflow: 'hidden',
              background: lit.includes(i) ? rgba(C.text, 0.25) : rgba(c, 0.42), border: `2px solid ${lit.includes(i) ? C.text : rgba(c, 0.9)}`, opacity: 1 - gone * 0.6}}>
              <div style={{position: 'absolute', left: 0, right: 0, top: 6, textAlign: 'center', fontFamily: MONO, fontSize: ls, fontWeight: 700, color: C.text}}>{l}</div>
            </div>
          );
        })}
      </>
    );
  };

// ---------------------------------------------------------------- the type mould (S2-1, S12-1)
/** An open mould (cavity) with a label; fill 0..1 is lilac rising from the bottom. */
export const Mould: React.FC<{x: number; y: number; w: number; h: number; fill?: number; label?: React.ReactNode; c?: string; ls?: number; shade?: number}> = ({x, y, w, h, fill = 0, label, c = C.violet, ls = 30, shade = 0.6}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: `linear-gradient(180deg, #4a5160, #353b47)`, border: `3px solid ${C.slate}`}} />
    <div style={{position: 'absolute', left: w * 0.12, right: w * 0.12, top: h * 0.14, bottom: h * 0.14, borderRadius: 10, background: '#101217', border: `2px solid ${rgba(C.slate, 0.7)}`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${fill * 100}%`, background: rgba(c, shade)}} />
      {label ? <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: ls, color: C.text}}>{label}</div> : null}
    </div>
  </div>
);

// ---------------------------------------------------------------- the pattern roller and its road (S7-1, S7-3)
/** One printed lap of the loop body on the paper strip. */
export const Print: React.FC<{x: number; y: number; w: number; h: number; t: React.ReactNode; c?: string; o?: number; dash?: boolean; sub?: React.ReactNode}> = ({x, y, w, h, t, c = C.blue, o = 1, dash, sub}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 10, opacity: o,
    border: `3px ${dash ? 'dashed' : 'solid'} ${rgba(c, dash ? 0.6 : 0.85)}`, background: dash ? 'transparent' : rgba(c, 0.14), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: dash ? '#6b7180' : '#1f2a44'}}>{t}</div>
    {sub ? <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: c === C.blue ? '#3d7fe0' : c === C.green ? '#2fa86a' : c, marginTop: 4}}>{sub}</div> : null}
  </div>
);

/** The roller: a cylinder seen side-on, its face carved with the loop body, turning by `turn` (laps). */
export const Roller: React.FC<{x: number; y: number; r?: number; len?: number; turn?: number; label?: string}> = ({x, y, r = 70, len = 190, turn = 0, label = '{ body }'}) => {
  const ph = (turn % 1);
  return (
    <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r}}>
      {/* the handle */}
      <div style={{position: 'absolute', left: r - 5, top: -70, width: 10, height: 80, background: C.slate, borderRadius: 4}} />
      <div style={{position: 'absolute', left: r - 40, top: -84, width: 80, height: 22, background: C.slate, borderRadius: 11}} />
      <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #5a6272, #2f343f)', border: `4px solid ${C.slate}`, overflow: 'hidden'}}>
        {[0, 1, 2, 3].map(i => {
          const a = (ph + i / 4) * Math.PI * 2;
          return <div key={i} style={{position: 'absolute', left: r - 3 + Math.cos(a) * r * 0.7, top: r - 3 + Math.sin(a) * r * 0.7, width: 6, height: 6, borderRadius: 3, background: C.blue}} />;
        })}
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 22, color: C.text, transform: `rotate(${ph * 360}deg)`}}>{label}</div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- the shadow board (S11-1, S12-1)
/** A pegboard: slate board with a peg-hole grid. */
export const Pegboard: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, borderRadius: 16, background: '#2a2f39', border: `3px solid ${C.slate}`,
    backgroundImage: `radial-gradient(${rgba('#000000', 0.55)} 3.5px, transparent 4.5px)`, backgroundSize: '34px 34px', backgroundPosition: '17px 17px'}} />
);

/** A painted outline on the shadow board for one tool (here: a function under contract), with a hook. */
export const Outline: React.FC<{x: number; y: number; w: number; h: number; label: string; c?: string; glow?: number; ls?: number}> = ({x, y, w, h, label, c = C.text, glow = 0, ls = 24}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 14, border: `3px dashed ${glow > 0 ? C.amber : rgba(c, 0.75)}`, background: rgba(C.amber, 0.18 * glow), boxShadow: glow > 0 ? `0 0 ${24 * glow}px ${rgba(C.amber, 0.6 * glow)}` : undefined}} />
    <div style={{position: 'absolute', left: w / 2 - 9, top: -9, width: 18, height: 18, borderRadius: 9, background: C.slate, border: `3px solid #15171c`}} />
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 8, textAlign: 'center', fontFamily: MONO, fontSize: ls, fontWeight: 700, color: glow > 0.3 ? C.amber : C.dim}}>{label}</div>
  </div>
);

/** A teal harness tag hanging on a hook. */
export const HTag: React.FC<{x: number; y: number; t: string; s?: number; o?: number; drop?: number}> = ({x, y, t, s = 24, o = 1, drop = 0}) => (
  <div style={{position: 'absolute', left: x, top: y - (1 - drop) * 40, opacity: o * drop, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
    <div style={{width: 3, height: 26, background: C.teal}} />
    <div style={{padding: '6px 14px', borderRadius: 10, background: rgba(C.teal, 0.2), border: `2.5px solid ${C.teal}`, fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{t}</div>
  </div>
);

export {interpolate, CL};

// ---------------------------------------------------------------- the running example's code (S0, S7-3, S10)
export const BAD_REV = [
  'fn bad_reverse_vector<T: Default>(mut input: Vec<T>) -> Vec<T> {',
  '    let mut reversed = vec![];',
  '    for i in 0..input.len() {',
  '        if i < 16 {',
  '            reversed.push(input.pop().unwrap());',
  '        } else {',
  '            reversed.push(T::default())',
  '        }',
  '    }',
  '    reversed',
  '}',
];
export const GOOD_REV = [
  'fn reverse_vector<T>(mut input: Vec<T>) -> Vec<T> {',
  '    let mut reversed = vec![];',
  '    for _ in 0..input.len() {',
  '        reversed.push(input.pop().unwrap());',
  '    }',
  '    reversed',
  '}',
];
export const REV_HARNESS = [
  '#[kani::proof]',
  '#[kani::unwind(17)]',
  'fn check_reverse_is_its_own_inverse() {',
  '    let input: Vec<bool> = kani::bounded_any::<_, 16>();',
  '    let double_reversed = bad_reverse_vector(bad_reverse_vector(input.clone()));',
  '    for i in 0..input.len() {',
  '        assert_eq!(input[i], double_reversed[i])',
  '    }',
  '}',
];
