// Chapters 5 and 6: slides 10-1 (now and later), 10-2 (the mathematical version) and 11-1 (the necklace).
import React from 'react';
import {evolve} from '@remotion/effects/evolve';
import {C, FONT, MONO, rgba, useS, In, T, Svg} from '../kit';
import {Fx} from '../fx';
import {Src, Title, Cap, Note, Strand, Pearl, PEARLS, pearlX, STRAND, paint, clamp01, mix} from '../pl';

// ---------------------------------------------------------------- 10-1 · now and later
const INCR = ['#[requires(*x < 1000u32)]', '#[ensures(^x == *x + 1u32)]', 'fn incr(x: &mut u32) { *x += 1 }'];
export const S0501: React.FC = () => {
  const S = useS();
  const X0 = 360, X1 = 1460, Y = 640;
  const slide = S.ease('later', 34, 6);
  return (
    <>
      <Title at="code">Now, and when the borrow ends</Title>
      <Src x={100} y={210} w={1000} s={30} title="incr.rs · for example" at="code" lines={INCR.map((t, i) => ({t, spec: i < 2}))} hl={[{at: 'later', a: 2, b: 2, c: C.violet}]} />
      <In at="now" x={0} y={0} from="fade">
        <Svg>
          <line x1={X0 - 80} y1={Y} x2={X1 + 80} y2={Y} stroke={C.line} strokeWidth={6} strokeLinecap="round" />
          <line x1={X0} y1={Y - 22} x2={X0} y2={Y + 22} stroke={C.text} strokeWidth={5} />
          <line x1={X1} y1={Y - 22} x2={X1} y2={Y + 22} stroke={C.text} strokeWidth={5} />
          <text x={X0} y={Y + 62} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontSize={28} fontWeight={700}>now</text>
          <text x={X1} y={Y + 62} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontSize={28} fontWeight={700}>when the borrow ends</text>
        </Svg>
      </In>
      <In at="now" d={6} x={X0 - 60} y={Y - 110} w={120} from="down"><div style={{textAlign: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 800, color: C.blue, padding: '6px 0', borderRadius: 12, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.12)}}>*x</div></In>
      {S.on('later') ? <div style={{position: 'absolute', left: mix(X0, X1, slide) - 60, top: Y - 110 - 70 * (1 - slide) * (slide > 0 ? 1 : 0), width: 120, textAlign: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 800, color: C.violet, padding: '6px 0', borderRadius: 12, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.14), opacity: S.lin('later', 8), boxSizing: 'border-box'}}>^x</div> : null}
      <In at="later" d={40} x={X1 - 300} y={Y + 100} w={600} from="up"><T s={28} w={700} c={C.violet} center>the last value it will hold</T></In>
      <Strand n={5} adds={['later']} />
    </>
  );
};

// ---------------------------------------------------------------- 10-2 · the mathematical version
const Tile: React.FC<{c: string; children?: React.ReactNode; w?: number}> = ({c, children, w = 420}) => (
  <div style={{width: w, boxSizing: 'border-box', padding: '22px 0', textAlign: 'center', borderRadius: 18, background: rgba(c, 0.14), border: `3px solid ${c}`, fontFamily: MONO, fontSize: 44, fontWeight: 800, color: C.text}}>{children}</div>
);
export const S0502: React.FC = () => {
  const S = useS();
  const g = S.ease('grow', 34);
  const pair = (x: number, mach: React.ReactNode, math: React.ReactNode, mt: string) => (
    <>
      <In at="tiles" x={x} y={260} w={420} from="up"><Tile c={'#e6c07b'}>{mach}</Tile></In>
      <In at="tiles" d={6} x={x + 170} y={390} w={80} from="fade"><div style={{fontFamily: MONO, fontSize: 64, fontWeight: 800, color: C.violet, textAlign: 'center'}}>@</div></In>
      {S.on('grow') ? (
        <Fx x={x - 20} y={500} w={460} h={190} effects={[evolve({progress: g, direction: 'bottom', feather: 0.25} as any)]}>
          <div style={{position: 'absolute', left: 20, top: 20}}><Tile c={C.violet}>{math}</Tile></div>
          <div style={{position: 'absolute', left: 20, top: 150, width: 420, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.violet}}>{mt}</div>
        </Fx>
      ) : null}
    </>
  );
  return (
    <>
      <Title at="tiles">The view</Title>
      {pair(300, paint('7u32', 'a'), '7', 'an Int')}
      {pair(1200, paint('vec![3, 1, 4]', 'b'), 'Seq [3, 1, 4]', 'a Seq')}
      <Cap at="grow" d={40} y={760} s={30}>a value's mathematical version: what most specs are about</Cap>
      <Strand n={6} adds={['grow']} />
    </>
  );
};

// ---------------------------------------------------------------- 11-1 · the necklace
const KEPT = ['match, if, let', 'operators, fields', 'calls to logic functions'];
const ADDED = ['forall · exists', '==>', 'logical ==', 'Int', '^ · @'];
export const S0601: React.FC = () => {
  const S = useS();
  const lift = S.ease('added', 40, 10);
  const CX = 1290, CY = 440, RX = 360, RY = 250;
  const titleO = S.lin('close', 16, 60);
  return (
    <>
      <div style={{opacity: 1 - 0.85 * titleO}}>
        <In at="kept" x={160} y={220} w={620} from="left">
          <T s={36} w={800} c={C.text}>kept from Rust</T>
          {KEPT.map((t, i) => <T key={i} s={32} w={600} c={C.dim} style={{marginTop: 18}}>{t}</T>)}
        </In>
        <In at="added" x={CX - 200} y={300} w={400} from="fade">
          <T s={36} w={800} c={C.violet} center>added</T>
          {ADDED.map((t, i) => <T key={i} s={30} w={700} c={C.text} center style={{marginTop: 12, fontFamily: /[=^@]/.test(t) ? MONO : FONT}}>{t}</T>)}
        </In>
        {/* the strand lifts off the bottom edge and closes into a necklace around the "added" column */}
        <Strand n={7} o={1 - clamp01(lift * 4)} />
        {lift > 0 ? <>
          <Svg>
            <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="none" stroke={rgba(C.text, 0.3 * lift)} strokeWidth={2} />
          </Svg>
          {PEARLS.map((p, i) => {
            const a = (-90 + i * (360 / PEARLS.length) + 20) * Math.PI / 180;
            const tx = CX + RX * Math.cos(a), ty = CY + RY * Math.sin(a);
            const x = mix(pearlX(i), tx, lift), y = mix(STRAND.y, ty, lift);
            return <Pearl key={p} x={x} y={y} r={mix(STRAND.r, 20, lift)} label={p} ls={20} ly={-36} />;
          })}
        </> : null}
        {['h1', 'h2', 'h3'].map((k, i) => (
          <In key={k} at={k} x={160} y={560 + i * 64} w={900} from="left">
            <T s={30} w={700} c={C.green}>{['lift numbers with @ before arithmetic', <>ask <span style={{fontFamily: MONO}}>v@.len()</span>, not <span style={{fontFamily: MONO}}>v.len()</span></>, <>guard every <span style={{fontFamily: MONO}}>forall</span> with <span style={{fontFamily: MONO}}>==&gt;</span></>][i]}</T>
          </In>
        ))}
      </div>
      {titleO > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 380, width: 1920, textAlign: 'center', opacity: titleO}}>
          <T s={104} w={800}>Written, Never Run</T>
          <T s={36} w={600} c={C.dim} style={{marginTop: 12}}>Pearlite, the language of Creusot's specs</T>
        </div>
      ) : null}
    </>
  );
};
