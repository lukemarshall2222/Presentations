// Name the Parts: this video's recorded elements and its drawing-office world.
// The plan sheet (a struct as a floor plan: one room per field, a title block with the struct's name),
// the question card for pause beats, and the office's marks: callout leaders, revision clouds, dimension
// lines, pencil traces, grid bubbles, site boundaries, drawing pins. All positions are 1920×1080 frame
// coordinates unless a component says "local".
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
import {R, monoStack} from './palette';
import {paintRust, ADV, LH} from './rustkit';
import {Illus} from './fx';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export {CL, interpolate};

export const MONOF = monoStack(MONO);
/** Inline text style, always with an explicit colour. */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONOF : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});
/** Inline painted Rust. */
export const rs = (t: string) => <span style={{fontFamily: MONOF, whiteSpace: 'pre', color: R.ident}}>{paintRust(t)}</span>;
/** Inline mono in one colour. */
export const mo = (t: React.ReactNode, c: string = C.text) => <span style={{fontFamily: MONOF, fontStyle: 'normal', whiteSpace: 'pre', color: c}}>{t}</span>;

/** A caption, on a key. */
export const Cap: React.FC<{at: K; d?: number; y: number; x: number; w?: number; c?: string; s?: number; out?: K; dim?: K; center?: boolean; italic?: boolean; children?: React.ReactNode}> = ({at, d = 0, y, x, w = 800, c = C.text, s = 34, out, dim, center, italic = true, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade" out={out} dim={dim}>
    <div style={{textAlign: center ? 'center' : 'left', fontFamily: FONT, fontSize: s, fontStyle: italic ? 'italic' : 'normal', fontWeight: 600, color: c, lineHeight: 1.25}}>{children}</div>
  </In>
);

/** A green line: a settled rule, on a key. */
export const Banner: React.FC<{at: K; d?: number; x: number; y: number; w: number; s?: number; c?: string; children?: React.ReactNode}> = ({at, d = 0, x, y, w, s = 34, c = C.green, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="up">
    <div style={{boxSizing: 'border-box', borderRadius: 14, padding: '14px 26px', background: rgba(c, 0.12), border: `2.5px solid ${rgba(c, 0.85)}`, textAlign: 'center', ...txt(s, 700, C.text), whiteSpace: 'normal'}}>{children}</div>
  </In>
);

/** A ✓ or ✗ drawn as a stroke (local SVG in a div at x, y; size s). */
export const Mark: React.FC<{x: number; y: number; p: number; s?: number; cross?: boolean; c?: string}> = ({x, y, p, s = 56, cross, c}) => {
  if (p <= 0) return null;
  const col = c ?? (cross ? C.red : C.green);
  const L1 = cross ? 'M10,10 L46,46' : 'M8,30 L22,45 L48,12';
  return (
    <svg width={s} height={s} viewBox="0 0 56 56" style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
      <path d={L1} pathLength={1} fill="none" stroke={col} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 1" strokeDashoffset={1 - clamp01(cross ? p * 2 : p)} />
      {cross ? <path d="M46,10 L10,46" pathLength={1} fill="none" stroke={col} strokeWidth={7} strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - clamp01(p * 2 - 1)} /> : null}
    </svg>
  );
};

// ---------------------------------------------------------------- the plan sheet (recurring 4)
export type Rm = {
  name?: string; type?: string; label?: React.ReactNode; // label: replaces name: type
  val?: React.ReactNode; valC?: string; valO?: number; valS?: number; valDy?: number; valBlur?: number;
  labelO?: number; draw?: number;            // wall draw 0..1
  edge?: string; edgeW?: number; dashed?: boolean; hatch?: number; // demolition: dashed walls + hatching
  dim?: number;                              // 0..1, dims the room's contents
  dx?: number; dy?: number;                  // content offset (labels and value travel together)
  ul?: number; ulC?: string;                 // underline under the label, 0..1
  fillC?: string; fillA?: number;            // a wash inside the room
  door?: React.ReactNode; doorO?: number;    // a mark at the room's door (bottom wall)
  note?: React.ReactNode; noteC?: string; noteO?: number; // a small word in the room's lower right
};
export type Rect = {x: number; y: number; w: number; h: number};
export const TB = 64; // title block height
/** Room rectangles (frame coordinates) of a sheet at x, y, w, h with n rooms in cols columns. */
export const sheetRooms = (x: number, y: number, w: number, h: number, n: number, cols = n, tb = TB): Rect[] => {
  const px = x + 30, py = y + 30, pw = w - 60, ph = h - 60 - (tb > 0 ? tb + 16 : 0);
  const rows = Math.ceil(n / cols);
  const rw = pw / cols, rh = ph / rows;
  return Array.from({length: n}, (_, i) => ({x: px + (i % cols) * rw, y: py + Math.floor(i / cols) * rh, w: rw, h: rh}));
};
export const titleRect = (x: number, y: number, w: number, h: number, tw = Math.min(w * 0.5, 380), tb = TB): Rect => ({x: x + w - 30 - tw, y: y + h - 30 - tb, w: tw, h: tb});

export type SheetP = {
  x: number; y: number; w: number; h: number; rooms: Rm[]; cols?: number;
  title?: React.ReactNode; titleO?: number; titleW?: number; titleS?: number; titleScale?: number; titleFill?: number; tb?: number;
  o?: number; frameW?: number; outerC?: string; dashedOuter?: number; ls?: number; vs?: number; illus?: boolean | string; illusO?: number;
  wallsO?: number; paper?: string; children?: React.ReactNode; style?: React.CSSProperties; noRooms?: boolean;
};
let hatchN = 0;
/** A struct drawn as an architect's floor plan: a pale-edged sheet with a ruled border, one room per field
    (name in warm white, type in teal), values in gold, a title block in the lower right. Children are drawn in
    sheet-local coordinates. */
export const Sheet: React.FC<SheetP> = ({x, y, w, h, rooms, cols, title, titleO = 1, titleW, titleS = 30, titleScale = 1, titleFill = 0, tb = TB, o = 1, frameW = 2, outerC, dashedOuter = 0, ls = 24, vs = 26, illus = true, illusO = 1, wallsO = 1, paper = C.panel, children, style, noRooms}) => {
  if (o <= 0) return null;
  const n = rooms.length;
  const rr = sheetRooms(0, 0, w, h, Math.max(1, n), cols ?? (n === 4 ? 2 : n), tb);
  const tr = titleRect(0, 0, w, h, titleW, tb);
  const hid = `hatch${(hatchN = (hatchN + 1) % 100000)}`;
  const oc = outerC ?? rgba(C.text, 0.42);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, ...style}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 6, background: paper, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
      <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <defs>
          <pattern id={hid} width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="16" stroke={C.red} strokeWidth="3" />
          </pattern>
        </defs>
        {/* the sheet's edge, and its ruled border */}
        <rect x={frameW / 2} y={frameW / 2} width={w - frameW} height={h - frameW} rx={6} fill="none" stroke={dashedOuter > 0 ? mix(oc, C.red, dashedOuter) : oc} strokeWidth={frameW}
          strokeDasharray={dashedOuter > 0 ? '18 12' : undefined} />
        <rect x={12} y={12} width={w - 24} height={h - 24} fill="none" stroke={rgba(C.slate, 0.45)} strokeWidth={1.5} />
        {/* rooms */}
        {noRooms ? null : rooms.map((r, i) => {
          const q = rr[i];
          const draw = r.draw ?? 1;
          if (draw <= 0) return null;
          const col = r.edge ?? (r.dashed ? C.red : C.slate);
          return (
            <g key={i} opacity={wallsO}>
              {r.fillA ? <rect x={q.x} y={q.y} width={q.w} height={q.h} fill={rgba(r.fillC ?? C.teal, r.fillA)} /> : null}
              {r.hatch ? <rect x={q.x + 4} y={q.y + 4} width={q.w - 8} height={q.h - 8} fill={`url(#${hid})`} opacity={0.28 * r.hatch} /> : null}
              {r.dashed
                ? <rect x={q.x} y={q.y} width={q.w} height={q.h} fill="none" stroke={col} strokeWidth={r.edgeW ?? 3} strokeDasharray="14 10" />
                : <rect x={q.x} y={q.y} width={q.w} height={q.h} pathLength={1} fill="none" stroke={col} strokeWidth={r.edgeW ?? 3} strokeDasharray="1 1" strokeDashoffset={1 - draw} />}
            </g>
          );
        })}
        {/* title block */}
        {tb > 0 && titleO > 0 ? (
          <g opacity={titleO}>
            <rect x={tr.x} y={tr.y} width={tr.w} height={tr.h} fill={rgba(C.teal, 0.08 + 0.14 * titleFill)} stroke={C.slate} strokeWidth={2} />
            <line x1={tr.x} y1={tr.y + 6} x2={tr.x + tr.w} y2={tr.y + 6} stroke={rgba(C.slate, 0.6)} strokeWidth={1.2} />
          </g>
        ) : null}
      </svg>
      {tb > 0 && title !== undefined && titleO > 0 ? (
        <div style={{position: 'absolute', left: tr.x, top: tr.y + 6, width: tr.w, height: tr.h - 6, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: titleO, transform: `scale(${titleScale})`, ...txt(titleS, 700, C.teal, true)}}>{title}</div>
      ) : null}
      {noRooms ? null : rooms.map((r, i) => {
        const q = rr[i];
        const dx = r.dx ?? 0, dy = r.dy ?? 0;
        const dm = 1 - 0.6 * (r.dim ?? 0);
        const lab = r.label ?? (r.name !== undefined ? <>{mo(r.name, C.text)}{r.type ? <>{mo(': ', C.dim)}{mo(r.type, C.teal)}</> : null}</> : null);
        return (
          <React.Fragment key={i}>
            {lab ? (
              <div style={{position: 'absolute', left: q.x + 14 + dx, top: q.y + 10 + dy, opacity: (r.labelO ?? 1) * dm, ...txt(ls, 600, C.text, true)}}>
                {lab}
                {r.ul ? <div style={{height: 3, marginTop: 2, width: `${100 * r.ul}%`, background: r.ulC ?? C.gold, borderRadius: 2}} /> : null}
              </div>
            ) : null}
            {r.val !== undefined && (r.valO ?? 1) > 0 ? (
              <div style={{position: 'absolute', left: q.x + dx, top: q.y + q.h / 2 + 8 + (r.valDy ?? 0) + dy, width: q.w, transform: 'translateY(-50%)', textAlign: 'center', opacity: (r.valO ?? 1) * dm, filter: r.valBlur ? `blur(${r.valBlur}px)` : undefined, ...txt(r.valS ?? vs, 700, r.valC ?? C.gold, true)}}>{r.val}</div>
            ) : null}
            {r.door !== undefined && (r.doorO ?? 1) > 0 ? (
              <div style={{position: 'absolute', left: q.x + q.w / 2 - 22, top: q.y + q.h - 22, width: 44, height: 44, borderRadius: 22, background: paper, border: `2px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: r.doorO ?? 1, ...txt(26, 700, C.slate, true)}}>{r.door}</div>
            ) : null}
            {r.note !== undefined && (r.noteO ?? 1) > 0 ? (
              <div style={{position: 'absolute', left: q.x + q.w - 14, top: q.y + q.h - 40, transform: 'translateX(-100%)', opacity: r.noteO ?? 1, ...txt(24, 700, r.noteC ?? C.dim)}}>{r.note}</div>
            ) : null}
          </React.Fragment>
        );
      })}
      {illus && tb > 0 ? <div style={{opacity: illusO}}><Illus x={30} y={tr.y + (tr.h - 32) / 2 + 3} t={typeof illus === 'string' ? illus : 'illustration'} /></div> : null}
      {children}
    </div>
  );
};

/** The four rooms of User, as a Rm list (values optional). */
export const USER_F = [['active', 'bool'], ['username', 'String'], ['email', 'String'], ['sign_in_count', 'u64']] as const;
export const USER_V = ['true', '"someusername123"', '"someone@example.com"', '1'];
export const userRooms = (vals?: (React.ReactNode | undefined)[], extra: Partial<Rm>[] = []): Rm[] =>
  USER_F.map(([n, t], i) => ({name: n, type: t, val: vals ? vals[i] : undefined, ...(extra[i] ?? {})}));

// ---------------------------------------------------------------- question card (pause beats)
export const QCard: React.FC<{x: number; y: number; w: number; h?: number; at: K; children?: React.ReactNode}> = ({x, y, w, h, at, children}) => (
  <In at={at} x={x} y={y} w={w} h={h} from="up">
    <div style={{position: 'relative', boxSizing: 'border-box', height: h ? '100%' : undefined, borderRadius: 20, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.07), padding: '54px 36px 30px', boxShadow: '0 20px 50px rgba(0,0,0,0.45)'}}>
      <div style={{position: 'absolute', left: 30, top: -22, padding: '4px 18px', borderRadius: 999, background: C.gold, ...txt(26, 800, C.bg)}}>Your turn</div>
      {children}
    </div>
  </In>
);

/** A mono pill (a code expression standing alone). */
export const Pill: React.FC<{t: string; c?: string; s?: number; style?: React.CSSProperties}> = ({t, c = C.slate, s = 32, style}) => (
  <div style={{display: 'inline-block', padding: `${s * 0.25}px ${s * 0.6}px`, borderRadius: 999, background: R.code, border: `2.5px solid ${rgba(c, 0.85)}`, whiteSpace: 'pre', lineHeight: 1.2, ...txt(s, 600, C.text, true), ...style}}>{paintRust(t)}</div>
);

// ---------------------------------------------------------------- office marks (SVG, frame coordinates)
/** A callout leader: a fine line ending in a dot, drawn from (x1, y1) to (x2, y2). */
export const Leader: React.FC<{x1: number; y1: number; x2: number; y2: number; p: number; c?: string; w?: number; dash?: boolean}> = ({x1, y1, x2, y2, p, c = C.text, w = 2.5, dash}) => {
  if (p <= 0) return null;
  const ex = lerp(x1, x2, clamp01(p)), ey = lerp(y1, y2, clamp01(p));
  return (
    <g>
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={c} strokeWidth={w} strokeDasharray={dash ? '10 8' : undefined} strokeLinecap="round" />
      <circle cx={ex} cy={ey} r={7} fill={c} opacity={interpolate(p, [0.8, 1], [0, 1], CL)} />
    </g>
  );
};

/** The scalloped revision cloud round a rectangle, drawn on p. */
export const Cloud: React.FC<{r: Rect; p: number; c?: string; pad?: number; arc?: number}> = ({r, p, c = C.gold, pad = 16, arc = 34}) => {
  if (p <= 0) return null;
  const x0 = r.x - pad, y0 = r.y - pad, x1 = r.x + r.w + pad, y1 = r.y + r.h + pad;
  const pts: [number, number][] = [];
  const side = (ax: number, ay: number, bx: number, by: number) => {
    const L = Math.hypot(bx - ax, by - ay), k = Math.max(2, Math.round(L / arc));
    for (let i = 0; i < k; i++) pts.push([lerp(ax, bx, i / k), lerp(ay, by, i / k)]);
  };
  side(x0, y0, x1, y0); side(x1, y0, x1, y1); side(x1, y1, x0, y1); side(x0, y1, x0, y0);
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length; i++) {
    const [bx, by] = pts[(i + 1) % pts.length];
    const [ax, ay] = pts[i];
    const rr = Math.hypot(bx - ax, by - ay) / 2;
    d += ` A${rr},${rr} 0 0 1 ${bx},${by}`;
  }
  return <path d={d} pathLength={1} fill="none" stroke={c} strokeWidth={3.5} strokeLinejoin="round" strokeDasharray="1 1" strokeDashoffset={1 - clamp01(p)} />;
};

/** An architect's dimension line over a span: end ticks, arrowheads both ways, a label above. */
export const DimLine: React.FC<{x1: number; x2: number; y: number; p: number; label?: string; c?: string}> = ({x1, x2, y, p, label, c = C.gold}) => {
  if (p <= 0) return null;
  const mid = (x1 + x2) / 2, hw = ((x2 - x1) / 2) * clamp01(p);
  const a = mid - hw, b = mid + hw;
  return (
    <g>
      <line x1={x1} y1={y - 16} x2={x1} y2={y + 12} stroke={c} strokeWidth={2} opacity={p} />
      <line x1={x2} y1={y - 16} x2={x2} y2={y + 12} stroke={c} strokeWidth={2} opacity={p} />
      <line x1={a} y1={y} x2={b} y2={y} stroke={c} strokeWidth={2.5} />
      <polygon points={`${a},${y} ${a + 14},${y - 6} ${a + 14},${y + 6}`} fill={c} />
      <polygon points={`${b},${y} ${b - 14},${y - 6} ${b - 14},${y + 6}`} fill={c} />
      {label ? <text x={mid} y={y - 12} textAnchor="middle" fill={c} fontFamily={MONO} fontWeight={700} fontSize={26} opacity={interpolate(p, [0.6, 1], [0, 1], CL)}>{label}</text> : null}
    </g>
  );
};

/** A dashed rectangle (a site boundary) that draws itself on p. */
let bN = 0;
export const Boundary: React.FC<{r: Rect; p: number; c?: string; w?: number; pulse?: number; rx?: number}> = ({r, p, c = C.slate, w = 3, pulse = 0, rx = 14}) => {
  if (p <= 0) return null;
  const id = `bmask${(bN = (bN + 1) % 100000)}`;
  return (
    <g>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}>
          <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={rx} pathLength={1} fill="none" stroke="#fff" strokeWidth={w + 16} strokeDasharray="1 1" strokeDashoffset={1 - clamp01(p)} />
        </mask>
      </defs>
      <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={rx} fill={pulse ? rgba(c, 0.08 * pulse) : 'none'} stroke={c} strokeWidth={w + 3 * pulse} strokeDasharray="22 10 4 10" mask={`url(#${id})`} />
    </g>
  );
};

/** A drawing pin, seen from above: pressed in on p (local SVG at x, y centre). */
export const Pin: React.FC<{x: number; y: number; p: number; c?: string}> = ({x, y, p, c = C.red}) => {
  if (p <= 0) return null;
  const s = interpolate(p, [0, 0.6, 1], [1.8, 0.92, 1], CL);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={clamp01(p * 2)}>
      <circle r={15} fill={rgba('#000000', 0.35)} cx={3} cy={4} />
      <circle r={14} fill={c} />
      <circle r={5} cx={-4} cy={-4} fill={rgba('#ffffff', 0.55)} />
    </g>
  );
};

/** A grid bubble: the circled number architects run along a drawing's edge. */
export const Bubble: React.FC<{x: number; y: number; t: string; o: number; lit?: number}> = ({x, y, t, o, lit = 0}) => (
  o > 0 ? <g opacity={o}>
    <circle cx={x} cy={y} r={28} fill={rgba(C.gold, 0.18 * lit)} stroke={mix(C.slate, C.gold, lit)} strokeWidth={3} />
    <text x={x} y={y + 10} textAnchor="middle" fill={mix(C.text, C.gold, lit)} fontFamily={MONO} fontWeight={700} fontSize={28}>{t}</text>
  </g> : null
);

/** A box drawn round columns a..b of a card line, in card-local coordinates (from rustGeom(0, 0, s, title)). */
export const ColBox: React.FC<{g: {lineTop: (i: number) => number; colX: (c: number) => number; lh: number; cw: number}; line: number; a: number; b: number; c?: string; o?: number; fill?: number; pad?: number; w?: number; lines?: number}> =
  ({g, line, a, b, c = C.teal, o = 1, fill = 0.14, pad = 5, w = 3, lines = 1}) => (
    o > 0 ? <div style={{position: 'absolute', left: g.colX(a) - pad, top: g.lineTop(line) + 1, width: (b - a) * g.cw + 2 * pad, height: g.lh * lines - 2, borderRadius: 8, border: `${w}px solid ${rgba(c, 0.95)}`, background: rgba(c, fill), opacity: o, boxSizing: 'border-box'}} /> : null
  );

/** Text set over a card's line at a column, covering what is under it (card-local coordinates). */
export const Over: React.FC<{g: {lineTop: (i: number) => number; colX: (c: number) => number; lh: number}; line: number; col: number; s: number; o?: number; cover?: string; children?: React.ReactNode; style?: React.CSSProperties}> =
  ({g, line, col, s, o = 1, cover, children, style}) => (
    o > 0 ? <div style={{position: 'absolute', left: g.colX(col), top: g.lineTop(line), height: g.lh, lineHeight: `${g.lh}px`, background: cover, opacity: o, whiteSpace: 'pre', fontFamily: MONOF, fontSize: s, color: C.text, ...style}}>{children}</div> : null
  );

export {ADV, LH};
