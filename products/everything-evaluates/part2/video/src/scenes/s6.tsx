// Scenes for section 6: Outro (S6-1, S6-2)
import React from 'react';
import {C, rgba, useS, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Frame, Stencil, Beads, slotBox, frameSize, lerp, clamp01, txt, hatch, WOOD} from '../motifs';
import {ShopCard} from './s5';

type K = string | number;

/** A panel whose facing edge can grow fingers (a box joint). side: which edge faces the other panel. */
const Panel: React.FC<{x: number; y: number; w: number; h: number; c: string; o: number; side: 'r' | 'l'; fingers: number; odd: boolean; children?: React.ReactNode}> = ({x, y, w, h, c, o, side, fingers, odd, children}) => {
  if (o <= 0.001) return null;
  const F = 40 * fingers, n = 6, fh = h / n;
  // a polygon for the body plus tabs on the facing edge (tabs on even slots, or odd)
  const pts: string[] = [];
  if (side === 'r') {
    pts.push(`0px 0px`);
    for (let i = 0; i < n; i++) {
      const tab = (i % 2 === 0) !== odd;
      const ex = tab ? w + F : w;
      pts.push(`${ex}px ${i * fh}px`, `${ex}px ${(i + 1) * fh}px`);
    }
    pts.push(`0px ${h}px`);
  } else {
    for (let i = 0; i < n; i++) {
      const tab = (i % 2 === 0) !== odd;
      const ex = tab ? -F : 0;
      pts.push(`${ex}px ${i * fh}px`, `${ex}px ${(i + 1) * fh}px`);
    }
    pts.push(`${w}px ${h}px`, `${w}px 0px`);
  }
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
      <div style={{position: 'absolute', left: side === 'l' ? -40 : 0, top: 0, width: w + 40, height: h}}>
        <div style={{position: 'absolute', inset: 0, clipPath: `polygon(${pts.map(p => p.replace(/^(-?[\d.]+)px/, (_, a) => `${+a + (side === 'l' ? 40 : 0)}px`)).join(', ')})`, background: `linear-gradient(180deg, ${rgba(c, 0.16)}, ${rgba(c, 0.08)})`}} />
      </div>
      <div style={{position: 'absolute', inset: 0, borderRadius: 6, borderTop: `5px solid ${c}`}} />
      {children}
    </div>
  );
};

// ---------------------------------------------------------------- S6-1
export const F29: React.FC = () => {
  const S = useS();
  const PY = 240, PH = 425;
  const L = S.on('2.04s') ? S.ease('2.04s', 14) : 0, R = S.on('14.72s') ? S.ease('14.72s', 14) : 0;
  const fingers = S.on('28.48s') ? S.ease('28.48s', 16) : 0;
  const join = S.on('31.12s') ? S.ease('31.12s', 16) : 0;
  const lx = 100 + 40 * join, rx = 1000 - 40 * join;
  const small = S.on('10.72s') ? S.sp('10.72s') : 0;
  const line = (k: K, t: string, c: string = C.text) => S.on(k) ? <div style={{marginTop: 12, opacity: S.lin(k, 10), ...txt(30, 600, c)}}>{t}</div> : null;
  const strip = S.on('20.04s') ? S.ease('20.04s', 14) : 0;
  const fs = frameSize(2, 130);
  const ys = slotBox(1, 130);
  return (
    <>
      <H color={C.green} at="0.80s">In short</H>
      <Panel x={lx} y={PY} w={820} h={PH} c={C.violet} o={L} side="r" fingers={fingers} odd={false}>
        <div style={{position: 'absolute', left: 30, top: 22, ...txt(30, 800, C.violet)}}>build</div>
        <Frame x={40} y={110} sw={130} vs={32} slots={[{n: 'x', v: '4.3'}, {n: 'y', v: small > 0 ? '' : '3.4'}]} />
        {small > 0 ? <Frame x={40 + ys.x + 33} y={110 + ys.y + 4} sw={40} sh={30} slots={[{n: ''}]} scale={0.8 * small} noTab /> : null}
        <div style={{position: 'absolute', left: 40, top: 110 + fs.h + 10}}>
          {line('4.56s', 'structures: named fields')}
          {line('6.64s', 'inductive types: a choice of constructors')}
        </div>
        <div style={{position: 'absolute', left: 420, top: 120, width: 360, ...txt(28, 600, C.dim), whiteSpace: 'normal', opacity: small}}>some holding smaller values of the same type</div>
      </Panel>
      <Panel x={rx} y={PY} w={820} h={PH} c={C.blue} o={R} side="l" fingers={fingers} odd>
        <div style={{position: 'absolute', left: 70, top: 22, ...txt(30, 800, C.blue)}}>take apart</div>
        <Stencil x={80} y={150} label="Nat.succ k" holes={[{n: 'k'}]} sw={160} named={1} />
        <div style={{position: 'absolute', left: 80, top: 322}}>
          {line('15.76s', 'one arm per constructor')}
          {line('18.08s', 'the same shapes you built with')}
        </div>
      </Panel>
      {fingers > 0 ? <Illus x={1700} y={PY - 44} at="28.48s" /> : null}
      {/* the strip: recursion follows the shape */}
      {strip > 0 ? (
        <div style={{position: 'absolute', left: 100, top: 762, width: 1720, height: 232, opacity: strip, borderRadius: 14, background: rgba(C.green, 0.07), borderTop: `5px solid ${C.green}`}}>
          <div style={{position: 'absolute', left: 30, top: 20, ...txt(30, 800, C.green)}}>recursion</div>
          <Svg style={{left: -100, top: -762}}><Beads x={620} y={880} n={3} capLabel="" /></Svg>
        </div>
      ) : null}
      <ShopCard x={800} y={776} w={760} s={26} o={strip} lines={[{t: 'an answer at zero', at: '23.44s'}, {t: 'a step to the next', at: '24.32s'}, {t: 'and Lean checks they stop', at: '25.92s'}]} />
      {join > 0 ? (
        <div style={{position: 'absolute', left: 260, width: 1400, top: PY + PH + 6, opacity: join, textAlign: 'center'}}>
          <span style={{display: 'inline-block', padding: '10px 30px', borderRadius: 12, background: C.bg, border: `2.5px solid ${C.green}`, ...txt(36, 800, C.text), boxShadow: '0 10px 30px rgba(0,0,0,0.6)'}}>Knowing how to build a value means knowing how to take it apart.</span>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S6-2
export const F30: React.FC = () => {
  const S = useS();
  const FX = 520, FY = 560;
  const fr = S.lin('0.00s', 10);
  const lift = S.on('s1') ? S.ease('s1', 16) : 0;
  const title = S.on('1.28s') ? S.sp('1.28s') : 0;
  return (
    <>
      <Frame x={FX} y={FY} slots={[{n: 'x', v: '4.3'}, {n: 'y', v: '3.4'}]} o={0.45 * fr} scale={1.3} />
      <Stencil x={lerp(FX, 1040, lift)} y={FY - lift * 10} label="{ x := a, y := b }" holes={[{n: 'a'}, {n: 'b'}]} named={1} o={0.5 * lift} scale={1.3} />
      {title > 0 ? <div style={{position: 'absolute', left: 0, width: 1920, top: 320, textAlign: 'center', opacity: Math.min(1, title * 1.5), transform: `scale(${0.92 + 0.08 * title})`, ...txt(112, 800, C.text)}}>Build It, Take It Apart</div> : null}
    </>
  );
};
