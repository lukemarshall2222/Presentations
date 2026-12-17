// Part 3 additions to the series kit: decorated listings and name chips.
//   NameChip     a name as a chip: hollow gold for a BOUND name (m1, s1: a placeholder), solid blue for a structure
//                name (n1), solid teal for a type name (t1, int, unit…). The recurring element of Part 3.
//   DecoListing  an SML card whose subscripts (written _{…} in code.ts) are set as name chips after the identifier.
//                Absolutely laid out, so decoGeom gives every chip's and every column's position for overlays.
//   chipKind     which kind a name is.
import React from 'react';
import {C, MONO, rgba} from './kit';
import {paintSml} from './motifs';

export type ChipKind = 'bound' | 'str' | 'type' | 'plain' | 'tv';
export const chipKind = (n: string): ChipKind =>
  /^[ms]\d+$/.test(n) ? 'bound' : /^n\d+$/.test(n) ? 'str' : /^(t\d+|int|bool|unit|string|real)$/.test(n) ? 'type' : n.startsWith("'") ? 'tv' : 'plain';
export const chipColor = (k: ChipKind) => (k === 'bound' ? C.gold : k === 'str' ? C.blue : k === 'type' ? C.teal : k === 'tv' ? C.gold : C.slate);

/** A name chip centred at (x, y). s is the chip's text size. */
export const NameChip: React.FC<{x: number; y: number; name: string; kind?: ChipKind; s?: number; o?: number; scale?: number; glow?: string; style?: React.CSSProperties}> =
  ({x, y, name, kind, s = 26, o = 1, scale = 1, glow, style}) => {
    const k = kind ?? chipKind(name);
    const c = chipColor(k);
    const hollow = k === 'bound';
    const w = name.length * 0.6 * s + 0.9 * s, h = s * 1.3;
    return (
      <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, boxSizing: 'border-box', borderRadius: h / 2,
        border: `${Math.max(2, s * 0.09)}px ${hollow ? 'dashed' : 'solid'} ${c}`, background: hollow ? rgba(C.bg, 0.92) : c,
        color: hollow ? c : C.bg, fontFamily: MONO, fontSize: s, fontWeight: 700, lineHeight: `${h - 2 * Math.max(2, s * 0.09)}px`, textAlign: 'center', whiteSpace: 'pre',
        opacity: o, transform: `scale(${scale})`, boxShadow: glow ? `0 0 ${s}px ${rgba(glow, 0.8)}` : undefined, ...style}}>{name}</div>
    );
  };
/** Width of a NameChip of size s. */
export const chipW = (name: string, s: number) => name.length * 0.6 * s + 0.9 * s;

// ------------------------------------------------------------------ layout
type Tok = {t: string; x: number; w: number; name?: ChipKind; j: number};
type Seg = {type: 'text'; text: string; col0: number; x: number} | {type: 'sub'; k: number; raw: string; x: number; w: number; toks: Tok[]};
export type DecoLine = {segs: Seg[]; text: string};
const subTokens = (raw: string, s: number, x0: number, wide: Record<string, string> = {}): {toks: Tok[]; w: number} => {
  const ss = 0.7 * s, cw = 0.6 * ss;
  const parts = raw.match(/'?[A-Za-z][A-Za-z0-9]*|→|[(),]|\s+/g) || [];
  let x = x0 + 0.08 * s, j = 0;
  const toks: Tok[] = [];
  for (const p of parts) {
    const kind = /^'?[A-Za-z]/.test(p) && !['list', 'ref'].includes(p) ? chipKind(p) : undefined;
    const pill = kind && kind !== 'tv' && kind !== 'plain';
    const w = pill ? chipW(wide[p] && wide[p].length > p.length ? wide[p] : p, ss) : p.length * cw;
    toks.push({t: p, x, w, name: kind, j: j++});
    x += w + (pill ? 0.04 * s : 0);
  }
  return {toks, w: x - x0 + 0.08 * s};
};
export const layoutDeco = (code: string, s: number, wide?: Record<string, string>): DecoLine[] => {
  let k = 0;
  return code.split('\n').map(ln => {
    const segs: Seg[] = [];
    let x = 0, col = 0, text = '';
    for (const part of ln.split(/(_\{[^}]*\})/)) {
      if (!part) continue;
      const m = /^_\{([^}]*)\}$/.exec(part);
      if (m) { const {toks, w} = subTokens(m[1], s, x, wide); segs.push({type: 'sub', k: k++, raw: m[1], x, w, toks}); x += w; }
      else { segs.push({type: 'text', text: part, col0: col, x}); x += part.length * 0.6 * s; col += part.length; text += part; }
    }
    return {segs, text};
  });
};
export type ChipGeo = {k: number; j: number; name: string; line: number; cx: number; cy: number; w: number};
/** Geometry of a DecoListing placed at (x, y) with size s: chip centres, the x of a plain-text column, line centres. */
export const decoGeom = (code: string, x: number, y: number, s: number, wide?: Record<string, string>) => {
  const lines = layoutDeco(code, s, wide);
  const ox = x + 2 + s * 0.9, oy = y + 2 + s * 0.5, LH = s * 1.42;
  const chips: ChipGeo[] = [];
  lines.forEach((l, i) => l.segs.forEach(sg => {
    if (sg.type === 'sub') sg.toks.forEach(t => { if (t.name && t.name !== 'tv' && t.name !== 'plain') chips.push({k: sg.k, j: t.j, name: t.t, line: i, cx: ox + t.x + t.w / 2, cy: oy + i * LH + subTop(s) + 0.7 * s * 0.65, w: t.w}); });
  }));
  /** x of plain-text column c (0-based) of line i. */
  const col = (i: number, c: number) => {
    let xx = 0;
    for (const sg of lines[i].segs) {
      if (sg.type === 'text') { if (c <= sg.col0 + sg.text.length) return ox + sg.x + (c - sg.col0) * 0.6 * s; xx = sg.x + sg.text.length * 0.6 * s; }
      else xx = sg.x + sg.w;
    }
    return ox + xx;
  };
  const lineMid = (i: number) => oy + i * LH + LH / 2;
  const width = Math.max(...lines.map(l => { const last = l.segs[l.segs.length - 1]; return !last ? 0 : last.type === 'text' ? last.x + last.text.length * 0.6 * s : last.x + last.w; }));
  const chip = (k: number, j?: number) => chips.find(c => c.k === k && (j === undefined || c.j === j))!;
  const chipNamed = (name: string, nth = 0) => chips.filter(c => c.name === name)[nth];
  return {chips, col, lineMid, lines, ox, oy, LH, width: width + 2 * (s * 0.9) + 4, height: lines.length * LH + s + 4, chip, chipNamed};
};
const subTop = (s: number) => 0.5 * s;

export type ChipOv = {label?: string; kind?: ChipKind; o?: number; glow?: string; scale?: number; node?: React.ReactNode};
/** A decorated SML listing. chip(k, j, name) may override any chip; subO(k) fades a whole subscript (k counts subscripts
    in reading order); hide lists plain-text column ranges to blank (for an overlay to take their place); lineO dims lines. */
export const DecoListing: React.FC<{x: number; y: number; w?: number; s?: number; code: string; o?: number; color?: string;
  chip?: (k: number, j: number, name: string) => ChipOv | undefined; subO?: (k: number) => number; hide?: {line: number; a: number; b: number}[];
  lineO?: (i: number) => number; lineBg?: (i: number) => string | undefined; card?: boolean; wide?: Record<string, string>; children?: React.ReactNode}> =
  ({x, y, w, s = 26, code, o = 1, color = C.slate, chip, subO, hide = [], lineO, lineBg, card = true, wide, children}) => {
    const g = decoGeom(code, x, y, s, wide);
    const ss = 0.7 * s, LH = s * 1.42;
    const textSpan = (i: number, sg: Extract<Seg, {type: 'text'}>, key: string) => {
      // split around hidden column ranges
      const hs = hide.filter(h => h.line === i);
      if (!hs.length) return <span key={key} style={{position: 'absolute', left: sg.x}}>{paintSml(sg.text)}</span>;
      const out: React.ReactNode[] = [];
      let c = 0;
      const cuts = new Set<number>([0, sg.text.length]);
      hs.forEach(h => { [h.a - sg.col0, h.b - sg.col0].forEach(v => { if (v > 0 && v < sg.text.length) cuts.add(v); }); });
      const pts = [...cuts].sort((a, b) => a - b);
      for (let q = 0; q < pts.length - 1; q++) {
        const a = pts[q], b = pts[q + 1];
        const hidden = hs.some(h => sg.col0 + a >= h.a && sg.col0 + b <= h.b);
        out.push(<span key={key + q} style={{position: 'absolute', left: sg.x + a * 0.6 * s, opacity: hidden ? 0 : 1}}>{paintSml(sg.text.slice(a, b))}</span>);
        c = b;
      }
      void c;
      return out;
    };
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w ?? g.width, height: g.height, opacity: o, boxSizing: 'border-box',
        borderRadius: 18, background: card ? '#0d1328' : undefined, border: card ? `2px solid ${rgba(color, 0.45)}` : undefined, boxShadow: card ? '0 18px 44px rgba(0,0,0,0.45)' : undefined}}>
        {g.lines.map((l, i) => (
          <div key={i} style={{position: 'absolute', left: 2 + s * 0.9 - 2, top: 2 + s * 0.5 - 2 + i * LH, height: LH, width: (w ?? g.width) - 2 * s * 0.9, fontFamily: MONO, fontSize: s, lineHeight: `${LH}px`, whiteSpace: 'pre', color: C.text, opacity: lineO ? lineO(i) : 1}}>
            {lineBg && lineBg(i) ? <div style={{position: 'absolute', left: -s * 0.5, right: -s * 0.5, top: 0, bottom: 0, background: lineBg(i), borderRadius: 8}} /> : null}
            {l.segs.map((sg, q) => sg.type === 'text' ? textSpan(i, sg, `${i}-${q}`) : (
              <span key={`${i}-${q}`} style={{position: 'absolute', left: sg.x, top: 0, width: sg.w, height: LH, opacity: subO ? subO(sg.k) : 1}}>
                {sg.toks.map(t => {
                  const pill = t.name && t.name !== 'tv' && t.name !== 'plain';
                  const ov = pill && chip ? chip(sg.k, t.j, t.t) : undefined;
                  if (pill) {
                    if (ov?.node !== undefined) return <React.Fragment key={t.j}>{ov.node}</React.Fragment>;
                    return <NameChip key={t.j} x={t.x - sg.x + t.w / 2} y={subTop(s) + ss * 0.65} name={ov?.label ?? t.t} kind={ov?.kind ?? (ov?.label ? chipKind(ov.label) : undefined)} s={ss} o={ov?.o ?? 1} scale={ov?.scale ?? 1} glow={ov?.glow} />;
                  }
                  return <span key={t.j} style={{position: 'absolute', left: t.x - sg.x, top: subTop(s) - ss * 0.05, fontSize: ss, lineHeight: `${ss * 1.3}px`, fontWeight: 700, color: t.name === 'tv' ? C.gold : C.slate}}>{t.t}</span>;
                })}
              </span>
            ))}
          </div>
        ))}
        {children}
      </div>
    );
  };
