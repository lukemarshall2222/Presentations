// Close (S0801, S0802): the questions, and the mill again with its thread whole.
import React from 'react';
import {C, FONT, H, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {M} from '../palette';
import {V} from '../values';
import {CX, Mill} from '../mill';
import {stitches} from '../pixfont';
import {Lab, P2, Slip, Thread, Tick, Weave, clamp01, crv, ez, hang, io, lerp, pulse, shade, since} from '../motifs';
import {QCoil, QM, Shuttle} from './a';

// ================================================================ S0801 Ask before you build
export const S0801: React.FC = () => {
  const S = useS();
  const L = 130, MID = 930, R = 1730, Y = 244, HH = 700;
  const open = io(S, 't0', 50, 10), q = (k: string, d = 26) => ez(S, k, d, 4);
  const qs: [string, string][] = [['q1', 'One device, or many?'], ['q2', 'Steady, or in bursts?'], ['q3', "What if it can't connect?"], ['q4', 'How precise?'], ['q5', 'Where will it live?'], ['q6', 'What powers it?'], ['q7', 'What if it fails?'], ['q8', "Who's it for?"]];
  const ink = '#5d6b86', sw = 5;
  // each answer draws one more piece of the plan; p runs along its lines
  const D = ({d, k, dl = 0, c = ink, w = sw}: {d: string; k: string; dl?: number; c?: string; w?: number}) => S.on(k, 4 + dl) ? <path d={d} pathLength={1} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 1" strokeDashoffset={1 - ez(S, k, 30, 4 + dl)} /> : null;
  const num = (x: number, y: number, i: number) => { const p = ez(S, 'num', 12, 6 + i * 7); return p > 0 ? <g key={i} opacity={p} transform={`translate(${x},${y + (1 - p) * -24})`}><rect x={-33} y={-22} width={66} height={44} rx={5} fill="#fff8e8" stroke={M.red} strokeWidth={4} /><text y={10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={27} fill={M.red}>B/s</text></g> : null; };
  const GX = 990, GY = 880;
  return <>
    <H>Ask before you build</H>
    <Svg>
      {/* the order book */}
      <rect x={lerp(MID - 4, L - 22, open)} y={Y - 12} width={R + 22 - lerp(MID - 4, L - 22, open)} height={HH + 34} rx={14} fill={M.brickLo} stroke="#2d1817" strokeWidth={5} transform={`translate(${lerp(-370, 0, open)},0)`} />
      <g transform={`translate(${lerp(-370, 0, open)},0)`}>
        {[0, 1, 2].map(i => <rect key={i} x={lerp(MID, L - 4, open) + i * 5} y={Y + 6 - i * 3} width={R - 4 - lerp(MID, L - 4, open) - i * 10} height={HH} rx={5} fill={i === 2 ? M.linen : M.linenLo} stroke="#b7aa90" strokeWidth={2} opacity={1} />)}
        <defs><linearGradient id="gut801" x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity={0} /><stop offset="0.5" stopColor="#000" stopOpacity={0.28} /><stop offset="1" stopColor="#000" stopOpacity={0} /></linearGradient></defs>
        <rect x={MID - 50} y={Y} width={100} height={HH} fill="url(#gut801)" opacity={open} />
        <path d={Array.from({length: 8}, (_, i) => `M ${L + 110} ${Y + 92 + i * 80} H ${MID - 60}`).join('')} stroke="#d8cbb2" strokeWidth={3} opacity={clamp01(open * 8 - 7)} /><path d={`M ${L + 92} ${Y + 4} V ${Y + HH - 6}`} stroke={rgba(M.red, 0.5)} strokeWidth={4} opacity={clamp01(open * 8 - 7)} />
        {/* the cover turning over */}
        {open < 1 ? <g transform={`translate(${MID},0) scale(${Math.cos(open * Math.PI).toFixed(3)},1)`}><rect x={0} y={Y - 12} width={R - MID + 22} height={HH + 34} rx={14} fill={open < 0.5 ? M.brick : '#8a7a62'} stroke="#2d1817" strokeWidth={5} />{open < 0.5 ? <g><rect x={150} y={Y + 190} width={500} height={170} rx={10} fill={M.linen} stroke={M.gold} strokeWidth={8} /><text x={400} y={Y + 298} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={66} fill={M.ink}>Orders</text></g> : null}</g> : null}
      </g>
      {/* the plan opposite, a piece for each question */}
      {open >= 1 ? <g>
        <D k="q1" d={`M ${GX} ${GY} V 430 L ${GX + 115} 350 L ${GX + 230} 430 L ${GX + 345} 350 L ${GX + 460} 430 L ${GX + 575} 350 L ${GX + 690} 430 V ${GY} Z`} w={6} />
        <D k="q1" dl={18} d={`M ${GX + 40} 338 L ${GX + 115} 290 L ${GX + 230} 366 L ${GX + 345} 290 L ${GX + 460} 366 L ${GX + 575} 290 L ${GX + 660} 346`} w={3} />
        <D k="q2" d={`M ${GX + 40} ${GY - 6} V 700 H ${GX + 170} V ${GY - 6} M ${GX + 60} 740 H ${GX + 150} M ${GX + 60} 780 H ${GX + 150} M ${GX + 72} 690 a 34 34 0 1 1 66 0`} />
        <D k="q2" dl={10} d={`M ${GX + 176} 730 q 26 -14 52 0 t 52 0 M ${GX + 176} 764 q 26 -14 52 0 t 52 0`} />
        <D k="q3" d={`M ${GX + 440} 590 H ${GX + 660} M ${GX + 456} 590 v 22 M ${GX + 644} 590 v 22 M ${GX + 464} 584 v -54 h 40 v 54 M ${GX + 526} 584 v -54 h 40 v 54 M ${GX + 588} 584 v -54 h 40 v 54 M ${GX + 464} 548 h 40 M ${GX + 464} 566 h 40 M ${GX + 526} 548 h 40 M ${GX + 526} 566 h 40 M ${GX + 588} 548 h 40 M ${GX + 588} 566 h 40`} />
        <D k="q4" d={`M ${GX + 285} ${GY - 6} V 712 H ${GX + 395} V ${GY - 6} M ${GX + 340} 704 a 44 44 0 1 1 0.1 0 M ${GX + 340} 660 l 20 -28 M ${GX + 306} 660 h 8 M ${GX + 366} 660 h 8`} />
        <D k="q5" d={`M ${GX + 60} 600 V 510 a 48 48 0 0 1 96 0 V 600 Z M ${GX + 108} 464 V 600 M ${GX + 60} 540 H ${GX + 156}`} />
        <D k="q6" d={`M ${GX + 220} 600 V 510 H ${GX + 320} V 600 Z M ${GX + 240} 510 v -16 h 18 v 16 M ${GX + 282} 510 v -16 h 18 v 16 M ${GX + 238} 556 h 22 M ${GX + 280} 556 h 22 M ${GX + 291} 545 v 22`} />
        <D k="q7" d={`M ${GX + 348} 540 q 2 -54 32 -54 q 30 0 32 54 Z M ${GX + 380} 486 v -18 M ${GX + 372} 548 a 8 8 0 1 0 16 0`} />
        <D k="q8" d={`M ${GX + 450} ${GY - 6} V 690 H ${GX + 640} V ${GY - 6} M ${GX + 470} 710 H ${GX + 620} V 790 H ${GX + 470} Z M ${GX + 480} 758 h 30 l 10 -26 l 14 44 l 12 -18 h 60 M ${GX + 484} 826 h 16 M ${GX + 524} 826 h 16 M ${GX + 564} 826 h 16 M ${GX + 604} 826 h 16`} />
        {S.on('num') ? <g opacity={ez(S, 'num', 12)}><path d={`M ${GX + 172} 800 H ${GX + 284} M ${GX + 396} 800 H ${GX + 448} M ${GX + 396} 740 C ${GX + 430} 720, ${GX + 420} 640, ${GX + 470} 596`} stroke={M.gold} strokeWidth={8} fill="none" strokeLinecap="round" /></g> : null}
        {num(GX + 228, 800, 0)}{num(GX + 436, 662, 1)}{num(GX + 422, 830, 2)}
      </g> : null}
    </Svg>
    {open >= 1 ? qs.map(([k, t], i) => { const p = q(k, 16); return p > 0 ? <div key={k} style={{position: 'absolute', left: L + 112, top: Y + 40 + i * 80, width: 620, fontFamily: FONT, fontWeight: 700, fontSize: 40, lineHeight: '52px', color: M.ink, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`}}>{t}</div> : null; }) : null}
    {open >= 1 ? qs.map(([k], i) => S.on(k) ? <div key={k} style={{position: 'absolute', left: L + 28, top: Y + 40 + i * 80, width: 52, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 36, lineHeight: '52px', color: M.red, opacity: q(k, 10)}}>{i + 1}</div> : null) : null}
    <Illus x={1640} y={170} />
  </>;
};

// ================================================================ S0802 Will it keep up?
const CELL = 15, COLS = 101, ROWS = 13, CLX = 100, CLY = 766, TC = 3, TR = 3;
export const S0802: React.FC = () => {
  const S = useS();
  const k = 0.463, ty = 66 - 40 * k;
  const sc = (x: number, y: number): P2 => [960 + (x - 1900) * k, ty + y * k];
  const lev = io(S, 'lev', 16), run = ez(S, 'lev', 24, 10), all = run;
  const each = (c: string) => Math.max(S.on(c) ? lerp(1, 0.4, ez(S, c, 20, 50)) : 0, all);
  const taut = ez(S, 'lev', 46, 8);
  // the cloth grows from the left as the shuttle goes back and forth; the question mark's columns come last
  const text = 'Will It Keep Up?', all15 = stitches(text), qCol = TC + 15 * 6;
  const f0 = S.at('lev', 40), f1 = S.at('title', -4);
  const front = S.f < f0 ? 0 : S.f < f1 ? (S.f - f0) / (f1 - f0) * (qCol - 1) : qCol - 1 + clamp01((S.f - f1 - 14) / 16) * (COLS - qCol + 1);
  const letters = new Map(all15.map(([r, c, i]) => [`${r + TR}-${c + TC}`, i]));
  const qp = S.on('title', -4) ? clamp01((S.f - f1 - 4) / 24) : 0;          // how much of the floor thread has been taken up
  const color = (r: number, c: number) => { if (c >= front) return null; const l = letters.get(`${r}-${c}`); if (l === undefined) return M.tealLo; return l === 15 ? M.goldHi : M.linen; };
  const fx = CLX + front * CELL;
  const sy = CLY + ROWS * CELL / 2 + Math.sin(S.f * 0.75) * (ROWS * CELL / 2 - 14);
  const q: P2 = [1532, 862];
  const loose = QM.map(([x, y]) => [q[0] + x * 1.12, q[1] + y * 1.12] as P2).reverse();
  const A = sc(350, 760), B = sc(640, 760), Z = sc(3400, 1080);
  const slips: [string, string, number, number][] = [['k', 'Share the wires.', 204, 262], ['s', 'Mind the noise.', 474, 246], ['f', 'Spread the writes.', 1290, 284], ['d', 'Count the dots.', 1600, 246]];
  const tick = (i: number) => ez(S, 'pick', 12, i * 9);
  return <>
    <Svg>
      <g transform={`translate(${960 - 1900 * k},${ty}) scale(${k})`}>
        <Mill t={S.f} lever={lev} on={{buttons: each('k'), screen: each('d'), store: each('f'), sensor: each('s'), comb: all, spin: all, gate: all}} links={taut} shelf={4 + run * Math.min(6, since(S, 'lev') / 50)} shown={1} dark={0.25 * (1 - all)} />
      </g>
      {taut > 0 ? <g><Thread d={hang(...A, ...B, 2)} p={taut} w={9} flow={S.f * 2} />{S.on('lev', 30) ? <Thread d={crv([Z, [Z[0] + 70, Z[1] + 60], [1815, 690], [1800, 738], [Math.min(1770, fx + 190), 752], front < COLS ? [fx + 40, sy] : [fx - 4, 800]])} w={8} c={M.teal} p={ez(S, 'lev', 20, 30)} flow={S.f * 3} /> : null}</g> : null}
      {/* the cloth that comes off the end */}
      {front > 0 ? <g><rect x={CLX - 12} y={CLY - 12} width={fx - CLX + 14} height={ROWS * CELL + 24} rx={4} fill="#10141d" /><Weave x={CLX} y={CLY} rows={ROWS} cols={COLS} cell={CELL} color={color} back={null} /></g> : null}
      {/* the thread that snapped at the start, still on the floor: the shuttle takes it up last */}
      {qp < 1 ? <g><Thread d={crv(loose)} w={19} p={1 - qp} />{qp < 0.4 ? <QCoil x={q[0] + 4} y={q[1] + 82} w={11} p={1 - qp * 2.5} /> : null}</g> : null}
      {S.on('lev', 40) && front < COLS ? <g transform={`rotate(90, ${fx + 30}, ${sy})`}><Shuttle x={fx + 30} y={sy} s={0.8} /></g> : null}
      {[['buttons', 'k', 204], ['sensor', 's', 474], ['storage', 'f', 1290], ['screen', 'd', 1600]].map(([, , x], i) => <Tick key={i} x={Number(x)} y={716} s={28} p={tick(i)} />)}
    </Svg>
    {slips.map(([c, t, x, w]) => <Slip key={c} x={x - w / 2} y={622} w={w} s={25} at={c} pin lines={[{t: <span style={{fontFamily: FONT, fontWeight: 800, marginLeft: -8}}>{t}</span>}]} />)}
    <Slip x={630} y={622} w={500} s={25} at="flow" lines={[{t: <span style={{fontFamily: FONT, fontWeight: 800}}>Follow the data, and</span>}, {t: <span style={{fontFamily: FONT, fontWeight: 800, color: S.on('num') ? M.red : M.ink}}>put a number on every link.</span>}]} />
    <Illus x={1660} y={18} />
  </>;
};
void C; void CX; void Lab; void V; void pulse; void shade;
