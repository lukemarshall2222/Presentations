// S5 Look it up: the almanac (lut), a power-of-two step (a perforated strip), centred steps (a sliding staircase),
// off the end of the table (a cursor on a rail), linear interpolation (a parallel rule), and placed points (pins and thread).
import React from 'react';
import * as d3 from 'd3';
import {lut} from '@remotion/effects/lut';
import {C, FONT, HAND, MONO, SERIF, H, In, Ring, rgba, useS, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {V} from '../values';
import {Sheet, Shadow} from '../world';
import {Reckoning, Vernier, Code, Fm, Lbl, Note, ez, li, since, span, lerp, clamp01, smooth, fmt, gen, R} from '../motifs';

const L = V.lut;
const S17 = V.sin17 as number[];                  // the table: sine × 1,000 at −3,200 … 3,200, every 400
const X17 = L.x17 as number[];
const CX = L.cx as number[], CEN = L.cen as number[];   // the step-512 table: 13 rows, left ends and values
const sgn = (v: number) => (v < 0 ? '−' + fmt(-v) : fmt(v));

// brass-to-ink tone for a sine value in −1 … 1
const INK = [38, 36, 43], BRASS = [193, 154, 61], LIGHT = [246, 227, 168];
const toneRGB = (v: number) => { const t = clamp01((v + 1) / 2); const [a, b, u] = t < 0.5 ? [INK, BRASS, t * 2] : [BRASS, LIGHT, (t - 0.5) * 2]; return a.map((c, i) => c + (b[i] - c) * u); };
const tone = (v: number) => `rgb(${toneRGB(v).map(Math.round).join(',')})`;
// the 17-entry colour table as a .cube LUT: the red channel carries the row number (15 per row), out comes the row's tone
const LUT17 = (() => {
  const N = 18, lines = ['TITLE "seventeen rows"', `LUT_3D_SIZE ${N}`];
  for (let b = 0; b < N; b++) for (let g = 0; g < N; g++) for (let r = 0; r < N; r++) {
    const c = toneRGB(S17[Math.min(16, r)] / 1000); lines.push(c.map(v => (v / 255).toFixed(5)).join(' '));
  }
  return lines.join('\n');
})();

/** An almanac page: ruled rows, only the answers stored (the row number is the input). sw: tone swatches. */
const Almanac: React.FC<{x: number; y: number; w: number; rows: [number, number][]; rh: number; lit?: number; sw?: boolean; ink?: (k: number) => number; title: string; s?: number}> = ({x, y, w, rows, rh, lit = -1, sw, ink, title, s = 26}) => (
  <g>
    <Sheet x={x} y={y} w={w} h={rows.length * rh + 96} seed={'alm' + rows.length} border={false}>{null}</Sheet>
    <text x={x + w / 2} y={y + 42} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={28} letterSpacing={2} fill={C.ink}>{title}</text>
    <text x={x + 26} y={y + 78} fontFamily={FONT} fontWeight={800} fontSize={20} fill={rgba(C.ink, 0.6)}>ROW</text>
    <text x={x + w - 26} y={y + 78} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={20} fill={rgba(C.ink, 0.6)}>SINE</text>
    {rows.map(([, v], k) => { const ry = y + 88 + k * rh, a = ink ? ink(k) : 1; return <g key={k}>
      {k === lit ? <rect x={x + 10} y={ry} width={w - 20} height={rh} fill={rgba(C.lamp, 0.4)} /> : null}
      <line x1={x + 14} x2={x + w - 14} y1={ry + rh} y2={ry + rh} stroke={rgba(C.blue, 0.35)} strokeWidth={1.2} />
      <g opacity={a}>
      {sw ? <rect x={x + 62} y={ry + 5} width={22} height={rh - 10} rx={3} fill={tone(v / 1000)} stroke={rgba(C.ink, 0.4)} /> : null}
      <text x={x + 26} y={ry + rh * 0.74} fontFamily={MONO} fontWeight={700} fontSize={s - 4} fill={rgba(C.ink, 0.6)}>{k}</text>
      <text x={x + w - 26} y={ry + rh * 0.74} textAnchor="end" fontFamily={HAND} fontWeight={700} fontSize={s + 4} fill={C.ink}>{sgn(v)}</text>
      </g>
    </g>; })}
  </g>
);

// ================================================================ S0501 Seventeen tones (lut)
const ST = {x: 170, y: 300, w: 1060, h: 220};
const sxs = d3.scaleLinear().domain([-3400, 3400]).range([0, ST.w]);
export const S0501: React.FC = () => {
  const S = useS();
  const w0 = S.at('stored', 4), w1 = S.at('stored', 40);
  const wipe = smooth(clamp01((S.f - w0) / (w1 - w0 - 6)));
  const inWin = S.f >= w0 && S.f < w1;
  const banded = S.f >= w1;
  const PI = 11;                                   // the pointer's row: x = 1,200
  const pAt = sxs(X17[PI]);
  const ptr = S.on('position') ? ez(S, 'position', 16) : 0;
  const cols = d3.range(0, ST.w, 4);
  const tally = S.on('division') ? {add: 1, div: 1} : S.on('find') ? {add: 1} : {};
  return <>
    <H>The almanac</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <Sheet x={120} y={250} w={1160} h={370} seed="tones" border={false}>{null}</Sheet>
      {/* the smooth gradient: brightness follows the sine */}
      <g transform={`translate(${ST.x},${ST.y})`} opacity={li(S, 'look', 14)}>
        {cols.map(c => <rect key={c} x={c} y={0} width={4.6} height={ST.h} fill={tone(Math.sin(sxs.invert(c + 2) / 1000))} />)}
        {banded ? X17.map((xk, k) => <rect key={k} x={sxs(xk - 200)} y={0} width={sxs(xk + 200) - sxs(xk - 200) + 0.5} height={ST.h} fill={tone(S17[k] / 1000)} />) : null}
        <rect x={0} y={0} width={ST.w} height={ST.h} fill="none" stroke={rgba(C.ink, 0.6)} strokeWidth={2} />
        {X17.map((xk, k) => <line key={k} x1={sxs(xk)} x2={sxs(xk)} y1={ST.h} y2={ST.h + (k % 4 ? 10 : 18)} stroke={C.ink} strokeWidth={2} />)}
        {[0, 4, 8, 12, 16].map(k => <text key={k} x={sxs(X17[k])} y={ST.h + 46} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={24} fill={C.ink}>{sgn(X17[k])}</text>)}
        <text x={ST.w / 2} y={ST.h + 84} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize={26} fill={rgba(C.ink, 0.75)}>input, milliradians</text>
      </g>
      {S.on('almanac') ? <g opacity={li(S, 'almanac', 12)}>
        <Almanac x={1380} y={170} w={320} rh={40} title="SINE × 1,000" rows={X17.map((x, k) => [x, S17[k]] as [number, number])} sw lit={S.on('position', 14) ? PI : -1} ink={k => (S.on('stored') ? clamp01((S.f - S.at('stored') - k * 2) / 6) : 0)} />
      </g> : null}
      {/* the brass pointer: one input, one band, one line */}
      {ptr > 0 ? <g opacity={ptr}>
        <path d={`M ${ST.x + pAt} ${ST.y - 4} l -16 -34 h 32 Z`} fill="url(#w-brass)" stroke="#6e5018" strokeWidth={2} />
        <line x1={ST.x + pAt} x2={ST.x + pAt} y1={ST.y} y2={ST.y + ST.h} stroke={C.red} strokeWidth={3} strokeDasharray="6 5" />
        <path d={`M ${ST.x + pAt + 16} ${ST.y - 22} C ${1290} ${ST.y - 60}, ${1320} ${170 + 88 + PI * 40 + 20}, ${1380} ${170 + 88 + PI * 40 + 20}`} fill="none" stroke={C.brassL} strokeWidth={3} strokeDasharray={`${ptr * 900} 900`} />
      </g> : null}
    </svg>
    {inWin ? <Fx x={ST.x} y={ST.y} w={ST.w} h={ST.h} effects={[lut({content: LUT17})]}>
      <svg width={ST.w} height={ST.h} style={{position: 'absolute', left: 0, top: 0}}>
        {X17.map((xk, k) => { const x0 = sxs(xk - 200), x1 = Math.min(sxs(xk + 200), wipe * ST.w); return x1 > x0 ? <rect key={k} x={x0} y={0} width={x1 - x0 + 0.5} height={ST.h} fill={`rgb(${15 * k},0,0)`} /> : null; })}
      </svg>
    </Fx> : null}
    <In at="space" x={110} y={680}><Code x={0} y={0} s={30} text={'int sinLookup[17];'} /></In>
    <In at="space" d={10} x={540} y={690}><Fm s={32} c={C.dim} plain>input in milliradians, output × 1,000</Fm></In>
    <In at="stored" d={30} x={110} y={780}><Fm s={34} plain>x = −3,200 … 3,200, every 400</Fm></In>
    <In at="position" x={110} y={840}><Fm s={34} c={C.brassL} plain>the row number is the input</Fm></In>
    <Code at="find" x={110} y={908} s={30} text={'index = (x + 3200) / 400;'} />
    <Lbl at="division" x={640} y={918} s={30} c="#e88a7e" back={false}>← a division</Lbl>
    <Illus x={1380} y={962} t="almanac: illustration" at="almanac" />
    {S.on('find') ? <Reckoning t={tally} o={li(S, 'find', 10)} y0={660} /> : null}
  </>;
};

// ================================================================ S0502 The perforated strip
const RB = V.row1200;
export const S0502: React.FC = () => {
  const S = useS();
  const bits = (RB.bits as string).split('');           // 13 bits
  const BW = 66, SX0 = 170, SY = 560;
  const cut = bits.length - 9;                          // the perforation: nine places from the right
  const tear = S.on('drop') ? since(S, 'drop') : 0;          // frames since the tear
  const morph = S.on('eight') ? ez(S, 'eight', 14) : 0;
  const slide = S.on('eight') ? ez(S, 'eight', 22, 14) : 0;
  const ALX = 1380, ALY = 196, RH = 46;
  const rowY = (k: number) => ALY + 88 + k * RH + RH / 2;
  const hx = lerp(SX0 + cut * BW / 2, ALX - 60, slide), hy = lerp(SY + 40, rowY(RB.row), slide);
  return <>
    <H>Make the step a power of two</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      {S.on('step') ? <g opacity={li(S, 'step', 12)}>
        <Almanac x={ALX} y={ALY} w={320} rh={RH} title="STEP 512" rows={CX.map((x, k) => [x, CEN[k]] as [number, number])} lit={S.on('val') ? RB.row : -1} s={28} />
      </g> : null}
      {/* the strip: the bits it keeps, the perforation, the bits that fly */}
      {S.on('add') && morph < 1 ? <g opacity={li(S, 'add', 12) * (1 - morph)}>
        <Shadow x={SX0} y={SY} w={cut * BW} h={80} r={4} o={0.5} />
        <rect x={SX0} y={SY} width={cut * BW} height={80} fill="#f3ead2" stroke={rgba(C.ink, 0.4)} />
        {bits.slice(0, cut).map((b, i) => <text key={i} x={SX0 + i * BW + BW / 2} y={SY + 56} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={44} fill={C.ink}>{b}</text>)}
      </g> : null}
      {S.on('add') ? bits.slice(cut).map((b, j) => {
        const i = cut + j, x0 = SX0 + i * BW;
        const t = Math.max(0, tear - j * 1.5), fall = t * t * 0.35, sway = 30 * Math.sin(t * 0.25 + j) * clamp01(t / 6), rot = t * (j % 2 ? 4 : -3);
        if (t > 34) return null;
        return <g key={i} opacity={li(S, 'add', 12) * (1 - clamp01((t - 18) / 14))} transform={`translate(${x0 + BW / 2 + sway + t * 3},${SY + 40 + fall}) rotate(${rot})`}>
          <rect x={-BW / 2} y={-40} width={BW} height={80} fill="#f3ead2" stroke={rgba(C.ink, 0.4)} />
          <text x={0} y={16} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={44} fill={C.blue}>{b}</text>
        </g>;
      }) : null}
      {S.on('add') && tear === 0 ? <g opacity={li(S, 'add', 12)}>
        <line x1={SX0 + cut * BW} x2={SX0 + cut * BW} y1={SY - 16} y2={SY + 96} stroke={C.red} strokeWidth={3} strokeDasharray="4 6" />
        <text x={SX0 + cut * BW + 9 * BW / 2} y={SY + 128} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.dim}>nine low bits</text>
      </g> : null}
      {/* what remains turns into 8 and points at row 8 */}
      {morph > 0 ? <g opacity={morph}>
        <text x={hx} y={hy + 30} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={84} fill={C.brassL}>{RB.row}</text>
        {slide > 0.98 ? <path d={`M ${ALX - 20} ${rowY(RB.row)} l -22 -14 v 28 Z`} fill={C.brassL} /> : null}
      </g> : null}
    </svg>
    <In at="step" x={110} y={240}><Fm s={38} plain>{`step 512: ${CX.length} rows`}</Fm></In>
    <Code at="shift" x={110} y={310} s={32} text={'index = (x + 3145) >> 9;'} />
    <In at="input" x={110} y={420}><Fm s={40} plain>{`x = ${fmt(RB.x)}:`}</Fm></In>
    <In at="add" x={330} y={420}><Fm s={40} plain>{`${fmt(RB.x)} + ${fmt(RB.base)} = ${fmt(RB.sum)}`}</Fm></In>
    <In at="drop" d={30} x={110} y={720}><Fm s={36} plain>{`= ${(RB.bits as string).slice(0, cut)} | ${(RB.bits as string).slice(cut)} → row ${RB.row}`}</Fm></In>
    <In at="val" x={110} y={800}><Fm s={40} plain>{`row ${RB.row} → `}</Fm><Fm s={48} w={700} c={C.brassL} plain>{String(RB.val)}</Fm></In>
    <In at="true" x={110} y={870}><Fm s={34} c="#e88a7e" plain>{`true: ${RB.true}`}</Fm></In>
    {S.on('shift') ? <Reckoning t={{add: 2}} o={li(S, 'shift', 10)} y0={660} /> : null}
    <Illus x={1380} y={985} t="strip: illustration" at="add" />
  </>;
};

// ================================================================ S0503 Sliding the stair (D3)
const PL3 = {x0: 200, x1: 1400, y0: 290, y1: 820};
const s3x = d3.scaleLinear().domain([-3142, 3142]).range([PL3.x0, PL3.x1]);
const s3y = d3.scaleLinear().domain([-1100, 1100]).range([PL3.y1, PL3.y0]);
export const S0503: React.FC = () => {
  const S = useS();
  const off = -256 * smooth(clamp01(since(S, 'shift', 6) / 40));
  const truth = d3.range(-3142, 3143, 20).map(x => [s3x(x), s3y(1000 * Math.sin(x / 1000))] as [number, number]);
  const err = lerp(L.eOff, L.eCtr, clamp01(-off / 256));
  return <>
    <H>Centre the steps</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <defs><clipPath id="s53c"><rect x={PL3.x0} y={PL3.y0 - 20} width={PL3.x1 - PL3.x0} height={PL3.y1 - PL3.y0 + 40} /></clipPath></defs>
      <Sheet x={150} y={250} w={1300} h={610} seed="stair" border={false}>{null}</Sheet>
      <line x1={PL3.x0} x2={PL3.x1} y1={s3y(0)} y2={s3y(0)} stroke={rgba(C.ink, 0.45)} strokeWidth={2} />
      <path d={d3.line()(truth)!} fill="none" stroke={C.blue} strokeWidth={4} />
      <g clipPath="url(#s53c)">
        {/* the red slivers: between each tread and the curve */}
        {S.on('left') ? CX.map((x0, k) => {
          const a = x0 + off, b = a + 512, pts = d3.range(a, b + 1, 16).map(x => [s3x(x), s3y(1000 * Math.sin(x / 1000))] as [number, number]);
          const poly = [...pts, [s3x(b), s3y(CEN[k])], [s3x(a), s3y(CEN[k])]] as [number, number][];
          return <path key={k} d={d3.line()(poly)! + 'Z'} fill={rgba(C.red, 0.5)} opacity={li(S, 'left', 12)} />;
        }) : null}
        {/* the brass treads */}
        {S.on('covers') ? CX.map((x0, k) => <g key={k} opacity={clamp01((since(S, 'covers') - k * 2) / 8)}>
          <rect x={s3x(x0 + off) + 1} y={s3y(CEN[k]) - 5} width={s3x(x0 + 512) - s3x(x0) - 2} height={10} rx={3} fill="url(#w-brass)" stroke="#6e5018" strokeWidth={1.5} />
          {S.on('left') ? <circle cx={s3x(x0)} cy={s3y(CEN[k])} r={6} fill={C.ink} opacity={li(S, 'left', 10)} /> : null}
        </g>) : null}
      </g>
      {S.on('covers') ? <text x={s3x(CX[9] + 256)} y={s3y(CEN[9]) - 26} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.ink} opacity={li(S, 'covers', 10, 20)}>512 inputs</text> : null}
    </svg>
    <In at="covers" x={110} y={890}><Fm s={34} plain>each row covers 512 inputs</Fm></In>
    <In at="left" x={110} y={946}><Fm s={34} plain>{`read at the left end: worst error ${Math.round(L.eOff)} (× 1,000)`}</Fm></In>
    <Code at="shift" x={900} y={882} s={30} hl={S.on('one') ? [0] : []} text={'index = (x + 3145 + 256) >> 9;'} />
    <In at="halves" x={1540} y={892}><Fm s={34} plain>{'worst error '}</Fm><Fm s={38} w={700} c={C.greenL} plain>{String(Math.round(L.eCtr))}</Fm></In>
    {S.on('left') ? <Vernier err={err} budget={300} max={600} o={li(S, 'left', 10)} x={1490} y={640} label="error" /> : null}
    {S.on('left') ? <div style={{position: 'absolute', left: 1490, top: 602, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, opacity: li(S, 'left', 10), whiteSpace: 'nowrap'}}>× 1,000 · budget 300, for example</div> : null}
  </>;
};

// ================================================================ the almanac edge-on, its rail and cursor (S0504, S0505)
const TP = {x0: 320, pitch: 64, y: 640};          // tab k's centre is x0 + k × pitch
const tabX = (k: number) => TP.x0 + k * TP.pitch;
const STORES: [number, string][] = [[14, '9 bags'], [16, '6 kegs'], [18, '18 casks'], [20, '3 bales']];
/** The almanac lying on the chart table, fore-edge to us, with its thumb tabs; the stores list beside it; a brass rail on the table's edge. */
const Shelfside: React.FC<{cur: number; stop?: number; stopO?: number; slip?: number; lit?: number}> = ({cur, stop = 0, stopO = 0, slip = 1, lit = 0}) => {
  const bx0 = tabX(0) - 52, bx1 = tabX(12) + 52, sx0 = tabX(13) + 8, sx1 = tabX(20) + 70;
  return <g>
    {/* the table's front edge */}
    <rect x={150} y={TP.y + 66} width={1640} height={124} rx={6} fill="url(#w-mah)" stroke="#1d0d08" strokeWidth={2} />
    <line x1={156} x2={1784} y1={TP.y + 72} y2={TP.y + 72} stroke="#a0603a" strokeWidth={2} opacity={0.6} />
    {/* the almanac, fore-edge on, with thirteen tabs */}
    <rect x={bx0 + 8} y={TP.y - 330} width={bx1 - bx0} height={330} fill="#000" opacity={0.35} />
    <rect x={bx0} y={TP.y - 340} width={bx1 - bx0} height={330} rx={6} fill="#ece0c0" stroke="#6b5a3a" strokeWidth={3} />
    {d3.range(6, 324, 6).map(y => <line key={y} x1={bx0 + 6} x2={bx1 - 6} y1={TP.y - 340 + y} y2={TP.y - 340 + y} stroke="#cdbd96" strokeWidth={1} />)}
    <rect x={bx0 - 10} y={TP.y - 350} width={bx1 - bx0 + 20} height={18} rx={4} fill="url(#w-leather)" />
    <rect x={bx0 - 10} y={TP.y - 16} width={bx1 - bx0 + 20} height={18} rx={4} fill="url(#w-leather)" />
    <text x={(bx0 + bx1) / 2} y={TP.y - 366} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={30} letterSpacing={2} fill={C.brassL}>ALMANAC · ROWS 0 TO 12</text>
    {d3.range(13).map(k => <g key={k}>
      <rect x={tabX(k) - 26} y={TP.y} width={52} height={50} rx={6} fill={k % 2 ? '#d8c08a' : '#e9d6a4'} stroke="#6b5a3a" strokeWidth={2} />
      <text x={tabX(k)} y={TP.y + 36} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={C.ink}>{k}</text>
    </g>)}
    {/* the next book along: the ship's stores list */}
    <rect x={sx0 + 8} y={TP.y - 290} width={sx1 - sx0} height={280} fill="#000" opacity={0.35} />
    <rect x={sx0} y={TP.y - 300} width={sx1 - sx0} height={290} rx={6} fill="#d9cba5" stroke="#5a4a30" strokeWidth={3} />
    {d3.range(6, 284, 6).map(y => <line key={y} x1={sx0 + 6} x2={sx1 - 6} y1={TP.y - 300 + y} y2={TP.y - 300 + y} stroke="#c4b48c" strokeWidth={1} />)}
    <text x={(sx0 + sx1) / 2} y={TP.y - 316} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={30} letterSpacing={2} fill={C.brassL}>SHIP'S STORES</text>
    {STORES.map(([k, t]) => <g key={k}>
      <rect x={tabX(k) - 58} y={TP.y - 10} width={116} height={52} rx={6} fill={k === 18 && lit ? '#f3e2a6' : '#d2c094'} stroke="#5a4a30" strokeWidth={2} />
      <text x={tabX(k)} y={TP.y + 25} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={23} fill={C.ink}>{t}</text>
    </g>)}
    {/* the rail */}
    <rect x={tabX(0) - 60} y={TP.y + 92} width={tabX(21) - tabX(0) + 120} height={14} rx={7} fill="url(#w-brass)" stroke="#6e5018" strokeWidth={1.5} />
    {stopO > 0 ? <g opacity={stopO} transform={`translate(${tabX(12) + 46},${TP.y + 99})`}>
      <rect x={-12} y={-30} width={24} height={60} rx={4} fill="url(#w-brass)" stroke="#6e5018" strokeWidth={2} />
      <g transform={`rotate(${stop * 720})`}><circle cx={0} cy={0} r={9} fill="url(#w-brassR)" stroke="#6e5018" /><line x1={-7} x2={7} y1={0} y2={0} stroke="#6e5018" strokeWidth={2.5} /></g>
    </g> : null}
    {/* the cursor, and the input slip hanging from it */}
    <g transform={`translate(${cur},${TP.y + 99})`}>
      {slip > 0 ? <g opacity={slip}>
        <line x1={0} y1={22} x2={0} y2={40} stroke="#8d7440" strokeWidth={2} />
        <rect x={-66} y={40} width={132} height={54} rx={4} fill="#f3ead2" stroke={rgba(C.ink, 0.5)} />
        <text x={0} y={79} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={34} fill={C.ink}>6,283</text>
      </g> : null}
      <rect x={-30} y={-22} width={60} height={44} rx={8} fill="url(#w-brass)" stroke="#6e5018" strokeWidth={2} />
      <path d="M 0 -22 L -12 -42 L 12 -42 Z" fill="url(#w-brass)" stroke="#6e5018" strokeWidth={2} />
    </g>
  </g>;
};

// ================================================================ S0504 Thirteen tabs (pause)
const TW = V.twoPi;
export const S0504: React.FC = () => {
  const S = useS();
  return <>
    <H>Pause: an input of two pi</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}} opacity={li(S, 'cover', 12)}>
      <Shelfside cur={tabX(0)} slip={S.on('twopi') ? li(S, 'twopi', 10) : 0} />
    </svg>
    <Code at="cover" x={110} y={870} s={32} text={`index = (x + ${TW.base}) >> 9;`} />
    <In at="cover" d={10} x={110} y={950}><Fm s={34} plain>rows 0 to 12</Fm></In>
    <In at="twopi" x={640} y={880}><Fm s={38} plain>{'input: 2π = '}</Fm><Fm s={38} w={700} c={C.brassL} plain>{fmt(TW.x)}</Fm><Fm s={32} c={C.dim} plain> milliradians</Fm></In>
    <Illus x={1350} y={200} t="almanac: illustration" at="cover" />
    <Ring x={1700} y={900} r={60} />
  </>;
};

// ================================================================ S0505 Off the end of the rail
export const S0505: React.FC = () => {
  const S = useS();
  const run1 = smooth(clamp01(since(S, 'row', 4) / 50));
  const back = smooth(clamp01(since(S, 'series') / 30));
  const screw = clamp01(since(S, 'check', 4) / 30);
  const run2 = smooth(clamp01(since(S, 'clamp', 2) / 30));
  let cur = lerp(tabX(0), tabX(TW.row), run1);
  if (S.on('series')) cur = lerp(tabX(TW.row), tabX(0), back);
  if (S.on('clamp', 2)) cur = lerp(tabX(0), tabX(12), run2);
  const off = S.on('row', 54) && !S.on('series');
  return <>
    <H>Answer: row eighteen</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <Shelfside cur={cur} slip={1 - li(S, 'row', 10)} stop={screw} stopO={S.on('check') ? li(S, 'check', 8) : 0} lit={off ? 1 : 0} />
      {off ? <g opacity={li(S, 'row', 10, 54)}>
        <rect x={tabX(TW.row) - 60} y={TP.y - 16} width={120} height={62} rx={8} fill="none" stroke={C.red} strokeWidth={4} />
      </g> : null}
    </svg>
    <In at="row" x={110} y={850}><Fm s={38} plain>{`${fmt(TW.x)} + ${fmt(TW.base)} = ${fmt(TW.sum)} ≫ 9 = `}</Fm><Fm s={44} w={700} c="#e88a7e" plain>{String(TW.row)}</Fm></In>
    <In at="past" x={110} y={912}><Fm s={34} plain>{`rows 0 to ${TW.last}: six past the last`}</Fm></In>
    <In at="series" x={900} y={850}><Fm s={32} c={C.dim} plain>a series takes any input</Fm></In>
    <In at="series" d={20} x={900} y={900}><Fm s={32} c={C.dim} plain>a table only covers its range</Fm></In>
    <Note at="check" x={900} y={955} s={30}>check the input first: clamp it</Note>
    <Illus x={1350} y={200} t="almanac: illustration" />
  </>;
};

// ================================================================ S0506 The parallel rule
const IP = V.interp;
const PL6 = {x0: 220, x1: 1180, y0: 300, y1: 860};
const s6x = d3.scaleLinear().domain([800, 1600]).range([PL6.x0, PL6.x1]);
const s6y = d3.scaleLinear().domain([740, 1060]).range([PL6.y1, PL6.y0]);
export const S0506: React.FC = () => {
  const S = useS();
  const A: [number, number] = [s6x(IP.x0), s6y(IP.y0)], B: [number, number] = [s6x(IP.x1), s6y(IP.y1)];
  const ang = Math.atan2(B[1] - A[1], B[0] - A[0]) * 180 / Math.PI;
  const lay = S.on('linear') ? ez(S, 'linear', 18) * (1 - li(S, 'gives', 14)) : 0;   // laid across, lifted away once the tick is made
  const run = S.on('at') ? smooth(clamp01(since(S, 'at', 6) / 40)) : 0;
  const px = lerp(IP.x0, IP.x, run), py = IP.y0 + (px - IP.x0) * (IP.y1 - IP.y0) / (IP.x1 - IP.x0);
  const P: [number, number] = [s6x(px), s6y(py)];
  const tick = S.on('gives') ? li(S, 'gives', 8) : 0;
  const fade = S.on('alone') ? 1 - 0.75 * li(S, 'alone', 20, 20) : 1;
  const truth = d3.range(800, 1601, 10).map(x => [s6x(x), s6y(1000 * Math.sin(x / 1000))] as [number, number]);
  return <>
    <H>Draw a straight line</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <Sheet x={170} y={260} w={1060} h={640} seed="prule" border={false}>{null}</Sheet>
      {d3.range(800, 1601, 100).map(x => <line key={x} x1={s6x(x)} x2={s6x(x)} y1={PL6.y0} y2={PL6.y1} stroke={rgba(C.blue, 0.18)} strokeWidth={1.2} />)}
      <path d={d3.line()(truth)!} fill="none" stroke={C.blue} strokeWidth={4} />
      {/* the old step */}
      <g opacity={fade}>
        <rect x={A[0]} y={A[1] - 5} width={B[0] - A[0]} height={10} rx={3} fill="url(#w-brass)" stroke="#6e5018" strokeWidth={1.5} />
        <text x={(A[0] + B[0]) / 2 + 120} y={A[1] + 40} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.ink}>the table's step: {IP.y0}</text>
      </g>
      {/* the two rows, pencilled */}
      {S.on('line') ? [[A, `(${IP.x0}, ${IP.y0})`], [B, `(${fmt(IP.x1)}, ${IP.y1})`]].map(([p, l], i) => <g key={i} opacity={li(S, 'line', 10, i * 8)}>
        <circle cx={(p as number[])[0]} cy={(p as number[])[1]} r={9} fill={C.pencil} stroke={C.paper} strokeWidth={2} />
        <text x={(p as number[])[0] - 14} y={(p as number[])[1] - 20} textAnchor="end" fontFamily={HAND} fontWeight={700} fontSize={30} fill={C.pencil}>{l as string}</text>
      </g>) : null}
      {/* the parallel rule: two ebony rules joined by brass links, its upper edge through both points */}
      {lay > 0 ? <g opacity={lay} transform={`translate(${A[0]},${A[1]}) rotate(${ang}) translate(0,${(1 - lay) * 60})`}>
        <rect x={-160} y={4} width={B[0] - A[0] + 320} height={40} rx={4} fill="#2a2522" stroke="#0d0b0a" strokeWidth={2} />
        <rect x={-160} y={104} width={B[0] - A[0] + 320} height={40} rx={4} fill="#2a2522" stroke="#0d0b0a" strokeWidth={2} />
        {[0.15, 0.85].map(t => <g key={t}><line x1={-160 + t * (B[0] - A[0] + 320)} y1={24} x2={-140 + t * (B[0] - A[0] + 320)} y2={124} stroke="url(#w-brass)" strokeWidth={10} strokeLinecap="round" />
          <circle cx={-160 + t * (B[0] - A[0] + 320)} cy={24} r={8} fill="url(#w-brassR)" /><circle cx={-140 + t * (B[0] - A[0] + 320)} cy={124} r={8} fill="url(#w-brassR)" /></g>)}
        <line x1={-160} x2={B[0] - A[0] + 160} y1={4} y2={4} stroke="#d8c38f" strokeWidth={2} />
      </g> : null}
      {/* the pencil runs along the edge */}
      {run > 0 ? <g>
        <line x1={A[0]} y1={A[1]} x2={P[0]} y2={P[1]} stroke={C.pencil} strokeWidth={4} />
        {run < 1 || !S.on('gives', 20) ? <g transform={`translate(${P[0]},${P[1]}) rotate(-35)`}>
          <path d="M 0 0 L 9 -24 L -9 -24 Z" fill="#e2c49a" /><path d="M 0 0 L 3 -8 L -3 -8 Z" fill="#3a3a3a" />
          <rect x={-9} y={-200} width={18} height={176} fill="#3d6b47" stroke="#22402a" strokeWidth={1.5} />
        </g> : null}
      </g> : null}
      {tick > 0 ? <g opacity={tick}>
        <line x1={P[0]} x2={P[0]} y1={P[1] - 14} y2={P[1] + 14} stroke={C.ink} strokeWidth={4} />
        <text x={P[0] + 16} y={P[1] + 44} fontFamily={HAND} fontWeight={700} fontSize={40} fill={C.ink}>{IP.y}</text>
      </g> : null}
      {S.on('truth') ? <g opacity={li(S, 'truth', 10)}>
        <circle cx={s6x(IP.x)} cy={s6y(IP.true)} r={8} fill={C.blue} />
        <text x={s6x(IP.x) - 16} y={s6y(IP.true) - 18} textAnchor="end" fontFamily={HAND} fontWeight={700} fontSize={36} fill={C.blue}>{IP.true}</text>
      </g> : null}
    </svg>
    <In at="linear" x={1270} y={270}><Fm s={30}>y = y0 + (x − x0)(y1 − y0) / (x1 − x0)</Fm></In>
    <In at="at" x={1270} y={350}><Fm s={30} plain>{`x = ${fmt(IP.x)}, between (${IP.x0}, ${IP.y0})`}</Fm></In>
    <In at="at" d={8} x={1270} y={396}><Fm s={30} plain>{`and (${fmt(IP.x1)}, ${IP.y1}):`}</Fm></In>
    <In at="gives" x={1270} y={460}><Fm s={30} plain>{`${IP.y0} + (${IP.dx} × ${IP.dy}) ≫ 9`}</Fm></In>
    <In at="gives" d={10} x={1270} y={510}><Fm s={30} plain>{`= ${IP.y0} + ${IP.add} = `}</Fm><Fm s={38} w={700} c={C.brassL} plain>{String(IP.y)}</Fm></In>
    <In at="truth" x={1270} y={570}><Fm s={30} c={C.dim} plain>{`true ${IP.true}`}</Fm></In>
    <In at="alone" x={1440} y={570}><Fm s={30} c={C.dim} plain>{`· table alone ${IP.y0}`}</Fm></In>
    <In at="shift" x={1270} y={640}><Fm s={34} c={C.brassL} plain>÷ 512 is ≫ 9</Fm></In>
    <In at="worst" x={1270} y={720}><Fm s={30} plain>{'worst over the range: '}</Fm><Fm s={30} plain c="#e88a7e">{String(Math.round(L.eCtr))}</Fm><Fm s={30} plain>{' → '}</Fm><Fm s={36} w={700} plain c={C.greenL}>{String(Math.round(L.eLin))}</Fm></In>
    {S.on('line') ? <Vernier err={S.on('worst') ? lerp(L.eCtr, L.eLin, ez(S, 'worst', 20)) : L.eCtr} budget={50} max={300} o={li(S, 'line', 10)} x={1400} y={860} label="error" /> : null}
    {S.on('line') ? <div style={{position: 'absolute', left: 1400, top: 822, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, opacity: li(S, 'line', 10), whiteSpace: 'nowrap'}}>× 1,000 · budget 50, for example</div> : null}
    <Illus x={190} y={935} t="parallel rule: illustration" at="linear" />
  </>;
};

// ================================================================ S0507 Pins and thread
const KN = L.knots as number[][], EV = L.even as number[][];
const PL7 = {x0: 200, x1: 1300, y0: 296, y1: 866};
const s7x = d3.scaleLinear().domain([-3142, 3142]).range([PL7.x0, PL7.x1]);
const s7y = d3.scaleLinear().domain([-1080, 1080]).range([PL7.y1, PL7.y0]);
export const S0507: React.FC = () => {
  const S = useS();
  const jump = S.on('even') ? ez(S, 'even', 16) : 0;
  const pins = KN.map((k, i) => [lerp(k[0], EV[i][0], jump), lerp(k[1], EV[i][1], jump)]);
  const placed = (i: number) => S.on('points') ? clamp01((since(S, 'points') - i * 4) / 8) : 0;
  const thread = S.on('points', 52) ? li(S, 'points', 24, 52) : 0;
  const truth = d3.range(-3142, 3143, 12).map(x => [s7x(x), s7y(1000 * Math.sin(x / 1000))] as [number, number]);
  // the shaded gaps between thread and curve
  const gaps = pins.slice(0, -1).map((p, i) => {
    const q = pins[i + 1], xs = d3.range(p[0], q[0], Math.max(4, (q[0] - p[0]) / 40)).concat([q[0]]);
    const top = xs.map(x => [s7x(x), s7y(1000 * Math.sin(x / 1000))] as [number, number]);
    const lin = xs.slice().reverse().map(x => [s7x(x), s7y(p[1] + (x - p[0]) * (q[1] - p[1]) / (q[0] - p[0]))] as [number, number]);
    return d3.line()([...top, ...lin])! + 'Z';
  });
  return <>
    <H>Put the points where it bends</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <Sheet x={150} y={240} w={1200} h={680} seed="pins" border={false}>{null}</Sheet>
      <line x1={PL7.x0} x2={PL7.x1} y1={s7y(0)} y2={s7y(0)} stroke={rgba(C.ink, 0.4)} strokeWidth={2} />
      <path d={d3.line()(truth)!} fill="none" stroke={rgba(C.blue, 0.8)} strokeWidth={4} />
      {S.on('e23') || S.on('even') ? <g opacity={S.on('even') ? 1 : li(S, 'e23', 10)}>{gaps.map((d, i) => <path key={i} d={d} fill={rgba(C.red, 0.8)} stroke={C.red} strokeWidth={1} />)}</g> : null}
      {thread > 0 ? <path d={d3.line()(pins.map(p => [s7x(p[0]), s7y(p[1])] as [number, number]))!} fill="none" stroke="#7a1f18" strokeWidth={2.5} strokeDasharray={`${thread * 3000} 3000`} /> : null}
      {pins.map((p, i) => placed(i) > 0 ? <g key={i} transform={`translate(${s7x(p[0])},${s7y(p[1]) - 30 * (1 - placed(i))})`} opacity={placed(i)}>
        <line x1={0} y1={0} x2={8} y2={-26} stroke="#9aa0a6" strokeWidth={3} />
        <circle cx={9} cy={-30} r={9} fill={C.red} stroke="#7a1f18" strokeWidth={1.5} />
      </g> : null)}
    </svg>
    <In at="input" x={1390} y={290}><Fm s={30} plain>explicit table: store x and y</Fm></In>
    <In at="input" d={10} x={1390} y={338}><Fm s={28} c={C.dim} plain>{`${KN.length} rows: ${KN.length * 4} bytes, against ${CX.length * 2}`}</Fm></In>
    <In at="search" x={1390} y={410}><Fm s={30} c={C.brassL} plain>search for the row</Fm></In>
    <In at="e23" x={1390} y={500}><Fm s={28} plain>{`${KN.length} points placed for equal error:`}</Fm></In>
    <In at="e23" d={8} x={1390} y={544}><Fm s={30} plain>{'worst '}</Fm><Fm s={38} w={700} c={C.greenL} plain>{String(Math.round(L.eMine))}</Fm><Fm s={22} c={C.dim} plain>{'  (our own placing)'}</Fm></In>
    <In at="even" x={1390} y={620}><Fm s={28} plain>{`the same ${KN.length}, evenly spaced:`}</Fm></In>
    <In at="even" d={8} x={1390} y={664}><Fm s={30} plain>{'worst '}</Fm><Fm s={38} w={700} c="#e88a7e" plain>{String(Math.round(L.eEven))}</Fm></In>
    <Note at="calib" x={1390} y={740} s={28} w={420}>calibration tables: temperature → offset</Note>
    <Illus x={170} y={948} t="pins and thread: illustration" at="points" />
  </>;
};
