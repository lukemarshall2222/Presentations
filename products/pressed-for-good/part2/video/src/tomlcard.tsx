// TomlCard: a Cargo.toml card with RustCard's look, geometry and props, so rustGeom works on it.
// Tables teal, keys cream, strings and numbers gold, comments dim. PaintCard is the same card with any line painter.
// Shared by both videos of this folder; copy unchanged. Depends only on ./kit, ./palette and ./rustkit.
import React from 'react';
import {C, MONO, rgba, useS} from './kit';
import {R, monoStack} from './palette';
import {ADV, LH, RustCardProps} from './rustkit';

const PAD_X = 32, PAD_Y = 22, TAB_H = 46; // rustkit's own values
const CREAM = '#f3e6c8';
const linesOf = (code: string) => code.replace(/^\n/, '').replace(/\n\s*$/, '').split('\n');

/** Colour one line of TOML. */
export function paintToml(line: string): React.ReactNode[] {
  const span = (t: string, c: string, k: number, it?: boolean) => t ? <span key={k} style={{color: c, fontStyle: it ? 'italic' : undefined}}>{t}</span> : null;
  const com = /^([^"#]*(?:"[^"]*"[^"#]*)*)(#.*)$/.exec(line);
  const main = com ? com[1] : line, tail = com ? span(com[2], R.comment, 99, true) : null;
  const tb = /^(\s*)(\[+)([^\]]*)(\]*)(.*)$/.exec(main);
  if (tb) return [tb[1], span(tb[2] + tb[3] + tb[4], C.teal, 1), span(tb[5], R.punct, 2), tail];
  // values: strings and numbers gold; bare words before an = (inline tables too) cream
  const val = (t: string, from: number) => {
    const out: React.ReactNode[] = []; let k = from;
    for (const m of t.matchAll(/("[^"]*"?)|([A-Za-z_][\w-]*)(?=\s*=)|(\b(?:true|false)\b|\b\d[\w.]*)|(\s+)|([A-Za-z_][\w-]*)|(.)/g))
      out.push(m[4] ? m[4] : span(m[0], m[1] || m[3] ? R.val : m[2] || m[5] ? CREAM : R.punct, k++));
    return out;
  };
  return [...val(main, 3), tail];
}

/** RustCard with any line painter: same props, same geometry. */
export const PaintCard: React.FC<RustCardProps & {paint: (line: string, i: number) => React.ReactNode}> = ({paint, code, x, y, w, s = 30, at = 0, d = 0, out, title, type, typeDur = 40, lineAt, hl = [], dimLines = [], border = C.violet, style, children}) => {
  const S = useS();
  const L = linesOf(code);
  if (S.f < S.at(at, d)) return null;
  const sp = S.sp(at, d);
  const o = out === undefined ? 1 : 1 - S.lin(out, 8);
  const longest = Math.max(...L.map(l => l.length));
  const W = w ?? Math.round(longest * s * ADV + 2 * PAD_X + 8);
  const head = title ? TAB_H : 0;
  const H = head + 2 * PAD_Y + L.length * s * LH;
  // typing: reveal characters across the whole card
  const total = L.reduce((a, l) => a + l.length, 0);
  const shown = type === undefined ? Infinity : Math.floor(total * S.lin(type, typeDur));
  let used = 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: H, opacity: Math.min(1, sp * 1.6) * o, transform: `translateY(${(1 - sp) * 30}px)`, ...style}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: R.code, border: `2px solid ${rgba(border, 0.45)}`, borderTop: `5px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
      {title ? <div style={{position: 'absolute', left: PAD_X, top: 10, fontFamily: MONO, fontSize: 22, color: C.dim}}>{title}</div> : null}
      {hl.map((h, k) => {
        if (!S.on(h.at, h.d ?? 0)) return null;
        const p = S.ease(h.at, 10, h.d ?? 0) * (h.out === undefined ? 1 : 1 - S.lin(h.out, 8));
        const col = h.color ?? C.gold;
        const x0 = h.from === undefined ? 10 : PAD_X + h.from * s * ADV - 6;
        const x1 = h.to === undefined ? W - 10 : PAD_X + h.to * s * ADV + 6;
        return <div key={k} style={{position: 'absolute', left: x0, top: head + PAD_Y + h.line * s * LH, width: (x1 - x0) * p, height: s * LH, background: rgba(col, 0.16), opacity: h.out === undefined ? 1 : 1 - S.lin(h.out, 8), borderLeft: h.from === undefined ? `5px solid ${col}` : undefined, borderRadius: 6}} />;
      })}
      {L.map((l, i) => {
        const la = lineAt?.[i];
        if (la !== undefined && !S.on(la)) { used += l.length; return null; }
        const lp = la === undefined ? 1 : S.sp(la);
        const dimmed = dimLines.some(dl => dl.lines.includes(i) && S.on(dl.at));
        const dimP = dimLines.reduce((a, dl) => dl.lines.includes(i) ? Math.max(a, S.lin(dl.at, 10)) : a, 0);
        const n = Math.max(0, Math.min(l.length, shown - used)); used += l.length;
        const txt = type === undefined ? l : l.slice(0, n);
        return (
          <div key={i} style={{position: 'absolute', left: PAD_X, top: head + PAD_Y + i * s * LH, height: s * LH, lineHeight: `${s * LH}px`, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', color: R.ident,
            opacity: Math.min(1, lp * 1.5) * (dimmed ? 1 - 0.7 * dimP : 1), transform: la === undefined ? undefined : `translateX(${(1 - lp) * -26}px)`}}>
            {paint(txt, i)}
          </div>
        );
      })}
      {children}
    </div>
  );
};

/** A Cargo.toml card. The file tab says Cargo.toml unless title is given ('' for no tab). */
export const TomlCard: React.FC<RustCardProps> = ({title = 'Cargo.toml', border = C.teal, ...p}) => <PaintCard {...p} title={title} border={border} paint={paintToml} />;
