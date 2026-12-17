// Checking the Chatbot: this video's recorded elements (the shaky bridge, the grid, the three couriers, the two
// receipts, the finding strip) and its crossword-setter's-desk world (clue sheets, pencil marks, answer slots,
// black squares, query flags), plus the flat icons the outline allows (chat icons, the you cursor-hand, a person,
// buildings) and the green solver block with its one light. Positions are in the 1920×1080 frame.
import React from 'react';
import {interpolateColors} from 'remotion';
import timingJson from './timing.json';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export const bump = (p: number) => Math.sin(Math.PI * clamp01(p));
export {CL, interpolate};

/** The recorded words of a scene. */
export const words = (id: string): {w: string; s: number}[] => ((timingJson as any)[id]?.words || []);

export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.22, whiteSpace: 'nowrap'});

/** A placed text label that springs in on a key. */
export const Lb: React.FC<{at: K; d?: number; x: number; y: number; w?: number; s?: number; c?: string; wt?: number; center?: boolean; right?: boolean; from?: any; out?: K; dim?: K; it?: boolean; wrap?: boolean; mono?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({at, d = 0, x, y, w, s = 32, c = C.text, wt = 700, center, right, from = 'up', out, dim, it, wrap, mono, style, children}) => (
    <In at={at} d={d} x={x} y={y} w={w} from={from} out={out} dim={dim}>
      <div style={{...txt(s, wt, c, mono), whiteSpace: wrap ? 'normal' : 'nowrap', textAlign: center ? 'center' : right ? 'right' : 'left', fontStyle: it ? 'italic' : 'normal', ...style}}>{children}</div>
    </In>
  );

/** A rounded tag as a plain element. */
export const Pill: React.FC<{c?: string; s?: number; solid?: boolean; mono?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({c = C.blue, s = 30, solid, mono, style, children}) => (
  <span style={{display: 'inline-block', padding: `${s * 0.22}px ${s * 0.55}px`, borderRadius: 12, ...txt(s, 700, solid ? C.bg : c, mono), background: solid ? c : rgba(c, 0.13), border: `2.5px solid ${rgba(c, 0.75)}`, ...style}}>{children}</span>
);

/** SVG text with an explicit fill. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; mono?: boolean; a?: 'start' | 'middle' | 'end'; o?: number; it?: boolean; children?: React.ReactNode}> = ({x, y, s = 28, c = C.text, w = 700, mono, a = 'middle', o = 1, it, children}) => (
  <text x={x} y={y} fill={c} fontFamily={mono ? MONO : FONT} fontSize={s} fontWeight={w} textAnchor={a} opacity={o} fontStyle={it ? 'italic' : 'normal'}>{children}</text>
);

/** A path that draws itself from 0..1. */
export const Draw: React.FC<{d: string; p: number; c?: string; w?: number; len?: number; dash?: string; o?: number; fill?: string}> = ({d, p, c = C.text, w = 4, len = 3000, dash, o = 1, fill = 'none'}) => {
  if (p <= 0) return null;
  if (dash) return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={dash} opacity={o * clamp01(p * 3)} strokeLinecap="round" />;
  return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - clamp01(p))} opacity={o} strokeLinecap="round" strokeLinejoin="round" />;
};

/** A slightly wobbly pencil stroke from a to b. */
export const wob = (x1: number, y1: number, x2: number, y2: number, amp = 3, seed = 1) => {
  const n = 6; let d = `M${x1},${y1}`;
  for (let i = 1; i <= n; i++) {
    const t = i / n;
    const j = i === n ? 0 : Math.sin(seed * 7.3 + i * 2.1) * amp;
    d += ` L${(x1 + (x2 - x1) * t).toFixed(1)},${(y1 + (y2 - y1) * t + j).toFixed(1)}`;
  }
  return d;
};

/** A check or a cross, drawn round x,y. */
export const Mark: React.FC<{x: number; y: number; ok?: boolean; s?: number; c?: string; o?: number; p?: number}> = ({x, y, ok, s = 1, c, o = 1, p = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {ok ? <Draw d="M-16,0 L-5,12 L18,-14" p={p} len={60} c={c || C.green} w={7} />
      : <><Draw d="M-13,-13 L13,13" p={p * 2} len={40} c={c || C.red} w={7} /><Draw d="M13,-13 L-13,13" p={p * 2 - 1} len={40} c={c || C.red} w={7} /></>}
  </g>
);

// ---------------------------------------------------------------- pencil
/** A pencil (white = yours) lying at angle r, its tip at x, y. */
export const Pencil: React.FC<{x: number; y: number; r?: number; s?: number; c?: string; o?: number}> = ({x, y, r = -35, s = 1, c = C.you, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M0,0 L18,-7 L18,7 Z" fill={rgba(c, 0.9)} />
    <path d="M0,0 L6,-2.4 L6,2.4 Z" fill={C.bg} />
    <rect x={18} y={-7} width={92} height={14} fill={C.panel2} stroke={c} strokeWidth={2.5} />
    <rect x={110} y={-7} width={16} height={14} rx={3} fill={rgba(c, 0.5)} stroke={c} strokeWidth={2.5} />
  </g>
);

// ---------------------------------------------------------------- flat icons
/** A flat chat icon (no face, no logo): a rounded speech bubble with three dots. */
export const ChatIcon: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; fo?: number}> = ({x, y, s = 1, c = C.violet, o = 1, fo = 0.22}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M-46,-36 h92 a14,14 0 0 1 14,14 v42 a14,14 0 0 1 -14,14 h-52 l-22,20 v-20 h-18 a14,14 0 0 1 -14,-14 v-42 a14,14 0 0 1 14,-14 z" fill={rgba(c, fo)} stroke={c} strokeWidth={4} strokeLinejoin="round" />
    {[-22, 0, 22].map(dx => <circle key={dx} cx={dx} cy={0} r={6.5} fill={c} />)}
  </g>
);

/** The you cursor-hand: a flat white pointing hand, fingertip at x, y. */
export const Hand: React.FC<{x: number; y: number; s?: number; o?: number; c?: string; ghost?: boolean}> = ({x, y, s = 1, o = 1, c = C.you, ghost}) => (
  <g transform={`translate(${x},${y}) scale(${s}) translate(-14,-2)`} opacity={o}>
    <path d="M14,2 a7,7 0 0 1 14,0 v34 a7,7 0 0 1 13,-1 v4 a7,7 0 0 1 13,0 v4 a7,7 0 0 1 13,1 v22 q0,26 -22,34 h-22 q-14,-4 -22,-18 l-14,-24 a7,7 0 0 1 12,-8 l9,10 z" fill={ghost ? 'none' : c} stroke={ghost ? c : C.bg} strokeWidth={3} strokeDasharray={ghost ? '6 5' : undefined} strokeLinejoin="round" />
    {ghost ? null : <path d="M28,44 v14 M41,48 v12 M54,50 v10" stroke={rgba(C.bg, 0.6)} strokeWidth={2.5} strokeLinecap="round" />}
  </g>
);

/** A flat person icon (no face). */
export const Person: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = C.paper, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <circle cx={0} cy={-34} r={20} fill={rgba(c, 0.25)} stroke={c} strokeWidth={4} />
    <path d="M-38,40 q0,-52 38,-52 q38,0 38,52 z" fill={rgba(c, 0.25)} stroke={c} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

/** Flat building icons, bottom centre at x, y. kind: bank | hospital | airline. */
export const Building: React.FC<{x: number; y: number; kind: 'bank' | 'hospital' | 'airline'; s?: number; c?: string; o?: number}> = ({x, y, kind, s = 1, c = C.slate, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o} fill="none" stroke={c} strokeWidth={4} strokeLinejoin="round">
    {kind === 'bank' ? <>
      <path d="M-70,-100 L0,-140 L70,-100 Z" fill={rgba(c, 0.15)} />
      <rect x={-66} y={-100} width={132} height={10} fill={rgba(c, 0.2)} />
      {[-48, -16, 16, 48].map(dx => <rect key={dx} x={dx - 7} y={-88} width={14} height={76} fill={rgba(c, 0.15)} />)}
      <rect x={-74} y={-12} width={148} height={12} fill={rgba(c, 0.2)} />
    </> : kind === 'hospital' ? <>
      <rect x={-62} y={-130} width={124} height={130} rx={6} fill={rgba(c, 0.12)} />
      <path d="M-12,-112 h24 v18 h18 v24 h-18 v18 h-24 v-18 h-18 v-24 h18 z" fill={rgba(c, 0.3)} />
      {[-40, 40].map(dx => <rect key={dx} x={dx - 10} y={-40} width={20} height={20} />)}
      <rect x={-14} y={-32} width={28} height={32} />
    </> : <>
      <rect x={-20} y={-150} width={40} height={150} fill={rgba(c, 0.12)} />
      <path d="M-44,-150 h88 l-12,-30 h-64 z" fill={rgba(c, 0.25)} />
      <rect x={-80} y={-50} width={160} height={50} rx={4} fill={rgba(c, 0.12)} />
      <path d="M44,-110 l34,-8 l10,6 l-26,10 l8,14 l-6,2 l-12,-12 l-18,6 z" fill={rgba(c, 0.3)} strokeWidth={3} />
    </>}
  </g>
);

/** A small violet LLM chip. */
export const LLMChip: React.FC<{x: number; y: number; s?: number; o?: number; label?: string}> = ({x, y, s = 1, o = 1, label = 'LLM'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {[-24, -8, 8, 24].map(d => <g key={d}><line x1={d} y1={-44} x2={d} y2={-34} stroke={C.violet} strokeWidth={4} /><line x1={d} y1={34} x2={d} y2={44} stroke={C.violet} strokeWidth={4} /></g>)}
    <rect x={-52} y={-34} width={104} height={68} rx={12} fill={rgba(C.violet, 0.25)} stroke={C.violet} strokeWidth={4} />
    <text x={0} y={11} textAnchor="middle" fill={C.violet} fontFamily={FONT} fontWeight={800} fontSize={30}>{label}</text>
  </g>
);

// ---------------------------------------------------------------- the solver block
/** The SMT solver: a plain green rounded block with one indicator light. light 0..1. */
export const Solver: React.FC<{x: number; y: number; w?: number; h?: number; light?: number; o?: number; label?: string; s?: number}> = ({x, y, w = 220, h = 120, light = 0, o = 1, label = 'solver', s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={22} fill={rgba(C.green, 0.16)} stroke={C.green} strokeWidth={4} />
    <circle cx={w / 2 - 30} cy={-h / 2 + 28} r={12} fill={mix(C.panel2, C.green, light)} stroke={C.green} strokeWidth={3} />
    {light > 0.05 ? <circle cx={w / 2 - 30} cy={-h / 2 + 28} r={12 + 14 * light} fill={rgba(C.green, 0.25 * light)} /> : null}
    <text x={-w / 2 + 26} y={h / 2 - 28} fill={C.green} fontFamily={FONT} fontWeight={800} fontSize={34}>{label}</text>
  </g>
);

// ---------------------------------------------------------------- the shaky bridge (recurring 1)
/** A point on the bridge's deck, t 0..1, with its sag and sway. */
export const bridgeAt = (x1: number, y1: number, x2: number, y2: number, t: number, sway = 0, sag = 46) => {
  const x = lerp(x1, x2, t), y = lerp(y1, y2, t) + Math.sin(Math.PI * t) * (sag + sway);
  return {x, y};
};
/** The shaky bridge: a violet rope bridge from (x1,y1) to (x2,y2). p draws it; sway bends the deck (px). */
export const Bridge: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; sway?: number; o?: number; glow?: number; sag?: number; c?: string; w?: number}> = ({x1, y1, x2, y2, p = 1, sway = 0, o = 1, glow = 0, sag = 46, c = C.violet, w = 1}) => {
  if (p <= 0) return null;
  const N = 22;
  const deck = (k: number) => bridgeAt(x1, y1, x2, y2, k, sway, sag);
  const rail = (k: number) => {const d = deck(k); return {x: d.x, y: d.y - 46 * w + Math.sin(Math.PI * k) * -10};};
  const pts = (fn: (k: number) => {x: number; y: number}) => Array.from({length: 41}, (_, i) => fn((i / 40) * p)).map((q, i) => `${i ? 'L' : 'M'}${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(' ');
  return (
    <g opacity={o}>
      {glow > 0 ? <path d={pts(deck)} fill="none" stroke={rgba(c, 0.35 * glow)} strokeWidth={26} strokeLinecap="round" /> : null}
      {[x1, x2].map((px, i) => (i === 0 || p >= 1) ? <g key={i}><line x1={px} y1={(i ? y2 : y1) + 10} x2={px} y2={(i ? y2 : y1) - 60 * w} stroke={c} strokeWidth={6} strokeLinecap="round" /></g> : null)}
      {Array.from({length: N + 1}, (_, i) => i / N).filter(k => k <= p).map((k, i) => {
        const d = deck(k), r = rail(k);
        return <g key={i}>
          <line x1={d.x} y1={d.y} x2={r.x} y2={r.y} stroke={rgba(c, 0.55)} strokeWidth={2} />
          <line x1={d.x - 6} y1={d.y + 2} x2={d.x + 6} y2={d.y + 2} stroke={c} strokeWidth={8} strokeLinecap="round" />
        </g>;
      })}
      <path d={pts(deck)} fill="none" stroke={c} strokeWidth={3} />
      <path d={pts(rail)} fill="none" stroke={c} strokeWidth={3} />
    </g>
  );
};
/** The bridge's sway after a key: a decaying wobble, n swings. */
export const swayOf = (S: ReturnType<typeof useS>, k: K, dur = 40, amp = 22) => {
  const t = S.f - S.at(k);
  if (t < 0 || t > dur) return 0;
  return amp * Math.sin((t / dur) * Math.PI * 3) * (1 - t / dur);
};

// ---------------------------------------------------------------- the three couriers (recurring 3)
/** A courier: a small violet token (a diamond with a dot) carrying a slip. */
export const Courier: React.FC<{x: number; y: number; s?: number; o?: number; slip?: boolean; c?: string; dip?: number}> = ({x, y, s = 1, o = 1, slip = true, c = C.violet, dip = 0}) => (
  <g transform={`translate(${x},${y + dip * 14}) scale(${s})`} opacity={o}>
    <path d="M0,-22 L18,0 L0,22 L-18,0 Z" fill={rgba(c, 0.35)} stroke={c} strokeWidth={3.5} strokeLinejoin="round" />
    <circle cx={0} cy={0} r={5} fill={c} />
    {slip ? <g transform="translate(8,-38) rotate(-8)"><rect x={0} y={0} width={34} height={22} rx={3} fill={C.panel2} stroke={c} strokeWidth={2.5} /><line x1={6} y1={8} x2={28} y2={8} stroke={c} strokeWidth={2} /><line x1={6} y1={14} x2={22} y2={14} stroke={c} strokeWidth={2} /></g> : null}
  </g>
);

// ---------------------------------------------------------------- the grid (recurring 2)
export const GRID7 = [
  '..#....',
  '.......',
  '...#...',
  '#.....#',
  '...#...',
  '.......',
  '....#..',
];
/** Crossword numbering: a square starting an across or down entry of length >= 2. */
export const gridNums = (pat: string[]) => {
  const R = pat.length, Cn = pat[0].length; const o: Record<string, number> = {}; let n = 1;
  const open = (r: number, c: number) => r >= 0 && c >= 0 && r < R && c < Cn && pat[r][c] !== '#';
  for (let r = 0; r < R; r++) for (let c = 0; c < Cn; c++) {
    if (!open(r, c)) continue;
    const ac = !open(r, c - 1) && open(r, c + 1), dn = !open(r - 1, c) && open(r + 1, c);
    if (ac || dn) o[`${r},${c}`] = n++;
  }
  return o;
};
export type GridProps = {
  x: number; y: number; q: number; pat?: string[]; color?: string; ink?: number; build?: number; o?: number;
  pencil?: boolean; nums?: boolean; hl?: Record<string, string>; letters?: Record<string, {t: string; c?: string; o?: number}>;
  machine?: number; dimSq?: number; sw?: number;
};
/** The policy model as a crossword grid. build 0..1 draws squares in; ink 0..1 fills entries (pencil = violet dashed draft).
    hl colours a square's rim; letters writes into squares; machine 0..1 fills every square with small machine type. */
export const Grid: React.FC<GridProps> = ({x, y, q, pat = GRID7, color = C.blue, ink = 0, build = 1, o = 1, pencil, nums = true, hl = {}, letters = {}, machine = 0, dimSq = 1, sw = 3}) => {
  const R = pat.length, Cn = pat[0].length; const N = gridNums(pat);
  const cells: React.ReactNode[] = [];
  for (let r = 0; r < R; r++) for (let c = 0; c < Cn; c++) {
    const k = `${r},${c}`; const idx = (r * Cn + c) / (R * Cn);
    if (idx > build) continue;
    const px = x + c * q, py = y + r * q;
    if (pat[r][c] === '#') { cells.push(<rect key={k} x={px} y={py} width={q} height={q} fill={C.bg} stroke={rgba(color, 0.6)} strokeWidth={sw * 0.7} />); continue; }
    const fo = pencil ? 0.12 + 0.1 * ink : 0.06 + 0.3 * ink;
    cells.push(
      <g key={k} opacity={dimSq}>
        <rect x={px} y={py} width={q} height={q} fill={rgba(color, fo)} stroke={hl[k] || color} strokeWidth={hl[k] ? sw * 2 : sw} strokeDasharray={pencil && !hl[k] ? `${q / 6} ${q / 10}` : undefined} />
        {nums && N[k] && q >= 30 ? <text x={px + 4} y={py + q * 0.3} fill={rgba(color, 0.9)} fontFamily={FONT} fontWeight={700} fontSize={Math.max(10, q * 0.22)}>{N[k]}</text> : null}
        {ink > 0 && !letters[k] && q >= 26 ? <line x1={px + q * 0.3} y1={py + q * 0.66} x2={px + q * (0.3 + 0.4 * ink)} y2={py + q * 0.66} stroke={pencil ? rgba(color, 0.7) : color} strokeWidth={Math.max(2, q * 0.06)} strokeLinecap="round" /> : null}
        {machine > 0 ? <text x={px + q / 2} y={py + q * 0.7} textAnchor="middle" fill={rgba(color, 0.85 * machine)} fontFamily={MONO} fontSize={q * 0.5}>{'xRbAfQ01e'[(r * 3 + c * 5) % 9]}</text> : null}
        {letters[k] ? <text x={px + q / 2} y={py + q * 0.72} textAnchor="middle" fill={letters[k].c || C.text} opacity={letters[k].o ?? 1} fontFamily={MONO} fontWeight={700} fontSize={q * 0.52}>{letters[k].t}</text> : null}
      </g>,
    );
  }
  return <g opacity={o}>{cells}</g>;
};

// ---------------------------------------------------------------- the finding strip (recurring 5)
export type FKey = 'VALID' | 'INVALID' | 'SATISFIABLE' | 'IMPOSSIBLE' | 'AMBIG' | 'NOTRANS' | 'COMPLEX';
export const FIND: Record<FKey, {words: string[]; enumr: string; c: string}> = {
  VALID: {words: ['VALID'], enumr: '(5)', c: C.green},
  INVALID: {words: ['INVALID'], enumr: '(7)', c: C.red},
  SATISFIABLE: {words: ['SATISFIABLE'], enumr: '(11)', c: C.amber},
  IMPOSSIBLE: {words: ['IMPOSSIBLE'], enumr: '(10)', c: C.red},
  AMBIG: {words: ['TRANSLATION', 'AMBIGUOUS'], enumr: '(11, 9)', c: C.violet},
  NOTRANS: {words: ['NO', 'TRANSLATIONS'], enumr: '(2, 12)', c: C.slate},
  COMPLEX: {words: ['TOO', 'COMPLEX'], enumr: '(3, 7)', c: C.slate},
};
export const ORDER_INTRO: FKey[] = ['VALID', 'INVALID', 'SATISFIABLE', 'IMPOSSIBLE', 'AMBIG', 'NOTRANS', 'COMPLEX'];
export const ORDER: FKey[] = ['COMPLEX', 'AMBIG', 'NOTRANS', 'IMPOSSIBLE', 'INVALID', 'VALID', 'SATISFIABLE'];
/** One answer slot: squares for each letter, a gap between words, the enumeration after. ink 0..1 letters it in. */
export const Slot: React.FC<{x: number; y: number; k: FKey; q?: number; ink?: number; c?: string; o?: number; en?: boolean; hl?: number}> = ({x, y, k, q = 30, ink = 0, c, o = 1, en = true, hl = 0}) => {
  const F = FIND[k]; const col = c || F.c;
  const letters: {ch: string; i: number}[] = []; let i = 0;
  F.words.forEach((w, wi) => { for (const ch of w) letters.push({ch, i: i++}); if (wi < F.words.length - 1) i += 0.5; });
  const n = letters.length;
  const w = i * q;
  return (
    <g opacity={o}>
      {hl > 0 ? <rect x={x - 8} y={y - 8} width={w + 16} height={q + 16} rx={8} fill={rgba(col, 0.12 * hl)} stroke={rgba(col, 0.7 * hl)} strokeWidth={2.5} /> : null}
      {letters.map(({ch, i: li}, j) => {
        const lp = clamp01(ink * (n + 2) - j);
        return (
          <g key={j}>
            <rect x={x + li * q} y={y} width={q} height={q} fill={lp > 0 ? rgba(col, 0.2 * lp) : rgba(C.panel2, 0.9)} stroke={lp > 0 ? mix(C.line, col, lp) : rgba(C.slate, 0.6)} strokeWidth={2} />
            {lp > 0 ? <text x={x + li * q + q / 2} y={y + q * 0.74} textAnchor="middle" fill={col} opacity={lp} fontFamily={MONO} fontWeight={700} fontSize={q * 0.62}>{ch}</text> : null}
          </g>
        );
      })}
      {en ? <text x={x + w + 12} y={y + q * 0.74} fill={C.dim} fontFamily={MONO} fontWeight={500} fontSize={Math.max(22, q * 0.62)}>{F.enumr}</text> : null}
    </g>
  );
};
export const slotW = (k: FKey, q: number) => { const F = FIND[k]; return (F.words.join('').length + 0.5 * (F.words.length - 1)) * q; };

// ---------------------------------------------------------------- chat window and bubbles
/** A chat window: a dark panel with a title bar. */
export const ChatWin: React.FC<{x: number; y: number; w: number; h: number; title?: string; o?: number; children?: React.ReactNode}> = ({x, y, w, h, title = 'Park help', o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, borderRadius: 22, background: C.panel, border: `2px solid ${C.line}`, boxShadow: '0 20px 50px rgba(0,0,0,0.45)', overflow: 'hidden'}}>
    <div style={{height: 60, display: 'flex', alignItems: 'center', gap: 12, padding: '0 22px', borderBottom: `2px solid ${C.line}`, background: C.panel2}}>
      {[C.red, C.amber, C.green].map(c => <div key={c} style={{width: 14, height: 14, borderRadius: 7, background: rgba(c, 0.6)}} />)}
      <div style={{...txt(28, 700, C.dim), marginLeft: 12}}>{title}</div>
    </div>
    <div style={{position: 'relative', width: '100%', height: h - 62}}>{children}</div>
  </div>
);
/** A chat bubble. who: visitor (right, paper outline) or bot (left, paper fill). */
export const Bubble: React.FC<{who?: 'visitor' | 'bot'; s?: number; c?: string; w?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({who = 'bot', s = 32, c = C.paper, w, style, children}) => (
  <div style={{display: 'inline-block', maxWidth: w, padding: `${s * 0.45}px ${s * 0.7}px`, borderRadius: 22, borderBottomLeftRadius: who === 'bot' ? 6 : 22, borderBottomRightRadius: who === 'visitor' ? 6 : 22,
    background: who === 'bot' ? rgba(c, 0.16) : rgba(C.panel2, 1), border: `2.5px solid ${rgba(c, who === 'bot' ? 0.75 : 0.45)}`, ...txt(s, 600, c), whiteSpace: 'normal', lineHeight: 1.3, ...style}}>{children}</div>
);

/** Words that set as they're said: each word of text appears on its recorded start (keys from the scene's word list). */
export const SaidText: React.FC<{id: string; from: number; to: number; text: string; c?: string; extra?: (w: string, i: number) => React.CSSProperties | undefined}> = ({id, from, to, text, c = C.paper, extra}) => {
  const S = useS();
  const ws = words(id).filter(w => w.s >= from - 0.01 && w.s <= to + 0.01);
  const toks = text.split(' ');
  return <>{toks.map((t, i) => {
    const k = ws[Math.min(i, ws.length - 1)] ? `${ws[Math.min(i, ws.length - 1)].s.toFixed(2)}s` : `${to}s`;
    const on = S.on(k);
    return <span key={i} style={{color: c, opacity: on ? Math.min(1, S.lin(k, 5) * 1.3) : 0, ...(extra ? extra(t, i) : {})}}>{t}{i < toks.length - 1 ? ' ' : ''}</span>;
  })}</>;
};

// ---------------------------------------------------------------- paper (natural language)
/** A paper-white sheet with grey text lines (the clue sheet; illustration). */
export const Sheet: React.FC<{x: number; y: number; w: number; h: number; lines?: number; o?: number; r?: number; fold?: boolean; lp?: number; lit?: number[]; litC?: string}> = ({x, y, w, h, lines = 6, o = 1, r = 0, fold = true, lp = 1, lit = [], litC = C.amber}) => {
  const gap = (h - 40) / Math.max(1, lines);
  return (
    <g transform={`rotate(${r} ${x + w / 2} ${y + h / 2})`} opacity={o}>
      <path d={`M${x},${y} h${w - (fold ? 26 : 0)} l${fold ? 26 : 0},${fold ? 26 : 0} v${h - (fold ? 26 : 0)} h${-w} z`} fill={rgba(C.paper, 0.14)} stroke={C.paper} strokeWidth={3} strokeLinejoin="round" />
      {fold ? <path d={`M${x + w - 26},${y} v26 h26`} fill="none" stroke={C.paper} strokeWidth={2.5} /> : null}
      {Array.from({length: lines}, (_, i) => {
        const L = (w - 40) * (i % 3 === 2 ? 0.62 : i % 2 ? 0.9 : 0.8) * clamp01(lp * lines - i);
        const isLit = lit.includes(i);
        return L > 0 ? <line key={i} x1={x + 20} y1={y + 28 + i * gap} x2={x + 20 + L} y2={y + 28 + i * gap} stroke={isLit ? litC : rgba(C.paper, 0.55)} strokeWidth={isLit ? 7 : 5} strokeLinecap="round" /> : null;
      })}
    </g>
  );
};

// ---------------------------------------------------------------- receipts (recurring 4)
export type RLine = {t: React.ReactNode; at: K; c?: string};
/** A receipt tape: lines print one by one on their keys; the tape grows with them. foot: the total line. */
export const Receipt: React.FC<{x: number; y: number; w: number; lines: RLine[]; foot?: RLine; lh?: number; s?: number; o?: number; title?: string; footGlow?: number}> = ({x, y, w, lines, foot, lh = 54, s = 30, o = 1, title, footGlow = 0}) => {
  const S = useS();
  const shown = lines.filter(l => S.on(l.at)).length;
  const fOn = foot ? S.on(foot.at) : false;
  const th = title ? 50 : 0;
  const H = 24 + th + shown * lh + (fOn ? lh + 20 : 0) + 20;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: H, opacity: o, background: C.panel2, border: `2px solid ${rgba(C.paper, 0.5)}`, borderRadius: 6, boxShadow: '0 16px 40px rgba(0,0,0,0.4)',
      WebkitMaskImage: 'linear-gradient(#000,#000)', boxSizing: 'border-box', padding: '12px 22px'}}>
      {title ? <div style={{...txt(24, 700, C.dim), letterSpacing: 2, textTransform: 'uppercase', height: th}}>{title}</div> : null}
      {lines.map((l, i) => S.on(l.at) ? <div key={i} style={{...txt(s, 500, l.c || C.text, true), height: lh, display: 'flex', alignItems: 'center', opacity: S.lin(l.at, 8)}}>{l.t}</div> : null)}
      {foot && fOn ? <div style={{borderTop: `2px dashed ${rgba(C.paper, 0.5)}`, marginTop: 10, paddingTop: 8, height: lh, display: 'flex', alignItems: 'center', ...txt(s * 1.25, 800, foot.c || C.text, true), opacity: S.lin(foot.at, 8), textShadow: footGlow > 0 ? `0 0 ${18 * footGlow}px ${rgba(foot.c || C.amber, 0.8)}` : undefined}}>{foot.t}</div> : null}
    </div>
  );
};

/** A small static receipt (callbacks): its foot total over or under a dashed budget line. */
export const MiniReceipt: React.FC<{x: number; y: number; ok: boolean; s?: number; o?: number}> = ({x, y, ok, s = 1, o = 1}) => {
  const c = ok ? C.green : C.red;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <rect x={0} y={0} width={190} height={ok ? 210 : 190} rx={4} fill={C.panel2} stroke={rgba(C.paper, 0.5)} strokeWidth={2} />
      {[0, 1, 2, 3].map(i => <line key={i} x1={18} y1={28 + i * 30} x2={18 + (i % 2 ? 120 : 150)} y2={28 + i * 30} stroke={rgba(C.paper, 0.45)} strokeWidth={5} strokeLinecap="round" />)}
      <text x={18} y={ok ? 192 : 172} fill={c} fontFamily={MONO} fontWeight={800} fontSize={30}>{ok ? '$35.3375' : '$35.75'}</text>
      <line x1={-20} y1={ok ? 200 : 152} x2={210} y2={ok ? 200 : 152} stroke={C.text} strokeWidth={2.5} strokeDasharray="8 7" opacity={0.8} />
    </g>
  );
};

// ---------------------------------------------------------------- query flags (S6-4, S8-1)
/** A test-solver's query flag: a white pencil flag on a pole, with a short text. */
export const QFlag: React.FC<{x: number; y: number; w?: number; o?: number; children?: React.ReactNode}> = ({x, y, w = 420, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 4, height: 80, background: C.you, borderRadius: 2}} />
    <div style={{marginLeft: 4, padding: '8px 16px', border: `2.5px dashed ${C.you}`, borderLeft: 'none', borderRadius: '0 12px 12px 0', background: rgba(C.you, 0.06), ...txt(26, 600, C.you), whiteSpace: 'normal', lineHeight: 1.25}}>
      <span style={{...txt(26, 800, C.you)}}>? </span>{children}
    </div>
  </div>
);
