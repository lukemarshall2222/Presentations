// This video's own recurring elements: the header parser (its code, as checked with Kani 0.68.0 in
// scratchpad kani/check/part6), the byte strip, the lilac fan of buffers, and the codebase map.
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, rnd, CL, interpolate} from './kit';
import {CodeCard, Ln, CHL, CMark} from './kani';
type K = string | number;

// ---------------------------------------------------------------- the parser
/** parse as first written (s01_lib_bug.rs, lines 7–26 of the file): it trusts the length field. */
export const PARSE_BUG: string[] = [
  '/// A 4-byte header (version, flags, 16-bit body length), then the body.',
  'pub fn parse(buf: &[u8]) -> Option<(Header, &[u8])> {',
  '    if buf.len() < 4 {',
  '        return None;',
  '    }',
  '    let version = buf[0];',
  '    if version != 1 && version != 2 {',
  '        return None;',
  '    }',
  '    let flags = buf[1];',
  '    let body_len = u16::from_be_bytes([buf[2], buf[3]]) as usize;',
  '    let body = &buf[4..4 + body_len];',
  '    if version == 2 && flags & 0x80 != 0 && body.is_empty() {',
  '        return None;',
  '    }',
  '    Some((Header { version, flags, body_len }, body))',
  '}',
];
/** The three lines the fix adds (s02_lib_fixed.rs, lines 18–20), before the slice. */
export const FIX: string[] = ['    if buf.len() - 4 < body_len {', '        return None;', '    }'];
/** parse after the fix: file lines 7–26 of s02_lib_fixed.rs. Index i is file line i + 7. */
export const PARSE_FIXED: string[] = [...PARSE_BUG.slice(0, 11), ...FIX, ...PARSE_BUG.slice(11)];
export const fileLine = (i: number) => i + 7;

/** The parser card, in blue (code under test). fix: show the fix lines (and when they slide in). */
export const Parser: React.FC<{x: number; y: number; w: number; s?: number; fix?: K | true; hl?: CHL[]; marks?: CMark[]; at?: K; d?: number; out?: K; title?: React.ReactNode; dim?: number[]; dimAt?: K}> =
  ({x, y, w, s = 22, fix, hl, marks, at = 0, d = 0, out, title = 'src/lib.rs', dim = [], dimAt}) => {
    const lines: Ln[] = [];
    PARSE_BUG.forEach((t, i) => {
      if (i === 11 && fix !== undefined) FIX.forEach(f => lines.push(fix === true ? {t: f, m: 'c'} : {t: f, m: 'c', at: fix}));
      lines.push({t, m: i === 0 ? '' : 'c', c: i === 0 ? C.dim : undefined, dim: dim.includes(i) ? dimAt : undefined});
    });
    return <CodeCard x={x} y={y} w={w} s={s} gut lines={lines} hl={hl} marks={marks} at={at} d={d} out={out} title={title} />;
  };

// ---------------------------------------------------------------- the byte strip
/** Field tints for the four header bytes. */
export const FIELD = ['#6aa9ff', '#9aa3b5', '#e6c07b', '#e6c07b'];
export const FIELD_NAME = ['version', 'flags', 'length', 'length'];
export const hex = (b: number) => b.toString(16).toUpperCase().padStart(2, '0');

/** One byte box. */
export const ByteBox: React.FC<{b: number | null; i?: number; s?: number; c?: string; ghost?: boolean; tint?: boolean; style?: React.CSSProperties}> = ({b, i = 9, s = 84, c, ghost, tint = true, style}) => {
  const col = c || (tint && i < 4 ? FIELD[i] : C.slate);
  return (
    <div style={{width: s, height: s, boxSizing: 'border-box', borderRadius: s * 0.14, border: ghost ? `3px dashed ${C.red}` : `3px solid ${rgba(col, 0.9)}`, background: ghost ? rgba(C.red, 0.06) : rgba(col, tint && i < 4 ? 0.2 : 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: s * 0.36, color: ghost ? C.red : C.text, ...style}}>
      {ghost ? '?' : b === null ? '' : hex(b)}
    </div>
  );
};

/** A buffer as a row of byte boxes. ghost: extra dashed boxes past the end. c: one colour for all. */
export const Strip: React.FC<{bytes: number[]; x: number; y: number; s?: number; gap?: number; at?: K; d?: number; out?: K; c?: string; ghost?: number; tint?: boolean; from?: any; stagger?: number}> =
  ({bytes, x, y, s = 84, gap = 10, at = 0, d = 0, out, c, ghost = 0, tint = true, from = 'left', stagger = 0}) => {
    const S = useS();
    return (
      <>
        {bytes.map((b, i) => (
          <In key={i} at={at} d={d + i * stagger} out={out} x={x + i * (s + gap)} y={y} from={from}>
            <ByteBox b={b} i={i} s={s} c={c} tint={tint} />
          </In>
        ))}
        {Array.from({length: ghost}, (_, k) => (
          <In key={'g' + k} at={at} d={d} out={out} x={x + (bytes.length + k) * (s + gap)} y={y} from="fade">
            <ByteBox b={null} s={s} ghost style={{opacity: 0.4 + 0.6 * Math.abs(Math.sin(S.f / 9))}} />
          </In>
        ))}
      </>
    );
  };

/** A deterministic buffer for the fan: first byte, length 0..8. */
export const fanBuf = (k: number) => {
  const len = Math.floor(rnd('len' + k) * 9);
  return Array.from({length: len}, (_, i) => (i === 0 ? [1, 2, 1, 7, 0, 2, 1, 255][k % 8] : Math.floor(rnd(`b${k}-${i}`) * 256)));
};

/** The lilac fan of buffers: n strips of every length up to 8, in two columns from (x, y), arriving one after
    another on a key (sliding in from the left, as if poured). keep(b) false makes a strip fall away from `drop` on. */
export const Fan: React.FC<{x: number; y: number; n?: number; s?: number; at: K; step?: number; keep?: (b: number[]) => boolean; drop?: K; rows?: number; colW?: number}> =
  ({x, y, n = 14, s = 22, at, step = 3, keep, drop, rows = 7, colW = 250}) => {
    const S = useS();
    if (!S.on(at)) return null;
    return (
      <>
        {Array.from({length: n}, (_, k) => {
          const b = fanBuf(k);
          const t = S.ease(at, 14, k * step);
          if (t <= 0) return null;
          const gone = keep && drop !== undefined && !keep(b) ? S.ease(drop, 18, (k % 5) * 2) : 0;
          const x0 = x + Math.floor(k / rows) * colW - (1 - t) * 60, y0 = y + (k % rows) * (s + 10);
          return (
            <div key={k} style={{position: 'absolute', left: x0, top: y0 + gone * 140, opacity: t * (1 - gone), display: 'flex', gap: 3}}>
              {b.length === 0 ? <div style={{fontFamily: MONO, fontSize: s * 0.6, color: rgba(C.violet, 0.8), height: s, lineHeight: `${s}px`}}>(empty)</div> : null}
              {b.map((v, i) => (
                <div key={i} style={{width: s, height: s, boxSizing: 'border-box', borderRadius: 4, border: `2px solid ${rgba(C.violet, 0.85)}`, background: rgba(C.violet, i === 0 ? 0.32 : 0.14), fontFamily: MONO, fontSize: s * 0.42, color: C.text, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i === 0 ? hex(v) : ''}</div>
              ))}
            </div>
          );
        })}
      </>
    );
  };

// ---------------------------------------------------------------- the codebase map (for example)
export type Tile = {x: number; y: number; w: number; h: number; name: string; mod: number; tests: number};
export const MODS = [
  {name: 'net/', x: 180, y: 300, w: 470, h: 290},
  {name: 'proto/', x: 690, y: 300, w: 520, h: 290},
  {name: 'store/', x: 1250, y: 300, w: 490, h: 290},
  {name: 'cli/', x: 180, y: 640, w: 360, h: 290},
  {name: 'crypto/', x: 580, y: 640, w: 420, h: 290},
  {name: 'util/', x: 1040, y: 640, w: 700, h: 290},
];
const NAMES = [
  ['socket.rs', 'tls.rs', 'retry.rs', 'pool.rs', 'dns.rs', 'proxy.rs'],
  ['header.rs', 'frame.rs', 'decode.rs', 'encode.rs', 'varint.rs', 'checksum.rs'],
  ['log.rs', 'index.rs', 'page.rs', 'cache.rs', 'wal.rs', 'compact.rs'],
  ['main.rs', 'args.rs', 'config.rs', 'output.rs'],
  ['hash.rs', 'keys.rs', 'aead.rs', 'rand.rs', 'sign.rs', 'kdf.rs'],
  ['time.rs', 'bytes.rs', 'str.rs', 'fmt.rs', 'path.rs', 'env.rs', 'sync.rs', 'iter.rs', 'mem.rs'],
];
// how many tests touch each file: dense in proto/ and store/, sparse in cli/
const TESTS = [[3, 1, 2, 1, 0, 1], [9, 7, 8, 6, 5, 6], [4, 6, 3, 5, 6, 2], [1, 0, 1, 0], [2, 1, 2, 0, 1, 1], [1, 3, 1, 0, 1, 0, 1, 2, 0]];
export const TILES: Tile[] = MODS.flatMap((m, mi) => {
  const n = NAMES[mi].length, cols = n > 6 ? 5 : 3, rows = Math.ceil(n / cols);
  const tw = (m.w - 40 - (cols - 1) * 14) / cols, th = (m.h - 70 - (rows - 1) * 14) / rows;
  return NAMES[mi].map((name, k) => ({x: m.x + 20 + (k % cols) * (tw + 14), y: m.y + 50 + Math.floor(k / cols) * (th + 14), w: tw, h: th, name, mod: mi, tests: TESTS[mi][k]}));
});
export const PARSER_TILE = TILES.find(t => t.name === 'header.rs')!;

/** The map itself: module outlines and file tiles. hot: the parser tile's red outline. */
export const MapBase: React.FC<{hot?: boolean; o?: number}> = ({hot = true, o = 1}) => (
  <div style={{position: 'absolute', inset: 0, opacity: o}}>
    {MODS.map((m, i) => (
      <div key={i} style={{position: 'absolute', left: m.x, top: m.y, width: m.w, height: m.h, borderRadius: 22, border: `2px dashed ${rgba(C.slate, 0.45)}`, background: rgba(C.slate, 0.04), boxSizing: 'border-box'}}>
        <div style={{position: 'absolute', left: 18, top: 10, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.dim}}>{m.name}</div>
      </div>
    ))}
    {TILES.map((t, i) => {
      const isP = hot && t === PARSER_TILE;
      return (
        <div key={i} style={{position: 'absolute', left: t.x, top: t.y, width: t.w, height: t.h, borderRadius: 10, boxSizing: 'border-box', background: rgba(C.blue, 0.1), border: `${isP ? 4 : 2}px solid ${isP ? C.red : rgba(C.blue, 0.4)}`, display: 'flex', alignItems: 'flex-end', padding: '0 0 8px 10px'}}>
          <span style={{fontFamily: MONO, fontSize: 19, color: isP ? C.text : C.dim}}>{t.name}</span>
        </div>
      );
    })}
  </div>
);

/** Test dots on the tiles: each tile gets its tests as small green dots, lit in order on a key. */
export const TestDots: React.FC<{at: K; dur?: number}> = ({at, dur = 40}) => {
  const S = useS();
  if (!S.on(at)) return null;
  let n = 0;
  return (
    <>
      {TILES.flatMap((t, ti) => Array.from({length: t.tests}, (_, k) => {
        const idx = n++;
        const p = S.ease(at, 10, Math.round((idx / 90) * dur));
        const px = t.x + 14 + rnd(`dx${ti}-${k}`) * (t.w - 28), py = t.y + 10 + rnd(`dy${ti}-${k}`) * (t.h - 44);
        return <div key={`${ti}-${k}`} style={{position: 'absolute', left: px - 7, top: py - 7, width: 14, height: 14, borderRadius: 7, background: C.green, opacity: p * 0.9, transform: `scale(${0.4 + 0.6 * p})`, boxShadow: `0 0 8px ${rgba(C.green, 0.6)}`}} />;
      }))}
    </>
  );
};

/** A pin dropped on the map. */
export const Pin: React.FC<{x: number; y: number; t: React.ReactNode; at: K; c?: string; left?: boolean}> = ({x, y, t, at, c = C.gold, left}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.sp(at, 0, {damping: 10, stiffness: 160});
  return (
    <div style={{position: 'absolute', left: x - 22, top: y - 64 - (1 - p) * 120, opacity: Math.min(1, p * 2)}}>
      <svg width={44} height={64}><path d="M22 62 C22 62 4 36 4 22 A18 18 0 1 1 40 22 C40 36 22 62 22 62 Z" fill={c} stroke={C.bg} strokeWidth={3} /><circle cx={22} cy={22} r={7} fill={C.bg} /></svg>
      <div style={{position: 'absolute', top: 6, [left ? 'right' : 'left']: 52, whiteSpace: 'nowrap', fontFamily: FONT, fontSize: 26, fontWeight: 800, color: c, background: C.bg, border: `2px solid ${c}`, padding: '2px 12px', borderRadius: 8}}>{t}</div>
    </div>
  );
};

// ---------------------------------------------------------------- small shared pieces
/** A caption line in italics, centred, on a key. */
export const Cap: React.FC<{at: K; d?: number; y?: number; x?: number; w?: number; c?: string; s?: number; children?: React.ReactNode}> = ({at, d = 0, y = 930, x = 100, w = 1720, c = C.text, s = 34, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade">
    <div style={{textAlign: 'center', fontFamily: FONT, fontSize: s, fontStyle: 'italic', fontWeight: 600, color: c}}>{children}</div>
  </In>
);

/** Ease helpers for scenes. */
export const bell = (p: number) => Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, p))));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export {CL, interpolate};
