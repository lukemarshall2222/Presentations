// One Module, Whole System: the pieces every scene draws from.
//   H, SERIF, HAND          the house's palette (outline header) and its two lettering faces
//   Fx, Illus, Lab, Sheet   effect wrapper, "illustration" tag (bottom left), labels, a walnut drawing sheet
//   paintRust, CodePanel    R3: the code panel (series Rust colours) with its bookplate #[app] and brass underline
//   Console                 the series console strip: run command muted, output green
//   Bell, BellBoard         R1: the servants' bell board (enamel windows, drop flags, bells on springs, brass pins)
//   House geometry          R2: the house elevation (three storeys and a cellar), rooms and copper wires
//   Porter, Figure, Chair   the night porter (idle) and a walking servant (a task)
import React from 'react';
import {HtmlInCanvas} from 'remotion';
import {loadFont as loadSerif} from '@remotion/google-fonts/EBGaramond';
import {loadFont as loadHand} from '@remotion/google-fonts/Caveat';
import {C, FONT, MONO, PRIO, rgba, useS} from './kit';

const serif = loadSerif('normal', {weights: ['500', '600', '700'], subsets: ['latin']});
const hand = loadHand('normal', {weights: ['500', '700'], subsets: ['latin']});
export const SERIF = serif.fontFamily;
export const HAND = hand.fontFamily;

export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/** The house world's palette (outline, "Palette"), layered on the series ground. */
export const H = {
  walnut: '#16110d', panel: '#211a14', panel2: '#2a2119', brass: '#c9a24a', brassL: '#e2c27a', enamel: '#efe9dc',
  flag: '#c8453a', copper: '#b87333', hw: '#6f9fd0', sw: '#8fb98a', idle: '#9a9184',
  ink: '#d8cdb8', inkDim: '#8a7f6e', mahogany: '#4a2216', mahogany2: '#61301e', enamelInk: '#2a1f18', glass: '#cfd8d3',
};

// ---------------------------------------------------------------- wrappers and labels
export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode; style?: React.CSSProperties}> = ({x = 0, y = 0, w: w0, h: h0, effects, children, style}) => {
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

/** "illustration": small, bottom left, on anything drawn for the video rather than taken from the source. */
export const Illus: React.FC<{x?: number; y?: number; at?: K; d?: number; t?: string}> = ({x = 100, y = 984, at, d = 0, t = 'illustration'}) => {
  const S = useS();
  if (at !== undefined && !S.on(at, d)) return null;
  const o = at !== undefined ? S.lin(at, 12, d) : 1;
  return <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 18, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '2px 9px', whiteSpace: 'nowrap', background: rgba(C.bg, 0.6)}}>{t}</div>;
};

export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; right?: boolean; o?: number; mono?: boolean; serif?: boolean; hand?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, c = C.text, s = 28, w, center, right, o = 1, mono, serif: sf, hand: hd, wt = 600, style, children}) => (
    o <= 0 ? null :
    <div style={{position: 'absolute', left: center && w === undefined ? x - 500 : right && w === undefined ? x - 1000 : x, top: y, width: w ?? (center || right ? 1000 : undefined),
      textAlign: center ? 'center' : right ? 'right' : undefined, fontFamily: mono ? MONO : sf ? SERIF : hd ? HAND : FONT, fontSize: s, fontWeight: wt, color: c,
      whiteSpace: w ? undefined : 'pre', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
  );

/** An on-screen note that arrives on a cue: a short line of plain text with a coloured tick. */
export const Note: React.FC<{x: number; y: number; at?: K; d?: number; c?: string; s?: number; w?: number; out?: K; children?: React.ReactNode}> = ({x, y, at = 0, d = 0, c = H.brass, s = 30, w = 760, out, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d);
  const o = Math.min(1, p * 1.5) * (out === undefined ? 1 : 1 - S.lin(out, 10));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: `translateX(${(1 - p) * -24}px)`, display: 'flex', gap: 16, alignItems: 'baseline', fontFamily: FONT, fontSize: s, fontWeight: 600, color: C.text, lineHeight: 1.3}}>
      <div style={{width: 12, height: 12, borderRadius: 3, background: c, flex: 'none', transform: 'translateY(-3px)'}} />
      <div>{children}</div>
    </div>
  );
};
/** inline code in prose */
export const M: React.FC<{c?: string; children?: React.ReactNode}> = ({c = '#d2a8ff', children}) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c, fontWeight: 600}}>{children}</span>;

/** A walnut drawing sheet: the house world's paper. */
export const Sheet: React.FC<{x: number; y: number; w: number; h: number; o?: number; r?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w, h, o = 1, r = 10, children, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, borderRadius: r, background: `radial-gradient(ellipse at 30% 20%, ${H.panel2}, ${H.panel} 60%, ${H.walnut})`, border: `1.5px solid ${rgba(H.brass, 0.35)}`, boxShadow: '0 24px 60px rgba(0,0,0,0.55)', ...style}}>{children}</div>
);

// ---------------------------------------------------------------- R3: code panel
const RK = /^(mod|use|struct|fn|let|async|await|loop|if|else|as|mut|pub|impl|return|true|false|super|self|crate|static|const|move|match|where|type|enum|unsafe|dyn|in|for|while)$/;
const RT = /^(i8|i16|i32|i64|u8|u16|u32|u64|usize|isize|bool|char|str|f32|f64)$/;
export const RC = {kw: '#ff7b72', type: '#d2a8ff', str: '#a5d6ff', com: '#8b949e', num: '#79c0ff', fn: '#ffa657', text: C.text};
/** Series Rust colours for one line. */
export const paintRust = (ln: string): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  const re = /(\/\/.*$|"(?:[^"\\]|\\.)*"|#!?\[|'static|'[a-z]\w*|\b\d+\b|[A-Za-z_]\w*!?|::|->|\s+|.)/g;
  let m: RegExpExecArray | null; let k = 0; let attr = false;
  const push = (t: string, c: string, it = false) => out.push(<span key={k++} style={{color: c, fontStyle: it ? 'italic' : undefined}}>{t}</span>);
  while ((m = re.exec(ln))) {
    const t = m[0];
    const next = ln.slice(m.index + t.length).trimStart()[0];
    if (t.startsWith('//')) push(t, RC.com, true);
    else if (t.startsWith('"')) push(t, RC.str);
    else if (/^#!?\[$/.test(t)) { push(t, RC.type); attr = true; continue; }
    else if (attr && /^[A-Za-z_]/.test(t)) { push(t, RC.type); if (next !== ':') attr = false; continue; }
    else if (t.startsWith("'")) push(t, RC.kw);
    else if (/^\d/.test(t)) push(t, RC.num);
    else if (/!$/.test(t) && /^[a-z_]/.test(t)) push(t, RC.fn);
    else if (RK.test(t)) push(t, RC.kw);
    else if (RT.test(t) || /^[A-Z]/.test(t)) push(t, RC.type);
    else if (/^[a-z_]\w*$/.test(t) && next === '(') push(t, RC.fn);
    else if (t === '->') push(t, RC.kw);
    else push(t, RC.text);
    if (!/^\s+$/.test(t) && t !== '::') attr = attr && t === ':';
  }
  return out;
};
export type HLR = {at: K; a: number; b: number; until?: K; c?: string};
export const codeLH = 1.5;
/** Middle of line i (0-based) of a CodePanel at y with font size s. */
export const codeLineY = (y: number, s: number, i: number) => y + 22 + s * 0.7 + (i + 0.5) * s * codeLH;
export const codeColX = (x: number, s: number, c: number) => x + s * 1.1 + c * s * 0.6;
/** R3: a dark page with a thin gilt rule and the bookplate #[app]. hl lights lines a..b (1-based) with a brass underline;
    red lights lines in error red; swap replaces a line's text from a cue; dimTo fades unlit lines. */
export const CodePanel: React.FC<{x: number; y: number; w: number; h?: number; s?: number; code: string; hl?: HLR[]; red?: {at: K; a: number; b: number}[];
  swap?: {at: K; line: number; text: string}[]; o?: number; plate?: boolean; title?: string; style?: React.CSSProperties; mark?: {at: K; line: number; from: number; len: number; until?: K}[]}> =
  ({x, y, w, h, s = 24, code, hl = [], red = [], swap = [], o = 1, plate = true, title, style, mark = []}) => {
    const S = useS();
    if (o <= 0) return null;
    const lines = code.split('\n');
    let cur: HLR | null = null;
    hl.forEach(hh => { if (S.on(hh.at) && !(hh.until !== undefined && S.on(hh.until))) cur = hh; });
    const ch = cur as HLR | null;
    const p = ch ? S.lin(ch.at, 8) : 0;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 12, background: C.panel, border: `1.5px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', ...style}}>
        <div style={{position: 'absolute', inset: 8, border: `1px solid ${rgba(H.brass, 0.55)}`, borderRadius: 7, pointerEvents: 'none'}} />
        {plate ? <div style={{position: 'absolute', right: 22, top: -16, fontFamily: MONO, fontSize: 18, fontWeight: 700, color: H.enamelInk, background: `linear-gradient(180deg, ${H.brassL}, ${H.brass})`, borderRadius: 4, padding: '2px 12px', boxShadow: '0 3px 8px rgba(0,0,0,0.5)'}}>#[app]</div> : null}
        {title ? <div style={{position: 'absolute', left: 24, top: -14, fontFamily: FONT, fontSize: 17, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, background: C.panel, padding: '0 8px'}}>{title}</div> : null}
        <div style={{padding: `${22 + s * 0.7}px 0 ${22 + s * 0.5}px`}}>
          {lines.map((ln0, i) => {
            let ln = ln0;
            swap.forEach(sw => { if (sw.line === i + 1 && S.on(sw.at)) ln = sw.text; });
            const inHL = ch && i + 1 >= ch.a && i + 1 <= ch.b;
            const isRed = red.some(r => S.on(r.at) && i + 1 >= r.a && i + 1 <= r.b);
            const rp = Math.max(0, ...red.filter(r => i + 1 >= r.a && i + 1 <= r.b).map(r => S.lin(r.at, 10)));
            const hc = (ch && ch.c) || H.brass;
            const mk = mark.find(mm => mm.line === i + 1 && S.on(mm.at) && !(mm.until !== undefined && S.on(mm.until)));
            const mp = mk ? S.ease(mk.at, 14) : 0;
            return (
              <div key={i} style={{position: 'relative', fontFamily: MONO, fontSize: s, lineHeight: codeLH, whiteSpace: 'pre', color: C.text, padding: `0 ${s * 1.1}px`,
                opacity: ch && !inHL ? 1 - 0.45 * p : 1, background: isRed ? rgba(C.red, 0.16 * rp) : undefined, textShadow: isRed ? `0 0 ${12 * rp}px ${rgba(C.red, 0.9)}` : undefined}}>
                {mk ? <div style={{position: 'absolute', left: s * 1.1 + mk.from * s * 0.6 - 6, top: 2, width: mk.len * s * 0.6 * mp + 12, height: s * codeLH - 4, borderRadius: 6, background: rgba(H.brass, 0.22), border: `1.5px solid ${rgba(H.brass, 0.9 * mp)}`}} /> : null}
                <span style={{position: 'relative'}}>{isRed && rp > 0.5 ? <span style={{color: C.red}}>{ln || ' '}</span> : paintRust(ln || ' ')}</span>
                {inHL ? <div style={{position: 'absolute', left: s * 1.1, bottom: 1, height: 3, borderRadius: 2, width: Math.min(ln.replace(/\s+$/, '').length * s * 0.6, w - s * 2.4) * p, background: hc, boxShadow: `0 0 8px ${rgba(hc, 0.6)}`}} /> : null}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

// ---------------------------------------------------------------- console strip
export type CLine = {t: string; at?: K; d?: number};
/** Series console: a darker strip; the run command in muted text, then output lines in green, each printing on its cue. */
export const Console: React.FC<{x: number; y: number; w: number; h?: number; s?: number; cmd?: string; cmdShow?: number; cmdAt?: K; lines: CLine[]; o?: number; style?: React.CSSProperties; cmdColor?: string}> =
  ({x, y, w, h, s = 24, cmd, cmdShow, cmdAt, lines, o = 1, style, cmdColor = C.dim}) => {
    const S = useS();
    if (o <= 0) return null;
    const cs = cmd === undefined ? '' : cmdShow !== undefined ? cmd.slice(0, Math.round(cmd.length * clamp01(cmdShow))) : cmd;
    const cmdOn = cmdAt === undefined || S.on(cmdAt);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', background: C.console, border: `1px solid ${C.line}`, borderRadius: 8, padding: `${s * 0.6}px ${s * 0.9}px`, boxShadow: '0 14px 36px rgba(0,0,0,0.5)', overflow: 'hidden', ...style}}>
        {cmd !== undefined && cmdOn ? <div style={{fontFamily: MONO, fontSize: s, lineHeight: 1.45, color: cmdColor, whiteSpace: 'pre'}}>{cs}</div> : null}
        {lines.map((l, i) => {
          const on = l.at === undefined || S.on(l.at, l.d || 0);
          if (!on) return null;
          const p = l.at === undefined ? 1 : S.lin(l.at, 6, l.d || 0);
          return <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.45, color: C.green, whiteSpace: 'pre', opacity: p}}>{l.t}</div>;
        })}
      </div>
    );
  };

// ---------------------------------------------------------------- R1: the bell board
/** A small brass bell on a coiled spring. (cx, y) is the spring's anchor on the board's top rail; ring is the swing in degrees. */
export const Bell: React.FC<{cx: number; y: number; k?: number; ring?: number; jump?: number}> = ({cx, y, k = 1, ring = 0, jump = 0}) => {
  const coil = Array.from({length: 7}, (_, i) => `${i % 2 ? 7 : -7},${8 + i * 5}`).join(' L');
  return (
    <g transform={`translate(${cx},${y - jump * 10 * k}) scale(${k}) rotate(${ring})`}>
      <path d={`M0,0 L0,6 L${coil} L0,46`} fill="none" stroke={H.brassL} strokeWidth={2.2} strokeLinejoin="round" />
      <path d="M-20,74 C-20,52 -14,46 0,46 C14,46 20,52 20,74 L24,80 L-24,80 Z" fill={H.brass} stroke="#7a5c22" strokeWidth={1.5} />
      <ellipse cx={-6} cy={58} rx={4} ry={8} fill={rgba('#fff3cf', 0.5)} />
      <circle cx={0} cy={84} r={4.5} fill="#7a5c22" />
    </g>
  );
};
export type Win = {name: string; prio?: number | string; pinColor?: string; flag?: number; ghost?: number; ring?: number; jump?: number; tint?: string; tintP?: number;
  painted?: number; hideName?: boolean; nameO?: number; pinO?: number; noBell?: boolean; glow?: number; pinY?: number; pinR?: number; hidePin?: boolean; empty?: boolean};
export const WB = {w: 150, pad: 34, top: 110, winH: 120, gap: 24};
export const boardW = (n: number) => WB.pad * 2 + n * WB.w + (n - 1) * WB.gap;
export const boardH = 330;
/** Window i's centre-x and the glass box, in board coordinates (before scaling). */
export const winBox = (i: number) => ({x: WB.pad + i * (WB.w + WB.gap), y: WB.top, w: WB.w, h: WB.winH, cx: WB.pad + i * (WB.w + WB.gap) + WB.w / 2});
/** R1. A mahogany board of enamel windows: name, drop flag behind glass (flag 1 = dropped), bell above, brass priority pin below. */
export const BellBoard: React.FC<{x: number; y: number; k?: number; wins: Win[]; id: string; rail?: React.ReactNode; o?: number; nameS?: number}> = ({x, y, k = 1, wins, id, rail, o = 1, nameS}) => {
  const W = boardW(wins.length);
  return (
    <g transform={`translate(${x},${y}) scale(${k})`} opacity={o}>
      <defs>
        <linearGradient id={`${id}-mh`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={H.mahogany2} /><stop offset="1" stopColor={H.mahogany} /></linearGradient>
        {wins.map((_, i) => { const b = winBox(i); return <clipPath key={i} id={`${id}-g${i}`}><rect x={b.x + 14} y={b.y + 40} width={b.w - 28} height={b.h - 52} rx={6} /></clipPath>; })}
      </defs>
      <rect x={0} y={0} width={W} height={boardH} rx={12} fill={`url(#${id}-mh)`} stroke={H.brass} strokeWidth={3} />
      <rect x={10} y={10} width={W - 20} height={26} rx={5} fill={rgba(H.brass, 0.85)} />
      {rail}
      {wins.map((wn, i) => {
        const b = winBox(i);
        const fl = clamp01(wn.flag ?? 0), gh = clamp01(wn.ghost ?? 0);
        return (
          <g key={i}>
            {wn.noBell ? null : <Bell cx={b.cx} y={36} k={0.85} ring={wn.ring ?? 0} jump={wn.jump ?? 0} />}
            <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={10} fill={wn.empty ? rgba(H.enamel, 0.12) : H.enamel} stroke={wn.tint ? wn.tint : '#8a7a5c'} strokeWidth={wn.tint ? 3 + 3 * (wn.tintP ?? 1) : 2}
              style={{filter: wn.glow ? `drop-shadow(0 0 ${14 * wn.glow}px ${rgba(H.brassL, 0.9)})` : undefined}} />
            {wn.tint ? <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={10} fill={rgba(wn.tint, 0.28 * (wn.tintP ?? 1))} /> : null}
            {wn.hideName || wn.empty ? null : <text x={b.cx} y={b.y + 30} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={nameS ?? (wn.name.length > 6 ? 18 : 22)} fill={H.enamelInk} opacity={wn.nameO ?? 1}>{wn.name}</text>}
            {wn.empty ? null : <rect x={b.x + 14} y={b.y + 40} width={b.w - 28} height={b.h - 52} rx={6} fill={H.glass} stroke="#9aa59f" strokeWidth={1.5} />}
            {wn.empty ? null : <g clipPath={`url(#${id}-g${i})`}>
              {gh > 0 ? <rect x={b.x + 30} y={b.y + 40 + lerp(-64, 6, gh)} width={b.w - 60} height={50} rx={4} fill="none" stroke={H.flag} strokeWidth={2.5} strokeDasharray="6 6" /> : null}
              <rect x={b.x + 30} y={b.y + 40 + lerp(-64, 6, fl)} width={b.w - 60} height={50} rx={4} fill={H.flag} />
              <rect x={b.x + 30} y={b.y + 40 + lerp(-64, 6, fl)} width={b.w - 60} height={10} rx={3} fill={rgba('#000', 0.18)} />
            </g>}
            {wn.empty ? null : <rect x={b.x + 14} y={b.y + 40} width={b.w - 28} height={b.h - 52} rx={6} fill={rgba('#ffffff', 0.12)} />}
            {wn.painted ? <rect x={b.x - 4} y={b.y - 4} width={b.w + 8} height={b.h + 8} rx={10} fill={H.mahogany2} opacity={wn.painted} /> : null}
            {wn.prio !== undefined && !wn.hidePin ? (
              <g transform={`translate(${b.cx},${(wn.pinY ?? 0) + b.y + b.h + 44}) rotate(${wn.pinR ?? 0})`} opacity={wn.pinO ?? 1}>
                <circle r={24} fill={H.brass} stroke={wn.pinColor ?? (typeof wn.prio === 'number' ? PRIO[wn.prio] : '#7a5c22')} strokeWidth={4} />
                <text y={8} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill={H.enamelInk}>{wn.prio}</text>
              </g>
            ) : null}
          </g>
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------- R2: the house elevation (house-local units)
/** Floors from the top: 0 = second storey (priority 2), 1 = first storey (priority 1), 2 = ground (init's morning room), 3 = cellar (priority 0). */
export const HG = {w: 780, storey: 130, roof: 120, wing: 270, floors: [0, 130, 260, 390], cellarBottom: 520, prio: ['priority 2', 'priority 1', '', 'priority 0']};
export const room = (f: number, slot: number, span = 1) => ({x: 18 + slot * 250, y: HG.floors[f] + 14, w: 230 + (span - 1) * 250, h: HG.storey - 28});
/** Ink path of the house shell, for a draw-on: walls from the ground up, then floors, then the roof and the service wing. */
export const houseShell = (wing = HG.wing) => {
  const {w, floors, cellarBottom, roof} = HG;
  return {
    walls: `M0,${floors[3]} L0,0 M${w},${floors[3]} L${w},0 M0,${floors[3]} L${w},${floors[3]} M0,${floors[3]} L0,${cellarBottom} L${w},${cellarBottom} L${w},${floors[3]}`,
    floors: `M0,${floors[1]} L${w},${floors[1]} M0,${floors[2]} L${w},${floors[2]} M0,0 L${w},0`,
    roof: `M-30,0 L${w / 2},${-roof} L${w + 30},0 M${w},${floors[2]} L${w + wing},${floors[2]} L${w + wing},${floors[3]} L${w},${floors[3]} M${w},${cellarBottom} L${w + wing},${cellarBottom} L${w + wing},${floors[3]}`,
  };
};
/** Where the service-corridor bell board sits, in house-local units, and its scale. */
export type HBS = {x: number; y: number; k: number};
export const HB: HBS = {x: HG.w + 24, y: HG.floors[2] + 10, k: 0.32};
/** A wire's polyline from room (f, slot) to board window i: down the wall, along the corridor under the floor, up to the window. */
export const wirePts = (f: number, slot: number, i: number, lane = 0, hb: HBS = HB): [number, number][] => {
  const r = room(f, slot);
  const sx = r.x + r.w - 16 - lane * 9;
  const wb = winBox(i);
  const bx = hb.x + wb.cx * hb.k, by = hb.y + (wb.y + wb.h + 70) * hb.k;
  const yRun = HG.floors[3] - 8 - lane * 8;
  return [[sx, r.y + r.h], [sx, yRun], [bx, yRun], [bx, by]];
};
export const polyLen = (pts: [number, number][]) => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
/** A polyline that draws itself: p from 0 to 1. */
export const DrawLine: React.FC<{pts: [number, number][]; p: number; c?: string; w?: number; dash?: string; o?: number}> = ({pts, p, c = H.copper, w = 3, dash, o = 1}) => {
  if (p <= 0) return null;
  const L = polyLen(pts);
  return <polyline points={pts.map(q => q.join(',')).join(' ')} fill="none" stroke={c} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" opacity={o}
    strokeDasharray={dash ?? `${L} ${L}`} strokeDashoffset={dash ? 0 : L * (1 - clamp01(p))} />;
};
/** A path that draws itself (length given or estimated large). */
export const DrawPath: React.FC<{d: string; p: number; len?: number; c?: string; w?: number; o?: number; fill?: string}> = ({d, p, len = 4000, c = H.ink, w = 2, o = 1, fill = 'none'}) => (
  p <= 0 ? null : <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - clamp01(p))} />
);
/** One room: an ink outline, a coloured glow when lit, its label lettered beneath its ceiling. */
export const Room: React.FC<{f: number; slot: number; span?: number; label?: React.ReactNode; draw?: number; lit?: number; c?: string; labelO?: number; mono?: boolean; s?: number; dx?: number}> =
  ({f, slot, span = 1, label, draw = 1, lit = 0, c = H.brassL, labelO = 1, mono, s = 24, dx = 0}) => {
    const r = room(f, slot, span);
    const len = 2 * (r.w + r.h);
    return (
      <g>
        {lit > 0 ? <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={4} fill={rgba(c, 0.32 * lit)} /> : null}
        <DrawPath d={`M${r.x},${r.y + r.h} L${r.x},${r.y} L${r.x + r.w},${r.y} L${r.x + r.w},${r.y + r.h} Z`} p={draw} len={len} c={lit > 0.5 ? c : H.ink} w={2} />
        {label !== undefined && labelO > 0 ? <text x={r.x + r.w / 2 + dx} y={r.y + r.h / 2 + s * 0.35} textAnchor="middle" fontFamily={mono ? MONO : SERIF} fontWeight={mono ? 700 : 600} fontSize={s} fill={lit > 0.5 ? '#fff8e6' : H.ink} opacity={labelO}>{label}</text> : null}
      </g>
    );
  };

// ---------------------------------------------------------------- figures
/** A high-backed hall chair, seat at (x, y). */
export const Chair: React.FC<{x: number; y: number; k?: number; c?: string}> = ({x, y, k = 1, c = '#6b4a2e'}) => (
  <g transform={`translate(${x},${y}) scale(${k})`}>
    <path d="M-46,-150 Q-46,-172 -24,-172 L24,-172 Q46,-172 46,-150 L46,0 L-46,0 Z" fill={c} stroke="#3a2616" strokeWidth={3} />
    <rect x={-58} y={-6} width={116} height={18} rx={5} fill="#7d5835" stroke="#3a2616" strokeWidth={3} />
    <rect x={-54} y={10} width={10} height={70} fill="#4a321e" /><rect x={44} y={10} width={10} height={70} fill="#4a321e" />
    <rect x={-66} y={-60} width={14} height={60} rx={4} fill="#5d4128" /><rect x={52} y={-60} width={14} height={60} rx={4} fill="#5d4128" />
  </g>
);
/** The night porter seated (idle). headDrop 0..1 nods his head; tap 0..1 lifts a finger on the chair arm. */
export const Porter: React.FC<{x: number; y: number; k?: number; c?: string; headDrop?: number; tap?: number; o?: number}> = ({x, y, k = 1, c = H.idle, headDrop = 0, tap = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${k})`} opacity={o}>
    <path d="M-30,-4 L-30,-88 Q-30,-112 0,-112 Q30,-112 30,-88 L30,-4 Z" fill={c} />
    <path d="M-30,-6 L40,-6 L44,60 L28,60 L24,10 L-30,10 Z" fill={c} />
    <rect x={40} y={52} width={22} height={10} rx={4} fill={c} />
    <g transform={`translate(0,-130) rotate(${headDrop * 28}) translate(${headDrop * 6},${headDrop * 10})`}><circle r={24} fill={c} /><rect x={-26} y={-30} width={52} height={10} rx={4} fill="#5c564d" /><rect x={-16} y={-46} width={32} height={18} rx={3} fill="#5c564d" /></g>
    <path d="M30,-80 Q66,-60 60,-58" stroke={c} strokeWidth={16} fill="none" strokeLinecap="round" />
    <path d={`M60,-58 L72,${-58 - 6 * tap}`} stroke={c} strokeWidth={7} strokeLinecap="round" />
  </g>
);
/** A walking figure (a servant or a task). walk is a phase in cycles; tray draws a brass tray held out in front. */
export const Figure: React.FC<{x: number; y: number; k?: number; c?: string; walk?: number; tray?: boolean; o?: number; flip?: boolean}> = ({x, y, k = 1, c = H.hw, walk = 0, tray, o = 1, flip}) => {
  const sw = Math.sin(walk * Math.PI * 2) * 16;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -k : k},${k})`} opacity={o}>
      <path d={`M-8,-70 L${-8 + sw * 0.6},0`} stroke={c} strokeWidth={14} strokeLinecap="round" />
      <path d={`M8,-70 L${8 - sw * 0.6},0`} stroke={c} strokeWidth={14} strokeLinecap="round" />
      <path d="M-22,-70 L-20,-140 Q0,-152 20,-140 L22,-70 Z" fill={c} />
      <circle cx={0} cy={-166} r={20} fill={c} />
      {tray ? <g><path d="M14,-124 L52,-116" stroke={c} strokeWidth={10} strokeLinecap="round" /><ellipse cx={62} cy={-118} rx={34} ry={7} fill={H.brass} stroke="#7a5c22" strokeWidth={2} />
        <rect x={50} y={-140} width={14} height={20} rx={3} fill={H.enamel} /><rect x={68} y={-134} width={10} height={14} rx={2} fill={H.enamel} /></g>
        : <path d={`M-14,-130 L${-20 - sw * 0.5},-84 M14,-130 L${20 + sw * 0.5},-84`} stroke={c} strokeWidth={10} strokeLinecap="round" />}
    </g>
  );
};
/** A small brass key with a name tag; angle turns it in a lock. */
export const Key: React.FC<{x: number; y: number; k?: number; rot?: number; label?: string; c?: string}> = ({x, y, k = 1, rot = 0, label, c = H.brass}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`}>
    <circle cx={-44} cy={0} r={16} fill="none" stroke={c} strokeWidth={7} />
    <path d="M-28,0 L18,0 M8,0 L8,12 M16,0 L16,9" stroke={c} strokeWidth={7} strokeLinecap="round" />
    {label ? <text x={-44} y={-26} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={20} fill={H.brassL}>{label}</text> : null}
  </g>
);

export type RoomSpec = {f: number; slot: number; span?: number; label?: React.ReactNode; lit?: number; c?: string; draw?: number; labelO?: number; mono?: boolean; s?: number; dx?: number};
export type WireSpec = {pts: [number, number][]; p: number; c?: string; w?: number; o?: number};
/** R2 in one call: the ink shell (draw 0..1: walls, then floors, then roof and wing), floor labels, rooms, wires and the corridor board. */
export const HouseView: React.FC<{ox: number; oy: number; k?: number; draw?: number; wing?: number; prioO?: number; rooms?: RoomSpec[]; wires?: WireSpec[];
  board?: {wins: Win[]; o?: number; hb?: HBS; nameS?: number}; id: string; children?: React.ReactNode; under?: React.ReactNode}> =
  ({ox, oy, k = 1, draw = 1, wing = HG.wing, prioO = 0, rooms = [], wires = [], board, id, children, under}) => {
    const sh = houseShell(wing);
    const seg = (a: number, b: number) => clamp01((draw - a) / (b - a));
    const hb = board?.hb ?? HB;
    return (
      <g transform={`translate(${ox},${oy}) scale(${k})`}>
        {under}
        {draw > 0 ? <rect x={0} y={HG.floors[3]} width={HG.w} height={HG.cellarBottom - HG.floors[3]} fill={rgba('#000', 0.18 * seg(0, 0.4))} /> : null}
        <DrawPath d={sh.walls} p={seg(0, 0.4)} len={3200} w={2.5} />
        <DrawPath d={sh.floors} p={seg(0.35, 0.65)} len={2400} w={2} />
        <DrawPath d={sh.roof} p={seg(0.6, 1)} len={3600} w={2} />
        <line x1={-60} y1={HG.floors[3]} x2={HG.w + wing + 60} y2={HG.floors[3]} stroke={H.inkDim} strokeWidth={1.5} strokeDasharray="10 8" opacity={seg(0, 0.3)} />
        {HG.prio.map((t, i) => t && prioO > 0 ? <text key={i} x={-22} y={HG.floors[i] + HG.storey / 2 + 9} textAnchor="end" fontFamily={SERIF} fontWeight={600} fontSize={26} fill={H.brassL} opacity={prioO}>{t}</text> : null)}
        {rooms.map((r, i) => <Room key={i} {...r} />)}
        {wires.map((w, i) => <DrawLine key={i} pts={w.pts} p={w.p} c={w.c ?? H.copper} w={w.w ?? 3} o={w.o} />)}
        {board ? <BellBoard x={hb.x} y={hb.y} k={hb.k} wins={board.wins} id={id + '-bb'} o={board.o ?? 1} nameS={board.nameS} /> : null}
        {children}
      </g>
    );
  };
