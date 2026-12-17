// Tests on Command: this video's recurring elements (the board, the code card, the terminal, the fault panel,
// the flash sector) and the pieces of its airliner-cockpit world that more than one scene draws.
// All positions are in the 1920×1080 frame unless a component says "local".
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export const bump = (p: number) => Math.sin(Math.PI * clamp01(p));
export {CL, interpolate};

/** The two cockpit-only colours: panel surfaces and a lit caution cap. */
export const PANEL = '#22262e';
export const CAUTION = '#ffa64d';
export const CAPOFF = '#2c313b';

/** Inline text style. */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.22, whiteSpace: 'nowrap'});

/** A placed text label that springs in on a key. */
export const Lb: React.FC<{at: K; d?: number; x: number; y: number; w?: number; s?: number; c?: string; wt?: number; center?: boolean; right?: boolean; from?: any; out?: K; dim?: K; it?: boolean; wrap?: boolean; mono?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({at, d = 0, x, y, w, s = 32, c = C.text, wt = 700, center, right, from = 'up', out, dim, it, wrap, mono, style, children}) => (
    <In at={at} d={d} x={x} y={y} w={w} from={from} out={out} dim={dim}>
      <div style={{...txt(s, wt, c, mono), whiteSpace: wrap ? 'normal' : 'nowrap', textAlign: center ? 'center' : right ? 'right' : 'left', fontStyle: it ? 'italic' : 'normal', ...style}}>{children}</div>
    </In>
  );

/** A rounded tag as a plain element. */
export const Pill: React.FC<{c?: string; s?: number; solid?: boolean; mono?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({c = C.teal, s = 30, solid, mono, style, children}) => (
  <span style={{display: 'inline-block', padding: `${s * 0.22}px ${s * 0.55}px`, borderRadius: 12, ...txt(s, 700, solid ? C.bg : c, mono), background: solid ? c : rgba(c, 0.13), border: `2.5px solid ${rgba(c, 0.75)}`, ...style}}>{children}</span>
);

/** SVG text with an explicit fill. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; mono?: boolean; a?: 'start' | 'middle' | 'end'; o?: number; it?: boolean; children?: React.ReactNode}> = ({x, y, s = 28, c = C.text, w = 700, mono, a = 'middle', o = 1, it, children}) => (
  <text x={x} y={y} fill={c} fontFamily={mono ? MONO : FONT} fontSize={s} fontWeight={w} textAnchor={a} opacity={o} fontStyle={it ? 'italic' : undefined}>{children}</text>
);

/** A path that draws itself from 0..1. */
export const Draw: React.FC<{d: string; p: number; c?: string; w?: number; len?: number; dash?: string; o?: number; fill?: string}> = ({d, p, c = C.text, w = 4, len = 3000, dash, o = 1, fill = 'none'}) => {
  if (p <= 0) return null;
  if (dash) return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={dash} opacity={o * clamp01(p * 3)} strokeLinecap="round" />;
  return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - clamp01(p))} opacity={o} strokeLinecap="round" strokeLinejoin="round" />;
};

/** A tick or a cross, centred on x, y. */
export const Tick: React.FC<{x: number; y: number; s?: number; c?: string; p?: number; w?: number}> = ({x, y, s = 1, c = C.green, p = 1, w = 6}) => (
  <Draw d={`M${x - 16 * s},${y} L${x - 4 * s},${y + 12 * s} L${x + 18 * s},${y - 14 * s}`} p={p} c={c} w={w} len={80 * s} />
);
export const Cross: React.FC<{x: number; y: number; s?: number; c?: string; p?: number; w?: number}> = ({x, y, s = 1, c = C.red, p = 1, w = 6}) => (
  <g opacity={clamp01(p * 2)}>
    <line x1={x - 14 * s} y1={y - 14 * s} x2={x + 14 * s} y2={y + 14 * s} stroke={c} strokeWidth={w} strokeLinecap="round" />
    <line x1={x + 14 * s} y1={y - 14 * s} x2={x - 14 * s} y2={y + 14 * s} stroke={c} strokeWidth={w} strokeLinecap="round" />
  </g>
);

/** Full-frame SVG layer that renders only from a key on. */
export const Layer: React.FC<{o?: number; children?: React.ReactNode}> = ({o = 1, children}) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}}>{children}</svg>
);

// ================================================================ the board (recurring 1), local 760 × 440
export type BoardP = {
  x: number; y: number; s?: number; o?: number; labels?: boolean;
  code?: number; codeTag?: React.ReactNode; codeC?: string;
  led?: string | null; power?: string | null; flash?: number; spi?: number | null; flashTag?: React.ReactNode;
  lamps?: (string | null)[]; lampsO?: number; lineO?: number; noDisplay?: boolean; children?: React.ReactNode;
};
export const SPI_Y = [170, 205, 240, 275];
export const SPI_N = ['CS#', 'SCLK', 'MOSI', 'MISO'];
/** The board: a slate microcontroller, the flash chip on four copper SPI lines, an LED, a sensor and a power lamp.
    flash 0..1 blinks the chip; spi (a phase in frames, or null) runs lilac bits along MOSI and back on MISO. */
export const Board: React.FC<BoardP> = ({x, y, s = 1, o = 1, labels = true, code = 0, codeTag, codeC = C.blue, led = null, power = null, flash = 0, spi = null, flashTag, lamps, lampsO = 1, lineO = 1, children}) => {
  const pins = [0, 1, 2, 3, 4, 5, 6];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <rect x={0} y={0} width={760} height={440} rx={26} fill={rgba(C.slate, 0.05)} stroke={rgba(C.slate, 0.55)} strokeWidth={3} />
      {/* microcontroller */}
      {pins.map(i => (
        <g key={i}>
          <rect x={56} y={128 + i * 30} width={14} height={10} fill={C.copper} />
          <rect x={300} y={128 + i * 30} width={14} height={10} fill={C.copper} />
          <rect x={88 + i * 30} y={96} width={10} height={14} fill={C.copper} />
          <rect x={88 + i * 30} y={340} width={10} height={14} fill={C.copper} />
        </g>
      ))}
      <rect x={70} y={110} width={230} height={230} rx={14} fill={mix(rgba(C.slate, 0.16), rgba(C.slate, 0.16), 0)} stroke={C.slate} strokeWidth={4} />
      {labels ? <Tx x={185} y={326} s={22} c={C.slate} w={700}>microcontroller</Tx> : null}
      {code > 0 ? (
        <g opacity={clamp01(code * 1.5)} transform={`translate(0,${(1 - code) * -30})`}>
          <rect x={92} y={132} width={186} height={150} rx={10} fill={rgba(codeC, 0.2)} stroke={codeC} strokeWidth={3} />
          {[0, 1, 2, 3, 4].map(i => <rect key={i} x={108} y={150 + i * 24} width={[120, 90, 140, 70, 110][i]} height={8} rx={4} fill={rgba(codeC, 0.7)} />)}
        </g>
      ) : null}
      {codeTag ? <g>{codeTag}</g> : null}
      {/* SPI lines */}
      <g opacity={lineO}>
        {SPI_Y.map((ly, i) => (
          <g key={i}>
            <line x1={314} y1={ly} x2={520} y2={ly} stroke={C.copper} strokeWidth={4} />
            {labels ? <text x={417} y={ly - 8} fill={rgba(C.copper, 0.95)} fontFamily={MONO} fontSize={22} fontWeight={700} textAnchor="middle">{SPI_N[i]}</text> : null}
          </g>
        ))}
      </g>
      {spi !== null ? [0, 1, 2, 3].map(k => {
        const ph = ((spi / 40 + k / 4) % 1 + 1) % 1;
        return (
          <g key={k}>
            <rect x={lerp(320, 506, ph) - 7} y={SPI_Y[2] - 7} width={14} height={14} rx={3} fill={C.lilac} />
            <rect x={lerp(506, 320, ph) - 7} y={SPI_Y[3] - 7} width={14} height={14} rx={3} fill={C.lilac} />
          </g>
        );
      }) : null}
      {/* flash chip */}
      {SPI_Y.map((ly, i) => <rect key={i} x={506} y={ly - 5} width={14} height={10} fill={C.copper} />)}
      {[0, 1, 2, 3].map(i => <rect key={i} x={690} y={165 + i * 36} width={14} height={10} fill={C.copper} />)}
      <rect x={520} y={140} width={170} height={170} rx={10} fill={mix(rgba(C.slate, 0.16), rgba(C.lilac, 0.45), flash)} stroke={mix(C.slate, C.lilac, flash)} strokeWidth={4} />
      <Tx x={605} y={222} s={30} c={C.text} w={800}>flash</Tx>
      {labels ? <Tx x={605} y={256} s={22} c={C.dim} w={600}>8 Mbit</Tx> : null}
      {flashTag}
      {/* LED, sensor, power lamp */}
      {led ? <circle cx={120} cy={395} r={30} fill={rgba(led, 0.22)} /> : null}
      <circle cx={120} cy={395} r={16} fill={led || CAPOFF} stroke={led || C.slate} strokeWidth={3} />
      {labels ? <Tx x={148} y={403} s={24} c={C.dim} a="start" w={700}>LED</Tx> : null}
      <rect x={300} y={378} width={50} height={36} rx={6} fill={rgba(C.slate, 0.16)} stroke={C.slate} strokeWidth={3} />
      <path d="M308,396 q6,-10 12,0 t12,0 t12,0" fill="none" stroke={C.slate} strokeWidth={2.5} />
      {labels ? <Tx x={362} y={404} s={24} c={C.dim} a="start" w={700}>sensor</Tx> : null}
      {power ? <circle cx={700} cy={56} r={24} fill={rgba(power, 0.25)} /> : null}
      <circle cx={700} cy={56} r={12} fill={power || CAPOFF} stroke={power || C.slate} strokeWidth={3} />
      {labels ? <Tx x={676} y={64} s={22} c={C.dim} a="end" w={700}>power</Tx> : null}
      {lamps ? (
        <g opacity={lampsO}>
          {lamps.map((lc, i) => (
            <g key={i}>
              {lc ? <circle cx={110 + i * 150} cy={52} r={26} fill={rgba(lc, 0.22)} /> : null}
              <circle cx={110 + i * 150} cy={52} r={15} fill={lc || CAPOFF} stroke={lc || C.slate} strokeWidth={3} />
              <Tx x={134 + i * 150} y={60} s={22} c={C.dim} a="start" w={700}>{['flash', 'LED', 'sensor'][i]}</Tx>
            </g>
          ))}
        </g>
      ) : null}
      {children}
    </g>
  );
};

// ================================================================ the code card (recurring 2)
export type CLine = string | {t: string; g?: string; f?: boolean};
const KW = /\b(if|else|for|return|typedef|struct|const|char|void|int|uint8_t|uint16_t|uint32_t|enum|switch|case|break)\b|#define/g;
export const paint = (line: string, key: string | number) => {
  const out: React.ReactNode[] = [];
  let rest = line, n = 0;
  // comments
  let com = '';
  const ci = rest.search(/\/\/|\/\*/);
  if (ci >= 0 && !/"[^"]*(\/\/|\/\*)[^"]*"/.test(rest.slice(0, rest.length))) { com = rest.slice(ci); rest = rest.slice(0, ci); }
  else if (ci >= 0) { const q = rest.lastIndexOf('"'); const c2 = rest.slice(q + 1).search(/\/\/|\/\*/); if (c2 >= 0) { com = rest.slice(q + 1 + c2); rest = rest.slice(0, q + 1 + c2); } }
  const re = /("[^"]*")|(0x[0-9A-Fa-f]+)|\b(if|else|for|return|typedef|struct|const|char|void|int|uint8_t|uint16_t|uint32_t|enum|switch|case|break)\b|(#define)/g;
  let last = 0; let m: RegExpExecArray | null;
  while ((m = re.exec(rest))) {
    out.push(rest.slice(last, m.index));
    const col = m[1] ? '#e3d3b0' : m[2] ? C.lilac : C.blue;
    out.push(<span key={`${key}_${n++}`} style={{color: col, fontWeight: m[3] || m[4] ? 700 : undefined}}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  out.push(rest.slice(last));
  if (com) out.push(<span key={`${key}_c`} style={{color: C.dim}}>{com}</span>);
  void KW;
  return out;
};
/** Gutter role colours: blue application/test code, teal interface, lilac register-level values, rose event marker. */
export const GUT: Record<string, string> = {b: C.blue, t: C.teal, l: C.lilac, r: C.rose, '': 'transparent'};
export const codeLH = (s: number) => Math.round(s * 1.5);
export const codePad = (s: number, title?: boolean) => Math.round(s * 0.6) + (title ? Math.round(s * 1.75) : 0);
/** A dark card of C. lines may carry a gutter role (g) and be faint (f). hl(i) lights line i (0..1);
    when any line is lit the others dim. Line i's top is y + codePad + i * codeLH. */
export const CodeCard: React.FC<{x: number; y: number; w: number; h?: number; lines: CLine[]; s?: number; at?: K; d?: number; out?: K; hl?: (i: number) => number; hc?: (i: number) => string; dimTo?: number; title?: React.ReactNode; o?: number; border?: string; from?: any; children?: React.ReactNode}> =
  ({x, y, w, h, lines, s = 26, at = 0, d = 0, out, hl, hc, dimTo = 0.45, title, o = 1, border = C.slate, from = 'up', children}) => {
    const lh = codeLH(s);
    const L = lines.map(l => typeof l === 'string' ? {t: l, g: '', f: false} : {g: '', f: false, ...l});
    const hv = L.map((_, i) => (hl ? clamp01(hl(i)) : 0));
    const any = Math.max(0, ...hv);
    return (
      <In at={at} d={d} out={out} x={x} y={y} w={w} h={h} from={from}>
        <div style={{position: 'relative', boxSizing: 'border-box', width: '100%', height: h ? '100%' : undefined, borderRadius: 18, background: '#0f1218', border: `2px solid ${rgba(border, 0.5)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden', opacity: o, paddingBottom: Math.round(s * 0.6)}}>
          {title ? <div style={{...txt(Math.max(22, s * 0.85), 700, C.dim, true), padding: `${Math.round(s * 0.4)}px ${s}px`, height: Math.round(s * 1.75), boxSizing: 'border-box', borderBottom: `1px solid ${C.line}`, background: rgba(C.panel2, 0.9)}}>{title}</div> : null}
          <div style={{paddingTop: Math.round(s * 0.6)}}>
            {L.map((ln, i) => {
              const hh = hv[i];
              const op = (ln.f ? 0.42 : 1) * (any > 0 && hh === 0 ? 1 - (1 - dimTo) * any : 1);
              const col = hc ? hc(i) : C.gold;
              return (
                <div key={i} style={{display: 'flex', height: lh, alignItems: 'center', background: hh > 0 ? rgba(col, 0.14 * hh) : undefined}}>
                  <div style={{width: 8, alignSelf: 'stretch', background: ln.g ? GUT[ln.g] : 'transparent', opacity: ln.f ? 0.4 : 0.9}} />
                  <div style={{width: 6, alignSelf: 'stretch', background: hh > 0 ? rgba(col, hh) : 'transparent'}} />
                  <div style={{...txt(s, 500, C.text, true), whiteSpace: 'pre', paddingLeft: Math.round(s * 0.6), opacity: op}}>{paint(ln.t || ' ', i)}</div>
                </div>
              );
            })}
          </div>
          {children}
        </div>
      </In>
    );
  };

// ================================================================ the terminal (recurring 3)
export type TLine = {t: string; at: K; d?: number; cmd?: boolean; c?: string; out?: K};
/** A serial terminal. Command lines type in after a teal prompt (2 frames a character); output lines appear whole.
    cursor: a key after which a fresh prompt waits with a blinking cursor. */
export const Terminal: React.FC<{x: number; y: number; w: number; h: number; lines: TLine[]; s?: number; at?: K; d?: number; out?: K; cursor?: K | null; title?: string; maxLines?: number; from?: any}> =
  ({x, y, w, h, lines, s = 30, at = 0, d = 0, out, cursor = null, title = 'serial terminal', maxLines, from = 'up'}) => {
    const S = useS();
    const vis = lines.filter(l => S.on(l.at, l.d || 0) && (l.out === undefined || !S.on(l.out)));
    const lh = Math.round(s * 1.42);
    const cap = maxLines ?? Math.floor((h - 60 - 30) / lh);
    const fresh = cursor !== null && S.on(cursor);
    const shown = vis.slice(Math.max(0, vis.length + (fresh ? 1 : 0) - cap));
    const blink = Math.floor(S.f / 14) % 2 === 0;
    const last = shown[shown.length - 1];
    const typing = last && last.cmd && !fresh ? Math.floor((S.f - S.at(last.at, last.d || 0)) / 2) < last.t.length : false;
    return (
      <In at={at} d={d} out={out} x={x} y={y} w={w} h={h} from={from}>
        <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 16, background: '#0b0d12', border: `2px solid ${rgba(C.teal, 0.45)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
          <div style={{height: 46, display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px', borderBottom: `1px solid ${C.line}`, background: rgba(C.panel2, 0.9)}}>
            {[0, 1, 2].map(i => <div key={i} style={{width: 12, height: 12, borderRadius: 6, background: C.line}} />)}
            <div style={{...txt(22, 700, C.dim), marginLeft: 8}}>{title}</div>
          </div>
          <div style={{padding: '14px 22px'}}>
            {shown.map((l, i) => {
              const n = l.cmd ? Math.max(0, Math.min(l.t.length, Math.floor((S.f - S.at(l.at, l.d || 0)) / 2) + 1)) : l.t.length;
              const isLast = i === shown.length - 1;
              return (
                <div key={i} style={{...txt(s, 500, l.c || (l.cmd ? C.text : '#cfd6c6'), true), height: lh, whiteSpace: 'pre'}}>
                  {l.cmd ? <span style={{color: C.teal, fontWeight: 700}}>{'> '}</span> : null}{l.t.slice(0, n)}
                  {isLast && l.cmd && !fresh && (typing || blink) ? <span style={{display: 'inline-block', width: s * 0.55, height: s * 1.0, background: C.text, verticalAlign: 'middle', marginLeft: 2, opacity: 0.85}} /> : null}
                </div>
              );
            })}
            {fresh ? (
              <div style={{...txt(s, 500, C.text, true), height: lh}}>
                <span style={{color: C.teal, fontWeight: 700}}>{'> '}</span>
                {blink ? <span style={{display: 'inline-block', width: s * 0.55, height: s * 1.0, background: C.text, verticalAlign: 'middle', opacity: 0.85}} /> : null}
              </div>
            ) : null}
          </div>
        </div>
      </In>
    );
  };

// ================================================================ the fault panel (recurring 4)
/** One annunciator cap. c is its lit colour (null: dark); lit 0..1. */
export const CapLamp: React.FC<{x: number; y: number; w: number; h: number; c?: string | null; lit?: number; label?: React.ReactNode; s?: number; mono?: boolean; dimLabel?: boolean}> = ({x, y, w, h, c = null, lit = 0, label, s = 22, mono, dimLabel}) => {
  const L = c ? clamp01(lit) : 0;
  const col = c || C.slate;
  return (
    <g>
      {L > 0 ? <rect x={x - 8} y={y - 8} width={w + 16} height={h + 16} rx={14} fill={rgba(col, 0.22 * L)} /> : null}
      <rect x={x} y={y} width={w} height={h} rx={8} fill={mix(CAPOFF, col, L * 0.92)} stroke={mix(C.line, col, L)} strokeWidth={3} />
      <rect x={x + 5} y={y + 5} width={w - 10} height={5} rx={2.5} fill={rgba('#ffffff', 0.06 + 0.12 * L)} />
      {label ? <text x={x + w / 2} y={y + h / 2 + s * 0.36} textAnchor="middle" fill={L > 0.5 ? C.bg : dimLabel ? rgba(C.dim, 0.7) : C.dim} fontFamily={mono ? MONO : FONT} fontWeight={800} fontSize={s}>{label}</text> : null}
    </g>
  );
};
/** The panel face the caps sit on. */
export const PanelFace: React.FC<{x: number; y: number; w: number; h: number; o?: number; title?: string}> = ({x, y, w, h, o = 1, title}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx={16} fill={PANEL} stroke={C.line} strokeWidth={3} />
    {[[x + 14, y + 14], [x + w - 14, y + 14], [x + 14, y + h - 14], [x + w - 14, y + h - 14]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={4} fill={C.line} />)}
    {title ? <Tx x={x + w / 2} y={y + 34} s={22} c={C.dim} w={800}>{title}</Tx> : null}
  </g>
);

// ================================================================ byte cells (the flash sector, RAM)
/** A grid of byte cells. val(i) is the shown text (null: blank); fill/stroke/tc colour cell i. */
export const Cells: React.FC<{x: number; y: number; cols: number; n: number; cw: number; ch?: number; gap?: number; val?: (i: number) => string | null; fill?: (i: number) => string; stroke?: (i: number) => string; tc?: (i: number) => string; fs?: number; o?: number; base?: string}> =
  ({x, y, cols, n, cw, ch, gap = 4, val, fill, stroke, tc, fs = 22, o = 1, base = C.lilac}) => {
    const hh = ch ?? cw;
    return (
      <g opacity={o}>
        {Array.from({length: n}, (_, i) => {
          const cx = x + (i % cols) * (cw + gap), cy = y + Math.floor(i / cols) * (hh + gap);
          const v = val ? val(i) : null;
          return (
            <g key={i}>
              <rect x={cx} y={cy} width={cw} height={hh} rx={5} fill={fill ? fill(i) : rgba(base, 0.12)} stroke={stroke ? stroke(i) : rgba(base, 0.55)} strokeWidth={2} />
              {v !== null && v !== undefined ? <text x={cx + cw / 2} y={cy + hh / 2 + fs * 0.36} textAnchor="middle" fill={tc ? tc(i) : base} fontFamily={MONO} fontWeight={500} fontSize={fs}>{v}</text> : null}
            </g>
          );
        })}
      </g>
    );
  };
export const hex2 = (v: number) => ((v % 256 + 256) % 256).toString(16).toUpperCase().padStart(2, '0');
/** Example byte values (labelled for example where shown). */
export const exByte = (i: number, seed = 7) => hex2(Math.floor(Math.abs(Math.sin((i + 1) * 12.9898 * seed) * 43758.5453) % 256));

// ================================================================ cockpit world pieces used in more than one scene
/** The guarded switch: a toggle under a hinged clear guard with red sides. guard 0 down .. 1 up; flip 0..1. */
export const GuardedSwitch: React.FC<{x: number; y: number; s?: number; guard?: number; flip?: number; shake?: number; label?: string}> = ({x, y, s = 1, guard = 0, flip = 0, shake = 0, label}) => (
  <g transform={`translate(${x + shake},${y}) scale(${s})`}>
    <rect x={-70} y={-70} width={140} height={140} rx={14} fill={PANEL} stroke={C.line} strokeWidth={3} />
    {/* toggle */}
    <circle cx={0} cy={10} r={18} fill={CAPOFF} stroke={C.slate} strokeWidth={3} />
    <line x1={0} y1={10} x2={0} y2={10 + lerp(40, -44, flip)} stroke={C.text} strokeWidth={10} strokeLinecap="round" />
    <circle cx={0} cy={10 + lerp(40, -44, flip)} r={9} fill={C.text} />
    {/* guard: a red-sided clear cover hinged at the top */}
    <g transform={`translate(0,-52) scale(1,${lerp(1, -0.35, guard)}) translate(0,52)`}>
      <rect x={-46} y={-52} width={92} height={112} rx={10} fill={rgba(C.red, 0.12)} stroke={C.red} strokeWidth={5} />
      <line x1={-30} y1={-30} x2={30} y2={-30} stroke={rgba('#ffffff', 0.25)} strokeWidth={3} />
    </g>
    <rect x={-50} y={-58} width={100} height={8} rx={4} fill={C.slate} />
    {label ? <Tx x={0} y={104} s={26} c={C.text} w={700}>{label}</Tx> : null}
  </g>
);

/** A hand-lettered temporary placard, taped on at two corners; peel 0..1 lifts it away. */
export const Placard: React.FC<{x: number; y: number; peel?: number; o?: number; text?: string}> = ({x, y, peel = 0, o = 1, text = 'TEST: SPI ok?'}) => (
  <g opacity={o * (1 - clamp01(peel * 1.4 - 0.3))} transform={`translate(${x + peel * 60},${y - peel * 90}) rotate(${-4 + peel * 28})`}>
    <rect x={-120} y={-38} width={240} height={76} rx={4} fill="#efe6cf" stroke="#c9bfa5" strokeWidth={2} />
    <rect x={-136} y={-46} width={44} height={16} fill={rgba('#ffffff', 0.45)} transform="rotate(-30 -114 -38)" />
    <rect x={92} y={-46} width={44} height={16} fill={rgba('#ffffff', 0.45)} transform="rotate(30 114 -38)" />
    <text x={0} y={11} textAnchor="middle" fill="#2a2a2a" fontFamily={MONO} fontWeight={700} fontSize={28} fontStyle="italic">{text}</text>
  </g>
);

/** The challenge-and-response checklist card. rows reveal 0..1 each. */
export const CHECK_ROWS: [string, string][] = [['ORIGINAL', 'READ'], ['PATTERN', 'WRITTEN (formula)'], ['PATTERN', 'VERIFIED'], ['ORIGINAL', 'WRITTEN BACK'], ['ORIGINAL', 'VERIFIED']];
export const Checklist: React.FC<{x: number; y: number; w?: number; s?: number; rows: number[]; foot?: number; o?: number}> = ({x, y, w = 620, s = 1, rows, foot = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={0} y={0} width={w} height={480} rx={18} fill={PANEL} stroke={C.line} strokeWidth={3} />
    <rect x={0} y={0} width={w} height={70} rx={18} fill={rgba(C.slate, 0.14)} />
    <Tx x={w / 2} y={47} s={32} c={C.text} w={800}>ANY MEMORY</Tx>
    {CHECK_ROWS.map(([a, b], i) => {
      const p = clamp01(rows[i] ?? 0);
      const yy = 128 + i * 66;
      return (
        <g key={i}>
          <line x1={34} y1={yy + 12} x2={w - 34} y2={yy + 12} stroke={rgba(C.dim, 0.45)} strokeWidth={2.5} strokeDasharray="2 9" strokeLinecap="round" />
          <g opacity={clamp01(p * 2)}><rect x={30} y={yy - 26} width={a.length * 19 + 16} height={40} fill={PANEL} /><Tx x={36} y={yy} s={28} c={C.text} a="start" w={800} mono>{a}</Tx></g>
          <g opacity={clamp01(p * 2 - 1)}><rect x={w - 36 - b.length * 17 - 14} y={yy - 26} width={b.length * 17 + 14} height={40} fill={PANEL} /><Tx x={w - 36} y={yy} s={26} c={C.green} a="end" w={700} mono>{b}</Tx></g>
        </g>
      );
    })}
    <g opacity={clamp01(foot)}><Tx x={w / 2} y={456} s={26} c={C.green} w={800}>checklist complete</Tx></g>
  </g>
);

/** One index tab of the quick-reference binder: a name chip, a socket holding a Cmd… plug, a help line. */
export type TabRow = {name: string; cmd: string; help: string};
export const TABS: TabRow[] = [
  {name: 'ver', cmd: 'CmdVersion', help: 'Display firmware version'},
  {name: 'flashTest', cmd: 'CmdFlashTest', help: 'Runs the flash unit test, prints number of errors upon completion'},
  {name: 'blinkLed', cmd: 'CmdBlinkLed', help: 'Sets the LED to blink at a desired rate (parameter: frequency (Hz))'},
  {name: 'help', cmd: 'CmdHelp', help: 'Prints out help messages'},
];
export const Tab: React.FC<{x: number; y: number; w: number; h?: number; row?: TabRow | null; glow?: number; o?: number; nameNode?: React.ReactNode; helpHi?: number; plugTxt?: [string, string] | null; end?: boolean; s?: number}> =
  ({x, y, w, h = 92, row, glow = 0, o = 1, nameNode, helpHi = 0, plugTxt = null, end, s = 26}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: '10px 22px 22px 10px', background: mix(PANEL, rgba(C.teal, 0.3), glow), border: `2px solid ${mix(C.line, C.teal, glow)}`, boxShadow: glow > 0 ? `0 0 ${24 * glow}px ${rgba(C.teal, 0.5 * glow)}` : undefined}} />
      {end ? (
        <div style={{position: 'absolute', left: 20, top: 0, height: h, display: 'flex', alignItems: 'center', gap: 22}}>
          <span style={{...txt(s + 2, 700, C.text, true)}}>{'{"",0,""}'}</span>
          <svg width={40} height={46}><line x1={6} y1={4} x2={6} y2={44} stroke={C.slate} strokeWidth={4} /><path d="M8,6 L36,14 L8,24 Z" fill={C.red} /></svg>
        </div>
      ) : row ? (
        <div style={{position: 'absolute', left: 16, top: 0, height: h, right: 16, display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{width: 186, flexShrink: 0}}>{nameNode ?? <span style={{display: 'inline-block', padding: '4px 12px', borderRadius: 10, background: rgba(C.text, 0.08), border: `2px solid ${rgba(C.text, 0.4)}`, ...txt(s + 2, 700, C.text, true)}}>{row.name}</span>}</div>
          <div style={{width: 300, flexShrink: 0, display: 'flex', alignItems: 'center'}}>
            <div style={{border: `3px solid ${C.teal}`, borderRadius: 10, padding: '3px 8px 3px 6px', display: 'flex', alignItems: 'center', gap: 6, background: rgba(C.teal, 0.08)}}>
              <div style={{background: rgba(C.blue, 0.22), border: `2px solid ${C.blue}`, borderRadius: 7, padding: '1px 8px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start'}}>
                {plugTxt && plugTxt[0] ? <span style={{...txt(22, 700, C.gold, true), lineHeight: 1.05}}>{plugTxt[0]}</span> : null}
                <span style={{...txt(s - 2, 700, C.blue, true), lineHeight: 1.15}}>{row.cmd}</span>
              </div>
              {plugTxt && plugTxt[1] ? <span style={{...txt(22, 700, C.gold, true)}}>{plugTxt[1]}</span> : null}
            </div>
          </div>
          <div style={{...txt(s - 2, 500, C.dim), whiteSpace: 'normal', lineHeight: 1.15, flex: 1}}>
            {helpHi > 0 && row.name === 'blinkLed' ? <>Sets the LED to blink at a desired rate <span style={{color: C.gold, background: rgba(C.gold, 0.16 * helpHi), fontWeight: 700}}>(parameter: frequency (Hz))</span></> : row.help}
          </div>
        </div>
      ) : null}
    </div>
  );

/** The flight recorder: a flat slate box with a ring of eight lilac byte slots. vals[i] shown in slot i; head points at a slot. */
export const Recorder: React.FC<{x: number; y: number; s?: number; vals: (string | null)[]; head?: number | null; hot?: number; o?: number; fresh?: number[]}> = ({x, y, s = 1, vals, head = null, hot = -1, o = 1, fresh = []}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-190} y={-190} width={380} height={380} rx={30} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={4} />
    {[[-160, -160], [160, -160], [-160, 160], [160, 160]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={6} fill={C.slate} />)}
    <circle cx={0} cy={0} r={128} fill="none" stroke={rgba(C.lilac, 0.25)} strokeWidth={3} strokeDasharray="4 8" />
    {vals.map((v, i) => {
      const a = (-90 + i * 45) * Math.PI / 180;
      const cx = Math.cos(a) * 128, cy = Math.sin(a) * 128;
      const isHot = i === hot, fr = fresh.includes(i);
      return (
        <g key={i}>
          <rect x={cx - 34} y={cy - 28} width={68} height={56} rx={9} fill={isHot ? rgba(C.lilac, 0.45) : fr ? rgba(C.lilac, 0.28) : rgba(C.lilac, 0.12)} stroke={C.lilac} strokeWidth={isHot ? 4 : 2.5} />
          {v !== null ? <text x={cx} y={cy + 11} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={30}>{v}</text> : null}
        </g>
      );
    })}
    {head !== null ? (() => {
      const a = (-90 + head * 45) * Math.PI / 180;
      return <g><line x1={0} y1={0} x2={Math.cos(a) * 82} y2={Math.sin(a) * 82} stroke={C.text} strokeWidth={6} strokeLinecap="round" /><circle cx={0} cy={0} r={12} fill={C.text} /></g>;
    })() : null}
  </g>
);

/** The sensor station: a pole with three sensors, each with a reading stream. stopped[i] 0..1 turns sensor i red. */
export const Station: React.FC<{x: number; y: number; s?: number; stopped?: number[]; phase?: number; o?: number}> = ({x, y, s = 1, stopped = [0, 0, 0], phase = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <line x1={0} y1={-130} x2={0} y2={120} stroke={C.slate} strokeWidth={8} />
    <path d="M-50,120 L50,120" stroke={C.slate} strokeWidth={8} strokeLinecap="round" />
    {[0, 1, 2].map(i => {
      const yy = -110 + i * 70, st = clamp01(stopped[i]);
      const c = mix(C.slate, C.red, st);
      return (
        <g key={i}>
          <line x1={0} y1={yy} x2={36} y2={yy} stroke={C.slate} strokeWidth={5} />
          <rect x={36} y={yy - 20} width={46} height={40} rx={8} fill={rgba(c, 0.2)} stroke={c} strokeWidth={4} />
          {[0, 1, 2, 3].map(k => {
            const px = 96 + ((phase * 4 + k * 40) % 160);
            return st < 0.5 ? <circle key={k} cx={px} cy={yy} r={5} fill={C.gold} opacity={1 - (px - 96) / 170} /> : null;
          })}
        </g>
      );
    })}
  </g>
);

/** The medical device: a flat box with a screen trace. halt 0..1 flattens the trace's end; alarm 0..1 lights its lamp. */
export const Medical: React.FC<{x: number; y: number; s?: number; phase?: number; halt?: number; alarm?: number; o?: number}> = ({x, y, s = 1, phase = 0, halt = 0, alarm = 0, o = 1}) => {
  const pts: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const t = i / 60;
    const xx = -110 + 220 * t;
    const k = ((t * 3 + phase / 60) % 1);
    let v = k > 0.42 && k < 0.5 ? -40 * Math.sin((k - 0.42) / 0.08 * Math.PI) : k > 0.5 && k < 0.56 ? 18 * Math.sin((k - 0.5) / 0.06 * Math.PI) : 0;
    if (t > 1 - halt) v = 0;
    pts.push(`${xx},${10 + v}`);
  }
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <rect x={-150} y={-100} width={300} height={200} rx={20} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={4} />
      <rect x={-125} y={-70} width={250} height={130} rx={10} fill="#0b0d12" stroke={C.line} strokeWidth={2} />
      <polyline points={pts.join(' ')} fill="none" stroke={C.green} strokeWidth={4} strokeLinejoin="round" />
      {alarm > 0 ? <circle cx={110} cy={-100} r={34} fill={rgba(C.red, 0.3 * alarm)} /> : null}
      <path d="M92,-100 a18,18 0 0 1 36,0 Z" fill={mix(CAPOFF, C.red, alarm)} stroke={mix(C.slate, C.red, alarm)} strokeWidth={3} />
      <rect x={-40} y={72} width={80} height={12} rx={6} fill={rgba(C.slate, 0.4)} />
    </g>
  );
};

/** A flow gate in the code card's gutter: a short post and a bar that swings shut (shut 1) or open (0). */
export const Gate: React.FC<{x: number; y: number; shut?: number; c?: string}> = ({x, y, shut = 0, c = C.text}) => (
  <g>
    <rect x={x - 4} y={y - 20} width={8} height={40} rx={3} fill={c} />
    <line x1={x} y1={y - 16} x2={x + Math.cos(lerp(-80, 0, shut) * Math.PI / 180) * 34} y2={y - 16 + Math.sin(lerp(-80, 0, shut) * Math.PI / 180) * 34} stroke={c} strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** The press-to-test lamp row as a small thumbnail: a panel of six caps. lit 0..1 lights all (the lamp test). */
export const LampTest: React.FC<{x: number; y: number; s?: number; lit?: number; greens?: number}> = ({x, y, s = 1, lit = 0, greens = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <PanelFace x={0} y={0} w={300} h={150} />
    {[0, 1, 2, 3, 4, 5].map(i => <CapLamp key={i} x={22 + (i % 3) * 92} y={22 + Math.floor(i / 3) * 62} w={78} h={46} c={i < greens ? C.green : CAUTION} lit={i < greens ? 1 : lit} />)}
  </g>
);

/** The overhead panel in cross-section (S6-2): invoker on the left, toggles sticking out of a dashed face, wiring behind.
    Local frame; ends[i] is the text at wire i's end. */
export const OVER = {face: 1000, toggleY: [430, 590, 750, 910]};

/** Keyframed value: starts at pts[0][1] and eases to each next value on its key (dur frames each). */
export const kf = (S: ReturnType<typeof useS>, pts: [K, number][], dur = 14) => {
  let v = pts[0][1];
  for (let i = 1; i < pts.length; i++) v = lerp(v, pts[i][1], S.ease(pts[i][0], dur));
  return v;
};
/** A point on an ellipse at angle a (degrees, 0 = right, clockwise on screen). */
export const ell = (cx: number, cy: number, rx: number, ry: number, a: number) => [cx + rx * Math.cos(a * Math.PI / 180), cy + ry * Math.sin(a * Math.PI / 180)] as const;
/** A pie wedge path from angle a0 to a1 (degrees, 0 = up, clockwise). */
export const wedge = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  if (a1 - a0 < 0.5) return '';
  const p = (a: number) => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `M${cx},${cy} L${x0},${y0} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1},${y1} Z`;
};
