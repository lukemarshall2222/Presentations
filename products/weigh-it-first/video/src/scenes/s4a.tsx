// Speed, second half part one (S0401 to S0405): a faster loop.
import React from 'react';
import {C, FONT, H, HAND, MONO, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {V, n} from '../values';
import {Bullets, Code, ForEx, Lab, Pane, clamp01, ez, lerp, li, since, smooth, span} from '../motifs';
import {List, Pack, PackSide, Pencil, Pouch, SnackBar, STROKE, packPt} from '../world';

// ================================================================ S0401 Snack at the bottom
const LAYERS = ['#56676b', '#c9a46a', '#6f5a9c', '#a7b0b4'];
export const S0401: React.FC = () => {
  const S = useS();
  const GX = 600, GY = 880, PS = 1;
  // phases: walking; at {wait} two fetches from the bottom (boots stop, four ticks each); {pipe} prefetch in the hip
  // pocket; {branch} a fork, the prefetched bar wasted; {ram} the bar moved to the lid pocket, taken at walking pace
  const fW = S.at('wait'), cyc = 80, rise = 48;
  const inWait = S.on('wait') && !S.on('pipe');
  const wk = inWait ? (S.f - fW) % cyc : 0;
  const rising = inWait && wk < rise && (S.f - fW) < 2 * cyc;
  const tick = rising ? Math.min(4, Math.floor(wk / 12) + 1) : 0;
  const barY = rising ? lerp(-262, -560, wk / rise) : -262;
  const clockO = ez(S, 'wait', 12) * (1 - clamp01((S.f - fW - 2 * cyc) / 12)); // the clock goes once the two fetches are done
  // distance walked (scrolls the ground); stopped while a bar rises
  const walked = (g: number) => { let d = g; if (g > fW) { const t = Math.min(g, S.at('pipe')) - fW; d -= Math.min(2, Math.floor(t / cyc)) * rise + (Math.floor(t / cyc) < 2 ? Math.min(rise, t % cyc) : 0); } return d; };
  const dist = walked(S.f) * 4;
  const walking = rising ? 0 : 1;
  // the fork
  const fork = S.on('branch') && !S.on('ram');
  const forkP = ez(S, 'branch', 40);
  const turn = fork ? smooth(clamp01((since(S, 'branch') - 30) / 24)) : 0;
  const waste = fork ? clamp01((since(S, 'branch') - 40) / 16) : 0;
  // the prefetched bar in the hip pocket: taken every 34 frames, the next one already half out
  const pre = S.on('pipe') && !S.on('ram');
  const preK = pre ? (since(S, 'pipe') % 34) / 34 : 0;
  const hipBar = pre ? <g>
    <SnackBar x={34} y={-262 - (fork ? lerp(18, 0, waste) : lerp(0, 18, Math.min(1, preK * 3)))} s={0.45} a={-80} c={fork && waste > 0 ? C.red : '#c9572f'} />
  </g> : null;
  // after {ram}: the bar lives in the lid pocket and is taken without stopping
  const toLid = ez(S, 'ram', 26);
  const lidBar = S.on('ram') ? <SnackBar x={lerp(-90, -90, toLid)} y={lerp(-262, -604, toLid)} s={0.5} /> : null;
  const showCut = ez(S, 'mem', 16);
  const cut = <g opacity={showCut}>
    <rect x={-140} y={-520} width={100} height={290} rx={10} fill="#0e1513" stroke={STROKE} strokeWidth={2} />
    {LAYERS.map((c, i) => <rect key={i} x={-134} y={-512 + i * 56} width={88} height={48} rx={6} fill={c} opacity={0.9} />)}
    {!S.on('ram') ? <SnackBar x={-90} y={barY} s={0.55} o={rising || !inWait ? 1 : 1} /> : null}
  </g>;
  return <>
    <H>Keep the snacks in the hip pocket</H>
    <Svg>
      {/* the trail, scrolling; at {branch} it forks */}
      <line x1={110} x2={fork ? lerp(1100, 900, forkP) : 1100} y1={GY + 4} y2={GY + 4} stroke="#3a3328" strokeWidth={10} strokeLinecap="round" />
      {fork ? <g opacity={forkP}>
        <path d={`M 900 ${GY + 4} L 1100 ${GY - 60}`} stroke="#3a3328" strokeWidth={10} strokeLinecap="round" />
        <path d={`M 900 ${GY + 4} L 1100 ${GY + 70}`} stroke="#3a3328" strokeWidth={10} strokeLinecap="round" />
      </g> : null}
      {Array.from({length: 12}, (_, i) => { const x = 110 + ((i * 90 - dist) % 1080 + 1080) % 1080; return x < 1090 ? <path key={i} d={`M ${x} ${GY - 2} l 5 -14 m 4 14 l 4 -10`} stroke="#4f5a22" strokeWidth={3} fill="none" /> : null; })}
      <g transform={`rotate(${turn * 8} ${GX} ${GY})`}>
        <PackSide x={GX} y={GY} s={PS} step={dist / 140} walking={walking} clip={cut} hip={hipBar} hipGlow={fork && waste > 0 ? 1 : 0} lidItems={lidBar} />
      </g>
      {/* the clock in the corner: one tick per layer */}
      <g transform="translate(1000,300)" opacity={clockO}>
        <circle r={62} fill="#e9e3d2" stroke={STROKE} strokeWidth={4} />
        {[0, 1, 2, 3].map(i => <path key={i} d={`M 0 0 L ${Math.sin(i * Math.PI / 2) * 56} ${-Math.cos(i * Math.PI / 2) * 56} A 56 56 0 0 1 ${Math.sin((i + 1) * Math.PI / 2) * 56} ${-Math.cos((i + 1) * Math.PI / 2) * 56} Z`} fill={i < tick ? rgba(C.orange, 0.8) : 'none'} />)}
        <text x={0} y={18} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={52} fill={C.ink}>{tick || ''}</text>
      </g>
    </Svg>
    {S.on('wait') && clockO > 0 ? <Lab x={1000} y={396} s={22} c={C.dim} anchor="m" o={clockO}>idle cycles</Lab> : null}
    {fork && waste > 0 ? <Lab x={GX + 80} y={GY - 330} s={24} c={C.red} o={waste} hand>wasted</Lab> : null}
    {S.on('wait') && !S.on('pipe') ? <Lab x={GX - 300} y={GY - 600} s={24} c={C.orange} o={ez(S, 'wait', 12)} hand>boots wait</Lab> : null}
    {S.on('ram') ? <Lab x={GX - 300} y={GY - 640} s={24} c={C.skyL} o={toLid} hand>in the lid: RAM</Lab> : null}
    <Bullets x={1180} y={200} w={660} s={27} gap={14} items={[
      {at: 'reg', t: '1 optimiser on · 2 busy values in registers · 3 mind the memory'},
      {at: 'wait', t: 'flash with 4 wait states: 4 idle cycles per fetch'},
      {at: 'pipe', t: 'a pipeline hides some, until a branch or a call'},
      {at: 'ram', t: <>copy a hot function to RAM (for example a <span style={{fontFamily: MONO}}>ramfunc</span> keyword)</>},
    ]} />
    <Illus x={100} y={968} />
  </>;
};

// ================================================================ S0402 The top bit spreads
const SX = V.sext;
export const S0402: React.FC = () => {
  const S = useS();
  const X0 = 196, CW = 47, Y = 470, CH = 84;
  const cellX = (i: number) => X0 + i * CW + Math.floor(i / 8) * 8; // i = 0 is the top bit
  const shown = ez(S, 'small', 16);
  const stepN = S.on('stretch') ? Math.min(SX.steps, Math.floor(since(S, 'stretch') / 22) + 1) : 0;
  const stepP = !S.on('stretch') ? 0 : since(S, 'stretch') / 22 >= SX.steps ? 1 : clamp01((since(S, 'stretch') % 22) / 14); // each byte fills once, then stays
  const bitOn = (i: number) => {
    if (i >= 24) return 1;
    const byte = 2 - Math.floor(i / 8); // 0 = the byte just above the value
    if (byte < stepN - 1) return 1;
    if (byte === stepN - 1) return stepP;
    return 0;
  };
  const roll = ez(S, 'big', 30);
  return <>
    <H>The same bits, read two ways</H>
    <Svg>
      <g opacity={shown}>
        {Array.from({length: 32}, (_, i) => { const on = bitOn(i); return <g key={i}>
          <rect x={cellX(i)} y={Y} width={CW - 4} height={CH} rx={6} fill={i >= 24 ? rgba(C.orange, 0.85) : rgba(C.orange, 0.85 * on)} stroke={i >= 24 ? STROKE : C.line} strokeWidth={2.5} />
          <text x={cellX(i) + (CW - 4) / 2} y={Y + CH / 2 + 12} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={32} fill={on > 0.5 ? '#1d1a14' : C.dim}>{on > 0.5 ? '1' : '0'}</text>
        </g>; })}
        {[0, 8, 16, 24].map(b => <text key={b} x={cellX(b) + 4 * CW - 2} y={Y + CH + 36} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.dim}>byte {4 - b / 8}</text>)}
        <path d={`M ${cellX(24)} ${Y - 16} L ${cellX(24)} ${Y - 28} L ${cellX(31) + CW - 4} ${Y - 28} L ${cellX(31) + CW - 4} ${Y - 16}`} fill="none" stroke={C.orange} strokeWidth={3} />
      </g>
      {/* the top bit, copied up a byte at a time */}
      {S.on('stretch') && stepN <= SX.steps && stepP < 1 ? (() => { const byte = stepN - 1; const fromX = cellX(24 - byte * 8) + CW / 2, toX = cellX(16 - byte * 8) + 4 * CW; return <path d={`M ${fromX} ${Y - 4} Q ${(fromX + toX) / 2} ${Y - 110} ${toX} ${Y - 4}`} fill="none" stroke={C.orange} strokeWidth={4} strokeDasharray="8 8" opacity={1 - stepP} />; })() : null}
    </Svg>
    <Lab x={cellX(28)} y={Y - 56} s={24} c={C.orange} anchor="m" o={shown}>an 8-bit value: <span style={{fontFamily: MONO}}>1111 1111</span></Lab>
    {S.on('stretch') ? <Lab x={cellX(0)} y={Y - 56} s={26} c={C.paper} o={li(S, 'stretch', 10)} style={{fontWeight: 800}}>+{Math.min(1, stepN)} instruction</Lab> : null}
    {/* read two ways: −1, then four billion; a small 1 beside it */}
    {S.on('sign') ? <div style={{position: 'absolute', left: 300, top: 690, height: 80, overflow: 'hidden', opacity: li(S, 'sign', 12), display: 'flex', alignItems: 'flex-start'}}>
      <div style={{transform: `translateY(${-roll * 80}px)`, display: 'flex', flexDirection: 'column', fontFamily: MONO, fontSize: 60, fontWeight: 800, lineHeight: '80px', color: C.paper, whiteSpace: 'nowrap'}}>
        <span>−1 <span style={{fontSize: 28, color: C.dim}}>signed</span></span><span style={{color: C.red}}>{n(SX.unsigned)} <span style={{fontSize: 28, color: C.dim}}>unsigned</span></span>
      </div>
    </div> : null}
    {S.on('cmp') ? <div style={{position: 'absolute', left: 1240, top: 700, opacity: li(S, 'cmp', 12), fontFamily: MONO, fontSize: 52, fontWeight: 800, color: roll > 0.5 ? C.mossL : C.paper, whiteSpace: 'nowrap'}}>{roll > 0.5 ? '1 is smaller' : '1'}</div> : null}
    <Bullets x={100} y={200} w={1720} s={28} gap={12} items={[
      {at: 'small', t: 'on a 32-bit chip, an 8- or 16-bit local may cost an extra instruction each time'},
      {at: 'one', t: 'stick to one type'},
    ]} />
    <Pane at="big" x={300} y={820} w={1200} s={30} nowrap><span style={{fontFamily: MONO}}>-1 &lt; 1u</span> → <b style={{color: C.red}}>false</b>: −1 becomes {n(SX.unsigned)}</Pane>
    <Illus x={1600} y={968} />
  </>;
};

// ================================================================ S0403 Off, out, on
const LCD = V.lcd;
const DRIVER = `void LcdWriteBuffer(uint16_t* buffer, uint16_t bufLength) {
  int i = 0;
  while (bufLength) {
    LcdWriteBus(buffer[i] & 0xFF);         // lower byte
    LcdWriteBus((buffer[i] >> 8) & 0xFF);  // upper byte
    i++;
    bufLength--;
  }
}
void LcdWriteBus(uint8_t data) {
  IoClear(LCD_SELECT_N);           // select the chip
  IoWriteBusByte(LCD_BUS, data);   // write to the I/O lines
  IoSet(LCD_SELECT_N);             // deselect the chip
}`;
/** The buckle counter: digits plus a scale running to 307,200. */
const BuckleCounter: React.FC<{x: number; y: number; v: number; o?: number}> = ({x, y, v, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 520, opacity: o, fontFamily: FONT, color: C.text}}>
    <div style={{fontSize: 22, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap'}}>buckles undone and done up</div>
    <div style={{fontFamily: MONO, fontSize: 46, fontWeight: 800, color: C.orange, whiteSpace: 'nowrap'}}>{n(Math.round(v))}</div>
    <div style={{position: 'relative', height: 16, background: '#1d2420', border: `2px solid ${C.line}`, borderRadius: 8, marginTop: 6}}>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${Math.min(100, 100 * v / LCD.selects)}%`, minWidth: v > 0 ? 3 : 0, background: C.orange, borderRadius: 8}} />
    </div>
    <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 20, color: C.dim, marginTop: 4}}><span>0</span><span>{n(LCD.selects)}</span></div>
  </div>
);
/** Cycles of off/out/on that speed up: returns phase within the current cycle and the cycles done. */
const cycles = (t: number) => { // t in frames since start; first cycle 36 frames, each one 8% quicker; once a cycle is
  // down to 2 frames the rate keeps climbing (several cycles a frame), so the counter races past 1,000
  let done = 0, at = 0, len = 36;
  while (at + len <= t && len > 2) { at += len; done++; len = len * 0.92; }
  if (len > 2) return {done, ph: (t - at) / len, blur: clamp01((14 - len) / 10)};
  const u = t - at;
  return {done: done + Math.floor(0.5 * u + 0.04 * u * u), ph: (u % 2) / 2, blur: 1};
};
export const S0403: React.FC = () => {
  const S = useS();
  const PX = 420, PY = 930, PS = 0.7;
  const run = S.on('px', 20);
  const c = run ? cycles(since(S, 'px', 20)) : {done: 0, ph: 0, blur: 0};
  const ph = c.ph;
  const off = c.blur > 0.6 ? 0.5 : ph < 0.33 ? smooth(ph / 0.33) : ph < 0.66 ? 1 : 1 - smooth((ph - 0.66) / 0.34);
  const lift = ph >= 0.33 && ph < 0.66 ? (ph - 0.33) / 0.33 : -1;
  const top = packPt(PX, PY, PS, 150, 0, 1);
  return <>
    <H>A display driver</H>
    <Pane at="px" x={100} y={190} w={1720} s={28} nowrap>{LCD.w} × {LCD.h} pixels × {LCD.bpp} bits, sent a byte at a time over {LCD.wires} wires: <b style={{color: C.orange}}>{S.on('bytes') ? `${n(LCD.bytes)} B` : '…'}</b> a screen</Pane>
    <Code x={880} y={290} w={940} s={26} code={DRIVER} at="split" hl={[{at: 'split', a: 3, b: 4}, {at: 'each', a: 9}, {at: 'sel', a: 10}, {at: 'wr', a: 11}, {at: 'desel', a: 12}]} />
    <Svg>
      <g opacity={1 - 0.5 * c.blur}>
        <Pack x={PX} y={PY} s={PS} off={off} />
      </g>
      {c.blur > 0 ? <g opacity={c.blur * 0.7}>
        <Pack x={PX} y={PY} s={PS} off={0} o={0.35} boots={false} />
        <Pack x={PX} y={PY} s={PS} off={1} o={0.35} boots={false} />
      </g> : null}
      {lift >= 0 && c.blur < 0.6 ? <Pouch x={top.x} y={top.y - 20 - lift * 160} w={70} h={50} c={C.skyL} o={1 - lift} /> : null}
    </Svg>
    {run ? <Lab x={PX} y={PY + 40} s={24} c={C.paper} anchor="m" o={1 - c.blur} hand>{c.blur > 0.3 ? '' : off < 0.5 && ph < 0.33 ? 'select: off' : ph < 0.66 ? 'write: one item out' : 'deselect: back on'}</Lab> : null}
    <BuckleCounter x={100} y={320} v={c.done * 2} o={ez(S, 'px', 14, 20)} />
    <Illus x={1640} y={968} />
  </>;
};

// ================================================================ S0404 Pack off once
const DRIVER2 = `void LcdWriteBuffer(uint16_t* buffer, uint16_t bufLength) {
  int i = 0;
  IoClear(LCD_SELECT_N);                       // select once
  while (bufLength) {
    IoWriteBusByte(LCD_BUS, buffer[i]);        // lower byte
    IoWriteBusByte(LCD_BUS, buffer[i] >> 8);   // upper byte
    i++;
    bufLength--;
  }
  IoSet(LCD_SELECT_N);                         // deselect once
}`;
const BUS = DRIVER.split('\n').slice(9).join('\n');
export const S0404: React.FC = () => {
  const S = useS();
  const PX = 330, PY = 960, PS = 0.6;
  const off = ez(S, 'once', 20) - ez(S, 'rel', 20);
  const streamOn = S.on('all') && !S.on('rel');
  const sF = since(S, 'all');
  const top = packPt(PX, PY, PS, 150, 0, 1);
  const count = S.on('rel', 20) ? LCD.once : S.on('once', 20) ? 1 : 0;
  const note = ez(S, 'price', 18);
  return <>
    <H>Look at the whole chain</H>
    <Code x={700} y={190} w={1120} s={26} code={DRIVER2} at="t0" hl={[{at: 'buf', a: 0}, {at: 'once', a: 2}, {at: 'all', a: 3, b: 8}, {at: 'rel', a: 9}, {at: 'next', a: 4, b: 5, c: C.skyL}]} />
    <Code x={700} y={700} w={820} s={26} code={BUS} at="price" o={0.85} />
    <Svg>
      <Pack x={PX} y={PY} s={PS} off={off} />
      {streamOn ? Array.from({length: 14}, (_, i) => { const t = ((sF - i * 3) / 26); if (t < 0 || t > 1) return null; return <Pouch key={i} x={top.x + Math.sin(i * 1.7) * 30} y={top.y - 20 - t * 260} w={46} h={34} c={[C.skyL, C.tan, '#c96a3b', C.mossL][i % 4]} o={1 - t} />; }) : null}
      {/* the sticky note, pinned across both functions */}
      {S.on('price') ? <g transform={`translate(1400,${lerp(480, 590, note)}) rotate(4)`} opacity={note}>
        <rect x={0} y={0} width={270} height={150} fill="#f1d36b" stroke={STROKE} strokeWidth={2} />
        <rect x={110} y={-10} width={50} height={20} fill={rgba('#ffffff', 0.5)} />
        <text x={16} y={48} fontFamily={HAND} fontWeight={700} fontSize={26} fill={C.ink}>same steps as</text>
        <text x={16} y={84} fontFamily={HAND} fontWeight={700} fontSize={26} fill={C.ink}>LcdWriteBus:</text>
        <text x={16} y={120} fontFamily={HAND} fontWeight={700} fontSize={26} fill={C.ink}>change both</text>
      </g> : null}
    </Svg>
    {S.on('once') ? <div style={{position: 'absolute', left: 100, top: 200, fontFamily: FONT, color: C.text, opacity: li(S, 'once', 12)}}>
      <div style={{fontSize: 22, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap'}}>buckles undone and done up</div>
      <div style={{fontFamily: MONO, fontSize: 64, fontWeight: 800, color: C.mossL}}>{count}</div>
    </div> : null}
    <Pane at="cut" x={100} y={340} w={560} s={26}>select and deselect: {n(LCD.selects)} times → {LCD.once}</Pane>
    <Pane at="next" x={100} y={440} w={560} s={26}>next link, <span style={{fontFamily: MONO}}>IoWriteBusByte</span>: make it a macro, or reach past the I/O module?</Pane>
    <Illus x={1640} y={968} />
  </>;
};

// ================================================================ S0405 The peg on the list
const ST = V.steps;
const GEAR = ['tent', 'stove', 'mug', 'torch', 'rope', 'map', 'snacks', 'gloves'].map(nm => ({name: nm, mono: false}));
export const S0405: React.FC = () => {
  const S = useS();
  const ROW = 3; // the pixel being sent (row 4 of the list)
  const lit = (k: string, kEnd: string, nSteps: number, d0 = 0) => S.on(k, d0) ? Math.min(nSteps, Math.floor((S.f - S.at(k, d0)) / Math.max(1, (S.at(kEnd) - S.at(k, d0)) / nSteps)) + 1) : 0;
  const litI = Math.min(16, lit('idx', 'again', 7) + (S.on('again') ? lit('again', 'ptr', 9) : 0));
  const litP = lit('ptr', 'count', 12);
  // the pencil: back to the top, then down to the row, on each "copy pointer" + "add index"
  const pencilRow = (() => {
    const i = litI - 1; if (i < 0) return -1;
    const name = ST.index[i];
    if (name === 'copy pointer from stack') return 0;
    if (name === 'add index') { const t0 = S.at(i < 7 ? 'idx' : 'again') + (i < 7 ? i : i - 7) * ((S.at(i < 7 ? 'again' : 'ptr') - S.at(i < 7 ? 'idx' : 'again')) / (i < 7 ? 7 : 9)); return Math.min(ROW, (S.f - t0) / 5); }
    return ROW;
  })();
  const pegRow = litP >= 12 ? ROW + 1 : ROW;
  const LX = [120, 1020], LY = 220, lh = 22 * 1.55;
  const chips = (steps: string[], nLit: number, x: number) => <div style={{position: 'absolute', left: x, top: 640, width: 800, display: 'flex', flexWrap: 'wrap', gap: 10}}>
    {steps.map((st, i) => <span key={i} style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, whiteSpace: 'nowrap', padding: '4px 10px', borderRadius: 8, border: `1.5px solid ${i < nLit ? C.orange : rgba(C.dim, 0.3)}`, background: i < nLit ? rgba(C.orange, 0.2) : 'rgba(12,17,15,0.7)', color: i < nLit ? C.text : C.dim}}>{st}</span>)}
  </div>;
  return <>
    <H>Think like the processor</H>
    <List x={LX[0]} y={LY} w={340} lines={GEAR} title="gear list" hl={ROW} />
    <List x={LX[1]} y={LY} w={340} lines={GEAR} title="gear list" hl={pegRow} o={ez(S, 'ptr', 14)} />
    <Svg>
      {pencilRow >= 0 && S.on('idx') ? <Pencil x={LX[0] + 330} y={LY + 54 + pencilRow * lh + lh / 2} s={0.6} a={-20} /> : null}
      {S.on('ptr') ? <g transform={`translate(${LX[1] + 336},${LY + 54 + lerp(ROW, pegRow, ez(S, 'count', 12, -20)) * lh + lh / 2})`}>
        <rect x={-6} y={-12} width={60} height={24} rx={4} fill="#c9a46a" stroke={STROKE} strokeWidth={2} />
        <rect x={-14} y={-6} width={24} height={12} rx={3} fill="#9aa3a8" stroke={STROKE} strokeWidth={2} />
      </g> : null}
    </Svg>
    <Lab x={LX[0] + 420} y={300} s={28} c={C.text} style={{fontWeight: 800}}>with an index</Lab>
    <Lab x={LX[0] + 420} y={380} s={80} c={C.orange} mono style={{fontWeight: 800}}>{litI}</Lab>
    {S.on('ptr') ? <Lab x={LX[1] + 420} y={300} s={28} c={C.text} style={{fontWeight: 800}}>with a pointer</Lab> : null}
    {S.on('ptr') ? <Lab x={LX[1] + 420} y={380} s={80} c={C.mossL} mono style={{fontWeight: 800}}>{litP}</Lab> : null}
    {chips(ST.index, litI, 100)}
    {S.on('ptr') ? chips(ST.pointer, litP, 1000) : null}
    {S.on('count') ? <Lab x={1000} y={900} s={26} c={C.dim} o={li(S, 'count', 10)}>a rough count</Lab> : null}
    <ForEx x={1200} y={888} at="count" />
    <Illus x={100} y={968} />
  </>;
};
