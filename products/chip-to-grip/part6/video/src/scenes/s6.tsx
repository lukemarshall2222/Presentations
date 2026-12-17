// Scenes for section 6: Outro (S6-1, S6-2)
import React from 'react';
import {longShadows} from '@remotion/effects/long-shadows';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Fx} from '../fx';
import {PAPER, LIL, lerp, clamp01, mix, txt, Lbl, Tg, StopTags, RoverSide, BDG, BDWires, BDBoxes} from '../motifs';

type P = [number, number];

// ---------------------------------------------------------------- S6-1 Every box, one idea (callback: the block diagram of S1-4)
export const F19: React.FC = () => {
  const S = useS();
  const Z = 0.85, OY = 236; // the diagram, scaled about (960, OY)
  const back = S.on('0.48s') ? S.lin('0.48s', 14) : 0;
  const g = (k: string) => (S.on(k) ? S.ease(k, 12) : 0);
  const body = g('2.48s'), sens = g('s2'), chip = g('9.60s'), mus = g('s4'), loops = g('15.12s');
  const stand = S.on('27.04s') ? S.ease('27.04s', Math.max(1, S.at('28.36s') - S.at('27.04s'))) : 0;
  const cables = S.on('27.52s') ? S.ease('27.52s', 18) : 0;
  const st = {sens: [1, 1, 1, 1], chip: 1, mot: 1, drv: 1, radio: 1, hand: 1, nn: 1, nnSettle: 1, dimAll: 1, glow: {sens, chip, mus, loops}};
  const tf = `translate(${960 * (1 - Z)}px, ${OY * (1 - Z)}px) scale(${Z})`;
  const G = BDG;
  const droop = (a: P, b: P, k: string) => <path key={k} d={`M${a[0]},${a[1]} C${a[0] + 60},${a[1] + 70} ${b[0] - 60},${b[1] + 70} ${b[0]},${b[1]}`} fill="none" stroke="#11141a" strokeWidth={9} strokeLinecap="round" />;
  const rc = (b: any): P => [b.x + b.w, b.y + b.h / 2], lc = (b: any): P => [b.x, b.y + b.h / 2];
  const cableList: React.ReactNode[] = [
    ...G.sens.map((b, i) => droop(rc(b), [G.chip.x, G.chip.y + 30 + i * 40], 's' + i)),
    ...G.drv.map((d, i) => droop(rc(G.chip), lc(d), 'd' + i)),
    ...G.mot.map((m, i) => droop(rc(G.drv[i < 3 ? 0 : 1]), lc(m), 'm' + i)),
  ];
  const tags: [number, string, number, number, string][] = [
    [body, 'a body', 905, 872, LIL], [sens, 'sensing', 110, 750, C.amber], [chip, 'a computer on a chip', 520, 620, C.blue],
    [mus, 'muscles', 1600, 470, LIL], [loops, 'loops: reflexes, feedback, learning', 905, 800, C.blue],
  ];
  const ask = S.on('30.00s') ? S.sp('30.00s') : 0;
  return (
    <>
      <StopTags cur={4} at={-100} clear="0.48s" />
      <H color={C.green} at="0.20s">Every box, one idea</H>
      <div style={{position: 'absolute', inset: 0, opacity: back, transform: tf, transformOrigin: '0 0'}}>
        <Svg>
          <rect x={80} y={236} width={1760} height={724} rx={22} fill={mix('#1d2028', '#3a3530', stand)} stroke={rgba(C.slate, 0.35)} strokeWidth={3} />
          <RoverSide x={960} y={560} s={2.8} o={lerp(0.12, 0.3, body) * (1 - 0.6 * stand)} sensors={[1, 1, 1, 1]} chip={1} radio={1} />
          <g opacity={1 - stand}><BDWires st={st} /></g>
          {loops > 0 ? <g opacity={loops * (1 - stand)}>
            <path d={`M410,346 C480,346 490,450 ${G.chip.x},450`} fill="none" stroke={C.blue} strokeWidth={8} />
            <path d={`M850,510 C930,510 930,440 ${G.drv[0].x},440`} fill="none" stroke={C.blue} strokeWidth={8} />
            <path d={`M850,510 C930,510 930,654 ${G.drv[1].x},654`} fill="none" stroke={C.blue} strokeWidth={8} />
          </g> : null}
          {cables > 0 ? <g opacity={cables}>{cableList}</g> : null}
        </Svg>
      </div>
      {/* the boxes: flat on the board, then standing up as parts, each with a long shadow */}
      <div style={{position: 'absolute', inset: 0, opacity: back}}>
        <Fx w={1920} h={1080} effects={S.on('27.04s') ? [longShadows({length: Math.max(0, Math.round(110 * stand)), angle: 45, color: '#05070b', opacity: clamp01(0.85 * stand)})] : []}>
          <div style={{position: 'absolute', inset: 0, transform: `${tf} translateY(${-10 * stand}px)`, transformOrigin: '0 0'}}>
            <Svg><BDBoxes st={st} /></Svg>
          </div>
        </Fx>
      </div>
      <div style={{position: 'absolute', inset: 0, transform: tf, transformOrigin: '0 0'}}>
        {tags.map(([k, t, x, y, c], i) => k > 0 ? <div key={i} style={{position: 'absolute', left: x, top: y, opacity: k * (1 - 0.5 * stand), transform: `translateY(${(1 - k) * 16}px)`}}><Tg c={C.green} s={34}><span style={{color: c}}>●</span> {t}</Tg></div> : null)}
        {ask > 0 ? <div style={{position: 'absolute', left: 1600, top: 560, width: 270, height: 130, opacity: Math.min(1, ask * 1.5), transform: `scale(${0.8 + 0.2 * ask})`, borderRadius: 16, border: `4px dashed ${C.text}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.text)}}>what to build?</div> : null}
      </div>
      {S.on('19.68s') ? (
        <div style={{position: 'absolute', left: 160, top: 860, width: 1600, opacity: S.lin('19.68s', 12), transform: `translateY(${(1 - S.ease('19.68s', 14)) * 30}px)`, boxSizing: 'border-box', padding: '20px 30px', borderRadius: 18, background: rgba(C.green, 0.14), border: `3px solid ${C.green}`, textAlign: 'center', ...txt(38, 700, C.text), whiteSpace: 'normal'}}>
          A real robot is every idea at once, planned and built one box at a time.
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S6-2 Title card
export const F20: React.FC = () => {
  const S = useS();
  const rov = S.lin('0.00s', 20);
  const ring = S.on('s1') ? clamp01((S.f - S.at('s1')) / Math.max(1, S.at('2.40s') - S.at('s1'))) : 0;
  const R = 300, CX = 960, CY = 590;
  const a1 = -90 + 359.9 * ring;
  const pt = (a: number): P => [CX + R * Math.cos(a * Math.PI / 180), CY + R * Math.sin(a * Math.PI / 180)];
  const e = pt(a1);
  const title = S.on('2.40s') ? S.sp('2.40s') : 0;
  return (
    <>
      <Svg>
        <RoverSide x={960} y={650} s={3.3} o={0.13 * rov} sensors={[1, 1, 1, 1]} chip={1} radio={1} />
        {ring > 0 ? <path d={`M${pt(-90)[0]},${pt(-90)[1]} A${R},${R} 0 ${ring > 0.5 ? 1 : 0} 1 ${e[0]},${e[1]}`} fill="none" stroke={C.green} strokeWidth={10} strokeLinecap="round" /> : null}
        {ring > 0 && ring < 1 ? <polygon points="0,0 -30,-15 -30,15" fill={C.green} transform={`translate(${e[0]},${e[1]}) rotate(${a1 + 90})`} /> : null}
      </Svg>
      <In at="0.00s" x={140} y={130} from="left"><div style={txt(64, 800, C.text)}>Plan it,</div></In>
      <In at="0.96s" x={384} y={130} from="left"><div style={txt(64, 800, C.text)}>build it,</div></In>
      {title > 0 ? <div style={{position: 'absolute', left: 0, width: 1920, top: CY - 52, textAlign: 'center', opacity: Math.min(1, title * 1.5), transform: `scale(${0.85 + 0.15 * title})`, ...txt(84, 800, C.text)}}>Built for Real</div> : null}
    </>
  );
};
