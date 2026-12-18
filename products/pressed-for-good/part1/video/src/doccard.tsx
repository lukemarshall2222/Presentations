// Code with documentation comments in cream (RustCard draws every comment dim), and the sleeve's printed back.
import React from 'react';
import {C, FONT, rgba, useS} from './kit';
import {R} from './palette';
import {paintRust, RustCardProps, rustGeom} from './rustkit';
import {PaintCard} from './tomlcard';
import {DOC, INK, PAPER, isDoc, lerp, mono, smooth, clamp01} from './world';

export const paintDoc = (line: string): React.ReactNode => {
  const m = /^(\s*)(\/\/[\/!])(.*)$/.exec(line);
  return m ? <>{m[1]}<span style={{color: '#c3ae78'}}>{m[2]}</span><span style={{color: DOC}}>{m[3]}</span></> : paintRust(line);
};
/** A Rust card whose documentation comments are cream. paint can replace single lines (return undefined to keep the normal colours). */
export const DocCard: React.FC<RustCardProps & {own?: (line: string, i: number) => React.ReactNode | undefined}> = ({own, ...p}) => <PaintCard {...p} paint={(l, i) => own?.(l, i) ?? paintDoc(l)} />;

/** One documentation comment, set on paper. Each line of the comment keeps its height (lh); the marks turn into what they mean:
    fall 0..1 the slashes drop off, head 0..1 "# Examples" becomes a heading, code 0..1 the backtick lines become a shaded block. */
export const PrintedDoc: React.FC<{lines: string[]; lh: number; s: number; w: number; fall?: number; head?: number; code?: number; show?: number; on?: (number | undefined)[]; bg?: string}> = ({lines, lh, s, w, fall = 1, head = 1, code = 1, show = 1, on = [], bg = '#d6c9a6'}) => {
  const t0 = lines.findIndex(l => l.includes('```')), t1 = lines.length - 1 - [...lines].reverse().findIndex(l => l.includes('```'));
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: w, height: lines.length * lh}}>
      <div style={{position: 'absolute', left: -14, top: (t0 + 1) * lh - 14, width: w + 28, height: (t1 - t0 - 1) * lh + 28, background: bg, borderRadius: 8, opacity: code}} />
      {lines.map((l, i) => {
        const m = /^(\/\/\/) ?(.*)$/.exec(l); if (!m) return null;
        const body = m[2], isH = body.startsWith('# '), isT = body.startsWith('```'), inC = i > t0 && i < t1;
        const sl = clamp01(fall * 1.8 - i * 0.08), a = clamp01(show * lines.length * 0.35 + show * 2 - i * 0.3), e = smooth(sl);
        const left = lerp(4 * s * 0.6, 0, e), hi = on[i] ?? 0;
        const size = isH ? lerp(s, s * 1.75, head) : inC ? s : lerp(s, s * 1.22, e);
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: i * lh, height: lh, lineHeight: `${lh}px`, whiteSpace: 'pre', color: INK, opacity: a}}>
            {hi > 0 ? <div style={{position: 'absolute', left: -8, top: 2, width: (w + 10) * hi, height: lh - 4, background: rgba('#e6ac3f', 0.5), borderRadius: 5}} /> : null}
            {e < 1 ? <span style={{position: 'absolute', left: 0, top: e * 46, fontFamily: mono, fontSize: s, color: '#8a7a55', opacity: 1 - e, transform: `rotate(${e * 35 * (i % 2 ? 1 : -1)}deg)`}}>///</span> : null}
            <span style={{position: 'absolute', left, top: 0, fontSize: size, fontFamily: isT || inC || (isH ? head < 0.5 : e < 0.5) ? mono : FONT, fontWeight: isH ? lerp(500, 800, head) : 500, opacity: isT ? 1 - code : 1}}>
              {isH ? <><span style={{fontFamily: mono, display: 'inline-block', width: lerp(s * 1.2, 0, head), overflow: 'hidden', opacity: 1 - head, verticalAlign: 'top', height: lh}}># </span>{body.slice(2)}</> : body}</span>
          </div>
        );
      })}
    </div>
  );
};
void C; void R; void PAPER; void rustGeom; void useS; void isDoc;
