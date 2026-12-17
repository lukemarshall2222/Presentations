// Scenes for section 1: What to carry in
import React from 'react';
import {linearProgressiveBlur} from '@remotion/effects/linear-progressive-blur';
import {C, M, FONT, MONO, In, H, Svg, Arrow, rgba, useS} from '../kit';
import {Padlock} from '../verus';
import {Fx, Illus} from '../fx';
import {Code, Mach, Lbl, Abs, lineTop, lerp, tx, mx, Tok} from '../motifs';

const Tile: React.FC<{x: number; y: number; at: string; k: string; children?: React.ReactNode}> = ({x, y, at, k, children}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.sp(at);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 840, height: 355, opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * 30}px)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: rgba(C.panel, 0.75), border: `2px solid ${C.line}`, overflow: 'hidden'}} />
      <div style={{position: 'absolute', left: 22, top: 12, ...tx(24, 800, C.dim), letterSpacing: 2, textTransform: 'uppercase'}}>{k}</div>
      {children}
    </div>
  );
};

// ---------------------------------------------------------------- F03 What to carry in
export const F03: React.FC = () => {
  const S = useS();
  // tile 1: the contract card, its body blurred for a caller
  const blurUp = S.ease('11.1s', 10), blurDown = S.ease('12.4s', 12);
  const blur = blurUp * (1 - blurDown);
  const tokP = S.ease('16.4s', 18);
  const LEM = [
    {t: 'proof fn lemma_fib_is_monotonic(i: nat, j: nat)', m: 'p' as const},
    {t: '    requires i <= j,', m: 's' as const, bg: C.gold, bgAt: '3.4s', bgOut: '6.3s'},
    {t: '    ensures fib(i) <= fib(j),', m: 's' as const, bg: C.gold, bgAt: '6.3s', bgOut: '10.6s'},
    {t: '    decreases j - i,', m: 's' as const},
    {t: '{', m: 'p' as const},
    {t: '    if j < 2 { } else if i == j { } …', m: 'p' as const},
    {t: '}', m: 'p' as const},
  ];
  // tile 3: the lathe
  const rot = S.ease('28.5s', S.at('29.8s') - S.at('28.5s')) * 360 + S.ease('29.8s', S.at('30.8s') - S.at('29.8s')) * 360;
  const unf = S.ease('37.1s', 16);
  // tile 4: rulers
  const r1 = S.ease('43.2s', 20), r2 = S.ease('44.9s', 18), mk = S.ease('47.3s', 20);
  return (
    <>
      <H color={C.teal}>What to carry in</H>
      {/* 1. contracts */}
      <Tile x={100} y={240} at="s1" k="contracts">
        <Fx x={20} y={52} w={660} h={260} effects={blur > 0.01 ? [linearProgressiveBlur({start: [0.5, 0.52], end: [0.5, 0.95], startBlur: 0, endBlur: 18 * blur})] : []}>
          <Code x={0} y={0} w={650} s={22} at="s1" lines={LEM} />
        </Fx>
        <Lbl x={330} y={lineTop(52, 22, 1) - 1} at="3.4s" s={24} c={C.gold} w={700}>what callers must promise</Lbl>
        <Lbl x={440} y={lineTop(52, 22, 2) - 1} at="6.3s" s={24} c={C.gold} w={700}>what it promises</Lbl>
        <Lbl x={200} y={lineTop(52, 22, 4) - 1} at="11.1s" out="16.0s" s={24} c={C.dim} w={600}>← how a caller sees the body</Lbl>
        {S.on('16.4s') ? (
          <div style={{position: 'absolute', left: lerp(146, 20, tokP), top: lerp(lineTop(52, 22, 2), 300, tokP)}}>
            <Tok c={C.teal} s={22}>fib(i) &lt;= fib(j)</Tok>
          </div>
        ) : null}
        <Lbl x={270} y={302} at="16.8s" s={24} c={C.teal} w={700}>a lemma: a fact you can call up</Lbl>
      </Tile>
      {/* 2. assert asks, assume tells */}
      <Tile x={980} y={240} at="s2" k="assert asks, assume tells">
        <In at="18.2s" x={30} y={70}><Tok c={C.teal} s={30} solid>assert(P)</Tok></In>
        <Svg style={{left: 0, top: 0}}><Arrow x1={230} y1={94} x2={520} y2={94} at="18.6s" color={C.teal} w={4} /></Svg>
        <Mach x={570} y={58} s={0.42} at="18.6s" ledgeW={0} />
        <Lbl x={540} y={142} at="19.0s" s={24} c={C.teal} w={700}>prove this here</Lbl>
        <In at="20.9s" x={30} y={200}>
          <div style={{position: 'relative'}}>
            <Tok c={M.tr} s={30} dash>assume(P)</Tok>
            {S.on('25.1s') ? <div style={{position: 'absolute', left: -6, top: 24, height: 5, borderRadius: 3, background: M.bad, width: 220 * S.ease('25.1s', 10)}} /> : null}
          </div>
        </In>
        {S.on('20.9s') ? <Padlock x={232} y={194} s={46} open={1 - S.ease('23.0s', 6)} /> : null}
        <Lbl x={310} y={212} at="21.6s" s={28} c={M.tr} w={700}>take it on trust</Lbl>
        <Lbl x={30} y={290} at="25.1s" s={28} c={C.text} w={700}>A finished proof has none.</Lbl>
      </Tile>
      {/* 3. loops and recursion */}
      <Tile x={100} y={615} at="s3" k="invariants and unfolding">
        <Illus x={22} y={302} t="illustration" at="s3" />
        <svg width={420} height={300} style={{position: 'absolute', left: 0, top: 40, overflow: 'visible'}}>
          {/* the bed and the headstock */}
          <rect x={40} y={210} width={330} height={22} rx={6} fill="#3a404d" />
          <polygon points="160,34 170,14 180,34" fill={C.gold} transform="translate(0 8)" />
          <line x1={170} y1={20} x2={170} y2={0} stroke={C.gold} strokeWidth={4} />
          <g transform={`rotate(${rot} 170 130)`}>
            <circle cx={170} cy={130} r={82} fill="#2a2f39" stroke={M.z} strokeWidth={6} />
            {[0, 120, 240].map(a => <rect key={a} x={160} y={58} width={20} height={34} rx={4} fill="#59606e" transform={`rotate(${a} 170 130)`} />)}
            <circle cx={170} cy={130} r={22} fill="#596070" />
            <line x1={170} y1={50} x2={170} y2={72} stroke="#f3efe6" strokeWidth={7} strokeLinecap="round" />
          </g>
        </svg>
        <Lbl x={300} y={66} at="28.5s" s={26} c={C.teal} w={700}>entry</Lbl>
        <Lbl x={300} y={106} at="29.8s" s={26} c={C.teal} w={700}>after a lap</Lbl>
        <Lbl x={300} y={146} at="30.8s" s={26} c={C.teal} w={700}>exit</Lbl>
        <Lbl x={300} y={196} at="28.5s" s={24} c={C.dim} w={600}>invariant: mark<br />under the pointer</Lbl>
        {/* the fold */}
        {S.on('36.0s') ? (
          <div style={{position: 'absolute', left: 500, top: 70, opacity: S.lin('36.0s', 10)}}>
            {unf < 0.5 ? (
              <Fold t="pow(2, 8)" o={1 - unf * 2} />
            ) : (
              <div style={{display: 'flex', alignItems: 'center', gap: 10, opacity: (unf - 0.5) * 2}}>
                <span style={{...mx(30, C.text, 700)}}>2 *</span><Fold t="pow(2, 7)" />
              </div>
            )}
          </div>
        ) : null}
        <Lbl x={500} y={160} at="37.1s" s={24} c={C.dim} w={600}>opened once</Lbl>
        <Lbl x={500} y={196} at="39.9s" s={26} c={C.violet} w={700}>…and stops</Lbl>
      </Tile>
      {/* 4. spec arithmetic */}
      <Tile x={980} y={615} at="s4" k="spec arithmetic is mathematics">
        <div style={{position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 20}}>
          <svg width={840} height={355} style={{position: 'absolute', left: 0, top: 0}}>
            {r1 > 0 ? (
              <g opacity={Math.min(1, r1 * 2)}>
                <line x1={420 - 520 * r1} y1={120} x2={420 + 520 * r1} y2={120} stroke={C.violet} strokeWidth={6} />
                {Array.from({length: 41}, (_, i) => { const x = 420 + (i - 20) * 26; return Math.abs(x - 420) <= 520 * r1 ? <line key={i} x1={x} y1={108} x2={x} y2={132} stroke={C.violet} strokeWidth={i % 5 === 0 ? 4 : 2} /> : null; })}
              </g>
            ) : null}
            {r2 > 0 ? (
              <g opacity={Math.min(1, r2 * 2)}>
                <line x1={40} y1={250} x2={40 + 640 * r2} y2={250} stroke={C.blue} strokeWidth={6} />
                {Array.from({length: 25}, (_, i) => { const x = 40 + i * 26; return x <= 40 + 640 * r2 ? <line key={i} x1={x} y1={238} x2={x} y2={262} stroke={C.blue} strokeWidth={i % 5 === 0 ? 4 : 2} /> : null; })}
                <rect x={684} y={196} width={14} height={110} fill={M.bad} opacity={r2} />
              </g>
            ) : null}
            {mk > 0 ? (
              <g>
                <polygon points={`${lerp(80, 640, mk) - 12},${300} ${lerp(80, 640, mk) + 12},${300} ${lerp(80, 640, mk)},${270}`} fill={C.gold} />
                <path d={`M44,${286} V296 H${lerp(80, 640, mk)} V286`} fill="none" stroke={C.teal} strokeWidth={4} opacity={S.lin('48.0s', 10)} />
              </g>
            ) : null}
          </svg>
        </div>
        <Lbl x={30} y={60} at="43.2s" s={28} c={C.violet} mono w={700}>int, nat</Lbl>
        <Lbl x={230} y={62} at="43.6s" s={26} c={C.dim} w={600}>never overflow</Lbl>
        <Lbl x={30} y={190} at="44.9s" s={28} c={C.blue} mono w={700}>u64</Lbl>
        <Lbl x={560} y={160} at="44.9s" s={24} c={M.bad} mono w={700}>u64::MAX</Lbl>
        <Lbl x={200} y={192} at="47.3s" s={26} c={C.teal} w={700}>proved to fit</Lbl>
      </Tile>
    </>
  );
};

const Fold: React.FC<{t: string; o?: number}> = ({t, o = 1}) => (
  <div style={{position: 'relative', display: 'inline-block', opacity: o, padding: '10px 34px 10px 16px', borderRadius: 8, background: rgba(C.violet, 0.16), border: `2.5px solid ${C.violet}`, ...mx(30, C.text, 700)}}>
    {t}
    <svg width={26} height={26} style={{position: 'absolute', right: -2, top: -2}}><polygon points="0,0 26,26 0,26" fill={rgba(C.violet, 0.55)} /><polygon points="0,0 26,0 26,26" fill={C.bg} /></svg>
  </div>
);
