// Same Clock, Fewer Rules: the recurring REEFED SAIL (a flat Viking-style longship in profile) and this video's
// palette additions. Used in 2-1, 2-2, 3-1, 4-1, 5-1, 6-1, 7-1, 8-1, 8-2, 9-1, 10-1.
//
// Meaning: the sail is the program's room to express itself. Each REEF TIE (a slate-blue rope round a furled fold,
// with a name tag) is one Ravenscar restriction; untying it drops one band of sand sail open. The mast and the three
// gold rigging lines are the three policies both profiles share (they never move). The one rule Jorvik ADDS,
// Pure_Barriers, is a copper lashing tied in slot 3 (index 2) after that slot's tie comes off.
//
// ---------------------------------------------------------------- API
// <Ship .../> returns an SVG <g>: put it inside the kit's <Svg> (a 1920x1080 overlay), or use <ShipSvg .../> which
// wraps it in its own absolute 1920x1080 svg. Coordinates are screen px of the containing svg.
//   x, y        waterline centre (the hull sits on y; mast and sail rise above it, water hangs below it)
//   scale       1 = big (hull about 820 px long, masthead 610 px above y, tag column 650 px left of x);
//               0.95 fills the right two-thirds of the frame; 0.4 is a small ship; 0.2 fits a corner
//   flip        face left instead of right (geometry is mirrored, text stays readable; tags move to the right)
//   open        how many of the first k ties are already open (0..8). Fractions are fine (2.5 = third band half open)
//   untie       {i, at, d?} or a list: tie i comes undone on cue `at` (+d frames), ~1 s: the ropes slacken and
//               fall away, the tag drifts down and fades, the band drops open with a small overshoot.
//               Usually i === open (the next tie). After it, the slot counts as open.
//   pure        copper Pure_Barriers lashing in slot 3 (index 2): a number 0..1, or {at, d?, dur?} to tie it in.
//               Draw it only once slot 2 is open. pureLabel 0..1 shows the carved word on its tag (0 = blank wood);
//               to carve it with an effect, keep pureLabel 0 and lay <PureTagFace/> in an Fx over shipGeom(..).tag(2).
//   tags        reef-tag visibility 0..1 (tag board + leader rope + text). Default 1.
//   tagText     text opacity override 0..1 (default = tags)
//   tagTextAt   (i) => {dx, dy, o?, s?}: offset (screen px), opacity and size factor of tag i's TEXT, e.g. to fly a
//               name in from a list; the board/rope still follow `tags`
//   swing       {at, d?}: every tag drops onto its rope from this cue, bounces and settles (about 1 s)
//   rigging     gold rigging lines 0..1 (draw progress), default 1, or a list of three progresses, one per line:
//               forestay = fixed priorities, backstay = ceiling locking, halyard = blocking detected.
//               rigTags 0..1 or a list of three: the policy tags (default = each line's progress)
//   rigPulse    0..1 extra glow on the rigging (e.g. bell(..) for "the same three policies")
//   draw        0..1 the ship draws itself: hull, mast, yard and the top band, then the folds and ties. Default 1
//   sailC       sail colour (default SAND; the Ravenscar ship in 3-1/10-1 uses a slate sail, e.g. SLATE_SAIL)
//   board       name board text on the bow; boardC its colour; boardO opacity; boardS font size (local units, 22);
//               boardFlip: draw the text upside down (so it reads upright in a `mirror` reflection)
//   water       draw the slate water band (default true); waterW half-width of the band (local units, default 560);
//               calm 0..1 smooths its ripples (1 = glassy)
//   wake        0..1 foam lines behind the stern (for a moving ship)
//   bob         bob amplitude factor (default 1; 0 = still); phase shifts it; dy adds a one-off vertical offset (px)
//   o           overall opacity; noHull/noSail for special cases (e.g. a reflection source that is only the hull);
//               clipWater hides everything below the waterline (use with water={false} over a reflection)
// shipGeom(p, f) gives the exact screen geometry for the same props at frame f (tag rects, fold rows, sail box,
// board rect, rigging points), so a scene can lay an Fx or a label exactly on a tag:  const g = shipGeom(props, S.f).
// <PureTagFace w h label carve lettersOnly/> is the carved tag face as plain HTML (for an Fx box).
// <Water/> is the band of slate water on its own.
// Palette constants: ROPE (Ravenscar rules), SAND (lifted rules / sail), COPPER (the added rule), plus shades.
import React from 'react';
import {C, MONO, FONT, rgba, useS} from './kit';
type K = string | number;

// ---------------------------------------------------------------- palette (this video's additions)
/** Ravenscar rules: slate-blue rope. */
export const ROPE = '#7f93b8';
/** Lifted rules: sand, the colour of the sail. */
export const SAND = '#d9c49a';
/** The added rule (Pure_Barriers): copper. */
export const COPPER = '#c98a5b';
export const ROPE_D = '#4d5a73';
export const SAND_D = '#a8936a';
export const COPPER_D = '#7a4f30';
export const SLATE_SAIL = '#8d97a8';
export const HULL = '#5a4636';
export const HULL_L = '#7d6550';
export const SPAR = '#a68c66';
export const WOOD = '#9c7a55';
export const WATER = '#5d7590';

/** The eight reef ties, top to bottom. The first six come off in 4-1, 5-1, 6-1, 7-1, 8-1, 8-2; the last two stay. */
export const REEFS = [
  'Max_Protected_Entries => 1',
  'Max_Entry_Queue_Length => 1',
  'Simple_Barriers',
  'No_Relative_Delay',
  'No_Implicit_Heap_Allocations',
  'No_Dependence => Ada.Calendar',
  'No_Select_Statements',
  'No_Requeue_Statements',
];
/** The three policies, as the rigging (forestay, backstay, halyard). */
export const POLICIES = [
  {k: 'fore', t: ['fixed priorities,', 'first come first served']},
  {k: 'back', t: ['ceiling locking']},
  {k: 'hal', t: ['blocking detected']},
];
export const PURE = 'Pure_Barriers';

// ---------------------------------------------------------------- small helpers
const cl = (v: number) => Math.max(0, Math.min(1, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOut = (u: number) => 1 - Math.pow(1 - cl(u), 3);
const easeBack = (u: number) => { const v = cl(u), c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(v - 1, 3) + c1 * Math.pow(v - 1, 2); };
/** darken (k < 0) or lighten (k > 0) a hex colour */
export const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const f = (c: number) => Math.round(k < 0 ? c * (1 + k) : c + (255 - c) * k);
  const r = f(n >> 16), g = f((n >> 8) & 255), b = f(n & 255);
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
};

// ---------------------------------------------------------------- local geometry (scale 1, origin = waterline centre)
export const G = {
  mastTop: -610, yardY: -560, sailHalf: 220, topBand: 36, band: 44, fold: 14, deck: -66,
  tagRight: -330, tagY0: -505, tagDy: 34, tagH: 26, tagFs: 17,
  wrapX: [-165, -55, 55, 165],
  stem: [398, -132] as [number, number], stern: [-398, -132] as [number, number],
  boardY: -50, boardH: 38, boardRight: 322,
};
const tagW = (t: string, fs = G.tagFs) => Math.round(t.length * fs * 0.6 + 24);
const PURE_W = tagW(PURE, 18) + 10;

export type Anim = number | {at: K; d?: number; dur?: number};
export type Untie = {i: number; at: K; d?: number};
export type ShipProps = {
  x: number; y: number; scale?: number; flip?: boolean;
  open?: number; untie?: Untie | Untie[];
  pure?: Anim; pureLabel?: number;
  tags?: Anim; tagText?: number; tagTextAt?: (i: number) => {dx: number; dy: number; o?: number; s?: number};
  swing?: {at: K; d?: number};
  rigging?: Anim | number[]; rigTags?: number | number[]; rigPulse?: number;
  draw?: Anim; sailC?: string;
  board?: string; boardC?: string; boardO?: number; boardS?: number; boardFlip?: boolean;
  water?: boolean; waterW?: number; calm?: number; wake?: number;
  bob?: number; phase?: number; dy?: number; o?: number; noHull?: boolean; noSail?: boolean; clipWater?: boolean;
};

/** Untie progress 0..1 for a tie, given the scene clock. */
const untieU = (S: ReturnType<typeof useS>, u: Untie) => S.lin(u.at, 30, u.d ?? 0);
const anim = (S: ReturnType<typeof useS>, a: Anim | undefined, def: number, dur = 20) =>
  a === undefined ? def : typeof a === 'number' ? a : S.ease(a.at, a.dur ?? dur, a.d ?? 0);

/** Vertical bob in local units at frame f. */
export const bobAt = (f: number, bob = 1, phase = 0) => bob * (3.2 * Math.sin((f / 30) * 2 * Math.PI / 3.8 + phase) + 1.4 * Math.sin((f / 30) * 2 * Math.PI / 2.3 + 1 + phase * 1.7));

/** How open each of the eight slots is (0 tied .. 1 open; may overshoot slightly while dropping). */
const slotOpen = (open: number, untie: Untie[], uOf: (u: Untie) => number) => {
  const o = REEFS.map((_, i) => cl(open - i));
  untie.forEach(u => { const p = uOf(u); o[u.i] = Math.max(o[u.i], p <= 0.35 ? 0 : easeBack((p - 0.35) / 0.5)); });
  return o;
};
/** Rows of the sail: top of each slot's band/fold and its height (local units). */
const rows = (o: number[]) => {
  let y = G.yardY + 2 + G.topBand;
  return o.map(v => { const h = mix(G.fold, G.band, v); const r = {y, h}; y += h; return r; });
};
const tagY = (i: number) => G.tagY0 + i * G.tagDy;

/** Exact screen geometry for a ship with these props at frame f. */
export const shipGeom = (p: ShipProps, f: number, uOf: (u: Untie) => number = () => 0) => {
  const s = p.scale ?? 1, sx = p.flip ? -1 : 1;
  const by = p.y + (p.dy ?? 0) + bobAt(f, p.bob ?? 1, p.phase ?? 0) * s;
  const pt = (lx: number, ly: number) => ({x: p.x + sx * lx * s, y: by + ly * s});
  const un = p.untie ? (Array.isArray(p.untie) ? p.untie : [p.untie]) : [];
  const o = slotOpen(p.open ?? 0, un, uOf);
  const R = rows(o);
  const rect = (lx0: number, ly0: number, w: number, h: number) => {
    const a = pt(lx0, ly0), b = pt(lx0 + w, ly0 + h);
    return {x: Math.min(a.x, b.x), y: a.y, w: Math.abs(b.x - a.x), h: b.y - a.y};
  };
  const tw = (i: number) => i === 2 && p.pure !== undefined ? PURE_W : tagW(REEFS[i]);
  return {
    s, pt, waterY: by,
    /** reef tag i's board, in screen px */
    tag: (i: number) => rect(G.tagRight - tw(i), tagY(i) - (i === 2 && p.pure !== undefined ? 17 : G.tagH / 2), tw(i), i === 2 && p.pure !== undefined ? 34 : G.tagH),
    /** where tag i's text is centred */
    tagText: (i: number) => pt(G.tagRight - tw(i) / 2 - 4, tagY(i)),
    /** slot i's row on the sail (band or fold) */
    row: (i: number) => rect(-G.sailHalf, R[i].y, G.sailHalf * 2, R[i].h),
    sail: rect(-G.sailHalf, G.yardY, G.sailHalf * 2, R[7].y + R[7].h - G.yardY),
    board: (t: string, fs = p.boardS ?? 22) => { const w = tagW(t, fs); return rect(G.boardRight - w, G.boardY, w, G.boardH); },
    mastTop: pt(0, G.mastTop), stem: pt(G.stem[0], G.stem[1]), stern: pt(G.stern[0], G.stern[1]),
    hull: rect(-410, -220, 820, 240),
  };
};

// ---------------------------------------------------------------- the water band
export const Water: React.FC<{x: number; y: number; w: number; h?: number; calm?: number; o?: number; seed?: number}> = ({x, y, w, h = 56, calm = 0, o = 1, seed = 0}) => {
  const S = useS();
  const t = S.f / 30;
  const rip = 1 - cl(calm);
  return (
    <g opacity={o}>
      <defs>
        <linearGradient id={`wg${seed}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={WATER} stopOpacity={0.42} />
          <stop offset="1" stopColor={WATER} stopOpacity={0.04} />
        </linearGradient>
      </defs>
      <rect x={x - w} y={y} width={2 * w} height={h} fill={`url(#wg${seed})`} />
      <line x1={x - w} y1={y} x2={x + w} y2={y} stroke={shade(WATER, 0.35)} strokeWidth={2.5} strokeLinecap="round" />
      {rip > 0.01 ? Array.from({length: 14}, (_, k) => {
        const r1 = ((k * 0.6180339 + seed * 0.37) % 1), r2 = ((k * 0.4142 + 0.2) % 1);
        const lx = x - w + ((r1 * 2 * w + t * (10 + 8 * r2)) % (2 * w));
        const ly = y + 10 + r2 * (h - 22);
        const len = 26 + 40 * r2 * (1 - 0.6 * (ly - y) / h);
        return <line key={k} x1={lx} y1={ly} x2={Math.min(x + w, lx + len * rip)} y2={ly} stroke={shade(WATER, 0.45)} strokeWidth={2} strokeLinecap="round" opacity={0.55 * rip * (1 - (ly - y) / h)} />;
      }) : null}
    </g>
  );
};

// ---------------------------------------------------------------- the carved Pure_Barriers tag face (HTML)
/** The copper-rimmed wooden tag face, as HTML: for an Fx box (6-1 lays emboss over it). carve 0..1 reveals the
    letters left to right; lettersOnly draws just the letters on transparent ground (so an effect touches only them). */
export const PureTagFace: React.FC<{w: number; h: number; label?: string; carve?: number; lettersOnly?: boolean; fs?: number}> = ({w, h, label = PURE, carve = 1, lettersOnly, fs}) => {
  const n = Math.round(label.length * cl(carve));
  const size = fs ?? h * 0.53;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, boxSizing: 'border-box', borderRadius: h * 0.22,
      background: lettersOnly ? 'transparent' : `linear-gradient(180deg, #a5835e, ${WOOD} 55%, #86684a)`, border: lettersOnly ? 'none' : `${Math.max(2, h * 0.07)}px solid ${COPPER}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4a3422', fontFamily: MONO, fontWeight: 700, fontSize: size, letterSpacing: 0.5}}>
      <span style={{color: lettersOnly ? '#5a3f28' : '#4a3422', textShadow: lettersOnly ? undefined : `0 1px 0 ${rgba('#f3e2c4', 0.45)}`, whiteSpace: 'pre'}}>
        {label.slice(0, n)}<span style={{color: 'transparent'}}>{label.slice(n)}</span>
      </span>
    </div>
  );
};

// ---------------------------------------------------------------- one rope wrap round a fold
const Wrap: React.FC<{cx: number; cy: number; h: number; c: string; slack: number; fall: number; k: number}> = ({cx, cy, h, c, slack, fall, k}) => {
  const dir = k % 2 ? 1 : -1;
  const w = 7 + 5 * slack;
  const bulge = 6 * slack;
  const ty = 120 * fall * fall, rot = dir * 38 * fall, dx = dir * 14 * fall;
  const top = cy - h / 2 - 4, bot = cy + h / 2 + 4;
  return (
    <g transform={`translate(${dx} ${ty}) rotate(${rot} ${cx} ${cy})`} opacity={1 - fall}>
      <path d={`M${cx - w / 2},${top} C${cx - w / 2 - bulge},${cy} ${cx - w / 2 - bulge},${cy} ${cx - w / 2},${bot} L${cx + w / 2},${bot} C${cx + w / 2 + bulge},${cy} ${cx + w / 2 + bulge},${cy} ${cx + w / 2},${top} Z`}
        fill={c} stroke={shade(c, -0.35)} strokeWidth={1.5} />
      <line x1={cx - w / 2 + 1} y1={cy - h / 4} x2={cx + w / 2 - 1} y2={cy + h / 4} stroke={shade(c, -0.3)} strokeWidth={1.2} opacity={1 - slack} />
      {/* the knot's two ends */}
      <path d={`M${cx - 1},${bot} q${-3 - 5 * slack},${8 + 8 * slack} ${-2 - 6 * slack},${12 + 10 * slack}`} fill="none" stroke={c} strokeWidth={2.6} strokeLinecap="round" />
      <path d={`M${cx + 1},${bot} q${3 + 5 * slack},${7 + 8 * slack} ${3 + 7 * slack},${10 + 10 * slack}`} fill="none" stroke={c} strokeWidth={2.6} strokeLinecap="round" />
    </g>
  );
};

// ---------------------------------------------------------------- the ship
export const Ship: React.FC<ShipProps> = (p) => {
  const S = useS();
  const s = p.scale ?? 1, sx = p.flip ? -1 : 1;
  const X = (lx: number) => sx * lx;
  const un = p.untie ? (Array.isArray(p.untie) ? p.untie : [p.untie]) : [];
  const uOf = (u: Untie) => untieU(S, u);
  const g = shipGeom(p, S.f, uOf);
  const o = slotOpen(p.open ?? 0, un, uOf);
  const R = rows(o);
  const draw = anim(S, p.draw, 1, 60);
  const dHull = cl(draw / 0.35), dMast = cl((draw - 0.3) / 0.25), dSail = cl((draw - 0.5) / 0.3), dTies = cl((draw - 0.78) / 0.22);
  const tagsV = anim(S, p.tags, 1) * dTies;
  const rigGate = cl((draw - 0.6) / 0.4);
  const rigK = (k: number) => (Array.isArray(p.rigging) ? p.rigging[k] : cl(anim(S, p.rigging, 1, 30) * 1.2 - k * 0.1)) * rigGate;
  const rig = Math.max(rigK(0), rigK(1), rigK(2));
  const rigT = (k: number) => Array.isArray(p.rigTags) ? p.rigTags[k] : (p.rigTags ?? rigK(k));
  const pureP = anim(S, p.pure, 0, 30);
  const sail = p.sailC ?? SAND, foldC = shade(sail, -0.22);
  const rope = ROPE;
  const swingT = p.swing ? S.f - S.at(p.swing.at, p.swing.d ?? 0) : -1;
  const swingA = (i: number) => { const t = swingT - i * 2; return t <= 0 ? 0 : 2.2 * Math.sin(t * 0.33) * Math.exp(-t / 14); };
  /** tags settle onto their ropes: a small drop and bounce (local units) */
  const swingY = (i: number) => { const t = swingT - i * 2; return t <= 0 ? 0 : -12 * Math.exp(-t / 9) * Math.cos(t * 0.42); };
  const uFor = (i: number) => { const u = un.find(q => q.i === i); return u ? uOf(u) : -1; };
  const yb = g.waterY;
  const tagTxt = p.tagText;
  const hullPath = `M-300,14 C-120,28 120,28 300,14 C360,8 392,-40 400,-110 L388,-114 C370,-82 330,-72 240,-68 L-240,-68 C-330,-72 -370,-82 -388,-114 L-400,-110 C-392,-40 -360,8 -300,14 Z`;
  const mirrorPath = (d: string) => sx === 1 ? d : d.replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (_, a, b) => `${-a},${b}`);
  const sailTop = G.yardY + 2;
  const sailBot = R[7].y + R[7].h;
  const visBot = mix(sailTop, sailBot, dSail);
  const pureRow = R[2];
  const seamY = pureRow.y + pureRow.h; // the lashing binds the seam under band 3

  return (
    <g opacity={p.o ?? 1}>
      {p.clipWater ? <defs><clipPath id={`cw${Math.round(p.x)}_${Math.round(p.y)}`}><rect x={-1200} y={-1400} width={2400} height={1400 + 1} /></clipPath></defs> : null}
      <g transform={`translate(${p.x} ${yb}) scale(${s})`} clipPath={p.clipWater ? `url(#cw${Math.round(p.x)}_${Math.round(p.y)})` : undefined}>
        {/* wake */}
        {(p.wake ?? 0) > 0.01 ? Array.from({length: 4}, (_, k) => {
          const t = (S.f / 30) * 1.4 + k * 0.25;
          const ph = t % 1;
          return <path key={k} d={`M${X(-300 - 40 * k - 160 * ph)},${8 + k * 6} l${X(-60 - 50 * ph)},${4}`} stroke={rgba('#e9eef5', 0.5 * (p.wake ?? 0) * (1 - ph))} strokeWidth={3} strokeLinecap="round" fill="none" />;
        }) : null}

        {/* mast and yard */}
        {dMast > 0 && !p.noSail ? (
          <g>
            <rect x={-6} y={mix(G.deck, G.mastTop, dMast)} width={12} height={(G.deck - G.mastTop) * dMast} rx={4} fill={SPAR} />
            <rect x={-235 * cl(dMast * 1.4 - 0.4)} y={G.yardY - 5} width={470 * cl(dMast * 1.4 - 0.4)} height={10} rx={5} fill={SPAR} opacity={dMast > 0.3 ? 1 : 0} />
            <circle cx={0} cy={G.mastTop + 6} r={7} fill={SPAR} opacity={dMast} />
          </g>
        ) : null}

        {/* the sail: open canvas down to the folds, then the furled folds */}
        {dSail > 0 && !p.noSail ? (
          <g>
            <defs><clipPath id={`sc${Math.round(p.x)}${Math.round(p.y)}`}><rect x={-G.sailHalf - 8} y={sailTop - 2} width={G.sailHalf * 2 + 16} height={visBot - sailTop + 2} /></clipPath></defs>
            <g clipPath={`url(#sc${Math.round(p.x)}${Math.round(p.y)})`}>
              {/* top band */}
              <rect x={-G.sailHalf} y={sailTop} width={G.sailHalf * 2} height={G.topBand} fill={sail} />
              {R.map((r, i) => {
                const v = cl(o[i]);
                return (
                  <g key={i}>
                    {/* canvas band (open part) */}
                    {o[i] > 0.001 ? <rect x={-G.sailHalf} y={r.y - 1} width={G.sailHalf * 2} height={r.h + 1} fill={sail} /> : null}
                    {o[i] > 0.001 ? <line x1={-G.sailHalf} y1={r.y} x2={G.sailHalf} y2={r.y} stroke={shade(sail, -0.12)} strokeWidth={1.5} opacity={v} /> : null}
                    {/* reef points left on an open band */}
                    {v > 0.6 ? G.wrapX.map((wx, k) => <circle key={k} cx={wx} cy={r.y + 3} r={2.2} fill={shade(sail, -0.3)} opacity={(v - 0.6) / 0.4} />) : null}
                    {/* the furled fold (closed part) */}
                    {v < 0.999 ? (
                      <g opacity={1 - v}>
                        <rect x={-G.sailHalf - 4} y={r.y + r.h - G.fold} width={G.sailHalf * 2 + 8} height={G.fold} rx={G.fold / 2} fill={foldC} stroke={shade(sail, -0.4)} strokeWidth={1.2} />
                        <line x1={-G.sailHalf + 6} y1={r.y + r.h - G.fold / 2} x2={G.sailHalf - 6} y2={r.y + r.h - G.fold / 2} stroke={shade(sail, 0.18)} strokeWidth={1.2} opacity={0.6} />
                      </g>
                    ) : null}
                  </g>
                );
              })}
            </g>
            {/* sail edges */}
            <line x1={-G.sailHalf} y1={sailTop} x2={-G.sailHalf} y2={visBot} stroke={shade(sail, -0.25)} strokeWidth={1.5} opacity={0.6} />
            <line x1={G.sailHalf} y1={sailTop} x2={G.sailHalf} y2={visBot} stroke={shade(sail, -0.25)} strokeWidth={1.5} opacity={0.6} />
          </g>
        ) : null}

        {/* the reef ties: wraps round each closed fold, plus leader rope and tag */}
        {dTies > 0 && !p.noSail ? REEFS.map((name, i) => {
          const u = uFor(i);
          const closed = o[i] < 0.999 || (u >= 0 && u < 1);
          if (!closed && u < 0) return null;
          if (u >= 1) return null;
          if (i < Math.floor(p.open ?? 0) && u < 0) return null;
          const slack = u < 0 ? 0 : cl(u / 0.3);
          const fall = u < 0 ? 0 : cl((u - 0.25) / 0.6);
          const q = u < 0 ? 0 : cl((u - 0.2) / 0.7);
          const r = R[i];
          const fy = r.y + r.h - G.fold / 2;
          const ty = tagY(i);
          const w = tagW(name);
          const tR = G.tagRight;
          const TT = p.tagTextAt ? p.tagTextAt(i) : {dx: 0, dy: 0};
          const textO = (tagTxt ?? tagsV) * (TT.o ?? 1) * (1 - q);
          const ang = swingA(i) - 26 * q;
          const tdx = -30 * q, tdy = 90 * q * q;
          const lx0 = -G.sailHalf - 2, lx1 = tR - 4;
          const sag = 6 + 26 * slack;
          return (
            <g key={i}>
              {G.wrapX.map((wx, k) => (
                <g key={k} opacity={cl(dTies * 4 - k * 0.6)}>
                  <Wrap cx={X(wx)} cy={fy} h={G.fold} c={rope} slack={slack} fall={fall} k={k + i} />
                </g>
              ))}
              {tagsV > 0.001 ? (
                <g opacity={tagsV}>
                  {/* leader rope: slackens, then lets go */}
                  <path d={`M${X(lx0)},${fy} Q${X((lx0 + lx1) / 2)},${(fy + ty) / 2 + sag + 40 * fall} ${X(lx1 + tdx)},${ty + tdy + swingY(i) - 4}`} fill="none" stroke={rope} strokeWidth={2.4} strokeLinecap="round" opacity={1 - fall} />
                  {/* the tag board */}
                  <g transform={`translate(${X(tdx)} ${tdy + swingY(i)}) rotate(${sx * ang} ${X(tR - 4)} ${ty - 8})`} opacity={1 - q}>
                    <rect x={sx === 1 ? tR - w : -tR} y={ty - G.tagH / 2} width={w} height={G.tagH} rx={6} fill={shade(ROPE_D, -0.35)} stroke={rope} strokeWidth={2} />
                    <circle cx={X(tR - 9)} cy={ty} r={3.2} fill={C.bg} stroke={rope} strokeWidth={1.5} />
                  </g>
                </g>
              ) : null}
              {/* the tag text (may fly in from elsewhere) */}
              {textO > 0.001 ? (
                <g transform={`translate(${X(tdx) + TT.dx / s} ${tdy + swingY(i) + TT.dy / s}) rotate(${sx * ang} ${X(tR - 4)} ${ty - 8})`}>
                  <text x={X(tR - w / 2 - 4)} y={ty + G.tagFs * (TT.s ?? 1) * 0.36} textAnchor="middle" fontFamily={MONO} fontSize={G.tagFs * (TT.s ?? 1)} fontWeight={700}
                    fill={shade(rope, 0.45)} opacity={textO}>{name}</text>
                </g>
              ) : null}
            </g>
          );
        }) : null}

        {/* the copper Pure_Barriers lashing (slot 3) */}
        {pureP > 0.001 && !p.noSail ? (() => {
          const ty = tagY(2), tR = G.tagRight, w = PURE_W, h = 34;
          const drop = easeBack(cl((pureP - 0.45) / 0.55));
          const sw = swingA(2) + 14 * (1 - drop);
          const lab = cl(p.pureLabel ?? 0);
          return (
            <g>
              {G.wrapX.map((wx, k) => {
                const pk = cl(pureP * 2.2 - k * 0.3);
                return pk > 0 ? (
                  <g key={k} opacity={pk}>
                    <rect x={X(wx) - 5} y={seamY - 11 * pk} width={10} height={22 * pk} rx={4} fill={COPPER} stroke={COPPER_D} strokeWidth={1.5} />
                    <line x1={X(wx) - 4} y1={seamY - 4} x2={X(wx) + 4} y2={seamY + 4} stroke={COPPER_D} strokeWidth={1.3} />
                  </g>
                ) : null;
              })}
              {/* the lashing line along the seam */}
              <line x1={X(-G.sailHalf + 2)} y1={seamY} x2={X(-G.sailHalf + 2 + 2 * G.sailHalf * cl(pureP * 1.6))} y2={seamY} stroke={COPPER} strokeWidth={3} strokeLinecap="round" />
              {drop > 0 ? (
                <g opacity={cl(drop * 2)}>
                  <path d={`M${X(-G.sailHalf - 2)},${seamY} Q${X((-G.sailHalf + tR) / 2)},${(seamY + ty) / 2 + 8} ${X(tR - 4)},${ty - 6 - (1 - drop) * 30}`} fill="none" stroke={COPPER} strokeWidth={2.6} strokeLinecap="round" />
                  <g transform={`translate(0 ${-(1 - drop) * 30}) rotate(${sx * sw} ${X(tR - 4)} ${ty - 10})`}>
                    <rect x={sx === 1 ? tR - w : -tR} y={ty - h / 2} width={w} height={h} rx={7} fill={WOOD} stroke={COPPER} strokeWidth={2.4} />
                    <rect x={(sx === 1 ? tR - w : -tR) + 3} y={ty - h / 2 + 3} width={w - 6} height={h / 2 - 3} rx={5} fill={rgba('#f3e2c4', 0.12)} />
                    <circle cx={X(tR - 10)} cy={ty} r={3.6} fill={C.bg} stroke={COPPER} strokeWidth={1.6} />
                    {lab > 0 ? (
                      <g opacity={1}>
                        <text x={X(tR - w / 2 - 6)} y={ty + 7 + 1} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill={rgba('#f3e2c4', 0.35 * lab)}>{PURE.slice(0, Math.round(PURE.length * lab))}</text>
                        <text x={X(tR - w / 2 - 6)} y={ty + 7} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill="#3f2b1b" opacity={lab}>{PURE.slice(0, Math.round(PURE.length * lab))}</text>
                      </g>
                    ) : null}
                  </g>
                </g>
              ) : null}
            </g>
          );
        })() : null}

        {/* the hull (in front of the mast foot) */}
        {!p.noHull ? (
          <g>
            <path d={mirrorPath(hullPath)} fill={HULL} stroke={HULL_L} strokeWidth={2.5} pathLength={1}
              strokeDasharray="1 1" strokeDashoffset={1 - dHull} fillOpacity={cl(dHull * 1.6 - 0.5)} />
            <g opacity={cl(dHull * 2 - 1)}>
              <path d={mirrorPath('M-380,-96 C-300,-56 300,-56 380,-96')} fill="none" stroke={HULL_L} strokeWidth={2.5} />
              <path d={mirrorPath('M-352,-36 C-200,-10 200,-10 352,-36')} fill="none" stroke={HULL_L} strokeWidth={2.5} />
              {/* stem and stern posts with their curls */}
              <path d={mirrorPath('M394,-108 C402,-160 408,-202 384,-214 C364,-224 350,-198 366,-190 C376,-185 384,-193 379,-201')} fill="none" stroke={HULL} strokeWidth={13} strokeLinecap="round" />
              <path d={mirrorPath('M394,-108 C402,-160 408,-202 384,-214 C364,-224 350,-198 366,-190 C376,-185 384,-193 379,-201')} fill="none" stroke={HULL_L} strokeWidth={2} strokeLinecap="round" />
              <path d={mirrorPath('M-394,-108 C-400,-146 -404,-176 -384,-188 C-368,-196 -356,-178 -370,-172')} fill="none" stroke={HULL} strokeWidth={12} strokeLinecap="round" />
              <path d={mirrorPath('M-394,-108 C-400,-146 -404,-176 -384,-188 C-368,-196 -356,-178 -370,-172')} fill="none" stroke={HULL_L} strokeWidth={2} strokeLinecap="round" />
              {/* shields along the gunwale */}
              {Array.from({length: 15}, (_, k) => {
                const lx = -280 + k * 40;
                const ly = -74 - Math.max(0, Math.abs(lx) - 220) * 0.16;
                return (
                  <g key={k}>
                    <circle cx={X(lx)} cy={ly} r={12} fill={k % 2 ? '#3a4658' : '#2f3947'} stroke={'#66748a'} strokeWidth={2} />
                    <circle cx={X(lx)} cy={ly} r={3} fill={'#8592a6'} />
                  </g>
                );
              })}
            </g>
          </g>
        ) : null}

        {/* the name board on the bow */}
        {p.board && (p.boardO ?? 1) > 0.001 && !p.noHull ? (() => {
          const fs = p.boardS ?? 22, w = tagW(p.board, fs), bx = sx === 1 ? G.boardRight - w : -G.boardRight;
          const cx = bx + w / 2, cy = G.boardY + G.boardH / 2;
          return (
            <g opacity={(p.boardO ?? 1) * cl(dHull * 2 - 1)}>
              <rect x={bx} y={G.boardY} width={w} height={G.boardH} rx={6} fill="#2a2119" stroke={p.boardC ?? SAND} strokeWidth={2} />
              <text x={cx} y={cy + fs * 0.36} textAnchor="middle" fontFamily={MONO} fontSize={fs} fontWeight={700} fill={p.boardC ?? SAND}
                transform={p.boardFlip ? `translate(0 ${2 * cy}) scale(1 -1)` : undefined}>{p.board}</text>
            </g>
          );
        })() : null}

        {/* rigging: forestay, backstay, halyard (gold, in front of the sail) */}
        {rig > 0.001 && !p.noSail ? (() => {
          const glow = p.rigPulse ?? 0;
          const lines: [number, number, number, number][] = [
            [4, G.mastTop + 4, G.stem[0] - 4, G.stem[1] + 6],
            [-4, G.mastTop + 4, G.stern[0] + 4, G.stern[1] + 6],
            [9, G.mastTop + 8, 40, G.deck - 4],
          ];
          const tagsAt: {x: number; y: number; ax: number; ay: number; anchor: 'start' | 'end'}[] = [
            {x: 72, y: -650, ax: 26, ay: -580, anchor: 'start'},
            {x: -72, y: -646, ax: -26, ay: -580, anchor: 'end'},
            {x: 58, y: -112, ax: 38, ay: -112, anchor: 'start'},
          ];
          return (
            <g>
              {lines.map(([x1, y1, x2, y2], k) => {
                const len = Math.hypot(x2 - x1, y2 - y1);
                return (
                  <g key={k}>
                    {glow > 0.01 ? <line x1={X(x1)} y1={y1} x2={X(x2)} y2={y2} stroke={rgba(C.gold, 0.35 * glow)} strokeWidth={10} strokeLinecap="round" /> : null}
                    <line x1={X(x1)} y1={y1} x2={X(x2)} y2={y2} stroke={C.gold} strokeWidth={3} strokeLinecap="round"
                      strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - cl(rigK(k)))} />
                  </g>
                );
              })}
              {POLICIES.map((pol, k) => {
                const tv = cl(rigT(k));
                if (tv <= 0.001) return null;
                const T = tagsAt[k];
                const fs = 17, lh = 21;
                const w = Math.max(...pol.t.map(t => t.length)) * fs * 0.52 + 22;
                const h = pol.t.length * lh + 10;
                const left = sx === 1 ? (T.anchor === 'start' ? T.x : T.x - w) : (T.anchor === 'start' ? -T.x - w : -T.x);
                const top = T.y - h / 2;
                return (
                  <g key={k} opacity={tv}>
                    <line x1={X(T.ax)} y1={T.ay} x2={X(T.x)} y2={T.y} stroke={rgba(C.gold, 0.8)} strokeWidth={1.6} strokeDasharray="3 4" />
                    <rect x={left} y={top} width={w} height={h} rx={7} fill={rgba('#2a2418', 0.92)} stroke={C.gold} strokeWidth={1.8} />
                    {pol.t.map((t, j) => <text key={j} x={left + w / 2} y={top + 5 + lh * (j + 0.78)} textAnchor="middle" fontFamily={FONT} fontSize={fs} fontWeight={700} fill={C.gold}>{t}</text>)}
                  </g>
                );
              })}
            </g>
          );
        })() : null}
      </g>
      {/* the water band over the keel (at the real waterline, not moved by the bob) */}
      {p.water !== false ? <Water x={p.x} y={p.y + 2 * s} w={(p.waterW ?? 560) * s} h={60 * s} calm={p.calm} seed={Math.round(p.x)} /> : null}
    </g>
  );
};

/** The ship in its own absolute 1920x1080 svg (or w x h). */
export const ShipSvg: React.FC<ShipProps & {w?: number; h?: number; style?: React.CSSProperties}> = ({w = 1920, h = 1080, style, ...p}) => (
  <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}><Ship {...p} /></svg>
);

/** Scene-side helper: the same geometry the Ship draws with (handles untie timing). */
export const useShipGeom = (p: ShipProps) => {
  const S = useS();
  return shipGeom(p, S.f, (u: Untie) => untieU(S, u));
};
