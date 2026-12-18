// "Refutable or irrefutable": might fail / can't fail, who takes which, and the refutable let (a pause).
import React from 'react';
import {contrast} from '@remotion/effects/contrast';
import {C, FONT, H, useS, rgba} from '../kit';
import {RustCard, CompilerMessage, rustGeom, msgGeom, paintRust} from '../rustkit';
import {Fx, Illus, Lab, Badge, Question, useGapDim, useAfterGap} from '../motifs';
import {Template, Tile, tplGeom, sockAt, seat, Part, PLATE_H, TAG_H} from '../template';
import {lerp, cl01, smooth, mono, Ln, PAPER, PAPER2, INK, INK2, LEATHER} from '../world';
import {LET_X5, IF_LET_A_VALUE, E0005_FOR, W_IF_LET, W_IF_LET_NOTE, REFUTABLE_LET, E0005_LET} from '../code';

/** A pattern as a chip: white (can't fail) or black (might fail), or any colours given. */
const Chip: React.FC<{x: number; y: number; t: string; white?: boolean; s?: number; o?: number; bg?: string; fg?: string; glow?: number; style?: React.CSSProperties}> = ({x, y, t, white, s = 26, o = 1, bg, fg, glow = 0, style}) => (
  <div style={{position: 'absolute', left: x, top: y, height: s * 1.5 + 12, lineHeight: `${s * 1.5 + 12}px`, padding: '0 16px', borderRadius: 10, fontFamily: mono, fontSize: s, fontWeight: 700, whiteSpace: 'pre', opacity: o,
    background: bg ?? (white ? '#f1efe9' : '#0b0c0f'), color: fg ?? (white ? '#16181d' : '#eceae4'), border: `2px solid ${white ? '#ffffff' : '#3a404d'}`,
    boxShadow: `0 8px 18px rgba(0,0,0,0.45), 0 0 ${18 * glow}px ${rgba(C.gold, 0.9 * glow)}`, ...style}}>{t}</div>
);
const chipW = (t: string, s = 26) => t.length * s * 0.6 + 32 + 4;

// ------------------------------------------------------------------ S0301 might fail, can't fail
const ROW = [
  {t: 'x', light: true}, {t: '(x, y, z)', light: true}, {t: 'Some(color)', light: false},
  {t: 'Ok(value)', light: false}, {t: '(index, value)', light: true}, {t: '&(x, y)', light: true},
];
/** A pencil, its point at (0, 0), lying up and to the right. */
const Pencil: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(-38)`} opacity={o}>
    <ellipse cx={90} cy={26} rx={110} ry={9} fill="#000" opacity={0.18} />
    <path d="M0,0 L30,-9 L30,9 Z" fill="#e7c08a" />
    <path d="M0,0 L10,-3 L10,3 Z" fill="#3a3a3a" />
    <rect x={30} y={-10} width={150} height={20} fill="#f2c13d" />
    <rect x={30} y={-10} width={150} height={6} fill="#f8d974" />
    <rect x={30} y={4} width={150} height={6} fill="#d9a62a" />
    <rect x={180} y={-10} width={18} height={20} fill="#b9bec6" />
    <rect x={198} y={-10} width={22} height={20} rx={5} fill="#e98c8c" />
  </g>
);
export const S0301: React.FC = () => {
  const S = useS();
  // the row of chips: never quite the same grey; contrast pushes them apart
  const amt = 1 + 2 * S.ease('irr', 24) + 22 * S.ease('might', 36);
  const CS = 32, gap = 26;
  const widths = ROW.map(r => chipW(r.t, CS));
  const total = widths.reduce((a, b) => a + b, 0) + gap * (ROW.length - 1);
  const RX0 = Math.round((1920 - total) / 2), RY = 800, FXW = total + 40, FXH = 120;
  let cx = 20;
  const chips = ROW.map((r, i) => { const x = cx; cx += widths[i] + gap; return {...r, x}; });
  const xPulse = S.on('letx') ? Math.sin(Math.PI * cl01((S.f - S.at('letx', 8)) / 24)) : 0;
  // the scorebook
  const BX = 1180, BY = 236, BW = 620, BH = 470, COLB = BX + 40, COLW = BX + 330, RH = 60, R0 = BY + 92;
  const ROWS = 6, NEW = 4;
  const cellB = {x: COLB + 135, y: R0 + NEW * RH + RH / 2}, cellW = {x: COLW + 135, y: R0 + NEW * RH + RH / 2};
  const t0 = S.at('takes'), w0 = S.at('wrong');
  const bx = S.f < w0 ? lerp(BX + BW + 40, cellB.x - 60, smooth((S.f - t0) / 24)) : lerp(cellB.x - 60, cellW.x - 60, smooth((S.f - w0) / 18));
  const ballO = S.lin('takes', 6) * (1 - S.lin('wrong', 12, 64));
  const roll = (bx - (BX + BW + 40)) / 16;
  // the pencil: tick in the ball column, then hover over the wicket column and lift without writing
  const tick = cl01((S.f - t0 - 34) / 12);
  const tickPts: [number, number][] = [[cellB.x - 14, cellB.y + 2], [cellB.x - 2, cellB.y + 14], [cellB.x + 22, cellB.y - 16]];
  const along = (p: number): [number, number] => { const a = tickPts[0], b = tickPts[1], c = tickPts[2]; return p < 0.35 ? [lerp(a[0], b[0], p / 0.35), lerp(a[1], b[1], p / 0.35)] : [lerp(b[0], c[0], (p - 0.35) / 0.65), lerp(b[1], c[1], (p - 0.35) / 0.65)]; };
  let px = cellB.x + 60, py = cellB.y - 120;
  const pin = S.ease('takes', 14, 20);
  if (S.f < t0 + 34) { px = lerp(cellB.x + 90, tickPts[0][0], pin); py = lerp(cellB.y - 150, tickPts[0][1], pin); }
  else if (S.f < t0 + 46) { [px, py] = along(tick); }
  else if (S.f < w0) { const u = smooth((S.f - t0 - 46) / 14); px = lerp(tickPts[2][0], tickPts[2][0] + 20, u); py = lerp(tickPts[2][1], tickPts[2][1] - 70, u); }
  else {
    const mv = smooth((S.f - w0) / 18), dip = Math.sin(Math.PI * cl01((S.f - w0 - 20) / 22)), lift = smooth((S.f - w0 - 46) / 18);
    px = lerp(tickPts[2][0] + 20, cellW.x - 4, mv); py = lerp(tickPts[2][1] - 70, cellW.y - 50, mv) + 26 * dip - 120 * lift;
  }
  const pencilO = S.lin('takes', 10, 16) * (1 - S.lin('wrong', 12, 62));
  const tickLen = 70;
  return (<>
    <H at="name">Might fail, can't fail</H>
    {/* the two words, each with the colour its chips end up */}
    {S.on('irr') ? <div style={{position: 'absolute', left: 110, top: 212, display: 'flex', alignItems: 'center', gap: 14, fontFamily: FONT, fontSize: 34, fontWeight: 700, opacity: S.ease('irr', 12)}}>
      <span style={{background: '#f1efe9', color: '#16181d', padding: '2px 16px', borderRadius: 10}}>irrefutable</span><span style={{color: C.text}}>matches every possible value</span>
    </div> : null}
    {S.on('letx') ? <Ln x={140} y={276} t={LET_X5} s={32} o={S.ease('letx', 10)} /> : null}
    {S.on('letx') ? <div style={{position: 'absolute', left: 140 + 4 * 19.2 - 5, top: 276 + 2, width: 19.2 + 10, height: 40, border: `2.5px solid ${C.gold}`, borderRadius: 7, opacity: S.ease('letx', 10, 6)}} /> : null}
    {S.on('might') ? <div style={{position: 'absolute', left: 110, top: 392, display: 'flex', alignItems: 'center', gap: 14, fontFamily: FONT, fontSize: 34, fontWeight: 700, opacity: S.ease('might', 12)}}>
      <span style={{background: '#0b0c0f', color: '#eceae4', padding: '0px 16px', borderRadius: 10, border: '2px solid #3a404d'}}>refutable</span><span style={{color: C.text}}>may fail to match</span>
    </div> : null}
    {S.on('somex') ? <Ln x={140} y={456} t={IF_LET_A_VALUE} s={32} o={S.ease('somex', 10)} /> : null}
    {S.on('somex') ? <div style={{position: 'absolute', left: 140 + 7 * 19.2 - 5, top: 456 + 2, width: 7 * 19.2 + 10, height: 40, border: `2.5px solid ${C.gold}`, borderRadius: 7, opacity: S.ease('somex', 10, 6)}} /> : null}
    {S.on('somex') ? <Illus x={140 + 24 * 19.2 + 24} y={462} t="for example" o={S.lin('somex', 10, 6)} /> : null}
    {/* the row, under contrast */}
    <div style={{position: 'absolute', inset: 0, opacity: S.ease('name', 14)}}>
      <Fx x={RX0 - 20} y={RY - 30} w={FXW} h={FXH} effects={[contrast({amount: amt})]}>
        {chips.map((c, i) => <Chip key={i} x={c.x} y={30} t={c.t} s={CS} white bg={c.light ? '#8e9196' : '#6a6d72'} fg={c.light ? '#5a5f68' : '#a9aeb8'} style={{border: 'none', boxShadow: 'none'}} />)}
      </Fx>
      {/* the x chip answers "let x" (outside the effect, a ring only) */}
      {xPulse > 0 ? <div style={{position: 'absolute', left: RX0 - 20 + chips[0].x - 6, top: RY - 6, width: widths[0] + 12, height: CS * 1.5 + 24, borderRadius: 14, border: `3px solid ${rgba(C.gold, xPulse)}`}} /> : null}
    </div>
    {/* the scorebook */}
    {S.on('book') ? <div style={{position: 'absolute', inset: 0, opacity: S.ease('book', 14), transform: `translateY(${(1 - S.ease('book', 18)) * 30}px)`}}>
      <Illus x={BX} y={BY - 40} />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={BX + 6} y={BY + 10} width={BW} height={BH} rx={10} fill="#000" opacity={0.35} />
        <rect x={BX} y={BY} width={BW} height={BH} rx={10} fill={PAPER} stroke={PAPER2} strokeWidth={3} />
        <rect x={BX} y={BY} width={BW} height={70} rx={10} fill={PAPER2} />
        <text x={COLB + 135} y={BY + 48} textAnchor="middle" fontFamily={FONT} fontSize={32} fontWeight={800} fill={INK}>ball</text>
        <text x={COLW + 135} y={BY + 48} textAnchor="middle" fontFamily={FONT} fontSize={32} fontWeight={800} fill={INK}>wicket</text>
        <path d={`M${BX + BW / 2},${BY + 12} V${BY + BH - 14}`} stroke={INK2} strokeWidth={2.5} />
        {Array.from({length: ROWS + 1}, (_, r) => <path key={r} d={`M${BX + 20},${R0 + r * RH - 6} H${BX + BW - 20}`} stroke="#b9ab8b" strokeWidth={1.5} />)}
        {/* earlier balls: each ticked; one took a wicket */}
        {[0, 1, 2, 3].map(r => { const cx0 = COLB + 135, cy0 = R0 + r * RH + RH / 2 - 6; return <path key={r} d={`M${cx0 - 14},${cy0 + 2} L${cx0 - 2},${cy0 + 14} L${cx0 + 22},${cy0 - 16}`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />; })}
        <text x={COLW + 135} y={R0 + 2 * RH + RH / 2 + 6} textAnchor="middle" fontFamily={FONT} fontSize={30} fontWeight={800} fill={INK}>W</text>
        {/* the new ball's tick */}
        <path d={`M${tickPts[0][0]},${tickPts[0][1] - 6} L${tickPts[1][0]},${tickPts[1][1] - 6} L${tickPts[2][0]},${tickPts[2][1] - 6}`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${tickLen} ${tickLen}`} strokeDashoffset={tickLen * (1 - tick)} />
        {/* the ball */}
        {ballO > 0 ? <g transform={`translate(${bx},${cellB.y - 6})`} opacity={ballO}>
          <ellipse cx={4} cy={18} rx={16} ry={5} fill="#000" opacity={0.25} />
          <circle r={18} fill={LEATHER} stroke="#5a0d0b" strokeWidth={2} />
          <g transform={`rotate(${roll * 57})`}><path d="M-4,-18 Q6,0 -4,18" stroke="#f1e6d0" strokeWidth={2} fill="none" strokeDasharray="2 3" /></g>
          <ellipse cx={-6} cy={-7} rx={6} ry={4} fill="#fff" opacity={0.3} />
        </g> : null}
        {pencilO > 0 ? <Pencil x={px} y={py - 6} o={pencilO} /> : null}
      </svg>
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0302 who takes which
const SLOT_X0 = 110, SLOT_X1 = 1790, SLOT_H = 70, GATE = 430;
const Slot: React.FC<{y: number; o: number; gate?: number; gateRed?: number}> = ({y, o, gate, gateRed = 0}) => (
  <div style={{position: 'absolute', left: SLOT_X0, top: y, width: SLOT_X1 - SLOT_X0, height: SLOT_H, borderRadius: 14, background: '#111318', boxShadow: 'inset 0 6px 14px rgba(0,0,0,0.7), inset 0 -2px 0 rgba(255,255,255,0.05)', border: `2px solid ${C.line}`, opacity: o}}>
    {gate !== undefined ? <div style={{position: 'absolute', left: GATE - SLOT_X0 - 4, top: -10, width: 8, height: SLOT_H + 16, borderRadius: 4, background: gateRed > 0 ? `rgb(${Math.round(lerp(241, 255, gateRed))},${Math.round(lerp(239, 107, gateRed))},${Math.round(lerp(233, 107, gateRed))})` : '#f1efe9', boxShadow: `0 0 ${10 + 16 * gateRed}px ${gateRed > 0 ? rgba(C.red, 0.8) : 'rgba(255,255,255,0.5)'}`, opacity: gate}} /> : null}
  </div>
);
const RowLabel: React.FC<{x: number; y: number; head: string; rest: React.ReactNode; o: number}> = ({x, y, head, rest, o}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, opacity: o, whiteSpace: 'nowrap'}}>
    {head}<span style={{color: C.dim, fontWeight: 600}}> · {rest}</span>
  </div>
);
const M: React.FC<{t: string}> = ({t}) => <span style={{fontFamily: mono, color: C.violet}}>{t}</span>;
/** A chip sliding the length of a slot from frame a: in at the mouth, out at the far end (or stopped at stopX). */
const slide = (f: number, a: number, w: number, dur = 48, stopX?: number) => {
  const t = cl01((f - a) / dur);
  const x0 = SLOT_X0 + 14, x1 = stopX ?? SLOT_X1 - w - 14;
  const x = lerp(x0, x1, stopX !== undefined ? 1 - Math.pow(1 - t, 3) : t * t * (3 - 2 * t));
  const o = cl01((f - a) / 6) * (stopX !== undefined ? 1 : 1 - cl01((f - a - dur + 8) / 8));
  return {x, o, on: f >= a && (stopX !== undefined || f < a + dur)};
};
export const S0302: React.FC = () => {
  const S = useS();
  const Y1 = 200, Y2 = 440, Y3 = 790, SL = 46, TL = 54;
  const cy = (y: number, s = 26) => y + SL + (SLOT_H - (s * 1.5 + 12)) / 2;
  // row 1: the white chips go through; Some(x) is stopped at the gate
  const r1 = ['x', '(x, y, z)', '&(x, y)'].map((t, i) => ({t, ...slide(S.f, S.at('acc', 4 + i * 10), chipW(t))}));
  const pushA = S.at('push', 4), sw = chipW('Some(x)');
  const pt = cl01((S.f - pushA) / 22), bump = S.f >= pushA + 22 ? Math.sin(Math.PI * cl01((S.f - pushA - 22) / 10)) : 0;
  const pX = lerp(SLOT_X0 + 14, GATE - 8 - sw, 1 - Math.pow(1 - pt, 2)) - 12 * bump;
  const gateRed = S.f >= pushA + 20 ? 1 - 0.5 * cl01((S.f - pushA - 34) / 20) : 0;
  // row 2: both colours come in and wait; the black one goes on through; then the white one, and the warning hangs
  const wait2 = [{t: 'Some(color)', white: false, x: 560, a: S.at('both', 4), go: S.at('exist', 10)}, {t: 'x', white: true, x: 360, a: S.at('both', 14), go: S.at('warn', 0)}];
  const r2 = wait2.map(c => {
    const inn = cl01((S.f - c.a) / 22), out = cl01((S.f - c.go) / 34);
    const x = S.f < c.go ? lerp(SLOT_X0 + 14, c.x, 1 - Math.pow(1 - inn, 3)) : lerp(c.x, SLOT_X1 - chipW(c.t) - 14, out * out * (3 - 2 * out));
    return {...c, x, o: cl01((S.f - c.a) / 6) * (1 - cl01((S.f - c.go - 26) / 8)), on: S.f >= c.a && S.f < c.go + 34};
  });
  const TH = 1180, hang = S.f >= S.at('warn', 14) ? cl01((S.f - S.at('warn', 14)) / 12) : 0;
  const swing = S.on('warn', 26) ? 5 * Math.exp(-(S.f - S.at('warn', 26)) / 14) * Math.sin((S.f - S.at('warn', 26)) / 4) : 0;
  // row 3: three black arms drop in, then a white catch-all
  const arms = [{t: '1', a: S.at('match', 6)}, {t: '2', a: S.at('match', 14)}, {t: '3', a: S.at('match', 22)}, {t: '_', a: S.at('last', 4), white: true}];
  return (<>
    <H at="rows">Who takes which</H>
    {/* row 1 */}
    <RowLabel x={110} y={Y1} head="only irrefutable" rest={<>function parameters · <M t="let" /> · <M t="for" /></>} o={S.ease('rows', 12)} />
    <Slot y={Y1 + SL} o={S.ease('rows', 12)} gate={S.ease('acc', 10)} gateRed={gateRed} />
    {r1.map((c, i) => c.on ? <Chip key={i} x={c.x} y={cy(Y1)} t={c.t} white o={c.o} /> : null)}
    {S.on('push', 4) ? <Chip x={pX} y={cy(Y1)} t="Some(x)" o={cl01((S.f - pushA) / 6)} style={{transform: `rotate(${-3 * bump}deg)`}} /> : null}
    <CompilerMessage text={E0005_FOR} x={110} y={Y1 + SL + SLOT_H + 14} s={24} at="err" />
    {S.on('err') ? <Illus x={110 + 53 * 14.4 + 72 + 18} y={Y1 + SL + SLOT_H + 38} t="output trimmed" o={S.lin('err', 10, 6)} /> : null}
    {/* row 2 */}
    <RowLabel x={110} y={Y2} head="either, with a warning if it can't fail" rest={<><M t="if let" /> · <M t="while let" /> · <M t="let...else" /></>} o={S.ease('both', 12)} />
    <Slot y={Y2 + SL} o={S.ease('both', 12)} />
    {r2.map((c, i) => c.on ? <Chip key={i} x={c.x} y={cy(Y2)} t={c.t} white={c.white} o={c.o} /> : null)}
    {S.on('exist') ? <Lab x={1290} y={Y2 + SL + SLOT_H + 10} s={26} c={C.teal} o={S.ease('exist', 12)}>made for patterns that can fail</Lab> : null}
    {hang > 0 ? <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><path d={`M${TH},${Y2 + SL + SLOT_H} V${Y2 + SL + SLOT_H + TL * hang}`} stroke={C.dim} strokeWidth={2} /></svg>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: `${TH}px ${Y2 + SL + SLOT_H}px`, transform: `rotate(${swing}deg)`, opacity: hang}}>
        <CompilerMessage text={[W_IF_LET, W_IF_LET_NOTE].join('\n')} x={TH - 520} y={Y2 + SL + SLOT_H + TL} s={22} at="warn" d={14} stagger={4} />
      </div>
      <Illus x={TH - 520} y={Y2 + SL + SLOT_H + TL + 44 + 66 + 12} t="for example · output trimmed" o={hang} />
    </> : null}
    {/* row 3 */}
    <RowLabel x={110} y={Y3} head="match" rest="refutable arms, then a catch-all" o={S.ease('match', 12)} />
    <Slot y={Y3 + SL} o={S.ease('match', 12)} />
    {arms.map((c, i) => {
      if (S.f < c.a) return null;
      const t = cl01((S.f - c.a) / 12), land = S.f >= c.a + 12 ? Math.exp(-(S.f - c.a - 12) / 4) * Math.sin((S.f - c.a - 12) / 1.6) * 5 : 0;
      return <Chip key={i} x={150 + i * 130} y={cy(Y3, 30) - land} t={c.t} s={30} white={c.white} o={cl01(t * 2)} style={{transform: `scale(${1.3 - 0.3 * t * t})`, transformOrigin: '50% 50%'}} />;
    })}
    {S.on('last', 16) ? <Lab x={150 + 3 * 130 + 70} y={Y3 + SL + 16} s={26} c={C.text} o={S.ease('last', 12, 16)}>← catches whatever is left</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0303 let Some (a pause)
const SOMEX: Part[] = ['Some(', {name: 'x'}, ')'];
export const S0303: React.FC = () => {
  const S = useS();
  const dim = useGapDim(), after = useAfterGap();
  const CX = 110, CY = 196, cs = 40, g = rustGeom(CX, CY, cs);
  const ts = 0.8, gp = tplGeom(SOMEX), tw = gp.w * ts;
  const TX = g.colX(7.5) - tw / 2, TY = CY + 44 + 60 + 22;
  const [sx, sy] = sockAt(gp, TX, TY, ts, 0);
  const MX = 110, MY = TY + (PLATE_H + TAG_H) * ts + 22, ms = 22, mg = msgGeom(MX, MY, ms);
  // None comes down from the value, rests on the plate with nothing to give x, then slides off and drops
  const d0 = S.at('doesnt');
  const fromX = g.colX(22.5), fromY = g.lineY(0);
  const tileY0 = TY - 26;
  const fall = seat(S.f, d0 + 2, [fromX, fromY], [sx, tileY0], 16, ts);
  const slideOff = smooth((S.f - d0 - 34) / 16), drop = Math.pow(cl01((S.f - d0 - 44) / 16), 2);
  const tx = S.f < d0 + 34 ? fall.x : lerp(sx, TX + tw + 40, slideOff), ty = S.f < d0 + 34 ? fall.y : tileY0 + 10 * slideOff + 220 * drop;
  const noneO = S.on('doesnt') ? 1 - drop : 0;
  const nothing = S.on('nothing') ? S.ease('nothing', 12) : 0;
  const fix = S.ease('fix', 14);
  return (<>
    <H at="q">A refutable let</H>
    <div style={{position: 'absolute', inset: 0, opacity: dim}}>
      {S.on('opt') ? <div style={{position: 'absolute', left: 1060, top: 214, display: 'flex', alignItems: 'center', gap: 14, opacity: S.ease('opt', 12)}}>
        <span style={{fontFamily: mono, fontSize: 32, color: C.text}}>some_option_value</span><Badge t="Option<i32>" s={28} />
      </div> : null}
    </div>
    <RustCard code={REFUTABLE_LET} x={CX} y={CY} s={cs} at="line" />
    {S.on('line') ? <Template parts={SOMEX} x={TX} y={TY} s={ts} o={S.ease('line', 14, 6)} glow={{0: nothing}} glowColor={C.red} /> : null}
    {S.on('line') ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('line', 14, 6)}}><path d={`M${g.colX(7.5)},${CY + 44 + 60 - 4} V${TY + 4}`} stroke={C.dim} strokeWidth={2} strokeDasharray="4 5" /></svg> : null}
    <Question at="line">Can you write this <span style={{fontFamily: mono, color: C.violet}}>let</span>? Does it compile?</Question>
    {noneO > 0 ? <Tile x={tx} y={ty} v="None" s={ts} lift={S.f < d0 + 34 ? fall.lift : 0.3} sx={fall.sx} sy={fall.sy} rot={18 * slideOff + 30 * drop} o={noneO} /> : null}
    {S.on('doesnt', 60) && !S.on('nothing', 30) ? <Lab x={TX + tw + 30} y={TY + 30} s={28} c={C.red} o={S.ease('doesnt', 10, 60) * (1 - S.lin('nothing', 10, 20))}>nothing inside to give x</Lab> : null}
    {nothing > 0 ? <Lab x={TX + tw + 30} y={TY + 30} s={28} c={C.red} o={S.ease('nothing', 10, 30)}>a let has nowhere else to go</Lab> : null}
    {/* the message, after the pause */}
    {after > 0 ? <CompilerMessage text={E0005_LET} x={MX} y={MY} s={ms} at="msg" d={-4} stagger={3} faded={[]} /> : null}
    {fix > 0 ? <>
      <div style={{position: 'absolute', left: mg.colX(40) - 5, top: mg.lineTop(11), width: 16 * mg.cw + 10, height: mg.lh * 2, borderRadius: 7, border: `2.5px solid ${C.green}`, background: rgba(C.green, 0.12), opacity: fix, boxShadow: `0 0 ${16 * fix}px ${rgba(C.green, 0.5)}`}} />
    </> : null}
  </>);
};
