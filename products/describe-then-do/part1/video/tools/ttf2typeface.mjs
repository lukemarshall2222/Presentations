// Minimal TTF -> three.js typeface JSON for a given set of characters (simple and composite glyphs, quadratic outlines).
import { readFileSync, writeFileSync } from 'node:fs';
const [,, src, out, chars] = process.argv;
const b = readFileSync(src); const dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
const u16 = o => dv.getUint16(o), i16 = o => dv.getInt16(o), u32 = o => dv.getUint32(o);
const nt = u16(4), T = {};
for (let i = 0; i < nt; i++) { const o = 12 + i * 16; T[b.toString('latin1', o, o + 4)] = u32(o + 8); }
console.error('tables', Object.keys(T).join(' '));
const head = T.head, upm = u16(head + 18), locFmt = i16(head + 50);
const hhea = T.hhea, nHM = u16(hhea + 34), maxp = T.maxp, nG = u16(maxp + 4);
const adv = g => u16(T.hmtx + 4 * Math.min(g, nHM - 1));
const loca = g => locFmt ? u32(T.loca + 4 * g) : u16(T.loca + 2 * g) * 2;
// cmap format 4
let cm = null; const cmap = T.cmap;
for (let i = 0; i < u16(cmap + 2); i++) { const pid = u16(cmap + 4 + i * 8), eid = u16(cmap + 6 + i * 8), off = u32(cmap + 8 + i * 8); if (pid === 3 && eid === 1 || pid === 0) { if (u16(cmap + off) === 4) cm = cmap + off; } }
const gid = ch => { const c = ch.codePointAt(0); const n = u16(cm + 6) / 2; const ends = cm + 14, starts = ends + 2 * n + 2, deltas = starts + 2 * n, ro = deltas + 2 * n;
  for (let s = 0; s < n; s++) { const e = u16(ends + 2 * s), st = u16(starts + 2 * s); if (c <= e) { if (c < st) return 0; const r = u16(ro + 2 * s); if (!r) return (c + i16(deltas + 2 * s)) & 0xffff; const g = u16(ro + 2 * s + r + 2 * (c - st)); return g ? (g + i16(deltas + 2 * s)) & 0xffff : 0; } } return 0; };
const contours = (g) => { // returns list of contours: [{x,y,on}]
  const o = T.glyf + loca(g), o2 = T.glyf + loca(g + 1); if (o === o2) return [];
  const nc = i16(o); let p = o + 10;
  if (nc < 0) { // composite
    let all = []; let flags;
    do { flags = u16(p); const gi = u16(p + 2); p += 4; let dx, dy; if (flags & 1) { dx = i16(p); dy = i16(p + 2); p += 4; } else { dx = dv.getInt8(p); dy = dv.getInt8(p + 1); p += 2; }
      let a = 1, bb = 0, c = 0, d = 1; if (flags & 8) { a = d = i16(p) / 16384; p += 2; } else if (flags & 0x40) { a = i16(p) / 16384; d = i16(p + 2) / 16384; p += 4; } else if (flags & 0x80) { a = i16(p) / 16384; bb = i16(p + 2) / 16384; c = i16(p + 4) / 16384; d = i16(p + 6) / 16384; p += 8; }
      all = all.concat(contours(gi).map(ct => ct.map(q => ({x: a * q.x + c * q.y + dx, y: bb * q.x + d * q.y + dy, on: q.on}))));
    } while (flags & 0x20);
    return all;
  }
  const ends = []; for (let i = 0; i < nc; i++) ends.push(u16(p + 2 * i)); p += 2 * nc; const il = u16(p); p += 2 + il;
  const np = ends[nc - 1] + 1, fl = [];
  while (fl.length < np) { const f = b[p++]; fl.push(f); if (f & 8) { let r = b[p++]; while (r--) fl.push(f); } }
  const xs = [], ys = []; let v = 0;
  for (const f of fl) { if (f & 2) { const d = b[p++]; v += f & 16 ? d : -d; } else if (!(f & 16)) { v += i16(p); p += 2; } xs.push(v); }
  v = 0; for (const f of fl) { if (f & 4) { const d = b[p++]; v += f & 32 ? d : -d; } else if (!(f & 32)) { v += i16(p); p += 2; } ys.push(v); }
  const res = []; let s = 0; for (const e of ends) { const ct = []; for (let i = s; i <= e; i++) ct.push({x: xs[i], y: ys[i], on: !!(fl[i] & 1)}); res.push(ct); s = e + 1; }
  return res;
};
const toO = (cts) => { const cmd = [];
  for (const ct0 of cts) { if (!ct0.length) continue;
    // start at an on-curve point
    let k = ct0.findIndex(q => q.on); let ct;
    if (k < 0) { const m = {x: (ct0[0].x + ct0[1].x) / 2, y: (ct0[0].y + ct0[1].y) / 2, on: true}; ct = [m, ...ct0.slice(1), ct0[0]]; } else ct = [...ct0.slice(k), ...ct0.slice(0, k)];
    cmd.push('m', ct[0].x, ct[0].y); const n = ct.length;
    for (let i = 1; i <= n; i++) { const q = ct[i % n]; if (q.on) { cmd.push('l', q.x, q.y); continue; }
      const nx = ct[(i + 1) % n]; let ex, ey; if (nx.on) { ex = nx.x; ey = nx.y; i++; } else { ex = (q.x + nx.x) / 2; ey = (q.y + nx.y) / 2; }
      cmd.push('q', ex, ey, q.x, q.y); }
  }
  return cmd.map(v => typeof v === 'number' ? Math.round(v) : v).join(' '); };
const glyphs = {};
for (const ch of new Set(Array.from(chars))) { const g = gid(ch); const cts = contours(g); const xs = cts.flat().map(q => q.x);
  glyphs[ch] = {ha: adv(g), x_min: xs.length ? Math.min(...xs) : 0, x_max: xs.length ? Math.max(...xs) : 0, o: toO(cts)}; }
const bb = {xMin: i16(head + 36), yMin: i16(head + 38), xMax: i16(head + 40), yMax: i16(head + 42)};
writeFileSync(out, JSON.stringify({glyphs, familyName: 'JetBrains Mono', ascender: i16(hhea + 4), descender: i16(hhea + 6), underlinePosition: -100, underlineThickness: 50, boundingBox: bb, resolution: upm, original_font_information: {format: 0, fontFamily: 'JetBrains Mono (subset)'}, cssFontWeight: 'normal', cssFontStyle: 'normal'}));
console.error('upm', upm, 'glyphs', Object.keys(glyphs).join(''), Object.values(glyphs).map(g => g.ha).join(','));
