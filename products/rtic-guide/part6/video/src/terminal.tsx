// Other Chips, Other Versions: its own pieces.
//   P, PRIO                 the airport-terminal palette (outline header) and the series priority scale
//   Fx, Illus, Lab, Src     effect wrapper, "illustration" tag, small labels, source tag
//   rust, CodePane, Console series code pane (Rust colours) and console strip
//   TaskChip (R2), Badge (R3), CabinCase (R1)     the recurring elements; R4 is kit.Ring
//   MaskTimeline            the t1-t4 lanes (S0201, S0202 only)
//   DiffBlock               removed / added lines in the diff colours
import React from 'react';
import {HtmlInCanvas, interpolate} from 'remotion';
import {C, FONT, MONO, rgba, useS, CL} from './kit';

export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

// ---------------------------------------------------------------- palette
export const P = {
  floor: '#0f1720', glass: '#9fc3d6', amber: '#f2b84b',
  arm: '#b87333', rv: '#4fb39a', v1: '#b08aa6', v2: '#3fc1c9',
  A: '#3fb6a8', B: '#f08a5d', C: '#a78bfa', D: '#8bd17c', idle: '#6c7780', badge: '#6a8fd8',
  rem: '#e06c75', remBg: '#3a1f24', add: '#98c379', addBg: '#1f3324',
  text: '#ecebe6', muted: '#8e9aa3',
  shell: '#1f5d60', shellDark: '#123c3e', shellLight: '#2f8287', foam: '#0e2324', paper: '#efe8d8', ink: '#2a2622',
  wall: '#141d27', wall2: '#1a2532', night: '#0a1220',
};
export const PRIO = ['#6e7681', '#58a6ff', '#3fb950', '#d29922', '#f78166', '#bc8cff'];
export const TASK: Record<string, string> = {A: P.A, B: P.B, C: P.C, D: P.D, idle: P.idle};

// ---------------------------------------------------------------- wrappers and labels
export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode; style?: React.CSSProperties}> = ({x = 0, y = 0, w: w0, h: h0, effects, children, style}) => {
  // HtmlInCanvas needs whole-pixel sizes
  const w = Math.max(1, Math.ceil(w0)), h = Math.max(1, Math.ceil(h0));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...style}}>
      {effects.length ? (
        <HtmlInCanvas width={w} height={h} effects={effects}>
          <div style={{position: 'relative', width: w, height: h}}>{children}</div>
        </HtmlInCanvas>
      ) : <div style={{position: 'relative', width: w, height: h}}>{children}</div>}
    </div>
  );
};
export const Illus: React.FC<{x: number; y: number; t?: string; at?: K; d?: number}> = ({x, y, t = 'illustration', at, d = 0}) => {
  const S = useS();
  if (at !== undefined && !S.on(at, d)) return null;
  const o = at !== undefined ? S.lin(at, 12, d) : 1;
  return <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 19, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap', background: rgba(C.bg, 0.6)}}>{t}</div>;
};
export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; right?: boolean; o?: number; mono?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 26, w, center, right, o = 1, mono, wt = 700, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : right ? 'right' : undefined, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: wt, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
);
/** Where a figure or listing comes from, bottom left. */
const SHOW_SOURCE = false; // the video stands alone: nothing on screen names the document it came from
export const Src: React.FC<{at?: K; d?: number; children: React.ReactNode; x?: number; y?: number}> = ({at = 0, d = 0, children, x = 100, y = 984}) => {
  const S = useS();
  if (!SHOW_SOURCE || !S.on(at, d)) return null;
  return <div style={{position: 'absolute', left: x, top: y, opacity: S.lin(at, 12, d), fontFamily: FONT, fontSize: 21, fontWeight: 600, fontStyle: 'italic', color: rgba(C.dim, 0.9), whiteSpace: 'nowrap'}}>
    <span style={{fontStyle: 'normal', fontWeight: 800, color: rgba(C.brass, 0.85), marginRight: 10, letterSpacing: 1.5, fontSize: 17}}>SOURCE</span>{children}
  </div>;
};
/** Text that types in from a cue, character by character. */
export const Type: React.FC<{text: string; at: K; d?: number; cps?: number; style?: React.CSSProperties}> = ({text, at, d = 0, cps = 40, style}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const n = Math.min(text.length, Math.floor(((S.f - S.at(at, d)) / 30) * cps));
  return <span style={style}>{text.slice(0, n)}</span>;
};

// ---------------------------------------------------------------- code: series Rust colours
export const RC = {kw: '#ff7b72', ty: '#d2a8ff', str: '#a5d6ff', com: '#8b949e', num: '#79c0ff', fn: '#ffa657', text: '#e6edf3'};
const KW = new Set(['fn', 'let', 'mut', 'use', 'mod', 'unsafe', 'extern', 'loop', 'if', 'else', 'async', 'await', 'move', 'return', 'as', 'pub', 'struct', 'type', 'impl', 'match', 'self', 'super', 'crate', 'true', 'false', 'in', 'for', 'while', 'const', 'static']);
const TOK = /(\/\/.*$)|(#!?\[[^\]]*\]?\]?)|(r?"(?:[^"\\]|\\.)*")|(\b\d[\d_]*(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*!?)|(\s+)|(.)/g;
/** Colours one line of Rust. */
export const rust = (line: string, key: string | number = 0): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  let m: RegExpExecArray | null; TOK.lastIndex = 0; let i = 0;
  while ((m = TOK.exec(line))) {
    const [t, com, attr, str, num, id] = m;
    let c: string | undefined;
    if (com) c = RC.com;
    else if (attr) c = RC.ty;
    else if (str) c = RC.str;
    else if (num) c = RC.num;
    else if (id) {
      const next = line.slice(TOK.lastIndex).trimStart()[0];
      if (id.endsWith('!')) c = RC.fn;
      else if (KW.has(id)) c = RC.kw;
      else if (/^[A-Z]/.test(id)) c = RC.ty;
      else if (next === '(') c = RC.fn;
    }
    out.push(c ? <span key={`${key}_${i++}`} style={{color: c}}>{t}</span> : t);
    if (m[0] === '') TOK.lastIndex++;
  }
  return out;
};

export type HL = {at: K; a: number; b: number; c?: string; d?: number};
/** The series code pane: panel ground, mono, Rust colours. hl lights lines a..b (1-based) from its cue until the next hl.
    tag marks an excerpt; edge colours the left rule (version 1 mauve, version 2 teal). */
export const CodePane: React.FC<{x: number; y: number; w: number; lines: string[]; s?: number; hl?: HL[]; title?: string; tag?: string; edge?: string; o?: number; marks?: Record<number, React.ReactNode>; lh?: number; style?: React.CSSProperties; dimRest?: number}> =
  ({x, y, w, lines, s = 22, hl = [], title, tag, edge, o = 1, marks = {}, lh = 1.45, style, dimRest = 0.55}) => {
    const S = useS();
    let cur: HL | null = null;
    hl.forEach(h => { if (S.on(h.at, h.d || 0)) cur = h; });
    const H = cur as HL | null;
    const p = H ? S.lin(H.at, 8, H.d || 0) : 0;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, boxSizing: 'border-box', borderRadius: 14, background: C.panel, border: `1.5px solid ${C.line}`, borderLeft: edge ? `7px solid ${edge}` : `1.5px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden', ...style}}>
        {title || tag ? <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: MONO, fontSize: s * 0.74, fontWeight: 700, color: C.dim, padding: `${s * 0.36}px ${s * 0.8}px`, borderBottom: `1px solid ${C.line}`, background: '#11161d'}}>
          <span>{title}</span>
          {tag ? <span style={{fontFamily: FONT, fontStyle: 'italic', fontWeight: 600, fontSize: s * 0.74, color: C.dim}}>{tag}</span> : null}
        </div> : null}
        <div style={{padding: `${s * 0.5}px 0`}}>
          {lines.map((ln, i) => {
            const n = i + 1;
            const inHL = H && H.a > 0 && n >= H.a && n <= H.b;
            const op = H && H.a > 0 ? (inHL ? 1 : 1 - dimRest * p) : 1;
            const hc = (H && H.c) || C.gold;
            return (
              <div key={i} style={{position: 'relative', fontFamily: MONO, fontSize: s, lineHeight: lh, whiteSpace: 'pre', color: RC.text, opacity: op, padding: `0 ${s * 0.8}px`, borderLeft: `5px solid ${inHL ? rgba(hc, p) : 'transparent'}`, background: inHL ? rgba(hc, 0.1 * p) : undefined}}>
                {rust(ln || ' ', i)}
                {marks[n] ?? null}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

/** The series console strip: the command line muted, output in green. */
export const Console: React.FC<{x: number; y: number; w: number; lines: {t: string; at?: K; d?: number; out?: boolean}[]; s?: number}> = ({x, y, w, lines, s = 24}) => {
  const S = useS();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', background: '#0a0d12', border: `1.5px solid ${C.line}`, borderRadius: 10, padding: `${s * 0.5}px ${s * 0.8}px`}}>
      {lines.map((l, i) => {
        if (l.at !== undefined && !S.on(l.at, l.d || 0)) return <div key={i} style={{height: s * 1.5}} />;
        const n = l.at === undefined ? l.t.length : Math.min(l.t.length, Math.floor(((S.f - S.at(l.at, l.d || 0)) / 30) * 42));
        return <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.5, whiteSpace: 'pre', color: l.out ? '#7ee787' : C.dim}}>{l.t.slice(0, n)}</div>;
      })}
    </div>
  );
};

// ---------------------------------------------------------------- R2 task chips, R3 the badge
/** R2: a rounded chip lettered A-D with its priority numeral. idle is a grey bar at 0. */
export const TaskChip: React.FC<{t: string; p?: number; s?: number; o?: number; dim?: number; style?: React.CSSProperties}> = ({t, p, s = 1, o = 1, dim = 0, style}) => {
  const col = TASK[t] || P.idle;
  if (t === 'idle') return (
    <div style={{display: 'inline-flex', alignItems: 'center', gap: 8 * s, opacity: o, ...style}}>
      <div style={{width: 70 * s, height: 16 * s, borderRadius: 8 * s, background: P.idle}} />
      <span style={{fontFamily: MONO, fontSize: 20 * s, fontWeight: 700, color: P.idle}}>0</span>
    </div>
  );
  return (
    <div style={{display: 'inline-flex', alignItems: 'center', gap: 8 * s, height: 50 * s, padding: `0 ${12 * s}px 0 ${14 * s}px`, borderRadius: 25 * s, background: `linear-gradient(180deg, ${rgba(col, 0.95)}, ${rgba(col, 0.75)})`, border: `${2 * s}px solid ${rgba('#ffffff', 0.35)}`, boxShadow: `0 ${6 * s}px ${14 * s}px rgba(0,0,0,0.4)`, opacity: o, filter: dim ? `saturate(${1 - 0.8 * dim}) brightness(${1 - 0.45 * dim})` : undefined, ...style}}>
      <span style={{fontFamily: FONT, fontSize: 30 * s, fontWeight: 900, color: '#0d1117', lineHeight: 1}}>{t}</span>
      {p !== undefined ? <span style={{fontFamily: MONO, fontSize: 19 * s, fontWeight: 700, color: '#0d1117', background: rgba('#ffffff', 0.55), borderRadius: 9 * s, padding: `${1 * s}px ${7 * s}px`, lineHeight: 1.2}}>{p}</span> : null}
    </div>
  );
};
/** R3: R as a slate-blue enamel badge with its ceiling under the letter. */
export const Badge: React.FC<{ceil?: number; s?: number; o?: number; style?: React.CSSProperties}> = ({ceil, s = 1, o = 1, style}) => (
  <div style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: 64 * s, height: 74 * s, borderRadius: `${14 * s}px ${14 * s}px ${32 * s}px ${32 * s}px`, background: `radial-gradient(circle at 35% 30%, ${rgba('#ffffff', 0.35)}, transparent 45%), ${P.badge}`, border: `${3 * s}px solid #c9d6f2`, boxShadow: `0 ${6 * s}px ${14 * s}px rgba(0,0,0,0.45)`, opacity: o, ...style}}>
    <span style={{fontFamily: FONT, fontSize: 32 * s, fontWeight: 900, color: '#f4f7ff', lineHeight: 1}}>R</span>
    {ceil !== undefined ? <span style={{fontFamily: MONO, fontSize: 15 * s, fontWeight: 700, color: '#f4f7ff', lineHeight: 1.2, marginTop: 2 * s}}>π {ceil}</span> : null}
  </div>
);

// ---------------------------------------------------------------- R1 the cabin case
export type Patch = {icon: 'lamp' | 'head' | 'card' | 'loop'; label: string; p: number};
const PatchIcon: React.FC<{icon: Patch['icon']}> = ({icon}) => {
  const st = {stroke: '#f6efd9', strokeWidth: 4, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  if (icon === 'lamp') return <g><rect x={-14} y={-20} width={28} height={40} rx={5} {...st} /><circle cx={0} cy={-6} r={7} fill={P.amber} /><line x1={-6} y1={10} x2={6} y2={10} {...st} /></g>;
  if (icon === 'head') return <g><rect x={-16} y={-10} width={32} height={26} rx={6} {...st} /><line x1={-7} y1={-10} x2={-7} y2={-22} {...st} /><line x1={7} y1={-10} x2={7} y2={-22} {...st} /></g>;
  if (icon === 'card') return <g><rect x={-15} y={-20} width={30} height={40} rx={3} {...st} /><line x1={-8} y1={-9} x2={8} y2={-9} {...st} /><line x1={-4} y1={0} x2={8} y2={0} {...st} /><line x1={-4} y1={9} x2={6} y2={9} {...st} /></g>;
  return <g><rect x={-20} y={-14} width={40} height={28} rx={14} {...st} /><rect x={-6} y={-22} width={12} height={9} rx={2} fill="#f6efd9" /></g>;
};
const PATCH_C = ['#3d6b4f', '#2f5e7a', '#7a4b2f', '#5a3f74'];
/** R1: a dark-teal hard-shell cabin case. lid: 0 open .. 1 closed; upright: 0 lying .. 1 standing on its wheels.
    glow brightens the contents; patches press onto the lid. Contents: four chips, badge R, a priority list. */
export const CabinCase: React.FC<{x: number; y: number; s?: number; lid?: number; upright?: number; glow?: number; patches?: Patch[]; chips?: {t: string; p: number}[]; ceil?: number}> =
  ({x, y, s = 1, lid = 0, upright = 0, glow = 0, patches = [], chips = [], ceil}) => {
    const W = 640, LH = 300, BH = 300;
    // the lid swings down over the tray: shown by squashing the open lid upward and laying a closed lid over the tray
    const open = 1 - lid;
    const lidFace = (
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: LH, borderRadius: 34, background: `linear-gradient(180deg, ${P.shellLight}, ${P.shell} 40%, ${P.shellDark})`, border: '4px solid #0c2a2b', boxShadow: 'inset 0 0 0 10px rgba(255,255,255,0.04)'}}>
        {[0.25, 0.5, 0.75].map(f => <div key={f} style={{position: 'absolute', left: W * f - 3, top: 26, width: 6, height: LH - 52, borderRadius: 3, background: 'rgba(255,255,255,0.06)'}} />)}
        <svg width={W} height={LH} style={{position: 'absolute', left: 0, top: 0}}>
          {patches.map((pt, i) => {
            const cx = 110 + i * 140, cy = LH / 2 - 6;
            const q = pt.p;
            if (q <= 0) return null;
            const sc = 1.5 - 0.5 * q;
            return <g key={i} transform={`translate(${cx},${cy}) scale(${sc})`} opacity={Math.min(1, q * 1.5)}>
              <circle r={50} fill={PATCH_C[i]} stroke="#f6efd9" strokeWidth={3} strokeDasharray="5 5" />
              <PatchIcon icon={pt.icon} />
            </g>;
          })}
        </svg>
        {patches.map((pt, i) => pt.p > 0.6 ? <div key={i} style={{position: 'absolute', left: 110 + i * 140 - 80, top: LH / 2 + 52, width: 160, textAlign: 'center', fontFamily: FONT, fontSize: 21, fontWeight: 700, color: '#f6efd9', opacity: (pt.p - 0.6) / 0.4}}>{pt.label}</div> : null)}
      </div>
    );
    const tray = (
      <div style={{position: 'absolute', left: 0, top: LH - 8, width: W, height: BH, borderRadius: 30, background: `linear-gradient(180deg, ${P.shellDark}, ${P.shell})`, border: '4px solid #0c2a2b'}}>
        <div style={{position: 'absolute', left: 22, top: 20, right: 22, bottom: 24, borderRadius: 20, background: P.foam, boxShadow: 'inset 0 6px 18px rgba(0,0,0,0.6)', filter: `brightness(${1 + 0.35 * glow})`}}>
          {chips.map((c, i) => (
            <div key={c.t} style={{position: 'absolute', left: 24 + (i % 2) * 150, top: 24 + Math.floor(i / 2) * 78, padding: 6, borderRadius: 30, background: 'rgba(0,0,0,0.35)'}}><TaskChip t={c.t} p={c.p} s={0.95} /></div>
          ))}
          <div style={{position: 'absolute', left: 330, top: 30, padding: 6, borderRadius: 18, background: 'rgba(0,0,0,0.35)'}}><Badge ceil={ceil} s={1.05} /></div>
          <div style={{position: 'absolute', left: 430, top: 22, width: 130, padding: '10px 14px', borderRadius: 10, background: '#e9e3d3', fontFamily: MONO, fontSize: 18, color: P.ink, lineHeight: 1.5, boxShadow: '0 4px 10px rgba(0,0,0,0.4)'}}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 15, letterSpacing: 1}}>PRIORITIES</div>
            {[...chips].sort((a, b) => b.p - a.p).map(c => <div key={c.t}><b style={{color: TASK[c.t] === P.D ? '#3d7a2f' : undefined}}>{c.t}</b> {c.p}</div>)}
          </div>
        </div>
        <div style={{position: 'absolute', left: W / 2 - 70, top: BH - 14, width: 140, height: 18, borderRadius: 9, background: '#0c2a2b'}} />
      </div>
    );
    const closedLid = (
      <div style={{position: 'absolute', left: 0, top: LH - 8, width: W, height: BH, transformOrigin: '50% 0%', transform: `scaleY(${lid})`, opacity: lid > 0.02 ? 1 : 0}}>
        {React.cloneElement(lidFace, {style: {...lidFace.props.style, height: BH}})}
      </div>
    );
    const standing = upright > 0;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: W, height: LH + BH + 60, transform: `scale(${s})`, transformOrigin: '0 0', perspective: 1400}}>
        <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 100%', transform: standing ? `translateY(${-upright * 36}px)` : undefined}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: W, height: LH, transformOrigin: '50% 100%', transform: `scaleY(${Math.max(0.001, open)})`, opacity: open > 0.02 ? 1 : 0}}>{lidFace}</div>
          {lid < 1 ? tray : null}
          {lid > 0 ? closedLid : null}
          {standing ? <>
            <div style={{position: 'absolute', left: W / 2 - 110, top: LH - 8 - 120 * upright, width: 220, height: 120 * upright, opacity: upright}}>
              <div style={{position: 'absolute', left: 20, top: 0, width: 14, height: '100%', background: '#9aa4ad', borderRadius: 4}} />
              <div style={{position: 'absolute', right: 20, top: 0, width: 14, height: '100%', background: '#9aa4ad', borderRadius: 4}} />
              <div style={{position: 'absolute', left: 14, top: -10, width: 192, height: 22, background: '#2a3138', borderRadius: 10}} />
            </div>
            {[90, W - 130].map(wx => <div key={wx} style={{position: 'absolute', left: wx, top: LH + BH - 14, width: 40, height: 40, borderRadius: 20, background: '#1b1f24', border: '6px solid #3b434c', opacity: upright}} />)}
          </> : null}
        </div>
      </div>
    );
  };

// ---------------------------------------------------------------- the masking timeline (S0201, S0202)
export type Lane = {k: string; name: string; prio: number; c: string};
export type Seg = {lane: string; a: number; b: number; kind: 'run' | 'wait' | 'pre'};
/** Lanes of tasks over the source's moments; segments are clipped at `cursor` (time). */
export const MaskTimeline: React.FC<{x: number; y: number; w: number; lanes: Lane[]; segs: Seg[]; cursor: number; t0?: number; t1?: number; lit?: number[]; band?: {lane: string; a: number; b: number; label: string}; laneH?: number; children?: React.ReactNode}> =
  ({x, y, w, lanes, segs, cursor, t0 = -0.6, t1 = 5.6, lit = [], band, laneH = 62, children}) => {
    const LW = 150;
    const tx = (t: number) => LW + ((t - t0) / (t1 - t0)) * (w - LW - 20);
    const ly = (k: string) => lanes.findIndex(l => l.k === k) * laneH + laneH / 2;
    const H = lanes.length * laneH;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: H + 50}}>
        <svg width={w} height={H + 50} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {lanes.map((l, i) => <g key={l.k}>
            <line x1={LW} y1={i * laneH + laneH / 2} x2={w - 20} y2={i * laneH + laneH / 2} stroke={rgba('#ffffff', 0.08)} strokeWidth={2} />
          </g>)}
          {band && cursor > band.a ? (() => {
            const b = Math.min(band.b, cursor);
            return <g>
              <rect x={tx(band.a)} y={ly(band.lane) - laneH / 2 + 6} width={tx(b) - tx(band.a)} height={laneH - 12} rx={6} fill={rgba(P.amber, 0.16)} stroke={rgba(P.amber, 0.7)} strokeWidth={2} strokeDasharray="8 6" />
              <text x={tx(band.a) + 10} y={ly(band.lane) - laneH / 2 + 2} fill={P.amber} fontFamily={FONT} fontWeight={800} fontSize={20}>{band.label}</text>
            </g>;
          })() : null}
          {[1, 2, 3, 4].map(k => {
            const on = lit.includes(k);
            return <g key={k}>
              <line x1={tx(k)} y1={-8} x2={tx(k)} y2={H + 8} stroke={on ? rgba(C.gold, 0.85) : rgba('#ffffff', 0.18)} strokeWidth={on ? 3 : 2} strokeDasharray="4 6" />
              <text x={tx(k)} y={H + 38} textAnchor="middle" fill={on ? C.gold : rgba(C.dim, 0.6)} fontFamily={MONO} fontWeight={700} fontSize={26}>{on ? `t${k}` : '·'}</text>
            </g>;
          })}
          {segs.map((sg, i) => {
            if (cursor <= sg.a) return null;
            const b = Math.min(sg.b, cursor);
            const col = lanes.find(l => l.k === sg.lane)!.c;
            const yy = ly(sg.lane);
            if (sg.kind === 'run') return <rect key={i} x={tx(sg.a)} y={yy - 14} width={Math.max(0, tx(b) - tx(sg.a))} height={28} rx={8} fill={col} />;
            return <line key={i} x1={tx(sg.a)} y1={yy} x2={tx(b)} y2={yy} stroke={col} strokeWidth={8} strokeDasharray="10 9" strokeLinecap="round" opacity={0.85} />;
          })}
        </svg>
        {lanes.map((l, i) => (
          <div key={l.k} style={{position: 'absolute', left: 0, top: i * laneH + laneH / 2 - 18, width: LW - 18, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 10, fontFamily: FONT, fontWeight: 800, fontSize: 26, color: l.c}}>
            <span>{l.name}</span><span style={{fontFamily: MONO, fontSize: 20, color: C.bg, background: PRIO[l.prio] || P.idle, borderRadius: 8, padding: '1px 8px'}}>{l.prio}</span>
          </div>
        ))}
        {children}
      </div>
    );
  };
/** x of time t in a MaskTimeline of width w (same mapping as the component). */
export const mtx = (w: number, t: number, t0 = -0.6, t1 = 5.6) => 150 + ((t - t0) / (t1 - t0)) * (w - 150 - 20);

// ---------------------------------------------------------------- diffs
export const DiffBlock: React.FC<{lines: string[]; s?: number; lh?: number; kind?: 'auto' | 'rem' | 'add'; marks?: Record<number, React.ReactNode>; reveal?: number}> = ({lines, s = 15, lh = 1.32, kind = 'auto', marks = {}, reveal = 1}) => {
  const n = Math.ceil(lines.length * reveal);
  return <div>
    {lines.slice(0, n).map((l, i) => {
      const k = kind === 'auto' ? (l.startsWith('+') ? 'add' : l.startsWith('-') ? 'rem' : l.startsWith('@@') ? 'hunk' : 'ctx') : kind;
      const col = k === 'add' ? P.add : k === 'rem' ? P.rem : k === 'hunk' ? '#79c0ff' : '#6b655c';
      const bg = k === 'add' ? P.addBg : k === 'rem' ? P.remBg : 'transparent';
      return <div key={i} style={{position: 'relative', fontFamily: MONO, fontSize: s, lineHeight: lh, whiteSpace: 'pre', color: col, background: bg, padding: '0 8px'}}>{(kind === 'rem' ? '-' : kind === 'add' ? '+' : '') + (l || ' ')}{marks[i] ?? null}</div>;
    })}
  </div>;
};

export {interpolate, CL};
