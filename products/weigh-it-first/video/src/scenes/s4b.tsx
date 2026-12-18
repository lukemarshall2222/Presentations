// Speed, second half part two (S0406 to S0409): less inside the loop, then unrolling.
import React from 'react';
import {tile} from '@remotion/effects/tile';
import {C, FONT, H, HAND, MONO, Svg, rgba, useS, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {V, n} from '../values';
import {Bullets, Code, CODE, Lab, Pane, clamp01, ez, lerp, li, paintC, since, smooth} from '../motifs';
import {BootSide, DryBag, Hut, Pack, STROKE, packPt} from '../world';

const LCD = V.lcd, UN = V.unroll;

// ================================================================ S0406 Already in order
const DRIVER3 = `void LcdWriteBuffer(uint16_t* buffer, uint32_t bufLength) {
  uint8_t *byteBuffer = (uint8_t *) buffer;  // only if the byte order matches
  bufLength = bufLength * 2;                 // now counts bytes
  IoClear(LCD_SELECT_N);
  while (bufLength) {
    IoWriteBusByte(LCD_BUS, *byteBuffer);
    bufLength--; byteBuffer++;
  }
  IoSet(LCD_SELECT_N);
}`;
const LO = '#d9b779', HI = '#c96a3b';
const Hammer: React.FC<{x: number; y: number; a: number}> = ({x, y, a}) => (
  <g transform={`translate(${x},${y}) rotate(${a})`}>
    <rect x={-6} y={-150} width={12} height={130} rx={5} fill="#a0703f" stroke={STROKE} strokeWidth={2.5} />
    <rect x={-34} y={-24} width={68} height={30} rx={5} fill="#9aa3a8" stroke={STROKE} strokeWidth={3} />
  </g>
);
export const S0406: React.FC = () => {
  const S = useS();
  // left: every pass the hammer cracks one 16-bit tile into its two bytes
  const pass = 30, sinceS = since(S, 'shift');
  const k = S.on('shift') ? Math.floor(sinceS / pass) : -1;
  const ph = S.on('shift') ? (sinceS % pass) / pass : 0;
  const strike = ph < 0.4 ? -50 + 50 * smooth(ph / 0.4) : ph < 0.5 ? 0 : -50 * smooth((ph - 0.5) / 0.5);
  const crack = ph >= 0.4 ? smooth(clamp01((ph - 0.4) / 0.3)) : 0;
  const TX = 360, TY = 830;
  // right: bytes walk out of the pack in order; at {order} a chip that stores the halves the other way round
  const walk = S.on('bytes') ? since(S, 'bytes') : -1;
  const swapped = S.on('order', 10) && !S.on('order', 100);
  const PX = 1120, PY = 940, PS = 0.42;
  const top = packPt(PX, PY, PS, 290, 300);
  const byteAt = (j: number) => { const t = (walk - j * 10) / 60; return t; };
  return <>
    <H>Less work inside the loop</H>
    <Code x={100} y={186} w={1290} s={26} code={DRIVER3} at="t0" hl={[{at: 'bytes', a: 1, b: 2}, {at: 'order', a: 1}, {at: 'down', a: 6}, {at: 'widen', a: 0}]} />
    <Bullets x={1430} y={196} w={420} s={26} gap={14} items={[
      {at: 'bytes', t: 'no shifts, no masks'},
      {at: 'down', t: 'count down to zero'},
      {at: 'ifs', t: 'no ifs inside the loop'},
      {at: 'widen', t: <>length widened to 32 bits: a screen is {n(LCD.px)} pixels</>},
    ]} />
    <Svg>
      {/* left: the tile and the hammer */}
      {S.on('shift') ? <g>
        <line x1={120} x2={760} y1={TY + 54} y2={TY + 54} stroke={C.line} strokeWidth={4} />
        <g transform={`translate(${TX - 90 - crack * 30},${TY})`}><rect x={0} y={-50} width={90} height={100} rx={8} fill={HI} stroke={STROKE} strokeWidth={3} /><text x={45} y={12} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={24} fill="#1d1a14">hi</text></g>
        <g transform={`translate(${TX + crack * 30},${TY})`}><rect x={0} y={-50} width={90} height={100} rx={8} fill={LO} stroke={STROKE} strokeWidth={3} /><text x={45} y={12} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={24} fill="#1d1a14">lo</text></g>
        {crack > 0 && crack < 1 ? <path d={`M ${TX} ${TY - 50} l -8 30 l 12 20 l -8 30 l 6 20`} fill="none" stroke="#fff" strokeWidth={3} opacity={1 - crack} /> : null}
        <Hammer x={TX + 70} y={TY - 52} a={strike} />
        {/* bytes already cracked, waiting on the bus */}
        {Array.from({length: Math.min(4, Math.max(0, k))}, (_, j) => <g key={j}>
          <rect x={560 + j * 50} y={TY + 4} width={22} height={40} rx={4} fill={LO} stroke={STROKE} strokeWidth={2} />
          <rect x={584 + j * 50} y={TY + 4} width={22} height={40} rx={4} fill={HI} stroke={STROKE} strokeWidth={2} />
        </g>)}
      </g> : null}
      {/* right: the pack, the bytes walking out in order */}
      {S.on('bytes') ? <g opacity={ez(S, 'bytes', 14)}>
        <Pack x={PX} y={PY} s={PS} />
        <line x1={top.x} x2={1840} y1={TY + 54} y2={TY + 54} stroke={C.line} strokeWidth={4} />
        {Array.from({length: 7}, (_, i) => Math.max(0, Math.floor((walk - 60) / 10)) + i).map(j => {
          const t = byteAt(j); if (t < 0 || t > 1) return null;
          const lo = j % 2 === 0;
          const c = swapped ? (lo ? HI : LO) : (lo ? LO : HI);
          return <g key={j}>
            <rect x={lerp(top.x, 1820, t)} y={TY + 4} width={34} height={44} rx={5} fill={c} stroke={swapped ? C.red : STROKE} strokeWidth={swapped ? 4 : 2} />
            <text x={lerp(top.x, 1820, t) + 17} y={TY + 33} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={20} fill="#1d1a14">{(swapped ? !lo : lo) ? 'lo' : 'hi'}</text>
          </g>;
        })}
      </g> : null}
    </Svg>
    {S.on('shift') ? <Lab x={120} y={700} s={24} c={C.dim} o={li(S, 'shift', 10)}>every pass: shift, mask</Lab> : null}
    {S.on('bytes') ? <Lab x={1240} y={700} s={24} c={C.dim} o={li(S, 'bytes', 10)}>already in order: just send them</Lab> : null}
    {swapped ? <Lab x={1520} y={760} s={24} c={C.red} anchor="m">a chip that stores the halves the other way round</Lab> : null}
    <Illus x={100} y={968} />
  </>;
};

// ================================================================ shared: a line of boot prints with map checks
const Print: React.FC<{x: number; y: number; o?: number; red?: boolean; left?: boolean; s?: number}> = ({x, y, o = 1, red, left, s = 1}) => (
  <g transform={`translate(${x},${y + (left ? -18 : 18) * s}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={0} rx={30} ry={13} fill={red ? rgba(C.red, 0.35) : 'none'} stroke={red ? C.red : C.brownL} strokeWidth={3} strokeDasharray={red ? '6 5' : undefined} />
    <ellipse cx={-34} cy={0} rx={10} ry={10} fill="none" stroke={red ? C.red : C.brownL} strokeWidth={3} />
    {[-14, 0, 14].map(t => <line key={t} x1={t} x2={t} y1={-8} y2={8} stroke={red ? C.red : C.brownL} strokeWidth={2} />)}
  </g>
);
const MapIcon: React.FC<{x: number; y: number; o?: number; s?: number}> = ({x, y, o = 1, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M -24 -16 L -8 -22 L 8 -16 L 24 -22 L 24 16 L 8 22 L -8 16 L -24 22 Z" fill={C.paper} stroke={STROKE} strokeWidth={2.5} />
    <path d="M -8 -22 L -8 16 M 8 -16 L 8 22" stroke="#b6a986" strokeWidth={2} />
    <path d="M -18 8 Q -4 -10 16 0" fill="none" stroke={C.red} strokeWidth={2.5} strokeDasharray="4 3" />
  </g>
);

// ================================================================ S0407 A glance at every step (pause)
export const S0407: React.FC = () => {
  const S = useS();
  const N = 10, X0 = 220, DX = 130, Y = 720;
  // prints appear one at a time from {ten}; the last lands well before the question
  const every = Math.max(1, (S.at('q') - S.at('ten', 10)) / N);
  const shown = S.on('ten') ? Math.min(N, Math.floor((S.f - S.at('ten', 10)) / every) + 1) : 0;
  const lastAge = S.on('ten') ? (S.f - S.at('ten', 10)) - (shown - 1) * every : 0;
  return <>
    <H>Pause: how much faster?</H>
    <Bullets x={100} y={200} w={1720} s={28} gap={14} items={[
      {at: 'ten', t: <>each pass: about {UN.per_byte} instructions to send one byte; {UN.overhead} of them are the loop's own (count down, check for zero)</>},
      {at: 'unroll', t: 'unroll: send two bytes each pass'},
      {at: 'q', t: 'how much faster?', c: C.orange},
    ]} />
    <Svg>
      {Array.from({length: shown}, (_, i) => {
        const fresh = i === shown - 1 && lastAge < 12 ? lastAge / 12 : 1;
        return <g key={i}>
          <Print x={X0 + i * DX} y={Y} left={i % 2 === 0} o={fresh} s={1.5} />
          <MapIcon x={X0 + i * DX} y={Y - 130} o={fresh} s={1.5} />
        </g>;
      })}
    </Svg>
    {S.on('two') ? <div style={{position: 'absolute', left: 1500, top: 830, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text, opacity: li(S, 'two', 12), whiteSpace: 'nowrap', background: 'rgba(12,17,15,0.85)', borderRadius: 10, padding: '6px 16px', border: `1.5px solid ${rgba(C.dim, 0.3)}`}}>{UN.overhead} of {UN.per_byte}</div> : null}
    {S.on('ten') ? <Lab x={X0 - 40} y={Y + 110} s={24} c={C.dim} o={li(S, 'ten', 10)}>one print: one byte sent · map: the loop's check</Lab> : null}
    <Ring x={1700} y={500} />
    <Illus x={100} y={968} />
  </>;
};

// ================================================================ S0408 Every other step
const UNROLLED = `  // bufLength still counts pixels: two bytes a pass
  IoClear(LCD_SELECT_N);
  while (bufLength) {
    IoWriteBusByte(LCD_BUS, *byteBuffer); byteBuffer++;
    IoWriteBusByte(LCD_BUS, *byteBuffer); byteBuffer++;
    bufLength--;
  }
  IoSet(LCD_SELECT_N);`;
export const S0408: React.FC = () => {
  const S = useS();
  const N = 10, X0 = 200, DX = 120, Y = 860, HUT = X0 + N * DX + 30;
  const tally = S.on('after', 10) ? UN.after : UN.before;
  const checks = ez(S, 'after', 20);
  // the ghost trail past the hut, then pulled back
  const ghostOut = ez(S, 'dbl', 40, 10), ghostBack = ez(S, 'once', 24, -50);
  const ghostN = Math.round(3 * ghostOut * (1 - ghostBack));
  return <>
    <H>Answer: about ten percent</H>
    <Bullets x={100} y={200} w={860} s={28} gap={16} items={[
      {at: 'before', t: <>before: two bytes = 2 × {UN.per_byte} = {UN.before}</>},
      {at: 'after', t: <>after: {UN.body} + {UN.body} + {UN.overhead} = {UN.after}</>},
      {at: 'half', t: <><b style={{color: C.orange}}>{UN.pct}% faster</b> (half the overhead is still there)</>},
      {at: 'dbl', t: 'double the count as well, and it sends twice the buffer', c: C.red},
    ]} />
    <Code x={950} y={190} w={920} s={26} code={UNROLLED} at="after" hl={[{at: 'after', a: 3, b: 4}, {at: 'trap', a: 0}, {at: 'dbl', a: 5, c: C.red}]} />
    <Svg>
      {Array.from({length: N}, (_, i) => <g key={i}>
        <Print x={X0 + i * DX} y={Y} left={i % 2 === 0} s={1.3} />
        <MapIcon x={X0 + i * DX} y={Y - 110} o={i % 2 === 1 ? 1 : 1 - checks} s={1.3} />
      </g>)}
      <Hut x={HUT + 60} y={Y + 30} s={0.9} />
      {Array.from({length: ghostN}, (_, i) => <Print key={'g' + i} x={HUT + 200 + i * DX * 0.8} y={Y} left={i % 2 === 0} red s={1.3} />)}
    </Svg>
    <Lab x={HUT + 60} y={Y + 70} s={22} c={C.dim} anchor="m">end of the buffer</Lab>
    <div style={{position: 'absolute', left: 100, top: 660, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text, whiteSpace: 'nowrap', background: 'rgba(12,17,15,0.85)', borderRadius: 10, padding: '6px 16px', border: `1.5px solid ${rgba(C.dim, 0.3)}`, opacity: ez(S, 'before', 12)}}>two bytes: <span style={{fontFamily: MONO, color: S.on('after', 10) ? C.mossL : C.text}}>{tally}</span> instructions</div>
    {S.on('dbl', 40) && ghostBack < 1 ? <Lab x={HUT + 300} y={Y - 160} s={24} c={C.red} anchor="m" o={1 - ghostBack} hand>reading past the end</Lab> : null}
    <Illus x={1640} y={968} />
  </>;
};

// ================================================================ S0409 One line, everywhere
const LINE = 'IoWriteBusByte(LCD_BUS, *byteBuffer); byteBuffer++;';
const UA = V.unrolled_all, FL = V.flash;
export const S0409: React.FC = () => {
  const S = useS();
  // the camera pulls back: the card shrinks; once its text is too small to read, tile repeats it across the panel
  const PW = 1400, PH = 600, PX = 100, PY = 300;
  const pull = ez(S, 'whole', 110, 10);
  const k = lerp(1, 0.07, pull);
  const cardW = 1040 * k, cardH = 90 * k;
  const tileOn = S.on('whole', 70) && !S.on('fast');
  // after the effect's few seconds, the same texture drawn plainly (cell for cell where tile put it), then dimmed behind the panes
  const texO = S.on('fast') ? lerp(0.95, 0.4, ez(S, 'fast', 24)) : 0;
  const gapW = cardW * 1.04, gapH = cardH * 1.6;
  const card = (a: number) => <svg width={PW} height={PH}>
    {/* near-transparent anchor: sets the tile's size (the source's alpha bounding box) */}
    <rect x={(PW - gapW) / 2} y={(PH - gapH) / 2} width={gapW} height={gapH} fill="#000" opacity={0.004} />
    <rect x={(PW - cardW) / 2} y={(PH - cardH) / 2} width={cardW} height={cardH} rx={10 * k} fill={rgba(C.paper, a)} />
    <text x={PW / 2} y={PH / 2 + 10 * k} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30 * k} fill={rgba(C.ink, a)}>{LINE}</text>
  </svg>;
  const texture = () => { const x0 = (PW - gapW) / 2, y0 = (PH - gapH) / 2, nx = Math.ceil(x0 / gapW) + 1, ny = Math.ceil(y0 / gapH) + 1, cells: React.ReactNode[] = [];
    for (let j = -ny; j <= ny; j++) for (let i = -nx; i <= nx; i++) {
      const x = x0 + i * gapW + (gapW - cardW) / 2, y = y0 + j * gapH + (gapH - cardH) / 2;
      if (x + cardW < 0 || x > PW || y + cardH < 0 || y > PH) continue;
      cells.push(<g key={i + ',' + j}><rect x={x} y={y} width={cardW} height={cardH} rx={10 * k} fill={C.paper} /><rect x={x + cardW * 0.06} y={y + cardH * 0.42} width={cardW * 0.88} height={Math.max(1, cardH * 0.16)} fill={C.ink} opacity={0.22} /></g>);
    }
    return <svg width={PW} height={PH} style={{position: 'absolute', left: PX, top: PY, opacity: texO}}>{cells}</svg>; };
  // the dry bag in the corner: moss shoots past 32 KB and off the top of the frame
  const BX = 1600, BY = 560, BW = 180, BH = 360;
  const fill = ez(S, 'flash', 50);
  const level = UA.flashes * fill; // in bags
  const topY = BY + BH - level * BH;
  return <>
    <H>Unroll it all?</H>
    {tileOn ? <Fx x={PX} y={PY} w={PW} h={PH} effects={[tile({horizontal: true, vertical: true})]}>{card(0.95)}</Fx>
      : S.on('fast') ? texture() : <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH}}>{card(0.95)}</div>}
    {S.on('whole') ? <div style={{position: 'absolute', left: PX, top: 200, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, whiteSpace: 'nowrap', opacity: li(S, 'whole', 12)}}>
      <span style={{fontFamily: MONO, background: CODE.bg, borderRadius: 8, padding: '2px 10px'}}>{paintC(LINE)}</span> × <b style={{color: C.orange}}>{n(UA.lines)}</b>
    </div> : null}
    <Svg>
      {S.on('flash') ? <g opacity={ez(S, 'flash', 12)}>
        {level > 1 ? <rect x={BX + 8} y={Math.max(-20, topY)} width={BW - 16} height={BY - Math.max(-20, topY)} fill={C.moss} opacity={0.92} /> : null}
        <DryBag x={BX} y={BY} w={BW} h={BH} cap={FL.size} bands={[{v: Math.min(1, level) * FL.size, c: C.moss}]} marks={[FL.size]} markLabel={() => '32 KB'} />
      </g> : null}
    </Svg>
    {S.on('flash', 30) ? <Lab x={BX - 30} y={BY + BH + 30} s={24} c={C.mossL} anchor="r" o={li(S, 'flash', 12, 30)}>at least {n(UA.min_bytes)} B: {UA.flashes} flashes</Lab> : null}
    <Pane at="fast" x={100} y={720} w={1000} s={28}>no loop, no checks: fastest, and enormous</Pane>
    <Pane at="trade" x={100} y={820} w={1300} s={28}>trades run both ways: short of code space? roll loops back up, turn macros back into functions</Pane>
    <Illus x={100} y={968} />
  </>;
};
