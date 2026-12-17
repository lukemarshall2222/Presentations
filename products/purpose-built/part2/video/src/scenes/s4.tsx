// Scenes for section 4: The block diagram (S4-1 .. S4-4)
import React from 'react';
import {C, MONO, rgba, useS, Svg, In} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Bx, Flag, ChipIcon, txt, clamp01, lerp, polyAt} from '../motifs';

// S4-1: four wires gathered into one line; the SPI label walking inside the processor
const SIG = ['CS#', 'SCLK', 'MOSI', 'MISO'];
const SIGK = ['14.76s', '15.76s', '16.64s', '16.64s'];
export const F08: React.FC = () => {
  const S = useS();
  const r1 = S.ease('9.84s', 16), four = S.ease('13.36s', 22);
  const heads = S.ease('17.44s', 12);
  const copy2 = S.ease('19.92s', 14), pinch = S.ease('19.92s', 30, 10);
  const fl2 = S.ease('21.36s', 14), spi2 = S.ease('23.04s', 14), pr2 = S.ease('24.48s', 14);
  const copy3 = S.ease('25.76s', 16);
  const walk = S.ease('28.72s', S.at('30.16s') - S.at('28.72s'));
  const inside = S.ease('30.16s', 16);
  const glyph = S.ease('33.12s', 12);
  const mirror = S.on('34.64s') ? Math.sin(clamp01((S.f - S.at('34.64s')) / 30) * Math.PI) : 0;
  const room = S.ease('36.72s', 16);
  const Y1 = 280, Y2 = 580, Y3 = 850; // row centres
  const FX = 160, FW = 230, PXE = 980;
  const sy = (i: number) => Y1 - 69 + i * 46;
  return (
    <>
      {/* objects: a chip, and a set of wires */}
      <Svg>
        {S.on('3.60s') ? <g opacity={S.ease('3.60s', 12)}>
          <ChipIcon x={1600} y={300} w={150} h={90} />
          {[0, 1, 2, 3].map(i => <path key={i} d={`M1520,${560 + i * 16} C1600,${540 + i * 16} 1640,${590 + i * 16} 1720,${570 + i * 16}`} fill="none" stroke={C.copper} strokeWidth={5} />)}
        </g> : null}
      </Svg>
      <In at="4.96s" x={1690} y={330}><Pill c={C.text} s={26}>object</Pill></In>
      <In at="7.04s" x={1570} y={640}><Pill c={C.text} s={26}>object</Pill></In>
      {/* row 1: the simplified schematic */}
      <Lb at="9.84s" x={100} y={120} s={26} c={C.dim} wt={700} style={{letterSpacing: 2, textTransform: 'uppercase'}}>simplified schematic</Lb>
      <Svg>
        {r1 > 0 ? <g opacity={r1 * (1 - 0.5 * copy3)}>
          <ChipIcon x={FX + FW / 2} y={Y1} w={FW} h={150} pins={0} />
          <rect x={PXE} y={Y1 - 100} width={180} height={200} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={5} />
          <line x1={PXE + 180} y1={Y1 - 100} x2={PXE + 180} y2={Y1 + 100} stroke={C.bg} strokeWidth={8} />
          {SIG.map((t, i) => {
            const p = clamp01(four * 1.5 - i * 0.15);
            const y = sy(i);
            const lab = S.ease(SIGK[i], 10);
            return (
              <g key={t}>
                <line x1={FX + FW} y1={y} x2={FX + FW + (PXE - FX - FW) * p} y2={y} stroke={C.copper} strokeWidth={5} />
                <g opacity={lab}><rect x={FX + FW + 210} y={y - 15} width={90} height={30} rx={6} fill={C.bg} /><text x={FX + FW + 255} y={y + 8} textAnchor="middle" fill={C.copper} fontFamily={MONO} fontSize={24} fontWeight={700}>{t}</text></g>
                {i === 2 ? <polygon points={`${FX + FW + 6},${y} ${FX + FW + 26},${y - 9} ${FX + FW + 26},${y + 9}`} fill={C.copper} opacity={heads} /> : null}
                {i === 3 ? <polygon points={`${PXE - 4},${y} ${PXE - 24},${y - 9} ${PXE - 24},${y + 9}`} fill={C.copper} opacity={heads} /> : null}
              </g>
            );
          })}
        </g> : null}
      </Svg>
      <Lb at="9.84s" x={FX - 20} y={Y1 + 84} w={FW + 40} s={24} c={C.dim} wt={600} center>1M × 8 flash · 8 Mbit = 1 MB</Lb>
      <Lb at="9.84s" x={PXE} y={Y1 - 18} w={180} s={26} c={C.slate} center>processor</Lb>
      {/* row 2: the hardware block diagram */}
      <Lb at="19.92s" x={100} y={Y2 - 118} s={26} c={C.dim} wt={700} style={{letterSpacing: 2, textTransform: 'uppercase'}}>hardware block diagram</Lb>
      <Svg>
        {copy2 > 0 ? <g opacity={copy2}>
          {[0, 1, 2, 3].map(i => {
            const off = (i - 1.5) * 46 * (1 - pinch);
            const mid = (FX + FW + PXE) / 2;
            return <path key={i} d={`M${FX + FW},${Y2 + off} C${mid - 120},${Y2 + off} ${mid - 60},${Y2 + off * 0.2} ${mid},${Y2} C${mid + 60},${Y2 + off * 0.2} ${mid + 120},${Y2 + off} ${PXE},${Y2 + off}`} fill="none" stroke={C.copper} strokeWidth={5} />;
          })}
          {spi2 < 1 ? <rect x={(FX + FW + PXE) / 2 - 18} y={Y2 - 40 + 26 * pinch} width={36} height={80 - 52 * pinch} rx={6} fill={C.copper} opacity={pinch * (1 - spi2)} /> : null}
          {fl2 < 1 ? <rect x={FX} y={Y2 - 70} width={FW} height={140} rx={14} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={5} opacity={1 - fl2} /> : null}
          {pr2 < 1 ? <rect x={PXE} y={Y2 - 90} width={180} height={180} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={5} opacity={1 - pr2} /> : null}
        </g> : null}
      </Svg>
      {fl2 > 0 ? <Bx x={FX} y={Y2 - 50} w={FW} h={100} c={C.slate} o={fl2} lit={mirror} s={34}>Flash</Bx> : null}
      {spi2 > 0 ? <div style={{position: 'absolute', left: (FX + FW + PXE) / 2 - 50, top: Y2 - 58, width: 100, textAlign: 'center', ...txt(32, 800, C.copper, true), opacity: spi2}}>SPI</div> : null}
      {pr2 > 0 ? <Bx x={PXE} y={Y2 - 60} w={420} h={120} c={C.slate} o={pr2} lit={mirror} s={34}>Processor</Bx> : null}
      {/* row 3: the software block diagram */}
      <Lb at="25.76s" x={100} y={Y3 - 128} s={26} c={C.dim} wt={700} style={{letterSpacing: 2, textTransform: 'uppercase'}}>software block diagram</Lb>
      {copy3 > 0 ? (
        <>
          <Svg><line x1={FX + FW} y1={Y3} x2={lerp(PXE, PXE + 30, inside)} y2={Y3} stroke={C.copper} strokeWidth={5} opacity={copy3} /></Svg>
          <Bx x={FX} y={Y3 - 50} w={FW} h={100} c={C.slate} o={copy3} lit={mirror} s={34}>Flash</Bx>
          <div style={{position: 'absolute', left: PXE, top: Y3 - 80, width: 420, height: 160, boxSizing: 'border-box', borderRadius: 14, border: `${3 + 1.5 * mirror}px solid ${C.slate}`, background: rgba(C.slate, 0.12 + 0.15 * mirror), opacity: copy3, boxShadow: mirror > 0 ? `0 0 ${34 * mirror}px ${rgba(C.slate, 0.6 * mirror)}` : undefined}}>
            <div style={{position: 'absolute', left: 14, top: 8, ...txt(24, 700, C.slate)}}>Processor</div>
            {room > 0 ? <div style={{position: 'absolute', left: 190, top: 44, width: 200 * room, height: 96, border: `3px dashed ${rgba(C.dim, 0.7)}`, borderRadius: 10, boxSizing: 'border-box', opacity: room, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 600, C.dim)}}>{room > 0.9 ? 'room for more' : ''}</div> : null}
          </div>
          {/* the SPI label walks in and becomes a teal box */}
          {inside < 1 ? <div style={{position: 'absolute', left: lerp((FX + FW + PXE) / 2 - 50, PXE - 70, walk), top: Y3 - 58 - 20 * Math.sin(walk * Math.PI * 4) * (1 - walk) * 0.4, width: 100, textAlign: 'center', ...txt(32, 800, C.copper, true), opacity: copy3 * (1 - inside)}}>SPI</div> : null}
          {inside > 0 ? <Bx x={PXE + 20} y={Y3 - 40} w={150} h={96} c={C.teal} o={inside} lit={mirror} s={32}>
            SPI
            {glyph > 0 ? <svg width={90} height={22} style={{display: 'block', margin: '4px auto 0', opacity: glyph}}><rect x={0} y={4} width={40} height={8} rx={4} fill={C.blue} /><rect x={48} y={4} width={30} height={8} rx={4} fill={C.blue} /><rect x={14} y={15} width={52} height={7} rx={3} fill={rgba(C.blue, 0.6)} /></svg> : null}
          </Bx> : null}
        </>
      ) : null}
      <Lb at="33.12s" x={PXE + 440} y={Y3 - 20} s={28} c={C.blue} wt={600}>code you'll write</Lb>
    </>
  );
};

// S4-2: two chip-select lines contending on one bus timeline
export const F09: React.FC = () => {
  const S = useS();
  const gap = S.ease('12.68s', 16);
  const tl = S.ease('15.68s', 18) * (1 - S.ease('33.12s', 18));
  const other = S.ease('17.04s', 14) * (1 - S.ease('33.12s', 14));
  const cs2 = S.ease('19.60s', 14);
  const clash = S.on('24.40s');
  const pack = S.ease('27.68s', 26);
  const cloud = S.ease('34.64s', 20), push = S.ease('35.40s', 24), summ = S.ease('37.28s', 12);
  const PX = 640, PY = 190, PW = 980, PH = 380;
  const DX = lerp(900, 960, gap);
  // timeline
  const TX = 420, TW = 1240, T0 = 690, slots = 8, SW = TW / slots;
  const csPath = (y: number, low: (i: number) => boolean) => {
    let d = `M${TX},${y}`;
    for (let i = 0; i < slots; i++) {
      const x = TX + i * SW;
      if (low(i)) d += ` L${x + 10},${y} L${x + 18},${y + 40} L${x + SW - 18},${y + 40} L${x + SW - 10},${y}`;
    }
    return d + ` L${TX + TW},${y}`;
  };
  const flashLow = (i: number) => pack > 0.5 ? i % 2 === 0 : [1, 5].includes(i) || (clash && i === 3);
  const otherLow = (i: number) => pack > 0.5 ? i % 2 === 1 : [2, 6].includes(i) || (clash && i === 3);
  let clk = `M${TX},${T0 + 40}`;
  for (let i = 0; i < slots * 4; i++) { const x = TX + i * (SW / 4); clk += ` L${x},${T0 + 40} L${x},${T0} L${x + SW / 8},${T0} L${x + SW / 8},${T0 + 40}`; }
  return (
    <>
      {/* processor with SPI inside, flash outside */}
      <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, boxSizing: 'border-box', borderRadius: 18, border: `4px solid ${C.slate}`, background: rgba(C.slate, 0.1)}}>
        <div style={{position: 'absolute', left: 18, top: 10, ...txt(28, 700, C.slate)}}>Processor</div>
      </div>
      <Svg>
        <line x1={420} y1={330} x2={680} y2={330} stroke={C.copper} strokeWidth={6} />
        {other > 0 ? <g opacity={other}><path d="M420,490 L560,490 L560,345 L680,345" fill="none" stroke={rgba(C.copper, 0.8)} strokeWidth={5} strokeDasharray="12 8" /></g> : null}
      </Svg>
      <Bx x={160} y={270} w={260} h={120} c={C.slate} s={36}>Flash</Bx>
      {other > 0 ? <Bx x={160} y={440} w={260} h={100} c={C.slate} dash flat s={26} o={other}>another SPI chip</Bx> : null}
      <Bx x={680} y={270} w={200} h={120} c={C.teal} s={36}>SPI</Bx>
      <Bx x={DX} y={270} w={290} h={120} c={C.teal} at="4.64s" s={32} sub={summ > 0.5 ? 'knows this chip' : S.on('6.64s') ? "this chip's commands" : undefined} subS={26}>Flash driver</Bx>
      <In at="9.28s" x={690} y={404}><Pill c={C.teal} s={26}>the bus</Pill></In>
      <In at="11.44s" x={DX + 20} y={404}><Pill c={C.teal} s={26}>the chip</Pill></In>
      <Lb at="12.68s" x={DX - 90} y={232} s={24} c={C.dim} wt={600}>apart</Lb>
      <Flag x={850} y={270} at="26.16s" out="33.12s" c={C.red}>who goes first?</Flag>
      {/* the bus timeline */}
      {tl > 0 ? (
        <>
          <Svg>
            <g opacity={tl}>
              <path d={clk} fill="none" stroke={C.gold} strokeWidth={3} opacity={0.8} />
              <path d={csPath(T0 + 90, flashLow)} fill="none" stroke={C.gold} strokeWidth={5} strokeLinejoin="round" />
              {cs2 > 0 ? <path d={csPath(T0 + 180, otherLow)} fill="none" stroke={C.gold} strokeWidth={5} strokeLinejoin="round" opacity={cs2 * other} /> : null}
              {clash && pack < 0.5 ? <rect x={TX + 3 * SW + 2} y={T0 + 76} width={SW - 4} height={160} rx={10} fill={rgba(C.red, 0.12)} stroke={C.red} strokeWidth={4} opacity={S.ease('24.40s', 10) * (1 - pack * 2)} /> : null}
            </g>
          </Svg>
          <div style={{position: 'absolute', left: TX - 230, top: T0 + 4, width: 210, textAlign: 'right', opacity: tl, ...txt(26, 700, C.gold, true)}}>SCK</div>
          <div style={{position: 'absolute', left: TX - 230, top: T0 + 94, width: 210, textAlign: 'right', opacity: tl, ...txt(26, 700, C.gold)}}>flash</div>
          {cs2 > 0 ? <div style={{position: 'absolute', left: TX - 230, top: T0 + 184, width: 210, textAlign: 'right', opacity: tl * cs2 * other, ...txt(26, 700, C.gold)}}>other chip</div> : null}
          <Illus x={TX + TW - 170} y={T0 - 50} />
        </>
      ) : null}
      <Lb at="24.40s" x={TX + 3 * SW - 80} y={T0 + 250} w={SW + 160} s={28} c={C.red} center out="27.68s">one resource, two users</Lb>
      <Lb at="27.68s" x={TX} y={T0 + 250} w={TW} s={30} c={C.red} center out="33.12s">fast enough?</Lb>
      {/* details pushed outside the box */}
      {cloud > 0 ? ['pin numbers', 'timings', 'pull-ups'].map((t, i) => (
        <div key={t} style={{position: 'absolute', left: lerp(DX + 40 + i * 70, DX + 330 + i * 10, push), top: lerp(300 + i * 26, 210 + i * 50, push), opacity: cloud * (1 - 0.4 * summ), ...txt(26, 600, C.dim), fontStyle: 'italic'}}>{t}</div>
      )) : null}
      <Lb at="34.64s" x={160} y={800} w={1600} s={34} c={C.text} center>each box: a summary short enough to fit inside it</Lb>
    </>
  );
};

// S4-3: one picture's trip from the flash stripe to the LCD's screen
type BB = {x: number; y: number; w: number; h: number};
export const B3: Record<string, BB & {t: string; c: string; k: string}> = {
  spi: {x: 370, y: 740, w: 190, h: 90, t: 'SPI', c: C.teal, k: '0s'},
  fdrv: {x: 370, y: 590, w: 190, h: 100, t: 'Flash driver', c: C.teal, k: '0s'},
  images: {x: 610, y: 300, w: 230, h: 96, t: 'Images', c: C.blue, k: '7.04s'},
  text: {x: 610, y: 440, w: 230, h: 96, t: 'Text and fonts', c: C.blue, k: '8.16s'},
  gen: {x: 610, y: 580, w: 230, h: 96, t: 'Generated graphics', c: C.blue, k: '10.72s'},
  rendering: {x: 880, y: 300, w: 170, h: 520, t: 'Rendering', c: C.blue, k: '12.36s'},
  sbuf: {x: 1090, y: 300, w: 190, h: 96, t: 'Screen buffer', c: C.blue, k: '15.00s'},
  par: {x: 1310, y: 300, w: 180, h: 120, t: 'Parallel LCD driver', c: C.teal, k: '17.12s'},
  bl: {x: 1310, y: 560, w: 180, h: 90, t: 'Backlight', c: C.blue, k: '19.04s'},
  pwm: {x: 1310, y: 690, w: 180, h: 90, t: 'PWM out', c: C.teal, k: '21.04s'},
};
export const cen = (b: BB) => [b.x + b.w / 2, b.y + b.h / 2];
export const F10: React.FC = () => {
  const S = useS();
  const wide = S.ease('3.36s', 22);
  const out = S.ease('22.56s', 14), wires = S.ease('25.64s', 16);
  const spare = S.ease('31.44s', 12), nudge = S.on('34.40s') ? Math.sin(clamp01((S.f - S.at('34.40s')) / 24) * Math.PI) : 0;
  const t0 = S.at('35.68s'), t1 = S.at('38.72s');
  const trip = S.f < t0 ? -1 : clamp01((S.f - t0) / (t1 - t0));
  const FLB = {x: 60, y: 560, w: 250, h: 300};
  const stripe = (i: number) => ({x: FLB.x + 14, y: FLB.y + 70 + i * 74, w: FLB.w - 28, h: 62});
  const route = [[FLB.x + FLB.w / 2, stripe(1).y + 31], [FLB.x + FLB.w + 20, stripe(1).y + 31], [FLB.x + FLB.w + 20, 785], cen(B3.spi), cen(B3.fdrv), cen(B3.images), cen(B3.rendering), cen(B3.sbuf), cen(B3.par), [1700, 360]];
  const order = ['spi', 'fdrv', 'images', 'rendering', 'sbuf', 'par'];
  const litOf = (id: string) => {
    if (trip < 0) return 0;
    const i = order.indexOf(id);
    if (i < 0) return 0;
    const at = (i + 3) / (route.length - 1);
    return clamp01(1 - Math.abs(trip - at) * 6);
  };
  const [px, py] = trip >= 0 ? polyAt(route, trip) : [0, 0];
  const PXL = lerp(560, 330, wide), PXR = lerp(1300, 1520, wide);
  const lines: [string, string][] = [['spi', 'fdrv'], ['fdrv', 'images'], ['fdrv', 'text'], ['images', 'rendering'], ['text', 'rendering'], ['gen', 'rendering'], ['rendering', 'sbuf'], ['sbuf', 'par'], ['rendering', 'bl'], ['bl', 'pwm']];
  return (
    <>
      <div style={{position: 'absolute', left: PXL, top: 200, width: PXR - PXL, height: 700, boxSizing: 'border-box', borderRadius: 20, border: `4px solid ${C.slate}`, background: rgba(C.slate, 0.08)}}>
        <div style={{position: 'absolute', left: 18, top: 10, ...txt(28, 700, C.slate)}}>Processor</div>
      </div>
      <Svg>
        {lines.map(([a, b], i) => {
          const A = B3[a], B = B3[b];
          if (!S.on(A.k) || !S.on(B.k)) return null;
          const [ax, ay] = cen(A), [bx, by] = cen(B);
          return <line key={i} x1={ax} y1={ay} x2={bx} y2={by} stroke={rgba(C.dim, 0.5)} strokeWidth={3} opacity={S.ease(S.at(A.k) > S.at(B.k) ? A.k : B.k, 12)} />;
        })}
        <line x1={FLB.x + FLB.w} y1={785} x2={B3.spi.x} y2={785} stroke={C.copper} strokeWidth={6} />
        {wires > 0 ? <g opacity={wires}>
          {[0, 1, 2, 3, 4, 5].map(i => <line key={i} x1={1490} y1={330 + i * 12} x2={1580} y2={330 + i * 12} stroke={C.copper} strokeWidth={3} />)}
          <line x1={1490} y1={735} x2={1580} y2={735} stroke={C.copper} strokeWidth={5} />
        </g> : null}
      </Svg>
      {Object.entries(B3).map(([id, b]) => <Bx key={id} x={b.x} y={b.y} w={b.w} h={b.h} c={b.c} at={b.k === '0s' ? undefined : b.k} s={b.t.length > 12 ? 26 : 30} lit={litOf(id)}>{b.t}</Bx>)}
      {/* outside: flash with its stripes, LCD and backlight */}
      <div style={{position: 'absolute', left: FLB.x, top: FLB.y, width: FLB.w, height: FLB.h, boxSizing: 'border-box', borderRadius: 14, border: `4px solid ${C.slate}`, background: rgba(C.slate, 0.12)}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 12, textAlign: 'center', ...txt(32, 700, C.text)}}>Flash</div>
      </div>
      {['Version', 'Image data', 'Font data'].map((t, i) => {
        const k = ['28.48s', '29.36s', '30.24s'][i];
        const st = stripe(i);
        return S.on(k) ? <div key={t} style={{position: 'absolute', left: st.x, top: st.y, width: st.w, height: st.h, boxSizing: 'border-box', borderRadius: 8, background: rgba(C.lilac, 0.18), border: `2.5px solid ${rgba(C.lilac, 0.8)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.ease(k, 10), ...txt(26, 700, C.text)}}>{t}</div> : null;
      })}
      {out > 0 ? <>
        <div style={{position: 'absolute', left: 1580, top: 260, width: 280, height: 200, boxSizing: 'border-box', borderRadius: 14, border: `4px solid ${C.slate}`, background: rgba(C.slate, 0.12), opacity: out}}>
          <div style={{position: 'absolute', left: 16, top: 16, right: 16, bottom: 52, borderRadius: 8, background: rgba(C.bg, 0.85), border: `2px solid ${C.slate}`}} />
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 10, textAlign: 'center', ...txt(28, 700, C.text)}}>LCD</div>
        </div>
        <Bx x={1580} y={690} w={280} h={90} c={C.slate} o={out} s={30}>Backlight</Bx>
      </> : null}
      {/* spare box: too many is fine, merge later */}
      {spare > 0 ? <div style={{position: 'absolute', left: 1090, top: 430 - 22 * nudge, width: 190, height: 96, boxSizing: 'border-box', borderRadius: 14, border: `3px dashed ${rgba(C.dim, 0.8)}`, opacity: spare, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', ...txt(24, 600, C.dim), whiteSpace: 'normal', padding: 6}}>{S.on('34.40s') ? 'merge later' : 'too many is fine'}</div> : null}
      {/* the picture's trip */}
      {trip >= 0 && trip < 1 ? <Svg><g transform={`translate(${px - 26},${py - 20})`}>
        <rect width={52} height={40} rx={5} fill={C.bg} stroke={C.gold} strokeWidth={3} />
        <path d="M4,36 L18,18 L28,28 L36,20 L48,36 Z" fill={C.blue} /><circle cx={38} cy={11} r={5} fill={C.gold} />
      </g></Svg> : null}
      {trip >= 1 ? <Svg><g opacity={S.lin('38.72s', 8)}>
        <path d="M1612,398 L1680,322 L1726,366 L1764,332 L1828,398 Z" fill={rgba(C.blue, 0.7)} /><circle cx={1790} cy={300} r={12} fill={C.gold} />
      </g></Svg> : null}
      <Lb at="35.68s" x={330} y={930} w={1190} s={30} c={C.text} center>from the wires up to what the product does</Lb>
    </>
  );
};

// S4-4: file names lined up as a score's instrument list, staves reordered
const DIRS = ['spi/', 'flash/', 'images/', 'fonts/', 'render/', 'lcd/', 'backlight/', 'pwm/', 'main.c'];
const DC = [C.teal, C.teal, C.blue, C.blue, C.blue, C.teal, C.blue, C.teal, C.blue];
export const F11: React.FC = () => {
  const S = useS();
  const tree = S.ease('1.72s', 16);
  const line = S.ease('2.72s', 26);
  const rowsP = S.ease('9.92s', 20);
  const swap = S.ease('10.96s', 22);
  const br = S.ease('12.72s', 16);
  const glow = S.ease('16.08s', 14);
  const RY0 = 220, RH = 80;
  // order after the swap: render/ above images/
  const slot = (i: number) => {
    if (i === 4) return lerp(4, 2, swap);
    if (i === 2 || i === 3) return i + swap;
    return i;
  };
  const yOf = (i: number) => lerp(RY0 + 60 + i * 66, RY0 + slot(i) * RH, line);
  const xOf = (i: number) => lerp(i === 8 ? 200 : 240, 130, line);
  const BR: [number, number, boolean][] = [[4, 2, false], [4, 3, false], [1, 0, false], [2, 1, false], [6, 7, false], [4, 5, true], [8, 4, true]];
  return (
    <>
      <Svg>
        {/* tree indent lines, straightening */}
        {tree > 0 && line < 1 ? <g opacity={tree * (1 - line)}>
          <line x1={150} y1={RY0 + 30} x2={150} y2={RY0 + 60 + 8 * 66 + 20} stroke={C.dim} strokeWidth={3} />
          {DIRS.map((_, i) => <line key={i} x1={150} y1={RY0 + 80 + i * 66} x2={225} y2={RY0 + 80 + i * 66} stroke={C.dim} strokeWidth={3} />)}
        </g> : null}
        {/* rows: long empty staves to the right */}
        {rowsP > 0 ? DIRS.map((_, i) => <line key={i} x1={380} y1={yOf(i) + 34} x2={380 + 1150 * rowsP} y2={yOf(i) + 34} stroke={rgba(C.dim, 0.35)} strokeWidth={3} />) : null}
        {/* brackets between rows that call each other */}
        {br > 0 ? BR.map(([a, b, q], k) => {
          const ya = yOf(a) + 34, yb = yOf(b) + 34;
          const x = 1560 + k * 34;
          return <g key={k} opacity={br}>
            <path d={`M${x - 20},${ya} L${x},${ya} L${x},${yb} L${x - 20},${yb}`} fill="none" stroke={q ? C.gold : rgba(C.dim, 0.7)} strokeWidth={3.5} />
            {q ? <text x={x + 8} y={(ya + yb) / 2 + 10} fill={C.gold} fontSize={30} fontWeight={800} fontFamily="sans-serif">?</text> : null}
          </g>;
        }) : null}
      </Svg>
      {tree > 0 ? <div style={{position: 'absolute', left: 130, top: RY0 - 10, opacity: tree * (1 - line), ...txt(32, 700, C.text, true)}}>src/</div> : null}
      {tree > 0 ? DIRS.map((d, i) => (
        <div key={d} style={{position: 'absolute', left: xOf(i), top: yOf(i), height: 68, display: 'flex', alignItems: 'center', opacity: tree, ...txt(32, 700, glow > 0 ? C.text : C.text, true), textShadow: glow > 0 ? `0 0 ${18 * glow}px ${rgba(C.gold, 0.9 * glow)}` : undefined}}>{d}</div>
      )) : null}
      {rowsP > 0 ? DIRS.map((d, i) => (
        <div key={'b' + d} style={{position: 'absolute', left: 400, top: yOf(i) + 8, width: 130 * rowsP, height: 52, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${DC[i]}`, background: rgba(DC[i], 0.22), opacity: rowsP}} />
      )) : null}
      <Illus x={1600} y={150} at="1.72s" t="for example" />
      <In at="18.72s" x={400} y={950} w={1100}><div style={{...txt(38, 800, C.gold), textAlign: 'center'}}>start from the names</div></In>
    </>
  );
};
