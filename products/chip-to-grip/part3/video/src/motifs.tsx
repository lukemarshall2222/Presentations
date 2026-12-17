// A Computer on a Chip: this video's own recurring elements and its city-from-above world.
// The city plan (the chip as a walled city: districts, gates, the archive's rows), the register strip
// (eight lamps), the C code card, and the small circuit and street pieces the scenes share.
// Positions are in the 1920×1080 frame unless a component says "local".
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export const bump = (p: number) => Math.sin(Math.PI * clamp01(p));
export {CL, interpolate};

/** The series roles of this video. */
export const R = {
  ctl: C.blue, sense: C.amber, act: C.violet, flash: C.teal, bad: C.red, ok: C.green, grey: '#c3c8d2',
  glow: '#fff1c9', road: '#2e3440', block: '#222731', unlit: '#3a4150', ground: '#1b1f26',
};

/** Inline text style. */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});

/** A caption on a key, centred unless left. */
export const Cap: React.FC<{at: K; d?: number; y?: number; x?: number; w?: number; c?: string; s?: number; out?: K; left?: boolean; it?: boolean; children?: React.ReactNode}> = ({at, d = 0, y = 930, x = 100, w = 1720, c = C.text, s = 34, out, left, it = true, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade" out={out}>
    <div style={{textAlign: left ? 'left' : 'center', fontFamily: FONT, fontSize: s, fontStyle: it ? 'italic' : 'normal', fontWeight: 600, color: c, lineHeight: 1.25}}>{children}</div>
  </In>
);

/** A small rounded tag (pill) placed at x, y. */
export const Pill: React.FC<{at: K; d?: number; x: number; y: number; c?: string; s?: number; solid?: boolean; out?: K; mono?: boolean; from?: any; children?: React.ReactNode}> = ({at, d = 0, x, y, c = C.green, s = 30, solid, out, mono, from = 'pop', children}) => (
  <In at={at} d={d} x={x} y={y} from={from} out={out}>
    <span style={{display: 'inline-block', padding: `${s * 0.25}px ${s * 0.7}px`, borderRadius: 999, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: 700,
      color: solid ? C.bg : c, background: solid ? c : rgba(c, 0.14), border: `2px solid ${rgba(c, 0.75)}`, whiteSpace: 'nowrap', lineHeight: 1.15}}>{children}</span>
  </In>
);

/** SVG text with an explicit fill. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; mono?: boolean; a?: 'start' | 'middle' | 'end'; o?: number; caps?: boolean; ls?: number; children?: React.ReactNode}> = ({x, y, s = 28, c = C.text, w = 700, mono, a = 'middle', o = 1, caps, ls, children}) => (
  <text x={x} y={y} fill={c} fontFamily={mono ? MONO : FONT} fontSize={s} fontWeight={w} textAnchor={a} opacity={o} letterSpacing={ls ?? (caps ? s * 0.08 : undefined)} style={caps ? {textTransform: 'uppercase'} : undefined}>{children}</text>
);

// ================================================================ the city plan (recurring 1), local 0..1000
export type Dist = 'flash' | 'ram' | 'tim' | 'adc' | 'cpu' | 'ser' | 'p0' | 'p1' | 'p2';
export const BLK: Record<Dist, [number, number, number, number]> = {
  flash: [60, 60, 270, 270], ram: [370, 60, 260, 270], tim: [670, 60, 270, 270],
  adc: [60, 370, 270, 260], cpu: [370, 370, 260, 260], ser: [670, 370, 270, 260],
  p0: [60, 670, 270, 270], p1: [370, 670, 260, 270], p2: [670, 670, 270, 270],
};
const DCOL: Record<Dist, string> = {flash: C.teal, ram: C.blue, tim: C.blue, adc: C.blue, cpu: C.blue, ser: C.blue, p0: C.blue, p1: C.blue, p2: C.blue};
export const LABEL: Partial<Record<Dist, [string, string?]>> = {cpu: ['CPU'], flash: ['FLASH', 'the program'], ram: ['RAM', 'working data'], tim: ['TIMERS'], adc: ['ADC'], ser: ['SERIAL']};

export type Gate = {id: string; x: number; y: number; side: 'n' | 's' | 'w' | 'e'; big?: boolean};
export const GATES: Gate[] = [
  ...[120, 270, 420, 580, 730, 880].map((x, i) => ({id: `n${i}`, x, y: 20, side: 'n' as const})),
  ...[120, 270, 420, 580, 730, 880].map((x, i) => ({id: `s${i}`, x, y: 980, side: 's' as const})),
  ...[170, 330, 670, 830].map((y, i) => ({id: `w${i}`, x: 20, y, side: 'w' as const})),
  {id: 'wg', x: 20, y: 500, side: 'w', big: true},
  ...[110, 210, 310, 410, 590, 690, 790, 890].map((y, i) => ({id: `e${i}`, x: 980, y, side: 'e' as const})),
];
export const EAST = [110, 210, 310, 410, 590, 690, 790, 890]; // e0 (top) … e7 (bottom)

export type CityP = {
  lit?: Partial<Record<Dist, number>>; lab?: Partial<Record<Dist, number>>; labS?: number;
  gates?: number; open?: (id: string) => number; rows?: number; rowsLit?: number; wall?: number; hand?: number;
  base?: number; flashEdge?: string; children?: React.ReactNode; noLane?: boolean;
};

/** The city in local coordinates (0..1000). lit: district lights 0..1; lab: label opacity; gates: outline the
    gates; open(id): a gate's open/lit state; rows: the archive's rows written (0..1); hand: clock-hand angle. */
export const CityG: React.FC<CityP> = ({lit = {}, lab = {}, labS = 34, gates = 0, open, rows = 0, rowsLit = 1, wall = 0, hand = 0, base = 1, flashEdge, children, noLane}) => {
  const L = (d: Dist) => clamp01(lit[d] ?? 0);
  return (
    <g>
      <rect x={20} y={20} width={960} height={960} rx={10} fill={R.road} opacity={0.55 + 0.45 * base} />
      {(Object.keys(BLK) as Dist[]).map(d => {
        const [x, y, w, h] = BLK[d];
        const l = L(d), col = DCOL[d];
        const edge = d === 'flash' && flashEdge ? flashEdge : rgba(col, 0.22 + 0.78 * l);
        return (
          <g key={d}>
            <rect x={x} y={y} width={w} height={h} rx={10} fill={R.block} />
            <rect x={x} y={y} width={w} height={h} rx={10} fill={rgba(col, 0.04 + 0.2 * l)} stroke={edge} strokeWidth={d === 'flash' && flashEdge ? 8 : 4} />
            {l > 0 ? <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={rgba(col, 0.35 * l)} strokeWidth={18} /> : null}
          </g>
        );
      })}
      {/* downtown: a row of towers along its top */}
      {[0, 1, 2, 3].map(i => <rect key={i} x={392 + i * 56} y={390} width={44} height={[60, 80, 70, 52][i]} rx={4} fill={rgba(C.blue, 0.16 + 0.5 * L('cpu'))} />)}
      {/* the archive: five drawers; rows fills them from the top */}
      {[0, 1, 2, 3, 4].map(i => {
        const f = clamp01(rows * 5 - i);
        return (
          <g key={i}>
            <rect x={84} y={82 + i * 46} width={222} height={34} rx={5} fill={R.ground} stroke={rgba(C.teal, 0.25 + 0.6 * L('flash'))} strokeWidth={2.5} />
            {f > 0 ? <rect x={84} y={82 + i * 46} width={222 * f} height={34} rx={5} fill={rgba(C.teal, 0.25 + 0.55 * rowsLit)} /> : null}
            {f > 0 ? [0, 1, 2, 3, 4, 5, 6].map(j => j / 7 < f ? <rect key={j} x={94 + j * 30} y={93 + i * 46} width={20} height={12} rx={2} fill={rgba('#e9fffb', 0.25 + 0.55 * rowsLit)} /> : null) : null}
            {f <= 0 ? <rect x={185} y={96 + i * 46} width={20} height={6} rx={3} fill={rgba(C.teal, 0.3 + 0.5 * L('flash'))} /> : null}
          </g>
        );
      })}
      {/* the market square: a plaza with three stalls */}
      <rect x={398} y={88} width={204} height={150} rx={12} fill="none" stroke={rgba(C.blue, 0.18 + 0.4 * L('ram'))} strokeWidth={3} strokeDasharray="10 8" />
      {[0, 1, 2].map(i => <rect key={i} x={410 + i * 64} y={128} width={52} height={70} rx={6} fill={rgba(C.blue, 0.1 + 0.25 * L('ram'))} />)}
      {/* the clock tower */}
      <circle cx={805} cy={170} r={72} fill={R.ground} stroke={rgba(C.blue, 0.3 + 0.7 * L('tim'))} strokeWidth={5} />
      {Array.from({length: 12}, (_, i) => { const a = i * Math.PI / 6; return <line key={i} x1={805 + 58 * Math.sin(a)} y1={170 - 58 * Math.cos(a)} x2={805 + 66 * Math.sin(a)} y2={170 - 66 * Math.cos(a)} stroke={rgba(C.blue, 0.3 + 0.6 * L('tim'))} strokeWidth={4} />; })}
      <line x1={805} y1={170} x2={805 + 50 * Math.sin(hand * Math.PI / 180)} y2={170 - 50 * Math.cos(hand * Math.PI / 180)} stroke={L('tim') > 0.2 ? '#dbe9ff' : '#596274'} strokeWidth={7} strokeLinecap="round" />
      <circle cx={805} cy={170} r={8} fill={L('tim') > 0.2 ? '#dbe9ff' : '#596274'} />
      {/* the weighbridge at the west gate */}
      <rect x={70} y={455} width={150} height={90} rx={6} fill={R.ground} stroke={rgba(C.blue, 0.25 + 0.7 * L('adc'))} strokeWidth={4} />
      {[0, 1, 2, 3, 4].map(i => <line key={i} x1={84 + i * 30} y1={462} x2={84 + i * 30} y2={538} stroke={rgba(C.blue, 0.12 + 0.35 * L('adc'))} strokeWidth={4} />)}
      <rect x={20} y={485} width={50} height={30} fill={R.road} />
      {/* the serial lane: single file out of the east wall */}
      {noLane ? null : <line x1={760} y1={500} x2={1000} y2={500} stroke={rgba(C.blue, 0.2 + 0.7 * L('ser'))} strokeWidth={8} strokeDasharray="18 12" />}
      {/* plain blocks */}
      {(['p0', 'p1', 'p2'] as Dist[]).map(d => {
        const [x, y] = BLK[d];
        return [0, 1, 2, 3].map(i => <rect key={d + i} x={x + 30 + (i % 2) * 120} y={y + 30 + Math.floor(i / 2) * 120} width={90} height={90} rx={6} fill={rgba('#8b95a8', 0.07 + 0.15 * L(d))} />);
      })}
      {/* the wall */}
      <rect x={20} y={20} width={960} height={960} rx={10} fill="none" stroke={mix('#4a5263', '#a9b8d4', wall)} strokeWidth={26} />
      {GATES.map(g => {
        const op = open ? clamp01(open(g.id)) : 0;
        const along = g.big ? 70 : 50, across = 40;
        const horiz = g.side === 'n' || g.side === 's';
        const w = horiz ? along : across, h = horiz ? across : along;
        return (
          <g key={g.id}>
            {op > 0 ? <rect x={g.x - w / 2 - 8} y={g.y - h / 2 - 8} width={w + 16} height={h + 16} rx={8} fill={rgba(C.blue, 0.3 * op)} /> : null}
            <rect x={g.x - w / 2} y={g.y - h / 2} width={w} height={h} rx={5} fill={mix('#12151b', '#9cc8ff', op)} stroke={gates > 0 ? rgba(C.blue, 0.25 + 0.75 * gates) : '#5a6274'} strokeWidth={gates > 0 ? 5 : 3} />
          </g>
        );
      })}
      {/* labels */}
      {(Object.keys(LABEL) as Dist[]).map(d => {
        const o = clamp01(lab[d] ?? 0);
        if (o <= 0) return null;
        const [x, y, w, h] = BLK[d];
        const [a, b] = LABEL[d]!;
        const cy = d === 'cpu' ? y + h - 22 : d === 'tim' ? y + h - 14 : d === 'adc' ? y + 70 : d === 'ser' ? y + 80 : d === 'ram' ? y + h - (b ? 50 : 22) : y + h - (b ? 50 : 22);
        const col = d === 'flash' ? '#bff3ea' : '#dbe9ff';
        const bgH = b ? labS * 2.1 : labS * 1.25;
        return (
          <g key={d} opacity={o}>
            <rect x={x + 8} y={cy - labS * 0.98} width={w - 16} height={bgH} rx={8} fill={rgba('#11141a', 0.82)} />
            <Tx x={x + w / 2} y={cy} s={labS} c={col} w={800} caps>{a}</Tx>
            {b ? <Tx x={x + w / 2} y={cy + labS * 0.95} s={labS * 0.8} c={rgba(col, 0.9)} w={600}>{b}</Tx> : null}
          </g>
        );
      })}
      {children}
    </g>
  );
};

/** The city placed in the frame: top-left x, y and side size. */
export const City: React.FC<CityP & {x: number; y: number; size: number; o?: number}> = ({x, y, size, o = 1, ...p}) => (
  <g transform={`translate(${x},${y}) scale(${size / 1000})`} opacity={o}><CityG {...p} /></g>
);
/** Screen position of a local city point. */
export const cityPt = (x: number, y: number, size: number, lx: number, ly: number) => ({x: x + lx * size / 1000, y: y + ly * size / 1000});
/** A cropped copy of the city as its own svg (for effects that wrap one district). vb is the local crop. */
export const CityCrop: React.FC<CityP & {w: number; h: number; vb: [number, number, number, number]}> = ({w, h, vb, ...p}) => (
  <svg width={w} height={h} viewBox={vb.join(' ')} style={{position: 'absolute', left: 0, top: 0}}><CityG {...p} /></svg>
);

// ================================================================ the register strip (recurring 2)
/** Eight (or n) lamps in a row, centres x0 + i*step, unlit slate rings or lit blue; labels under them. */
export const Lamps: React.FC<{x0: number; y: number; step: number; r: number; n?: number; lit: (i: number) => number; labels?: string[]; ls?: number; lc?: (i: number) => string; o?: number; ly?: number; mono?: boolean}> = ({x0, y, step, r, n = 8, lit, labels, ls = 26, lc, o = 1, ly, mono = true}) => (
  <g opacity={o}>
    {Array.from({length: n}, (_, i) => {
      const l = clamp01(lit(i));
      const cx = x0 + i * step;
      return (
        <g key={i}>
          {l > 0 ? <circle cx={cx} cy={y} r={r * 1.45} fill={rgba(C.blue, 0.22 * l)} /> : null}
          <circle cx={cx} cy={y} r={r} fill={mix('#1a1e26', '#6aa9ff', l)} stroke={mix(R.unlit, '#cfe3ff', l)} strokeWidth={Math.max(3, r * 0.14)} />
          {l > 0 ? <circle cx={cx - r * 0.3} cy={y - r * 0.3} r={r * 0.28} fill={rgba('#ffffff', 0.35 * l)} /> : null}
          {labels && labels[i] !== undefined ? <Tx x={cx} y={ly ?? y + r + ls * 1.25} s={ls} c={lc ? lc(i) : C.dim} mono={mono} w={700}>{labels[i]}</Tx> : null}
        </g>
      );
    })}
  </g>
);

// ================================================================ the C code card (recurring 3)
const KW = new Set(['void', 'while', 'for', 'unsigned', 'int', 'sbit', 'char', 'float', 'bit', 'if', 'return']);
const CONST = /^(HIGH|LOW|OUTPUT|LED_BUILTIN|P0|P1|P2|P3|PORTB|TMOD)$/;
/** Colours one line of C: keywords lilac, calls blue, numbers orange, constants and registers gold, comments dim. */
export const paintC = (ln: string, key: React.Key): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  const ci = ln.indexOf('//');
  const code = ci >= 0 ? ln.slice(0, ci) : ln, com = ci >= 0 ? ln.slice(ci) : '';
  if (/^\s*#/.test(code)) {
    const m = /^(\s*#\w*)(.*)$/.exec(code)!;
    out.push(<span key={`${key}p`} style={{color: C.teal}}>{m[1]}</span>, <span key={`${key}q`} style={{color: '#b5d99c'}}>{m[2]}</span>);
  } else {
    const re = /([A-Za-z_][A-Za-z0-9_]*|0x[0-9A-Fa-f]+|\d+|\s+|[^\sA-Za-z0-9_]+)/g;
    let m: RegExpExecArray | null, n = 0;
    while ((m = re.exec(code))) {
      const t = m[0];
      const next = code.slice(re.lastIndex).trimStart();
      let c: string | undefined;
      if (KW.has(t)) c = '#d6a8e8';
      else if (CONST.test(t)) c = '#ffd08a';
      else if (/^(0x|\d)/.test(t)) c = '#f2a97b';
      else if (/^[A-Za-z_]/.test(t) && next.startsWith('(')) c = '#8cc4ff';
      out.push(c ? <span key={`${key}-${n++}`} style={{color: c}}>{t}</span> : t);
    }
  }
  if (com) out.push(<span key={`${key}c`} style={{color: rgba(C.dim, 0.9), fontStyle: 'italic'}}>{com}</span>);
  return out;
};

export type CHl = {at: K; a: number; b: number; until?: K; c?: string};
export type CMk = {at: K; line: number; a: number; b: number; c?: string; out?: K};
/** Line geometry of a CCard: the top of line i (0-based) and the line height. */
export const ccGeo = (y: number, s: number, title?: string) => {
  const tb = title ? Math.round(s * 1.5) : 0;
  const lh = s * 1.45;
  return {lh, top: (i: number) => y + tb + s * 0.5 + i * lh, mid: (i: number) => y + tb + s * 0.5 + i * lh + lh / 2};
};
/** The code card: a rounded card with a blue gutter bar; hl lights lines a..b (1-based) from at until the next. */
export const CCard: React.FC<{x: number; y: number; w: number; s?: number; lines: string[]; hl?: CHl[]; marks?: CMk[]; at?: K; d?: number; out?: K; title?: string;
  type?: {at: K; dur: number}; o?: number; from?: any; dimRest?: number; style?: React.CSSProperties}> = ({x, y, w, s = 28, lines, hl = [], marks = [], at = 0, d = 0, out, title, type, o = 1, from = 'up', dimRest = 0.5, style}) => {
  const S = useS();
  const g = ccGeo(0, s, title);
  let cur: CHl | null = null;
  hl.forEach(h => { if (S.on(h.at) && (h.until === undefined || !S.on(h.until))) cur = h; });
  const H = cur as CHl | null;
  const hp = H ? S.lin(H.at, 8) : 0;
  const cw = s * 0.6;
  const padL = s * 1.1;
  const total = lines.reduce((a, l) => a + l.length, 0);
  const shown = type ? Math.floor(total * (S.on(type.at) ? S.lin(type.at, type.dur) : 0)) : Infinity;
  let acc = 0;
  return (
    <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
      <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', overflow: 'hidden', position: 'relative', opacity: o, ...style}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 8, background: C.blue}} />
        {title ? <div style={{height: Math.round(s * 1.5), boxSizing: 'border-box', fontFamily: MONO, fontSize: Math.max(24, s * 0.72), fontWeight: 700, color: C.dim, padding: `0 ${s * 0.8}px`, paddingLeft: padL, display: 'flex', alignItems: 'center', borderBottom: `1px solid ${C.line}`, background: C.panel}}>{title}</div> : null}
        <div style={{padding: `${s * 0.5}px 0`, position: 'relative'}}>
          {lines.map((ln, i) => {
            const inH = !!H && i + 1 >= H.a && i + 1 <= H.b;
            const hc = (H && H.c) || C.blue;
            const op = H ? (inH ? 1 : 1 - dimRest * hp) : 1;
            let t = ln;
            if (type) { const k = Math.max(0, Math.min(ln.length, shown - acc)); t = ln.slice(0, k); acc += ln.length; }
            const mk = marks.filter(mm => mm.line === i + 1 && S.on(mm.at) && (mm.out === undefined || !S.on(mm.out)));
            return (
              <div key={i} style={{position: 'relative', height: g.lh, background: inH ? rgba(hc, 0.2 * hp) : undefined}}>
                {inH ? <div style={{position: 'absolute', left: 8, top: 0, width: 6, height: '100%', background: rgba(hc, hp)}} /> : null}
                {mk.map((mm, j) => {
                  const p = S.ease(mm.at, 10);
                  return <div key={j} style={{position: 'absolute', left: padL + mm.a * cw - 4, top: g.lh * 0.1, width: (mm.b - mm.a) * cw * p + 8, height: g.lh * 0.8, borderRadius: 6, background: rgba(mm.c || C.gold, 0.28), border: `2px solid ${rgba(mm.c || C.gold, 0.9)}`}} />;
                })}
                <div style={{position: 'relative', fontFamily: MONO, fontSize: s, lineHeight: `${g.lh}px`, whiteSpace: 'pre', color: C.text, paddingLeft: padL, opacity: op}}>{t ? paintC(t, i) : ' '}</div>
              </div>
            );
          })}
        </div>
      </div>
    </In>
  );
};

/** A bracket beside lines a..b of a code card at the given x, with a label. */
export const Brace: React.FC<{x: number; y0: number; y1: number; at: K; out?: K; dim?: K; c?: string; label?: React.ReactNode; s?: number; lw?: number}> = ({x, y0, y1, at, out, dim, c = C.blue, label, s = 28, lw = 340}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.ease(at, 14);
  const o = (out === undefined ? 1 : 1 - S.lin(out, 10)) * (dim === undefined ? 1 : 1 - 0.6 * S.lin(dim, 10));
  return (
    <div style={{position: 'absolute', left: x, top: y0, width: lw + 40, height: y1 - y0, opacity: o}}>
      <svg width={30} height={y1 - y0} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <path d={`M4,4 Q16,4 16,16 V${(y1 - y0) / 2 - 10} L26,${(y1 - y0) / 2} L16,${(y1 - y0) / 2 + 10} V${y1 - y0 - 16} Q16,${y1 - y0 - 4} 4,${y1 - y0 - 4}`} fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" strokeDasharray={2000} strokeDashoffset={2000 * (1 - p)} />
      </svg>
      {label ? <div style={{position: 'absolute', left: 38, top: (y1 - y0) / 2 - s * 0.68, opacity: p, ...txt(s, 700, c), whiteSpace: 'normal', width: lw, lineHeight: 1.2}}>{label}</div> : null}
    </div>
  );
};

// ================================================================ small pieces (SVG)
/** Points along a polyline: where a fraction t (0..1) of its length falls. */
export const along = (pts: [number, number][], t: number) => {
  const seg: number[] = [];
  let L = 0;
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
  let d = clamp01(t) * L;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] || i === seg.length - 1) { const u = seg[i] ? Math.min(1, d / seg[i]) : 0; return {x: lerp(pts[i][0], pts[i + 1][0], u), y: lerp(pts[i][1], pts[i + 1][1], u)}; }
    d -= seg[i];
  }
  return {x: pts[0][0], y: pts[0][1]};
};
/** A stream of dots moving along a polyline; phase advances them (in path fractions). */
export const Dots: React.FC<{pts: [number, number][]; phase: number; n?: number; c?: string; r?: number; o?: number}> = ({pts, phase, n = 12, c = C.gold, r = 7, o = 1}) => (
  <g opacity={o}>{Array.from({length: n}, (_, i) => { const p = along(pts, ((i / n + phase) % 1 + 1) % 1); return <circle key={i} cx={p.x} cy={p.y} r={r} fill={c} />; })}</g>
);

export const Resistor: React.FC<{x: number; y: number; len?: number; vertical?: boolean; c?: string}> = ({x, y, len = 110, vertical, c = '#c9ced8'}) => {
  const n = 6, a = 14, seg = (len - 30) / n;
  const pts = [[0, 0], [15, 0], ...Array.from({length: n}, (_, i) => [15 + seg * (i + 0.5), i % 2 ? a : -a]), [len - 15, 0], [len, 0]];
  return <polyline points={pts.map(([px, py]) => vertical ? `${x + py},${y + px}` : `${x + px},${y + py}`).join(' ')} fill="none" stroke={c} strokeWidth={5} strokeLinejoin="round" />;
};
/** An LED as a diode triangle with a bar, pointing along the conventional current (rot 90 = downwards). */
export const Led: React.FC<{x: number; y: number; on: number; rot?: number; s?: number}> = ({x, y, on, rot = 90, s = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    {on > 0 ? <circle cx={0} cy={0} r={70} fill={rgba(R.glow, 0.35 * on)} /> : null}
    {on > 0 ? <circle cx={0} cy={0} r={40} fill={rgba(R.glow, 0.45 * on)} /> : null}
    <polygon points="-24,-28 -24,28 24,0" fill={mix('#2a2f3a', R.glow, on)} stroke={mix('#8a93a6', '#fff7e2', on)} strokeWidth={4} strokeLinejoin="round" />
    <line x1={26} y1={-28} x2={26} y2={28} stroke={mix('#8a93a6', '#fff7e2', on)} strokeWidth={6} strokeLinecap="round" />
  </g>
);
export const Ground: React.FC<{x: number; y: number; c?: string}> = ({x, y, c = '#c9ced8'}) => (
  <g stroke={c} strokeWidth={5} strokeLinecap="round"><line x1={x - 26} y1={y} x2={x + 26} y2={y} /><line x1={x - 16} y1={y + 11} x2={x + 16} y2={y + 11} /><line x1={x - 7} y1={y + 22} x2={x + 7} y2={y + 22} /></g>
);
export const Motor: React.FC<{x: number; y: number; r?: number; ang?: number; o?: number; c?: string}> = ({x, y, r = 70, ang = 0, o = 1, c = C.violet}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill={rgba(c, 0.16)} stroke={c} strokeWidth={6} />
    <g transform={`rotate(${ang} ${x} ${y})`}>
      <rect x={x - r * 0.78} y={y - r * 0.13} width={r * 1.56} height={r * 0.26} rx={r * 0.12} fill={c} />
      <circle cx={x + r * 0.62} cy={y} r={r * 0.11} fill="#efe9ff" />
    </g>
    <circle cx={x} cy={y} r={r * 0.17} fill={C.bg} stroke={c} strokeWidth={4} />
    <Tx x={x} y={y + r + 36} s={26} c={c}>M</Tx>
  </g>
);
export const PowerSym: React.FC<{x: number; y: number; r?: number; on: number}> = ({x, y, r = 34, on}) => {
  const c = mix('#4a5263', C.gold, on);
  return (
    <g>
      {on > 0 ? <circle cx={x} cy={y} r={r * 1.6} fill={rgba(C.gold, 0.18 * on)} /> : null}
      <path d={`M${x - r * 0.6},${y - r * 0.55} A${r * 0.85},${r * 0.85} 0 1 0 ${x + r * 0.6},${y - r * 0.55}`} fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" />
      <line x1={x} y1={y - r} x2={x} y2={y - r * 0.05} stroke={c} strokeWidth={7} strokeLinecap="round" />
    </g>
  );
};
export const Laptop: React.FC<{x: number; y: number; w: number; h: number; o?: number; c?: string}> = ({x, y, w, h, o = 1, c = R.grey}) => (
  <g opacity={o} fill="none" stroke={c} strokeWidth={5} strokeLinejoin="round">
    <rect x={x} y={y} width={w} height={h} rx={14} />
    <rect x={x + 14} y={y + 14} width={w - 28} height={h - 28} rx={6} strokeWidth={2.5} opacity={0.6} />
    <path d={`M${x - w * 0.08},${y + h + 26} L${x + w * 1.08},${y + h + 26} L${x + w},${y + h} L${x},${y + h} Z`} />
  </g>
);
export const Washer: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g opacity={o} fill="none" stroke={R.grey} strokeWidth={5} transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={0} y={0} width={150} height={170} rx={12} />
    <line x1={0} y1={36} x2={150} y2={36} />
    <circle cx={120} cy={18} r={8} /><rect x={16} y={12} width={50} height={12} rx={4} />
    <circle cx={75} cy={102} r={46} /><circle cx={75} cy={102} r={32} opacity={0.5} />
  </g>
);
export const Rover: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g opacity={o} fill="none" stroke={R.grey} strokeWidth={5} transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={10} y={40} width={140} height={50} rx={10} />
    <line x1={110} y1={40} x2={110} y2={10} /><rect x={96} y={0} width={30} height={14} rx={4} />
    {[30, 80, 130].map(cx => <circle key={cx} cx={cx} cy={102} r={17} />)}
  </g>
);
export const Crystal: React.FC<{x: number; y: number; o?: number; lit?: number}> = ({x, y, o = 1, lit = 0}) => (
  <g opacity={o}>
    <line x1={x - 50} y1={y} x2={x - 22} y2={y} stroke="#c9ced8" strokeWidth={5} />
    <line x1={x + 22} y1={y} x2={x + 50} y2={y} stroke="#c9ced8" strokeWidth={5} />
    <line x1={x - 22} y1={y - 26} x2={x - 22} y2={y + 26} stroke="#c9ced8" strokeWidth={5} />
    <line x1={x + 22} y1={y - 26} x2={x + 22} y2={y + 26} stroke="#c9ced8" strokeWidth={5} />
    <rect x={x - 12} y={y - 32} width={24} height={64} rx={3} fill={rgba('#cfe3ff', 0.15 + 0.5 * lit)} stroke="#e3ecff" strokeWidth={4} />
  </g>
);
export const Battery: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <g opacity={o} stroke="#c9ced8" strokeWidth={5} strokeLinecap="round">
    <line x1={x - 14} y1={y - 34} x2={x - 14} y2={y + 34} /><line x1={x + 14} y1={y - 18} x2={x + 14} y2={y + 18} strokeWidth={9} />
    <Tx x={x - 30} y={y - 34} s={26} c={C.gold}>+</Tx>
  </g>
);
/** A street barrier (boom gate): post at x, y, arm of length len lifted by up (0 down … 1 up). */
export const Barrier: React.FC<{x: number; y: number; len?: number; up: number; flip?: boolean; o?: number}> = ({x, y, len = 120, up, flip, o = 1}) => {
  const ang = -80 * clamp01(up) * (flip ? -1 : 1);
  const dir = flip ? -1 : 1;
  return (
    <g opacity={o}>
      <g transform={`rotate(${ang} ${x} ${y})`}>
        <rect x={flip ? x - len : x} y={y - 7} width={len} height={14} rx={7} fill="#f3efe6" />
        {Array.from({length: Math.floor(len / 30)}, (_, i) => <rect key={i} x={flip ? x - len + i * 30 + 6 : x + i * 30 + 6} y={y - 7} width={15} height={14} fill={C.red} />)}
      </g>
      <circle cx={x} cy={y} r={12} fill="#9aa3b5" stroke={C.bg} strokeWidth={3} />
      <rect x={x - 6 * dir - 6} y={y + 6} width={12} height={22} fill="#9aa3b5" />
    </g>
  );
};
/** A vehicle from above: a rounded body and a label (no faces). */
export const Vehicle: React.FC<{x: number; y: number; w: number; h?: number; c?: string; label?: string; ls?: number; mono?: boolean; o?: number; ang?: number}> = ({x, y, w, h = 54, c = C.blue, label, ls = 22, mono, o = 1, ang = 0}) => (
  <g opacity={o} transform={`rotate(${ang} ${x} ${y})`}>
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={12} fill={rgba(c, 0.85)} stroke={mix(c, '#ffffff', 0.4)} strokeWidth={3} />
    <rect x={x + w / 2 - 16} y={y - h / 2 + 6} width={8} height={h - 12} rx={3} fill={rgba('#ffffff', 0.45)} />
    {label ? <Tx x={x - 6} y={y + ls * 0.36} s={ls} c={C.bg} w={800} mono={mono}>{label}</Tx> : null}
  </g>
);
/** A traffic signal: housing with three lamps; state 0 red, 1 amber, 2 green. */
export const Signal: React.FC<{x: number; y: number; state: number; s?: number; o?: number}> = ({x, y, state, s = 1, o = 1}) => (
  <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-26} y={-78} width={52} height={156} rx={14} fill="#0f1116" stroke="#5a6274" strokeWidth={3} />
    {[C.red, C.amber, C.green].map((c, i) => <circle key={i} cx={0} cy={-46 + i * 46} r={17} fill={state === i ? c : rgba(c, 0.14)} />)}
    {[C.red, C.amber, C.green].map((c, i) => state === i ? <circle key={'g' + i} cx={0} cy={-46 + i * 46} r={30} fill={rgba(c, 0.25)} /> : null)}
  </g>
);
/** A small board outline, grey, with a header row of pins along its top (no logo). */
export const HobbyBoard: React.FC<{x: number; y: number; w: number; h: number; pins?: number; o?: number; litPin?: number; lit?: number}> = ({x, y, w, h, pins = 14, o = 1, litPin = -1, lit = 0}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx={18} fill={rgba(R.grey, 0.05)} stroke={R.grey} strokeWidth={5} />
    {Array.from({length: pins}, (_, i) => {
      const px = x + w - 60 - i * ((w - 160) / (pins - 1));
      const on = i === litPin ? lit : 0;
      return <rect key={i} x={px - 11} y={y + 18} width={22} height={22} rx={3} fill={mix('#2a2f3a', C.blue, on)} stroke={mix('#8a93a6', '#cfe3ff', on)} strokeWidth={3} />;
    })}
  </g>
);
/** x of header pin i (0 = rightmost) on a HobbyBoard. */
export const boardPinX = (x: number, w: number, i: number, pins = 14) => x + w - 60 - i * ((w - 160) / (pins - 1));
