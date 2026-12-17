// Pointers With Permits: this video's recurring elements and world devices (a hotel).
// The corridor (doors with room-number plates, value placards, direction signs, the null end wall, the two
// lobby signposts), the key rack with key cards and tethers, the house-rules card, the view strip, the prover,
// and small helpers. The corridor and rack are drawn in their own local coordinates (Hall) and scaled into
// the 1920×1080 frame; hallPt converts a local point to the frame.
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
import {paintRust} from './creusot';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const bell = (p: number) => Math.max(0, Math.sin(Math.PI * clamp01(p)));
export {CL, interpolate};

/** Inline text style. */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});
/** Inline mono. */
export const mo = (t: React.ReactNode, c: string = C.text) => <span style={{fontFamily: MONO, fontStyle: 'normal', fontSize: '0.92em', color: c}}>{t}</span>;
/** Painted Rust, inline. */
export const rs = (t: string, k = 'r') => <span style={{fontFamily: MONO}}>{paintRust(t, k)}</span>;

/** A caption, italic, on a key. */
export const Cap: React.FC<{at: K; d?: number; y?: number; x?: number; w?: number; c?: string; s?: number; out?: K; left?: boolean; children?: React.ReactNode}> = ({at, d = 0, y = 930, x = 100, w = 1720, c = C.text, s = 34, out, left, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade" out={out}>
    <div style={{textAlign: left ? 'left' : 'center', fontFamily: FONT, fontSize: s, fontStyle: 'italic', fontWeight: 600, color: c, lineHeight: 1.25}}>{children}</div>
  </In>
);

export const TEALD = '#5ec4b6';
export const PAPER = '#f3efe6';
export const WOOD = '#3a332d';

// ---------------------------------------------------------------- hall geometry (local units)
export const HG = {DW: 130, DH: 220, G: 300, X0: 250, FY: 400, CW: 214, CH: 116, RY: 452, W: 1230, Hh: 660};
export const doorX = (i: number) => HG.X0 + i * HG.G;
export const doorCX = (i: number) => doorX(i) + HG.DW / 2;
export const WALLX = doorCX(3) - 17;
export type HallPos = {x: number; y: number; k: number};
export const hallPt = (h: HallPos, lx: number, ly: number) => [h.x + lx * h.k, h.y + ly * h.k] as const;

// ---------------------------------------------------------------- one door
export type Room = {
  plate: React.ReactNode; val?: React.ReactNode; x?: number; op?: number; valOp?: number;
  sign?: string | null; signOp?: number; retract?: number; signLit?: number; signFlip?: number;
  light?: number; open?: number; grey?: number; glow?: string; glowA?: number; plateLit?: number; lift?: number; dashed?: boolean; edge?: string;
};
/** A hotel door at local (x, FY): plate above, value placard on the leaf, direction sign to its right. */
export const Door: React.FC<{r: Room; noSign?: boolean; interior?: React.ReactNode}> = ({r, noSign, interior}) => {
  const {DW, DH, FY} = HG;
  const x = r.x ?? 0;
  const op = r.op ?? 1;
  if (op <= 0.001) return null;
  const light = r.light ?? 1, grey = r.grey ?? 0, open = r.open ?? 0;
  const dimF = 0.35 + 0.65 * light;
  const lift = r.lift ?? 0;
  const top = FY - DH - lift;
  const ret = r.retract ?? 0;
  const sOp = (r.signOp ?? 1) * op;
  const plateC = grey > 0.5 ? C.slate : C.blue;
  return (
    <>
      {/* lamp glow */}
      <div style={{position: 'absolute', left: x - 70, top: top - 120, width: DW + 140, height: DH + 120, opacity: op * light * (1 - grey) * 0.9, background: `radial-gradient(closest-side, ${rgba(C.gold, 0.16)}, transparent)`}} />
      {r.glow ? <div style={{position: 'absolute', left: x - 18, top: top - 74, width: DW + 36, height: DH + 92, borderRadius: 16, boxShadow: `0 0 34px ${rgba(r.glow, r.glowA ?? 0.9)}`, border: `3px solid ${rgba(r.glow, r.glowA ?? 0.9)}`, opacity: op}} /> : null}
      <div style={{position: 'absolute', left: x, top, width: DW, height: DH, opacity: op * dimF * (1 - 0.55 * grey), perspective: 700, filter: grey > 0 ? `grayscale(${grey})` : undefined}}>
        {/* frame and interior */}
        <div style={{position: 'absolute', left: -8, top: -8, width: DW + 16, height: DH + 8, borderRadius: '8px 8px 0 0', border: `4px ${r.dashed ? 'dashed' : 'solid'} ${r.edge || '#7a6a5a'}`, borderBottom: 'none', boxSizing: 'border-box'}} />
        <div style={{position: 'absolute', inset: 0, background: '#07080b', overflow: 'hidden'}}>{interior}</div>
        {/* leaf */}
        <div style={{position: 'absolute', inset: 0, transformOrigin: 'left center', transform: `rotateY(${-open * 78}deg)`, background: r.dashed ? 'transparent' : `linear-gradient(180deg, #4a4038, ${WOOD})`, border: r.dashed ? `3px dashed ${rgba(C.text, 0.4)}` : `2px solid #5c4f43`, boxSizing: 'border-box', borderRadius: 3}}>
          <div style={{position: 'absolute', right: 14, top: DH * 0.52, width: 14, height: 14, borderRadius: 7, background: C.gold, opacity: r.dashed ? 0 : 0.8}} />
          {r.val !== undefined ? (
            <div style={{position: 'absolute', left: DW / 2 - 36, top: 56, width: 72, height: 64, borderRadius: 8, background: PAPER, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: r.valOp ?? 1, boxShadow: '0 4px 10px rgba(0,0,0,0.5)'}}>
              <span style={{...txt(38, 700, '#23262d', true)}}>{r.val}</span>
            </div>
          ) : null}
        </div>
      </div>
      {/* plate */}
      <div style={{position: 'absolute', left: x + DW / 2 - 72, top: top - 60, width: 144, height: 50, borderRadius: 10, background: rgba(plateC, 0.2 + 0.3 * (r.plateLit ?? 0)), border: `2.5px solid ${plateC}`, opacity: op * (0.5 + 0.5 * light), display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: r.plateLit ? `0 0 ${20 * r.plateLit}px ${rgba(C.gold, 0.8)}` : undefined}}>
        <span style={{...txt(34, 700, grey > 0.5 ? C.slate : C.text, true)}}>{r.plate}</span>
      </div>
      {/* direction sign */}
      {!noSign && r.sign !== undefined ? <Sign x={x + DW + 10} y={FY - DH + 56 - lift} to={r.sign} retract={ret} op={sOp * (0.5 + 0.5 * light)} lit={r.signLit ?? 0} flip={r.signFlip ?? 0} /> : null}
    </>
  );
};

/** A direction sign on the wall: `next → #305`; retract (0..1) pulls the arrow into the post and shows a grey dash. */
export const Sign: React.FC<{x: number; y: number; to: string | null; retract?: number; op?: number; lit?: number; flip?: number; label?: string}> = ({x, y, to, retract = 0, op = 1, lit = 0, flip = 0, label = 'next'}) => {
  const r = to === null ? 1 : retract;
  const sq = flip > 0 ? Math.abs(1 - 2 * flip) : 1;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: op, display: 'flex', alignItems: 'flex-start'}}>
      <div style={{width: 6, height: 96, background: '#5a5f6b', borderRadius: 3, marginRight: -2}} />
      <div style={{width: 134, boxSizing: 'border-box', padding: '4px 10px 6px', borderRadius: 8, background: rgba(C.blue, 0.16 + 0.3 * lit), border: `2.5px solid ${C.blue}`, boxShadow: lit ? `0 0 ${18 * lit}px ${rgba(C.gold, 0.9)}` : undefined}}>
        <div style={{...txt(28, 700, C.blue, true)}}>{label}</div>
        <div style={{position: 'relative', height: 36}}>
          <div style={{position: 'absolute', left: 0, top: 0, overflow: 'hidden', width: `${(1 - r) * 100}%`, whiteSpace: 'nowrap', transform: `scaleY(${sq})`}}>
            <span style={{...txt(28, 700, C.text, true)}}>{'→'}{to ?? ''}</span>
          </div>
          <div style={{position: 'absolute', left: 4, top: 16, width: 30, height: 6, borderRadius: 3, background: C.slate, opacity: r}} />
        </div>
      </div>
    </div>
  );
};

/** A lobby signpost: a post with a board (`first` / `last`) and an arrow arcing to a plate at local x tx. */
export type Post = {label: string; px: number; by: number; tx?: number | null; draw?: number; op?: number; retract?: number; lit?: number; dashed?: boolean};
const postPath = (p: Post) => {
  const sx = p.px + 55, sy = p.by;
  const tx = p.tx ?? 0, ty = HG.FY - HG.DH - 66;
  const peak = Math.min(sy, ty) - 60 - Math.abs(tx - sx) * 0.12;
  return `M${sx},${sy} C${sx + 20},${peak} ${tx - 30},${peak} ${tx},${ty}`;
};
export const Posts: React.FC<{posts: Post[]}> = ({posts}) => (
  <>
    {posts.map((p, i) => {
      const op = p.op ?? 1;
      if (op <= 0.001) return null;
      const r = p.retract ?? 0;
      return (
        <div key={i} style={{position: 'absolute', left: p.px, top: p.by, opacity: op}}>
          <div style={{position: 'absolute', left: 51, top: 0, width: 8, height: HG.FY - p.by, background: p.dashed ? 'transparent' : '#5a5f6b', borderLeft: p.dashed ? `3px dashed ${C.slate}` : undefined, borderRadius: 3}} />
          <div style={{position: 'absolute', left: 0, top: 0, width: 110, height: 50, borderRadius: 8, background: rgba(C.blue, 0.18 + 0.3 * (p.lit ?? 0)), border: `2.5px ${p.dashed ? 'dashed' : 'solid'} ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: p.lit ? `0 0 ${18 * (p.lit ?? 0)}px ${rgba(C.gold, 0.9)}` : undefined}}>
            <span style={{...txt(30, 700, C.text, true)}}>{p.label}</span>
          </div>
          <div style={{position: 'absolute', left: 114, top: 22, width: 26, height: 6, borderRadius: 3, background: C.slate, opacity: r}} />
        </div>
      );
    })}
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={HG.W} height={HG.Hh}>
      {posts.map((p, i) => {
        const op = (p.op ?? 1) * (1 - (p.retract ?? 0));
        const dr = (p.draw ?? 1) * (1 - (p.retract ?? 0));
        if (op <= 0.001 || dr <= 0.001 || p.tx === null || p.tx === undefined) return null;
        const L = 2000;
        const tx = p.tx, ty = HG.FY - HG.DH - 66;
        return (
          <g key={i} opacity={op}>
            <path d={postPath(p)} fill="none" stroke={C.blue} strokeWidth={4.5} strokeDasharray={p.dashed ? '10 9' : `${L} ${L}`} strokeDashoffset={p.dashed ? 0 : L * (1 - dr)} strokeLinecap="round" />
            {dr > 0.95 ? <polygon points={`${tx - 10},${ty - 16} ${tx + 10},${ty - 16} ${tx},${ty}`} fill={C.blue} /> : null}
          </g>
        );
      })}
    </svg>
  </>
);

// ---------------------------------------------------------------- key card
export type CardS = {ward?: string; win?: number; winT?: React.ReactNode; op?: number; fill?: number; lit?: number; glow?: string; type?: string; dashed?: boolean; faceOp?: number};
/** A teal key card (ghost: dashed or translucent): its ward on the face, a small window showing its val. */
export const KeyCard: React.FC<{x: number; y: number; c: CardS; w?: number; h?: number; style?: React.CSSProperties}> = ({x, y, c, w = HG.CW, h = HG.CH, style}) => {
  const op = c.op ?? 1;
  if (op <= 0.001) return null;
  const fill = c.fill ?? 0.16;
  const win = c.win ?? 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: op, ...style}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: rgba(C.teal, fill), border: `3px ${c.dashed === false ? 'solid' : 'dashed'} ${C.teal}`, boxSizing: 'border-box', boxShadow: c.glow ? `0 0 26px ${rgba(c.glow, 0.85)}` : c.lit ? `0 0 ${22 * c.lit}px ${rgba(C.gold, 0.9)}` : undefined}} />
      {c.type ? <div style={{position: 'absolute', left: 0, top: -34, ...txt(22, 700, C.teal, true)}}>{c.type}</div> : null}
      {c.ward ? <div style={{position: 'absolute', left: 12, top: 10, opacity: c.faceOp ?? 1, ...txt(28, 700, C.teal, true)}}>ward → <span style={{color: C.blue}}>{c.ward}</span></div> : null}
      {/* the window */}
      <div style={{position: 'absolute', left: 12, top: h - 52, display: 'flex', alignItems: 'center', gap: 10}}>
        <div style={{width: 40, height: 40, borderRadius: 20, border: `2.5px solid ${rgba(C.teal, 0.9)}`, background: win > 0 ? rgba(PAPER, 0.15 + 0.6 * win) : rgba('#0b0c10', 0.6), boxSizing: 'border-box'}} />
        {c.winT ? <span style={{...txt(26, 700, C.text, true), opacity: win}}>{c.winT}</span> : <span style={{...txt(24, 600, rgba(C.teal, 0.85), true)}}>val</span>}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- the hall: corridor, rack, tethers
export type RackCard = CardS & {slot: number; dy?: number; dx?: number; door?: number; tether?: number; taut?: number};
export type HallProps = {
  pos: HallPos; rooms?: Room[]; posts?: Post[]; wall?: number; wallX?: number; floor?: number; floorW?: number;
  rack?: number; slots?: number; slotX?: (i: number) => number; slotLabels?: (string | React.ReactNode)[]; slotLabOp?: number; slotLit?: number[];
  cards?: RackCard[]; illus?: boolean; ry?: number; children?: React.ReactNode; under?: React.ReactNode; style?: React.CSSProperties;
};
/** The corridor in elevation over the key rack, in local units, scaled into the frame at pos. */
export const Hall: React.FC<HallProps> = ({pos, rooms = [], posts = [], wall = 1, wallX = WALLX, floor = 1, floorW, rack = 0, slots = 3, slotX = doorCX, slotLabels, slotLabOp = 1, slotLit = [], cards = [], children, under, style, ry}) => {
  const {FY, CW, CH} = HG;
  const RY = ry ?? HG.RY;
  const fw = floorW ?? wallX + 40;
  return (
    <div style={{position: 'absolute', left: pos.x, top: pos.y, width: HG.W, height: HG.Hh, transform: `scale(${pos.k})`, transformOrigin: '0 0', ...style}}>
      {under}
      {/* floor */}
      <div style={{position: 'absolute', left: 0, top: FY, width: fw, height: 10, borderRadius: 5, background: '#4a4f5a', opacity: floor}} />
      {/* end wall */}
      {wall > 0 ? (
        <div style={{position: 'absolute', left: wallX, top: FY - HG.DH - 40, opacity: wall}}>
          <div style={{width: 34, height: HG.DH + 50, background: `repeating-linear-gradient(45deg, ${rgba(C.slate, 0.55)} 0 6px, transparent 6px 14px)`, border: `2.5px solid ${C.slate}`, boxSizing: 'border-box'}} />
          <div style={{position: 'absolute', left: -14, top: -44, ...txt(30, 700, C.slate, true)}}>null</div>
        </div>
      ) : null}
      {rooms.map((r, i) => <Door key={i} r={{x: doorX(i), ...r}} />)}
      <Posts posts={posts} />
      {/* rack */}
      {rack > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: rack}}>
          {Array.from({length: slots}, (_, i) => {
            const cx = slotX(i);
            return (
              <React.Fragment key={i}>
                <div style={{position: 'absolute', left: cx - CW / 2 - 12, top: RY - 10, width: CW + 24, height: CH + 22, borderRadius: 10, border: `2.5px dashed ${rgba(C.teal, 0.75)}`, background: rgba(C.teal, slotLit[i] ? 0.06 + 0.2 * slotLit[i] : 0.04), boxSizing: 'border-box', boxShadow: slotLit[i] ? `0 0 ${18 * slotLit[i]}px ${rgba(C.gold, 0.8)}` : undefined}} />
                <div style={{position: 'absolute', left: cx - 80, width: 160, top: RY + CH + 20, textAlign: 'center', opacity: slotLabOp, ...txt(30, 700, C.teal, true)}}>{slotLabels ? slotLabels[i] : `seq[${i}]`}</div>
              </React.Fragment>
            );
          })}
        </div>
      ) : null}
      {/* tethers */}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={HG.W} height={HG.Hh}>
        {cards.map((c, i) => {
          const t = (c.tether ?? 0) * (c.op ?? 1);
          if (t <= 0.001 || c.door === undefined) return null;
          const x1 = slotX(c.slot) + (c.dx ?? 0), y1 = RY + (c.dy ?? 0);
          const x2 = doorCX(c.door), y2 = FY + 8;
          return <line key={i} x1={x1} y1={y1} x2={lerp(x1, x2, Math.min(1, t * 1.0))} y2={lerp(y1, y2, Math.min(1, t))} stroke={C.teal} strokeWidth={3.5} strokeDasharray="8 7" opacity={0.95} />;
        })}
      </svg>
      {cards.map((c, i) => <KeyCard key={i} x={slotX(c.slot) - CW / 2 + (c.dx ?? 0)} y={RY + (c.dy ?? 0)} c={c} />)}
      {children}
    </div>
  );
};

/** The standard three-room list 3 → 1 → 4 in rooms #212, #305, #118. */
export const PLATES = ['#212', '#305', '#118'];
export const VALS = ['3', '1', '4'];
export const SIGNS: (string | null)[] = ['#305', '#118', 'null'];
export const stdRooms = (o: Partial<Room> = {}): Room[] => PLATES.map((p, i) => ({plate: p, val: VALS[i], sign: SIGNS[i], ...o}));
export const stdPosts = (o: Partial<Post> = {}, o2: Partial<Post> = {}): Post[] => [
  {label: 'first', px: 0, by: 196, tx: doorCX(0), ...o},
  {label: 'last', px: 118, by: 266, tx: doorCX(2), ...o2},
];
export const stdCards = (o: Partial<RackCard> = {}): RackCard[] => PLATES.map((p, i) => ({slot: i, ward: p, door: i, tether: 1, ...o}));

// ---------------------------------------------------------------- the view strip
/** A row of lilac cells: the view. vals; label to the left or above. */
export const Strip: React.FC<{x: number; y: number; vals: React.ReactNode[]; cell?: number; label?: React.ReactNode; labelAbove?: boolean; op?: number; cellOp?: number[]; c?: string; s?: number; dashed?: boolean; lit?: number}> = ({x, y, vals, cell = 84, label, labelAbove, op = 1, cellOp = [], c = C.violet, s = 36, dashed, lit = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: op}}>
    {label ? <div style={{position: 'absolute', left: labelAbove ? 0 : undefined, right: labelAbove ? undefined : '100%', marginRight: 18, top: labelAbove ? -44 : cell / 2 - 20, ...txt(30, 700, c, true)}}>{label}</div> : null}
    <div style={{display: 'flex', gap: 0, borderRadius: 10, boxShadow: lit ? `0 0 ${24 * lit}px ${rgba(C.gold, 0.85)}` : undefined}}>
      {vals.length === 0 ? <div style={{width: cell * 1.2, height: cell, border: `3px ${dashed ? 'dashed' : 'solid'} ${c}`, borderRadius: 10, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(s, 700, c, true)}}>[ ]</div> : null}
      {vals.map((v, i) => (
        <div key={i} style={{width: cell, height: cell, boxSizing: 'border-box', border: `3px ${dashed ? 'dashed' : 'solid'} ${c}`, marginLeft: i ? -3 : 0, background: rgba(c, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: cellOp[i] ?? 1, borderRadius: i === 0 && vals.length === 1 ? 10 : i === 0 ? '10px 0 0 10px' : i === vals.length - 1 ? '0 10px 10px 0' : 0}}>
          <span style={{...txt(s, 700, C.text, true)}}>{v}</span>
        </div>
      ))}
    </div>
  </div>
);

// ---------------------------------------------------------------- the prover
/** The prover: a slate box with an intake on its left. */
export const ProverBox: React.FC<{x: number; y: number; w?: number; h?: number; op?: number; glow?: number; children?: React.ReactNode}> = ({x, y, w = 260, h = 190, op = 1, glow = 0, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: op}}>
    <div style={{position: 'absolute', left: -26, top: h / 2 - 40, width: 34, height: 80, borderRadius: '10px 0 0 10px', background: '#0b0c10', border: `3px solid ${C.slate}`, borderRight: 'none'}} />
    <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: 'linear-gradient(180deg, #4a5160, #353b47)', border: `3px solid ${C.slate}`, boxShadow: glow ? `0 0 ${30 * glow}px ${rgba(C.green, 0.7)}` : '0 20px 50px rgba(0,0,0,0.55)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 16, textAlign: 'center', ...txt(30, 800, '#e9ecf2'), letterSpacing: 3}}>prover</div>
    {children}
  </div>
);

// ---------------------------------------------------------------- the house rules
export const RULES: {t: React.ReactNode}[] = [
  {t: <>empty: no permits · {mo('first', C.blue)}, {mo('last', C.blue)} null</>},
  {t: <>{mo('first', C.blue)} = ward of {mo('seq[0]', C.teal)}</>},
  {t: <>{mo('last', C.blue)} = ward of {mo('seq[len-1]', C.teal)}</>},
  {t: <>each {mo('next', C.blue)} = ward of the next permit</>},
  {t: <>the last {mo('next', C.blue)} is null</>},
];
/** The house-rules card (the invariant, paraphrased): lit (0..1) per row; caseLit for the two cases; dim per row. */
export const Rules: React.FC<{x: number; y: number; w?: number; op?: number; lit?: number[]; litC?: string; dim?: number[]; s?: number; glow?: string; glowA?: number; title?: boolean; red?: number[]}> = ({x, y, w = 560, op = 1, lit = [], litC = C.gold, dim = [], s = 25, glow, glowA = 0, title = true, red = []}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: op}}>
    <div style={{borderRadius: 16, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2.5px solid ${glow ? glow : rgba(C.violet, 0.75)}`, borderTop: `6px solid ${C.violet}`, padding: '12px 16px 14px', boxShadow: glow ? `0 0 ${30 * glowA}px ${rgba(glow, 0.8)}` : '0 16px 40px rgba(0,0,0,0.45)'}}>
      {title ? <div style={{...txt(26, 800, C.violet), letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8}}>house rules</div> : null}
      {RULES.map((r, i) => (
        <React.Fragment key={i}>
          {i === 1 ? <div style={{...txt(22, 700, C.dim, true), margin: '2px 0 2px 8px'}}>||</div> : null}
          <div style={{...txt(s, 600, red[i] ? C.red : C.text), whiteSpace: 'normal', padding: '3px 10px', borderRadius: 8, marginLeft: i ? 18 : 0, background: rgba(red[i] ? C.red : litC, 0.22 * (lit[i] ?? 0)), borderLeft: `5px solid ${rgba(red[i] ? C.red : litC, lit[i] ?? 0)}`, opacity: 1 - 0.6 * (dim[i] ?? 0)}}>{r.t}</div>
        </React.Fragment>
      ))}
    </div>
  </div>
);

// ---------------------------------------------------------------- small pieces
/** A ring drawn round a region (absolute, frame coords), drawn in by p. */
export const Ring2: React.FC<{x: number; y: number; w: number; h: number; p: number; c?: string; r?: number}> = ({x, y, w, h, p, c = C.violet, r = 12}) => p <= 0 ? null : (
  <svg style={{position: 'absolute', left: x - 6, top: y - 6, overflow: 'visible'}} width={w + 12} height={h + 12}>
    <rect x={3} y={3} width={w + 6} height={h + 6} rx={r} fill="none" stroke={c} strokeWidth={3.5} pathLength={100} strokeDasharray="100 100" strokeDashoffset={100 * (1 - p)} />
  </svg>
);

/** A ℤ badge. */
export const ZBadge: React.FC<{x: number; y: number; p: number; s?: number}> = ({x, y, p, s = 30}) => p <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: s / 2, background: rgba(C.violet, 0.25), border: `2px solid ${C.violet}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${p})`, ...txt(s * 0.66, 800, C.violet)}}>ℤ</div>
);

/** A dotted tracker of numbered steps, the current one gold. */
export const Tracker: React.FC<{x: number; y: number; n?: number; cur: number; op?: number; done?: number}> = ({x, y, n = 3, cur, op = 1, done = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, display: 'flex', gap: 14, alignItems: 'center', opacity: op}}>
    {Array.from({length: n}, (_, i) => (
      <div key={i} style={{width: 46, height: 46, borderRadius: 23, border: `3px solid ${i === cur ? C.gold : i < done ? rgba(C.gold, 0.55) : C.line}`, background: i === cur ? rgba(C.gold, 0.3) : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 800, i === cur ? C.gold : C.dim, true)}}>{i + 1}</div>
    ))}
    <div style={{...txt(24, 700, C.dim), marginLeft: 6}}>change {cur + 1} of {n}</div>
  </div>
);

/** A gold question card (top left, clear of the ring). */
export const QCard: React.FC<{x?: number; y?: number; w?: number; at?: K; children?: React.ReactNode}> = ({x = 100, y = 128, w = 1300, at = 0, children}) => (
  <In at={at} x={x} y={y} w={w} from="left">
    <div style={{borderRadius: 18, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.1), padding: '16px 24px', display: 'flex', gap: 18, alignItems: 'center'}}>
      <div style={{width: 54, height: 54, flex: 'none', borderRadius: 27, background: C.gold, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(38, 900, C.bg)}}>?</div>
      <div style={{...txt(32, 600, C.text), whiteSpace: 'normal'}}>{children}</div>
    </div>
  </In>
);

/** A big gold "?" or a green "==" chip. */
export const QEq: React.FC<{x: number; y: number; ok: number; s?: number}> = ({x, y, ok, s = 44}) => (
  <div style={{position: 'absolute', left: x, top: y, width: s * 1.8, height: s * 1.4, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <span style={{position: 'absolute', ...txt(s * 1.1, 900, C.gold), opacity: 1 - ok, transform: `scale(${1 - 0.4 * ok})`}}>?</span>
    <span style={{position: 'absolute', ...txt(s, 800, C.green, true), opacity: ok, transform: `scale(${0.6 + 0.4 * ok})`}}>==</span>
  </div>
);

export const useKeys = () => useS();
