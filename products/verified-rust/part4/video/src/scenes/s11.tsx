// Scenes for section 11: Showing less
import React from 'react';
import {levels} from '@remotion/effects/levels';
import {turbulentDisplace} from '@remotion/effects/turbulent-displace';
import {C, M, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {ErrBlock, Mark, Results, paintRust} from '../verus';
import {Fx, Illus} from '../fx';
import {Code, L2, Lbl, lineTop, lerp, mx, tx, Strip, Mach, Tok, FibStrip} from '../motifs';

const mk = (S: any, kind: 'ok' | 'bad', at: any, left: number, out?: any) =>
  S.on(at) && (out === undefined || !S.on(out)) ? <div style={{position: 'absolute', left, top: 1}}><Mark x={0} y={0} s={32} kind={kind} at={at} /></div> : null;

// ---------------------------------------------------------------- F30 Hide a definition
const MIN = ['#[verifier::opaque]', 'spec fn min(x: int, y: int) -> int {', '    if x <= y { x } else { y }', '}'];

export const F30: React.FC = () => {
  const S = useS();
  const s = 24, lh = s * 1.45, MX = 100, MY = 240, MW = 860;
  const bodyTop = Math.round(lineTop(MY, s, 2) - 2), bodyH = Math.round(lh * 2 + 2);
  // levels: black point up over ~1 s on "hides", held as a dark panel, then down over ~1.5 s on "Reveal"
  const a0 = S.at('5.1s'), a1 = a0 + 30, r0 = S.at('s2'), r1 = r0 + 45;
  const inA = S.f >= a0 && S.f < a1, inR = S.f >= r0 && S.f < r1, held = S.f >= a1 && S.f < r0;
  const bp = inA ? 0.97 * S.lin('5.1s', 30) : inR ? 0.97 * (1 - S.lin('s2', 45)) : 0;
  const many = S.lin('27.6s', 24);
  return (
    <>
      <Strip lit={['hidden bodies', 'too slow']} />
      <H color={C.slate}>Hide a definition</H>
      <Code x={MX} y={MY} w={MW} s={s} lines={MIN.map((t, i) => ({t, m: 's' as const, bg: i === 1 ? C.gold : undefined, bgAt: '7.8s', bgOut: 's1'}))} />
      {inA || inR ? (
        <Fx x={MX} y={bodyTop} w={MW} h={bodyH} style={{overflow: 'hidden'}} effects={[levels({blackPoint: bp, whitePoint: 1})]}>
          <div style={{position: 'absolute', left: 0, top: 0, width: MW, height: bodyH, background: '#111318', borderLeft: `2px solid ${C.line}`, borderRight: `2px solid ${C.line}`, boxSizing: 'border-box'}}>
            {MIN.slice(2).map((t, i) => (
              <React.Fragment key={i}>
                <div style={{position: 'absolute', left: s * 0.35 - 2, top: 2 + i * lh + lh * 0.12, width: s * 0.22, height: lh * 0.76, borderRadius: 3, background: M.sp}} />
                <div style={{position: 'absolute', left: -2, top: 2 + i * lh, ...mx(s, C.text), lineHeight: `${lh}px`, paddingLeft: s * 1.1}}>{paintRust(t, i)}</div>
              </React.Fragment>
            ))}
          </div>
        </Fx>
      ) : null}
      {held ? <div style={{position: 'absolute', left: MX + 2, top: bodyTop, width: MW - 4, height: bodyH, background: '#000000'}} /> : null}
      <Lbl x={MX + MW + 24} y={bodyTop + 16} at="7.8s" out="s2" s={24} c={C.dim} w={600}>body: hidden from the solver</Lbl>
      {/* test() */}
      <Code x={MX} y={440} w={MW} s={s} at="s1" lines={[
        {t: 'fn test() {', m: 'e'},
        {t: '    assert(min(10, 20) == min(10, 20));', m: 'p', node: mk(S, 'ok', '12.4s', 640)},
        {t: '    assert(min(10, 20) == 10);', m: 'p', node: mk(S, 'bad', '15.8s', 640)},
        {t: '    reveal(min);', m: 'p', at: 's2', bg: C.violet, bgAt: '18.2s'},
        {t: '    assert(min(10, 20) <= 10);', m: 'p', at: 's2', bg: C.violet, bgAt: '18.2s', node: mk(S, 'ok', S.at('18.2s', 12), 640)},
        {t: '}', m: 'e', bg: C.violet, bgAt: '18.2s'},
      ]} />
      <Lbl x={MX + MW + 24} y={lineTop(440, s, 3) + 4} at="18.2s" out="27.6s" s={24} c={C.violet} w={600}>visible from here on</Lbl>
      {/* test_by() */}
      <Code x={MX} y={700} w={MW} s={s} at="s3" lines={[
        {t: 'proof fn test_by() {', m: 'p'},
        {t: '    assert(min(10, 20) == 10) by {', m: 'p', bg: C.violet, bgAt: '21.0s', node: mk(S, 'ok', S.at('21.0s', 12), 640)},
        {t: '        reveal(min);', m: 'p', bg: C.violet, bgAt: '21.0s'},
        {t: '    }', m: 'p', bg: C.violet, bgAt: '21.0s'},
        {t: '    assert(min(100, 200) == 100);', m: 'p', node: mk(S, 'bad', '23.6s', 640)},
        {t: '}', m: 'p'},
      ]} />
      <Lbl x={MX + MW + 24} y={lineTop(700, s, 1) + 4} at="21.0s" out="s4" s={24} c={C.violet} w={600}>visible only in here</Lbl>
      <div style={{position: 'absolute', left: MX + MW + 24, top: lineTop(700, s, 4) + 6, opacity: S.lin('24.4s', 10) * (1 - S.lin('s4', 10))}}>{S.on('24.4s') ? <Results v={1} e={2} /> : null}</div>
      {/* a big definition left open: copied at every mention */}
      {S.on('27.6s') && !S.on('s4', 10) ? (
        <div style={{position: 'absolute', left: 1080, top: 240, width: 760, height: 300, opacity: 1 - S.lin('s4', 10)}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 300, height: 300, borderRadius: 10, background: '#1a1d24', border: `2px solid ${C.line}`}} />
          {Array.from({length: 5}, (_, k) => {
            const p = S.ease('27.6s', 12, k * 5);
            return (
              <React.Fragment key={k}>
                <div style={{position: 'absolute', left: 20, top: 30 + k * 56, width: 120, height: 10, borderRadius: 5, background: '#3a404d'}} />
                <div style={{position: 'absolute', left: 150, top: 16 + k * 56, ...mx(24, C.violet, 700)}}>big(…)</div>
                <div style={{position: 'absolute', left: 320, top: 10 + k * 56, width: 420 * p, height: 46, borderRadius: 6, background: rgba(C.violet, 0.16), border: `1.5px solid ${rgba(C.violet, 0.6)}`, overflow: 'hidden', opacity: p}}>
                  {[0, 1, 2].map(j => <div key={j} style={{position: 'absolute', left: 10, top: 8 + j * 13, width: 380 - j * 60, height: 7, borderRadius: 3, background: rgba(C.violet, 0.5)}} />)}
                </div>
              </React.Fragment>
            );
          })}
        </div>
      ) : null}
      {S.on('27.6s') && !S.on('s4') ? <Illus x={1080} y={556} t="illustration" at="27.6s" /> : null}
      <Lbl x={1290} y={558} at="27.6s" out="s4" s={24} c={C.dim} w={600}>each mention unfolds the body</Lbl>
      {/* closed: a wall between modules; opaque: a curtain before the solver */}
      {S.on('s4') ? (
        <>
          <div style={{position: 'absolute', left: 1080, top: 260, width: 300, height: 170, borderRadius: 14, border: `2.5px solid ${C.blue}`, background: rgba(C.blue, 0.06), opacity: S.lin('s4', 10)}} />
          <div style={{position: 'absolute', left: 1520, top: 260, width: 300, height: 170, borderRadius: 14, border: `2.5px solid ${C.blue}`, background: rgba(C.blue, 0.06), opacity: S.lin('s4', 10)}} />
          <div style={{position: 'absolute', left: 1440, top: 240, width: 16, height: 210 * S.ease('s4', 14), borderRadius: 4, background: C.slate}} />
          <Lbl x={1100} y={276} at="s4" s={24} c={C.blue} mono w={700}>mod a</Lbl>
          <Lbl x={1540} y={276} at="s4" s={24} c={C.blue} mono w={700}>mod b</Lbl>
          <Lbl x={1100} y={330} at="s4" s={24} c={C.text} mono w={700}>min</Lbl>
          <Lbl x={1080} y={460} at="s4" s={26} c={C.text} w={700}>closed: hidden from other modules</Lbl>
          <Lbl x={1080} y={496} at="s4" s={24} c={C.dim} w={600}>for abstraction</Lbl>
        </>
      ) : null}
      {S.on('33.0s') ? (
        <>
          <div style={{position: 'absolute', left: 1080, top: 590, ...mx(26, C.text, 700), padding: '14px 18px', borderRadius: 12, background: '#111318', border: `2px solid ${C.violet}`, opacity: S.lin('33.0s', 10)}}>min</div>
          <Svg>
            {Array.from({length: 6}, (_, j) => (
              <path key={j} d={`M ${1250 + j * 14} 560 q 7 ${40} 0 ${80} q -7 ${40} 0 ${80}`} fill="none" stroke={C.red} strokeWidth={6} opacity={0.85} transform={`translate(0 0) scale(1 ${S.ease('33.0s', 14)})`} style={{transformOrigin: '0 560px'}} />
            ))}
          </Svg>
          <Mach x={1440} y={560} s={0.7} at="33.0s" ledgeW={0} />
          <Lbl x={1080} y={760} at="33.0s" s={26} c={C.text} w={700}>opaque: hidden from the solver</Lbl>
          <Lbl x={1080} y={796} at="33.0s" s={24} c={C.dim} w={600}>for performance</Lbl>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F31 Keep helper facts local
export const F31: React.FC = () => {
  const S = useS();
  const s = 32, cw = s * 0.6, padL = s * 0.8, X = 100, Y = 320, W = 820;
  const lt = (i: number) => lineTop(Y, s, i);
  const pop = S.ease('10.8s', 10);
  const bubble1 = S.on('7.8s') && !S.on('10.8s', 10);
  const bubble2 = S.on('16.0s');
  const clear = S.lin('24.8s', 14);
  const formula = '(A && B ==> F) && (A ==> G)';
  const typed = Math.round(formula.length * S.lin('13.0s', 30));
  const box = (i: number, col: number, at: any) => S.on(at) ? <div style={{position: 'absolute', left: X + padL + col * cw - 3, top: lt(i) + 3, width: cw + 6, height: s * 1.45 - 6, borderRadius: 5, background: rgba(M.ok, 0.35), border: `2px solid ${M.ok}`, boxSizing: 'border-box', opacity: S.lin(at, 8)}} /> : null;
  const bubble = (o: number, sc = 1, dash = false) => (
    <div style={{position: 'absolute', left: X - 14, top: lt(1) - 12, width: W + 260, height: s * 1.45 + 24, borderRadius: 40, border: `3px ${dash ? 'dashed' : 'solid'} ${rgba('#9fd8ff', 0.8)}`, background: `radial-gradient(ellipse at 30% 30%, ${rgba('#9fd8ff', 0.16)}, ${rgba('#9fd8ff', 0.04)})`, opacity: o, transform: `scale(${sc})`, transformOrigin: 'center'}} />
  );
  return (
    <>
      <Strip lit={['too slow']} />
      <H color={C.slate}>Keep helper facts local</H>
      {!S.on('s3', 10) ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - S.lin('s3', 10)}}>
          <Illus x={X} y={270} t="schematic" />
          <Code x={X} y={Y} w={W} s={s} gut={false} lines={['lemma_A();', 'assert(F) by { lemma_B(); }', 'assert(G);']} />
          {bubble1 ? bubble(1 - pop, 1 + 0.15 * pop) : null}
          {bubble2 ? bubble(S.lin('16.0s', 10) * (1 - 0.5 * clear), 1, clear > 0.5) : null}
          {box(1, 7, '9.3s')}
          {box(2, 7, '13.0s')}
          {/* A: the whole function */}
          {S.on('4.6s') ? (
            <>
              <div style={{position: 'absolute', left: X + W + 40, top: lt(0) + 4, opacity: S.lin('4.6s', 8)}}><Tok c={C.teal} s={28}>A</Tok></div>
              <div style={{position: 'absolute', left: X + W + 58, top: lt(0) + 48, width: 4, height: (lt(2) + 46 - lt(0) - 48) * S.ease('4.6s', 16), background: rgba(C.teal, S.on('13.0s') ? 0.9 : 0.45)}} />
            </>
          ) : null}
          {/* B: only inside the block */}
          {S.on('7.8s') && !S.on('10.8s', 6) ? <div style={{position: 'absolute', left: X + W + 130, top: lt(1) + 4, opacity: S.lin('7.8s', 8) * (1 - pop)}}><Tok c={C.gold} s={28}>B</Tok></div> : null}
          {bubble2 ? (
            <div style={{position: 'absolute', left: X + W + 120, top: lt(1) - 4, width: 62, height: 54, borderRadius: 6, background: `linear-gradient(180deg, ${rgba(C.gold, 0.7)}, ${rgba(C.gold, 0.45)})`, border: `3px solid ${C.gold}`, boxSizing: 'border-box', ...tx(32, 800, '#1a1c22'), textAlign: 'center', lineHeight: '46px', opacity: S.lin('16.0s', 10)}}>∀</div>
          ) : null}
          {/* the formula */}
          {S.on('13.0s') ? (
            <div style={{position: 'absolute', left: X, top: 600, ...mx(36, C.text, 700)}}>
              {formula.slice(0, typed).split('').map((ch, k) => <span key={k} style={{color: ch === 'B' ? C.gold : ch === 'A' ? C.teal : C.text}}>{ch}</span>)}
            </div>
          ) : null}
          {/* the level plank under what comes after the block */}
          {S.on('17.7s') ? (
            <Svg>
              <g opacity={S.lin('17.7s', 10)}>
                <rect x={X} y={lt(2) + s * 1.45 + 26} width={W} height={14} rx={4} fill="#8a6a45" />
                <polygon points={`${X + 120},${lt(2) + s * 1.45 + 40} ${X + 100},${lt(2) + s * 1.45 + 80} ${X + 140},${lt(2) + s * 1.45 + 80}`} fill="#6b5236" />
                <polygon points={`${X + W - 120},${lt(2) + s * 1.45 + 40} ${X + W - 140},${lt(2) + s * 1.45 + 80} ${X + W - 100},${lt(2) + s * 1.45 + 80}`} fill="#6b5236" />
              </g>
            </Svg>
          ) : null}
          <Lbl x={X + W + 40} y={lt(2) + 70} at="17.7s" out="s2" s={24} c={C.dim} w={700}>level: the crate is not on it</Lbl>
          {/* a separate lemma would need a form filled in */}
          {S.on('s2') && !S.on('24.8s', 16) ? (
            <div style={{position: 'absolute', left: lerp(1920, 1260, S.ease('s2', 16)) + 700 * S.ease('24.8s', 16), top: 250, width: 560, height: 330, borderRadius: 14, background: '#1c2029', border: `2px solid ${C.line}`, boxSizing: 'border-box', padding: 22}}>
              <div style={{...tx(26, 800, C.text), marginBottom: 14}}>a separate lemma needs</div>
              {[['signature', '20.8s'], ['requires', '21.9s'], ['parameters', '22.5s']].map(([f, at]) => (
                <div key={f} style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18}}>
                  <div style={{...tx(24, 700, C.dim), width: 150}}>{f}</div>
                  <div style={{flex: 1, height: 44, borderRadius: 8, border: `1.5px solid ${C.line}`, background: '#111318', position: 'relative', overflow: 'hidden'}}>
                    <div style={{position: 'absolute', left: 12, top: 17, width: 260 * S.ease(at, 12), height: 9, borderRadius: 4, background: rgba(C.blue, 0.7)}} />
                  </div>
                </div>
              ))}
            </div>
          ) : null}
          <Lbl x={X} y={680} at="24.8s" s={24} c={'#9fd8ff'} w={700}>assert … by sees the whole context</Lbl>
        </div>
      ) : null}
      {/* the cleaned-up set lemma does exactly this */}
      <Code x={100} y={300} w={1320} s={24} at="s3" lines={[
        {t: 'let a = s1.choose();', m: 'p'},
        {t: 'lemma_len_intersect(s1.remove(a), s2);', m: 'p'},
        {t: 'assert(s1.intersect(s2).remove(a).len() <= s1.remove(a).len()) by {', m: 'p', bg: C.gold, bgAt: 's3'},
        {t: '    assert(s1.intersect(s2).remove(a) =~= s1.remove(a).intersect(s2));', m: 'p', bg: C.gold, bgAt: 's3', dim: '32.0s'},
        {t: '}', m: 'p', bg: C.gold, bgAt: 's3'},
      ]} />
      <Lbl x={100} y={250} at="s3" s={24} c={C.dim} w={600}>from the set lemma, cleaned up</Lbl>
      <Lbl x={100} y={560} at="32.0s" s={26} c={C.text} w={700}>the helper equality proves one step, then it is gone</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F32 A chain of steps: calc!
const CALC = ['use vstd::calc;', 'use vstd::arithmetic::mul::*;', '', 'proof fn bound(x: int, y: int)', '    requires', '        0 <= x <= 10,', '        0 <= y <= 10,', '    ensures', '        x * y <= 100,', '{', '    calc! {', '        (<=)', '        x * y; { lemma_mul_inequality(x, 10, y); }', '        10 * y; {}', '        100;', '    }', '}'];

export const F32: React.FC = () => {
  const S = useS();
  const stones = [{t: 'x * y', x: 1150}, {t: '10 * y', x: 1420}, {t: '100', x: 1690}];
  const SY = 520;
  const sinkP = S.ease('15.8s', 14) * (1 - S.ease('s2', 14));
  const arc = S.ease('15.8s', 18, 6);
  const tuck = S.ease('14.5s', 16);
  const lift = S.ease('s2', 14);
  const tapI = S.on('23.6s') ? Math.min(2, Math.floor((S.f - S.at('23.6s')) / 14)) : -1;
  const gone = S.on('s2') ? 1 : 0;
  // the arch: x (==) 5 - 3 (<) 5int (<=) y
  const AX = [1110, 1330, 1550, 1770], AY = 640;
  const joints = [{t: '(==)', x: 1220}, {t: '(<)', x: 1440}, {t: '(<=)', x: 1660}];
  const flip = S.on('31.12s');
  return (
    <>
      <Strip lit={['too slow']} />
      <H color={C.slate}>A chain of steps: calc!</H>
      <Code x={100} y={240} w={900} s={22} out="s3" lines={CALC.map((t, i) => ({t, m: (i < 2 ? 'e' : i >= 4 && i <= 8 ? 's' : 'p') as any, t: i === 12 && S.on('s2') ? '        x * y; {}' : t, bg: i === 12 ? C.gold : undefined, bgAt: '14.5s', bgOut: 's2'}))} />
      {S.on('20.1s') && !S.on('s3') ? <div style={{position: 'absolute', left: 102, top: lineTop(240, 22, 10), width: 896, height: lineTop(240, 22, 16) - lineTop(240, 22, 10), background: rgba(M.bad, 0.2), borderLeft: `4px solid ${M.bad}`, opacity: S.lin('20.1s', 8)}} /> : null}
      {/* the stream and its stones */}
      {!S.on('s3') ? (
        <Svg>
          <g opacity={S.lin(0, 10) * (1 - S.lin('s3', 10, -10))}>
            <path d={`M 1030 ${SY + 10} C 1200 ${SY - 20}, 1400 ${SY + 40}, 1820 ${SY}`} fill="none" stroke={rgba(C.blue, 0.35)} strokeWidth={90} />
            {stones.map((st, i) => {
              const dy = i === 1 ? 70 * sinkP : 0;
              return (
                <g key={i} opacity={i === 1 ? 1 - 0.85 * sinkP : 1}>
                  <ellipse cx={st.x} cy={SY + dy} rx={112} ry={42} fill="#4b5260" stroke={tapI === i ? C.gold : C.slate} strokeWidth={tapI === i ? 5 : 3} />
                  <text x={st.x} y={SY + dy + 9} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={700}>{st.t}</text>
                </g>
              );
            })}
            {[1285, 1555].map((x, i) => <text key={i} x={x} y={SY - 60} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontSize={26} fontWeight={700} opacity={i === 0 ? 1 - sinkP : 1}>{'<='}</text>)}
            {arc > 0 && !S.on('s2') ? <path d={`M 1150 ${SY - 46} Q 1420 ${SY - 260} 1690 ${SY - 46}`} fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray="800" strokeDashoffset={800 * (1 - arc)} /> : null}
            {S.on('20.1s') ? <path d={`M 1030 ${SY - 110} V ${SY - 130} H 1810 V ${SY - 110}`} fill="none" stroke={M.bad} strokeWidth={5} opacity={S.lin('20.1s', 8)} /> : null}
            {tapI >= 0 && tapI <= 2 && !S.on('23.6s', 42) ? <polygon points={`${stones[tapI].x},${SY - 50} ${stones[tapI].x - 16},${SY - 86} ${stones[tapI].x + 16},${SY - 86}`} fill={C.gold} /> : null}
          </g>
        </Svg>
      ) : null}
      {/* the lemma in its pocket */}
      {S.on('14.5s') && !S.on('s3') ? (
        <div style={{position: 'absolute', left: lerp(1040, 1060, tuck), top: lerp(380, SY + 50, tuck) - 120 * lift, opacity: 1 - lift}}>
          <Tok c={C.gold} s={24}>{tuck > 0.9 ? 'lemma' : 'lemma_mul_inequality(x, 10, y)'}</Tok>
        </div>
      ) : null}
      <Lbl x={1040} y={SY + 110} at="15.8s" out="s2" s={24} c={C.gold} w={700}>only first to last comes out</Lbl>
      <Mach x={1100} y={700} s={0.9} at="s1" out="s3" ledgeW={360} ledge={[{t: 'x * y <= 100', at: '17.8s', c: C.gold, out: 's2'}]} />
      <Lbl x={1040} y={SY - 190} at="20.1s" out="s3" s={24} c={M.bad} w={700}>assertion failed: the whole block is marked</Lbl>
      <Lbl x={1040} y={SY + 110} at="23.6s" out="s3" s={24} c={C.gold} w={700}>so check each step yourself</Lbl>
      {/* mixed relations under one arch */}
      <Code x={100} y={240} w={760} s={26} at="s3" lines={[
        {t: 'calc! {', m: 'p'}, {t: '    (<=)', m: 'p', bg: C.gold, bgAt: 's3'}, {t: '    x; (==) {}', m: 'p'},
        {t: flip ? '    5 - 3; (>) {}' : '    5 - 3; (<) {}', m: 'p', bg: M.bad, bgAt: '31.12s'},
        {t: '    5int; {}', m: 'p'}, {t: '    y;', m: 'p'}, {t: '}', m: 'p'},
      ]} />
      {S.on('s3') ? (
        <Svg>
          <g opacity={S.lin('s3', 10)}>
            <path d={`M 1080 ${AY} Q 1440 ${AY - 340} 1800 ${AY}`} fill="none" stroke={C.gold} strokeWidth={8} />
            <text x={1440} y={AY - 190} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontSize={30} fontWeight={700}>(&lt;=)</text>
            {['x', '5 - 3', '5int', 'y'].map((t, i) => (
              <g key={i}>
                <rect x={AX[i] - 70} y={AY + 10} width={140} height={60} rx={10} fill="#4b5260" stroke={C.slate} strokeWidth={3} />
                <text x={AX[i]} y={AY + 50} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={700}>{t}</text>
              </g>
            ))}
            {joints.map((j, i) => {
              const bad = flip && i === 1;
              const lit = S.on('29.6s', i * 8);
              const up = bad ? 70 * S.ease('31.12s', 12) : 0;
              const col = bad ? M.bad : lit ? M.ok : C.dim;
              return (
                <g key={i} transform={`translate(0 ${-up})`}>
                  <rect x={j.x - 40} y={AY + 82} width={80} height={44} rx={8} fill={rgba(col, 0.15)} stroke={col} strokeWidth={3} />
                  <text x={j.x} y={AY + 113} textAnchor="middle" fill={col} fontFamily={MONO} fontSize={24} fontWeight={700}>{bad ? '(>)' : j.t}</text>
                </g>
              );
            })}
          </g>
        </Svg>
      ) : null}
      <ErrBlock x={100} y={600} w={760} s={22} at="32.6s" msg="inconsistent relation `>` with `<=`" />
    </>
  );
};

// ---------------------------------------------------------------- F33 A fresh solver, smaller pieces
export const F33: React.FC = () => {
  const S = useS();
  const chip = (j: number) => ({x: 150 + (j % 5) * 104, y: 310 + Math.floor(j / 5) * 70});
  const SLOW = 9;
  const t0 = S.at('10.6s'), t1 = S.at('12.8s');
  const turb = S.f >= t0 && S.f < t1;
  const move = S.ease('12.8s', 20);
  const flick = turb ? (Math.floor((S.f - t0) / 5) % 2 === 0 ? 'ok' : 'bad') : null;
  const sx = lerp(chip(SLOW).x, 1240, move), sy = lerp(chip(SLOW).y, 360, move);
  const seg1 = !S.on('17.8s', 10);
  const shrink = S.ease('20.6s', 20);
  return (
    <>
      <Strip lit={['too slow']} />
      <H color={C.slate}>A fresh solver, smaller pieces</H>
      {seg1 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - S.lin('17.8s', 10)}}>
          <div style={{position: 'absolute', left: 110, top: 250, width: 1000, height: 620, borderRadius: 18, border: `2.5px dashed ${C.slate}`}} />
          <Lbl x={130} y={262} s={24} c={C.dim} mono w={700}>mod fib</Lbl>
          <Mach x={760} y={300} ledgeW={0} />
          {S.on('7.3s') ? (
            <Svg>
              {Array.from({length: 10}, (_, j) => <line key={j} x1={chip(j).x + 44} y1={chip(j).y + 52} x2={460 + (j - 4.5) * 30} y2={690} stroke={rgba(C.teal, 0.35)} strokeWidth={2} opacity={S.lin('7.3s', 10)} />)}
              <ellipse cx={460} cy={730} rx={330} ry={70} fill={rgba(C.teal, 0.1)} stroke={rgba(C.teal, 0.6)} strokeWidth={2} opacity={S.lin('7.3s', 10)} />
            </Svg>
          ) : null}
          <Lbl x={290} y={714} at="7.3s" s={24} c={C.teal} w={700}>facts from the whole module</Lbl>
          {Array.from({length: 10}, (_, j) => j === SLOW ? null : (
            <div key={j} style={{position: 'absolute', left: chip(j).x, top: chip(j).y, width: 88, height: 52, borderRadius: 8, background: '#2a2f39', border: `2px solid ${C.blue}`, boxSizing: 'border-box', ...mx(24, C.text, 700), textAlign: 'center', lineHeight: '48px'}}>{`f${j + 1}`}</div>
          ))}
        </div>
      ) : null}
      {/* the slow chip, wavering until it gets its own solver */}
      {seg1 ? (
        <Fx x={sx - 20} y={sy - 20} w={150} h={170} style={{opacity: 1 - S.lin('17.8s', 10)}} effects={turb ? [turbulentDisplace({amount: 14, size: 40, complexity: 2, evolution: (S.f - t0) * 12, pinning: 'none'})] : []}>
          <div style={{position: 'absolute', left: 20, top: 20, width: 88, height: 52, borderRadius: 8, background: '#3a2f24', border: `2.5px solid ${C.amber}`, boxSizing: 'border-box', ...mx(24, C.amber, 700), textAlign: 'center', lineHeight: '48px'}}>slow</div>
          {flick ? <div style={{position: 'absolute', left: 42, top: 84}}><Mark x={0} y={0} s={44} kind={flick as any} /></div> : null}
          {S.on('14.6s') ? <div style={{position: 'absolute', left: 42, top: 84}}><Mark x={0} y={0} s={44} kind="ok" at="14.6s" /></div> : null}
        </Fx>
      ) : null}
      <Lbl x={150} y={470} at="10.6s" out="12.8s" s={24} c={C.amber} w={700}>flaky</Lbl>
      <Mach x={1400} y={300} at="12.8s" out="17.8s" ledgeW={0} />
      <Lbl x={1400} y={520} at="12.8s" out="17.8s" s={24} c={C.text} w={700}>a fresh solver</Lbl>
      <Code x={1180} y={580} w={640} s={22} gut={false} at="12.8s" out="17.8s" lines={['#[verifier::spinoff_prover]', 'fn fib_impl(n: u64) -> (result: u64)']} />
      <div style={{position: 'absolute', left: 1180, top: 690, opacity: S.lin('14.6s', 10) * (1 - S.lin('17.8s', 10))}}>{S.on('14.6s') ? <Results v={5} e={0} /> : null}</div>
      {/* parallel: a timeline */}
      {S.on('17.8s') && !S.on('25.7s', 10) ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: S.lin('17.8s', 10, 6) * (1 - S.lin('25.7s', 10))}}>
          <Illus x={200} y={300} t="example" />
          <div style={{position: 'absolute', left: 200, top: 380, ...tx(24, 700, C.dim)}}>one shared solver</div>
          <div style={{position: 'absolute', left: 200, top: 420, width: 950 * (1 - 0.47 * shrink), height: 54, borderRadius: 8, background: rgba(C.blue, 0.5), border: `2px solid ${C.blue}`}} />
          <div style={{position: 'absolute', left: 210 + 950 * (1 - 0.47 * shrink), top: 428, ...mx(26, C.text, 700)}}>{shrink > 0.5 ? '≈ 1 s' : '1.9 s'}</div>
          <div style={{position: 'absolute', left: 200, top: 520, ...tx(24, 700, C.dim), opacity: shrink}}>fresh solvers, side by side</div>
          {[0, 1].map(k => <div key={k} style={{position: 'absolute', left: 200, top: 560 + k * 66, width: 500 * shrink, height: 54, borderRadius: 8, background: rgba(C.teal, 0.45), border: `2px solid ${C.teal}`, opacity: shrink}} />)}
        </div>
      ) : null}
      {/* superlinear: lift a piece into a lemma */}
      {S.on('25.7s') ? (
        <Svg>
          <g transform="translate(140 300)" opacity={S.lin('25.7s', 10)}>
            <line x1={0} y1={360} x2={560} y2={360} stroke={C.slate} strokeWidth={3} />
            <line x1={0} y1={360} x2={0} y2={0} stroke={C.slate} strokeWidth={3} />
            <line x1={0} y1={360} x2={520} y2={120} stroke={C.dim} strokeWidth={3} strokeDasharray="10 8" />
            <path d={`M 0 360 Q 380 350 520 ${360 - 360 * S.ease('25.7s', 20)}`} fill="none" stroke={C.amber} strokeWidth={5} />
          </g>
        </Svg>
      ) : null}
      <Lbl x={160} y={672} at="25.7s" s={24} c={C.dim} w={600}>proof size</Lbl>
      <Lbl x={160} y={252} at="25.7s" s={24} c={C.dim} w={600}>solver time</Lbl>
      {S.on('27.8s') ? ['P1', 'P2', 'P3', 'P4'].map((p, k) => {
        const lifted = k === 1 || k === 2;
        const m = lifted ? S.ease('27.8s', 20, 8) : 0;
        return (
          <div key={p} style={{position: 'absolute', left: lerp(820, 1370, m), top: lerp(300 + k * 76, 420 + (k - 1) * 76, m), width: 260, height: 64, borderRadius: 10, background: '#2a2f39', border: `2px solid ${lifted ? C.teal : C.slate}`, boxSizing: 'border-box', ...mx(26, C.text, 700), textAlign: 'center', lineHeight: '60px', opacity: S.lin('27.8s', 8)}}>{p}</div>
        );
      }) : null}
      {S.on('27.8s') ? (
        <div style={{position: 'absolute', left: 1330, top: 400, width: 340, height: 192, borderRadius: 14, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.06), opacity: S.lin('27.8s', 10, 14)}} />
      ) : null}
      <Lbl x={1340} y={360} at={S.at('27.8s', 14)} out="34.7s" s={24} c={C.teal} mono w={700}>lemma</Lbl>
      <Lbl x={1340} y={360} at="34.7s" s={24} c={C.teal} mono w={700}>lemma_fib_is_monotonic</Lbl>
      {S.on('31.0s') ? <div style={{position: 'absolute', left: 1690, top: 410, opacity: S.lin('31.0s', 8)}}><Tok c={C.violet} s={24}>requires</Tok></div> : null}
      <Lbl x={1690} y={458} at="31.0s" s={24} c={C.dim} w={600}>what it needs</Lbl>
      {S.on('33.6s') ? <div style={{position: 'absolute', left: 1690, top: 520, opacity: S.lin('33.6s', 8)}}><Tok c={C.violet} s={24}>ensures</Tok></div> : null}
      <Lbl x={1690} y={568} at="33.6s" s={24} c={C.dim} w={600}>what it gives</Lbl>
      <FibStrip x={1430} y={660} cw={44} ch={52} n={6} s={24} gap={6} at="34.7s" />
    </>
  );
};
