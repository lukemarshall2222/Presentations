// Scenes for section 10: The wider world
import React from 'react';
import {burlap} from '@remotion/effects/burlap';
import {C, H, Svg, rgba, useS} from '../kit';
import {Fx} from '../fx';
import {Tx, Cap, Pan, Grid, Dict, RuleWall, Lamp, lerp, txt, useFade, CW} from '../motifs';
import {DICT4, DICT5} from './s6';

// ---------------------------------------------------------------- F35: where the idea came from
const TH = [
  {k: '2.72s', y: 360, c: C.blue, name: 'Curry', cap: 'first glimpses of dependent types'},
  {k: '7.12s', y: 500, c: C.green, name: 'de Bruijn', cap: 'Automath · from the late 1960s'},
  {k: '14s', y: 640, c: C.coral, name: 'Howard', cap: 'propositions as types · 1968'},
];
export const F35: React.FC = () => {
  const S = useS();
  const X0 = 120, X1 = 1060, BX = 1300, BY = 500, BX2 = 1800;
  const m1 = S.on('21.76s') ? S.ease('21.76s', 24) : 0;
  const m2 = S.on('23.28s') ? S.ease('23.28s', 24) : 0;
  const merge = [m1, m2, m1];
  const fxOn = S.on('20.72s') && !S.on('25s');
  const tex = fxOn ? Math.min(S.lin('20.72s', 10), 1 - S.lin('24.4s', 18)) : 0;
  const branch = (k: string, y: number, label: string, x0: number) => S.on(k) ? (
    <>
      <Svg><path d={`M${x0},${BY + 10} C${x0},${y - 40} ${x0 - 40},${y} ${x0 - 160},${y}`} fill="none" stroke={C.lilac} strokeWidth={4}
        strokeDasharray="500 500" strokeDashoffset={500 * (1 - S.ease(k, 16))} /></Svg>
      <div style={{position: 'absolute', left: 0, width: x0 - 176, top: y - 20, textAlign: 'right', opacity: S.lin(k, 10, 8), ...txt(30, 700, C.lilac), whiteSpace: 'nowrap'}}>{label}</div>
    </>
  ) : null;
  // the band: strands twisting from BX to BX2
  const strand = (j: number, n: number) => {
    const pts: string[] = [];
    for (let x = BX; x <= BX2; x += 10) pts.push(`${x},${BY + 12 * Math.sin((x - BX) / 28 + (j * 2 * Math.PI) / n)}`);
    return pts.join(' ');
  };
  return (
    <>
      <H color={C.parch}>Where the idea came from</H>
      {/* the woven ground (burlap), only while the threads are woven */}
      {fxOn ? (
        <Fx x={100} y={300} w={1740} h={420} style={{opacity: tex}} effects={[burlap({amount: 0.85, size: 7, roughness: 0.7, seed: 3, color: '#14110c'})]}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#4a4030'}} />
        </Fx>
      ) : null}
      <Svg>
        {TH.map((t, i) => {
          if (!S.on(t.k)) return null;
          const p = S.ease(t.k, 20);
          const m = merge[i];
          const L = X1 - X0;
          return <g key={i}>
            <line x1={X0} y1={t.y} x2={X0 + L * p} y2={t.y} stroke={t.c} strokeWidth={5} strokeLinecap="round" />
            {m > 0 ? <path d={`M${X1},${t.y} C${X1 + 140},${t.y} ${BX - 120},${BY} ${BX},${BY}`} fill="none" stroke={t.c} strokeWidth={5} strokeDasharray="400 400" strokeDashoffset={400 * (1 - Math.min(1, m * 1.6))} /> : null}
            {m > 0.6 ? <polyline points={strand(i === 1 ? 2 : i === 2 ? 1 : 0, 3)} fill="none" stroke={t.c} strokeWidth={5} strokeDasharray="600 600" strokeDashoffset={600 * (1 - (m - 0.6) / 0.4)} /> : null}
          </g>;
        })}
      </Svg>
      {TH.map((t, i) => S.on(t.k) ? (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: X0, top: t.y - 58, opacity: S.lin(t.k, 10), ...txt(32, 800, t.c), whiteSpace: 'nowrap'}}>{t.name}<span style={{...txt(28, 500, C.text)}}>{'  ' + t.cap}</span></div>
        </React.Fragment>
      ) : null)}
      <Cap x={X0} y={516} at="10.88s" s={26} c={C.dim} it>the first system to formalise mathematics in type theory</Cap>
      <Cap x={X0 + 720} y={590} at="18.56s" s={26} c={C.dim} it>(published 1980)</Cap>
      {/* the band's name */}
      {m1 > 0.6 ? <div style={{position: 'absolute', left: BX, top: BY - 74, width: BX2 - BX, textAlign: 'center', opacity: (m1 - 0.6) / 0.4, ...txt(32, 800, C.paper), whiteSpace: 'nowrap'}}>
        Curry–Howard<span style={{color: C.green, opacity: m2}}>–de Bruijn</span>
      </div> : null}
      {branch('25.36s', 780, 'Martin-Löf type theory (1980): + dependent pairs, + inductive types', 1400)}
      {branch('31.6s', 880, 'Edinburgh LF (1987), later Twelf', 1520)}
      <Cap x={1344} y={916} at="34.44s" s={26} c={C.dim} it style={{transform: 'translateX(-100%)', whiteSpace: 'nowrap'}}>λP as a framework for defining logics</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F36: in real tools
export const F36: React.FC = () => {
  const S = useS();
  const CW0 = 340, CH = 170, CY = 300;
  const xs = [160, 560, 960, 1360];
  const flip = S.on('4.24s') ? S.ease('4.24s', 18) : 0;
  const face = (title: string, sub?: string, c = C.paper): React.ReactNode => (
    <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: C.panel, border: `2.5px solid ${rgba(c, 0.7)}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backfaceVisibility: 'hidden'}}>
      <div style={{...txt(48, 800, c)}}>{title}</div>
      {sub ? <div style={{...txt(26, 500, C.dim), marginTop: 4}}>{sub}</div> : null}
    </div>
  );
  const card = (i: number, k: string, node: React.ReactNode) => S.on(k) ? (
    <div style={{position: 'absolute', left: xs[i], top: CY + (1 - S.ease(k, 12)) * 20, width: CW0, height: CH, opacity: S.lin(k, 8)}}>{node}</div>
  ) : null;
  const drop = (i: number) => S.on('12.72s', i * 3) ? S.ease('12.72s', 14, i * 3) : 0;
  const LINEY = 720;
  return (
    <>
      <H color={C.paper}>In real tools</H>
      {card(0, '3.12s', (
        <div style={{position: 'absolute', inset: 0, perspective: 900}}>
          <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${180 * flip}deg)`}}>
            {face('Coq')}
            <div style={{position: 'absolute', inset: 0, transform: 'rotateY(180deg)', backfaceVisibility: 'hidden'}}>{face('Rocq', 'formerly Coq')}</div>
          </div>
        </div>
      ))}
      {card(1, '5.04s', face('Agda'))}
      {card(2, '5.92s', face('Nuprl'))}
      {card(3, '11.44s', face('Idris'))}
      <Tx x={xs[1] + CW0 / 2} y={CY + CH + 24} t="{v|Vec A n}" s={30} center o={S.on('8.44s') ? S.lin('8.44s', 10) : 0} />
      <Tx x={xs[3] + CW0 / 2} y={CY + CH + 24} t="{v|Vect n a}" s={30} center o={S.on('11.44s') ? S.lin('11.44s', 10, 6) : 0} />
      <Cap x={xs[1]} y={CY + CH + 80} at="8.44s" s={26} c={C.dim} w={760}>vectors that carry their length</Cap>
      <Svg>
        {xs.map((x, i) => drop(i) > 0 ? <line key={i} x1={x + CW0 / 2} y1={CY + CH + (i % 2 ? 130 : 10)} x2={x + CW0 / 2} y2={lerp(CY + CH + (i % 2 ? 130 : 10), LINEY, drop(i))} stroke={C.slate} strokeWidth={3} /> : null)}
        {S.on('12.72s') ? <line x1={xs[0] + CW0 / 2} y1={LINEY} x2={lerp(xs[0] + CW0 / 2, xs[3] + CW0 / 2, S.ease('12.72s', 14, 10))} y2={LINEY} stroke={C.slate} strokeWidth={3} /> : null}
      </Svg>
      <Cap x={960} y={LINEY + 30} at="14.08s" s={40} c={C.paper} wt={700} center w={1400}>a proof is a term</Cap>
      <Cap x={960} y={LINEY + 96} at="15.76s" s={36} c={C.amber} wt={700} center w={1400}>checking it is type checking</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F37: mini ID card
export const F37: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const X = 160, Y = 230, W = 1600, Hh = 760, RH = 140, TX = 1480, TW = 240, TH2 = 116;
  const thumb = (i: number, k: string, node: React.ReactNode) => S.on(k) ? (
    <div style={{position: 'absolute', left: TX, top: Y + 40 + i * RH, width: TW, height: TH2, borderRadius: 10, overflow: 'hidden', background: '#1a1d23', border: `2px solid ${rgba(C.rose, 0.5)}`, opacity: S.lin(k, 10), transform: `scale(${0.9 + 0.1 * S.ease(k, 12)})`}}>{node}</div>
  ) : null;
  const field = (i: number, label: string, k: string, body: React.ReactNode) => S.on(k) ? (
    <div style={{position: 'absolute', left: X + 50, top: Y + 66 + i * RH, opacity: S.lin(k, 10), display: 'flex', alignItems: 'baseline', gap: 20, whiteSpace: 'nowrap'}}>
      <span style={{...txt(28, 800, C.rose), width: 170, display: 'inline-block'}}>{label}</span>
      <span style={{...txt(36, 600, C.text)}}>{body}</span>
    </div>
  ) : null;
  const on = (k: string) => S.on(k) ? S.lin(k, 10) : 0;
  return (
    <>
      <H color={C.rose}>In short</H>
      <div style={{position: 'absolute', left: X, top: Y, width: W, height: Hh, borderRadius: 24, background: C.panel, border: `4px solid ${C.rose}`, opacity: fade(0)}} />
      {field(0, 'Name', '1.12s', <>λP<span style={{opacity: on('2.48s'), color: C.text}}>: types depending on terms</span></>)}
      {field(1, 'New', '5.76s', <>families of types<span style={{opacity: on('7.2s'), color: C.text}}> and <span style={{color: C.coral}}>Π</span>-types</span></>)}
      {field(2, 'Rules', '8.56s', <>seven<span style={{opacity: on('9.8s'), color: C.text}}>, three rewritten for <span style={{color: C.coral}}>Π</span></span></>)}
      {field(3, 'Codes', '12.48s', <>minimal predicate logic (⇒ as →, ∀ as <span style={{color: C.coral}}>Π</span>)</>)}
      {field(4, 'Big idea', '16.08s', <>propositions as types<span style={{opacity: on('17.92s'), color: C.text}}>, proofs as terms</span></>)}
      {/* thumbnails of earlier slides */}
      {thumb(0, '2.48s', <div style={{position: 'absolute', left: 10, top: 2, transform: 'scale(0.22)', transformOrigin: 'top left'}}><Grid x={0} y={0} cw={400} ch={240} fill={1} coral={1} s={40} /></div>)}
      {thumb(1, '5.76s', <>
        <Tx x={14} y={14} t="V 0  V 1  V 2" s={22} c={C.lilac} />
        <Tx x={14} y={60} t="{c|Π}n : nat. V n" s={22} o={on('7.2s')} />
      </>)}
      {thumb(2, '9.8s', <div style={{position: 'absolute', left: 10, top: 6, transform: 'scale(0.128)', transformOrigin: 'top left'}}><RuleWall x={0} y={0} glow={1} /></div>)}
      {thumb(3, '12.48s', <div style={{position: 'absolute', left: 8, top: 6, transform: 'scale(0.26)', transformOrigin: 'top left'}}><Dict x={0} y={0} w={840} rh={52} s={24} rows={[...DICT4, DICT5, {l: 'A ⇒ B', r: 'A → B'}, {l: '∀x∈S P(x)', r: '{c|Π}x : S. P x'}]} /></div>)}
      {thumb(4, '17.92s', <Lamp x={TW / 2} y={TH2 / 2 + 6} r={30} lit={1} />)}
    </>
  );
};
