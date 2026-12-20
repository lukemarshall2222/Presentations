// The coupling and the constructor frames: recurring elements of all four "Say It Once" videos (FP in Lean, Monads).
// Built once in part1 and copied byte for byte into part2, part3 and part4: do not edit per part.
//
// The coupling is two step cards side by side, joined by a small blue junction labelled with the bind (andThen, bind, >>=),
// with a teal type tag under the junction. What happens inside the junction is the monad's bookkeeping, and only that
// changes from monad to monad. One `kind` per monad, each driven by one progress number p (0..1) the scene computes
// from its cues:
//   'drop'   a none or an error frame slides from the left card into the junction and drops straight out of its bottom
//            (the right card never lights); with rest it lands below the tag, otherwise it fades as it falls;
//   'pass'   a some/ok frame slides in, the junction opens it, the value inside goes on into the right card,
//            which lights and (with result) shows its own result frame;
//   'strips' two log strips (one under each card) are joined end to end under the junction; the value passes on alone;
//   'dial'   a counter dial travels from the left card through the junction into the right card, the value beside it;
//   'plain'  the junction is a plain straight join with nothing inside; the value passes through untouched (Id).
// Nothing here reads the frame: every motion is a pure function of the props, so the scene decides the timing.
//
// Geometry: at scale s = 1 the coupling is 930 x 360 px, its top left at (x, y). Use couplingGeom(x, y, s) for where the
// cards, bays, junction, tag and landing row are (never guess). Text never goes below 20 px: fonts are max(20, n * s), so
// a small coupling (s about 0.4) keeps a readable tag and should leave its cards empty (no code).
//
// Constructor frames (Ctor): some / none / ok / error as small lilac frames with a slot for the value: gold slot for a
// value, rose for an error. `open` lifts the frame away and leaves the value, so "the value inside" can be taken out.
// Also exported: Dial (the counter), Strip (a paper log strip), StepCard (one card on its own).
import React, {useId} from 'react';
import {C, MONO, FONT, rgba} from './kit';
import {paintLean} from './lean';

const cl = (v: number) => Math.max(0, Math.min(1, v));
const seg = (p: number, a: number, b: number) => cl((p - a) / (b - a));
const sm = (t: number) => t * t * (3 - 2 * t);
const eo = (t: number) => 1 - Math.pow(1 - t, 3);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// ------------------------------------------------------------------------------------------ constructor frames
export type CtorKind = 'some' | 'none' | 'ok' | 'error' | (string & {});
/** A constructor frame. k is its name (lilac); v the value in its slot (gold), or the message (rose) for error.
    none has no slot. slot overrides the slot colour (e.g. C.slate for a "?"); open (0..1) lifts the frame off the value. */
export const Ctor: React.FC<{k: CtorKind; v?: React.ReactNode; s?: number; slot?: string; open?: number; lit?: number; style?: React.CSSProperties}> =
  ({k, v, s = 28, slot, open = 0, lit = 0, style}) => {
    const err = k === 'error';
    const sc = slot ?? (err ? C.red : C.gold);
    const hasSlot = k !== 'none' && v !== undefined;
    const lift = sm(cl(open));
    return (
      <div style={{position: 'relative', display: 'inline-flex', alignItems: 'center', gap: s * 0.36, whiteSpace: 'nowrap', ...style}}>
        {/* the frame: border and name, which lift away when opened */}
        <div style={{position: 'absolute', inset: 0, borderRadius: s * 0.42, border: `${Math.max(2.5, s * 0.1)}px solid ${C.violet}`,
          background: `linear-gradient(180deg, ${rgba(C.violet, 0.2)}, ${rgba(C.violet, 0.08)})`,
          boxShadow: lit > 0 ? `0 0 ${18 * lit}px ${rgba(C.violet, 0.7 * lit)}` : '0 8px 20px rgba(0,0,0,0.35)',
          opacity: 1 - lift, transform: `translateY(${-lift * s * 1.4}px) scale(${1 + 0.12 * lift})`}} />
        <div style={{position: 'relative', fontFamily: MONO, fontWeight: 700, fontSize: s, lineHeight: 1.15, color: C.violet, overflow: 'hidden',
          maxWidth: hasSlot ? `${(1 - lift) * s * 8}px` : undefined, marginRight: hasSlot ? -lift * s * 0.36 : 0,
          padding: `${s * 0.26}px 0 ${s * 0.26}px ${s * 0.45 * (hasSlot ? 1 - lift : 1)}px`, paddingRight: hasSlot ? 0 : s * 0.45,
          opacity: 1 - lift, transform: `translateY(${-lift * s * 1.4}px)`}}>{k}</div>
        {hasSlot ? (
          <div style={{position: 'relative', margin: `${s * 0.18}px ${s * 0.22}px ${s * 0.18}px 0`, padding: `${s * 0.06}px ${s * 0.34}px`,
            borderRadius: s * 0.28, border: `${Math.max(2, s * 0.08)}px solid ${rgba(sc, 1 - lift * 0.4)}`, background: rgba(sc, 0.12),
            fontFamily: MONO, fontWeight: 700, fontSize: s, lineHeight: 1.15, color: sc}}>{v}</div>
        ) : null}
      </div>
    );
  };

// ------------------------------------------------------------------------------------------ the counter dial
/** A counter dial: a dark face with a gold number in a steel bezel, ticks round the edge, a pointer at the top.
    Drawn centred on (x, y) with radius r. face=false draws the dial without its number (for a wipe between two faces). */
export const Dial: React.FC<{x: number; y: number; r?: number; v?: React.ReactNode; face?: boolean; only?: 'face' | 'body'; lit?: number; style?: React.CSSProperties}> =
  ({x, y, r = 44, v, face = true, only, lit = 0, style}) => {
    const id = useId().replace(/:/g, '');
    const fs = Math.max(20, r * 0.82);
    const body = only !== 'face';
    return (
      <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, ...style}}>
        <svg width={2 * r} height={2 * r} viewBox={`${-r} ${-r} ${2 * r} ${2 * r}`} style={{overflow: 'visible', position: 'absolute', left: 0, top: 0}}>
          <defs>
            <linearGradient id={`bz${id}`} x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#d9dee7" /><stop offset="0.45" stopColor="#8b93a1" /><stop offset="1" stopColor="#4b525e" /></linearGradient>
            <radialGradient id={`fc${id}`} cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#262c38" /><stop offset="1" stopColor="#0c0f15" /></radialGradient>
          </defs>
          {body ? <>
            <circle r={r} fill="#000" opacity={0.35} transform={`translate(${r * 0.06},${r * 0.12})`} />
            {lit > 0 ? <circle r={r + 6} fill="none" stroke={C.gold} strokeWidth={5} opacity={0.6 * lit} /> : null}
            <circle r={r} fill={`url(#bz${id})`} />
            <circle r={r * 0.84} fill={`url(#fc${id})`} stroke="#3a404b" strokeWidth={1.5} />
            {Array.from({length: 24}, (_, i) => {
              const a = (i / 24) * Math.PI * 2, big = i % 6 === 0;
              return <line key={i} x1={Math.sin(a) * r * 0.78} y1={-Math.cos(a) * r * 0.78} x2={Math.sin(a) * r * (big ? 0.64 : 0.71)} y2={-Math.cos(a) * r * (big ? 0.64 : 0.71)} stroke={big ? '#c9ced8' : '#6b7280'} strokeWidth={big ? 2.2 : 1.3} />;
            })}
            <path d={`M0,${-r * 0.97} L${-r * 0.1},${-r * 0.8} L${r * 0.1},${-r * 0.8} Z`} fill={C.red} />
            <ellipse cx={-r * 0.32} cy={-r * 0.5} rx={r * 0.3} ry={r * 0.12} fill="#fff" opacity={0.08} transform={`rotate(-30 ${-r * 0.32} ${-r * 0.5})`} />
          </> : null}
        </svg>
        {face && v !== undefined ? (
          <div style={{position: 'absolute', left: 0, top: 0, width: 2 * r, height: 2 * r, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: MONO, fontWeight: 700, fontSize: fs, color: C.gold, lineHeight: 1}}>{v}</div>
        ) : null}
      </div>
    );
  };

// ------------------------------------------------------------------------------------------ a paper log strip
/** A narrow paper strip, cells left to right (one logged item each), with perforated edges. join (an index) draws a
    tear-off line before that cell. Placed by its top left. */
export const Strip: React.FC<{x: number; y: number; cells: React.ReactNode[]; cw?: number; h?: number; s?: number; join?: number; joinO?: number; o?: number; style?: React.CSSProperties}> =
  ({x, y, cells, cw = 64, h = 50, s = 26, join, joinO = 1, o = 1, style}) => {
    const w = Math.max(cw, cells.length * cw);
    const fs = Math.max(20, s);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, ...style}}>
        <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <rect x={3} y={5} width={w} height={h} rx={3} fill="#000" opacity={0.3} />
          <rect x={0} y={0} width={w} height={h} rx={3} fill="#ece3cc" stroke="#b9ad8f" strokeWidth={1.5} />
          <rect x={0} y={0} width={w} height={h * 0.18} fill="#fff" opacity={0.25} />
          {Array.from({length: Math.floor(w / 12)}, (_, i) => <React.Fragment key={i}><circle cx={6 + i * 12} cy={3} r={1.6} fill="#c8bb9b" /><circle cx={6 + i * 12} cy={h - 3} r={1.6} fill="#c8bb9b" /></React.Fragment>)}
          {cells.map((_, i) => i > 0 && i !== join ? <line key={i} x1={i * cw} y1={9} x2={i * cw} y2={h - 9} stroke="#c8bb9b" strokeWidth={1.2} strokeDasharray="3 4" /> : null)}
          {join !== undefined && join > 0 ? <path d={`M${join * cw},${-4} ${Array.from({length: 6}, (_, i) => `L${join * cw + (i % 2 ? 4 : -4)},${(i + 1) * (h + 8) / 6 - 4}`).join(' ')}`} fill="none" stroke={C.blue} strokeWidth={2.5} opacity={joinO} /> : null}
        </svg>
        {cells.map((c, i) => (
          <div key={i} style={{position: 'absolute', left: i * cw, top: 0, width: cw, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: MONO, fontWeight: 700, fontSize: fs, color: '#2e2a22', whiteSpace: 'nowrap'}}>{c}</div>
        ))}
      </div>
    );
  };

// ------------------------------------------------------------------------------------------ geometry
const B = {CW: 370, CH: 210, G: 190, JY: 132, JW: 128, JH: 84, W: 930, H: 360};
/** Where a coupling drawn at (x, y) with scale s puts things, in frame pixels. */
export const couplingGeom = (x: number, y: number, s = 1) => {
  const k = (v: number) => v * s;
  return {
    s, x, y, w: k(B.W), h: k(B.H),
    left: {x, y, w: k(B.CW), h: k(B.CH)},
    right: {x: x + k(B.CW + B.G), y, w: k(B.CW), h: k(B.CH)},
    jx: x + k(B.CW + B.G / 2), jy: y + k(B.JY), jw: k(B.JW), jh: k(B.JH),
    bayL: [x + k(B.CW / 2), y + k(B.JY)] as [number, number],
    bayR: [x + k(B.CW + B.G + B.CW / 2), y + k(B.JY)] as [number, number],
    labelY: y + k(B.JY - B.JH / 2) - Math.max(20, 30 * s) * 1.6,
    tagY: y + k(B.CH + 14),
    landY: y + k(B.CH + 104),
    stripY: y + k(B.CH + 76),
  };
};

// ------------------------------------------------------------------------------------------ one step card
/** One step card: a panel with a line of code (or any node) at the top and an empty bay below. lit (0..1) lights it. */
export const StepCard: React.FC<{x: number; y: number; w: number; h: number; s?: number; code?: React.ReactNode; lit?: number; litColor?: string; o?: number}> =
  ({x, y, w, h, s = 1, code, lit = 0, litColor = C.blue, o = 1}) => {
    const fs = Math.max(20, 26 * s);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: Math.max(10, 20 * s), opacity: o,
        background: `linear-gradient(180deg, ${lit > 0 ? rgba(litColor, 0.08 + 0.1 * lit) : C.panel2}, ${C.panel})`,
        border: `${Math.max(2, 2.5 * s)}px solid ${lit > 0 ? rgba(litColor, 0.45 + 0.55 * lit) : C.line}`,
        borderTop: `${Math.max(3, 6 * s)}px solid ${lit > 0 ? litColor : rgba(C.slate, 0.7)}`,
        boxShadow: `0 ${16 * s}px ${40 * s}px rgba(0,0,0,0.45)${lit > 0 ? `, 0 0 ${30 * lit}px ${rgba(litColor, 0.35 * lit)}` : ''}`}}>
        {code !== undefined ? (
          <div style={{position: 'absolute', left: 18 * s, right: 18 * s, top: 16 * s, fontFamily: MONO, fontSize: fs, lineHeight: 1.3, whiteSpace: 'pre', color: C.text, overflow: 'visible'}}>
            {typeof code === 'string' ? paintLean(code, 'sc') : code}
          </div>
        ) : (
          <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
            {[0, 1].map(i => <rect key={i} x={20 * s} y={(22 + i * 22) * s} width={(i ? 0.42 : 0.62) * (w - 40 * s)} height={Math.max(3, 8 * s)} rx={4 * s} fill={C.line} />)}
          </svg>
        )}
      </div>
    );
  };

// ------------------------------------------------------------------------------------------ the coupling
export type CouplingKind = 'drop' | 'pass' | 'strips' | 'dial' | 'plain';
export type CouplingProps = {
  x: number; y: number; s?: number;
  /** the bind's name over the junction ('' hides it) */
  label?: string; labelO?: number;
  /** the teal type tag under the junction ('' hides it); tag2 + retag (0..1) flip it to a new tag; extra tags sit beside it */
  tag?: string; tag2?: string; retag?: number; tagO?: number; extra?: {t: string; o?: number}[];
  /** the cards' code lines (a string is painted as Lean); leave out for plain cards with two grey rules */
  left?: React.ReactNode; right?: React.ReactNode;
  leftLit?: number; rightLit?: number;
  kind?: CouplingKind; p?: number;
  /** drop / pass: the frame that starts in the left bay; pass: result is the right card's own result frame */
  frame?: {k: CtorKind; v?: React.ReactNode}; result?: {k: CtorKind; v?: React.ReactNode};
  /** strips / dial / plain: the value passed on (gold); dial: the dial's number; strips: the two strips' cells */
  value?: React.ReactNode; dial?: React.ReactNode; strips?: [React.ReactNode[], React.ReactNode[]];
  /** where the passed value lands in the right card, as an offset (s = 1 px) from the right card's top left (default: its bay) */
  target?: [number, number];
  /** drop: land below the tag (true) or fade while falling (false) */
  rest?: boolean;
  /** show the payload (frame, value, dial) at all; 0 hides it (fade in before p starts) */
  payloadO?: number;
  /** an extra glow on the junction (0..1), on top of the glow its own move gives */
  pulse?: number;
  /** opacity of the two step cards alone (0 leaves a bare junction, its label and tag) */
  cardsO?: number;
  o?: number;
};

export const Coupling: React.FC<CouplingProps> = (props) => {
  const {x, y, s = 1, label = 'andThen', labelO = 1, tag = '', tag2, retag = 0, tagO = 1, extra = [], left, right, leftLit = 0, rightLit = 0,
    kind = 'pass', p: p0 = 0, frame, result, value, dial, strips, target, rest = true, payloadO = 1, pulse = 0, cardsO = 1, o = 1} = props;
  const id = useId().replace(/:/g, '');
  const p = cl(p0);
  const g = couplingGeom(0, 0, s);
  const k = (v: number) => v * s;
  const F = (n: number) => Math.max(20, n * s);
  const JX = g.jx, JY = g.jy, JW = g.jw, JH = g.jh;
  const [lx, ly] = g.bayL, [rx0, ry0] = g.bayR;
  const [rx, ry] = target ? [g.right.x + k(target[0]), g.right.y + k(target[1])] : [rx0, ry0];

  // ---- the move: where the payload is, how open the junction is, how lit the right card is
  let glow = 0, trap = 0, autoRight = 0;
  const pay: React.ReactNode[] = [];
  const at = (px: number, py: number, node: React.ReactNode, key: string, op = 1, extraT = '') => (
    <div key={key} style={{position: 'absolute', left: px, top: py, transform: `translate(-50%, -50%)${extraT}`, opacity: op * payloadO}}>{node}</div>
  );
  const fsz = F(28);
  if (kind === 'drop' && frame) {
    const t1 = sm(seg(p, 0, 0.4)), t3 = seg(p, 0.5, 1);
    trap = sm(seg(p, 0.4, 0.55)) * (1 - seg(p, 0.92, 1));
    glow = Math.sin(Math.PI * seg(p, 0.3, 0.7));
    let px = lerp(lx, JX, t1), py = JY, op = 1, rot = 0;
    if (t3 > 0) {
      if (rest) {
        // falls under gravity to the landing row, then a small bounce
        const fall = Math.min(1, t3 / 0.7), land = g.landY;
        py = fall < 1 ? lerp(JY, land, fall * fall) : land - Math.sin(Math.PI * cl((t3 - 0.7) / 0.3)) * k(16) * (1 - cl((t3 - 0.7) / 0.3));
        rot = fall < 1 ? 6 * fall : 0;
      } else {
        py = lerp(JY, JY + k(260), t3 * t3); op = 1 - t3; rot = 10 * t3;
      }
    }
    pay.push(at(px, py, <Ctor k={frame.k} v={frame.v} s={fsz} />, 'f', op, ` rotate(${rot}deg)`));
  }
  if (kind === 'pass' && frame) {
    const t1 = sm(seg(p, 0, 0.35)), t2 = seg(p, 0.35, 0.55), t3 = sm(seg(p, 0.55, 0.8)), t4 = seg(p, 0.8, 1);
    glow = Math.sin(Math.PI * seg(p, 0.25, 0.65));
    autoRight = eo(t4);
    if (t3 <= 0) pay.push(at(lerp(lx, JX, t1), JY, <Ctor k={frame.k} v={frame.v} s={fsz} open={t2} />, 'f'));
    else {
      const showV = result ? 1 - sm(seg(p, 0.86, 0.96)) : 1;
      pay.push(at(lerp(JX, rx, t3), lerp(JY, ry, t3) - Math.sin(Math.PI * t3) * k(26), <ValChip s={fsz}>{frame.v}</ValChip>, 'v', showV));
      if (result && t4 > 0) pay.push(at(rx, ry, <Ctor k={result.k} v={result.v} s={fsz} lit={1 - t4} />, 'r', sm(seg(p, 0.84, 0.96)), ` scale(${0.85 + 0.15 * eo(t4)})`));
    }
  }
  if (kind === 'plain' || kind === 'strips') {
    const t = sm(seg(p, 0, kind === 'plain' ? 1 : 0.55));
    glow = kind === 'plain' ? 0 : Math.sin(Math.PI * seg(p, 0.1, 0.45));
    if (value !== undefined) pay.push(at(lerp(lx, rx, t), lerp(JY, ry, t), <ValChip s={fsz}>{value}</ValChip>, 'v'));
    if (kind === 'plain') autoRight = sm(seg(p, 0.85, 1));
  }
  if (kind === 'dial') {
    const t = sm(seg(p, 0, 1));
    glow = Math.sin(Math.PI * seg(p, 0.3, 0.7));
    const dx = lerp(lx, rx, t), r = k(46);
    pay.push(<div key="d" style={{position: 'absolute', left: 0, top: 0, opacity: payloadO}}><Dial x={dx - k(40)} y={JY} r={r} v={dial} /></div>);
    if (value !== undefined) pay.push(at(dx + k(52), JY - k(4), <ValChip s={fsz}>{value}</ValChip>, 'v'));
    autoRight = sm(seg(p, 0.85, 1));
  }
  const gl = Math.max(glow, cl(pulse));
  const rLit = Math.max(rightLit, autoRight);

  // ---- strips under the cards, joined end to end under the junction
  let stripEls: React.ReactNode = null;
  if (kind === 'strips' && strips) {
    const cw = k(64) < 44 ? 44 : k(64), sh = Math.max(36, k(50));
    const [a, b] = strips, wa = a.length * cw, wb = b.length * cw;
    const j = sm(seg(p, 0.3, 0.88));
    const ax = lerp(g.left.x + (g.left.w - wa) / 2, JX - wa, j), bx = lerp(g.right.x + (g.right.w - wb) / 2, JX, j);
    const joined = seg(p, 0.88, 1);
    stripEls = joined > 0
      ? <Strip x={JX - wa} y={g.stripY} cells={[...a, ...b]} cw={cw} h={sh} s={F(24)} join={a.length} joinO={joined} />
      : <><Strip x={ax} y={g.stripY} cells={a} cw={cw} h={sh} s={F(24)} /><Strip x={bx} y={g.stripY} cells={b} cw={cw} h={sh} s={F(24)} /></>;
  }

  // ---- the tag (with an optional flip to a new tag)
  const flip = cl(retag);
  const tagShown = flip < 0.5 ? tag : (tag2 ?? tag);
  const rotX = flip < 0.5 ? flip * 180 : (1 - flip) * 180;
  const tagEls = [{t: tagShown, o: tagO, rot: tag2 ? rotX : 0}, ...extra.map(e => ({t: e.t, o: e.o ?? 1, rot: 0}))].filter(t => t.t);

  const plain = kind === 'plain';
  const pipeH = k(18);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: g.w, height: g.h, opacity: o}}>
      {cardsO > 0 ? <StepCard x={g.left.x} y={g.left.y} w={g.left.w} h={g.left.h} s={s} code={left} lit={leftLit} o={cardsO} /> : null}
      {cardsO > 0 ? <StepCard x={g.right.x} y={g.right.y} w={g.right.w} h={g.right.h} s={s} code={right} lit={rLit} litColor={C.blue} o={cardsO} /> : null}
      {/* the junction body: a pipe from card to card, and a housing (none for a plain join) */}
      <svg width={g.w} height={g.h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <defs>
          <linearGradient id={`pp${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4b6c9e" /><stop offset="0.45" stopColor="#2c4469" /><stop offset="1" stopColor="#17253d" /></linearGradient>
          <linearGradient id={`hs${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d2a40" /><stop offset="1" stopColor="#0c121d" /></linearGradient>
        </defs>
        <rect x={g.left.w - k(4)} y={JY - pipeH / 2} width={g.right.x - g.left.w + k(8)} height={pipeH} fill={`url(#pp${id})`} stroke={rgba(C.blue, 0.8)} strokeWidth={Math.max(1.5, 2 * s)} />
        {[g.left.w + k(6), g.right.x - k(6)].map((cx, i) => <rect key={i} x={cx - k(5)} y={JY - pipeH * 0.85} width={k(10)} height={pipeH * 1.7} rx={k(3)} fill="#3e5b88" stroke={rgba(C.blue, 0.9)} strokeWidth={Math.max(1, 1.5 * s)} />)}
        {plain ? <rect x={JX - k(7)} y={JY - pipeH * 0.8} width={k(14)} height={pipeH * 1.6} rx={k(4)} fill="#3e5b88" stroke={C.blue} strokeWidth={Math.max(1.2, 2 * s)} />
          : <>
            {gl > 0 ? <rect x={JX - JW / 2 - k(6)} y={JY - JH / 2 - k(6)} width={JW + k(12)} height={JH + k(12)} rx={k(20)} fill={rgba(C.blue, 0.22 * gl)} /> : null}
            <rect x={JX - JW / 2} y={JY - JH / 2} width={JW} height={JH} rx={k(16)} fill={`url(#hs${id})`} />
          </>}
      </svg>
      {stripEls}
      {pay}
      {/* the housing's rim, over the payload so it reads as inside; the trapdoor in its bottom edge */}
      {plain ? null : (
        <svg width={g.w} height={g.h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <path d={`M${JX - JW / 2 + k(16)},${JY + JH / 2} H${JX - JW / 2 + k(16)} Q${JX - JW / 2},${JY + JH / 2} ${JX - JW / 2},${JY + JH / 2 - k(16)} V${JY - JH / 2 + k(16)} Q${JX - JW / 2},${JY - JH / 2} ${JX - JW / 2 + k(16)},${JY - JH / 2} H${JX + JW / 2 - k(16)} Q${JX + JW / 2},${JY - JH / 2} ${JX + JW / 2},${JY - JH / 2 + k(16)} V${JY + JH / 2 - k(16)} Q${JX + JW / 2},${JY + JH / 2} ${JX + JW / 2 - k(16)},${JY + JH / 2}`}
            fill="none" stroke={gl > 0 ? `rgb(${lerp(106, 200, gl)},${lerp(169, 225, gl)},255)` : C.blue} strokeWidth={Math.max(2.5, 4 * s)} strokeLinejoin="round" />
          <line x1={JX - JW / 2 + k(18)} y1={JY - JH / 2 + k(7)} x2={JX + JW / 2 - k(18)} y2={JY - JH / 2 + k(7)} stroke="#fff" strokeOpacity={0.18} strokeWidth={Math.max(1.5, 2.5 * s)} strokeLinecap="round" />
          {/* trapdoor: the bottom edge's two leaves swing down */}
          {[-1, 1].map(sd => {
            const hx = JX + sd * (JW / 2 - k(16)), len = JW / 2 - k(16), a = trap * 70 * Math.PI / 180;
            return <line key={sd} x1={hx} y1={JY + JH / 2} x2={hx - sd * Math.cos(a) * len} y2={JY + JH / 2 + Math.sin(a) * len} stroke={trap > 0 ? `rgb(${lerp(106, 200, gl)},${lerp(169, 225, gl)},255)` : C.blue} strokeWidth={Math.max(2.5, 4 * s)} strokeLinecap="round" />;
          })}
          {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <circle key={i} cx={JX + a * (JW / 2 - k(12))} cy={JY + b * (JH / 2 - k(12))} r={Math.max(1.5, 3 * s)} fill="#7f9cc8" />)}
        </svg>
      )}
      {label ? <div style={{position: 'absolute', left: JX - k(B.G) / 2 - k(30), width: k(B.G) + k(60), top: g.labelY, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: F(30), color: C.blue, opacity: labelO, whiteSpace: 'nowrap'}}>{label}</div> : null}
      {tagEls.length ? (
        <div style={{position: 'absolute', left: JX - k(400), width: k(800), top: g.tagY, display: 'flex', justifyContent: 'center', gap: k(12)}}>
          {tagEls.map((t, i) => (
            <div key={i} style={{fontFamily: MONO, fontWeight: 700, fontSize: F(26), color: C.teal, background: rgba(C.teal, 0.13), border: `${Math.max(2, 2.5 * s)}px solid ${rgba(C.teal, 0.8)}`,
              borderRadius: Math.max(6, 10 * s), padding: `${F(26) * 0.12}px ${F(26) * 0.45}px`, whiteSpace: 'pre', lineHeight: 1.2, opacity: t.o, transform: t.rot ? `perspective(400px) rotateX(${t.rot}deg)` : undefined}}>{t.t}</div>
          ))}
        </div>
      ) : null}
    </div>
  );
};

/** A gold value chip (the value inside a frame, once taken out). */
const ValChip: React.FC<{s: number; children?: React.ReactNode}> = ({s, children}) => (
  <div style={{display: 'inline-block', fontFamily: MONO, fontWeight: 700, fontSize: s, lineHeight: 1.15, color: C.gold, background: rgba(C.gold, 0.12), border: `${Math.max(2, s * 0.08)}px solid ${rgba(C.gold, 0.75)}`, borderRadius: s * 0.3, padding: `${s * 0.1}px ${s * 0.36}px`, whiteSpace: 'nowrap', boxShadow: '0 6px 16px rgba(0,0,0,0.35)'}}>{children}</div>
);
void FONT;
