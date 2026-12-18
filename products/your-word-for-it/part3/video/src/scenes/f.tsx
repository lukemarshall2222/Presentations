// "Returning closures": the parcel (S0501), two parcels that look alike (S0502, radialProgressivePixelate), boxed with
// bolt tickets (S0503). The close (S0601) is in f2.tsx.
import React from 'react';
import {radialProgressivePixelate} from '@remotion/effects/radial-progressive-pixelate';
import {C, FONT, Svg, H, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage} from '../rustkit';
import {Fx, Illus, Lab, Val} from '../motifs';
import {PAPER, INK, BRASS, BRASS_D, WOOD, WOOD_L, WOOD_D, WOOD_DD, KRAFT, KRAFT_D, KRAFT_L, CLOTH, mono, lerp, smooth, dk, lt, wob, useUid, Tx, Counter, BoltTicket} from '../world';
import {RET_IMPL, RET_OUT, RET_FNPTR, RET_FNPTR_HEAD, HANDLERS, HANDLERS_MSG_TRIM, IMPL_A, IMPL_B, BOX_A, BOX_B, BOX_OUT} from '../code';

// ------------------------------------------------------------------ shared drawings
export type PG = {x: number; y: number; w: number; h: number; dx?: number; dy?: number};
/** A parcel in brown paper, seen from the front and a little above: (x, y) is the front face's top-left corner. */
export const ParcelBody: React.FC<PG & {lines?: string[]; faint?: number; o?: number; red?: number; shadow?: boolean}> = ({x, y, w, h, dx = 36, dy = -30, lines = [], faint = 0.32, o = 1, red = 0, shadow = true}) => (
  <g opacity={o}>
    {shadow ? <ellipse cx={x + w / 2 + dx / 2} cy={y + h + 2} rx={w * 0.56} ry={11} fill="#000" opacity={0.35} /> : null}
    <path d={`M${x},${y} L${x + dx},${y + dy} L${x + w + dx},${y + dy} L${x + w},${y} Z`} fill={KRAFT_L} stroke={KRAFT_D} strokeWidth={2} strokeLinejoin="round" />
    <path d={`M${x + w},${y} L${x + w + dx},${y + dy} L${x + w + dx},${y + h + dy} L${x + w},${y + h} Z`} fill={KRAFT_D} stroke={dk(KRAFT_D, 0.25)} strokeWidth={2} strokeLinejoin="round" />
    {/* the wrapped end: the paper folded in to a point from each corner */}
    <path d={`M${x + w},${y} L${x + w + dx * 0.5},${y + h * 0.5 + dy * 0.5} L${x + w},${y + h} M${x + w + dx},${y + dy} L${x + w + dx * 0.5},${y + h * 0.5 + dy * 0.5} L${x + w + dx},${y + h + dy}`} fill="none" stroke={dk(KRAFT_D, 0.3)} strokeWidth={2} />
    <rect x={x} y={y} width={w} height={h} fill={KRAFT} stroke={red > 0 ? C.red : KRAFT_D} strokeWidth={red > 0 ? 2 + 3 * red : 2} />
    <line x1={x + dx * 0.5} y1={y + dy * 0.5} x2={x + w + dx * 0.5} y2={y + dy * 0.5} stroke={dk(KRAFT_L, 0.2)} strokeWidth={2} />
    <path d={`M${x + w * 0.1},${y + h * 0.12} L${x + w * 0.26},${y + h * 0.34} M${x + w * 0.8},${y + h * 0.86} L${x + w * 0.92},${y + h * 0.62}`} stroke={lt(KRAFT, 0.3)} strokeWidth={2} opacity={0.7} />
    {lines.map((l, i) => <Tx key={i} x={x + w / 2} y={y + 36 + i * 28} s={24} m c={INK} o={faint} w={700}>{l}</Tx>)}
  </g>
);
/** The printed band round a parcel's middle; p unrolls it across the front, then round the side. */
export const ParcelBand: React.FC<PG & {p?: number; t?: string; glow?: number}> = ({x, y, w, h, dx = 36, dy = -30, p = 1, t = 'impl Fn(i32) -> i32', glow = 0}) => {
  const id = useUid();
  if (p <= 0) return null;
  const bh = 46, by = y + h * 0.64 - bh / 2;
  const pf = Math.min(1, p / 0.85), ps = Math.max(0, (p - 0.85) / 0.15);
  return (
    <g>
      <defs><clipPath id={id}><rect x={x - 3} y={by - 6} width={(w + 6) * pf} height={bh + 12} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <rect x={x} y={by} width={w} height={bh} fill={PAPER} stroke={glow > 0 ? C.teal : dk(PAPER, 0.35)} strokeWidth={2 + 3 * glow} />
        <Tx x={x + w / 2} y={by + 31} s={24} m c={INK} w={800}>{t}</Tx>
      </g>
      {ps > 0 ? <path d={`M${x + w},${by} L${x + w + dx * ps},${by + dy * ps} L${x + w + dx * ps},${by + bh + dy * ps} L${x + w},${by + bh} Z`} fill={dk(PAPER, 0.2)} stroke={dk(PAPER, 0.4)} strokeWidth={1.5} /> : null}
    </g>
  );
};
/** The cloth bundle a capturing closure carries (as in the toon scene): by is where it sits. */
export const Bundle: React.FC<{cx: number; by: number; r?: number; red?: number}> = ({cx, by, r = 32, red = 0}) => {
  const st = red > 0 ? C.red : '#1b1b1b', sw = red > 0 ? 4.5 : 3;
  const cy = by - r * 0.82;
  return (
    <g>
      <path d={`M${cx - 9},${cy - r * 0.74} L${cx - 24},${cy - r * 1.5} L${cx - 1},${cy - r * 0.96} Z M${cx + 9},${cy - r * 0.74} L${cx + 24},${cy - r * 1.5} L${cx + 1},${cy - r * 0.96} Z`} fill={CLOTH[0]} stroke={st} strokeWidth={sw - 0.5} strokeLinejoin="round" />
      <ellipse cx={cx} cy={cy} rx={r * 1.1} ry={r * 0.82} fill={CLOTH[0]} stroke={st} strokeWidth={sw} />
      <ellipse cx={cx - r * 0.38} cy={cy - r * 0.3} rx={r * 0.34} ry={r * 0.18} fill={lt(CLOTH[0], 0.45)} opacity={0.75} />
      <rect x={cx - 11} y={cy - r * 0.92} width={22} height={11} rx={4} fill={dk(CLOTH[0], 0.3)} stroke={st} strokeWidth={2} />
    </g>
  );
};
const qp = (t: number, a: [number, number], c: [number, number], b: [number, number]) => { const u = 1 - t; return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]; };
/** A value token flying along a curve, shrinking as it goes into something. */
const Fly: React.FC<{p: number; a: [number, number]; c: [number, number]; b: [number, number]; t: string; into?: boolean; s?: number}> = ({p, a, c, b, t, into = true, s = 30}) => {
  if (p <= 0 || (into && p >= 1)) return null;
  const [x, y] = qp(smooth(p), a, c, b);
  const sc = into ? lerp(1, 0.45, Math.max(0, (p - 0.6) / 0.4)) : 1;
  const o = into ? 1 - Math.max(0, (p - 0.8) / 0.2) : Math.min(1, p * 4);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: o}}><Val t={t} s={s} /></div>;
};

// ------------------------------------------------------------------ S0501 Returning a closure
const TB = {x0: 990, x1: 1860, back: 520, front: 580};
const PA = {x: 1050, y: 360, w: 380, h: 190, dx: 40, dy: -34};
const SLX = 1712, SLY = 552;                          // the fn slot on the table, and its slit's line
const SP = {w: 130, h: 84, dx: 18, dy: -16};          // the small parcels offered to it
export const S0501: React.FC = () => {
  const S = useS();
  const inA = S.ease('tricky', 18);
  const band = S.on('impl', 6) ? smooth(S.lin('impl', 26, 6)) : 0;
  const five = S.on('five') ? S.lin('five', 22) : 0;
  const six = S.on('six') ? smooth(S.lin('six', 16)) : 0;
  const sixGone = S.ease('ptr', 10);
  const slot = S.ease('ptr', 12);
  // the plain small parcel drops straight through; the one with the bundle stops on the slit
  const fall = (cue: string, stopBottom: number) => {
    const k = S.f - S.at(cue);
    const y0 = 360, g = 0.9;
    const yb = k < 0 ? y0 : Math.min(stopBottom, y0 + g * k * k);
    const hit = y0 + g * k * k >= stopBottom;
    const tHit = Math.sqrt((stopBottom - y0) / g);
    return {yb: hit ? stopBottom - Math.abs(wob(S.f, S.at(cue) + Math.ceil(tHit), 10, 0.8, 0.3)) : yb, hit, o: interpolate(k, [0, 5], [0, 1], CL)};
  };
  const p0 = fall('nothing', SLY + SP.h + 30);
  const BUN_R = 30, bundleDrop = SP.h - SP.dy / 2 + 1;   // from the parcel's front bottom to where the bundle sits
  const p1 = fall('init', SLY + bundleDrop);
  const sx = SLX - SP.w / 2 - SP.dx / 2;
  const cid = useUid();
  return (<>
    <H at="tricky" color={C.teal}>Returning a closure</H>
    <Svg>
      <defs><clipPath id={cid}><rect x={1500} y={180} width={360} height={SLY - 180} /></clipPath></defs>
      {/* the cutting table */}
      <g opacity={S.ease('tricky', 12)}>
        <rect x={1034} y={604} width={28} height={60} fill={WOOD_D} /><rect x={1790} y={604} width={28} height={60} fill={WOOD_D} />
        <path d={`M${TB.x0 + 22},${TB.back} L${TB.x1},${TB.back} L${TB.x1},${TB.front} L${TB.x0},${TB.front} Z`} fill={WOOD_L} />
        {[0, 1, 2].map(i => <path key={i} d={`M${TB.x0 + 30},${TB.back + 14 + i * 18} C1300,${TB.back + 10 + i * 18} 1500,${TB.back + 20 + i * 18} ${TB.x1},${TB.back + 14 + i * 18}`} stroke={WOOD} strokeOpacity={0.45} strokeWidth={2} fill="none" />)}
        <rect x={TB.x0} y={TB.front} width={TB.x1 - TB.x0} height={24} fill={WOOD} />
        <rect x={TB.x0} y={TB.front} width={TB.x1 - TB.x0} height={4} fill={lt(WOOD_L, 0.25)} />
      </g>
      {/* the parcel, off the cutting table, and its band */}
      <g opacity={inA} transform={`translate(${(inA - 1) * 60},0)`}>
        <ParcelBody {...PA} />
        <ParcelBand {...PA} p={band} />
      </g>
      {/* the fn slot */}
      {slot > 0 ? <g opacity={slot}>
        <path d={`M${SLX - 106},${SLY - 14} L${SLX + 114},${SLY - 14} L${SLX + 102},${SLY + 14} L${SLX - 118},${SLY + 14} Z`} fill={BRASS} stroke={BRASS_D} strokeWidth={2.5} />
        <path d={`M${SLX - 72},${SLY - 4} L${SLX + 78},${SLY - 4} L${SLX + 74},${SLY + 4} L${SLX - 76},${SLY + 4} Z`} fill="#120f0c" />
      </g> : null}
      {/* parcels offered to it, cut off at the slit */}
      <g clipPath={`url(#${cid})`}>
        {S.on('nothing') ? <g opacity={p0.o}><ParcelBody x={sx} y={p0.yb - SP.h} {...SP} shadow={false} /></g> : null}
        {S.on('init') ? <g opacity={p1.o}><ParcelBody x={sx} y={p1.yb - SP.h} {...SP} shadow={false} /></g> : null}
      </g>
      {S.on('init') ? <g opacity={p1.o}><Bundle cx={sx + SP.w / 2 + SP.dx / 2} by={p1.yb - SP.h + SP.dy / 2 + 1} r={BUN_R} red={p1.hit ? 1 : 0} /></g> : null}
    </Svg>
    {slot > 0 ? <div style={{position: 'absolute', left: SLX - 4, top: 604, transform: 'translate(-50%, -50%)', opacity: slot, padding: '4px 16px', borderRadius: 8, background: `linear-gradient(${BRASS}, ${BRASS_D})`, border: '2px solid #1b1b1b', fontFamily: mono, fontSize: 24, fontWeight: 700, color: INK, whiteSpace: 'pre'}}>fn(i32) -&gt; i32</div> : null}
    {/* 5 in, 6 out */}
    <Fly p={five} a={[960, 330]} c={[1100, 240]} b={[1250, 345]} t="5" />
    {six > 0 && sixGone < 1 ? <div style={{position: 'absolute', left: lerp(1452, 1530, six), top: lerp(440, 498, six), transform: `translate(-50%, -50%) scale(${lerp(0.5, 1, six)})`, opacity: Math.min(1, six * 3) * (1 - sixGone)}}><Val t="6" s={30} /></div> : null}
    <Lab x={1000} y={214} s={26} c={C.text} o={S.ease('own', 12) * (1 - S.ease('ptr', 10))}>each closure has its own type, one you can't write down</Lab>
    <Lab x={1000} y={214} s={26} c={C.text} o={S.ease('nothing', 12)}>a <span style={{fontFamily: mono, color: C.gold}}>fn</span> return type: only for a closure that captures nothing</Lab>
    {/* the code */}
    {S.on('impl') ? <RustCard code={RET_IMPL} x={100} y={262} s={28} at="impl" hl={[{line: 0, at: 'impl', d: 6, from: RET_IMPL.indexOf('impl'), to: RET_IMPL.indexOf('impl') + 'impl Fn(i32) -> i32'.length, color: C.teal}]} /> : null}
    <Lab x={100} y={452} s={24} c={C.dim} o={S.ease('some', 12)}>some type that works as a closure from i32 to i32<span style={{opacity: S.ease('without', 10)}}>, left unnamed</span></Lab>
    <Illus x={100} y={494} t="for example" o={S.ease('five', 10)} />
    {S.on('five') ? <TerminalCard x={100} y={536} s={26} at="five" lines={[{t: RET_OUT, at: 'six'}]} /> : null}
    {S.on('init') ? <RustCard code={RET_FNPTR} x={100} y={724} s={22} at="init" border={C.red} /> : null}
    {S.on('init', 16) ? <CompilerMessage text={RET_FNPTR_HEAD} x={100} y={880} s={22} at="init" d={16} /> : null}
    <Illus x={1000} y={728} t="for example" o={S.ease('init', 10)} />
  </>);
};

// ------------------------------------------------------------------ S0502 Each closure its own type
const QA = {x: 1030, y: 230, w: 320, h: 180, dx: 36, dy: -30};
const QB = {x: 1436, y: 242, w: 370, h: 168, dx: 36, dy: -30};
const MOULD = {x: 1012, y: 440, w: 820, h: 240};
const slotAt = (i: number) => ({x: MOULD.x + 30 + i * 400, y: MOULD.y + 12 - QA.dy});   // where parcel A's front sits in a mould
/** A parcel whose contents pixelate from the rim inward (radialProgressivePixelate), its band kept clear on top. */
const Opaque: React.FC<{g: PG; lines: string[]; p: number; red?: number; glow?: number}> = ({g, lines, p, red = 0, glow = 0}) => {
  const dx = g.dx ?? 36, dy = g.dy ?? -30, pad = 14;
  const fw = g.w + dx + 2 * pad, fh = g.h - dy + 2 * pad + 14;
  const local = {...g, x: pad, y: pad - dy};
  return (<>
    <Fx x={g.x - pad} y={g.y + dy - pad} w={fw} h={fh} effects={[radialProgressivePixelate({center: [0.5, 0.52], width: 1.15, height: 1.15, start: lerp(1, 0.08, p), startBlockSize: 1, endBlockSize: lerp(1, 26, p)})]}>
      <svg width={fw} height={fh} style={{position: 'absolute', left: 0, top: 0}}><ParcelBody {...local} lines={lines} red={red} /></svg>
    </Fx>
    <Svg><ParcelBand {...g} glow={glow} /></Svg>
  </>);
};
export const S0502: React.FC = () => {
  const S = useS();
  const inP = S.ease('two', 16);
  const px = S.on('opaque') ? smooth(S.lin('opaque', 64)) : 0;
  const glow = (S.on('same') && !S.on('err') ? S.ease('same', 8) : 0) + (S.on('alike') && !S.on('arent') ? S.ease('alike', 8) : 0);
  // "They aren't the same type": the moulds, A drops into the first, B won't go into the second
  const mould = S.ease('arent', 10);
  const ma = S.on('arent', 2) ? smooth(S.lin('arent', 14, 2)) : 0;
  const mb = S.on('arent', 8) ? smooth(S.lin('arent', 14, 8)) : 0;
  const s0 = slotAt(0), s1 = slotAt(1);
  const bStop = {x: s1.x + (356 - (QB.w + QB.dx)) / 2, y: s1.y - 26};
  const shake = S.on('arent', 22) ? wob(S.f, S.at('arent', 22), 7, 0.9, 0.22) : 0;
  const A = {...QA, x: lerp(QA.x, s0.x, ma), y: lerp(QA.y, s0.y, ma)};
  const B = {...QB, x: lerp(QB.x, bStop.x, mb) + shake, y: lerp(QB.y, bStop.y, mb)};
  const bRed = S.on('arent', 22) ? S.ease('arent', 6, 22) : 0;
  const mouldPath = (sx: number, sy: number) => `M${sx},${sy} L${sx + QA.dx},${sy + QA.dy} L${sx + QA.w + QA.dx},${sy + QA.dy} L${sx + QA.w + QA.dx},${sy + QA.h + QA.dy} L${sx + QA.w},${sy + QA.h} L${sx},${sy + QA.h} Z`;
  return (<>
    <H at="two" color={C.teal}>Each closure its own type</H>
    <Svg>
      {/* the cutting table, seen from above, under the parcels */}
      <g opacity={inP}>
        <path d="M1015,372 L1860,372 L1860,690 L1000,690 Z" fill={WOOD_L} />
        {[0, 1, 2, 3, 4, 5].map(i => <path key={i} d={`M1008,${394 + i * 50} C1300,${388 + i * 50} 1560,${402 + i * 50} 1860,${394 + i * 50}`} stroke={WOOD} strokeOpacity={0.4} strokeWidth={2} fill="none" />)}
        <rect x={1000} y={690} width={860} height={20} fill={WOOD} />
      </g>
      {/* the vector's slots: moulds of the first parcel's exact shape */}
      {mould > 0 ? <g opacity={mould}>
        <rect x={MOULD.x} y={MOULD.y} width={MOULD.w} height={MOULD.h} rx={10} fill={WOOD_D} stroke={WOOD_DD} strokeWidth={3} />
        {[s0, s1].map((s, i) => <path key={i} d={mouldPath(s.x, s.y)} fill={WOOD_DD} stroke={lt(WOOD_D, 0.25)} strokeWidth={3} strokeDasharray="10 7" />)}
      </g> : null}
    </Svg>
    <div style={{position: 'absolute', inset: 0, opacity: inP}}>
      <Opaque g={A} lines={['|x| x + 1']} p={px} glow={glow} />
      <Opaque g={B} lines={['move |x| x + init', 'init = 123']} p={px} glow={glow} red={bRed} />
    </div>
    <RustCard code={HANDLERS} x={100} y={262} s={26} at="two" />
    {S.on('both') && !S.on('err', 10) ? <RustCard code={IMPL_A} x={100} y={486} s={22} at="both" out="err" hl={[{line: 0, at: 'ret', from: IMPL_A.indexOf('impl'), to: IMPL_A.indexOf('impl') + 'impl Fn(i32) -> i32'.length, color: C.teal}]} /> : null}
    {S.on('both', 8) && !S.on('err', 10) ? <RustCard code={IMPL_B} x={100} y={732} s={22} at="both" d={8} out="err" hl={[{line: 0, at: 'ret', from: IMPL_B.indexOf('impl'), to: IMPL_B.indexOf('impl') + 'impl Fn(i32) -> i32'.length, color: C.teal}]} /> : null}
    <Lab x={100} y={642} s={26} c={C.teal} o={S.on('err') ? 1 - S.ease('err', 8) : S.ease('same', 10)}>same signature</Lab>
    {S.on('err', 4) ? <CompilerMessage text={HANDLERS_MSG_TRIM} x={100} y={724} s={22} at="err" d={4} stagger={8} /> : null}
    <Illus x={100} y={908} t="output trimmed" o={S.ease('err', 10, 10)} />
    <Lab x={100} y={490} s={26} c={C.text} o={S.ease('opaque', 12)}>an opaque type: its details are hidden</Lab>
    <Lab x={100} y={534} s={26} c={C.text} o={S.ease('sep', 12)}>a separate one for each function that returns it</Lab>
  </>);
};

// ------------------------------------------------------------------ S0503 Behind a pointer again
const CR = {w: 340, h: 170, dx: 36, dy: -30};
const CR_Y = 390;                                         // crates' front top (front bottom on the counter at 560)
const BAY = [1050, 1458];
const Crate: React.FC<{x: number; part: 'back' | 'front'; lid?: number}> = ({x, part, lid = 0}) => {
  const y = CR_Y, {w, h, dx, dy} = CR;
  if (part === 'back') return (
    <g>
      <ellipse cx={x + w / 2 + dx / 2} cy={y + h + 2} rx={w * 0.56} ry={11} fill="#000" opacity={0.35} />
      <path d={`M${x},${y} L${x + dx},${y + dy} L${x + w + dx},${y + dy} L${x + w},${y} Z`} fill={WOOD_DD} stroke={WOOD_D} strokeWidth={2} />
      <path d={`M${x + dx},${y + dy} L${x + w + dx},${y + dy} L${x + w + dx},${y + dy + 16} L${x + dx},${y + dy + 16} Z`} fill={WOOD} />
    </g>
  );
  return (
    <g>
      <path d={`M${x + w},${y} L${x + w + dx},${y + dy} L${x + w + dx},${y + h + dy} L${x + w},${y + h} Z`} fill={WOOD_D} stroke={WOOD_DD} strokeWidth={2} />
      <rect x={x} y={y} width={w} height={h} fill={WOOD} stroke={WOOD_DD} strokeWidth={2} />
      {[1, 2].map(i => <line key={i} x1={x} y1={y + (h * i) / 3} x2={x + w} y2={y + (h * i) / 3} stroke={WOOD_DD} strokeWidth={2.5} />)}
      {[0, 1].map(i => <rect key={i} x={x + (i ? w - 22 : 6)} y={y + 4} width={16} height={h - 8} fill={WOOD_L} opacity={0.55} />)}
      {/* the lid, slid on from the back */}
      {lid > 0 ? <path d={`M${x},${y} L${x + dx},${y + dy} L${x + dx + w * lid},${y + dy} L${x + w * lid},${y} Z`} fill={WOOD_L} stroke={WOOD_DD} strokeWidth={2} /> : null}
    </g>
  );
};
export const S0503: React.FC = () => {
  const S = useS();
  const inP = S.ease('fix', 12);
  // parcels lift, crates arrive under them, parcels go in
  const lift = S.on('box', 10) ? smooth(S.lin('box', 14, 10)) * (1 - (S.on('box', 34) ? smooth(S.lin('box', 16, 34)) : 0)) : 0;
  const sink = S.on('box', 34) ? smooth(S.lin('box', 16, 34)) : 0;
  const crateIn = S.ease('box', 14, 16);
  const lid = S.on('box', 54) ? smooth(S.lin('box', 18, 54)) : 0;
  const tick = S.on('same') ? smooth(S.lin('same', 16)) : 0;
  // into the vector: crate 2 first, then crate 1
  const slide = (i: number) => S.on('share', i ? 4 : 10) ? smooth(S.lin('share', 32, i ? 4 : 10)) : 0;
  const cx = (i: number) => lerp([130, 560][i], BAY[i], slide(i));
  const rack = S.ease('share', 10);
  const pA = {x: 150, w: 300, h: 140}, pB = {x: 565, w: 330, h: 128};
  const parcelY = (h: number) => 560 - h - 2 - lift * 150 + sink * 40;
  const ptrGlow = S.on('ptr') && !S.on('share') ? S.ease('ptr', 8) : 0;
  const five = (i: number) => S.on('call', i * 22) ? S.lin('call', 22, i * 22) : 0;
  return (<>
    <H at="fix" color={C.teal}>Behind a pointer again</H>
    <Svg>
      <Counter x0={60} x1={1860} y={540} depth={50} apron={26} />
      {/* the vector: two equal bays */}
      {rack > 0 ? <g opacity={rack}>
        <rect x={1030} y={318} width={810} height={226} rx={8} fill={WOOD_DD} />
        {[1030, 1430, 1828].map(x => <rect key={x} x={x} y={314} width={12} height={234} fill={WOOD_L} stroke={WOOD_D} strokeWidth={2} />)}
        <rect x={1024} y={306} width={822} height={14} rx={4} fill={WOOD_L} stroke={WOOD_D} strokeWidth={2} />
      </g> : null}
      {[0, 1].map(i => crateIn > 0 ? <g key={'b' + i} opacity={crateIn} transform={`translate(${cx(i) - [130, 560][i]},${(1 - crateIn) * 40})`}><Crate x={[130, 560][i]} part="back" /></g> : null)}
      {/* the parcels, until the lids go on */}
      {lid < 1 ? <g opacity={inP}>
        {[pA, pB].map((p, i) => { const g = {x: p.x + cx(i) - [130, 560][i], y: parcelY(p.h), w: p.w, h: p.h, dx: 30, dy: -24}; return <g key={i}><ParcelBody {...g} shadow={crateIn <= 0} /><ParcelBand {...g} /></g>; })}
      </g> : null}
      {[0, 1].map(i => crateIn > 0 ? <g key={'f' + i} opacity={crateIn} transform={`translate(${cx(i) - [130, 560][i]},${(1 - crateIn) * 40})`}><Crate x={[130, 560][i]} part="front" lid={lid} /></g> : null)}
    </Svg>
    {/* the bolt tickets: where, and its methods */}
    {[0, 1].map(i => tick > 0 ? <div key={i} style={{position: 'absolute', left: cx(i) + 0, top: CR_Y + 32 - (1 - tick) * 30, width: 400, height: 130, transform: 'scale(0.85)', transformOrigin: '0 0', opacity: tick}}>
      <BoltTicket x={0} y={0} w={400} h={130} flip={1} style={{boxShadow: ptrGlow > 0 ? `0 0 0 ${5 * ptrGlow}px ${C.teal}` : undefined, borderRadius: 10}} />
    </div> : null)}
    {[0, 1].map(i => <Fly key={i} p={five(i)} a={[BAY[i] + 190, 210]} c={[BAY[i] + 230, 230]} b={[BAY[i] + 188, CR_Y - 14]} t="5" />)}
    <Lab x={100} y={214} s={26} c={C.text} o={S.ease('same', 12)}>one type for every closure in a box like this</Lab>
    <Lab x={100} y={256} s={26} c={C.dim} o={S.ease('ptr', 12)}>a pointer to some closure from i32 to i32</Lab>
    {S.on('box') ? <RustCard code={BOX_A} x={100} y={640} s={22} at="box" hl={[{line: 0, at: 'box', d: 16, from: BOX_A.indexOf('Box'), to: BOX_A.indexOf('Box') + 'Box<dyn Fn(i32) -> i32>'.length, color: C.teal}]} /> : null}
    {S.on('box', 8) ? <RustCard code={BOX_B} x={100} y={796} s={22} at="box" d={8} hl={[{line: 0, at: 'box', d: 22, from: BOX_B.indexOf('Box'), to: BOX_B.indexOf('Box') + 'Box<dyn Fn(i32) -> i32>'.length, color: C.teal}]} /> : null}
    {S.on('call') ? <TerminalCard x={1240} y={640} s={26} at="call" lines={BOX_OUT.split('\n').map((t, i) => ({t, at: i ? 'big' : 'six'}))} /> : null}
  </>);
};
