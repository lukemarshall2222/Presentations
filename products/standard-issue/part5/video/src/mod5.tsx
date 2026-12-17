// Part 5 pieces, added to the series kit (motifs.tsx and sml.ts are unchanged apart from the engine's modules section).
//   Frame      a structure: the series' binding tower boxed into a frame, its name on the lintel (as Tower's `frame`),
//              with type rows (`type t = int`) as well as value plates (`x = fn : int -> int`)
//   SigCard    a signature: the same rows with types in place of values (Part 4's card: solid blue rim, `sig NAME` tab)
//   Machine    THE FUNCTOR MACHINE (Part 5's recurring element): a body with a signature-shaped intake on the left
//              and a signature-shaped outlet on the right; each opening has one slot per specified component
//   Listing    an SML listing with per-line highlights
//   Part 4 (built in parallel) published modmotifs.tsx late; Frame and SigCard follow its look (bare name on the lintel,
//   solid signature rim with a `sig NAME` tab), keeping Part 5's top-down row order.
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import {Plate, paintML, TYC, VALC, KWC, ERRC, K} from './motifs';

export const STRC = C.slate;   // structure frames
export const SIGC = C.blue;    // signature outlines (signatures are types)
export const FUNC = C.teal;    // functor machines

// ================================================================ a structure
export type FRow = {id: string; kind: 'type' | 'val' | 'str' | 'exn'; name: string; def?: string; value?: string; type?: string; at?: K; d?: number};
export const ROWH = 54, ROWGAP = 10, LINTEL = 44;
/** y of row i's top edge inside a frame placed at y (rows run downward from under the lintel). */
export const rowY = (y: number, i: number) => y + LINTEL + 14 + i * (ROWH + ROWGAP);
export const frameH = (n: number) => LINTEL + 14 + n * (ROWH + ROWGAP) + 6;
/** A type row in the plate style: `type t = int` (the definition may be hidden). */
export const TypeRow: React.FC<{name: string; def?: string; w: number; h?: number; hideDef?: boolean; c?: string; s?: number}> = ({name, def, w, h = ROWH, hideDef, c = TYC, s: s0 = 27}) => {
  const s = Math.min(s0, (w - 40) / ((5 + name.length + (def && !hideDef ? def.length + 3 : 0)) * 0.6));
  return (
  <div style={{boxSizing: 'border-box', width: w, height: h, borderRadius: 12, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.line, 1)}`, borderLeft: `7px solid ${rgba(c, 0.9)}`, boxShadow: '0 10px 26px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', padding: '0 14px', fontFamily: MONO, fontSize: s, whiteSpace: 'pre'}}>
    <span style={{color: KWC, fontWeight: 700}}>type </span>
    <span style={{color: C.text, fontWeight: 700}}>{name}</span>
    {def && !hideDef ? <><span style={{color: C.dim}}> = </span><span style={{color: TYC, fontWeight: 700}}>{def}</span></> : null}
  </div>
  );
};
/** A row of any kind, drawn at width w. */
export const RowView: React.FC<{r: FRow; w: number; hideDef?: boolean}> = ({r, w, hideDef}) => {
  if (r.kind === 'type') return <TypeRow name={r.name} def={r.def} w={w} hideDef={hideDef} />;
  if (r.kind === 'str') return (
    <div style={{boxSizing: 'border-box', width: w, height: ROWH, borderRadius: 12, border: `2.5px solid ${rgba(STRC, 0.8)}`, background: rgba(STRC, 0.12), display: 'flex', alignItems: 'center', padding: '0 14px', fontFamily: MONO, fontSize: 27, whiteSpace: 'pre'}}>
      <span style={{color: KWC, fontWeight: 700}}>structure </span><span style={{color: C.text, fontWeight: 700}}>{r.name}</span>
    </div>
  );
  if (r.kind === 'exn') return (
    <div style={{boxSizing: 'border-box', width: w, height: ROWH, borderRadius: 12, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.line, 1)}`, borderLeft: `7px solid ${ERRC}`, display: 'flex', alignItems: 'center', padding: '0 14px', fontFamily: MONO, fontSize: 27, whiteSpace: 'pre'}}>
      <span style={{color: KWC, fontWeight: 700}}>exception </span><span style={{color: ERRC, fontWeight: 700}}>{r.name}</span>
    </div>
  );
  return <Plate name={r.name} value={r.value ?? 'fn'} type={r.type ?? ''} w={w} h={ROWH} />;
};
/** A structure as a framed environment: the binding tower's frame (slate rim, name on the lintel) holding its rows. */
export const Frame: React.FC<{x: number; y: number; w?: number; name: string; rows: FRow[]; at?: K; d?: number; o?: number; hideDefs?: boolean; rowStyle?: (id: string) => React.CSSProperties | undefined; extra?: number; c?: string; children?: React.ReactNode}> =
  ({x, y, w = 440, name, rows, at = 0, d = 0, o = 1, hideDefs, rowStyle, extra = 0, c = STRC, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const ap = S.sp(at, d);
    const H = frameH(rows.length) + extra;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: H, opacity: Math.min(1, ap * 1.6) * o, transform: `translateY(${(1 - ap) * 30}px)`}}>
        <div style={{position: 'absolute', inset: 0, border: `3px solid ${rgba(c, 0.7)}`, borderRadius: 18, background: rgba(C.bg, 0.55)}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: LINTEL, background: rgba(c, 0.25), borderBottom: `3px solid ${rgba(c, 0.7)}`, borderRadius: '16px 16px 0 0', fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.text, textAlign: 'center', lineHeight: `${LINTEL - 2}px`}}>{name}</div>
        {rows.map((r, i) => {
          const ra = r.at === undefined ? 1 : S.sp(r.at, r.d || 0);
          if (r.at !== undefined && !S.on(r.at, r.d || 0)) return null;
          return (
            <div key={r.id} style={{position: 'absolute', left: 18, top: rowY(0, i), opacity: Math.min(1, ra * 1.6), transform: `translateX(${(1 - ra) * 40}px)`, ...(rowStyle?.(r.id) || {})}}>
              <RowView r={r} w={w - 36} hideDef={hideDefs} />
            </div>
          );
        })}
        {children}
      </div>
    );
  };

// ================================================================ a signature
/** A signature: a dashed outline (a shape, not a thing) holding specification lines, one per row. */
export const SigCard: React.FC<{x: number; y: number; w?: number; name: string; specs: string[]; at?: K; d?: number; o?: number; s?: number; lineStyle?: (i: number) => React.CSSProperties | undefined; rowH?: number; title?: string; bg?: string; children?: React.ReactNode}> =
  ({x, y, w = 440, name, specs, at = 0, d = 0, o = 1, s = 27, lineStyle, rowH = ROWH + ROWGAP, title, bg, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const ap = S.sp(at, d);
    const H = LINTEL + 14 + specs.length * rowH + 6;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: H, opacity: Math.min(1, ap * 1.6) * o, transform: `translateY(${(1 - ap) * -30}px)`}}>
        <div style={{position: 'absolute', inset: 0, border: `3px solid ${rgba(SIGC, 0.85)}`, borderRadius: 18, background: bg ?? rgba(SIGC, 0.07), boxShadow: '0 14px 34px rgba(0,0,0,0.4)'}} />
        <div style={{position: 'absolute', left: 18, top: 8, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: KWC, whiteSpace: 'pre'}}>{title ?? <>sig<span style={{marginLeft: 12, color: C.text, fontSize: 26}}>{name}</span></>}</div>
        {specs.map((sp, i) => (
          <div key={i} style={{position: 'absolute', left: 26, top: LINTEL + 14 + i * rowH, height: rowH - ROWGAP, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: s, whiteSpace: 'pre', ...(lineStyle?.(i) || {})}}>{paintML(sp, C.text)}</div>
        ))}
        {children}
      </div>
    );
  };

// ================================================================ the functor machine
export type MGeo = {x: number; y: number; w: number; h: number};
/** Geometry of a machine's openings: slot centres on the intake (left) and the outlet (right). */
export const machineSlots = (g: MGeo, n: number) => {
  const sh = Math.min(64, (g.h - 70) / Math.max(1, n));
  const y0 = g.y + g.h / 2 - (n * sh) / 2 + sh / 2 + 18;
  return {sh, in: Array.from({length: n}, (_, i) => ({x: g.x - 39, y: y0 + i * sh})), out: Array.from({length: n}, (_, i) => ({x: g.x + g.w + 39, y: y0 + i * sh}))};
};
/** The functor machine. The intake and the outlet are shaped like signatures: one labelled slot per component. */
export const Machine: React.FC<MGeo & {name: string; inSig: string; outSig?: string; inSlots: string[]; outSlots?: string[]; at?: K; d?: number; o?: number; hollow?: boolean; c?: string; glow?: number; tag?: React.ReactNode; s?: number; nameTop?: boolean; fill?: string; children?: React.ReactNode}> =
  ({x, y, w, h, name, inSig, outSig, inSlots, outSlots, at = 0, d = 0, o = 1, hollow, c = FUNC, glow = 0, tag, s = 40, nameTop, fill, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const ap = S.sp(at, d);
    const outs = outSlots ?? inSlots;
    const si = machineSlots({x, y, w, h}, inSlots.length), so = machineSlots({x, y, w, h}, outs.length);
    const opening = (slots: {x: number; y: number}[], labels: string[], sig: string, side: 'in' | 'out') => {
    if (!slots.length) return null;
      const top = slots[0].y - si.sh / 2 - 34, bot = slots[slots.length - 1].y + si.sh / 2 + 8;
      const ox = side === 'in' ? x - 72 : x + w + 6;
      return (
        <>
          <div style={{position: 'absolute', left: ox - x, top: top - y, width: 66, height: bot - top, borderRadius: 12, background: rgba(SIGC, 0.12), border: `3px dashed ${rgba(SIGC, 0.85)}`}} />
          <div style={{position: 'absolute', left: ox - x - 15, top: top - y + 4, width: 96, textAlign: 'center', fontFamily: MONO, fontSize: 20, fontWeight: 700, color: SIGC}}>{sig}</div>
          {slots.map((p, i) => (
            <div key={i} style={{position: 'absolute', left: p.x - x - 27, top: p.y - y - si.sh * 0.34, width: 54, height: si.sh * 0.68, borderRadius: 8, background: C.bg, border: `2.5px solid ${rgba(SIGC, 0.9)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.text}}>{labels[i]}</div>
          ))}
        </>
      );
    };
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: Math.min(1, ap * 1.6) * o, transform: `scale(${0.9 + 0.1 * ap})`, transformOrigin: '50% 50%'}}>
        {hollow ? (
          <div style={{position: 'absolute', inset: 0, borderRadius: 22, border: `3px dashed ${rgba(c, 0.45)}`}} />
        ) : (
          <div style={{position: 'absolute', inset: 0, borderRadius: 22, background: fill ?? `linear-gradient(180deg, ${rgba(c, 0.26)}, ${rgba(c, 0.1)})`, border: `3px solid ${rgba(c, 0.9)}`, boxShadow: `0 18px 44px rgba(0,0,0,0.5)${glow ? `, 0 0 ${40 * glow}px ${rgba(c, 0.8 * glow)}` : ''}`}} />
        )}
        <div style={{position: 'absolute', left: 0, right: 0, top: 10, textAlign: 'center', fontFamily: FONT, fontSize: 18, fontWeight: 800, letterSpacing: 2.5, textTransform: 'uppercase', color: rgba(c, 0.9)}}>functor</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: nameTop ? 34 : 30, bottom: nameTop ? undefined : 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text}}>{name}</div>
        {opening(si.in, inSlots, inSig, 'in')}
        {opening(so.out, outs, outSig ?? inSig, 'out')}
        {tag ? <div style={{position: 'absolute', left: 0, right: 0, top: h + 10, textAlign: 'center'}}>{tag}</div> : null}
        {children}
      </div>
    );
  };

// ================================================================ listings
export type LHL = {at: K; a: number; b: number; c?: string; out?: K};
/** An SML listing. Lines are 1-based in hl; a highlighted range lights from its cue (until its out cue). */
export const Listing: React.FC<{x: number; y: number; w?: number; code: string; s?: number; at?: K; d?: number; o?: number; hl?: LHL[]; title?: string; dimOthers?: boolean; lineStyle?: (i: number) => React.CSSProperties | undefined; lh?: number; pad?: number}> =
  ({x, y, w, code, s = 24, at = 0, d = 0, o = 1, hl = [], title, dimOthers = true, lineStyle, lh = 1.42, pad = 20}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const ap = S.sp(at, d);
    const lines = code.split('\n');
    const live = hl.filter(h => S.on(h.at) && (h.out === undefined || !S.on(h.out)));
    const anyP = live.length ? Math.max(...live.map(h => S.lin(h.at, 8))) : 0;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, ap * 1.6) * o, transform: `translateY(${(1 - ap) * 24}px)`, boxSizing: 'border-box', borderRadius: 16, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.4)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', padding: `${title ? 0 : pad * 0.6}px 0 ${pad * 0.6}px`}}>
        {title ? <div style={{fontFamily: MONO, fontSize: s * 0.78, fontWeight: 700, color: C.dim, padding: `${s * 0.3}px ${pad}px`, borderBottom: `1px solid ${rgba(C.line, 0.9)}`, marginBottom: pad * 0.4}}>{title}</div> : null}
        {lines.map((ln, i) => {
          const h = live.find(q => i + 1 >= q.a && i + 1 <= q.b);
          const p = h ? S.lin(h.at, 8) : 0;
          const hc = h?.c ?? C.gold;
          const op = dimOthers && anyP > 0 && !h ? 1 - 0.55 * anyP : 1;
          return (
            <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: lh, whiteSpace: 'pre', padding: `0 ${pad}px`, opacity: op, borderLeft: `6px solid ${h ? rgba(hc, p) : 'transparent'}`, background: h ? rgba(hc, 0.12 * p) : undefined, ...(lineStyle?.(i) || {})}}>{paintML(ln || ' ', C.text)}</div>
          );
        })}
      </div>
    );
  };

/** Fade helper: 0 before a cue, 1 after, over n frames. */
export const useFade = () => { const S = useS(); return (k: K, n = 10, d = 0) => S.lin(k, n, d); };
export {interpolate, CL, VALC};

/** Draws its children at k times their size: coordinates inside are in the zoomed space (screen = k × inner). */
export const Zoom: React.FC<{k: number; children?: React.ReactNode}> = ({k, children}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1920 / k, height: 1080 / k, transform: `scale(${k})`, transformOrigin: '0 0'}}>{children}</div>
);
