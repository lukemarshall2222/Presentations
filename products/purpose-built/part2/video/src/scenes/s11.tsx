// Scenes for section 11: Outro (S11-1)
import React from 'react';
import {C, rgba, useS, Svg, In} from '../kit';
import {Lb, Draw, txt, clamp01, lerp} from '../motifs';

// the four one-stroke glyphs of S0-2 (callback), drawn in a 360 × 300 box
const GLYPH = [
  'M135,110 L225,110 L225,190 L135,190 Z M180,110 L180,50 M170,62 L180,50 L190,62 M225,150 L300,150 M288,140 L300,150 L288,160 M180,190 L180,250 M170,238 L180,250 L190,238 M135,150 L60,150 M72,140 L60,150 L72,160',
  'M80,60 L280,60 L280,240 L80,240 Z M140,110 L220,110 L220,190 L140,190 Z M280,110 L330,110 M280,190 L330,190',
  'M150,50 L210,50 L210,90 L150,90 Z M180,90 L180,125 M90,125 L270,125 M90,125 L90,160 M180,125 L180,160 M270,125 L270,160 M65,160 L115,160 L115,195 L65,195 Z M155,160 L205,160 L205,195 L155,195 Z M245,160 L295,160 L295,195 L245,195 Z',
  'M70,190 L290,190 L290,240 L70,240 Z M70,130 L210,130 L210,180 L70,180 Z M220,130 L290,130 L290,180 L220,180 Z M110,70 L290,70 L290,120 L110,120 Z',
];
const CELLS = [
  {x: 100, y: 160, k: '2.08s', h: 'Context', t: 'who and what the device talks to'},
  {x: 520, y: 160, k: '5.84s', h: 'Block', t: 'chips, wires, code from the wires up'},
  {x: 100, y: 515, k: '10.16s', h: 'Organigram', t: 'who tells whom; watch for two bosses'},
  {x: 520, y: 515, k: '15.28s', h: 'Layering', t: 'size is complexity; boxes that only touch each other can merge'},
];
/** Small box-only thumbnails each glyph opens into (in a 360 × 200 box). */
const Thumb: React.FC<{i: number; p: number; ring: number; fold: number}> = ({i, p, ring, fold}) => {
  const b = (x: number, y: number, w: number, h: number, c: string, key: string, extra?: any) => <rect key={key} x={x} y={y} width={w} height={h} rx={6} fill={rgba(c, 0.2)} stroke={c} strokeWidth={3} {...extra} />;
  const items: React.ReactNode[] = [];
  if (i === 0) {
    items.push(b(140, 70, 80, 50, C.blue, 'd'), b(20, 20, 70, 36, C.slate, 'a'), b(270, 20, 70, 36, C.slate, 'b'), b(20, 140, 70, 36, C.slate, 'c'), b(270, 140, 70, 36, C.slate, 'e'));
    items.push(<path key="l" d="M90,38 L140,85 M270,38 L220,85 M90,158 L140,110 M270,158 L220,110" stroke={C.dim} strokeWidth={3} />);
  } else if (i === 1) {
    items.push(b(20, 70, 70, 60, C.slate, 'f'), b(130, 20, 210, 160, C.slate, 'p'), b(150, 80, 60, 40, C.teal, 's'), b(230, 40, 90, 40, C.blue, 'r'), b(230, 110, 90, 40, C.blue, 'q'));
    items.push(<line key="l" x1={90} y1={100} x2={150} y2={100} stroke={C.copper} strokeWidth={4} />);
  } else if (i === 2) {
    items.push(b(150, 4, 60, 30, C.blue, 'm'), b(60, 56, 60, 30, C.blue, 'd'), b(240, 56, 60, 30, C.blue, 'l'), b(20, 108, 50, 30, C.blue, 't'), b(90, 108, 50, 30, C.blue, 'i'), b(55, 160, 60, 30, C.teal, 'f'));
    items.push(<path key="l" d="M180,34 L180,45 L90,45 L90,56 M180,45 L270,45 L270,56 M90,86 L90,97 L45,97 L45,108 M90,97 L115,97 L115,108 M45,138 L45,150 L75,150 L75,160 M115,138 L115,150 L95,150 L95,160 M270,86 L270,175 L115,175" fill="none" stroke={C.dim} strokeWidth={2.5} />);
    if (ring > 0) items.push(<rect key="rg" x={49} y={154} width={72} height={42} rx={9} fill="none" stroke={C.red} strokeWidth={3.5} opacity={ring} />);
  } else {
    items.push(b(20, 20, 320, 34, C.blue, 'r'), b(20, 62, 100, 34, C.blue, 't'), b(130, 62, 80, 34, C.blue, 'i'));
    // the two single-user pairs: upper box, and a lower box that folds up into it
    [[220, 'a'], [285, 'b']].forEach(([x, k]) => {
      items.push(b(x as number, 62, 55, lerp(76, 118, fold), C.blue, 'u' + k));
      items.push(<rect key={'lo' + k} x={x as number} y={lerp(146, 146 - 42 * 0, fold)} width={55} height={34} rx={6} fill={rgba(C.teal, 0.25)} stroke={C.teal} strokeWidth={3} transform={`translate(0,${-0 * fold})`} opacity={1 - fold} />);
      if (fold > 0.5) items.push(<rect key={'band' + k} x={(x as number) + 4} y={160} width={47} height={14} rx={4} fill={rgba(C.teal, 0.6)} opacity={(fold - 0.5) * 2} />);
    });
    items.push(b(20, 104, 190, 34, C.teal, 'f'), b(20, 146, 90, 34, C.teal, 's'));
  }
  return <g opacity={p}>{items}</g>;
};

// the compact layering diagram, with the SN flash driver split off
type CB = {x: number; y: number; w: number; h: number; t: string; c: string};
const R = (i: number) => 300 + i * 105;
const CL: Record<string, CB> = {
  logging: {x: 960, y: R(0), w: 160, h: 90, t: 'Logging', c: C.blue},
  rendering: {x: 1135, y: R(0), w: 705, h: 90, t: 'Rendering', c: C.blue},
  sn: {x: 960, y: R(1), w: 160, h: 90, t: 'Serial number', c: C.blue},
  text: {x: 1135, y: R(1), w: 190, h: 90, t: 'Text and fonts', c: C.blue},
  images: {x: 1340, y: R(1), w: 150, h: 90, t: 'Images', c: C.blue},
  lcd: {x: 1505, y: R(1), w: 155, h: 195, t: 'LCD', c: C.blue},
  back: {x: 1675, y: R(1), w: 165, h: 195, t: 'Backlight', c: C.blue},
  sndrv: {x: 960, y: R(2), w: 160, h: 90, t: 'SN flash driver', c: C.teal},
  flash: {x: 1135, y: R(2), w: 355, h: 90, t: 'Flash', c: C.teal},
  spi: {x: 1135, y: R(3), w: 200, h: 90, t: 'SPI', c: C.teal},
};
export const F32: React.FC = () => {
  const S = useS();
  const g = S.ease('0.72s', 16);
  const ring = S.ease('13.92s', 10), fold = S.ease('20.00s', 22);
  const lay = S.ease('26.64s', 16);
  const slips = S.ease('27.28s', 16);
  const redF = S.on('28.64s') ? clamp01((S.f - S.at('28.64s')) / (S.at('30.32s') - S.at('28.64s'))) : 0;
  const blueF = S.on('31.36s') ? clamp01((S.f - S.at('31.36s')) / (S.at('33.44s') - S.at('31.36s'))) : 0;
  const pulse = S.on('36.96s') ? Math.sin(clamp01((S.f - S.at('36.96s')) / 20) * Math.PI) : 0;
  const litR = redF >= 1 ? 1 : 0, litB = blueF >= 1 ? 1 : 0;
  const litOf = (id: string) => (id === 'flash' ? litR : id === 'sn' ? litB : id === 'sndrv' ? Math.max(litR, litB) : 0);
  const ringTo = (b: CB, from: [number, number], p: number, c: string, key: string) => {
    const tx = b.x + b.w / 2, ty = b.y + b.h / 2;
    const x = lerp(from[0], tx, p), y = lerp(from[1], ty, p * p);
    return p > 0 ? <ellipse key={key} cx={x} cy={y} rx={lerp(50, b.w / 2 + (c === C.blue ? 16 : 8), p)} ry={lerp(18, b.h / 2 + (c === C.blue ? 16 : 8), p)} fill="none" stroke={c} strokeWidth={5} /> : null;
  };
  return (
    <>
      {CELLS.map((c, i) => {
        const o = S.ease(c.k, 18);
        return (
          <div key={i} style={{position: 'absolute', left: c.x, top: c.y, width: 400, height: 340, opacity: g, borderRadius: 18, border: `2.5px solid ${rgba(C.dim, 0.35)}`, background: rgba(C.panel, 0.6)}}>
            <svg width={400} height={220} style={{position: 'absolute', left: 0, top: 0}}>
              <g transform="translate(20,0) scale(1,0.8)" opacity={1 - o}><Draw d={GLYPH[i]} p={g} c={C.text} w={5} len={2600} /></g>
              <g transform="translate(20,10)"><Thumb i={i} p={o} ring={ring} fold={fold} /></g>
            </svg>
            <div style={{position: 'absolute', left: 20, right: 20, top: 196, opacity: o}}>
              <div style={{...txt(32, 800, C.text)}}>{c.h}</div>
              <div style={{...txt(24, 600, C.dim), whiteSpace: 'normal', lineHeight: 1.2}}>{c.t}</div>
            </div>
          </div>
        );
      })}
      {/* the foot bar */}
      {S.on('22.48s') ? <div style={{position: 'absolute', left: 100, top: 880, width: 1740, padding: '12px 28px', boxSizing: 'border-box', borderRadius: 14, background: rgba(C.teal, 0.12), border: `2.5px solid ${C.teal}`, opacity: S.ease('22.48s', 12)}}>
        <div style={{...txt(34, 800, C.text)}}>Ask what will change, and hide it in one box.</div>
        <div style={{...txt(32, 700, C.teal), opacity: S.ease('25.64s', 12)}}>Every driver is an adapter.</div>
      </div> : null}
      {/* the compact layering diagram and the two slips */}
      {lay > 0 ? Object.entries(CL).map(([id, b]) => {
        const L = litOf(id) * (1 + 0.6 * pulse);
        return <div key={id} style={{position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, boxSizing: 'border-box', borderRadius: 12, opacity: lay,
          border: `3px solid ${L > 0 ? C.gold : b.c}`, background: `linear-gradient(180deg, ${rgba(L > 0 ? C.gold : b.c, 0.3)}, ${rgba(L > 0 ? C.gold : b.c, 0.14)}), ${C.bg}`, boxShadow: L > 0 ? `0 0 ${24 * L}px ${rgba(C.gold, 0.6)}` : undefined,
          display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', ...txt(24, 700, C.text), whiteSpace: 'normal', lineHeight: 1.1, padding: 4}}>{b.t}</div>;
      }) : null}
      {lay > 0 ? <Svg>{[CL.lcd, CL.back].map((b, i) => <rect key={i} x={b.x + 6} y={b.y + b.h - 26} width={b.w - 12} height={18} rx={5} fill={rgba(C.teal, 0.55)} opacity={lay} />)}</Svg> : null}
      {slips > 0 ? <>
        <div style={{position: 'absolute', left: 960, top: lerp(140, 190, slips), opacity: slips, transform: 'rotate(-1.5deg)', border: `2.5px solid ${rgba(C.red, 0.8)}`, borderRadius: 8, padding: '6px 16px', background: rgba(C.text, 0.06), ...txt(26, 700, C.red), fontStyle: 'italic'}}>The flash chip is changing.</div>
        <div style={{position: 'absolute', left: 1380, top: lerp(140, 190, slips), opacity: slips, transform: 'rotate(1.2deg)', border: `2.5px solid ${rgba(C.blue, 0.8)}`, borderRadius: 8, padding: '6px 16px', background: rgba(C.text, 0.06), ...txt(26, 700, C.blue), fontStyle: 'italic'}}>Every unit needs a serial number.</div>
      </> : null}
      <Svg>
        {ringTo(CL.flash, [1130, 240], redF, C.red, 'r1')}
        {ringTo(CL.sndrv, [1130, 240], redF, C.red, 'r2')}
        {ringTo(CL.sn, [1600, 240], blueF, C.blue, 'b1')}
        {ringTo(CL.sndrv, [1600, 240], blueF, C.blue, 'b2')}
      </Svg>
      <Lb at="36.96s" x={960} y={760} w={880} s={34} c={C.text} center>you know exactly where they land</Lb>
    </>
  );
};
