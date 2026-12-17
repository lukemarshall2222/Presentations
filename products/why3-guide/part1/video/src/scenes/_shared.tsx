// Part-local helpers for First Proof (not a scene module).
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from '../kit';
import {W, Code, GoalChip, type Status} from '../series';
export {W, Code, GoalChip, Fx, Verdict, type Status} from '../series';

type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** The provenance badge at 24 px. series.tsx's Illus draws at 19 px, under the series' 24 px floor. */
export const Badge: React.FC<{x: number; y: number; t?: string; at?: K; d?: number; o?: number}> = ({x, y, t = 'illustration', at, d = 0, o = 1}) => {
  const S = useS();
  if (at !== undefined && !S.on(at, d)) return null;
  const p = at !== undefined ? S.lin(at, 12, d) : 1;
  return <div style={{position: 'absolute', left: x, top: y, opacity: p * o, fontFamily: FONT, fontSize: 24, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color: C.dim,
    border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '2px 12px', whiteSpace: 'nowrap', background: rgba(C.bg, 0.6)}}>{t}</div>;
};

/** A label that fades in on a cue (and out on another). */
export const Lbl: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; c?: string; s?: number; w?: number; center?: boolean; right?: boolean; mono?: boolean; o?: number; italic?: boolean; children?: React.ReactNode}> =
  ({x, y, at = 0, d = 0, out, c = C.text, s = 28, w = 700, center, right, mono, o = 1, italic, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const p = S.lin(at, 10, d) * (out === undefined ? 1 : 1 - S.lin(out, 10));
    if (p <= 0) return null;
    return <div style={{position: 'absolute', left: center ? x - 600 : right ? x - 1200 : x, top: y, width: center || right ? 1200 : undefined, textAlign: center ? 'center' : right ? 'right' : undefined,
      opacity: p * o, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, whiteSpace: 'nowrap', fontStyle: italic ? 'italic' : undefined}}>{children}</div>;
  };

/** Plain text with an explicit colour (raw divs default to black). */
export const Txt: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; mono?: boolean; o?: number; center?: boolean; width?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, c = C.text, s = 28, w = 700, mono, o = 1, center, width, style, children}) => (
    <div style={{position: 'absolute', left: center ? x - (width || 600) / 2 : x, top: y, width: center ? width || 600 : width, textAlign: center ? 'center' : undefined, opacity: o, color: c,
      fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, whiteSpace: width ? 'normal' : 'nowrap', lineHeight: 1.2, ...style}}>{children}</div>
  );

// ---------------------------------------------------------------- code cards with a 24 px header
/** Header strip height above a code card (title and provenance tag at 24 px). */
export const HEAD = 46;
/** A Code card with its title and tag in a header strip at 24 px (series.tsx draws them at 0.72 × size). */
export const CodeBox: React.FC<{x: number; y: number; w: number; code: string; lang?: any; size?: number; title?: string; tag?: string; hl?: number[]; hlColor?: string; dimOthers?: boolean; show?: number; o?: number; style?: React.CSSProperties}> =
  ({x, y, w, code, lang = 'whyml', size = 30, title, tag, hl, hlColor, dimOthers, show, o = 1, style}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, color: C.text, ...style}}>
      {title || tag ? (
        <div style={{height: HEAD, boxSizing: 'border-box', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20, padding: '0 24px', background: '#121a34',
          border: `2px solid ${W.codeEdge}`, borderBottom: 'none', borderRadius: '16px 16px 0 0', fontFamily: FONT, fontSize: 24, color: C.dim}}>
          <span style={{fontFamily: MONO, color: C.slate}}>{title}</span><span style={{fontStyle: 'italic'}}>{tag}</span>
        </div>
      ) : null}
      <Code code={code} lang={lang} size={size} hl={hl} hlColor={hlColor} dimOthers={dimOthers} show={show}
        style={title || tag ? {borderRadius: '0 0 16px 16px'} : undefined} />
    </div>
  );
/** Top of line i (0-based) inside a CodeBox placed at y. */
export const lineY = (y: number, size: number, i: number, head = true) => y + (head ? HEAD : 0) + 2 + 18 + i * size * 1.38;
/** Left of column c inside a CodeBox placed at x. */
export const colX = (x: number, size: number, c: number) => x + 2 + 26 + c * size * 0.6;

/** Characters of `text` typed since cue `at`, at `cps` characters a second. */
export const typed = (S: ReturnType<typeof useS>, at: K, text: string, cps = 38, d = 0) => {
  if (!S.on(at, d)) return '';
  const n = Math.floor(((S.f - S.at(at, d)) / 30) * cps);
  return text.slice(0, Math.max(0, n));
};

/** A terminal strip: one shell command typed in on a cue (a Code card, lang shell). */
export const Term: React.FC<{x: number; y: number; w: number; cmd: string; at?: K; d?: number; size?: number; cps?: number; o?: number; lines?: string[]}> =
  ({x, y, w, cmd, at = 0, d = 0, size = 28, cps = 40, o = 1}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const t = typed(S, at, cmd, cps, d);
    return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o * S.lin(at, 6, d), color: C.text}}>
      <Code code={`$ ${t}${t.length < cmd.length ? '▌' : ''}`} lang="shell" size={size} style={{background: '#070b17'}} />
    </div>;
  };

/** A key cap that presses down on a cue. */
export const KeyCap: React.FC<{x: number; y: number; label: string; at: K; d?: number; w?: number}> = ({x, y, label, at, d = 0, w}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const t = S.f - S.at(at, d);
  const press = t > 8 && t < 18 ? 1 : 0;
  return <div style={{position: 'absolute', left: x, top: y + press * 6, opacity: S.lin(at, 8, d), minWidth: w ?? 64, height: 64, boxSizing: 'border-box', padding: '0 18px', borderRadius: 12,
    background: press ? '#2a355e' : '#222c50', border: `2px solid ${C.slate}`, boxShadow: press ? `0 2px 0 ${C.line}` : `0 8px 0 ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>{label}</div>;
};

// ---------------------------------------------------------------- the hello_proof.why file (recurring)
export const HELLO = `theory HelloProof
  goal G1: true
  goal G2: (true -> false) /\\ (true \\/ false)
  use int.Int
  goal G3: forall x:int. x * x >= 0
end`;
export const HELLO_ED = HELLO.replace('(true -> false)', '(false -> false)');

// ---------------------------------------------------------------- prover desks (S1-1, S1-3, S6-1, S6-3)
export const Desk: React.FC<{x: number; y: number; w?: number; name: string; pen?: boolean; o?: number; lit?: number; color?: string; ink?: string}> = ({x, y, w = 200, name, pen, o = 1, lit = 0, color = C.blue, ink = C.text}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 110, opacity: o, color: C.text}}>
    <div style={{position: 'absolute', left: w / 2 - 58, top: 0, width: 116, height: 34, borderRadius: 8, background: rgba(color, 0.2 + 0.5 * lit), border: `2px solid ${rgba(color, 0.8)}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.text, whiteSpace: 'nowrap', overflow: 'visible'}} />
    <div style={{position: 'absolute', left: 0, top: 30, width: w, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 800, color: ink, whiteSpace: 'nowrap'}}>{name}</div>
    <div style={{position: 'absolute', left: 0, top: 70, width: w, height: 14, borderRadius: 4, background: '#5a4a3a', border: '2px solid #7a6650'}} />
    <div style={{position: 'absolute', left: 14, top: 84, width: 10, height: 26, background: '#5a4a3a'}} />
    <div style={{position: 'absolute', left: w - 24, top: 84, width: 10, height: 26, background: '#5a4a3a'}} />
    {pen ? <div style={{position: 'absolute', left: w / 2 + 70, top: 14, width: 54, height: 8, borderRadius: 4, background: C.gold, transform: 'rotate(-28deg)'}} /> : null}
  </div>
);

// ---------------------------------------------------------------- the window schematic (recurring, S3-1 to S4-4)
export const WIN = {x: 100, y: 236, w: 1720, h: 770, bar: 48, treeW: 610, msgH: 150, tabs: 52};
export const PANE = {
  tree: {x: WIN.x, y: WIN.y + WIN.bar, w: WIN.treeW, h: WIN.h - WIN.bar},
  src: {x: WIN.x + WIN.treeW, y: WIN.y + WIN.bar, w: WIN.w - WIN.treeW, h: WIN.h - WIN.bar - WIN.msgH},
  msg: {x: WIN.x + WIN.treeW, y: WIN.y + WIN.h - WIN.msgH, w: WIN.w - WIN.treeW, h: WIN.msgH},
};
/** The flat window frame: title bar, tree pane, source pane with tabs, message pane. `draw` 0..1 draws it in. */
export const Win: React.FC<{draw?: number; tab?: 'Source' | 'Task'; taskOut?: number; msg?: React.ReactNode; children?: React.ReactNode}> = ({draw = 1, tab = 'Source', taskOut = 0, msg, children}) => {
  const p = draw;
  const tabW = 120;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, color: C.text}}>
      <div style={{position: 'absolute', left: WIN.x, top: WIN.y, width: WIN.w, height: WIN.h * p, overflow: 'hidden', borderRadius: 18, border: `2px solid ${C.line}`, background: '#0d1328', boxShadow: '0 24px 60px rgba(0,0,0,0.5)'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: WIN.w, height: WIN.bar, background: '#1a2242', borderBottom: `2px solid ${C.line}`}}>
          {['#e5645e', '#e0a84a', '#4fb37a'].map((c, i) => <div key={i} style={{position: 'absolute', left: 20 + i * 30, top: 16, width: 16, height: 16, borderRadius: 8, background: rgba(c, 0.7)}} />)}
          <div style={{position: 'absolute', left: 130, top: 8, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.slate}}>Why3 Interactive Proof Session</div>
          <div style={{position: 'absolute', right: 20, top: 8, fontFamily: FONT, fontSize: 24, fontStyle: 'italic', color: C.dim}}>schematic of the Why3 window</div>
        </div>
        <div style={{position: 'absolute', left: WIN.treeW, top: WIN.bar, width: 2, height: WIN.h, background: C.line}} />
        <div style={{position: 'absolute', left: WIN.treeW, top: WIN.h - WIN.msgH, width: WIN.w - WIN.treeW, height: 2, background: C.line}} />
        {/* tabs */}
        {['Source', 'Task'].map((t, i) => {
          const on = t === tab;
          const dy = t === 'Task' ? -10 * taskOut : 0;
          return <div key={t} style={{position: 'absolute', left: WIN.treeW + 20 + i * (SRC_TAB_W + 10), top: WIN.bar + 8 + dy, width: i ? tabW : SRC_TAB_W, height: WIN.tabs - 8 - dy, boxSizing: 'border-box', borderRadius: '10px 10px 0 0',
            background: on ? '#1d2750' : '#131a35', border: `2px solid ${on ? C.blue : C.line}`, borderBottom: 'none', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: on ? C.text : C.dim, textAlign: 'center', paddingTop: 8}}>{t === 'Source' ? 'hello_proof.why' : 'Task'}</div>;
        })}
        <div style={{position: 'absolute', left: WIN.treeW + 2, top: WIN.bar + WIN.tabs, width: WIN.w - WIN.treeW, height: 2, background: C.line}} />
        <div style={{position: 'absolute', left: WIN.treeW + 24, top: WIN.h - WIN.msgH + 12, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>Messages</div>
        {msg ? <div style={{position: 'absolute', left: WIN.treeW + 24, top: WIN.h - WIN.msgH + 52, fontFamily: MONO, fontSize: 24, color: C.text}}>{msg}</div> : null}
      </div>
      {p >= 1 ? children : null}
    </div>
  );
};
/** Wide tab label correction: the source tab is labelled with the file name, which needs more room. */
export const SRC_TAB_W = 230;

export type Row = {k: string; label: string; lvl: number; kind: 'file' | 'theory' | 'goal' | 'trans' | 'attempt';
  st?: Status; from?: Status; at?: K; obs?: number; h?: number; hi?: number; o?: number};
export const RH = 46;
export const TREE_TOP = PANE.tree.y + 18;
/** The tree view: one row per node; `h` (0..1) folds a row away; `obs` (0..1) stamps "(obsolete)". Returns row tops via rowTops. */
export const rowTops = (rows: Row[]) => {
  let y = TREE_TOP;
  return rows.map(r => { const t = y; y += RH * (r.h ?? 1); return t; });
};
const ATT: Record<string, {g: string; c: string}> = {
  proved: {g: '✓', c: W.proved}, unknown: {g: '?', c: W.unknown}, invalid: {g: '✗', c: W.invalid}, timeout: {g: '◷', c: W.timeout}, pending: {g: '·', c: C.line},
};
export const Tree: React.FC<{rows: Row[]; x?: number}> = ({rows, x = PANE.tree.x}) => {
  const S = useS();
  const tops = rowTops(rows);
  return (
    <>
      {rows.map((r, i) => {
        const h = r.h ?? 1;
        if (h <= 0.01) return null;
        const left = x + 22 + r.lvl * 34;
        const obs = r.obs ?? 0;
        const tint = obs > 0.5;
        let glyph: React.ReactNode = null;
        if (r.kind === 'goal' && r.st) {
          glyph = <GoalChip name={r.label} status={tint && r.st === 'proved' ? 'unknown' : r.st} from={r.from} at={r.at} size={24} />;
        } else if (r.kind === 'attempt' && r.st) {
          const flip = r.at === undefined || r.from === undefined ? 1 : S.ease(r.at, 12);
          const st = flip >= 0.5 ? r.st : r.from!;
          const a = ATT[tint ? 'unknown' : st];
          glyph = <span style={{display: 'inline-flex', alignItems: 'center', gap: 12}}>
            <span style={{display: 'inline-flex', width: 30, height: 30, borderRadius: 15, background: a.c, color: C.bg, alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 22}}>{a.g}</span>
            <span style={{fontFamily: FONT, fontSize: 26, color: C.text}}>{r.label}</span></span>;
        } else {
          glyph = <span style={{fontFamily: r.kind === 'trans' ? MONO : FONT, fontSize: 26, fontWeight: r.kind === 'trans' ? 500 : 700, color: r.kind === 'trans' ? C.teal : C.text}}>
            <span style={{color: C.dim, marginRight: 10, fontFamily: FONT}}>{r.kind === 'trans' ? '⑂' : '▾'}</span>{r.label}</span>;
        }
        return (
          <div key={r.k} style={{position: 'absolute', left: x + 4, top: tops[i], width: PANE.tree.w - 8, height: RH * h, overflow: 'hidden', opacity: (r.o ?? 1) * Math.min(1, h * 1.4), color: C.text}}>
            {r.hi ? <div style={{position: 'absolute', inset: 2, borderRadius: 8, background: rgba(C.blue, 0.25 * r.hi), border: `2px solid ${rgba(C.blue, 0.7 * r.hi)}`}} /> : null}
            <div style={{position: 'absolute', left: left - x - 4, top: 4, display: 'flex', alignItems: 'center', gap: 12, whiteSpace: 'nowrap', height: RH - 8}}>
              {glyph}
              {obs > 0 ? <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: W.unknown, opacity: obs, transform: `scale(${1 + 0.3 * (1 - obs)})`, display: 'inline-block'}}>(obsolete)</span> : null}
            </div>
          </div>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------- the daybook (S4-2, S5-3)
export const Daybook: React.FC<{x: number; y: number; w: number; h: number; open?: number; children?: React.ReactNode; label?: string}> = ({x, y, w, h, open = 1, children, label}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, color: C.text}}>
    {/* cover, opening like a lid */}
    <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, borderRadius: 14, background: '#e9dfc8', border: '4px solid #6b4f34', boxSizing: 'border-box', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 26, height: '100%', background: '#6b4f34'}} />
      {Array.from({length: Math.floor((h - 120) / 64)}).map((_, i) => <div key={i} style={{position: 'absolute', left: 40, right: 20, top: 108 + i * 64, height: 2, background: rgba('#8a7a60', 0.35)}} />)}
      <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, opacity: open}}>{children}</div>
    </div>
    <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, borderRadius: 14, background: '#5a3f28', border: '4px solid #3e2a1a', boxSizing: 'border-box',
      transformOrigin: '0 50%', transform: `perspective(1600px) rotateY(${-100 * open}deg)`, opacity: open < 0.98 ? 1 : 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: FONT, fontSize: 34, fontWeight: 800, color: '#e9dfc8'}}>{open < 0.5 ? 'daybook' : ''}</div>
    {label ? <div style={{position: 'absolute', left: 0, top: h + 12, width: w, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>{label}</div> : null}
  </div>
);

/** A frame tagged *example output* around tool output lines. */
export const Out: React.FC<{x: number; y: number; w: number; code: string; show?: number; size?: number; o?: number; hl?: number[]; hlColor?: string; tag?: string; title?: string}> =
  ({x, y, w, code, show = 1, size = 26, o = 1, hl, hlColor, tag = 'example output', title}) => (
    <CodeBox x={x} y={y} w={w} code={code} lang="plain" size={size} tag={tag} title={title} show={show} o={o} hl={hl} hlColor={hlColor} />
  );

export {interpolate, CL};
