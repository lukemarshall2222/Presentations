// Scenes for section 13: Outro
import React from 'react';
import {C, M, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Lbl, lerp, mx, tx, Strip, Room, Tok} from '../motifs';

const Card: React.FC<{x: number; y: number; w: number; at: any; title: string; c: string; o?: number; children?: React.ReactNode}> = ({x, y, w, at, title, c, o = 1, children}) => {
  const S = useS();
  if (!S.on(at)) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, borderRadius: 16, background: '#16191f', border: `2.5px solid ${c}`, boxSizing: 'border-box', padding: '18px 24px', opacity: S.lin(at, 10) * o, transform: `translateY(${(1 - S.ease(at, 14)) * 24}px)`, boxShadow: '0 16px 40px rgba(0,0,0,0.45)'}}>
      <div style={{...tx(32, 800, c), marginBottom: 10}}>{title}</div>
      {children}
    </div>
  );
};

const Line: React.FC<{at: any; children?: React.ReactNode}> = ({at, children}) => {
  const S = useS();
  if (!S.on(at)) return null;
  return <div style={{...tx(25, 600, C.text), lineHeight: '36px', opacity: S.lin(at, 8), transform: `translateX(${(1 - S.ease(at, 10)) * -16}px)`, whiteSpace: 'nowrap'}}>{children}</div>;
};
const K: React.FC<{children?: React.ReactNode}> = ({children}) => <span style={{fontFamily: MONO, fontSize: 24, color: C.gold}}>{children}</span>;

// ---------------------------------------------------------------- F35 When a true fact won't go through
export const F35: React.FC = () => {
  const S = useS();
  const fade = 1 - S.lin('s5', 12);
  const split = S.ease('23.0s', 14);
  const into = S.ease('33.7s', 18);
  const door = S.on('33.7s') ? 1 - S.ease('33.7s', 10, 20) : S.ease('s4', 10, 6);
  const settle = S.ease('39.3s', 22);
  const words: [string, string][] = [['Mutable references', '34.6s'], ['traits', '36.0s'], ['closures', '36.4s'], ['strings', '37.3s']];
  return (
    <>
      <Strip litAt={{'wrong claim': '3.4s', quantifiers: '9.0s', arithmetic: '11.0s', collections: '15.9s', induction: '17.8s', 'hidden bodies': '18.8s', 'too slow': '20.9s'}} o={fade} />
      {fade > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: fade}}>
          <H color={C.slate}>When a true fact won’t go through</H>
          <Card x={100} y={220} w={1000} at="s1" title="It fails and shouldn’t" c={M.bad}>
            <Line at="3.4s">Check the statement, and read every note: <K>--expand-errors</K></Line>
            <Line at="6.0s">Ask with <K>assert</K>; test with <K>assume</K>.</Line>
            <Line at="9.0s">Quantifiers: triggers</Line>
            <Line at="11.0s">Multiplication: <K>nonlinear_arith</K> or a lemma</Line>
            <Line at="13.4s">Bits: <K>bit_vector</K></Line>
            <Line at="15.9s">Collections: <K>=~=</K></Line>
            <Line at="17.8s">Recursion: more unfolding, or <K>by (compute)</K></Line>
          </Card>
          <Card x={1160} y={220} w={660} at="s2" title="rlimit exceeded" c={C.amber}>
            <Line at="s2">Profile, and split the proof.</Line>
            <Line at="25.0s">Raise the limit only for a really big proof.</Line>
          </Card>
          {/* the stack on the card breaks in two */}
          {S.on('s2') ? (
            <Svg>
              {Array.from({length: 8}, (_, i) => {
                const half = i < 4 ? 0 : 1;
                return <rect key={i} x={1700 + (half ? 36 : -36) * split} y={300 - i * 11 + split * (half ? 44 : 0)} width={70} height={8} rx={3} fill={rgba(C.gold, 0.6)} stroke={C.gold} strokeWidth={1.5} opacity={S.lin('s2', 8)} />;
              })}
            </Svg>
          ) : null}
          <Card x={1160} y={430} w={660} at="s3" title="Flaky" c={C.violet}>
            <Line at="s3">Its own solver, and smaller pieces:</Line>
            <Line at="s3"><K>#[verifier::spinoff_prover]</K></Line>
          </Card>
          {S.on('s3') ? (
            <>
              <div style={{position: 'absolute', left: 1640, top: 448, width: 64, height: 46, borderRadius: 8, background: 'linear-gradient(180deg, #4a5160, #353b47)', border: `2px solid ${M.z}`, ...mx(22, '#e9ecf2', 700), textAlign: 'center', lineHeight: '42px', opacity: S.lin('s3', 8)}}>Z3</div>
              {S.on('29.0s') ? <div style={{position: 'absolute', left: 1720, top: 448, width: 64, height: 46, borderRadius: 8, background: 'linear-gradient(180deg, #4a5160, #353b47)', border: `2px solid ${C.violet}`, ...mx(22, '#e9ecf2', 700), textAlign: 'center', lineHeight: '42px', opacity: S.lin('29.0s', 8), transform: `scale(${0.6 + 0.4 * S.ease('29.0s', 12)})`}}>Z3</div> : null}
            </>
          ) : null}
          {/* the side room: it sees only what you hand it */}
          <Room x={1460} y={640} w={360} h={250} at="s4" door={door} light={S.on('33.7s', 20) ? 1 : 0} label="Z3" />
          {S.on('s4') && into < 1 ? (
            <div style={{position: 'absolute', left: lerp(1180, 1480, into), top: 760, opacity: S.lin('s4', 8) * (1 - S.lin('33.7s', 6, 14))}}><Tok c={C.teal} s={24}>requires</Tok></div>
          ) : null}
          <Lbl x={1160} y={660} at="s4" s={26} c={C.text} w={700}>every specialist sees</Lbl>
          <Lbl x={1160} y={696} at="s4" s={26} c={C.text} w={700}>only what you hand it</Lbl>
        </div>
      ) : null}
      {/* everyday Rust has contracts too */}
      {S.on('s5') ? (
        <div style={{position: 'absolute', left: 0, top: lerp(470, 600, settle), width: 1920, display: 'flex', justifyContent: 'center', gap: 70}}>
          {words.map(([w, at]) => S.on(at) ? (
            <div key={w} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, opacity: S.lin(at, 8)}}>
              <div style={tx(44, 800, C.text)}>{w}</div>
              <div style={{position: 'relative', width: 130, height: 84, borderRadius: 10, background: '#16191f', border: `2.5px solid ${C.violet}`, transform: `translateY(${(1 - S.ease(at, 12)) * -20}px)`}}>
                <div style={{position: 'absolute', left: 52, top: -12, width: 26, height: 22, borderRadius: 4, border: `3px solid ${C.slate}`, background: '#2a2f39'}} />
                <div style={{position: 'absolute', left: 16, top: 24, width: 90, height: 8, borderRadius: 4, background: rgba(C.violet, 0.8)}} />
                <div style={{position: 'absolute', left: 16, top: 48, width: 70, height: 8, borderRadius: 4, background: rgba(C.teal, 0.8)}} />
              </div>
            </div>
          ) : null)}
        </div>
      ) : null}
      <Lbl x={960} y={lerp(300, 330, settle)} at="39.3s" s={96} c={C.text} w={800} center width={1600}>True but Unproved</Lbl>
    </>
  );
};
