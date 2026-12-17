// Scenes for section 12: Outro (S12-1, S12-2)
import React from 'react';
import {C, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Lb, Sub, Cone, Blob, Bot, Drone, Sat, Fig, Log, seabedPath, lerp, mix, txt} from '../motifs';

const BINS: [string, string][] = [['models', '22.80s'], ['abstraction', '23.44s'], ['testing', '24.52s'], ['tools', '25.28s']];

// S12-1: three cards recall the video; the 27 tags fall into four bins again
export const F35: React.FC = () => {
  const S = useS();
  const CX = [100, 700, 1300], CW = 520, CT = 230, CH = 330;
  const lamp = S.ease('3.24s', 16);
  const amb = S.ease('6.88s', 10) * (1 - S.ease('6.88s', 14, 40));
  // card 3: the swept space
  const RX = 1320, RY = 260, RW = 300, RH = 220;
  const ys = Array.from({length: 9}, (_, k) => RY + (RH * k) / 8);
  const wave = (y: number, x0: number, a: number) => x0 + a * Math.sin(y / 30);
  const gE = ys.map(y => `${wave(y, RX + 120, 12)},${y}`), rE = ys.map(y => `${wave(y, RX + 210, 10)},${y}`);
  const gLit = S.ease('17.44s', 12), rLit = S.ease('19.04s', 12), mapIn = S.ease('14.80s', 14);
  // s4: the sounding line and the bins
  const LX = 960, LY0 = 640;
  const drop = S.ease('20.64s', 20);
  const binX = (i: number) => 330 + i * 420, BY = 900;
  const work = S.ease('26.88s', 12);
  return (
    <>
      <H color={C.blue} at="0.10s">In short</H>
      {CX.map((x, i) => (
        <div key={i} style={{position: 'absolute', left: x, top: CT, width: CW, height: CH, boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${C.line}`, background: rgba(C.panel, 0.6), opacity: S.ease('0.88s', 12, i * 3), overflow: 'hidden'}} />
      ))}
      <Svg>
        <clipPath id="rc1"><rect x={CX[0]} y={CT} width={CW} height={CH} rx={18} /></clipPath>
        {/* card 1: the lamp pool */}
        {lamp > 0 ? (
          <g clipPath="url(#rc1)" opacity={lamp}>
            <path d={seabedPath(CX[0], CX[0] + CW, 470, 3).replace('L' + (CX[0] + CW) + ',1080', `L${CX[0] + CW},${CT + CH}`).replace(`M${CX[0]},1080`, `M${CX[0]},${CT + CH}`)} fill={C.panel2} stroke={C.line} strokeWidth={3} />
            {[[160, 500, 26, 1], [260, 530, 22, 2], [520, 505, 28, 3], [580, 540, 20, 4], [420, 545, 18, 5]].map(([x, y, r, s]) => <Blob key={s} x={x} y={y} r={r} seed={s} o={amb} />)}
            <Cone lx={260 + 58 * 0.9} ly={320 + 8 * 0.9} ox={370} oy={490} rx={90} ry={26} on={lamp} />
            <Sub x={260} y={320} s={0.9} lamp={lamp} />
          </g>
        ) : null}
        {/* card 2: four machines, switched off, with their marks */}
        {S.on('9.04s') ? (
          <g opacity={S.ease('9.04s', 12)}>
            <Bot x={CX[1] + 75} y={380} s={1} c={C.slate} />
            <Drone x={CX[1] + 190} y={360} s={1} c={C.slate} />
            <Sub x={CX[1] + 315} y={370} s={0.75} c={C.slate} />
            <Sat x={CX[1] + 440} y={370} s={0.8} c={C.slate} />
          </g>
        ) : null}
        {S.on('11.28s') ? <Fig x={CX[1] + 260} y={510} s={0.9} o={S.ease('11.28s', 12)} /> : null}
        {/* card 3: the swept space */}
        {mapIn > 0 ? (
          <g opacity={mapIn}>
            <rect x={RX} y={RY} width={RW} height={RH} rx={6} fill="#070a16" stroke={C.line} strokeWidth={3} />
            <path d={`M${RX},${RY} L${gE.join(' L')} L${RX},${RY + RH} Z`} fill={rgba(C.green, 0.12 + 0.45 * gLit)} />
            <path d={`M${gE.join(' L')} L${[...rE].reverse().join(' L')} Z`} fill={rgba(C.red, 0.12 + 0.45 * rLit)} />
            <path d={`M${rE.join(' L')} L${RX + RW},${RY + RH} L${RX + RW},${RY} Z`} fill={rgba(C.amber, 0.2)} />
          </g>
        ) : null}
        {/* s4: the sounding line and its 27 tags */}
        {drop > 0 ? (
          <g>
            <line x1={LX} y1={LY0} x2={LX} y2={lerp(LY0, 1000, drop)} stroke={C.slate} strokeWidth={3} />
            <path d={`M${LX - 12},${lerp(LY0, 1000, drop)} L${LX + 12},${lerp(LY0, 1000, drop)} L${LX + 7},${lerp(LY0, 1000, drop) + 24} L${LX - 7},${lerp(LY0, 1000, drop) + 24} Z`} fill={C.slate} opacity={1 - S.ease('22.80s', 10)} />
          </g>
        ) : null}
        {Array.from({length: 27}, (_, i) => {
          if (!S.on('20.64s', i * 0.5)) return null;
          const col = i % 3, row = Math.floor(i / 3);
          const px = LX - 90 + col * 26, py = 664 + row * 22;
          const bin = i % 4;
          const fall = S.ease(BINS[bin][1], 18, (i % 7) * 1.0);
          const bx = binX(bin) - 70 + ((i * 37) % 140), by = BY + 40 + ((i * 53) % 30);
          const x = lerp(px, bx, fall), y = lerp(py, by, fall);
          const rise = S.ease('20.64s', 10, i * 0.5);
          return <rect key={i} x={x - 10} y={lerp(1000, y, rise) - 10} width={20} height={20} rx={5} fill={rgba(C.teal, 0.35)} stroke={C.teal} strokeWidth={2.5} transform={`rotate(${fall * ((i * 41) % 50 - 25)} ${x} ${y})`} />;
        })}
        {S.on('20.64s') ? BINS.map(([t, k], i) => {
          const lit = Math.max(S.ease(k, 10) * 0.4, work);
          return <path key={t} opacity={S.ease('20.64s', 12, i * 2)} d={`M${binX(i) - 100},${BY} L${binX(i) - 84},${BY + 96} L${binX(i) + 84},${BY + 96} L${binX(i) + 100},${BY}`} fill={rgba(C.teal, 0.05 + 0.25 * lit)} stroke={mix(C.line, C.teal, lit)} strokeWidth={4} strokeLinejoin="round" />;
        }) : null}
      </Svg>
      {/* card 2 marks */}
      {S.on('9.04s') ? [['✓', C.green], ['✗', C.red], ['✓', C.green], ['✗', C.red]].map(([m, c], i) => (
        <div key={i} style={{position: 'absolute', left: CX[1] + 75 + i * 122 - 20, top: 420, width: 40, textAlign: 'center', ...txt(32, 800, c), opacity: S.ease('9.04s', 10, 6 + i * 2)}}>{m}</div>
      )) : null}
      <Lb at="11.28s" x={CX[1] + 310} y={480} s={26} c={C.slate} wt={700}>people</Lb>
      {/* card 3 log */}
      {mapIn > 0 ? <Log x={RX + RW + 20} y={RY} w={160} h={RH} s={22} rowH={36} o={mapIn} title="log" entries={['test', 'proof', 'trial'].map(t => ({t}))} /> : null}
      <Lb at="17.44s" x={RX} y={RY + RH + 14} s={26} c={C.green} wt={700}>rely</Lb>
      <Lb at="19.04s" x={RX + 120} y={RY + RH + 14} s={26} c={C.red} wt={700}>not</Lb>
      {/* card captions */}
      <Lb at="3.24s" x={CX[0]} y={CT + CH + 16} w={CW} s={30} c={C.text} center>underspecified by design</Lb>
      <Lb at="9.04s" x={CX[1]} y={CT + CH + 16} w={CW} s={30} c={C.text} center>every domain fails its own way</Lb>
      <Lb at="14.80s" x={CX[2]} y={CT + CH + 16} w={CW} s={30} c={C.text} center>a map of where to rely</Lb>
      {/* s4 labels */}
      {S.on('20.64s') ? (
        <div style={{position: 'absolute', left: LX + 40, top: 690, opacity: S.ease('20.64s', 10), display: 'flex', alignItems: 'baseline', gap: 16}}>
          <span style={{...txt(64, 800, C.teal, true), lineHeight: 1}}>27</span>
          <span style={{...txt(32, 700, C.text)}}>open challenges</span>
        </div>
      ) : null}
      {BINS.map(([t, k], i) => <Lb key={t} at={k} x={binX(i) - 160} y={BY - 50} w={320} s={30} c={S.on('26.88s') ? C.teal : C.text} center>{t}</Lb>)}
    </>
  );
};

// S12-2: the title card
export const F36: React.FC = () => {
  const S = useS();
  const desc = S.ease('1.36s', 50);
  const SX = lerp(-160, 700, desc), SY = lerp(400, 640, desc), SS = 1.5;
  const lx = SX + 58 * SS, ly = SY + 8 * SS;
  const OX = 960, OY = 940, RX = 300, RY = 70;
  const tr = S.ease('4.88s', 30);
  const pts = Array.from({length: 61}, (_, k) => {
    const a = Math.PI + (k / 60) * Math.PI * 2 * tr;
    return `${OX + (RX + 6) * Math.cos(a)},${OY + (RY + 4) * Math.sin(a)}`;
  });
  return (
    <>
      <Svg>
        <path d={seabedPath(0, 1920, 950, 5)} fill={C.panel2} stroke={C.line} strokeWidth={3} />
        {S.on('1.36s') ? <Cone lx={lx} ly={ly} ox={OX} oy={OY} rx={RX} ry={RY} on={S.ease('1.36s', 16)} /> : null}
        <Sub x={SX} y={SY} s={SS} lamp={S.ease('1.36s', 16)} />
        {tr > 0 ? <path d={`M${pts.join(' L')}`} fill="none" stroke={C.green} strokeWidth={4} /> : null}
      </Svg>
      <In at="1.92s" x={0} y={200} w={1920} from="up">
        <div style={{textAlign: 'center', ...txt(96, 800, C.text)}}>Built for the Unknown</div>
      </In>
      <Lb at="4.88s" d={10} x={OX + RX + 30} y={OY - 70} s={32} c={C.green}>trust: inside</Lb>
    </>
  );
};
