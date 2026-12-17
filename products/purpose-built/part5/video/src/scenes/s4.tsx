// Scenes for section 4: Practice: an Arduino (S4-1 … S4-5)
import React from 'react';
import {outline} from '@remotion/effects/outline';
import {C, FONT, MONO, rgba, useS, Svg, H, Ring, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {Sym, FindTag, Tx, Draw, Peg, IconLaptop, IconUsbPlug, IconBarrel, IconPencil, IconBrush, IconFindBag, Tray, trayCell, SOIL, STRING, lerp, clamp01, mix, Lb, interpolate, CL} from '../motifs';

// ---------------------------------------------------------------- S4-1: the Arduino as a board, three plots pegged over it
const AB = {x: 300, y: 300, w: 800, h: 520};
const PLOTS = {
  power: {x: 320, y: 320, w: 740, h: 140},
  usb: {x: 320, y: 480, w: 300, h: 320},
  mcu: {x: 640, y: 480, w: 320, h: 320},
  io: {x: 980, y: 480, w: 100, h: 320},
};
export const F12: React.FC = () => {
  const S = useS();
  const board = S.ease('2.80s', 18);
  const sheet = S.ease('7.92s', 22);
  const pegs = S.ease('12.00s', 12), str = S.ease('12.32s', 14);
  const fill = (k: string) => S.ease(k, 14);
  const ioPeg = S.ease('16.64s', 12);
  const hdrGlow = S.ease('20.48s', 12);
  const big = S.ease('30.40s', 16);
  const code = S.ease('28.00s', 22), print = S.ease('28.72s', 22, 10);
  const usbIn = S.ease('36.72s', 16), barIn = S.ease('38.40s', 16);
  const bend = S.ease('41.72s', 16);
  const plotRect = (r: {x: number; y: number; w: number; h: number}, c: string | null, fp: number, k: number, extra = 0) => {
    const g = extra;
    const x = r.x - g, y = r.y - g, w = r.w + 2 * g, h = r.h + 2 * g;
    return <g key={k}>
      {c ? <rect x={x} y={y} width={w} height={h} rx={4} fill={rgba(c, 0.3 * fp)} /> : null}
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={STRING} strokeWidth={3} strokeDasharray={`${(w + h) * 2 * str} 9999`} />
      {[[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([a, b], j) => <Peg key={j} x={a} y={b} p={pegs} />)}
    </g>;
  };
  const P = PLOTS.power;
  return (
    <>
      <H color={C.teal} at="0.30s">An Arduino, as three boxes</H>
      <Svg>
        {/* schematic sheet sliding out */}
        {sheet > 0 ? <g opacity={sheet} transform={`translate(${lerp(AB.x + 100, 1220, sheet)},${lerp(AB.y + 60, 300, sheet)})`}>
          <rect x={0} y={0} width={580} height={440} rx={10} fill="#0b0c0f" stroke={C.line} strokeWidth={3} />
          {Array.from({length: 14}, (_, i) => <path key={i} d={`M${30 + rnd('a' + i) * 200},${40 + i * 27} L${260 + rnd('b' + i) * 120},${40 + i * 27} L${260 + rnd('b' + i) * 120},${60 + i * 27} L${540},${60 + i * 27}`} fill="none" stroke={C.copper} strokeWidth={2} opacity={0.7} />)}
          <rect x={120} y={200} width={110} height={140} rx={4} fill="#0b0c0f" stroke={C.slate} strokeWidth={3} />
          <rect x={330} y={200} width={120} height={160} rx={4} fill="#0b0c0f" stroke={C.slate} strokeWidth={3} />
          <Tx x={290} y={420} s={26} c={C.dim} a="middle" w={600}>public schematic</Tx>
        </g> : null}
        {/* the board */}
        <g opacity={board}>
          <rect x={AB.x} y={AB.y} width={AB.w} height={AB.h} rx={20} fill="#1d2a3a" stroke={C.slate} strokeWidth={4} />
          <rect x={AB.x - 24} y={360} width={90} height={80} rx={6} fill="#3a404d" stroke={C.slate} strokeWidth={3} />
          <rect x={AB.x - 20} y={620} width={80} height={90} rx={10} fill="#22252b" stroke={C.slate} strokeWidth={3} />
          <circle cx={AB.x + 20} cy={665} r={18} fill="#0d0f13" stroke={C.slate} strokeWidth={3} />
          <rect x={680} y={560} width={240} height={140} rx={6} fill="#2b3039" stroke={C.slate} strokeWidth={3} />
          <rect x={430} y={560} width={110} height={110} rx={6} fill="#2b3039" stroke={C.slate} strokeWidth={3} />
          {Array.from({length: 14}, (_, i) => <rect key={i} x={1018} y={490 + i * 22} width={16} height={16} rx={2} fill={rgba(C.copper, 0.3 + 0.6 * hdrGlow)} stroke={mix(C.copper, C.gold, hdrGlow)} strokeWidth={2} />)}
          {Array.from({length: 14}, (_, i) => <rect key={'b' + i} x={1044} y={490 + i * 22} width={16} height={16} rx={2} fill={rgba(C.copper, 0.3 + 0.6 * hdrGlow)} stroke={mix(C.copper, C.gold, hdrGlow)} strokeWidth={2} />)}
          {[380, 520, 700, 860].map((x, i) => <rect key={'c' + i} x={x} y={360 + (i % 2) * 40} width={60} height={34} rx={4} fill="#2b3039" stroke={C.slate} strokeWidth={2} />)}
        </g>
        {/* plots */}
        {pegs > 0 ? <g>
          {plotRect(PLOTS.mcu, C.slate, fill('14.40s'), 0)}
          {plotRect(PLOTS.usb, C.teal, fill('22.24s'), 1, big * 22)}
          {bend > 0 ? (
            <g>
              <rect x={P.x} y={P.y} width={P.w} height={P.h} rx={4} fill={rgba(C.gold, 0.3 * fill('34.96s'))} />
              <path d={`M${P.x},${P.y} L${P.x + P.w},${P.y} L${P.x + P.w},${P.y + P.h} L${P.x + 500},${P.y + P.h} L${P.x + 470},${P.y + P.h - 40 * bend} L${P.x + 260},${P.y + P.h - 40 * bend} L${P.x + 230},${P.y + P.h} L${P.x},${P.y + P.h} Z`} fill="none" stroke={STRING} strokeWidth={3} />
              {[[P.x, P.y], [P.x + P.w, P.y], [P.x, P.y + P.h], [P.x + P.w, P.y + P.h], [P.x + 470, P.y + P.h - 40], [P.x + 260, P.y + P.h - 40]].map(([a, b], j) => <Peg key={j} x={a} y={b} p={j < 4 ? 1 : bend} />)}
            </g>
          ) : plotRect(P, C.gold, fill('34.96s'), 2)}
          {ioPeg > 0 ? <g opacity={ioPeg}>
            <rect x={PLOTS.io.x} y={PLOTS.io.y} width={PLOTS.io.w} height={PLOTS.io.h} rx={4} fill={rgba(C.copper, 0.3 * fill('17.04s'))} stroke={STRING} strokeWidth={3} />
            {[[PLOTS.io.x, PLOTS.io.y], [PLOTS.io.x + PLOTS.io.w, PLOTS.io.y], [PLOTS.io.x, PLOTS.io.y + PLOTS.io.h], [PLOTS.io.x + PLOTS.io.w, PLOTS.io.y + PLOTS.io.h]].map(([a, b], j) => <Peg key={j} x={a} y={b} p={ioPeg} />)}
          </g> : null}
        </g> : null}
        {/* laptop and traffic */}
        <IconLaptop x={150} y={640} s={1.1} o={S.ease('24.32s', 12)} />
        {S.on('24.32s') ? <line x1={220} y1={640} x2={PLOTS.usb.x} y2={640} stroke={C.teal} strokeWidth={4} strokeDasharray="10 8" opacity={S.ease('24.32s', 12)} /> : null}
        {code > 0 && code < 1 ? <g transform={`translate(${lerp(170, 800, code)},${lerp(640, 640, code)})`}><rect x={-34} y={-20} width={68} height={40} rx={8} fill={rgba(C.blue, 0.3)} stroke={C.blue} strokeWidth={3} /><Tx x={0} y={9} s={24} mono c={C.blue} a="middle">{'{ }'}</Tx></g> : null}
        {print > 0 && print < 1 ? <g transform={`translate(${lerp(800, 160, print)},700)`}><rect x={-60} y={-16} width={120} height={32} rx={6} fill={rgba(C.text, 0.12)} stroke={C.text} strokeWidth={2} />{[0, 1, 2].map(i => <rect key={i} x={-48 + i * 34} y={-4} width={26} height={8} rx={4} fill={C.text} />)}</g> : null}
        {/* plugs */}
        {usbIn > 0 ? <IconUsbPlug x={lerp(80, AB.x - 64, usbIn)} y={400} s={1.2} o={usbIn} /> : null}
        {barIn > 0 ? <IconBarrel x={lerp(80, AB.x - 50, barIn)} y={665} s={1.2} o={barIn} /> : null}
      </Svg>
      {/* plot labels */}
      <Lb at="14.40s" x={PLOTS.mcu.x + 20} y={PLOTS.mcu.y + 250} s={30} c={C.text}>microcontroller</Lb>
      <Lb at="17.04s" x={PLOTS.io.x + 110} y={PLOTS.io.y + 140} s={30} c={C.copper}>I/O pins</Lb>
      <Lb at="22.24s" x={PLOTS.usb.x + 20} y={PLOTS.usb.y + 250} s={30} c={C.text}>USB to serial</Lb>
      <Lb at="34.96s" x={P.x + 560} y={P.y + 16} s={32} c={C.gold}>power</Lb>
      <Lb at="30.40s" x={AB.x} y={AB.y + AB.h + 40} s={30} c={C.teal} out="34.96s">drawn as big as its share of the schematic</Lb>
      <Lb at="38.40s" x={AB.x} y={AB.y + AB.h + 40} s={30} c={C.dim}>a DC wall adapter</Lb>
      <Lb at="41.72s" x={AB.x + 340} y={AB.y + AB.h + 40} s={30} c={C.gold}>more corners than usual</Lb>
      {S.on('12.32s') ? <Illus x={AB.x + AB.w - 170} y={AB.y - 50} at="12.32s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- the simplified Arduino schematic (base 1920 frame coords)
const PASSIVE: [number, number, 'res' | 'cap' | 'resh'][] = [[280, 380, 'cap'], [480, 380, 'cap'], [760, 360, 'res'], [1180, 340, 'cap'], [1300, 360, 'res'], [1480, 330, 'cap'], [300, 760, 'res'], [350, 820, 'cap'], [980, 520, 'cap'], [1480, 560, 'res'], [1520, 820, 'cap'], [160, 800, 'cap']];
type ArdP = {o?: number; s?: number; ox?: number; oy?: number; dim?: number; lit?: Record<string, number>; passive?: number; nets?: number; fillZ?: string; fillU?: string; fillA?: number; children?: React.ReactNode; leds?: number; under?: React.ReactNode};
export const Arduino: React.FC<ArdP> = ({o = 1, s = 1, ox = 960, oy = 230, dim = 0, lit = {}, passive = 1, nets = 0, fillZ, fillU, fillA = 0, children, leds = 0, under}) => {
  if (o <= 0) return null;
  const L = (k: string) => lit[k] || 0;
  const op = (k: string) => 1 - dim * 0.8 * (1 - L(k));
  const box = (k: string, x: number, y: number, w: number, h: number, fill?: string) => (
    <rect x={x} y={y} width={w} height={h} rx={6} fill={fill ? rgba(fill, 0.12 + 0.35 * fillA) : rgba(C.slate, 0.1)} stroke={mix(C.slate, C.gold, L(k) * 0.7)} strokeWidth={4} opacity={op(k)} />
  );
  const w = (d: string, k: string, c = C.copper) => <path d={d} fill="none" stroke={mix(c, C.gold, L(k))} strokeWidth={3 + 2 * L(k)} opacity={op(k)} strokeLinejoin="round" />;
  const label = (t: string, x: number, y: number, k: string, sz = 26, a: 'start' | 'middle' | 'end' = 'middle', c: string = C.text) => <Tx x={x} y={y} s={sz} mono c={mix(c, C.gold, L(k) * 0.5)} a={a} o={op(k)}>{t}</Tx>;
  return (
    <g opacity={o} transform={`translate(${ox},${oy}) scale(${s}) translate(${-ox},${-oy})`}>
      <rect x={90} y={232} width={1680} height={700} rx={12} fill={rgba('#0b0c0f', 0.8)} stroke={C.line} strokeWidth={2} />
      {under}
      {/* power band */}
      {w('M230,295 L330,295 M430,295 L560,295 M660,295 L840,295 M880,295 L1000,295 M1040,295 L1500,295 M1200,295 L1200,450 M380,330 L380,400 M610,330 L610,400', 'power')}
      {box('power', 130, 260, 100, 70)}{label('X1', 180, 252, 'power')}
      <circle cx={180} cy={295} r={16} fill="none" stroke={C.slate} strokeWidth={3} opacity={op('power')} />
      {box('power', 330, 260, 100, 70)}{box('power', 560, 260, 100, 70)}
      <path d="M840,270 L840,320 L885,295 Z" fill={rgba(C.slate, 0.15 + 0.4 * L('opamp'))} stroke={mix(C.slate, C.gold, L('opamp'))} strokeWidth={4} opacity={op('opamp') * op('power') > 0 ? Math.max(op('opamp'), op('power')) : 1} />
      <circle cx={1020} cy={295} r={22} fill={rgba(C.slate, 0.15 + 0.4 * L('tr'))} stroke={mix(C.slate, C.gold, L('tr'))} strokeWidth={4} opacity={Math.max(op('tr'), op('power'))} />
      <path d="M1012,283 L1012,307 M1012,290 L1030,280 M1012,300 L1030,310" stroke={mix(C.slate, C.gold, L('tr'))} strokeWidth={3} opacity={Math.max(op('tr'), op('power'))} />
      {/* POWER header */}
      {Array.from({length: 8}, (_, i) => <rect key={i} x={1100 + i * 25} y={450} width={20} height={24} rx={2} fill={rgba(C.copper, 0.3 + 0.5 * L('pwrhdr'))} stroke={mix(C.copper, C.gold, L('pwrhdr'))} strokeWidth={2} opacity={op('pwrhdr')} />)}
      {label('POWER', 1090, 470, 'pwrhdr', 26, 'end')}
      {/* ICSP blocks */}
      {[[540, 'ICSP1', 'icsp1'], [1400, 'ICSP', 'icsp']].map(([x, t, k]) => (
        <g key={t as string}>
          {Array.from({length: 6}, (_, i) => <circle key={i} cx={(x as number) + 12 + (i % 3) * 20} cy={432 + Math.floor(i / 3) * 22} r={6} fill="none" stroke={mix(C.copper, C.gold, L(k as string))} strokeWidth={2.5} opacity={op(k as string)} />)}
          <rect x={(x as number) - 2} y={418} width={68} height={50} rx={4} fill="none" stroke={mix(C.slate, C.gold, L(k as string))} strokeWidth={3} opacity={op(k as string)} />
          {label(t as string, (x as number) + 32, 410, k as string)}
        </g>
      ))}
      {/* X2 and USB lines */}
      {w('M230,600 L420,600 M230,640 L420,640', 'usb')}
      {nets > 0 ? <g opacity={nets}>{label('D+', 325, 590, 'usb')}{label('D−', 325, 668, 'usb')}</g> : null}
      {box('x2', 110, 560, 120, 140)}{label('X2', 170, 548, 'x2', 24)}
      {/* U3 */}
      {box('u3', 420, 500, 300, 320, fillU)}
      {label('U3', 570, 540, 'u3', 22, 'middle', C.dim)}
      {label('ATMEGA16U2-MU(R)', 570, 672, 'u3', 26)}
      {/* serial lines with RN4B / RN4A */}
      {w('M720,640 L850,640 M890,640 L1060,640 M720,720 L850,720 M890,720 L1060,720', 'serial')}
      <path d="M850,640 L854,630 L862,650 L870,630 L878,650 L886,630 L890,640" fill="none" stroke={mix(C.copper, C.gold, L('rn'))} strokeWidth={3} opacity={op('rn')} />
      <path d="M850,720 L854,710 L862,730 L870,710 L878,730 L886,710 L890,720" fill="none" stroke={mix(C.copper, C.gold, L('rn'))} strokeWidth={3} opacity={op('rn')} />
      {nets > 0 ? <g opacity={nets}>
        {label('M8RXD', 728, 626, 'serial', 26, 'start')}{label('M8TXD', 728, 706, 'serial', 26, 'start')}
        {label('RN4B', 870, 616, 'rn')}{label('RN4A', 870, 754, 'rn')}
        {label('(RXD)PD0', 1054, 626, 'pd', 26, 'end')}{label('(TXD)PD1', 1054, 706, 'pd', 26, 'end')}
      </g> : null}
      {/* ZU4 */}
      {box('zu4', 1060, 500, 320, 380, fillZ)}
      {label('ZU4', 1220, 540, 'zu4', 22, 'middle', C.dim)}
      {label('ATMEGA328P-PU', 1220, 702, 'zu4', 28)}
      {/* traces to the headers */}
      {Array.from({length: 9}, (_, i) => <React.Fragment key={i}>{w(`M1380,${520 + i * 40} L1560,${520 + i * 40} L1600,${300 + i * 72}`, 'traces')}</React.Fragment>)}
      {/* headers */}
      {[['IOH', 260, 10], ['AD', 540, 6], ['IOL', 720, 8]].map(([t, y, n]) => (
        <g key={t as string}>
          {Array.from({length: n as number}, (_, i) => <rect key={i} x={1606} y={(y as number) + i * 24} width={22} height={20} rx={2} fill={rgba(C.copper, 0.3 + 0.5 * L('hdr'))} stroke={mix(C.copper, C.gold, L('hdr'))} strokeWidth={2} opacity={op('hdr')} />)}
          {label(t as string, 1645, (y as number) + 26, 'hdr', 28, 'start')}
        </g>
      ))}
      {/* passive parts */}
      {PASSIVE.map(([x, y, k], i) => <Sym key={i} k={k} x={x} y={y} s={0.7} c={mix(C.copper, '#55585f', 1 - passive)} b={mix(C.slate, '#55585f', 1 - passive)} o={op('passive') * lerp(0.45, 1, passive)} />)}
      {/* the four LEDs */}
      {leds > 0 ? <g opacity={leds}>{[0, 1, 2, 3].map(i => <Sym key={i} k="led" x={820 + i * 60} y={820} s={0.9} o={op('leds')} />)}</g> : null}
      {children}
    </g>
  );
};

// S4-2: coloured-pencil hatching stripped to outlines and lifted off
const REG = {
  blue: 'M1030,490 L1590,490 L1590,245 L1700,245 L1700,925 L1590,925 L1590,895 L1030,895 Z',
  teal: 'M100,545 L400,545 L400,485 L740,485 L740,840 L400,840 L400,715 L100,715 Z',
  gold: 'M100,240 L1580,240 L1580,486 L100,486 Z',
};
const BBOX = {blue: [1030, 245, 670, 680], teal: [100, 485, 640, 355], gold: [100, 240, 1480, 246]} as const;
const TGT = {gold: [460, 300, 1000, 140], teal: [460, 480, 440, 380], blue: [940, 480, 520, 380]} as const;
const Hatch: React.FC<{id: string; d: string; c: string; p: number; dir?: number; o?: number; fillO?: number}> = ({id, d, c, p, dir = 1, o = 1, fillO = 0.18}) => {
  if (p <= 0) return null;
  return (
    <g opacity={o}>
      <clipPath id={'cp' + id}><path d={d} /></clipPath>
      <clipPath id={'cr' + id}><rect x={dir > 0 ? 0 : 1920 * (1 - p)} y={0} width={1920 * p} height={1080} /></clipPath>
      <g clipPath={`url(#cp${id})`}><g clipPath={`url(#cr${id})`}>
        <rect x={0} y={0} width={1920} height={1080} fill={rgba(c, fillO)} />
        {Array.from({length: 120}, (_, i) => <line key={i} x1={-400 + i * 22} y1={1080} x2={-400 + i * 22 + 700} y2={0} stroke={c} strokeWidth={3} opacity={0.75} />)}
      </g></g>
    </g>
  );
};
export const F13: React.FC = () => {
  const S = useS();
  const sch = S.ease('0.40s', 18);
  const passive = 1 - S.ease('2.52s', 16);
  const pencils = S.ease('6.00s', 14);
  const blueP = interpolate(S.f, [S.at('8.00s'), S.at('10.56s'), S.at('12.12s')], [0, 0.55, 1], CL);
  const tealP = interpolate(S.f, [S.at('14.16s'), S.at('16.64s'), S.at('18.56s')], [0, 0.6, 1], {...CL});
  const goldP = S.ease('22.48s', 34);
  const pulse = S.on('21.04s') && !S.on('22.48s') ? 0.5 + 0.5 * Math.sin((S.f - S.at('21.04s')) / 3) : S.on('22.48s') ? 0.6 : 0;
  const fx0 = S.at('s5'), fx1 = S.at('25.04s') + 5;
  const fxOn = S.f >= fx0 && S.f < fx1;
  const ow = interpolate(S.f, [fx0, fx0 + 8], [0, 8], CL);
  const only = S.f >= fx0 + 12;
  const lift = S.ease('25.04s', 16);
  const snap = S.ease('26.16s', 18);
  const after = S.f >= fx1;
  // pencil positions
  const pen = (c: string, p: number, bx: number, by: number, bw: number, bh: number, k: number) => {
    const active = p > 0 && p < 1;
    const x = active ? bx + bw * p : 360 + k * 420, y = active ? by + bh * (0.5 + 0.35 * Math.sin(p * 40)) : 990;
    return <IconPencil key={k} x={x} y={y} s={1} c={c} r={active ? -35 : 0} o={pencils * (S.on('s5') ? 1 - S.ease('s5', 10) : 1)} />;
  };
  const hover = S.on('19.84s') && !S.on('22.48s');
  const regions = (fillO: number) => (
    <>
      <Hatch id={'b' + fillO} d={REG.blue} c={C.blue} p={blueP} fillO={fillO} />
      <Hatch id={'t' + fillO} d={REG.teal} c={C.teal} p={tealP} dir={-1} fillO={fillO} />
      <Hatch id={'g' + fillO} d={REG.gold} c={C.gold} p={goldP} fillO={fillO} />
    </>
  );
  const strokeO = (p: number) => (p >= 1 ? 1 : 0);
  const morph = (k: 'blue' | 'teal' | 'gold', c: string) => {
    const [bx, by, bw, bh] = BBOX[k], [tx, ty, tw, th] = TGT[k];
    const up = lift * 40;
    return <g key={k}>
      <path d={REG[k]} fill="none" stroke={c} strokeWidth={6} opacity={1 - snap} transform={`translate(0,${-up})`} />
      {snap > 0 ? <rect x={lerp(bx, tx, snap)} y={lerp(by, ty, snap) - up} width={lerp(bw, tw, snap)} height={lerp(bh, th, snap)} rx={8} fill="none" stroke={c} strokeWidth={6} opacity={snap} /> : null}
    </g>;
  };
  return (
    <>
      <H color={C.teal} at="0.30s">Coloured pencils</H>
      <Svg>
        <Arduino o={sch} passive={passive} dim={lift * 0.9} lit={{pwrhdr: pulse}} />
        {!fxOn && !after ? <>
          {regions(0.16)}
          <path d={REG.blue} fill="none" stroke={C.blue} strokeWidth={5} opacity={strokeO(blueP)} />
          <path d={REG.teal} fill="none" stroke={C.teal} strokeWidth={5} opacity={strokeO(tealP)} />
          <path d={REG.gold} fill="none" stroke={C.gold} strokeWidth={5} opacity={strokeO(goldP)} />
        </> : null}
        {after ? <>{morph('gold', C.gold)}{morph('teal', C.teal)}{morph('blue', C.blue)}</> : null}
        {pen(C.blue, blueP, 1030, 300, 670, 560, 0)}
        {pen(C.teal, tealP, 100, 500, 640, 320, 1)}
        {hover ? <IconPencil x={1250 + 20 * Math.sin(S.f / 6)} y={400} s={1} c={C.gold} r={-35} /> : pen(C.gold, goldP, 100, 260, 1480, 200, 2)}
      </Svg>
      {fxOn ? (['blue', 'teal', 'gold'] as const).map(k => {
        const [bx, by, bw, bh] = BBOX[k];
        const col = k === 'blue' ? C.blue : k === 'teal' ? C.teal : C.gold;
        return (
          <Fx key={k} x={bx - 10} y={by - 10} w={bw + 20} h={bh + 20} effects={[outline({width: clamp01(ow / 8) * 8, color: col, opacity: 1, outlineOnly: false})]}>
            <svg width={bw + 20} height={bh + 20} style={{position: 'absolute', left: 0, top: 0}}>
              <g transform={`translate(${-(bx - 10)},${-(by - 10)})`}>
                <path d={REG[k]} fill={only ? '#0b0c0f' : mix('#0b0c0f', col, 0.22)} />
                {only ? null : <Hatch id={'fx' + k} d={REG[k]} c={col} p={1} fillO={0} />}
              </g>
            </svg>
          </Fx>
        );
      }) : null}
      <Lb at="26.16s" x={480} y={330} s={34} c={C.gold}>power</Lb>
      <Lb at="26.16s" d={3} x={480} y={640} s={34} c={C.teal}>USB to serial</Lb>
      <Lb at="26.16s" d={6} x={960} y={640} s={34} c={C.blue}>microcontroller + I/O pins</Lb>
      <Lb at="26.16s" d={8} x={460} y={900} s={32} c={C.text}>the block diagram</Lb>
    </>
  );
};

// S4-3: one byte's journey, changing wire form at the 16U2 (pause beat)
export const F14: React.FC = () => {
  const S = useS();
  const AS = 0.86, AOX = 900, AOY = 240;
  const T = (x: number, y: number) => ({x: AOX + (x - AOX) * AS, y: AOY + (y - AOY) * AS});
  const sch = S.ease('0.64s', 16);
  const L = (k: string) => S.ease(k, 12);
  const zuF = S.ease('16.90s', 14), uF = S.ease('22.22s', 14);
  const tr = S.ease('19.62s', 20);
  const byteA = S.ease('23.38s', 40); // X2 → U3
  const byteB = S.ease('27.30s', 120); // U3 → PD0
  const ans = S.ease('32.02s', 36);
  const cable = S.ease('36.50s', 20);
  const lit = {zu4: L('2.40s'), hdr: Math.max(L('4.00s'), S.ease('21.46s', 10)), u3: L('5.92s'), x2: L('7.76s'), traces: tr, usb: S.on('23.38s') ? 1 : 0, serial: L('27.30s'), rn: L('29.42s'), pd: L('31.30s')};
  return (
    <>
      <H color={C.teal} at="0.30s">Which chip runs your code?</H>
      <Ring x={1760} y={190} />
      <Svg>
        <Arduino o={sch} s={AS} ox={AOX} oy={AOY} dim={1} lit={lit} passive={0.3} nets={S.ease('23.38s', 12)} fillZ={zuF > 0 ? C.blue : undefined} fillU={uF > 0 ? C.teal : undefined} fillA={Math.max(zuF, uF)}>
          {zuF > 0 ? <rect x={1060} y={500} width={320} height={380} rx={6} fill={rgba(C.blue, 0.3 * zuF)} /> : null}
          {uF > 0 ? <rect x={420} y={500} width={300} height={320} rx={6} fill={rgba(C.teal, 0.3 * uF)} /> : null}
          {zuF > 0 ? <Tx x={1220} y={800} s={34} c={C.blue} a="middle" o={zuF}>your program</Tx> : null}
          {/* byte over USB: mirrored dots on D+ and D− */}
          {byteA > 0 && byteA < 1 ? <g>
            <rect x={lerp(240, 400, byteA) - 22} y={600 - 18} width={44} height={36} rx={6} fill={rgba(C.lilac, 0.3)} stroke={C.lilac} strokeWidth={3} />
            <rect x={lerp(240, 400, byteA) - 22} y={640 - 18} width={44} height={36} rx={6} fill={rgba(C.lilac, 0.3)} stroke={C.lilac} strokeWidth={3} />
          </g> : null}
          {/* byte over serial: a square-wave packet */}
          {byteB > 0 && byteB < 1 ? (() => { const x = lerp(740, 1040, byteB); return <path d={`M${x - 40},652 L${x - 40},628 L${x - 20},628 L${x - 20},652 L${x},652 L${x},628 L${x + 20},628 L${x + 20},652 L${x + 40},652`} fill="none" stroke={C.lilac} strokeWidth={4} />; })() : null}
          {ans > 0 && ans < 1 ? (() => { const x = lerp(1040, 740, ans); return <path d={`M${x - 40},732 L${x - 40},708 L${x - 20},708 L${x - 20},732 L${x},732 L${x},708 L${x + 20},708 L${x + 20},732 L${x + 40},732`} fill="none" stroke={C.lilac} strokeWidth={4} />; })() : null}
          {/* the cable silhouette */}
          {cable > 0 ? <g opacity={cable * 0.55}>
            <rect x={380} y={560} width={110} height={70} rx={10} fill="none" stroke={C.text} strokeWidth={4} strokeDasharray="10 6" />
            <path d="M490,595 C560,595 560,690 650,690 L720,690" fill="none" stroke={C.text} strokeWidth={10} strokeDasharray="14 8" opacity={0.6} />
            <rect x={650} y={665} width={90} height={50} rx={8} fill="none" stroke={C.text} strokeWidth={4} strokeDasharray="10 6" />
          </g> : null}
        </Arduino>
      </Svg>
      {(() => { const a = T(240, 560); const b = T(760, 790); return <>
        <Lb at="34.26s" x={a.x} y={a.y - 80} s={32} c={C.teal}>USB in</Lb>
        <Lb at="35.38s" x={b.x} y={b.y} s={32} c={C.lilac}>serial out</Lb>
      </>; })()}
      <Lb at="9.52s" x={100} y={900} w={1720} s={36} c={C.text} wt={700} center out="s2">Which one runs your program? What is the other one for?</Lb>
      <Lb at="39.33s" x={100} y={900} w={1720} s={36} c={C.teal} wt={700} center>a second microcontroller, doing a cable's job</Lb>
    </>
  );
};

// S4-4: a soft brush clearing three small finds into the tray
export const F15: React.FC = () => {
  const S = useS();
  const AS = 0.8, AOX = 960, AOY = 230;
  const T = (x: number, y: number) => ({x: AOX + (x - AOX) * AS, y: AOY + (y - AOY) * AS});
  const sch = S.ease('0.72s', 16);
  const patches = [
    {x: 910, y: 820, rx: 170, ry: 70, k: 's1'},
    {x: 980, y: 440, rx: 520, ry: 60, k: 's2'},
    {x: 930, y: 300, rx: 150, ry: 60, k: 's3'},
  ];
  const brushAt = (i: number) => { const p = patches[i]; const q = S.ease(p.k, 30); return {x: p.x - p.rx + 2 * p.rx * q, y: p.y + 20 * Math.sin(q * 18), q}; };
  const cur = S.on('s3') ? 2 : S.on('s2') ? 1 : S.on('s1') ? 0 : -1;
  const down = S.ease('28.96s', 14);
  const TRX = 100, TRY = 860, TRW = 1720, TRH = 140;
  const TXS = [130, 720, 1290];
  const toTray = (k: string, i: number, sx: number, sy: number) => { const p = S.ease(k, 20); return {x: lerp(sx, TXS[i], p), y: lerp(sy, TRY + TRH / 2, p) - Math.sin(p * Math.PI) * 60, p}; };
  const ledC = [['L', '7.60s', C.gold], ['TX', '8.00s', C.gold], ['RX', '9.12s', C.gold], ['ON', '10.72s', C.green]] as const;
  const yellowAll = S.on('9.84s');
  const lf = toTray('12.32s', 0, 0, 0);
  const ic = toTray('20.64s', 1, 0, 0);
  const pw = toTray('28.40s', 2, 0, 0);
  return (
    <>
      <H color={C.teal} at="0.30s">What else is on the board</H>
      <Svg>
        <defs>
          <mask id="film">
            <rect x={0} y={0} width={1920} height={1080} fill="white" />
            {patches.map((p, i) => { const q = S.ease(p.k, 30); const a = T(p.x - p.rx, p.y); return q > 0 ? <ellipse key={i} cx={a.x + p.rx * AS * q} cy={T(0, p.y).y} rx={p.rx * AS * q + 10} ry={p.ry * AS} fill="black" /> : null; })}
          </mask>
        </defs>
        <Arduino o={sch} s={AS} ox={AOX} oy={AOY} leds={1} passive={0.5} lit={{opamp: S.ease('22.24s', 10), tr: S.ease('23.04s', 10), icsp: S.ease('13.52s', 10), icsp1: S.ease('15.44s', 10), leds: S.ease('3.52s', 10)}}>
          {/* LED names and colours */}
          {S.on('5.76s') && lf.p < 0.05 ? ledC.map(([n, k, c], i) => {
            const col = S.on(k) ? (n === 'ON' ? C.green : C.gold) : C.dim;
            return <Tx key={n} x={820 + i * 60} y={880} s={26} mono c={i < 3 && yellowAll ? C.gold : col} a="middle" o={S.ease('5.76s', 10)}>{n}</Tx>;
          }) : null}
          {S.on('4.56s') && !S.on('5.76s') ? <circle cx={820} cy={812} r={34} fill="none" stroke={C.gold} strokeWidth={3} /> : null}
        </Arduino>
        <rect x={0} y={0} width={1920} height={1080} fill={SOIL} opacity={0.42 * sch} mask="url(#film)" style={{clipPath: `inset(${T(0, 232).y}px ${1920 - T(1770, 0).x}px ${1080 - T(0, 932).y}px ${T(90, 0).x}px)`}} />
        {cur >= 0 && down < 1 ? <IconBrush x={T(brushAt(cur).x, 0).x} y={T(0, brushAt(cur).y).y - 20} s={1.2} r={-20} o={1 - down} /> : null}
        {down > 0 ? <IconBrush x={1700} y={820} s={1.2} r={-80} o={down} /> : null}
        <Tray x={TRX} y={TRY} w={TRW} h={TRH} n={3} o={sch} />
        {/* finds lifted into the tray */}
        {S.on('12.32s') ? <g transform={`translate(${lf.x},${lf.y})`}>{ledC.map(([n], i) => <g key={n}><Sym k="led" x={lerp(T(820 + i * 60, 0).x, i * 56, lf.p)} y={lerp(T(0, 820).y, 0, lf.p)} s={lerp(0.72, 0.8, lf.p)} b={i === 3 ? C.green : C.gold} /></g>)}</g> : null}
        {S.on('19.36s') ? (() => { const q = toTray('19.36s', 1, 0, 0); return <g>{[0, 1].map(i => <rect key={i} x={lerp(T(i ? 1400 : 540, 0).x, q.x + i * 80 - 40, q.p)} y={lerp(T(0, 418).y, q.y - 20, q.p)} width={56} height={40} rx={4} fill="none" stroke={C.gold} strokeWidth={3} />)}</g>; })() : null}
        {S.on('26.96s') ? (() => { const q = toTray('26.96s', 2, 0, 0); const a = T(860, 295), b = T(1020, 295); return <g>
          <path d={`M${lerp(a.x, q.x - 40, q.p) - 18},${lerp(a.y, q.y, q.p) - 20} l0,40 l36,-20 Z`} fill="none" stroke={C.gold} strokeWidth={3} />
          <circle cx={lerp(b.x, q.x + 50, q.p)} cy={lerp(b.y, q.y, q.p)} r={18} fill="none" stroke={C.gold} strokeWidth={3} />
        </g>; })() : null}
        <FindTag x={310} y={TRY + 48} p={S.ease('12.32s', 12, 20)} s={26}>LEDs: colour in the name</FindTag>
        <FindTag x={880} y={TRY + 48} p={S.ease('19.36s', 12, 20)} s={26}>factory programming</FindTag>
        <FindTag x={1385} y={TRY + 48} p={S.ease('26.96s', 12, 20)} s={24}>lets USB and the adapter share</FindTag>
      </Svg>
      <Lb at="3.52s" x={T(1060, 0).x} y={T(0, 900).y} s={28} c={C.gold} out="12.32s">the triangle with two arrows</Lb>
    </>
  );
};

// S4-5: the datasheet as a trench section, chapters as strata
const STRATA = [
  {t: 'summary (2 dense pages)', h: 40, k: '5.68s', c: '#c9b28f', dense: true},
  {t: 'pin descriptions', h: 70, k: '6.64s', c: '#b39a77'},
  {t: 'similar processors', h: 60, k: '8.08s', c: '#a08766'},
  {t: 'AVR core', h: 90, k: '9.84s', c: '#7d6750', hatch: true},
  {t: 'memories', h: 90, k: '13.40s', c: '#8f7859', split: ['flash', 'RAM', 'EEPROM'], sk: ['14.44s', '15.04s', '15.60s']},
  {t: 'one chapter per peripheral', h: 250, k: '18.16s', c: '#6f5b45', many: true},
];
export const F16: React.FC = () => {
  const S = useS();
  const doc = S.ease('1.24s', 14), thick = S.ease('1.84s', 14);
  const cut = S.ease('3.44s', 20);
  const TX = 560, TW = 600, TY = 300;
  let y = TY;
  const darker = S.ease('12.32s', 12);
  return (
    <>
      <H color={C.slate} at="0.30s">The datasheet, briefly</H>
      <Svg>
        {/* the document */}
        <g opacity={doc}>
          {Array.from({length: Math.round(8 * thick)}, (_, i) => <rect key={i} x={140 + 4 * (8 - i)} y={250 + 4 * (8 - i)} width={270} height={360} rx={8} fill="#2a2f39" stroke={rgba(C.slate, 0.5)} strokeWidth={1.5} />)}
          <rect x={140} y={250} width={270} height={360} rx={8} fill="#2f3540" stroke={C.slate} strokeWidth={3} />
          {[0, 1, 2, 3, 4, 5].map(i => <rect key={i} x={170} y={330 + i * 36} width={[200, 170, 210, 150, 190, 120][i]} height={10} rx={5} fill={rgba(C.slate, 0.5)} />)}
          <Tx x={275} y={300} s={34} c={C.text} a="middle">datasheet</Tx>
        </g>
        {/* the trench */}
        {cut > 0 ? <g opacity={cut}>
          <path d={`M${TX - 30},${TY - 4} L${TX},${TY + 620 * cut} L${TX + TW},${TY + 620 * cut} L${TX + TW + 30},${TY - 4}`} fill={rgba(SOIL, 0.12)} stroke={SOIL} strokeWidth={5} strokeLinejoin="round" />
          <line x1={TX - 60} y1={TY - 14} x2={TX + TW + 60} y2={TY - 14} stroke={STRING} strokeWidth={3} />
          {[TX - 60, TX + TW + 60].map(x => <Peg key={x} x={x} y={TY - 14} />)}
        </g> : null}
        {STRATA.map((st, i) => {
          const top = y; y += st.h;
          const p = S.ease(st.k, 14);
          if (p <= 0) return null;
          const col = st.hatch ? mix(st.c, '#3d3126', darker) : st.c;
          return <g key={i} opacity={p}>
            <rect x={TX + 2} y={top} width={TW - 4} height={st.h * p} fill={col} stroke={rgba('#000', 0.35)} strokeWidth={1.5} />
            {st.dense ? Array.from({length: 6}, (_, j) => <line key={j} x1={TX + 6} y1={top + 6 + j * 6} x2={TX + TW - 6} y2={top + 6 + j * 6} stroke={rgba('#000', 0.25)} strokeWidth={1.5} />) : null}
            {st.hatch ? Array.from({length: 30}, (_, j) => <line key={j} x1={TX + j * 24} y1={top + st.h} x2={TX + j * 24 + 40} y2={top} stroke={rgba('#000', 0.3)} strokeWidth={2} />) : null}
            {st.split ? st.split.map((n, j) => <g key={n} opacity={S.ease(st.sk![j], 10)}>
              {j > 0 ? <line x1={TX + (j * TW) / 3} y1={top} x2={TX + (j * TW) / 3} y2={top + st.h} stroke={rgba('#000', 0.45)} strokeWidth={3} /> : null}
              <Tx x={TX + ((j + 0.5) * TW) / 3} y={top + 56} s={30} c={C.bg} a="middle" w={800}>{n}</Tx>
            </g>) : null}
            {st.many ? Array.from({length: 14}, (_, j) => <line key={j} x1={TX + 2} y1={top + (j + 1) * 17} x2={TX + TW - 2} y2={top + (j + 1) * 17} stroke={rgba('#000', 0.3)} strokeWidth={2} opacity={S.ease(st.k, 20, 6)} />) : null}
            <line x1={TX + TW + 10} y1={top + st.h / 2} x2={TX + TW + 40} y2={top + st.h / 2} stroke={C.dim} strokeWidth={2} />
            <Tx x={TX + TW + 50} y={top + st.h / 2 + 10} s={30} c={C.text}>{st.t}</Tx>
            {st.hatch && darker > 0 ? <Tx x={TX + TW + 50} y={top + st.h / 2 + 44} s={26} c={C.blue} o={darker}>the compiler mostly hides this</Tx> : null}
          </g>;
        })}
        {/* find bags */}
        {[['reference manuals', '20.88s'], ['errata', '21.96s'], ['app note: ADC basics', '24.40s']].map(([t, k], i) => (
          <g key={t} opacity={S.ease(k, 12)}>
            <IconFindBag x={170} y={700 + i * 100} s={0.8} />
            <Tx x={215} y={712 + i * 100} s={26} c={C.text}>{t}</Tx>
          </g>
        ))}
        {/* use it */}
        {S.on('27.76s') ? <g opacity={S.ease('27.76s', 12)}>
          <path d={`M1640,${TY} L1660,${TY} L1660,${TY + 600} L1640,${TY + 600} M1660,${TY + 300} L1680,${TY + 300}`} fill="none" stroke={C.gold} strokeWidth={4} />
          <Tx x={1694} y={TY + 312} s={40} c={C.gold} w={800}>use it</Tx>
        </g> : null}
      </Svg>
      {cut > 0 ? <Illus x={TX} y={TY + 640} at="3.44s" /> : null}
    </>
  );
};
