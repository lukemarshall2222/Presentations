// The recurring pieces of "A Tree That Is a Map": the tree (key | value nodes joined by Box arrows), the
// map table, the split screen's @ wire, the contract card (grey well_formed pair, lilac map line), the
// final envelope, the type seal, an error card cut to its key lines, and small captions.
import React from 'react';
import {C, M, FONT, MONO, In, rgba, useS} from './kit';

type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const c01 = (v: number) => Math.max(0, Math.min(1, v));
/** The tree runs (blue); the map is what the specs talk about (lilac); the first draft's grey pair. */
export const P = {tree: C.blue, map: C.violet, grey: C.slate, gold: C.gold, ok: C.green, bad: C.red, pf: C.teal, wax: '#d9a441'};

// ---------------------------------------------------------------- the tree
export const NW = 140, NH = 60;
export type TN = {
  id: string; k: React.ReactNode; v?: React.ReactNode; x: number; y: number; o?: number; sc?: number;
  kc?: string; vc?: string; c?: string; ghost?: boolean; glow?: string; rot?: number; w?: number; h?: number; s?: number; kbg?: string;
};
/** One node drawn `key | value`, centred on (x, y). ghost: only a dashed outline (the slot is empty). */
export const NodeG: React.FC<TN> = ({k, v, x, y, o = 1, sc = 1, kc, vc, c = P.tree, ghost, glow, rot = 0, w = NW, h = NH, s = 28, kbg}) => {
  if (o <= 0.001) return null;
  return (
    <div style={{
      position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: o, transform: `scale(${sc}) rotate(${rot}deg)`,
      display: 'flex', borderRadius: 12, boxSizing: 'border-box', overflow: 'hidden',
      border: `2.5px ${ghost ? 'dashed' : 'solid'} ${rgba(c, ghost ? 0.65 : 0.95)}`,
      background: ghost ? 'transparent' : `linear-gradient(180deg, ${rgba(c, 0.3)}, ${rgba(c, 0.13)})`,
      boxShadow: glow ? `0 0 26px ${glow}` : ghost ? undefined : '0 10px 26px rgba(0,0,0,0.4)',
    }}>
      <div style={{flex: v === undefined ? 1 : 1.15, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: s, color: kc || C.text, background: kbg}}>{ghost ? '' : k}</div>
      {v !== undefined ? (
        <>
          <div style={{width: 2.5, background: rgba(c, ghost ? 0.4 : 0.8)}} />
          <div style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 600, fontSize: s * 0.86, color: vc || C.dim}}>{ghost ? '' : v}</div>
        </>
      ) : null}
    </div>
  );
};

export type TE = {a: string; b: string; o?: number; p?: number; c?: string; dash?: boolean};
/** Nodes plus the Box arrows from each parent's bottom to its child's top. */
export const Tree: React.FC<{nodes: TN[]; edges: TE[]; ew?: number}> = ({nodes, edges, ew = 3.5}) => {
  const by: Record<string, TN> = {};
  nodes.forEach(n => (by[n.id] = n));
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
        {edges.map((e, i) => {
          const a = by[e.a], b = by[e.b];
          if (!a || !b) return null;
          const p = e.p ?? 1, o = (e.o ?? 1) * Math.min(a.o ?? 1, b.o ?? 1, 1);
          if (p <= 0 || o <= 0.01) return null;
          const x1 = a.x, y1 = a.y + (a.h ?? NH) / 2, x2b = b.x, y2b = b.y - (b.h ?? NH) / 2 - 4;
          const x2 = lerp(x1, x2b, p), y2 = lerp(y1, y2b, p);
          const ang = Math.atan2(y2 - y1, x2 - x1);
          const col = e.c || rgba(P.tree, 0.75);
          return (
            <g key={i} opacity={o}>
              <line x1={x1} y1={y1} x2={x2 - Math.cos(ang) * 8} y2={y2 - Math.sin(ang) * 8} stroke={col} strokeWidth={ew} strokeDasharray={e.dash ? '8 8' : undefined} strokeLinecap="round" />
              {p > 0.8 ? <polygon points="0,0 -14,-7 -14,7" fill={col} transform={`translate(${x2},${y2}) rotate(${ang * 180 / Math.PI})`} /> : null}
            </g>
          );
        })}
      </svg>
      {nodes.map(n => <NodeG key={n.id} {...n} />)}
    </>
  );
};

/** The working tree's shape (50 at the root, 30 and 70, 40 right of 30, 35 left of 40) around a root at (x, y). */
export const WT = (x: number, y: number, dx = 190, dy = 120) => ({
  n50: [x, y], n30: [x - dx, y + dy], n70: [x + dx, y + dy], n40: [x - dx * 0.45, y + 2 * dy], n35: [x - dx * 0.95, y + 3 * dy],
} as Record<string, [number, number]>);
export const WT_EDGES: TE[] = [{a: '50', b: '30'}, {a: '50', b: '70'}, {a: '30', b: '40'}, {a: '40', b: '35'}];

// ---------------------------------------------------------------- the map table
export type MRow = {bar?: React.ReactNode; k?: React.ReactNode; v?: React.ReactNode; p?: number; o?: number; strike?: number; dash?: boolean; glow?: number; red?: number; vc?: string; kc?: string; key?: string};
/** A lilac table of `k ⇒ v` rows. p (0..1) lets a row slide in or close up; strike draws a line through it. */
export const MapT: React.FC<{x: number; y: number; w: number; rows: MRow[]; title?: React.ReactNode; s?: number; rh?: number; o?: number; frame?: number; c?: string; empty?: React.ReactNode}> =
  ({x, y, w, rows, title, s = 28, rh = 54, o = 1, frame = 0, c = P.map, empty}) => {
    if (o <= 0.001) return null;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, boxSizing: 'border-box', borderRadius: 16, background: rgba(c, 0.07), border: `2px solid ${rgba(c, 0.45 + 0.5 * frame)}`, boxShadow: frame ? `0 0 ${22 * frame}px ${rgba(c, 0.35)}` : undefined, overflow: 'hidden'}}>
        {title ? <div style={{fontFamily: MONO, fontSize: s * 0.85, fontWeight: 700, color: c, padding: '8px 18px', borderBottom: `2px solid ${rgba(c, 0.35)}`, background: rgba(c, 0.1)}}>{title}</div> : null}
        <div style={{padding: '6px 0'}}>
          {rows.length === 0 && empty ? <div style={{fontFamily: MONO, fontSize: s, color: C.dim, padding: '8px 18px'}}>{empty}</div> : null}
          {rows.map((r, i) => {
            const p = r.p ?? 1;
            if (p <= 0.001) return null;
            const col = r.red ? M.bad : c;
            return (
              <div key={r.key ?? i} style={{position: 'relative', height: rh * p, opacity: Math.min(1, p * 1.4) * (r.o ?? 1), overflow: 'hidden'}}>
                <div style={{position: 'absolute', left: 10, right: 10, top: 4, bottom: 4, borderRadius: 10, border: r.dash ? `2.5px dashed ${rgba(col, 0.8)}` : undefined, background: r.glow ? rgba(C.gold, 0.28 * r.glow) : r.red ? rgba(M.bad, 0.18 * r.red) : undefined}} />
                {r.bar ? <div style={{position: 'absolute', left: 12, right: 12, top: 5, bottom: 5, borderRadius: 8, background: rgba(c, 0.22), border: `2px solid ${c}`, display: 'flex', alignItems: 'center', paddingLeft: 14, fontFamily: MONO, fontSize: s * 0.85, fontWeight: 700, color: c, whiteSpace: 'nowrap'}}>{r.bar}</div> : r.dash ? null : (
                  <div style={{position: 'absolute', left: 28, top: 0, height: rh, display: 'flex', alignItems: 'center', gap: 18, fontFamily: MONO, fontSize: s, whiteSpace: 'nowrap'}}>
                    <span style={{color: r.kc || C.text, fontWeight: 700}}>{r.k}</span>
                    <span style={{color: rgba(col, 0.9)}}>⇒</span>
                    <span style={{color: r.vc || C.text}}>{r.v ?? 'v'}</span>
                  </div>
                )}
                {r.dash ? <div style={{position: 'absolute', left: 28, top: 0, height: rh, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: s, color: rgba(col, 0.75)}}>{r.k}</div> : null}
                {r.strike ? <div style={{position: 'absolute', left: 18, top: rh / 2 - 2, width: (w - 36) * r.strike, height: 4, borderRadius: 2, background: M.bad}} /> : null}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

/** The split screen's wire: a thin line between the tree and the map, labelled @. */
export const Wire: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; lit?: number; label?: string; o?: number}> = ({x1, y1, x2, y2, p = 1, lit = 0, label = '@', o = 1}) => {
  if (p <= 0 || o <= 0) return null;
  const xe = lerp(x1, x2, p), ye = lerp(y1, y2, p), mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const col = lit ? C.gold : rgba(P.map, 0.8);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}}>
      <line x1={x1} y1={y1} x2={xe} y2={ye} stroke={rgba(P.map, 0.7)} strokeWidth={3} strokeDasharray="2 7" strokeLinecap="round" />
      <circle cx={x1} cy={y1} r={6} fill={P.tree} />
      {p > 0.98 ? <circle cx={x2} cy={y2} r={6} fill={P.map} /> : null}
      {p > 0.5 ? (
        <g opacity={c01((p - 0.5) * 3)}>
          <circle cx={mx} cy={my} r={30 + 6 * lit} fill={rgba(lit ? C.gold : P.map, 0.15 + 0.2 * lit)} stroke={col} strokeWidth={2.5} />
          <text x={mx} y={my + 12} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={34} fill={lit ? C.gold : P.map}>{label}</text>
        </g>
      ) : null}
    </svg>
  );
};

// ---------------------------------------------------------------- the contract card
export type CR = {t: string; c?: string; at?: K; out?: K; strike?: K; o?: number; glow?: number; red?: K; color?: string};
/** Recurring element 2: requires above, ensures (or returns) below. Grey rows are the well_formed pair,
    lilac rows the map algebra. Rows can arrive (at), close up (out), be struck, glow or go red. */
export const CCard: React.FC<{x: number; y: number; w: number; sig?: React.ReactNode; req?: CR[]; ens?: CR[]; ensKw?: string; s?: number; at?: K; d?: number; out?: K; o?: number; hideReq?: boolean; border?: string; from?: any; noReqLabel?: boolean}> =
  ({x, y, w, sig, req = [], ens = [], ensKw = 'ensures', s = 24, at = 0, d = 0, out, o = 1, hideReq, border = C.teal, from = 'up', noReqLabel}) => {
    const S = useS();
    const row = (r: CR, i: number) => {
      const show = r.at === undefined ? 1 : S.ease(r.at, 12);
      const gone = r.out === undefined ? 0 : S.ease(r.out, 16);
      const hh = s * 1.5 * show * (1 - gone);
      if (hh < 0.5) return null;
      const st = r.strike === undefined ? 0 : S.ease(r.strike, 14);
      const red = r.red === undefined ? 0 : S.lin(r.red, 10);
      const col = red > 0.5 ? M.bad : r.color || (r.c === 'g' ? P.grey : r.c === 's' ? P.map : C.text);
      return (
        <div key={i} style={{position: 'relative', height: hh, overflow: 'hidden', opacity: show * (1 - gone) * (r.o ?? 1), background: r.glow ? rgba(C.gold, 0.22 * r.glow) : red ? rgba(M.bad, 0.15 * red) : undefined, borderRadius: 6}}>
          <div style={{fontFamily: MONO, fontSize: s, lineHeight: `${s * 1.5}px`, whiteSpace: 'pre', color: col, paddingLeft: s * 1.4, fontWeight: r.c === 's' ? 600 : 500}}>{r.t}</div>
          {st > 0 ? <div style={{position: 'absolute', left: s * 1.2, top: s * 0.72, width: `${st * 92}%`, height: 3.5, background: M.bad, borderRadius: 2}} /> : null}
        </div>
      );
    };
    const kw = (t: string) => <div style={{fontFamily: MONO, fontSize: s * 0.92, fontWeight: 700, color: C.teal, paddingLeft: s * 0.6, lineHeight: `${s * 1.4}px`}}>{t}</div>;
    return (
      <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
        <div style={{opacity: o, boxSizing: 'border-box', width: '100%', borderRadius: 14, background: '#121419', border: `2px solid ${rgba(border, 0.7)}`, borderLeft: `8px solid ${border}`, boxShadow: '0 16px 40px rgba(0,0,0,0.5)', padding: `${s * 0.4}px ${s * 0.3}px ${s * 0.5}px`}}>
          {sig ? <div style={{fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.blue, padding: `0 ${s * 0.6}px ${s * 0.3}px`, whiteSpace: 'pre'}}>{sig}</div> : null}
          {hideReq ? null : <>{noReqLabel ? null : kw('requires')}{req.map(row)}</>}
          {ens.length ? <>{kw(ensKw)}{ens.map(row)}</> : null}
        </div>
      </In>
    );
  };

// ---------------------------------------------------------------- the final envelope
/** Recurring element 3: a sealed envelope holding the value at the end of a borrow. open: 0 sealed, 1 open.
    q: opacity of the faint ? inside; content shows through when open (or as it goes in). */
export const Env: React.FC<{x: number; y: number; w?: number; open?: number; label?: React.ReactNode; q?: number; o?: number; content?: React.ReactNode; contentO?: number; glow?: number; lc?: string}> =
  ({x, y, w = 96, open = 0, label, q = 0, o = 1, content, contentO = 0, glow = 0, lc = C.teal}) => {
    if (o <= 0.001) return null;
    const h = w * 0.66;
    const fy = lerp(h * 0.58, -h * 0.5, open); // flap tip: down when sealed, up when open
    return (
      <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: o}}>
        <svg width={w} height={h} style={{overflow: 'visible', position: 'absolute', left: 0, top: 0}}>
          {glow ? <rect x={-6} y={-6} width={w + 12} height={h + 12} rx={10} fill={rgba(C.gold, 0.25 * glow)} /> : null}
          <rect x={0} y={0} width={w} height={h} rx={6} fill="#ece6d8" stroke="#b9b09b" strokeWidth={2} />
          <path d={`M0,${h} L${w / 2},${h * 0.48} L${w},${h}`} fill="none" stroke="#c9c0ab" strokeWidth={2} />
          <path d={`M0,0 L${w / 2},${fy} L${w},0 Z`} fill={open > 0.5 ? '#d8d0bd' : '#f6f1e6'} stroke="#b9b09b" strokeWidth={2} />
          {open < 0.5 ? <circle cx={w / 2} cy={fy - 2} r={w * 0.1} fill={C.teal} stroke="#2f7d73" strokeWidth={2} opacity={1 - open * 2} /> : null}
        </svg>
        {q > 0 ? <div style={{position: 'absolute', left: 0, right: 0, top: h * 0.12, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: h * 0.55, color: rgba('#6b5f45', 0.8 * q)}}>?</div> : null}
        {content !== undefined && contentO > 0 ? <div style={{position: 'absolute', left: 0, right: 0, top: lerp(h * 0.25, -h * 0.55, open), textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: h * 0.42, color: '#2a2d35', opacity: contentO}}>{content}</div> : null}
        {label ? <div style={{position: 'absolute', left: -80, right: -80, top: h + 6, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: lc, whiteSpace: 'nowrap'}}>{label}</div> : null}
      </div>
    );
  };

// ---------------------------------------------------------------- the type seal
/** Recurring element 4: a wax seal pressed onto the type name. press 0..1 (squash and settle); crack draws a hairline. */
export const Seal: React.FC<{x: number; y: number; r?: number; press?: number; crack?: number; o?: number}> = ({x, y, r = 34, press = 1, crack = 0, o = 1}) => {
  if (press <= 0 || o <= 0) return null;
  const sq = press < 1 ? 1 + 0.35 * Math.sin(press * Math.PI) : 1;
  const sc = lerp(1.9, 1, c01(press * 1.4));
  const pts = Array.from({length: 24}, (_, i) => {
    const a = (i / 24) * Math.PI * 2, rr = r * (i % 2 ? 0.9 : 1);
    return `${r + 6 + Math.cos(a) * rr},${r + 6 + Math.sin(a) * rr}`;
  }).join(' ');
  return (
    <svg width={2 * r + 12} height={2 * r + 12} style={{position: 'absolute', left: x - r - 6, top: y - r - 6, overflow: 'visible', opacity: o * c01(press * 3), transform: `scale(${sc * sq}, ${sc / sq})`}}>
      <polygon points={pts} fill={P.wax} stroke="#8a6420" strokeWidth={2} />
      <circle cx={r + 6} cy={r + 6} r={r * 0.62} fill="none" stroke="#8a6420" strokeWidth={2.5} />
      <path d={`M${r + 6 - r * 0.28},${r + 6} l${r * 0.2},${r * 0.2} l${r * 0.36},-${r * 0.4}`} fill="none" stroke="#5c4214" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      {crack > 0 ? <path d={`M${r + 6 - r * 0.9},${r * 0.4} L${r},${r} L${r * 0.8},${r * 1.4} L${r + 6 + r * 0.9},${r * 1.9}`} fill="none" stroke="#2a1d08" strokeWidth={2.2} strokeDasharray="200" strokeDashoffset={200 * (1 - crack)} /> : null}
    </svg>
  );
};

// ---------------------------------------------------------------- the error card
export type ER = string | {t: string; c?: string; at?: K};
const paintErr = (t: string, i: number): React.ReactNode => {
  if (/^(error|warning|note)/.test(t)) {
    const ci = t.indexOf(':');
    const kind = t.slice(0, ci);
    return <><span style={{color: kind.startsWith('error') ? M.bad : C.dim, fontWeight: 700}}>{kind}</span><span style={{color: C.text, fontWeight: 700}}>{t.slice(ci)}</span></>;
  }
  const g = /^(\s*\d*\s*\|)(.*)$/.exec(t);
  if (g) {
    const rest = g[2];
    const lab = /^\s*[-^]+/.test(rest) || /^\s{20,}\S/.test(rest);
    return <><span style={{color: C.blue}}>{g[1]}</span><span style={{color: lab ? M.bad : '#d7dbe3', fontWeight: lab ? 700 : 400}}>{rest}</span></>;
  }
  if (/^\s*\.\.\.\s*$/.test(t)) return <span style={{color: C.blue}}>{t}</span>;
  return <span key={i} style={{color: '#c9ced8'}}>{t}</span>;
};
/** An error cut to its key lines (error line, source and caret/label lines, results line), in a terminal card. */
export const Err: React.FC<{x: number; y: number; w: number; s?: number; rows: ER[]; res?: [number, number]; at?: K; d?: number; out?: K; wrap?: boolean; foot?: React.ReactNode; from?: any}> =
  ({x, y, w, s = 22, rows, res, at = 0, d = 0, out, wrap, foot, from = 'up'}) => {
    const S = useS();
    return (
      <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
        <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 12, background: '#0b0c10', border: `2px solid ${rgba(res && res[1] === 0 ? M.ok : M.bad, 0.6)}`, padding: `${s * 0.6}px ${s * 0.8}px`, boxShadow: '0 14px 36px rgba(0,0,0,0.5)'}}>
          {rows.map((r, i) => {
            const o = typeof r === 'string' ? {t: r} : r;
            if (o.at !== undefined && !S.on(o.at)) return null;
            return <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.45, whiteSpace: wrap ? 'pre-wrap' : 'pre', color: o.c || '#c9ced8'}}>{o.c ? o.t : paintErr(o.t, i)}</div>;
          })}
          {res ? (
            <div style={{marginTop: s * 0.5, fontFamily: MONO, fontSize: s, whiteSpace: 'pre'}}>
              <span style={{color: C.dim}}>verification results:: </span>
              <span style={{color: res[1] ? M.bad : M.ok, fontWeight: 700}}>{res[0]} verified, {res[1]} errors</span>
            </div>
          ) : null}
          {foot ? <div style={{marginTop: s * 0.4, fontFamily: FONT, fontSize: 24, color: C.dim}}>{foot}</div> : null}
        </div>
      </In>
    );
  };

/** The results line on its own, in a small pill. */
export const ResLine: React.FC<{x: number; y: number; v: number; e: number; at?: K; out?: K; s?: number}> = ({x, y, v, e, at = 0, out, s = 26}) => (
  <In at={at} out={out} x={x} y={y} from="fade">
    <div style={{display: 'inline-block', fontFamily: MONO, fontSize: s, whiteSpace: 'pre', background: '#0b0c10', border: `2px solid ${rgba(e ? M.bad : M.ok, 0.6)}`, borderRadius: 10, padding: '8px 16px'}}>
      <span style={{color: C.dim}}>verification results:: </span>
      <span style={{color: e ? M.bad : M.ok, fontWeight: 700}}>{v} verified, {e} errors</span>
    </div>
  </In>
);

// ---------------------------------------------------------------- captions and small text
/** A short caption that springs in on a key. */
export const Cap: React.FC<{x: number; y: number; w?: number; at?: K; d?: number; out?: K; c?: string; s?: number; center?: boolean; it?: boolean; children?: React.ReactNode; from?: any}> =
  ({x, y, w, at = 0, d = 0, out, c = C.text, s = 30, center, it, children, from = 'up'}) => (
    <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
      <div style={{fontFamily: FONT, fontSize: s, fontWeight: 600, color: c, textAlign: center ? 'center' : undefined, fontStyle: it ? 'italic' : undefined, lineHeight: 1.25}}>{children}</div>
    </In>
  );
/** Inline mono in a colour. */
export const mm = (t: React.ReactNode, c: string = C.text, w = 600) => <span style={{fontFamily: MONO, color: c, fontWeight: w, fontSize: '0.92em'}}>{t}</span>;
/** Absolute mono text. */
export const MT: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; w?: number; center?: boolean; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, s = 26, c = C.text, o = 1, w = 600, center, children, style}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: s, fontWeight: w, color: c, opacity: o, whiteSpace: 'pre', transform: center ? 'translateX(-50%)' : undefined, ...style}}>{children}</div>
);
/** Absolute word text. */
export const WT2: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; w?: number; center?: boolean; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, s = 28, c = C.text, o = 1, w = 600, center, children, style}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontSize: s, fontWeight: w, color: c, opacity: o, whiteSpace: 'nowrap', transform: center ? 'translateX(-50%)' : undefined, ...style}}>{children}</div>
);

/** A small lamp: dark, green or red. */
export const Lamp: React.FC<{x: number; y: number; r?: number; state: 0 | 1 | 2; p?: number}> = ({x, y, r = 18, state, p = 1}) => {
  const col = state === 1 ? M.ok : state === 2 ? M.bad : '#2a2f3a';
  return <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: 99, background: state ? rgba(col, 0.3 + 0.7 * p) : col, border: `3px solid ${state ? col : '#4a5060'}`, boxShadow: state ? `0 0 ${26 * p}px ${col}` : undefined}} />;
};

/** The dashed module boundary. */
export const Boundary: React.FC<{x: number; y: number; w: number; h: number; p?: number; label?: string; c?: string}> = ({x, y, w, h, p = 1, label, c = C.dim}) => {
  if (p <= 0) return null;
  const L = 2 * (w + h);
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <rect x={x} y={y} width={w} height={h} rx={22} fill="none" stroke={rgba(c, 0.8)} strokeWidth={3} strokeDasharray={p < 1 ? `${L * p} ${L}` : '14 10'} />
      </svg>
      {label ? <div style={{position: 'absolute', left: x + 20, top: y - 18, background: C.bg, padding: '0 10px', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: c, opacity: p}}>{label}</div> : null}
    </>
  );
};
